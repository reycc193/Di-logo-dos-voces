// ╔══════════════════════════════════════════════════════════╗
// ║  Service Worker — Diálogo de Voces · Martí & Fidel      ║
// ║  Soporte completo OFFLINE                               ║
// ╚══════════════════════════════════════════════════════════╝

const CACHE = 'dialogo-voces-v1.0';
const ASSETS = [
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&display=swap'
];

// ── INSTALL: cachear assets esenciales ─────────────────────
self.addEventListener('install', event => {
  console.log('[SW] Instalando...');
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(['/index.html', '/manifest.json']))
      .then(() => self.skipWaiting())
  );
});

// ── ACTIVATE: limpiar caches viejos ────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// ── FETCH: Cache First → Network ───────────────────────────
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // API de Anthropic y API de Claude: siempre red
  if (url.hostname === 'api.anthropic.com') {
    event.respondWith(fetch(event.request));
    return;
  }

  // Fuentes Google: Cache First
  if (url.hostname.includes('fonts.g')) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(event.request, clone));
          return res;
        }).catch(() => new Response('', { status: 200 }));
      })
    );
    return;
  }

  // Todo lo demás: Cache First → Network
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(event.request, clone));
        }
        return res;
      }).catch(() => {
        if (event.request.destination === 'document') {
          return caches.match('/index.html');
        }
        return new Response('Sin conexión', { status: 503 });
      });
    })
  );
});

// ── MENSAJE: forzar actualización ──────────────────────────
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
