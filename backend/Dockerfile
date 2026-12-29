FROM node:22-alpine AS base
WORKDIR /app

FROM base AS deps
RUN apk add --no-cache libc6-compat python3 make g++
COPY package.json package-lock.json* yarn.lock* ./
RUN if [ -f yarn.lock ]; then corepack enable && yarn install --immutable; \
    elif [ -f package-lock.json ]; then npm ci; \
    else npm install --legacy-peer-deps; fi

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=9000

COPY --from=builder /app/.medusa/server ./
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/medusa-config.ts ./medusa-config.ts
RUN npm install --omit=dev --legacy-peer-deps

EXPOSE 9000
CMD ["sh", "-c", "npx medusa db:migrate && npm run start"]
