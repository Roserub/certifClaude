(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="sdk-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#sdk-${n})`;
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const defs = () => `<defs>${lg('or', ['#fff1b8', '#e0a32e', '#7c4c10'], 1, 1)}${lg('azur', ['#d8fbff', '#45c6e6', '#135f8c'], 1, 1)}${lg('bois', ['#b4653a', '#74341c', '#3a180c'], 1, 1)}${lg('acier', ['#d7dcf0', '#767ea6', '#2c3054'], 1, 1)}${lg('nuit', ['#33224e', '#150c2a'])}${lg('velours', ['#d2264c', '#7d0e30', '#c01f45', '#55061f'], 1, 0)}${lg('nuage', ['#ffffff', '#c9eefa', '#7fb6d6'])}${lg('sol', ['#a65f36', '#5b2a1a'])}</defs>`;
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0c0312" opacity=".5"/>`;
  const vis = (x, y) => rond(x, y, 3.5, U('or'), tr(1.2));

  /* La boucle : un anneau fléché portant Claude et trois outils. « m » : sa matière. */
  const boucle = (m, r = 80) => {
    const pt = (a, d = r) => [Math.sin(a * Math.PI / 180) * d, -Math.cos(a * Math.PI / 180) * d];
    const noeud = (a, signe, claude) => { const [x, y] = pt(a); return G(x, y, rond(3, 4, 22, '#0c0312', 'opacity=".4"') + rond(0, 0, 22, U(m), tr(3)) + rond(0, 0, 16, claude ? '#cf5b35' : U('nuit'), tr(1.5)) + signe + L('M-17-7Q-13-18-2-19', '#fff', 2.5, 'opacity=".7"')); };
    return rond(0, 0, r, 'none', `stroke="${ENCRE}" stroke-width="19"`) + rond(0, 0, r, 'none', `stroke="${U(m)}" stroke-width="13"`) + L(`M${pt(285, r + 3)}A${r + 3} ${r + 3} 0 0 1 ${pt(345, r + 3)}`, '#fff', 2.5, 'opacity=".7"')
      + [78, 198, 318].map((a) => { const [x, y] = pt(a); return G(x, y, F('M-13-13L15 0-13 13z', U(m), tr(3)), 1, a); }).join('')
      + noeud(0, fois(4, (i) => L('M0-10V10', '#fff3dc', 3.5, `transform="rotate(${i * 45})"`)), true)
      + noeud(120, L('M-9-7l7 7-7 7M1 8h9', '#ffe49a', 3.2))
      + noeud(240, rond(-2, -2, 6.5, 'none', 'stroke="#ffe49a" stroke-width="3"') + L('M3 3l7 7', '#ffe49a', 3.5));
  };
  const plaque = (n, nom, l = 150) => R(-l / 2, -38, l, 34, U('or'), `rx="7" ${tr(3)}`) + rond(-l / 2 + 19, -21, 12, U('nuit'), tr(1.5)) + T(-l / 2 + 19, -15, n, 17, '#fff1b8') + T(13, -14, nom, 19, ENCRE) + vis(l / 2 - 9, -21);

  /* 1 : la Messages API. Rien ne tourne sans ta main : une manivelle. */
  const manivelle = () => ombre(0, 2, 92) + F('M-48-40L-16-170H16L48-40Z', U('bois'), tr(4)) + G(0, -170, boucle('or'))
    + R(-84, -46, 168, 46, U('bois'), `rx="8" ${tr(4)}`) + G(0, 2, plaque(1, 'API'))
    + G(0, -170, rond(0, 0, 25, U('or'), tr(3)) + fois(8, (i) => R(-4, -31, 8, 9, U('or'), `${tr(1.5)} transform="rotate(${i * 45})"`)) + L('M0 0L34-34', ENCRE, 15) + L('M0 0L34-34', U('acier'), 9) + rond(0, 0, 9, U('acier'), tr(2.5))
      + R(28, -43, 40, 18, U('bois'), `rx="9" ${tr(3)}`) + rond(34, -34, 7, U('acier'), tr(2)));
  /* 2 : le tool runner. La même boucle, remontée par une aide : ressort et clé. */
  const ressort = () => {
    let sp = 'M0 0'; for (let k = 1; k <= 66; k++) { const a = k / 3.4, d = k * 0.5; sp += `L${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`; }
    return ombre(0, 2, 98) + R(-16, -96, 32, 56, U('acier'), tr(3)) + G(0, -170, boucle('or'))
      + G(0, -170, rond(0, 0, 40, U('or'), tr(4)) + rond(0, 0, 33, '#221336') + L(sp, '#ffd96b', 2.6) + rond(0, 0, 7, U('acier'), tr(2)))
      + R(-84, -58, 168, 58, U('bois'), `rx="12" ${tr(4)}`) + G(0, -6, plaque(2, 'runner'))
      + G(84, -34, R(0, -7, 20, 14, U('acier'), tr(2.5)) + F('M18 0C14-34 50-36 44-6Q42 0 44 6C50 36 14 34 18 0Z', U('or'), tr(3.5)) + `<ellipse cx="32" cy="-16" rx="6" ry="8" fill="#3a180c"/><ellipse cx="32" cy="16" rx="6" ry="8" fill="#3a180c"/>`);
  };
  /* 3 : l'Agent SDK. La machine complète, avec son harnais, que tu héberges dans tes pods. */
  const moteur = () => ombre(0, 2, 128, 13)
    + L('M-40-282Q-40-300-20-300H20Q40-300 40-282', ENCRE, 15) + L('M-40-282Q-40-300-20-300H20Q40-300 40-282', U('acier'), 9)
    + R(-108, -280, 216, 268, U('acier'), `rx="22" ${tr(5)}`) + R(-94, -266, 188, 192, U('nuit'), `rx="14" ${tr(3)}`)
    + lueur('sdk-mo', 0, -170, 94, 94, '#ffb347', 0.28) + G(0, -170, boucle('or', 66))
    + G(-68, -96, rond(0, 0, 21, U('or'), tr(3)) + fois(6, (i) => L('M0 0V-15', ENCRE, 3, `transform="rotate(${i * 60})"`)) + rond(0, 0, 6, U('acier'), tr(2)))
    + G(0, -170, rond(0, 0, 24, U('or'), tr(3)) + rond(0, 0, 9, U('acier'), tr(2.5)))
    + [-94, 94].map((x) => fois(4, (i) => vis(x + (x < 0 ? -7 : 7), -248 + i * 56))).join('')
    + R(34, -108, 48, 24, '#221336', `rx="5" ${tr(2)}`) + fois(3, (i) => rond(44 + i * 14, -96, 4.5, ['#5cf0a8', '#ffd96b', '#ff6f8f'][i]))
    + R(-108, -66, 216, 54, U('bois'), tr(4)) + G(0, -19, plaque(3, 'SDK', 160))
    + [-82, 82].map((x) => R(x - 18, -12, 36, 14, ENCRE, 'rx="4"')).join('');
  /* 4 : Managed Agents. La boucle est chez Anthropic : tenue dans les cintres, sous un nuage. */
  const nuage = () => {
    const c = 'M-118 6a34 34 0 0 1 8-66a46 46 0 0 1 68-34a56 56 0 0 1 96 6a42 42 0 0 1 58 40a28 28 0 0 1-8 54z';
    return lueur('sdk-nu', 0, 40, 200, 190, '#6fd8ff', 0.32) + G(0, 128, boucle('azur', 82) + fois(3, (i) => F(`M-27 ${18 - i * 18}v12a27 8 0 0 0 54 0v-12z`, U('azur'), tr(2.5)) + `<ellipse cy="${18 - i * 18}" rx="27" ry="8" fill="#d8fbff" ${tr(2.5)}/>`))
      + [-58, 58].map((x) => L(`M${x} -10V${128 - 58}`, '#e8d6b0', 4) + rond(x, 128 - 58, 6, U('or'), tr(2))).join('')
      + F(c, U('nuage'), tr(4)) + L('M-104-52a40 40 0 0 1 56-34M-30-104a48 48 0 0 1 62-6', '#fff', 5, 'opacity=".9"')
      + R(-84, -36, 168, 34, U('nuit'), `rx="8" stroke="${U('or')}" stroke-width="3"`) + rond(-64, -19, 12, U('azur'), tr(1.5)) + T(-64, -13, 4, 17, ENCRE) + T(15, -12, 'Managed', 20, '#d8fbff');
  };
  const cintres = (x0, x1, y) => R(x0, y, x1 - x0, 11, U('acier'), `rx="5" ${tr(2.5)}`);
  const faisceauSur = (x, y, l, c) => F(`M${x - 20} -20H${x + 20}L${x + l} ${y}H${x - l}Z`, c, 'opacity=".07"');
  const estrade = (x, y, l) => R(x, y, l, 16, U('bois'), `rx="4" ${tr(3)}`) + R(x, y, l, 4, U('or')) + [x + 24, x + l - 40].map((a) => F(`M${a} ${y + 16}h14l-2 10q-14 4-22 24h-4z`, U('or'), tr(2))).join('');
  const rampe = (x) => lueur('sdk-r' + x, x, 196, 58, 46, '#ffd787', 0.55) + F(`M${x - 30} 212q2-30 30-30t30 30z`, U('or'), tr(3)) + fois(5, (i) => L(`M${x} 212L${x - 24 + i * 12} ${i % 4 ? (i === 2 ? 184 : 188) : 198}`, '#7c4c10', 2)) + rond(x, 188, 6, '#fff6d6');

/* Le signe du bâtiment : la main, la croix et ses fils, le petit robot dans son castelet. Base en (0,0), centré en x = 0. */
  const marionnette = () => {
    const main = F('M-52-634H52V-590L66-546Q70-526 52-524H-48Q-66-528-62-548L-52-590Z', '#ffefc0', tr(4.5)) + L('M-30-526v-34M-6-526v-40M18-526v-38M42-526v-30', '#b9824e', 4) + R(-56, -640, 112, 22, '#cf5b35', `rx="6" ${tr(3.5)}`);
    const fil = (x0, y0, x1, y1) => L(`M${x0} ${y0}L${x1} ${y1}`, ENCRE, 5) + L(`M${x0} ${y0}L${x1} ${y1}`, '#ffe49a', 2.6);
    const barre = (d) => L(d, ENCRE, 22) + L(d, '#ff9f45', 15);
    const pan = (k) => F(`M${k * 152}-420H${k * 78}Q${k * 96}-240 ${k * 142}-52H${k * 152}Z`, '#ff7fa8', tr(3.5)) + L(`M${k * 128}-412Q${k * 124}-240 ${k * 146}-70`, '#c23b70', 4);
    const membre = (d) => L(d, ENCRE, 23) + L(d, '#6ff4ff', 15);
    return ombre(0, 2, 184, 12)
      /* le castelet */
      + R(-172, -452, 344, 430, '#ff8fb8', `rx="20" ${tr(5)}`) + R(-164, -444, 328, 414, 'none', 'rx="15" stroke="#ffd0e2" stroke-width="4"') + R(-152, -430, 304, 384, '#120a1c', tr(3.5))
      + F('M-46-430H46L126-48H-126Z', '#fff0c0', 'opacity=".1"') + pan(-1) + pan(1) + R(-152, -430, 304, 24, U('velours'), tr(2.5))
      + R(-180, -52, 360, 34, U('bois'), `rx="7" ${tr(4)}`) + R(-180, -52, 360, 7, U('or')) + [-132, 100].map((x) => F(`M${x}-18h32l-6 20h-20z`, U('or'), tr(2.5))).join('')
      /* la main et la croix */
      + main + barre('M-122-505H122') + barre('M-52-482L52-530') + [-112, 0, 112].map((x) => rond(x, -505, 7, '#ffefc0', tr(2.5))).join('')
      /* le robot */
      + fil(-112, -505, -92, -182) + fil(112, -505, 94, -224) + fil(0, -505, 0, -332)
      + membre('M-22-132L-36-68M22-132L40-70') + membre('M-40-212L-92-182') + membre('M40-212L94-224')
      + L('M0-310v-20', ENCRE, 8) + rond(0, -332, 11, '#ff8fb8', tr(3))
      + R(-62, -312, 124, 92, '#6ff4ff', `rx="20" ${tr(4.5)}`) + R(-46, -292, 92, 52, '#0d0818', 'rx="14"') + [-20, 20].map((x) => rond(x, -266, 11, '#ffe95a')).join('')
      + R(-46, -222, 92, 94, '#6ff4ff', `rx="14" ${tr(4.5)}`) + F('M0-204l10 21 23 3-17 16 5 23-21-12-21 12 5-23-17-16 23-3z', '#ffe95a', tr(3));
  };
  function art() {
    const rideau = (x, l) => F(`M${x} -10H${x + l}V470Q${x + l / 2} 500 ${x} 470Z`, U('velours'), 'opacity=".5"');
    const valance = fois(15, (i) => F(`M${i * 112 - 30} -10h112v14q-56 32-112 0z`, U('velours'), tr(2)) + L(`M${i * 112 - 30} 4q56 32 112 0`, U('or'), 4));
    const plancher = R(0, 172, 1600, 88, U('sol')) + R(0, 170, 1600, 5, U('or')) + L(fois(19, (i) => `M${i * 90} 175L${800 + (i * 90 - 800) * 1.22} 260`), '#3a180c', 2.5, 'opacity=".6"');
    return ciel(defs() + rideau(-20, 90) + rideau(1530, 90) + faisceauSur(110, 640, 190, '#ffe2a8') + faisceauSur(1322, 560, 210, '#bdefff') + valance)
      + sol(plancher)
      + gauche(estrade(2, 402, 396) + G(104, 402, manivelle(), 0.82) + G(284, 402, ressort(), 0.82)
        + estrade(2, 668, 396) + G(104, 668, moteur(), 0.72)
        + L('M256 400V420M342 400V420', '#c9b08a', 3) + G(298, 490, nuage(), 0.72))
      + droite(`<g class="sdk-m">${G(200, 672, marionnette(), 1.04)}</g><style></style>`)
      + haut(cintres(0, 390, 12) + G(195, 284, marionnette(), 0.41) + G(58, 140, manivelle(), 0.42) + G(52, 282, ressort(), 0.42) + G(328, 283, moteur(), 0.37)
        + G(330, 74, nuage(), 0.42));
  }
  DECORS['sdk-managed-agents'] = { ...DECORS['sdk-managed-agents'], art, fond: 'linear-gradient(#170a26,#33103a 40%,#5a1a3c 74%,#1c0a14)' };
})();
