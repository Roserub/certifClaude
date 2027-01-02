(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('pl-bois', [[0, '#e7ab6a'], [1, '#93542a']]) + deg('pl-bois2', [[0, '#8a4e27'], [1, '#54290f']], 1, 0) + deg('pl-creux', [[0, '#140a08'], [1, '#3d2011']]) + deg('pl-vert', [[0, '#45b3a4'], [1, '#14534e']]) + deg('pl-rouge', [[0, '#ff7d6c'], [1, '#9c2338']]) + deg('pl-creme', [[0, '#fff6dd'], [1, '#d9b98a']]) + deg('pl-bleu', [[0, '#6fb0ff'], [1, '#234a9e']], 1, 1) + deg('pl-violet', [[0, '#c3a0ff'], [1, '#55349c']], 1, 1) + deg('pl-acier', [[0, '#eef5f6'], [0.45, '#8fb0b4'], [1, '#3d5c63']]) + deg('pl-or', [[0, '#ffe7a4'], [0.5, '#e4a93a'], [1, '#8a5a14']], 0.6, 1) + deg('pl-cone', [[0, '#ffd9a0', 0.22], [1, '#ffd9a0', 0]]) + '</defs>';
  const bord = (w = 3.5) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* Les quatre briques, rangées dans la caisse : hook, Skill, commande, MCP. */
  const crochet = () => { const d = 'M0 190V60c0-26-14-34-14-52a22 22 0 1 1 30 20M0 104c2 34-56 38-56-2l-2-14 20 20'; return L(d, ENCRE, 24) + L(d, 'url(#pl-acier)', 15) + R(-14, 98, 30, 22, 'url(#pl-rouge)', `rx="5" ${bord(3)}`); };
  const livre = () => F('M0 8L18 -6H100L84 8Z', '#fff3d4', bord()) + F('M84 8L100 -6V150L84 166Z', '#c9b48c', bord()) + L('M89 10V158M94 5V152', '#8a7655', 1.5) + R(0, 8, 84, 158, 'url(#pl-bleu)', `rx="4" ${bord()}`) + R(10, 8, 7, 158, '#fff', 'opacity=".22"') + R(26, 28, 46, 36, 'url(#pl-or)', `rx="4" ${bord(2.5)}`) + L('M34 40h30M34 52h20', '#5a3a08', 4);
  const terminal = () => F('M0 10L14 -2H132L118 10Z', '#d6c4ff', bord()) + F('M118 10L132 -2V96L118 110Z', '#3d2678', bord()) + R(0, 10, 118, 100, 'url(#pl-violet)', `rx="8" ${bord()}`) + R(10, 30, 98, 70, '#140d2c', 'rx="5"') + [18, 30, 42].map((x, i) => rond(x, 20, 3.5, ['#ff7d6c', '#ffd36b', '#6dffb4'][i])).join('') + L('M22 48l14 11-14 11', '#6dffb4', 6) + L('M46 74h30', '#fff6dd', 5);
  const prise = () => { const c = 'M0 70C0 130 40 130 30 200'; return L(c, ENCRE, 20) + L(c, '#1d8a72', 12) + R(-22, -44, 12, 46, 'url(#pl-or)', `rx="4" ${bord(3)}`) + R(10, -44, 12, 46, 'url(#pl-or)', `rx="4" ${bord(3)}`) + F('M-38 0H38V26Q38 60 12 66V82H-12V66Q-38 60-38 26Z', 'url(#pl-vert)', bord()) + L('M-28 10V30Q-28 46-16 54', '#fff', 5, 'opacity=".4"'); };
  function caisse() {
    let s = '<ellipse cx="190" cy="652" rx="205" ry="19" fill="#02090a" opacity=".65"/>';
    /* le fond de la caisse */
    s += F('M14 486L64 444H390L340 486Z', 'url(#pl-creux)', bord(4));
    s += G(84, 268, crochet(), 1.12) + G(122, 290, livre(), 1.04, -4) + G(214, 356, terminal(), 0.96, 3) + G(358, 358, prise(), 0.9, 8);
    /* la face et le côté */
    s += F('M340 486L390 444V606L340 648Z', 'url(#pl-bois2)', bord(4)) + R(14, 486, 326, 162, 'url(#pl-bois)', bord(4));
    s += L('M18 528H336M18 570H336M18 612H336', '#7a4220', 3) + L('M40 508h60M200 550h80M60 592h50M180 632h70', '#f6c58c', 2, 'opacity=".6"');
    for (const x of [14, 318]) s += R(x, 486, 22, 162, 'url(#pl-vert)', bord(3)) + [498, 567, 636].map((y) => rond(x + 11, y, 4.5, 'url(#pl-or)', bord(1.5))).join('');
    s += R(14, 478, 326, 14, '#f0bd80', bord(3));
    /* l'étiquette du manifeste : le nom et la version */
    s += G(177, 572, R(-84, -42, 168, 84, 'url(#pl-creme)', `rx="8" ${bord()}`) + T(-8, 6, 'v1.4', 40, '#2a1430', 'font-family="monospace"') + L('M-68 24h100', '#8a7050', 5) + rond(60, 14, 17, 'url(#pl-rouge)', bord(2.5)) + L('M52 14l6 6 11-13', '#fff', 4), 1, -2);
    return s;
  }
  /* Le signe du bâtiment : la machine à emballer (deux cheminées à boules, trémie orange) et ses trois paquets sur le tapis. */
  function usine() {
    const bd = `stroke="${ENCRE}" stroke-width="8" stroke-linejoin="round"`;
    let s = lueur('pl-lu', 413, 380, 340, 300, '#c9a0ff', 0.28);
    /* les cheminées et leurs boules */
    s += R(336, 147, 50, 95, '#ff5f88', bd) + R(427, 182, 50, 60, '#ff5f88', bd) + lueur('pl-b1', 371, 126, 44, 44, '#fff3a0', 0.8) + rond(371, 126, 19, '#fff3a8', bd) + lueur('pl-b2', 452, 161, 36, 36, '#ffb0d0', 0.8) + rond(452, 161, 15, '#ffb0cc', bd);
    /* la tête de la machine */
    s += F('M528 246l28 16v190l-28 10z', '#8a3f70', bd) + R(300, 238, 228, 212, '#a98cff', `rx="16" ${bd}`) + R(309, 247, 210, 194, 'none', 'rx="10" stroke="#fbeaff" stroke-width="9"') + [325, 423].map((x) => R(x, 276, 78, 92, '#ffedae', `rx="6" ${bd}`)).join('');
    s += F('M340 438H486L464 486H362Z', '#ffb93d', bd);
    /* le tapis */
    s += R(110, 608, 606, 72, '#3a1a4c', `rx="30" ${bd}`) + R(116, 614, 594, 60, 'none', 'rx="26" stroke="#ff9a45" stroke-width="12"') + fois(16, (i) => rond(140 + i * 36, 644, 15, '#2a1038')) + [140, 333, 526, 680].map((x) => rond(x, 644, 11, '#ffee55')).join('');
    /* les trois paquets : cyan, rose, or */
    for (const [x, f, t] of [[145, '#55d8ee', '#a8fbff'], [348, '#f255b8', '#ffb0f0'], [550, '#ffb23d', '#fff06a']]) s += R(x, 488, 130, 118, f, `rx="14" ${bd}`) + R(x + 7, 495, 116, 104, 'none', `rx="8" stroke="${t}" stroke-width="10"`) + R(x + 55, 488, 22, 118, '#fff3c0', `stroke="${ENCRE}" stroke-width="4"`) + R(x + 4, 537, 122, 20, '#fff3c0', `stroke="${ENCRE}" stroke-width="4"`);
    return s;
  }
  /* La marketplace, sous la machine : le comptoir où partent les paquets versionnés. */
  function etal() {
    let s = '<ellipse cx="200" cy="678" rx="196" ry="13" fill="#02090a" opacity=".65"/>';
    s += R(28, 524, 344, 24, 'url(#pl-creme)', `rx="5" ${bord(4)}`) + R(42, 548, 316, 128, 'url(#pl-vert)', bord(4)) + fois(4, (i) => R(56 + i * 74, 562, 60, 100, 'none', 'rx="6" stroke="#8fd6c8" stroke-width="2" opacity=".45"'));
    s += R(108, 586, 184, 54, '#0d2a2c', `rx="8" ${bord(3)}`) + T(200, 623, 'market', 31, '#ffe7a4', 'font-family="monospace"');
    return s;
  }
  const embleme = (x, y, k) => G(x - 413 * k, y - 108 * k, usine(), k);
  /* L'entrepôt : la charpente. */
  const entrepot = () => R(0, 0, 1600, 14, '#1c3b40') + L(fois(33, (i) => `M${i * 50} 14l25 26l25-26`), '#1c3b40', 5) + L('M0 40H1600', '#1c3b40', 7);
  const k = '<style></style>';
  function art() {
    return ciel(DEFS + entrepot())
      + sol(DEFS + L('M0 150H1600', '#17353a', 6) + L('M0 226H1600', '#e4a93a', 6, 'stroke-dasharray="54 46" opacity=".55"'))
      + gauche(k + DEFS + `<g class="k">${caisse()}</g>`)
      + droite(DEFS + `<g class="k">${etal() + embleme(200, 152, 0.62)}</g>`)
      + haut(DEFS + embleme(195, 14, 0.48));
  }
  DECORS['plugins-distribution'] = { ...DECORS['plugins-distribution'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#6fa0a0 0 calc(100% - 296px),transparent 0),linear-gradient(transparent calc(100% - 296px),#1d3336 0,#0c1719),repeating-linear-gradient(90deg,rgb(255 255 255/.035) 0 3px,transparent 3px 22px,rgb(0 0 0/.12) 22px 40px,transparent 40px 48px),linear-gradient(#081c23,#12363e 45%,#2a5558 calc(100% - 300px))' };
})();
