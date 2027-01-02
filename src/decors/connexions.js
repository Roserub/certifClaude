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
;
  }
  /* Le signe du bâtiment : le téléphérique entre ses deux pylônes éclairés, le petit chalet au toit pointu, les trois étoiles. Aux cotes de l'enseigne. */
  function enseigne() {
    const fen = (x, y) => R(x, y, 56, 55, '#ffe9a0', `stroke="${ENCRE}" stroke-width="8"`);
    const porte = (x) => R(x, 983, 69, 102, '#fff6bc', `rx="6" stroke="${ENCRE}" stroke-width="8"`) + L(`M${x + 34} 986V1085`, ENCRE, 7);
    const etoile = (x, y, c) => rond(x, y, 32, c, 'opacity=".22"') + F(`M${x} ${y - 21}l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1Z`, c);
    const toit = 'M254 1085L377 868Q398 836 420 868L545 1085Z';
    return lueur('cx-on', 386, 565, 220, 200, '#ff7aa8', 0.55)
      + R(238, 296, 18, 789, '#8a3a78') + R(119, 294, 119, 791, '#a985f0', `stroke="${ENCRE}" stroke-width="5"`) + [378, 465, 552, 640, 727, 815, 902].map((y) => fen(150, y)).join('') + porte(143) + R(112, 277, 133, 18, '#9a48a8')
      + R(539, 560, 112, 525, '#62b8d8', `stroke="${ENCRE}" stroke-width="5"`) + [640, 727, 815, 902].map((y) => fen(567, y)).join('') + porte(560) + R(532, 543, 126, 18, '#9a48a8')
      + G(16, 2, F(toit, '#6a2a60')) + F(toit, '#8a70d8', ct(5)) + L('M262 1082L380 870Q398 842 416 870L538 1082', '#f4e0ff', 10) + F('M377 880L398 836L422 882L398 868Z', '#ffd98a') + fen(332, 993) + fen(402, 993)
      + L('M178 245L595 518', ENCRE, 24) + L('M178 245L595 518', '#fff6bc', 12) + rond(178, 245, 19, '#ffe84a', ct(4)) + rond(595, 518, 19, '#ffe84a', ct(4))
      + L('M385 381V462', ENCRE, 22) + L('M385 381V462', '#c060a0', 12) + rond(385, 381, 25, '#fff8e0', ct(5)) + rond(385, 434, 15, '#ffe84a', ct(3))
      + R(310, 478, 190, 208, '#6a2038', 'rx="40"') + R(292, 460, 188, 214, '#e85a86', `rx="40" stroke="${ENCRE}" stroke-width="8"`) + R(301, 469, 170, 196, 'none', 'stroke="#ffa8cc" stroke-width="9" rx="32"')
      + [312, 390].map((x) => R(x, 508, 68, 91, '#ffefb0', `rx="14" stroke="${ENCRE}" stroke-width="9"`)).join('') + R(298, 620, 176, 33, '#fff8c8', `rx="6" stroke="${ENCRE}" stroke-width="6"`)
      + etoile(287, 147, '#7ff4ff') + etoile(455, 188, '#fff36a') + etoile(581, 293, '#ff9af4')
      + R(84, 1082, 604, 26, 'url(#cx-n)', `rx="12" ${ct(5)}`);
  }
  /* (x, y) : le haut du câble, au milieu du signe. */
  const signe = (x, y, k) => G(x - 385 * k, y - 127 * k, enseigne(), k);
  function art() {
    const h = des(9);
    const sapin = (x, y, s) => G(x, y, R(-4, -14, 8, 16, '#241630') + F('M0-100l22 34h-10l24 32h-12l24 34h-96l24-34h-12l24-32h-10z', 'url(#cx-m2)') + F('M0-100l22 34h-10l-12-9-12 9h-10z', 'url(#cx-n)') + F('M-34-34q14 6 26-2l-22 10Z', '#dfe8ff', 'opacity=".7"'), s);
    return ciel(DEFS() + etoiles(h, 80, 340, '#dfe8ff') + lueur('cx-lune', 1330, 170, 170, 170, '#cfe0ff', 0.35) + rond(1330, 170, 36, '#f2f5ff') + rond(1320, 162, 7, '#ccd6f4') + rond(1344, 184, 9, '#ccd6f4')
      + F('M-20 640V480L120 400l90 60 130-100 150 140 160-60 180 90 170-130 130 90 140-110 130 70 90-60 130 80v480z', 'url(#cx-m1)', 'opacity=".5"')
      + F('M340 360l44 41-22-5-14 12-16-14-26 8zM1240 350l42 30-24-3-15 11-14-15-24 7zM1460 370l34 27-18-2-12 10-14-14-16 6z', 'url(#cx-n)', 'opacity=".75"'))
      + sol(DEFS() + lueur('cx-val', 800, 190, 560, 110, '#ffc57a', 0.3) + F('M0 170Q200 90 400 150T800 140T1200 120T1600 150V260H0z', 'url(#cx-m1)') + F('M0 214Q240 158 520 196T1040 188T1600 200V260H0z', 'url(#cx-n)'))
      + gauche(DEFS() + `<g class="cx-g">${sapin(330, 646, 1.1)}${multiprise()}</g>`)
      + droite(DEFS() + `<g class="cx-d">${signe(200, 72, 0.62)}</g>`)
      + haut(DEFS() + F('M0 300V236L60 200l50 40 70-60 80 70 60-30 70 40v40Z', 'url(#cx-m1)', 'opacity=".5"') + signe(105, 14, 0.27) + G(190, -76, multiprise(), 0.54));
  }
  DECORS['connexions'] = { ...DECORS['connexions'], art, fond: 'linear-gradient(#0f1a48,#23366e 40%,#545c98 68%,#a8809e 84%,#222848)' };
})();
