# 🔹 Etapa base
FROM node:20-alpine AS base
WORKDIR /usr/src/app

RUN apk add --no-cache bash openssl

COPY package*.json ./

# 🔹 Etapa deps (instala TODAS las dependencias)
FROM base AS deps
WORKDIR /usr/src/app
COPY package*.json ./
COPY prisma ./prisma        
RUN npm ci

# 🔹 Etapa builder (compila y genera Prisma)
FROM node:20-alpine AS builder
WORKDIR /usr/src/app
RUN apk add --no-cache bash openssl

COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=deps /usr/src/app/prisma ./prisma

COPY . .

ENV DATABASE_URL="postgresql://postgres:Retrete2010@postgresql.crow-app.svc.cluster.local:5432/crowfunding?schema=public"

RUN npx prisma generate

RUN npm run build

RUN npm prune --omit=dev

# 🔹 Etapa final de producción
FROM node:20-alpine AS production
WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/prisma ./prisma

EXPOSE 3000

CMD ["node", "dist/src/main.js"]

