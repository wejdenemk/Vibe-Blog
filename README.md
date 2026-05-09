# Blog — Angular + Express

A small full-stack blog: **Angular 17** on the front end and **Node.js (Express)** with **SQLite** on the back end. Visitors can browse posts; registered users can sign in; **admin** users get a dashboard to create and edit posts. Routing uses lazy-loaded standalone components, guards (`auth`, `admin`, unsaved changes), and an HTTP interceptor for JWT.

## How this project was built

This repo was built with **vibe coding** — iterative, flow-first development (heavy use of AI pair programming): sketch features, wire them up, refine as we go, rather than a big upfront spec. That keeps momentum and experiments cheap; trade-offs are documented in the code where it mattered.

## Tech stack

| Layer    | Details |
|----------|---------|
| Frontend | Angular 17, standalone components, signals, RxJS, Sass, French locale (`fr-FR`) |
| Backend  | Express, `better-sqlite3`, JWT (`jsonwebtoken`), `bcryptjs`, CORS |
| API      | REST under `http://localhost:3000/api` (auth, posts, users) |

## Prerequisites

- **Node.js** (LTS recommended)
- **npm** (comes with Node)

Native addon: `better-sqlite3` may require build tools on Windows if install fails; install [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with the Desktop development with C++ workload if needed.

## Project layout

```
Angular/
├── frontend/frontend/    # Angular app (blog-frontend)
└── backend/backend/      # Express API (blog-backend), SQLite DB file beside server code
```

## Getting started

### 1. Backend

```bash
cd backend/backend
npm install
```

Ensure a `.env` exists (see `backend/backend/.env` for variables):

- `PORT` — server port (default `3000`)
- `JWT_SECRET` — secret for signing tokens (use a strong value in production)

Optional seed data (creates an **admin** user and sample posts if missing):

```bash
npm run seed
```

After seeding, you can sign in as **admin@blog.com** / **admin123** (change this in any real deployment).

Start the API:

```bash
npm run dev
```

Or without file watching:

```bash
npm start
```

The API listens on `http://localhost:3000` and allows CORS from `http://localhost:4200`.

### 2. Frontend

```bash
cd frontend/frontend
npm install
npm start
```

Open `http://localhost:4200`. The app calls `http://localhost:3000/api` — keep the backend running.

### 3. Admin area

Run `npm run seed` once, then sign in with the admin account above and open **`/admin`** for the dashboard and post editor. Non-admin users are blocked by route guards.

## Scripts

**Backend** (`backend/backend/package.json`)

| Command      | Description        |
|-------------|--------------------|
| `npm run dev`   | Run server with `--watch` |
| `npm start`     | Run server once      |
| `npm run seed`  | Seed database        |

**Frontend** (`frontend/frontend/package.json`)

| Command      | Description        |
|-------------|--------------------|
| `npm start` | Dev server (`ng serve`) |
| `npm run build` | Production build     |

