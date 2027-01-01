(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="prm-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#prm-${n})`;
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const mono = 'font-family="monospace"';
  const defs = () => `<defs>${lg('email', ['#6fa8e8', '#3459a8', '#1c2a66'], .3, 1)}${lg('emaildos', ['#8a86e0', '#4a3f9c', '#241d5c'])}${lg('chrome', ['#ffffff', '#b9bfd4', '#5d6382', '#d5d9ea'])}${lg('rouleau', ['#0d0a16', '#4a4658', '#0d0a16'])}${lg('papier', ['#fffaf0', '#f3e2c2'])}${lg('laiton', ['#ffeeb4', '#d89c36', '#764a14'], 1, 1)}${lg('bois', ['#ad693c', '#6d3620', '#3c1a10'])}${lg('liege', ['#b9824e', '#85542f'], 1, 1)}${lg('vert', ['#7be0b4', '#238866', '#0c4436'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#12040c" opacity=".5"/>`;
  const vis = (x, y, r = 5) => rond(x, y, r, U('chrome'), tr(1.5)) + L(`M${x - r * 0.6} ${y + r * 0.4}l${r * 1.2}-${r * 0.8}`, ENCRE, 1.5);
  const lignes = (x, y, w, n, pas = 14, c = '#6d5a55') => fois(n, (i) => R(x, y + i * pas, w * [1, 0.86, 0.94, 0.7][i % 4], 4.5, c, 'rx="2" opacity=".75"'));

  /* La machine à écrire : la feuille (le prompt), le chariot, la corbeille des barres et le clavier. 400 de large, base à y = 0. */
  const machine = () => {
    const touche = (x, y, l) => L(`M${x} ${y}l${(200 - x) * 0.07}-17`, '#b9bfd4', 3.5) + `<ellipse cx="${x}" cy="${y + 3}" rx="13" ry="11" fill="${ENCRE}"/>` + rond(x, y, 12, U('chrome'), tr(1.5)) + rond(x, y, 9, '#f8eed6') + T(x, y + 4.5, l, 12.5, '#2a1840');
    const rangees = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN?'].map((r, j) => [...r].map((l, i) => touche(200 + (i - (r.length - 1) / 2) * (28 + j * 2.2), -86 + j * 27, l)).join('')).join('');
    return ombre(200, 2, 196, 15)
      /* la feuille et le support */
      + G(0, 0, F('M104-232V-448Q200-456 296-448V-232Z', U('papier'), tr(3.5)) + T(146, -420, '&lt;rôle&gt;', 15, '#5a3fae', mono) + lignes(120, -408, 158, 2)
        + T(149, -372, '&lt;format&gt;', 15, '#1f8a66', mono) + lignes(120, -360, 158, 2)
        + R(120, -328, 160, 36, '#ffe3e0', 'rx="6" stroke="#d8334a" stroke-width="3" stroke-dasharray="8 6"') + T(200, -301, '?', 28, '#d8334a')
        + lignes(120, -276, 158, 2))
      /* le chariot : rouleau, boutons, levier de retour */
      + R(40, -246, 320, 40, U('rouleau'), `rx="10" ${tr(4)}`) + [22, 360].map((x) => R(x, -254, 20, 56, U('chrome'), `rx="7" ${tr(3)}`) + fois(5, (i) => L(`M${x + 2} ${-244 + i * 9}h16`, '#5d6382', 2))).join('')
      + R(54, -214, 292, 12, U('chrome'), `rx="5" ${tr(2.5)}`) + `<g class="prm-l">${L('M36-250Q8-270 14-312', ENCRE, 13) + L('M36-250Q8-270 14-312', U('chrome'), 7) + rond(14, -316, 11, '#f8eed6', tr(3))}</g>`
      + L('M104-236h192', '#d8334a', 3)
      /* le dos et la corbeille des barres à caractères */
      + F('M62-202H338L356-132H44Z', U('emaildos'), tr(4.5)) + F('M112-200H288Q280-134 200-132Q120-134 112-200Z', '#140d24', tr(3))
      + fois(23, (i) => { const a = (i - 11) / 11; return L(`M${200 + a * 24} -138L${200 + a * 82} ${-196 + a * a * 22}`, '#b9bfd4', 2.6); }) + L('M188-196h24', '#d8334a', 8)
      + [88, 312].map((x) => rond(x, -172, 25, U('chrome'), tr(3)) + rond(x, -172, 18, '#1c1230') + rond(x, -172, 10, '#d8334a', tr(2)) + fois(3, (i) => L(`M${x}-172v-16`, U('chrome'), 3.5, `transform="rotate(${i * 120 + 20} ${x} -172)"`)) + rond(x, -172, 4, U('chrome'))).join('')
      /* la coque et le clavier */
      + F('M44-132H356L394-12Q396 0 382 0H18Q4 0 6-12Z', U('email'), tr(5)) + L('M52-124H348', '#cfe6ff', 3.5, 'opacity=".7"') + L('M18-12L50-122', '#cfe6ff', 3, 'opacity=".45"')
      + F('M56-108H344L370-14H30Z', '#160f2c', tr(3)) + rangees
      + R(112, -10, 176, 9, '#f8eed6', `rx="4.5" ${tr(2)}`) + R(160, -128, 80, 15, U('laiton'), `rx="4" ${tr(2)}`) + T(200, -116.5, 'PROMPT', 11.5, ENCRE, 'letter-spacing="2"')
      + vis(54, -118) + vis(346, -118);
  };
  /* La lampe d'atelier, sur son bras mural. */
  const lampe = (x, y) => G(x, y, R(-108, -66, 20, 52, U('laiton'), `rx="5" ${tr(3)}`) + vis(-98, -54, 4) + vis(-98, -26, 4) + L('M-90-40Q-30-96 0-48', ENCRE, 12) + L('M-90-40Q-30-96 0-48', U('laiton'), 6)
    + R(-14, -52, 28, 18, U('laiton'), `rx="5" ${tr(3)}`) + F('M-66 14Q-62-36 0-36T66 14Z', U('vert'), tr(4)) + L('M-50 2Q-40-22-8-26', '#d9fff0', 4, 'opacity=".7"') + `<ellipse cy="14" rx="62" ry="8" fill="#fff0b8" ${tr(3)}/>`);
  /* Le porte-bloc : le system prompt repris, le trou entouré à la loupe. Base à y = 0, 240 de large. */
  const portebloc = () => ombre(126, 2, 132)
    + L('M52-40L26 0M188-40L214 0', ENCRE, 16) + L('M52-40L26 0M188-40L214 0', U('bois'), 10)
    + R(0, -372, 240, 340, U('liege'), `rx="16" ${tr(5)}`) + R(18, -344, 204, 294, U('papier'), tr(2.5))
    + R(76, -386, 88, 34, U('laiton'), `rx="9" ${tr(3.5)}`) + R(100, -398, 40, 18, U('laiton'), `rx="8" ${tr(3)}`) + rond(120, -369, 6, '#764a14') + vis(16, -354) + vis(224, -354)
    + T(72, -312, 'system', 17, '#5a3fae', mono) + lignes(36, -298, 166, 3) + L('M36-282h104', '#d8334a', 3.5)
    + lignes(36, -244, 166, 2) + L('M34-223q10-8 20 0t20 0t20 0t20 0t20 0', '#d8334a', 3)
    + R(34, -206, 172, 62, '#ffe3e0', 'rx="8" stroke="#d8334a" stroke-width="3.5" stroke-dasharray="10 7"')
    + lignes(36, -126, 166, 3) + L('M168-68l10 11 22-28', '#1f9a6c', 7)
    + L('M148-148L196-96', ENCRE, 22) + L('M148-148L196-96', U('bois'), 15) + rond(112, -176, 49, '#fff6e6', 'opacity=".25"') + rond(112, -176, 49, 'none', `stroke="${ENCRE}" stroke-width="15"`) + rond(112, -176, 49, 'none', `stroke="${U('laiton')}" stroke-width="9"`)
    + T(112, -158, '?', 52, '#d8334a') + L('M78-190Q86-212 110-216', '#fff', 5, 'opacity=".8"');
  /* En haut à droite : le tableau de liège, un prompt vague et ses trois réponses. */
  const tableau = () => {
    const fiche = (x, y, a, signe) => G(x, y, R(-40, 4, 84, 100, '#1c0810', 'opacity=".4"') + R(-44, 0, 84, 100, U('papier'), tr(2.5)) + lignes(-32, 14, 60, 3, 12) + signe + rond(-2, 2, 7, '#d8334a', tr(2)), 1, a);
    return lueur('prm-tb', 1310, 150, 260, 190, '#ffcf8a', 0.22) + R(1150, 40, 320, 238, U('bois'), `rx="12" ${tr(5)}`) + R(1166, 56, 288, 206, U('liege'), tr(2.5))
      + L('M1310 112L1214 150M1310 112V150M1310 112L1406 150', '#d8334a', 3)
      + R(1236, 70, 148, 46, U('papier'), tr(2.5)) + T(1300, 100, 'prompt', 20, '#2a1840', mono) + T(1364, 102, '?', 24, '#d8334a') + rond(1310, 72, 7, '#5a3fae', tr(2))
      + fiche(1214, 148, -5, L('M-18 72l13 14 27-34', '#1f9a6c', 8)) + fiche(1312, 148, 2, T(-2, 84, '?', 38, '#5a3fae')) + fiche(1410, 148, 6, L('M-16 54l28 30M12 54l-28 30', '#d8334a', 8));
  };
  function art() {
    const h = des(5);
    const etagere = (x, y, n) => G(x, y, fois(n, (i) => { const t = 56 + h() * 40; return R(i * 22, -t, 19, t, ['#6a4a8a', '#8a4a3a', '#3a6070', '#a0703a', '#7a3450'][Math.floor(h() * 5)], `rx="2" ${tr(1.5)}`) + R(i * 22 + 3, -t + 10, 13, 4, '#e8c884'); }) + R(-14, 0, n * 22 + 24, 12, U('bois'), tr(2)), 1, 0, 'opacity=".5"');
    const bureau = R(0, 160, 1600, 100, U('bois')) + R(0, 158, 1600, 7, '#d8935a') + fois(11, (i) => L(`M${i * 150 + 30} ${188 + (i % 3) * 20}q60-7 ${90 + h() * 60} 0`, '#2e120a', 3.5, 'opacity=".55"'));
    const crayon = (x, y, a, c) => G(x, y, ombre(95, 12, 104, 5) + R(0, 0, 160, 17, c, tr(2.5)) + R(0, 4, 160, 4, '#fff', 'opacity=".35"') + R(-16, 0, 17, 17, '#f4a0b4', `rx="4" ${tr(2.5)}`) + R(-2, 0, 11, 17, U('chrome'), tr(2)) + F('M160 0l32 8.500-32 8.500z', '#f2cf9e', tr(2.5)) + F('M180 5.500l12 3-12 3z', ENCRE), 1, a);
    /* sous la vidéo : la même consigne, avant et après la correction */
    const page = (x, y, a, apres) => G(x, y, R(-72, -50, 156, 104, '#170608', 'opacity=".4"') + R(-78, -56, 156, 104, U('papier'), tr(2.5)) + lignes(-62, -40, 124, 5, 16) + (apres ? R(-62, 7, 112, 8, '#1f9a6c', 'rx="4"') + rond(58, 30, 17, '#1f9a6c', tr(2.5)) + L('M49 30l7 7 12-14', '#fff', 4.5) : L('M-66-6L64-14', '#d8334a', 6)), 1, a);
    return ciel(defs() + `<g class="prm-e">${etagere(22, 372, 9)}</g>` + etagere(1500, 400, 8) + G(0, -28, tableau()))
      + sol(lueur('prm-s', 800, 170, 640, 100, '#ffd08a', 0.28) + bureau + page(688, 132, -4, false) + page(912, 132, 3, true) + L('M782 106q20-20 44-2', '#ffd98a', 6) + L('M816 91l11 14-17 3', '#ffd98a', 6) + `<g class="prm-c">${crayon(420, 178, -4, '#d8334a') + crayon(1040, 184, 3, '#3459a8')}</g><style>@media(max-width:1499px){.prm-c,.prm-e{display:none}}</style>`)
      + gauche(lueur('prm-g', 150, 340, 190, 250, '#ffd98a', 0.3) + F('M76 112L-2 640H300L198 112Z', '#ffd98a', 'opacity=".08"') + lampe(137, 100) + `<g class="prm-p">${G(12, 642, portebloc())}</g><style>@media(min-width:701px) and (max-width:1499px){.prm-p{transform:translate(2px,109px) scale(.83)}}</style>`)
      + droite(lueur('prm-d', 200, 420, 200, 300, '#9fc4ff', 0.14) + `<g class="prm-m prm-d">${G(0, 642, machine())}</g><style>@media(min-width:701px) and (max-width:1499px){.prm-m{transform:translate(112px,180px) scale(.72)}.prm-d .prm-l{display:none}}</style>`)
      + haut(lueur('prm-t', 195, 150, 190, 150, '#ffd08a', 0.28) + R(0, 272, 390, 13, U('bois'), `rx="4" ${tr(2.5)}`) + G(160, 272, machine(), 0.57) + G(12, 272, portebloc(), 0.53) + G(78, 44, lampe(0, 0), 0.5));
  }
  DECORS['prompts'] = { ...DECORS['prompts'], art, fond: 'linear-gradient(#1c0f2a,#361738 42%,#6a2c3a 76%,#240c14)' };
})();
