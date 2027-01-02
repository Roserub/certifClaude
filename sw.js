/* Garde le cours sur l'appareil : il s'ouvre tout de suite, même sans réseau.
   La page gardée est servie d'abord, puis comparée à celle du site ; si elle a changé, la nouvelle prend sa place et la page ouverte est prévenue.
   Ses données (donnees/, listées dans sa meta « donnees ») sont gardées avec elle. Les musiques et les voix le sont à leur première écoute, pour ne pas
   faire payer vingt mégaoctets à un forfait mobile ; hors forfait mobile, la page demande aussi les musiques d'avance. */
const CACHE = 'certif-claude', PAGE = './', FIXE = ['manifest.webmanifest', 'icons/icone-192.png', 'icons/icone-512.png'];
const MUSIQUES = ['sombre', 'violoncelle', 'epique', 'rebours', 'poursuite', 'horloge', 'rebours-2', 'stress', 'choix', 'finale', 'guerre', 'ebauche-01', 'ebauche-02', 'ebauche-03', 'ebauche-05', 'ebauche-06', 'ebauche-11', 'ebauche-18', 'ebauche-25', 'armies', 'volatile', 'heroic', 'clash', 'faceoff', 'getaway', 'legend', 'colossus', 'exotic', 'calme', 'ville'].map((n) => `src/sons/qcm-${n}.mp3`);
/* La version est écrite dans la page. La date ou l'etag du fichier changent à chaque mise en ligne, même quand la page est identique. */
const version = async (r) => (await r.clone().text()).match(/<meta name="version" content="(\w+)">/)?.[1];
const donnees = async (r) => ((await r?.clone().text())?.match(/<meta name="donnees" content="([^"]*)">/)?.[1] || '').split(' ').filter(Boolean).map((x) => { const [n, v] = x.split(':'); return `donnees/${n}.js?v=${v}`; });
const absolue = (u) => new URL(u, self.registration.scope).href;
/* Ajoute ce qui manque, fichier par fichier : une coupure ne fait pas tout recommencer. */
const complete = async (c, urls) => { for (const u of urls) if (!(await c.match(u))) await c.add(u); };

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE), r = await fetch(PAGE, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status);
  /* Le manifest et les icônes gardent leur nom quand ils changent : ils sont redemandés au site, sinon l'appareil garderait les anciens. */
  await c.addAll(FIXE.map((u) => new Request(u, { cache: 'no-cache' }))); await complete(c, await donnees(r)); await c.put(PAGE, r); await self.skipWaiting();
})()));
/* Ce qui ne sert plus quitte l'appareil : données d'anciennes versions, musiques retirées du site, voix gardées sans leur version (?v=…), qui peuvent être périmées. */
const menage = async (garder) => {
  const c = await caches.open(CACHE), utiles = new Set(garder.map(absolue));
  for (const k of await c.keys()) { const u = new URL(k.url), p = u.pathname; if ((p.includes('/donnees/') && !utiles.has(k.url)) || (p.includes('/src/sons/') && !MUSIQUES.some((f) => p.endsWith('/' + f))) || ((p.includes('/videos/') || p.includes('/apercus/')) && !u.searchParams.has('v'))) await c.delete(k); }
};
/* Une nouvelle version d'une voix remplace l'ancienne. */
const garde = async (c, req, r) => { for (const k of await c.keys(req, { ignoreSearch: true })) await c.delete(k); await c.put(req, r); };
self.addEventListener('activate', (e) => e.waitUntil((async () => { await menage(await donnees(await caches.match(PAGE))); await self.clients.claim(); })()));

async function rafraichir(ancienne) {
  const r = await fetch(PAGE, { cache: 'no-cache' });
  if (r.ok && (!ancienne || await version(r) !== await version(ancienne))) {
    /* Les données d'abord : la page gardée doit toujours avoir les siennes, même hors ligne. Celles de la page ouverte restent jusqu'à la fois suivante. */
    const c = await caches.open(CACHE), neuves = await donnees(r), avant = await donnees(ancienne);
    await complete(c, neuves); await c.put(PAGE, r.clone()); await menage([...neuves, ...avant]);
    if (ancienne) for (const x of await self.clients.matchAll()) x.postMessage('nouvelle-version');
  }
  return r;
}

self.addEventListener('message', (e) => { if (e.data === 'garde-les-musiques') e.waitUntil(caches.open(CACHE).then((c) => complete(c, MUSIQUES)).catch(() => { /* à la prochaine visite */ })); });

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
  } else if (e.request.headers.has('range')) {
    /* Un morceau de fichier : le réseau seul sait le découper. */
  } else if (/\/donnees\/[\w-]+\.js$/.test(u.pathname) || FIXE.concat(MUSIQUES).some((f) => u.pathname.endsWith('/' + f))) {
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.status === 200) e.waitUntil(c.put(e.request, r.clone())); return r; })));
  } else if (/\/(videos\/[\w-]+\.mp3|apercus\/[\w-]+\.webp)$/.test(u.pathname)) {
    /* Les voix des vidéos et les vignettes des leçons ne sont pas prises d'avance : chacune est gardée à la première fois. Son adresse porte sa version (tools/videos.mjs) : une voix refaite n'est donc jamais confondue avec l'ancienne. */
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.status === 200) e.waitUntil(garde(c, e.request, r.clone())); return r; })));
  }
});
