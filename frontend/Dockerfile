# Serve the prebuilt Vite assets; compile locally before deploying to the shared host.
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist /usr/share/nginx/html
EXPOSE 80
