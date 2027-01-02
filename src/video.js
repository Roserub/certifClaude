/* La leçon en vidéo : une voix enregistrée (videos/<id>.mp3) et des images dessinées dans la page, calées sur elle.
   Rien n'est filmé : à chaque instant, l'image est recalculée à partir de l'heure du son, donc avancer, reculer et changer de vitesse sont immédiats.
   Le scénario vient de content/videos (voir tools/videos.mjs). VIDEO.monte(élément, données, options) rend { pause, arrete }. */
globalThis.VIDEO = (() => {
  const N = globalThis.NEON, /* Espaces insécables : un « : » ou un chiffre ne passe pas seul à la ligne. */
    e = (s) => String(s).replace(/ (?=[:;?!»%$])|(?<=«) |(?<=\d) (?=\d{3})/g, '\u00a0').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const VITESSES = [1, 1.25, 1.5, 2], TAILLE = { paysage: [960, 540], portrait: [480, 720] };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, virgule = (v) => String(v).replace('.', ',');
  const ICO = { joue: '<svg viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M8.500 5v14M15.500 5v14"/></svg>', haut: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"/></svg>', bas: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM15.5 9.5a4 4 0 0 1 0 5"/></svg>', muet: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM16 9.5l5 5M21 9.5l-5 5"/></svg>', plein: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', lampe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.500h6M10 21h4M12 3a6 6 0 0 1 3.500 10.900c-.700.600-1 1.300-1 2.100h-5c0-.800-.300-1.500-1-2.100A6 6 0 0 1 12 3z"/></svg>' };

  /* Les images. Chaque élément porte ses heures : data-a il apparaît, data-on il s'allume, data-mal il passe au rouge, data-barre il est barré. */
  const h = (o) => ['a', 'on', 'mal', 'barre'].map((k) => (o[k] == null ? '' : ` data-${k}="${o[k]}"`)).join('');
  const neon = (g, c) => `<span class="v-neon">${N.signe(g, { c, off: 1 }, 'eteinte')}${N.signe(g, { c }, 'vive')}${N.signe(g, { c: 'rouge' }, 'rougie')}</span>`;
  /* Une personne citée dans un schéma ou une conversation montre sa tête. */
  const TETES = [[/^virginie|^directrice/i, 'virginie'], [/^albert|^d[ée]veloppeur$/i, 'albert'], [/^l[ée]on\b/i, 'leon'], [/^(l.)?(assistant|agent|claude)(,|$)/i, 'robot'], [/^(le |la |un |une )cliente?$/i, 'client'], [/^(le )?(chef|cuisinier)$/i, 'chef'], [/^(la |le |l.)?(juriste|avocat|auditeur|auditrice|expert|m[ée]decin)$/i, 'expert'], [/^(le |un )?juge$/i, 'juge'], [/^(l.|le )?(attaquant|voleur|pirate)$/i, 'voleur'], [/^(le |un )?(gardien|veilleur)$/i, 'gardien'], [/^(un |le |l.)?(humain|coll[èe]gue|stagiaire|prestataire|apprenti|fournisseur|commis)$/i, 'employe']];
  const tete = (nom) => { const q = globalThis.TABLEAU && TETES.find(([re]) => re.test(nom || '')); return q ? `<span class="v-tete">${globalThis.TABLEAU.QUI[q[1]]({}).replace('viewBox="0 0 200 300"', `viewBox="${q[1] === 'virginie' ? '20 -8 160 160' : q[1] === 'robot' ? '18 14 164 150' : '26 4 148 148'}"`)}</span>` : ''; };
  const signe = (x, k) => `<figure class="vi v-signe n-${x.c}" style="--i:${k}"${h({ a: x.a, on: x.on ?? x.a, mal: x.mal })}>${tete(x.nom) || neon(x.g, x.c)}<figcaption><b>${e(x.nom)}</b>${x.sous ? `<small class="${x.sousA == null ? '' : 'vi'}"${h({ a: x.sousA })}>${e(x.sous)}</small>` : ''}${x.val ? `<em class="vi"${h({ a: x.valA })}>${e(x.val)}</em>` : ''}</figcaption></figure>`;
  /* La flotte : un véhicule par tier, dessiné au trait. */
  const ENGINS = { velo: '<circle cx="28" cy="50" r="15"/><circle cx="92" cy="50" r="15"/><path d="M28 50L48 24H78L92 50M48 24L60 50L78 24M60 50H28M41 24h14M78 24l-5-11h11"/>', camionnette: '<path d="M22 55H8V16h62q10 0 15 9l8 14 17 5v11H96M78 55H40M66 16v39M74 25v14h18l-7-11q-2-3-6-3z"/><circle cx="31" cy="55" r="9"/><circle cx="87" cy="55" r="9"/>', camion: '<path d="M10 56H4V10h70v46H54M74 22h20l18 16v18h-6M88 56H54M84 30h9l9 9H84z"/><circle cx="19" cy="57" r="8"/><circle cx="42" cy="57" r="8"/><circle cx="97" cy="57" r="8"/>', convoi: '<path d="M2 48h84M8 48V6h70v42M20 6v42M36 6v42M52 6v42M66 6v42M86 48V20h15l15 14v16h-6M94 27h7l8 8H94z"/><circle cx="10" cy="57" r="6"/><circle cx="25" cy="57" r="6"/><circle cx="40" cy="57" r="6"/><circle cx="55" cy="57" r="6"/><circle cx="70" cy="57" r="6"/><circle cx="100" cy="57" r="7"/>' };
  const engin = (v) => `<svg class="v-engin" viewBox="0 0 120 70" aria-hidden="true">${ENGINS[v]}</svg>`;
  const BLOCS = {
    /* Une scène dessinée, avec ses personnages : tableau.js. */
    tableau: (b) => globalThis.TABLEAU.bloc(b, h),
    gros: (b) => `<p class="v-gros ${b.cls || ''} n-${b.c || 'violet'}"><b class="vi"${h({ a: b.a, barre: b.barre })}>${e(b.txt).replace(/\S+-\S+/g, (x) => `<span class="uni">${x}</span>`)}</b>${b.sous ? `<span class="vi"${h({ a: b.barre })}>${e(b.sous)}</span>` : ''}</p>`,
    /* Le nom officiel de ce qu'on vient de montrer, en grand : on ne dit jamais un terme important sans l'écrire. */
    terme: (b) => `<p class="v-terme vi n-${b.c || 'jaune'}"${h({ a: b.a })}><b>${e(b.txt)}</b>${b.sous ? `<span>${e(b.sous)}</span>` : ''}</p>`,
    rang: (b) => `<div class="v-rang${b.marches ? ' marches' : ''}${b.items.length === 4 ? ' quatre' : ''}" style="--n:${b.items.length}">${b.items.map(signe).join('')}</div>`,
    chaine: (b) => `<div class="v-rang v-chaine" style="--n:${b.items.length}">${b.items.map(signe).join('')}</div>`,
    pastilles: (b) => `<div class="v-pastilles">${b.items.map((x) => `<span class="vi n-${x.c}"${h(x)}>${e(x.txt)}</span>`).join('')}</div>`,
    cartes: (b) => `<div class="v-cartes${b.items.length === 1 ? ' seule' : ''}" style="--n:${b.items.length}">${b.items.map((x) => `<div class="vi v-carte n-${x.c}${/\S{13}/.test(x.titre) ? ' long' : ''}"${h({ a: x.a, on: x.a, barre: x.barre })}>${tete(x.titre) || neon(x.g, x.c)}<b>${e(x.titre)}</b><span>${e(x.txt)}</span></div>`).join('')}</div>`,
    barres: (b) => `<div class="v-barres${b.large ? ' large' : ''}"><p>${e(b.titre)}</p>${b.items.map((x) => `<div class="vi n-${x.c}" style="--v:${x.v}%"${h(x)}><span>${e(x.nom)}</span><i><u></u></i><b>${e(x.txt)}</b></div>`).join('')}</div>`,
    parts: (b) => `<div class="v-parts">${b.titre ? `<p>${e(b.titre)}</p>` : ''}<div>${b.items.map((x) => `<span class="vi n-${x.c}" style="--v:${x.v}"${h(x)}>${e(x.txt)}</span>`).join('')}</div></div>`,
    lignes: (b) => `<div class="v-lignes">${b.items.map((x) => `<div class="vi n-${x.c}"${h(x)}><b>${e(x.txt).replace(/_/g, '_<wbr>')}</b><span>${e(x.sous)}</span></div>`).join('')}</div>`,
    code: (b) => `<div class="v-code">${b.items.map((x) => `<code class="vi n-${x.c || 'violet'}"${h(x)}>${e(x.txt)}</code>`).join('')}</div>`,
    jetons: (b) => `<div class="v-jetons">${b.mots.map((m, k) => `<span class="vi n-${['rose', 'turq', 'violet', 'orange', 'jaune'][k % 5]}" data-a="${b.a + 0.1 + k * 0.17}">${e(m)}</span>`).join('')}</div>`,
    frise: (b) => `<div class="v-frise"><div class="vi av"${h({ a: b.a })}><b>${e(b.avant)}</b><span>${['livre', 'base', 'code', 'feuille'].map((g) => neon(g, 'turq')).join('')}</span></div><div class="vi coupe"${h({ a: b.coupeA })}><em>${e(b.coupe)}</em></div><div class="vi ap"${h({ a: b.coupeA })}><b>${e(b.apres)}</b><span>${'<i>?</i>'.repeat(4)}</span></div></div>`,
    crans: (b) => `<div class="v-crans"><p>${e(b.titre)}</p><div>${b.items.map((x, k) => `<span class="vi" style="--k:${k}"${h({ on: x.a })} data-a="${b.a}">${e(x.txt)}</span>`).join('')}</div></div>`,
    fenetre: (b) => `<div class="v-fenetre"><p>${e(b.titre)}</p><div class="v-pile"${h({ mal: b.rot })} data-remplit="${b.remplit}" data-rot="${b.rot}">${'<i></i>'.repeat(60)}</div><p class="v-note"><span class="vi n-jaune"${h({ a: b.max })}>un maximum, pas un objectif</span><span class="vi n-rouge"${h({ a: b.rot })}>context rot : precision et recall ↓</span></p></div>`,
    /* Le bureau fermé : Claude d'un côté de la porte, ton programme de l'autre, et des mots qui passent dessous. */
    porte: (b) => `<div class="v-porte"><div class="v-pieces">${signe(b.items[0], 0)}<i></i>${signe(b.items[1], 1)}</div>${b.mots.map((x) => `<p class="vi ${x.vers} n-${x.vers === 'sort' ? 'orange' : 'turq'}"${h(x)}>${e(x.txt)}</p>`).join('')}</div>`,
    /* La boucle : trois gestes en rond autour de l'objectif, et le journal d'un exemple à côté. */
    boucle: (b) => `<div class="v-boucle"><div class="v-rond"><svg viewBox="0 0 300 300" aria-hidden="true"><path d="M212 61.5A108 108 0 0 1 257.6 140.6M200 245.7A108 108 0 0 1 100 245.7M42.4 140.6A108 108 0 0 1 88 61.5M267.6 123.6L257.6 140.6L244.6 125.6M109 264L100 246L120 243M68 61.5H88L81 80"/></svg><b>${e(b.but)}</b>${b.items.map(signe).join('')}</div><ol>${b.pas.map((x) => `<li class="vi n-${x.c}"${h(x)}>${e(x.txt)}</li>`).join('')}</ol></div>`,
    /* Deux trajets : le train sur ses rails, le taxi qui contourne une rue barrée. */
    trajets: (b) => `<div class="v-trajets">${b.items.map((x) => `<div class="vi n-${x.c}"${h(x)}><svg viewBox="0 0 360 150" aria-hidden="true">${x.sorte === 'train' ? '<path class="fond" d="M16 66H344M16 84H344M40 58v34M80 58v34M120 58v34M160 58v34M200 58v34M240 58v34M280 58v34M320 58v34"/><path class="vif" d="M22 75H338"/><path class="engin" d="M76 40h52q24 4 28 32H76zM88 49v10M104 49v10M120 49v10"/><g><circle cx="22" cy="75" r="11"/><circle cx="180" cy="75" r="11"/><circle cx="338" cy="75" r="11"/></g>' : '<path class="fond" d="M22 30H338M22 75H338M22 120H338M100 16v118M180 16v118M260 16v118"/><path class="vif" d="M22 75H100V30H260V120H338"/><path class="stop" d="M130 65l20 20M150 65l-20 20"/><path class="engin" d="M184 34v-12h9l9-13h24l9 13h14v12zM202 22h32M216 9V3"/><g><circle cx="22" cy="75" r="11"/><circle cx="338" cy="120" r="11"/></g>'}</svg><b>${e(x.titre)}</b><span>${e(x.txt)}</span></div>`).join('')}</div>`,
    /* Des copies corrigées : une case par question, et la note au bout. */
    notes: (b) => `<div class="v-notes">${b.items.map((x) => `<div class="vi n-${x.c}"${h(x)}><b>${e(x.nom)}</b><p>${Array.from({ length: x.sur }, (_, k) => `<i class="${(k * 7 + 3) % x.sur < x.ok ? 'ok' : 'ko'}"></i>`).join('')}</p><em class="vi"${h({ a: x.valA })}>${x.ok} / ${x.sur}</em></div>`).join('')}</div>`,
    /* Un mail, avec une phrase piégée au milieu. */
    mail: (b) => `<div class="v-mail vi"${h({ a: b.a })}><p><b>${e(b.de)}</b></p>${b.lignes.map((x) => `<p class="${x.a == null ? '' : 'vi'}"${h(x)}>${e(x.txt)}</p>`).join('')}</div>`,
    /* Une conversation : chaque bulle a son auteur. */
    fil: (b) => `<div class="v-fil">${b.items.map((x) => `<p class="vi ${x.cote} n-${x.c}${tete(x.qui) ? ' avec' : ''}"${h(x)}>${tete(x.qui)}<b>${e(x.qui)}</b><span>${e(x.txt)}</span></p>`).join('')}</div>`,
    /* Le bureau de Claude : les feuilles posées devant lui, une feuille absente, une pile, un bureau vide. */
    bureau: (b) => `<div class="v-bureau">${b.tas ? `<div class="v-tas vi"${h({ a: b.tas })}>${Array.from({ length: 54 }, (_, k) => `<i style="left:${(k * 37) % 89}%;top:${(k * 53) % 118}px;rotate:${((k * 29) % 50) - 25}deg"></i>`).join('')}</div>` : ''}<div class="qui">${N.signe('claude', { c: 'orange' })}</div><div class="plateau">${b.vide ? `<em>${e(b.vide)}</em>` : ''}${b.feuilles.map((x) => `<div class="vi feuille n-${x.c}${x.manque ? ' manque' : ''}"${h(x)}><span>${e(x.txt)}</span>${x.nom ? `<b class="vi"${h({ a: x.nomA })}>${e(x.nom)}</b>` : ''}</div>`).join('')}</div>${b.bord ? `<p class="limite vi"${h({ a: b.bordA })}>${e(b.bord)}</p>` : ''}</div>`,
    /* Des factures de caisse, le total arrive après. */
    factures: (b) => `<div class="v-factures">${b.items.map((x) => `<div class="vi n-${x.c}"${h({ a: x.a })}><b>${e(x.nom)}</b>${x.lignes.map((l) => `<span>${e(l)}</span>`).join('')}<p class="vi"${h({ a: x.totalA })}><strong>${e(x.total)}</strong> <small>${e(x.note)}</small></p></div>`).join('')}</div>`,
    flotte: (b) => `<div class="v-flotte" style="--n:${b.items.length}">${b.items.map((x) => `<div class="vi n-${x.c} ${x.v}"${h(x)}>${engin(x.v)}<b>${e(x.nom)}</b>${x.val ? `<em class="vi"${h({ a: x.valA })}>${e(x.val)}</em>` : ''}</div>`).join('')}${b.note ? `<p class="vi"${h({ a: b.noteA })}>${e(b.note)}</p>` : ''}</div>`,
    /* Deux véhicules, deux cartes routières, chacune imprimée à une date. */
    cartesroute: (b) => `<div class="v-cr">${b.items.map((x) => `<div class="vi n-${x.c}"${h({ a: x.a })}>${engin(x.v)}<b>${e(x.nom)}</b><div class="plan"><svg viewBox="0 0 200 90" aria-hidden="true"><path d="M0 62C40 40 60 80 100 56S160 20 200 34M58 0V90M138 0C130 40 150 60 140 90M0 20H200"/></svg><em class="vi"${h({ a: x.dateA })}>${e(x.date)}</em></div></div>`).join('')}<p class="vi"${h({ a: b.noteA })}>${e(b.note)}</p></div>`,
    /* La rue et sa barrière : un véhicule passe, un autre reste devant. */
    rue: (b) => `<div class="v-rue"><div class="tetes"><b class="vi"${h({ a: b.panneauA })}>${e(b.panneau)}</b><b>${e(b.but)}</b></div>${b.items.map((x) => `<div class="vi voie n-${x.c}"${h(x)}><span class="veh">${engin(x.v)}</span><i></i><b>${e(x.nom)}</b><em>${e(x.txt)}</em></div>`).join('')}</div>`,
    plaque: (b) => `<div class="v-plaque n-${b.c}">${engin(b.v)}<p class="vi"${h({ a: b.txtA, mal: b.mal })}>${e(b.txt)}</p></div>`,
    /* Le cas d'examen : les réponses, puis la bonne s'allume. */
    question: (b) => `<div class="v-question"><p>${e(b.txt)}</p>${b.options.map((x) => `<div class="vi"${h(x)}>${e(x.txt)}</div>`).join('')}</div>`,
    renvoi: (b) => `<p class="v-renvoi vi"${h({ a: b.a })}>Plus loin : <a href="#/m/${b.vers}">${e(b.titre)}</a></p>`,
    /* L'encart de fin : les leçons qui prolongent l'histoire, chacune annoncée par un de ses moments. */
    plusloin: (b) => `<div class="v-plusloin">${b.items.map((x) => `<a class="vi n-${x.c}" href="#/m/${x.vers}"${h(x)}>${neon(x.g, x.c)}<span>${e(x.quoi)}</span><b>${e(x.titre)}</b></a>`).join('')}</div>`,
    /* La fin, la même pour toutes les leçons : les rideaux se ferment sur la dernière image. La réplique est celle du scénario ; sans réplique, ils restent nus. */
    rideau: (b) => `<div class="v-rideau vi"${h({ a: b.a })}><u></u><i></i><i></i><s></s>${b.txt ? `<p>${e(b.txt)}</p>` : ''}</div>`,
  };
  /* Les personnages d'un plan (tools/casting.mjs) : l'un à gauche, l'autre à droite, chacun entre quand la voix parle de lui. */
  const T = globalThis.TABLEAU;
  const acteurs = (p) => (p.qui || []).map((x, k) => { const [nom, role] = x.nom ? [x.nom] : T.NOMS[x.o]; return `<div class="v-acteur ${x.cote} o-${x.o}" style="--k:${k + 1}" data-de="${x.a}" data-fin="${x.fin ?? 1e6}" data-dits="${(x.dits || []).join(' ')}"${x.voix ? ` data-voix="${x.voix.join(' ')}"` : ''}>${T.QUI[x.o](x)}<p><b>${nom}</b>${role ? `<i>, </i><span>${role}</span>` : ''}</p></div>`; }).join('');
  const dessine = (p) => p.blocs.map((b) => `<div class="vb" data-de="${b.a ?? p.t}"${b.fin == null ? '' : ` data-fin="${b.fin}"`}>${BLOCS[b.t]({ ...b, a: b.a ?? p.t, items: b.items?.map((x) => ({ ...x, a: x.a ?? b.a ?? p.t })) })}</div>`).join('');

  /* Sans voix enregistrée (V.audio nul), une horloge tient la place du son et répond comme lui. */
  class Horloge extends EventTarget {
    constructor(fin) { super(); this.fin = fin; this.t = 0; this.de = 0; this.v = 1; this.paused = true; this.readyState = 4; this.src = 'horloge'; }
    get currentTime() { return this.paused ? this.t : Math.min(this.fin, this.t + ((performance.now() - this.de) / 1000) * this.v); }
    set currentTime(t) { this.t = t; this.de = performance.now(); this.arme(); }
    get playbackRate() { return this.v; }
    set playbackRate(v) { const t = this.currentTime; this.v = v; this.currentTime = t; }
    arme() { clearTimeout(this.bout); if (!this.paused) this.bout = setTimeout(() => { this.pause(); this.t = this.fin; this.dispatchEvent(new Event('ended')); }, Math.max(0, (this.fin - this.t) / this.v) * 1000); }
    async play() { if (!this.paused) return; if (this.t >= this.fin) this.t = 0; this.paused = false; this.currentTime = this.t; this.dispatchEvent(new Event('play')); }
    pause() { if (this.paused) return; this.t = this.currentTime; this.paused = true; clearTimeout(this.bout); this.dispatchEvent(new Event('pause')); }
    load() {} removeAttribute() {}
  }

  /* Le nom de chaque voix dans les sous-titres. */
  const DIT = { virginie: 'Virginie', albert: 'Albert', leon: 'Léon', claude: 'Claude', client: 'Le client', cliente: 'La cliente', voleur: 'L’inconnu', chef: 'Le chef', auditeur: 'L’auditeur', juriste: 'Le juriste' };
  function monte(el, V, { mur, vitesse = 1, choisit, volume = 1, choisitVol, sousTitres = false, choisitST, lance, suites = [], titre = 'La leçon en vidéo', reprise = 0, retient } = {}) {
    const fini = V.duree, affiche = V.plans[1] ? V.plans[1].t - 0.05 : fini;
    /* Un film sur mesure (films.js) remplace les images du scénario, sauf les rideaux de fin. */
    const FM = V.film && globalThis.FILM?.a(V.film) ? V.film : null, rideau = (p) => p.blocs[0].t === 'rideau';
    el.innerHTML = `<div class="vp affiche" data-sfx="none" tabindex="0" role="group" aria-label="${e(titre)}">
      <div class="v-ecran"><div class="v-toile"><canvas class="v-mur"></canvas><div class="v-pluie" aria-hidden="true"></div>${FM ? '<div class="v-film" aria-hidden="true"></div>' : ''}${!FM && V.plans.some((p) => p.fond) ? `<div class="v-fond" aria-hidden="true">${[...new Set(V.plans.map((p) => p.fond).filter(Boolean))].map((d) => `<div data-decor="${d}">${T.fond(d)}</div>`).join('')}</div>` : ''}<p class="v-chap" aria-hidden="true"${V.plans[0].mot ? ' hidden' : ''}></p>${V.plans[0].mot ? `<div class="v-mots" aria-hidden="true"><div>${V.plans.filter((p) => p.mot).map((p) => `<button type="button" tabindex="-1" data-t="${p.t}">${e(p.mot)}</button>`).join('')}</div></div>` : ''}${V.plans.map((p) => (FM && !rideau(p) ? '<div class="v-plan"></div>' : `<div class="v-plan${p.fond ? ' v-scene' : ''}${['g', 'd'].map((c) => (p.qui?.some((x) => x.cote === c) ? ' a-' + c : '')).join('')}">${dessine(p)}</div>${p.qui?.length ? `<div class="v-qui">${acteurs(p)}</div>` : ''}`)).join('')}</div>
        <button class="v-go"><i>${ICO.joue}</i><span>${e(titre)} <b>${mmss(fini)}</b></span></button>
        <div class="v-apres" hidden>${suites.length ? `<button class="btn pri v-une" data-suite="0">${ICO.lampe}<span></span></button>` : ''}<div class="v-autres">${suites.slice(1).map(([nom], k) => `<button class="btn" data-suite="${k + 1}">${e(nom)}</button>`).join('')}<button class="btn" data-v="revoir">Revoir</button></div></div></div>
      <p class="v-msg" role="status" hidden></p><p class="v-st"></p>
      <div class="v-barre"><button class="v-pp" aria-label="Lire">${ICO.joue}</button><span class="v-temps">0:00</span>
        <span class="v-ligne"><input type="range" min="0" max="${fini}" step="0.1" value="0" aria-label="Avancer dans la vidéo">${V.plans.slice(1).map((p) => `<i style="left:${(p.t / fini) * 100}%"></i>`).join('')}</span>
        <span class="v-vit" role="group" aria-label="Vitesse de lecture">${VITESSES.map((v) => `<button data-vit="${v}" aria-pressed="false">×${virgule(v)}</button>`).join('')}</span>
        ${V.audio ? `<span class="v-vol"><button aria-label="Couper le son"></button><span><input type="range" min="0" max="1" step="0.05" aria-label="Volume"></span></span>` : ''}<button class="v-cc" aria-pressed="false" aria-label="Sous-titres" title="Sous-titres">ST</button><button class="v-plein" aria-label="Plein écran">${ICO.plein}</button></div></div>
      ${V.voix ? `<p class="v-credit">${e(V.voix)}</p>` : ''}`;
    const $ = (s) => el.querySelector(s), tous = (s, r = el) => [...r.querySelectorAll(s)];
    const vp = $('.vp'), ecran = $('.v-ecran'), toile = $('.v-toile'), cv = $('.v-mur'), st = $('.v-st'), msg = $('.v-msg'), chap = $('.v-chap'), go = $('.v-go'), apres = $('.v-apres'), pp = $('.v-pp'), temps = $('.v-temps'), curseur = $('.v-ligne input'), muet = !V.audio, son = muet ? new Horloge(fini) : new Audio();
    const plans = tous('.v-plan').map((n) => ({ n, blocs: tous('.vb', n).map((x) => ({ x, de: +x.dataset.de, fin: x.dataset.fin == null ? Infinity : +x.dataset.fin })), pieces: tous('.vi,[data-remplit]', n).map((x) => ({ x, a: +(x.dataset.a ?? 0), on: +(x.dataset.on ?? Infinity), mal: +(x.dataset.mal ?? Infinity), barre: +(x.dataset.barre ?? Infinity), pile: x.dataset.remplit == null ? null : [+x.dataset.remplit, +x.dataset.rot] })) }));
    const fonds = tous('.v-fond>div'), ecrit = (b) => ['gros', 'terme', 'pastilles'].includes(b.t);
    plans.forEach((p, k) => { const q = p.n.nextElementSibling, V1 = V.plans[k]; p.qui = q?.classList.contains('v-qui') ? q : null; p.souci = V1.souci || [];
      p.acteurs = p.qui ? [...p.qui.children].map((x) => ({ x, de: +x.dataset.de, fin: +x.dataset.fin, dits: x.dataset.dits ? x.dataset.dits.split(' ').map(Number) : [] })) : [];
      p.gestes = [...new Set(p.pieces.filter((x) => !x.x.closest('.v-gros')).map((x) => x.a))]; p.legers = V1.blocs.map(ecrit); });
    const film = FM ? globalThis.FILM.monte($('.v-film'), FM, V) : null; let dernier = null;
    if (film) vp.dataset.film = FM;
    /* Ceux qui parlent avec leur propre voix : leurs répliques, [début, fin] en secondes. Bonshommes sur le côté et scènes dessinées. */
    const parleurs = tous('[data-voix]').map((x) => ({ x, v: x.dataset.voix.split(' ').map((y) => y.split(',').map(Number)) }));
    let cur = -1, phrase = -2, image = 0, pret = null, url = null, vit = VITESSES.includes(vitesse) ? vitesse : 1, voulu = 0, verrou = null, mort = false, forme = '';

    /* L'image à l'instant t. Sous les rideaux, le dernier plan reste en place. */
    const N_PLANS = V.plans.length - (V.plans.at(-1).blocs[0].t === 'rideau' ? 1 : 0);
    function montre(t) {
      let k = 0; while (V.plans[k + 1] && V.plans[k + 1].t <= t) k++;
      if (k !== cur) { const f = V.plans[Math.min(k, N_PLANS - 1)].fond; fonds.forEach((x) => x.classList.toggle('la', x.dataset.decor === f)); plans.forEach((p, i) => p.qui?.classList.toggle('la', i === k || (k === N_PLANS && i === k - 1))); cur = k; plans.forEach((p, i) => p.n.classList.toggle('la', i === k || (k === N_PLANS && i === k - 1))); chap.textContent = k < N_PLANS ? `${k + 1} / ${N_PLANS} · ${V.plans[k].titre}` : ''; defile(); }
      if (k === N_PLANS) image1(plans[k - 1], V.plans[k].t - 0.02);
      image1(plans[k], t);
      for (const p of parleurs) p.x.classList.toggle('voix', p.v.some(([a, b]) => t >= a && t < b));
      dernier = t; if (film && forme) film.montre(k === N_PLANS ? V.plans[k].t - 0.02 : t, Math.min(k, N_PLANS - 1), forme);
      let s = -1; while (V.sous[s + 1] && V.sous[s + 1][0] <= t) s++;
      if (s !== phrase) { phrase = s; const q = s < 0 ? null : V.sous[s]; st.textContent = q ? q[1] : ''; if (q?.[2]) { const b = document.createElement('b'); b.className = 'de-' + q[2]; b.textContent = DIT[q[2]] + ' : '; st.prepend(b); } }
    }
    /* L'en-tête : un mot par partie, la bande glisse pour garder au centre celui de la partie en cours. */
    const bande = $('.v-mots>div'), motsT = bande ? [...bande.children] : [];
    function defile() { if (!bande) return; const k = Math.max(0, Math.min(cur, motsT.length - 1)), m = motsT[k]; motsT.forEach((x, i) => { x.classList.toggle('ici', i === k); x.classList.toggle('vu', i < k); }); bande.parentNode.classList.toggle('fini', cur >= motsT.length); bande.style.transform = `translateX(${-(m.offsetLeft + m.offsetWidth / 2)}px)`; }
    function image1(plan, t) {
      for (const b of plan.blocs) b.x.classList.toggle('la', t >= b.de && t < b.fin);
      if (plan.n.classList.contains('v-scene')) {
        /* Une phrase seule : la scène s'éclaire et les personnages viennent devant. Sinon ils se rangent sur le côté et montrent ce qui arrive. */
        const cle = plan.blocs.map((b, i) => (t >= b.de && t < b.fin ? i : '')).join(), seul = plan.blocs.every((b, i) => plan.legers[i] || !(t >= b.de && t < b.fin)); if (cle !== plan.cle || forme !== plan.forme) { plan.cle = cle; plan.forme = forme; plan.n.classList.toggle('seul', seul); plan.qui?.classList.toggle('seul', seul); $('.v-fond').classList.toggle('clair', seul); ajuste(plan, seul); }
        const montre = !seul && plan.gestes.some((g) => t >= g && t < g + 1.9), souci = plan.souci.some(([a, b]) => t >= a && t < b);
        for (const q of plan.acteurs) { const c = q.x.classList; c.toggle('in', t >= q.de && t < q.fin); c.toggle('parle', q.dits.some((d) => t >= d && t < d + 1.7)); c.toggle('montre', montre); c.toggle('souci', souci); }
      } else $('.v-fond')?.classList.remove('clair');
      for (const p of plan.pieces) {
        const c = p.x.classList;
        if (p.pile) { const [de, au] = p.pile, q = t < de ? 8 : 8 + Math.round(52 * Math.min(1, (t - de) / Math.max(1, au - de))); [...p.x.children].forEach((i, n) => i.classList.toggle('plein', n < q)); c.toggle('mal', t >= p.mal); continue; }
        c.toggle('in', t >= p.a); c.toggle('lit', t >= p.on); c.toggle('mal', t >= p.mal); c.toggle('barre', t >= p.barre);
      }
    }
    /* Le contenu tient toujours dans la place que laissent les personnages : debout, ils rapetissent d'abord, puis le contenu. */
    function ajuste(plan, seul) {
      const n = plan.n, [W, H] = TAILLE[forme || 'paysage'], L = [...n.children].filter((x) => x.classList.contains('la')); n.style.removeProperty('--z'); n.style.removeProperty('--bas'); if (!L.length || !n.offsetHeight) return;
      const mesure = () => L.reduce((s, x) => s + x.offsetHeight, 0) + (forme === 'portrait' ? 16 : 26) * (L.length - 1), large = () => Math.max(1, ...L.map((x) => x.scrollWidth / Math.max(1, x.clientWidth)));
      let dispo = n.clientHeight; if (forme === 'portrait' && plan.qui) { const reste = H - 60 - mesure() - 14, l = Math.max(60, Math.min(seul ? 200 : 150, reste / 1.62)); plan.qui.style.setProperty('--q', l + 'px'); n.style.setProperty('--bas', l * 1.5 + 34 + 'px'); dispo = n.clientHeight; }
      for (let k = 0, z = 1; k < 4; k++) { const trop = Math.max(mesure() / dispo * z, large()); if (k ? mesure() * z <= dispo + 1 && large() <= 1.004 : trop <= 1.004) break; z = Math.max(0.5, k ? z * 0.95 : z / trop); n.style.setProperty('--z', z.toFixed(3)); }
    }
    /* La barre et le compteur suivent au dixième de seconde, le pas du curseur : les réécrire à chaque image remettait la page en page soixante fois par seconde. */
    let dixieme = -1; const heure = (t) => { const d = Math.round(t * 10); if (d === dixieme) return; dixieme = d; const x = `${mmss(t)} / ${mmss(fini)}`; if (temps.textContent !== x) temps.textContent = x; curseur.value = t; curseur.style.setProperty('--p', `${(t / fini) * 100}%`); };
    /* Le bruit des rideaux : un seul fichier pour toutes les leçons, lancé quand la lecture arrive à la fin. Le premier appui le déverrouille sur téléphone. */
    const T_RIDEAU = N_PLANS < V.plans.length ? V.plans[N_PLANS].t : Infinity; let drap = null, avant = 0;
    const prepare = () => { if (drap || T_RIDEAU === Infinity) return; drap = new Audio('videos/rideau.mp3'); drap.volume = son.volume ?? volume; drap.muted = true; drap.play().then(() => { drap.pause(); drap.currentTime = 0; drap.muted = false; }).catch(() => { drap.muted = false; }); };
    const froisse = (t) => { if (drap && avant < T_RIDEAU && t >= T_RIDEAU && t - avant < 1.5) { drap.currentTime = 0; drap.play().catch(() => {}); } avant = t; };
    const tourne = () => { if (mort || son.paused) return; froisse(son.currentTime); montre(son.currentTime); heure(son.currentTime); image = requestAnimationFrame(tourne); };

    /* La taille : une toile de taille fixe, mise à l'échelle. Debout sur un téléphone, couchée ailleurs. */
    function cadre() {
      if (mort) return; const plein = document.fullscreenElement === vp, larg = plein ? vp.clientWidth : ecran.clientWidth; if (!larg) return;
      const haut = plein ? vp.clientHeight - st.offsetHeight - $('.v-barre').offsetHeight : Infinity, f = (plein ? larg / haut < 0.95 : larg < 600) ? 'portrait' : 'paysage', [W, H] = TAILLE[f], z = Math.min(larg / W, plein ? haut / H : f === 'portrait' ? Math.max(360, innerHeight - (st.hidden ? 250 : 332)) / H : /* Téléphone en paysage : l'image et ses commandes tiennent ensemble à l'écran. */ innerHeight < 500 ? Math.max(200, innerHeight - (st.hidden ? 76 : 140)) / H : Infinity);
      toile.style.width = W + 'px'; toile.style.height = H + 'px'; toile.style.transform = `translateX(${(larg - W * z) / 2}px) scale(${z})`; toile.style.setProperty('--v-marge', (larg - W * z) / 2 / z + 'px'); ecran.style.height = H * z + 'px';
      if (f !== forme) { forme = f; vp.dataset.forme = f; defile(); cv.width = W * 2; cv.height = H * 2; mur?.(cv, { W, H, sol: H * 0.88, T: 80, B: {}, tel: f === 'portrait' }, 2); if (film && dernier != null) montre(dernier); }
    }
    const ro = new ResizeObserver(cadre); ro.observe(ecran); ro.observe(vp);

    const dit = (x) => { msg.textContent = x; msg.hidden = !x; };
    /* Le son n'est chargé qu'à la première lecture, en entier : on peut alors avancer n'importe où, et il reste disponible sans réseau. */
    const charge = () => (pret ??= muet ? Promise.resolve() : fetch(V.audio).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => (url = URL.createObjectURL(b))).catch(() => V.audio).then((src) => new Promise((ok) => {
      if (mort) return ok(); son.preload = 'auto'; son.addEventListener('loadedmetadata', () => { son.currentTime = voulu; ok(); }, { once: true }); son.addEventListener('error', () => { dit('La voix n’a pas pu être chargée. Vérifie le réseau, puis relance.'); pret = null; ok(); }, { once: true }); son.src = src; son.defaultPlaybackRate = son.playbackRate = vit; son.load();
    })));
    async function lit() {
      vp.classList.remove('affiche'); prepare(); lance?.(); go.hidden = true; apres.hidden = true;
      /* Sur un petit écran, le lecteur entier vient sous la barre du haut. */
      const r = el.getBoundingClientRect(); if (!document.fullscreenElement && (r.bottom > innerHeight - 70 || r.top < 0)) el.scrollIntoView(); if (!muet) dit('La voix arrive…'); await charge(); if (mort) return; if (pret) dit('');
      son.preservesPitch = true; son.playbackRate = vit; try { await son.play(); } catch { go.hidden = false; }
    }
    const pause = () => son.pause();
    const bascule = () => (son.paused || !son.src ? lit() : pause());
    /* D'une partie à l'autre : on touche son nom dans le bandeau, ou Page préc. et Page suiv. */
    const aller = (t) => { vers(t + 0.01); if (son.paused) lit(); }, voisine = (s) => { const t = son.src ? son.currentTime : voulu, i = V.plans.findLastIndex((p) => p.t <= t + 0.05), p = V.plans[Math.max(0, Math.min(V.plans.length - 1, i + (s < 0 && t - V.plans[i].t > 3 ? 0 : s)))]; aller(p.t); };
    const vers = (t) => { vp.classList.remove('affiche'); drap?.pause(); avant = t; voulu = Math.max(0, Math.min(fini - 0.05, t)); if (son.readyState) son.currentTime = voulu; go.hidden = true; apres.hidden = true; montre(voulu); heure(voulu); };
    const etat = () => { const joue = !son.paused; vp.classList.toggle('joue', joue); pp.innerHTML = joue ? ICO.pause : ICO.joue; pp.setAttribute('aria-label', joue ? 'Pause' : 'Lire'); cancelAnimationFrame(image); if (joue) { tourne(); navigator.wakeLock?.request('screen').then((v) => { verrou = v; }).catch(() => {}); } else { verrou?.release().catch(() => {}); verrou = null; } };
    son.addEventListener('play', etat); son.addEventListener('pause', etat);
    /* Où l'on en est, gardé toutes les quelques secondes pour reprendre là une prochaine fois ; rien au tout début ni à la fin. */
    let garde = 0; const marque = () => { if (!son.src) return; const t = son.currentTime; garde = t; retient?.(t > 8 && t < fini - 15 ? Math.round(t) : 0); };
    son.addEventListener('timeupdate', () => { if (Math.abs(son.currentTime - garde) > 5) marque(); if (document.hidden) return; montre(son.currentTime); heure(son.currentTime); });
    son.addEventListener('pause', marque);
    son.addEventListener('ended', () => { nomme(); apres.hidden = false; montre(fini); heure(fini); retient?.(0); });
    /* Le bouton du milieu peut changer de nom entre le début et la fin de la vidéo : son nom est alors une fonction. */
    const nomme = () => { const x = $('.v-une span'), n = suites[0]?.[0]; if (x) x.textContent = typeof n === 'function' ? n() : n; }; nomme();
    const regle = (v) => { vit = v; son.defaultPlaybackRate = son.playbackRate = v; tous('[data-vit]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.vit === v)); };

    go.onclick = lit; pp.onclick = bascule; toile.onclick = (ev) => { const b = ev.target.closest('.v-mots button'); if (b) return aller(+b.dataset.t); if (!ev.target.closest('a')) bascule(); };
    curseur.oninput = () => vers(+curseur.value);
    /* Le volume : un haut-parleur dans la barre, la réglette s'ouvre au-dessus au survol, sans rien agrandir. Un clic coupe le son. Au doigt, les touches du téléphone suffisent : il est caché. */
    const vol = $('.v-vol'); let fort = volume || 1;
    const sonne = (x) => { son.volume = x; if (drap) drap.volume = x; const b = $('.v-vol button'), r = $('.v-vol input'); r.value = x; r.style.setProperty('--p', x * 100 + '%'); b.innerHTML = x ? (x < 0.5 ? ICO.bas : ICO.haut) : ICO.muet; b.setAttribute('aria-label', x ? 'Couper le son' : 'Remettre le son'); };
    if (vol) { sonne(volume); $('.v-vol input').oninput = (ev) => { const x = +ev.target.value; if (x) fort = x; sonne(x); choisitVol?.(x); }; $('.v-vol button').onclick = () => { const x = son.volume ? 0 : fort; sonne(x); choisitVol?.(x); }; }
    tous('[data-vit]').forEach((b) => { b.onclick = () => { regle(+b.dataset.vit); choisit?.(vit); }; });
    const cc = $('.v-cc'), titres = (oui) => { cc.setAttribute('aria-pressed', oui); st.hidden = !oui; };
    cc.onclick = () => { const oui = cc.getAttribute('aria-pressed') !== 'true'; titres(oui); if (!muet) choisitST?.(oui); cadre(); };
    const plein = $('.v-plein'); plein.hidden = !vp.requestFullscreen; plein.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : vp.requestFullscreen()).catch?.(() => {});
    const change = () => setTimeout(cadre, 60); document.addEventListener('fullscreenchange', change);
    $('[data-v=revoir]').onclick = () => { vers(0); lit(); };
    tous('[data-suite]').forEach((b) => { b.onclick = async () => { if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); suites[+b.dataset.suite][1](); }; });
    vp.addEventListener('keydown', (ev) => { if (ev.target.closest('button,input') && ev.key === ' ') return; const k = ev.key; if (k === ' ' || k === 'k') bascule(); else if (ev.target.closest('.v-vol')) return; else if (k === 'ArrowRight' && ev.target !== curseur) vers((son.currentTime || voulu) + 5); else if (k === 'ArrowLeft' && ev.target !== curseur) vers((son.currentTime || voulu) - 5); else if (k === 'PageDown' || k === 'PageUp') voisine(k === 'PageDown' ? 1 : -1); else return; ev.preventDefault(); });
    const revient = () => { if (document.hidden && muet) pause(); else if (!document.hidden && !son.paused) etat(); }; document.addEventListener('visibilitychange', revient);

    regle(vit); titres(sousTitres || muet); cadre(); montre(affiche); document.fonts?.ready.then(() => { if (!mort) defile(); }); st.textContent = ''; phrase = -2; heure(0);
    /* Les sous-titres ne doivent rien déplacer : ce qu'ils ajoutent à la vidéo est repris sur la marge basse du décor.
       On la mesure avec et sans (sur téléphone, l'image rétrécit aussi), dans la même image : rien ne clignote. */
    const decor = el.closest('.decor,.ambiance');
    if (decor) new ResizeObserver(() => {
      if (document.fullscreenElement) return;
      let ajout = 0;
      if (!st.hidden) { const avec = el.getBoundingClientRect().height; st.hidden = true; cadre(); ajout = avec - el.getBoundingClientRect().height; st.hidden = false; cadre(); }
      decor.style.setProperty('--st', ajout + 'px');
    }).observe(el);
    if (reprise > 8 && reprise < fini - 15) {
      voulu = avant = reprise; montre(reprise); heure(reprise); go.querySelector('span').innerHTML = `Reprendre <b>${mmss(reprise)}</b>`;
      const zero = document.createElement('button'); zero.className = 'btn sm v-zero'; zero.textContent = 'Depuis le début'; go.after(zero);
      zero.onclick = () => { voulu = avant = 0; zero.remove(); retient?.(0); vers(0); lit(); }; go.addEventListener('click', () => zero.remove(), { once: true }); pp.addEventListener('click', () => zero.remove(), { once: true });
    }
    return { pause, va: vers, aller, arrete() { marque(); mort = true; pause(); drap?.pause(); cancelAnimationFrame(image); ro.disconnect(); document.removeEventListener('fullscreenchange', change); document.removeEventListener('visibilitychange', revient); verrou?.release().catch(() => {}); son.removeAttribute('src'); son.load(); if (url) URL.revokeObjectURL(url); } };
  }
  return { monte };
})();
