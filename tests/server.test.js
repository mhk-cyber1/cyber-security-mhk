/* =========================================================
   server/server.js: pages, security headers, private files,
   CSRF protection, accounts, progress sync and rate limits.
   Uses its own server on a free port with an empty database
   in the temp folder (server/data is never touched).
   ========================================================= */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { startServer } = require('./helpers');

let server;
test.before(async () => { server = await startServer(); });
test.after(async () => { await server.cleanup(); });

const url = path => server.base + path.replace(/^\//, '');
const get = (path, headers = {}) => fetch(url(path), { headers, redirect: 'manual' });
/** A request exactly as written (fetch would clean up "/../" before sending it). */
const raw = (path, method = 'GET') => new Promise((resolve, reject) => {
  const req = http.request({ host: '127.0.0.1', port: server.port, path, method }, res => {
    let body = '';
    res.on('data', d => { body += d; });
    res.on('end', () => resolve({ status: res.statusCode, body }));
  });
  req.on('error', reject);
  req.end();
});
/** API call the way the site makes it: JSON, X-MHK header, same origin. */
const api = (method, path, body, { cookie = '', headers = {} } = {}) => fetch(url(path), {
  method,
  headers: {
    'Content-Type': 'application/json', 'X-MHK': '1', Origin: server.base.slice(0, -1),
    ...(cookie ? { Cookie: cookie } : {}), ...headers
  },
  body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body))
});
const json = async res => ({ status: res.status, ...(await res.json()) });
const sessionOf = res => (res.headers.get('set-cookie') || '').split(';')[0];

test('pages are served in both languages', async t => {
  await t.test('home page', async () => {
    const res = await get('/', { 'Accept-Encoding': 'gzip' });
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /^text\/html/);
    assert.equal(res.headers.get('content-encoding'), 'gzip');
    const html = await res.text();
    assert.match(html, /<html data-mhk-server="1" lang="en"/, 'marks pages as served by this server');
  });
  await t.test('/ar redirects to /ar/ (like GitHub Pages), keeping the query', async () => {
    let res = await get('/ar');
    assert.equal(res.status, 301);
    assert.equal(res.headers.get('location'), '/ar/');
    res = await get('/ar?q=dns');
    assert.equal(res.headers.get('location'), '/ar/?q=dns');
  });
  await t.test('/ar/ is the Arabic home page', async () => {
    const res = await get('/ar/');
    assert.equal(res.status, 200);
    assert.match(await res.text(), /lang="ar" dir="rtl"/);
  });
  await t.test('addresses without .html work', async () => {
    assert.match(await (await get('/ctf')).text(), /<title>CTF Challenges/);
    assert.match(await (await get('/ar/ctf')).text(), /<title>تحديات CTF/);
  });
  await t.test('a missing page gets 404.html, with links that work at any depth', async () => {
    for (const path of ['/nope.html', '/ar/old/deep/page.html']) {
      const res = await get(path);
      assert.equal(res.status, 404);
      assert.equal(res.headers.get('cache-control'), 'no-store');
      const html = await res.text();
      assert.match(html, /data-page="notfound"/);
      assert.match(html, /data-root="\/"/, 'GitHub Pages path swapped for "/"');
      assert.match(html, /href="\/style\.css"/);
      assert.doesNotMatch(html, /="\/cyber-security-mhk\//, 'no link left on the GitHub Pages path');
    }
  });
  await t.test('unchanged files answer 304 (ETag)', async () => {
    const first = await get('/style.css');
    const etag = first.headers.get('etag');
    assert.ok(etag);
    assert.equal((await get('/style.css', { 'If-None-Match': etag })).status, 304);
  });
  await t.test('caching: vendor files for 30 days, site files checked each time', async () => {
    assert.match((await get('/assets/vendor/fonts/fonts.css')).headers.get('cache-control'), /max-age=2592000, immutable/);
    assert.equal((await get('/script.js')).headers.get('cache-control'), 'no-cache');
    const font = await get('/assets/icon-font/icons.woff2');
    assert.equal(font.status, 200);
    assert.equal(font.headers.get('content-type'), 'font/woff2');
  });
});

test('security headers on pages and the API', async () => {
  for (const path of ['/', '/api/health']) {
    const res = await get(path);
    const h = name => res.headers.get(name) || '';
    assert.match(h('content-security-policy'), /default-src 'self'/, path);
    assert.match(h('content-security-policy'), /frame-ancestors 'none'|frame-src 'none'/, path);
    assert.equal(h('x-content-type-options'), 'nosniff', path);
    assert.equal(h('x-frame-options'), 'DENY', path);
    assert.equal(h('referrer-policy'), 'no-referrer', path);
    assert.match(h('permissions-policy'), /camera=\(\)/, path);
    assert.equal(h('cross-origin-opener-policy'), 'same-origin', path);
    assert.equal(h('strict-transport-security'), '', 'no HSTS over plain http');
  }
});

test('private files are never served', async () => {
  const paths = [
    '/server/server.js', '/server/data/mhk.db', '/tools/build.js', '/src/pages/index.html', '/tests/helpers.js',
    '/package.json', '/README.md', '/.gitignore', '/server/list-messages.js',
    '/assets/../server/server.js', '/%2e%2e/package.json', '/assets/%2e%2e/server/server.js',
    '/assets/..%5cserver%5cserver.js', '/assets/..\\server\\server.js', '/index.html%00.js', '/%00', '/ar/../server/server.js'
  ];
  for (const path of paths) {
    const res = await raw(path);
    assert.ok([400, 404].includes(res.status), `${path} → ${res.status}`);
    assert.doesNotMatch(res.body, /DatabaseSync|"engines"|SQLite format/, `${path} leaked a private file`);
  }
});

test('only GET and HEAD for pages', async () => {
  assert.equal((await raw('/index.html', 'POST')).status, 405);
  assert.equal((await raw('/index.html', 'HEAD')).status, 200);
});

test('API: routes and errors', async () => {
  assert.deepEqual(await json(await get('/api/health')), { status: 200, ok: true, app: 'cyber-security-mhk', version: 1 });
  assert.equal((await json(await get('/api/nope'))).error, 'not_found');
  assert.equal((await json(await get('/api/contact'))).status, 405);
  const big = await api('POST', '/api/contact', JSON.stringify({ message: 'x'.repeat(11 * 1024) }));
  assert.equal(big.status, 413, 'body over 10 KB is refused');
  assert.equal((await json(await api('POST', '/api/contact', '{not json'))).error, 'bad_request');
});

test('API: CSRF protection on every change', async () => {
  const message = { name: 'Test', email: 'test@example.com', subject: 'Hello', message: 'A test message.' };
  const cases = [
    ['no X-MHK header', { 'X-MHK': '' }],
    ['form content type', { 'Content-Type': 'text/plain' }],
    ['another site as Origin', { Origin: 'http://evil.example' }],
    ['cross-site fetch', { 'Sec-Fetch-Site': 'cross-site' }]
  ];
  for (const [label, headers] of cases) {
    const res = await json(await api('POST', '/api/contact', message, { headers }));
    assert.deepEqual([res.status, res.error], [403, 'csrf'], label);
  }
});

test('API: contact form checks its input', async () => {
  const ok = { name: 'Test', email: 'test@example.com', subject: 'Hello', message: 'A test message.' };
  assert.equal((await api('POST', '/api/contact', ok)).status, 201);
  assert.equal((await json(await api('POST', '/api/contact', { ...ok, email: 'not-an-email' }))).error, 'email');
  assert.equal((await json(await api('POST', '/api/contact', { ...ok, message: 'short' }))).error, 'message');
  assert.equal((await json(await api('POST', '/api/contact', { ...ok, name: 'x' }))).error, 'name');
});

test('API: accounts, sessions and progress sync', async t => {
  const user = { name: 'Test Learner', email: 'learner@example.com', password: 'correct horse battery' };
  let cookie;

  await t.test('register checks its input', async () => {
    assert.equal((await json(await api('POST', '/api/register', { ...user, email: 'bad' }))).error, 'email');
    assert.equal((await json(await api('POST', '/api/register', { ...user, password: 'short' }))).error, 'password');
  });
  await t.test('register signs in with a safe session cookie', async () => {
    const res = await api('POST', '/api/register', user);
    assert.equal(res.status, 201);
    const setCookie = res.headers.get('set-cookie');
    assert.match(setCookie, /^mhk_sid=[A-Za-z0-9_-]{43};/);
    assert.match(setCookie, /HttpOnly/);
    assert.match(setCookie, /SameSite=Strict/);
    assert.match(setCookie, /Path=\//);
    cookie = sessionOf(res);
    const body = await res.json();
    assert.deepEqual(body.user, { name: user.name, email: user.email });
  });
  await t.test('the same e-mail cannot register twice (any letter case)', async () => {
    assert.equal((await api('POST', '/api/register', { ...user, email: 'LEARNER@example.com' })).status, 409);
  });
  await t.test('/api/me returns the user, never the password hash', async () => {
    const me = await json(await get('/api/me', { Cookie: cookie }));
    assert.equal(me.user.email, user.email);
    assert.doesNotMatch(JSON.stringify(me), /pass|hash|scrypt/i);
  });
  await t.test('progress is saved, and junk in it is dropped', async () => {
    const hostile = {
      progress: { 'cyber-basics': [0, 1, 1, '2', 999, -1, 1.5], 'BAD KEY': [1], __proto__: { polluted: true } },
      labs: { quiz: { 'cyber-basics': { best: 1e9, passed: 'yes' }, x: { best: 50 } }, ctf: ['b64', '<script>', 42, 'b64'] },
      extra: 'ignored'
    };
    assert.equal((await api('PUT', '/api/progress', hostile, { cookie })).status, 200);
    const { state } = await json(await get('/api/me', { Cookie: cookie }));
    assert.deepEqual(state, { progress: { 'cyber-basics': [0, 1] }, labs: { quiz: { 'cyber-basics': { best: 100, passed: false } }, ctf: ['b64'] } });
  });
  await t.test('progress needs a session; forged cookies are ignored', async () => {
    assert.equal((await api('PUT', '/api/progress', {})).status, 401);
    assert.equal((await json(await get('/api/me', { Cookie: 'mhk_sid=' + 'A'.repeat(43) }))).user, null);
    assert.equal((await json(await get('/api/me', { Cookie: "mhk_sid=' OR 1=1 --" }))).user, null);
  });
  await t.test('wrong password and unknown e-mail get the same answer', async () => {
    const wrong = await json(await api('POST', '/api/login', { email: user.email, password: 'wrong password!' }));
    const unknown = await json(await api('POST', '/api/login', { email: 'nobody@example.com', password: 'wrong password!' }));
    assert.deepEqual([wrong.status, wrong.error], [401, 'creds']);
    assert.deepEqual([unknown.status, unknown.error], [401, 'creds']);
  });
  await t.test('logout ends the session for good', async () => {
    const res = await api('POST', '/api/logout', {}, { cookie });
    assert.match(res.headers.get('set-cookie'), /Max-Age=0/);
    assert.equal((await json(await get('/api/me', { Cookie: cookie }))).user, null, 'the old cookie no longer works');
  });
  await t.test('login, then deleting the account removes it', async () => {
    const res = await api('POST', '/api/login', { email: user.email, password: user.password });
    assert.equal(res.status, 200);
    const fresh = sessionOf(res);
    assert.deepEqual((await res.json()).state.labs.ctf, ['b64'], 'progress comes back after login');
    assert.equal((await api('DELETE', '/api/me', undefined, { cookie: fresh })).status, 200);
    assert.equal((await json(await get('/api/me', { Cookie: fresh }))).user, null);
    assert.equal((await api('POST', '/api/login', { email: user.email, password: user.password })).status, 401);
  });
});

test('API: rate limits stop flooding', async () => {
  const message = { name: 'Test', email: 'test@example.com', subject: 'Hello', message: 'A test message.' };
  const statuses = [];
  for (let i = 0; i < 6; i++) statuses.push((await api('POST', '/api/contact', message)).status);
  assert.equal(statuses.at(-1), 429, `contact form: ${statuses.join(',')}`);
  const logins = [];
  for (let i = 0; i < 12; i++) logins.push((await api('POST', '/api/login', { email: 'x@example.com', password: 'wrong password!' })).status);
  assert.equal(logins.at(-1), 429, `login: ${logins.join(',')}`);
});
