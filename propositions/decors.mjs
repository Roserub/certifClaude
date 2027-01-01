// Captures des décors proposés (propositions/decors/*.js), posés sur la page d'une leçon voisine, la vidéo remplacée par un cadre sombre.
//   node propositions/decors.mjs <dossier>
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const dossier = process.argv[2] || '.cache/propositions'; fs.mkdirSync(dossier, { recursive: true });
const ESSAIS = [['traces', 'monitoring', 'Analyser des traces à grande échelle'], ['valeur', 'architecture-valeur', 'Choisir par la valeur']];
const url = 'file://' + path.resolve('index.html'), b = await pw.chromium.launch(); let bad = 0;
for (const [nom, w, h, dpr] of [['pc', 1920, 1080, 1], ['portable', 1366, 768, 1], ['tel', 390, 844, 2]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: 'reduce' });
  const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}'));
  for (const [id, voisine, titre] of ESSAIS) {
    await p.goto('about:blank'); await p.goto(url); await p.waitForTimeout(100);
    await p.addScriptTag({ content: fs.readFileSync(`propositions/decors/${id}.js`, 'utf8') });
    await p.evaluate(([id, voisine]) => { DECORS[voisine] = DECORS['essai-' + id]; location.hash = '#/m/' + voisine; }, [id, voisine]);
    await p.waitForSelector('.decor', { timeout: 8000 }); await p.waitForTimeout(700);
    await p.evaluate((titre) => { const t = document.querySelector('.decor h1'); if (t) t.textContent = titre; for (const s of document.querySelectorAll('.decor .lead,.decor .metas,.choix')) s.style.visibility = 'hidden'; }, titre);
    await p.addStyleTag({ content: '.decor>.video{position:relative}.decor>.video>*{visibility:hidden!important}.decor>.video::after{content:"vidéo";position:absolute;inset:0;border-radius:18px;background:#0c0718;box-shadow:0 0 0 7px #1a0b2e,0 0 0 13px #c98a26;display:grid;place-items:center;color:#554a70;font-size:24px}header,nav{visibility:hidden!important}' });
    await (await p.$('.decor')).screenshot({ path: `${dossier}/decor-${id}-${nom}.png` });
    if (err.length) { bad++; console.log(id, nom, 'ERREUR', err.splice(0).join(' | ')); }
  }
  await p.close();
}
await b.close(); console.log(bad ? 'erreurs' : 'ok', dossier); process.exit(bad ? 1 : 0);
