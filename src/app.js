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

const PI = Object.fromEntries(D.parts.map((p, i) => [p.id, i])); // numéro du quartier
const film = (m) => D.films[m] || {};
const vg = (x, cls) => { const [t, o] = Array.isArray(x) ? x : [x, {}]; return KIT[t] ? FILM.still(t, o || {}, cls) : ''; };
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- État ---------- */
const KEY = 'certifclaude.v1';
const FRAMED = window.top !== window; // dans un artefact, ni téléchargement ni impression
const blank = () => ({ v: 1, filter: 'all', read: {}, q: {}, cards: {}, exams: [], cur: null, last: null, mode: 'img', seen: {}, run: 0, best: 0 });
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
const lights = (m) => D.quiz[m].map((q) => S.q[q.id]?.last === 1);
const tower = (m, on) => { const l = (on || lights(m)).slice().sort((a, b) => b - a); return VILLE.immeuble(PI[D.mods[m].p], l, l.length, D.mods[m].m, film(m).embleme, D.parts[PI[D.mods[m].p]].modules.indexOf(m)); };
/* Confettis : une pluie, ou un éclat qui part d'un élément. */
const INKS = ['lamp', 'red', 'blue', 'green', 'pink', 'teal', 'purple'];
const party = (from) => { sfx('confetti'); if (calm()) return; const c = document.createElement('div'), n = from ? 34 : 120; c.className = 'conf' + (from ? ' burst' : ''); const b = from?.getBoundingClientRect(); const x = b ? b.left + b.width / 2 : 0, y = b ? b.top + b.height / 2 : 0;
  c.innerHTML = Array.from({ length: n }, (_, i) => { const a = Math.random() * 6.28, d = 60 + Math.random() * 190; return `<i class="${i % 3 ? '' : 'rd'}" style="${from ? `left:${x}px;top:${y}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 60}px` : `left:${Math.random() * 100}%;--x:${Math.random() * 240 - 120}px;animation-delay:${Math.random() * 0.7}s`};background:var(--k-${INKS[i % 7]});--w:${Math.random() * 1080 - 540}deg"></i>`; }).join(''); document.body.append(c); setTimeout(() => c.remove(), 3600); };
/* Prises pour le son : src/sound.js écoute cet événement, rien ne dépend de lui. */
const sfx = (name, detail) => document.dispatchEvent(new CustomEvent('cc:sfx', { detail: { name, ...detail } }));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const YES = ['Exact !', 'Bien vu !', 'Une fenêtre de plus !', "D'accord, d'accord. Frimeur.", 'Propre.', 'Tu as repéré la cause, pas le symptôme.', 'Le distracteur est vexé.', 'Ça passe en prod.', 'Aucun rollback nécessaire.', 'Je note : tu sais lire un énoncé.', 'Facile, hein ? Attends la suivante.', 'Le jury se lève.'];
const NO = ["Tu as cliqué avec assurance. C'est beau, l'assurance.", "J'ai ri. Puis j'ai eu mal pour la prod.", 'Ce distracteur a été écrit pour toi.', '429 : trop de mauvaises réponses.', 'Accord entre toi et la bonne réponse : kappa 0,00.', 'Tu viens de déployer un vendredi soir.', 'Même un retry sans clé ferait moins de dégâts.', 'On met ça dans le postmortem. Sans blâme. Enfin, presque.', 'Hallucination détectée. Côté humain, cette fois.', 'Je garde cette réponse pour le bêtisier.', "C'était presque ça. Non, je suis gentil : c'était pas ça.", 'Le bouton « au hasard » aurait fait mieux.', 'Ta réponse a été refusée par un hook.', 'Contexte plein ? Tu veux que je compacte ?', 'Le chat du voisin avait la bonne.', 'Rollback immédiat de cette idée.', 'Tu as traité le symptôme. Il te remercie.', 'Courageux. Faux, mais courageux.', "L'intrus applaudit. C'est mauvais signe.", 'Je préviens la personne d’astreinte ?'];
const ROW = ["Deux d'affilée. On ouvre un incident ?", 'Trois de suite. Le burn rate de ta fierté dépasse le seuil.', "Quatre. À ce stade, c'est un choix artistique.", 'Je coupe le circuit breaker. Va ouvrir une porte du cours, je t’attends.'];
const GAGS = ['Pas les antennes !', 'Je lis un million de tokens, et toi tu me chatouilles.', 'Clique sur le tram, pour voir.', "Le soleil aussi, ça se clique.", "Je n'ai aucune mémoire entre deux requêtes. Tu peux recommencer.", 'stop_reason : chatouilles.', "Je brille à l'effort max.", "Un sous-agent s'occupe déjà de ta question.", 'Tu cherches une fenêtre à allumer ? Essaie le dé.', 'Je suis une luciole. Pas une guêpe. On me le demande souvent.'];
const chips = (list) => list.map((o) => `<a class="chip ${o[0]}" href="#/programme" title="${e(OBJ[o]?.en || '')}">${o}</a>`).join(' ');

/* ---------- Sommaire ---------- */
const LINKS = [['', 'La ville'], ['examen', "L'examen en clair"], ['programme', 'Programme officiel'], ['examens-blancs', 'Examens blancs'], ['entrainement', 'Entraînement ciblé'], ['flashcards', 'Flashcards'], ['fiches', 'Fiches de révision'], ['glossaire', 'Glossaire'], ['auto-evaluation', 'Auto-évaluation du site']];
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
$('#theme').onclick = () => { document.documentElement.classList.add('fondu'); setTimeout(() => document.documentElement.classList.remove('fondu'), 900); const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; S.theme = t; save(); };

/* ---------- Question ---------- */
const shuffle = (a, seed) => { const r = a.map((_, i) => i); let x = seed >>> 0 || 1; for (let i = r.length - 1; i > 0; i--) { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const hash = (s) => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
const isRight = (q, pick) => q.options.every((o, i) => o.ok === pick.includes(i));
const LV = ['', 'Base', 'Niveau examen', 'Difficile'];
/* mode : 'learn' corrige tout de suite, 'exam' ne montre rien, 'review' montre la correction */
function question(q, { mode = 'learn', pick: pick0 = [], label = '', seed = 1, instant = false, onPick, onDone }) {
  const el = document.createElement('div'); el.className = `q ${q.type}`; let sel = [...pick0], done = mode === 'review', line = '';
  const ord = shuffle(q.options, hash(q.id) ^ (seed * 7919)); const need = q.options.filter((o) => o.ok).length;
  function draw(focus) {
    const right = done && isRight(q, sel);
    el.innerHTML = `<div class="q-h"><b>${label}</b>${mode === 'exam' ? '' : `<span>${LV[q.level]}</span>`}<span class="grow"></span>${mode === 'exam' ? '' : chips(q.obj)}</div>
      <div class="q-s">${q.stem}</div>
      <div role="${q.type === 'single' ? 'radiogroup' : 'group'}" aria-label="Réponses">${ord.map((i) => { const o = q.options[i], c = sel.includes(i); const cls = done ? (o.ok ? ' good' : c ? ' wrong' : '') : '';
        return `<button class="opt${cls}" role="${q.type === 'single' ? 'radio' : 'checkbox'}" aria-checked="${c}" data-i="${i}"${done ? ' disabled' : ''}><i></i><span>${o.t}</span>${done ? `<span class="why"><span class="vd">${o.ok ? (c ? 'Bien vu.' : 'Bonne réponse, pas cochée.') : c ? 'Non.' : ''}</span> ${o.why}</span>` : ''}</button>`; }).join('')}</div>
      ${done ? `<p class="tk"><span>Le principe :</span> ${q.takeaway}</p>` : ''}
      ${mode === 'learn' && done ? `<div class="fb ${right ? 'yes' : 'no'}" role="status">${vg(['claude', right ? { humeur: 'content', lueur: 1 } : { humeur: 'rire', lueur: 0.2 }])}<div><b>${right ? 'Juste' : 'Raté'}</b>${line}</div></div>` : ''}
      ${mode === 'learn' ? `<div class="row" style="margin-top:.8rem">${done ? (instant ? '' : `<button class="btn sm" data-a="again">Refaire</button>`) : q.type === 'single' && instant ? '' : `<button class="btn pri" data-a="ok"${sel.length ? '' : ' disabled'}>Valider</button>${q.type === 'multi' ? `<span class="crumb" style="margin:0">${sel.length} sur ${need} cochées</span>` : ''}`}</div>` : ''}`;
    if (focus != null) $(`[data-i="${focus}"]`, el)?.focus({ preventScroll: true });
  }
  function check() { done = true; const ok = isRight(q, sel), F = film(q.src); S.run = ok ? Math.max(0, S.run || 0) + 1 : Math.min(0, S.run || 0) - 1; if (S.run > (S.best || 0)) S.best = S.run;
    line = ok ? (S.run >= 3 ? `${S.run} d'affilée. ` : '') + pick(YES.concat(F.bravos || [])) : S.run <= -2 ? ROW[Math.min(3, -S.run - 2)] : pick(NO.concat(F.moqueries || [], F.moqueries || []));
    record(q.id, ok); save(); draw(); sfx(ok ? 'answer-right' : 'answer-wrong', { streak: S.run }); el.classList.add(ok ? 'win' : 'lose'); if (ok) party($('.fb .vg', el)); score(); onDone?.(ok); }
  el.addEventListener('click', (ev) => {
    const o = ev.target.closest('.opt'), a = ev.target.closest('[data-a]')?.dataset.a;
    if (o && !done) { const i = +o.dataset.i; sel = q.type === 'single' ? [i] : sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]; draw(i); onPick?.(sel); if (instant && q.type === 'single') check(o); }
    if (a === 'ok') check(ev.target);
    if (a === 'again') { done = false; sel = []; seed++; draw(); }
  });
  el.addEventListener('keydown', (ev) => { if (!['ArrowDown', 'ArrowUp'].includes(ev.key) || !ev.target.closest('.opt')) return; ev.preventDefault(); const a = $$('.opt', el), i = a.indexOf(ev.target.closest('.opt')); a[(i + (ev.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length].focus(); });
  draw(); return el;
}

/* ---------- Vues ---------- */
const tpl = (id) => document.getElementById(id)?.content.cloneNode(true);
const page = (html, wide) => { main.replaceChildren(h(`<div class="page${wide ? ' wide' : ''}">${html}</div>`)); const p = main.firstElementChild; banner(p); return p; };
/* Bandeau illustré des pages hors modules : le titre de la page, et une petite troupe qu'on peut bousculer. */
const TROUPE = {
  examen: ['p5', [['panneau', {}], ['humain', { humeur: 'inquiet' }], ['claude', { chapeau: 'diplome', humeur: 'content' }], ['trophee', {}]]],
  programme: ['p0', [['carte', {}], ['claude', { chapeau: 'facteur' }], ['boussole', {}], ['drapeau', {}]]],
  'examens-blancs': ['p1', [['horloge', { v: 0.15 }], ['humain', { humeur: 'inquiet', cheveux: 'long', teinte: 'purple' }], ['pile', { n: 6 }], ['claude', { chapeau: 'juge' }]]],
  resultat: ['p5', [['graphe', {}], ['claude', { chapeau: 'juge' }], ['humain', {}]]],
  entrainement: ['p6', [['cible', {}], ['claude', { chapeau: 'casque', humeur: 'content' }], ['aimant', {}], ['code', { ecran: 'go' }]]],
  flashcards: ['p2', [['pile', { n: 5 }], ['claude', { humeur: 'pense' }], ['enveloppe', {}], ['ampoule', {}]]],
  fiches: ['p4', [['livre', {}], ['liste', { coches: 4 }], ['claude', { chapeau: 'detective' }], ['loupe', {}]]],
  glossaire: ['p3', [['etagere', { v: 1 }], ['humain', { teinte: 'teal' }], ['claude', { chapeau: 'chef' }], ['livre', {}]]],
  'auto-evaluation': ['p8', [['balance', { v: 0.6 }], ['claude', { chapeau: 'detective', humeur: 'inquiet' }], ['liste', { coches: 3 }], ['loupe', {}]]],
};
function banner(p) {
  const t = TROUPE[route()[0]], h1 = $(':scope > h1', p); if (!t || !h1) return;
  const crumb = h1.previousElementSibling, lead = h1.nextElementSibling?.tagName === 'P' ? h1.nextElementSibling : null, b = h(`<div class="hero duo sub" data-p="${t[0]}"><div></div><div class="troupe">${t[1].map((x, i) => `<button tabindex="-1" aria-hidden="true" style="--i:${i}">${vg(x)}</button>`).join('')}</div></div>`).firstElementChild;
  lead?.classList.add('lead'); b.firstElementChild.append(...[crumb, h1, lead].filter(Boolean)); p.before(b);
  b.addEventListener('click', (ev) => { const x = ev.target.closest('button'); if (!x) return; x.classList.remove('saut'); void x.offsetWidth; x.classList.add('saut'); if (Math.random() < 0.35) say(pick(GAGS)); });
}
const FOOT = `<p class="foot">Site indépendant, sans lien avec Anthropic. Faits vérifiés le 25 décembre 2026. Les questions sont originales : aucune ne vient d'un examen réel. Ta progression reste dans ce navigateur.</p>`;

function map(k) {
  const x = D.bp[k];
  return `<div class="map ${k}" role="group" aria-label="Carte du programme ${x.code}">${x.domains.map((d) => `<div class="map-d" style="flex:${d.weight} 1 0">${d.obj.map((o) => { const m = mastery(o[0]); const t = ORDER.find((i) => D.mods[i].o[0] === o[0]) || ORDER.find((i) => D.mods[i].o.includes(o[0])); return `<a class="map-c" style="--v:${Math.round(m.v * 100)}%" href="#/m/${t}" title="${o[0]} ${e(o[1])} : ${m.n ? pct(m.v) : 'pas encore testé'}"><b>${o[0].slice(1)}</b></a>`; }).join('')}<div class="map-l"><b>${d.weight}\u00a0%</b>${e(d.fr)}</div></div>`).join('')}</div>`;
}
function next() { const l = ORDER.filter(inFilter); const k = Math.max(0, l.indexOf(S.last)); return [...l.slice(k), ...l.slice(0, k)].find((m) => status(m) !== 'full') || l[0]; }

function street(n) {
  const deco = [['arbre', {}], ['lampadaire', null]];
  return D.parts.map((p, i) => { const ms = p.modules.filter((m) => D.mods[m] && inFilter(m)); if (!ms.length) return ''; const done = ms.filter((m) => status(m) === 'full').length;
    return `<div class="quart" data-p="${p.id}"><h3>${e(p.title)}</h3>${ms.map((m, k) => `${k % 2 ? '' : vg([deco[(k / 2 + i) % 2][0], { v: done / ms.length, teinte: ['green', 'teal', 'ochre'][i % 3] }], 'deco')}<a class="bat${m === n ? ' ici' : ''}" href="#/m/${m}" title="${lights(m).filter(Boolean).length} fenêtres allumées sur ${D.quiz[m].length}">${tower(m)}<span>${e(D.mods[m].t)}</span></a>`).join('')}</div>`; }).join('') + VILLE.tram();
}
function home() {
  const n = next(), min = ORDER.filter(inFilter).reduce((s, m) => s + D.mods[m].m, 0), total = Object.keys(QBY).length, started = Object.keys(S.q).length || Object.keys(S.read).length;
  const ks = S.filter === 'all' ? ['A', 'D'] : [S.filter], win = ORDER.flatMap(lights), on = win.filter(Boolean).length, ratees = ORDER.filter(inFilter).flatMap((m) => D.quiz[m]).filter((q) => S.q[q.id]?.last === 0).length, sues = allCards().filter((c) => S.cards[c.id]?.b > 0).length; void min; void total;
  const p = page(`<div class="ciel"><button class="astre" aria-label="Passer du jour à la nuit"></button>${VILLE.nuage('left:46%;top:2rem')}${VILLE.nuage('left:-2%;top:9rem;width:8rem;animation-delay:-6s')}<div class="in"><div><h1>Allume la ville, une notion à la fois</h1>
    <p class="lead">Chaque bâtiment cache un film, des portes et un défi. Chaque bonne réponse allume une fenêtre.</p>
    <p class="row"><a class="btn pri" href="#/m/${n}">${started ? 'Reprendre' : 'Commencer'} : ${e(D.mods[n].t)}</a><button class="btn" data-jeu="tout">${vg('de')}Surprends-moi</button></p>${canSave ? '' : '<p class="box trap"><b>Ta progression ne sera pas gardée</b> : ce navigateur bloque le stockage local.</p>'}</div>${vg(['claude', { humeur: 'content', lueur: 0.35 + (on / win.length) * 0.65, chapeau: 'facteur' }], 'hey')}</div>
    <div class="rue" tabindex="0" role="group" aria-label="La ville, un bâtiment par module">${street(n)}</div></div>
    <div class="rue-b"><button class="btn sm" data-r="-1" aria-label="Aller vers la gauche">◀</button><button class="btn sm" data-r="1" aria-label="Aller vers la droite">▶</button><span class="crumb" style="margin:0"><b>${on}</b> fenêtres allumées sur ${win.length}</span></div>
    <h2>Où tu en es</h2><div class="pret">${ks.map((k) => `<a class="${k}" href="#/programme"><b>${pct(examM(k))}</b><div class="bar ${k}"><i style="width:${examM(k) * 100}%"></i></div><strong>${D.bp[k].code}, ${D.bp[k].fr}</strong><br>Selon tes réponses et le poids officiel des domaines.</a>`).join('')}</div>
    <div class="jouets">
      <button class="jouet" data-jeu="tout" data-p="p4">${vg('de')}<b>Une question surprise</b><span>N'importe laquelle. Là, maintenant.</span></button>
      <button class="jouet" data-jeu="miss" data-p="p7"${ratees ? '' : ' disabled'}>${vg(['intrus', { humeur: ratees ? '' : 'surpris' }])}<b>Me venger</b><span>${ratees ? pl(ratees, 'question ratée', 'questions ratées') + ' à reprendre' : "Rien à venger. Pour l'instant."}</span></button>
      <a class="jouet" href="#/flashcards" data-p="p2">${vg(['pile', { n: 5 }])}<b>Tirer une carte</b><span>${pl(sues, 'flashcard sue', 'flashcards sues')} sur ${allCards().length}</span></a>
      <a class="jouet" href="#/examens-blancs" data-p="p1">${vg(['horloge', { v: 0.15 }])}<b>Examen blanc</b><span>${S.exams.length ? `Meilleur score : ${pct(Math.max(...S.exams.map((r) => r.g / r.n)))}` : '70 questions, 120 minutes, en anglais'}</span></a></div>
    <h2>Ta progression</h2><p>Elle est gardée dans ce navigateur. Exporte-la pour la retrouver sur un autre appareil.</p>
    <p class="row"><button class="btn sm" data-a="exp">${FRAMED ? 'Copier ma progression' : 'Exporter'}</button><button class="btn sm" data-a="imp">Importer</button><button class="btn sm ghost" data-a="rst">Tout effacer</button><input type="file" accept="application/json" hidden></p><div id="paste" hidden><label>Colle ici une progression copiée, ou <button class="btn sm" data-a="file">choisis un fichier</button><textarea rows="4" style="width:100%;margin:.6rem 0" spellcheck="false"></textarea></label><button class="btn sm pri" data-a="load">Charger</button></div><p role="status" class="crumb" id="msg"></p>${FOOT}`, true); p.classList.add('home');
  const rue = $('.rue', p); rue.style.setProperty('--long', rue.scrollWidth + 'px'); const ici = $('.ici', rue); if (ici) rue.scrollLeft = Math.max(0, ici.offsetLeft + ici.parentElement.offsetLeft - rue.clientWidth / 2.4);
  $$('[data-r]', p).forEach((b) => { b.onclick = () => rue.scrollBy({ left: +b.dataset.r * rue.clientWidth * 0.8, behavior: calm() ? 'auto' : 'smooth' }); });
  $('.astre', p).onclick = () => $('#theme').click(); $('.hey', p).onclick = (ev) => { const x = ev.currentTarget; x.classList.remove('tour'); void x.getBoundingClientRect(); x.classList.add('tour'); say(pick(GAGS)); }; $('.tram', p).onclick = (ev) => { say('Ding ding !'); party(ev.currentTarget); }; reveal();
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

/* Une correction est longue : sur téléphone, la question suivante apparaîtrait au-dessus de l'écran. On y remonte. */
const suivre = (el) => { if (el && el.getBoundingClientRect().top < 70) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); };
/* Une question à la fois. Une ratée revient trois cartes plus loin, jusqu'à ce qu'elle soit juste. */
function deck(box, qs, { onLight, end, door } = {}) {
  const todo = qs.filter((q) => !S.q[q.id]), miss = qs.filter((q) => S.q[q.id]?.last === 0); let line = [...todo, ...miss], again = false, on = false, idx = 0;
  box.addEventListener('click', (ev) => { if (!on && ev.target.closest('.opt')) { on = true; sfx('quiz-start', { mode: 'module', total: line.length }); } }, true);
  const show = () => { const q = line[0]; if (!q) return finish();
    const left = line.length, el = question(q, { instant: true, seed: (S.q[q.id]?.n || 0) + 1, label: S.q[q.id]?.last === 0 ? 'Elle revient' : again ? 'On rejoue' : left > 1 ? `Encore ${left}` : 'La dernière',
      onDone: (ok) => { line.shift(); if (!ok) line.splice(Math.min(3, line.length), 0, q); onLight?.(ok); const r = h(`<div class="row next">${!ok && door?.(q) ? `<button class="btn" data-d>${vg('porte')}Ouvrir la porte qui l'explique</button>` : ''}<button class="btn pri" data-n>${line.length ? (ok ? 'Encore une' : 'Me venger') : 'Voir le résultat'}</button></div>`);
        const b = $('[data-n]', r), d = $('[data-d]', r); b.onclick = show; if (d) d.onclick = () => { show(); door(q, true); }; $('.row:last-child', el)?.remove(); el.append(r); b.focus({ preventScroll: true }); } });
    el.classList.add('deal'); box.replaceChildren(el); if (on) { sfx('question', { index: ++idx }); suivre(el); } };
  const finish = () => { if (on) sfx('quiz-end', { score: qs.filter((q) => S.q[q.id]?.last).length / qs.length }); on = false; const g = qs.filter((q) => S.q[q.id]?.last).length; box.innerHTML = `<div class="q fin">${vg(['claude', { humeur: 'content', lueur: 1, chapeau: 'couronne' }])}<div><h3>Tout est allumé</h3><p>${g} fenêtres sur ${qs.length}. ${end?.text || ''}</p><div class="row"><button class="btn" data-z>Rejouer</button>${end?.link || ''}</div></div></div>`; suivre(box.firstElementChild); $('[data-z]', box).onclick = () => { again = true; line = shuffle(qs, Date.now() % 1e6).map((i) => qs[i]); idx = 0; show(); }; };
  show(); return () => on && sfx('quiz-leave');
}
const REST = { 'pieges-d-examen': ['intrus', "Là où tout le monde tombe"], 'fiche-de-revision': [['liste', { coches: 4 }], "Tout tient sur une page"] };
function moduleView(id, anchor) {
  const m = D.mods[id]; if (!m) return notFound();
  S.last = id; save(); const p = D.parts.find((x) => x.id === m.p), qs = D.quiz[id], all = ORDER.filter(inFilter), list = all.includes(id) ? all : ORDER, i = list.indexOf(id), F = film(id), nx = list[i + 1];
  main.replaceChildren(h(`<div class="hero${F.temps ? ' duo' : ''}" data-p="${m.p}"><div><p class="crumb">${e(p.title)}</p><h1>${e(m.t)}</h1><p class="lead">${e(m.s)}</p><div class="metas">${chips(m.o)}</div></div>${F.temps ? '<div id="film"></div>' : ''}</div>
    <div class="mod" data-p="${m.p}">
    <section class="jeu" id="${id}--qcm"><div class="qwin"><div id="tour">${tower(id)}</div></div><div id="deck"></div></section>
    <section class="retourne"><h2>Retourne les cartes</h2><div id="flips"></div></section>
    <section class="cours"><div class="row between"><h2>Ouvre une porte</h2><button class="btn sm" id="tout"></button></div><div class="portes" id="portes"></div><article class="page" id="body"></article></section>
    <div class="page"><p class="row"><a class="btn" href="#/flashcards/${id}">${vg(['pile', { n: 4 }])}${pl(D.cards[id].length, 'flashcard')} sur ce module</a></p>
    <details class="src"><summary>Sources vérifiées</summary><ul>${(m.src || []).map((x) => `<li><a href="${e(x.url)}" target="_blank" rel="noopener">${e(x.title)}</a></li>`).join('')}</ul></details>
    <div class="pn">${i > 0 ? `<a href="#/m/${list[i - 1]}">${tower(list[i - 1])}<span><small>À gauche</small>${e(D.mods[list[i - 1]].t)}</span></a>` : ''}${nx ? `<a href="#/m/${nx}"><span><small>À droite</small>${e(D.mods[nx].t)}</span>${tower(nx)}</a>` : ''}</div>${FOOT}</div></div>`));
  const body = $('#body'); body.replaceChildren(tpl('m-' + id)); dress(id, F);
  const secs = $$(':scope > section', body), key = (x) => $('h2', x).id.split('--')[1], seen = () => (S.seen[id] ??= {});
  /* Cartes à retourner */
  const min = secs.find((x) => key(x) === 'en-une-minute'); if (min) { $('#flips').replaceChildren(...$$('li', min).filter((li) => li.parentElement.parentElement === min).map((li, k) => { const c = document.createElement('button'), f = (F.minute || [])[k] || {}, b = $('strong', li)?.textContent; c.className = 'flip'; c.style.setProperty('--i', k); c.setAttribute('aria-expanded', false); c.innerHTML = `<span class="f1">${vg(f.dessin || pick(['ampoule', 'loupe', 'puzzle', 'boussole', 'cle']))}<b>${f.devant ? e(f.devant) : e(b || 'Et celle-ci ?')}</b></span><span class="f2">${li.innerHTML}</span>`; if (seen()['c' + k]) c.classList.add('vu'); c.onclick = () => { const o = c.classList.toggle('on'); sfx('flip'); c.setAttribute('aria-expanded', o); if (o && !seen()['c' + k]) { seen()['c' + k] = 1; c.classList.add('vu'); save(); if ($$('.flip.vu').length === $$('.flip').length) party(c); } }; return c; })); min.remove(); }
  /* Portes */
  const rooms = secs.filter((x) => x !== min && $('h2', x)), grid = $('#portes'); let open = null;
  const face = (x) => { const k = key(x), P = (F.portes || {})[k] || {}, R = REST[k] || []; return { d: P.dessin || R[0] || 'livre', a: P.accroche || R[1] || '', t: ($('h2>span', x) || $('h2', x)).textContent }; };
  const paint = () => { $$('button', grid).forEach((b, k) => { const x = rooms[k], v = seen()[key(x)]; b.classList.toggle('vu', !!v); b.setAttribute('aria-expanded', open === x || S.mode === 'txt'); }); $('#tout').textContent = S.mode === 'txt' ? 'Tout refermer' : 'Tout ouvrir'; };
  const enter = (x, go) => { open = x; rooms.forEach((r) => { r.hidden = S.mode !== 'txt' && r !== x; }); if (x) { seen()[key(x)] = 1; save(); x.classList.remove('entre'); void x.offsetWidth; x.classList.add('entre'); if (go) sfx('door'); if (go) x.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); } paint(); };
  grid.replaceChildren(...rooms.map((x, k) => { const c = face(x), b = document.createElement('button'); b.className = 'porte'; b.style.setProperty('--i', k); b.innerHTML = `<span class="bat-p">${vg(c.d)}</span><span class="txt"><b>${e(c.a || c.t)}</b>${c.a ? `<small>${e(c.t)}</small>` : ''}</span>`; b.onclick = () => (open === x && S.mode !== 'txt' ? enter(null) : enter(x, true)); return b; }));
  rooms.forEach((x, k) => { const r = h(`<div class="row sortie"><button class="btn sm" data-u>Retour aux portes</button>${rooms[k + 1] ? '<button class="btn sm pri" data-v>Porte suivante</button>' : ''}</div>`); $('[data-u]', r).onclick = () => { if (S.mode !== 'txt') enter(null); $('.cours').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); }; const v = $('[data-v]', r); if (v) v.onclick = () => enter(rooms[k + 1], true); x.append(r); });
  $('#tout').onclick = () => { S.mode = S.mode === 'txt' ? 'img' : 'txt'; save(); $$('.fold', body).forEach((f) => f.set(S.mode === 'txt')); enter(S.mode === 'txt' ? rooms[0] : null); };
  $$('.lab', main).forEach((l) => window.LABS[l.dataset.lab]?.(l));
  const byKey = (k) => rooms.find((x) => key(x) === k || x.querySelector(`[id="${CSS.escape(id + '--' + k)}"]`)); enter(null);
  const reel = F.temps ? FILM.mount($('#film'), F) : null;
  const leave = deck($('#deck'), qs, { door: (q, go) => { const x = byKey((F.indices || {})[q.id] || '-'); if (go && x) enter(x, true); return x; }, onLight: (ok) => { const t = $('#tour'); t.innerHTML = tower(id); if (ok) sfx('window'); t.className = ok ? 'yes' : 'no'; void t.offsetWidth; t.classList.add('hop'); if (qs.every((q) => S.q[q.id]?.last)) party(); drawSide(); },
    end: { text: 'Le bâtiment brille.', link: nx ? `<a class="btn pri" href="#/m/${nx}">${e(D.mods[nx].t)}</a>` : '' } });
  S.read[id] ??= Date.now(); reveal();
  cleanup = () => { leave(); reel?.stop(); DGIO?.disconnect(); DGIO = null; };
  goAnchor = (k) => { if (k === 'qcm') return $('.jeu').scrollIntoView(); if (k === 'en-une-minute') return $('.retourne').scrollIntoView(); const x = byKey(k); if (x) { enter(x); (document.getElementById(`${id}--${k}`) || x).scrollIntoView(); } };
  if (anchor) requestAnimationFrame(() => goAnchor(anchor));
}
let goAnchor = null;
/* Apparition au défilement */
function reveal() { if (calm()) return; const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('la'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -6% 0px' }); $$('.flip,.porte,.jouet,.pret>a', main).forEach((x) => { x.classList.add('rev'); io.observe(x); }); }
/* Question surprise, n'importe où, n'importe quand */
const JD = $('#jeu');
function surprise(what) {
  const all = ORDER.filter(inFilter).flatMap((m) => D.quiz[m]); let pool = what === 'miss' ? all.filter((q) => S.q[q.id]?.last === 0) : all.filter((q) => S.q[q.id]?.last !== 1); if (!pool.length) pool = all;
  const ord = shuffle(pool, Date.now() % 1e6).map((i) => pool[i]).slice(0, what === 'miss' ? 40 : 200); let n = 0; const box = $('#jeu-b');
  const show = () => { const q = ord[n++ % ord.length], mo = D.mods[q.src]; const el = question(q, { instant: true, seed: Date.now() % 997, label: mo.t, onDone: (ok) => { const r = h(`<div class="row next"><a class="btn" href="#/m/${q.src}">${tower(q.src)}Entrer dans le bâtiment</a><button class="btn pri">${ok ? 'Encore une' : 'Me venger'}</button></div>`); const b = $('button', r); b.onclick = show; $('.row:last-child', el)?.remove(); el.append(r); b.focus({ preventScroll: true }); } }); el.classList.add('deal'); box.dataset.p = mo.p; box.replaceChildren(el); JD.scrollTop = 0; if (n > 1) sfx('question', { index: n }); };
  show(); sfx('quiz-start', { mode: 'module', total: ord.length }); if (!JD.open) JD.showModal();
}
$('#jeu-x').onclick = () => JD.close(); JD.addEventListener('click', (ev) => { if (ev.target === JD || ev.target.closest('a')) JD.close(); }); JD.addEventListener('close', () => { sfx('quiz-leave'); if (route()[0] === '') { const x = $('.rue')?.scrollLeft; render(); if (x != null) $('.rue').scrollLeft = x; } });
document.addEventListener('click', (ev) => { const b = ev.target.closest('[data-jeu]'); if (b) surprise(b.dataset.jeu); });

/* Habille le cours : vignettes, cartes illustrées, détail replié, schémas en mouvement. */
let DGIO = null;
function dress(id, F) {
  const body = $('#body');
  $$('h2[id]', body).forEach((x) => { const v = (F.portes || {})[x.id.split('--')[1]]?.dessin || REST[x.id.split('--')[1]]?.[0]; if (v && vg(v)) { const s = document.createElement('span'); s.append(...x.childNodes); x.append(h(vg(v)), s); x.classList.add('hv'); } });
  for (const sec of $$('section', body)) { if (/s-(minute|fiche|traps)/.test(sec.className)) continue; const hid = []; let lead = 0, open = false;
    for (const x of [...sec.children]) { if (/^H[234]$/.test(x.tagName)) { lead = 0; open = false; continue; } const pic = x.matches('.dg,.lab,.box.key,.box.trap,.box.case,.box.example'); if (pic) { open = false; continue; }
      if (!lead || open) { lead++; open = x.tagName === 'P' && /[:\u00a0 ]:$|:$/.test(x.textContent.trim()); continue; } hid.push(x); }
    const words = hid.reduce((n, x) => n + x.textContent.split(/\s+/).length, 0); if (words < 45) continue; hid.forEach((x) => x.classList.add('more'));
    const b = document.createElement('button'); b.className = 'fold'; const set = (o) => { hid.forEach((x) => { x.hidden = !o; }); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Replier le détail' : `Lire le détail (${Math.max(1, Math.round(words / 180))} min)`; }; b.onclick = () => { const o = b.getAttribute('aria-expanded') === 'true'; set(!o); if (o) sec.scrollIntoView(); }; b.set = set; sec.append(b); set(S.mode === 'txt'); }
  $$('.dg', main).forEach(move);
}
const NS = 'http://www.w3.org/2000/svg';
function move(fig) {
  if (calm()) return; DGIO ??= new IntersectionObserver((es) => es.forEach((x) => { const s = $('svg', x.target); if (x.isIntersecting) { x.target.classList.add('go'); s?.unpauseAnimations?.(); } else s?.pauseAnimations?.(); }), { threshold: 0.2 });
  const svg = $('svg', fig);
  if (!svg) { fig.classList.add('pre'); $$('.mx-c', fig).forEach((c, i) => c.style.setProperty('--i', i)); DGIO.observe(fig); return; }
  const seq = fig.classList.contains('dg-seq'), E = $$('path.e', svg), len = E.map((p) => p.getTotalLength()), sum = len.reduce((a, b) => a + b + 90, 0);
  E.forEach((p, i) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('class', 'mv'); c.setAttribute('r', seq ? 5.5 : 4.5); const v = 130; let t0 = 0; for (let k = 0; k < i; k++) t0 += len[k] + 90;
    /* seq : un message à la fois, dans l'ordre. flow : chaque flèche a son flux. */
    const dur = seq ? sum / v : Math.max(1.6, len[i] / 70 + 1.1), a = seq ? t0 / sum : 0, b = seq ? (t0 + len[i]) / sum : 0.8, f = (x) => Math.min(1, Math.max(0, x)).toFixed(4);
    const kt = a > 0 ? `0;${f(a)};${f(b)};1` : `0;${f(b)};1`, kp = a > 0 ? '0;0;1;1' : '0;1;1', op = a > 0 ? `0;${f(a)};${f(Math.min(b, 0.9999))};1` : `0;${f(b)};1`;
    c.innerHTML = `<animateMotion dur="${dur.toFixed(2)}s" begin="${seq ? 0 : ((i * 0.37) % 1.6).toFixed(2)}s" repeatCount="indefinite" path="${p.getAttribute('d')}" keyTimes="${kt}" keyPoints="${kp}" calcMode="linear"/><animate attributeName="opacity" dur="${dur.toFixed(2)}s" begin="${seq ? 0 : ((i * 0.37) % 1.6).toFixed(2)}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${op}" values="${a > 0 ? '0;1;0;0' : '1;0;0'}"/>`; c.setAttribute('opacity', 0); p.after(c); });
  /* De petits personnages sur les boîtes, selon leur rôle. */
  $$('rect.n', svg).forEach((r) => { const role = ['claude', 'human', 'danger'].find((k) => r.classList.contains('r-' + k)); if (!role || +r.getAttribute('height') < 30 || (seq && +r.getAttribute('y') > 4)) return; const w = +r.getAttribute('width'); if (w < 92) return; const g = document.createElementNS(NS, 'g'), x = +r.getAttribute('x') + 17, y = +r.getAttribute('y') + (seq ? 3 : 3); g.setAttribute('class', 'k pers'); g.setAttribute('transform', `translate(${x} ${y}) scale(.25)`); g.setAttribute('stroke-width', 5); g.innerHTML = KIT[{ claude: 'claude', human: 'humain', danger: 'intrus' }[role]][2]({ lueur: 0 }); svg.append(g); });
  const [, , vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number), up = 30; svg.setAttribute('viewBox', `0 ${-up} ${vw} ${vh + up}`); svg.setAttribute('height', vh + up);
  svg.pauseAnimations?.(); DGIO.observe(fig);
}

function programme() {
  const ks = S.filter === 'all' ? ['A', 'D'] : [S.filter];
  page(`<h1>Le programme officiel, objectif par objectif</h1><p class="lead">Les 64 objectifs des deux guides d'examen, reformulés en français, avec les modules qui les enseignent et ta maîtrise actuelle.</p>
    <p>Les numéros comme A3.5 ou D2.1 sont les nôtres : les guides listent les objectifs sans les numéroter.</p>
    ${ks.map((k) => { const x = D.bp[k]; return `<h2>${x.code}, ${x.name}</h2><p>Guide ${e(x.version)}. <a href="${x.guide}" target="_blank" rel="noopener">Ouvrir le PDF officiel</a></p>${map(k)}${x.domains.map((d) => `<h3>${d.id}. ${e(d.name)} (${d.weight}\u00a0%)</h3><div class="bar ${k}"><i style="width:${domM(d) * 100}%"></i></div><div class="tw"><table><thead><tr><th>Objectif</th><th>Ce qu'il faut savoir faire</th><th>Modules</th><th>Maîtrise</th></tr></thead><tbody>${d.obj.map((o) => { const m = mastery(o[0]); return `<tr><td><span class="chip ${k}">${o[0]}</span><br>${e(o[1])}</td><td>${e(o[2])}</td><td>${ORDER.filter((i) => D.mods[i].o.includes(o[0])).map((i) => `<a href="#/m/${i}">${e(D.mods[i].t)}</a>`).join('<br>')}</td><td>${m.n ? pct(m.v) : 'à tester'}</td></tr>`; }).join('')}</tbody></table></div>`).join('')}`; }).join('')}${FOOT}`, true);
}

/* Examens blancs */
const DUR = 120 * 60;
function exams() {
  const c = S.cur, cx = c && D.exams.find((x) => x.id === c.id);
  const p = page(`<h1>Examens blancs</h1><p class="lead">70 questions en 120 minutes, avec la répartition officielle des domaines. Énoncés en anglais, comme le jour J, corrections en français.</p>
    ${cx ? `<div class="verdict"><b>${e(cx.title)} en cours.</b> ${Object.keys(c.a).length} réponses sur ${cx.questions.length}, ${Math.max(0, Math.ceil((DUR - c.used) / 60))} minutes restantes.<p class="row" style="margin:.7rem 0 0"><a class="btn pri" href="#/passer">Reprendre</a></p></div>` : ''}
    <div class="jouets">${D.exams.map((x) => { const h1 = S.exams.filter((r) => r.id === x.id); const b = Math.max(0, ...h1.map((r) => r.g / r.n)); const k = D.exams.indexOf(x); return `<button class="jouet ${x.exam}" data-p="p${[1, 4, 2, 7][k % 4]}" data-x="${x.id}">${vg(['claude', { chapeau: b >= 0.8 ? 'couronne' : ['chef', 'juge', 'casque', 'pompier'][k % 4], lueur: b }])}<span class="chip ${x.exam}">${D.bp[x.exam].code}</span><h3>${e(x.title)}</h3><p>${h1.length ? `Meilleur résultat : ${pct(b)} en ${pl(h1.length, 'passage')}` : 'Pas encore passé'}</p></button>`; }).join('')}</div>
    <h2>Lire ton résultat</h2><p>Le seuil officiel est de 720 sur une échelle de 100 à 1 000. Cette échelle est calibrée par Anthropic et Pearson, donc 720 <b>ne veut pas dire</b> 72\u00a0% de bonnes réponses. Garde une marge : vise au moins 80\u00a0% ici, et aucun domaine sous 65\u00a0%.</p>
    <p>À l'examen réel, 10 questions sur 70 ne comptent pas et rien ne les signale. Ici, les 70 comptent.</p>
    ${S.exams.length ? `<h2>Tes passages</h2><div class="tw"><table><thead><tr><th>Examen</th><th>Date</th><th>Résultat</th><th></th></tr></thead><tbody>${S.exams.map((r, i) => `<tr><td>${e(D.exams.find((x) => x.id === r.id)?.title || r.id)}</td><td>${new Date(r.t).toLocaleDateString('fr-FR')}</td><td>${r.g}/${r.n} (${pct(r.g / r.n)})</td><td><a href="#/resultat/${i}">Voir la correction</a></td></tr>`).reverse().join('')}</tbody></table></div>` : ''}${FOOT}`, true);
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
  const end = () => { clearInterval(iv); const a = {}; let g = 0; for (const q of Q) { a[q.id] = c.a[q.id] || []; const ok = isRight(q, a[q.id]); if (ok) g++; record(q.id, ok); } S.exams.push({ id: x.id, t: Date.now(), g, n: Q.length, a, used: c.used, seed: c.seed }); S.cur = null; save(); sfx('quiz-end', { score: g / Q.length }); location.hash = '#/resultat/' + (S.exams.length - 1); };
  sfx('quiz-start', { mode: 'exam', total: Q.length }); let t0 = Date.now(), last10 = false; const iv = setInterval(() => { const n = Date.now(); c.used += Math.min(5, Math.round((n - t0) / 1000)); t0 = n; tick(); if (c.used % 5 === 0) save(); if (!last10 && c.used >= DUR - 600) { last10 = true; sfx('exam-final'); } if (c.used >= DUR) end(); }, 1000);
  cleanup = () => { clearInterval(iv); if (S.cur) { save(); sfx('quiz-leave'); } };
  p.addEventListener('click', (ev) => { const n = ev.target.closest('[data-n]'), a = ev.target.closest('[data-a]')?.dataset.a;
    if (n) { c.i = +n.dataset.n; show(); scrollTo(0, 0); } if (n || a === 'prev' || a === 'next') sfx('question', { index: c.i }); if (a === 'prev') { c.i--; show(); scrollTo(0, 0); } if (a === 'next') { c.i++; show(); scrollTo(0, 0); }
    if (a === 'flag') { const q = Q[c.i].id; if (c.f[q]) delete c.f[q]; else c.f[q] = 1; save(); nav(); } if (a === 'pause') location.hash = '#/examens-blancs';
    if (a === 'end') { const miss = Q.length - Object.keys(c.a).length; if (!sure) { sure = true; $('#em', p).textContent = miss ? `${pl(miss, 'question')} sans réponse. Clique encore pour terminer.` : 'Clique encore pour terminer et voir la correction.'; } else end(); } });
  tick(); show();
}
function result(i) {
  const r = S.exams[i], x = r && D.exams.find((y) => y.id === r.id); if (!x) return notFound();
  const v = r.g / r.n, rows = D.bp[x.exam].domains.map((d) => { const qs = x.questions.filter((q) => DOM[OBJ[q.obj[0]].d].id === d.id), g = qs.filter((q) => isRight(q, r.a[q.id] || [])).length; return { d, g, n: qs.length, v: g / qs.length }; });
  const weak = [...rows].sort((a, b) => a.v - b.v).filter((y) => y.v < 0.8).slice(0, 3);
  const p = page(`<p class="crumb">${e(x.title)}, ${new Date(r.t).toLocaleDateString('fr-FR')}, en ${Math.round(r.used / 60)} minutes</p><h1>${r.g} sur ${r.n}, soit ${pct(v)}</h1>
    <p class="lead">${v < 0.5 ? "Même la luciole a détourné les yeux. " : ''}${v >= 0.8 && rows.every((y) => y.v >= 0.65) ? 'Tu as la marge visée. Confirme-la sur un deuxième examen blanc.' : v >= 0.7 ? "Tu es proche, mais sans marge. Travaille les domaines ci-dessous avant de réserver." : 'Pas encore prêt. Reprends les modules des domaines les plus faibles.'}</p>
    <div class="tw"><table class="score-t"><thead><tr><th>Domaine</th><th>Résultat</th><th style="width:38%"></th></tr></thead><tbody>${rows.map((y) => `<tr><td>${e(y.d.fr)} (${y.d.weight}\u00a0%)</td><td>${y.g}/${y.n}</td><td><div class="bar ${x.exam}" style="margin-top:.45rem"><i style="width:${y.v * 100}%"></i></div></td></tr>`).join('')}</tbody></table></div>
    ${weak.length ? `<h2>À travailler en premier</h2>${weak.map((y) => { const os = [...new Set(x.questions.filter((q) => OBJ[q.obj[0]].d === y.d.id && !isRight(q, r.a[q.id] || [])).map((q) => q.obj[0]))]; return `<p><b>${e(y.d.fr)}</b> : ${[...new Set(os.map((o) => ORDER.find((m) => D.mods[m].o[0] === o) || ORDER.find((m) => D.mods[m].o.includes(o))))].map((m) => `<a href="#/m/${m}">${e(D.mods[m].t)}</a>`).join(', ')}</p>`; }).join('')}` : ''}
    <h2>Correction</h2><div class="row" style="margin-bottom:1rem"><button class="btn sm" data-v="bad" aria-pressed="true">Seulement mes erreurs (${r.n - r.g})</button><button class="btn sm" data-v="all" aria-pressed="false">Les ${r.n} questions</button></div><div id="cor"></div>${FOOT}`);
  const show = (all) => $('#cor', p).replaceChildren(...x.questions.map((q, n) => [q, n]).filter(([q]) => all || !isRight(q, r.a[q.id] || [])).map(([q, n]) => question(q, { mode: 'review', pick: r.a[q.id] || [], label: `Question ${n + 1}`, seed: r.seed })));
  if (v >= 0.8) party();
  p.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (b) { $$('[data-v]', p).forEach((z) => z.setAttribute('aria-pressed', z === b)); show(b.dataset.v === 'all'); } }); show(false);
}

/* Entraînement */
function training() {
  const p = page(`<h1>Entraînement ciblé</h1><p class="lead">Des séries courtes tirées des QCM du cours. Les questions des examens blancs restent à part, pour que tu les découvres le moment venu.</p>
    <div class="jouets">${[['weak', 'p4', ['loupe', {}], 'Mes points faibles', "Là où ça pique"], ['miss', 'p7', ['intrus', {}], 'Mes erreurs', 'La revanche'], ['A', 'p1', ['claude', { chapeau: 'chef' }], 'Tout Architecte', 'Quoi construire'], ['D', 'p2', ['code', { ecran: 'run' }], 'Tout Développeur', 'Comment le faire tourner']].map(([v, q, d, t, x]) => `<button class="jouet" data-p="${q}" data-s="${v}">${vg(d)}<b>${t}</b><span>${x}</span></button>`).join('')}</div>
    <div class="row" style="margin-bottom:1.2rem"><label>Ou un domaine précis<br><select id="t-d">${Object.values(DOM).map((d) => `<option value="${d.id}">${d.id}. ${e(d.fr)}</option>`).join('')}</select></label><label>Nombre<br><select id="t-n"><option>10</option><option>20</option><option>40</option></select></label><button class="btn pri" style="align-self:end">Lancer la série</button></div><div id="t"></div>`, true);
  $('.btn.pri', p).onclick = () => start($('#t-d', p).value); $$('[data-s]', p).forEach((b) => { b.onclick = () => start(b.dataset.s); });
  function start(v) {
    const n = +$('#t-n', p).value, all = ORDER.flatMap((m) => D.quiz[m]); let pool;
    if (v === 'miss') pool = all.filter((q) => S.q[q.id]?.last === 0);
    else if (v === 'weak') { const w = Object.keys(OBJ).filter((o) => S.filter === 'all' || o[0] === S.filter).sort((a, b) => mastery(a).v - mastery(b).v).slice(0, 12); pool = all.filter((q) => q.obj.some((o) => w.includes(o)) && S.q[q.id]?.last !== 1); }
    else pool = all.filter((q) => q.obj.some((o) => o.startsWith(v.length === 1 ? v : v + '.')));
    pool = pool.map((q) => [Math.random() + (S.q[q.id]?.last === 1 ? 1 : 0), q]).sort((a, b) => a[0] - b[0]).map((z) => z[1]).slice(0, n);
    const t = $('#t', p); if (!pool.length) { t.innerHTML = `<div class="verdict">${v === 'miss' ? "Aucune erreur en attente. Lance une série sur un domaine ou passe un examen blanc." : 'Aucune question pour ce choix.'}</div>`; return; }
    let i = 0, g = 0; sfx('quiz-start', { mode: 'module', total: pool.length }); cleanup = () => i < pool.length && sfx('quiz-leave'); const step = () => { if (i) sfx(i < pool.length ? 'question' : 'quiz-end', { index: i + 1, score: g / pool.length }); if (i >= pool.length) { t.innerHTML = `<div class="verdict"><b>${g} sur ${pool.length}.</b> ${g / pool.length >= 0.8 ? 'Solide sur cette série.' : 'Les questions ratées reviendront dans « Mes erreurs ».'}</div>`; suivre(t); return; }
      const q = pool[i], m = q.src; t.replaceChildren(question(q, { instant: true, label: `${i + 1} sur ${pool.length}`, seed: Date.now() % 997, onDone: (ok) => { if (ok) g++; const r = h(`<div class="row"><a class="btn" href="#/m/${m}">Revoir le module</a><button class="btn pri">${i + 1 === pool.length ? 'Voir le bilan' : 'Question suivante'}</button></div>`); const b = $('button', r); b.onclick = () => { i++; step(); }; t.append(r); b.focus({ preventScroll: true }); } })); $('.q', t).classList.add('deal'); if (i) suivre(t); }; step(); t.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
  }
}

/* Flashcards, boîtes de Leitner */
const GAP = [0, 1, 3, 7, 16, 35];
const allCards = (m) => (m ? [m] : ORDER.filter(inFilter)).flatMap((k) => (D.cards[k] || []).map((c, i) => ({ ...c, id: `${k}#${i}`, m: k })));
function flash(m) {
  const now = Date.now(); let list = allCards(m).map((c) => { const r = S.cards[c.id]; return [(r && r.due > now ? 10 + r.b : 0) + Math.random(), c]; }).sort((a, b) => a[0] - b[0]).map((z) => z[1]).slice(0, m ? 99 : 20); let i = 0, back = false, known = 0;
  const p = page(`<h1>Flashcards</h1><p class="lead">${m ? e(D.mods[m].t) : 'Réponds de tête, retourne la carte, puis juge-toi honnêtement. Plus tu la sais, moins elle revient.'}</p><div id="f"></div>`);
  const z = $('#f', p); const draw = () => {
    if (i >= list.length) { z.innerHTML = `<div class="verdict"><b>Série finie : ${known} sues sur ${list.length}.</b> <a href="#/flashcards" data-re>${list.length ? 'Nouvelle série' : ''}</a></div>${list.length ? '' : `<p>Tu peux réviser un module précis :</p><p>${ORDER.filter(inFilter).map((k) => `<a href="#/flashcards/${k}">${e(D.mods[k].t)}</a>`).join(', ')}</p>`}`; $('[data-re]', z).onclick = (ev) => { ev.preventDefault(); flash(m); }; return; }
    const c = list[i]; z.innerHTML = `<div class="fc" data-p="${D.mods[c.m].p}"><button aria-live="polite"${back ? ' class="turn"' : ''}><small>Carte ${i + 1} sur ${list.length}, ${e(D.mods[c.m].t)}</small><span>${c.q}</span>${back ? `<span class="ans">${c.a}</span>` : '<small>Clique ou appuie sur Espace pour voir la réponse</small>'}</button></div>${back ? `<div class="row"><button class="btn" data-k="0">Pas sue</button><button class="btn pri" data-k="1">Sue</button><span class="crumb" style="margin:0">Clavier : 1 pas sue, 2 sue</span></div>` : ''}`;
    $('.fc button', z).onclick = () => { back = !back; sfx('flip'); draw(); }; $$('[data-k]', z).forEach((b) => { b.onclick = () => rate(+b.dataset.k); }); $('.fc button', z).focus({ preventScroll: true }); };
  const rate = (ok) => { const c = list[i], r = S.cards[c.id] ??= { b: 0 }; r.b = ok ? Math.min(5, r.b + 1) : 0; r.due = ok ? Date.now() + GAP[r.b] * 864e5 - 36e5 : Date.now(); save(); if (ok) { known++; party($('.fc', z)); } i++; back = false; draw(); };
  const key = (ev) => { if (back && (ev.key === '1' || ev.key === '2')) rate(ev.key === '2'); }; addEventListener('keydown', key); cleanup = () => removeEventListener('keydown', key); draw();
}

function sheets() {
  const p = page(`<h1>Fiches de révision</h1><p class="lead">Une fiche par module, à relire la veille. ${FRAMED ? "Pour les imprimer, ouvre la version GitHub Pages." : 'Le bouton imprime tout en version papier ou PDF.'}</p>${FRAMED ? '' : '<p class="row no-print"><button class="btn pri" onclick="print()">Imprimer les fiches</button></p>'}<div id="s"></div>`);
  const z = $('#s', p); for (const part of D.parts) { const ms = part.modules.filter((m) => D.mods[m] && inFilter(m)); if (!ms.length) continue; z.append(h(`<h2>${e(part.title)}</h2>`)); const g = h('<div class="fis"></div>').firstElementChild; z.append(g); for (const m of ms) { const s = $('.s-fiche', tpl('m-' + m)); if (!s) continue; $('h2', s).outerHTML = `<p style="margin-top:0"><a href="#/m/${m}">Entrer dans le bâtiment</a></p>`; s.style.margin = '.7rem 0 0'; const d = h(`<details data-p="${part.id}"><summary>${vg(film(m).embleme || 'etoile')}<b>${e(D.mods[m].t)}</b></summary></details>`).firstElementChild; d.append(s); g.append(d); } }
  const all = () => $$('details', z).forEach((d) => { d.open = true; }); addEventListener('beforeprint', all); cleanup = () => removeEventListener('beforeprint', all);
}
function glossary() {
  const p = page(`<h1>Glossaire</h1><p class="lead">Le terme anglais de l'examen, son sens en français et le module qui l'explique.</p><p><input type="search" placeholder="Filtrer" aria-label="Filtrer le glossaire" style="width:100%"></p><div class="glo"></div>`, true); const dl = $('.glo', p);
  const draw = (f = '') => { const l = D.glo.filter((g) => norm(g.term + ' ' + g.fr + ' ' + g.def).includes(norm(f))).sort((a, b) => a.term.localeCompare(b.term, 'fr')); dl.innerHTML = l.map((g) => `<details${D.mods[g.m] ? ` data-p="${D.mods[g.m].p}"` : ''}${l.length < 4 ? ' open' : ''}><summary>${e(g.term)}${g.fr && g.fr !== g.term ? ` <i>${e(g.fr)}</i>` : ''}</summary><p>${g.def}${D.mods[g.m] ? ` <a href="#/m/${g.m}">${e(D.mods[g.m].t)}</a>` : ''}</p></details>`).join('') || '<p>Aucun terme. Essaie la recherche complète avec Ctrl K.</p>'; };
  $('input', p).oninput = (ev) => draw(ev.target.value); draw();
}
function staticPage(id) { const t = tpl('p-' + id); if (!t) return notFound(); const p = page(''); p.append(t); p.append(h(FOOT)); banner(p); }
const notFound = () => page(`<div class="fin">${vg(['intrus', {}])}<div><h1>Page introuvable</h1><p>Ce lien ne mène nulle part, et l'intrus jure qu'il n'y est pour rien. <a href="#/">Revenir en ville</a></p></div></div>`);

/* ---------- Compagnon et compteurs ---------- */
const amiB = $('#ami'), amiT = $('#ami-t'); let hush; amiB.innerHTML = vg(['claude', { lueur: 0.6 }]);
function say(t) { amiT.textContent = t; amiT.classList.remove('on'); void amiT.offsetWidth; amiT.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => amiT.classList.remove('on'), 4200); }
amiB.onclick = () => { amiB.classList.remove('tour'); void amiB.offsetWidth; amiB.classList.add('tour'); say(pick(GAGS)); };
function score() { const on = ORDER.flatMap(lights).filter(Boolean).length; $('#score').innerHTML = `${vg('ampoule')}<b>${on}</b>${S.run >= 2 ? `${vg('feu')}<b>${S.run}</b>` : ''}`; }
score(); let y0 = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) > 12) { amiB.classList.toggle('loin', y > y0 && innerWidth < 760); y0 = y; } }, { passive: true }); addEventListener('pointermove', (ev) => { const r = document.documentElement.style; r.setProperty('--px', ((ev.clientX / innerWidth) * 2 - 1).toFixed(2)); r.setProperty('--py', ((ev.clientY / innerHeight) * 2 - 1).toFixed(2)); }, { passive: true });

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
  const r = route(); if (r[0] === 'm' && prev && prev[0] === 'm' && prev[1] === r[1] && r[2]) { goAnchor?.(r[2]); prev = r; return; }
  cleanup?.(); cleanup = null; amiT.classList.remove('on'); const v = { '': home, m: () => moduleView(r[1], r[2]), programme, 'examens-blancs': exams, passer: sit, resultat: () => result(+r[1]), entrainement: training, flashcards: () => flash(D.mods[r[1]] ? r[1] : null), fiches: sheets, glossaire: glossary, examen: () => staticPage('examen'), 'auto-evaluation': () => staticPage('auto-evaluation') }[r[0]] || notFound;
  if (!(r[0] === 'm' && r[2])) scrollTo(0, 0); v(); drawSide(); const t = $('h1', main)?.textContent; document.title = r[0] ? `${t} | Certif Claude` : 'Certif Claude : cours et examens blancs CCAR-P et CCDV-P'; if (prev && !main.contains(document.activeElement)) main.focus({ preventScroll: true }); prev = r;
}
addEventListener('hashchange', () => { if (!location.hash.startsWith('#/') && location.hash) return; render(); });
render();
})();
