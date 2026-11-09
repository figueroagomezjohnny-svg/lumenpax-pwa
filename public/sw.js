const CACHE_NAME = 'lumenpax-v2.8-i18n-ux-sync';

const STATIC_PRECACHE = [
  '/offline.html',
  '/manifest.json',
  '/favicon.ico',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/images/marian_default.jpg',
  '/images/saint_default.jpg'
];

// Rutas principales en los 15 idiomas vivos (se intentan cachear una a una; un fallo no aborta la instalación)
const ROUTES = ['', '/rezo', '/santoral', '/comunidad', '/intercesion', '/devocionario', '/novena', '/ajustes'];
const PRECACHE_LOCALES = [
  'es', 'en', 'pt', 'it', 'fr',
  'de', 'pl', 'hr', 'tl', 'id',
  'vi', 'ko', 'ml', 'sw', 'ht'
];
const ROUTE_PRECACHE = PRECACHE_LOCALES.flatMap((l) => ROUTES.map((r) => `/${l}${r}`));

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_PRECACHE).then(() =>
        Promise.all(ROUTE_PRECACHE.map((route) => cache.add(route).catch(() => {})))
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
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

  // Ignorar llamadas de Supabase o APIs externas para no interferir con datos dinámicos
  if (url.hostname.includes('supabase.co') || url.pathname.startsWith('/api/')) return;

  // Para navegación HTML y bundles de código (_next): Network-First con fallback a Caché
  // Esto garantiza que cualquier actualización de UI/idiomas se refleje de inmediato en vivo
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

  // Para assets multimedia estáticos (fuentes, iconos, imágenes, audios mp3): Cache-First con Network Fallback
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.status === 200 && url.pathname.match(/\.(png|jpg|jpeg|svg|webp|woff2|ico|mp3)$/)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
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
