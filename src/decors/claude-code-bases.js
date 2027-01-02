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
  /* Le signe du bâtiment : la guérite, son feu à deux lampes sur le toit et sa barrière levée. Base en (0,0) dans la colonne droite. */
  const guerite = () => {
    const optique = (y, c) => rond(0, y, 52, c, 'opacity=".2"') + rond(0, y, 36, c, tr(3)) + `<ellipse cx="-12" cy="${y - 15}" rx="12" ry="7" fill="#fff" opacity=".7"/>`;
    return lueur('ccb-gu', 190, -230, 220, 280, '#ff9ab8', 0.18) + ombre(190, 2, 190, 11)
      /* le feu */
      + R(137, -390, 16, 50, '#8a5aa8', tr(3)) + R(85, -566, 120, 184, '#0c0a1c', `rx="26" stroke="#f2dcff" stroke-width="8"`) + G(145, 0, optique(-522, '#ff8fb8') + optique(-430, '#7ff4ff'))
      /* la guérite et son gardien */
      + R(46, -332, 198, 326, '#ef8f94', tr(4.5)) + F('M244-332l18 12v308l-18 6z', '#a8506e', tr(3.5)) + R(26, -356, 240, 28, '#9a4aa6', `rx="6" ${tr(4)}`) + L('M34-350h222', '#f2dcff', 3, 'opacity=".6"')
      + fois(3, (i) => R(70 + i * 54, -310, 40, 44, '#fff0b8', `rx="4" stroke="#6a2f5c" stroke-width="5"`))
      + R(68, -250, 154, 110, '#fff6c8', `rx="12" stroke="#6a2f5c" stroke-width="8"`) + L('M145-246v102', '#6a2f5c', 5)
      + F('M86-144V-198Q86-222 108-222T130-198V-144Z', '#140c20') + rond(108, -200, 3.5, '#fff0b8') + rond(119, -200, 3.5, '#fff0b8')
      + R(98, -112, 94, 106, '#fff0b8', `rx="4" stroke="#6a2f5c" stroke-width="6"`) + L('M145-112v106', '#6a2f5c', 4) + R(30, -8, 232, 12, U('acier'), `rx="4" ${tr(3)}`)
      /* la barrière */
      + R(274, -150, 44, 148, '#9d85ee', `rx="8" ${tr(4)}`) + R(262, -8, 68, 12, U('acier'), `rx="4" ${tr(3)}`)
      + G(296, -148, R(0, -17, 148, 34, '#fff4c4', `rx="6" ${tr(4)}`) + [30, 92].map((x) => R(x, -14, 30, 28, '#ff8fb8')).join('') + R(6, -12, 136, 4, '#fff', 'opacity=".7"'), 1, -48)
      + rond(296, -148, 24, '#ffe95a', tr(4)) + rond(296, -148, 7, '#8a5208');
  };
  /* L'ordre des contrôles, et le véhicule qui porte son appel d'outil. */
  const ordre = () => {
    const mat = (x) => ombre(x, 630, 26) + R(x - 9, 60, 18, 568, U('acier'), tr(3)) + fois(13, (i) => L(`M${x - 7} ${90 + i * 40}l14 22`, '#2a2d55', 2.5)) + R(x - 20, 612, 40, 18, U('acier'), `rx="3" ${tr(3)}`);
    let p = mat(36) + mat(372) + R(22, 42, 364, 24, U('acier'), `rx="6" ${tr(3)}`) + fois(8, (i) => L(`M${34 + i * 44} 64l22-20 22 20`, '#2a2d55', 2.5))
      + R(70, 76, 268, 300, '#12284a', `rx="18" stroke="#eaf0ff" stroke-width="6"`) + R(78, 84, 252, 284, 'none', `rx="12" ${tr(2)}`) + L('M120 66v10M288 66v10', '#eaf0ff', 7);
    ['hook', 'deny', 'ask', 'allow'].forEach((k, i) => {
      const y = 122 + i * 69;
      p += feu(k, 128, y, 21) + T(236, y + 12, k, 36, '#f2f5ff', mono) + (i < 3 ? L(`M128 ${y + 33}v7m-7-5l7 8 7-8`, '#eaf0ff', 3.5) : '');
    });
    return p + R(64, 392, 280, 82, '#0a0712', `rx="10" ${tr(4)}`) + T(204, 424, '&gt; claude -p', 27, '#ffbf3a', mono) + T(204, 461, 'exit 2 ✕', 32, '#ff5a72', mono)
      + [36, 372].map((x) => rond(x, 30, 11, '#ffbf3a', tr(2.5)) + rond(x, 30, 24, '#ffbf3a', 'opacity=".18"')).join('');
  };
  function art() {
    const h = des(31);
    let ville = '';
    for (let x = -20; x < 1620;) { const l = 40 + h() * 60, t = 30 + h() * 110; if (x + l < 300 || x > 1300) ville += R(x, 545 - t, l, t + 95, '#231c4a') + fois(4, () => R(x + 6 + h() * (l - 16), 553 - t + h() * t, 5, 7, '#ffcf7a', 'opacity=".5"')); x += l + 5; }
    const route = R(0, 158, 1600, 102, U('route')) + R(0, 158, 1600, 4, '#7a74b8') + L('M0 225H1600', '#e8e4ff', 6, 'stroke-dasharray="58 54" opacity=".45"') + R(0, 246, 1600, 3, '#ffbf3a', 'opacity=".5"');
    return ciel(defs() + etoiles(h, 120, 380) + `<g opacity=".8">${ville}</g>`)
      + sol(R(0, 142, 1600, 7, '#5a558c') + route)
      + gauche(G(0, 664, G(0, -630, ordre()), 0.9) + G(52, 658, auto(), 0.86))
      + droite(`<g class="ccb-d">${G(8, 668, guerite(), 0.94)}</g><style></style>`)
      + haut(lueur('ccb-t', 195, 150, 200, 140, '#8a78ff', 0.25)
        + R(10, 28, 190, 178, '#12284a', `rx="14" stroke="#eaf0ff" stroke-width="4"`)
        + ['hook', 'deny', 'ask', 'allow'].map((k, i) => feu(k, 52, 55 + i * 41, 14) + T(130, 63 + i * 41, k, 24, '#f2f5ff', mono)).join('')
        + R(0, 272, 390, 18, U('route'), 'rx="6"') + R(0, 272, 390, 3, '#7a74b8')
        + G(18, 273, auto(), 0.52) + G(196, 276, guerite(), 0.46));
  }
  DECORS['claude-code-bases'] = { ...DECORS['claude-code-bases'], art, fond: 'linear-gradient(#080a24,#17133c 42%,#3a2259 70%,#0e0b20)' };
})();
