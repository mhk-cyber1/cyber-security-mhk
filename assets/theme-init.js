/* =========================================================
   CYBER SECURITY MHK — assets/theme-init.js
   Runs in <head> before the page paints, so the saved
   theme never "flashes" (dark is the default), and opens the
   Arabic or English version of the page for the visitor.
   (Kept as a file because the Content-Security-Policy
   blocks inline scripts.)
   ========================================================= */
(function () {
  'use strict';
  var root = document.documentElement;
  var read = function (key) {
    try { return JSON.parse(localStorage.getItem('mhk:' + key)); } catch (e) { return null; }
  };

  var theme = read('theme');
  root.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');

  // The home page boot screen plays once per visit (browser session), not on every return to the home page
  try { if (sessionStorage.getItem('mhk:booted')) root.classList.add('boot-seen'); } catch (e) { /* storage blocked */ }

  var saved = read('lang');
  var browserAr = (navigator.language || 'en').toLowerCase().indexOf('ar') === 0;

  // Every page exists in English (root) and Arabic (ar/). Open the visitor's version:
  // their saved choice, or, if they never chose, an Arabic browser opens Arabic pages.
  // Search engines have no saved choice and an English browser, so they stay on the URL they asked for.
  if (root.getAttribute('data-lang-mode') !== 'runtime') {
    var pageLang = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';
    var want = saved === 'ar' || saved === 'en' ? saved : (pageLang === 'en' && browserAr ? 'ar' : pageLang);
    var alt = root.getAttribute('data-alt');
    if (want !== pageLang && alt) {
      // Keep this page hidden while the other version opens, so its text never flashes
      root.classList.add('i18n-wait');
      setTimeout(function () { root.classList.remove('i18n-wait'); }, 3000);
      location.replace(alt + location.search + location.hash.replace(/^#(en|ar)-/, '#' + want + '-'));
    }
    return;
  }

  // 404.html is one file for both languages: translate it after load, like before
  var lang = saved === 'ar' || saved === 'en' ? saved : (browserAr ? 'ar' : 'en');
  if (lang === 'ar') {
    root.setAttribute('lang', 'ar');
    root.setAttribute('dir', 'rtl');
    // Hide the English text until script.js has translated the page (see pages.css)
    root.classList.add('i18n-wait');
    // Safety net: never keep the page hidden if a script fails to load
    setTimeout(function () { root.classList.remove('i18n-wait'); }, 1500);
  }
})();
