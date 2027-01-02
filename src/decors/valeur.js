/* Choisir par la valeur : on est dans la salle des pesées d'un comptoir. La grande balance de laiton sous sa lampe, où les pièces l'emportent
   sur le poids de fonte ; le tableau où trois options sont comparées, coût contre valeur ; les registres dans les niches du mur. Rien ne bouge. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  /* Chaque calque a ses propres dégradés (k) : un calque caché n'emporte pas ceux des autres. */
  let k = 'c';
  const U = (id) => `url(#va${k}-${id})`;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="va${k}-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((v, i) => `<stop offset="${+(i / (c.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const defs = () => `<defs>${lg('lai', ['#8a5416', '#ffe9a6', '#e0a23a', '#7a4712'], 1, 0)}${lg('or', ['#fff3b8', '#f0b030', '#a86a12'], 1, 0)}${lg('bois', ['#9a6038', '#4a261a'])}${lg('plat', ['#c98a50', '#8a5430'])}${lg('cone', ['#ffd98a66', '#ffd98a00'])}${lg('sol', ['#553024', '#24100f'])}${lg('email', ['#3f9f86', '#14473c'])}${lg('noir', ['#fff', '#fff', '#000'])}</defs>`;
  const couche = (nom, fn) => { k = nom; return defs() + fn(); };
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const ROU = '#ff4d6d', OR = '#e0a23a', CHAUD = '#ffcf7a';
  const ombre = (x, y, rx, ry = 13) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0a0306" opacity=".55"/>`;
  const pile = (x, y, n, r = 22) => fois(n, (i) => `<ellipse cx="${x}" cy="${y - i * r * 0.3}" rx="${r}" ry="${r * 0.32}" fill="${U('or')}" ${ct(2.5)}/>`) + `<ellipse cx="${x - r * 0.2}" cy="${y - (n - 1) * r * 0.3 - 1}" rx="${r * 0.45}" ry="${r * 0.12}" fill="#fff" opacity=".6"/>`;
  /* Un poids de laiton, avec son bouton. */
  const poids = (x, y, s) => G(x, y, F('M-17 0L-14 -30H14L17 0Z', U('lai'), ct(3.5)) + R(-5, -41, 10, 12, U('lai'), ct(3)) + rond(0, -43, 7, U('lai'), ct(3)) + L('M-9 -9H9', '#7a4712', 2.5), s);

  /* La suspension au-dessus de la balance : sa chaîne monte jusqu'au plafond, son cône de lumière tombe sur le comptoir. */
  function lampe(haut0 = -900) {
    return L(`M200 ${haut0}V50`, ENCRE, 7) + L(`M200 ${haut0}V50`, OR, 3, 'stroke-dasharray="7 5"')
      + F('M140 120L-6 700H406L260 120Z', U('cone')) + lueur(`va${k}-la`, 200, 130, 210, 150, CHAUD, 0.6)
      + F('M130 116Q138 52 200 46Q262 52 270 116Z', U('email'), ct(4)) + L('M150 104Q158 66 194 58', '#bff3e0', 4, 'opacity=".5"')
      + R(124, 110, 152, 12, U('lai'), `rx="5" ${ct(3.5)}`) + R(190, 38, 20, 12, U('lai'), `rx="3" ${ct(3)}`) + `<ellipse cx="200" cy="123" rx="46" ry="6" fill="#fff6d8"/>`;
  }
  /* La grande balance sur le comptoir : le fléau penche du côté des pièces. */
  function balance() {
    const plateau = (corps) => L('M0 0L-46 170M0 0L46 170', ENCRE, 6) + L('M0 0L-46 170M0 0L46 170', '#ffe9a6', 2.6) + `<ellipse cy="170" rx="52" ry="10" fill="#ffe9a6" ${ct(3)}/>` + corps
      + F('M-52 170Q0 186 52 170Q46 212 0 212Q-46 212 -52 170Z', U('lai'), ct(4)) + L('M-34 188Q-22 203 -4 205', '#fff', 3, 'opacity=".5"') + rond(0, 0, 9, U('lai'), ct(3));
    const fonte = F('M-24 172L-17 126H17L24 172Z', '#443e74', ct(3.5)) + L('M-8 126V114H8V126', ENCRE, 9) + L('M-8 126V114H8V126', '#6a64a0', 4) + R(-10, 144, 20, 7, ROU, 'rx="3"') + L('M-14 134L-17 164', '#9a94d0', 3, 'opacity=".6"');
    const fleau = R(-136, -11, 272, 22, U('or'), `rx="11" ${ct(4)}`) + L('M-120 -4H120', '#fff', 3, 'opacity=".6"') + fois(9, (i) => L(`M${-96 + i * 24} 1V8`, '#7a4712', 2.5));
    const tiroir = (x) => R(x, 618, 104, 62, '#6a3a24', `rx="6" ${ct(3)}`) + R(x + 6, 624, 92, 50, 'none', 'rx="4" stroke="#3a1c12" stroke-width="2.5"') + rond(x + 52, 649, 7, U('lai'), ct(2.5));
    return ombre(200, 694, 200, 10)
      + R(14, 596, 372, 100, U('bois'), ct(4)) + fois(3, (i) => tiroir(30 + i * 118)) + R(4, 576, 392, 24, U('plat'), `rx="5" ${ct(4)}`) + L('M14 582H386', '#ffd9a0', 2.5, 'opacity=".5"')
      + poids(52, 576, 1.15) + poids(90, 576, 0.85) + poids(118, 576, 0.62) + pile(334, 571, 4, 19) + pile(366, 573, 2, 15)
      + ombre(200, 578, 84, 6) + R(128, 550, 144, 26, U('lai'), `rx="7" ${ct(4)}`) + R(152, 530, 96, 22, U('lai'), `rx="6" ${ct(4)}`) + F('M178 532L187 262H213L222 532Z', U('lai'), ct(4))
      + R(176, 430, 48, 14, U('lai'), `rx="6" ${ct(3)}`) + R(180, 300, 40, 14, U('lai'), `rx="5" ${ct(3)}`) + F('M190 224L200 180L210 224Z', U('lai'), ct(3)) + rond(200, 178, 8, U('lai'), ct(3))
      + G(76, 223, plateau(fonte)) + G(324, 257, lueur(`va${k}-pl`, 0, 140, 90, 80, CHAUD, 0.7) + plateau(pile(0, 167, 7, 24)))
      + G(200, 240, fleau, 1, 8) + rond(200, 240, 25, U('lai'), ct(4)) + rond(200, 240, 9, ENCRE) + rond(194, 233, 4, '#fff', 'opacity=".7"');
  }
  /* Le tableau des options : pour chacune, ce qu'elle coûte (rouge) et ce qu'elle rapporte (or). A est écartée, C est retenue. */
  function tableau() {
    const rang = (i, lettre, cout, valeur, fond) => { const y = 224 + i * 102; return R(64, y, 272, 88, fond, `rx="8" ${ct(3)}`) + T(94, y + 59, lettre, 42, ENCRE) + R(128, y + 22, 192, 16, '#2a143022', 'rx="8"') + R(128, y + 22, cout, 16, ROU, 'rx="8"') + R(128, y + 52, 192, 16, '#2a143022', 'rx="8"') + R(128, y + 52, valeur, 16, OR, 'rx="8"'); };
    return ombre(200, 690, 170)
      + L('M98 540L70 688M302 540L330 688M200 540V664', ENCRE, 19) + L('M98 540L70 688M302 540L330 688M200 540V664', U('bois'), 12)
      + lueur(`va${k}-pi`, 214, 660, 130, 60, CHAUD, 0.5) + pile(168, 686, 3, 20) + pile(214, 684, 6, 22) + pile(258, 688, 2, 18)
      + R(36, 196, 328, 350, U('bois'), `rx="12" ${ct(5)}`) + R(52, 212, 296, 318, '#1d1530', `rx="6" ${ct(3)}`) + L('M44 204H356', '#ffd9a0', 2.5, 'opacity=".4"')
      + `<g opacity=".6">${rang(0, 'A', 176, 52, '#b9aecf')}</g>` + L('M74 296L326 240', ROU, 5) + rang(1, 'B', 96, 84, '#efe6ff')
      + lueur(`va${k}-c`, 200, 472, 210, 90, CHAUD, 0.55) + R(58, 422, 284, 100, 'none', `rx="12" stroke="${CHAUD}" stroke-width="4"`) + rang(2, 'C', 62, 168, '#fff3c8')
      + rond(336, 428, 19, '#3ddc97', ct(4)) + L('M327 428l7 7 11-14', ENCRE, 5) + R(150, 540, 100, 12, U('plat'), `rx="4" ${ct(3)}`);
  }
  /* Le mur du fond : des niches en arc où dorment les registres, qui se perdent dans l'ombre vers le bas. */
  function mur() {
    const h = des(77), TEINTES = ['#6a3a4a', '#7a4a2a', '#4a3a6a', '#8a5a2a', '#5a2a30'];
    const niche = (x) => F(`M${x} 640V250Q${x} 150 ${x + 95} 150Q${x + 190} 150 ${x + 190} 250V640Z`, '#12081a', 'opacity=".5"') + L(`M${x} 640V250Q${x} 150 ${x + 95} 150Q${x + 190} 150 ${x + 190} 250V640`, '#c98a26', 3, 'opacity=".28"')
      + fois(3, (j) => { const y = 318 + j * 112; let s = R(x + 6, y, 178, 8, '#6a3a24', 'opacity=".7"'); for (let a = x + 16; a < x + 160;) { const l = 10 + h() * 14, t = 44 + h() * 34; if (h() > 0.22) s += R(a, y - t, l, t, TEINTES[Math.floor(h() * 5)], 'rx="2" opacity=".5"') + R(a + 2, y - t + 8, l - 4, 3, OR, 'opacity=".35"'); a += l + 3; } return s; });
    return `<mask id="va${k}-m"><rect width="1600" height="640" fill="${U('noir')}"/></mask><g mask="url(#va${k}-m)">` + lueur(`va${k}-z`, 1320, 120, 680, 480, '#ffb45a', 0.26)
      + fois(7, (i) => niche(i * 250 - 90)) + '</g>';
  }
  function plancher() {
    const socle = (x, n, vif) => (vif ? lueur(`va${k}-v`, x, 150, 90, 70, CHAUD, 0.6) : '') + ombre(x, 196, 40, 7) + F(`M${x - 30} 194L${x - 24} 164H${x + 24}L${x + 30} 194Z`, U('bois'), ct(3.5)) + R(x - 28, 158, 56, 10, U('plat'), `rx="3" ${ct(3)}`) + `<g${vif ? '' : ' opacity=".7"'}>${pile(x, 155, n, 20)}</g>`;
    return R(0, 40, 1600, 220, U('sol')) + fois(21, (i) => L(`M${i * 80} 44L${800 + (i * 80 - 800) * 1.7} 260`, '#2a120c', 2, 'opacity=".7"')) + L('M0 92H1600M0 160H1600', '#2a120c', 1.5, 'opacity=".6"')
      + R(0, 20, 1600, 22, U('bois'), ct(3)) + R(0, 23, 1600, 3, '#ffd9a0', 'opacity=".35"')
      + lueur(`va${k}-s1`, 1330, 150, 420, 120, CHAUD, 0.3) + lueur(`va${k}-s2`, 260, 150, 380, 110, CHAUD, 0.18)
      + G(0, -58, socle(640, 3) + socle(720, 5) + socle(880, 4) + socle(960, 6) + socle(800, 9, 1));
  }
  const art = () => ciel(couche('c', mur))
    + sol(couche('s', plancher))
    + gauche(couche('g', tableau))
    + droite(couche('d', () => lampe() + balance()))
    + haut(couche('h', () => G(222, 12, lampe(-60) + balance(), 0.4) + G(16, 18, tableau(), 0.39)));
  DECORS['valeur'] = { art, gens: [], fond: 'linear-gradient(#150a1c,#2a1230 34%,#4a2230 calc(var(--pli) - 110px),#24100f calc(var(--pli) + 90px),#170a0c)' };
})();
