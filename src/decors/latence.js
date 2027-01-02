/* Latence : le guichet affiche le temps du premier token, le tapis montre l'attente puis la suite ; à droite une salle d'attente de gare (horloge, N° 87, fauteuils). */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'te', ['#3fa6a0', '#1f6d72', '#103f4c'])}${lg(p + 'th', ['#6cc8bc', '#23777a'])}${lg(p + 'ro', ['#8a1c38', '#e0546a', '#a82844', '#5a1028'], 1, 0)}${lg(p + 'fo', ['#5cae7c', '#1d5440'])}${lg(p + 'ca', ['#fffdf2', '#f1e4cc'], 1, 1)}${lg(p + 'bo', ['#b06a48', '#7a3e33', '#48222c'])}${lg(p + 'bh', ['#5a2a30', '#b9714c', '#8a4a38', '#3e1c28'], 1, 0)}${lg(p + 'la', ['#fff0bd', '#e0ac45', '#8a5a18'], 1, 1)}${lg(p + 'fe', ['#6f6790', '#322a4c'])}${lg(p + 'vi', ['#ffeab0', '#ffb95e', '#c86a48'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0d0616" opacity=".55"/>`;
  /* Le guichet : boiserie, vitre éclairée à barreaux, tablette, et l'afficheur du premier token. Origine : sol, milieu. */
  const guichet = (p) => ombre(6, 2, 180, 15) + R(-150, -350, 300, 350, `url(#${p}bo)`, 'rx="6"') + R(-164, -366, 328, 24, `url(#${p}bh)`, 'rx="5"') + R(-156, -14, 312, 16, '#2a1320', 'rx="3"')
    + R(-112, -326, 224, 66, `url(#${p}la)`, 'rx="10"') + R(-104, -319, 208, 52, '#130c1c', 'rx="6"') + T(-46, -282, 'TTFT', 26, '#52dcec') + T(46, -281, '0,9 s', 32, '#f4fdff')
    + F('M-108-98V-180Q-108-244 0-244T108-180V-98Z', `url(#${p}la)`) + F('M-96-98V-180Q-96-232 0-232T96-180V-98Z', `url(#${p}vi)`)
    + lueur(p + 'v', 0, -170, 96, 74, '#fff3c4', 0.8) + fois(5, (i) => R(-66 + i * 32, -230 + Math.abs(i - 2) * 6, 5, 132 - Math.abs(i - 2) * 6, `url(#${p}la)`)) + R(-96, -166, 192, 6, `url(#${p}la)`)
    + R(-136, -100, 272, 22, `url(#${p}bh)`, 'rx="5"') + R(-136, -100, 272, 4, '#f0b98a', 'opacity=".7"') + [-128, 14].map((x) => R(x, -64, 114, 46, '#000', 'rx="5" opacity=".2"') + R(x + 8, -57, 98, 32, 'none', 'rx="3" stroke="#d8965e" stroke-width="2.5" opacity=".6"')).join('')
    + G(68, -106, F('M-22 6q0-26 22-26t22 26Z', `url(#${p}la)`) + rond(0, -24, 5, '#fff0bd') + R(-27, 5, 54, 6, '#8a5a18', 'rx="2"'));
  /* La salle d'attente d'une gare : la grande horloge au mur, le numéro appelé, deux fauteuils, la borne à tickets et une plante. */
  const horloge = (p, x, y, r) => {
    const pt = (a, k) => `${(x + r * k * Math.sin(a * 0.017453)).toFixed(1)} ${(y - r * k * Math.cos(a * 0.017453)).toFixed(1)}`;
    return rond(x + 10, y + 16, r, '#0d0616', 'opacity=".45"')
      /* la potence de fer forgé, scellée au mur */
      + R(372, y - 82, 18, 150, `url(#${p}fe)`, 'rx="6" stroke="#0d0616" stroke-width="3"') + [y - 66, y + 52].map((v) => rond(381, v, 4, `url(#${p}la)`)).join('')
      + [['#0d0616', 15], [`url(#${p}la)`, 8]].map(([c, e]) => L(`M374 ${y - 56}H${x + r * 0.62}M374 ${y + 46}C340 ${y + 40} 352 ${y - 20} 330 ${y - 48}C318 ${y - 62} 306 ${y - 40} 322 ${y - 36}`, c.startsWith('url') ? '#c99a48' : c, e)).join('')
      + rond(x, y, r, `url(#${p}la)`, 'stroke="#3a1c0c" stroke-width="3"') + rond(x, y, r * 0.93, `url(#${p}fe)`) + rond(x, y, r * 0.85, `url(#${p}la)`) + rond(x, y, r * 0.815, `url(#${p}ca)`)
      + fois(60, (i) => i % 5 ? L(`M${pt(i * 6, 0.735)}L${pt(i * 6, 0.775)}`, '#4a3a48', 1.6) : L(`M${pt(i * 6, 0.65)}L${pt(i * 6, 0.775)}`, '#1a0f20', i % 15 ? 5 : 9, 'style="stroke-linecap:butt"'))
      + [['12', 0], ['3', 90], ['6', 180], ['9', 270]].map(([n, a]) => { const [u, v] = pt(a, 0.5).split(' ').map(Number); return T(u, v + r * 0.065, n, Math.round(r * 0.18), '#1a0f20'); }).join('')
      + L(`M${pt(122, -0.06)}L${pt(305, 0.44)}`, '#1a0f20', r * 0.075) + L(`M${pt(240, -0.06)}L${pt(60, 0.68)}`, '#1a0f20', r * 0.048)
      + L(`M${pt(30, -0.2)}L${pt(210, 0.66)}`, '#d42f4e', r * 0.018) + rond(...pt(210, 0.55).split(' ').map(Number), r * 0.052, '#d42f4e') + rond(x, y, r * 0.06, `url(#${p}la)`, 'stroke="#3a1c0c" stroke-width="2"')
      + F(`M${pt(-78, 0.79)}A${r * 0.79} ${r * 0.79} 0 0 1 ${pt(12, 0.79)}Q${pt(-40, 0.42)} ${pt(-78, 0.79)}Z`, '#fff', 'opacity=".22"');
  };
  const afficheur = (p, x, y) => R(x - 92, y + 9, 196, 92, '#0d0616', 'rx="12" opacity=".4"') + R(x - 98, y, 196, 92, `url(#${p}fe)`, 'rx="12" stroke="#1a0b2e" stroke-width="3"') + R(x - 88, y + 10, 176, 72, '#140a14', 'rx="6"')
    + lueur(p + 'af', x, y + 48, 92, 42, '#ff9a3c', 0.35) + T(x, y + 66, 'N° 87', 52, '#ffb347') + F(`M${x - 88} ${y + 10}h70l-34 72h-36Z`, '#fff', 'opacity=".06"') + R(x - 98, y + 2, 196, 3, '#c9bfe8', 'opacity=".6"');
  /* Un fauteuil de velours, pieds de bois. Origine : sol, milieu ; 124 x 222. */
  const fauteuil = (p) => { const E = 'stroke="#0c2430" stroke-width="3"';
    return ombre(4, -2, 68, 9) + [-46, 46].map((x) => F(`M${x - 8}-34h16l-4 34h-8Z`, `url(#${p}bo)`, E)).join('')
      + F('M-46-96V-186Q-46-222 0-222T46-186V-96Z', `url(#${p}te)`, E) + L('M-36-188Q-34-210 0-211T36-188', '#8fe0d8', 3, 'opacity=".6"')
      + fois(3, (j) => fois(j % 2 ? 2 : 3, (i) => rond((j % 2 ? -13 : -26) + i * 26, -186 + j * 22, 3.2, '#0c3a40')))
      + R(-44, -108, 88, 36, `url(#${p}th)`, `rx="14" ${E}`) + R(-48, -76, 96, 46, `url(#${p}te)`, `rx="8" ${E}`) + L('M-40-102H40', '#a4ece4', 3, 'opacity=".5"')
      + [-1, 1].map((k) => `<g transform="scale(${k} 1)">` + R(38, -124, 24, 92, `url(#${p}te)`, `rx="11" ${E}`) + R(34, -134, 32, 26, `url(#${p}th)`, `rx="13" ${E}`) + rond(50, -121, 5, `url(#${p}la)`) + '</g>').join('')
      + L('M-46-34H46', '#e0ac45', 3); };
  /* La borne qui distribue les numéros. Origine : sol, milieu ; 60 x 240. */
  const distributeur = (p) => ombre(2, -2, 36, 7) + R(-27, -14, 54, 14, `url(#${p}fe)`, 'rx="5"') + R(-6, -160, 12, 148, `url(#${p}la)`) + rond(0, -160, 10, `url(#${p}la)`)
    + R(-28, -236, 56, 78, `url(#${p}ro)`, 'rx="20" stroke="#3a0c1c" stroke-width="3"') + L('M-19-218Q-19-228-6-229', '#ffd0d8', 4, 'opacity=".7"') + R(-18, -208, 36, 20, '#fff2d8', 'rx="4"') + T(0, -193, 'N°', 15, '#7a1830') + R(-19, -176, 38, 7, '#1a0710', 'rx="3"')
    + F('M-13-172H13V-130L7-135 0-130-7-135-13-130Z', '#fff8e6', 'stroke="#8a6a4a" stroke-width="1.5"') + T(0, -145, '88', 17, '#2a1018');
  const plante = (p) => {
    const feuille = (a, l, c) => G(0, -76, F(`M0 0Q${-l * 0.24} ${-l * 0.45} 0 ${-l}Q${l * 0.24} ${-l * 0.45} 0 0Z`, c, 'stroke="#0d2a20" stroke-width="2.5"') + L(`M0-6Q3 ${-l * 0.5} 0 ${-l * 0.88}`, '#8fd0a0', 1.8, 'opacity=".7"'), 1, a * 0.62);
    return ombre(2, -2, 40, 7) + [[-34, 132, '#1f5a44'], [28, 150, '#24684c'], [-6, 190, `url(#${p}fo)`], [13, 122, `url(#${p}fo)`], [-20, 100, '#2f7a58'], [38, 88, `url(#${p}fo)`]].map(([a, l, c]) => feuille(a, l, c)).join('')
      + F('M-30-80H30L22-4Q0 4-22-4Z', `url(#${p}bh)`, 'stroke="#2a1018" stroke-width="3"') + R(-34, -88, 68, 14, `url(#${p}la)`, 'rx="5" stroke="#3a1c0c" stroke-width="2.5"') + L('M-20-66L-15-14', '#f0b98a', 4, 'opacity=".5"');
  };
  const salle = (p) => horloge(p, 186, 152, 128) + afficheur(p, 196, 322) + G(132, 690, fauteuil(p), 1.04) + G(256, 690, fauteuil(p), 1.04) + G(41, 690, distributeur(p)) + G(355, 690, plante(p), 0.68);
  function art() {
    /* Les hautes fenêtres sur la nuit et le quai. */
    const fenetre = (x, lune) => { const d = `M${x - 78} 530V330Q${x - 78} 250 ${x} 250T${x + 78} 330V530Z`; return F(d, '#17234a') + (lune ? rond(x + 30, 320, 16, '#fff0c8') + rond(x + 38, 314, 14, '#17234a') : fois(5, (i) => rond(x - 50 + ((i * 47) % 104), 296 + ((i * 31) % 84), 1.8, '#dfe6ff'))) + R(x - 74, 470, 148, 60, '#0f1734') + fois(5, (i) => R(x - 64 + i * 30, 484, 14, 9, '#ffd27a', 'opacity=".8"')) + L(d, '#8a5468', 12) + L(`M${x} 254V530M${x - 76} 390H${x + 76}`, '#8a5468', 6) + R(x - 94, 528, 188, 14, '#a4667a', 'rx="4"'); };
    const c = ciel(defs('lt-c') + '<g class="lt-mur" transform="translate(0 80)">' + fenetre(110) + fenetre(320, true) + R(0, 548, 1600, 10, '#8a5468', 'opacity=".7"') + fois(22, (i) => R(20 + i * 74, 570, 54, 70, '#000', 'rx="5" opacity=".09"'))
      );
    const s = sol(defs('lt-s') + `<defs>${lg('lt-sol', ['#6a3f58', '#2a1730'])}</defs>` + R(0, 152, 1600, 108, 'url(#lt-sol)') + fois(30, (i) => F(`M${800 + (i - 15) * 74} 152h37L${800 + (i - 14.5) * 128} 260H${800 + (i - 15) * 128}Z`, '#fff', 'opacity=".07"')) + R(0, 150, 1600, 5, '#d8965e') + lueur('lt-s1', 760, 160, 420, 80, '#ffb86a', 0.28));
    /* À gauche : le guichet (premier token) et, posé sur son toit, le tapis de la réponse : l'attente, le 1er token, la suite. */
    const petit = (x, c) => R(x - 12, 232, 25, 36, c, 'rx="5"') + R(x - 8, 236, 17, 7, '#fff', 'rx="3" opacity=".4"') + R(x - 6, 250, 13, 4, '#3a1a30', 'opacity=".45"');
    const tapis = [62, 338].map((x) => R(x - 8, 290, 16, 66, 'url(#lt-gfe)')).join('') + R(4, 268, 392, 30, 'url(#lt-gfe)', 'rx="15"') + R(18, 271, 364, 4, '#c9bfe8', 'opacity=".7"') + fois(11, (i) => rond(20 + i * 36, 283, 8, 'url(#lt-gla)'))
      + fois(3, (i) => rond(22 + i * 17, 256, 5.5, '#8fe6f0', `opacity="${0.35 + i * 0.3}"`)) + lueur('lt-g2', 88, 248, 50, 50, '#52dcec', 0.8) + petit(88, '#bdf6ff') + T(88, 216, '1er', 26, '#bdf6ff')
      + fois(3, (i) => petit(136 + i * 30, '#ff7b93')) + fois(5, (i) => petit(244 + i * 30, '#ffc04d'));
    const g = gauche('<style>@media(max-width:700px){.lt-mur{opacity:.25}}</style>' + defs('lt-g') + lueur('lt-g1', 200, 520, 185, 180, '#ffb86a', 0.3) + tapis + G(196, 690, guichet('lt-g'), 0.95));
    const d = droite(defs('lt-d') + lueur('lt-d1', 200, 420, 185, 280, '#ffb86a', 0.25) + salle('lt-d'));
    const t = haut(defs('lt-t') + lueur('lt-t1', 200, 150, 220, 160, '#ffb86a', 0.35) + G(86, 276, guichet('lt-t'), 0.47) + G(174, 20, salle('lt-t'), 0.37) + R(8, 276, 374, 5, '#d8965e', 'rx="2"'));
    return c + s + g + d + t;
  }
  DECORS['latence'] = { ...DECORS['latence'], art, fond: 'linear-gradient(#1c1030,#3a1f48 34%,#6a3a58 62%,#5a3050 78%,#2a1730)' };
})();
