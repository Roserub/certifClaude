/* Films sur mesure (src/films/) : des leçons en vidéo dessinées en SVG dans la direction artistique de leur page.
   La page ne porte que ce moteur : le dessin d'un film arrive avec sa leçon (donnees/m-<id>.js), où le build le range dans FILM_ATTENTE.
   Comme le lecteur (video.js), rien n'est filmé : à chaque instant, l'image est recalculée à partir de l'heure du son.
   Les heures viennent de repères nommés (content/films/<id>.json), résolus par tools/videos.mjs : si le texte dit change,
   seuls ces bouts de phrase sont à replacer. Les scènes sont rangées par titre de plan.
   Un élément animé porte data-fx (son entrée, à l'heure data-a ; il sort à data-z) ou data-amb (son mouvement continu). */
globalThis.FILM = (() => {
  const O = '#1a0b2e', SVG = 'http://www.w3.org/2000/svg';
  const n = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/ (?=[:;?!»%€$])|(?<=«) |(?<=\d) (?=\d{3})/g, '\u00a0').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const E = {
    lin: (x) => x, out: (x) => 1 - (1 - x) ** 3, in: (x) => x ** 3,
    io: (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2),
    back: (x) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2,
    bounce: (x) => { const k = 7.5625, d = 2.75; if (x < 1 / d) return k * x * x; if (x < 2 / d) return k * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return k * (x -= 2.25 / d) * x + 0.9375; return k * (x -= 2.625 / d) * x + 0.984375; },
  };
  /* Avancement de 0 à 1 entre l'heure a et a + d. */
  const pr = (t, a, d = 0.6, f = E.out) => f(cl((t - a) / d));
  const lerp = (a, b, p) => a + (b - a) * p;
  const des = (g) => () => (g = (g * 16807) % 2147483647) / 2147483647;

  /* ---------- Les formes ---------- */
  const R = (x, y, l, h, f, p = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, l))}" height="${n(Math.max(0, h))}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${f}" ${p}/>`;
  const EL = (x, y, rx, ry, f, p = '') => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" ${p}/>`;
  const F = (d, f, p = '') => `<path d="${d}" fill="${f}" ${p}/>`;
  const L = (d, c, e, p = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${p}/>`;
  const G = (x, y, corps, p = '') => `<g transform="translate(${n(x)} ${n(y)})" ${p}>${corps}</g>`;
  const K = (x, y, s, corps, rot = 0) => `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${n(rot)})` : ''} scale(${s})">${corps}</g>`;
  const many = (q, f) => Array.from({ length: q }, (_, i) => f(i)).join('');
  const ct = (e = 3) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round"`;
  /* Du texte ; « | » passe à la ligne. « max » : largeur à ne pas dépasser, le corps est réduit s'il le faut. */
  const T = (x, y, txt, o = {}) => {
    const { s = 22, f = '#fff', w = 800, a = 'middle', lh = 1.2, max, p = '' } = o;
    return String(txt).split('|').map((l, i) => `<text x="${n(x)}" y="${n(y + i * s * lh)}" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="${a}"${max ? ` data-max="${max}"` : ''} ${p}>${esc(l)}</text>`).join('');
  };

  /* ---------- Les mouvements ---------- */
  /* Un élément qui entre à l'heure a : dessiné autour de (0,0), posé en (x,y). */
  const IN = (x, y, a, corps, fx = 'pop', o = {}) => `<g transform="translate(${n(x)} ${n(y)})"><g data-fx="${fx}" data-a="${a}"${o.d ? ` data-d="${o.d}"` : ''}${o.z != null ? ` data-z="${o.z}"` : ''}>${corps}</g></g>`;
  /* Un mouvement continu : bob (monte et descend), sway (balance), pulse, flick (clignote), spin, dash (pointillés qui courent), drift. */
  const AMB = (kind, m, p, corps, ph = 0) => `<g data-amb="${kind}" data-m="${m}" data-p="${p}" data-ph="${ph}">${corps}</g>`;
  /* Un trait qui se dessine entre a et a + d. */
  const DRAW = (d, c, e, a, dur = 1, p = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" data-fx="draw" data-a="${a}" data-d="${dur}" ${p}/>`;

  function applique(el, t) {
    const { fx } = el.dataset, a = +el.dataset.a, d = +el.dataset.d || 0.55, z = el.dataset.z == null ? Infinity : +el.dataset.z;
    const p = cl((t - a) / d), q = cl((t - z) / 0.35);
    let tr = '', op = p > 0 ? 1 : 0;
    switch (fx) {
      case 'pop': tr = `scale(${(0.35 + 0.65 * E.back(p)).toFixed(3)})`; op = cl(p * 2.5); break;
      case 'rise': tr = `translate(0 ${n((1 - E.out(p)) * 34)})`; op = cl(p * 2); break;
      case 'drop': tr = `translate(0 ${n(-(1 - E.bounce(p)) * 190)})`; op = cl(p * 5); break;
      case 'gauche': tr = `translate(${n(-(1 - E.out(p)) * 520)} 0)`; break;
      case 'droite': tr = `translate(${n((1 - E.out(p)) * 520)} 0)`; break;
      case 'haut': tr = `translate(0 ${n(-(1 - E.out(p)) * 420)})`; break;
      case 'fade': op = p; break;
      case 'stamp': tr = `scale(${(1 + 1.5 * (1 - E.out(p))).toFixed(3)})`; op = cl(p * 1.6); break;
      case 'etire': tr = `scale(${E.out(p).toFixed(3)} 1)`; break;
      case 'leve': tr = `scale(1 ${E.back(p).toFixed(3)})`; break;
      case 'draw': el.style.strokeDashoffset = (1 - E.io(p)).toFixed(4); break;
      default: break;
    }
    if (fx !== 'draw') el.setAttribute('transform', tr);
    el.style.opacity = (op * (1 - q)).toFixed(3);
  }
  function continu(el, t) {
    const { amb } = el.dataset, m = +el.dataset.m, per = +el.dataset.p || 2, v = (t / per + +el.dataset.ph) * Math.PI * 2;
    if (amb === 'bob') el.setAttribute('transform', `translate(0 ${n(Math.sin(v) * m)})`);
    else if (amb === 'sway') el.setAttribute('transform', `rotate(${n(Math.sin(v) * m)})`);
    else if (amb === 'pulse') el.setAttribute('transform', `scale(${(1 + Math.sin(v) * m).toFixed(3)})`);
    else if (amb === 'flick') el.style.opacity = (1 - m * Math.max(0, Math.sin(v) * Math.sin(v * 2.7))).toFixed(3);
    else if (amb === 'spin') el.setAttribute('transform', `rotate(${n((t * m) % 360)})`);
    else if (amb === 'dash') el.style.strokeDashoffset = n(-t * m);
    else if (amb === 'drift') el.setAttribute('transform', `translate(${n((((t * m + +el.dataset.ph * per) % per) + per) % per - per / 2)} 0)`);
  }

  /* ---------- Les pièces communes ---------- */
  /* Un personnage du Raclette Palace (tableau.js), les pieds en (0,0). Quand il parle (plan.parle), sa bouche bouge. */
  const perso = (qui, h, o = {}) => { const w = (h * 2) / 3; return `<g class="f-qui" data-qui="${qui}">${globalThis.TABLEAU.QUI[qui](o).replace('<svg class="', `<svg x="${n(-w / 2)}" y="${n(-h)}" width="${n(w)}" height="${n(h)}" class="`)}</g>`; };
  /* Son nom sur une plaque. */
  const plaque = (nom, role, s = 19) => { const txt = role ? `${nom}, ${role}` : nom, l = txt.length * s * 0.52 + 24; return R(-l / 2, -s * 0.95, l, s * 1.5, '#1b0d38', `rx="9" stroke="#ffc83d" stroke-width="2"`) + T(0, s * 0.18, txt, { s, w: 700, f: '#ecdcf5', max: l - 14 }); };
  /* Un texte en néon. */
  /* Un grand titre lumineux. La lueur reste dehors : la lettre a sa couleur pleine et un contour sombre, pour se lire sur tout fond. */
  const clair = (c) => {
    const m = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(c); if (!m) return '#fffdf6';
    const h = m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1], v = [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16));
    const l = (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255, q = l < 0.66 ? (0.66 - l) / (1 - l) : 0;
    return '#' + v.map((x) => Math.round(x + (255 - x) * q).toString(16).padStart(2, '0')).join('');
  };
  const neon = (x, y, txt, s, c, o = {}) => T(x, y, txt, { ...o, s, f: 'none', p: `stroke="${c}" stroke-width="${n(s * 0.34)}" stroke-linejoin="round" opacity=".2"` }) + T(x, y, txt, { ...o, s, f: '#150a2c', p: `stroke="#150a2c" stroke-width="${n(s * 0.19)}" stroke-linejoin="round"` }) + T(x, y, txt, { ...o, s, f: clair(c) });
  /* Une étiquette arrondie, centrée. */
  const chip = (txt, c, s = 20, o = {}) => { const lignes = String(txt).split('|'), l = o.l || Math.max(...lignes.map((x) => x.length)) * s * 0.54 + 30, h = lignes.length * s * 1.18 + s * 0.7; return R(-l / 2, -h / 2, l, h, o.fond || '#160a30', `rx="${o.rx ?? Math.min(h / 2, 20)}" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.f || '#fff', w: o.w || 750, max: l - 18 }); };
  /* Une bulle de dialogue : le bec en (0,0), le corps au-dessus. « cote » : g ou d. */
  const bulle = (txt, c, cote = 'g', s = 20, o = {}) => {
    const lignes = String(txt).split('|'), l = o.l || Math.max(...lignes.map((x) => x.length)) * s * 0.53 + 30, h = lignes.length * s * 1.18 + s * 0.9, x = cote === 'g' ? -l * 0.2 : -l * 0.8, bas = -18;
    return F(`M${x + 14} ${bas - h}H${x + l - 14}q14 0 14 14V${bas - 14}q0 14-14 14H${cote === 'g' ? 20 : 12}L0 0L${cote === 'g' ? -2 : -20} ${bas}H${x + 14}q-14 0-14-14V${bas - h + 14}q0-14 14-14z`, o.fond || '#fff6e6', `stroke="${c}" stroke-width="3.5" stroke-linejoin="round"`)
      + T(x + l / 2, bas - h + s * 1.25, txt, { s, f: o.f || '#241040', w: 750, max: l - 20 });
  };
  /* Coche verte et croix rouge, comme sur le tableau de la page. */
  const ok = (r = 20) => C(0, 0, r, '#2faa6a', ct(3)) + L(`M${-r * 0.45} ${r * 0.02}l${r * 0.33} ${r * 0.34} ${r * 0.6}-${r * 0.68}`, '#fff', r * 0.24);
  const ko = (r = 20) => C(0, 0, r, '#e83e5c', ct(3)) + L(`M${-r * 0.4} ${-r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}`, '#fff', r * 0.24);
  /* Une pièce d'or. */
  const piece = (r = 14) => C(0, 0, r, '#ffc83d', ct(2.5)) + C(0, 0, r * 0.66, 'none', 'stroke="#c98a16" stroke-width="2"') + T(0, r * 0.4, '€', { s: r * 1.15, f: '#7a4a08', w: 900 });

  /* Celui qui parle sans être dessiné dans la scène paraît dans un médaillon, en bas à gauche : cette place reste libre pendant les répliques. */
  const VOIX = { virginie: ['Virginie', '#ff8ab8'], albert: ['Albert', '#7fe0ae'], leon: ['Léon', '#a9b6ff'], claude: ['Claude', '#ff9f7a'], client: ['Le client', '#7fdcef'], cliente: ['La cliente', '#7fdcef'], voleur: ['L’inconnu', '#ff7d8f'], chef: ['Le chef', '#ffd978'], auditeur: ['L’auditeur', '#ffd978'], juriste: ['Le juriste', '#ffd978'] };
  const medaillon = (qui, role) => { const [nom, c] = VOIX[role] || [role, '#fff'], h = 168;
    return C(0, 0, 54, '#1b0d38', `stroke="${c}" stroke-width="4"`) + `<clipPath id="f-meda"><circle r="52"/></clipPath><g clip-path="url(#f-meda)">${G(0, h * 0.66, perso(qui, h))}</g>` + G(0, 62, chip(nom, c, 19, { fond: '#1b0d38', f: c })); };
  /* Est-il à l'écran : ni effacé, ni sorti du cadre. */
  const visible = (el, haut, cadre) => { for (let e = el; e && e !== haut; e = e.parentNode) if (+(e.style?.opacity || 1) < 0.5) return false; const b = el.getBoundingClientRect(); if (!b.width) return false; const l = Math.min(b.right, cadre.right) - Math.max(b.left, cadre.left), h = Math.min(b.bottom, cadre.bottom) - Math.max(b.top, cadre.top); return l > b.width * 0.6 && h > b.height * 0.5; };

  const films = {};
  /* Les dessins arrivés avec leurs leçons, montés à la première demande. Un film qui casse laisse les autres entiers. */
  const arrivees = () => { while (globalThis.FILM_ATTENTE?.length) { try { globalThis.FILM_ATTENTE.shift()(); } catch (e) { console.error(e); } } };
  const a = (id) => { arrivees(); return !!films[id]; };

  /* La salle d'un film : son fond et les murs d'un plan, sans rien de ce qui entre en scène. Le « Détail » d'une leçon la reprend (detail.js).
     Ses dégradés sont renommés : la vidéo de la même page porte les mêmes noms. */
  function salle(id, V, W, H, suffixe = 's') {
    arrivees(); const Fm = films[id]; if (!Fm) return null;
    const tel = W < H, i = Math.min(1, V.plans.length - 1), p = V.plans[i], nu = (t) => t.replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'");
    const c = { i, k: p.k || {}, blocs: p.blocs, titre: p.titre, t0: p.t, t1: V.plans[i + 1]?.t ?? V.duree, W, H, tel, duree: V.duree, V };
    let html = '';
    try { html += Fm.fond ? `<g>${Fm.fond({ W, H, tel, duree: V.duree, V }).html}</g>` : ''; html += `<g>${Object.entries(Fm.plans).find(([t]) => nu(t) === nu(p.titre))?.[1](c).html || ''}</g>`; } catch (e) { console.error(id, e); }
    const svg = document.createElementNS(SVG, 'svg');
    for (const [a, v] of [['viewBox', `0 0 ${W} ${H}`], ['preserveAspectRatio', 'xMidYMax slice'], ['class', `f-salle f-${id}`], ['aria-hidden', 'true']]) svg.setAttribute(a, v);
    svg.innerHTML = `<defs>${Fm.defs || ''}</defs>${html}`.replace(/(\sid=")([^"]+)"/g, `$1$2-${suffixe}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${suffixe})`);
    svg.querySelectorAll('[data-fx],[data-id],text,.f-qui,a').forEach((x) => x.remove());
    return svg;
  }

  /* ---------- Le lecteur de films ---------- */
  function monte(hote, id, V) {
    arrivees();
    const Fm = films[id];
    let forme = null, W, H, tel, svg, fondG, scenesG, dessusG, voixG, clip, fond = null, dessus = null, dit = '';
    /* Les titres se comparent sans la typographie (espaces insécables, apostrophes). */
    const nu = (t) => t.replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'"), parTitre = Object.fromEntries(Object.entries(Fm.plans).map(([t, f]) => [nu(t), f])), scene_de = (t) => parTitre[nu(t)];
    const scenes = new Map(), lus = (g) => ({ fx: [...g.querySelectorAll('[data-fx]')], amb: [...g.querySelectorAll('[data-amb]')] });
    const ctx = (i) => { const p = V.plans[i]; return { i, k: p.k || {}, blocs: p.blocs, titre: p.titre, t0: p.t, t1: V.plans[i + 1]?.t ?? V.duree, W, H, tel, duree: V.duree, V }; };
    const outils = (g) => { const cache = {}; return (nom) => (cache[nom] ??= g.querySelector(`[data-id="${nom}"]`)); };
    const ajuste = (g) => g.querySelectorAll('text[data-max]').forEach((x) => { const l = x.getComputedTextLength?.() || 0, m = +x.dataset.max; if (l > m) { x.setAttribute('font-size', (+x.getAttribute('font-size') * m / l).toFixed(1)); } });
    const couche = (html) => { const g = document.createElementNS(SVG, 'g'); g.innerHTML = html; return g; };
    function prepare(f) {
      forme = f; tel = f === 'portrait'; [W, H] = tel ? [480, 720] : [960, 540];
      hote.innerHTML = `<svg class="f-svg f-${id}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><defs>${Fm.defs || ''}<clipPath id="f-rideau"><rect x="-200" y="-200" width="${W + 400}" height="${H + 400}"/></clipPath></defs><g></g><g></g><g></g><g></g></svg>`;
      svg = hote.firstChild; [fondG, scenesG, dessusG, voixG] = [...svg.querySelectorAll(':scope>g')]; dit = ''; clip = svg.querySelector('#f-rideau>rect'); scenes.clear();
      const pose = (def, g) => { if (!def) return null; const s = def({ W, H, tel, duree: V.duree, V }); g.innerHTML = s.html; ajuste(g); return { s, ...lus(g), $: outils(g) }; };
      fond = pose(Fm.fond, fondG); dessus = pose(Fm.dessus, dessusG);
    }
    function scene(i) {
      if (!scenes.has(i)) {
        const c = ctx(i), def = scene_de(c.titre); let s = { html: '' }; try { if (def) s = def(c); else if (c.blocs[0].t !== 'rideau') console.error(id, 'plan sans scène :', c.titre); } catch (e) { console.error(id, c.titre, e); }
        const g = couche(s.html);
        scenes.set(i, { g, s, c, neuve: true });
      }
      return scenes.get(i);
    }
    /* Les cartes « Pour aller plus loin » portent la direction artistique de la leçon visée : sa vignette, prise dans son film (src/affiches.js),
       et les couleurs de sa salle. Chaque film garde son décor, son titre et ses entrées : seules les cartes sont redessinées. */
    function cartes(sc) {
      const bloc = sc.c.blocs.find((b) => b.t === 'plusloin'), liens = [...sc.g.querySelectorAll('a[href^="#/m/"]')];
      if (!bloc || !liens.length || !globalThis.AFFICHE) return;
      const deplace = (e) => /translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/.exec(e.getAttribute('transform') || '');
      /* La boîte d'un élément dans le plan, entrées non comprises. */
      const boite = (el) => { const b = el.getBBox(); let x = 0, y = 0; for (let e = el; e && e !== sc.g; e = e.parentNode) { const m = !e.dataset?.fx && deplace(e); if (m) { x += +m[1]; y += +m[2]; } } return { x: x + b.x, y: y + b.y, w: b.width, h: b.height }; };
      const avant = liens.map(boite), haut = Math.min(...avant.map((b) => b.y)), bas = Math.max(...avant.map((b) => b.y + b.h)), nb = liens.length;
      /* Ce que le film posait à côté de chacune de ses cartes, sur sa rangée (cadre de mise en valeur, voyant, place vide), ne tombe plus juste : il part. */
      for (const g of sc.g.querySelectorAll('[data-fx]')) { if (!g.isConnected || g.closest('a') || g.querySelector('a')) continue; const b = boite(g), m = b.y + b.h / 2; if (b.h && m > haut - 10 && avant.some((c) => Math.abs(m - c.y - c.h / 2) < 26)) g.remove(); }
      /* Une carte seule, et celles du téléphone, sont en rangée (image à gauche) ; sur grand écran, trois colonnes. */
      const rangee = tel || nb === 1, ecart = tel ? 14 : 20, cw = tel ? 448 : nb === 1 ? 640 : Math.min(272, (W - 60 - (nb - 1) * ecart) / nb);
      const ch = tel ? Math.max(112, Math.min(128, (bas - haut - (nb - 1) * ecart) / nb)) : nb === 1 ? 164 : Math.round((cw - 14) / 1.6) + 110;
      const total = rangee ? nb * ch + (nb - 1) * ecart : ch, milieu = (haut + bas) / 2;
      const y0 = tel ? Math.max(164, Math.min(milieu - total / 2, H - 150 - total)) : nb === 1 ? milieu - ch / 2 : Math.max(140, Math.min(milieu - ch / 2, 148));
      const mesure = document.createElementNS(SVG, 'text'); mesure.setAttribute('font-weight', '800'); sc.g.append(mesure);
      const coupe = (txt, s, large) => { mesure.setAttribute('font-size', s); const l = ['']; for (const mot of txt.split(' ')) { const essai = l.at(-1) ? `${l.at(-1)} ${mot}` : mot; mesure.textContent = essai; if (l.at(-1) && mesure.getComputedTextLength() > large) l.push(mot); else l[l.length - 1] = essai; } return l; };
      liens.forEach((a, i) => {
        const x = bloc.items.find((q) => `#/m/${q.vers}` === a.getAttribute('href')); if (!x) return;
        const c = AFFICHE.couleurs(x.vers), id = `f-carte-${sc.c.i}-${i}`, o = clair(c.o);
        const iw = rangee ? Math.round((ch - 14) * 1.6) : cw - 14, ih = rangee ? ch - 14 : Math.round(iw / 1.6);
        const tx = rangee ? iw + 22 : cw / 2, large = rangee ? cw - iw - 34 : cw - 22;
        let s = nb === 1 && !tel ? 27 : tel ? 22 : 21, titre = coupe(x.titre, s, large); while (titre.length > 3 && s > 15) titre = coupe(x.titre, --s, large);
        const quoi = coupe(x.quoi || '', 14, large).slice(0, rangee ? 2 : 1), pas = s * 1.16, bloch = quoi.length * 17 + 6 + titre.length * pas;
        const ty = rangee ? (ch - bloch) / 2 : ih + 7 + (ch - ih - 7 - bloch) / 2, ancre = rangee ? 'start' : 'middle';
        const lignes = (l, y, h, taille, f, g) => l.map((t, j) => `<text x="${n(tx)}" y="${n(y + j * h + taille * 0.86)}" text-anchor="${ancre}" font-size="${taille}" font-weight="${g}" fill="${f}">${t.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`).join('');
        const dedans = `<defs><linearGradient id="${id}-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.m}"/><stop offset="1" stop-color="${c.h}"/></linearGradient><clipPath id="${id}-c"><rect x="7" y="7" width="${iw}" height="${ih}" rx="11"/></clipPath></defs>`
          + R(4, 8, cw, ch, '#07030f', 'rx="17" opacity=".5"') + R(0, 0, cw, ch, `url(#${id}-f)`, 'rx="17"')
          + `<image href="${AFFICHE.url(x.vers)}" x="7" y="7" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-c)"/>`
          + R(7, 7, iw, ih, 'none', `rx="11" stroke="${c.o}" stroke-width="1.5" opacity=".7"`) + R(0, 0, cw, ch, 'none', `rx="17" stroke="${o}" stroke-width="3.5"`)
          + lignes(quoi, ty, 17, 14, o, 700) + lignes(titre, ty + quoi.length * 17 + 6, pas, s, '#fffaf0', 800);
        /* La carte se centre là où le film entre la sienne : son entrée se fait sur place. */
        const cx = rangee ? W / 2 : W / 2 + (i - (nb - 1) / 2) * (cw + ecart), cy = rangee ? y0 + i * (ch + ecart) + ch / 2 : y0 + ch / 2;
        let porte = a.parentNode; while (porte !== sc.g && (porte.dataset?.fx || !deplace(porte))) porte = porte.parentNode;
        const seule = porte !== sc.g && porte.querySelectorAll('a').length === 1, b = boite(a);
        let ox = cx, oy = cy;
        if (seule) { const m = deplace(porte); porte.setAttribute('transform', `translate(${n(+m[1] + cx - (b.x + b.w / 2))} ${n(+m[2] + cy - (b.y + b.h / 2))})`); const k = a.getBBox(); ox = k.x + k.width / 2; oy = k.y + k.height / 2; }
        else { const k = a.getBBox(); ox = k.x + k.width / 2 + cx - b.x - b.w / 2; oy = k.y + k.height / 2 + cy - b.y - b.h / 2; }
        a.innerHTML = `<g transform="translate(${n(ox - cw / 2)} ${n(oy - ch / 2)})">${dedans}</g>`;
        /* La carte passe devant les accessoires du film, qui gardent leur place. */
        let tete = a; while (tete.parentNode !== sc.g) tete = tete.parentNode;
        if (tete.querySelectorAll('a').length <= 1) sc.g.append(tete);
      });
      mesure.remove();
    }
    /* Un plan ne s'ouvre pas sur un écran vide : si tout y attend son mot, la première image entre dès l'ouverture. */
    function ouvreSur(sc) {
      const debut = sc.c.t0 + 0.25, R = svg.getBoundingClientRect(), e = R.width / W || 1, L = [];
      for (const x of sc.g.querySelectorAll('rect,circle,ellipse,path,text,line,polygon')) {
        if (x.closest('defs,clipPath')) continue;
        let a = 0, vu = true; const portes = [];
        for (let y = x; y && y !== sc.g; y = y.parentNode) {
          if (y.getAttribute('opacity') === '0' || y.style?.opacity === '0' || (y.dataset?.z != null && +y.dataset.z < debut + 0.1)) vu = false;
          if (y.dataset?.fx) { a = Math.max(a, +y.dataset.a); portes.push(y); }
        }
        if (!vu) continue;
        /* Un fond de plan ou une poussière ne compte pas comme une image. */
        const r = x.getBoundingClientRect(), w = r.width / e, h = r.height / e, x0 = (r.left - R.left) / e, y0 = (r.top - R.top) / e;
        if (w > 20 && h > 10 && w < 0.9 * W && w * h < 0.5 * W * H && x0 < W - 10 && x0 + w > 10 && y0 < H - 10 && y0 + h > 60) L.push({ a, portes });
      }
      const premiere = Math.min(...L.map((x) => x.a));
      if (L.length && premiere > debut + 0.3) for (const x of L) if (x.a < premiere + 0.1) for (const y of x.portes) if (+y.dataset.a > debut) y.dataset.a = debut.toFixed(2);
    }
    function joue(sc, t) {
      if (sc.neuve) {
        cartes(sc); Object.assign(sc, lus(sc.g), { $: outils(sc.g), neuve: false }); ajuste(sc.g);
        /* Les pièces que le plan déplace lui-même sont d'abord mises à leur place de l'ouverture. */
        try { sc.s.tick?.(sc.c.t0 + 0.25, sc.$, sc.c); } catch { /* signalé plus bas */ }
        ouvreSur(sc);
      }
      for (const x of sc.fx) applique(x, t);
      for (const x of sc.amb) continu(x, t);
      try { sc.s.tick?.(t, sc.$, sc.c); } catch (e) { console.error(id, sc.c.titre, e); sc.s.tick = null; }
    }
    /* Qui parle : sa bouche bouge. S'il n'est pas dans la scène, son médaillon entre, et reste tant qu'il enchaîne. */
    function voix(t, k, sc) {
      const L = V.plans[k].parle || [], x = L.find(([de, fin]) => t >= de && t < fin);
      for (const el of sc.g.querySelectorAll('.f-qui')) el.classList.toggle('voix', !!x && el.dataset.qui === x[2]);
      let groupe = null;
      for (const [de, fin, qui, role] of L) { if (groupe && groupe.role === role && de - groupe.fin < 1.2) groupe.fin = fin; else { if (groupe && t < groupe.fin + 0.3) break; if (de > t) break; groupe = { de, fin, qui, role }; } }
      const parle = groupe && t >= groupe.de + 0.5 && t < groupe.fin + 0.3 && ![...sc.g.querySelectorAll(`.f-qui[data-qui="${groupe.qui}"]`)].some((el) => visible(el, sc.g, svg.getBoundingClientRect()));
      if (!parle) { voixG.style.opacity = 0; return; }
      if (dit !== groupe.role) { dit = groupe.role; voixG.innerHTML = `<g transform="translate(${tel ? 70 : 82} ${tel ? 636 : 454})"><g>${medaillon(groupe.qui, groupe.role)}</g></g>`; ajuste(voixG); }
      const p = pr(t, groupe.de + 0.5, 0.35, E.back), q = cl((t - groupe.fin) / 0.3);
      voixG.style.opacity = (cl(p * 2) * (1 - q)).toFixed(3); voixG.firstChild.firstChild.setAttribute('transform', `scale(${(0.5 + 0.5 * p).toFixed(3)})`);
      voixG.querySelector('.f-qui').classList.toggle('voix', !!x);
    }
    function montre(t, k, f) {
      if (f !== forme) prepare(f);
      const t0 = V.plans[k].t, d = Fm.dur || 0.9, p = k ? cl((t - t0) / d) : 1;
      const cur = scene(k), avant = p < 1 ? scene(k - 1) : null;
      const voulu = avant ? [avant.g, cur.g] : [cur.g];
      if (scenesG.childNodes.length !== voulu.length || voulu.some((g, i) => scenesG.childNodes[i] !== g)) scenesG.replaceChildren(...voulu);
      for (const s of [avant, cur]) if (s) for (const a of ['transform', 'clip-path', 'opacity', 'style']) s.g.removeAttribute(a);
      if (avant) joue(avant, t0 - 0.01);
      joue(cur, t);
      Fm.passage?.({ p, k, t, W, H, tel, avant: avant?.g, cur: cur.g, clip, $: dessus?.$ });
      for (const couchee of [fond, dessus]) if (couchee) { for (const x of couchee.fx) applique(x, t); for (const x of couchee.amb) continu(x, t); couchee.s.tick?.(t, couchee.$, { k, p, W, H, tel, V }); }
      voix(t, k, cur);
      /* On ne garde que les voisines : les autres se refont au besoin. */
      for (const i of scenes.keys()) if (Math.abs(i - k) > 1) scenes.delete(i);
    }
    /* Les polices arrivées, les textes trop larges se remesurent. */
    document.fonts?.ready.then(() => { scenes.clear(); forme = null; });
    return { montre };
  }

  const objets = {};

  return { films, objets, monte, salle, a, O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece, esc };
})();
