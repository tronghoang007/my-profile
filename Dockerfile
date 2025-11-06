# Multi-stage Dockerfile for Next.js (App Router) production

# 1) Base deps
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* .npmrc* ./
RUN npm ci --no-audit --no-fund

# 2) Builder
FROM node:20-alpine AS builder
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Generate Next.js build (App Router)
RUN npm run build

# 3) Runner (production image)
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3007
# Set Next to listen on 0.0.0.0
ENV HOSTNAME=0.0.0.0

# Copy only necessary artifacts
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=deps /app/node_modules ./node_modules

EXPOSE 3007

CMD ["npm", "run", "start"]


