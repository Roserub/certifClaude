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
  /* Le signe du bâtiment : la tour cyan au fanion rose, sa molette d'or à huit plots, les deux câbles d'or vers les équipes. La tour est l'armoire des managed settings. */
  function tour() {
    const bd = `stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"`;
    let s = '<ellipse cx="200" cy="662" rx="205" ry="16" fill="#02060f" opacity=".7"/>';
    /* le fanion */
    s += R(193, 152, 12, 84, '#8a4a90', bd) + F('M205 154L292 184L205 214Z', '#ffa8f4', bd);
    /* les câbles et les deux postes d'équipe */
    for (const k of [-1, 1]) {
      const d = `M${200 + k * 92} 452C${200 + k * 142} 454 ${200 + k * 152} 484 ${200 + k * 152} 540`;
      s += L(d, ENCRE, 19) + L(d, '#ffd93d', 10) + rond(200 + k * 94, 452, 11, '#ffd93d', bd);
      const x = 200 + k * 152 - 42;
      s += R(x, 548, 84, 110, '#a77fe6', bd) + R(x - 5, 536, 94, 15, '#8a4a90', bd) + fois(4, (i) => R(x + 13 + (i % 2) * 34, 564 + Math.floor(i / 2) * 40, 24, 28, '#ffe9a8', `rx="3" stroke="${ENCRE}" stroke-width="3"`));
    }
    s += F('M292 242l24 12v396l-24 10z', '#a8507c', bd) + R(108, 238, 184, 422, '#6fdcf2', bd) + R(116, 244, 8, 410, '#fff', 'opacity=".35"') + R(94, 222, 212, 22, '#9447a0', `rx="3" ${bd}`);
    /* la molette */
    s += lueur('ce-mo', 200, 326, 105, 105, '#ffe36b', 0.55) + rond(200, 326, 74, '#241318', bd) + rond(200, 326, 66, 'none', 'stroke="#ffd93d" stroke-width="10"');
    s += fois(8, (i) => rond(200 + Math.cos((i * Math.PI) / 4) * 40, 326 + Math.sin((i * Math.PI) / 4) * 40, 13.5, '#ffe54a')) + rond(200, 326, 19, '#08040c', 'stroke="#c98a26" stroke-width="5"');
    s += R(122, 412, 156, 40, 'url(#ce-or)', `rx="7" ${bd}`) + T(200, 440, 'managed', 25, '#3c2503', 'font-family="monospace"');
    /* trois rangées de réglages verrouillés */
    s += R(122, 466, 156, 180, 'url(#ce-fond)', `rx="8" ${bd}`);
    ['>_', '{ }', '⛨'].forEach((t, r) => { const y = 476 + r * 56; s += R(132, y, 136, 48, 'url(#ce-face)', 'rx="6" stroke="#7d99c8" stroke-width="1.5"') + T(157, y + 32, t, 20, '#cfe4ff', 'font-family="monospace"') + [194, 222, 250].map((x) => rond(x, y + 17, 9, 'url(#ce-or)', `stroke="${ENCRE}" stroke-width="2"`) + rond(x, y + 37, 3.5, '#6dffb4')).join(''); });
    return s + R(122, 466, 156, 180, 'url(#ce-verre)', 'rx="8"') + cadenas(292, 560, 0.72);
  }
  function art() {
    return ciel(DEFS + F('M390 0L230 700H610zM1210 0L990 700H1370z', 'url(#ce-rayon)') + R(0, 10, 1600, 10, '#20375e') + fois(40, (i) => L(`M${i * 42} 20l20-10`, '#3c5c8e', 2.5)))
      + sol(DEFS + `<g stroke="#6f97d0" fill="none" opacity=".26" stroke-width="2">${fois(23, (i) => `<path d="M${800 + (i - 11) * 78} 0L${800 + (i - 11) * 190} 260"/>`)}<path d="M0 44H1600M0 96H1600M0 168H1600M0 252H1600"/></g>`
        /* la goulotte qui relie chaque poste à la politique centrale */
        + F('M0 150H1600V178H0z', '#0b1427', 'opacity=".9"') + L('M0 149H1600', '#87a6d8', 3) + L('M0 179H1600', '#33507e', 4) + L('M0 160H1600', '#f0b84a', 5) + L('M0 170H1600', '#49c8e8', 4))
      + gauche('<style></style>' + DEFS + baies(41, [12, 100, 188, 276]) + `<g class="k">${pupitre()}</g>`)
      + droite(DEFS + lueur('ce-la', 200, 420, 210, 300, '#7fd0ff', 0.25) + `<g class="k">${tour()}</g>`)
      + haut(DEFS + lueur('ce-lt', 195, 150, 190, 150, '#7fd0ff', 0.28) + '<path d="M60 293H330" stroke="#87a6d8" stroke-width="3"/>' + G(85, -70, tour(), 0.55));
  }
  DECORS['config-entreprise'] = { ...DECORS['config-entreprise'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#6f97d0 0 calc(100% - 297px),transparent 0),linear-gradient(#071326,#102b4c 45%,#1b4763 calc(100% - 300px),#122036 calc(100% - 297px),#070d1a)' };
})();
