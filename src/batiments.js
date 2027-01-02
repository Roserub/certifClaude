/* Les bâtiments sur mesure de la ville. Chacun a sa largeur, sa hauteur et son dessin ; ville.js les pose à leur place et leur donne la couleur du ciel.
   On peint en données, comme dans ville.js. Sur « a » : ombre, soleil, reflet du ciel. Sur « e », les lumières : teinte, seuil d'allumage, force.
   Repère de chaque dessin : u vers la droite depuis le bord gauche, v vers le haut depuis le sol. Rien ne doit dépasser de 0 à l, ni de h. */
globalThis.BATIMENTS = (() => {
  const C = (r, g, b) => `rgb(${[r, g, b].map((x) => Math.round(Math.max(0, Math.min(1, x)) * 255)).join()})`;
  /* Teintes des lumières (voir ville.js) : 0 ampoule, 0,2 pêche, 0,4 rose, 0,6 violet, 0,8 turquoise, 0,905 fromage, 0,941 croûte, 0,97 rouge fixe. */
  const JAUNE = 0.905, CROUTE = 0.941, OR = 0.07, ROSE = 0.42, VIOLET = 0.62, TURQ = 0.8, ROUGE = 0.97;
  /* Le doré et le rouge à poser contre une vitre « OR » : la ville lisse les points voisins, teintes comprises, et de JAUNE à OR la lumière passerait
     par toutes les couleurs. Ceux-ci restent tout près. Sur 255, pour tomber juste (voir « teinte » ici et ville.js). */
  const DORE = 20 / 255, BRAISE = 22 / 255;
  /* Tout ce qui n'est pas une fenêtre s'allume dès que le bâtiment a du courant. Sous 0,058, ville.js dessine un néon, sans vacillement. */
  const COURANT = 0.055;
  /* Une veilleuse : allumée même quand le bâtiment est éteint. ville.js la fait alors clignoter un peu. */
  const VEILLE = 0;
  /* Les lettres de l'enseigne, au trait, dans une case de 10 sur 14 : elles ne dépendent d'aucune police à charger. */
  const LETTRES = { R: 'M0 14V0H5.500Q9 0 9 3.800T5.500 7.500H0M5 7.500L9.500 14', A: 'M0 14L5 0L10 14M2 9.500H8', C: 'M9.500 2.500Q8 0 5 0Q0 0 0 7T5 14Q8 14 9.500 11.500', L: 'M1 0V14H9', E: 'M9 0H1V14H9M1 7H7.500', T: 'M0 0H10M5 0V14', P: 'M1 14V0H6Q9.500 0 9.500 4T6 8H1', B: 'M1 0V14H6Q9.500 14 9.500 10.500T6 7H1M1 0H5.500Q8.500 0 8.500 3.500T5.500 7', F: 'M9 0H1V14M1 7H7.500', G: 'M9.500 2.500Q8 0 5 0Q0 0 0 7T5 14Q9.500 14 9.500 8H5.500', H: 'M1 0V14M9 0V14M1 7H9', I: 'M5 0V14', K: 'M1 0V14M9 0L1 8M4 5.500L9.500 14', N: 'M1 14V0L9 14V0', O: 'M5 0Q0 0 0 7T5 14Q10 14 10 7T5 0', S: 'M9 2Q7.500 0 5 0Q1 0 1 3.500T5 7Q9.500 7 9.500 10.500T5 14Q2 14 0.500 12', U: 'M1 0V9Q1 14 5 14T9 9V0', D: 'M1 0V14H4.500Q9.500 14 9.500 7T4.500 0H1', J: 'M8 0V10Q8 14 4.500 14T1 10.500', M: 'M0.500 14V0L5 8L9.500 0V14', Q: 'M5 0Q0 0 0 7T5 14Q10 14 10 7T5 0M6 10L10 14.500', V: 'M0 0L5 14L10 0', W: 'M0 0L2.500 14L5 5L7.500 14L10 0', X: 'M0.500 0L9.500 14M9.500 0L0.500 14', Y: 'M0 0L5 7V14M10 0L5 7', Z: 'M1 0H9L1 14H9', 0: 'M5 0Q0.500 0 0.500 7T5 14Q9.500 14 9.500 7T5 0', 1: 'M2 3L5.500 0V14', 2: 'M1 3Q1.500 0 5 0Q9 0 9 3.500Q9 7 1 14H9.500', 3: 'M1 1.500Q3 0 5 0Q9 0 9 3.500T4.500 6.500Q9.500 6.500 9.500 10.500T5 14Q2 14 0.500 12', 4: 'M7 14V0L0.500 10H10', 6: 'M8 0.500Q0.800 3 0.800 9.500Q0.800 14 5 14T9.200 9.800T5 5.500T1 9', 5: 'M9 0H2L1 6.500Q3 5 5 5Q9.500 5 9.500 9.500T5 14Q2 14 0.500 12', 7: 'M1 0H9.500L4 14', 8: 'M5 6.500Q1 6.500 1 3.200T5 0Q9 0 9 3.200T5 6.500Q0.500 6.500 0.500 10.200T5 14Q9.500 14 9.500 10.200T5 6.500', 9: 'M9 5Q8.500 8.500 5 8.500Q0.800 8.500 0.800 4.200T5 0Q9.200 0 9.200 5.500T4 14', ',': 'M5 12.500L3.500 16', '%': 'M9 0L1 14M2.500 0.500Q0.500 0.500 0.500 2.500T2.500 4.500T4.500 2.500T2.500 0.500M7.500 9.500Q5.500 9.500 5.500 11.500T7.500 13.500T9.500 11.500T7.500 9.500', '>': 'M1 2L8 7L1 12', _: 'M0 14H10', '?': 'M1 3Q1.500 0 5 0Q9 0 9 3.500Q9 6 5 7.500V9.500M5 13.500V14', '!': 'M5 0V9M5 13.500V14', '+': 'M5 2.500V11.500M0.500 7H9.500', $: 'M9 3Q8 1.500 5 1.500Q1 1.500 1 4T5 7Q9.500 7 9.500 10T5 12.500Q2 12.500 0.500 11M5 -1V15' };

  /* L'atelier : les gestes communs à tous les dessins. */
  function atelier(a, e, b, bas, rnd) {
    const X = (u) => b.x + u, Y = (v) => bas - v, soleil = b.cote;
    const trace = (pts) => { const p = new Path2D(); pts.forEach((q, i) => (q.length === 2 ? p[i ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1])) : p.quadraticCurveTo(X(q[0]), Y(q[1]), X(q[2]), Y(q[3])))); p.closePath(); return p; };
    const boite = (u, v, l, h) => trace([[u, v], [u + l, v], [u + l, v + h], [u, v + h]]), rond = (u, v, r, r2 = r) => { const p = new Path2D(); p.ellipse(X(u), Y(v), r, r2, 0, 0, 7); return p; };
    const arche = (u, v, l, h) => trace([[u, v], [u + l, v], [u + l, v + h - l / 2], [u + l, v + h, u + l / 2, v + h], [u, v + h, u, v + h - l / 2]]);
    /* Le relief : un flanc qui fuit du côté du soleil, peint avant la façade, comme sur les autres immeubles de la ville. Son haut descend vers l'horizon.
       Il ne descend pas sous le trottoir, et il cache les lumières posées derrière lui. */
    const flanc = (p, u, l, v, h) => {
      const d = Math.round(Math.min(16, l * 0.14)), sens = soleil > 0 ? 1 : -1; if (d < 5 || h < 24) return;
      const g = a.createLinearGradient(0, Y(v + h), 0, Y(v)); g.addColorStop(0, C(0.32, 0.92, 0.1)); g.addColorStop(0.55, C(0.24, 0.55, 0.05)); g.addColorStop(1, C(0.13, 0.18, 0));
      const x0 = X(u) - 40, y0 = Y(v + h) - 40, dehors = new Path2D(); dehors.rect(x0, y0, l + 80, bas - y0); dehors.addPath(p);
      a.save(); a.beginPath(); a.rect(x0, y0, l + 80, bas - y0); a.clip(); a.fillStyle = g;
      e.save(); e.beginPath(); e.rect(x0, y0, l + 80, bas - y0); e.clip(); e.clip(dehors, 'evenodd'); e.fillStyle = C(0, 0, 0);
      for (let i = d; i > 0; i--) for (const c of [a, e]) { c.save(); c.translate(sens * i, i * 0.55); c.fill(p); c.restore(); }
      a.restore(); e.restore();
    };
    /* Un volume : plus clair en haut, et le côté du soleil réchauffé. */
    const vol = (p, u, l, v, h, clair = 0.5, chaud = 0.5) => { flanc(p, u, l, v, h); let g = a.createLinearGradient(0, Y(v + h), 0, Y(v)); g.addColorStop(0, C(clair, clair * 0.12, 0.03)); g.addColorStop(1, C(clair * 0.5, 0.02, 0)); a.fillStyle = g; a.fill(p); a.save(); a.clip(p); a.globalCompositeOperation = 'lighter'; g = a.createLinearGradient(X(soleil > 0 ? u : u + l), 0, X(soleil > 0 ? u + l : u), 0); g.addColorStop(0.35, C(0, 0, 0)); g.addColorStop(1, C(0, chaud, 0.04)); a.fillStyle = g; a.fill(p); a.restore(); };
    const plat = (p, r, g = 0, c = 0) => { a.fillStyle = C(r, g, c); a.fill(p); };
    const trait = (p, ep, r, g = 0) => { a.strokeStyle = C(r, g, 0); a.lineWidth = ep; a.lineJoin = a.lineCap = 'round'; a.stroke(p); };
    /* Une surface qui luit, et un tube de néon : autour, même teinte et force nulle, pour que le bord ne bave pas. */
    const lueur = (p, teinte, force, seuil = COURANT) => { e.lineJoin = 'round'; e.strokeStyle = C(teinte, seuil, 0); e.lineWidth = 5; e.stroke(p); e.fillStyle = C(teinte, seuil, force); e.fill(p); };
    /* Les projecteurs au pied d'une façade : la lumière monte et faiblit. */
    const eclaire = (p, v, h, teinte, bas2, haut, seuil = COURANT) => { const g = e.createLinearGradient(0, Y(v), 0, Y(v + h)); g.addColorStop(0, C(teinte, seuil, bas2)); g.addColorStop(1, C(teinte, seuil, haut)); e.strokeStyle = C(teinte, seuil, 0); e.lineWidth = 4; e.stroke(p); e.fillStyle = g; e.fill(p); };
    const neon = (p, teinte, ep = 3, force = 1, seuil = COURANT) => { e.lineJoin = e.lineCap = 'round'; e.strokeStyle = C(teinte, seuil, 0); e.lineWidth = ep + 5; e.stroke(p); e.strokeStyle = C(teinte, seuil, force); e.lineWidth = ep; e.stroke(p); };
    const eteint = (p) => { e.fillStyle = C(0, 0, 0); e.fill(p); };
    /* Une fenêtre s'allume comme celles des autres bâtiments, à son propre seuil. */
    const fenetre = (p, teinte = [0, 0, 0.05, 0.12, 0.2][Math.floor(rnd() * 5)]) => { a.strokeStyle = C(0.09, 0, 0); a.lineWidth = 3; a.stroke(p); plat(p, 0.09, 0.04, 0.35 + rnd() * 0.25); lueur(p, teinte, 0.7 + rnd() * 0.3, 0.062 + rnd() * 0.888); };
    const ampoule = (u, v, r = 2.4, teinte = OR) => lueur(rond(u, v, r), teinte, 1);
    /* L'enseigne : largeur d'un mot = 13 par lettre, moins l'espace final, fois l'échelle. */
    const large = (mot, s) => (mot.length * 13 - 3) * s;
    /* Un seul tracé pour tout le mot : le halo d'une lettre n'efface pas sa voisine. */
    const mot = (texte, u, v, s, teinte, ep = 2.6, seuil = COURANT) => { const p = new Path2D(); [...texte].forEach((l, i) => { if (LETTRES[l]) p.addPath(new Path2D(LETTRES[l]), new DOMMatrix([s, 0, 0, s, X(u + i * 13 * s), Y(v + 14 * s)])); }); neon(p, teinte, ep, 1, seuil); };
    const centre = (texte, u, v, s, teinte, ep, seuil) => mot(texte, u - large(texte, s) / 2, v, s, teinte, ep, seuil);
    const etoile = (u, v, r, teinte = OR) => lueur(trace(Array.from({ length: 10 }, (_, i) => { const q = (i % 2 ? r * 0.45 : r), w = Math.PI / 2 + (i * Math.PI) / 5; return [u + Math.cos(w) * q, v + Math.sin(w) * q]; })), teinte, 1);
    const etoiles = (u, v, r, pas) => { for (let i = 0; i < 5; i++) etoile(u + (i - 2) * pas, v, r); };
    /* L'entrée : portes vitrées et marquise bordée d'ampoules. */
    const entree = (u, l, h = 40) => { fenetreFixe(boite(u - l / 2, 0, l, h), OR, 0.85); for (const k of [-0.25, 0, 0.25]) plat(boite(u + l * k - 1, 0, 2, h), 0.12); plat(trace([[u - l / 2 - 12, h], [u + l / 2 + 12, h], [u + l / 2 + 4, h + 15], [u - l / 2 - 4, h + 15]]), 0.7, 0.35); eteint(trace([[u - l / 2 - 12, h], [u + l / 2 + 12, h], [u + l / 2 + 4, h + 15], [u - l / 2 - 4, h + 15]])); for (let q = u - l / 2 - 8; q <= u + l / 2 + 8; q += 9) ampoule(q, h + 2, 2); };
    const fenetreFixe = (p, teinte, force) => { plat(p, 0.1, 0.04, 0.3); lueur(p, teinte, force); };
    /* Un tracé ouvert, un mot de haut en bas, et une forme noire devant une lumière. */
    const ligne = (pts) => { const p = new Path2D(); pts.forEach((q, i) => (q.length === 2 ? p[i ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1])) : p.quadraticCurveTo(X(q[0]), Y(q[1]), X(q[2]), Y(q[3])))); return p; };
    const vertical = (texte, u, v, s, teinte, ep) => [...texte].forEach((l, i) => mot(l, u, v - 14 * s - i * 18 * s, s, teinte, ep));
    const noir = (p, ep) => { if (ep) { a.lineWidth = e.lineWidth = ep; a.strokeStyle = C(0.1, 0, 0); e.strokeStyle = C(0, 0, 0); a.stroke(p); e.stroke(p); } else { plat(p, 0.1); eteint(p); } };
    /* Devant une fenêtre allumée, sans le bord que « lueur » et « neon » laissent autour : la couleur de l'objet (r, g) et sa propre lumière, nulle pour une ombre.
       Éteinte, une ombre garde un peu de la couleur de la vitre : elle se devine à peine. « ep » : un trait plutôt qu'une surface. */
    const devant = (p, r, g = 0, force = 0, teinte = OR, ep = 0) => { for (const [c, ton] of [[a, C(r, g, 0)], [e, C(teinte, COURANT, force)]]) { c.lineCap = c.lineJoin = 'round'; c.lineWidth = ep; c.fillStyle = c.strokeStyle = ton; c[ep ? 'stroke' : 'fill'](p); } };
    return { devant, ligne, vertical, noir, X, Y, trace, boite, rond, arche, vol, plat, trait, lueur, eclaire, neon, eteint, fenetre, fenetreFixe, ampoule, mot, centre, large, etoile, etoiles, entree };
  }

  /* Du fromage : la pâte luit doucement, les trous sont plus sombres. */
  const TROU = (o, u, v, r) => { o.plat(o.rond(u, v, r, r * 0.8), 0.3, 0.12); o.lueur(o.rond(u, v, r, r * 0.8), CROUTE, 0.5); };
  const pate = (o, p, force = 0.62) => { o.plat(p, 0.42, 0.16); o.lueur(p, JAUNE, force * 0.8); };

  /* La tablée derrière une vitre du rez-de-chaussée de l'hôtel : deux clients en ombres, l'appareil à raclette et son fil de fromage.
     Les points sont ceux d'une case de 100 sur 115, y vers le bas, le bas de la scène en bas de la fenêtre. « g » : le bord gauche de la fenêtre, large de 40. */
  const TABLEE = (o, g) => {
    const K = 0.4, pt = (x, y) => [g + x * K, (115 - y) * K], pts = (l) => l.map((q) => (q.length === 2 ? pt(...q) : [...pt(q[0], q[1]), ...pt(q[2], q[3])]));
    const forme = (...l) => o.trace(pts(l)), fil = (...l) => o.ligne(pts(l)), disque = (x, y, r) => o.rond(...pt(x, y), r * K);
    const pave = (x, y, l, h, r = 0) => forme([x + r, y], [x + l - r, y], [x + l, y, x + l, y + r], [x + l, y + h - r], [x + l, y + h, x + l - r, y + h], [x + r, y + h], [x, y + h, x, y + h - r], [x, y + r], [x, y, x + r, y]);
    /* « ep » : la largeur d'un trait, 0 pour une surface. */
    const ombre = (p, ep = 0) => o.devant(p, 0.34, 0, 0, OR, ep * K);
    for (const m of [(x) => x, (x) => 100 - x]) { ombre(disque(m(20), 46, 11.5)); ombre(forme([m(2), 100], [m(2), 74], [m(3), 59, m(20), 59], [m(33), 60, m(35), 73], [m(46), 75], [m(46), 82], [m(30), 84], [m(30), 100])); }
    ombre(disque(80, 33, 6));
    o.devant(pave(0, 94, 100, 21), 0.06, 0.7); o.devant(pave(0, 94, 100, 3), 0.1, 1);
    const louche = fil([50, 74], [46, 68, 49, 63], [51, 59, 46, 53]);
    ombre(pave(31, 80, 38, 13, 3)); for (const x of [35, 61]) ombre(pave(x, 91, 4, 4)); ombre(fil([33, 74], [46, 53]), 4.5); ombre(louche, 9);
    o.devant(louche, 0.3, 0.1, 0.94, DORE, 5 * K); o.devant(pave(35, 73, 30, 8, 4), 0.3, 0.1, 0.96, DORE); o.devant(pave(35, 84, 30, 4.5, 2), 0.15, 0, 0.75, BRAISE);
  };

  /* La centrale électrique. seuil : quand s'allume son enseigne INTRO. */
  const centrale = (o, seuil) => {
      for (const [u, l, h] of [[104, 42, 306], [158, 38, 256]]) { const c = o.trace([[u, 90], [u + l, 90], [u + l - 7, h], [u + 7, h]]); o.vol(c, u, l, 90, h - 90, 0.6, 0.6); o.eclaire(c, 90, h - 90, VIOLET, 0.5, 0.2); for (const d of [16, 48]) o.lueur(o.trace([[u + 6, h - d - 14], [u + l - 6, h - d - 14], [u + l - 7, h - d], [u + 7, h - d]]), ROUGE, 0.62); o.plat(o.boite(u + 4, h, l - 8, 5), 0.9, 0.4); o.neon(o.ligne([[u + l / 2, h + 10], [u + l / 2 - 12, h + 16, u + l / 2, h + 21], [u + l / 2 + 12, h + 26, u + l / 2, h + 32]]), VIOLET, 3, 0.7); }
      o.vol(o.boite(4, 0, 84, 214), 4, 84, 0, 214, 0.62, 0.6); o.eclaire(o.boite(4, 0, 84, 214), 0, 214, VIOLET, 0.44, 0.2); for (const u of [16, 38, 60]) o.fenetre(o.boite(u, 142, 16, 22));
      o.plat(o.rond(46, 232, 44), 0.12, 0.05); o.eteint(o.rond(46, 232, 44)); o.neon(o.rond(46, 232, 40), ROSE, 3); const ecl = o.trace([[54, 266], [24, 226], [43, 226], [36, 197], [68, 240], [48, 240]]); o.plat(ecl, 0.5, 0.2); o.lueur(ecl, JAUNE, 1);
      o.vol(o.boite(0, 0, 214, 112), 0, 214, 0, 112, 0.74, 0.4); o.eclaire(o.boite(0, 0, 214, 112), 0, 112, 0.12, 0.56, 0.3); for (let k = 0; k < 4; k++) { const u = k * 53.5; o.vol(o.trace([[u, 112], [u + 53, 112], [u + 53, 134]]), u, 53, 112, 22, 0.4, 0.7); }
      o.plat(o.boite(40, 74, 134, 30), 0.1, 0.02); o.eteint(o.boite(40, 74, 134, 30)); o.neon(o.boite(43, 77, 128, 24), ROSE, 2, 1, seuil); o.centre('INTRO', 107, 80, 1.3, OR, 3, seuil); for (const u of [10, 38, 150, 178]) o.fenetre(o.arche(u, 10, 24, 50)); o.entree(107, 44, 36);
  };

  const PLANS = {
    /* Le Raclette Palace, un grand hôtel Belle Époque : deux tourelles, un dôme, l'enseigne en travers de la façade. */
    'palace-hotel': { l: 340, h: 420, e: 1.2, peint(o) {
      o.vol(o.boite(20, 0, 300, 252), 20, 300, 0, 252, 0.66, 0.45); o.eclaire(o.boite(20, 0, 300, 252), 0, 252, 0.12, 0.42, 0.16); o.vol(o.trace([[20, 252], [320, 252], [300, 296], [40, 296]]), 20, 300, 252, 44, 0.32, 0.5);
      for (const u of [106, 234]) { o.vol(o.trace([[u - 13, 256], [u + 13, 256], [u + 13, 276], [u, 288], [u - 13, 276]]), u - 13, 26, 256, 32, 0.66, 0.3); o.fenetre(o.arche(u - 7, 258, 14, 20)); }
      for (const u of [4, 264]) { o.vol(o.boite(u, 0, 72, 286), u, 72, 0, 286, 0.74, 0.6); o.eclaire(o.boite(u, 0, 72, 286), 0, 286, 0.12, 0.55, 0.26); o.vol(o.trace([[u - 2, 286], [u + 74, 286], [u + 70, 326, u + 36, 350], [u + 2, 326, u - 2, 286]]), u, 72, 286, 64, 0.36, 0.7); o.eclaire(o.trace([[u - 2, 286], [u + 74, 286], [u + 70, 326, u + 36, 350], [u + 2, 326, u - 2, 286]]), 286, 64, VIOLET, 0.42, 0.12); o.plat(o.boite(u + 34, 348, 4, 26), 0.4, 0.4); o.ampoule(u + 36, 376, 4, ROSE); o.plat(o.boite(u - 3, 283, 78, 6), 0.85, 0.4); for (const v of [70, 118, 236]) for (const k of [12, 41]) o.fenetre(o.arche(u + k, v, 19, 32)); o.fenetre(o.rond(u + 36, 306, 9)); }
      o.vol(o.boite(118, 0, 104, 300), 118, 104, 0, 300, 0.78, 0.4); o.eclaire(o.boite(118, 0, 104, 300), 0, 300, 0.12, 0.6, 0.3); o.vol(o.trace([[112, 300], [228, 300], [228, 362, 170, 368], [112, 362, 112, 300]]), 112, 116, 300, 68, 0.4, 0.75); o.eclaire(o.trace([[112, 300], [228, 300], [228, 362, 170, 368], [112, 362, 112, 300]]), 300, 68, VIOLET, 0.5, 0.14); o.plat(o.boite(110, 297, 120, 7), 0.9, 0.4); for (const k of [-36, 0, 36]) o.trait(o.trace([[170 + k, 304], [170 + k * 0.45, 360], [170 + k, 304]]), 2, 0.6, 0.3);
      o.plat(o.boite(168, 364, 4, 52), 0.5, 0.4); o.lueur(o.trace([[173, 414], [204, 406], [173, 394]]), ROSE, 0.9); o.plat(o.trace([[173, 414], [204, 406], [173, 394]]), 0.6, 0.3);
      for (const v of [70, 118]) { for (const u of [90, 200 + 30]) o.fenetre(o.arche(u, v, 20, 32)); for (const u of [128, 160, 192]) o.fenetre(o.arche(u, v, 20, 34)); o.plat(o.boite(80, v - 7, 180, 4), 0.95, 0.3); }
      for (const u of [128, 160, 192]) o.fenetre(o.arche(u, 236, 20, 34)); for (const u of [90, 230]) o.fenetre(o.boite(u, 234, 20, 17)); o.etoiles(170, 284, 8, 20);
      o.plat(o.boite(14, 170, 312, 50), 0.1, 0.02); o.eteint(o.boite(14, 170, 312, 50)); o.neon(o.boite(18, 174, 304, 42), ROSE, 2.4); o.centre('RACLETTE PALACE', 170, 185, 1.46, OR, 3.2); o.entree(170, 74);
      for (const u of [40, 300]) { o.fenetreFixe(o.arche(u - 20, 0, 40, 46), OR, 0.6); TABLEE(o, u - 20); } } },

    /* « Introduction », à l'essai. */
    'tension-centrale': { l: 214, h: 340, peint: (o) => centrale(o, COURANT) },
    'tension-centrale-veille': { l: 214, h: 340, peint: (o) => centrale(o, VEILLE) },
    'tension-cinema': { l: 204, h: 352, peint(o) {
      const tour = o.trace([[70, 0], [134, 0], [134, 270], [124, 270], [124, 292], [114, 292], [114, 312], [90, 312], [90, 292], [80, 292], [80, 270], [70, 270]]); o.vol(o.boite(6, 0, 192, 218), 6, 192, 0, 218, 0.66, 0.5); o.eclaire(o.boite(6, 0, 192, 218), 0, 218, VIOLET, 0.5, 0.2);
      /* Deux pellicules de film encadrent la façade, une fenêtre par image. */
      for (const u of [12, 146]) { o.plat(o.boite(u, 118, 46, 112), 0.14, 0.03); o.eteint(o.boite(u, 118, 46, 112)); for (let k = 0; k < 4; k++) o.fenetre(o.boite(u + 11, 124 + k * 26, 24, 20)); for (let k = 0; k < 9; k++) for (const q of [3, 39]) { o.plat(o.boite(u + q, 122 + k * 12, 4, 6), 0.6, 0.3); o.lueur(o.boite(u + q, 122 + k * 12, 4, 6), TURQ, 0.7); } }
      o.vol(tour, 70, 64, 0, 312, 0.8, 0.5); o.eclaire(tour, 0, 312, ROSE, 0.4, 0.3); for (const u of [84, 93, 102, 111, 120]) o.neon(o.ligne([[u, 128], [u, u === 102 ? 300 : u === 93 || u === 111 ? 284 : 262]]), u === 102 ? OR : ROSE, 2.6); o.etoile(102, 332, 18, JAUNE);
      /* La marquise : le mot reste lisible la nuit. */
      o.plat(o.boite(0, 58, 204, 56), 0.1, 0.02); o.eteint(o.boite(0, 58, 204, 56)); o.neon(o.boite(5, 63, 194, 46), TURQ, 2.6, 1, VEILLE); o.centre('INTRO', 102, 72, 2, OR, 4.2, VEILLE); for (let u = 6; u <= 198; u += 12) o.ampoule(u, 55, 2.6);
      for (const u of [14, 154]) { o.plat(o.boite(u, 10, 36, 40), 0.7, 0.3); o.fenetreFixe(o.boite(u + 3, 13, 30, 34), ROSE, 0.6); } o.entree(102, 58, 34); } },
    'tension-ampoule': { l: 200, h: 372, peint(o) {
      const verre = o.trace([[64, 142], [136, 142], [138, 180, 170, 206], [196, 230, 196, 272], [196, 366, 100, 366], [4, 366, 4, 272], [4, 230, 30, 206], [62, 180, 64, 142]]); o.vol(verre, 4, 192, 142, 224, 0.5, 0.6); o.eclaire(verre, 142, 224, OR, 0.62, 0.3);
      o.trait(o.ligne([[84, 142], [76, 250]]), 3, 0.8, 0.4); o.trait(o.ligne([[116, 142], [124, 250]]), 3, 0.8, 0.4); o.neon(o.ligne([[76, 250], [66, 282], [80, 262], [90, 294], [100, 262], [110, 294], [120, 262], [134, 282], [124, 250]]), 0, 6); o.neon(verre, OR, 3); o.neon(o.ligne([[28, 288], [32, 332, 70, 344]]), 0.15, 4, 0.7);
      for (let k = 0; k < 4; k++) { const v = 44 + k * 25, p = o.trace([[50, v], [150, v], [160, v + 11, 150, v + 22], [50, v + 22], [40, v + 11, 50, v]]); o.vol(p, 40, 120, v, 22, 0.85, 0.6); o.eclaire(p, v, 22, VIOLET, 0.34, 0.5); for (let q = 0; q < 5; q++) o.fenetre(o.boite(54 + q * 20, v + 5, 12, 12)); }
      o.vol(o.boite(44, 0, 112, 44), 44, 112, 0, 44, 0.55, 0.4); o.eclaire(o.boite(44, 0, 112, 44), 0, 44, 0.12, 0.5, 0.3); o.entree(100, 60, 28); } },
    'tension-interrupteur': { l: 176, h: 340, peint(o) {
      const plaque = o.trace([[8, 0], [168, 0], [168, 284], [168, 300, 152, 300], [24, 300], [8, 300, 8, 284]]); o.vol(plaque, 8, 160, 0, 300, 0.82, 0.5); o.eclaire(plaque, 0, 300, VIOLET, 0.56, 0.26); o.neon(plaque, VIOLET, 2.4, 0.9); for (let v = 62; v < 280; v += 24) for (const u of [20, 38, 124, 142]) o.fenetre(o.boite(u, v, 14, 15));
      const fond = o.boite(60, 74, 56, 206); o.plat(fond, 0.1, 0.02); o.eteint(fond); o.neon(fond, TURQ, 3); const haut = o.trace([[67, 176], [109, 176], [112, 272], [64, 272]]), bas = o.trace([[67, 172], [109, 172], [104, 96], [72, 96]]); o.plat(haut, 0.6, 0.3); o.lueur(haut, JAUNE, 0.92); o.vol(bas, 67, 42, 96, 76, 0.5, 0.3); o.noir(o.ligne([[88, 206], [88, 244]]), 6);
      for (const u of [62, 112]) o.plat(o.boite(u, 298, 3, 12), 0.5, 0.3); o.plat(o.boite(52, 306, 72, 34), 0.1, 0.02); o.eteint(o.boite(52, 306, 72, 34)); o.centre('ON', 88, 311, 1.75, TURQ, 3.8); o.entree(88, 56, 32); } },

    /* « La famille de modèles Claude » : une tour par modèle. */
    'famille-tours': { l: 220, h: 432, peint(o) {
      let u = 1; for (const [nom, l, h, s, t] of [['HAIKU', 46, 136, 1, TURQ], ['SONNET', 50, 214, 1.08, OR], ['OPUS', 54, 292, 1.3, ROSE], ['FABLE', 60, 372, 1.42, VIOLET]]) {
        const c = o.boite(u, 0, l, h), k = s * 10 + 12; o.vol(c, u, l, 0, h, 0.6, 0.6); o.eclaire(c, 0, h, t, 0.5, 0.2); o.plat(o.boite(u - 1, h, l + 2, 5), 0.9, 0.4); for (let v = 50; v < h - 16; v += 21) o.fenetre(o.boite(u + k + 6, v, l - k - 11, 13));
        const lg = nom.length * 18 * s + 8, v = h - 8; o.plat(o.boite(u + 3, v - lg, k, lg), 0.1, 0.02); o.eteint(o.boite(u + 3, v - lg, k, lg)); o.vertical(nom, u + 9, v - 6, s, t, 2.8); o.fenetreFixe(o.boite(u + l / 2 - 11, 0, 22, 30), OR, 0.85); o.plat(o.boite(u + l / 2 - 1, 0, 2, 30), 0.12);
        const m = u + l / 2; if (nom === 'HAIKU') o.ampoule(m, h + 10, 4, t); if (nom === 'SONNET') { o.vol(o.boite(m - 14, h + 5, 28, 14), m - 14, 28, h + 5, 14, 0.5, 0.6); o.ampoule(m, h + 24, 4, t); } if (nom === 'OPUS') { const d = o.trace([[m - 22, h + 5], [m + 22, h + 5], [m + 22, h + 38, m, h + 38], [m - 22, h + 38, m - 22, h + 5]]); o.vol(d, m - 22, 44, h + 5, 33, 0.5, 0.7); o.neon(d, t, 2.2); } if (nom === 'FABLE') { const d = o.trace([[m - 22, h + 5], [m + 22, h + 5], [m, h + 42]]); o.vol(d, m - 22, 44, h + 5, 37, 0.5, 0.7); o.neon(d, t, 2.2); o.etoile(m, h + 48, 10, JAUNE); }
        u += l + 2.6; } } },
  };

  const peint = (a, e, b, bas, rnd) => PLANS[b.plan].peint(atelier(a, e, b, bas, rnd));

  /* La photo d'un bâtiment, hors de la ville : le même dessin, développé en image avec les couleurs du crépuscule. « courant » de 0 (tout éteint) à 1.
     MARGE : la place laissée au halo, à gauche, à droite et en haut. */
  const MARGE = 30, faites = new Map(), mel = (x, y, k) => x.map((q, i) => q + (y[i] - q) * k), A = [1, 0.78, 0.46], B = [1, 0.6, 0.42], R = [1, 0.3, 0.62], V = [0.66, 0.5, 1], T = [0.28, 0.92, 0.92], F = [1, 0.2, 0.3];
  const teinte = (u) => (u > 0.076 && u < 0.081 ? [1, 0.7, 0.14] : u > 0.084 && u < 0.089 ? F : u > 0.89 && u < 0.92 ? [1, 0.7, 0.14] : u > 0.93 && u < 0.952 ? [0.98, 0.42, 0.1] : u < 0.2 ? mel(A, B, u * 5) : u < 0.4 ? mel(B, R, u * 5 - 1) : u < 0.6 ? mel(R, V, u * 5 - 2) : u < 0.8 ? mel(V, T, u * 5 - 3) : mel(T, F, u * 5 - 4)), TEINTES = Array.from({ length: 256 }, (_, i) => teinte(i / 255));
  /* Le bâtiment sans courant, au clair de lune : il garde ses couleurs, mates et refroidies. Ses néons sont des tubes éteints, ses vitres reflètent le ciel. Rien n'y brille. */
  const FROID = [0.84, 0.76, 1], lisse = (x, a, b) => { const z = Math.max(0, Math.min(1, (x - a) / (b - a))); return z * z * (3 - 2 * z); };
  /* Écrit sans tableaux ni fonctions créés à chaque point : elle passe sur des centaines de milliers de points par bâtiment. */
  function lune(p, i, teinte, seuil, force, diag) {
    const a = p[i + 3] / 255, r = p[i] / 255, s = p[i + 1] / 255, c = p[i + 2] / 255, clair = Math.min(1, 0.5 * r + 0.42 * s);
    let C0 = 0.07 + 0.3 * r + 0.3 * s + 0.3 * c, C1 = 0.06 + 0.27 * r + 0.42 * s + 0.4 * c, C2 = 0.15 + 0.5 * r + 0.5 * s + 0.6 * c, m = a, t0 = teinte[0], t1 = teinte[1], t2 = teinte[2];
    /* Une ampoule éteinte est crème, pas marron. */
    const creme = t1 > 0.58 && t0 > 0.98 && t2 > 0.3 ? 0.6 * lisse(force, 0.66, 0.84) : 0; if (creme) { t0 = t0 + (1 - t0) * creme; t1 = t1 + (0.95 - t1) * creme; t2 = t2 + (0.84 - t2) * creme; }
    let z = 0, v = 0, peins = false;
    if (seuil > 15 && a > 0.5) { /* une vitre */
      z = lisse(force, 0.3, 0.6); v = 0.2 + 0.36 * c + 0.4 * Math.sqrt(Math.max(0, 1 - Math.abs(((diag % 74) + 74) % 74 - 16) / 13)); C0 += (0.5 * v + 0.03 - C0) * z; C1 += (0.72 * v + 0.03 - C1) * z; C2 += (1 * v + 0.1 - C2) * z;
    } else if (force > 0.02 && a > 0.5) { peins = true; z = lisse(force, 0, 0.3); v = 0.42 + 0.4 * clair + 0.24 * force; } /* posée sur le mur, la couleur se voit d'autant plus qu'elle éclairera fort */
    else if (force > 0.02) { m = Math.max(a, lisse(force, 0.42, 0.72)); peins = true; z = 1; v = 0.76; } /* un tube dans le vide ; un faisceau, lui, n'existe pas encore */
    else if (seuil) { peins = true; z = lisse(clair, 0.1, 0.24); v = 0.44 + 0.4 * clair; } /* le bord d'une lumière, sauf sur un panneau noir */
    if (peins) { const g = 0.3 * t0 + 0.5 * t1 + 0.2 * t2, vv = v + creme * 0.14;
      C0 += ((g + (t0 - g) * 0.98) * vv * (FROID[0] + (0.92 - FROID[0]) * creme * 1.6) + 0.02 - C0) * z; C1 += ((g + (t1 - g) * 0.98) * vv * (FROID[1] + (0.93 - FROID[1]) * creme * 1.6) + 0.02 - C1) * z; C2 += ((g + (t2 - g) * 0.98) * vv * (FROID[2] + (1 - FROID[2]) * creme * 1.6) + 0.07 - C2) * z; }
    p[i] = 255 * C0; p[i + 1] = 255 * C1; p[i + 2] = 255 * C2; p[i + 3] = 255 * m;
  }
  /* La toile développée, pas encore encodée. */
  function developpe(plan, courant, k) {
    const { l, h } = PLANS[plan], W = Math.round((l + 2 * MARGE) * k), H = Math.round((h + MARGE) * k), toile = (w, x) => Object.assign(document.createElement('canvas'), { width: w, height: x }), [ca, ce] = [toile(W, H), toile(W, H)], a = ca.getContext('2d', { willReadFrequently: true }), e = ce.getContext('2d', { willReadFrequently: true });
    let g = 4242; e.fillRect(0, 0, W, H); a.scale(k, k); e.scale(k, k); peint(a, e, { plan, x: MARGE, cote: 1 }, h + MARGE, () => (g = (g * 16807) % 2147483647) / 2147483647);
    const da = a.getImageData(0, 0, W, H), de = e.getImageData(0, 0, W, H).data, p = da.data, feu = new ImageData(W, H), q = feu.data, sombre = courant < COURANT;
    for (let i = 0; i < p.length; i += 4) { const anime = de[i + 1] > 2 && de[i + 1] < 13, b = de[i + 1] <= courant * 255 && !anime ? de[i + 2] / 255 : 0; /* de 3 à 12 : les images suivantes d’une animation */ if (!b && sombre && (p[i + 3] || (de[i + 2] && !anime))) { const n = (i / 4) | 0; lune(p, i, TEINTES[de[i]], de[i + 1], anime ? 0 : de[i + 2] / 255, ((n % W) + ((n / W) | 0) * 1.1) / k); continue; } if (!p[i + 3] && !b) continue; const r = p[i] / 255, s = p[i + 1] / 255, c = p[i + 2] / 255, t = TEINTES[de[i]], m = b * 0.9, bl = 0.2 * b ** 6; p[i] = 255 * ((0.32 * r + 0.62 * s + 0.6 * c) * (1 - m) + t[0] * m + bl); p[i + 1] = 255 * ((0.17 * r + 0.27 * s + 0.24 * c) * (1 - m) + t[1] * m + bl); p[i + 2] = 255 * ((0.5 * r + 0.34 * s + 0.44 * c) * (1 - m) + t[2] * m + bl); p[i + 3] = Math.max(p[i + 3], b * 255); q[i] = 255 * t[0]; q[i + 1] = 255 * t[1]; q[i + 2] = 255 * t[2]; q[i + 3] = 255 * b; }
    const o = toile(W, H), x = o.getContext('2d'); a.setTransform(1, 0, 0, 1, 0, 0); a.putImageData(da, 0, 0); e.setTransform(1, 0, 0, 1, 0, 0); e.putImageData(feu, 0, 0);
    /* Le halo : la lumière seule, réduite puis agrandie. */
    x.imageSmoothingQuality = 'high';
    /* Éteint, un trait sombre le détache du décor, comme les autres objets dessinés. */
    if (sombre) { const c = toile(W, H), y = c.getContext('2d'); y.drawImage(ca, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#150a2c'; y.fillRect(0, 0, W, H); for (let w = 0; w < 12; w++) x.drawImage(c, Math.cos(w * Math.PI / 6) * 2 * k, Math.sin(w * Math.PI / 6) * 2 * k); }
    x.drawImage(ca, 0, 0); if (courant) { x.globalCompositeOperation = 'lighter'; for (const [d, f] of [[10, 0.34], [30, 0.4]]) { let y = ce; for (let z = 2; z <= d; z *= 2) { const n = toile(Math.max(1, W / z), Math.max(1, H / z)); n.getContext('2d').drawImage(y, 0, 0, n.width, n.height); y = n; } x.globalAlpha = f; x.drawImage(y, 0, 0, W, H); } }
    return o;
  }
  /* En PNG : posée tout de suite, comme il le faut ici, son écriture est cinq à dix fois plus rapide qu'en WebP sur un téléphone, et sans aucune perte.
     Elle est plus lourde en mémoire : on ne garde que les dernières servies. */
  function photo(plan, courant = 1, k = 2.2) {
    const cle = [plan, courant, k].join(), { l, h } = PLANS[plan], x = faites.get(cle) || { url: developpe(plan, courant, k).toDataURL(), l: l + 2 * MARGE, h: h + MARGE, marge: MARGE };
    faites.delete(cle); faites.set(cle, x); if (faites.size > 24) faites.delete(faites.keys().next().value);
    return x;
  }
  /* Les vignettes des listes : l'encodage se fait à côté (toBlob), il pesait les deux tiers du temps de peinture. « prete » donne l'adresse d'une vignette déjà faite. */
  const petites = {}, demandes = {}, prete = (plan, courant, k) => petites[[plan, courant, k].join()];
  function vignette(plan, courant, k) {
    const cle = [plan, courant, k].join();
    return (demandes[cle] ||= new Promise((ok) => developpe(plan, courant, k).toBlob((b) => ok((petites[cle] = URL.createObjectURL(b))), 'image/webp', 0.92)));
  }
  /* La place que prendra la photo, sans la peindre. */
  const taille = (plan) => ({ l: PLANS[plan].l + 2 * MARGE, h: PLANS[plan].h + MARGE });
  return { PLANS, peint, photo, taille, vignette, prete };
})();
