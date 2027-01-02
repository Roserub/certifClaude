(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('ce-acier', [[0, '#9db6dc'], [0.18, '#54709f'], [0.8, '#2a3d66'], [1, '#17233f']], 1, 0) + deg('ce-flanc', [[0, '#1d2b4c'], [1, '#0a1226']], 1, 0) + deg('ce-face', [[0, '#425a88'], [1, '#1a2949']]) + deg('ce-or', [[0, '#fff0b4'], [0.4, '#eeb441'], [1, '#875512']], 0.4, 1) + deg('ce-fond', [[0, '#081120'], [1, '#152846']]) + deg('ce-verre', [[0, '#dff4ff', 0.28], [0.35, '#dff4ff', 0.03], [0.6, '#dff4ff', 0.12], [1, '#dff4ff', 0]], 1, 1) + deg('ce-chrome', [[0, '#ffffff'], [0.5, '#9db0ce'], [1, '#586a8c']]) + deg('ce-rayon', [[0, '#8fd8ff', 0.16], [1, '#8fd8ff', 0]]) + '</defs>';
  const cadenas = (x, y, k) => G(x, y, L('M-22 0v-22a22 22 0 0 1 44 0V0', ENCRE, 18) + L('M-22 0v-22a22 22 0 0 1 44 0V0', 'url(#ce-chrome)', 11) + R(-36, -4, 72, 60, 'url(#ce-or)', `rx="11" stroke="${ENCRE}" stroke-width="4"`) + R(-28, 3, 56, 5, '#fff', 'rx="2" opacity=".55"') + rond(0, 24, 9, ENCRE) + F('M-4 26h8l3 18h-14z', ENCRE), k);
  /* La mesure de l'usage et la passerelle : un pupitre avec son écran de courbes et son cadran. */
  function pupitre() {
    let s = '<ellipse cx="200" cy="646" rx="196" ry="18" fill="#02060f" opacity=".7"/>';
    s += R(34, 536, 300, 106, 'url(#ce-acier)', `rx="6" stroke="${ENCRE}" stroke-width="4"`) + F('M334 536l30-18v106l-30 18z', 'url(#ce-flanc)', `stroke="${ENCRE}" stroke-width="3"`) + fois(9, (i) => L(`M${58 + i * 12} 574v46`, '#0c1730', 5));
    s += F('M34 536L64 492H364L334 536z', 'url(#ce-face)', `stroke="${ENCRE}" stroke-width="4"`);
    /* l'écran, penché sur son pied */
    s += R(108, 452, 24, 52, 'url(#ce-acier)') + R(18, 300, 206, 160, 'url(#ce-acier)', `rx="12" stroke="${ENCRE}" stroke-width="4"`) + R(30, 312, 182, 132, 'url(#ce-fond)', 'rx="6"');
    s += [346, 378, 410].map((y) => L(`M40 ${y}H202`, '#5a7ab0', 1, 'opacity=".5"')).join('') + [40, 30, 55, 48, 70, 62, 84].map((h, i) => R(44 + i * 23, 434 - h, 14, h, '#49c8e8', 'rx="3" opacity=".45"')).join('') + L('M48 396L74 404L98 378L120 386L144 358L168 366L196 338', '#7dffc0', 4) + rond(196, 338, 6, '#eafff5') + T(76, 336, 'usage', 17, '#cfe4ff', 'font-family="monospace"') + R(30, 312, 182, 132, 'url(#ce-verre)');
    /* le cadran */
    s += rond(290, 524, 58, 'url(#ce-chrome)', `stroke="${ENCRE}" stroke-width="4"`) + rond(290, 524, 46, '#eef4ff') + L('M256 540a38 38 0 0 1 48-50', '#3fbf84', 9) + L('M312 494a38 38 0 0 1 13 44', '#e05a6a', 9) + fois(9, (i) => { const a = Math.PI * (0.85 + i * 0.1625); return L(`M${290 + Math.cos(a) * 27} ${524 + Math.sin(a) * 27}l${Math.cos(a) * 5} ${Math.sin(a) * 5}`, '#25324e', 2); }) + L('M290 524L314 500', '#c22f48', 4) + rond(290, 524, 6, ENCRE) + T(290, 556, '€', 20, '#25324e');
    return s + [80, 106, 132].map((x, i) => rond(x, 514, 8, i ? '#6dffb4' : '#ffc23d', `stroke="${ENCRE}" stroke-width="2.5"`)).join('');
  }
  /* Les baies lointaines, pâlies, posées sur la ligne du sol. */
  function baies(graine, xs) {
    const h = des(graine);
    return xs.map((x) => R(x, 420, 70, 230, '#1b3358', 'rx="4" opacity=".8"') + F(`M${x + 70} 426l10 6v212l-10 6z`, '#0e1f3a') + fois(8, (j) => R(x + 8, 434 + j * 26, 54, 17, '#0f2140', 'rx="2"') + rond(x + 16 + h() * 40, 442 + j * 26, 2.2, h() > 0.25 ? '#5fe0b0' : '#ffc23d', 'opacity=".8"'))).join('');
  }
  /* L'armoire centrale ouverte : le coffre de configuration, sa roue et son cadenas ; les câbles partent vers les postes. */
  function armoire() {
    const bd = `stroke="${ENCRE}" stroke-width="3.5" stroke-linejoin="round"`;
    const cable = (d, c) => L(d, ENCRE, 11) + L(d, c, 6) + L(d, '#fff', 1.5, 'opacity=".45"');
    let s = '<ellipse cx="205" cy="686" rx="196" ry="12" fill="#02060f" opacity=".7"/>';
    /* la porte ouverte */
    s += F('M304 92L388 60V690L304 660Z', 'url(#ce-acier)', bd) + F('M316 112L376 90V654L316 636Z', 'url(#ce-flanc)', bd) + fois(9, (i) => L(`M326 ${468 + i * 17}L366 ${472 + i * 18}`, '#6d88b8', 3, 'opacity=".55"')) + R(320, 300, 12, 62, 'url(#ce-chrome)', `rx="6" ${bd}`) + L('M308 96L384 66', '#e8f2ff', 2, 'opacity=".7"');
    /* le corps et son intérieur */
    s += R(78, 92, 226, 568, 'url(#ce-acier)', `rx="8" ${bd}`) + R(92, 108, 198, 536, 'url(#ce-fond)', `rx="4" ${bd}`) + F('M92 108H290L276 124H106Z', '#050b18') + L('M82 98V654', '#e8f2ff', 3, 'opacity=".55"') + R(94, 658, 30, 28, 'url(#ce-flanc)', bd) + R(260, 658, 30, 28, 'url(#ce-flanc)', bd);
    /* la porte du coffre */
    s += R(100, 130, 182, 236, 'url(#ce-face)', `rx="12" ${bd}`) + R(108, 138, 166, 220, 'none', 'rx="8" stroke="#8aa6d4" stroke-width="1.5" opacity=".6"') + [146, 350].map((y) => [116, 266].map((x) => rond(x, y, 5, 'url(#ce-chrome)', `stroke="${ENCRE}" stroke-width="2"`)).join('')).join('') + R(92, 166, 14, 44, 'url(#ce-chrome)', `rx="4" ${bd}`) + R(92, 286, 14, 44, 'url(#ce-chrome)', `rx="4" ${bd}`);
    s += lueur('ce-mo', 191, 248, 100, 100, '#ffd98a', .3) + rond(191, 248, 76, 'url(#ce-chrome)', bd) + rond(191, 248, 64, 'url(#ce-fond)', bd);
    /* la roue */
    s += rond(196, 255, 54, 'none', 'stroke="#02060f" stroke-width="15" opacity=".45"') + fois(6, (i) => { const a = i * Math.PI / 3 + .25, x = 191 + Math.cos(a) * 56, y = 248 + Math.sin(a) * 56; return L(`M191 248L${x.toFixed(1)} ${y.toFixed(1)}`, ENCRE, 16) + L(`M191 248L${x.toFixed(1)} ${y.toFixed(1)}`, 'url(#ce-or)', 10); });
    s += rond(191, 248, 52, 'none', `stroke="${ENCRE}" stroke-width="17"`) + rond(191, 248, 52, 'none', 'stroke="url(#ce-or)" stroke-width="11"') + L('M150 218A52 52 0 0 1 206 198', '#fff8dc', 3, 'opacity=".85"') + rond(191, 248, 19, 'url(#ce-or)', bd) + rond(191, 248, 7, '#5a3a0a') + rond(186, 242, 4, '#fff8dc');
    /* le moraillon et le cadenas */
    s += R(250, 318, 40, 16, 'url(#ce-chrome)', `rx="4" ${bd}`) + cadenas(270, 348, .68);
    s += R(108, 378, 168, 30, 'url(#ce-or)', `rx="5" ${bd}`) + T(192, 398, 'managed-settings', 16, '#3c2503', 'font-family="monospace"') + [114, 270].map((x) => rond(x, 393, 2.5, '#5a3a0a')).join('');
    /* les tiroirs de serveurs */
    const h = des(77);
    for (let i = 0; i < 3; i++) { const y = 422 + i * 40; s += R(100, y, 182, 33, 'url(#ce-face)', `rx="4" stroke="${ENCRE}" stroke-width="2.5"`) + L(`M104 ${y + 3}H278`, '#a8c0e8', 1.5, 'opacity=".5"') + fois(9, (j) => L(`M${112 + j * 8} ${y + 9}v16`, '#0a1426', 4)) + fois(4, (j) => rond(208 + j * 16, y + 17, 3.5, h() > .25 ? '#6dffb4' : '#ffc23d')) + R(272, y + 10, 5, 14, 'url(#ce-chrome)'); }
    /* le bandeau de brassage et ses câbles */
    s += R(100, 548, 182, 38, '#0c1730', `rx="4" ${bd}`) + fois(8, (i) => R(110 + i * 21, 558, 13, 13, '#02060f', 'rx="2" stroke="#8aa6d4" stroke-width="1.5"'));
    s += cable('M116 570C112 620 130 640 124 688', '#f0b84a') + cable('M158 570C150 630 178 636 168 688', '#49c8e8') + cable('M200 570C196 616 228 640 222 688', '#6dffb4') + cable('M242 570C250 622 270 636 262 688', '#f0b84a');
    s += cable('M137 570C136 618 100 598 84 612C60 634 52 590 50 556', '#49c8e8');
    /* un poste relié, sur son petit bureau */
    s += R(12, 556, 88, 12, 'url(#ce-acier)', `rx="3" ${bd}`) + R(18, 568, 9, 118, 'url(#ce-acier)', bd) + R(84, 568, 9, 118, 'url(#ce-acier)', bd);
    s += R(45, 532, 12, 24, 'url(#ce-chrome)', bd) + R(12, 462, 80, 74, 'url(#ce-acier)', `rx="7" ${bd}`) + R(19, 469, 66, 60, 'url(#ce-fond)', 'rx="3"') + T(36, 492, '>_', 17, '#8fd8ff', 'font-family="monospace"') + L('M26 505H66M26 516H52', '#6d88b8', 3) + cadenas(70, 507, .24) + F('M19 469H52L19 512Z', '#fff', 'opacity=".09"');
    return s;
  }
  function art() {
    return ciel(DEFS + F('M390 0L230 700H610zM1210 0L990 700H1370z', 'url(#ce-rayon)') + R(0, 10, 1600, 10, '#20375e') + fois(40, (i) => L(`M${i * 42} 20l20-10`, '#3c5c8e', 2.5)))
      + sol(DEFS + `<g stroke="#6f97d0" fill="none" opacity=".26" stroke-width="2">${fois(23, (i) => `<path d="M${800 + (i - 11) * 78} 0L${800 + (i - 11) * 190} 260"/>`)}<path d="M0 44H1600M0 96H1600M0 168H1600M0 252H1600"/></g>`
        /* la goulotte qui relie chaque poste à la politique centrale */
        + F('M0 150H1600V178H0z', '#0b1427', 'opacity=".9"') + L('M0 149H1600', '#87a6d8', 3) + L('M0 179H1600', '#33507e', 4) + L('M0 160H1600', '#f0b84a', 5) + L('M0 170H1600', '#49c8e8', 4))
      + gauche('<style></style>' + DEFS + baies(41, [12, 100, 188, 276]) + `<g class="k">${pupitre()}</g>`)
      + droite(DEFS + lueur('ce-la', 200, 360, 200, 300, '#7fd0ff', 0.22) + `<g class="k">${armoire()}</g>`)
      + haut(DEFS + lueur('ce-lt', 195, 150, 190, 150, '#7fd0ff', 0.28) + '<path d="M60 296H330" stroke="#87a6d8" stroke-width="3"/>' + G(111, 6, armoire(), 0.42));
  }
  DECORS['config-entreprise'] = { ...DECORS['config-entreprise'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#6f97d0 0 calc(100% - 297px),transparent 0),linear-gradient(#071326,#102b4c 45%,#1b4763 calc(100% - 300px),#122036 calc(100% - 297px),#070d1a)' };
})();
