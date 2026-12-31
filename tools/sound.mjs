// Contrôle du son : calcule chaque bruitage et 40 s de musique hors ligne, dans Chromium.
// Échoue si un son est muet, sature ou contient une valeur invalide. node tools/sound.mjs [dossier] écrit aussi des WAV à écouter.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { sons } from './build.mjs';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const dir = process.argv[2]; if (dir) fs.mkdirSync(dir, { recursive: true });
const b = await pw.chromium.launch(), p = await b.newPage(); await p.addScriptTag({ path: 'src/sound.js' }); await p.evaluate((x) => window.CCSON.load(JSON.parse(x)), sons());
const res = await p.evaluate(async (keep) => {
  const { SR, mixer, effects, music } = window.CCSON, names = Object.keys(effects(mixer(new OfflineAudioContext(2, SR, SR)))).filter((k) => k !== 'jokes');
  const mixer2 = () => { const m = mixer(new OfflineAudioContext(2, SR, SR)); effects(m); return m; };
  const jobs = names.map((n) => [n, n === 'quiz-end' ? 6 : 4, (f) => f[n](0.02, {})]);
  for (const j of Object.keys(effects(mixer(new OfflineAudioContext(2, SR, SR))).jokes)) jobs.push(['moquerie-' + j, 4, (f) => f.jokes[j](0.02)]);
  jobs.push(['serie-de-5', 5, (f) => f['answer-right'](0.02, { streak: 5 })], ['confettis-pluie', 4, (f) => f.confetti(0.02, { pluie: true })], ['fin-moyenne', 6, (f) => f['quiz-end'](0.02, { score: 0.6 })], ['fin-ratee', 6, (f) => f['quiz-end'](0.02, { score: 0.1 })]);
  for (const [n, l] of [['nuit', 0], ['aube', 0.3], ['lumiere', 1]]) jobs.push(['musique-' + n, 45, (f, m) => { m.start(0, { total: 100, wait: 0 }); for (let t = 0; t < 45; t += 0.1) m.pump(t + 0.25); }, l]);
  jobs.push(['nocturne-clair', 45, (f, m) => { m.nocturne(0.2, true); for (let t = 0; t < 45; t += 0.1) m.pump(t + 0.25); }, 0.5]);
  for (const n of ['juste-02', 'juste-10', 'fin-02', 'fin-06', 'fin-09', 'fin-10', 'fin-11', 'fin-12', 'fin-13']) jobs.push([n, 4, (f) => f[n.startsWith('juste') ? 'answer-right' : 'quiz-end'](0.02, { son: n, score: 1 })]);
  for (const x of mixer2().intros) jobs.push(['debut-' + x.n, 4, (f, m, mx) => mx.intros.find((y) => y.n === x.n).joue(0.02)]);
  /* La carte son n'est pas toujours à 44,1 kHz : la table de mixage doit se monter à toutes les fréquences courantes. */
  for (const hz of [48000, 96000]) { const c = new OfflineAudioContext(2, hz, hz); effects(mixer(c)).tap(0.02, {}); const d = (await c.startRendering()).getChannelData(0); if (!d.some((v) => Math.abs(v) > 0.008)) throw new Error(`muet à ${hz} Hz`); }
  return Promise.all(jobs.map(async ([n, sec, go, l = 0]) => {
    const c = new OfflineAudioContext(2, SR * sec, SR), mx = mixer(c); go(effects(mx), music(mx, () => l), mx); const r = await c.startRendering(), L = r.getChannelData(0), R = r.getChannelData(1);
    let peak = 0, bad = 0; const pcm = keep ? new Int16Array(L.length * 2) : null; for (let i = 0; i < L.length; i++) { for (const x of [L[i], R[i]]) { if (!Number.isFinite(x)) bad++; peak = Math.max(peak, Math.abs(x)); } if (pcm) { pcm[2 * i] = L[i] * 32767; pcm[2 * i + 1] = R[i] * 32767; } }
    let s = ''; if (pcm) { const u = new Uint8Array(pcm.buffer); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); s = btoa(s); }
    return { n, peak, bad, s };
  }));
}, !!dir);
/* Les tirages suivent les notes : 60, 38 et 2 fois sur 100, sans jamais un son écarté ni deux fois le même de suite. */
const parts = await p.evaluate(() => { const { PISTES, tireur } = window.CCSON, t = tireur(PISTES), n = { 3: 0, 4: 0, 5: 0 }; let avant = null, bis = 0; for (let i = 0; i < 20000; i++) { const x = t(); n[x.e]++; if (x === avant) bis++; avant = x; } return { n, bis }; });
await b.close(); let ko = 0;
const pc = (e) => (parts.n[e] / 200).toFixed(1); console.log(`tirage des musiques : 5 sur 5 ${pc(5)} %, 4 sur 5 ${pc(4)} %, 3 sur 5 ${pc(3)} %, ${parts.bis} répétition`); if (Math.abs(pc(5) - 60) > 2 || Math.abs(pc(4) - 38) > 2 || Math.abs(pc(3) - 2) > 0.8 || parts.bis) { ko++; console.log('tirage : mauvaises proportions'); }
/* Chaque musique a son fichier, gardé pour le hors-ligne, et aucun fichier ne traîne. */
globalThis.eval(fs.readFileSync('src/sound.js', 'utf8')); const ici = new Set(fs.readdirSync('src/sons').filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4))), sw = fs.readFileSync('sw.js', 'utf8');
const loin = [...globalThis.CCSON.PISTES, ...globalThis.CCSON.CALMES].map((x) => x.i).filter((i) => i !== 'qcm'), page = JSON.parse(fs.readFileSync('src/sons/index.json', 'utf8')).map((x) => x.f);
for (const i of loin) if (!ici.has(i) || !sw.includes(`'${i.slice(4)}'`)) { ko++; console.log(`${i} : fichier absent, ou oublié dans sw.js`); } for (const f of ici) if (!loin.includes(f) && !page.includes(f)) { ko++; console.log(`${f} : fichier inutilisé`); }
for (const { n, peak, bad, s } of res) {
  const err = bad ? 'valeurs invalides' : peak > 0.98 ? 'sature' : peak < 0.008 ? 'muet' : ''; if (err) { ko++; console.log(`${n} : ${err} (crête ${peak.toFixed(2)})`); }
  if (dir) { const d = Buffer.from(s, 'base64'), h = Buffer.alloc(44); h.write('RIFF'); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(176400, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40); fs.writeFileSync(`${dir}/${n}.wav`, Buffer.concat([h, d])); }
}
console.log(ko ? `${ko} son(s) à corriger` : `${res.length} sons corrects`); process.exit(ko ? 1 : 0);
