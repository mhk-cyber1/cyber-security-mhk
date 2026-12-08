/* =========================================================
   CYBER SECURITY MHK — assets/server-sync.js
   Optional "secure server mode".
   - Opened as a file or on static hosting  → does nothing.
   - Served by server/server.js             → real contact form,
     accounts and progress sync with the server.
   ========================================================= */
(() => {
  'use strict';

  const M = window.MHK;
  const LABS = window.MHK_LABS;
  // Only when the page came from server/server.js (it adds data-mhk-server="1" to <html>).
  // Opened as a file or on GitHub Pages → no API calls at all.
  if (!M || document.documentElement.dataset.mhkServer !== '1') return;

  const { $, t, ext, toast, Modal, Sound, safe, escapeHTML, debounce, onLangChange, setupChips } = M;

  /* ---------- small fetch wrapper (same-origin JSON, with timeout) ---------- */
  async function api(method, path, body) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const headers = { Accept: 'application/json' };
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      if (method !== 'GET') headers['X-MHK'] = '1';   // custom header → cross-site forms can't send it
      const res = await fetch('/api' + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: 'same-origin',
        cache: 'no-store',
        signal: ctrl.signal
      });
      let data = {};
      try { data = await res.json(); } catch { /* empty body */ }
      return Object.assign({}, data, { ok: res.ok && data.ok !== false, status: res.status });
    } catch {
      return { ok: false, status: 0, error: 'network' };
    } finally {
      clearTimeout(timer);
    }
  }

  const ACC_ERRORS = { creds: 'acc.errCreds', exists: 'acc.errExists', rate: 'acc.errRate', name: 'acc.errName', email: 'acc.errEmail', password: 'acc.errPassword', network: 'contact.errServer' };
  const CONTACT_ERRORS = { name: 'contact.errName', email: 'contact.errEmail', subject: 'contact.errSubject', message: 'contact.errMessage', rate: 'acc.errRate', network: 'contact.errServer' };
  const errorText = (res, map) => t(map[res.error] || 'acc.errGeneric');
  const fill = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

  /* ---------- state merge: nothing learnt on either side is ever lost ---------- */
  const asArray = v => (Array.isArray(v) ? v : []);
  const asObject = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  function mergeState(a, b) {
    const pa = asObject(a.progress), pb = asObject(b.progress);
    const progress = {};
    new Set([...Object.keys(pa), ...Object.keys(pb)]).forEach(k => {
      progress[k] = [...new Set([...asArray(pa[k]), ...asArray(pb[k])])];
    });
    const qa = asObject(asObject(a.labs).quiz), qb = asObject(asObject(b.labs).quiz);
    const quiz = {};
    new Set([...Object.keys(qa), ...Object.keys(qb)]).forEach(k => {
      const x = asObject(qa[k]), y = asObject(qb[k]);
      quiz[k] = { best: Math.max(Number(x.best) || 0, Number(y.best) || 0), passed: Boolean(x.passed || y.passed) };
    });
    const ctf = [...new Set([...asArray(asObject(a.labs).ctf), ...asArray(asObject(b.labs).ctf)])];
    return { progress, labs: { quiz, ctf } };
  }
  const localState = () => ({ progress: M.getProgress(), labs: LABS ? LABS.exportState() : {} });

  /* ---------- session + sync ---------- */
  let user = null;
  let syncing = false;   // true while applying server data, so it isn't echoed back

  const pushState = debounce(() => {
    if (!user) return;
    api('PUT', '/progress', localState()).then(res => {
      if (res.status === 401) setUser(null);
    });
  }, 900);

  function applyServerState(serverState) {
    const merged = mergeState(localState(), asObject(serverState));
    syncing = true;
    safe('apply progress', () => M.setProgress(merged.progress));
    if (LABS) safe('apply labs', () => LABS.importState(merged.labs));
    syncing = false;
    pushState();   // the server gets anything that existed only on this device
  }

  function setUser(next) {
    user = next && typeof next === 'object' ? next : null;
    const btn = $('#account-btn');
    const nameEl = $('#account-name');
    if (btn) {
      btn.hidden = false;
      btn.classList.toggle('is-active', Boolean(user));
      btn.setAttribute('aria-label', user ? `${t('acc.open')}: ${user.name}` : t('acc.open'));
    }
    if (nameEl) nameEl.textContent = user ? user.name : '';
    if (LABS) LABS.setCertificateName(user ? user.name : '');
  }

  /* ---------- account dialog ---------- */
  let mode = 'login';
  let deleteArmed = false;
  const isAccountOpen = () => $('#modal').open && Modal.body.querySelector('.acc-root');

  function field(id, type, label, extra) {
    return `<label class="field-label" for="${id}">${escapeHTML(label)}</label>
      <input class="input" id="${id}" type="${type}" ${extra}>`;
  }

  function renderAccount() {
    deleteArmed = false;
    let html;
    if (user) {
      html = `<div class="acc-root">
        <p class="acc-status"><i class="bi bi-shield-check" aria-hidden="true"></i>${escapeHTML(t('acc.serverOn'))}</p>
        <div class="acc-user">
          <span class="card-icon sm" aria-hidden="true"><i class="bi bi-person-check"></i></span>
          <div><strong>${escapeHTML(fill(t('acc.welcome'), { name: user.name }))}</strong><span dir="ltr">${escapeHTML(user.email)}</span></div>
        </div>
        <p class="slab-text" style="margin-top:16px">${escapeHTML(t('acc.synced'))}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline btn-sm" data-acc="logout"><i class="bi bi-box-arrow-right" aria-hidden="true"></i><span>${escapeHTML(t('acc.logout'))}</span></button>
          <button type="button" class="btn btn-danger btn-sm" data-acc="delete"><i class="bi bi-trash3" aria-hidden="true"></i><span>${escapeHTML(t('acc.delete'))}</span></button>
        </div>
      </div>`;
    } else {
      const reg = mode === 'register';
      html = `<div class="acc-root">
        <p class="acc-status"><i class="bi bi-shield-check" aria-hidden="true"></i>${escapeHTML(t('acc.serverOn'))}</p>
        <div class="filter-bar acc-tabs" role="group" aria-label="${escapeHTML(t('acc.title'))}">
          <button type="button" class="chip ${reg ? '' : 'is-active'}" data-filter="login" aria-pressed="${!reg}">${escapeHTML(t('acc.login'))}</button>
          <button type="button" class="chip ${reg ? 'is-active' : ''}" data-filter="register" aria-pressed="${reg}">${escapeHTML(t('acc.register'))}</button>
        </div>
        <form class="acc-form" id="acc-form" novalidate>
          ${reg ? field('acc-name', 'text', t('acc.name'), 'autocomplete="name" maxlength="60" required') : ''}
          ${field('acc-email', 'email', t('acc.email'), 'autocomplete="email" maxlength="120" dir="ltr" required')}
          ${field('acc-password', 'password', t('acc.password'), `autocomplete="${reg ? 'new-password' : 'current-password'}" minlength="10" maxlength="128" dir="ltr" required`)}
          ${reg ? `<p class="hint"><i class="bi bi-lock" aria-hidden="true"></i>&nbsp;${escapeHTML(t('acc.passwordHint'))}</p>` : ''}
          <p class="form-error" id="acc-error" role="alert"></p>
          <button type="submit" class="btn btn-primary btn-block"><i class="bi ${reg ? 'bi-person-plus' : 'bi-box-arrow-in-right'}" aria-hidden="true"></i><span class="btn-label">${escapeHTML(t(reg ? 'acc.register' : 'acc.login'))}</span></button>
        </form>
      </div>`;
    }

    const body = Modal.open({ icon: 'bi-person-lock', kicker: t('acc.kicker'), title: t('acc.title'), html, accent: 'var(--blue)' });

    if (user) {
      body.onclick = e => {
        const btn = e.target.closest('[data-acc]');
        if (!btn) return;
        if (btn.dataset.acc === 'logout') logout();
        else if (btn.dataset.acc === 'delete') removeAccount(btn);
      };
      return;
    }
    setupChips(body.querySelector('.acc-tabs'), value => { mode = value; renderAccount(); body.querySelector('.acc-tabs .is-active')?.focus(); });
    const form = body.querySelector('#acc-form');
    form.addEventListener('submit', e => { e.preventDefault(); submitAccount(form); });
    const first = form.querySelector('input');
    if (first) setTimeout(() => first.focus(), 30);
  }

  async function submitAccount(form) {
    const errEl = form.querySelector('#acc-error');
    const name = form.querySelector('#acc-name')?.value.trim() || '';
    const email = form.querySelector('#acc-email').value.trim();
    const password = form.querySelector('#acc-password').value;
    const reg = mode === 'register';

    let err = '';
    if (reg && (name.length < 2 || name.length > 60)) err = 'acc.errName';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) err = 'acc.errEmail';
    else if (password.length < 10 || password.length > 128) err = 'acc.errPassword';
    if (err) { errEl.textContent = t(err); Sound.error(); return; }

    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    submit.classList.add('is-loading');
    const res = await api('POST', reg ? '/register' : '/login', reg ? { name, email, password } : { email, password });
    submit.disabled = false;
    submit.classList.remove('is-loading');

    if (!res.ok || !res.user) {
      errEl.textContent = errorText(res, ACC_ERRORS);
      Sound.error();
      return;
    }
    setUser(res.user);
    applyServerState(res.state);
    Sound.success();
    toast(fill(t('acc.signedIn'), { name: res.user.name }), 'bi-person-check');
    renderAccount();
  }

  async function logout() {
    await api('POST', '/logout', {});
    setUser(null);
    toast(t('acc.loggedOut'), 'bi-box-arrow-right');
    mode = 'login';
    renderAccount();
  }

  async function removeAccount(btn) {
    if (!deleteArmed) {
      deleteArmed = true;
      btn.classList.add('is-armed');
      btn.querySelector('span').textContent = t('acc.deleteConfirm');
      return;
    }
    const res = await api('DELETE', '/me', {});
    if (!res.ok && res.status !== 401) { toast(errorText(res, ACC_ERRORS), 'bi-exclamation-octagon'); return; }
    setUser(null);
    toast(t('acc.deleted'), 'bi-trash3');
    mode = 'login';
    renderAccount();
  }

  /* ---------- start: is the secure server there? ---------- */
  (async () => {
    const health = await api('GET', '/health');
    if (!health.ok || health.app !== 'cyber-security-mhk') return;   // static hosting → stay in demo mode

    ext.contactSender = async payload => {
      const res = await api('POST', '/contact', payload);
      return res.ok ? { ok: true, mode: 'server' } : { ok: false, message: errorText(res, CONTACT_ERRORS) };
    };
    // The contact form stays hidden on static hosting (nothing could receive it); here the server does.
    const formCard = $('#contact-form-card');
    if (formCard) formCard.hidden = false;
    ext.progressListeners.push(() => { if (!syncing) pushState(); });
    if (LABS) LABS.onChange(() => { if (!syncing) pushState(); });

    $('#account-btn')?.addEventListener('click', renderAccount);
    onLangChange(() => { setUser(user); if (isAccountOpen()) renderAccount(); });

    const me = await api('GET', '/me');
    setUser(me.ok ? me.user : null);
    if (me.ok && me.user) applyServerState(me.state);
  })();
})();
