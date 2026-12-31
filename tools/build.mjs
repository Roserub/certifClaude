// Assemble la page unique index.html à partir de content/ et src/.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parseModule, renderBody, inline, md } from './md.mjs';
import { esc } from './diagrams.mjs';
import { videos, adresse } from './videos.mjs';
const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const json = (f) => JSON.parse(read(f));
export const wrapSections = (html) => html.split(/(?=<h2 )/).map((s) => {
  const id = s.match(/^<h2 id="[^"]*--([^"]+)"/)?.[1]; if (!id) return s;
  const cls = { 'en-une-minute': 's-minute', 'fiche-de-revision': 's-fiche', 'pieges-d-examen': 's-traps' }[id];
  return `<section${cls ? ` class="${cls}"` : ''}>${s}</section>`;
}).join('');
const b64 = (f) => fs.readFileSync(f).toString('base64');
const N = 'node_modules/@fontsource';
/* Un carreau de mur de briques, avec ses joints et quelques briques plus claires ou plus sombres. */
function brique() {
  let s = 19, o = ''; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), L = 36, H = 12, W = L * 7, T = H * 14;
  for (let j = 0; j < 14; j++) for (let i = -1; i < 7; i++) { const x = i * L + (j % 2 ? L / 2 : 0), v = i < 0 ? 0.9 : r(); if (i === 6 && j % 2) { o += b(x, j * H, 0.9); continue; } o += b(x, j * H, v); }
  function b(x, y, v) { return `<path d="M${x + 1} ${y + 1}h${L - 2}v${H - 2}h${2 - L}z" fill="${v < 0.45 ? '#0a041a' : '#ffa0be'}" fill-opacity="${(v < 0.45 ? 0.05 + v * 0.5 : (v - 0.45) * 0.09).toFixed(3)}"/>`; }
  const j = Array.from({ length: 14 }, (_, k) => `M0 ${k * H + 0.5}h${W}${Array.from({ length: 7 }, (_, i) => `M${i * L + (k % 2 ? L / 2 : 0) + 0.5} ${k * H}v${H}`).join('')}`).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${T}">${o}<path d="${j}" stroke="#080316" stroke-opacity=".5"/></svg>`).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%22/g, "'").replace(/%2F/g, '/')}"),`;
}
export function css() {
  const face = (fam, file, w, extra = '') => `@font-face{font-family:'${fam}';font-weight:${w};${extra}font-display:swap;src:url(data:font/woff2;base64,${b64(file)}) format('woff2')}`, M = `${N}-variable/mona-sans/files/mona-sans-latin-standard`;
  return [
    face('Mona Sans Variable', `${M}-normal.woff2`, '200 900', 'font-stretch:75% 125%;'), face('Mona Sans Variable', `${M}-italic.woff2`, '200 900', 'font-stretch:75% 125%;font-style:italic;'),
    face('JetBrains Mono Variable', `${N}-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2`, '100 800'),
    read('src/styles.css').replace('/*BRIQUE*/', brique()), read('src/scene.css'), read('src/diagrams.css'), read('src/video.css'), read('src/tableau.css'),
  ].join('\n');
}
/* Enregistrements du son : un JSON de MP3 en base64, placé après le script pour ne pas retarder l'affichage. */
export const sons = () => JSON.stringify(json('src/sons/index.json').map((x) => ({ ...x, d: b64(`src/sons/${x.f}.mp3`) })));
const renderQ = (q) => ({ ...q, stem: q.stem.includes('\n') ? md.render(q.stem) : inline(q.stem), takeaway: inline(q.takeaway), options: q.options.map((o) => ({ t: inline(o.t), ok: o.ok, why: inline(o.why) })) });
async function main() {
  /* La page de travail des sons, quand elle est sur cet ordinateur. */
  if (fs.existsSync('tools/catalogue-sons.mjs')) await import('./catalogue-sons.mjs');
  const parts = json('content/parts.json'), bp = json('content/blueprint.json');
  const mods = {}, tpl = [], quiz = {}, cards = {};
  for (const p of parts) for (const id of p.modules) {
    const f = `content/modules/${id}.md`; if (!fs.existsSync(f)) { console.warn('absent :', id); continue; }
    const { meta, body } = parseModule(read(f));
    const r = await renderBody(body, null, `${id}--`);
    mods[id] = { t: meta.title, s: meta.summary, i: meta.intro, m: meta.minutes, o: meta.objectives, p: p.id, src: meta.sources, toc: r.toc };
    tpl.push(`<template id="m-${id}">${wrapSections(r.html)}</template>`);
    const q = json(`content/quiz/${id}.json`);
    /* Les questions suivent l'ordre des parties du cours qui les enseignent. */
    const ou = json(`content/textes/${id}.json`).indices || {}, rang = (x) => r.html.indexOf(`id="${id}--${ou[x.id]}"`);
    quiz[id] = [...q.questions].sort((a, b) => rang(a) - rang(b)).map(renderQ); cards[id] = q.cards.map((c) => ({ q: inline(c.q), a: inline(c.a) }));
  }
  const lit = (d) => Object.fromEntries(Object.keys(mods).filter((id) => fs.existsSync(`content/${d}/${id}.json`) || console.warn(`${d} : il manque ${id}`)).map((id) => [id, json(`content/${d}/${id}.json`)]));
  const textes = lit('textes'), scenes = lit('scenes');
  const exams = fs.readdirSync('content/exams').filter((f) => f.endsWith('.json')).sort().map((f) => { const x = json('content/exams/' + f); return { ...x, id: path.basename(f, '.json'), questions: x.questions.map(renderQ) }; });
  for (const f of fs.existsSync('content/pages') ? fs.readdirSync('content/pages') : []) {
    const id = path.basename(f, '.md'); const r = await renderBody(read('content/pages/' + f), null, `${id}--`); tpl.push(`<template id="p-${id}">${r.html}</template>`);
  }
  const glo = fs.existsSync('content/glossary.json') ? json('content/glossary.json').map((g) => ({ ...g, def: inline(g.def) })) : [];
  const data = JSON.stringify({ parts, bp, mods, quiz, cards, exams, glo, textes, scenes, videos: videos(), built: process.env.BUILD_DATE || new Date().toISOString().slice(0, 10) }).replace(/</g, '\\u003c');
  const html = read('src/index.html').replace('/*CSS*/', () => css()).replace('<!--TEMPLATES-->', () => tpl.join('\n')).replace('/*DATA*/', () => data)
    .replace('/*SONS*/', sons)
    .replace('/*JS*/', () => ['neon', 'scene', 'tableau', 'video', 'batiments', 'batiments-lecons', 'espaces', 'ville', 'rue', 'facade', 'confettis', 'labs', 'sound', 'app'].map((f) => read(`src/${f}.js`)).join('\n').replace("'videos/rideau.mp3'", `'${adresse('videos/rideau.mp3')}'`).replace(/<\/script/g, '<\\/script'));
  /* Empreinte du contenu : c'est elle, et non la date du fichier, qui dit si une version est nouvelle. */
  fs.writeFileSync('index.html', html.replace('/*V*/', createHash('sha1').update(html).digest('hex').slice(0, 12)));
  /* Les musiques en .js, pour la page ouverte par un double-clic (voir « voisine » dans sound.js). Refaites à chaque fois, jamais publiées. */
  const loc = 'src/sons/local/', airs = fs.readdirSync('src/sons').filter((f) => /^qcm-.*\.mp3$/.test(f)).map((f) => f.slice(0, -4)); fs.mkdirSync(loc, { recursive: true });
  for (const f of fs.readdirSync(loc)) if (!airs.includes(f.slice(0, -3))) fs.unlinkSync(loc + f);
  for (const i of airs) { const d = `(globalThis.CCLOCAL ??= {})['${i}'] = '${b64(`src/sons/${i}.mp3`)}';\n`; if (!fs.existsSync(loc + i + '.js') || fs.statSync(loc + i + '.js').size !== d.length) fs.writeFileSync(loc + i + '.js', d); }
  console.log(`index.html : ${(html.length / 1e6).toFixed(2)} Mo, ${Object.keys(mods).length} modules, ${Object.values(quiz).flat().length} questions, ${Object.values(cards).flat().length} cartes, ${exams.length} examens`);
}
if (process.argv[1].endsWith('build.mjs')) await main();
void esc;
