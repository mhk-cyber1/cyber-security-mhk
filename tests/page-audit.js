/* =========================================================
   Accessibility audit that runs inside a page (tests/a11y.test.js
   sends it to headless Chrome as text). It only reads the page.
   Returns a list of problems, each one a short sentence.

   What it checks (WCAG 2.2 level AA):
   - text contrast: 4.5:1, or 3:1 for large text (24px, or 18.66px bold);
     gradients count as their darkest and lightest colours;
   - <html> has lang and the matching dir;
   - one <h1>, and headings never skip a level going down (h2 → h4);
   - ids are unique; no positive tabindex;
   - nothing focusable inside aria-hidden="true";
   - every <img> has an alt attribute;
   - buttons and icon buttons are at least 24 × 24 px (2.5.8 Target Size);
   - a "skip to content" link that points at <main id="main">.
   Names of buttons, links and fields are checked separately with
   Chrome's own accessibility tree.
   ========================================================= */
'use strict';

function pageAudit() {
  const problems = [];
  const rendered = el => el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible';
  const where = el => {
    const parts = [];
    for (let n = el; n && n !== document.body && parts.length < 4; n = n.parentElement) {
      parts.unshift(n.localName + (n.id ? '#' + n.id : '') + (n.classList.length ? '.' + [...n.classList].slice(0, 2).join('.') : ''));
    }
    return parts.join(' > ');
  };
  const sample = el => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const decorative = el => !!el.closest('[aria-hidden="true"], .sr-only, [hidden]');

  /* ---------- the document ---------- */
  const html = document.documentElement;
  const lang = html.getAttribute('lang');
  if (!lang) problems.push('<html> has no lang');
  if ((lang === 'ar') !== (html.getAttribute('dir') === 'rtl')) problems.push(`<html lang="${lang}"> has dir="${html.getAttribute('dir')}"`);

  const h1 = [...document.querySelectorAll('h1')].filter(rendered);
  if (h1.length !== 1) problems.push(`${h1.length} visible <h1> elements (expected 1)`);
  let last = 0;
  // visually hidden headings (.sr-only) count: screen readers use them to move around the page
  for (const h of [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(h => rendered(h) && !h.closest('[aria-hidden="true"], [hidden]'))) {
    const level = Number(h.localName[1]);
    if (last && level > last + 1) problems.push(`heading skips a level: <h${last}> then <${h.localName}> "${sample(h)}" (${where(h)})`);
    last = level;
  }

  const ids = new Map();
  for (const el of document.querySelectorAll('[id]')) ids.set(el.id, (ids.get(el.id) || 0) + 1);
  for (const [id, n] of ids) if (n > 1) problems.push(`id "${id}" is used ${n} times`);

  for (const el of document.querySelectorAll('[tabindex]')) {
    if (Number(el.getAttribute('tabindex')) > 0) problems.push(`positive tabindex (${where(el)})`);
  }
  const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"]';
  for (const el of document.querySelectorAll(`[aria-hidden="true"] :is(${FOCUSABLE})`)) {
    if (el.matches(':disabled, [tabindex="-1"]') || el.closest('[inert]') || !rendered(el)) continue;
    problems.push(`focusable element inside aria-hidden (${where(el)})`);
  }
  for (const img of document.querySelectorAll('img:not([alt])')) problems.push(`<img> without alt (${img.getAttribute('src')})`);

  const skip = document.querySelector('a.skip-link');
  if (!skip || skip.getAttribute('href') !== '#main' || !document.querySelector('main#main')) problems.push('no skip link to <main id="main">');

  /* ---------- target size (WCAG 2.5.8): controls, not links inside a sentence ---------- */
  for (const el of document.querySelectorAll('button, [role="button"], .btn, .icon-btn, input[type="checkbox"], input[type="radio"], select')) {
    if (!rendered(el) || decorative(el) || el.closest('.sr-only')) continue;
    // a checkbox inside its label (or with label[for]) is clicked through the whole label
    const label = el.matches('input') && (el.closest('label') || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)));
    const r = (label && rendered(label) ? label : el).getBoundingClientRect();
    if (r.width < 24 || r.height < 24) problems.push(`target smaller than 24×24 px: ${Math.round(r.width)}×${Math.round(r.height)} "${sample(el) || el.getAttribute('aria-label') || ''}" (${where(el)})`);
  }

  /* ---------- text contrast ---------- */
  // computed colours come back as rgb()/rgba() or color(srgb r g b / a)
  const parse = s => {
    let m = s.match(/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/);
    if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
    m = s.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)$/);
    if (m) return { r: m[1] * 255, g: m[2] * 255, b: m[3] * 255, a: m[4] === undefined ? 1 : +m[4] };
    return null;
  };
  const over = (top, under) => ({
    r: top.r * top.a + under.r * (1 - top.a), g: top.g * top.a + under.g * (1 - top.a),
    b: top.b * top.a + under.b * (1 - top.a), a: 1
  });
  const lum = c => {
    const ch = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // The page background (canvas): <html>, else <body>, else white
  const canvas = [html, document.body].map(el => parse(getComputedStyle(el).backgroundColor)).find(c => c && c.a > 0) || { r: 255, g: 255, b: 255, a: 1 };
  // Background behind an element: its own and its ancestors' colours, laid over each other from the top.
  // A gradient may show any of its colours, so we keep the darkest and the lightest possibility.
  const backdrop = el => {
    const chain = [];
    for (let n = el; n && n !== html; n = n.parentElement) chain.unshift(n);
    let options = [{ ...canvas, a: 1 }];
    for (const n of chain) {
      const cs = getComputedStyle(n);
      const image = cs.backgroundImage;
      if (image && image !== 'none') {
        if (/url\(/.test(image)) return null;                        // a picture: cannot tell
        const stops = (image.match(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g) || []).map(parse).filter(Boolean);
        if (stops.length) options = stops.flatMap(s => options.map(o => over(s, o)));
      }
      const bg = parse(cs.backgroundColor);
      if (bg && bg.a > 0) options = options.map(o => over(bg, o));
      options.sort((p, q) => lum(p) - lum(q));
      options = [options[0], options[options.length - 1]];
    }
    return options;
  };
  const seen = new Set();
  for (const el of document.body.querySelectorAll('*')) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'svg', 'OPTION'].includes(el.nodeName) || el.closest('svg')) continue;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    if (!rendered(el) || decorative(el) || el.matches(':disabled') || el.closest('button:disabled')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(el);
    const fill = cs.webkitTextFillColor && parse(cs.webkitTextFillColor);
    let fg = fill && fill.a === 0 ? null : parse(cs.color);
    if (!fg || fg.a === 0) continue;                               // gradient text (background-clip: text)
    let opacity = 1;
    for (let n = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
    if (opacity < 0.1) continue;                                   // still fading in, or hidden on purpose
    const options = backdrop(el);
    if (!options) continue;
    const size = parseFloat(cs.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
    const need = large ? 3 : 4.5;
    const worst = Math.min(...options.map(bg => ratio(over({ ...fg, a: fg.a * opacity }, bg), bg)));
    if (worst + 0.005 < need) {
      const key = `${cs.color}|${where(el)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      problems.push(`contrast ${worst.toFixed(2)} < ${need} for "${sample(el)}" (${Math.round(size)}px ${cs.color} on ${options.map(o => `rgb(${Math.round(o.r)}, ${Math.round(o.g)}, ${Math.round(o.b)})`).join(" or ")}, ${where(el)})`);
    }
  }
  return problems;
}

module.exports = { pageAudit };
