(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="ctx-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#ctx-${n})`;
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const lampe = (x, y) => G(x, y, lueur('ctx-lp', 0, -18, 80, 60, '#ffca7a', 0.5) + R(-22, -8, 44, 8, U('laiton'), tr(2)) + L('M0-8V-36', '#d89c36', 7) + F('M-36-30Q-32-58 0-58T36-30Z', '#2f8a7a', tr(3)) + `<ellipse cy="-30" rx="32" ry="5" fill="#fff0bc" ${tr(2)}/>`);
  const defs = () => `<defs>${lg('bois', ['#bd7a45', '#7c4424', '#45200f'], 1, 1)}${lg('tiroir', ['#cd8b52', '#8d522b'])}${lg('laiton', ['#ffeeb4', '#d89c36', '#764a14'], 1, 1)}${lg('cuivre', ['#5a2410', '#ffb27a', '#b9592c', '#481a08'], 1, 0)}${lg('papier', ['#fffaf0', '#f0dfbd'])}${lg('acier', ['#e4eaf6', '#8b95b4', '#3c4366'], 1, 0)}${lg('nuit', ['#1d2156', '#6a4a86', '#d98a78'])}${lg('sol', ['#6d4a55', '#36202c'])}${lg('email', ['#5a0d18', '#d9404a', '#a81c2c', '#46080f'], 1, 0)}${lg('fromage', ['#fff1b0', '#ffd257', '#e29a22'])}${lg('coulee', ['#c98016', '#ffe07a', '#f2b733', '#b8700f'], 1, 0)}${lg('pain', ['#f6d197', '#b4722f'], 1, 1)}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0e0714" opacity=".5"/>`;
  const vis = (x, y) => rond(x, y, 4.5, U('laiton'), tr(1.5)) + L(`M${x - 3} ${y + 2}l6-4`, ENCRE, 1.4);
  const lignes = (x, y, w, n, pas = 10, c = '#8a6a55') => fois(n, (i) => R(x, y + i * pas, w * [1, 0.8, 0.92, 0.68][i % 4], 4, c, 'rx="2" opacity=".8"'));
  const feuille = (x, y, a, s = 1) => G(x, y, R(-24, -30, 48, 60, U('papier'), `rx="3" ${tr(2)}`) + lignes(-17, -20, 34, 5), s, a);
  const plaque = (x, y, l, txt, t = 19) => R(x - l / 2, y, l, t + 11, U('laiton'), `rx="6" ${tr(2.5)}`) + T(x, y + t + 3, txt, t, ENCRE);

  /* La fenêtre de contexte : un silo de verre qui se remplit couche après couche, sa limite en haut. Base en 0,0 ; 200 de large. */
  const silo = () => {
    const couche = (y, h, c) => R(-82, y, 164, h, c) + R(-82, y, 164, 4, '#fff', 'opacity=".45"');
    return ombre(0, 2, 112, 13)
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
  /* La fondue qui déborde (la fenêtre de contexte pleine) : caquelon de fonte émaillée rouge, réchaud de laiton. Posé sur y 0. */
  const fondue = () => {
    const coulee = (d, reflet) => F(d, U('coulee'), tr(2.8)) + L(reflet, '#fff6cc', 3.5, 'opacity=".8"');
    /* Une longue pique : la tige d'acier plonge dans le fromage, manche de bois, bague de couleur au bout. */
    const pique = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, l = Math.hypot(x2 - x1, y2 - y1); return G(x1, y1, R(0, -3.5, l - 74, 7, U('acier'), tr(1.8)) + R(l - 80, -6, 12, 12, U('laiton'), `rx="2" ${tr(1.8)}`) + R(l - 70, -9, 62, 18, U('bois'), `rx="8" ${tr(2.5)}`) + L(`M${l - 62} -4h44`, '#ffd2a0', 2.5, 'opacity=".7"') + R(l - 14, -9.5, 12, 19, c, `rx="4" ${tr(2.2)}`), 1, a); };
    const pain = (x, y, a) => G(x, y, R(-17, -15, 34, 30, U('pain'), `rx="7" ${tr(2.5)}`) + F('M-17 2Q-8 10 0 4Q8 12 17 2V9Q17 15 10 15H-10Q-17 15-17 9Z', U('fromage'), tr(1.8)) + rond(-5, -5, 2.5, '#9c5c22', 'opacity=".6"') + rond(7, -2, 1.8, '#9c5c22', 'opacity=".6"'), 1, a);
    return lueur('ctx-fo', 0, -60, 190, 130, '#ffb25c', 0.45) + ombre(0, 0, 120, 7)
      /* le réchaud : trois pieds galbés, le brûleur, la couronne */
      + [-1, 1].map((k) => L(`M${k * 78} -86C${k * 108} -58 ${k * 56} -34 ${k * 92} -6`, ENCRE, 15) + L(`M${k * 78} -86C${k * 108} -58 ${k * 56} -34 ${k * 92} -6`, U('laiton'), 9) + `<ellipse cx="${k * 93}" cy="-4" rx="14" ry="5" fill="${U('laiton')}" ${tr(2)}/>`).join('')
      + F('M-44-26Q-44-4 0-4T44-26Z', U('laiton'), tr(3)) + `<ellipse cy="-26" rx="44" ry="9" fill="#a8721f" ${tr(2.5)}/>` + R(-14, -38, 28, 12, U('laiton'), tr(2))
      + F('M-22-40C-34-58-8-68-4-88C8-70 32-60 22-40Q0-32-22-40Z', '#ff9a34', 'opacity=".95"') + F('M-12-40C-18-52-2-60 0-72C6-58 18-52 12-40Q0-35-12-40Z', '#ffe36a') + F('M-9-39Q0-54 9-39Z', '#7fc8ff')
      + `<ellipse cy="-86" rx="90" ry="12" fill="none" stroke="${ENCRE}" stroke-width="13"/><ellipse cy="-86" rx="90" ry="12" fill="none" stroke="${U('laiton')}" stroke-width="8"/>`
      /* le manche du caquelon */
      + F('M-118-166L-170-180Q-184-176-180-164Q-178-154-166-154L-116-136Z', U('email'), tr(3)) + L('M-166-172L-122-158', '#ff9a9a', 3, 'opacity=".7"')
      /* la cuve */
      + F('M-128-190Q-126-98-66-86Q0-76 66-86Q126-98 128-190Z', U('email'), tr(3.5)) + L('M-108-166Q-100-112-62-100', '#ff9d9d', 7, 'opacity=".65"') + L('M92-108Q108-126 112-160', '#ff9d9d', 3, 'opacity=".45"')
      + `<ellipse cy="-190" rx="134" ry="27" fill="${U('email')}" ${tr(3.5)}/>` + L('M-128-196Q-70-222 30-216', '#ffb0b0', 3, 'opacity=".8"')
      /* le fromage, bombé jusqu'au-dessus du bord */
      + F('M-122-192Q-112-222-60-214Q-30-232 18-218Q70-230 98-210Q128-206 122-190Q110-170 0-168T-122-192Z', U('fromage'), tr(2.8))
      + L('M-88-200Q-46-188 6-196T82-200', '#c77f14', 2.5, 'opacity=".55"') + L('M-76-210q24-10 46-4M22-210q26-6 46 2', '#fffbe0', 4, 'opacity=".85"')
      + [[-40, -190, 9], [48, -188, 7], [14, -206, 6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r * 0.7}" fill="#f7bd3a" stroke="#c77f14" stroke-width="2"/>` + rond(x - 4, y - 2, 2, '#fffbe0')).join('')
      /* il déborde */
      + coulee('M-118-184Q-92-170-70-172Q-70-150-74-128Q-72-108-86-108Q-100-110-96-130Q-96-154-104-160Q-118-164-118-184Z', 'M-86-162Q-84-140-87-120')
      + coulee('M12-168Q40-166 66-172Q52-160 52-128Q54-96 50-64Q52-44 38-44Q24-46 28-66Q32-100 24-130Q24-160 12-168Z', 'M40-154Q44-120 40-60')
      + coulee('M88-174Q108-178 122-190Q124-170 112-156Q108-142 110-134Q108-122 100-124Q92-128 95-142Q96-164 88-174Z', 'M106-166Q101-152 102-134')
      + `<ellipse cx="40" cy="-31" rx="6" ry="9" fill="${U('fromage')}" ${tr(2)}/>` + F('M12-2Q16-14 34-12Q44-20 58-11Q78-12 76-2Q46 5 12-2Z', U('fromage'), tr(2.5)) + L('M30-8q10-4 22-2', '#fffbe0', 2.5)
      /* les deux piques et le fil de fromage */
      + pique(-34, -200, -132, -338, '#3fc3cf') + pique(52, -204, 150, -326, '#ff9a3c')
      + pain(-42, -212, -34) + pain(60, -215, 40)
      + L('M-56-230Q-36-226-26-200M-64-242Q-70-214-56-198', '#ffd257', 3.5) + L('M74-232Q66-214 78-202', '#ffd257', 3)
      + L('M-20-244c-14-16 12-24-2-44s6-22 0-34M20-250c14-18-10-28 4-48M2-236c-8-12 8-18 0-30', '#fff', 4, 'opacity=".28"');
  };
  function art() {
    const parquet = R(0, 158, 1600, 102, U('sol')) + R(0, 150, 1600, 12, U('bois')) + R(0, 150, 1600, 3, '#e8a870') + fois(4, (i) => R(0, 180 + i * 22, 1600, 2.5, '#1d0d18', 'opacity=".6"')) + L(fois(24, (i) => `M${(i * 271) % 1600} ${180 + (i % 4) * 22}v22`), '#1d0d18', 2.5, 'opacity=".6"');
    return ciel(defs())
      + sol(lueur('ctx-s', 800, 190, 660, 90, '#ffbf80', 0.22) + parquet)
      + gauche(lueur('ctx-g', 130, 430, 122, 250, '#b9a0ff', 0.2) + `<g class="ctx-si">${G(120, 672, silo(), 1)}</g><style></style>`
        /* effacer, puis résumer : les deux gestes qui vident le silo */
        + R(236, 392, 162, 14, U('bois'), `rx="4" ${tr(3)}`) + F('M374 406h16v8l-34 30v-14z', U('laiton'), tr(2)) + G(318, 392, corbeille(0, 0), 0.92)
        + R(236, 664, 162, 14, U('bois'), `rx="4" ${tr(3)}`) + F('M374 678h16v8l-34 22v-14z', U('laiton'), tr(2)) + G(316, 664, presse(0, 0), 0.8))
      + droite(`<g class="ctx-m">${G(200, 688, classeur(), 0.86)}</g><style></style>` + G(200, 398, fondue(), 0.95))
      + haut(lueur('ctx-t', 195, 160, 190, 140, '#c9a8ff', 0.25) + R(0, 274, 390, 11, U('bois'), `rx="4" ${tr(2.5)}`) + G(60, 274, silo(), 0.51) + G(200, 274, fondue(), 0.56) + G(330, 274, classeur(true), 0.4));
  }
  DECORS['contexte-memoire'] = { ...DECORS['contexte-memoire'], art, fond: 'linear-gradient(#171233,#33214f 40%,#5a3560 74%,#1d1020)' };
})();
