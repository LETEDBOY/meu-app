/* sw.js */
// Aumente a versão sempre que alterar o código para forçar os telemóveis a atualizarem
const CACHE_VER = 'ponto-v36'; 

const ASSETS_STATIC = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/icon-192.png',
  '/assets/icon-512.jpg',
  '/css/theme.css',
  '/css/style.css',
  '/js/config.js',
  '/js/storage.js',
  '/js/db.js',
  '/js/auth.js',
  '/js/ui.js',
  '/js/app.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_VER)
      .then(c => c.addAll(ASSETS_STATIC))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VER).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = req.url;

  if (req.method !== 'GET') return;

  if (url.includes('script.google.com') || url.includes('firestore.googleapis.com') || url.includes('identitytoolkit')) {
    return;
  }

  if (!url.startsWith(self.location.origin)) {
    return;
  }

  e.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_VER).then(c => c.put(req, clone));
        }
        return res;
      })
      .catch(() => {
        return caches.match(req).then(cached => {
          return cached || caches.match('/index.html');
        });
      })
  );
});