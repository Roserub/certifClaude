/* Décor proposé pour « Choisir par la valeur » (bâtiment : la balance géante). Même trousse et mêmes règles que src/decors/ :
   rien d'important sous la vidéo, tout se lit sur les côtés et dans la bande du bas. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="va-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#va-${id})`;
  const DEFS = () => `<defs>${lg('or', ['#fff6c4', '#ffc94d', '#b06a0c'], 1, 0)}${lg('orv', ['#fff6c4', '#ffc94d', '#b06a0c'])}${lg('mur', ['#8a6fe0', '#553aa6', '#27185c'], 1, 1)}${lg('marbre', ['#f4eeff', '#b9a8e0', '#6a579c'], 1, 1)}${lg('bois', ['#6a3f2a', '#3c2016'], 1, 1)}${lg('fer', ['#7c74a8', '#2c2650'], 1, 1)}</defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const ROU = '#ff4d6d', VERT = '#5dffad', OR = '#ffc94d';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#07030f" opacity="${o}"/>`;
  const piece = (x, y, l = 44) => `<ellipse cx="${x}" cy="${y + 7}" rx="${l}" ry="${l * .3}" fill="#b06a0c" ${ct(3)}/><ellipse cx="${x}" cy="${y}" rx="${l}" ry="${l * .3}" fill="url(#va-orv)" ${ct(3)}/>`;
  const eclat = (x, y, r) => F(`M${x} ${y - r}L${x + r * .25} ${y - r * .25}L${x + r} ${y}L${x + r * .25} ${y + r * .25}L${x} ${y + r}L${x - r * .25} ${y + r * .25}L${x - r} ${y}L${x - r * .25} ${y - r * .25}Z`, '#fff6c4');

  /* La balance géante : à gauche le poids de ce que ça coûte, à droite ce que ça rapporte. C'est la valeur qui l'emporte. */
  function balance() {
    const plateau = (x, y0, y1, dedans) => L(`M${x} ${y0}L${x - 50} ${y1}M${x} ${y0}L${x + 50} ${y1}`, '#e6e0ff', 3.5) + dedans + G(x, y1, F('M-60 0H60Q54 36 0 38Q-54 36-60 0Z', U('or'), ct(4)) + F('M-44 8Q-40 24 -12 30', 'none', 'stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"'));
    return ombre(200, 668, 180, 18)
      + F('M96 664L124 604H276L304 664Z', U('mur'), ct(4)) + R(84, 650, 232, 18, U('marbre'), `rx="6" ${ct(3.5)}`) + fois(3, (i) => R(146 + i * 42, 620, 24, 26, '#ffd98a', `rx="4" ${ct(2.5)}`))
      + F('M162 606L180 560H220L238 606Z', U('or'), ct(4)) + R(186, 176, 28, 388, U('or'), `rx="6" ${ct(4)}`) + fois(4, (i) => L(`M190 ${250 + i * 80}H210`, '#b06a0c', 3))
      + plateau(63, 149, 316, G(63, 316, F('M-30 0H30L20 -52H-20Z', U('fer'), ct(3.5)) + F('M-9 -52V-66H9V-52', 'none', `stroke="${ENCRE}" stroke-width="9"`) + F('M-9 -52V-66H9V-52', 'none', 'stroke="#7c74a8" stroke-width="4"') + R(-14, -34, 28, 8, ROU, 'rx="3"')))
      + plateau(337, 203, 372, fois(4, (i) => piece(337, 362 - i * 13)) + eclat(386, 300, 15) + eclat(292, 326, 9))
      + G(200, 176, R(-142, -10, 284, 20, U('or'), `rx="10" ${ct(4)}`) + rond(-140, 0, 9, '#fff6c4', ct(3)) + rond(140, 0, 9, '#fff6c4', ct(3)) + rond(0, 0, 24, '#fff6c4', ct(4)) + rond(0, 0, 8, ENCRE), 1, 11)
      + F('M186 150L200 96L214 150Z', U('or'), ct(3.5)) + eclat(200, 70, 14);
  }
  /* Le tableau des options : on écarte d'abord celle qui casse une contrainte, puis on garde celle qui rapporte le plus. */
  function options() {
    const carte = (y, nom, cout, val, etat) => `<g${etat ? '' : ' opacity=".5"'}>` + R(40, y, 320, 116, etat === 2 ? '#fff6d8' : '#ece6ff', `rx="14" ${ct(4)}`) + T(86, y + 78, nom, 54, ENCRE) + R(134, y + 28, 200, 22, '#cfc6ee', 'rx="7"') + R(134, y + 28, cout, 22, ROU, 'rx="7"') + R(134, y + 68, 200, 22, '#cfc6ee', 'rx="7"') + R(134, y + 68, val, 22, '#e0a010', 'rx="7"') + '</g>'
      + (etat ? '' : L(`M56 ${y + 18}L344 ${y + 98}`, ROU, 8)) + (etat === 2 ? rond(350, y + 6, 28, VERT, ct(4)) + L(`M337 ${y + 6}l9 11l17 -22`, ENCRE, 7) + R(34, y - 6, 332, 128, 'none', `rx="18" stroke="${OR}" stroke-width="5"`) : '');
    return ombre(200, 668, 190, 18)
      + L('M110 580L80 664M290 580L320 664M200 580V664', ENCRE, 14) + L('M110 580L80 664M290 580L320 664M200 580V664', '#8a5a3a', 7)
      + R(14, 150, 372, 446, U('bois'), `rx="16" ${ct(5)}`) + R(26, 162, 348, 422, '#2a1a4a', `rx="9" ${ct(3.5)}`)
      + carte(184, 'A', 196, 184, 0) + carte(318, 'B', 70, 84, 1) + carte(452, 'C', 104, 168, 2);
  }
  function art() {
    const h = des(929);
    const css = '<style>@media(min-width:1500px) and (max-width:1699px){.va-r{transform:translate(100px,175px) scale(.75)}.va-g{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.va-r{transform:translate(180px,315px) scale(.55)}.va-g{transform:translate(0px,315px) scale(.55)}}</style>';
    let loin = '', ville = '';
    for (let x = -20; x < 1600; x += 44 + h() * 30) loin += R(x, 430 - h() * 80, 40 + h() * 26, 250, '#3a1a5c', 'opacity=".5"');
    for (let x = -20; x < 1600;) { const l = 46 + h() * 60, t = 18 + h() * 64; ville += R(x, 125 - t, l, t, '#24103e') + R(x, 125 - t, l, 3, '#6a3f86'); for (let i = 8; i < l - 10; i += 15) for (let j = 10; j < t - 8; j += 17) if (h() > .74) ville += R(x + i, 125 - t + j, 6, 8, '#ffd98a', 'opacity=".6"'); x += l + 4; }
    /* Cinq socles, cinq façons de créer de la valeur : une seule pèse pour ce décideur, c'est elle qu'on éclaire. */
    const socles = fois(5, (i) => { const x = 560 + i * 120, n = [2, 3, 5, 2, 3][i], fort = i === 2; return (fort ? rond(x, 150, 74, OR, 'opacity=".2"') : '') + ombre(x, 236, 50, 7, .5) + F(`M${x - 40} 234L${x - 32} 196H${x + 32}L${x + 40} 234Z`, U('marbre'), ct(3)) + R(x - 38, 186, 76, 12, U('marbre'), `rx="4" ${ct(3)}`) + `<g${fort ? '' : ' opacity=".55"'}>${fois(n, (k) => piece(x, 178 - k * 11, 26))}</g>` + (fort ? eclat(x + 40, 120, 11) + eclat(x - 38, 142, 7) : ''); });
    return ciel(css + DEFS() + etoiles(h, 70, 300, '#ffe9c8') + lueur('va-l1', 1430, 330, 380, 300, '#ffb14a', .3) + lueur('va-l2', 160, 520, 380, 300, '#d84a9a', .2) + loin)
      + sol(DEFS() + ville + R(0, 124, 1600, 136, '#2a1440') + R(0, 122, 1600, 5, '#a2729f') + fois(19, (i) => L(`M${i * 90} 127L${800 + (i * 90 - 800) * 1.6} 260`, '#4a2a62', 1.5)) + L('M0 156H1600M0 210H1600', '#4a2a62', 1.5) + socles)
      + gauche(DEFS() + lueur('va-g0', 190, 380, 230, 300, '#c59bff', .2) + `<g class="va-g">${options()}</g>`)
      + droite(DEFS() + lueur('va-d0', 210, 300, 230, 320, '#ffc94d', .22) + `<g class="va-r">${G(-16, 0, balance())}</g>`)
      + haut(DEFS() + lueur('va-h', 195, 150, 190, 150, '#ffb14a', .22) + G(14, 36, options(), .4) + G(232, 34, balance(), .37));
  }
  DECORS['essai-valeur'] = { art, gens: [], fond: 'linear-gradient(#170a2c,#3a1650 46%,#8a3f58 78%,#1c0b22)' };
})();
