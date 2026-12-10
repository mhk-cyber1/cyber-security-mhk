#!/usr/bin/env node
/* =========================================================
   CYBER SECURITY MHK — static page builder (zero dependencies)
   ---------------------------------------------------------
     node tools/build.js           build the pages
     node tools/build.js --check   only check that the built files match their sources
                                   (writes nothing; used by npm test)

   Every page shares the same <head>, header (mega menu),
   footer and dialogs. Those live here ONCE; each page only
   keeps its own content in src/pages/<page>.html.
   The script writes the finished pages twice: English in the
   project root (index.html, tools.html …) and Arabic in ar/
   (ar/index.html, ar/tools.html …), so search engines and
   visitors get real pages in each language, ready for GitHub
   Pages or server/server.js.
   ========================================================= */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src', 'pages');

// --check: build everything in memory and list the files on disk that differ, instead of writing them
const CHECK = process.argv.includes('--check');
const outdated = [];
function writeOut(file, content) {
  const full = path.join(ROOT, file);
  if (!CHECK) { fs.writeFileSync(full, content); return; }
  let current = null;
  try { current = fs.readFileSync(full, 'utf8'); } catch { /* missing */ }
  if (current !== content) outdated.push(file);
}

/* ---------- English strings (default text inside the HTML; JS swaps to Arabic) ---------- */
const sandbox = { window: {} };
vm.createContext(sandbox);
['assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f }));
const DICT = { en: sandbox.window.MHK_DATA.I18N.en, ar: sandbox.window.MHK_DATA.I18N.ar };
let LANG = 'en';                                   // the language being built right now
const OTHER = () => (LANG === 'ar' ? 'en' : 'ar');
const tr = key => {
  const v = DICT[LANG][key];
  if (v === undefined) throw new Error(`Missing ${LANG === 'ar' ? 'Arabic' : 'English'} string: ${key}`);
  return v;
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const i18n = (key, tag = 'span', attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''} data-i18n="${key}">${esc(tr(key))}</${tag}>`;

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
  terms: { file: 'terms.html', key: 'nav.terms', icon: 'bi-file-earmark-text' },
  secpolicy: { file: 'security-policy.html', key: 'nav.secpolicy', icon: 'bi-shield-exclamation' },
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
  home: { home: true, desc: 'CYBER SECURITY MHK — a bilingual educational cybersecurity platform: seven in-depth topic guides, eight courses with 54 lessons, a security lab, CTF challenges, a SOC simulator, quizzes and certificates.', descAr: 'CYBER SECURITY MHK — منصة تعليمية للأمن السيبراني بالعربي والإنجليزي: سبعة أدلة معمّقة، وثماني دورات فيها 54 درساً، ومختبر أمان، وتحديات CTF، ومحاكي SOC، واختبارات وشهادات.' },
  fundamentals: { title: 'fund.title', sub: 'fund.sub', h1: 'fund-title', topic: true, desc: 'Cybersecurity fundamentals: the CIA triad, threats, vulnerabilities and risk, security controls, defence in depth, least privilege and Zero Trust — explained with real examples.', descAr: 'أساسيات الأمن السيبراني بالعربي: مثلث CIA، والتهديدات والثغرات والمخاطر، والضوابط الأمنية، والدفاع المتعدد الطبقات، ومبدأ أقل صلاحية، وانعدام الثقة (Zero Trust)، مع أمثلة حقيقية.' },
  hacking: { title: 'hack.title', sub: 'hack.sub', h1: 'hack-title', topic: true, desc: 'Ethical hacking explained in English and Arabic: law and scope, types of security testing, the phases of a penetration test, Nmap scanning, CVSS, reporting and responsible disclosure.', descAr: 'الاختراق الأخلاقي بالعربي: القانون ونطاق العمل، وأنواع الاختبارات الأمنية، ومراحل اختبار الاختراق، وفحص Nmap، ونظام CVSS، وكتابة التقرير، والإفصاح المسؤول.' },
  academy: { title: 'academy.title', sub: 'academy.sub', h1: 'academy-title', academy: true, desc: 'Eight bilingual cybersecurity courses with 54 lessons and three learning paths (Foundations, Blue Team SOC analyst, Red Team penetration tester), with progress tracking, quizzes and certificates.', descAr: 'ثماني دورات في الأمن السيبراني بالعربي والإنجليزي فيها 54 درساً وثلاثة مسارات تعلّم (الأساسيات، ومحلل SOC في الفريق الأزرق، ومختبر الاختراق في الفريق الأحمر)، مع متابعة التقدّم والاختبارات والشهادات.' },
  glossary: { title: 'gl.title', sub: 'gl.sub', h1: 'glossary-title', desc: 'A bilingual cybersecurity glossary: 136 terms in English and Arabic across eight categories, explained simply and linked to the lessons that cover them.', descAr: 'قاموس الأمن السيبراني بالعربي والإنجليزي: 136 مصطلحاً في ثمانية تصنيفات، مشروحة ببساطة ومربوطة بالدروس التي تشرحها.' },
  seclab: { title: 'seclab.title', sub: 'seclab.sub', h1: 'seclab-title', topic: true, desc: 'Passwords, MFA, cryptography and phishing explained in English and Arabic, with hands-on tools: a password strength checker and generator, a crypto lab (Caesar, Base64, Hex, SHA-256) and a phishing detection game.', descAr: 'كلمات المرور والتحقق المتعدد العوامل والتشفير والتصيّد بالعربي، مع أدوات عملية: فاحص ومولّد كلمات مرور، ومختبر تشفير (قيصر، Base64، Hex، SHA-256)، ولعبة لكشف رسائل التصيّد.' },
  ctf: { title: 'ctfp.title', sub: 'ctfp.sub', h1: 'ctf-page-title', topic: true, desc: 'Capture the Flag explained in English and Arabic: CTF formats and categories, a solving method, recognising encodings, file signatures and hashes, web, forensics and crypto basics, rules, where to practise and the DARPA Cyber Grand Challenge, plus 18 browser challenges in three levels, each with a walkthrough.', descAr: 'تحديات التقاط العلم (CTF) بالعربي: أنواع المسابقات وأقسامها، وطريقة الحل، والتعرّف على الترميزات وتواقيع الملفات والبصمات، وأساسيات الويب والتحليل الجنائي والتشفير، وأين تتدرّب، مع 18 تحدياً داخل المتصفح بثلاثة مستويات، ولكل تحدٍّ طريقة حل.' },
  quizzes: { title: 'qz.title', sub: 'qz.sub', academy: true, h1: 'quizzes-title', desc: 'Cybersecurity quizzes in English and Arabic: 80 questions across eight courses, a final exam, a review of your mistakes and downloadable certificates of completion.', descAr: 'اختبارات الأمن السيبراني بالعربي والإنجليزي: 80 سؤالاً في ثماني دورات، واختبار شامل، ومراجعة لأخطائك، وشهادات إتمام قابلة للتنزيل.' },
  tools: { title: 'tools.title', sub: 'tools.sub', h1: 'tools-title', topic: true, desc: 'Security tools explained in English and Arabic: tool families, building a safe practice lab, Kali Linux, Nmap, tcpdump and Wireshark, Burp Suite and ZAP, scanners, Hashcat, defensive tools, verifying downloads and the XZ Utils backdoor, plus a searchable tool library.', descAr: 'أدوات الأمن السيبراني بالعربي: عائلات الأدوات، وبناء مختبر تدريب آمن، وKali Linux وNmap وtcpdump وWireshark وBurp Suite وZAP، والماسحات وHashcat والأدوات الدفاعية، والتحقق من التنزيلات، مع مكتبة أدوات قابلة للبحث.' },
  lab: { title: 'lab.title', sub: 'lab.sub', h1: 'lab-title', topic: true, desc: 'Networking for cybersecurity in English and Arabic: the OSI model, IP and MAC addresses, subnetting, TCP/UDP and ports, DNS and HTTPS, firewalls and segmentation, network attacks, Wireshark and Wi-Fi security, plus an interactive network lab.', descAr: 'الشبكات للأمن السيبراني بالعربي: نموذج OSI، وعناوين IP وMAC، وتقسيم الشبكات، وTCP وUDP والمنافذ، وDNS وHTTPS، والجدران النارية، وهجمات الشبكات، وWireshark وأمن الواي فاي، مع مختبر شبكات تفاعلي.' },
  soc: { title: 'soc.title', sub: 'soc.sub', h1: 'dash-title', topic: true, desc: 'Security operations explained in English and Arabic: SOC roles, log sources and Windows event IDs, SIEM, EDR and SOAR, detection rules and Sigma, alert triage, incident response, a log investigation and the Target case, plus a simulated SOC dashboard.', descAr: 'العمليات الأمنية بالعربي: أدوار مركز SOC، ومصادر السجلات وأحداث ويندوز، وSIEM وEDR وSOAR، وقواعد الكشف وSigma، وفرز التنبيهات، والاستجابة للحوادث، مع لوحة SOC محاكاة.' },
  about: { title: 'about.title', sub: 'footer.desc', h1: 'about-title', aboutPage: true, desc: 'About CYBER SECURITY MHK: mission and values, how the content is built, frequently asked questions and how to get in touch.', descAr: 'عن CYBER SECURITY MHK: الرسالة والقيم، وكيف نبني المحتوى، والأسئلة الشائعة، وطريقة التواصل معنا.' },
  terms: { title: 'terms.title', sub: 'terms.sub', h1: 'terms-title', topic: true, legal: true, kicker: 'footer.legal', desc: 'Terms of use for CYBER SECURITY MHK: educational purpose, ethical and legal use of what you learn, accounts and progress, certificates, content ownership, external links and changes.', descAr: 'شروط استخدام CYBER SECURITY MHK: الغرض التعليمي، والاستخدام الأخلاقي والقانوني لما تتعلّمه، والحسابات والتقدّم، والشهادات، وملكية المحتوى، والروابط الخارجية، والتعديلات.' },
  secpolicy: { title: 'sp.title', sub: 'sp.sub', h1: 'sp-title', topic: true, legal: true, kicker: 'footer.legal', desc: 'How to report a security vulnerability in CYBER SECURITY MHK privately: scope, what to include, what happens next, safe harbour for good-faith research and public disclosure.', descAr: 'كيف تُبلغ بشكل خاص عن ثغرة أمنية في CYBER SECURITY MHK: النطاق، وما يجب أن يتضمّنه البلاغ، وما يحدث بعده، والحماية للبحث بحسن نية، والإفصاح العلني.' },
  notfound: { notFound: true, noindex: true, runtimeLang: true, desc: 'Page not found.', descAr: 'الصفحة غير موجودة.' },
  offline: { notFound: true, noindex: true, desc: 'You are offline. Pages you have already opened still work without a connection.', descAr: 'أنت غير متصل بالإنترنت. الصفحات التي فتحتها سابقاً تعمل بدون اتصال.' }
};

/* ---------- shared fragments ---------- */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self'";

/* ---------- public address: canonical links, share cards, sitemap ---------- */
const SITE_URL = 'https://mhk-cyber1.github.io/cyber-security-mhk/';
/* Search engine ownership checks, on the home page at SITE_URL only (that is the page they read).
   Google Search Console: property "URL prefix" = SITE_URL, method "HTML tag", owner cybersecurity.mhk@gmail.com.
   The code is public by design (anyone can read it in the page); removing it makes Google drop the ownership.
   Bing Webmaster Tools imports the site from Search Console, so it needs no tag of its own. */
const INDEXNOW = require('./indexnow');   // key for the change notices sent after each publish (see tools/indexnow.js)
const SITE_VERIFY = {
  'google-site-verification': 'TRLa6GjsII8v7VspKuUT5VCxEshnefD6-94wB4jA_g8'
};
for (const [name, code] of Object.entries(SITE_VERIFY)) {
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(code)) throw new Error(`SITE_VERIFY["${name}"]: paste only the content="…" value, not the whole <meta> tag`);
}
// The icon font's exact address (with its ?v= version), so the page can ask for it early (icons show sooner)
const ICON_FONT = (fs.readFileSync(path.join(ROOT, 'assets/icon-font/icons.css'), 'utf8').match(/url\("(icons\.woff2\?v=[0-9a-f]+)"\)/) || [])[1];
if (!ICON_FONT) throw new Error('assets/icon-font/icons.css: font address not found. Run: python tools/subset-icons.py');
/* Text fonts the first screen of every page needs, by language. Preloaded so the browser fetches them
   together with the CSS and the first paint already uses them. Found late, they arrived after the first
   paint and replaced the fallback font: on Linux (DejaVu Sans, much wider for Arabic) the Arabic CTF
   page then jumped by 0.4 while loading. Every page of the language uses each of these files. */
const TEXT_FONTS = {
  en: ['inter-latin-4', 'orbitron-latin-7', 'jetbrains-mono-latin-6'],
  ar: ['cairo-arabic-0', 'cairo-latin-2', 'orbitron-latin-7', 'jetbrains-mono-latin-6']
};
for (const f of new Set(Object.values(TEXT_FONTS).flat())) {
  if (!fs.existsSync(path.join(ROOT, 'assets/vendor/fonts', f + '.woff2'))) throw new Error(`assets/vendor/fonts/${f}.woff2 not found (TEXT_FONTS)`);
}
const APP_NAME = 'CYBER SECURITY MHK';
const APP_SHORT = 'CYBER MHK';                   // label under the icon on a phone's home screen
const SHARE_IMAGE = 'assets/og-image.png';       // 1200 x 630
const SHARE_ALT = {
  en: 'CYBER SECURITY MHK — Secure the Digital World. A free bilingual cybersecurity academy.',
  ar: 'CYBER SECURITY MHK — أمّن العالم الرقمي. منصة مجانية لتعلّم الأمن السيبراني بالعربي والإنجليزي.'
};
/* The person who writes and answers for the content (about page, bylines, footer, structured data). */
const AUTHOR = { en: 'Mohammed Hamed', ar: 'محمد حامد' };
const AUTHOR_MONOGRAM = 'MH';
/* Public contact channels, shown on about.html#contact. Empty values are left out.
   On static hosting there is no form (nothing could receive it); server/server.js turns the form on. */
const REPO_URL = 'https://github.com/mhk-cyber1/cyber-security-mhk';
const CONTACT = {
  issues: REPO_URL + '/issues/new',                         // public questions and suggestions
  securityReport: REPO_URL + '/security/advisories/new',    // private vulnerability report (GitHub)
  email: 'cybersecurity.mhk@gmail.com',                     // the site's own mailbox (public): Email card, footer link, policy fallback
  telegram: 'i5pxf',                                        // Telegram username without @: adds a Telegram card and footer link
  whatsapp: '9647825395953'                                 // WhatsApp number, international digits only (Iraq 07xx → 9647xx)
};
if (CONTACT.email && !/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(CONTACT.email)) throw new Error(`CONTACT.email "${CONTACT.email}" is not an email address`);
if (CONTACT.telegram && !/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(CONTACT.telegram)) throw new Error(`CONTACT.telegram "${CONTACT.telegram}" is not a Telegram username (5-32 letters, digits or _, no @)`);
if (CONTACT.whatsapp && !/^[1-9]\d{7,14}$/.test(CONTACT.whatsapp)) throw new Error(`CONTACT.whatsapp "${CONTACT.whatsapp}" must be the full international number, digits only (no +, no leading 0)`);
const TELEGRAM_URL = CONTACT.telegram && `https://t.me/${CONTACT.telegram}`;
const WHATSAPP_URL = CONTACT.whatsapp && `https://wa.me/${CONTACT.whatsapp}`;
// +964 782 539 5953: country code, then groups of 3, 3 and 4 (other lengths are shown as one block)
const WHATSAPP_SHOWN = CONTACT.whatsapp && '+' + CONTACT.whatsapp.replace(/^(964)(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4');

/* "Where this topic fits": the exam domains and framework items each topic page covers.
   Checked against the official lists in December 2026: CompTIA Security+ V8 (SY0-801, launched
   2026-11-17), OWASP Top 10:2025, MITRE ATT&CK techniques and the NIST Cybersecurity Framework 2.0. */
const FRAMEWORKS = {
  secplus: {
    name: 'CompTIA Security+ SY0-801', url: 'https://www.comptia.org/en-us/certifications/security/v8/',
    items: {
      concepts: { en: 'General Security Concepts', ar: 'مفاهيم الأمن العامة' },
      threats: { en: 'Threats, Vulnerabilities, and Attacks', ar: 'التهديدات والثغرات والهجمات' },
      architecture: { en: 'Security Architecture', ar: 'معمارية الأمن' },
      operations: { en: 'Security Operations', ar: 'العمليات الأمنية' },
      program: { en: 'Security Program Management and Oversight', ar: 'إدارة برنامج الأمن والإشراف عليه' }
    }
  },
  owasp: {
    name: 'OWASP Top 10:2025', url: 'https://top10.owasp.org/2025/',
    link: code => `https://top10.owasp.org/2025/${OWASP_PATHS[code]}/`,
    items: {
      A03: { en: 'Software Supply Chain Failures', ar: 'إخفاقات سلسلة توريد البرمجيات' },
      A04: { en: 'Cryptographic Failures', ar: 'إخفاقات التشفير' },
      A05: { en: 'Injection', ar: 'الحقن' },
      A07: { en: 'Authentication Failures', ar: 'إخفاقات المصادقة' },
      A09: { en: 'Security Logging and Alerting Failures', ar: 'إخفاقات التسجيل والتنبيه الأمني' }
    }
  },
  attack: {
    name: 'MITRE ATT&CK', url: 'https://attack.mitre.org/',
    link: code => `https://attack.mitre.org/techniques/${code.replace('.', '/')}/`,
    items: {
      T1036: { en: 'Masquerading', ar: 'التنكّر' },
      T1040: { en: 'Network Sniffing', ar: 'التنصت على الشبكة' },
      T1046: { en: 'Network Service Discovery', ar: 'اكتشاف خدمات الشبكة' },
      T1078: { en: 'Valid Accounts', ar: 'الحسابات الصالحة' },
      T1110: { en: 'Brute Force', ar: 'هجوم التخمين' },
      T1140: { en: 'Deobfuscate/Decode Files or Information', ar: 'فك ترميز الملفات أو المعلومات' },
      T1190: { en: 'Exploit Public-Facing Application', ar: 'استغلال تطبيق مكشوف على الإنترنت' },
      'T1195.002': { en: 'Compromise Software Supply Chain', ar: 'اختراق سلسلة توريد البرمجيات' },
      T1498: { en: 'Network Denial of Service', ar: 'حجب الخدمة عبر الشبكة' },
      'T1557.002': { en: 'ARP Cache Poisoning', ar: 'تسميم ذاكرة ARP' },
      T1566: { en: 'Phishing', ar: 'التصيّد الاحتيالي' },
      T1593: { en: 'Search Open Websites/Domains', ar: 'البحث في المواقع والنطاقات العامة' },
      T1595: { en: 'Active Scanning', ar: 'المسح النشط' }
    }
  },
  csf: {
    name: 'NIST CSF 2.0', url: 'https://www.nist.gov/cyberframework',
    items: {
      govern: { en: 'Govern', ar: 'الحوكمة' },
      identify: { en: 'Identify', ar: 'التعرّف' },
      protect: { en: 'Protect', ar: 'الحماية' },
      detect: { en: 'Detect', ar: 'الكشف' },
      respond: { en: 'Respond', ar: 'الاستجابة' },
      recover: { en: 'Recover', ar: 'التعافي' }
    }
  }
};
const OWASP_PATHS = {
  A03: 'A03_2025-Software_Supply_Chain_Failures', A04: 'A04_2025-Cryptographic_Failures', A05: 'A05_2025-Injection',
  A07: 'A07_2025-Authentication_Failures', A09: 'A09_2025-Security_Logging_and_Alerting_Failures'
};
const TOPIC_MAP = {
  'fundamentals.html': {
    secplus: ['concepts', 'threats', 'program'], attack: ['T1566', 'T1190'],
    csf: ['govern', 'identify', 'protect', 'detect', 'respond', 'recover']
  },
  'ethical-hacking.html': { secplus: ['threats', 'program'], owasp: ['A05'], attack: ['T1593', 'T1595', 'T1190'], csf: ['identify'] },
  'security-lab.html': { secplus: ['concepts', 'operations', 'program'], owasp: ['A04', 'A07'], attack: ['T1110', 'T1566'], csf: ['protect'] },
  'tools.html': { secplus: ['operations', 'threats'], owasp: ['A03'], attack: ['T1046', 'T1040', 'T1195.002'], csf: ['identify', 'detect'] },
  'network-lab.html': { secplus: ['architecture', 'threats'], attack: ['T1557.002', 'T1498', 'T1040'], csf: ['protect', 'detect'] },
  'soc.html': { secplus: ['operations', 'threats'], owasp: ['A09'], attack: ['T1110', 'T1566', 'T1078'], csf: ['detect', 'respond', 'recover'] },
  'ctf.html': { secplus: ['concepts', 'threats'], attack: ['T1140', 'T1036'] }
};

/* English pages live in the root, Arabic pages in ar/ (same file names). */
const LANGS = ['en', 'ar'];
const PREFIX = { en: '', ar: 'ar/' };
const LOCALE = { en: 'en_US', ar: 'ar_AR' };
const pageUrl = (id, lang = LANG) => SITE_URL + PREFIX[lang] + (PAGES[id].file === 'index.html' ? '' : PAGES[id].file);
const indexed = id => !PAGE_META[id].noindex;
/* Share image: every indexed page has its own, per language (made by tools/share-images.js from the
   page's title and description); the home page and the hidden pages use the site's brand image. */
const { imageFile: shareImageFile } = require('./share-cards');
const shareImage = id => (indexed(id) && !PAGE_META[id].home ? shareImageFile(PREFIX[LANG] + PAGES[id].file) : SHARE_IMAGE);
const bothLangs = id => !PAGE_META[id].runtimeLang;            // 404.html exists once, in the root
/* Link from this page to the same page in the other language (relative, so it works on any host). */
const altHref = id => (LANG === 'ar' ? '../' : 'ar/') + PAGES[id].file;

/* Structured data for search engines (schema.org JSON-LD): who publishes the site and who writes it.
   A data block, not a script: the CSP does not apply to it. */
const ORG_ID = SITE_URL + '#organization';
const PERSON_ID = SITE_URL + 'about.html#founder';
function structuredData(id, updated) {
  const m = PAGE_META[id];
  const url = pageUrl(id);
  const desc = LANG === 'ar' ? m.descAr : m.desc;
  let main = null;
  const by = { author: { '@id': PERSON_ID }, publisher: { '@id': ORG_ID } };
  if (m.home) main = { '@type': 'WebSite', '@id': url + '#website', name: APP_NAME, url, inLanguage: LANG, description: desc, publisher: { '@id': ORG_ID } };
  else if (m.aboutPage) main = { '@type': 'AboutPage', url, name: tr(m.title), inLanguage: LANG, description: desc, about: { '@id': ORG_ID } };
  else if (m.legal) main = { '@type': 'WebPage', url, name: tr(m.title), inLanguage: LANG, description: desc, dateModified: updated, ...by };
  else if (m.topic) main = { '@type': 'Article', headline: tr(m.title), description: desc, inLanguage: LANG, url, mainEntityOfPage: url, image: SITE_URL + shareImage(id), dateModified: updated, ...by };
  if (!main) return '';
  if ((m.topic || m.legal) && !updated) throw new Error(`${PAGES[id].file}: no "Updated" date in its topic-meta`);
  const org = { '@type': 'Organization', '@id': ORG_ID, name: APP_NAME, url: SITE_URL, logo: SITE_URL + 'assets/icons/icon-512.png', founder: { '@id': PERSON_ID } };
  if (CONTACT.email) org.email = CONTACT.email;                 // the site's own public mailbox
  const person = { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR[LANG], alternateName: AUTHOR[OTHER()], url: SITE_URL + PREFIX[LANG] + 'about.html#founder' };
  if (TELEGRAM_URL) person.sameAs = [TELEGRAM_URL];   // the founder's public profile (WhatsApp is a phone number, not a profile)
  const data = { '@context': 'https://schema.org', '@graph': [main, org, person] };
  return `  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`;
}

function head(id, updated) {
  const p = PAGES[id];
  const m = PAGE_META[id];
  const title = m.home ? tr('meta.title') : `${tr(p.key)} — CYBER SECURITY MHK`;
  const scripts = [
    'assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js',
    m.academy && 'assets/academy-data.js',
    'script.js', 'assets/labs.js',
    m.topic && 'assets/topic.js',
    'assets/server-sync.js'
  ].filter(Boolean);
  const langAttrs = m.runtimeLang
    ? ` data-lang-mode="runtime" data-root="${new URL(SITE_URL).pathname}"`
    : ` data-alt="${altHref(id)}"${LANG === 'ar' ? ' data-root="../"' : ''}`;
  const alternates = indexed(id) && bothLangs(id)
    ? LANGS.map(l => `  <link rel="alternate" hreflang="${l}" href="${pageUrl(id, l)}">`).join('\n')
      + `\n  <link rel="alternate" hreflang="x-default" href="${pageUrl(id, 'en')}">\n`
    : '';
  const desc = LANG === 'ar' ? m.descAr : m.desc;
  return `<!DOCTYPE html>
<html lang="${LANG}" dir="${LANG === 'ar' ? 'rtl' : 'ltr'}" data-page="${id}" data-title-key="${m.home ? 'meta.title' : p.key}"${langAttrs}>
<head>
  <meta charset="UTF-8">
  <!-- Security: only files that ship with the site may run or load (no inline scripts, no third-party hosts) -->
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <!-- Privacy: never tell other sites which page a visitor came from -->
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(desc)}">
  <meta name="author" content="${esc(AUTHOR[LANG])}">
  <meta name="theme-color" content="#06080b">
  <meta name="color-scheme" content="dark light">
${m.home && LANG === 'en' ? Object.entries(SITE_VERIFY).map(([name, code]) => `  <meta name="${name}" content="${code}">\n`).join('') : ''}${indexed(id) ? `  <link rel="canonical" href="${pageUrl(id)}">` : '  <meta name="robots" content="noindex">'}
${alternates}
  <!-- Share card (WhatsApp, Telegram, X, Facebook, LinkedIn …) -->
  <meta property="og:site_name" content="${APP_NAME}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
${indexed(id) ? `  <meta property="og:url" content="${pageUrl(id)}">\n` : ''}  <meta property="og:image" content="${SITE_URL}${shareImage(id)}">
  <meta property="og:image:type" content="${shareImage(id).endsWith('.jpg') ? 'image/jpeg' : 'image/png'}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(shareImage(id) === SHARE_IMAGE ? SHARE_ALT[LANG] : title)}">
  <meta property="og:locale" content="${LOCALE[LANG]}">
  <meta property="og:locale:alternate" content="${LOCALE[OTHER()]}">
  <meta name="twitter:card" content="summary_large_image">
  <title>${esc(title)}</title>

  <!-- Icons + installable app (manifest.webmanifest and sw.js are written by this script) -->
  <link rel="icon" href="assets/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="manifest.webmanifest">
  <meta name="apple-mobile-web-app-title" content="${APP_SHORT}">
${structuredData(id, updated)}
  <!-- Applies the saved theme and language before the first paint (no flash) -->
  <script src="assets/theme-init.js"></script>

  <!-- Fonts + icons (self-hosted: the site makes no external requests) -->
  <link rel="stylesheet" href="assets/vendor/fonts/fonts.css">
  <link rel="stylesheet" href="assets/icon-font/icons.css">
  <link rel="preload" href="assets/icon-font/${ICON_FONT}" as="font" type="font/woff2" crossorigin>
${TEXT_FONTS[LANG].map(f => `  <link rel="preload" href="assets/vendor/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}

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
        <span data-i18n="loader.skip">${esc(tr('loader.skip'))}</span>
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

function langSwitch(current) {
  const inner = `<i class="bi bi-translate" aria-hidden="true"></i><span id="lang-label" lang="${OTHER()}">${esc(tr('ui.langLabel'))}</span>`;
  if (PAGE_META[current].runtimeLang) {
    return `<button type="button" class="icon-btn lang-btn" id="lang-btn" data-i18n-aria="ui.langToggle" aria-label="${esc(tr('ui.langToggle'))}">${inner}</button>`;
  }
  return `<a href="${altHref(current)}" class="icon-btn lang-btn" id="lang-btn" hreflang="${OTHER()}" data-i18n-aria="ui.langToggle" aria-label="${esc(tr('ui.langToggle'))}">${inner}</a>`;
}

function header(current) {
  const link = (pid, extraKey) => {
    const p = PAGES[pid];
    const on = pid === current;
    return `<li><a href="${p.file}" class="nav-link${on ? ' is-active' : ''}"${on ? ' aria-current="page"' : ''} data-i18n="${extraKey || p.key}">${esc(tr(extraKey || p.key))}</a></li>`;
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

      <nav class="main-nav" id="main-nav" data-i18n-aria="nav.label" aria-label="${esc(tr('nav.label'))}">
        <div class="drawer-head">
          <span class="brand-text small"><span class="brand-name">CYBER SECURITY</span><span class="brand-accent">MHK</span></span>
          <button type="button" class="icon-btn" id="nav-close" data-i18n-aria="ui.close" aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
        </div>
        <ul class="nav-list">
          ${link('home')}
          ${groups}
          ${link('about')}
          <li><a href="about.html#contact" class="nav-link" data-i18n="nav.contact">${esc(tr('nav.contact'))}</a></li>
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
        ${langSwitch(current)}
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
    `<li><a href="index.html" data-i18n="nav.home">${esc(tr('nav.home'))}</a></li>`,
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
            <span class="section-kicker">${i18n(g ? g.key : m.kicker || 'nav.about')}</span>
            <h1 class="section-title page-title" id="${m.h1}" data-i18n="${m.title}">${esc(tr(m.title))}</h1>
            <p class="section-sub" data-i18n="${m.sub}">${esc(tr(m.sub))}</p>
          </div>
        </div>
      </div>
    </header>
`;
}

/* Footer: icon links to the founder's direct channels and the project on GitHub (from CONTACT). */
function footerSocial() {
  // web links open in a new tab; a mailto: link opens the mail app, so it needs no target
  const link = (href, icon, key, label) => `
            <a href="${href}" class="footer-social-link"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener noreferrer"'}${key ? ` data-i18n-aria="${key}"` : ''} aria-label="${esc(key ? tr(key) : label)}"><i class="bi ${icon}" aria-hidden="true"></i></a>`;
  const links = [
    TELEGRAM_URL && link(TELEGRAM_URL, 'bi-telegram', 'ch.tgT'),
    WHATSAPP_URL && link(WHATSAPP_URL, 'bi-whatsapp', 'ch.waT'),
    CONTACT.email && link('mailto:' + CONTACT.email, 'bi-envelope', 'ch.mailT'),
    link(REPO_URL, 'bi-github', '', 'GitHub')
  ].filter(Boolean).join('');
  return `
          <div class="footer-social">${links}
          </div>`;
}

function footer() {
  const a = (pid, key) => `<li><a href="${PAGES[pid].file}" data-i18n="${key || PAGES[pid].key}">${esc(tr(key || PAGES[pid].key))}</a></li>`;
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
          <p class="footer-desc" data-i18n="footer.desc">${esc(tr('footer.desc'))}</p>${footerSocial()}
        </div>
        <nav class="footer-col" aria-labelledby="f-learn">
          <h2 id="f-learn" data-i18n="nav.learn">${esc(tr('nav.learn'))}</h2>
          <ul>
            ${GROUPS[0].pages.map(pid => a(pid)).join('\n            ')}
          </ul>
        </nav>
        <nav class="footer-col" aria-labelledby="f-practice">
          <h2 id="f-practice" data-i18n="nav.practice">${esc(tr('nav.practice'))}</h2>
          <ul>
            ${[...GROUPS[1].pages, ...GROUPS[2].pages].map(pid => a(pid)).join('\n            ')}
          </ul>
        </nav>
        <nav class="footer-col" aria-labelledby="f-platform">
          <h2 id="f-platform" data-i18n="footer.platform">${esc(tr('footer.platform'))}</h2>
          <ul>
            ${a('home')}
            ${a('about')}
            <li><a href="about.html#contact" data-i18n="nav.contact">${esc(tr('nav.contact'))}</a></li>
            <li><a href="soc.html#terminal" data-i18n="footer.terminal">${esc(tr('footer.terminal'))}</a></li>
            <li><button type="button" class="link-btn" data-open-backup data-i18n="bk.link">${esc(tr('bk.link'))}</button></li>
          </ul>
        </nav>
        <nav class="footer-col" aria-labelledby="f-res">
          <h2 id="f-res" data-i18n="footer.resources">${esc(tr('footer.resources'))}</h2>
          <ul>
            ${ext('https://owasp.org/', 'OWASP')}
            ${ext('https://www.nist.gov/cyberframework', 'NIST CSF')}
            ${ext('https://attack.mitre.org/', 'MITRE ATT&amp;CK')}
            ${ext('https://www.cisa.gov/', 'CISA')}
          </ul>
        </nav>
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">© <span id="year">2026</span> CYBER SECURITY MHK · <span data-i18n="footer.by">${esc(tr('footer.by'))}</span> <a href="about.html#founder" class="footer-author" data-i18n="author.name">${esc(tr('author.name'))}</a>. <span data-i18n="footer.rights">${esc(tr('footer.rights'))}</span></p>
        <nav class="footer-legal" data-i18n-aria="footer.legal" aria-label="${esc(tr('footer.legal'))}">
          <a href="${PAGES.terms.file}" data-i18n="nav.terms">${esc(tr('nav.terms'))}</a>
          <a href="${PAGES.secpolicy.file}" data-i18n="nav.secpolicy">${esc(tr('nav.secpolicy'))}</a>
          <button type="button" class="link-btn" data-open-privacy data-i18n="privacy.link">${esc(tr('privacy.link'))}</button>
        </nav>
        <p data-i18n="footer.note">${esc(tr('footer.note'))}</p>
        <p class="footer-privacy"><i class="bi bi-shield-lock" aria-hidden="true"></i> <span data-i18n="footer.privacy">${esc(tr('footer.privacy'))}</span></p>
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

/* ---------- about.html#contact: the real ways to reach the author (from CONTACT) ---------- */
function contactChannels() {
  const out = (href, label) => `<a href="${href}" class="btn btn-sm channel-btn" target="_blank" rel="noopener noreferrer">${label}<i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a>`;
  const card = (tone, icon, badge, title, text, action) => `
            <article class="card channel-card tone-${tone}">
              <div class="channel-head">
                <span class="card-icon"><i class="bi ${icon}" aria-hidden="true"></i></span>
                <span class="channel-badge is-${badge}"><i class="bi ${badge === 'private' ? 'bi-lock' : 'bi-globe'}" aria-hidden="true"></i>${i18n('ch.' + badge)}</span>
              </div>
              ${i18n(title, 'h3', 'class="card-title"')}
              ${i18n(text, 'p', 'class="card-text"')}
              ${action}
            </article>`;
  const cards = [
    // direct channels first: they are what most visitors look for
    TELEGRAM_URL && card('blue', 'bi-telegram', 'private', 'ch.tgT', 'ch.tg', out(TELEGRAM_URL, `<span dir="ltr">@${esc(CONTACT.telegram)}</span>`)),
    WHATSAPP_URL && card('green', 'bi-whatsapp', 'private', 'ch.waT', 'ch.wa', out(WHATSAPP_URL, `<span dir="ltr">${esc(WHATSAPP_SHOWN)}</span>`)),
    CONTACT.email && card('amber', 'bi-envelope', 'private', 'ch.mailT', 'ch.mail', `<a href="mailto:${esc(CONTACT.email)}" class="btn btn-sm channel-btn"><span dir="ltr">${esc(CONTACT.email)}</span></a>`),
    card('blue', 'bi-github', 'public', 'ch.ghT', 'ch.gh', out(CONTACT.issues, i18n('ch.ghBtn'))),
    card('green', 'bi-bug', 'private', 'ch.secT', 'ch.sec', `<a href="${PAGES.secpolicy.file}" class="btn btn-sm channel-btn">${i18n('ch.secBtn')}<i class="bi bi-arrow-right" aria-hidden="true"></i></a>`)
  ].filter(Boolean);
  return cards.join('');
}

/* Topic and policy pages: a byline under Level / reading time / Updated, linking to the founder section. */
function addByline(html, file) {
  const updated = /(<div><span class="topic-meta-label" data-i18n="topic\.updated">[^<]*<\/span><strong dir="ltr">[^<]+<\/strong><\/div>)/;
  if (!updated.test(html)) throw new Error(`${file}: topic-meta has no "Updated" cell`);
  return html.replace(updated, `$1
            <div class="topic-meta-author"><span class="author-avatar" aria-hidden="true">${AUTHOR_MONOGRAM}</span><span class="topic-meta-label" data-i18n="author.label">${esc(tr('author.label'))}</span><a href="about.html#founder" data-i18n="author.name">${esc(tr('author.name'))}</a></div>`);
}

/* Topic pages: a "Where this topic fits" box after the learning goals (from TOPIC_MAP). */
function addFrameworks(html, file) {
  const map = TOPIC_MAP[file];
  if (!map) return html;
  const ext = (href, inner, cls = '') => `<a href="${href}"${cls ? ` class="${cls}"` : ''} target="_blank" rel="noopener noreferrer">${inner}</a>`;
  const rows = ['secplus', 'owasp', 'attack', 'csf'].filter(k => map[k]).map(k => {
    const fw = FRAMEWORKS[k];
    const chips = map[k].map(code => {
      const item = fw.items[code];
      if (!item) throw new Error(`${file}: unknown ${k} item ${code}`);
      const label = esc(item[LANG]);
      return fw.link
        ? ext(fw.link(code), `<b dir="ltr">${code}</b> ${label}`, 't-chip')
        : `<span class="t-chip">${label}</span>`;
    }).join('');
    return `
                <div class="t-map-row"><dt>${ext(fw.url, esc(fw.name))}</dt><dd>${chips}</dd></div>`;
  }).join('');
  const box = `
            <div class="t-map">
              <h2><i class="bi bi-diagram-3" aria-hidden="true"></i> ${i18n('map.title')}</h2>
              ${i18n('map.sub', 'p', 'class="t-map-sub"')}
              <dl class="t-map-list">${rows}
              </dl>
            </div>`;
  const goals = /<div class="t-goals">[\s\S]*?<\/div>/;
  const m = html.match(goals);
  if (!m || /<div/.test(m[0].slice(5))) throw new Error(`${file}: no simple t-goals box to put the framework map after`);
  return html.replace(goals, `$&${box}`);
}

/* ctf.html: the challenge table, built from the CTF list in assets/labs-data.js */
const CTF = sandbox.window.MHK_LABS_DATA.CTF;
const sectionNumber = (file, id) => {
  const m = fs.readFileSync(path.join(SRC, file), 'utf8').match(new RegExp(`id="${LANG}-${id}"><span class="t-num">(\\d+)<`));
  if (!m) throw new Error(`CTF "learn" link points to a missing section: ${file}#${id}`);
  return m[1];
};
function ctfTable() {
  const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const rows = CTF.map(c => {
    const [file, id] = c.learn.split('#');
    const here = file === 'ctf.html';
    const page = Object.values(PAGES).find(p => p.file === file);
    if (!page) throw new Error(`CTF "learn" link points to an unknown page: ${c.learn}`);
    const num = sectionNumber(file, id);
    const label = here ? `${tr('ctfp.section')} ${num}` : `${tr(page.key)} · ${num}`;
    return `
                    <tr><td><strong>${esc(c.title[LANG])}</strong></td><td><span class="lv-tag lv-${c.level}">${esc(tr('ctf.lv' + c.level))}</span></td><td dir="ltr">${c.points}</td><td>${esc(c.skill[LANG])}</td><td><a class="text-link" href="${here ? '' : file}#${LANG}-${id}">${esc(label)}</a></td><td><button type="button" class="btn btn-ghost btn-sm" data-ctf-open="${c.id}">${esc(tr('ctfp.open'))}</button></td></tr>`;
  }).join('');
  const total = CTF.reduce((sum, c) => sum + c.points, 0);
  return `<div class="t-table-wrap">
                <table class="t-table">
                  <thead><tr><th scope="col">${esc(tr('ctfp.thChallenge'))}</th><th scope="col">${esc(tr('ctfp.thLevel'))}</th><th scope="col">${esc(tr('ctfp.thPoints'))}</th><th scope="col">${esc(tr('ctfp.thSkill'))}</th><th scope="col">${esc(tr('ctfp.thLearn'))}</th><th scope="col"><span class="sr-only">${esc(tr('ctfp.open'))}</span></th></tr></thead>
                  <tbody>${rows}
                  </tbody>
                </table>
              </div>
              <p class="t-caption">${esc(fill(tr('ctfp.tableCaption'), { n: CTF.length, p: total.toLocaleString('en-US') }))}</p>`;
}

/* ---------- language helpers for the finished HTML ---------- */

/* Topic pages hold one article block per language; each built page keeps only its own. */
function keepLanguage(html, lang, file) {
  const open = /<div class="lang-block" data-lang="(en|ar)"[^>]*>/g;
  let out = '', last = 0, m;
  while ((m = open.exec(html))) {
    if (m[1] === lang) continue;
    // find the matching </div>
    const tag = /<div\b[^>]*>|<\/div>/g;
    tag.lastIndex = m.index + m[0].length;
    let depth = 1, t;
    while (depth && (t = tag.exec(html))) depth += t[0] === '</div>' ? -1 : 1;
    if (depth) throw new Error(`${file}: unclosed lang-block`);
    out += html.slice(last, m.index).replace(/[ \t]*$/, '');
    last = tag.lastIndex;
    open.lastIndex = last;
  }
  return out + html.slice(last);
}

/* Puts the dictionary text into every tagged element, exactly as script.js would at runtime,
   so the HTML that search engines read is already in the page's language. */
function localize(html, file) {
  const attr = (tagText, name, value) => {
    const re = new RegExp(`(\\s${name}=")[^"]*(")`);
    // function replacers: a "$" inside a translated string must never be read as a replacement pattern
    return re.test(tagText)
      ? tagText.replace(re, (all, a, z) => a + esc(value) + z)
      : tagText.replace(/\s*(\/?)>$/, (all, slash) => ` ${name}="${esc(value)}"${slash}>`);
  };
  // attributes: aria-label, placeholder, title
  html = html.replace(/<[a-z][a-z0-9-]*\s[^<>]*data-i18n-(?:aria|placeholder|title)="[^"]*"[^<>]*>/gi, tagText => {
    let out = tagText;
    const get = kind => (out.match(new RegExp(`data-i18n-${kind}="([^"]+)"`)) || [])[1];
    if (get('aria')) out = attr(out, 'aria-label', tr(get('aria')));
    if (get('placeholder')) out = attr(out, 'placeholder', tr(get('placeholder')));
    if (get('title')) out = attr(out, 'title', tr(get('title')));
    return out;
  });
  // text content of data-i18n elements (always plain text: script.js sets textContent)
  let done = 0;
  html = html.replace(/(<([a-z][a-z0-9]*)\b[^<>]*\sdata-i18n="([^"]+)"[^<>]*>)([^<]*)(<\/\2>)/gi, (all, openTag, name, key, text, close) => {
    done++;
    const value = tr(key);
    const o = /\bglitch\b/.test(openTag) && /\sdata-text="/.test(openTag) ? attr(openTag, 'data-text', value) : openTag;
    return o + esc(value) + close;
  });
  const total = (html.match(/\sdata-i18n="/g) || []).length;
  if (done !== total) {
    const keys = [...html.matchAll(/<([a-z][a-z0-9]*)\b[^<>]*\sdata-i18n="([^"]+)"[^<>]*>[^<]*<(?!\/\1>)/gi)].map(x => x[2]);
    throw new Error(`${file}: ${total - done} data-i18n element(s) contain other tags: ${keys.join(', ')}`);
  }
  return html;
}

/* ar/ pages sit one folder down: point shared files one level up. Page links stay in ar/. */
const rebase = html => html.replace(/(\s(?:src|href)=")((?:assets\/|style\.css|script\.js|manifest\.webmanifest)[^"]*")/g, '$1../$2');

// 404.html is shown for every missing address, deep ones too (ar/old/page.html), so its files and links
// use the site's absolute path (/cyber-security-mhk/…). The Node server swaps that for "/" when it serves it.
const BASE_PATH = new URL(SITE_URL).pathname;
const absolutize = html => html.replace(/(\s(?:src|href)=")(?![a-z][a-z0-9+.-]*:|\/|#)/gi, '$1' + BASE_PATH);

/* ---------- icons ----------
   Pages load a small copy of Bootstrap Icons with only the icons the site uses (assets/icon-font,
   made by tools/subset-icons.py from the full set in assets/vendor/bootstrap-icons). Stop the build
   if a page or script uses an icon that is not in that copy, or it would show as an empty box. */
function checkIcons() {
  const names = file => new Set([...fs.readFileSync(path.join(ROOT, file), 'utf8').matchAll(/\.(bi-[a-z0-9-]+)::before/g)].map(m => m[1]));
  const have = names('assets/icon-font/icons.css');
  const all = names('assets/vendor/bootstrap-icons/bootstrap-icons.min.css');
  const files = ['script.js', 'tools/build.js',
    ...fs.readdirSync(path.join(ROOT, 'assets')).filter(f => f.endsWith('.js')).map(f => 'assets/' + f),
    ...fs.readdirSync(SRC).filter(f => f.endsWith('.html')).map(f => 'src/pages/' + f)];
  const missing = new Set();
  for (const file of files) {
    for (const [name] of fs.readFileSync(path.join(ROOT, file), 'utf8').matchAll(/\bbi-[a-z0-9]+(?:-[a-z0-9]+)*/g)) {
      if (all.has(name) && !have.has(name)) missing.add(name);
    }
  }
  if (missing.size) throw new Error(`Icons not in assets/icon-font yet: ${[...missing].join(', ')}. Run: python tools/subset-icons.py`);
}

/* ---------- build ---------- */
function build() {
  const written = [];
  for (const lang of LANGS) {
  LANG = lang;
  if (!CHECK) fs.mkdirSync(path.join(ROOT, PREFIX[lang] || '.'), { recursive: true });
  for (const id of Object.keys(PAGES)) {
    const p = PAGES[id];
    const m = PAGE_META[id];
    if (lang !== 'en' && !bothLangs(id)) continue;
    const out = PREFIX[lang] + p.file;
    const srcName = id === 'home' ? 'index.html' : p.file;
    let content = fs.readFileSync(path.join(SRC, srcName), 'utf8');
    if (content.includes('@@EMAIL@@') && !CONTACT.email) throw new Error(`${srcName} uses @@EMAIL@@ but CONTACT.email is empty`);
    content = content.replace('<!-- @hub -->', hub()).replace('<!-- @contact -->', contactChannels())
      .replaceAll('@@REPORT_URL@@', CONTACT.securityReport).replaceAll('@@ISSUES_URL@@', CONTACT.issues)
      .replaceAll('@@EMAIL@@', CONTACT.email)
      .replaceAll('<!-- @ctf-table -->', () => ctfTable());
    content = keepLanguage(content, lang, srcName).trimEnd();
    if (m.topic) content = addFrameworks(addByline(content, srcName), srcName);
    const updated = (content.match(/data-i18n="topic\.updated">[^<]*<\/span><strong dir="ltr">([^<]+)</) || [])[1];

    const html = `${head(id, updated)}

<body${m.home ? ' class="is-loading"' : ''}>
  <a href="#main" class="skip-link" data-i18n="ui.skip">${esc(tr('ui.skip'))}</a>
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
    let final = localize(html, out);
    if (lang === 'ar') final = rebase(final);
    if (m.runtimeLang) final = absolutize(final);
    // Guard: the CSP forbids inline scripts and event-handler attributes, so never emit them.
    if (/<script(?![^>]*\b(?:src=|type="application\/ld\+json"))[^>]*>/i.test(final) || /\son[a-z]+\s*=/i.test(final.replace(/<!--[\s\S]*?-->/g, ''))) {
      throw new Error(`${out}: inline script or on* handler found — not allowed by the CSP`);
    }
    writeOut(out, final);
    written.push(out);
  }
  }
  LANG = 'en';
  if (!CHECK) console.log(`Built ${written.length} pages: ${written.join(', ')}`);
  checkIcons();
  writeDiscovery();
  writeServiceWorker();
  if (CHECK) {
    if (outdated.length) {
      console.error(`These built files do not match their sources: ${outdated.join(', ')}\nRun: node tools/build.js`);
      process.exitCode = 1;
    } else {
      console.log(`All ${written.length} pages, sitemap.xml, robots.txt, manifest.webmanifest, the IndexNow key file and sw.js are up to date.`);
    }
  }
}

/* ---------- sitemap.xml, robots.txt and the app manifest ---------- */
function writeDiscovery() {
  const ids = Object.keys(PAGES).filter(id => indexed(id) && bothLangs(id));
  const alt = id => LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(id, l)}"/>`).join('')
    + `<xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(id, 'en')}"/>`;
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by tools/build.js: every public page of CYBER SECURITY MHK, in English and Arabic -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => ids.map(id => `  <url><loc>${pageUrl(id, l)}</loc>${alt(id)}</url>`).join('\n')).join('\n')}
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
    shortcuts: ['academy', 'quizzes', 'glossary', 'ctf'].map(id => ({ name: tr(PAGES[id].key), url: PAGES[id].file }))
  };
  writeOut('sitemap.xml', sitemap);
  writeOut('robots.txt', robots);
  writeOut('manifest.webmanifest', JSON.stringify(manifest, null, 2) + '\n');
  // IndexNow key file: holds only the key; proves that the change notices sent by tools/indexnow.js come from this site
  writeOut(INDEXNOW.KEY_FILE, INDEXNOW.KEY);
  if (!CHECK) console.log(`Wrote sitemap.xml (${ids.length * LANGS.length} pages), robots.txt, manifest.webmanifest, ${INDEXNOW.KEY_FILE} (IndexNow key)`);
}

/* ---------- sw.js (offline support) from src/sw.js ---------- */
function writeServiceWorker() {
  // Fonts for the characters the pages use; the rarely needed latin-ext files are saved only once a page uses them.
  const fonts = fs.readdirSync(path.join(ROOT, 'assets/vendor/fonts')).filter(f => f.endsWith('.woff2') && !f.includes('latin-ext')).sort().map(f => 'assets/vendor/fonts/' + f);
  const shell = [
    'index.html', 'offline.html', 'ar/index.html', 'ar/offline.html', 'style.css', 'script.js',
    'assets/theme-init.js', 'assets/data.js', 'assets/labs-data.js', 'assets/pages-data.js', 'assets/academy-data.js',
    'assets/labs.js', 'assets/topic.js', 'assets/server-sync.js', 'assets/labs.css', 'assets/pages.css',
    'assets/logo.svg', 'assets/icons/icon-192.png', 'manifest.webmanifest',
    'assets/vendor/fonts/fonts.css', ...fonts,
    'assets/icon-font/icons.css', 'assets/icon-font/icons.woff2'
  ];
  const template = fs.readFileSync(path.join(ROOT, 'src', 'sw.js'), 'utf8');
  // The version changes whenever a saved file or the template changes, so browsers pick up the update.
  const urls = ['./', 'ar/', ...shell];   // the two home pages are also saved under their folder address
  const hash = require('crypto').createHash('sha256').update(template).update(urls.join());
  for (const f of shell) hash.update(f).update(fs.readFileSync(path.join(ROOT, f)));
  const version = hash.digest('hex').slice(0, 12);
  const list = '[\n' + urls.map(f => `  '${f}'`).join(',\n') + '\n]';
  const sw = template.replace("'__VERSION__'", `'${version}'`).replace('__PRECACHE__', list);
  if (sw.includes('__VERSION__') || sw.includes('__PRECACHE__')) throw new Error('sw.js: template placeholders not filled');
  writeOut('sw.js', sw);
  if (!CHECK) console.log(`Wrote sw.js (version ${version}, ${urls.length} files saved for offline use)`);
}

build();
