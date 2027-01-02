// Travailler un film sur mesure (src/films/<id>.js) sans reconstruire la page : plusieurs personnes peuvent le faire en même temps.
//   node tools/film.mjs reperes <id>                    les plans, leurs phrases à la seconde près, qui parle, les repères résolus
//   node tools/film.mjs page <id> <sortie.png>          la page de la leçon (son décor : la direction artistique à suivre)
//   node tools/film.mjs voir <id> <sortie> [--tel] [t…] des planches d'images du film (sans « t » : deux moments par plan), <sortie>-1.png, -2.png…
//   node tools/film.mjs vides <id>                      les moments où le plan en cours ne montre rien (1,6 s et plus)
//   node tools/film.mjs controle <id>                   textes hors cadre, trop petits, qui se chevauchent, écrans vides, PC et téléphone
// NODE_PATH : le dossier où Playwright est installé.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { css } from './build.mjs';
import { caler } from './videos.mjs';
import { typoTout, typoJS } from './typo.mjs';

const [quoi, id, ...reste] = process.argv.slice(2);
if (!['reperes', 'page', 'voir', 'controle', 'vides'].includes(quoi) || !id) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(0, 6).join('\n')); process.exit(1); }
const V = typoTout(caler(id)), fin = (k) => V.plans[k + 1]?.t ?? V.duree, rideau = (p) => p.blocs[0].t === 'rideau';

if (quoi === 'reperes') {
  const F = fs.existsSync(`content/films/${id}.json`) ? JSON.parse(fs.readFileSync(`content/films/${id}.json`, 'utf8')) : {};
  V.plans.forEach((p, k) => {
    console.log(`\n== ${p.titre}  (${p.t.toFixed(1)} → ${fin(k).toFixed(1)} s)${rideau(p) ? '  [rideaux : rien à dessiner]' : p.k ? '' : '  [pas encore de repères]'}`);
    for (const [t, texte, role] of V.sous) if (t >= p.t - 0.2 && t < fin(k) - 0.2) console.log(`  ${t.toFixed(1).padStart(6)} ${role ? `[${role}] ` : ''}${texte}`);
    if (p.k) console.log('  repères :', Object.entries(p.k).map(([c, t]) => `${c} ${t.toFixed(1)}`).join(' · '));
    if (p.parle) console.log('  parlent :', p.parle.map(([a, b, q, r]) => `${r}${q === r ? '' : ` (perso '${q}')`} ${a.toFixed(1)}-${b.toFixed(1)}`).join(' · '));
  });
  for (const x of V.perdus || []) console.log('! repère perdu', x);
  process.exit(0);
}

const pw = createRequire(path.resolve(process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const b = await pw.chromium.launch();

if (quoi === 'page') {
  const p = await b.newPage({ viewport: { width: 1600, height: 1000 } }), sauve = '/mnt/project-files/save/progression-100.json';
  /* Sans sauvegarde d'essai, l'hôtel est déclaré fait : sinon la leçon renvoie à l'accueil. */
  await p.addInitScript((s) => localStorage.setItem('certifclaude.v1', s), fs.existsSync(sauve) ? fs.readFileSync(sauve, 'utf8') : '{"hotel":1}');
  await p.goto(`file://${path.resolve('index.html')}#/m/${id === 'raclette-palace' ? '' : id}`.replace(/m\/$/, id));
  await p.waitForTimeout(2500); await p.screenshot({ path: reste[0] || `/tmp/${id}-page.png` }); await b.close(); console.log(reste[0] || `/tmp/${id}-page.png`); process.exit(0);
}

/* Les vignettes des cartes de fin, mises dans la page : elle n'a pas de dossier où les chercher. */
const vignettes = Object.fromEntries((fs.existsSync('apercus') ? fs.readdirSync('apercus') : []).map((f) => [f.slice(0, -5), `data:image/webp;base64,${fs.readFileSync('apercus/' + f).toString('base64')}`]));
const code = ['neon', 'scene', 'batiments', 'tableau', 'affiches', 'films'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')).concat(typoJS(fs.readFileSync(`src/films/${id}.js`, 'utf8')), fs.readFileSync('src/video.js', 'utf8')), style = css();
const erreurs = [];
async function ouvre(forme) {
  const [W, H] = forme === 'portrait' ? [480, 720] : [960, 540];
  const p = await b.newPage({ viewport: { width: W, height: H + 200 } });
  p.on('pageerror', (e) => erreurs.push(`${forme} : ${e.message}`)); p.on('console', (m) => m.type() === 'error' && erreurs.push(`${forme} : ${m.text()}`));
  await p.setContent(`<style>${style}\nbody{margin:0}#c{width:${W}px}.v-go,.v-barre,.v-credit,.v-msg{display:none!important}</style><div id="c"><div></div></div>`);
  for (const c of code) await p.addScriptTag({ content: c });
  await p.evaluate((d) => { if (globalThis.AFFICHE) AFFICHE.url = (id) => d[id] || ''; }, vignettes);
  await p.evaluate(async (V) => { await document.fonts.ready; globalThis.v = VIDEO.monte(document.querySelector('#c>div'), V, { mur: SCENE.mur }); }, V);
  await p.waitForTimeout(300);
  return p;
}

if (quoi === 'voir') {
  const tel = reste.includes('--tel'), [sortie = `/tmp/${id}`, ...ts] = reste.filter((x) => x !== '--tel'), p = await ouvre(tel ? 'portrait' : 'paysage');
  const moments = ts.length ? ts.map(Number) : V.plans.flatMap((q, k) => (rideau(q) ? [] : [q.t + (fin(k) - q.t) * 0.5, fin(k) - 0.3])).map((t) => +t.toFixed(1));
  const q = await b.newPage({ viewport: { width: 1500, height: 900 } }), par = 12;
  for (let n = 0; n * par < moments.length; n++) {
    const images = [];
    for (const t of moments.slice(n * par, (n + 1) * par)) { await p.evaluate((t) => globalThis.v.va(t), t); await p.waitForTimeout(120); images.push([t, (await p.locator('.v-toile').screenshot()).toString('base64')]); }
    await q.setContent(`<body style="margin:0;background:#777;display:grid;grid-template-columns:repeat(${tel ? 6 : 3},1fr);gap:6px;font:16px sans-serif">${images.map(([t, s]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/png;base64,${s}"><b style="position:absolute;left:0;bottom:0;background:#fff;padding:0 4px">${t}</b></div>`).join('')}</body>`);
    await q.screenshot({ path: `${sortie}-${n + 1}.png`, fullPage: true }); console.log(`${sortie}-${n + 1}.png`);
  }
}

if (quoi === 'vides') {
  /* Rien d'autre que le décor : ni objet, ni personnage, ni texte (un fond peint dans la scène ne compte pas). */
  for (const forme of ['paysage', 'portrait']) {
    const p = await ouvre(forme), L = [];
    let de = null, plan = '';
    for (let t = 0.6; t < V.duree; t += 0.4) {
      const k = V.plans.findLastIndex((q) => q.t <= t);
      const vu = rideau(V.plans[k]) || (await p.evaluate((t) => {
        globalThis.v.va(t);
        const svg = document.querySelector('.v-film svg'), R = svg.getBoundingClientRect(), W = svg.viewBox.baseVal.width, H = svg.viewBox.baseVal.height, e = R.width / W;
        const [, scenes, , voix] = svg.querySelectorAll(':scope>g');
        const opacite = (el) => { let o = 1; for (let x = el; x && x !== svg; x = x.parentNode) { if (x.style?.opacity) o *= +x.style.opacity; const a = x.getAttribute?.('opacity'); if (a) o *= +a; } return o; };
        if (+voix.style.opacity > 0.5) return true;
        return [...scenes.lastElementChild.querySelectorAll('rect,circle,ellipse,path,text,line,polygon')].some((x) => { if (x.closest('defs,clipPath') || opacite(x) < 0.5) return false; const r = x.getBoundingClientRect(), x0 = (r.left - R.left) / e, x1 = (r.right - R.left) / e, y0 = (r.top - R.top) / e, y1 = (r.bottom - R.top) / e; return x1 > 10 && x0 < W - 10 && y1 > 60 && y0 < H - 10 && x1 - x0 > 20 && y1 - y0 > 10 && (x1 - x0) * (y1 - y0) < 0.6 * W * H && x1 - x0 < 0.9 * W; });
      }, t));
      if (!vu) { if (de == null) { de = t; plan = V.plans[k].titre; } } else { if (de != null && t - de >= 1.6) L.push(`${de.toFixed(1)}-${t.toFixed(1)} (${plan})`); de = null; }
    }
    console.log(`${forme} : ${L.length ? L.join(' · ') : 'rien à signaler'}`);
  }
}

if (quoi === 'controle') {
  for (const forme of ['paysage', 'portrait']) {
    const p = await ouvre(forme), vus = new Map(), vides = [];
    let vide = null;
    for (let t = 0.5; t < V.duree; t += 1) {
      const k = V.plans.findLastIndex((q) => q.t <= t);
      if (rideau(V.plans[k])) continue;
      const pb = await p.evaluate((t) => {
        globalThis.v.va(t);
        const svg = document.querySelector('.v-film svg'); if (!svg) return { out: ['pas de film à l’écran'], plein: 0 };
        const Rs = svg.getBoundingClientRect(), W = svg.viewBox.baseVal.width, H = svg.viewBox.baseVal.height, e = Rs.width / W, out = [];
        const [, scenes, , voix] = svg.querySelectorAll(':scope>g');
        const opacite = (el) => { let o = 1; for (let x = el; x && x !== svg; x = x.parentNode) { if (x.style?.opacity) o *= +x.style.opacity; const a = x.getAttribute?.('opacity'); if (a) o *= +a; } return o; };
        const boite = (r) => ({ x0: (r.left - Rs.left) / e, x1: (r.right - Rs.left) / e, y0: (r.top - Rs.top) / e, y1: (r.bottom - Rs.top) / e });
        const plein = [...scenes.querySelectorAll('rect,circle,ellipse,path,text')].some((x) => { if (x.closest('defs,clipPath') || opacite(x) < 0.5) return false; const r = boite(x.getBoundingClientRect()); return r.x1 > 4 && r.x0 < W - 4 && r.y1 > 60 && r.y0 < H - 4 && r.x1 - r.x0 > 20 && r.y1 - r.y0 > 10; });
        const textes = [];
        for (const x of svg.querySelectorAll('text')) {
          if (x.closest('svg') !== svg || !x.textContent.trim() || opacite(x) < 0.7 || x.closest('[clip-path]')) continue;
          const r = x.getBoundingClientRect(); if (!r.width) continue;
          const o = boite(r), h = o.y1 - o.y0; o.y0 += h * 0.18; o.y1 -= h * 0.18; o.s = x.textContent; o.voix = voix.contains(x); o.f = +x.getAttribute('font-size') * x.getScreenCTM().a / e;
          if (o.x1 < 0 || o.x0 > W || o.y1 < 0 || o.y0 > H) continue;
          if (!textes.some((u) => u.s === o.s && Math.abs(u.x0 - o.x0) < 3 && Math.abs(u.y0 - o.y0) < 3)) textes.push(o);
        }
        for (const o of textes) {
          if (o.x0 < -2 || o.x1 > W + 2 || o.y1 > H + 2 || o.y0 < -2) out.push(`HORS CADRE « ${o.s} » x ${Math.round(o.x0)}..${Math.round(o.x1)}, y ${Math.round(o.y0)}..${Math.round(o.y1)}`);
          if (o.f < (W < 600 ? 17.5 : 15) && !o.voix) out.push(`PETIT « ${o.s} » (${o.f.toFixed(1)})`);
        }
        for (let i = 0; i < textes.length; i++) for (let j = i + 1; j < textes.length; j++) {
          const a = textes[i], c = textes[j];
          if (Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0) > 6 && Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0) > 4) out.push(`CHEVAUCHE « ${a.s} » / « ${c.s} »`);
        }
        if (+voix.style.opacity > 0.8) { const m = boite(voix.querySelector('circle').getBoundingClientRect()); for (const o of textes) if (!o.voix && o.x1 > m.x0 && o.x0 < m.x1 && o.y1 > m.y0 && o.y0 < m.y1) out.push(`SOUS LE MÉDAILLON « ${o.s} »`); }
        return { out, plein: plein ? 1 : 0 };
      }, t);
      for (const m of pb.out) { const cle = m.replace(/ x -?\d+\.\.-?\d+, y -?\d+\.\.-?\d+/, '').replace(/ \([\d.]+\)/, ''); if (!vus.has(cle)) vus.set(cle, [t, m, 1]); else vus.get(cle)[2]++; }
      if (!pb.plein) vide ??= t; else { if (vide != null && t - vide >= 3) vides.push(`VIDE de ${vide.toFixed(0)} à ${t.toFixed(0)} s (${V.plans[k].titre})`); vide = null; }
    }
    const L = [...vus.values()].filter((x) => x[2] >= 2).map(([t, m, n]) => `${t.toFixed(1)} s (x${n}) ${m}`).concat(vides);
    console.log(`\n== ${forme} : ${L.length} remarque(s)`); for (const x of L) console.log('  ' + x);
  }
  for (const x of V.perdus || []) console.log('! repère perdu', x);
}
await b.close();
for (const x of [...new Set(erreurs)].slice(0, 12)) console.log('ERREUR', x);
process.exit(erreurs.length ? 1 : 0);
