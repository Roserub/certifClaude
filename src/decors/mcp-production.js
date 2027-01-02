/* MCP en production : le pont suspendu du bâtiment (panneau MCP, trois barrières d'allowlist sur l'unique chaussée) ; à gauche l'écran qui surveille : les appels tombent à zéro sans une seule erreur. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, fois, etoiles, T, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="mp-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mp-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('o', ['#ffae76', '#dc563c', '#7a1f36'], 1, 0)}${lg('od', ['#a8383a', '#4a1230'], 1, 0)}${lg('m', ['#6a78b8', '#2c356c', '#151a40'], 1, 0)}${lg('e', ['#3a2d63', '#151540', '#080a1e'])}${lg('ec', ['#12445c', '#06121f'])}${lg('beton', ['#b7b4d2', '#5c5a86', '#2c2a4e'], 1, 0)}${lg('aire', ['#6ff7ec', '#6ff7ec00'])}${halo('mp-lune', '#ffd9b0', 0.45)}${halo('mp-v', '#54f0a4', 0.75)}${halo('mp-r', '#ff5c72', 0.75)}${halo('mp-c', '#4be3df', 0.28)}${halo('mp-l', '#ffcf86', 0.75)}</defs>`;
    /* L'écran : la courbe des appels d'un outil tombe à zéro ; le voyant d'erreurs reste vert. Centre en (0,0), 300 x 204. */
  const ecran = () => `<ellipse rx="230" ry="170" fill="url(#mp-c)"/>` + R(-142, -92, 300, 204, '#07061c', 'rx="16" opacity=".5"') + F('M150-102l10 8v196l-10 8z', '#0d1130') + R(-150, -102, 300, 204, U('m'), `rx="14" ${K}`)
    + R(-136, -88, 272, 176, U('ec'), `rx="7" ${K}`) + fois(4, (i) => L(`M-128 ${-34 + i * 30}H128`, '#7fd0e0', 1, 'opacity=".18"'))
    + F('M-124 2l24-16 22 10 24-34 24 18 22-22 22 12 20 86v0H-124z', U('aire'), 'opacity=".35"') + L('M-124 2l24-16 22 10 24-34 24 18 22-22 22 12 20 86', '#6ff7ec', 5) + L('M10 56H124', '#ff6478', 6) + rond(10, 56, 6, '#ff9aa6') + rond(124, 56, 6, '#ff9aa6')
    + T(70, 32, '0', 52, '#ff8b98') + rond(-116, -68, 7, '#54f0a4') + rond(-116, -68, 20, 'url(#mp-v)') + T(-76, -61, '200', 19, '#a9f4cd') + L('M-40-68H60', '#5f93a8', 5) + rond(116, -68, 8, '#ffc04d', K)
    + L('M-136-96H136', '#dbe2ff', 2, 'opacity=".55"') + fois(4, (i) => rond(i % 2 ? 142 : -142, i < 2 ? -94 : 94, 3, '#c9d0f0'));
  /* Une barrière d'allowlist : potelet, lisse rayée, voyant. */
  const barriere = (x, y, ouverte) => G(x, y, `<ellipse cx="44" cy="4" rx="92" ry="7" fill="#05061a" opacity=".5"/>` + R(-13, -66, 26, 68, U('beton'), `rx="4" ${K}`) + rond(0, -78, 28, `url(#mp-${ouverte ? 'v' : 'r'})`) + rond(0, -78, 8, ouverte ? '#54f0a4' : '#ff5c72', K)
    + `<g transform="translate(0 -50)${ouverte ? ' rotate(-42)' : ''}">${R(-16, -7, 136, 13, '#fff0da', `rx="5" ${K}`) + fois(4, (i) => F(`M${18 + i * 27} -6h13l-8 11h-13z`, '#dc3a50')) + R(-26, -10, 20, 19, U('od'), `rx="3" ${K}`)}</g>` + rond(0, -50, 5, '#e8e6fa', K), 0.5);
  /* Le signe du bâtiment : le pont suspendu aux deux tours orange, câble jaune, tablier lilas, panneau MCP et l'eau. Sur le tablier, les trois barrières des allowlists.
     Origine : celle de la colonne ; x 4..396, y 170..692. */
  function pont() {
    const tour = (x) => R(x - 4, 190, 8, 34, '#9a4a8a') + rond(x, 184, 30, 'url(#mp-r)') + rond(x, 184, 13, '#ffb0d0') + R(x - 30, 220, 60, 456, U('o'), 'rx="7" stroke="#ffbc5c" stroke-width="5"')
      + [240, 298, 356, 414, 560, 616].map((y) => R(x - 17, y, 34, 40, '#fff6b0', 'rx="3" stroke="#3a1020" stroke-width="4"')).join('') + R(x - 38, 668, 76, 18, U('beton'), `rx="4" ${K}`);
    const cable = (d) => L(d, '#ffd83a', 14, 'opacity=".22"') + L(d, '#fff05a', 7);
    const eau = (y) => L(`M4 ${y}q49-16 98 0t98 0t98 0t98 0`, '#3fd0c8', 6, 'opacity=".75"');
    return [134, 167, 200, 233, 266].map((x, i) => L(`M${x} ${[344, 381, 394, 381, 344][i]}V478`, '#f0a83c', 4)).join('') + [34, 62, 338, 366].map((x) => L(`M${x} ${x < 50 || x > 350 ? 424 : 370}V478`, '#f0a83c', 4)).join('')
      + tour(100) + tour(300) + cable('M6 456C42 420 72 330 100 226C128 330 160 394 200 394S272 330 300 226C328 330 358 420 394 456')
      + R(2, 476, 396, 52, '#a88ee8', 'rx="4"') + fois(15, (i) => rond(20 + i * 25.7, 502, 13, '#3c2458') + (i % 4 ? '' : rond(20 + i * 25.7, 502, 7, '#ffe44a')))
      + R(0, 472, 400, 9, '#f4e8ff', 'rx="4"') + R(0, 524, 400, 9, '#f4e8ff', 'rx="4"')
      + barriere(38, 472, true) + barriere(148, 472, true) + barriere(330, 472, false)
      + R(138, 562, 124, 78, '#0a0a14', 'rx="6"') + R(146, 570, 108, 62, 'none', 'rx="4" stroke="#6ff7ec" stroke-width="5"') + T(200, 615, 'MCP', 40, '#fff6c8') + eau(660) + eau(682);
  }
  function art() {
    const h = des(31);
    const css = '<style>@media(max-width:700px){.mp-v{display:none}}</style>';
    let ville = '';
    for (let x = -10; x < 1600;) { const l = 30 + h() * 50, t = 16 + h() * 62, bord = Math.abs(x - 800) > 260; ville += R(x, 506 - t, l, t + 140, '#3a2456', 'opacity=".65"'); if (bord && h() > 0.5) ville += R(x + 8, 516 - t, 4, 5, '#ffd9a0', 'opacity=".8"') + R(x + l - 14, 530 - t, 4, 5, '#ffd9a0', 'opacity=".6"'); x += l + 3; }
    const ciel_ = css + defs + etoiles(h, 70, 230, '#ffe9d6') + `<g class="mp-v"><circle cx="1420" cy="170" r="150" fill="url(#mp-lune)"/>${rond(1420, 170, 44, '#ffe7c4') + rond(1434, 158, 9, '#eac6a4', 'opacity=".7"') + rond(1406, 184, 6, '#eac6a4', 'opacity=".7"')}</g>`
      + ville + F('M0 520q200-26 420 0t430-4 420 4 330-6v130H0z', '#7c3f6a', 'opacity=".4"');
    /* Sous la vidéo : le fleuve seul. */
    const e = des(7);
    const fleuve = R(-20, 182, 1640, 90, U('e')) + fois(46, () => { const y = 196 + e() * 60; return L(`M${(e() * 1580).toFixed(0)} ${y.toFixed(0)}h${(14 + e() * 56).toFixed(0)}`, e() > 0.5 ? '#ff9a6c' : '#8f9cf0', 2, 'opacity=".45"'); }) + R(-20, 182, 1640, 3, '#d9dcf8', 'opacity=".6"');
    /* À gauche, au-dessus des personnages : l'écran de surveillance, sur sa console. */
    const g = L('M64 150V112M336 150V112', '#6d7ab8', 3) + G(200, 238, ecran(), 0.94);
    const d = pont();
    const tel = G(83, -82, pont(), 0.56);
    return ciel(ciel_) + sol(defs + fleuve) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['mcp-production'] = { ...DECORS['mcp-production'], art, fond: 'linear-gradient(#0f1138,#2d1f58 36%,#74325c 62%,#d07a58 80%,#1a1c48)' };
})();
