(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="cx-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = () => `<defs><linearGradient id="cx-fil" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="150" y2="0"><stop offset="0" stop-color="#e6ecff" stop-opacity="0"/><stop offset="1" stop-color="#e6ecff"/></linearGradient><linearGradient id="cx-fil2" gradientUnits="userSpaceOnUse" x1="320" y1="0" x2="392" y2="0"><stop offset="0" stop-color="#e6ecff"/><stop offset="1" stop-color="#e6ecff" stop-opacity="0"/></linearGradient>${lg('bois', ['#8a5a4a', '#4a2a34'])}${lg('ac', ['#c8d6fa', '#6a7cb8', '#2a3566'], 1)}${lg('bo', ['#fbfcff', '#cdd6ee', '#8793bc'], 1)}${lg('cab', ['#ff7a66', '#c22c44', '#701030'])}${lg('or', ['#ffe9ac', '#b0741f'])}${lg('v', ['#fff6d0', '#f0a040'])}${lg('n', ['#f6f9ff', '#8a9acc'])}${lg('m1', ['#5c68a8', '#2a3260'])}${lg('m2', ['#333d70', '#14183a'])}</defs>`;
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
  const sapin = (x, y, s) => G(x, y, R(-4, -14, 8, 16, '#241630') + F('M0-100l22 34h-10l24 32h-12l24 34h-96l24-34h-12l24-32h-10z', 'url(#cx-m2)') + F('M0-100l22 34h-10l-12-9-12 9h-10z', 'url(#cx-n)') + F('M-34-34q14 6 26-2l-22 10Z', '#dfe8ff', 'opacity=".7"'), s);
  /* La station de départ : le pylône en treillis, les câbles, la grande poulie sur son quai, et la cabine vitrée qui vient de partir. */
  function telepherique() {
    const xg = (y) => 236 + (680 - y) * 0.078, xd = (y) => 384 - (680 - y) * 0.078;
    const niveaux = [672, 576, 486, 402, 324, 252, 186, 126];
    const poulie = (x, y, r) => rond(x, y, r, 'url(#cx-ac)', ct(3)) + rond(x, y, r * 0.55, '#1c2348') + rond(x, y, r * 0.24, 'url(#cx-or)', ct(1.500));
    const pylone = lueur('cx-pl', 310, 110, 90, 90, '#ffd98a', 0.35)
      + niveaux.slice(0, -1).map((y, i) => { const z = niveaux[i + 1]; return L(`M${xg(y)} ${y}L${xd(z)} ${z}M${xd(y)} ${y}L${xg(z)} ${z}`, '#6c7cb4', 4.500) + L(`M${xg(z)} ${z}H${xd(z)}`, '#8b9bd0', 5); }).join('')
      + [[xg, '#a9b8e8'], [xd, '#5a69a0']].map(([f, c]) => L(`M${f(680)} 680L${f(110)} 110`, ENCRE, 15) + L(`M${f(680)} 680L${f(110)} 110`, c, 10)).join('')
      + R(222, 672, 44, 18, '#3a4270', `rx="3" ${ct()}`) + R(354, 672, 38, 18, '#3a4270', `rx="3" ${ct()}`)
      + R(220, 104, 170, 18, 'url(#cx-ac)', `rx="5" ${ct(3)}`) + L('M226 108H384', '#fff', 2, 'opacity=".7"') + R(300, 62, 20, 44, 'url(#cx-ac)', `rx="4" ${ct()}`)
      + lueur('cx-bal', 310, 54, 30, 30, '#ff5a70', 0.95) + rond(310, 56, 7, '#ff8a96', ct(2));
    /* les deux câbles se fondent dans la nuit, côté vallée */
    const cables = L('M8 200L250 88Q262 83 280 82L300 82', 'url(#cx-fil)', 6.500) + F('M300 79L392 86V92L300 86Z', 'url(#cx-fil2)') + poulie(252, 100, 15) + poulie(292, 95, 15) + L('M149 606L312 116', '#c3cdf0', 3.500, 'opacity=".85"') + L('M106 544L8 552', 'url(#cx-fil)', 3.500);
    const quai = `<ellipse cx="112" cy="686" rx="110" ry="9" fill="#0a0c24" opacity=".45"/>`
      + R(12, 650, 198, 20, 'url(#cx-bois)', `rx="3" ${ct(3)}`) + L('M14 652H208', '#f6f9ff', 5) + [26, 100, 180].map((x) => R(x, 670, 16, 20, 'url(#cx-bois)', ct(2.500))).join('')
      + L('M74 648L106 590L142 648', ENCRE, 15) + L('M74 648L106 590L142 648', '#7d8cc0', 9) + R(62, 642, 92, 10, 'url(#cx-ac)', `rx="3" ${ct(2)}`)
      + rond(106, 590, 46, 'url(#cx-cab)', ct(3.500)) + rond(106, 590, 35, '#1c2348', ct(2.500)) + fois(6, (i) => { const a = i * Math.PI / 3 + 0.3; return L(`M106 590L${(106 + Math.cos(a) * 34).toFixed(1)} ${(590 + Math.sin(a) * 34).toFixed(1)}`, '#ff8a80', 5); })
      + rond(106, 590, 12, 'url(#cx-or)', ct(2)) + L('M70 574q10-24 36-27', '#ffb4a0', 3)
      + L('M30 650V562', ENCRE, 9) + L('M30 650V562', '#5a69a0', 5) + lueur('cx-lan', 30, 552, 46, 46, '#ffd98a', 0.75) + F('M20 542h20l-3 22h-14Z', 'url(#cx-v)', ct(2.500)) + F('M15 542l15-12 15 12Z', '#2a3566', ct(2));
    const vitre = (d, x) => F(d, 'url(#cx-v)', ct(3)) + L(`M${x} 398l28-56`, '#fff', 6, 'opacity=".45"');
    const cabine = lueur('cx-cl', 124, 366, 160, 140, '#ffc57a', 0.45)
      /* la pince sur le câble et le bras de suspension */
      + L('M126 146C150 180 152 232 124 268', ENCRE, 19) + L('M126 146C150 180 152 232 124 268', 'url(#cx-ac)', 12) + R(98, 136, 56, 20, 'url(#cx-ac)', `rx="7" ${ct(3)} transform="rotate(-25 126 146)"`) + poulie(109, 150, 9) + poulie(143, 135, 9)
      + R(104, 260, 40, 18, 'url(#cx-ac)', `rx="5" ${ct()}`)
      /* le toit, la caisse, les vitres */
      + F('M30 306Q36 278 70 274Q124 264 178 274Q212 278 218 306Z', 'url(#cx-bo)', ct(3.500)) + L('M48 288Q124 270 200 288', '#fff', 3)
      + F('M30 306H218L228 372L214 456Q210 470 194 470H54Q38 470 34 456L20 372Z', 'url(#cx-cab)', ct(4)) + L('M36 313H212', '#ffb4a0', 3)
      + vitre('M38 322H78V410H42L32 372Z', 40) + vitre('M87 322H161V410H87Z', 98) + vitre('M170 322H210L216 372L206 410H170Z', 172)
      /* la lampe du plafond, la barre et deux paires de skis appuyées à la vitre */
      + lueur('cx-int', 124, 338, 34, 28, '#fffbe6', 0.95) + F('M112 328h24l-6-8h-12Z', '#701030') + L('M124 322V410', '#701030', 4)
      + [[54, 66, '#2a8c9e'], [66, 78, '#2a8c9e'], [196, 180, '#6a3a9a'], [208, 192, '#6a3a9a']].map(([a, b, c]) => L(`M${a} 408L${b} 344q${b > a ? 3 : -3}-11 ${b > a ? 10 : -10}-8`, c, 5)).join('')
      + R(30, 420, 188, 9, 'url(#cx-or)', `rx="4" ${ct(1.500)}`) + L('M124 432V466', '#701030', 2.500) + L('M46 448h60M142 448h60', '#ff9a8a', 2.500, 'opacity=".6"')
      + R(48, 470, 152, 10, '#2a3566', `rx="4" ${ct(2.500)}`) + L('M50 274Q124 258 198 274', '#f6f9ff', 6);
    const neige = F('M196 692Q226 668 268 678Q310 688 344 672Q374 662 392 680V692Z', 'url(#cx-n)');
    return sapin(340, 684, 1.05) + sapin(262, 682, 0.8) + pylone + neige + sapin(214, 690, 0.5) + cables + quai + cabine;
  }
  function art() {
    const h = des(9);
    return ciel(DEFS() + etoiles(h, 80, 340, '#dfe8ff') + lueur('cx-lune', 1340, 100, 170, 170, '#cfe0ff', 0.35) + rond(1340, 100, 36, '#f2f5ff') + rond(1330, 92, 7, '#ccd6f4') + rond(1354, 114, 9, '#ccd6f4')
      + F('M-20 640V480L120 400l90 60 130-100 150 140 160-60 180 90 170-130 130 90 140-110 130 70 90-60 130 80v480z', 'url(#cx-m1)', 'opacity=".5"')
      + F('M340 360l44 41-22-5-14 12-16-14-26 8zM1240 350l42 30-24-3-15 11-14-15-24 7zM1460 370l34 27-18-2-12 10-14-14-16 6z', 'url(#cx-n)', 'opacity=".75"'))
      + sol(DEFS() + lueur('cx-val', 800, 190, 560, 110, '#ffc57a', 0.3) + F('M0 170Q200 90 400 150T800 140T1200 120T1600 150V260H0z', 'url(#cx-m1)') + F('M0 214Q240 158 520 196T1040 188T1600 200V260H0z', 'url(#cx-n)'))
      + gauche(DEFS() + `<g class="cx-g">${G(26, 20, sapin(302, 646, 1.1) + multiprise())}</g>`)
      + droite(DEFS() + `<g class="cx-d">${telepherique()}</g>`)
      + haut(DEFS() + F('M0 300V236L60 200l50 40 70-60 80 70 60-30 70 40v40Z', 'url(#cx-m1)', 'opacity=".5"') + G(18, 20, telepherique(), 0.39).replace(/id="cx-/g, 'id="cx-t-').replace(/url\(#cx-(pl|bal|lan|cl|int)\)/g, 'url(#cx-t-$1)') + G(190, -76, multiprise(), 0.54));
  }
  DECORS['connexions'] = { ...DECORS['connexions'], art, fond: 'linear-gradient(#0f1a48,#23366e 40%,#545c98 68%,#a8809e 84%,#222848)' };
})();
