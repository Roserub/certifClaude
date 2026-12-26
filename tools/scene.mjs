// Contrôle les schémas animés et en rend une planche : node tools/scene.mjs <id>... [--all] [--sans-image]
import fs from 'node:fs';
import { createRequire } from 'node:module';
await import('../src/neon.js'); await import('../src/scene.js');
const { NEON, SCENE } = globalThis, json = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), args = process.argv.slice(2), flag = (f) => args.includes(f);
const ids = flag('--all') ? json('content/parts.json').flatMap((p) => p.modules) : args.filter((a) => !a.startsWith('--'));
const uni = (re) => new RegExp(re.replace(/\\b/g, (_, i) => (i === 0 ? '(?<![\\p{L}\\p{N}_])' : '(?![\\p{L}\\p{N}_])')), 'iu'), BANS = json('content/terms.json').map((t) => ({ use: t.use, re: uni(t.re) }));
const TYPES = ['signe', 'jauge', 'blocs', 'afficheur'], croise = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
export function verifie(id) {
  const E = [], bad = (m) => E.push(m), f = `content/scenes/${id}.json`; if (!fs.existsSync(f)) return { E: [`fichier absent : ${f}`] };
  let F; try { F = json(f); } catch (e) { return { E: ['JSON illisible : ' + e.message] }; }
  const court = (t, n, w) => { if (typeof t !== 'string' || !t.trim()) return bad(`${w} : texte manquant`); const l = SCENE.nu(t).length; if (l > n) bad(`${w} : ${l} caractères, maximum ${n} : « ${t} »`); };
  court(F.titre, 46, 'titre'); const N = Object.entries(F.noeuds || {}), T = F.tubes || [], S = F.etapes || []; if (N.length < 3 || N.length > 9) bad(`${N.length} nœuds, il en faut 3 à 9`); if (S.length < 4 || S.length > 7) bad(`${S.length} étapes, il en faut 4 à 7`);
  const place = { ord: new Set(), tel: new Set() };
  for (const [k, n] of N) { const t = n.type || 'signe'; if (!TYPES.includes(t)) bad(`${k} : type inconnu "${t}" (${TYPES.join(', ')})`); if (t === 'signe' && !NEON.G[n.g]) bad(`${k} : enseigne inconnue "${n.g}"`); if (n.c && !NEON.C[n.c]) bad(`${k} : couleur inconnue "${n.c}"`); court(n.nom, 16, `${k}.nom`);
    for (const [v, cm, lm] of [['ord', 5, 3], ['tel', 3, 4]]) { const p = n[v]; if (!Array.isArray(p) || !(p[0] >= 1 && p[0] <= cm && p[1] >= 1 && p[1] <= lm)) bad(`${k}.${v} : [colonne 1 à ${cm}, ligne 1 à ${lm}] attendu`); else if (place[v].has(p + '')) bad(`${k}.${v} : la place ${p} est déjà prise`); else place[v].add(p + ''); } }
  const id2 = (k, w) => { if (!F.noeuds[k]) { bad(`${w} : nœud inconnu "${k}"`); return false; } return true; };
  T.forEach(([a, b]) => { id2(a, 'tubes'); id2(b, 'tubes'); }); const lie = (a, b) => T.some((t) => (t[0] === a && t[1] === b) || (t[0] === b && t[1] === a)); for (const [k] of N) if (!T.some((t) => t[0] === k || t[1] === k) && (F.noeuds[k].type || 'signe') === 'signe') bad(`${k} : aucune liaison, enseigne isolée`);
  let ecrans = 0; const vus = new Set(); S.forEach((s, i) => { const w = `étape ${i + 1}`; court(s.leg, 165, w); if (!/<b>/.test(s.leg || '')) bad(`${w} : mets l'idée clé entre <b> et </b>`); if (!(s.flux || []).length && !s.val && !s.txt && !s.blocs) bad(`${w} : rien ne bouge`); if ((s.flux || []).length > 5) bad(`${w} : plus de 5 flux`);
    for (const g of (s.flux || []).flatMap((g) => (Array.isArray(g[0]) ? g : [g]))) { const [a, b, c, o] = g; if (id2(a, w) && id2(b, w) && !lie(a, b)) bad(`${w} : pas de tube entre ${a} et ${b}`); if (!NEON.C[c]) bad(`${w} : couleur de flux inconnue "${c}"`); if (o && o !== 'stop') court(o, 15, `${w}, nom du message`); if (o !== 'stop' && !(s.on || []).includes(b) && !(s.mal || []).includes(b)) bad(`${w} : la lumière arrive sur "${b}", qui n'est pas dans "on"`); }
    for (const k of [...(s.on || []), ...(s.mal || [])]) if (id2(k, w)) vus.add(k); for (const [q, t] of [['val', 'jauge'], ['txt', 'afficheur'], ['blocs', 'blocs']]) for (const k in s[q] || {}) if (id2(k, w)) { if ((F.noeuds[k].type || 'signe') !== t) bad(`${w} : ${q}.${k} demande un nœud de type ${t}`); vus.add(k); if (q === 'val' && !(s.val[k] >= 0 && s.val[k] <= 1)) bad(`${w} : val.${k} entre 0 et 1`); if (q === 'txt') court(s.txt[k], 10, `${w}, txt.${k}`); if (q === 'blocs' && !/^[ortvjx.]{2,12}$/.test(s.blocs[k])) bad(`${w} : blocs.${k} : 2 à 12 lettres parmi o r t v j x et le point`); }
    for (const k in s.nom || {}) { id2(k, w); court(s.nom[k], 16, `${w}, nom.${k}`); } if (s.ecran != null) { ecrans++; const L = SCENE.nu(s.ecran).split('\n'); if (L.length > 9) bad(`${w} : écran de ${L.length} lignes, maximum 9`); L.forEach((l) => { if (l.length > 30) bad(`${w} : ligne d'écran de ${l.length} caractères, maximum 30 : ${l}`); }); if ((s.ecran.match(/\[[rvj]\]/g) || []).length !== (s.ecran.match(/\[\/\]/g) || []).length) bad(`${w} : couleur d'écran mal fermée`); } });
  if (ecrans && S[0].ecran == null) bad('l\'écran doit être rempli dès la première étape'); for (const [k] of N) if (!vus.has(k) && !S.some((s) => (s.flux || []).flat(2).includes(k))) bad(`${k} ne sert jamais`);
  const tout = JSON.stringify([F.titre, N.map((n) => n[1].nom), S.map((s) => [s.leg, s.nom, s.txt, s.flux])]); if (/[—–→⇒]/.test(tout)) bad('tiret cadratin ou flèche dans un texte'); for (const b of BANS) { const m = tout.match(b.re); if (m) bad(`terme à remplacer : « ${m[0]} » (${b.use})`); }
  /* Géométrie, aux deux largeurs. */
  if (!E.length) for (const W of [354, 760]) { const P = SCENE.plan(F, W), v = P.tel ? 'téléphone' : 'ordinateur', noms = {}, taille = P.tel ? 13.9 : 15.7; if (P.tel && P.H > 540) bad(`${v} : schéma haut de ${P.H} px, maximum 4 lignes`);
    for (const [k, n] of N) { const b = P.B[k], l = Math.max(...[n.nom, ...S.map((s) => s.nom?.[k]).filter(Boolean)].map((t) => t.length)) * taille * 0.53; noms[k] = [b.x - l / 2, b.y + b.h / 2 + 7, b.x + l / 2, b.y + b.h / 2 + 24]; if (noms[k][0] < 2 || noms[k][2] > W - 2) bad(`${v} : le nom de "${k}" sort du cadre`); }
    for (const [k] of N) for (const [q] of N) if (k < q && croise(noms[k], noms[q])) bad(`${v} : les noms de "${k}" et "${q}" se touchent`);
    P.tubes.forEach((t) => { for (const [k] of N) { const b = P.B[k], R = [b.x - b.w / 2 - 3, b.y - b.h / 2 - 3, b.x + b.w / 2 + 3, b.y + b.h / 2 + 3]; for (let i = 1; i < t.pts.length; i++) { const [p, q] = [t.pts[i - 1], t.pts[i]], s = [Math.min(p[0], q[0]) - 4, Math.min(p[1], q[1]) - 4, Math.max(p[0], q[0]) + 4, Math.max(p[1], q[1]) + 4]; if (k !== t.a && k !== t.b && croise(s, R)) { bad(`${v} : le tube ${t.a}/${t.b} passe sur l'enseigne "${k}"`); break; } if (croise(s, noms[k])) { bad(`${v} : le tube ${t.a}/${t.b} passe sur le nom de "${k}"`); break; } } } const lg = SCENE.jalons(t.pts).length * 2; if (lg < 18) bad(`${v} : le tube ${t.a}/${t.b} est trop court`); }); }
  return { E: [...new Set(E)], F };
}
if (process.argv[1].endsWith('scene.mjs')) {
  let n = 0; const bons = []; for (const id of ids) { const v = verifie(id); if (v.E.length) { n += v.E.length; console.log(`${id}\n${v.E.map((e) => '  ✗ ' + e).join('\n')}`); } if (v.F && !v.E.some((e) => /inconnu|attendu|manquant/.test(e))) bons.push([id, v.F]); }
  console.log(`${ids.length} schéma(s), ${n} erreur(s)`);
  if (!flag('--sans-image') && bons.length) {
    const { css } = await import('./build.mjs'), pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright'), b = await pw.chromium.launch(), code = ['neon', 'scene'].map((f) => fs.readFileSync(`src/${f}.js`, 'utf8')).join('\n'), style = css(); fs.mkdirSync('/tmp/scenes', { recursive: true });
    for (const [id, F] of bons) { const p = await b.newPage({ viewport: { width: 1560, height: 900 } }); p.on('pageerror', (e) => console.log(id, 'ERREUR', e.message));
      await p.setContent(`<style>${style}\nbody{padding:14px;margin:0;background:#120826}.l{display:flex;gap:18px;align-items:flex-start;margin-bottom:20px;border-bottom:1px solid #4a3270;padding-bottom:16px}.o{width:1130px}.t{width:354px}.t .film{grid-template-columns:minmax(0,1fr)!important}.t .panneau{order:3;grid-template-rows:auto 0;margin-top:1rem}.t .panneau>i,.cmd{display:none!important}.t .legende{grid-template-columns:minmax(0,1fr);margin-top:.8rem}</style><script>${code}</script><h1 style="font-size:26px;margin:0 0 12px">${F.titre} <small style="font-weight:400;font-size:16px">${id}</small></h1><div id="r"></div>`);
      await p.evaluate(async (F) => { await document.fonts.ready; const r = document.getElementById('r'); for (let i = 0; i < F.etapes.length; i++) { const l = document.createElement('div'); l.className = 'l'; l.innerHTML = '<div class="o"><div></div></div><div class="t"><div></div></div>'; r.append(l); for (const c of l.children) SCENE.monte(c.firstChild, F, { auto: false }).va(i); } await new Promise((k) => setTimeout(k, 250)); }, F);
      await p.screenshot({ path: `/tmp/scenes/${id}.png`, fullPage: true }); await p.close(); console.log(`planche : /tmp/scenes/${id}.png`); }
    await b.close();
  }
  process.exit(n ? 1 : 0);
}
