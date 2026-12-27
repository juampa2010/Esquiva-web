// Esquiva · service worker: funciona sin conexión (las llamadas a GitHub no se cachean)
const CACHE = 'esquiva-v2.9.223';
const FILES = ['./', './index.html', './horizonte.html', './horizonte.js', './artefacto.webp', './premios.webp', './capsula.webp', './musica-intro.mp3', './musica-2d-libre.mp3', './musica-2d-aventura.mp3', './musica-3d-libre.mp3', './musica-3d-aventura.mp3', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './icon-512-maskable.png', './titanes/titan0.webp', './titanes/titan1.webp', './titanes/titan2.webp', './titanes/titan3.webp', './titanes/titan4.webp'];
// 2.9.222: siempre pide la versión nueva al servidor (sin caché HTTP intermedia)
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
