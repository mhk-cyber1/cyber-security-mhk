/* =========================================================
   IndexNow: tell search engines right away which pages were
   added, changed or deleted, instead of waiting for their next
   crawl. One request reaches every IndexNow engine (Bing,
   Yandex, Seznam, Naver, Yep, Amazon …). Google does not use
   IndexNow; it reads sitemap.xml.

   The publish workflow (.github/workflows/publish.yml) runs:
     node tools/indexnow.js changed _site
        before publishing: compares every page of sitemap.xml
        with the live copy and saves the pages that differ,
        are new, or were removed (GITHUB_OUTPUT "urls")
     node tools/indexnow.js submit
        after publishing: sends those pages (env URLS)

   The rules (https://www.indexnow.org/documentation): send only
   pages that were added, updated or deleted, never the whole
   site again. The key is public by design: tools/build.js
   writes it as <key>.txt next to index.html, which proves the
   requests come from the site's owner. That file sits inside
   the site folder, so every request names it (keyLocation)
   and may only list pages inside that folder.
   ========================================================= */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const KEY = '5e2c7a2bf1eb2fc097bd7180329f6fd0';       // a new key needs no other change: the build writes its file
const KEY_FILE = KEY + '.txt';
const ENDPOINT = 'https://api.indexnow.org/indexnow';  // shared with every engine that takes part
const MAX_URLS = 10000;                                 // per request
if (!/^[A-Za-z0-9-]{8,128}$/.test(KEY)) throw new Error('IndexNow key: 8 to 128 letters, digits or dashes');

/** What each refusal means (from the IndexNow documentation). */
const REFUSED = {
  400: 'the request is malformed',
  403: 'the key file was not found on the site, or it does not hold the key',
  422: 'a page is outside the site folder, or the key does not match',
  429: 'too many requests: send again in 10 minutes at the earliest'
};

/** Page addresses listed in a sitemap, in order. */
const sitemapUrls = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

/** The site address: the first page of sitemap.xml (tools/build.js lists the home page first, from SITE_URL). */
function siteUrl(dir = ROOT) {
  const first = sitemapUrls(fs.readFileSync(path.join(dir, 'sitemap.xml'), 'utf8'))[0];
  if (!first || !/^https:\/\/[^/]+\/(?:[^?#]+\/)?$/.test(first)) throw new Error(`sitemap.xml: the first page must be the home page, not ${first}`);
  return first;
}

/** The file behind a page address: …/ → index.html, …/ar/ → ar/index.html, …/ctf.html → ctf.html */
function fileOf(url, site) {
  const rel = url.slice(site.length);
  return rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel;
}

/** The request body for these pages. */
function payload(urls, site) {
  const outside = urls.filter(u => !u.startsWith(site));
  if (outside.length) throw new Error(`IndexNow: not inside ${site}: ${outside.join(', ')}`);
  if (!urls.length || urls.length > MAX_URLS) throw new Error(`IndexNow: 1 to ${MAX_URLS} pages per request, not ${urls.length}`);
  return { host: new URL(site).host, key: KEY, keyLocation: site + KEY_FILE, urlList: urls };
}

/**
 * Pages of the site folder `dir` that differ from the live site: changed, new (404 live),
 * or removed (in the live sitemap, not in the new one). A page that could not be fetched
 * is reported in `unknown` and not sent, so a network problem never resends the whole site.
 */
async function changedUrls(dir, { fetch = globalThis.fetch } = {}) {
  const site = siteUrl(dir);
  const pages = sitemapUrls(fs.readFileSync(path.join(dir, 'sitemap.xml'), 'utf8'));
  const bust = `?indexnow=${Date.now()}`;               // past the 10-minute cache, so the comparison sees what is really live
  const get = async url => {
    try {
      const res = await fetch(url + bust, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
      return { status: res.status, body: res.status === 200 ? Buffer.from(await res.arrayBuffer()) : null };
    } catch (err) {
      return { status: 0, error: err.message };
    }
  };
  const live = [];
  for (let i = 0; i < pages.length; i += 6) live.push(...await Promise.all(pages.slice(i, i + 6).map(get)));   // 6 at a time
  const changed = [], unknown = [];
  pages.forEach((url, i) => {
    const r = live[i];
    if (r.status === 200) { if (!r.body.equals(fs.readFileSync(path.join(dir, fileOf(url, site))))) changed.push(url); }
    else if (r.status === 404 || r.status === 410) changed.push(url);                  // a new page
    else unknown.push(`${url} (${r.status ? 'HTTP ' + r.status : r.error})`);
  });
  const map = await get(site + 'sitemap.xml');
  if (map.status === 200) {
    for (const url of sitemapUrls(map.body.toString('utf8'))) if (url.startsWith(site) && !pages.includes(url)) changed.push(url);   // removed
  } else {
    unknown.push(`${site}sitemap.xml (${map.status ? 'HTTP ' + map.status : map.error}): removed pages not checked`);
  }
  return { site, changed, unknown };
}

/** Send the pages. Network errors and server errors are tried 3 times; a refusal is not retried. */
async function submit(urls, { dir = ROOT, fetch = globalThis.fetch, wait = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const body = JSON.stringify(payload(urls, siteUrl(dir)));
  for (let attempt = 1; ; attempt++) {
    let status = 0, detail = '';
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body, signal: AbortSignal.timeout(30000) });
      status = res.status;
      detail = (await res.text()).trim().slice(0, 300);
    } catch (err) {
      detail = err.message;
    }
    if (status === 200 || status === 202) return { ok: true, status, attempts: attempt };
    if ((status === 0 || status >= 500) && attempt < 3) { await wait(attempt * 5000); continue; }
    return { ok: false, status, attempts: attempt, reason: REFUSED[status] || (status ? 'unexpected answer' : 'no answer'), detail };
  }
}

async function main([command, dir = ROOT]) {
  if (command === 'changed') {
    const { changed, unknown } = await changedUrls(path.resolve(dir));
    for (const u of unknown) console.log(`::warning title=IndexNow::Could not compare with the live site, not sent: ${u}`);
    console.log(changed.length
      ? `${changed.length} page(s) differ from the live site:\n  ${changed.join('\n  ')}`
      : 'Every page matches the live site: nothing to send.');
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `urls=${changed.join(' ')}\n`);
    return 0;
  }
  if (command === 'submit') {
    const urls = (process.env.URLS || '').split(/\s+/).filter(Boolean);
    if (!urls.length) { console.log('No pages to send.'); return 0; }
    const r = await submit(urls);
    const list = urls.map(u => `- ${u}`).join('\n');
    if (r.ok) {
      console.log(`::notice title=IndexNow::Sent ${urls.length} page(s): HTTP ${r.status}${r.status === 202 ? ' (accepted; the key file is being checked)' : ''}`);
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### IndexNow: ${urls.length} page(s) sent (HTTP ${r.status})\n\n${list}\n`);
      return 0;
    }
    console.log(`::error title=IndexNow::Not sent: HTTP ${r.status || 'none'}, ${r.reason}. ${r.detail}`);
    return 1;
  }
  console.error('Usage: node tools/indexnow.js changed <site folder>   |   URLS="…" node tools/indexnow.js submit');
  return 2;
}

if (require.main === module) main(process.argv.slice(2)).then(code => { process.exitCode = code; });

module.exports = { KEY, KEY_FILE, ENDPOINT, REFUSED, sitemapUrls, siteUrl, fileOf, payload, changedUrls, submit, main };
