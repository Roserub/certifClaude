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
  const CSS = '<style>svg:has(>.bi-d){overflow:visible}.bi-po,.bi-tb{display:none}@media(min-width:1500px) and (max-width:1800px){.bi-d{transform:scale(.72);transform-origin:400px 660px}.bi-g{transform:scale(.72);transform-origin:0px 660px}}@media(min-width:701px) and (max-width:1499px){.bi-d,.bi-pc{display:none}.bi-po{display:inline}.bi-g{transform:translate(0px,-22px) scale(.54);transform-origin:0px 700px}}@media(max-width:700px){.bi-pc,.bi-nt{display:none}.bi-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="bi-${c}">${s}</g>`;

  const BLEU = '#55c8e0', OCRE = '#ffb347';
  const DEFS = () => `<defs>${lg('or', ['#fff1bc', '#cf9631', '#6b4112'], 1, 1)}${lg('tube', ['#6b4112', '#ffeaa8', '#c28a2c', '#543408'], 1, 0)}${lg('mar', ['#fff6ea', '#d9bfae', '#8f6f78'], 1, 0)}${lg('b', ['#b8f2fb', '#2fa0c0', '#135a75'], 1, 1)}${lg('o', ['#ffe0a8', '#e08a30', '#8a4810'], 1, 1)}${lg('p', ['#fff9ec', '#e6cfb2'])}${lg('ciel', ['#a8c8ff', '#f0a88c'])}${lg('sol', ['#6d5080', '#2a1a3e'])}${lg('mur', ['#5a4a8c', '#3a2a62'])}${rg('l', '#ffd9a0', .45)}</defs>`;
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
  /* La toise à deux colonnes : les taux par groupe, chacun avec sa fourchette (même laiton, même marbre). */
  function toise() {
    const col = (x, c, v, mar) => { const yv = 520 - v; return R(x - 30, 150, 60, 378, '#dff1ff', `rx="28" opacity=".22" ${K}`) + R(x - 22, yv, 44, 520 - yv, U(c), `rx="6" ${K}`) + R(x - 18, 160, 7, 356, '#fff', 'rx="3" opacity=".4"') + R(x - 36, 140, 72, 20, U('or'), `rx="6" ${K}`) + R(x - 36, 520, 72, 22, U('or'), `rx="6" ${K}`) + L(`M${x} ${yv - mar}V${yv + mar}M${x - 24} ${yv - mar}h48M${x - 24} ${yv + mar}h48`, ENCRE, 8); };
    return E(200, 612, 160, 15, '#150a26', 'opacity=".55"') + R(70, 578, 260, 36, U('mar'), `rx="4" ${K}`) + R(96, 542, 208, 38, U('mar'), `rx="3" ${K}`) + R(189, 130, 22, 414, U('tube'), K) + C(200, 112, 22, U('or'), K)
      + fois(17, (i) => L(`M${211} ${160 + i * 22}h${i % 4 ? 8 : 16}`, '#ffe6a6', 3)) + col(132, 'b', 150, 34) + col(268, 'o', 300, 40)
      + L('M166 370H200V220H232', '#ff5f7a', 5, 'stroke-dasharray="9 7"') + C(200, 296, 24, U('p'), K) + T(200, 308, 'Δ', 32, '#a81f46');
  }
  /* Deux dossiers jumeaux sur leurs socles : un seul détail change. */
  const jumeau = (x, y, c, ok) => G(x, y, E(0, 82, 74, 9, '#150a26', 'opacity=".5"') + R(-52, 62, 104, 18, U('mar'), K) + R(-24, 38, 48, 26, U('mar'), K) + R(-60, -60, 120, 100, U('p'), `rx="9" ${K}`) + R(-48, -48, 48, 15, U(c), 'rx="4"') + L('M-46-16H46M-46 2H46M-46 20H6', '#7a5a70', 6) + C(52, 32, 24, ok ? '#2fa872' : '#d2405c', K) + L(ok ? 'M41 32l8 8 14-16' : 'M43 23l18 18M61 23L43 41', '#fff', 6));
  const signe = (x, y) => L(`M${x - 66} ${y}h132M${x - 54} ${y - 11}l-14 11 14 11M${x + 54} ${y - 11}l14 11-14 11`, '#fff4e4', 5) + C(x, y, 23, '#3a2348', 'stroke="#ffe6a6" stroke-width="4"') + T(x, y + 11, '≠', 31, '#ffe6a6');
  function art() {
    /* La salle de mesure : hautes baies sur le soir, sol de marbre. */
    const baie = (x, y, l) => { const d = `M${x} 590V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V590z`; return F(d, U('ciel'), 'opacity=".38"') + L(d + `M${x + l / 2} ${y}V590M${x} ${y + l / 2}h${l}`, '#e8c8b0', 8, 'opacity=".4"') + R(x - 22, 586, l + 44, 20, U('mar'), 'rx="4" opacity=".55"'); };
    const fond = baie(85, 380, 220) + baie(1300, 120, 260) + E(1420, 320, 320, 300, U('l'));
    const bande = R(-40, 170, 1680, 100, U('sol')) + R(-40, 170, 1680, 6, '#e8c0a8') + fois(15, (i) => L(`M${i * 120 - 40} 176L${800 + (i * 120 - 840) * 1.5} 262`, '#c9a0c0', 2, 'opacity=".3"')) + L('M-40 214H1640', '#c9a0c0', 2, 'opacity=".25"')
      + K_('nt', E(800, 190, 300, 60, U('l')) + jumeau(660, 130, 'b', 1) + jumeau(940, 130, 'o', 0) + signe(800, 118))
      + K_('tb', jumeau(660, 160, 'b', 1) + jumeau(940, 160, 'o', 0) + signe(800, 150));
    return ciel(DEFS() + CSS + fond + K_('po', G(1180, 30, balance(), .6)))
      + sol(bande) + gauche(K_('g', E(200, 360, 200, 270, U('l')) + toise())) + droite(K_('d', E(200, 300, 230, 300, U('l')) + G(2, 24, balance(), .95)))
      + haut(E(195, 150, 220, 170, U('l')) + G(85, -10, balance(), .46) + E(195, 280, 190, 6, '#150a26', 'opacity=".25"'));
  }

  DECORS['biais'] = { ...DECORS['biais'], art, fond: 'linear-gradient(#232f66,#5a4686 44%,#a8647a 74%,#3a2444)' };
})();
