/* Garde le cours sur l'appareil : il s'ouvre tout de suite, même sans réseau.
   La page gardée est servie d'abord, puis comparée à celle du site ; si elle a changé, la nouvelle prend sa place et la page ouverte est prévenue. */
const CACHE = 'certif-claude', PAGE = './', RESTE = ['manifest.webmanifest', 'icons/icone-192.png', 'icons/icone-512.png', ...['sombre', 'violoncelle', 'epique', 'rebours', 'tambours', 'poursuite', 'neon', 'cathedrale', 'horloge', 'calme', 'ville', 'armies', 'prelude', 'volatile', 'crypto', 'child', 'heroic', 'achilles', 'clash', 'crusade', 'faceoff', 'lead', 'hitman', 'teeth', 'getaway', 'chase', 'legend', 'reality', 'crisis', 'nerves', 'colossus', 'rising', 'launch', 'exotic', 'defense'].map((n) => `src/sons/qcm-${n}.mp3`)];
/* La version est écrite dans la page. La date ou l'etag du fichier changent à chaque mise en ligne, même quand la page est identique. */
const version = async (r) => (await r.clone().text()).match(/<meta name="version" content="(\w+)">/)?.[1];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE, ...RESTE])).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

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
    /* Les voix des vidéos ne sont pas toutes prises d'avance : chacune est gardée à sa première écoute. */
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.status === 200) e.waitUntil(c.put(e.request, r.clone())); return r; })));
  }
});
