const CACHE_NAME = 'barberia-kevin-v1';
const ASSETS = [
  './index.html',
  './logo.jpg',
  './fotoPortada.jpeg',
  './foto1barberia.jpeg',
  './fadeConDiseno.webp',
  './corteEjecutivo.avif'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
