// Aperçu d'un module avec le vrai style : node tools/preview.mjs <id> [largeur] [light|dark]
// Écrit /tmp/preview/<id>/NN.png (tranches de 1 600 px) et un détail par schéma dg-N.png.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { parseModule, renderBody } from './md.mjs';
import { css, wrapSections } from './build.mjs';
const require = createRequire('/usr/lib/node_modules/'); let pw; try { pw = require('playwright'); } catch { pw = createRequire(process.env.NODE_PATH + '/')('playwright'); }
const [id, width = '820', theme = 'light'] = process.argv.slice(2);
const { meta, body } = parseModule(fs.readFileSync(`content/modules/${id}.md`, 'utf8'));
const { html } = await renderBody(body, console.log, `${id}--`);
const out = `/tmp/preview/${id}`; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/page.html`, `<!doctype html><html lang="fr" data-theme="${theme}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>${css()}</style><main><article class="page"><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>${wrapSections(html)}</article></main></html>`);
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: +width, height: 1600 } });
await p.goto(`file://${out}/page.html`); await p.evaluate(() => document.fonts.ready);
const h = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0, i = 0; y < h; y += 1600, i++) await p.screenshot({ path: `${out}/${String(i).padStart(2, '0')}.png`, fullPage: true, clip: { x: 0, y, width: +width, height: Math.min(1600, h - y) } });
const d = await p.$$('figure.dg'); for (let i = 0; i < d.length; i++) await d[i].screenshot({ path: `${out}/dg-${i + 1}.png` });
await b.close(); console.log(`${out} : ${Math.ceil(h / 1600)} tranches, ${d.length} schémas`);
