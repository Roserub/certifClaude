(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('ho-or', [[0, '#fff6c4'], [0.3, '#ffcb45'], [0.72, '#c07f17'], [1, '#7a4a0c']]) + deg('ho-bl', [[0, '#5f92f0'], [1, '#1c2c74']]) + deg('ho-rg', [[0, '#f0657a'], [1, '#761636']]) + deg('ho-p1', [[0, '#e9b08a'], [1, '#a0603f']]) + deg('ho-p2', [[0, '#b57c5c'], [1, '#6a3c28']]) + deg('ho-bois', [[0, '#c98b52'], [1, '#6d3c20']]) + deg('ho-pg', [[0, '#fffaf0'], [1, '#d6c3bd']]) + deg('ho-cuir', [[0, '#35b3a2'], [1, '#0f4a48']], 1, 1) + deg('ho-cone', [[0, '#fff0cc', 0.22], [1, '#fff0cc', 0]]) + deg('ho-metal', [[0, '#d9d6f2'], [1, '#55508c']], 1, 0) + '</defs>';
  /* Le signe du bâtiment : la poignée de main entre une manchette crème et une manchette cyan, sous trois étoiles. */
  const etoile = (x, y, r) => F('M' + fois(10, (i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.44 : r; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)} `; }) + 'Z', '#ffef5a', `stroke="${ENCRE}" stroke-width="3"`);
  const panneau = (x, f, t) => R(x, 305, 170, 148, f, `rx="8" stroke="${ENCRE}" stroke-width="8"`) + R(x + 14, 319, 142, 120, 'none', `stroke="${t}" stroke-width="9"`);
  function poignee() {
    const oct = 'M272 322L360 298L448 286L555 322V428L498 462L366 485L272 428Z';
    return lueur('ho-le', 413, 375, 320, 190, '#ffc98a', 0.4) + panneau(108, '#fff0b8', '#c98a3a') + panneau(548, '#7ef2f6', '#1c7f99')
      + F(oct, '#7a3a58', 'transform="translate(32 20)"') + F(oct, '#f7b08a', `stroke="${ENCRE}" stroke-width="22" stroke-linejoin="round"`) + L(oct, '#fff4c8', 11)
      + L('M357 306L412 372L470 350', ENCRE, 13) + L('M434 406L400 468M472 406L438 468M510 406L476 468', ENCRE, 13)
      + etoile(315, 232, 30) + etoile(413, 190, 31) + etoile(511, 232, 30);
  }
  const embleme = (x, y, k) => G(x - 413 * k, y - 375 * k, poignee(), k);
  /* Le relais : le coureur crème donne, le coureur cyan reçoit ; les deux tiennent le témoin ; on court vers la droite. */
  const membre = (d, c, w) => L(d, ENCRE, w + 8) + L(d, c, w);
  function coureurs() {
    const peau1 = '#e9ac84', peau2 = '#9a6244';
    const tete = (x, y, p, cheveux, bandeau) => rond(x, y, 31, p, `stroke="${ENCRE}" stroke-width="4"`) + F(`M${x - 31} ${y - 2}Q${x - 34} ${y - 40} ${x + 4} ${y - 34}Q${x + 30} ${y - 30} ${x + 29} ${y - 10}Q${x} ${y - 22} ${x - 18} ${y - 8}L${x - 22} ${y + 12}Z`, cheveux, `stroke="${ENCRE}" stroke-width="3"`) + L(`M${x - 27} ${y - 15}Q${x} ${y - 28} ${x + 28} ${y - 13}`, bandeau, 7) + rond(x + 15, y - 2, 4, ENCRE) + L(`M${x + 11} ${y + 14}q8 5 15-1`, ENCRE, 3);
    const chaussure = (x, y, a, c) => G(x, y, F('M-14-12H8Q30-8 32 8H-14Z', c, `stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"`) + L('M-12 9H30', '#fff', 4), 1, a);
    /* la piste sous leurs pieds, ses chevrons vers l'avant */
    let s = R(-2, 652, 402, 38, '#b9503d', `rx="8" stroke="${ENCRE}" stroke-width="4"`) + L('M6 661H392', '#fff3dc', 3) + fois(4, (i) => L(`M${84 + i * 66} 669l14 8l-14 8`, '#ffc23d', 6));
    /* les traînées de vitesse */
    s += L('M2 420H48M0 462H30M4 505H42', '#fff3dc', 5, 'opacity=".65"');
    /* le donneur */
    s += membre('M108 432L70 447L48 486', peau1, 18) + membre('M86 526L55 578L14 556', peau1, 24) + chaussure(12, 552, 55, '#fff0b8');
    s += membre('M90 524L134 564L120 634', peau1, 24) + chaussure(120, 640, 0, '#fff0b8');
    s += membre('M114 428L88 514', '#fff0b8', 48) + membre('M92 500L84 530', '#d8683f', 44) + tete(132, 380, peau1, '#7a3418', '#ff8a4c');
    /* le receveur, devant, le bras tendu en arrière */
    s += membre('M312 432L348 456L378 420', peau2, 18) + membre('M286 526L258 590L214 620', peau2, 24) + chaussure(210, 624, 28, '#7ef2f6');
    s += membre('M290 524L338 566L330 634', peau2, 24) + chaussure(330, 640, 0, '#7ef2f6');
    s += membre('M312 428L288 514', '#5fe3ee', 48) + membre('M292 500L284 530', '#1c5f8f', 44) + tete(332, 380, peau2, '#1d1020', '#7ef2f6');
    /* les deux bras qui se rejoignent, le témoin, puis les deux poings par-dessus */
    s += membre('M118 432L142 472L178 448', peau1, 19) + membre('M306 432L274 472L240 448', peau2, 19) + membre('M116 430L130 448', '#fff0b8', 26) + membre('M308 430L294 448', '#5fe3ee', 26);
    s += lueur('ho-tm', 209, 440, 95, 70, '#ffe27a', 0.75) + R(150, 427, 122, 27, 'url(#ho-or)', `rx="13" stroke="${ENCRE}" stroke-width="4"`) + R(162, 432, 98, 5, '#fff', 'rx="2" opacity=".7"');
    for (const [x, p] of [[180, peau1], [238, peau2]]) s += R(x - 17, 420, 34, 40, p, `rx="13" stroke="${ENCRE}" stroke-width="4"`) + L(`M${x - 13} 431h24M${x - 13} 441h24M${x - 13} 451h22`, ENCRE, 2.5);
    return s;
  }
  function runbook() {
    const h = des(12);
    let s = `<ellipse cx="190" cy="652" rx="200" ry="20" fill="#16050c" opacity=".55"/>`;
    /* le banc de touche */
    s += R(26, 560, 20, 92, 'url(#ho-metal)') + R(320, 560, 20, 92, 'url(#ho-metal)') + F('M6 540H356L372 566H20z', 'url(#ho-bois)', `stroke="${ENCRE}" stroke-width="3"`) + R(20, 566, 352, 18, '#5c3018', `stroke="${ENCRE}" stroke-width="3"`);
    /* le classeur ouvert, appuyé */
    s += G(20, 266, F('M-4 8Q-4 -6 10 -6H176q14 0 14 14V284H-4z', 'url(#ho-cuir)', `stroke="${ENCRE}" stroke-width="4"`) + R(12, 8, 164, 272, 'url(#ho-pg)', 'rx="4"') + T(98, 44, 'runbook', 25, '#2b1c4a', 'font-family="monospace"') + L('M34 58H160', '#c2365a', 3)
      + ['accès', 'alertes', 'rollback', 'eval'].map((t, i) => { const y = 96 + i * 48; return R(26, y - 15, 20, 20, '#fff', 'rx="4" stroke="#5a4a78" stroke-width="2.5"') + L(`M30 ${y - 6}l5 6l12-15`, '#1f9d6a', 4.5) + T(106, y + 2, t, 18, '#2b1c4a', 'font-family="monospace"') + L(`M58 ${y + 15}h${70 + h() * 40}`, '#a898ba', 4); }).join('')
      + [40, 110, 180, 240].map((y) => rond(4, y, 5, '#082624') + L(`M3 ${y}h16`, '#e4e2f6', 5)).join(''));
    /* le trousseau du compte de service */
    s += G(122, 590, rond(0, 0, 24, 'none', 'stroke="#e4e2f6" stroke-width="7"') + [[-24, '#f4bb38'], [8, '#a8a4d4']].map(([a, c]) => G(0, 22, rond(0, 12, 13, 'none', `stroke="${c}" stroke-width="9"`) + R(-5, 24, 10, 50, c) + R(4, 56, 14, 8, c) + R(4, 70, 10, 8, c), 1, a)).join('') + R(30, -8, 70, 28, '#201b48', 'rx="6" stroke="#ffc23d" stroke-width="2.5"') + T(65, 12, 'svc', 18, '#ffe6a6', 'font-family="monospace"'), 0.78);
    /* le bipeur d'astreinte, posé sur le banc */
    s += R(228, 484, 130, 66, 'url(#ho-bl)', `rx="12" stroke="${ENCRE}" stroke-width="4"`) + R(240, 494, 106, 40, '#090717', 'rx="6"') + T(293, 525, '03:00', 30, '#ffb547', 'font-family="monospace"') + R(250, 476, 26, 8, '#8b82d0', 'rx="3"');
    return s;
  }
  function piste() {
    let s = '';
    const y0 = 60;
    s += F(`M0 ${y0}H1600V260H0z`, 'url(#ho-sol)') + L(`M0 ${y0}H1600`, '#ffe6c8', 4);
    [98, 148, 214].forEach((y, i) => { s += L(`M0 ${y}H1600`, '#fff3dc', 3 + i, 'opacity=".7"'); });
    return `<defs>${deg('ho-sol', [[0, '#b9503d'], [1, '#6a2232']])}</defs>` + s;
  }
  function art() {
    const h = des(63);
    return ciel(DEFS + etoiles(des(5), 70, 330) + lueur('ho-lune', 800, 640, 800, 260, '#ff9a7a', 0.28))
      + sol(DEFS + piste())
      + gauche(DEFS + runbook())
      + droite(DEFS + `<g class="k">${embleme(200, 262, 0.57) + coureurs()}</g>`)
      + haut(DEFS + embleme(195, 72, 0.32) + G(91, -67, coureurs(), 0.52));
  }
  /* Les gradins sont peints dans le fond : ils touchent la piste quelle que soit la hauteur de page. */
  const foule = (c, x, y, p, q) => `radial-gradient(circle at ${x}px ${y}px,${c} 0 2px,transparent 2.6px) left bottom 200px/${p}px ${q}px repeat-x`;
  DECORS.handoff = { ...DECORS.handoff, art, fond: `${foule('#ffd98a', 11, 20, 67, 96)},${foule('#9fdcff', 31, 47, 89, 96)},${foule('#ff9fc0', 53, 74, 113, 96)},linear-gradient(transparent calc(100% - 320px),#7a73b8 0 calc(100% - 313px),transparent 0),repeating-linear-gradient(#3a2f6c 0 22px,#2a2258 22px 28px) left bottom 200px/100% 112px no-repeat,linear-gradient(#0d1540,#272766 45%,#6c3f70 calc(100% - 340px),#c47e62 calc(100% - 312px),#3a1a2c)` };
})();
