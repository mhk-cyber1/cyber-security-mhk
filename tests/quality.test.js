/* =========================================================
   Quality gate before publishing (runs with npm test, so a
   failure stops the GitHub publish):
   - accessibility (WCAG 2.2 AA): every page, both languages,
     dark and light theme — contrast, names of buttons, links
     and fields, heading order, target size, and more
     (tests/page-audit.js);
   - speed: what each page downloads on a first visit, how
     many requests it makes, and that it does not jump while
     loading (layout shift) or paint late.
   Skipped when Chrome, Edge or Chromium is not installed.
   ========================================================= */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { startServer, openBrowser, needsChrome, builtPages, sleep } = require('./helpers');
const { pageAudit } = require('./page-audit');

/** A test with its own server and browser (as in browser.test.js). */
function browserTest(name, body, options = {}) {
  test(name, { ...needsChrome, timeout: 6 * 60e3 }, async t => {
    const server = await startServer();
    const page = await openBrowser(options);
    try { await body(t, page, server.base); } finally {
      await page.close();
      await server.cleanup();
    }
  });
}

/* ---------------------------------------------------------- */
/* Roles a person acts on: each needs a name a screen reader can say */
const ACTIONS = new Set(['button', 'link', 'textbox', 'searchbox', 'checkbox', 'radio', 'combobox', 'listbox', 'option',
  'menuitem', 'tab', 'switch', 'slider', 'spinbutton']);

for (const theme of ['dark', 'light']) {
  browserTest(`accessibility (WCAG 2.2 AA), ${theme} theme: every page in both languages`, async (t, page, B) => {
    await page.go(B + 'about.html');
    // calm pages (no animations), the chosen theme, and no boot screen on the home page
    await page.eval(`localStorage.setItem('mhk:reducedMotion', 'true'); localStorage.setItem('mhk:theme', ${JSON.stringify(JSON.stringify(theme))});
      sessionStorage.setItem('mhk:booted', '1'); true`);
    await page.send('Accessibility.enable');
    for (const p of builtPages()) {
      await t.test(p, async () => {
        await page.go(B + p, { settle: 200 });
        await page.waitFor(`document.body.classList.contains('is-loaded') && document.documentElement.dataset.theme === ${JSON.stringify(theme)}`, { label: `${p} ready in the ${theme} theme` });
        // sections that fade in on scrolling: show them all, so all their text is checked
        await page.eval(`document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible')); true`);
        await sleep(150);
        const problems = await page.eval(`(${pageAudit})()`);
        const { nodes } = await page.send('Accessibility.getFullAXTree');
        for (const n of nodes) {
          if (n.ignored || !ACTIONS.has(n.role?.value) || (n.name?.value || '').trim()) continue;
          const { node } = await page.send('DOM.describeNode', { backendNodeId: n.backendDOMNodeId });
          const attrs = (node.attributes || []).join(' ').slice(0, 120);
          problems.push(`${n.role.value} without a name: <${node.localName} ${attrs}>`);
        }
        assert.deepEqual(problems, [], `${p} (${theme}):\n  ${problems.join('\n  ')}`);
      });
    }
  });
}

/* ---------------------------------------------------------- */
/* Limits a little above today's pages (December 2026), so a heavy library, a big image
   or a page that jumps while it loads fails the run before it reaches visitors.
   Sizes are uncompressed; GitHub Pages sends them compressed (about a third). */
const BUDGET = {
  requests: 30,
  totalKB: 1200,
  jsKB: 700,
  cssKB: 250,
  fontKB: 220,
  imageKB: 60,
  layoutShift: 0.1,          // "good" in Google's Core Web Vitals
  paintMs: 2500              // largest contentful paint, "good" in Core Web Vitals
};

/* Layout shift and paint time depend on timing, so a page over a timing limit is measured again
   and the median of three loads counts, as Lighthouse CI does: a one-off stall of a shared machine
   passes, a page that really jumps fails all three. Example (December 2026): on GitHub's Linux
   machines ar/ctf.html jumped 0.385 on every load, because its fonts arrived after the first paint
   and replaced DejaVu Sans, which is much wider for Arabic; preloading the fonts (TEXT_FONTS in
   tools/build.js) fixed it. Sizes and request counts do not depend on timing: first load only. */
const TIMING = ['layoutShift', 'paintMs'];
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

browserTest('speed: every page stays within its download, request and layout-shift limits', async (t, page, B) => {
  await page.send('Network.setCacheDisabled', { cacheDisabled: true });          // a first visit
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.__speed = { shift: 0, paint: 0, moves: [] };
    const name = n => !n ? '?' : n.nodeType === 3 ? 'text "' + n.textContent.trim().slice(0, 20) + '"'
      : n.nodeName.toLowerCase() + (n.id ? '#' + n.id : '') + (typeof n.className === 'string' && n.className ? '.' + n.className.trim().split(/\\s+/)[0] : '');
    new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) {
      __speed.shift += e.value;
      // what moved, when and how far: "0.38 at 640 ms: div#topic.topic-wrap down 340px, ..."
      if (e.value > 0.01) __speed.moves.push(e.value.toFixed(3) + ' at ' + Math.round(e.startTime) + ' ms: ' + (e.sources || []).map(s => {
        const dx = Math.round(s.currentRect.x - s.previousRect.x), dy = Math.round(s.currentRect.y - s.previousRect.y);
        const dw = Math.round(s.currentRect.width - s.previousRect.width), dh = Math.round(s.currentRect.height - s.previousRect.height);
        return name(s.node) + [dy && (dy > 0 ? ' down ' : ' up ') + Math.abs(dy) + 'px', dx && ' x ' + dx + 'px', dw && ' width ' + dw + 'px', dh && ' height ' + dh + 'px'].filter(Boolean).join('');
      }).join(', '));
    } }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver(list => { for (const e of list.getEntries()) __speed.paint = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });` });
  await page.go(B + 'about.html');
  await page.eval(`sessionStorage.setItem('mhk:booted', '1'); true`);
  const measure = async p => {
    await page.go(B + p, { settle: 1200 });
    return page.eval(`(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const files = performance.getEntriesByType('resource');
      const kb = list => Math.round(list.reduce((sum, e) => sum + (e.decodedBodySize || 0), 0) / 1024);
      const of = re => files.filter(e => re.test(new URL(e.name).pathname));
      return { requests: files.length + 1, totalKB: kb([nav, ...files]), jsKB: kb(of(/\\.js$/)), cssKB: kb(of(/\\.css$/)),
               fontKB: kb(of(/\\.woff2$/)), imageKB: kb(of(/\\.(png|jpe?g|webp|svg|gif)$/)),
               layoutShift: +__speed.shift.toFixed(3), paintMs: Math.round(__speed.paint), moves: __speed.moves,
               chart: typeof window.Chart };
    })()`);
  };
  for (const p of builtPages()) {
    await t.test(p, async () => {
      const m = await measure(p);
      const runs = [m];
      if (TIMING.some(k => m[k] > BUDGET[k])) {
        runs.push(await measure(p), await measure(p));
        for (const k of TIMING) m[k] = median(runs.map(r => r[k]));
      }
      const over = Object.keys(BUDGET).filter(k => m[k] > BUDGET[k]).map(k => `${k} ${m[k]} > ${BUDGET[k]}`);
      const timing = runs.length > 1 ? ` [3 loads: shift ${runs.map(r => r.layoutShift).join(' / ')}, paint ${runs.map(r => r.paintMs).join(' / ')} ms]` : '';
      const moves = runs.flatMap((r, i) => r.moves.map(text => (runs.length > 1 ? `load ${i + 1}: ` : '') + text));
      assert.deepEqual(over, [], `${p}: ${over.join(', ')}${timing}${moves.length ? ` (moved: ${moves.join(' | ')})` : ''}`);
      assert.equal(m.chart, 'undefined', `${p}: the chart library loads only when a chart is near the screen`);
    });
  }
});
