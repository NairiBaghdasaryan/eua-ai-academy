# Production hosting with real user accounts

GitHub Pages serves **static files only**. It cannot store logins, names, or promo codes in a database.

For **real learners** (register → SQLite → promo → course access), run the **Node platform** and point **eua.academy** to that server.

## Architecture

| Piece | Role |
|-------|------|
| `platform/server.js` | Express app: `/api/*`, sessions, SQLite (`platform/data/eua-ai.db`) |
| `landing/` | Marketing + course UI (served by the same Node process) |
| Namecheap DNS | **A records** to your server IP (not GitHub Pages IPs) |

## Learner flow

1. **Register** at `/login.html` — first name, last name, email, password (min 6 chars).
2. Server saves the user in **`users`** and issues a **one-time 100% promo code** (unless `ISSUE_PROMO_ON_REGISTER=0`).
3. Learner copies the code, opens **My academy** (`/dashboard.html`), enters the code on **AI Explorers**, and enrolls.
4. **`enrollments`** row becomes `active`; **`course.html`** allows the video course.

## Server setup (summary)

```powershell
cd platform
npm install
$env:SESSION_SECRET = "long-random-secret"
$env:NODE_ENV = "production"
npm start
```

- Listen behind **nginx** or Caddy with **HTTPS** on port 443 → proxy to `127.0.0.1:8080`.
- Back up **`platform/data/eua-ai.db`** regularly.
- Change default admin password (`admin@eua.am` / `admin123` from seed).

## DNS for eua.academy (production)

Point the domain to **your VPS IP**, not GitHub’s `185.199.*` addresses.

Optional: keep GitHub Pages for a staging URL only (`*.github.io`).

## Environment variables

| Variable | Purpose |
|----------|---------|
| `SESSION_SECRET` | Required in production for secure sessions |
| `NODE_ENV=production` | Secure session cookies |
| `EUA_DB_PATH` | Optional path to SQLite file |
| `ISSUE_PROMO_ON_REGISTER=0` | Disable auto promo; use manual codes only |
| `PAYMENT_CHECKOUT_URL` | Future paid enrollments |

## Admin: learners and promo codes

Log in as admin → API (or extend `admin.html`):

- `GET /api/admin/students` — list students with enrollment status
- `GET /api/admin/promo-codes` — list codes
- `POST /api/admin/promo-codes` — body `{ "code": "OPEN2026", "discount_percent": 100, "max_uses": 500 }`

Create shared codes for events; registration still issues **personal** codes by default.

## Static preview (no database)

- `https://….github.io/…` or `?demo=1` — labelled demo mode only (no real storage).
- **eua.academy** on GitHub Pages without Node — same limitation; use Node for production.

## Privacy

- Store only fields collected at registration/profile (name, email, phone optional).
- Add privacy notice and retention policy before wide public launch.
- Email at `@eua.academy` uses separate **MX** records (Namecheap Private Email); unrelated to the LMS database.