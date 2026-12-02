/* =========================================================
   CYBER SECURITY MHK — service worker (offline support)
   ---------------------------------------------------------
   Source file: src/sw.js. tools/build.js fills in VERSION and
   PRECACHE and writes the finished sw.js to the project root,
   so edit this file, never the generated one.

   - Pages and files come from the network first, so visitors
     always see the latest version of the site.
   - Every page and file that loads is also kept on this device,
     so pages already opened still work without a connection.
   - Fonts and libraries in assets/vendor never change, so they
     come from the device first.
   - Nothing is sent anywhere, and /api/ requests (the optional
     Node server) are never touched.
   ========================================================= */
'use strict';

const VERSION = '16740c1e2efe';
const SHELL = 'mhk-shell-' + VERSION;        // the files every page needs (replaced on each update)
const PAGES = 'mhk-pages';                    // everything else that has been opened (kept across updates)
const PRECACHE = [
  './',
  'ar/',
  'index.html',
  'offline.html',
  'ar/index.html',
  'ar/offline.html',
  'style.css',
  'script.js',
  'assets/theme-init.js',
  'assets/data.js',
  'assets/labs-data.js',
  'assets/pages-data.js',
  'assets/academy-data.js',
  'assets/labs.js',
  'assets/topic.js',
  'assets/server-sync.js',
  'assets/labs.css',
  'assets/pages.css',
  'assets/logo.svg',
  'assets/icons/icon-192.png',
  'manifest.webmanifest',
  'assets/vendor/fonts/fonts.css',
  'assets/vendor/fonts/cairo-arabic-0.woff2',
  'assets/vendor/fonts/cairo-latin-2.woff2',
  'assets/vendor/fonts/cairo-latin-ext-1.woff2',
  'assets/vendor/fonts/inter-latin-4.woff2',
  'assets/vendor/fonts/inter-latin-ext-3.woff2',
  'assets/vendor/fonts/jetbrains-mono-latin-6.woff2',
  'assets/vendor/fonts/jetbrains-mono-latin-ext-5.woff2',
  'assets/vendor/fonts/orbitron-latin-7.woff2',
  'assets/vendor/bootstrap-icons/bootstrap-icons.min.css',
  'assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2'
];
const SLOW_MS = 5000;                         // on a slow network, show the saved copy after this long
const SCOPE = self.registration.scope;

/* Saved copies are keyed without the query string: glossary.html?q=dns and glossary.html share one copy. */
const keyOf = request => {
  const url = new URL(request.url);
  return url.origin + url.pathname;
};

const usable = response => response && response.ok && response.type === 'basic' && !response.redirected;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL)
      .then(cache => cache.addAll(PRECACHE.map(file => new Request(new URL(file, SCOPE).href, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('mhk-shell-') && key !== SHELL).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function handled(request) {
  if (request.method !== 'GET') return false;
  const url = new URL(request.url);
  return url.origin === self.location.origin && request.url.startsWith(SCOPE) && !url.pathname.startsWith('/api/');
}

function saved(request) {
  return caches.match(keyOf(request), { ignoreVary: true });
}

async function keep(request, response) {
  if (!usable(response)) return;
  const cache = await caches.open(PAGES);
  await cache.put(keyOf(request), response);
}

/* Network first: the fresh copy wins, the saved copy is the fallback. */
function networkFirst(event) {
  const { request } = event;
  const network = fetch(request);
  event.waitUntil(network.then(response => keep(request, response.clone())).catch(() => {}));

  return saved(request).then(copy => {
    if (copy) {
      const slow = new Promise(resolve => setTimeout(() => resolve(copy), SLOW_MS));
      return Promise.race([network.catch(() => copy), slow]);
    }
    return network.catch(async error => {
      if (request.mode === 'navigate') {
        const arabic = request.url.startsWith(SCOPE + 'ar/');
        const offline = await caches.match(new URL(arabic ? 'ar/offline.html' : 'offline.html', SCOPE).href);
        if (offline) return offline;
      }
      throw error;
    });
  });
}

/* Device first: for versioned vendor files that never change. */
async function deviceFirst(event) {
  const { request } = event;
  const copy = await saved(request);
  if (copy) return copy;
  const response = await fetch(request);
  event.waitUntil(keep(request, response.clone()).catch(() => {}));
  return response;
}

self.addEventListener('fetch', event => {
  if (!handled(event.request)) return;
  const vendor = new URL(event.request.url).pathname.includes('/assets/vendor/');
  event.respondWith(vendor ? deviceFirst(event) : networkFirst(event));
});
