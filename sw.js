const CACHE_NAME = 'mj-consulting-desk-v1.40';
const CORE_ASSETS = [
  './',
  './index.html',
  './desk-master.html',
  './astrologer.html',
  './tanglish-engine.js',
  './voice-tools.js',
  './master-lock.js',
  './notify-engine.js', './floating-notif.js',
  './desk-updater.js',
  './desk-playbook.js',
  './astro-profile.js',
  './desk-settings.js',
  './desk-analytics.js',
  './owner-audit.js',
  './desk-packages.js',
  './astro-terms.js',
  './manifest.json',
  './manifest-master.json',
  './manifest-astrologer.json',
  './icon-192.png',
  './icon-512.png',
  './icon-master-192.png',
  './icon-master-512.png',
  './icon-astro-192.png',
  './icon-astro-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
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
  if (url.origin !== location.origin || url.pathname.endsWith('version.json')) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      if (clients.length > 0) return clients[0].focus();
      return self.clients.openWindow('./');
    })
  );
});
