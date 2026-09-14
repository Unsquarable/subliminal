# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Copy package manifests
COPY package*.json ./

# Install all dependencies (including devDependencies needed for Vite build)
RUN npm ci

# Copy source code and assets
COPY . .

# Build the web application output (dist-app/)
RUN npm run build:app

# Production stage
FROM nginx:alpine

# Copy built app assets to Nginx web root
COPY --from=build /app/dist-app /usr/share/nginx/html

# Copy custom Nginx configuration with WASM & SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
