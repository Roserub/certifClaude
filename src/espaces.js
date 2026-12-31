/* Ce qui sépare deux quartiers : des trous dans la rue, tous différents, plutôt que des immeubles. Même repère que batiments.js : u vers la droite, v vers le haut depuis le sol.
   Le dessin descend jusqu'à BAS, sous le trottoir. Chaque lampe a son seuil : elles s'allument une à une, avec les bonnes réponses du quartier qui se termine là (ville.js). */
globalThis.ESPACES = (() => {
  const BAS = -34, OR = 0.07, PE = 0.2, RO = 0.42, VI = 0.62, TU = 0.8, JA = 0.905, RG = 0.97;
  let o;
  const rep = (n, g) => { for (let i = 0; i < n; i++) g(i); }, th = (i, n) => 0.06 + (0.88 * i) / Math.max(1, n - 1);
  /* Les tons du dessin sont donnés sombres ; clair() les relève, sauf les noirs. */
  const clair = (r) => (r < 0.18 ? r : Math.min(0.95, 0.12 + r * 1.35)), plat = (p, r, g = 0, c = 0) => o.plat(p, clair(r), g, c);
  const plein = (pts, r, g = 0, c = 0) => { const p = o.trace(pts); plat(p, r, g, c); return p; }, bloc = (u, v, l, h, r, g = 0, c = 0) => { const p = o.boite(u, v, l, h); plat(p, r, g, c); return p; };
  /* Le décor prend la lumière des lampes : une teinte douce, plus forte en bas, quand le quartier est à moitié allumé. */
  const baigne = (p, v, h, t, bas = 0.3, haut = 0.12, s = 0.3) => { o.eclaire(p, v, h, t, bas, haut, s); return p; };
  const fil = (pts, ep, r, g = 0) => o.trait(o.ligne(pts), ep, clair(r), g), boule = (u, v, r, a, g = 0, c = 0, r2 = r) => { const p = o.rond(u, v, r, r2); plat(p, a, g, c); return p; };
  const lampe = (u, v, s, t = OR, r = 3.4) => o.lueur(o.rond(u, v, r), t, 1, s);
  const reverbere = (u, v, h, s, t = OR) => { fil([[u, v], [u, v + h]], 2, 0.16); boule(u, v + h + 3, 5, 0.3, 0.2); lampe(u, v + h + 3, s, t, 4); };
  /* Un arbre rond et un sapin : la lumière du soir accroche le haut. */
  const arbre = (u, v, h, r) => { fil([[u, v - 6], [u + 1, v + h - r * 0.6]], 4.5, 0.14, 0.04); for (const [x, y, k] of [[-0.62, -0.1, 0.62], [0.6, -0.16, 0.66], [0, 0.3, 0.86]]) baigne(boule(u + x * r, v + h + y * r, r * k, 0.24, 0.03), v + h - r, r * 2, TU, 0.42, 0.2, 0.45); for (const [x, y, k] of [[0.42, 0.42, 0.4], [-0.3, 0.66, 0.34], [0.78, 0.02, 0.28]]) baigne(boule(u + x * r, v + h + y * r, r * k, 0.3, 0.24, 0.06), v + h - r, r * 2, TU, 0.5, 0.34, 0.45); };
  const sapin = (u, v, h) => { bloc(u - 2, v - 8, 4, 14, 0.13); rep(4, (i) => { const y = v + 4 + (i * h) / 5, l = (h * 0.3) * (1 - i * 0.2); baigne(plein([[u - l, y], [u + l, y], [u, y + h * 0.4]], 0.2, 0.02), v, h, TU, 0.36, 0.2, 0.45); plein([[u + l * 0.15, y], [u + l, y], [u, y + h * 0.4]], 0.24, 0.24); }); };
  const guirlande = (u0, v0, u1, v1, n, creux, s0 = 0, s1 = 1, T = [OR, RO, TU, JA]) => { const P = (t) => [u0 + (u1 - u0) * t, v0 + (v1 - v0) * t - creux * 4 * t * (1 - t)]; fil(Array.from({ length: 13 }, (_, i) => P(i / 12)), 1.4, 0.16); rep(n, (i) => { const [x, y] = P((i + 0.5) / n); lampe(x, y - 3, 0.06 + 0.88 * (s0 + ((s1 - s0) * i) / n), T[i % T.length], 2.9); }); };
  /* De l'eau : elle prend la couleur du ciel, rayée de reflets. haut : la hauteur de la rive d'en face. */
  const eau = (pts, haut, l) => { baigne(plein(pts, 0.2, 0.05, 0.5), BAS, haut - BAS, 0.72, 0.3, 0.3, 0.25); let g = 7; const h = () => ((g = (g * 137 + 41) % 1009) / 1009); rep(16, (i) => { const v = BAS + 24 + ((haut - BAS - 30) * i) / 16, k = 1 - i / 22, w = (10 + 34 * h()) * k, u = l / 2 + (h() - 0.5) * l * 0.5 * k; bloc(u - w / 2, v, w, 1.6, 0.34, 0.3, 0.8); }); };
  const reflet = (u, v0, v1, s, t) => rep(4, (i) => { const v = v0 - ((v0 - v1) * (i + 0.5)) / 4, w = 9 - i * 1.4; o.lueur(o.boite(u - w / 2, v, w, 1.8), t, 0.55 - i * 0.1, s); });
  const sol = (l, h, r = 0.24, g = 0.05, bosse = 8, t = TU) => baigne(plein([[0, BAS], [l, BAS], [l, h], [l * 0.75, h + bosse, l * 0.5, h + bosse * 0.4], [l * 0.25, h - bosse * 0.4, 0, h]], r, g), BAS, h - BAS, t, 0.2, 0.36, 0.25);
  const fenetre = (u, v, l, h, s, t = OR) => { bloc(u - 1.5, v - 1.5, l + 3, h + 3, 0.09); bloc(u, v, l, h, 0.1, 0.04, 0.3); o.lueur(o.boite(u, v, l, h), t, 0.9, s); };

  const E = {
    /* Une rivière coupe la rue ; un vieux pont de pierre l'enjambe au fond, une barque attend. */
    riviere: [400, 150, () => {
      const l = 400; eau([[36, BAS], [364, BAS], [300, 66], [100, 66]], 66, l); baigne(plein([[0, BAS], [50, BAS], [70, 20, 112, 66], [40, 74, 0, 40]], 0.26, 0.05), BAS, 100, TU, 0.2, 0.4); baigne(plein([[l, BAS], [350, BAS], [330, 20, 288, 66], [360, 74, l, 40]], 0.28, 0.16), BAS, 100, TU, 0.2, 0.4);
      const pont = o.trace([[70, 52], [108, 52], [112, 84, 146, 84], [176, 84, 180, 52], [220, 52], [224, 84, 256, 84], [288, 84, 292, 52], [330, 52], [330, 88], [200, 116, 70, 88]]); o.vol(pont, 70, 260, 52, 56, 0.72, 0.45); baigne(pont, 52, 56, PE, 0.62, 0.4, 0.2); fil([[70, 92], [200, 120, 330, 92]], 3, 0.7, 0.4); for (const u of [146, 256]) fil([[u - 36, 54], [u - 33, 88, u, 88], [u + 33, 88, u + 36, 54]], 2, 0.3, 0.3);
      rep(5, (i) => { const u = 92 + i * 54, v = 95 + 11 * (1 - ((u - 200) / 130) ** 2); reverbere(u, v, 20, th(i, 6), OR); reflet(u, 46, 4, th(i, 6), OR); });
      plein([[150, 6], [214, 6], [222, 20], [142, 20]], 0.5, 0.4); fil([[182, 20], [182, 52]], 2, 0.3, 0.2); lampe(182, 54, th(5, 6), RO, 3.6); reflet(182, 2, -14, th(5, 6), RO); sapin(24, 44, 62); arbre(376, 46, 46, 22); } ],
    /* Un parc : de grands arbres, un banc, un jet d'eau. */
    parc: [360, 170, () => {
      const l = 360; sol(l, 4, 0.24, 0.06, 14); plein([[120, BAS], [236, BAS], [210, -6, 226, 8], [160, 10], [158, -8, 120, BAS]], 0.42, 0.16); arbre(42, 8, 92, 34); arbre(104, 8, 58, 24); arbre(318, 8, 104, 36); arbre(268, 8, 50, 21);
      plat(o.rond(190, 14, 44, 9), 0.46, 0.3); plat(o.rond(190, 16, 38, 6), 0.14, 0.05, 0.7); bloc(186, 14, 8, 20, 0.4, 0.3); for (const s of [-1, 1]) for (const [d, h] of [[26, 44], [14, 56]]) fil([[190, 34], [190 + s * d * 0.5, h + 8, 190 + s * d, 18]], 1.8, 0.45, 0.4); rep(5, (i) => lampe(160 + i * 15, 12, th(i + 2, 9), TU, 2.8));
      bloc(66, 12, 34, 3, 0.5, 0.3); bloc(66, 20, 34, 3, 0.5, 0.3); for (const u of [69, 95]) bloc(u, 2, 2.4, 22, 0.3); [[136, 0], [244, 1], [296, 7], [20, 8]].forEach(([u, i]) => reverbere(u, 2, 42, th(i, 9), OR)); } ],
    /* Le marché : quatre étals rayés, une guirlande. */
    marche: [380, 130, () => {
      const l = 380; sol(l, 0, 0.3, 0.08, 0, PE); for (const u of [10, 190, 370]) fil([[u, 0], [u, 112]], 3, 0.2, 0.1);
      [[26, RO], [108, JA], [206, TU], [288, PE]].forEach(([u, t], i) => { const s = th(i, 5); bloc(u + 3, 0, 3, 52, 0.3, 0.2); bloc(u + 62, 0, 3, 52, 0.3, 0.2); baigne(bloc(u, 0, 68, 24, 0.44, 0.16), 0, 24, t, 0.5, 0.3, s); bloc(u - 2, 24, 72, 4, 0.7, 0.4); o.lueur(o.boite(u + 7, 29, 54, 20), t, 0.4, s); rep(5, (k) => { const p = o.rond(u + 12 + k * 11, 32, 5, 4.4); plat(p, 0.4, 0.3); o.lueur(p, [JA, OR, PE][(k + i) % 3], 0.95, s); }); rep(6, (k) => { const x = u - 6 + k * 13.4, p = o.trace([[x, 50], [x + 6.7, 45, x + 13.4, 50], [x + 11.4, 68], [x + 2, 68]]); plat(p, k % 2 ? 0.7 : 0.4, k % 2 ? 0.4 : 0.1); if (!(k % 2)) o.lueur(p, t, 0.75, s); }); });
      guirlande(10, 112, 190, 112, 11, 14, 0.05, 0.6); guirlande(190, 112, 370, 112, 11, 14, 0.4, 1); } ],
    /* Le petit port : trois voiliers et un ponton. */
    port: [400, 180, () => {
      const l = 400; eau([[0, BAS], [l, BAS], [l, 40], [0, 40]], 40, l); bloc(0, 38, l, 5, 0.34, 0.16); rep(9, (i) => bloc(10 + i * 46, 14, 4, 30, 0.16));
      [[84, 120, 0.9, OR], [196, 158, 1.15, RO], [320, 132, 1, TU]].forEach(([u, h, k, t], i) => { baigne(plein([[u - 46 * k, 22], [u + 46 * k, 22], [u + 34 * k, 2], [u - 32 * k, 2]], 0.66, 0.5), 2, 20, t, 0.6, 0.6, th(i * 2, 6)); bloc(u - 16 * k, 22, 34 * k, 9, 0.5, 0.3); fenetre(u - 10 * k, 24, 7, 4, th(i * 2, 6)); fenetre(u + 4 * k, 24, 7, 4, th(i * 2, 6)); fil([[u, 24], [u, h]], 2.2, 0.3, 0.3); baigne(plein([[u - 3, 34], [u - 3, h - 8], [u - 38 * k, 34]], 0.5, 0.12, 0.1), 34, h - 40, t, 0.7, 0.42, th(i * 2 + 1, 6)); baigne(plein([[u + 4, 34], [u + 4, h - 24], [u + 32 * k, 34]], 0.62, 0.45), 34, h - 50, t, 0.8, 0.52, th(i * 2 + 1, 6)); guirlande(u, h - 2, u - 44 * k, 24, 5, 0, i / 4, i / 4 + 0.3, [t]); lampe(u, h + 3, th(i * 2 + 1, 6), RG, 3); reflet(u, 0, -14, th(i * 2, 6), t); }); } ],
    /* Le camping : deux tentes, un feu, la forêt. */
    camping: [350, 160, () => {
      const l = 350; [[16, 118], [52, 88], [300, 130], [336, 96], [256, 84]].forEach(([u, h]) => sapin(u, 6, h)); sol(l, 6, 0.22, 0.05, 10);
      [[72, 88, 62, OR, 0], [214, 70, 50, RO, 2]].forEach(([u, w, h, t, i]) => { const p = o.trace([[u, 2], [u + w, 2], [u + w / 2, h]]); plat(p, 0.46, 0.2); o.lueur(p, t, 0.62, th(i, 5)); plein([[u + w * 0.62, 2], [u + w, 2], [u + w / 2, h]], 0.56, 0.5); const q = o.trace([[u + w * 0.38, 2], [u + w * 0.62, 2], [u + w / 2, h * 0.62]]); plat(q, 0.1); o.eteint(q); fil([[u + w / 2, h], [u + w / 2, h + 8]], 2, 0.3); });
      for (const [a, b] of [[172, 194], [194, 172]]) fil([[a, 2], [b, 8]], 4, 0.16); for (const [w, h, t, f] of [[11, 32, RG, 0.8], [7.5, 23, 0.941, 0.95], [4, 14, JA, 1]]) o.lueur(o.trace([[183 - w, 6], [183 + w, 6], [183 + w, h * 0.55, 183, 6 + h], [183 - w, h * 0.55, 183 - w, 6]]), t, f, th(1, 5)); guirlande(116, 70, 239, 58, 9, 8, 0.6, 1, [OR, JA]); } ],
    /* L'étang : des lanternes flottent entre les roseaux. Le trou le plus bas, on voit loin derrière. */
    etang: [330, 90, () => {
      const l = 330; sol(l, 12, 0.24, 0.06, 6); plat(o.rond(168, -4, 124, 20), 0.16, 0.05, 0.6); rep(5, (i) => bloc(84 + i * 34, -12 + (i % 3) * 7, 26, 1.6, 0.34, 0.3, 0.8));
      [[92, 0], [138, 8], [182, -4], [226, 7], [256, -2]].forEach(([u, v], i) => { const p = o.boite(u - 6, v, 12, 13); plat(p, 0.5, 0.3); o.lueur(p, [OR, RO, JA, PE, OR][i], 0.95, th(i, 5)); bloc(u - 8, v - 2, 16, 2.6, 0.2); reflet(u, v - 3, v - 14, th(i, 5), OR); });
      rep(16, (i) => { const u = i < 8 ? 26 + i * 5.4 : 268 + (i - 8) * 5.4, h = 30 + ((i * 23) % 31); fil([[u, 0], [u + 1, h * 0.6, u + ((i % 3) - 1) * 5, h]], 1.8, 0.24, 0.14); if (i % 2) plat(o.rond(u + ((i % 3) - 1) * 5, h, 2.4, 6), 0.34, 0.24); }); arbre(12, 12, 40, 18);
      boule(156, 24, 7, 0.6, 0.5, 0, 4.4); boule(163, 30, 3.4, 0.6, 0.5); } ],
    /* L'alpage : d'où vient le fromage du Raclette Palace. */
    alpage: [460, 210, () => {
      const l = 460; for (const [a, b, c, h] of [[20, 270, 150, 196], [190, 440, 318, 160]]) { baigne(plein([[a, 20], [b, 20], [c, h]], 0.3, 0.03), 20, h, VI, 0.5, 0.36, 0.4); baigne(plein([[c, h], [b, 20], [c + 14, 20], [c - 10, h * 0.55]], 0.34, 0.34), 20, h, RO, 0.36, 0.3, 0.4); plein([[c, h], [c + (b - c) * 0.27, h - (h - 20) * 0.27], [c + 12, h - 30], [c, h - 42], [c - 14, h - 28], [c + (a - c) * 0.27, h - (h - 20) * 0.27]], 0.85, 0.5, 0.2); baigne(o.trace([[c, h], [c + (b - c) * 0.27, h - (h - 20) * 0.27], [c + 12, h - 30], [c, h - 42], [c - 14, h - 28], [c + (a - c) * 0.27, h - (h - 20) * 0.27]]), h - 50, 50, OR, 0.6, 0.85, 0.7); }
      baigne(plein([[0, BAS], [l, BAS], [l, 22], [370, 78, 250, 34], [130, 12, 0, 46]], 0.26, 0.08), BAS, 100, TU, 0.26, 0.5, 0.25); sapin(34, 38, 60); sapin(66, 30, 44); sapin(432, 32, 72);
      baigne(bloc(330, 48, 74, 34, 0.4, 0.2), 48, 34, 0.941, 0.6, 0.45, th(0, 5)); baigne(plein([[318, 78], [416, 78], [367, 112]], 0.56, 0.44), 78, 34, RO, 0.7, 0.5, th(1, 5)); bloc(388, 96, 8, 18, 0.4, 0.2); fenetre(341, 58, 14, 13, th(0, 5), OR); fenetre(379, 58, 14, 13, th(1, 5), OR); fenetre(361, 48, 12, 22, th(2, 5), PE); lampe(367, 92, th(3, 5), JA, 4.5);
      [[126, 12, 1], [204, 18, -1], [272, 14, 1]].forEach(([u, v, s], i) => { for (const d of [-13, -7, 7, 13]) bloc(u + d - 1.6, v - 2, 3.2, 14, 0.5, 0.2); plat(o.rond(u, v + 18, 18, 9.5), 0.88, 0.5); plat(o.rond(u - 5 * s, v + 20, 6, 4.4), 0.16); plat(o.rond(u + 7 * s, v + 15, 4.6, 3.4), 0.16); plat(o.rond(u + 21 * s, v + 25, 7, 5.4), 0.8, 0.44); fil([[u + 18 * s, v + 31], [u + 15 * s, v + 36]], 2, 0.5); fil([[u + 23 * s, v + 31], [u + 26 * s, v + 36]], 2, 0.5); lampe(u + 17 * s, v + 15, th(i + 2, 6), JA, 3); });
      rep(12, (i) => bloc(i * 38 + 6, -20, 3, 26, 0.46, 0.2)); for (const v of [-6, 0]) bloc(0, v, l, 2, 0.46, 0.2); } ],
    /* La plage : du sable, deux parasols, presque rien. */
    plage: [360, 100, () => {
      const l = 360; baigne(plein([[0, BAS], [l, BAS], [l, 8], [280, 26, 190, 10], [90, -4, 0, 18]], 0.36, 0.34), BAS, 50, JA, 0.3, 0.5, 0.25);
      [[92, 66, RO], [226, 74, TU]].forEach(([u, h, t], i) => { fil([[u, 4], [u + 4, h]], 2.6, 0.4, 0.3); rep(6, (k) => { const a = u - 34 + k * 12.6, p = o.trace([[a, h - 8], [a + 12.6, h - 8], [u + 4, h + 14]]); plat(p, k % 2 ? 0.86 : 0.4, k % 2 ? 0.5 : 0.1); if (!(k % 2)) o.lueur(p, t, 0.8, th(i, 5)); }); fil([[u + 18, 8], [u + 36, 12], [u + 52, 32]], 3, 0.5, 0.4); fil([[u + 24, 2], [u + 24, 12]], 2, 0.4); fil([[u + 40, 2], [u + 40, 16]], 2, 0.4); });
      const p = o.trace([[166, 2], [176, 2], [182, 40, 171, 72], [160, 40, 166, 2]]); plat(p, 0.7, 0.5); o.neon(o.ligne([[171, 6], [171, 64]]), JA, 2.4, 1, th(2, 5)); boule(318, 20, 8, 0.7, 0.5); guirlande(20, 62, 92, 72, 6, 9, 0.5, 0.9); guirlande(230, 80, 346, 60, 8, 12, 0.6, 1); fil([[20, 4], [20, 62]], 2.6, 0.3); fil([[346, 6], [346, 60]], 2.6, 0.3); } ],
    /* Le terrain de basket, sous ses projecteurs. */
    terrain: [320, 170, () => {
      const l = 320; sol(l, 0, 0.34, 0.12, 0, 0.941); rep(9, (i) => bloc(12 + i * 37, 0, 2, 58, 0.24, 0.1)); for (let i = 0; i < 24; i++) { const u = 12 + i * 12.4; fil([[u, 4], [Math.min(308, u + 40), 56]], 0.8, 0.22, 0.06); fil([[u, 56], [Math.min(308, u + 40), 4]], 0.8, 0.22, 0.06); } bloc(12, 56, 298, 2.4, 0.3, 0.2);
      [[64, 1], [256, -1]].forEach(([u, s], i) => { bloc(u - 2, 0, 5, 84, 0.3, 0.2); const p = o.boite(u + (s > 0 ? 4 : -9), 68, 6, 38); plat(p, 0.9, 0.5); o.neon(p, OR, 2, 1, th(i * 2, 4)); o.neon(o.ligne([[u + s * 10, 76], [u + s * 30, 76]]), 0.941, 3, 1, th(i * 2, 4)); for (const d of [12, 20, 28]) fil([[u + s * d, 75], [u + s * 20 + (d - 20) * 0.5 * s, 60]], 1, 0.6, 0.3); });
      boule(166, 92, 7, 0.6, 0.4); o.lueur(o.rond(166, 92, 7), 0.941, 0.95, th(1, 4)); for (const [u, i] of [[14, 1], [306, 3]]) { fil([[u, 0], [u, 142]], 3, 0.22, 0.16); bloc(u - 15, 140, 30, 14, 0.2); rep(3, (k) => lampe(u - 9 + k * 9, 147, th(i, 4), OR, 3.6)); } } ],
  };
  const LISTE = Object.keys(E).map((n) => { const [l, h, dessin] = E[n]; BATIMENTS.PLANS['espace-' + n] = { l, h, peint(x) { o = x; dessin(); } }; return 'espace-' + n; });
  return { LISTE };
})();
