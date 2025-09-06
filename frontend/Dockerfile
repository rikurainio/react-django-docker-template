FROM node:20-alpine

WORKDIR /app
CMD \[ -d "node_modules" \] && npm run dev -- --host --port ${FRONTEND_PORT} || npm ci && npm run dev -- --host --port ${FRONTEND_PORT}
