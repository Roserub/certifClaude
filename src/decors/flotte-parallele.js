(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const livree = (id, a, b, c) => deg(id, [[0, a], [0.45, b], [1, c]], 1, 0);
  const DEFS = '<defs>' + livree('fp-1', '#0f7f92', '#4be0dc', '#0c5a6e') + livree('fp-2', '#a8286e', '#ff6fb4', '#7c1a52') + livree('fp-3', '#b87410', '#ffc540', '#8a5008') + deg('fp-brique', [[0, '#7c3f55'], [1, '#43213c']]) + deg('fp-pierre', [[0, '#d9cbe0'], [1, '#8a7a9c']]) + deg('fp-toit', [[0, '#4b5488'], [1, '#262c52']]) + deg('fp-nuit', [[0, '#05040c'], [1, '#33203a']]) + deg('fp-rail', [[0, '#f4f6ff'], [1, '#7b83ad']]) + deg('fp-phare', [[0, '#fff0c0', 0.5], [1, '#fff0c0', 0]]) + deg('fp-acier', [[0, '#e6e9ff'], [0.5, '#8f95c2'], [1, '#474d7a']], 1, 0) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* Le signe du bâtiment : la gare « X 4 », son horloge et ses quatre rames (cyan, rose, or, orange) prêtes à partir. */
  function gare() {
    const bd = `stroke="${ENCRE}" stroke-width="8" stroke-linejoin="round"`;
    const halle = 'M124 945V680C124 540 250 446 413 446S702 540 702 680V945Z';
    let s = F(halle, '#8a3f70', 'transform="translate(42 10)"') + F(halle, '#8d6fd6', bd) + L('M136 935V680C136 548 254 458 413 458S690 548 690 680V935', '#fbe8ff', 9);
    /* l'étage aux cinq baies et le panneau */
    s += F('M622 262l56 30v150l-56-22z', '#8a3f70', bd) + R(204, 260, 420, 160, '#a98cff', `rx="8" ${bd}`) + R(189, 235, 448, 26, '#9447a0', bd);
    s += [236, 312, 390, 466, 543].map((x) => F(`M${x} 388V326a26 28 0 0 1 52 0v62Z`, '#fff2b8', bd)).join('');
    s += R(306, 116, 214, 104, '#0d0812', `stroke="#6ff0f6" stroke-width="9"`) + T(413, 198, 'X 4', 84, '#fff0c0', 'xml:space="preserve"');
    /* l'horloge et les quatre feux */
    s += lueur('fp-hl', 413, 496, 90, 90, '#ffe9a0', 0.6) + rond(413, 496, 58, '#ffefb0', bd) + rond(413, 496, 44, 'none', `stroke="${ENCRE}" stroke-width="5" stroke-dasharray="5 18"`) + L('M413 462V497L440 480', ENCRE, 11);
    s += rond(213, 580, 22, '#ff9ec0', bd) + lueur('fp-rl', 213, 580, 50, 50, '#ff7fae', 0.8) + [346, 479, 612].map((x) => rond(x, 580, 22, '#43285e', bd)).join('');
    /* les voies */
    [213, 346, 479, 612].forEach((x) => { s += L(`M${x - 34} 860L${x - 52} 950M${x + 34} 860L${x + 52} 950`, ENCRE, 20) + L(`M${x - 34} 860L${x - 52} 950M${x + 34} 860L${x + 52} 950`, '#ffe6a0', 9) + L(`M${x - 40} 890h80M${x - 46} 922h92`, '#5d3a64', 10); });
    /* les quatre rames */
    [['#55dcf0', '#a8fbff'], ['#f255b8', '#ffb0f0'], ['#ffb23d', '#fff06a'], ['#f2683a', '#ffb858']].forEach(([f, t], i) => {
      const x = 150 + i * 133;
      s += F(`M${x} 862V688a63 66 0 0 1 126 0V862Z`, f, bd) + L(`M${x + 9} 852V688a54 57 0 0 1 108 0V852Z`, t, 9) + R(x + 22, 672, 82, 72, '#fff2b8', `rx="14" ${bd}`) + T(x + 63, 786, i + 1, 40, ENCRE);
      s += [x + 32, x + 94].map((a) => lueur(`fp-p${a}`, a, 812, 30, 30, '#ffee70', 0.8) + rond(a, 812, 16, '#ffee55', bd)).join('');
    });
    return s + R(96, 948, 660, 18, 'url(#fp-pierre)', bd);
  }
  const embleme = (x, y, k) => G(x - 413 * k, y - 116 * k, gare(), k);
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
    return ciel(DEFS + etoiles(des(3), 60, 330) + rond(1420, 235, 34, '#fdf1d6') + lueur('fp-lune', 1420, 235, 130, 130, '#fdf1d6', 0.3) + lueur('fp-h', 800, 640, 900, 260, '#b069c0', 0.28))
      + sol(DEFS + R(0, 166, 1600, 44, '#241a34') + [176, 196].map((y) => L(`M0 ${y}H1600`, ENCRE, 8) + L(`M0 ${y}H1600`, '#cdd3f6', 4)).join(''))
      + gauche(DEFS + `<g class="k">${poste()}</g>`)
      + droite(DEFS + `<g class="k">${embleme(200, 150, 0.63)}</g>`)
      + haut(DEFS + lueur('fp-lt', 195, 170, 190, 130, '#b069c0', 0.3) + embleme(195, 10, 0.33));
  }
  DECORS['flotte-parallele'] = { ...DECORS['flotte-parallele'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#8b83c0 0 calc(100% - 297px),transparent 0),linear-gradient(transparent calc(100% - 297px),#332a4e 0,#14101f),linear-gradient(#0b1030,#222a5c 45%,#57417c calc(100% - 297px))' };
})();
