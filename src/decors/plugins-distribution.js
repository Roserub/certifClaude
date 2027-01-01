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
  /* Un colis en volume : chacun sa taille, son ruban, sa marque. */
  const colis = (x, y, w, h, ruban, v) => F(`M${x} ${y}l16-14h${w}l-16 14z`, '#f4c88e', bord(3)) + F(`M${x + w} ${y}l16-14v${h}l-16 14z`, '#8d5029', bord(3)) + R(x, y, w, h, 'url(#pl-bois)', `rx="3" ${bord(3)}`) + R(x + w * 0.18, y, 14, h, ruban) + R(x + w * 0.36, y + h * 0.4, w * 0.56, 24, 'url(#pl-creme)', `rx="4" ${bord(2)}`) + T(x + w * 0.64, y + h * 0.4 + 18, v, 17, '#2a1430', 'font-family="monospace"');
  /* La marketplace : un étal à auvent, le catalogue sur ses rayons. */
  function etal() {
    let s = '<ellipse cx="200" cy="654" rx="210" ry="17" fill="#02090a" opacity=".65"/>';
    s += R(34, 150, 332, 430, '#0d2a2c', bord(4)) + R(44, 160, 312, 410, '#123a3b') + lueur('pl-le', 200, 250, 190, 200, '#ffc879', 0.38);
    for (const x of [28, 356]) s += R(x, 130, 18, 522, 'url(#pl-vert)', `rx="4" ${bord(3)}`);
    s += colis(70, 262, 96, 72, '#c8384c', 'v2.1') + colis(214, 282, 116, 52, '#2f8f84', 'v0.9') + colis(64, 384, 128, 88, '#3f6fd0', 'v1.4') + colis(240, 404, 80, 68, '#7a52c8', 'v3.0');
    for (const y of [334, 472]) s += R(40, y, 320, 16, 'url(#pl-bois)', bord(3)) + R(44, y + 16, 312, 9, '#000', 'opacity=".28"');
    s += R(18, 512, 364, 24, 'url(#pl-creme)', `rx="5" ${bord(4)}`) + R(34, 536, 332, 116, 'url(#pl-vert)', bord(4)) + fois(4, (i) => R(52 + i * 78, 554, 62, 80, 'none', 'rx="6" stroke="#8fd6c8" stroke-width="2" opacity=".45"'));
    s += R(122, 568, 156, 46, '#0d2a2c', `rx="8" ${bord(3)}`) + T(200, 599, 'market', 24, '#ffe7a4', 'font-family="monospace"');
    /* l'auvent rayé, bombé, avec ses festons */
    const xh = (i) => 58 + i * 47.4, xb = (i) => 4 + i * 65.4;
    s += fois(6, (i) => F(`M${xh(i)} 82H${xh(i + 1)}L${xb(i + 1)} 168H${xb(i)}Z`, i % 2 ? 'url(#pl-creme)' : 'url(#pl-rouge)', bord(3)) + F(`M${xb(i)} 168a32.7 30 0 0 0 65.4 0z`, i % 2 ? '#d9b98a' : '#b52f42', bord(3)));
    return s + R(52, 70, 296, 14, 'url(#pl-or)', `rx="6" ${bord(3)}`) + R(44, 196, 312, 14, '#000', 'opacity=".22"');
  }
  /* L'entrepôt : hautes fenêtres sur le soir, suspensions. */
  function entrepot() {
    let s = R(0, 0, 1600, 14, '#1c3b40') + L(fois(33, (i) => `M${i * 50} 14l25 26l25-26`), '#1c3b40', 5) + L('M0 40H1600', '#1c3b40', 7);
    for (const x of [270, 560, 850, 1140]) s += R(x, 250, 170, 210, '#2c5a62', 'rx="85" opacity=".55"') + L(`M${x + 85} 255V460M${x + 4} 360H${x + 166}M${x + 4} 420H${x + 166}`, '#0f2a30', 7);
    for (const x of [1030, 1390]) s += L(`M${x} 14V150`, '#0a1c20', 5) + F(`M${x - 30} 178L${x - 150} 600H${x + 150}L${x + 30} 178Z`, 'url(#pl-cone)') + F(`M${x - 46} 180Q${x - 40} 146 ${x} 146Q${x + 40} 146 ${x + 46} 180Z`, 'url(#pl-vert)', bord(3)) + `<ellipse cx="${x}" cy="181" rx="36" ry="7" fill="#fff0c4"/>` + lueur(`pl-a${x}`, x, 184, 80, 50, '#ffe0a0', 0.55);
    return s;
  }
  /* Le convoyeur, d'un bord à l'autre, un plugin en route. */
  function convoyeur() {
    let s = F('M0 150H1600V164H0Z', '#000', 'opacity=".25"') + fois(8, (i) => R(40 + i * 218, 176, 16, 76, 'url(#pl-acier)', bord(2.5)) + `<ellipse cx="${48 + i * 218}" cy="253" rx="34" ry="6" fill="#000" opacity=".4"/>`);
    s += R(-10, 146, 1620, 40, '#17353a', bord(4)) + fois(41, (i) => rond(10 + i * 40, 166, 13, 'url(#pl-acier)', bord(2.5)) + rond(10 + i * 40, 166, 3.5, '#17353a')) + R(-10, 140, 1620, 9, 'url(#pl-acier)', bord(2)) + R(-10, 183, 1620, 9, 'url(#pl-acier)', bord(2));
    return s + '<ellipse cx="808" cy="142" rx="80" ry="7" fill="#000" opacity=".4"/>' + colis(735, 70, 130, 70, '#3f6fd0', 'v1.4');
  }
  const k = '<style>@media (min-width:701px) and (max-width:1640px){.d-plugins-distribution .d-g .k{transform:scale(.6);transform-origin:0 665px}.d-plugins-distribution .d-d .k{transform:scale(.56);transform-origin:400px 665px}}</style>';
  function art() {
    return ciel(DEFS + entrepot())
      + sol(DEFS + L('M0 226H1600', '#e4a93a', 6, 'stroke-dasharray="54 46" opacity=".55"') + convoyeur())
      + gauche(k + DEFS + `<g class="k">${caisse()}</g>`)
      + droite(DEFS + `<g class="k">${etal()}</g>`)
      + haut(DEFS + lueur('pl-lt', 195, 160, 190, 150, '#ffc879', 0.25) + G(77, -108, caisse(), 0.59));
  }
  DECORS['plugins-distribution'] = { ...DECORS['plugins-distribution'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#6fa0a0 0 calc(100% - 296px),transparent 0),linear-gradient(transparent calc(100% - 296px),#1d3336 0,#0c1719),repeating-linear-gradient(90deg,rgb(255 255 255/.035) 0 3px,transparent 3px 22px,rgb(0 0 0/.12) 22px 40px,transparent 40px 48px),linear-gradient(#081c23,#12363e 45%,#2a5558 calc(100% - 300px))' };
})();
