// Contrôle qualité : node tools/check.mjs <id> [<id>…] | --all | --exam <fichier>
import fs from 'node:fs';
import path from 'node:path';
import { parseModule, renderBody, LABS } from './md.mjs';
const bp = JSON.parse(fs.readFileSync('content/blueprint.json'));
const OBJ = new Set(Object.values(bp).flatMap((e) => e.domains.flatMap((d) => d.obj.map((o) => o[0]))));
const parts = JSON.parse(fs.readFileSync('content/parts.json'));
const ALL = parts.flatMap((p) => p.modules);
let errors = 0, warnings = 0;
const E = (w, m) => { errors++; console.log(`  ERREUR  [${w}] ${m}`); };
const W = (w, m) => { warnings++; console.log(`  avis    [${w}] ${m}`); };
const TERMS = JSON.parse(fs.readFileSync('content/terms.json')).map((t) => ({ ...t, re: new RegExp(t.re.replace(/\\b/g, '(?:(?<![\\p{L}\\p{N}_-])(?=[\\p{L}])|(?<=[\\p{L}])(?![\\p{L}\\p{N}_-]))'), 'giu') }));
const plain = (s) => s.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, 'x').replace(/https?:\S+/g, ' ');
const len = (s) => s.replace(/[*`_]/g, '').length;

function style(w, s) {
  const p = plain(s);
  const dash = (p.match(/—/g) || []).length; if (dash) E(w, `${dash} tiret(s) cadratin « — » : reformule avec une virgule, des parenthèses ou deux phrases`);
  const arrow = (p.match(/→|=>|⇒/g) || []).length; if (arrow) E(w, `${arrow} flèche(s) dans la prose : écris la relation en mots`);
  for (const t of TERMS) { const n = (p.match(t.re) || []).length; if (n) E(w, `${n} × « ${p.match(t.re)[0]} » : le terme du site est ${t.use}`); }
  if (/[\u{1F300}-\u{1FAFF}]/u.test(p)) E(w, 'emoji interdit');
}
export function checkQuestions(w, qs, { min, exam, hors }) {
  if (qs.length < min) E(w, `${qs.length} questions, minimum ${min}`);
  const ids = new Set(); let longest = 0, shortest = 0, singles = 0, multi = 0;
  qs.forEach((q, i) => {
    const n = `${w} ${q.id || '#' + (i + 1)}`;
    if (!q.id || ids.has(q.id)) E(n, 'id manquant ou en double'); ids.add(q.id);
    if (!Array.isArray(q.obj) || (hors ? q.obj.length : !q.obj.length) || q.obj.some((o) => !OBJ.has(o))) E(n, `obj invalide : ${JSON.stringify(q.obj)}`);
    if (![1, 2, 3].includes(q.level)) E(n, 'level doit valoir 1, 2 ou 3');
    if (!q.stem || q.stem.length < 40) E(n, 'stem trop court');
    if (!q.takeaway) E(n, 'takeaway manquant');
    const o = q.options || []; const ok = o.filter((x) => x.ok === true).length;
    if (o.some((x) => !x.t || !x.why || typeof x.ok !== 'boolean')) E(n, 'chaque option a besoin de t, ok (booléen) et why');
    if (new Set(o.map((x) => x.t)).size !== o.length) E(n, 'options identiques');
    if (o.some((x) => /^(\*\*)?[A-F][.)]\s/.test(x.t))) E(n, 'pas de lettre A. B. devant une option (elles sont mélangées)');
    if (/\b(options?|réponses?|choix|answers?|choices?)\s+[A-F]\b/.test(JSON.stringify([q.stem, q.takeaway, o]))) E(n, 'ne cite pas une option par sa lettre (elles sont mélangées)');
    if (/(toutes les réponses|aucune de ces|all of the above|none of the above)/i.test(JSON.stringify(o))) E(n, 'pas de « toutes les réponses » ni « aucune »');
    if (q.type === 'single') { singles++; if (o.length !== 4) E(n, `single : 4 options attendues, ${o.length} trouvées`); if (ok !== 1) E(n, `single : 1 bonne réponse attendue, ${ok}`);
      const L = o.map((x) => len(x.t)), g = o.findIndex((x) => x.ok); const others = L.filter((_, k) => k !== g); if (L[g] > Math.max(...others)) longest++; if (L[g] < Math.min(...others)) shortest++; if (L[g] > 1.6 * Math.max(...others)) W(n, 'la bonne réponse est beaucoup plus longue que les autres : ça la trahit');
    } else if (q.type === 'multi') { multi++; if (o.length < 5 || o.length > 6) E(n, `multi : 5 ou 6 options, ${o.length}`); if (ok < 2 || ok > 3) E(n, `multi : 2 ou 3 bonnes réponses, ${ok}`);
      if (!/(deux|trois|two|three)/i.test(q.stem)) E(n, 'multi : le stem doit dire combien de réponses choisir (« Choisis deux réponses. » / "Select TWO.")');
    } else E(n, 'type doit valoir single ou multi');
    style(n, JSON.stringify(q));
  });
  if (singles >= 5 && longest / singles > 0.45) E(w, `la bonne réponse est la plus longue dans ${longest}/${singles} questions : rallonge des distracteurs ou raccourcis la bonne (max 45 %)`);
  if (singles >= 5 && shortest / singles > 0.5) W(w, `la bonne réponse est la plus courte dans ${shortest}/${singles} questions : équilibre`);
  if (multi < Math.floor(qs.length * (exam ? 0.12 : 0.1))) W(w, `seulement ${multi} question(s) à réponses multiples`);
}

async function checkModule(id) {
  console.log(`\n${id}`);
  const f = `content/modules/${id}.md`, qf = `content/quiz/${id}.json`;
  if (!fs.existsSync(f)) return E(id, `${f} manquant`);
  let m; try { m = parseModule(fs.readFileSync(f, 'utf8')); } catch (e) { return E(id, 'front matter : ' + e.message); }
  const { meta, body } = m;
  /* Un module de rappel, hors examen : aucun objectif, et il reste court. */
  const hors = !!meta.horsExamen; if (hors && meta.objectives?.length) E(id, 'un module hors examen ne porte aucun objectif');
  if (meta.id !== id) E(id, `id "${meta.id}" différent du nom de fichier`);
  for (const k of ['title', 'summary', 'intro', 'minutes', 'objectives', 'sources']) if (!meta[k]) E(id, `front matter : ${k} manquant`);
  for (const o of meta.objectives || []) if (!OBJ.has(o)) E(id, `objectif inconnu ${o}`);
  if ((meta.sources || []).length < 2) E(id, 'au moins 2 sources');
  for (const s of meta.sources || []) if (!s.title || !/^https:\/\//.test(s.url || '')) E(id, 'source sans title ou url https');
  /* « videoSeule » : la vidéo puis quelques questions, sans cours écrit ni flashcards (hors examen seulement). */
  if (meta.videoSeule) {
    if (!hors) E(id, 'videoSeule est réservé aux modules hors examen');
    if (body.trim()) E(id, 'une leçon en vidéo seule n’a pas de cours écrit');
    if (!fs.existsSync(`content/videos/${id}.json`)) E(id, `content/videos/${id}.json manquant`);
    style(id, JSON.stringify([meta.title, meta.summary, meta.intro]));
    if (!fs.existsSync(qf)) return E(id, `${qf} manquant`);
    const q = JSON.parse(fs.readFileSync(qf, 'utf8'));
    if (q.cards?.length) E(id, 'pas de flashcards dans une leçon en vidéo seule');
    return checkQuestions(id, q.questions || [], { min: 2, hors });
  }
  const h2 = [...body.matchAll(/^## (.+)$/gm)].map((x) => x[1].trim());
  if (h2[0] !== 'En une minute') E(id, 'la première section doit être « ## En une minute »');
  for (const s of hors ? ['Fiche de révision'] : ["Pièges d'examen", 'Fiche de révision']) if (!h2.includes(s)) E(id, `section « ## ${s} » manquante`);
  if (/^# /m.test(body.replace(/```[\s\S]*?```/g, ''))) E(id, 'pas de titre H1 dans le corps');
  const words = plain(body).split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length;
  const mini = hors ? 600 : 1500; if (words < mini) E(id, `${words} mots, minimum ${mini}`); if (words > 4200) W(id, `${words} mots, c'est long`);
  for (const l of body.matchAll(/^::: lab ([\w-]+)/gm)) if (!LABS.includes(l[1])) E(id, `lab inconnu ${l[1]}`);
  const cases = (body.match(/^::: case/gm) || []).length; if (!cases) E(id, 'au moins un « ::: case » (cas guidé)');
  const opens = (body.match(/^:::+ ?\w/gm) || []).length, closes = (body.match(/^:::+\s*$/gm) || []).length;
  if (opens !== closes) E(id, `${opens} blocs ::: ouverts, ${closes} fermés`);
  style(id, body); style(id, JSON.stringify([meta.title, meta.summary, meta.intro]));
  try { const r = await renderBody(body, (w) => W(id, w)); if (r.diagrams < 4) E(id, `${r.diagrams} schéma(s), minimum 4`); console.log(`  ${words} mots, ${r.diagrams} schémas, ${cases} cas`); }
  catch (e) { E(id, 'rendu : ' + e.message); }
  if (!fs.existsSync(qf)) return E(id, `${qf} manquant`);
  let q; try { q = JSON.parse(fs.readFileSync(qf, 'utf8')); } catch (e) { return E(id, 'JSON du quiz : ' + e.message); }
  if ((q.cards || []).length < 8) E(id, 'au moins 8 flashcards'); for (const c of q.cards || []) if (!c.q || !c.a) E(id, 'flashcard sans q ou a');
  style(id + ' cartes', JSON.stringify(q.cards || []));
  /* Une question par notion, sans quota : le plancher ne sert qu'à repérer un fichier tronqué. */
  checkQuestions(id, q.questions || [], { min: 4, hors });
  for (const o of meta.objectives || []) if (!(q.questions || []).some((x) => x.obj?.includes(o))) E(id, `aucune question pour l'objectif ${o}`);
}
function checkExam(f) {
  console.log(`\n${f}`);
  let x; try { x = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return E(f, 'JSON : ' + e.message); }
  const ex = bp[x.exam]; if (!ex) return E(f, 'exam doit valoir A ou D');
  checkQuestions(path.basename(f), x.questions, { min: 70, exam: true });
  const n = x.questions.length;
  for (const d of ex.domains) {
    const c = x.questions.filter((q) => q.obj[0].startsWith(d.id + '.')).length, want = (d.weight / 100) * n;
    if (Math.abs(c - want) > 1.01) E(f, `${d.id} : ${c} questions, attendu ${want.toFixed(1)}`);
    for (const o of d.obj) if (!x.questions.some((q) => q.obj.includes(o[0]))) E(f, `objectif ${o[0]} jamais testé`);
  }
}
const args = process.argv.slice(2);
if (args[0] === '--exam') args.slice(1).forEach(checkExam);
else if (args[0] === '--all') {
  for (const id of ALL) await checkModule(id);
  for (const f of fs.readdirSync('content/exams')) if (f.endsWith('.json')) checkExam('content/exams/' + f);
  const cov = new Set(); for (const id of ALL) { const f = `content/modules/${id}.md`; if (fs.existsSync(f)) parseModule(fs.readFileSync(f, 'utf8')).meta.objectives?.forEach((o) => cov.add(o)); }
  for (const o of OBJ) if (!cov.has(o)) E('couverture', `objectif ${o} dans aucun module`);
} else for (const id of args) await checkModule(id);
/* Chaque leçon a sa façade de QCM, avec assez d'objets différents pour ses questions. */
if (process.argv.includes('--all')) {
  await import('../src/vignettes.js'); await import('../src/facade.js');
  for (const id of ALL) {
    const f = globalThis.FACADE.L[id], n = JSON.parse(fs.readFileSync(`content/quiz/${id}.json`)).questions.length; if (!f) { E(id, 'pas de façade de QCM (src/facade.js)'); continue; }
    const o = f[4].split(' '), inconnus = o.filter((k) => !globalThis.VIG.G[k]);
    if (inconnus.length) E(id, `façade : objet(s) inconnu(s) ${inconnus.join(', ')}`); if (new Set(o).size < n) E(id, `façade : ${new Set(o).size} objets pour ${n} questions`);
  }
}
/* Les chaînes à savoir par cœur : chaque question citée existe, une seule fois, et les étapes aussi. */
if (process.argv.includes('--all')) {
  const ids = new Set(['quiz', 'exams'].flatMap((d) => fs.readdirSync(`content/${d}`).flatMap((f) => JSON.parse(fs.readFileSync(`content/${d}/${f}`)).questions.map((q) => q.id)))), vus = new Set();
  console.log('\nchaînes');
  for (const c of JSON.parse(fs.readFileSync('content/chaines.json'))) {
    const etapes = new Set([...c.etapes.map((x) => x.id), ...(c.avant ? ['avant'] : [])]); style(`chaîne ${c.id}`, JSON.stringify({ ...c, questions: undefined }));
    for (const [q, on] of Object.entries(c.questions)) { if (!ids.has(q)) E(c.id, `question inconnue ${q}`); if (vus.has(q)) E(c.id, `${q} déjà rattachée à une autre chaîne`); vus.add(q); for (const k of on) if (!etapes.has(k)) E(c.id, `${q} : étape inconnue ${k}`); }
  }
}
/* Ce que le guide officiel nomme dans un objectif (content/named.json : un nom, puis le motif qui le reconnaît) sert au moins une fois,
   dans l'énoncé ou les options d'une question de cet objectif, sur l'ensemble des examens blancs. */
if (process.argv.includes('--all')) {
  const textes = {};
  for (const f of fs.readdirSync('content/exams')) if (f.endsWith('.json')) for (const q of JSON.parse(fs.readFileSync('content/exams/' + f)).questions) for (const o of q.obj) (textes[o] ||= []).push(q.stem + ' ' + q.options.map((x) => x.t).join(' '));
  console.log('\néléments nommés par le guide');
  for (const [o, noms] of Object.entries(JSON.parse(fs.readFileSync('content/named.json')))) {
    if (!OBJ.has(o)) { E('named', `objectif inconnu ${o}`); continue; }
    const absents = noms.filter(([, motif]) => !(textes[o] || []).some((t) => new RegExp(motif).test(t))).map(([nom]) => nom);
    if (absents.length) E(o, `aucune question d'examen blanc de cet objectif n'emploie : ${absents.join(', ')}`);
  }
}
console.log(`\n${errors} erreur(s), ${warnings} avis`);
process.exit(errors ? 1 : 0);
