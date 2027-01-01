/* Propositions de bâtiments pour deux nouvelles leçons, à montrer à Corentin. Ce fichier n'est pas dans la page :
   node propositions/planche.mjs <dossier> les rend en images avec la trousse de src/batiments-lecons.js (KIT). */
(() => {
  const { JA, OG, OR, PE, RO, VI, TU, RG, BL, rep, q, r, c, li, m, f, k, n, w, g, d, co, z, x, a, et, pl, M, tu, F, R, plan } = KIT;
  globalThis.PROPOSITIONS = [];
  const prop = (lecon, cle, nom, l, h, dessin) => { plan('essai-' + cle, l, h, dessin); PROPOSITIONS.push({ lecon, plan: 'essai-' + cle, nom }); };

  /* ---------- « Analyser des traces à grande échelle » ---------- */
  /* L'observatoire : on regarde des milliers de points, et un motif se dessine. */
  prop('traces', 'observatoire', "L'observatoire", 160, 304, () => {
    m(r(22, 0, 116, 116), VI, 0.58, 0.36); g(32, 60, 4, 2, 27, 26, 14, 16); d(80, 26, 38); co(18, 116, 124, 8);
    const dome = q([[24, 124], [136, 124], [136, 208, 80, 208], [24, 208, 24, 124]]); M(dome, TU, 2.4, 0.62, 0.42);
    k(q([[66, 126], [96, 126], [106, 196, 84, 205], [72, 202, 66, 126]]));
    const tube = q([[74, 158], [90, 146], [140, 214], [124, 226]]); f(tube, JA, 0.95); n(tube, JA, 2);
    const oeil = q([[118, 224], [142, 206], [152, 220], [128, 238]]); f(oeil, OR, 1); n(oeil, OR, 2);
    /* le ciel : des points épars, et quatre rouges reliés, le motif qui revient */
    const P = [[12, 238], [38, 270], [70, 250], [98, 290]]; n(li(...P), RG, 1.8, 0.9); for (const [u, v] of P) et(u, v, 7, RG);
    for (const [u, v, y] of [[8, 286, 2.4], [56, 296, 2.8], [30, 216, 2.2], [130, 280, 2.6], [152, 296, 2.2], [150, 256, 2.4], [112, 262, 2], [74, 282, 2]]) a(u, v, y, BL);
  });
  /* Le centre de tri : tout passe sur le tapis, chaque colis tombe dans sa couleur, et on compte par quai. */
  prop('traces', 'centre-tri', "Le centre de tri", 172, 252, () => {
    m(r(6, 0, 160, 100), PE, 0.56, 0.32); co(2, 100, 168, 8);
    rep(3, (i) => { const u = 18 + i * 49, t = [TU, JA, RG][i], niv = [20, 34, 62][i]; k(r(u, 6, 40, 78, 4)); n(r(u, 6, 40, 78, 4), t, 2); f(r(u + 5, 10, 30, niv, 2), t, 0.92); tu(li([u + 20, 198], [u + 20, 110]), 5, t); });
    m(r(8, 108, 22, 110), VI, 0.6, 0.4); g(13, 124, 1, 3, 1, 26, 12, 14);
    tu(li([30, 198], [166, 198]), 6, VI); k(li([30, 190], [166, 190]), 2);
    for (const [u, t] of [[44, RG], [68, TU], [92, RG], [116, JA], [142, RG]]) { f(r(u, 203, 15, 15, 2), t, 0.95); k(li([u + 7.5, 203], [u + 7.5, 218]), 1.6); }
    x('TRI', 19, 224, 1, JA, RO, 2.6);
  });
  /* Le laboratoire aux éprouvettes : on ne lit pas tout, on prélève des échantillons et on mesure. */
  prop('traces', 'laboratoire', "Le laboratoire aux éprouvettes", 150, 286, () => {
    m(r(10, 0, 130, 110), PE, 0.58, 0.36); g(20, 58, 5, 2, 24, 26, 13, 15); d(75, 26, 38); co(6, 110, 138, 8);
    m(r(14, 118, 122, 12), VI, 0.7, 0.6); k(li([14, 216], [136, 216]), 4);
    rep(4, (i) => { const u = 23 + i * 28, niv = [44, 92, 62, 118][i], t = [TU, JA, RO, RG][i];
      const tube = q([[u, 272], [u, 146], [u, 134, u + 11, 134], [u + 22, 134, u + 22, 146], [u + 22, 272]]); k(tube);
      f(q([[u + 3, 140 + niv], [u + 3, 147], [u + 3, 137, u + 11, 137], [u + 19, 137, u + 19, 147], [u + 19, 140 + niv]]), t, 0.95);
      n(tube, BL, 1.8, 0.7); m(r(u - 3, 272, 28, 5, 2), VI, 0.8, 0.7); for (const b of [0.35, 0.7]) a(u + 7 + b * 8, 140 + niv * b, 1.6, BL); });
  });

  /* ---------- « Choisir par la valeur » ---------- */
  /* La balance géante : d'un côté ce que ça coûte, de l'autre ce que ça rapporte. */
  prop('valeur', 'balance', "La balance géante", 172, 296, () => {
    m(r(46, 0, 80, 66), VI, 0.58, 0.36); g(56, 34, 3, 1, 23, 1, 13, 16); d(86, 24, 30); co(42, 66, 88, 8);
    M(r(80, 74, 12, 176), JA, 2, 0.7, 0.5); M(q([[66, 74], [106, 74], [96, 92], [76, 92]]), JA, 2, 0.7, 0.5);
    tu(li([20, 262], [152, 226]), 6, JA); f(c(86, 246, 9), OR, 1); n(c(86, 246, 9), JA, 2); a(86, 262, 5, JA);
    const plateau = (u, v, t) => { n(li([u, v + 62], [u - 18, v]), BL, 1.5, 0.8); n(li([u, v + 62], [u + 18, v]), BL, 1.5, 0.8); const b = q([[u - 20, v], [u + 20, v], [u + 16, v - 18, u, v - 19], [u - 16, v - 18, u - 20, v]]); f(b, t, 0.9); n(b, t, 2); };
    plateau(20, 200, VI); plateau(152, 164, JA);
    /* à gauche, le poids : ce que ça coûte. À droite, les pièces : ce que ça rapporte, et c'est ce plateau qui descend. */
    M(q([[8, 200], [32, 200], [28, 222], [12, 222]]), VI, 2, 0.7, 0.5); k(c(20, 226, 4)); n(c(20, 226, 4), VI, 1.6);
    rep(3, (i) => { f(c(152, 169 + i * 8, 13, 4.5), JA, 1); n(c(152, 169 + i * 8, 13, 4.5), OR, 1.6); }); et(152, 204, 8, JA);
  });
  /* La salle des ventes : chaque option a son prix, et le marteau tranche. */
  prop('valeur', 'salle-ventes', "La salle des ventes", 162, 286, () => {
    m(r(6, 0, 150, 10), VI, 0.7, 0.6); m(r(14, 10, 134, 112), PE, 0.56, 0.32); g(24, 84, 5, 1, 25, 1, 13, 18);
    rep(4, (i) => m(r(22 + i * 35, 10, 13, 66), BL, 0.8, 0.66)); d(81, 28, 50, OR); co(10, 122, 142, 8);
    R(8, 130, 146, 42, RO); z('LOT', 81, 138, 1, JA, 2.4);
    tu(li([52, 176], [112, 234]), 7, OR);
    const tete = q([[104, 270], [84, 250], [128, 204], [148, 224]]); M(tete, OR, 2.4, 0.7, 0.5); k(li([97, 263], [91, 257]), 2.4); k(li([141, 217], [135, 211]), 2.4);
    M(r(26, 172, 44, 9, 3), OR, 2, 0.7, 0.5); et(150, 262, 7, JA); a(66, 252, 2.6, BL); a(132, 280, 2.4, BL);
  });
  /* Le bureau de change : chaque option convertie dans la même monnaie, pour pouvoir comparer. */
  prop('valeur', 'bureau-change', "Le bureau de change", 152, 262, () => {
    m(r(10, 0, 132, 140), TU, 0.56, 0.32); co(6, 140, 140, 8);
    f(r(24, 44, 104, 50, 4), JA, 0.86); k(li([58, 44], [58, 94]), 2.2); k(li([94, 44], [94, 94]), 2.2); k(r(24, 40, 104, 5)); d(76, 22, 34, OR);
    rep(6, (i) => f(q([[12 + i * 21.5, 118], [33.5 + i * 21.5, 118], [33.5 + i * 21.5, 104, 22.75 + i * 21.5, 102], [12 + i * 21.5, 104, 12 + i * 21.5, 118]]), i % 2 ? BL : RG, 0.95));
    x('CHANGE', 76, 120, 0.9, JA, RO, 2.4);
    const pan = r(14, 154, 124, 100, 5); k(pan); n(pan, VI, 2.2);
    rep(3, (i) => { const v = 226 - i * 30, l = [34, 58, 22][i], t = [TU, JA, RG][i]; f(r(22, v, 22, 12, 2), BL, 0.9); f(r(52, v, l, 12, 2), t, 0.95); F(126, v + (i === 2 ? 14 : -2), 126, v + (i === 2 ? -2 : 14), 6, i === 2 ? RG : TU); });
  });
})();
