(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="di-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#di-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#d6d0f8', '#786fae', '#3a3266'], 1, 1)}${lg('flanc', ['#463d74', '#17122e'], 1, 0)}${lg('fond', ['#080614', '#1a1434'], 1, 0)}${lg('srv', ['#5a5290', '#2c2552'])}${lg('ecr', ['#15283f', '#070e1c'])}${lg('baie', ['#a88cff', '#d6a0f4'], 1, 1)}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const OK = '#4fe39a', KO = '#ff4f6d', AMB = '#ffb547', CY = '#55e0e0';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#03020a" opacity="${o}"/>`;
  const corde = (d, c, e = 9) => L(d, ENCRE, e + 6) + L(d, c, e) + L(d, '#fff', 2, 'opacity=".3"');
  /* Le chat du bâtiment : perché sur la baie, il mordille le câble rose. Dessiné dans le repère du logo. */
  function chat() {
    const gros = (d, c, e) => L(d, ENCRE, e + 12) + L(d, c, e);
    return gros('M520 432C605 425 640 385 632 310C622 255 612 215 668 187', '#ffdc5e', 27)
      + F('M288 482C276 420 278 372 300 350C340 330 420 326 480 332C520 350 535 395 525 445L516 482Z', '#ffc653', ct(6))
      + F('M330 482V440q0-18 22-18t22 18v42ZM430 482V440q0-18 22-18t22 18v42Z', '#ffdc5e', ct(5))
      + `<ellipse cx="316" cy="288" rx="95" ry="84" fill="#ff7a3c" stroke="#ffc653" stroke-width="12"/><ellipse cx="316" cy="288" rx="102" ry="91" fill="none" stroke="${ENCRE}" stroke-width="4"/>`
      + F('M232 162L296 218L228 272Z', '#ffd05a', ct(5)) + F('M396 162L334 218L400 272Z', '#ffd05a', ct(5))
      + L('M262 222l14 22M370 222l-14 22', '#e0551f', 7)
      + [284, 346].map((x) => rond(x, 276, 26, '#4a1a38') + rond(x, 276, 18, '#ffff66') + R(x - 4, 258, 8, 36, '#1a0a18', 'rx="4"') + rond(x - 8, 268, 4, '#fff')).join('')
      + F('M307 309H325L316 319Z', '#ff9dc0') + L('M240 310l-52-8M242 324l-48 10M390 310l52-8M388 324l48 10', '#ffe6b0', 3);
  }
  /* La baie de serveurs du logo, ses deux colonnes, les câbles qui se rejoignent sur l'étincelle. */
  function baie() {
    const cable = (d, c) => L(d, ENCRE, 24) + L(d, c, 12);
    const unite = (x, i, cote) => { const y = 530 + i * 63, g = cote ? ['#4a1a3c', '#ffe45c', '#4a1a3c', '#4a1a3c', '#ffe45c'][i % 5] : '#4a1a3c', d = (i + cote * 2) % 5 === 2 ? '#ff9dc0' : '#8ffcff';
      return R(x, y, 126, 44, '#4f9ab8', 'rx="6"') + rond(x + 21, y + 22, 17, g) + rond(x + 98, y + 22, 17, '#4a1a5c') + rond(x + 98, y + 22, 9, d); };
    const pink = '#ffa0c4', jaune = '#ffff70';
    return G(-70, -130, F('M708 490L762 520V1290L708 1310Z', '#7c3566', ct(5))
      + R(120, 482, 590, 828, U('baie'), `rx="12" stroke="#f4e4ff" stroke-width="10"`) + R(113, 475, 604, 842, 'none', `rx="17" ${ct(4)}`)
      + [154, 518].map((x, c) => R(x, 518, 154, 660, '#0d0a18', 'rx="8"') + fois(10, (i) => unite(x + 14, i, c))).join('')
      + cable('M308 560C340 640 370 665 416 680', jaune) + cable('M518 580C490 640 460 665 416 680', jaune) + cable('M308 679C360 725 390 730 416 680', pink) + cable('M518 721C470 740 440 715 416 680', pink)
      + cable('M308 930C360 870 400 760 416 680', pink) + cable('M518 960C460 900 430 780 416 680', jaune)
      + [180, 244, 540, 604].map((x) => R(x, 1200, 44, 80, '#fff0b0', `rx="5" stroke="${ENCRE}" stroke-width="8"`)).join('') + R(358, 1196, 112, 114, '#ffeaa0', `rx="6" stroke="${ENCRE}" stroke-width="8"`) + L('M414 1198V1310', ENCRE, 8)
      + `<g transform="translate(414 482) scale(1.18) translate(-414 -482)">${chat()}</g>`
      /* le câble sorti de la baie, serré dans la gueule du chat */
      + cable('M224 590C190 440 190 318 296 310', pink) + cable('M296 310C392 320 424 470 416 680', pink) + rond(296, 310, 14, '#4a1a38') + L('M282 298l6 15 6-13M300 300l6 13 6-15', '#fff', 5)
      + lueur('di-et', 416, 680, 90, 90, '#ffe9a0', .9) + F('M416 650l9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3Z', '#fff6d0', ct(4)), .62);
  }
  /* La trace : on remonte jusqu'à la première étape fautive. */
  function trace() {
    const etape = (i, etat) => {
      const y = 232 + i * 72, c = [OK, KO, AMB][etat];
      return (etat === 1 ? R(48, y - 30, 270, 60, '#4a1330', `rx="12" stroke="${KO}" stroke-width="4"`) : '') + rond(82, y, 19, c, ct(3)) + L(etat === 0 ? `M73 ${y}l7 7 12-13` : etat === 1 ? `M75 ${y - 7}l14 14m0-14l-14 14` : `M82 ${y - 9}v10m0 8v.5`, '#120c24', 5)
        + T(120, y + 9, String(i + 1), 27, '#eee9ff') + R(142, y - 13, 96 + (i * 37) % 60, 10, c, 'rx="5"') + R(142, y + 5, 70 + (i * 53) % 70, 8, '#55709c', 'rx="4"');
    };
    return ombre(190, 666, 180, 18)
      + R(86, 560, 22, 100, U('flanc'), ct(3.5)) + R(270, 560, 22, 100, U('flanc'), ct(3.5)) + R(60, 650, 74, 16, U('met'), `rx="6" ${ct(3)}`) + R(244, 650, 74, 16, U('met'), `rx="6" ${ct(3)}`)
      + F('M336 156L356 174V570L336 588Z', U('flanc'), ct(4)) + R(28, 140, 310, 452, U('met'), `rx="18" ${ct(5)}`) + R(42, 154, 282, 424, U('ecr'), `rx="8" ${ct(3.5)}`)
      + R(62, 170, 96, 12, CY, 'rx="5"') + L('M60 196H306', '#2a4668', 2)
      + L('M82 232V376', OK, 5) + L('M82 376V520', AMB, 5, 'stroke-dasharray="8 9"') + [0, 0, 1, 2, 2].map((e, i) => etape(i, e)).join('')
      + F('M50 162H170L96 570H44Z', '#fff', 'opacity=".035"')
      /* la loupe sur l'étape 3 */
      + L('M316 428L356 500', ENCRE, 28) + L('M316 428L356 500', U('met'), 18) + rond(282, 376, 60, '#2a0a20', 'opacity=".96"') + L('M236 380h24l12-28 18 52 14-36 8 12h18', KO, 7) + rond(282, 376, 60, 'none', `stroke="${ENCRE}" stroke-width="18"`) + rond(282, 376, 60, 'none', 'stroke="#d6d0f8" stroke-width="10"') + L('M244 352q10-18 30-22', '#fff', 5, 'opacity=".7"');
  }
  /* Les quatre suspects : modèle, harness, outil, données. */
  function suspects() {
    const ico = [
      R(-18, -18, 36, 36, 'none', 'rx="6" stroke="#c4f4ff" stroke-width="5"') + R(-6, -6, 12, 12, '#c4f4ff') + L('M-9-27v8M9-27v8M-9 19v8M9 19v8M-27-9h8M-27 9h8M19-9h8M19 9h8', '#c4f4ff', 4),
      L('M-14-26q-12 0-12 12v6q0 8-8 8q8 0 8 8v6q0 12 12 12M14-26q12 0 12 12v6q0 8 8 8q-8 0-8 8v6q0 12-12 12', '#c4f4ff', 5) + rond(0, 0, 7, '#c4f4ff'),
      F('M22-24a17 17 0 0 0-23 21L-24 20a7 7 0 0 0 10 10L9 7a17 17 0 0 0 21-23L19-6L9-16Z', KO, ct(2)),
      `<ellipse cx="0" cy="-18" rx="22" ry="8" fill="none" stroke="#c4f4ff" stroke-width="5"/>` + L('M-22-18V18q0 8 22 8t22-8V-18M-22 0q0 8 22 8t22-8', '#c4f4ff', 5)];
    return fois(4, (i) => { const x = 50 + i * 99, k = i === 2;
      return R(x - 45, 574, 90, 100, U('met'), `rx="10" ${ct(4)}`) + R(x - 37, 582, 74, 60, U('ecr'), `rx="7" stroke="${k ? KO : ENCRE}" stroke-width="${k ? 5 : 3}"`) + G(x, 612, ico[i], .8)
        + T(x, 664, ['modèle', 'harness', 'outil', 'données'][i], 16, '#fff', 'font-family="monospace"'); }) + R(0, 674, 400, 12, U('flanc'), `rx="4" ${ct(3)}`);
  }
  function art() {
    const css = '<style>.d-diagnostic .d-d{overflow:visible}@media(max-width:700px){.di-pc{display:none}}</style>';
    /* La salle machine : allées de baies au loin, chemin de câbles au plafond. */
    const loin = (x, y, o) => { const h = des(x); let s = R(x, y, 74, 700 - y, '#221b48'); for (let j = y + 12; j < 640; j += 22) s += R(x + 8, j, 58, 14, '#16112f') + rond(x + 56, j + 7, 2.5, h() > .85 ? KO : h() > .4 ? OK : CY); return `<g opacity="${o}">${s}</g>`; };
    const allee = loin(-10, 300, .55) + loin(76, 340, .4) + loin(162, 372, .28) + loin(1150, 372, .28) + loin(1236, 340, .4);
    const chemin = L('M960 0V26M1200 0V26', '#5a5290', 4) + R(900, 26, 700, 8, '#5a5290') + R(900, 52, 700, 8, '#3a3266') + fois(24, (i) => L(`M${914 + i * 30} 34v18`, '#4a4280', 5)) + L('M900 42C1100 48 1200 38 1320 44S1500 40 1600 44', CY, 4, 'opacity=".6"') + L('M900 46C1060 38 1240 52 1400 46H1600', AMB, 3, 'opacity=".5"');
    const dalles = R(0, 120, 1600, 140, '#0e0b1e') + R(0, 118, 1600, 4, '#554a90') + fois(19, (i) => L(`M${i * 90} 122L${800 + (i * 90 - 800) * 1.6} 260`, '#2c2458', 1.5)) + L('M0 152H1600M0 206H1600', '#2c2458', 1.5);
    return ciel(css + DEFS() + lueur('di-l1', 1420, 270, 380, 300, '#3fa0c0', .22) + lueur('di-l2', 170, 520, 360, 300, '#5a6ad0', .22) + allee + `<g class="di-pc">${chemin}</g>`)
      + sol(DEFS() + dalles)
      + gauche(DEFS() + lueur('di-g', 200, 370, 220, 300, KO, .16) + `<g class="di-g">${G(56, 52, trace(), .74)}${suspects()}</g>`)
      + droite(DEFS() + `<g class="di-r">${ombre(200, 690, 200, 14)}${baie()}</g>`)
      + haut(DEFS() + G(222, 66, baie(), .3) + G(12, 30, trace(), .37));
  }
  DECORS.diagnostic = { ...DECORS.diagnostic, art, fond: 'linear-gradient(#0e0a22,#1c1640 46%,#182c48 76%,#090712)' };
})();
