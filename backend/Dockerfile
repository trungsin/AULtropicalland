FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY . .
RUN mkdir -p /data/uploads && chown node:node /data/uploads
USER node
EXPOSE 5000
CMD ["node", "server.js"]
