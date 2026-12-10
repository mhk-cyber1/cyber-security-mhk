/* =========================================================
   IndexNow (tools/indexnow.js): the key file, which pages are
   sent after a publish, the request, and the workflow steps.
   Nothing is sent: every request goes to a fake fetch.
   Run: npm test
   ========================================================= */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, read } = require('./helpers');
const indexnow = require('../tools/indexnow');

const SITE = 'https://mhk-cyber1.github.io/cyber-security-mhk/';
const KEY_URL = SITE + indexnow.KEY_FILE;
const pageUrls = indexnow.sitemapUrls(read('sitemap.xml'));
const fileOf = url => indexnow.fileOf(url, SITE);

/** A fake live site: the local files, except the answers given in `live` (url → status, Buffer or Error). */
function fakeSite(live = {}) {
  const asked = [];
  const fetch = async (url, opts = {}) => {
    asked.push({ url, opts });
    const clean = url.replace(/\?indexnow=\d+$/, '');
    const answer = clean in live ? live[clean] : fs.readFileSync(path.join(ROOT, clean === SITE + 'sitemap.xml' ? 'sitemap.xml' : fileOf(clean)));
    if (answer instanceof Error) throw answer;
    const status = typeof answer === 'number' ? answer : 200;
    const body = Buffer.isBuffer(answer) ? answer : Buffer.from(String(answer));
    return { status, arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.length), text: async () => body.toString() };
  };
  return { fetch, asked };
}

test('the key file is published next to index.html and holds only the key', () => {
  assert.match(indexnow.KEY, /^[A-Za-z0-9-]{8,128}$/, '8 to 128 letters, digits or dashes');
  assert.equal(read(indexnow.KEY_FILE), indexnow.KEY, 'nothing but the key, no line break');
  const txt = fs.readdirSync(ROOT).filter(f => f.endsWith('.txt')).sort();
  assert.deepEqual(txt, [indexnow.KEY_FILE, 'robots.txt'].sort(), 'no old key file left behind');
  assert.ok(!read('sitemap.xml').includes(indexnow.KEY), 'the key file is not a page');
  assert.ok(!read('sw.js').includes(indexnow.KEY), 'not saved for offline use');
  const yml = read('.github/workflows/publish.yml');
  for (const dir of ['server', 'src', 'tools', 'tests']) assert.match(yml, new RegExp(`--exclude '/${dir}'`));   // it is in the root, so it is published
});

test('the site address and page files come from sitemap.xml', () => {
  assert.equal(indexnow.siteUrl(), SITE);
  assert.equal(pageUrls.length, 28);
  assert.equal(fileOf(SITE), 'index.html');
  assert.equal(fileOf(SITE + 'ar/'), 'ar/index.html');
  assert.equal(fileOf(SITE + 'ar/ctf.html'), 'ar/ctf.html');
  for (const url of pageUrls) assert.ok(fs.existsSync(path.join(ROOT, fileOf(url))), `${url} → ${fileOf(url)} exists`);
});

test('the request names the key file and only lists pages inside the site folder', () => {
  const urls = [SITE, SITE + 'ar/ctf.html'];
  assert.deepEqual(indexnow.payload(urls, SITE), { host: 'mhk-cyber1.github.io', key: indexnow.KEY, keyLocation: KEY_URL, urlList: urls });
  assert.throws(() => indexnow.payload(['https://mhk-cyber1.github.io/other-repo/'], SITE), /not inside/);
  assert.throws(() => indexnow.payload(['https://evil.example/cyber-security-mhk/'], SITE), /not inside/);
  assert.throws(() => indexnow.payload([], SITE), /1 to 10000/);
});

test('when nothing changed, nothing is sent (the live copy is fetched past the cache)', async () => {
  const site = fakeSite();
  const r = await indexnow.changedUrls(ROOT, { fetch: site.fetch });
  assert.deepEqual(r.changed, []);
  assert.deepEqual(r.unknown, []);
  assert.equal(site.asked.length, pageUrls.length + 1, 'every page plus the live sitemap');
  assert.ok(site.asked.every(a => /\?indexnow=\d+$/.test(a.url) && a.opts.cache === 'no-store'), 'cache-busting address, no stored copy');
});

test('changed, new and removed pages are sent; pages that could not be fetched are not', async () => {
  const liveMap = read('sitemap.xml').replace('</urlset>', `  <url><loc>${SITE}old-page.html</loc></url>\n</urlset>`);
  const site = fakeSite({
    [SITE + 'ctf.html']: 'an older version of the page',
    [SITE + 'ar/glossary.html']: 404,                     // not live yet: a new page
    [SITE + 'quizzes.html']: 503,                         // the live site had a problem
    [SITE + 'tools.html']: new Error('socket hang up'),   // the network had a problem
    [SITE + 'sitemap.xml']: liveMap                       // old-page.html is no longer in the new sitemap
  });
  const r = await indexnow.changedUrls(ROOT, { fetch: site.fetch });
  assert.deepEqual(r.changed, [SITE + 'ctf.html', SITE + 'ar/glossary.html', SITE + 'old-page.html']);
  assert.equal(r.unknown.length, 2);
  assert.match(r.unknown.join(' '), /quizzes\.html \(HTTP 503\).*tools\.html \(socket hang up\)/);
});

test('if the live sitemap cannot be read, removed pages are reported as not checked', async () => {
  const site = fakeSite({ [SITE + 'sitemap.xml']: 500 });
  const r = await indexnow.changedUrls(ROOT, { fetch: site.fetch });
  assert.deepEqual(r.changed, []);
  assert.match(r.unknown.join(' '), /sitemap\.xml \(HTTP 500\): removed pages not checked/);
});

test('sending: one JSON POST to api.indexnow.org; 200 and 202 are success', async () => {
  for (const status of [200, 202]) {
    const sent = [];
    const fetch = async (url, opts) => { sent.push({ url, opts }); return { status, text: async () => '' }; };
    const r = await indexnow.submit([SITE + 'ctf.html'], { fetch, wait: async () => {} });
    assert.deepEqual(r, { ok: true, status, attempts: 1 });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].url, 'https://api.indexnow.org/indexnow');
    assert.equal(sent[0].opts.method, 'POST');
    assert.equal(sent[0].opts.headers['Content-Type'], 'application/json; charset=utf-8');
    assert.deepEqual(JSON.parse(sent[0].opts.body), indexnow.payload([SITE + 'ctf.html'], SITE));
  }
});

test('sending: network and server errors are tried 3 times; refusals are explained and not retried', async () => {
  const run = async answers => {
    let i = 0;
    const waits = [];
    const fetch = async () => { const a = answers[Math.min(i++, answers.length - 1)]; if (a instanceof Error) throw a; return { status: a, text: async () => `answer ${a}` }; };
    const r = await indexnow.submit([SITE], { fetch, wait: async ms => { waits.push(ms); } });
    return { ...r, calls: i, waits };
  };
  const flaky = await run([new Error('ECONNRESET'), 503, 200]);
  assert.equal(flaky.ok, true);
  assert.equal(flaky.calls, 3);
  assert.deepEqual(flaky.waits, [5000, 10000]);
  const down = await run([new Error('ECONNRESET')]);
  assert.equal(down.ok, false);
  assert.equal(down.calls, 3);
  assert.equal(down.reason, 'no answer');
  for (const status of [400, 403, 422, 429]) {
    const refused = await run([status]);
    assert.equal(refused.ok, false);
    assert.equal(refused.calls, 1, `${status} is not retried`);
    assert.equal(refused.reason, indexnow.REFUSED[status]);
    assert.equal(refused.detail, `answer ${status}`);
  }
});

test('the publish workflow compares before publishing and sends only after the site is live', () => {
  const yml = read('.github/workflows/publish.yml');
  const at = s => { const i = yml.indexOf(s); assert.ok(i >= 0, `workflow has: ${s}`); return i; };
  // compared with the live site in the test job, after the site files are collected, before they replace it
  assert.ok(at('run: npm test') < at('run: node tools/indexnow.js changed _site'));
  assert.ok(at('Collect the public site files') < at('run: node tools/indexnow.js changed _site'));
  assert.ok(at('run: node tools/indexnow.js changed _site') < at('upload-pages-artifact'));
  assert.match(yml, /indexnow: \$\{\{ steps\.changed\.outputs\.urls \}\}/, 'the list leaves the test job as an output');
  const job = yml.slice(at('\n  indexnow:'));
  assert.match(job, /needs: \[test, publish\]/, 'sent only after the publish succeeded');
  assert.match(job, /if: needs\.test\.outputs\.indexnow != ''/, 'skipped when nothing changed');
  assert.match(job, /continue-on-error: true/, 'a refusal never fails the publish run');
  assert.match(job, /permissions:\n {6}contents: read\n/, 'read-only token');
  assert.match(job, /persist-credentials: false/);
  // the page list reaches the script through the environment, never pasted into the shell command
  assert.match(job, /env:\n {10}URLS: \$\{\{ needs\.test\.outputs\.indexnow \}\}\n {8}run: node tools\/indexnow\.js submit/);
  for (const line of yml.split('\n').filter(l => /^\s*run:/.test(l))) assert.ok(!line.includes('${{'), `no expression inside a command: ${line.trim()}`);
});
