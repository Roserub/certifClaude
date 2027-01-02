// La vignette de chaque leçon, prise dans son propre film : son décor, ses couleurs et son objet, sans aucun texte.
// Elle habille les cartes « Pour aller plus loin » (la fin des vidéos, et la page qui veut la reprendre).
//   node tools/affiches.mjs            refait toutes les images (apercus/) et src/affiches.js
//   node tools/affiches.mjs <id>…      seulement ces leçons
//   … --planche <sortie.png>           avec une planche des images, à regarder
// content/affiches.json : pour chaque leçon, [numéro du plan, centre x, centre y, largeur du cadrage] en fraction de l'image 960×540.
// Les couleurs viennent de content/salles.json (la salle de chaque film).
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { css } from './build.mjs';
import { caler } from './videos.mjs';
import { typoTout, typoJS } from './typo.mjs';

const pw = createRequire(path.resolve(process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const args = process.argv.slice(2), ip = args.indexOf('--planche'), planche = ip < 0 ? null : args.splice(ip, 2)[1];
const choix = JSON.parse(fs.readFileSync('content/affiches.json', 'utf8')), salles = JSON.parse(fs.readFileSync('content/salles.json', 'utf8'));
const ids = args.length ? args : Object.keys(choix);
const base = ['neon', 'scene', 'batiments', 'tableau', 'films'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')), style = css();
const L = 480, H = 300;
fs.mkdirSync('apercus', { recursive: true });
const b = await pw.chromium.launch();
for (const id of ids) {
  const [k, cx, cy, large] = choix[id], V = typoTout(caler(id)), p = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 2 });
  await p.setContent(`<style>${style}\nbody{margin:0;background:#0b0718}#h text,#h foreignObject{display:none!important}</style><div id="h" class="v-film" style="position:relative;width:960px;height:540px"></div>`);
  for (const c of base) await p.addScriptTag({ content: c });
  await p.addScriptTag({ content: typoJS(fs.readFileSync(`src/films/${id}.js`, 'utf8')) });
  await p.evaluate(async ([id, V, k]) => { await document.fonts.ready; const M = FILM.monte(document.getElementById('h'), id, { ...V, plans: V.plans.map((q) => ({ ...q, parle: [] })) }); M.montre((V.plans[k + 1]?.t ?? V.duree) - 0.35, k, 'paysage'); }, [id, V, k]);
  const w = large * 960, h = (w * H) / L, x = Math.min(960 - w, Math.max(0, cx * 960 - w / 2)), y = Math.min(540 - h, Math.max(0, cy * 540 - h / 2));
  const vue = (await p.screenshot({ clip: { x, y, width: w, height: h } })).toString('base64');
  const webp = await p.evaluate(async ([s, L, H]) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = L; c.height = H; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, L, H); return c.toDataURL('image/webp', 0.8).split(',')[1]; }, [vue, L, H]);
  fs.writeFileSync(`apercus/${id}.webp`, Buffer.from(webp, 'base64'));
  await p.close(); process.stdout.write('.');
}

const fiches = Object.fromEntries(Object.keys(choix).filter((id) => fs.existsSync(`apercus/${id}.webp`)).map((id) => [id, [createHash('sha1').update(fs.readFileSync(`apercus/${id}.webp`)).digest('hex').slice(0, 8), ...['h', 'm', 'o'].map((c) => salles[id][c])]]));
fs.writeFileSync('src/affiches.js', `/* La vignette de chaque leçon (apercus/), prise dans son film. Fichier écrit par tools/affiches.mjs : ne pas le modifier à la main.
   AFFICHE(id) : l'image en SVG (160 × 100), lisible de 110 à 300 px de large. AFFICHE.url(id) : son adresse. AFFICHE.couleurs(id) : { h, m, o } (haut, mur, accent). */
globalThis.AFFICHE = (() => {
  const A = ${JSON.stringify(fiches).replace(/\],/g, '],\n    ')};
  const url = (id) => (A[id] ? \`apercus/\${id}.webp?v=\${A[id][0]}\` : '');
  const f = (id) => (A[id] ? \`<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="\${url(id)}" width="160" height="100" preserveAspectRatio="xMidYMid slice"/></svg>\` : '');
  f.url = url;
  f.couleurs = (id) => (A[id] ? { h: A[id][1], m: A[id][2], o: A[id][3] } : { h: '#241a49', m: '#3a2a5c', o: '#f2b83d' });
  return f;
})();
`);

if (planche) {
  const q = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await q.setContent(`<body style="margin:4px;background:#fff;display:grid;grid-template-columns:repeat(6,1fr);gap:5px;font:bold 12px sans-serif">${Object.keys(fiches).map((id) => `<div><img style="width:100%;display:block" src="data:image/webp;base64,${fs.readFileSync(`apercus/${id}.webp`).toString('base64')}">${id}</div>`).join('')}</body>`);
  await q.screenshot({ path: planche, fullPage: true });
}
await b.close();
console.log(`\n${Object.keys(fiches).length} vignettes, ${(fs.readdirSync('apercus').reduce((s, f) => s + fs.statSync('apercus/' + f).size, 0) / 1024) | 0} Ko`);
