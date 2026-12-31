/* Garde le cours sur l'appareil : il s'ouvre tout de suite, même sans réseau.
   La page gardée est servie d'abord, puis comparée à celle du site ; si elle a changé, la nouvelle prend sa place et la page ouverte est prévenue. */
const CACHE = 'certif-claude', PAGE = './', RESTE = ['manifest.webmanifest', 'icons/icone-192.png', 'icons/icone-512.png', ...['sombre', 'violoncelle', 'epique', 'rebours', 'poursuite', 'horloge', 'rebours-2', 'stress', 'choix', 'finale', 'ebauche-01', 'ebauche-02', 'ebauche-03', 'ebauche-05', 'ebauche-06', 'ebauche-11', 'ebauche-18', 'ebauche-25', 'armies', 'volatile', 'heroic', 'clash', 'faceoff', 'getaway', 'legend', 'colossus', 'exotic', 'calme', 'ville'].map((n) => `src/sons/qcm-${n}.mp3`)];
/* La version est écrite dans la page. La date ou l'etag du fichier changent à chaque mise en ligne, même quand la page est identique. */
const version = async (r) => (await r.clone().text()).match(/<meta name="version" content="(\w+)">/)?.[1];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE, ...RESTE])).then(() => self.skipWaiting())));
/* Les musiques retirées du site quittent aussi l'appareil, comme les voix gardées sans leur version (?v=…) : elles peuvent être périmées. */
const menage = async () => { const c = await caches.open(CACHE); for (const k of await c.keys()) { const u = new URL(k.url), p = u.pathname; if ((p.includes('/src/sons/') && !RESTE.some((f) => p.endsWith('/' + f))) || (p.includes('/videos/') && !u.searchParams.has('v'))) await c.delete(k); } };
/* Une nouvelle version d'une voix remplace l'ancienne. */
const garde = async (c, req, r) => { for (const k of await c.keys(req, { ignoreSearch: true })) await c.delete(k); await c.put(req, r); };
self.addEventListener('activate', (e) => e.waitUntil(menage().then(() => self.clients.claim())));

async function rafraichir(ancienne) {
  const r = await fetch(PAGE, { cache: 'no-cache' });
  if (r.ok && (!ancienne || await version(r) !== await version(ancienne))) {
    await (await caches.open(CACHE)).put(PAGE, r.clone());
    if (ancienne) for (const c of await self.clients.matchAll()) c.postMessage('nouvelle-version');
  }
  return r;
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    if (u.pathname !== new URL(PAGE, self.registration.scope).pathname && !u.pathname.endsWith('/index.html')) return;
    e.respondWith(caches.match(PAGE).then((gardee) => {
      const neuve = rafraichir(gardee?.clone());
      if (!gardee) return neuve;
      e.waitUntil(neuve.catch(() => { /* pas de réseau : la page gardée suffit */ }));
      return gardee;
    }));
  } else if (RESTE.some((f) => u.pathname.endsWith('/' + f))) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
  } else if (/\/videos\/[\w-]+\.mp3$/.test(u.pathname) && !e.request.headers.has('range')) {
    /* Les voix des vidéos ne sont pas toutes prises d'avance : chacune est gardée à sa première écoute. Son adresse porte sa version (tools/videos.mjs) : une voix refaite n'est donc jamais confondue avec l'ancienne. */
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.status === 200) e.waitUntil(garde(c, e.request, r.clone())); return r; })));
  }
});
