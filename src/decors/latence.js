/* Latence : le guichet affiche le temps du premier token, le tapis montre l'attente puis la suite ; à droite la salle d'attente du bâtiment (horloge, N 87, sièges). */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bo', ['#b06a48', '#7a3e33', '#48222c'])}${lg(p + 'bh', ['#5a2a30', '#b9714c', '#8a4a38', '#3e1c28'], 1, 0)}${lg(p + 'la', ['#fff0bd', '#e0ac45', '#8a5a18'], 1, 1)}${lg(p + 'fe', ['#6f6790', '#322a4c'])}${lg(p + 'vi', ['#ffeab0', '#ffb95e', '#c86a48'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0d0616" opacity=".55"/>`;
  /* Le guichet : boiserie, vitre éclairée à barreaux, tablette, et l'afficheur du premier token. Origine : sol, milieu. */
  const guichet = (p) => ombre(6, 2, 180, 15) + R(-150, -350, 300, 350, `url(#${p}bo)`, 'rx="6"') + R(-164, -366, 328, 24, `url(#${p}bh)`, 'rx="5"') + R(-156, -14, 312, 16, '#2a1320', 'rx="3"')
    + R(-112, -326, 224, 66, `url(#${p}la)`, 'rx="10"') + R(-104, -319, 208, 52, '#130c1c', 'rx="6"') + T(-46, -282, 'TTFT', 26, '#52dcec') + T(46, -281, '0,9 s', 32, '#f4fdff')
    + F('M-108-98V-180Q-108-244 0-244T108-180V-98Z', `url(#${p}la)`) + F('M-96-98V-180Q-96-232 0-232T96-180V-98Z', `url(#${p}vi)`)
    + lueur(p + 'v', 0, -170, 96, 74, '#fff3c4', 0.8) + fois(5, (i) => R(-66 + i * 32, -230 + Math.abs(i - 2) * 6, 5, 132 - Math.abs(i - 2) * 6, `url(#${p}la)`)) + R(-96, -166, 192, 6, `url(#${p}la)`)
    + R(-136, -100, 272, 22, `url(#${p}bh)`, 'rx="5"') + R(-136, -100, 272, 4, '#f0b98a', 'opacity=".7"') + [-128, 14].map((x) => R(x, -64, 114, 46, '#000', 'rx="5" opacity=".2"') + R(x + 8, -57, 98, 32, 'none', 'rx="3" stroke="#d8965e" stroke-width="2.5" opacity=".6"')).join('')
    + G(68, -106, F('M-22 6q0-26 22-26t22 26Z', `url(#${p}la)`) + rond(0, -24, 5, '#fff0bd') + R(-27, 5, 54, 6, '#8a5a18', 'rx="2"'));
  /* Le signe du bâtiment : la salle d'attente (horloge, numéro N 87, trois sièges, deux silhouettes et un bagage, trois points). Origine : milieu, haut du cadre ; 364 x 440. */
  const salle = (p) => {
    const pt = (a, r) => [-82 + r * Math.sin(a * 0.017453), 102 - r * Math.cos(a * 0.017453)];
    const siege = (x, c) => R(x, 228, 22, 174, c, 'rx="5" stroke="#6a2a5a" stroke-width="5"') + R(x, 372, 104, 38, c, 'rx="10" stroke="#6a2a5a" stroke-width="5"');
    const ombreAssise = (x) => rond(x + 63, 262, 29, '#0d0812') + F(`M${x + 24} 372q0-80 40-80t42 80Z`, '#0d0812');
    return [[-64, '#ff9ae8'], [0, '#ffe94d'], [62, '#7ef2ff']].map(([x, c], i) => rond(x, -34, 22 - i * 2, c, 'opacity=".25"') + rond(x, -34, 15 - i, c)).join('')
      + R(-166, 8, 358, 434, '#4a1c48', 'rx="16"') + R(-182, 0, 358, 434, '#a585ee', 'rx="16" stroke="#f6e2ff" stroke-width="6"') + R(-162, 22, 318, 396, '#d79678', 'rx="8" stroke="#6a3a78" stroke-width="6"')
      + rond(-82, 102, 74, '#6a2a5a') + rond(-82, 102, 65, '#fff3b8') + rond(-82, 102, 54, '#fffacb', 'stroke="#c98a4a" stroke-width="3"')
      + L(`M${pt(0, 48)}A48 48 0 0 1 ${pt(60, 48)}`, '#22b8cc', 9, 'style="stroke-linecap:butt"') + fois(12, (i) => L(`M${pt(i * 30, 41)}L${pt(i * 30, 51)}`, '#3a1a38', 5))
      + L(`M-82 55V102L${pt(60, 42)}`, '#2a0f28', 9) + rond(-82, 102, 7, '#c52b4e')
      + R(6, 52, 142, 98, '#0d0710', 'rx="9" stroke="#6a2a5a" stroke-width="5"') + T(77, 122, 'N 87', 52, 'none', 'stroke="#ff6fa0" stroke-width="9" opacity=".3"') + T(77, 122, 'N 87', 52, '#ff8fb6')
      + siege(-150, '#8ef6ff') + siege(-48, '#ffaad2') + siege(54, '#ffd24a') + ombreAssise(-150) + ombreAssise(-48) + F('M72 372l24-70h52l22 70Z', '#fff45c', 'stroke="#6a2a5a" stroke-width="5"')
      + lueur(p + 'sl', -82, 102, 110, 110, '#fff3b8', 0.35);
  };
  function art() {
    /* Les hautes fenêtres sur la nuit et le quai. */
    const fenetre = (x, lune) => { const d = `M${x - 78} 530V330Q${x - 78} 250 ${x} 250T${x + 78} 330V530Z`; return F(d, '#17234a') + (lune ? rond(x + 30, 320, 16, '#fff0c8') + rond(x + 38, 314, 14, '#17234a') : fois(5, (i) => rond(x - 50 + ((i * 47) % 104), 296 + ((i * 31) % 84), 1.8, '#dfe6ff'))) + R(x - 74, 470, 148, 60, '#0f1734') + fois(5, (i) => R(x - 64 + i * 30, 484, 14, 9, '#ffd27a', 'opacity=".8"')) + L(d, '#8a5468', 12) + L(`M${x} 254V530M${x - 76} 390H${x + 76}`, '#8a5468', 6) + R(x - 94, 528, 188, 14, '#a4667a', 'rx="4"'); };
    const c = ciel(defs('lt-c') + '<g class="lt-mur" transform="translate(0 80)">' + fenetre(110) + fenetre(320, true) + fenetre(1290) + fenetre(1500) + R(0, 548, 1600, 10, '#8a5468', 'opacity=".7"') + fois(22, (i) => R(20 + i * 74, 570, 54, 70, '#000', 'rx="5" opacity=".09"'))
      );
    const s = sol(defs('lt-s') + `<defs>${lg('lt-sol', ['#6a3f58', '#2a1730'])}</defs>` + R(0, 152, 1600, 108, 'url(#lt-sol)') + fois(30, (i) => F(`M${800 + (i - 15) * 74} 152h37L${800 + (i - 14.5) * 128} 260H${800 + (i - 15) * 128}Z`, '#fff', 'opacity=".07"')) + R(0, 150, 1600, 5, '#d8965e') + lueur('lt-s1', 760, 160, 420, 80, '#ffb86a', 0.28));
    /* À gauche : le guichet (premier token) et, posé sur son toit, le tapis de la réponse : l'attente, le 1er token, la suite. */
    const petit = (x, c) => R(x - 12, 232, 25, 36, c, 'rx="5"') + R(x - 8, 236, 17, 7, '#fff', 'rx="3" opacity=".4"') + R(x - 6, 250, 13, 4, '#3a1a30', 'opacity=".45"');
    const tapis = [62, 338].map((x) => R(x - 8, 290, 16, 66, 'url(#lt-gfe)')).join('') + R(4, 268, 392, 30, 'url(#lt-gfe)', 'rx="15"') + R(18, 271, 364, 4, '#c9bfe8', 'opacity=".7"') + fois(11, (i) => rond(20 + i * 36, 283, 8, 'url(#lt-gla)'))
      + fois(3, (i) => rond(22 + i * 17, 256, 5.5, '#8fe6f0', `opacity="${0.35 + i * 0.3}"`)) + lueur('lt-g2', 88, 248, 50, 50, '#52dcec', 0.8) + petit(88, '#bdf6ff') + T(88, 216, '1er', 26, '#bdf6ff')
      + fois(3, (i) => petit(136 + i * 30, '#ff7b93')) + fois(5, (i) => petit(244 + i * 30, '#ffc04d'));
    const g = gauche('<style>@media(max-width:700px){.lt-mur{opacity:.25}}</style>' + defs('lt-g') + lueur('lt-g1', 190, 520, 220, 180, '#ffb86a', 0.3) + tapis + G(196, 690, guichet('lt-g'), 0.95));
    const d = droite(defs('lt-d') + lueur('lt-d1', 200, 420, 240, 280, '#ffb86a', 0.25) + G(202, 226, salle('lt-d'), 1) + R(6, 664, 388, 24, 'url(#lt-dbh)', 'rx="6"') + [50, 350].map((x) => F(`M${x - 14} 688h28l-14 12Z`, '#3e1c28')).join(''));
    const t = haut(defs('lt-t') + lueur('lt-t1', 200, 150, 220, 160, '#ffb86a', 0.35) + G(86, 276, guichet('lt-t'), 0.47) + G(279, 40, salle('lt-t'), 0.54) + R(8, 276, 374, 5, '#d8965e', 'rx="2"'));
    return c + s + g + d + t;
  }
  DECORS['latence'] = { ...DECORS['latence'], art, fond: 'linear-gradient(#1c1030,#3a1f48 34%,#6a3a58 62%,#5a3050 78%,#2a1730)' };
})();
