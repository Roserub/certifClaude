/* Son du cours : un piano à queue, des cordes et des cuivres, joués par Web Audio à partir d'enregistrements libres (src/sons).
   L'interface parle à ce module par un seul événement :
   document.dispatchEvent(new CustomEvent('cc:sfx', { detail: { name: 'answer-right', streak: 3 } }))
   Les événements : quiz-start, question, answer-right, answer-wrong, quiz-end, quiz-leave, exam-final, confetti, door, flip, window.
   Tout est en ré mineur. Pendant un QCM, une boucle de piano à suspense tourne, et l'orchestre s'y ajoute de deux façons :
   avec la lumière de la ville, et tant qu'une question reste ouverte. */
(() => {
'use strict';
const SR = 44100, TAU = 2 * Math.PI;
const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- Tirages ---------- */
/* Chaque son porte la note que Corentin lui a donnée (e, sur 5). Dans un même rôle, un 5 sort 60 fois sur 100, un 4 38 fois, un 3 deux fois. Si une note manque, les autres se partagent sa part.
   À note égale, tous passent avant qu'un seul revienne. Avec une clé, le tour continue d'une visite à l'autre. ok : filtre facultatif. */
const PARTS = { 5: 60, 4: 38, 3: 2 };
const rang = (l, alea) => { const la = [5, 4, 3].filter((e) => l.some((x) => x.e === e)); let z = alea() * la.reduce((a, e) => a + PARTS[e], 0); return la.find((e) => (z -= PARTS[e]) < 0) ?? la[0]; };
const pioche = (l, alea = Math.random) => { const e = rang(l, alea), g = l.filter((x) => x.e === e); return g[Math.floor(alea() * g.length)]; };
function tireur(liste, alea = Math.random, cle = '') {
  let sacs = {}, der = null; const nom = (x) => String(x.i ?? x.n); if (cle) try { const v = JSON.parse(localStorage.getItem(cle)); if (v?.sacs) ({ sacs, der } = v); } catch { /* stockage bloqué */ }
  const tirer = (ok = () => true) => {
    const la = liste.filter(ok); if (!la.length) return null;
    const e = rang(la, alea), du = la.filter((x) => x.e === e); let sac = (sacs[e] || []).map((k) => du.find((x) => nom(x) === k)).filter(Boolean);
    if (!sac.length) { sac = [...du]; for (let i = sac.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [sac[i], sac[j]] = [sac[j], sac[i]]; } }
    if (sac.length > 1 && nom(sac[0]) === der) sac.push(sac.shift());
    const x = sac.shift(); sacs[e] = sac.map(nom); der = nom(x); if (cle) try { localStorage.setItem(cle, JSON.stringify({ sacs, der })); } catch { /* stockage bloqué */ } return x;
  };
  tirer.vu = (k) => { der = k; }; return tirer;
}

/* ---------- Enregistrements ---------- */
/* banque[instrument] = [{ m: note, c: écart en centièmes, b: AudioBuffer, on: début réel }] ; m vaut null pour les percussions. */
const banque = {};
/* Les bruitages d'abord : ils doivent être prêts au premier clic. */
const ORDRE = ['n-pizzicato', 'entree', 'juste-02', 'juste-10', 'rate-04', 'rate-05', 'rate-06', 'rate-10', 'piano-doux', 'harpe', 'pizz', 'spic', 'n-violon', 'n-contrebasse', 'n-marimba', 'n-vibraphone', 'n-celesta', 'n-boite', 'n-cloches', 'n-steel', 'n-epiano', 'n-nylon', 'n-flute', 'n-pan', 'n-ocarina', 'pizz', 'piano-fort', 'qcm', 'celli', 'basson', 'trombone', 'tuba', 'tambour-doux', 'spic', 'violons'];
async function ajoute(dec, x, octets) {
  const b = await dec.decodeAudioData(octets).catch(() => null); if (!b) return;
  /* Le MP3 ajoute un court silence, variable selon le navigateur : on cherche la vraie attaque. */
  const d = b.getChannelData(0), n = d.length; let pk = 0; for (let i = 0; i < n; i++) { const v = d[i] < 0 ? -d[i] : d[i]; if (v > pk) pk = v; } let on = 0; const seuil = pk * 0.015; while (on < n && Math.abs(d[on]) < seuil) on++;
  (banque[x.i] ??= []).push({ m: x.m, c: x.c || 0, l: x.l, b, on: Math.max(0, x.l ? Math.min(0.1, on / SR - 0.003) : on / SR - 0.003) });
}
async function load(list) {
  const dec = new OfflineAudioContext(1, 1, SR), rang = (x) => { const k = ORDRE.indexOf(x.i); return k < 0 ? 99 : k; };
  for (const x of [...list].sort((a, b) => rang(a) - rang(b))) { const s = atob(x.d), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); await ajoute(dec, x, u.buffer); }
}
/* Les autres musiques de stress ne sont pas dans la page : elles se chargent à la demande (et le service worker les garde pour le hors-ligne).
   l : durée de la boucle ; g : correction de niveau ; e : note sur 5, qui règle sa fréquence. La première est dans la page, et c'est la seule que l'orchestre accompagne. */
const PISTES = [
  { i: 'qcm', n: 'Suspense', l: 27.42875, g: 1, e: 5 },
  { i: 'qcm-sombre', n: 'Piano sombre', l: 32, g: 1.22, e: 4 },
  { i: 'qcm-violoncelle', n: 'Violoncelle', l: 26.9787, g: 0.94, e: 4 },
  { i: 'qcm-epique', n: 'Épique', l: 25.4767, g: 0.9, e: 3 },
  { i: 'qcm-rebours', n: 'Compte à rebours', l: 23.9816, g: 1.09, e: 3 },
  { i: 'qcm-poursuite', n: 'Poursuite', l: 24.0275, g: 1.05, e: 5 },
  { i: 'qcm-horloge', n: 'Horloge', l: 24.98, g: 1.25, e: 4 },
  { i: 'qcm-rebours-2', n: 'Compte à rebours, cordes et cuivres', l: 50.3791, g: 1.23, e: 5 },
  { i: 'qcm-stress', n: 'Musique stressante', l: 47.7291, g: 0.92, e: 5 },
  { i: 'qcm-choix', n: 'Dernier choix', l: 41.7384, g: 1.37, e: 4 },
  { i: 'qcm-finale', n: 'Épreuve finale', l: 48, g: 1.29, e: 3 },
  { i: 'qcm-ebauche-01', n: 'Musique de QCM 1', l: 34.0192, g: 1.65, e: 4 },
  { i: 'qcm-ebauche-02', n: 'Musique de QCM 2', l: 48.2565, g: 1.62, e: 3 },
  { i: 'qcm-ebauche-03', n: 'Musique de QCM 3', l: 39.6789, g: 1.17, e: 4 },
  { i: 'qcm-ebauche-05', n: 'Musique de QCM 5', l: 48, g: 1.06, e: 4 },
  { i: 'qcm-ebauche-06', n: 'Musique de QCM 6', l: 48, g: 1.71, e: 4 },
  { i: 'qcm-ebauche-11', n: 'Musique de QCM 11', l: 47.2727, g: 1.33, e: 5 },
  { i: 'qcm-ebauche-18', n: 'Musique de QCM 18', l: 47.2727, g: 1.59, e: 3 },
  { i: 'qcm-ebauche-25', n: 'Musique de QCM 25', l: 32, g: 1.41, e: 4 },
  { i: 'qcm-guerre', n: "Veillée d'armes", l: 107, g: 1.25, e: 4 },
  { i: 'qcm-armies', n: 'Five Armies', l: 45, g: 1.2, e: 5, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-volatile', n: 'Volatile Reaction', l: 45, g: 1.2, e: 5, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-heroic', n: 'Heroic Age', l: 45, g: 1.2, e: 5, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-clash', n: 'Clash Defiant', l: 45, g: 1.2, e: 5, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-faceoff', n: 'Faceoff', l: 45, g: 1.2, e: 5, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-getaway', n: 'Mistake the Getaway', l: 45, g: 1.2, e: 4, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-legend', n: 'Truth of the Legend', l: 45, g: 1.2, e: 4, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-colossus', n: 'Colossus', l: 45, g: 1.2, e: 3, r: 'Kevin MacLeod (CC BY 4.0)' },
  { i: 'qcm-exotic', n: 'Exotic Battle', l: 45, g: 1.2, e: 4, r: 'Kevin MacLeod (CC BY 4.0)' },
];
/* r : de vrais morceaux d'un compositeur, en extraits de 45 s, avec le crédit que leur licence demande. Ils restent hors de l'examen blanc. */
/* Les passages calmes de l'examen blanc. */
const CALMES = [{ i: 'qcm-calme', n: 'Piano nocturne', l: 26.3007, g: 1.15, e: 4 }, { i: 'qcm-ville', n: "Ville qui s'allume", l: 29.8684, g: 1.18, e: 4 }];
const prete = (p) => p.i === 'qcm' || !!banque[p.i];
const demandes = {};
/* Page ouverte par un double-clic : le navigateur interdit de lire les MP3 voisins. tools/build.mjs en fait des copies .js dans src/sons/local, qui, elles, se chargent. */
const voisine = (i) => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = `src/sons/local/${i}.js`; s.onload = () => { const d = globalThis.CCLOCAL?.[i]; s.remove(); if (!d) return ko(); delete globalThis.CCLOCAL[i]; ok(Uint8Array.from(atob(d), (c) => c.charCodeAt(0)).buffer); }; s.onerror = () => { s.remove(); ko(); }; document.head.append(s); });
const charger = (p) => (p.i === 'qcm' || banque[p.i] ? Promise.resolve() : (demandes[p.i] ??= (location.protocol === 'file:' ? voisine(p.i) : fetch(`src/sons/${p.i}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }))
  .then((o) => ajoute(new OfflineAudioContext(1, 1, SR), { i: p.i, m: null, l: p.l }, o)).catch(() => { delete demandes[p.i]; /* pas de réseau : la piste de la page suffit */ })));

/* ---------- Table de mixage ---------- */
function mixer(ctx, dest = ctx.destination) {
  const live = new Set(), tour = {};
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 3; comp.knee.value = 14; comp.attack.value = 0.008; comp.release.value = 0.25;
  /* Le volume général : on révise avec, il doit rester en retrait. C'est ici qu'on monte ou baisse tout d'un coup. */
  const out = gain(0.41, dest), sum = gain(1, comp); comp.connect(out);
  /* Une grande salle de pierre : 2,8 s de résonance, sourde dans l'aigu. */
  /* Sa réponse doit avoir la fréquence de la carte son (souvent 48 kHz sous Windows), sinon le navigateur refuse et tout le site reste muet. */
  const hz = ctx.sampleRate, conv = ctx.createConvolver(), n = Math.floor(hz * 2.8), ir = ctx.createBuffer(2, n, hz);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c), r = rng(90 + c); let y = 0, k = 1, a = 0; for (let i = Math.floor(0.022 * hz); i < n; i++) { if (i % 64 === 0) { const t = i / hz; k = 0.1 + 0.5 * Math.exp(-t * 3.2); a = Math.exp(-t * 2.5) * Math.min(1, t * 14); } y += k * (2 * r() - 1 - y); d[i] = y * a; } }
  conv.buffer = ir; conv.connect(gain(1.1, sum));
  const bus = { sfx: gain(0.85, sum), mus: gain(0, sum), piste: gain(0, sum) }, send = ctx.createBiquadFilter(); send.type = 'highpass'; send.frequency.value = 190; send.Q.value = 0.5; send.connect(conv); bus.mus.connect(gain(0.34, send)); /* les graves restent secs, sinon tout se noie */
  const pick = (inst, m) => { const l = banque[inst]; if (!l) return null; if (l[0].m == null || m == null) return l[0]; let b = 99; for (const x of l) b = Math.min(b, Math.abs(x.m - m)); const c = l.filter((x) => Math.abs(x.m - m) === b); tour[inst] = (tour[inst] || 0) + 1; return c[tour[inst] % c.length]; };
  /* v : force. d : durée tenue. a, r : attaque et relâche. sw : crescendo. lp : assourdi. off : entrée dans l'enregistrement. bend : [[temps, demi-tons]]. */
  let dose = 1; const doser = (k) => { dose = k; };
  const play = (inst, m, t, v = 0.5, { d = 9, a = 0.004, r = 0.3, sw = 0, lp = 0, off = 0, bend, pan = 0, wet = 0.35, to = 'sfx', cents = 0 } = {}) => {
    const x = pick(inst, m); if (!x) return null; v *= dose;
    const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(), semi = (x.m == null || m == null ? 0 : m - x.m) + (cents - x.c) / 100, rate = 2 ** (semi / 12);
    s.buffer = x.b; s.playbackRate.setValueAtTime(rate, t); if (bend) for (const [bt, st] of bend) s.playbackRate.linearRampToValueAtTime(rate * 2 ** (st / 12), t + bt);
    const len = Math.max(0.05, (x.b.duration - x.on - off) / rate - 0.02), hold = Math.min(d, len), q = g.gain;
    q.setValueAtTime(0.0001, t); if (sw) { q.linearRampToValueAtTime(v * 0.12, t + 0.03); q.linearRampToValueAtTime(v, t + Math.max(0.05, hold * sw)); } else q.linearRampToValueAtTime(v, t + a);
    if (d < len) q.setTargetAtTime(0, t + hold, r / 3);
    let head = s; if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.4; if (typeof lp === 'function') lp(f.frequency, t); else f.frequency.value = lp; s.connect(f); head = f; }
    head.connect(g).connect(p); p.pan.value = pan; p.connect(bus[to]); if (to === 'sfx' && wet) p.connect(gain(wet, send));
    const end = t + Math.min(len, d < len ? hold + r * 1.6 : len); s.start(t, x.on + off); s.stop(end + 0.02); const k = { s, t, end, to }; live.add(k); for (const y of live) if (y.end < t - 1) live.delete(y);
    return k;
  };
  /* Une boucle, prise à pos secondes de son début. Le fichier déborde d'un morceau de reprise : le raccord se fait en pleine matière. */
  const boucle = (inst, t, v, pos = 0) => {
    const x = pick(inst); if (!x) return null; const z = Math.max(t, ctx.currentTime), s = ctx.createBufferSource(), g = gain(0, bus.piste);
    s.buffer = x.b; s.loop = true; s.loopStart = x.on + 0.4; s.loopEnd = x.on + 0.4 + x.l; s.connect(g); g.gain.setValueAtTime(0, z); g.gain.linearRampToValueAtTime(v, z + 0.012); s.start(z, x.on + (pos + z - t) % x.l);
    const k = { s, g, t: z, end: Infinity, to: 'mus' }; live.add(k); return k;
  };
  /* Le piano change de timbre avec la force : deux couches enregistrées, et un feutre qui s'ouvre. */
  const piano = (m, t, v, o = {}) => { const fort = v > 0.44; return play(fort ? 'piano-fort' : 'piano-doux', m, t, fort ? v * 0.85 : v * 1.15, { r: 0.35, lp: 700 + 9500 * v * v + 6 * Math.max(0, m - 48) * 12, pan: clamp((m - 60) / 60, -0.4, 0.4), ...o }); };
  /* Un archet ne tient que quatre secondes : au-delà, un deuxième prend le relais en fondu. */
  const arco = (inst, m, t, v, d, o = {}) => { for (let k = 0; d > 0.1 && k < 6; k++, t += 2.7, d -= 2.7) play(inst, m, t, v, { a: k ? 0.7 : 0.28, r: 0.7, d: Math.min(d, 2.9), ...o }); };
  /* Bruits de mécanique : feutre et papier, seuls sons calculés. */
  const cache = {};
  const bruit = (name, t, v, { pan = 0, wet = 0.1 } = {}) => {
    const b = (cache[name] ??= (() => { const L = { feutre: 0.09, papier: 0.16 }[name], x = ctx.createBuffer(1, SR * L, SR), d = x.getChannelData(0), r = rng(7); let y = 0, z = 0; for (let i = 0; i < d.length; i++) { const u = i / SR, w = 2 * r() - 1; if (name === 'feutre') { y += 0.05 * (w - y); d[i] = (y * 2.4 + 0.5 * Math.sin(TAU * 92 * u)) * Math.exp(-u * 70) * Math.min(1, u * 900); } else { y += 0.4 * (w - y); z += 0.08 * (y - z); d[i] = (y - z) * (Math.sin(Math.PI * Math.min(1, u / 0.07)) ** 2 * 0.8 + (u > 0.075 ? Math.exp(-(u - 0.075) * 60) : 0)) * (1 - u / L); } } return x; })());
    const s = ctx.createBufferSource(), g = gain(v, bus.sfx), p = ctx.createStereoPanner(); s.buffer = b; p.pan.value = pan; s.connect(p).connect(g); if (wet) g.connect(gain(wet, send)); s.start(t);
  };
  return { ctx, play, doser, boucle, piano, arco, bruit, bus, live, out };
}

/* ---------- Bruitages de l'interface ---------- */
const GAMME = [62, 65, 67, 69, 72, 74, 77]; // ré mineur sans note qui frotte
/* Les bonnes réponses d'affilée montent une cadence : si bémol, do, ré mineur, sol, puis ré majeur. */
const CADENCE = [[34, 53, 58, 62, 65], [36, 55, 60, 64, 67], [38, 57, 62, 65, 69], [43, 59, 62, 67, 71], [38, 62, 66, 69, 74]];
/* Les touches sont des notes, jouées par des instruments enregistrés. À chaque page, chaque geste tire le sien. */
const TOUCHES = ['n-pizzicato', 'pizz', 'spic', 'n-violon', 'n-contrebasse', 'harpe', 'n-marimba', 'n-vibraphone', 'n-celesta', 'n-boite', 'n-cloches', 'n-steel', 'n-epiano', 'n-nylon', 'n-flute', 'n-pan', 'n-ocarina'];
/* La note de chaque instrument, geste par geste, dans l'ordre de TOUCHES. Un tiret : écarté, il ne sonne jamais pour ce geste. */
const GESTES = { tap: '55555533-4445-555', suite: '555--544---55-555', open: '555--5----4454444', close: '444-4444---44--44', primary: '555444----343-444' };
const TIMBRES = Object.fromEntries(Object.entries(GESTES).map(([g, n]) => [g, tireur(TOUCHES.map((i, k) => ({ i, e: +n[k] })).filter((x) => x.e))])), touches = {};
/* Un nom impose le même instrument partout (sons.html). */
const changerTouche = (nom) => { for (const g in TIMBRES) touches[g] = nom || TIMBRES[g]().i; };
changerTouche();
function effects(mx) {
  const { play, piano, arco, bruit } = mx, r = rng(Date.now() & 0xffff); let walk = 3;
  const wob = () => 0.88 + 0.24 * r();
  const stroll = () => { walk = clamp(walk + (r() < 0.5 ? -1 : 1) * (r() < 0.7 ? 1 : 2), 0, 6); return GAMME[walk]; };
  const roll = (t, notes, v, gap = 0.05, o = {}) => notes.forEach((m, i) => piano(m, t + i * gap, v * (0.82 + (0.18 * i) / notes.length), { wet: 0.5, ...o }));
  const harpe = (t, notes, v, gap = 0.055) => notes.forEach((m, i) => play('harpe', m, t + i * gap, v * (0.7 + (0.3 * i) / notes.length), { pan: -0.35 + (0.7 * i) / notes.length, wet: 0.6 }));
  /* Une note sur l'instrument tiré pour ce geste. Brève, et qui s'éteint en douceur ; les cordes graves jouent plus bas, les violons pincés dépannent tant que le reste n'est pas prêt. */
  const BAS = { pizz: 12, spic: 12, 'n-contrebasse': 24 };
  const note = (geste, m, t, v, o = {}) => {
    const touche = touches[geste], g = touche.startsWith('n-') ? 2.1 : 1, p = { a: 0.004, d: 0.22, r: 0.75, wet: 0.28, ...o };
    return play(touche, m - (BAS[touche] || 0), t, v * g * wob(), p) || play('n-pizzicato', m, t, v * 2.1, p);
  };
  /* Un bruitage enregistré d'un bloc : déjà mixé, il se passe de la grande salle. */
  const prise = (i, t, v) => { play(i, null, t, v, { wet: 0 }); };
  const ENTREES = tireur([[0, 5], [1, 4], [2, 4], [3, 5]].map(([i, e]) => ({ i, e })), r);
  const wah = (f, t) => { f.setValueAtTime(420, t); f.linearRampToValueAtTime(2600, t + 0.09); f.linearRampToValueAtTime(700, t + 0.24); };
  /* Les moqueries, jouées très sérieusement par l'orchestre. Chacune rend sa durée. */
  const jokes = {
    /* « Tan, tan, TAAAN », puis un petit plouc. */
    drame: (t) => {
      for (const [dt, m, v] of [[0, 38, 0.6], [0.27, 38, 0.6], [0.62, 32, 0.76]]) { const d = m === 32 ? 1.5 : 0.16; piano(m, t + dt, v, { d, wet: 0.5 }); piano(m + 12, t + dt, v, { d, wet: 0.5 }); piano(m + 24, t + dt, v * 0.7, { d }); arco('celli', m + 12, t + dt, 0.5 * v, d, { a: 0.03, r: 0.25 }); play('trombone', m + 12, t + dt, 0.4 * v, { d, r: 0.2, a: 0.02 }); play('timbales', m + 12, t + dt, 0.6 * v); }
      play('crash', null, t + 0.62, 0.2); play('pizz', 50, t + 2.25, 0.55, { pan: 0.25 }); return 2.6;
    },
    /* Une marche funèbre pour ta réponse. */
    marche: (t) => { for (const [dt, v] of [[0, 0.48], [0.52, 0.45], [0.9, 0.36], [1.04, 0.5]]) { [38, 45, 50, 53].forEach((m) => piano(m, t + dt, v, { d: dt === 1.04 ? 1 : 0.3, wet: 0.45 })); play('tambour-doux', null, t + dt, 0.5 * v); } play('basson', 38, t + 1.75, 0.5, { d: 0.42, r: 0.12, bend: [[0.2, 0], [0.5, -1]] }); return 2.4; },
    trombone: (t) => { [58, 57, 56].forEach((m, i) => play('trombone', m, t + i * 0.27, 0.6, { d: 0.2, r: 0.09, a: 0.02, lp: wah })); play('trombone', 55, t + 0.81, 0.65, { d: 0.95, r: 0.3, a: 0.02, lp: (f, z) => { f.setValueAtTime(500, z); for (let k = 0; k < 5; k++) { f.linearRampToValueAtTime(2300 - 300 * k, z + 0.1 + k * 0.2); f.linearRampToValueAtTime(600, z + 0.2 + k * 0.2); } }, bend: [[0.35, 0], [1.1, -1.8]] }); return 2.1; },
    /* Le pianiste entame le thème, se plante, et referme le couvercle. */
    pianiste: (t) => { [69, 74, 76].forEach((m, i) => piano(m, t + i * 0.2, 0.5, { d: 0.24 })); [77, 78, 79, 66, 54].forEach((m) => piano(m, t + 0.62, 0.72, { d: 0.55, r: 0.2 })); play('tambour-doux', null, t + 1.5, 0.75, { wet: 0.5 }); bruit('feutre', t + 1.5, 0.8); return 1.9; },
    basson: (t) => { [50, 48, 46, 45].forEach((m, i) => play('basson', m, t + i * 0.17, 0.6, { d: 0.08, r: 0.07, a: 0.01, wet: 0.3 })); play('basson', 38, t + 0.8, 0.7, { d: 0.6, r: 0.15, a: 0.02, bend: [[0.3, 0], [0.7, -0.8]] }); play('tuba', 26, t + 1.55, 0.6, { d: 0.22, r: 0.12 }); return 2; },
    /* Tout l'orchestre glisse par terre. */
    glissade: (t) => { for (const [i, m, v] of [['violons', 74, 0.3], ['violons', 69, 0.3], ['celli', 62, 0.4], ['celli', 57, 0.4]]) play(i, m, t, v, { d: 1.05, a: 0.05, r: 0.12, bend: [[0.15, 0], [1.1, -14]] }); play('tuba', 31, t + 1.22, 0.75, { d: 0.3, r: 0.15 }); play('tambour-doux', null, t + 1.22, 0.7); play('pizz', 62, t + 1.6, 0.45, { pan: 0.3 }); return 1.9; },
  };
  for (const [k, d, v] of [['04', 1.8, 0.65], ['05', 1.2, 0.65], ['06', 1.7, 0.9], ['10', 1.9, 1.1]]) jokes['rate-' + k] = (t) => { prise('rate-' + k, t, v); return d; };
  const MOQUERIES = tireur([['drame', 5], ['marche', 5], ['trombone', 5], ['pianiste', 5], ['basson', 5], ['glissade', 5], ['rate-04', 4], ['rate-05', 4], ['rate-06', 5], ['rate-10', 4]].map(([i, e]) => ({ i, e })), r);
  /* « orchestre » : la version jouée par le moteur ; les autres sont des enregistrements. */
  const JUSTES = tireur([['orchestre', 5], ['juste-02', 4], ['juste-10', 4]].map(([i, e]) => ({ i, e })), r);
  const FINS = tireur([['orchestre', 5], ['fin-02', 4], ['fin-06', 4], ['fin-09', 5], ['fin-10', 4], ['fin-11', 4], ['fin-12', 4], ['fin-13', 4]].map(([i, e]) => ({ i, e })), r);
  /* Un accord d'orchestre : piano roulé, cordes qui gonflent, cuivres si demandé. */
  const tutti = (t, c, v, d, { cor = 0, tb = 0, gap = 0.045 } = {}) => { roll(t, [c[0], ...c.slice(1)], v, gap, { d, r: 0.8 }); arco('celli', c[0] + 12, t, 0.42 * v, d, { a: 0.12 }); arco('celli', c[1], t, 0.3 * v, d, { a: 0.15, pan: 0.2 }); arco('violons', c[3], t + 0.06, 0.3 * v, d, { a: 0.2, pan: -0.35 }); arco('violons', c[4], t + 0.1, 0.36 * v, d, { a: 0.2, pan: -0.2 }); if (cor) { arco('cors', c[1], t + 0.04, cor * v, d, { a: 0.1, pan: 0.3 }); arco('cors', c[2], t + 0.04, cor * v, d, { a: 0.1, pan: 0.15 }); } if (tb) { play('timbales', c[0] + 7 > 46 ? c[0] : c[0] + 12, t, tb); play('tambour', null, t, tb * 0.7); } };
  /* n : une note sur un instrument enregistré ; suite : des notes à la file. */
  const n = (inst, m, t, v = 0.5, o = {}) => play(inst, m, t, v, { d: 0.6, r: 0.6, wet: 0.45, ...o });
  const suite = (inst, notes, t, v, pas, o) => notes.forEach((m, i) => n(inst, m, t + i * pas, v * (0.75 + (0.25 * i) / notes.length), o));
  const intros = [
    /* Roulement et cymbale qui monte. */
    { n: 1, e: 5, joue: (t) => { play('roulement', 38, t, 0.34, { d: 0.8, sw: 1, r: 0.2 }); play('cymbale', null, t, 0.26, { off: 2.35, d: 0.85, sw: 0.9, r: 0.35 }); arco('celli', 45, t, 0.3, 0.8, { sw: 1 }); } },
    /* La harpe s'envole. */
    { n: 2, e: 5, joue: (t) => harpe(t, [50, 57, 62, 65, 69, 74, 77, 81], 0.4, 0.075) },
    /* Les cordes pincées montent l'escalier. */
    { n: 4, e: 5, joue: (t) => [38, 45, 50, 53, 57, 62].forEach((m, i) => play('pizz', m, t + i * 0.11, 0.35 + i * 0.05, { wet: 0.35 })) },
    /* Un appel de cors. */
    { n: 5, e: 5, joue: (t) => { arco('cors', 50, t, 0.3, 0.3, { a: 0.05 }); arco('cors', 57, t + 0.36, 0.36, 0.8, { a: 0.05 }); play('tambour-doux', null, t + 0.36, 0.4); } },
    /* Les violons pincés courent vers le haut. */
    { n: 7, e: 5, joue: (t) => suite('n-pizzicato', [62, 65, 69, 72, 74, 77, 81], t, 0.8, 0.075) },
    /* Un violon qui monte en trois pas. */
    { n: 8, e: 4, joue: (t) => { suite('n-violon', [62, 69], t, 0.7, 0.28, { d: 0.25 }); n('n-violon', 74, t + 0.56, 0.9, { d: 0.8 }); } },
    /* Archets courts, de plus en plus pressés. */
    { n: 9, e: 5, joue: (t) => [0, 0.22, 0.4, 0.55, 0.68, 0.79, 0.89].forEach((d, i) => play('spic', i < 5 ? 50 : 57, t + d, 0.3 + i * 0.06, { wet: 0.35 })) },
    /* Les violoncelles gonflent, une timbale conclut. */
    { n: 10, e: 4, joue: (t) => { arco('celli', 38, t, 0.34, 1, { sw: 1 }); arco('celli', 45, t, 0.26, 1, { sw: 1 }); play('timbales', 38, t + 1, 0.6); } },
    /* Nappe de violons et harpe. */
    { n: 11, e: 5, joue: (t) => { arco('violons', 69, t, 0.2, 1.1, { a: 0.5 }); arco('violons', 74, t, 0.18, 1.1, { a: 0.5 }); harpe(t + 0.25, [62, 69, 74, 77, 81], 0.32, 0.11); } },
    /* Marimba qui dégringole puis remonte. */
    { n: 13, e: 4, joue: (t) => suite('n-marimba', [81, 77, 74, 69, 74, 81], t, 0.8, 0.09) },
    /* Vibraphone en accord ouvert. */
    { n: 14, e: 4, joue: (t) => suite('n-vibraphone', [62, 69, 72, 76], t, 0.8, 0.13, { d: 1, r: 1 }) },
    /* Célesta, comme une énigme. */
    { n: 15, e: 3, joue: (t) => suite('n-celesta', [74, 80, 81, 86], t, 0.75, 0.17) },
    /* La boîte à musique se remonte. */
    { n: 16, e: 4, joue: (t) => suite('n-boite', [74, 77, 81, 79, 77, 86], t, 0.7, 0.13) },
    /* Trois coups de cloche. */
    { n: 17, e: 4, joue: (t) => { [62, 62, 69].forEach((m, i) => n('n-cloches', m, t + i * 0.34, 0.5 + i * 0.1, { d: 1, r: 1 })); } },
    /* Steel drum chaloupé. */
    { n: 18, e: 3, joue: (t) => [[0, 69], [0.17, 72], [0.27, 74], [0.5, 72], [0.66, 81]].forEach(([d, m]) => n('n-steel', m, t + d, 0.75)) },
    /* Guitare grattée. */
    { n: 19, e: 5, joue: (t) => { suite('n-nylon', [50, 57, 62, 65, 69], t, 0.7, 0.035, { d: 0.5 }); suite('n-nylon', [52, 57, 62, 67, 73], t + 0.45, 0.8, 0.03, { d: 0.9 }); } },
    /* Un appel de flûte. */
    { n: 20, e: 5, joue: (t) => { suite('n-flute', [74, 76, 77], t, 0.6, 0.11, { d: 0.14, r: 0.2 }); n('n-flute', 81, t + 0.36, 0.75, { d: 0.8 }); } },
    /* La flûte de Pan répond à une timbale. */
    { n: 21, e: 3, joue: (t) => { play('timbales', 38, t, 0.45); suite('n-pan', [69, 74, 72, 69], t + 0.22, 0.7, 0.17); } },
    /* Ocarina espiègle. */
    { n: 22, e: 3, joue: (t) => [[0, 77], [0.13, 74], [0.26, 77], [0.46, 81]].forEach(([d, m]) => n('n-ocarina', m, t + d, 0.6, { d: 0.16, r: 0.3 })) },
    /* Tambours qui roulent vers le choc. */
    { n: 26, e: 3, joue: (t) => { [0, 0.2, 0.34, 0.45, 0.54, 0.62, 0.69].forEach((d, i) => play('tambour-doux', null, t + d, 0.25 + i * 0.06)); play('crash', null, t + 0.82, 0.2, { wet: 0.5 }); play('timbales', 38, t + 0.82, 0.6); } },
    /* Des débuts enregistrés. d : le temps à laisser avant la musique. */
    ...[['01', 5, 2.1], ['02', 4, 1.5], ['03', 4, 1.5], ['05', 4, 1.6], ['08', 5, 1.7], ['09', 4, 1.6]].map(([k, e, d]) => ({ n: 'debut-' + k, e, d, joue: (t) => prise('debut-' + k, t, 0.6) })),
  ];
  mx.intros = intros;
  const INTROS = tireur(intros, r, 'certifclaude.tirage.debuts');
  const fx = {
    jokes,
    tap: (t) => note('tap', stroll(), t, 0.3),
    nav: (t) => { const m = stroll() - 5; note('open', m, t, 0.28); note('open', m + 7, t + 0.07, 0.24); },
    suite: (t) => note('suite', stroll(), t, 0.1, { d: 0.12 }),
    /* Précédente et Suivante d'un examen : entendu des dizaines de fois, donc tout bas, et jamais deux fois de suite pareil (instrument et motif). */
    tourne: (t) => { touches.tourne = TIMBRES.tap((x) => x.i !== touches.tourne).i; const m = stroll(), motifs = [[0], [0], [0, 4], [0, -5], [-3, 0]], k = motifs[Math.floor(r() * motifs.length)]; k.forEach((d, i) => note('tourne', m + d, t + i * 0.07, 0.17, { d: 0.14 })); },
    primary: (t) => [62, 69, 74].forEach((m, i) => note('primary', m, t + i * 0.06, 0.24)),
    /* Chaque réponse a sa note : A, B, C et D montent. */
    option: (t, d) => { const i = clamp(d.index || 0, 0, 5); note('tap', [62, 65, 69, 72, 74, 77][i], t, 0.34, { pan: -0.2 + 0.13 * i }); },
    open: (t) => { note('open', 62, t, 0.24); note('open', 69, t + 0.08, 0.26); },
    close: (t) => { note('close', 69, t, 0.24); note('close', 62, t + 0.08, 0.26); },
    door: (t) => [62, 69, 74].forEach((m, i) => note('primary', m, t + i * 0.06, 0.24)),
    flip: (t) => note('tap', stroll(), t, 0.26),
    /* Sur l'accueil, toucher un bâtiment fait tinter l'instrument de la page, tout bas ; y entrer fait sonner une entrée de boutique douce, sans choc, jamais deux fois la même. */
    batiment: (t) => note('suite', stroll(), t, 0.13, { d: 0.14, r: 0.5 }),
    entree: (t) => { play('entree', ENTREES().i, t, 0.42, { wet: 0.16 }); },
    window: (t) => { const m = GAMME[2 + Math.floor(r() * 5)] + 12; piano(m, t, 0.2, { d: 1.2, r: 1, wet: 1 }); piano(m + (r() < 0.5 ? 5 : 7), t + 0.13, 0.15, { d: 1.2, r: 1, wet: 1 }); },
    /* d.son impose une version (sons.html). */
    'answer-right': (t, d) => { const son = d.son || JUSTES().i; if (son !== 'orchestre') return void prise(son, t, 0.7); const n = Math.max(1, d.streak || 1), k = (n - 1) % 5; tutti(t, CADENCE[k], 0.56 + 0.06 * k, k === 4 ? 2.2 : 1.1, { cor: k >= 2 ? 0.2 + 0.08 * (k - 2) : 0, tb: k >= 2 ? 0.16 + 0.12 * (k - 2) : 0 }); if (k === 4) play('crash', null, t, 0.26, { wet: 0.4 }); },
    /* Une belle série qui casse a droit au grand drame ; sinon les moqueries tournent sans se répéter. */
    'answer-wrong': (t, d) => { if ((d.lost || 0) >= 3) { MOQUERIES.vu('drame'); return jokes.drame(t); } return jokes[MOQUERIES().i](t); },
    confetti: (t, d) => { if (!d.pluie) return harpe(t, [62, 66, 69, 74, 78], 0.2, 0.045); play('crash', null, t, 0.16, { wet: 0.5 }); harpe(t, [50, 57, 62, 66, 69, 74, 78, 81, 86], 0.42, 0.05); [86, 81, 90, 86].forEach((m, i) => piano(m, t + 0.55 + i * 0.17, 0.16, { d: 1, wet: 1 })); },
    /* Roulement, cymbale qui monte, et l'octave grave tombe avec la première question. */
    /* L'intro change d'une fois à l'autre : jamais deux fois la même de suite. Rend le temps à laisser avant la musique. */
    'quiz-start': (t) => { const x = INTROS(); x.joue(t); return x.d || 0.82; },
    'quiz-end': (t, d) => {
      const s = d.score ?? 1, son = d.son || (s >= 0.5 ? FINS().i : 'orchestre');
      /* Les fins enregistrées sont en majeur : elles saluent un résultat bon ou moyen, jamais un raté. */
      if (son !== 'orchestre') return void prise(son, t, son === 'fin-02' ? 1 : 1.3);
      if (s >= 0.8) { play('cymbale', null, t, 0.34, { off: 2.0, d: 1.25, sw: 0.95, r: 0.4 }); tutti(t, CADENCE[0], 0.62, 0.55, { cor: 0.28, tb: 0.26 }); tutti(t + 0.62, CADENCE[1], 0.7, 0.55, { cor: 0.32, tb: 0.3 }); tutti(t + 1.24, CADENCE[4], 0.85, 3, { cor: 0.42, tb: 0.5 }); play('crash', null, t + 1.24, 0.42); arco('violons', 78, t + 1.3, 0.24, 2.8, { a: 0.3 }); harpe(t + 1.35, [62, 66, 69, 74, 78, 81, 86], 0.34, 0.07); }
      else if (s >= 0.5) { tutti(t, CADENCE[0], 0.45, 0.8); tutti(t + 0.9, CADENCE[1], 0.45, 0.8); tutti(t + 1.8, [41, 57, 60, 65, 69], 0.42, 2.2, { gap: 0.08 }); }
      else { jokes.marche(t); jokes.basson(t + 2.5); }
    },
  };
  /* L'orchestre des réactions écrasait tout le reste : on le joue en retrait. */
  for (const n of ['answer-right', 'answer-wrong', 'quiz-end']) { const jouer = fx[n]; fx[n] = (...a) => { mx.doser(0.55); try { return jouer(...a); } finally { mx.doser(1); } }; }
  return fx;
}


/* ---------- Musique des QCM ---------- */
/* La boucle : l est sa durée, huit mesures à 4/4 ; un accord toutes les deux mesures, dont voici les basses.
   L'orchestre s'en tient à la basse et à sa quinte, pour ne jamais contredire le piano. */
const PISTE = { l: 27.42875, basses: [38, 33, 41, 42] };
/* Le nocturne de la correction, original, à 6/8. b : basse, f : quinte, n : neuvième, t : tierce, p : voix des violons. */
const ac = (b, f, n, t, ...p) => ({ b, f, n, t, p });
const Dm = ac(38, 45, 52, 53, 62, 69), Bb = ac(34, 41, 48, 50, 62, 65), F = ac(41, 48, 55, 57, 60, 69), C = ac(36, 43, 50, 52, 64, 67), Gm = ac(43, 50, 57, 58, 62, 70), A = ac(33, 40, 45, 49, 61, 69), CE = ac(40, 43, 50, 55, 64, 67);
const CALME = { clair: [F, CE, Dm, Bb, F, C, Bb, F], sombre: [Dm, Dm, Bb, Bb, F, C, Gm, A] };
/* Mélodie : par mesure, [croche, note, durée en croches]. */
const CHANT = {
  sombre: [[[0, 69, 3], [3, 74, 2]], [[0, 77, 2], [3, 74, 3]], [[0, 77, 3], [3, 74, 2]], [[0, 70, 6]], [[0, 69, 3], [3, 72, 2]], [[0, 76, 2], [3, 72, 3]], [[0, 74, 3], [3, 70, 3]], [[0, 69, 3], [3, 73, 3]]],
  clair: [[[0, 72, 3], [3, 77, 2]], [[0, 79, 2], [3, 76, 3]], [[0, 77, 3], [3, 74, 3]], [[0, 74, 2], [3, 70, 3]], [[0, 69, 3], [3, 72, 2]], [[0, 76, 3], [3, 79, 3]], [[0, 77, 3], [3, 74, 3]], [[0, 76, 3], [3, 72, 3]]],
};
const VOL = 0.42;
function music(mx, light = () => 0) {
  const { play, boucle, piano, arco, bus, live } = mx, to = 'mus', r = rng(Date.now() >>> 3);
  let on = false, mode = 'module', state = 'off', next = 0, step = 0, bar = 0, t0 = 0, idx = 0, total = 10, lvl = 0, E = 0.34, lum = 0, bright = false, piste = null, air = PISTES[0], fadeAt = Infinity;
  const fade = (v, t, tc) => { for (const { gain } of [bus.mus, bus.piste]) { gain.cancelScheduledValues(t); gain.setTargetAtTime(v, t, tc); } };
  const cut = (t, tail = 0.25) => { for (const n of live) if (n.to === to) { if (n.g) { n.g.gain.cancelScheduledValues(t); n.g.gain.setTargetAtTime(0, t, tail / 6); } n.s.stop(n.t > t ? n.t : Math.min(n.end, t + tail)); live.delete(n); } piste = null; };
  const human = () => 0.9 + 0.2 * r(), late = () => 0.007 * r();
  /* Examen blanc : deux heures de musique sans lasser. Les pistes de stress sont tirées selon leur note, 3 à 4 minutes chacune, jamais la même deux fois de suite ; toutes les deux pistes, une minute et demie de calme. On passe de l'une à l'autre en fondu, et sans orchestre. */
  const STRESS = tireur(PISTES.filter((p) => !p.r), r), REPOS = tireur(CALMES, r); let apres = null, fin = 0, joues = 0, presse = false, essais = 0;
  const annoncer = () => { apres = !presse && joues % 3 === 2 ? REPOS() : STRESS((p) => p !== air); charger(apres); };
  function enchainer(t) {
    if (!apres) annoncer(); if (!piste) t = Math.max(t, t0); /* le début de QCM finit de sonner */
    if (piste && !prete(apres)) { charger(apres); fin = t + 5; if (++essais < 4) return; const la = [...PISTES, ...CALMES].filter((p) => prete(p) && p !== air && !p.r); if (!la.length) return; apres = pioche(la, r); }
    const p = piste ? apres : air, calme = CALMES.includes(p), vieux = piste, avant = air;
    if (vieux) { vieux.g.gain.setTargetAtTime(0, t, 1.8); vieux.s.stop(t + 9); live.delete(vieux); }
    piste = boucle(p.i, t, 0, 0); if (!piste) return; piste.g.gain.cancelScheduledValues(t); piste.g.gain.setValueAtTime(0, t); piste.g.gain.linearRampToValueAtTime((calme ? 0.42 : 0.52) * p.g, t + (vieux ? 6 : 0.5));
    air = p; essais = 0; joues++; fin = t + (calme ? 90 : 190 + 50 * r());
    /* On ne garde pas en mémoire treize musiques décodées sur un téléphone. */
    if (avant !== p && avant !== PISTES[0]) { delete banque[avant.i]; delete demandes[avant.i]; }
    annoncer();
  }
  /* 0 : la boucle seule. 1 : un cœur qui bat. 2 : violoncelles. 3 : le cœur s'emballe, archets et timbales. 4 : cors et tambour. 5 : violons. */
  const tension = (t) => { if (state === 'final') return 4; return Math.floor(clamp(2.3 * Math.sqrt(lum) + clamp((t - t0) / 9, 0, 3) + (total > 3 && idx / total > 0.7 ? 0.7 : 0), 0, 5)); };
  const O = (o) => ({ to, ...o });
  /* Après la réponse, un nocturne : le piano reprend son souffle, clair si c'était juste, sombre sinon. */
  function calme(t) {
    if (step % 2) return; const i = bar % 8, ton = bright ? 'clair' : 'sombre', c = CALME[ton][i], e = step / 2, B = E * 6;
    if (e === 0) { piano(c.b, t, 0.3, O({ d: B * 1.1, r: 1.2 })); arco('celli', c.b < 38 ? c.b + 12 : c.b, t, 0.17, B, O({ a: 0.9, r: 1 })); if (lum > 0.15 || bar >= 8) c.p.forEach((m, j) => arco('violons', m, t, 0.1 + 0.08 * lum, B, O({ a: 1, r: 1, pan: -0.4 + 0.25 * j }))); }
    else piano([0, c.f, c.n + 12, c.t + 12, c.n + 12, c.f + 12][e], t + late() * 2, (e === 3 ? 0.24 : 0.16) * human(), O({ d: E * 3, r: 0.9 }));
    if (bar >= 2) for (const [p, m, d] of CHANT[ton][i]) if (p === e) piano(m, t + late() * 2, 0.36 * human(), O({ d: d * E * 1.2, r: 0.9 }));
  }
  function notes(t) {
    if (state === 'reading') return calme(t);
    if (air !== PISTES[0]) { if (step === 0) { const v = (0.56 + 0.05 * lvl) * air.g; if (piste) piste.g.gain.setTargetAtTime(v, t, 0.8); else piste = boucle(air.i, t, v, (bar % 8) * E * 8); } return; }
    const b = PISTE.basses[(bar % 8) >> 1], B = E * 16, neuf = step === 0 && bar % 2 === 0, haut = b < 38 ? b + 12 : b;
    if (step === 0) { const v = 0.56 + 0.05 * lvl; if (piste) piste.g.gain.setTargetAtTime(v, t, 0.8); else piste = boucle('qcm', t, v, (bar % 8) * E * 8); }
    /* Le battement grave : c'est lui qui serre le ventre. Il double quand la question traîne. */
    if (lvl >= 1) { const k = step % (lvl >= 3 ? 2 : 4); if (k === 0) play('tambour-doux', null, t, (0.3 + 0.06 * lvl) * human(), O()); if (k === 1 && lvl < 3) play('tambour-doux', null, t, 0.16, O()); }
    if (lvl >= 2 && neuf) { arco('celli', haut, t, 0.3 + 0.04 * lvl, B, O({ a: 0.6, pan: -0.15 })); arco('celli', haut + 7, t, 0.2 + 0.03 * lvl, B, O({ a: 0.9, pan: 0.2 })); }
    if (lvl >= 3) {
      play('spic', step === 3 || step === 6 ? haut + 7 : haut, t + late(), (step % 4 === 0 ? 0.48 : step % 2 ? 0.26 : 0.34) * human(), O({ d: 0.3, r: 0.15, pan: 0.25 }));
      if (neuf) { arco('basses', b < 36 ? b : b - 12 < 29 ? b : b - 12, t, 0.26, B, O({ a: 0.12 })); play('timbales', haut, t, 0.5, O()); } if (bar % 8 === 7 && step >= 4) play('timbales', 45, t, 0.12 + 0.07 * (step - 4), O());
    }
    if (lvl >= 4 && neuf) { arco('cors', haut, t, 0.42 + 0.06 * (lvl - 4), B, O({ a: 0.5, pan: 0.35 })); arco('cors', haut + 7, t + B / 2, 0.44, B / 2, O({ a: 0.6, pan: 0.25 })); play('tambour', null, t, 0.6, O()); }
    if (lvl >= 5 && neuf) { arco('violons', haut + 24, t, 0.2, B, O({ a: 1.2, pan: -0.4 })); arco('violons', haut + 31, t + B / 2, 0.16, B / 2, O({ a: 1, pan: -0.2 })); if (bar % 8 === 0 && bar) play('crash', null, t, 0.22, O()); }
  }
  const api = {
    get on() { return on; }, set air(p) { air = p || PISTES[0]; }, get air() { return air; }, get level() { return lvl; }, get state() { return state; }, get mode() { return mode; }, set total(n) { total = n; },
    start(t, d = {}) { on = true; mode = d.mode || 'module'; total = d.total || 10; idx = 0; bar = 0; apres = null; joues = 0; presse = false; api.question(t + (d.wait ?? 0.82), { index: 0 }); },
    question(t, d = {}) {
      if (!on) return; const again = d.index === idx && state === 'open'; idx = d.index ?? idx + 1; if (again || (mode === 'exam' && state !== 'off')) return;
      cut(t); state = 'open'; lum = clamp(light() || 0, 0, 1); t0 = t; next = t; step = 0; fade(VOL, t, 0.45);
      /* Une question sur deux entre par le milieu de la boucle, en fa : on n'entend pas dix fois la même première mesure. */
      bar = idx % 2 ? 4 : 0; if (air === PISTES[0] && mode !== 'exam') piano(PISTE.basses[bar >> 1] - 12, t, 0.08, O({ d: 3, r: 1 }));
      fadeAt = Infinity;
    },
    final(t) { if (!on || state === 'final') return; if (mode === 'exam') { if (!presse) { presse = true; apres = null; fin = t; } return; } cut(t, 1.5); state = 'final'; lum = clamp(light() || 0, 0, 1); t0 = t; next = t; step = 0; bar = 0; fadeAt = Infinity; fade(VOL * 0.7, t, 1.5); },
    /* Juste : l'orchestre s'efface sous l'accord. Raté : il se tait net, et la moquerie entre dans le silence. */
    answered(t, ok, wait = ok ? 1.9 : 2.6) { if (!on || mode === 'exam') return; cut(t, ok ? 0.7 : 0.2); fade(0, t, ok ? 0.16 : 0.025); api.nocturne(t + wait, ok); fadeAt = t + 60; },
    /* Raté, mais la question reste ouverte : la musique se tait le temps de la moquerie, puis reprend où elle en était. */
    duck(t, wait) { if (!on || mode === 'exam') return; fade(0, t, 0.03); for (const { gain } of [bus.mus, bus.piste]) gain.setTargetAtTime(VOL, t + wait, 0.6); },
    nocturne(t, clair) { on = true; lum = clamp(light() || 0, 0, 1); bright = clair; state = 'reading'; next = t; step = 0; bar = 0; fadeAt = Infinity; fade(VOL * 0.75, t - 0.1, 0.25); },
    /* La question n'est plus à l'écran : silence, jusqu'à son retour. */
    rest(t) { if (!on || state === 'quiet') return; cut(t, 1.4); fade(0, t, 0.4); state = 'quiet'; },
    stop(t, tc = 0.25) { if (!on) return; on = false; state = 'off'; cut(t, tc * 4); fade(0, t, tc); },
    /* Écrit la partition jusqu'à l'instant donné. */
    pump(until) {
      if (!on) return;
      if (mode === 'exam') { if (state !== 'quiet' && (!piste || until >= fin)) enchainer(Math.max(until - 0.2, mx.ctx.currentTime)); return; }
      while (next < until && state !== 'quiet') {
        const lit = state === 'reading'; if (step === 0) { lvl = tension(next); E = lit ? 0.46 : air.l / 64; } if (next > fadeAt) { fade(0, next, 2.5); cut(next, 10); state = 'quiet'; return; }
        /* La boucle n'attend pas : après un à-coup de la page, on saute les notes en retard au lieu de les lâcher d'un bloc. */
        if (next > mx.ctx.currentTime - 0.1 || step === 0) notes(next); next += lit ? E / 2 : E; step = (step + 1) % (lit ? 12 : 8); if (!step) bar++;
      }
    },
  };
  return api;
}

const CORE = { TOUCHES, GESTES, tireur, changerTouche, PISTES, CALMES, charger, SR, load, banque, mixer, effects, music };
if (typeof document === 'undefined' || typeof window === 'undefined') { globalThis.CCSON = CORE; return; }
window.CCSON = CORE;
if (window.CCSON_CATALOGUE) return;

/* ---------- Branchement sur la page ---------- */
const KEY = 'certifclaude.son', ETATS = ['tout', 'effets', 'muet'];
let etat = 'tout'; try { etat = ETATS.includes(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : 'tout'; } catch { /* stockage bloqué */ }
let mx, fx, mu, timer = 0, lastTap = 0, touched = 0, quiz = null; // quiz : la série en cours
const AC = window.AudioContext || window.webkitAudioContext;
function boot() {
  if (mx || !AC) return !!mx;
  try { mx = mixer(new AC({ latencyHint: 'interactive' })); } catch (e) { console.warn('Son indisponible :', e); return false; }
  fx = effects(mx); mu = music(mx, lumiere); preparerPiste(); return true;
}
/* La lumière de la ville, de 0 à 1 : l'interface l'écrit sur la page, sinon on compte les bonnes réponses gardées. */
function lumiere() {
  const l = parseFloat(document.documentElement.dataset.lumiere); if (l >= 0) return l;
  try { return Math.min(1, Object.values(JSON.parse(localStorage.getItem('certifclaude.v1')).q).filter((x) => x.last).length / 450); } catch { return 0; }
}
/* Les enregistrements arrivent après la page, en deux paquets : les notes des touches d'abord, pour les premiers clics, puis l'orchestre.
   On les décode au repos, et la table de mixage est prête avant le premier clic. */
let charge = null;
const prepare = () => (charge ??= new Promise((ok) => {
  const lis = async (n) => { await globalThis.CC.charge(n); await load(globalThis.CC.recu.get(n)); };
  const go = () => ok(lis('sons-touches').then(boot).then(() => lis('sons-orchestre')).then(boot).catch(() => { charge = null; /* hors ligne avant de les avoir reçus : on réessaiera au prochain geste */ }));
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 200)); document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', idle) : idle();
}));
if (AC && etat !== 'muet') prepare();
const now = () => mx.ctx.currentTime + 0.012;
/* Le navigateur n'autorise le son qu'après un geste : on ouvre l'audio au premier. */
function ready() { if (etat === 'muet' || !boot()) return false; prepare(); if (mx.ctx.state !== 'running') mx.ctx.resume(); return true; }
for (const ev of ['pointerdown', 'keydown']) document.addEventListener(ev, () => { const first = !touched; touched = Date.now(); if (ready() && first && quiz && etat === 'tout' && !mu.on) { launch(quiz); if (fin) mu.final(now()); } }, { capture: true, passive: true });

/* La question en cours est-elle à l'écran ? Sinon la musique se tait : on ne lit pas un cours sous pression. */
/* La question en cours attend-elle encore une réponse ? */
const ouverte = () => !!document.querySelector(document.querySelector('#jeu[open]') ? '#jeu .opt:not(:disabled)' : '#deck .opt:not(:disabled),#serie .opt:not(:disabled),#zone .opt:not(:disabled)');
const shown = () => { const q = document.querySelector('#jeu[open] .q') || document.querySelector('#deck .q,#serie .q,#zone .q'); if (!q) return false; const b = q.getBoundingClientRect(); return b.height > 0 && b.bottom > 90 && b.top < innerHeight - 90; };
let gone = 0, seenAt = 0, index = 0;
function loop() {
  if (!mu.on) { clearInterval(timer); timer = 0; return; }
  const c = Date.now();
  if (c - seenAt > 400) {
    seenAt = c; gone = shown() ? 0 : gone || c;
    if (mu.mode !== 'exam') {
      if (gone && c - gone > 900) { mu.rest(now()); away = true; } else if (!gone && away) { away = false; if (ouverte()) mu.question(now(), { index }); }
      else if (!gone && mu.state === 'open' && !ouverte()) mu.answered(now(), false, 0.3); /* « Montre-moi la réponse » */
    }
    if (c - touched > 240e3 && mu.mode !== 'exam') mu.rest(now());
  }
  mu.pump(mx.ctx.currentTime + 0.25);
}
let away = false;
/* La question posée dans une notion reste sans musique, pour ne pas lasser : seulement les réactions. */
const petit = () => !!document.querySelector('#deck') && !document.querySelector('#jeu[open]');
/* Les musiques tournent d'un QCM à l'autre, jamais deux fois la même de suite. La suivante se charge d'avance. */
/* La suivante est tirée et chargée bien avant de servir : la choisir au dernier moment retombait toujours sur la piste de la page. */
/* Deux tirages : l'examen blanc n'ouvre jamais sur un morceau crédité (r), et garde donc sa propre suite. */
const TIRAGES = { module: tireur(PISTES, Math.random, 'certifclaude.tirage.pistes'), exam: tireur(PISTES.filter((p) => !p.r), Math.random, 'certifclaude.tirage.examens') }, prochaine = {};
function preparerPiste(mode = 'module') { prochaine[mode] ??= TIRAGES[mode]((p) => p !== mu?.air); return charger(prochaine[mode]); }
function changerAir(mode) {
  const vieux = mu.air, dejaLa = preparerPiste(mode), p = prochaine[mode]; prochaine[mode] = null; mu.air = p;
  /* Pas encore chargée : la musique entre dès qu'elle arrive. Introuvable (pas de réseau) : une autre déjà prête, sinon celle de la page. */
  if (!prete(p)) dejaLa.then(() => { if (mu.air !== p) return; if (prete(p)) { /* sinon un long morceau attendrait sa mesure suivante, jusqu'à 12 s de silence */ if (mu.on && mu.state === 'open' && mu.mode !== 'exam') mu.question(now()); return; } const la = PISTES.filter((x) => prete(x) && (mode !== 'exam' || !x.r)), autres = la.filter((x) => x !== vieux); mu.air = pioche(autres.length ? autres : la); });
  /* Une musique décodée pèse lourd : on ne garde que celles qui vont servir. */
  if (vieux !== p && vieux !== PISTES[0] && !Object.values(prochaine).includes(vieux)) { delete banque[vieux.i]; delete demandes[vieux.i]; }
  preparerPiste(mode);
}
const playMusic = () => { if (!timer) timer = setInterval(loop, 40); loop(); };
const launch = (d) => { away = false; gone = 0; if (!mu.on) changerAir(d.mode === 'exam' ? 'exam' : 'module'); mu.start(now(), d); playMusic(); };

let fin = false, serie = 0, conf = 0, lastRight = 0, lastRain = 0, asked = 0;
function sound(name, d = {}) {
  /* On suit le QCM même en muet, pour que la musique reparte au bon endroit. */
  if (name === 'quiz-start') { quiz = petit() ? null : d; index = 0; } if (name === 'question') index = d.index ?? index + 1; if (name === 'quiz-end' || name === 'quiz-leave') quiz = null;
  fin = name === 'exam-final' || (fin && !name.startsWith('quiz')); const lost = serie; if (name === 'answer-right') serie = d.streak || serie + 1; if (name === 'answer-wrong') serie = 0;
  /* Avant le premier geste, le navigateur garderait les sons en réserve et les lâcherait d'un coup. */
  if (!touched || document.hidden || !ready()) return; const t = now(), tout = etat === 'tout', c = Date.now();
  if (name === 'quiz-start') {
    /* Un premier clic qui répond aussitôt n'a pas besoin de fanfare : on attend de voir si une réponse suit. */
    const id = ++asked; if (mu.on) { mu.total = d.total || 10; return; }
    /* La question surprise annonce son départ avant d'ouvrir sa fenêtre : c'est seulement maintenant qu'on sait si l'on est resté dans une leçon. */
    return void setTimeout(() => { if (petit()) quiz = null; else quiz ??= d; if (id !== asked || !quiz) return; const wait = fx['quiz-start'](now(), d); if (tout) launch({ wait, ...d }); }, 0);
  }
  /* Flash : on enchaîne vite, chaque question a sa propre musique. */
  if (name === 'question') { if (tout && quiz && !petit()) { if (mu.on && document.querySelector('#jeu[open]')) mu.stop(t, 0.08); if (!mu.on) launch({ ...quiz, wait: 0 }); mu.question(t, d); } return; }
  if (name === 'exam-final') { if (tout) { if (!mu.on) launch({ mode: 'exam', wait: 0 }); mu.final(t); } return; }
  if (name === 'answer-right' || name === 'answer-wrong') { asked++; const ok = name === 'answer-right'; if (ok) lastRight = c; const s = t + (ok ? 0.05 : 0.38), len = fx[name](s, { ...d, lost });
    if (ok) return mu.answered(t + 0.02, true, 1.9);
    /* La page ne ferme les réponses qu'après cet événement : on regarde juste après si la question se rejoue. */
    return void setTimeout(() => {
      const w = 0.4 + len; if (!ouverte()) return mu.answered(now(), false, w); if (!tout) return;
      if (mu.on && mu.state === 'open') mu.duck(now(), w); else if (mu.on) mu.question(now() + w, { index }); else if (!petit()) launch({ ...(quiz || { total: 10 }), wait: w });
    }, 0); }
  if (name === 'quiz-end') { mu.stop(t, 0.08); titre = 'Final'; } if (name === 'quiz-leave') return mu.stop(t, 0.4);
  /* La fenêtre s'allume et les confettis partent après l'accord, pas dessus. */
  if (name === 'window') return fx.window(t + (c - lastRight < 300 ? 0.7 : 0));
  if (name === 'confetti') {
    if (conf++) return; return void setTimeout(() => { const right = Date.now() - lastRight < 300, pluie = conf > 1 || (!right && Date.now() - lastRain > 8000); conf = 0; if (pluie) lastRain = Date.now(); fx.confetti(now() + (right ? 0.3 : 0), { pluie }); }, 0);
  }
  if (Object.hasOwn(fx, name) && typeof fx[name] === 'function') fx[name](t, d);
}
const FORTS = new Set(['door', 'flip', 'quiz-start', 'quiz-end']); let forts = 0;
document.addEventListener('cc:sfx', (ev) => { const { name, ...d } = ev.detail || {}; if (!name) return; if (FORTS.has(name)) forts++; sound(name, d); });

/* La piste suivante se charge dès qu'on arrive sur une page de grand QCM. */
window.addEventListener('hashchange', () => { if (mx && etat === 'tout' && /seance|examen|passer/.test(location.hash)) preparerPiste(/examen|passer/.test(location.hash) ? 'exam' : 'module'); });
window.addEventListener('hashchange', () => changerTouche());
/* On entre dans un bâtiment : une leçon, le Raclette Palace, ou la série de cartes d'une leçon. */
const BATIMENT = /#\/(raclette-palace|(m\/|flashcards\/(?!serie))[\w-]+)/;
window.addEventListener('hashchange', (ev) => { const a = BATIMENT.exec(ev.oldURL || '')?.[0], b = BATIMENT.exec(ev.newURL || '')?.[0]; if (b && a !== b) { forts++; sound('entree'); } });
window.addEventListener('hashchange', () => { if (mu?.on && !quiz) mu.stop(now(), 0.4); });

/* Les clics ordinaires, reconnus à ce qu'on touche. data-sfx="none" rend muet, data-sfx="flip" force un son. */
document.addEventListener('click', (ev) => {
  /* Le lien qui mène à un bâtiment se tait : c'est la porte qu'on entend. */
  if (ev.target.closest?.('a[href]') && BATIMENT.test(ev.target.closest('a[href]').getAttribute('href'))) return;
  const el = ev.target.closest?.('button,a[href],summary,[role=button],[role=radio],[role=checkbox],[data-sfx],input[type=checkbox],input[type=radio]'); if (!el || el.disabled || el.id === 'son') return;
  const want = el.closest('[data-sfx]')?.dataset.sfx; if (want === 'none' || Date.now() - lastTap < 25) return; lastTap = Date.now();
  if (want) return sound(want);
  const role = el.getAttribute('role');
  if (role === 'radio' || role === 'checkbox') { const all = [...(el.closest('[role=radiogroup],[role=group]') || el.parentNode).querySelectorAll('[role=radio],[role=checkbox]')]; return sound('option', { index: Math.max(0, all.indexOf(el)) }); }
  const name = el.tagName === 'SUMMARY' ? (el.parentNode.open ? 'close' : 'open') : el.classList.contains('pri') ? 'primary' : el.tagName === 'A' ? 'nav' : 'tap';
  /* Une porte ou une carte a déjà son bruit : le clic ordinaire s'efface devant lui. */
  const n = forts; setTimeout(() => { if (n === forts) sound(name); }, 0);
}, true);

document.addEventListener('visibilitychange', () => { if (!mx) return; if (document.hidden) mx.ctx.suspend(); else if (etat !== 'muet') { mx.ctx.resume(); if (fin && mu.on) mu.final(now()); } });

/* Un seul bouton, trois états : tout, sans musique, muet. */
const HP = '<path d="M3.5 9.5v5h3.3l4.7 4v-13l-4.7 4z"/>';
const ICONE = { tout: HP + '<path d="M15 9.3a4 4 0 0 1 0 5.4M18 6.3a8 8 0 0 1 0 11.4"/>', effets: HP + '<path d="M15 9.3a4 4 0 0 1 0 5.4"/>', muet: HP + '<path d="M15.5 9.5l5 5m0-5l-5 5"/>' };
const DIT = { tout: 'sons et musique', effets: 'sons sans musique', muet: 'muet' };
const b = document.createElement('button'); b.id = 'son'; b.type = 'button'; b.className = 'btn sm ghost ic';
const dit = document.createElement('span'); dit.className = 'son-dit'; dit.setAttribute('role', 'status');
let quiet = 0;
const face = () => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONE[etat]}</svg>`; b.setAttribute('aria-label', `Son : ${DIT[etat]}. Changer`); b.title = `Son : ${DIT[etat]}. Piano : Salamander Grand Piano, Alexander Holm, CC BY 3.0. Autres instruments des touches : FluidR3_GM, CC BY 3.0. Musique des QCM : générée par IA avec Soundza`; };
b.onclick = () => {
  etat = ETATS[(ETATS.indexOf(etat) + 1) % 3]; try { localStorage.setItem(KEY, etat); } catch { /* stockage bloqué */ }
  if (etat === 'muet') { if (mx) { mu.stop(now(), 0.02); setTimeout(() => etat === 'muet' && mx.ctx.suspend(), 180); } }
  else if (ready()) { if (etat === 'effets') mu.stop(now(), 0.15); else if (quiz) { launch({ ...quiz, wait: 0 }); if (fin) mu.final(now()); else mu.question(now(), { index }); } fx.primary(now()); }
  face(); dit.textContent = DIT[etat][0].toUpperCase() + DIT[etat].slice(1); dit.classList.add('la'); clearTimeout(quiet); quiet = setTimeout(() => dit.classList.remove('la'), 1600);
};
face(); document.getElementById('sound-slot')?.append(b, dit);

/* Tout en bas de la page, le nom de la dernière musique entendue, pour pouvoir en parler. */
let titre = '';
const air = document.createElement('p'); air.className = 'air'; air.hidden = true; document.getElementById('main')?.after(air);
setInterval(() => {
  if (mu?.on && (mu.state === 'open' || mu.state === 'final')) titre = mu.air.r ? `${mu.air.n}, ${mu.air.r}` : mu.air.n; else if (mu?.on && mu.state === 'reading') titre = 'Nocturne';
  const x = titre && `♪ Musique : ${titre}`; if (air.textContent !== x) { air.textContent = x; air.hidden = !x; }
}, 500);
})();
