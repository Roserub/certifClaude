(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const livree = (id, a, b, c) => deg(id, [[0, a], [0.45, b], [1, c]], 1, 0);
  const DEFS = '<defs>' + livree('fp-1', '#14707c', '#45b4b0', '#0b4552') + livree('fp-2', '#8c2c5c', '#cc5c8c', '#5a1a40') + livree('fp-3', '#a06c14', '#e0a83c', '#6c4408') + livree('fp-4', '#94381c', '#d4693c', '#621e10') + livree('fp-creme', '#d8c8a8', '#fff2d4', '#b0a088') + livree('fp-fer', '#3c4474', '#8790c4', '#272e56') + deg('fp-glace', [[0, '#3a5a90'], [0.6, '#16244a'], [1, '#6a5a40']]) + deg('fp-vitre', [[0, '#9ab8ff', 0.22], [1, '#9ab8ff', 0.04]]) + deg('fp-dalle', [[0, '#2c2442'], [1, '#171226']]) + deg('fp-brique', [[0, '#7c3f55'], [1, '#43213c']]) + deg('fp-pierre', [[0, '#d9cbe0'], [1, '#8a7a9c']]) + deg('fp-toit', [[0, '#4b5488'], [1, '#262c52']]) + deg('fp-nuit', [[0, '#05040c'], [1, '#33203a']]) + deg('fp-rail', [[0, '#f4f6ff'], [1, '#7b83ad']]) + deg('fp-phare', [[0, '#fff0c0', 0.5], [1, '#fff0c0', 0]]) + deg('fp-acier', [[0, '#e6e9ff'], [0.5, '#8f95c2'], [1, '#474d7a']], 1, 0) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* Le dépôt de nuit : quatre tramways côte à côte, phares allumés, sur quatre voies sous la verrière, l'horloge suspendue. */
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* La verrière : l'arc de fer, son vitrage et ses deux colonnes. */
  function verriere() {
    const arc = (dy) => `M22 ${300 + dy}C22 ${140 + dy} 96 ${56 + dy} 200 ${56 + dy}S378 ${140 + dy} 378 ${300 + dy}`;
    let s = F(arc(0) + 'V640H22Z', 'url(#fp-nuit)', 'opacity=".62"') + F(arc(0) + 'Z', 'url(#fp-vitre)');
    /* les fers rayonnants, dans l'épaisseur de l'arc */
    const pts = [[22, 300, 58, 300], [29, 238, 64, 250], [48, 183, 80, 205], [81, 128, 108, 162], [133, 82, 148, 125], [200, 56, 200, 104], [267, 82, 252, 125], [319, 128, 292, 162], [352, 183, 320, 205], [371, 238, 336, 250], [378, 300, 342, 300]];
    const fer = (d, e) => L(d, ENCRE, e + 5) + L(d, 'url(#fp-fer)', e);
    s += pts.map(([a, b, c, d]) => fer(`M${a} ${b}L${c} ${d}`, 4)).join('') + pts.slice(0, -1).map(([a, b, c, d], i) => L(`M${c} ${d}L${pts[i + 1][0]} ${pts[i + 1][1]}`, '#7b83b8', 2.5)).join('');
    s += fer(arc(0), 10) + fer('M58 300C58 180 116 104 200 104S342 180 342 300', 7);
    for (const x of [22, 378]) s += R(x - 8, 300, 16, 340, 'url(#fp-fer)', ct()) + R(x - 14, 290, 28, 20, 'url(#fp-acier)', `rx="4" ${ct()}`) + R(x - 14, 622, 28, 18, 'url(#fp-acier)', `rx="3" ${ct()}`);
    return s + fer('M22 300H378', 7);
  }
  function horloge() {
    return L('M200 62V150', ENCRE, 10) + L('M200 62V150', 'url(#fp-acier)', 5) + lueur('fp-hl', 200, 196, 96, 96, '#ffe9b0', .45) + rond(200, 196, 50, 'url(#fp-acier)', ct(4)) + rond(200, 196, 40, '#fff4d6', ct(2.5)) + fois(12, (i) => { const a = i * Math.PI / 6; return L(`M${(200 + Math.cos(a) * 31).toFixed(1)} ${(196 + Math.sin(a) * 31).toFixed(1)}L${(200 + Math.cos(a) * 36).toFixed(1)} ${(196 + Math.sin(a) * 36).toFixed(1)}`, ENCRE, i % 3 ? 2 : 3.5); }) + L('M200 196L200 166M200 196L221 208', ENCRE, 5) + rond(200, 196, 4.5, '#c2463a') + L('M171 182Q182 161 204 158', '#fff', 3.5, 'opacity=".8"');
  }
  /* Un tramway vu de face ; (0, 0) : le milieu du bas de caisse. */
  function tram(n, livr) {
    const caisse = 'M-42 0V-206C-42-246-24-258 0-258S42-246 42-206V0Q42 10 32 10H-32Q-42 10-42 0Z';
    let s = L('M-12-258L8-278L-8-298M-22-300H22', ENCRE, 6) + L('M-12-258L8-278L-8-298M-22-300H22', '#c4caf0', 2.5) + R(-20, -262, 40, 10, 'url(#fp-acier)', `rx="3" ${ct(2.5)}`);
    s += R(-34, 6, 68, 24, '#120c1e', `rx="5" ${ct(2.5)}`) + rond(-22, 24, 11, '#2a2440', ct(2.5)) + rond(22, 24, 11, '#2a2440', ct(2.5));
    s += F(caisse, `url(#${livr})`, ct(3.5));
    /* la girouette, le pare-brise, la bande crème, la calandre */
    s += R(-23, -244, 46, 30, '#0d0a18', `rx="6" ${ct(2.5)}`) + T(0, -221, n, 25, '#ffd98a');
    s += F('M-35-108V-192Q-35-207-18-207H18Q35-207 35-192V-108Z', 'url(#fp-glace)', ct(3)) + L('M0-207V-108', ENCRE, 3) + F('M-31-186Q-31-202-16-202H-6L-31-142Z', '#fff', 'opacity=".2"') + F('M10-202H20L-2-112H-12Z', '#fff', 'opacity=".1"') + L('M-26-112L-8-148M26-112L8-148', '#0d0a18', 2.5);
    s += R(-42, -100, 84, 22, 'url(#fp-creme)', ct(2.5)) + L('M-36-70H36', '#ffd98a', 2, 'opacity=".65"') + fois(4, (i) => L(`M-14 ${-56 + i * 8}H14`, ENCRE, 3.5));
    s += [-27, 27].map((x) => rond(x, -34, 13, 'url(#fp-acier)', ct(2.5)) + rond(x, -34, 9, '#fffbe4') + rond(x - 3, -37, 3, '#fff')).join('');
    s += R(-38, -8, 76, 11, 'url(#fp-acier)', `rx="4" ${ct(2.5)}`) + R(-7, -4, 14, 14, '#2a2440', `rx="3" ${ct(2)}`) + L('M-36-196V-12', '#fff', 3, 'opacity=".35"') + L('M-44-170h-4v34h4M44-170h4v34h-4', '#c4caf0', 3);
    return s;
  }
  const XS = [60, 153.5, 246.5, 340];
  function depot() {
    let s = verriere() + horloge();
    /* le sol du dépôt et les voies qui viennent vers nous */
    s += F('M14 600H386L398 690H2Z', 'url(#fp-dalle)') + L('M14 600H386', '#8b83c0', 2, 'opacity=".6"');
    XS.forEach((x) => {
      const bas = 200 + (x - 200) * 1.09;
      s += fois(5, (i) => { const t = i / 5, y = 606 + t * t * 40 + t * 44, cx = x + (bas - x) * (y - 600) / 90, w = 30 + (y - 600) * .12; return L(`M${(cx - w).toFixed(1)} ${y.toFixed(1)}H${(cx + w).toFixed(1)}`, '#3a2434', 5 + t * 4); });
      for (const k of [-1, 1]) { const d = `M${x + k * 22} 600L${(bas + k * 31).toFixed(1)} 690`; s += L(d, ENCRE, 8) + L(d, 'url(#fp-rail)', 4); }
    });
    /* les faisceaux sur les voies */
    s += XS.map((x) => [-27, 27].map((k) => F(`M${x + k - 7} 568L${x + k - 21} 684H${x + k + 21}L${x + k + 7} 568Z`, 'url(#fp-phare)', 'opacity=".55"')).join('')).join('');
    s += XS.map((x, i) => `<ellipse cx="${x}" cy="632" rx="44" ry="7" fill="#02030a" opacity=".65"/>` + G(x, 602, tram(i + 1, `fp-${i + 1}`))).join('');
    s += XS.map((x, i) => [-27, 27].map((k, j) => lueur(`fp-p${i}${j}`, x + k, 568, 30, 30, '#fff0b0', .75)).join('')).join('');
    return s;
  }
  /* La file d'intégration : le tableau de l'ordre et le feu de la CI, sur la voie principale. */
  function poste() {
    let s = '<ellipse cx="170" cy="648" rx="160" ry="15" fill="#04030a" opacity=".6"/>';
    s += R(66, 420, 20, 228, 'url(#fp-acier)', bord(3)) + R(250, 420, 20, 228, 'url(#fp-acier)', bord(3));
    s += R(22, 250, 296, 220, 'url(#fp-acier)', `rx="16" ${bord(4)}`) + R(36, 264, 268, 192, '#0d1030', 'rx="8"') + T(170, 296, 'merge queue', 21, '#dfe3ff', 'font-family="monospace"');
    [['#4be0dc', 1], ['#ff6fb4', 2], ['#ffc540', 3], ['#f2683a', 4]].forEach(([c, n], i) => { const y = 308 + i * 36; s += R(50, y, 240, 30, '#191d48', 'rx="7"') + R(50, y, 9, 30, c, 'rx="3"') + T(84, y + 23, n, 21, '#fff') + R(108, y + 10, 106 - i * 14, 10, c, 'rx="5" opacity=".8"') + (i < 2 ? L(`M244 ${y + 16}l8 8 15-17`, '#63f0a0', 5) : rond(256, y + 15, 8, 'none', 'stroke="#ffc540" stroke-width="4" stroke-dasharray="30 14"')); });
    s += R(326, 360, 12, 288, 'url(#fp-acier)', bord(2.5)) + R(310, 282, 44, 100, '#14102a', `rx="20" stroke="#aab0dc" stroke-width="4"`) + rond(332, 308, 13, '#4a1826') + rond(332, 352, 13, '#63f0a0') + lueur('fp-feu', 332, 352, 44, 44, '#63f0a0', 0.8) + T(332, 276, 'CI', 20, '#dfe3ff', 'font-family="monospace"');
    return s;
  }
  function art() {
    return ciel(DEFS + etoiles(des(3), 60, 330) + lueur('fp-h', 800, 640, 900, 260, '#b069c0', 0.28))
      + sol(DEFS + R(0, 166, 1600, 44, '#241a34') + [176, 196].map((y) => L(`M0 ${y}H1600`, ENCRE, 8) + L(`M0 ${y}H1600`, '#cdd3f6', 4)).join(''))
      + gauche(DEFS + `<g class="k">${poste()}</g>`)
      + droite(DEFS + `<g class="k">${depot()}</g>`)
      + haut(DEFS + lueur('fp-lt', 195, 170, 190, 130, '#b069c0', 0.3) + G(111, 6, depot(), 0.42));
  }
  DECORS['flotte-parallele'] = { ...DECORS['flotte-parallele'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#8b83c0 0 calc(100% - 297px),transparent 0),linear-gradient(transparent calc(100% - 297px),#332a4e 0,#14101f),linear-gradient(#0b1030,#222a5c 45%,#57417c calc(100% - 297px))' };
})();
