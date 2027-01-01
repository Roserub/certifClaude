/* Les décors de la fin de « Tenir en production », d'« Évaluer », d'« Observer » et des menaces : chacun rappelle le bâtiment de sa leçon. Rien n'y bouge. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, faisceau, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const ct = (e = 5) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const nuage = (x, y, s, c = '#fff', o = 0.8) => G(x, y, F('M-80 20a34 34 0 0 1 26-48a46 46 0 0 1 84-8a36 36 0 0 1 50 56z', c), s, 0, `opacity="${o}"`);
  const ballon = (x, y, s, c) => G(x, y, F('M-6 44h12l-6-8z', c) + `<ellipse rx="34" ry="40" fill="${c}" ${ct(4)}/><ellipse cx="-12" cy="-13" rx="7" ry="11" fill="#fff" opacity=".45"/>`, s);

  /* ---------- Latence : la salle d'attente, les horloges, le numéro 87 et les cordons ---------- */
  function attente() {
    const h = des(103);
    const pendule = (x, y, s, c = '#c98a26') => { const a = h() * 360, b = h() * 360; return G(x, y, rond(0, 0, 60, '#fff3dc', `stroke="${c}" stroke-width="12"`) + fois(12, (i) => G(0, 0, L('M0-46v6', ENCRE, 4), 1, i * 30)) + G(0, 0, L('M0 0V-28', ENCRE, 7), 1, a) + G(0, 0, L('M0 0V-42', ENCRE, 4), 1, b) + rond(0, 0, 6, '#e2364f'), s); };
    const chaise = (x, y, c) => G(x, y, R(-36, -74, 72, 62, c, `rx="14" ${ct()}`) + R(-42, -10, 84, 22, c, `rx="8" ${ct()}`) + L('M-30 12v40M30 12v40', '#c9b8f2', 9));
    const potelet = (x, y) => L(`M${x} ${y}v-92`, '#c98a26', 11) + rond(x, y - 98, 13, '#ffd96b', ct(4)) + `<ellipse cx="${x}" cy="${y}" rx="28" ry="9" fill="#c98a26" ${ct(4)}/>`;
    const cordon = (x0, x1, y) => L(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 42} ${x1} ${y}`, '#e2364f', 13);
    const afficheur = (x, y, s) => G(x, y, R(-110, -54, 220, 108, '#14060c', `rx="16" stroke="#c98a26" stroke-width="10"`) + rond(0, 0, 150, '#ff2f55', 'opacity=".07"') + T(0, 25, 'N° 87', 66, '#ff5c7a'), s);
    const ticket = (x, y, a) => G(x, y, F('M-26-38H26V38l-9-7-8 7-9-7-9 7-8-7-9 7z', '#fff3dc', ct(3)) + T(0, 2, '87', 24, ENCRE) + L('M-14 16H14', '#8a6a9a', 4), 1, a);
    return ciel(pendule(1100, 330, 0.75) + pendule(1440, 130, 1.2) + pendule(1300, 390, 0.85, '#7c4bd1') + pendule(1480, 500, 0.6) + pendule(1130, 500, 0.5) + pendule(300, 420, 1.1) + pendule(170, 540, 0.65, '#7c4bd1') + pendule(420, 560, 0.5) + afficheur(1270, 220, 0.95) + ticket(1180, 340, -14) + ticket(1490, 320, 12) + ticket(420, 470, 9))
      + sol(R(0, 190, 1600, 70, '#3a1c30') + fois(20, (i) => R(i * 80, 190 + (i % 2) * 35, 80, 35, '#4e2a40', 'opacity=".8"')) + [70, 154, 238, 322, 1280, 1364, 1448, 1532].map((x, i) => chaise(x, 148, i % 3 ? '#7c4bd1' : '#2f9f8f')).join('')
        + cordon(520, 700, 124) + cordon(700, 900, 124) + cordon(900, 1080, 124) + [520, 700, 900, 1080].map((x) => potelet(x, 210)).join('') + ticket(610, 226, 74) + ticket(1000, 232, -60))
      + gauche(G(130, 560, R(-10, 40, 20, 140, '#c9b8f2') + R(-62, -70, 124, 130, '#e2364f', `rx="28" ${ct(6)}`) + rond(0, -30, 20, '#fff3dc', ct(4)) + R(-30, 24, 60, 12, ENCRE, 'rx="6"') + G(0, 60, F('M-20-28H20V26l-7-5-6 5-7-5-7 5-7-5-6 5z', '#fff3dc', ct(3)) + T(0, 4, '88', 18, ENCRE))) + `<ellipse cx="130" cy="682" rx="60" ry="14" fill="#c9b8f2" ${ct(4)}/>`)
      + haut(pendule(58, 78, 0.55) + pendule(334, 64, 0.46, '#7c4bd1') + afficheur(336, 184, 0.4) + ticket(58, 196, -12));
  }

  /* ---------- Coût : la tirelire, les pièces qui pleuvent, le ticket de caisse qui s'allonge ---------- */
  function tirelire() {
    const h = des(107);
    const piece = (x, y, r, a = 0) => G(x, y, `<ellipse rx="${r}" ry="${r}" fill="#c98a26" ${ct(3.5)}/>` + rond(0, 0, r * 0.74, '#ffd96b') + T(0, r * 0.34, '$', (r * 0.95).toFixed(0), '#8a5a14'), 1, a);
    const billet = (x, y, a, s = 1) => G(x, y, R(-62, -32, 124, 64, '#7fd8a0', `rx="7" ${ct(4)}`) + R(-48, -20, 96, 40, 'none', 'rx="5" stroke="#2f7f5a" stroke-width="4"') + rond(0, 0, 14, '#2f7f5a') + T(0, 7, '$', 20, '#dfffea'), s, a);
    const pile = (x, y, n, l = 30) => fois(n, (i) => { const u = x + h() * 5 - 2; return R(u - l, y - i * 13 - 13, l * 2, 13, '#ffd96b', `rx="6" ${ct(3)}`) + R(u - l + 10, y - i * 13 - 10, 10, 5, '#fff3c0'); });
    const ticket = (x, y, n, a) => G(x, y, F(`M-54 0H54V${n * 24 + 40}l-13-10-14 10-13-10-14 10-13-10-14 10-13-10-14 10z`, '#fff3dc', ct(4)) + fois(n, (i) => R(-40, 18 + i * 24, 30 + h() * 30, 7, '#8a6a9a', 'rx="3"') + R(18, 18 + i * 24, 22, 7, i === n - 1 ? '#e2364f' : '#8a6a9a', 'rx="3"')), 1, a);
    const pluie = fois(34, (i) => piece((i % 2 ? 1070 + h() * 450 : 150 + h() * 300), (i % 2 ? 60 + h() * 460 : 330 + h() * 250), 11 + h() * 17, h() * 40 - 20));
    return ciel(lueur('ti-a', 1310, 210, 300, 260, '#ffd96b', 0.28) + ticket(1420, -10, 12, 4) + pluie + billet(1160, 140, -18, 1.1) + billet(1270, 320, 14, 0.9) + billet(320, 440, 11, 1) + billet(190, 300, -22, 0.7) + billet(1010, 60, 9, 0.55))
      + sol(R(0, 206, 1600, 54, '#4a1a3a') + R(0, 202, 1600, 8, '#c98a26') + [[60, 6], [130, 11], [200, 4], [300, 8], [1270, 5], [1350, 12], [1430, 8], [1530, 3], [560, 3], [630, 7], [980, 9], [1050, 4]].map(([x, n]) => pile(x, 208, n)).join('') + billet(800, 190, -4, 0.9) + piece(760, 228, 18) + piece(852, 232, 14))
      + gauche(G(132, 590, R(-86, -110, 172, 220, '#7c4bd1', `rx="22" ${ct(7)}`) + R(-64, -88, 128, 50, '#c9ffd8', `rx="8" ${ct(4)}`) + T(14, -52, '1 120', 32, '#14402a') + fois(3, (i) => fois(3, (j) => R(-62 + i * 44, -18 + j * 40, 36, 30, j === 2 && i === 2 ? '#e2364f' : '#fff3dc', `rx="7" ${ct(3)}`))), 1, -8))
      + haut(piece(40, 50, 19, -10) + piece(96, 96, 13) + piece(52, 168, 22, 12) + billet(332, 70, 14, 0.6) + pile(318, 250, 7, 20) + pile(362, 250, 4, 20) + piece(96, 240, 16));
  }

  /* ---------- MCP en production : le grand pont au couchant, ses câbles et ses lumières ---------- */
  function pont() {
    const h = des(109), ROUGE = '#e0523a';
    const tour = (x, y0, y1, s = 1) => { let t = R(x - 40 * s, y0, 18 * s, y1 - y0, ROUGE, ct(4)) + R(x + 22 * s, y0, 18 * s, y1 - y0, ROUGE, ct(4)); for (let y = y0 + 20 * s; y < y1 - 80; y += 96 * s) t += R(x - 30 * s, y, 60 * s, 18 * s, ROUGE, ct(4)); return t + rond(x - 31 * s, y0 - 8, 9 * s, '#ffd96b') + rond(x + 31 * s, y0 - 8, 9 * s, '#ffd96b') + rond(x - 31 * s, y0 - 8, 22 * s, '#ffd96b', 'opacity=".25"') + rond(x + 31 * s, y0 - 8, 22 * s, '#ffd96b', 'opacity=".25"'); };
    const cable = (x0, y0, cx, cy, x1, y1, n) => { let s = ''; for (let k = 1; k < n; k++) { const t = k / n, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1; s += L(`M${x.toFixed(0)} ${y.toFixed(0)}V566`, '#ffb090', 2, 'opacity=".6"') + rond(x, y, 4, '#ffe9a8'); } return L(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`, ENCRE, 13) + L(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`, ROUGE, 7) + s; };
    return ciel(etoiles(h, 50, 220) + lueur('po-s', 800, 600, 800, 320, '#ffb067', 0.4) + nuage(1180, 110, 1.2, '#f08a80', 0.4) + nuage(330, 380, 1, '#f08a80', 0.3)
        + cable(-60, 530, 130, 510, 270, 340, 8) + cable(270, 340, 800, 850, 1330, 120, 30) + cable(1330, 120, 1500, 470, 1680, 530, 9) + tour(270, 340, 640) + tour(1330, 120, 640)
        + R(-20, 566, 1640, 20, ROUGE, ct(4)) + fois(30, (i) => rond(i * 56 + 10, 556, 5, '#ffe9a8')))
      + sol(R(0, 70, 1600, 190, '#1c2458') + fois(46, () => L(`M${(h() * 1600).toFixed(0)} ${(90 + h() * 160).toFixed(0)}h${(20 + h() * 60).toFixed(0)}`, h() > 0.5 ? '#ffb067' : '#8aa0ff', 4, 'opacity=".45"')) + F('M0 78L60 40H110V66H170V20H206V60H280L330 76Z', '#2a1850') + F('M1290 76l40-26h36V24h40v34h70V40h44v28h80v10z', '#2a1850')
        + fois(5, (i) => L(`M${270 - 30 + i * 2} ${90 + i * 30}h${56 - i * 4}M${1300 + i * 2} ${90 + i * 30}h${56 - i * 4}`, ROUGE, 7, `opacity="${0.6 - i * 0.1}"`)) + G(660, 150, F('M-70 0H80L56 28H-48z', '#fff3dc', ct()) + R(-26, -30, 56, 30, '#7c4bd1', `rx="5" ${ct(4)}`) + rond(0, -15, 6, '#ffe9a8') + rond(18, -15, 6, '#ffe9a8')))
      + haut(cable(-20, 70, 30, 150, 60, 40, 3) + tour(60, 40, 300, 0.6) + tour(332, 30, 300, 0.6) + cable(332, 30, 370, 130, 420, 100, 2) + nuage(338, 220, 0.5, '#f08a80', 0.5));
  }

  /* ---------- Évals : le champ de tir à l'arc, les cibles et les flèches qu'on compte ---------- */
  function tir() {
    const h = des(113);
    const cible = (x, y, r) => [['#fff3dc', 1], ['#e2364f', 0.76], ['#fff3dc', 0.52], ['#e2364f', 0.3], ['#ffc83d', 0.12]].map(([c, k], i) => rond(x, y, r * k, c, i ? '' : ct(5))).join('');
    const trepied = (x, y, r) => L(`M${x - r * 0.4} ${y + r * 0.7}L${x - r * 0.9} ${y + r * 2}M${x + r * 0.4} ${y + r * 0.7}L${x + r * 0.9} ${y + r * 2}`, '#c98a26', 10) + cible(x, y, r);
    const fleche = (x, y, a, s = 1, trace = true) => G(x, y, (trace ? L('M-250 0H-130', '#fff3dc', 3, 'stroke-dasharray="14 16" opacity=".5"') : '') + L('M-96 0H8', '#fff3dc', 7) + F('M22 0L0-12V12z', '#dfe6f2', ct(3)) + F('M-96 0l-22-18h24l22 18-22 18h-24z', '#4be3df', ct(3)), s, a);
    const fanion = (x, y, c) => L(`M${x} ${y}V${y - 150}`, '#c9b8f2', 7) + F(`M${x} ${y - 150}l74 22-74 22z`, c, ct(4));
    const coups = (x, y, n) => fois(n, (i) => L(`M${x + i * 15} ${y}v44`, '#fff3dc', 5)) + L(`M${x - 8} ${y + 36}L${x + 55} ${y + 8}`, '#ffc83d', 5);
    return ciel(etoiles(h, 30, 200) + nuage(1150, 400, 1.3, '#dff0c0', 0.25) + nuage(300, 360, 1.1, '#dff0c0', 0.22) + cible(1350, 190, 110) + fleche(1356, 186, 24, 1.1) + fleche(1306, 154, 12, 0.9, false) + fleche(1120, 420, -8, 1) + fleche(420, 420, -172, 0.9) + fleche(1440, 520, 162, 0.8) + cible(270, 450, 58) + fleche(272, 448, -160, 0.65, false))
      + sol(F('M0 90Q300 40 700 84T1600 70V260H0z', '#3f6a3a') + F('M0 160Q400 120 900 160T1600 150V260H0z', '#2c5230') + fois(70, () => L(`M${(h() * 1600).toFixed(0)} ${(170 + h() * 80).toFixed(0)}l4-14 4 14`, '#6f9f4a', 3.5))
        + trepied(130, 120, 46) + trepied(1450, 112, 52) + trepied(660, 136, 30) + trepied(940, 136, 30) + fanion(330, 200, '#e2364f') + fanion(1260, 190, '#ffc83d') + fanion(800, 170, '#4be3df') + coups(520, 180, 4) + coups(1040, 186, 4))
      + gauche(L('M96 420Q250 550 96 690', '#a8693f', 17) + L('M96 420V690', '#fff3dc', 3) + G(190, 620, R(-34, -50, 68, 130, '#7a4630', `rx="20" ${ct(6)}`) + [-18, 0, 18].map((a, i) => L(`M${a} -50L${a * 1.6} -116`, '#fff3dc', 6) + F(`M${a * 1.6} -124l-12 6 6 26 6-8 6 8 6-26z`, ['#4be3df', '#e2364f', '#ffc83d'][i], ct(3))).join(''), 1, 12))
      + haut(cible(56, 90, 42) + fleche(58, 88, 22, 0.55, false) + cible(338, 190, 34) + fleche(336, 190, 164, 0.48, false) + fanion(346, 110, '#ffc83d'));
  }

  /* ---------- Juge LLM : le tribunal, colonnes, balance et pancartes des notes ---------- */
  function tribunal() {
    const colonne = (x, y, h0) => R(x - 34, y, 68, h0, '#d8c0a8') + fois(4, (i) => R(x - 24 + i * 15, y + 6, 6, h0 - 12, '#a88a70', 'opacity=".6"')) + R(x - 52, y - 26, 104, 26, '#f0ddc8', `rx="5" ${ct(4)}`) + rond(x - 46, y - 2, 15, '#f0ddc8', ct(4)) + rond(x + 46, y - 2, 15, '#f0ddc8', ct(4)) + R(x - 50, y + h0, 100, 22, '#f0ddc8', `rx="4" ${ct(4)}`);
    const balance = (x, y, s) => G(x, y, L('M0-70V110', '#ffc83d', 13) + L('M-130-52L130-66', '#ffc83d', 10) + rond(0, -76, 16, '#ffd96b', ct(4)) + R(-52, 106, 104, 18, '#ffc83d', `rx="7" ${ct(4)}`) + [[-130, -52, 78], [130, -66, 62]].map(([a, b, l]) => L(`M${a} ${b}l-46 ${l}M${a} ${b}l46 ${l}`, '#fff3dc', 3) + F(`M${a - 56} ${b + l}h112q-14 34-56 34t-56-34z`, '#ffc83d', ct(4))).join(''), s);
    const note = (x, y, n, a, c, s = 1) => G(x, y, L('M0 40v64', '#c98a26', 12) + R(-42, -46, 84, 90, '#14102a', `rx="12" stroke="${c}" stroke-width="7"`) + T(0, 18, n, 56, c), s, a);
    const marteau = (x, y, s, a) => G(x, y, R(-8, -6, 124, 14, '#a8693f', `rx="7" ${ct(4)}`) + R(-48, -38, 52, 78, '#7a4630', `rx="12" ${ct()}`) + R(-48, -20, 52, 10, '#ffc83d'), s, a);
    return ciel(lueur('tr-a', 1290, 190, 300, 250, '#ffd98a', 0.3) + colonne(230, 360, 280) + colonne(390, 360, 280) + colonne(1200, 360, 280) + colonne(1380, 360, 280) + balance(1270, 170, 1) + note(1185, 330, '8', -10, '#4be3df', 0.6) + note(1460, 70, '9', 12, '#ffd96b', 0.6) + marteau(1440, 300, 0.9, -30))
      + sol(R(0, 130, 1600, 130, '#5a2e1a') + R(0, 122, 1600, 18, '#c98a26', ct(4)) + fois(11, (i) => R(i * 150 + 12, 158, 126, 90, '#6e3a22', `rx="10" stroke="#3a1a0e" stroke-width="5"`)) + note(640, 122, '8', -6, '#4be3df', 0.8) + note(800, 110, '6', 0, '#ff6f9f', 0.8) + note(960, 122, '9', 6, '#ffd96b', 0.8) + marteau(1160, 100, 0.6, 12))
      + haut(colonne(44, 150, 140) + colonne(346, 150, 140) + balance(62, 64, 0.38) + note(336, 56, '9', 10, '#ffd96b', 0.52));
  }

  /* ---------- Expériences : le ring, A contre B, projecteurs et public ---------- */
  function ring() {
    const h = des(127), BLEU = '#3f8cff', ROUGE = '#ff4d6a';
    const tetes = (x0, x1, y, n) => fois(n, () => { const x = x0 + h() * (x1 - x0), u = y + h() * 40; return rond(x, u, 17, '#1c0c24') + F(`M${x - 28} ${u + 48}q0-32 28-32t28 32z`, '#1c0c24'); });
    const flash = (x, y, s) => G(x, y, F('M0-30L6-6L30 0L6 6L0 30L-6 6L-30 0L-6-6z', '#fff') + rond(0, 0, 26, '#fff', 'opacity=".18"'), s);
    const banniere = (x, y, s, c, l) => G(x, y, L('M-50-14H50', '#c9b8f2', 9) + F('M-46-10H46V130L0 104L-46 130z', c, ct(6)) + T(0, 70, l, 76, '#fff3dc'), s);
    const gant = (x, y, s, c, sens) => `<g transform="translate(${x} ${y}) scale(${s * sens} ${s})">${R(-36, 40, 64, 52, '#fff3dc', `rx="10" ${ct()}`)}${F('M-48 44C-86 10-70-70 0-74C66-76 86-24 74 10C66 34 44 46 24 44z', c, ct(7))}${F('M22 44C6 20 20-6 46-2C68 2 70 24 58 36z', c, ct())}<ellipse cx="-24" cy="-42" rx="17" ry="11" fill="#fff" opacity=".35"/></g>`;
    return ciel(`<defs>${faisceau('ri-f', '#fff3dc')}</defs>` + F('M230-10h70L620 640H330zM1300-10h70L1270 640H980zM780-10h40L900 640H700z', 'url(#ri-f)') + [[240, 0], [1330, 0]].map(([x]) => G(x + 22, 6, R(-52, -16, 104, 36, '#3a2a5a', `rx="12" ${ct()}`) + fois(3, (i) => rond(-30 + i * 30, 12, 10, '#fff3dc')))).join('')
        + banniere(1260, 196, 1, BLEU, 'A') + banniere(1440, 226, 1, ROUGE, 'B') + tetes(0, 460, 470, 22) + tetes(1140, 1600, 470, 22) + tetes(0, 420, 540, 18) + tetes(1180, 1600, 540, 18) + flash(330, 450, 1) + flash(1480, 430, 0.8) + flash(1090, 330, 0.6) + flash(180, 380, 0.7))
      + sol(F('M60 150H1540L1620 230H-20z', '#d8d0ea') + R(-20, 230, 1640, 30, '#3a1a55') + [50, 92, 134].map((y, i) => L(`M70 ${y}H1530`, [BLEU, '#fff3dc', ROUGE][i], 9)).join('') + [[70, BLEU], [1530, ROUGE], [420, '#fff3dc'], [1180, '#fff3dc']].map(([x, c]) => R(x - 12, 32, 24, 140, c, `rx="8" ${ct()}`)).join('') + T(620, 214, 'A', 44, BLEU) + T(800, 214, 'VS', 34, '#3a1a55') + T(980, 214, 'B', 44, ROUGE))
      + gauche(L('M120 430Q96 500 120 560', '#c9b8f2', 5) + gant(132, 600, 1.15, BLEU, 1)) + droite(gant(268, 600, 1.15, ROUGE, -1))
      + haut(banniere(52, 44, 0.62, BLEU, 'A') + banniere(338, 60, 0.62, ROUGE, 'B') + flash(96, 220, 0.6) + flash(300, 20, 0.5) + gant(54, 232, 0.4, BLEU, 1) + gant(338, 240, 0.4, ROUGE, -1));
  }

  /* ---------- Changements : le chantier à l'aube, les grues, l'échafaudage et le bloc qu'on pose ---------- */
  function chantier() {
    const h = des(131), JAUNE = '#ffc83d';
    const treillis = (x0, y0, x1, y1, l) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / l), v = x0 === x1; let d = `M${x0} ${y0}L${x1} ${y1}M${x0 + (v ? l : 0)} ${y0 + (v ? 0 : l)}L${x1 + (v ? l : 0)} ${y1 + (v ? 0 : l)}`; for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = y0 + ((y1 - y0) * i) / n, c = x0 + ((x1 - x0) * (i + 1)) / n, e = y0 + ((y1 - y0) * (i + 1)) / n; d += `M${a.toFixed(0)} ${b.toFixed(0)}L${(c + (v ? l : 0)).toFixed(0)} ${(e + (v ? 0 : l)).toFixed(0)}M${c.toFixed(0)} ${e.toFixed(0)}h${v ? l : 0}v${v ? 0 : l}`; } return L(d, JAUNE, 5); };
    const crochet = (x, y0, y1, corps) => L(`M${x} ${y0}V${y1}`, '#fff3dc', 3) + L(`M${x - 34} ${y1 + 30}L${x} ${y1}L${x + 34} ${y1 + 30}`, '#fff3dc', 3) + G(x, y1 + 30, corps);
    const bloc = (c) => R(-44, 0, 88, 62, c, `rx="5" ${ct()}`) + fois(3, (i) => R(-32 + i * 24, 16, 16, 20, '#ffe9a8'));
    const briques = (x, y, col, lig) => fois(lig, (j) => fois(col - j, (i) => R(x + i * 44 + j * 22, y - j * 22, 40, 19, '#c9573a', `rx="3" ${ct(3)}`)));
    const cone = (x, y, s = 1) => G(x, y, F('M-22 0L-6-58H6L22 0z', '#ff7a3d', ct(4)) + F('M-15-26L-11-40H11L15-26z', '#fff3dc') + R(-32, 0, 64, 12, '#ff7a3d', `rx="4" ${ct(4)}`), s);
    return ciel(lueur('ch-s', 800, 650, 760, 300, '#ffd98a', 0.4) + nuage(1500, 380, 1, '#ffd0a0', 0.4) + nuage(220, 250, 1.2, '#ffd0a0', 0.22) + treillis(1400, 14, 1400, 660, 36) + treillis(960, 14, 1640, 14, 30) + L('M1400 -34L1060 14M1418 -34L1560 14M1400 14V-34h36v48', JAUNE, 5) + R(1560, 46, 60, 52, '#7c4bd1', ct()) + crochet(1120, 46, 240, bloc('#4be3df')) + crochet(1300, 46, 150, '') + treillis(250, 400, 250, 660, 30) + treillis(40, 400, 460, 400, 24) + L('M265 360L100 400M280 360L420 400M265 400v-40', JAUNE, 4) + crochet(400, 424, 470, bloc('#ff9f45')))
      + sol(R(0, 190, 1600, 70, '#6a4230') + F('M0 196q60-26 130 0t170-6t180 6z', '#8a5a3a') + briques(70, 180, 6, 3) + briques(1330, 184, 5, 4) + L(fois(5, (i) => `M${520 + i * 16} ${200 + i * 7}h210`), '#a8a0c8', 5) + [430, 480, 1150, 1200].map((x) => cone(x, 196, 0.85)).join('')
        + G(800, 150, R(-110, 0, 220, 26, JAUNE, `rx="5" ${ct()}`) + fois(5, (i) => F(`M${-96 + i * 44} 0h20l-14 26h-20z`, ENCRE)) + L('M-80 26l-20 44M80 26l20 44', '#c9b8f2', 9)))
      + gauche(L('M40 720V420M170 720V420M280 720V470M40 640H280M40 540H280M40 440H170M40 640L170 540M170 640L40 540', '#c9b8f2', 9) + R(24, 530, 270, 16, '#a8693f', `rx="4" ${ct(3)}`) + R(24, 630, 270, 16, '#a8693f', `rx="4" ${ct(3)}`) + cone(100, 526, 0.8))
      + haut(treillis(-20, 34, 150, 34, 18) + crochet(100, 52, 120, '') + G(100, 150, bloc('#4be3df'), 0.7) + treillis(340, 60, 340, 280, 22) + treillis(290, 60, 404, 60, 16) + cone(54, 258, 0.8));
  }

  /* ---------- Migration de modèle : la maison qui déménage sous ses ballons, au-dessus des nuages ---------- */
  function demenagement() {
    const h = des(137), C = ['#ff6f9f', '#ffd96b', '#4be3df', '#c59bff', '#ff9f45', '#fff3dc'];
    const grappe = (x, y, n, s) => { let fils = '', b = ''; for (let i = 0; i < n; i++) { const dx = (h() - 0.5) * 130, dy = (h() - 0.5) * 100; fils += L(`M${dx.toFixed(0)} ${(dy + 44).toFixed(0)}L0 170`, '#fff3dc', 1.6, 'opacity=".7"'); b += ballon(dx, dy, 1, C[(i + Math.floor(h() * 3)) % 6]); } return G(x, y, fils + b, s); };
    const carton = (x, y, s, a) => G(x, y, R(-40, -32, 80, 64, '#c98a5a', `rx="5" ${ct()}`) + R(-9, -32, 18, 64, '#e8c890') + L('M16 14v-16l-6 7M16-2l6 7', ENCRE, 4), s, a);
    const oiseau = (x, y, s) => G(x, y, L('M-30 0Q-14-18 0 0Q14-18 30 0', '#2a2460', 6), s);
    return ciel(grappe(1270, 150, 12, 1) + carton(1270, 350, 1, -6) + grappe(1470, 360, 6, 0.6) + carton(1470, 490, 0.6, 10) + grappe(300, 450, 8, 0.8) + carton(300, 600, 0.8, 8) + oiseau(1060, 120, 1) + oiseau(1110, 160, 0.7) + oiseau(420, 320, 0.8) + oiseau(1150, 420, 0.6) + nuage(1060, 520, 1, '#fff', 0.5) + nuage(160, 470, 1.1, '#fff', 0.4) + nuage(1520, 180, 0.9, '#fff', 0.35))
      + sol(F('M0 150L150 90L300 160L470 100L640 176L800 130L980 178L1160 96L1320 150L1460 80L1600 140V260H0z', '#5a4a8a') + [[80, 200], [220, 214], [1300, 204], [1420, 216], [1520, 196], [640, 222], [940, 220]].map(([x, y]) => R(x - 18, y - 20, 36, 26, '#fff3dc') + F(`M${x - 24} ${y - 20}L${x} ${y - 40}L${x + 24} ${y - 20}z`, '#e2364f') + R(x - 5, y - 8, 10, 14, '#3a1a55')).join('') + [[120, 236, 1.5], [400, 226, 1.1], [700, 248, 1.4], [900, 244, 1.2], [1180, 232, 1.3], [1540, 244, 1.5]].map(([x, y, s]) => nuage(x, y, s, '#fff', 0.92)).join(''))
      + gauche(carton(100, 650, 1.5, -4) + carton(218, 662, 1.1, 7) + carton(120, 556, 1.1, 6))
      + haut(grappe(56, 78, 6, 0.46) + grappe(336, 96, 7, 0.46) + carton(336, 210, 0.5, 8) + oiseau(70, 200, 0.6) + nuage(46, 262, 0.6, '#fff', 0.7));
  }

  /* ---------- Télémétrie : la salle des tracés, le pouls du système sur papier millimétré ---------- */
  function traces() {
    const h = des(139), V = '#52ffa0';
    const pouls = (x, y, l, s = 1) => { let d = `M${x} ${y}`; for (let u = 0; u < l; u += 150 * s) d += `h${48 * s}l${12 * s} ${-14 * s}l${12 * s} ${14 * s}h${12 * s}l${14 * s} ${-74 * s}l${16 * s} ${112 * s}l${12 * s} ${-38 * s}h${24 * s}`; return L(d, V, 11 * s, 'opacity=".16"') + L(d, V, 3.5 * s); };
    const ecran = (x, y, w, t, corps) => G(x, y, R(-10, -10, w + 20, t + 20, '#c9d4ea', `rx="14" ${ct()}`) + R(0, 0, w, t, '#062016', 'rx="6"') + corps);
    const barres = (n, t) => fois(n, (i) => { const v = 14 + h() * (t - 30); return R(12 + i * 18, t - 8 - v, 11, v, i === n - 2 ? '#ff5c7a' : V, 'rx="2"'); });
    const grille = L(fois(33, (i) => `M${i * 50} 0v640`) + fois(13, (i) => `M0 ${i * 50 + 10}h1600`), V, 1, 'opacity=".07"') + L(fois(9, (i) => `M${i * 200} 0v640`) + fois(4, (i) => `M0 ${i * 200 + 10}h1600`), V, 1.5, 'opacity=".14"');
    const antenne = (x, y, s) => G(x, y, L('M0 0L-30 110M0 0L30 110M-20 74H20', '#c9d4ea', 8) + F('M-58-40Q-40 30 40 24Q10-4-58-40z', '#dfe6f2', ct()) + L('M-8 0L30-40', '#c9d4ea', 6) + rond(32, -42, 9, V) + L('M50-66q24 20 16 52M64-84q40 32 28 84', V, 5, 'opacity=".6"'), s);
    return ciel(grille + pouls(990, 110, 650) + pouls(-40, 420, 480) + pouls(1120, 470, 500, 0.7) + ecran(1150, 190, 160, 100, barres(8, 100)) + ecran(1370, 250, 130, 90, pouls(6, 52, 120, 0.4)) + ecran(240, 490, 150, 90, barres(7, 90)) + antenne(330, 430, 0.8))
      + sol(R(0, 168, 1600, 92, '#123028') + R(0, 162, 1600, 9, '#c9d4ea') + [[60, 180, 100], [270, 130, 80], [1220, 170, 100], [1430, 130, 86], [600, 110, 66], [880, 110, 66]].map(([x, w, t], i) => ecran(x, 160 - t - 12, w, t, i % 2 ? barres(Math.floor((w - 12) / 18), t) : pouls(4, t * 0.6, w - 20, 0.35))).join('')
        + L('M160 176q40 70 150 60t170 14M1300 176q-30 66-160 60t-150 14M640 176q60 50 160 40t110-40', V, 4, 'opacity=".45"'))
      + gauche(antenne(130, 560, 1.4)) + droite(ecran(170, 520, 190, 130, pouls(8, 76, 170, 0.6)))
      + haut(pouls(-10, 60, 130, 0.5) + pouls(276, 200, 130, 0.5) + ecran(300, 40, 74, 62, barres(3, 62)) + antenne(54, 180, 0.6));
  }

  /* ---------- Monitoring : la salle de contrôle, le mur d'écrans et le gyrophare ---------- */
  function controle() {
    const h = des(149);
    const courbe = (w, t, c) => { let d = `M8 ${(t * 0.7).toFixed(0)}`; for (let x = 24; x < w - 4; x += 16) d += `L${x} ${(t * 0.25 + h() * t * 0.55).toFixed(0)}`; return L(d, c, 4); };
    const camembert = (w, t) => rond(w / 2, t / 2, t * 0.32, '#4be3df') + F(`M${w / 2} ${t / 2}V${t * 0.18}A${t * 0.32} ${t * 0.32} 0 0 1 ${w / 2 + t * 0.3} ${t * 0.6}z`, '#ffc83d');
    const ecran = (x, y, w, t, genre) => G(x, y, R(-8, -8, w + 16, t + 16, '#3a4a7a', `rx="10" ${ct()}`) + R(0, 0, w, t, genre === 3 ? '#3a0a18' : '#0a1230', 'rx="4"')
      + (genre === 0 ? courbe(w, t, '#52e28a') : genre === 1 ? fois(Math.floor((w - 10) / 20), (i) => { const v = 8 + h() * (t - 22); return R(10 + i * 20, t - 6 - v, 12, v, '#4be3df', 'rx="2"'); }) : genre === 2 ? camembert(w, t) : courbe(w, t, '#ff5c7a') + T(w / 2, t * 0.42, '!', (t * 0.44).toFixed(0), '#ff5c7a')));
    const gyro = (x, y, s) => G(x, y, rond(0, -20, 90, '#ff2f55', 'opacity=".14"') + F('M-100-40L-34-26L-100-4zM100-40L34-26L100-4z', '#ff5c7a', 'opacity=".4"') + F('M-34 10V-26a34 34 0 0 1 68 0V10z', '#ff4d6a', ct()) + R(-48, 8, 96, 22, '#c9d4ea', `rx="6" ${ct()}`) + L('M-16-30q4-16 18-18', '#fff', 6), s);
    return ciel(ecran(1060, 120, 170, 100, 0) + ecran(1260, 90, 220, 130, 3) + ecran(1250, 250, 140, 90, 2) + ecran(1420, 250, 150, 90, 1) + ecran(1150, 370, 200, 110, 1) + ecran(1380, 370, 170, 110, 0) + ecran(180, 340, 190, 110, 1) + ecran(400, 360, 120, 90, 2) + ecran(170, 480, 150, 100, 0) + ecran(340, 470, 190, 110, 0) + gyro(1500, 60, 0.6))
      + sol(F('M40 150H1560L1620 260H-20z', '#1c2750') + R(40, 142, 1520, 12, '#4a5a8a', 'rx="5"') + fois(38, (i) => rond(80 + i * 39, 178 + (i % 3) * 8, 8, ['#52e28a', '#ffc83d', '#ff5c7a', '#4be3df', '#3a4a7a', '#3a4a7a'][Math.floor(h() * 6)], ct(2.5))) + [150, 390, 1160, 1400].map((x) => R(x, 208, 150, 28, '#0a1230', `rx="8" ${ct(3)}`) + fois(7, (i) => R(x + 12 + i * 19, 215, 13, 13, '#c9d4ea', 'rx="2" opacity=".7"'))).join('')
        + G(800, 170, R(-56, -30, 112, 110, '#7c4bd1', `rx="30" ${ct(6)}`) + R(-7, 70, 14, 30, '#c9b8f2')))
      + gauche(gyro(130, 520, 1.3) + ecran(66, 576, 128, 90, 3))
      + haut(ecran(16, 40, 84, 58, 0) + ecran(18, 140, 84, 58, 1) + ecran(292, 40, 84, 58, 3) + ecran(292, 142, 84, 58, 2) + gyro(56, 252, 0.36));
  }

  /* ---------- Diagnostic : la salle des serveurs, câbles emmêlés et empreintes de pattes ---------- */
  function serveurs() {
    const h = des(151), C = ['#4be3df', '#ff6fc8', '#ffd96b', '#52e28a'];
    const baie = (x, y, n) => R(x - 8, y - 8, 136, n * 40 + 16, '#14102a', `rx="8" stroke="#4a3a7a" stroke-width="6"`) + fois(n, (i) => R(x, y + i * 40, 120, 32, '#2a2450', 'rx="4"') + R(x + 8, y + 12 + i * 40, 52, 6, '#0a0818', 'rx="3"') + fois(3, (j) => rond(x + 76 + j * 15, y + 16 + i * 40, 4.5, h() > 0.3 ? C[Math.floor(h() * 4)] : '#0a0818')) + (h() > 0.85 ? rond(x + 76, y + 16 + i * 40, 14, '#ff5c7a', 'opacity=".3"') + rond(x + 76, y + 16 + i * 40, 5, '#ff5c7a') : ''));
    const cable = (d, c) => L(d, ENCRE, 13) + L(d, c, 7);
    const patte = (x, y, a, s = 1) => G(x, y, `<ellipse cy="8" rx="15" ry="12" fill="#c59bff"/>` + [[-17, -8], [-6, -18], [8, -18], [19, -7]].map(([u, v]) => rond(u, v, 6.5, '#c59bff')).join(''), s, a, 'opacity=".75"');
    const piste = (pts) => pts.map(([x, y, a], i) => patte(x + (i % 2 ? 14 : -14), y, a, 0.9)).join('');
    const pelote = (x, y, s) => G(x, y, rond(0, 0, 46, '#ff6fc8', ct()) + L('M-40-18Q0 10 40-14M-44 8Q-4 40 38 22M-20-42Q8 0-6 45M16-43Q40-6 24 39', '#a72d70', 5) + L('M36 28q30 26 74 14t80 10', '#ff6fc8', 7), s);
    return ciel(baie(180, 330, 8) + baie(340, 390, 7) + baie(1150, 300, 9) + baie(1310, 250, 10) + baie(1470, 330, 8) + cable('M1090-10C1080 150 1200 90 1230 200S1180 300 1210 300', C[0]) + cable('M1200-10C1260 130 1330 60 1370 150S1400 220 1370 250', C[1]) + cable('M1470-10C1430 90 1540 130 1500 220S1540 300 1530 330', C[2]) + cable('M960-10C990 70 1100 40 1130 120S1310 130 1290 300', C[3]) + cable('M240-10C260 110 180 180 240 240S230 300 240 330', C[2])
        + piste([[1010, 330, 20], [1040, 280, 26], [1060, 226, 16], [1090, 180, 30], [1110, 126, 22], [540, 560, 60], [590, 530, 66]]))
      + sol(R(0, 190, 1600, 70, '#1a1636') + fois(17, (i) => L(`M${i * 100} 190l${(i - 8) * 12} 70`, '#4a3a7a', 3)) + L('M0 190H1600M-20 226H1620', '#4a3a7a', 3) + cable('M-20 200C200 260 330 150 520 220S760 260 880 206', C[0]) + cable('M440 262C560 150 760 190 930 232S1200 150 1400 226S1580 190 1640 210', C[1]) + cable('M700 262C820 180 1000 262 1100 214S1300 262 1480 250', C[2]) + pelote(800, 180, 0.8) + piste([[320, 226, 80], [370, 214, 96], [420, 224, 84], [1190, 230, -80], [1240, 218, -96]]))
      + gauche(pelote(100, 640, 1.15) + piste([[250, 690, 20], [262, 630, 12], [250, 572, -6]]))
      + haut(baie(-20, 70, 4) + baie(290, 90, 4) + cable('M60-10C70 30 20 30 40 62', C[1]) + cable('M350-10C340 40 390 50 350 82', C[0]) + patte(132, 240, -30, 0.6) + patte(106, 270, -18, 0.6) + pelote(338, 272, 0.4));
  }

  /* ---------- Injection et menaces : sous les remparts de Troie, torches, boucliers et frise ---------- */
  function troie() {
    const h = des(157), PIERRE = '#8a5a6a';
    const rempart = (x, y, l) => { let s = R(x, y, l, 700 - y, PIERRE); for (let i = 0; i < l; i += 62) s += R(x + i, y - 28, 38, 30, PIERRE); for (let j = 0; j < (660 - y) / 36; j++) for (let i = (j % 2) * 40; i < l - 60; i += 80) s += R(x + i + 4, y + 8 + j * 36, 72, 28, h() > 0.5 ? '#7a4a5c' : '#966476', 'rx="4"'); return s; };
    const torche = (x, y, s) => G(x, y, lueur('tro-' + Math.round(x) + '-' + Math.round(y), 0, -40, 110, 110, '#ffb03b', 0.55) + F('M-10 0H10L6 70H-6z', '#7a4630', ct(4)) + R(-18, -8, 36, 14, '#c98a26', `rx="4" ${ct(3)}`) + F('M0-76C26-46 30-16 0-8C-30-16-22-40-8-48C-10-34 2-32 4-42C8-54 0-66 0-76z', '#ff7a3d') + F('M0-40C12-28 10-14 0-10C-12-14-10-28 0-40z', '#ffe45c'), s);
    const bouclier = (x, y, s, c) => G(x, y, L('M-70 70L70-70M70 70L-70-70', '#c9b8f2', 9) + F('M-70-70l22 6-16 16zM70-70l-22 6 16 16z', '#dfe6f2') + rond(0, 0, 54, '#c98a26', ct(6)) + rond(0, 0, 38, c, ct(4)) + rond(0, 0, 12, '#ffd96b', ct(3)), s);
    const grecque = (y) => L('M-10 ' + (y + 26) + fois(34, () => 'h36v-26h-24v14h12v-7M0 0').replace(/M0 0/g, 'm0 19h24'), '#ffc83d', 5, 'opacity=".75"');
    const frise = (y, x0, n) => fois(n, (i) => L(`M${x0 + i * 48} ${y + 30}h38v-30h-28v18h15v-7`, '#ffc83d', 5, 'opacity=".7"'));
    const chapiteau = (x, y) => R(x - 26, y, 52, 700 - y, '#e8cfc0') + fois(3, (i) => R(x - 17 + i * 15, y + 8, 5, 700 - y, '#b8948a')) + R(x - 40, y - 20, 80, 20, '#fff0e0', ct(4)) + rond(x - 36, y - 2, 14, '#fff0e0', ct(4)) + rond(x + 36, y - 2, 14, '#fff0e0', ct(4));
    return ciel(etoiles(h, 90, 320) + rond(1090, 130, 40, '#ffe9c0') + rond(1108, 118, 34, '#251443') + frise(12, 900, 15) + rempart(1190, 330, 460) + rempart(-40, 420, 470) + chapiteau(1130, 300) + torche(1270, 240, 1) + torche(1480, 240, 1) + torche(340, 360, 0.9) + bouclier(1380, 440, 0.9, '#b8213f') + bouclier(200, 520, 0.8, '#2a6a8a'))
      + sol(F('M0 170Q400 130 800 176T1600 160V260H0z', '#a8693f') + F('M0 220Q500 184 1000 226T1600 214V260H0z', '#7a4630') + [[90, 170, 90, 44], [186, 190, 60, 30], [1390, 166, 96, 48], [1494, 188, 70, 34]].map(([x, y, w, t]) => R(x, y, w, t, '#966476', `rx="6" ${ct(4)}`)).join('') + torche(560, 150, 0.75) + torche(1040, 150, 0.75) + bouclier(680, 210, 0.45, '#b8213f') + bouclier(920, 212, 0.45, '#2a6a8a')
        + fois(5, (i) => L(`M${740 + i * 30} 232l${(i - 2) * 6}-70`, '#c9b8f2', 5) + F(`M${740 + i * 30 + (i - 2) * 6} ${146}l-7 18h14z`, '#dfe6f2')))
      + gauche(chapiteau(86, 480) + torche(190, 590, 1.35))
      + haut(torche(46, 120, 0.7) + torche(344, 120, 0.7) + bouclier(54, 226, 0.4, '#b8213f') + bouclier(338, 226, 0.4, '#2a6a8a') + frise(6, -4, 3) + frise(6, 260, 3));
  }

  Object.assign(DECORS, {
    latence: { art: attente, gens: [], fond: 'linear-gradient(#1f1428,#442a44 46%,#6c4050 76%,#221420)' },
    cout: { art: tirelire, gens: [], fond: 'linear-gradient(#240c30,#4e164a 46%,#86305e 76%,#260c22)' },
    'mcp-production': { art: pont, gens: [['gardien', 'Le gardien']], fond: 'linear-gradient(#171648,#4e2664 38%,#b4485a 66%,#e08c58 80%,#1c2458)' },
    evals: { art: tir, gens: [], fond: 'linear-gradient(#10283a,#1f4a48 44%,#5c7c48 76%,#1a2a18)' },
    'juge-llm': { art: tribunal, gens: [['juge', 'Le juge']], fond: 'linear-gradient(#1e0e0e,#3e1e16 46%,#5c321c 76%,#1a0c0a)' },
    experiences: { art: ring, gens: [], fond: 'linear-gradient(#0a0716,#260a2a 46%,#4e0e2c 72%,#11060f)' },
    changements: { art: chantier, gens: [], fond: 'linear-gradient(#232450,#5a4064 40%,#b46c54 72%,#dca868 85%,#3a2418)' },
    'migration-modele': { art: demenagement, gens: [], fond: 'linear-gradient(#233e8a,#5676c4 42%,#a894d0 70%,#dcb0b4 85%,#4a3064)' },
    telemetrie: { art: traces, gens: [], fond: 'linear-gradient(#03110d,#08261d 46%,#0e3426 76%,#020d09)' },
    monitoring: { art: controle, gens: [], fond: 'linear-gradient(#060a18,#0e1736 46%,#18264a 76%,#060a14)' },
    diagnostic: { art: serveurs, gens: [], fond: 'linear-gradient(#120a22,#201238 46%,#1a2646 76%,#090712)' },
    'injection-menaces': { art: troie, gens: [], fond: 'linear-gradient(#110a2a,#301644 44%,#66323c 72%,#b06c3c 85%,#2a1410)' },
  });
})();
