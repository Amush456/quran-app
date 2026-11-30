// Keeps the Quran text, fonts and opened tafsirs on the device so the app reads offline.
// Recitation audio streams from everyayah.com and needs a connection.
const V = 'quran-v1';
const CORE = ['./', './index.html', './quran.json', './fonts.css', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png',
  './fonts/amiri-quran-arabic-400-normal.woff2', './fonts/noto-kufi-arabic-arabic-400-normal.woff2', './fonts/noto-kufi-arabic-arabic-500-normal.woff2',
  './fonts/noto-kufi-arabic-arabic-700-normal.woff2', './fonts/noto-naskh-arabic-arabic-400-normal.woff2', './fonts/noto-naskh-arabic-arabic-600-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(e.request, copy)); }
    return res;
  })));
});
