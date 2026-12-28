/* ==========================================================================
   Service Worker — Offline App-Shell Caching for Gujarat TET Prep PWA
   ========================================================================== */

const CACHE_NAME = 'gujarat-tet-prep-v3';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icons/icon.svg',
  './data/syllabus.js',
  './data/questions.js',
  './data/questions-tet1-extra.js',
  './data/questions-tet2-common.js',
  './data/questions-tet2-ms.js',
  './data/questions-tet2-lang.js',
  './data/questions-tet2-ss.js',
  './js/storage.js',
  './js/analytics.js',
  './js/exam.js',
  './js/ui.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Same-origin shell files: cache-first with network update
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) {
          fetch(event.request).then((resp) => {
            if (resp && resp.ok) caches.open(CACHE_NAME).then((c) => c.put(event.request, resp));
          }).catch(() => {});
          return cached;
        }
        return fetch(event.request).then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return resp;
        }).catch(() => caches.match('./index.html'));
      })
    );
    return;
  }

  // External fonts: network-first, fallback to cache
  event.respondWith(
    fetch(event.request).then((resp) => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
      }
      return resp;
    }).catch(() => caches.match(event.request))
  );
});
