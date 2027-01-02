// Captures d'un ou plusieurs décors de leçon, la vidéo remplacée par un cadre sombre à sa place.
//   node tools/decors-shots.mjs <dossier> [id…]     (sans id : toutes les leçons)
// Charge src/decors/<id>.js par-dessus la page construite : pas besoin de reconstruire après une retouche.
// Écrit <id>-pc.png (1920 de large), <id>-portable.png (1366) et <id>-tel.png (390), et affiche les zones masquées.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const [dossier, ...ids] = process.argv.slice(2);
const tous = JSON.parse(fs.readFileSync('content/parts.json')).flatMap((p) => p.modules);
fs.mkdirSync(dossier, { recursive: true });
const url = 'file://' + path.resolve('index.html');
const b = await pw.chromium.launch(); let bad = 0;
for (const [nom, w, h, dpr] of [['pc', 1920, 1080, 1], ['portable', 1366, 768, 1], ['tel', 390, 844, 2]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: 'reduce' });
  const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}'));
  for (const id of ids.length ? ids : tous) {
    await p.goto('about:blank'); await p.goto(url); await p.waitForTimeout(100);
    const f = `src/decors/${id}.js`;
    if (fs.existsSync(f)) await p.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
    await p.evaluate((x) => { location.hash = '#/m/' + x; }, id);
    await p.waitForSelector('.decor', { timeout: 8000 }); await p.waitForTimeout(700);
    await p.addStyleTag({ content: '.decor>.video{position:relative}.decor>.video>*{visibility:hidden!important}.decor>.video::after{content:"vidéo";position:absolute;inset:0;border-radius:18px;background:#0c0718;box-shadow:0 0 0 7px #1a0b2e,0 0 0 13px #c98a26;display:grid;place-items:center;color:#554a70;font-size:24px}header,nav{visibility:hidden!important}' });
    const z = await p.evaluate(() => { const d = document.querySelector('.decor').getBoundingClientRect(); const r = (s) => { const e = document.querySelector('.decor ' + s); if (!e) return null; const x = e.getBoundingClientRect(); return [Math.round(x.left - d.left), Math.round(x.top - d.top), Math.round(x.width), Math.round(x.height)]; }; return { decor: [Math.round(d.width), Math.round(d.height)], titre: r('.tete>div:first-child'), batiment: r('.d-bat img'), video: r('.video'), personnages: r('.d-gens') }; });
    await (await p.$('.decor')).screenshot({ path: `${dossier}/${id}-${nom}.png` });
    console.log(id, nom, JSON.stringify(z));
    if (err.length) { bad++; console.log(id, nom, 'ERREUR', err.splice(0).join(' | ')); }
  }
  await p.close();
}
await b.close(); process.exit(bad ? 1 : 0);
