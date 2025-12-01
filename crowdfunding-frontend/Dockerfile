# 🔹 Etapa 1: base
FROM node:20-alpine AS base
WORKDIR /app

RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./

# 🔹 Etapa 2: dependencias
FROM base AS deps
RUN npm ci

# 🔹 Etapa 3: build
FROM deps AS builder

COPY . .

ARG NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# 🔹 Etapa 4: runner (imagen final)
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

ENV NEXT_PUBLIC_API_BASE_URL=http://localhost:3000

# Copiar package.json
COPY package.json ./

# Copiar node_modules
COPY --from=deps /app/node_modules ./node_modules

# Copiar build de Next
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY --from=builder /app/tsconfig.json ./tsconfig.json

ENV PORT=3000
EXPOSE 3000

# Puedes usar también: CMD ["npm", "run", "start"] si tienes el script
CMD ["npx", "next", "start"]

