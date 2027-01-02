// Test de fumée dans un vrai navigateur : toutes les pages, sans erreur ni débordement horizontal.
// « smoke.mjs 0/4 » ne prend qu'une page sur quatre : quatre parts lancées ensemble couvrent tout, plus vite.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const pw = createRequire((process.env.NODE_PATH || '/opt/node22/lib/node_modules') + '/')('playwright');
const url = 'file://' + path.resolve('index.html'); const mods = JSON.parse(fs.readFileSync('content/parts.json')).flatMap((p) => p.modules);
const b = await pw.chromium.launch(); let bad = 0; const [part, parts] = (process.argv[2] || '0/1').split('/').map(Number);
// Animations coupées pour mesurer des positions stables, les deux largeurs en parallèle.
await Promise.all([[1360, 900], [390, 844]].map(async ([w, hgt]) => {
  const p = await b.newPage({ viewport: { width: w, height: hgt }, reducedMotion: 'reduce' }); const err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
  /* Sans l'hôtel allumé, chaque leçon ramène en ville, sur le Raclette Palace : on le vérifie, puis on l'allume pour voir les leçons. */
  await p.goto(url + '#/m/' + mods[part]); await p.waitForTimeout(400); if (!/#\/$/.test(p.url()) || !/Celui-là en premier.*Raclette Palace/.test(await p.textContent('.etiq'))) { bad++; console.log(w, 'leçon ouverte avant le Raclette Palace'); }
  await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}'));
  /* À froid, chaque page qui a des données à part va les chercher toute seule. */
  for (const r of ['m/' + mods[part], 'fiches', 'glossaire', 'flashcards', 'raclette-palace']) {
    await p.goto('about:blank'); await p.goto(url + '#/' + r); const la = await p.waitForFunction(() => document.querySelector('main h1'), null, { timeout: 8000 }).then(() => true, () => false);
    if (!la || err.length) { bad++; console.log(w, r, 'ne se charge pas à froid', err.splice(0).join(' | ')); }
  }
  await p.goto('about:blank'); await p.goto(url); await p.evaluate(() => CC.tout());
  for (const r of ['', 'examen', 'programme', 'examens-blancs', 'seance', 'entrainement', 'flashcards', 'flashcards/serie', 'flashcards/modeles', 'fiches', 'glossaire', 'progression', 'raclette-palace', ...mods.map((m) => 'm/' + m)].filter((_, i) => i % parts === part)) {
    await p.evaluate((x) => { location.hash = '#/' + x; }, r); await p.waitForTimeout(60); if (r.startsWith('m/')) { await p.evaluate(() => document.querySelector('#tout').getAttribute('data-on') || document.querySelector('.cours[hidden]') || document.querySelector('.cours section:not([hidden])') || document.querySelector('#tout').click()); await p.waitForTimeout(40); }
    const s = await p.evaluate(() => ({ h: document.querySelector('main h1')?.textContent, over: Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('main > *, .mod > *, #body > section, .q')].map((x) => x.getBoundingClientRect().right - innerWidth)), labs: [...document.querySelectorAll('.lab')].filter((l) => !l.children.length || l.querySelector('noscript')).length,
      dead: [...document.querySelectorAll('main a[href^="#/m/"]')].filter((a) => { const [, , id, an] = a.getAttribute('href').split('/'); const t = document.getElementById('m-' + id); return !t || (an && an !== 'qcm' && !t.content.getElementById(id + '--' + an)); }).map((a) => a.getAttribute('href')) }));
    if (!s.h || /introuvable/.test(s.h) || s.over > 1 || s.labs || s.dead.length || err.length) { bad++; console.log(w, r || 'accueil', JSON.stringify(s), err.splice(0).join(' | ')); }
    /* Sur téléphone, une leçon a trois volets : un seul affiché à la fois, et aucun ne déborde. */
    if (w < 700 && r.startsWith('m/')) { const v = await p.evaluate(() => [...document.querySelectorAll('.volets button')].map((x) => { x.click(); const vu = (s) => [...document.querySelectorAll(s)].some((y) => y.getClientRects().length); return { v: x.dataset.v, seul: [vu('.mod > .lecon, .mod > .cours'), vu('.mod > .retourne'), vu('.mod > .jeu')].filter(Boolean).length === 1, over: Math.round(document.documentElement.scrollWidth - innerWidth) }; })); const mal = v.filter((x) => !x.seul || x.over > 1); if (mal.length) { bad++; console.log(w, r, 'volets', JSON.stringify(mal)); } }
  }
  await p.close();
}));
/* Les personnages des vidéos bougent : une règle faite pour un décor immobile ne doit pas les figer. */
if (!part) {
  const p = await b.newPage(); await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}'));
  for (const r of ['raclette-palace', 'm/intro']) {
    await p.goto('about:blank'); await p.goto(url + '#/' + r); await p.waitForSelector('.vp');
    /* Un film ne dessine ses personnages qu'à leur plan : on avance dans la vidéo jusqu'à en trouver un. */
    let figes = null;
    for (let i = 0; i <= 30 && figes === null; i++) {
      if (i) await p.$eval('.vp .v-ligne input', (c, i) => { c.value = (c.max * (i - 0.5)) / 30; c.dispatchEvent(new Event('input', { bubbles: true })); }, i);
      await p.waitForTimeout(80);
      const l = await p.$$eval('.vp .bonhomme', (l) => l.map((x) => getComputedStyle(x).animationName === 'none'));
      if (l.length) figes = l.filter(Boolean).length;
    }
    if (figes !== 0) { bad++; console.log(r, figes === null ? 'aucun personnage trouvé' : `${figes} personnages figés`, 'dans la vidéo'); }
  }
  await p.close();
}
/* Installer en application : la section de l'accueil et la carte du menu n'apparaissent que si le navigateur le permet, et partent une fois l'application installée. */
if (!part) {
  const p = await b.newPage(); await p.goto(url); await p.waitForSelector('section.installe', { state: 'attached' });
  const vus = () => p.$$eval('[data-inst]', (l) => l.filter((x) => getComputedStyle(x).display !== 'none').length);
  const avant = await vus(); await p.evaluate(() => { const x = new Event('beforeinstallprompt'); x.prompt = () => {}; x.userChoice = Promise.resolve({}); dispatchEvent(x); });
  const pendant = await vus(); await p.evaluate(() => dispatchEvent(new Event('appinstalled')));
  if ([avant, pendant, await vus()].join() !== '0,2,0') { bad++; console.log('installation : blocs affichés avant, pendant, après', avant, pendant, await vus()); }
  await p.close();
}
/* Un schéma de leçon reste à sa place dans son cadre : une classe réutilisée ailleurs (« pc », « tel ») l'avait sorti de la page, sur PC et sur téléphone. */
if (!part) {
  for (const w of [1360, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}'));
    for (const id of ['cout', 'monitoring']) {
      await p.goto('about:blank'); await p.goto(url + '#/m/' + id); await p.waitForSelector('#body .dg svg', { state: 'attached' });
      const mal = await p.evaluate(() => { const vus = (l) => l.filter((x) => x.getClientRects().length); document.querySelector('.volets button[data-v=detail]')?.click(); const pas = [];
        for (const bt of [...document.querySelectorAll('.menu>div button')]) { bt.click(); for (const s of vus([...document.querySelectorAll('.lecon .dg-scroll svg, .lecon .scene')])) { const c = s.closest('.dg-scroll, #film'), r = s.getBoundingClientRect(), q = c.getBoundingClientRect(); if (getComputedStyle(s).position === 'absolute' || r.top < q.top - 1 || r.bottom > q.bottom + 1 || (s.matches('.scene') && r.width < Math.min(280, q.width * 0.55))) pas.push(`${bt.title} : ${Math.round(r.width)}×${Math.round(r.height)} dans ${Math.round(q.width)}×${Math.round(q.height)}`); } } return pas; });
      if (mal.length) { bad++; console.log(w, id, 'schéma hors de son cadre', mal.slice(0, 3).join(' | ')); }
      /* Le Détail porte le décor du film : la salle en fond. La vidéo, elle, n'y est pas recopiée. */
      const decor = await p.evaluate(() => [!!document.querySelector('.salle-fond svg path, .salle-fond svg rect'), document.querySelectorAll('.lecon .f-svg').length]);
      if (!decor[0] || decor[1]) { bad++; console.log(w, id, 'Détail : décor absent, ou scènes de la vidéo recopiées', decor.join()); }
      /* Une leçon redessinée (src/schemas/) ne garde aucun ancien schéma : un dessin qui casse se verrait ici. */
      if (fs.existsSync(`src/schemas/${id}.js`)) { const restes = await p.evaluate(() => [document.querySelectorAll('.cours figure.dg:not(.sch-fig)').length, [...document.querySelectorAll('.cours .voir')].filter((v) => !v.querySelector('.sch-voy, .sch-jau')).length, [...document.querySelectorAll('.animee .sg')].filter((x) => !x.querySelector('.obj')).length]);
        if (restes.some(Boolean)) { bad++; console.log(w, id, 'schémas restés à l’ancien (figures, cartes, boîtes)', restes.join()); } }
    }
    await p.close();
  }
}
/* La correction d'un examen blanc arrive repliée : la question ne se construit qu'à l'ouverture. */
if (!part) {
  const p = await b.newPage(); await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', JSON.stringify({ v: 1, hotel: 1, exams: [{ id: 'architecte-1', t: Date.now(), g: 0, n: 70, a: {}, used: 60, seed: 1 }] })));
  await p.goto('about:blank'); await p.goto(url + '#/resultat/0'); await p.waitForSelector('.cq');
  const avant = [await p.locator('.cq').count(), await p.locator('#cor .q').count()]; await p.locator('.cq > summary').first().click(); await p.waitForSelector('.cq[open] .why');
  if (avant[0] !== 70 || avant[1]) { bad++; console.log('correction non repliée', avant.join(' lignes, ') + ' questions ouvertes'); }
  /* Les chaînes à savoir par cœur suivent leurs questions dans la correction (content/chaines.json). */
  const attendues = JSON.parse(fs.readFileSync('content/chaines.json')).flatMap((c) => Object.keys(c.questions)).filter((id) => id.startsWith('a1-')).length;
  await p.locator('.cq:not([open]) > summary').evaluateAll((l) => l.forEach((x) => x.click())); await p.waitForTimeout(300);
  const vues = await p.locator('#cor .chn li.ici').evaluateAll((l) => new Set(l.map((x) => x.closest('.chn'))).size);
  if (vues !== attendues) { bad++; console.log('chaînes dans la correction', `${vues} au lieu de ${attendues}`); }
  await p.close();
}
/* Recherche : le glossaire, puis les leçons, puis le texte. Un sigle tapé n'est pas noyé sous les mots qui le contiennent, un pluriel trouve son terme. */
if (!part) {
  const p = await b.newPage(); await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}')); await p.goto('about:blank'); await p.goto(url);
  await p.click('#search-open'); await p.fill('#search-i', 'RAG'); await p.waitForSelector('#search-r .grp', { timeout: 8000 });
  const lu = () => p.$$eval('#search-r li', (l) => l.map((x) => (x.classList.contains('grp') ? x.textContent : x.querySelector('b')?.textContent || '')));
  const rag = (await lu()).slice(0, 4).join(' | '); if (rag !== 'Glossaire | RAG | Leçons | RAG, agentic search ou corpus complet') { bad++; console.log('recherche « RAG » :', rag); }
  await p.fill('#search-i', 'hooks'); const hooks = await lu(); if (hooks[0] !== 'Glossaire' || !hooks[1].startsWith('Hook')) { bad++; console.log('recherche « hooks » :', hooks.slice(0, 3).join(' | ')); }
  /* Une définition choisie ouvre le glossaire sur ce terme, pas la leçon. */
  await p.fill('#search-i', 'denial of wallet'); await p.press('#search-i', 'Enter'); await p.waitForSelector('.glo details.vise', { timeout: 8000 });
  const terme = await p.evaluate(() => { const d = document.querySelector('.glo details.vise'), r = d.getBoundingClientRect(); return [location.hash.startsWith('#/glossaire/'), d.open, d.dataset.t, r.top > 0 && r.bottom < innerHeight]; });
  if (terme.join() !== 'true,true,Denial of wallet,true') { bad++; console.log('recherche : la définition n’ouvre pas le glossaire sur son terme', terme.join()); }
  await p.click('#search-open'); await p.fill('#search-i', 'token'); const avant = await p.locator('#search-r a').count(); await p.click('#search-r [data-plus]');
  if (!(await p.locator('#search[open]').count()) || await p.locator('#search-r a').count() <= avant) { bad++; console.log('recherche : « Voir les autres termes » ne déplie pas'); }
  await p.close();
}
/* Flash : à zéro, la question est fermée et comptée ratée ; fenêtre fermée, plus rien ne court. */
if (!part) {
  const p = await b.newPage(); await p.clock.install(); await p.goto(url); await p.evaluate(() => localStorage.setItem('certifclaude.v1', '{"hotel":1}')); await p.goto('about:blank'); await p.goto(url);
  const notes = () => p.evaluate(() => Object.values(JSON.parse(localStorage.getItem('certifclaude.v1')).q || {}).map((r) => r.last).join());
  await p.click('header [data-jeu]'); await p.waitForSelector('#jeu .chrono'); const secondes = +(await p.textContent('#jeu .chrono b'));
  if (!(secondes >= 18 && secondes <= 60)) { bad++; console.log('chrono : durée hors bornes', secondes); }
  await p.clock.fastForward(61000); await p.waitForSelector('#jeu .chrono.perdu');
  const ouvertes = await p.locator('#jeu .opt:not(:disabled)').count(), perdu = await notes();
  if (ouvertes || perdu !== '0') { bad++; console.log('chrono écoulé', ouvertes, 'réponses encore ouvertes, notes', perdu); }
  await p.click('#jeu-x'); await p.click('header [data-jeu]'); await p.waitForSelector('#jeu .chrono'); await p.click('#jeu-x'); await p.clock.fastForward(61000);
  if (await notes() !== '0') { bad++; console.log('le chrono court encore, fenêtre fermée'); }
  /* « Chrono Chill » ajoute 20 s, et le réglage reste au rechargement. */
  await p.click('#menu'); await p.click('[data-chill="1"]'); await p.reload(); await p.click('header [data-jeu]'); await p.waitForSelector('#jeu[open] .chrono'); const large = +(await p.textContent('#jeu .chrono b'));
  if (large < 40) { bad++; console.log('chrono : « Chill » n’ajoute pas 20 s', large); }
  await p.close();
}
await b.close(); console.log(bad ? `${bad} problème(s)` : 'Toutes les pages passent'); process.exit(bad ? 1 : 0);
