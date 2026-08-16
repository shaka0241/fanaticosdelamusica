// Cache name versioned para facilitar invalidaciones
const CACHE_NAME = "fanaticos-cache-v2";

// Recursos del app shell que deben estar disponibles offline
const APP_SHELL = [
  "/",
  "/manifest.json",
  "/logo.jpeg",
  "/favicon.ico",
  "/favicon.svg",
  "/icon-192x192.png",
  "/icon-512x512.png",
];

// Instalación: precargar el app shell y activar inmediatamente
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

// Activación: limpiar cachés antiguas y tomar control de los clientes
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Estrategia: network-first con fallback a caché y al shell offline.
// Para GET de páginas (navegación) usamos network-first para tener siempre
// contenido fresco, pero con fallback offline.
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Ignorar métodos que no sean GET y esquemas no http(s)
  if (request.method !== "GET" || !request.url.startsWith("http")) {
    return;
  }

  // Navegaciones: network-first, fallback a caché y luego a la página offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("/")),
        ),
    );
    return;
  }

  // Otros recursos (imágenes, estilos, JS): stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || network;
    }),
  );
});
