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

  const DEFS = () => `<defs>${lg('acier', ['#9aa3dc', '#4a508e', '#23264e'])}${lg('cote', ['#30346a', '#12132e'], 1, 0)}${lg('dome', ['#9b86f0', '#5b45b4', '#2b1f62'], 1, 1)}${lg('laiton', ['#ffe9a6', '#c8922e', '#6d440f'], 1, 1)}${lg('ecran', ['#17304a', '#08101f'])}${verre('vert', ['#d8ffe6', '#4fe396', '#14964f', '#07472a'])}${verre('rouge', ['#ffd5cf', '#ff5a68', '#c31c38', '#5e0618'])}${lg('caisse', ['#d99a58', '#8e5627'], .3)}${lg('mur', ['#6a5ac0', '#1b1a48'])}${lg('plateau', ['#5a629c', '#aab4e8', '#7e88c4'])}${lg('peau', ['#f6c6a2', '#dd9c74', '#b5704c'])}${lg('veste', ['#4a559a', '#232a5c', '#141838'])}<linearGradient id="hi-fg" gradientUnits="userSpaceOnUse" x1="334" y1="0" x2="386" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="hi-fondu" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="700"><rect width="400" height="700" fill="url(#hi-fg)"/></mask>${rg('lr', '#ff3f5f', .55)}${rg('lv', '#52e39a', .35)}${rg('la', '#ffd98a', .34)}${rg('lb', '#8fa4ff', .3)}</defs>`;
  const coche = (x, y, k = 1, c = '#fff') => G(x, y, L('M-13 0l9 10 19-21', c, 7), k);
  const croix = (x, y, k = 1) => G(x, y, L('M-10-10l20 20M10-10l-20 20', '#fff', 7), k);
  /* Le bouton : embase d'acier, bague de laiton, dôme de verre bombé éclairé par dessous. */
  const verre = (n, c) => `<radialGradient id="hi-${n}" cx=".38" cy=".28" r=".8">${c.map((s, i) => `<stop offset="${[0, .3, .72, 1][i]}" stop-color="${s}"/>`).join('')}</radialGradient>`;
  const bouton = (x, y, g, ic, k = 1) => G(x, y, E(5, 17, 74, 27, '#05061a', 'opacity=".45"') + F('M-70 0v11a70 26 0 0 0 140 0V0z', U('cote'), K) + E(0, 0, 70, 26, U('acier'), K) + F('M-58-6v8a58 20 0 0 0 116 0v-8z', U('laiton'), K) + E(0, -6, 58, 20, U('laiton'), K) + E(0, -7, 49, 16, '#0b0d24')
    + F('M-48-9C-48-40-28-55 0-55S48-40 48-9A48 15 0 0 1-48-9Z', U(g), K) + L('M-40-9A40 11 0 0 0 40-9', '#fff', 2.5, 'opacity=".35"') + ic + F('M-36-24C-33-42-18-50 2-50C-14-43-26-34-36-24Z', '#fff', 'opacity=".8"') + E(27, -40, 4, 3, '#fff', 'opacity=".8"') + L('M40-26q5 8 5 16', '#fff', 3, 'opacity=".45"'), k);
  /* L'écran de la demande en attente, sur son col d'acier : l'action exacte, ses paramètres, le délai. */
  const ecran = () => F('M176 300h48l10 190h-68z', U('acier'), K) + L('M190 312l-6 170', '#fff', 3, 'opacity=".4"') + R(38, 40, 324, 266, U('acier'), `rx="18" ${K}`) + brosse(44, 46, 312, 254) + R(54, 56, 292, 234, U('ecran'), `rx="9" ${K}`)
    + R(54, 56, 292, 58, U('rouge'), 'rx="9"') + F('M72 100l21-34 21 34z', '#ffd66a', K) + T(93, 96, '!', 21, '#5a1020') + T(231, 96, 'DELETE prod', 29, '#fff')
    + C(86, 143, 12, 'none', 'stroke="#ffd66a" stroke-width="3.5"') + L('M86 136v8l6 4', '#ffd66a', 3) + T(219, 151, 'en attente', 23, '#ffd66a')
    + fois(3, (i) => C(80, 180 + i * 25, 4.5, '#8fa4ff') + R(94, 176 + i * 25, 60 - i * 8, 8, '#8fa4ff', 'rx="4"') + R(176, 176 + i * 25, 144 - i * 30, 8, '#d9def8', 'rx="4" opacity=".7"'))
    + R(74, 262, 252, 12, '#2a3a5c', 'rx="6"') + R(74, 262, 92, 12, U('laiton'), 'rx="6"') + F('M64 64h122L104 282H64z', '#fff', 'opacity=".045"') + C(200, 298, 3.5, '#52e39a');
  /* Les stries de l'acier brossé. */
  const brosse = (x, y, l, h) => { const a = des(7); let d = ''; for (let i = 0; i < 34; i++) { const w = 24 + a() * 90; d += `M${(x + a() * (l - w)).toFixed(0)} ${(y + a() * h).toFixed(0)}h${w.toFixed(0)}`; } return L(d, '#fff', 1, 'opacity=".16"'); };
  /* La main qui hésite, l'index tendu : repère local, le bras arrive de la gauche, les doigts vont vers la droite. */
  const main = () => {
    const P = U('peau'), O = '#8a4830', C2 = '#ffdcc2';
    const bras = 'M-150-38C-122-36-100-30-82-28L-78 34C-102 38-124 44-150 46Z';
    const paume = 'M-94-30C-66-44-36-48-8-42C8-40 16-26 14-8L12 30C10 48-4 54-22 52C-48 50-68 38-92 34Z';
    const index = 'M-18-42C4-46 22-43 38-38C54-40 78-34 96-30C110-27 112-11 98-8C80-6 56-10 38-12C22-10 4-12-18-12Z';
    const plie = (y, h, x) => `M-22 ${y}C0 ${y - 3} ${x - 8} ${y - 2} ${x} ${y + 6}C${x + 9} ${y + 14} ${x + 2} ${y + h + 3} ${x - 14} ${y + h}C${x - 26} ${y + h + 2} -6 ${y + h} -22 ${y + h}Z`;
    const doigts = [[34, 20, 12], [13, 23, 28], [-11, 25, 40]];
    const pouce = 'M-72-26C-58-50-34-62-8-62C8-66 30-62 36-52C40-42 26-40 14-44C0-46-14-42-28-32C-40-24-54-18-66-18Z';
    const tout = [bras, paume, pouce, index, ...doigts.map((d) => plie(...d))];
    let s = tout.map((d) => L(d, ENCRE, 6)).join('') + F(bras, P) + F(pouce, P) + L('M-46-36Q-20-52 12-52', C2, 4, 'opacity=".5"') + F('M16-60C24-62 33-58 34-52C33-48 24-48 18-51C14-55 13-58 16-60Z', '#f1c3b2', `stroke="${O}" stroke-width="1.6"`);
    for (const d of doigts) s += F(plie(...d), P) + L(`M-18 ${d[0] + d[1] - 1}Q${d[2] / 2} ${d[0] + d[1] + 2} ${d[2] - 14} ${d[0] + d[1] - 1}`, O, 2.4) + L(`M-10 ${d[0] + 7}Q8 ${d[0] + 4} ${d[2] - 10} ${d[0] + 9}`, C2, 4.5, 'opacity=".55"') + L(`M${d[2] - 11} ${d[0] + 4}q7 ${d[1] / 2 - 3} 0 ${d[1] - 8}`, O, 1.5, 'opacity=".6"');
    s += F(paume, P) + F(index, P) + L('M-16-12C4-11 22-10 38-12C56-10 80-6 97-9', O, 2.5) + L('M-6-36C12-38 24-36 38-32C54-33 74-29 90-25', C2, 5, 'opacity=".65"')
      + L('M36-36q6 10 1 22M42-35q4 9 0 19M72-31q4 9 0 20', O, 1.5, 'opacity=".65"') + F('M83-29C92-29 103-25 103-19C102-15 92-16 84-19C80-23 80-27 83-29Z', '#f4cabb', `stroke="${O}" stroke-width="1.6"`) + L('M86-26q7-1 12 3', '#fff', 2, 'opacity=".8"')
      /* les tendons et les jointures du dos de la main */
      + L('M-76-16Q-48-24-16-28M-76-2Q-48-2-10-2M-74 12Q-50 18-14 22', C2, 3.5, 'opacity=".4"') + L('M-12-36q10 8 4 20M-6-8q9 8 3 19M-8 16q8 8 1 17', O, 2, 'opacity=".55"') + L('M-86 28C-66 38-44 48-20 48', O, 6, 'opacity=".3"');
    /* la manche : poignet de chemise, veste */
    s += F('M-96-34C-88-36-80-34-76-31Q-66 2-74 38C-80 40-90 42-98 42Z', '#f4f1ff', K) + C(-85, 24, 4, U('laiton'), `stroke="${ENCRE}" stroke-width="1.5"`) + F('M-160-46C-134-44-112-40-92-38Q-80 2-92 44C-114 48-136 54-160 54Z', U('veste'), K) + L('M-150-22Q-126-16-102-20M-148 28Q-124 22-104 26', '#8fa4ff', 2.5, 'opacity=".45"');
    return s;
  };
  const pupitre = () => E(200, 678, 178, 12, '#05061a', 'opacity=".55"')
    + R(54, 652, 292, 30, U('acier'), `rx="7" ${K}`) + L('M62 658H338', '#fff', 3, 'opacity=".6"')
    + F('M88 556H312L322 654H78Z', U('acier'), K) + brosse(96, 566, 208, 80) + F('M284 558h28l10 94h-30z', '#05061a', 'opacity=".25"')
    + ecran()
    /* le plan de travail en acier brossé, vu de trois quarts */
    + E(200, 590, 180, 16, '#05061a', 'opacity=".35"') + F('M44 448H356L390 552H10Z', U('plateau'), K) + brosse(52, 456, 296, 88) + L('M47 452H353', '#fff', 4, 'opacity=".75"') + F('M10 552H390V576Q390 584 382 584H18Q10 584 10 576Z', U('cote'), K) + L('M16 556H384', '#c9d2ff', 2.5, 'opacity=".8"')
    + [[56, 458], [344, 458], [28, 540], [372, 540]].map(([x, y]) => E(x, y, 5, 3, '#2a2e60')).join('')
    + E(112, 522, 88, 40, U('lv')) + E(288, 522, 88, 40, U('lr')) + bouton(112, 522, 'vert', coche(0, -27, 1.1)) + bouton(288, 522, 'rouge', croix(0, -27, 1.05))
    /* la clé de sécurité dans son barillet, l'anneau et le jeton */
    + R(160, 592, 80, 54, U('cote'), `rx="10" ${K}`) + C(200, 616, 19, U('laiton'), K) + C(200, 616, 11, '#3a2a10') + R(195, 606, 10, 24, U('laiton'), `rx="3" ${K}`) + C(200, 644, 12, 'none', `stroke="${ENCRE}" stroke-width="8"`) + C(200, 644, 12, 'none', 'stroke="#ffe9a6" stroke-width="3.5"') + G(210, 650, R(-8, 0, 19, 27, U('rouge'), `rx="6" ${K}`) + C(1, 7, 3, '#fff'), 1, -24) + C(228, 603, 3.5, '#52e39a')
    + E(146, 496, 30, 10, '#05061a', 'opacity=".25"')
    + `<g mask="url(#hi-fondu)"><g transform="translate(222 372) rotate(150) scale(1.06)">${main()}</g></g>`;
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
    /* À gauche : la barrière retient l'action irréversible, la caisse attend sur le tapis. */
    const tapis = R(14, 652, 372, 34, U('cote'), `rx="17" ${K}`) + fois(9, (i) => C(34 + i * 41.5, 669, 10, U('acier'), K) + C(34 + i * 41.5, 669, 3, '#12132e')) + L('M26 653H374', '#a8b1ee', 3);
    const cote = E(200, 450, 190, 230, U('lr')) + tapis + G(2, 232, barriere(392), .66) + caisse(292, 652, 0, 1.08);
    return ciel(DEFS() + CSS + salle)
      + sol(solide) + gauche(K_('g', cote)) + droite(K_('d', E(200, 420, 190, 280, U('lb')) + pupitre()))
      + haut(E(195, 150, 190, 145, U('lb')) + G(111, 8, pupitre(), .42) + G(-4, 88, barriere(), .3) + caisse(340, 282, 0, .8));
  }

  DECORS['hitl'] = { ...DECORS['hitl'], art, fond: 'linear-gradient(#0b0f2e,#1c255a 44%,#3d3a78 74%,#15132f)' };
})();
