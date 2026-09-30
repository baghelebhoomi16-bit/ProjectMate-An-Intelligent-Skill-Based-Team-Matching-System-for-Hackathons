FROM node:22-alpine
RUN apk add --no-cache openssl
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
COPY server/package.json server/
RUN npm ci -w server --include=dev
COPY server server
RUN npx prisma generate --schema server/prisma/schema.prisma
USER node
EXPOSE 4000
CMD ["node", "server/src/server.js"]
