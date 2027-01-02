(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="ctx-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#ctx-${n})`;
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const lampe = (x, y) => G(x, y, lueur('ctx-lp', 0, -18, 80, 60, '#ffca7a', 0.5) + R(-22, -8, 44, 8, U('laiton'), tr(2)) + L('M0-8V-36', '#d89c36', 7) + F('M-36-30Q-32-58 0-58T36-30Z', '#2f8a7a', tr(3)) + `<ellipse cy="-30" rx="32" ry="5" fill="#fff0bc" ${tr(2)}/>`);
  const defs = () => `<defs>${lg('bois', ['#bd7a45', '#7c4424', '#45200f'], 1, 1)}${lg('tiroir', ['#cd8b52', '#8d522b'])}${lg('laiton', ['#ffeeb4', '#d89c36', '#764a14'], 1, 1)}${lg('cuivre', ['#5a2410', '#ffb27a', '#b9592c', '#481a08'], 1, 0)}${lg('papier', ['#fffaf0', '#f0dfbd'])}${lg('acier', ['#e4eaf6', '#8b95b4', '#3c4366'], 1, 0)}${lg('nuit', ['#1d2156', '#6a4a86', '#d98a78'])}${lg('sol', ['#6d4a55', '#36202c'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0e0714" opacity=".5"/>`;
  const vis = (x, y) => rond(x, y, 4.5, U('laiton'), tr(1.5)) + L(`M${x - 3} ${y + 2}l6-4`, ENCRE, 1.4);
  const lignes = (x, y, w, n, pas = 10, c = '#8a6a55') => fois(n, (i) => R(x, y + i * pas, w * [1, 0.8, 0.92, 0.68][i % 4], 4, c, 'rx="2" opacity=".8"'));
  const feuille = (x, y, a, s = 1) => G(x, y, R(-24, -30, 48, 60, U('papier'), `rx="3" ${tr(2)}`) + lignes(-17, -20, 34, 5), s, a);
  const plaque = (x, y, l, txt, t = 19) => R(x - l / 2, y, l, t + 11, U('laiton'), `rx="6" ${tr(2.5)}`) + T(x, y + t + 3, txt, t, ENCRE);

  /* La fenêtre de contexte : un silo de verre qui se remplit couche après couche, sa limite en haut. Base en 0,0 ; 200 de large. */
  const silo = () => {
    const couche = (y, h, c) => R(-82, y, 164, h, c) + R(-82, y, 164, 4, '#fff', 'opacity=".45"');
    return ombre(0, 2, 128, 14)
      + [-80, 58].map((x) => R(x, -46, 22, 44, U('laiton'), `rx="4" ${tr(3)}`)).join('') + R(-108, -66, 216, 30, U('cuivre'), `rx="9" ${tr(4)}`)
      + R(-84, -452, 168, 388, '#191238', tr(3))
      + couche(-112, 48, '#6c56c9') + lignes(-66, -102, 120, 3, 12, '#e4dcff')
      + couche(-150, 38, '#1f9a9a') + [-54, -18, 18, 54].map((x) => G(x, -130, rond(0, 0, 10, '#d8fbfa') + fois(6, (i) => R(-3, -14, 6, 8, '#d8fbfa', `transform="rotate(${i * 60})"`)) + rond(0, 0, 4, '#1f9a9a'))).join('')
      /* les résultats d'outils : le gros du remplissage */
      + couche(-324, 174, '#d9862c') + fois(5, (i) => G((i % 2 ? 8 : -8), -306 + i * 33, R(-64, -12, 128, 27, U('papier'), `rx="5" ${tr(2)}`) + L('M-52-3l7 5-7 5', '#b0641c', 3) + lignes(-34, -5, 84, 2, 10)))
      + couche(-366, 42, '#c2496f') + lignes(-66, -356, 100, 1, 10, '#ffe0ea') + lignes(-34, -340, 100, 1, 10, '#ffe0ea')
      + R(-84, -452, 168, 388, 'none', `stroke="#cfe0ff" stroke-width="5" opacity=".75"`) + R(-72, -444, 13, 368, '#fff', 'rx="6" opacity=".18"') + R(58, -444, 5, 368, '#fff', 'rx="2" opacity=".14"')
      + fois(13, (i) => R(66, -430 + i * 28, i % 3 ? 10 : 18, 3, '#fff', 'opacity=".6"'))
      + L('M-96-408H96', '#ff5b6e', 5, 'stroke-dasharray="14 9"') + [-1, 1].map((k) => F(`M${k * 98}-408l${k * 20}-12v24z`, '#ff5b6e', tr(2.5))).join('')
      + R(-100, -478, 200, 28, U('cuivre'), `rx="9" ${tr(4)}`) + F('M-56-478Q0-512 56-478Z', U('cuivre'), tr(3.5)) + plaque(0, -62, 92, '200k', 18) + [-92, 92].map((x) => vis(x, -51)).join('');
  };
  /* La mémoire : le classeur, sur ses pieds, un tiroir ouvert avec ses fiches. Base en 0,0 ; 250 de large. */
  const classeur = (orne = false) => {
    const tiroir = (x, y) => R(x, y, 94, 80, U('tiroir'), `rx="6" ${tr(3)}`) + R(x + 6, y + 6, 82, 68, 'none', 'stroke="#f0b884" stroke-width="1.5" opacity=".5"') + R(x + 25, y + 16, 44, 18, U('laiton'), tr(1.5)) + R(x + 29, y + 19, 36, 12, '#fff3d6') + L(`M${x + 33} ${y + 54}q14 13 28 0`, U('laiton'), 7);
    return ombre(0, 2, 150, 14)
      + [-104, 82].map((x) => F(`M${x} -40h22l-5 40h-12z`, U('bois'), tr(3)) + R(x + 3, -8, 16, 8, U('laiton'), tr(2))).join('')
      + R(-118, -320, 236, 282, U('bois'), `rx="8" ${tr(5)}`) + F('M118-312l14 10v254l-14 10z', '#3a180a', tr(3)) + R(-132, -338, 264, 22, U('bois'), `rx="6" ${tr(4)}`) + L('M-122-333h244', '#ffcc92', 3, 'opacity=".6"')
      + [-101, 7].map((x) => [0, 1, 2].map((j) => tiroir(x, -303 + j * 86)).join('')).join('')
      /* le tiroir ouvert */
      + R(0, -226, 108, 92, '#180a05') + F('M2-218L-10-178H124L112-218Z', '#3a1c0c', tr(3)) + fois(4, (i) => R(6 + i * 2, -258 + i * 14, 96 - i * 2, 58, U('papier'), `rx="3" ${tr(2)}`) + R(16 + i * 24, -268 + i * 14, 24, 12, ['#ffd45c', '#6fd6c0', '#ff8aa8', '#a9a0ff'][i], `rx="2" ${tr(1.5)}`)) + lignes(24, -202, 66, 2)
      + R(-12, -180, 138, 66, U('tiroir'), `rx="7" ${tr(4)}`) + plaque(57, -172, 62, 'MEM', 17) + L('M40-132q17 12 34 0', U('laiton'), 8)
      + [-108, 108].map((x) => vis(x, -310) + vis(x, -50)).join('') + (orne ? lampe(-62, -338) + [0, 1, 2].map((i) => R(22 + i * 3, -348 - i * 11, 70, 10, ['#7a3450', '#3a6070', '#a0703a'][i], `rx="2" ${tr(2)}`)).join('') : '');
  };
  /* Résumer : la presse fait des vieux tours une seule fiche. */
  const presse = (x, y) => G(x, y, ombre(0, 2, 100) + R(-84, -18, 168, 18, U('cuivre'), `rx="5" ${tr(3)}`) + [-70, 56].map((a) => R(a, -128, 14, 112, U('bois'), tr(2.5))).join('')
    + fois(5, (i) => R(-46 + (i % 2) * 4, -26 - i * 8, 90, 8, U('papier'), tr(1.5))) + R(-52, -74, 104, 18, U('bois'), `rx="3" ${tr(3)}`)
    + R(-7, -148, 14, 74, U('acier'), tr(2)) + fois(6, (i) => L(`M-7 ${-142 + i * 11}l14 6`, '#3c4366', 2)) + R(-86, -132, 172, 18, U('bois'), `rx="5" ${tr(3)}`) + R(-46, -156, 92, 9, U('laiton'), `rx="4" ${tr(2)}`) + [-46, 46].map((a) => rond(a, -151.5, 9, U('laiton'), tr(2))).join(''));
  const resume = (x, y) => G(x, y, ombre(0, 2, 56, 7) + F('M-46 0L-38-16H38L46 0Z', U('bois'), tr(2.5)) + G(0, -58, R(-42, -46, 84, 98, U('papier'), `rx="4" ${tr(3)}`) + R(-42, -46, 84, 20, '#e0912e', tr(2.5)) + lignes(-30, -14, 60, 4, 13) + rond(34, 44, 13, '#1f9a6c', tr(2.5)) + L('M28 44l5 5 8-10', '#fff', 3.5), 1, 5));
  /* Effacer : la corbeille, où partent les vieux résultats d'outils. */
  const corbeille = (x, y) => G(x, y, ombre(0, 2, 72) + feuille(-22, -96, -24) + feuille(16, -108, 14) + feuille(34, -88, 38, 0.85)
    + F('M-54-92H54L40 0H-40Z', '#241a3a', 'opacity=".7"') + fois(7, (i) => L(`M${-54 + i * 18} -92L${-40 + i * 13.3} 0`, U('acier'), 3.5)) + [-62, -30].map((a) => L(`M${a * -0.08 - 48} ${a}H${48 + a * 0.08}`, U('acier'), 3)).join('')
    + R(-60, -100, 120, 13, U('acier'), `rx="6" ${tr(2.5)}`) + R(-44, -8, 88, 10, U('acier'), `rx="4" ${tr(2.5)}`));
  const fleche = (x, y, k = 1) => G(x, y, F('M-26-9H4V-22L32 0 4 22V9H-26Z', '#ffd066', tr(3)) + L('M-20-4H6', '#fff', 3, 'opacity=".7"'), k);
/* Le signe du bâtiment : le caquelon qui déborde, ses deux piques, sa flamme. Base en 0,0. */
  const fondue = () => lueur('ctx-fo', 0, -220, 200, 200, '#ff9ac0', 0.25)
    + F('M-52 0Q-36-44 0-78Q36-44 52 0Z', '#ffb347', tr(3.5)) + F('M-26 0Q-16-26 0-52Q16-26 26 0Z', '#ffe95a') + R(-68, -6, 136, 12, U('cuivre'), `rx="5" ${tr(3)}`)
    + R(-172, -228, 52, 22, '#ff8fb8', `rx="11" ${tr(3.5)}`) + F('M-134-240H134Q126-92 52-68H-52Q-126-92-134-240Z', '#e4557e', tr(5)) + L('M-118-200Q-106-100-48-80H48Q106-100 118-200', '#ffb0cc', 7)
    + L('M-48-272L-96-392', ENCRE, 13) + L('M-48-272L-96-392', '#fff4c4', 7) + L('M52-272L98-396', ENCRE, 13) + L('M52-272L98-396', '#fff4c4', 7)
    + R(-124, -420, 46, 36, '#7ff4ff', `rx="7" ${tr(3.5)}`) + R(78, -424, 46, 36, '#ffb347', `rx="7" ${tr(3.5)}`)
    + F('M-152-258Q-130-292-62-288Q-20-312 28-286Q92-308 146-284Q162-262 142-232H136Q130-166 110-164Q90-166 88-232H52Q46-102 24-100Q2-102-2-232H-68Q-74-148-94-146Q-114-148-118-232H-142Z', '#ffe95a', tr(4))
    + [[-78, -254, 17], [-6, -266, 24], [82, -258, 18], [22, -138, 13]].map(([x, y, r]) => rond(x, y, r, '#ffc98a', 'stroke="#a8542a" stroke-width="4"')).join('')
    + [[-26, -340, 10, 15], [4, -312, 12, 19], [34, -356, 9, 13]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#ffe95a" stroke="${ENCRE}" stroke-width="3"/>`).join('')
    + [-90, -20, 66].map((x) => L(`M${x}-268q14-8 28-4`, '#fff', 4, 'opacity=".8"')).join('');
  /* La fenêtre de la salle, et la lampe. */
  const fenetre = () => {
    const h = des(9);
    return lueur('ctx-fe', 1310, 170, 250, 220, '#c9a8ff', 0.22)
      + F('M1170 268V130Q1170 22 1310 22T1450 130V268Z', U('nuit'), `stroke="${U('bois')}" stroke-width="18"`)
      + fois(34, () => rond(1186 + h() * 248, 70 + h() * 100, 0.8 + h() * 1.3, '#fff', 'opacity=".7"')) + rond(1376, 100, 23, '#fff0cf') + rond(1386, 92, 20, '#2a2a60')
      + F('M1179 259V214L1228 178L1268 216L1330 160L1388 214L1418 196L1441 220V259Z', '#2c2152')
      + L('M1310 30V262M1176 150H1444', U('bois'), 9) + F('M1170 268V130Q1170 22 1310 22T1450 130V268Z', 'none', tr(3)) + R(1148, 268, 324, 18, U('bois'), `rx="5" ${tr(3)}`);
  };
  function art() {
    const parquet = R(0, 158, 1600, 102, U('sol')) + R(0, 150, 1600, 12, U('bois')) + R(0, 150, 1600, 3, '#e8a870') + fois(4, (i) => R(0, 180 + i * 22, 1600, 2.5, '#1d0d18', 'opacity=".6"')) + L(fois(24, (i) => `M${(i * 271) % 1600} ${180 + (i % 4) * 22}v22`), '#1d0d18', 2.5, 'opacity=".6"');
    return ciel(defs() + G(852, 112, fenetre(), 0.4))
      + sol(lueur('ctx-s', 800, 190, 660, 90, '#ffbf80', 0.22) + parquet)
      + gauche(lueur('ctx-g', 130, 380, 190, 300, '#b9a0ff', 0.2) + `<g class="ctx-si">${G(120, 672, silo(), 1)}</g><style></style>`
        /* effacer, puis résumer : les deux gestes qui vident le silo */
        + R(236, 392, 162, 14, U('bois'), `rx="4" ${tr(3)}`) + F('M374 406h16v8l-34 30v-14z', U('laiton'), tr(2)) + G(318, 392, corbeille(0, 0), 0.92)
        + R(236, 664, 162, 14, U('bois'), `rx="4" ${tr(3)}`) + F('M374 678h16v8l-34 22v-14z', U('laiton'), tr(2)) + G(316, 664, presse(0, 0), 0.8))
      + droite(`<g class="ctx-m">${G(200, 674, classeur(), 0.74)}</g><style></style>` + G(200, 424, fondue(), 0.76))
      + haut(lueur('ctx-t', 195, 160, 190, 140, '#c9a8ff', 0.25) + R(0, 274, 390, 11, U('bois'), `rx="4" ${tr(2.5)}`) + G(60, 274, silo(), 0.51) + G(200, 272, fondue(), 0.54) + G(330, 274, classeur(true), 0.4));
  }
  DECORS['contexte-memoire'] = { ...DECORS['contexte-memoire'], art, fond: 'linear-gradient(#171233,#33214f 40%,#5a3560 74%,#1d1020)' };
})();
