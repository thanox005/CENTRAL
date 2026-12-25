// Central de apps: guarda a tela para abrir sem internet.
// O nome do cache é "central-v" e um número porque os outros apps do mesmo
// github.io dividem o mesmo espaço: aqui só apagamos o que é da Central.
const VERSAO = 'central-v2';
const BASE = ['./', 'index.html', 'apps.js', 'manifest.json', 'icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^central-v\d+$/.test(k) && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Internet primeiro; sem internet, a cópia guardada.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const daCentral = r.url.startsWith(self.registration.scope);
  if (!daCentral && r.destination !== 'image') return;
  const chave = u.origin + u.pathname; // sem o que vem depois do ?, para não guardar repetido
  e.respondWith(caches.open(VERSAO).then(c =>
    fetch(r).then(x => { if (x.ok) c.put(chave, x.clone()); return x; })
      .catch(() => c.match(chave, { ignoreSearch: true })
        .then(x => x || (r.mode === 'navigate' ? c.match('index.html') : Response.error())))));
});
