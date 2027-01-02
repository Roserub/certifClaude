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

const mots = (m) => D.textes[m] || {};
/* Une enseigne : un nom de NEON.G, ou [nom, options]. */
const signe = (x, o) => { const [n, p] = Array.isArray(x) ? x : [x, {}]; return NEON.signe(n, { ...p, ...o }); };
const enseigne = (m, o) => signe(mots(m).embleme || 'etoile', o);
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const glisse = (el, x = {}) => el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', ...x });

/* ---------- État ---------- */
const KEY = 'certifclaude.v1';
const FRAMED = window.top !== window; // dans un artefact, ni téléchargement ni impression
const blank = () => ({ v: 1, filter: 'all', read: {}, q: {}, cards: {}, exams: [], cur: null, last: null, mode: 'img', seen: {}, run: 0, best: 0, lang: 'fr', langSe: null, chill: false });
let S = blank(), canSave = true;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { canSave = false; }
/* Deux anciennes leçons ont été coupées en deux : l'ancienne adresse mène à la moitié la plus proche, et ce qui était lu le reste. */
const ANCIENS = { 'mcp-prod-changements': ['changements', 'mcp-production'], 'adr-handoff': ['adr', 'handoff'] };
/* Deux leçons ont donné une partie de leur contenu à une nouvelle (« traces » et « valeur »). Une carte est repérée par sa place : ce tableau dit où sont passées celles qui ont bougé, pour garder ce qui était su. Il ne sert qu'une fois par progression (S.places). */
const DEPLACEES = { monitoring: { 5: 'traces#0', 6: 'traces#1', 7: 'traces#2', 8: 'traces#3', 10: 'monitoring#5', 11: 'traces#4', 12: 'monitoring#6', 13: 'monitoring#7', 14: 'monitoring#8', 15: 'traces#5', 16: 'traces#6' }, 'architecture-valeur': { 8: 'valeur#0', 9: 'valeur#1', 10: 'valeur#2', 11: 'architecture-valeur#8', 12: 'valeur#3', 13: 'valeur#4', 14: 'valeur#5' } };
const migre = () => {
  for (const [a, L] of Object.entries(ANCIENS)) { if (S.read[a]) for (const m of L) S.read[m] ??= S.read[a]; delete S.read[a]; if (S.seen[a]) for (const m of L) S.seen[m] ??= { ...S.seen[a] }; delete S.seen[a]; if (S.last === a) S.last = L[0]; }
  if (!S.places) { S.cards = Object.fromEntries(Object.entries(S.cards).map(([id, x]) => { const [m, i] = id.split('#'); return [DEPLACEES[m]?.[i] || id, x]; })); S.places = 1; }
};
migre();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; } };

const QBY = {}; const QOBJ = {};
const reg = (q, src) => { q.src = src; QBY[q.id] = q; for (const o of q.obj) (QOBJ[o] ??= []).push(q.id); };
for (const m of ORDER) D.quiz[m].forEach((q) => reg(q, m));
for (const x of D.exams) x.questions.forEach((q) => reg(q, 'x:' + x.id));
/* La page n'a d'abord que les identifiants des questions et des cartes : chaque paquet (donnees/) les remplace par le texte complet. */
const PALACE = 'raclette-palace', PILOTE = new URLSearchParams(location.search).has('pilote');
CC.sur((n, x) => {
  if (n.startsWith('m-')) {
    const id = n.slice(2); if (!D.mods[id]) return;
    x.quiz.forEach((q) => { q.src = id; }); D.quiz[id] = x.quiz; D.textes[id] = x.textes; D.scenes[id] = x.scene; D.mods[id].src = x.src; if (x.video) D.videos[id] = x.video;
    if (!document.getElementById(n)) document.body.append(Object.assign(document.createElement('template'), { id: n, innerHTML: x.html }));
  } else if (n === 'examens') { x.forEach((y) => y.questions.forEach((q) => { q.src = 'x:' + y.id; })); D.exams = x; }
  else if (n === 'cartes') for (const id in x) D.cards[id] = x[id];
  else if (n === 'glossaire') D.glo = x;
  else if (n === 'palace') D.videos[PALACE] = x;
});
const paquet = (m) => 'm-' + m, TOUTES = () => ORDER.map(paquet);
/* Tout charger : la recherche dans le cours, et les contrôles (tools/smoke.mjs). */
CC.tout = () => CC.charge(...TOUTES(), 'examens', 'cartes', 'glossaire', 'palace');
const JOUR = 864e5;
/* Une réponse juste repousse la question de 1, 3, 7, 16 puis 35 jours (r.b, r.due ; GAP, comme les flashcards). Ratée, elle est à revoir tout de suite.
   Rejouée avant son échéance, elle ne monte pas d'un cran. */
const record = (id, ok) => { const r = S.q[id] ??= { n: 0, k: 0 }, t = Date.now(); r.n++; if (ok) r.k++; r.b = !ok ? 0 : r.due > t ? r.b : Math.min(GAP.length - 1, (r.b || 0) + 1); r.due = ok ? (r.due > t ? r.due : t + GAP[r.b] * JOUR) : t; r.last = ok ? 1 : 0; r.t = t; };

/* Maîtrise d'un objectif : dernières réponses, pleine confiance à partir de 4 questions différentes. */
const mastery = (o) => { const a = (QOBJ[o] || []).filter((i) => S.q[i]); if (!a.length) return { n: 0, v: 0 }; return { n: a.length, v: (a.filter((i) => S.q[i].last).length / a.length) * Math.min(1, a.length / 4) }; };
const domM = (d) => d.obj.reduce((s, o) => s + mastery(o[0]).v, 0) / d.obj.length;
const examM = (k) => D.bp[k].domains.reduce((s, d) => s + domM(d) * d.weight, 0) / 100;
const inFilter = (m) => S.filter === 'all' || !D.mods[m].o.length || D.mods[m].o.some((o) => o[0] === S.filter);
const status = (m) => { const qs = D.quiz[m], done = qs.filter((q) => S.q[q.id]).length; const good = qs.filter((q) => S.q[q.id]?.last).length; return S.read[m] && good / qs.length >= 0.8 ? 'full' : S.read[m] || done ? 'half' : ''; };
const lights = (m) => D.quiz[m].map((q) => S.q[q.id]?.last === 1);
/* Les fenêtres d'un module en miniature. */
const mini = (m) => { const l = lights(m); return `<span class="mini" style="--k:${Math.ceil(l.length / 2)}" aria-hidden="true">${l.map((x) => `<i${x ? ' class="on"' : ''}></i>`).join('')}</span>`; };
const TOTAL = ORDER.reduce((s, m) => s + D.quiz[m].length, 0), allumees = () => ORDER.reduce((s, m) => s + lights(m).filter(Boolean).length, 0);
const fenetres = (n) => pl(n, 'fenêtre');
/* Des confettis partent des éléments donnés, ou des deux coins du bas quand il y a de quoi fêter. */
const party = (...els) => { sfx('confetti'); const p = els.filter(Boolean).map((x) => x.getBoundingClientRect()).filter((r) => r.width && r.bottom > 0 && r.top < innerHeight).map((r) => [r.left + Math.min(r.width / 2, 120), r.top + r.height / 2]); if (p.length) CONFETTIS(p); else CONFETTIS([[0, innerHeight, 0.5], [innerWidth, innerHeight, -0.5]], innerWidth < 700 ? 110 : 190); };
/* Prises pour le son : src/sound.js écoute cet événement, rien ne dépend de lui. */
const sfx = (name, detail) => document.dispatchEvent(new CustomEvent('cc:sfx', { detail: { name, ...detail } }));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const YES = ['Exact !', 'Bien vu !', "Et la lumière fut.", "D'accord, d'accord. Frimeur.", 'Propre.', 'Tu as repéré la cause, pas le symptôme.', 'Le distracteur est vexé.', 'Ça passe en prod.', 'Aucun rollback nécessaire.', 'Je note : tu sais lire un énoncé.', 'Facile, hein ? Attends la suivante.', 'Les voisins ont remarqué.'];
const NO = ["Tu as cliqué avec assurance. C'est beau, l'assurance.", "J'ai ri. Puis j'ai eu mal pour la prod.", 'Ce distracteur a été écrit pour toi.', '429 : trop de mauvaises réponses.', 'Accord entre toi et la bonne réponse : kappa 0,00.', 'Tu viens de déployer un vendredi soir.', 'Même un retry sans clé ferait moins de dégâts.', 'On met ça dans le postmortem. Sans blâme. Enfin, presque.', 'Hallucination détectée. Côté humain, cette fois.', 'Je garde cette réponse pour le bêtisier.', "C'était presque ça. Non, je suis gentil : c'était pas ça.", 'Un tirage au sort aurait fait mieux.', 'Ta réponse a été refusée par un hook.', 'Contexte plein ? Tu veux que je compacte ?', 'Rollback immédiat de cette idée.', 'Tu as traité le symptôme. Il te remercie.', 'Courageux. Faux, mais courageux.', "Tout l'immeuble t'a entendu te tromper.", 'Je préviens la personne d’astreinte ?', 'Le plomb a sauté. Le tien aussi, je crois.'];
const ROW = ["Deux d'affilée. On ouvre un incident ?", 'Trois de suite. Le burn rate de ta fierté dépasse le seuil.', "Quatre. À ce stade, c'est un choix artistique.", 'Je coupe le circuit breaker. Va ouvrir une porte du cours, je t’attends.'];
const ENCORE = ['Toujours pas. Tu avances par élimination, je vois.', 'Non plus. Relis la contrainte dans l’énoncé.', "Celle-là non plus. Il n'en reste plus beaucoup."];
const GAGS = ["Ça grésille. C'est du néon, c'est son charme.", 'Je lis un million de tokens, et toi tu tripotes les enseignes.', "Je n'ai aucune mémoire entre deux requêtes. Tu peux recommencer.", 'stop_reason : curiosité.', "Cette enseigne n'ouvre rien. Les portes, si.", "Un sous-agent s'occupe déjà de ta question.", 'Tu cherches une fenêtre à allumer ? Réponds à une question.', "Interrupteur absent de l'allowlist.", 'Encore un clic et je facture la sortie.'];
const chips = (list) => list.map((o) => `<a class="chip ${o[0]}" href="#/programme/${o[0]}" title="${e(OBJ[o]?.en || '')}">${o}</a>`).join(' ');

/* ---------- Langue des questions : le français pour apprendre, l'anglais pour s'entraîner ----------
   « lang » (menu) vaut partout ; « langSe » (Séance) ne vaut que là, et suit le menu tant qu'on n'y a pas touché. Les explications restent en français. */
/* Drapeaux dessinés : Windows n'affiche pas ceux des emoji, on y lirait « FR » et « GB ». */
const DRAPEAUX = Object.fromEntries(Object.entries({
  fr: '<path fill="#fff" d="M0 0h60v40H0z"/><path fill="#0a3ba0" d="M0 0h20v40H0z"/><path fill="#e8344a" d="M40 0h20v40H40z"/>',
  en: '<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="2.700" d="M-.7 1.100L29.300 21.100M59.300 -1.100L29.300 18.900M60.700 38.900L30.700 18.900M.7 41.100L30.700 21.100"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>',
}).map(([k, d]) => [k, `<svg class="drapeau" viewBox="0 0 60 40" aria-hidden="true">${d}</svg>`]));
const choixLangue = (attr, val, titre) => `<div class="seg lang" role="group" aria-labelledby="${titre}">${[['fr', 'Français', 'pour apprendre'], ['en', 'Anglais', "pour s'entraîner"]].map(([k, t, x]) => `<button ${attr}="${k}" aria-pressed="${val === k}">${DRAPEAUX[k]}${t}<small>${x}</small></button>`).join('')}</div>`;
const langueSeance = () => S.langSe || S.lang, traduit = () => $$('.q').forEach((q) => q.parle?.());
/* ---------- Installer en application ---------- */
/* Une section à part sur l'accueil et une carte dans le menu, avec ce que ça donne sur un PC et sur un téléphone. Rien ne s'affiche tant que le navigateur
   n'a pas dit que l'installation est possible, ni une fois l'application installée. */
const INSTALL = (() => {
  let ev = null; const possible = () => !!ev && !matchMedia('(display-mode:standalone)').matches, cache = () => (possible() ? '' : ' hidden');
  const peint = () => $$('[data-inst]').forEach((x) => { x.hidden = !possible(); });
  addEventListener('beforeinstallprompt', (x) => { x.preventDefault(); ev = x; peint(); }); addEventListener('appinstalled', () => { ev = null; peint(); dit('Installée. La ville tient dans ta poche.'); });
  /* Un refus ne masque rien si le navigateur repropose aussitôt : la demande utilisée est lâchée avant d'attendre la réponse, la nouvelle la remplace. */
  document.addEventListener('click', async (x) => { if (!ev || !x.target.closest('[data-installer]')) return; const demande = ev; ev = null; demande.prompt(); await demande.userChoice; peint(); });
  const logo = '<img src="icons/icone-192.png" alt="">', vides = (n) => '<i></i>'.repeat(n);
  const ecrans = () => `<div class="ecrans" aria-hidden="true"><div class="ins-pc"><div class="pc-ecran">
      <div class="pc-fen"><p>${logo}<span>Claude City Certified</span>${vides(3)}</p><img src="icons/ecran-large.jpg" alt="" loading="lazy"></div>
      <p class="pc-barre">${vides(2)}${logo}${vides(2)}</p></div><b></b></div>
    <div class="ins-tel"><div class="tel-grille">${vides(3)}<span>${logo}<small>Claude City</small></span>${vides(3)}</div><p class="tel-dock">${vides(3)}</p></div></div>`;
  /* Sous le bouton, de quoi rassurer avant d'installer : le code se lit. */
  const bouton = '<div class="inst-acte"><button class="btn pri" data-installer>Installer sur cet appareil</button><a class="inst-code" href="https://github.com/Roserub/certifClaude" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.580 0 0 3.580 0 8c0 3.540 2.290 6.530 5.470 7.590.400.070.550-.170.550-.380 0-.190-.010-.820-.010-1.490-2.010.370-2.530-.490-2.690-.940-.090-.230-.480-.940-.820-1.130-.280-.150-.680-.520-.010-.530.630-.010 1.080.580 1.230.820.720 1.210 1.870.870 2.330.660.070-.520.280-.870.510-1.070-1.780-.200-3.640-.890-3.640-3.950 0-.870.310-1.590.820-2.150-.080-.200-.360-1.020.080-2.120 0 0 .670-.210 2.200.820.640-.180 1.320-.270 2-.270s1.360.090 2 .270c1.530-1.040 2.200-.820 2.200-.820.440 1.100.160 1.920.080 2.120.510.560.820 1.270.820 2.150 0 3.070-1.870 3.750-3.650 3.950.290.250.540.730.540 1.480 0 1.070-.010 1.930-.010 2.200 0 .210.150.460.550.380A8.013 8.013 0 0 0 16 8c0-4.420-3.580-8-8-8z"/></svg><span>Open source : le code est sur GitHub</span></a></div>';
  return {
    section: () => (FRAMED ? '' : `<section class="installe" data-inst${cache()} aria-labelledby="inst-t"><h2 id="inst-t">Installer en tant qu'application</h2><p>L'icône sur ton écran d'accueil ou dans ta barre des tâches, et la ville en plein écran. Sans réseau, tu gardes les leçons écrites, les questions et les vidéos déjà regardées.</p>${ecrans()}${bouton}</section>`),
    carte: () => (FRAMED ? '' : `<section class="inst-menu" data-inst${cache()}><h3>Installer en tant qu'application</h3>${ecrans()}${bouton}</section>`),
  };
})();

/* ---------- Menu ---------- */
/* Le menu ne répète pas les gros boutons de l'accueil (séance, examens, cartes, fiches) : il garde la progression, le programme, le glossaire (la barre du haut le cache sur téléphone et sur les écrans étroits) et les réglages, puis le cours, bien à part. */
const ENTREES = [['progression', 'Ma progression', 'Exporter, importer', 'M8 4v13M4 13l4 4 4-4M16 20V7M12 11l4-4 4 4'], ['programme', 'Programme officiel', 'Les objectifs des examens', 'M11 6h9M11 12h9M11 18h9M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17'], ['glossaire', 'Glossaire', "Les mots de l'examen", 'M12 6.5C10 4.8 7 4.5 3.5 5v13.5c3.5-.5 6.5-.2 8.5 1.5 2-1.7 5-2 8.5-1.5V5C17 4.5 14 4.8 12 6.5zM12 6.5V20']];
function drawSide() {
  const r = route(), open = new Set($$('details[open]', side).map((d) => d.dataset.p));
  side.innerHTML = `<div class="side-tete"><h2>Menu</h2><button class="btn sm" data-ferme>Fermer</button></div>
    <div class="reglages">${ENTREES.map(([k, t, d, trait]) => `<a class="nl rang" href="#/${k}"${r[0] === k ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${trait}"/></svg><span>${t}<small>${d}</small></span></a>`).join('')}
    ${INSTALL.carte()}
    ${S.lune ? `<button class="nl nuit-m" data-nuit role="switch" aria-checked="${!!S.nuit}"><span>Garder la nuit<small>Tes lumières restent allumées</small></span><i aria-hidden="true"></i></button>` : ''}
    <p class="seg-t" id="seg-exam">Examen préparé</p>
    <div class="seg" role="group" aria-labelledby="seg-exam">${[['all', 'Les deux'], ['A', 'Architecte'], ['D', 'Développeur']].map(([k, t]) => `<button data-f="${k}" aria-pressed="${S.filter === k}">${t}</button>`).join('')}</div>
    <p class="seg-t" id="seg-lang">Langue des questions</p>
    ${choixLangue('data-lang', S.lang, 'seg-lang')}
    <p class="seg-t" id="seg-chrono"><svg class="ecl" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5 5 13.5h5.500L9.500 21.500 18 10.5h-5.500z"/></svg>Flash</p>
    <div class="seg lang" role="group" aria-labelledby="seg-chrono">${[[false, 'Chrono Flash', 'le temps serré'], [true, 'Chrono Chill', '+20 secondes']].map(([v, t, x]) => `<button data-chill="${+v}" aria-pressed="${!!S.chill === v}">${t}<small>${x}</small></button>`).join('')}</div></div>
    <h3 class="side-cours">Le cours</h3>
    ${D.parts.map((p, i) => { const ms = p.modules.filter((m) => D.mods[m] && inFilter(m)); if (!ms.length) return ''; const full = ms.filter((m) => status(m) === 'full').length; const here = (r[0] === 'm' && ms.includes(r[1])) || (r[0] === PALACE && !i);
      return `<details data-p="${p.id}"${here || open.has(p.id) ? ' open' : ''}><summary><span>${e(p.title)}</span><small>${full}/${ms.length}</small></summary>${(i ? ms : lieux(ms)).map((m) => `<a class="nl" href="${lien(m)}"${(m === PALACE ? r[0] : r[1]) === m ? ' aria-current="page"' : ''}><span class="dot ${m === PALACE ? (S.hotel ? 'full' : S.read[m] ? 'half' : '') : status(m)}"></span>${e(titre(m))}</a>`).join('')}</details>`; }).join('')}`;
}
side.addEventListener('click', (ev) => {
  const l = ev.target.closest('[data-lang]'); if (l) { S.lang = l.dataset.lang; save(); drawSide(); traduit(); $$('[data-se-lang]', main).forEach((x) => x.setAttribute('aria-pressed', x.dataset.seLang === langueSeance())); return; }
  const c = ev.target.closest('[data-chill]'); if (c) { S.chill = c.dataset.chill === '1'; save(); drawSide(); return; }
  const f = ev.target.closest('[data-f]'); if (f) { S.filter = f.dataset.f; save(); drawSide(); if (route()[0] === 'programme') history.replaceState(null, '', '#/programme'); if (['', 'fiches', 'programme'].includes(route()[0]) || route().join('/') === 'flashcards') render(); return; }
  if (ev.target.closest('a,[data-ferme],[data-installer]')) closeMenu();
});
const menus = $$('[data-menu]'); let scrim;
const plie = (o) => menus.forEach((b) => b.setAttribute('aria-expanded', o));
/* Sur Android, le bouton retour ferme le menu au lieu de quitter la page (les fenêtres <dialog> le font déjà). */
let veilleur = null;
function closeMenu() { side.classList.remove('open'); plie(false); scrim?.remove(); scrim = null; veilleur?.destroy(); veilleur = null; }
menus.forEach((b) => { b.onclick = () => { if (side.classList.contains('open')) return closeMenu(); side.classList.add('open'); plie(true); scrim = document.createElement('button'); scrim.className = 'scrim'; scrim.setAttribute('aria-label', 'Fermer le menu'); scrim.onclick = closeMenu; document.body.append(scrim); side.scrollTop = 0; $('details [aria-current=page]', side)?.scrollIntoView({ block: 'center' }); if (window.CloseWatcher) { veilleur = new CloseWatcher(); veilleur.onclose = closeMenu; } }; });
addEventListener('keydown', (ev) => { if (ev.key === 'Escape') closeMenu(); });

/* ---------- Question ---------- */
const shuffle = (a, seed) => { const r = a.map((_, i) => i); let x = seed >>> 0 || 1; for (let i = r.length - 1; i > 0; i--) { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const hash = (s) => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
const isRight = (q, pick) => q.options.every((o, i) => o.ok === pick.includes(i));
const LV = ['', 'Base', 'Niveau examen', 'Difficile'];
/* La chaîne à savoir par cœur, sous la correction (content/chaines.json) : les étapes que la question met en jeu sont allumées et dépliées, les autres se touchent. */
const chaine = (q) => { const c = q.ch && D.chaines[q.ch[0]]; if (!c) return ''; const on = q.ch[1].split(' '), la = (k) => on.includes(k);
  return `<figure class="chn"><figcaption><small>À savoir par cœur</small><b>${c.titre}</b></figcaption>${c.avant && la('avant') ? `<p class="chn-av">${c.avant}</p>` : ''}<ol>${c.etapes.map((x, i) => `<li class="r-${x.r}${la(x.id) ? ' ici' : ''}" style="--i:${i}"><details${la(x.id) ? ' open' : ''}><summary data-sfx="flip"><i aria-hidden="true">${i + 1}</i><b>${x.t}${la(x.id) ? ' <em>ici</em>' : ''}</b></summary><p>${x.d}</p></details></li>`).join('')}</ol>${c.note ? `<p class="chn-n">${c.note}</p>` : ''}</figure>`; };
/* La lumière descend la chaîne quand elle arrive à l'écran, pas avant. */
const OEIL_CHN = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('go'); OEIL_CHN.unobserve(x.target); } }), { threshold: 0.3 });
/* « Revoir la leçon » mène à la partie qui explique la question (content/textes, « indices »). */
const revoirLecon = (q) => { const k = mots(q.src).indices?.[q.id]; return `<a class="btn" data-revoir href="#/m/${q.src}${k ? '/' + k : ''}">${signe('porte')}Revoir la leçon</a>`; };
/* Chaque réponse est un interrupteur. mode : 'learn' corrige tout de suite, 'exam' ne montre rien, 'review' montre la correction.
   onDone(ok) dit si la première réponse était juste ; onTry(ok) suit chaque essai.
   boutons(ok, finie) rend les boutons de suite. Après une erreur, la question n'est pas finie : rien de la réponse n'est dévoilé, et « Montre-moi la réponse » s'ajoute aux boutons. */
function question(q, { mode = 'learn', pick: pick0 = [], label = '', seed = 1, lang = () => S.lang, onPick, onTry, onDone, boutons } = {}) {
  const el = document.createElement('div'); el.className = `q ${q.type}`; let sel = [...pick0], done = mode === 'review', rates = 0, manque = false;
  const seul = q.type === 'single', ord = q.fixe ? q.options.map((_, i) => i) : shuffle(q.options, hash(q.id) ^ (seed * 7919)), need = q.options.filter((o) => o.ok).length;
  el.innerHTML = `<div class="q-h"><b>${label}</b>${mode === 'exam' ? '' : `${q.titres ? '' : `<span>${LV[q.level]}</span>`}<span class="grow"></span>${chips(q.obj)}`}</div><div class="q-s">${q.stem}</div>
    <div class="ops" role="${seul ? 'radiogroup' : 'group'}" aria-label="Réponses">${ord.map((i) => `<button class="opt" role="${seul ? 'radio' : 'checkbox'}" aria-checked="${sel.includes(i)}" data-i="${i}"><span class="itr" aria-hidden="true"></span><span class="t">${q.options[i].t}</span></button>`).join('')}</div><div class="suite"></div><div class="ver" role="status"></div>`;
  const B = Object.fromEntries($$('.opt', el).map((b) => [b.dataset.i, b])), ver = $('.ver', el), ops = $('.ops', el), suite = $('.suite', el);
  /* L'énoncé et les réponses changent de langue sur place ; une question sans traduction (examens blancs : déjà en anglais) reste telle quelle. */
  el.parle = () => { const en = lang() === 'en' && q.en, ecrit = (x, h) => { x.innerHTML = h; if (en) x.lang = 'en'; else x.removeAttribute('lang'); }; ecrit($('.q-s', el), en ? q.en.stem : q.stem); for (const i in B) ecrit($('.t', B[i]), en ? q.en.t[i] : q.options[i].t); };
  if (q.en) el.parle();
  const why = (i) => { const b = B[i], o = q.options[i], c = sel.includes(i); if (!$('.why', b)) b.insertAdjacentHTML('beforeend', `<span class="why entre">${o.ok && !c ? '<span class="vd">Il fallait celle-ci.</span> ' : ''}${o.why}</span>`); };
  const montre = (i) => { const o = q.options[i], c = sel.includes(i); if (o.ok) B[i].classList.add('good'); else if (c) B[i].classList.add('wrong'); if (o.ok && !c) B[i].classList.add('rate-o'); };
  /* Question finie : toutes les réponses sont expliquées. Avant, aucune explication à part celle de ce qu'on a essayé. */
  function explique() { ord.forEach((i) => { B[i].disabled = true; montre(i); why(i); }); }
  function verdict(html) { ver.innerHTML = html + chaine(q); const c = $('.chn', ver); if (c) OEIL_CHN.observe(c); }
  function clot(ok, titre, extra = '') {
    done = true; explique(); verdict(`<b class="entre">${q.titres ? q.titres[+!ok] : titre}</b><p class="entre">${q.seule ? '' : extra}${q.takeaway}</p>`); onDone?.(ok);
    const r = boutons?.(ok, true); suite.replaceChildren(...(r ? [r] : [])); r?.querySelector('.pri')?.focus({ preventScroll: true });
  }
  /* Raté, réponse pas encore vue : la suite est mise en avant, la réponse vient seulement à qui la demande. */
  el.rangee = () => {
    if (done || !manque) return; $('.next', ver)?.remove();
    const r = boutons?.(false, false) || h('<div class="row next"></div>').firstElementChild, m = h('<button class="btn ghost montre">Montre-moi la réponse</button>').firstElementChild;
    m.onclick = () => clot(false, 'Lumière sur la bonne réponse.'); r.append(m); ver.append(r);
  };
  /* Les boutons doivent se voir sans chercher, surtout quand le chrono tombe dans la fenêtre Flash. */
  function attend(titre, texte) { manque = true; ver.innerHTML = `<b class="entre">${titre}</b><p class="entre">${texte}</p>`; el.rangee(); $('.next', ver)?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }
  function note(ok) { S.run = ok ? Math.max(0, S.run || 0) + 1 : Math.min(0, S.run || 0) - 1; if (S.run > (S.best || 0)) S.best = S.run; record(q.id, ok); save(); }
  function juge() {
    const ok = isRight(q, sel), F = mots(q.src);
    if (ok) { const premier = !rates; if (premier) note(true); sfx('answer-right', { streak: premier ? S.run : 1 }); onTry?.(true, premier); clot(premier, premier ? (S.run >= 3 ? `${S.run} d'affilée. ` : '') + pick(YES.concat(F.bravos || [])) : 'Voilà. Celle-là.', premier ? '' : 'Trouvée, mais pas du premier coup : elle reviendra avant de rallumer sa fenêtre. '); if (premier) party($('.opt.good .itr', el), $('.fe.cible')); lumiere(); return; }
    if (!rates) note(false); rates++; sfx('answer-wrong', { streak: S.run }); onTry?.(false, rates === 1); ops.classList.remove('secoue'); void ops.offsetWidth; ops.classList.add('secoue'); lumiere();
    /* Plusieurs réponses : on ne dit pas laquelle est fausse, ce serait donner les autres. Et pas de « il n'en reste plus beaucoup ». */
    const titre = rates > 1 ? ENCORE[seul ? Math.min(rates, 4) - 2 : 1] : S.run <= -2 ? ROW[Math.min(3, -S.run - 2)] : pick(NO.concat(F.moqueries || [], F.moqueries || []));
    if (!seul) { attend(titre, "Ce n'est pas la bonne combinaison. Change tes interrupteurs et revalide, ou passe à la suite."); return barre(); }
    const b = B[sel[0]]; b.classList.add('wrong'); b.disabled = true; why(sel[0]); const n = $$('.opt:not(:disabled)', el).length; if (n < 2) { sel = ord.filter((i) => q.options[i].ok); return clot(false, titre, 'Il ne restait que la bonne. '); }
    attend(titre, `Le plomb a sauté. Il te reste ${pl(n, 'interrupteur')}.`);
  }
  /* « Valider », quand il faut plusieurs réponses. Après une erreur, il laisse la vedette à la question suivante. */
  function barre() { if (seul || done || mode !== 'learn') return; suite.innerHTML = `<div class="row valide"><button class="btn${manque ? '' : ' pri'}" data-valider ${sel.length ? '' : 'disabled'}>Valider</button><span class="crumb" style="margin:0">${sel.length} sur ${need} enclenchées</span></div>`; $('[data-valider]', suite).onclick = juge; }
  ops.addEventListener('click', (ev) => {
    const o = ev.target.closest('.opt'); if (!o || done) return; const i = +o.dataset.i; sel = seul ? [i] : sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i];
    for (const k in B) B[k].setAttribute('aria-checked', sel.includes(+k)); onPick?.(sel); if (mode === 'learn') { if (seul) juge(); else barre(); }
  });
  el.addEventListener('keydown', (ev) => { if (!['ArrowDown', 'ArrowUp'].includes(ev.key) || !ev.target.closest('.opt')) return; ev.preventDefault(); const a = $$('.opt:not(:disabled)', el), i = a.indexOf(ev.target.closest('.opt')); a[(i + (ev.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length]?.focus(); });
  if (mode === 'review') { explique(); verdict(`<p class="tk"><span>Le principe :</span> ${q.takeaway}</p>`); }
  /* Le temps est écoulé : la question est perdue, quoi qu'on ait déjà enclenché. La réponse, elle, attend qu'on la demande. */
  el.expire = (titre) => { if (done) return; note(false); sfx('answer-wrong', { streak: S.run }); ord.forEach((i) => { B[i].disabled = true; }); suite.replaceChildren(); attend(titre, 'La question compte comme ratée.'); lumiere(); };
  barre(); return el;
}

/* ---------- Vues ---------- */
const tpl = (id) => document.getElementById(id)?.content.cloneNode(true);
const page = (html, wide) => { main.replaceChildren(h(`<div class="page${wide ? ' wide' : ''}">${html}</div>`)); const p = main.firstElementChild; banner(p); return p; };
/* Tête des pages hors modules : un pan de mur, le titre et quelques enseignes qui grésillent quand on les touche. */
const MURS = { examen: ['tampon', 'horloge', 'trophee'], programme: ['carte', 'boussole', 'drapeau'], 'examens-blancs': ['sablier', 'liste', 'trophee'], resultat: ['graphe', 'loupe'], seance: ['horloge', 'cible', 'aimant'], flashcards: ['pile', 'ampoule', 'question'], fiches: ['livre', 'liste', 'loupe'], glossaire: ['etagere', 'texte', 'livre'], progression: ['base', 'drapeau', 'graphe'], 'raclette-palace': ['fromage', 'cle', 'etoile'] };
function banner(p) {
  const t = MURS[route()[0] === 'm' ? PALACE : route()[0]], h1 = $(':scope > h1', p); if (!t || !h1) return;
  const crumb = h1.previousElementSibling, lead = h1.nextElementSibling?.tagName === 'P' ? h1.nextElementSibling : null, b = h(`<div class="tete mur-b${p.classList.contains('wide') ? '' : ' etroit'}"><div></div><div class="neons">${t.map((x) => `<button tabindex="-1" aria-hidden="true" data-sfx="flip">${signe(x)}</button>`).join('')}</div></div>`).firstElementChild;
  lead?.classList.add('lead'); b.firstElementChild.append(...[crumb, h1, lead].filter(Boolean)); p.before(b);
  b.addEventListener('click', (ev) => { const x = ev.target.closest('button'); if (!x) return; x.classList.remove('gresille'); void x.offsetWidth; x.classList.add('gresille'); if (Math.random() < 0.4) dit(pick(GAGS)); });
}
/* La page de l'hôtel : son hall derrière le bandeau du titre et de chaque côté de la vidéo. Le reste de la page ne bouge pas.
   Chaque chose a sa place selon la largeur libre à côté de la vidéo : [petite, moyenne, grande], et chaque place = [distance du centre à la vidéo, largeur, hauteur du bas], en pixels, ou 0 s'il n'y a pas la place.
   Le mur est dans tableau.css (.ambiance), les dessins dans tableau.js. */
const PLACES = {
  mur: [[112, 180, 420], [268, 250, 430], [440, 280, 440]], derriere: [[112, 180, 40], [268, 195, 84], [440, 215, 96]], meuble: [0, [262, 370, 24], [420, 470, 24]], robot: [0, [66, 118, 30], [110, 150, 30]], coin: [0, 0, [690, 110, 34]],
  affiche: [[112, 112, 372], [335, 138, 366], [560, 156, 372]], haut: [0, [130, 165, 400], [190, 190, 400]], loin: [0, [130, 190, 40], [160, 205, 36]], pres: [[112, 180, 40], [340, 190, 40], [390, 205, 36]], bout: [0, 0, [640, 210, 34]],
};
/* Une pièce : ce qui est au mur, le meuble, et ce qui habille le côté droit et les coins. */
const BAIE = [0, [130, 168, 78], [170, 180, 78]];
const PIECES = {
  hall: { mur: 'cles', meuble: 'comptoir', haut: 'fenetre', coin: 'plante', bout: 'appareil' },
  bureau: { mur: 'codes', meuble: 'etabli', haut: ['etagere', [0, [130, 190, 410], [190, 220, 420]]], coin: 'plante', bout: ['baie', [0, 0, [640, 150, 78]]] },
  serveurs: { mur: 'controle', meuble: 'pupitre', haut: ['baie', BAIE], coin: ['baie', [0, 0, [675, 140, 78]]], bout: ['baie', [0, 0, [640, 180, 78]]] },
  coffre: { mur: 'casiers', meuble: 'garde', haut: ['porte', [0, [130, 200, 350], [190, 236, 350]]], bout: ['cloche', [0, 0, [640, 170, 34]]] },
  cuisine: { mur: 'casseroles', meuble: 'fourneau', haut: 'horloge', coin: 'meules', bout: 'appareil' },
  resto: { mur: ['horloge', [[112, 150, 420], [268, 180, 420], [440, 196, 420]]], meuble: 'table', haut: 'fenetre', coin: 'plante', bout: 'appareil' },
  reunion: { mur: 'courbe', meuble: 'longue', haut: 'fenetre', coin: 'plante', bout: ['chevalet', [0, 0, [640, 190, 34]]] },
};
/* La pièce de chaque leçon : une de celles que montre sa vidéo, et jamais deux fois la même de suite. */
const PIECE = Object.fromEntries(Object.entries({
  resto: 'intro contexte-memoire architecture-valeur latence incidents', reunion: 'modeles decouverte-progressive delegation valeur rag garde-fous conformite exigences-sla config-entreprise',
  bureau: 'messages-api claude-code-bases prompts patterns surfaces-runtimes ancrage juge-llm migration-modele diagnostic risques adr flotte-parallele', cuisine: 'tool-use choix-modele-effort connexions cout experiences biais plugins-distribution',
  serveurs: 'mcp-bases prompt-caching multi-agents fiabilite debit-capacite changements telemetrie traces sans-surveillance', hall: 'sdk-managed-agents outils-moindre-privilege execution-durable evals monitoring', coffre: 'identite-secrets mcp-production injection-menaces hitl handoff revue-responsabilite',
}).flatMap(([p, l]) => l.split(' ').map((m) => [m, p])));
/* La pièce d'une page, derrière le titre et autour de la vidéo. Une leçon n'y a que ses meubles ; l'hôtel y ajoute ses hôtes et l'assistant (gens). */
function ambiance(lieu, gens = [], cadre = null) {
  const P = PIECES[lieu], tete = $('.tete', main), film = $('.video', main), dessin = (q, x = {}) => (TABLEAU.QUI[q] || TABLEAU.QUOI[q])(x), objet = (role) => { const x = P[role]; return x ? [dessin([x].flat()[0]), Array.isArray(x) ? x[1] : PLACES[role]] : null; };
  const [un, deux, trois] = gens.map(([o, x]) => dessin(o, x)), robot = gens.length ? dessin('robot') : null, la = (x, place) => (x ? [x, place] : null);
  const g = [objet('mur'), la(un, PLACES.derriere), objet('meuble'), la(robot, PLACES.robot), objet('coin')], d = [cadre, objet('haut'), la(trois, PLACES.loin), la(deux, PLACES.pres), objet('bout')];
  const cote = (c, l) => `<div class="a-cote ${c}">${l.filter(Boolean).map(([x, L], k) => `<div class="piece a-o" style="--k:${k};${L.map((y, t) => (y ? `--x${t}:${y[0]}px;--l${t}:${y[1]}px;--y${t}:${y[2]}px;--v${t}:block` : `--v${t}:none`)).join(';')}">${x}</div>`).join('')}</div>`;
  /* Quand l'écran n'a pas de côtés, le mobilier se range sous la vidéo. */
  const bas = gens.length ? [un, robot, trois, deux] : ['coin', 'meuble', 'mur'].map((r) => objet(r)?.[0]).filter(Boolean);
  const z = h(`<div class="ambiance a-${lieu}${gens.length ? '' : ' meubles'}"><div class="a-mur" aria-hidden="true">${cote('g', g)}${cote('d', d)}</div><div class="a-bas" aria-hidden="true">${bas.map((x, k) => `<div class="piece" style="--k:${k}">${x}</div>`).join('')}</div></div>`).firstElementChild;
  tete.before(z); z.prepend(tete); $('.a-mur', z).after(film);
}
/* Le décor propre à une leçon (decors.js), quand elle en a un : son bâtiment en grand, une scène qui le rappelle, et les personnages qu'elle présente. */
function decor(id) {
  const D = DECORS[id], tete = $('.tete', main), film = $('.video', main), p = BATIMENTS.photo(LECONS_BAT[id], part(id), 3.5);
  const gens = D.gens.map(([o, nom]) => `<figure>${TABLEAU.QUI[o]({})}<figcaption>${e(nom)}</figcaption></figure>`).join('');
  const z = h(`<div class="decor d-${id}"><div class="d-art" aria-hidden="true">${D.art()}</div>${gens ? `<div class="d-gens" aria-hidden="true">${gens}</div>` : ''}</div>`).firstElementChild;
  $('.neons', tete).replaceWith(h(`<div class="d-bat${lights(id).some(Boolean) ? '' : ' nuit'}"><img src="${p.url}" width="${p.l}" height="${p.h}" alt=""></div>`).firstElementChild);
  if (D.fond) z.style.setProperty('--fond', D.fond);
  tete.before(z); z.prepend(tete); if (film) $('.d-art', z).after(film); else z.classList.add('sans-film');
}
/* En haut d'une leçon : son bâtiment, le même qu'en ville, avec les fenêtres déjà gagnées. C'est une image : rien ne bouge. */
function devanture(id) {
  const plan = LECONS_BAT[id]; if (!plan) return;
  const p = BATIMENTS.photo(plan, part(id), 2);
  $('.tete', main).classList.add('a-bati');
  $('.tete .neons', main).before(h(`<div class="bati-t"><img src="${p.url}" width="${p.l}" height="${p.h}" alt=""></div>`).firstElementChild);
}
/* La fin d'une leçon, comme à l'hôtel : son bâtiment, d'abord éteint, s'allume dès qu'on le voit. Sur PC il prend la place de la façade des QCM (tour) ; sur téléphone, où elle est restée en haut, il est dans le bloc de fin (fin). */
function allumage(id, tour, fin) {
  const plan = LECONS_BAT[id]; if (!plan) return;
  const [noir, jour] = [0, 1].map((k) => BATIMENTS.photo(plan, k, 3.5));
  const z = h(`<div class="cliche bat"><div><img src="${noir.url}" width="${noir.l}" height="${noir.h}" alt=""><img src="${jour.url}" width="${jour.l}" height="${jour.h}" alt="Le bâtiment de la leçon, tout allumé"></div></div>`).firstElementChild;
  rallie(tour);
  if (matchMedia('(max-width:900px)').matches) $(':scope > .neon', fin).replaceWith(z); else { tour.classList.add('fini'); tour.append(z); }
  /* Celui du haut de la leçon ne reste pas en arrière. */
  $$('.d-bat img, .bati-t img', main).forEach((i) => { i.src = jour.url; });
  const vu = new IntersectionObserver(([x]) => { if (x.isIntersecting) { z.classList.add('on'); vu.disconnect(); } }, { threshold: 0.6 }); vu.observe(z);
}
/* Le toit de la façade des QCM : le bâtiment de la leçon, éclairé autant que ses fenêtres. */
const toiture = (id) => LECONS_BAT[id] && BATIMENTS.photo(LECONS_BAT[id], part(id), 2.2), peintToit = (id, tour) => { const t = toiture(id); if (t) $$('.toit', tour).forEach((i) => i.setAttribute('href', t.url)); };
/* On rejoue : la façade des QCM revient à sa place. */
const rallie = (tour) => { if (!tour.classList.contains('fini') && !$(':scope > .cliche', tour)) return; tour.classList.remove('fini'); $(':scope > .cliche', tour)?.remove(); $$('.fe', tour).forEach((f) => f.classList.remove('va', 'rate')); /* sinon elles rejoueraient leur allumage en reparaissant */ };
const FOOT = `<p class="foot">Site indépendant, <a href="https://github.com/Roserub/certifClaude" target="_blank" rel="noopener">open source</a>, sans lien avec Anthropic. Les questions sont originales : aucune ne vient d'un examen réel. Ta progression reste dans ce navigateur. Piano : Salamander Grand Piano d'Alexander Holm (CC BY 3.0). Musique des QCM : générée par IA avec Soundza. Voix des vidéos : générées par IA avec Qwen3-TTS.</p>`;

function map(k) {
  const x = D.bp[k];
  return `<div class="map ${k}" role="group" aria-label="Carte du programme ${x.code}">${x.domains.map((d) => `<div class="map-d" style="flex:${d.weight} 1 0">${d.obj.map((o) => { const m = mastery(o[0]); const t = ORDER.find((i) => D.mods[i].o[0] === o[0]) || ORDER.find((i) => D.mods[i].o.includes(o[0])); return `<a class="map-c" style="--v:${Math.round(m.v * 100)}%" href="#/m/${t}" title="${o[0]} ${e(o[1])} : ${m.n ? pct(m.v) : 'pas encore testé'}"><b>${o[0].slice(1)}</b></a>`; }).join('')}<div class="map-l"><b>${d.weight}\u00a0%</b>${e(d.fr)}</div></div>`).join('')}</div>`;
}
function next() { const l = ORDER.filter(inFilter); const k = Math.max(0, l.indexOf(S.last)); return [...l.slice(k), ...l.slice(0, k)].find((m) => status(m) !== 'full') || l[0]; }

/* ---------- Le Raclette Palace ---------- */
/* La première étape, avant toutes les leçons : l'hôtel où elles se passent. Son bâtiment est tout à gauche de la ville. Il a une seule question, qui allume tout l'hôtel (S.hotel) et ouvre les leçons, et pas de cartes : il ne compte pas dans la progression. */
const QHOTEL = { id: PALACE + '-1', type: 'single', level: 1, obj: [], src: PALACE, seule: true, fixe: true, stem: '<p>Est-ce que tu aimes la raclette ?</p>',
  options: [{ t: 'Oui', ok: true, why: "Évidemment. Bienvenue au Raclette Palace." }, { t: 'Non', ok: false, why: "Virginie Fumée va faire comme si elle n'avait rien entendu." }],
  takeaway: 'Ici, tout le monde aime la raclette.', titres: ['Bonne réponse.', 'Mauvaise réponse.'] };
const lieux = (l) => [PALACE, ...l], etape = () => (S.hotel ? next() : PALACE);
const lien = (m) => (m === PALACE ? '#/' + PALACE : '#/m/' + m), titre = (m) => (m === PALACE ? 'Raclette Palace' : D.mods[m].t);
/* Les réglages du lecteur, les mêmes d'une vidéo à l'autre. */
const reglages = () => ({ mur: SCENE.mur, vitesse: S.vitesse, choisit: (v) => { S.vitesse = v; save(); }, volume: S.volume ?? 1, choisitVol: (v) => { S.volume = v; save(); }, sousTitres: !!S.sousTitres, choisitST: (v) => { S.sousTitres = v; save(); }, lance: () => { tais(); sfx('quiz-leave'); } });
/* La fin de chaque leçon : toujours le retour au menu, la ville, jamais un autre bâtiment. */
const AU_MENU = '<a class="btn pri" href="#/">Retour au menu</a>';
function palace() {
  S.read[PALACE] ??= Date.now(); save();
  const liste = (t, c, x) => `<div><h3>${t}</h3><ul>${x.map(([g, y]) => `<li>${signe(g, { c })}<span>${y}</span></li>`).join('')}</ul></div>`;
  page(`<h1>Raclette Palace</h1><p>Un hôtel cinq étoiles, où le fromage est une affaire très sérieuse. Presque toutes les leçons se passent ici.</p>
    <section class="video" id="video"></section>
    <section class="courant" id="courant"><div class="cliche">${[0, 1].map((k) => { const p = BATIMENTS.photo('palace-hotel', k); return `<img src="${p.url}" width="${p.l}" height="${p.h}" alt="${k ? '' : 'La façade du Raclette Palace'}">`; }).join('')}</div><div><h2></h2><p class="dit-c" role="status"></p><div class="pose"></div></div></section>
    <h2 id="equipe">Qui y travaille</h2><div class="gens">${[['etoile', 'jaune', 'Virginie Fumée', 'La directrice', 'Obsédée par la satisfaction de ses clients.'], ['code', 'turq', 'Albert Ail des Ours', 'Le développeur', "Persuadé que l'IA peut gérer tout l'hôtel."], ['cadenas', 'rouge', 'Léon AOP', 'Le responsable de la sécurité', "Se méfie de tout. Pour lui, la recette du fromage maison est un secret d'État."]].map(([g, c, n, r, t]) => `<div>${signe(g, { c })}<h3>${n}</h3><small>${r}</small><p>${t}</p></div>`).join('')}</div>
    <h2>Leur assistant</h2><p>Albert l'a construit avec Claude. Voici son travail, ce qu'il peut consulter, et ce que Léon surveille.</p>
    <div class="hotel">${liste('Ce qu\'il fait', 'turq', [['cle', 'Réserver les chambres'], ['fromage', 'Commander du fromage'], ['toi', 'Répondre aux clients'], ['piece', 'Gérer les remboursements']])}${liste('Ce qu\'il consulte', 'violet', [['livre', '3 000 recettes'], ['etiquette', 'Les fiches des fromages'], ['liste', 'Les procédures internes'], ['calendrier', 'Les réservations']])}${liste('Ce qu\'il faut protéger', 'rouge', [['piece', 'Les coordonnées bancaires'], ['dossier', 'Les dossiers des clients'], ['attention', 'Les allergies alimentaires'], ['cadenas', 'La recette secrète du fromage maison']])}</div>
    <div class="box key"><p class="box-t">La règle de la maison</p><p>La raclette est à volonté, mais uniquement entre 19 h et 23 h, au restaurant.</p></div>
    <div class="box case"><p class="box-t">Le 13 décembre, la raclette party</p><p>Tout le monde arrive en même temps. C'est le jour où tout peut saturer.</p></div>
    <div class="box trap"><p class="box-t">La catastrophe</p><p>L'assistant a promis à chaque client une raclette illimitée à vie, livrée gratuitement à domicile. Il a déjà confirmé <b>847 abonnements</b>.</p><p>Comment en arrive-t-on là, et comment l'éviter ? C'est ce que tu vas apprendre.</p></div>
    <p class="row au-menu">${AU_MENU}</p>${FOOT}`, true); reveal();
  /* Une seule question : la bonne réponse, même trouvée au deuxième essai, allume toutes les fenêtres d'un coup. */
  const zone = $('#courant'), pose = $('.pose', zone), bouton = (t) => { pose.insertAdjacentHTML('beforeend', `<p><button class="btn">${t}</button></p>`); $('p:last-child>.btn', pose).onclick = demande; };
  const sortie = () => pose.insertAdjacentHTML('beforeend', `<p class="au-menu">${AU_MENU}</p>`);
  /* Sur téléphone la façade passe au-dessus de la question : on vise le titre, pour que la réponse soit à l'écran. */
  const versZone = () => glisse(!S.hotel && matchMedia('(max-width:860px)').matches ? $('h2', zone) : zone);
  /* En bas de page, tant que l'hôtel est éteint : pas de retour au menu, cette étape bloque la suite. */
  const pied = $('.row.au-menu', main), peintPied = () => { pied.innerHTML = S.hotel ? AU_MENU : '<button class="btn pri" data-sfx="suite">Allumer le palace</button>'; if (!S.hotel) pied.firstElementChild.onclick = versZone; };
  peintPied();
  const etatC = () => { zone.classList.toggle('on', !!S.hotel); $('h2', zone).textContent = S.hotel ? "L'hôtel est allumé" : "Allume l'hôtel"; $('.dit-c', zone).textContent = S.hotel ? 'Toutes ses fenêtres brillent aussi dans la ville.' : "Une seule question : elle allume toutes les fenêtres d'un coup, et elle ouvre les leçons."; };
  function demande() { let vu = false; pose.replaceChildren(question(QHOTEL, { label: 'La question de la maison', seed: (S.q[QHOTEL.id]?.n || 0) + 1, onTry: (ok) => { vu ||= ok; }, onDone: () => { if (vu) { S.hotel = 1; save(); etatC(); drawSide(); sortie(); peintPied(); sfx('window'); const r = $('.cliche', zone).getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) glisse(zone); } else bouton('Réessayer'); } })); }
  etatC(); if (S.hotel) { sortie(); bouton('Rejouer la question'); } else demande();
  ambiance('hall', [['virginie'], ['leon'], ['albert']], [TABLEAU.QUOI.tableau({}), [[112, 150, 420], [330, 180, 470], [560, 200, 470]]]);
  const film = VIDEO.monte($('#video'), D.videos[PALACE], { ...reglages(), titre: 'Visite guidée', suites: [[() => (S.hotel ? "Voir l'hôtel allumé" : "Allume l'hôtel"), versZone], ...(S.hotel ? [['Retour au menu', () => { location.hash = '#/'; }]] : []), ['Qui est qui', () => glisse($('#equipe'))]] });
  $('.ambiance', main).classList.add('plein');
  cleanup = () => film.arrete();
}

/* ---------- Accueil ---------- */
const QUARTIER = Object.fromEntries(D.parts.map((p, i) => [p.id, i]));
const LIEUX = lieux(ORDER);
const VMODS = LIEUX.map((m) => { const plan = m === PALACE ? 'palace-hotel' : LECONS_BAT[m]; if (m === PALACE) return { plan, nom: titre(m), sig: 'fromage', c: 'jaune', q: 0, debut: true }; const x = mots(m).embleme || 'etoile', [n, o] = Array.isArray(x) ? x : [x, {}], p = D.mods[m].p; return { plan, rang: ORDER.indexOf(m), nom: D.mods[m].t, sig: n, c: NEON.couleur(n, o), q: QUARTIER[p], debut: D.parts[QUARTIER[p]].modules[0] === m }; });
/* Entre deux quartiers, un espace (espaces.js) : la rue respire. RUE et VILLE ne le comptent pas parmi les leçons. */
const RUES = VMODS.flatMap((m, i) => (m.debut && m.q > 1 ? [{ espace: true, q: m.q - 1 }, m] : [m]));
/* Un bâtiment vaut la part de ses fenêtres allumées. Sans bonne réponse, il reste noir, enseigne comprise : ouvrir une leçon n'allume rien. « veille » : les rares lumières voulues la nuit (batiments-lecons.js). */
const part = (m) => { if (m === PALACE) return S.hotel ? 1 : 0; const l = lights(m); return Math.max(l.filter(Boolean).length / l.length, BATIMENTS.PLANS[LECONS_BAT[m]]?.veille || 0); }, niveaux = () => LIEUX.map(part);
/* Le bâtiment d'une leçon en petit, avec les lumières gagnées. Tous à la même échelle ; la place du halo déborde sur les voisins. */
/* Les photos sont toutes peintes dès que la page est là, par petites fournées dans l'ordre de la page (cinquante d'un coup figeaient le téléphone plusieurs secondes). N'attendre que l'approche de l'écran les faisait surgir pendant le défilement. */
const batisse = (m) => { const { l, h: haut } = BATIMENTS.PLANS[LECONS_BAT[m]], k = 30; return `<img class="bati${lights(m).some(Boolean) ? '' : ' noir'}" data-bati="${m}" alt="" decoding="sync" style="--l:${l + 2 * k};--h:${haut + k}">`; };
const aPeindre = []; let peintre = 0;
const cliche = (x) => [LECONS_BAT[x.dataset.bati], part(x.dataset.bati), +x.dataset.k || 0.75];
const peindre = () => { const t0 = performance.now(); while (aPeindre.length && performance.now() - t0 < 8) { const x = aPeindre.shift(); if (x.isConnected) BATIMENTS.vignette(...cliche(x)).then((u) => { x.src = u; }); } peintre = aPeindre.length ? setTimeout(peindre, 16) : 0; };
/* Celle qu'on approche en défilant passe devant les autres. */
const OEIL = new IntersectionObserver((es) => { for (const x of es) if (x.isIntersecting) { OEIL.unobserve(x.target); const i = aPeindre.indexOf(x.target); if (i > 0) aPeindre.unshift(...aPeindre.splice(i, 1)); } }, { rootMargin: '300px 100px' });
/* Déjà peintes, elles se posent tout de suite. Les autres attendent un instant : la page et la ville passent d'abord. */
const peins = (zone) => { for (const x of $$('img[data-bati]:not([src])', zone)) { const u = BATIMENTS.prete(...cliche(x)); if (u) x.src = u; else { aPeindre.push(x); OEIL.observe(x); } } peintre ||= setTimeout(peindre, 200); };
let CITE = null, accueil = null;
/* Tant que l'hôtel est éteint, toucher une leçon ne l'ouvre pas : la caméra glisse jusqu'à l'hôtel, une souris dessinée va dessus et l'étiquette dit « Celui-là en premier ». « envoi » : une leçon demandée depuis une autre page, qui ramène d'abord ici. */
let montreHotel = null, envoi = false, souris = null;
addEventListener('pointerdown', (e) => { souris = [e.clientX, e.clientY]; }, true);
document.addEventListener('click', (e) => { if (S.hotel || !montreHotel || e.ctrlKey || e.metaKey || e.shiftKey) return; if (e.target.closest?.('a[href^="#/m/"]')) { e.preventDefault(); closeMenu(); montreHotel(); } });
/* ---------- Progression : exporter, importer, effacer ----------
   Le même bloc sert en bas de l'accueil et sur sa page, ouverte depuis le menu. « redessine » repeint la page qui le porte. */
const GARDEE = 'Elle est gardée dans ce navigateur. <span class="insec">Exporte-la</span> pour la retrouver sur un autre appareil.';
function blocProgression(redessine) {
  const el = h(`<div><p class="row"><button class="btn sm" data-a="exp">Exporter</button><button class="btn sm" data-a="imp">Importer</button><button class="btn sm ghost" data-a="rst">Tout effacer</button><input type="file" accept="application/json" hidden></p><div id="copie" hidden><label>Sur l'autre appareil, touche Importer et colle ce texte.<textarea rows="4" readonly spellcheck="false" style="width:100%;margin:.6rem 0"></textarea></label><p class="row"><button class="btn sm pri" data-a="copier">Copier</button><span role="status"></span></p>${FRAMED ? '' : '<div class="plus" hidden><p class="row">Tu peux aussi l’exporter en fichier.<button class="btn sm ghost" data-a="fic">Télécharger le fichier</button></p></div>'}</div><div id="paste" hidden><p class="row"><button class="btn sm pri" data-a="colle">Coller ma progression</button></p><label>Ou colle le texte dans la case (sur téléphone : appui long, puis « Coller »).<textarea rows="4" inputmode="none" autocomplete="off" autocorrect="off" autocapitalize="off" style="width:100%;margin:.6rem 0" spellcheck="false"></textarea></label><p class="row"><button class="btn sm" data-a="load">Charger</button><button class="btn sm ghost" data-a="file">Choisir un fichier</button></p></div><p role="status" class="crumb" id="msg"></p></div>`).firstElementChild;
  let sur = false; const msg = (t) => { $('#msg', main).textContent = t; };
  const charge = (text) => { try { const j = JSON.parse(text); if (j.v !== 1 || typeof j.q !== 'object') throw 0; S = Object.assign(blank(), j); migre(); save(); redessine(); msg('Progression importée.'); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); } catch { msg("Ce texte n'est pas une progression de ce site. Copie-la de nouveau, ou choisis le fichier certif-claude-progression.json."); } };
  /* La progression en texte, copiée d'office. « Texte copié » ne s'écrit que si le presse-papiers l'a reçue ; sinon rien, et le texte reste sélectionné. */
  const copier = async () => { const t = $('#copie textarea', el), ok = $('#copie [role=status]', el); ok.textContent = ''; t.value = JSON.stringify(S);
    try { await navigator.clipboard.writeText(t.value); } catch { t.select(); if (!document.execCommand('copy')) return; }
    ok.textContent = 'Texte copié.'; };
  /* Lit le presse-papiers sans passer par une zone de texte. Sur Android, la suggestion « coller » du clavier, qui y tapait tout le texte d'un coup, faisait planter la page : la case ne l'ouvre plus (inputmode="none"). */
  const colle = async () => { let t; msg(''); try { t = await navigator.clipboard.readText(); } catch { msg('Le navigateur n’a pas laissé lire le presse-papiers. Colle le texte dans la case, puis touche Charger.'); return; } charge(t); };
  let plus; el.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'), a = b?.dataset.a;
    /* Le fichier n'est proposé qu'après quelques secondes : on copie d'abord. */
    if (a === 'exp') { const c = $('#copie', el), f = $('.plus', c); $('#paste', el).hidden = true; c.hidden = false; msg(''); copier(); clearTimeout(plus); if (f) plus = setTimeout(() => { f.hidden = false; }, 5000); c.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }
    if (a === 'copier') copier();
    if (a === 'fic') { const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'certif-claude-progression.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 2e3); msg('Fichier exporté.'); }
    if (a === 'imp') { $('#copie', el).hidden = true; $('#paste', el).hidden = false; msg(''); $('#paste', el).scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }
    if (a === 'colle') colle();
    if (a === 'file') $('input[type=file]', el).click();
    if (a === 'load') charge($('#paste textarea', el).value);
    if (a === 'rst') { if (!sur) { sur = true; b.textContent = 'Confirmer : tout éteindre'; } else { S = Object.assign(blank(), { places: 1, filter: S.filter, lang: S.lang, langSe: S.langSe, chill: S.chill }); save(); sur = false; redessine(); msg('Tout est éteint.'); } } });
  const f = $('input[type=file]', el); f.onchange = async () => charge(await f.files[0].text());
  return el;
}
function progres() { const p = page(`<h1>Ta progression</h1><p>${GARDEE}</p><div id="prog"></div>`); $('#prog', p).replaceWith(blocProgression(render)); }
function home() {
  main.replaceChildren(h(`<div class="page wide home"><section class="ville" aria-label="La ville, un bâtiment par module"><h1 class="vh">Claude City Certified</h1><a class="etiq" hidden></a>
    <div class="bord"><button class="b rond" data-s="-1" aria-label="Bâtiment précédent"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><p class="vh" aria-live="polite"><b></b><span></span></p><a class="btn" id="go"></a><span class="grow"></span><button class="b rond" data-s="1" aria-label="Bâtiment suivant"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></section><div id="bas"></div></div>`));
  const p = main.firstElementChild, zone = $('.ville', p), bas = $('#bas', p); let q = 0, guide = null;
  const secteur = () => { const x = D.parts[q], l = x.modules.filter((m) => D.mods[m]).flatMap(lights), k = l.filter(Boolean).length; $('.bord b', zone).textContent = x.title; $('.bord p span', zone).textContent = k ? `${k} fenêtres sur ${l.length}`.replace(/^1 fenêtres/, '1 fenêtre') : 'Tout est éteint'; };
  /* Le bouton ne sert qu'à la première visite : ensuite on entre par les bâtiments. Il garde sa place pour que les flèches ne bougent pas. */
  const tete = () => { const go = $('#go', zone); go.href = lien(etape()); go.textContent = S.hotel ? 'Allumer la première' : "Commencer par l'hôtel"; go.style.visibility = S.hotel && (allumees() || S.last) ? 'hidden' : ''; };
  const dire = (i) => { const m = LIEUX[i]; if (m === PALACE) return guide ? { nom: 'Celui-là en premier', href: lien(m), etat: titre(m) } : { nom: titre(m), href: lien(m), etat: S.hotel ? 'Cinq étoiles, raclette de 19 h à 23 h' : 'Commence ici : une seule question pour tout allumer' }; const l = lights(m), k = l.filter(Boolean).length; return { nom: D.mods[m].t, href: '#/m/' + m, etat: k === l.length ? 'Tout est allumé' : m === etape() ? (k ? `Tu en es là : ${k} sur ${l.length}` : 'La prochaine à rallumer') : k ? `${fenetres(k)} sur ${l.length}` : 'Encore dans le noir' }; };
  function plancher() {
    const ks = S.filter === 'all' ? ['A', 'D'] : [S.filter], ratees = ORDER.filter(inFilter).flatMap((m) => D.quiz[m]).filter((x) => S.q[x.id]?.last === 0).length, cartes = allCards(), sues = cartes.filter((c) => S.cards[c.id]?.b > 0).length, ouverts = new Set($$('details[open]', bas).map((d) => d.dataset.q));
    bas.innerHTML = `${canSave ? '' : '<p class="box trap"><b>Ta progression ne sera pas gardée</b> : ce navigateur bloque le stockage local.</p>'}
    <p class="objectif">Allume la ville</p>
    <p class="devise">Ici, le courant se paie en bonnes réponses.</p>
    <h2>Où tu en es</h2><div class="pret">${ks.map((k) => `<a class="${k}" href="#/programme/${k}"><span class="gros">${pct(examM(k))}</span><strong>${D.bp[k].code}</strong><span class="nom">${D.bp[k].titre}</span><small>Selon tes réponses et le poids officiel de chaque domaine.</small><span class="doms" aria-hidden="true">${D.bp[k].domains.map((d) => `<i style="--k:${d.weight};--v:${Math.round(domM(d) * 100)}%"></i>`).join('')}</span></a>`).join('')}</div>
    <div class="murs mur-b" style="margin-top:clamp(3rem,6vw,5rem)"><div class="jouets">
      <a class="jouet" href="#/seance">${signe('horloge', { c: 'jaune' })}<b>Séance</b><span>${(() => { const n = tirage().attente; return n ? `${pl(n, 'question')} à revoir` : 'Douze questions, ou un domaine précis'; })()}</span></a>
      <button class="jouet" data-jeu="tout" data-sfx="none">${signe('eclair', { c: 'jaune' })}<b>Flash</b><span>N'importe laquelle, contre la montre.</span></button>
      <button class="jouet${ratees ? '' : ' eteint'}" data-jeu="miss"${ratees ? '' : ' disabled'}>${signe('cible', { c: 'rouge' })}<b>Me venger</b><span>${ratees ? pl(ratees, 'question ratée', 'questions ratées') + ' à reprendre' : "Rien à venger. Pour l'instant."}</span></button>
      <a class="jouet" href="#/flashcards/serie">${signe('pile', { c: 'violet' })}<b>Tirer une carte</b><span>${pl(sues, 'flashcard acquise', 'flashcards acquises')} sur ${cartes.length}</span></a>
      <a class="jouet" href="#/examens-blancs">${signe('sablier', { c: 'turq' })}<b>Examen blanc</b><span>${S.exams.length ? `Meilleur score : ${pct(Math.max(...S.exams.map((r) => r.g / r.n)))}` : '70 questions, 120 minutes, en anglais'}</span></a>
      ${[['examen', 'boussole', 'orange', "L'examen en clair", 'Le format, le seuil et tes deux heures'], ['fiches', 'liste', 'turq', 'Fiches de révision', 'Une par leçon, à relire la veille'], ['glossaire', 'livre', 'violet', 'Glossaire', "Les mots de l'examen, expliqués"]].map(([k, n, c, t, d]) => `<a class="jouet" href="#/${k}">${signe(n, { c })}<b>${t}</b><span>${d}</span></a>`).join('')}</div></div>
    ${INSTALL.section()}
    <h2>Les quartiers</h2><div class="quartiers">${D.parts.map((x) => { const ms = x.modules.filter((m) => D.mods[m] && inFilter(m)); if (!ms.length) return ''; return `<details data-q="${x.id}"${ouverts.has(x.id) ? ' open' : ''}><summary><b>${e(x.title)}</b><small>${e(x.intro)}</small><span class="rangee" aria-hidden="true">${ms.map(batisse).join('')}</span>${((l) => `<span class="mini" style="--k:${Math.ceil(l.length / 5)}" title="${fenetres(l.filter(Boolean).length)} sur ${l.length}">${[...l].sort((a, b) => b - a).map((y) => `<i${y ? ' class="on"' : ''}></i>`).join('')}</span>`)(ms.flatMap(lights))}</summary><ul>${ms.map((m) => `<li><a class="${lights(m).some(Boolean) ? '' : 'eteint'}" href="#/m/${m}">${batisse(m)}<span>${e(D.mods[m].t)}</span>${mini(m)}</a></li>`).join('')}</ul></details>`; }).join('')}</div>
    <h2>Ta progression</h2><p>${GARDEE}</p><div id="prog"></div>${FOOT}`;
    $('#prog', bas).replaceWith(blocProgression(() => accueil())); peins(bas);
  }
  tete(); plancher(); accueil = () => { tete(); plancher(); secteur(); lumiere(); drawSide(); CITE?.maj(); if (CITE) CITE.va(LIEUX.indexOf(etape())); };
  secteur(); reveal(); let parti = false;
  const range = () => { if (!guide) return; guide.remove(); guide = null; removeEventListener('pointerdown', range, true); };
  /* La ville au clavier : gauche et droite comme les flèches à l'écran, Entrée pour pousser la porte. */
  const touche = (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.shiftKey || ev.repeat || dlg.open || !CITE || ev.target.closest?.('input,textarea,select,summary') || zone.getBoundingClientRect().bottom < innerHeight * 0.4) return;
    const s = { ArrowLeft: 0, ArrowRight: 1 }[ev.key];
    if (s != null) { ev.preventDefault(); $$('[data-s]', zone)[s].click(); } else if (ev.key === 'Enter' && ev.target === document.body) $('.etiq', zone).click();
  };
  addEventListener('keydown', touche);
  cleanup = () => { parti = true; range(); removeEventListener('keydown', touche); CITE?.quitte(); CITE = accueil = montreHotel = null; };
  /* Construire la ville prend une seconde sur un téléphone, la première fois : la page s'affiche d'abord. */
  const fleches = $$('[data-s]', zone), batir = () => {
    if (parti) return;
    CITE = RUE.monte(zone, { mods: RUES, niveaux, progres: ciel, vie: () => allumees() / TOTAL, depart: depart(), neuf: !!venaitDe, dit: dire, entre: (i) => { if (S.hotel || LIEUX[i] === PALACE) location.hash = lien(LIEUX[i]); else montreHotel(); }, quartier: (k) => { q = k; secteur(); } });
    /* Un appui avance d'un bâtiment. Des appuis rapprochés dans le même sens avancent de cinq en cinq. */
    let der = 0, sens = 0, suite = 0;
    if (CITE) fleches.forEach((b) => { b.onclick = () => { const s = +b.dataset.s, n = performance.now(); suite = s === sens && n - der < 350 ? suite + 1 : 0; der = n; sens = s; const d = dire(CITE.pas(s * [1, 4, 5][Math.min(suite, 2)])); $('.bord p span', zone).textContent = `${d.nom}. ${d.etat}`; }; }); else fleches.forEach((b) => { b.hidden = true; });
    if (envoi) { envoi = false; montreHotel(); }
  };
  /* Si l'on revient d'une leçon, la caméra reste sur son bâtiment ; sinon elle va à la prochaine étape. */
  const depart = () => LIEUX.indexOf(venaitDe && S.hotel ? venaitDe : etape());
  montreHotel = () => {
    /* Sans WebGL, pas de ville à parcourir : on va droit à l'hôtel. */
    if (!CITE) { if (!RUE.batie()) { envoi = true; return; } location.hash = lien(PALACE); return dit('Celui-là en premier'); }
    range(); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); const r = zone.getBoundingClientRect(), [x, y] = CITE.ou(0), [a, b] = souris || [r.width * 0.7, innerHeight * 0.75];
    guide = h('<svg class="fleche" viewBox="0 0 32 40" aria-hidden="true"><circle cx="5" cy="4" r="4"/><path d="M4 3v28l7-6 5 12 6-2.600-5-12h10z"/></svg>').firstElementChild;
    guide.style.cssText = `--x:${x}px;--y:${y}px;--a:${Math.max(0, Math.min(r.width - 30, a - r.left))}px;--b:${Math.max(0, Math.min(r.height - 60, b - Math.min(0, r.top)))}px`; zone.append(guide);
    CITE.va(0, 3); sfx('batiment'); $('.bord p span', zone).textContent = 'Celui-là en premier : Raclette Palace.'; $('.etiq', zone).focus({ preventScroll: true });
    setTimeout(() => { if (guide) addEventListener('pointerdown', range, true); }, 300);
  };
  if (RUE.batie()) batir(); else requestAnimationFrame(() => setTimeout(batir, 30));
}
let venaitDe = null;
document.addEventListener('cc:ville-perdue', () => { if (accueil) setTimeout(render, 300); });

/* La question suivante arrive au-dessus de l'écran quand la correction était longue : on y ramène la page, et la musique continue. */
/* Sur téléphone, la barre des volets couvre le haut de l'écran : la question doit arriver dessous, pas derrière. */
const suivre = (el) => { if (el && el.getBoundingClientRect().top < Math.max(70, $('.volets', main)?.getBoundingClientRect().bottom || 0)) glisse(el); };
/* Une question à la fois. Une ratée revient trois cartes plus loin, jusqu'à ce qu'elle soit juste du premier coup. Toucher une fenêtre de la façade y mène tout droit. */
function deck(box, qs, { vise, essai, onDone, end, door, facade } = {}) {
  const todo = qs.filter((q) => !S.q[q.id]), miss = qs.filter((q) => S.q[q.id]?.last === 0); let line = [...todo, ...miss], on = false, idx = 0, vue = null, attente = 0;
  /* Les questions commencées et pas finies : on les retrouve comme on les a laissées, essais compris. */
  const entamees = new Map();
  /* La file reprend à la fenêtre k et continue dans l'ordre des fenêtres. */
  const depuis = (k) => { const rang = (q) => (qs.indexOf(q) - k + qs.length) % qs.length; line.sort((a, b) => rang(a) - rang(b)); };
  box.addEventListener('click', (ev) => { if (!on && ev.target.closest('.opt')) { on = true; sfx('quiz-start', { mode: 'module', total: line.length }); } }, true);
  const titre = (q) => (S.q[q.id]?.last === 0 ? 'Elle revient' : S.q[q.id]?.last === 1 ? 'On rejoue' : line.length > 1 ? `Encore ${fenetres(line.length)}` : 'La dernière fenêtre');
  const pose = (q, el) => { clearTimeout(attente); end?.rejoue?.(); vise?.(qs.indexOf(q)); vue = q; el.classList.add('entre'); box.replaceChildren(el); if (on) { sfx('question', { index: ++idx }); suivre(el); } };
  const show = () => { const q = line[0]; if (!q) return finish(); const k = qs.indexOf(q);
    let el = entamees.get(q.id);
    if (el) { el.parle?.(); el.rangee(); $('.q-h b', el).textContent = titre(q); $('.ops', el).classList.remove('secoue'); return pose(q, el); }
    el = question(q, { seed: (S.q[q.id]?.n || 0) + 1, label: titre(q), onTry: (ok, premier) => essai?.(k, ok, premier),
      onDone: (ok) => { entamees.delete(q.id); line = line.filter((x) => x !== q);
        /* Après une erreur, on ne repose que des fenêtres éteintes : rejouer une fenêtre allumée risquerait de l'éteindre aussi. */
        if (!ok) { line = line.filter((x) => S.q[x.id]?.last !== 1); line.splice(Math.min(3, line.length), 0, q); }
        onDone?.(ok);
        /* Dernière fenêtre : la fin vient sans bouton, à la place du bouton suivant, l'explication restant dessous. Le temps que la fenêtre s'allume. */
        if (!line.length) attente = setTimeout(() => box.isConnected && finish(true), 700); }, boutons: (ok, finie) => rangee(q, ok, finie) });
    entamees.set(q.id, el); pose(q, el); };
  /* Les boutons sous une question. Raté et réponse pas encore vue : « Question suivante » la met de côté, elle reviendra comme on l'a laissée ; la leçon s'ouvre sans la perdre. */
  const rangee = (q, ok, finie) => {
    if (!line.length) return null;
    const autre = line.some((x) => x !== q && S.q[x.id]?.last !== 1), nom = ok ? 'Allumer la suivante' : autre ? 'Question suivante' : finie ? 'La retenter' : '';
    const passe = () => { line = line.filter((x) => x !== q && S.q[x.id]?.last !== 1); line.splice(Math.min(3, line.length), 0, q); show(); };
    const r = h(`<div class="row next entre">${nom ? `<button class="btn pri" data-n data-sfx="suite">${nom}</button>` : ''}${ok ? '' : `<button class="btn${nom ? '' : ' pri'}" data-d>${signe('porte')}Revoir la leçon</button>`}</div>`).firstElementChild;
    const b = $('[data-n]', r), d = $('[data-d]', r); if (b) b.onclick = finie ? show : passe; if (d) d.onclick = () => { if (finie) show(); door(q); };
    return r; };
  /* Une fenêtre déjà allumée se relit, corrigée, sans risque : on ne la rejoue que si on le demande. */
  const revoir = (k) => { const q = qs[k], el = question(q, { mode: 'review', pick: q.options.flatMap((o, i) => (o.ok ? [i] : [])), seed: (S.q[q.id]?.n || 0) + 1, label: `Fenêtre ${k + 1}, allumée` });
    const r = h(`<div class="row next entre"><button class="btn pri" data-n data-sfx="suite">${line.length ? 'Allumer la suivante' : 'Question suivante'}</button><button class="btn" data-r data-sfx="suite">La rejouer (elle peut s'éteindre)</button>${line.length ? '' : '<button class="btn" data-b data-sfx="suite">Voir le bâtiment</button>'}</div>`), b = $('[data-b]', r);
    $('[data-n]', r).onclick = () => { if (line.length) { depuis(k + 1); show(); } else revoir((k + 1) % qs.length); suivre(box.firstElementChild); };
    $('[data-r]', r).onclick = () => { line = [q, ...line.filter((x) => x !== q)]; show(); suivre(box.firstElementChild); };
    if (b) b.onclick = () => finish();
    $('.suite', el).append(r); pose(q, el); };
  /* La fenêtre touchée : sa question se pose, ou sa correction. La question doit ensuite être à l'écran. */
  const ouvrir = (k) => { const q = qs[k]; if (!q) return;
    /* Sa propre fenêtre, déjà à l'écran : on ne touche à rien, une correction en cours de lecture reste là. */
    if (q !== vue) {
      if (!line.includes(q) && S.q[q.id]?.last === 1) revoir(k);
      else { if (!line.includes(q)) line.push(q); depuis(k); show(); }
    }
    const el = box.firstElementChild; suivre(el); if (el.getBoundingClientRect().top > innerHeight * 0.65) glisse(facade); };
  const finish = (dessous) => { vise?.(-1); vue = null; if (on) sfx('quiz-end', { score: qs.filter((q) => S.q[q.id]?.last).length / qs.length }); on = false;
    const f = h(`<div class="q fin entre">${end?.signe || signe('trophee')}<div><h3>Tout est allumé</h3><p>${end?.text || ''}</p><div class="fin-acts">${end?.link || ''}<button class="btn" data-v data-sfx="suite">Revoir les fenêtres</button></div></div></div>`).firstElementChild;
    $('[data-v]', f).onclick = () => { revoir(0); suivre(box.firstElementChild); };
    end?.allume?.(f);
    if (dessous) { $('.suite', box).append(f); $('a', f)?.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); } else { box.replaceChildren(f); suivre(f); } };
  if (facade) {
    facade.addEventListener('click', (ev) => { const f = ev.target.closest('.fe'); if (f) ouvrir(+f.dataset.f); });
    facade.addEventListener('keydown', (ev) => { const f = ev.target.closest('.fe'); if (f && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); ouvrir(+f.dataset.f); } });
  }
  show(); return () => on && sfx('quiz-leave');
}
const REST = { 'pieges-d-examen': ['attention', 'Là où tout le monde tombe'] };
/* En bas d'une leçon, les cours que sa vidéo conseille, chacun montré par son bâtiment : allumé s'il est fini, au clair de lune sinon. */
function plusLoin(id) {
  const blocs = (D.videos?.[id]?.plans || []).flatMap((p) => p.blocs), cites = blocs.flatMap((b) => (b.t === 'plusloin' ? b.items.map((x) => x.vers) : b.t === 'renvoi' ? [b.vers] : []));
  const l = [...new Set(cites)].filter((m) => m !== id && D.mods[m] && LECONS_BAT[m]); if (!l.length) return '';
  return `<section class="plus-loin"><h2>Pour aller plus loin</h2><div>${l.map((m) => { const fini = lights(m).every(Boolean); return `<a href="#/m/${m}"${fini ? ' class="fini"' : ''}><span><img data-bati="${m}" data-k="1.3" alt="" decoding="sync"></span><b>${e(D.mods[m].t)}</b>${fini ? '<small class="vh">tout allumé</small>' : ''}</a>`; }).join('')}</div></section>`;
}
function moduleView(id, anchor) {
  const m = D.mods[id]; if (!m) return notFound();
  S.last = id; save(); const p = D.parts.find((x) => x.id === m.p), qs = D.quiz[id], F = mots(id);
  const scene = D.scenes[id], etat = lights(id);
  let ouvre = null; /* posé plus bas, sur téléphone */
  const vers = (v) => (ouvre ? ouvre(v) : glisse(v === 'detail' ? $('.video', main).nextElementSibling : $(v === 'cartes' ? '.retourne' : '.coupure')));
  main.replaceChildren(h(`<div class="mod" data-p="${m.p}">
    <section class="tete mur-b"><div><p class="crumb">${e(p.title)}</p><h1>${e(m.t)}</h1><p class="lead">${e(m.s)}</p><div class="metas">${m.o.length ? chips(m.o) : '<span class="chip">Pas à l’examen</span>'}</div></div><div class="neons une"><button tabindex="-1" aria-hidden="true" data-sfx="flip">${enseigne(id)}</button></div></section>
    ${D.videos?.[id] ? '<section class="video" id="video"></section>' : ''}
    ${scene ? `<section class="animee"><p class="intro">${e(m.i)}</p><h2 class="sc-t">${e(scene.titre)}</h2><div id="film"></div></section>` : ''}
    <section class="retourne"${m.v ? ' hidden' : ''}><h2>Retourne les cartes</h2><div id="flips"></div></section>
    <section class="cours"${m.v ? ' hidden' : ''}><div class="row between"><div><h2>La suite de la leçon</h2><p class="avance" id="avance" aria-live="polite"></p></div><button class="btn sm" id="tout"></button></div><article class="page" id="body"></article></section>
    <h2 class="coupure">Vérifie que tu as compris</h2>
    <section class="jeu" id="${id}--qcm"><div class="facade" id="tour" role="group" aria-label="Les questions, une par fenêtre">${((t) => FACADE(false, etat, id, t) + FACADE(true, etat, id, t))(LECONS_BAT[id] && { ...BATIMENTS.taille(LECONS_BAT[id]), url: '' })}</div><div id="deck"></div></section>
    <div class="page" style="margin-top:0">${m.v ? '' : `<p class="row aux-cartes"><a class="btn" href="#/flashcards/${id}">${signe('pile', { c: 'violet' })}${pl(D.cards[id].length, 'flashcard')} sur ce module</a></p>`}
    ${plusLoin(id)}
    <details class="src"><summary>Sources vérifiées</summary><ul>${(m.src || []).map((x) => `<li><a href="${e(x.url)}" target="_blank" rel="noopener">${e(x.title)}</a></li>`).join('')}</ul></details>
    <p class="row au-menu">${AU_MENU}</p>${FOOT}</div></div>`));
  $('.neons button').onclick = (ev) => { const x = ev.currentTarget; x.classList.remove('gresille'); void x.offsetWidth; x.classList.add('gresille'); if (Math.random() < 0.4) dit(pick(GAGS)); };
  const body = $('#body'); body.replaceChildren(tpl('m-' + id));
  $('.s-fiche', body)?.remove(); /* la fiche de révision ne se lit que dans la partie Fiches */
  dress(id, F); glose(body, id);
  const secs = $$(':scope > section', body), key = (x) => $('h2', x).id.split('--')[1], seen = () => (S.seen[id] ??= {});
  /* Cartes à retourner */
  const min = secs.find((x) => key(x) === 'en-une-minute'); if (min) { $('#flips').replaceChildren(...$$('li', min).filter((li) => li.parentElement.parentElement === min).map((li, k) => { const c = document.createElement('button'), f = (F.minute || [])[k] || {}, b = $('strong', li)?.textContent; c.className = 'flip eteint'; c.style.setProperty('--i', k); c.setAttribute('aria-expanded', false); c.innerHTML = `<span class="f1">${signe(f.dessin || pick(['ampoule', 'loupe', 'puzzle', 'boussole', 'cle']))}<b>${e(f.devant || b || 'Et celle-ci ?').replace(/ ([?!:;])/g, '\u00a0$1')}</b></span><span class="f2">${li.innerHTML}</span>`; if (seen()['c' + k]) { c.classList.add('vu'); c.classList.remove('eteint'); } c.onclick = () => { const o = c.classList.toggle('on'); sfx('flip'); c.setAttribute('aria-expanded', o); if (o && !seen()['c' + k]) { seen()['c' + k] = 1; c.classList.add('vu'); c.classList.remove('eteint'); save(); if ($$('.flip.vu').length === $$('.flip').length) party(c); } }; return c; })); min.remove(); }
  /* Portes */
  const rooms = secs.filter((x) => x !== min && $('h2', x)), heads = []; let open = null;
  const face = (x) => { const k = key(x), P = (F.portes || {})[k] || {}, R = REST[k] || []; return { d: P.dessin || R[0] || 'livre', a: P.accroche || R[1] || '', t: ($('h2>span', x) || $('h2', x)).textContent }; };
  /* La leçon continue en parties numérotées, chacune repliée sous son titre : on les ouvre sur place, l'une après l'autre. */
  const paint = () => { heads.forEach((b, k) => { const x = rooms[k], v = seen()[key(x)]; b.classList.toggle('vu', !!v); b.classList.toggle('eteint', !v); b.setAttribute('aria-expanded', open === x || S.mode === 'txt'); const apres = S.mode !== 'txt' && open && rooms[k - 1] === open; b.classList.toggle('apres', !!apres); $('.ou', b).textContent = `${apres ? 'Ensuite · ' : ''}Partie ${k + 1} sur ${rooms.length}${v ? ', lue' : ''}`; }); const lues = rooms.filter((x) => seen()[key(x)]).length; $('#avance').textContent = `La même notion, en ${rooms.length} parties. ${lues ? `${lues} lue${lues > 1 ? 's' : ''} sur ${rooms.length}.` : 'Ouvre la première.'}`; $('#tout').textContent = S.mode === 'txt' ? 'Tout refermer' : 'Tout ouvrir'; };
  let montrePartie = null;
  const enter = (x, go, discret) => { tais(); if (x && go) ouvre?.('detail'); if (suivi) { if (!x) return; if (montrePartie) return montrePartie(x, go); if (go) glisse(x); return; } open = x; rooms.forEach((r) => { r.hidden = S.mode !== 'txt' && r !== x; }); if (x) { seen()[key(x)] = 1; save(); x.classList.remove('entre'); void x.offsetWidth; x.classList.add('entre'); if (go && !discret) sfx('door'); if (go) glisse(heads[rooms.indexOf(x)]); } paint(); };
  const suivi = rooms.some((x) => (F.portes || {})[key(x)]?.voir);
  if (suivi) parcours();
  else rooms.forEach((x, k) => { const c = face(x), b = document.createElement('button'); b.className = 'porte eteint'; b.style.setProperty('--i', k); b.innerHTML = `${signe(c.d)}<span><small class="ou"></small><b>${e(c.t)}</b>${c.a ? `<small>${e(c.a)}</small>` : ''}</span>`; b.onclick = () => (open === x && S.mode !== 'txt' ? enter(null) : enter(x, true)); heads.push(b); x.before(b); });
  if (!suivi) { const fin = h('<div class="row sortie"><button class="btn pri" data-q data-sfx="suite">Aux questions</button></div>'); $('[data-q]', fin).onclick = () => vers('questions'); rooms.at(-1)?.append(fin); }
  function parcours() {
    const fil = rooms;
    $('.cours>.row').hidden = true; $('.cours').classList.add('suivi');
    fil.forEach((x, k) => { const P = (F.portes || {})[key(x)] || {}; $('h2', x).before(h(`<p class="etape">${k + 1} sur ${fil.length}</p>`)); if (P.lien) $('h2', x).after(h(`<p class="lien">${e(P.lien)}</p>`)); });
    /* Les cartes reprennent la notion : elles viennent après le parcours, pas avant. */
    const r = $('.retourne'); $('h2', r).textContent = 'Récapitule : retourne les cartes'; $('.cours').after(r);
    const vu = new IntersectionObserver((es) => es.forEach((z) => { if (z.isIntersecting) { seen()[key(z.target.parentElement)] = 1; save(); vu.unobserve(z.target); } })); fil.forEach((x) => vu.observe($('.etape', x)));
    if (PC.matches || TEL.matches) colonnes(fil);
  }
  /* Sur PC et sur téléphone : pas de long défilement. Un menu numéroté, une partie à la fois. Sur PC, chacune tient en deux colonnes, le schéma à gauche, le texte à droite. */
  function colonnes(fil) {
    const histoire = $('.animee'), cours = $('.cours'), vues = [histoire, ...fil].filter(Boolean), boite = h('<div class="lecon"><nav class="menu" aria-label="Parties de la leçon"><div></div><p></p></nav></div>').firstElementChild, barre = $('.menu>div', boite);
    (histoire || cours).before(boite); boite.append(...[histoire, cours].filter(Boolean));
    const titre = (x) => (x === histoire ? D.scenes[id].titre : ($('h2>span', x) || $('h2', x)).textContent);
    if (PC.matches) for (const x of fil) {
      const v = $('.voir', x), vus = $$(':scope > .dg:not(.more), :scope > .lab', x); if (!v && !vus.length) continue;
      const g = h('<div class="cv"></div>').firstElementChild, d = h('<div class="ct"></div>').firstElementChild;
      d.append(...[...x.children].filter((c) => c !== v && !vus.includes(c)));
      if (v) { const t = h('<div class="voir-t"></div>').firstElementChild; t.append(...$$(':scope > .retenir, :scope > .note-v, :scope > .ecoute', v)); $('.lien', d) ? $('.lien', d).after(t) : d.prepend(t); g.append(v); }
      g.append(...vus); x.append(g, d); x.classList.add('duo');
    }
    const bs = vues.map((x, k) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x === histoire ? "L'histoire" : fil.indexOf(x) + 1; b.title = titre(x); b.setAttribute('aria-label', x === histoire ? titre(x) : `Partie ${b.textContent} : ${titre(x)}`); b.dataset.sfx = 'suite'; b.onclick = () => va(k, true); barre.append(b); return b; });
    const serre = (d, l) => { const pc = $('svg:not(.tel)', d); return !!pc && l - 32 < pc.viewBox.baseVal.width * 0.92; };
    const va = (k, haut) => { tais(); vues.forEach((x, j) => { x.hidden = j !== k; }); const x = vues[k]; cours.hidden = x === histoire; if (fil.includes(x)) { seen()[key(x)] = 1; save(); }
      /* Un schéma que sa colonne couperait, ou rétrécirait au point d'en rendre les mots trop petits, passe en pleine largeur, le texte dessous. */
      if (x.classList.contains('duo') && $$('.cv .dg-scroll', x).some((d) => d.scrollWidth > d.clientWidth + 8 || serre(d, d.clientWidth))) x.classList.add('large');
      /* Dans la colonne du texte, il prend son dessin étroit, celui du téléphone. */
      $$('.ct .dg,.page>.dg', x).forEach((f) => { if (!f.classList.contains('etroit') && $('svg.tel', f) && serre(f, f.parentNode.clientWidth)) { f.classList.add('etroit'); anime(f); } }); bs.forEach((b, j) => { b.toggleAttribute('aria-current', j === k); b.classList.toggle('vu', !!(fil.includes(vues[j]) && seen()[key(vues[j])])); }); $('.menu>p', boite).textContent = titre(x); if (haut && boite.getBoundingClientRect().top < 0) glisse(boite); };
    vues.forEach((x, k) => { if (x === histoire && !TEL.matches) return; const n = vues[k + 1], f = h(`<div class="pied">${k ? '<button class="btn" data-a="prec" data-sfx="suite">Précédent</button>' : ''}<button class="btn pri" data-a="suite" data-sfx="suite">${n ? `Suivant : ${e(titre(n))}` : 'Aux questions'}</button></div>`).firstElementChild; const pr = $('[data-a=prec]', f); if (pr) pr.onclick = () => va(k - 1, true); $('[data-a=suite]', f).onclick = () => (n ? va(k + 1, true) : vers('questions')); x.append(f); });
    montrePartie = (x, go) => { va(vues.indexOf(x)); if (go) glisse(boite); };
    va(0);
  }
  $('#tout').onclick = () => { S.mode = S.mode === 'txt' ? 'img' : 'txt'; save(); $$('.fold', body).forEach((f) => f.set(S.mode === 'txt')); enter(S.mode === 'txt' ? rooms[0] : null); };
  $$('.lab', main).forEach((l) => window.LABS[l.dataset.lab]?.(l));
  const byKey = (k) => rooms.find((x) => key(x) === k || x.querySelector(`[id="${CSS.escape(id + '--' + k)}"]`)); if (!suivi) enter(null);
  /* Le film de la leçon donne aussi son décor au « Détail » (detail.js). */
  const V = D.videos?.[id], enSalle = !!(V && m.c && FILM.a(id));
  const habit = enSalle ? globalThis.SCHEMAS?.[id] : null;
  const reel = scene ? SCENE.monte($('#film'), scene, { salle: enSalle ? FILM.salle(id, V, ...(TEL.matches ? [480, 720] : [960, 540])) : null, costume: habit?.scene }) : null;
  /* La vidéo coupe la musique et la voix de l'appareil ; une question la met en pause. */
  if (decorDe(id)) decor(id); else { devanture(id); if (V) ambiance(PIECE[id] || 'hall'); } const film = V ? VIDEO.monte($('#video'), V, { ...reglages(), reprise: S.vid?.[id] || 0, retient: (t) => { (S.vid ||= {})[id] = t; save(); },
    suites: [[() => (lights(id).every(Boolean) ? 'Voir le bâtiment allumé' : 'Allume le bâtiment'), () => vers('questions')], ...(m.v ? [] : [['Explications', () => vers('detail')], ['Flashcards', () => vers('cartes')]])] }) : null, coupe = () => film.pause();
  const laisse = (ev) => { if (/^(quiz-start|answer)/.test(ev.detail.name)) coupe(); };
  if (film) { document.addEventListener('cc:sfx', laisse); $$('.ecoute', main).forEach((b) => b.addEventListener('click', coupe)); }
  if (enSalle && !m.v) { DETAIL.monte(id, V, { mod: $('.mod', main), couleurs: m.c }); DETAIL.habille(habit, { id, cours: $('.cours', main), portes: F.portes }); }
  if (reel && PC.matches && suivi) { const t = h('<div class="sc-tete"></div>').firstElementChild; t.append($('.animee>.intro'), $('.animee>.sc-t')); $('#film').append(t); }
  const tour = $('#tour'), fe = (k) => $$(`[data-f="${k}"]`, tour);
  /* Le toit de la façade est bien plus bas que l'écran d'arrivée : il se peint une fois la page affichée, sauf si l'on arrive droit sur les questions. */
  if (anchor) peintToit(id, tour); else requestAnimationFrame(() => setTimeout(() => { if (tour.isConnected) peintToit(id, tour); }, 30));
  /* En bas de page : tant que le bâtiment n'est pas allumé, c'est lui qu'on met en avant, et le retour au menu reste à côté, en discret. */
  const pied = $('.row.au-menu', main), peintPied = () => { const fini = lights(id).every(Boolean); pied.innerHTML = fini ? AU_MENU : '<button class="btn pri" data-sfx="suite">Allumer le bâtiment</button><a class="btn" href="#/">Retour au menu</a>'; if (!fini) pied.firstElementChild.onclick = () => vers('questions'); };
  peintPied();
  const leave = deck($('#deck'), qs, { facade: tour, door: (q) => { const x = byKey((F.indices || {})[q.id] || '-'); if (x) enter(x, true); else vers('detail'); },
    vise: (k) => $$('.fe', tour).forEach((f) => f.classList.toggle('cible', +f.dataset.f === k)),
    essai: (k, ok, premier) => { const f = fe(k); if (ok && premier) { f.forEach((g) => { g.classList.remove('rate'); g.classList.add('on', 'va'); }); sfx('window'); } else if (!ok) f.forEach((g) => { g.classList.remove('on', 'va', 'rate'); void g.getBoundingClientRect(); g.classList.add('rate'); }); f.forEach((g) => g.setAttribute('aria-label', `Question ${k + 1}${g.classList.contains('on') ? ', réussie' : ''}`)); peintToit(id, tour); peintPied(); },
    onDone: () => { if (qs.every((q) => S.q[q.id]?.last)) setTimeout(party, 500); drawSide(); peintPied(); },
    end: { signe: enseigne(id), text: 'Ce bâtiment se voit dans toute la ville.', link: AU_MENU, allume: (f) => allumage(id, tour, f), rejoue: () => rallie(tour) } });
  if (TEL.matches && !m.v) ouvre = volets();
  peins(main); S.read[id] ??= Date.now(); reveal();
  cleanup = () => { leave(); reel?.arrete(); if (film) { film.arrete(); document.removeEventListener('cc:sfx', laisse); } DGIO?.disconnect(); DGIO = null; };
  goAnchor = (k) => { if (k === 'qcm') return ouvre ? ouvre('questions') : $('.coupure').scrollIntoView(); if (k === 'en-une-minute') return ouvre ? ouvre('cartes') : $('.retourne').scrollIntoView(); const x = byKey(k); if (x) { ouvre?.('detail'); enter(x); const t = document.getElementById(`${id}--${k}`); if (t?.closest('.more')) $('.fold', x)?.set(true); (t || x).scrollIntoView(); } };
  if (anchor) requestAnimationFrame(() => goAnchor(anchor));
}
/* Sur téléphone, la leçon tient en trois volets sous la vidéo, un seul à la fois : on arrive aux questions d'un toucher. */
function volets() {
  const mod = $('.mod', main), V = {
    questions: ['Questions', $$(':scope > .coupure, :scope > .jeu', mod)],
    detail: ['Détail', $$(':scope > .lecon, :scope > .animee, :scope > .cours', mod)],
    cartes: ['Cartes', $$(':scope > .retourne, .aux-cartes', mod)] };
  const repere = h('<div class="volets-haut"></div>').firstElementChild, barre = h(`<nav class="volets" aria-label="Volets de la leçon">${Object.entries(V).map(([k, [nom]]) => `<button type="button" data-v="${k}" data-sfx="suite">${nom}</button>`).join('')}</nav>`).firstElementChild;
  mod.classList.add('a-volets'); V.detail[1][0].before(repere, barre);
  const montre = (v) => { for (const [k, [, l]] of Object.entries(V)) l.forEach((x) => { x.hidden = k !== v; }); $$('button', barre).forEach((b) => b.toggleAttribute('aria-current', b.dataset.v === v)); };
  /* Le volet choisi vient sous la barre, qui reste en haut de l'écran. */
  const ouvre = (v) => { tais(); montre(v); glisse(repere); };
  $$('button', barre).forEach((b) => { b.onclick = () => ouvre(b.dataset.v); });
  montre('questions');
  return ouvre;
}
let goAnchor = null;
/* Les mots de l'examen appris ailleurs : soulignés en pointillé à leur première apparition dans chaque partie, leur définition s'ouvre sur place. */
let laBulle = null, motOuvert = null;
const fermeBulle = () => { laBulle?.remove(); motOuvert?.setAttribute('aria-expanded', 'false'); laBulle = motOuvert = null; };
async function glose(body, id) {
  if (!(await charger('glossaire')) || !body.isConnected) return;
  const dico = new Map(); for (const g of D.glo) if (g.m !== id) for (const k of g.term.split(/, | \(|\)/)) if (k.length > 2) dico.set(k.toLowerCase(), [k, g]);
  const re = new RegExp(`(?<![\\p{L}\\p{N}_./-])(${[...dico.keys()].sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(s?)(?![\\p{L}\\p{N}_/]|[-.]\\p{L})`, 'giu');
  const w = document.createTreeWalker(body, NodeFilter.SHOW_TEXT), textes = [], vus = [];
  while (w.nextNode()) if (!w.currentNode.parentElement.closest('h1,h2,h3,h4,a,button,code,pre,summary,svg,label,.dg,.lab,.q')) textes.push(w.currentNode);
  for (const n of textes) {
    /* Une fois par partie, et encore une fois dans son texte replié, qui se lit à part. */
    const ou = n.parentElement.closest('section'), pli = !!n.parentElement.closest('.more'), deja = ((vus[pli ? 1 : 0] ||= new Map()).get(ou) || vus[pli ? 1 : 0].set(ou, new Set()).get(ou));
    /* Un sigle doit être écrit comme au glossaire : « RAG » oui, « rag » non. Le mot entre parenthèses compte aussi : ZDR, TTFT. */
    const la = [...n.data.matchAll(re)].filter((m) => { const [k, g] = dico.get(m[1].toLowerCase()); if (deja.has(g) || (k === k.toUpperCase() && m[1] !== k)) return false; deja.add(g); return true; });
    for (const m of la.reverse()) {
      const fin = n.splitText(m.index), s = document.createElement('span'); fin.splitText(m[0].length);
      s.className = 'gl'; s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-expanded', 'false'); s.dataset.g = D.glo.indexOf(dico.get(m[1].toLowerCase())[1]); fin.replaceWith(s); s.append(fin);
    }
  }
}
function ouvreBulle(s) {
  const ici = motOuvert === s; fermeBulle(); if (ici) return;
  const g = D.glo[s.dataset.g]; motOuvert = s; s.setAttribute('aria-expanded', 'true');
  laBulle = h(`<div class="gl-bulle" role="status"><b>${e(g.term)}</b>${g.fr && g.fr.toLowerCase() !== g.term.toLowerCase() ? `<small>${e(g.fr)}</small>` : ''}<p>${g.def}</p>${D.mods[g.m] ? `<a href="#/m/${g.m}">Leçon : ${e(D.mods[g.m].t)}</a>` : ''}</div>`).firstElementChild; document.body.append(laBulle);
  /* Sous le mot, ou au-dessus quand le bas de l'écran manque de place (les onglets du téléphone). */
  const r = s.getClientRects()[0], large = document.documentElement.clientWidth, x = Math.max(12, Math.min(r.left, large - laBulle.offsetWidth - 12)), dessous = r.bottom + 8 + laBulle.offsetHeight < innerHeight - 70;
  laBulle.style.left = `${x + scrollX}px`; laBulle.style.top = `${(dessous ? r.bottom + 8 : Math.max(8, r.top - laBulle.offsetHeight - 8)) + scrollY}px`;
}
document.addEventListener('click', (ev) => { const s = ev.target.closest?.('.gl'); if (s) ouvreBulle(s); else if (!ev.target.closest?.('.gl-bulle')) fermeBulle(); });
addEventListener('keydown', (ev) => { if (ev.key === 'Escape') fermeBulle(); else if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList?.contains('gl')) { ev.preventDefault(); ouvreBulle(ev.target); } });
addEventListener('hashchange', fermeBulle); addEventListener('resize', fermeBulle);
/* Un téléphone le reste quand on le tourne : la page n'est pas redessinée, la vidéo continue. */
const TEL = matchMedia('(max-width:700px), (max-height:500px) and (pointer:coarse)');
/* Le plein écran de la vidéo change la largeur sans changer d'appareil : on ne redessine que si la mise en page change vraiment. */
const PC = matchMedia('(min-width:1100px)'); let large = PC.matches; PC.addEventListener('change', () => { if (document.fullscreenElement || PC.matches === large) return; large = PC.matches; if (location.hash.startsWith('#/m/')) render(); });
/* Apparition au défilement */
function reveal() { if (calm()) return; const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('la'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -6% 0px' }); $$('.flip,.porte,.jouet,a.bat', main).forEach((x) => { x.classList.add('rev'); io.observe(x); }); }
/* Flash : une question au hasard, n'importe où, n'importe quand */
const JD = $('#jeu'); let minuteur = 0;
const TARD = ['Temps écoulé. La question est partie sans toi.', "Trop tard. 504 : ta réponse n'est jamais arrivée.", "Timeout. Et pas de retry cette fois.", 'Le chrono a gagné. Tu réfléchissais encore ?'];
const arrete = () => { clearInterval(minuteur); minuteur = 0; };
/* Le temps d'une question Flash : la lire dans la langue affichée, puis y réfléchir (content/chrono.json). Serré exprès, jamais moins de 20 s ni plus de 60 ; « Chrono Chill » (menu) ajoute 20 s. */
function duree(q) {
  const en = S.lang === 'en' && q.en, texte = [en ? q.en.stem : q.stem, ...(en ? q.en.t : q.options.map((o) => o.t))].join(' ').replace(/<[^>]*>/g, ' ');
  const lire = (texte.match(/\S*[\p{L}\p{N}]\S*/gu)?.length || 0) / (en ? 4 : 4.5), cocher = q.options.filter((o) => o.ok).length > 1 ? 3 : 0;
  return Math.min(60, Math.max(20, Math.round(lire + (q.reflexion ?? 9) + cocher))) + (S.chill ? 20 : 0);
}
/* Les secondes se comptent à l'horloge : changer d'appli ne les fige pas. */
function chrono(box, secondes, expire) {
  const el = h(`<div class="chrono" role="timer" aria-label="${secondes} secondes pour répondre"><b>${secondes}</b><span aria-hidden="true"><i></i></span><em>Temps écoulé</em></div>`).firstElementChild, fin = Date.now() + secondes * 1000;
  const tic = () => { const r = Math.max(0, fin - Date.now()), s = Math.ceil(r / 1000); $('b', el).textContent = s; el.style.setProperty('--t', r / (secondes * 1000)); el.classList.toggle('bientot', s <= 10); el.classList.toggle('vite', s <= 5); if (!r) { arrete(); el.classList.add('perdu'); expire(); } };
  box.replaceChildren(el); arrete(); minuteur = setInterval(tic, 100);
}
async function surprise(what) {
  const all = ORDER.filter(inFilter).flatMap((m) => D.quiz[m]); let pool = what === 'miss' ? all.filter((q) => S.q[q.id]?.last === 0) : all.filter((q) => S.q[q.id]?.last !== 1); if (!pool.length) pool = all;
  const ord = shuffle(pool, Date.now() % 1e6).map((i) => pool[i]).slice(0, what === 'miss' ? 40 : 200); let n = 0; const box = $('#jeu-b'), temps = $('#jeu-c');
  const show = async () => {
    const vise = ord[n % ord.length]; if (!await charger(paquet(vise.src)) || (n && !JD.open)) return false;
    const q = D.quiz[vise.src].find((x) => x.id === vise.id), mo = D.mods[q.src]; n++; const el = question(q, { seed: Date.now() % 997, label: mo.t, onTry: () => { arrete(); $('.chrono', temps)?.classList.add('fige'); }, boutons: (ok) => { const r = h(`<div class="row next entre">${ok ? `<a class="btn" href="#/m/${q.src}">${enseigne(q.src)}Entrer dans le bâtiment</a><button class="btn pri">Encore une</button>` : `<button class="btn pri">Question suivante</button>${revoirLecon(q)}`}</div>`).firstElementChild; $('button', r).onclick = show; return r; } }); el.classList.add('entre'); box.dataset.p = mo.p; box.replaceChildren(el); if (what === 'tout') chrono(temps, duree(q), () => el.expire(pick(TARD))); else temps.replaceChildren(); JD.scrollTop = 0; if (n > 1) sfx('question', { index: n }); return true; };
  if (!await show()) return; sfx('quiz-start', { mode: 'module', total: ord.length }); if (!JD.open) JD.showModal();
}
$('#jeu-x').onclick = () => JD.close(); JD.addEventListener('click', (ev) => { if (ev.target === JD || ev.target.closest('a')) JD.close(); }); JD.addEventListener('close', () => { arrete(); sfx('quiz-leave'); accueil?.(); });
document.addEventListener('click', (ev) => { const b = ev.target.closest('[data-jeu]'); if (b) surprise(b.dataset.jeu); });

/* Écouter la version courte avec la voix française de l'appareil : rien à télécharger. Le bouton reste caché sans voix française. */
let LIT = null;
const tais = () => { if (!LIT) return; LIT.textContent = 'Écouter'; LIT = null; speechSynthesis.cancel(); };
function ecoute(b, phrases) {
  if (!window.speechSynthesis) return;
  const voix = () => { const v = speechSynthesis.getVoices().filter((x) => /^fr/i.test(x.lang)); return v.find((x) => x.lang.replace('_', '-') === 'fr-FR' && x.localService) || v.find((x) => x.localService) || v[0]; };
  const montre = () => { b.hidden = !voix(); }; montre(); speechSynthesis.addEventListener('voiceschanged', montre);
  b.onclick = () => { if (LIT === b) return tais(); tais(); LIT = b; b.textContent = 'Arrêter';
    phrases.forEach((t, k) => { const u = new SpeechSynthesisUtterance(t.replace(/_/g, ' ').replace(/[«»]/g, '')); u.voice = voix(); u.lang = 'fr-FR'; u.rate = 1.05; if (k === phrases.length - 1) u.onend = () => { if (LIT === b) tais(); }; speechSynthesis.speak(u); }); };
}
document.addEventListener('cc:sfx', (ev) => { if (ev.detail.name.startsWith('quiz')) tais(); });
addEventListener('hashchange', tais);

/* Une notion à toucher : des cas en boutons ; des enseignes et des jauges répondent, avec une phrase. Décrit dans content/textes (« voir »). */
function voir(V) {
  const el = h(`<div class="voir"><p class="vq">${e(V.q)}</p><div class="cas">${V.cas.map((c, k) => `<button aria-pressed="false" data-k="${k}" data-sfx="suite">${e(c.b)}</button>`).join('')}</div>${V.signes ? `<div class="voyants">${V.signes.map(([nom, g]) => `<span class="v">${signe(g, { off: 1 })}<b>${e(nom)}</b><small></small></span>`).join('')}</div>` : ''}${V.jauges ? `<div class="jauges">${V.jauges.map((n) => `<div><span>${e(n)}</span><i><u></u></i><b></b></div>`).join('')}</div>` : ''}<p class="dit-v" aria-live="polite"></p>${V.retenir ? `<ul class="retenir">${V.retenir.map((x) => `<li>${e(x)}</li>`).join('')}</ul>` : ''}${V.note ? `<p class="note-v">${e(V.note)}</p>` : ''}<button class="btn sm ecoute" hidden>Écouter</button></div>`).firstElementChild;
  ecoute($('.ecoute', el), [V.q, ...V.cas.map((c) => `${c.b}. ${c.s}`), ...(V.retenir || [])]);
  const voyants = $$('.v', el), jauges = $$('.jauges>div', el);
  $$('.cas button', el).forEach((b) => { b.onclick = () => { const c = V.cas[+b.dataset.k]; $$('.cas button', el).forEach((x) => x.setAttribute('aria-pressed', x === b));
    voyants.forEach((v, k) => { const non = (c.non || []).includes(k), oui = (c.oui || []).includes(k); $('svg', v).outerHTML = signe(V.signes[k][1], non ? { c: 'rouge' } : { off: oui ? 0 : 1 }); v.classList.toggle('on', oui); v.classList.toggle('non', non); $('small', v).textContent = non ? 'éliminé' : oui ? 'ici' : ''; });
    jauges.forEach((j, k) => { const [n, t] = c.v[k]; $('u', j).style.width = n + '%'; $('b', j).textContent = t; });
    $('.dit-v', el).textContent = c.s; }; });
  $('.cas button', el).onclick();
  return el;
}

/* Habille le cours : enseignes, cartes, détail replié, schémas en mouvement. */
let DGIO = null;
function dress(id, F) {
  const body = $('#body');
  $$('h2[id]', body).forEach((x) => { const v = (F.portes || {})[x.id.split('--')[1]]?.dessin || REST[x.id.split('--')[1]]?.[0]; if (v && signe(v)) { const s = document.createElement('span'); s.append(...x.childNodes); x.append(h(signe(v)), s); x.classList.add('hv'); } });
  for (const sec of $$('section', body)) { if (/s-(minute|traps)/.test(sec.className)) continue; const hid = []; let lead = 0, open = false; const t = $('h2', sec), V = t && (F.portes || {})[t.id.split('--')[1]]?.voir; if (V) { t.after(voir(V)); const garde = V.schema && $('.dg', sec); hid.push(...[...sec.children].slice(2).filter((x) => x !== garde && !x.matches('.lab'))); }
    for (const x of V ? [] : [...sec.children]) { if (/^H[234]$/.test(x.tagName)) { lead = 0; open = false; continue; } const pic = x.matches('.dg,.lab,.box.key,.box.trap,.box.case,.box.example'); if (pic) { open = false; continue; }
      if (!lead || open) { lead++; open = x.tagName === 'P' && /[:\u00a0 ]:$|:$/.test(x.textContent.trim()); continue; } hid.push(x); }
    const words = hid.reduce((n, x) => n + x.textContent.split(/\s+/).length, 0), lire = hid.filter((x) => !x.matches('.dg')).reduce((n, x) => n + (x.textContent.match(/\S+/g)?.length || 0), 0);
    /* Rien ou presque à lire : pas de bouton, ce qui existe reste affiché. */
    if (V ? lire < 40 : words < 45) continue; hid.forEach((x) => x.classList.add('more'));
    const b = document.createElement('button'); b.className = 'fold'; const set = (o) => { hid.forEach((x) => { x.hidden = !o; }); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Replier le détail' : `${V ? 'En plus : texte complet' : 'Lire le détail'} (${Math.max(1, Math.round(words / 180))} min)`; }; b.onclick = () => { set(b.getAttribute('aria-expanded') !== 'true'); }; b.set = set;
    /* Le bouton précède le texte qu'il ouvre : posé après, le texte se dépliait au-dessus, hors de l'écran du téléphone. */
    hid[0].before(b); set(S.mode === 'txt'); }
  $$('.dg', main).forEach(move);
}
/* Un tableau, un code ou un schéma ne prend le focus que s'il défile vraiment. La taille change aussi à l'ouverture d'une porte ou d'un détail. */
const DEFILE = '.tw,pre.code,.dg-scroll,.log', taille = new ResizeObserver((es) => es.forEach(({ target: x }) => {
  const long = x.clientWidth > 0 && (x.scrollWidth > x.clientWidth + 1 || (x.matches('.log') && x.scrollHeight > x.clientHeight + 1)); if (long === x.hasAttribute('tabindex')) return;
  if (long) { x.tabIndex = 0; if (!x.matches('[role],.log')) { x.setAttribute('role', 'group'); x.setAttribute('aria-label', x.matches('pre') ? 'Code à faire défiler' : 'Tableau à faire défiler'); } } else x.removeAttribute('tabindex');
}));
new MutationObserver((l) => l.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType !== 1 || n.ownerSVGElement) return; if (n.matches(DEFILE)) taille.observe(n); $$(DEFILE, n).forEach((x) => taille.observe(x)); }))).observe(main, { childList: true, subtree: true });
const NS = 'http://www.w3.org/2000/svg';
/* Un schéma large a deux dessins, « pc » et « tel » : seul celui qui s'affiche est animé. */
const ETROIT = matchMedia('(max-width:640px)'), vu = (fig) => ((ETROIT.matches || fig.classList.contains('etroit')) && $('svg.tel', fig)) || $('svg', fig), anime = (fig) => { const s = vu(fig); if (s && !s.dataset.neon) { s.dataset.neon = 1; neonise(fig, s); } return s; };
ETROIT.addEventListener('change', () => $$('.dg', main).forEach((f) => { $$('svg', f).forEach((s) => s.pauseAnimations?.()); const s = anime(f); if (f.classList.contains('go')) s?.unpauseAnimations?.(); }));
function move(fig) {
  const svg = anime(fig);
  if (calm()) return; DGIO ??= new IntersectionObserver((es) => es.forEach((x) => { const s = vu(x.target); if (x.isIntersecting) { x.target.classList.add('go'); s?.unpauseAnimations?.(); } else s?.pauseAnimations?.(); }), { threshold: 0.2 });
  if (!svg) { fig.classList.add('pre'); $$('.mx-c', fig).forEach((c, i) => c.style.setProperty('--i', i)); }
  svg?.pauseAnimations?.(); DGIO.observe(fig);
}
/* Un halo derrière chaque boîte, un tube sous chaque flèche, et une lumière de la couleur de celui qui parle. */
function neonise(fig, svg) {
  const seq = fig.classList.contains('dg-seq'), E = $$('path.e', svg), n = (r, k) => +r.getAttribute(k), role = (r) => [...r.classList].find((c) => c.startsWith('r-')) || 'r-plain';
  const R = $$('rect.n', svg).map((r, i) => { const c = r.cloneNode(); c.setAttribute('class', 'ha ' + role(r)); c.style.setProperty('--i', i % 5); r.before(c); return { x: n(r, 'x'), y: n(r, 'y'), w: n(r, 'width'), h: n(r, 'height'), r: role(r) }; });
  E.forEach((p) => { const c = p.cloneNode(); c.setAttribute('class', 'tu'); E[0].before(c); }); if (calm() || !E.length) return;
  const dou = (d) => { const [x, y] = d.match(/-?[\d.]+/g).map(Number); return (seq ? [...R].sort((a, b) => Math.abs(a.x + a.w / 2 - x) - Math.abs(b.x + b.w / 2 - x))[0] : R.find((b) => x >= b.x - 4 && x <= b.x + b.w + 4 && y >= b.y - 4 && y <= b.y + b.h + 4))?.r || 'r-human'; };
  const len = E.map((p) => p.getTotalLength()), sum = len.reduce((a, b) => a + b + 90, 0), f = (x) => Math.min(1, Math.max(0, x)).toFixed(4);
  E.forEach((p, i) => { const g = document.createElementNS(NS, 'g'), d = p.getAttribute('d'); g.setAttribute('class', 'mv ' + dou(d)); g.style.color = 'var(--rs)'; g.setAttribute('opacity', 0); let t0 = 0; for (let k = 0; k < i; k++) t0 += len[k] + 90;
    /* seq : un message à la fois, dans l'ordre. flow : chaque flèche a son flux. */
    const dur = (seq ? sum / 130 : Math.max(1.6, len[i] / 70 + 1.1)).toFixed(2), a = seq ? t0 / sum : 0, b = seq ? (t0 + len[i]) / sum : 0.8, deb = seq ? 0 : ((i * 0.37) % 1.6).toFixed(2);
    const kt = a > 0 ? `0;${f(a)};${f(b)};1` : `0;${f(b)};1`, kp = a > 0 ? '0;0;1;1' : '0;1;1', op = a > 0 ? `0;${f(a)};${f(Math.min(b, 0.9999))};1` : `0;${f(b)};1`;
    g.innerHTML = `<circle class="m1" r="13"/><circle class="m2" r="7.500"/><circle class="m3" r="3.400"/><animateMotion dur="${dur}s" begin="${deb}s" repeatCount="indefinite" path="${d}" keyTimes="${kt}" keyPoints="${kp}" calcMode="linear"/><animate attributeName="opacity" dur="${dur}s" begin="${deb}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${op}" values="${a > 0 ? '0;1;0;0' : '1;0;0'}"/>`; svg.append(g); });
}

/* Une certification à la fois : celle de l'adresse, sinon celle choisie dans le menu. */
function programme() {
  const cur = D.bp[route()[1]] ? route()[1] : S.filter === 'D' ? 'D' : 'A';
  page(`<h1>Le programme officiel, objectif par objectif</h1><p class="lead">Les 64 objectifs des deux guides d'examen, reformulés en français, avec les modules qui les enseignent et ta maîtrise actuelle.</p>
    <p>Les numéros comme A3.5 ou D2.1 sont les nôtres : les guides listent les objectifs sans les numéroter.</p>
    <nav class="seg onglets" aria-label="Certification">${['A', 'D'].map((k) => `<a href="#/programme/${k}"${k === cur ? ' aria-current="page"' : ''}>${D.bp[k].code}, ${D.bp[k].fr}</a>`).join('')}</nav>
    ${[cur].map((k) => { const x = D.bp[k]; return `<h2>${x.code}, ${x.name}</h2><p>Guide ${e(x.version)}. <a href="${x.guide}" target="_blank" rel="noopener">Ouvrir le PDF officiel</a></p>${map(k)}${x.domains.map((d) => `<h3>${d.id}. ${e(d.name)} (${d.weight}\u00a0%)</h3><div class="bar ${k}"><i style="width:${domM(d) * 100}%"></i></div><div class="tw"><table><thead><tr><th>Objectif</th><th>Ce qu'il faut savoir faire</th><th>Modules</th><th>Maîtrise</th></tr></thead><tbody>${d.obj.map((o) => { const m = mastery(o[0]); return `<tr><td><span class="chip ${k}">${o[0]}</span><br>${e(o[1])}</td><td>${e(o[2])}</td><td>${ORDER.filter((i) => D.mods[i].o.includes(o[0])).map((i) => `<a href="#/m/${i}">${e(D.mods[i].t)}</a>`).join('<br>')}</td><td>${m.n ? pct(m.v) : 'à tester'}</td></tr>`; }).join('')}</tbody></table></div>`).join('')}`; }).join('')}${FOOT}`, true);
}

/* Examens blancs */
const DUR = 120 * 60;
function exams() {
  const c = S.cur, cx = c && D.exams.find((x) => x.id === c.id);
  const p = page(`<h1>Examens blancs</h1><p class="lead">70 questions en 120 minutes, avec la répartition officielle des domaines. Énoncés en anglais, comme le jour J, corrections en français.</p>
    ${cx ? `<div class="verdict"><b>${e(cx.title)} en cours.</b> ${Object.keys(c.a).length} réponses sur ${cx.questions.length}, ${Math.max(0, Math.ceil((DUR - c.used) / 60))} minutes restantes.<p class="row" style="margin:.7rem 0 0"><a class="btn pri" href="#/passer">Reprendre</a></p></div>` : ''}
    ${['A', 'D'].map((k) => `<h2>${D.bp[k].name}</h2><div class="jouets lib exams">${D.exams.filter((x) => x.exam === k).map((x) => { const h1 = S.exams.filter((r) => r.id === x.id); const b = Math.max(0, ...h1.map((r) => r.g / r.n)); return `<button class="jouet ${x.exam}" data-x="${x.id}">${signe(b >= 0.8 ? 'trophee' : x.exam === 'A' ? 'pont' : 'terminal', { c: x.exam === 'A' ? 'violet' : 'orange' })}<span class="marques"><span class="chip ${x.exam}">${D.bp[x.exam].code}</span>${x.niveau ? `<span class="chip niveau">${e(x.niveau)}</span>` : ''}</span><h3>${e(x.title)}</h3><p>${h1.length ? `Meilleur résultat : ${pct(b)} en ${pl(h1.length, 'passage')}` : 'Pas encore passé'}</p></button>`; }).join('')}</div>`).join('')}
    <div class="pn seul"><a href="#/examen">${signe('tampon', { c: 'rose' })}<span>L'examen en clair<small>Format, seuil, prix et comment gérer tes deux heures</small></span></a></div>
    <h2>Lire ton résultat</h2><p>Le seuil officiel est de 720 sur une échelle de 100 à 1 000. Cette échelle est calibrée par Anthropic et Pearson, donc 720 <b>ne veut pas dire</b> 72\u00a0% de bonnes réponses. Garde une marge : vise au moins 80\u00a0% ici, et aucun domaine sous 65\u00a0%.</p>
    <p>À l'examen réel, 10 questions sur 70 ne comptent pas et rien ne les signale. Ici, les 70 comptent.</p>
    ${S.exams.length ? `<h2>Tes passages</h2><div class="tw"><table><thead><tr><th>Examen</th><th>Date</th><th>Résultat</th><th></th></tr></thead><tbody>${S.exams.map((r, i) => `<tr><td>${e(D.exams.find((x) => x.id === r.id)?.title || r.id)}</td><td>${new Date(r.t).toLocaleDateString('fr-FR')}</td><td>${r.g}/${r.n} (${pct(r.g / r.n)})</td><td><a href="#/resultat/${i}">Voir la correction</a></td></tr>`).reverse().join('')}</tbody></table></div>` : ''}${FOOT}`, true);
  p.addEventListener('click', (ev) => { const b = ev.target.closest('[data-x]'); if (!b) return; if (c && !b.dataset.sure) { b.dataset.sure = 1; $('p', b).textContent = "Un examen est en cours. Clique encore pour l'abandonner et commencer celui-ci."; return; }
    S.cur = { id: b.dataset.x, a: {}, f: {}, i: 0, used: 0, seed: Date.now() % 1e6 }; save(); location.hash = '#/passer'; });
}
function sit() {
  const c = S.cur, x = c && D.exams.find((y) => y.id === c.id); if (!x) { location.hash = '#/examens-blancs'; return; }
  const p = page(`<div class="ex-bar row"><b>${e(x.title)}</b><span style="flex:1"></span><span class="clock" role="timer" aria-label="Temps restant"></span><button class="btn sm" data-a="pause">Pause</button></div><div class="sit"><div><div id="zone"></div><div class="row sit-n"><button class="btn" data-a="prev" data-sfx="tourne">Précédente</button><button class="btn" data-a="flag"></button><button class="btn pri" data-a="next" data-sfx="tourne">Suivante</button></div></div><aside class="sit-g" aria-label="Grille des questions"><h2>Toutes les questions</h2><div class="qn mur-b"></div><p class="crumb">Fenêtre allumée : répondue.<br>Point rose : marquée à revoir.</p><p class="row"><button class="btn" data-a="end">Terminer l'examen</button><span role="status" id="em"></span></p></aside></div>`, true);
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
/* Le début d'un énoncé, en texte courant : la ligne repliée d'une correction. */
const extrait = (s) => s.replace(/<\/?(p|ul|ol|li|pre|br)\b[^>]*>/g, ' ').replace(/<[^>]+>/g, '');
function result(i) {
  const r = S.exams[i], x = r && D.exams.find((y) => y.id === r.id); if (!x) return notFound();
  const v = r.g / r.n, rows = D.bp[x.exam].domains.map((d) => { const qs = x.questions.filter((q) => DOM[OBJ[q.obj[0]].d].id === d.id), g = qs.filter((q) => isRight(q, r.a[q.id] || [])).length; return { d, g, n: qs.length, v: g / qs.length }; });
  /* Les domaines à reprendre d'abord : ceux où l'examen réel ferait perdre le plus de points, poids du domaine × part ratée. */
  const perdu = (y) => y.d.weight * (1 - y.v), weak = rows.filter((y) => y.v < 0.8).sort((a, b) => perdu(b) - perdu(a)).slice(0, 3);
  const p = page(`<p class="crumb">${e(x.title)}, ${new Date(r.t).toLocaleDateString('fr-FR')}, en ${Math.round(r.used / 60)} minutes</p><h1>${r.g} sur ${r.n}, soit ${pct(v)}</h1>
    <p class="lead">${v < 0.5 ? "On va rallumer ça ensemble. " : ''}${v >= 0.8 && rows.every((y) => y.v >= 0.65) ? 'Tu as la marge visée. Confirme-la sur un deuxième examen blanc.' : v >= 0.7 ? "Tu es proche, mais sans marge. Travaille les domaines ci-dessous avant de réserver." : 'Pas encore prêt. Reprends les modules des domaines les plus faibles.'}</p>
    <div class="tw"><table class="score-t"><thead><tr><th>Domaine</th><th>Résultat</th><th style="width:38%"></th></tr></thead><tbody>${rows.map((y) => `<tr><td>${e(y.d.fr)} (${y.d.weight}\u00a0%)</td><td>${y.g}/${y.n}</td><td><div class="bar ${x.exam}" style="margin-top:.45rem"><i style="width:${y.v * 100}%"></i></div></td></tr>`).join('')}</tbody></table></div>
    ${weak.length ? `<h2>À travailler en premier</h2>${weak.map((y) => { const os = [...new Set(x.questions.filter((q) => OBJ[q.obj[0]].d === y.d.id && !isRight(q, r.a[q.id] || [])).map((q) => q.obj[0]))]; return `<p><b>${e(y.d.fr)}</b> : ${[...new Set(os.map((o) => ORDER.find((m) => D.mods[m].o[0] === o) || ORDER.find((m) => D.mods[m].o.includes(o))))].map((m) => `<a href="#/m/${m}">${e(D.mods[m].t)}</a>`).join(', ')}</p>`; }).join('')}` : ''}
    <h2>Correction</h2><div class="row" style="margin-bottom:1rem"><button class="btn sm" data-v="bad" aria-pressed="true">Seulement mes erreurs (${r.n - r.g})</button><button class="btn sm" data-v="all" aria-pressed="false">Les ${r.n} questions</button></div><div id="cor"></div>${FOOT}`);
  /* La correction arrive repliée, une ligne par question : dépliée d'un bloc, elle faisait des dizaines d'écrans. La question ne se construit qu'à l'ouverture. */
  const show = (all) => {
    const liste = x.questions.map((q, n) => [q, n]).filter(([q]) => all || !isRight(q, r.a[q.id] || []));
    $('#cor', p).replaceChildren(...liste.map(([q, n], k) => {
      const a = r.a[q.id] || [], [c, etat] = isRight(q, a) ? ['ok', 'Juste'] : a.length ? ['ko', 'Faux'] : ['vide', 'Sans réponse'];
      const d = h(`<details class="cq ${c}"><summary><span class="dot${c === 'ok' ? ' full' : ''}" aria-hidden="true"></span><span><b>Question ${n + 1}</b><i>${etat}</i><span class="cq-t" lang="en">${extrait(q.stem)}</span></span></summary></details>`).firstElementChild;
      d.ontoggle = () => {
        if (!d.open || d.children.length > 1) return;
        const suite = k + 1 < liste.length ? `<button class="btn pri" data-c="suite">${all ? 'Question' : 'Erreur'} suivante</button>` : '';
        d.append(question(q, { mode: 'review', pick: a, seed: r.seed }), h(`<div class="row cq-bas"><button class="btn" data-c="plie">Replier</button>${suite}</div>`));
      };
      return d;
    }));
  };
  if (v >= 0.8) party();
  p.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]'); if (b) { $$('[data-v]', p).forEach((z) => z.setAttribute('aria-pressed', z === b)); show(b.dataset.v === 'all'); }
    const c = ev.target.closest('[data-c]'); if (!c) return;
    const d = c.closest('.cq'), vers = c.dataset.c === 'suite' ? d.nextElementSibling : d;
    d.open = false; if (vers === d) suivre(d); else { vers.open = true; glisse(vers); } $('summary', vers).focus({ preventScroll: true });
  }); show(false);
}

/* Des questions à la suite, une à la fois, puis le bilan. Rend de quoi prévenir le son si l'on part avant la fin. */
function enchaine(box, pool, bilan, apres, lang) {
  let i = 0, g = 0; const res = []; sfx('quiz-start', { mode: 'module', total: pool.length });
  const step = () => {
    if (i) sfx(i < pool.length ? 'question' : 'quiz-end', { index: i + 1, score: g / pool.length });
    if (i >= pool.length) { box.innerHTML = `<div class="verdict">${bilan(g)}</div>`; apres?.(g); suivre(box); return; }
    const q = pool[i]; box.innerHTML = `<div class="fc-suite" aria-hidden="true">${pool.map((_, k) => `<i class="${res[k] === true ? 'on' : res[k] === false ? 'ko' : k === i ? 'ici' : ''}"></i>`).join('')}</div>`;
    box.append(question(q, { lang, label: `${i + 1} sur ${pool.length}`, seed: Date.now() % 997, onDone: (ok) => { if (ok) g++; res[i] = ok; $$('.fc-suite i', box)[i].className = ok ? 'on' : 'ko'; },
      boutons: (ok, finie) => { const r = h(`<div class="row next entre"><button class="btn pri">${i + 1 === pool.length ? 'Voir le bilan' : 'Question suivante'}</button>${D.mods[q.src] ? revoirLecon(q) : ''}</div>`).firstElementChild;
        /* Passée sans avoir vu la réponse : elle compte comme ratée. */
        $('button', r).onclick = () => { if (!finie) res[i] = false; i++; step(); suivre(box); }; return r; } })); $('.q', box).classList.add('entre');
  };
  step();
  /* À appeler en quittant la page ; « ou » et « reprend » servent à retrouver la série où on l'a laissée. */
  const part = () => { if (i < pool.length) sfx('quiz-leave'); };
  part.ou = () => (i < pool.length ? `${i + 1} sur ${pool.length}` : '');
  part.reprend = () => sfx('quiz-start', { mode: 'module', total: pool.length });
  return part;
}

/* ---------- Séance : ce qui risque de s'oublier revient avant le neuf ; dessous, les séries à la carte ---------- */
/* Les réponses d'avant les échéances : justes, on les revoit trois jours après. */
const echeance = (s) => s.due ?? (s.t || 0) + (s.last ? 3 * JOUR : 0);
function tirage(n = 12) {
  const ms = ORDER.filter(inFilter), all = ms.flatMap((m) => D.quiz[m]), t = Date.now(), ech = (q) => echeance(S.q[q.id]);
  const ratees = all.filter((q) => S.q[q.id]?.last === 0).sort((a, b) => ech(a) - ech(b));
  const dues = all.filter((q) => S.q[q.id]?.last === 1 && ech(q) <= t).sort((a, b) => ech(a) - ech(b));
  /* Le neuf vient des leçons commencées ; sans elles, de la prochaine. */
  const commencees = ms.filter((m) => D.quiz[m].some((q) => S.q[q.id]) || S.read[m]), neuves = (commencees.some((m) => D.quiz[m].some((q) => !S.q[q.id])) ? commencees : [next()]).flatMap((m) => D.quiz[m]).filter((q) => !S.q[q.id]);
  const r = ratees.slice(0, Math.ceil(n / 2)), d = dues.slice(0, n - r.length - Math.min(3, neuves.length)), nv = neuves.slice(0, n - r.length - d.length);
  const pool = [...r, ...d, ...nv];
  /* Rien ne presse : on complète avec les plus anciennes. */
  if (pool.length < n) { const pris = new Set(pool); pool.push(...all.filter((q) => S.q[q.id] && !pris.has(q)).sort((a, b) => ech(a) - ech(b)).slice(0, n - pool.length)); }
  return { pool, r: r.length, d: d.length, nv: nv.length, attente: ratees.length + dues.length };
}
const SERIES = [['weak', 'loupe', 'jaune', 'Mes points faibles', 'Là où ça pique'], ['miss', 'cible', 'rouge', 'Mes erreurs', 'La revanche'], ['A', 'pont', 'violet', 'Tout Architecte', 'Quoi construire'], ['D', 'terminal', 'orange', 'Tout Développeur', 'Comment le faire tourner']];
/* Les questions d'une série à la carte : d'abord celles qu'on n'a pas encore réussies. */
function serie(v, n) {
  const all = ORDER.flatMap((m) => D.quiz[m]); let pool;
  if (v === 'miss') pool = all.filter((q) => S.q[q.id]?.last === 0);
  else if (v === 'weak') { const w = Object.keys(OBJ).filter((o) => S.filter === 'all' || o[0] === S.filter).sort((a, b) => mastery(a).v - mastery(b).v).slice(0, 12); pool = all.filter((q) => q.obj.some((o) => w.includes(o)) && S.q[q.id]?.last !== 1); }
  else pool = all.filter((q) => q.obj.some((o) => o.startsWith(v.length === 1 ? v : v + '.')));
  return pool.map((q) => [Math.random() + (S.q[q.id]?.last === 1 ? 1 : 0), q]).sort((a, b) => a[0] - b[0]).map((z) => z[1]).slice(0, n);
}
/* La série mise de côté le temps d'aller « Revoir la leçon ». Partir autrement l'abandonne. */
let aReprendre = null;
const rappelSeance = (surUneLecon) => { const avant = $('#reprise'); if (avant) avant.remove(); if (surUneLecon && aReprendre) document.body.append(h(`<a id="reprise" class="btn pri sm" href="#/seance">Reprendre ma séance · ${aReprendre.ou}</a>`).firstElementChild); };
function seance() {
  if (aReprendre) { const { noeuds, remet } = aReprendre; aReprendre = null; main.replaceChildren(...noeuds); return remet(); }
  const p = page(`<h1>Séance</h1><p class="lead">Ce qui risque de s'oublier revient d'abord, puis un peu de neuf. Ou choisis ta série.</p><div id="se"></div>`, true), z = $('#se', p);
  if (!S.hotel) { z.innerHTML = `<div class="verdict"><b>Celui-là en premier.</b> La séance s'ouvre quand le Raclette Palace est allumé. <a class="btn pri" href="#/${PALACE}">Y aller</a></div>`; return; }
  const tableau = () => {
    const P = tirage(), objs = Object.keys(OBJ).filter((o) => (S.filter === 'all' || o[0] === S.filter) && QOBJ[o]?.length).map((o) => ({ o, m: mastery(o) })).sort((a, b) => a.m.v - b.m.v || b.m.n - a.m.n).slice(0, 5);
    const detail = [P.r && pl(P.r, 'erreur'), P.d && pl(P.d, 'à revoir', 'à revoir'), P.nv && pl(P.nv, 'nouvelle')].filter(Boolean).join(', ');
    z.innerHTML = `<div class="se-lance"><p><b>${P.pool.length}</b> questions prêtes</p><p class="crumb">${detail || 'De quoi entretenir la mémoire.'}</p><p class="seg-t" id="se-lang">Langue des questions, pour « Séance » seulement</p>${choixLangue('data-se-lang', langueSeance(), 'se-lang')}<button class="btn pri" data-go>Lancer la séance</button></div>
      <div class="se-choix"><label>Ou un domaine précis<br><select id="t-d">${Object.values(DOM).map((d) => `<option value="${d.id}">${d.id}. ${e(d.fr)}</option>`).join('')}</select></label><label>Nombre<br><select id="t-n"><option>10</option><option>20</option><option>40</option></select></label><button class="btn pri" data-dom>Lancer la série</button></div>
      <div class="jouets lib">${SERIES.map(([v, d, c, t, x]) => `<button class="jouet" data-s="${v}">${signe(d, { c })}<b>${t}</b><span>${x}</span></button>`).join('')}</div><div id="vide" role="status"></div>
      <h2>Tes cinq points les plus faibles</h2><ol class="se-faibles">${objs.map(({ o, m }) => { const l = ORDER.find((i) => D.mods[i].o[0] === o) || ORDER.find((i) => D.mods[i].o.includes(o)); return `<li><span class="chip ${o[0]}">${o}</span><div><b>${e(OBJ[o].fr)}</b><span class="bar ${o[0]}"><i style="width:${Math.round(m.v * 100)}%"></i></span><small>${m.n ? `Maîtrise : ${pct(m.v)}` : 'Pas encore testé'}</small></div><p>${l ? `<a class="btn sm" href="#/m/${l}">La leçon</a>` : ''}<button class="btn sm" data-o="${o}">Questions</button></p></li>`; }).join('')}</ol>`;
    const nombre = () => +$('#t-n', z).value;
    $$('[data-se-lang]', z).forEach((b) => { b.onclick = () => { S.langSe = b.dataset.seLang; save(); $$('[data-se-lang]', z).forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
    $('[data-go]', z).onclick = () => lance(P.pool);
    $('[data-dom]', z).onclick = () => lance(serie($('#t-d', z).value, nombre()));
    $$('[data-s]', z).forEach((b) => { b.onclick = () => lance(serie(b.dataset.s, nombre()), b.dataset.s); });
    $$('[data-o]', z).forEach((b) => { b.onclick = () => lance(ORDER.flatMap((m) => D.quiz[m]).filter((q) => q.obj.includes(b.dataset.o)).sort((a, b2) => (S.q[a.id]?.last === 1) - (S.q[b2.id]?.last === 1) || Math.random() - 0.5).slice(0, 10)); });
  };
  /* « v » nomme la série choisie ; sans lui, c'est la séance ou un domaine. */
  async function lance(choix, v) {
    if (!choix.length) { const x = $('#vide', z); x.innerHTML = `<div class="verdict">${v === 'miss' ? 'Aucune erreur en attente. Lance une série sur un domaine ou passe un examen blanc.' : 'Aucune question pour ce choix.'}</div>`; suivre(x); return; }
    if (!await charger(...new Set(choix.map((q) => paquet(q.src)))) || !p.isConnected) return;
    const pool = shuffle(choix, Date.now() % 1e6).map((i) => choix[i]).map((q) => D.quiz[q.src].find((x) => x.id === q.id));
    z.innerHTML = '<div id="serie"></div>';
    const boite = $('#serie', z), fin = enchaine(boite, pool, (g) => `<b>${g} sur ${pool.length}.</b> ${g === pool.length ? 'Sans faute.' : g / pool.length >= 0.8 ? 'Solide sur cette série.' : 'Les ratées restent à revoir ; les autres reviendront plus tard.'}<p class="row"><button class="btn pri" data-encore>Encore une série</button><a class="btn" href="#/">Retour à la ville</a></p>`,
      (g) => { if (g / pool.length >= 0.8) party(); $('[data-encore]', z).onclick = () => { tableau(); scrollTo(0, 0); }; }, langueSeance);
    let versLecon = false;
    boite.addEventListener('click', (ev) => { if (ev.target.closest('[data-revoir]') && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) versLecon = true; });
    const quitte = () => {
      if (versLecon && fin.ou()) { const y = scrollY; aReprendre = { noeuds: [...main.childNodes], ou: fin.ou(), remet: () => { cleanup = quitte; fin.reprend(); $$('.q', main).forEach((q) => q.parle?.()); scrollTo(0, y); } }; }
      versLecon = false; fin();
    };
    cleanup = quitte;
    scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
  }
  tableau();
}

/* Flashcards, boîtes de Leitner */
const GAP = [0, 1, 3, 7, 16, 35];
/* Une même question posée dans deux modules ne fait qu'une carte : elle prend l'identifiant de la première, et garde le meilleur des deux acquis. */
const UNE = {};
for (const k of ORDER) (D.cards[k] || []).forEach((c, i) => { (UNE[c.u] ??= []).push(`${k}#${i}`); });
const carte = (c, i, k) => { const [id, ...autres] = UNE[c.u]; for (const ancien of autres) { const a = S.cards[ancien]; if (!a) continue; if (!S.cards[id] || a.b > S.cards[id].b) S.cards[id] = a; delete S.cards[ancien]; } return { ...c, id, m: k }; };
const allCards = (m) => { const l = (m ? [m] : ORDER.filter(inFilter)).flatMap((k) => (D.cards[k] || []).map((c, i) => carte(c, i, k))); return [...new Map(l.map((c) => [c.id, c])).values()]; };
const sue = (c) => S.cards[c.id]?.b > 0, aRevoir = (c) => S.cards[c.id]?.due <= Date.now();
/* Une série reste courte : vingt cartes d'un coup lassent. */
const SERIE = 10;
/* Les cartes d'un bâtiment qui attendent : jamais jouées, ratées, ou arrivées à échéance. */
const restantes = (m) => allCards(m).filter((c) => !(S.cards[c.id]?.due > Date.now())).length;
/* La série proposée : les cartes à revoir, puis des nouvelles, prises dans les leçons déjà ouvertes et ensuite à la suite du cours.
   L'ordre ne change que d'un jour à l'autre : la carte montrée sur le paquet est bien la première de la série. */
function proposee() {
  const all = allCards(), jour = new Date().toDateString(), ordre = (a, b) => hash(a.id + jour) - hash(b.id + jour);
  const l = ORDER.filter(inFilter), k = Math.max(0, l.indexOf(next())), suite = [...l.slice(k), ...l.slice(0, k)], ouvert = (m) => S.read[m] || D.quiz[m].some((q) => S.q[q.id]);
  const rang = (c) => (ouvert(c.m) ? 0 : 1 + suite.indexOf(c.m));
  const dues = all.filter(aRevoir).sort(ordre).slice(0, SERIE), neuves = all.filter((c) => !S.cards[c.id]).sort((a, b) => rang(a) - rang(b) || ordre(a, b)).slice(0, SERIE - dues.length);
  /* Plus rien à revoir ni à découvrir : on reprend celles qui reviendraient le plus tôt. */
  return { list: dues.length + neuves.length ? [...dues, ...neuves] : all.sort((a, b) => S.cards[a.id].due - S.cards[b.id].due || ordre(a, b)).slice(0, SERIE), dues: dues.length, neuves: neuves.length };
}
/* L'immeuble d'une leçon vu de face : une fenêtre par carte, allumée quand la carte est sue. */
const immeuble = (m, rangs) => `<span class="lot" style="--rangs:${rangs}"><span class="corps t${ORDER.indexOf(m) % 4}" aria-hidden="true">${allCards(m).map((c, k) => (sue(c) ? `<i class="on" style="--d:${k}"></i>` : '<i></i>')).join('')}</span></span>`;
const hauteur = (ms) => Math.max(...ms.map((m) => Math.ceil(allCards(m).length / 3)));
function paquets() {
  /* Une leçon en vidéo seule n'a pas de flashcards : pas de bâtiment pour elle ici. */
  const s = proposee(), c = s.list[0], ms = ORDER.filter((k) => inFilter(k) && D.cards[k]?.length), rangs = hauteur(ms), tout = allCards();
  page(`<h1>Flashcards</h1><p class="lead">Réponds de tête, retourne la carte, puis juge-toi honnêtement.</p>
    <section class="jour" aria-label="Série proposée">
      <a class="paquet" href="#/flashcards/serie" data-p="${D.mods[c.m].p}" tabindex="-1" aria-hidden="true"><i></i><i></i><span><small>Première carte, ${e(D.mods[c.m].t)}</small><span>${c.q}</span></span></a>
      <div><h2>${s.dues || s.neuves ? 'Ta série du jour' : 'Tout est à jour'}</h2>
        <p class="compte">${s.dues ? `<span class="revoir"><b>${s.dues}</b>à revoir</span>` : ''}${s.neuves ? `<span><b>${s.neuves}</b>${s.neuves > 1 ? 'nouvelles' : 'nouvelle'}</span>` : ''}${s.dues || s.neuves ? '' : "<span>Rien à revoir aujourd'hui. Tu peux quand même rejouer.</span>"}</p>
        <p class="row"><a class="btn pri" href="#/flashcards/serie">Commencer les ${s.list.length} cartes</a><button class="btn vers" data-sfx="suite">Choisir un bâtiment</button></p></div></section>
    <div class="les-bats"><h2>Les bâtiments</h2><span>${pl(tout.filter(sue).length, 'carte acquise', 'cartes acquises')} sur ${tout.length}</span></div><p class="regle">Une série par leçon, et une fenêtre par carte : elle s'allume quand la carte est acquise. La ville de l'accueil, elle, suit les QCM.</p>
    <div class="ilots">${D.parts.map((part) => { const l = part.modules.filter((m) => ms.includes(m)); if (!l.length) return ''; const cs = l.flatMap((m) => allCards(m));
      return `<section class="ilot" data-p="${part.id}" style="--b:${l.length}"><h3>${e(part.title)}<small>${cs.filter(sue).length} sur ${cs.length}</small></h3><div class="rue">${l.map((m, k) => { const x = allCards(m), n = x.filter(sue).length, d = x.filter(aRevoir).length;
        return `<a class="bat${n === x.length ? ' plein' : ''}" href="#/flashcards/${m}" style="--i:${k}">${immeuble(m, rangs)}<b>${e(D.mods[m].t)}</b><small>${n === x.length ? 'Tout est allumé' : `${n} sur ${x.length}`}</small>${d ? `<em>${d} à revoir</em>` : ''}</a>`; }).join('')}</div></section>`; }).join('')}</div>${FOOT}`, true);
  $('.vers', main).onclick = () => glisse($('.les-bats', main)); reveal();
}
function flash(m) {
  if (m && D.mods[m]?.v) return location.replace('#/m/' + m);
  const now = Date.now(); const list = m ? allCards(m).map((c) => { const r = S.cards[c.id]; return [(r && r.due > now ? 10 + r.b : 0) + Math.random(), c]; }).sort((a, b) => a[0] - b[0]).map((z) => z[1]).slice(0, Math.min(SERIE, restantes(m) || SERIE)) : proposee().list; let i = 0, back = false, known = 0; const res = [];
  const ms = ORDER.filter((k) => inFilter(k) && D.cards[k]?.length), rang = ms.indexOf(m), nx = rang >= 0 && ms[rang + 1];
  const p = page(`<div class="fc-jeu"><div class="fc-tete"><a class="retour" href="#/flashcards">Toutes les séries</a><h1>${m ? e(D.mods[m].t) : 'Ta série du jour'}</h1></div><div class="fc-suite" aria-hidden="true">${'<i></i>'.repeat(list.length)}</div><div id="f"></div></div>
    ${m ? `<section class="cartes"><h2>Les ${allCards(m).length} cartes de ce bâtiment</h2><p class="crumb">Touche une question pour voir sa réponse.</p>${allCards(m).map((c) => `<details data-c="${c.id}"><summary><i aria-hidden="true"></i><span>${c.q}</span></summary><p>${c.a}</p></details>`).join('')}</section>` : ''}`);
  const z = $('#f', p), marque = () => { [...$('.fc-suite', p).children].forEach((x, k) => { x.classList.toggle('on', res[k] === true); x.classList.toggle('ko', res[k] === false); x.classList.toggle('ici', k === i); }); $$('[data-c]', p).forEach((d) => $('i', d).classList.toggle('on', S.cards[d.dataset.c]?.b > 0)); };
  const draw = () => {
    marque();
    if (i >= list.length) {
      const encore = m ? Math.min(SERIE, restantes(m)) : 0;
      z.innerHTML = `<div class="q fin fc-fin entre">${m ? `<div class="bat" data-p="${D.mods[m].p}">${immeuble(m, hauteur([m]))}</div>` : signe('pile', { c: 'violet' })}<div><h3>${known === list.length ? 'Sans faute.' : 'Série finie.'}</h3><p>${pl(known, 'carte acquise', 'cartes acquises')} sur ${list.length}.</p><div class="row">${encore ? `<button class="btn pri" data-re>Encore ${pl(encore, 'carte')}</button>` : ''}${nx ? `<a class="btn${encore ? '' : ' pri'}" href="#/flashcards/${nx}">Bâtiment suivant</a>` : ''}${encore ? '' : `<button class="btn${nx ? '' : ' pri'}" data-re>${m ? 'Rejouer' : 'Une autre série'}</button>`}<a class="btn" href="#/flashcards">Toutes les séries</a>${m ? `<a class="btn" href="#/m/${m}">Voir la leçon</a>` : ''}</div></div></div>`;
      $('[data-re]', z).onclick = () => { cleanup?.(); flash(m); scrollTo(0, 0); }; if (known === list.length) { const b = $('.fc-fin', z).getBoundingClientRect(); sfx('window'); CONFETTIS([[b.left + b.width / 2, b.top + 40]], 30); } $('.btn.pri', z).focus({ preventScroll: true }); return; }
    const c = list[i]; z.innerHTML = `<div class="fc" data-p="${D.mods[c.m].p}"><button aria-live="polite"${back ? ' class="turn"' : ''}><small>Carte ${i + 1} sur ${list.length}${m ? '' : `, ${e(D.mods[c.m].t)}`}${sue(c) ? ' <b class="sue">✓ déjà acquise</b>' : ''}</small><span>${c.q}</span>${back ? `<span class="ans">${c.a}</span>` : '<small>Touche la carte pour la retourner</small>'}</button></div><div class="row juge${back ? '' : ' attente'}"><button class="btn" data-k="0" data-sfx="none" style="flex:1">À revoir</button><button class="btn pri" data-k="1" data-sfx="none" style="flex:1">Acquis</button><span class="crumb"><span class="au-clavier">Au clavier : 1 pour «&nbsp;à&nbsp;revoir&nbsp;», 2 pour «&nbsp;acquis&nbsp;».</span><span class="au-doigt">Ou glisse la carte : à droite «&nbsp;acquis&nbsp;», à gauche «&nbsp;à&nbsp;revoir&nbsp;».</span></span></div>`;
    glisser($('.fc button', z)); $$('[data-k]', z).forEach((b) => { b.onclick = () => rate(+b.dataset.k); }); $('.fc button', z).focus({ preventScroll: true }); $('.juge:not(.attente)', z)?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); };
  /* Toucher retourne la carte. Une fois retournée, on la pousse du doigt : à droite elle est sue, à gauche non. */
  const glisser = (carte) => {
    let pris = null, glisse = false;
    carte.onpointerdown = (e) => { glisse = false; pris = back && e.pointerType !== 'mouse' ? [e.clientX, e.clientY] : null; };
    carte.onpointermove = (e) => { if (!pris) return; const dx = e.clientX - pris[0]; glisse ||= Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - pris[1]); if (!glisse) return; carte.style.translate = `${dx}px 0`; carte.style.rotate = `${dx / 40}deg`; carte.dataset.vers = Math.abs(dx) > 80 ? (dx > 0 ? 'sue' : 'non') : ''; };
    carte.onpointerup = carte.onpointercancel = (e) => { if (!pris) return; const dx = e.clientX - pris[0]; pris = null; carte.style.translate = carte.style.rotate = ''; delete carte.dataset.vers; if (glisse && e.type === 'pointerup' && Math.abs(dx) > 80) rate(dx > 0); };
    carte.onclick = () => { if (glisse) { glisse = false; return; } back = !back; sfx('flip'); draw(); };
  };
  const rate = (ok) => { const c = list[i], r = S.cards[c.id] ??= { b: 0 }; r.b = ok ? Math.min(5, r.b + 1) : 0; r.due = ok ? Date.now() + GAP[r.b] * 864e5 - 36e5 : Date.now(); save(); res[i] = !!ok; if (ok) known++; sfx('suite'); i++; back = false; draw(); suivre(z); };
  const key = (ev) => { if (back && (ev.key === '1' || ev.key === '2')) rate(ev.key === '2'); }; addEventListener('keydown', key); cleanup = () => removeEventListener('keydown', key); draw();
}

function sheets(cible) {
  const p = page(`<h1>Fiches de révision</h1><p class="lead">Une fiche par module, à relire la veille. ${FRAMED ? "Pour les imprimer, ouvre la version GitHub Pages." : 'Le bouton imprime tout en version papier ou PDF.'}</p>${FRAMED ? '' : '<p class="row no-print"><button class="btn pri" onclick="print()">Imprimer les fiches</button></p>'}<div id="s"></div>`);
  const z = $('#s', p); for (const part of D.parts) { const ms = part.modules.filter((m) => D.mods[m] && (inFilter(m) || m === cible)); if (!ms.length) continue; z.append(h(`<h2>${e(part.title)}</h2>`)); const g = h('<div class="fis"></div>').firstElementChild; z.append(g); for (const m of ms) { const s = $('.s-fiche', tpl('m-' + m)); if (!s) continue; $('h2', s).outerHTML = `<p style="margin-top:0"><a href="#/m/${m}">Entrer dans le bâtiment</a></p>`; s.style.margin = '.7rem 0 0'; const d = h(`<details data-p="${part.id}"><summary>${enseigne(m)}<b>${e(D.mods[m].t)}</b></summary></details>`).firstElementChild; d.append(s); g.append(d); if (m === cible) { d.open = true; requestAnimationFrame(() => d.scrollIntoView()); } } }
  const all = () => $$('details', z).forEach((d) => { d.open = true; }); addEventListener('beforeprint', all); cleanup = () => removeEventListener('beforeprint', all);
}
/* « vise » : le terme demandé par la recherche, ouvert et amené à l'écran dans la liste entière. */
function glossary(vise) {
  const p = page(`<h1>Glossaire</h1><p class="lead">Le terme anglais de l'examen, son sens en français et le module qui l'explique.</p><p><input type="search" placeholder="Filtrer" aria-label="Filtrer le glossaire" style="width:100%"></p><div class="glo"></div>`, true); const dl = $('.glo', p);
  const draw = (f = '') => { const l = D.glo.filter((g) => norm(g.term + ' ' + g.fr + ' ' + g.def).includes(norm(f))).sort((a, b) => a.term.localeCompare(b.term, 'fr')); dl.innerHTML = l.map((g) => `<details data-t="${e(g.term)}"${D.mods[g.m] ? ` data-p="${D.mods[g.m].p}"` : ''}${l.length < 4 ? ' open' : ''}><summary>${e(g.term)}${g.fr && g.fr !== g.term ? ` <i>${e(g.fr)}</i>` : ''}</summary><p>${g.def}${D.mods[g.m] ? ` <a href="#/m/${g.m}">${e(D.mods[g.m].t)}</a>` : ''}</p></details>`).join('') || '<p>Aucun terme. Essaie la recherche complète avec Ctrl K.</p>'; };
  $('input', p).oninput = (ev) => draw(ev.target.value); draw();
  const d = vise && $$('details', dl).find((x) => x.dataset.t === vise);
  if (d) { d.open = true; d.classList.add('vise'); requestAnimationFrame(() => d.scrollIntoView({ block: 'center' })); }
}
function staticPage(id) { const t = tpl('p-' + id); if (!t) return notFound(); const p = page(''); p.append(t); p.append(h(FOOT)); banner(p); }
const notFound = () => page(`<div class="fin" style="padding-top:3rem">${signe('question', { c: 'rouge' })}<div><h1>Page introuvable</h1><p>Cette rue ne mène nulle part. <a href="#/">Revenir en ville</a></p></div></div>`);

/* ---------- Lumière, compteurs, petites phrases ---------- */
const bulle = $('#dit'); let hush, vues = -1;
function dit(t) { bulle.textContent = t; bulle.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => bulle.classList.remove('on'), 3800); }
/* La nuit au choix : quand la moitié de la ville est rallumée, on peut la garder. Le bouton lune apparaît en haut et dans le menu, une annonce le dit une fois. Une fois gagné, il reste (S.lune) ; S.nuit est le choix. */
const NUIT_A = 0.5, ciel = () => (S.nuit && S.lune ? 0 : allumees() / TOTAL), LUNE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg>', SOLEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="4.200"/><path d="M12 3.500v2.500M4.500 6.500l1.800 1.800M19.500 6.500l-1.800 1.800M2.500 13.500h2.500M19 13.500h2.500M4 20h16"/></svg>';
function lune() {
  if (!S.lune && allumees() / TOTAL >= NUIT_A && route()[0] !== 'passer') { S.lune = 1; save(); annonceNuit(); }
  const b = $('#lune'), t = S.nuit ? 'Revenir au crépuscule' : 'Garder la nuit'; b.hidden = !S.lune; if (b.dataset.etat !== t) { b.dataset.etat = t; b.innerHTML = S.nuit ? SOLEIL : LUNE; b.title = t; b.setAttribute('aria-label', 'Garder la nuit'); b.setAttribute('aria-pressed', String(!!S.nuit)); }
}
function nuit(oui) { if (!S.lune) return; S.nuit = oui ? 1 : 0; save(); $('#annonce')?.remove(); lumiere(); drawSide(); CITE?.maj(); sfx('window'); }
function annonceNuit() {
  $('#annonce')?.remove(); const a = h(`<aside class="annonce no-print" id="annonce" role="status"><span class="an-l">${LUNE}</span><div><b>La moitié de la ville est rallumée</b><p>Tu as gagné la nuit : tu peux la garder quand tu veux, avec le bouton lune en haut de la page ou dans le menu.</p><p class="row"><button class="btn sm pri" data-nuit>Garder la nuit</button><button class="btn sm ghost" data-plus-tard>Plus tard</button></p></div></aside>`).firstElementChild;
  document.body.append(a); $('[data-plus-tard]', a).onclick = () => a.remove();
}
document.addEventListener('click', (ev) => { if (ev.target.closest('[data-nuit]')) nuit(!S.nuit); });
/* Toute la page prend la couleur du ciel. data-lumiere, de 0 à 1, sert aussi à la musique. */
function lumiere() {
  const on = allumees(), r = document.documentElement, p = on / TOTAL; r.dataset.lumiere = p.toFixed(3); r.style.setProperty('--lum', Math.pow(ciel(), 1.35).toFixed(3)); lune();
  const s = $('#score'); s.innerHTML = `<i${on ? '' : ' class="noir"'}></i><b>${on}</b>${S.run >= 2 ? `${signe('feu')}<b>${S.run}</b>` : ''}`; s.title = `${fenetres(on)} sur ${TOTAL}${S.run >= 2 ? `, et ${S.run} bonnes réponses d'affilée` : ''}`; s.classList.toggle('plus', vues >= 0 && on > vues); vues = on;
}
/* Une enseigne éteinte au hasard, parmi celles qu'on voit, grésille une seconde : elle attend qu'on la touche. */
if (!calm()) setInterval(() => {
  if (document.hidden) return; const a = $$('.eteint:not(:disabled)', main).filter((x) => { const b = x.getBoundingClientRect(); return b.width && b.top > 40 && b.bottom < innerHeight; });
  if (a.length) { const x = pick(a); x.classList.add('clin'); setTimeout(() => x.classList.remove('clin'), 1100); }
}, 1700);
if (!FRAMED && isSecureContext && location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* hors connexion indisponible, le site marche quand même */ }));
  /* Les musiques d'avance, pour le hors-ligne, mais jamais sur le forfait mobile ni en économie de données. */
  const reseau = navigator.connection;
  if (!reseau || (reseau.type !== 'cellular' && !reseau.saveData)) setTimeout(() => navigator.serviceWorker.ready.then((g) => g.active?.postMessage('garde-les-musiques')), 25000);
  const maj = $('#maj'); maj.hidden = false;
  navigator.serviceWorker.addEventListener('message', (x) => { if (x.data === 'nouvelle-version') { maj.classList.add('neuve'); dit('Une nouvelle version est arrivée. Touche la flèche ronde en haut pour la voir.'); } });
  /* Un seul appui : la dernière page en ligne prend la place de la page gardée, puis on recharge au même endroit. La progression, rangée dans localStorage, ne bouge pas. */
  maj.onclick = async () => {
    maj.disabled = true; maj.classList.add('tourne');
    try {
      const r = await fetch('./', { cache: 'reload' }); if (!r.ok) throw new Error(r.status);
      const enLigne = (await r.clone().text()).match(/<meta name="version" content="(\w+)">/)?.[1];
      await (await caches.open('certif-claude')).put('./', r);
      await navigator.serviceWorker.getRegistration().then((g) => g?.update()).catch(() => { /* la page neuve est déjà là */ });
      if (enLigne !== $('meta[name=version]').content) return location.reload();
      maj.disabled = false; maj.classList.remove('tourne', 'neuve'); dit('Tu as déjà la dernière version.');
    } catch { maj.disabled = false; maj.classList.remove('tourne'); dit('Impossible de mettre à jour. Vérifie ta connexion.'); }
  };
}
addEventListener('scroll', () => $('.top').classList.toggle('pose', scrollY > innerHeight * 0.55), { passive: true });

/* ---------- Recherche ----------
   Trois groupes, dans cet ordre : le glossaire, les leçons dont un titre répond, puis les passages du texte. Dans chacun, le mot entier passe avant
   le début d'un mot, et le début d'un mot avant un morceau au milieu (« rag » dans « ancrage »), ignoré pour un mot de moins de quatre lettres. */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'");
const plat = (s) => norm(s).replace(/\s+/g, ' ').trim();
let IDX; const dlg = $('#search'), si = $('#search-i'), sr = $('#search-r'); let cur = 0;
function index() { if (IDX) return IDX; IDX = []; for (const m of ORDER) { const t = document.getElementById('m-' + m).content; let head = { t: D.mods[m].t, a: '' }, buf = D.mods[m].s + ' '; const push = () => { const x = buf.replace(/\s+/g, ' ').trim(); IDX.push({ m, h: head.t, a: head.a, x, nh: norm(head.t), n: norm(x) }); }; const walk = (n) => { for (const c of n.children) { if (/^H[23]$/.test(c.tagName)) { push(); head = { t: c.textContent, a: c.id.split('--')[1] }; buf = ''; } else if (c.tagName === 'SECTION') walk(c); else if (!c.classList.contains('lab')) buf += (c.matches('figure,div,ul,ol') ? [...c.querySelectorAll('td,th,li,p,text,b,small,pre,figcaption')].filter((x) => !x.querySelector('p,li,td')).map((x) => x.textContent).join(' ') : c.textContent) + ' '; } }; walk(t); push(); }
  /* Les noms d'un terme : « MCP (Model Context Protocol) » se trouve en tapant « mcp » comme « model context protocol ». */
  for (const g of D.glo) { const x = g.def.replace(/<[^>]+>/g, ''); IDX.push({ m: g.m, h: g.term, fr: g.fr, a: '', g: 1, x, nh: norm(g.term + ' ' + g.fr), n: norm(x), noms: [g.term, g.fr, ...g.term.split(/, | \(|\)/)].filter(Boolean).map(plat) }); }
  return IDX; }
const motif = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* « hooks » tapé au pluriel trouve aussi « hook », en mot entier seulement. */
const cherche = (w) => { const s = w.length > 3 && /[sx]$/.test(w) ? w.slice(0, -1) : w; return { w, s, entier: new RegExp(`(?<![a-z0-9])(?:${motif(w)}[sx]?|${motif(s)})(?![a-z0-9])`), debut: new RegExp(`(?<![a-z0-9])(?:${motif(w)}|${motif(s)}(?![a-z0-9]))`, 'g') }; };
/* 3 : mot entier, au pluriel compris ; 2 : début d'un mot ; 1 : au milieu ; 0 : absent. */
const niveau = (t, c) => (!t.includes(c.s) ? 0 : c.entier.test(t) ? 3 : t.search(c.debut) >= 0 ? 2 : c.w.length > 3 && t.includes(c.w) ? 1 : 0);
/* Il faut trouver tous les mots tapés : le moins bien trouvé donne le niveau. */
const tous = (t, cs) => Math.min(...cs.map((c) => niveau(t, c)));
/* Le mot tapé, repéré dans un texte affiché. */
function marque(t, cs) {
  const n = norm(t); if (n.length !== t.length) return e(t);
  const l = cs.flatMap((c) => { const a = [...n.matchAll(c.debut)].map((x) => [x.index, x.index + x[0].length]); if (!a.length && c.w.length > 3) for (let i = n.indexOf(c.w); i >= 0; i = n.indexOf(c.w, i + 1)) a.push([i, i + c.w.length]); return a; }).sort((x, y) => x[0] - y[0]);
  let o = '', f = 0; for (const [a, b] of l) { if (b <= f) continue; const d = Math.max(a, f); o += e(t.slice(f, d)) + `<mark>${e(t.slice(d, b))}</mark>`; f = b; } return o + e(t.slice(f));
}
/* Environ 150 signes autour du mot tapé, entier de préférence, coupés entre deux mots. */
function passage(d, cs) {
  const i = [...cs.map((c) => d.n.search(c.entier)), ...cs.map((c) => d.n.search(c.debut)), ...cs.map((c) => d.n.indexOf(c.w))].find((x) => x >= 0) ?? 0;
  let a = Math.max(0, i - 50), b = Math.min(d.x.length, a + 150);
  if (a) { const s = d.x.indexOf(' ', a - 1); if (s >= 0 && s < i) a = s + 1; }
  if (b < d.x.length) { const s = d.x.lastIndexOf(' ', b); if (s > i) b = s; }
  return `${a ? '… ' : ''}${marque(d.x.slice(a, b), cs)}${b < d.x.length ? ' …' : ''}`;
}
/* « ailleurs » : une définition rangée hors du groupe Glossaire dit d'où elle vient. */
const resultat = (d, cs, ailleurs) => {
  const lecon = D.mods[d.m], titre = marque(d.h, cs) + (d.g && d.fr && plat(d.fr) !== plat(d.h) ? ` <i>${marque(d.fr, cs)}</i>` : '');
  const dessous = d.g ? `${ailleurs ? '<small>Glossaire</small>' : ''}<small class="def">${marque(d.x, cs)}</small>` : `<small>${d.a ? e(lecon.t) : `Leçon, ${e(D.parts.find((p) => p.id === lecon.p)?.title || '')}`}</small>${d.x ? `<small class="ex">${passage(d, cs)}</small>` : ''}`;
  /* Une définition ouvre le glossaire, pas la leçon : le lien vers la leçon y est. */
  return `<li><a href="${d.g ? `#/glossaire/${encodeURIComponent(d.h)}` : `#/m/${d.m}${d.a ? '/' + d.a : ''}`}"><b>${titre}</b>${dessous}</a></li>`;
};
function search(q, deplie) {
  /* « l'ancrage » se cherche comme « ancrage ». */
  const ws = norm(q).split(/\s+/).map((w) => w.replace(/^[ld]'/, '')).filter((w) => w.length > 1); cur = 0; if (!ws.length) { sr.innerHTML = '<li class="none">Tape un mot du cours, un paramètre ou un terme anglais.</li>'; return; }
  const cs = ws.map(cherche), dit = ws.join(' '), idx = index();
  const nom = (d) => d.noms.some((k) => k === dit || k + 's' === dit), debute = (d) => d.noms.some((k) => k.startsWith(cs.map((c) => c.s).join(' ')));
  /* Le glossaire, par le terme ou sa traduction : le terme tapé, puis les termes qui le contiennent, avant ceux qui ne l'ont que dans leur traduction. */
  const dans = (d) => (tous(norm(d.h), cs) ? 1 : 0);
  const glo = idx.filter((d) => d.g).map((d) => [d, tous(d.nh, cs)]).filter(([, n]) => n).sort(([a, x], [b, y]) => nom(b) - nom(a) || dans(b) - dans(a) || y - x || debute(b) - debute(a) || a.h.length - b.h.length).map(([d]) => d);
  /* Les leçons : celle qui explique le terme tapé, puis les titres de leçon et de partie qui répondent. */
  const terme = glo[0] && nom(glo[0]) ? glo[0] : null;
  const lecons = idx.filter((d) => !d.g).map((d) => ({ d, n: tous(d.nh, cs), u: terme && !d.a && d.m === terme.m ? 1 : 0 })).filter((x) => x.n || x.u).sort((a, b) => b.u - a.u || b.n - a.n || !!a.d.a - !!b.d.a).slice(0, 6).map((x) => x.d);
  /* Le reste : les passages, et les définitions qui citent le mot. */
  const pris = new Set([...glo, ...lecons]);
  const texte = idx.filter((d) => !pris.has(d)).map((d) => ({ d, n: Math.min(...cs.map((c) => Math.max(niveau(d.nh, c), niveau(d.n, c)))), t: cs.filter((c) => niveau(d.nh, c)).length, k: cs.reduce((s, c) => s + [...d.n.matchAll(c.debut)].length, 0) })).filter((x) => x.n).sort((a, b) => b.n - a.n || b.t - a.t || b.k - a.k).slice(0, 10).map((x) => x.d);
  const vus = deplie || glo.length <= 5 ? glo.length : 4, reste = glo.length - vus;
  const groupe = (titre, l, fin = '') => (l.length ? `<li class="grp">${titre}</li>${l.map((d) => resultat(d, cs, titre !== 'Glossaire')).join('')}${fin}` : '');
  sr.innerHTML = groupe('Glossaire', glo.slice(0, vus), reste ? `<li><a href="#" class="plus" data-plus>Voir les ${reste} autres termes</a></li>` : '') + groupe('Leçons', lecons) + groupe('Dans le texte', texte) || `<li class="none">Rien pour « ${e(q)} ». Essaie le terme anglais ou un mot plus court.</li>`;
  cur = deplie ? 4 : 0; const a = $$('a', sr)[cur]; a?.classList.add('on'); if (deplie) a?.scrollIntoView({ block: 'nearest' }); else sr.scrollTop = 0;
}
/* La recherche lit tout le cours : on le charge à sa première ouverture. */
let pret = false;
const openSearch = async () => { if (S.cur && route()[0] === 'passer') return; dlg.showModal(); si.select(); if (!pret) { sr.innerHTML = '<li class="none">Je relis le cours…</li>'; pret = await charger(...TOUTES(), 'glossaire'); } if (pret) search(si.value); };
$('#search-open').onclick = openSearch; si.oninput = () => { if (pret) search(si.value); };
/* Au clavier, les chiffres répondent à la question à l'écran ; dans un choix multiple, Entrée valide ensuite. */
addEventListener('keydown', (ev) => {
  const n = +ev.key; if (!(n >= 1 && n <= 9) || ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat || dlg.open || ev.target.closest?.('input,textarea,select')) return;
  const q = $$('.q', main).find((x) => { const r = $('.ops', x)?.getBoundingClientRect(); return r?.height && r.bottom > 80 && r.top < innerHeight - 80 && $('.opt:not(:disabled)', x); });
  const b = q && $$('.opt', q)[n - 1]; if (!b || b.disabled) return; ev.preventDefault(); b.click(); (q.querySelector('[data-valider]') || q.querySelector('.ver .btn.pri'))?.focus({ preventScroll: true });
});
addEventListener('keydown', (ev) => { if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); if (!dlg.open) openSearch(); } });
dlg.addEventListener('keydown', (ev) => { const a = $$('a', sr); if (!a.length) return; if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); a[cur]?.classList.remove('on'); cur = (cur + (ev.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length; a[cur].classList.add('on'); a[cur].scrollIntoView({ block: 'nearest' }); if (!cur) sr.scrollTop = 0; } if (ev.key === 'Enter') { ev.preventDefault(); a[cur].click(); } });
/* Échap ferme du premier coup, même quand le champ est rempli. */
si.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { ev.preventDefault(); dlg.close(); } });
dlg.addEventListener('click', (ev) => { if (ev.target.closest('[data-plus]')) { ev.preventDefault(); search(si.value, true); return; } const a = ev.target.closest('a'); if (ev.target === dlg || a) dlg.close(); if (a?.hash.startsWith('#/glossaire/') && a.hash === location.hash) render(); });

/* ---------- Routes ---------- */
let cleanup = null;
const route = () => { let x = location.hash.replace(/^#\/?/, ''); try { x = decodeURIComponent(x); } catch { /* adresse mal formée */ } const r = x.split('/'); if (r[0] === 'm' && ANCIENS[r[1]]) r[1] = ANCIENS[r[1]][0]; return r; };
let prev = null, demande = 0;
/* Les paquets dont une page a besoin avant de se dessiner. */
const besoin = (r) => ({ m: () => (D.mods[r[1]] ? [paquet(r[1])] : []), passer: () => ['examens'], resultat: () => ['examens'], flashcards: () => ['cartes'], fiches: () => TOUTES(), glossaire: () => ['glossaire'], [PALACE]: () => ['palace'] }[r[0]]?.() || []);
/* Attend des paquets ; dit ce qui ne va pas s'ils n'arrivent pas. */
async function charger(...noms) {
  if (noms.every(CC.a)) return true; const t = setTimeout(() => dit('Ça arrive…'), 350);
  try { await CC.charge(...noms); return true; } catch { dit('Impossible de charger cette partie. Vérifie ta connexion, puis réessaie.'); return false; } finally { clearTimeout(t); }
}
function render() {
  const r = route(); if (r[0] === 'm' && r[2] === 'fiche-de-revision' && D.mods[r[1]]) return location.replace('#/fiches/' + r[1]);
  if (r[0] === 'm' && prev && prev[0] === 'm' && prev[1] === r[1] && r[2]) { goAnchor?.(r[2]); prev = r; return; }
  /* Aperçu des films : « ?pilote » ouvre les leçons sans passer par l'hôtel et sans la barre de choix des décors. À retirer avant une mise en ligne. */
  if (PILOTE) S.hotel = 1;
  if (r[0] === 'm' && !S.hotel && D.mods[r[1]]) { if (montreHotel) montreHotel(); else envoi = true; return location.replace('#/'); }
  const jeton = ++demande, faut = besoin(r);
  if (faut.every(CC.a)) return dessiner(r);
  return charger(...faut).then((ok) => { if (jeton !== demande) return; if (ok) dessiner(r); else if (!prev) page(`<h1>Page non chargée</h1><p>La connexion a lâché. <button class="btn pri" onclick="location.reload()">Réessayer</button></p>`); });
}
function dessiner(r) {
  venaitDe = prev?.[0] === 'm' && D.mods[prev[1]] ? prev[1] : null; if (prev) $('#annonce')?.remove(); // l'annonce de la nuit ne suit pas de page en page
  cleanup?.(); cleanup = null; bulle.classList.remove('on'); closeMenu(); document.body.classList.toggle('accueil', r[0] === ''); $$('.tabs a,.liens a').forEach((a) => (a.getAttribute('href') === '#/' + r[0] ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))); const v = { '': home, m: () => moduleView(r[1], r[2]), programme, 'examens-blancs': exams, passer: sit, resultat: () => result(+r[1]), entrainement: () => location.replace('#/seance'), seance, flashcards: () => (r[1] === 'serie' ? flash(null) : D.mods[r[1]] ? flash(r[1]) : paquets()), fiches: () => sheets(r[1]), glossaire: () => glossary(r.slice(1).join("/")), progression: progres, examen: () => staticPage('examen'), [PALACE]: palace }[r[0]] || notFound;
  if (!(r[0] === 'm' && r[2])) scrollTo(0, 0); lumiere(); v(); drawSide(); rappelSeance(r[0] === 'm'); const t = $('h1', main)?.textContent || (r[0] === 'passer' ? 'Examen blanc en cours' : ''); document.title = r[0] && t ? `${t} | Claude City Certified` : 'Claude City Certified : cours et examens blancs CCAR-P et CCDV-P'; if (prev && !main.contains(document.activeElement)) main.focus({ preventScroll: true }); prev = r;
  /* Depuis la ville, la leçon la plus probable est déjà là quand on la touche. */
  if (!r[0]) (window.requestIdleCallback || setTimeout)(() => { const m = etape(); if (D.mods[m]) CC.charge(paquet(m)).catch(() => {}); });
}
/* Dès qu'on pose le doigt ou la souris sur le lien d'une leçon, elle se charge. */
document.addEventListener('pointerover', (ev) => { const m = ev.target.closest?.('a[href^="#/m/"]')?.getAttribute('href').split('/')[2]; if (m && D.mods[m]) CC.charge(paquet(m)).catch(() => {}); }, { passive: true });
addEventListener('hashchange', () => { if (!location.hash.startsWith('#/') && location.hash) return; render(); });
LANCEMENT(render); // tout de suite, ou à la fin de l'animation de lancement (lancement.js)
})();
