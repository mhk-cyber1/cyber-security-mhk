/* =========================================================
   CYBER SECURITY MHK — assets/labs.js
   Add-on features built on the public API that script.js
   exposes as window.MHK:
     1. Light / dark theme          6. Course quizzes, final exam, home progress
     2. Security Lab tabs           7. Glossary
     3. Password checker/generator  8. Privacy policy + data deletion
     4. Crypto lab (pure-JS SHA-256)9. Global search entries
     5. Phishing game + CTF        10. Progress backup + restore
   Everything runs locally in the browser. Nothing typed in
   the Security Lab is stored or sent anywhere.
   ========================================================= */
(() => {
  'use strict';

  const M = window.MHK;
  const L = window.MHK_LABS_DATA;
  if (!M || !L) {
    console.error('[MHK] labs.js: script.js or assets/labs-data.js did not load — add-on features are disabled.');
    return;
  }
  const { $, $$, t, tx, state, store, safe, escapeHTML, toast, Sound, Modal, ext } = M;
  const I18N = M.DATA.I18N;

  /* =======================================================
     0. HELPERS
     ======================================================= */
  const fill = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const utf8 = new TextEncoder();
  const utf8Decode = new TextDecoder('utf-8');

  /* Unbiased random integer in [0, max) from the cryptographic generator */
  function randomInt(max) {
    const c = window.crypto;
    if (!c || !c.getRandomValues) return Math.floor(Math.random() * max);
    const limit = Math.floor(0x100000000 / max) * max;
    const buf = new Uint32Array(1);
    do { c.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % max;
  }
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  /* Clipboard with a graceful fallback (select the text for a manual copy) */
  async function copyText(text, selectEl) {
    try {
      await navigator.clipboard.writeText(text);
      toast(t('ui.copied'), 'bi-clipboard-check');
    } catch {
      if (selectEl) {
        const range = document.createRange();
        range.selectNodeContents(selectEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      toast(t('ui.copyFail'), 'bi-clipboard-x');
    }
  }

  /* Restart a CSS animation class (used for the "shake" feedback) */
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  /* =======================================================
     0b. SHA-256 (FIPS 180-4) in pure JavaScript
     Synchronous and works everywhere, even where the Web
     Crypto API is unavailable (non-secure origins).
     ======================================================= */
  const SHA_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  function sha256Bytes(bytes) {
    const H = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    const len = bytes.length;
    const total = ((len + 9 + 63) >> 6) << 6;          // message + 0x80 + 64-bit length, padded to 64 bytes
    const buf = new Uint8Array(total);
    buf.set(bytes);
    buf[len] = 0x80;
    const view = new DataView(buf.buffer);
    const bitLen = len * 8;
    view.setUint32(total - 8, Math.floor(bitLen / 0x100000000));
    view.setUint32(total - 4, bitLen >>> 0);
    const W = new Uint32Array(64);
    for (let off = 0; off < total; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = view.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = W[i - 16] + s0 + W[i - 7] + s1;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + SHA_K[i] + W[i]) | 0;
        const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] += a; H[1] += b; H[2] += c; H[3] += d; H[4] += e; H[5] += f; H[6] += g; H[7] += h;
    }
    return Array.from(H, x => x.toString(16).padStart(8, '0')).join('');
  }
  const sha256 = text => sha256Bytes(utf8.encode(text));

  /* =======================================================
     0c. SAVED LAB STATE (quiz scores, solved CTF flags)
     ======================================================= */
  const ctfIds = new Set(L.CTF.map(c => c.id));
  const labState = {
    quiz: (() => { const v = store.get('quiz', {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; })(),
    ctf: (() => { const v = store.get('ctf', []); return Array.isArray(v) ? v.filter(id => ctfIds.has(id)) : []; })()
  };
  const changeListeners = [];
  const exportState = () => ({ quiz: { ...labState.quiz }, ctf: [...labState.ctf] });
  const saveLabs = () => {
    store.set('quiz', labState.quiz);
    store.set('ctf', labState.ctf);
    changeListeners.forEach(fn => safe('labs listener', () => fn(exportState())));
  };
  const refreshers = [];   // re-render functions to call after importing state

  /* =======================================================
     1. LIGHT / DARK THEME
     (the initial theme is applied in <head> by theme-init.js)
     ======================================================= */
  function initTheme() {
    const root = document.documentElement;
    const meta = $('meta[name="theme-color"]');
    const apply = theme => {
      root.setAttribute('data-theme', theme);
      if (meta) meta.setAttribute('content', theme === 'light' ? '#eef3f1' : '#06080b');
      $$('.js-theme-toggle').forEach(btn => {
        btn.setAttribute('aria-pressed', String(theme === 'light'));
        const icon = $('i', btn);
        if (icon) icon.className = 'bi ' + (theme === 'light' ? 'bi-moon-stars' : 'bi-sun');
      });
    };
    $$('.js-theme-toggle').forEach(btn => btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      store.set('theme', next);
      apply(next);
      toast(t(next === 'light' ? 'toast.themeLight' : 'toast.themeDark'), next === 'light' ? 'bi-sun' : 'bi-moon-stars');
    }));
    apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  }

  /* =======================================================
     2. SECURITY LAB TABS (WAI-ARIA tabs pattern)
     ======================================================= */
  function initLabTabs() {
    const list = $('#slab-tabs');
    if (!list) return null;
    const tabs = $$('.slab-tab', list);
    let current = 0;
    const select = (index, focus = false) => {
      current = index;
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        panel.hidden = !on;
        if (on) { panel.classList.add('is-visible'); replay(panel, 'panel-in'); }
      });
      if (focus) tabs[index].focus();
    };
    list.addEventListener('click', e => {
      const tab = e.target.closest('.slab-tab');
      if (tab) select(tabs.indexOf(tab));
    });
    M.tablistKeys(list, tabs.length, () => current, select);
    // Deep link from other pages: security-lab.html?tab=crypto
    const wanted = ['pw', 'crypto', 'phish'].indexOf(new URLSearchParams(location.search).get('tab'));
    if (wanted > 0) select(wanted);
    if (wanted >= 0) {
      // The lab sits below the topic article, so jump to it once the page has laid out
      // ('instant' so the page's smooth scrolling cannot race late layout changes).
      const target = document.getElementById('security-lab') || list;
      const reveal = () => requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }));
      if (document.readyState === 'complete') reveal();
      else window.addEventListener('load', reveal, { once: true });
    }
    M.registerAction('labTab', i => select(Number(i) || 0));
    // "Try the password checker / crypto lab / phishing game" buttons inside the topic article
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-slab]');
      if (!btn) return;
      const index = ['pw', 'crypto', 'phish'].indexOf(btn.dataset.slab);
      if (index < 0) return;
      select(index);
      list.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'start' });
      tabs[index].focus({ preventScroll: true });
    });
    return { select };
  }

  /* =======================================================
     3. PASSWORD STRENGTH CHECKER + GENERATOR
     ======================================================= */
  const COMMON = new Set(L.COMMON_PASSWORDS);
  const SEQUENCES = ['abcdefghijklmnopqrstuvwxyz', '01234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1qaz2wsx3edc', 'qazwsxedc'];
  const deLeet = s => s.replace(/[@4]/g, 'a').replace(/0/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[$5]/g, 's').replace(/7/g, 't');

  function hasSequence(lower) {
    for (const row of SEQUENCES) {
      for (const seq of [row, [...row].reverse().join('')]) {
        for (let i = 0; i + 4 <= seq.length; i++) if (lower.includes(seq.slice(i, i + 4))) return true;
      }
    }
    return false;
  }

  /* Estimates guessing resistance. A teaching heuristic, not a full cracking model. */
  function analyzePassword(pw) {
    const len = [...pw].length;
    const lower = pw.toLowerCase();
    const has = {
      lower: /[a-z]/.test(pw),
      upper: /[A-Z]/.test(pw),
      digit: /[0-9]/.test(pw),
      symbol: /[^A-Za-z0-9]/.test(pw)
    };
    let pool = (has.lower ? 26 : 0) + (has.upper ? 26 : 0) + (has.digit ? 10 : 0) + (has.symbol ? 33 : 0);
    if (/[^\x00-\x7f]/.test(pw)) pool += 60;   // Arabic or other non-ASCII letters
    let bits = len * Math.log2(Math.max(pool, 2));

    const isCommon = COMMON.has(lower) || COMMON.has(deLeet(lower));
    const base = lower.replace(/[^a-z]+$/, '');
    const commonBase = !isCommon && base.length >= 4 && (COMMON.has(base) || COMMON.has(deLeet(base)));
    const seq = hasSequence(lower);
    const repeat = /(.)\1\1/.test(pw);
    const year = /(19[5-9]\d|20[0-4]\d)/.test(pw);

    if (seq) bits -= 14;
    if (repeat) bits -= 8;
    if (year) bits -= 6;
    if (commonBase) bits = Math.min(bits, 22);
    if (isCommon) bits = Math.min(bits, 8);
    bits = Math.max(0, bits);

    let score = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
    if (len < 8) score = Math.min(score, 1);
    else if (len < 12) score = Math.min(score, 2);
    if (isCommon) score = 0;

    const guesses = Math.pow(2, bits) / 2;   // on average half the space is searched
    return {
      len, has, bits, score, seq, repeat, year,
      common: isCommon || commonBase, isCommon, commonBase,
      online: guesses / (100 / 3600),
      offline: guesses / 1e10
    };
  }

  function formatDuration(secs) {
    if (!isFinite(secs) || secs > 4.35e17) return t('pw.forever');
    if (secs < 1) return t('pw.instant');
    let unit = L.TIME_UNITS[0];
    L.TIME_UNITS.forEach(u => { if (secs >= u.secs) unit = u; });
    const n = Math.max(1, Math.round(secs / unit.secs));
    if (state.lang === 'ar') {
      const f = unit.ar;
      if (n === 1) return f[0];
      if (n === 2) return f[1];
      return `${fmt(n)} ${n <= 10 ? f[2] : f[3]}`;
    }
    return `${fmt(n)} ${n === 1 ? unit.en[0] : unit.en[1]}`;
  }

  function initPassword() {
    const input = $('#pw-input');
    if (!input) return;
    const eye = $('#pw-eye');
    const meter = $('#pw-meter');
    const verdict = $('#pw-verdict');
    const checks = $('#pw-checks');
    const warnings = $('#pw-warnings');

    const render = () => {
      const pw = input.value;
      const r = pw ? analyzePassword(pw) : null;
      meter.dataset.score = r ? r.score : -1;
      verdict.dataset.score = r ? r.score : -1;
      verdict.innerHTML = r ? `<strong>${escapeHTML(t('pw.lvl' + r.score))}</strong>` : escapeHTML(t('pw.empty'));
      $('#pw-entropy').textContent = r ? `${Math.round(r.bits)} ${t('pw.bits')}` : '—';
      $('#pw-online').textContent = r ? formatDuration(r.online) : '—';
      $('#pw-offline').textContent = r ? formatDuration(r.offline) : '—';

      const list = [
        ['pw.chkLength', r && r.len >= 12],
        ['pw.chkLower', r && r.has.lower],
        ['pw.chkUpper', r && r.has.upper],
        ['pw.chkDigit', r && r.has.digit],
        ['pw.chkSymbol', r && r.has.symbol],
        ['pw.chkCommon', r && !r.common],
        ['pw.chkPattern', r && !r.seq && !r.repeat]
      ];
      checks.innerHTML = list.map(([key, ok]) => `
        <li class="${ok ? 'ok' : ''}"><i class="bi ${ok ? 'bi-check-circle-fill' : 'bi-circle'}" aria-hidden="true"></i><span>${escapeHTML(t(key))}</span><span class="sr-only">${ok ? '✓' : '✗'}</span></li>`).join('');

      const warn = r ? [
        r.isCommon && 'pw.wCommon',
        r.commonBase && 'pw.wCommonBase',
        r.seq && 'pw.wSeq',
        r.repeat && 'pw.wRepeat',
        r.year && 'pw.wYear',
        r.len < 12 && 'pw.wShort'
      ].filter(Boolean) : [];
      warnings.innerHTML = warn.map(key => `<li><i class="bi bi-exclamation-triangle" aria-hidden="true"></i><span>${escapeHTML(t(key))}</span></li>`).join('');
    };

    input.addEventListener('input', render);
    eye.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.setAttribute('aria-pressed', String(show));
      eye.dataset.i18nAria = show ? 'pw.hide' : 'pw.show';
      eye.setAttribute('aria-label', t(eye.dataset.i18nAria));
      $('i', eye).className = 'bi ' + (show ? 'bi-eye-slash' : 'bi-eye');
      input.focus();
    });

    // Generator — excludes look-alike characters (l, 1, I, O, 0)
    const SETS = {
      lower: 'abcdefghijkmnopqrstuvwxyz',
      upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
      digits: '23456789',
      symbols: '!@#$%^&*()-_=+[]{};:,.?/~'
    };
    const out = $('#gen-output');
    const range = $('#gen-length');
    const generate = () => {
      const sets = [SETS.lower];
      if ($('#gen-upper').checked) sets.push(SETS.upper);
      if ($('#gen-digits').checked) sets.push(SETS.digits);
      if ($('#gen-symbols').checked) sets.push(SETS.symbols);
      const all = sets.join('');
      const chars = sets.map(s => s[randomInt(s.length)]);   // at least one of each chosen type
      while (chars.length < Number(range.value)) chars.push(all[randomInt(all.length)]);
      out.textContent = shuffle(chars).join('');
    };
    range.addEventListener('input', () => { $('#gen-length-val').textContent = range.value; generate(); });
    ['#gen-upper', '#gen-digits', '#gen-symbols'].forEach(sel => $(sel).addEventListener('change', generate));
    $('#gen-btn').addEventListener('click', generate);
    $('#gen-copy').addEventListener('click', () => copyText(out.textContent, out));

    M.onLangChange(render);
    render();
    generate();
  }

  /* =======================================================
     4. CRYPTO LAB
     ======================================================= */
  const caesar = (text, shift) => text.replace(/[a-z]/gi, ch => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode((((ch.charCodeAt(0) - base + shift) % 26) + 26) % 26 + base);
  });
  const toBase64 = text => {
    let bin = '';
    utf8.encode(text).forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin);
  };
  const fromBase64 = text => {
    const clean = text.replace(/\s+/g, '');
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 === 1) throw new Error('base64');
    const bin = atob(clean.replace(/=+$/, '').padEnd(Math.ceil(clean.replace(/=+$/, '').length / 4) * 4, '='));
    return utf8Decode.decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
  };
  const toHex = text => Array.from(utf8.encode(text), b => b.toString(16).padStart(2, '0')).join(' ');
  const fromHex = text => {
    const clean = text.replace(/0x/gi, '').replace(/[\s:,%-]+/g, '');   // % too, so URL encoding (%4D%48) decodes
    if (!/^[0-9a-f]*$/i.test(clean) || clean.length % 2) throw new Error('hex');
    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
    return utf8Decode.decode(bytes);
  };
  const popcount = n => { let c = 0; while (n) { c += n & 1; n >>>= 1; } return c; };

  function initCrypto() {
    const input = $('#cx-input');
    if (!input) return;
    const output = $('#cx-output');
    const controls = $('#cx-controls');
    const extra = $('#cx-extra');
    const info = $('#cx-info');
    const error = $('#cx-error');
    const cs = { mode: 'caesar', dir: 'enc', shift: 3 };

    const renderControls = () => {
      if (cs.mode === 'sha256') { controls.innerHTML = ''; return; }
      const [a, b] = cs.mode === 'caesar' ? ['cx.encrypt', 'cx.decrypt'] : ['cx.encode', 'cx.decode'];
      controls.innerHTML = `
        <div class="filter-bar" id="cx-dir" role="group" aria-label="${escapeHTML(t(a) + ' / ' + t(b))}">
          <button type="button" class="chip ${cs.dir === 'enc' ? 'is-active' : ''}" data-filter="enc" aria-pressed="${cs.dir === 'enc'}">${escapeHTML(t(a))}</button>
          <button type="button" class="chip ${cs.dir === 'dec' ? 'is-active' : ''}" data-filter="dec" aria-pressed="${cs.dir === 'dec'}">${escapeHTML(t(b))}</button>
        </div>
        ${cs.mode === 'caesar' ? `
        <div class="range-wrap">
          <label class="range-label" for="cx-shift"><span>${escapeHTML(t('cx.shift'))}</span> <strong id="cx-shift-val" dir="ltr">${cs.shift}</strong></label>
          <input type="range" id="cx-shift" class="range" min="1" max="25" value="${cs.shift}">
        </div>` : ''}`;
      M.setupChips($('#cx-dir', controls), dir => { cs.dir = dir; run(); });
      const shift = $('#cx-shift', controls);
      if (shift) shift.addEventListener('input', () => { cs.shift = Number(shift.value); $('#cx-shift-val').textContent = shift.value; run(); });
    };

    const renderInfo = () => {
      const i = L.CRYPTO_INFO[cs.mode];
      info.innerHTML = `
        <div class="cx-info-head">
          <span class="card-icon sm"><i class="bi ${i.icon}" aria-hidden="true"></i></span>
          <h3 class="slab-title sm">${escapeHTML(tx(i.name))}</h3>
        </div>
        <p class="slab-text">${escapeHTML(tx(i.text))}</p>
        <dl class="cx-facts">
          <div><dt>${escapeHTML(t('cx.kind'))}</dt><dd>${escapeHTML(tx(i.kind))}</dd></div>
          <div><dt>${escapeHTML(t('cx.reversible'))}</dt><dd>${escapeHTML(tx(i.reversible))}</dd></div>
          <div><dt>${escapeHTML(t('cx.key'))}</dt><dd>${escapeHTML(tx(i.key))}</dd></div>
          <div><dt>${escapeHTML(t('cx.usedFor'))}</dt><dd>${escapeHTML(tx(i.use))}</dd></div>
        </dl>`;
    };

    const renderExtra = text => {
      if (cs.mode === 'caesar' && text.trim()) {
        const sample = text.slice(0, 90);
        const rows = Array.from({ length: 25 }, (_, i) => {
          const k = i + 1;
          const line = caesar(sample, 26 - k);
          return `<li class="${/mhk\{/i.test(line) ? 'is-hit' : ''}"><span class="k">${k}</span><code>${escapeHTML(line)}</code></li>`;
        }).join('');
        extra.innerHTML = `
          <h4 class="sub-title">${escapeHTML(t('cx.bruteTitle'))}</h4>
          <p class="hint">${escapeHTML(t('cx.bruteHint'))}</p>
          <ol class="brute-list" dir="ltr">${rows}</ol>`;
      } else if (cs.mode === 'sha256' && text) {
        const last = text.charCodeAt(text.length - 1);
        const changed = text.slice(0, -1) + String.fromCharCode(last ^ 1);
        const h1 = sha256(text);
        const h2 = sha256(changed);
        let bits = 0;
        const marked = [...h2].map((ch, i) => {
          bits += popcount(parseInt(ch, 16) ^ parseInt(h1[i], 16));
          return ch === h1[i] ? ch : `<mark>${ch}</mark>`;
        }).join('');
        extra.innerHTML = `
          <h4 class="sub-title">${escapeHTML(t('cx.avalancheTitle'))}</h4>
          <p class="hint">${escapeHTML(t('cx.avalancheText'))}</p>
          <div class="hash-compare" dir="ltr">
            <p><code class="hash-src">${escapeHTML(text.slice(-24))}</code><code class="hash">${h1}</code></p>
            <p><code class="hash-src">${escapeHTML(changed.slice(-24))}</code><code class="hash">${marked}</code></p>
          </div>
          <p class="avalanche-count"><strong dir="ltr">${bits}</strong> ${escapeHTML(t('cx.bitsChanged'))}</p>`;
      } else {
        extra.innerHTML = '';
      }
    };

    const run = () => {
      const text = input.value;
      let result = '';
      let err = '';
      try {
        if (cs.mode === 'caesar') result = caesar(text, cs.dir === 'enc' ? cs.shift : 26 - cs.shift);
        else if (cs.mode === 'base64') result = cs.dir === 'enc' ? toBase64(text) : fromBase64(text);
        else if (cs.mode === 'hex') result = cs.dir === 'enc' ? toHex(text) : fromHex(text);
        else result = sha256(text);
      } catch {
        err = t(cs.mode === 'base64' ? 'cx.errBase64' : 'cx.errHex');
      }
      output.textContent = result;
      error.textContent = err;
      input.setAttribute('aria-invalid', String(Boolean(err)));
      renderExtra(text);
    };

    M.setupChips($('#cx-modes'), mode => {
      cs.mode = mode;
      cs.dir = 'enc';
      renderControls();
      renderInfo();
      run();
    });
    input.addEventListener('input', run);
    $('#cx-copy').addEventListener('click', () => copyText(output.textContent, output));
    M.onLangChange(() => { renderControls(); renderInfo(); run(); });
    renderControls();
    renderInfo();
    run();
  }

  /* =======================================================
     5a. PHISHING DETECTIVE
     ======================================================= */
  function initPhishing() {
    const stage = $('#ph-stage');
    if (!stage) return;
    const scoreEl = $('#ph-score');
    const total = L.PHISHING.length;
    const ps = { order: shuffle(L.PHISHING.map((_, i) => i)), i: 0, score: 0, answer: null };

    // Text messages and chat apps: a phone-style thread instead of an e-mail
    const textHTML = (m, answered) => `
      <article class="mail msg msg-${m.channel} ${answered ? (m.phish ? 'is-phish' : 'is-legit') : ''}">
        <header class="mail-head">
          <span class="mail-avatar" aria-hidden="true">${m.unknown ? '<i class="bi bi-person"></i>' : escapeHTML(m.fromName.charAt(0))}</span>
          <div class="mail-from">
            <span class="mail-label"><i class="bi ${m.channel === 'sms' ? 'bi-phone' : 'bi-send'}" aria-hidden="true"></i> ${escapeHTML(t(m.channel === 'sms' ? 'ph.sms' : 'ph.chat'))}</span>
            <strong${/^\+?[\d\s]+$/.test(m.fromName) ? ' dir="ltr"' : ''}>${escapeHTML(m.fromName)}</strong>
            ${m.fromAddr && m.fromAddr !== m.fromName ? `<span class="mail-addr" dir="ltr">${escapeHTML(m.fromAddr)}</span>` : ''}
            ${m.unknown ? `<span class="msg-unknown"><i class="bi bi-person-exclamation" aria-hidden="true"></i> ${escapeHTML(t('ph.unknown'))}</span>` : ''}
          </div>
        </header>
        ${m.context ? `<p class="msg-context"><i class="bi bi-info-circle" aria-hidden="true"></i> ${escapeHTML(tx(m.context))}</p>` : ''}
        <div class="msg-thread">${tx(m.body).map(p => `<p class="msg-bubble">${escapeHTML(p)}</p>`).join('')}</div>
        ${m.link ? `<p class="mail-link msg-link"><i class="bi bi-link-45deg" aria-hidden="true"></i> ${escapeHTML(t('ph.linkOpens'))} <code dir="ltr">${escapeHTML(m.link)}</code></p>` : ''}
      </article>`;

    const mailHTML = (m, answered) => m.channel ? textHTML(m, answered) : `
      <article class="mail ${answered ? (m.phish ? 'is-phish' : 'is-legit') : ''}">
        <header class="mail-head">
          <span class="mail-avatar" aria-hidden="true">${escapeHTML(m.fromName.charAt(0))}</span>
          <div class="mail-from">
            <span class="mail-label">${escapeHTML(t('ph.from'))}</span>
            <strong>${escapeHTML(m.fromName)}</strong>
            <span class="mail-addr" dir="ltr">&lt;${escapeHTML(m.fromAddr)}&gt;</span>
          </div>
        </header>
        <p class="mail-subject"><span class="mail-label">${escapeHTML(t('ph.subject'))}</span> ${escapeHTML(tx(m.subject))}</p>
        <div class="mail-body">${tx(m.body).map(p => `<p>${escapeHTML(p)}</p>`).join('')}</div>
        ${m.button ? `
        <div class="mail-cta">
          <span class="mail-btn">${escapeHTML(tx(m.button))}</span>
          <p class="mail-link"><i class="bi bi-link-45deg" aria-hidden="true"></i> ${escapeHTML(t('ph.linkTo'))} <code dir="ltr">${escapeHTML(m.link)}</code></p>
        </div>` : ''}
        ${m.attachment ? `<p class="mail-attach"><i class="bi bi-paperclip" aria-hidden="true"></i> ${escapeHTML(t('ph.attachment'))}: <code dir="ltr">${escapeHTML(m.attachment)}</code></p>` : ''}
      </article>`;

    const render = (focusSel = '') => {
      scoreEl.innerHTML = `<span>${escapeHTML(t('ph.score'))}</span><strong dir="ltr">${ps.score} / ${total}</strong>`;

      if (ps.i >= ps.order.length) {
        const pct = Math.round((ps.score / total) * 100);
        stage.innerHTML = `
          <div class="ph-result">
            <div class="score-ring ${pct >= 75 ? 'pass' : 'fail'}" style="--p:${pct}"><strong dir="ltr">${pct}%</strong></div>
            <h4 class="slab-title sm" id="ph-result-title" tabindex="-1">${escapeHTML(t('ph.resultTitle'))}</h4>
            <p class="slab-text">${escapeHTML(fill(t('ph.resultText'), { s: ps.score, n: total }))}</p>
            <h4 class="sub-title">${escapeHTML(t('ph.tipsTitle'))}</h4>
            ${M.checkList(tx(L.PHISH_TIPS))}
            <button type="button" class="btn btn-primary" data-restart><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i><span>${escapeHTML(t('ph.restart'))}</span></button>
          </div>`;
        if (focusSel) $(focusSel, stage)?.focus();
        return;
      }

      const m = L.PHISHING[ps.order[ps.i]];
      const answered = ps.answer !== null;
      const correct = answered && (ps.answer === 'phish') === m.phish;
      const last = ps.i === ps.order.length - 1;
      stage.innerHTML = `
        <div class="ph-top">
          <p class="ph-progress" id="ph-progress" tabindex="-1">${escapeHTML(fill(t('ph.progress'), { i: ps.i + 1, n: total }))}</p>
          <div class="progress"><span style="width:${(ps.i / total) * 100}%"></span></div>
        </div>
        ${mailHTML(m, answered)}
        ${answered ? `
        <div class="ph-feedback ${correct ? 'ok' : 'bad'}" id="ph-feedback" tabindex="-1">
          <p class="ph-verdict"><i class="bi ${correct ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}" aria-hidden="true"></i>
            <strong>${escapeHTML(t(correct ? 'ph.correct' : 'ph.wrong'))}</strong> ${escapeHTML(t(m.phish ? 'ph.isPhish' : 'ph.isLegit'))}</p>
          <h4 class="sub-title">${escapeHTML(t('ph.flags'))}</h4>
          ${M.checkList(tx(m.flags))}
          <button type="button" class="btn btn-primary" data-next><span>${escapeHTML(t(last ? 'ph.finish' : 'ph.next'))}</span> <i class="bi bi-arrow-right" aria-hidden="true"></i></button>
        </div>` : `
        <div class="ph-actions">
          <button type="button" class="btn btn-outline" data-answer="legit"><i class="bi bi-check2-circle" aria-hidden="true"></i><span>${escapeHTML(t('ph.askLegit'))}</span></button>
          <button type="button" class="btn btn-danger" data-answer="phish"><i class="bi bi-exclamation-triangle" aria-hidden="true"></i><span>${escapeHTML(t('ph.askPhish'))}</span></button>
        </div>`}`;
      if (focusSel) $(focusSel, stage)?.focus();
    };

    stage.addEventListener('click', e => {
      const answer = e.target.closest('[data-answer]');
      if (answer && ps.answer === null) {
        ps.answer = answer.dataset.answer;
        const m = L.PHISHING[ps.order[ps.i]];
        if ((ps.answer === 'phish') === m.phish) { ps.score++; Sound.success(); } else Sound.error();
        render('#ph-feedback');
        return;
      }
      if (e.target.closest('[data-next]')) {
        ps.i++;
        ps.answer = null;
        render(ps.i >= ps.order.length ? '#ph-result-title' : '#ph-progress');
        return;
      }
      if (e.target.closest('[data-restart]')) {
        Object.assign(ps, { order: shuffle(L.PHISHING.map((_, i) => i)), i: 0, score: 0, answer: null });
        render('#ph-progress');
      }
    });
    M.onLangChange(() => render());
    render();
  }

  /* =======================================================
     5b. CAPTURE THE FLAG
     ======================================================= */
  function initCTF() {
    const grid = $('#ctf-grid');
    if (!grid) return;
    // Search result "open this challenge": scroll to its card and focus the flag field
    const openCard = id => {
      const card = $(`.ctf-card[data-id="${CSS.escape(String(id))}"]`, grid);
      if (!card) return;
      card.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'center' });
      $('input', card)?.focus({ preventScroll: true });
    };
    M.registerAction('ctf', openCard);
    // "Open" buttons in the topic's challenge table (ctf.html)
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-ctf-open]');
      if (btn) openCard(btn.dataset.ctfOpen);
    });
    const scoreEl = $('#ctf-score');
    const total = L.CTF.reduce((sum, c) => sum + c.points, 0);
    const LEVELS = [...new Set(L.CTF.map(c => c.level))].sort();
    // "ctf.html#encodings" -> "#en-encodings" on this page, "network-lab.html#en-transport" on another
    const thisPage = (location.pathname.split('/').pop() || 'index.html').replace(/^([^.]+)$/, '$1.html');
    const learnHref = ref => {
      const [page, id] = ref.split('#');
      return `${page === thisPage ? '' : page}#${state.lang}-${id}`;
    };
    let resetArmed = false;

    const renderScore = () => {
      const solved = L.CTF.filter(c => labState.ctf.includes(c.id));
      const pts = solved.reduce((sum, c) => sum + c.points, 0);
      scoreEl.innerHTML = `
        <div class="ctf-points"><strong dir="ltr">${pts}</strong><span dir="ltr">/ ${total}</span> <span>${escapeHTML(t('ctf.points'))}</span></div>
        <div class="progress"><span style="width:${(pts / total) * 100}%"></span></div>
        <p class="hint">${escapeHTML(fill(t('ctf.score'), { s: pts, t: total, n: solved.length, m: L.CTF.length }))}</p>
        ${solved.length === L.CTF.length ? `<p class="ctf-done"><i class="bi bi-trophy" aria-hidden="true"></i> ${escapeHTML(t('ctf.allDone'))}</p>` : ''}
        <button type="button" class="btn btn-ghost btn-sm ${resetArmed ? 'is-armed' : ''}" data-ctf-reset ${solved.length ? '' : 'disabled'}><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i><span>${escapeHTML(t(resetArmed ? 'ctf.resetConfirm' : 'ctf.reset'))}</span></button>`;
    };

    const cardHTML = c => {
      const solved = labState.ctf.includes(c.id);
      return `
        <article class="card ctf-card ${solved ? 'is-solved' : ''}" data-id="${c.id}">
          <header class="ctf-card-head">
            <span class="card-icon sm"><i class="bi ${c.icon}" aria-hidden="true"></i></span>
            <div class="ctf-card-title">
              <span class="ctf-cat">${escapeHTML(tx(c.cat))}</span>
              <h4 class="card-title">${escapeHTML(tx(c.title))}</h4>
            </div>
            <span class="ctf-pts"><span dir="ltr">${c.points}</span> ${escapeHTML(t('ctf.points'))}</span>
          </header>
          <p class="ctf-skill"><i class="bi bi-bullseye" aria-hidden="true"></i> <span>${escapeHTML(tx(c.skill))}</span></p>
          <p class="card-text">${escapeHTML(tx(c.task))}</p>
          ${c.data ? `
          <div class="copy-box">
            <pre class="mono" dir="ltr">${escapeHTML(c.data)}</pre>
            <button type="button" class="icon-btn" data-copy aria-label="${escapeHTML(t('ui.copy'))}"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
          </div>` : ''}
          ${solved ? `<p class="ctf-solved" tabindex="-1"><i class="bi bi-flag-fill" aria-hidden="true"></i> ${escapeHTML(t('ctf.solved'))}</p>` : `
          <form class="ctf-form" novalidate>
            <label class="sr-only" for="ctf-${c.id}">${escapeHTML(t('ctf.flagLabel'))}: ${escapeHTML(tx(c.title))}</label>
            <input type="text" class="input mono" id="ctf-${c.id}" dir="ltr" placeholder="MHK{...}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" aria-describedby="ctf-msg-${c.id}">
            <button type="submit" class="btn btn-primary btn-sm"><i class="bi bi-flag" aria-hidden="true"></i><span>${escapeHTML(t('ctf.submit'))}</span></button>
          </form>
          <p class="field-error" id="ctf-msg-${c.id}" aria-live="polite"></p>`}
          <div class="ctf-extras">
            <details class="ctf-hint">
              <summary><i class="bi bi-lightbulb" aria-hidden="true"></i> ${escapeHTML(t('ctf.hint'))}</summary>
              <p>${escapeHTML(tx(c.hint))}</p>
            </details>
            <a class="ctf-learn" href="${learnHref(c.learn)}"><i class="bi bi-book" aria-hidden="true"></i> ${escapeHTML(t('ctf.learn'))}</a>
          </div>
          ${solved ? `
          <details class="ctf-writeup">
            <summary><i class="bi bi-journal-check" aria-hidden="true"></i> ${escapeHTML(t('ctf.writeup'))}</summary>
            <ol>${tx(c.solve).map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>
          </details>` : `<p class="ctf-locked"><i class="bi bi-lock" aria-hidden="true"></i> ${escapeHTML(t('ctf.writeupLocked'))}</p>`}
        </article>`;
    };

    // The cards are grouped by level (1 beginner, 2 intermediate, 3 advanced)
    const levelCount = lv => {
      const list = L.CTF.filter(c => c.level === lv);
      return fill(t('ctf.levelCount'), { n: list.filter(c => labState.ctf.includes(c.id)).length, m: list.length });
    };
    const render = () => {
      grid.innerHTML = LEVELS.map(lv => `
        <section class="ctf-level lv-${lv}" aria-labelledby="ctf-lv-${lv}">
          <header class="ctf-level-head">
            <h3 class="ctf-level-title" id="ctf-lv-${lv}"><span class="ctf-level-n" dir="ltr">0${lv}</span> ${escapeHTML(t('ctf.lv' + lv))}</h3>
            <span class="ctf-level-count" data-level="${lv}">${escapeHTML(levelCount(lv))}</span>
          </header>
          <div class="ctf-level-grid">${L.CTF.filter(c => c.level === lv).map(cardHTML).join('')}</div>
        </section>`).join('');
      renderScore();
    };

    grid.addEventListener('submit', e => {
      const form = e.target.closest('.ctf-form');
      if (!form) return;
      e.preventDefault();
      const card = form.closest('.ctf-card');
      const c = L.CTF.find(x => x.id === card.dataset.id);
      const input = $('input', form);
      const msg = $('.field-error', card);
      if (sha256(input.value.trim()) === c.hash) {
        if (!labState.ctf.includes(c.id)) labState.ctf.push(c.id);
        saveLabs();
        Sound.success();
        toast(fill(t('ctf.correct'), { p: c.points }), 'bi-flag-fill');
        card.outerHTML = cardHTML(c);
        $(`.ctf-level-count[data-level="${c.level}"]`, grid).textContent = levelCount(c.level);
        renderScore();
        $(`.ctf-card[data-id="${c.id}"] .ctf-solved`, grid)?.focus();
      } else {
        Sound.error();
        msg.textContent = t('ctf.wrong');
        input.setAttribute('aria-invalid', 'true');
        replay(form, 'shake');
      }
    });
    grid.addEventListener('input', e => {
      if (!e.target.matches('.ctf-form input')) return;
      e.target.removeAttribute('aria-invalid');
      const msg = $('.field-error', e.target.closest('.ctf-card'));
      if (msg) msg.textContent = '';
    });
    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-copy]');
      if (btn) { const pre = $('pre', btn.parentElement); copyText(pre.textContent, pre); }
    });
    scoreEl.addEventListener('click', e => {
      if (!e.target.closest('[data-ctf-reset]')) return;
      if (!resetArmed) { resetArmed = true; renderScore(); $('[data-ctf-reset]', scoreEl).focus(); return; }
      resetArmed = false;
      labState.ctf = [];
      saveLabs();
      render();
      toast(t('ctf.resetDone'), 'bi-arrow-counterclockwise');
    });
    M.onLangChange(render);
    refreshers.push(render);
    render();
  }

  /* =======================================================
     6. COURSE QUIZZES + CERTIFICATE
     ======================================================= */
  let defaultCertName = '';

  function drawShield(ctx, cx, cy, s) {
    ctx.save();
    const grad = ctx.createLinearGradient(cx - s, cy - s, cx + s, cy + s);
    grad.addColorStop(0, '#00ff9c');
    grad.addColorStop(1, '#00b3ff');
    ctx.beginPath();
    ctx.moveTo(cx, cy - s);
    ctx.lineTo(cx + s * 0.82, cy - s * 0.62);
    ctx.lineTo(cx + s * 0.82, cy + s * 0.05);
    ctx.quadraticCurveTo(cx + s * 0.78, cy + s * 0.72, cx, cy + s);
    ctx.quadraticCurveTo(cx - s * 0.78, cy + s * 0.72, cx - s * 0.82, cy + s * 0.05);
    ctx.lineTo(cx - s * 0.82, cy - s * 0.62);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 255, 156, 0.08)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = grad;
    ctx.shadowColor = 'rgba(0, 255, 156, 0.6)';
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.shadowBlur = 0;
    // Padlock
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy - s * 0.05, s * 0.2, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = grad;
    ctx.fillRect(cx - s * 0.3, cy - s * 0.05, s * 0.6, s * 0.45);
    ctx.fillStyle = '#05080b';
    ctx.beginPath();
    ctx.arc(cx, cy + s * 0.12, s * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - s * 0.025, cy + s * 0.12, s * 0.05, s * 0.14);
    ctx.restore();
  }

  async function downloadCertificate(course, name, pct) {
    const W = 1600, H = 1131;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const ar = state.lang === 'ar';
    const display = ar ? '"Cairo", sans-serif' : '"Orbitron", sans-serif';
    const body = ar ? '"Cairo", sans-serif' : '"Inter", sans-serif';
    if (document.fonts && document.fonts.load) {
      try { await Promise.all(['800 56px Orbitron', '700 56px Cairo', '400 28px Cairo', '400 28px Inter', '700 44px Inter', '600 28px "JetBrains Mono"'].map(f => document.fonts.load(f))); } catch { /* fall back to system fonts */ }
    }

    // Background, grid and frame
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#05080b');
    bg.addColorStop(1, '#0a1a13');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(0, 255, 156, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
    ctx.save();
    ctx.strokeStyle = '#00ff9c';
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(0, 255, 156, 0.6)';
    ctx.shadowBlur = 18;
    ctx.strokeRect(50, 50, W - 100, H - 100);
    ctx.restore();
    ctx.strokeStyle = 'rgba(0, 179, 255, 0.5)';
    ctx.lineWidth = 1;
    ctx.strokeRect(66, 66, W - 132, H - 132);
    ctx.strokeStyle = '#00b3ff';
    ctx.lineWidth = 5;
    [[50, 50, 1, 1], [W - 50, 50, -1, 1], [50, H - 50, 1, -1], [W - 50, H - 50, -1, -1]].forEach(([x, y, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(x, y + dy * 70);
      ctx.lineTo(x, y);
      ctx.lineTo(x + dx * 70, y);
      ctx.stroke();
    });

    // Brand
    drawShield(ctx, W / 2, 170, 64);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.direction = 'ltr';
    ctx.fillStyle = '#e4efe9';
    ctx.font = '700 30px "Orbitron", sans-serif';
    ctx.fillText('CYBER SECURITY MHK', W / 2, 290);
    ctx.fillStyle = '#00ff9c';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('SECURE THE DIGITAL WORLD.', W / 2, 322);

    // Main text
    ctx.direction = ar ? 'rtl' : 'ltr';
    ctx.fillStyle = '#00ff9c';
    ctx.shadowColor = 'rgba(0, 255, 156, 0.45)';
    ctx.shadowBlur = 20;
    ctx.font = `800 ${ar ? 62 : 52}px ${display}`;
    ctx.fillText(t('cert.heading'), W / 2, 420);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#a8b8b0';
    ctx.font = `400 28px ${body}`;
    ctx.fillText(t('cert.presented'), W / 2, 498);

    const nameFont = /[؀-ۿ]/.test(name) ? '"Cairo", sans-serif' : '"Inter", sans-serif';
    let size = 76;
    ctx.font = `700 ${size}px ${nameFont}`;
    while (ctx.measureText(name).width > W - 340 && size > 36) { size -= 4; ctx.font = `700 ${size}px ${nameFont}`; }
    const nameGrad = ctx.createLinearGradient(W / 2 - 420, 0, W / 2 + 420, 0);
    nameGrad.addColorStop(0, '#00ff9c');
    nameGrad.addColorStop(1, '#00b3ff');
    ctx.fillStyle = nameGrad;
    ctx.fillText(name, W / 2, 598);
    ctx.fillStyle = 'rgba(0, 255, 156, 0.4)';
    ctx.fillRect(W / 2 - 380, 630, 760, 2);

    ctx.fillStyle = '#a8b8b0';
    ctx.font = `400 28px ${body}`;
    ctx.fillText(t(course.id === L.FINAL_EXAM.id ? 'cert.passedExam' : 'cert.completed'), W / 2, 690);
    ctx.fillStyle = '#e4efe9';
    ctx.font = `700 44px ${ar ? '"Cairo", sans-serif' : '"Inter", sans-serif'}`;
    ctx.fillText(tx(course.title), W / 2, 758);

    // Details row
    const hex4 = () => randomInt(0x10000).toString(16).toUpperCase().padStart(4, '0');
    const certId = `MHK-${hex4()}-${hex4()}`;
    let date;
    try { date = new Date().toLocaleDateString(ar ? 'ar-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }); }
    catch { date = new Date().toISOString().slice(0, 10); }
    const cols = [[t('cert.score'), `${pct}%`], [t('cert.date'), date], [t('cert.id'), certId]];
    if (ar) cols.reverse();
    cols.forEach(([label, value], i) => {
      const x = W / 2 + (i - 1) * 430;
      ctx.fillStyle = 'rgba(0, 255, 156, 0.25)';
      ctx.fillRect(x - 150, 838, 300, 1);
      ctx.fillStyle = '#738479';
      ctx.font = `400 20px ${body}`;
      ctx.fillText(label, x, 878);
      ctx.fillStyle = '#e4efe9';
      ctx.font = label === t('cert.date') ? `600 28px ${body}` : '600 28px "JetBrains Mono", monospace';
      ctx.fillText(value, x, 922);
    });

    ctx.fillStyle = '#738479';
    ctx.font = `400 18px ${body}`;
    ctx.fillText(t('cert.footer'), W / 2, H - 112);

    await new Promise((resolve, reject) => {
      canvas.toBlob(blob => {
        if (!blob) { reject(new Error('Canvas export failed')); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `MHK-certificate-${course.id}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        resolve();
      }, 'image/png');
    });
  }

  function initQuiz() {
    const dlg = $('#modal');
    let qs = null;
    dlg.addEventListener('close', () => { qs = null; });
    const FINAL = L.FINAL_EXAM;
    const findCourse = id => (id === FINAL.id ? FINAL : M.DATA.COURSES.find(c => c.id === id));
    const letters = () => (state.lang === 'ar' ? ['أ', 'ب', 'ج', 'د'] : ['A', 'B', 'C', 'D']);

    const openShell = () => {
      const c = findCourse(qs.id);
      const exam = qs.id === FINAL.id;
      Modal.open({ icon: exam ? FINAL.icon : 'bi-patch-question', kicker: t(exam ? 'qz.examKicker' : 'quiz.kicker'), title: tx(c.title), html: '', accent: exam ? 'var(--amber)' : 'var(--blue)' });
      Modal.body.onclick = onClick;
    };

    const questionHTML = () => {
      const n = qs.items.length;
      const { item, order, from } = qs.items[qs.i];
      const answered = qs.picked !== null;
      const ok = answered && qs.picked === item.answer;
      const opts = tx(item.options);
      return `
        <div class="quiz">
          <div class="quiz-top">
            <span>${escapeHTML(fill(t('quiz.progress'), { i: qs.i + 1, n }))}${from ? ` <span class="quiz-from">· ${escapeHTML(tx(findCourse(from).title))}</span>` : ''}</span>
            <span class="quiz-score"><i class="bi bi-check2-circle" aria-hidden="true"></i> <span dir="ltr">${qs.score}</span></span>
          </div>
          <div class="progress"><span style="width:${(qs.i / n) * 100}%"></span></div>
          <h3 class="quiz-q" id="quiz-q" tabindex="-1">${escapeHTML(tx(item.q))}</h3>
          <div class="quiz-options" role="group" aria-labelledby="quiz-q">
            ${order.map((optIndex, pos) => {
              let cls = '';
              let icon = '';
              if (answered && optIndex === item.answer) { cls = 'is-correct'; icon = '<i class="bi bi-check-circle-fill" aria-hidden="true"></i>'; }
              else if (answered && optIndex === qs.picked) { cls = 'is-wrong'; icon = '<i class="bi bi-x-circle-fill" aria-hidden="true"></i>'; }
              return `<button type="button" class="quiz-opt ${cls}" data-opt="${optIndex}" ${answered ? 'disabled' : ''}>
                <span class="quiz-letter">${letters()[pos]}</span><span class="quiz-text">${escapeHTML(opts[optIndex])}</span>${icon}</button>`;
            }).join('')}
          </div>
          ${answered ? `
          <div class="quiz-explain ${ok ? 'ok' : 'bad'}" id="quiz-explain" tabindex="-1">
            <strong>${escapeHTML(t(ok ? 'quiz.correct' : 'quiz.wrong'))}.</strong> ${escapeHTML(tx(item.explain))}
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary btn-sm" data-qnext><span>${escapeHTML(t(qs.i === n - 1 ? 'quiz.finish' : 'quiz.next'))}</span> <i class="bi bi-arrow-right" aria-hidden="true"></i></button>
          </div>` : ''}
        </div>`;
    };

    const reviewHTML = () => {
      if (!qs.wrong.length) return `<p class="quiz-perfect"><i class="bi bi-stars" aria-hidden="true"></i> ${escapeHTML(t('quiz.perfect'))}</p>`;
      return `
          <details class="quiz-review">
            <summary><i class="bi bi-journal-x" aria-hidden="true"></i><span>${escapeHTML(t('quiz.review'))}</span><span class="quiz-review-n" dir="ltr">${qs.wrong.length}</span></summary>
            <ol>${qs.wrong.map(({ item, picked }) => {
              const opts = tx(item.options);
              return `
              <li>
                <p class="qr-q">${escapeHTML(tx(item.q))}</p>
                <p class="qr-bad"><i class="bi bi-x-circle-fill" aria-hidden="true"></i><span><b>${escapeHTML(t('quiz.yours'))}:</b> ${escapeHTML(opts[picked])}</span></p>
                <p class="qr-ok"><i class="bi bi-check-circle-fill" aria-hidden="true"></i><span><b>${escapeHTML(t('quiz.right'))}:</b> ${escapeHTML(opts[item.answer])}</span></p>
                <p class="qr-why">${escapeHTML(tx(item.explain))}</p>
              </li>`;
            }).join('')}</ol>
          </details>`;
    };

    const resultHTML = () => {
      const n = qs.items.length;
      const pct = Math.round((qs.score / n) * 100);
      const pass = pct >= 80;
      const best = (labState.quiz[qs.id] && labState.quiz[qs.id].best) || pct;
      return `
        <div class="quiz-result">
          <div class="score-ring ${pass ? 'pass' : 'fail'}" style="--p:${pct}"><strong dir="ltr">${pct}%</strong></div>
          <h3 class="quiz-q" id="quiz-result" tabindex="-1">${escapeHTML(fill(t('quiz.result'), { s: qs.score, n, p: pct }))}</h3>
          <p class="modal-lead">${escapeHTML(t(pass ? 'quiz.pass' : 'quiz.fail'))}</p>
          <p class="hint">${escapeHTML(t('quiz.best'))}: <span dir="ltr">${best}%</span></p>
          ${pass ? certFormHTML() : ''}
          ${reviewHTML()}
          <div class="modal-actions">
            <button type="button" class="btn btn-outline btn-sm" data-qretry><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i><span>${escapeHTML(t('quiz.retry'))}</span></button>
            ${qs.id === FINAL.id ? '' : `<button type="button" class="btn btn-ghost btn-sm" data-qback><i class="bi bi-journal-text" aria-hidden="true"></i><span>${escapeHTML(t('quiz.back'))}</span></button>`}
          </div>
        </div>`;
    };

    const certFormHTML = () => `
          <form class="cert-form" id="cert-form" novalidate>
            <label class="field-label" for="cert-name">${escapeHTML(t('quiz.certName'))}</label>
            <input type="text" id="cert-name" class="input" maxlength="40" autocomplete="name" placeholder="${escapeHTML(t('quiz.certNamePh'))}" value="${escapeHTML(defaultCertName)}" aria-describedby="cert-err">
            <p class="field-error" id="cert-err" aria-live="polite"></p>
            <button type="submit" class="btn btn-primary"><i class="bi bi-award" aria-hidden="true"></i><span>${escapeHTML(t('quiz.certBtn'))}</span></button>
            <p class="hint"><i class="bi bi-info-circle" aria-hidden="true"></i> ${escapeHTML(t('quiz.certNote'))}</p>
          </form>`;

    const render = (focusSel = '') => {
      if (!qs) return;
      Modal.body.innerHTML = qs.finished ? resultHTML() : questionHTML();
      Modal.body.scrollTop = 0;
      const form = $('#cert-form', Modal.body);
      if (form) {
        const course = findCourse(qs.id);
        const pct = Math.round((qs.score / qs.items.length) * 100);
        form.addEventListener('submit', e => onCertSubmit(e, course, pct));
      }
      if (focusSel) $(focusSel, Modal.body)?.focus();
    };

    async function onCertSubmit(e, course, pct) {
      e.preventDefault();
      const input = $('#cert-name');
      const name = input.value.trim().replace(/\s+/g, ' ');
      if (name.length < 2 || name.length > 40) {
        $('#cert-err').textContent = t('quiz.certErr');
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        Sound.error();
        return;
      }
      input.removeAttribute('aria-invalid');
      $('#cert-err').textContent = '';
      try {
        await downloadCertificate(course, name, pct);
        Sound.success();
        toast(t('quiz.certDone'), 'bi-award');
      } catch (err) {
        console.error('[MHK] certificate failed:', err);
        toast(t('acc.errGeneric'), 'bi-exclamation-octagon');
      }
    }

    function onClick(e) {
      if (!qs) return;
      const opt = e.target.closest('[data-opt]');
      if (opt && qs.picked === null) {
        qs.picked = Number(opt.dataset.opt);
        const item = qs.items[qs.i].item;
        if (qs.picked === item.answer) { qs.score++; Sound.success(); } else { qs.wrong.push({ item, picked: qs.picked }); Sound.error(); }
        render('#quiz-explain');
        return;
      }
      if (e.target.closest('[data-qnext]')) {
        if (qs.i < qs.items.length - 1) { qs.i++; qs.picked = null; render('#quiz-q'); return; }
        qs.finished = true;
        const pct = Math.round((qs.score / qs.items.length) * 100);
        const prev = labState.quiz[qs.id] || {};
        labState.quiz[qs.id] = { best: Math.max(prev.best || 0, pct), passed: Boolean(prev.passed) || pct >= 80 };
        saveLabs();
        if (pct >= 80) Sound.success();
        render('#quiz-result');
        return;
      }
      if (e.target.closest('[data-qretry]')) { start(qs.id); return; }
      if (e.target.closest('[data-qback]')) { const id = qs.id; qs = null; M.openCourse(id); }
    }

    function start(courseId) {
      const exam = courseId === FINAL.id;
      // The final exam mixes every course bank and remembers where each question came from
      const bank = exam
        ? Object.entries(L.QUIZZES).flatMap(([from, list]) => list.map(item => ({ item, from })))
        : (L.QUIZZES[courseId] || []).map(item => ({ item, from: null }));
      if (!bank.length || !findCourse(courseId)) return;
      const firstOpen = !qs || qs.id !== courseId;
      qs = {
        id: courseId,
        items: shuffle(bank).slice(0, exam ? FINAL.size : bank.length).map(x => ({ ...x, order: shuffle([0, 1, 2, 3]) })),
        i: 0, picked: null, score: 0, finished: false, wrong: []
      };
      if (firstOpen || !dlg.open) openShell();
      render('#quiz-q');
    }

    /* Certificate again later (from the quiz hub), using the best saved score */
    let certFor = null;
    function openCertificate(courseId) {
      const c = findCourse(courseId);
      const r = labState.quiz[courseId];
      if (!c || !r || !r.passed) return;
      qs = null;
      certFor = courseId;
      Modal.open({ icon: 'bi-award', kicker: t('qz.cert'), title: tx(c.title), html: '', accent: 'var(--green)' });
      Modal.body.onclick = null;
      Modal.body.innerHTML = `
        <div class="quiz-result">
          <div class="score-ring pass" style="--p:${r.best}"><strong dir="ltr">${r.best}%</strong></div>
          ${certFormHTML()}
        </div>`;
      $('#cert-form', Modal.body).addEventListener('submit', e => onCertSubmit(e, c, r.best));
      $('#cert-name', Modal.body)?.focus();
    }
    dlg.addEventListener('close', () => { certFor = null; });

    ext.openQuiz = start;
    document.addEventListener('click', e => {
      const q = e.target.closest('[data-open-quiz]');
      if (q) { start(q.dataset.openQuiz); return; }
      const cert = e.target.closest('[data-open-cert]');
      if (cert) openCertificate(cert.dataset.openCert);
    });
    M.registerAction('quiz', id => start(String(id)));
    M.onLangChange(() => {
      if (qs && dlg.open) { openShell(); render(); }
      else if (certFor && dlg.open) openCertificate(certFor);
    });
  }

  /* =======================================================
     6b. QUIZ HUB (quizzes.html): stats, final exam, every course quiz
     ======================================================= */
  function initQuizHub() {
    const hub = $('#quiz-hub');
    if (!hub) return;
    const statsEl = $('#quiz-stats');
    const finalEl = $('#quiz-final');
    const FINAL = L.FINAL_EXAM;
    const courses = M.DATA.COURSES.filter(c => L.QUIZZES[c.id]);
    const bankSize = courses.reduce((sum, c) => sum + L.QUIZZES[c.id].length, 0);
    const result = id => labState.quiz[id] || {};
    const bestOf = r => (typeof r.best === 'number' ? Math.max(0, Math.min(100, Math.round(r.best))) : null);
    const badge = passed => `<span class="qh-badge">${passed ? '<i class="bi bi-patch-check-fill" aria-hidden="true"></i> ' : ''}${escapeHTML(t(passed ? 'qz.passed' : 'qz.notYet'))}</span>`;

    const cardHTML = c => {
      const r = result(c.id);
      const best = bestOf(r);
      const passed = Boolean(r.passed);
      return `
        <article class="card qh-card ${passed ? 'is-passed' : ''}">
          <div class="qh-top">
            <span class="card-icon sm"><i class="bi ${escapeHTML(c.icon)}" aria-hidden="true"></i></span>
            <div class="qh-heading">
              <h3 class="card-title qh-title">${escapeHTML(tx(c.title))}</h3>
              <span class="qh-meta">${escapeHTML(fill(t('qz.questions'), { n: L.QUIZZES[c.id].length }))}</span>
            </div>
            ${badge(passed)}
          </div>
          <div class="qh-best"><span>${escapeHTML(t('qz.best'))}</span><strong dir="ltr">${best === null ? '—' : best + '%'}</strong></div>
          <div class="progress" aria-hidden="true"><span style="width:${best || 0}%"></span></div>
          <div class="qh-actions">
            <button type="button" class="btn ${best === null ? 'btn-primary' : 'btn-outline'} btn-sm" data-open-quiz="${c.id}"><i class="bi ${best === null ? 'bi-play-fill' : 'bi-arrow-counterclockwise'}" aria-hidden="true"></i><span>${escapeHTML(t(best === null ? 'qz.start' : 'qz.retake'))}</span></button>
            ${passed ? `<button type="button" class="btn btn-ghost btn-sm" data-open-cert="${c.id}"><i class="bi bi-award" aria-hidden="true"></i><span>${escapeHTML(t('qz.cert'))}</span></button>` : ''}
            <button type="button" class="btn btn-ghost btn-sm" data-hub-course="${c.id}"><i class="bi bi-journal-text" aria-hidden="true"></i><span>${escapeHTML(t('qz.course'))}</span></button>
          </div>
        </article>`;
    };

    const finalHTML = () => {
      const r = result(FINAL.id);
      const best = bestOf(r);
      const passed = Boolean(r.passed);
      return `
        <article class="card qf-card ${passed ? 'is-passed' : ''}">
          <span class="qf-icon" aria-hidden="true"><i class="bi ${FINAL.icon}"></i></span>
          <div class="qf-body">
            <span class="qf-kicker">${escapeHTML(t('qz.examKicker'))}</span>
            <h2 class="qf-title">${escapeHTML(tx(FINAL.title))}</h2>
            <p class="qf-text">${escapeHTML(fill(t('qz.examText'), { n: Math.min(FINAL.size, bankSize) }))}</p>
            <div class="qf-meta">${badge(passed)}<span class="qf-best">${escapeHTML(t('qz.best'))}: <strong dir="ltr">${best === null ? '—' : best + '%'}</strong></span></div>
          </div>
          <div class="qf-actions">
            <button type="button" class="btn ${best === null ? 'btn-primary' : 'btn-outline'}" data-open-quiz="${FINAL.id}"><i class="bi ${best === null ? 'bi-play-fill' : 'bi-arrow-counterclockwise'}" aria-hidden="true"></i><span>${escapeHTML(t(best === null ? 'qz.examStart' : 'qz.examRetake'))}</span></button>
            ${passed ? `<button type="button" class="btn btn-ghost" data-open-cert="${FINAL.id}"><i class="bi bi-award" aria-hidden="true"></i><span>${escapeHTML(t('qz.cert'))}</span></button>` : ''}
          </div>
        </article>`;
    };

    const statsHTML = () => {
      const tried = courses.map(c => bestOf(result(c.id))).filter(b => b !== null);
      const passed = courses.filter(c => result(c.id).passed).length;
      const avg = tried.length ? Math.round(tried.reduce((sum, b) => sum + b, 0) / tried.length) : null;
      const certs = passed + (result(FINAL.id).passed ? 1 : 0);
      const tiles = [
        ['bi-patch-check', `${passed}/${courses.length}`, 'qz.stPassed', courses.length ? (passed / courses.length) * 100 : 0],
        ['bi-graph-up-arrow', avg === null ? '—' : avg + '%', 'qz.stAvg', avg || 0],
        ['bi-award', `${certs}/${courses.length + 1}`, 'qz.stCerts', (certs / (courses.length + 1)) * 100],
        ['bi-collection', String(bankSize), 'qz.stBank', 100]
      ];
      return tiles.map(([icon, value, key, pct]) => `
          <li class="qs-tile">
            <i class="bi ${icon}" aria-hidden="true"></i>
            <strong dir="ltr">${escapeHTML(value)}</strong>
            <span>${escapeHTML(t(key))}</span>
            <span class="qs-bar" aria-hidden="true"><span style="width:${Math.round(pct)}%"></span></span>
          </li>`).join('');
    };

    const render = () => {
      if (statsEl) statsEl.innerHTML = statsHTML();
      if (finalEl) finalEl.innerHTML = finalHTML();
      hub.innerHTML = courses.map(cardHTML).join('');
    };
    hub.addEventListener('click', e => {
      const b = e.target.closest('[data-hub-course]');
      if (b) M.openCourse(b.dataset.hubCourse);
    });
    render();
    changeListeners.push(render);
    refreshers.push(render);
    M.onLangChange(render);
  }

  /* =======================================================
     6c. HOME: "your progress" card (lessons, quizzes, flags, next lesson)
     ======================================================= */
  function initResume() {
    const box = $('#resume');
    if (!box) return;
    const COURSES = M.DATA.COURSES;
    const quizIds = COURSES.filter(c => L.QUIZZES[c.id]).map(c => c.id);
    const total = COURSES.reduce((sum, c) => sum + c.lessons.en.length, 0);
    const title = $('#resume-title', box);
    const sub = $('#resume-sub', box);
    const actions = $('#resume-actions', box);
    const stats = $('#resume-stats', box);
    const ring = $('#resume-ring', box);
    const btn = (href, cls, icon, key) => `<a href="${href}" class="btn ${cls}"><i class="bi ${icon}" aria-hidden="true"></i><span>${escapeHTML(t(key))}</span></a>`;

    const render = () => {
      const progress = M.getProgress();
      const doneOf = c => (progress[c.id] || []).length;
      const done = COURSES.reduce((sum, c) => sum + doneOf(c), 0);
      const passed = quizIds.filter(id => labState.quiz[id] && labState.quiz[id].passed).length;
      // Next lesson: a course already started first, otherwise the first course not finished yet
      const course = COURSES.find(c => doneOf(c) > 0 && doneOf(c) < c.lessons.en.length) ||
        (done ? COURSES.find(c => doneOf(c) < c.lessons.en.length) : null);
      const lesson = course ? course.lessons.en.findIndex((_, i) => !(progress[course.id] || []).includes(i)) : -1;
      const mode = !done ? 'new' : course ? 'resume' : 'done';
      const pct = total ? Math.round((done / total) * 100) : 0;

      title.textContent = t({ new: 'home.resumeNewT', resume: 'home.resumeT', done: 'home.resumeDoneT' }[mode]);
      if (mode === 'resume') {
        sub.innerHTML = `${escapeHTML(t('home.resume'))} <strong>${escapeHTML(fill(t('home.lessonLabel'), { course: tx(course.title), n: lesson + 1, lesson: tx(course.lessons)[lesson] }))}</strong>`;
        actions.innerHTML = `<button type="button" class="btn btn-primary" data-resume="${course.id}:${lesson}"><i class="bi bi-play-circle" aria-hidden="true"></i><span>${escapeHTML(t('home.resumeBtn'))}</span></button>` +
          btn('academy.html', 'btn-ghost', 'bi-mortarboard', 'home.allCourses');
      } else if (mode === 'done') {
        sub.textContent = t('home.resumeDone');
        actions.innerHTML = btn('quizzes.html#quiz-final', 'btn-primary', 'bi-trophy', 'home.examBtn') + btn('academy.html', 'btn-ghost', 'bi-mortarboard', 'home.allCourses');
      } else {
        sub.textContent = t('home.resumeNew');
        actions.innerHTML = btn('fundamentals.html', 'btn-primary', 'bi-play-circle', 'home.ctaBtn') + btn('academy.html#paths', 'btn-ghost', 'bi-signpost-split', 'home.pathBtn');
      }
      ring.style.setProperty('--p', pct);
      ring.classList.toggle('pass', pct === 100);
      $('strong', ring).textContent = pct + '%';
      stats.innerHTML = [
        ['bi-journal-check', done, total, 'home.stLessons'],
        ['bi-patch-check', passed, quizIds.length, 'home.stQuizzes'],
        ['bi-flag', labState.ctf.length, L.CTF.length, 'home.stFlags']
      ].map(([icon, n, of, key]) => `
            <li>
              <i class="bi ${icon}" aria-hidden="true"></i>
              <span class="resume-stat-label">${escapeHTML(t(key))}</span>
              <strong dir="ltr">${n}<small>/${of}</small></strong>
              <span class="qs-bar" aria-hidden="true"><span style="width:${of ? Math.round((n / of) * 100) : 0}%"></span></span>
            </li>`).join('');
    };

    box.addEventListener('click', e => {
      const b = e.target.closest('[data-resume]');
      if (b) M.openSection('academy', 'course', b.dataset.resume);
    });
    render();
    ext.progressListeners.push(render);
    changeListeners.push(render);
    refreshers.push(render);
    M.onLangChange(render);
  }

  /* =======================================================
     7. GLOSSARY
     ======================================================= */
  function initGlossary() {
    const grid = $('#glossary-grid');
    if (!grid) return null;
    const filters = $('#glossary-filters');
    const search = $('#glossary-search');
    const spot = $('#glossary-spotlight');
    let cat = 'all';
    let query = '';
    // Term of the day: everyone sees the same term on the same day
    let spotIndex = Math.floor(Date.now() / 86400000) % L.GLOSSARY.length;

    const name = g => (state.lang === 'ar' ? g.ar : g.en);
    const refHref = ref => { const [page, sec] = ref.split('#'); return `${page}#${state.lang}-${sec}`; };
    const more = g => (g.ref ? `<a class="term-more" href="${refHref(g.ref)}"><span>${escapeHTML(t('gl.more'))}</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>` : '');
    const syncUrl = () => {
      try {
        const url = new URL(location.href);
        if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
        history.replaceState(history.state, '', url);
      } catch { /* the address bar simply stays as it is */ }
    };

    const renderFilters = () => {
      const count = key => (key === 'all' ? L.GLOSSARY.length : L.GLOSSARY.filter(g => g.cat === key).length);
      const chips = [['all', t('ui.all')], ...Object.entries(L.GLOSSARY_CATS).map(([key, label]) => [key, tx(label)])];
      filters.innerHTML = chips.map(([key, label]) =>
        `<button type="button" class="chip ${key === cat ? 'is-active' : ''}" data-filter="${key}" aria-pressed="${key === cat}">${escapeHTML(label)} <span class="chip-count" dir="ltr">${count(key)}</span></button>`).join('');
    };

    const renderSpot = () => {
      if (!spot) return;
      const g = L.GLOSSARY[spotIndex];
      spot.innerHTML = `
        <article class="term-spot cat-${g.cat}">
          <div class="term-spot-head">
            <span class="term-spot-kicker"><i class="bi bi-stars" aria-hidden="true"></i>${escapeHTML(t('gl.spot'))}</span>
            <span class="term-cat">${escapeHTML(tx(L.GLOSSARY_CATS[g.cat]))}</span>
          </div>
          <h2 class="term-spot-name"><span class="term-en" lang="en" dir="ltr">${escapeHTML(g.en)}</span><span class="term-ar" lang="ar" dir="rtl">${escapeHTML(g.ar)}</span></h2>
          <p class="term-spot-def">${escapeHTML(tx(g.def))}</p>
          <div class="term-spot-actions">
            ${more(g)}
            <button type="button" class="btn btn-ghost btn-sm" data-spot-next><i class="bi bi-shuffle" aria-hidden="true"></i><span>${escapeHTML(t('gl.another'))}</span></button>
          </div>
        </article>`;
    };

    const render = () => {
      const q = M.norm(query);
      const lang = state.lang === 'ar' ? 'ar' : 'en';
      // Terms whose name matches come before terms that only match in the definition
      const rank = g => (q && !M.norm(`${g.en} ${g.ar}`).includes(q) ? 1 : 0);
      const items = L.GLOSSARY.filter(g => (cat === 'all' || g.cat === cat) &&
        (!q || M.norm([g.en, g.ar, g.def.en, g.def.ar].join(' ')).includes(q)))
        .sort((a, b) => rank(a) - rank(b) || name(a).localeCompare(name(b), lang, { sensitivity: 'base' }));
      grid.innerHTML = items.map(g => `
        <article class="term-card cat-${g.cat}">
          <span class="term-cat">${escapeHTML(tx(L.GLOSSARY_CATS[g.cat]))}</span>
          <h3 class="term-name">
            <span class="term-en" lang="en" dir="ltr">${M.highlight(g.en, query)}</span>
            <span class="term-ar" lang="ar" dir="rtl">${M.highlight(g.ar, query)}</span>
          </h3>
          <p class="term-def">${M.highlight(tx(g.def), query)}</p>
          ${more(g)}
        </article>`).join('');
      $('#glossary-empty').hidden = items.length > 0;
      $('#glossary-count').textContent = `${items.length} / ${L.GLOSSARY.length} ${t('gl.count')}`;
    };

    M.setupChips(filters, value => { cat = value; render(); });
    search.addEventListener('input', M.debounce(e => { query = e.target.value; render(); syncUrl(); }, 120));
    spot?.addEventListener('click', e => {
      if (!e.target.closest('[data-spot-next]')) return;
      let next = randomInt(L.GLOSSARY.length - 1);
      if (next >= spotIndex) next++;
      spotIndex = next;
      renderSpot();
      $('[data-spot-next]', spot)?.focus();
    });
    M.onLangChange(() => { renderFilters(); renderSpot(); render(); });

    // glossary.html?q=SIEM opens the page already filtered (shareable links)
    let fromUrl = '';
    try { fromUrl = new URLSearchParams(location.search).get('q') || ''; } catch { fromUrl = ''; }
    if (fromUrl) { query = fromUrl.slice(0, 80); search.value = query; }
    renderFilters();
    renderSpot();
    render();

    const api = {
      show(term) {
        cat = 'all';
        query = String(term || '');
        search.value = query;
        renderFilters();
        render();
        syncUrl();
      }
    };
    M.registerAction('glossary', term => api.show(term));
    return api;
  }

  /* =======================================================
     8. PRIVACY POLICY + "delete my data"
     ======================================================= */
  function initPrivacy() {
    const savedKeys = () => {
      const keys = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('mhk:')) keys.push(k.slice(4));
        }
      } catch { /* storage blocked */ }
      return keys.sort();
    };

    const open = () => {
      const keys = savedKeys();
      const sections = L.PRIVACY[state.lang] || L.PRIVACY.en;
      const body = Modal.open({
        icon: 'bi-shield-lock',
        kicker: t('privacy.kicker'),
        title: t('privacy.title'),
        html: `
          <p class="hint"><i class="bi bi-calendar3" aria-hidden="true"></i> ${escapeHTML(t('privacy.updated'))}</p>
          <div class="privacy-list">
            ${sections.map(s => `
            <section class="privacy-item">
              <span class="card-icon sm"><i class="bi ${s.icon}" aria-hidden="true"></i></span>
              <div><h3 class="privacy-title">${escapeHTML(s.title)}</h3><p>${escapeHTML(s.text)}</p></div>
            </section>`).join('')}
          </div>
          <h3 class="sub-title">${escapeHTML(t('privacy.stored'))}</h3>
          ${keys.length ? `<ul class="storage-list">${keys.map(k => `<li><code dir="ltr">mhk:${escapeHTML(k)}</code><span>${escapeHTML(tx(L.STORAGE_LABELS[k]) || '')}</span></li>`).join('')}</ul>`
            : `<p class="hint">${escapeHTML(t('privacy.none'))}</p>`}
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-open-backup><i class="bi bi-cloud-arrow-down" aria-hidden="true"></i><span>${escapeHTML(t('bk.short'))}</span></button>
            <button type="button" class="btn btn-danger btn-sm" data-clear ${keys.length ? '' : 'disabled'}><i class="bi bi-trash3" aria-hidden="true"></i><span>${escapeHTML(t('privacy.clear'))}</span></button>
          </div>`
      });
      let armed = false;
      body.onclick = e => {
        const btn = e.target.closest('[data-clear]');
        if (!btn) return;
        if (!armed) {
          armed = true;
          btn.classList.add('is-armed');
          $('span', btn).textContent = t('privacy.confirm');
          return;
        }
        try { savedKeys().forEach(k => localStorage.removeItem('mhk:' + k)); } catch { /* storage blocked */ }
        btn.disabled = true;
        toast(t('privacy.cleared'), 'bi-trash3');
        setTimeout(() => location.reload(), 1300);
      };
    };

    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-privacy]')) { e.preventDefault(); open(); }
    });
    return { open };
  }

  /* =======================================================
     10. PROGRESS BACKUP (download a file, restore it on any device)
     Progress lives only in this browser. A backup is a small JSON
     file made in the browser and saved on the learner's device;
     nothing is uploaded. Restoring treats the file as untrusted:
     every value is checked against the real courses, quizzes and
     challenges, then merged with what is already here (lessons and
     flags are combined, the best quiz score wins), so it never
     deletes progress.
     ======================================================= */
  function initBackup() {
    const KIND = 'cyber-security-mhk-progress';
    const VERSION = 1;
    const MAX_BYTES = 256 * 1024;
    const COURSES = M.DATA.COURSES;
    const quizIds = new Set([...COURSES.filter(c => L.QUIZZES[c.id]).map(c => c.id), L.FINAL_EXAM.id]);
    const asObject = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

    /* Keeps only values that match the site's real data. */
    function clean(raw) {
      const src = asObject(raw);
      const prog = asObject(src.progress);
      const progress = {};
      COURSES.forEach(c => {
        const list = Array.isArray(prog[c.id]) ? prog[c.id] : [];
        progress[c.id] = [...new Set(list.filter(i => Number.isInteger(i) && i >= 0 && i < c.lessons.en.length))].sort((x, y) => x - y);
      });
      const quiz = {};
      const qz = asObject(src.quiz);
      Object.keys(qz).forEach(id => {
        if (!quizIds.has(id)) return;
        const q = asObject(qz[id]);
        const best = Math.round(Number(q.best));
        if (!Number.isFinite(best)) return;
        const score = Math.min(100, Math.max(0, best));
        quiz[id] = { best: score, passed: q.passed === true || score >= 80 };
      });
      const ctf = Array.isArray(src.ctf) ? [...new Set(src.ctf.filter(id => typeof id === 'string' && ctfIds.has(id)))] : [];
      return { progress, quiz, ctf };
    }

    function merge(a, b) {
      const progress = {};
      COURSES.forEach(c => { progress[c.id] = [...new Set([...a.progress[c.id], ...b.progress[c.id]])].sort((x, y) => x - y); });
      const quiz = {};
      new Set([...Object.keys(a.quiz), ...Object.keys(b.quiz)]).forEach(id => {
        const x = a.quiz[id] || {}, y = b.quiz[id] || {};
        quiz[id] = { best: Math.max(x.best || 0, y.best || 0), passed: Boolean(x.passed || y.passed) };
      });
      return { progress, quiz, ctf: [...new Set([...a.ctf, ...b.ctf])] };
    }

    const local = () => clean({ progress: M.getProgress(), quiz: labState.quiz, ctf: labState.ctf });
    const counts = s => ({
      lessons: COURSES.reduce((sum, c) => sum + s.progress[c.id].length, 0),
      quizzes: Object.values(s.quiz).filter(q => q.passed).length,
      flags: s.ctf.length
    });
    const TOTAL = {
      lessons: COURSES.reduce((sum, c) => sum + c.lessons.en.length, 0),
      quizzes: quizIds.size,
      flags: ctfIds.size
    };
    const ROWS = [['lessons', 'bi-journal-check', 'bk.lessons'], ['quizzes', 'bi-patch-check', 'bk.quizzes'], ['flags', 'bi-flag', 'bk.flags']];
    const hasAny = s => COURSES.some(c => s.progress[c.id].length > 0) || Object.keys(s.quiz).length > 0 || s.ctf.length > 0;
    const dateText = d => {
      try { return d.toLocaleDateString(state.lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }); }
      catch { return d.toISOString().slice(0, 10); }
    };

    const statsHTML = (now, before) => `<ul class="bk-stats">${ROWS.map(([key, icon, label]) => {
      const gain = before ? now[key] - before[key] : 0;
      return `<li><i class="bi ${icon}" aria-hidden="true"></i><strong dir="ltr">${now[key]}<small> / ${TOTAL[key]}</small></strong>`
        + `<span>${escapeHTML(t(label))}</span>${gain > 0 ? `<em class="bk-gain" dir="ltr">+${gain}</em>` : ''}</li>`;
    }).join('')}</ul>`;

    function download() {
      const data = local();
      if (!hasAny(data)) return;
      const now = new Date();
      const file = { kind: KIND, version: VERSION, site: 'CYBER SECURITY MHK', created: now.toISOString(), ...data };
      const blob = new Blob([JSON.stringify(file, null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cyber-security-mhk-progress-${now.toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast(t('bk.saved'), 'bi-download');
    }

    /* Reads a chosen file. Resolves to { data, date } or { error: key }. */
    async function read(fileObj) {
      if (!fileObj) return { error: 'bk.errRead' };
      if (fileObj.size > MAX_BYTES) return { error: 'bk.errSize' };
      let text;
      try { text = await fileObj.text(); } catch { return { error: 'bk.errRead' }; }
      let raw;
      try { raw = JSON.parse(text); } catch { return { error: 'bk.errType' }; }
      raw = asObject(raw);
      if (raw.kind !== KIND || !Number.isInteger(raw.version) || raw.version < 1) return { error: 'bk.errType' };
      if (raw.version > VERSION) return { error: 'bk.errNewer' };
      const data = clean(raw);
      if (!hasAny(data)) return { error: 'bk.errEmpty' };
      const created = new Date(typeof raw.created === 'string' ? raw.created : NaN);
      return { data, date: Number.isNaN(created.getTime()) ? null : created };
    }

    function apply(incoming) {
      const next = merge(local(), incoming);
      try {
        localStorage.setItem('mhk:progress', JSON.stringify(next.progress));
        localStorage.setItem('mhk:quiz', JSON.stringify(next.quiz));
        localStorage.setItem('mhk:ctf', JSON.stringify(next.ctf));
      } catch { return false; }
      safe('restore progress', () => M.setProgress(next.progress));
      labState.quiz = next.quiz;
      labState.ctf = next.ctf;
      saveLabs();   // tells the optional server (if signed in) about the restored progress
      return true;
    }

    function open() {
      const here = local();
      const mine = counts(here);
      const empty = !hasAny(here);
      const body = Modal.open({
        icon: 'bi-cloud-arrow-down',
        kicker: t('bk.kicker'),
        title: t('bk.title'),
        html: `
          <p class="bk-intro">${escapeHTML(t('bk.intro'))}</p>
          <h3 class="sub-title">${escapeHTML(t('bk.here'))}</h3>
          ${statsHTML(mine)}
          ${empty ? `<p class="hint bk-empty"><i class="bi bi-info-circle" aria-hidden="true"></i> ${escapeHTML(t('bk.empty'))}</p>` : ''}
          <div class="modal-actions bk-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-bk-pick><i class="bi bi-upload" aria-hidden="true"></i><span>${escapeHTML(t('bk.restore'))}</span></button>
            <button type="button" class="btn btn-primary btn-sm" data-bk-download ${empty ? 'disabled' : ''}><i class="bi bi-download" aria-hidden="true"></i><span>${escapeHTML(t('bk.download'))}</span></button>
          </div>
          <input type="file" accept=".json,application/json" hidden data-bk-file>
          <div class="bk-result" data-bk-result role="status" aria-live="polite"></div>
          <p class="hint bk-note"><i class="bi bi-shield-lock" aria-hidden="true"></i> ${escapeHTML(t('bk.note'))}</p>`
      });
      const input = $('[data-bk-file]', body);
      const result = $('[data-bk-result]', body);
      let pending = null;

      const showError = key => {
        pending = null;
        result.innerHTML = `<p class="bk-error"><i class="bi bi-exclamation-triangle" aria-hidden="true"></i> ${escapeHTML(t(key))}</p>`;
      };

      input.addEventListener('change', async () => {
        const fileObj = input.files && input.files[0];
        input.value = '';   // choosing the same file again still fires "change"
        if (!fileObj) return;
        const res = await read(fileObj);
        if (res.error) { showError(res.error); return; }
        const current = local();
        const merged = merge(current, res.data);
        const before = counts(current);
        const after = counts(merged);
        const gained = JSON.stringify(merged) !== JSON.stringify(current);   // new lessons, flags or a better score
        pending = gained ? res.data : null;
        result.innerHTML = `
          <div class="bk-preview">
            <p class="bk-file"><i class="bi bi-file-earmark-check" aria-hidden="true"></i> <strong>${escapeHTML(res.date ? fill(t('bk.from'), { date: dateText(res.date) }) : t('bk.fileOk'))}</strong></p>
            ${gained ? `<h3 class="sub-title">${escapeHTML(t('bk.after'))}</h3>${statsHTML(after, before)}
            <div class="modal-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-bk-cancel><span>${escapeHTML(t('bk.cancel'))}</span></button>
              <button type="button" class="btn btn-primary btn-sm" data-bk-apply><i class="bi bi-arrow-repeat" aria-hidden="true"></i><span>${escapeHTML(t('bk.apply'))}</span></button>
            </div>` : `<p class="hint">${escapeHTML(t('bk.nothingNew'))}</p>`}
          </div>`;
        const applyBtn = $('[data-bk-apply]', result);
        if (applyBtn) applyBtn.focus();
      });

      body.onclick = e => {
        if (e.target.closest('[data-bk-download]')) { download(); return; }
        if (e.target.closest('[data-bk-pick]')) { input.click(); return; }
        if (e.target.closest('[data-bk-cancel]')) { pending = null; result.innerHTML = ''; return; }
        const btn = e.target.closest('[data-bk-apply]');
        if (btn && pending) {
          if (!apply(pending)) { showError('bk.errStorage'); return; }
          btn.disabled = true;
          toast(t('bk.done'), 'bi-check2-circle');
          setTimeout(() => location.reload(), 1300);
        }
      };
    }

    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-backup]')) { e.preventDefault(); open(); }
    });
    return { open };
  }

  /* =======================================================
     9. GLOBAL SEARCH ENTRIES
     ======================================================= */
  function registerSearch(tabs, glossary, privacy, backup) {
    const both = key => `${I18N.en[key] || ''} ${I18N.ar[key] || ''}`;
    const goLab = index => () => M.openSection('security-lab', 'labTab', index);
    ext.searchProviders.push(() => {
      const items = [];
      [['pw.tab', 'bi-key', 'password strength generator'], ['cx.tab', 'bi-lock', 'caesar base64 hex sha-256 hash encryption encoding'],
        ['ph.tab', 'bi-envelope-exclamation', 'phishing email game']]
        .forEach(([key, icon, extra], i) => items.push({ type: 'search.lab', icon, title: t(key), sub: t('seclab.title'), terms: `${both(key)} ${extra}`, go: goLab(i) }));
      items.push({ type: 'search.lab', icon: 'bi-flag', title: t('ctf.tab'), sub: t('nav.ctf'), terms: `${both('ctf.tab')} ${both('nav.ctf')} ctf capture the flag challenge`, go: () => M.openSection('ctf') });
      L.CTF.forEach(c => items.push({ type: 'search.challenge', icon: c.icon, title: tx(c.title), sub: tx(c.cat), terms: `${c.title.en} ${c.title.ar} ${c.cat.en} ${c.cat.ar}`, go: () => M.openSection('ctf', 'ctf', c.id) }));
      L.GLOSSARY.forEach(g => items.push({
        type: 'search.term', icon: 'bi-book', title: state.lang === 'ar' ? g.ar : g.en, sub: tx(g.def),
        terms: `${g.en} ${g.ar}`, go: () => M.openSection('glossary', 'glossary', g.en)
      }));
      items.push({ type: 'search.section', icon: 'bi-book', title: t('gl.title'), sub: '#glossary', terms: both('gl.title') + ' glossary', go: () => M.openSection('glossary') });
      items.push({ type: 'search.section', icon: 'bi-shield-lock', title: t('privacy.title'), sub: t('privacy.kicker'), terms: both('privacy.title') + ' privacy data', go: () => privacy.open() });
      items.push({ type: 'search.section', icon: 'bi-cloud-arrow-down', title: t('bk.title'), sub: t('bk.kicker'), terms: `${both('bk.title')} ${both('bk.link')} backup restore export import save progress file`, go: () => backup.open() });
      return items;
    });
  }

  /* =======================================================
     INIT + small API for assets/server-sync.js
     ======================================================= */
  safe('theme', initTheme);
  const tabs = safe('security lab tabs', initLabTabs) || { select() {} };
  safe('password checker', initPassword);
  safe('crypto lab', initCrypto);
  safe('phishing game', initPhishing);
  safe('ctf', initCTF);
  safe('quiz', initQuiz);
  safe('quiz hub', initQuizHub);
  safe('home progress', initResume);
  const glossary = safe('glossary', initGlossary) || { show() {} };
  const privacy = safe('privacy', initPrivacy) || { open() {} };
  const backup = safe('backup', initBackup) || { open() {} };
  safe('search entries', () => registerSearch(tabs, glossary, privacy, backup));
  safe('lab reveal', () => M.observeReveal(document));

  window.MHK_LABS = Object.freeze({
    sha256,
    exportState,
    importState(data) {
      if (!data || typeof data !== 'object') return;
      if (data.quiz && typeof data.quiz === 'object' && !Array.isArray(data.quiz)) labState.quiz = { ...data.quiz };
      if (Array.isArray(data.ctf)) labState.ctf = data.ctf.filter(id => ctfIds.has(id));
      store.set('quiz', labState.quiz);
      store.set('ctf', labState.ctf);
      refreshers.forEach(fn => safe('labs refresh', fn));
    },
    onChange: fn => changeListeners.push(fn),
    setCertificateName: name => { defaultCertName = String(name || '').slice(0, 40); }
  });
})();
