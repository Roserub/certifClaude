// Contrôle les images d'une leçon en vidéo dans un vrai navigateur, couchée et debout, et rend deux planches à regarder.
// Un moment par image : juste avant que quelque chose disparaisse, là où l'écran est le plus plein.
// Usage : node tools/videos-images.mjs <id> [dossier des planches]   (NODE_PATH : dossier où est installé Playwright)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { css } from './build.mjs';
import { caler } from './videos.mjs';

const [id, ou = '.cache/videos'] = process.argv.slice(2), V = caler(id), pw = createRequire(path.resolve(process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const moments = V.plans.flatMap((p, k) => { const fin = V.plans[k + 1]?.t ?? V.duree; return [...new Set([...p.blocs.map((b) => b.fin).filter((x) => x != null), fin])].sort((a, b) => a - b).map((t) => +(t - 0.02).toFixed(2)); });
const code = ['neon', 'scene', 'batiments', 'tableau', 'films', ...fs.readdirSync('src/films').map((f) => 'films/' + f.slice(0, -3)), 'video'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')).join('\n'), style = css(); fs.mkdirSync(ou, { recursive: true });
const b = await pw.chromium.launch(); let n = 0;
await Promise.all([['paysage', 960, 540, 0.5, 3], ['portrait', 480, 720, 0.45, 6]].map(async ([forme, W, H, z, col]) => {
  const p = await b.newPage({ viewport: { width: Math.round((W * z + 8) * col + 16), height: 1000 }, reducedMotion: 'reduce' }); p.on('pageerror', (e) => { n++; console.log(forme, 'ERREUR', e.message); });
  await p.setContent(`<style>${style}\nbody{margin:0;padding:8px;background:#000}#r{display:flex;flex-wrap:wrap;gap:8px}.c{width:${W * z}px;height:${H * z}px;overflow:hidden}.c>div{width:${W}px;transform:scale(${z});transform-origin:0 0}.v-go,.v-barre,.v-st,.v-credit{display:none!important}</style><div id="r"></div>`);
  await p.addScriptTag({ content: code });
  const bad = await p.evaluate(async ({ V, moments, forme }) => {
    await document.fonts.ready; const E = [], r = document.getElementById('r');
    for (const t of moments) {
      const c = document.createElement('div'); c.className = 'c'; c.innerHTML = '<div></div>'; r.append(c); VIDEO.monte(c.firstChild, V, { mur: SCENE.mur }).va(t);
      const vp = c.querySelector('.vp'); if (vp.dataset.forme !== forme) E.push(`forme ${vp.dataset.forme}`);
      const plan = c.querySelector('.v-plan.la'), P = plan.getBoundingClientRect(), T = c.querySelector('.v-toile').getBoundingClientRect(), k = T.width / c.querySelector('.v-toile').offsetWidth, nom = `${t} s, ${c.querySelector('.v-chap').textContent}`, L = [...plan.children].filter((x) => x.offsetHeight);
      if (V.film && c.querySelector('.v-film svg')) continue; if (!L.length) { E.push(`${nom} : écran vide`); continue; }
      const haut = (P.top - L[0].getBoundingClientRect().top) / k, bas = (L.at(-1).getBoundingClientRect().bottom - P.bottom) / k; if (Math.max(haut, bas) > 4) E.push(`${nom} : dépasse de ${Math.round(Math.max(haut, bas))} points en hauteur`);
      for (const x of plan.querySelectorAll('.vb.la b,.vb.la small,.vb.la span:not(.v-neon),.vb.la code,.vb.la em')) { const R = x.getBoundingClientRect(); if (R.width && (R.left < T.left + 4 * k || R.right > T.right - 4 * k)) E.push(`${nom} : « ${x.textContent.slice(0, 40)} » sort de l'écran`); else if (x.scrollWidth > x.clientWidth + 2 && x.clientWidth) E.push(`${nom} : « ${x.textContent.slice(0, 40)} » trop large`); }
      for (const f of plan.querySelectorAll('.vb.la .v-signe')) for (const x of f.querySelectorAll('b,small,em')) if (x.getBoundingClientRect().width > f.getBoundingClientRect().width + 6 * k) E.push(`${nom} : « ${x.textContent} » plus large que sa colonne`);
    }
    /* Aucun écran vide plus de deux secondes : on parcourt toute la vidéo, demi-seconde par demi-seconde. */
    const c = document.createElement('div'); c.className = 'c'; c.innerHTML = '<div></div>'; r.append(c); const v = VIDEO.monte(c.firstChild, V, {}); let vide = null;
    for (let t = 0; !V.film && t <= V.duree; t += 0.5) { v.va(t); const plein = [...c.querySelectorAll('.v-plan.la .vb.la :is(.vi.in,.v-pile,.v-parts>p,.v-barres>p,.decor),.v-plan.la .vb.la>:is(.v-bureau,.v-question,.v-plaque,.v-rue)')].length; if (plein) { if (vide != null && t - vide > 2) E.push(`de ${vide} à ${t} s, ${c.querySelector('.v-chap').textContent} : écran vide`); vide = null; } else vide ??= t; }
    c.remove();
    await new Promise((ok) => setTimeout(ok, 300)); return [...new Set(E)];
  }, { V, moments, forme });
  bad.forEach((x) => console.log(`  ✗ ${forme}, ${x}`)); n += bad.length; await p.screenshot({ path: `${ou}/${id}-${forme}.png`, fullPage: true });
}));
await b.close(); console.log(`${id} : ${moments.length} moments, ${n} problème(s). Planches : ${ou}/${id}-paysage.png et -portrait.png`); process.exit(n ? 1 : 0);
