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
  /* Le poste de contrôle : guérite d'acier vitrée et éclairée, barrière levée, feu tricolore. Base en (0,0) dans la colonne droite. */
  const dg = () => `<defs>${lg('g-tole', ['#c3cbe4', '#7f89b0', '#4a5079'], 1, 0)}${lg('g-flanc', ['#4a5079', '#23264a'], 1, 0)}${lg('g-toit', ['#aab2d2', '#565d8a', '#2b2e55'])}${lg('g-chaud', ['#fff3c4', '#f8bd62', '#a85f30'])}${lg('g-noir', ['#3d415c', '#1b1c30', '#0b0b16'], 1, 0)}${lg('g-mat', ['#e2e8fb', '#8690bd', '#343a63'], 1, 0)}<radialGradient id="ccb-g-vert" cx=".42" cy=".38" r=".65"><stop offset="0" stop-color="#eafff2"/><stop offset=".4" stop-color="#4cf09a"/><stop offset="1" stop-color="#0d8a4e"/></radialGradient></defs>`;
  const guerite = () => {
    /* une lampe : lentille à facettes et sa visière en casquette */
    const lampe = (y, f, on) => (on ? rond(362, y, 30, '#4cf09a', 'opacity=".16"') : '') + rond(362, y, 21, '#07070f') + rond(362, y, 17, f, tr(1.5))
      + fois(3, (i) => L(`M${350 + i * 2} ${y - 7 + i * 7}h${24 - i * 4}`, '#fff', 1, 'opacity=".22"')) + `<ellipse cx="355" cy="${y - 7}" rx="6" ry="3.5" fill="#fff" opacity="${on ? 0.8 : 0.35}" transform="rotate(-30 355 ${y - 7})"/>`
      + F(`M338 ${y - 6}Q340 ${y - 30} 362 ${y - 30}T386 ${y - 6}Q376 ${y - 20} 362 ${y - 20}T338 ${y - 6}Z`, '#14152a', tr(2));
    const feu = ombre(362, 2, 30) + R(355, -430, 14, 428, U('g-mat'), tr(2.5)) + R(343, -22, 38, 22, U('g-mat'), `rx="3" ${tr(3)}`) + [350, 374].map((x) => rond(x, -8, 3, '#262348')).join('')
      + R(333, -612, 58, 182, U('g-noir'), `rx="17" ${tr(3.5)}`) + L('M339-598v154', '#8b90b8', 2, 'opacity=".6"') + R(354, -622, 16, 12, U('g-mat'), `rx="4" ${tr(2.5)}`)
      + lampe(-582, '#5a1420') + lampe(-522, '#59400f') + lampe(-462, U('g-vert'), true);
    /* la guérite : face vitrée et pan coupé */
    const vitre = (d) => F(d, U('g-chaud'), tr(3));
    const cabine = ombre(236, 3, 112, 11)
      + R(138, -18, 192, 20, '#3a3f66', `rx="3" ${tr(3)}`)
      + F('M146-136H274V-16H146Z', U('g-tole'), tr(4)) + F('M274-136L322-150V-26L274-16Z', U('g-flanc'), tr(4))
      + F('M146-62H274V-38H146Z', '#f2b632', tr(2)) + fois(5, (i) => F(`M${154 + i * 25} -62h12l-14 24h-12z`, '#1b1830')) + F('M274-62L322-74V-50L274-38Z', '#a9761a', tr(2))
      + [152, 268].map((x) => [-128, -78, -26].map((y) => rond(x, y, 2.6, '#2b2e55')).join('')).join('') + L('M156-112H264M156-100H264', '#4a5079', 2.5)
      /* l'intérieur */
      + vitre('M146-330H274V-136H146Z') + vitre('M274-330L322-322V-150L274-136Z')
      + F('M158-330L146-258V-170L196-330Z', '#fff', 'opacity=".0"')
      + L('M210-330v20', '#3a2410', 3) + F('M194-296q16-22 32 0z', '#2f6a58', tr(2.5)) + rond(210, -294, 6, '#fffbe2') + F('M196-292L158-196H262L224-292Z', '#fff6cf', 'opacity=".3"')
      + R(156, -284, 30, 38, '#fff6dd', `rx="2" ${tr(2)}`) + L('M161-274h20M161-266h20M161-258h12', '#8a6a4a', 2)
      + F('M240-262q14-16 30 0l4 10h-38z', '#2c3260', tr(2.5)) + R(234, -254, 42, 7, '#191b38', 'rx="3"') + rond(255, -260, 3.5, '#f4c34f') + L('M255-276v-6', '#3a2410', 4)
      + R(150, -166, 122, 10, '#7a4320', `rx="2" ${tr(2.5)}`) + R(164, -222, 62, 44, '#141a30', `rx="5" ${tr(3)}`) + L('M172-210l7 6-7 6M184-197h12', '#6ff0c8', 3) + L('M172-190h34', '#3a8f7c', 2.5) + R(188, -178, 14, 12, '#2b2e55') + R(176, -169, 38, 5, '#2b2e55')
      + R(238, -188, 18, 22, '#cf5b35', `rx="3" ${tr(2)}`) + L('M256-182q10 2 0 11', '#cf5b35', 3.5) + L('M243-196q-5-7 1-13M251-196q-5-7 1-13', '#fff', 2, 'opacity=".6"')
      /* les montants et les reflets */
      + R(146, -330, 128, 194, 'none', 'stroke="#8690bd" stroke-width="9"') + R(141, -335, 138, 204, 'none', `${tr(3)}`) + L('M274-330V-136', '#c3cbe4', 10) + L('M298-326V-143M274-238L322-238', '#5a6090', 6)
      + F('M152-232L200-324H222L152-188Z', '#fff', 'opacity=".22"') + F('M152-172L232-324H240L152-157Z', '#fff', 'opacity=".16"') + F('M279-262L317-316V-288L279-232Z', '#fff', 'opacity=".2"')
      + R(138, -140, 138, 11, U('g-toit'), `rx="2" ${tr(2.5)}`) + F('M276-140L328-155V-145L276-129Z', '#4a5079', tr(2.5))
      /* le toit débordant, son gyrophare */
      + F('M128-356H282L338-345V-326L282-330H128Z', U('g-toit'), tr(4)) + F('M144-372H276L322-362L338-345L282-356H128Z', '#8f97bd', tr(3.5)) + L('M132-351H280', '#e8ecff', 2.5, 'opacity=".6"')
      + R(196, -384, 30, 12, '#262348', `rx="3" ${tr(2.5)}`) + F('M199-384v-8q12-18 24 0v8z', '#ffbf3a', tr(2.5)) + rond(211, -390, 30, '#ffbf3a', 'opacity=".16"') + L('M205-389q2-8 7-9', '#fff', 2.5);
    /* la barrière : son coffre et la lisse levée */
    const barriere = ombre(104, 3, 46)
      + G(100, -104, `<g transform="rotate(70)">${R(-190, -10, 212, 20, '#f6f2ff', `rx="9" ${tr(3)}`)}${fois(5, (i) => F(`M${-172 + i * 34} -9h17l-9 18h-17z`, '#d9233f'))}${R(-184, -7, 166, 3.5, '#fff', 'opacity=".75"')}${R(-190, 4, 208, 4, '#3a2a5a', 'opacity=".28"')}${rond(-190, 0, 7, '#ff4d6a', tr(2))}</g>`)
      + R(76, -112, 50, 106, U('jaune'), `rx="9" ${tr(3.5)}`) + R(86, -76, 30, 56, 'none', 'rx="4" stroke="#7c4a06" stroke-width="2.5"') + L('M92-40h18M92-31h18', '#7c4a06', 2.5) + L('M82-104v90', '#fff4c4', 3, 'opacity=".7"') + R(68, -10, 66, 12, U('g-mat'), `rx="3" ${tr(3)}`)
      + rond(100, -104, 15, U('g-mat'), tr(3)) + rond(100, -104, 5, '#262348');
    return lueur('ccb-g-halo', 220, -200, 180, 240, '#ffc978', 0.3) + lueur('ccb-g-sol', 210, -2, 180, 20, '#ffd28a', 0.6) + feu + `<g transform="translate(236 0) scale(1.13) translate(-236 0)">${cabine}</g>` + G(-20, 0, barriere);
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
    const lampadaire = (x, y, k) => G(x, y, L('M0 0V-92q0-14 18-14', '#2b2556', 5) + R(14, -110, 16, 7, '#3d356e', 'rx="3"') + rond(22, -101, 3.5, '#ffe3a8') + rond(22, -101, 14, '#ffcf7a', 'opacity=".16"'), k);
    const collines = F('M-20 640V505Q160 430 360 500T760 486T1160 505T1620 458V640Z', '#241d4e') + F('M-20 640V560Q240 505 520 556T1100 548T1620 535V640Z', '#1b163d')
      + [[70, 545, 0.9], [210, 538, 0.7], [1392, 552, 0.7], [1540, 542, 0.9]].map((a) => lampadaire(...a)).join('');
    const route = R(0, 158, 1600, 102, U('route')) + R(0, 158, 1600, 4, '#7a74b8') + L('M0 225H1600', '#e8e4ff', 6, 'stroke-dasharray="58 54" opacity=".45"') + R(0, 246, 1600, 3, '#ffbf3a', 'opacity=".5"');
    return ciel(defs() + dg() + etoiles(h, 120, 380) + collines)
      + sol(R(0, 142, 1600, 7, '#5a558c') + route)
      + gauche(G(0, 664, G(0, -630, ordre()), 0.9) + G(52, 658, auto(), 0.86))
      + droite(G(0, 672, guerite()))
      + haut(lueur('ccb-t', 195, 150, 200, 140, '#8a78ff', 0.25)
        + R(10, 28, 190, 178, '#12284a', `rx="14" stroke="#eaf0ff" stroke-width="4"`)
        + ['hook', 'deny', 'ask', 'allow'].map((k, i) => feu(k, 52, 55 + i * 41, 14) + T(130, 63 + i * 41, k, 24, '#f2f5ff', mono)).join('')
        + R(0, 272, 390, 18, U('route'), 'rx="6"') + R(0, 272, 390, 3, '#7a74b8')
        + G(18, 273, auto(), 0.52) + G(194, 276, guerite(), 0.43));
  }
  DECORS['claude-code-bases'] = { ...DECORS['claude-code-bases'], art, fond: 'linear-gradient(#080a24,#17133c 42%,#3a2259 70%,#0e0b20)' };
})();
