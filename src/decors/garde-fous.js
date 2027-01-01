(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const gr = (id, c, x = 0, y = 1) => `<linearGradient id="gf-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const bo = (id, c) => `<radialGradient id="gf-${id}" cx=".34" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${[0, .35, 1][i]}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const U = (id) => `url(#gf-${id})`;
  const DEFS = () => `<defs>${gr('piste', ['#6e3c22', '#e9b975'])}${gr('acier', ['#5a6290', '#f1f4ff', '#69719c'], 1, 0)}${gr('quille', ['#c9bba6', '#fffaf0', '#a8988a'], 1, 0)}${gr('ecran', ['#1a2e60', '#080e28'])}${gr('caisse', ['#5a2a8a', '#1e0c3c'])}${bo('boule', ['#d8feff', '#2fc9d0', '#0b3a55'])}${bo('rouge', ['#ffd0d6', '#e83e5c', '#4e0a24'])}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const CY = '#4be3df', RO = '#ff4f9a', RG = '#ff3f62', JA = '#ffe45c';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#06020f" opacity="${o}"/>`;
  const neon = (d, c, e = 6) => L(d, c, e * 3.2, 'opacity=".17"') + L(d, c, e) + L(d, '#fff', e * .3, 'opacity=".8"');
  const quille = (x, y, s, a = 0) => G(x, y, F('M-11-92C-11-108 11-108 11-92C11-80 6-74 6-66C6-52 22-40 22-20C22-8 16-2 12 0H-12C-16-2-22-8-22-20C-22-40-6-52-6-66C-6-74-11-80-11-92Z', U('quille'), ct(3)) + L('M-7-70h14M-8-62h16', '#e83e5c', 4), s, a);
  const boule = (x, y, r, f) => ombre(x + r * .15, y + r * .92, r * 1.1, r * .26) + rond(x, y, r, U(f), ct(3)) + [[-.06, -.42], [.3, -.3], [.08, -.1]].map(([a, b]) => rond(x + a * r, y + b * r, r * .1, '#06141f')).join('');

  /* La piste aux bumpers : la boule dévie, le garde-fou gonflé la renvoie vers les quilles. */
  function piste() {
    const Y1 = -130, Y0 = 668;
    const demi = (y) => 74 + (y - Y1) / (Y0 - Y1) * 100;
    const x = (s, y, d = 0) => (200 + s * (demi(y) + d)).toFixed(1);
    let planches = ''; for (let i = -4; i <= 4; i++) planches += L(`M${200 + i * 16} ${Y1}L${200 + i * 38} ${Y0}`, '#5c2e18', 2, 'opacity=".6"');
    /* le bumper : un gros boudin de néon sur ses poteaux */
    const bumper = (s) => {
      const d = `M${x(s, 640, 17)} 606L${x(s, Y1 + 20, 13)} ${Y1 - 12}`;
      return fois(5, (i) => { const y = 612 - i * 180, k = .55 + (y - Y1) / 1800; return R(+x(s, y, 16) - 10 * k, y - 10, 20 * k, 62 * k, U('acier'), `rx="4" ${ct(3)}`); })
        + L(d, CY, 72, 'opacity=".12"') + L(d, ENCRE, 40) + L(d, '#17a9b4', 32) + L(d, CY, 20) + L(`M${x(s, 636, 12)} 590L${x(s, Y1 + 20, 9)} ${Y1 - 8}`, '#e8ffff', 6)
        + fois(5, (i) => { const y = 520 - i * 140, px = +x(s, y, 16); return L(`M${px - 16} ${y}l32 -5`, '#0c5a70', 5); });
    };
    const xr = +x(1, 250, -14);
    return ombre(200, 668, 220, 22, .4)
      /* l'arche des quilles, au fond */
      + R(100, -306, 200, 182, '#10051e', `rx="14" ${ct(5)}`) + neon('M114 -124V-284Q114 -292 124 -292H276Q286 -292 286 -284V-124', RO, 6)
      + [[170, -170], [230, -170], [200, -164], [148, -152], [252, -152], [180, -146], [220, -146], [200, -132]].map(([a, b]) => quille(a, b, .78)).join('')
      + F(`M${x(-1, Y0, 46)} ${Y0}L${x(-1, Y1, 30)} ${Y1}H${x(1, Y1, 30)}L${x(1, Y0, 46)} ${Y0}Z`, '#170929', ct(4.5))
      + F(`M${x(-1, Y0)} ${Y0}L${x(-1, Y1)} ${Y1}H${x(1, Y1)}L${x(1, Y0)} ${Y0}Z`, U('piste'), ct(3.5)) + planches
      + [-3, -2, -1, 0, 1, 2, 3].map((i) => F(`M${200 + i * 30} ${420 + Math.abs(i) * 24}l10 34h-20Z`, '#8a2a4a', 'opacity=".85"')).join('') + F('M182 -10L200 -40L150 660H96Z', '#fff', 'opacity=".07"')
      + R(124, -132, 152, 14, U('acier'), `rx="4" ${ct(3)}`)
      + bumper(-1) + bumper(1)
      /* la trajectoire : l'écart (rouge), le choc, le retour dans l'axe (cyan) */
      + L(`M196 560C214 450 270 320 ${xr} 250`, ENCRE, 17, 'stroke-dasharray="6 24"') + L(`M196 560C214 450 270 320 ${xr} 250`, RG, 10, 'stroke-dasharray="6 24"')
      + L(`M${xr - 26} 206C236 130 206 40 200 -96`, ENCRE, 16, 'stroke-dasharray="6 22"') + L(`M${xr - 26} 206C236 130 206 40 200 -96`, '#8dfffb', 9, 'stroke-dasharray="6 22"') + F('M188 -86L200 -116L214 -88Z', '#8dfffb', ct(2.5))
      + lueur('gf-choc', xr + 24, 244, 90, 90, JA, .9)
      + [-100, -60, -20, 25, 70, 110].map((a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return L(`M${(xr + 26 + c * 38).toFixed(0)} ${(244 + s * 38).toFixed(0)}l${(c * 30).toFixed(0)} ${(s * 30).toFixed(0)}`, ENCRE, 13) + L(`M${(xr + 26 + c * 38).toFixed(0)} ${(244 + s * 38).toFixed(0)}l${(c * 30).toFixed(0)} ${(s * 30).toFixed(0)}`, JA, 7); }).join('')
      + boule(xr - 10, 252, 40, 'rouge') + boule(194, 590, 56, 'boule');
  }
  /* Le tableau de contrôle : le coup droit passe, le rebond passe, l'abus est arrêté. */
  function tableau() {
    return ombre(200, 666, 170, 18) + R(96, 520, 24, 140, U('acier'), ct(3.5)) + R(280, 520, 24, 140, U('acier'), ct(3.5)) + R(70, 650, 76, 16, U('acier'), `rx="6" ${ct(3)}`) + R(254, 650, 76, 16, U('acier'), `rx="6" ${ct(3)}`)
      + F('M372 176L392 194V522L372 540Z', U('caisse'), ct(4)) + R(22, 160, 352, 382, U('acier'), `rx="22" ${ct(5)}`) + R(38, 176, 320, 350, U('ecran'), `rx="12" ${ct(3.5)}`) + neon('M60 192H200', RO, 4) + rond(334, 194, 7, CY) + rond(312, 194, 7, RG)
      + [254, 358, 462].map((y, i) => R(54, y - 32, 232, 64, '#c48a54', `rx="7" ${ct(3)}`) + fois(3, (j) => L(`M58 ${y - 16 + j * 16}H282`, '#8a5630', 1.5, 'opacity=".6"')) + neon(`M54 ${y - 38}H286M54 ${y + 38}H286`, CY, 4) + [-18, 0, 18].map((d) => rond(270, y + d, 7, '#fffaf0', ct(1.5))).join('')).join('')
      + L('M74 254H240', '#0d4a56', 6, 'stroke-dasharray="4 12"') + rond(74, 254, 18, U('boule'), ct(2.5)) + L('M74 360L140 322L214 358H240', '#0d4a56', 6, 'stroke-dasharray="4 12"') + rond(74, 358, 18, U('boule'), ct(2.5))
      + rond(74, 462, 18, U('rouge'), ct(2.5)) + L('M102 462H150', '#8a1030', 6, 'stroke-dasharray="4 12"') + neon('M176 428V496', RG, 10)
      + [254, 358].map((y) => rond(322, y, 23, '#2faa6a', ct(3)) + L(`M311 ${y}l8 9 15-17`, '#fff', 6)).join('') + rond(322, 462, 23, '#e83e5c', ct(3)) + L('M312 452l20 20m0-20l-20 20', '#fff', 6)
      + F('M50 186H160L90 520H42Z', '#fff', 'opacity=".045"');
  }
  /* Le retour des boules : trois contrôles à la suite, la rouge reste au dernier. */
  function retour() {
    const porte = (x, c, ouverte) => R(x - 40, 84, 14, 110, U('acier'), ct(3)) + R(x + 26, 84, 14, 110, U('acier'), ct(3)) + R(x - 48, 62, 96, 28, U('caisse'), `rx="9" ${ct(3.5)}`) + neon(`M${x - 30} 76h60`, c, 5) + (ouverte ? R(x - 26, 90, 52, 18, U('acier'), ct(2.5)) : R(x - 26, 92, 52, 98, RG, 'opacity=".28"') + fois(4, (i) => neon(`M${x - 24} ${112 + i * 24}h48`, RG, 4)));
    return ombre(800, 228, 400, 12) + [470, 640, 800, 960, 1130].map((x) => R(x - 8, 190, 16, 36, U('acier'), ct(2.5))).join('') + R(430, 180, 740, 18, U('acier'), `rx="9" ${ct(3)}`)
      + R(404, 120, 50, 82, U('caisse'), `rx="14" ${ct(3.5)}`) + R(1150, 120, 50, 82, U('caisse'), `rx="14" ${ct(3.5)}`)
      + porte(610, CY, true) + porte(790, CY, true) + porte(970, RG, false) + boule(516, 153, 28, 'boule') + boule(700, 153, 28, 'boule') + boule(878, 153, 28, 'rouge') + boule(1080, 153, 28, 'boule');
  }
  function art() {
    const h = des(631);
    const css = '<style>.d-garde-fous .d-d{overflow:visible}@media(min-width:1500px) and (max-width:1699px){.gf-r{transform:translate(100px,175px) scale(.75)}.gf-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.gf-r{transform:translate(180px,315px) scale(.55)}.gf-g{transform:translate(0px,315px) scale(.55)}}</style>';
    /* La salle : lambris néon, panneaux et rampes de lumière au plafond. */
    const salle = fois(9, (i) => R(i * 200 - 40, 250, 180, 390, '#1e0b3e', `rx="90" opacity=".35"`) + L(`M${i * 200 + 50} 280V640`, '#8a4bd8', 2, 'opacity=".18"'))
      + fois(34, () => rond(h() * 1600, 30 + h() * 300, 1 + h() * 2.5, [RO, CY, JA][Math.floor(h() * 3)], 'opacity=".4"'));
    const parquet = R(0, 140, 1600, 120, '#170a2e') + neon('M0 142H1600', '#8a4bd8', 3) + fois(17, (i) => L(`M${i * 100} 146L${800 + (i * 100 - 800) * 1.5} 260`, '#3a1d66', 2));
    return ciel(css + DEFS() + lueur('gf-l1', 1440, 260, 340, 320, RO, .3) + lueur('gf-l2', 150, 520, 360, 300, CY, .18) + salle)
      + sol(DEFS() + parquet + '<style>@media(max-width:700px){.gf-s{transform:translate(264px,66px) scale(.67)}}</style>' + `<g class="gf-s">${retour()}</g>`)
      + gauche(DEFS() + `<g class="gf-g">${tableau()}</g>`)
      + droite(DEFS() + lueur('gf-d', 200, 220, 260, 460, CY, .14) + `<g class="gf-r">${G(-26, 0, piste())}</g>`)
      + haut(DEFS() + lueur('gf-h', 195, 150, 190, 150, RO, .22) + G(210, 101, piste(), .27) + G(-4, -31, tableau(), .47));
  }
  DECORS['garde-fous'] = { ...DECORS['garde-fous'], art, fond: 'linear-gradient(#0d0724,#24104a 44%,#451652 74%,#0d0518)' };
})();
