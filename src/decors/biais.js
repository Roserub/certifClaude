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
  const DEFS = () => `<defs>${lg('or', ['#fff1bc', '#cf9631', '#6b4112'], 1, 1)}${lg('tube', ['#6b4112', '#ffeaa8', '#c28a2c', '#543408'], 1, 0)}${lg('mar', ['#fff6ea', '#d9bfae', '#8f6f78'], 1, 0)}${lg('b', ['#b8f2fb', '#2fa0c0', '#135a75'], 1, 1)}${lg('o', ['#ffe0a8', '#e08a30', '#8a4810'], 1, 1)}${lg('p', ['#fff9ec', '#e6cfb2'])}${lg('ciel', ['#a8c8ff', '#f0a88c'])}${lg('sol', ['#6d5080', '#2a1a3e'])}${lg('mur', ['#5a4a8c', '#3a2a62'])}${lg('tour', ['#ffc08a', '#ff9480'])}${lg('bois', ['#e0a468', '#a2663a', '#5c3420'])}${rg('l', '#ffd9a0', .45)}</defs>`;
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
  /* Un tableau de résultats accroché de travers : le fil à plomb et le rapporteur de laiton mesurent l'écart. */
  function ecart() {
    const A = 13, t = A * Math.PI / 180;
    /* un point du tableau (repère centré) vu dans la scène */
    const P = (x, y) => [208 + x * Math.cos(t) - y * Math.sin(t), 252 + x * Math.sin(t) + y * Math.cos(t)];
    const n = (p) => p.map(n1).join(' ');
    const [px, py] = P(-140, -166);
    let s = E(206, 686, 180, 11, '#150a26', 'opacity=".55"');
    /* le clou et la cordelette */
    s += L(`M${n(P(-96, -166))}L214 30L${n(P(96, -166))}`, '#2a1430', 5) + L(`M${n(P(-96, -166))}L214 30L${n(P(96, -166))}`, '#e0c08a', 2.5) + C(214, 30, 9, U('or'), K) + C(211, 27, 3, '#fff6d0');
    /* le tableau : cadre doré, toile, deux groupes, deux hauteurs */
    let q = R(-128, -154, 280, 332, '#150a26', 'rx="6" opacity=".32"') + R(-140, -166, 280, 332, U('or'), `rx="6" ${K}`) + R(-128, -154, 256, 308, U('tube'), 'rx="3"') + R(-117, -143, 234, 286, U('or'), K) + R(-108, -134, 216, 268, U('p'), K);
    q += fois(4, (i) => L(`M-82 ${66 - i * 52}H92`, '#b89a90', 2, 'opacity=".55"')) + L('M-84-104V100H94', '#5a3a58', 4);
    q += R(-52, -82, 50, 180, U('b'), K) + R(28, 2, 50, 96, U('o'), K) + L('M-44-70V88', '#fff', 5, 'opacity=".4"') + L('M36 14V88', '#fff', 5, 'opacity=".4"');
    q += L('M4-82H92M84 2H92', '#a8304a', 2.5, 'stroke-dasharray="6 5"') + L('M92-80V0M86-70l6-12 6 12M86-10l6 12 6-12', '#a8304a', 3.5) + C(-27, 116, 7, U('b'), K) + C(53, 116, 7, U('o'), K);
    q += [[-128, -154], [128, -154], [-128, 154], [128, 154]].map(([x, y]) => C(x, y, 10, U('or'), K) + C(x - 3, y - 3, 3, '#fff6d0')).join('');
    q += F('M-108-134H-30L-108 30Z', '#fff', 'opacity=".16"');
    s += `<g transform="translate(208 252) rotate(${A})">${q}</g>`;
    /* le rapporteur : un grand secteur de laiton pendu au même pivot, l'angle entre le fil et le bord en rouge */
    const r = 150, vx = px, vy = py;
    const Q = (deg, d) => [vx - Math.sin(deg * Math.PI / 180) * d, vy + Math.cos(deg * Math.PI / 180) * d];
    const sect = (a, b, d) => `M${n1(vx)} ${n1(vy)}L${n(Q(a, d))}A${d} ${d} 0 0 1 ${n(Q(b, d))}Z`;
    const band = (a, b, d, e) => `M${n(Q(a, d))}A${d} ${d} 0 0 1 ${n(Q(b, d))}L${n(Q(b, e))}A${e} ${e} 0 0 0 ${n(Q(a, e))}Z`;
    s += F(sect(-24, 36, r), '#ffe6a6', 'opacity=".22"') + F(sect(0, A, r - 30), '#e0405c', 'opacity=".8"') + F(band(-24, 36, r, r - 30), U('or'), K);
    s += fois(21, (i) => { const a = -24 + i * 3; return L(`M${n(Q(a, r - 3))}L${n(Q(a, r - (i % 4 === 0 ? 18 : 10)))}`, '#3a2008', i % 4 === 0 ? 2.5 : 1.5); }) + L(`M${n(Q(-24, r - 30))}L${n1(vx)} ${n1(vy)}L${n(Q(36, r - 30))}`, U('or'), 6);
    /* le fil à plomb */
    s += L(`M${n1(vx)} ${n1(vy)}V532`, ENCRE, 6) + L(`M${n1(vx)} ${n1(vy)}V532`, '#fff4e4', 2.5) + C(vx, vy, 10, U('or'), K) + C(vx, vy, 3, '#3a2348');
    s += G(vx, 532, R(-7, -6, 14, 18, U('tube'), `rx="3" ${K}`) + F('M-22 10H22L27 30H-27Z', U('tube'), K) + F('M-27 30C-31 70-12 92 0 116C12 92 31 70 27 30Z', U('tube'), K) + L('M-26 42H26M-23 51H23', '#6b4112', 2) + L('M-14 36Q-17 66-3 96', '#fff6d0', 4, 'opacity=".8"'));
    s += R(vx - 40, vy + r + 16, 80, 40, '#231338', `rx="9" stroke="#ffe6a6" stroke-width="3"`) + T(vx, vy + r + 46, '13°', 30, '#ffe6a6');
    /* l'établi : le niveau dont la bulle dit la même chose, et le mètre pliant */
    s += R(176, 596, 18, 88, U('bois'), K) + R(362, 596, 18, 88, U('bois'), K) + R(186, 632, 186, 14, U('bois'), K) + R(160, 578, 232, 24, U('bois'), `rx="4" ${K}`) + L('M166 583H386', '#f6c990', 2.5, 'opacity=".8"');
    s += R(190, 546, 160, 32, U('mar'), `rx="5" ${K}`) + R(190, 546, 14, 32, U('or'), K) + R(336, 546, 14, 32, U('or'), K) + R(240, 552, 60, 19, '#c8f0a0', `rx="9" ${K}`) + L('M260 552v19M280 552v19', '#3a5a20', 2) + E(287, 561, 11, 6, '#f4ffe0', `stroke="#5a7a30" stroke-width="1.5"`);
    return s;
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
    const cote = E(200, 440, 192, 250, U('l')) + G(68, 158, balance(), .66) + G(88, 634, jumeau(0, 0, 'b', 1), .62) + G(312, 634, jumeau(0, 0, 'o', 0), .62) + G(200, 624, signe(0, 0), .6);
    return ciel(DEFS() + CSS + fond)
      + sol(bande) + gauche(K_('g', cote)) + droite(K_('d', E(200, 300, 190, 300, U('l')) + ecart()))
      + haut(E(195, 150, 220, 170, U('l')) + G(212, 10, ecart(), .41) + G(12, 40, balance(), .4) + E(195, 286, 190, 6, '#150a26', 'opacity=".25"'));
  }

  DECORS['biais'] = { ...DECORS['biais'], art, fond: 'linear-gradient(#232f66,#5a4686 44%,#a8647a 74%,#3a2444)' };
})();
