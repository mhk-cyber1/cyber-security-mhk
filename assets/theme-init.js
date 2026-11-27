/* =========================================================
   CYBER SECURITY MHK — assets/theme-init.js
   Runs in <head> before the page paints so the saved
   light / dark theme never "flashes". Dark is the default.
   (Kept as a file because the Content-Security-Policy
   blocks inline scripts.)
   ========================================================= */
(function () {
  'use strict';
  var theme = 'dark';
  try {
    var saved = JSON.parse(localStorage.getItem('mhk:theme'));
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (e) { /* storage blocked: keep the default */ }
  document.documentElement.setAttribute('data-theme', theme);
})();
