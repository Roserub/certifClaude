/* Workflow, agent ou Skill : le poste d'aiguillage au crépuscule. Le plan de lignes du bâtiment, le panneau à voie tracée d'avance, le panneau où l'on choisit à chaque arrêt, la mallette Skill. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('pa-email', ['#1d4a54', '#0b1f2c'])}${lg('pa-cadre', ['#ffe4a8', '#c48a3a', '#6a4418'], 1, 1)}${lg('pa-mat', ['#2a1830', '#9a6a72', '#2a1830'], 1, 0)}${lg('pa-loco', ['#e8644c', '#a8303c', '#5c1830'])}${lg('pa-vitre', ['#fff4c0', '#eaa040'])}${lg('pa-cuir', ['#c8743c', '#8a421e', '#4e2010'])}${lg('pa-acier', ['#e9dcd6', '#7a6a80', '#3a2c48'])}${lg('pa-boitier', ['#8a5cb4', '#9a74e0', '#c292ff'])}</defs>`;
  const E = 'stroke="#140a1c" stroke-width="3" stroke-linejoin="round"';
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#08030c" opacity=".55"/>`;
  const AQ = '#5fe0d2', RO = '#ff7fae', JA = '#ffd166';
  const voie = (d, c, e = 12) => L(d, '#140a1c', e + 7) + L(d, c, e) + L(d, '#fff', e / 5, 'opacity=".45"');
  const gare = (x, y, n, r = 24) => rond(x, y, r, '#fff3dc', E) + T(x, y + r * 0.36, n, r, '#1a1030');
  const tete = (x, y, a, c) => G(x, y, F('M-8-10L11 0-8 10Z', c, E), 1, a);
  /* Un grand panneau émaillé sur son mât : 260 x 470, posé à (x,y). */
  const panneau = (titre, c, corps) => ombre(206, 662, 120) + R(188, 500, 24, 158, 'url(#pa-mat)', E) + R(150, 644, 100, 20, 'url(#pa-cadre)', `rx="4" ${E}`)
    + R(54, 124, 308, 440, '#0a0410', 'rx="26" opacity=".35"') + R(46, 112, 308, 440, 'url(#pa-cadre)', `rx="26" ${E}`) + R(58, 124, 284, 416, 'url(#pa-email)', `rx="16" ${E}`)
    + R(74, 140, 252, 58, c, `rx="12" ${E}`) + T(200, 180, titre, 33, '#140a1c') + corps
    + [[70, 133], [330, 133], [70, 531], [330, 531]].map(([x, y]) => rond(x, y, 4.5, '#4a2c0c')).join('') + F('M66 132h90L70 360Z', '#fff', 'opacity=".05"');
  /* Workflow : la suite est écrite dans le code. */
  const workflow = panneau('WORKFLOW', AQ, voie('M200 246V492', AQ, 16) + [0, 1, 2].map((i) => tete(200, 288 + i * 82, 90, '#fff3dc')).join('') + [1, 2, 3, 4].map((n) => gare(200, 246 + (n - 1) * 82, n, 25)).join('')
    + T(112, 262, '{ }', 40, AQ) + T(290, 502, '✓', 40, AQ));
  /* Agent : à chaque tour, Claude choisit la suite. */
  const agent = panneau('AGENT', RO, voie('M200 364C200 270 110 220 90 262S130 356 200 364', RO) + voie('M200 364C296 360 344 280 308 252S214 280 200 364', JA) + voie('M200 364C296 378 340 470 298 494S204 450 200 364', AQ) + voie('M200 364C190 460 120 520 90 486S110 380 200 364', '#b79bff')
    + tete(113, 235, -40, RO) + tete(318, 266, 128, JA) + tete(277, 500, 172, AQ) + tete(91, 473, -82, '#b79bff')
    + rond(200, 364, 50, '#fff3dc', E) + fois(8, (i) => L('M200 344V322', '#e8643a', 10, `transform="rotate(${i * 45 + 10} 200 364)"`)) + rond(200, 364, 11, '#e8643a') + rond(272, 398, 17, '#fff3dc', E) + T(272, 406, '?', 26, '#1a1030'));
  /* La mallette Skill : un savoir-faire rangé, que chaque patron peut prendre. */
  const skill = (x, y, s = 1) => G(x, y, ombre(8, 78, 110) + L('M-38-54q0-34 38-34t38 34', '#140a1c', 18) + L('M-38-54q0-34 38-34t38 34', 'url(#pa-cuir)', 11)
    + F('M-100-52l16-14h200L100-52Z', '#e59a5c', E) + F('M100-52l16-14V58L100 72Z', '#4e2010', E) + R(-100, -52, 200, 124, 'url(#pa-cuir)', `rx="10" ${E}`) + L('M-92-42H92M-92 62H92', '#f0bc84', 2, 'stroke-dasharray="7 6"')
    + R(-70, -52, 16, 124, '#4e2010') + R(54, -52, 16, 124, '#4e2010') + R(-71, -8, 18, 22, 'url(#pa-cadre)', E) + R(53, -8, 18, 22, 'url(#pa-cadre)', E) + R(-43, -14, 86, 42, 'url(#pa-cadre)', `rx="7" ${E}`) + T(0, 17, 'SKILL', 25, '#2a1404'), s);
  /* L'autorail, entier, sur sa voie. */
  function loco() {
    const bogie = (x) => R(x - 46, 184, 92, 16, '#241428', `rx="6" ${E}`) + [x - 26, x + 26].map((c) => rond(c, 200, 15, '#140a1c') + rond(c, 200, 10, 'url(#pa-acier)') + rond(c, 200, 3.5, '#140a1c')).join('');
    return ombre(800, 217, 250, 8) + bogie(660) + bogie(930)
      + F('M572 180V104q0-34 40-36H940q66 2 96 62l14 34q6 22-18 24H590q-18 0-18-8Z', 'url(#pa-loco)', E) + F('M590 68q14-16 40-16H920q30 0 46 20Z', 'url(#pa-acier)', E) + R(660, 40, 90, 14, '#3a2c48', `rx="5" ${E}`) + R(800, 40, 90, 14, '#3a2c48', `rx="5" ${E}`)
      + fois(5, (i) => R(596 + i * 66, 88, 52, 42, 'url(#pa-vitre)', `rx="8" ${E}`) + L(`M${604 + i * 66} 124l20-28`, '#fff', 4, 'opacity=".55"')) + F('M934 88h20q36 6 52 42h-72Z', 'url(#pa-vitre)', E)
      + R(572, 142, 466, 10, 'url(#pa-cadre)') + R(574, 158, 470, 4, '#ffe4a8', 'opacity=".7"') + L('M590 78H940', '#ffd0bc', 4, 'opacity=".6"') + rond(1030, 166, 9, '#fff2b8', E);
  }
  /* Le signe du bâtiment : le plan de lignes lumineux. */
  function plan() {
    const ligne = (d, c) => L(d, '#2a1418', 34) + L(d, c, 21) + L(d, '#fff', 5, 'opacity=".4"');
    return F('M590 138l68 38q14 8 14 26V850l-56 30-26-2Z', '#8a3462', E) + R(119, 133, 497, 747, 'url(#pa-boitier)', `rx="30" ${E}`)
      + R(141, 158, 453, 664, '#08040e', 'rx="20" stroke="#5a2c70" stroke-width="10"') + R(150, 167, 435, 646, 'none', 'rx="13" stroke="#f4d8ff" stroke-width="8"')
      + ligne('M245 231V770', '#8ffcff') + ligne('M364 231V532L245 644', '#ff9ef8') + ligne('M364 532L490 651V763', '#fff6cf') + ligne('M483 231V343L364 461', '#fff35c')
      + [[245, 231], [364, 231], [483, 231], [245, 427], [364, 350], [483, 343], [364, 532], [245, 644], [490, 651], [245, 770], [490, 763]].map(([x, y]) => rond(x, y, 30, '#ffe9a0', 'opacity=".28"') + rond(x, y, 20, '#fff8d0', 'stroke="#2a1418" stroke-width="7"')).join('')
      + F('M284 836H450L478 880H256Z', '#6a2c7a', E) + fois(7, (i) => rond(269 + i * 32.7, 884, 9, '#ffeeb0', 'stroke="#3a1840" stroke-width="5"'));
  }
  function art() {
    const h = des(4);
    let loin = '';
    for (let x = 0; x < 1600; x += 60) { const t = 30 + h() * 70; loin += R(x, 620 - t, 52, t + 20, '#3a1e46', 'opacity=".55" rx="3"'); }
    /* Les portiques et leurs signaux, au loin. */
    [330, 1180].forEach((x) => { loin += L(`M${x} 640V330M${x + 90} 640V330M${x - 30} 336H${x + 120}M${x} 336l90 56M${x + 90} 336l-90 56`, '#2c1638', 7, 'opacity=".6"') + rond(x + 20, 352, 7, '#ff6a6a', 'opacity=".8"') + rond(x + 70, 352, 7, '#6affb0', 'opacity=".8"'); });
    const fils = fois(4, (i) => L(`M0 ${70 + i * 44}Q800 ${120 + i * 44} 1600 ${60 + i * 44}`, '#d8a0b8', 1.5, 'opacity=".16"'));
    const console_ = R(70, 312, 260, 16, 'url(#pa-acier)', `rx="4" ${E}`) + F('M98 328v26l26-26ZM302 328v26l-26-26Z', '#3a2c48');
    let voies = R(0, 196, 1600, 64, '#1c0f24');
    for (let x = 6; x < 1600; x += 44) voies += F(`M${x} 210h22l-8 44h-22Z`, '#6a4050');
    voies += L('M0 214H1600', '#140a1c', 10) + L('M0 212H1600', 'url(#pa-acier)', 6) + R(0, 212, 1600, 3, '#f0d8d0', 'opacity=".7"') + L('M0 244H1600', '#8a7090', 7);
    const mat = R(110, 520, 22, 130, 'url(#pa-mat)', E) + R(268, 520, 22, 130, 'url(#pa-mat)', E);
    const rail = R(20, 686, 362, 10, 'url(#pa-cadre)', 'rx="4"');
    return ciel(defs + lueur('pa-soleil', 800, 600, 760, 320, '#ff9a5a', 0.6) + `<g opacity=".28">${loin}</g>` + fils)
      + sol(voies)
      + gauche(`<g class="pa-g">${lueur('pa-l', 200, 290, 190, 100, '#ffd08a', 0.35)}${console_}${skill(200, 252, 0.8)}${G(-28, 278, workflow, 0.62)}${G(176, 278, agent, 0.62)}</g>`)
      + droite(`<g class="pa-d">${lueur('pa-n', 200, 310, 200, 280, '#d9a0ff', 0.28)}${mat}${G(-38, -2, plan(), 0.62)}${rail}${G(-283, 560, loco(), 0.6)}</g>`)
      + haut(G(-13, 86, workflow, 0.3) + G(280, 86, agent, 0.3) + G(63, -36, plan(), 0.36));
  }
  DECORS['patterns'] = { ...DECORS['patterns'], art, fond: 'linear-gradient(#150f2e,#3a1c48 40%,#7a3450 68%,#b85a48 80%,#1c0f24)' };
})();
