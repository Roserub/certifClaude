/* Les décors de « Sécurité et gouvernance », « Communiquer et passer la main » et « Claude Code à l'échelle » : chacun rappelle le bâtiment de sa leçon. Rien n'y bouge. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, faisceau, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const ct = (e = 5) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const nuage = (x, y, s, c = '#fff', o = 0.8) => G(x, y, F('M-80 20a34 34 0 0 1 26-48a46 46 0 0 1 84-8a36 36 0 0 1 50 56z', c), s, 0, `opacity="${o}"`);
  const coche = (x, y, s, c = '#52e28a') => G(x, y, rond(0, 0, 40, c, ct()) + L('M-17 2l12 13 23-27', '#fff3dc', 10), s);
  const engrenage = (x, y, r, c, n = 10) => G(x, y, fois(n, (i) => G(0, 0, R(-r * 0.14, -r * 1.24, r * 0.28, r * 0.4, c, 'rx="3"'), 1, (i * 360) / n)) + rond(0, 0, r, c) + rond(0, 0, r * 0.4, ENCRE, 'opacity=".6"'));
  const sceau = (x, y, s, c = '#b8213f') => G(x, y, F('M-18 26l-14 60 20-14 12 20 8-60zM18 26l14 60-20-14-12 20-8-60z', c) + fois(14, (i) => G(0, 0, rond(0, -40, 13, c), 1, (i * 360) / 14)) + rond(0, 0, 42, c) + rond(0, 0, 28, 'none', 'stroke="#ffd96b" stroke-width="5"') + L('M-13 1l9 10 17-20', '#ffd96b', 7), s);

  /* ---------- Garde-fous : le bowling aux néons, les bumpers qui gardent la boule sur la piste ---------- */
  function bowling() {
    const h = des(163), C = ['#ff6fc8', '#4be3df', '#ffd96b', '#c59bff'];
    const quille = (x, y, s, a = 0) => G(x, y, F('M-13-62C-13-86 13-86 13-62C13-46 7-40 7-30C7-14 30 2 30 34C30 56 18 68 12 74H-12C-18 68-30 56-30 34C-30 2-7-14-7-30C-7-40-13-46-13-62z', '#fff3dc', ct(4.5)) + L('M-8-36h16M-9-26h18', '#e2364f', 6), s, a);
    const boule = (x, y, r, c) => rond(x, y, r, c, ct(4.5)) + rond(x - r * 0.18, y - r * 0.38, r * 0.13, ENCRE) + rond(x + r * 0.22, y - r * 0.28, r * 0.13, ENCRE) + rond(x, y - r * 0.02, r * 0.13, ENCRE) + rond(x - r * 0.45, y - r * 0.3, r * 0.14, '#fff', 'opacity=".5"');
    const neon = (d, c) => L(d, c, 18, 'opacity=".2"') + L(d, c, 6);
    const etoile = (x, y, r, c) => neon(`M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z`, c);
    const casier = (x, y) => fois(3, (j) => R(x - 20, y + j * 74 + 30, 210, 10, '#c9b8f2', 'rx="4"') + fois(3, (i) => boule(x + 12 + i * 68, y + j * 74, 30, C[(i + j) % 4])));
    return ciel(fois(60, () => rond(h() * 1600, h() * 640, 2 + h() * 7, C[Math.floor(h() * 4)], 'opacity=".2"')) + neon('M1060 190L1180 70L1300 190', '#4be3df') + neon('M1060 240L1180 120L1300 240', '#ff6fc8') + quille(1370, 160, 1.3, -14) + quille(1450, 140, 1.3) + quille(1530, 160, 1.3, 14) + boule(1250, 330, 58, '#ff6fc8') + neon('M1120 330h60M1100 360h80M1130 300h40', '#ff6fc8') + etoile(1110, 450, 34, '#ffd96b') + etoile(1500, 320, 22, '#4be3df') + etoile(240, 380, 30, '#ffd96b') + casier(190, 420) + casier(1330, 420))
      + sol(F('M0 100H1600V260H0z', '#1a0c30') + [[-1, 0], [0, 0], [1, 0]].map(([k]) => F(`M${800 + k * 300 - 70} 100h140l${k * 130 + 66} 160h-${272}z`, '#d8a868') + fois(3, (i) => L(`M${800 + k * 300 + (i - 1) * 30} 108L${800 + k * 430 + (i - 1) * 62} 260`, '#a8733a', 2)) + neon(`M${800 + k * 300 - 82} 100L${800 + k * 430 - 152} 260M${800 + k * 300 + 82} 100L${800 + k * 430 + 152} 260`, '#4be3df') + [-34, 0, 34].map((d) => quille(800 + k * 300 + d, 92, 0.42)).join('') + fois(3, (i) => F(`M${800 + k * 365 + (i - 1) * 34} ${178 - Math.abs(i - 1) * -10}l10 20h-20z`, '#e2364f'))).join('') + boule(800, 214, 28, '#ff6fc8') + boule(90, 220, 30, '#4be3df') + boule(1520, 224, 30, '#ffd96b'))
      + gauche(quille(110, 590, 1.9, -8) + quille(210, 610, 1.6, 10) + boule(190, 668, 44, '#c59bff')) + droite(quille(290, 590, 1.9, 10) + boule(190, 660, 50, '#4be3df'))
      + haut(quille(40, 90, 0.62, -12) + quille(78, 92, 0.62, 8) + boule(334, 74, 30, '#ff6fc8') + etoile(340, 190, 22, '#ffd96b') + etoile(54, 210, 16, '#4be3df') + neon('M290 240L336 196L382 240', '#4be3df'));
  }

  /* ---------- Humain dans la boucle : la boucle qui s'arrête pour demander, les gros boutons oui et stop ---------- */
  function boucle() {
    const h = des(167);
    const fleche = (x, y, r, s = 1) => G(x, y, L(`M${r} 0A${r} ${r} 0 1 1 ${r * 0.5} ${-r * 0.866}`, ENCRE, 40) + L(`M${r} 0A${r} ${r} 0 1 1 ${r * 0.5} ${-r * 0.866}`, '#c9b8f2', 28) + F(`M${r * 0.28} ${-r * 1.02}L${r * 0.82} ${-r * 0.72}L${r * 0.3} ${-r * 0.5}z`, '#c9b8f2', ct()), s);
    const stop = (x, y, s) => G(x, y, rond(0, 0, 74, '#ff2f55', 'opacity=".18"') + F('M-22-52H22L52-22V22L22 52H-22L-52 22V-22z', '#e2364f', `stroke="#fff3dc" stroke-width="7" stroke-linejoin="round"`) + R(-22, -22, 13, 44, '#fff3dc', 'rx="4"') + R(9, -22, 13, 44, '#fff3dc', 'rx="4"'), s);
    const bouton = (x, y, s, c, clair) => G(x, y, R(-74, 16, 148, 46, '#3a4a7a', `rx="12" ${ct(6)}`) + F('M-52 18V-6C-52-44 52-44 52-6V18z', c, ct(6)) + `<ellipse cx="-14" cy="-18" rx="20" ry="9" fill="${clair}"/>`, s);
    const tampon = (x, y, a, s) => G(x, y, R(-16, -70, 32, 56, '#a8693f', `rx="12" ${ct()}`) + R(-48, -18, 96, 30, '#7a4630', `rx="9" ${ct()}`) + R(-48, 12, 96, 10, '#2f9f6f'), s, a);
    const feuille = (x, y, a, ok) => G(x, y, R(-46, -60, 92, 120, '#fff3dc', `rx="6" ${ct(4)}`) + fois(4, (i) => R(-32, -44 + i * 18, 44 + h() * 20, 7, '#8a6a9a', 'rx="3"')) + (ok ? coche(16, 32, 0.6) : rond(16, 32, 22, 'none', 'stroke="#8a6a9a" stroke-width="4" stroke-dasharray="7 7"')), 1, a);
    const voyants = (x, y, n) => R(x - 20, y - 20, n * 36 + 8, 40, '#14102a', `rx="18" ${ct()}`) + fois(n, (i) => rond(x + i * 36 + 4, y, 10, ['#52e28a', '#52e28a', '#ffc83d', '#3a3a6a'][Math.floor(h() * 4)]));
    return ciel(etoiles(h, 60, 300) + fleche(1300, 190, 108) + stop(1300, 190, 0.85) + coche(1180, 100, 0.9) + coche(1424, 250, 0.7) + fleche(280, 460, 70) + stop(280, 460, 0.55) + feuille(1160, 400, -9, true) + feuille(1300, 430, 5, true) + feuille(1440, 400, 11, false) + tampon(1470, 90, 24, 0.9) + voyants(1150, 540, 8) + voyants(190, 590, 7) + tampon(420, 350, -18, 0.75))
      + sol(F('M50 140H1550L1610 260H-10z', '#26305e') + R(50, 132, 1500, 13, '#5a6aa8', 'rx="5"') + fois(30, (i) => rond(100 + i * 48, 240, 7, ['#52e28a', '#ffc83d', '#4be3df', '#3a4a7a'][Math.floor(h() * 4)])) + bouton(180, 150, 0.9, '#52e28a', '#c9ffd8') + bouton(390, 158, 0.75, '#ffc83d', '#fff0b0') + bouton(1220, 158, 0.75, '#4be3df', '#d0fffc') + bouton(1420, 150, 0.9, '#e2364f', '#ffb0bc') + bouton(690, 166, 0.65, '#52e28a', '#c9ffd8') + bouton(910, 166, 0.65, '#e2364f', '#ffb0bc') + [540, 800, 1060].map((x, i) => L(`M${x} 214v-36`, '#c9b8f2', 9) + rond(x + (i - 1) * 8, 172, 13, '#ff6fc8', ct(4))).join(''))
      + gauche(bouton(130, 590, 1.5, '#e2364f', '#ffb0bc') + feuille(260, 670, 14, false)) + droite(bouton(270, 590, 1.5, '#52e28a', '#c9ffd8'))
      + haut(fleche(56, 90, 34) + stop(56, 90, 0.28) + coche(336, 70, 0.62) + tampon(338, 210, 16, 0.6) + feuille(52, 226, -10, true));
  }

  /* ---------- Risques : sous le chapiteau, le fil, les trapèzes, les pointes et le filet ---------- */
  function chapiteau() {
    const h = des(173);
    const trapeze = (x, y, c) => L(`M${x - 44} -10L${x - 44} ${y}M${x + 44} -10L${x + 44} ${y}`, '#fff3dc', 3) + R(x - 56, y - 7, 112, 14, c, `rx="7" ${ct(4)}`);
    const pointes = (x, y, n, s = 1) => G(x, y, fois(n, (i) => F(`M${i * 34} 0L${i * 34 + 15} -${(44 + h() * 26).toFixed(0)}L${i * 34 + 30} 0z`, '#dfe6f2', ct(3.5))), s);
    const mat = (x, y0) => R(x - 12, y0, 24, 720 - y0, '#c9b8f2', ct(4)) + R(x - 56, y0, 112, 16, '#ffc83d', `rx="6" ${ct(4)}`) + rond(x, y0 - 14, 14, '#ff6fc8', ct(4)) + fois(8, (i) => L(`M${x - 12} ${y0 + 50 + i * 44}h24`, '#e2364f', 7));
    const fanions = (x0, y0, x1, y1, creux, n) => L(`M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + creux} ${x1} ${y1}`, '#fff3dc', 3) + fois(n - 1, (k) => { const t = (k + 1) / n, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + creux) + t * t * y1; return F(`M${(x - 13).toFixed(0)} ${y.toFixed(0)}h26l-13 30z`, ['#ffc83d', '#4be3df', '#fff3dc', '#ff6fc8'][k % 4], ct(3)); });
    const toile = fois(13, (i) => F(`M800 -260L${-600 + i * 220} 640H${-490 + i * 220}z`, i % 2 ? '#fff3dc' : '#ff5c7a', 'opacity=".09"'));
    let mailles = ''; for (let x = -40; x < 1640; x += 46) mailles += `M${x} 170l60 56M${x + 60} 170l-60 56`;
    return ciel(`<defs>${faisceau('cp-f', '#fff3c0')}</defs>` + toile + F('M1330-20h60L1300 640H1040zM230-20h60L560 640H320z', 'url(#cp-f)') + trapeze(1440, 230, '#4be3df') + trapeze(1548, 320, '#ffc83d') + trapeze(1290, 390, '#ff6fc8') + L('M-20 470Q200 492 470 470M1140 450Q1360 476 1620 446', '#ffd96b', 6) + mat(180, 450) + mat(1440, 430) + fanions(-40, -20, 800, -40, 70, 20) + fanions(800, -40, 1640, -20, 70, 20))
      + sol(F('M0 150Q800 96 1600 150V260H0z', '#c98a4a') + F('M0 196Q800 150 1600 196V260H0z', '#a86a36') + L(mailles, '#fff3dc', 2.5, 'opacity=".55"') + L('M-20 170Q400 196 800 170T1620 170', '#ffc83d', 9) + pointes(520, 250, 4) + pointes(940, 250, 4) + pointes(50, 246, 5) + pointes(1380, 246, 5) + fois(14, (i) => R(i * 120, 238, 60, 22, '#e2364f')) + fois(14, (i) => R(i * 120 + 60, 238, 60, 22, '#fff3dc')))
      + gauche(L('M60 720V300M140 720V300' + fois(12, (i) => `M60 ${680 - i * 32}h80`), '#c9b8f2', 8) + R(36, 288, 130, 18, '#ffc83d', `rx="6" ${ct(4)}`)) + droite(rond(250, 606, 66, '#e2364f', ct(6)) + L('M190 580q60 34 120 0M196 640q54-26 108 0', '#fff3dc', 12) + F('M200 720l14-56h72l14 56z', '#4a78c9', ct()))
      + haut(trapeze(56, 96, '#4be3df') + trapeze(334, 134, '#ffc83d') + fanions(-20, 2, 200, -10, 36, 8) + fanions(200, -10, 410, 2, 36, 8) + pointes(12, 262, 3, 0.7) + pointes(310, 262, 3, 0.7));
  }

  /* ---------- Conformité : le greffe, classeurs, sceaux de cire et tampons « OK » ---------- */
  function greffe() {
    const h = des(179), C = ['#2f9f8f', '#b8213f', '#c98a26', '#4a6ab8', '#7c4bd1'];
    const rayons = (x, y, l, n) => fois(n, (j) => { let s = R(x - 10, y + j * 96 + 80, l + 20, 12, '#a8693f', 'rx="4"'); for (let u = x; u < x + l - 26; u += 34) { const c = C[Math.floor(h() * 5)]; s += R(u, y + j * 96, 30, 80, c, `rx="4" ${ct(3)}`) + R(u + 6, y + j * 96 + 12, 18, 22, '#fff3dc', 'rx="2"') + rond(u + 15, y + j * 96 + 62, 6, ENCRE); } return s; });
    const piece = (x, y, a, s = 1) => G(x, y, R(-52, -68, 104, 136, '#fff3dc', `rx="6" ${ct(4)}`) + fois(5, (i) => R(-36, -50 + i * 18, 46 + h() * 26, 7, '#8a6a9a', 'rx="3"')) + G(12, 32, rond(0, 0, 30, 'none', 'stroke="#e2364f" stroke-width="6"') + T(0, 9, 'OK', 25, '#e2364f'), 1, -16), s, a);
    const tampon = (x, y, s, a) => G(x, y, rond(0, -98, 30, '#a8693f', ct(6)) + R(-14, -80, 28, 52, '#a8693f', ct()) + R(-62, -34, 124, 42, '#7a4630', `rx="12" ${ct(6)}`) + R(-68, 6, 136, 18, '#b8213f', `rx="6" ${ct()}`), s, a);
    const dossiers = (x, y, n) => fois(n, (i) => G(x + h() * 18, y - i * 17, F('M-60 0V-14H-24L-16-6H60V0z', C[(i + 2) % 5], ct(3)) + R(-60, 0, 120, 14, C[(i + 2) % 5], `rx="3" ${ct(3)}`)));
    return ciel(rayons(180, 350, 240, 4) + rayons(1180, 380, 280, 3) + lueur('gr-a', 1300, 190, 280, 240, '#ffd96b', 0.25) + sceau(1310, 160, 1.6) + piece(1150, 260, -14) + piece(1470, 260, 12) + piece(1060, 340, 9, 0.6) + sceau(1460, 90, 0.55, '#2f7f6f'))
      + sol(R(0, 176, 1600, 84, '#4a3020') + R(0, 170, 1600, 10, '#c98a26') + fois(9, (i) => R(i * 190 + 20, 200, 150, 60, '#5a3a26', `rx="8" ${ct(3)}`) + R(i * 190 + 76, 214, 38, 12, '#c98a26', 'rx="4"')) + dossiers(110, 158, 5) + dossiers(1470, 158, 4) + tampon(600, 148, 0.65, -8) + tampon(1010, 148, 0.65, 10) + piece(800, 150, -5, 0.55) + R(660, 150, 70, 22, '#14102a', `rx="6" ${ct(3)}`) + R(870, 150, 70, 22, '#14102a', `rx="6" ${ct(3)}`) + dossiers(330, 158, 2))
      + gauche(tampon(140, 640, 1.5, -12) + piece(262, 666, 16, 0.75)) + droite(G(280, 600, R(-96, -130, 192, 260, '#4a5a6a', `rx="10" ${ct(7)}`) + fois(3, (i) => R(-80, -114 + i * 82, 160, 68, '#5a6a7a', `rx="7" ${ct(4)}`) + R(-30, -96 + i * 82, 60, 16, '#fff3dc', 'rx="3"') + R(-20, -70 + i * 82, 40, 9, '#c9d4ea', 'rx="4"'))))
      + haut(sceau(56, 76, 0.6) + piece(336, 88, 11, 0.6) + piece(54, 200, -10, 0.55) + tampon(338, 238, 0.5, 10));
  }

  /* ---------- Biais : la Toscane où tout penche, sauf le fil à plomb ---------- */
  function toscane() {
    const h = des(181);
    const cypres = (x, y, s) => G(x, y, R(-5, -4, 10, 22, '#4a2a18') + F('M0-150C30-110 28-40 16 0H-16C-28-40-30-110 0-150z', '#1f4a3a') + L('M0-130v110', '#2f6a4a', 5), s);
    const plomb = (x, y, y0 = -10) => L(`M${x} ${y0}V${y}`, '#fff3dc', 3) + F(`M${x - 14} ${y}h28l-14 40z`, '#ffc83d', ct(4)) + rond(x, y, 9, '#c98a26', ct(3));
    const balance = (x, y, s, a) => G(x, y, L('M0-40V90', '#fff3dc', 11) + F('M-44 104L0 74L44 104z', '#fff3dc', ct(4)) + G(0, -40, L('M-110 0H110', '#fff3dc', 10) + [-110, 110].map((u, i) => L(`M${u} 0l-36 ${i ? 56 : 96}M${u} 0l36 ${i ? 56 : 96}`, '#fff3dc', 3) + F(`M${u - 46} ${i ? 56 : 96}h92q-12 30-46 30t-46-30z`, i ? '#4be3df' : '#ff6fc8', ct(4))).join(''), 1, a) + rond(0, -40, 13, '#ffc83d', ct(4)), s);
    const rapporteur = (x, y, r) => G(x, y, F(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0z`, '#fff3dc', 'fill-opacity=".18" stroke="#fff3dc" stroke-width="5"') + fois(19, (i) => { const w = Math.PI + (i * Math.PI) / 18; return L(`M${(Math.cos(w) * r).toFixed(0)} ${(Math.sin(w) * r).toFixed(0)}L${(Math.cos(w) * r * (i % 3 ? 0.9 : 0.82)).toFixed(0)} ${(Math.sin(w) * r * (i % 3 ? 0.9 : 0.82)).toFixed(0)}`, '#fff3dc', 3); }) + L(`M0 0V${-r}`, '#fff3dc', 3, 'stroke-dasharray="9 8"') + L(`M0 0L${r * 0.26} ${-r * 0.97}`, '#ff5c7a', 6) + rond(0, 0, 8, '#ff5c7a'));
    return ciel(lueur('to-s', 420, 520, 300, 260, '#ffd98a', 0.45) + rond(420, 520, 64, '#ffe0a0') + nuage(1500, 300, 1.1, '#ffd0c0', 0.5) + nuage(260, 300, 0.9, '#ffd0c0', 0.3) + plomb(1090, 240) + plomb(1500, 190) + rapporteur(1300, 200, 120) + balance(1260, 380, 1, 14) + plomb(330, 470, 340))
      + sol(F('M0 130Q200 40 430 120T900 100T1300 130T1600 90V260H0z', '#8a6a3a') + F('M0 180Q300 110 640 180T1200 170T1600 190V260H0z', '#5a6a2a') + F('M0 226Q400 180 800 228T1600 220V260H0z', '#3a5020') + fois(16, (i) => L(`M${560 + i * 30} 260Q${640 + i * 24} 216 ${700 + i * 20} 200`, '#6a7a34', 5))
        + [[70, 178, 0.9], [110, 190, 0.7], [470, 170, 0.75], [1150, 164, 0.7], [1190, 180, 0.9], [1480, 176, 1], [1540, 196, 0.75]].map((a) => cypres(...a)).join('') + [[290, 152], [800, 168], [1350, 162]].map(([x, y]) => G(x, y, R(-40, -34, 80, 44, '#f0c890', ct(4)) + F('M-50-32L0-66L50-32z', '#c9573a', ct(4)) + R(-9, -16, 18, 26, '#5a2a1a') + R(16, -24, 13, 13, '#ffe9a8'), 1, x === 800 ? -6 : 0)).join(''))
      + gauche(cypres(86, 690, 2.2) + cypres(176, 704, 1.4)) + droite(balance(250, 580, 1.15, -13))
      + haut(plomb(40, 130) + rapporteur(332, 106, 52) + plomb(356, 150) + balance(56, 220, 0.4, 14) + cypres(358, 268, 0.5));
  }

  /* ---------- Exigences et SLA : le tableau des temps, barres de disponibilité et chronomètre ---------- */
  function chrono() {
    const h = des(191);
    const barres = (x, y, n, rouge) => R(x - 14, y - 16, n * 15 + 24, 78, '#0a1230', `rx="10" stroke="#4a5a9a" stroke-width="5"`) + fois(n, (i) => R(x + i * 15, y, 9, 46, i === rouge ? '#ff5c7a' : i === rouge + 7 ? '#ffc83d' : '#52e28a', 'rx="3"'));
    const montre = (x, y, s, a) => G(x, y, R(-14, -116, 28, 28, '#ffc83d', `rx="5" ${ct()}`) + L('M68-68l18-18', '#ffc83d', 18) + rond(0, 0, 92, '#ffc83d', ct(7)) + rond(0, 0, 74, '#fff3dc', ct(4)) + fois(12, (i) => G(0, 0, L('M0-62v9', ENCRE, 5), 1, i * 30)) + F(`M0 0L0 -60A60 60 0 0 1 ${(Math.sin((a * Math.PI) / 180) * 60).toFixed(0)} ${(-Math.cos((a * Math.PI) / 180) * 60).toFixed(0)}z`, '#52e28a', 'opacity=".4"') + G(0, 0, L('M0 10V-64', '#e2364f', 7), 1, a) + rond(0, 0, 9, ENCRE), s);
    const chiffres = (x, y, t, s, c = '#ffd96b') => G(x, y, R(-96, -48, 192, 92, '#05081a', `rx="12" stroke="#c9b8f2" stroke-width="7"`) + T(0, 20, t, 60, c), s);
    const bouclier = (x, y, s) => G(x, y, F('M0-70L60-48V6Q56 54 0 78Q-56 54-60 6V-48z', '#4a6ab8', `stroke="#fff3dc" stroke-width="7" stroke-linejoin="round"`) + L('M-24 2l17 18 32-38', '#fff3dc', 12), s);
    const courbe = (x, y, l) => { let d = `M${x} ${y}`; for (let u = 30; u <= l; u += 30) d += `L${x + u} ${(y - 20 + h() * 40).toFixed(0)}`; return L(`M${x} ${y - 46}h${l}`, '#ff5c7a', 4, 'stroke-dasharray="12 10"') + L(d, '#4be3df', 5); };
    return ciel(etoiles(h, 60, 300) + barres(1080, 90, 24, 9) + barres(1160, 200, 24, 17) + barres(1080, 310, 24, -20) + barres(190, 360, 16, 4) + barres(170, 470, 16, -20) + barres(1140, 520, 24, 2) + chiffres(1420, 420, '99,9', 0.8, '#52e28a') + courbe(180, 590, 270) + courbe(1180, 430, 130) + bouclier(1500, 100, 0.8))
      + sol(F('M0 150H1600V260H0z', '#182048') + R(0, 142, 1600, 12, '#c9b8f2', 'rx="4"') + fois(40, (i) => rond(20 + i * 40, 166, 5, i % 7 === 3 ? '#ffc83d' : '#52e28a')) + chiffres(320, 214, '99,99', 0.8) + chiffres(800, 214, '99,99', 0.8, '#52e28a') + chiffres(1280, 214, '00:43', 0.8, '#ff5c7a') + courbe(450, 226, 210) + courbe(940, 226, 210) + fois(6, (i) => R(40 + i * 22, 200 - i * 6, 14, 60 + i * 6, '#4be3df', 'opacity=".7"') + R(1440 + i * 22, 164 + i * 6, 14, 100, '#4be3df', 'opacity=".7"')))
      + gauche(montre(150, 570, 1.25, 124)) + droite(bouclier(260, 590, 1.6))
      + haut(montre(56, 100, 0.46, 110) + bouclier(334, 82, 0.52) + barres(16, 226, 6, 3) + barres(284, 226, 6, -20) + chiffres(332, 180, '99,9', 0.4, '#52e28a'));
  }

  /* ---------- ADR : le scriptorium, plumes, parchemins scellés et bougies ---------- */
  function scriptorium() {
    const h = des(193);
    const plume = (x, y, s, a, c = '#fff3dc') => G(x, y, F('M0 40C-46 0-40-90 24-150C58-92 50-20 8 40z', c, ct(4)) + L('M4 84L12-116', '#8a6a4a', 5) + L('M9-70l-28-18M8-40l-30-14M7-10l-26-12M10-80l26-22M9-48l30-24M8-18l28-22', '#c9a878', 3.5), s, a);
    const rouleau = (x, y, l, a, s = 1) => G(x, y, R(-40, 0, 80, l, '#f5e0b0', ct(4)) + fois(Math.floor((l - 30) / 22), (i) => R(-26, 18 + i * 22, 30 + h() * 24, 6, '#7a5a3a', 'rx="3"')) + [0, l].map((v) => R(-52, v - 11, 104, 22, '#e8c890', `rx="11" ${ct(4)}`) + rond(-52, v, 8, '#a8693f') + rond(52, v, 8, '#a8693f')).join(''), s, a);
    const bougie = (x, y, s) => G(x, y, lueur('sc-' + Math.round(x) + '-' + Math.round(y), 0, -70, 100, 100, '#ffd06a', 0.55) + R(-13, -44, 26, 74, '#fff3dc', `rx="5" ${ct(4)}`) + F('M-13-36q8 22 13 4t13 12v-22h-26z', '#fff8e8') + L('M0-44v-10', ENCRE, 3) + F('M0-92C16-70 14-54 0-52C-14-54-16-70 0-92z', '#ffb03b') + `<ellipse cy="32" rx="34" ry="10" fill="#c98a26" ${ct(4)}/>`, s);
    const fenetre = (x, y) => F(`M${x - 66} ${y + 230}V${y}Q${x - 66} ${y - 84} ${x} ${y - 100}Q${x + 66} ${y - 84} ${x + 66} ${y}V${y + 230}z`, '#2a3a6a', `stroke="#c9a878" stroke-width="12" stroke-linejoin="round"`) + L(`M${x} ${y - 98}V${y + 228}M${x - 64} ${y + 10}H${x + 64}M${x - 64} ${y + 96}H${x + 64}`, '#c9a878', 6) + rond(x + 26, y - 30, 17, '#fff3dc', 'opacity=".8"');
    const livres = (x, y, n) => fois(n, (i) => { const w = 84 + h() * 40; return G(x + h() * 16, y - i * 23, R(-w / 2, 0, w, 21, ['#8a2a3a', '#2f6a5a', '#7a5a2a', '#3a4a8a'][(i + n) % 4], `rx="4" ${ct(3)}`) + R(-w / 2 + 10, 7, w - 30, 6, '#ffd96b', 'opacity=".7"')); });
    const encrier = (x, y, s) => G(x, y, R(-34, -44, 68, 48, '#2b1a6a', `rx="12" ${ct()}`) + R(-18, -60, 36, 18, '#c98a26', `rx="4" ${ct(4)}`), s);
    return ciel(fenetre(1290, 330) + fenetre(300, 420) + rouleau(1090, 60, 170, -9, 0.85) + rouleau(1480, 120, 220, 8) + rouleau(220, 330, 130, 10, 0.7) + plume(1240, 140, 0.9, 34) + plume(1360, 90, 0.6, -22, '#f0d8a8') + plume(430, 330, 0.7, -40) + sceau(1380, 240, 0.75) + sceau(1140, 320, 0.5) + bougie(1180, 520, 0.9) + bougie(1440, 500, 1))
      + sol(R(0, 176, 1600, 84, '#5a3a20') + R(0, 172, 1600, 8, '#a8693f') + fois(9, (i) => L(`M${i * 200 + 50} ${208 + (i % 2) * 26}h${60 + i * 9}`, '#3a2414', 5)) + livres(110, 154, 5) + livres(1480, 154, 6) + livres(560, 160, 2) + rouleau(1090, 150, 80, 78, 0.8) + encrier(420, 168, 0.9) + plume(420, 92, 0.6, 24) + bougie(800, 148, 0.75) + encrier(1300, 170, 0.75) + sceau(660, 196, 0.35))
      + gauche(G(150, 650, R(-70, -76, 140, 106, '#2b1a6a', `rx="24" ${ct(7)}`) + R(-36, -104, 72, 34, '#c98a26', `rx="6" ${ct()}`) + R(-44, -44, 88, 40, '#f5e0b0', 'rx="6"')) + plume(150, 520, 1.5, 22)) + droite(L('M280 720V520', '#c98a26', 14) + bougie(280, 500, 1.35))
      + haut(plume(52, 118, 0.6, -22) + rouleau(338, 36, 100, 8, 0.6) + bougie(58, 232, 0.55) + bougie(332, 232, 0.55) + sceau(346, 150, 0.36));
  }

  /* ---------- Passer la main : le relais au stade, le témoin qui change de main ---------- */
  function relais() {
    const h = des(197);
    const projecteurs = (x, y, s) => G(x, y, L('M0 40V640', '#241c48', 14) + R(-66, -40, 132, 84, '#241c48', `rx="10" ${ct()}`) + fois(3, (i) => fois(2, (j) => rond(-40 + i * 40, -18 + j * 38, 14, '#fff3dc') + rond(-40 + i * 40, -18 + j * 38, 26, '#fff3dc', 'opacity=".16"'))), s);
    const main = (x, y, s, sens, c, manche) => `<g transform="translate(${x} ${y}) scale(${s * sens} ${s})">${R(-190, -36, 110, 76, manche, `rx="16" ${ct(6)}`)}${F('M-90-34C-50-46 0-40 28-30C44-26 44-8 26-8L-4-10L34 2C50 8 44 28 26 24L-6 16L24 30C36 38 26 52 10 46L-34 32C-56 46-76 40-90 34z', c, ct(5.5))}</g>`;
    const temoin = (x, y, s, a) => G(x, y, R(-96, -17, 192, 34, '#ffc83d', `rx="17" ${ct(6)}`) + R(-50, -17, 14, 34, '#e2364f') + R(36, -17, 14, 34, '#e2364f'), s, a);
    const damier = (x, y, col, lig, t) => fois(col, (i) => fois(lig, (j) => R(x + i * t, y + j * t, t, t, (i + j) % 2 ? '#14102a' : '#fff3dc')));
    const haie = (x, y, s) => G(x, y, L('M-50 60V-20M50 60V-20M-66 60h32M34 60h32', '#c9b8f2', 9) + R(-66, -34, 132, 24, '#fff3dc', `rx="5" ${ct(4)}`) + fois(3, (i) => R(-54 + i * 44, -34, 20, 24, '#e2364f')), s);
    return ciel(etoiles(h, 40, 260) + projecteurs(1470, 70, 0.9) + projecteurs(190, 330, 0.8) + main(1150, 190, 0.9, 1, '#f7c7a3', '#4a78c9') + temoin(1230, 186, 1, -8) + main(1330, 176, 0.9, -1, '#8d5a3b', '#e2364f') + fois(46, (i) => R(i % 2 ? 1040 + h() * 520 : 150 + h() * 300, i % 2 ? 40 + h() * 420 : 340 + h() * 260, 11, 6, ['#ffc83d', '#ff6fc8', '#4be3df', '#fff3dc'][i % 4], `rx="2" opacity=".75"`)) + L('M-20 520Q230 556 480 520', '#fff3dc', 4) + damier(380, 520, 4, 3, 16))
      + sol(F('M0 90H1600V260H0z', '#c9573a') + [90, 128, 174, 230].map((y) => L(`M-20 ${y}H1620`, '#fff3dc', 5)).join('') + damier(760, 92, 5, 10, 17) + haie(300, 150, 0.85) + haie(1330, 188, 1) + haie(140, 214, 1.1) + temoin(560, 206, 0.6, 12) + temoin(1060, 152, 0.5, -10) + fois(4, (i) => T(640, 122 + i * 44, String(i + 1), 26, '#fff3dc', 'opacity=".7"')))
      + gauche(haie(150, 640, 1.6)) + droite(L('M300 720V420', '#c9b8f2', 11) + damier(176, 420, 6, 4, 20))
      + haut(projecteurs(44, 60, 0.4) + projecteurs(346, 60, 0.4) + main(54, 220, 0.44, 1, '#f7c7a3', '#4a78c9') + temoin(82, 219, 0.4, -8) + main(346, 214, 0.44, -1, '#8d5a3b', '#e2364f') + temoin(318, 213, 0.4, 8));
  }

  /* ---------- Configuration d'entreprise : les tours de verre, les rouages et l'arbre des réglages ---------- */
  function siege() {
    const h = des(199);
    const tourVerre = (x, y, w, c) => { let s = R(x, y, w, 700 - y, c, ct(4)) + R(x + w * 0.2, y - 20, w * 0.6, 22, c, ct(4)); for (let j = y + 18; j < 640; j += 30) for (let i = x + 12; i < x + w - 22; i += 28) s += R(i, j, 16, 18, h() > 0.7 ? '#ffe9a8' : '#a8c8ff', h() > 0.7 ? 'rx="2"' : 'rx="2" opacity=".22"'); return s; };
    const drapeau = (x, y, c) => L(`M${x} ${y}v-96`, '#c9b8f2', 7) + F(`M${x} ${y - 96}q26-14 52 0t52 0v46q-26 14-52 0t-52 0z`, c, ct(4));
    const noeud = (x, y, c, n) => R(x - 46, y - 24, 92, 48, c, `rx="10" ${ct()}`) + fois(n, (i) => rond(x - (n - 1) * 11 + i * 22, y, 7, '#fff3dc'));
    const arbre = (x, y, s) => G(x, y, L('M0 24V60M-110 60H110M-110 60V90M110 60V90M-110 138v30M-170 168H-50M-170 168v24M-50 168v24M110 138v30M50 168H170M50 168v24M170 168v24', '#c9d4ea', 5) + noeud(0, 0, '#e2364f', 3) + noeud(-110, 114, '#c98a26', 2) + noeud(110, 114, '#c98a26', 2) + [-170, -50, 50, 170].map((u) => noeud(u, 216, '#2f9f8f', 1)).join(''), s);
    return ciel(etoiles(h, 60, 280) + tourVerre(170, 380, 110, '#1f3a6a') + tourVerre(292, 450, 90, '#2a4a7a') + tourVerre(40, 470, 100, '#183058') + tourVerre(1180, 400, 100, '#2a4a7a') + tourVerre(1292, 340, 130, '#1f3a6a') + tourVerre(1436, 430, 100, '#183058') + arbre(1340, 186, 0.8) + engrenage(1120, 340, 54, '#7c9ad8') + engrenage(1196, 396, 34, '#c9b8f2', 8) + engrenage(420, 350, 40, '#7c9ad8') + drapeau(1360, 340, '#ffc83d'))
      + sol(R(0, 176, 1600, 84, '#243660') + R(0, 172, 1600, 8, '#c9d4ea') + fois(17, (i) => L(`M${i * 100} 180l${(i - 8) * 12} 80`, '#3a528a', 3)) + engrenage(90, 176, 62, '#7c9ad8', 12) + engrenage(180, 220, 36, '#c9b8f2', 8) + engrenage(1500, 180, 66, '#7c9ad8', 12) + engrenage(1410, 222, 34, '#c9b8f2', 8) + engrenage(800, 188, 40, '#ffc83d') + engrenage(862, 220, 26, '#c9d4ea', 8) + drapeau(620, 178, '#4be3df') + drapeau(980, 178, '#ff6fc8'))
      + gauche(engrenage(120, 580, 86, '#5a7ac8', 14) + engrenage(240, 664, 50, '#c9b8f2', 9)) + droite(drapeau(260, 660, '#e2364f') + engrenage(260, 690, 44, '#7c9ad8'))
      + haut(arbre(332, 22, 0.28) + engrenage(52, 74, 34, '#7c9ad8') + engrenage(94, 112, 20, '#c9b8f2', 8) + tourVerre(0, 190, 56, '#1f3a6a') + tourVerre(330, 180, 60, '#2a4a7a'));
  }

  /* ---------- Plugins et distribution : l'entrepôt, tapis roulants, colis et pièces qui s'emboîtent ---------- */
  function entrepot() {
    const h = des(211), C = ['#ff6f9f', '#4be3df', '#ffd96b', '#c59bff', '#ff9f45'];
    const colis = (x, y, w, c) => R(x - w / 2, y - w, w, w, c, `rx="6" ${ct(4.5)}`) + R(x - w * 0.09, y - w, w * 0.18, w, '#fff3dc') + R(x - w / 2, y - w * 0.6, w, w * 0.18, '#fff3dc') + F(`M${x} ${y - w}c-${w * 0.34}-${w * 0.36}-${w * 0.34} 0 0 0c${w * 0.34}-${w * 0.36} ${w * 0.34} 0 0 0z`, '#fff3dc', ct(3));
    const tapis = (x0, x1, y) => R(x0, y, x1 - x0, 30, '#2a2040', `rx="15" ${ct()}`) + fois(Math.floor((x1 - x0) / 44), (i) => rond(x0 + 22 + i * 44, y + 15, 9, '#c9b8f2')) + R(x0 + 40, y + 30, 14, 60, '#4a3a6a') + R(x1 - 54, y + 30, 14, 60, '#4a3a6a');
    const puzzle = (x, y, s, a, c) => G(x, y, F('M-40-40H-12C-22-66 22-66 12-40H40V-12C66-22 66 22 40 12V40H12C22 14-22 14-12 40H-40V12C-14 22-14-22-40-12z', c, ct()), s, a);
    const pince = (x, y, corps) => L(`M${x} -10V${y}`, '#c9b8f2', 11) + R(x - 30, y, 60, 22, '#ffc83d', `rx="7" ${ct(4)}`) + L(`M${x - 24} ${y + 22}q-18 28 4 46M${x + 24} ${y + 22}q18 28-4 46`, '#ffc83d', 10) + corps;
    const drone = (x, y, s) => G(x, y, L('M-64-18H64M-64-18v-12M64-18v-12', '#c9b8f2', 7) + `<ellipse cx="-64" cy="-32" rx="34" ry="6" fill="#dfe6f2" opacity=".7"/><ellipse cx="64" cy="-32" rx="34" ry="6" fill="#dfe6f2" opacity=".7"/>` + R(-30, -32, 60, 30, '#7c4bd1', `rx="14" ${ct(4)}`) + rond(0, -17, 7, '#4be3df') + L('M-14-2L-20 20M14-2L20 20', '#c9b8f2', 4) + colis(0, 68, 48, '#c98a5a'), s);
    return ciel(L(fois(9, (i) => `M${i * 200} -10v60l100 40 100-40v-60`), '#ffffff', 5, 'opacity=".07"') + pince(1510, 170, colis(1510, 292, 70, '#ff6f9f')) + drone(1360, 240, 1.1) + puzzle(1240, 340, 0.9, 14, '#c59bff') + puzzle(1320, 368, 0.9, -8, '#ffd96b') + puzzle(1060, 300, 0.5, -20, '#4be3df') + tapis(1150, 1660, 440) + colis(1240, 440, 66, '#ffd96b') + colis(1350, 440, 88, '#c59bff') + colis(1480, 440, 58, '#4be3df') + tapis(-60, 450, 520) + colis(90, 520, 70, '#ff9f45') + colis(210, 520, 54, '#c59bff'))
      + sol(R(0, 180, 1600, 80, '#4a2a3a') + R(0, 176, 1600, 8, '#c98a26') + tapis(-20, 1620, 150) + fois(12, (i) => colis(70 + i * 136 + h() * 16, 150, 44 + h() * 30, C[i % 5])) + fois(9, (i) => F(`M${i * 190 + 30} 236h50l-18 20h-50z`, '#ffc83d', 'opacity=".8"')))
      + gauche(colis(100, 700, 136, '#c98a5a') + colis(218, 700, 98, '#c59bff') + colis(110, 564, 96, '#ff9f45')) + droite(G(250, 620, R(-140, -90, 170, 130, '#fff3dc', `rx="12" ${ct(6)}`) + F('M30-50H92L124-6V40H30z', '#e2364f', ct(6)) + R(46, -34, 40, 30, '#a8d8ff', `rx="5" ${ct(4)}`) + puzzle(-56, -26, 0.9, 0, '#7c4bd1') + [-92, 76].map((u) => rond(u, 50, 28, ENCRE) + rond(u, 50, 11, '#c9b8f2')).join('')))
      + haut(drone(54, 84, 0.52) + puzzle(330, 60, 0.5, 14, '#c59bff') + puzzle(368, 106, 0.5, -10, '#ffd96b') + colis(56, 252, 44, '#ff6f9f') + colis(336, 240, 52, '#4be3df') + colis(340, 188, 34, '#ffd96b'));
  }

  /* ---------- Flotte en parallèle : la grande gare, quatre voies, quatre rames ---------- */
  function gare() {
    const h = des(223), C = ['#4be3df', '#ff6fc8', '#ffc83d', '#ff7a4a'];
    const arche = (x, y, r) => L(`M${x - r} 660V${y}A${r} ${r} 0 0 1 ${x + r} ${y}V660`, '#6a5a8a', 16) + L(`M${x - r + 34} 660V${y}A${r - 34} ${r - 34} 0 0 1 ${x + r - 34} ${y}V660`, '#6a5a8a', 5) + fois(9, (i) => { const w = Math.PI + ((i + 0.5) * Math.PI) / 9; return L(`M${(x + Math.cos(w) * (r - 34)).toFixed(0)} ${(y + Math.sin(w) * (r - 34)).toFixed(0)}L${(x + Math.cos(w) * r).toFixed(0)} ${(y + Math.sin(w) * r).toFixed(0)}`, '#6a5a8a', 5); });
    const horloge = (x, y, s) => G(x, y, L('M0-150V-70', '#c9b8f2', 9) + rond(0, 0, 72, '#fff3dc', 'stroke="#c98a26" stroke-width="13"') + fois(12, (i) => G(0, 0, L('M0-54v9', ENCRE, 5), 1, i * 30)) + L('M0 0V-44M0 0L32 8', ENCRE, 8) + rond(0, 0, 8, '#e2364f'), s);
    const feu = (x, y, s) => G(x, y, R(-6, 40, 12, 200, '#4a3a6a') + R(-28, -54, 56, 98, '#0a0818', `rx="20" stroke="#c9b8f2" stroke-width="5"`) + rond(0, -30, 14, '#3a1a2a') + rond(0, 16, 15, '#52e28a') + rond(0, 16, 30, '#52e28a', 'opacity=".22"'), s);
    const rame = (x, y, s, c, n) => G(x, y, R(-70, -118, 140, 168, c, `rx="44" ${ct(6)}`) + R(-50, -88, 100, 66, '#14102a', 'rx="18"') + L('M0-88v66', c, 7) + T(0, 2, n, 34, '#fff3dc') + [-40, 40].map((u) => rond(u, 22, 12, '#ffe9a8') + rond(u, 22, 25, '#ffe9a8', 'opacity=".2"')).join('') + R(-54, 50, 108, 16, ENCRE, 'rx="6"'), s);
    return ciel(arche(1310, 300, 270) + arche(290, 420, 240) + horloge(1310, 180, 1) + feu(1120, 300, 0.9) + feu(1500, 300, 0.9) + feu(470, 450, 0.8) + fois(4, (i) => L(`M${1150 + i * 110} -10v${60 + h() * 50}`, '#c9b8f2', 4)) + lueur('ga-a', 1310, 180, 200, 200, '#ffe9b0', 0.3))
      + sol(F('M0 100H1600V260H0z', '#1c1830') + [-1.5, -0.5, 0.5, 1.5].map((k) => { const x0 = 800 + k * 170, x1 = 800 + k * 420; return fois(7, (i) => { const y = 112 + i * i * 2.6 + i * 10, t = (y - 100) / 160, x = x0 + (x1 - x0) * t, w = 34 + t * 60; return L(`M${(x - w).toFixed(0)} ${y.toFixed(0)}h${(2 * w).toFixed(0)}`, '#6a4a3a', 5 + t * 7); }) + L(`M${x0 - 24} 100L${x1 - 70} 260M${x0 + 24} 100L${x1 + 70} 260`, '#c9b8f2', 5); }).join('') + [-1.5, -0.5, 0.5, 1.5].map((k, i) => rame(800 + k * 236, 150, 0.66, C[i], String(i + 1))).join('') + R(-20, 96, 360, 16, '#c9b8f2') + R(1260, 96, 360, 16, '#c9b8f2'))
      + gauche(feu(130, 500, 1.6)) + droite(rame(260, 620, 1.4, '#4be3df', '4'))
      + haut(horloge(334, 104, 0.46) + arche(56, 150, 90) + feu(56, 150, 0.52) + feu(380, 222, 0.42));
  }

  /* ---------- Revue et responsabilité : la cuisine, celui qui goûte avant d'envoyer ---------- */
  function cuisine() {
    const h = des(227), CUIVRE = '#d8804a';
    const casserole = (x, y, s) => G(x, y, L('M0-40V-6', '#c9d4ea', 4) + R(-8, -8, 16, 56, CUIVRE, `rx="6" ${ct(4)}`) + rond(0, 88, 46, CUIVRE, ct()) + rond(0, 88, 31, '#f0a870') + rond(-14, 74, 8, '#fff', 'opacity=".4"'), s);
    const louche = (x, y, s) => G(x, y, L('M0-40V80', '#c9d4ea', 9) + F('M-30 80h60q-4 36-30 36t-30-36z', '#c9d4ea', ct(4)), s);
    const bocaux = (x, y, n) => R(x - 14, y + 66, n * 62 + 20, 14, '#a8693f', `rx="5" ${ct(4)}`) + fois(n, (i) => { const c = ['#e2364f', '#ffc83d', '#52b86a', '#ff9f45'][Math.floor(h() * 4)]; return R(x + i * 62, y + 4, 48, 62, '#dff6ff', `rx="12" fill-opacity=".28" stroke="#dff6ff" stroke-width="3"`) + R(x + i * 62 + 5, y + 24, 38, 38, c, 'rx="8"') + R(x + i * 62 + 8, y - 8, 32, 14, '#c98a26', `rx="4" ${ct(3)}`); });
    const marmite = (x, y, s) => G(x, y, L('M-26-90q-20-24 0-44t0-40M24-90q-20-24 0-44t0-40', '#fff3dc', 8, 'opacity=".4"') + R(-80, -60, 160, 120, '#8a9ac0', `rx="16" ${ct(6)}`) + R(-92, -74, 184, 20, '#c9d4ea', `rx="9" ${ct()}`) + rond(0, -82, 11, '#c9d4ea', ct(4)) + R(-116, -40, 36, 16, '#c9d4ea', `rx="8" ${ct(4)}`) + R(80, -40, 36, 16, '#c9d4ea', `rx="8" ${ct(4)}`), s);
    const liste = (x, y, a, s = 1) => G(x, y, R(-56, -76, 112, 152, '#fff3dc', `rx="8" ${ct(4)}`) + R(-20, -86, 40, 18, '#c98a26', `rx="5" ${ct(3)}`) + fois(4, (i) => (i < 3 ? L(`M-40 ${-44 + i * 30}l8 9 14-17`, '#2f9f6f', 7) : R(-40, -52 + i * 30, 18, 18, 'none', 'stroke="#8a6a9a" stroke-width="4"')) + R(-8, -46 + i * 30, 36 + h() * 14, 7, '#8a6a9a', 'rx="3"')), s, a);
    const cloche = (x, y, s) => G(x, y, F('M-110 40C-110-80 110-80 110 40z', '#c9d4ea', ct(6)) + L('M-74 10C-62-34-20-48 0-48', '#fff', 10, 'opacity=".7"') + rond(0, -58, 17, '#ffc83d', ct()) + R(-132, 40, 264, 20, '#dfe6f2', `rx="10" ${ct()}`), s);
    const carreaux = L(fois(23, (i) => `M${i * 72} 0v640`) + fois(9, (i) => `M0 ${i * 72 + 30}h1600`), '#ffd0a0', 2, 'opacity=".09"');
    return ciel(carreaux + R(1040, 62, 560, 14, '#c9d4ea', `rx="7" ${ct(4)}`) + casserole(1100, 114, 1) + casserole(1216, 104, 0.75) + louche(1310, 114, 1) + casserole(1410, 114, 1.15) + louche(1516, 104, 0.8) + bocaux(1160, 320, 6) + bocaux(1220, 440, 5) + bocaux(180, 450, 4) + bocaux(160, 560, 5) + liste(1490, 320, 7))
      + sol(R(0, 130, 1600, 130, '#5a2a14') + R(0, 122, 1600, 18, '#dfe6f2', ct(4)) + fois(10, (i) => R(i * 165 + 10, 158, 145, 102, '#6e3418', `rx="10" stroke="#3a1a0a" stroke-width="5"`) + rond(i * 165 + 82, 176, 8, '#ffc83d')) + marmite(200, 80, 0.62) + marmite(1390, 84, 0.55) + cloche(800, 98, 0.52) + [560, 1040].map((x) => fois(5, (i) => F(`M${x - 40 + i * 20} 122q-10-22 8-34q-2 14 10 22q6-6 4-14q14 12 2 26z`, i % 2 ? '#ffc83d' : '#ff7a3d')) + R(x - 56, 104, 112, 12, CUIVRE, `rx="5" ${ct(3)}`)).join('') + [[420, '#e2364f'], [452, '#ff9f45'], [1170, '#52b86a'], [1206, '#e2364f']].map(([x, c]) => rond(x, 108, 17, c, ct(3))).join(''))
      + gauche(marmite(146, 630, 1.15) + louche(252, 466, 1.3)) + droite(cloche(258, 636, 1.05))
      + haut(R(-10, 22, 130, 10, '#c9d4ea', 'rx="5"') + casserole(34, 52, 0.5) + casserole(90, 52, 0.42) + R(272, 22, 130, 10, '#c9d4ea', 'rx="5"') + louche(312, 50, 0.6) + casserole(362, 52, 0.5) + liste(340, 200, 8, 0.48) + marmite(54, 240, 0.34));
  }

  /* ---------- Sans surveillance : la forêt la nuit, la grande lune, les lucioles et les branches ---------- */
  function foret() {
    const h = des(229);
    const pin = (x, y, s, c) => G(x, y, R(-7, -10, 14, 34, '#1c1018') + F('M0-170L40-104H18L52-52H26L62 0H-62L-26-52H-52L-18-104H-40z', c), s);
    const branche = (d, e = 18) => L(d, '#04101a', e);
    const luciole = (x, y) => rond(x, y, 12, '#d8ff6a', 'opacity=".22"') + rond(x, y, 3.5, '#f0ffb0');
    const champignon = (x, y, s, c) => G(x, y, R(-11, -26, 22, 34, '#fff3dc', `rx="8" ${ct(3)}`) + F('M-40-22C-40-72 40-72 40-22z', c, ct(4)) + rond(-16, -40, 6, '#fff3dc') + rond(12, -50, 8, '#fff3dc') + rond(22, -32, 5, '#fff3dc'), s);
    const chauve = (x, y, s) => G(x, y, F('M0-6C6-16 12-16 14-8C28-22 50-22 62-6C48-6 44 2 42 10C34 0 24 2 20 12C12 2 6 4 0 10C-6 4-12 2-20 12C-24 2-34 0-42 10C-44 2-48-6-62-6C-50-22-28-22-14-8C-12-16-6-16 0-6z', '#04101a'), s);
    return ciel(etoiles(h, 130, 460) + lueur('fo-n', 1390, 270, 340, 300, '#dff6ff', 0.35) + rond(1390, 270, 104, '#eef6ff') + rond(1354, 240, 20, '#d0dff0') + rond(1426, 304, 30, '#d0dff0') + rond(1418, 230, 12, '#d0dff0') + chauve(1180, 230, 1) + chauve(1500, 160, 0.6) + chauve(1090, 300, 0.55) + chauve(360, 340, 0.8)
        + branche('M1660 40C1500 60 1440 20 1340 70', 24) + branche('M1500 52C1480 110 1420 100 1400 130', 11) + branche('M1660 330C1540 320 1500 390 1400 380', 20) + branche('M1530 345C1500 300 1460 300 1440 280', 9) + branche('M-60 320C80 300 180 360 300 330', 22) + branche('M130 332C160 290 220 290 240 260', 10) + fois(40, (i) => luciole(i % 2 ? 1040 + h() * 540 : 40 + h() * 420, 300 + h() * 330)))
      + sol(fois(24, (i) => pin(i * 72 + h() * 30, 190 + h() * 20, 0.6 + h() * 0.45, '#0c2a30')) + F('M0 180Q400 140 800 188T1600 172V260H0z', '#08202a') + F('M760 180Q800 210 700 260H940Q860 214 840 182z', '#9ac8d0', 'opacity=".22"') + [[40, 236, 1.2], [130, 250, 0.9], [1480, 236, 1.1], [1560, 250, 1.35]].map(([x, y, s]) => pin(x, y, s, '#05161e')).join('') + champignon(560, 226, 0.9, '#e2364f') + champignon(610, 242, 0.6, '#e2364f') + champignon(1010, 232, 0.8, '#c59bff') + champignon(300, 240, 0.7, '#ff9f45') + fois(14, () => luciole(480 + h() * 640, 120 + h() * 110)))
      + gauche(F('M30 720C60 560 50 420 30 300H120C100 420 100 560 140 720z', '#06141c') + `<ellipse cx="78" cy="500" rx="25" ry="42" fill="#010608"/>` + branche('M90 400C170 380 200 420 270 400', 16) + champignon(170, 692, 1.4, '#e2364f') + champignon(238, 706, 0.9, '#c59bff')) + droite(pin(250, 690, 1.9, '#06141c') + pin(350, 712, 1.4, '#0c2a30'))
      + haut(rond(330, 68, 38, '#eef6ff') + rond(330, 68, 62, '#dff6ff', 'opacity=".14"') + rond(318, 58, 8, '#d0dff0') + branche('M-20 40C40 60 70 40 112 72', 10) + branche('M44 52C56 90 40 100 52 124', 5) + chauve(64, 190, 0.5) + [[100, 140], [40, 240], [300, 160], [356, 240], [286, 250]].map(([x, y]) => luciole(x, y)).join('') + pin(366, 280, 0.5, '#0c2a30'));
  }

  Object.assign(DECORS, {
    'garde-fous': { art: bowling, gens: [], fond: 'linear-gradient(#0d0826,#220f46 46%,#3a1450 76%,#0f061a)' },
    hitl: { art: boucle, gens: [], fond: 'linear-gradient(#0f1736,#222e66 46%,#4e4482 76%,#141028)' },
    risques: { art: chapiteau, gens: [], fond: 'linear-gradient(#24081a,#501026 46%,#6e252c 76%,#1c0810)' },
    conformite: { art: greffe, gens: [], fond: 'linear-gradient(#0c201c,#193832 46%,#344a3a 76%,#0d1814)' },
    biais: { art: toscane, gens: [], fond: 'linear-gradient(#263470,#6c5290 40%,#c87a6e 70%,#d8a870 84%,#4a3020)' },
    'exigences-sla': { art: chrono, gens: [], fond: 'linear-gradient(#070e26,#101d4a 46%,#1c2a5a 76%,#060a1a)' },
    adr: { art: scriptorium, gens: [], fond: 'linear-gradient(#1a100a,#382414 46%,#52381f 76%,#140c06)' },
    handoff: { art: relais, gens: [], fond: 'linear-gradient(#0e1744,#272766 40%,#764270 70%,#c47e62 83%,#301828)' },
    'config-entreprise': { art: siege, gens: [], fond: 'linear-gradient(#09162c,#122b52 46%,#25436f 76%,#081020)' },
    'plugins-distribution': { art: entrepot, gens: [], fond: 'linear-gradient(#24102a,#421c42 46%,#764034 76%,#1c0c18)' },
    'flotte-parallele': { art: gare, gens: [], fond: 'linear-gradient(#131834,#262e58 46%,#4e4266 72%,#0f0f1e)' },
    'revue-responsabilite': { art: cuisine, gens: [], fond: 'linear-gradient(#1e0d07,#40200e 46%,#6a3216 76%,#180904)' },
    'sans-surveillance': { art: foret, gens: [], fond: 'linear-gradient(#030d1a,#092032 46%,#0f343e 76%,#03101a)' },
  });
})();
