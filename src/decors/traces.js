/* Analyser des traces à grande échelle : on est dans l'observatoire, la nuit. La coupole et ses nervures, la fente ouverte sur les étoiles,
   la grande lunette sur sa monture, et la table des cartes où quelques points rouges, reliés, dessinent un motif. Rien ne bouge. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, fois, ENCRE } = DKIT;
  /* Chaque calque a ses propres dégradés (k) : un calque caché n'emporte pas ceux des autres. */
  let k = 'c';
  const U = (id) => `url(#tr${k}-${id})`;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="tr${k}-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((v, i) => `<stop offset="${+(i / (c.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const defs = () => `<defs>${lg('lai', ['#8a5416', '#ffe9a6', '#e0a23a', '#7a4712'])}${lg('fer', ['#7f8cc8', '#3a4580', '#1c2350'], 1, 0)}${lg('nuit', ['#04071c', '#0b1a4a', '#27519a'])}${lg('bois', ['#8a5a3a', '#4a2a22'])}${lg('jour', ['#bfe0ff55', '#bfe0ff00'])}${lg('carte', ['#14245c', '#0a1232'], 1, 1)}${lg('sol', ['#1b2558', '#0b1030'])}${lg('noir', ['#fff', '#fff', '#000'])}</defs>`;
  const couche = (nom, fn) => { k = nom; return defs() + fn(); };
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const ROU = '#ff4d6d', OR = '#e0a23a';
  const ombre = (x, y, rx, ry = 13) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02040f" opacity=".55"/>`;
  /* Le motif : cinq points rouges reliés, les mêmes dans le ciel et sur la carte. */
  const MOTIF = [[0, 62], [44, 18], [92, 40], [138, -6], [196, -40]];
  const motif = (s = 1) => L('M' + MOTIF.map((p) => p.join(' ')).join('L'), ROU, 2.5 / s, 'opacity=".9"')
    + MOTIF.map(([x, y]) => rond(x, y, 11 / s, ROU, 'opacity=".25"') + rond(x, y, 5.5 / s, ROU, `stroke="#fff" stroke-width="${1.6 / s}"`)).join('');

  /* La fente de la coupole : une bande de ciel qui monte vers le zénith, entre ses deux rails. */
  function fente(haut0 = -900) {
    const h = des(41), g = (y) => 52 + (y - 340) * -0.05, d = (y) => 332 + (y - 340) * 0.03;
    const forme = `M${g(haut0)} ${haut0}L52 340H332L${d(haut0)} ${haut0}Z`;
    const et = fois(70, () => { const y = haut0 * 0.55 + h() * (330 - haut0 * 0.55), x = g(y) + 10 + h() * (d(y) - g(y) - 20); return rond(x, y, 0.9 + h() * 1.9, h() > 0.8 ? '#bfe0ff' : '#fff', `opacity="${(0.35 + h() * 0.65).toFixed(2)}"`); });
    return F(forme, U('nuit')) + lueur(`tr${k}-vl`, 190, 330, 170, 150, '#5f9dff', 0.45) + et + G(84, 40, motif())
      + L(`M${g(haut0)} ${haut0}L52 340M${d(haut0)} ${haut0}L332 340`, ENCRE, 15) + L(`M${g(haut0)} ${haut0}L52 340M${d(haut0)} ${haut0}L332 340`, U('fer'), 9) + L(`M${g(haut0) + 3} ${haut0}L55 340`, '#c8d6ff', 2, 'opacity=".55"')
      + R(34, 336, 316, 18, U('fer'), `rx="5" ${ct(3.5)}`) + fois(6, (i) => rond(58 + i * 54, 345, 3, '#c8d6ff', 'opacity=".7"'))
      + F('M52 354H332L392 700H-40Z', U('jour'));
  }
  /* La grande lunette de laiton sur sa monture équatoriale, au sommet de son pilier. */
  function lunette() {
    const tube = R(-118, -30, 316, 60, U('lai'), `rx="4" ${ct(4)}`) + R(184, -38, 84, 76, U('lai'), `rx="7" ${ct(4)}`)
      + `<ellipse cx="268" cy="0" rx="9" ry="33" fill="#10285a" ${ct(3)}/>` + L('M266 -20V6', '#bfe0ff', 3, 'opacity=".7"')
      + R(30, -33, 16, 66, '#9a6420', ct(3)) + R(-74, -33, 16, 66, '#9a6420', ct(3)) + L('M-104 -19H172', '#fff', 4, 'opacity=".45"')
      + R(-160, -17, 44, 34, U('fer'), `rx="4" ${ct(3.5)}`) + R(-186, -10, 28, 20, '#1c2350', `rx="3" ${ct(3)}`) + rond(-138, 24, 8, OR, ct(2.5))
      + L('M-20 -34V-46M78 -34V-46', ENCRE, 9) + R(-46, -62, 150, 19, U('lai'), `rx="4" ${ct(3)}`) + R(100, -65, 22, 25, U('lai'), `rx="4" ${ct(3)}`);
    return ombre(200, 686, 150)
      + F('M174 676L184 474H230L240 676Z', U('fer'), ct(4)) + R(148, 668, 118, 20, U('fer'), `rx="5" ${ct(4)}`) + fois(3, (i) => rond(166 + i * 41, 678, 3.5, '#c8d6ff', 'opacity=".7"')) + L('M193 490V660', '#c8d6ff', 3, 'opacity=".35"')
      /* l'axe, son contrepoids et le berceau */
      + L('M207 440L300 506', ENCRE, 15) + L('M207 440L300 506', '#9aa6dc', 8) + G(292, 500, R(-12, -30, 24, 60, U('fer'), `rx="6" ${ct(3.5)}`) + R(14, -24, 14, 48, U('fer'), `rx="5" ${ct(3.5)}`), 1, 35)
      + F('M172 486L180 444H236L244 486Z', U('fer'), ct(4)) + rond(207, 440, 30, U('fer'), ct(4))
      + G(207, 432, tube, 1, -72) + rond(207, 436, 15, U('lai'), ct(3.5)) + rond(207, 436, 5, ENCRE);
  }
  /* La table des cartes : le ciel relevé sur papier, la lampe rouge des astronomes, les cartes roulées. */
  function table() {
    const h = des(9);
    const pts = fois(46, () => rond(62 + h() * 286, 274 + h() * 170, 0.9 + h() * 1.8, h() > 0.7 ? '#9cc4ff' : '#fff', `opacity="${(0.3 + h() * 0.6).toFixed(2)}"`));
    const rouleau = (x, y, a, c) => G(x, y, R(-9, -92, 18, 92, c, `rx="4" ${ct(3)}`) + `<ellipse cy="-92" rx="9" ry="4" fill="#fff8e0" ${ct(2.5)}/>`, 1, a);
    return ombre(200, 686, 185)
      + L('M74 480L52 684M326 480L348 684M66 600H334', ENCRE, 19) + L('M74 480L52 684M326 480L348 684M66 600H334', U('bois'), 12)
      + rouleau(318, 676, 16, '#e8d8b0') + rouleau(296, 680, -4, '#cdb98a') + rouleau(340, 682, 30, '#f4e3bd') + F('M270 690L278 618H364L372 690Z', U('bois'), ct(4)) + R(274, 632, 94, 8, OR, ct(2))
      + R(28, 244, 346, 232, U('bois'), `rx="10" ${ct(5)}`) + R(20, 470, 362, 20, '#9a6a44', `rx="6" ${ct(4)}`)
      + R(44, 256, 314, 206, '#f4e3bd', `rx="3" ${ct(3)}`) + R(56, 268, 290, 182, U('carte'))
      + fois(5, (i) => L(`M${86 + i * 58} 268V450`, '#6f8fe0', 1, 'opacity=".3"')) + L('M56 316Q200 296 346 316M56 372Q200 352 346 372M56 428Q200 408 346 428', '#6f8fe0', 1, 'opacity=".3"') + pts
      + `<ellipse cx="200" cy="356" rx="128" ry="50" transform="rotate(-24 200 356)" fill="${ROU}" fill-opacity=".1" stroke="${ROU}" stroke-width="2.5" stroke-dasharray="9 7"/>` + G(103, 368, motif())
      + rond(50, 262, 4, OR, ct(1.5)) + rond(352, 262, 4, OR, ct(1.5)) + rond(50, 456, 4, OR, ct(1.5)) + rond(352, 456, 4, OR, ct(1.5))
      /* la lampe rouge */
      + lueur(`tr${k}-lr`, 150, 330, 190, 170, ROU, 0.42) + L('M54 250L46 204L112 186', ENCRE, 12) + L('M54 250L46 204L112 186', OR, 6) + rond(46, 204, 8, OR, ct(3))
      + F('M104 170L158 176L172 224L108 210Z', '#7a1830', ct(4)) + F('M108 210L172 224L168 232L108 218Z', '#ffd0d8') + R(40, 238, 30, 16, U('fer'), `rx="4" ${ct(3)}`);
  }
  /* La voûte vue du dedans : les nervures descendent du zénith, les cercles les croisent, et tout se perd dans l'ombre vers le bas. */
  function voute() {
    const Z = [1320, -260];
    const nerv = fois(17, (i) => { const x = -420 + i * 170; return `M${Z}Q${x + (Z[0] - x) * 0.12} 30 ${x} 640`; });
    const cercles = fois(5, (i) => { const r = 330 + i * 250; return `<ellipse cx="${Z[0]}" cy="${Z[1]}" rx="${r}" ry="${r * 0.6}" fill="none" stroke="#2d3c80" stroke-width="${3 + i}" opacity=".5"/>`; });
    return `<mask id="tr${k}-m"><rect width="1600" height="640" fill="${U('noir')}"/></mask><g mask="url(#tr${k}-m)">` + lueur(`tr${k}-z`, 1320, 60, 700, 520, '#3a66d8', 0.32)
      + cercles + L(nerv, '#070b22', 11, 'opacity=".5"') + L(nerv, '#2c3a7c', 5, 'opacity=".6"') + L(nerv, '#8ea4f0', 1.2, 'opacity=".22" transform="translate(-3 0)"') + '</g>';
  }
  function plancher() {
    const tabouret = ombre(0, 64, 46, 8) + L('M-26 8L-34 62M26 8L34 62M-30 40H30', ENCRE, 10) + L('M-26 8L-34 62M26 8L34 62M-30 40H30', U('bois'), 5.5) + `<ellipse cy="4" rx="38" ry="11" fill="#9a6a44" ${ct(3.5)}/>`;
    const lanterne = ombre(0, 40, 26, 6) + lueur(`tr${k}-la`, 0, 14, 90, 60, ROU, 0.5) + R(-13, -12, 26, 50, '#7a1830', `rx="5" ${ct(3.5)}`) + R(-8, -4, 16, 30, '#ff9db0', 'rx="3"') + R(-16, -18, 32, 9, U('fer'), `rx="3" ${ct(3)}`) + L('M-9 -19Q0 -40 9 -19', ENCRE, 3.5);
    return R(0, 40, 1600, 220, U('sol')) + fois(21, (i) => L(`M${i * 80} 44L${800 + (i * 80 - 800) * 1.7} 260`, '#2a3672', 1.5, 'opacity=".7"'))
      + L('M-40 88Q800 58 1640 88', ENCRE, 9, 'opacity=".6"') + L('M-40 88Q800 58 1640 88', '#6a78b8', 4, 'opacity=".7"') + L('M-40 108Q800 76 1640 108', '#2a3672', 2)
      + R(0, 24, 1600, 18, U('fer'), ct(3)) + R(0, 26, 1600, 3, '#c8d6ff', 'opacity=".4"') + fois(27, (i) => rond(20 + i * 60, 34, 2.5, '#0b1030'))
      + lueur(`tr${k}-s1`, 1330, 150, 420, 120, '#5f9dff', 0.28) + lueur(`tr${k}-s2`, 250, 150, 380, 110, ROU, 0.2)
      + G(716, 132, tabouret) + G(880, 150, lanterne);
  }
  const art = () => ciel(couche('c', voute))
    + sol(couche('s', plancher))
    + gauche(couche('g', table))
    + droite(couche('d', () => fente() + lunette()))
    + haut(couche('h', () => lueur('trh-z', 270, 120, 200, 170, '#3a66d8', 0.35) + G(222, 12, fente(-60) + lunette(), 0.4) + G(16, 18, table(), 0.39)));
  DECORS['traces'] = { art, gens: [], fond: 'linear-gradient(#04061a,#0b1236 34%,#161f50 calc(var(--pli) - 70px),#0b1030 calc(var(--pli) + 130px),#080b22)' };
})();
