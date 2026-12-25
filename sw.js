'use strict';

const CACHE_VERSION = 'bettersanmanueltarlac-v1';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/assets/css/style.css',
  '/assets/css/ui-enhancements.css',
  '/assets/images/logo/favicon.svg',
  '/assets/images/logo/logo-wordmark-dark.svg',
  '/assets/images/logo/logo-wordmark-light.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Bypass cross-origin CDN requests (Leaflet, Open-Meteo, Windy, Facebook, OSM)
  if (url.origin !== self.location.origin) return;

  // Network-first for same-origin HTML, CSS, JS, and JSON with offline fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') return caches.match('/offline.html');
          return new Response('', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
