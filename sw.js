self.addEventListener('install', (e) => {
    e.waitUntil(
      caches.open('inknotes-v1').then((cache) => cache.addAll([
        './',
        './index.html',
        './manifest.json'
      ]))
    );
  });
  
  self.addEventListener('fetch', (e) => {
    e.respondWith(
      caches.match(e.request).then((response) => response || fetch(e.request))
    );
  });

let timeout = null;
canvas.addEventListener('pointerup', () => {
    isDrawing = false;
    clearTimeout(timeout);
    timeout = setTimeout(saveToCloud, 1000); // Wait 1 second after last stroke
});