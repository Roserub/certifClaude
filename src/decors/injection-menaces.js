(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const grad = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="in-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const U = (id) => `url(#in-${id})`;
  const defs = () => `<defs>${grad('p', '#f9e7be', '#b9895a', 0.5, 1)}${grad('rou', '#fff1d0', '#8a5c34')}${grad('bois', '#a86b3c', '#3e1e16', 0.6, 1)}${grad('or', '#ffe3a0', '#94601a', 1, 1)}${grad('rg', '#ff4a54', '#78061f')}${grad('ch', '#d9995a', '#5e2c1c', 0.25, 1)}${grad('ch2', '#7a4428', '#2c1210')}${grad('fer', '#b7a6c8', '#372744', 0.6, 1)}${grad('pierre', '#8a6484', '#2c1a38', 1, 0)}</defs>`;
  const trait = `stroke="${ENCRE}" stroke-width="4"`;
  function flamme(x, y, s, n) {
    return G(x, y, lueur(`in-t${n}`, 0, -20, 90, 90, '#ff9a3c', 0.55) + F('M-9 8h18l-5 62h-8z', U('bois'), trait) + R(-16, -2, 32, 12, U('or'), `rx="3" ${trait}`) + F('M0-52q26 30 14 44q-6 10-14 8q-22 0-14-24q4 8 8 8q-6-18 6-36z', '#ff6a2c') + F('M1-26q12 14 6 22q-8 8-14-2q-2-10 8-20z', '#ffd95a'), s);
  }
  /* Le parchemin que Claude lit : des lignes ordinaires, et une qui donne un ordre. */
  function parchemin() {
    const gris = (y, l, x = 82) => L(`M${x} ${y}h${l}`, '#7c573d', 7, 'opacity=".8"');
    const rouleau = (y) => R(34, y, 312, 36, U('rou'), `rx="18" ${trait}`) + [20, 346].map((x) => R(x, y - 6, 16, 48, U('or'), `rx="7" ${trait}`)).join('') + L(`M58 ${y + 9}h250`, '#fff8e4', 4, 'opacity=".7"');
    return `<ellipse cx="200" cy="658" rx="190" ry="16" fill="#0b0414" opacity=".5"/>`
      + L('M100 640L80 664M280 640l20 24', ENCRE, 13) + L('M100 640L80 664M280 640l20 24', U('or'), 6)
      + F('M66 176H330l-6 400H58q14-200 8-400z', '#0b0414', 'opacity=".45" transform="translate(12 10)"')
      + F('M54 170H320q-16 200-6 410H48q14-210 6-410z', U('p'), trait)
      + rouleau(144) + rouleau(566)
      + gris(214, 190) + gris(238, 212) + gris(262, 150) + gris(298, 204) + gris(322, 170)
      /* la ligne piégée */
      + lueur('in-cache', 184, 388, 190, 70, '#ff2a4a', 0.6)
      + R(60, 352, 250, 74, '#2a0616', `rx="8" stroke="#ff4a54" stroke-width="4"`) + T(86, 398, '&gt;_', 30, '#ff8a90', 'font-family="monospace"') + L('M116 377h170M116 402h128', '#ff5c66', 8)
      + gris(458, 206) + gris(482, 160) + gris(506, 196) + gris(530, 110)
      /* l'ordre sort de la page, comme un crochet */
      + L('M306 388C362 388 372 440 344 466q-26 20-36-8', ENCRE, 15) + L('M306 388C362 388 372 440 344 466q-26 20-36-8', U('rg'), 8) + F('M308 458l-14 2 8-24 14 16z', '#ff4a54', trait)
      + G(292, 552, F('M-10 10l-8 54 16-12 14 14 4-56z', U('rg'), trait) + rond(0, 0, 30, U('rg'), trait) + rond(0, 0, 19, 'none', 'stroke="#ff9a96" stroke-width="3"') + T(0, 9, '!', 28, '#ffe3d0'));
  }
  /* Le trio dangereux : données privées, contenu non fiable, sortie vers l'extérieur ; un côté retiré. */
  function trio() {
    const med = (x, y, c, dessin) => G(x, y, rond(5, 7, 46, '#08031a', 'opacity=".45"') + rond(0, 0, 46, U('or'), trait) + rond(0, 0, 35, '#1d0f30', `stroke="${c}" stroke-width="3"`) + dessin);
    return L('M0-100L-110 82M-110 82H110', ENCRE, 17) + L('M0-100L-110 82M-110 82H110', U('or'), 8)
      /* le côté coupé */
      + L('M0-100L38-37M72 20L110 82', ENCRE, 17) + L('M0-100L38-37M72 20L110 82', U('or'), 8) + L('M40-18l30 14M50 0l28 12', '#7fffd0', 6)
      + med(0, -100, '#ffd98a', R(-15, -3, 30, 24, U('or'), 'rx="4"') + L('M-9-3v-8a9 9 0 0 1 18 0v8', '#ffd98a', 5) + rond(0, 8, 4, ENCRE))
      + med(-110, 82, '#ff6a72', R(-16, -20, 32, 40, U('p'), 'rx="3"') + L('M-9-10h18M-9 10h14', '#7c573d', 3.5) + L('M-9 0h18', '#e0243e', 5))
      + med(110, 82, '#8fd8ff', L('M-18 16L16-16M-2-18h20v20', '#aee6ff', 6));
  }
  /* Le cheval de Troie : un cadeau de planches, la trappe ouverte sur l'ordre caché. */
  function cheval() {
    const bois = U('ch'), sombre = U('ch2');
    const clou = (pts, r = 5) => pts.map(([x, y]) => rond(x, y, r, U('fer'), `stroke="${ENCRE}" stroke-width="2"`)).join('');
    const joint = (d) => L(d, '#3a170f', 3, 'opacity=".75"');
    const roue = (x, y, r, o) => rond(x, y, r, o ? '#2c1210' : U('ch2'), trait) + rond(x, y, r - 5, 'none', `stroke="${U('fer')}" stroke-width="7"`) + fois(4, (i) => { const a = i * Math.PI / 4; return L(`M${x - Math.cos(a) * (r - 9)} ${y - Math.sin(a) * (r - 9)}L${x + Math.cos(a) * (r - 9)} ${y + Math.sin(a) * (r - 9)}`, o ? '#5e2c1c' : '#c98a52', 7); }) + rond(x, y, 12, U('or'), trait);
    const avant = 'M94 372C122 356 158 372 156 402L138 486L144 560L160 590H96L108 560L100 486C90 450 82 400 94 372Z';
    const arriere = 'M272 360C326 340 366 372 360 420C354 456 326 476 320 500L332 560L350 590H284L292 560L284 496C290 468 298 456 278 434C258 416 248 380 272 360Z';
    const corps = 'M70 336C80 282 132 268 190 276C236 282 284 250 332 276C374 298 380 380 344 414C300 454 156 456 108 428C76 408 64 372 70 336Z';
    const cou = 'M72 356C80 300 112 252 96 184L124 98C180 96 212 140 206 206C202 250 196 278 214 300L120 372Z';
    const tete = 'M134 96C100 90 76 118 58 146L12 206C0 224 10 244 30 248C48 250 58 236 72 230C96 224 104 210 106 188C130 178 154 150 134 96Z';
    return `<ellipse cx="205" cy="668" rx="215" ry="22" fill="#0b0414" opacity=".55"/><defs><clipPath id="in-cl"><path d="${corps}"/></clipPath><clipPath id="in-cc"><path d="${cou}"/></clipPath></defs>`
      + roue(112, 622, 38, 1) + roue(384, 622, 38, 1)
      /* jambes du fond, plus sombres */
      + G(46, -8, F(avant, sombre, trait)) + G(-40, -8, F(arriere, sombre, trait))
      /* la queue en lames */
      + F('M336 286C398 274 416 360 396 492L382 462L372 486C362 420 380 362 330 338Z', sombre, trait) + joint('M348 294C392 300 396 370 386 458M340 310C372 322 380 380 372 470')
      + F(corps, bois, trait) + `<g clip-path="url(#in-cl)">` + joint('M60 306C150 286 250 292 380 280M60 338C160 318 270 332 380 314M60 370C160 356 270 368 380 350M60 402C160 394 270 404 380 386M60 434C160 428 270 440 380 420') + joint('M140 296v28M262 292v30M204 360v30M318 354v28M110 372v24M290 404v30M170 410v24M230 326v32') + F('M60 390C160 442 290 448 380 370V470H60Z', '#1c0810', 'opacity=".38"') + L('M76 320C96 288 140 282 190 288C236 292 288 266 330 286', '#ffd9a0', 6, 'opacity=".55"')
      + L('M130 268C112 330 114 390 134 456M300 258C322 320 320 390 296 456', ENCRE, 24) + L('M130 268C112 330 114 390 134 456M300 258C322 320 320 390 296 456', U('fer'), 16) + '</g>' + clou([[124, 300], [117, 346], [121, 396], [309, 296], [315, 346], [311, 392]])
      /* le cou, sa crinière et la tête */
      + F('M118 96C196 72 250 136 232 214C226 248 228 278 246 302L204 306C188 278 196 240 198 210C204 142 172 106 124 104Z', U('rg'), trait) + L('M152 90L146 106M190 104L172 124M218 134L194 148M232 174L202 180M230 218L198 214M228 258L196 250M234 286L202 282', ENCRE, 4)
      + F(cou, bois, trait) + `<g clip-path="url(#in-cc)">` + joint('M92 352C104 290 142 244 134 120M122 364C138 300 178 250 166 110M158 352C172 300 206 250 192 130') + joint('M108 292l28 6M142 236l28 4M134 160l30-2M166 200l30 4') + F('M72 356C80 300 112 252 96 184L112 190C130 250 104 310 98 370Z', '#1c0810', 'opacity=".35"') + '</g>'
      + L('M80 322C120 344 170 320 204 280', ENCRE, 22) + L('M80 322C120 344 170 320 204 280', U('fer'), 14) + clou([[96, 328], [132, 330], [172, 310]], 4)
      + F('M118 106L108 46L140 94Z', sombre, trait) + F('M134 100L156 48L162 112Z', bois, trait) + F(tete, bois, trait) + joint('M124 104L46 196M130 140L84 190M58 146l20 18M36 176l20 18')
      + L('M48 160L88 220M56 150L128 132', ENCRE, 14) + L('M48 160L88 220M56 150L128 132', U('fer'), 8) + clou([[60, 172], [80, 207], [86, 146]], 3.5)
      + F('M82 140Q100 124 118 138Q100 150 82 140Z', '#16060c', trait) + L('M90 139q10-6 20-2', '#ffb45c', 3) + F('M18 212q14-6 16 6q-10 10-16-6Z', '#16060c') + L('M16 232C32 228 46 234 58 228', ENCRE, 4)
      /* la trappe ouverte sur le flanc : l'ordre caché */
      + lueur('in-tr', 215, 372, 100, 80, '#ff2a4a', .75) + R(172, 336, 90, 72, '#1a0410', `rx="6" stroke="${ENCRE}" stroke-width="6"`) + T(198, 381, '&gt;_', 27, '#ff8a90', 'font-family="monospace"') + L('M224 364h26M224 380h18', '#ff5c66', 6) + R(172, 336, 90, 72, 'none', `rx="6" stroke="#ff5c66" stroke-width="2.5"`)
      + F('M172 408H262L276 462H158Z', U('bois'), trait) + joint('M196 410l-7 50M218 410v50M240 410l7 50') + L('M168 446H268', U('fer'), 7) + rond(217, 452, 7, U('or'), trait) + clou([[182, 408], [252, 408]], 5)
      /* les pattes du devant et leurs chevilles */
      + F(avant, bois, trait) + joint('M122 386L118 482L124 578M140 400L128 482') + F(arriere, bois, trait) + joint('M306 372C346 396 336 448 304 490L312 578')
      + [[124, 396], [119, 488], [310, 394], [304, 498]].map(([x, y]) => rond(x, y, 17, U('fer'), trait) + rond(x, y, 6, U('or'), `stroke="${ENCRE}" stroke-width="2"`)).join('')
      + R(94, 570, 68, 14, U('fer'), `rx="3" ${trait}`) + R(282, 570, 70, 14, U('fer'), `rx="3" ${trait}`)
      /* le plateau roulant */
      + F('M8 592L34 576H410L392 592Z', '#c98a52', trait) + R(8, 592, 384, 32, U('bois'), `rx="3" ${trait}`) + F('M392 592L410 576V608L392 624Z', sombre, trait) + joint('M14 608H386M90 594v14M210 608v14M300 594v14')
      + roue(62, 630, 45) + roue(338, 630, 45) + L('M8 606C-14 610-18 640-6 660', ENCRE, 9) + L('M8 606C-14 610-18 640-6 660', '#c9a36a', 5);
  }
  /* La tour de guet, où pend la bannière du trio dangereux. */
  function tour() {
    let pierres = '';
    for (let j = 0; j < 17; j++) for (let i = 0; i < 4; i++) pierres += L(`M${1268 + i * 48 + (j % 2) * 24} ${86 + j * 34}v28`, '#1c0f2a', 2, 'opacity=".55"');
    return R(1262, 70, 176, 600, U('pierre')) + fois(17, (j) => L(`M1262 ${80 + j * 34}H1438`, '#1c0f2a', 2, 'opacity=".55"')) + pierres + R(1248, 48, 204, 28, U('pierre'), trait) + fois(5, (i) => R(1248 + i * 44, 22, 28, 28, U('pierre'), trait))
      + L('M1262 70V640M1438 70V640', ENCRE, 4)
      + R(1278, 88, 144, 10, U('or'), `rx="5" ${trait}`) + F('M1288 96H1412V316L1350 290L1288 316Z', U('rg'), trait) + F('M1298 106H1402V298L1350 276L1298 298Z', 'none', 'stroke="#ffd98a" stroke-width="3"') + G(1350, 196, trio(), .42);
  }
  function art() {
    const h = des(17);
    const css = '<style>.d-injection-menaces .d-d{overflow:visible}@media(min-width:1500px) and (max-width:1699px){.in-r{transform:translate(100px,175px) scale(.75)}.in-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.in-r{transform:translate(209px,364px) scale(.48)}.in-g{transform:translate(0px,315px) scale(.55)}}@media(max-width:700px){.in-pc{display:none}}</style>';
    const loin = F('M-10 640V470H40v-20h30v20h40v-20h30v20h60v-90h16v-18h24v18h16v-18h24v18h16v90H640v-20h30v20h40v-20h30v20h300v-70h16v-18h24v18h16v-18h24v18h16v70H1610V640Z', '#4a2a52', 'opacity=".55"');
    let pierres = ''; for (let j = 0; j < 4; j++) for (let x = (j % 2) * -34; x < 1600; x += 68) pierres += R(x + 2, 140 + j * 30, 64, 27, h() > 0.6 ? '#5e3e5c' : '#4e3250', 'rx="3"') + R(x + 5, 142 + j * 30, 58, 3, '#b98aa0', 'opacity=".35"');
    const merlons = fois(24, (i) => { const x = i * 68 + 2; return F(`M${x} 112l8-8h34l-8 8Z`, '#8a6484', trait) + F(`M${x + 34} 112l8-8v24l-8 8Z`, '#2c1a38', trait) + R(x, 112, 34, 26, '#5e3e5c', trait); });
    /* La porte fortifiée : herse baissée, le réseau est coupé. */
    const arc = (r) => `M${800 - r} 260V${150}A${r} ${r} 0 0 1 ${800 + r} 150V260`;
    const porte = R(688, 66, 224, 194, '#5a3a5c', `rx="4" ${trait}`) + fois(5, (i) => R(686 + i * 49, 46, 30, 22, '#6d4a6c', trait)) + F(arc(80) + 'Z', '#150818', trait)
      + F('M706 260V150A94 94 0 0 1 894 150V260H880V150A80 80 0 0 0 720 150V260Z', '#9a7490', trait) + fois(9, (i) => { const a = Math.PI + i * Math.PI / 8; return L(`M${(800 + Math.cos(a) * 80).toFixed(0)} ${(150 + Math.sin(a) * 80).toFixed(0)}L${(800 + Math.cos(a) * 94).toFixed(0)} ${(150 + Math.sin(a) * 94).toFixed(0)}`, ENCRE, 3); })
      + fois(5, (i) => { const x = 756 + i * 22; return R(x - 4, 96 + Math.abs(i - 2) * 9, 8, 150 - Math.abs(i - 2) * 9, U('fer'), `stroke="${ENCRE}" stroke-width="2"`) + F(`M${x - 6} 244h12l-6 16Z`, U('fer')); }) + [128, 168, 208].map((y) => R(738, y, 124, 9, U('fer'), `rx="3" stroke="${ENCRE}" stroke-width="2"`)).join('')
      + rond(800, 172, 24, U('or'), trait) + R(789, 168, 22, 18, ENCRE, 'rx="3"') + L('M793 168v-6a7 7 0 0 1 14 0v6', ENCRE, 4);
    const mur = R(0, 136, 1600, 124, '#33203c') + pierres + merlons + porte + flamme(660, 112, 0.8, 1) + flamme(940, 112, 0.8, 2);
    return ciel(css + defs() + etoiles(h, 80, 300, '#ffeede') + lueur('in-l', 950, 330, 500, 220, '#d0703c', 0.25) + rond(1176, 70, 26, '#ffedc4') + rond(1188, 62, 22, '#17102f') + loin + `<defs><linearGradient id="in-fg" gradientUnits="userSpaceOnUse" x1="0" y1="420" x2="0" y2="635"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="in-mk" maskUnits="userSpaceOnUse" x="1200" y="0" width="300" height="640"><rect x="1200" width="300" height="640" fill="url(#in-fg)"/></mask></defs><g class="in-pc" mask="url(#in-mk)">${tour()}</g>`)
      + sol(defs() + '<style>@media(max-width:700px){.in-m{transform:translate(0px,0px)}}</style>' + mur)
      + gauche(defs() + `<g class="in-g">${parchemin()}</g>`)
      + droite(defs() + `<g class="in-r">${G(-70, -74, cheval(), 1.11)}</g>`)
      + haut(defs() + lueur('in-h', 195, 150, 190, 150, '#d0703c', .2) + G(8, 34, parchemin(), .37) + G(196, 42, cheval(), .34));
  }
  DECORS['injection-menaces'] = { ...DECORS['injection-menaces'], art, fond: 'linear-gradient(#0e0a28,#2a1442 42%,#5c2a40 70%,#a85c38 86%,#231018)' };
})();
