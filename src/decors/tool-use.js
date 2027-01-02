/* Les outils et la boucle d'agent : la grande roue du bâtiment, dont les nacelles sont les temps de la boucle (demande, appel d'outil, exécution, résultat) ; les outils au mur. */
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
  /* La grande roue du bâtiment (cercle bleu, cercle rose, huit rayons, étoile), centre (0,0), rayon 190 ; ses quatre nacelles sont les temps de la boucle. */
  function boucle(p) {
    const u = (n) => `url(#${p}${n})`;
    const pt = (a, r) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
    const demande = F('M-26-22H26q7 0 7 7v22q0 7-7 7H-6l-15 14V14h-5q-7 0-7-7v-22q0-7 7-7z', u('creme'), K) + L('M-18-11h36M-18 1h24', '#6a4a96', 5);
    const appel = R(-33, -24, 66, 44, u('creme'), `rx="8" ${K}`) + T(0, 8, '{ }', 28, '#1a6a78');
    const engr = fois(9, (i) => R(-6, -29, 12, 13, u('or'), `rx="3" transform="rotate(${i * 40})" ${K}`)) + rond(0, 0, 20, u('or'), K) + rond(0, 0, 8, '#43264a', K);
    const res = R(-22, -27, 44, 52, u('creme'), `rx="6" ${K}`) + L('M-13-15h26M-13-4h17', '#6a4a96', 5) + rond(11, 13, 14, '#2fbf7f', K) + L('M4 13l5 5 9-10', '#fff', 4);
    const nacelle = (a, c, ic, nom) => { const [x, y] = pt(a, 138); return G(x, y, R(-52, -40, 112, 100, '#0b0318', 'rx="22" opacity=".45"') + F('M-56-26Q0-70 56-26z', '#ff9ff0', K) + R(-52, -30, 104, 82, c, `rx="20" ${K}`)
      + G(0, -1, ic, .92) + R(-58, 26, 116, 32, u('nuit'), `rx="9" ${K}`) + T(0, 49, nom, 22, '#fff0cc')); };
    const etoile = 'M' + Array.from({ length: 10 }, (_, i) => pt(-90 + i * 36, i % 2 ? 19 : 42).map((v) => v.toFixed(1))).join('L') + 'Z';
    return rond(0, 0, 190, '#1a0c3a', 'opacity=".55"')
      + fois(8, (i) => L(`M0 0L${pt(i * 45, 188).map((v) => v.toFixed(1))}`, '#9a84e0', 7))
      + rond(0, 0, 190, 'none', `stroke="${ENCRE}" stroke-width="17"`) + rond(0, 0, 190, 'none', 'stroke="#5ff6f4" stroke-width="10"') + rond(0, 0, 190, 'none', 'stroke="#5ff6f4" stroke-width="22" opacity=".18"')
      + rond(0, 0, 82, 'none', `stroke="${ENCRE}" stroke-width="15"`) + rond(0, 0, 82, 'none', 'stroke="#ff9ff0" stroke-width="9"')
      + [45, 135, 225, 315].map((a, i) => G(...pt(a, 136), rond(0, 0, 13, ['#ffb03b', '#ff9ff0', '#ffb03b', '#ff9ff0'][i], K)) + G(...pt(a, 190), F('M-16-19L22 0L-16 19L-7 0z', '#fff45c', K), 1, a + 90)).join('')
      + F(etoile, '#fff45c', K) + R(-42, 44, 84, 30, u('nuit'), `rx="9" ${K}`) + T(0, 66, 'agent', 21, '#fff45c')
      + nacelle(-90, '#6a34a0', demande, 'demande') + nacelle(0, '#1c7f8a', appel, 'appel') + nacelle(90, '#b03a66', engr, 'exécution') + nacelle(180, '#34358a', res, 'résultat');
  }
  /* Les deux pieds de la roue et leur plate-forme ; (0,0) = le moyeu, h = hauteur jusqu'au sol. */
  const pieds = (p, h) => [-1, 1].map((d) => L(`M${d * 9} 10L${d * h * .3} ${h}`, ENCRE, 25) + L(`M${d * 9} 10L${d * h * .3} ${h}`, '#d2b0ff', 17)).join('')
    + R(-h * .3 - 50, h, h * .6 + 100, 22, '#8a4a92', `rx="5" ${K}`) + fois(7, (i) => rond(-h * .3 - 30 + i * (h * .6 + 60) / 6, h + 11, 4.5, '#ffe2a0'));
  const coffre = (p, x, y) => G(x, y, L('M-34-66v-10q0-10 10-10h48q10 0 10 10v10', '#c9c0ea', 9) + R(-70, -68, 140, 68, `url(#${p}rouge)`, `rx="9" ${K}`) + R(-70, -46, 140, 8, '#73122e') + R(-13, -52, 26, 22, `url(#${p}or)`, `rx="4" ${K}`) + L('M-62-60h124', '#fff', 3, 'opacity=".4"'));
  function art() {
    const css = '<style>.d-tool-use .d-art .d-g,.d-tool-use .d-art .d-d{overflow:visible}</style>';
    /* Le mur de briques, qui s'efface vers le bas. */
    const mur = fois(20, (j) => { const y = j * 32; return `<g opacity="${(.3 * (1 - j / 20)).toFixed(3)}">` + L(`M0 ${y}H1600`, '#0c0420', 3) + fois(21, (i) => L(`M${i * 80 + (j % 2) * 40} ${y}v32`, '#0c0420', 3)) + '</g>'; });
    const etab = defs('tu-s') + `<defs>${lg('tu-sol', ['#6c3446', '#200c28'])}</defs>` + R(0, 100, 1600, 160, 'url(#tu-sol)') + R(0, 94, 1600, 8, '#b76a78')
      + fois(6, (i) => L(`M0 ${118 + i * i * 4 + i * 16}H1600`, '#1c0818', 2, 'opacity=".5"')) + fois(23, (i) => L(`M${800 + (i - 11) * 76} 104L${800 + (i - 11) * 130} 260`, '#1c0818', 2, 'opacity=".4"'))
      + lueur('tu-ls', 800, 160, 500, 110, '#ffd28a', .28);
    const g = css + defs('tu-g') + '<g class="tu-g">' + lueur('tu-lg', 110, 260, 200, 200, '#ffcf8a', .22) + G(16, 174, panneau('tu-g'), .41) + '</g>';
    const d = defs('tu-d') + '<g class="tu-b">' + lueur('tu-lb', 200, 130, 300, 300, '#ffb47a', .26) + G(200, 130, pieds('tu-d', 536) + boucle('tu-d')) + coffre('tu-d', 200, 666) + '</g>';
    const tel = defs('tu-t') + lueur('tu-lt', 195, 150, 220, 180, '#ffb47a', .3) + G(195, 136, pieds('tu-t', 232) + boucle('tu-t'), .6)
      + G(30, 130, outils('tu-t').cle, .72) + G(360, 134, outils('tu-t').marteau, .72) + rond(30, 60, 5, 'url(#tu-tor)', K) + rond(360, 64, 5, 'url(#tu-tor)', K);
    return ciel(css + '<style>@media(max-width:700px){.tu-mur{display:none}}</style>' + defs('tu-c') + '<g class="tu-mur">' + mur + '</g>') + sol(etab) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['tool-use'] = { ...DECORS['tool-use'], art, fond: 'linear-gradient(#221044,#44205e 40%,#703060 68%,#924a5c 84%,#3a1430)' };
})();
