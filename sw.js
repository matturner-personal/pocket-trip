// Keeps a copy of the app so it opens with no signal. The version changes whenever a file does.
const NAME = 'pocket-trip-', VERSION = NAME + '228a14e2';
const FILES = ['./', './demo.js', './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/icon.svg', './index.html', './manifest.webmanifest'];
addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith(NAME) && n !== VERSION).map((n) => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./'))));
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
