/* Settle demo: offline support. Network first, so an updated demo shows straight away;
   the cached copy is used when there is no connection. */
const CACHE = 'settle-demo-v1';
const FILES = [
  './', 'index.html', 'dashboard.html', 'app.css', 'app.js', 'dashboard.js', 'teeth.js', 'manifest.webmanifest',
  'fonts/bricolage-grotesque-latin.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'img/tooth.png', 'img/toothbrush.png', 'img/raised_hand.png', 'img/face_exhaling.png', 'img/hyacinth.png',
  'img/speech_balloon.png', 'img/droplet.png', 'img/bubbles.png', 'img/light_bulb.png', 'img/spiral_calendar.png',
  'img/check_mark_button.png', 'img/sun.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }).then((hit) => hit || caches.match('index.html')))
  );
});
