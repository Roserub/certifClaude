// Contrôle les textes courts d'un module (cartes, portes, indices, moqueries, bravos) : node tools/textes.mjs <id>... | --all
import fs from 'node:fs';
import { parseModule, renderBody } from './md.mjs';
await import('../src/neon.js');
const { NEON } = globalThis, json = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), args = process.argv.slice(2);
const ids = args.includes('--all') ? json('content/parts.json').flatMap((p) => p.modules) : args;
const uni = (re) => new RegExp(re.replace(/\\b/g, (_, i) => (i === 0 ? '(?<![\\p{L}\\p{N}_])' : '(?![\\p{L}\\p{N}_])')), 'iu');
const BANS = json('content/terms.json').map((t) => ({ use: t.use, re: uni(t.re) }));
const SANS_PORTE = ['en-une-minute', 'pieges-d-examen', 'fiche-de-revision'];

async function verifie(id) {
  const E = [], bad = (m) => E.push(m), f = `content/textes/${id}.json`;
  if (!fs.existsSync(f)) return [`fichier absent : ${f}`];
  const d = json(f), { meta, body } = parseModule(fs.readFileSync(`content/modules/${id}.md`, 'utf8')), { html } = await renderBody(body, null, `${id}--`);
  const sections = [...html.matchAll(/<h2 id="[^"]*--([^"]+)"/g)].map((m) => m[1]);
  const puces = (html.split(/(?=<h2 )/).find((s) => s.includes('--en-une-minute"')) || '').match(/<li>/g)?.length || 0;
  const dessin = (x, w) => { if (!NEON.G[x]) bad(`${w} : enseigne inconnue "${x}"`); };
  const court = (t, n, w) => { if (typeof t !== 'string' || !t.trim()) bad(`${w} : texte manquant`); else if (t.length > n) bad(`${w} : ${t.length} caractères, maximum ${n} : « ${t} »`); };
  const liste = (a, lo, hi, w, n) => { if ((a || []).length < lo || (a || []).length > hi) bad(`${w} : il en faut ${lo} à ${hi}`); if (new Set(a).size !== (a || []).length) bad(`${w} : doublon`); (a || []).forEach((t, i) => court(t, n, `${w} ${i + 1}`)); };
  dessin(d.embleme, 'embleme');
  /* Une leçon en vidéo seule n'a ni cartes, ni portes, ni indices. */
  if (meta.videoSeule) { liste(d.moqueries, 5, 7, 'moqueries', 90); liste(d.bravos, 2, 4, 'bravos', 70); return E; }
  if (d.minute.length !== puces) bad(`minute : ${d.minute.length} cartes, le module a ${puces} puces`);
  d.minute.forEach((c, i) => { dessin(c.dessin, `minute ${i + 1}`); court(c.devant, 62, `minute ${i + 1}`); });
  for (const s of sections) if (!SANS_PORTE.includes(s)) { const p = d.portes[s]; if (!p) bad(`porte absente : ${s}`); else { dessin(p.dessin, `porte ${s}`); court(p.accroche, 58, `porte ${s}`); } }
  /* Leçon en un seul fil : dès qu'une partie a un « voir », toutes en ont un, avec sa phrase de liaison. */
  if (Object.values(d.portes).some((p) => p.voir)) for (const s of sections) {
    if (s === 'en-une-minute' || s === 'fiche-de-revision') continue;
    const p = d.portes[s] || {}, V = p.voir, w = `voir ${s}`; court(p.lien, 130, `lien ${s}`); if (s === 'pieges-d-examen') continue; if (!V) { bad(`${w} : absent`); continue; }
    court(V.q, 80, `${w} question`); if (V.note) court(V.note, 160, `${w} note`); if (V.retenir) liste(V.retenir, 1, 3, `${w} retenir`, 230);
    if (!V.signes && !V.jauges) bad(`${w} : il faut des signes, des jauges ou les deux`);
    if (V.signes) { if (V.signes.length < 2 || V.signes.length > 4) bad(`${w} : 2 à 4 signes`); for (const [nom, g] of V.signes) { court(nom, 11, `${w} signe`); dessin(g, w); } }
    if (V.jauges) { if (V.jauges.length > 4) bad(`${w} : 4 jauges au plus`); for (const j of V.jauges) court(j, 18, `${w} jauge`); }
    if (!V.cas || V.cas.length < 2 || V.cas.length > 5) { bad(`${w} : 2 à 5 cas`); continue; }
    for (const c of V.cas) { court(c.b, 32, `${w} bouton`); court(c.s, 220, `${w} phrase`); if (V.signes) { const k = [...(c.oui || []), ...(c.non || [])]; if (!k.length || k.some((i) => !(i >= 0 && i < V.signes.length))) bad(`${w} « ${c.b} » : oui ou non doit désigner des signes`); } if (V.jauges && (c.v?.length !== V.jauges.length || c.v.some(([n, t]) => !(n >= 0 && n <= 100) || typeof t !== 'string' || t.length > 12))) bad(`${w} « ${c.b} » : v = [[0 à 100, "12 car. max"]] par jauge`); }
  }
  for (const s in d.portes) if (!sections.includes(s)) bad(`porte vers une section inconnue : ${s}`);
  for (const q of json(`content/quiz/${id}.json`).questions) if (!sections.includes(d.indices[q.id])) bad(`indices : ${q.id} doit viser une section parmi ${sections.join(', ')}`);
  liste(d.moqueries, 5, 7, 'moqueries', 90); liste(d.bravos, 2, 4, 'bravos', 70);
  const tout = JSON.stringify([d.minute, d.portes, d.moqueries, d.bravos]);
  if (/[—–→⇒]/.test(tout)) bad('tiret cadratin ou flèche dans un texte');
  for (const b of BANS) { const m = tout.match(b.re); if (m) bad(`terme à remplacer : « ${m[0]} » (${b.use})`); }
  return E;
}
let n = 0;
for (const id of ids) { const E = await verifie(id); n += E.length; if (E.length) console.log(`${id}\n${E.map((e) => '  ✗ ' + e).join('\n')}`); }
console.log(`${ids.length} fichier(s) de textes, ${n} erreur(s)`);
process.exit(n ? 1 : 0);
