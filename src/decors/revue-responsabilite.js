(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('rv-inox', [[0, '#f4fbfa'], [0.3, '#a9c1c2'], [0.65, '#6d898d'], [1, '#3b5459']]) + deg('rv-cloche', [[0, '#43595e'], [0.28, '#f6fdfc'], [0.52, '#9cb6b8'], [1, '#33484d']], 1, 0) + deg('rv-cuivre', [[0, '#7a3a1c'], [0.3, '#ffc493'], [0.6, '#c9733f'], [1, '#6c2f14']], 1, 0) + deg('rv-papier', [[0, '#fffaec'], [1, '#e6d3ac']]) + deg('rv-bois', [[0, '#5a2a14'], [0.35, '#c87a42'], [1, '#4e220e']], 1, 0) + deg('rv-chaud', [[0, '#ffbb6a', 0.34], [1, '#ffbb6a', 0]]) + '</defs>';
  const bord = (w = 3.5) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* La suspension chauffante du passe. */
  const lampe = (x, y, fil, k = 1) => F(`M${x - 44 * k} ${y}L${x - 125 * k} ${y + 260 * k}H${x + 125 * k}L${x + 44 * k} ${y}Z`, 'url(#rv-chaud)') + L(`M${x} ${fil}V${y - 50 * k}`, '#0b1a1c', 5) + G(x, y, F('M-52 0C-50-34-28-44 0-44S50-34 52 0Z', 'url(#rv-cuivre)', bord()) + R(-12, -56, 24, 16, 'url(#rv-cuivre)', `rx="4" ${bord(3)}`) + R(-55, -4, 110, 9, 'url(#rv-cuivre)', `rx="4" ${bord(3)}`) + '<ellipse cy="8" rx="40" ry="7" fill="#ffe9c0"/>' + lueur(`rv-a${x}${y}`, 0, 12, 90, 55, '#ffc37a', 0.6), k);
  /* Le bon de commande : la pull request, ses trois contrôles empilés, la signature d'un responsable nommé. */
  function bon() {
    let s = F('M12 12H262V436l-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-12 12Z', '#02090a', 'opacity=".45" transform="translate(8 8)"');
    s += F('M0 0H250V424l-14-12-14 12-14-12-14 12-14-12-14 12-14-12-13 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-13 12Z', 'url(#rv-papier)', bord(3));
    s += T(125, 50, 'PR #42', 34, '#3a2010', 'font-family="monospace"') + L('M22 68H228', '#8a7050', 2.5, 'stroke-dasharray="7 7"');
    ['lint', 'tests', 'revue IA'].forEach((t, i) => { const y = 82 + i * 52; s += R(18, y, 214, 42, '#e3f0da', 'rx="7"') + rond(42, y + 21, 14, '#1e8f5c', bord(2.5)) + L(`M35 ${y + 21}l5 6 10-12`, '#fff', 4) + T(134, y + 29, t, 23, '#1d4a34', 'font-family="monospace"'); });
    s += L('M22 248H228', '#8a7050', 2.5, 'stroke-dasharray="7 7"') + T(77, 278, 'owner :', 19, '#6a4a2a', 'font-family="monospace"');
    s += L('M30 352C48 296 66 296 58 336C52 368 84 298 96 312S90 352 108 340S128 312 134 332S156 344 168 324S178 318 190 332M40 364C90 352 160 354 216 344', '#1b3a8c', 5) + L('M24 380H226', '#5a4028', 2.5);
    s += G(174, 296, rond(0, 0, 52, 'none', 'stroke="#c22f48" stroke-width="6"') + rond(0, 0, 42, 'none', 'stroke="#c22f48" stroke-width="2.5"') + R(-58, -15, 116, 30, '#fdf4df', 'stroke="#c22f48" stroke-width="3.5"') + T(0, 8, 'validé', 24, '#c22f48', 'font-family="monospace"'), 0.9, -14, 'opacity=".93"');
    return s;
  }
  /* Le tampon : poignée de bois tourné, virole de cuivre, semelle. */
  const tampon = () => '<ellipse cx="4" cy="4" rx="66" ry="11" fill="#02090a" opacity=".5"/>' + R(-48, -14, 96, 16, '#a3243a', `rx="5" ${bord()}`) + F('M-52 -14V-34Q-52-42-40-42H40Q52-42 52-34V-14Z', 'url(#rv-bois)', bord()) + R(-22, -54, 44, 14, 'url(#rv-cuivre)', `rx="4" ${bord(3)}`) + F('M-14 -54C-10-76-34-82-34-106a34 30 0 0 1 68 0C34-82 10-76 14-54Z', 'url(#rv-bois)', bord()) + L('M-20-112q4-16 18-18', '#ffd7b0', 5, 'opacity=".6"');
  /* Le signe du bâtiment : le chef (toque à trois bouffées, grande moustache jaune) qui goûte à la cuillère avant de laisser sortir le plat. */
  function chef() {
    const bd = `stroke="${ENCRE}" stroke-width="8" stroke-linejoin="round"`;
    const neon = (d, f) => F(d, f, bd) + L(d, '#fff6c8', 5);
    const disque = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
    let s = lueur('rv-lc', 405, 430, 320, 360, '#ffd9a0', 0.3);
    s += neon('M232 735C250 640 320 598 405 598S560 640 576 735Z', '#fff3c8');
    s += neon(disque(402, 490, 142), '#ff9c80');
    s += neon(disque(300, 260, 66), '#fff6cc') + neon(disque(504, 260, 66), '#fff6cc') + neon(disque(402, 228, 85), '#fff9d8') + neon('M282 270H522V386H282Z', '#fff6cc') + L('M292 340H512', '#e0b878', 7);
    s += [352, 456].map((x) => rond(x, 462, 27, '#fff3b8', bd) + rond(x + 3, 465, 12, '#2a1020') + rond(x - 1, 461, 4, '#fff')).join('') + L('M324 424q28-16 54-2M430 422q28-14 54 2', ENCRE, 9);
    s += F('M292 540Q308 498 402 524Q496 498 512 532Q476 572 402 538Q348 574 292 540Z', '#ffe04a', bd);
    s += L('M536 576L664 712', ENCRE, 30) + L('M536 576L664 712', '#fff0b0', 17) + `<ellipse cx="518" cy="555" rx="37" ry="28" fill="#fff65a" ${bd}/>`;
    return s;
  }
  const embleme = (x, y, k) => G(x - 420 * k, y - 140 * k, chef(), k);
  /* Le passe sous le chef : le plat prêt, sa cloche levée, le tampon du responsable. */
  function passe() {
    const plateau = (y) => R(8, y, 384, 20, 'url(#rv-inox)', `rx="9" ${bord()}`);
    let s = plateau(524) + R(30, 544, 14, 140, 'url(#rv-inox)', bord(3)) + R(356, 544, 14, 140, 'url(#rv-inox)', bord(3)) + plateau(668);
    s += `<ellipse cx="130" cy="658" rx="84" ry="13" fill="url(#rv-inox)" ${bord()}/>` + F('M88 654q4-28 32-30q14-20 40-8q28 2 28 38q-46 14-100 0z', '#c9803c', bord(3)) + F('M98 646q20-22 44-14q22-6 34 12q-40 12-78 2z', '#e9b264') + [[108, 640], [160, 642], [134, 618]].map(([x, y]) => F(`M${x} ${y}q10-14 22-4q-10 12-22 4z`, '#3f9a58', bord(2))).join('');
    return s + G(300, 666, tampon(), 0.95);
  }
  function mur() {
    let s = fois(21, (j) => L(`M0 ${j * 44 + 12}H1600`, '#8fc4bd', 2, 'opacity=".11"') + fois(19, (i) => L(`M${i * 90 + (j % 2) * 45} ${j * 44 + 12}v44`, '#8fc4bd', 2, 'opacity=".11"')));
    return s;
  }
  const k = '<style></style>';
  function art() {
    return ciel(DEFS + mur())
      + sol(DEFS + L('M0 150H1600', '#3f5a60', 4) + L('M0 220H1600', '#3f5a60', 4))
      + gauche(k + DEFS + `<g class="k">${R(8, 294, 300, 18, 'url(#rv-inox)', `rx="8" ${bord()}`) + G(44, 312, bon(), 0.88) + R(128, 288, 56, 44, 'url(#rv-cuivre)', `rx="9" ${bord()}`)}</g>`)
      + droite(DEFS + lueur('rv-lb', 200, 350, 220, 300, '#ffc37a', 0.28) + `<g class="k">${embleme(192, 152, 0.63) + passe()}</g>`)
      + haut(DEFS + lueur('rv-lt', 195, 150, 190, 150, '#ffc37a', 0.25) + embleme(138, 18, 0.43) + R(20, 276, 350, 9, 'url(#rv-inox)', 'rx="3"') + G(254, 54, bon(), 0.5));
  }
  DECORS['revue-responsabilite'] = { ...DECORS['revue-responsabilite'], art, fond: 'linear-gradient(transparent calc(100% - 168px),#d5e8e6 0 calc(100% - 165px),#7e9b9e 0,#a9c3c4 calc(100% - 137px),#f2fbfa 0 calc(100% - 132px),#3f5a60 0,#14252a),radial-gradient(ellipse 60% 30% at 50% 78%,#6b4a30 0,transparent 100%),linear-gradient(#07181c,#0f2e32 45%,#1d4446 calc(100% - 300px))' };
})();
