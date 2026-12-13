const CACHE_NAME = 'prince-legacy-shell-v1';
const APP_SHELL = [
  '/',
  '/manifest.webmanifest',
  '/prince-legacy-icon.png',
  '/images/prince-legacy-hero.jpg',
  '/images/legacy-versailles-fountain.jpg',
  '/images/legacy-garden-fountain.jpg',
  '/images/legacy-ceramic-bowl.jpg',
  '/images/legacy-elevated-feeder.jpg',
  '/images/prince-bed.jpg',
  '/images/prince-furniture.jpg',
  '/images/legacy-walnut-daybed.jpg',
  '/images/legacy-quilted-blanket.jpg',
  '/images/legacy-keepsake-basket.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/')));
    return;
  }
  if (url.pathname.startsWith('/images/') || url.pathname.startsWith('/assets/') || url.pathname === '/manifest.webmanifest' || url.pathname === '/prince-legacy-icon.png') {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
