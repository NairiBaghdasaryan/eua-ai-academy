# EUA AI Platform - Unified Server

Serves the **landing website** and **course API** from one process on port **8080**.

## Quick start

```powershell
cd platform
npm install
npm start
```

| URL | What |
|-----|------|
| http://localhost:8080/ | Marketing site |
| http://localhost:8080/#curriculum | Lesson list + video player |
| http://localhost:8080/login.html | Student login |
| http://localhost:8080/admin.html | Admin - YouTube URLs |

**Admin:** `admin@eua.am` / `admin123`

## Admin workflow

1. Log in at `/admin.html`
2. Paste YouTube URL for each lesson → Save
3. Students watch at `/#curriculum`

## Accounts and promo codes

- **Register** (`/login.html`) stores `first_name`, `last_name`, `email` in SQLite and returns a **personal 100% promo code** (one use).
- **Dashboard** — enter the code to enroll in **AI Explorers** (`POST /api/enrollments`).
- **Admin** — `GET /api/admin/students`, `GET|POST /api/admin/promo-codes`.

## Deploy

**Production (real users):** run this server on a VPS; point **eua.academy** DNS to the server (not GitHub Pages). See [PRODUCTION-HOSTING.md](../docs/PRODUCTION-HOSTING.md).

Set `SESSION_SECRET` and `NODE_ENV=production`. Database: `platform/data/eua-ai.db` — back up regularly.
