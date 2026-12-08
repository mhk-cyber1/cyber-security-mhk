/* =========================================================
   CYBER SECURITY MHK — script.js
   Vanilla JavaScript (ES6+). No frameworks.
   All dashboard values, events and terminal output are
   simulated locally in the browser for education only.
   ========================================================= */
(() => {
  'use strict';

  const DATA = window.MHK_DATA;
  if (!DATA) {
    console.error('[MHK] assets/data.js failed to load — interactive features are disabled.');
    document.getElementById('loader')?.remove();
    document.body.classList.remove('is-loading');
    return;
  }
  const { I18N, TOPICS, HACK_MODULES, TOOL_CATEGORIES, TOOLS, NET_CONCEPTS, NET_NODES, NET_LINKS, COURSES, DASH, TERMINAL } = DATA;

  // Content may now be hidden for reveal animations (the loader covers the page).
  document.documentElement.classList.add('js');

  /* =======================================================
     1. UTILITIES
     ======================================================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const randInt = (min, max) => Math.floor(rand(min, max + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const pad = n => String(n).padStart(2, '0');
  const fmtNum = n => Math.round(n).toLocaleString('en-US');
  const escapeHTML = str => String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const escapeRegExp = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const norm = str => String(str).toLowerCase().trim();
  const debounce = (fn, ms = 180) => { let id; return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); }; };
  const rafThrottle = fn => { let queued = false; return (...args) => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; fn(...args); }); }; };
  const timeNow = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Safe localStorage wrapper (private mode / blocked storage never breaks the page) */
  const store = {
    get(key, fallback) {
      try { const raw = localStorage.getItem('mhk:' + key); return raw === null ? fallback : JSON.parse(raw); }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('mhk:' + key, JSON.stringify(value)); } catch { /* storage unavailable */ }
    }
  };

  /* Runs a module and logs (instead of throwing) if it fails, so one bug never breaks the page */
  const safe = (name, fn) => {
    try { return fn(); } catch (err) { console.error(`[MHK] ${name} failed:`, err); return undefined; }
  };

  /* =======================================================
     2. STATE
     ======================================================= */
  const osReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Each page is built in one language (root = English, ar/ = Arabic). Only 404.html picks its language at runtime.
  const RUNTIME_LANG = document.documentElement.dataset.langMode === 'runtime';
  const SITE_ROOT = document.documentElement.dataset.root || '';   // "../" on ar/ pages
  const storedMotion = store.get('reducedMotion', null);
  const state = {
    lang: RUNTIME_LANG
      ? store.get('lang', (navigator.language || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en')
      : (document.documentElement.lang === 'ar' ? 'ar' : 'en'),
    sound: store.get('sound', false),
    reducedMotion: storedMotion === null ? osReduce.matches : storedMotion,
    topicFilter: 'all',
    toolFilter: 'all',
    toolQuery: '',
    courseFilter: 'all',
    courseQuery: '',
    hackTab: 0,
    conceptTab: 0,
    selectedNode: null
  };
  if (!I18N[state.lang]) state.lang = 'en';

  const langListeners = [];
  const motionListeners = [];
  const onLangChange = fn => langListeners.push(fn);
  const onMotionChange = fn => motionListeners.push(fn);

  /* =======================================================
     3. INTERNATIONALISATION (EN / AR + RTL / LTR)
     ======================================================= */
  const t = key => {
    const dict = I18N[state.lang];
    if (dict && dict[key] !== undefined) return dict[key];
    return I18N.en[key] !== undefined ? I18N.en[key] : key;
  };
  /* Picks the current language from a { en, ar } object; returns other values unchanged */
  const tx = value => (value && typeof value === 'object' && !Array.isArray(value) && 'en' in value)
    ? (value[state.lang] !== undefined ? value[state.lang] : value.en)
    : value;

  function applyStaticTranslations() {
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    const titleKey = html.dataset.titleKey;
    document.title = titleKey && titleKey !== 'meta.title' ? `${t(titleKey)} — CYBER SECURITY MHK` : t('meta.title');
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    $$('.glitch').forEach(el => { el.dataset.text = el.textContent; });
    const label = $('#lang-label');
    if (label) { label.textContent = t('ui.langLabel'); label.lang = state.lang === 'ar' ? 'en' : 'ar'; }
    html.classList.remove('i18n-wait');
  }

  function setLanguage(lang) {
    if (!I18N[lang] || lang === state.lang) return;
    store.set('lang', lang);
    // Normal pages: open the same page in the other language (topic anchors are prefixed en-/ar-)
    const alt = document.documentElement.dataset.alt;
    if (!RUNTIME_LANG && alt) {
      location.href = alt + location.search + location.hash.replace(/^#(en|ar)-/, `#${lang}-`);
      return;
    }
    state.lang = lang;
    document.body.classList.remove('lang-switch');
    void document.body.offsetWidth; // restart the fade animation
    document.body.classList.add('lang-switch');
    applyStaticTranslations();
    langListeners.forEach(fn => safe('language listener', fn));
    toast(t('toast.lang'), 'bi-translate');
  }

  /* =======================================================
     4. SOUND EFFECTS (Web Audio — generated, no audio files)
     ======================================================= */
  const Sound = (() => {
    let ctx = null;
    const ensure = () => {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    };
    const tone = (freq, dur, type, vol) => {
      if (!state.sound) return;
      const c = ensure();
      if (!c) return;
      try {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime);
        gain.gain.setValueAtTime(vol, c.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
        osc.connect(gain).connect(c.destination);
        osc.start();
        osc.stop(c.currentTime + dur + 0.02);
      } catch { /* audio not available */ }
    };
    return {
      click: () => tone(1250, 0.05, 'square', 0.02),
      key: () => tone(randInt(520, 760), 0.025, 'square', 0.012),
      open: () => tone(540, 0.09, 'triangle', 0.04),
      error: () => tone(170, 0.16, 'sawtooth', 0.03),
      success: () => { tone(660, 0.09, 'sine', 0.05); setTimeout(() => tone(990, 0.14, 'sine', 0.05), 90); }
    };
  })();

  /* =======================================================
     5. TOASTS
     ======================================================= */
  function toast(message, icon = 'bi-info-circle') {
    const region = $('#toast-region');
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<i class="bi ${icon}" aria-hidden="true"></i><span></span>`;
    el.querySelector('span').textContent = message;
    region.appendChild(el);
    while (region.children.length > 3) region.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 350);
    }, 2600);
  }

  /* =======================================================
     6. MOTION & SOUND PREFERENCES
     ======================================================= */
  function applyMotion() {
    const html = document.documentElement;
    html.classList.toggle('reduce-motion', state.reducedMotion);
    html.classList.toggle('force-motion', !state.reducedMotion);
    $$('.js-motion-toggle').forEach(btn => {
      btn.setAttribute('aria-pressed', String(!state.reducedMotion));
      const icon = $('i', btn);
      if (icon) icon.className = 'bi ' + (state.reducedMotion ? 'bi-pause-circle' : 'bi-magic');
    });
    motionListeners.forEach(fn => safe('motion listener', fn));
  }

  function applySound() {
    $$('.js-sound-toggle').forEach(btn => {
      btn.setAttribute('aria-pressed', String(state.sound));
      const icon = $('i', btn);
      if (icon) icon.className = 'bi ' + (state.sound ? 'bi-volume-up' : 'bi-volume-mute');
    });
  }

  function initPreferences() {
    $$('.js-motion-toggle').forEach(btn => btn.addEventListener('click', () => {
      state.reducedMotion = !state.reducedMotion;
      store.set('reducedMotion', state.reducedMotion);
      applyMotion();
      toast(t(state.reducedMotion ? 'toast.motionOff' : 'toast.motionOn'), state.reducedMotion ? 'bi-pause-circle' : 'bi-magic');
    }));
    $$('.js-sound-toggle').forEach(btn => btn.addEventListener('click', () => {
      state.sound = !state.sound;
      store.set('sound', state.sound);
      applySound();
      Sound.success();
      toast(t(state.sound ? 'toast.soundOn' : 'toast.soundOff'), state.sound ? 'bi-volume-up' : 'bi-volume-mute');
    }));
    $('#lang-btn')?.addEventListener('click', e => { e.preventDefault(); setLanguage(state.lang === 'ar' ? 'en' : 'ar'); });

    // Follow the OS setting live unless the visitor chose explicitly.
    const onOsChange = e => {
      if (store.get('reducedMotion', null) !== null) return;
      state.reducedMotion = e.matches;
      applyMotion();
    };
    if (osReduce.addEventListener) osReduce.addEventListener('change', onOsChange);

    applyMotion();
    applySound();
  }

  /* =======================================================
     7. ANIMATION LOOP HELPER
     Runs only while the element is visible, the tab is
     active and animations are allowed (saves CPU/battery).
     ======================================================= */
  function createLoop(step, { fps = 60, element = null } = {}) {
    let frameId = 0;
    let running = false;
    let last = 0;
    let visible = true;
    const interval = 1000 / fps;
    const frame = ts => {
      if (!running) return;
      frameId = requestAnimationFrame(frame);
      if (ts - last < interval - 1) return;
      last = ts;
      step(ts);
    };
    const update = () => {
      const shouldRun = visible && !document.hidden && !state.reducedMotion;
      if (shouldRun && !running) { running = true; frameId = requestAnimationFrame(frame); }
      else if (!shouldRun && running) { running = false; cancelAnimationFrame(frameId); }
    };
    if (element && 'IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(element);
    }
    document.addEventListener('visibilitychange', update);
    onMotionChange(update);
    update();
    return { update };
  }

  /* =======================================================
     8. TYPEWRITER HELPER
     ======================================================= */
  async function typeInto(el, text, speed = 18, maxSteps = 48) {
    if (state.reducedMotion || speed <= 0 || !text) { el.textContent += text; return; }
    const chunk = Math.max(1, Math.ceil(text.length / maxSteps));
    for (let i = 0; i < text.length; i += chunk) {
      el.textContent += text.slice(i, i + chunk);
      await sleep(speed);
    }
  }

  /* =======================================================
     9. LOADING SCREEN
     ======================================================= */
  function initLoader() {
    const loader = $('#loader');
    const finishPage = () => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
    };
    if (!loader) { finishPage(); return; }
    // Once per visit: returning to the home page opens it straight away
    if (document.documentElement.classList.contains('boot-seen')) { loader.remove(); finishPage(); return; }
    try { sessionStorage.setItem('mhk:booted', '1'); } catch { /* storage blocked: the screen plays each time */ }

    const term = $('#loader-terminal');
    const bar = $('#loader-progress');
    const pct = $('#loader-percent');
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      bar.style.width = '100%';
      pct.textContent = '100%';
      loader.classList.add('is-done');
      finishPage();
      const remove = () => loader.remove();
      loader.addEventListener('animationend', e => { if (e.target === loader) remove(); });
      setTimeout(remove, 1300);
      document.removeEventListener('keydown', onKey);
    };
    const onKey = e => { if (['Escape', 'Enter', ' '].includes(e.key)) finish(); };
    loader.addEventListener('click', finish);
    document.addEventListener('keydown', onKey);

    if (state.reducedMotion) {
      TERMINAL.boot.forEach(line => {
        const div = document.createElement('div');
        div.className = 'term-line ' + line.cls;
        div.textContent = line.text;
        term.appendChild(div);
      });
      setTimeout(finish, 350);
      return;
    }

    // Boot log typing
    (async () => {
      for (const line of TERMINAL.boot) {
        if (done) return;
        const div = document.createElement('div');
        div.className = 'term-line ' + line.cls;
        term.appendChild(div);
        await typeInto(div, line.text, 12, 8);
        await sleep(40);
      }
    })();

    // Progress bar
    const duration = 1200;   // short on purpose: the screen is a greeting, not a wait
    const start = performance.now();
    const tick = now => {
      if (done) return;
      const p = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - p, 2.2);
      bar.style.width = (eased * 100).toFixed(1) + '%';
      pct.textContent = Math.round(eased * 100) + '%';
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finish, 200);
    };
    requestAnimationFrame(tick);
  }

  /* =======================================================
     10. NAVIGATION (sticky header, active indicator, drawer)
     ======================================================= */
  function warp() {
    if (state.reducedMotion) return;
    const el = $('#warp');
    if (!el) return;
    el.classList.remove('is-active');
    void el.offsetWidth;
    el.classList.add('is-active');
  }

  function goTo(target, after) {
    if (!target) return;
    warp();
    target.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'start' });
    if (after) setTimeout(after, state.reducedMotion ? 60 : 650);
  }

  let closeMenu = () => {};

  /* ---------- Multi-page routing ----------
     Each section lives on its own page. openSection() scrolls to it when it is on this
     page; otherwise it opens the right page and asks it (via sessionStorage) to run an
     action after loading, e.g. "open the Nmap card" or "select the crypto tab". */
  const PAGE_OF = {
    'cyber-security': 'fundamentals.html#cyber-security', topic: 'fundamentals.html',
    'ethical-hacking': 'ethical-hacking.html', tools: 'tools.html', 'network-lab': 'network-lab.html',
    academy: 'academy.html', glossary: 'glossary.html', 'security-lab': 'security-lab.html',
    ctf: 'ctf.html', quizzes: 'quizzes.html', dashboard: 'soc.html', terminal: 'soc.html#terminal',
    about: 'about.html', contact: 'about.html#contact', founder: 'about.html#founder', home: 'index.html',
    terms: 'terms.html', 'security-policy': 'security-policy.html'
  };
  const actions = {};
  const PENDING = 'mhk:pending';
  const registerAction = (name, fn) => { actions[name] = fn; };

  function openSection(id, action, arg) {
    const run = action && actions[action] ? () => safe('action ' + action, () => actions[action](arg)) : null;
    const target = document.getElementById(id);
    if (target) { closeMenu(); goTo(target, run); return; }
    const page = PAGE_OF[id];
    if (!page) { if (run) run(); return; }
    if (action) {
      try { sessionStorage.setItem(PENDING, JSON.stringify({ action, arg })); } catch { /* storage blocked: just open the page */ }
    }
    location.href = page;
  }

  function runPendingAction() {
    let job = null;
    try { job = JSON.parse(sessionStorage.getItem(PENDING)); sessionStorage.removeItem(PENDING); } catch { job = null; }
    if (!job || typeof job.action !== 'string' || !actions[job.action]) return;
    setTimeout(() => safe('pending action', () => actions[job.action](job.arg)), state.reducedMotion ? 60 : 420);
  }

  function initNav() {
    const header = $('#site-header');
    const nav = $('#main-nav');
    const menuBtn = $('#menu-btn');
    const backdrop = $('#nav-backdrop');
    const indicator = $('.nav-indicator');
    const groups = $$('.nav-group', nav);
    const isDrawer = () => window.innerWidth <= 1240;
    const current = $('.nav-list > li > .nav-link.is-active', nav);

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
    window.addEventListener('scroll', rafThrottle(onScroll), { passive: true });
    onScroll();

    // Dropdown groups: hover or click on desktop, accordion inside the mobile drawer
    const setGroup = (group, open) => {
      group.classList.toggle('is-open', open);
      $('.nav-trigger', group).setAttribute('aria-expanded', String(open));
    };
    const closeGroups = except => groups.forEach(g => { if (g !== except && g.classList.contains('is-open')) setGroup(g, false); });
    groups.forEach(group => {
      const trigger = $('.nav-trigger', group);
      const items = $$('.nav-item', group);
      let timer = 0;
      let byHover = false;
      trigger.addEventListener('click', () => {
        // A click right after the menu opened on hover keeps it open instead of closing it
        const open = byHover ? true : !group.classList.contains('is-open');
        byHover = false;
        if (!isDrawer()) closeGroups(group);
        setGroup(group, open);
      });
      trigger.addEventListener('keydown', e => {
        if (e.key !== 'ArrowDown' || isDrawer()) return;
        e.preventDefault();
        closeGroups(group);
        setGroup(group, true);
        items[0]?.focus();
      });
      group.addEventListener('keydown', e => {
        const i = items.indexOf(document.activeElement);
        if (i < 0 || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault();
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[next].focus();
      });
      group.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'mouse' || isDrawer()) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (!group.classList.contains('is-open')) byHover = true;
          closeGroups(group);
          setGroup(group, true);
        }, 70);
      });
      group.addEventListener('pointerleave', e => {
        if (e.pointerType !== 'mouse' || isDrawer()) return;
        clearTimeout(timer);
        timer = setTimeout(() => { byHover = false; setGroup(group, false); }, 220);
      });
      group.addEventListener('focusout', e => { if (!isDrawer() && !group.contains(e.relatedTarget)) setGroup(group, false); });
    });
    document.addEventListener('click', e => { if (!isDrawer() && !e.target.closest('.nav-group')) closeGroups(); });

    // Mobile drawer
    const setMenu = open => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
      if (open) {
        groups.forEach(g => setGroup(g, g.classList.contains('has-active')));
        backdrop.hidden = false;
        requestAnimationFrame(() => backdrop.classList.add('is-visible'));
        setTimeout(() => $('.nav-link', nav)?.focus(), 60);
      } else {
        backdrop.classList.remove('is-visible');
        setTimeout(() => { if (!nav.classList.contains('is-open')) backdrop.hidden = true; }, 300);
      }
    };
    closeMenu = () => { if (nav.classList.contains('is-open')) setMenu(false); closeGroups(); };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    $('#nav-close').addEventListener('click', () => { setMenu(false); menuBtn.focus(); });
    backdrop.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); return; }
      const open = groups.find(g => g.classList.contains('is-open'));
      if (open) { setGroup(open, false); $('.nav-trigger', open).focus(); }
    });
    window.addEventListener('resize', debounce(() => {
      if (isDrawer()) return;
      if (nav.classList.contains('is-open')) setMenu(false);
      closeGroups();
    }, 150));

    // Animated underline under the current page's menu entry
    const moveIndicator = link => {
      if (!indicator) return;
      if (!link || isDrawer()) { indicator.style.opacity = '0'; return; }
      const navRect = nav.getBoundingClientRect();
      const r = link.getBoundingClientRect();
      indicator.style.width = (r.width * 0.62) + 'px';
      indicator.style.left = (r.left - navRect.left + r.width * 0.19) + 'px';
      indicator.style.opacity = '1';
    };
    $$('.nav-list > li', nav).forEach(li => {
      const link = $('.nav-link', li);
      li.addEventListener('mouseenter', () => moveIndicator(link));
      li.addEventListener('mouseleave', () => moveIndicator(current));
    });
    window.addEventListener('resize', debounce(() => moveIndicator(current), 120));
    onLangChange(() => requestAnimationFrame(() => moveIndicator(current)));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveIndicator(current));
    requestAnimationFrame(() => moveIndicator(current));

    // Smooth scrolling for links that point to a section of this same page
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href*="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      let url;
      try { url = new URL(a.getAttribute('href'), location.href); } catch { return; }
      if (url.pathname !== location.pathname || url.search !== location.search || url.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      closeMenu();
      Sound.click();
      goTo(target);
      if (a.classList.contains('skip-link')) target.focus({ preventScroll: true });
    });
  }

  /* =======================================================
     11. SCROLL REVEAL & COUNTERS (Intersection Observer)
     ======================================================= */
  let revealObserver = null;
  let counterObserver = null;

  function showElement(el) {
    el.classList.add('is-visible');
    $$('[data-progress]', el).forEach(bar => { bar.style.width = bar.dataset.progress + '%'; });
  }

  function observeReveal(root = document) {
    const items = $$('.reveal:not(.is-visible)', root);
    if (!('IntersectionObserver' in window)) { items.forEach(showElement); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          showElement(entry.target);
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    items.forEach(el => revealObserver.observe(el));
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.count) || 0;
    el.dataset.counted = '1';
    if (state.reducedMotion) { el.textContent = fmtNum(target); return; }
    const duration = 1700;
    const start = performance.now();
    const step = now => {
      const p = clamp((now - start) / duration, 0, 1);
      el.textContent = fmtNum(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function observeCounters(root = document) {
    const items = $$('[data-count]:not([data-counted])', root);
    if (!('IntersectionObserver' in window)) { items.forEach(animateCount); return; }
    if (!counterObserver) {
      counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          counterObserver.unobserve(entry.target);
        });
      }, { threshold: 0.4 });
    }
    items.forEach(el => counterObserver.observe(el));
  }

  /* =======================================================
     12. CYBER EFFECTS — Matrix rain, particle network
     ======================================================= */
  function initMatrix() {
    const canvas = $('#matrix-canvas');
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;
    const glyphs = 'アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF<>{}[]/=+*#MHK'.split('');
    const size = 16;
    let w = 0, h = 0, drops = [];

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      drops = Array.from({ length: Math.ceil(w / size) }, () => Math.floor(Math.random() * -60));
      ctx.fillStyle = '#06080b';
      ctx.fillRect(0, 0, w, h);
    };
    resize();
    window.addEventListener('resize', debounce(resize, 200));

    createLoop(() => {
      ctx.fillStyle = 'rgba(6, 8, 11, 0.14)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${size}px "JetBrains Mono", monospace`;
      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * size;
        if (y > 0) {
          ctx.fillStyle = Math.random() > 0.975 ? '#d8fff1' : (i % 6 === 0 ? 'rgba(0,179,255,0.85)' : 'rgba(0,255,156,0.8)');
          ctx.fillText(pick(glyphs), i * size, y);
        }
        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }, { fps: 22, element: canvas });
  }

  function initParticles() {
    const canvas = $('#particles-canvas');
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const LINK = 135;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, particles = [];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(0,255,156,${((1 - Math.sqrt(d2) / LINK) * 0.16).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const mx = p.x - mouse.x, my = p.y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 180) {
          ctx.strokeStyle = `rgba(0,179,255,${((1 - md / 180) * 0.35).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${p.c},0.85)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(85, Math.floor((w * h) / 19000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: rand(-0.28, 0.28), vy: rand(-0.28, 0.28),
        r: rand(1, 2.2), c: Math.random() > 0.75 ? '0,179,255' : '0,255,156'
      }));
      draw();
    };
    resize();
    window.addEventListener('resize', debounce(resize, 200));
    if (finePointer) window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

    createLoop(() => {
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      draw();
    }, { fps: 40 });
  }

  /* Parallax hero layers + HUD 3D tilt */
  function initParallax() {
    const layers = $$('[data-parallax]');
    const hero = $('#home');
    const hud = $('.hud');
    const update = () => {
      if (state.reducedMotion) { layers.forEach(l => { l.style.transform = ''; }); return; }
      const y = window.scrollY;
      if (y > window.innerHeight * 1.3) return;
      layers.forEach(l => { l.style.transform = `translate3d(0, ${(y * parseFloat(l.dataset.parallax)).toFixed(1)}px, 0)`; });
    };
    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    onMotionChange(update);
    update();

    if (hud && hero && finePointer) {
      hero.addEventListener('pointermove', rafThrottle(e => {
        if (state.reducedMotion) return;
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        hud.style.setProperty('--hy', (px * 9).toFixed(2) + 'deg');
        hud.style.setProperty('--hx', (-py * 9).toFixed(2) + 'deg');
      }));
      hero.addEventListener('pointerleave', () => { hud.style.setProperty('--hy', '0deg'); hud.style.setProperty('--hx', '0deg'); });
    }
  }

  /* 3D card tilt + cursor spotlight */
  function bindTilt(root = document) {
    if (!finePointer) return;
    $$('.tilt', root).forEach(el => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        if (state.reducedMotion) return;
        el.style.setProperty('--ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-(py - 0.5) * 9).toFixed(2) + 'deg');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* Ripple + click sound for buttons */
  function initButtons() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.btn, .chip, .icon-btn, .pill-tab, .hack-tab, .term-chip, .topo-node, .lesson');
      if (!btn) return;
      Sound.click();
      if (!btn.classList.contains('btn') || state.reducedMotion || e.detail === 0) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - r.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  }

  /* =======================================================
     13. HERO TERMINAL (looping demo commands)
     ======================================================= */
  function initHeroTerminal() {
    const body = $('#hero-term-body');
    if (!body) return;
    let token = 0;
    const MAX_LINES = 11;

    const promptHTML = '<span class="t-prompt">analyst@mhk</span><span class="t-muted">:</span><span class="t-path">~</span><span class="t-muted">$ </span>';
    const trim = () => { while (body.children.length > MAX_LINES) body.firstElementChild.remove(); };
    const addOutput = ([text, cls]) => {
      const o = document.createElement('div');
      o.className = 'term-line ' + (cls || '');
      o.textContent = text;
      body.appendChild(o);
      trim();
    };

    const renderStatic = () => {
      body.innerHTML = '';
      TERMINAL.hero.forEach(step => {
        const line = document.createElement('div');
        line.className = 'term-line';
        line.innerHTML = promptHTML + `<span class="t-cmd">${escapeHTML(step.cmd)}</span>`;
        body.appendChild(line);
        step.out.forEach(addOutput);
      });
      trim();
    };

    const run = async my => {
      while (my === token) {
        body.innerHTML = '';
        for (const step of TERMINAL.hero) {
          if (my !== token) return;
          const line = document.createElement('div');
          line.className = 'term-line';
          line.innerHTML = promptHTML;
          const cmd = document.createElement('span');
          cmd.className = 't-cmd';
          const cursor = document.createElement('span');
          cursor.className = 'cursor';
          line.append(cmd, cursor);
          body.appendChild(line);
          trim();
          await sleep(400);
          for (const ch of step.cmd) {
            if (my !== token) return;
            cmd.textContent += ch;
            await sleep(rand(35, 80));
          }
          await sleep(260);
          cursor.remove();
          for (const out of step.out) {
            if (my !== token) return;
            addOutput(out);
            await sleep(150);
          }
          await sleep(650);
        }
        const idle = document.createElement('div');
        idle.className = 'term-line';
        idle.innerHTML = promptHTML + '<span class="cursor"></span>';
        body.appendChild(idle);
        trim();
        await sleep(3200);
      }
    };

    const restart = () => {
      token++;
      if (state.reducedMotion) renderStatic();
      else run(token);
    };
    onMotionChange(restart);
    restart();
  }

  /* =======================================================
     14. MODAL (native <dialog> with animated open / close)
     ======================================================= */
  const Modal = (() => {
    const dlg = $('#modal');
    const body = $('#modal-body');
    const titleEl = $('#modal-title');
    const kickerEl = $('#modal-kicker');
    const iconEl = $('#modal-icon');
    let closeTimer = 0;

    const reallyClose = () => {
      clearTimeout(closeTimer);
      dlg.classList.remove('is-closing');
      if (dlg.open) { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }
    };
    const close = () => {
      if (!dlg.open) return;
      if (state.reducedMotion) { reallyClose(); return; }
      dlg.classList.add('is-closing');
      closeTimer = setTimeout(reallyClose, 260);
    };
    const open = ({ icon = 'bi-shield-lock', kicker = '', title = '', html = '', accent = '' }) => {
      clearTimeout(closeTimer);
      dlg.classList.remove('is-closing');
      iconEl.className = 'bi ' + icon;
      kickerEl.textContent = kicker;
      titleEl.textContent = title;
      body.onclick = null;
      body.innerHTML = html;
      dlg.style.setProperty('--accent', accent || 'var(--green)');
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      }
      body.scrollTop = 0;
      Sound.open();
      return body;
    };

    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    $('#modal-close').addEventListener('click', close);
    return { open, close, body };
  })();

  const checkList = items => `<ul class="check-list">${items.map(p => `<li><i class="bi bi-check2-circle" aria-hidden="true"></i><span>${escapeHTML(p)}</span></li>`).join('')}</ul>`;

  /* Generic chip-group behaviour */
  function setupChips(container, onSelect) {
    if (!container) return;
    container.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (!chip || !container.contains(chip)) return;
      $$('.chip', container).forEach(c => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      onSelect(chip.dataset.filter);
    });
  }

  /* Generic keyboard support for role="tablist" */
  function tablistKeys(list, count, getIndex, select) {
    list.addEventListener('keydown', e => {
      const rtl = state.lang === 'ar';
      const keys = {
        ArrowDown: 1, ArrowUp: -1,
        ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1
      };
      let next = null;
      if (e.key in keys) next = (getIndex() + keys[e.key] + count) % count;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = count - 1;
      if (next === null) return;
      e.preventDefault();
      select(next, true);
    });
  }

  /* Applies "is-visible" immediately when re-rendering after a language switch */
  const revealClass = instant => (instant ? 'reveal is-visible' : 'reveal');
  const filterAnimate = el => {
    el.classList.add('is-visible');
    el.classList.remove('filter-in');
    void el.offsetWidth;
    el.classList.add('filter-in');
  };

  /* =======================================================
     15. CYBER SECURITY TOPICS
     ======================================================= */
  function renderTopics(instant = false) {
    const grid = $('#topics-grid');
    grid.innerHTML = TOPICS.map((tp, i) => `
      <article class="card interactive tilt ${revealClass(instant)} topic-card cat-${tp.cat}" data-cat="${tp.cat}" style="--d:${(i % 3) * 90}ms">
        <div class="card-icon"><i class="bi ${tp.icon}" aria-hidden="true"></i></div>
        <span class="card-tag">${escapeHTML(t('filter.' + tp.cat))}</span>
        <h3 class="card-title">${escapeHTML(tx(tp.title))}</h3>
        <p class="card-text">${escapeHTML(tx(tp.short))}</p>
        <button type="button" class="btn-link" data-topic="${tp.id}" aria-label="${escapeHTML(t('ui.learnMore') + ': ' + tx(tp.title))}">
          ${escapeHTML(t('ui.learnMore'))} <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </article>`).join('');
    applyTopicFilter(false);
    observeReveal(grid);
    bindTilt(grid);
  }

  function applyTopicFilter(animate = true) {
    $$('#topics-grid .topic-card').forEach(card => {
      const show = state.topicFilter === 'all' || card.dataset.cat === state.topicFilter;
      card.classList.toggle('is-hidden', !show);
      if (show && animate) filterAnimate(card);
    });
  }

  function openTopic(id) {
    const tp = TOPICS.find(x => x.id === id);
    if (!tp) return;
    Modal.open({
      icon: tp.icon,
      kicker: t('filter.' + tp.cat),
      title: tx(tp.title),
      accent: tp.cat === 'threats' ? 'var(--red)' : (tp.cat === 'fundamentals' ? 'var(--blue)' : ''),
      html: `<p class="modal-lead">${escapeHTML(tx(tp.body))}</p>
             <h3 class="sub-title">${escapeHTML(t('ui.keyPoints'))}</h3>
             ${checkList(tx(tp.points))}`
    });
  }

  function initTopics() {
    if (!$('#topics-grid')) return;
    renderTopics();
    setupChips($('#topic-filters'), filter => { state.topicFilter = filter; applyTopicFilter(true); });
    $('#topics-grid').addEventListener('click', e => {
      const btn = e.target.closest('[data-topic]');
      if (btn) openTopic(btn.dataset.topic);
    });
    onLangChange(() => renderTopics(true));
  }

  /* =======================================================
     16. ETHICAL HACKING (accessible tabs)
     ======================================================= */
  function renderHackTabs() {
    $('#hack-tabs').innerHTML = HACK_MODULES.map((m, i) => `
      <button type="button" role="tab" class="hack-tab" id="hack-tab-${i}" aria-controls="hack-panel"
        aria-selected="${i === state.hackTab}" tabindex="${i === state.hackTab ? 0 : -1}" style="--accent:${m.accent}">
        <i class="bi ${m.icon}" aria-hidden="true"></i>
        <span>${escapeHTML(tx(m.title))}</span>
        <span class="num">${pad(i + 1)}</span>
      </button>`).join('');
    renderHackPanel(false);
  }

  function renderHackPanel(animate = true) {
    const m = HACK_MODULES[state.hackTab];
    const panel = $('#hack-panel');
    panel.style.setProperty('--accent', m.accent);
    panel.setAttribute('aria-labelledby', 'hack-tab-' + state.hackTab);

    let extra = '';
    if (m.points) {
      extra += `<h4 class="sub-title">${escapeHTML(t('ui.keyPoints'))}</h4>
        <ul class="point-grid">${tx(m.points).map(p => `<li><i class="bi bi-check2-square" aria-hidden="true"></i><span>${escapeHTML(p)}</span></li>`).join('')}</ul>`;
    }
    if (m.steps) {
      extra += `<h4 class="sub-title">${escapeHTML(t('hack.phases'))}</h4>
        <ol class="steps">${tx(m.steps).map(s => `<li><span>${escapeHTML(s)}</span></li>`).join('')}</ol>`;
    }
    if (m.owasp) {
      extra += `<ol class="owasp-grid">${m.owasp.map(o => `<li><span class="owasp-code">${o.code}</span><span>${escapeHTML(tx(o.name))}</span></li>`).join('')}</ol>
        <a class="btn btn-outline btn-sm" href="https://owasp.org/Top10/" target="_blank" rel="noopener noreferrer">${escapeHTML(t('hack.owaspLink'))} <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a>`;
    }

    panel.innerHTML = `
      <div class="${animate && !state.reducedMotion ? 'panel-anim' : ''}">
        <div class="hp-head">
          <div class="hp-icon"><i class="bi ${m.icon}" aria-hidden="true"></i></div>
          <div>
            <span class="hp-kicker">${escapeHTML(t('hack.module'))} ${pad(state.hackTab + 1)} / ${pad(HACK_MODULES.length)}</span>
            <h3 class="hp-title">${escapeHTML(tx(m.title))}</h3>
          </div>
        </div>
        <p class="hp-body">${escapeHTML(tx(m.body))}</p>
        ${extra}
      </div>`;
  }

  function selectHackTab(index, focus = false) {
    state.hackTab = index;
    $$('.hack-tab').forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    renderHackPanel(true);
    const tab = $('#hack-tab-' + index);
    if (focus && tab) tab.focus();
    if (tab && window.innerWidth <= 1100) {
      const list = $('#hack-tabs');
      list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 8, behavior: state.reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function initHacking() {
    if (!$('#hack-tabs')) return;
    renderHackTabs();
    const list = $('#hack-tabs');
    list.addEventListener('click', e => {
      const tab = e.target.closest('.hack-tab');
      if (tab) selectHackTab(Number(tab.id.split('-').pop()));
    });
    tablistKeys(list, HACK_MODULES.length, () => state.hackTab, selectHackTab);
    onLangChange(renderHackTabs);
  }

  /* =======================================================
     17. TOOLS LIBRARY (search + category filter)
     ======================================================= */
  const difficultyHTML = level => `
    <span class="difficulty lvl-${level}">
      <span class="diff-bars" aria-hidden="true">${[1, 2, 3].map(n => `<span class="${n <= level ? 'on' : ''}"></span>`).join('')}</span>
      <span>${escapeHTML(t('level.' + level))}</span>
    </span>`;

  function renderToolFilters() {
    const used = [...new Set(TOOLS.map(tool => tool.cat))];
    const chip = (value, label) => {
      const on = state.toolFilter === value;
      return `<button type="button" class="chip ${on ? 'is-active' : ''}" data-filter="${value}" aria-pressed="${on}">${escapeHTML(label)}</button>`;
    };
    $('#tool-filters').innerHTML = chip('all', t('ui.all')) + used.map(c => chip(c, tx(TOOL_CATEGORIES[c]))).join('');
  }

  function renderTools(instant = false) {
    const grid = $('#tools-grid');
    grid.innerHTML = TOOLS.map((tool, i) => `
      <article class="card interactive tilt ${revealClass(instant)} tool-card" data-id="${tool.id}" style="--d:${(i % 3) * 90}ms">
        <div class="tool-head">
          <div class="card-icon"><i class="bi ${tool.icon}" aria-hidden="true"></i></div>
          <div>
            <h3 class="card-title">${escapeHTML(tool.name)}</h3>
            <span class="tool-cat">${escapeHTML(tx(TOOL_CATEGORIES[tool.cat]))}</span>
          </div>
        </div>
        <p class="card-text">${escapeHTML(tx(tool.short))}</p>
        <dl class="tool-meta">
          <div><dt>${escapeHTML(t('tools.function'))}</dt><dd>${escapeHTML(tx(tool.func))}</dd></div>
          <div><dt>${escapeHTML(t('tools.difficulty'))}</dt><dd>${difficultyHTML(tool.level)}</dd></div>
        </dl>
        <button type="button" class="btn btn-outline btn-sm btn-block" data-tool="${tool.id}">
          <span>${escapeHTML(t('ui.details'))}</span> <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </article>`).join('');
    applyToolFilter(false);
    observeReveal(grid);
    bindTilt(grid);
  }

  function applyToolFilter(animate = true) {
    const q = norm(state.toolQuery);
    let count = 0;
    $$('#tools-grid .tool-card').forEach(card => {
      const tool = TOOLS.find(x => x.id === card.dataset.id);
      const haystack = norm([
        tool.name, tool.short.en, tool.short.ar, tool.func.en, tool.func.ar,
        TOOL_CATEGORIES[tool.cat].en, TOOL_CATEGORIES[tool.cat].ar
      ].join(' '));
      const show = (state.toolFilter === 'all' || tool.cat === state.toolFilter) && (!q || haystack.includes(q));
      card.classList.toggle('is-hidden', !show);
      if (show) { count++; if (animate) filterAnimate(card); }
    });
    $('#tools-empty').hidden = count > 0;
    $('#tools-count').textContent = `${count} / ${TOOLS.length} ${t('tools.count')}`;
  }

  function openTool(id) {
    const tool = TOOLS.find(x => x.id === id);
    if (!tool) return;
    Modal.open({
      icon: tool.icon,
      kicker: tx(TOOL_CATEGORIES[tool.cat]),
      title: tool.name,
      accent: tool.level === 3 ? 'var(--red)' : '',
      html: `
        <p class="modal-lead">${escapeHTML(tx(tool.body))}</p>
        <div class="modal-facts">
          <div><span>${escapeHTML(t('tools.function'))}</span><strong>${escapeHTML(tx(tool.func))}</strong></div>
          <div><span>${escapeHTML(t('tools.difficulty'))}</span><strong>${difficultyHTML(tool.level)}</strong></div>
          <div><span>${escapeHTML(t('tools.platform'))}</span><strong>${escapeHTML(tx(tool.platform))}</strong></div>
          <div><span>${escapeHTML(t('tools.license'))}</span><strong>${escapeHTML(tx(tool.license))}</strong></div>
        </div>
        <h3 class="sub-title">${escapeHTML(t('tools.uses'))}</h3>
        ${checkList(tx(tool.uses))}
        <div class="notice notice-sm"><i class="bi bi-exclamation-triangle" aria-hidden="true"></i><p>${escapeHTML(t('tools.ethics'))}</p></div>
        <a class="btn btn-primary btn-sm" href="${tool.url}" target="_blank" rel="noopener noreferrer">
          ${escapeHTML(t('tools.official'))} <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
        </a>`
    });
  }

  function initTools() {
    if (!$('#tools-grid')) return;
    renderToolFilters();
    renderTools();
    setupChips($('#tool-filters'), filter => { state.toolFilter = filter; applyToolFilter(true); });
    $('#tools-search').addEventListener('input', debounce(e => { state.toolQuery = e.target.value; applyToolFilter(true); }, 160));
    $('#tools-grid').addEventListener('click', e => {
      const btn = e.target.closest('[data-tool]');
      if (btn) openTool(btn.dataset.tool);
    });
    onLangChange(() => { renderToolFilters(); renderTools(true); });
  }

  /* =======================================================
     18. NETWORK LAB (concepts, topology, subnet analyzer)
     ======================================================= */
  function renderConcepts() {
    $('#concept-tabs').innerHTML = NET_CONCEPTS.map((c, i) => `
      <button type="button" role="tab" class="pill-tab" id="concept-tab-${i}" aria-controls="concept-panel"
        aria-selected="${i === state.conceptTab}" tabindex="${i === state.conceptTab ? 0 : -1}">
        <i class="bi ${c.icon}" aria-hidden="true"></i><span>${escapeHTML(tx(c.title))}</span>
      </button>`).join('');
    renderConceptPanel(false);
  }

  function renderConceptPanel(animate = true) {
    const c = NET_CONCEPTS[state.conceptTab];
    const panel = $('#concept-panel');
    const anim = animate && !state.reducedMotion ? 'panel-anim' : '';
    panel.setAttribute('aria-labelledby', 'concept-tab-' + state.conceptTab);
    panel.innerHTML = `
      <div class="concept-text ${anim}">
        <h4 class="concept-title">${escapeHTML(tx(c.title))}</h4>
        <p>${escapeHTML(tx(c.body))}</p>
        ${checkList(tx(c.points))}
      </div>
      <div class="${anim}">
        <span class="code-label">${escapeHTML(t('lab.example'))}</span>
        <pre class="code-block" dir="ltr"><code>${escapeHTML(c.example)}</code></pre>
      </div>`;
  }

  function selectConcept(index, focus = false) {
    state.conceptTab = index;
    $$('.pill-tab').forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    renderConceptPanel(true);
    if (focus) $('#concept-tab-' + index)?.focus();
  }

  function renderTopology() {
    const topo = $('#topology');
    const svg = $('#topo-svg');
    const byId = Object.fromEntries(NET_NODES.map(n => [n.id, n]));

    const links = NET_LINKS.map(([a, b, type], i) => {
      const A = byId[a], B = byId[b];
      return `<path id="topo-link-${i}" class="topo-link ${type === 'wireless' ? 'wireless' : ''}" data-a="${a}" data-b="${b}" d="M${A.x} ${A.y} L${B.x} ${B.y}"></path>`;
    }).join('');
    // Animated data packets travelling along the links (SVG SMIL)
    const packets = NET_LINKS.map((link, i) => {
      const reverse = i % 2 === 1;
      const dur = (1.8 + (i % 4) * 0.45).toFixed(2);
      return `<circle r="5.5" class="packet ${link[2] === 'wireless' ? 'blue' : ''}">
        <animateMotion dur="${dur}s" begin="${(i * 0.35).toFixed(2)}s" repeatCount="indefinite" keyPoints="${reverse ? '1;0' : '0;1'}" keyTimes="0;1" calcMode="linear">
          <mpath href="#topo-link-${i}"></mpath>
        </animateMotion>
      </circle>`;
    }).join('');
    svg.innerHTML = links + packets;

    $$('.topo-node', topo).forEach(n => n.remove());
    NET_NODES.forEach(n => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topo-node' + (state.selectedNode === n.id ? ' is-selected' : '');
      btn.dataset.node = n.id;
      btn.dataset.kind = n.kind;
      btn.style.left = (n.x / 10) + '%';
      btn.style.top = (n.y / 7.2) + '%';
      btn.setAttribute('aria-pressed', String(state.selectedNode === n.id));
      btn.setAttribute('aria-label', `${tx(n.title)} — ${tx(n.type)}`);
      btn.innerHTML = `<span class="node-icon"><i class="bi ${n.icon}" aria-hidden="true"></i></span><span class="node-label">${escapeHTML(tx(n.title))}</span>`;
      topo.appendChild(btn);
    });
    highlightLinks();
  }

  function highlightLinks() {
    $$('.topo-link').forEach(l => l.classList.toggle('is-active', !!state.selectedNode && (l.dataset.a === state.selectedNode || l.dataset.b === state.selectedNode)));
  }

  function renderInspector() {
    const box = $('#inspector');
    const n = NET_NODES.find(x => x.id === state.selectedNode);
    if (!n) {
      box.innerHTML = `
        <div class="insp-empty">
          <i class="bi bi-cursor" aria-hidden="true"></i>
          <h3 class="block-title">${escapeHTML(t('lab.infoTitle'))}</h3>
          <p>${escapeHTML(t('lab.infoEmpty'))}</p>
        </div>`;
      return;
    }
    const neighbours = NET_LINKS
      .filter(([a, b]) => a === n.id || b === n.id)
      .map(([a, b]) => tx(NET_NODES.find(x => x.id === (a === n.id ? b : a)).title))
      .join(state.lang === 'ar' ? '، ' : ', ');
    box.innerHTML = `
      <div class="${state.reducedMotion ? '' : 'panel-anim'}">
        <span class="hp-kicker">${escapeHTML(t('lab.infoTitle'))}</span>
        <div class="insp-head">
          <span class="insp-icon"><i class="bi ${n.icon}" aria-hidden="true"></i></span>
          <div><h3 class="insp-title">${escapeHTML(tx(n.title))}</h3><span class="tool-cat">${escapeHTML(tx(n.type))}</span></div>
        </div>
        <p class="insp-text">${escapeHTML(tx(n.role))}</p>
        <dl class="insp-dl">
          <dt>${escapeHTML(t('lab.addr'))}</dt><dd dir="ltr">${escapeHTML(n.addr)}</dd>
          <dt>${escapeHTML(t('lab.layer'))}</dt><dd>${escapeHTML(tx(n.layer))}</dd>
          <dt>${escapeHTML(t('lab.links'))}</dt><dd>${escapeHTML(neighbours)}</dd>
        </dl>
        <h4 class="sub-title">${escapeHTML(t('lab.security'))}</h4>
        <ul class="check-list sm">${tx(n.security).map(s => `<li><i class="bi bi-shield-check" aria-hidden="true"></i><span>${escapeHTML(s)}</span></li>`).join('')}</ul>
      </div>`;
  }

  function selectNode(id) {
    state.selectedNode = id;
    $$('.topo-node').forEach(b => {
      const on = b.dataset.node === id;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
    highlightLinks();
    renderInspector();
    if (window.innerWidth <= 1100) {
      $('#inspector').scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  /* IPv4 / CIDR calculator — pure local computation */
  function analyzeIP(raw) {
    const m = String(raw).trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\s*\/\s*(\d{1,2}))?$/);
    if (!m) return null;
    const oct = m.slice(1, 5).map(Number);
    const prefix = m[5] === undefined ? 24 : Number(m[5]);
    if (oct.some(o => o > 255) || prefix > 32) return null;

    const toInt = o => ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3];
    const toIP = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
    const ip = toInt(oct);
    const mask = prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0;
    const network = (ip & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const hosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.pow(2, 32 - prefix) - 2;
    const first = prefix >= 31 ? network : network + 1;
    const last = prefix >= 31 ? broadcast : broadcast - 1;

    const [a, b, c] = oct;
    let cls = 'E';
    if (a <= 127) cls = 'A'; else if (a <= 191) cls = 'B'; else if (a <= 223) cls = 'C'; else if (a <= 239) cls = 'D';

    let scope = 'lab.public';
    if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) scope = 'lab.private';
    else if (a === 127) scope = 'lab.loopback';
    else if (a === 169 && b === 254) scope = 'lab.linklocal';
    else if (a === 100 && b >= 64 && b <= 127) scope = 'lab.cgnat';
    else if ((a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113)) scope = 'lab.doc';
    else if (a >= 224 && a <= 239) scope = 'lab.multicast';
    else if (a === 0 || a >= 240) scope = 'lab.reserved';

    return {
      input: `${oct.join('.')}/${prefix}`,
      network: `${toIP(network)}/${prefix}`,
      broadcast: toIP(broadcast),
      mask: toIP(mask),
      hosts: fmtNum(hosts),
      range: `${toIP(first)} – ${toIP(last)}`,
      cls,
      scope
    };
  }

  function renderAnalyzer() {
    const out = $('#ip-result');
    const result = analyzeIP($('#ip-input').value);
    if (!result) {
      out.innerHTML = `<p class="ar-error"><i class="bi bi-x-octagon" aria-hidden="true"></i> ${escapeHTML(t('lab.invalid'))}</p>`;
      Sound.error();
      return;
    }
    const items = [
      ['lab.network', result.network], ['lab.mask', result.mask], ['lab.broadcast', result.broadcast],
      ['lab.range', result.range], ['lab.hosts', result.hosts], ['lab.class', result.cls], ['lab.scope', t(result.scope)]
    ];
    out.innerHTML = items.map(([key, value], i) => `
      <div class="ar-item" style="animation-delay:${i * 50}ms">
        <span>${escapeHTML(t(key))}</span><strong ${key === 'lab.scope' ? '' : 'dir="ltr"'}>${escapeHTML(value)}</strong>
      </div>`).join('');
  }

  function initNetworkLab() {
    if (!$('#topology')) return;
    renderConcepts();
    renderTopology();
    renderInspector();
    renderAnalyzer();

    const tabs = $('#concept-tabs');
    tabs.addEventListener('click', e => {
      const tab = e.target.closest('.pill-tab');
      if (tab) selectConcept(Number(tab.id.split('-').pop()));
    });
    tablistKeys(tabs, NET_CONCEPTS.length, () => state.conceptTab, selectConcept);

    $('#topology').addEventListener('click', e => {
      const node = e.target.closest('.topo-node');
      if (node) selectNode(node.dataset.node);
    });
    $('#ip-form').addEventListener('submit', e => { e.preventDefault(); renderAnalyzer(); });

    // "Check it in the subnet analyzer" buttons inside the topic article
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-try-ip]');
      if (!btn) return;
      const input = $('#ip-input');
      input.value = btn.dataset.tryIp;
      renderAnalyzer();
      ($('#lab-analyzer') || input).scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'start' });
      input.focus({ preventScroll: true });
    });

    onLangChange(() => { renderConcepts(); renderTopology(); renderInspector(); renderAnalyzer(); });
  }

  /* =======================================================
     19. LEARNING ACADEMY (search, level filter, progress)
     ======================================================= */
  const progress = (() => {
    const saved = store.get('progress', null);
    const data = {};
    COURSES.forEach(c => {
      const list = saved && Array.isArray(saved[c.id]) ? saved[c.id] : [];
      data[c.id] = list.filter(i => Number.isInteger(i) && i >= 0 && i < c.lessons.en.length);
    });
    return data;
  })();
  /* Extension points used by assets/labs.js and assets/server-sync.js */
  const ext = {
    openQuiz: null,          // (courseId) => void — set by the quiz module
    contactSender: null,     // async (payload) => ({ ok, message }) — set when a real backend is available
    progressListeners: [],   // fns called with the full progress object after every change
    searchProviders: []      // fns returning extra global-search items
  };

  const saveProgress = () => {
    store.set('progress', progress);
    ext.progressListeners.forEach(fn => safe('progress listener', () => fn(progress)));
  };
  const coursePercent = c => Math.round((progress[c.id].length / c.lessons.en.length) * 100);

  /* Replaces the saved progress (e.g. after signing in) and refreshes every course card */
  function setProgress(next) {
    COURSES.forEach(c => {
      const list = next && Array.isArray(next[c.id]) ? next[c.id] : [];
      progress[c.id] = [...new Set(list)].filter(i => Number.isInteger(i) && i >= 0 && i < c.lessons.en.length).sort((x, y) => x - y);
      updateCourseCard(c.id);
    });
    store.set('progress', progress);
  }

  function highlight(text, query) {
    const safeText = escapeHTML(text);
    const q = query.trim();
    if (!q) return safeText;
    return safeText.replace(new RegExp('(' + escapeRegExp(escapeHTML(q)) + ')', 'gi'), '<mark>$1</mark>');
  }

  function renderCourses(instant = false) {
    const grid = $('#course-grid');
    grid.innerHTML = COURSES.map((c, i) => {
      const p = coursePercent(c);
      return `
      <article class="card interactive tilt ${revealClass(instant)} course-card" data-id="${c.id}" style="--d:${(i % 4) * 80}ms">
        <div class="course-top">
          <div class="card-icon"><i class="bi ${c.icon}" aria-hidden="true"></i></div>
          <span class="level-badge lvl-${c.level}">${escapeHTML(t('level.' + c.level))}</span>
        </div>
        <h3 class="card-title">${escapeHTML(tx(c.title))}</h3>
        <p class="card-text">${escapeHTML(tx(c.desc))}</p>
        <ul class="match-list" hidden></ul>
        <div class="course-meta">
          <span><i class="bi bi-journal-text" aria-hidden="true"></i> ${c.lessons.en.length} ${escapeHTML(t('academy.lessons'))}</span>
          <span><i class="bi bi-clock" aria-hidden="true"></i> ${c.hours} ${escapeHTML(t('academy.hours'))}</span>
        </div>
        <div class="progress-row"><span>${escapeHTML(t('academy.progress'))}</span><span class="p-val">${p}%</span></div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${escapeHTML(t('academy.progress') + ' — ' + tx(c.title))}">
          <span data-progress="${p}"${instant ? ` style="width:${p}%"` : ''}></span>
        </div>
        <button type="button" class="btn btn-outline btn-sm btn-block" data-course="${c.id}">
          <span>${escapeHTML(t('academy.view'))}</span> <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </article>`;
    }).join('');
    applyCourseFilter(false);
    observeReveal(grid);
    bindTilt(grid);
  }

  function applyCourseFilter(animate = true) {
    const q = norm(state.courseQuery);
    let count = 0;
    $$('#course-grid .course-card').forEach(card => {
      const c = COURSES.find(x => x.id === card.dataset.id);
      const levelOk = state.courseFilter === 'all' || String(c.level) === state.courseFilter;
      const list = $('.match-list', card);
      let show = levelOk;
      if (q) {
        const titleHit = norm([c.title.en, c.title.ar, c.desc.en, c.desc.ar].join(' ')).includes(q);
        const lessons = tx(c.lessons);
        const hits = lessons.filter((l, i) => norm(l).includes(q) || norm(c.lessons.en[i]).includes(q));
        show = levelOk && (titleHit || hits.length > 0);
        list.hidden = hits.length === 0;
        list.innerHTML = hits.length
          ? `<li class="ml-head">${hits.length} ${escapeHTML(t('academy.matches'))}</li>` +
            hits.slice(0, 3).map(l => `<li><i class="bi bi-search" aria-hidden="true"></i>${highlight(l, state.courseQuery)}</li>`).join('')
          : '';
      } else {
        list.hidden = true;
        list.innerHTML = '';
      }
      card.classList.toggle('is-hidden', !show);
      if (show) { count++; if (animate) filterAnimate(card); }
      if (show && card.classList.contains('is-visible')) {
        const bar = $('[data-progress]', card);
        bar.style.width = bar.dataset.progress + '%';
      }
    });
    $('#course-empty').hidden = count > 0;
    $('#course-count').textContent = `${count} / ${COURSES.length} ${t('academy.count')}`;
  }

  function updateCourseCard(id) {
    updatePaths();
    const c = COURSES.find(x => x.id === id);
    const card = $(`#course-grid .course-card[data-id="${id}"]`);
    if (!c || !card) return;
    const p = coursePercent(c);
    $('.p-val', card).textContent = p + '%';
    const bar = $('[data-progress]', card);
    bar.dataset.progress = p;
    bar.style.width = p + '%';
    $('.progress', card).setAttribute('aria-valuenow', p);
  }

  /* Lesson notes and learning paths come from assets/academy-data.js (academy.html and quizzes.html) */
  const ACADEMY = window.MHK_ACADEMY || null;
  const lessonNote = (c, i) => (ACADEMY && ACADEMY.LESSONS[c.id] && ACADEMY.LESSONS[c.id][i]) || null;
  // "fundamentals.html#cia" -> "fundamentals.html#en-cia" (topic sections are prefixed by language)
  const lessonLink = note => {
    if (!note || !note.ref) return '';
    const [page, id] = note.ref.split('#');
    return `${page}#${state.lang}-${id}`;
  };
  const firstOpenLesson = c => {
    const done = new Set(progress[c.id]);
    const i = c.lessons.en.findIndex((_, k) => !done.has(k));
    return i < 0 ? 0 : i;
  };

  /* Course player: the curriculum first, then one lesson at a time.
     id is a course id ("web") or a course id plus a lesson index ("web:3" opens the 4th lesson). */
  function openCourse(id) {
    const [courseId, startAt] = String(id).split(':');
    const c = COURSES.find(x => x.id === courseId);
    if (!c) return;
    const count = c.lessons.en.length;
    const body = Modal.open({
      icon: c.icon,
      kicker: t('level.' + c.level),
      title: tx(c.title),
      accent: c.level === 3 ? 'var(--red)' : (c.level === 2 ? 'var(--amber)' : '')
    });
    const isDone = i => progress[c.id].includes(i);
    const progressBar = big => {
      const p = coursePercent(c);
      return `
        <div class="progress-row"><span>${escapeHTML(t('academy.progress'))}</span><span class="p-val">${p}%</span></div>
        <div class="progress${big ? ' lg' : ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${escapeHTML(t('academy.progress') + ' — ' + tx(c.title))}"><span style="width:${p}%"></span></div>`;
    };

    const curriculumHTML = () => {
      const p = coursePercent(c);
      const started = progress[c.id].length > 0;
      const startKey = p === 100 ? 'academy.review' : (started ? 'academy.continue' : 'academy.start');
      return `
        <div class="modal-meta">
          <span class="level-badge lvl-${c.level}">${escapeHTML(t('level.' + c.level))}</span>
          <span><i class="bi bi-journal-text" aria-hidden="true"></i> ${count} ${escapeHTML(t('academy.lessons'))}</span>
          <span><i class="bi bi-clock" aria-hidden="true"></i> ${c.hours} ${escapeHTML(t('academy.hours'))}</span>
        </div>
        <p class="modal-lead">${escapeHTML(tx(c.desc))}</p>
        ${progressBar(true)}
        <h3 class="sub-title" tabindex="-1" data-focus>${escapeHTML(t('academy.curriculum'))}</h3>
        <p class="hint">${escapeHTML(t('academy.markHint'))}</p>
        <ol class="lesson-list">${tx(c.lessons).map((l, i) => `
          <li>
            <button type="button" class="lesson ${isDone(i) ? 'is-done' : ''}" data-open="${i}">
              <span class="lesson-num">${pad(i + 1)}</span>
              <span class="lesson-title">${escapeHTML(l)}</span>
              <span class="sr-only">${escapeHTML(t(isDone(i) ? 'academy.completed' : 'academy.notDone'))}</span>
              <i class="bi ${isDone(i) ? 'bi-check-circle-fill' : 'bi-circle'}" aria-hidden="true"></i>
            </button>
          </li>`).join('')}</ol>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary btn-sm" data-open="${p === 100 ? 0 : firstOpenLesson(c)}"><i class="bi bi-play-fill" aria-hidden="true"></i><span>${escapeHTML(t(startKey))}</span></button>
          ${ext.openQuiz ? `<button type="button" class="btn btn-outline btn-sm" data-quiz><i class="bi bi-patch-question" aria-hidden="true"></i><span>${escapeHTML(t('quiz.start'))}</span></button>` : ''}
          <button type="button" class="btn btn-ghost btn-sm" data-reset ${started ? '' : 'disabled'}><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i><span>${escapeHTML(t('academy.reset'))}</span></button>
        </div>`;
    };

    const lessonHTML = i => {
      const done = isDone(i);
      const note = lessonNote(c, i);
      const text = note && note[state.lang];
      const link = lessonLink(note);
      const last = i === count - 1;
      const nextKey = last ? (ext.openQuiz ? 'academy.finishQuiz' : 'academy.finish') : 'academy.completeNext';
      return `
        <div class="lesson-bar">
          <button type="button" class="btn btn-ghost btn-sm" data-back><i class="bi bi-list-ol" aria-hidden="true"></i><span>${escapeHTML(t('academy.curriculum'))}</span></button>
          <span class="lesson-count">${escapeHTML(t('academy.lessonOf').replace('{n}', i + 1).replace('{m}', count))}</span>
        </div>
        ${progressBar(false)}
        <h3 class="lesson-heading" tabindex="-1" data-focus>${escapeHTML(tx(c.lessons)[i])}</h3>
        ${done ? `<p class="lesson-state"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> ${escapeHTML(t('academy.completed'))}</p>` : ''}
        ${text
          ? `<p class="modal-lead">${escapeHTML(text.s)}</p>
        <h4 class="sub-title">${escapeHTML(t('academy.keyPoints'))}</h4>
        ${checkList(text.p)}`
          : `<p class="modal-lead">${escapeHTML(t('academy.noNotes'))} <a class="text-link" href="academy.html">${escapeHTML(t('nav.academy'))}</a></p>`}
        ${link ? `<a class="lesson-deeper" href="${escapeHTML(link)}"><i class="bi bi-book" aria-hidden="true"></i><span>${escapeHTML(t('academy.deeper'))}</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>` : ''}
        <div class="modal-actions lesson-nav">
          <button type="button" class="btn btn-ghost btn-sm" data-open="${i - 1}" ${i === 0 ? 'disabled' : ''}><i class="bi bi-arrow-left" aria-hidden="true"></i><span>${escapeHTML(t('academy.prev'))}</span></button>
          <button type="button" class="btn btn-outline btn-sm" data-toggle="${i}" aria-pressed="${done}"><i class="bi ${done ? 'bi-check-circle-fill' : 'bi-circle'}" aria-hidden="true"></i><span>${escapeHTML(t('academy.markDone'))}</span></button>
          <button type="button" class="btn btn-primary btn-sm" data-advance="${i}"><span>${escapeHTML(t(nextKey))}</span><i class="bi ${last ? 'bi-award' : 'bi-arrow-right'}" aria-hidden="true"></i></button>
        </div>`;
    };

    const show = (view, focus = true) => {
      body.innerHTML = view < 0 ? curriculumHTML() : lessonHTML(view);
      body.scrollTop = 0;
      if (focus) $('[data-focus]', body)?.focus({ preventScroll: true });
    };
    const setDone = (i, on) => {
      if (isDone(i) === on) return;
      const set = new Set(progress[c.id]);
      if (on) set.add(i); else set.delete(i);
      progress[c.id] = [...set].sort((x, y) => x - y);
      saveProgress();
      updateCourseCard(c.id);
      if (on) Sound.success();
    };

    body.onclick = e => {
      const btn = e.target.closest('button');
      if (!btn || btn.disabled) return;
      const d = btn.dataset;
      if (d.open !== undefined) { show(Math.min(Math.max(Number(d.open) || 0, 0), count - 1)); return; }
      if (d.back !== undefined) { show(-1); return; }
      if (d.toggle !== undefined) {
        const i = Number(d.toggle);
        setDone(i, !isDone(i));
        show(i, false);
        $('[data-toggle]', body)?.focus();
        return;
      }
      if (d.advance !== undefined) {
        const i = Number(d.advance);
        setDone(i, true);
        if (i < count - 1) show(i + 1);
        else if (ext.openQuiz) ext.openQuiz(c.id);
        else show(-1);
        return;
      }
      if (d.quiz !== undefined && ext.openQuiz) { ext.openQuiz(c.id); return; }
      if (d.reset !== undefined) {
        progress[c.id] = [];
        saveProgress();
        updateCourseCard(c.id);
        show(-1);
        toast(t('toast.reset'), 'bi-arrow-counterclockwise');
      }
    };

    const start = startAt === undefined || startAt === '' ? -1 : Math.min(Math.max(Number(startAt) || 0, 0), count - 1);
    show(start, false); // the dialog places focus itself when it opens
  }

  /* Learning paths (academy.html): ordered courses with combined progress */
  const pathCourses = p => p.courses.map(id => COURSES.find(c => c.id === id)).filter(Boolean);

  function renderPaths(instant = false) {
    const grid = $('#path-grid');
    if (!grid || !ACADEMY) return;
    grid.innerHTML = ACADEMY.PATHS.map((p, n) => {
      const list = pathCourses(p);
      const hours = list.reduce((sum, c) => sum + c.hours, 0);
      return `
      <article class="card path-card tone-${p.tone} ${revealClass(instant)}" data-path="${p.id}" style="--d:${n * 90}ms">
        <div class="path-top">
          <span class="card-icon"><i class="bi ${p.icon}" aria-hidden="true"></i></span>
          <span class="path-who">${escapeHTML(tx(p.who))}</span>
        </div>
        <h3 class="card-title">${escapeHTML(tx(p.title))}</h3>
        <p class="card-text">${escapeHTML(tx(p.desc))}</p>
        <ol class="path-list">${list.map(c => `
          <li data-step="${c.id}"><span class="path-dot" aria-hidden="true"></span><button type="button" class="path-name" data-course="${c.id}">${escapeHTML(tx(c.title))}</button><span class="path-pct" dir="ltr"></span></li>`).join('')}</ol>
        <div class="course-meta">
          <span><i class="bi bi-collection" aria-hidden="true"></i> ${list.length} ${escapeHTML(t('paths.courses'))}</span>
          <span><i class="bi bi-clock" aria-hidden="true"></i> ${hours} ${escapeHTML(t('academy.hours'))}</span>
        </div>
        <div class="progress-row"><span>${escapeHTML(t('academy.progress'))}</span><span class="p-val"></span></div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHTML(t('academy.progress') + ' — ' + tx(p.title))}"><span></span></div>
        <p class="path-certs"><i class="bi bi-award" aria-hidden="true"></i> <span>${escapeHTML(t('paths.certs'))}</span> <bdi dir="ltr">${escapeHTML(p.certs)}</bdi></p>
        <button type="button" class="btn btn-primary btn-sm btn-block" data-path-go="${p.id}"><i class="bi bi-play-fill" aria-hidden="true"></i><span></span></button>
      </article>`;
    }).join('');
    updatePaths();
    if (!instant) observeReveal(grid);
  }

  function updatePaths() {
    if (!ACADEMY) return;
    $$('#path-grid .path-card').forEach(card => {
      const p = ACADEMY.PATHS.find(x => x.id === card.dataset.path);
      if (!p) return;
      const list = pathCourses(p);
      const total = list.reduce((sum, c) => sum + c.lessons.en.length, 0);
      const done = list.reduce((sum, c) => sum + progress[c.id].length, 0);
      const pct = total ? Math.round((done / total) * 100) : 0;
      list.forEach(c => {
        const step = $(`[data-step="${c.id}"]`, card);
        const cp = coursePercent(c);
        step.classList.toggle('is-done', cp === 100);
        step.classList.toggle('is-started', cp > 0 && cp < 100);
        $('.path-pct', step).textContent = cp + '%';
      });
      $('.p-val', card).textContent = pct + '%';
      $('.progress > span', card).style.width = pct + '%';
      $('.progress', card).setAttribute('aria-valuenow', pct);
      $('[data-path-go] span', card).textContent = t(pct === 100 ? 'academy.review' : (done ? 'academy.continue' : 'paths.start'));
    });
  }

  function initPaths() {
    const grid = $('#path-grid');
    if (!grid || !ACADEMY) return;
    renderPaths();
    grid.addEventListener('click', e => {
      const course = e.target.closest('[data-course]');
      if (course) { openCourse(course.dataset.course); return; }
      const go = e.target.closest('[data-path-go]');
      if (!go) return;
      const list = pathCourses(ACADEMY.PATHS.find(x => x.id === go.dataset.pathGo));
      const next = list.find(c => coursePercent(c) < 100);
      // Continue where the learner stopped; a finished path opens its first course for review
      openCourse(next ? `${next.id}:${firstOpenLesson(next)}` : list[0].id);
    });
    onLangChange(() => renderPaths(true));
  }

  function initAcademy() {
    const total = COURSES.reduce((sum, c) => sum + c.lessons.en.length, 0);
    const stat = $('#stat-lessons');
    if (stat) stat.dataset.count = String(total);
    if (!$('#course-grid')) return;
    renderCourses();
    setupChips($('#course-filters'), filter => { state.courseFilter = filter; applyCourseFilter(true); });
    $('#course-search').addEventListener('input', debounce(e => { state.courseQuery = e.target.value; applyCourseFilter(true); }, 160));
    $('#course-grid').addEventListener('click', e => {
      const btn = e.target.closest('[data-course]');
      if (btn) openCourse(btn.dataset.course);
    });
    onLangChange(() => renderCourses(true));
    initPaths();
  }

  /* =======================================================
     20. SECURITY DASHBOARD (demo data only)
     ======================================================= */
  function initDashboard() {
    const section = $('#dashboard');
    if (!section) return;
    const feed = $('#event-feed');
    const logBox = $('#activity-log');
    const charts = {};
    const events = [];
    const logs = [];
    const services = DASH.services.map(s => ({ ...s }));
    const meters = [
      { key: 'dash.cpu', value: 42 },
      { key: 'dash.memory', value: 63 },
      { key: 'dash.disk', value: 71 },
      { key: 'dash.bandwidth', value: 38 }
    ];
    const uptimeStart = Date.now() - ((42 * 24 + 13) * 3600 + 27 * 60) * 1000; // demo uptime
    let blocked = 12847;
    let today = 318;
    let alerts = 23;
    let visible = false;
    let paused = false;
    let timers = [];
    let chartsReady = false;

    const randomIP = () => pick(DASH.ipPools) + randInt(2, 254);
    const walk = (v, step, min, max) => clamp(v + rand(-step, step), min, max);

    /* ----- Events feed ----- */
    const eventHTML = (ev, isNew) => `
      <li class="event sev-${ev.sev}${isNew ? ' is-new' : ''}">
        <span class="sev-badge">${escapeHTML(t('sev.' + ev.sev))}</span>
        <span class="event-msg">${escapeHTML(ev.tpl[state.lang] || ev.tpl.en)}<small dir="ltr">src ${ev.ip}</small></span>
        <time class="event-time">${ev.time}</time>
      </li>`;
    const renderEvents = (animateFirst = false) => {
      feed.innerHTML = events.map((ev, i) => eventHTML(ev, animateFirst && i === 0)).join('');
    };
    const addEvent = (animate = true) => {
      const tpl = pick(DASH.events);
      events.unshift({ tpl, sev: tpl.sev, ip: randomIP(), time: timeNow() });
      if (events.length > 7) events.pop();
      renderEvents(animate);
    };

    /* ----- Activity logs ----- */
    const logHTML = (lg, isNew) => {
      const cls = lg.lvl === 'WARN' ? 't-warn' : (lg.lvl === 'AUTH' ? 't-key' : 't-ok');
      return `<div class="log-line${isNew ? ' is-new' : ''}"><span class="t-muted">[${lg.time}]</span> <span class="lv ${cls}">${lg.lvl}</span> <span dir="auto">${escapeHTML(lg.tpl[state.lang] || lg.tpl.en)}</span></div>`;
    };
    const renderLogs = (animateLast = false) => {
      logBox.innerHTML = logs.map((lg, i) => logHTML(lg, animateLast && i === logs.length - 1)).join('');
    };
    const addLog = (animate = true) => {
      const tpl = pick(DASH.logs);
      logs.push({ tpl, lvl: tpl.lvl, time: timeNow() });
      if (logs.length > 12) logs.shift();
      renderLogs(animate);
    };

    /* ----- Network status ----- */
    const renderStatus = () => {
      $('#net-status').innerHTML = services.map(s => `
        <li class="st-${s.status}">
          <span class="status-dot" aria-hidden="true"></span>
          <span class="status-name">${escapeHTML(tx(s.name))}</span>
          <span class="status-latency" dir="ltr">${s.status === 'maintenance' ? '—' : Math.round(s.latency) + ' ms'}</span>
          <span class="status-label">${escapeHTML(t('status.' + s.status))}</span>
        </li>`).join('');
    };
    const tickStatus = () => {
      services.forEach(s => { if (s.status !== 'maintenance') s.latency = clamp(s.latency + rand(-4, 4), 1, s.status === 'warning' ? 120 : 45); });
      renderStatus();
    };

    /* ----- System monitoring ----- */
    const renderMonitor = () => {
      $('#sys-monitor').innerHTML = meters.map((m, i) => `
        <div class="meter">
          <div class="meter-head"><span>${escapeHTML(t(m.key))}</span><b id="meter-val-${i}" dir="ltr">${Math.round(m.value)}%</b></div>
          <div class="meter-bar"><span id="meter-bar-${i}" class="${m.value > 80 ? 'hot' : ''}" style="width:${m.value}%"></span></div>
        </div>`).join('');
    };
    const tickMonitor = () => {
      meters.forEach((m, i) => {
        m.value = walk(m.value, i === 2 ? 0.6 : 9, i === 2 ? 60 : 12, i === 2 ? 82 : 94);
        const bar = $('#meter-bar-' + i);
        const val = $('#meter-val-' + i);
        if (bar) { bar.style.width = m.value.toFixed(1) + '%'; bar.classList.toggle('hot', m.value > 80); }
        if (val) val.textContent = Math.round(m.value) + '%';
      });
    };
    const tickUptime = () => {
      const s = Math.floor((Date.now() - uptimeStart) / 1000);
      $('#uptime').textContent = `${Math.floor(s / 86400)}d ${pad(Math.floor(s / 3600) % 24)}h ${pad(Math.floor(s / 60) % 60)}m ${pad(s % 60)}s`;
    };

    /* ----- KPIs ----- */
    const tickKPI = () => {
      const add = randInt(1, 7);
      blocked += add; today += add;
      alerts = clamp(alerts + randInt(-2, 2), 15, 32);
      $('#kpi-blocked').textContent = fmtNum(blocked);
      $('#kpi-today').textContent = fmtNum(today);
      $('#kpi-alerts').textContent = String(alerts);
    };

    /* ----- Charts (Chart.js) ----- */
    const series = (n, base, amp) => {
      let v = base;
      return Array.from({ length: n }, () => (v = clamp(v + rand(-amp, amp), base * 0.4, base * 1.6), Math.round(v)));
    };
    const pastLabels = n => Array.from({ length: n }, (_, i) => {
      const d = new Date(Date.now() - (n - 1 - i) * 2000);
      return `${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    });

    // Chart.js (70 KB) is only fetched when the dashboard comes near the screen, so it never slows the page down
    let chartLib = null;
    const loadChartLib = () => chartLib || (chartLib = new Promise(resolve => {
      if (window.Chart) { resolve(); return; }
      const script = document.createElement('script');
      script.src = SITE_ROOT + 'assets/vendor/chart/chart.umd.min.js';
      script.addEventListener('load', resolve);
      script.addEventListener('error', resolve);   // offline and never saved: drawCharts shows a short note
      document.head.appendChild(script);
    }));

    const initCharts = () => {
      if (chartsReady) return;
      chartsReady = true;
      loadChartLib().then(() => safe('charts', drawCharts));
    };

    const drawCharts = () => {
      const C = window.Chart;
      if (typeof C === 'undefined') {
        $$('.chart-box', section).forEach(box => {
          box.innerHTML = `<p class="chart-fallback"><i class="bi bi-wifi-off" aria-hidden="true"></i><span>${escapeHTML(t('dash.noChart'))}</span></p>`;
        });
        return;
      }
      C.defaults.color = '#7f9088';
      C.defaults.font.family = "'JetBrains Mono', monospace";
      C.defaults.font.size = 11;
      C.defaults.borderColor = 'rgba(255,255,255,0.06)';
      C.defaults.plugins.legend.labels.usePointStyle = true;
      C.defaults.plugins.legend.labels.boxWidth = 8;
      C.defaults.plugins.tooltip.backgroundColor = '#0a0f14';
      C.defaults.plugins.tooltip.borderColor = 'rgba(0,255,156,0.4)';
      C.defaults.plugins.tooltip.borderWidth = 1;
      C.defaults.plugins.tooltip.titleColor = '#e4efe9';
      C.defaults.plugins.tooltip.bodyColor = '#a8b8b0';
      C.defaults.plugins.tooltip.padding = 10;
      const anim = state.reducedMotion ? false : { duration: 900, easing: 'easeOutQuart' };

      const trafficCtx = $('#chart-traffic').getContext('2d');
      const gradient = (r, g, b) => {
        const grad = trafficCtx.createLinearGradient(0, 0, 0, 270);
        grad.addColorStop(0, `rgba(${r},${g},${b},0.35)`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        return grad;
      };
      charts.traffic = new C(trafficCtx, {
        type: 'line',
        data: {
          labels: pastLabels(20),
          datasets: [
            { label: t('dash.inbound'), data: series(20, 420, 60), borderColor: '#00ff9c', backgroundColor: gradient(0, 255, 156), fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 },
            { label: t('dash.outbound'), data: series(20, 250, 45), borderColor: '#00b3ff', backgroundColor: gradient(0, 179, 255), fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: anim,
          interaction: { mode: 'index', intersect: false },
          scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 6 } }, y: { beginAtZero: true, ticks: { maxTicksLimit: 5 } } },
          plugins: { legend: { position: 'top', align: 'end', rtl: state.lang === 'ar' } }
        }
      });

      charts.categories = new C($('#chart-categories'), {
        type: 'doughnut',
        data: {
          labels: DASH.categories.map(c => t('cat.' + c.key)),
          datasets: [{ data: DASH.categories.map(c => c.value), backgroundColor: ['#00ff9c', '#00b3ff', '#ff3d5e', '#ffb224', '#a66bff', '#4b5a54'], borderColor: '#0a0f14', borderWidth: 3, hoverOffset: 8 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '68%',
          animation: state.reducedMotion ? false : { animateRotate: true, duration: 1400 },
          plugins: { legend: { position: 'bottom', rtl: state.lang === 'ar' }, tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` } } }
        }
      });

      charts.stats = new C($('#chart-stats'), {
        type: 'bar',
        data: {
          labels: t('days'),
          datasets: [
            { label: t('dash.detected'), data: DASH.weekly.detected, backgroundColor: 'rgba(0,179,255,0.75)', borderRadius: 5, maxBarThickness: 22 },
            { label: t('dash.mitigated'), data: DASH.weekly.mitigated, backgroundColor: 'rgba(0,255,156,0.8)', borderRadius: 5, maxBarThickness: 22 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: state.reducedMotion ? false : { duration: 1200, easing: 'easeOutQuart' },
          scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { maxTicksLimit: 5 } } },
          plugins: { legend: { position: 'top', align: 'end', rtl: state.lang === 'ar' } }
        }
      });
    };

    const tickTraffic = () => {
      const ch = charts.traffic;
      if (!ch) return;
      const d = new Date();
      ch.data.labels.push(`${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
      ch.data.labels.shift();
      ch.data.datasets.forEach((ds, i) => {
        const lastValue = ds.data[ds.data.length - 1];
        const base = i === 0 ? 420 : 250;
        ds.data.push(Math.round(clamp(lastValue + rand(-55, 55), base * 0.4, base * 1.6)));
        ds.data.shift();
      });
      ch.update('none'); // new points would otherwise animate up from zero
    };

    const updateChartLanguage = () => {
      const rtl = state.lang === 'ar';
      if (charts.traffic) {
        charts.traffic.data.datasets[0].label = t('dash.inbound');
        charts.traffic.data.datasets[1].label = t('dash.outbound');
        charts.traffic.options.plugins.legend.rtl = rtl;
        charts.traffic.update('none');
      }
      if (charts.categories) {
        charts.categories.data.labels = DASH.categories.map(c => t('cat.' + c.key));
        charts.categories.options.plugins.legend.rtl = rtl;
        charts.categories.update('none');
      }
      if (charts.stats) {
        charts.stats.data.labels = t('days');
        charts.stats.data.datasets[0].label = t('dash.detected');
        charts.stats.data.datasets[1].label = t('dash.mitigated');
        charts.stats.options.plugins.legend.rtl = rtl;
        charts.stats.update('none');
      }
    };

    /* ----- Timers run only while the dashboard is visible ----- */
    const start = () => {
      if (timers.length) return;
      timers = [
        setInterval(tickTraffic, 2000),
        setInterval(() => addEvent(true), 3200),
        setInterval(() => addLog(true), 4300),
        setInterval(tickMonitor, 2300),
        setInterval(tickStatus, 3100),
        setInterval(tickKPI, 3700),
        setInterval(tickUptime, 1000)
      ];
    };
    const stop = () => { timers.forEach(clearInterval); timers = []; };
    const update = () => (visible && !paused && !document.hidden ? start() : stop());

    // Initial content
    for (let i = 0; i < 5; i++) addEvent(false);
    for (let i = 0; i < 8; i++) addLog(false);
    renderStatus();
    renderMonitor();
    tickUptime();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) safe('charts', initCharts);
        update();
      }, { threshold: 0.05 }).observe(section);
      // Start fetching Chart.js a little before the dashboard scrolls into view
      const early = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { early.disconnect(); loadChartLib(); }
      }, { rootMargin: '800px 0px' });
      early.observe(section);
    } else {
      visible = true;
      safe('charts', initCharts);
      update();
    }
    document.addEventListener('visibilitychange', update);

    const feedBtn = $('#feed-toggle');
    feedBtn.addEventListener('click', () => {
      paused = !paused;
      feedBtn.setAttribute('aria-pressed', String(paused));
      $('i', feedBtn).className = 'bi ' + (paused ? 'bi-play-fill' : 'bi-pause-fill');
      const label = $('span', feedBtn);
      label.dataset.i18n = paused ? 'dash.resume' : 'dash.pause';
      label.textContent = t(label.dataset.i18n);
      update();
    });

    onLangChange(() => {
      renderEvents(false);
      renderLogs(false);
      renderStatus();
      renderMonitor();
      safe('chart language', updateChartLanguage);
    });
  }

  /* =======================================================
     21. TERMINAL SIMULATOR (local only — nothing executes)
     ======================================================= */
  function initTerminal() {
    const out = $('#term-output');
    const body = $('#term-body');
    const form = $('#term-form');
    const input = $('#term-input');
    if (!out || !input) return;

    const history = store.get('termHistory', []);
    let historyIndex = history.length;
    let queue = Promise.resolve();
    let welcomed = false;

    const L = (text, cls = '') => [[text, cls]];          // one-colour line
    const scrollDown = () => { body.scrollTop = body.scrollHeight; };

    const typeLines = async (lines, speed) => {
      for (const line of lines) {
        const div = document.createElement('div');
        div.className = 'term-line';
        out.appendChild(div);
        const segments = typeof line === 'string' ? [[line, '']] : line;
        for (const [text, cls] of segments) {
          const span = document.createElement('span');
          if (cls) span.className = cls;
          div.appendChild(span);
          await typeInto(span, text, speed, 8);
        }
        while (out.children.length > 400) out.firstElementChild.remove();
        scrollDown();
      }
    };
    const print = (lines, speed = 6) => { queue = queue.then(() => typeLines(lines, speed)).catch(err => console.error(err)); return queue; };

    const SECTIONS = { home: 'home', cyber: 'cyber-security', hacking: 'ethical-hacking', tools: 'tools', lab: 'network-lab', academy: 'academy', dashboard: 'dashboard', about: 'about', contact: 'contact' };

    const commands = {
      help: () => [
        L('Available commands:', 't-info'),
        ...[
          ['help', 'Show this help'],
          ['about', 'About CYBER SECURITY MHK'],
          ['whoami', 'Display the current user'],
          ['date', 'Show the local date and time'],
          ['clear', 'Clear the terminal (or Ctrl+L)'],
          ['history', 'Show command history'],
          ['echo <text>', 'Print text'],
          ['ls', 'List files'],
          ['cat <file>', 'Show a file’s contents'],
          ['tools', 'List tools in the library'],
          ['ports', 'Common network ports'],
          ['tip', 'Random security tip'],
          ['scan lab.local', 'Simulated scan of a fictional lab host'],
          ['goto <section>', Object.keys(SECTIONS).join(' | ')],
          ['lang <en|ar>', 'Switch the site language'],
          ['sound <on|off>', 'Toggle sound effects']
        ].map(([cmd, desc]) => [['  ' + cmd.padEnd(17), 't-ok'], [desc, 't-muted']]),
        L('Tip: use ↑ / ↓ for history and Tab to autocomplete.', 't-muted')
      ],
      about: () => [
        L('CYBER SECURITY MHK — SECURE THE DIGITAL WORLD.', 't-str'),
        L('An educational platform for learning cybersecurity legally and ethically.'),
        L('Sections: fundamentals, ethical hacking, tools, network lab, academy, SOC dashboard.'),
        L('This terminal is a simulation running entirely in your browser.', 't-muted')
      ],
      whoami: () => [L('guest  (simulated session — no real system access)', 't-ok')],
      date: () => [L(new Date().toString(), 't-info')],
      history: () => history.length ? history.map((h, i) => [[String(i + 1).padStart(4) + '  ', 't-muted'], [h, '']]) : [L('No commands yet.', 't-muted')],
      echo: args => [L(args.join(' '))],
      ls: () => [[...Object.keys(TERMINAL.files).map(f => [f + '   ', 't-info'])]],
      cat: args => {
        const file = args[0];
        if (!file) return [L('usage: cat <file>', 't-warn')];
        const content = TERMINAL.files[file];
        return content ? content.map(l => L(l)) : [L(`cat: ${file}: No such file`, 't-err')];
      },
      tools: () => TOOLS.map(tool => [[('  ' + tool.name).padEnd(20), 't-ok'], [tool.func.en, 't-muted']]),
      ports: () => TERMINAL.files['ports.txt'].map((l, i) => L(l, i === 0 ? 't-info' : '')),
      tip: () => [[['[TIP] ', 't-warn'], [pick(TERMINAL.tips), '']]],
      scan: args => {
        if (args[0] !== 'lab.local') return [L("scan: only the fictional target 'lab.local' exists in this simulator.", 't-warn')];
        return [
          L('[SIMULATION] Starting scan of lab.local (fictional host 10.10.10.5)', 't-info'),
          L('PORT      STATE    SERVICE', 't-muted'),
          [['22/tcp    ', ''], ['open     ', 't-ok'], ['ssh', '']],
          [['80/tcp    ', ''], ['open     ', 't-ok'], ['http', '']],
          [['443/tcp   ', ''], ['open     ', 't-ok'], ['https', '']],
          [['3306/tcp  ', ''], ['closed   ', 't-err'], ['mysql', '']],
          L('Done: 4 ports checked. No real packets were sent.', 't-muted'),
          [['Advice: ', 't-warn'], ['close unused services and restrict SSH to trusted IPs.', '']]
        ];
      },
      goto: args => {
        const id = SECTIONS[args[0]];
        if (!id) return [L('usage: goto <' + Object.keys(SECTIONS).join('|') + '>', 't-warn')];
        setTimeout(() => goTo(document.getElementById(id)), 300);
        return [L(`Navigating to #${id} …`, 't-ok')];
      },
      lang: args => {
        if (!['en', 'ar'].includes(args[0])) return [L('usage: lang <en|ar>', 't-warn')];
        setLanguage(args[0]);
        return [L(`Language set to ${args[0].toUpperCase()}.`, 't-ok')];
      },
      sound: args => {
        if (!['on', 'off'].includes(args[0])) return [L('usage: sound <on|off>', 't-warn')];
        if ((args[0] === 'on') !== state.sound) $('.js-sound-toggle')?.click();
        return [L(`Sound effects ${args[0]}.`, 't-ok')];
      },
      sudo: () => [L('Permission denied: this is a sandboxed simulation. Nice try ;)', 't-err')],
      exit: () => [L('The simulator session cannot be closed. Type "clear" to reset the screen.', 't-muted')]
    };

    const clearScreen = () => { queue = queue.then(() => { out.innerHTML = ''; }); };

    const printPrompt = cmd => print([[
      ['guest@mhk-lab', 't-prompt'], [':', 't-muted'], ['~', 't-path'], ['$ ', 't-muted'], [cmd, 't-cmd']
    ]], 0);

    const run = raw => {
      const line = raw.trim();
      printPrompt(line);
      if (!line) return;
      history.push(line);
      if (history.length > 50) history.shift();
      store.set('termHistory', history);
      historyIndex = history.length;

      const [name, ...args] = line.split(/\s+/);
      const cmd = name.toLowerCase();
      if (cmd === 'clear') { clearScreen(); return; }
      const fn = commands[cmd];
      if (!fn) {
        Sound.error();
        print([L(`command not found: ${name}`, 't-err'), L("Type 'help' to see available commands.", 't-muted')]);
        return;
      }
      try { print(fn(args)); }
      catch (err) { print([L('Error: ' + err.message, 't-err')]); }
    };

    const welcome = () => {
      if (welcomed) return;
      welcomed = true;
      print(TERMINAL.banner.map(l => [[l, 't-banner term-banner-line']]), 4);
      print([
        L(''),
        L('Welcome to the CYBER SECURITY MHK terminal simulator.', 't-str'),
        L('Everything here runs locally in your browser — no real commands are executed.', 't-muted'),
        [['Type ', ''], ['help', 't-ok'], [' to list commands.', '']]
      ]);
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      const value = input.value;
      input.value = '';
      run(value);
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) historyIndex--;
        input.value = history[historyIndex] || '';
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < history.length) historyIndex++;
        input.value = history[historyIndex] || '';
      } else if (e.key === 'Tab') {
        const partial = input.value.trim().toLowerCase();
        if (!partial || partial.includes(' ')) return;
        const matches = Object.keys(commands).concat('clear').filter(c => c.startsWith(partial));
        e.preventDefault();
        if (matches.length === 1) input.value = matches[0] + ' ';
        else if (matches.length > 1) { printPrompt(input.value); print([L(matches.join('   '), 't-info')], 0); }
      } else if (e.key.toLowerCase() === 'l' && e.ctrlKey) {
        e.preventDefault();
        clearScreen();
      } else if (e.key.length === 1) {
        Sound.key();
      }
    });

    body.addEventListener('click', () => {
      if (!window.getSelection || String(window.getSelection()) === '') input.focus({ preventScroll: true });
    });

    $$('.term-chip').forEach(chip => chip.addEventListener('click', () => {
      welcome();
      run(chip.dataset.cmd);
      input.focus({ preventScroll: true });
    }));

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { welcome(); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(body);
    } else {
      welcome();
    }
  }

  /* =======================================================
     22. CONTACT FORM (client-side validation, demo success)
     ======================================================= */
  function initContact() {
    const form = $('#contact-form');
    const success = $('#form-success');
    const submit = $('#contact-submit');
    const message = $('#c-message');
    const counter = $('#c-count');
    if (!form) return;

    const fields = ['c-name', 'c-email', 'c-subject', 'c-message'].map(id => $('#' + id));
    const rules = {
      name: v => v.trim().length >= 2,
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      subject: v => v.trim().length >= 3,
      message: v => { const n = v.trim().length; return n >= 10 && n <= 1000; }
    };
    const errorKeys = { name: 'contact.errName', email: 'contact.errEmail', subject: 'contact.errSubject', message: 'contact.errMessage' };

    const validate = field => {
      const ok = rules[field.name](field.value);
      field.setAttribute('aria-invalid', String(!ok));
      $('#' + field.id + '-error').textContent = ok ? '' : t(errorKeys[field.name]);
      field.closest('.field').classList.toggle('is-valid', ok);
      return ok;
    };
    const updateCounter = () => { counter.textContent = `${message.value.length} / 1000`; };

    form.addEventListener('input', e => {
      const f = e.target;
      if (f.name in rules && f.dataset.touched) validate(f);
      if (f === message) updateCounter();
    });
    form.addEventListener('focusout', e => {
      const f = e.target;
      if (f.name in rules && f.value.trim()) { f.dataset.touched = '1'; validate(f); }
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      let firstInvalid = null;
      fields.forEach(f => {
        f.dataset.touched = '1';
        if (!validate(f) && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) {
        Sound.error();
        firstInvalid.focus();
        form.classList.remove('shake');
        void form.offsetWidth;
        form.classList.add('shake');
        return;
      }

      const label = $('.btn-label', submit);
      const icon = $('i', submit);
      submit.disabled = true;
      submit.classList.add('is-loading');
      icon.className = 'bi bi-arrow-repeat';
      label.textContent = t('contact.sending');

      // With the optional backend running, the message is really sent; otherwise this stays a local demo.
      let result = { ok: true, mode: 'demo' };
      if (ext.contactSender) {
        const payload = Object.fromEntries(fields.map(f => [f.name, f.value.trim()]));
        try { result = await ext.contactSender(payload); }
        catch { result = { ok: false, message: t('contact.errServer') }; }
      } else {
        await sleep(state.reducedMotion ? 150 : 1400);   // simulated encryption — nothing is sent anywhere
      }

      submit.disabled = false;
      submit.classList.remove('is-loading');
      icon.className = 'bi bi-send';
      label.textContent = t('contact.send');
      if (!result.ok) {
        Sound.error();
        toast(result.message || t('contact.errServer'), 'bi-exclamation-octagon');
        return;
      }
      const successText = $('#success-text');
      successText.dataset.mode = result.mode === 'server' ? 'server' : 'demo';
      successText.textContent = t(result.mode === 'server' ? 'contact.successServer' : 'contact.success');
      form.reset();
      fields.forEach(f => {
        f.removeAttribute('aria-invalid');
        delete f.dataset.touched;
        f.closest('.field').classList.remove('is-valid');
        $('#' + f.id + '-error').textContent = '';
      });
      updateCounter();
      form.hidden = true;
      success.hidden = false;
      Sound.success();
      $('#success-title').focus();
    });

    $('#form-another').addEventListener('click', () => {
      success.hidden = true;
      form.hidden = false;
      $('#c-name').focus();
    });

    onLangChange(() => fields.forEach(f => { if (f.dataset.touched) validate(f); }));
  }

  /* =======================================================
     23. GLOBAL SEARCH (Ctrl/⌘ + K or "/")
     ======================================================= */
  function initSearch() {
    const dlg = $('#search-dialog');
    const input = $('#search-input');
    const list = $('#search-results');
    let results = [];
    let active = 0;

    const both = obj => (obj && typeof obj === 'object' ? [obj.en, obj.ar].flat().join(' ') : String(obj || ''));
    const section = (id, action, arg) => () => openSection(id, action, arg);
    const enAr = key => `${I18N.en[key] || ''} ${I18N.ar[key] || ''}`;

    const buildIndex = () => {
      const items = [];
      TOPICS.forEach(x => items.push({ type: 'search.topic', icon: x.icon, title: tx(x.title), sub: tx(x.short), terms: both(x.title) + both(x.short), go: section('cyber-security', 'topic', x.id) }));
      HACK_MODULES.forEach((m, i) => items.push({ type: 'search.module', icon: m.icon, title: tx(m.title), sub: tx(m.body), terms: both(m.title) + both(m.body), go: section('ethical-hacking', 'hack', i) }));
      TOOLS.forEach(x => items.push({ type: 'search.tool', icon: x.icon, title: x.name, sub: tx(x.func), terms: x.name + both(x.func) + both(x.short) + both(TOOL_CATEGORIES[x.cat]), go: section('tools', 'tool', x.id) }));
      NET_CONCEPTS.forEach((c, i) => items.push({ type: 'search.concept', icon: c.icon, title: tx(c.title), sub: tx(c.body), terms: both(c.title) + both(c.body), go: section('network-lab', 'concept', i) }));
      NET_NODES.forEach(n => items.push({ type: 'search.device', icon: n.icon, title: tx(n.title), sub: tx(n.role), terms: both(n.title) + both(n.type), go: section('network-lab', 'node', n.id) }));
      COURSES.forEach(c => {
        items.push({ type: 'search.course', icon: c.icon, title: tx(c.title), sub: tx(c.desc), terms: both(c.title) + both(c.desc), go: section('academy', 'course', c.id) });
        c.lessons.en.forEach((l, i) => items.push({ type: 'search.lesson', icon: 'bi-journal-text', title: tx(c.lessons)[i], sub: tx(c.title), terms: l + ' ' + c.lessons.ar[i], go: section('academy', 'course', `${c.id}:${i}`) }));
      });
      [['dashboard', 'nav.dashboard', 'bi-speedometer2'], ['terminal', 'term.title', 'bi-terminal'], ['about', 'about.title', 'bi-people'], ['founder', 'author.name', 'bi-person-badge'], ['contact', 'nav.contact', 'bi-envelope'],
        ['terms', 'terms.title', 'bi-file-earmark-text'], ['security-policy', 'sp.title', 'bi-shield-exclamation']]
        .forEach(([id, key, icon]) => items.push({ type: 'search.section', icon, title: t(key), sub: '#' + id, terms: enAr(key), go: section(id) }));
      // Every page of the menu is searchable by its name and description
      $$('#main-nav .nav-item').forEach(a => {
        const name = $('strong', a);
        const desc = $('small', a);
        items.push({ type: 'search.page', icon: $('i', a).className.replace('bi ', ''), title: name.textContent, sub: desc.textContent, terms: enAr(name.dataset.i18n) + ' ' + enAr(desc.dataset.i18n), go: () => { location.href = a.getAttribute('href'); } });
      });
      ext.searchProviders.forEach(provider => safe('search provider', () => items.push(...provider())));
      return items;
    };

    const render = () => {
      const q = norm(input.value);
      if (!q) {
        results = [];
        list.innerHTML = `<li class="search-empty">${escapeHTML(t('ui.searchStart'))}</li>`;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      const words = q.split(/\s+/);
      results = buildIndex().filter(item => {
        const hay = norm(item.title + ' ' + item.sub + ' ' + item.terms);
        return words.every(w => hay.includes(w));
      }).slice(0, 14);
      active = 0;
      if (!results.length) {
        list.innerHTML = `<li class="search-empty">${escapeHTML(t('ui.searchEmpty'))}</li>`;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      list.innerHTML = results.map((r, i) => `
        <li class="search-result" role="option" id="sr-${i}" data-index="${i}" aria-selected="${i === active}">
          <span class="sr-icon"><i class="bi ${r.icon}" aria-hidden="true"></i></span>
          <span class="sr-text"><strong>${highlight(r.title, input.value)}</strong><small>${escapeHTML(r.sub)}</small></span>
          <span class="sr-type">${escapeHTML(t(r.type))}</span>
        </li>`).join('');
      input.setAttribute('aria-activedescendant', 'sr-0');
    };

    const setActive = i => {
      if (!results.length) return;
      active = (i + results.length) % results.length;
      $$('.search-result', list).forEach((el, j) => el.setAttribute('aria-selected', String(j === active)));
      const el = $('#sr-' + active);
      if (el) { el.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', el.id); }
    };

    const openSearch = () => {
      if (dlg.open) return;
      closeMenu();
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      input.value = '';
      render();
      Sound.open();
      setTimeout(() => input.focus(), 30);
    };
    const closeSearch = () => { if (dlg.open) { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); } };
    const choose = i => {
      const r = results[i];
      if (!r) return;
      closeSearch();
      r.go();
    };

    $('#search-btn').addEventListener('click', openSearch);
    document.addEventListener('click', e => { if (e.target.closest('[data-open-search]')) openSearch(); });
    $('#search-close').addEventListener('click', closeSearch);
    dlg.addEventListener('click', e => { if (e.target === dlg) closeSearch(); });
    input.addEventListener('input', debounce(render, 90));
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
    });
    list.addEventListener('click', e => {
      const item = e.target.closest('.search-result');
      if (item) choose(Number(item.dataset.index));
    });
    document.addEventListener('keydown', e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      else if (e.key === '/' && !typing && !$('#modal').open) { e.preventDefault(); openSearch(); }
    });
    onLangChange(() => { if (dlg.open) render(); });
  }

  /* =======================================================
     24. BACK TO TOP, CLOCK & FOOTER YEAR
     ======================================================= */
  function initBackToTop() {
    const btn = $('#back-top');
    const bar = $('#back-top-bar');
    const circumference = 2 * Math.PI * 23;
    bar.style.strokeDasharray = circumference.toFixed(2);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      bar.style.strokeDashoffset = (circumference * (1 - p)).toFixed(2);
      btn.classList.toggle('is-visible', window.scrollY > 600);
    };
    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener('resize', debounce(update, 150));
    update();
    btn.addEventListener('click', () => {
      warp();
      window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
      $('#main').focus({ preventScroll: true });
    });
  }

  function initClock() {
    const clocks = $$('.js-clock');
    const dashDate = $('#dash-date');
    const tick = () => {
      const now = new Date();
      const time = timeNow();
      clocks.forEach(el => { el.textContent = time; el.setAttribute('datetime', now.toISOString()); });
      if (dashDate) {
        let date;
        try { date = now.toLocaleDateString(state.lang === 'ar' ? 'ar' : 'en-GB', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }); }
        catch { date = now.toDateString(); }
        dashDate.textContent = `${date} · ${time}`;
      }
    };
    tick();
    setInterval(tick, 1000);
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* =======================================================
     24b. OFFLINE SUPPORT (installable app + saved pages)
     sw.js keeps the pages you open on this device. It only runs on
     https or localhost: opened as a file, the site works as before.
     ======================================================= */
  function initOffline() {
    document.addEventListener('click', e => { if (e.target.closest('[data-reload]')) location.reload(); });
    if (!('serviceWorker' in navigator) || !window.isSecureContext || !/^https?:$/.test(location.protocol)) return;
    const register = () => navigator.serviceWorker.register(SITE_ROOT + 'sw.js').catch(() => { /* blocked (private mode, settings): the site still works online */ });
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }

  /* =======================================================
     25. INIT
     ======================================================= */
  safe('translations', applyStaticTranslations);
  safe('preferences', initPreferences);
  safe('loader', initLoader);
  safe('navigation', initNav);
  safe('buttons', initButtons);
  safe('topics', initTopics);
  safe('ethical hacking', initHacking);
  safe('tools', initTools);
  safe('network lab', initNetworkLab);
  safe('academy', initAcademy);
  safe('dashboard', initDashboard);
  safe('terminal', initTerminal);
  safe('contact', initContact);
  safe('search', initSearch);
  safe('back to top', initBackToTop);
  safe('clock', initClock);
  safe('hero terminal', initHeroTerminal);
  safe('matrix', initMatrix);
  safe('particles', initParticles);
  safe('parallax', initParallax);
  safe('reveal', () => { observeReveal(); observeCounters(); bindTilt(); });
  safe('offline', initOffline);
  safe('page actions', () => {
    registerAction('topic', openTopic);
    registerAction('hack', i => selectHackTab(Number(i)));
    registerAction('tool', openTool);
    registerAction('concept', i => selectConcept(Number(i)));
    registerAction('node', selectNode);
    registerAction('course', openCourse);
    document.addEventListener('DOMContentLoaded', runPendingAction);
    // Old one-page links (…/#academy) still work: open the page that now holds that section
    const old = decodeURIComponent(location.hash.slice(1));
    if (old && !document.getElementById(old) && PAGE_OF[old]) location.replace(PAGE_OF[old]);
  });
  safe('contact text', () => {
    const setText = () => { const el = $('#success-text'); if (el) el.textContent = t(el.dataset.mode === 'server' ? 'contact.successServer' : 'contact.success'); };
    setText();
    onLangChange(setText);
  });

  /* =======================================================
     26. PUBLIC API for the add-on modules
     (assets/labs.js and assets/server-sync.js)
     ======================================================= */
  window.MHK = Object.freeze({
    DATA, state, store, safe, t, tx, ext,
    $, $$, sleep, pad, clamp, rand, randInt, pick, debounce, norm, escapeHTML, highlight,
    toast, Sound, Modal, goTo, checkList, openSection, registerAction,
    onLangChange, onMotionChange, observeReveal, bindTilt, setupChips, tablistKeys, createLoop,
    applyStaticTranslations, getProgress: () => progress, setProgress, openCourse
  });
})();
