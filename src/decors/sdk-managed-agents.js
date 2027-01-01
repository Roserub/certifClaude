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

  function art() {
    const rideau = (x, l) => F(`M${x} -10H${x + l}V470Q${x + l / 2} 500 ${x} 470Z`, U('velours'), 'opacity=".5"');
    const valance = fois(15, (i) => F(`M${i * 112 - 30} -10h112v14q-56 32-112 0z`, U('velours'), tr(2)) + L(`M${i * 112 - 30} 4q56 32 112 0`, U('or'), 4));
    const plancher = R(0, 172, 1600, 88, U('sol')) + R(0, 170, 1600, 5, U('or')) + fois(19, (i) => L(`M${i * 90} 175L${800 + (i * 90 - 800) * 1.22} 260`, '#3a180c', 2.5, 'opacity=".6"'));
    return ciel(defs() + rideau(-20, 90) + rideau(1530, 90) + faisceauSur(110, 640, 190, '#ffe2a8') + faisceauSur(1322, 560, 210, '#bdefff') + cintres(1150, 1495, 16)
        + [1206, 1438].map((x) => L(`M${x} 27V160`, '#c9b08a', 3) + rond(x, 28, 7, U('or'), tr(2))).join('') + G(1322, 160, nuage()) + valance)
      + sol(plancher + [565, 722, 878, 1035].map(rampe).join(''))
      + gauche(estrade(0, 340, 238) + G(112, 340, manivelle(), 1.1) + G(122, 640, ressort(), 1))
      + droite(`<g class="sdk-m">${G(212, 642, moteur(), 1.18)}</g><style>@media(max-width:1499px){.sdk-m{transform:translate(98px,160px) scale(.75)}}</style>`)
      + haut(cintres(0, 390, 16) + G(98, 140, manivelle(), 0.46) + G(92, 280, ressort(), 0.46) + G(292, 281, moteur(), 0.44)
        + L('M262 27V60M322 27V60', '#c9b08a', 2) + G(292, 76, nuage(), 0.46));
  }
  DECORS['sdk-managed-agents'] = { ...DECORS['sdk-managed-agents'], art, fond: 'linear-gradient(#170a26,#33103a 40%,#5a1a3c 74%,#1c0a14)' };
})();
