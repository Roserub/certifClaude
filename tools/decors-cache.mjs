// La vidéo est une zone interdite : ce que le décor dessine derrière elle ne se voit pas.
//   node tools/decors-cache.mjs [id…] [--vues=<dossier>]
// Pour chaque leçon et chaque largeur, liste les formes qui passent sous la vidéo (le fond, qui couvre presque toute la largeur, ne compte pas).
// Les coordonnées sont celles du viewBox du calque. Avec --vues, écrit aussi les captures, la vidéo en rose translucide.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const args = process.argv.slice(2), vues = args.find((a) => a.startsWith('--vues='))?.slice(7), ids = args.filter((a) => !a.startsWith('--'));
const tous = JSON.parse(fs.readFileSync('content/parts.json')).flatMap((p) => p.modules);
const url = 'file://' + path.resolve('index.html'), b = await pw.chromium.launch();
if (vues) fs.mkdirSync(vues, { recursive: true });
const bilan = {};
for (const [w, h] of [[1280, 650], [1536, 730], [1920, 950], [2560, 1300], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}'));
  for (const id of ids.length ? ids : tous) {
    await p.goto('about:blank'); await p.goto(url); await p.waitForTimeout(80);
    const f = `src/decors/${id}.js`; if (fs.existsSync(f)) await p.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
    await p.evaluate((x) => { location.hash = '#/m/' + x; }, id); await p.waitForSelector('.decor .vp', { timeout: 8000 }); await p.waitForTimeout(250);
    const caches = await p.evaluate(() => {
      const v = document.querySelector('.decor .vp').getBoundingClientRect(), V = { l: v.left - 14, t: v.top - 14, r: v.right + 14, b: v.bottom + 14 }, W = innerWidth, out = [];
      for (const s of document.querySelectorAll('.d-art>svg')) {
        if (!s.getClientRects().length || getComputedStyle(s).display === 'none') continue;
        const inv = s.getScreenCTM()?.inverse(); if (!inv) continue;
        for (const el of s.querySelectorAll('path,rect,circle,ellipse,text,polygon,line,polyline')) {
          if (el.closest('defs')) continue; const c = getComputedStyle(el); if (c.display === 'none' || c.visibility === 'hidden') continue;
          let op = 1; for (let n = el; n && n !== s; n = n.parentElement) op *= +getComputedStyle(n).opacity;
          const r = el.getBoundingClientRect(); if (op < 0.3 || r.width * r.height < 100 || r.width > W * 0.6 || r.height > (V.b - V.t) * 1.1) continue;
          if (c.fill.startsWith('url') && r.width > 250) continue;
          const x = Math.max(0, Math.min(r.right, V.r) - Math.max(r.left, V.l)), y = Math.max(0, Math.min(r.bottom, V.b) - Math.max(r.top, V.t)), part = (x * y) / (r.width * r.height);
          if (part < 0.12 || x < 6 || y < 6) continue;
          const a = new DOMPoint(r.left, r.top).matrixTransform(inv), z = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
          out.push({ calque: s.getAttribute('class').slice(2), boite: [a.x, a.y, z.x, z.y].map(Math.round), part: Math.round(part * 100), aire: Math.round(x * y) });
        }
      }
      return { out, video: [V.l, V.t, V.r, V.b].map(Math.round) };
    });
    const aire = caches.out.reduce((s, c) => s + c.aire, 0);
    ((bilan[id] ||= {}))[w] = { n: caches.out.length, aire, video: caches.video, formes: caches.out.sort((a, c) => c.aire - a.aire).slice(0, 12) };
    if (vues) { await p.addStyleTag({ content: '.decor>.video>*{visibility:hidden!important}.decor .vp{visibility:visible!important;background:#ff2d9555!important;box-shadow:0 0 0 13px #ff2d9555!important}.decor .vp>*{visibility:hidden!important}.choix{display:none!important}' }); await (await p.$('.decor')).screenshot({ path: `${vues}/${id}-${w}.png` }); }
  }
  await p.close();
}
await b.close();
if (ids.length) for (const [id, r] of Object.entries(bilan)) for (const [w, x] of Object.entries(r)) { console.log(`${id} ${w}px : ${x.n} forme(s) sous la vidéo`); for (const f of x.formes) console.log(`    calque ${f.calque} viewBox [${f.boite}] cachée à ${f.part} %`); }
else { for (const [id, r] of Object.entries(bilan)) console.log(id.padEnd(28), Object.entries(r).map(([w, x]) => `${w}:${x.n}`).join('  ')); const t = {}; for (const r of Object.values(bilan)) for (const [w, x] of Object.entries(r)) t[w] = (t[w] || 0) + x.n; console.log('total', JSON.stringify(t)); }
