// Offline cache. Generated into dist/sw.js at build time (see vite.config.js).
// - App files: cached on install, served cache-first (they have hashed names).
// - Pages: network first, falling back to the cached app.
// - Sign videos shipped with the app (media/): stored by the page in
//   MEDIA (see src/ui/media.js); kept across app updates.
// - YouTube and other sites: never cached (their videos are not ours to copy).
const CACHE = 'sign-practice-__VERSION__';
const MEDIA = 'sign-practice-media-v1';
const ASSETS = [/*BUILD_ASSETS*/];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== MEDIA).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
