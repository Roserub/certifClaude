// Dessine l'icône de l'application et ses tailles : node tools/icones.mjs (à relancer seulement si le dessin change)
import fs from 'node:fs';
import { createRequire } from 'node:module';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');

const ALLUME = ['#ffe2ad', '#ffc27a', '#ff9d5e', '#ff7fb4'];
const fenetre = (x, y, l, h, c) => (c < 0 ? `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="5" fill="#2b1650"/>`
  : `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="5" fill="${ALLUME[c]}" filter="url(#lueur)"/><rect x="${x}" y="${y}" width="${l}" height="${h}" rx="5" fill="${ALLUME[c]}"/>`);
const grille = (x, y, dx, dy, l, h, lignes) => lignes.flatMap((r, j) => r.map((c, i) => fenetre(x + i * dx, y + j * dy, l, h, c))).join('');

/* Deux tours devant le crépuscule : le même signe que dans l'en-tête du site. */
const dessin = (rayon) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" style="display:block">
<defs>
  <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0b3d"/><stop offset=".34" stop-color="#5a1f7f"/><stop offset=".62" stop-color="#d33f8e"/><stop offset=".84" stop-color="#ff8f62"/><stop offset="1" stop-color="#ffb067"/></linearGradient>
  <linearGradient id="soleil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8"/><stop offset=".55" stop-color="#ff9d5e"/><stop offset="1" stop-color="#ff5fa2"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#ffc27a" stop-opacity=".85"/><stop offset=".45" stop-color="#ff7f9d" stop-opacity=".4"/><stop offset="1" stop-color="#ff5fa2" stop-opacity="0"/></radialGradient>
  <linearGradient id="tour" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d0d38"/><stop offset="1" stop-color="#0c0718"/></linearGradient>
  <linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0718" stop-opacity="0"/><stop offset="1" stop-color="#0c0718" stop-opacity=".85"/></linearGradient>
  <filter id="lueur" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>
  <clipPath id="coin"><rect width="512" height="512" rx="${rayon}"/></clipPath>
</defs>
<g clip-path="url(#coin)">
  <rect width="512" height="512" fill="url(#ciel)"/>
  <circle cx="196" cy="262" r="250" fill="url(#halo)"/><circle cx="196" cy="262" r="112" fill="url(#soleil)"/>
  <path d="M0 512V372h46v-34h52v52h40v-26h60v148zM420 512V318h44v44h48v150z" fill="#6b2580" opacity=".62"/>
  <path d="M96 512V268h150v244z" fill="url(#tour)"/><path d="M98 512V270h148" fill="none" stroke="#ff8fb8" stroke-width="4" opacity=".85"/>
  <path d="M246 512V116h70V82h10v34h90v396z" fill="url(#tour)"/><path d="M248 268V118h166" fill="none" stroke="#ffb48a" stroke-width="4" opacity=".9"/>
  ${grille(122, 300, 54, 56, 38, 32, [[1, -1], [0, 2], [-1, 1]])}
  ${grille(274, 152, 62, 62, 46, 34, [[0, 1], [-1, 0], [3, -1], [1, 0], [-1, 2]])}
  <rect y="400" width="512" height="112" fill="url(#sol)"/>
</g></svg>`;

const b = await pw.chromium.launch(); fs.mkdirSync('icons', { recursive: true });
for (const [nom, taille, rayon] of [['icone-512', 512, 112], ['icone-192', 192, 112], ['icone-180', 180, 0], ['icone-masque-512', 512, 0]]) {
  const p = await b.newPage({ viewport: { width: taille, height: taille } });
  await p.setContent(`<style>html,body{margin:0;background:transparent}</style>${dessin(rayon)}`);
  await p.screenshot({ path: `icons/${nom}.png`, omitBackground: true }); await p.close(); console.log(`icons/${nom}.png`);
}
await b.close();
