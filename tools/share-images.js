/* =========================================================
   Makes the share images: the picture shown when a page link
   is posted on Telegram, WhatsApp, X, Facebook or LinkedIn.
   One 1200 × 630 image per page and language, in assets/share/,
   drawn by headless Chrome from tools/share-card.html with the
   page's own title, description, section and icon.

   Run after `node tools/build.js` when a page title or
   description changed (npm test says which images are out of
   date), then build again:
       node tools/share-images.js && node tools/build.js
   Only images whose content changed are drawn again; add
   --all to redraw every image. Needs Chrome, Edge or Chromium.
   ========================================================= */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser, CHROME } = require('../tests/helpers');      // the same headless Chrome as the tests
const { ROOT, TEMPLATE, RECORD, JPEG_QUALITY, sharePages, imageFile, cardSpec, cardHash, readRecord } = require('./share-cards');

(async () => {
  if (!CHROME) throw new Error('Chrome, Edge or Chromium not found (set CHROME_PATH)');
  const all = process.argv.includes('--all');
  const record = readRecord();
  const todo = sharePages().map(page => ({ page, file: imageFile(page), spec: cardSpec(page) }))
    .map(c => ({ ...c, hash: cardHash(c.spec) }))
    .filter(c => all || record[c.file] !== c.hash || !fs.existsSync(path.join(ROOT, c.file)));
  if (!todo.length) { console.log('All share images are up to date.'); return; }

  fs.mkdirSync(path.join(ROOT, 'assets/share'), { recursive: true });
  const page = await openBrowser({ width: 1200, height: 630 });
  try {
    await page.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    const template = pathToFileURL(TEMPLATE).href;
    for (const c of todo) {
      await page.send('Page.navigate', { url: 'about:blank' });       // a new hash alone would not reload the template
      await page.send('Page.navigate', { url: `${template}#${encodeURIComponent(JSON.stringify(c.spec))}` });
      await page.waitFor(`document.body && document.body.dataset.ready === '1'`, { timeout: 15000, label: `${c.page}: card drawn` });
      const { data } = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: JPEG_QUALITY, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
      const image = Buffer.from(data, 'base64');
      fs.writeFileSync(path.join(ROOT, c.file), image);
      record[c.file] = c.hash;
      console.log(`${c.file}  ${Math.round(image.length / 1024)} KB  ${c.spec.title}`);
    }
  } finally {
    await page.close();
  }
  const sorted = Object.fromEntries(Object.keys(record).sort().map(k => [k, record[k]]));
  fs.writeFileSync(RECORD, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`Drew ${todo.length} image(s); fingerprints saved in ${path.relative(ROOT, RECORD)}.`);
})().catch(err => { console.error(err.message); process.exit(1); });
