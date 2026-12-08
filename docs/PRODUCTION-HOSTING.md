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
2. Server saves the user in **`users`** and sends them to **My academy** (`/dashboard.html`).
3. Learner enters the shared promo code **`EUA2027AI`** on **AI Explorers** and enrolls. Without the code they have an account but cannot open the lessons.
4. **`enrollments`** row becomes `active`; **`course.html`** allows the video course.

## Hostinger VPS (Ubuntu/Debian): one script

The repository is private, so copy the script to the VPS from your computer, then run it there as root:

```powershell
# on your computer, from the project folder
scp platform/deploy/vps.sh root@<VPS-IP>:/root/vps.sh
ssh root@<VPS-IP>
```

```bash
# on the VPS
bash /root/vps.sh
```

On the first run the script creates a read-only key for the VPS and shows it; add it on GitHub under the repository's **Settings → Deploy keys**, then press Enter.

It installs Node.js, downloads the code to `/opt/eua-academy`, asks once for the admin email and password, generates the session secret, runs the app as a service that restarts on reboot, and puts Caddy in front for automatic HTTPS. At the end it prints the server IP and the DNS records to set in Namecheap.

- **Update to the latest code:** run `bash /root/vps.sh` again. Settings (`/etc/eua-academy.env`) and the database (`/var/lib/eua-academy/eua-ai.db`) are kept.
- **Logs:** `journalctl -u eua-academy -f`
- **If the VPS already runs another website** on port 80/443, the script leaves that web server alone and tells you to proxy `eua.academy` to `127.0.0.1:8080` yourself.
- **Hostinger firewall:** if a firewall is enabled in the Hostinger panel, allow ports 80 and 443.

## Manual server setup (summary)

```powershell
cd platform
npm install
$env:NODE_ENV = "production"
$env:SESSION_SECRET = "<random value, at least 32 characters>"
$env:ADMIN_EMAIL = "<your admin email>"
$env:ADMIN_PASSWORD = "<at least 12 characters>"
npm start
```

Generate a secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

- Listen behind **nginx** or Caddy with **HTTPS** on port 443 → proxy to `127.0.0.1:8080`. HTTPS is required: in production the session cookie is only sent over HTTPS.
- Back up **`platform/data/eua-ai.db`** regularly. It holds users, enrollments, and sign-in sessions.

### Production start-up checks

With `NODE_ENV=production` the server refuses to start when:

- `SESSION_SECRET` is missing or shorter than 32 characters;
- no admin account exists and `ADMIN_EMAIL` / `ADMIN_PASSWORD` are not set;
- `admin@eua.am` still has the development password and `ADMIN_PASSWORD` is not set.

The demo accounts (`admin@eua.am` / `admin123`, `student@eua.am` / `student123`) are created in local development only. If a development database is reused in production, the demo admin's password is replaced with `ADMIN_PASSWORD` and the demo student is locked.

Once the admin exists, `ADMIN_EMAIL` / `ADMIN_PASSWORD` are no longer read and can be removed from the environment.

### Sign-in protection

- Sessions are stored in SQLite, so restarts and redeploys do not log learners out.
- Sign-in is throttled: 10 failed attempts per email, or 50 per IP address, within 15 minutes returns HTTP 429. Registration is limited to 20 new accounts per IP per hour. Counters live in memory and reset on restart.

## DNS for eua.academy (production)

Point the domain to **your VPS IP**, not GitHub’s `185.199.*` addresses.

Optional: keep GitHub Pages for a staging URL only (`*.github.io`).

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NODE_ENV=production` | Secure session cookies, start-up checks, no demo accounts |
| `SESSION_SECRET` | Required in production (32+ characters); signs session cookies |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Create the first admin in production (password 12+ characters) |
| `EUA_DB_PATH` | Optional path to SQLite file |
| `HOST` | Optional address to listen on; `127.0.0.1` when behind a proxy on the same machine |
| `ISSUE_PROMO_ON_REGISTER=1` | Optional: also give each new user a one-time personal 100% code at sign-up (off by default) |
| `PAYMENT_CHECKOUT_URL` | Future paid enrollments |

## Admin: learners and promo codes

**Registered users:** log in at `/admin.html` and scroll to **Registered users** — name, email, phone, registration date, AI Explorers enrollment, and the promo code used, with a **Download CSV** button. The data itself lives in the `users` and `enrollments` tables of `platform/data/eua-ai.db`.

**Shared promo code:** `EUA2027AI` (100%, unlimited uses, not case-sensitive) is created at start-up by `platform/seed.js`.

API:

- `GET /api/admin/students` — list students with enrollment status
- `GET /api/admin/promo-codes` — list codes
- `POST /api/admin/promo-codes` — body `{ "code": "OPEN2026", "discount_percent": 100, "max_uses": 500 }`

Create further shared codes for events this way. Registration does not issue personal codes unless `ISSUE_PROMO_ON_REGISTER=1`.

## Static preview (no database)

- `https://….github.io/…` or `?demo=1` — labelled demo mode only (no real storage).
- **eua.academy** on GitHub Pages without Node — same limitation; use Node for production.

## Privacy

- Store only fields collected at registration/profile (name, email, phone optional).
- Add privacy notice and retention policy before wide public launch.
- Email at `@eua.academy` uses separate **MX** records (Namecheap Private Email); unrelated to the LMS database.