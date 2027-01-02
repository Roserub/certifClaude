// Les couleurs de la salle de chaque leçon, prises dans son film : le haut, le mur, le sol et le filet d'accent.
// Le « Détail » d'une leçon les porte (src/detail.js, src/detail.css). « node tools/salles.mjs » refait content/salles.json.
// « --planche <dossier> » rend en plus une planche des salles et de leurs couleurs, à regarder.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { css } from './build.mjs';
import { caler } from './videos.mjs';
import { typoTout, typoJS } from './typo.mjs';
const pw = createRequire(path.resolve(process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const planche = process.argv.includes('--planche') ? process.argv[process.argv.indexOf('--planche') + 1] : null;
const ids = JSON.parse(fs.readFileSync('content/parts.json')).flatMap((p) => p.modules).filter((id) => fs.existsSync(`src/films/${id}.js`));
const base = ['neon', 'scene', 'batiments', 'tableau', 'films'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')), style = css();
const b = await pw.chromium.launch(), sortie = {}, vues = [];
for (const id of ids) {
  const V = typoTout(caler(id)), p = await b.newPage({ viewport: { width: 960, height: 700 } });
  await p.setContent(`<style>${style}\nbody{margin:0;background:#0b0718}</style><div id="h" class="v-film" style="position:relative;width:960px;height:540px"></div>`);
  for (const c of base) await p.addScriptTag({ content: c });
  await p.addScriptTag({ content: typoJS(fs.readFileSync(`src/films/${id}.js`, 'utf8')) });
  await p.evaluate(async ([id, V]) => { await document.fonts.ready; window.M = FILM.monte(document.getElementById('h'), id, { ...V, plans: V.plans.map((q) => ({ ...q, parle: [] })) }); }, [id, V]);
  const images = [], jouables = V.plans.map((q, k) => [q, k]).filter(([q]) => !q.blocs.some((x) => ['question', 'rideau', 'plusloin'].includes(x.t)));
  const salle = (await p.evaluate(([id, V]) => { const s = FILM.salle(id, V, 960, 540); document.getElementById('h').innerHTML = ''; document.getElementById('h').append(s); return true; }, [id, V])) && (await p.locator('#h').screenshot());
  await p.evaluate(([id, V]) => { document.getElementById('h').innerHTML = ''; window.M = FILM.monte(document.getElementById('h'), id, { ...V, plans: V.plans.map((q) => ({ ...q, parle: [] })) }); }, [id, V]);
  for (const [q, k] of jouables.slice(0, 8)) {
    await p.evaluate(([t, k]) => window.M.montre(t, k, 'paysage'), [(V.plans[k + 1]?.t ?? V.duree) - 0.35, k]);
    images.push((await p.locator('#h').screenshot()).toString('base64'));
  }
  const c = await p.evaluate(async ([salle, images]) => {
    const lit = async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = 240; c.height = 135; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 240, 135); return x.getImageData(0, 0, 240, 135).data; };
    const hex = (r) => '#' + r.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
    const moyenne = (d, y0, y1) => { const s = [0, 0, 0]; let n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < 240; x++) { const i = (y * 240 + x) * 4; s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; } return hex(s.map((v) => v / n)); };
    const S = await lit(salle);
    /* L'accent : la teinte vive et claire la plus présente dans les scènes du film (les filets, les plaques). */
    const bacs = Array.from({ length: 18 }, () => ({ n: 0, r: 0, g: 0, b: 0 }));
    for (const s of images) { const d = await lit(s); for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], bl = d[i + 2], M = Math.max(r, g, bl), m = Math.min(r, g, bl), l = (M + m) / 510, sat = M === m ? 0 : (M - m) / (255 - Math.abs(M + m - 255));
      if (sat < 0.55 || l < 0.42 || l > 0.78) continue; let h = M === r ? (g - bl) / (M - m) : M === g ? 2 + (bl - r) / (M - m) : 4 + (r - g) / (M - m); h = (h * 60 + 360) % 360; const k = Math.floor(h / 20) % 18, z = bacs[k]; z.n++; z.r += r; z.g += g; z.b += bl; } }
    /* L'or et le laiton (30 à 55°) sont le filet de la plupart des films : ils passent devant à présence comparable. */
    const poids = (k) => bacs[k].n * (k === 1 || k === 2 ? 1.6 : 1), k = bacs.map((_, i) => i).sort((a, c) => poids(c) - poids(a))[0], z = bacs[k];
    /* Les salles claires (un ciel, de grands panneaux) sont assombries : les cartes posées dessus portent du texte clair. */
    const sombre = (c) => { const r = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), l = (r[0] + r[1] + r[2]) / 3; return hex(r.map((v) => v * Math.min(1, 72 / l))); };
    return { h: sombre(moyenne(S, 0, 40)), m: sombre(moyenne(S, 45, 100)), s: sombre(moyenne(S, 112, 135)), o: z.n > 200 ? hex([z.r / z.n, z.g / z.n, z.b / z.n]) : '#ffc95c' };
  }, [salle.toString('base64'), images]);
  sortie[id] = c; if (planche) vues.push([id, salle.toString('base64'), c]);
  await p.close(); process.stdout.write('.');
}
fs.writeFileSync('content/salles.json', JSON.stringify(sortie, null, 0).replace(/\},/g, '},\n') + '\n');
console.log(`\n${ids.length} salles dans content/salles.json`);
if (planche) {
  fs.mkdirSync(planche, { recursive: true }); const q = await b.newPage({ viewport: { width: 1500, height: 900 } });
  for (let n = 0; n * 27 < vues.length; n++) {
    await q.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font:14px sans-serif">${vues.slice(n * 27, (n + 1) * 27).map(([id, s, c]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/png;base64,${s}"><div style="position:absolute;left:0;bottom:0;display:flex;gap:2px;background:#fff;padding:2px 4px;align-items:center"><b>${id}</b>${Object.values(c).map((v) => `<i style="display:inline-block;width:18px;height:18px;background:${v};border:1px solid #000"></i>`).join('')}</div></div>`).join('')}</body>`);
    await q.screenshot({ path: `${planche}/salles-${n + 1}.png`, fullPage: true });
  }
}
await b.close();
