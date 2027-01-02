/* Workflow, agent ou Skill : le quai de métro, la nuit. La rame sort du tunnel ; au mur, le grand plan de lignes et son aiguillage (tout droit ou en boucle) ; sur le banc, la mallette Skill. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('pa-cadre', ['#ffe4a8', '#c48a3a', '#6a4418'], 1, 1)}${lg('pa-email', ['#fbf6e8', '#e6ddc8'])}${lg('pa-caisse', ['#f0705a', '#b83440', '#621a32'])}${lg('pa-flanc', ['#4a1428', '#8a2838'], 1, 0)}${lg('pa-vitre', ['#0c1c2c', '#1e4050', '#d8a458'])}${lg('pa-cuir', ['#c8743c', '#8a421e', '#4e2010'])}${lg('pa-acier', ['#eef2f4', '#8a98a8', '#3a4458'])}${lg('pa-bois', ['#c08450', '#7a4626', '#44240f'])}${lg('pa-pierre', ['#8a9a9e', '#4c5c66', '#2a3640'])}${lg('pa-brique', ['#cfe0da', '#7f9a9a', '#3e5660'])}</defs>`;
  const E = 'stroke="#10121c" stroke-width="3" stroke-linejoin="round"';
  const fin = 'stroke="#10121c" stroke-width="2.5" stroke-linejoin="round"';
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#03070c" opacity=".55"/>`;
  const AQ = '#14958c', RO = '#d8466e';
  /* Le grand plan encadré : une voie entre, l'aiguillage l'envoie tout droit jusqu'au terminus (workflow) ou dans la boucle (agent). */
  function plan() {
    const voie = (d, c) => L(d, '#10121c', 17) + L(d, c, 12) + L(d, '#fff', 2.5, 'opacity=".45"');
    const gare = (x, y, c, r = 11) => rond(x, y, r, '#fff', `stroke="${c}" stroke-width="5"`);
    const fleche = (x, y, a) => G(x, y, F('M-9-10L10 0-9 10Z', '#fff', fin), 1, a);
    return R(22, 178, 358, 322, '#02060a', 'rx="14" opacity=".45"') + R(14, 168, 364, 322, 'url(#pa-cadre)', `rx="12" ${E}`) + R(30, 184, 332, 290, 'url(#pa-email)', `rx="4" ${E}`) + L('M22 175H370', '#fff6d8', 2.5, 'opacity=".7"')
      + voie('M58 330H146', '#3a4a66')
      + voie('M146 330C190 330 184 244 232 244H330', AQ) + gare(232, 244, AQ) + gare(281, 244, AQ) + gare(330, 244, AQ, 14) + rond(330, 244, 5, AQ)
      + voie('M146 330C190 330 186 374 232 374C262 374 268 352 296 352C346 352 348 444 290 444H232C182 444 190 374 232 374', RO) + gare(340, 398, RO) + gare(262, 444, RO) + fleche(302, 353, 12) + fleche(205, 418, -108)
      + gare(58, 330, '#3a4a66', 14)
      /* L'aiguillage. */
      + rond(146, 330, 24, 'url(#pa-cadre)', E) + L('M134 330h10q8 0 12-10M144 330q8 0 12 10', '#2a1a08', 4.5)
      + T(262, 220, 'WORKFLOW', 23, '#0d5a56') + T(270, 408, 'AGENT', 23, '#9a2448')
      + F('M36 190h120L36 350Z', '#fff', 'opacity=".22"') + [[22, 176], [370, 176], [22, 482], [370, 482]].map(([x, y]) => rond(x, y, 3.5, '#4a2c0c')).join('');
  }
  /* Le banc du quai et la mallette Skill posée dessus. */
  function banc() {
    const skill = G(236, 574, L('M-34-44q0-32 34-32t34 32', '#10121c', 16) + L('M-34-44q0-32 34-32t34 32', 'url(#pa-cuir)', 10)
      + F('M-86-44l14-12h172L86-44Z', '#e59a5c', E) + F('M86-44l14-12V40L86 52Z', '#4e2010', E) + R(-86, -44, 172, 96, 'url(#pa-cuir)', `rx="9" ${E}`) + L('M-78-35H78M-78 43H78', '#f0bc84', 2, 'stroke-dasharray="7 6"')
      + R(-62, -44, 14, 96, '#4e2010') + R(48, -44, 14, 96, '#4e2010') + R(-63, -12, 16, 20, 'url(#pa-cadre)', fin) + R(47, -12, 16, 20, 'url(#pa-cadre)', fin) + R(-38, -18, 76, 38, 'url(#pa-cadre)', `rx="6" ${fin}`) + T(0, 10, 'SKILL', 23, '#2a1404'), 0.88);
    const pied = (x) => L(`M${x} 634q-4 30-20 52M${x} 634q4 30 20 52`, '#10121c', 15) + L(`M${x} 634q-4 30-20 52M${x} 634q4 30 20 52`, '#5a6a7c', 9);
    return ombre(202, 686, 184, 9) + pied(68) + pied(334)
      + F('M26 620l14-14h334l-12 14Z', '#d89a60', E) + R(26, 620, 336, 20, 'url(#pa-bois)', `rx="5" ${E}`) + F('M362 620l12-14v18l-12 16Z', '#44240f', E)
      + L('M50 611H360', '#7a4626', 2) + skill;
  }
  /* La bouche du tunnel et la rame qui arrive, phares allumés. */
  function rame() {
    /* Les claveaux de la voûte. */
    let arche = F('M10 690V280C10 160 96 78 202 78S392 160 392 280V690Z', 'url(#pa-brique)', E) + F('M48 690V288C48 184 116 118 202 118S356 184 356 288V690Z', '#04080e', E);
    for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12, c = Math.cos(a), s = Math.sin(a); arche += L(`M${(202 + 156 * c).toFixed(1)} ${(285 + 168 * s).toFixed(1)}L${(202 + 188 * c).toFixed(1)} ${(282 + 202 * s).toFixed(1)}`, '#1c2c36', 3.5); }
    for (let y = 340; y < 690; y += 58) arche += L(`M12 ${y}H47M357 ${y}H390`, '#1c2c36', 3.5);
    arche += F('M184 76h36l-6 46h-24Z', 'url(#pa-cadre)', E)
      + [[150, 134, 0.5], [118, 170, 0.34]].map(([r, y, o]) => L(`M${202 - r} 660V${y + r}A${r} ${r} 0 0 1 ${202 + r} ${y + r}V660`, '#3a5866', 3, `opacity="${o}"`)).join('')
      + rond(334, 250, 7, '#6affb0') + rond(334, 250, 18, '#6affb0', 'opacity=".18"');
    /* La rame, de trois quarts : le flanc fuit vers le fond, puis la face. */
    const flanc = F('M104 232L56 268V590L104 664Z', 'url(#pa-flanc)', E) + F('M96 274L66 294V420L96 428Z', 'url(#pa-vitre)', fin) + L('M80 284V424', '#10121c', 4) + L('M100 496L60 472', '#e8c070', 9);
    const face = F('M104 664V262Q106 204 172 196Q222 188 272 196Q340 204 342 262V664Q342 676 326 676H120Q104 676 104 664Z', 'url(#pa-caisse)', E)
      + L('M122 240Q132 210 178 207Q222 201 268 207Q314 210 324 240', '#ffc8b4', 4, 'opacity=".7"')
      + R(168, 214, 110, 32, '#0a0e18', `rx="7" ${fin}`) + fois(7, (i) => rond(184 + i * 13, 230, 3.8, '#ffc24a'))
      + R(120, 258, 206, 186, '#10121c', 'rx="26"') + R(128, 266, 91, 170, 'url(#pa-vitre)', 'rx="18"') + R(227, 266, 91, 170, 'url(#pa-vitre)', 'rx="18"')
      + F('M136 282l50-10-46 108Z', '#cfeaff', 'opacity=".16"') + F('M236 282l40-8-36 88Z', '#cfeaff', 'opacity=".16"') + L('M150 430l46-62M250 430l46-62', '#10121c', 4)
      + R(104, 462, 238, 20, 'url(#pa-acier)', fin) + R(104, 486, 238, 5, '#ffd98a', 'opacity=".7"')
      + [148, 298].map((x) => rond(x, 536, 30, 'url(#pa-acier)', E) + rond(x, 536, 20, '#fff6cc') + rond(x - 6, 530, 6, '#fff') + rond(x, 536, 46, '#ffe9a0', 'opacity=".22"')).join('')
      + fois(5, (i) => L(`M190 ${520 + i * 11}H256`, '#4a1020', 4.5)) + L('M106 590H340', '#4a1020', 3)
      + R(118, 612, 210, 44, '#1a1e2c', `rx="10" ${E}`) + R(198, 622, 50, 24, 'url(#pa-acier)', `rx="5" ${fin}`) + [142, 304].map((x) => rond(x, 634, 13, 'url(#pa-acier)', fin) + rond(x, 634, 5, '#10121c')).join('');
    /* La fosse : les traverses, les deux rails qui viennent du fond, le bogie dans l'ombre. */
    const voie = fois(3, (i) => R(104 - i * 12, 664 + i * 9, 208 + i * 24, 4, '#3a2c26', 'rx="2"')) + [[146, 130], [262, 278]].map(([x, z]) => L(`M${x} 656L${z} 690`, '#10121c', 9) + L(`M${x} 656L${z} 690`, 'url(#pa-acier)', 4)).join('')
      + [130, 260].map((x) => R(x, 652, 18, 30, '#222a36', `rx="7" ${fin}`) + L(`M${x + 4} 658v18`, '#8a98a8', 2.5)).join('');
    const faisceaux = F('M134 548L22 690H150L170 556Z', 'url(#pa-jet)') + F('M284 552L262 690H390L314 548Z', 'url(#pa-jet)');
    return `<defs>${lg('pa-jet', ['#fff0b8', '#fff0b8'])}</defs>` + lueur('pa-n', 204, 500, 184, 188, '#ffd98a', 0.16) + arche + voie + G(-4, -14, flanc + face)
      + `<g opacity=".2">${faisceaux}</g>` + lueur('pa-p1', 144, 522, 74, 66, '#fff2b8', 0.75) + lueur('pa-p2', 294, 522, 74, 66, '#fff2b8', 0.75);
  }
  function art() {
    /* Le carrelage blanc du métro, biseauté, éteint par la nuit, et son bandeau de faïence. */
    const carreaux = `<defs><pattern id="pa-carr" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 0h64v32H0zM32 32h64v32H32zM-32 32h64v32H-32z" fill="none" stroke="#06121a" stroke-width="3"/><path d="M4 5h56M36 37h24M0 37h28" stroke="#d8f4ec" stroke-width="2" opacity=".4"/></pattern>${lg('pa-nuit', ['#081420', '#081420'])}<linearGradient id="pa-fondu" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#0a1824" stop-opacity=".9"/><stop offset=".75" stop-color="#0a1824" stop-opacity="0"/></linearGradient></defs>`;
    const mur = R(0, 0, 1600, 640, '#5f8a88', 'opacity=".2"') + R(0, 0, 1600, 640, 'url(#pa-carr)', 'opacity=".75"') + R(0, 0, 1600, 640, 'url(#pa-fondu)')
      + R(0, 238, 1600, 16, '#14756e', 'opacity=".5"') + R(0, 238, 1600, 3, '#9ff0e0', 'opacity=".3"') + R(0, 258, 1600, 4, '#14756e', 'opacity=".5"');
    /* Le bord du quai : le nez de pierre, la bande podotactile, le sol. */
    let quai = R(0, 196, 1600, 16, '#03070c', 'opacity=".5"') + R(0, 212, 1600, 12, 'url(#pa-pierre)') + R(0, 212, 1600, 2.5, '#e4f4f0', 'opacity=".8"') + R(0, 224, 1600, 13, '#d8a42c');
    for (let x = 8; x < 1600; x += 18) quai += rond(x, 230.5, 3.6, '#ffe08a');
    quai += R(0, 237, 1600, 23, '#1c2a34');
    for (let x = 30; x < 1600; x += 120) quai += L(`M${x} 238l-14 22`, '#0a141c', 3);
    return ciel(defs + carreaux + mur + lueur('pa-c', 800, 520, 620, 280, '#ffd08a', 0.16))
      + sol(quai)
      + gauche(`<g class="pa-g">${lueur('pa-l', 206, 310, 176, 120, '#fff0c8', 0.22)}${G(44, 54, L('M160 160v10M232 160v10', '#c48a3a', 6) + R(126, 150, 140, 12, 'url(#pa-cadre)', `rx="6" ${E}`) + plan(), 0.9)}${banc()}</g>`)
      + droite(`<g class="pa-d">${rame()}</g>`)
      + haut(G(2, -40, plan() + banc(), 0.47) + G(200, -15, rame(), 0.45));
  }
  DECORS['patterns'] = { ...DECORS['patterns'], art, fond: 'linear-gradient(#0a1420,#122836 45%,#1a3a42 75%,#0a141c)' };
})();
