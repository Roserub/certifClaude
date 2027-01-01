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

  /* Le pupitre de standard : tableau des jacks, tablette à fiches, meuble. Dessiné dans 40..398 x 20..660. */
  const pupitre = () => {
    let jacks = '';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) {
      const x = 98 + i * 35, y = 116 + j * 35;
      jacks += prise(x, y, 7) + rond(x, y - 17, 2.6, (i * 3 + j * 5) % 7 === 0 ? '#ffd98a' : '#4a241a');
    }
    const liens = [[98, 116, 133, 221, 0], [238, 151, 203, 256, 1], [343, 116, 308, 221, 2]];
    return ombre(219, 658, 200, 14)
      /* le dosseret et son fronton */
      + F('M62 78Q62 24 219 20Q376 24 376 78V330H62Z', U('bois'), tr(5)) + L('M74 76Q78 36 219 31Q360 36 364 76', '#ffc488', 3.5, 'opacity=".7"')
      + F('M376 78l18 14v238h-18z', U('chant'), tr(3.5))
      + R(170, 44, 98, 34, U('laiton'), `rx="7" ${tr(3)}`) + T(219, 69, 'MCP', 23, ENCRE, 'letter-spacing="3"') + vis(92, 62) + vis(346, 62)
      + R(78, 92, 282, 184, U('ebonite'), `rx="10" stroke="${U('laiton')}" stroke-width="6"`) + jacks
      + liens.map(([a, b, c, d, i]) => cordon(`M${a} ${b + 30}C${a} ${b + 120} ${c} ${d + 100} ${c} ${d + 30}`, C[i], 6) + fiche(a, b, C[i], 1, 0.72) + fiche(c, d, C[i], 1, 0.72)).join('')
      + R(78, 292, 282, 30, U('chant'), `rx="5" ${tr(3)}`) + fois(3, (i) => R(108 + i * 88, 297, 46, 20, '#fff0cf', `rx="3" ${tr(2)}`) + T(131 + i * 88, 312, i + 1, 16, ENCRE) + rond(168 + i * 88, 307, 6, C[i], tr(1.5)))
      /* la tablette, vue de dessus, avec les clés et les fiches au repos */
      + F('M62 330H376L398 408H40Z', U('laiton'), tr(5)) + F('M76 340H362L378 398H60Z', U('ebonite'), tr(2.5))
      + fois(6, (i) => { const x = 106 + i * 45; return `<ellipse cx="${x}" cy="360" rx="12" ry="5" fill="#050102" stroke="${U('laiton')}" stroke-width="2.5"/>` + (i % 2 ? '' : R(x - 4, 338, 8, 22, U('tube'), tr(1.5)) + rond(x, 336, 6, C[i / 2], tr(2))) + (i % 2 ? L(`M${x} 360l10-20`, ENCRE, 7) + L(`M${x} 360l10-20`, '#d5e2ec', 4) + rond(x + 11, 338, 6, '#fff0cf', tr(2)) : ''); })
      + fois(9, (i) => rond(92 + i * 32, 383, 7, U('acier'), tr(2)))
      + R(40, 408, 358, 22, U('bois'), `rx="5" ${tr(4)}`) + L('M50 413h338', '#ffc488', 2.5, 'opacity=".6"')
      /* le meuble, la même prise répétée trois fois */
      + R(60, 430, 318, 220, U('bois'), tr(5)) + F('M378 430l14 6v206l-14 8z', U('chant'), tr(3))
      + R(82, 450, 274, 128, U('chant'), `rx="9" ${tr(3)}`)
      + fois(3, (i) => { const x = 130 + i * 89; return cordon(`M${x} 515C${x} 556 ${x - 10} 590 ${x - 10} 636`, C[i], 9) + prise(x, 490, 15) + fiche(x, 490, C[i], 1, 0.95); })
      + R(46, 578, 346, 82, U('bois'), `rx="6" ${tr(4)}`) + R(46, 578, 346, 10, U('laiton'), tr(2))
      + fois(3, (i) => R(72 + i * 104, 602, 86, 40, U('chant'), `rx="6" ${tr(2)}`) + rond(115 + i * 104, 622, 5, U('laiton')));
  };

  /* En haut à droite : la lampe du central et l'horloge. */
  const lampe = () => lueur('mcb-l', 1330, 190, 230, 210, '#ffc56e', 0.4) + L('M1330 -10V66', ENCRE, 7) + L('M1330 -10V66', '#b07a24', 3)
    + R(1316, 60, 28, 22, U('laiton'), tr(3)) + F('M1250 140q6-62 80-62t80 62z', U('vert'), tr(5)) + L('M1268 122q14-30 48-34', '#d4fff0', 5, 'opacity=".6"')
    + `<ellipse cx="1330" cy="140" rx="80" ry="12" fill="${U('laiton')}" ${tr(3)}/><ellipse cx="1330" cy="142" rx="62" ry="7" fill="#fff6d2"/>`;
  const horloge = () => ombre(1392, 318, 46, 6, 0.3) + rond(1390, 262, 52, U('bois'), tr(5)) + rond(1390, 262, 41, '#fff0cf', `stroke="${U('laiton')}" stroke-width="5"`)
    + fois(12, (i) => L('M1390 228v6', '#3f1b0e', 2.5, `transform="rotate(${i * 30} 1390 262)"`)) + L('M1390 262V238M1390 262l19 10', ENCRE, 4.5) + rond(1390, 262, 4.5, U('laiton'), tr(1.5));
  const mur = (x, y, n, m) => G(x, y, R(0, 0, n * 36 + 14, m * 36 + 14, '#1c0b08', 'rx="12" stroke="#8a5a20" stroke-width="5"') + fois(n, (i) => fois(m, (j) => rond(25 + i * 36, 25 + j * 36, 7.5, '#0a0303', 'stroke="#b07a2c" stroke-width="3"') + ((i * 7 + j * 5) % 11 === 0 ? rond(25 + i * 36, 25 + j * 36, 4, '#ffd98a') : ''))), 1, 0, 'opacity=".28"');

  function art() {
    const plancher = R(0, 160, 1600, 100, U('mur')) + R(0, 158, 1600, 6, U('laiton')) + fois(3, (i) => R(0, 171 + i * 15, 1600, 12, '#1d0a06', 'opacity=".7"')) + fois(17, (i) => L(`M${i * 100 - 20} 220l-36 44`, '#1d0a06', 3, 'opacity=".5"'));
    const voies = `<g class="mcb-v">${fois(3, (i) => cordon(`M320 ${176.7 + i * 15}H1400`, C[i], 7))}${[600, 800, 1000].map((x) => G(x, 0, R(-9, 167, 18, 52, U('tube'), `rx="4" ${tr(2.5)}`) + vis(0, 172) + vis(0, 214))).join('')}</g><style>@media(min-width:701px) and (max-width:1499px){.mcb-v{transform:translateY(-5px)}}</style>`;
    return ciel(defs() + mur(-20, 250, 9, 9) + mur(1190, 360, 9, 7) + lampe() + horloge())
      + sol(lueur('mcb-f', 800, 166, 700, 90, '#ffb867', 0.22) + plancher + voies)
      + gauche(`<g class="mcb-r">${serveurs() + cablesG()}</g><style>@media(min-width:701px) and (max-width:1499px){.mcb-r{transform:translate(0,204px) scale(.67)}}</style>`)
      + droite(fois(3, (i) => cordon(`M-2 ${600 + i * 18}H250`, C[i], 9)) + `<g class="mcb-p">${pupitre()}</g><style>@media(max-width:1499px){.mcb-p{transform:translate(139px,231px) scale(.65)}}</style>`)
      + haut(lueur('mcb-t', 195, 130, 190, 150, '#ffc56e', 0.3) + G(82, 16, pupitre(), 0.41, 0) + [18, 312].map((x, k) => G(x, 120, ombre(30, 150, 36, 5) + R(0, 0, 60, 146, U('bois'), `rx="8" ${tr(2.5)}`) + (k ? [2] : [0, 1]).map((i, j) => G(30, k ? 72 : 40 + j * 68, R(-23, -27, 46, 54, U('ebonite'), `rx="6" stroke="${U('laiton')}" stroke-width="2.5"`) + icone(i))).join(''))).join('')
        + cordon('M78 160C102 160 84 244 112 246', C[0], 5) + cordon('M78 228C96 230 88 266 112 268', C[1], 5) + cordon('M312 192C280 192 268 256 234 258', C[2], 5)
        + [[110, 246, 0], [110, 268, 1], [234, 258, 2]].map(([x, y, i]) => R(x - 5, y - 7, 10, 14, U('tube'), `rx="2" ${tr(1.5)}`)).join(''));
  }
  DECORS['mcp-bases'] = { ...DECORS['mcp-bases'], art, fond: 'linear-gradient(#1f0d09,#4a2014 40%,#74382a 74%,#260e12)' };
})();
