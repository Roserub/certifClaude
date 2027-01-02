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
  /* Le signe du bâtiment : le moniteur à cadre crème, ses deux antennes, le tracé rose et le boîtier orange sur son mât. */
  function moniteur() {
    const neon = (d, c, e) => L(d, c, e + 9, 'opacity=".22"') + L(d, c, e);
    return neon('M92 206V168M280 206V168', '#c878c8', 8) + [92, 280].map((x) => rond(x, 164, 24, '#fff04a', 'opacity=".25"') + rond(x, 164, 14, '#fff04a', ct(3))).join('') + neon('M160 184q26-20 52 0', '#ff8fe0', 8)
      + R(44, 216, 322, 236, '#3a1c34', `rx="28" ${ct(3)}`) + R(26, 204, 322, 236, '#1c1016', `rx="28" ${ct(4)}`) + neon('M54 208H320q24 0 24 24V412q0 24-24 24H54q-24 0-24-24V232q0-24 24-24z', '#fff0a8', 8)
      + R(44, 222, 286, 200, '#07040a', `rx="12" ${ct(3)}`) + L('M52 262H322M52 380H322', '#6a5aa8', 4, 'stroke-dasharray="22 20"')
      + neon('M52 324H82L90 322 100 244 110 340 118 288 130 398 142 300 150 324H196L208 306 220 324H246L256 270 268 352 276 324H318', '#ff7a9c', 8) + rond(308, 240, 10, '#fff04a')
      + neon('M346 352H382M382 318V452', '#fff0a8', 9) + R(356, 230, 42, 92, '#5a2414', `rx="8" ${ct(3)}`) + R(359, 233, 36, 86, 'none', 'rx="6" stroke="#ffa23c" stroke-width="5"') + R(366, 248, 22, 56, '#fff4c0', `rx="3" ${ct(2.5)}`)
      + F('M152 440h70l14 22h-98z', U('met'), ct(3));
  }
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
    return ecran(x, y, 368, 196) + [[0, 300, VERT], [24, 90, AQ], [110, 170, VIO], [128, 60, AQ], [180, 90, AMB], [250, 52, ROU], [290, 40, AQ]].map(([dx, w, c], i) => R(x + 26 + dx, y + 20 + i * 23, w, 16, c, 'rx="5"')).join('')
      + R(x + 270, y + 129, 64, 28, 'none', `rx="8" stroke="${ROU}" stroke-width="3"`);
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
    const d = moniteur() + cascade(16, 476) + R(190, 672, 20, 24, U('cylv'), ct(3));
    return ciel(css + DEFS() + etoiles(h, 30, 300, '#dfffee') + lueur('te-l1', 1340, 170, 340, 280, VERT, .2) + lueur('te-l2', 160, 500, 360, 300, AQ, .16) + mur)
      + sol(sols)
      + gauche(DEFS() + lueur('te-g', 190, 420, 230, 300, AQ, .2) + `<g class="te-g">${g}</g>`)
      + droite(DEFS() + lueur('te-d', 200, 320, 260, 300, VERT, .18) + `<g class="te-r">${d}</g>`)
      + haut(DEFS() + lueur('te-h', 195, 150, 190, 150, VERT, .2) + G(-8, -40, moniteur(), .62) + courbes(236, 70, 146, 100) + barres(236, 180, 146, 100, 7));
  }
  DECORS['telemetrie'] = { ...DECORS['telemetrie'], art, fond: 'linear-gradient(#03100d,#0a2a22 46%,#123f33 76%,#04130e)' };
})();
