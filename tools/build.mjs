// Assemble index.html et ses fichiers de données (donnees/) à partir de content/ et src/.
// La page ne porte que ce qu'il faut pour ouvrir la ville ; chaque leçon, les examens, les cartes, le glossaire et les sons arrivent à la demande
// (src/donnees.js). Ce sont des fichiers .js : ils se chargent aussi quand la page est ouverte par un double-clic. « --un » écrit en plus .cache/index-un.html, tout en un seul fichier.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parseModule, renderBody, inline, md } from './md.mjs';
import { esc } from './diagrams.mjs';
import { videos, adresse } from './videos.mjs';
import { anglais } from './anglais.mjs';
import { typo, typoTout, typoJS } from './typo.mjs';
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
  const face = (fam, file, w, extra = '') => `@font-face{font-family:'${fam}';font-weight:${w};${extra}font-display:swap;src:url(data:font/woff2;base64,${b64(file)}) format('woff2')}`, M = `${N}-variable/mona-sans/files/mona-sans-latin-standard`, J = `${N}-variable/jetbrains-mono/files/jetbrains-mono`, SIGNES = 'unicode-range:U+2070,U+2074-208E,U+2190,U+2192,U+2194,U+2200-22FF,U+2500-257F,U+25A0-25FF,U+2713;';
  return [
    face('Mona Sans Variable', `${M}-normal.woff2`, '200 900', 'font-stretch:75% 125%;'), face('Mona Sans Variable', `${M}-italic.woff2`, '200 900', 'font-stretch:75% 125%;font-style:italic;'),
    face('JetBrains Mono Variable', `${J}-latin-wght-normal.woff2`, '100 800'),
    /* Flèches, ≤ ≥ ≠ ≈ √ ✓, exposants et traits d'arborescence, puis les lettres grecques (δ, κ, μ) : sans eux, chaque appareil prend sa propre police. */
    face('Mona Sans Variable', `${N}-variable/mona-sans/files/mona-sans-extra-wght-normal.woff2`, '200 900', SIGNES), face('JetBrains Mono Variable', `${J}-extra-wght-normal.woff2`, '100 800', SIGNES), face('JetBrains Mono Variable', `${J}-greek-wght-normal.woff2`, '100 800', 'unicode-range:U+0370-03FF;'),
    read('src/styles.css').replace('/*BRIQUE*/', brique()), read('src/scene.css'), read('src/diagrams.css'), read('src/video.css'), read('src/tableau.css'), read('src/decors.css'), read('src/films.css'), read('src/detail.css'),
  ].join('\n');
}
/* Enregistrements du son : un JSON de MP3 en base64, placé après le script pour ne pas retarder l'affichage. */
export const sons = () => JSON.stringify(json('src/sons/index.json').map((x) => ({ ...x, d: b64(`src/sons/${x.f}.mp3`) })));
/* Rien ne met la question en avant dans l'énoncé : au vrai examen, tout est dans le même texte. */
const enonce = (s) => (s.includes('\n') ? md.render(s) : inline(s));
/* « en » : l'énoncé et les réponses en anglais, quand la traduction est à jour (tools/anglais.mjs). */
/* Les chaînes à savoir par cœur (content/chaines.json) : chaque question rattachée porte « ch », son identifiant puis les étapes en jeu. */
const CHAINES = json('content/chaines.json');
const chaineDe = Object.fromEntries(CHAINES.flatMap((c) => Object.entries(c.questions).map(([id, on]) => [id, [c.id, on.join(' ')]])));
const chaines = () => Object.fromEntries(CHAINES.map((c) => [c.id, { titre: inline(c.titre), ...(c.avant && { avant: inline(c.avant) }), ...(c.note && { note: inline(c.note) }),
  etapes: c.etapes.map((x) => ({ id: x.id, r: x.r, t: inline(x.t), d: inline(x.d) })) }]));
const renderQ = (q, en, reflexion) => ({ ...q, ...(chaineDe[q.id] && { ch: chaineDe[q.id] }), ...(reflexion && { reflexion }), stem: enonce(q.stem), takeaway: inline(q.takeaway), options: q.options.map((o) => ({ t: inline(o.t), ok: o.ok, why: inline(o.why) })), ...(en && { en: { stem: enonce(en.stem), t: en.options.map(inline) } }) });
async function main() {
  /* La page de travail des sons, quand elle est sur cet ordinateur. */
  if (fs.existsSync('tools/catalogue-sons.mjs')) await import('./catalogue-sons.mjs');
  const parts = typoTout(json('content/parts.json')), bp = typoTout(json('content/blueprint.json'));
  const textesDe = (id) => fs.existsSync(`content/textes/${id}.json`) ? typoTout(json(`content/textes/${id}.json`)) : (console.warn(`textes : il manque ${id}`), undefined);
  const films = typoTout(videos()), PALACE = 'raclette-palace';
  /* Le chrono du mode Flash : les secondes de réflexion (calcul compris) de chaque question. Sans entrée, la page en compte 9. */
  const reflexions = json('content/chrono.json');
  /* Les couleurs de la salle de chaque film (tools/salles.mjs), que le « Détail » de la leçon porte. */
  const salles = fs.existsSync('content/salles.json') ? json('content/salles.json') : {};
  /* paquets : un fichier par nom, avec ce qu'il contient. « mods, quiz, cards… » : ce que la page garde d'emblée. */
  const paquets = {}, tpl = [], mods = {}, quiz = {}, cards = {}, textes = {}, lus = {}, uniques = new Map();
  let nq = 0, nc = 0;
  for (const p of parts) for (const id of p.modules) {
    const f = `content/modules/${id}.md`; if (!fs.existsSync(f)) { console.warn('absent :', id); continue; }
    const { meta, body } = parseModule(read(f));
    const r = await renderBody(body, null, `${id}--`);
    mods[id] = { t: typo(meta.title), s: typo(meta.summary || ''), i: typo(meta.intro || ''), m: meta.minutes, o: meta.objectives, p: p.id, v: meta.videoSeule ? 1 : undefined, c: salles[id] };
    const q = json(`content/quiz/${id}.json`), T = textesDe(id);
    /* Les questions suivent l'ordre des parties du cours qui les enseignent. */
    const ou = T?.indices || {}, rang = (x) => r.html.indexOf(`id="${id}--${ou[x.id]}"`);
    const en = anglais(id, q.questions), complet = [...q.questions].sort((a, b) => rang(a) - rang(b)).map((x) => renderQ(x, en[x.id], reflexions[x.id]));
    /* Une même question posée dans deux modules ne fait qu'une carte : « u » la désigne. */
    const cartes = q.cards.map((c) => { if (!uniques.has(c.q)) uniques.set(c.q, uniques.size); return { q: inline(c.q), a: inline(c.a), u: uniques.get(c.q) }; });
    quiz[id] = complet.map((x) => ({ id: x.id, obj: x.obj })); cards[id] = cartes.map((c) => ({ u: c.u })); lus[id] = cartes;
    textes[id] = { embleme: T?.embleme }; nq += complet.length; nc += cartes.length;
    const scene = fs.existsSync(`content/scenes/${id}.json`) ? typoTout(json(`content/scenes/${id}.json`)) : (meta.videoSeule || console.warn(`scenes : il manque ${id}`), undefined);
    paquets[`m-${id}`] = { html: wrapSections(r.html), quiz: complet, textes: T, scene, video: films[id], src: meta.sources };
  }
  const exams = fs.readdirSync('content/exams').filter((f) => f.endsWith('.json')).sort().map((f) => { const x = json('content/exams/' + f); return { ...x, id: path.basename(f, '.json'), questions: x.questions.map((q) => renderQ(q)) }; });
  for (const f of fs.existsSync('content/pages') ? fs.readdirSync('content/pages') : []) {
    const id = path.basename(f, '.md'); const r = await renderBody(read('content/pages/' + f), null, `${id}--`); tpl.push(`<template id="p-${id}">${r.html}</template>`);
  }
  const glo = fs.existsSync('content/glossary.json') ? json('content/glossary.json').map((g) => ({ ...g, term: typo(g.term), ...(g.fr && { fr: typo(g.fr) }), def: inline(g.def) })) : [];
  paquets.examens = exams; paquets.cartes = lus; paquets.glossaire = glo;
  if (films[PALACE]) paquets.palace = films[PALACE];
  const tous = JSON.parse(sons()), touche = (x) => /^(n-|piano-|pizz|harpe|entree)/.test(x.i);
  paquets['sons-touches'] = tous.filter(touche); paquets['sons-orchestre'] = tous.filter((x) => !touche(x));
  /* Les dessins de l'animation de lancement : demandés seulement par l'application installée sur téléphone. */
  paquets.lancement = Object.fromEntries(fs.readdirSync('src/lancement').map((f) => [f.slice(0, -5), `data:image/webp;base64,${b64(`src/lancement/${f}`)}`]));
  const examens = exams.map((x) => ({ id: x.id, title: x.title, exam: x.exam, niveau: x.niveau, questions: x.questions.map((q) => ({ id: q.id, obj: q.obj })) }));
  const data = JSON.stringify({ parts, bp, chaines: chaines(), mods, quiz, cards, exams: examens, textes, scenes: {}, glo: [], videos: Object.fromEntries(Object.keys(films).map((id) => [id, 0])) }).replace(/</g, '\\u003c');

  const empreinte = (x) => createHash('sha1').update(x).digest('hex').slice(0, 12);
  /* Le dessin d'un film voyage avec sa leçon : la page reste légère, et rien n'est chargé pour les autres. */
  /* Les schémas redessinés du « Détail » (src/schemas/) suivent le film, dont ils reprennent les objets. */
  const dessinDe = (n) => { const id = n === 'palace' ? PALACE : n.replace(/^m-/, ''); return n === 'palace' || n.startsWith('m-') ? [`src/films/${id}.js`, `src/schemas/${id}.js`].filter((f) => fs.existsSync(f)).map((f) => `(globalThis.FILM_ATTENTE??=[]).push(()=>{\n${typoJS(read(f))}\n});\n`).join('') : ''; };
  /* Le décor d'une leçon aussi : les 54 réunis pesaient un tiers de la page (decorDe, src/decors.js, l’inscrit à la demande). */
  const decorsDe = fs.readdirSync('src/decors').filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
  for (const id of decorsDe) if (!paquets[`m-${id}`]) throw new Error(`src/decors/${id}.js : aucune leçon de ce nom`);
  const decorDe = (n) => { const id = n.replace(/^m-/, ''); return n.startsWith('m-') && decorsDe.includes(id) ? `(globalThis.DECOR_ATTENTE??=[]).push([${JSON.stringify(id)},()=>{\n${typoJS(read(`src/decors/${id}.js`))}\n}]);\n` : ''; };
  const sources = Object.fromEntries(Object.entries(paquets).map(([n, x]) => [n, `CC.donne(${JSON.stringify(n)},${JSON.stringify(x)});\n` + decorDe(n) + dessinDe(n)]));
  fs.mkdirSync('donnees', { recursive: true });
  for (const f of fs.readdirSync('donnees')) if (!(f.slice(0, -3) in sources)) fs.unlinkSync('donnees/' + f);
  for (const [n, x] of Object.entries(sources)) if (!fs.existsSync(`donnees/${n}.js`) || read(`donnees/${n}.js`) !== x) fs.writeFileSync(`donnees/${n}.js`, x);
  const liste = Object.entries(sources).map(([n, x]) => `${n}:${empreinte(x)}`).join(' ');

  /* Les bloqueurs de publicité masquent les classes « ad-… » : un décor entier a disparu comme ça chez Corentin. */
  for (const f of fs.readdirSync('src/decors')) if (/class="ads?-|id="ads?-/.test(read('src/decors/' + f))) throw new Error(`src/decors/${f} : pas de classe ni d'id en « ad- », les bloqueurs de publicité les masquent`);
  const JS = ['donnees', 'neon', 'scene', 'tableau', 'decors', 'affiches', 'films', 'detail', 'video', 'batiments', 'batiments-lecons', 'espaces', 'ville', 'rue', 'vignettes', 'facade', 'confettis', 'labs', 'sound', 'app'];
  const page = (dedans) => read('src/index.html').replace('/*LANCEMENT*/', () => read('src/lancement.js')).replace('/*CSS*/', () => css()).replace('<!--TEMPLATES-->', () => tpl.join('\n')).replace('/*DATA*/', () => data)
    .replace('/*FICHIERS*/', liste).replace('<!--PAQUETS-->', () => dedans)
    .replace('/*JS*/', () => JS.map((f) => typoJS(read(`src/${f}.js`))).join('\n').replace("'videos/rideau.mp3'", `'${adresse('videos/rideau.mp3')}'`).replace(/<\/script/g, '<\\/script'));
  const signe = (html) => html.replace('/*V*/', empreinte(html)); /* Empreinte du contenu : c'est elle, et non la date du fichier, qui dit si une version est nouvelle. */
  const html = page('');
  fs.writeFileSync('index.html', signe(html));
  if (process.argv.includes('--un')) {
    fs.mkdirSync('.cache', { recursive: true });
    fs.writeFileSync('.cache/index-un.html', signe(page(`<script>globalThis.CC={recu:new Map(),donne(n,x){this.recu.set(n,x)}}</script>\n${Object.values(sources).map((x) => `<script>${x.replace(/<\/script/g, '<\\/script')}</script>`).join('\n')}`)));
  }
  /* Les musiques en .js, pour la page ouverte par un double-clic (voir « voisine » dans sound.js). Refaites à chaque fois, jamais publiées. */
  const loc = 'src/sons/local/', airs = fs.readdirSync('src/sons').filter((f) => /^qcm-.*\.mp3$/.test(f)).map((f) => f.slice(0, -4)); fs.mkdirSync(loc, { recursive: true });
  for (const f of fs.readdirSync(loc)) if (!airs.includes(f.slice(0, -3))) fs.unlinkSync(loc + f);
  for (const i of airs) { const d = `(globalThis.CCLOCAL ??= {})['${i}'] = '${b64(`src/sons/${i}.mp3`)}';\n`; if (!fs.existsSync(loc + i + '.js') || fs.statSync(loc + i + '.js').size !== d.length) fs.writeFileSync(loc + i + '.js', d); }
  console.log(`index.html : ${(html.length / 1e6).toFixed(2)} Mo et donnees/ : ${(Object.values(sources).reduce((a, x) => a + x.length, 0) / 1e6).toFixed(2)} Mo en ${Object.keys(sources).length} fichiers ; ${Object.keys(mods).length} modules, ${nq} questions, ${nc} cartes, ${exams.length} examens`);
}
if (process.argv[1].endsWith('build.mjs')) await main();
void esc;
