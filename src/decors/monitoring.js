(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="mo-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mo-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#dfe6ff', '#7f8cc0', '#36406e'], 1, 1)}${lg('beton', ['#3f4a80', '#aab6e8', '#5d69a0', '#222a52'], 1, 0)}${lg('flanc', ['#454f86', '#161c3e'], 1, 0)}${lg('ecr', ['#122a4a', '#050c1e'])}${lg('verre', ['#c8f2ff', '#3f93c4', '#16335e'], .4, 1)}${lg('aire', ['#ff4d6d', '#ff4d6d00'])}${lg('fut', ['#a88cff', '#c79aff'], 1, 0)}${lg('cyan', ['#9cfdff', '#5fe6ee'])}${lg('acier', ['#222a52', '#6d7cb4', '#3c4678', '#171d3e'], 1, 0)}${lg('tole', ['#4a568c', '#262e58'])}${lg('chrome', ['#ffffff', '#98a6d2', '#4a547e'], .6, 1)}${lg('plan', ['#2d3660', '#6875ac'])}${lg('chant', ['#a9b6e6', '#454f82'])}${lg('capot', ['#8c9ad0', '#454f86', '#1d2448'], .5, 1)}${lg('laiton', ['#fff0b4', '#d29a38', '#7a4c10', '#e0b255'], .5, 1)}${lg('phos', ['#0d4a32', '#052018'], .3, 1)}${lg('cuir', ['#4a4f70', '#23263e', '#101224'], 1, 0)}${lg('lent', ['#7fd0ff', '#1c3c78', '#0a1230'], .6, 1)}${lg('nuit', ['#16245200', '#0b1232', '#080c22'])}${lg('mur', ['#1b2248', '#0d1230'])}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const VERT = '#5dffad', ROU = '#ff4d6d', AMB = '#ffc94d', BLEU = '#6fb0ff';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02040f" opacity="${o}"/>`;

  /* La vigie : le pupitre radar (rond vert et ses échos), le casque et les jumelles. */
  const pol = (r, a) => [200 + Math.cos(a) * r, 250 + Math.sin(a) * r * .94];
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  function radar() {
    let s = ombre(200, 686, 192, 12, .6);
    /* le meuble */
    s += F('M46 520H354L338 674H62Z', U('acier'), ct(3.5)) + R(74, 670, 252, 18, '#0d1330', `rx="3" ${ct(3)}`);
    s += R(88, 548, 104, 104, U('tole'), `rx="8" ${ct(2.5)}`) + R(208, 548, 104, 104, U('tole'), `rx="8" ${ct(2.5)}`) + fois(7, (i) => L(`M104 ${566 + i * 11}H176`, '#0a1028', 4) + L(`M104 ${568.5 + i * 11}H176`, '#8090c4', 1, 'opacity=".5"'));
    s += fois(3, (i) => rond(230 + i * 30, 576, 9, U('chrome'), ct(2.5)) + L(`M${230 + i * 30} 576l${[3, -4, 5][i]}-6`, ENCRE, 2.5)) + R(226, 606, 68, 24, '#04100c', `rx="4" ${ct(2)}`) + L('M232 622l8-4 8 2 8-9 8 5 8-3 8 4 6-6', VERT, 2);
    s += [[80, 536], [320, 536], [78, 662], [322, 662]].map(([x, y]) => rond(x, y, 3.5, '#c9d4ff', ct(1.5))).join('');
    /* la tablette inclinée */
    s += F('M46 452H354L388 516H12Z', U('plan'), ct(3.5)) + F('M12 516H388V536Q388 542 380 542H20Q12 542 12 536Z', U('chant'), ct(3.5)) + L('M18 519H382', '#dfe6ff', 2, 'opacity=".7"');
    s += fois(5, (i) => R(176 + i * 19, 492 - (i % 2), 12, 9, [AMB, VERT, VERT, ROU, '#dfe6ff'][i], `rx="3" ${ct(2)}`));
    /* le capot du tube */
    s += F('M22 250C22 140 100 66 200 66S378 140 378 250C378 356 332 420 318 464H82C68 420 22 356 22 250Z', U('capot'), ct(4)) + L('M40 214C56 134 120 84 200 82', '#e8eeff', 4, 'opacity=".55"');
    /* la collerette en laiton et le verre */
    s += E(200, 250, 158, 149, U('laiton'), ct(3.5)) + E(200, 250, 144, 135, '#2a1c0c') + E(200, 250, 138, 130, U('phos'), ct(3));
    s += fois(12, (i) => { const [x, y] = pol(151, i * Math.PI / 6 + Math.PI / 12); return rond(x, y, 3.4, '#5b3d12') + L(`M${x - 2} ${y - 1}l4 2`, '#ffe9a8', 1); });
    /* le balayage */
    const N = 22; for (let i = 0; i < N; i++) { const a = -0.55 - (i + 1) * .06, b = a + .065, [x, y] = pol(136, a), [x2, y2] = pol(136, b); s += F(`M200 250L${x.toFixed(1)} ${y.toFixed(1)}A136 128 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`, VERT, `opacity="${(.36 * (1 - i / N) ** 1.5).toFixed(3)}"`); }
    s += [34, 68, 102, 130].map((r) => E(200, 250, r, +(r * .94).toFixed(1), 'none', `stroke="${VERT}" stroke-width="1.3" opacity=".4"`)).join('') + L('M200 122V378M64 250H336', VERT, 1, 'opacity=".35"') + fois(36, (i) => { const a = i * Math.PI / 18, [x, y] = pol(130, a), [x2, y2] = pol(i % 3 ? 124 : 119, a); return L(`M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, VERT, 1.5, 'opacity=".7"'); });
    const [bx, by] = pol(136, -0.55); s += L(`M200 250L${bx.toFixed(1)} ${by.toFixed(1)}`, '#c8ffe0', 3) + rond(200, 250, 4.5, '#c8ffe0');
    /* la piste et les échos */
    s += L('M150 318L232 206', VERT, 2, 'opacity=".55" stroke-dasharray="3 7"') + L('M160 326L242 214', VERT, 2, 'opacity=".55" stroke-dasharray="3 7"');
    const echo = (x, y, c, dx, dy) => rond(x, y, 13, c, 'opacity=".2"') + rond(x, y, 5.5, c) + L(`M${x} ${y}l${dx} ${dy}`, c, 2) + fois(3, (i) => rond(x - dx * (i + 1) * .42, y - dy * (i + 1) * .42, 2.8 - i * .6, c, `opacity="${.6 - i * .15}"`));
    s += echo(256, 190, '#b8ffd8', 14, -14) + echo(128, 204, '#b8ffd8', 20, 6) + echo(242, 306, ROU, -8, 18) + echo(158, 160, '#b8ffd8', -16, -8);
    s += E(242, 306, 22, 21, 'none', `stroke="${ROU}" stroke-width="2.5" stroke-dasharray="9 6"`);
    s += F('M78 206C98 150 146 124 204 124C160 142 118 180 100 238Z', '#fff', 'opacity=".09"') + L('M292 330Q268 358 232 370', '#fff', 4, 'opacity=".14"');
    /* les jumelles posées sur la tablette */
    const tube = (x) => F(`M${x - 17} 428H${x + 17}L${x + 27} 494H${x - 27}Z`, U('cuir'), ct(3)) + R(x - 12, 412, 24, 18, U('chrome'), `rx="4" ${ct(2.5)}`) + E(x, 496, 28, 12, U('chrome'), ct(3)) + E(x, 496, 21, 8.5, U('lent')) + L(`M${x - 13} 493q8-5 18-3`, '#fff', 2.5) + L(`M${x - 11} 438L${x - 17} 478`, '#aab4e0', 3, 'opacity=".45"');
    s += E(82, 506, 74, 7, '#02040f', 'opacity=".5"') + R(66, 444, 32, 18, U('chrome'), ct(2.5)) + tube(52) + tube(112) + rond(82, 453, 7, U('laiton'), ct(2));
    /* le casque accroché au capot */
    const arc = 'M300 462C284 372 392 360 384 456';
    s += E(330, 508, 58, 6, '#02040f', 'opacity=".4"') + L(arc, ENCRE, 17) + L(arc, U('chrome'), 10) + L('M314 402Q340 384 366 398', ENCRE, 22) + L('M314 402Q340 384 366 398', '#5a3424', 15);
    s += [[295, -9], [375, 5]].map(([x, a]) => G(x, 472, R(-19, -28, 38, 58, U('cuir'), `rx="17" ${ct(3)}`) + R(-9, -17, 18, 36, U('chrome'), `rx="9" ${ct(2)}`), 1, a)).join('');
    s += L('M299 500C296 536 262 524 252 500', ENCRE, 6) + L('M299 500C300 512 310 500 304 488', ENCRE, 4) + L('M299 500Q318 520 336 506Q346 494 340 482', ENCRE, 7) + rond(340, 478, 8, '#2a2f55', ct(2));
    return s;
  }
  /* Le vitrage incliné de la vigie et, dehors, la piste et ses feux. */
  function vigie(h) {
    let s = R(-10, 330, 1620, 320, U('nuit'));
    let loin = ''; for (let i = 0; i < 150; i++) { const x = h() * 1600; loin += rond(x, 332 + h() * h() * 40, .9 + h(), ['#ffd98a', '#9cc6ff', '#ffffff'][i % 3], `opacity="${(.3 + h() * .5).toFixed(2)}"`); }
    s += L('M0 330H1600', '#5a78c8', 1.5, 'opacity=".5"') + loin;
    /* deux rangées de feux de piste qui fuient vers l'horizon */
    const piste = (xb, c, n) => fois(n, (i) => { const t = Math.pow((i + 1) / n, 1.8), x = 800 + (xb - 800) * t, y = 336 + 190 * t, r = 1.2 + 5 * t; return rond(x, y, r * 3, c, 'opacity=".18"') + rond(x, y, r, c); });
    s += F('M786 336L-240 560H60Z', '#0b1128') + F('M814 336L1540 560H1840Z', '#0b1128') + piste(-210, '#ffc94d', 16) + piste(30, '#ffc94d', 16) + piste(1570, '#6fb0ff', 16) + piste(1810, '#6fb0ff', 16);
    s += rond(240, 366, 9, ROU, 'opacity=".25"') + rond(240, 366, 3.5, ROU);
    /* les montants penchés : le haut de la vitre déborde vers l'extérieur */
    const mont = (x) => { const xt = 800 + (x - 800) * 1.2; return F(`M${xt - 12} 0H${xt + 12}L${x + 9} 520H${x - 9}Z`, '#0a0f26') + L(`M${xt + 12} 0L${x + 9} 520`, '#5d6db0', 2, 'opacity=".8"') + F(`M${xt + 30} 20H${xt + 90}L${x + 60} 480H${x + 28}Z`, '#bfe0ff', 'opacity=".035"'); };
    return s + mont(30) + mont(1226) + mont(1570) + R(-10, 0, 1620, 16, '#0a0f26') + L('M0 17H1600', '#5d6db0', 2);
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
    const defs = DEFS();
    return ciel(defs + etoiles(h, 70, 300) + lueur('mo-l1', 1430, 260, 340, 250, '#3fd89f', .13) + lueur('mo-l2', 150, 470, 380, 230, '#3a66d8', .24) + vigie(h))
      + sol(DEFS() + R(0, 0, 1600, 260, U('mur')) + R(0, 0, 1600, 12, U('chant')) + L('M0 1H1600', '#c3ceff', 2, 'opacity=".7"') + L(fois(11, (i) => `M${40 + i * 152} 24V150`), '#0a0e24', 2, 'opacity=".8"') + R(0, 160, 1600, 100, '#0d1230') + L('M0 160H1600', '#3a4784', 3) + L(fois(19, (i) => `M${i * 90} 163L${800 + (i * 90 - 800) * 1.5} 260`), '#242e5e', 1.5) + L('M0 206H1600', '#242e5e', 1.5))
      + gauche(DEFS() + lueur('mo-g', 200, 440, 196, 250, BLEU, .2) + `<g class="mo-g">${G(40, 206, slo(), .8)}${traces()}</g>`)
      + droite(DEFS() + lueur('mo-r0', 200, 250, 192, 230, VERT, .17) + `<g class="mo-r">${radar()}</g>`)
      + haut(DEFS() + lueur('mo-h', 195, 140, 190, 150, '#3fd89f', .18) + G(6, 66, slo(), .58) + G(233, 26, radar(), .38));
  }
  DECORS['monitoring'] = { ...DECORS['monitoring'], art, fond: 'linear-gradient(#060a1e,#101a42 48%,#25306a 76%,#0a0d22)' };
})();
