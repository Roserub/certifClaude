/* Les outils et la boucle d'agent : un atelier. La pièce maîtresse est la grande boucle (demande, appel d'outil, exécution, résultat) ; les outils sont rangés au mur, le travail se fait à l'établi. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const K = `stroke="${ENCRE}" stroke-width="3.5" stroke-linejoin="round"`;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'or', ['#ffefb4', '#e5a73e', '#8c5716'], 1)}${lg(p + 'acier', ['#f6f3ff', '#a89fd0', '#5d548c'], 1)}${lg(p + 'bois', ['#d29258', '#90512c', '#582c1c'])}${lg(p + 'panneau', ['#a8714c', '#6c3e34'])}${lg(p + 'rouge', ['#ff6a7a', '#bd2446', '#73122e'])}${lg(p + 'nuit', ['#372368', '#140a2e'])}${lg(p + 'creme', ['#fffaee', '#ecd8c4'])}</defs>`;
  const ombre = (x, y, rx, ry = rx * .1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0b0318" opacity=".45"/>`;
  /* Les outils (centrés sur leur point d'accroche). */
  function outils(p) {
    const u = (n) => `url(#${p}${n})`;
    return {
      cle: F('M-11-34L-11 40Q-28 48-26 68Q-22 86 0 88Q22 86 26 68Q28 48 11 40V-34Q30-44 30-64Q28-82 12-88V-60L0-52L-12-60V-88Q-28-82-30-64Q-30-44-11-34z', u('acier'), K) + rond(0, 66, 9, '#43264a', K) + L('M-4-28V34', '#fff', 4, 'opacity=".6"'),
      marteau: R(-9, -48, 18, 132, u('bois'), `rx="7" ${K}`) + R(-11, 44, 22, 44, u('rouge'), `rx="7" ${K}`) + F('M-40-76H22Q44-74 52-52Q34-62 20-52V-46H-40z', u('acier'), K) + R(-46, -78, 12, 34, u('acier'), `rx="3" ${K}`),
      scie: F('M-14-30L22-30L34 96L-30 100z', u('acier'), K) + fois(10, (i) => F(`M${-14 - i * 1.6} ${-26 + i * 13}l-10 9 9 4z`, '#d8d2f0', `stroke="${ENCRE}" stroke-width="2"`)) + F('M-22-82H24Q36-80 34-62L26-28H-18L-30-62Q-32-80-22-82z', u('bois'), K) + R(-10, -68, 20, 24, '#43264a', `rx="9" ${K}`),
      pince: L('M-22 82Q-22 40 6 6', '#c42c4c', 15) + L('M22 82Q22 40-6 6', '#e84868', 15) + F('M-4 8L-18-42Q-14-66-3-68V-18z', u('acier'), K) + F('M4 8L18-42Q14-66 3-68V-18z', u('acier'), K) + rond(0, 4, 10, u('or'), K),
      loupe: L('M0 22V82', ENCRE, 22) + L('M0 24V80', '#b4712e', 15) + rond(0, -16, 40, '#bff1ff', 'opacity=".4"') + rond(0, -16, 40, 'none', `stroke="${ENCRE}" stroke-width="15"`) + rond(0, -16, 40, 'none', `stroke="url(#${p}or)" stroke-width="9"`) + L('M-24-26q6-16 24-18', '#fff', 6),
      tournevis: R(-13, -78, 26, 74, u('rouge'), `rx="11" ${K}`) + L('M-5-68V-16M5-68V-16', '#fff', 2.5, 'opacity=".35"') + R(-16, -8, 32, 14, u('or'), `rx="3" ${K}`) + R(-5, 6, 10, 74, u('acier'), K) + F('M-8 78h16l-4 16h-8z', u('acier'), K),
    };
  }
  /* Le panneau perforé (360 x 500) avec ses outils accrochés. */
  function panneau(p) {
    const o = outils(p);
    const clou = (x, y) => rond(x, y, 7, `url(#${p}or)`, K);
    return R(12, 18, 360, 500, '#0b0318', 'rx="14" opacity=".45"') + R(0, 0, 360, 500, `url(#${p}bois)`, `rx="14" ${K}`) + R(20, 20, 320, 460, `url(#${p}panneau)`, `rx="6" ${K}`)
      + fois(8 * 12, (i) => rond(45 + (i % 8) * 38.5, 45 + Math.floor(i / 8) * 37.5, 3.6, '#3a1c22', 'opacity=".75"'))
      + [[o.cle, 74, 140], [o.marteau, 178, 136], [o.scie, 288, 138], [o.pince, 76, 360], [o.loupe, 180, 352], [o.tournevis, 290, 356]].map(([f, x, y]) => G(x + 9, y + 11, f, 1, 0, 'style="filter:brightness(0)" opacity=".28"') + G(x, y, f) + clou(x, y - 96)).join('');
  }
  /* La boucle : quatre postes sur un anneau de laiton, centre (0,0), rayon 150. */
  function boucle(p) {
    const u = (n) => `url(#${p}${n})`, RA = 150;
    const pt = (a, r = RA) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
    const arc = (a, b) => `M${pt(a).map((v) => v.toFixed(1))}A${RA} ${RA} 0 0 1 ${pt(b).map((v) => v.toFixed(1))}`;
    const demande = F('M-34-30H34q8 0 8 8v30q0 8-8 8H-8l-20 18V16h-6q-8 0-8-8v-30q0-8 8-8z', u('creme'), K) + L('M-26-16h52M-26-2h36', '#6a4a96', 6);
    const appel = R(-42, -32, 84, 56, u('creme'), `rx="9" ${K}`) + T(0, 7, '{ }', 36, '#1a6a78');
    const engr = fois(9, (i) => R(-7, -39, 14, 16, u('or'), `rx="3" transform="rotate(${i * 40})" ${K}`)) + rond(0, 0, 28, u('or'), K) + rond(0, 0, 11, '#43264a', K);
    const res = R(-30, -38, 60, 70, u('creme'), `rx="7" ${K}`) + L('M-18-22h36M-18-9h24', '#6a4a96', 6) + rond(14, 18, 19, '#2fbf7f', K) + L('M5 18l7 7 12-14', '#fff', 5);
    const poste = (a, c, ic, nom, l) => { const [x, y] = pt(a); return G(x, y, rond(8, 12, 66, '#0b0318', 'opacity=".45"') + rond(0, 0, 66, u('or'), K) + rond(0, 0, 55, c, K) + F('M-46-22A50 50 0 0 1 24-46Q-16-36-46-22z', '#fff', 'opacity=".22"') + G(0, -6, ic)
      + R(-l / 2, 40, l, 34, u('nuit'), `rx="9" ${K}`) + R(-l / 2 + 4, 44, l - 8, 26, 'none', 'stroke="#e5a73e" stroke-width="2" rx="6"') + T(0, 64, nom, 20, '#fff0cc')); };
    return rond(10, 16, RA + 34, '#0b0318', 'opacity=".4"') + rond(0, 0, RA + 30, u('bois'), K) + rond(0, 0, RA + 18, u('nuit'), K)
      + fois(24, (i) => rond(...pt(i * 15 + 7.5, RA + 24), 3.5, '#ffe2a0'))
      + L(arc(0, 179.9) + arc(180, 359.9), ENCRE, 32) + L(arc(0, 179.9) + arc(180, 359.9), `url(#${p}or)`, 23) + L(arc(200, 340), '#fff', 4, 'opacity=".5"')
      + [-45, 45, 135, 225].map((a) => G(...pt(a), F('M-18-22L24 0L-18 22L-7 0z', '#5ef0e4', K), 1, a + 90)).join('')
      + rond(0, 0, 62, u('or'), K) + rond(0, 0, 51, u('nuit'), K)
      + L('M-22-14a24 24 0 0 1 42-5M22-2a24 24 0 0 1-42 5', '#5ef0e4', 8) + F('M27-34l-2 24-21-9zM-27 18l2-24 21 9z', '#5ef0e4') + T(0, 37, 'agent', 19, '#fff0cc')
      + poste(-90, '#6a34a0', demande, 'demande', 128) + poste(0, '#1c7f8a', appel, 'appel', 104) + poste(90, '#b03a66', engr, 'exécution', 140) + poste(180, '#34358a', res, 'résultat', 124);
  }
  const lampe = (p, x, y0, y, l = 240) => L(`M${x} ${y0}V${y}`, '#170a2a', 5) + F(`M${x - 30} ${y + 36}L${x - 110} ${y + l}H${x + 110}L${x + 30} ${y + 36}z`, '#ffd98a', 'opacity=".08"') + lueur(p + 'lp' + x, x, y + 34, 80, 60, '#ffd98a', .5)
    + R(x - 11, y - 8, 22, 16, `url(#${p}or)`, K) + F(`M${x - 44} ${y + 34}Q${x - 40} ${y} ${x} ${y}Q${x + 40} ${y} ${x + 44} ${y + 34}z`, '#2c8c82', K) + `<ellipse cx="${x}" cy="${y + 35}" rx="34" ry="7" fill="#fff2bc"/>`;
  /* Un établi : plateau à la cote y, pieds jusqu'à y + h. */
  const etabli = (p, x, y, l, h) => ombre(x + l / 2, y + h, l * .6) + [x + 14, x + l - 40].map((a) => R(a, y + 16, 26, h - 18, `url(#${p}bois)`, K)).join('') + R(x + 30, y + h * .6, l - 60, 16, '#582c1c', K)
    + R(x, y, l, 30, `url(#${p}bois)`, `rx="5" ${K}`) + L(`M${x + 6} ${y + 5}h${l - 12}`, '#f6c088', 4) + L(`M${x + 20} ${y + 19}h${l * .3}M${x + l * .55} ${y + 14}h${l * .25}`, '#582c1c', 2.5);
  const coffre = (p, x, y) => G(x, y, L('M-34-66v-10q0-10 10-10h48q10 0 10 10v10', '#c9c0ea', 9) + R(-70, -68, 140, 68, `url(#${p}rouge)`, `rx="9" ${K}`) + R(-70, -46, 140, 8, '#73122e') + R(-13, -52, 26, 22, `url(#${p}or)`, `rx="4" ${K}`) + L('M-62-60h124', '#fff', 3, 'opacity=".4"'));
  const ecran = (p, x, y) => G(x, y, R(-14, -22, 28, 22, `url(#${p}acier)`, K) + R(-40, -6, 80, 8, `url(#${p}acier)`, `rx="3" ${K}`) + R(-66, -108, 132, 88, `url(#${p}acier)`, `rx="9" ${K}`) + R(-56, -98, 112, 68, '#0e0a24', 'rx="4"') + L('M-44-84l12 10-12 10', '#5ef0a0', 5) + L('M-22-62h18', '#5ef0a0', 5) + L('M-44-48h58M-44-40h36', '#8c7fc0', 4));
  const base = (p, x, y) => G(x, y, fois(3, (i) => G(0, -20 - i * 24, F('M-36-12v22c0 16 72 16 72 0v-22z', `url(#${p}acier)`, K) + `<ellipse cy="-12" rx="36" ry="11" fill="#eee8ff" ${K}/>` + rond(18, 8, 4, '#5ef0a0'))));
  function art() {
    const css = '<style>.d-tool-use .d-art .d-g,.d-tool-use .d-art .d-d{overflow:visible}@media(min-width:701px) and (max-width:1500px){.tu-g{transform:translate(0px,336px) scale(.52)}.tu-b{transform:translate(102px,-697px) scale(.72)}.tu-e{transform:translate(188px,329px) scale(.53)}}</style>';
    /* Le mur de briques, qui s'efface vers le bas. */
    const mur = fois(20, (j) => { const y = j * 32; return `<g opacity="${(.3 * (1 - j / 20)).toFixed(3)}">` + L(`M0 ${y}H1600`, '#0c0420', 3) + fois(21, (i) => L(`M${i * 80 + (j % 2) * 40} ${y}v32`, '#0c0420', 3)) + '</g>'; });
    const etab = defs('tu-s') + `<defs>${lg('tu-sol', ['#6c3446', '#200c28'])}</defs>` + R(0, 100, 1600, 160, 'url(#tu-sol)') + R(0, 94, 1600, 8, '#b76a78')
      + fois(6, (i) => L(`M0 ${118 + i * i * 4 + i * 16}H1600`, '#1c0818', 2, 'opacity=".5"')) + fois(23, (i) => L(`M${800 + (i - 11) * 76} 104L${800 + (i - 11) * 130} 260`, '#1c0818', 2, 'opacity=".4"'))
      + lueur('tu-ls', 800, 160, 500, 110, '#ffd28a', .28)
      + etabli('tu-s', 440, 150, 290, 80) + etabli('tu-s', 876, 150, 290, 80)
      + coffre('tu-s', 640, 150) + G(528, 137, outils('tu-s').cle, .7, 78) + G(956, 149, ecran('tu-s', 0, 0), .78) + G(1070, 158, base('tu-s', 0, 0), .82);
    const vis = R(40, 452, 70, 22, 'url(#tu-gacier)', K) + R(48, 420, 20, 34, 'url(#tu-gacier)', K) + R(86, 420, 20, 34, 'url(#tu-gacier)', K) + R(106, 434, 34, 9, 'url(#tu-gacier)', K) + L('M140 420v38', '#c9c0ea', 7);
    const g = css + defs('tu-g') + '<g class="tu-g">' + lueur('tu-lg', 190, 60, 300, 380, '#ffcf8a', .22) + G(20, -190, panneau('tu-g')) + etabli('tu-g', 6, 474, 250, 186) + vis + G(192, 474, coffre('tu-g', 0, 0), .72) + '</g>';
    const plans = R(24, 452, 104, 22, 'url(#tu-dcreme)', `rx="10" ${K}`) + rond(34, 463, 6, '#a88ac0');
    const d = defs('tu-d') + '<g class="tu-b">' + L('M170-760V-160', '#170a2a', 8) + lueur('tu-lb', 170, 35, 340, 340, '#ffb47a', .26) + G(170, 35, boucle('tu-d')) + '</g>'
      + '<g class="tu-e">' + etabli('tu-d', 14, 474, 372, 186) + plans + R(236, 424, 76, 52, 'url(#tu-dbois)', `rx="5" ${K}`) + L('M240 438h68M240 458h68', '#582c1c', 4) + G(318, 400, outils('tu-d').tournevis, .62, 14) + G(340, 402, outils('tu-d').pince, .55, 24) + R(300, 426, 52, 50, 'url(#tu-dacier)', `rx="8" ${K}`) + R(300, 440, 52, 14, 'url(#tu-drouge)', K) + '</g>';
    const tel = defs('tu-t') + lueur('tu-lt', 195, 150, 220, 180, '#ffb47a', .3) + G(195, 152, boucle('tu-t'), .6)
      + G(30, 130, outils('tu-t').cle, .72) + G(360, 134, outils('tu-t').marteau, .72) + rond(30, 60, 5, 'url(#tu-tor)', K) + rond(360, 64, 5, 'url(#tu-tor)', K);
    return ciel(css + '<style>@media(max-width:700px){.tu-mur{display:none}}</style>' + defs('tu-c') + '<g class="tu-mur">' + mur + lampe('tu-c', 1060, 0, 92, 300) + '</g>') + sol(etab) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['tool-use'] = { ...DECORS['tool-use'], art, fond: 'linear-gradient(#221044,#44205e 40%,#703060 68%,#924a5c 84%,#3a1430)' };
})();
