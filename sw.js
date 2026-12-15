// 電波がなくても開けるように、ページを保存しておく
const CACHE = 'shuppin-v69';
const FILES = ['./', './index.html', './manifest.json', './icon.png', './partnames.js', './clearx.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return;   // Googleの中継などほかのサイトは対象外
  if (new URL(e.request.url).pathname.includes('/zaiko/')) return;  // 在庫カタログは対象外
  // ネットにつながれば最新を取り、つながらなければ保存しておいたものを使う
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
