#!/usr/bin/env node
/* =========================================================
   CYBER SECURITY MHK — optional secure server
   ---------------------------------------------------------
   Zero dependencies: only Node.js built-ins (Node 22.13+).
     node server/server.js        → http://localhost:3000

   What it adds on top of the static site:
     • real contact form (messages saved in SQLite)
     • accounts (scrypt password hashing, HttpOnly session cookie)
     • academy / quiz / CTF progress synced to the account

   Security measures (each one is commented where it happens):
     strict security headers + CSP, safe static file serving
     (no path traversal, allow-list only), CSRF protection
     (custom header + Origin + Fetch-Metadata checks), rate
     limiting, 10 KB body limit, input validation, parameterised
     SQL only, hashed session tokens, constant-time comparisons.
   ========================================================= */
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

/* ---------- configuration (environment variables) ---------- */
const PORT = Number(process.env.PORT) || 3000;
// Local runs listen on this computer only; hosting platforms set PORT and need 0.0.0.0.
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
// Set TRUST_PROXY=1 only behind a real reverse proxy / hosting platform (enables X-Forwarded-* use).
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.resolve(process.env.MHK_DATA_DIR || path.join(__dirname, 'data'));
const SESSION_DAYS = 7;
const MAX_BODY = 10 * 1024;
const APP_ID = 'cyber-security-mhk';

/* ---------- database ---------- */
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, 'mhk.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY,
    name       TEXT    NOT NULL,
    email      TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    pass_hash  TEXT    NOT NULL,
    state      TEXT    NOT NULL DEFAULT '{}',
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT    PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS messages (
    id         INTEGER PRIMARY KEY,
    name       TEXT    NOT NULL,
    email      TEXT    NOT NULL,
    subject    TEXT    NOT NULL,
    message    TEXT    NOT NULL,
    created_at INTEGER NOT NULL
  );
`);

// Every query is a prepared statement with bound parameters → no SQL injection.
const sql = {
  userByEmail: db.prepare('SELECT id, name, email, pass_hash, state FROM users WHERE email = ?'),
  insertUser: db.prepare('INSERT INTO users (name, email, pass_hash, created_at) VALUES (?, ?, ?, ?)'),
  deleteUser: db.prepare('DELETE FROM users WHERE id = ?'),
  saveState: db.prepare('UPDATE users SET state = ? WHERE id = ?'),
  insertSession: db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)'),
  sessionUser: db.prepare(`SELECT u.id, u.name, u.email, u.state FROM sessions s JOIN users u ON u.id = s.user_id
                           WHERE s.token_hash = ? AND s.expires_at > ?`),
  deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
  deleteUserSessions: db.prepare('DELETE FROM sessions WHERE user_id = ?'),
  purgeSessions: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
  insertMessage: db.prepare('INSERT INTO messages (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)')
};

/* ---------- passwords: salted scrypt (memory-hard) ---------- */
const SCRYPT = { N: 32768, r: 8, p: 1, keylen: 64, maxmem: 64 * 1024 * 1024 };
const scrypt = (password, salt, o = SCRYPT) => new Promise((resolve, reject) => {
  crypto.scrypt(password, salt, o.keylen, { N: o.N, r: o.r, p: o.p, maxmem: o.maxmem }, (err, key) => (err ? reject(err) : resolve(key)));
});
async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(password, salt);
  return ['scrypt', SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString('base64'), key.toString('base64')].join('$');
}
async function verifyPassword(password, stored) {
  const [alg, N, r, p, saltB64, keyB64] = String(stored).split('$');
  if (alg !== 'scrypt') return false;
  const expected = Buffer.from(keyB64, 'base64');
  const key = await scrypt(password, Buffer.from(saltB64, 'base64'), { N: +N, r: +r, p: +p, keylen: expected.length, maxmem: SCRYPT.maxmem });
  return crypto.timingSafeEqual(key, expected);   // constant-time comparison
}
// Used when the e-mail does not exist, so a wrong e-mail takes as long as a wrong password.
let dummyHash = '';
hashPassword(crypto.randomBytes(16).toString('hex')).then(h => { dummyHash = h; });

/* ---------- sessions: random token in the cookie, only its SHA-256 in the DB ---------- */
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const isHttps = req => Boolean(req.socket.encrypted) || (TRUST_PROXY && String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https');
const cookieName = req => (isHttps(req) ? '__Host-mhk_sid' : 'mhk_sid');

function readCookie(req, name) {
  const header = String(req.headers.cookie || '');
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return '';
}
function sessionCookie(req, token, maxAge) {
  return [
    `${cookieName(req)}=${token}`,
    'Path=/',
    'HttpOnly',               // JavaScript can't read it → XSS can't steal the session
    'SameSite=Strict',        // never sent on cross-site requests → CSRF protection
    `Max-Age=${maxAge}`,
    isHttps(req) ? 'Secure' : ''
  ].filter(Boolean).join('; ');
}
function startSession(req, res, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const now = Date.now();
  sql.insertSession.run(sha256(token), userId, now + SESSION_DAYS * 86400e3, now);
  res.setHeader('Set-Cookie', sessionCookie(req, token, SESSION_DAYS * 86400));
}
function currentUser(req) {
  const token = readCookie(req, cookieName(req));
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const row = sql.sessionUser.get(sha256(token), Date.now());
  return row ? { ...row, tokenHash: sha256(token) } : null;
}
const clearCookie = (req, res) => res.setHeader('Set-Cookie', sessionCookie(req, '', 0));
sql.purgeSessions.run(Date.now());
setInterval(() => sql.purgeSessions.run(Date.now()), 3600e3).unref();

/* ---------- rate limiting (fixed window, per IP and bucket) ---------- */
const LIMITS = {
  auth: { max: 10, windowMs: 15 * 60e3 },
  authEmail: { max: 8, windowMs: 15 * 60e3 },
  contact: { max: 5, windowMs: 10 * 60e3 },
  progress: { max: 60, windowMs: 60e3 },
  api: { max: 120, windowMs: 60e3 }
};
const hits = new Map();
function limited(bucket, key) {
  const { max, windowMs } = LIMITS[bucket];
  const id = bucket + '|' + key;
  const now = Date.now();
  let entry = hits.get(id);
  if (!entry || entry.reset <= now) { entry = { count: 0, reset: now + windowMs }; hits.set(id, entry); }
  entry.count += 1;
  return entry.count > max;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.reset <= now) hits.delete(k); }, 60e3).unref();
const clientIp = req => (TRUST_PROXY && req.headers['x-forwarded-for'])
  ? String(req.headers['x-forwarded-for']).split(',')[0].trim()
  : req.socket.remoteAddress || 'unknown';

/* ---------- security headers (sent with every response) ---------- */
const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:", "font-src 'self'", "connect-src 'self'",
  "media-src 'none'", "object-src 'none'", "frame-src 'none'", "frame-ancestors 'none'",
  "base-uri 'none'", "form-action 'self'"
].join('; ');
function securityHeaders(req, res) {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  if (isHttps(req)) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
}

/* ---------- helpers ---------- */
function sendJSON(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}
const fail = (res, status, error) => sendJSON(res, status, { ok: false, error });

function readBody(req) {
  return new Promise((resolve, reject) => {
    const tooLarge = () => Object.assign(new Error('too large'), { status: 413 });
    if (Number(req.headers['content-length']) > MAX_BODY) return reject(tooLarge());   // refuse before reading
    let size = 0;
    let over = false;
    const chunks = [];
    req.on('data', chunk => {
      if (over) return;                      // keep draining, store nothing (requestTimeout bounds it)
      size += chunk.length;
      if (size > MAX_BODY) { over = true; chunks.length = 0; reject(tooLarge()); return; }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (over) return;
      if (!chunks.length) return resolve({});
      try {
        const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not an object');
        resolve(data);
      } catch { reject(Object.assign(new Error('bad json'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

// Removes control characters (keeps new lines and tabs) and trims.
const clean = (value, max) => String(typeof value === 'string' ? value : '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max + 1);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const validEmail = email => email.length <= 120 && EMAIL_RE.test(email);
const publicUser = u => ({ name: u.name, email: u.email });
const parseState = text => { try { return JSON.parse(text); } catch { return {}; } };

// Accepts only the exact shape the site uses, so the DB can't be filled with junk.
function sanitizeState(input) {
  const out = { progress: {}, labs: { quiz: {}, ctf: [] } };
  const src = input && typeof input === 'object' ? input : {};
  const progress = src.progress && typeof src.progress === 'object' ? src.progress : {};
  Object.keys(progress).slice(0, 30).forEach(k => {
    if (!/^[a-z][a-z0-9-]{1,29}$/.test(k) || !Array.isArray(progress[k])) return;
    out.progress[k] = [...new Set(progress[k].filter(n => Number.isInteger(n) && n >= 0 && n < 100))].slice(0, 100);
  });
  const labs = src.labs && typeof src.labs === 'object' ? src.labs : {};
  const quiz = labs.quiz && typeof labs.quiz === 'object' ? labs.quiz : {};
  Object.keys(quiz).slice(0, 30).forEach(k => {
    const q = quiz[k];
    if (!/^[a-z][a-z0-9-]{1,29}$/.test(k) || !q || typeof q !== 'object') return;
    out.labs.quiz[k] = { best: Math.min(100, Math.max(0, Math.round(Number(q.best) || 0))), passed: q.passed === true };
  });
  if (Array.isArray(labs.ctf)) out.labs.ctf = [...new Set(labs.ctf.filter(id => typeof id === 'string' && /^[a-z0-9-]{1,30}$/.test(id)))].slice(0, 30);
  return out;
}

/* ---------- API routes ---------- */
const routes = {
  'GET /api/health': async (req, res) => sendJSON(res, 200, { ok: true, app: APP_ID, version: 1 }),

  'POST /api/contact': async (req, res, body) => {
    if (limited('contact', clientIp(req))) return fail(res, 429, 'rate');
    const name = clean(body.name, 80);
    const email = clean(body.email, 120);
    const subject = clean(body.subject, 120);
    const message = clean(body.message, 1000);
    if (name.length < 2 || name.length > 80) return fail(res, 400, 'name');
    if (!validEmail(email)) return fail(res, 400, 'email');
    if (subject.length < 3 || subject.length > 120) return fail(res, 400, 'subject');
    if (message.length < 10 || message.length > 1000) return fail(res, 400, 'message');
    sql.insertMessage.run(name, email, subject, message, Date.now());
    sendJSON(res, 201, { ok: true });
  },

  'POST /api/register': async (req, res, body) => {
    if (limited('auth', clientIp(req))) return fail(res, 429, 'rate');
    const name = clean(body.name, 60);
    const email = clean(body.email, 120).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';
    if (name.length < 2 || name.length > 60) return fail(res, 400, 'name');
    if (!validEmail(email)) return fail(res, 400, 'email');
    if (password.length < 10 || password.length > 128) return fail(res, 400, 'password');
    if (sql.userByEmail.get(email)) return fail(res, 409, 'exists');
    const passHash = await hashPassword(password);
    let id;
    try { id = Number(sql.insertUser.run(name, email, passHash, Date.now()).lastInsertRowid); }
    catch { return fail(res, 409, 'exists'); }   // two requests raced for the same e-mail
    startSession(req, res, id);
    sendJSON(res, 201, { ok: true, user: { name, email }, state: {} });
  },

  'POST /api/login': async (req, res, body) => {
    const email = clean(body.email, 120).toLowerCase();
    const password = typeof body.password === 'string' ? body.password.slice(0, 129) : '';
    if (limited('auth', clientIp(req)) || limited('authEmail', email)) return fail(res, 429, 'rate');
    const user = validEmail(email) ? sql.userByEmail.get(email) : undefined;
    const ok = await verifyPassword(password, user ? user.pass_hash : dummyHash).catch(() => false);
    if (!user || !ok) return fail(res, 401, 'creds');   // same answer for "no such user" and "wrong password"
    startSession(req, res, user.id);
    sendJSON(res, 200, { ok: true, user: publicUser(user), state: parseState(user.state) });
  },

  'POST /api/logout': async (req, res) => {
    const user = currentUser(req);
    if (user) sql.deleteSession.run(user.tokenHash);
    clearCookie(req, res);
    sendJSON(res, 200, { ok: true });
  },

  // Returns 200 with user:null when signed out, so a normal visit logs no errors.
  'GET /api/me': async (req, res) => {
    const user = currentUser(req);
    if (!user) return sendJSON(res, 200, { ok: true, user: null });
    sendJSON(res, 200, { ok: true, user: publicUser(user), state: parseState(user.state) });
  },

  'DELETE /api/me': async (req, res) => {
    const user = currentUser(req);
    if (!user) return fail(res, 401, 'auth');
    sql.deleteUserSessions.run(user.id);
    sql.deleteUser.run(user.id);
    clearCookie(req, res);
    sendJSON(res, 200, { ok: true });
  },

  'PUT /api/progress': async (req, res, body) => {
    const user = currentUser(req);
    if (!user) return fail(res, 401, 'auth');
    if (limited('progress', String(user.id))) return fail(res, 429, 'rate');
    const state = JSON.stringify(sanitizeState(body));
    if (state.length > 8000) return fail(res, 413, 'too_large');
    sql.saveState.run(state, user.id);
    sendJSON(res, 200, { ok: true });
  }
};

// CSRF defence for every request that changes something:
//  1) custom X-MHK header (a cross-site <form> can't add it; cross-site fetch would need CORS, which we never allow)
//  2) JSON content type
//  3) Origin (when sent) must be this server; Fetch-Metadata must not say "cross-site"
function csrfOk(req) {
  if (req.headers['x-mhk'] !== '1') return false;
  if (req.headers['content-type'] && !/^application\/json\b/i.test(req.headers['content-type'])) return false;
  if (req.headers['sec-fetch-site'] === 'cross-site') return false;
  const origin = req.headers.origin;
  if (origin) {
    const proto = isHttps(req) ? 'https' : 'http';
    const host = (TRUST_PROXY && req.headers['x-forwarded-host']) || req.headers.host;
    if (origin !== `${proto}://${host}`) return false;
  }
  return true;
}

async function handleApi(req, res, pathname) {
  if (limited('api', clientIp(req))) return fail(res, 429, 'rate');
  const route = routes[`${req.method} ${pathname}`];
  if (!route) {
    const known = Object.keys(routes).some(k => k.endsWith(' ' + pathname));
    return fail(res, known ? 405 : 404, known ? 'method' : 'not_found');
  }
  let body = {};
  if (req.method !== 'GET') {
    if (!csrfOk(req)) return fail(res, 403, 'csrf');
    try { body = await readBody(req); }
    catch (err) {
      if (err.status === 413) res.setHeader('Connection', 'close');   // don't keep reading an oversized upload
      return fail(res, err.status || 400, err.status === 413 ? 'too_large' : 'bad_request');
    }
  }
  await route(req, res, body);
}

/* ---------- static files: allow-list only, no path traversal ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.xml': 'application/xml; charset=utf-8'
};
const PUBLIC_FILES = new Set(['/style.css', '/script.js', '/sw.js', '/manifest.webmanifest', '/sitemap.xml', '/robots.txt']);
const PAGE_RE = /^\/(?:ar\/)?[a-z0-9-]+\.html$/;  // the built pages: English in the root, Arabic in ar/ (index.html, ar/ctf.html …)
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg', '.md', '.txt', '.webmanifest', '.xml']);
const fileCache = new Map();

function resolveStatic(pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { return null; }
  if (rel === '/') rel = '/index.html';
  if (rel === '/ar/') rel = '/ar/index.html';
  if (rel.includes('\0') || rel.includes('\\')) return null;
  rel = path.posix.normalize(rel);
  if (/^\/(?:ar\/)?[a-z0-9-]+$/.test(rel)) rel += '.html';   // pretty URLs: /ctf → /ctf.html, /ar/ctf → /ar/ctf.html
  // Only the site itself: root pages, style.css, script.js, sw.js, the manifest, sitemap, robots.txt and the assets folder.
  // Never server/, src/, tools/, data or dotfiles.
  if (!PUBLIC_FILES.has(rel) && !PAGE_RE.test(rel) && !rel.startsWith('/assets/')) return null;
  if (rel.split('/').some(seg => seg.startsWith('.'))) return null;
  const full = path.resolve(ROOT, '.' + rel);
  if (!full.startsWith(ROOT + path.sep)) return null;   // final traversal guard
  return MIME[path.extname(full).toLowerCase()] ? full : null;
}

function loadEntry(full, stat) {
  const ext = path.extname(full).toLowerCase();
  let entry = fileCache.get(full);
  if (!entry || entry.mtime !== stat.mtimeMs) {
    let raw = fs.readFileSync(full);
    // Mark every page as served by this server, so the browser only calls /api/* here
    // (on static hosting like GitHub Pages there is no API and no request is made).
    if (ext === '.html') {
      let html = raw.toString('utf8').replace('<html ', '<html data-mhk-server="1" ');
      // 404.html links to the GitHub Pages path (/cyber-security-mhk/…); here the site lives at "/".
      const root = (html.match(/<html[^>]*\sdata-root="(\/[^"]*\/)"/) || [])[1];
      if (root && root !== '/') html = html.split(`="${root}`).join('="/');
      raw = Buffer.from(html);
    }
    entry = { mtime: stat.mtimeMs, raw, gz: COMPRESSIBLE.has(ext) ? zlib.gzipSync(raw, { level: 9 }) : null, etag: `"${sha256(raw).slice(0, 27)}"` };
    fileCache.set(full, entry);
  }
  return entry;
}

function sendNotFound(req, res) {
  const page = path.join(ROOT, '404.html');
  let stat;
  try { stat = fs.statSync(page); } catch { stat = null; }
  if (!stat || !stat.isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end('404 — Not found');
  }
  const entry = loadEntry(page, stat);
  const gzip = entry.gz && /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
  const body = gzip ? entry.gz : entry.raw;
  const headers = { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store', 'Content-Length': body.length, Vary: 'Accept-Encoding' };
  if (gzip) headers['Content-Encoding'] = 'gzip';
  res.writeHead(404, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return fail(res, 405, 'method'); }
  // Like GitHub Pages: /ar → /ar/, otherwise the Arabic pages' relative links would point at the English ones.
  if (pathname === '/ar') {
    const q = req.url.indexOf('?');
    res.writeHead(301, { Location: '/ar/' + (q >= 0 ? req.url.slice(q) : ''), 'Cache-Control': 'no-cache' });
    return res.end();
  }
  const full = resolveStatic(pathname);
  let stat;
  try { stat = full && fs.statSync(full); } catch { stat = null; }
  if (!stat || !stat.isFile()) return sendNotFound(req, res);
  const ext = path.extname(full).toLowerCase();
  const entry = loadEntry(full, stat);
  const headers = {
    'Content-Type': MIME[ext],
    // Third-party vendor files never change → cache for 30 days.
    // Site files are revalidated each time (cheap 304 thanks to the ETag), so edits show up immediately.
    'Cache-Control': full.includes(`${path.sep}vendor${path.sep}`) ? 'public, max-age=2592000, immutable' : 'no-cache',
    ETag: entry.etag,
    Vary: 'Accept-Encoding'
  };
  if (req.headers['if-none-match'] === entry.etag) { res.writeHead(304, headers); return res.end(); }
  const gzip = entry.gz && /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
  const body = gzip ? entry.gz : entry.raw;
  if (gzip) headers['Content-Encoding'] = 'gzip';
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

/* ---------- server ---------- */
const server = http.createServer(async (req, res) => {
  const started = Date.now();
  securityHeaders(req, res);
  let pathname = '/';
  try { pathname = new URL(req.url, 'http://localhost').pathname; } catch { return fail(res, 400, 'bad_request'); }
  // Minimal log without personal data (no IPs, no bodies)
  if (pathname.startsWith('/api/')) res.on('finish', () => console.log(`${req.method} ${pathname} → ${res.statusCode} (${Date.now() - started} ms)`));
  try {
    if (pathname.startsWith('/api/')) await handleApi(req, res, pathname);
    else serveStatic(req, res, pathname);
  } catch (err) {
    console.error('[MHK] request failed:', err);   // details stay in the server log, never in the response
    if (!res.headersSent) fail(res, 500, 'server');
    else res.end();
  }
});
server.headersTimeout = 15e3;
server.requestTimeout = 30e3;

server.listen(PORT, HOST, () => {
  const shown = HOST === '0.0.0.0' ? 'localhost' : HOST;
  console.log(`\n  CYBER SECURITY MHK — secure server running`);
  console.log(`  → http://${shown}:${PORT}`);
  console.log(`  Database: ${path.join(DATA_DIR, 'mhk.db')}`);
  console.log(`  Press Ctrl+C to stop.\n`);
});

const shutdown = () => { server.close(() => { db.close(); process.exit(0); }); setTimeout(() => process.exit(0), 2000).unref(); };
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
