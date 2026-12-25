(() => {
'use strict';
const D = JSON.parse(document.getElementById('data').textContent);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), side = $('#side');
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; };
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = (x) => Math.round(x * 100) + '\u00a0%';
const pl = (n, w, ws) => `${n}\u00a0${n > 1 ? ws || w + 's' : w}`;
const ORDER = D.parts.flatMap((p) => p.modules).filter((m) => D.mods[m]);
const OBJ = {}; for (const k in D.bp) for (const d of D.bp[k].domains) for (const o of d.obj) OBJ[o[0]] = { id: o[0], en: o[1], fr: o[2], d: d.id, x: k };
const DOM = {}; for (const k in D.bp) for (const d of D.bp[k].domains) DOM[d.id] = { ...d, x: k };

/* ---------- État ---------- */
const KEY = 'certifclaude.v1';
const FRAMED = window.top !== window; // dans un artefact, ni téléchargement ni impression
const blank = () => ({ v: 1, filter: 'all', read: {}, q: {}, cards: {}, exams: [], cur: null, last: null });
let S = blank(), canSave = true;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { canSave = false; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; } };

const QBY = {}; const QOBJ = {};
const reg = (q, src) => { q.src = src; QBY[q.id] = q; for (const o of q.obj) (QOBJ[o] ??= []).push(q.id); };
for (const m of ORDER) D.quiz[m].forEach((q) => reg(q, m));
for (const x of D.exams) x.questions.forEach((q) => reg(q, 'x:' + x.id));
const record = (id, ok) => { const r = S.q[id] ??= { n: 0, k: 0 }; r.n++; if (ok) r.k++; r.last = ok ? 1 : 0; r.t = Date.now(); };

/* Maîtrise d'un objectif : dernières réponses, pleine confiance à partir de 4 questions différentes. */
const mastery = (o) => { const a = (QOBJ[o] || []).filter((i) => S.q[i]); if (!a.length) return { n: 0, v: 0 }; return { n: a.length, v: (a.filter((i) => S.q[i].last).length / a.length) * Math.min(1, a.length / 4) }; };
const domM = (d) => d.obj.reduce((s, o) => s + mastery(o[0]).v, 0) / d.obj.length;
const examM = (k) => D.bp[k].domains.reduce((s, d) => s + domM(d) * d.weight, 0) / 100;
const inFilter = (m) => S.filter === 'all' || D.mods[m].o.some((o) => o[0] === S.filter);
const status = (m) => { const qs = D.quiz[m], done = qs.filter((q) => S.q[q.id]).length; const good = qs.filter((q) => S.q[q.id]?.last).length; return S.read[m] && good / qs.length >= 0.8 ? 'full' : S.read[m] || done ? 'half' : ''; };
const chips = (list) => list.map((o) => `<a class="chip ${o[0]}" href="#/programme" title="${e(OBJ[o]?.en || '')}">${o}</a>`).join(' ');

/* ---------- Sommaire ---------- */
const LINKS = [['', 'Accueil'], ['examen', "L'examen en clair"], ['programme', 'Programme officiel'], ['examens-blancs', 'Examens blancs'], ['entrainement', 'Entraînement ciblé'], ['flashcards', 'Flashcards'], ['fiches', 'Fiches de révision'], ['glossaire', 'Glossaire'], ['auto-evaluation', 'Auto-évaluation du site']];
function drawSide() {
  const r = route(), open = new Set($$('details[open]', side).map((d) => d.dataset.p));
  side.innerHTML = `<a class="brand" href="#/">Certif Claude</a>
    <div class="seg" role="group" aria-label="Examen préparé">${[['all', 'Les deux'], ['A', 'Architecte'], ['D', 'Développeur']].map(([k, t]) => `<button data-f="${k}" aria-pressed="${S.filter === k}">${t}</button>`).join('')}</div>
    ${LINKS.map(([k, t]) => `<a class="nl" href="#/${k}"${r[0] === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<hr>
    ${D.parts.map((p, i) => { const ms = p.modules.filter((m) => D.mods[m] && inFilter(m)); if (!ms.length) return ''; const full = ms.filter((m) => status(m) === 'full').length; const here = r[0] === 'm' && ms.includes(r[1]);
      return `<details data-p="${p.id}"${here || open.has(p.id) ? ' open' : ''}><summary>${i}. ${e(p.title)}<small>${full}/${ms.length}</small></summary>${ms.map((m) => `<a class="nl" href="#/m/${m}"${r[1] === m ? ' aria-current="page"' : ''}><span class="dot ${status(m)}"></span>${e(D.mods[m].t)}</a>`).join('')}</details>`; }).join('')}`;
}
side.addEventListener('click', (ev) => {
  const f = ev.target.closest('[data-f]'); if (f) { S.filter = f.dataset.f; save(); drawSide(); if (['', 'fiches', 'programme'].includes(route()[0])) render(); return; }
  if (ev.target.closest('a')) closeMenu();
});
const menu = $('#menu'); let scrim;
function closeMenu() { side.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); scrim?.remove(); scrim = null; }
menu.onclick = () => { if (side.classList.contains('open')) return closeMenu(); side.classList.add('open'); menu.setAttribute('aria-expanded', 'true'); scrim = document.createElement('button'); scrim.className = 'scrim'; scrim.setAttribute('aria-label', 'Fermer le sommaire'); scrim.onclick = closeMenu; document.body.append(scrim); };
$('#theme').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; S.theme = t; save(); };

/* ---------- Question ---------- */
const shuffle = (a, seed) => { const r = a.map((_, i) => i); let x = seed >>> 0 || 1; for (let i = r.length - 1; i > 0; i--) { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const hash = (s) => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
const isRight = (q, pick) => q.options.every((o, i) => o.ok === pick.includes(i));
const LV = ['', 'Base', 'Niveau examen', 'Difficile'];
/* mode : 'learn' corrige tout de suite, 'exam' ne montre rien, 'review' montre la correction */
function question(q, { mode = 'learn', pick = [], label = '', seed = 1, onPick, onDone }) {
  const el = document.createElement('div'); el.className = `q ${q.type}`; let sel = [...pick], done = mode === 'review';
  const ord = shuffle(q.options, hash(q.id) ^ (seed * 7919)); const need = q.options.filter((o) => o.ok).length;
  function draw(focus) {
    const right = done && isRight(q, sel);
    el.innerHTML = `<div class="q-h"><b>${label}</b>${mode === 'exam' ? '' : `<span>${LV[q.level]}</span>`}<span class="grow"></span>${mode === 'exam' ? '' : chips(q.obj)}</div>
      <div class="q-s">${q.stem}</div>
      <div role="${q.type === 'single' ? 'radiogroup' : 'group'}" aria-label="Réponses">${ord.map((i) => { const o = q.options[i], c = sel.includes(i); const cls = done ? (o.ok ? ' good' : c ? ' wrong' : '') : '';
        return `<button class="opt${cls}" role="${q.type === 'single' ? 'radio' : 'checkbox'}" aria-checked="${c}" data-i="${i}"${done ? ' disabled' : ''}><i></i><span>${o.t}</span>${done ? `<span class="why"><span class="vd">${o.ok ? (c ? 'Bien vu.' : 'Bonne réponse, pas cochée.') : c ? 'Non.' : ''}</span> ${o.why}</span>` : ''}</button>`; }).join('')}</div>
      ${done ? `<p class="tk"><span>Le principe :</span> ${q.takeaway}</p>` : ''}
      ${mode === 'learn' ? `<div class="row">${done ? `<b role="status">${right ? 'Juste' : 'À revoir'}</b><button class="btn sm" data-a="again">Refaire</button>` : `<button class="btn sm pri" data-a="ok"${sel.length ? '' : ' disabled'}>Valider</button>${q.type === 'multi' ? `<span class="crumb" style="margin:0">${sel.length} sur ${need} cochées</span>` : ''}`}</div>` : ''}`;
    if (focus != null) $(`[data-i="${focus}"]`, el)?.focus({ preventScroll: true });
  }
  el.addEventListener('click', (ev) => {
    const o = ev.target.closest('.opt'), a = ev.target.closest('[data-a]')?.dataset.a;
    if (o && !done) { const i = +o.dataset.i; sel = q.type === 'single' ? [i] : sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]; draw(i); onPick?.(sel); }
    if (a === 'ok') { done = true; const ok = isRight(q, sel); record(q.id, ok); save(); draw(); onDone?.(ok); drawSide(); }
    if (a === 'again') { done = false; sel = []; seed++; draw(); }
  });
  el.addEventListener('keydown', (ev) => { if (!['ArrowDown', 'ArrowUp'].includes(ev.key) || !ev.target.closest('.opt')) return; ev.preventDefault(); const a = $$('.opt', el), i = a.indexOf(ev.target.closest('.opt')); a[(i + (ev.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length].focus(); });
  draw(); return el;
}

/* ---------- Vues ---------- */
const tpl = (id) => document.getElementById(id)?.content.cloneNode(true);
const page = (html, wide) => { main.replaceChildren(h(`<div class="page${wide ? ' wide' : ''}">${html}</div>`)); return main.firstElementChild; };
const FOOT = `<p class="foot">Site indépendant, sans lien avec Anthropic. Faits vérifiés le 25 décembre 2026. Les questions sont originales : aucune ne vient d'un examen réel. Ta progression reste dans ce navigateur.</p>`;

function map(k) {
  const x = D.bp[k];
  return `<div class="map ${k}" role="group" aria-label="Carte du programme ${x.code}">${x.domains.map((d) => `<div class="map-d" style="flex:${d.weight} 1 0">${d.obj.map((o) => { const m = mastery(o[0]); const t = ORDER.find((i) => D.mods[i].o[0] === o[0]) || ORDER.find((i) => D.mods[i].o.includes(o[0])); return `<a class="map-c" style="--v:${Math.round(m.v * 100)}%" href="#/m/${t}" title="${o[0]} ${e(o[1])} : ${m.n ? pct(m.v) : 'pas encore testé'}"><b>${o[0].slice(1)}</b></a>`; }).join('')}<div class="map-l"><b>${d.weight}\u00a0%</b>${e(d.fr)}</div></div>`).join('')}</div>`;
}
function next() { const l = ORDER.filter(inFilter); return l.find((m) => S.last === m && status(m) !== 'full') || l.find((m) => status(m) !== 'full') || l[0]; }
const due = () => allCards().filter((c) => (S.cards[c.id]?.due || 0) <= Date.now());

function home() {
  const n = next(), min = ORDER.filter(inFilter).reduce((s, m) => s + D.mods[m].m, 0), total = Object.keys(QBY).length, started = Object.keys(S.q).length || Object.keys(S.read).length;
  const ks = S.filter === 'all' ? ['A', 'D'] : [S.filter];
  const p = page(`<div class="intro"><h1>Prépare tes deux certifications Claude sans quitter cette page</h1>
    <p class="lead">Le cours complet, les schémas, ${pl(total, 'question corrigée', 'questions corrigées')} et ${pl(D.exams.length, 'examen blanc', 'examens blancs')} pour Architect Professional et Developer Professional.</p>
    <p class="row"><a class="btn pri" href="#/m/${n}">${started ? 'Reprendre' : 'Commencer'} : ${e(D.mods[n].t)}</a><a class="btn" href="#/examen">Comprendre l'examen</a></p>${canSave ? '' : '<p class="box trap"><b>Ta progression ne sera pas gardée</b> : ce navigateur bloque le stockage local.</p>'}</div>
    ${ks.map((k) => `<section><div class="exam-h"><h2>${D.bp[k].code}, ${D.bp[k].fr}</h2><span class="crumb" style="margin:0">70 questions, 120 minutes, seuil 720 sur 1 000</span><span class="big" title="Maîtrise pondérée par le poids des domaines">${pct(examM(k))}</span></div>${map(k)}</section>`).join('')}
    <p class="crumb">Chaque case est un objectif officiel. La largeur d'une colonne suit son poids à l'examen, et la case se remplit quand tu réponds juste. Vise 80\u00a0% partout avant de réserver.</p>
    <h2>Un parcours en quatre temps</h2>
    <ol class="plan">
      <li><b>Comprendre</b><p>Lis les modules dans l'ordre et fais le QCM de chacun dans la foulée. Compte environ ${Math.round(min / 60)} heures de lecture${S.filter === 'all' ? ' pour les deux examens, qui partagent plus de la moitié du contenu' : ''}.</p></li>
      <li><b>Ancrer</b><p>Fais tes <a href="#/flashcards">flashcards</a> chaque jour (${pl(due().length, 'carte')} à voir aujourd'hui) et l'<a href="#/entrainement">entraînement ciblé</a> sur les cases les plus vides.</p></li>
      <li><b>Se tester</b><p>Passe un <a href="#/examens-blancs">examen blanc</a> en conditions réelles, en anglais. Reprends chaque erreur, puis passe le second une semaine plus tard.</p></li>
      <li><b>La veille</b><p>Relis les <a href="#/fiches">fiches de révision</a>, imprimables d'un bloc, et rien d'autre.</p></li>
    </ol>
    <h2>Ta progression</h2><p>Elle est gardée dans ce navigateur. Exporte-la pour la retrouver sur un autre appareil.</p>
    <p class="row"><button class="btn sm" data-a="exp">${FRAMED ? 'Copier ma progression' : 'Exporter'}</button><button class="btn sm" data-a="imp">Importer</button><button class="btn sm ghost" data-a="rst">Tout effacer</button><input type="file" accept="application/json" hidden></p><div id="paste" hidden><label>Colle ici une progression copiée, ou <button class="btn sm" data-a="file">choisis un fichier</button><textarea rows="4" style="width:100%;margin:.6rem 0" spellcheck="false"></textarea></label><button class="btn sm pri" data-a="load">Charger</button></div><p role="status" class="crumb" id="msg"></p>${FOOT}`, true);
  const msg = $('#msg', p), file = $('input[type=file]', p); let sure = false;
  p.addEventListener('click', (ev) => { const a = ev.target.closest('[data-a]')?.dataset.a;
    if (a === 'exp' && FRAMED) { navigator.clipboard.writeText(JSON.stringify(S)).then(() => { msg.textContent = 'Progression copiée. Sur l\'autre appareil, clique sur Importer et colle-la.'; }, () => { msg.textContent = 'La copie a été refusée par le navigateur. Ouvre la version GitHub Pages pour exporter un fichier.'; }); return; }
    if (a === 'exp') { const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); const l = document.createElement('a'); l.href = u; l.download = `certif-claude-progression.json`; l.click(); setTimeout(() => URL.revokeObjectURL(u), 2e3); msg.textContent = 'Progression exportée.'; }
    if (a === 'imp') { $('#paste', p).hidden = false; $('textarea', p).focus(); }
    if (a === 'file') file.click();
    if (a === 'load') load($('textarea', p).value);
    if (a === 'rst') { if (!sure) { sure = true; ev.target.textContent = 'Confirmer : tout effacer'; } else { S = Object.assign(blank(), { theme: S.theme, filter: S.filter }); save(); render(); drawSide(); } } });
  const load = (text) => { try { const j = JSON.parse(text); if (j.v !== 1 || typeof j.q !== 'object') throw 0; S = Object.assign(blank(), j); save(); render(); drawSide(); $('#msg').textContent = 'Progression importée.'; } catch { msg.textContent = "Ce texte n'est pas une progression de ce site. Copie-la de nouveau, ou choisis le fichier certif-claude-progression.json."; } };
  file.onchange = async () => load(await file.files[0].text());
}

function moduleView(id, anchor) {
  const m = D.mods[id]; if (!m) return notFound();
  S.last = id; save(); const p = D.parts.find((x) => x.id === m.p), qs = D.quiz[id], list = ORDER.filter(inFilter).includes(id) ? ORDER.filter(inFilter) : ORDER, i = list.indexOf(id);
  main.replaceChildren(h(`<div class="with-toc"><article class="page" style="margin:0 auto"><p class="crumb">${D.parts.indexOf(p)}. ${e(p.title)}</p><h1>${e(m.t)}</h1><p class="lead">${e(m.s)}</p>
    <div class="metas"><span>${m.m} minutes de lecture</span><span>${pl(qs.length, 'question')}</span><span>Objectifs ${chips(m.o)}</span></div><div id="body"></div>
    <section id="${id}--qcm"><h2>QCM : ${pl(qs.length, 'question')}</h2><p>Réponds avant de lire les explications. Une notion est acquise à 80\u00a0% de bonnes réponses.</p><div id="qs"></div><div id="res"></div></section>
    <section><h2>Flashcards du module</h2><p>${pl(D.cards[id].length, 'carte')}. <a href="#/flashcards/${id}">Les réviser maintenant</a></p></section>
    <div class="src"><b>Sources vérifiées</b><ul>${(m.src || []).map((s) => `<li><a href="${e(s.url)}" target="_blank" rel="noopener">${e(s.title)}</a></li>`).join('')}</ul></div>
    <div class="pn">${i > 0 ? `<a href="#/m/${list[i - 1]}"><small>Précédent</small>${e(D.mods[list[i - 1]].t)}</a>` : ''}${i < list.length - 1 ? `<a href="#/m/${list[i + 1]}"><small>Suivant</small>${e(D.mods[list[i + 1]].t)}</a>` : ''}</div>${FOOT}</article>
    <aside class="toc" aria-label="Dans ce module"><b>Dans ce module</b>${m.toc.map((t) => `<a href="#/m/${id}/${t.id.split('--')[1]}">${e(t.text)}</a>`).join('')}<a href="#/m/${id}/qcm">QCM</a></aside></div>`));
  $('#body').replaceChildren(tpl('m-' + id)); $$('.lab', main).forEach((l) => window.LABS[l.dataset.lab]?.(l));
  const res = $('#res'); const upd = () => { const done = qs.filter((q) => S.q[q.id]); if (done.length < qs.length) { res.innerHTML = ''; return; } const g = qs.filter((q) => S.q[q.id].last).length; res.innerHTML = `<div class="verdict"><b>${g} sur ${qs.length}.</b> ${g / qs.length >= 0.8 ? 'Notion acquise. Passe à la suite.' : 'Relis les explications des questions ratées, puis refais-les demain.'}</div>`; };
  qs.forEach((q, n) => $('#qs').append(question(q, { label: `Question ${n + 1}`, seed: (S.q[q.id]?.n || 0) + 1, onDone: upd }))); upd();
  const mark = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting) && !S.read[id]) { S.read[id] = Date.now(); save(); drawSide(); } }); mark.observe($(`#${CSS.escape(id + '--qcm')}`));
  const links = $$('.toc a', main), heads = $$('article h2[id], section[id$="--qcm"]', main);
  const spy = new IntersectionObserver((es) => { for (const x of es) if (x.isIntersecting) { const k = x.target.id.split('--')[1]; links.forEach((a) => a.classList.toggle('on', a.getAttribute('href').endsWith('/' + k))); } }, { rootMargin: '-70px 0px -70% 0px' }); heads.forEach((x) => spy.observe(x));
  cleanup = () => { mark.disconnect(); spy.disconnect(); };
  if (anchor) requestAnimationFrame(() => document.getElementById(`${id}--${anchor}`)?.scrollIntoView());
}

function programme() {
  const ks = S.filter === 'all' ? ['A', 'D'] : [S.filter];
  page(`<h1>Le programme officiel, objectif par objectif</h1><p class="lead">Les 64 objectifs des deux guides d'examen, reformulés en français, avec les modules qui les enseignent et ta maîtrise actuelle.</p>
    <p>Les numéros comme A3.5 ou D2.1 sont les nôtres : les guides listent les objectifs sans les numéroter.</p>
    ${ks.map((k) => { const x = D.bp[k]; return `<h2>${x.code}, ${x.name}</h2><p>Guide ${e(x.version)}. <a href="${x.guide}" target="_blank" rel="noopener">Ouvrir le PDF officiel</a></p>${x.domains.map((d) => `<h3>${d.id}. ${e(d.name)} (${d.weight}\u00a0%)</h3><div class="bar ${k}"><i style="width:${domM(d) * 100}%"></i></div><div class="tw"><table><thead><tr><th>Objectif</th><th>Ce qu'il faut savoir faire</th><th>Modules</th><th>Maîtrise</th></tr></thead><tbody>${d.obj.map((o) => { const m = mastery(o[0]); return `<tr><td><span class="chip ${k}">${o[0]}</span><br>${e(o[1])}</td><td>${e(o[2])}</td><td>${ORDER.filter((i) => D.mods[i].o.includes(o[0])).map((i) => `<a href="#/m/${i}">${e(D.mods[i].t)}</a>`).join('<br>')}</td><td>${m.n ? pct(m.v) : 'à tester'}</td></tr>`; }).join('')}</tbody></table></div>`).join('')}`; }).join('')}${FOOT}`, true);
}

/* Examens blancs */
const DUR = 120 * 60;
function exams() {
  const c = S.cur, cx = c && D.exams.find((x) => x.id === c.id);
  const p = page(`<h1>Examens blancs</h1><p class="lead">70 questions en 120 minutes, avec la répartition officielle des domaines. Énoncés en anglais, comme le jour J, corrections en français.</p>
    ${cx ? `<div class="verdict"><b>${e(cx.title)} en cours.</b> ${Object.keys(c.a).length} réponses sur ${cx.questions.length}, ${Math.max(0, Math.ceil((DUR - c.used) / 60))} minutes restantes.<p class="row" style="margin:.7rem 0 0"><a class="btn pri" href="#/passer">Reprendre</a></p></div>` : ''}
    <div class="cards">${D.exams.map((x) => { const h1 = S.exams.filter((r) => r.id === x.id); const b = Math.max(0, ...h1.map((r) => r.g / r.n)); return `<button class="card ${x.exam}" data-x="${x.id}"><span class="chip ${x.exam}" style="align-self:start">${D.bp[x.exam].code}</span><h3>${e(x.title)}</h3><p>${h1.length ? `Meilleur résultat : ${pct(b)} en ${pl(h1.length, 'passage')}` : 'Pas encore passé'}</p></button>`; }).join('')}</div>
    <h2>Lire ton résultat</h2><p>Le seuil officiel est de 720 sur une échelle de 100 à 1 000. Cette échelle est calibrée par Anthropic et Pearson, donc 720 <b>ne veut pas dire</b> 72\u00a0% de bonnes réponses. Garde une marge : vise au moins 80\u00a0% ici, et aucun domaine sous 65\u00a0%.</p>
    <p>À l'examen réel, 10 questions sur 70 ne comptent pas et rien ne les signale. Ici, les 70 comptent.</p>
    ${S.exams.length ? `<h2>Tes passages</h2><div class="tw"><table><thead><tr><th>Examen</th><th>Date</th><th>Résultat</th><th></th></tr></thead><tbody>${S.exams.map((r, i) => `<tr><td>${e(D.exams.find((x) => x.id === r.id)?.title || r.id)}</td><td>${new Date(r.t).toLocaleDateString('fr-FR')}</td><td>${r.g}/${r.n} (${pct(r.g / r.n)})</td><td><a href="#/resultat/${i}">Voir la correction</a></td></tr>`).reverse().join('')}</tbody></table></div>` : ''}${FOOT}`);
  p.addEventListener('click', (ev) => { const b = ev.target.closest('[data-x]'); if (!b) return; if (c && !b.dataset.sure) { b.dataset.sure = 1; $('p', b).textContent = "Un examen est en cours. Clique encore pour l'abandonner et commencer celui-ci."; return; }
    S.cur = { id: b.dataset.x, a: {}, f: {}, i: 0, used: 0, seed: Date.now() % 1e6 }; save(); location.hash = '#/passer'; });
}
function sit() {
  const c = S.cur, x = c && D.exams.find((y) => y.id === c.id); if (!x) { location.hash = '#/examens-blancs'; return; }
  const p = page(`<div class="ex-bar row"><b>${e(x.title)}</b><span style="flex:1"></span><span class="clock" role="timer" aria-label="Temps restant"></span><button class="btn sm" data-a="pause">Mettre en pause</button></div><div id="zone"></div><div class="row"><button class="btn" data-a="prev">Précédente</button><button class="btn" data-a="flag"></button><span style="flex:1"></span><button class="btn pri" data-a="next">Suivante</button></div><h2>Toutes les questions</h2><div class="qn"></div><p class="crumb">Fond gris : répondue. Point : marquée à revoir.</p><p class="row"><button class="btn" data-a="end">Terminer l'examen</button><span role="status" id="em"></span></p>`);
  const clock = $('.clock', p); let sure = false; const Q = x.questions;
  const tick = () => { const r = Math.max(0, DUR - c.used); clock.textContent = `${Math.floor(r / 3600)}:${String(Math.floor(r / 60) % 60).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`; clock.classList.toggle('low', r < 600); };
  const nav = () => { $('.qn', p).innerHTML = Q.map((q, i) => `<button data-n="${i}" class="${c.a[q.id]?.length ? 'an' : ''}${i === c.i ? ' cu' : ''}${c.f[q.id] ? ' fl' : ''}" aria-label="Question ${i + 1}${c.a[q.id]?.length ? ', répondue' : ''}${c.f[q.id] ? ', marquée' : ''}">${i + 1}</button>`).join(''); $('[data-a=flag]', p).textContent = c.f[Q[c.i].id] ? 'Retirer la marque' : 'Marquer à revoir'; $('[data-a=prev]', p).disabled = !c.i; $('[data-a=next]', p).disabled = c.i === Q.length - 1; };
  const show = () => { const q = Q[c.i]; $('#zone', p).replaceChildren(question(q, { mode: 'exam', pick: c.a[q.id] || [], label: `Question ${c.i + 1} sur ${Q.length}`, seed: c.seed, onPick: (s) => { if (s.length) c.a[q.id] = s; else delete c.a[q.id]; save(); nav(); } })); nav(); };
  const end = () => { clearInterval(iv); const a = {}; let g = 0; for (const q of Q) { a[q.id] = c.a[q.id] || []; const ok = isRight(q, a[q.id]); if (ok) g++; record(q.id, ok); } S.exams.push({ id: x.id, t: Date.now(), g, n: Q.length, a, used: c.used, seed: c.seed }); S.cur = null; save(); location.hash = '#/resultat/' + (S.exams.length - 1); };
  let t0 = Date.now(); const iv = setInterval(() => { const n = Date.now(); c.used += Math.min(5, Math.round((n - t0) / 1000)); t0 = n; tick(); if (c.used % 5 === 0) save(); if (c.used >= DUR) end(); }, 1000);
  cleanup = () => { clearInterval(iv); if (S.cur) save(); };
  p.addEventListener('click', (ev) => { const n = ev.target.closest('[data-n]'), a = ev.target.closest('[data-a]')?.dataset.a;
    if (n) { c.i = +n.dataset.n; show(); scrollTo(0, 0); } if (a === 'prev') { c.i--; show(); scrollTo(0, 0); } if (a === 'next') { c.i++; show(); scrollTo(0, 0); }
    if (a === 'flag') { const q = Q[c.i].id; if (c.f[q]) delete c.f[q]; else c.f[q] = 1; save(); nav(); } if (a === 'pause') location.hash = '#/examens-blancs';
    if (a === 'end') { const miss = Q.length - Object.keys(c.a).length; if (!sure) { sure = true; $('#em', p).textContent = miss ? `${pl(miss, 'question')} sans réponse. Clique encore pour terminer.` : 'Clique encore pour terminer et voir la correction.'; } else end(); } });
  tick(); show();
}
function result(i) {
  const r = S.exams[i], x = r && D.exams.find((y) => y.id === r.id); if (!x) return notFound();
  const v = r.g / r.n, rows = D.bp[x.exam].domains.map((d) => { const qs = x.questions.filter((q) => DOM[OBJ[q.obj[0]].d].id === d.id), g = qs.filter((q) => isRight(q, r.a[q.id] || [])).length; return { d, g, n: qs.length, v: g / qs.length }; });
  const weak = [...rows].sort((a, b) => a.v - b.v).filter((y) => y.v < 0.8).slice(0, 3);
  const p = page(`<p class="crumb">${e(x.title)}, ${new Date(r.t).toLocaleDateString('fr-FR')}, en ${Math.round(r.used / 60)} minutes</p><h1>${r.g} sur ${r.n}, soit ${pct(v)}</h1>
    <p class="lead">${v >= 0.8 && rows.every((y) => y.v >= 0.65) ? 'Tu as la marge visée. Confirme-la sur un deuxième examen blanc.' : v >= 0.7 ? "Tu es proche, mais sans marge. Travaille les domaines ci-dessous avant de réserver." : 'Pas encore prêt. Reprends les modules des domaines les plus faibles.'}</p>
    <div class="tw"><table class="score-t"><thead><tr><th>Domaine</th><th>Résultat</th><th style="width:38%"></th></tr></thead><tbody>${rows.map((y) => `<tr><td>${e(y.d.fr)} (${y.d.weight}\u00a0%)</td><td>${y.g}/${y.n}</td><td><div class="bar ${x.exam}" style="margin-top:.45rem"><i style="width:${y.v * 100}%"></i></div></td></tr>`).join('')}</tbody></table></div>
    ${weak.length ? `<h2>À travailler en premier</h2>${weak.map((y) => { const os = [...new Set(x.questions.filter((q) => OBJ[q.obj[0]].d === y.d.id && !isRight(q, r.a[q.id] || [])).map((q) => q.obj[0]))]; return `<p><b>${e(y.d.fr)}</b> : ${[...new Set(os.map((o) => ORDER.find((m) => D.mods[m].o[0] === o) || ORDER.find((m) => D.mods[m].o.includes(o))))].map((m) => `<a href="#/m/${m}">${e(D.mods[m].t)}</a>`).join(', ')}</p>`; }).join('')}` : ''}
    <h2>Correction</h2><div class="row" style="margin-bottom:1rem"><button class="btn sm" data-v="bad" aria-pressed="true">Seulement mes erreurs (${r.n - r.g})</button><button class="btn sm" data-v="all" aria-pressed="false">Les ${r.n} questions</button></div><div id="cor"></div>${FOOT}`);
  const show = (all) => $('#cor', p).replaceChildren(...x.questions.map((q, n) => [q, n]).filter(([q]) => all || !isRight(q, r.a[q.id] || [])).map(([q, n]) => question(q, { mode: 'review', pick: r.a[q.id] || [], label: `Question ${n + 1}`, seed: r.seed })));
  p.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (b) { $$('[data-v]', p).forEach((z) => z.setAttribute('aria-pressed', z === b)); show(b.dataset.v === 'all'); } }); show(false);
}

/* Entraînement */
function training() {
  const p = page(`<h1>Entraînement ciblé</h1><p class="lead">Des séries courtes tirées des QCM du cours. Les questions des examens blancs restent à part, pour que tu les découvres le moment venu.</p>
    <div class="row" style="margin-bottom:1.2rem"><label>Sujet<br><select id="t-d"><option value="weak">Mes points faibles</option><option value="miss">Mes erreurs</option><option value="A">Tout Architecte</option><option value="D">Tout Développeur</option>${Object.values(DOM).map((d) => `<option value="${d.id}">${d.id}. ${e(d.fr)}</option>`).join('')}</select></label><label>Nombre<br><select id="t-n"><option>10</option><option>20</option><option>40</option></select></label><button class="btn pri" style="align-self:end">Lancer la série</button></div><div id="t"></div>`);
  $('.btn.pri', p).onclick = () => {
    const v = $('#t-d', p).value, n = +$('#t-n', p).value, all = ORDER.flatMap((m) => D.quiz[m]); let pool;
    if (v === 'miss') pool = all.filter((q) => S.q[q.id]?.last === 0);
    else if (v === 'weak') { const w = Object.keys(OBJ).filter((o) => S.filter === 'all' || o[0] === S.filter).sort((a, b) => mastery(a).v - mastery(b).v).slice(0, 12); pool = all.filter((q) => q.obj.some((o) => w.includes(o)) && S.q[q.id]?.last !== 1); }
    else pool = all.filter((q) => q.obj.some((o) => o.startsWith(v.length === 1 ? v : v + '.')));
    pool = pool.map((q) => [Math.random() + (S.q[q.id]?.last === 1 ? 1 : 0), q]).sort((a, b) => a[0] - b[0]).map((z) => z[1]).slice(0, n);
    const t = $('#t', p); if (!pool.length) { t.innerHTML = `<div class="verdict">${v === 'miss' ? "Aucune erreur en attente. Lance une série sur un domaine ou passe un examen blanc." : 'Aucune question pour ce choix.'}</div>`; return; }
    let i = 0, g = 0; const step = () => { if (i >= pool.length) { t.innerHTML = `<div class="verdict"><b>${g} sur ${pool.length}.</b> ${g / pool.length >= 0.8 ? 'Solide sur cette série.' : 'Les questions ratées reviendront dans « Mes erreurs ».'}</div>`; return; }
      const q = pool[i], m = q.src; t.replaceChildren(question(q, { label: `${i + 1} sur ${pool.length}`, seed: Date.now() % 997, onDone: (ok) => { if (ok) g++; const r = h(`<div class="row"><a class="btn" href="#/m/${m}">Revoir le module</a><button class="btn pri">${i + 1 === pool.length ? 'Voir le bilan' : 'Question suivante'}</button></div>`); const b = $('button', r); b.onclick = () => { i++; step(); }; t.append(r); b.focus({ preventScroll: true }); } })); }; step();
  };
}

/* Flashcards, boîtes de Leitner */
const GAP = [0, 1, 3, 7, 16, 35];
const allCards = (m) => (m ? [m] : ORDER.filter(inFilter)).flatMap((k) => (D.cards[k] || []).map((c, i) => ({ ...c, id: `${k}#${i}`, m: k })));
function flash(m) {
  let list = m ? allCards(m) : due(); list = list.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map((z) => z[1]).slice(0, m ? 99 : 30); let i = 0, back = false, known = 0;
  const p = page(`<h1>Flashcards</h1><p class="lead">${m ? e(D.mods[m].t) : 'Réponds de tête, retourne la carte, puis juge-toi honnêtement. Une carte sue revient après 1, 3, 7, 16 puis 35 jours.'}</p><div id="f"></div>`);
  const z = $('#f', p); const draw = () => {
    if (i >= list.length) { z.innerHTML = `<div class="verdict"><b>${list.length ? `Série finie : ${known} sues sur ${list.length}.` : "Rien à revoir aujourd'hui."}</b> <a href="#/flashcards" data-re>${list.length ? 'Nouvelle série' : ''}</a></div>${list.length ? '' : `<p>Tu peux réviser un module précis :</p><p>${ORDER.filter(inFilter).map((k) => `<a href="#/flashcards/${k}">${e(D.mods[k].t)}</a>`).join(', ')}</p>`}`; $('[data-re]', z).onclick = (ev) => { ev.preventDefault(); flash(m); }; return; }
    const c = list[i]; z.innerHTML = `<div class="fc"><button aria-live="polite"><small>Carte ${i + 1} sur ${list.length}, ${e(D.mods[c.m].t)}</small><span>${c.q}</span>${back ? `<span class="ans">${c.a}</span>` : '<small>Clique ou appuie sur Espace pour voir la réponse</small>'}</button></div>${back ? `<div class="row"><button class="btn" data-k="0">Pas sue</button><button class="btn pri" data-k="1">Sue</button><span class="crumb" style="margin:0">Clavier : 1 pas sue, 2 sue</span></div>` : ''}`;
    $('.fc button', z).onclick = () => { back = !back; draw(); }; $$('[data-k]', z).forEach((b) => { b.onclick = () => rate(+b.dataset.k); }); $('.fc button', z).focus({ preventScroll: true }); };
  const rate = (ok) => { const c = list[i], r = S.cards[c.id] ??= { b: 0 }; r.b = ok ? Math.min(5, r.b + 1) : 0; r.due = ok ? Date.now() + GAP[r.b] * 864e5 - 36e5 : Date.now(); save(); if (ok) known++; i++; back = false; draw(); };
  const key = (ev) => { if (back && (ev.key === '1' || ev.key === '2')) rate(ev.key === '2'); }; addEventListener('keydown', key); cleanup = () => removeEventListener('keydown', key); draw();
}

function sheets() {
  const p = page(`<h1>Fiches de révision</h1><p class="lead">Une fiche par module, à relire la veille. ${FRAMED ? "Pour les imprimer, ouvre la version GitHub Pages." : 'Le bouton imprime tout en version papier ou PDF.'}</p>${FRAMED ? '' : '<p class="row no-print"><button class="btn pri" onclick="print()">Imprimer les fiches</button></p>'}<div id="s"></div>`);
  const z = $('#s', p); for (const part of D.parts) { const ms = part.modules.filter((m) => D.mods[m] && inFilter(m)); if (!ms.length) continue; z.append(h(`<h2>${e(part.title)}</h2>`)); for (const m of ms) { const s = $('.s-fiche', tpl('m-' + m)); if (!s) continue; $('h2', s).outerHTML = `<h3 style="margin-top:0"><a href="#/m/${m}">${e(D.mods[m].t)}</a></h3>`; s.style.margin = '0 0 1.2rem'; z.append(s); } }
}
function glossary() {
  const p = page(`<h1>Glossaire</h1><p class="lead">Le terme anglais de l'examen, son sens en français et le module qui l'explique.</p><p><input type="search" placeholder="Filtrer" aria-label="Filtrer le glossaire" style="width:100%"></p><dl class="glo"></dl>`); const dl = $('dl', p);
  const draw = (f = '') => { const l = D.glo.filter((g) => norm(g.term + ' ' + g.fr + ' ' + g.def).includes(norm(f))).sort((a, b) => a.term.localeCompare(b.term, 'fr')); dl.innerHTML = l.map((g) => `<dt>${e(g.term)}${g.fr && g.fr !== g.term ? ` <i>${e(g.fr)}</i>` : ''}</dt><dd>${g.def}${D.mods[g.m] ? ` <a href="#/m/${g.m}">${e(D.mods[g.m].t)}</a>` : ''}</dd>`).join('') || '<dd>Aucun terme. Essaie la recherche complète avec Ctrl K.</dd>'; };
  $('input', p).oninput = (ev) => draw(ev.target.value); draw();
}
function staticPage(id) { const t = tpl('p-' + id); if (!t) return notFound(); const p = page(''); p.append(t); p.append(h(FOOT)); }
const notFound = () => page(`<h1>Page introuvable</h1><p>Ce lien ne mène nulle part. <a href="#/">Revenir à l'accueil</a></p>`);

/* ---------- Recherche ---------- */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'");
let IDX; const dlg = $('#search'), si = $('#search-i'), sr = $('#search-r'); let cur = 0;
function index() { if (IDX) return IDX; IDX = []; for (const m of ORDER) { const t = document.getElementById('m-' + m).content; let head = { t: D.mods[m].t, a: '' }, buf = D.mods[m].s + ' '; const push = () => IDX.push({ m, h: head.t, a: head.a, x: buf.replace(/\s+/g, ' '), nh: norm(head.t), n: norm(buf) }); const walk = (n) => { for (const c of n.children) { if (/^H[23]$/.test(c.tagName)) { push(); head = { t: c.textContent, a: c.id.split('--')[1] }; buf = ''; } else if (c.tagName === 'SECTION') walk(c); else if (!c.classList.contains('lab')) buf += (c.matches('figure,div,ul,ol') ? [...c.querySelectorAll('td,th,li,p,text,b,small,pre,figcaption')].filter((x) => !x.querySelector('p,li,td')).map((x) => x.textContent).join(' ') : c.textContent) + ' '; } }; walk(t); push(); }
  for (const g of D.glo) IDX.push({ m: g.m, h: g.term, a: '', g: 1, x: g.def.replace(/<[^>]+>/g, ''), nh: norm(g.term + ' ' + g.fr), n: norm(g.def) }); return IDX; }
function search(q) {
  const ws = norm(q).split(/\s+/).filter((w) => w.length > 1); cur = 0; if (!ws.length) { sr.innerHTML = '<li class="none">Tape un mot du cours, un paramètre ou un terme anglais.</li>'; return; }
  const r = index().map((d) => { let s = 0; for (const w of ws) { const a = d.nh.includes(w), b = d.n.includes(w); if (!a && !b) return null; s += (a ? 8 : 0) + (b ? 1 + Math.min(3, d.n.split(w).length - 1) : 0); } return [s + (d.g ? 2 : 0), d]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 14);
  sr.innerHTML = r.map(([, d], i) => { const at = Math.max(0, d.n.indexOf(ws[0]) - 50); let x = e(d.x.slice(at, at + 150)); return `<li><a href="#/m/${d.m}${d.a ? '/' + d.a : ''}" class="${i ? '' : 'on'}"><b>${e(d.h)}</b><small>${d.g ? 'Glossaire, ' : ''}${e(D.mods[d.m]?.t || '')}</small><small>${at ? '… ' : ''}${x}${at + 150 < d.x.length ? ' …' : ''}</small></a></li>`; }).join('') || `<li class="none">Rien pour « ${e(q)} ». Essaie le terme anglais ou un mot plus court.</li>`;
}
const openSearch = () => { if (S.cur && route()[0] === 'passer') return; dlg.showModal(); si.select(); search(si.value); };
$('#search-open').onclick = openSearch; si.oninput = () => search(si.value);
addEventListener('keydown', (ev) => { if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); if (!dlg.open) openSearch(); } });
dlg.addEventListener('keydown', (ev) => { const a = $$('a', sr); if (!a.length) return; if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); a[cur]?.classList.remove('on'); cur = (cur + (ev.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length; a[cur].classList.add('on'); a[cur].scrollIntoView({ block: 'nearest' }); } if (ev.key === 'Enter') { ev.preventDefault(); a[cur].click(); } });
dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.closest('a')) dlg.close(); });

/* ---------- Routes ---------- */
let cleanup = null;
const route = () => { let x = location.hash.replace(/^#\/?/, ''); try { x = decodeURIComponent(x); } catch { /* adresse mal formée */ } return x.split('/'); };
let prev = null;
function render() {
  const r = route(); if (r[0] === 'm' && prev && prev[0] === 'm' && prev[1] === r[1] && r[2]) { document.getElementById(`${r[1]}--${r[2]}`)?.scrollIntoView(); prev = r; return; }
  cleanup?.(); cleanup = null; const v = { '': home, m: () => moduleView(r[1], r[2]), programme, 'examens-blancs': exams, passer: sit, resultat: () => result(+r[1]), entrainement: training, flashcards: () => flash(D.mods[r[1]] ? r[1] : null), fiches: sheets, glossaire: glossary, examen: () => staticPage('examen'), 'auto-evaluation': () => staticPage('auto-evaluation') }[r[0]] || notFound;
  if (!(r[0] === 'm' && r[2])) scrollTo(0, 0); v(); drawSide(); const t = $('h1', main)?.textContent; document.title = r[0] ? `${t} | Certif Claude` : 'Certif Claude : cours et examens blancs CCAR-P et CCDV-P'; if (prev && !main.contains(document.activeElement)) main.focus({ preventScroll: true }); prev = r;
}
addEventListener('hashchange', () => { if (!location.hash.startsWith('#/') && location.hash) return; render(); });
render();
})();
