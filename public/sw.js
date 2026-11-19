const CACHE_NAME = 'lumenpax-v4.0-unified-downloads';
const SACRED_ART_CACHE = 'lumenpax-sacred-art-cache';

const STATIC_PRECACHE = [
  '/offline.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/images/marian_default.jpg',
  '/images/saint_default.jpg'
];

// Rutas esenciales offline-first (evita tormenta de 120 fetches concurrentes en el evento install de WebKit)
const ROUTES = ['', '/rezo'];
const PRECACHE_LOCALES = ['es', 'en'];
const ROUTE_PRECACHE = PRECACHE_LOCALES.flatMap((l) => ROUTES.map((r) => `/${l}${r}`));

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) => {
        return Promise.all(STATIC_PRECACHE.map((asset) => cache.add(asset).catch(() => {}))).then(() =>
          Promise.all(ROUTE_PRECACHE.map((route) => cache.add(route).catch(() => {})))
        );
      }),
      caches.open(SACRED_ART_CACHE).then((cache) => {
        return cache.addAll([
          '/images/marian_default.jpg',
          '/images/saint_default.jpg'
        ]).catch(() => {});
      })
    ])
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== SACRED_ART_CACHE) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Solo interceptar peticiones GET
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Ignorar extensiones de navegador y esquemas no http
  if (!url.protocol.startsWith('http')) return;

  // Exclusión estricta de /api/og/** y cualquier URL con ?download=1 del SW (NetworkOnly)
  if (
    url.pathname.startsWith('/api/og/') ||
    url.searchParams.get('download') === '1' ||
    url.searchParams.get('download') === 'true'
  ) {
    return;
  }

  // 1. Detección y Caché Permanente de Arte Sacro (Offline-First para zonas sin red)
  const isSacredArt =
    (url.hostname.includes('supabase.co') && url.pathname.includes('/storage/v1/object/public/sacred_art/')) ||
    url.pathname.startsWith('/images/') ||
    (url.hostname.includes('wikimedia.org') && url.pathname.match(/\.(jpg|jpeg|png|webp)$/i));

  if (isSacredArt) {
    const hasCacheBuster = url.searchParams.has('t') || url.searchParams.has('v');

    if (hasCacheBuster) {
      // Busteo activo de caché: Network-First para reflejar cambios inmediatos del administrador
      event.respondWith(
        fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(SACRED_ART_CACHE).then((cache) => {
                cache.put(request, copy);
                // Purgar versiones antiguas de este mismo archivo base en caché
                const baseUrl = url.origin + url.pathname;
                cache.keys().then((keys) => {
                  for (const key of keys) {
                    if (key.url.startsWith(baseUrl) && key.url !== request.url) {
                      cache.delete(key);
                    }
                  }
                });
              });
            }
            return response;
          })
          .catch(() => {
            return caches.match(request).then((cached) => {
              if (cached) return cached;
              const fallback = url.pathname.toLowerCase().includes('marian')
                ? '/images/marian_default.jpg'
                : '/images/saint_default.jpg';
              return caches.match(fallback);
            });
          })
      );
      return;
    }

    event.respondWith(
      caches.open(SACRED_ART_CACHE).then((cache) => {
        return cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request)
            .then((response) => {
              if (response && response.status === 200) {
                cache.put(request, response.clone());
              }
              return response;
            })
            .catch(() => {
              const fallback = url.pathname.toLowerCase().includes('marian')
                ? '/images/marian_default.jpg'
                : '/images/saint_default.jpg';
              return caches.match(fallback);
            });
        });
      })
    );
    return;
  }

  // Ignorar llamadas de Supabase REST o APIs de servidor para no interferir con datos de sesión
  if (url.hostname.includes('supabase.co') || url.pathname.startsWith('/api/')) return;

  // 2. Para navegación HTML y bundles de código (_next): Network-First con fallback a Caché
  if (
    request.mode === 'navigate' ||
    request.headers.get('accept')?.includes('text/html') ||
    url.pathname.startsWith('/_next/')
  ) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          return caches.match(request).then((cachedResponse) => {
            if (cachedResponse) return cachedResponse;
            if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
              return caches.match('/offline.html');
            }
            return Response.error();
          });
        })
    );
    return;
  }

  // 3. Para assets multimedia estáticos (fuentes, iconos, audios mp3): Cache-First con Network Fallback
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response.status === 200 && url.pathname.match(/\.(png|jpg|jpeg|svg|webp|woff2|ico|mp3)$/)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => Response.error());
    })
  );
});

// Soporte de Notificaciones PWA y Recordatorios Litúrgicos
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const urlToOpen = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen);
      }
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, options } = event.data;
    if (self.registration && self.registration.showNotification) {
      self.registration.showNotification(title, {
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        ...options
      });
    }
  }
});
