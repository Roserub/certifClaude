/* Les deux examens : une vraie salle d'examen le soir. Au mur la fenêtre, l'horloge (120 minutes) et les deux sujets affichés (A et D) ; au sol les tables. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bois', ['#c98a52', '#8a4f2c', '#5a2f1c'])}${lg(p + 'boisv', ['#7a4328', '#b87a46', '#5a2f1c'], 1)}${lg(p + 'papier', ['#fffbee', '#e9d9c0'])}${lg(p + 'or', ['#fff0b8', '#e0a440', '#8a5a18'], 1)}${lg(p + 'liege', ['#c89468', '#8e5c3c'])}${lg(p + 'nuit', ['#0f1440', '#2c2a6e', '#6a4a86'])}${lg(p + 'a', ['#a88aff', '#5a38b8'])}${lg(p + 'd', ['#ffb56c', '#c4561f'])}${lg(p + 'vert', ['#54c9a0', '#1f7358'])}</defs>`;
  const ombre = (x, y, rx, ry = rx * .12) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#08041a" opacity=".45"/>`;
  /* Une feuille de sujet (170 x 300) : A ou D, six questions à quatre cases. */
  function sujet(p, l, nom) {
    const ok = l === 'A' ? [1, 3, 0, 2, 1] : [2, 0, 3, 1, 2];
    return R(7, 10, 170, 300, '#1c0c10', 'rx="6" opacity=".4"') + R(0, 0, 170, 300, `url(#${p}papier)`, `rx="6" ${K}`) + F('M2 74V8q0-6 6-6h154q6 0 6 6v66z', `url(#${p}${l === 'A' ? 'a' : 'd'})`)
      + T(85, 56, l, 54, '#fff8e8') + T(85, 100, nom, 17, '#3a2460', 'letter-spacing="1"') + L('M18 112H152', '#b8a4c8', 2)
      + ok.map((b, i) => { const y = 136 + i * 34; return T(22, y + 5, i + 1, 15, '#3a2460') + fois(4, (k) => rond(54 + k * 30, y, 9, k === b ? '#2c1a5c' : '#fff', 'stroke="#6a54a0" stroke-width="2.5"')); }).join('')
      + rond(85, 2, 10, '#e2364f', K) + rond(82, -1, 3, '#fff', 'opacity=".8"');
  }
  /* Le tableau d'affichage (420 x 450) avec les deux sujets. */
  const tableau = (p) => R(12, 16, 420, 390, '#0b0418', 'rx="12" opacity=".45"') + R(0, 0, 420, 390, `url(#${p}boisv)`, `rx="12" ${K}`) + R(18, 18, 384, 354, `url(#${p}liege)`, `rx="4" ${K}`)
    + fois(70, (i) => rond(26 + (i * 97) % 368, 26 + (i * 53) % 336, 1.8, '#5c3520', 'opacity=".5"'))
    + G(34, 46, sujet(p, 'A', 'ARCHITECT'), 1, -2) + G(218, 40, sujet(p, 'D', 'DEVELOPER'), 1, 2)
    + L('M10 8H410', '#ffd9a8', 3, 'opacity=".5"');
  /* L'horloge de la salle : deux heures. */
  const horloge = (p, r) => rond(7, 11, r + 12, '#0b0418', 'opacity=".45"') + rond(0, 0, r + 12, `url(#${p}or)`, K) + rond(0, 0, r, `url(#${p}papier)`, K)
    + F(`M0 0V${-r + 12}A${r - 12} ${r - 12} 0 0 1 ${(r - 12) * .87} ${(r - 12) * .5}Z`, '#f08a3c', 'opacity=".32"')
    + fois(60, (i) => L(`M0 ${-r + 5}v${i % 5 ? 4 : 11}`, '#2c1a5c', i % 5 ? 1.5 : 4, `transform="rotate(${i * 6})"`))
    + T(0, r * .52, '120', r * .3, '#3a2460') + L(`M0 0V${-r + 17}`, ENCRE, 5) + L(`M0 0L${r * .45} ${r * .26}`, ENCRE, 8) + rond(0, 0, 8, '#e2364f', K)
    + L(`M${-r * .72} ${-r * .38}A${r * .82} ${r * .82} 0 0 1 ${-r * .1} ${-r * .82}`, '#fff', 7, 'opacity=".7"');
  /* La fenêtre cintrée (290 x 470) sur la nuit. */
  const fenetre = (p) => F('M-20 476V145a165 165 0 0 1 330 0V476z', '#7a5c96', K) + F('M0 462V145a145 145 0 0 1 290 0V462z', `url(#${p}nuit)`, K)
    + rond(206, 112, 34, '#fff3d6') + rond(219, 102, 30, '#232462') + rond(206, 112, 70, '#fff3d6', 'opacity=".08"')
    + [[50, 120], [96, 60], [120, 170], [60, 230], [240, 220], [180, 250], [34, 176], [160, 40]].map(([x, y]) => rond(x, y, 2, '#fff', 'opacity=".8"')).join('')
    + F('M0 462V380l44-8v-40h30v44l40 6 30-50 30 48 46-4v-34h28v40l42 6v74z', '#1a1240') + [[52, 350], [56, 392], [196, 398], [252, 380], [110, 414]].map(([x, y]) => R(x, y, 9, 12, '#ffd27a', 'opacity=".85"')).join('')
    + L('M145 0V462M0 150H290M0 306H290', '#5a3a72', 13) + L('M142 4V462M0 146H290M0 302H290', '#b494cc', 3, 'opacity=".7"')
    + R(-36, 470, 362, 22, `url(#${p}bois)`, `rx="4" ${K}`);
  const lampe = (p, x, y, s = 1) => G(x, y, ombre(0, 2, 40, 7) + F('M-28 0q28-16 56 0z', `url(#${p}or)`, K) + L('M0-8V-96q0-22 30-26', '#e0a440', 8) + F('M10-140q36-24 66 10l-10 26-60-6z', `url(#${p}vert)`, K) + `<ellipse cx="38" cy="-106" rx="30" ry="6" fill="#fff0b0" transform="rotate(6 38 -106)"/>` + F('M12-104L-30 0H120L66-100z', '#ffd98a', 'opacity=".13"'), s);
  /* Table d'élève vue de trois quarts. */
  function table(p, x, y, s) {
    return G(x, y, ombre(0, 112, 130, 14) + R(-46, -34, 92, 24, `url(#${p}bois)`, `rx="8" ${K}`) + R(-38, -14, 9, 40, '#3a1d12') + R(29, -14, 9, 40, '#3a1d12')
      + R(-96, 30, 13, 82, '#3a1d12', K) + R(83, 30, 13, 82, '#3a1d12', K) + F('M-92 0H92L120 36H-120z', `url(#${p}bois)`, K) + R(-120, 36, 240, 13, '#5a2f1c', K) + L('M-88 4H88', '#f0bc80', 3, 'opacity=".7"')
      + F('M-46 6H16L24 32H-52z', `url(#${p}papier)`, K) + L('M-36 13h40M-38 19h46M-40 25h32', '#7a63ab', 2.5) + L('M36 28l36-18', '#f0b23c', 6) + L('M72 10l7-4', ENCRE, 4), s);
  }
  /* Premier plan à gauche : le bureau, la copie à cocher, la lampe, la toque posée. */
  const bureau = (p) => ombre(190, 668, 220, 18) + R(34, 500, 24, 166, '#3a1d12', K) + R(316, 500, 24, 166, '#3a1d12', K) + R(52, 508, 268, 66, `url(#${p}bois)`, K) + R(140, 528, 92, 12, `url(#${p}or)`, 'rx="6"')
    + F('M26 420H354L378 492H2z', `url(#${p}bois)`, K) + R(2, 492, 376, 20, '#5a2f1c', `rx="3" ${K}`) + L('M30 426H350', '#f0bc80', 4, 'opacity=".7"')
    + F('M62 430H208L226 484H48z', `url(#${p}papier)`, K) + fois(3, (i) => L(`M${76 - i * 5} ${442 + i * 15}h22`, '#3a2460', 5) + fois(4, (k) => `<ellipse cx="${116 + k * 26 + i * 2}" cy="${442 + i * 15}" rx="8" ry="4.5" fill="${[1, 3, 0][i] === k ? '#2c1a5c' : '#fff'}" stroke="#6a54a0" stroke-width="2"/>`))
    + G(206, 482, R(0, -6, 74, 12, '#f4b93c', K) + F('M74-6l20 6-20 6z', '#efc9a0', K) + F('M88-2l6 2-6 2z', ENCRE) + R(-14, -6, 14, 12, '#e98aa8', K), 1, -20)
    + lampe(p, 268, 450, 1.05)
    /* la toque, à sa taille */
    + G(46, 416, ombre(16, 14, 44, 7) + F('M-8-4v18q24 12 48 0V-4z', '#241650', K) + F('M-36-8L16-30L68-8L16 14z', '#3a2a74', K) + L('M16-8L54 0v26', '#ffc64a', 4) + F('M48 24h12l3 16H45z', '#ffc64a', K), .9);
  function art() {
        const css = '<style>.d-deux-examens .d-art .d-g,.d-deux-examens .d-art .d-d{overflow:visible}@media(min-width:701px) and (max-width:1500px){.dx-g{transform:translate(0px,317px) scale(.52)}.dx-bu{transform:translate(188px,330px) scale(.5)}.dx-tab{transform:translate(58px,-625px) scale(.7)}.dx-hor{transform:translate(-180px,-435px) scale(.65)}}</style>';
    const salle = defs('dx-s') + `<defs>${lg('dx-sol', ['#6a3a38', '#2c1224'])}${lg('dx-lam', ['#5a3668', '#341c48'])}</defs>`
      + R(0, 52, 1600, 50, 'url(#dx-lam)') + R(0, 48, 1600, 8, '#a87ab4') + fois(21, (i) => R(i * 80 + 8, 64, 64, 28, 'none', 'stroke="#8a5c9c" stroke-width="2.5" rx="3"'))
      + R(0, 100, 1600, 160, 'url(#dx-sol)') + R(0, 100, 1600, 4, '#c98a6a')
      + fois(23, (i) => L(`M${800 + (i - 11) * 74} 104L${800 + (i - 11) * 150} 260`, '#1c0a14', 2.5, 'opacity=".6"')) + L('M0 132H1600M0 180H1600', '#1c0a14', 1.5, 'opacity=".4"')
      + lueur('dx-lu', 800, 170, 520, 100, '#ffd28a', .3) + [590, 800, 1010].map((x) => table('dx-s', x, 112, .82)).join('');
    const g = css + defs('dx-g') + '<g class="dx-g">' + G(52, -170, fenetre('dx-g')) + F('M50 322L300 322L400 668H70z', '#b9a8ff', 'opacity=".06"') + lueur('dx-gl', 290, 370, 190, 180, '#ffd98a', .4) + bureau('dx-g') + '</g>';
    /* À droite : l'horloge, le tableau des deux sujets, le bureau du surveillant avec les copies. */
    const pupitre = ombre(190, 668, 210, 18) + F('M44 470H336L352 664H28z', 'url(#dx-dboisv)', K) + R(72, 498, 236, 134, 'none', 'stroke="#f0bc80" stroke-width="3" rx="6" opacity=".5"')
      + R(140, 552, 100, 14, 'url(#dx-dor)', 'rx="7"') + L('M72 606H308', '#5a2f1c', 3) + R(20, 452, 340, 24, 'url(#dx-dbois)', `rx="5" ${K}`)
      + fois(6, (i) => R(74 + (i % 2) * 5, 441 - i * 9, 122, 11, 'url(#dx-dpapier)', `rx="2" ${K}`)) + L('M92 392h70', '#6a54a0', 4)
      + F('M244 452v-44q0-8 8-8h34q8 0 8 8v44z', 'url(#dx-da)', K) + L('M256 400l-6-38M270 400v-46M282 400l10-36', '#f4b93c', 6) + rond(252, 360, 4, '#e98aa8');
    const d = defs('dx-d') + '<g class="dx-hor">' + L('M170-480V-400', '#e0a440', 6) + lueur('dx-h', 170, -310, 190, 190, '#ffd98a', .3) + G(170, -310, horloge('dx-d', 84)) + '</g>'
      + '<g class="dx-tab">' + lueur('dx-t', 180, 20, 340, 320, '#ffd9a8', .22) + G(-40, -160, tableau('dx-d')) + '</g><g class="dx-bu">' + pupitre + '</g>';
    const tel = defs('dx-t') + lueur('dx-tl', 214, 140, 220, 180, '#ffd98a', .3)
      + G(112, 26, tableau('dx-t'), .62) + G(56, 140, horloge('dx-t', 80), .46) + L('M56 0V96', '#e0a440', 4)
      + R(10, 272, 370, 6, '#a87ab4', 'rx="3"');
    return ciel('') + sol(salle) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['deux-examens'] = { ...DECORS['deux-examens'], art, fond: 'linear-gradient(#1d1440, #382260 38%, #5c3670 68%, #2a1334)' };
})();
