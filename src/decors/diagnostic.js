(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="di-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#di-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#d6d0f8', '#786fae', '#3a3266'], 1, 1)}${lg('flanc', ['#463d74', '#17122e'], 1, 0)}${lg('fond', ['#080614', '#1a1434'], 1, 0)}${lg('srv', ['#5a5290', '#2c2552'])}${lg('ecr', ['#15283f', '#070e1c'])}${lg('porte', ['#b9e8ff', '#4a6aa0'], 1, 1)}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const OK = '#4fe39a', KO = '#ff4f6d', AMB = '#ffb547', CY = '#55e0e0';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#03020a" opacity="${o}"/>`;
  const corde = (d, c, e = 9) => L(d, ENCRE, e + 6) + L(d, c, e) + L(d, '#fff', 2, 'opacity=".3"');
  /* Une prise débranchée, la languette vers le bas. */
  const prise = (x, y, a, c) => G(x, y, R(-9, -2, 18, 24, c, `rx="4" ${ct(3)}`) + R(-7, 22, 14, 13, '#cfe6f5', ct(2.5)) + L('M-3 25v8M1 25v8M5 25v8', '#b8862c', 1.5) + R(-5, -8, 10, 8, '#2a2248', ct(2)), 1, a);

  /* La baie ouverte : un serveur en faute, ses câbles débranchés qui pendent. */
  function baie() {
    const h = des(9);
    const Y0 = -250, X0 = 40;
    let s = '';
    for (let i = 0; i < 13; i++) {
      const y = Y0 + 24 + i * 63, ko = i === 6;
      s += R(X0 + 22, y, 248, 54, ko ? '#5a1830' : U('srv'), `rx="5" ${ct(3)}`) + R(X0 + 26, y + 3, 240, 3, '#fff', 'opacity=".22"')
        + [28, 258].map((x) => rond(X0 + x + 2, y + 27, 3.5, '#c9c2f0', ct(1.5))).join('');
      if (i % 3 === 2) s += fois(9, (j) => R(X0 + 44 + j * 15, y + 12, 8, 30, '#0b0818', 'rx="3"'));
      else s += fois(6, (j) => R(X0 + 44 + j * 22, y + 24, 17, 16, '#0b0818', `rx="2" stroke="${ko ? KO : '#8a82c0'}" stroke-width="1.5"`)) + R(X0 + 44, y + 11, 70, 6, '#c9c2f0', 'rx="3" opacity=".5"');
      s += fois(3, (j) => rond(X0 + 206 + j * 18, y + 18, 5, ko ? KO : h() > .82 ? AMB : OK)) + R(X0 + 200, y + 32, 48, 10, '#0b0818', 'rx="3"') + R(X0 + 203, y + 35, 10 + h() * 30, 4, ko ? KO : CY, 'rx="2"');
    }
    const yk = Y0 + 24 + 6 * 63;
    const plaque = G(X0 + 250, yk - 16, rond(0, 0, 27, KO, 'opacity=".3"') + F('M0-22L22 16H-22Z', KO, ct(3.5)) + L('M0-9v11', '#fff', 5) + rond(0, 9, 3, '#fff'));
    return ombre(205, 668, 200, 22)
      + F('M332 -272L376 -240V636L332 666Z', U('flanc'), ct(4.5)) + fois(15, (i) => L(`M342 ${-210 + i * 54}l24 16`, '#0b0818', 5))
      + F(`M${X0} -272L84 -296H376L332 -272Z`, '#a49cd8', ct(4.5))
      + R(X0, -272, 292, 938, U('met'), `rx="8" ${ct(5)}`) + R(X0 + 14, -256, 264, 906, U('fond'), ct(3.5))
      + s + lueur('di-ko', X0 + 146, yk + 27, 190, 90, KO, .5) + R(X0 + 22, yk, 248, 54, 'none', `rx="5" stroke="${KO}" stroke-width="5"`) + plaque
      + corde(`M${X0 + 56} ${yk + 32}C${X0 + 56} ${yk + 100} ${X0 + 14} ${yk + 110} ${X0 + 18} ${yk + 170}`, AMB) + prise(X0 + 18, yk + 178, 4, AMB)
      + corde(`M${X0 + 100} ${yk + 32}C${X0 + 100} ${yk + 150} ${X0 + 74} ${yk + 120} ${X0 + 84} ${yk + 228}`, CY) + prise(X0 + 84, yk + 236, -8, CY)
      + corde(`M${X0 + 144} ${yk + 32}C${X0 + 150} ${yk + 90} ${X0 + 196} ${yk + 90} ${X0 + 176} ${yk + 144}`, KO) + prise(X0 + 176, yk + 152, 14, KO)
      + corde(`M${X0 + 150} ${yk + 258}C${X0 + 150} ${yk + 330} ${X0 + 220} ${yk + 300} ${X0 + 240} ${yk + 250}`, '#9d8cf0', 7)
      + fois(3, (i) => L(`M${X0 + 170 + i * 16} ${yk + 178}l${i * 8 - 4} ${16 + (i % 2) * 8}`, '#ffe08a', 4))
      /* la porte vitrée, ouverte */
      + F('M40 -272L-14 -236V628L40 666Z', U('porte'), `opacity=".3" ${ct(4.5)}`) + F('M40 -272L-14 -236V628L40 666Z', 'none', 'stroke="#c9c2f0" stroke-width="7" stroke-linejoin="round"') + L('M26 -200L-6 40', '#fff', 5, 'opacity=".4"') + R(-8, 180, 9, 62, U('met'), `rx="4" ${ct(2.5)}`)
      + R(52, 666, 40, 14, U('flanc'), ct(3)) + R(286, 666, 40, 14, U('flanc'), ct(3));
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
    return fois(4, (i) => { const x = 545 + i * 170, k = i === 2;
      return ombre(x + 6, 214, 78, 10) + F(`M${x + 58} 84L${x + 76} 72V192L${x + 58} 208Z`, U('flanc'), ct(3.5)) + F(`M${x - 62} 84L${x - 44} 72H${x + 76}L${x + 58} 84Z`, '#a49cd8', ct(3.5))
        + R(x - 62, 84, 120, 124, U('met'), `rx="10" ${ct(4)}`) + R(x - 52, 94, 100, 82, U('ecr'), `rx="7" stroke="${k ? KO : ENCRE}" stroke-width="${k ? 5 : 3}"`) + G(x - 2, 135, ico[i])
        + T(x - 12, 199, ['modèle', 'harness', 'outil', 'données'][i], 19, '#fff', 'font-family="monospace"') + rond(x + 42, 192, 7, k ? KO : OK, ct(2)); });
  }
  function art() {
    const css = '<style>.d-diagnostic .d-d{overflow:visible}@media(min-width:1500px) and (max-width:1699px){.di-r{transform:translate(100px,175px) scale(.75)}.di-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.di-r{transform:translate(180px,315px) scale(.55)}.di-g{transform:translate(0px,315px) scale(.55)}.di-x{display:none}}@media(max-width:700px){.di-pc{display:none}}</style>';
    /* La salle machine : allées de baies au loin, chemin de câbles au plafond. */
    const loin = (x, y, o) => { const h = des(x); let s = R(x, y, 74, 700 - y, '#221b48'); for (let j = y + 12; j < 640; j += 22) s += R(x + 8, j, 58, 14, '#16112f') + rond(x + 56, j + 7, 2.5, h() > .85 ? KO : h() > .4 ? OK : CY); return `<g opacity="${o}">${s}</g>`; };
    const allee = loin(-10, 300, .55) + loin(76, 340, .4) + loin(162, 372, .28) + loin(1150, 372, .28) + loin(1236, 340, .4);
    const chemin = L('M960 0V26M1200 0V26', '#5a5290', 4) + R(900, 26, 700, 8, '#5a5290') + R(900, 52, 700, 8, '#3a3266') + fois(24, (i) => L(`M${914 + i * 30} 34v18`, '#4a4280', 5)) + L('M900 42C1100 48 1200 38 1320 44S1500 40 1600 44', CY, 4, 'opacity=".6"') + L('M900 46C1060 38 1240 52 1400 46H1600', AMB, 3, 'opacity=".5"');
    const dalles = R(0, 120, 1600, 140, '#0e0b1e') + R(0, 118, 1600, 4, '#554a90') + fois(19, (i) => L(`M${i * 90} 122L${800 + (i * 90 - 800) * 1.6} 260`, '#2c2458', 1.5)) + L('M0 152H1600M0 206H1600', '#2c2458', 1.5);
    return ciel(css + DEFS() + lueur('di-l1', 1420, 270, 380, 300, '#3fa0c0', .22) + lueur('di-l2', 170, 520, 360, 300, '#5a6ad0', .22) + allee + `<g class="di-pc">${chemin}<g class="di-x">${corde('M1418 44C1416 90 1424 120 1420 162', CY, 7)}${corde('M1448 44C1452 90 1440 120 1446 162', AMB, 7)}</g></g>`)
      + sol(DEFS() + dalles + '<style>@media(max-width:700px){.di-s{transform:translate(264px,62px) scale(.67)}.di-c{display:none}}</style>' + `<g class="di-c">${corde('M300 228C420 252 470 224 500 196', CY, 8)}${corde('M1110 190C1200 240 1330 240 1430 214', CY, 8)}</g><g class="di-s">${suspects()}</g>`)
      + gauche(DEFS() + lueur('di-g', 200, 370, 220, 300, KO, .16) + `<g class="di-g">${trace()}</g>`)
      + droite(DEFS() + `<g class="di-r">${baie()}</g>`)
      + haut(DEFS() + G(228, 112, baie(), .28) + G(12, 30, trace(), .37));
  }
  DECORS.diagnostic = { ...DECORS.diagnostic, art, fond: 'linear-gradient(#0e0a22,#1c1640 46%,#182c48 76%,#090712)' };
})();
