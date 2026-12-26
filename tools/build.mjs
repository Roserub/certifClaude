// Assemble la page unique index.html à partir de content/ et src/.
import fs from 'node:fs';
import path from 'node:path';
import { parseModule, renderBody, inline } from './md.mjs';
import { esc } from './diagrams.mjs';
const read = (f) => fs.readFileSync(f, 'utf8');
const json = (f) => JSON.parse(read(f));
export const wrapSections = (html) => html.split(/(?=<h2 )/).map((s) => {
  const id = s.match(/^<h2 id="[^"]*--([^"]+)"/)?.[1]; if (!id) return s;
  const cls = { 'en-une-minute': 's-minute', 'fiche-de-revision': 's-fiche', 'pieges-d-examen': 's-traps' }[id];
  return `<section${cls ? ` class="${cls}"` : ''}>${s}</section>`;
}).join('');
const b64 = (f) => fs.readFileSync(f).toString('base64');
const N = 'node_modules/@fontsource';
export function css() {
  const face = (fam, file, w, st = 'normal', range = '') => `@font-face{font-family:'${fam}';font-style:${st};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(file)}) format('woff2')${range}}`;
  const A = `${N}-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght`;
  return [
    face('Atkinson Hyperlegible Next Variable', `${A}-normal.woff2`, '200 800'), face('Atkinson Hyperlegible Next Variable', `${A}-italic.woff2`, '200 800', 'italic'),
    face('Gabarito Variable', `${N}-variable/gabarito/files/gabarito-latin-wght-normal.woff2`, '400 900'),
    face('JetBrains Mono', `${N}/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2`, '400 500'),
    read('src/styles.css'), read('src/scene.css'), read('src/diagrams.css'),
  ].join('\n');
}
/* Enregistrements du son : un JSON de MP3 en base64, placé après le script pour ne pas retarder l'affichage. */
export const sons = () => JSON.stringify(json('src/sons/index.json').map((x) => ({ ...x, d: b64(`src/sons/${x.f}.mp3`) })));
const renderQ = (q) => ({ ...q, stem: inline(q.stem), takeaway: inline(q.takeaway), options: q.options.map((o) => ({ t: inline(o.t), ok: o.ok, why: inline(o.why) })) });
async function main() {
  const parts = json('content/parts.json'), bp = json('content/blueprint.json');
  const mods = {}, tpl = [], quiz = {}, cards = {};
  for (const p of parts) for (const id of p.modules) {
    const f = `content/modules/${id}.md`; if (!fs.existsSync(f)) { console.warn('absent :', id); continue; }
    const { meta, body } = parseModule(read(f));
    const r = await renderBody(body, null, `${id}--`);
    mods[id] = { t: meta.title, s: meta.summary, m: meta.minutes, o: meta.objectives, p: p.id, src: meta.sources, toc: r.toc };
    tpl.push(`<template id="m-${id}">${wrapSections(r.html)}</template>`);
    const q = json(`content/quiz/${id}.json`);
    quiz[id] = q.questions.map(renderQ); cards[id] = q.cards.map((c) => ({ q: inline(c.q), a: inline(c.a) }));
  }
  const films = {}; for (const id in mods) { const f = `content/films/${id}.json`; if (fs.existsSync(f)) films[id] = json(f); else console.warn('sans film :', id); }
  const exams = fs.readdirSync('content/exams').filter((f) => f.endsWith('.json')).sort().map((f) => { const x = json('content/exams/' + f); return { ...x, id: path.basename(f, '.json'), questions: x.questions.map(renderQ) }; });
  for (const f of fs.existsSync('content/pages') ? fs.readdirSync('content/pages') : []) {
    const id = path.basename(f, '.md'); const r = await renderBody(read('content/pages/' + f), null, `${id}--`); tpl.push(`<template id="p-${id}">${r.html}</template>`);
  }
  const glo = fs.existsSync('content/glossary.json') ? json('content/glossary.json').map((g) => ({ ...g, def: inline(g.def) })) : [];
  const data = JSON.stringify({ parts, bp, mods, quiz, cards, exams, glo, films, built: process.env.BUILD_DATE || new Date().toISOString().slice(0, 10) }).replace(/</g, '\\u003c');
  const html = read('src/index.html').replace('/*CSS*/', () => css()).replace('<!--TEMPLATES-->', () => tpl.join('\n')).replace('/*DATA*/', () => data)
    .replace('/*SONS*/', sons)
    .replace('/*JS*/', () => ['kit', 'film', 'ville', 'labs', 'sound', 'app'].map((f) => read(`src/${f}.js`)).join('\n').replace(/<\/script/g, '<\\/script'));
  fs.writeFileSync('index.html', html);
  console.log(`index.html : ${(html.length / 1e6).toFixed(2)} Mo, ${Object.keys(mods).length} modules, ${Object.values(quiz).flat().length} questions, ${Object.values(cards).flat().length} cartes, ${exams.length} examens`);
}
if (process.argv[1].endsWith('build.mjs')) await main();
void esc;
