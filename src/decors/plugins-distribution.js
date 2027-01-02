(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('pl-bois', [[0, '#e7ab6a'], [1, '#93542a']]) + deg('pl-bois2', [[0, '#8a4e27'], [1, '#54290f']], 1, 0) + deg('pl-creux', [[0, '#140a08'], [1, '#3d2011']]) + deg('pl-vert', [[0, '#45b3a4'], [1, '#14534e']]) + deg('pl-rouge', [[0, '#ff7d6c'], [1, '#9c2338']]) + deg('pl-creme', [[0, '#fff6dd'], [1, '#d9b98a']]) + deg('pl-bleu', [[0, '#6fb0ff'], [1, '#234a9e']], 1, 1) + deg('pl-violet', [[0, '#c3a0ff'], [1, '#55349c']], 1, 1) + deg('pl-acier', [[0, '#eef5f6'], [0.45, '#8fb0b4'], [1, '#3d5c63']]) + deg('pl-acierh', [[0, '#3d5c63'], [0.35, '#eef5f6'], [1, '#547a80']], 1, 0) + deg('pl-or', [[0, '#ffe7a4'], [0.5, '#e4a93a'], [1, '#8a5a14']], 0.6, 1) + deg('pl-cone', [[0, '#ffd9a0', 0.22], [1, '#ffd9a0', 0]]) + '</defs>';
  const bord = (w = 3.5) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* Les quatre briques, rangées dans la caisse : hook, Skill, commande, MCP. */
  const crochet = () => { const d = 'M0 190V60c0-26-14-34-14-52a22 22 0 1 1 30 20M0 104c2 34-56 38-56-2l-2-14 20 20'; return L(d, ENCRE, 24) + L(d, 'url(#pl-acier)', 15) + R(-14, 98, 30, 22, 'url(#pl-rouge)', `rx="5" ${bord(3)}`); };
  const livre = () => F('M0 8L18 -6H100L84 8Z', '#fff3d4', bord()) + F('M84 8L100 -6V150L84 166Z', '#c9b48c', bord()) + L('M89 10V158M94 5V152', '#8a7655', 1.5) + R(0, 8, 84, 158, 'url(#pl-bleu)', `rx="4" ${bord()}`) + R(10, 8, 7, 158, '#fff', 'opacity=".22"') + R(26, 28, 46, 36, 'url(#pl-or)', `rx="4" ${bord(2.5)}`) + L('M34 40h30M34 52h20', '#5a3a08', 4);
  const terminal = () => F('M0 10L14 -2H132L118 10Z', '#d6c4ff', bord()) + F('M118 10L132 -2V96L118 110Z', '#3d2678', bord()) + R(0, 10, 118, 100, 'url(#pl-violet)', `rx="8" ${bord()}`) + R(10, 30, 98, 70, '#140d2c', 'rx="5"') + [18, 30, 42].map((x, i) => rond(x, 20, 3.5, ['#ff7d6c', '#ffd36b', '#6dffb4'][i])).join('') + L('M22 48l14 11-14 11', '#6dffb4', 6) + L('M46 74h30', '#fff6dd', 5);
  const prise = () => { const c = 'M0 70C0 130 40 130 30 200'; return L(c, ENCRE, 20) + L(c, '#1d8a72', 12) + R(-22, -44, 12, 46, 'url(#pl-or)', `rx="4" ${bord(3)}`) + R(10, -44, 12, 46, 'url(#pl-or)', `rx="4" ${bord(3)}`) + F('M-38 0H38V26Q38 60 12 66V82H-12V66Q-38 60-38 26Z', 'url(#pl-vert)', bord()) + L('M-28 10V30Q-28 46-16 54', '#fff', 5, 'opacity=".4"'); };
  function caisse() {
    let s = '<ellipse cx="190" cy="652" rx="180" ry="19" fill="#02090a" opacity=".65"/>';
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
  /* Un colis de carton en trois quarts : (x, y) = coin bas gauche de la face. */
  const colis = (x, y, l, h, ruban, v) => { const p = 16, q = 13; return `<ellipse cx="${x + l / 2 + 8}" cy="${y}" rx="${l / 2 + 14}" ry="5" fill="#02090a" opacity=".55"/>`
    + F(`M${x} ${y - h}l${p} ${-q}h${l}l${-p} ${q}z`, '#f2c58a', bord(3)) + F(`M${x + l} ${y - h}l${p} ${-q}v${h}l${-p} ${q}z`, 'url(#pl-bois2)', bord(3))
    + R(x, y - h, l, h, 'url(#pl-bois)', bord(3)) + F(`M${x + 14} ${y - h}l${p} ${-q}h18l${-p} ${q}z`, ruban, bord(2)) + R(x + 14, y - h, 18, h, ruban, bord(2))
    + L(`M${x + 4} ${y - h + 4}h${l - 8}`, '#ffe0b0', 2, 'opacity=".6"') + R(x + l - 58, y - h / 2 - 8, 52, 28, 'url(#pl-creme)', `rx="4" ${bord(2.5)}`) + T(x + l - 32, y - h / 2 + 13, v, 19, '#2a1430', 'font-family="monospace"'); };
  /* L'enseigne de la marketplace : un store rayé accroché au-dessus de la ligne. */
  function store() {
    let s = R(54, 76, 13, 232, 'url(#pl-acierh)', bord(3)) + R(333, 76, 13, 232, 'url(#pl-acierh)', bord(3));
    const haut = (i) => 74 + i * 42, bas = (i) => 44 + i * 52;
    for (let i = 0; i < 6; i++) { const c = i % 2 ? 'url(#pl-creme)' : 'url(#pl-rouge)'; s += F(`M${haut(i)} 76H${haut(i + 1)}L${bas(i + 1)} 150H${bas(i)}Z`, c, bord(3)) + F(`M${bas(i)} 150h52q0 26-26 26t-26-26z`, c, bord(3)); }
    s += R(66, 66, 268, 16, 'url(#pl-or)', `rx="7" ${bord(3)}`) + L('M74 71H326', '#fff', 2, 'opacity=".6"') + L('M48 154H352', '#000', 5, 'opacity=".18"');
    s += L('M152 174v26M248 174v26', 'url(#pl-or)', 4) + R(122, 196, 156, 52, 'url(#pl-bois)', `rx="9" ${bord()}`) + R(130, 204, 140, 36, '#0d2a2c', `rx="5" ${bord(2.5)}`) + T(200, 231, 'market', 28, '#ffe7a4', 'font-family="monospace"');
    return s;
  }
  /* La machine à emballer : portique d'acier, tête à voyants, vérin, rouleau de ruban, tapis à rouleaux et trois colis. */
  function machine() {
    const vis = (x, y) => rond(x, y, 4.5, 'url(#pl-acier)', bord(2)) + L(`M${x - 2.5} ${y}h5`, ENCRE, 1.5);
    let s = lueur('pl-lu', 200, 470, 192, 200, '#ffd9a0', 0.2) + '<ellipse cx="200" cy="684" rx="192" ry="9" fill="#02090a" opacity=".65"/>';
    /* les montants du portique, derrière le tapis */
    for (const x of [46, 326]) s += R(x, 370, 28, 306, 'url(#pl-acierh)', bord(3.5)) + L(`M${x + 8} 380V660`, '#fff', 3, 'opacity=".5"') + R(x - 10, 668, 48, 16, 'url(#pl-vert)', `rx="4" ${bord(3)}`) + [400, 520].map((y) => vis(x + 14, y)).join('');
    /* la colonne de signalisation */
    s += R(82, 270, 12, 40, 'url(#pl-acierh)', bord(2.5)) + rond(88, 282, 30, '#6dffb4', 'opacity=".14"') + R(74, 270, 28, 18, '#6dffb4', `rx="4" ${bord(2.5)}`) + R(74, 252, 28, 18, '#c9892a', `rx="3" ${bord(2.5)}`) + R(74, 234, 28, 18, '#8a2a3a', `rx="7" ${bord(2.5)}`) + L('M80 240v40', '#fff', 3, 'opacity=".4"');
    /* la tête : capot, hublot sur les engrenages, cadran, arrêt d'urgence */
    s += R(30, 312, 340, 104, '#02090a', 'rx="18" opacity=".35"') + R(24, 302, 340, 104, 'url(#pl-vert)', `rx="18" ${bord(4)}`) + L('M44 310H344', '#b8f0e4', 3, 'opacity=".7"') + R(24, 382, 340, 12, 'url(#pl-acier)', bord(2.5));
    const roue = (x, y, r) => fois(8, (i) => G(x, y, R(-4, -r - 5, 8, 9, 'url(#pl-or)', bord(1.5)), 1, i * 45)) + rond(x, y, r, 'url(#pl-or)', bord(2)) + rond(x, y, r * .35, '#3d2011', bord(1.5));
    s += R(52, 320, 104, 52, 'url(#pl-creux)', `rx="10" ${bord(3)}`) + roue(86, 347, 17) + roue(124, 343, 12) + F('M56 324h48L70 368H56z', '#fff', 'opacity=".12"');
    s += rond(206, 347, 30, 'url(#pl-or)', bord(3)) + rond(206, 347, 23, 'url(#pl-creme)', bord(2)) + fois(7, (i) => G(206, 347, L('M0-20v5', ENCRE, 2), 1, -90 + i * 30)) + L('M206 347L219 335', '#c92450', 3.5) + rond(206, 347, 4, ENCRE);
    s += [0, 1, 2].map((i) => rond(264 + i * 20, 332, 6.5, ['#6dffb4', '#ffd36b', '#ff7d6c'][i], bord(2))).join('') + rond(334, 362, 15, 'url(#pl-or)', bord(2.5)) + rond(334, 359, 11, 'url(#pl-rouge)', bord(2.5)) + R(254, 350, 52, 22, '#0d2a2c', `rx="4" ${bord(2.5)}`) + L('M262 361h8M276 361h22', '#6dffb4', 4);
    s += [[38, 316], [350, 316], [38, 370]].map(([x, y]) => vis(x, y)).join('');
    /* le rouleau de ruban et son brin, sur son bras */
    const brin = 'M276 452Q262 482 226 492';
    s += L('M262 406L292 444', ENCRE, 18) + L('M262 406L292 444', 'url(#pl-acier)', 11) + L(brin, ENCRE, 12) + L(brin, '#6fb0ff', 8)
      + rond(292, 448, 29, 'url(#pl-bleu)', bord(3.5)) + rond(292, 448, 14, 'url(#pl-creme)', bord(2.5)) + rond(292, 448, 5, ENCRE) + L('M272 438q6-14 20-16', '#fff', 3, 'opacity=".5"');
    /* le vérin et son tampon sur le colis du milieu */
    s += R(182, 406, 40, 40, 'url(#pl-acierh)', `rx="5" ${bord(3)}`) + R(193, 444, 18, 40, 'url(#pl-acierh)', bord(2.5)) + R(176, 438, 52, 12, 'url(#pl-or)', `rx="4" ${bord(2.5)}`)
      + F('M172 480H232L240 495H164Z', 'url(#pl-acier)', bord(3)) + L('M146 408C146 458 158 466 184 466', ENCRE, 12) + L('M146 408C146 458 158 466 184 466', '#1d8a72', 7);
    /* le tapis : trois colis étiquetés, longerons et rouleaux */
    s += colis(14, 584, 90, 74, '#3f6fd0', 'v1.4') + colis(148, 584, 100, 74, '#2f8f80', 'v2.1') + colis(284, 584, 88, 62, '#b42c46', 'v0.9');
    s += R(8, 584, 384, 48, '#123033', `rx="22" ${bord(4)}`) + fois(9, (i) => rond(34 + i * 41.5, 608, 17, 'url(#pl-acier)', bord(3)) + rond(34 + i * 41.5, 608, 5, '#14534e', bord(2)))
      + R(14, 580, 372, 9, 'url(#pl-acier)', `rx="4" ${bord(2.5)}`) + R(14, 628, 372, 9, 'url(#pl-acier)', `rx="4" ${bord(2.5)}`);
    for (const x of [104, 280]) s += R(x, 636, 16, 40, 'url(#pl-acierh)', bord(3)) + R(x - 7, 674, 30, 10, '#123033', `rx="3" ${bord(2.5)}`);
    return s;
  }
  /* L'entrepôt : la charpente. */
  const entrepot = () => R(0, 0, 1600, 14, '#1c3b40') + L(fois(33, (i) => `M${i * 50} 14l25 26l25-26`), '#1c3b40', 5) + L('M0 40H1600', '#1c3b40', 7);
  const k = '<style></style>';
  function art() {
    return ciel(DEFS + entrepot())
      + sol(DEFS + L('M0 150H1600', '#17353a', 6) + L('M0 226H1600', '#e4a93a', 6, 'stroke-dasharray="54 46" opacity=".55"'))
      + gauche(k + DEFS + `<g class="k">${caisse()}</g>`)
      + droite(DEFS + `<g class="k">${store() + machine()}</g>`)
      + haut(DEFS + G(103, -6, store() + machine(), 0.46));
  }
  DECORS['plugins-distribution'] = { ...DECORS['plugins-distribution'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#6fa0a0 0 calc(100% - 296px),transparent 0),linear-gradient(transparent calc(100% - 296px),#1d3336 0,#0c1719),repeating-linear-gradient(90deg,rgb(255 255 255/.035) 0 3px,transparent 3px 22px,rgb(0 0 0/.12) 22px 40px,transparent 40px 48px),linear-gradient(#081c23,#12363e 45%,#2a5558 calc(100% - 300px))' };
})();
