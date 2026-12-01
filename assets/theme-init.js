/* =========================================================
   CYBER SECURITY MHK — assets/theme-init.js
   Runs in <head> before the page paints, so the saved
   theme and language never "flash". Dark is the default.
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

  // Language: the saved choice, otherwise the browser language
  var lang = read('lang');
  if (lang !== 'ar' && lang !== 'en') lang = (navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  if (lang === 'ar') {
    root.setAttribute('lang', 'ar');
    root.setAttribute('dir', 'rtl');
    // Hide the English text until script.js has translated the page (see pages.css)
    root.classList.add('i18n-wait');
    // Safety net: never keep the page hidden if a script fails to load
    setTimeout(function () { root.classList.remove('i18n-wait'); }, 1500);
  }
})();
