# Shipping Desk

This is variant 2: the same application as `wapwr-blog-v2` with a tabloid masthead, a yellow
lead block and a three-column index.

A small MERN blog built for **CSE 3395, Assignment 4** (Containerization, Cloud Deployment and
CI/CD Automation of a MERN Stack Blog Application), B.Tech CSIT, 5th semester, ITER (SOA).

You can read the latest posts, open a single post and publish a new one. The API validates every
field on the server, and the React form validates the same rules before it sends anything.

- Live site: https://wapwr-v2-web-dikhyantsatpathy-dev.apps.rm1.0a51.p1.openshiftapps.com
- API: https://wapwr-v2-api-dikhyantsatpathy-dev.apps.rm1.0a51.p1.openshiftapps.com
- Images: `supriyamandal/wapwr-blog-v2-backend`, `supriyamandal/wapwr-blog-v2-frontend`

## Stack

| Layer | Choice |
|---|---|
| Frontend | React 19, Vite 6, React Router 7, TanStack Query 5, hand-written CSS |
| Backend | Node 22, Express 5, Mongoose 8, Vitest + Supertest |
| Database | MongoDB 7 (Docker locally, MongoDB Atlas in the cloud) |
| Packaging | Docker, Docker Compose |
| CI/CD | GitHub Actions, Docker Hub, Red Hat OpenShift sandbox |

## Run it locally

```bash
# whole stack: frontend on 8080, API on 5000, Mongo on 27017
docker compose up --build

# or one piece at a time
docker run -d --name wapwr-mongo -p 27017:27017 mongo:7
cd backend && cp .env.example .env && npm install && npm run dev   # :5000
cd frontend && npm install && npm run dev                          # :5173
```

Optional: `API_URL=http://localhost:5000 node scripts/seed.js` fills the database with five posts.

## Scripts

| Where | Command | What it does |
|---|---|---|
| backend | `npm run dev` | start with `node --watch` |
| backend | `npm test` | Vitest suite, needs MongoDB on `MONGODB_URI_TEST` |
| backend | `npm run lint` | ESLint 9 flat config |
| frontend | `npm run dev` | Vite dev server |
| frontend | `npm run build` | production build into `dist/` |
| frontend | `npm run lint` | ESLint with the React plugins |

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | status, uptime, database state |
| GET | `/api/blogs?limit=10&skip=0` | newest first, with `meta.total` |
| GET | `/api/blogs/:id` | one post, 400 for a bad id, 404 if missing |
| POST | `/api/blogs` | create a post, 400 with per-field errors |

Responses always look like `{ success, data }` or `{ success: false, message, errors }`.

## Environment variables

Backend: `PORT`, `MONGODB_URI`, `CORS_ORIGIN`, `NODE_ENV`.

Frontend: `API_URL`, read at container start. nginx serves `/config.js` with the value, the bundle
reads `window.__APP_CONFIG__` first and falls back to `VITE_API_URL` (build time) and then to
`http://localhost:5000`. One image therefore runs on any host without a rebuild.

Real values never go into git. Use `.env.example` as the template, GitHub secrets in CI, and the
host's environment panel in the cloud.

## Deployment

1. Push to `main`. CI runs lint and tests, CD builds `linux/amd64` images and pushes `:latest` and
   `:<sha>` to Docker Hub.
2. The OpenShift sandbox pulls those images (`oc new-app --image=...`), receives `MONGODB_URI`,
   `CORS_ORIGIN`, `API_URL` and `PORT` as environment variables, and exposes each service as a
   route with edge TLS.

Commands used for this variant:

```bash
oc new-app --name=wapwr-v2-api \
  --image=docker.io/supriyamandal/wapwr-blog-v2-backend:latest \
  -e NODE_ENV=production -e PORT=5000 \
  -e MONGODB_URI=... -e CORS_ORIGIN=https://wapwr-v2-web-...
oc expose svc/wapwr-v2-api --port=5000
oc patch route wapwr-v2-api --type merge \
  -p '{"spec":{"tls":{"termination":"edge","insecureEdgeTerminationPolicy":"Redirect"}}}'

oc new-app --name=wapwr-v2-web \
  --image=docker.io/supriyamandal/wapwr-blog-v2-frontend:latest \
  -e API_URL=https://wapwr-v2-api-... -e PORT=8080
oc expose svc/wapwr-v2-web --port=8080
```

## Layout

```
backend/    Express API, Mongoose model, validation, tests
frontend/   React app, API client, TanStack Query hooks, CSS, nginx config
scripts/    seed script
.github/    CI and CD workflows
```
