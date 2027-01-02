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
    let s = ombre(142, 660, 134, 13) + R(22, 190, 14, 470, U('tube'), tr(3)) + R(232, 190, 14, 470, U('tube'), tr(3))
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

  /* Le standard téléphonique d'autrefois : panneau de prises en laiton, cordons de couleur, tablette à fiches et à clés,
     combiné et casque posés, écriteau émaillé. Dessiné dans 20..380 x 142..690, posé sur y 690. */
  const pupitre = () => {
    const jx = (i) => 92 + i * 36, jy = (j) => 272 + j * 31;
    const pris = { '0,1': C[0], '2,3': C[1], '5,0': C[2], '6,2': '#e8dcc0' };
    const jacks = fois(28, (k) => { const i = k % 7, j = Math.floor(k / 7), x = jx(i), y = jy(j); return rond(x, y, 10, U('laiton'), tr(1.8)) + rond(x, y, 5.5, '#140806') + L(`M${x - 8} ${y - 3}A9 9 0 0 1 ${x - 2} ${y - 8}`, '#fff6d2', 1.4) + ((i * 3 + j * 5) % 7 === 1 ? rond(x + 17, y - 13, 7, '#ffd98a', 'opacity=".3"') + rond(x + 17, y - 13, 3.5, '#ffe9a6') : rond(x + 17, y - 13, 3, '#4a2410', tr(1))); });
    /* Une fiche dans une prise : le col de laiton puis le manchon de couleur, le cordon retombe jusqu'à la tablette. */
    const branche = (i, j, x2, c, ventre) => { const x = jx(i), y = jy(j); return cordon(`M${x} ${y + 30}C${x} ${y + 100} ${x2 + ventre} ${450} ${x2} 482`, c, 7) + R(x - 5, y - 4, 10, 10, U('tube'), tr(1.5)) + R(x - 8, y + 4, 16, 28, c, `rx="5" ${tr(2.2)}`) + R(x - 5, y + 8, 3.5, 19, '#fff', 'rx="1.5" opacity=".5"') + fois(3, (k) => L(`M${x - 7} ${y + 17 + k * 5}h14`, ENCRE, 1, 'opacity=".45"')); };
    /* Les fiches au repos, debout dans leur rangée de trous. */
    const repos = (x, c) => `<ellipse cx="${x}" cy="484" rx="11" ry="4.5" fill="#140806" stroke="${U('laiton')}" stroke-width="2.5"/>` + R(x - 7, 462, 14, 22, c, `rx="4" ${tr(2)}`) + R(x - 4, 465, 3, 15, '#fff', 'rx="1" opacity=".5"') + R(x - 3.5, 450, 7, 13, U('tube'), tr(1.3)) + rond(x, 449, 3.5, U('laiton'), tr(1));
    const cle = (x, a) => `<ellipse cx="${x}" cy="511" rx="12" ry="5" fill="${U('laiton')}" ${tr(1.8)}/>` + G(x, 510, R(-3, -22, 6, 22, U('tube'), tr(1.2)) + rond(0, -23, 6, U('ebonite'), tr(1.5)) + rond(-2, -25, 1.8, '#fff', 'opacity=".7"'), 1, a);
    const panneau = (x) => R(x, 570, 138, 88, U('chant'), `rx="5" ${tr(2.5)}`) + R(x + 9, 579, 120, 70, U('bois'), `rx="4" ${tr(2)}`) + L(`M${x + 14} 583h108`, '#ffc488', 2, 'opacity=".5"') + L(`M${x + 20} 598q40 8 98-4M${x + 22} 618q50-9 94 2M${x + 18} 636q36 7 102-3`, '#3f1b0e', 1.6, 'opacity=".55"');
    /* Le casque à bandeau, deux écouteurs et le micro sur sa tige, posés sur la tablette. */
    const casque = () => L('M262 500C258 420 344 418 350 494', ENCRE, 13) + L('M262 500C258 420 344 418 350 494', U('acier'), 8) + L('M268 470C272 440 294 433 306 433', '#fff', 2.5, 'opacity=".7"')
      + [[263, 503], [348, 498]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 5}" rx="25" ry="13" fill="${U('ebonite')}" ${tr(2.5)}/><ellipse cx="${x}" cy="${y - 2}" rx="23" ry="12" fill="#3a2a2e" ${tr(2.5)}/><ellipse cx="${x}" cy="${y - 3}" rx="13" ry="6.5" fill="#140b0d" stroke="${U('laiton')}" stroke-width="2.5"/>` + L(`M${x - 17} ${y - 5}q4-7 15-7`, '#a8909a', 2)).join('')
      + L('M338 508Q322 530 298 520', ENCRE, 8) + L('M338 508Q322 530 298 520', U('acier'), 4) + F('M301 512L280 508Q272 520 280 530L301 524Z', U('ebonite'), tr(2.2)) + `<ellipse cx="280" cy="519" rx="6" ry="11" fill="#0d0607" stroke="${U('laiton')}" stroke-width="2.5"/>`;
    /* Le combiné de bakélite, couché, et son cordon torsadé. */
    const combine = () => {
      /* Deux pavillons tournés vers nous, reliés par la poignée : l'écouteur (petits trous) et le parleur (évasé). */
      const pavillon = (x, y, r, trous) => `<ellipse cx="${x}" cy="${y + 7}" rx="${r}" ry="${r * 0.72}" fill="#0d0607" ${tr(2.5)}/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.72}" fill="${U('ebonite')}" ${tr(2.5)}/><ellipse cx="${x}" cy="${y}" rx="${r * 0.68}" ry="${r * 0.48}" fill="#1c1014" stroke="${U('laiton')}" stroke-width="3"/>` + trous.map(([a, b]) => rond(x + a, y + b, 2.1, '#c9a25c')).join('') + L(`M${x - r * 0.82} ${y - r * 0.22}Q${x - r * 0.6} ${y - r * 0.6} ${x - r * 0.1} ${y - r * 0.66}`, '#c7a4b0', 2.5, 'opacity=".75"');
      const poignee = 'M74 486C84 462 122 456 138 476';
      return cordon('M54 506C24 514 34 548 50 568S42 622 52 642', '#241418', 5) + ombre(106, 522, 64, 7, 0.45)
        + L(poignee, ENCRE, 21) + L(poignee, '#33222a', 15) + L('M86 471Q104 461 124 466', '#c7a4b0', 3.5, 'opacity=".85"')
        + pavillon(74, 501, 24, [[-6, 0], [0, -4], [0, 4], [6, 0], [0, 0]]) + pavillon(139, 492, 27, [[-7, 3], [0, 6], [7, 3], [-7, -3], [0, -6], [7, -3], [0, 0]]);
    };
    return ombre(200, 690, 196, 11)
      /* pieds tournés */
      + [52, 326].map((x) => F(`M${x} 664h22l-4 10 5 8v8h-24v-8l5-8z`, U('bois'), tr(2.5))).join('')
      /* le meuble du bas */
      + R(40, 552, 320, 116, U('bois'), `rx="5" ${tr(3.5)}`) + panneau(52) + panneau(210) + rond(178, 614, 7, U('laiton'), tr(1.8)) + rond(222, 614, 7, U('laiton'), tr(1.8))
      /* le dosseret à prises, son fronton */
      + R(50, 220, 300, 240, U('bois'), tr(3.5)) + F('M40 224V214Q40 200 70 196Q200 150 330 196Q360 200 360 214V224Z', U('bois'), tr(3.5)) + L('M72 200Q200 158 328 200', '#ffc488', 2.5, 'opacity=".7"')
      + R(36, 218, 328, 16, U('chant'), `rx="5" ${tr(3)}`) + L('M42 222H358', '#ffc488', 2, 'opacity=".5"')
      + [38, 344].map((x) => R(x, 234, 18, 220, U('bois'), tr(3)) + L(`M${x + 6} 246V440M${x + 12} 246V440`, '#3f1b0e', 2) + R(x - 2, 234, 22, 10, U('laiton'), tr(1.8))).join('')
      + R(66, 244, 268, 154, U('ebonite'), `rx="6" stroke="${U('laiton')}" stroke-width="5"`) + jacks
      + R(66, 404, 268, 22, '#1c0d0a', `rx="3" ${tr(2)}`) + fois(7, (i) => R(77 + i * 36, 409, 30, 12, '#efe0bd', 'rx="2"') + L(`M${82 + i * 36} 415h${12 + (i * 7) % 11}`, '#5a3a20', 1.8))
      + [[72, 250], [328, 250], [72, 392], [328, 392]].map(([x, y]) => vis(x, y)).join('')
      /* la tablette, vue de dessus, et son chant */
      + F('M44 444H356L378 528H22Z', U('chant'), tr(3.5)) + F('M54 450H346L362 518H38Z', U('bois'), tr(1.5)) + L('M60 455H340', '#ffc488', 2, 'opacity=".5"')
      + branche(0, 1, 128, C[0], -50) + branche(2, 3, 158, C[1], -30) + branche(6, 2, 246, '#d9c9a4', 30) + branche(5, 0, 214, C[2], 40)
      + [128, 158, 186, 214, 246].map((x, k) => [128, 158, 214, 246].includes(x) ? `<ellipse cx="${x}" cy="483" rx="10" ry="4.5" fill="#140806" stroke="${U('laiton')}" stroke-width="2.5"/>` + R(x - 4, 476, 8, 8, U('tube'), tr(1.2)) : repos(x, '#d9c9a4')).join('')
      + cle(172, -18) + cle(202, 16) + cle(232, -18)
      + combine() + casque()
      + R(22, 528, 356, 24, U('bois'), `rx="5" ${tr(3.5)}`) + R(28, 533, 344, 4, U('laiton')) + [40, 360].map((x) => vis(x, 543)).join('')
      /* l'écriteau émaillé */
      + R(106, 150, 188, 60, '#f6efdc', `rx="16" ${tr(3.5)}`) + R(113, 157, 174, 46, 'none', 'rx="11" stroke="#1f4d7a" stroke-width="4"') + T(200, 192, 'Allô MCP', 32, '#1f4d7a') + L('M122 163Q170 155 230 159', '#fff', 4, 'opacity=".85"') + vis(120, 180) + vis(280, 180);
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
      + haut(lueur('mcb-t', 195, 130, 190, 150, '#ffc56e', 0.3) + G(85, -86, pupitre(), 0.55) + [18, 312].map((x, k) => G(x, 120, ombre(30, 150, 36, 5) + R(0, 0, 60, 146, U('bois'), `rx="8" ${tr(2.5)}`) + (k ? [2] : [0, 1]).map((i, j) => G(30, k ? 72 : 40 + j * 68, R(-23, -27, 46, 54, U('ebonite'), `rx="6" stroke="${U('laiton')}" stroke-width="2.5"`) + icone(i))).join(''))).join('')
        + cordon('M78 160C104 160 90 250 114 250', C[0], 5) + cordon('M78 228C96 230 92 270 114 272', C[1], 5) + cordon('M312 192C284 192 300 262 278 262', C[2], 5));
  }
  DECORS['mcp-bases'] = { ...DECORS['mcp-bases'], art, fond: 'linear-gradient(#1f0d09,#4a2014 40%,#74382a 74%,#260e12)' };
})();
