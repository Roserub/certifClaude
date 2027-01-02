// Cale les vidéos des leçons sur leur voix : content/videos/<id>.json (texte et images) + <id>.mots.json (heure de chaque mot entendu).
// Tant que la voix n'est pas enregistrée (pas de .mots.json), l'heure de chaque mot est estimée et la vidéo se lit avec ses sous-titres.
// node tools/videos.mjs [id…] contrôle ; --texte <id> donne le texte à enregistrer ; --plan met à jour content/videos/AVANCEMENT.md ; --carte met à jour content/videos/CARTE.md.
// Chaque repère du scénario est un bout de phrase du texte ; il devient ici une heure en secondes. Un repère introuvable arrête la construction.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { distribue } from './casting.mjs';

const PALACE = 'raclette-palace';
const CLES = ['a', 'fin', 'on', 'mal', 'valA', 'sousA', 'barre', 'coupeA', 'max', 'remplit', 'rot', 'nomA', 'bordA', 'totalA', 'noteA', 'dateA', 'txtA', 'panneauA', 'tas'];
const mots = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
/* « {dit|écrit} » : la voix lit le premier, le sous-titre montre le second. */
/* « [albert] J'ai pris le meilleur. » : la phrase est dite par Albert, avec sa voix. Sans crochets, c'est le narrateur. */
const QUI_PARLE = /^\[([a-z]+)\]\s*/, /* chaque voix et le personnage qui la porte à l'écran */ VOIX = { virginie: 'virginie', albert: 'albert', leon: 'leon', claude: 'robot', client: 'client', cliente: 'client', voleur: 'voleur', chef: 'chef', auditeur: 'expert', juriste: 'expert' }, quiParle = (s) => s.match(QUI_PARLE)?.[1];
const dit = (s) => s.replace(QUI_PARLE, '').replace(/\{([^|}]*)\|[^}]*\}/g, '$1'), ecrit = (s) => s.replace(QUI_PARLE, '').replace(/\{[^|}]*\|([^}]*)\}/g, '$1');

/* Un sous-titre tient en trois lignes sur un téléphone : au-delà de LIGNES signes, la phrase est coupée en deux, à la ponctuation la plus proche du milieu ou, à défaut, devant un mot de liaison, puis à une espace. */
const LIGNES = 110;
const coupe = (s) => {
  if (ecrit(s).length <= LIGNES) return [s];
  const ou = (re) => [...s.matchAll(re)].map((m) => m.index + m[0].length).filter((i) => (s.slice(0, i).match(/\{/g)?.length || 0) === (s.slice(0, i).match(/\}/g)?.length || 0)).map((i) => [Math.abs(ecrit(s.slice(0, i)).length / ecrit(s).length - 0.5), i]).sort((a, b) => a[0] - b[0])[0];
  const c = [ou(/[,;:.?!»]\s+(?![:;?!»])/g), ou(/\s+(?=(?:et|ou|mais|que|qui|quand|si|pour|parce|car|puis|dans|avec|sans|sur|dont|où)\s)/g), ou(/[^\s«]\s+(?![:;?!»%])/g)], i = (c[0]?.[0] < 0.28 ? c[0] : c[1]?.[0] < 0.25 ? c[1] : c[2])?.[1];
  return i ? [...coupe(s.slice(0, i).trim()), ...coupe(s.slice(i).trim())] : [s];
};
/* Un terme officiel reste au moins ce temps à l'écran, quitte à paraître un peu avant que la voix le dise : il faut trois secondes pour lire le mot et son explication. */
const TERME = 2.5;

/* Alignement du texte écrit et des mots entendus (Needleman-Wunsch) : rend l'heure de chaque mot écrit, et la part retrouvée. */
function aligne(texte, entendu) {
  const n = texte.length, m = entendu.length, S = Array.from({ length: n + 1 }, () => new Float64Array(m + 1)), P = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
  const note = (x, y) => (x === y ? 3 : x.slice(0, 3) === y.slice(0, 3) ? 1 : -1);
  for (let i = 1; i <= n; i++) { S[i][0] = -i; P[i][0] = 1; } for (let j = 1; j <= m; j++) { S[0][j] = -j; P[0][j] = 2; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { let v = S[i - 1][j - 1] + note(texte[i - 1], entendu[j - 1][0]), p = 0; if (S[i - 1][j] - 1 > v) { v = S[i - 1][j] - 1; p = 1; } if (S[i][j - 1] - 1 > v) { v = S[i][j - 1] - 1; p = 2; } S[i][j] = v; P[i][j] = p; }
  const t = new Array(n).fill(null); let exacts = 0;
  for (let i = n, j = m; i || j;) { const p = P[i][j]; if (p === 0) { t[i - 1] = entendu[j - 1][1]; if (texte[i - 1] === entendu[j - 1][0]) exacts++; i--; j--; } else if (p === 1) i--; else j--; }
  for (let i = 0; i < n; i++) if (t[i] == null) { let k = i; while (k < n && t[k] == null) k++; const de = i ? t[i - 1] : 0, a = k < n ? t[k] : de; for (let u = i; u < k; u++) t[u] = de + ((a - de) * (u - i + 1)) / (k - i + 1); }
  return { t, part: exacts / n };
}

/* Sans voix : le débit et les pauses de la première vidéo enregistrée (2 670 signes en 179 s). */
function estime(V) {
  let h = 0.2; const mm = [];
  for (const p of V.plans) { for (const s of p.dit) for (const w of dit(s).split(/\s+/)) { for (const x of mots(w)) mm.push([x, h]); h += (w.length + 1) / 21.5 + (/[.?!]$/.test(w) ? 0.75 : /[,:;]$/.test(w) ? 0.35 : 0); } h += 0.3; }
  return { duree: Math.round((h + 1.2) * 100) / 100, mots: mm };
}

/* Le narrateur a la même voix partout, « homme » ; les personnages sont mêlés à son enregistrement. Sans voix, les heures sont estimées. */
const ordre = () => JSON.parse(fs.readFileSync('content/parts.json', 'utf8')).flatMap((p) => p.modules);
/* Les leçons ajoutées après le tournage ne comptent pas dans la numérotation : le rang d'une leçon choisit le décor et les personnages de sa vidéo, qui ne doivent pas bouger. Une leçon ajoutée reçoit ici un rang à elle. */
const HORS_TOURNAGE = { 'deux-examens': 0, traces: 7, valeur: 3 }, tournees = () => ordre().filter((id) => !(id in HORS_TOURNAGE)), rang = (id) => HORS_TOURNAGE[id] ?? Math.max(0, tournees().indexOf(id));
/* La carte des notions ne prend pas la leçon hors examen sur les deux certifications. */
const cartees = () => ordre().filter((id) => id !== 'deux-examens');
const voixDe = () => 'homme';
/* Les essais sont dans « exemples/ » et portent le nom de leur leçon : « exemples/intro-nouvelle ». */
const lecon = (id) => id.replace(/^exemples\//, '').replace(/-(nouvelle|initiale|continue|bandeau|raclette)$/, '');
/* « memeVoix » : ce scénario dit le même texte qu'un autre et reprend son enregistrement. */
const enregistre = (id, dossier) => { const v = JSON.parse(fs.readFileSync(`${dossier}/${id}.json`, 'utf8')).memeVoix; return v ? id.replace(/[^/]+$/, v) : id; };
/* L'adresse d'un son porte l'empreinte de son contenu : une voix refaite change d'adresse, et aucun appareil ne ressert l'ancienne. */
const vus = {}; export const adresse = (f) => (vus[f] ??= f + '?v=' + createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8));
export function caler(id, dossier = 'content/videos') {
  const q = voixDe(lecon(id)); return lecture(id, fs.existsSync(`${dossier}/${enregistre(id, dossier)}-${q}.mots.json`) ? q : null, dossier);
}
function lecture(id, qui, dossier) {
  const V = JSON.parse(fs.readFileSync(`${dossier}/${id}.json`, 'utf8')), M = qui ? JSON.parse(fs.readFileSync(`${dossier}/${enregistre(id, dossier)}-${qui}.mots.json`, 'utf8')) : estime(V);
  const texte = [], phrases = [];
  V.plans.forEach((p, k) => p.dit.forEach((s) => { const w = mots(dit(s)); let la = texte.length; phrases.push({ plan: k, de: la, n: w.length, role: quiParle(s), qui: VOIX[quiParle(s)], st: coupe(s.replace(QUI_PARLE, '')).map((x) => { const r = [la, ecrit(x)]; la += mots(dit(x)).length; return r; }) }); texte.push(...w); }));
  const { t, part } = aligne(texte, M.mots.flatMap(([w, h]) => mots(w).map((x) => [x, h])));
  if (part < 0.8) throw new Error(`vidéo ${id} : la voix ne suit pas le texte (${Math.round(part * 100)} % des mots retrouvés)`);
  const sec = (x) => Math.round(Math.max(0, x) * 100) / 100;
  const debut = V.plans.map((p, k) => { if (!k) return 0; /* Des rideaux sans réplique se ferment juste après le dernier mot. */ if (!p.dit.length) return sec(t.at(-1) + 0.9); const de = phrases.find((x) => x.plan === k).de; /* Les rideaux ont le temps de se fermer avant la réplique. */ return sec(p.blocs[0].t === 'rideau' ? Math.max(t[de - 1] + 0.9, t[de] - 3) : t[de] - 0.35); });
  /* Le temps de chaque réplique : du premier mot au souffle qui précède la phrase suivante. */
  for (const x of phrases) if (x.qui) { const fin = x.de + x.n; x.voix = [sec(t[x.de] - 0.1), sec(Math.min((t[fin] ?? M.duree) - 0.2, t[fin - 1] + 0.25 + texte[fin - 1].length * 0.07))]; }
  /* Le film sur mesure de la leçon (src/films/) : ses repères nommés deviennent des heures, comme ceux du scénario. */
  const film = fs.existsSync(`content/films/${id}.json`) ? JSON.parse(fs.readFileSync(`content/films/${id}.json`, 'utf8')) : null;
  const perdus = [];
  /* Les titres de plan se comparent sans la typographie (apostrophes, espaces insécables). */
  const nu = (x) => x.replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'"), parTitre = Object.fromEntries(Object.entries(film || {}).map(([t, r]) => [nu(t), r]));
  const plans = V.plans.map((p, k) => {
    if (!p.dit.length) return { titre: p.titre, t: debut[k], blocs: [{ ...p.blocs[0], a: debut[k] }] };
    const de = phrases.find((x) => x.plan === k).de, a = de + phrases.filter((x) => x.plan === k).reduce((s, x) => s + x.n, 0);
    const heure = (repere) => { if (repere === '') return debut[k]; const w = mots(repere); for (let i = de; i + w.length <= a; i++) if (w.every((x, j) => texte[i + j] === x)) return sec(t[i] - 0.15); throw new Error(`vidéo ${id}, plan « ${p.titre} » : repère introuvable « ${repere} »`); };
    const cale = (o) => (Array.isArray(o) ? o.map(cale) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([c, v]) => [c, CLES.includes(c) && typeof v === 'string' ? heure(v) : cale(v)])) : o);
    /* Une phrase seule à l'écran reste au centre : les images qui la suivent ne prennent leur place qu'à l'arrivée de leur premier élément. */
    const blocs = cale(p.blocs); if (blocs[0].t === 'rideau') blocs[0].txt = ecrit(p.dit[0]).replace(/\.$/, ''); for (const q of blocs) if (q.t === 'gros' && q.fin != null) blocs.filter((b) => ['cartes', 'rang', 'chaine', 'code'].includes(b.t) && (b.a ?? debut[k]) < q.fin).forEach((b) => { b.a = Math.max(b.a ?? 0, Math.min(...b.items.map((x) => x.a ?? b.a ?? debut[k]))); });
    for (const b of blocs) if (b.t === 'terme') b.a = sec(Math.max(debut[k], Math.min(b.a ?? debut[k], Math.min(b.fin ?? Infinity, debut[k + 1] ?? M.duree) - TERME)));
    /* Dans une scène dessinée, le bonhomme qui parle bouge la bouche. */
    for (const b of blocs) if (b.t === 'tableau') for (const o of b.items) { const v = phrases.filter((x) => x.plan === k && x.qui === o.o).map((x) => x.voix); if (v.length) o.voix = v; }
    /* Le film : ses repères nommés, et qui parle quand. « a|b » : le premier repère que le texte contient. Un repère perdu (réplique
       réécrite) ne casse pas la construction : il suit le précédent d'une demi-seconde, et il est signalé (« perdus »). */
    const R = parTitre[nu(p.titre)]; let dernier = debut[k];
    const auChoix = (c, r) => { for (const x of r.split('|')) { try { return (dernier = heure(x)); } catch { /* au suivant */ } } perdus.push(`« ${p.titre} » ${c} : « ${r} »`); return (dernier = sec(dernier + 0.5)); };
    const parle = film && phrases.filter((x) => x.plan === k && x.qui).map((x) => [...x.voix, x.qui, x.role]);
    return { titre: p.titre, ...(p.mot && { mot: p.mot }), ...(p.couvre && { couvre: p.couvre }), t: debut[k], blocs, ...(R && { k: Object.fromEntries(Object.entries(R).map(([c, r]) => [c, auChoix(c, r)])) }), ...(parle?.length && { parle }) };
  });
  /* Un titre de plan changé laisserait son film sans repères : on le dit tout de suite. */
  const sansPlan = Object.keys(film || {}).filter((t) => !V.plans.some((p) => nu(p.titre) === nu(t))); if (sansPlan.length) throw new Error(`film ${id} : plan(s) introuvable(s) « ${sansPlan.join(' », « ')} »`);
  /* Chez Raclette Palace, l'hôtel est le décor, et chaque personne dont on parle est à l'écran. */
  if (id !== PALACE && !film && (V.hotel || /Raclette Palace/.test(JSON.stringify(V.plans)))) distribue(V.plans, plans, texte, t, V.plans.map((p, k) => { const L = phrases.filter((x) => x.plan === k); return L.length ? [L[0].de, L.at(-1).de + L.at(-1).n] : [0, 0]; }), phrases, M.duree, rang(lecon(id)), V.sans);
  return { ...(film && { film: id }), audio: qui ? adresse(`videos/${enregistre(id, dossier)}-${qui}.mp3`) : null, duree: M.duree, voix: qui ? '' : 'Pas encore de voix : le texte est dans les sous-titres.', plans, sous: phrases.flatMap((x) => x.st.map(([de, st]) => [sec(t[de] - 0.15), st, ...(x.role ? [x.role] : [])])), part, ...(perdus.length && { perdus }), ...(V.manque && { manque: V.manque.length }) };
}

export const videos = () => Object.fromEntries((fs.existsSync('content/videos') ? fs.readdirSync('content/videos') : []).filter((f) => /^[a-z0-9-]+\.json$/.test(f)).map((f) => f.slice(0, -5)).map((id) => [id, caler(id)]));

const REPLIQUES = JSON.parse(fs.readFileSync('content/videos/repliques.donnees.json', 'utf8'));
/* Ce que la page n'attraperait pas : une enseigne ou une couleur inconnue, un mot hors du vocabulaire du site. */
function relit(id) {
  const V = JSON.parse(fs.readFileSync(`content/videos/${id}.json`, 'utf8')), E = [], signes = new Set(fs.readFileSync('src/neon.js', 'utf8').match(/const G = \{([\s\S]*?)\n {2}\};/)[1].match(/(?<=^|\s)[a-z]+(?=:)/g)), couleurs = new Set(['rose', 'turq', 'violet', 'orange', 'jaune', 'rouge']);
  const interdits = [...JSON.parse(fs.readFileSync('content/terms.json', 'utf8')), { re: '—', use: 'une virgule ou deux phrases' }].map((t) => [new RegExp(t.re.replace(/\\b/g, '(?:(?<![\\p{L}\\p{N}_-])(?=[\\p{L}])|(?<=[\\p{L}])(?![\\p{L}\\p{N}_-]))'), 'iu'), t.use]);
  const mot = (x) => interdits.forEach(([re, use]) => { if (re.test(x)) E.push(`« ${x} » : écris ${use}`); });
  const va = (o, cle) => { if (typeof o === 'string') { if (cle === 'g' && !signes.has(o)) E.push(`enseigne inconnue : ${o}`); else if (cle === 'c' && !couleurs.has(o)) E.push(`couleur inconnue : ${o}`); else if (['dit', 'txt', 'nom', 'sous', 'titre', 'val', 'avant', 'apres', 'coupe'].includes(cle)) mot(ecrit(o)); } else if (Array.isArray(o)) o.forEach((x) => va(x, cle)); else if (o && typeof o === 'object') for (const [c, x] of Object.entries(o)) va(x, c); };
  va(V.plans); const fin = V.plans.at(-1);
  /* Qui parle est à l'écran pendant toute sa réplique. */
  const C = caler(id); if (!C.film) V.plans.forEach((p, k) => p.dit.forEach((s) => { const r = quiParle(s); if (!r) return; const q = VOIX[r]; if (!q) return E.push(`voix inconnue : [${r}]`); const la = p.blocs.some((b) => b.t === 'tableau' && b.items.some((x) => x.o === q)) || C.plans[k].qui?.some((x) => x.o === q && (x.voix || []).length); if (!la) E.push(`« ${p.titre} » : ${q} parle sans être à l'écran`); }));
  V.plans.forEach((p, k) => C.plans[k].qui?.forEach((x) => (x.voix || []).forEach(([a, b]) => { if (x.a > a + 0.3 || (x.fin ?? Infinity) < b - 0.3) E.push(`« ${p.titre} » : ${x.o} n'est pas là pendant toute sa réplique (${a} à ${b} s)`); }))); if (fin.blocs[0].t !== 'rideau') E.push('la vidéo doit finir par les rideaux');
  /* La réplique de fin (« txt » du bloc rideau), écrite et jamais dite : une de celles de Corentin, et seulement dans les leçons qui se passent chez Raclette Palace. */
  const chez = /Raclette Palace/.test(JSON.stringify(V.plans)), rep = fin.blocs[0].txt || ''; if (fin.dit.length) E.push('la réplique de fin est écrite sur les rideaux, jamais dite'); if (chez ? !REPLIQUES.includes(rep) : rep) E.push(chez ? `réplique de fin inconnue : « ${rep} »` : 'pas de réplique de fin dans une leçon sans Raclette Palace');
  if (!id.includes('/') && /Vélo Comète|Nadia|Karim|Inès/.test(JSON.stringify(V))) E.push('il reste un nom de l’ancienne entreprise');
  /* L'histoire n'est jamais coupée par l'annonce d'une autre leçon : elles vont toutes dans l'encart « plusloin », juste avant les rideaux. (« -nouvelle » date d'avant cette règle.) */
  if (!/-nouvelle$/.test(id)) V.plans.forEach((p, k) => { const encart = p.blocs.some((b) => b.t === 'plusloin'); if (p.blocs.some((b) => b.t === 'renvoi') || (!encart && p.dit.some((s) => /\bleçons?\b/i.test(s)))) E.push(`« ${p.titre} » cite une leçon au milieu du cours : à mettre dans « Pour aller plus loin »`); p.blocs.filter((b) => b.t === 'plusloin').forEach((b) => { if (b.items.length > 3) E.push('« Pour aller plus loin » : trois leçons au plus'); b.items.forEach((x) => { if (!ordre().includes(x.vers) || x.vers === lecon(id)) E.push(`« Pour aller plus loin » renvoie vers une leçon impossible : ${x.vers}`); else if (x.titre !== titreDe(x.vers)) E.push(`titre inexact : « ${x.titre} », la leçon s'appelle « ${titreDe(x.vers)} »`); }); }); if (encart && k !== V.plans.length - 2) E.push('« Pour aller plus loin » vient juste avant les rideaux'); });
  /* Un terme important ne se dit pas sans se voir : ceux de cette leçon (carte et glossaire) et les sigles doivent être écrits dans un plan où la voix les dit. */
  V.plans.forEach((p) => { if (p.mot?.length > 24) E.push(`mot du haut trop long (24 signes au plus) : ${p.mot}`); });
  if (V.plans[0].mot) { const G = JSON.parse(fs.readFileSync('content/glossary.json', 'utf8')).filter((g) => g.m === lecon(id)).map((g) => g.term.replace(/ \(.*/, '')), plat = (s) => ' ' + mots(s).map((x) => x.replace(/s$/, '')).join(' ') + ' ', ecran = (o) => (typeof o === 'string' ? '' : Array.isArray(o) ? o.map((x) => (typeof x === 'string' ? x : ecran(x))).join(' ') : Object.entries(o || {}).map(([c, x]) => (typeof x === 'string' ? (CLES.includes(c) || ['t', 'g', 'c', 'cls', 'v', 'vers', 'cote'].includes(c) ? '' : x) : ecran(x))).join(' '));
    const oral = V.plans.map((p) => p.dit.map(ecrit).join(' ')), vu = V.plans.map((p) => plat(ecran(p.blocs.filter((b) => b.t !== 'plusloin')))), termes = new Set([...G, ...(V.termes || []), ...oral.join(' ').match(/(?<![\p{L}\d])[A-Z]{2,}(?![\p{L}\d])/gu) || []].filter((x) => x !== 'API'));
    for (const x of termes) { const ou = oral.flatMap((s, k) => (plat(s).includes(plat(x)) ? [k] : [])); if (ou.length && !ou.some((k) => vu[k].includes(plat(x)))) E.push(`« ${x} » est dit (« ${V.plans[ou[0]].titre} ») mais jamais écrit à l'écran : ajoute un bloc « terme »`); else if (!ou.length && V.termes?.includes(x)) E.push(`terme annoncé mais jamais dit : ${x}`); } }
  if (id === PALACE) return E;
  /* Toute la leçon est dans la vidéo : chaque titre du cours est annoncé par un plan (« couvre »). Le résumé et la fiche répètent le reste. */
  const slug = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), corps = fs.readFileSync(`content/modules/${lecon(id)}.md`, 'utf8').replace(/\r\n/g, '\n').replace(/```[\s\S]*?```/g, '');
  const titres = [...corps.matchAll(/^###? (.+)$/gm)].map((m) => slug(m[1])).filter((x) => !['en-une-minute', 'fiche-de-revision'].includes(x)), couverts = new Set(V.plans.flatMap((p) => p.couvre || []));
  /* « manque » : sections laissées de côté exprès, notées dans l'avancement. */ titres.filter((x) => !couverts.has(x) && !V.manque?.includes(x)).forEach((x) => E.push(`section absente de la vidéo : ${x}`)); [...couverts].filter((x) => !titres.includes(x)).forEach((x) => E.push(`« couvre » cite une section inconnue : ${x}`));
  return E;
}

/* Une liste de termes lue au pas de course n'apprend rien : cinq lignes ou plus demandent au moins cinq secondes chacune. À découper, avec un exemple ou un schéma. */
function presse(id) {
  const V = caler(id); return V.plans.flatMap((p, k) => p.blocs.filter((b) => b.t === 'lignes' && b.items.length > 4).flatMap((b) => { const fin = b.fin ?? V.plans[k + 1]?.t ?? V.duree, s = (fin - Math.min(...b.items.map((x) => x.a ?? b.a ?? p.t))) / b.items.length; return s < 5 ? [`« ${p.titre} » : ${b.items.length} termes, ${s.toFixed(1)} s chacun`] : []; }));
}

/* La carte des renvois : qui explique quoi, et quelles leçons proposer à la fin. Écrite d'après carte.donnees.json, le glossaire et les titres du cours. */
const titreDe = (id) => fs.readFileSync(`content/modules/${id}.md`, 'utf8').match(/^title: *"?(.*?)"?\r?$/m)[1];
const CARTE = () => JSON.parse(fs.readFileSync('content/videos/carte.donnees.json', 'utf8'));
function carte() {
  const C = CARTE(), tous = cartees(), G = JSON.parse(fs.readFileSync('content/glossary.json', 'utf8')), E = [];
  for (const id of tous) if (!C[id]) E.push(`leçon absente de la carte : ${id}`);
  for (const [id, c] of Object.entries(C)) { if (!tous.includes(id)) E.push(`leçon inconnue : ${id}`); if (c.suites.length !== 3 || new Set(c.suites).size !== 3) E.push(`${id} : il faut trois suites différentes`); c.suites.forEach((x) => { if (x === id || !tous.includes(x)) E.push(`${id} : suite impossible « ${x} »`); }); }
  if (E.length) throw new Error(E.join('\n'));
  const notions = (id) => [...C[id].notions, ...G.filter((g) => g.m === id).map((g) => g.term)], cite = (id) => tous.filter((x) => C[x].suites.includes(id)), n = (id) => tous.indexOf(id) + 1, parts = JSON.parse(fs.readFileSync('content/parts.json', 'utf8'));
  const index = tous.flatMap((id) => notions(id).map((x) => [x, id])).sort((a, b) => a[0].localeCompare(b[0], 'fr', { sensitivity: 'base' }));
  return `# Carte des leçons : qui explique quoi, et vers où renvoyer

Écrit par \`node tools/videos.mjs --carte\`. Ne pas modifier à la main : les choix sont dans \`carte.donnees.json\`, les titres et le glossaire viennent du cours.

**Mode d'emploi, avant d'écrire une vidéo :**

1. Lis la ligne de ta leçon : ses notions sont à expliquer, son image est réservée pour elle.
2. Une notion qui n'est pas dans ta liste ? Cherche-la dans l'index en bas. Si elle appartient à une autre leçon, rappelle-la en une phrase, sans citer la leçon.
3. Dans « Pour aller plus loin », prends les trois suites proposées, ou une autre si l'histoire l'appelle. Le titre exact est contrôlé.

${parts.map((p) => `## ${p.title}\n\n${p.modules.filter((id) => tous.includes(id)).map((id) => `### ${n(id)}. ${titreDe(id)} (\`${id}\`)\n\n- **La citer pour** : ${C[id].quand}\n- **Son image** : ${C[id].image}\n- **Ses notions** : ${notions(id).join(', ')}\n- **À proposer à la fin** : ${C[id].suites.map((x) => `${titreDe(x)} (\`${x}\`)`).join(' ; ')}\n- **Citée par** : ${cite(id).map((x) => `\`${x}\``).join(', ') || 'aucune pour l\'instant'}`).join('\n\n')}`).join('\n\n')}

## Index : dans quelle leçon est expliquée une notion

| Notion | Leçon |
|---|---|
${index.map(([x, id]) => `| ${x} | \`${id}\` |`).join('\n')}
`;
}

/* Le plan d'avancement, dans l'ordre du cours. « à reprendre » : scénario d'avant le modèle retenu (un mot par partie, « Pour aller plus loin »). */
function avancement() {
  const parts = JSON.parse(fs.readFileSync('content/parts.json', 'utf8')), fait = (id) => fs.existsSync(`content/videos/${id}.json`), titre = (id) => fs.readFileSync(`content/modules/${id}.md`, 'utf8').match(/^title: *"?(.*?)"?\r?$/m)[1];
  const tous = parts.flatMap((p) => p.modules), images = tous.filter(fait), neuf = (id) => fait(id) && !!JSON.parse(fs.readFileSync(`content/videos/${id}.json`, 'utf8')).plans[0].mot, suite = tous.find((id) => !neuf(id));
  return `# Leçons en vidéo : avancement

Écrit par \`node tools/videos.mjs --plan\`. Ne pas modifier à la main.

**Images : ${images.length} / ${tous.length}. Voix : ${images.filter((id) => caler(id).audio).length} / ${tous.length}.** ${suite ? `Prochaine vidéo : \`${suite}\`.` : 'Toutes les images sont faites.'}

${parts.map((p) => `## ${p.title}\n\n| Leçon | Images | Voix | Durée |\n|---|---|---|---|\n${p.modules.map((id) => { const v = fait(id) ? caler(id) : null; return `| ${titre(id)} (\`${id}\`) | ${v ? (neuf(id) ? 'fait' : 'à reprendre au modèle de la version 4') : 'à faire'} | ${voixDe(id)}, ${v?.audio ? 'fait' : 'à faire'} | ${v ? `${Math.floor(v.duree / 60)} min ${String(Math.round(v.duree % 60)).padStart(2, '0')}${v.audio ? '' : ' (estimée)'}` : ''} |`; }).join('\n')}`).join('\n\n')}
`;
}

if (process.argv[1]?.endsWith('videos.mjs')) {
  const args = process.argv.slice(2), ids = args.filter((x) => !x.startsWith('--'));
  if (args.includes('--texte')) for (const id of ids) console.log(JSON.parse(fs.readFileSync(`content/videos/${id}.json`, 'utf8')).plans.map((p) => p.dit.map(dit).join(' ')).join('\n\n'));
  else {
    for (const [id, v] of ids.length ? ids.map((x) => [x, caler(x)]) : Object.entries(videos())) { console.log(`${id} : ${Math.round(v.duree)} s, ${v.plans.length} plans, ${v.audio ? `voix ${voixDe(lecon(id))}, ${Math.round(v.part * 100)} % des mots retrouvés` : 'sans voix'}`); if (ids.length) v.plans.forEach((p) => console.log(`  ${p.t.toFixed(1).padStart(6)}  ${p.titre}`)); for (const x of v.perdus || []) console.log(`  ! repère de film perdu, ${x}`); }
    for (const id of ids.length ? ids : Object.keys(videos())) relit(id).forEach((x) => { console.log(`  ✗ ${id} : ${x}`); process.exitCode = 1; });
    for (const id of ids.length ? ids : Object.keys(videos())) presse(id).forEach((x) => console.log(`  ! ${id}, liste trop rapide, ${x}`));
    if (args.includes('--plan')) fs.writeFileSync('content/videos/AVANCEMENT.md', avancement());
    if (args.includes('--carte')) fs.writeFileSync('content/videos/CARTE.md', carte());
  }
}
