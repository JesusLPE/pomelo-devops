FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY build.mjs index.html LICENSE dashboard.js dashboard.css store.js hours.js timer.html ./
COPY api/ ./api/
COPY server/ ./server/

RUN npm run build

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

USER node

EXPOSE 3000

CMD ["node", "server/local.mjs"]
