FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY backend ./backend
ENV API_HOST=0.0.0.0 API_PORT=9908 DATA_DIR=/app/backend/data
RUN mkdir -p /app/backend/data && chown -R node:node /app/backend/data
USER node
EXPOSE 9908
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s CMD node -e "fetch('http://127.0.0.1:9908/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "backend/server.mjs"]
