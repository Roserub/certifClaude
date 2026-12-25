// Contrôle un film et en rend une planche : node tools/film.mjs <id>... [--all] [--sans-image] [--nuit]
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { parseModule, renderBody } from './md.mjs';
import { css } from './build.mjs';
await import('../src/kit.js'); await import('../src/film.js');
const KIT = globalThis.KIT, FILM = globalThis.FILM, json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const args = process.argv.slice(2), flag = (f) => args.includes(f), parts = json('content/parts.json');
const ids = flag('--all') ? parts.flatMap((p) => p.modules) : args.filter((a) => !a.startsWith('--'));
const T = json('content/terms.json'); const bans = (Array.isArray(T) ? T : T.terms || Object.entries(T).map(([re, to]) => ({ re, to }))).map((t) => ({ ...t, re: t.re || t.ban || t.pattern || t.variant })).filter((t) => t.re);
const uni = (re) => { try { return new RegExp(re.replace(/\\b/g, (_, i) => (i === 0 ? '(?<![\\p{L}\\p{N}_])' : '(?![\\p{L}\\p{N}_])')), 'iu'); } catch { return null; } };
export async function verify(id) {
  const E = [], bad = (m) => E.push(m), f = `content/films/${id}.json`; if (!fs.existsSync(f)) return { E: [`fichier absent : ${f}`] };
  let d; try { d = json(f); } catch (e) { return { E: ['JSON illisible : ' + e.message] }; }
  const { body } = parseModule(fs.readFileSync(`content/modules/${id}.md`, 'utf8')), r = await renderBody(body, null, `${id}--`);
  const secs = [...r.html.matchAll(/<h2 id="[^"]*--([^"]+)"/g)].map((m) => m[1]), min = (r.html.split(/(?=<h2 )/).find((s) => s.includes('--en-une-minute"')) || '').match(/<li>/g)?.length || 0, quiz = json(`content/quiz/${id}.json`).questions.map((q) => q.id);
  const dessin = (x, w) => { const t = Array.isArray(x) ? x[0] : x; if (!KIT[t]) bad(`${w} : dessin inconnu "${t}"`); };
  const short = (t, n, w) => { if (typeof t !== 'string' || !t.trim()) bad(`${w} : texte manquant`); else if (t.replace(/<[^>]+>/g, '').length > n) bad(`${w} : ${t.replace(/<[^>]+>/g, '').length} caractères, maximum ${n} : « ${t} »`); };
  if (!FILM.DECOR[d.decor]) bad(`décor inconnu "${d.decor}"`); dessin(d.embleme, 'embleme'); short(d.titre, 60, 'titre');
  const A = d.acteurs || {}; if (Object.keys(A).length > 14) bad('plus de 14 acteurs : la scène sera illisible sur téléphone');
  for (const k in A) { dessin(A[k][0], `acteur ${k}`); if (k === 'cam') bad('"cam" est réservé'); const o = A[k][3] || {}; for (const q of ['texte', 'dit', 'pense']) if (o[q]) short(o[q], q === 'texte' ? 22 : 44, `acteur ${k}.${q}`); }
  const B = d.temps || []; if (B.length < 4 || B.length > 7) bad(`${B.length} temps, il en faut 4 à 7`);
  B.forEach((b, i) => { short(b.t, 175, `temps ${i + 1}`); const mv = (b.jeu || []).length; if (mv < 2) bad(`temps ${i + 1} : ${mv} mouvement, il en faut au moins 2`);
    for (const j of b.jeu || []) { if (Array.isArray(j)) { if (j[0] !== 'cam' && !A[j[0]]) bad(`temps ${i + 1} : acteur inconnu "${j[0]}"`); for (const q of ['texte', 'dit', 'pense']) if (j[1]?.[q]) short(j[1][q], q === 'texte' ? 22 : 44, `temps ${i + 1} ${j[0]}.${q}`); } else { for (const q of [j.de, j.vers]) if (!Array.isArray(q) && !A[q]) bad(`temps ${i + 1} : flux vers un acteur inconnu "${q}"`); dessin(j.objet || 'perle', `temps ${i + 1} flux`); } } });
  if ((d.minute || []).length !== min) bad(`minute : ${(d.minute || []).length} cartes, le module a ${min} puces`); (d.minute || []).forEach((c, i) => { dessin(c.dessin, `minute ${i + 1}`); short(c.devant, 62, `minute ${i + 1}`); });
  const P = d.portes || {}; for (const s of secs) if (!['en-une-minute', 'pieges-d-examen', 'fiche-de-revision'].includes(s)) { if (!P[s]) bad(`porte absente : ${s}`); else { dessin(P[s].dessin, `porte ${s}`); short(P[s].accroche, 58, `porte ${s}`); } } for (const s in P) if (!secs.includes(s)) bad(`porte vers une section inconnue : ${s}`);
  const I = d.indices || {}; for (const q of quiz) if (!secs.includes(I[q])) bad(`indices : ${q} doit viser une section parmi ${secs.join(', ')}`);
  const n = (a, lo, hi, w, m) => { if ((a || []).length < lo || (a || []).length > hi) bad(`${w} : il en faut ${lo} à ${hi}`); (a || []).forEach((t, i) => short(t, m, `${w} ${i + 1}`)); }; n(d.moqueries, 5, 7, 'moqueries', 90); n(d.bravos, 2, 4, 'bravos', 70);
  const all = JSON.stringify([d.titre, B.map((b) => [b.t, b.jeu]), d.minute, d.portes, d.moqueries, d.bravos, d.acteurs]); if (/[—–→⇒]/.test(all)) bad('tiret cadratin ou flèche dans un texte'); for (const t of bans) { const re = uni(t.re); const m = re && all.match(re); if (m) bad(`terme à remplacer : « ${m[0]} » (${t.to || t.use || t.msg || 'voir content/terms.json'})`); }
  const part = parts.find((p) => p.modules.includes(id)).id; return { E, d, part };
}
if (process.argv[1].endsWith('film.mjs')) {
  let n = 0; const good = []; for (const id of ids) { const v = await verify(id); if (v.E.length) { n += v.E.length; console.log(`${id}\n${v.E.map((e) => '  ✗ ' + e).join('\n')}`); } if (v.d) good.push([id, v]); }
  console.log(`${ids.length} film(s), ${n} erreur(s)`);
  if (!flag('--sans-image') && good.length) {
    const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright'), b = await pw.chromium.launch(); fs.mkdirSync('/tmp/films', { recursive: true });
    for (const [id, { d, part }] of good) { const p = await b.newPage({ viewport: { width: 1230, height: 400 } }); p.on('pageerror', (e) => console.log(id, 'ERREUR', e.message));
      const kit = ['kit', 'film', 'ville'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')).join('\n');
      await p.setContent(`<html data-theme="${flag('--nuit') ? 'dark' : 'light'}"><style>${css()}*{animation:none!important}body{padding:10px}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}.g .scene{border:1.5px solid var(--ink)}.g p{grid-column:1/-1;margin:0;font-size:17px;line-height:1.3}.v{display:flex;flex-wrap:wrap;gap:10px;font-size:13px}.v>div{width:120px;text-align:center;line-height:1.2}.v .vg{height:70px}</style><body data-p="${part}"><div id="r"></div><script>${kit}</script></body></html>`);
      await p.evaluate(({ d }) => { const r = document.getElementById('r'), { beats } = FILM.compile(d); beats.forEach((b, i) => { const g = document.createElement('div'); g.className = 'g'; g.innerHTML = `<p><b>${i + 1}.</b> ${b.t} <small>(${(b.dur / 1000).toFixed(1)} s)</small></p>`; for (const k of [0.3, 0.65, 1]) { const e = document.createElement('div'); FILM.mount(e, d).at(i, b.end * k); g.append(e.querySelector('svg.scene')); } r.append(g); });
        const v = document.createElement('div'); v.className = 'v'; const S = (x) => FILM.still(...(Array.isArray(x) ? x : [x])); v.innerHTML = `<div>${S(d.embleme)}<b>emblème</b></div>` + (d.minute || []).map((c) => `<div>${S(c.dessin)}${c.devant}</div>`).join('') + Object.values(d.portes || {}).map((c) => `<div>${S(c.dessin)}<i>${c.accroche}</i></div>`).join(''); r.append(v); }, { d });
      await p.screenshot({ path: `/tmp/films/${id}.png`, fullPage: true }); await p.close(); console.log(`planche : /tmp/films/${id}.png`); }
    await b.close();
  }
  process.exit(n ? 1 : 0);
}
void path;
