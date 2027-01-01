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
  const CSS = '<style>svg:has(>.hi-d){overflow:visible}.hi-po,.hi-tb{display:none}@media(min-width:1500px) and (max-width:1800px){.hi-d{transform:scale(.72);transform-origin:400px 660px}.hi-g{transform:scale(.72);transform-origin:0px 660px}}@media(min-width:701px) and (max-width:1499px){.hi-d,.hi-pc{display:none}.hi-po{display:inline}.hi-g{transform:translate(0px,-22px) scale(.54);transform-origin:0px 700px}}@media(max-width:700px){.hi-pc,.hi-nt{display:none}.hi-tb{display:inline}}</style>';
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
  /* Le pupitre entier : le dôme signal, l'écran, le plan incliné, le piètement. */
  const pupitre = () => E(205, 622, 215, 26, '#05061a', 'opacity=".55"')
    + F('M92 420H308L328 612H72z', U('acier'), K) + F('M308 420l30 12 18 172-28 8z', U('cote'), K) + R(112, 450, 176, 126, U('cote'), `rx="8" ${K}`) + fois(5, (i) => R(134, 470 + i * 19, 132, 7, '#05061a', 'rx="3"')) + R(58, 606, 286, 26, U('laiton'), `rx="7" ${K}`)
    + R(176, 270, 48, 60, U('cote'), K) + ecran()
    + F('M34 320H366L394 416H6z', U('acier'), K) + L('M36 323H364', '#e4e8ff', 4) + F('M6 416H394V442H6z', U('cote'), K) + F('M366 320l18 8 26 90-16-2z', U('cote'), K)
    + bouton(106, 372, 'vert', coche(0, -22, 1.3)) + bouton(252, 372, 'rouge', croix(0, -22, 1.2))
    + C(352, 378, 19, U('laiton'), K) + C(352, 378, 10, '#12132e') + R(348, 356, 9, 28, U('acier'), `rx="3" ${K} transform="rotate(35 352 378)"`)
    + E(200, 20, 110, 60, U('la')) + F('M168 30v-16a32 30 0 0 1 64 0v16z', U('laiton'), K) + F('M180 10q4-14 18-16', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"') + R(158, 26, 84, 10, U('cote'), `rx="4" ${K}`);
  /* La barrière d'arrêt : fût, feux, lisse rayée abaissée, contrepoids. */
  const lisse = (x, y, l) => R(x, y - 14, l, 28, '#fff3e4', `rx="14" ${K}`) + fois(Math.floor((l - 60) / 56), (i) => F(`M${x + 34 + i * 56} ${y - 13}h26l-14 26h-26z`, '#d5283f')) + R(x + 8, y - 10, l - 16, 5, '#fff', 'rx="2" opacity=".6"') + C(x + l - 8, y, 13, U('rouge'), K);
  const borne = () => E(92, 636, 96, 16, '#05061a', 'opacity=".6"') + R(36, 606, 112, 30, U('cote'), `rx="6" ${K}`) + R(52, 360, 80, 250, U('acier'), `rx="12" ${K}`) + R(112, 366, 18, 238, '#05061a', 'opacity=".28"') + F('M52 392q0-46 40-46t40 46z', U('dome'), K)
    + R(66, 238, 52, 110, U('cote'), `rx="14" ${K}`) + E(92, 266, 60, 52, U('lr')) + C(92, 266, 18, U('rouge'), K) + C(92, 318, 18, '#123a2c', K) + C(86, 260, 5, '#fff', 'opacity=".8"') + C(92, 452, 26, U('laiton'), K) + C(92, 452, 8, '#12132e') + R(66, 500, 52, 70, U('cote'), `rx="6" ${K}`) + coche(92, 535, 1, '#52e39a');
  const barriere = () => borne() + R(6, 436, 60, 34, U('cote'), `rx="8" ${K}`) + lisse(86, 452, 300);
  /* Une caisse posée sur le tapis. */
  const caisse = (x, y, ok, k = 1) => G(x, y, E(8, 2, 58, 8, '#05061a', 'opacity=".5"') + R(-46, -72, 92, 72, U(ok ? 'caisse' : 'rouge'), `rx="5" ${K}`) + F('M-46-72l16-16h92l-16 16z', ok ? '#f0bd80' : '#ff9a96', K) + F('M46-72l16-16v72L46 0z', ok ? '#6c3e1c' : '#7c0c24', K) + (ok ? C(0, -36, 22, U('vert'), K) + coche(0, -36, .8) : T(0, -18, '!', 52, '#fff')), k);
  const tapis = () => R(-40, 170, 1680, 34, U('cote'), K) + R(-40, 166, 1680, 8, '#a8b1ee') + fois(28, (i) => C(i * 60 - 10, 189, 11, U('acier'), K) + C(i * 60 - 10, 189, 3, ENCRE)) + R(-40, 204, 1680, 60, U('acier')) + R(-40, 204, 1680, 60, '#0a0b22', 'opacity=".55"');
  function art() {
    /* La salle : une voûte qui reprend la coupole du bâtiment, des montants, des lampes. */
    const voute = (x) => F(`M${x - 210} 640V300a210 230 0 0 1 420 0V640z`, U('mur'), 'opacity=".5"') + L(`M${x - 210} 640V300a210 230 0 0 1 420 0V640`, '#a99cf0', 10, 'opacity=".35"') + L(`M${x} 70V640M${x - 196} 220H${x + 196}`, '#a99cf0', 4, 'opacity=".18"');
    const lampe = (x, y) => L(`M${x} -10V${y}`, '#6d440f', 5) + F(`M${x - 38} ${y + 30}q4-34 38-34t38 34z`, U('dome'), K) + E(x, y + 31, 30, 7, '#ffeab0') + F(`M${x - 32} ${y + 32}L${x - 110} ${y + 300}H${x + 110}L${x + 32} ${y + 32}z`, '#ffdf98', 'opacity=".07"');
    const salle = voute(140) + voute(1420) + E(1420, 320, 320, 300, U('lb')) + K_('pc', lampe(1270, 70) + lampe(1470, 120));
    const bande = tapis() + K_('nt', E(640, 150, 300, 90, U('lv')) + caisse(520, 170, 1) + caisse(700, 170, 1) + caisse(880, 170, 1) + F('M965 118h40v-18l40 34-40 34v-18h-40z', U('vert'), K))
      + K_('tb', E(720, 150, 260, 100, U('lv')) + caisse(590, 170, 1, 1.25) + caisse(760, 170, 1, 1.25) + F('M880 112h46v-22l50 42-50 42v-22h-46z', U('vert'), K));
    const cote = E(170, 420, 240, 260, U('lr')) + barriere() + caisse(270, 606, 0, 1.15);
    return ciel(DEFS() + CSS + salle + K_('po', G(1190, 30, pupitre(), .62)))
      + sol(bande) + gauche(K_('g', cote)) + droite(K_('d', G(-14, 12, pupitre(), 1)))
      + haut(E(195, 150, 200, 150, U('lb')) + G(176, 22, pupitre(), .41) + G(-2, 48, barriere(), .36) + caisse(104, 276, 0, .7));
  }

  DECORS['hitl'] = { ...DECORS['hitl'], art, fond: 'linear-gradient(#0b0f2e,#1c255a 44%,#3d3a78 74%,#15132f)' };
})();
