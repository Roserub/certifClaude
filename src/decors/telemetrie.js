(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="te-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#te-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#e8fbf3', '#8dbcac', '#3c6a5c'], 1, 1)}${lg('flanc', ['#3f6d60', '#142e27'], 1, 0)}${lg('ecr', ['#0f3329', '#03110d'])}${lg('cyl', ['#1d4438', '#b9e4d3', '#4e8270', '#122b24'])}${lg('cylv', ['#1d4438', '#c9eedf', '#4e8270', '#122b24'], 1, 0)}${lg('ciel', ['#071a2c', '#1c5a52'])}${lg('bol', ['#f4fffa', '#79a897', '#27493f'], .6, 1)}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const VERT = '#52f2a0', AQ = '#45d6e0', AMB = '#ffc45c', ROU = '#ff5f7e', VIO = '#b59cff';
  const ombre = (x, y, rx, ry = 14, o = .5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#010806" opacity="${o}"/>`;

  /* La console : la tâche entière rejouée en cascade, de la racine à l'appel qui a échoué. */
  function console_() {
    const span = (niv, x, w, y, c) => {
      const ix = 26 + niv * 15;
      return rond(ix, y, 5, c, ct(1.5)) + R(x, y - 11, w, 22, c, 'rx="6"') + R(x + 3, y - 8, w - 6, 6, '#fff', 'rx="3" opacity=".35"') + R(x, y + 5, w, 6, '#000', 'rx="3" opacity=".18"');
    };
    const masque = (y, l) => R(38, y - 7, 62, 10, '#4c8a75', 'rx="3"') + R(116, y - 9, l, 14, '#010605', `rx="3" stroke="#3f7a66" stroke-width="1.5"`) + fois(Math.floor(l / 16), (i) => L(`M${122 + i * 16} ${y + 2}l8-8`, '#2c5a4c', 2));
    return ombre(205, 668, 190, 20)
      /* le pied */
      + F('M92 668L136 628H262L318 668Z', U('met'), ct(4)) + R(170, 340, 56, 296, U('cylv'), ct(4)) + R(158, 352, 80, 22, U('met'), `rx="5" ${ct(3)}`) + R(158, 590, 80, 22, U('met'), `rx="5" ${ct(3)}`)
      /* le coffret, vu de trois quarts */
      + F('M378-214L396-198V338L378 356Z', U('flanc'), ct(4)) + R(2, -222, 378, 580, U('met'), `rx="22" ${ct(5)}`) + R(8, -216, 366, 4, '#fff', 'rx="2" opacity=".7"')
      + R(16, -208, 350, 522, U('ecr'), `rx="10" ${ct(4)}`)
      + R(16, -208, 350, 38, '#13412f', 'rx="10"') + fois(3, (i) => rond(36 + i * 18, -189, 5.5, [ROU, AMB, VERT][i])) + R(104, -196, 150, 13, '#3f7a66', 'rx="6"') + R(292, -196, 56, 13, VERT, 'rx="6" opacity=".7"')
      + fois(5, (i) => L(`M${96 + i * 62} -150V166`, '#7fffc0', 1, 'opacity=".14"')) + L('M26-146H356', '#5c8f7a', 2) + fois(27, (i) => L(`M${96 + i * 9.7} -146v-${i % 4 ? 5 : 11}`, '#5c8f7a', 1.5))
      + L('M26-118V146M26-86H37M26-54H37M26 74H37M26 146H37M41-54V42M41-22H52M41 10H52M41 42H52M56 10V74H67', '#5c8f7a', 2.5)
      + span(0, 44, 308, -118, VERT) + span(1, 58, 62, -86, AQ) + span(1, 122, 158, -54, VIO) + span(2, 126, 46, -22, AQ) + span(2, 174, 90, 10, AMB) + span(2, 228, 56, 42, ROU) + span(3, 190, 48, 74, AQ) + span(1, 284, 40, 106, AQ) + span(1, 310, 42, 146, '#3f7a66')
      + R(222, 27, 68, 30, 'none', `rx="9" stroke="${ROU}" stroke-width="3"`) + G(306, 43, F('M0-15L15 12H-15Z', ROU, ct(2.5)) + L('M0-5v7', '#fff', 3.5) + rond(0, 7, 2, '#fff'))
      /* le détail du span fautif : les contenus utilisateur sont masqués */
      + L('M256 57V178', ROU, 2, 'stroke-dasharray="3 5"') + R(26, 178, 330, 122, '#081f19', `rx="9" stroke="${ROU}" stroke-width="2.5"`) + R(38, 190, 110, 12, ROU, 'rx="4"') + R(298, 190, 46, 12, AMB, 'rx="4"')
      + masque(228, 190) + masque(254, 146) + masque(280, 214)
      + F('M20-204H190L70 310H20Z', '#fff', 'opacity=".035"')
      + R(24, 326, 120, 8, '#27493f', 'rx="4"') + R(24, 340, 80, 6, '#27493f', 'rx="3"') + rond(346, 336, 8, VERT, ct(2.5)) + lueur('te-v', 346, 336, 26, 26, VERT, .6) + rond(318, 336, 8, AMB, ct(2.5));
  }
  const fiche = (x, y, masque, s = 1) => G(x, y, R(-22, -26, 52, 60, '#020c09', 'rx="7" opacity=".4"') + R(-27, -31, 52, 60, '#eafff4', `rx="7" ${ct(3.5)}`) + (masque ? fois(3, (i) => R(-19, -21 + i * 16, 36, 10, '#102a22', 'rx="3"')) : rond(-13, -15, 8, '#e08a6a') + R(0, -19, 17, 6, '#4a7a6a') + fois(3, (i) => R(-19, -2 + i * 9, 36 - i * 8, 4.5, '#4a7a6a', 'rx="2"'))), s);
  const ecu = (s = 1) => G(0, 0, F('M0-66L58-46V2Q52 48 0 72Q-52 48-58 2V-46Z', U('met'), ct(4.5)) + F('M0-50L44-35V2Q38 36 0 55Q-38 36-44 2V-35Z', '#11483a', ct(3)) + F('M0-50L44-35V2Q38 36 0 55Z', '#000', 'opacity=".22"') + L('M-22 2q22-24 44 0q-22 24-44 0M-22 24L24-22', VERT, 6) + rond(0, 2, 6, VERT), s);
  /* Le masqueur : les fiches entrent en clair par la trémie, ressortent caviardées. */
  function masqueur() {
    return ombre(205, 664, 180, 20)
      + R(86, 622, 34, 40, U('flanc'), ct(3)) + R(262, 622, 34, 40, U('flanc'), ct(3))
      + F('M318 270L356 242V596L318 632Z', U('flanc'), ct(4)) + F('M56 270L94 242H356L318 270Z', '#a9d6c5', ct(4))
      + R(56, 270, 262, 362, U('met'), `rx="10" ${ct(5)}`)
      + F('M112 190H276L236 252H152Z', U('bol'), ct(4)) + `<ellipse cx="194" cy="190" rx="82" ry="15" fill="#0b241d" ${ct(4)}/>` + R(152, 246, 84, 20, U('cyl'), `rx="5" ${ct(3)}`)
      + fiche(190, 150, 0, .95) + G(236, 96, fiche(0, 0, 0, .8), 1, 14) + G(138, 78, fiche(0, 0, 0, .68), 1, -16)
      + R(78, 294, 218, 118, U('ecr'), `rx="10" ${ct(4)}`) + fiche(132, 354, 0, 1.15) + L('M172 354h40m-12-12l12 12-12 12', VERT, 6) + fiche(250, 354, 1, 1.15) + F('M80 296h80l-50 114H80Z', '#fff', 'opacity=".06"')
      + G(188, 510, ecu(1.05))
      + fois(2, (j) => fois(3, (i) => rond(76 + j * 224, 444 + i * 76, 5, '#27493f', ct(1.5)))) + R(76, 596, 66, 14, '#0b241d', 'rx="5"') + rond(88, 603, 4, VERT) + rond(104, 603, 4, VERT) + rond(120, 603, 4, AMB)
      + R(316, 566, 34, 56, U('met'), `rx="6" ${ct(3.5)}`) + R(348, 576, 60, 36, U('cyl'), ct(3.5));
  }
  function art() {
    const h = des(61);
    const css = '<style>.d-telemetrie .d-d{overflow:visible}@media(min-width:1500px) and (max-width:1699px){.te-r{transform:translate(100px,175px) scale(.75)}.te-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.te-r{transform:translate(180px,315px) scale(.55)}.te-g{transform:translate(0px,315px) scale(.55)}}@media(max-width:700px){.te-pc{display:none}}</style>';
    /* La fenêtre de la salle : au loin, la grande antenne qui reçoit les traces. */
    const antenne = G(1058, 162, L('M-26 20L-40 70M26 20L40 70M-34 52H34', '#6fa896', 5) + R(-14, 2, 28, 20, U('met'), ct(2.5))
      + G(0, -24, F('M-70-26C-66 40 30 64 74 14Z', U('bol'), ct(3.5)) + `<ellipse cx="2" cy="-6" rx="75" ry="22" transform="rotate(15 2 -6)" fill="#1d5145" ${ct(3)}/>` + L('M-56-20L14-66M60 14L14-66M2-2L14-66', '#cfe8de', 3) + rond(14, -66, 7, VERT, ct(2)) + rond(14, -66, 16, VERT, 'opacity=".2"'), .8)
      + fois(2, (i) => { const r = 16 + i * 14; return L(`M${11 - r * .7} ${-80 - r * .5}Q11 ${-80 - r * 1.05} ${11 + r * .7} ${-80 - r * .5}`, VERT, 4, `opacity="${.8 - i * .25}"`); }));
    const fenetre = R(946, 30, 236, 200, U('ciel'), 'rx="10"') + fois(18, () => rond(954 + h() * 220, 38 + h() * 110, .8 + h(), '#dffff0', 'opacity=".7"'))
      + F('M946 196Q1000 170 1070 188T1182 178V230H946Z', '#0d3a31') + F('M946 218Q1030 198 1110 214T1182 210V230H946Z', '#08261f') + antenne
      + R(946, 30, 236, 200, 'none', 'rx="10" stroke="#2d6354" stroke-width="10"') + R(939, 23, 250, 214, 'none', `rx="14" stroke="${ENCRE}" stroke-width="4"`) + R(932, 234, 264, 12, U('met'), `rx="4" ${ct(3)}`);
    const mur = fois(9, (i) => L(`M${i * 200 + 40} 0V640`, '#7fffc0', 1.5, 'opacity=".06"')) + L('M0 356H1600M0 364H1600', '#7fffc0', 1, 'opacity=".09"');
    /* Le sol et le conduit qui porte les traces masquées jusqu'à la console. */
    const conduit = (x0, x1) => ombre((x0 + x1) / 2, 206, (x1 - x0) / 2, 9, .45) + R(x0, 152, x1 - x0, 32, U('cyl'), ct(3));
    const colliers = (xs) => xs.map((x) => R(x - 8, 146, 16, 44, U('met'), `rx="4" ${ct(3)}`) + R(x - 5, 190, 10, 16, '#1d4438', ct(2))).join('');
    const hublot = (x) => R(x - 46, 128, 92, 80, U('met'), `rx="14" ${ct(4)}`) + R(x - 36, 138, 72, 60, U('ecr'), `rx="8" ${ct(3)}`) + fiche(x + 1, 169, 1, .78) + F(`M${x - 34} 140h30l-22 56h-8Z`, '#fff', 'opacity=".08"');
    const sols = R(0, 120, 1600, 140, '#071b14') + R(0, 118, 1600, 4, '#2f7a60') + fois(19, (i) => L(`M${i * 90} 122L${800 + (i * 90 - 800) * 1.6} 260`, '#1d4a3a', 1.5)) + L('M0 150H1600M0 196H1600', '#1d4a3a', 1.5);
    return ciel(css + DEFS() + etoiles(h, 30, 300, '#dfffee') + lueur('te-l1', 1340, 170, 340, 280, VERT, .2) + lueur('te-l2', 160, 500, 360, 300, AQ, .16) + mur + `<g class="te-pc">${fenetre}</g>`)
      + sol(DEFS() + sols + `<g class="te-pc">${conduit(250, 1410) + colliers([430, 700, 900, 1170, 1300]) + hublot(565) + hublot(800) + hublot(1035)}</g>`
        + '<style>.te-t{display:none}@media(max-width:700px){.te-t{display:inline}}</style>' + `<g class="te-t">${conduit(540, 1060) + colliers([548, 690, 910, 1052]) + G(800, 150, ecu(.9))}</g>`)
      + gauche(DEFS() + lueur('te-g', 190, 400, 230, 300, AQ, .2) + `<g class="te-g">${masqueur()}</g>`)
      + droite(DEFS() + lueur('te-d', 200, 60, 280, 380, VERT, .18) + `<g class="te-r">${console_()}</g>`)
      + haut(DEFS() + lueur('te-h', 195, 150, 190, 150, VERT, .2) + G(108, 125, console_(), .44) + G(48, 190, ecu(.6)) + G(342, 190, fiche(0, 0, 1, 1.05)) + L('M52 238V262H96M342 232V262H296', VERT, 3, 'stroke-dasharray="3 8"'));
  }
  DECORS['telemetrie'] = { ...DECORS['telemetrie'], art, fond: 'linear-gradient(#03100d,#0a2a22 46%,#123f33 76%,#04130e)' };
})();
