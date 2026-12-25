/* Son du cours. Aucun fichier audio, aucune bibliothèque : chaque son est calculé ici, puis joué par Web Audio.
   L'interface parle à ce module par un seul événement :
   document.dispatchEvent(new CustomEvent('cc:sfx', { detail: { name: 'answer-right', streak: 3 } }))
   Les événements : quiz-start, question, answer-right, answer-wrong, quiz-end, quiz-leave, exam-final, confetti, door, flip, window.
   Tout est accordé : l'interface joue en fa majeur, la musique des QCM en ré mineur, donc une bonne réponse résout la tension. */
(() => {
'use strict';
const SR = 44100, TAU = 2 * Math.PI;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const zero = (sec) => new Float32Array(Math.ceil(sec * SR));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- Outils de synthèse ---------- */

/* Courbe par points [temps, valeur], adoucie entre deux points. */
const curve = (pts) => (t) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) { const [a, x] = pts[i - 1], [b, y] = pts[i], u = (t - a) / (b - a); return x + (y - x) * u * u * (3 - 2 * u); }
  return pts[pts.length - 1][1];
};
/* Synthèse modale : une somme de résonances [rapport, amplitude, durée à -60 dB], comme une lame ou un verre qu'on frappe. */
const modal = (out, f, parts, gain = 1, t0 = 0) => {
  for (const [ratio, amp, t60] of parts) {
    const w = (TAU * f * ratio) / SR; if (w > 2.7) continue;
    const r = 10 ** (-3 / (t60 * SR)), c = 2 * r * Math.cos(w), r2 = r * r; let a = 0, b = r * Math.sin(w) * amp * gain;
    for (let i = Math.floor(t0 * SR); i < out.length; i++) { out[i] += a; const n = c * b - r2 * a; a = b; b = n; }
  }
  return out;
};
/* Filtre à variables d'état, stable quand la coupure bouge. */
const filter = () => {
  let z1 = 0, z2 = 0, f0 = -1, g = 0; const o = { lp: 0, bp: 0, hp: 0 };
  return (x, f, q) => {
    if (f !== f0) { g = Math.tan((Math.PI * clamp(f, 20, 19000)) / SR); f0 = f; }
    const k = 1 / q, v1 = (z1 + g * (x - z2)) / (1 + g * (g + k)), v2 = z2 + g * v1; z1 = 2 * v1 - z1; z2 = 2 * v2 - z2;
    o.lp = v2; o.bp = v1 * k; o.hp = x - k * v1 - v2; return o;
  };
};
/* Dent de scie sans repliement audible. */
const saw = (p = 0) => (f) => {
  const d = f / SR; p += d; if (p >= 1) p -= 1; let v = 2 * p - 1;
  if (p < d) { const t = p / d; v -= t + t - t * t - 1; } else if (p > 1 - d) { const t = (p - 1) / d; v -= t * t + t + t + 1; }
  return v;
};
/* Souffle filtré, ajouté à partir de t0. */
const noise = (out, { t0 = 0, dur, lo, hi, q = 0.7, gain = 1, env, seed = 1 }) => {
  const r = rng(seed), h = filter(), l = filter(), n = Math.min(out.length, Math.floor((t0 + dur) * SR)), s = Math.floor(t0 * SR);
  for (let i = s; i < n; i++) { const t = (i - s) / SR, u = t / dur; const x = l(h(2 * r() - 1, typeof lo === 'function' ? lo(t) : lo, q).hp, typeof hi === 'function' ? hi(t) : hi, q).lp; out[i] += x * gain * (env ? env(t) : (1 - u) ** 3); }
  return out;
};
/* Corde pincée (Karplus-Strong), accordée au centième d'échantillon. */
const pluck = (f, dur, { t60, soft, pos = 0.18, bright = 0.5, seed = 7 }) => {
  const out = zero(dur), P = SR / f, n = Math.floor(P), r = rng(seed), exc = new Float32Array(n + 1), l = filter();
  for (let i = 0; i <= n; i++) exc[i] = l(2 * r() - 1, soft, 0.6).lp;
  const mean = exc.reduce((a, b) => a + b, 0) / exc.length, g = 10 ** ((-3 * P) / (t60 * SR)), D = P - bright, k = Math.floor(D), fr = D - k, off = Math.max(1, Math.round(pos * P));
  const past = (i) => (i < 0 ? 0 : out[i]);
  for (let i = 0; i < out.length; i++) {
    const x = i <= n ? exc[i] - mean - (i >= off ? exc[i - off] - mean : 0) : 0, a = i - k;
    const y0 = past(a) * (1 - fr) + past(a - 1) * fr, y1 = past(a - 1) * (1 - fr) + past(a - 2) * fr;
    out[i] = x + g * ((1 - bright) * y0 + bright * y1);
  }
  return out;
};
/* Résonance de caisse : quelques bosses qui donnent du bois aux cordes. */
const body = (out, peaks) => {
  const fs = peaks.map(([f, q, g]) => [filter(), f, q, g]);
  for (let i = 0; i < out.length; i++) { const x = out[i]; let y = x; for (const [fl, f, q, g] of fs) y += fl(x, f, q).bp * g; out[i] = y; }
  return out;
};
/* Voix, cuivre, sifflet : une source dont tous les réglages suivent une courbe, relue toutes les 32 échantillons. */
const drive = (dur, at, tone) => {
  const out = zero(dur); let c = at(0);
  for (let i = 0; i < out.length; i++) { if (i % 32 === 0) c = at(i / SR); out[i] = tone(c, i / SR); }
  return out;
};
/* Niveau de crête fixé, début et fin sans clic. */
const finish = (out, peak = 0.9, warm = 0) => {
  let m = 0;
  if (warm) for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * warm);
  for (const x of out) m = Math.max(m, Math.abs(x));
  const g = m ? peak / m : 0, tail = Math.min(out.length, Math.floor(0.012 * SR));
  for (let i = 0; i < out.length; i++) out[i] *= g * Math.min(1, i / 20, (out.length - 1 - i) / tail);
  return out;
};

/* ---------- Instruments ---------- */
const LAME = [[1, 1, 1.1], [2.01, 0.12, 0.45], [5.42, 0.2, 0.16], [8.6, 0.05, 0.07]];
const VERRE = [[1, 1, 1.5], [1.0035, 0.5, 1.3], [2.76, 0.28, 0.7], [5.4, 0.1, 0.3], [8.93, 0.04, 0.15]];
const wah = (dur, f, cut, amp, q = 2.6) => { const s = saw(), l = filter(), m = filter(); return drive(dur, (t) => ({ f: f(t), c: cut(t), a: amp(t) }), (c) => { const x = l(s(c.f), c.c, q).lp; return m(x, 260, 0.7).hp * c.a; }); };
/* Petite créature : trois résonances de bouche posées sur une source de voix. */
const mouth = (dur, f, amp, F1, F2, air = 0.05, seed = 3) => {
  const s = saw(), a = filter(), b = filter(), c3 = filter(), sm = filter(), r = rng(seed);
  return drive(dur, (t) => ({ f: f(t), a: amp(t), p: F1(t), q: F2(t) }), (c) => { const x = sm(s(c.f), 2400, 0.7).lp + (2 * r() - 1) * air; return (a(x, c.p, 5).bp + b(x, c.q, 7).bp * 0.7 + c3(x, 3300, 6).bp * 0.16) * c.a; });
};
const I = {
  /* Doigt sur du bois tendre. */
  tap: (m) => { const o = zero(0.26); modal(o, hz(m), [[1, 1, 0.17], [2.71, 0.26, 0.06], [5.2, 0.08, 0.03]]); noise(o, { dur: 0.007, lo: 300, hi: 2200, gain: 0.5, seed: m }); return finish(o, 0.9, 1.2); },
  kalimba: (m) => { const o = zero(1.25); modal(o, hz(m), LAME); modal(o, 190, [[1, 0.25, 0.09]]); noise(o, { dur: 0.012, lo: 1400, hi: 4200, gain: 0.32, seed: m }); return finish(o, 0.9, 1.5); },
  verre: (m) => finish(modal(zero(1.7), hz(m), VERRE), 0.9),
  marimba: (m) => { const o = zero(0.55); modal(o, hz(m), [[1, 1, 0.42], [3.93, 0.28, 0.1], [9.6, 0.07, 0.04]]); noise(o, { dur: 0.008, lo: 400, hi: 2600, gain: 0.3, seed: m }); return finish(o, 0.9, 1.3); },
  /* Vibraphone de film noir : le trémolo tourne à 5,2 Hz. */
  vibra: (m) => { const o = modal(zero(1.8), hz(m), [[1, 1, 1.6], [4, 0.16, 0.5], [10.1, 0.03, 0.1]]); for (let i = 0; i < o.length; i++) o[i] *= 0.78 + 0.22 * Math.cos((TAU * 5.2 * i) / SR); return finish(o, 0.9); },
  pizz: (m) => finish(body(pluck(hz(m), 0.6, { t60: 0.38, soft: 3200, bright: 0.45, seed: m }), [[290, 3, 0.9], [480, 4, 0.7], [1250, 3, 0.3]]), 0.9),
  basse: (m) => { const o = pluck(hz(m), 1.1, { t60: 1.2, soft: 1500, bright: 0.5, pos: 0.23, seed: m }); modal(o, hz(m), [[1, 0.5, 0.7]]); noise(o, { dur: 0.012, lo: 500, hi: 1800, gain: 0.18, seed: m }); return finish(body(o, [[105, 2, 0.8], [210, 3, 0.8], [620, 3, 0.45]]), 0.9, 1.1); },
  /* Horloge : deux coups différents, « tic » et « tac ». */
  tic: () => { const o = zero(0.12); modal(o, 2350, [[1, 0.7, 0.03], [1.62, 0.5, 0.022], [2.9, 0.25, 0.012]]); modal(o, 640, [[1, 0.9, 0.045]]); return finish(o, 0.9); },
  tac: () => { const o = zero(0.12); modal(o, 1780, [[1, 0.7, 0.034], [1.71, 0.4, 0.02], [3.1, 0.2, 0.012]]); modal(o, 470, [[1, 1, 0.055]]); return finish(o, 0.9); },
  shaker: (n) => finish(noise(zero(0.09), { dur: 0.085, lo: 4800, hi: 9500, seed: 40 + n, env: curve([[0, 0], [0.018, 1], [0.04, 0.3], [0.085, 0]]) }), 0.9),
  coeur: () => { let p = 0; const o = drive(0.34, (t) => ({ f: 46 + 62 * Math.exp(-t * 32), a: Math.min(1, t * 300) * Math.exp(-t * 13) }), (c) => { p += (TAU * c.f) / SR; return Math.sin(p) * c.a; }); return finish(o, 0.9, 2.2); },
  /* Cordes en trémolo, quatre pupitres un peu désaccordés. */
  cordes: (m) => { const v = [-0.09, -0.02, 0.07].map((d, i) => ({ s: saw(i * 0.23), f: hz(m + d), w: 6.1 + i * 0.41, i, g: 0 })), l = filter(), a = curve([[0, 0], [1.1, 1], [2.1, 0.9], [2.9, 0]]);
    return finish(body(drive(2.9, (t) => { for (const x of v) x.g = 0.55 + 0.45 * Math.sin(TAU * x.w * t + x.i); const e = a(t); return { e, c: 900 + 900 * e }; }, (c) => { let x = 0; for (const o of v) x += o.s(o.f) * o.g; return l(x, c.c, 0.7).lp * c.e; }), [[460, 3, 0.5], [2600, 2, 0.25]]), 0.9); },
  /* Accord de cuivres doux, pour les victoires. */
  cuivre: (m) => { const v = [saw(0), saw(0.4)], l = filter(), a = curve([[0, 0], [0.09, 1], [0.5, 0.75], [1.5, 0]]); return finish(drive(1.5, (t) => ({ a: a(t), c: 320 + 1500 * a(t) }), (c) => l(v[0](hz(m - 0.04)) + v[1](hz(m + 0.05)), c.c, 0.8).lp * c.a), 0.9); },
  bouchon: () => { let p = 0; const o = drive(0.16, (t) => ({ f: 260 + 900 * (1 - Math.exp(-t * 42)), a: Math.min(1, t * 900) * Math.exp(-t * 34) }), (c) => { p += (TAU * c.f) / SR; return Math.sin(p) * c.a; }); noise(o, { dur: 0.03, lo: 700, hi: 5200, gain: 0.5, seed: 9 }); return finish(o, 0.9, 1.3); },
  papier: (n) => { const o = zero(0.2); noise(o, { dur: 0.07, lo: 900, hi: curve([[0, 2400], [0.07, 6800]]), seed: 60 + n, env: curve([[0, 0], [0.05, 1], [0.07, 0]]) }); noise(o, { t0: 0.075, dur: 0.05, lo: 500, hi: 3600, gain: 1.3, seed: 70 + n }); modal(o, 210, [[1, 0.35, 0.05]], 1, 0.075); return finish(o, 0.9); },
  /* Pluie de confettis : beaucoup de petits froissements de plus en plus rares. */
  froufrou: () => { const o = zero(1.5), r = rng(5); for (let i = 0; i < 46; i++) { const t = 1.35 * r() ** 1.7; noise(o, { t0: t, dur: 0.02 + 0.03 * r(), lo: 1800 + 2500 * r(), hi: 7000, gain: (1 - t / 1.5) * (0.3 + 0.7 * r()), seed: 100 + i }); } return finish(o, 0.9); },
  souffle: () => finish(noise(zero(0.55), { dur: 0.55, lo: 140, hi: curve([[0, 260], [0.3, 1500], [0.55, 500]]), seed: 21, env: curve([[0, 0], [0.22, 1], [0.55, 0]]) }), 0.9),
  loquet: () => { const o = zero(0.2); modal(o, 1320, [[1, 0.4, 0.04], [2.31, 0.3, 0.025]]); modal(o, 330, [[1, 1, 0.07]], 1, 0.03); modal(o, 1750, [[1, 0.35, 0.03]], 1, 0.045); return finish(o, 0.9); },

  /* Les moqueries. Une seule note de chaque, assemblées plus bas. */
  sourdine: (m) => wah(0.3, (t) => hz(m) * (1 + 0.012 * Math.sin(TAU * 6.5 * t)), curve([[0, 380], [0.07, 1500], [0.16, 900], [0.3, 380]]), curve([[0, 0], [0.025, 1], [0.17, 0.8], [0.28, 0]])),
  plainte: (m) => wah(1.15, (t) => hz(m - 1.6 * clamp((t - 0.35) / 0.8, 0, 1) ** 1.6) * (1 + 0.022 * clamp(t * 2, 0, 1) * Math.sin(TAU * 5.4 * t)), (t) => 520 + 850 * Math.max(0, Math.sin(TAU * 2.7 * t + 0.4)) * (1 - t / 1.4), curve([[0, 0], [0.04, 1], [0.8, 0.75], [1.12, 0]])),
  ohoh: () => mouth(0.8, curve([[0, 372], [0.16, 392], [0.23, 300], [0.34, 296], [0.7, 247]]), curve([[0, 0], [0.03, 1], [0.13, 0.9], [0.17, 0], [0.25, 0], [0.29, 1], [0.5, 0.8], [0.76, 0]]), curve([[0, 820], [0.2, 800], [0.26, 560], [0.7, 470]]), curve([[0, 1500], [0.2, 1400], [0.26, 1000], [0.7, 860]])),
  hihi: () => { const k = 6, w = 0.118, one = (t) => { const u = (t % w) / w; return t < k * w ? Math.sin(Math.PI * clamp(u / 0.72, 0, 1)) ** 0.7 * (1 - (0.55 * t) / (k * w)) : 0; }; return mouth(k * w + 0.05, (t) => 560 - 26 * Math.floor(t / w) + 70 * Math.sin(Math.PI * ((t % w) / w)), one, () => 430, () => 2350, 0.16); },
  degonfle: () => { let p = 0; const r = rng(8), b = filter(), f = curve([[0, 880], [0.1, 1080], [0.95, 210]]), a = curve([[0, 0], [0.05, 1], [0.75, 0.8], [0.95, 0]]); return drive(0.95, (t) => ({ f: f(t) * (1 + 0.035 * Math.sin(TAU * (7 + 9 * t) * t)), a: a(t) }), (c) => { p += (TAU * c.f) / SR; return (Math.sin(p) + 0.22 * Math.sin(2 * p) + 0.1 * Math.sin(3 * p) + b(2 * r() - 1, c.f * 2, 3).bp * 0.5) * c.a; }); },
  ressort: () => { const s = saw(), b = filter(); return drive(1.3, (t) => ({ f: 98 * (1 + 0.05 * Math.sin(TAU * 9 * t) * Math.exp(-t * 3)), c: 900 + 750 * Math.sin(TAU * (11 - 5 * t) * t) * Math.exp(-t * 2.2), a: Math.min(1, t * 400) * Math.exp(-t * 4.6) * clamp((1.3 - t) / 0.4, 0, 1) }), (c) => b(s(c.f), c.c, 6).bp * c.a); },
  basson: (m) => { const s = saw(), a = filter(), b = filter(), l = filter(), e = curve([[0, 0], [0.02, 1], [0.12, 0.7], [0.24, 0]]); return drive(0.24, (t) => ({ a: e(t) }), (c) => { const x = s(hz(m)); return (a(x, 470, 3).bp + b(x, 1180, 4).bp * 0.4 + l(x, 420, 0.7).lp * 0.45) * c.a; }); },
};
for (const k of ['sourdine', 'plainte', 'ohoh', 'hihi', 'degonfle', 'ressort', 'basson']) { const f = I[k]; I[k] = (m) => finish(f(m), 0.9, 0); }
const PITCHED = new Set(['tap', 'kalimba', 'verre', 'marimba', 'vibra', 'pizz', 'basse', 'cordes', 'cuivre', 'sourdine', 'plainte', 'basson']);

/* ---------- Table de mixage ---------- */
function mixer(ctx, dest = ctx.destination) {
  const cache = {}, live = new Set(); let key = 0;
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.knee.value = 12; comp.attack.value = 0.004; comp.release.value = 0.18;
  const out = gain(0.9, dest), sum = gain(1, comp); comp.connect(out);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000; lp.Q.value = 0.5; lp.connect(sum);
  const bus = { sfx: gain(1, sum), mus: gain(0, lp) };
  /* Une petite pièce en bois plutôt qu'une cathédrale : 0,9 s, de plus en plus sourde. */
  const conv = ctx.createConvolver(), ir = ctx.createBuffer(2, SR * 0.9, SR);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c), r = rng(90 + c), l = filter(); let f = 0, a = 0; for (let i = 0; i < d.length; i++) { const t = i / SR; if (i % 64 === 0) { f = 900 + 6200 * Math.exp(-t * 7); a = Math.exp(-t * 7.2) * 0.5; } d[i] = t < 0.011 ? 0 : l(2 * r() - 1, f, 0.7).lp * a; } for (const [ms, g] of [[13, 0.5], [21, 0.36], [34, 0.24]]) d[Math.floor(((ms + c * 2.3) * SR) / 1000)] += g * 0.4; }
  conv.normalize = true; conv.buffer = ir;
  const send = { sfx: gain(1, conv), mus: gain(1, conv) }; conv.connect(gain(0.9, sum)); const wetMus = send.mus; bus.mus.connect(wetMus); wetMus.gain.value = 0.16;
  const buffer = (name, arg) => { const id = name + ':' + arg; if (!cache[id]) { const d = I[name](arg), b = ctx.createBuffer(1, d.length, SR); b.copyToChannel(d, 0); cache[id] = b; } return cache[id]; };
  const play = (name, arg, t, vol = 0.5, { pan = 0, wet = 0.25, to = 'sfx', rate = 1 } = {}) => {
    const b = buffer(name, PITCHED.has(name) ? arg + key : arg || 0), s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner();
    s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; p.pan.value = pan; s.connect(g).connect(p).connect(bus[to]);
    if (to === 'sfx' && wet) { const w = ctx.createGain(); w.gain.value = wet; p.connect(w).connect(send.sfx); }
    const n = { s, t, end: t + b.duration / rate, to }; live.add(n); s.start(t);
    for (const x of live) if (x.end < t - 1) live.delete(x);
  };
  return { ctx, play, buffer, bus, lp, live, out, setKey: (k) => { key = k; }, get key() { return key; } };
}

/* ---------- Bruitages de l'interface ---------- */
const GAMME = [65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91, 93];
function effects(mx) {
  const { play } = mx, r = rng(Date.now() & 0xffff); let walk = 3, deck = [], last = '';
  const wob = () => 0.86 + 0.28 * r(), side = () => (r() - 0.5) * 0.5;
  /* Les clics se promènent dans la gamme : jamais deux fois la même note, jamais de fausse note. */
  const stroll = () => { const s = r() < 0.5 ? -1 : 1; walk = clamp(walk + s * (r() < 0.75 ? 1 : 2), 0, 6); return GAMME[walk]; };
  const jokes = {
    trompette: (t) => { [67, 66, 65].forEach((m, i) => play('sourdine', m - 5, t + i * 0.19, 0.34, { pan: 0.12, wet: 0.3 })); play('plainte', 59, t + 0.57, 0.36, { pan: 0.12, wet: 0.35 }); },
    ohoh: (t) => { play('ohoh', 0, t, 0.42, { pan: -0.1, wet: 0.2 }); play('marimba', 53, t + 0.86, 0.3); },
    rire: (t) => { play('basson', 50, t, 0.36); play('basson', 49, t + 0.15, 0.36); play('hihi', 0, t + 0.36, 0.36, { pan: 0.25, wet: 0.25 }); },
    ballon: (t) => { play('degonfle', 0, t, 0.26, { pan: -0.15, wet: 0.3 }); play('tac', 0, t + 0.98, 0.5); play('marimba', 41, t + 1, 0.5); },
    ressort: (t) => { play('pizz', 57, t, 0.4); play('pizz', 53, t + 0.12, 0.4); play('ressort', 0, t + 0.25, 0.5, { pan: 0.1, wet: 0.2 }); },
  };
  const joke = (t) => { if (!deck.length) { deck = Object.keys(jokes).sort(() => r() - 0.5); if (deck[0] === last) deck.push(deck.shift()); } last = deck.shift(); jokes[last](t); return last; };
  const run = (t, notes, gap, vol, inst = 'kalimba') => notes.forEach((m, i) => play(inst, m, t + i * gap, vol * (0.8 + (0.2 * i) / notes.length), { pan: -0.25 + (0.5 * i) / notes.length, wet: 0.35 }));
  return {
    jokes,
    tap: (t) => play('tap', stroll(), t, 0.3 * wob(), { pan: side(), wet: 0.12 }),
    nav: (t) => { play('tap', stroll() - 12, t, 0.4 * wob(), { wet: 0.15 }); play('papier', Math.floor(r() * 3), t + 0.015, 0.07, { wet: 0.1 }); },
    primary: (t) => { const m = GAMME[3 + Math.floor(r() * 3)]; play('tap', m - 12, t, 0.42); play('kalimba', m, t + 0.045, 0.24, { wet: 0.3 }); },
    /* Chaque réponse a sa note : A, B, C et D montent. */
    option: (t, d) => play('marimba', GAMME[clamp((d.index || 0) + 2, 0, 9)], t, 0.36 * wob(), { pan: -0.2 + 0.13 * (d.index || 0), wet: 0.18 }),
    open: (t) => { play('tap', 65, t, 0.3); play('tap', 72, t + 0.06, 0.26); },
    close: (t) => { play('tap', 72, t, 0.26); play('tap', 65, t + 0.06, 0.3); },
    door: (t) => { play('loquet', 0, t, 0.34); play('souffle', 0, t + 0.05, 0.3, { wet: 0.3 }); play('kalimba', 65, t + 0.17, 0.24, { pan: -0.15, wet: 0.45 }); play('kalimba', 72, t + 0.27, 0.27, { pan: 0.15, wet: 0.45 }); },
    flip: (t) => { play('papier', Math.floor(r() * 3), t, 0.3 * wob(), { pan: side() }); play('tap', stroll(), t + 0.075, 0.14); },
    window: (t) => { play('tac', 0, t, 0.16); play('verre', GAMME[5 + Math.floor(r() * 5)], t + 0.03, 0.17, { pan: side(), wet: 0.6 }); },
    'answer-right': (t, d) => {
      const n = Math.max(1, d.streak || 1), s = (n - 1) % 5, g = (i) => GAMME[clamp(s + i, 0, GAMME.length - 1)];
      run(t, [g(0), g(2), g(3), g(5)], 0.072, 0.42); play('verre', g(5) + 12, t + 0.23, 0.1, { pan: 0.3, wet: 0.7 }); play('basse', 41, t, 0.34);
      if (n >= 3) [65, 69, 72].forEach((m, i) => play('cuivre', m - 12, t + 0.2, 0.11, { pan: -0.3 + 0.3 * i, wet: 0.4 }));
      if (n % 5 === 0) for (let i = 0; i < 7; i++) play('verre', GAMME[5 + ((i * 3) % 8)] + 12, t + 0.34 + i * 0.055, 0.06, { pan: side() * 1.8, wet: 0.8 });
    },
    /* Une belle série qui casse a droit à la trompette ; sinon les moqueries tournent sans se répéter. */
    'answer-wrong': (t, d) => { if ((d.lost || 0) >= 3) { last = 'trompette'; jokes.trompette(t); } else joke(t); },
    confetti: (t, d) => { if (!d.pluie) { play('bouchon', 0, t, 0.26, { wet: 0.3 }); play('froufrou', 0, t + 0.04, 0.05); return; } play('bouchon', 0, t, 0.5, { wet: 0.35 }); play('froufrou', 0, t + 0.05, 0.13, { wet: 0.2 }); for (let i = 0; i < 16; i++) play('verre', GAMME[4 + Math.floor(r() * 9)] + (r() < 0.4 ? 12 : 0), t + 0.09 + 1.2 * (i / 16) ** 1.4, 0.1 * (1 - i / 22), { pan: (r() - 0.5) * 1.6, wet: 0.6 }); },
    'quiz-start': (t) => { [50, 53, 57, 61].forEach((m, i) => play('pizz', m, t + i * 0.12, 0.34 + 0.05 * i, { pan: -0.3 + 0.2 * i })); play('coeur', 0, t + 0.48, 0.5); },
    'quiz-end': (t, d) => {
      const s = d.score ?? 1;
      if (s >= 0.8) { run(t, [65, 69, 72, 77, 81, 84], 0.085, 0.4); play('basse', 41, t, 0.45); play('basse', 36, t + 0.34, 0.4); play('basse', 41, t + 0.68, 0.5); [[53, 57, 60, 65], [55, 58, 60, 64], [53, 60, 65, 69]].forEach((c, k) => c.forEach((m, i) => play('cuivre', m, t + 0.02 + k * 0.33, k === 2 ? 0.17 : 0.1, { pan: -0.4 + 0.27 * i, wet: 0.4 }))); run(t + 0.72, [77, 81, 84, 89], 0.05, 0.14, 'verre'); }
      else if (s >= 0.5) { run(t, [65, 69, 72], 0.13, 0.36); play('basse', 41, t, 0.4); play('basse', 36, t + 0.52, 0.4); [58, 60, 65].forEach((m, i) => play('cuivre', m, t + 0.5, 0.13, { pan: -0.3 + 0.3 * i, wet: 0.4 })); [57, 60, 65].forEach((m, i) => play('cuivre', m, t + 1.1, 0.13, { pan: -0.3 + 0.3 * i, wet: 0.4 })); play('basse', 41, t + 1.1, 0.4); play('kalimba', 77, t + 1.12, 0.26, { wet: 0.4 }); }
      else { [57, 55, 53].forEach((m, i) => play('basson', m - 5, t + i * 0.27, 0.42)); play('basson', 45, t + 0.9, 0.44); play('basse', 33, t + 0.9, 0.45); play('ressort', 0, t + 1.12, 0.3); play('hihi', 0, t + 1.75, 0.2, { pan: 0.4, wet: 0.4 }); }
    },
  };
}

/* ---------- Musique des QCM ---------- */
/* Ré mineur, contrebasse pincée, horloge et vibraphone : un casse, pas une alarme.
   Elle gagne une couche de tension tant que la question reste ouverte. b : basse, f : quinte jouable, n : accord. */
const ch = (b, f, ...n) => ({ b, f, n });
const PART = {
  A: [ch(38, 45, 62, 65, 69), ch(36, 45, 60, 65, 69), ch(34, 41, 62, 65, 70), ch(33, 40, 61, 64, 67), ch(38, 45, 62, 65, 69), ch(41, 48, 60, 65, 69), ch(43, 38, 62, 64, 70), ch(33, 40, 61, 64, 67)],
  B: [ch(43, 38, 62, 67, 70), ch(41, 45, 62, 65, 69), ch(39, 46, 63, 67, 70), ch(33, 40, 61, 64, 67), ch(34, 41, 62, 65, 70), ch(36, 43, 60, 64, 67), ch(37, 40, 61, 64, 69), ch(33, 40, 62, 64, 69)],
};
/* Mélodie : par mesure, [double croche, note]. */
const CHANT = {
  A: [[[0, 62], [3, 65], [6, 69], [10, 68], [12, 69]], [[8, 65], [11, 64], [14, 62]], [[0, 70], [3, 69], [6, 65], [10, 62]], [[0, 61], [6, 64], [10, 67]], [[0, 62], [3, 65], [6, 69], [10, 72]], [[0, 72], [6, 69], [10, 65]], [[0, 70], [3, 67], [6, 64], [10, 62]], [[0, 61], [4, 64], [8, 57]]],
  B: [[[0, 70], [8, 74]], [[0, 69], [10, 65]], [[0, 67], [6, 70], [12, 75]], [[0, 73], [8, 67]], [[0, 65], [3, 70], [6, 74]], [[0, 64], [3, 67], [6, 72]], [[0, 69], [6, 67], [10, 64]], [[0, 64], [4, 62], [8, 61]]],
};
const BASSE = [[[0, 'b'], [6, 'f'], [8, 'b'], [14, 'a']], [[0, 'b'], [3, 'b'], [8, 'f'], [11, 'f'], [14, 'a']], [[0, 'b'], [4, 'o'], [7, 'f'], [10, 'b'], [14, 'a']]];
const LAMES = ['0.2.1.20.2.1.2.1', '0..1..2...1..2.1', '0.1.2.1.0.1.2.1.'];
const VOL = 0.62;
function music(mx) {
  const { play, bus, lp, live } = mx, to = 'mus', r = rng(Date.now() >>> 3);
  let on = false, mode = 'module', state = 'off', next = 0, step = 0, bar = 0, t0 = 0, idx = 0, total = 10, lvl = 0, bpm = 96, line = 0, lam = 0, fadeAt = Infinity;
  const fade = (v, t, tc) => { bus.mus.gain.cancelScheduledValues(t); bus.mus.gain.setTargetAtTime(v, t, tc); };
  const tone = (f, t, tc) => { lp.frequency.cancelScheduledValues(t); lp.frequency.setTargetAtTime(f, t, tc); };
  const cut = (t) => { for (const n of live) if (n.to === to && n.t > t) { n.s.stop(); live.delete(n); } };
  /* 0 : horloge et basse. 1 : marimba. 2 : contretemps et vibraphone. 3 : cordes et battement de cœur. */
  const tension = (t) => { if (state === 'final') return 3; const s = t - t0; return clamp((s > 4) + (s > 12) + (s > 26) + (total > 3 && idx / total > 0.7 ? 1 : 0), 0, 3); };
  const section = () => 'AAB'[Math.floor(bar / 8 + idx) % 3];
  const human = () => 0.88 + 0.24 * r();
  function newBar(t) {
    lvl = tension(t); bpm = 94 + 3 * lvl + 6 * (total ? Math.min(1, idx / total) : 0); if (bar % 2 === 0) { line = Math.floor(r() * 3); lam = Math.floor(r() * 3); }
  }
  function notes(t) {
    const S = section(), i = bar % 8, c = PART[S][i], nx = PART[S][(i + 1) % 8], calm = state === 'reading';
    if (calm) { if (step === 0) { play('basse', c.b, t, 0.34, { to }); play('vibra', c.n[1], t, 0.12, { to, pan: 0.25 }); } if (step === 8) play('vibra', c.n[2], t, 0.09, { to, pan: -0.25 }); return; }
    if (step % 4 === 0) play(step % 8 ? 'tac' : 'tic', 0, t, (step % 8 ? 0.31 : step ? 0.21 : 0.25) + 0.02 * lvl, { to, pan: step % 8 ? 0.35 : -0.35 });
    if (lvl >= 3 && step % 4 === 2) play('tic', 0, t, 0.12, { to, pan: 0.1 });
    for (const [s, k] of BASSE[line]) if (s === step) { const m = k === 'b' ? c.b : k === 'f' ? c.f : k === 'o' ? c.b + 12 : nx.b + (nx.b > c.b ? -1 : 1); play('basse', m, t, (s ? 0.35 : 0.45) * human(), { to }); }
    if (lvl >= 1) {
      const k = LAMES[lam][step]; if (k !== '.') play('marimba', c.n[+k], t, 0.2 * human() * (step % 4 ? 0.8 : 1), { to, pan: -0.3 }); else if (lvl >= 3) play('marimba', c.n[0] - 12, t, 0.08, { to, pan: -0.3 });
      if (step % 2 === 0 || lvl >= 2) play('shaker', step % 3, t, (step % 4 === 2 ? 0.15 : 0.07) * human(), { to, pan: 0.45 });
    }
    if (lvl >= 2) {
      if (step === 4 || step === 12 || (step === 14 && bar % 4 === 3)) c.n.forEach((m, j) => play('pizz', m, t + j * 0.009, 0.26 * human(), { to, pan: 0.2 + 0.1 * j }));
      for (const [s, m] of CHANT[S][i]) if (s === step) play('vibra', m, t, 0.36 * human(), { to, pan: 0.12 });
    }
    if (lvl >= 3) {
      if (step === 0) play('cordes', c.n[2] + 12, t, 0.15, { to, pan: -0.2 }); if (step === 0 && bar % 2) play('cordes', c.n[0] + 12, t, 0.12, { to, pan: 0.3 });
      if (step === 0 || step === 3) play('coeur', 0, t, step ? 0.32 : 0.42, { to });
    }
  }
  const api = {
    get on() { return on; }, get level() { return lvl; }, get state() { return state; }, get mode() { return mode; }, set total(n) { total = n; },
    start(t, d = {}) { on = true; mode = d.mode || 'module'; total = d.total || 10; idx = 0; bar = 0; mx.setKey(0); api.question(t + (d.wait ?? 0.55), { index: 0 }); },
    question(t, d = {}) {
      if (!on) return; const again = d.index === idx && state === 'open'; idx = d.index ?? idx + 1; if (again || (mode === 'exam' && state !== 'off')) return;
      /* Toutes les trois questions, tout monte d'un demi-ton. */
      cut(t); mx.setKey(Math.min(3, Math.floor(idx / 3))); state = 'open'; t0 = t; next = t; step = 0; bar = 0; tone(9000, t, 0.05); fade(VOL, t, 0.06);
      /* Deux heures de boucle rendraient fou : à l'examen blanc, la musique s'efface au bout de 40 s et revient pour la fin. */
      fadeAt = mode === 'exam' ? t + 40 : Infinity;
    },
    final(t) { if (!on || state === 'final') return; state = 'final'; t0 = t; next = t; step = 0; fadeAt = Infinity; tone(9000, t, 0.05); fade(VOL * 0.8, t, 1.5); },
    answered(t, ok) {
      if (!on || mode === 'exam') return; cut(t);
      if (ok) { fade(VOL * 0.18, t, 0.05); tone(700, t, 0.08); fade(VOL * 0.5, t + 1.1, 0.5); next = Math.max(next, t + 1.1); }
      else { /* La bande déraille : tout ralentit et tombe. */
        for (const n of live) if (n.to === to && n.t <= t && n.end > t) { const p = n.s.playbackRate; p.setValueAtTime(1, t); p.linearRampToValueAtTime(0.3, t + 0.42); n.end += 1; }
        fade(0, t + 0.12, 0.12); tone(500, t, 0.15); fade(VOL * 0.42, t + 1.9, 0.6); next = t + 1.9; }
      state = 'reading'; step = 0; bar = Math.ceil(bar / 8) * 8; fadeAt = t + 30;
    },
    /* La question n'est plus à l'écran : silence, jusqu'à son retour. */
    rest(t) { if (!on || state === 'quiet') return; cut(t); fade(0, t, 0.5); state = 'quiet'; },
    stop(t, tc = 0.25) { if (!on) return; on = false; state = 'off'; cut(t); fade(0, t, tc); mx.setKey(0); },
    /* Écrit la partition jusqu'à l'instant donné. */
    pump(until) {
      if (!on) return;
      while (next < until && state !== 'quiet') {
        if (step === 0) newBar(next); if (next > fadeAt) { fade(0, next, 2.5); state = 'quiet'; return; }
        const q = 15 / (state === 'reading' ? 72 : bpm); notes(next); next += q * (step % 2 ? 0.92 : 1.08); step = (step + 1) % 16; if (!step) bar++;
      }
    },
  };
  return api;
}

const CORE = { SR, I, mixer, effects, music };
if (typeof document === 'undefined' || typeof window === 'undefined') { globalThis.CCSON = CORE; return; }
window.CCSON = CORE;

/* ---------- Branchement sur la page ---------- */
const KEY = 'certifclaude.son', ETATS = ['tout', 'effets', 'muet'];
let etat = 'tout'; try { etat = ETATS.includes(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : 'tout'; } catch { /* stockage bloqué */ }
let mx, fx, mu, timer = 0, lastTap = 0, touched = 0, quiz = null; // quiz : la série en cours
const AC = window.AudioContext || window.webkitAudioContext;
function boot() {
  if (mx || !AC) return !!mx;
  try { mx = mixer(new AC({ latencyHint: 'interactive' })); } catch { return false; }
  fx = effects(mx); mu = music(mx); warm(); return true;
}
/* Les sons se préparent un par un quand la page est au repos, pour ne jamais bloquer une animation. */
function warm() {
  const todo = []; for (const m of [50, 53, 57, 61]) todo.push(['pizz', m]); todo.push(['basse', 41], ['basse', 38], ['cuivre', 53], ['cuivre', 57], ['cuivre', 60]);
  for (const m of GAMME.slice(0, 7)) todo.push(['tap', m], ['tap', m - 12]); for (const m of GAMME.slice(2, 8)) todo.push(['marimba', m]); for (const m of GAMME) todo.push(['kalimba', m]);
  for (const n of ['papier', 'shaker']) todo.push([n, 0], [n, 1], [n, 2]); for (const n of ['tic', 'tac', 'coeur', 'loquet', 'souffle', 'bouchon', 'froufrou', 'ohoh', 'hihi', 'degonfle', 'ressort']) todo.push([n, 0]);
  for (const p of [...PART.A, ...PART.B]) { todo.push(['basse', p.b], ['basse', p.f]); for (const m of p.n) todo.push(['marimba', m], ['pizz', m], ['vibra', m]); }
  for (const m of GAMME.slice(5)) todo.push(['verre', m], ['verre', m + 12]); for (const m of [62, 61, 60]) todo.push(['sourdine', m]); todo.push(['plainte', 59], ['basson', 50], ['basson', 49]); for (const p of PART.A) todo.push(['cordes', p.n[2] + 12]);
  const idle = window.requestIdleCallback || ((f) => setTimeout(() => f({ timeRemaining: () => 6 }), 30));
  const go = (d) => { do { const x = todo.shift(); if (!x) return; mx.buffer(...x); } while (d.timeRemaining() > 10); idle(go); }; idle(go);
}
const now = () => mx.ctx.currentTime + 0.012;
/* Le navigateur n'autorise le son qu'après un geste : on ouvre l'audio au premier. */
function ready() { if (etat === 'muet' || !boot()) return false; if (mx.ctx.state !== 'running') mx.ctx.resume(); return true; }
for (const ev of ['pointerdown', 'keydown']) document.addEventListener(ev, () => { const first = !touched; touched = Date.now(); if (ready() && first && quiz && etat === 'tout' && !mu.on) { launch(quiz); if (fin) mu.final(now()); } }, { capture: true, passive: true });

/* La question en cours est-elle à l'écran ? Sinon la musique se tait : on ne lit pas un cours sous pression. */
const shown = () => { const q = document.querySelector('#jeu[open] .q') || document.querySelector('#deck .q,#t .q,#zone .q'); if (!q) return false; const b = q.getBoundingClientRect(); return b.height > 0 && b.bottom > 90 && b.top < innerHeight - 90; };
let gone = 0, seenAt = 0, index = 0;
function loop() {
  if (!mu.on) { clearInterval(timer); timer = 0; return; }
  const c = Date.now();
  if (c - seenAt > 400) {
    seenAt = c; gone = shown() ? 0 : gone || c;
    if (mu.mode !== 'exam') { if (gone && c - gone > 900) { mu.rest(now()); away = true; } else if (!gone && away) { away = false; if (document.querySelector('.opt:not(:disabled)')) mu.question(now(), { index }); } }
    if (c - touched > 240e3 && mu.mode !== 'exam') mu.rest(now());
  }
  mu.pump(mx.ctx.currentTime + 0.25);
}
let away = false;
const playMusic = () => { if (!timer) timer = setInterval(loop, 40); loop(); };
const launch = (d) => { away = false; gone = 0; mu.start(now(), d); playMusic(); };

let fin = false, serie = 0, conf = 0, lastRight = 0, lastRain = 0, asked = 0;
function sound(name, d = {}) {
  /* On suit le QCM même en muet, pour que la musique reparte au bon endroit. */
  if (name === 'quiz-start') { quiz = d; index = 0; } if (name === 'question') index = d.index ?? index + 1; if (name === 'quiz-end' || name === 'quiz-leave') quiz = null;
  fin = name === 'exam-final' || (fin && !name.startsWith('quiz')); const lost = serie; if (name === 'answer-right') serie = d.streak || serie + 1; if (name === 'answer-wrong') serie = 0;
  /* Avant le premier geste, le navigateur garderait les sons en réserve et les lâcherait d'un coup. */
  if (!touched || document.hidden || !ready()) return; const t = now(), tout = etat === 'tout', c = Date.now();
  if (name === 'quiz-start') {
    /* Un premier clic qui répond aussitôt n'a pas besoin de fanfare : on attend de voir si une réponse suit. */
    const id = ++asked; if (mu.on) { mu.total = d.total || 10; return; }
    return void setTimeout(() => { if (id !== asked || !quiz) return; fx['quiz-start'](now(), d); if (tout) launch(d); }, 0);
  }
  if (name === 'question') { if (tout && quiz) { if (!mu.on) launch({ ...quiz, wait: 0 }); mu.question(t, d); } return; }
  if (name === 'exam-final') { if (tout) { if (!mu.on) launch({ mode: 'exam', wait: 0 }); mu.final(t); } return; }
  if (name === 'answer-right' || name === 'answer-wrong') { asked++; const ok = name === 'answer-right'; if (ok) lastRight = c; mu.answered(t + 0.05, ok); return fx[name](t + 0.06, { ...d, lost }); }
  if (name === 'quiz-end') mu.stop(t, 0.08); if (name === 'quiz-leave') return mu.stop(t, 0.4);
  /* La fenêtre s'allume et les confettis partent après l'arpège, pas dessus. */
  if (name === 'window') return fx.window(t + (c - lastRight < 300 ? 0.62 : 0));
  if (name === 'confetti') {
    if (conf++) return; return void setTimeout(() => { const right = Date.now() - lastRight < 300, pluie = conf > 1 || (!right && Date.now() - lastRain > 8000); conf = 0; if (pluie) lastRain = Date.now(); fx.confetti(now() + (right ? 0.36 : 0), { pluie }); }, 0);
  }
  if (Object.hasOwn(fx, name) && typeof fx[name] === 'function') fx[name](t, d);
}
const FORTS = new Set(['door', 'flip', 'quiz-start', 'quiz-end']); let forts = 0;
document.addEventListener('cc:sfx', (ev) => { const { name, ...d } = ev.detail || {}; if (!name) return; if (FORTS.has(name)) forts++; sound(name, d); });

/* L'horloge se met en marche quand la souris hésite au-dessus des réponses, avant même le premier clic. */
let hover = 0;
document.addEventListener('pointerover', (ev) => {
  const o = ev.pointerType === 'mouse' && ev.target.closest?.('#deck .opt:not(:disabled)'); if (!o) { if (!ev.target.closest?.('#deck')) clearTimeout(hover); return; }
  if (!touched || etat !== 'tout' || mu?.on) return; clearTimeout(hover); hover = setTimeout(() => { if (o.isConnected && !o.disabled && ready() && !mu.on) launch({ total: 10, wait: 0 }); }, 450);
}, { passive: true });
window.addEventListener('hashchange', () => { clearTimeout(hover); if (mu?.on && !quiz) mu.stop(now(), 0.4); });

/* Les clics ordinaires, reconnus à ce qu'on touche. data-sfx="none" rend muet, data-sfx="flip" force un son. */
document.addEventListener('click', (ev) => {
  const el = ev.target.closest?.('button,a[href],summary,[role=button],[role=radio],[role=checkbox],[data-sfx],input[type=checkbox],input[type=radio]'); if (!el || el.disabled || el.id === 'son') return;
  const want = el.closest('[data-sfx]')?.dataset.sfx; if (want === 'none' || Date.now() - lastTap < 25) return; lastTap = Date.now();
  if (want) return sound(want);
  const role = el.getAttribute('role');
  if (role === 'radio' || role === 'checkbox') { const all = [...(el.closest('[role=radiogroup],[role=group]') || el.parentNode).querySelectorAll('[role=radio],[role=checkbox]')]; return sound('option', { index: Math.max(0, all.indexOf(el)) }); }
  const name = el.tagName === 'SUMMARY' ? (el.parentNode.open ? 'close' : 'open') : el.classList.contains('pri') ? 'primary' : el.tagName === 'A' ? 'nav' : 'tap';
  /* Une porte ou une carte a déjà son bruit : le clic ordinaire s'efface devant lui. */
  const n = forts; setTimeout(() => { if (n === forts) sound(name); }, 0);
}, true);

document.addEventListener('visibilitychange', () => { if (!mx) return; if (document.hidden) mx.ctx.suspend(); else if (etat !== 'muet') mx.ctx.resume(); });

/* Un seul bouton, trois états : tout, sans musique, muet. */
const HP = '<path d="M3.5 9.5v5h3.3l4.7 4v-13l-4.7 4z"/>';
const ICONE = { tout: HP + '<path d="M15 9.3a4 4 0 0 1 0 5.4M18 6.3a8 8 0 0 1 0 11.4"/>', effets: HP + '<path d="M15 9.3a4 4 0 0 1 0 5.4"/>', muet: HP + '<path d="M15.5 9.5l5 5m0-5l-5 5"/>' };
const DIT = { tout: 'sons et musique', effets: 'sons sans musique', muet: 'muet' };
const b = document.createElement('button'); b.id = 'son'; b.type = 'button'; b.className = 'btn sm ghost ic';
const dit = document.createElement('span'); dit.className = 'son-dit'; dit.setAttribute('role', 'status');
let quiet = 0;
const face = () => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONE[etat]}</svg>`; b.setAttribute('aria-label', `Son : ${DIT[etat]}. Changer`); b.title = `Son : ${DIT[etat]}`; };
b.onclick = () => {
  etat = ETATS[(ETATS.indexOf(etat) + 1) % 3]; try { localStorage.setItem(KEY, etat); } catch { /* stockage bloqué */ }
  if (etat === 'muet') { if (mx) { mu.stop(now(), 0.02); setTimeout(() => etat === 'muet' && mx.ctx.suspend(), 180); } }
  else if (ready()) { if (etat === 'effets') mu.stop(now(), 0.15); else if (quiz) { launch({ ...quiz, wait: 0 }); if (fin) mu.final(now()); else mu.question(now(), { index }); } fx.primary(now()); }
  face(); dit.textContent = DIT[etat][0].toUpperCase() + DIT[etat].slice(1); dit.classList.add('la'); clearTimeout(quiet); quiet = setTimeout(() => dit.classList.remove('la'), 1600);
};
face(); document.getElementById('sound-slot')?.append(b, dit);
})();
