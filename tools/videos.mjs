// Cale les vidéos des leçons sur leur voix : content/videos/<id>.json (texte et images) + <id>.mots.json (heure de chaque mot entendu).
// Chaque repère du scénario est un bout de phrase du texte ; il devient ici une heure en secondes. Un repère introuvable arrête la construction.
import fs from 'node:fs';

const CLES = ['a', 'fin', 'on', 'mal', 'valA', 'sousA', 'barre', 'coupeA', 'max', 'remplit', 'rot'];
const mots = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
/* « {dit|écrit} » : la voix lit le premier, le sous-titre montre le second. */
const dit = (s) => s.replace(/\{([^|}]*)\|[^}]*\}/g, '$1'), ecrit = (s) => s.replace(/\{[^|}]*\|([^}]*)\}/g, '$1');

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

export function caler(id, dossier = 'content/videos') {
  const V = JSON.parse(fs.readFileSync(`${dossier}/${id}.json`, 'utf8')), M = JSON.parse(fs.readFileSync(`${dossier}/${id}.mots.json`, 'utf8'));
  const texte = [], phrases = [];
  V.plans.forEach((p, k) => p.dit.forEach((s) => { const w = mots(dit(s)); phrases.push({ plan: k, de: texte.length, n: w.length, st: ecrit(s) }); texte.push(...w); }));
  const { t, part } = aligne(texte, M.mots.flatMap(([w, h]) => mots(w).map((x) => [x, h])));
  if (part < 0.8) throw new Error(`vidéo ${id} : la voix ne suit pas le texte (${Math.round(part * 100)} % des mots retrouvés)`);
  const sec = (x) => Math.round(Math.max(0, x) * 100) / 100;
  const debut = V.plans.map((p, k) => (k ? sec(t[phrases.find((x) => x.plan === k).de] - 0.35) : 0));
  const plans = V.plans.map((p, k) => {
    const de = phrases.find((x) => x.plan === k).de, a = de + phrases.filter((x) => x.plan === k).reduce((s, x) => s + x.n, 0);
    const heure = (repere) => { if (repere === '') return debut[k]; const w = mots(repere); for (let i = de; i + w.length <= a; i++) if (w.every((x, j) => texte[i + j] === x)) return sec(t[i] - 0.15); throw new Error(`vidéo ${id}, plan « ${p.titre} » : repère introuvable « ${repere} »`); };
    const cale = (o) => (Array.isArray(o) ? o.map(cale) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([c, v]) => [c, CLES.includes(c) && typeof v === 'string' ? heure(v) : cale(v)])) : o);
    return { titre: p.titre, t: debut[k], blocs: cale(p.blocs) };
  });
  return { audio: `videos/${id}.mp3`, duree: M.duree, voix: V.voix, plans, sous: phrases.map((x) => [sec(t[x.de] - 0.15), x.st]), part };
}

export const videos = () => Object.fromEntries((fs.existsSync('content/videos') ? fs.readdirSync('content/videos') : []).filter((f) => /^[a-z0-9-]+\.json$/.test(f)).map((f) => f.slice(0, -5)).map((id) => [id, caler(id)]));

if (process.argv[1]?.endsWith('videos.mjs')) for (const [id, v] of Object.entries(videos())) { console.log(`${id} : ${Math.round(v.duree)} s, ${v.plans.length} plans, ${Math.round(v.part * 100)} % des mots retrouvés`); v.plans.forEach((p) => console.log(`  ${p.t.toFixed(1).padStart(6)}  ${p.titre}`)); }
