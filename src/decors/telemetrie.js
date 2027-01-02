(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="te-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#te-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#e8fbf3', '#8dbcac', '#3c6a5c'], 1, 1)}${lg('flanc', ['#3f6d60', '#142e27'], 1, 0)}${lg('ecr', ['#0f3329', '#03110d'])}${lg('cyl', ['#1d4438', '#b9e4d3', '#4e8270', '#122b24'])}${lg('cylv', ['#1d4438', '#c9eedf', '#4e8270', '#122b24'], 1, 0)}${lg('ciel', ['#071a2c', '#1c5a52'])}${lg('bol', ['#f4fffa', '#79a897', '#27493f'], .6, 1)}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const VERT = '#52f2a0', AQ = '#45d6e0', AMB = '#ffc45c', ROU = '#ff5f7e', VIO = '#b59cff';
  const ombre = (x, y, rx, ry = 14, o = .5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#010806" opacity="${o}"/>`;

  const fiche = (x, y, masque, s = 1) => G(x, y, R(-22, -26, 52, 60, '#020c09', 'rx="7" opacity=".4"') + R(-27, -31, 52, 60, '#eafff4', `rx="7" ${ct(3.5)}`) + (masque ? fois(3, (i) => R(-19, -21 + i * 16, 36, 10, '#102a22', 'rx="3"')) : rond(-13, -15, 8, '#e08a6a') + R(0, -19, 17, 6, '#4a7a6a') + fois(3, (i) => R(-19, -2 + i * 9, 36 - i * 8, 4.5, '#4a7a6a', 'rx="2"'))), s);
  const ecu = (s = 1) => G(0, 0, F('M0-66L58-46V2Q52 48 0 72Q-52 48-58 2V-46Z', U('met'), ct(4.5)) + F('M0-50L44-35V2Q38 36 0 55Q-38 36-44 2V-35Z', '#11483a', ct(3)) + F('M0-50L44-35V2Q38 36 0 55Z', '#000', 'opacity=".22"') + L('M-22 2q22-24 44 0q-22 24-44 0M-22 24L24-22', VERT, 6) + rond(0, 2, 6, VERT), s);
  /* Un panneau d'écran : cadre de métal, fond noir-vert, quadrillage. */
  const ecran = (x, y, l, h) => R(x, y, l, h, U('met'), `rx="14" ${ct(4)}`) + R(x + 9, y + 9, l - 18, h - 18, U('ecr'), `rx="7" ${ct(2.5)}`) + fois(3, (i) => L(`M${x + 16} ${y + 9 + (i + 1) * (h - 18) / 4}h${l - 32}`, '#7fffc0', 1.5, 'opacity=".18"'));
  /* Les courbes : latence p50 et p95, le pic en alerte. */
  function courbes(x, y, l, h) {
    const pts = (V) => 'M' + V.map((v, i) => `${(x + 20 + i * (l - 40) / (V.length - 1)).toFixed(0)} ${(y + h - 20 - v * (h - 40)).toFixed(0)}`).join('L');
    const a = pts([0.38, 0.46, 0.4, 0.52, 0.47, 0.6, 0.55, 0.96, 0.7, 0.64, 0.72]), b = pts([0.14, 0.2, 0.17, 0.25, 0.21, 0.3, 0.26, 0.38, 0.3, 0.27, 0.33]);
    return ecran(x, y, l, h) + F(a + `L${x + l - 20} ${y + h - 14}H${x + 20}z`, AMB, 'opacity=".18"') + L(a, AMB, 6) + F(b + `L${x + l - 20} ${y + h - 14}H${x + 20}z`, VERT, 'opacity=".2"') + L(b, VERT, 6)
      + rond(x + 20 + 7 * (l - 40) / 10, y + h - 20 - 0.96 * (h - 40), 9, ROU, ct(2.5));
  }
  /* Les barres : volume par tranche, les erreurs en rouge au sommet. */
  function barres(x, y, l, h, n = 9) {
    const w = (l - 36) / n;
    return ecran(x, y, l, h) + fois(n, (i) => { const v = [0.42, 0.55, 0.48, 0.66, 0.58, 0.72, 0.9, 0.62, 0.5][i] * (h - 40), e = i === 6 ? v * 0.38 : i % 3 === 2 ? v * 0.1 : 0, bx = x + 18 + i * w + 3; return R(bx, y + h - 17 - v, w - 7, v, i % 2 ? AQ : VERT, 'rx="3"') + (e ? R(bx, y + h - 17 - v, w - 7, e, ROU, 'rx="3"') : ''); });
  }
  /* La cascade d'une trace : de la racine à l'appel qui a échoué. */
  function cascade(x, y) {
    const spans = [[0, 296, VERT], [20, 84, AQ], [96, 150, VIO], [112, 66, AQ], [168, 80, AMB], [230, 48, ROU], [266, 30, AQ]];
    return fois(5, (i) => L(`M${x + 40 + i * 66} ${y}v150`, '#7fffc0', 1, 'opacity=".16"'))
      + spans.map(([dx, w, c], i) => L(`M${x + 18} ${y + 14 + i * 20}h${6 + dx}`, '#7fffc0', 1.5, 'opacity=".25"') + R(x + 24 + dx, y + 8 + i * 20, w, 13, c, 'rx="4"') + R(x + 27 + dx, y + 10 + i * 20, w - 6, 3, '#fff', 'rx="1.5" opacity=".4"') + rond(x + 14, y + 14 + i * 20, 3.5, c)).join('')
      + R(x + 248, y + 103, 60, 23, 'none', `rx="7" stroke="${ROU}" stroke-width="2.5"`);
  }
  /* Un battement : onde P, complexe QRS, onde T. */
  const battement = (x, y, h = 1) => `L${x + 10} ${y}q9 ${-16 * h} 18 0l8 0l5 ${9 * h}l9 ${-78 * h}l10 ${104 * h}l7 ${-35 * h}l10 0q14 ${-30 * h} 28 0`;
  /* Le moniteur de chevet sur son chariot : le tracé en haut, la trace de l'agent dessous. */
  function moniteur() {
    const trace = (d, c) => L(d, c, 13, 'opacity=".16"') + L(d, c, 4.5) + L(d, '#fff', 1.4, 'opacity=".7"');
    const vis = (x, y) => rond(x, y, 4, U('bol'), ct(1.5)) + L(`M${x - 2.5} ${y}h5`, ENCRE, 1.5);
    const bouton = (x, y, r, a) => ombre(x + 2, y + 4, r, r, .35) + rond(x, y, r, U('flanc'), ct(3)) + rond(x, y, r - 5, U('bol'), ct(2)) + G(x, y, L(`M0 -2V${5 - r}`, ENCRE, 3.5), 1, a);
    let s = ombre(200, 680, 176, 11, .6);
    /* le chariot : mât chromé, pied en étoile, roulettes */
    s += R(182, 420, 36, 240, U('cylv'), ct(3.5)) + R(190, 430, 6, 220, '#fff', 'opacity=".35"')
      + F('M60 664Q130 650 182 636H218Q270 650 340 664V672H60Z', U('met'), ct(3.5))
      + [66, 200, 334].map((x) => R(x - 12, 666, 24, 10, U('flanc'), `rx="3" ${ct(2.5)}`) + rond(x, 679, 11, '#16241f', ct(2.5)) + rond(x, 679, 4, U('bol'))).join('');
    /* le cordon du capteur et sa pince */
    const cordon = 'M356 300C396 330 390 470 372 540S340 640 352 652';
    s += L(cordon, ENCRE, 10) + L(cordon, '#56786d', 5) + G(352, 660, R(-11, -8, 22, 30, U('bol'), `rx="7" ${ct(2.5)}`) + rond(0, 2, 4, ROU), 1, 20);
    /* le boîtier haut : poignée, gyrophare d'alarme, coque */
    s += L('M92 124V104Q92 92 106 92H244Q258 92 258 104V124', ENCRE, 20) + L('M92 124V104Q92 92 106 92H244Q258 92 258 104V124', U('cyl'), 13)
      + rond(320, 104, 30, ROU, 'opacity=".2"') + F('M302 122v-14q0-20 18-20t18 20v14z', ROU, ct(3)) + L('M310 104q2-8 8-9', '#fff', 3) + R(298, 116, 44, 10, U('met'), ct(2.5));
    s += R(22, 128, 360, 302, '#010806', 'rx="30" opacity=".35"') + R(14, 118, 360, 302, U('met'), `rx="30" ${ct(4)}`) + L('M40 125H348', '#fff', 3, 'opacity=".7"')
      + R(30, 134, 328, 218, U('flanc'), `rx="18" ${ct(3)}`) + R(40, 143, 308, 200, U('ecr'), `rx="11" ${ct(2.5)}`);
    s += fois(11, (i) => L(`M${54 + i * 28} 146V340`, '#52f2a0', 1, `opacity="${i % 5 ? '.1' : '.22'}"`)) + fois(7, (i) => L(`M43 ${165 + i * 27}H345`, '#52f2a0', 1, `opacity="${i % 5 ? '.1' : '.22'}"`));
    s += trace('M46 236' + battement(46, 236) + battement(146, 236) + battement(246, 236, .86) + 'H342', VERT);
    s += trace('M46 316' + fois(6, (i) => `q12 ${-30 - (i === 3 ? 18 : 0)} 24 -6t24 6`), AQ);
    s += rond(62, 164, 5, VERT) + R(76, 159, 60, 10, '#52f2a0', 'rx="4" opacity=".45"') + T(316, 174, '14 s', 26, AMB)
      + F('M42 145H190L110 341H42Z', '#fff', 'opacity=".045"') + L('M52 154Q130 146 240 147', '#fff', 3, 'opacity=".25"');
    /* la façade : touches, molettes, voyants */
    s += [0, 1, 2, 3].map((i) => R(40 + i * 40, 368, 32, 20, U('bol'), `rx="6" ${ct(2.5)}`) + L(`M${49 + i * 40} 378h14`, '#27493f', 3)).join('')
      + rond(46, 404, 5, VERT, ct(1.5)) + rond(64, 404, 5, AMB, ct(1.5)) + fois(6, (i) => L(`M${92 + i * 12} 398v12`, '#27493f', 4))
      + bouton(250, 386, 22, -50) + bouton(318, 386, 22, 40) + [[28, 134], [360, 134], [28, 406], [360, 406]].map(([x, y]) => vis(x, y)).join('');
    /* le tiroir d'en bas : la cascade de spans */
    s += R(178, 420, 44, 22, U('flanc'), ct(3)) + R(28, 446, 352, 184, '#010806', 'rx="18" opacity=".35"') + R(20, 436, 352, 184, U('met'), `rx="18" ${ct(4)}`) + L('M40 443H352', '#fff', 3, 'opacity=".7"')
      + R(32, 448, 328, 160, U('ecr'), `rx="9" ${ct(2.5)}`) + cascade(32, 452) + F('M34 450H150L82 606H34Z', '#fff', 'opacity=".045"')
      + rond(356, 300, 9, U('bol'), ct(3));
    return s;
  }
  /* Le caviardage : la fiche entre en clair, ressort masquée. */
  function caviardage() {
    return fiche(72, 598, 0, 1.4) + L('M122 598h24m-10-11l11 11-11 11', VERT, 7) + G(202, 598, ecu(0.72)) + L('M252 598h24m-10-11l11 11-11 11', VERT, 7) + fiche(322, 598, 1, 1.4)
      + R(20, 652, 360, 20, U('cyl'), `rx="6" ${ct(3)}`) + R(56, 672, 22, 24, U('flanc'), ct(3)) + R(322, 672, 22, 24, U('flanc'), ct(3));
  }
  function art() {
    const h = des(61);
    const css = '<style>.d-telemetrie .d-d{overflow:visible}</style>';
    const mur = fois(9, (i) => L(`M${i * 200 + 40} 0V640`, '#7fffc0', 1.5, 'opacity=".06"')) + L('M0 356H1600M0 364H1600', '#7fffc0', 1, 'opacity=".09"');
    const sols = R(0, 120, 1600, 140, '#071b14') + R(0, 118, 1600, 4, '#2f7a60') + fois(19, (i) => L(`M${i * 90} 122L${800 + (i * 90 - 800) * 1.6} 260`, '#1d4a3a', 1.5)) + L('M0 150H1600M0 196H1600', '#1d4a3a', 1.5);
    const g = courbes(8, 192, 384, 180) + barres(8, 386, 384, 150) + caviardage();
    const d = moniteur();
    return ciel(css + DEFS() + etoiles(h, 30, 300, '#dfffee') + lueur('te-l1', 1340, 170, 340, 280, VERT, .2) + lueur('te-l2', 160, 500, 360, 300, AQ, .16) + mur)
      + sol(sols)
      + gauche(DEFS() + lueur('te-g', 200, 420, 190, 270, AQ, .2) + `<g class="te-g">${g}</g>`)
      + droite(DEFS() + lueur('te-d', 200, 350, 190, 300, VERT, .18) + `<g class="te-r">${d}</g>`)
      + haut(DEFS() + lueur('te-h', 195, 150, 190, 150, VERT, .2) + G(0, -20, moniteur(), .46) + courbes(212, 60, 170, 106) + barres(212, 178, 170, 106, 7));
  }
  DECORS['telemetrie'] = { ...DECORS['telemetrie'], art, fond: 'linear-gradient(#03100d,#0a2a22 46%,#123f33 76%,#04130e)' };
})();
