const CACHE = 'hair-factory-v4.2';
const CORE = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './404.html', './robots.txt', './assets/logo.png', './assets/catalogo-estilos.jpg',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './assets/styles/fade-clasico.jpg', './assets/styles/french-crop.jpg', './assets/styles/curly-fade.jpg',
  './assets/styles/raya-lateral.jpg', './assets/styles/texturizado.jpg', './assets/styles/buzz-cut.jpg',
  './assets/styles/media-melena.jpg', './assets/styles/undercut.jpg', './assets/styles/mullet.jpg',
  './assets/styles/corte-infantil.jpg', './assets/styles/barba-corta.jpg', './assets/styles/barba-3-dias.jpg',
  './assets/styles/barba-media.jpg', './assets/styles/barba-larga.jpg', './assets/styles/barba-definida.jpg',
  './assets/styles/barba-degradada.jpg', './assets/styles/bigote-perilla.jpg', './assets/styles/bigote.jpg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match('./')))
  );
});
