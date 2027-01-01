// Fabrique les quatre icônes de l'application à partir des deux dessins de icons/source/ : node tools/icones.mjs (à relancer seulement si le dessin change)
import fs from 'node:fs';
import { createRequire } from 'node:module';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');

/* logo.svg : le dessin carré, sans coins arrondis. logo-masquable.svg : la même scène plus petite au centre, qu'Android peut découper en rond.
   « rayon » : l'arrondi des coins, sur un carré de 512 ; le fond autour reste transparent. */
const ICONES = [['icone-512', 512, 'logo', 112], ['icone-192', 192, 'logo', 112], ['icone-180', 180, 'logo', 0], ['icone-masque-512', 512, 'logo-masquable', 0]];

const b = await pw.chromium.launch();
for (const [nom, taille, source, rayon] of ICONES) {
  const dessin = fs.readFileSync(`icons/source/${source}.svg`, 'utf8').replace(' width="512" height="512"', ` width="${taille}" height="${taille}"`);
  const p = await b.newPage({ viewport: { width: taille, height: taille } });
  await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;border-radius:${(rayon * taille) / 512}px}</style>${dessin}`, { waitUntil: 'load' });
  await p.screenshot({ path: `icons/${nom}.png`, omitBackground: true }); await p.close(); console.log(`icons/${nom}.png`);
}
await b.close();
