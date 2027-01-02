/* Les décors des leçons : une scène par leçon, dans src/decors/<leçon>.js, posée autour de la vidéo par decor() (app.js). Ici, la trousse commune.
   Chaque dessin voyage avec les données de sa leçon (donnees/m-<leçon>.js, tools/build.mjs) : la page n'en porte aucun.
   Ils donnent l'ambiance du bâtiment sans le dessiner. La vidéo est une zone interdite et rien d'important ne va dessous.
   Vérifier un dessin : node tools/decors-cache.mjs <leçon> --vues=<dossier>.
   « gens » : les personnages que la leçon présente pour la première fois, avec le nom que sa vidéo leur donne. Rien n'y bouge. */
globalThis.DECORS = (() => {
  const svg = (cl, vb, ar, corps) => `<svg class="${cl}" viewBox="${vb}" preserveAspectRatio="${ar}">${corps}</svg>`;
  const ciel = (corps) => svg('d-ciel', '0 0 1600 640', 'xMidYMin slice', corps), sol = (corps) => svg('d-sol', '0 0 1600 260', 'xMidYMax slice', corps);
  const gauche = (corps) => svg('d-g', '0 0 400 700', 'xMinYMax meet', corps), droite = (corps) => svg('d-d', '0 0 400 700', 'xMaxYMax meet', corps);
  /* Des nombres « au hasard » qui restent les mêmes d'une visite à l'autre. */
  const des = (graine) => () => (graine = (graine * 16807) % 2147483647) / 2147483647;
  const rond = (x, y, r, f, plus = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" ${plus}/>`;
  const halo = (id, c, o = 0.5) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const faisceau = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;

  /* La trousse des décors de src/decors/ : les calques, plus de quoi poser les formes. */
  const n0 = (v) => Math.round(v * 10) / 10;
  const R = (x, y, l, h, f, plus = '') => `<rect x="${n0(x)}" y="${n0(y)}" width="${n0(l)}" height="${n0(h)}" fill="${f}" ${plus}/>`;
  const F = (d, f, plus = '') => `<path d="${d}" fill="${f}" ${plus}/>`;
  const L = (d, c, e, plus = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const G = (x, y, corps, s = 1, a = 0, plus = '') => `<g transform="translate(${n0(x)} ${n0(y)})${a ? ` rotate(${n0(a)})` : ''}${s !== 1 ? ` scale(${s})` : ''}" ${plus}>${corps}</g>`;
  const T = (x, y, txt, taille, f, plus = '') => `<text x="${n0(x)}" y="${n0(y)}" text-anchor="middle" font-size="${taille}" font-weight="800" fill="${f}" ${plus}>${txt}</text>`;
  const fois = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const etoiles = (h, n, y, c = '#fff') => fois(n, () => rond(h() * 1600, h() * y, 0.8 + h() * 1.4, c, `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`));
  /* Une lueur ronde ou aplatie, avec son dégradé (« id » unique dans la scène). */
  const lueur = (id, x, y, rx, ry, c, o = 0.5) => `<defs>${halo(id, c, o)}</defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
  const ENCRE = '#1a0b2e';
  /* Le calque du téléphone seul : de part et d'autre du bâtiment, en haut. */
  const haut = (corps) => svg('d-tel', '0 0 390 300', 'xMidYMin meet', corps);
  globalThis.DKIT = { ciel, sol, gauche, droite, haut, des, rond, halo, faisceau, lueur, R, F, L, G, T, fois, etoiles, ENCRE };

  return {};
})();
/* Le décor d'une leçon, inscrit à la première demande. Un dessin chargé à la main pour l'essayer (tools/decors-cache.mjs) garde la priorité,
   et un dessin qui casse laisse les autres entiers. */
globalThis.decorDe = (id) => { const l = globalThis.DECOR_ATTENTE; while (l?.length) { const [k, dessine] = l.shift(); if (!DECORS[k]) try { dessine(); } catch (e) { console.error(e); } } return DECORS[id]; };
