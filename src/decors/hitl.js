/* L'humain dans la boucle : le poste de contrôle. Le pupitre (demande, approuver, refuser), la barrière qui arrête l'action irréversible, le tapis où le reste avance. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#hi-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="hi-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="hi-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.hi-d){overflow:visible}.hi-po,.hi-tb{display:none}@media(max-width:700px){.hi-pc,.hi-nt{display:none}.hi-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="hi-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('acier', ['#9aa3dc', '#4a508e', '#23264e'])}${lg('cote', ['#30346a', '#12132e'], 1, 0)}${lg('dome', ['#9b86f0', '#5b45b4', '#2b1f62'], 1, 1)}${lg('laiton', ['#ffe9a6', '#c8922e', '#6d440f'], 1, 1)}${lg('ecran', ['#17304a', '#08101f'])}${lg('vert', ['#b4ffd4', '#2fbd72', '#0c5c34'])}${lg('rouge', ['#ffb0a8', '#e0344c', '#72081f'])}${lg('caisse', ['#d99a58', '#8e5627'], .3)}${lg('mur', ['#6a5ac0', '#1b1a48'])}${rg('lr', '#ff3f5f', .55)}${rg('lv', '#52e39a', .35)}${rg('la', '#ffd98a', .34)}${rg('lb', '#8fa4ff', .3)}</defs>`;
  const coche = (x, y, k = 1, c = '#fff') => G(x, y, L('M-13 0l9 10 19-21', c, 7), k);
  const croix = (x, y, k = 1) => G(x, y, L('M-10-10l20 20M10-10l-20 20', '#fff', 7), k);
  /* Le bouton-champignon : collerette de laiton, dôme, reflet. */
  const bouton = (x, y, g, ic, k = 1) => G(x, y, E(6, 20, 66, 24, '#05061a', 'opacity=".45"') + F('M-60 0v12a60 24 0 0 0 120 0V0z', U('laiton'), K) + E(0, 0, 60, 24, U('laiton'), K) + F('M-44-2v-14a44 30 0 0 1 88 0v14a44 17 0 0 1-88 0z', U(g), K) + F('M-30-28q10-14 30-15', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"') + ic, k);
  /* La demande soumise à l'humain : l'action exacte, ses paramètres, le délai. */
  const ecran = () => R(30, 30, 340, 250, U('dome'), `rx="26" ${K}`) + R(46, 46, 308, 218, U('ecran'), `rx="12" ${K}`) + R(46, 46, 308, 54, U('rouge'), 'rx="12"') + F('M76 58l22 34h-44z', '#ffe08a', K) + T(76, 88, '!', 24, '#5a1020') + T(232, 83, 'DELETE prod', 29, '#fff')
    + fois(3, (i) => C(76, 130 + i * 31, 6, '#8fa4ff') + R(94, 125 + i * 31, 66 - i * 8, 10, '#8fa4ff', 'rx="5"') + R(182, 125 + i * 31, 148 - i * 28, 10, '#d9def8', 'rx="5" opacity=".75"'))
    + R(70, 232, 262, 14, '#2a3a5c', 'rx="7"') + R(70, 232, 96, 14, U('laiton'), 'rx="7"') + F('M60 40h130L90 258H52z', '#fff', 'opacity=".05"');
  /* Le signe du bâtiment : la coupole, l'humain casqué et le robot derrière leurs deux baies, la rampe de voyants, l'étoile. */
  const dome = () => {
    const forme = 'M22 392V300C44 150 106 66 200 66S356 150 378 300V392z';
    const baie = 'M48 300C64 192 116 118 190 100V300z';
    const etoile = F('M200 -6l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z', '#ffe95a', K);
    return E(200, 200, 215, 210, U('lb')) + F('M22 16l128 10v12zM378 16l-128 10v12z', '#fff0b0') + etoile + C(200, 57, 11, '#ff9fc0', K)
      + F('M356 210q40 60 42 100v82h-20z', '#6a3a78', K) + F(forme, '#a888fa', K) + L(forme, '#f6eaff', 7)
      + [baie, 'M352 300C336 192 284 118 210 100V300z'].map((d) => F(d, '#45b4c8', K) + L(d, '#fff3c0', 8)).join('')
      /* l'humain */
      + F('M72 296v-22q2-48 56-50q54 2 56 50v22z', '#e8c8ff', K) + C(128, 207, 31, '#ffcf9a', K) + C(117, 208, 4, ENCRE) + C(139, 208, 4, ENCRE) + L('M118 222q10 8 20 0', ENCRE, 3.5)
      + F('M90 196q0-42 38-42t38 42z', '#fff6d0', K) + R(84, 192, 88, 12, '#fff6d0', `rx="6" ${K}`) + L('M128 156v34', '#e0c878', 6)
      /* le robot */
      + L('M272 158v-26', '#7ff6ff', 5) + C(272, 130, 7, '#ff9fc0', K) + R(236, 156, 72, 64, '#173a58', `rx="13" stroke="#7ff6ff" stroke-width="7"`) + C(258, 188, 12, '#ffe95a', K) + C(288, 188, 12, '#ffe95a', K) + C(258, 188, 4.5, ENCRE) + C(288, 188, 4.5, ENCRE)
      + R(226, 228, 94, 68, '#173a58', `rx="14" stroke="#7ff6ff" stroke-width="7"`) + R(242, 244, 62, 34, '#48d8f0', 'rx="7"')
      + R(44, 312, 312, 58, '#0b0714', `rx="10" ${K}`) + ['#8ffcff', '#fff95a', '#ff9fc0', '#8ffcff', '#ffa84a', '#fff95a'].map((c, i) => C(76 + i * 50, 341, 22, c, 'opacity=".2"') + C(76 + i * 50, 341, 14, c)).join('');
  };
  /* Le pupitre sous la coupole : le plan incliné, approuver et refuser, le piètement. */
  const pupitre = () => E(205, 682, 200, 18, '#05061a', 'opacity=".55"')
    + F('M92 490H308L328 672H72z', U('acier'), K) + F('M308 490l30 12 18 166-28 8z', U('cote'), K) + R(112, 520, 176, 116, U('cote'), `rx="8" ${K}`) + fois(5, (i) => R(134, 538 + i * 19, 132, 7, '#05061a', 'rx="3"')) + R(58, 664, 286, 26, U('laiton'), `rx="7" ${K}`)
    + dome()
    + F('M30 392H370L396 486H4z', U('acier'), K) + L('M32 395H368', '#e4e8ff', 4) + F('M4 486H396V512H4z', U('cote'), K)
    + bouton(112, 446, 'vert', coche(0, -22, 1.3)) + bouton(272, 446, 'rouge', croix(0, -22, 1.2));
  /* La barrière d'arrêt : fût, feux, lisse rayée abaissée, contrepoids. */
  const lisse = (x, y, l) => R(x, y - 14, l, 28, '#fff3e4', `rx="14" ${K}`) + fois(Math.floor((l - 60) / 56), (i) => F(`M${x + 34 + i * 56} ${y - 13}h26l-14 26h-26z`, '#d5283f')) + R(x + 8, y - 10, l - 16, 5, '#fff', 'rx="2" opacity=".6"') + C(x + l - 8, y, 13, U('rouge'), K);
  const borne = () => E(92, 636, 96, 16, '#05061a', 'opacity=".6"') + R(36, 606, 112, 30, U('cote'), `rx="6" ${K}`) + R(52, 360, 80, 250, U('acier'), `rx="12" ${K}`) + R(112, 366, 18, 238, '#05061a', 'opacity=".28"') + F('M52 392q0-46 40-46t40 46z', U('dome'), K)
    + R(66, 238, 52, 110, U('cote'), `rx="14" ${K}`) + E(92, 266, 60, 52, U('lr')) + C(92, 266, 18, U('rouge'), K) + C(92, 318, 18, '#123a2c', K) + C(86, 260, 5, '#fff', 'opacity=".8"') + C(92, 452, 26, U('laiton'), K) + C(92, 452, 8, '#12132e') + R(66, 500, 52, 70, U('cote'), `rx="6" ${K}`) + coche(92, 535, 1, '#52e39a');
  const barriere = (l = 300) => borne() + R(6, 436, 60, 34, U('cote'), `rx="8" ${K}`) + lisse(86, 452, l);
  /* Une caisse posée sur le tapis. */
  const caisse = (x, y, ok, k = 1) => G(x, y, E(8, 2, 58, 8, '#05061a', 'opacity=".5"') + R(-46, -72, 92, 72, U(ok ? 'caisse' : 'rouge'), `rx="5" ${K}`) + F('M-46-72l16-16h92l-16 16z', ok ? '#f0bd80' : '#ff9a96', K) + F('M46-72l16-16v72L46 0z', ok ? '#6c3e1c' : '#7c0c24', K) + (ok ? C(0, -36, 22, U('vert'), K) + coche(0, -36, .8) : T(0, -18, '!', 52, '#fff')), k);
  function art() {
    /* La salle : une voûte qui reprend la coupole du bâtiment, des montants, des lampes. */
    const voute = (x) => F(`M${x - 210} 640V300a210 230 0 0 1 420 0V640z`, U('mur'), 'opacity=".5"') + L(`M${x - 210} 640V300a210 230 0 0 1 420 0V640`, '#a99cf0', 10, 'opacity=".35"');
    const salle = voute(140) + voute(1420) + E(1420, 320, 320, 300, U('lb'));
    const solide = R(-40, 196, 1680, 70, U('acier')) + R(-40, 196, 1680, 70, '#0a0b22', 'opacity=".6"') + R(-40, 196, 1680, 5, '#a8b1ee', 'opacity=".6"') + fois(15, (i) => L(`M${i * 120 - 40} 202L${800 + (i * 120 - 840) * 1.4} 262`, '#a8b1ee', 2, 'opacity=".2"'));
    /* À gauche : la demande soumise, puis la barrière qui retient l'action irréversible. */
    const cote = E(170, 430, 240, 260, U('lr')) + G(30, 188, ecran(), .86) + G(10, 250, barriere(450) + caisse(330, 644, 0, 1.25), .675);
    return ciel(DEFS() + CSS + salle)
      + sol(solide) + gauche(K_('g', cote)) + droite(K_('d', pupitre()))
      + haut(E(195, 150, 200, 150, U('lb')) + G(111, 14, pupitre(), .41) + G(-6, 44, barriere(), .32) + caisse(338, 276, 0, .8));
  }

  DECORS['hitl'] = { ...DECORS['hitl'], art, fond: 'linear-gradient(#0b0f2e,#1c255a 44%,#3d3a78 74%,#15132f)' };
})();
