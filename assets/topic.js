/* =========================================================
   CYBER SECURITY MHK — assets/topic.js
   Topic pages (fundamentals.html …):
     • side table of contents built from the visible article's <h2 id>
     • scroll spy that highlights the section being read
     • reading progress bar + estimated reading time
     • "Check yourself" questions with instant feedback
   The article exists twice (English + Arabic blocks); CSS shows
   the block of the current language and this file follows it.
   ========================================================= */
(function () {
  'use strict';

  const M = window.MHK;
  const article = document.getElementById('topic-article');
  if (!M || !article) return;
  const { $, $$, t, state, safe, Sound } = M;

  const tocList = $('#toc-list');
  const toc = $('#toc');
  const readEl = $('#topic-read');
  const fill = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const block = () => $(`.lang-block[data-lang="${state.lang === 'ar' ? 'ar' : 'en'}"]`, article) || $('.lang-block', article);

  let headings = [];
  let links = [];
  let activeId = '';

  /* ---------- reading progress bar ---------- */
  const bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  /* ---------- table of contents ---------- */
  function buildToc() {
    const current = block();
    headings = $$('h2[id]', current);
    tocList.innerHTML = '';
    links = headings.map(h => {
      const num = $('.t-num', h);
      const text = Array.from(h.childNodes).filter(n => n !== num).map(n => n.textContent).join('').trim();
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'toc-link';
      a.href = '#' + h.id;
      if (num) {
        const n = document.createElement('span');
        n.className = 'toc-num';
        n.textContent = num.textContent;
        a.appendChild(n);
      }
      const label = document.createElement('span');
      label.textContent = text;
      a.appendChild(label);
      li.appendChild(a);
      tocList.appendChild(li);
      return a;
    });
    activeId = '';
    spy();

    // Estimated reading time (≈200 words/min in English, ≈150 in Arabic)
    if (readEl) {
      const words = (current.textContent.trim().match(/\S+/g) || []).length;
      const minutes = Math.max(1, Math.round(words / (state.lang === 'ar' ? 150 : 200)));
      readEl.textContent = fill(t('topic.read'), { n: minutes });
    }
  }

  /* ---------- scroll spy + progress ---------- */
  function spy() {
    const line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72) + 90;
    let id = headings.length ? headings[0].id : '';
    for (const h of headings) {
      if (h.getBoundingClientRect().top - line <= 0) id = h.id; else break;
    }
    if (id !== activeId) {
      activeId = id;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
      // keep the active entry visible inside a long, scrolling table of contents
      const on = links.find(a => a.classList.contains('is-active'));
      const aside = on && on.closest('.topic-aside');
      if (on && aside && aside.scrollHeight > aside.clientHeight) {
        const top = on.offsetTop - aside.clientHeight / 2;
        aside.scrollTo({ top, behavior: 'auto' });
      }
    }
    const r = article.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : (r.top < 0 ? 1 : 0);
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  }

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; spy(); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // Table-of-contents clicks: smooth scroll, update the address bar, move focus for screen readers
  tocList.addEventListener('click', e => {
    const a = e.target.closest('.toc-link');
    if (!a) return;
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', '#' + target.id); } catch { /* file:// in some browsers */ }
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    if (window.innerWidth <= 1000 && toc) toc.open = false;
  });

  /* ---------- "Check yourself" questions ---------- */
  function initQuestions() {
    $$('.t-q', article).forEach(q => {
      const buttons = $$('.t-q-options button', q);
      const explain = $('.t-q-explain', q);
      const answer = Number(q.dataset.answer);
      buttons.forEach((b, i) => {
        b.addEventListener('click', () => {
          if (q.classList.contains('is-done')) return;
          const right = i === answer;
          q.classList.add('is-done', right ? 'is-right' : 'is-miss');
          buttons.forEach((x, j) => {
            x.disabled = true;
            if (j === answer) x.classList.add('is-correct');
            else if (j === i) x.classList.add('is-wrong');
          });
          b.setAttribute('aria-pressed', 'true');
          if (explain) {
            const verdict = document.createElement('span');
            verdict.className = 't-q-verdict';
            verdict.textContent = t(right ? 'topic.correct' : 'topic.wrong');
            explain.prepend(verdict);
            explain.hidden = false;
            explain.setAttribute('role', 'status');
          }
          if (right) Sound.success(); else Sound.error();
          updateScore(q.closest('.t-quiz'));
        });
      });
    });
  }

  function updateScore(quiz) {
    if (!quiz) return;
    const all = $$('.t-q', quiz);
    const done = all.filter(q => q.classList.contains('is-done'));
    if (done.length < all.length) return;
    const right = done.filter(q => q.classList.contains('is-right')).length;
    const out = $('.t-quiz-score', quiz);
    if (out) out.textContent = fill(t('topic.score'), { n: right, total: all.length });
  }

  /* ---------- start ---------- */
  if (toc && window.innerWidth <= 1000) toc.open = false;
  safe('topic toc', buildToc);
  safe('topic questions', initQuestions);
  M.onLangChange(() => safe('topic toc', buildToc));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);

  // Opened with a #section link: jump to that heading in the visible language
  if (location.hash.length > 1) {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    if (target && !target.offsetParent) {
      // the link points to the other language's heading: map en-xxx ⇄ ar-xxx
      const twin = document.getElementById(id.replace(/^(en|ar)-/, (m, l) => (l === 'en' ? 'ar-' : 'en-')));
      if (twin) setTimeout(() => twin.scrollIntoView({ block: 'start' }), 60);
    }
  }
})();
