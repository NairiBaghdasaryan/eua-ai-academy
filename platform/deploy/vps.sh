#!/usr/bin/env bash
# Install or update EUA AI Academy on an Ubuntu/Debian VPS.
#
#   First install and every later update use the same command, run as root:
#     bash vps.sh
#
# Safe to re-run: it never overwrites the settings file or the database.
set -euo pipefail

DOMAIN="${DOMAIN:-eua.academy}"
REPO_URL="${REPO_URL:-git@github.com:NairiBaghdasaryan/eua-ai-academy.git}"
BRANCH="${BRANCH:-main}"
APP_PORT="${APP_PORT:-8080}"

APP_DIR=/opt/eua-academy
DATA_DIR=/var/lib/eua-academy
ENV_FILE=/etc/eua-academy.env
APP_USER=eua
SERVICE=eua-academy
CADDY_MARKER="# managed by eua-academy vps.sh"

say() { printf '\n==> %s\n' "$*"; }

[ "$(id -u)" -eq 0 ] || { echo "Run as root: sudo bash vps.sh"; exit 1; }
command -v apt-get >/dev/null || { echo "This script supports Ubuntu/Debian (apt) only."; exit 1; }
export DEBIAN_FRONTEND=noninteractive

say "Installing base packages"
apt-get update -y
apt-get install -y git curl ca-certificates openssl gnupg openssh-client

node_major() { node -v 2>/dev/null | sed -E 's/^v([0-9]+).*/\1/'; }
if ! command -v node >/dev/null || [ "$(node_major)" -lt 20 ]; then
  say "Installing Node.js 22"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

say "Preparing user and folders"
id "$APP_USER" >/dev/null 2>&1 || useradd --system --home-dir "$DATA_DIR" --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$DATA_DIR"
chown "$APP_USER:$APP_USER" "$DATA_DIR"
chmod 750 "$DATA_DIR"

# The repository is private: the VPS reads it with its own read-only deploy key.
DEPLOY_KEY=/root/.ssh/eua_academy_deploy
if [[ "$REPO_URL" == git@* ]]; then
  mkdir -p /root/.ssh && chmod 700 /root/.ssh
  [ -f "$DEPLOY_KEY" ] || ssh-keygen -q -t ed25519 -N "" -C "eua-academy-vps" -f "$DEPLOY_KEY"
  export GIT_SSH_COMMAND="ssh -i $DEPLOY_KEY -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new"
  until git ls-remote "$REPO_URL" >/dev/null 2>&1; do
    cat <<KEY

This server is not yet allowed to read the private GitHub repository.
On GitHub open the repository -> Settings -> Deploy keys -> Add deploy key,
paste the line below (leave "Allow write access" unticked), and save:

$(cat "$DEPLOY_KEY.pub")

KEY
    read -r -p "Press Enter after adding the key (Ctrl+C to stop)... " _
  done
fi

say "Fetching the code ($BRANCH)"
git config --global --add safe.directory "$APP_DIR"
if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" fetch --depth 1 origin "$BRANCH"
  git -C "$APP_DIR" reset --hard FETCH_HEAD
else
  git clone --depth 1 --branch "$BRANCH" "$REPO_URL" "$APP_DIR"
fi

say "Installing server dependencies"
(cd "$APP_DIR/platform" && npm ci --omit=dev)
chown -R "$APP_USER:$APP_USER" "$APP_DIR"

if [ ! -f "$ENV_FILE" ]; then
  say "First install: creating the admin account settings"
  read -r -p "Admin email: " ADMIN_EMAIL
  while :; do
    read -r -s -p "Admin password (at least 12 characters): " ADMIN_PASSWORD; echo
    [ "${#ADMIN_PASSWORD}" -ge 12 ] || { echo "Too short."; continue; }
    read -r -s -p "Repeat password: " ADMIN_PASSWORD_AGAIN; echo
    [ "$ADMIN_PASSWORD" = "$ADMIN_PASSWORD_AGAIN" ] && break
    echo "Passwords do not match."
  done
  umask 077
  {
    echo "NODE_ENV=production"
    echo "PORT=$APP_PORT"
    echo "HOST=127.0.0.1"
    echo "EUA_DB_PATH=$DATA_DIR/eua-ai.db"
    echo "SESSION_SECRET=$(openssl rand -hex 48)"
    echo "ADMIN_EMAIL=$ADMIN_EMAIL"
    # systemd reads the value literally between the quotes.
    printf 'ADMIN_PASSWORD="%s"\n' "$(printf '%s' "$ADMIN_PASSWORD" | sed 's/\\/\\\\/g; s/"/\\"/g')"
  } > "$ENV_FILE"
  chmod 600 "$ENV_FILE"
  umask 022
else
  say "Keeping existing settings in $ENV_FILE"
fi

say "Installing the service"
cat > "/etc/systemd/system/$SERVICE.service" <<UNIT
[Unit]
Description=EUA AI Academy
After=network.target

[Service]
User=$APP_USER
WorkingDirectory=$APP_DIR/platform
EnvironmentFile=$ENV_FILE
ExecStart=$(command -v node) server.js
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
ProtectSystem=full
ReadWritePaths=$DATA_DIR

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable "$SERVICE" >/dev/null
systemctl restart "$SERVICE"

say "Checking the app"
ok=0
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -fsS "http://127.0.0.1:$APP_PORT/api/auth/me" >/dev/null 2>&1; then ok=1; break; fi
  sleep 1
done
if [ "$ok" -ne 1 ]; then
  echo "The app did not start. Last log lines:"
  journalctl -u "$SERVICE" -n 30 --no-pager
  exit 1
fi
echo "App is running on 127.0.0.1:$APP_PORT"

# --- HTTPS front door (Caddy) ---
write_caddyfile() {
  cat > /etc/caddy/Caddyfile <<CADDY
$CADDY_MARKER
$DOMAIN {
	encode gzip
	reverse_proxy 127.0.0.1:$APP_PORT
}

www.$DOMAIN {
	redir https://$DOMAIN{uri} permanent
}
CADDY
  systemctl enable caddy >/dev/null
  systemctl reload caddy 2>/dev/null || systemctl restart caddy
}

proxy_note=""
if command -v caddy >/dev/null; then
  if grep -qF "$CADDY_MARKER" /etc/caddy/Caddyfile 2>/dev/null; then
    say "Updating Caddy configuration"
    write_caddyfile
  else
    proxy_note="Caddy is already installed with its own configuration, so it was left alone. Add a site for $DOMAIN that proxies to 127.0.0.1:$APP_PORT."
  fi
elif ss -ltnH 2>/dev/null | awk '{print $4}' | grep -qE ':(80|443)$'; then
  proxy_note="Another web server is already using port 80 or 443, so Caddy was not installed. Point $DOMAIN in that server to 127.0.0.1:$APP_PORT (HTTPS is required for sign-in)."
else
  say "Installing Caddy (automatic HTTPS)"
  apt-get install -y debian-keyring debian-archive-keyring apt-transport-https
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y
  apt-get install -y caddy
  write_caddyfile
fi

if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  ufw allow 80/tcp >/dev/null
  ufw allow 443/tcp >/dev/null
fi

SERVER_IP="$(curl -fsS -4 https://api.ipify.org 2>/dev/null || hostname -I | awk '{print $1}')"
cat <<DONE

Done.

  App service : systemctl status $SERVICE     (logs: journalctl -u $SERVICE -f)
  Settings    : $ENV_FILE
  Database    : $DATA_DIR/eua-ai.db            (back this file up)

Next, in Namecheap -> Domain List -> $DOMAIN -> Advanced DNS:
  1. Delete the parking records (the CNAME / URL Redirect to parkingpage).
  2. Add  A Record   Host: @     Value: $SERVER_IP
  3. Add  A Record   Host: www   Value: $SERVER_IP
Caddy obtains the HTTPS certificate by itself once DNS points here (allow up to an hour).
Then open https://$DOMAIN/login.html
DONE
[ -z "$proxy_note" ] || printf '\nNOTE: %s\n' "$proxy_note"
