// Rend les blocs ```flow, ```seq, ```stack et ```matrix en SVG ou HTML, thémés par variables CSS.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as fontkit from 'fontkit';
import { apos } from './typo.mjs';
const require = createRequire(import.meta.url);
const ELK = require('elkjs/lib/elk.bundled.js');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const elk = new ELK();

const fonts = {};
function font(weight) {
  return (fonts[weight] ??= fontkit.openSync(
    path.join(root, `node_modules/@fontsource/mona-sans/files/mona-sans-latin-${weight}-normal.woff2`)));
}
const widthCache = new Map();
export function textWidth(s, size = 14, weight = 400) {
  const k = `${weight}|${s}`;
  if (!widthCache.has(k)) {
    const f = font(weight);
    widthCache.set(k, f.layout(s).advanceWidth / f.unitsPerEm);
  }
  return widthCache.get(k) * size * 1.015;
}
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text, max, size, weight) {
  const out = [];
  for (const para of text.replace(/ (?=[?!:;»%])|(?<=«) /g, '\u00a0').split('\\n')) {
    let line = '';
    for (const w of para.split(/ +/)) {
      const t = line ? line + ' ' + w : w;
      if (line && textWidth(t, size, weight) > max) { out.push(line); line = w; } else line = t;
    }
    out.push(line);
  }
  return out;
}

export const ROLES = ['claude', 'code', 'human', 'data', 'danger', 'ok', 'ext', 'plain'];
const Q = '"((?:[^"\\\\]|\\\\.)*)"';
// Espaces insécables : milliers, ponctuation double, guillemets, unités.
const nb = (t) => t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/ (?=[?!:;»%])|(?<=«) /g, '\u00a0').replace(/(\d) (?=(?:€|\$|ms|s|min|h|j|jours?|ans?|Ko|Mo|Go|tokens?)(?![\wÀ-ÿ]))/g, '$1\u00a0');
const unq = (s) => apos(nb((s ?? '').replace(/\\"/g, '"')));
// En HTML, le navigateur coupe après un tiret : un nom de paramètre ou de modèle reste entier s'il est court.
const html = (t) => esc(t).replace(/(?<![\w&-])(?:--)?[\w.]+(?:-[\w.]+)+/g, (m) => (/^--|\d|_/.test(m) && m.length < 20 ? `<span class="ent">${m}</span>` : m));
class DiagramError extends Error {}
const fail = (m, l) => { throw new DiagramError(l ? `${m} — ligne : ${l}` : m); };

function common(src) {
  const meta = {}; const lines = [];
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('#') || l.startsWith('%%')) continue;
    const m = l.match(/^(title|dir|caption):\s*(.*)$/);
    if (m) meta[m[1]] = apos(nb(m[2].replace(/^"|"$/g, ''))); else lines.push(l);
  }
  if (!meta.title) fail('Un schéma doit avoir une ligne "title:"');
  return { meta, lines };
}
const role = (r, l) => { if (r && !ROLES.includes(r)) fail(`rôle inconnu "${r}" (rôles : ${ROLES.join(', ')})`, l); return r || 'plain'; };

function figure(meta, inner, kind) {
  return `<figure class="dg dg-${kind}"><div class="dg-scroll" role="group" aria-label="${esc(meta.title)}">${inner}</div><figcaption><b>${esc(meta.title)}</b>${meta.caption ? ` <span>${esc(meta.caption)}</span>` : ''}</figcaption></figure>`;
}

const FS = 14, LH = 18, LFS = 14, LLH = 17, SFS = 14, SLH = 17;
function textBlock(lines, cx, cy, size, lh, cls) {
  const y0 = cy - ((lines.length - 1) * lh) / 2;
  return `<text class="${cls}" text-anchor="middle" font-size="${size}">` + lines.map((t, i) =>
    `<tspan x="${cx.toFixed(1)}" y="${(y0 + i * lh + size * 0.35).toFixed(1)}">${esc(t)}</tspan>`).join('') + '</text>';
}

async function flow(src, warn) {
  const { meta, lines } = common(src);
  const nodes = new Map(), edges = [], stack = [{ children: [] }];
  for (const l of lines) {
    let m;
    if ((m = l.match(new RegExp(`^node\\s+([\\w-]+)\\s+${Q}(?:\\s+(\\w+))?$`)))) {
      const [first, ...rest] = unq(m[2]).split('\\n');
      const n = { id: m[1], first, rest: rest.join('\\n'), role: role(m[3], l) };
      if (nodes.has(m[1])) fail(`nœud "${m[1]}" déclaré deux fois`, l);
      nodes.set(m[1], n); stack.at(-1).children.push(n);
    } else if ((m = l.match(new RegExp(`^group\\s+([\\w-]+)\\s+${Q}(?:\\s+(\\w+))?$`)))) {
      const g = { id: m[1], label: unq(m[2]), group: true, role: role(m[3], l), children: [] };
      if (nodes.has(m[1])) fail(`"${m[1]}" déclaré deux fois`, l);
      nodes.set(m[1], g); stack.at(-1).children.push(g); stack.push(g);
    } else if (l === 'end') { if (stack.length < 2) fail('"end" sans "group"'); stack.pop();
    } else if ((m = l.match(new RegExp(`^([\\w-]+)\\s+(<->|-->|->)\\s+([\\w-]+)(?:\\s+${Q})?$`)))) {
      edges.push({ from: m[1], to: m[3], kind: m[2], label: unq(m[4]) });
    } else fail('ligne non reconnue dans un schéma flow', l);
  }
  if (stack.length > 1) fail('"group" sans "end"');
  if (!nodes.size) fail('schéma vide');
  for (const e of edges) for (const x of [e.from, e.to]) if (!nodes.has(x)) fail(`flèche vers un nœud inconnu "${x}"`);
  const dir = (meta.dir || 'TB').toUpperCase();
  if (!['TB', 'LR'].includes(dir)) fail('dir doit valoir TB ou LR');
  const spec = { title: meta.title, nodes, edges, top: stack[0].children };
  const pc = await trace(spec, { dir, nw: 176, sw: 190, pad: 28, gap: 26, lab: 150 });
  if (pc.W > 900) warn?.(`schéma "${meta.title}" large de ${pc.W}px (max conseillé 760) : passe en dir: TB ou réduis le nombre de nœuds par rangée`);
  if (pc.W <= TEL) return { html: figure(meta, pc.svg, 'flow'), width: pc.W, height: pc.H };
  // Écran étroit : on resserre d'abord le texte, puis on limite le nombre de boîtes par rangée.
  let tel = null; const arbre = echelle(spec) || confluent(spec);
  for (const o of ETROIT) {
    if (arbre && tel && (o.rang || o.nw < 100)) { tel = arbre; break; } const x = await trace(spec, { dir: 'TB', ...o }); if (!tel || x.W < tel.W) tel = x; if (x.W <= TEL) { tel = x; break; } }
  return { html: figure(meta, pc.svg.replace('<svg', '<svg class="pc"') + tel.svg.replace('<svg', '<svg class="tel"'), 'flow'), width: pc.W, height: pc.H, tel: tel.W };
}
const TEL = 322;
/* Un arbre de décision trop large se lit de haut en bas : les réponses finales en retrait, la question suivante sur le même rail. */
function echelle({ title, nodes, edges }) {
  const sorties = new Map([...nodes.keys()].map((k) => [k, []])), entrees = new Map();
  for (const n of nodes.values()) if (n.group) return null;
  for (const e of edges) { if (entrees.has(e.to)) return null; entrees.set(e.to, e); sorties.get(e.from).push(e); }
  const racines = [...nodes.keys()].filter((k) => !entrees.has(k)); if (racines.length !== 1) return null;
  const taille = (k) => 1 + sorties.get(k).reduce((a, e) => a + taille(e.to), 0); if (taille(racines[0]) !== nodes.size) return null;
  let y = 4, W = 0, paths = '', boxes = '', labels = ''; const RET = 32, RAIL = 17;
  const place = (k, x, avant) => {
    const d = nodes.get(k), max = TEL - x - 28, head1 = wrap(d.first, max, FS, 600), sub = d.rest ? wrap(d.rest, max, SFS, 400) : [];
    const w = Math.ceil(Math.max(64, ...head1.map((t) => textWidth(t, FS, 600)), ...sub.map((t) => textWidth(t, SFS, 400))) + 24), h = Math.ceil(head1.length * LH + (sub.length ? sub.length * SLH + 3 : 0) + 15);
    let fleche = null;
    if (avant) {
      const { e, rail, bas, droit } = avant, lab = e.label ? wrap(e.label, max, LFS, 400) : [], lw = lab.length ? Math.max(...lab.map((t) => textWidth(t, LFS, 400))) + 10 : 0, lh = lab.length * LLH + (lab.length ? 3 : 0);
      const note = (cx) => { labels += `<rect class="lb" x="${(cx - lw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${lw.toFixed(1)}" height="${lh}" rx="4"/>` + textBlock(lab, cx, y + lh / 2, LFS, LLH, 'lt'); y += lh; };
      if (droit) { y += lab.length ? 9 : 24; if (lab.length) { note(Math.max(lw / 2, rail)); y += 15; } fleche = () => [{ x: rail, y: bas }, { x: rail, y }]; }
      else { y += lab.length ? 9 : 13; if (lab.length) { note(x + lw / 2 - 2); y += 4; } fleche = () => [{ x: rail, y: bas }, { x: rail, y: y + h / 2 }, { x, y: y + h / 2 }]; }
      const p = fleche(); paths += `<path class="e${e.kind === '-->' ? ' dash' : ''}" d="${rounded(p)}"/>` + head(p.at(-2), p.at(-1)) + (e.kind === '<->' ? head(p[1], p[0]) : '');
    }
    boxes += `<rect class="n r-${d.role}" x="${x}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="${d.role === 'human' ? Math.min(24, h / 2) : 7}"/>` + textBlock(head1, x + w / 2, y + 7.5 + (head1.length * LH) / 2, FS, LH, 'nt') + (sub.length ? textBlock(sub, x + w / 2, y + 10.5 + head1.length * LH + (sub.length * SLH) / 2, SFS, SLH, 'ns') : '');
    W = Math.max(W, x + w); y += h; const bas = y, rail = x + RAIL, S = sorties.get(k), longs = S.filter((e) => sorties.get(e.to).length);
    const suite = S.length === 1 ? S[0] : longs.length === 1 ? longs[0] : null;
    for (const e of S) if (e !== suite) place(e.to, x + RET, { e, rail, bas });
    if (suite) place(suite.to, x, { e: suite, rail, bas, droit: true });
  };
  place(racines[0], 3); W += 3; const H = Math.ceil(y + 5);
  return { W, H, svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}">${paths}${boxes}${labels}</svg>` };
}
const ETROIT = [
  { nw: 140, sw: 144, pad: 22, gap: 14, lab: 110 }, { nw: 118, sw: 120, pad: 18, gap: 11, lab: 84 },
  { nw: 128, sw: 130, pad: 20, gap: 12, lab: 90, rang: 2 }, { nw: 108, sw: 110, pad: 16, gap: 9, lab: 70, rang: 2 },
  { nw: 92, sw: 94, pad: 14, gap: 8, lab: 62 }, { nw: 128, sw: 130, pad: 14, gap: 8, lab: 50, rang: 2 }, { nw: 82, sw: 84, pad: 14, gap: 8, lab: 62 }, { nw: 190, sw: 200, pad: 24, gap: 9, lab: 80, rang: 1 }, { nw: 150, sw: 156, pad: 18, gap: 7, lab: 60, rang: 1 },
];
/* Le cas inverse : plusieurs sources qui se rejoignent. Elles sont en retrait, au-dessus de ce qu'elles alimentent. */
function confluent({ title, nodes, edges, top }) {
  const vers = new Map(), de = new Map([...nodes.values()].filter((n) => !n.group).map((n) => [n.id, []]));
  for (const e of edges) { if (vers.has(e.from) || !de.has(e.from) || !de.has(e.to)) return null; vers.set(e.from, e); de.get(e.to).push(e); }
  const fins = [...de.keys()].filter((k) => !vers.has(k)); if (fins.length !== 1) return null;
  const taille = (k) => 1 + de.get(k).reduce((a, e) => a + taille(e.from), 0); if (taille(fins[0]) !== de.size) return null;
  const cadre = new Map();
  for (const g of top.filter((n) => n.group)) { const cible = vers.get(g.children[0]?.id)?.to; if (!g.children.length || g.children.some((c) => c.group || de.get(c.id).length || vers.get(c.id)?.to !== cible)) return null; g.children.forEach((c) => cadre.set(c.id, g)); }
  let y = 4, W = 0, paths = '', boxes = '', labels = '', groups = ''; const RET = 36, RAIL = 15;
  const boite = (k, x) => {
    const d = nodes.get(k), max = TEL - x - 34, t1 = wrap(d.first, max, FS, 600), sub = d.rest ? wrap(d.rest, max, SFS, 400) : [];
    const w = Math.ceil(Math.max(64, ...t1.map((t) => textWidth(t, FS, 600)), ...sub.map((t) => textWidth(t, SFS, 400))) + 24), h = Math.ceil(t1.length * LH + (sub.length ? sub.length * SLH + 3 : 0) + 15);
    boxes += `<rect class="n r-${d.role}" x="${x}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="${d.role === 'human' ? Math.min(24, h / 2) : 7}"/>` + textBlock(t1, x + w / 2, y + 7.5 + (t1.length * LH) / 2, FS, LH, 'nt') + (sub.length ? textBlock(sub, x + w / 2, y + 10.5 + t1.length * LH + (sub.length * SLH) / 2, SFS, SLH, 'ns') : '');
    W = Math.max(W, x + w); y += h; return { haut: y - h, bas: y, w };
  };
  const place = (k, x) => {
    const S = de.get(k), longs = S.filter((e) => de.get(e.from).length), suite = S.length === 1 ? S[0] : longs.length === 1 ? longs[0] : null, rail = x + RAIL, dep = [];
    const etiquette = (e, cx, gauche) => { if (!e.label) return; const lab = wrap(e.label, TEL - x - 40, LFS, 400), lw = Math.max(...lab.map((t) => textWidth(t, LFS, 400))) + 10, lh = lab.length * LLH + 3, c = gauche ? cx + lw / 2 : Math.max(lw / 2, cx); labels += `<rect class="lb" x="${(c - lw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${lw.toFixed(1)}" height="${lh}" rx="4"/>` + textBlock(lab, c, y + lh / 2, LFS, LLH, 'lt'); y += lh; };
    if (suite) { const b = place(suite.from, x); dep.push([suite, { x: rail, y: b.bas }]); }
    let ouvert = null, x0 = 0, large = 0; const ferme = () => { if (ouvert) { groups = `<rect class="g r-${ouvert.role}" x="${x0}" y="${ouvert.y0.toFixed(1)}" width="${Math.max(large + 18, textWidth(ouvert.label, 14, 600) + 26).toFixed(1)}" height="${(y + 9 - ouvert.y0).toFixed(1)}" rx="12"/><text class="gl" x="${x0 + 11}" y="${(ouvert.y0 + 19).toFixed(1)}" font-size="13">${esc(ouvert.label)}</text>` + groups; W = Math.max(W, x0 + large + 18, x0 + textWidth(ouvert.label, 14, 600) + 26); y += 9; ouvert = null; } };
    for (const e of S) if (e !== suite) {
      const g = cadre.get(e.from) || null; if (ouvert && ouvert.id !== g?.id) ferme();
      if (g && !ouvert) { y += 12; ouvert = { ...g, y0: y }; x0 = x + RET - 9; large = 0; y += 18; }
      y += 9; etiquette(e, x + RET, true); if (e.label) y += 4; const b = place(e.from, x + RET); large = Math.max(large, b.w); dep.push([e, { x: x + RET, y: (b.haut + b.bas) / 2 }, { x: rail, y: (b.haut + b.bas) / 2 }]);
    }
    ferme(); if (suite && suite.label) { y += 9; etiquette(suite, rail); y += 15; } else if (S.length) y += 24;
    const b = boite(k, x); for (const [e, ...p] of dep) { const q = [...p, { x: rail, y: b.haut }]; paths += `<path class="e${e.kind === '-->' ? ' dash' : ''}" d="${rounded(q)}"/>` + head(q.at(-2), q.at(-1)) + (e.kind === '<->' ? head(q[1], q[0]) : ''); }
    return b;
  };
  place(fins[0], 3); W = Math.ceil(W + 3); const H = Math.ceil(y + 5);
  return { W, H, svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}">${groups}${paths}${boxes}${labels}</svg>` };
}
async function trace({ title, nodes, edges: E0, top }, o) {
  const edges = E0.map((e) => ({ ...e })), S = new Map(), serre = o.gap < 20;
  for (const n of nodes.values()) if (!n.group) {
    const head = wrap(n.first, o.nw, FS, 600), sub = n.rest ? wrap(n.rest, o.sw, SFS, 400) : [];
    const w = Math.max(serre ? 40 : 64, ...head.map((t) => textWidth(t, FS, 600)), ...sub.map((t) => textWidth(t, SFS, 400))) + o.pad;
    S.set(n.id, { head, sub, width: Math.ceil(w), height: Math.ceil(head.length * LH + (sub.length ? sub.length * SLH + 3 : 0) + (serre ? 16 : 20)) });
  }
  const gp = serre ? 9 : 16;
  const toElk = (n) => n.group
    ? { id: n.id, children: n.children.map(toElk), layoutOptions: { 'elk.padding': `[top=34,left=${gp},bottom=${gp},right=${gp}]`, 'elk.nodeSize.constraints': 'MINIMUM_SIZE', 'elk.nodeSize.minimum': `(${Math.ceil(textWidth(n.label, 14, 600) + 28)},40)` } }
    : { id: n.id, width: S.get(n.id).width, height: S.get(n.id).height };
  const g = await elk.layout({
    id: 'root',
    layoutOptions: {
      'elk.algorithm': 'layered', 'elk.direction': o.dir === 'LR' ? 'RIGHT' : 'DOWN', 'elk.edgeRouting': 'ORTHOGONAL',
      'elk.hierarchyHandling': 'INCLUDE_CHILDREN', 'elk.layered.spacing.nodeNodeBetweenLayers': edges.some((e) => e.label) ? '24' : '38', 'elk.spacing.nodeNode': String(o.gap),
      'elk.spacing.edgeNode': serre ? '9' : '18', 'elk.spacing.edgeEdge': serre ? '8' : '14', 'elk.layered.spacing.edgeNodeBetweenLayers': serre ? '14' : '18',
      ...(o.rang ? { 'elk.layered.layering.strategy': 'COFFMAN_GRAHAM', 'elk.layered.layering.coffmanGraham.layerBound': String(o.rang) } : {}), 'elk.spacing.edgeLabel': '4',
      'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX', 'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
      'elk.padding': serre ? '[top=4,left=3,bottom=4,right=3]' : '[top=6,left=6,bottom=6,right=6]', 'org.eclipse.elk.json.edgeCoords': 'ROOT', 'org.eclipse.elk.json.shapeCoords': 'ROOT',
    },
    children: top.map(toElk),
    edges: edges.map((e, i) => {
      // Une étiquette occupe une couche : on en donne une invisible aux flèches voisines pour garder les rangées alignées.
      const sib = !e.label && edges.some((x) => x.label && (x.from === e.from || x.to === e.to));
      if (sib) return { id: `e${i}`, sources: [e.from], targets: [e.to], labels: [{ text: '.', width: 2, height: LLH + 4, layoutOptions: { 'elk.edgeLabels.inline': 'true', 'elk.edgeLabels.placement': 'CENTER' } }] };
      const lab = e.label ? wrap(e.label, o.lab, LFS, 400) : null; e.lab = lab;
      return { id: `e${i}`, sources: [e.from], targets: [e.to],
        labels: lab ? [{ text: e.label, width: Math.ceil(Math.max(...lab.map((t) => textWidth(t, LFS, 400))) + 10), height: lab.length * LLH + 4, layoutOptions: { 'elk.edgeLabels.inline': 'true', 'elk.edgeLabels.placement': 'CENTER' } }] : [] };
    }),
  });
  // Un cadre s'arrête juste sous son contenu : ELK y laisse parfois une rangée vide.
  const dedans = (n) => (n.children ?? []).flatMap((c) => [c.id, ...dedans(c)]);
  const serrer = (n) => {
    if (!n.children?.length) return;
    n.children.forEach(serrer);
    const S1 = new Set(dedans(n)), ys = n.children.map((c) => c.y + c.height);
    g.edges.forEach((e, i) => { if (S1.has(edges[i].from) && S1.has(edges[i].to)) { for (const x of e.sections ?? []) ys.push(...[x.startPoint, ...(x.bendPoints ?? []), x.endPoint].map((q) => q.y)); for (const l of e.labels ?? []) ys.push(l.y + l.height); } });
    n.height = Math.min(n.height, Math.max(...ys) + gp - n.y);
  };
  g.children.forEach(serrer);
  const fond = Math.max(...g.children.map((n) => n.y + n.height), ...g.edges.flatMap((e) => [...(e.sections ?? []).flatMap((x) => [x.startPoint, ...(x.bendPoints ?? []), x.endPoint].map((q) => q.y)), ...(e.labels ?? []).map((l) => l.y + l.height)]));
  const W = Math.ceil(g.width), H = Math.ceil(Math.min(g.height, fond + (serre ? 4 : 6)));
  let boxes = '', groups = '', paths = '', labels = '';
  // Le titre d'un cadre se décale si une flèche traverse son coin gauche.
  const traits = g.edges.flatMap((e) => (e.sections ?? []).flatMap((x) => { const p = [x.startPoint, ...(x.bendPoints ?? []), x.endPoint]; return p.slice(1).map((b, i) => [p[i], b]); }));
  const titre = (n, label) => {
    const w = textWidth(label, 14, 600), y1 = n.y + 6, y2 = n.y + 27, fin = n.x + n.width - w - 10;
    const libre = (x) => !traits.some(([a, b]) => Math.max(a.x, b.x) > x - 5 && Math.min(a.x, b.x) < x + w + 5 && Math.max(a.y, b.y) > y1 && Math.min(a.y, b.y) < y2);
    for (let x = n.x + 14; x <= fin; x += 4) if (libre(x)) return x;
    return null; // aucune place libre : le titre passe devant la flèche, sur un fond
  };
  const walk = (n) => {
    const d = nodes.get(n.id)?.group ? nodes.get(n.id) : S.has(n.id) ? { ...nodes.get(n.id), ...S.get(n.id) } : null;
    if (d?.group) {
      const x = titre(n, d.label), t = (x) => `<text class="gl" x="${x.toFixed(1)}" y="${(n.y + 21).toFixed(1)}" font-size="14">${esc(d.label)}</text>`;
      groups += `<rect class="g r-${d.role}" x="${n.x.toFixed(1)}" y="${n.y.toFixed(1)}" width="${n.width.toFixed(1)}" height="${n.height.toFixed(1)}" rx="12"/>` + (x === null ? '' : t(x));
      if (x === null) labels += `<rect class="lb" x="${(n.x + 8).toFixed(1)}" y="${(n.y + 7).toFixed(1)}" width="${(textWidth(d.label, 14, 600) + 12).toFixed(1)}" height="19" rx="4"/>` + t(n.x + 14);
    } else if (d) {
      boxes += `<rect class="n r-${d.role}" x="${n.x.toFixed(1)}" y="${n.y.toFixed(1)}" width="${n.width}" height="${n.height}" rx="${d.role === 'human' ? n.height / 2 > 24 ? 24 : n.height / 2 : 7}"/>`;
      const cx = n.x + n.width / 2; const hh = d.head.length * LH; const sh = d.sub.length ? d.sub.length * SLH + 3 : 0;
      const top = n.y + (n.height - hh - sh) / 2;
      boxes += textBlock(d.head, cx, top + hh / 2, FS, LH, 'nt');
      if (sh) boxes += textBlock(d.sub, cx, top + hh + 3 + (sh - 3) / 2, SFS, SLH, 'ns');
    }
    n.children?.forEach(walk);
  };
  g.children.forEach(walk);
  g.edges.forEach((e, i) => {
    const spec = edges[i];
    for (const s of e.sections ?? []) {
      const p = [s.startPoint, ...(s.bendPoints ?? []), s.endPoint];
      paths += `<path class="e${spec.kind === '-->' ? ' dash' : ''}" d="${rounded(p)}"/>` + head(p.at(-2), p.at(-1));
      if (spec.kind === '<->') paths += head(p[1], p[0]);
    }
    for (const l of spec.lab ? e.labels ?? [] : []) {
      labels += `<rect class="lb" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" width="${l.width}" height="${l.height}" rx="4"/>` + textBlock(spec.lab, l.x + l.width / 2, l.y + l.height / 2, LFS, LLH, 'lt');
    }
  });
  return { W, H, svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"${serre ? '' : ` style="min-width:${Math.round(Math.min(W, Math.max(W * 0.82, 300)))}px"`} role="img" aria-label="${esc(title)}">${groups}${paths}${boxes}${labels}</svg>` };
}
function rounded(p, r = 8) {
  let d = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    const a = p[i - 1], b = p[i], c = p[i + 1];
    const l1 = Math.hypot(b.x - a.x, b.y - a.y), l2 = Math.hypot(c.x - b.x, c.y - b.y), q = Math.min(r, l1 / 2, l2 / 2) || 0;
    if (!l1 || !l2) continue;
    d += `L${(b.x - ((b.x - a.x) / l1) * q).toFixed(1)} ${(b.y - ((b.y - a.y) / l1) * q).toFixed(1)}Q${b.x.toFixed(1)} ${b.y.toFixed(1)} ${(b.x + ((c.x - b.x) / l2) * q).toFixed(1)} ${(b.y + ((c.y - b.y) / l2) * q).toFixed(1)}`;
  }
  const z = p.at(-1); return d + `L${z.x.toFixed(1)} ${z.y.toFixed(1)}`;
}
function head(a, b) {
  const l = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / l, uy = (b.y - a.y) / l, s = 8, w = 4;
  return `<path class="h" d="M${b.x.toFixed(1)} ${b.y.toFixed(1)}L${(b.x - ux * s - uy * w).toFixed(1)} ${(b.y - uy * s + ux * w).toFixed(1)}L${(b.x - ux * s + uy * w).toFixed(1)} ${(b.y - uy * s - ux * w).toFixed(1)}Z"/>`;
}

function seq(src, warn) {
  const { meta, lines } = common(src);
  const actors = new Map(), steps = [];
  for (const l of lines) {
    let m;
    if ((m = l.match(new RegExp(`^actor\\s+([\\w-]+)\\s+${Q}(?:\\s+(\\w+))?$`)))) actors.set(m[1], { i: actors.size, nom: unq(m[2]), lab: wrap(unq(m[2]), 120, 13.5, 600), role: role(m[3], l) });
    else if ((m = l.match(new RegExp(`^([\\w-]+)\\s+(-->|->)\\s+([\\w-]+)\\s+${Q}$`)))) steps.push({ a: m[1], b: m[3], dash: m[2] === '-->', t: unq(m[4]) });
    else if ((m = l.match(new RegExp(`^note\\s+([\\w-]+)(?:\\s*,\\s*([\\w-]+))?\\s+${Q}(?:\\s+(\\w+))?$`)))) steps.push({ note: true, a: m[1], b: m[2] || m[1], t: unq(m[3]), role: role(m[4], l) });
    else fail('ligne non reconnue dans un schéma seq', l);
  }
  for (const s of steps) for (const x of [s.a, s.b]) if (!actors.has(x)) fail(`acteur inconnu "${x}"`);
  const n = actors.size; if (n < 2) fail('un schéma seq a au moins 2 acteurs');
  const A = [...actors.values()];
  const gap = n <= 3 ? 230 : n === 4 ? 185 : 160, W = gap * n, X = (k) => gap * (actors.get(k).i + 0.5);
  if (n > 5) warn?.(`schéma "${meta.title}" : ${n} acteurs, max conseillé 5`);
  const hh = Math.max(...A.map((a) => a.lab.length)) * 17 + 18;
  let y = hh + 20, body = '';
  for (const s of steps) {
    const xa = X(s.a), xb = X(s.b);
    if (s.note) {
      const x1 = Math.min(xa, xb), x2 = Math.max(xa, xb), w = Math.max(gap * 0.92, x2 - x1 + gap * 0.7), cx = (x1 + x2) / 2;
      const t = wrap(s.t, w - 20, LFS, 400), h = t.length * LLH + 12;
      body += `<rect class="n r-${s.role === 'plain' ? 'data' : s.role}" x="${(cx - w / 2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="5"/>` + textBlock(t, cx, y + h / 2, LFS, LLH, 'ns'); y += h + 14;
    } else if (s.a === s.b) {
      const right = actors.get(s.a).i < n - 1 || n === 1; const dx = right ? 34 : -34; const t = wrap(s.t, gap - 60, LFS, 400);
      const h = Math.max(26, t.length * LLH + 6);
      body += `<path class="e" d="M${xa} ${y}h${dx}v${h}h${-dx}"/>` + head({ x: xa + dx, y: y + h }, { x: xa, y: y + h });
      const y0 = y + h / 2 - ((t.length - 1) * LLH) / 2;
      body += `<text class="lt" text-anchor="${right ? 'start' : 'end'}" font-size="${LFS}">` + t.map((q, i) => `<tspan x="${xa + dx + (right ? 7 : -7)}" y="${(y0 + i * LLH + 4).toFixed(1)}">${esc(q)}</tspan>`).join('') + '</text>'; y += h + 16;
    } else {
      const w = Math.abs(xb - xa) - 26, t = wrap(s.t, w, LFS, 400), h = t.length * LLH;
      body += textBlock(t, (xa + xb) / 2, y + h / 2, LFS, LLH, 'lt'); y += h + 6;
      const e = xb > xa ? xb - 1 : xb + 1;
      body += `<path class="e${s.dash ? ' dash' : ''}" d="M${xa} ${y}H${e}"/>` + head({ x: xa, y }, { x: e, y }); y += 18;
    }
  }
  const H = y + 6; let top = '', life = '';
  for (const a of A) {
    const cx = gap * (a.i + 0.5), w = Math.max(...a.lab.map((t) => textWidth(t, 13.5, 600))) + 26;
    life += `<path class="life" d="M${cx} ${hh}V${H}"/>`;
    top += `<rect class="n r-${a.role}" x="${(cx - w / 2).toFixed(1)}" y="2" width="${w.toFixed(1)}" height="${hh - 4}" rx="7"/>` + textBlock(a.lab, cx, hh / 2, 13.5, 17, 'nt');
  }
  const svg = `<svg class="pc" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="min-width:${Math.round(W * 0.82)}px" role="img" aria-label="${esc(meta.title)}">${life}${body}${top}</svg>`;
  return { html: figure(meta, svg + seqTel(meta.title, A, steps, (k) => actors.get(k).i), 'seq'), width: W, height: H, tel: LT };
}
/* Écran étroit : le texte d'un message passe au-dessus de sa flèche et peut déborder sur les voisines, jamais du cadre. */
const LT = 318;
function seqTel(title, A, steps, idx) {
  const n = A.length, gap = LT / n, X = (i) => gap * (i + 0.5), HS = SFS, HL = SLH, deux = n > 3;
  const pose = (cx, w) => Math.min(LT - w / 2 - 1, Math.max(w / 2 + 1, cx)), large = (t, s, p) => Math.max(...t.map((q) => textWidth(q, s, p)));
  const labs = A.map((a) => wrap(a.nom, deux ? gap * 1.9 - 26 : gap - 18, HS, 600)), hs = labs.map((t) => t.length * HL + 13);
  const rang = (i) => (deux ? i % 2 : 0), h0 = Math.max(...hs.filter((_, i) => !rang(i))), h1 = Math.max(0, ...hs.filter((_, i) => rang(i))), bas = 2 + h0 + (deux ? h1 + 7 : 0);
  let y = bas + 14, body = '', top = '', life = '';
  const texte = (t, cx) => { const w = large(t, LFS, 400) + 10, h = t.length * LLH + 2, c = pose(cx, w); body += `<rect class="lb" x="${(c - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h}"/>` + textBlock(t, c, y + h / 2, LFS, LLH, 'lt'); y += h + 6; };
  for (const s of steps) {
    const a = idx(s.a), b = idx(s.b), xa = X(a), xb = X(b);
    if (s.note) {
      const l = Math.min(LT - 2, Math.max(176, Math.abs(xb - xa) + gap * 0.7)), t = wrap(s.t, l - 18, LFS, 400), w = Math.min(l, large(t, LFS, 400) + 20), h = t.length * LLH + 12, c = pose((xa + xb) / 2, w);
      body += `<rect class="n r-${s.role === 'plain' ? 'data' : s.role}" x="${(c - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="5"/>` + textBlock(t, c, y + h / 2, LFS, LLH, 'ns'); y += h + 14;
    } else if (a === b) {
      texte(wrap(s.t, 190, LFS, 400), xa); const dx = a < n - 1 ? 18 : -18;
      body += `<path class="e" d="M${xa.toFixed(1)} ${y.toFixed(1)}h${dx}v16h${-dx}"/>` + head({ x: xa + dx, y: y + 16 }, { x: xa, y: y + 16 }); y += 30;
    } else {
      texte(wrap(s.t, Math.max(196, Math.abs(xb - xa) - 8), LFS, 400), (xa + xb) / 2); const e = xb > xa ? xb - 1 : xb + 1;
      body += `<path class="e${s.dash ? ' dash' : ''}" d="M${xa.toFixed(1)} ${y.toFixed(1)}H${e.toFixed(1)}"/>` + head({ x: xa, y }, { x: e, y }); y += 15;
    }
  }
  const H = Math.ceil(y + 4);
  A.forEach((a, i) => {
    const t = labs[i], w = large(t, HS, 600) + (deux ? 16 : 14), cx = X(i), c = pose(cx, w), y0 = rang(i) ? 2 + h0 + 7 : 2, h = rang(i) ? h1 : h0;
    life += `<path class="life" d="M${cx.toFixed(1)} ${y0 + h}V${H}"/>`;
    top += `<rect class="n r-${a.role}" x="${(c - w / 2).toFixed(1)}" y="${y0}" width="${w.toFixed(1)}" height="${h}" rx="7"/>` + textBlock(t, c, y0 + h / 2, HS, HL, 'nt');
  });
  return `<svg class="tel" viewBox="0 0 ${LT} ${H}" width="${LT}" height="${H}" role="img" aria-label="${esc(title)}">${life}${body}${top}</svg>`;
}

function stackBar(src) {
  const { meta, lines } = common(src);
  const rows = [];
  for (const l of lines) {
    let m;
    if ((m = l.match(new RegExp(`^row\\s+${Q}$`)))) rows.push({ label: unq(m[1]), items: [] });
    else if ((m = l.match(new RegExp(`^seg\\s+${Q}\\s+(\\d+(?:\\.\\d+)?)(?:\\s+(\\w+))?(?:\\s+${Q})?$`)))) {
      if (!rows.length) rows.push({ label: '', items: [] });
      rows.at(-1).items.push({ t: unq(m[1]), w: +m[2], role: role(m[3], l), sub: unq(m[4]) });
    } else if ((m = l.match(new RegExp(`^mark\\s+${Q}$`)))) { if (!rows.at(-1)?.items.length) fail('"mark" doit suivre un "seg"', l); rows.at(-1).items.push({ mark: unq(m[1]) });
    } else fail('ligne non reconnue dans un schéma stack', l);
  }
  if (!rows.length) fail('schéma stack vide');
  // Sur téléphone, la barre garde les proportions exactes et le texte passe dans une légende.
  const legende = (r) => { const L = r.items.filter((s) => s.mark || s.t.trim() || s.sub); return L.length ? `<ul class="st-t">${L.map((s) => (s.mark ? `<li class="rep"><i></i><span>${html(s.mark)}</span></li>` : `<li class="r-${s.role}"><i></i><span><b>${html(s.t)}</b>${s.sub ? ` ${html(s.sub)}` : ''}</span></li>`)).join('')}</ul>` : ''; };
  // Un mot plus large que son segment serait coupé : la barre passe alors en légende, sur grand écran aussi.
  const etroit = (r) => { const S = r.items.filter((x) => !x.mark), tot = S.reduce((a, x) => a + x.w, 0), larg = 640 - 4 * r.items.length; return S.some((x) => Math.max(0, ...x.t.split(/[ \n]+/).map((m) => textWidth(m, 14.2, 600)), ...x.sub.split(/[ \n]+/).map((m) => textWidth(m, 13.6, 400))) + 12 > (x.w / tot) * larg && x.t + x.sub); };
  const E = rows.map(etroit), presque = E.filter(Boolean).length * 2 > E.length;
  const corps = rows.map((r, i) => `<div class="st-row${E[i] || presque ? ' lg' : ''}">${r.label ? `<div class="st-l">${html(r.label)}</div>` : ''}<div class="st-b">${r.items.map((s) => s.mark
    ? `<div class="st-m"><span>${html(s.mark)}</span></div>`
    : `<div class="st-s r-${s.role}" style="flex:${s.w} 1 0"><b>${html(s.t)}</b>${s.sub ? `<small>${html(s.sub)}</small>` : ''}</div>`).join('')}</div>${legende(r)}</div>`).join('');
  return { html: figure(meta, `<div class="st">${corps}</div>`, 'stack'), width: 0, height: 0 };
}

function matrix(src) {
  const { meta, lines } = common(src); const c = {}, ax = {};
  for (const l of lines) {
    let m;
    if ((m = l.match(new RegExp(`^(tl|tr|bl|br)\\s+${Q}\\s+${Q}(?:\\s+(\\w+))?$`)))) c[m[1]] = { t: unq(m[2]), d: unq(m[3]), role: role(m[4], l) };
    else if ((m = l.match(new RegExp(`^(x|y)\\s+${Q}\\s+${Q}\\s+${Q}$`)))) ax[m[1]] = [unq(m[2]), unq(m[3]), unq(m[4])];
    else fail('ligne non reconnue dans un schéma matrix', l);
  }
  for (const k of ['tl', 'tr', 'bl', 'br']) if (!c[k]) fail(`case "${k}" manquante`);
  if (!ax.x || !ax.y) fail('axes "x" et "y" obligatoires : x "Nom" "bas" "haut"');
  const cell = (k) => `<div class="mx-c r-${c[k].role}"><b>${html(c[k].t)}</b><span>${html(c[k].d)}</span></div>`;
  // Largeur de l'axe vertical : autant de lignes qu'il en faut pour la hauteur des cases, sur téléphone puis sur grand écran.
  const lignes = (larg, fs, haut) => {
    const h = (k) => 18 + wrap(c[k].t, larg, fs * 1.05, 600).length * fs * 1.3 + wrap(c[k].d, larg, fs, 400).length * fs * 1.38;
    const H = Math.max(haut, h('tl'), h('tr')) + Math.max(haut, h('bl'), h('br')) + 8, tot = ax.y.reduce((n, t, i) => n + textWidth(t, fs * 0.98, i ? 400 : 600), 0) + 18;
    return Math.min(3, Math.ceil(tot / (H * 0.86)));
  };
  const corps = `<div class="mx" style="--yt:${lignes(124, 12.4, 0)};--yp:${lignes(270, 15, 108)}"><div class="mx-y"><span>${html(ax.y[2])}</span><b>${html(ax.y[0])}</b><span>${html(ax.y[1])}</span></div><div class="mx-g">${cell('tl')}${cell('tr')}${cell('bl')}${cell('br')}</div><div class="mx-x"><span>${html(ax.x[1])}</span><b>${html(ax.x[0])}</b><span>${html(ax.x[2])}</span></div></div>`;
  return { html: figure(meta, corps, 'matrix'), width: 0, height: 0 };
}

export const KINDS = { flow, seq, stack: stackBar, matrix };
export async function renderDiagram(kind, src, warn) { return KINDS[kind](src, warn); }
