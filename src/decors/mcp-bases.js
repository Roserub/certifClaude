(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="mcb-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#mcb-${n})`;
  const defs = () => `<defs>${lg('bois', ['#b56b37', '#78391d', '#3f1b0e'], 1, 1)}${lg('chant', ['#5a2a16', '#240e07'], 1, 0)}${lg('laiton', ['#fff0b8', '#d59a33', '#6f430f'], 1, 1)}${lg('tube', ['#6f430f', '#ffe9a6', '#b07a24', '#5a360c'], 1, 0)}${lg('acier', ['#d5e2ec', '#71879c', '#2b384c'], 1, 0)}${lg('vert', ['#74dcbd', '#23897a', '#0c3c3b'], 1, 1)}${lg('ebonite', ['#3a2a2e', '#140b0d'])}${lg('mur', ['#5a2c1c', '#3a1a12'])}</defs>`;
  const C = ['#48dbe0', '#ffcf55', '#ff6fae'];
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const ombre = (x, y, rx, ry = 10, o = 0.5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0b0304" opacity="${o}"/>`;
  const vis = (x, y) => rond(x, y, 4, U('laiton'), tr(1.2)) + L(`M${x - 2.5} ${y + 1.5}l5-3`, ENCRE, 1.4);
  const prise = (x, y, r) => rond(x, y, r + 5, U('laiton'), tr(2)) + rond(x, y, r, '#170806') + rond(x, y, r * 0.4, '#000') + L(`M${x - r - 2} ${y - 1}A${r + 2} ${r + 2} 0 0 1 ${x - 1} ${y - r - 2}`, '#fff6d2', 1.6);
  const cordon = (d, c, e) => L(d, '#0b0304', e + 3, 'opacity=".35" transform="translate(4 5)"') + L(d, ENCRE, e + 3) + L(d, c, e) + L(d, '#fff', e * 0.22, 'opacity=".45" transform="translate(-1 -1.5)"');
  /* Une fiche enfoncée : la tête dépasse du jack, le cordon part vers « sens » (1 : vers le bas, -1 : vers le haut). */
  const fiche = (x, y, c, sens = 1, s = 1) => G(x, y, R(-6, -6, 12, 14, U('tube'), tr(1.5)) + R(-10, 6, 20, 34, c, `rx="5" ${tr(2.5)}`) + R(-6, 10, 4, 24, '#fff', 'rx="2" opacity=".45"') + fois(3, (i) => L(`M-9 ${16 + i * 7}h18`, ENCRE, 1.2, 'opacity=".5"')) + R(-11, 37, 22, 6, U('laiton'), `rx="2" ${tr(1.5)}`), s, sens < 0 ? 180 : 0);

  /* Les icônes des serveurs : fichiers, base, service distant. */
  const icone = (i) => [F('M-22-16h15l6 7h23v26h-44z', U('laiton'), tr(2.5)) + R(-16, -3, 32, 4, '#fff0cf') + R(-16, 6, 24, 4, '#fff0cf'),
    fois(3, (k) => F(`M-20 ${10 - k * 13}v9a20 6 0 0 0 40 0v-9z`, U('acier'), tr(2)) + `<ellipse cy="${10 - k * 13}" rx="20" ry="6" fill="#dbe8f2" ${tr(2)}/>`),
    rond(0, 0, 21, U('vert'), tr(2.5)) + L('M-20 0h40M-17-11h34M-17 11h34M0-21v42', '#d4fff0', 1.4) + `<ellipse rx="10" ry="21" fill="none" stroke="#d4fff0" stroke-width="1.4"/>`][i];

  /* Les trois serveurs, dans un bâti à trois étages ; chaque cordon descend jusqu'au sol et file vers le standard. */
  const serveurs = () => {
    let s = ombre(140, 660, 150, 14) + R(22, 190, 14, 470, U('tube'), tr(3)) + R(232, 190, 14, 470, U('tube'), tr(3))
      + F('M10 190L134 158l124 32z', U('bois'), tr(4)) + rond(134, 158, 10, U('laiton'), tr(2.5));
    for (let i = 0; i < 3; i++) {
      const y = 210 + i * 130;
      s += ombre(134, y + 120, 118, 8) + R(30, y, 208, 110, U('bois'), `rx="10" ${tr(4)}`) + L(`M40 ${y + 7}h188`, '#ffc488', 3, 'opacity=".55"')
        + R(44, y + 16, 118, 78, U('ebonite'), `rx="8" stroke="${U('laiton')}" stroke-width="4"`) + lueur('mcb-s' + i, 103, y + 55, 58, 40, C[i], 0.35)
        + G(103, y + 55, icone(i), 1.35)
        + fois(3, (k) => rond(176 + k * 13, y + 24, 3.5, k === i ? C[i] : '#3a1a10')) + prise(208, y + 62, 13) + vis(38, y + 96) + vis(228, y + 14);
    }
    return s + R(8, 596, 254, 12, U('laiton'), `rx="3" ${tr(3)}`);
  };
  const cablesG = () => fois(3, (i) => { const y = 272 + i * 130, x = 342 - i * 30, b = 600 + i * 18; return cordon(`M208 ${y}C250 ${y} ${x} ${y - 4} ${x} ${y + 55}V${b - 30}Q${x} ${b} ${x + 30} ${b}H402`, C[i], 9) + G(208, y, rond(0, 0, 11, C[i], tr(2.5)) + rond(-3, -3, 3, '#fff', 'opacity=".7"')) + R(x - 7, y + 70, 14, 12, U('laiton'), `rx="2" ${tr(1.5)}`); });

  /* Le signe du bâtiment : « ALLO MCP », le standard et son opératrice au casque. Dessiné dans 24..376 x 150..660. */
  const pupitre = () => {
    const jx = (i) => 100 + i * 50, jy = (j) => 268 + j * 48;
    const jacks = fois(15, (k) => { const x = jx(k % 5), y = jy(Math.floor(k / 5)); return rond(x, y, 14, '#e4633a', tr(2.5)) + rond(x, y, 7, '#0a0303'); });
    const bouchon = (x, y, c) => rond(x, y, 22, c, 'opacity=".25"') + rond(x, y, 15, c, tr(3)) + rond(x - 5, y - 5, 4, '#fff', 'opacity=".8"');
    const liens = [[0, 2, 136, 500, '#ff8fe0'], [2, 1, 192, 420, '#7ff4ff'], [3, 0, 240, 440, '#ffe95a'], [4, 2, 268, 500, '#fff0cf']];
    return ombre(200, 662, 190, 12)
      /* l'enseigne */
      + L('M140 206v22M260 206v22', ENCRE, 9) + lueur('mcb-en', 200, 178, 180, 62, '#7ff4ff', 0.35)
      + R(62, 148, 276, 62, '#0d0610', `rx="8" ${tr(5)}`) + R(70, 156, 260, 46, 'none', 'rx="5" stroke="#7ff4ff" stroke-width="4"') + T(200, 192, 'ALLO MCP', 38, '#fff0cf', 'letter-spacing="2"')
      /* le tableau des prises */
      + R(46, 224, 308, 300, '#f07a3c', `rx="18" ${tr(5)}`) + R(54, 232, 292, 284, 'none', 'rx="13" stroke="#ffc56e" stroke-width="4"') + F('M354 240l18 14v262l-18 8z', '#9c3f52', tr(3.5))
      + R(70, 242, 260, 260, U('ebonite'), `rx="8" ${tr(3)}`) + jacks
      + liens.map(([i, j, x, y, c]) => cordon(`M${jx(i)} ${jy(j)}Q${jx(i)} ${(jy(j) + y) / 2 + 20} ${x} ${y}`, c, 7) + bouchon(jx(i), jy(j), c)).join('')
      /* la tablette et ses voyants */
      + R(26, 500, 348, 52, '#c9a6ff', `rx="10" ${tr(5)}`) + R(34, 506, 332, 6, '#fff', 'rx="3" opacity=".5"')
      + [[54, '#ff8fb0'], [90, '#ffe95a'], [126, '#7ff4ff'], [274, '#ffe95a'], [310, '#7ff4ff'], [346, '#ff8fb0']].map(([x, c]) => rond(x, 530, 11, c, tr(3))).join('')
      /* l'opératrice */
      + F('M134 550Q134 466 200 466T266 550Z', '#7ff4ff', tr(5)) + L('M150 530q4-34 32-48', '#fff', 5, 'opacity=".6"')
      + rond(200, 432, 40, '#ffe9c4', tr(4)) + F('M162 424Q162 386 200 386T238 424Q200 406 162 424Z', '#ff9a3c', tr(3))
      + L('M154 430Q154 374 200 374T246 430', ENCRE, 14) + L('M154 430Q154 374 200 374T246 430', '#fff0cf', 8)
      + [154, 246].map((x) => rond(x, 434, 15, '#fff0cf', tr(3.5))).join('') + rond(186, 430, 4.5, ENCRE) + rond(214, 430, 4.5, ENCRE)
      + L('M156 446Q164 468 192 458', ENCRE, 9) + L('M156 446Q164 468 192 458', '#fff0cf', 4) + rond(194, 457, 6, '#ff9a3c', tr(2))
      /* le meuble, la même prise répétée trois fois */
      + R(44, 552, 312, 106, U('bois'), `rx="6" ${tr(5)}`) + R(44, 552, 312, 10, U('laiton'), tr(2))
      + fois(3, (i) => { const x = 92 + i * 108; return R(x - 40, 576, 80, 66, U('chant'), `rx="7" ${tr(2.5)}`) + prise(x, 606, 14) + rond(x, 606, 6, C[i]); });
  };

/* En haut à droite : la lampe du central et l'horloge. */
  const lampe = () => lueur('mcb-l', 1330, 190, 230, 210, '#ffc56e', 0.4) + L('M1330 -10V66', ENCRE, 7) + L('M1330 -10V66', '#b07a24', 3)
    + R(1316, 60, 28, 22, U('laiton'), tr(3)) + F('M1250 140q6-62 80-62t80 62z', U('vert'), tr(5)) + L('M1268 122q14-30 48-34', '#d4fff0', 5, 'opacity=".6"')
    + `<ellipse cx="1330" cy="140" rx="80" ry="12" fill="${U('laiton')}" ${tr(3)}/><ellipse cx="1330" cy="142" rx="62" ry="7" fill="#fff6d2"/>`;
  const mur = (x, y, n, m) => G(x, y, R(0, 0, n * 36 + 14, m * 36 + 14, '#1c0b08', 'rx="12" stroke="#8a5a20" stroke-width="5"') + fois(n, (i) => fois(m, (j) => rond(25 + i * 36, 25 + j * 36, 7.5, '#0a0303', 'stroke="#b07a2c" stroke-width="3"') + ((i * 7 + j * 5) % 11 === 0 ? rond(25 + i * 36, 25 + j * 36, 4, '#ffd98a') : ''))), 1, 0, 'opacity=".28"');

  function art() {
    const plancher = R(0, 160, 1600, 100, U('mur')) + R(0, 158, 1600, 6, U('laiton')) + fois(3, (i) => R(0, 171 + i * 15, 1600, 12, '#1d0a06', 'opacity=".7"')) + L(fois(17, (i) => `M${i * 100 - 20} 220l-36 44`), '#1d0a06', 3, 'opacity=".5"');
    return ciel(defs() + mur(-20, 250, 9, 9) + mur(1190, 360, 9, 7) + lampe())
      + sol(lueur('mcb-f', 800, 166, 700, 90, '#ffb867', 0.22) + plancher)
      + gauche(`<g class="mcb-r">${serveurs() + cablesG()}</g><style></style>`)
      + droite(fois(3, (i) => cordon(`M-2 ${600 + i * 18}H60`, C[i], 9)) + `<g class="mcb-p">${pupitre()}</g><style></style>`)
      + haut(lueur('mcb-t', 195, 130, 190, 150, '#ffc56e', 0.3) + G(85, -68, pupitre(), 0.55) + [18, 312].map((x, k) => G(x, 120, ombre(30, 150, 36, 5) + R(0, 0, 60, 146, U('bois'), `rx="8" ${tr(2.5)}`) + (k ? [2] : [0, 1]).map((i, j) => G(30, k ? 72 : 40 + j * 68, R(-23, -27, 46, 54, U('ebonite'), `rx="6" stroke="${U('laiton')}" stroke-width="2.5"`) + icone(i))).join(''))).join('')
        + cordon('M78 160C104 160 90 250 114 250', C[0], 5) + cordon('M78 228C96 230 92 270 114 272', C[1], 5) + cordon('M312 192C284 192 300 262 278 262', C[2], 5));
  }
  DECORS['mcp-bases'] = { ...DECORS['mcp-bases'], art, fond: 'linear-gradient(#1f0d09,#4a2014 40%,#74382a 74%,#260e12)' };
})();
