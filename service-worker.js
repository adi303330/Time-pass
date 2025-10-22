
const CACHE_NAME = 'vibecheck-ai-cache-v3';
// Add the main script to the cache list to ensure offline functionality
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx', 
  '/manifest.json'
];

self.addEventListener('install', event => {
  self.skipWaiting(); // Activate worker immediately
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching app shell');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(cacheName => cacheName !== CACHE_NAME)
        .map(cacheName => {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
        })
      );
    }).then(() => self.clients.claim()) // Take control of all clients
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignore non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Ignore requests to different origins (e.g., CDNs, APIs)
  if (url.origin !== self.location.origin) {
    return;
  }

  // Use a Network First strategy for the main app shell files.
  // This ensures the user always gets the latest version if online,
  // but can still use the app offline.
  const isAppShell = url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/index.tsx';

  if (isAppShell) {
    event.respondWith(
      fetch(request)
        .then(response => {
          // If the network is available, cache the fresh version.
          if (response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => {
          // If the network fails, serve the cached version.
          return caches.match(request);
        })
    );
    return;
  }

  // For other same-origin requests (assets like manifest), use a cache-first strategy.
  event.respondWith(
    caches.match(request)
      .then(cachedResponse => {
        // If the asset is in the cache, return it.
        if (cachedResponse) {
          return cachedResponse;
        }
        // If not in the cache, fetch from the network, cache it, and return it.
        return fetch(request).then(networkResponse => {
          if (networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then(cache => {
                cache.put(request, responseToCache);
              });
          }
          return networkResponse;
        });
      })
  );
});
