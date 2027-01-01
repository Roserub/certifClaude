/* Décor proposé pour « Analyser des traces à grande échelle » (bâtiment : l'observatoire). Même trousse et mêmes règles que src/decors/ :
   rien d'important sous la vidéo, tout se lit sur les côtés et dans la bande du bas. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="tr-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#tr-${id})`;
  const DEFS = () => `<defs>${lg('mur', ['#7d6fe0', '#4a3ea6', '#211a5c'], 1, 1)}${lg('dome', ['#e2fcff', '#5fcde6', '#1b5688'], .5, 1)}${lg('met', ['#e6e9ff', '#8a92c8', '#3a4078'], 1, 1)}${lg('or', ['#fff3b8', '#ffc94d', '#b87410'], 1, 0)}${lg('ecr', ['#122a4a', '#050c1e'])}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const ROU = '#ff4d6d', AMB = '#ffc94d', BLEU = '#6fb0ff';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02040f" opacity="${o}"/>`;
  const motif = (P, e = 4) => L('M' + P.map((p) => p.join(' ')).join('L'), ROU, e) + P.map(([x, y]) => rond(x, y, e * 3.2, ROU, 'opacity=".28"') + rond(x, y, e * 1.6, '#fff', `stroke="${ROU}" stroke-width="${e * .9}"`)).join('');

  /* L'observatoire : le socle, la coupole fendue, la lunette pointée vers le motif. */
  function obs() {
    return ombre(200, 668, 180, 18)
      + R(70, 420, 260, 246, U('mur'), ct(4)) + fois(2, (j) => fois(4, (i) => (j && (i === 1 || i === 2) ? '' : R(94 + i * 58, 456 + j * 84, 36, 44, '#ffd98a', `rx="5" ${ct(3)}`) + L(`M${100 + i * 58} ${462 + j * 84}v14`, '#fff', 2.5))))
      + R(170, 566, 60, 100, '#ffd98a', `rx="7" ${ct(3.5)}`) + L('M200 566V666', ENCRE, 3) + R(58, 404, 284, 22, U('met'), `rx="6" ${ct(3.5)}`)
      + F('M76 404A124 152 0 0 1 324 404Z', U('dome'), ct(4.5)) + F('M100 380Q118 300 172 272', 'none', 'stroke="#fff" stroke-width="6" opacity=".4" stroke-linecap="round"')
      + F('M164 404L174 262Q200 250 226 262L236 404Z', '#07101f', ct(3.5))
      + G(200, 338, R(-22, -236, 44, 236, U('or'), `rx="6" ${ct(4)}`) + R(-30, -262, 60, 36, U('or'), `rx="7" ${ct(4)}`) + R(-20, -170, 40, 9, '#b87410') + R(-20, -78, 40, 9, '#b87410') + F('M-24 -262H24L30 -280H-30Z', '#bfefff', `${ct(3)} opacity=".9"`), 1, -30)
      + motif([[36, 96], [96, 44], [150, 86], [226, 30]], 3.4) + [[300, 70], [352, 150], [268, 160], [20, 200], [330, 250], [60, 290], [372, 40]].map(([x, y]) => rond(x, y, 3, '#fff', 'opacity=".8"')).join('');
  }
  /* La carte : des milliers de points, le même échec qui revient entouré, puis le compte par cohorte. */
  function carte() {
    const h = des(77); let pts = '';
    for (let i = 0; i < 80; i++) pts += rond(42 + h() * 316, 178 + h() * 272, 2 + h() * 2.6, h() > .8 ? BLEU : '#dfe6ff', `opacity="${(.4 + h() * .5).toFixed(2)}"`);
    return ombre(200, 668, 190, 18)
      + L('M120 600L92 664M280 600L308 664M200 600V664', ENCRE, 13) + L('M120 600L92 664M280 600L308 664M200 600V664', '#8a92c8', 6)
      + R(14, 150, 372, 456, U('met'), `rx="18" ${ct(5)}`) + R(28, 164, 344, 300, U('ecr'), `rx="8" ${ct(3.5)}`)
      + fois(5, (i) => L(`M${86 + i * 57} 170V458`, BLEU, 1, 'opacity=".16"')) + fois(4, (i) => L(`M34 ${222 + i * 58}H366`, BLEU, 1, 'opacity=".16"')) + pts
      + `<ellipse cx="198" cy="318" rx="146" ry="60" fill="${ROU}" opacity=".1" transform="rotate(-22 198 318)"/><ellipse cx="198" cy="318" rx="146" ry="60" fill="none" stroke="${ROU}" stroke-width="3.5" stroke-dasharray="11 8" transform="rotate(-22 198 318)"/>`
      + motif([[86, 368], [138, 322], [190, 344], [240, 290], [284, 306], [312, 258]])
      + [[BLEU, 70], [AMB, 118], [ROU, 256]].map(([c, l], i) => rond(50, 494 + i * 36, 9, c, ct(2.5)) + R(70, 484 + i * 36, 290, 20, '#1b2148', 'rx="7"') + R(70, 484 + i * 36, l, 20, c, 'rx="7"')).join('')
      + F('M34 168H170L80 460H30Z', '#fff', 'opacity=".035"');
  }
  function art() {
    const h = des(313);
    const css = '<style>@media(min-width:1500px) and (max-width:1699px){.tr-r{transform:translate(100px,175px) scale(.75)}.tr-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.tr-r{transform:translate(180px,315px) scale(.55)}.tr-g{transform:translate(0px,315px) scale(.55)}}</style>';
    let loin = '', ville = '';
    for (let x = -20; x < 1600; x += 44 + h() * 30) loin += R(x, 430 - h() * 70, 40 + h() * 26, 240, '#14224e', 'opacity=".55"');
    for (let x = -20; x < 1600;) { const l = 46 + h() * 60, t = 18 + h() * 60; ville += R(x, 125 - t, l, t, '#111a40') + R(x, 125 - t, l, 3, '#33407e'); for (let i = 8; i < l - 10; i += 15) for (let j = 10; j < t - 8; j += 17) if (h() > .78) ville += R(x + i, 125 - t + j, 6, 8, '#ffd98a', 'opacity=".55"'); x += l + 4; }
    /* Le ruban des traces : on n'en lit qu'une sur cinq, tirée au sort et épinglée. */
    const ruban = fois(21, (i) => { const x = 506 + i * 28, pris = i % 5 === 2, y = pris ? 146 : 172; return (pris ? L(`M${x + 11} 178V206`, AMB, 2.5, 'stroke-dasharray="4 5"') + rond(x + 11, 161, 26, AMB, 'opacity=".16"') : '') + R(x, y, 22, 30, pris ? AMB : '#27326a', `rx="4" ${ct(2.5)}`) + R(x + 4, y + 6, 14, 4, pris ? '#8a5a00' : '#5b6aa8', 'rx="2"') + R(x + 4, y + 14, 9, 4, pris ? '#8a5a00' : '#5b6aa8', 'rx="2"') + (pris ? rond(x + 11, y - 2, 5, ROU, ct(2)) : ''); });
    return ciel(css + DEFS() + etoiles(h, 110, 350) + lueur('tr-l1', 1440, 300, 380, 300, '#3f8fd8', .3) + lueur('tr-l2', 150, 520, 380, 300, '#5a4ad8', .24) + loin)
      + sol(ville + R(0, 124, 1600, 136, '#0e1534') + R(0, 122, 1600, 5, '#55649f') + fois(19, (i) => L(`M${i * 90} 127L${800 + (i * 90 - 800) * 1.6} 260`, '#242e62', 1.5)) + L('M0 156H1600M0 210H1600', '#242e62', 1.5) + ombre(800, 210, 330, 9, .5) + R(496, 202, 608, 8, '#55649f', `rx="4" ${ct(2.5)}`) + ruban)
      + gauche(DEFS() + lueur('tr-g0', 190, 380, 230, 300, BLEU, .2) + `<g class="tr-g">${carte()}</g>`)
      + droite(DEFS() + lueur('tr-d0', 210, 300, 230, 300, '#5fcde6', .18) + `<g class="tr-r">${obs()}</g>`)
      + haut(DEFS() + lueur('tr-h', 195, 150, 190, 150, '#3f8fd8', .25) + G(14, 36, carte(), .4) + G(236, 30, obs(), .37));
  }
  DECORS['essai-traces'] = { art, gens: [], fond: 'linear-gradient(#050a1e,#0d1a44 48%,#1d3a6a 76%,#070b1e)' };
})();
