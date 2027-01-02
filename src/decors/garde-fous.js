(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const gr = (id, c, x = 0, y = 1) => `<linearGradient id="gf-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const bo = (id, c) => `<radialGradient id="gf-${id}" cx=".34" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${[0, .35, 1][i]}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const U = (id) => `url(#gf-${id})`;
  const DEFS = () => `<defs>${gr('piste', ['#6e3c22', '#e9b975'])}${gr('acier', ['#5a6290', '#f1f4ff', '#69719c'], 1, 0)}${gr('quille', ['#c9bba6', '#fffaf0', '#a8988a'], 1, 0)}${gr('ecran', ['#1a2e60', '#080e28'])}${gr('caisse', ['#5a2a8a', '#1e0c3c'])}${bo('boule', ['#d8feff', '#2fc9d0', '#0b3a55'])}${bo('rouge', ['#ffd0d6', '#e83e5c', '#4e0a24'])}${bo('rose', ['#ffe8f4', '#ff8fd0', '#8a2460'])}${bo('violet', ['#eee0ff', '#9a70f0', '#2c1668'])}${gr('rg', ['#b8fbff', '#2fc9d0', '#0c5c76'], 1, 0)}${gr('rd', ['#b8fbff', '#2fc9d0', '#0c5c76'], 1, 0)}<linearGradient id="gf-vernis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0a24" stop-opacity=".62"/><stop offset=".35" stop-color="#5a2030" stop-opacity=".18"/><stop offset="1" stop-color="#ffd8a0" stop-opacity=".08"/></linearGradient><linearGradient id="gf-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".05"/><stop offset="1" stop-color="#ffd890" stop-opacity=".55"/></linearGradient></defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const CY = '#4be3df', RO = '#ff4f9a', RG = '#ff3f62', JA = '#ffe45c';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#06020f" opacity="${o}"/>`;
  const neon = (d, c, e = 6) => L(d, c, e * 3.2, 'opacity=".17"') + L(d, c, e) + L(d, '#fff', e * .3, 'opacity=".8"');
  const quille = (x, y, s, a = 0) => G(x, y, F('M-11-92C-11-108 11-108 11-92C11-80 6-74 6-66C6-52 22-40 22-20C22-8 16-2 12 0H-12C-16-2-22-8-22-20C-22-40-6-52-6-66C-6-74-11-80-11-92Z', U('quille'), ct(3)) + L('M-7-70h14M-8-62h16', '#e83e5c', 4), s, a);
  const boule = (x, y, r, f) => ombre(x + r * .15, y + r * .92, r * 1.1, r * .26) + rond(x, y, r, U(f), ct(3)) + [[-.06, -.42], [.3, -.3], [.08, -.1]].map(([a, b]) => rond(x + a * r, y + b * r, r * .1, '#06141f')).join('');

  /* La piste : parquet verni en perspective, rails de protection relevés, quilles éclairées au fond. Repère 400 x 700. */
  function piste() {
    const Y1 = 178, Y0 = 690, t = (y) => (y - Y1) / (Y0 - Y1);
    const cx = (y) => 200 - 52 * t(y), dl = (y) => 70 + 36 * t(y);
    /* point de la piste : u de -1 (bord gauche) à 1 (bord droit), d décalage en plus */
    const X = (u, y, d = 0) => +(cx(y) + u * (dl(y) + d)).toFixed(1);
    const quad = (u1, u2, y1, y2, c, e = '', d1 = 0, d2 = d1) => F(`M${X(u1, y1, d1)} ${y1}L${X(u2, y1, d2)} ${y1}L${X(u2, y2, d2)} ${y2}L${X(u1, y2, d1)} ${y2}Z`, c, e);
    const bois = ['#d99c5c', '#e8b474', '#cc8c50', '#e0a868', '#f0c084', '#d49456'];
    const planches = fois(14, (i) => { const a = -1 + i / 7, b = a + 1 / 7; return quad(a, b, Y1, Y0, bois[(i * 5) % 6]) + L(`M${X(a, Y1)} ${Y1}L${X(a, Y0)} ${Y0}`, '#7a4222', 1.4, 'opacity=".7"') + L(`M${X(a + .07, 300 + (i * 83) % 330)} ${300 + (i * 83) % 330}l${-2} ${34}`, '#8a4e28', 1.5, 'opacity=".5"'); });
    const reperes = [-.6, -.4, -.2, 0, .2, .4, .6].map((u) => { const y = 418 + Math.abs(u) * 90; return F(`M${X(u, y - 26)} ${y - 26}L${X(u + .055, y)} ${y}H${X(u - .055, y)}Z`, '#6a2444', 'opacity=".9"'); }).join('');
    /* rail : tube conique chromé gainé de turquoise, porté par des étriers */
    const rail = (s) => {
      const r = (y) => 5 + 9 * t(y), P = (y, d) => `${(X(s, y, 20) + d).toFixed(1)} ${(y - 36 - 46 * t(y)).toFixed(1)}`;
      const tube = `M${P(Y1, -r(Y1))}L${P(664, -r(664))}Q${P(664 + 20, 0)} ${P(664, r(664))}L${P(Y1, r(Y1))}Z`;
      const etriers = [204, 282, 400, 524, 656].map((y) => { const k = .35 + .65 * t(y), x = X(s, y, 20), h = y - 36 - 46 * t(y); return L(`M${x} ${h}L${x} ${y}`, ENCRE, 13 * k + 3) + L(`M${x} ${h}L${x} ${y}`, '#b8c0e4', 10 * k) + L(`M${x - 2 * k} ${h}V${y}`, '#fff', 2.5 * k, 'opacity=".8"') + `<ellipse cx="${x}" cy="${y}" rx="${12 * k}" ry="${5 * k}" fill="#6a72a4" ${ct(2)}/>`; }).join('');
      return etriers + L(`M${P(Y1, 0)}L${P(664, 0)}`, CY, 44, 'opacity=".12"') + F(tube, U(s < 0 ? 'rg' : 'rd'), ct(3))
        + L(`M${P(Y1 + 6, -r(Y1) * .3)}L${P(652, -r(652) * .35)}`, '#f0ffff', 4, 'opacity=".9"') + L(`M${P(Y1 + 6, r(Y1) * .55)}L${P(652, r(652) * .55)}`, '#0a4a62', 3, 'opacity=".6"');
    };
    const q = (x, y, s) => ombre(x, y, 13 * s * 1.6, 4, .45) + quille(x, y, s);
    const quilles = [...[-46, -15, 15, 46].map((d) => q(200 + d, 150, .6)), ...[-31, 0, 31].map((d) => q(200 + d, 161, .66)), ...[-17, 17].map((d) => q(200 + d, 174, .72)), q(200, 188, .78)].join('');
    const fond = R(104, 40, 192, 140, '#120624', `rx="10" ${ct(4)}`) + F('M150 52H250L284 178H116Z', U('cone')) + quilles
      + F('M98 22H302Q310 22 310 30V74Q200 58 90 74V30Q90 22 98 22Z', U('caisse'), ct(4)) + neon('M96 70Q200 55 304 70', RO, 5) + [128, 164, 200, 236, 272].map((x, i) => rond(x, 42 - (2 - Math.abs(i - 2)) * 3, 4.5, i % 2 ? CY : JA)).join('')
      + R(90, 70, 16, 112, U('acier'), `rx="4" ${ct(3)}`) + R(294, 70, 16, 112, U('acier'), `rx="4" ${ct(3)}`);
    /* la trajectoire : la boule part de travers, le rail la renvoie dans l'axe */
    const B = [128, 604], I = [X(1, 392, -4), 392];
    const trace = `M${B[0] + 20} ${B[1] - 50}Q${I[0] - 40} 470 ${I[0]} ${I[1]}Q${I[0] - 46} 300 200 206`;
    const boule1 = (x, y, r) => `<ellipse cx="${x}" cy="${y + r * .94}" rx="${r * 1.02}" ry="${r * .24}" fill="#3a1408" opacity=".6"/>` + rond(x, y, r, U('boule'), ct(3))
      + L(`M${x - r * .62} ${y + r * .42}C${x - r * .2} ${y - r * .1} ${x + r * .1} ${y + r * .55} ${x + r * .7} ${y + r * .2}`, '#b8fbff', r * .11, 'opacity=".3"')
      + [[.02, -.5, .12], [.34, -.38, .12], [.14, -.16, .13]].map(([a, b, c]) => rond(x + a * r, y + b * r, r * c, '#04202c') + L(`M${x + (a - c * .7) * r} ${y + (b + c * .55) * r}q${c * r * .7} ${c * r * .6} ${c * r * 1.4} 0`, '#8ff4ff', 1.5, 'opacity=".7"')).join('')
      + `<ellipse cx="${x - r * .4}" cy="${y - r * .46}" rx="${r * .24}" ry="${r * .14}" transform="rotate(-36 ${x - r * .4} ${y - r * .46})" fill="#fff" opacity=".9"/>` + rond(x - r * .62, y - r * .14, r * .05, '#fff') + L(`M${x + r * .82} ${y + r * .18}A${r * .84} ${r * .84} 0 0 1 ${x + r * .15} ${y + r * .82}`, '#ffd8a0', 3.5, 'opacity=".65"');
    return fond
      + quad(-1, 1, Y1, Y0, '#1a0a30', ct(3.5), 30) + quad(-1, 1, Y1, Y0, '#321850', '', 18)
      + planches + quad(-1, 1, Y1, Y0, U('vernis')) + L(`M${X(-1, Y1)} ${Y1}L${X(-1, Y0)} ${Y0}M${X(1, Y1)} ${Y1}L${X(1, Y0)} ${Y0}`, ENCRE, 3)
      + fois(4, (i) => L(`M${166 + i * 23} 192l${-9 - (1.5 - i) * -3} ${52 + (i % 2) * 24}`, '#fff6dc', 7, 'opacity=".28"')) + R(X(-1, Y1), Y1 - 3, 140, 7, '#f4d8a8', ct(2))
      + reperes + F(`M${X(-.5, 300)} 300L${X(-.25, 300)} 300L${X(-.45, 690)} 690L${X(-.8, 690)} 690Z`, '#fff', 'opacity=".1"')
      + L(trace, CY, 18, 'opacity=".22"') + L(trace, '#e8ffff', 5, 'stroke-dasharray="2 15"')
      + lueur('gf-choc', I[0] + 12, 350, 46, 46, JA, .95)
      + `<ellipse cx="${B[0] + 4}" cy="662" rx="46" ry="20" fill="#1c7c90" opacity=".3"/>`
      + rail(-1) + rail(1) + [[-24, -22], [-32, 2], [-22, 24]].map(([a, b]) => L(`M${I[0] + 12 + a * .6} ${350 + b * .6}l${a * .45} ${b * .45}`, JA, 5)).join('')
      + boule1(B[0], B[1], 60);
  }
  /* Le rack de boules, au premier plan à droite. */
  function rack() {
    const b = (x, y, f) => rond(x, y, 23, U(f), ct(2.5)) + [[0, -10], [8, -6], [3, 0]].map(([a, c]) => rond(x + a, y + c, 2.6, '#14061f')).join('') + `<ellipse cx="${x - 9}" cy="${y - 11}" rx="6" ry="3.5" transform="rotate(-36 ${x - 9} ${y - 11})" fill="#fff" opacity=".85"/>`;
    const barre = (y) => R(288, y, 104, 11, U('acier'), `rx="5" ${ct(3)}`);
    return ombre(340, 686, 54, 8) + [292, 378].map((x) => R(x, 560, 10, 126, U('acier'), `rx="4" ${ct(3)}`)).join('')
      + b(316, 582, 'rose') + b(364, 582, 'boule') + barre(601) + b(316, 641, 'rouge') + b(364, 641, 'violet') + barre(660);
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
  function art() {
    const h = des(631);
    const css = '<style></style>';
    /* La salle : lambris néon, panneaux et rampes de lumière au plafond. */
    const salle = fois(9, (i) => R(i * 200 - 40, 250, 180, 390, '#1e0b3e', `rx="90" opacity=".35"`) + L(`M${i * 200 + 50} 280V640`, '#8a4bd8', 2, 'opacity=".18"'))
      + fois(34, () => rond(h() * 1600, 30 + h() * 300, 1 + h() * 2.5, [RO, CY, JA][Math.floor(h() * 3)], 'opacity=".4"'));
    const parquet = R(0, 140, 1600, 120, '#170a2e') + neon('M0 142H1600', '#8a4bd8', 3) + fois(17, (i) => L(`M${i * 100} 146L${800 + (i * 100 - 800) * 1.5} 260`, '#3a1d66', 2));
    return ciel(css + DEFS() + lueur('gf-l1', 1440, 260, 340, 320, RO, .3) + lueur('gf-l2', 150, 520, 360, 300, CY, .18) + salle)
      + sol(DEFS() + parquet)
      + gauche(DEFS() + `<g class="gf-g">${tableau()}</g>`)
      + droite(DEFS() + lueur('gf-d', 200, 220, 200, 220, CY, .14) + `<g class="gf-r">${piste()}${rack()}</g>`)
      + haut(DEFS() + lueur('gf-h', 290, 150, 100, 150, RO, .22) + G(208, 2, piste() + rack(), .43) + G(-4, -31, tableau(), .47));
  }
  DECORS['garde-fous'] = { ...DECORS['garde-fous'], art, fond: 'linear-gradient(#0d0724,#24104a 44%,#451652 74%,#0d0518)' };
})();
