#!/usr/bin/env node
/* =========================================================
   CYBER SECURITY MHK — static page builder (zero dependencies)
   ---------------------------------------------------------
     node tools/build.js

   Every page shares the same <head>, header (mega menu),
   footer and dialogs. Those live here ONCE; each page only
   keeps its own content in src/pages/<page>.html.
   The script writes the finished pages (index.html, tools.html …)
   to the project root, ready for GitHub Pages or server/server.js.
   ========================================================= */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src', 'pages');

/* ---------- English strings (default text inside the HTML; JS swaps to Arabic) ---------- */
const sandbox = { window: {} };
vm.createContext(sandbox);
['assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f }));
const EN = sandbox.window.MHK_DATA.I18N.en;
const en = key => {
  if (EN[key] === undefined) throw new Error(`Missing English string: ${key}`);
  return EN[key];
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const i18n = (key, tag = 'span', attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''} data-i18n="${key}">${esc(en(key))}</${tag}>`;

/* ---------- site map ---------- */
const PAGES = {
  home: { file: 'index.html', key: 'nav.home', icon: 'bi-house' },
  fundamentals: { file: 'fundamentals.html', key: 'nav.fundamentals', desc: 'navd.fundamentals', icon: 'bi-shield-check' },
  hacking: { file: 'ethical-hacking.html', key: 'nav.hacking', desc: 'navd.hacking', icon: 'bi-incognito' },
  academy: { file: 'academy.html', key: 'nav.academy', desc: 'navd.academy', icon: 'bi-mortarboard' },
  glossary: { file: 'glossary.html', key: 'nav.glossary', desc: 'navd.glossary', icon: 'bi-book' },
  seclab: { file: 'security-lab.html', key: 'nav.seclab', desc: 'navd.seclab', icon: 'bi-key' },
  ctf: { file: 'ctf.html', key: 'nav.ctf', desc: 'navd.ctf', icon: 'bi-flag' },
  quizzes: { file: 'quizzes.html', key: 'nav.quizzes', desc: 'navd.quizzes', icon: 'bi-patch-check' },
  tools: { file: 'tools.html', key: 'nav.tools', desc: 'navd.tools', icon: 'bi-tools' },
  lab: { file: 'network-lab.html', key: 'nav.lab', desc: 'navd.lab', icon: 'bi-diagram-3' },
  soc: { file: 'soc.html', key: 'nav.soc', desc: 'navd.soc', icon: 'bi-speedometer2' },
  about: { file: 'about.html', key: 'nav.about', icon: 'bi-people' },
  notfound: { file: '404.html', key: 'nf.title', icon: 'bi-signpost-split' },
  offline: { file: 'offline.html', key: 'off.title', icon: 'bi-wifi-off' }
};

const GROUPS = [
  { id: 'learn', key: 'nav.learn', icon: 'bi-book', pages: ['fundamentals', 'hacking', 'academy', 'glossary'] },
  { id: 'practice', key: 'nav.practice', icon: 'bi-joystick', pages: ['seclab', 'ctf', 'quizzes'] },
  { id: 'explore', key: 'nav.explore', icon: 'bi-compass', pages: ['tools', 'lab', 'soc'] }
];
const groupOf = id => GROUPS.find(g => g.pages.includes(id));

/* Per-page settings: hero text (i18n keys), the id the <h1> takes (sections point to it
   with aria-labelledby), extra scripts, and the meta description. */
const PAGE_META = {
  home: { home: true, desc: 'CYBER SECURITY MHK — a bilingual educational cybersecurity platform: seven in-depth topic guides, eight courses with 54 lessons, a security lab, CTF challenges, a SOC simulator, quizzes and certificates.' },
  fundamentals: { title: 'fund.title', sub: 'fund.sub', h1: 'fund-title', topic: true, desc: 'Cybersecurity fundamentals: the CIA triad, threats, vulnerabilities and risk, security controls, defence in depth, least privilege and Zero Trust — explained with real examples.' },
  hacking: { title: 'hack.title', sub: 'hack.sub', h1: 'hack-title', topic: true, desc: 'Ethical hacking explained in English and Arabic: law and scope, types of security testing, the phases of a penetration test, Nmap scanning, CVSS, reporting and responsible disclosure.' },
  academy: { title: 'academy.title', sub: 'academy.sub', h1: 'academy-title', academy: true, desc: 'Eight bilingual cybersecurity courses with 54 lessons and three learning paths (Foundations, Blue Team SOC analyst, Red Team penetration tester), with progress tracking, quizzes and certificates.' },
  glossary: { title: 'gl.title', sub: 'gl.sub', h1: 'glossary-title', desc: 'A bilingual cybersecurity glossary: 136 terms in English and Arabic across eight categories, explained simply and linked to the lessons that cover them.' },
  seclab: { title: 'seclab.title', sub: 'seclab.sub', h1: 'seclab-title', topic: true, desc: 'Passwords, MFA, cryptography and phishing explained in English and Arabic, with hands-on tools: a password strength checker and generator, a crypto lab (Caesar, Base64, Hex, SHA-256) and a phishing detection game.' },
  ctf: { title: 'ctfp.title', sub: 'ctfp.sub', h1: 'ctf-page-title', topic: true, desc: 'Capture the Flag explained in English and Arabic: CTF formats and categories, a solving method, recognising encodings, file signatures and hashes, web, forensics and crypto basics, rules, where to practise and the DARPA Cyber Grand Challenge, plus six browser challenges.' },
  quizzes: { title: 'qz.title', sub: 'qz.sub', academy: true, h1: 'quizzes-title', desc: 'Cybersecurity quizzes in English and Arabic: 80 questions across eight courses, a final exam, a review of your mistakes and downloadable certificates of completion.' },
  tools: { title: 'tools.title', sub: 'tools.sub', h1: 'tools-title', topic: true, desc: 'Security tools explained in English and Arabic: tool families, building a safe practice lab, Kali Linux, Nmap, tcpdump and Wireshark, Burp Suite and ZAP, scanners, Hashcat, defensive tools, verifying downloads and the XZ Utils backdoor, plus a searchable tool library.' },
  lab: { title: 'lab.title', sub: 'lab.sub', h1: 'lab-title', topic: true, desc: 'Networking for cybersecurity in English and Arabic: the OSI model, IP and MAC addresses, subnetting, TCP/UDP and ports, DNS and HTTPS, firewalls and segmentation, network attacks, Wireshark and Wi-Fi security, plus an interactive network lab.' },
  soc: { title: 'soc.title', sub: 'soc.sub', h1: 'dash-title', chart: true, topic: true, desc: 'Security operations explained in English and Arabic: SOC roles, log sources and Windows event IDs, SIEM, EDR and SOAR, detection rules and Sigma, alert triage, incident response, a log investigation and the Target case, plus a simulated SOC dashboard.' },
  about: { title: 'about.title', sub: 'footer.desc', h1: 'about-title', desc: 'About CYBER SECURITY MHK: mission and values, how the content is built, frequently asked questions and how to get in touch.' },
  notfound: { notFound: true, noindex: true, desc: 'Page not found.' },
  offline: { notFound: true, noindex: true, desc: 'You are offline. Pages you have already opened still work without a connection.' }
};

/* ---------- shared fragments ---------- */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self'";

/* ---------- public address: canonical links, share cards, sitemap ---------- */
const SITE_URL = 'https://mhk-cyber1.github.io/cyber-security-mhk/';
const APP_NAME = 'CYBER SECURITY MHK';
const APP_SHORT = 'CYBER MHK';                   // label under the icon on a phone's home screen
const SHARE_IMAGE = 'assets/og-image.png';       // 1200 x 630
const SHARE_ALT = 'CYBER SECURITY MHK — Secure the Digital World. A free bilingual cybersecurity academy.';
const pageUrl = id => SITE_URL + (PAGES[id].file === 'index.html' ? '' : PAGES[id].file);
const indexed = id => !PAGE_META[id].noindex;

/* Structured data for search engines (home page only). A data block, not a script: the CSP does not apply to it. */
const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: APP_NAME,
  url: SITE_URL,
  inLanguage: ['en', 'ar'],
  description: PAGE_META.home.desc
};

function head(id) {
  const p = PAGES[id];
  const m = PAGE_META[id];
  const title = m.home ? en('meta.title') : `${en(p.key)} — CYBER SECURITY MHK`;
  const scripts = [
    m.chart && 'assets/vendor/chart/chart.umd.min.js',
    'assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js',
    m.academy && 'assets/academy-data.js',
    'script.js', 'assets/labs.js',
    m.topic && 'assets/topic.js',
    'assets/server-sync.js'
  ].filter(Boolean);
  return `<!DOCTYPE html>
<html lang="en" dir="ltr" data-page="${id}" data-title-key="${m.home ? 'meta.title' : p.key}">
<head>
  <meta charset="UTF-8">
  <!-- Security: only files that ship with the site may run or load (no inline scripts, no third-party hosts) -->
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <!-- Privacy: never tell other sites which page a visitor came from -->
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(m.desc)}">
  <meta name="theme-color" content="#06080b">
  <meta name="color-scheme" content="dark light">
${indexed(id) ? `  <link rel="canonical" href="${pageUrl(id)}">` : '  <meta name="robots" content="noindex">'}

  <!-- Share card (WhatsApp, Telegram, X, Facebook, LinkedIn …) -->
  <meta property="og:site_name" content="${APP_NAME}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(m.desc)}">
${indexed(id) ? `  <meta property="og:url" content="${pageUrl(id)}">\n` : ''}  <meta property="og:image" content="${SITE_URL}${SHARE_IMAGE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(SHARE_ALT)}">
  <meta property="og:locale" content="en_US">
  <meta property="og:locale:alternate" content="ar_AR">
  <meta name="twitter:card" content="summary_large_image">
  <title>${esc(title)}</title>

  <!-- Icons + installable app (manifest.webmanifest and sw.js are written by this script) -->
  <link rel="icon" href="assets/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="manifest.webmanifest">
  <meta name="apple-mobile-web-app-title" content="${APP_SHORT}">
${m.home ? `  <script type="application/ld+json">${JSON.stringify(WEBSITE_LD).replace(/</g, '\\u003c')}</script>\n` : ''}
  <!-- Applies the saved theme and language before the first paint (no flash) -->
  <script src="assets/theme-init.js"></script>

  <!-- Fonts + icons (self-hosted: the site makes no external requests) -->
  <link rel="stylesheet" href="assets/vendor/fonts/fonts.css">
  <link rel="stylesheet" href="assets/vendor/bootstrap-icons/bootstrap-icons.min.css">

  <!-- Styles -->
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="assets/labs.css">
  <link rel="stylesheet" href="assets/pages.css">

  <!-- Scripts (deferred, executed in order) -->
${scripts.map(s => `  <script src="${s}" defer></script>`).join('\n')}

  <noscript><style>.loader{display:none !important}html.i18n-wait body{visibility:visible !important}</style></noscript>
</head>`;
}

const LOADER = `
  <!-- ===================== LOADING SCREEN (home page only) ===================== -->
  <div id="loader" class="loader" role="status" aria-live="polite" data-i18n-aria="loader.status" aria-label="Loading CYBER SECURITY MHK">
    <div class="loader-inner">
      <div class="loader-logo">
        <span class="loader-ring" aria-hidden="true"></span>
        <img src="assets/logo.svg" alt="" width="72" height="72">
      </div>
      <p class="loader-title glitch" data-text="CYBER SECURITY MHK">CYBER SECURITY MHK</p>
      <p class="loader-tag">SECURE THE DIGITAL WORLD.</p>
      <div class="loader-terminal" id="loader-terminal" dir="ltr" aria-hidden="true"></div>
      <div class="loader-bar" aria-hidden="true"><span id="loader-progress"></span></div>
      <div class="loader-meta" aria-hidden="true">
        <span id="loader-percent">0%</span>
        <span data-i18n="loader.skip">${esc(en('loader.skip'))}</span>
      </div>
    </div>
  </div>
`;

const BRAND = `<img src="assets/logo.svg" alt="" width="38" height="38" class="brand-logo">
        <span class="brand-text"><span class="brand-name">CYBER SECURITY</span><span class="brand-accent">MHK</span></span>`;

function navItem(pid, current) {
  const p = PAGES[pid];
  const on = pid === current;
  return `<a href="${p.file}" class="nav-item${on ? ' is-active' : ''}"${on ? ' aria-current="page"' : ''}>
                <span class="nav-item-icon"><i class="bi ${p.icon}" aria-hidden="true"></i></span>
                <span class="nav-item-text">${i18n(p.key, 'strong')}${i18n(p.desc, 'small')}</span>
              </a>`;
}

function header(current) {
  const link = (pid, extraKey) => {
    const p = PAGES[pid];
    const on = pid === current;
    return `<li><a href="${p.file}" class="nav-link${on ? ' is-active' : ''}"${on ? ' aria-current="page"' : ''} data-i18n="${extraKey || p.key}">${esc(en(extraKey || p.key))}</a></li>`;
  };
  const groups = GROUPS.map(g => {
    const on = g.pages.includes(current);
    return `<li class="nav-group${on ? ' has-active' : ''}">
            <button type="button" class="nav-link nav-trigger${on ? ' is-active' : ''}" id="trigger-${g.id}" aria-expanded="false" aria-controls="menu-${g.id}">${i18n(g.key)}<i class="bi bi-chevron-down nav-caret" aria-hidden="true"></i></button>
            <div class="nav-menu" id="menu-${g.id}" aria-labelledby="trigger-${g.id}">
              ${g.pages.map(pid => navItem(pid, current)).join('\n              ')}
            </div>
          </li>`;
  }).join('\n          ');

  return `
  <!-- ===================== NAVIGATION (generated by tools/build.js) ===================== -->
  <header class="site-header" id="site-header">
    <div class="container nav-wrap">
      <a href="index.html" class="brand" aria-label="CYBER SECURITY MHK">
        ${BRAND}
      </a>

      <nav class="main-nav" id="main-nav" data-i18n-aria="nav.label" aria-label="${esc(en('nav.label'))}">
        <div class="drawer-head">
          <span class="brand-text small"><span class="brand-name">CYBER SECURITY</span><span class="brand-accent">MHK</span></span>
          <button type="button" class="icon-btn" id="nav-close" data-i18n-aria="ui.close" aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
        </div>
        <ul class="nav-list">
          ${link('home')}
          ${groups}
          ${link('about')}
          <li><a href="about.html#contact" class="nav-link" data-i18n="nav.contact">${esc(en('nav.contact'))}</a></li>
        </ul>
        <span class="nav-indicator" aria-hidden="true"></span>
        <div class="drawer-foot">
          <span class="drawer-clock"><i class="bi bi-clock" aria-hidden="true"></i> <time class="js-clock">--:--:--</time></span>
          <button type="button" class="drawer-toggle js-theme-toggle" aria-pressed="false"><i class="bi bi-sun" aria-hidden="true"></i>${i18n('ui.themeLabel')}</button>
          <button type="button" class="drawer-toggle js-sound-toggle" aria-pressed="false"><i class="bi bi-volume-mute" aria-hidden="true"></i>${i18n('ui.soundLabel')}</button>
          <button type="button" class="drawer-toggle js-motion-toggle" aria-pressed="true"><i class="bi bi-magic" aria-hidden="true"></i>${i18n('ui.motionLabel')}</button>
        </div>
      </nav>

      <div class="nav-actions">
        <span class="nav-clock" data-i18n-title="ui.localTime" title="Local time"><i class="bi bi-clock" aria-hidden="true"></i><time class="js-clock">--:--:--</time></span>
        <button type="button" class="icon-btn" id="search-btn" data-i18n-aria="ui.search" aria-label="Search the platform"><i class="bi bi-search" aria-hidden="true"></i><kbd>Ctrl K</kbd></button>
        <button type="button" class="icon-btn lang-btn" id="lang-btn" data-i18n-aria="ui.langToggle" aria-label="Switch language to Arabic"><i class="bi bi-translate" aria-hidden="true"></i><span id="lang-label" lang="ar">عربي</span></button>
        <button type="button" class="icon-btn account-btn" id="account-btn" data-i18n-aria="acc.open" aria-label="Account" hidden><i class="bi bi-person-circle" aria-hidden="true"></i><span class="account-name" id="account-name"></span></button>
        <button type="button" class="icon-btn js-theme-toggle hide-xs" data-i18n-aria="ui.theme" aria-label="Switch to light mode" aria-pressed="false"><i class="bi bi-sun" aria-hidden="true"></i></button>
        <button type="button" class="icon-btn js-sound-toggle" data-i18n-aria="ui.sound" aria-label="Toggle sound effects" aria-pressed="false"><i class="bi bi-volume-mute" aria-hidden="true"></i></button>
        <button type="button" class="icon-btn js-motion-toggle hide-xs" data-i18n-aria="ui.motion" aria-label="Toggle animations" aria-pressed="true"><i class="bi bi-magic" aria-hidden="true"></i></button>
        <button type="button" class="icon-btn menu-btn" id="menu-btn" aria-expanded="false" aria-controls="main-nav" data-i18n-aria="ui.menu" aria-label="Open menu"><i class="bi bi-list" aria-hidden="true"></i></button>
      </div>
    </div>
  </header>
  <div class="nav-backdrop" id="nav-backdrop" hidden></div>`;
}

function pageHero(id) {
  const p = PAGES[id];
  const m = PAGE_META[id];
  const g = groupOf(id);
  const crumbs = [
    `<li><a href="index.html" data-i18n="nav.home">${esc(en('nav.home'))}</a></li>`,
    g && `<li>${i18n(g.key)}</li>`,
    `<li aria-current="page">${i18n(p.key)}</li>`
  ].filter(Boolean).join('');
  return `
    <!-- ===================== PAGE HEADER ===================== -->
    <header class="page-hero">
      <div class="container">
        <nav class="breadcrumb" data-i18n-aria="ui.breadcrumb" aria-label="Breadcrumb"><ol>${crumbs}</ol></nav>
        <div class="page-hero-main">
          <span class="page-hero-icon" aria-hidden="true"><i class="bi ${p.icon}"></i></span>
          <div class="page-hero-text">
            <span class="section-kicker">${g ? i18n(g.key) : i18n('nav.about')}</span>
            <h1 class="section-title page-title" id="${m.h1}" data-i18n="${m.title}">${esc(en(m.title))}</h1>
            <p class="section-sub" data-i18n="${m.sub}">${esc(en(m.sub))}</p>
          </div>
        </div>
      </div>
    </header>
`;
}

function footer() {
  const a = (pid, key) => `<li><a href="${PAGES[pid].file}" data-i18n="${key || PAGES[pid].key}">${esc(en(key || PAGES[pid].key))}</a></li>`;
  const ext = (href, label) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${label} <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a></li>`;
  return `
  <!-- ===================== FOOTER (generated by tools/build.js) ===================== -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand" aria-label="CYBER SECURITY MHK">
            <img src="assets/logo.svg" alt="" width="42" height="42" class="brand-logo">
            <span class="brand-text"><span class="brand-name">CYBER SECURITY</span><span class="brand-accent">MHK</span></span>
          </a>
          <p class="footer-tagline">SECURE THE DIGITAL WORLD.</p>
          <p class="footer-desc" data-i18n="footer.desc">${esc(en('footer.desc'))}</p>
        </div>
        <nav class="footer-col" aria-labelledby="f-learn">
          <h3 id="f-learn" data-i18n="nav.learn">${esc(en('nav.learn'))}</h3>
          <ul>
            ${GROUPS[0].pages.map(pid => a(pid)).join('\n            ')}
          </ul>
        </nav>
        <nav class="footer-col" aria-labelledby="f-practice">
          <h3 id="f-practice" data-i18n="nav.practice">${esc(en('nav.practice'))}</h3>
          <ul>
            ${[...GROUPS[1].pages, ...GROUPS[2].pages].map(pid => a(pid)).join('\n            ')}
          </ul>
        </nav>
        <nav class="footer-col" aria-labelledby="f-platform">
          <h3 id="f-platform" data-i18n="footer.platform">${esc(en('footer.platform'))}</h3>
          <ul>
            ${a('home')}
            ${a('about')}
            <li><a href="about.html#contact" data-i18n="nav.contact">${esc(en('nav.contact'))}</a></li>
            <li><a href="soc.html#terminal" data-i18n="footer.terminal">${esc(en('footer.terminal'))}</a></li>
            <li><button type="button" class="link-btn" data-open-privacy data-i18n="privacy.link">${esc(en('privacy.link'))}</button></li>
            <li><button type="button" class="link-btn" data-open-backup data-i18n="bk.link">${esc(en('bk.link'))}</button></li>
          </ul>
        </nav>
        <nav class="footer-col" aria-labelledby="f-res">
          <h3 id="f-res" data-i18n="footer.resources">${esc(en('footer.resources'))}</h3>
          <ul>
            ${ext('https://owasp.org/', 'OWASP')}
            ${ext('https://www.nist.gov/cyberframework', 'NIST CSF')}
            ${ext('https://attack.mitre.org/', 'MITRE ATT&amp;CK')}
            ${ext('https://www.cisa.gov/', 'CISA')}
          </ul>
        </nav>
      </div>
      <div class="footer-bottom">
        <p>© <span id="year">2026</span> CYBER SECURITY MHK. <span data-i18n="footer.rights">${esc(en('footer.rights'))}</span></p>
        <p data-i18n="footer.note">${esc(en('footer.note'))}</p>
        <p class="footer-privacy"><i class="bi bi-shield-lock" aria-hidden="true"></i> <span data-i18n="footer.privacy">${esc(en('footer.privacy'))}</span></p>
      </div>
    </div>
  </footer>`;
}

const DIALOGS = `
  <!-- Back to top with scroll progress ring -->
  <button type="button" class="back-top" id="back-top" data-i18n-aria="ui.backTop" aria-label="Back to top">
    <svg viewBox="0 0 52 52" aria-hidden="true" focusable="false">
      <circle class="track" cx="26" cy="26" r="23"></circle>
      <circle class="bar" id="back-top-bar" cx="26" cy="26" r="23"></circle>
    </svg>
    <i class="bi bi-arrow-up" aria-hidden="true"></i>
  </button>

  <!-- Generic detail modal -->
  <dialog class="modal" id="modal" aria-labelledby="modal-title">
    <div class="modal-inner">
      <header class="modal-head">
        <span class="modal-icon"><i id="modal-icon" class="bi bi-shield-lock" aria-hidden="true"></i></span>
        <div class="modal-heading">
          <span class="modal-kicker" id="modal-kicker"></span>
          <h2 class="modal-title" id="modal-title"></h2>
        </div>
        <button type="button" class="icon-btn modal-close" id="modal-close" data-i18n-aria="ui.close" aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
      </header>
      <div class="modal-body" id="modal-body"></div>
    </div>
  </dialog>

  <!-- Global search (searches every page) -->
  <dialog class="search-dialog" id="search-dialog" data-i18n-aria="ui.search" aria-label="Search the platform">
    <div class="search-input-row">
      <i class="bi bi-search" aria-hidden="true"></i>
      <input type="search" id="search-input" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="search-results" aria-autocomplete="list" data-i18n-placeholder="ui.searchPlaceholder" placeholder="Search topics, tools, courses, lessons…" data-i18n-aria="ui.search" aria-label="Search the platform">
      <button type="button" class="icon-btn" id="search-close" data-i18n-aria="ui.close" aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
    </div>
    <ul class="search-results" id="search-results" role="listbox"></ul>
    <p class="search-foot" data-i18n="ui.searchHint">Esc to close · ↑ ↓ to move · Enter to open</p>
  </dialog>

  <div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="false"></div>`;

/* ---------- home-page hub (generated from the same site map as the menu) ---------- */
function hub() {
  return GROUPS.map(g => `
          <div class="hub-group reveal">
            <h3 class="hub-title"><i class="bi ${g.icon}" aria-hidden="true"></i>${i18n(g.key)}</h3>
            <div class="hub-grid">
              ${g.pages.map(pid => {
                const p = PAGES[pid];
                return `<a href="${p.file}" class="card interactive hub-card">
                <span class="card-icon"><i class="bi ${p.icon}" aria-hidden="true"></i></span>
                <span class="hub-body">${i18n(p.key, 'strong')}${i18n(p.desc, 'span')}</span>
                <i class="bi bi-arrow-right hub-arrow" aria-hidden="true"></i>
              </a>`;
              }).join('\n              ')}
            </div>
          </div>`).join('\n');
}

/* ---------- build ---------- */
function build() {
  const written = [];
  for (const id of Object.keys(PAGES)) {
    const p = PAGES[id];
    const m = PAGE_META[id];
    const srcName = id === 'home' ? 'index.html' : p.file;
    let content = fs.readFileSync(path.join(SRC, srcName), 'utf8');
    content = content.replace('<!-- @hub -->', hub()).trimEnd();

    const html = `${head(id)}

<body${m.home ? ' class="is-loading"' : ''}>
  <a href="#main" class="skip-link" data-i18n="ui.skip">${esc(en('ui.skip'))}</a>
${m.home ? LOADER : ''}
  <!-- Background layers -->
  <div id="warp" class="warp" aria-hidden="true"></div>
  <div class="bg-layer bg-grid" aria-hidden="true"></div>
  <div class="bg-layer bg-glow" aria-hidden="true"></div>
  <canvas id="particles-canvas" aria-hidden="true"></canvas>
${header(id)}

  <main id="main" tabindex="-1">
${m.home || m.notFound ? '' : pageHero(id)}
    ${content.trim()}
  </main>
${footer()}
${DIALOGS}
</body>
</html>
`;
    // Guard: the CSP forbids inline scripts and event-handler attributes, so never emit them.
    if (/<script(?![^>]*\b(?:src=|type="application\/ld\+json"))[^>]*>/i.test(html) || /\son[a-z]+\s*=/i.test(html.replace(/<!--[\s\S]*?-->/g, ''))) {
      throw new Error(`${p.file}: inline script or on* handler found — not allowed by the CSP`);
    }
    fs.writeFileSync(path.join(ROOT, p.file), html);
    written.push(p.file);
  }
  console.log(`Built ${written.length} pages: ${written.join(', ')}`);
  writeDiscovery();
  writeServiceWorker();
}

/* ---------- sitemap.xml, robots.txt and the app manifest ---------- */
function writeDiscovery() {
  const ids = Object.keys(PAGES).filter(indexed);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by tools/build.js: every public page of CYBER SECURITY MHK -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ids.map(id => `  <url><loc>${pageUrl(id)}</loc></url>`).join('\n')}
</urlset>
`;
  // Search engines only read robots.txt at the root of a domain. On GitHub Pages
  // (a project folder) submit sitemap.xml in Google Search Console instead.
  const robots = `# CYBER SECURITY MHK: every page may be crawled.
User-agent: *
Allow: /

Sitemap: ${SITE_URL}sitemap.xml
`;
  const manifest = {
    id: './',
    name: APP_NAME,
    short_name: APP_SHORT,
    description: 'A free bilingual (English and Arabic) cybersecurity academy: topic guides, courses, labs, CTF challenges, quizzes and certificates.',
    lang: 'en',
    dir: 'ltr',
    start_url: './',
    scope: './',
    display: 'standalone',
    orientation: 'any',
    background_color: '#06080b',
    theme_color: '#06080b',
    categories: ['education', 'security'],
    icons: [
      { src: 'assets/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: 'assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: 'assets/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ],
    shortcuts: ['academy', 'quizzes', 'glossary', 'ctf'].map(id => ({ name: en(PAGES[id].key), url: PAGES[id].file }))
  };
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots);
  fs.writeFileSync(path.join(ROOT, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Wrote sitemap.xml (${ids.length} pages), robots.txt, manifest.webmanifest`);
}

/* ---------- sw.js (offline support) from src/sw.js ---------- */
function writeServiceWorker() {
  const fonts = fs.readdirSync(path.join(ROOT, 'assets/vendor/fonts')).filter(f => f.endsWith('.woff2')).sort().map(f => 'assets/vendor/fonts/' + f);
  const shell = [
    'index.html', 'offline.html', 'style.css', 'script.js',
    'assets/theme-init.js', 'assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js', 'assets/academy-data.js',
    'assets/labs.js', 'assets/topic.js', 'assets/server-sync.js', 'assets/labs.css', 'assets/pages.css',
    'assets/logo.svg', 'assets/icons/icon-192.png', 'manifest.webmanifest',
    'assets/vendor/fonts/fonts.css', ...fonts,
    'assets/vendor/bootstrap-icons/bootstrap-icons.min.css', 'assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2'
  ];
  const template = fs.readFileSync(path.join(ROOT, 'src', 'sw.js'), 'utf8');
  // The version changes whenever a saved file or the template changes, so browsers pick up the update.
  const hash = require('crypto').createHash('sha256').update(template);
  for (const f of shell) hash.update(f).update(fs.readFileSync(path.join(ROOT, f)));
  const version = hash.digest('hex').slice(0, 12);
  const list = '[\n' + ['./', ...shell].map(f => `  '${f}'`).join(',\n') + '\n]';
  const sw = template.replace("'__VERSION__'", `'${version}'`).replace('__PRECACHE__', list);
  if (sw.includes('__VERSION__') || sw.includes('__PRECACHE__')) throw new Error('sw.js: template placeholders not filled');
  fs.writeFileSync(path.join(ROOT, 'sw.js'), sw);
  console.log(`Wrote sw.js (version ${version}, ${shell.length + 1} files saved for offline use)`);
}

build();
