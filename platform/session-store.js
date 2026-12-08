const session = require("express-session");
const db = require("./db");

const DEFAULT_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const CLEANUP_INTERVAL_MS = 60 * 60 * 1000;

db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    sid TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);
`);

function expiryOf(sess) {
  const expires = sess?.cookie?.expires;
  const time = expires ? new Date(expires).getTime() : NaN;
  return Number.isFinite(time) ? time : Date.now() + DEFAULT_TTL_MS;
}

// Keeps sign-ins in the SQLite file so a restart or redeploy does not log everyone out.
class SqliteSessionStore extends session.Store {
  constructor() {
    super();
    this.getStmt = db.prepare("SELECT data FROM sessions WHERE sid = ? AND expires_at > ?");
    this.setStmt = db.prepare(`
      INSERT INTO sessions (sid, data, expires_at) VALUES (?, ?, ?)
      ON CONFLICT(sid) DO UPDATE SET data = excluded.data, expires_at = excluded.expires_at
    `);
    this.touchStmt = db.prepare("UPDATE sessions SET expires_at = ? WHERE sid = ?");
    this.destroyStmt = db.prepare("DELETE FROM sessions WHERE sid = ?");
    this.cleanupStmt = db.prepare("DELETE FROM sessions WHERE expires_at <= ?");
    this.cleanupStmt.run(Date.now());
    setInterval(() => {
      try { this.cleanupStmt.run(Date.now()); } catch (_error) { /* retried next interval */ }
    }, CLEANUP_INTERVAL_MS).unref();
  }

  get(sid, callback) {
    try {
      const row = this.getStmt.get(sid, Date.now());
      callback(null, row ? JSON.parse(row.data) : null);
    } catch (error) {
      callback(error);
    }
  }

  set(sid, sess, callback = () => {}) {
    try {
      this.setStmt.run(sid, JSON.stringify(sess), expiryOf(sess));
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  touch(sid, sess, callback = () => {}) {
    try {
      this.touchStmt.run(expiryOf(sess), sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  destroy(sid, callback = () => {}) {
    try {
      this.destroyStmt.run(sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }
}

module.exports = SqliteSessionStore;
