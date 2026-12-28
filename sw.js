// Central de apps: guarda a tela para abrir sem internet.
// O nome do cache é "central-v" e um número porque os outros apps do mesmo
// github.io dividem o mesmo espaço: aqui só apagamos o que é da Central.
const VERSAO = 'central-v4';
const BASE = ['./', 'index.html', 'apps.js', 'manifest.json', 'icon-192.png'];
// Se faltar algum ícone no GitHub, a Central abre sem internet do mesmo jeito.
const ICONES = ['bolao.png', 'profit.png', 'rhcontrol.png', 'carne.svg', 'memoria.png', 'gestorxp.png', 'compras.png', 'boleia.png', 'nutridiet.png', 'vale-a-pena.svg', 'pedeai.svg'].map(i => 'icones/' + i);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE).then(() => Promise.allSettled(ICONES.map(i => c.add(i))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^central-v\d+$/.test(k) && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Outro app do mesmo github.io pode apagar esta cópia: quando a Central aparece na tela, guarda de novo o que faltar.
self.addEventListener('message', e => {
  if (e.data !== 'completar') return;
  e.waitUntil(caches.open(VERSAO).then(c => Promise.allSettled([...BASE, ...ICONES].map(i => c.match(i).then(x => x || c.add(i))))));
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
