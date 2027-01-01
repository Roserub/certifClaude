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
  /* Le bon tenu sur sa pince, au-dessus du comptoir, le tampon posé devant. */
  const scene = () => L('M195 -40V34', '#0b1a1c', 6) + R(40, 66, 310, 22, 'url(#rv-inox)', `rx="10" ${bord()}`) + L('M62 66L195 20L328 66', '#0b1a1c', 5) + G(70, 96, bon()) + R(164, 50, 62, 62, 'url(#rv-cuivre)', `rx="10" ${bord()}`) + rond(195, 81, 9, '#5a2a12') + G(322, 552, tampon(), 1);
  /* Le passe : la cloche qu'on lève, l'assiette, la sonnette. */
  function passe() {
    let s = '<ellipse cx="160" cy="640" rx="160" ry="14" fill="#02090a" opacity=".5"/>';
    s += `<ellipse cx="160" cy="614" rx="150" ry="28" fill="url(#rv-inox)" ${bord()}/><ellipse cx="160" cy="608" rx="118" ry="19" fill="#f3f7f4" ${bord(2.5)}/>`;
    s += F('M96 610q4-34 40-36q18-26 52-10q36 2 36 40q-60 18-128 6z', '#c9803c', bord(3)) + F('M110 600q26-26 58-18q28-8 44 16q-52 14-102 2z', '#e9b264') + L('M140 590l14 8M172 580l16 10', '#8a4a1c', 5) + [[118, 596], [196, 602], [160, 570]].map(([x, y]) => F(`M${x} ${y}q12-18 26-4q-12 14-26 4z`, '#3f9a58', bord(2))).join('');
    /* la cloche, levée sur sa chaîne : l'humain regarde avant de servir */
    s += L('M160 136V292', '#0b1a1c', 8) + L('M160 136V292', '#a9c1c2', 3, 'stroke-dasharray="8 8"');
    s += F('M26 460C30 370 88 322 160 322S290 370 294 460Z', 'url(#rv-cloche)', bord(4)) + '<ellipse cx="160" cy="460" rx="136" ry="17" fill="#223539" stroke="#1a0b2e" stroke-width="4"/>' + R(22, 450, 276, 11, 'url(#rv-cloche)', `rx="5" ${bord(3)}`) + L('M62 430C70 386 100 356 134 346', '#fff', 9, 'opacity=".65"') + R(144, 296, 32, 30, 'url(#rv-cuivre)', `rx="8" ${bord()}`) + rond(160, 294, 15, 'url(#rv-cuivre)', bord());
    return s;
  }
  function mur() {
    let s = fois(21, (j) => L(`M0 ${j * 44 + 12}H1600`, '#8fc4bd', 2, 'opacity=".11"') + fois(19, (i) => L(`M${i * 90 + (j % 2) * 45} ${j * 44 + 12}v44`, '#8fc4bd', 2, 'opacity=".11"')));
    return s;
  }
  /* La façade du comptoir (son plateau est peint dans le fond, à hauteur fixe). */
  const comptoir = () => fois(9, (i) => R(22 + i * 178, 170, 160, 80, 'none', 'rx="6" stroke="#8fb0b4" stroke-width="2" opacity=".35"') + R(72 + i * 178, 182, 60, 8, 'url(#rv-inox)', 'rx="4" opacity=".8"'));
  const k = '<style>@media (min-width:701px) and (max-width:1640px){.d-revue-responsabilite .d-g .k{transform:scale(.58);transform-origin:0 550px}.d-revue-responsabilite .d-d .k{transform:scale(.56);transform-origin:400px 550px}}</style>';
  function art() {
    return ciel(DEFS + mur() + lampe(1400, 250, 0, 1))
      + sol(DEFS + comptoir())
      + gauche(k + DEFS + `<g class="k">${L('M0 66H160', '#0b1a1c', 10) + L('M160 70V96', '#0b1a1c', 8) + rond(160, 72, 15, 'url(#rv-cuivre)', bord(3)) + G(0, -64, passe())}</g>`)
      + droite(DEFS + lueur('rv-lb', 200, 350, 220, 300, '#ffc37a', 0.28) + `<g class="k">${scene()}</g>`)
      + haut(DEFS + lueur('rv-lt', 195, 150, 190, 150, '#ffc37a', 0.25) + R(20, 276, 350, 9, 'url(#rv-inox)', 'rx="3"') + G(106, 24, R(0, 0, 0, 0, 'none') + G(0, 0, bon(), 0.57)) + G(300, 277, tampon(), 0.85));
  }
  DECORS['revue-responsabilite'] = { ...DECORS['revue-responsabilite'], art, fond: 'linear-gradient(transparent calc(100% - 168px),#d5e8e6 0 calc(100% - 165px),#7e9b9e 0,#a9c3c4 calc(100% - 137px),#f2fbfa 0 calc(100% - 132px),#3f5a60 0,#14252a),radial-gradient(ellipse 60% 30% at 50% 78%,#6b4a30 0,transparent 100%),linear-gradient(#07181c,#0f2e32 45%,#1d4446 calc(100% - 300px))' };
})();
