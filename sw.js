const CACHE_NAME = 'valo-v47';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'translations.js',
  'manifest.json',
  'icon.png',
  'favicon.png'
];

self.addEventListener('message', (e) => {
  if (e.data && e.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[Service Worker Valo] Eliminando caché obsoleta:', name);
            return caches.delete(name);
          })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('/api/push/')) {
    return;
  }
  const isNavigation = e.request.mode === 'navigate' ||
    e.request.url.endsWith('index.html') ||
    e.request.url.endsWith('/valo/') ||
    e.request.url.endsWith('/valo') ||
    e.request.url === self.location.origin + '/';

  const isApiRequest = e.request.url.includes('dolarapi.com') ||
    e.request.url.includes('dolarvzla.com') ||
    e.request.url.includes('criptoya.com');

  if (isNavigation || isApiRequest) {
    // Estrategia Network-First: Intentar red primero para obtener siempre el último despliegue o tasas reales al día.
    // Si falla (offline en iOS/Android), servir desde la caché guardada.
    e.respondWith(
      fetch(isNavigation ? new Request(e.request, { cache: 'no-cache' }) : e.request)
        .then((response) => {
          if (response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return response;
        })
        .catch(() => {
          return caches.match(e.request).then((res) => {
            return res || caches.match('index.html') || caches.match('./');
          });
        })
    );
  } else {
    // Para recursos estáticos (imágenes, manifest, etc.), Cache-First con fallback de red
    e.respondWith(
      caches.match(e.request).then((res) => {
        return res || fetch(e.request).then((response) => {
          if (response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return response;
        });
      })
    );
  }
});

self.addEventListener('push', (event) => {
  let payload = {
    title: '✨ Nueva Tasa BCV Publicada',
    body: 'Toca para ver la cotización actualizada en Valo.',
    tag: 'valo-bcv-rate',
    url: './'
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch {
      const txt = event.data.text();
      if (txt) payload.body = txt;
    }
  }

  const scopeBase = (self.registration && self.registration.scope) || self.location.href;
  const iconUrl = new URL('icon.png', scopeBase).href;
  const targetUrl = new URL(payload.url || './', scopeBase).href;

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: iconUrl,
      badge: iconUrl,
      tag: payload.tag,
      renotify: true,
      data: { url: targetUrl }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const scopeBase = (self.registration && self.registration.scope) || self.location.href;
  const targetUrl = event.notification?.data?.url || new URL('./', scopeBase).href;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
