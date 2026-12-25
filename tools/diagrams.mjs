// Rend les blocs ```flow, ```seq, ```stack et ```matrix en SVG ou HTML, thémés par variables CSS.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as fontkit from 'fontkit';
const require = createRequire(import.meta.url);
const ELK = require('elkjs/lib/elk.bundled.js');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const elk = new ELK();

const fonts = {};
function font(weight) {
  return (fonts[weight] ??= fontkit.openSync(
    path.join(root, `node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-${weight}-normal.woff2`)));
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
  for (const para of text.split('\\n')) {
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
const unq = (s) => (s ?? '').replace(/\\"/g, '"');
class DiagramError extends Error {}
const fail = (m, l) => { throw new DiagramError(l ? `${m} — ligne : ${l}` : m); };

function common(src) {
  const meta = {}; const lines = [];
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('#') || l.startsWith('%%')) continue;
    const m = l.match(/^(title|dir|caption):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].replace(/^"|"$/g, ''); else lines.push(l);
  }
  if (!meta.title) fail('Un schéma doit avoir une ligne "title:"');
  return { meta, lines };
}
const role = (r, l) => { if (r && !ROLES.includes(r)) fail(`rôle inconnu "${r}" (rôles : ${ROLES.join(', ')})`, l); return r || 'plain'; };

function figure(meta, inner, kind) {
  return `<figure class="dg dg-${kind}"><div class="dg-scroll" tabindex="0" role="group" aria-label="${esc(meta.title)}">${inner}</div><figcaption><b>${esc(meta.title)}</b>${meta.caption ? ` ${esc(meta.caption)}` : ''}</figcaption></figure>`;
}

const FS = 14, LH = 18, LFS = 12.5, LLH = 16;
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
      const head = wrap(first, 176, FS, 600), sub = rest.length ? wrap(rest.join('\\n'), 190, 12.5, 400) : [];
      const w = Math.max(64, ...head.map((t) => textWidth(t, FS, 600)), ...sub.map((t) => textWidth(t, 12.5, 400))) + 28;
      const h = head.length * LH + (sub.length ? sub.length * 15.5 + 3 : 0) + 20;
      const n = { id: m[1], width: Math.ceil(w), height: Math.ceil(h), head, sub, role: role(m[3], l) };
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
  const toElk = (n) => n.group
    ? { id: n.id, children: n.children.map(toElk), layoutOptions: { 'elk.padding': '[top=34,left=16,bottom=16,right=16]', 'elk.nodeSize.constraints': 'MINIMUM_SIZE', 'elk.nodeSize.minimum': `(${Math.ceil(textWidth(n.label, 13, 600) + 32)},40)` } }
    : { id: n.id, width: n.width, height: n.height };
  const g = await elk.layout({
    id: 'root',
    layoutOptions: {
      'elk.algorithm': 'layered', 'elk.direction': dir === 'LR' ? 'RIGHT' : 'DOWN', 'elk.edgeRouting': 'ORTHOGONAL',
      'elk.hierarchyHandling': 'INCLUDE_CHILDREN', 'elk.layered.spacing.nodeNodeBetweenLayers': edges.some((e) => e.label) ? '24' : '38', 'elk.spacing.nodeNode': '26',
      'elk.spacing.edgeNode': '18', 'elk.spacing.edgeEdge': '14', 'elk.layered.spacing.edgeNodeBetweenLayers': '18', 'elk.spacing.edgeLabel': '4',
      'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX', 'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
      'elk.padding': '[top=6,left=6,bottom=6,right=6]', 'org.eclipse.elk.json.edgeCoords': 'ROOT', 'org.eclipse.elk.json.shapeCoords': 'ROOT',
    },
    children: stack[0].children.map(toElk),
    edges: edges.map((e, i) => {
      // Une étiquette occupe une couche : on en donne une invisible aux flèches voisines pour garder les rangées alignées.
      const sib = !e.label && edges.some((o) => o.label && (o.from === e.from || o.to === e.to));
      if (sib) return { id: `e${i}`, sources: [e.from], targets: [e.to], labels: [{ text: '.', width: 2, height: LLH + 4, layoutOptions: { 'elk.edgeLabels.inline': 'true', 'elk.edgeLabels.placement': 'CENTER' } }] };
      const lab = e.label ? wrap(e.label, 150, LFS, 400) : null; e.lab = lab;
      return { id: `e${i}`, sources: [e.from], targets: [e.to],
        labels: lab ? [{ text: e.label, width: Math.ceil(Math.max(...lab.map((t) => textWidth(t, LFS, 400))) + 10), height: lab.length * LLH + 4, layoutOptions: { 'elk.edgeLabels.inline': 'true', 'elk.edgeLabels.placement': 'CENTER' } }] : [] };
    }),
  });
  const W = Math.ceil(g.width), H = Math.ceil(g.height);
  if (W > 900) warn?.(`schéma "${meta.title}" large de ${W}px (max conseillé 760) : passe en dir: TB ou réduis le nombre de nœuds par rangée`);
  let boxes = '', groups = '', paths = '', labels = '';
  const walk = (n) => {
    const d = nodes.get(n.id);
    if (d?.group) {
      groups += `<rect class="g r-${d.role}" x="${n.x.toFixed(1)}" y="${n.y.toFixed(1)}" width="${n.width.toFixed(1)}" height="${n.height.toFixed(1)}" rx="12"/><text class="gl" x="${(n.x + 14).toFixed(1)}" y="${(n.y + 21).toFixed(1)}" font-size="13">${esc(d.label)}</text>`;
    } else if (d) {
      boxes += `<rect class="n r-${d.role}" x="${n.x.toFixed(1)}" y="${n.y.toFixed(1)}" width="${n.width}" height="${n.height}" rx="${d.role === 'human' ? n.height / 2 > 24 ? 24 : n.height / 2 : 7}"/>`;
      const cx = n.x + n.width / 2; const hh = d.head.length * LH; const sh = d.sub.length ? d.sub.length * 15.5 + 3 : 0;
      const top = n.y + (n.height - hh - sh) / 2;
      boxes += textBlock(d.head, cx, top + hh / 2, FS, LH, 'nt');
      if (sh) boxes += textBlock(d.sub, cx, top + hh + 3 + (sh - 3) / 2, 12.5, 15.5, 'ns');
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
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="min-width:${Math.round(Math.min(W, Math.max(W * 0.82, 300)))}px" role="img" aria-label="${esc(meta.title)}">${groups}${paths}${boxes}${labels}</svg>`;
  return { html: figure(meta, svg, 'flow'), width: W, height: H };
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
    if ((m = l.match(new RegExp(`^actor\\s+([\\w-]+)\\s+${Q}(?:\\s+(\\w+))?$`)))) actors.set(m[1], { i: actors.size, lab: wrap(unq(m[2]), 120, 13.5, 600), role: role(m[3], l) });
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
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="min-width:${Math.round(W * 0.82)}px" role="img" aria-label="${esc(meta.title)}">${life}${body}${top}</svg>`;
  return { html: figure(meta, svg, 'seq'), width: W, height: H };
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
  const total = (r) => r.items.reduce((a, x) => a + (x.w || 0), 0);
  const html = rows.map((r) => `<div class="st-row">${r.label ? `<div class="st-l">${esc(r.label)}</div>` : ''}<div class="st-b">${r.items.map((s) => s.mark
    ? `<div class="st-m"><span>${esc(s.mark)}</span></div>`
    : `<div class="st-s r-${s.role}" style="flex:${s.w} 1 0;--h:${Math.round((s.w / total(r)) * 200)}px"><b>${esc(s.t)}</b>${s.sub ? `<small>${esc(s.sub)}</small>` : ''}</div>`).join('')}</div></div>`).join('');
  return { html: figure(meta, `<div class="st">${html}</div>`, 'stack'), width: 0, height: 0 };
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
  const cell = (k) => `<div class="mx-c r-${c[k].role}"><b>${esc(c[k].t)}</b><span>${esc(c[k].d)}</span></div>`;
  const html = `<div class="mx"><div class="mx-y"><span>${esc(ax.y[2])}</span><b>${esc(ax.y[0])}</b><span>${esc(ax.y[1])}</span></div><div class="mx-g">${cell('tl')}${cell('tr')}${cell('bl')}${cell('br')}</div><div class="mx-x"><span>${esc(ax.x[1])}</span><b>${esc(ax.x[0])}</b><span>${esc(ax.x[2])}</span></div></div>`;
  return { html: figure(meta, html, 'matrix'), width: 0, height: 0 };
}

export const KINDS = { flow, seq, stack: stackBar, matrix };
export async function renderDiagram(kind, src, warn) { return KINDS[kind](src, warn); }
