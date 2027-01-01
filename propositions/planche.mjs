// Planche des bâtiments proposés (propositions/batiments.js), allumés et au clair de lune.
//   node propositions/planche.mjs <dossier>
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const dossier = process.argv[2] || '.cache/propositions'; fs.mkdirSync(dossier, { recursive: true });
const b = await pw.chromium.launch(), p = await b.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 2 });
const err = []; p.on('pageerror', (e) => err.push(e.message));
await p.goto('file://' + path.resolve('index.html')); await p.waitForTimeout(400);
await p.addScriptTag({ content: fs.readFileSync('propositions/batiments.js', 'utf8') });
const TITRES = { traces: '« Analyser des traces à grande échelle »', valeur: '« Choisir par la valeur »' };
for (const lecon of Object.keys(TITRES)) {
  await p.evaluate(([lecon, titre]) => {
    const L = PROPOSITIONS.filter((x) => x.lecon === lecon);
    const carte = (x, i) => { const [nuit, jour] = [0, 1].map((k) => BATIMENTS.photo(x.plan, k, 3)); return `<figure><div><img src="${jour.url}" style="height:${Math.round(jour.h * 1.12)}px"><img src="${nuit.url}" style="height:${Math.round(nuit.h * .6)}px" class="n"></div><figcaption><b>${i + 1}.</b> ${x.nom}</figcaption></figure>`; };
    document.documentElement.innerHTML = `<body style="margin:0;background:linear-gradient(#150a33,#2a1256 55%,#4b1a55);font-family:system-ui,sans-serif;color:#ffe9a8"><style>h1{margin:0;padding:26px 40px 0;font-size:30px}p{margin:4px 40px 0;color:#cbb8e8;font-size:18px}.r{display:flex;justify-content:space-around;align-items:flex-end;padding:24px 10px 34px}figure{margin:0;text-align:center}figure div{display:flex;align-items:flex-end;gap:6px;justify-content:center}.n{opacity:.95}figcaption{margin-top:14px;font-size:24px}</style><div id="pl" style="width:1500px"><h1>${titre}</h1><p>Chaque bâtiment allumé, et en petit tel qu'il est avant d'être gagné.</p><div class="r">${L.map(carte).join('')}</div></div></body>`;
  }, [lecon, TITRES[lecon]]);
  await p.waitForTimeout(300);
  await (await p.$('#pl')).screenshot({ path: `${dossier}/batiments-${lecon}.png` });
  await p.goto('file://' + path.resolve('index.html')); await p.waitForTimeout(300);
  await p.addScriptTag({ content: fs.readFileSync('propositions/batiments.js', 'utf8') });
}
await b.close(); if (err.length) { console.log('ERREUR', err.join(' | ')); process.exit(1); } console.log('ok', dossier);
