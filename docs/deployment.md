# Deployment

## Platform
Self-hosted VPS behind Cloudflare → host nginx → web nginx → Express + MongoDB. The Compose project `aultropicalland` runs in `/opt/aultropicalland` and exposes only web on `127.0.0.1:${WEB_PORT:-8088}`. Do not run `docker compose down -v` without a volume backup.

## Architecture
| Service | Image | Exposure | Storage |
|---|---|---|---|
| web | nginx:1.27-alpine + prebuilt Vite assets | host nginx via localhost | `uploads` read-only at `/usr/share/nginx/html/uploads` |
| backend | Node 20, Express 5 | internal `backend:5000` via `/api/*` | `uploads` writable at `/data/uploads` |
| mongo | MongoDB 7 | internal only | `mongo-data` |

Web serves `/uploads/` directly with caching and 404 on missing files; `/api/uploads` accepts up to 12 MB at each nginx hop (files ≤10 MB). Host nginx forwards the Cloudflare client address as X-Real-IP; web nginx trusts only private Docker peers and forwards it to Express for inquiry rate limiting.

## Deployment
`./scripts/deploy-vps.sh` builds locally with `VITE_API_URL=/api npm run build`, syncs `frontend/dist/`, then runs `docker compose up -d --build` remotely. Overrides: `DEPLOY_HOST`, `DEPLOY_DIR`. Existing environment values are not overwritten. The host nginx config is maintained separately.

Before deploying the new API over an existing database, back up Mongo (`docker compose exec -T mongo mongodump --archive --gzip > backup.gz`). After deployment, run **once** (safe to repeat):
`docker compose exec backend node scripts/migrate-to-lovable-schema.js`.
It copies old-shape services into `legacy_services`, converts them, seeds `contact_content` if absent, and imports six portfolio entries as drafts. Existing `contents` and non-empty `certificates` are renamed to `legacy_<name>_YYYYMMDDHHmmss` rather than deleted; an empty `certificates` collection is dropped. The command prints counts. A second run is a no-op.

After the new site is verified, remove the archives explicitly, for example:
`docker compose exec mongo mongosh company_db --eval 'db.getCollectionNames().filter(name => name.startsWith("legacy_")).forEach(name => db.getCollection(name).drop())'`.
Do not run that until the converted data has been checked.

## Environment
The server `.env` is mode 600. Deployment adds missing `ADMIN_EMAIL` (default `admin@aultropicalland.vn`), `ADMIN_PASSWORD` (random), `ADMIN_TOKEN_SECRET` (random), and `WEB_PORT` (8088). Backend `ATLAS_URI` points at the internal MongoDB container and `UPLOAD_DIR` defaults to `/data/uploads`. Optional SMTP settings: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`. Notifications require enabled `notification_emails` and do not send when `email_preferences.send_admin_notification` is false. Keep all passwords out of Git; rotating the token secret invalidates active admin sessions.

## Admin / API
Log in at `/auth` with `ADMIN_EMAIL` and `ADMIN_PASSWORD`. `POST /api/auth/login` returns a 12-hour bearer token, `GET /api/auth/me` validates it, and sign-up is disabled. Admin routes: `/admin`, `/admin/content`, `/admin/projects`, `/admin/services`, `/admin/settings`. Public API: `/api/projects` (published only), `/api/posts` and `/api/posts/:idOrSlug` (published only; list supports `category`, `project_id`, and `limit`), `/api/services` (active only), `/api/settings/:key` (public keys only), and `POST /api/contact-inquiries`. Drafts and inactive services stay hidden unless the caller is an admin and passes `?all=true` (`/projects?all=true`, `/posts?all=true`, `/services?all=true`, and the matching detail routes). Admin bearer access also allows post creation, updates, and deletion, settings updates, inquiry management, and uploads including the `post-images` bucket. Uploads persist in the named `uploads` volume across container recreation.

## Operations
Logs: `docker compose logs -f --tail=100`. Mongo backup: `docker compose exec -T mongo mongodump --archive --gzip > backup.gz`. To roll back code, redeploy an earlier revision; preserve both Mongo and uploads volumes. TLS renewal is managed by host certbot (`certbot-renew.timer`).
