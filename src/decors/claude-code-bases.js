(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="ccb-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#ccb-${n})`;
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const mono = 'font-family="monospace"';
  const defs = () => `<defs>${lg('acier', ['#dfe6fb', '#8690bd', '#363c68'], 1, 0)}${lg('caisson', ['#5b5f97', '#33335f', '#1a1836'], 1, 1)}${lg('route', ['#2b2746', '#141126'])}${lg('caisse', ['#8ff0ff', '#2d8fc4', '#123a6a'])}${lg('vitre', ['#d8f6ff', '#3a5c8c', '#121a36'], 1, 1)}${lg('jaune', ['#ffe27a', '#e09a1c', '#8a5208'], 1, 0)}${lg('phare', ['#fff2c0', '#fff2c000'], 1, 0)}</defs>`;
  const COUL = { hook: '#b98bff', deny: '#ff4d6a', ask: '#ffbf3a', allow: '#3fe08c' };
  const ombre = (x, y, rx, ry = 7, o = 0.55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#04030c" opacity="${o}"/>`;
  const signe = (k) => ({ hook: L('M3-14v17a9 9 0 0 1-18 0l5-4', ENCRE, 5.5) + rond(3, -15, 3.5, ENCRE), deny: L('M-10-10l20 20M10-10l-20 20', ENCRE, 6.5), ask: T(0, 11, '?', 32, ENCRE), allow: L('M-12 1l8 9 17-19', ENCRE, 6.5) })[k];
  /* Un feu : optique allumée, visière, le signe de la règle. */
  const feu = (k, x, y, r) => G(x, y, rond(0, 0, r * 1.9, COUL[k], 'opacity=".13"') + rond(0, 0, r + 6, '#0c0a1c', tr(2.5)) + rond(0, 0, r, COUL[k]) + rond(0, 0, r * 0.78, 'none', 'stroke="#fff" stroke-width="2" opacity=".4"') + `<g transform="scale(${(r / 22).toFixed(2)})">${signe(k)}</g>` + L(`M${-r - 8} ${-r * 0.35}Q0 ${-r - 22} ${r + 8} ${-r * 0.35}`, '#262348', 7) + `<ellipse cx="${-r * 0.4}" cy="${-r * 0.55}" rx="${r * 0.28}" ry="${r * 0.14}" fill="#fff" opacity=".65"/>`);
  /* La lisse : blanche à bandes rouges, feu de bout ; « a » la relève. */
  const lisse = (l, a) => G(-14, -58, `<g transform="rotate(${a})">${R(-l, -7, l, 14, '#f4efff', `rx="7" ${tr(2.5)}`)}${fois(Math.floor((l - 16) / 30), (i) => F(`M${-l + 14 + i * 30} -6h13l-8 12h-13z`, '#e8324f'))}${R(-l + 6, -5, l - 12, 3, '#fff', 'opacity=".7"')}${rond(-l, 0, 6, '#ff4d6a', tr(2))}</g>${rond(0, 0, 11, U('acier'), tr(3))}`);
  /* Un poste de contrôle, posé sur sa base en (0,0) : haut de 158. */
  const poste = (k, ouvert, l = 112, nu = false) => lueur('ccb-g' + k, -20, 0, 100, 17, COUL[k], 0.5) + ombre(0, 2, 44)
    + R(-36, -10, 72, 12, U('acier'), `rx="3" ${tr(2.5)}`) + R(-24, -74, 48, 66, U('jaune'), `rx="6" ${tr(3)}`) + F('M24-68l9 6v52h-9z', '#6a3e06', tr(2)) + fois(3, (i) => L(`M-14 ${-34 + i * 7}h28`, '#6a3e06', 2.5))
    + (nu ? '' : R(-6, -104, 12, 32, U('acier'), tr(2)) + R(-31, -158, 62, 60, U('caisson'), `rx="14" ${tr(3)}`) + L('M-24-150h46', '#b8bdf0', 2.5, 'opacity=".5"') + feu(k, 0, -128, 20))
    + lisse(l, ouvert ? 52 : 0)
    + (nu ? '' : R(14, -50, 74, 30, '#0f0d22', `rx="7" stroke="${COUL[k]}" stroke-width="3"`) + T(51, -29, k, 20, COUL[k], mono));
  /* La commande : un véhicule qui porte son appel d'outil sur le toit. */
  const auto = () => ombre(106, 2, 116, 10) + F('M196-40L330-62V6L196-28z', U('phare'), 'opacity=".28"')
    + F('M2-22Q0-52 24-56L52-60Q74-90 108-90H134Q156-88 178-58L202-52Q216-46 214-24L212-16H4Z', U('caisse'), tr(3.5))
    + F('M64-60Q80-82 106-82V-60ZM114-82H134Q150-80 164-60H114Z', U('vitre'), tr(2.5)) + L('M14-40H200', '#d8fbff', 2.5, 'opacity=".7"') + L('M110-58V-22M122-46h12', ENCRE, 2.5)
    + [48, 164].map((x) => rond(x, -16, 23, '#0c0a1c', tr(3)) + rond(x, -16, 12, U('acier'), tr(2)) + fois(5, (i) => L(`M${x} -16v-10`, '#262348', 3, `transform="rotate(${i * 72} ${x} -16)"`)) + rond(x, -16, 4, '#262348')).join('')
    + F('M204-46q10 4 9 14h-14z', '#fff4c2', tr(2)) + R(2, -44, 8, 14, '#ff4d6a', `rx="2" ${tr(1.5)}`)
    + L('M76-90v-10M136-90v-10', '#8690bd', 5) + R(34, -138, 148, 40, '#071a1c', `rx="8" stroke="#6ff0c8" stroke-width="3"`) + T(108, -112, '$ npm test', 20, '#9dffe0', mono);
  /* Le portique à droite : l'ordre dans lequel les contrôles sont passés. */
  const portique = () => {
    const mat = (x) => ombre(x, 630, 26) + R(x - 9, 60, 18, 568, U('acier'), tr(3)) + fois(13, (i) => L(`M${x - 7} ${90 + i * 40}l14 22`, '#2a2d55', 2.5)) + R(x - 20, 612, 40, 18, U('acier'), `rx="3" ${tr(3)}`);
    let p = mat(36) + mat(372) + R(22, 42, 364, 24, U('acier'), `rx="6" ${tr(3)}`) + fois(8, (i) => L(`M${34 + i * 44} 64l22-20 22 20`, '#2a2d55', 2.5))
      + R(70, 76, 268, 300, '#12284a', `rx="18" stroke="#eaf0ff" stroke-width="6"`) + R(78, 84, 252, 284, 'none', `rx="12" ${tr(2)}`) + L('M120 66v10M288 66v10', '#eaf0ff', 7);
    ['hook', 'deny', 'ask', 'allow'].forEach((k, i) => {
      const y = 122 + i * 69;
      p += feu(k, 128, y, 21) + T(236, y + 12, k, 36, '#f2f5ff', mono) + (i < 3 ? L(`M128 ${y + 33}v7m-7-5l7 8 7-8`, '#eaf0ff', 3.5) : '');
    });
    return p + [36, 372].map((x) => rond(x, 30, 11, '#ffbf3a', tr(2.5)) + rond(x, 30, 24, '#ffbf3a', 'opacity=".18"')).join('');
  };
  /* Le panneau à messages, en haut à droite : le code qui bloque. */
  const message = () => lueur('ccb-m', 1310, 140, 230, 130, '#ff9a2e', 0.2) + L('M1620 62H1170', '#8690bd', 12) + L('M1620 34L1430 62', U('acier'), 5) + L('M1200 62v24M1420 62v24', '#8690bd', 9)
    + R(1150, 84, 320, 150, U('caisson'), `rx="16" ${tr(5)}`) + R(1164, 98, 292, 122, '#0a0712', `rx="8" ${tr(2)}`)
    + fois(28, (i) => fois(11, (j) => rond(1172 + i * 10.2, 106 + j * 10.4, 1.6, '#3a2418')))
    + T(1310, 148, '&gt; claude -p', 30, '#ffbf3a', mono) + T(1310, 198, 'exit 2 ✕', 38, '#ff5a72', mono)
    + [1164, 1456].map((x) => rond(x, 84, 9, '#ffbf3a', tr(2.5))).join('');
  /* Le premier contrôle, à gauche : le hook, un portique qui scanne la commande avant toute règle. */
  const scanner = () => lueur('ccb-sc', 124, 390, 170, 220, COUL.hook, 0.2)
    + F('M48 298H200L236 628H10Z', COUL.hook, 'opacity=".12"')
    + [14, 214].map((x) => ombre(x + 6, 630, 22) + R(x, 250, 14, 378, U('acier'), tr(3)) + fois(9, (i) => L(`M${x + 2} ${304 + i * 34}l10 16`, '#2a2d55', 2.5)) + R(x - 8, 614, 30, 14, U('acier'), `rx="3" ${tr(3)}`)).join('')
    + R(4, 196, 234, 96, U('caisson'), `rx="20" ${tr(4)}`) + L('M22 206h196', '#b8bdf0', 3, 'opacity=".5"') + feu('hook', 56, 246, 29) + T(158, 259, 'hook', 40, COUL.hook, mono)
    + [40, 120, 200].map((x) => rond(x, 186, 9, '#ffbf3a', tr(2.5)) + rond(x, 186, 20, '#ffbf3a', 'opacity=".18"')).join('')
    + R(38, 288, 166, 12, COUL.hook, `rx="5" ${tr(3)}`) + [60, 92, 124, 156, 188].map((x) => L(`M${x - 6} 306L${x - 18} 500`, '#e4d2ff', 2, 'opacity=".4"')).join('');
  function art() {
    const h = des(31);
    let ville = '';
    for (let x = -20; x < 1620;) { const l = 40 + h() * 80, t = 30 + h() * 110; ville += R(x, 545 - t, l, t + 95, '#231c4a') + fois(4, () => R(x + 6 + h() * (l - 16), 553 - t + h() * t, 5, 7, '#ffcf7a', 'opacity=".5"')); x += l + 5; }
    const route = R(0, 158, 1600, 102, U('route')) + R(0, 158, 1600, 4, '#7a74b8') + fois(15, (i) => R(i * 112 + 20, 222, 58, 6, '#e8e4ff', 'rx="3" opacity=".55"')) + R(0, 246, 1600, 3, '#ffbf3a', 'opacity=".5"');
    const glissiere = R(0, 142, 1600, 7, '#5a558c') + fois(22, (i) => R(i * 76 + 10, 142, 6, 18, '#433e70'));
    return ciel(defs() + etoiles(h, 120, 380) + G(1030, 110, lueur('ccb-lune', 60, 60, 90, 90, '#cfd8ff', 0.4) + rond(60, 60, 24, '#eef0ff') + rond(70, 52, 21, '#121236')) + `<g opacity=".8">${ville}</g>` + lueur('ccb-h', 800, 545, 900, 130, '#c2568a', 0.28) + message())
      + sol(glissiere + route + [[640, 'deny'], [968, 'ask']].map(([x, k]) => G(x, 203, poste(k, false), 0.9)).join(''))
      + gauche(scanner() + G(8, 628, auto(), 0.92) + G(306, 628, poste('hook', false, 62, true), 0.95))
      + droite(`<g class="ccb-d">${portique()}${G(262, 628, poste('allow', true), 1.15)}</g><style>@media(max-width:1499px){.ccb-d{transform:translate(148px,238px) scale(.62)}}</style>`)
      + haut(lueur('ccb-t', 195, 150, 200, 140, '#8a78ff', 0.25)
        + R(20, 44, 11, 222, U('acier'), tr(2.5)) + R(359, 44, 11, 222, U('acier'), tr(2.5)) + R(8, 30, 374, 104, '#12284a', `rx="14" stroke="#eaf0ff" stroke-width="4"`)
        + ['hook', 'deny', 'ask', 'allow'].map((k, i) => feu(k, 55 + i * 93, 74, 22) + T(55 + i * 93, 122, k, 19, '#f2f5ff', mono) + (i < 3 ? L(`M${93 + i * 93} 74h16m-6-7l8 7-8 7`, '#eaf0ff', 3.5) : '')).join('')
        + R(0, 252, 390, 30, U('route'), 'rx="6"') + R(0, 252, 390, 3, '#7a74b8') + fois(6, (i) => R(16 + i * 66, 271, 34, 4, '#e8e4ff', 'opacity=".5"'))
        + G(34, 262, auto(), 0.82) + G(310, 264, poste('hook', false, 78), 0.76));
  }
  DECORS['claude-code-bases'] = { ...DECORS['claude-code-bases'], art, fond: 'linear-gradient(#080a24,#17133c 42%,#3a2259 70%,#0e0b20)' };
})();
