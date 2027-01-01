/* Les décors des quartiers « Concevoir », « Brancher » et du début de « Tenir en production » : chacun rappelle le bâtiment de sa leçon. Rien n'y bouge. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, faisceau, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const ct = (e = 5) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* Une roue dentée. */
  const roue = (x, y, r, c, n = 10) => G(x, y, fois(n, (i) => G(0, 0, R(-r * 0.14, -r * 1.24, r * 0.28, r * 0.4, c, `rx="3"`), 1, (i * 360) / n)) + rond(0, 0, r, c) + rond(0, 0, r * 0.4, ENCRE, 'opacity=".6"'));
  const nuage = (x, y, s, c = '#fff', o = 0.8) => G(x, y, F('M-80 20a34 34 0 0 1 26-48a46 46 0 0 1 84-8a36 36 0 0 1 50 56z', c), s, 0, `opacity="${o}"`);

  /* ---------- Déléguer : d'un côté le bureau de l'humain, de l'autre les circuits de la machine ---------- */
  function moitie() {
    const h = des(47);
    const postit = (x, y, a, c) => G(x, y, R(-38, -38, 76, 76, c) + L('M-22-12H22M-22 4H14M-22 20H20', '#6b3a22', 5) + rond(0, -36, 8, '#e2364f'), 1, a);
    const piste = (x, y) => { const a = 60 + h() * 150, b = (h() > 0.5 ? 1 : -1) * (30 + h() * 60); return L(`M${x} ${y}h${a.toFixed(0)}l34 ${b.toFixed(0)}h${(40 + h() * 90).toFixed(0)}`, '#4be3df', 4, 'opacity=".45"') + rond(x, y, 8, ENCRE, 'stroke="#4be3df" stroke-width="4"'); };
    const puce = (x, y, s) => G(x, y, fois(4, (i) => R(-64, -36 + i * 22, 128, 8, '#c9b8f2') + R(-36 + i * 22, -64, 8, 128, '#c9b8f2')) + R(-48, -48, 96, 96, '#14294a', `rx="10" ${ct(6)}`) + rond(0, 0, 18, '#4be3df') + rond(0, 0, 34, '#4be3df', 'opacity=".2"'), s);
    const tasse = (x, y, s) => G(x, y, L('M-14-62q-14-18 0-34M16-64q-14-18 0-34', '#fff3dc', 6, 'opacity=".6"') + L('M44-26q40 0 30 30t-36 22', '#e2364f', 13) + F('M-52-44H52L44 40Q40 54 24 54H-24Q-40 54-44 40z', '#e2364f', ct()), s);
    const plante = (x, y, s) => G(x, y, F('M0-30C-70-50-66-110-20-96C-40-150 20-170 24-100C70-130 90-70 0-30z', '#2f9f6f', ct()) + F('M-34-30H34L26 30H-26z', '#c98a26', ct()), s);
    return ciel(lueur('dl-h', 240, 170, 300, 260, '#ffb067', 0.35) + lueur('dl-m', 1370, 200, 300, 280, '#4be3df', 0.25) + postit(250, 420, -9, '#ffd96b') + postit(360, 500, 8, '#ff9fc0') + postit(190, 545, 5, '#c9f4ff') + fois(8, (i) => piste(1170 + (i % 2) * 70 + h() * 60, 150 + i * 60)) + puce(1330, 170, 1) + puce(1180, 430, 0.6) + roue(1430, 420, 62, '#7c4bd1') + roue(1350, 496, 34, '#4be3df', 8)
        + L('M800 0l-30 120 44 90-40 130', '#fff3dc', 4, 'opacity=".18" stroke-dasharray="16 14"'))
      + sol(R(0, 176, 800, 84, '#7a4630') + R(0, 172, 800, 8, '#c98a26') + R(800, 176, 800, 84, '#14294a') + R(800, 172, 800, 8, '#4be3df') + fois(9, (i) => L(`M${830 + i * 86} 196v20l24 20v30`, '#4be3df', 4, 'opacity=".5"') + rond(830 + i * 86, 196, 6, '#4be3df'))
        + tasse(130, 130, 0.9) + plante(560, 150, 0.85) + G(700, 150, R(-44, -30, 88, 56, '#fff3dc', `rx="5" ${ct(4)}`) + L('M-28-12H28M-28 4H14', '#8a6a9a', 5), 1, -8)
        + G(900, 140, L('M60 40V0L14-16', '#c9b8f2', 14) + L('M14-16l-34-18M14-16l-36 14', '#c9b8f2', 9) + rond(60, 0, 13, '#7c4bd1', ct(4)) + R(36, 32, 48, 14, '#7c4bd1', `rx="5" ${ct(4)}`)) + puce(1490, 130, 0.5))
      + gauche(plante(96, 640, 1.5) + tasse(236, 652, 1)) + droite(roue(300, 600, 78, '#3a5a9a', 12) + roue(200, 664, 40, '#4be3df', 8))
      + haut(postit(54, 70, -9, '#ffd96b') + postit(62, 176, 8, '#ff9fc0') + puce(332, 82, 0.62) + roue(330, 200, 30, '#7c4bd1'));
  }

  /* ---------- Les patterns : le métro, des lignes, des correspondances ---------- */
  function metro() {
    const h = des(53);
    const ligne = (d, c, stations) => L(d, ENCRE, 20) + L(d, c, 12) + stations.map(([x, y]) => rond(x, y, 14, '#fff3dc', ct(5))).join('');
    const rame = (x, y, s, c) => G(x, y, R(-70, -110, 140, 190, c, `rx="38" ${ct(7)}`) + R(-50, -80, 100, 72, '#14102a', `rx="16"`) + L('M0-80v72', c, 7) + rond(-34, 40, 13, '#ffe9a8') + rond(34, 40, 13, '#ffe9a8') + rond(-34, 40, 26, '#ffe9a8', 'opacity=".22"') + rond(34, 40, 26, '#ffe9a8', 'opacity=".22"') + R(-26, -100, 52, 12, '#ffd96b', 'rx="4"'), s);
    const carreaux = L(fois(23, (i) => `M${i * 72} 0v640`) + fois(9, (i) => `M0 ${i * 72 + 30}h1600`), '#ffffff', 1, 'opacity=".06"');
    return ciel(carreaux + ligne('M1660 190H1530L1450 110H1360L1300 50V-20', '#4be3df', [[1530, 190], [1450, 110], [1300, 50]]) + ligne('M1660 300H1490L1380 410V520L1270 640', '#ff6fc8', [[1490, 300], [1380, 410], [1380, 500]])
        + ligne('M1550-20V60L1390 220V330L1290 430H1170V660', '#ffd96b', [[1550, 60], [1390, 220], [1390, 320], [1170, 430]]) + ligne('M-60 330H150L260 440H380L440 500V660', '#4be3df', [[150, 330], [260, 440], [390, 450]]) + ligne('M-60 560H120L300 380V280', '#ffd96b', [[120, 560], [210, 470], [300, 380]]) + ligne('M-60 470H200L320 590H520', '#ff6fc8', [[200, 470], [320, 590]]))
      + sol(R(0, 150, 1600, 66, '#3a3468') + R(0, 150, 1600, 9, '#ffd96b') + fois(40, (i) => rond(20 + i * 40, 168, 4, '#ffd96b', 'opacity=".6"')) + R(0, 216, 1600, 44, '#0a0818') + fois(32, (i) => L(`M${i * 52} 222l-10 36`, '#4a3a5a', 10)) + L('M0 232H1600M0 250H1600', '#c9b8f2', 5)
        + [420, 1120].map((x) => G(x, 120, R(-80, 0, 160, 14, '#c98a26', `rx="5" ${ct(4)}`) + R(-80, -34, 160, 14, '#c98a26', `rx="5" ${ct(4)}`) + L('M-64 14v18M64 14v18M-64-34v34M64-34v34', '#c9b8f2', 7))).join('') + rame(800, 140, 0.62, '#ff6fc8'))
      + gauche(G(128, 500, R(-7, 0, 14, 220, '#c9b8f2') + rond(0, -40, 66, '#2a4bd1', 'stroke="#fff3dc" stroke-width="10"') + T(0, -12, 'M', 80, '#fff3dc'))) + droite(rame(270, 590, 1.25, '#4be3df'))
      + haut(ligne('M-10 44H50L96 90V150', '#4be3df', [[50, 44], [96, 140]]) + ligne('M400 60H350L296 114V200L340 244H400', '#ff6fc8', [[350, 60], [296, 190]]) + ligne('M-10 200H40L96 256', '#ffd96b', [[40, 200]]));
  }

  /* ---------- Surfaces et runtimes : l'aéroport au soleil couchant, départs et piste ---------- */
  function aeroport() {
    const h = des(59);
    const avion = (x, y, s, a, c = '#fff3dc', sens = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s * sens} ${s})">${L('M-90 4Q-220 10-330 16', '#fff', 7, 'opacity=".35"')}${F('M-80-6Q-20-24 70-14Q104-8 100 4Q90 18 40 18H-60Q-84 14-80-6z', c, ct(4))}${F('M-70-4L-94-50H-68L-40-8zM-8 2L-46 56H-14L34 6z', '#e2364f', ct(4))}${fois(5, (i) => rond(-24 + i * 20, -4, 5, '#2a4b7a'))}</g>`;
    const tableauD = (x, y) => G(x, y, R(-14, -40, 318, 184, '#14102a', `rx="12" ${ct(6)}`) + fois(3, (i) => R(10 + i * 100, -28, 70, 10, '#ffc83d', 'rx="3"')) + fois(5, (j) => fois(13, (i) => R(i * 22, j * 24, 18, 19, '#2a2450', 'rx="2"') + (h() > 0.35 ? R(i * 22 + 4, j * 24 + 7, 10, 5, i < 9 ? '#fff3dc' : j % 2 ? '#52e28a' : '#ffc83d') : ''))));
    const valise = (x, y, w, t, c, a = 0) => G(x, y, L(`M-16 ${-t / 2}v-18h32v18`, '#c9b8f2', 8) + R(-w / 2, -t / 2, w, t, c, `rx="12" ${ct()}`) + R(-w / 2 + 16, -t / 2, 10, t, '#fff3dc', 'opacity=".5"') + R(w / 2 - 26, -t / 2, 10, t, '#fff3dc', 'opacity=".5"'), 1, a);
    const manche = G(0, 0, R(-4, 0, 8, 170, '#c9b8f2') + F('M4 0L100 16V34L4 44z', '#fff3dc', ct(4)) + F('M4 0L28 4V40L4 44zM52 8L76 12V36L52 40z', '#ff7a3d'));
    return ciel(etoiles(h, 50, 170) + nuage(1500, 90, 1, '#f0b0c8', 0.4) + nuage(250, 470, 1.3, '#f0b0c8', 0.35) + nuage(1180, 520, 1, '#ffd0a0', 0.4) + avion(1080, 100, 0.9, -14) + avion(1420, 390, 1.15, 8, '#c9f4ff', -1) + avion(330, 400, 0.85, -22) + tableauD(1150, 180))
      + sol(F('M0 120H1600V260H0z', '#2a1c44') + F('M690 120H910L1240 260H360z', '#17122c') + fois(5, (i) => F(`M${796 - i} ${128 + i * i * 5 + i * 8}h${8 + i * 2}l${i} ${10 + i * 5}h-${8 + i * 4}z`, '#fff3dc')) + fois(8, (i) => [-1, 1].map((s) => rond(800 + s * (125 + i * 46), 128 + i * 19, 4 + i, i % 2 ? '#4be3df' : '#ffc83d') + rond(800 + s * (125 + i * 46), 128 + i * 19, 12 + i * 2, i % 2 ? '#4be3df' : '#ffc83d', 'opacity=".22"')).join(''))
        + fois(10, (i) => R(60 + i * 34, 92, 24, 30, '#ffd98a', 'rx="3" opacity=".75"')) + R(40, 80, 360, 14, '#c9b8f2', 'rx="6"') + fois(9, (i) => R(1210 + i * 38, 96, 26, 26, '#ffd98a', 'rx="3" opacity=".7"')) + R(1190, 84, 360, 14, '#c9b8f2', 'rx="6"'))
      + gauche(G(150, 430, manche, 1.4)) + droite(valise(262, 640, 150, 112, '#7c4bd1') + valise(292, 552, 108, 66, '#e2364f', -5) + valise(150, 664, 76, 66, '#2f9f8f', 4))
      + haut(avion(70, 74, 0.44, -14) + avion(322, 196, 0.42, 10, '#c9f4ff', -1) + G(318, 40, manche, 0.6) + nuage(50, 210, 0.6, '#f0b0c8', 0.5));
  }

  /* ---------- Architecture et valeur : le plan d'architecte, cotes, compas et équerre ---------- */
  function plan() {
    const BL = '#dcecff';
    const cote = (x0, y0, x1, y1) => { const v = x0 === x1; return L(`M${x0} ${y0}L${x1} ${y1}` + (v ? `M${x0 - 10} ${y0}h20M${x1 - 10} ${y1}h20` : `M${x0} ${y0 - 10}v20M${x1} ${y1 - 10}v20`), BL, 3, 'opacity=".75"') + F(v ? `M${x0} ${y0}l-6 16h12zM${x1} ${y1}l-6-16h12z` : `M${x0} ${y0}l16-6v12zM${x1} ${y1}l-16-6v12z`, BL, 'opacity=".75"'); };
    const etages = (x, y, s) => G(x, y, fois(5, (i) => G(0, -i * 44, F('M-80 0L0-30L80 0L0 30z', i === 4 ? '#ffc83d' : 'none', `stroke="${BL}" stroke-width="3" ${i === 4 ? 'fill-opacity=".45"' : ''}`) + (i < 4 ? L('M-80 0v-44M80 0v-44M0 30v-44', BL, 3) : ''))), s);
    const compas = (x, y, s) => G(x, y, L('M0-130L-56 60M0-130L56 60', '#dfe6f2', 14) + F('M-56 60l-8 30 16-24zM56 60l10 30-18-22z', '#ffc83d') + rond(0, -134, 20, '#c98a26', ct()) + R(-6, -178, 12, 36, '#dfe6f2', 'rx="5"') + L('M-36-6Q0 14 36-6', '#c98a26', 7) + L('M-64 90Q0 130 66 88', BL, 3, 'stroke-dasharray="8 10"'), s);
    const equerre = (x, y, s, a) => G(x, y, F('M-110 80H110L-110-120z M-70 44H32L-70-50z', '#ffd96b', `fill-rule="evenodd" fill-opacity=".85" ${ct()}`) + L(fois(10, (i) => `M${-96 + i * 20} 80v-${i % 2 ? 10 : 18}`), ENCRE, 3), s, a);
    const grille = L(fois(33, (i) => `M${i * 50} 0v640`) + fois(13, (i) => `M0 ${i * 50 + 20}h1600`), BL, 1, 'opacity=".12"') + L(fois(9, (i) => `M${i * 200} 0v640`) + fois(4, (i) => `M0 ${i * 200 + 20}h1600`), BL, 1.5, 'opacity=".2"');
    return ciel(grille + G(1060, 60, L('M0 0H400V230H0zM0 120H150V230M150 120H210M260 120H400M240 0V80M240 120V230', BL, 5, 'opacity=".8"') + L('M210 120a50 50 0 0 0 50 50V120M150 60a44 44 0 0 1-44-44', BL, 2.5, 'opacity=".7"')) + cote(1060, 320, 1460, 320) + cote(1500, 60, 1500, 290) + etages(300, 540, 1.1) + cote(170, 340, 170, 545) + cote(190, 600, 420, 600) + rond(1280, 450, 80, 'none', `stroke="${BL}" stroke-width="2.5" stroke-dasharray="10 8" opacity=".6"`) + rond(1280, 450, 4, BL))
      + sol(R(0, 170, 1600, 90, '#5a3a2a') + R(0, 166, 1600, 8, '#a8693f') + [[90, 190, 300], [130, 220, 260], [1230, 196, 310]].map(([x, y, l]) => R(x, y, l, 34, '#3f6ab8', `rx="17" ${ct(4)}`) + `<ellipse cx="${x + l}" cy="${y + 17}" rx="12" ry="17" fill="#dcecff" ${ct(4)}/>`).join('')
        + R(520, 190, 560, 26, '#ffd96b', `rx="4" ${ct(4)}`) + L(fois(28, (i) => `M${536 + i * 20} 190v${i % 5 ? 8 : 14}`), ENCRE, 3) + etages(800, 150, 0.6) + compas(1150, 110, 0.5))
      + gauche(compas(150, 590, 1.15)) + droite(equerre(260, 590, 0.9, 0))
      + haut(compas(56, 130, 0.55) + equerre(330, 100, 0.42, -14) + etages(330, 262, 0.42) + cote(20, 240, 116, 240));
  }

  /* ---------- Connexions : le téléphérique entre les sommets enneigés ---------- */
  function telepherique() {
    const h = des(61);
    const cabine = (x, y, s, c) => G(x, y, L('M0-80V-40', '#c9b8f2', 9) + rond(0, -82, 12, '#dfe6f2', ct(4)) + R(-62, -40, 124, 112, c, `rx="30" ${ct(6)}`) + R(-48, -24, 42, 46, '#ffe9a8', 'rx="8"') + R(6, -24, 42, 46, '#ffe9a8', 'rx="8"') + R(-52, 40, 104, 10, '#fff3dc', 'rx="4"'), s);
    const sapin = (x, y, s) => G(x, y, R(-6, 0, 12, 22, '#4a2414') + F('M0-100L36-40H20L48 6H-48L-20-40H-36z', '#1f4a5a') + F('M0-100L18-70L0-76L-18-70z', '#fff'), s);
    const neige = fois(110, () => rond(h() * 1600, h() * 640, 1.5 + h() * 3, '#fff', `opacity="${(0.25 + h() * 0.55).toFixed(2)}"`));
    const y1 = (x) => 340 - x * 0.16, y2 = (x) => 240 + x * 0.17;
    return ciel(neige + L(`M-40 ${y1(-40)}L1640 ${y1(1640)}`, ENCRE, 7) + L(`M-40 ${y2(-40)}L1640 ${y2(1640)}`, ENCRE, 7) + cabine(1190, y1(1190) + 82, 0.9, '#e2364f') + cabine(1440, y1(1440) + 62, 0.65, '#ffc83d') + cabine(300, y2(300) + 90, 1, '#2f9f8f') + nuage(1420, 470, 1.2, '#fff', 0.35) + nuage(140, 130, 0.8, '#fff', 0.14))
      + sol(F('M0 170L200 20L330 120L470 60L640 190L800 100L990 200L1180 30L1330 130L1450 70L1600 160V260H0z', '#4a4a82') + F('M200 20l60 45-30-6-22 22-18-20-34 14zM1180 30l62 42-34-4-20 18-18-20-32 16zM470 60l50 40-28-6-18 18-16-16-26 12z', '#fff') + F('M0 220Q300 150 600 214T1150 200T1600 210V260H0z', '#dfe6ff')
        + [[60, 200, 1], [130, 220, 0.7], [470, 214, 0.6], [1080, 212, 0.8], [1470, 198, 1.1], [1550, 224, 0.75], [690, 226, 0.55]].map((a) => sapin(...a)).join('') + cabine(800, 130, 0.6, '#7c4bd1') + L('M800 0V80', ENCRE, 5))
      + gauche(L('M90 720L130 330M170 720L130 330M98 640L164 560M108 550L156 470M162 640L98 560M156 550L108 470', '#241c48', 12) + rond(130, 326, 24, '#c9b8f2', ct()) + sapin(250, 672, 1.4))
      + haut(L('M-10 30L400 96', ENCRE, 4) + cabine(58, 82, 0.46, '#e2364f') + cabine(332, 124, 0.46, '#2f9f8f') + sapin(40, 262, 0.6) + sapin(356, 250, 0.7));
  }

  /* ---------- RAG : la salle des archives, fichier à tiroirs, pages trouvées et loupe ---------- */
  function archives() {
    const h = des(67);
    const page = (x, y, a, s, sur) => G(x, y, R(-40, -54, 80, 108, '#f2fbf6', `rx="5" ${ct(3.5)}`) + fois(6, (i) => R(-28, -40 + i * 16, 36 + h() * 20, 6, '#5a7a72', 'rx="3"')) + (sur ? R(-30, -11, 60, 13, '#ffe45c', 'opacity=".65"') : ''), s, a);
    const fichier = (x, y, col, lig) => R(x - 12, y - 12, col * 80 + 18, lig * 52 + 18, '#5a3a20', `rx="8" ${ct()}`) + fois(col, (i) => fois(lig, (j) => { const ouvert = h() > 0.9; return R(x + i * 80, y + j * 52, 74, 46, ouvert ? '#c98a5a' : '#8a5a34', `rx="4" ${ct(3)}`) + R(x + i * 80 + 22, y + j * 52 + 10, 30, 12, '#fff3dc', 'rx="2"') + R(x + i * 80 + 27, y + j * 52 + 29, 20, 6, '#ffc83d', 'rx="3"') + (ouvert ? R(x + i * 80 + 12, y + j * 52 - 16, 50, 16, '#f2fbf6', ct(2.5)) : ''); }));
    const loupe = (x, y, s) => G(x, y, L('M52 52L140 140', ENCRE, 38) + L('M52 52L140 140', '#c98a26', 26) + rond(0, 0, 82, '#dff6ff', 'fill-opacity=".2" stroke="#ffc83d" stroke-width="16"') + L('M-50-14A52 52 0 0 1-14-50', '#fff', 9), s);
    const lampe = (x, y, s) => G(x, y, L('M0 40V-6', '#c98a26', 9) + R(-34, 36, 68, 12, '#c98a26', `rx="5" ${ct(3)}`) + F('M-56-6Q-52-40 0-40T56-6z', '#2fbf8f', ct()), s);
    return ciel(lueur('ar-a', 1300, 190, 300, 240, '#9affd0', 0.25) + fichier(190, 370, 3, 5) + fichier(1190, 370, 4, 5) + page(1330, 70, -16, 0.7) + page(1290, 220, 7, 1.25, true) + page(1450, 110, 19, 0.75) + page(1160, 290, 10, 0.55) + page(1480, 290, -9, 0.9) + page(280, 300, 14, 0.8, true) + page(420, 330, -12, 0.5) + loupe(1300, 215, 0.95))
      + sol(R(0, 180, 1600, 30, '#8a5a34', ct()) + R(0, 210, 1600, 50, '#3a2416') + fois(9, (i) => L(`M${i * 200 + 60} 210v50`, '#5a3a20', 18)) + [120, 620, 980, 1480].map((x) => lueur('ar-l' + x, x, 170, 120, 60, '#d8ffb0', 0.45) + lampe(x, 132, 1)).join('') + page(320, 168, 82, 0.6) + page(800, 166, -80, 0.65, true) + page(1240, 170, 86, 0.55))
      + gauche(L('M90 720L190 250M200 720L300 250', '#c98a26', 15) + fois(9, (i) => L(`M${102 + i * 11.8} ${666 - i * 52}h108`, '#a8693f', 11))) + droite(loupe(240, 560, 0.9))
      + haut(page(50, 72, -14, 0.62) + page(348, 176, 12, 0.6, true) + loupe(322, 70, 0.42) + page(60, 206, 10, 0.5));
  }

  /* ---------- Ancrage : le port la nuit, la chaîne, les bouées, les mâts ---------- */
  function port() {
    const h = des(71);
    const maillons = (x, y, n, a, s = 1) => G(x, y, fois(n, (i) => (i % 2 ? R(-6, i * 36 - 8, 12, 48, '#c9d4ea', `rx="6" ${ct(3)}`) : `<rect x="-19" y="${i * 36 - 8}" width="38" height="50" rx="19" fill="none" stroke="${ENCRE}" stroke-width="17"/><rect x="-19" y="${i * 36 - 8}" width="38" height="50" rx="19" fill="none" stroke="#c9d4ea" stroke-width="9"/>`)), s, a);
    const voilier = (x, y, s, c) => G(x, y, L('M0 0V-190', '#dfe6f2', 6) + F('M8-184Q90-100 84-24H8z', '#fff3dc', ct(4)) + F('M-8-160Q-70-90-66-24H-8z', c, ct(4)) + F('M-100-8H110L78 34H-68z', '#7a4630', ct()), s);
    const mouette = (x, y, s) => G(x, y, L('M-34 0Q-16-20 0 0Q16-20 34 0', '#fff', 7), s);
    const bouee = (x, y, s) => G(x, y, F('M-34 30L-18-40H18L34 30z', '#e2364f', ct()) + F('M-27 2L-22-18H22L27 2z', '#fff3dc') + rond(0, -54, 13, '#ffe45c', ct(4)) + rond(0, -54, 28, '#ffe45c', 'opacity=".22"') + `<ellipse cy="32" rx="46" ry="13" fill="#3a2a4a" ${ct(4)}/>`, s);
    const barre = (x, y, s) => G(x, y, fois(8, (i) => G(0, 0, R(-9, -122, 18, 70, '#a8693f', `rx="9" ${ct(4)}`), 1, i * 45)) + rond(0, 0, 74, 'none', `stroke="${ENCRE}" stroke-width="30"`) + rond(0, 0, 74, 'none', 'stroke="#c98a5a" stroke-width="20"') + rond(0, 0, 22, '#ffc83d', ct()), s);
    const vagues = (y, c) => F(`M0 ${y}q50-22 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V260H0z`, c);
    return ciel(etoiles(h, 90, 420) + lueur('po-l', 1330, 130, 200, 200, '#fff3dc', 0.4) + rond(1330, 130, 58, '#fff3dc') + rond(1310, 116, 10, '#e8dcc0') + rond(1346, 148, 14, '#e8dcc0') + mouette(1120, 300, 1) + mouette(1190, 262, 0.6) + mouette(1440, 280, 0.8) + mouette(330, 330, 0.9) + mouette(400, 370, 0.55) + voilier(1200, 520, 0.9, '#ff9fc0') + voilier(1440, 480, 0.6, '#4be3df') + voilier(320, 540, 0.8, '#ffd96b'))
      + sol(vagues(110, '#1c4a72') + vagues(160, '#123a5e') + bouee(190, 130, 0.9) + bouee(1390, 146, 0.75) + bouee(760, 160, 0.6) + vagues(206, '#0a2642') + [500, 620, 1000, 1120].map((x) => R(x - 20, 150, 40, 110, '#5a3a2a', `rx="6" ${ct()}`) + R(x - 26, 142, 52, 18, '#a8693f', `rx="7" ${ct(4)}`)).join('') + L('M500 170q60 60 120 0M1000 170q60 60 120 0', '#e8c890', 9) + fois(9, (i) => L(`M${80 + i * 180} ${196 + (i % 3) * 16}h60`, '#fff3dc', 4, 'opacity=".25"')))
      + gauche(maillons(70, 180, 15, -8)) + droite(barre(266, 584, 0.95))
      + haut(rond(332, 66, 30, '#fff3dc') + mouette(56, 60, 0.7) + mouette(96, 96, 0.45) + maillons(40, 120, 5, -6, 0.6) + bouee(340, 216, 0.6));
  }

  /* ---------- Outils et moindre privilège : le serrurier, un mur de clés et une seule allumée ---------- */
  function serrurier() {
    const h = des(73);
    const cle = (x, y, s, a, c) => G(x, y, rond(0, 0, 24, 'none', `stroke="${c}" stroke-width="13"`) + R(-7, 20, 14, 84, c) + R(7, 72, 22, 11, c) + R(7, 93, 16, 11, c), s, a);
    const bonne = (x, y, s, a) => G(x, y, rond(0, 44, 96, '#ffd96b', 'opacity=".16"') + rond(0, 44, 60, '#ffd96b', 'opacity=".18"'), s) + cle(x, y, s, a, '#ffd96b');
    const rangee = (x, y, n, pas, choisie) => R(x - 40, y - 52, n * pas + 14, 14, '#a8693f', `rx="6" ${ct(4)}`) + fois(n, (i) => L(`M${x + i * pas} ${y - 40}v16`, '#c9b8f2', 5) + (i === choisie ? bonne(x + i * pas, y, 1, 0) : cle(x + i * pas, y, 0.8 + h() * 0.25, h() * 8 - 4, '#6f8a7a')));
    const cadenas = (x, y, s, c) => G(x, y, L('M-34 0V-34a34 34 0 0 1 68 0V0', '#c9d4ea', 16) + R(-54, -6, 108, 92, c, `rx="18" ${ct()}`) + rond(0, 30, 13, ENCRE) + F('M-7 34H7L11 60H-11z', ENCRE), s);
    const serrure = (x, y, s) => G(x, y, R(-60, -84, 120, 168, '#c98a26', `rx="58" ${ct(7)}`) + rond(0, -22, 24, ENCRE) + F('M-13-10H13L24 48H-24z', ENCRE), s);
    return ciel(serrure(1420, 150, 0.9) + rangee(1090, 250, 3, 80, 1) + rangee(1080, 450, 6, 80, -1) + rangee(210, 350, 4, 78, -1) + rangee(170, 510, 5, 78, -1))
      + sol(R(0, 180, 1600, 80, '#6b4a24') + R(0, 176, 1600, 9, '#c98a26') + cadenas(150, 120, 0.75, '#7c4bd1') + cadenas(260, 146, 0.5, '#2f9f8f') + cadenas(1430, 132, 0.65, '#e2364f') + fois(5, (i) => cle(520 + i * 38, 206, 0.45, 62 + i * 9, '#a8b8a0')) + cle(1010, 200, 0.6, -104, '#a8b8a0') + cadenas(800, 136, 0.6, '#c98a26') + bonne(870, 196, 0.55, 96))
      + gauche(cadenas(150, 570, 1.35, '#2f9f8f')) + droite(G(250, 470, rond(0, 0, 62, 'none', `stroke="#c9d4ea" stroke-width="12"`)) + cle(214, 522, 1.1, 24, '#6f8a7a') + cle(262, 532, 1.25, -2, '#ffd96b') + cle(306, 514, 0.95, -30, '#6f8a7a'))
      + haut(cle(40, 40, 0.65, 4, '#6f8a7a') + cle(90, 44, 0.65, -4, '#6f8a7a') + cle(338, 52, 0.75, 0, '#ffd96b') + rond(338, 88, 40, '#ffd96b', 'opacity=".18"') + cadenas(54, 216, 0.44, '#7c4bd1') + serrure(340, 214, 0.42));
  }

  /* ---------- Identité et secrets : la salle des coffres, lasers, molettes et empreinte ---------- */
  function coffres() {
    const h = des(79);
    const casiers = (x, y, col, lig) => fois(col, (i) => fois(lig, (j) => R(x + i * 78, y + j * 62, 72, 56, '#3a4a6a', `rx="5" ${ct(3)}`) + rond(x + i * 78 + 20, y + j * 62 + 28, 7, '#c9d4ea') + R(x + i * 78 + 36, y + j * 62 + 22, 26, 12, h() > 0.85 ? '#ffd96b' : '#222c48', 'rx="3"')));
    const molette = (x, y, r) => rond(x, y, r * 1.18, '#5a6a8a', ct(7)) + rond(x, y, r, '#c9d4ea', ct(4)) + fois(24, (i) => G(x, y, L(`M0 ${-r + 4}v${i % 3 ? 7 : 14}`, ENCRE, 3), 1, i * 15)) + rond(x, y, r * 0.45, '#5a6a8a', ct(4)) + L(`M${x} ${y - r * 0.4}v${r * 0.8}M${x - r * 0.4} ${y}h${r * 0.8}`, '#c9d4ea', 9) + F(`M${x - 10} ${y - r * 1.18 - 16}h20l-10 20z`, '#ff5c7a');
    const empreinte = (x, y, s) => G(x, y, rond(0, 0, 96, '#4be3df', 'opacity=".12"') + R(-76, -92, 152, 184, 'none', 'rx="26" stroke="#4be3df" stroke-width="4" stroke-dasharray="34 22"') + L('M-44 40Q-56-50 2-54T48 14M-26 58Q-38-32 2-36T30 6q4 30 14 38M-8 66Q-22-14 2-18q14 0 13 26t14 40M4 4q-2 40 8 62', '#4be3df', 6), s);
    const lingot = (x, y) => F(`M${x} ${y}l14-26h64l14 26z`, '#ffd96b', ct(3.5)) + F(`M${x + 14} ${y - 26}h64l-5 9h-54z`, '#fff0b0');
    const laser = (x0, y0, x1, y1) => L(`M${x0} ${y0}L${x1} ${y1}`, '#ff2f55', 12, 'opacity=".16"') + L(`M${x0} ${y0}L${x1} ${y1}`, '#ff5c7a', 2.5) + rond(x0, y0, 9, '#c9d4ea', ct(3)) + rond(x1, y1, 9, '#c9d4ea', ct(3));
    const rivets = (y) => fois(27, (i) => rond(i * 61 + 8, y, 4, '#c9d4ea', 'opacity=".35"'));
    return ciel(L('M0 220H1600M0 440H1600M400 0V640M800 220V440M1200 0V640', '#0a0d16', 4, 'opacity=".5"') + rivets(208) + rivets(232) + rivets(428) + casiers(190, 340, 3, 5) + casiers(1180, 320, 4, 5) + molette(1340, 170, 62) + laser(1240, 40, 1600, 300) + laser(1600, 90, 1060, 420) + laser(0, 280, 430, 640) + laser(430, 300, 0, 520))
      + sol(R(0, 196, 1600, 64, '#1c2438') + R(0, 192, 1600, 7, '#c9d4ea', 'opacity=".5"') + [[70, 5], [1420, 5], [300, 3], [1220, 3], [680, 3], [840, 2]].map(([x, n]) => fois(n, (r) => fois(n - r, (i) => lingot(x + i * 96 + r * 48 - (n * 48 - 96), 234 - r * 28)))).join('') + laser(470, 60, 640, 230) + laser(1130, 60, 960, 230))
      + gauche(molette(160, 560, 96)) + droite(empreinte(270, 560, 1))
      + haut(empreinte(334, 90, 0.5) + molette(56, 100, 34) + laser(-4, 190, 116, 262) + laser(394, 196, 276, 262));
  }

  /* ---------- Fiabilité : les colis arrivent quand même, sous leurs parachutes, sur le filet ---------- */
  function parachutes() {
    const h = des(83);
    const para = (x, y, s, c, a = 0) => G(x, y, L('M-90 0L-20 110M-45 8L-8 110M0 10V110M45 8L8 110M90 0L20 110', '#fff3dc', 2.5) + F('M-94 2C-90-96 90-96 94 2Q70-16 47 2Q24-18 0 2Q-24-18-47 2Q-70-16-94 2z', c, ct()) + F('M-47 2C-44-80-20-72 0-72S44-80 47 2Q24-18 0 2Q-24-18-47 2z', '#fff3dc', 'opacity=".85"') + R(-30, 108, 60, 52, '#c98a5a', `rx="6" ${ct()}`) + R(-6, 108, 12, 52, '#ffd96b') + R(-30, 126, 60, 10, '#ffd96b'), s, a);
    let mailles = ''; for (let x = -40; x < 1640; x += 44) mailles += `M${x} 176l60 60M${x + 60} 176l-60 60`;
    return ciel(nuage(1180, 120, 1.5, '#fff', 0.4) + nuage(1500, 340, 1.1, '#fff', 0.45) + nuage(240, 420, 1.4, '#fff', 0.35) + nuage(1060, 500, 0.9, '#ffe0d8', 0.6) + nuage(420, 590, 1, '#ffe0d8', 0.5) + para(1140, 110, 0.8, '#ff6fc8', -8) + para(1390, 240, 1.1, '#e2364f', 6) + para(1260, 430, 0.6, '#7c4bd1', -4) + para(310, 360, 1.05, '#2f9f8f', 7) + para(170, 520, 0.55, '#ffc83d', -10) + para(975, 40, 0.38, '#ffc83d'))
      + sol(L(mailles, '#fff3dc', 2.5, 'opacity=".65"') + L('M-20 176Q200 206 420 176T860 176T1300 176T1620 176', '#e2364f', 12) + L('M-20 236H1620', '#fff3dc', 5) + [60, 420, 860, 1300, 1560].map((x) => R(x - 9, 160, 18, 100, '#c9b8f2', `rx="6" ${ct(4)}`) + rond(x, 160, 14, '#ffc83d', ct(4))).join('')
        + G(640, 162, R(-34, -30, 68, 60, '#c98a5a', `rx="7" ${ct()}`) + R(-7, -30, 14, 60, '#ffd96b'), 1, -12) + G(1040, 168, R(-28, -24, 56, 48, '#c98a5a', `rx="6" ${ct()}`) + R(-6, -24, 12, 48, '#ff9fc0'), 1, 14))
      + gauche(para(130, 450, 1.15, '#ff6fc8', -6))
      + haut(para(58, 74, 0.5, '#e2364f', -8) + para(332, 124, 0.52, '#2f9f8f', 8) + nuage(46, 226, 0.6, '#fff', 0.55) + nuage(358, 40, 0.5, '#fff', 0.5));
  }

  /* ---------- Exécution durable : la tempête autour du phare, la pluie, les vagues, les balises qu'on a plantées ---------- */
  function tempete() {
    const h = des(89);
    const pluie = (n, x0, x1, y1) => fois(n, () => { const x = x0 + h() * (x1 - x0), y = h() * y1; return L(`M${x.toFixed(0)} ${y.toFixed(0)}l-14 ${(30 + h() * 22).toFixed(0)}`, '#bfe8f0', 2.5, `opacity="${(0.15 + h() * 0.3).toFixed(2)}"`); });
    const grosnuage = (x, y, s, c) => G(x, y, F('M-170 30a60 56 0 0 1 60-80a84 80 0 0 1 150-14a62 60 0 0 1 92 30a44 44 0 0 1 24 64z', c), s);
    const vague = (x, y, s, c) => G(x, y, F('M-170 90C-110 70-90-60 30-60C96-60 110 10 62 20C86-10 52-34 24-20C-14 0 10 70 170 90z', c) + L('M-60-20Q-30-56 30-58Q84-56 90-20', '#dff6ff', 7) + rond(76, 26, 6, '#dff6ff') + rond(96, 6, 4, '#dff6ff'), s);
    const balise = (x, y, s) => G(x, y, L('M0 0V-96', '#c9b8f2', 8) + F('M4-96L66-80L4-60z', '#ffc83d', ct(4)) + L('M20-79l9 8 16-17', ENCRE, 6) + `<ellipse rx="34" ry="12" fill="#1a2a34"/>`, s);
    return ciel(`<defs>${faisceau('tp-f', '#fff3c0')}</defs>` + F('M1360 150L600 330V440zM1360 150L1640 20V110z', '#fff3c0', 'opacity=".13"') + grosnuage(1300, 60, 1.5, '#1c3844') + grosnuage(1050, 20, 1, '#16303a') + grosnuage(250, 10, 1.1, '#122a34') + grosnuage(1520, 200, 0.9, '#234450')
        + F('M1180 110l-44 100h34l-26 90 90-124h-40l30-66z', '#ffe45c', ct(4)) + F('M300 320l-30 70h24l-18 62 62-86h-28l20-46z', '#ffe45c', `${ct(4)} opacity=".8"`) + pluie(70, 1020, 1600, 560) + pluie(40, 120, 520, 600) + pluie(25, 600, 1000, 560))
      + sol(F('M0 130q80-50 160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0V260H0z', '#16404e') + vague(190, 130, 1.1, '#2a6a7a') + vague(1380, 140, 1, '#2a6a7a') + F('M0 196q80-40 160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0V260H0z', '#0f303c')
        + F('M480 260L540 190L610 206L660 168L730 214L800 180L870 210L940 190L1010 260z', '#2a2438', ct()) + balise(545, 196, 0.8) + balise(662, 174, 0.9) + balise(800, 184, 0.8) + balise(936, 194, 0.7) + vague(1090, 190, 0.6, '#2a6a7a'))
      + gauche(F('M-10 720L30 590L110 606L170 556L240 636L330 720z', '#2a2438', ct()) + balise(170, 562, 1.5)) + droite(vague(250, 620, 1.25, '#2a6a7a'))
      + haut(grosnuage(40, 44, 0.5, '#1c3844') + grosnuage(356, 60, 0.55, '#1c3844') + F('M336 90l-20 46h16l-12 40 40-56h-18l14-30z', '#ffe45c') + pluie(16, 10, 120, 240) + pluie(16, 270, 390, 240));
  }

  /* ---------- Débit et capacité : l'autoroute bouchée, compteurs dans le rouge, panneau 429 ---------- */
  function bouchon() {
    const h = des(97), C = ['#e2364f', '#7c4bd1', '#2f9f8f', '#c98a26', '#4a6ab8'];
    const compteur = (x, y, r, a) => G(x, y, rond(0, 0, r + 12, '#c9b8f2', ct()) + rond(0, 0, r, '#14102a') + L(`M${-r * 0.72} ${r * 0.42}A${r * 0.84} ${r * 0.84} 0 0 1 ${r * 0.42} ${-r * 0.72}`, '#fff3dc', 6) + L(`M${r * 0.42} ${-r * 0.72}A${r * 0.84} ${r * 0.84} 0 0 1 ${r * 0.72} ${r * 0.42}`, '#ff2f55', 11) + G(0, 0, F(`M-7 0L0 ${-r * 0.8}L7 0z`, '#ff5c7a'), 1, a) + rond(0, 0, 11, '#fff3dc'));
    const auto = (x, y, s, c) => G(x, y, R(-52, -62, 104, 50, c, `rx="20" ${ct()}`) + R(-70, -30, 140, 56, c, `rx="16" ${ct()}`) + R(-40, -52, 80, 30, '#14102a', 'rx="10"') + rond(-48, -6, 9, '#ff2f55') + rond(48, -6, 9, '#ff2f55') + rond(-48, -6, 22, '#ff2f55', 'opacity=".28"') + rond(48, -6, 22, '#ff2f55', 'opacity=".28"') + R(-60, 24, 24, 18, ENCRE, 'rx="6"') + R(36, 24, 24, 18, ENCRE, 'rx="6"'), s);
    const signal = (x, y, ok) => G(x, y, R(-34, -34, 68, 68, '#0a0814', `rx="10" stroke="#c9b8f2" stroke-width="5"`) + (ok ? L('M0-16V16M-14 2L0 18L14 2', '#52e28a', 9) : L('M-16-16L16 16M16-16L-16 16', '#ff5c7a', 10)));
    const panneau429 = (x, y, s) => G(x, y, R(-6, 40, 12, 400, '#4a3a5a') + F('M0-76L84 68H-84z', '#fff3dc', `stroke="#e2364f" stroke-width="15" stroke-linejoin="round"`) + T(0, 46, '429', 50, ENCRE), s);
    return ciel(R(1250, 86, 390, 16, '#4a3a5a') + R(1580, 86, 16, 560, '#4a3a5a') + [[1290, false], [1380, true], [1470, false], [1550, false]].map(([x, ok]) => signal(x, 136, ok)).join('') + compteur(1300, 330, 88, 62) + compteur(1450, 430, 54, 78) + compteur(300, 450, 78, 52) + panneau429(220, 340, 0.7))
      + sol(F('M0 120H1600V260H0z', '#201428') + fois(12, (i) => R(i * 140 + 20, 180, 70, 7, '#fff3dc', 'rx="3" opacity=".45"') + R(i * 140 + 80, 234, 80, 9, '#fff3dc', 'rx="4" opacity=".45"'))
        + fois(13, (i) => auto(40 + i * 126 + h() * 16, 140, 0.55, C[i % 5])) + fois(9, (i) => auto(90 + i * 180 + h() * 20, 206, 0.8, C[(i + 2) % 5])))
      + gauche(panneau429(150, 500, 1.4)) + droite(compteur(260, 590, 96, 68))
      + haut(compteur(56, 84, 40, 58) + compteur(334, 190, 34, 76) + signal(334, 66, false) + signal(54, 206, true));
  }

  Object.assign(DECORS, {
    delegation: { art: moitie, gens: [], fond: 'linear-gradient(90deg,#5a2436,#3c1c48 46%,#1c2a5c 60%,#0e3a54)' },
    patterns: { art: metro, gens: [], fond: 'linear-gradient(#0c1024,#181e44 50%,#262c58 80%,#10121f)' },
    'surfaces-runtimes': { art: aeroport, gens: [], fond: 'linear-gradient(#141e4a,#37306a 40%,#9a4e7a 70%,#e08c5a 86%,#3a1f3a)' },
    'architecture-valeur': { art: plan, gens: [], fond: 'linear-gradient(#0c2656,#123470 52%,#0f2a5a 82%,#0a1530)' },
    connexions: { art: telepherique, gens: [], fond: 'linear-gradient(#16265a,#33447e 40%,#6a64a4 68%,#b88aa8 84%,#2a2a4a)' },
    rag: { art: archives, gens: [], fond: 'linear-gradient(#071c22,#0d343a 46%,#174240 76%,#091819)' },
    ancrage: { art: port, gens: [], fond: 'linear-gradient(#080e2a,#172652 42%,#28447a 68%,#123050 82%,#081428)' },
    'outils-moindre-privilege': { art: serrurier, gens: [], fond: 'linear-gradient(#0c1e18,#183428 46%,#344224 76%,#0f1810)' },
    'identite-secrets': { art: coffres, gens: [], fond: 'linear-gradient(#090e1a,#152034 46%,#28324c 76%,#0a0d16)' },
    fiabilite: { art: parachutes, gens: [], fond: 'linear-gradient(#17306a,#33589e 42%,#6f8cc4 66%,#c99aa8 84%,#4a2a46)' },
    'execution-durable': { art: tempete, gens: [], fond: 'linear-gradient(#07121a,#0f2c38 46%,#1c454e 72%,#091820)' },
    'debit-capacite': { art: bouchon, gens: [], fond: 'linear-gradient(#110a1e,#28102e 46%,#561830 74%,#190a14)' },
  });
})();
