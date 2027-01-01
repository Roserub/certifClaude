(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const livree = (id, a, b, c) => deg(id, [[0, a], [0.45, b], [1, c]], 1, 0);
  const DEFS = '<defs>' + livree('fp-1', '#0f7f92', '#4be0dc', '#0c5a6e') + livree('fp-2', '#a8286e', '#ff6fb4', '#7c1a52') + livree('fp-3', '#b87410', '#ffc540', '#8a5008') + deg('fp-brique', [[0, '#7c3f55'], [1, '#43213c']]) + deg('fp-pierre', [[0, '#d9cbe0'], [1, '#8a7a9c']]) + deg('fp-toit', [[0, '#4b5488'], [1, '#262c52']]) + deg('fp-nuit', [[0, '#05040c'], [1, '#33203a']]) + deg('fp-rail', [[0, '#f4f6ff'], [1, '#7b83ad']]) + deg('fp-phare', [[0, '#fff0c0', 0.5], [1, '#fff0c0', 0]]) + deg('fp-acier', [[0, '#e6e9ff'], [0.5, '#8f95c2'], [1, '#474d7a']], 1, 0) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* Une voie le long d'une courbe : ballast, traverses et deux rails qui s'écartent en venant vers nous. */
  function voie(P, w0, w1, n = 26) {
    const pt = (t) => [0, 1].map((i) => (1 - t) ** 3 * P[0][i] + 3 * (1 - t) ** 2 * t * P[1][i] + 3 * (1 - t) * t * t * P[2][i] + t ** 3 * P[3][i]);
    const g = [], d = [];
    let trav = '';
    for (let k = 0; k <= n; k++) {
      const t = k / n, [x, y] = pt(t), [a, b] = pt(Math.min(1, t + 0.01)), [c, e] = pt(Math.max(0, t - 0.01)), m = Math.hypot(a - c, b - e) || 1, nx = -(b - e) / m, ny = (a - c) / m, w = w0 + (w1 - w0) * t;
      const p = (s, f) => `${(x + nx * s * w * f).toFixed(1)} ${(y + ny * s * w * f * 0.72).toFixed(1)}`;
      g.push(p(1, 1)); d.push(p(-1, 1));
      if (k % 2 && k < n * 0.72) trav += L(`M${p(1, 1.45)}L${p(-1, 1.45)}`, '#5d3a44', 2 + t * 5);
    }
    return trav + [g, d].map((r) => L('M' + r.join('L'), ENCRE, 7) + L('M' + r.join('L'), '#cdd3f6', 3.5)).join('');
  }
  /* Une locomotive vue de trois quarts : son flanc, sa face, ses phares. */
  function loco(c, n) {
    let s = '<ellipse cx="4" cy="3" rx="46" ry="8" fill="#04030a" opacity=".7"/>';
    s += F('M30 -92L48 -104V-22L30 -8Z', `url(#fp-${c})`, bord(2.5)) + F('M30 -92L48 -104V-22L30 -8Z', '#000', 'opacity=".42"') + F('M34 -78L44 -85V-62L34 -56Z', '#bfe8ff', 'opacity=".55"');
    s += F('M-32 -92Q0 -108 30 -92L48 -104Q16 -120 -14 -104Z', 'url(#fp-acier)', bord(2.5));
    s += F('M-32 -12V-92Q0 -108 30 -92V-12Z', `url(#fp-${c})`, bord()) + F('M-25 -84Q-1 -94 23 -84V-54H-25Z', '#17132c', bord(2.5)) + L('M-1 -89V-54', '#aab4e0', 2.5) + F('M-22 -80L-8 -84L-18 -56H-22Z', '#dff4ff', 'opacity=".28"');
    s += R(-27, -46, 52, 24, '#14102a', 'rx="5"') + T(-1, -28, n, 20, '#fff') + [-22, 20].map((x) => lueur(`fp-h${c}${x}`, x, -12 - 6, 20, 16, '#fff0c0', 0.9) + rond(x, -17, 5.5, '#fff8dd', bord(1.5))).join('');
    s += R(-36, -10, 70, 10, 'url(#fp-acier)', `rx="3" ${bord(2.5)}`) + F('M30 -8L48 -22V-14L34 -2Z', '#474d7a', bord(2));
    return s;
  }
  /* Le dépôt : trois remises séparées (les worktrees), une voie chacune, toutes rejoignent « main ». */
  function depot() {
    let s = F('M52 196L90 140H398L398 196Z', 'url(#fp-toit)', bord(4)) + fois(12, (i) => L(`M${98 + i * 27} 142L${64 + i * 30} 194`, '#1c2144', 2));
    s += R(58, 192, 342, 196, 'url(#fp-brique)', bord(4)) + fois(11, (j) => L(`M60 ${208 + j * 17}H398`, '#2e1530', 1.5, 'opacity=".7"')) + R(50, 184, 350, 16, 'url(#fp-pierre)', `rx="3" ${bord(3)}`);
    s += R(190, 98, 78, 44, 'url(#fp-brique)', bord(3)) + F('M182 100L229 70L276 100Z', 'url(#fp-toit)', bord(3)) + rond(229, 118, 16, '#fff3d8', bord(3)) + L('M229 108v10l8 4', ENCRE, 3);
    [124, 229, 334].forEach((x, i) => {
      const arc = `M${x - 45} 388V262a45 45 0 0 1 90 0V388Z`;
      s += F(arc, 'url(#fp-nuit)') + lueur(`fp-b${i}`, x, 300, 44, 80, ['#4be0dc', '#ff6fb4', '#ffc540'][i], 0.4) + L(`M${x - 45} 388V262a45 45 0 0 1 90 0V388`, 'url(#fp-pierre)', 11);
      s += R(x - 20, 196, 40, 20, '#14102a', `rx="4" stroke="${['#4be0dc', '#ff6fb4', '#ffc540'][i]}" stroke-width="2.5"`) + T(x, 211, 'wt' + (i + 1), 13, '#fff', 'font-family="monospace"');
    });
    s += R(40, 386, 360, 14, 'url(#fp-pierre)', bord(3));
    return s;
  }
  const gareD = () => '<ellipse cx="220" cy="402" rx="240" ry="28" fill="#0a0716" opacity=".5"/>' + G(-40, -40, depot(), 1.1)
    + voie([[327, 400], [327, 560], [170, 611], [-44, 611]], 13, 17, 30) + voie([[212, 400], [212, 540], [120, 611], [-44, 611]], 13, 17, 30) + voie([[96, 400], [96, 520], [60, 611], [-44, 611]], 13, 17, 30)
    + G(96, 418, loco(1, 1), 0.9) + G(208, 486, loco(2, 2), 1.08) + G(296, 568, loco(3, 3), 1.3);
  /* La file d'intégration : le tableau de l'ordre et le feu de la CI, sur la voie principale. */
  function poste() {
    let s = '<ellipse cx="170" cy="648" rx="160" ry="15" fill="#04030a" opacity=".6"/>';
    s += R(66, 420, 20, 228, 'url(#fp-acier)', bord(3)) + R(250, 420, 20, 228, 'url(#fp-acier)', bord(3));
    s += R(22, 250, 296, 220, 'url(#fp-acier)', `rx="16" ${bord(4)}`) + R(36, 264, 268, 192, '#0d1030', 'rx="8"') + T(170, 296, 'merge queue', 21, '#dfe3ff', 'font-family="monospace"');
    [['#4be0dc', 1], ['#ff6fb4', 2], ['#ffc540', 3]].forEach(([c, n], i) => { const y = 314 + i * 46; s += R(50, y, 240, 38, '#191d48', 'rx="7"') + R(50, y, 9, 38, c, 'rx="3"') + T(84, y + 27, n, 22, '#fff') + R(108, y + 14, 106 - i * 16, 10, c, 'rx="5" opacity=".8"') + (i < 2 ? L(`M244 ${y + 20}l8 8 15-17`, '#63f0a0', 5) : rond(256, y + 19, 9, 'none', 'stroke="#ffc540" stroke-width="4" stroke-dasharray="30 14"')); });
    s += R(326, 360, 12, 288, 'url(#fp-acier)', bord(2.5)) + R(310, 282, 44, 100, '#14102a', `rx="20" stroke="#aab0dc" stroke-width="4"`) + rond(332, 308, 13, '#4a1826') + rond(332, 352, 13, '#63f0a0') + lueur('fp-feu', 332, 352, 44, 44, '#63f0a0', 0.8) + T(332, 276, 'CI', 20, '#dfe3ff', 'font-family="monospace"');
    return s;
  }
  function art() {
    return ciel(DEFS + etoiles(des(3), 60, 330) + rond(1420, 235, 34, '#fdf1d6') + lueur('fp-lune', 1420, 235, 130, 130, '#fdf1d6', 0.3) + lueur('fp-h', 800, 640, 900, 260, '#b069c0', 0.28))
      + sol(DEFS + R(0, 166, 1600, 44, '#241a34') + fois(54, (i) => R(i * 30 + 4, 170, 11, 36, '#5d3a44')) + [176, 196].map((y) => L(`M0 ${y}H1600`, ENCRE, 8) + L(`M0 ${y}H1600`, '#cdd3f6', 4)).join(''))
      + gauche(DEFS + `<g class="k">${poste()}</g>`)
      + droite('<style>.d-flotte-parallele .d-d{overflow:visible}@media (min-width:701px) and (max-width:1640px){.d-flotte-parallele .d-d .k{transform:scale(.56);transform-origin:400px 665px}.d-flotte-parallele .d-g .k{transform:scale(.6);transform-origin:0 665px}}</style>' + DEFS + `<g class="k">${gareD()}</g>`)
      + haut(DEFS + lueur('fp-lt', 195, 170, 190, 130, '#b069c0', 0.3) + G(39, -1, depot(), 0.68) + voie([[123, 271], [123, 278], [135, 280], [195, 290]], 8, 11, 8) + voie([[195, 271], [195, 278], [195, 282], [195, 292]], 8, 11, 6) + voie([[266, 271], [266, 278], [255, 280], [195, 290]], 8, 11, 8) + G(123, 262, loco(1, 1), 0.5) + G(195, 270, loco(2, 2), 0.6) + G(266, 280, loco(3, 3), 0.7));
  }
  DECORS['flotte-parallele'] = { ...DECORS['flotte-parallele'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#8b83c0 0 calc(100% - 297px),transparent 0),linear-gradient(transparent calc(100% - 297px),#332a4e 0,#14101f),linear-gradient(#0b1030,#222a5c 45%,#57417c calc(100% - 297px))' };
})();
