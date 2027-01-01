/* Latence : une salle d'attente de gare, la nuit. La grande horloge découpe l'attente (premier token, puis génération) ; le guichet affiche le temps du premier token ; le tapis porte la réponse jusqu'au banc. */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bo', ['#b06a48', '#7a3e33', '#48222c'])}${lg(p + 'bh', ['#5a2a30', '#b9714c', '#8a4a38', '#3e1c28'], 1, 0)}${lg(p + 'la', ['#fff0bd', '#e0ac45', '#8a5a18'], 1, 1)}${lg(p + 'fe', ['#6f6790', '#322a4c'])}${lg(p + 'vi', ['#ffeab0', '#ffb95e', '#c86a48'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0d0616" opacity=".55"/>`;
  /* La grande horloge : le tour est coupé en deux, l'attente du premier token (turquoise) et la génération (ambre). */
  const horloge = (p, x, y, r) => {
    const pt = (a, k) => [x + r * k * Math.sin(a * 0.017453), y - r * k * Math.cos(a * 0.017453)];
    const arc = (a, b, c) => L(`M${pt(a, 0.79)}A${r * 0.79} ${r * 0.79} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(b, 0.79)}`, c, r * 0.12, 'style="stroke-linecap:butt"');
    return rond(x + 7, y + 11, r, '#0d0616', 'opacity=".45"') + rond(x, y, r, `url(#${p}la)`) + rond(x, y, r * 0.9, '#6d4412') + rond(x, y, r * 0.87, '#fff6e2') + arc(0, 84, '#2bc4d6') + arc(88, 300, '#f3a83a')
      + fois(60, (i) => L(`M${pt(i * 6, i % 5 ? 0.66 : 0.6)}L${pt(i * 6, 0.69)}`, '#4a2a40', i % 5 ? r * 0.008 : r * 0.028))
      + [12, 3, 6, 9].map((n, i) => T(pt(i * 90, 0.46)[0], pt(i * 90, 0.46)[1] + r * 0.065, n, r * 0.19, '#3a2038')).join('')
      + L(`M${x} ${y}L${pt(300, 0.4)}`, '#2a1430', r * 0.06) + L(`M${x} ${y}L${pt(84, 0.68)}`, '#c52b4e', r * 0.035) + rond(x, y, r * 0.065, `url(#${p}la)`)
      + F(`M${pt(285, 0.8)}A${r * 0.8} ${r * 0.8} 0 0 1 ${pt(20, 0.8)}Q${pt(330, 0.45)} ${pt(285, 0.8)}Z`, '#fff', 'opacity=".3"');
  };
  const suspension = (p, x, y, r) => R(x - 5, y - r - 190, 10, 190, `url(#${p}fe)`) + R(x - 30, y - r - 14, 60, 18, `url(#${p}la)`, 'rx="5"');
  /* Le guichet : boiserie, vitre éclairée à barreaux, tablette, et l'afficheur du premier token. Origine : sol, milieu. */
  const guichet = (p) => ombre(6, 2, 180, 15) + R(-150, -350, 300, 350, `url(#${p}bo)`, 'rx="6"') + R(-164, -366, 328, 24, `url(#${p}bh)`, 'rx="5"') + R(-156, -14, 312, 16, '#2a1320', 'rx="3"')
    + R(-112, -326, 224, 66, `url(#${p}la)`, 'rx="10"') + R(-104, -319, 208, 52, '#130c1c', 'rx="6"') + T(-46, -282, 'TTFT', 26, '#52dcec') + T(46, -281, '0,9 s', 32, '#f4fdff')
    + F('M-108-98V-180Q-108-244 0-244T108-180V-98Z', `url(#${p}la)`) + F('M-96-98V-180Q-96-232 0-232T96-180V-98Z', `url(#${p}vi)`)
    + lueur(p + 'v', 0, -170, 96, 74, '#fff3c4', 0.8) + fois(5, (i) => R(-66 + i * 32, -230 + Math.abs(i - 2) * 6, 5, 132 - Math.abs(i - 2) * 6, `url(#${p}la)`)) + R(-96, -166, 192, 6, `url(#${p}la)`)
    + R(-136, -100, 272, 22, `url(#${p}bh)`, 'rx="5"') + R(-136, -100, 272, 4, '#f0b98a', 'opacity=".7"') + [-128, 14].map((x) => R(x, -64, 114, 46, '#000', 'rx="5" opacity=".2"') + R(x + 8, -57, 98, 32, 'none', 'rx="3" stroke="#d8965e" stroke-width="2.5" opacity=".6"')).join('')
    + G(68, -106, F('M-22 6q0-26 22-26t22 26Z', `url(#${p}la)`) + rond(0, -24, 5, '#fff0bd') + R(-27, 5, 54, 6, '#8a5a18', 'rx="2"'));
  /* Le banc de la salle d'attente, la valise posée et le distributeur de tickets. Origine : sol, milieu. */
  const banc = (p) => ombre(0, 2, 185, 14)
    + [-140, 140].map((x) => L(`M${x - 14} 0Q${x - 8} -30 ${x} -62Q${x + 8} -30 ${x + 14} 0M${x} -62V-178`, `url(#${p}fe)`, 13)).join('')
    + [-178, -146, -114].map((y) => R(-162, y, 324, 24, `url(#${p}bo)`, 'rx="7"') + R(-158, y + 3, 316, 3, '#eeb184', 'opacity=".65"')).join('') + R(-170, -74, 340, 26, `url(#${p}bo)`, 'rx="8"') + R(-166, -72, 332, 4, '#eeb184', 'opacity=".8"')
    + [-164, 140].map((x) => R(x, -112, 26, 14, `url(#${p}la)`, 'rx="7"') + R(x + 9, -100, 8, 28, '#322a4c')).join('')
    + G(-58, -74, R(-52, -74, 104, 74, '#2d6f7c', 'rx="11"') + R(-52, -74, 104, 12, '#4a99a4', 'rx="6"') + L('M-18-74v-14q0-7 7-7h22q7 0 7 7v14', '#173f4a', 8) + [-30, 22].map((x) => R(x, -74, 9, 74, `url(#${p}la)`)).join(''))
    + G(66, -74, R(-20, -30, 40, 30, '#fff3dc', 'rx="3"') + T(0, -9, 'N°87', 13, '#5a2a38'));
  /* Le tapis : les points d'attente, le premier token qui brille, puis la suite à la file. */
  const jeton = (x, y, c) => R(x - 19, y - 48, 38, 48, c, 'rx="7"') + R(x - 15, y - 44, 30, 10, '#fff', 'rx="4" opacity=".4"') + R(x - 10, y - 23, 20, 5, '#3a1a30', 'rx="2" opacity=".45"');
  function art() {
    /* Les hautes fenêtres sur la nuit et le quai. */
    const fenetre = (x, lune) => { const d = `M${x - 78} 530V330Q${x - 78} 250 ${x} 250T${x + 78} 330V530Z`; return F(d, '#17234a') + (lune ? rond(x + 30, 320, 16, '#fff0c8') + rond(x + 38, 314, 14, '#17234a') : fois(5, (i) => rond(x - 50 + ((i * 47) % 104), 296 + ((i * 31) % 84), 1.8, '#dfe6ff'))) + R(x - 74, 470, 148, 60, '#0f1734') + fois(5, (i) => R(x - 64 + i * 30, 484, 14, 9, '#ffd27a', 'opacity=".8"')) + L(d, '#8a5468', 12) + L(`M${x} 254V530M${x - 76} 390H${x + 76}`, '#8a5468', 6) + R(x - 94, 528, 188, 14, '#a4667a', 'rx="4"'); };
    const c = ciel(defs('lt-c') + lueur('lt-l', 1372, 240, 330, 260, '#ffb86a', 0.4) + '<g class="lt-mur">' + fenetre(110) + fenetre(320, true) + fenetre(1290) + fenetre(1500) + R(0, 548, 1600, 10, '#8a5468', 'opacity=".7"') + fois(22, (i) => R(20 + i * 74, 570, 54, 70, '#000', 'rx="5" opacity=".09"'))
      + suspension('lt-c', 1372, 240, 112) + horloge('lt-c', 1372, 240, 112));
    const s = sol(defs('lt-s') + `<defs>${lg('lt-sol', ['#6a3f58', '#2a1730'])}</defs>` + R(0, 152, 1600, 108, 'url(#lt-sol)') + fois(30, (i) => F(`M${800 + (i - 15) * 74} 152h37L${800 + (i - 14.5) * 128} 260H${800 + (i - 15) * 128}Z`, '#fff', 'opacity=".07"')) + R(0, 150, 1600, 5, '#d8965e')
      + lueur('lt-s1', 760, 110, 420, 80, '#ffb86a', 0.28)
      + ombre(800, 213, 300, 8) + [580, 800, 1020].map((x) => R(x - 7, 158, 14, 54, 'url(#lt-sfe)') + R(x - 18, 206, 36, 8, 'url(#lt-sfe)', 'rx="3"')).join('')
      + R(528, 140, 544, 30, 'url(#lt-sfe)', 'rx="15"') + R(544, 140, 512, 4, '#c9bfe8', 'opacity=".7"') + fois(14, (i) => rond(548 + i * 38.8, 155, 8, 'url(#lt-sla)'))
      + fois(3, (i) => rond(560 + i * 22, 126, 5.5, '#8fe6f0', `opacity="${0.35 + i * 0.25}"`)) + lueur('lt-s2', 652, 112, 60, 58, '#52dcec', 0.75) + jeton(652, 139, '#bdf6ff') + T(652, 82, '1er', 22, '#bdf6ff')
      + fois(3, (i) => jeton(724 + i * 44, 139, '#ff7b93')) + fois(5, (i) => jeton(868 + i * 44, 139, '#ffc04d')));
    const style = '<style>@media(max-width:700px){.lt-mur{opacity:.3}}@media(min-width:701px) and (max-width:1499px){.lt-mg{transform:translate(0px,265px) scale(.58)}.lt-md{transform:translate(168px,265px) scale(.58)}}</style>';
    const g = gauche(style + defs('lt-g') + `<g class="lt-mg">${lueur('lt-g1', 190, 470, 240, 230, '#ffb86a', 0.3)}${G(188, 630, guichet('lt-g'), 1.08)}</g>`);
    const d = droite(defs('lt-d') + `<g class="lt-md">${lueur('lt-d1', 210, 540, 220, 160, '#ffb86a', 0.25)}${G(205, 630, banc('lt-d'), 1.05)}</g>`);
    const t = haut(defs('lt-t') + lueur('lt-t1', 200, 150, 220, 160, '#ffb86a', 0.35) + G(102, 270, guichet('lt-t'), 0.52) + suspension('lt-t', 291, 130, 80) + horloge('lt-t', 291, 130, 82) + R(8, 270, 374, 5, '#d8965e', 'rx="2"'));
    return c + s + g + d + t;
  }
  DECORS['latence'] = { ...DECORS['latence'], art, fond: 'linear-gradient(#1c1030,#3a1f48 34%,#6a3a58 62%,#5a3050 78%,#2a1730)' };
})();
