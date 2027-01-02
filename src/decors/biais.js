/* Biais : la balance des deux groupes (l'aiguille dit l'écart), la toise des taux avec leurs fourchettes, et deux dossiers jumeaux où un seul détail change. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#bi-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="bi-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="bi-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.bi-d){overflow:visible}.bi-po,.bi-tb{display:none}@media(max-width:700px){.bi-pc,.bi-nt{display:none}.bi-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="bi-${c}">${s}</g>`;

  const n1 = (v) => v.toFixed(1);
  const DEFS = () => `<defs>${lg('or', ['#fff1bc', '#cf9631', '#6b4112'], 1, 1)}${lg('tube', ['#6b4112', '#ffeaa8', '#c28a2c', '#543408'], 1, 0)}${lg('mar', ['#fff6ea', '#d9bfae', '#8f6f78'], 1, 0)}${lg('b', ['#b8f2fb', '#2fa0c0', '#135a75'], 1, 1)}${lg('o', ['#ffe0a8', '#e08a30', '#8a4810'], 1, 1)}${lg('p', ['#fff9ec', '#e6cfb2'])}${lg('ciel', ['#a8c8ff', '#f0a88c'])}${lg('sol', ['#6d5080', '#2a1a3e'])}${lg('mur', ['#5a4a8c', '#3a2a62'])}${lg('tour', ['#ffc08a', '#ff9480'])}${rg('l', '#ffd9a0', .45)}</defs>`;
  const dossier = (x, y, c, erreur) => G(x, y, F('M-40-8h26l7-9h20v9z', U(c), K) + R(-40, -8, 80, 20, U(c), `rx="4" ${K}`) + R(-31, -2, 62, 5, '#fff7e8', 'opacity=".8"') + (erreur ? L('M22-4l14 14M36-4L22 10', '#8a0f30', 5) : ''));
  /* La balance : deux groupes, deux piles de dossiers, des erreurs plus nombreuses d'un côté ; l'aiguille dit l'écart. */
  function balance() {
    const plateau = (x, y, c, nb, err) => L(`M${x} ${y - 158}L${x - 70} ${y}M${x} ${y - 158}L${x + 70} ${y}M${x} ${y - 158}V${y - nb * 22}`, '#ffe6a6', 3) + fois(nb, (i) => dossier(x + (i % 2) * 8 - 4, y - 14 - i * 22, c, i >= nb - err))
      + F(`M${x - 80} ${y}Q${x} ${y + 66} ${x + 80} ${y}Z`, U('or'), K) + E(x, y, 80, 9, U('or'), K) + C(x, y - 158, 9, U('or'), K);
    const xa = 66, ya = 150, xb = 334, yb = 246;
    return E(200, 612, 160, 15, '#150a26', 'opacity=".55"') + R(80, 578, 240, 36, U('mar'), `rx="4" ${K}`) + R(110, 552, 180, 28, U('mar'), `rx="3" ${K}`) + L('M98 592l44 14 24-6M230 590l50 12', '#8f6f78', 2) + F('M156 552q8-26 30-30h28q22 4 30 30z', U('or'), K)
      + R(188, 190, 24, 336, U('tube'), K) + R(180, 500, 40, 14, U('or'), K) + R(182, 330, 36, 12, U('or'), K)
      + F('M136 138A92 92 0 0 1 264 138L200 196Z', '#241845') + L('M136 138A92 92 0 0 1 264 138', U('or'), 8) + fois(7, (i) => G(200, 198, L('M0-82v10', '#ffe6a6', 3), 1, -39 + i * 13)) + L('M200 196V116', '#ffe6a6', 3, 'stroke-dasharray="5 6"') + L('M200 196L247 126', '#ff5f7a', 8)
      + L(`M${xa} ${ya}L${xb} ${yb}`, ENCRE, 22) + L(`M${xa} ${ya}L${xb} ${yb}`, U('or'), 15) + C(200, 198, 24, U('or'), K) + C(200, 198, 8, '#3a2348') + C(200, 92, 15, U('or'), K) + R(194, 100, 12, 20, U('tube'))
      + plateau(xa, ya + 158, 'b', 2, 0) + plateau(xb, yb + 158, 'o', 5, 2);
  }
  /* Le signe du bâtiment : la tour penchée à arcades, son fanion rose, et le fil à plomb bien droit qui dit l'écart. */
  function tour() {
    const p = .17, X = (x, y) => n1(x + (680 - y) * p);
    const bloc = (x0, x1, y0, y1, c) => F(`M${X(x1, y1)} ${y1}L${X(x1, y0)} ${y0}l24 13L${n1(+X(x1, y1) + 24)} ${y1 + 13}z`, '#7c2c58', K) + F(`M${X(x0, y1)} ${y1}L${X(x0, y0)} ${y0}H${X(x1, y0)}L${X(x1, y1)} ${y1}z`, c, K);
    const arc = (x, y, l, h) => F(`M${x} ${y}v${-h + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0v${h - l / 2}z`, '#fff2a8', `stroke="#3a1420" stroke-width="5"`);
    let s = E(176, 682, 170, 12, '#150a26', 'opacity=".55"') + L('M30 150V680', '#3fd0cc', 7) + C(30, 150, 9, U('or'), K) + F('M18 650h24l-12 34z', U('or'), K);
    s += bloc(56, 282, 592, 680, U('tour')) + G(+X(169, 636), 680, arc(-30, 0, 28, 72) + arc(2, 0, 28, 72));
    for (let i = 0; i < 5; i++) {
      const y1 = 586 - i * 88, y0 = y1 - 80;
      s += R(+X(46, y1), y1, 246, 9, '#9a48a0', K) + bloc(58, 280, y0, y1, U('tour')) + fois(4, (j) => arc(+X(76 + j * 50, y1 - 38), y1 - 11, 34, 58));
    }
    return s + R(+X(54, 154), 146, 238, 10, '#9a48a0', K) + bloc(112, 226, 78, 146, U('tour')) + fois(2, (j) => arc(+X(128 + j * 48, 110), 136, 32, 48))
      + L(`M${X(174, 78)} 78V14`, '#8a2c60', 7) + F(`M${+X(174, 78) + 3} 14l60 22-60 22z`, '#ff9fd0', K);
  }
  /* Deux dossiers jumeaux sur leurs socles : un seul détail change. */
  const jumeau = (x, y, c, ok) => G(x, y, E(0, 82, 74, 9, '#150a26', 'opacity=".5"') + R(-52, 62, 104, 18, U('mar'), K) + R(-24, 38, 48, 26, U('mar'), K) + R(-60, -60, 120, 100, U('p'), `rx="9" ${K}`) + R(-48, -48, 48, 15, U(c), 'rx="4"') + L('M-46-16H46M-46 2H46M-46 20H6', '#7a5a70', 6) + C(52, 32, 24, ok ? '#2fa872' : '#d2405c', K) + L(ok ? 'M41 32l8 8 14-16' : 'M43 23l18 18M61 23L43 41', '#fff', 6));
  const signe = (x, y) => L(`M${x - 66} ${y}h132M${x - 54} ${y - 11}l-14 11 14 11M${x + 54} ${y - 11}l14 11-14 11`, '#fff4e4', 5) + C(x, y, 23, '#3a2348', 'stroke="#ffe6a6" stroke-width="4"') + T(x, y + 11, '≠', 31, '#ffe6a6');
  function art() {
    /* La salle de mesure : hautes baies sur le soir, sol de marbre. */
    const baie = (x, y, l) => { const d = `M${x} 590V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V590z`; return F(d, U('ciel'), 'opacity=".38"') + L(d + `M${x + l / 2} ${y}V590M${x} ${y + l / 2}h${l}`, '#e8c8b0', 8, 'opacity=".4"') + R(x - 22, 586, l + 44, 20, U('mar'), 'rx="4" opacity=".55"'); };
    const fond = baie(85, 380, 220) + baie(1300, 120, 260) + E(1420, 320, 320, 300, U('l'));
    const bande = R(-40, 170, 1680, 100, U('sol')) + R(-40, 170, 1680, 6, '#e8c0a8') + fois(15, (i) => L(`M${i * 120 - 40} 176L${800 + (i * 120 - 840) * 1.5} 262`, '#c9a0c0', 2, 'opacity=".28"')) + L('M-40 214H1640', '#c9a0c0', 2, 'opacity=".25"');
    /* À gauche : la balance des deux groupes, puis les deux dossiers jumeaux où un seul détail change. */
    const cote = E(200, 440, 220, 260, U('l')) + G(68, 158, balance(), .66) + G(88, 634, jumeau(0, 0, 'b', 1), .62) + G(312, 634, jumeau(0, 0, 'o', 0), .62) + G(200, 624, signe(0, 0), .6);
    return ciel(DEFS() + CSS + fond)
      + sol(bande) + gauche(K_('g', cote)) + droite(K_('d', E(220, 340, 220, 340, U('l')) + tour()))
      + haut(E(195, 150, 220, 170, U('l')) + G(195, 6, tour(), .41) + G(12, 40, balance(), .4) + E(195, 286, 190, 6, '#150a26', 'opacity=".25"'));
  }

  DECORS['biais'] = { ...DECORS['biais'], art, fond: 'linear-gradient(#232f66,#5a4686 44%,#a8647a 74%,#3a2444)' };
})();
