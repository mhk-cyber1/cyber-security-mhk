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
const TELEGRAM = 'https://t.me/i5pxf';                       // CONTACT.telegram in tools/build.js
const WHATSAPP = 'https://wa.me/9647825395953';              // CONTACT.whatsapp: +964 782 539 5953
const EMAIL = 'cybersecurity.mhk@gmail.com';                 // CONTACT.email: the site's own public mailbox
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
      assert.equal(byType.Organization.email, EMAIL, 'the site\'s own mailbox');
      assert.deepEqual(byType.Person.sameAs, [TELEGRAM], 'the founder\'s public profile');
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

test('Telegram, WhatsApp and email: a card on the about page and an icon link in every footer', () => {
  const safe = href => `href="${href}" class="btn btn-sm channel-btn" target="_blank" rel="noopener noreferrer"`;
  for (const p of ['about.html', 'ar/about.html']) {
    const ar = p.startsWith('ar/');
    const h = html[p];
    assert.ok(h.includes(`${safe(TELEGRAM)}><span dir="ltr">@i5pxf</span>`), `${p}: Telegram card with the username`);
    assert.ok(h.includes(`${safe(WHATSAPP)}><span dir="ltr">+964 782 539 5953</span>`), `${p}: WhatsApp card with the number`);
    assert.ok(h.includes(`href="mailto:${EMAIL}" class="btn btn-sm channel-btn"><span dir="ltr">${EMAIL}</span>`), `${p}: Email card with the address`);
    assert.ok(h.includes(`data-i18n="ch.tgT">${ar ? 'تيليجرام' : 'Telegram'}</h3>`), `${p}: Telegram title in the page language`);
    assert.ok(h.includes(`data-i18n="ch.waT">${ar ? 'واتساب' : 'WhatsApp'}</h3>`), `${p}: WhatsApp title in the page language`);
    assert.ok(h.includes(`data-i18n="ch.mailT">${ar ? 'البريد الإلكتروني' : 'Email'}</h3>`), `${p}: Email title in the page language`);
    const titles = [...h.matchAll(/<article class="card channel-card[^"]*">[\s\S]*?data-i18n="(ch\.\w+T)"/g)].map(m => m[1]);
    assert.deepEqual(titles, ['ch.tgT', 'ch.waT', 'ch.mailT', 'ch.ghT', 'ch.secT'], `${p}: direct channels first, then GitHub and security reports`);
  }
  for (const p of pages) {
    const social = html[p].match(/<div class="footer-social">([\s\S]*?)<\/div>/);
    assert.ok(social, `${p}: footer icon links`);
    // web links open in a new tab; the mail link opens the mail app, so it has no target
    const links = [...social[1].matchAll(/<a href="([^"]+)" class="footer-social-link"( target="_blank" rel="noopener noreferrer")?[^>]* aria-label="([^"]+)">/g)];
    assert.deepEqual(links.map(m => m[1]), [TELEGRAM, WHATSAPP, 'mailto:' + EMAIL, 'https://github.com/mhk-cyber1/cyber-security-mhk'], `${p}: Telegram, WhatsApp, email, GitHub`);
    assert.ok(links.every(m => Boolean(m[2]) === !m[1].startsWith('mailto:')), `${p}: web links open in a new tab, the mail link does not`);
    assert.ok(links.every(m => m[3].trim()), `${p}: every icon link has a name for screen readers`);
  }
  // only these direct links, so a typo cannot add a stray account or address anywhere
  for (const p of pages) {
    for (const [, href] of html[p].matchAll(/href="(https:\/\/(?:t\.me|wa\.me)\/[^"]*)"/g)) assert.ok([TELEGRAM, WHATSAPP].includes(href), `${p}: unexpected link ${href}`);
    for (const [, href] of html[p].matchAll(/href="mailto:([^"]*)"/g)) assert.equal(href, EMAIL, `${p}: unexpected mail address`);
  }
});

test('security policy: a private report link, and no build placeholder left anywhere', () => {
  for (const p of ['security-policy.html', 'ar/security-policy.html']) {
    assert.ok(html[p].includes('href="https://github.com/mhk-cyber1/cyber-security-mhk/security/advisories/new"'), `${p}: private report link`);
    assert.ok(html[p].includes(`<a class="text-link" href="mailto:${EMAIL}"><span dir="ltr">${EMAIL}</span></a>`), `${p}: email for reporters without GitHub`);
  }
  for (const p of pages) assert.ok(!/@@[A-Z_]+@@|<!-- @(?:hub|contact|ctf-table) -->/.test(html[p]), `${p}: a build placeholder was not filled`);
  // Google Search Console checks ownership on the home page; losing this tag loses the verified site
  const verify = '<meta name="google-site-verification" content="TRLa6GjsII8v7VspKuUT5VCxEshnefD6-94wB4jA_g8">';
  const home = html['index.html'];
  assert.equal(home.slice(0, home.indexOf('</head>')).split(verify).length - 1, 1, 'index.html: the Search Console tag, once, inside <head>');
  for (const p of pages) if (p !== 'index.html') assert.ok(!html[p].includes('site-verification'), `${p}: the verification tag belongs on the home page only`);
  assert.ok(exists('assets/vendor/LICENSES.md'), 'the terms page links the third-party licences');
});

/* ---------- phase 2: CTF levels, phishing by SMS and chat, framework map ---------- */
const labs = () => {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const f of ['assets/data.js', 'assets/labs-data.js']) vm.runInContext(read(f), sandbox, { filename: f });
  return { data: sandbox.window.MHK_DATA, labs: sandbox.window.MHK_LABS_DATA };
};
const sha256 = s => require('node:crypto').createHash('sha256').update(s, 'utf8').digest('hex');

test('every CTF challenge is complete: level, skill, lesson link and a walkthrough in both languages', () => {
  const { CTF } = labs().labs;
  assert.ok(CTF.length >= 18, `${CTF.length} challenges`);
  assert.equal(new Set(CTF.map(c => c.id)).size, CTF.length, 'ids are unique');
  assert.deepEqual([...new Set(CTF.map(c => c.level))].sort(), [1, 2, 3]);
  for (const c of CTF) {
    assert.match(c.id, /^[a-z0-9-]{1,30}$/, `${c.id}: the server only keeps ids like this`);
    assert.match(c.hash, /^[0-9a-f]{64}$/, `${c.id}: SHA-256 hash`);
    assert.ok(Number.isInteger(c.points) && c.points > 0, `${c.id}: points`);
    for (const k of ['cat', 'title', 'skill', 'task', 'hint']) assert.ok(c[k] && c[k].en && c[k].ar, `${c.id}: ${k} in both languages`);
    assert.ok(c.solve && c.solve.en.length >= 3 && c.solve.en.length === c.solve.ar.length, `${c.id}: walkthrough steps in both languages`);
    assert.ok(/[؀-ۿ]/.test(c.title.ar) && /[؀-ۿ]/.test(c.skill.ar), `${c.id}: Arabic title and skill`);
    const [file, id] = c.learn.split('#');
    for (const lang of ['en', 'ar']) {
      const built = lang === 'en' ? file : 'ar/' + file;
      assert.ok(html[built] && html[built].includes(`id="${lang}-${id}"`), `${c.id}: the lesson link ${built}#${lang}-${id} exists`);
    }
  }
  const order = [...CTF.map(c => c.level)];   // copied out of the vm, so deepEqual compares plain arrays
  assert.deepEqual(order, [...order].sort(), 'listed from beginner to advanced');
});

test('every CTF flag can be found from its challenge, and no walkthrough prints a flag', () => {
  const { CTF } = labs().labs;
  const C = Object.fromEntries(CTF.map(c => [c.id, c]));
  const rot = (s, n) => s.replace(/[a-z]/gi, ch => { const b = ch <= 'Z' ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b + n + 26) % 26 + b); });
  const hex = s => Buffer.from(s.replace(/%|\s/g, ''), 'hex').toString();
  const b64 = s => Buffer.from(s, 'base64').toString();
  // Solve each challenge the way the walkthrough explains (knowledge answers are written out)
  const solved = {
    b64: () => b64(C.b64.data),
    binary: () => C.binary.data.split(' ').map(b => String.fromCharCode(parseInt(b, 2))).join(''),
    rot13: () => rot(C.rot13.data, 13),
    hex: () => hex(C.hex.data),
    port: () => 'MHK{443}',
    magic: () => (hex(C.magic.data.split('\n')[1]).slice(1, 4) === 'PNG' ? 'MHK{png}' : ''),
    caesar: () => rot(C.caesar.data, -3),
    source: () => (read('src/pages/ctf.html').match(/<!-- CTF "Hidden in the Source"[^>]*?(MHK\{[^}]+\})/) || [])[1],
    url: () => hex(C.url.data.split('q=')[1]),
    subnet: () => { const ip = 37, size = 2 ** (32 - 28); return `MHK{192.168.10.${Math.floor(ip / size) * size + size - 1}}`; },
    log: () => `MHK{${C.log.data.match(/Accepted password for admin from (\S+)/)[1]}}`,
    exif: () => 'MHK{baghdad}',
    jwt: () => JSON.parse(b64(C.jwt.data.split('.')[1])).note,
    layers: () => rot(b64(hex(C.layers.data)), 13),
    portscan: () => (/ALLOW SRC=203\.0\.113\.66\s+DST=\S+ DPT=3389/.test(C.portscan.data) ? 'MHK{rdp}' : ''),
    hash: () => { const [, target] = C.hash.data.match(/admin : ([0-9a-f]{64})/); return `MHK{${C.hash.data.split('wordlist: ')[1].split(' ').find(w => sha256(w) === target)}}`; },
    xor: () => { const bytes = C.xor.data.split(' ').map(h => parseInt(h, 16)); const key = bytes[0] ^ 0x4d; return String.fromCharCode(...bytes.map(b => b ^ key)); },
    vigenere: () => { let i = 0; const K = 'CYBER'; return C.vigenere.data.replace(/[a-z]/gi, ch => { const b = ch <= 'Z' ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b - (K.charCodeAt(i++ % 5) - 65) + 26) % 26 + b); }); }
  };
  assert.deepEqual(Object.keys(solved).sort(), [...CTF.map(c => c.id)].sort(), 'a solver for every challenge');
  for (const c of CTF) {
    const flag = solved[c.id]();
    assert.ok(/^MHK\{[^}]+\}$/.test(flag || '') && sha256(flag) === c.hash, `${c.id}: the flag found from the challenge matches its hash`);
    const inner = flag.slice(4, -1);
    for (const lang of ['en', 'ar']) {
      const text = [...c.solve[lang], c.hint[lang]].join(' ');
      assert.ok(!text.includes(flag) && !(inner.length > 4 && text.includes(inner)), `${c.id}: the ${lang} hint or walkthrough gives the flag away`);
    }
  }
});

test('ctf.html: the challenge table lists every challenge, and the counts in the text are right', () => {
  const { CTF } = labs().labs;
  const total = CTF.reduce((s, c) => s + c.points, 0);
  for (const p of ['ctf.html', 'ar/ctf.html']) {
    for (const c of CTF) assert.ok(html[p].includes(`data-ctf-open="${c.id}"`), `${p}: a row for ${c.id}`);
    assert.ok(html[p].includes(total.toLocaleString('en-US')), `${p}: the total ${total} points`);
    assert.ok(html[p].includes('id="ctf-grid"'), `${p}: the live challenges`);
  }
  const n = String(CTF.length);
  const dict = (() => { const s = { window: {} }; vm.createContext(s); for (const f of ['assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js']) vm.runInContext(read(f), s, { filename: f }); return s.window.MHK_DATA.I18N; })();
  for (const key of ['navd.ctf', 'ctfp.sub', 'ctfp.modSub', 'home.step7d']) {
    for (const lang of ['en', 'ar']) assert.ok(dict[lang][key].includes(n), `${lang} ${key} says ${n} challenges`);
  }
  assert.ok(!/\bsix\b|الستة|ستة تحديات|550/.test(html['ctf.html'] + html['ar/ctf.html']), 'no text still says six challenges or 550 points');
});

test('phishing game: e-mails, text messages and chat messages, all fictional', () => {
  const { PHISHING } = labs().labs;
  assert.ok(PHISHING.length >= 16, `${PHISHING.length} messages`);
  const kinds = PHISHING.map(m => m.channel || 'mail');
  for (const k of ['mail', 'sms', 'chat']) assert.ok(kinds.includes(k), `at least one ${k} message`);
  assert.ok(PHISHING.some(m => m.channel && !m.phish), 'a safe text message too');
  for (const [i, m] of PHISHING.entries()) {
    assert.ok(['mail', 'sms', 'chat'].includes(m.channel || 'mail'), `#${i}: channel`);
    assert.equal(typeof m.phish, 'boolean', `#${i}: phish or not`);
    assert.ok(m.body.en.length && m.body.en.length === m.body.ar.length, `#${i}: body in both languages`);
    assert.ok(m.flags.en.length >= 3 && m.flags.en.length === m.flags.ar.length, `#${i}: explanation in both languages`);
    if (!m.channel) assert.ok(m.subject && m.fromAddr.endsWith('.example'), `#${i}: an e-mail has a subject and a fictional address`);
    if (m.link) assert.match(new URL(m.link).hostname, /\.example$/, `#${i}: fictional link`);
    for (const t of [m.fromName, m.fromAddr || '', ...m.body.en]) {
      for (const phone of t.match(/\+[\d ]{7,}/g) || []) assert.match(phone.replace(/ /g, ''), /^\+155501\d\d$/, `#${i}: phone numbers use the 555-01xx range kept for fiction`);
    }
  }
});

test('topic pages show where they fit: Security+, OWASP Top 10:2025, MITRE ATT&CK, NIST CSF', () => {
  for (const file of TOPIC_PAGES) {
    for (const p of [file, 'ar/' + file]) {
      const box = (html[p].match(/<div class="t-map">([\s\S]*?)<\/dl>/) || [])[1];
      assert.ok(box, `${p}: has the framework map`);
      assert.ok(html[p].indexOf('class="t-goals"') < html[p].indexOf('class="t-map"'), `${p}: the map comes after the learning goals`);
      assert.ok(box.includes('CompTIA Security+ SY0-801'), `${p}: Security+ domains`);
      assert.ok(/attack\.mitre\.org\/techniques\/T\d{4}\//.test(box), `${p}: at least one ATT&CK technique`);
      for (const a of box.match(/<a [^>]*>/g)) assert.ok(a.includes('target="_blank"') && a.includes('rel="noopener noreferrer"'), `${p}: external link opens safely: ${a}`);
      for (const [, url] of box.matchAll(/href="([^"]+)"/g)) {
        assert.match(url, /^https:\/\/(?:www\.comptia\.org\/en-us\/certifications\/security\/v8\/|top10\.owasp\.org\/2025\/(?:A(?:0[1-9]|10)_2025-[A-Za-z_]+\/)?|attack\.mitre\.org\/(?:techniques\/T\d{4}\/(?:\d{3}\/)?)?|www\.nist\.gov\/cyberframework)$/, `${p}: ${url}`);
      }
    }
  }
  for (const p of ['terms.html', 'security-policy.html']) assert.ok(!html[p].includes('class="t-map"'), `${p}: policy pages have no framework map`);
});

test('OWASP Top 10 references use the 2025 edition', () => {
  const src = read('assets/data.js');
  assert.ok(src.includes("{ code: 'A03', name: { en: 'Software Supply Chain Failures'"), 'the web security list is the 2025 one');
  assert.ok(src.includes("{ code: 'A10', name: { en: 'Mishandling of Exceptional Conditions'"));
  assert.ok(!/2021 edition|إصدار 2021|OWASP Top 10 \(2021\)/.test(src + read('assets/labs-data.js') + read('src/pages/ethical-hacking.html')), 'no 2021 references left');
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
    require('../tools/indexnow').KEY_FILE,                        // IndexNow key file (written by the build)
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
  for (const f of ['script.js', 'sw.js', 'assets/theme-init.js', 'assets/labs.js', 'assets/topic.js', 'assets/server-sync.js', 'server/server.js', 'tools/build.js', 'tools/indexnow.js']) {
    try { execFileSync(process.execPath, ['--check', path.join(ROOT, f)], { stdio: 'pipe' }); } catch (err) { assert.fail(`${f}: ${err.stderr}`); }
  }
});

/* ---------- share images (tools/share-images.js) ---------- */
const shareCards = require('../tools/share-cards');
/** Width and height of a JPEG or PNG file. */
function imageSize(buf) {
  if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  for (let i = 2; i < buf.length;) {
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

test('every indexed page has its own share image, 1200 × 630, made from its current title and description', () => {
  const SITE = 'https://mhk-cyber1.github.io/cyber-security-mhk/';
  const record = shareCards.readRecord();
  const pagesWithCards = shareCards.sharePages();
  assert.equal(pagesWithCards.length, 26, 'the 13 pages with a page header, in both languages');
  const used = new Set();
  for (const p of pages) {
    const h = html[p];
    const image = (h.match(/<meta property="og:image" content="([^"]+)">/) || [])[1];
    assert.ok(image && image.startsWith(SITE), `${p}: og:image on the site`);
    const file = image.slice(SITE.length);
    used.add(file);
    assert.ok(exists(file), `${p}: ${file} exists`);
    const buf = fs.readFileSync(path.join(ROOT, file));
    assert.deepEqual(imageSize(buf), { width: 1200, height: 630 }, `${p}: ${file} is 1200 × 630`);
    assert.ok(buf.length < 300 * 1024, `${p}: ${file} is under 300 KB (WhatsApp skips bigger previews)`);
    assert.match(h, /<meta property="og:image:alt" content="[^"]+">/, `${p}: image description`);
    if (!pagesWithCards.includes(p)) { assert.equal(file, 'assets/og-image.png', `${p}: brand image`); continue; }
    assert.equal(file, shareCards.imageFile(p), `${p}: its own image`);
    assert.match(h, /<meta property="og:image:type" content="image\/jpeg">/);
    assert.equal(record[file], shareCards.cardHash(shareCards.cardSpec(p)),
      `${file} no longer matches the title or description of ${p}. Run: node tools/share-images.js && node tools/build.js`);
    const ld = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    const article = ld && JSON.parse(ld[1])['@graph'].find(n => n['@type'] === 'Article');
    if (article) assert.equal(article.image, image, `${p}: the article's image is its share image`);
  }
  const leftovers = fs.readdirSync(path.join(ROOT, 'assets/share')).map(f => 'assets/share/' + f).filter(f => !used.has(f));
  assert.deepEqual(leftovers, [], 'no unused files in assets/share');
});

test('every page preloads the text fonts of its language (no jump when they replace the fallback font)', () => {
  const fontsCss = read('assets/vendor/fonts/fonts.css');
  // the main text font of each language: Arabic pages are set in Cairo, English pages in Inter
  const main = { ar: 'cairo-arabic-0.woff2', en: 'inter-latin-4.woff2' };
  for (const p of pages) {
    const h = html[p];
    const lang = (h.match(/<html lang="(en|ar)"/) || [])[1];
    // relative paths (../ on Arabic pages), or absolute on 404.html, which can be shown at any address
    const fonts = [...h.matchAll(/<link rel="preload" href="(?:\.\.\/|\/cyber-security-mhk\/)?assets\/vendor\/fonts\/([a-z0-9-]+\.woff2)" as="font" type="font\/woff2" crossorigin>/g)].map(m => m[1]);
    assert.ok(fonts.includes(main[lang]), `${p}: preloads ${main[lang]}`);
    for (const font of fonts) {
      assert.ok(exists('assets/vendor/fonts/' + font), `${p}: ${font} exists`);
      assert.ok(fontsCss.includes('url(' + font + ')'), `${p}: ${font} is a font of fonts.css (else the preload is wasted)`);
    }
    // before the stylesheets, so the fonts are fetched together with the CSS
    assert.ok(h.indexOf('assets/vendor/fonts/' + main[lang]) < h.indexOf('style.css'), `${p}: fonts preloaded before style.css`);
  }
});
