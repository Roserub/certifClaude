(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="mo-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mo-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#dfe6ff', '#7f8cc0', '#36406e'], 1, 1)}${lg('beton', ['#3f4a80', '#aab6e8', '#5d69a0', '#222a52'], 1, 0)}${lg('flanc', ['#454f86', '#161c3e'], 1, 0)}${lg('ecr', ['#122a4a', '#050c1e'])}${lg('verre', ['#c8f2ff', '#3f93c4', '#16335e'], .4, 1)}${lg('aire', ['#ff4d6d', '#ff4d6d00'])}${lg('fut', ['#a88cff', '#c79aff'], 1, 0)}${lg('cyan', ['#9cfdff', '#5fe6ee'])}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const VERT = '#5dffad', ROU = '#ff4d6d', AMB = '#ffc94d', BLEU = '#6fb0ff';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02040f" opacity="${o}"/>`;

  /* La tour de contrôle du bâtiment de la ville : fût mauve aux fenêtres chaudes, vigie turquoise et ses deux contrôleurs, barre de radar rose. Dessinée dans le repère du logo. */
  function tour() {
    const vitre = 'M126 314H574L532 463H168Z';
    const silh = (x) => F(`M${x - 18} 463V420a18 18 0 0 1 36 0V463Z`, '#0b0714');
    return G(-73, -340, F('M408 588H432L458 1295H434Z', '#8a3f72', ct(4))
      + F('M293 570H408L434 1295H266Z', U('fut'), ct(5))
      + fois(6, (i) => R(317, 598 + i * 91, 66, 66, '#ffeaa0', `rx="7" stroke="${ENCRE}" stroke-width="7"`) + R(325, 606 + i * 91, 26, 22, '#fff', 'opacity=".55"'))
      + R(300, 1168, 100, 127, '#ffeaa0', `rx="6" stroke="${ENCRE}" stroke-width="8"`) + L('M350 1170V1295', ENCRE, 8)
      /* l'encorbellement et son côté dans l'ombre */
      + F('M530 463L584 492L494 588H310L262 562H442Z', '#6d2c5c', ct(4)) + F('M170 466H530L442 562H258Z', U('fut'), ct(5))
      + lueur('mo-v', 350, 388, 300, 150, '#6ff8ff', .35) + F(vitre, U('cyan'), ct(5)) + silh(301) + silh(413)
      + L('M238 314L259 463M350 314V463M462 314L441 463', ENCRE, 10) + F('M140 320H196L220 455H178Z', '#fff', 'opacity=".28"')
      + R(112, 287, 476, 28, '#9a52ae', ct(4)) + R(238, 238, 224, 50, U('fut'), ct(4))
      /* le radar : le mât et la grande barre rose */
      + R(343, 150, 14, 88, '#7a3f78', ct(2)) + L('M272 167L428 203', ENCRE, 28) + L('M272 167L428 203', '#ffa9cc', 19) + L('M280 166L418 198', '#fff', 5, 'opacity=".5"')
      + lueur('mo-b', 350, 133, 56, 56, '#ff6f9f', .8) + rond(350, 133, 19, '#ff9dc0', ct(3)) + rond(344, 127, 6, '#fff', 'opacity=".8"'), .78);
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
  /* Les traces : des appels en pile, et le même échec qui revient au même endroit. */
  function traces() {
    const h = des(404);
    let lignes = '';
    for (let i = 0; i < 8; i++) {
      const y = 466 + i * 23, bad = [1, 2, 4, 5, 7].includes(i), a = 46 + h() * 20;
      lignes += rond(40, y, 4, bad ? ROU : VERT) + R(a, y - 7, 52 + h() * 40, 14, BLEU, 'rx="4"') + R(166 + h() * 16, y - 7, 30 + h() * 26, 14, '#45d6e0', 'rx="4" opacity=".85"') + R(226, y - 7, 40, 14, bad ? ROU : '#7c8cd0', 'rx="4"') + R(274 + h() * 14, y - 7, 18 + h() * 40, 14, '#9d8cf0', `rx="4" opacity="${bad ? .35 : .9}"`);
    }
    return ombre(200, 684, 190, 14)
      + F('M372 438L390 452V646L372 660Z', U('flanc'), ct(4))
      + R(14, 424, 360, 236, U('met'), `rx="18" ${ct(5)}`) + R(26, 436, 336, 212, U('ecr'), `rx="8" ${ct(3.5)}`)
      + R(38, 444, 120, 8, '#5b6aa8', 'rx="4"') + lignes
      + R(216, 450, 60, 190, ROU, 'opacity=".1"') + R(216, 450, 60, 190, 'none', `rx="12" stroke="${ROU}" stroke-width="4" stroke-dasharray="11 8"`)
      + R(60, 660, 34, 20, U('flanc'), ct(3)) + R(300, 660, 34, 20, U('flanc'), ct(3));
  }
  function art() {
    const h = des(202);
    const css = '<style>.d-monitoring .d-d{overflow:visible}</style>';
    let loin = '';
    for (let x = -20; x < 1600; x += 44 + h() * 30) loin += R(x, 420 - h() * 70, 40 + h() * 26, 240, '#1a2454', 'opacity=".55"');
    /* Les ondes du radar, centrées sur l'antenne de la tour (1715, 392 à l'écran PC). */
    /* Les ondes du radar, centrées sur la boule rose de la tour. */
    const ondes = `<g class="mo-o">${fois(5, (i) => rond(1428, 50, 64 + i * 58, 'none', `stroke="#ff8fbc" stroke-width="${i % 2 ? 1.5 : 2.5}" opacity="${(.26 - i * .042).toFixed(2)}"`))}</g>`;
    return ciel(css + DEFS() + etoiles(h, 80, 330) + lueur('mo-l1', 1429, 150, 360, 300, '#3f8fd8', .3) + lueur('mo-l2', 150, 540, 380, 300, '#3a66d8', .22) + loin + ondes)
      + sol(DEFS() + R(0, 124, 1600, 136, '#121838') + R(0, 122, 1600, 5, '#5d6db0') + fois(19, (i) => L(`M${i * 90} 127L${800 + (i * 90 - 800) * 1.6} 260`, '#2a3468', 1.5)) + L('M0 156H1600M0 204H1600', '#2a3468', 1.5))
      + gauche(DEFS() + lueur('mo-g', 190, 420, 230, 280, BLEU, .2) + `<g class="mo-g">${G(40, 206, slo(), .8)}${traces()}</g>`)
      + droite(DEFS() + `<g class="mo-r">${ombre(200, 678, 130, 14, .4)}${tour()}</g>`)
      + haut(DEFS() + lueur('mo-h', 195, 140, 190, 150, '#3f8fd8', .25) + G(12, 66, slo(), .64) + G(271, 122, tour(), .27) + L('M58 232V264M220 232V264', U('met'), 7) + R(30, 260, 240, 10, U('beton'), `rx="3" ${ct(2.5)}`));
  }
  DECORS['monitoring'] = { ...DECORS['monitoring'], art, fond: 'linear-gradient(#060a1e,#101a42 48%,#25306a 76%,#0a0d22)' };
})();
