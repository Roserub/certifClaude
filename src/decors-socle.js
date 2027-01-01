/* Les décors de l'introduction, du socle et de « Prompt et contexte » : chacun rappelle le bâtiment de sa leçon. Rien n'y bouge.
   En haut à gauche, le titre : les grands motifs vont en haut à droite et sur les côtés ; au téléphone, on voit surtout le centre. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, faisceau, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;

  /* ---------- Introduction : la centrale, pylônes, câbles et tours qui fument ---------- */
  function centrale() {
    const h = des(3);
    const pylone = (x, y, s) => G(x, y, L('M-60 300L-16 0H16L60 300M-48 220L34 110M48 220L-34 110M-34 110L22 40M34 110L-22 40M-48 220H48M-34 110H34M-22 40H22', '#0f0a2a', 8) + L('M-70 50H70M-54 12H54', '#0f0a2a', 9) + [-70, 70, -54, 54].map((a, i) => rond(a, i < 2 ? 62 : 24, 7, '#4be3df')).join(''), s);
    const eclair = (x, y, s, o = 1) => G(x, y, F('M14-60L-26 10H0L-14 60L30-14H4z', '#ffe45c', `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`), s, 0, `opacity="${o}"`);
    const vapeur = (x, y, s) => G(x, y, [[0, 0, 34], [30, -30, 44], [-10, -70, 36], [34, -104, 26]].map((a) => rond(a[0], a[1], a[2], '#e8dcff', 'opacity=".26"')).join(''), s);
    const tour = (x, s) => G(x, 250, F('M-70 0C-44-60-36-110-48-170H48C36-110 44-60 70 0z', '#3a2368') + F('M-48-170H48L46-152H-46z', '#c59bff') + F('M10-170H48C36-110 44-60 70 0H34C14-60 6-110 10-170z', '#2a1850'), s);
    const cable = (y, c) => L(`M-20 ${y}Q360 ${y + 70} 720 ${y + 10}T1200 ${y + 20}T1640 ${y - 20}`, c, 3, 'opacity=".55"');
    return ciel(etoiles(h, 60, 300) + cable(262, '#0f0a2a') + cable(300, '#0f0a2a') + pylone(1240, 80, 1) + pylone(1500, 190, 0.6) + pylone(270, 300, 1.05) + eclair(1090, 90, 1) + eclair(1390, 250, 0.7, 0.85) + eclair(420, 400, 0.8) + eclair(900, 60, 0.5, 0.6))
      + sol(lueur('ce-l', 800, 240, 700, 130, '#ffb067', 0.45) + tour(110, 1.1) + tour(250, 0.8) + tour(1390, 0.9) + tour(1530, 1.2) + vapeur(110, 50, 1) + vapeur(1530, 30, 1.1) + vapeur(1390, 80, 0.7)
        + [560, 690, 850, 990].map((x, i) => G(x, 196 - (i % 2) * 12, R(0, 0, 90, 70 + (i % 2) * 12, '#2a1850', `rx="8" stroke="${ENCRE}" stroke-width="4"`) + [18, 45, 72].map((a) => L(`M${a} 0v-26`, '#c9b8f2', 6) + rond(a, -30, 7, '#4be3df')).join('') + F('M50 20l-18 28h14l-8 22 24-32H48z', '#ffe45c'))).join('')
        + fois(34, (i) => L(`M${i * 50} 260v-34`, '#0f0a2a', 6)) + L('M0 236H1600', '#0f0a2a', 5))
      + gauche(eclair(86, 470, 2.1) + eclair(180, 590, 1, 0.8)) + haut(pylone(52, 92, 0.46) + pylone(344, 64, 0.38) + eclair(104, 70, 0.6) + eclair(296, 196, 0.72));
  }

  /* ---------- La famille de modèles : quatre astres, du plus petit au plus grand ---------- */
  function astres() {
    const h = des(9);
    const astre = (x, y, r, c, ombre, anneau) => rond(x, y, r * 1.5, c, 'opacity=".14"') + rond(x, y, r, c) + F(`M${x} ${y - r}a${r} ${r} 0 0 1 0 ${2 * r}a${r * 0.55} ${r} 0 0 0 0 ${-2 * r}z`, ombre, 'opacity=".55"') + rond(x - r * 0.35, y - r * 0.25, r * 0.16, ombre, 'opacity=".5"') + rond(x - r * 0.1, y + r * 0.4, r * 0.1, ombre, 'opacity=".5"')
      + (anneau ? `<ellipse cx="${x}" cy="${y}" rx="${r * 1.75}" ry="${r * 0.42}" fill="none" stroke="${anneau}" stroke-width="9" transform="rotate(-18 ${x} ${y})" stroke-dasharray="${r * 7} ${r * 1.9}" opacity=".9"/>` : '');
    const orbites = [380, 560, 740, 930].map((r, i) => `<ellipse cx="800" cy="760" rx="${r}" ry="${r * 0.66}" fill="none" stroke="${['#4be3df', '#ffb067', '#ff6fc8', '#c59bff'][i]}" stroke-width="2" opacity=".3" stroke-dasharray="3 12"/>`).join('');
    return ciel(etoiles(h, 220, 640) + orbites + astre(1060, 110, 22, '#4be3df', '#145a73') + astre(1280, 190, 44, '#ffb067', '#8a3c2a') + astre(300, 430, 64, '#ff6fc8', '#72205f') + astre(1340, 450, 90, '#c59bff', '#43277f', '#ffd96b'))
      + sol(F('M0 210Q400 140 800 176T1600 200V260H0z', '#2c2060') + F('M0 240Q500 190 900 230T1600 232V260H0z', '#1b1240') + [[120, 226, 44], [430, 196, 26], [1180, 204, 34], [1470, 232, 40]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.3}" fill="#150d36"/>`).join('')
        + [['#4be3df', 30], ['#ffb067', 52], ['#ff6fc8', 76], ['#c59bff', 104]].map(([c, t], i) => R(632 + i * 86, 226 - t, 78, t + 40, c, `rx="8" stroke="${ENCRE}" stroke-width="5"`) + rond(671 + i * 86, 212 - t, 8 + i * 4, c)).join(''))
      + gauche(G(130, 560, F('M0-110C40-70 40 0 26 50H-26C-40 0-40-70 0-110z', '#fff3dc', `stroke="${ENCRE}" stroke-width="6"`) + rond(0, -40, 17, '#4be3df', `stroke="${ENCRE}" stroke-width="5"`) + F('M-28 10L-54 66L-24 52zM28 10L54 66L24 52z', '#e2364f', `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`) + F('M-18 52Q0 130 18 52Q0 70-18 52z', '#ffd96b'), 1, 28))
      + droite(G(280, 600, L('M-40 80L0 0L40 80M0 0v80', '#c9b8f2', 10) + G(0, -16, R(-96, -24, 150, 48, '#7c4bd1', `rx="10" stroke="${ENCRE}" stroke-width="5"`) + R(-132, -30, 44, 60, '#c59bff', `rx="8" stroke="${ENCRE}" stroke-width="5"`), 1, 28)))
      + haut(astre(56, 58, 12, '#4be3df', '#145a73') + astre(330, 78, 22, '#ffb067', '#8a3c2a') + astre(50, 200, 28, '#ff6fc8', '#72205f') + astre(330, 222, 36, '#c59bff', '#43277f', '#ffd96b'));
  }

  /* ---------- L'API Messages : la poste pneumatique, la requête part, la réponse revient ---------- */
  function poste() {
    const h = des(13);
    const tube = (d) => L(d, '#8fe8ff', 52, 'opacity=".16"') + L(d, '#8fe8ff', 44, 'opacity=".08"') + L(d, '#dffaff', 3, 'opacity=".5" transform="translate(0 -20)"') + L(d, '#dffaff', 3, 'opacity=".3" transform="translate(0 20)"');
    const capsule = (x, y, c, a = 0) => G(x, y, R(-40, -16, 80, 32, c, `rx="16" stroke="${ENCRE}" stroke-width="4"`) + R(-24, -16, 8, 32, '#fff3dc') + R(16, -16, 8, 32, '#fff3dc'), 1, a);
    const pli = (x, y, s, a, c = '#fff3dc') => G(x, y, R(-44, -29, 88, 58, c, `rx="6" stroke="${ENCRE}" stroke-width="4"`) + L('M-42-26L0 8L42-26M-42 27L-10 0M42 27L10 0', '#8a6a9a', 4) + rond(0, 8, 9, '#e2364f'), s, a);
    const fleche = (x, y, s, sens, c) => G(x, y, F('M-80-14H30V-34L84 0L30 34V14H-80z', c, `stroke="${ENCRE}" stroke-width="6" stroke-linejoin="round"`), s, sens);
    const casiers = fois(14, (i) => fois(2, (j) => R(310 + i * 70, 176 + j * 42, 66, 38, '#1a0b2e', 'rx="4"') + (h() > 0.35 ? R(316 + i * 70, 190 + j * 42 - h() * 8, 54, 22, ['#fff3dc', '#ffd96b', '#c9f4ff'][Math.floor(h() * 3)], `transform="rotate(${(h() * 10 - 5).toFixed(0)} ${343 + i * 70} ${200 + j * 42})"`) : '')));
    return ciel(tube('M1660 90H1300Q1210 90 1210 190V330Q1210 420 1300 420H1660') + tube('M-60 380H220Q310 380 310 470V700') + capsule(1420, 90, '#ffb067') + capsule(1210, 270, '#ff6fc8', 90) + capsule(120, 380, '#4be3df')
        + fleche(1390, 250, 1.1, 0, '#ffe45c') + fleche(1360, 330, 1.1, 180, '#ff9ae0') + pli(1070, 130, 0.8, -12) + pli(980, 60, 0.45, 14, '#ffd96b') + pli(250, 450, 0.9, 10) + pli(210, 530, 0.7, -18, '#c9f4ff') + pli(1290, 520, 0.85, 9) + pli(1500, 180, 0.6, -8, '#ffd96b'))
      + sol(R(0, 162, 1600, 98, '#6b3a5a') + R(0, 156, 1600, 12, '#c98a26') + R(296, 170, 1000, 90, '#4a2448', 'rx="6"') + casiers + pli(150, 138, 0.8, -6) + pli(160, 120, 0.8, 4, '#ffd96b') + pli(1420, 140, 0.9, -3, '#c9f4ff') + pli(800, 138, 0.6, 5))
      + gauche(G(80, 540, R(-58, -40, 116, 200, '#e2364f', `stroke="${ENCRE}" stroke-width="6"`) + F('M-70-36Q0-110 70-36z', '#e2364f', `stroke="${ENCRE}" stroke-width="6"`) + R(-36, -10, 72, 14, ENCRE, 'rx="6"') + R(-34, 20, 68, 44, '#fff3dc', 'rx="5"') + L('M-22 34H22M-22 48H8', '#8a6a9a', 5)) + pli(206, 660, 1, 14))
      + haut(pli(54, 58, 0.62, -12) + pli(336, 84, 0.7, 12, '#ffd96b') + fleche(70, 190, 0.5, 180, '#ff9ae0') + fleche(318, 196, 0.5, 0, '#ffe45c'));
  }

  /* ---------- Les bases de MCP : le standard téléphonique, ses fiches et ses cordons ---------- */
  function standard() {
    const h = des(17), C = ['#4be3df', '#ff6fc8', '#ffd96b', '#fff3dc'];
    const panneau = (x, y, col, lig) => R(x - 20, y - 20, col * 44 + 8, lig * 44 + 8, '#33160f', `rx="14" stroke="#c98a26" stroke-width="6"`) + fois(col, (i) => fois(lig, (j) => { const on = h() > 0.82, c = C[Math.floor(h() * 4)]; return rond(x + i * 44 + 2, y + j * 44 + 2, 11, '#c98a26') + rond(x + i * 44 + 2, y + j * 44 + 2, 6, on ? c : '#14070a') + (on ? rond(x + i * 44 + 2, y + j * 44 + 2, 18, c, 'opacity=".2"') : ''); }));
    const fiche = (x, y, c, a) => G(x, y, R(-9, -34, 18, 34, c, `rx="6" stroke="${ENCRE}" stroke-width="3"`) + R(-4, 0, 8, 16, '#e9c98a'), 1, a);
    const cordon = (x0, y0, x1, y1, creux, c) => L(`M${x0} ${y0}C${x0} ${y0 + creux} ${x1} ${y1 + creux} ${x1} ${y1}`, ENCRE, 13) + L(`M${x0} ${y0}C${x0} ${y0 + creux} ${x1} ${y1 + creux} ${x1} ${y1}`, c, 7) + fiche(x0, y0, c, 180) + fiche(x1, y1, c, 180);
    const combine = F('M-96-30C-96-66-50-70-44-40L-36-14Q0-30 36-14L44-40C50-70 96-66 96-30L88 2Q84 22 56 16L34 10Q22 6 24-8Q0-16-24-8Q-22 6-34 10L-56 16Q-84 22-88 2z', '#e2364f', `stroke="${ENCRE}" stroke-width="7" stroke-linejoin="round"`);
    let spirale = 'M0 0'; for (let i = 0; i < 16; i++) spirale += `q-34 8 0 18t0 4`;
    return ciel(panneau(1100, 110, 9, 5) + panneau(200, 340, 4, 5) + cordon(1124, 160, 1410, 250, 190, '#ff6fc8') + cordon(1210, 118, 1500, 130, 150, '#4be3df') + cordon(1170, 290, 1300, 162, 210, '#ffd96b') + cordon(224, 390, 356, 518, 150, '#4be3df') + cordon(268, 478, 136, 420, 170, '#ff6fc8') + cordon(900, -10, 1040, -10, 120, '#fff3dc'))
      + sol(F('M0 150H1600V260H0z', '#5a2a16') + R(0, 146, 1600, 14, '#c98a26') + fois(34, (i) => rond(30 + i * 47, 192, 10, '#c98a26') + rond(30 + i * 47, 192, 5, '#14070a') + rond(30 + i * 47, 230, 9, h() > 0.6 ? C[i % 4] : '#3a1a10'))
        + [180, 470, 640, 930, 1130, 1420].map((x, i) => fiche(x, 146, C[i % 4], (i % 2 ? 1 : -1) * 8)).join('') + cordon(470, 192, 640, 192, 70, '#ff6fc8') + cordon(930, 192, 1130, 192, 80, '#4be3df'))
      + gauche(G(150, 470, combine, 1.15, -38) + G(106, 536, L(spirale, '#e2364f', 7), 0.75, 10))
      + droite(G(280, 520, L('M-80 40C-80-70 80-70 80 40', '#c9b8f2', 16) + R(-104, 24, 46, 84, '#7c4bd1', `rx="22" stroke="${ENCRE}" stroke-width="6"`) + R(58, 24, 46, 84, '#7c4bd1', `rx="22" stroke="${ENCRE}" stroke-width="6"`) + L('M80 106Q76 140 20 132', '#c9b8f2', 8) + rond(14, 132, 13, ENCRE)))
      + haut(panneau(36, 56, 2, 4) + panneau(314, 96, 2, 4) + cordon(38, 102, 82, 190, 70, '#4be3df') + cordon(316, 142, 360, 230, 60, '#ff6fc8'));
  }

  /* ---------- Les bases de Claude Code : le carrefour, feux, panneaux et barrières (ce qui passe, ce qui demande, ce qui s'arrête) ---------- */
  function carrefour() {
    const h = des(19);
    const feu = (x, y, s, allume) => G(x, y, R(-9, 150, 18, 300, '#2a2350') + R(-46, -96, 92, 250, '#14102a', `rx="26" stroke="#c9b8f2" stroke-width="6"`) + ['#ff5c7a', '#ffc83d', '#52e28a'].map((c, i) => (i === allume ? rond(0, -52 + i * 80, 52, c, 'opacity=".22"') : '') + rond(0, -52 + i * 80, 30, c, i === allume ? '' : 'opacity=".22"')).join(''), s);
    const mat = (x, y, corps) => R(x - 4, y, 8, 640 - y, '#2a2350') + G(x, y, corps);
    const permis = rond(0, 0, 44, '#2f9f6f', `stroke="#fff3dc" stroke-width="7"`) + L('M-18 2l13 13 24-28', '#fff3dc', 11);
    const demande = F('M0-52L54 40H-54z', '#ffc83d', `stroke="#fff3dc" stroke-width="7" stroke-linejoin="round"`) + L('M-11-5q0-15 12-15t11 12q0 7-11 12v6', ENCRE, 9) + rond(1, 27, 6, ENCRE);
    const interdit = rond(0, 0, 44, '#e2364f', `stroke="#fff3dc" stroke-width="7"`) + R(-26, -8, 52, 16, '#fff3dc', 'rx="4"');
    const barriere = (x, y, a, sens = 1) => G(x, y, R(-16, 0, 32, 90, '#7c4bd1', `stroke="${ENCRE}" stroke-width="5"`) + G(0, 8, R(0, -10, 200, 20, '#fff3dc', `rx="8" stroke="${ENCRE}" stroke-width="4"`) + fois(4, (i) => F(`M${26 + i * 46} -9h22l-14 18h-22z`, '#e2364f')), 1, a) + rond(0, 8, 14, '#ffc83d', `stroke="${ENCRE}" stroke-width="4"`), 1, 0, sens < 0 ? `transform="translate(${x} ${y}) scale(-1 1)"` : '');
    return ciel(etoiles(h, 70, 300) + mat(1110, 170, permis) + mat(1250, 120, demande) + mat(1390, 190, interdit) + feu(300, 440, 0.9, 2) + feu(1500, 300, 0.75, 0) + lueur('ca-a', 1000, 40, 150, 90, '#ffd98a', 0.35) + L('M1000 640V60Q1000 30 960 30', '#2a2350', 8) + R(930, 24, 44, 14, '#ffe9a8', 'rx="6"'))
      + sol(R(0, 130, 1600, 130, '#231e3c') + R(0, 126, 1600, 8, '#c9b8f2', 'opacity=".5"') + fois(12, (i) => R(i * 140 + 30, 190, 70, 9, '#fff3dc', 'rx="4" opacity=".7"')) + fois(7, (i) => F(`M${690 + i * 34} 212h20l${(i - 3) * 9 + 6} 48h-30z`, '#fff3dc', 'opacity=".85"')) + barriere(420, 100, 0) + barriere(1180, 100, -38, -1))
      + gauche(feu(100, 430, 1.25, 2)) + haut(feu(54, 66, 0.52, 2) + G(334, 76, permis, 0.7) + G(330, 160, demande, 0.6) + G(338, 238, interdit, 0.6));
  }

  /* ---------- SDK et Managed Agents : le théâtre de marionnettes, rideaux et fils ---------- */
  function theatre() {
    const pan = (x0, sens) => { let s = ''; for (let i = 0; i < 5; i++) { const x = x0 + sens * i * 46; s += F(`M${x} 0h${sens * 48}C${x + sens * 30} 180 ${x + sens * 74} 380 ${x + sens * (40 - i * 6)} 660H${x + sens * (-8 - i * 6)}C${x + sens * 20} 400 ${x - sens * 14} 190 ${x} 0z`, i % 2 ? '#8a1630' : '#b8213f'); } return s; };
    const croix = (x, y, a, fils) => fils.map(([dx, fin, c]) => L(`M${x + dx} ${y}L${x + dx * 1.25} ${fin}`, '#f3e6fa', 1.8, 'opacity=".55"') + rond(x + dx * 1.25, fin + 9, 10, c, `stroke="${ENCRE}" stroke-width="3"`)).join('') + G(x, y, R(-62, -8, 124, 16, '#c98a26', `rx="7" stroke="${ENCRE}" stroke-width="4"`) + R(-8, -44, 16, 88, '#a8693f', `rx="7" stroke="${ENCRE}" stroke-width="4"`), 1, a);
    const masque = (x, y, s, a, c, joie) => G(x, y, F('M-52-58Q0-74 52-58Q56 30 0 66Q-56 30-52-58z', c, `stroke="${ENCRE}" stroke-width="6" stroke-linejoin="round"`) + (joie ? L('M-34-22q12-13 24 0M10-22q12-13 24 0', ENCRE, 7) + F('M-30 10Q0 58 30 10Q0 26-30 10z', ENCRE) : L('M-34-16q12 11 24 0M10-16q12 11 24 0', ENCRE, 7) + F('M-28 36Q0-2 28 36Q0 20-28 36z', ENCRE)), s, a);
    const festons = fois(11, (i) => F(`M${i * 160 - 80} 0h160v18q-80 60-160 0z`, i % 2 ? '#8a1630' : '#b8213f') + L(`M${i * 160 - 80} 18q80 60 160 0`, '#ffc83d', 5));
    return ciel(`<defs>${faisceau('th-f', '#ffe9b0')}</defs>` + F('M1180 0h90L1160 640H900zM380 0h90L640 640H420z', 'url(#th-f)') + pan(-20, 1) + pan(1620, -1) + croix(1190, 140, -12, [[-50, 400, '#4be3df'], [50, 350, '#ffd96b'], [0, 470, '#ff6fc8']]) + croix(340, 356, 10, [[-48, 520, '#ffd96b'], [48, 490, '#4be3df']]) + festons)
      + sol(R(0, 168, 1600, 92, '#7a4630') + R(0, 164, 1600, 9, '#c98a26') + fois(17, (i) => L(`M${i * 100} 174l${(i - 8) * 14} 86`, '#4a2414', 4)) + fois(15, (i) => lueur('th-l' + i, 60 + i * 106, 244, 46, 40, '#ffe9a8', 0.7) + F(`M${40 + i * 106} 260a20 17 0 0 1 40 0z`, '#c98a26', `stroke="${ENCRE}" stroke-width="3"`)))
      + gauche(masque(112, 470, 1.25, -12, '#fff3dc', true) + masque(216, 566, 1, 14, '#c59bff', false))
      + haut(croix(60, 64, -14, [[-40, 190, '#4be3df'], [40, 160, '#ffd96b']]) + croix(332, 80, 14, [[-40, 210, '#ff6fc8'], [40, 185, '#4be3df']]));
  }

  /* ---------- Contexte et mémoire : la fondue au chalet, le caquelon qui déborde ---------- */
  function fondue() {
    const h = des(31);
    let nappe = 'M-20 0H1620V14'; for (let x = 1620; x > -20; x -= 82) { const t = x > 1480 || x < 120 ? 60 + h() * 70 : 8 + h() * 20; nappe += `q-6 0-16 ${(t / 2).toFixed(0)}q-6 ${(t / 2).toFixed(0)}-20 ${(t / 2).toFixed(0)}t-18-${(t / 2).toFixed(0)}q-8-${(t / 2).toFixed(0)}-28-${(t / 2).toFixed(0)}`; } nappe += 'V0z';
    const pain = (x, y, a, s = 1) => G(x, y, R(-22, -22, 44, 44, '#e8b060', `rx="9" stroke="${ENCRE}" stroke-width="4"`) + R(-14, -14, 28, 28, '#f8dca0', 'rx="6"') + F('M-22-4q10 16 20 4t14 10q8 10 10-4v18q0 9-9 9h-26q-9 0-9-9z', '#ffd23d', 'opacity=".95"'), s, a);
    const pique = (x0, y0, x1, y1) => L(`M${x0} ${y0}L${x1} ${y1}`, '#dfe6f2', 7) + L(`M${x0} ${y0}L${x0 + (x1 - x0) * 0.28} ${y0 + (y1 - y0) * 0.28}`, '#e2364f', 17) + pain(x1, y1, (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI);
    const sapin = (x, y, s) => G(x, y, R(-6, 0, 12, 20, '#4a2414') + F('M0-90L34-34H18L44 6H-44L-18-34H-34z', '#1f3f4a'), s);
    const caquelon = (x, y, s) => G(x, y, F('M-40 104q-16-30 8-50q-2 26 14 32q-4-28 20-46q-6 34 20 46q4-18 16-22q14 26-8 40z', '#ff9f3d') + L('M-80 110H80M-66 110v-22M66 110v-22', '#dfe6f2', 10) + F('M-110-40H110Q108 60 0 66Q-108 60-110-40z', '#b8213f', `stroke="${ENCRE}" stroke-width="7"`) + R(100, -34, 70, 22, '#b8213f', `rx="11" stroke="${ENCRE}" stroke-width="6"`) + F('M-122-48Q-60-76 0-62T122-48Q124-30 108-30Q104 8 92 8T80-26Q60-22 52-26Q50 40 34 40T18-26Q-20-20-40-28Q-42 14-58 14T-74-30Q-96-26-116-32Q-128-38-122-48z', '#ffd23d', `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`) + rond(-42, -50, 9, '#ffe680') + rond(38, -54, 13, '#ffe680'), s);
    const bulles = fois(24, () => rond(h() < 0.5 ? 150 + h() * 300 : 1080 + h() * 380, 350 + h() * 240, 5 + h() * 16, '#ffd23d', 'opacity=".75"'));
    return ciel(etoiles(h, 60, 260) + bulles + pique(1660, 90, 1290, 240) + pique(1640, 420, 1370, 350) + pique(-40, 300, 250, 430) + F(nappe, '#ffd23d'))
      + sol(F('M0 190L220 40L360 150L520 10L700 160L880 60L1080 170L1270 20L1440 140L1600 60V260H0z', '#3a2a5e') + F('M520 10l46 40-26-6-18 14-16-16-32 10zM1270 20l48 34-28-4-16 12-20-14-28 8zM220 40l40 32-22-4-16 10-14-14-26 8z', '#fff3ff')
        + sapin(80, 190, 1) + sapin(150, 204, 0.75) + sapin(1500, 196, 1.05) + sapin(1420, 210, 0.7) + R(0, 206, 1600, 54, '#b8213f') + fois(40, (i) => R(i * 40, 206 + (i % 2) * 27, 40, 27, '#fff3dc', 'opacity=".85"'))
        + caquelon(800, 130, 0.72) + pain(600, 206, -14, 0.9) + pain(640, 224, 22, 0.8) + pain(990, 216, 9, 0.9))
      + gauche(caquelon(150, 570, 1.05)) + haut(pique(-14, 70, 88, 128) + pique(404, 56, 306, 116) + pique(400, 250, 322, 206));
  }

  /* ---------- Prompt caching : la réserve de livres déjà lus, et les sabliers (le cache expire) ---------- */
  function reserve() {
    const h = des(37), C = ['#ffd96b', '#ff6f9f', '#4be3df', '#c59bff', '#ff9f45', '#fff3dc'];
    const rayonnage = (x, y, l, n) => { let s = R(x - 12, y - 14, l + 24, n * 92 + 24, '#5a2a16', `rx="8" stroke="${ENCRE}" stroke-width="5"`); for (let j = 0; j < n; j++) { s += R(x, y + j * 92, l, 82, '#1c0a12'); for (let u = x + 4; u < x + l - 24;) { const w = 14 + h() * 16, t = 50 + h() * 28; s += R(u, y + j * 92 + 82 - t, w, t, C[Math.floor(h() * 6)], 'rx="2"') + R(u + 2, y + j * 92 + 92 - t, w - 4, 5, ENCRE, 'opacity=".4"'); u += w + 2; } s += R(x - 6, y + j * 92 + 82, l + 12, 10, '#c98a26'); } return s; };
    const sablier = (x, y, s, plein) => G(x, y, F('M-50-84H50C50-36 12-18 10 0C12 18 50 36 50 84H-50C-50 36-12 18-10 0C-12-18-50-36-50-84z', '#dff6ff', 'opacity=".18"') + L('M-50-84C-50-36-12-18-10 0C-12 18-50 36-50 84M50-84C50-36 12-18 10 0C12 18 50 36 50 84', '#dff6ff', 5) + F(`M-${34 * plein} ${-50 * plein - 4}Q0 ${-50 * plein + 8} ${34 * plein} ${-50 * plein - 4}Q16 -14 3 -4H-3Q-16 -14-${34 * plein} ${-50 * plein - 4}z`, '#ffc83d') + F(`M-44 82Q0 ${82 - 90 * (1 - plein)} 44 82z`, '#ffc83d') + L(`M0 0V${78 - 45 * (1 - plein)}`, '#ffc83d', 4) + R(-64, -102, 128, 20, '#c98a26', `rx="6" stroke="${ENCRE}" stroke-width="4"`) + R(-64, 82, 128, 20, '#c98a26', `rx="6" stroke="${ENCRE}" stroke-width="4"`), s);
    const pile = (x, y, n) => fois(n, (i) => { const w = 90 + h() * 50; return G(x + h() * 22, y - i * 24, R(-w / 2, 0, w, 22, C[(i * 2 + Math.floor(h() * 3)) % 6], `rx="4" stroke="${ENCRE}" stroke-width="3"`) + R(w / 2 - 20, 4, 16, 14, '#fff3dc')); });
    return ciel(lueur('re-a', 1380, 200, 260, 230, '#ffcf7a', 0.4) + rayonnage(190, 330, 210, 4) + rayonnage(1200, 330, 230, 4) + rayonnage(-40, 420, 170, 3) + rayonnage(1470, 240, 170, 5) + sablier(1360, 190, 1.15, 0.8) + sablier(1490, 110, 0.6, 0.25))
      + sol(R(0, 196, 1600, 64, '#5a2a16') + R(0, 192, 1600, 8, '#a8693f') + pile(110, 196, 5) + pile(560, 206, 3) + pile(1040, 206, 4) + pile(1500, 200, 6) + sablier(800, 172, 0.55, 0.5))
      + gauche(pile(130, 670, 9) + G(140, 426, L('M0 24V-6', '#c98a26', 9) + F('M-52-6Q0-82 52-6z', '#2f9f6f', `stroke="${ENCRE}" stroke-width="6"`) + rond(0, 2, 12, '#ffe9a8')) + lueur('re-b', 140, 440, 130, 90, '#ffe9a8', 0.4)) + haut(sablier(52, 120, 0.6, 0.8) + sablier(338, 130, 0.6, 0.25));
  }

  /* ---------- Découverte progressive : la carte au trésor, le brouillard qu'on lève pas à pas ---------- */
  function carte() {
    const h = des(41);
    const rose = (x, y, s) => G(x, y, rond(0, 0, 92, 'none', 'stroke="#f8e0b0" stroke-width="4"') + rond(0, 0, 70, 'none', 'stroke="#f8e0b0" stroke-width="2" stroke-dasharray="4 8"') + F('M0-130L22-22L130 0L22 22L0 130L-22 22L-130 0L-22-22z', '#f8e0b0', `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`) + F('M0-130L0 0L22-22zM130 0L0 0L22 22zM0 130L0 0L-22 22zM-130 0L0 0L-22-22z', '#b8213f') + rond(0, 0, 14, '#ffc83d', `stroke="${ENCRE}" stroke-width="4"`), s);
    const croix = (x, y, s) => G(x, y, L('M-18-18L18 18M18-18L-18 18', ENCRE, 16) + L('M-18-18L18 18M18-18L-18 18', '#ff5c7a', 9), s);
    const chemin = (d) => L(d, '#f8e0b0', 7, 'stroke-dasharray="4 22"');
    const brume = (x, y, s, o) => G(x, y, [[0, 0, 60], [70, -14, 48], [-66, 6, 44], [30, 22, 50], [-20, -26, 40]].map((a) => rond(a[0], a[1], a[2], '#241c48')).join(''), s, 0, `opacity="${o}"`);
    const palmier = (x, y, s) => G(x, y, L('M0 0q16-70-4-140', '#7a4630', 18) + L('M-4-140q-50-30-86 6M-4-140q-20-56-72-46M-4-140q40-48 84-18M-4-140q56-6 66 46M-4-140q4-40 22-62', '#2f9f6f', 15) + rond(-12, -132, 10, '#a8693f') + rond(6, -128, 10, '#a8693f'), s);
    return ciel(etoiles(h, 50, 240) + L(fois(12, (i) => `M${i * 145} 0v640`) + fois(5, (i) => `M0 ${i * 145 + 40}h1600`), '#f8e0b0', 1, 'opacity=".13"') + chemin('M-20 520C180 560 190 360 320 400S430 560 520 640') + chemin('M1010 60C1110 20 1150 190 1250 230M1380 300C1500 360 1300 430 1420 520') + croix(320, 400, 1.2) + croix(1420, 520, 1.4) + croix(1010, 60, 0.8) + rose(1330, 170, 0.9) + brume(1540, 60, 1.3, 0.75) + brume(190, 600, 1.4, 0.7) + brume(1140, 420, 1, 0.5))
      + sol(F('M0 150q60-22 120 0t120 0t120 0t120 0V260H0z', '#1f5a78') + F('M0 196q60-20 120 0t120 0t120 0t120 0', 'none', 'stroke="#bff3ff" stroke-width="4" opacity=".5"') + F('M380 260Q520 120 800 176T1220 160Q1420 120 1600 180V260z', '#d89a58') + F('M600 260Q860 190 1160 232T1600 226V260z', '#a86a38')
        + palmier(1330, 200, 0.95) + palmier(1480, 236, 0.75) + chemin('M470 236C570 190 640 240 736 214') + G(806, 196, R(-62, -16, 124, 66, '#7a4630', `rx="8" stroke="${ENCRE}" stroke-width="5"`) + F('M-66-18Q-60-70 0-70T66-18z', '#a8693f', `stroke="${ENCRE}" stroke-width="5"`) + R(-66, -22, 132, 12, '#ffc83d') + R(-13, -26, 26, 34, '#ffc83d', `rx="5" stroke="${ENCRE}" stroke-width="4"`) + rond(0, -10, 4, ENCRE) + [[-40, -76], [-16, -86], [14, -82], [38, -74]].map(([a, b]) => rond(a, b, 9, '#ffe45c', `stroke="${ENCRE}" stroke-width="3"`)).join('')) + croix(950, 226, 0.9))
      + gauche(palmier(90, 700, 1.7))
      + droite(G(250, 590, R(-140, -20, 110, 44, '#a8693f', `rx="8" stroke="${ENCRE}" stroke-width="5"`) + R(-34, -28, 100, 60, '#c98a26', `rx="8" stroke="${ENCRE}" stroke-width="5"`) + R(62, -36, 70, 76, '#a8693f', `rx="10" stroke="${ENCRE}" stroke-width="5"`) + `<ellipse cx="132" cy="2" rx="12" ry="36" fill="#bff3ff" stroke="${ENCRE}" stroke-width="5"/>`, 1, -24))
      + haut(rose(330, 100, 0.48) + chemin('M10 40C80 40 20 140 70 190S60 260 110 270') + croix(70, 190, 0.8));
  }

  /* ---------- Choisir le modèle et l'effort : le studio, curseurs, aiguilles et égaliseur ---------- */
  function studio() {
    const h = des(43), C = ['#4be3df', '#52e28a', '#ffd96b', '#ff9f45', '#ff5c7a'];
    const colonne = (x, y, n) => fois(9, (j) => R(x, y - j * 22, 30, 16, j < n ? C[Math.min(4, Math.floor(j / 2))] : '#ffffff', `rx="3" ${j < n ? '' : 'opacity=".08"'}`));
    const cadran = (x, y, s, a) => G(x, y, R(-100, -76, 200, 112, '#fff3dc', `rx="14" stroke="${ENCRE}" stroke-width="7"`) + L('M-70 4A80 80 0 0 1 30-46', ENCRE, 6) + L('M30-46A80 80 0 0 1 70 4', '#e2364f', 9) + fois(7, (i) => { const w = Math.PI * (1.17 + i * 0.11); return L(`M${Math.cos(w) * 66} ${22 + Math.sin(w) * 66}L${Math.cos(w) * 76} ${22 + Math.sin(w) * 76}`, ENCRE, 4); }) + G(0, 24, L('M0 0V-82', '#e2364f', 5), 1, a) + rond(0, 24, 11, ENCRE), s);
    const bouton = (x, y, r, c, a) => rond(x, y + 5, r, ENCRE) + rond(x, y, r, c, `stroke="${ENCRE}" stroke-width="4"`) + G(x, y, L(`M0 0V${-r + 5}`, '#fff3dc', 5), 1, a);
    const mousse = fois(20, (i) => fois(8, (j) => ((i + j) % 2 ? '' : F(`M${i * 80} ${j * 80 + 40}l40-40 40 40-40 40z`, '#ffffff', 'opacity=".028"'))));
    return ciel(mousse + fois(6, (i) => colonne(190 + i * 40, 560, 2 + Math.floor(h() * 7))) + fois(6, (i) => colonne(1190 + i * 40, 560, 2 + Math.floor(h() * 7))) + cadran(1180, 130, 0.95, -28) + cadran(1390, 180, 0.8, 34))
      + sol(F('M60 130H1540L1610 260H-10z', '#2a1a52', `stroke="#c59bff" stroke-width="5"`) + fois(22, (i) => { const x = 150 + i * 62, y = 168 + h() * 60; return R(x - 3, 160, 6, 84, '#0a0520', 'rx="3"') + R(x - 16, y, 32, 18, C[i % 5], `rx="5" stroke="${ENCRE}" stroke-width="3"`); }) + fois(12, (i) => bouton(190 + i * 112, 140, 16, C[i % 5], -120 + h() * 240)))
      + gauche(L('M-10 340L150 300L196 420', '#c9b8f2', 13) + G(206, 482, L('M-48-34q-10 96 48 100q58-4 48-100', '#c9b8f2', 9) + R(-34, -76, 68, 124, '#dfe6f2', `rx="34" stroke="${ENCRE}" stroke-width="6"`) + L(fois(5, (i) => `M-28 ${-48 + i * 20}h56`), '#7a6aa8', 5) + R(-34, 6, 68, 14, '#7c4bd1'), 1.15, -18))
      + droite(G(280, 560, L('M-90 20C-90-110 90-110 90 20', '#ff6f9f', 20) + R(-116, 0, 52, 100, '#2a1a52', `rx="24" stroke="#ff6f9f" stroke-width="8"`) + R(64, 0, 52, 100, '#2a1a52', `rx="24" stroke="#ff6f9f" stroke-width="8"`)))
      + haut(cadran(60, 80, 0.46, -28) + cadran(332, 84, 0.46, 34) + fois(3, (i) => colonne(18 + i * 38, 270, 3 + Math.floor(h() * 5))) + fois(3, (i) => colonne(260 + i * 38, 270, 3 + Math.floor(h() * 5))));
  }

  /* ---------- Les deux examens : l'académie, les deux portes A et D, les toques lancées, l'horloge des 120 minutes ---------- */
  function academie() {
    const h = des(101), VIOLET = '#9b6bff', ORANGE = '#ff9f45';
    const toque = (x, y, s, a, c) => G(x, y, F('M-40 2V32Q0 54 40 32V2L0 20z', '#241650', `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`) + F('M0-32L78 0L0 32L-78 0z', '#3a2478', `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`) + L('M0 0L52 12V50', c, 5) + R(44, 46, 16, 22, c, 'rx="4"') + rond(0, 0, 8, c), s, a);
    const diplome = (x, y, s, a) => G(x, y, R(-62, -20, 124, 40, '#fff3c8', `rx="8" stroke="${ENCRE}" stroke-width="5"`) + `<ellipse cx="-62" cy="0" rx="10" ry="20" fill="#e8d59a" stroke="${ENCRE}" stroke-width="5"/>` + R(-9, -22, 18, 44, '#e2364f') + F('M-6 20l-14 30 14-6 8 12 6-36z', '#e2364f'), s, a);
    const porte = (x, y, s, c, lettre) => G(x, y, lueur('ex-' + lettre + Math.round(x), 0, -60, 170, 190, c, 0.4) + F('M-84 90V-80Q-84-170 0-170T84-80V90z', '#fff3dc', `stroke="${ENCRE}" stroke-width="7"`) + F('M-64 90V-78Q-64-148 0-148T64-78V90z', c, `stroke="${ENCRE}" stroke-width="6"`) + L('M0-146V90', ENCRE, 4, 'opacity=".5"') + rond(-14, 10, 8, '#fff3dc') + rond(14, 10, 8, '#fff3dc') + T(0, -62, lettre, 74, '#fff3dc'), s);
    const horloge = (x, y, s) => G(x, y, rond(0, 0, 66, '#fff3dc', `stroke="#c98a26" stroke-width="13"`) + fois(12, (i) => G(0, 0, L('M0-50v8', ENCRE, 5), 1, i * 30)) + L('M0 0V-40M0 0L28 14', ENCRE, 8) + rond(0, 0, 8, '#e2364f'), s);
    const copie = (x, y, a) => G(x, y, R(-34, -22, 68, 48, '#fff3dc', `rx="3" stroke="${ENCRE}" stroke-width="3"`) + fois(3, (i) => rond(-22, -10 + i * 13, 4.5, i === 1 ? '#3a1a55' : 'none', `stroke="#3a1a55" stroke-width="2"`) + R(-12, -13 + i * 13, 34, 5, '#8a6a9a', 'rx="2"')), 1, a);
    return ciel(etoiles(h, 60, 300) + toque(1110, 100, 0.9, -16, '#ffc83d') + toque(1300, 190, 1.25, 11, VIOLET) + toque(1470, 90, 0.7, 24, ORANGE) + toque(1060, 330, 0.5, -30, ORANGE) + toque(300, 360, 1.05, -14, '#ffc83d') + toque(200, 520, 0.6, 20, VIOLET) + toque(1420, 420, 0.8, -8, '#ffc83d')
        + diplome(1220, 370, 0.9, -18) + diplome(420, 470, 0.75, 14) + horloge(1390, 300, 0.75))
      + sol(R(0, 130, 1600, 130, '#4a2448') + fois(3, (j) => R(0, 130 + j * 44, 1600, 8, '#c98a26', 'opacity=".7"')) + fois(13, (i) => copie(70 + i * 126, 166 + (i % 2) * 44, h() * 20 - 10)))
      + gauche(porte(118, 590, 1.2, VIOLET, 'A')) + droite(porte(282, 590, 1.2, ORANGE, 'D'))
      + haut(toque(56, 58, 0.52, -16, VIOLET) + toque(334, 74, 0.6, 14, ORANGE) + porte(56, 214, 0.42, VIOLET, 'A') + porte(334, 214, 0.42, ORANGE, 'D'));
  }

  Object.assign(DECORS, {
    'deux-examens': { art: academie, gens: [], fond: 'linear-gradient(#121040,#29215e 46%,#55357a 76%,#1a1030)' },
    intro: { art: centrale, gens: [], fond: 'linear-gradient(#121244,#2e1a66 40%,#8a3a7a 74%,#d87f5c 90%,#3a1a3a)' },
    modeles: { art: astres, gens: [], fond: 'linear-gradient(#070b24,#15154c 48%,#2c1b5e 82%,#140b2c)' },
    'messages-api': { art: poste, gens: [], fond: 'linear-gradient(#0b4050,#16345c 44%,#3f2672 80%,#1f0f38)' },
    'mcp-bases': { art: standard, gens: [], fond: 'linear-gradient(#230f0a,#4d2216 40%,#763a2c 72%,#2a0f1a)' },
    'claude-code-bases': { art: carrefour, gens: [], fond: 'linear-gradient(#0a0d28,#1b1a46 46%,#402b5e 76%,#14101f)' },
    'sdk-managed-agents': { art: theatre, gens: [], fond: 'linear-gradient(#17051a,#380e34 45%,#5c1a3a 78%,#220b16)' },
    'contexte-memoire': { art: fondue, gens: [], fond: 'linear-gradient(#1c1c46,#482a5c 36%,#9c4660 66%,#d98f4c 85%,#4a1f1a)' },
    'prompt-caching': { art: reserve, gens: [], fond: 'linear-gradient(#1a0c22,#3e172c 46%,#743620 82%,#2a120c)' },
    'decouverte-progressive': { art: carte, gens: [], fond: 'linear-gradient(#171d4a,#443260 34%,#9a5c50 68%,#c98e5c 84%,#4a2a1c)' },
    'choix-modele-effort': { art: studio, gens: [], fond: 'linear-gradient(#0c0922,#201148 46%,#3b1a5c 76%,#130a26)' },
  });
})();
