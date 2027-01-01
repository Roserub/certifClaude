(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="mo-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mo-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#dfe6ff', '#7f8cc0', '#36406e'], 1, 1)}${lg('beton', ['#3f4a80', '#aab6e8', '#5d69a0', '#222a52'], 1, 0)}${lg('flanc', ['#454f86', '#161c3e'], 1, 0)}${lg('ecr', ['#122a4a', '#050c1e'])}${lg('verre', ['#c8f2ff', '#3f93c4', '#16335e'], .4, 1)}${lg('aire', ['#ff4d6d', '#ff4d6d00'])}${lg('papier', ['#fffbe8', '#cfc8ac'])}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const VERT = '#5dffad', ROU = '#ff4d6d', AMB = '#ffc94d', BLEU = '#6fb0ff';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02040f" opacity="${o}"/>`;

  /* La tour de contrôle : fût en béton, vigie vitrée, radar sur le toit. */
  function tour() {
    const vitre = (a, b, c, d) => F(`M${a} 62L${b} 62L${d} 168L${c} 168Z`, U('verre'), ct(3.5));
    return ombre(210, 668, 180, 20)
      + F('M92 662V600L128 576H290L326 600V662Z', U('beton'), ct(4)) + F('M92 600L128 576H290L326 600Z', '#8995cc', ct(3)) + R(182, 606, 56, 56, U('ecr'), `rx="4" ${ct(3)}`) + R(188, 612, 44, 50, '#ffd98a', 'opacity=".75"') + L('M210 612V662', ENCRE, 2.5)
      + fois(2, (i) => R(112 + i * 150, 616, 40, 24, '#ffd98a', `rx="3" ${ct(3)}`))
      + F('M152 578L172 196H246L266 578Z', U('beton'), ct(4)) + F('M168 270H250M164 350H254M160 430H258M156 510H262', 'none', 'stroke="#222a52" stroke-width="3" opacity=".6"') + fois(4, (i) => R(201, 226 + i * 84, 16, 38, '#ffd98a', `rx="8" ${ct(2.5)}`) + L(`M204 ${232 + i * 84}v14`, '#fff', 2))
      + F('M128 196L96 168H324L290 196Z', U('flanc'), ct(4))
      + vitre(58, 362, 100, 320) + vitre(130, 178, 156, 192) + L('M130 62L156 168M178 62L192 168M244 62L228 168M294 62L264 168', ENCRE, 5) + F('M70 68H120L128 160H104Z', '#fff', 'opacity=".22"') + F('M90 140H336L322 166H100Z', '#08112a', 'opacity=".55"') + fois(5, (i) => R(112 + i * 42, 146, 24, 12, [VERT, BLEU, VERT, AMB, BLEU][i], 'rx="2"'))
      + R(82, 166, 256, 16, U('met'), `rx="4" ${ct(3.5)}`) + L('M74 196H346', U('met'), 5) + fois(12, (i) => L(`M${80 + i * 24} 182v14`, '#9aa6d8', 3))
      + F('M40 62L66 30H354L380 62Z', U('beton'), ct(4)) + R(40, 58, 340, 12, U('met'), `rx="4" ${ct(3)}`)
      /* le radar */
      + R(186, -16, 48, 46, U('beton'), ct(3.5)) + R(170, -26, 80, 16, U('met'), `rx="5" ${ct(3)}`) + R(200, -76, 20, 52, U('beton'), ct(3))
      + G(210, -84, F('M-128-34Q-110 42 0 42Q110 42 128-34Q0 4-128-34Z', U('met'), ct(4.5)) + F('M-128-34Q0-70 128-34Q0 4-128-34Z', '#27315e', ct(4)) + fois(7, (i) => L(`M${-96 + i * 32} ${-34 - 24 * Math.sin((i + 1) / 8 * Math.PI)}Q${-80 + i * 27} 0 ${-56 + i * 19} 34`, '#36406e', 2)) + L('M0-18L0-96M-70-30L0-96M70-30L0-96', '#c9d4ff', 4) + rond(0, -96, 10, ROU, ct(2.5)) + rond(0, -96, 24, ROU, 'opacity=".28"'))
      + L('M340 30V-40', U('met'), 5) + rond(340, -44, 6, ROU, ct(2));
  }
  /* Le grand panneau du SLO : la qualité glisse sous l'objectif avant la panne visible. */
  function slo() {
    const pts = 'M22 62L72 66L120 60L168 74L214 92L252 126';
    return R(8, 10, 400, 262, '#02040f', 'rx="18" opacity=".45"') + R(0, 0, 400, 262, U('met'), `rx="18" ${ct(5)}`) + R(14, 14, 372, 234, U('ecr'), `rx="9" ${ct(3.5)}`)
      + fois(7, (i) => L(`M${40 + i * 52} 24V238`, BLEU, 1, 'opacity=".16"')) + fois(5, (i) => L(`M24 ${56 + i * 40}H376`, BLEU, 1, 'opacity=".16"'))
      + R(28, 26, 112, 12, '#5b6aa8', 'rx="4"') + rond(362, 33, 9, ROU, ct(2)) + rond(362, 33, 18, ROU, 'opacity=".25"')
      + F(`${pts}L300 176L366 214V238H22Z`, U('aire'), 'opacity=".4"') + L(pts, VERT, 7) + L('M252 126L300 176L366 214', ROU, 7)
      + L('M22 140H378', AMB, 4, 'stroke-dasharray="14 10"') + R(28, 148, 68, 30, '#3a2a0c', `rx="6" stroke="${AMB}" stroke-width="2"`) + T(62, 170, 'SLO', 22, AMB)
      + rond(266, 141, 22, ROU, 'opacity=".28"') + rond(266, 141, 10, '#fff', `stroke="${ROU}" stroke-width="4"`)
      + F('M30 18H170L90 244H18Z', '#fff', 'opacity=".035"');
  }
  /* Le mur des traces : des centaines d'appels, et le même échec qui revient au même endroit. */
  function traces() {
    const h = des(404);
    let lignes = '';
    for (let i = 0; i < 13; i++) {
      const y = 196 + i * 27, bad = [1, 3, 4, 6, 8, 9, 11].includes(i), a = 46 + h() * 20;
      lignes += rond(40, y, 4, bad ? ROU : VERT) + R(a, y - 7, 52 + h() * 40, 14, BLEU, 'rx="4"') + R(166 + h() * 16, y - 7, 30 + h() * 26, 14, '#45d6e0', 'rx="4" opacity=".85"') + R(226, y - 7, 40, 14, bad ? ROU : '#7c8cd0', 'rx="4"') + R(274 + h() * 14, y - 7, 18 + h() * 40, 14, '#9d8cf0', `rx="4" opacity="${bad ? .35 : .9}"`);
    }
    return ombre(200, 668, 196, 20)
      + F('M356 168L376 186V556L356 576Z', U('flanc'), ct(4)) + F('M160 576H240L256 636H144Z', U('beton'), ct(4))
      + R(14, 150, 344, 426, U('met'), `rx="18" ${ct(5)}`) + R(26, 162, 320, 396, U('ecr'), `rx="8" ${ct(3.5)}`)
      + R(38, 170, 120, 8, '#5b6aa8', 'rx="4"') + lignes
      + R(216, 180, 60, 362, ROU, `opacity=".1"`) + R(216, 180, 60, 362, 'none', `rx="12" stroke="${ROU}" stroke-width="4" stroke-dasharray="11 8"`)
      + F('M36 166H170L80 554H30Z', '#fff', 'opacity=".035"')
      + R(22, 630, 340, 34, U('met'), `rx="8" ${ct(4)}`) + R(44, 640, 210, 14, '#1b2148', 'rx="4"') + fois(8, (i) => R(50 + i * 25, 644, 16, 6, '#5b6aa8', 'rx="2"')) + rond(332, 647, 7, VERT, ct(2));
  }
  function art() {
    const h = des(202);
    const css = '<style>.d-monitoring .d-d{overflow:visible}@media(min-width:1500px) and (max-width:1699px){.mo-r{transform:translate(100px,175px) scale(.75)}.mo-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.mo-r{transform:translate(180px,315px) scale(.55)}.mo-g{transform:translate(0px,315px) scale(.55)}}@media(max-width:700px){.mo-pc{display:none}}@media(max-width:1499px){.mo-o{display:none}.mo-s{transform:translate(135px,0)}}</style>';
    let ville = '', loin = '';
    for (let x = -20; x < 1600; x += 44 + h() * 30) loin += R(x, 420 - h() * 70, 40 + h() * 26, 240, '#1a2454', 'opacity=".55"');
    for (let x = -20; x < 1600;) { const l = 46 + h() * 60, t = 20 + h() * 72; ville += R(x, 125 - t, l, t, '#161e46') + R(x, 125 - t, l, 3, '#3a4788'); for (let i = 8; i < l - 10; i += 15) for (let j = 10; j < t - 8; j += 17) if (h() > .74) ville += R(x + i, 125 - t + j, 6, 8, '#ffd98a', 'opacity=".6"'); x += l + 4; }
    /* Les ondes du radar, centrées sur l'antenne de la tour (1715, 392 à l'écran PC). */
    const ondes = `<g class="mo-o">${fois(5, (i) => rond(1442, 307, 64 + i * 58, 'none', `stroke="#5fd8ff" stroke-width="${i % 2 ? 1.5 : 2.5}" opacity="${(.3 - i * .045).toFixed(2)}"`))}<path d="M1442 307L1275 167A218 218 0 0 1 1373 100Z" fill="#5fd8ff" opacity=".09"/></g>`;
    const enreg = R(476, 62, 648, 150, U('papier'), ct(3.5)) + fois(11, (i) => L(`M${500 + i * 58} 64V210`, '#9aa0b8', 1.5)) + L('M490 100H1110M490 174H1110', '#c3bfa8', 1.5)
      + L('M482 98L560 98L610 92L670 100L740 94L810 98L890 90L960 96L1040 92L1118 96', '#1b9a5e', 5) + L('M482 132H640L710 138L772 148L834 168L900 190L960 200L1118 204', '#e0264c', 5) + L('M482 158H1118', '#e08a0c', 3, 'stroke-dasharray="12 8"') + rond(806, 158, 17, 'none', `stroke="${ENCRE}" stroke-width="5"`)
      + [448, 1124].map((x) => R(x, 52, 30, 170, U('beton'), `rx="12" ${ct(4)}`) + R(x - 5, 46, 40, 14, U('met'), `rx="5" ${ct(3)}`) + R(x - 5, 214, 40, 14, U('met'), `rx="5" ${ct(3)}`)).join('');
    const cable = (d) => L(d, ENCRE, 15) + L(d, '#4456a8', 8);
    return ciel(css + DEFS() + etoiles(h, 80, 330) + lueur('mo-l1', 1429, 330, 360, 300, '#3f8fd8', .3) + lueur('mo-l2', 150, 540, 380, 300, '#3a66d8', .22) + loin + ondes
        + `<g class="mo-pc mo-s">${L('M990 -5V36M1180 -5V36', ENCRE, 12) + L('M990 -5V36M1180 -5V36', U('met'), 6) + G(918, 28, slo(), .84)}</g>`)
      + sol(DEFS() + ville + R(0, 124, 1600, 136, '#121838') + R(0, 122, 1600, 5, '#5d6db0') + fois(19, (i) => L(`M${i * 90} 127L${800 + (i * 90 - 800) * 1.6} 260`, '#2a3468', 1.5)) + L('M0 156H1600M0 204H1600', '#2a3468', 1.5)
        + '<style>.mo-t{display:none}@media(max-width:700px){.mo-t{display:inline}}</style>' + `<g class="mo-pc">${ombre(800, 226, 380, 10)}${cable('M300 196C360 226 420 200 452 180')}${cable('M1150 180C1190 214 1300 214 1420 194')}${enreg}</g><g class="mo-t">${ombre(800, 232, 260, 10)}${G(320, 62, enreg, .6)}</g>`)
      + gauche(DEFS() + lueur('mo-g', 190, 380, 230, 300, BLEU, .2) + `<g class="mo-g">${traces()}</g>`)
      + droite(DEFS() + `<g class="mo-r">${ombre(210, 668, 190, 18, .3)}${tour()}</g>`)
      + haut(DEFS() + lueur('mo-h', 195, 140, 190, 150, '#3f8fd8', .25) + G(14, 52, slo(), .66) + G(285, 130, tour(), .24) + R(28, 226, 236, 20, '#02040f', 'opacity=".0"') + L('M60 226V262M230 226V262', U('met'), 7) + R(30, 258, 240, 10, U('beton'), `rx="3" ${ct(2.5)}`));
  }
  DECORS['monitoring'] = { ...DECORS['monitoring'], art, fond: 'linear-gradient(#060a1e,#101a42 48%,#25306a 76%,#0a0d22)' };
})();
