# --------------------------
# 1. Build stage
# --------------------------
FROM node:20-alpine AS build

# Enable pnpm (via corepack)
RUN corepack enable

WORKDIR /app

# Copy only package files (better caching)
COPY package.json pnpm-lock.yaml ./

# Pre-fetch dependencies into .pnpm-store (no node_modules yet)
RUN pnpm fetch

# Copy source code
COPY . .

# Install deps in container (offline from .pnpm-store)
RUN pnpm install --offline

# Build project (Vite => dist, CRA => build)
RUN pnpm run build


# --------------------------
# 2. Serve stage
# --------------------------
FROM nginx:1.27-alpine

# Copy build output from previous stage
# change to `/app/build` if you use CRA
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
