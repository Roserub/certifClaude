(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="cx-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = () => `<defs>${lg('ac', ['#c8d6fa', '#6a7cb8', '#2a3566'], 1)}${lg('bo', ['#fbfcff', '#cdd6ee', '#8793bc'], 1)}${lg('cab', ['#ff7a66', '#c22c44', '#701030'])}${lg('or', ['#ffe9ac', '#b0741f'])}${lg('v', ['#fff6d0', '#f0a040'])}${lg('n', ['#f6f9ff', '#8a9acc'])}${lg('m1', ['#5c68a8', '#2a3260'])}${lg('m2', ['#333d70', '#14183a'])}</defs>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const SIGNE = [
    (c) => L('M-9-10l-12 10 12 10M9-10l12 10-12 10M4-13L-4 13', c, 4),
    (c) => L('M-14 14L3-3', c, 6) + L('M14-12a11 11 0 1 1-8-6l-2 10 8 4z', c, 3.500),
    (c) => L('M-17-10l12 10-12 10M2 12h16', c, 4.500),
    (c) => L('M0 0L-15-11M0 0L15-11M0 0V16', c, 3) + rond(0, 0, 6, c) + rond(-15, -11, 5, c) + rond(15, -11, 5, c) + rond(0, 16, 5, c),
    (c) => L('M0-17q3 14 17 17q-14 3-17 17q-3-14-17-17q14-3 17-17z', c, 3.500),
  ];
  const COUL = ['#7fd8ff', '#ffb45c', '#9cf0a8', '#ff7aa8', '#c9a6ff'];
  const cable = (d) => L(d, ENCRE, 6) + L(d, '#dbe4ff', 2.500);
  /* La cabine, accrochée au câble en (0,0). */
  const cabine = () => rond(-9, 0, 7, 'url(#cx-or)', ct(2)) + rond(9, 0, 7, 'url(#cx-or)', ct(2)) + L('M0 2q10 14 0 30', ENCRE, 8) + L('M0 2q10 14 0 30', '#aab8e8', 4)
    + F('M-40 34q40-14 80 0l8 10h-96Z', 'url(#cx-n)', ct()) + R(-46, 44, 92, 66, 'url(#cx-cab)', `rx="14" ${ct()}`) + [-39, -12, 15].map((x) => R(x, 52, 24, 30, 'url(#cx-v)', `rx="5" ${ct(1.800)}`) + L(`M${x + 4} 76l14-20`, '#fff', 3, 'opacity=".6"')).join('') + R(-46, 88, 92, 5, '#ffe9c4') + R(-30, 110, 60, 7, ENCRE, 'rx="3"');
  /* Une prise ronde de courant, vue de face. */
  const prise = (x, y, c, on) => rond(x, y, 25, 'url(#cx-bo)', ct(2)) + rond(x, y, 18, on ? c : '#7d89b4') + rond(x - 7, y, 4, '#0d1030') + rond(x + 7, y, 4, '#0d1030') + R(x - 3, y - 18, 6, 6, '#d9b25a') + R(x - 3, y + 12, 6, 6, '#d9b25a');
  /* La multiprise, dressée sur son socle : cinq façons de brancher, une seule fiche. */
  function multiprise() {
    return `<ellipse cx="128" cy="652" rx="130" ry="13" fill="#0a0c24" opacity=".45"/>`
      + F('M48 650q4-28 36-32h76q32 4 36 32Z', 'url(#cx-ac)', ct()) + R(36, 270, 176, 356, 'url(#cx-bo)', `rx="30" ${ct(3.500)}`) + R(48, 282, 152, 332, '#222a58', 'rx="20"') + L('M52 288q-6 4-6 20V580', '#fff', 3, 'opacity=".6"')
      + fois(5, (i) => { const y = 316 + i * 64, c = COUL[i], on = i === 3; return (on ? lueur('cx-on', 124, y, 100, 44, c, 0.7) : '') + R(56, y - 29, 136, 58, on ? '#4a2250' : '#171d44', `rx="13" stroke="${on ? c : '#46549a'}" stroke-width="${on ? 3.500 : 1.500}"`) + G(88, y, SIGNE[i](c), 0.9) + prise(160, y, c, on); })
      /* la fiche enfoncée et son cordon, jusqu'au sol */
      + L('M226 508C272 508 250 590 278 622S340 640 350 652', ENCRE, 18) + L('M226 508C272 508 250 590 278 622S340 640 350 652', '#c8385c', 12) + L('M240 506C262 512 260 570 272 598', '#ff9ab4', 2.500)
      + R(182, 490, 50, 36, 'url(#cx-cab)', `rx="11" ${ct()}`) + L('M216 496v24M224 496v24', '#701030', 3) + R(171, 495, 13, 26, 'url(#cx-or)', `rx="3" ${ct(2)}`)
      /* la potence qui porte le câble */
      + R(116, 244, 16, 30, 'url(#cx-ac)', ct()) + rond(124, 240, 17, 'url(#cx-or)', ct()) + rond(124, 240, 5, ENCRE);
  }
  /* Le mât d'antenne : la gare d'arrivée, le service distant. */
  function mat() {
    const treillis = fois(8, (i) => { const y = 120 + i * 62, a = 14 + i * 5.500, b = 14 + (i + 1) * 5.500; return L(`M${220 - a} ${y}L${220 + b} ${y + 62}M${220 + a} ${y}L${220 - b} ${y + 62}M${220 - a} ${y}H${220 + a}`, '#7486c4', 4); });
    return `<ellipse cx="220" cy="632" rx="150" ry="20" fill="#0a0c24" opacity=".4"/>` + F('M60 700V668Q110 606 190 612T330 606Q380 620 400 660V700Z', 'url(#cx-n)', ct()) + F('M60 700V668q60-14 110 2t120-6q70-4 110 10v26Z', 'url(#cx-m1)')
      + treillis + L('M206 90L142 622M234 90L298 622', ENCRE, 13) + L('M206 90L142 622M234 90L298 622', 'url(#cx-ac)', 8) + R(126, 612, 34, 16, '#39446e', ct()) + R(280, 612, 34, 16, '#39446e', ct())
      + R(200, 40, 40, 56, 'url(#cx-ac)', `rx="6" ${ct()}`) + L('M220 40V-58', ENCRE, 9) + L('M220 40V-58', '#c8d6fa', 4) + lueur('cx-f', 220, -60, 30, 30, '#ff5a70', 0.95) + rond(220, -60, 6, '#ff8a96')
      + [-22, 2, 26].map((y, i) => L(`M${186 - i * 2} ${y}h${68 + i * 4}`, '#aab8e8', 4)).join('')
      + [1, -1].map((s) => G(220 + s * 44, 150, F(`M${s * -12}-34q${s * 52} 4 ${s * 30} 68q${s * -40}-12 ${s * -30}-68Z`, 'url(#cx-bo)', ct()) + L(`M${s * 6} 2l${s * 30}-8`, '#c8d6fa', 3) + rond(s * 38, -7, 5, '#ff7aa8', ct(1.500)) + L(`M${s * -2} 2L${s * -30} 8`, '#7486c4', 7))).join('')
      + fois(3, (i) => L(`M${262 + i * 20} ${-20 - i * 11}q${14 + i * 5} ${28 + i * 11} 0 ${56 + i * 22}M${178 - i * 20} ${-20 - i * 11}q${-14 - i * 5} ${28 + i * 11} 0 ${56 + i * 22}`, '#ff7aa8', 3.500, `opacity="${0.8 - i * 0.24}"`))
      + rond(220, 104, 16, 'url(#cx-or)', ct()) + rond(220, 104, 5, ENCRE);
  }
  function art() {
    const h = des(9);
    const sapin = (x, y, s) => G(x, y, R(-4, -14, 8, 16, '#241630') + F('M0-100l22 34h-10l24 32h-12l24 34h-96l24-34h-12l24-32h-10z', 'url(#cx-m2)') + F('M0-100l22 34h-10l-12-9-12 9h-10z', 'url(#cx-n)') + F('M-34-34q14 6 26-2l-22 10Z', '#dfe8ff', 'opacity=".7"'), s);
    const chalet = (x, y) => G(x, y, R(0, 0, 64, 36, '#2a1c3a') + F('M-9 2L32-26 73 2z', 'url(#cx-n)') + R(9, 11, 14, 14, 'url(#cx-v)') + R(40, 11, 14, 14, 'url(#cx-v)'));
    const css = '<style>.d-g,.d-d{overflow:visible}.cx-n{display:none}@media(max-width:1500px){.cx-w{display:none}.cx-n{display:inline}.cx-g{transform:scale(.55);transform-origin:0px 700px}.cx-d{transform:scale(.55);transform-origin:400px 700px}}</style>';
    return ciel(DEFS() + etoiles(h, 80, 340, '#dfe8ff') + lueur('cx-lune', 1330, 170, 170, 170, '#cfe0ff', 0.35) + rond(1330, 170, 36, '#f2f5ff') + rond(1320, 162, 7, '#ccd6f4') + rond(1344, 184, 9, '#ccd6f4')
      + F('M-20 640V480L120 400l90 60 130-100 150 140 160-60 180 90 170-130 130 90 140-110 130 70 90-60 130 80v480z', 'url(#cx-m1)', 'opacity=".5"')
      + F('M340 360l44 41-22-5-14 12-16-14-26 8zM1240 350l42 30-24-3-15 11-14-15-24 7zM1460 370l34 27-18-2-12 10-14-14-16 6z', 'url(#cx-n)', 'opacity=".75"'))
      + sol(DEFS() + lueur('cx-val', 800, 190, 560, 110, '#ffc57a', 0.3) + F('M0 170Q200 90 400 150T800 140T1200 120T1600 150V260H0z', 'url(#cx-m1)') + chalet(660, 128) + chalet(752, 142) + chalet(896, 122)
        + F('M0 214Q240 158 520 196T1040 188T1600 200V260H0z', 'url(#cx-n)') + [[420, 196, 0.9], [468, 212, 0.6], [560, 208, 0.75], [848, 206, 0.55], [1050, 198, 0.85], [1100, 216, 0.6], [1230, 206, 1]].map((a) => sapin(...a)).join(''))
      + gauche(css + DEFS() + `<g class="cx-w">${cable('M124 224L1740 88')}${G(330, 207, cabine())}</g><g class="cx-g">${sapin(330, 646, 1.1)}<g class="cx-n">${cable('M124 224L900-190')}${G(262, 150, cabine())}</g>${multiprise()}</g>`)
      + droite(css + DEFS() + `<g class="cx-d"><g class="cx-n">${cable('M220 88L-420-170')}</g>${sapin(56, 662, 1)}${mat()}</g>`)
      + haut(DEFS() + F('M0 300V236L60 200l50 40 70-60 80 70 60-30 70 40v40Z', 'url(#cx-m1)', 'opacity=".5"')
        + G(322, 74, mat(), 0.33, 0, '').replace('translate(322 74)', 'translate(250 56)')
        + R(26, 44, 10, 110, 'url(#cx-ac)', ct()) + rond(31, 44, 9, 'url(#cx-or)', ct()) + cable('M31 36L323 90') + G(134, 55, cabine(), 0.8)
        + R(20, 196, 252, 70, 'url(#cx-bo)', `rx="22" ${ct(3)}`) + R(28, 204, 236, 54, '#222a58', 'rx="16"') + fois(5, (i) => { const x = 54 + i * 46, on = i === 3; return (on ? lueur('cx-on2', x, 238, 34, 34, COUL[i], 0.8) : '') + G(x, 240, prise(0, 0, COUL[i], on), 0.72) + G(x, 184, SIGNE[i](COUL[i]), 0.65); })
        + L('M192 240C192 290 300 296 312 262', ENCRE, 11) + L('M192 240C192 290 300 296 312 262', '#c8385c', 7) + rond(192, 240, 15, 'url(#cx-cab)', ct()));
  }
  DECORS['connexions'] = { ...DECORS['connexions'], art, fond: 'linear-gradient(#0f1a48,#23366e 40%,#545c98 68%,#a8809e 84%,#222848)' };
})();
