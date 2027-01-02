// Taille réelle des textes dans l'image des vidéos, téléphone debout : rien sous 12 px à 412 px de large, ni sous 11 px à 360.
// On visite les moments où l'écran est le plus plein, comme videos-images.mjs, et on multiplie la taille écrite par chaque réduction (toile, puis --z du plan).
// Usage : node tools/lisible.mjs [id…]   (NODE_PATH : dossier où est installé Playwright)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { css } from './build.mjs';
import { videos } from './videos.mjs';

const pw = createRequire(path.resolve(process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const ids = process.argv.slice(2), V = Object.entries(videos()).filter(([id]) => !ids.length || ids.includes(id));
const code = ['neon', 'scene', 'batiments', 'tableau', 'films', ...fs.readdirSync('src/films').map((f) => 'films/' + f.slice(0, -3)), 'video'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')).join('\n'), style = css(), b = await pw.chromium.launch(); let n = 0;
await Promise.all([[412, 839, 12], [360, 780, 11]].flatMap((x) => [0, 1].map((k) => [...x, k])).map(async ([w, h, seuil, k]) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await p.setContent(`<style>${style}</style><div id="r" style="width:${w - 12}px"></div>`); await p.addScriptTag({ content: code }); await p.evaluate(() => document.fonts.ready);
  for (const [id, v] of V.filter((_, i) => i % 2 === k)) {
    const moments = v.plans.flatMap((q, i) => [...q.blocs.map((x) => x.fin).filter((x) => x != null), v.plans[i + 1]?.t ?? v.duree].map((t) => t - 0.02));
    const petits = await p.evaluate(({ v, moments, seuil }) => {
      const r = document.getElementById('r'), L = new Set(); r.innerHTML = '<div></div>'; const film = VIDEO.monte(r.firstChild, v, {});
      for (const t of moments) {
        film.va(t); const T = r.querySelector('.v-toile'), z = T.getBoundingClientRect().width / T.offsetWidth, zp = +getComputedStyle(r.querySelector('.v-plan.la')).getPropertyValue('--z') || 1, w = document.createTreeWalker(T, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const e = w.currentNode.parentElement; if (!w.currentNode.data.trim() || e.closest('.v-rideau,svg') || !e.checkVisibility({ checkOpacity: true }) || e.closest('.vi:not(.in)')) continue; const px = parseFloat(getComputedStyle(e).fontSize) * z * (e.closest('.vb') ? zp : 1); if (px < seuil) L.add(`« ${w.currentNode.data.slice(0, 40)} » à ${t.toFixed(1)} s : ${px.toFixed(1)} px`); }
      }
      film.arrete(); return [...L];
    }, { v, moments, seuil });
    petits.forEach((x) => console.log(`  ✗ ${id}, écran de ${w} : ${x}`)); n += petits.length;
  }
}));
await b.close(); console.log(`lisible : ${V.length} vidéos, ${n} texte(s) trop petit(s)`); process.exit(n ? 1 : 0);
