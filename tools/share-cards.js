/* =========================================================
   Share images: which pages get one, what each image says,
   and whether the saved images are still up to date.
   Used by tools/share-images.js (makes the images) and by
   tests/build.test.js (fails when a title or description
   changed and the images were not made again).
   ========================================================= */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.join(__dirname, '..');
const TEMPLATE = path.join(__dirname, 'share-card.html');
const RECORD = path.join(__dirname, 'share-cards.json');      // image → fingerprint of what it shows

const text = html => html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** Built pages that get their own image: every page with a page header that search engines index (not the home page). */
function sharePages() {
  const out = [];
  for (const dir of ['', 'ar/']) {
    for (const f of fs.readdirSync(path.join(ROOT, dir || '.')).filter(f => f.endsWith('.html')).sort()) {
      const html = fs.readFileSync(path.join(ROOT, dir, f), 'utf8');
      if (html.includes('<header class="page-hero">') && !html.includes('<meta name="robots" content="noindex">')) out.push(dir + f);
    }
  }
  return out;
}

/** Where a page's image is saved (both languages share assets/share/). JPEG: a quarter of the PNG size,
    and WhatsApp skips preview images much over 300 KB. */
const imageFile = page => `assets/share/${page.startsWith('ar/') ? 'ar' : 'en'}-${page.replace(/^ar\//, '').replace(/\.html$/, '')}.jpg`;
const JPEG_QUALITY = 90;

/** What the image of a built page shows: taken from the page's own header, so they always agree. */
function cardSpec(page) {
  const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
  const hero = (html.match(/<header class="page-hero">([\s\S]*?)<\/header>/) || [])[1];
  if (!hero) throw new Error(`${page}: no <header class="page-hero">`);
  const pick = (re, what) => {
    const m = hero.match(re);
    if (!m) throw new Error(`${page}: page header has no ${what}`);
    return text(m[1]);
  };
  const level = html.match(/data-i18n="topic\.level">([^<]*)<\/span><strong[^>]*>([^<]+)</);   // topic pages: "Level: Beginner"
  const kicker = hero.match(/<span class="section-kicker">([\s\S]*?)<\/span>\s*<h1/);
  return {
    lang: page.startsWith('ar/') ? 'ar' : 'en',
    icon: (hero.match(/class="page-hero-icon"[^>]*><i class="bi (bi-[a-z0-9-]+)"/) || [])[1] || 'bi-shield-lock',
    kicker: kicker ? text(kicker[1]) : '',
    title: pick(/<h1[^>]*>([\s\S]*?)<\/h1>/, '<h1>'),
    sub: pick(/<\/h1>\s*<p class="section-sub"[^>]*>([\s\S]*?)<\/p>/, 'description under the <h1>'),
    chips: level ? [`${text(level[1])}: ${text(level[2])}`] : []
  };
}

/** Fingerprint of an image: what it shows plus the template's design (line endings ignored, so Windows and Linux agree). */
const cardHash = spec => crypto.createHash('sha256').update(JSON.stringify(spec))
  .update(fs.readFileSync(TEMPLATE, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);

const readRecord = () => { try { return JSON.parse(fs.readFileSync(RECORD, 'utf8')); } catch { return {}; } };

module.exports = { ROOT, TEMPLATE, RECORD, JPEG_QUALITY, sharePages, imageFile, cardSpec, cardHash, readRecord };
