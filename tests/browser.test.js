/* =========================================================
   The site in a real (headless) browser: every page in both
   languages, language switching, the boot screen, charts,
   the learning tools, progress backups and offline mode.
   Skipped when Chrome, Edge or Chromium is not installed.
   ========================================================= */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { startServer, openBrowser, needsChrome, builtPages, realErrors, tempDir, removeDir, sleep, CLEAR_SITE } = require('./helpers');

/**
 * A browser test with its own server (empty database, fresh rate limits) and its own browser.
 * Each page load asks the server for /api/health and /api/me, so sharing one server would soon
 * reach its limit of 120 API calls a minute.
 */
function browserTest(name, body, { downloads = false } = {}) {
  // a stuck test fails by name after 4 minutes instead of holding up the whole run
  test(name, { ...needsChrome, timeout: 4 * 60e3 }, async t => {
    const server = await startServer();
    const files = downloads ? tempDir('downloads') : null;      // page.files: where downloads land
    const page = await openBrowser({ downloads: files });
    page.files = files;
    try { await body(t, page, server.base, server); } finally {
      await page.close();
      await server.cleanup();
      if (files) await removeDir(files);
    }
  });
}

const WHERE = `location.pathname + location.search + location.hash`;
/** Waits (a little) for the page to arrive at an address, then checks it. */
async function assertAt(page, expected, timeout = 6000) {
  try { await page.waitFor(`${WHERE} === ${JSON.stringify(expected)} && document.readyState === 'complete'`, { timeout, label: expected }); } catch { /* reported below */ }
  assert.equal(await page.eval(WHERE), expected);
}
const NOT_FOUND = /status of 404/;        // the 404 tests ask for missing pages on purpose

/* ---------------------------------------------------------- */
browserTest('every page opens without errors, in both languages, with all its icons', async (t, page, B) => {
  await page.go(B + 'about.html');
  await page.eval(`${CLEAR_SITE}; localStorage.setItem('mhk:reducedMotion', 'true'); true`);
  const pages = builtPages().filter(p => p !== '404.html').concat('missing-page.html');
  for (const p of pages) {
    await t.test(p, async () => {
      page.errors.length = 0;
      await page.go(B + p, { settle: 200 });
      await page.waitFor(`document.body.classList.contains('is-loaded')`, { label: 'page ready (body.is-loaded)' });
      const r = await page.eval(`(async () => {
        await document.fonts.ready;
        const icons = [...document.querySelectorAll('.bi')];
        const blank = icons.filter(el => ['none', 'normal', '""', ''].includes(getComputedStyle(el, '::before').content)).map(el => el.className);
        const font = [...document.fonts].find(f => f.family.replace(/"/g, '') === 'bootstrap-icons');
        return { where: location.pathname, lang: document.documentElement.lang + '/' + document.documentElement.dir, page: document.documentElement.dataset.page,
                 mhk: !!window.MHK, visible: getComputedStyle(document.body).visibility, icons: icons.length, blank: [...new Set(blank)], font: font ? font.status : 'none' };
      })()`);
      assert.equal(r.where, '/' + p, 'no redirect');
      assert.equal(r.lang, p.startsWith('ar/') ? 'ar/rtl' : 'en/ltr');
      if (p === 'missing-page.html') assert.equal(r.page, 'notfound');
      assert.ok(r.mhk, 'script.js ran (window.MHK)');
      assert.equal(r.visible, 'visible');
      assert.ok(r.icons > 5, 'icons on the page');
      assert.deepEqual(r.blank, [], 'icons without a glyph (run: python tools/subset-icons.py)');
      assert.equal(r.font, 'loaded', 'the small icon font loaded');
      assert.ok(!page.requests.some(u => /bootstrap-icons\.(min\.css|woff)/.test(u)), 'the full 130 KB icon font was requested');
      assert.deepEqual(realErrors(page.errors, { allow: p === 'missing-page.html' ? [NOT_FOUND] : [] }), []);
    });
  }
});

/* ---------------------------------------------------------- */
browserTest('language: browser language, saved choice and the language button', async (t, page, B) => {
  // navigator.language can be set per test (kept in sessionStorage so it survives page loads)
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `Object.defineProperty(navigator, 'language', { get: () => sessionStorage.getItem('__lang') || 'en-US' });` });
  const setBrowserLang = l => page.eval(`sessionStorage.setItem('__lang', '${l}'); true`);
  const setChoice = v => page.eval(v === null ? `localStorage.removeItem('mhk:lang'); true` : `localStorage.setItem('mhk:lang', '"${v}"'); true`);
  const lang = () => page.eval(`document.documentElement.lang + '/' + document.documentElement.dir`);
  const choice = () => page.eval(`localStorage.getItem('mhk:lang')`);
  await page.go(B + 'about.html');
  await page.eval(`${CLEAR_SITE}; localStorage.setItem('mhk:reducedMotion', 'true'); true`);

  await t.test('English browser, nothing saved: each address keeps its language', async () => {
    await page.go(B + 'fundamentals.html');
    await assertAt(page, '/fundamentals.html');
    assert.equal(await lang(), 'en/ltr');
    await page.go(B + 'ar/fundamentals.html');
    await assertAt(page, '/ar/fundamentals.html');
    assert.equal(await lang(), 'ar/rtl', 'a shared Arabic link stays Arabic');
    assert.equal(await choice(), null, 'just visiting saves no choice');
  });
  await t.test('Arabic browser: English addresses open the Arabic page, keeping search and section', async () => {
    await setBrowserLang('ar-IQ');
    await page.go(B + 'glossary.html?q=dns');
    await assertAt(page, '/ar/glossary.html?q=dns');
    await page.waitFor(`document.querySelectorAll('.term-card').length > 0`);
    const shown = await page.eval(`document.querySelectorAll('.term-card:not([hidden])').length`);
    const all = await page.eval(`MHK_LABS_DATA.GLOSSARY.length`);
    assert.ok(shown > 0 && shown < all, `the search still filters after the redirect (${shown} of ${all} terms)`);
    assert.equal(await page.eval(`document.getElementById('glossary-search').value`), 'dns');
    const before = await page.eval('history.length');
    await page.go(B + 'fundamentals.html#en-cia');
    await assertAt(page, '/ar/fundamentals.html#ar-cia');
    assert.equal(await page.eval(`getComputedStyle(document.body).visibility`), 'visible');
    assert.equal(await page.eval('history.length'), before + 1, 'the redirect replaces history (no back-button loop)');
  });
  await t.test('a saved choice wins over the browser language', async () => {
    await setChoice('en');
    await page.go(B + 'tools.html');
    await assertAt(page, '/tools.html');
    await page.go(B + 'ar/tools.html');
    await assertAt(page, '/tools.html');
    await setBrowserLang('en-US');
    await setChoice(null);
  });
  await t.test('the language button switches page and section, and saves the choice', async () => {
    await page.go(B + 'ar/fundamentals.html#ar-risk');
    assert.equal(await page.eval(`document.getElementById('lang-btn').getAttribute('href')`), '../fundamentals.html');
    await page.eval(`document.getElementById('lang-btn').click(); true`);
    await assertAt(page, '/fundamentals.html#en-risk');
    assert.equal(await choice(), '"en"');
    await page.eval(`document.getElementById('lang-btn').click(); true`);
    await assertAt(page, '/ar/fundamentals.html#ar-risk');
    assert.equal(await choice(), '"ar"');
    assert.equal(await lang(), 'ar/rtl');
  });
  await t.test('the language button works with the keyboard', async () => {
    await page.eval(`document.getElementById('lang-btn').focus(); true`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' });
    await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await assertAt(page, '/fundamentals.html#en-risk');
  });
  await t.test('Arabic chosen: the English home opens in Arabic and its links stay in Arabic', async () => {
    await setChoice('ar');
    await page.go(B + 'index.html');
    await assertAt(page, '/ar/index.html');
    const leaving = await page.eval(`[...document.querySelectorAll('header a[href], footer a[href], main a[href]')]
      .filter(a => a.id !== 'lang-btn' && a.href.startsWith(location.origin) && !a.href.includes('/ar/') && !a.href.includes('#'))
      .map(a => a.getAttribute('href'))`);
    assert.deepEqual(leaving, [], 'links that leave the Arabic site');
    const styles = await page.eval(`[...document.styleSheets].filter(s => s.href).length`);
    assert.ok(styles >= 3, 'stylesheets load from ../');
  });
  await t.test('404 page: one file, translated in place', async () => {
    page.errors.length = 0;
    await page.go(B + 'nope-page.html');
    await page.waitFor(`document.documentElement.lang === 'ar'`);
    assert.match(await page.eval('document.title'), /غير موجودة/);
    assert.equal(await page.eval(`document.getElementById('lang-btn').tagName`), 'BUTTON');
    await page.eval(`document.getElementById('lang-btn').click(); true`);
    await page.waitFor(`document.documentElement.lang === 'en'`);
    assert.equal(await lang(), 'en/ltr');
    await assertAt(page, '/nope-page.html');
  });
  await t.test('a deep missing address still gets a styled, working 404 page', async () => {
    await page.go(B + 'ar/deep/old/page.html');
    const d = await page.eval(`({ sheets: [...document.styleSheets].filter(s => s.href).length, mhk: !!window.MHK, home: document.querySelector('.nav-list a').getAttribute('href') })`);
    assert.ok(d.sheets >= 3 && d.mhk, JSON.stringify(d));
    assert.ok(d.home.startsWith('/'), 'links use absolute paths');
    await page.eval(`document.querySelector('.nav-list a').click(); true`);
    await page.waitFor(`['/', '/index.html', '/ar/index.html'].includes(location.pathname) && document.readyState === 'complete'`);
  });
  await t.test('the offline page exists in Arabic', async () => {
    await setChoice(null);
    await page.go(B + 'ar/offline.html');
    await assertAt(page, '/ar/offline.html');
    assert.equal(await lang(), 'ar/rtl');
  });
  assert.deepEqual(realErrors(page.errors, { allow: [NOT_FOUND] }), []);
});

/* ---------------------------------------------------------- */
browserTest('boot screen: plays once per visit, quickly', async (t, page, B) => {
  await page.go(B + 'about.html');
  await page.eval(CLEAR_SITE);

  await t.test('the first home visit shows it, then removes it', async () => {
    await page.send('Page.navigate', { url: B + 'index.html' });
    const start = Date.now();
    await page.waitFor(`!!document.getElementById('loader')`, { label: 'boot screen shown' });
    await page.waitFor(`document.body.classList.contains('is-loaded')`, { timeout: 6000, label: 'boot screen finished' });
    const took = Date.now() - start;
    assert.ok(took < 4000, `boot screen took ${took} ms`);
    await page.waitFor(`!document.getElementById('loader')`, { timeout: 3000, label: 'boot screen removed' });
    assert.equal(await page.eval(`sessionStorage.getItem('mhk:booted')`), '1');
  });
  await t.test('the next home visit opens straight away', async () => {
    await page.go(B + 'fundamentals.html');
    await page.go(B + 'index.html', { settle: 100 });
    const s = await page.eval(`({ seen: document.documentElement.classList.contains('boot-seen'), loader: !!document.getElementById('loader'), loaded: document.body.classList.contains('is-loaded') })`);
    assert.deepEqual(s, { seen: true, loader: false, loaded: true });
    await page.waitFor(`+getComputedStyle(document.querySelector('.hero-title')).opacity === 1`, { timeout: 4000, label: 'hero title visible' });
  });
  await t.test('with reduced motion it is short', async () => {
    await page.eval(`sessionStorage.clear(); localStorage.setItem('mhk:reducedMotion', 'true'); true`);
    await page.go(B + 'index.html', { settle: 100 });
    await page.waitFor(`document.body.classList.contains('is-loaded')`, { timeout: 1500, label: 'finished within 1.5 s' });
  });
  assert.deepEqual(realErrors(page.errors), []);
});

/* ---------------------------------------------------------- */
browserTest('SOC dashboard: Chart.js loads only when needed, labels in the page language', async (t, page, B) => {
  await page.go(B + 'about.html');
  await page.eval(`${CLEAR_SITE}; localStorage.setItem('mhk:reducedMotion', 'true'); true`);
  for (const lang of ['', 'ar/']) {
    await t.test(lang + 'soc.html', async () => {
      await page.go(B + lang + 'soc.html');
      const before = await page.eval(`({ chart: typeof window.Chart, tag: !!document.querySelector('script[src*="chart.umd"]') })`);
      assert.deepEqual(before, { chart: 'undefined', tag: false }, 'Chart.js is not loaded at the start');
      assert.ok(!page.requests.some(u => u.includes('chart.umd')));
      await page.eval(`document.getElementById('dashboard').scrollIntoView(); true`);
      await page.waitFor(`window.Chart && ['chart-traffic', 'chart-categories', 'chart-stats'].every(id => Chart.getChart(document.getElementById(id)))`, { label: '3 charts drawn' });
      const c = await page.eval(`({ rtl: Chart.getChart(document.getElementById('chart-traffic')).options.plugins.legend.rtl, label: Chart.getChart(document.getElementById('chart-stats')).data.datasets[0].label })`);
      assert.equal(c.rtl, !!lang, 'legend direction');
      assert.match(c.label, lang ? /[؀-ۿ]/ : /[A-Za-z]/, 'chart label language');
    });
  }
  await t.test('without Chart.js a short note replaces each chart', async () => {
    await page.send('Network.setBlockedURLs', { urls: ['*chart.umd*'] });
    page.errors.length = 0;
    await page.go(B + 'soc.html');
    await page.eval(`document.getElementById('dashboard').scrollIntoView(); true`);
    await page.waitFor(`document.querySelectorAll('#dashboard .chart-fallback').length === 3`, { label: '3 fallback notes' });
    await page.send('Network.setBlockedURLs', { urls: [] });
    assert.deepEqual(realErrors(page.errors, { allow: [/ERR_BLOCKED_BY_CLIENT|chart\.umd/] }), []);
  });
});

/* ---------------------------------------------------------- */
browserTest('learning tools: CTF flags and the password checker', async (t, page, B) => {
  await page.go(B + 'about.html');
  await page.eval(`${CLEAR_SITE}; localStorage.setItem('mhk:reducedMotion', 'true'); true`);

  await t.test('the challenges come in three levels with a lesson link each', async () => {
    await page.go(B + 'ctf.html');
    await page.waitFor(`!!document.querySelector('.ctf-card[data-id="b64"] .ctf-form')`);
    const s = await page.eval(`({
      levels: [...document.querySelectorAll('#ctf-grid .ctf-level')].map(l => l.querySelectorAll('.ctf-card').length),
      cards: document.querySelectorAll('#ctf-grid .ctf-card').length,
      data: MHK_LABS_DATA.CTF.length,
      locked: document.querySelectorAll('.ctf-card .ctf-locked').length,
      writeups: document.querySelectorAll('.ctf-card .ctf-writeup').length,
      learnHere: document.querySelector('.ctf-card[data-id="b64"] .ctf-learn').getAttribute('href'),
      learnThere: document.querySelector('.ctf-card[data-id="port"] .ctf-learn').getAttribute('href'),
      count: document.querySelector('.ctf-level-count[data-level="1"]').textContent,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
    })`);
    assert.equal(s.overflow, 0, 'long challenge data scrolls inside its card, the page does not get wider');
    assert.equal(s.cards, s.data);
    assert.ok(s.cards >= 18, `${s.cards} challenges`);
    assert.equal(s.levels.length, 3);
    assert.equal(s.levels.reduce((a, b) => a + b, 0), s.cards);
    assert.equal(s.locked, s.cards, 'every walkthrough is locked before solving');
    assert.equal(s.writeups, 0);
    assert.equal(s.learnHere, '#en-encodings');
    assert.equal(s.learnThere, 'network-lab.html#en-transport');
    assert.match(s.count, /^0 \/ \d+ solved$/);
  });
  await t.test('topic pages (tables, framework map, challenges) fit a phone screen', async () => {
    await page.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
    try {
      for (const file of ['ctf.html', 'fundamentals.html', 'ethical-hacking.html', 'security-lab.html', 'tools.html', 'network-lab.html', 'soc.html']) {
        for (const p of [file, 'ar/' + file]) {
          await page.go(B + p);
          await page.waitFor(`!!document.querySelector('.t-map')`, { label: `${p}: framework map` });
          const wider = await page.eval(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
          assert.equal(wider, 0, `${p} is ${wider}px wider than a 375px phone screen`);
        }
      }
    } finally {
      await page.send('Emulation.clearDeviceMetricsOverride');
    }
  });
  await t.test('a wrong flag is refused, the right one is saved', async () => {
    await page.go(B + 'ctf.html');
    await page.waitFor(`!!document.querySelector('.ctf-card[data-id="b64"] .ctf-form')`);
    const submit = value => page.eval(`(() => {
      const form = document.querySelector('.ctf-card[data-id="b64"] .ctf-form');
      form.querySelector('input').value = ${JSON.stringify(value)};
      form.querySelector('button[type="submit"]').click();
      return true;
    })()`);
    await submit('MHK{wrong}');
    assert.equal(await page.eval(`document.getElementById('ctf-b64').getAttribute('aria-invalid')`), 'true');
    assert.ok((await page.eval(`document.getElementById('ctf-msg-b64').textContent`)).length > 0, 'an error message is shown');
    // the flag is the Base64 text in the challenge, decoded
    const flag = await page.eval(`atob(document.querySelector('.ctf-card[data-id="b64"] pre').textContent.trim())`);
    await submit(flag);
    await page.waitFor(`!!document.querySelector('.ctf-card[data-id="b64"].is-solved')`, { label: 'challenge marked solved' });
    assert.deepEqual(await page.eval(`JSON.parse(localStorage.getItem('mhk:ctf'))`), ['b64']);
    const after = await page.eval(`({
      steps: document.querySelectorAll('.ctf-card[data-id="b64"] .ctf-writeup li').length,
      locked: !!document.querySelector('.ctf-card[data-id="b64"] .ctf-locked'),
      count: document.querySelector('.ctf-level-count[data-level="1"]').textContent
    })`);
    assert.ok(after.steps >= 3, 'the walkthrough opens after solving');
    assert.equal(after.locked, false);
    assert.match(after.count, /^1 \/ \d+ solved$/);
    await page.go(B + 'ar/ctf.html');
    assert.ok(await page.eval(`!!document.querySelector('.ctf-card[data-id="b64"].is-solved')`), 'still solved after a reload, in Arabic too');
    const ar = await page.eval(`({
      writeup: document.querySelector('.ctf-card[data-id="b64"] .ctf-writeup summary').textContent.trim(),
      learn: document.querySelector('.ctf-card[data-id="port"] .ctf-learn').getAttribute('href'),
      level: document.querySelector('.ctf-level-title').textContent
    })`);
    assert.equal(ar.writeup, 'طريقة الحل');
    assert.equal(ar.learn, 'network-lab.html#ar-transport');
    assert.match(ar.level, /مبتدئ/);
  });
  await t.test('the phishing game shows text and chat messages too', async () => {
    await page.go(B + 'security-lab.html?tab=phish');
    await page.waitFor(`!!document.querySelector('#ph-stage [data-answer]')`, { label: 'first message' });
    const seen = { mail: 0, sms: 0, chat: 0 };
    const total = await page.eval(`MHK_LABS_DATA.PHISHING.length`);
    for (let i = 0; i < total; i++) {
      const m = await page.eval(`(() => {
        const card = document.querySelector('#ph-stage .mail');
        return {
          kind: card.classList.contains('msg-sms') ? 'sms' : card.classList.contains('msg-chat') ? 'chat' : 'mail',
          bubbles: card.querySelectorAll('.msg-bubble').length,
          subject: !!card.querySelector('.mail-subject')
        };
      })()`);
      seen[m.kind]++;
      if (m.kind !== 'mail') {
        assert.ok(m.bubbles >= 1, 'a text message is shown as bubbles');
        assert.equal(m.subject, false, 'a text message has no subject line');
      }
      await page.eval(`document.querySelector('#ph-stage [data-answer="phish"]').click(); true`);
      await page.waitFor(`!!document.querySelector('#ph-stage [data-next]')`, { label: 'feedback' });
      await page.eval(`document.querySelector('#ph-stage [data-next]').click(); true`);
    }
    assert.ok(seen.mail > 0 && seen.sms > 0 && seen.chat > 0, JSON.stringify(seen));
    await page.waitFor(`!!document.getElementById('ph-result-title')`, { label: 'results screen' });
  });
  await t.test('the password checker rates weak and strong passwords', async () => {
    await page.go(B + 'security-lab.html');
    const rate = async pw => {
      await page.eval(`(() => { const i = document.getElementById('pw-input'); i.value = ${JSON.stringify(pw)}; i.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
      await sleep(150);
      return page.eval(`({ score: +document.getElementById('pw-meter').dataset.score, verdict: document.getElementById('pw-verdict').textContent })`);
    };
    const weak = await rate('password');
    const strong = await rate('correct-Horse-battery-staple-91!');
    assert.ok(weak.score >= 0 && weak.score <= 1, `"password" is weak (score ${weak.score})`);
    assert.ok(strong.score >= 3, `a long passphrase is strong (score ${strong.score})`);
    assert.notEqual(weak.verdict, strong.verdict);
  });
  assert.deepEqual(realErrors(page.errors), []);
});

/* ---------------------------------------------------------- */
browserTest('contact, founder and policy pages', async (t, page, B) => {
  await page.go(B + 'about.html');
  await page.eval(`${CLEAR_SITE}; localStorage.setItem('mhk:reducedMotion', 'true'); true`);

  await t.test('with server/server.js the contact form appears next to the channels, and sends', async () => {
    await page.go(B + 'about.html#contact');
    // on GitHub Pages the form stays hidden (checked in build.test.js); the server turns it on
    await page.waitFor(`!document.getElementById('contact-form-card').hidden`, { label: 'contact form shown by server-sync.js' });
    assert.equal(await page.eval(`document.querySelectorAll('.channel-card').length`), 5, 'Telegram, WhatsApp, email, GitHub, security');
    await page.eval(`(() => {
      const set = (id, v) => { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
      set('c-name', 'Test Learner'); set('c-email', 'learner@example.com');
      set('c-subject', 'A question'); set('c-message', 'Is there a lesson about DNS security?');
      document.getElementById('contact-submit').click();
      return true;
    })()`);
    await page.waitFor(`!document.getElementById('form-success').hidden`, { label: 'message sent' });
    assert.equal(await page.eval(`document.getElementById('success-text').dataset.mode`), 'server');
  });

  await t.test('the founder section and the bylines link each other', async () => {
    await page.go(B + 'ar/fundamentals.html');
    assert.equal(await page.eval(`document.querySelector('.topic-meta-author a').textContent`), 'محمد حامد');
    await page.eval(`document.querySelector('.topic-meta-author a').click(); true`);
    await assertAt(page, '/ar/about.html#founder');
    assert.equal(await page.eval(`document.querySelector('#founder .founder-name').textContent`), 'محمد حامد');
  });

  await t.test('the policy pages build their table of contents and are found by search', async () => {
    await page.go(B + 'security-policy.html');
    await page.waitFor(`document.querySelectorAll('#toc-list a').length === 8`, { label: '8 sections in the table of contents' });
    await page.go(B + 'terms.html');
    await page.waitFor(`document.querySelectorAll('#toc-list a').length === 9`, { label: '9 sections in the table of contents' });
    // the privacy policy opens from inside the terms
    await page.eval(`document.querySelector('.t-sec [data-open-privacy]').click(); true`);
    await page.waitFor(`document.getElementById('modal').open`, { label: 'privacy policy open' });
    await page.eval(`document.getElementById('modal-close').click(); true`);
    await page.eval(`document.getElementById('search-btn').click(); true`);
    await page.waitFor(`document.getElementById('search-dialog').open`);
    await page.eval(`(() => { const i = document.getElementById('search-input'); i.value = 'disclosure'; i.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
    await page.waitFor(`[...document.querySelectorAll('.search-result strong')].some(s => s.textContent.includes('Vulnerability Disclosure Policy'))`, { label: 'search finds the policy' });
  });
  assert.deepEqual(realErrors(page.errors), []);
});

/* ---------------------------------------------------------- */
browserTest('progress backup: download, restore, merge and hostile files', async (t, page, B) => {
  const files = page.files;
  const write = (name, content) => { const p = path.join(files, name); fs.writeFileSync(p, content); return p; };
  const openDialog = async (selector = '.resume-backup') => {
  await page.eval(`document.querySelector(${JSON.stringify(selector)}).click(); true`);
  await page.waitFor(`document.getElementById('modal').open`, { label: 'backup dialog open' });
  };
  const dialog = () => page.eval(`({ title: document.getElementById('modal-title').textContent,
    stats: [...document.querySelectorAll('#modal-body > .bk-stats li strong')].map(s => s.textContent),
    download: !!document.querySelector('[data-bk-download]') && !document.querySelector('[data-bk-download]').disabled,
    result: ((document.querySelector('[data-bk-result]') || {}).textContent || '').trim().replace(/\\s+/g, ' '),
    resultHTML: (document.querySelector('[data-bk-result]') || {}).innerHTML || '',
    afterStats: [...document.querySelectorAll('[data-bk-result] .bk-stats li')].map(li => li.textContent.replace(/\\s+/g, ' ').trim()),
    apply: !!document.querySelector('[data-bk-apply]') })`);
  const choose = async file => {
  await page.eval(`(document.querySelector('[data-bk-result]') || {}).textContent = ''; true`);
  await page.chooseFile('[data-bk-file]', file);
  await page.waitFor(`((document.querySelector('[data-bk-result]') || {}).textContent || '').trim().length > 0`, { label: 'file checked' });
  };
  const apply = async () => {
  await page.eval(`document.querySelector('[data-bk-apply]').click(); true`);
  await page.waitFor(`!document.querySelector('[data-bk-apply]')`, { label: 'restore applied' });
  await sleep(300);
  };
  const saved = () => page.eval(`({ progress: JSON.parse(localStorage.getItem('mhk:progress') || 'null'), quiz: JSON.parse(localStorage.getItem('mhk:quiz') || 'null'), ctf: JSON.parse(localStorage.getItem('mhk:ctf') || 'null') })`);

  await page.go(B + 'about.html');
  await page.eval(`${CLEAR_SITE}; localStorage.setItem('mhk:reducedMotion', 'true'); true`);
  const meta = await page.eval(`({ courses: MHK.DATA.COURSES.map(c => c.id), ctf: MHK_LABS_DATA.CTF.map(c => c.id), quizzes: Object.keys(MHK_LABS_DATA.QUIZZES) })`);
  const [c1, c2] = meta.courses;
  const original = { progress: { [c1]: [0, 1, 2], [c2]: [0] }, quiz: { [c1]: { best: 90, passed: true }, [c2]: { best: 60, passed: false } }, ctf: [meta.ctf[0]] };
  await page.eval(`localStorage.setItem('mhk:progress', ${JSON.stringify(JSON.stringify(original.progress))});
    localStorage.setItem('mhk:quiz', ${JSON.stringify(JSON.stringify(original.quiz))});
    localStorage.setItem('mhk:ctf', ${JSON.stringify(JSON.stringify(original.ctf))}); true`);
  let backupPath;

  await t.test('the dialog counts the progress and downloads a backup file', async () => {
    await page.go(B + 'index.html');
    await openDialog();
    const d = await dialog();
    assert.equal(d.title, 'Back up and restore');
    assert.match(d.stats.join('|'), new RegExp(`^4 / \\d+\\|1 / \\d+\\|1 / ${meta.ctf.length}$`));
    assert.ok(d.download, 'download button enabled');
    await page.eval(`document.querySelector('[data-bk-download]').click(); true`);
    let name;
    for (let i = 0; i < 50 && !name; i++) { await sleep(100); name = fs.readdirSync(files).find(f => /^cyber-security-mhk-progress-\d{4}-\d\d-\d\d\.json$/.test(f)); }
    assert.ok(name, 'backup file downloaded');
    backupPath = path.join(files, name);
    const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
    assert.equal(backup.kind, 'cyber-security-mhk-progress');
    assert.equal(backup.version, 1);
    assert.ok(Date.parse(backup.created));
    assert.deepEqual(backup.progress[c1], [0, 1, 2]);
    assert.equal(backup.quiz[c1].best, 90);
    assert.deepEqual(backup.ctf, [meta.ctf[0]]);
    assert.ok(!('lang' in backup) && !JSON.stringify(backup).includes('theme'), 'progress only, no preferences');
  });
  await t.test('restoring on an empty device brings back exactly the saved progress', async () => {
    await page.eval(`['progress', 'quiz', 'ctf'].forEach(k => localStorage.removeItem('mhk:' + k)); true`);
    await page.go(B + 'index.html');
    await openDialog();
    let d = await dialog();
    assert.match(d.stats.join('|'), /^0 \/ \d+\|0 \/ \d+\|0 \/ \d+$/);
    assert.ok(!d.download, 'nothing to download');
    await choose(backupPath);
    d = await dialog();
    assert.ok(d.apply, 'Restore button');
    assert.match(d.result, /Backup made on \d{1,2} \w+ \d{4}/);
    assert.ok(d.afterStats.some(s => s.includes('+4')), d.afterStats.join(' | '));
    await apply();
    const s = await saved();
    assert.deepEqual(s.progress[c1], [0, 1, 2]);
    assert.deepEqual(s.progress[c2], [0]);
    assert.deepEqual(s.quiz, original.quiz);
    assert.deepEqual(s.ctf, original.ctf);
  });
  await t.test('the same file again changes nothing', async () => {
    await openDialog();
    await choose(backupPath);
    const d = await dialog();
    assert.ok(!d.apply);
    assert.match(d.result, /already saved here/);
  });
  await t.test('another backup is merged: all lessons and flags, the best quiz score', async () => {
    const other = { kind: 'cyber-security-mhk-progress', version: 1, created: '2026-11-30T10:00:00Z', progress: { [c1]: [3], [c2]: [0, 1] }, quiz: { [c2]: { best: 85, passed: true }, [c1]: { best: 40, passed: false } }, ctf: [meta.ctf[1]] };
    await choose(write('other.json', JSON.stringify(other)));
    assert.match((await dialog()).result, /30 November 2026/);
    await apply();
    const s = await saved();
    assert.deepEqual(s.progress[c1], [0, 1, 2, 3]);
    assert.deepEqual(s.progress[c2], [0, 1]);
    assert.deepEqual(s.quiz[c1], { best: 90, passed: true });
    assert.deepEqual(s.quiz[c2], { best: 85, passed: true });
    assert.equal(s.ctf.length, 2);
  });
  await t.test('hostile values are cleaned and never reach the page', async () => {
    const hostile = {
      kind: 'cyber-security-mhk-progress', version: 1, created: '<img src=x>',
      progress: { [c1]: [4, 4, '5', 999, -1, 1.5], evil: [0] },
      quiz: { [meta.quizzes[2]]: { best: '<img src=x onerror=alert(1)>', passed: true }, [meta.quizzes[3]]: { best: 1e9, passed: 'yes' }, final: { best: 82 }, evil: { best: 100 } },
      ctf: [meta.ctf[2], '<script>', 42, meta.ctf[2]]
    };
    const text = JSON.stringify(hostile).replace('"evil":{"best":100}', '"evil":{"best":100},"__proto__":{"best":100,"polluted":true}');
    await openDialog();
    await choose(write('hostile.json', text));
    const d = await dialog();
    assert.doesNotMatch(d.resultHTML, /<img|<script/i);
    assert.match(d.result, /Backup file is valid/);
    await apply();
    const s = await saved();
    assert.deepEqual(s.progress[c1], [0, 1, 2, 3, 4], 'only real lesson numbers');
    assert.ok(!('evil' in s.progress), 'unknown course dropped');
    assert.ok(!(meta.quizzes[2] in s.quiz) || typeof s.quiz[meta.quizzes[2]].best === 'number', 'a non-number score is dropped');
    assert.deepEqual(s.quiz[meta.quizzes[3]], { best: 100, passed: true }, 'an out-of-range score is clamped');
    assert.deepEqual(s.quiz.final, { best: 82, passed: true }, 'final exam score accepted');
    assert.ok(Object.keys(s.quiz).every(k => k === 'final' || meta.quizzes.includes(k)), 'unknown quiz ids dropped');
    assert.equal(s.ctf.length, 3);
    assert.ok(s.ctf.every(x => meta.ctf.includes(x)), 'only real CTF ids');
    assert.ok(await page.eval(`({}).polluted === undefined && ({}).best === undefined`), 'no prototype pollution');
  });
  await t.test('broken or foreign files are refused and change nothing', async () => {
    const bad = [
      ['not-json.json', 'this is not json {', 'not a CYBER SECURITY MHK progress backup'],
      ['wrong-kind.json', JSON.stringify({ kind: 'something-else', version: 1, progress: {} }), 'not a CYBER SECURITY MHK progress backup'],
      ['array.json', '[1,2,3]', 'not a CYBER SECURITY MHK progress backup'],
      ['newer.json', JSON.stringify({ kind: 'cyber-security-mhk-progress', version: 2 }), 'newer version'],
      ['empty.json', JSON.stringify({ kind: 'cyber-security-mhk-progress', version: 1, progress: { x: [1] }, quiz: {}, ctf: ['nope'] }), 'has no progress'],
      ['huge.json', JSON.stringify({ kind: 'cyber-security-mhk-progress', version: 1, pad: 'x'.repeat(300 * 1024) }), 'too large']
    ];
    const before = await saved();
    await openDialog();
    for (const [name, content, message] of bad) {
      await choose(write(name, content));
      const d = await dialog();
      assert.ok(d.result.includes(message), `${name}: ${d.result.slice(0, 80)}`);
      assert.ok(!d.apply, `${name}: no Restore button`);
    }
    assert.deepEqual(await saved(), before);
  });
  await t.test('it also opens from the FAQ, the privacy policy and the footer (in Arabic)', async () => {
    await page.go(B + 'about.html');
    await page.eval(`document.querySelector('#faq [data-open-backup]').click(); true`);
    await page.waitFor(`document.getElementById('modal').open`);
    assert.equal((await dialog()).title, 'Back up and restore');
    await page.eval(`document.getElementById('modal-close').click(); true`);
    await page.waitFor(`!document.getElementById('modal').open`);
    await page.eval(`document.querySelector('[data-open-privacy]').click(); true`);
    await page.waitFor(`!!document.querySelector('#modal-body [data-open-backup]')`);
    await page.eval(`document.querySelector('#modal-body [data-open-backup]').click(); true`);
    await page.waitFor(`document.getElementById('modal-title').textContent === 'Back up and restore'`);
    await page.go(B + 'ar/quizzes.html');
    await openDialog('footer [data-open-backup]');
    const d = await dialog();
    assert.equal(d.title, 'النسخ الاحتياطي والاسترجاع');
    assert.equal(d.stats.length, 3);
    await choose(backupPath);
    assert.match((await dialog()).result, /نسخة احتياطية بتاريخ \d/, 'Western digits in the Arabic date');
  });
  assert.deepEqual(realErrors(page.errors), []);
}, { downloads: true });

/* ---------------------------------------------------------- */
browserTest('offline: saved pages still open, others get the offline page in their language', async (t, page, at, server) => {
  const probe = async url => {
  await page.go(url, { settle: 300 });
  return page.eval(`({ where: location.pathname, page: document.documentElement.dataset.page, lang: document.documentElement.lang,
    styled: getComputedStyle(document.body).backgroundColor !== 'rgba(0, 0, 0, 0)', icons: getComputedStyle(document.querySelector('.bi'), '::before').fontFamily,
    terms: document.querySelectorAll('.term-card').length })`);
  };
  await t.test('the service worker installs and controls the site', async () => {
    await page.go(at + 'ar/glossary.html');
    await page.waitFor(`navigator.serviceWorker.ready.then(r => r.active && r.active.state === 'activated')`, { timeout: 15000, label: 'service worker active' });
    await page.go(at + 'ar/glossary.html');
    await page.go(at + 'ar/about.html');
    assert.ok(await page.eval('!!navigator.serviceWorker.controller'));
    const caches = await page.eval(`(async () => { let n = 0; for (const k of await caches.keys()) n += (await (await caches.open(k)).keys()).length; return n; })()`);
    assert.ok(caches > 20, `${caches} files saved for offline use`);
    const manifest = await page.send('Page.getAppManifest');
    assert.deepEqual(manifest.errors, [], 'app manifest has no errors');
  });
  await server.stop();
  page.errors.length = 0;
  await t.test('visited pages open offline, styled, with their search', async () => {
    let r = await probe(at + 'ar/glossary.html?q=dns');
    assert.deepEqual([r.page, r.lang, r.styled], ['glossary', 'ar', true]);
    assert.match(r.icons, /bootstrap-icons/);
    assert.ok(r.terms > 0);
    r = await probe(at + 'ar/about.html');
    assert.deepEqual([r.page, r.lang], ['about', 'ar']);
  });
  await t.test('both home pages were saved at install', async () => {
    assert.deepEqual(Object.values(await probe(at + 'ar/')).slice(1, 3), ['home', 'ar']);
    assert.deepEqual(Object.values(await probe(at)).slice(1, 3), ['home', 'en']);
  });
  await t.test('a page never visited shows the offline page in its own language', async () => {
    let r = await probe(at + 'ar/ctf.html');
    assert.deepEqual([r.page, r.lang, r.styled], ['offline', 'ar', true]);
    r = await probe(at + 'ctf.html');
    assert.deepEqual([r.page, r.lang], ['offline', 'en']);
  });
  await server.start();
  await t.test('back online, the real page is served again', async () => {
    const r = await probe(at + 'ar/ctf.html');
    assert.deepEqual([r.page, r.lang], ['ctf', 'ar']);
  });
  assert.deepEqual(realErrors(page.errors, { allow: [/ERR_CONNECTION_REFUSED|ERR_FAILED|ERR_INTERNET_DISCONNECTED|Failed to fetch|api\/health/] }), []);
});
