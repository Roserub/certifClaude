// Questions en anglais : content/en/<module>.json donne, par question, l'énoncé et les réponses dans l'ordre de content/quiz/<module>.json.
// Les explications restent en français, comme dans les examens blancs. « src » est l'empreinte du texte français traduit : s'il change,
// la traduction est écartée (la question reste en français) jusqu'à ce qu'elle soit refaite.
//   node tools/anglais.mjs                    contrôle tout
//   node tools/anglais.mjs --signe <id>…      pose l'empreinte sur les traductions qui viennent d'être écrites
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const empreinte = (q) => createHash('sha1').update(JSON.stringify([q.stem, ...q.options.map((o) => o.t)])).digest('hex').slice(0, 10);
const fichier = (id) => `content/en/${id}.json`;
const lire = (id) => (fs.existsSync(fichier(id)) ? json(fichier(id)) : {});

/* Les traductions à jour d'un module : { idQuestion: { stem, options } }. */
export function anglais(id, questions) {
  const t = lire(id);
  return Object.fromEntries(questions.filter((q) => t[q.id]?.src === empreinte(q)).map((q) => [q.id, t[q.id]]));
}

const codes = (s) => (s.match(/`[^`]+`/g) || []).sort().join(' ');
const nombres = (s, fr) => [...new Set((fr ? s.replace(/(\d)[\u00a0\u202f ](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.') : s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1')).match(/\d+(\.\d+)?/g) || [])].filter((n) => +n >= 10).sort().join(' ');

function controle(ids) {
  let erreurs = 0, avis = 0, faites = 0, total = 0;
  const E = (w, m) => { erreurs++; console.log(`  ERREUR  [${w}] ${m}`); }, W = (w, m) => { avis++; console.log(`  avis    [${w}] ${m}`); };
  for (const id of ids) {
    const qs = json(`content/quiz/${id}.json`).questions, t = lire(id);
    for (const k of Object.keys(t)) if (!qs.some((q) => q.id === k)) W(k, 'traduction d’une question qui n’existe plus');
    for (const q of qs) {
      total++; const x = t[q.id]; if (!x) continue;
      if (x.src !== empreinte(q)) { W(q.id, x.src ? 'périmée : le français a changé, la question reste en français' : 'sans empreinte : node tools/anglais.mjs --signe ' + id); continue; }
      faites++;
      if (typeof x.stem !== 'string' || !x.stem || !Array.isArray(x.options) || x.options.length !== q.options.length || x.options.some((o) => typeof o !== 'string' || !o)) { E(q.id, `il faut un stem et ${q.options.length} réponses`); continue; }
      if (new Set(x.options).size !== x.options.length) E(q.id, 'réponses identiques');
      const fr = [q.stem, ...q.options.map((o) => o.t)], en = [x.stem, ...x.options];
      if (q.type === 'multi') { const n = q.options.filter((o) => o.ok).length, mot = n === 2 ? 'TWO' : 'THREE'; if (!new RegExp(`Select ${mot}\\b`).test(x.stem)) E(q.id, `choix multiple : l’énoncé doit dire « Select ${mot}. »`); }
      fr.forEach((s, i) => { const ou = i ? `réponse ${i}` : 'énoncé'; if (codes(s) !== codes(en[i])) E(q.id, `${ou} : le code entre accents graves diffère (${codes(s) || 'aucun'} / ${codes(en[i]) || 'aucun'})`); if (nombres(s, true) !== nombres(en[i], false)) W(q.id, `${ou} : nombres à vérifier (${nombres(s, true) || 'aucun'} / ${nombres(en[i], false) || 'aucun'})`); });
      if (/—|→|⇒/.test(en.join(' ').replace(/`[^`]*`/g, ''))) E(q.id, 'ni tiret cadratin ni flèche');
      if ((fr[0].match(/^- /gm) || []).length !== (en[0].match(/^- /gm) || []).length) E(q.id, 'la liste de l’énoncé n’a pas le même nombre de lignes');
      if (/[éèêàùçœ]|«|»/i.test(en.join(' ').replace(/`[^`]*`/g, ''))) W(q.id, 'reste de français ?');
    }
  }
  console.log(`\nanglais : ${faites} question(s) traduite(s) sur ${total}, ${erreurs} erreur(s), ${avis} avis`);
  return erreurs;
}

if (process.argv[1].endsWith('anglais.mjs')) {
  const ids = JSON.parse(fs.readFileSync('content/parts.json')).flatMap((p) => p.modules);
  if (process.argv[2] === '--signe') for (const id of process.argv.slice(3)) {
    const t = lire(id);
    for (const q of json(`content/quiz/${id}.json`).questions) if (t[q.id] && !t[q.id].src) t[q.id] = { src: empreinte(q), ...t[q.id] };
    fs.writeFileSync(fichier(id), `{\n${Object.entries(t).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  }
  const vus = process.argv[2] === '--signe' ? process.argv.slice(3) : ids;
  process.exit(controle(vus) ? 1 : 0);
}
