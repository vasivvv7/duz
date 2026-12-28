// Oflayn iş: bütün fayllar ilk girişdə yaddaşa düşür. İnternet varsa həmişə təzəsi gəlir.
const CACHE = 'duz-v7';
const CORE = ['./', './index.html', './style.css', './cards.js', './engine.js', './net.js', './turn.js', './voice.js', './app.js', './fonts/onest-ext.woff2', './fonts/onest-latin.woff2', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon-2.png', './icons/icon-maska.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('duz-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const key = req.mode === 'navigate' ? './index.html' : req;
  const fresh = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; });
  const slow = new Promise(r => setTimeout(r, 3500)).then(() => caches.match(key)).then(hit => hit || fresh);
  e.respondWith(Promise.race([fresh, slow]).catch(() => caches.match(key).then(h => h || Response.error())));
});
