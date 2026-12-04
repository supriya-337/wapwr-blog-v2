# Stage 1: build the static bundle. Vite bakes VITE_API_URL into the JavaScript here.
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_API_URL=http://localhost:5000
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# Stage 2: serve the bundle with nginx.
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

ENV PORT=8080
ENV API_URL=

COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
# The host sets PORT; nginx reads it through the template above.

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:${PORT}/healthz >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
