#!/usr/bin/env bash
# Deploy AULtropicalland to the shared VPS as an isolated Docker Compose project.
# Builds the Vite bundle locally (VPS RAM is limited), syncs, then rebuilds only
# this project's containers. Never touches host nginx or other stacks.
set -euo pipefail

HOST="${DEPLOY_HOST:-leesun-vps}"            # ssh alias from ~/.ssh/config (key auth, port 24700)
REMOTE_DIR="${DEPLOY_DIR:-/opt/aultropicalland}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "==> Building frontend (VITE_API_URL=/api)"
(cd "$ROOT/frontend" && npm ci --no-audit --no-fund && VITE_API_URL=/api npm run build)

echo "==> Syncing to $HOST:$REMOTE_DIR"
ssh "$HOST" "mkdir -p '$REMOTE_DIR/backend' '$REMOTE_DIR/frontend'"
rsync -az "$ROOT/docker-compose.yml" "$ROOT/.env.example" "$HOST:$REMOTE_DIR/"
rsync -az --delete --exclude node_modules --exclude .env "$ROOT/backend/" "$HOST:$REMOTE_DIR/backend/"
rsync -az "$ROOT/frontend/Dockerfile" "$ROOT/frontend/.dockerignore" "$ROOT/frontend/nginx.conf" \
  "$HOST:$REMOTE_DIR/frontend/"
rsync -az --delete "$ROOT/frontend/dist/" "$HOST:$REMOTE_DIR/frontend/dist/"

echo "==> Starting stack"
ssh "$HOST" bash -s -- "$REMOTE_DIR" <<'REMOTE'
set -euo pipefail
cd "$1"
# Create/complete server .env without overwriting existing values (mode 600).
umask 077
touch .env
add_env() { grep -q "^$1=" .env || { printf '%s=%s\n' "$1" "$2" >> .env; echo "Added $1 to $PWD/.env"; }; }
add_env ADMIN_EMAIL admin@aultropicalland.vn
add_env ADMIN_PASSWORD "$(openssl rand -base64 18 | tr -d '/+=')"
add_env ADMIN_TOKEN_SECRET "$(openssl rand -hex 32)"
add_env WEB_PORT 8088
docker compose up -d --build --remove-orphans
docker image prune -f --filter "label=com.docker.compose.project=aultropicalland" >/dev/null
docker compose ps
REMOTE
