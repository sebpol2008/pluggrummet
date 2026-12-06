// Pluggrummet service worker: gör appen installerbar och snabb. AI-anrop till Google cachas aldrig.
const CACHE = 'pluggrummet-v36';
const SHELL = ['./', './index.html', './sync.js', './bank.js', './learn.js', './learn-kemi.js', './learn-fysik.js', './learn-matte.js', './learn-svenska.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './icon.svg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const put = (req, res) => { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); return res; };
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'generativelanguage.googleapis.com') return;
  if (url.hostname.endsWith('firebaseapp.com') || (url.hostname.endsWith('googleapis.com') && !url.hostname.startsWith('fonts.'))) return; // inloggning och synk cachas aldrig
  if (url.origin === self.location.origin) {
    // Nätet först så att du alltid får senaste versionen, cachen om du är offline.
    // cache: 'no-cache' = fråga alltid GitHub om det finns en nyare version (hoppar över webbläsarens 10-minuterscache).
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => put(req, r)).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  if (/(^|\.)cdnjs\.cloudflare\.com$|(^|\.)cdn\.jsdelivr\.net$|^fonts\.(googleapis|gstatic)\.com$|^www\.gstatic\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => put(req, r))));
  }
});
