/* ═══════════════════════════════════════════════════════════
   Yo Guitarra — service worker
   Red primero para la navegación (con reserva en caché) y caché
   primero para el resto. El escenario real de esta app es un
   backstage o una sala de ensayo: ahí no hay señal.
   ═══════════════════════════════════════════════════════════ */

const VERSION = "yoguitarra-v1";
const SHELL = VERSION + "-shell";
const RUNTIME = VERSION + "-run";

const FILES = [
  "./",
  "./index.html",
  "./afinador.html",
  "./acordes.html",
  "./metronomo.html",
  "./biblioteca.html",
  "./assets/css/app.css",
  "./assets/js/app.js",
  "./assets/js/data.js",
  "./assets/js/chords.js",
  "./manifest.webmanifest",
  "./icons/favicon.svg",
  "./icons/favicon-32.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(SHELL)
      .then(c => c.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== SHELL && k !== RUNTIME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* Las fuentes viven en otro origen: no se pueden precargar en la
   instalación, pero sí guardarse la primera vez que se piden. */
const isFont = url =>
  url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  /* Navegación: intenta la red para traer la versión nueva y, si
     no hay, devuelve la copia de esa misma página — no la portada,
     que es lo que hacía sentir rota la app estando sin conexión. */
  if (req.mode === "navigate"){
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(SHELL).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match("./index.html")))
    );
    return;
  }

  if (isFont(url)){
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => {
          if (res && (res.ok || res.type === "opaque")){
            const copy = res.clone();
            caches.open(RUNTIME).then(c => c.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.status === 200 && res.type === "basic"){
          const copy = res.clone();
          caches.open(RUNTIME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => new Response("", { status:504, statusText:"Sin conexión" }));
    })
  );
});
