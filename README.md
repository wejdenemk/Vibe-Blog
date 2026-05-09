# angular-express-blog

Full-stack blog: **Angular 17** (standalone components, signals, lazy routes, JWT interceptor) and **Express** with **SQLite**. Built with **vibe coding** — iterative, AI-assisted development; ship features first, refine as you go.

## Features

- Public post list and detail views (French UI locale `fr-FR`)
- Register / login; JWT stored client-side; bearer token on API calls
- Admin dashboard (`/admin`): create, edit, delete posts; draft vs published
- Route guards: authentication, admin role, unsaved form changes
- Custom pipes, attribute directive, template + reactive forms

## Tech stack

| Layer    | Details |
|----------|---------|
| Frontend | Angular 17, RxJS, Sass, `provideHttpClient` + functional interceptors |
| Backend  | Express, `better-sqlite3`, `jsonwebtoken`, `bcryptjs`, CORS for `http://localhost:4200` |
| API      | Base URL `http://localhost:3000/api` |

## API (REST)

| Prefix | Method & path | Notes |
|--------|----------------|--------|
| `/api/auth` | `POST /register`, `POST /login`, `GET /me` | `Bearer` JWT for `/me` |
| `/api/posts` | `GET /`, `GET /:id` | Without admin JWT: only **published** posts; drafts hidden or `403` on detail |
| `/api/posts` | `POST /`, `PUT /:id`, `DELETE /:id` | Authenticated **admin** |
| `/api/users` | `GET /`, `PATCH /:id/role`, `DELETE /:id` | Authenticated **admin** |

## Prerequisites

- **Node.js** **18.13+** or **20.9+** (required by Angular 17) and **npm**

On Windows, if `better-sqlite3` fails to compile, install [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with the **Desktop development with C++** workload.

## Project layout

```
Angular/
├── frontend/frontend/     # Angular app (`blog-frontend`)
├── backend/backend/       # Express API (`blog-backend`), SQLite file created next to server
├── README.md
└── .gitignore
```

## Getting started

### 1. Backend

```bash
cd backend/backend
npm install
```

Create your environment file (never commit real secrets):

```bash
copy .env.example .env
```

On macOS/Linux use `cp .env.example .env`. Edit `.env` and set a strong **`JWT_SECRET`** for anything beyond local dev.

Optional seed (admin user + sample posts if missing):

```bash
npm run seed
```

Dev server with reload:

```bash
npm run dev
```

Or once:

```bash
npm start
```

API default: **`http://localhost:3000`**.

### 2. Frontend

```bash
cd frontend/frontend
npm install
npm start
```

App: **`http://localhost:4200`**. Keep the API running; the client targets `http://localhost:3000/api`.

### 3. Admin login (after seed)

- Email: **admin@blog.com**
- Password: **admin123**

Use **`/admin`** for the dashboard and editors. Change these credentials outside personal demos.

## Scripts

**Backend** (`backend/backend/package.json`)

| Command | Description |
|---------|-------------|
| `npm run dev` | `node --watch src/index.js` |
| `npm start` | Run API once |
| `npm run seed` | Seed admin + sample posts |

**Frontend** (`frontend/frontend/package.json`)

| Command | Description |
|---------|-------------|
| `npm start` | `ng serve` |
| `npm run build` | Production build |

## Production notes

- Rotate **`JWT_SECRET`** and avoid committing `.env` (see `.gitignore`).
- Point the Angular app at your deployed API (today the posts service uses `http://localhost:3000`; replace with env-based URL when you deploy).
- Serve the Angular build behind HTTPS and tighten CORS to your real origin.

## License

Private / educational — adjust as needed.
