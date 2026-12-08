/* =========================================================
   Built files: up to date, valid, and safe.
   No browser or server needed.  Run: npm test
   ========================================================= */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const { ROOT, read, exists, builtPages } = require('./helpers');

const SITE = 'https://mhk-cyber1.github.io/cyber-security-mhk/';
const BASE_PATH = new URL(SITE).pathname;              // /cyber-security-mhk/ (used by 404.html)
const pages = builtPages();
const html = Object.fromEntries(pages.map(p => [p, read(p)]));
const dirOf = p => (p.includes('/') ? p.slice(0, p.lastIndexOf('/') + 1) : '');
const resolve = (from, href) => (href.startsWith(BASE_PATH) ? href.slice(BASE_PATH.length) : path.posix.normalize(dirOf(from) + href));
const urlOf = p => SITE + p.replace(/(^|\/)index\.html$/, '$1');   // home pages use their folder address
const fileOf = url => { const rel = url.slice(SITE.length); return rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel; };
const isRuntime = p => /<html[^>]*data-lang-mode="runtime"/.test(html[p]);
const AUTHOR = { en: 'Mohammed Hamed', ar: 'محمد حامد' };   // as on the about page, bylines and structured data
const TOPIC_PAGES = ['fundamentals.html', 'ethical-hacking.html', 'security-lab.html', 'ctf.html', 'tools.html', 'network-lab.html', 'soc.html'];

test('the built pages match their sources (node tools/build.js --check)', () => {
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'tools', 'build.js'), '--check'], { cwd: ROOT, stdio: 'pipe' });
  } catch (err) {
    assert.fail(String(err.stderr || err.stdout || err.message).trim());
  }
});

test('there are 16 English pages and 15 Arabic pages', () => {
  assert.equal(pages.filter(p => !p.startsWith('ar/')).length, 16);
  assert.equal(pages.filter(p => p.startsWith('ar/')).length, 15);
  assert.ok(!exists('ar/404.html'), '404.html exists once, in the root');
});

test('every English text has an Arabic translation and the other way round', () => {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const f of ['assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js', 'assets/academy-data.js']) vm.runInContext(read(f), sandbox, { filename: f });
  const { en, ar } = sandbox.window.MHK_DATA.I18N;
  assert.deepEqual(Object.keys(en).filter(k => !(k in ar)), [], 'keys missing in Arabic');
  assert.deepEqual(Object.keys(ar).filter(k => !(k in en)), [], 'keys missing in English');
  const empty = Object.keys(en).filter(k => en[k] === '' || ar[k] === '');
  assert.deepEqual(empty, [], 'empty translations');
});

for (const p of pages) {
  test(`${p}: safe, valid and complete`, async t => {
    const h = html[p];
    const ar = p.startsWith('ar/');
    const htmlTag = h.match(/<html[^>]*>/)[0];

    await t.test('strict Content-Security-Policy, no inline scripts or event handlers', () => {
      const csp = (h.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
      assert.match(csp, /default-src 'self'/);
      assert.match(csp, /script-src 'self'(;|$)/, 'scripts only from the site itself');
      assert.match(csp, /object-src 'none'/);
      assert.match(csp, /base-uri 'none'/);
      assert.doesNotMatch(h, /<script(?![^>]*\b(?:src=|type="application\/ld\+json"))[^>]*>/i, 'inline <script>');
      assert.doesNotMatch(h.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<!--[\s\S]*?-->/g, ''), /\son[a-z]+\s*=/i, 'on*= event handler attribute');
      assert.doesNotMatch(h, /\s(?:src|href)="(?:https?:)?\/\/(?!mhk-cyber1\.github\.io)[^"]+\.(?:js|css)"/i, 'script or style from another site');
    });

    await t.test('ids are unique and ARIA references exist', () => {
      const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
      const dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
      assert.deepEqual(dup, [], 'duplicate ids');
      const set = new Set(ids);
      const missing = [...h.matchAll(/aria-(?:labelledby|describedby|controls)="([^"]+)"/g)].flatMap(m => m[1].split(' ')).filter(id => !set.has(id));
      assert.deepEqual(missing, [], 'aria-* points at a missing id');
    });

    await t.test('links point at pages and sections that exist', () => {
      const broken = [];
      for (const m of h.matchAll(/href="([^"#:?]*\.html)?(#[^"]*)?"/g)) {
        const file = m[1] ? resolve(p, m[1]) : p;
        if (!html[file]) { broken.push(m[0]); continue; }
        const hash = m[2];
        if (hash && hash.length > 1 && !new RegExp(`\\sid="${hash.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(html[file])) broken.push(m[0]);
      }
      assert.deepEqual(broken, []);
    });

    await t.test('every file the page loads exists', () => {
      const missing = [];
      for (const m of h.matchAll(/\s(?:src|href)="([^"#:?]+\.(?:css|js|png|svg|ico|webmanifest|woff2|json|xml|txt))(?:\?[^"]*)?"/g)) {
        if (m[1].startsWith('/') && !m[1].startsWith(BASE_PATH)) { missing.push(m[1] + ' (absolute path outside the site)'); continue; }
        if (!exists(resolve(p, m[1]))) missing.push(m[1]);
      }
      assert.deepEqual(missing, []);
    });

    await t.test('page language: lang, dir and only its own language blocks', () => {
      if (isRuntime(p)) {
        assert.equal(p, '404.html', 'only 404.html is translated in the browser');
        assert.match(htmlTag, new RegExp(`data-root="${BASE_PATH}"`), '404.html uses the absolute site path');
        return;
      }
      assert.match(htmlTag, ar ? /\slang="ar" dir="rtl"/ : /\slang="en" dir="ltr"/);
      assert.doesNotMatch(h, new RegExp(`class="lang-block"[^>]*data-lang="${ar ? 'en' : 'ar'}"`), 'a block in the other language was left in the page');
      if (ar) {
        // data-i18n text must be Arabic (product names like CTF or SOC are fine)
        const english = [...h.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)]
          .filter(m => /[A-Za-z]{4,}/.test(m[2]) && !/[؀-ۿ]/.test(m[2]) && !/MHK|CTF|SOC|OSINT|Wireshark|Nmap/.test(m[2]))
          .map(m => m[1]);
        assert.deepEqual(english, [], 'untranslated text on an Arabic page');
      }
    });

    await t.test('the other language version is linked (language button, hreflang, canonical)', () => {
      if (isRuntime(p)) {
        assert.match(h, /<button type="button" class="icon-btn lang-btn" id="lang-btn"/, '404.html switches language in place');
        return;
      }
      const alt = (htmlTag.match(/data-alt="([^"]+)"/) || [])[1];
      assert.ok(alt, 'data-alt is set');
      assert.ok(html[resolve(p, alt)], `data-alt points at ${alt}`);
      assert.equal(resolve(p, alt).startsWith('ar/'), !ar, 'data-alt points at the other language');
      const button = (h.match(/<a href="([^"]+)" class="icon-btn lang-btn"/) || [])[1];
      assert.equal(button, alt, 'the language button links the other version');
      const canonical = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
      if (/name="robots" content="noindex/.test(h)) return;   // offline.html is not indexed
      assert.equal(canonical, urlOf(p), 'canonical is the page itself');
      const alternates = Object.fromEntries([...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2]]));
      assert.deepEqual(Object.keys(alternates).sort(), ['ar', 'en', 'x-default']);
      for (const url of Object.values(alternates)) assert.ok(html[fileOf(url)], `hreflang target exists: ${url}`);
      assert.equal(alternates[ar ? 'ar' : 'en'], urlOf(p), 'hreflang lists the page itself');
    });

    await t.test('title and description in the page language', () => {
      const title = (h.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
      const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
      assert.match(title, /CYBER SECURITY MHK/);
      assert.ok(desc.length >= 15 && desc !== 'undefined', 'description is set');
      if (ar && !isRuntime(p)) {
        assert.match(title + desc, /[؀-ۿ]/, 'Arabic title or description');
      }
    });

    await t.test('names its author, and the footer credits them and links the legal pages', () => {
      assert.match(h, new RegExp(`<meta name="author" content="${ar ? AUTHOR.ar : AUTHOR.en}">`));
      const foot = h.slice(h.indexOf('<footer class="site-footer">'));
      assert.match(foot, /<a href="[^"]*about\.html#founder" class="footer-author" data-i18n="author\.name">/, 'footer byline links the founder');
      assert.match(foot, /<a href="[^"]*terms\.html" data-i18n="nav\.terms">/, 'footer links the terms of use');
      assert.match(foot, /<a href="[^"]*security-policy\.html" data-i18n="nav\.secpolicy">/, 'footer links the security policy');
      assert.match(foot, /data-open-privacy/, 'footer opens the privacy policy');
    });

    await t.test('structured data is valid and points at the author and publisher', () => {
      const blocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
      const file = p.replace(/^ar\//, '');
      const expected = { 'index.html': 'WebSite', 'about.html': 'AboutPage', 'terms.html': 'WebPage', 'security-policy.html': 'WebPage' }[file]
        || (TOPIC_PAGES.includes(file) ? 'Article' : null);
      if (!expected) { assert.equal(blocks.length, 0, 'no structured data on this page'); return; }
      assert.equal(blocks.length, 1);
      const byType = Object.fromEntries(blocks[0]['@graph'].map(n => [n['@type'], n]));
      assert.ok(byType[expected], `${expected} node`);
      assert.equal(byType.Person.name, ar ? AUTHOR.ar : AUTHOR.en);
      assert.equal(byType.Organization.name, 'CYBER SECURITY MHK');
      assert.equal(byType.Organization.founder['@id'], byType.Person['@id']);
      const main = byType[expected];
      assert.equal(main.inLanguage, ar ? 'ar' : 'en');
      if (expected === 'Article' || expected === 'WebPage') {
        assert.equal(main.author['@id'], byType.Person['@id']);
        assert.equal(main.publisher['@id'], byType.Organization['@id']);
        const updated = (h.match(/data-i18n="topic\.updated">[^<]*<\/span><strong dir="ltr">([^<]+)</) || [])[1];
        assert.equal(main.dateModified, updated, 'dateModified matches the "Updated" date on the page');
      }
    });
  });
}

test('topic guides and policy pages show a byline that links the founder', () => {
  const withByline = pages.filter(p => [...TOPIC_PAGES, 'terms.html', 'security-policy.html'].includes(p.replace(/^ar\//, '')));
  assert.equal(withByline.length, 18);
  for (const p of withByline) {
    const name = p.startsWith('ar/') ? AUTHOR.ar : AUTHOR.en;
    const byline = new RegExp(`<div class="topic-meta-author">.*<a href="about\\.html#founder" data-i18n="author\\.name">${name}</a></div>`);
    assert.ok(byline.test(html[p]), `${p}: byline`);
    if (!p.endsWith('terms.html')) assert.ok(html[p].includes('<ul class="t-refs"'), `${p}: has a list of trusted sources`);
  }
});

test('about page: a founder section, real contact channels, and no contact form on static hosting', () => {
  for (const p of ['about.html', 'ar/about.html']) {
    const h = html[p];
    const name = p.startsWith('ar/') ? AUTHOR.ar : AUTHOR.en;
    assert.ok(h.includes('<section id="founder"'), `${p}: founder section`);
    assert.ok(h.includes(`<h3 class="founder-name" data-i18n="author.name">${name}</h3>`), `${p}: founder name`);
    assert.ok(h.includes('<a href="https://github.com/mhk-cyber1/cyber-security-mhk/issues/new" class="btn btn-sm channel-btn" target="_blank" rel="noopener noreferrer">'), `${p}: public questions go to GitHub issues`);
    assert.ok(h.includes('<a href="security-policy.html" class="btn btn-sm channel-btn">'), `${p}: security reports go through the policy`);
    // nothing could receive the form on GitHub Pages; assets/server-sync.js shows it when server/server.js runs
    assert.ok(h.includes('<div class="card contact-card" id="contact-form-card" hidden>'), `${p}: the contact form is hidden`);
    assert.ok(!/demo form|النموذج التجريبي/i.test(h.replace(/<div class="card contact-card"[\s\S]*$/, '')), `${p}: no "demo form" wording outside the hidden form`);
  }
  assert.match(read('assets/server-sync.js'), /\$\('#contact-form-card'\);\s*if \(formCard\) formCard\.hidden = false;/);
});

test('security policy: a private report link, and no build placeholder left anywhere', () => {
  for (const p of ['security-policy.html', 'ar/security-policy.html']) {
    assert.ok(html[p].includes('href="https://github.com/mhk-cyber1/cyber-security-mhk/security/advisories/new"'), `${p}: private report link`);
  }
  for (const p of pages) assert.ok(!/@@[A-Z_]+@@|<!-- @(?:hub|contact) -->/.test(html[p]), `${p}: a build placeholder was not filled`);
  assert.ok(exists('assets/vendor/LICENSES.md'), 'the terms page links the third-party licences');
});

test('sitemap.xml lists both languages of every page, with alternates', () => {
  const xml = read('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(locs.length, 28);
  for (const loc of locs) {
    assert.ok(exists(fileOf(loc)), `sitemap page exists: ${loc}`);
  }
  assert.equal((xml.match(/hreflang="ar"/g) || []).length, 28, 'every URL names its Arabic version');
  assert.equal((xml.match(/hreflang="en"/g) || []).length, 28, 'every URL names its English version');
});

test('robots.txt and the app manifest are valid', () => {
  assert.match(read('robots.txt'), /Sitemap: https:\/\/mhk-cyber1\.github\.io\/cyber-security-mhk\/sitemap\.xml/);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.name, 'CYBER SECURITY MHK');
  for (const icon of manifest.icons) assert.ok(exists(icon.src), `manifest icon exists: ${icon.src}`);
});

test('every file sw.js saves for offline use exists', () => {
  const sw = read('sw.js');
  const list = JSON.parse(sw.match(/const PRECACHE = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'));
  assert.ok(list.length > 20);
  for (const f of list) {
    if (f === './' || f === 'ar/') continue;
    assert.ok(exists(f), `missing: ${f}`);
  }
  assert.doesNotMatch(sw, /__VERSION__|__PRECACHE__/);
});

test('the small icon font has every icon the site uses', () => {
  const css = read('assets/icon-font/icons.css');
  const have = new Set([...css.matchAll(/\.(bi-[a-z0-9-]+)::before/g)].map(m => m[1]));
  const all = new Set([...read('assets/vendor/bootstrap-icons/bootstrap-icons.min.css').matchAll(/\.(bi-[a-z0-9-]+)::before/g)].map(m => m[1]));
  const used = new Set(pages.flatMap(p => [...html[p].matchAll(/\bbi-[a-z0-9]+(?:-[a-z0-9]+)*/g)].map(m => m[0])).filter(n => all.has(n)));
  assert.ok(used.size > 50);
  assert.deepEqual([...used].filter(n => !have.has(n)), [], 'run: python tools/subset-icons.py');
  assert.match(css, /src:url\("icons\.woff2\?v=[0-9a-f]+"\)/);
  assert.ok(!pages.some(p => html[p].includes('bootstrap-icons.min.css')), 'no page loads the full 130 KB icon font');
});

test('nothing stray in the main folder (a file uploaded to the wrong folder)', () => {
  const allowed = new Set([
    'ar', 'assets', 'server', 'src', 'tools', 'tests', '.github', '.git', 'node_modules', '_site',
    'style.css', 'script.js', 'sw.js', 'manifest.webmanifest', 'sitemap.xml', 'robots.txt',
    'README.md', 'package.json', 'package-lock.json', '.nojekyll', '.gitignore',
    'desktop.ini', 'Thumbs.db', '.DS_Store'                       // added by Windows / macOS on your own computer
  ]);
  const stray = fs.readdirSync(ROOT).filter(f => !allowed.has(f) && !f.endsWith('.html') && !f.endsWith('.zip'));
  assert.deepEqual(stray, [], 'these files belong inside a folder (for example tests/): delete them from the main folder and upload them into the right one');
});

test('the site needs nothing from the folders that are not published (server, src, tools, tests)', () => {
  const PRIVATE = /^(?:server|src|tools|tests|\.github)\/|^(?:README\.md|package\.json)$/;
  const used = [];
  for (const p of pages) {
    for (const m of html[p].matchAll(/\s(?:src|href)="([^"#:?]+)/g)) used.push([p, resolve(p, m[1])]);
  }
  const sw = read('sw.js');
  for (const f of JSON.parse(sw.match(/const PRECACHE = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'))) used.push(['sw.js', f]);
  assert.deepEqual(used.filter(([, f]) => PRIVATE.test(f)).map(([p, f]) => `${p} → ${f}`), []);
});

test('the publish workflow runs the tests first and leaves the private folders out', () => {
  const yml = read('.github/workflows/publish.yml');
  assert.match(yml, /run: npm test/);
  assert.match(yml, /needs: test/, 'publishing waits for the tests');
  assert.ok(yml.indexOf('run: npm test') < yml.indexOf('upload-pages-artifact'), 'the site is packaged only after the tests');
  for (const dir of ['server', 'src', 'tools', 'tests']) assert.match(yml, new RegExp(`--exclude '/${dir}'`), `${dir}/ is not published`);
  assert.match(yml, /--exclude '\.git\*'/);
});

test('the scripts have no syntax errors', () => {
  for (const f of ['script.js', 'sw.js', 'assets/theme-init.js', 'assets/labs.js', 'assets/topic.js', 'assets/server-sync.js', 'server/server.js', 'tools/build.js']) {
    try { execFileSync(process.execPath, ['--check', path.join(ROOT, f)], { stdio: 'pipe' }); } catch (err) { assert.fail(`${f}: ${err.stderr}`); }
  }
});
