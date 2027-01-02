/* Les outils et la boucle d'agent : une grande roue de fête foraine la nuit, dont quatre nacelles sont les temps de la boucle (demande, appel d'outil, exécution, résultat) ; les outils sur leur râtelier. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const K = `stroke="${ENCRE}" stroke-width="3.5" stroke-linejoin="round"`;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'or', ['#ffefb4', '#e5a73e', '#8c5716'], 1)}${lg(p + 'acier', ['#f6f3ff', '#a89fd0', '#5d548c'], 1)}${lg(p + 'bois', ['#d29258', '#90512c', '#582c1c'])}${lg(p + 'panneau', ['#a8714c', '#6c3e34'])}${lg(p + 'rouge', ['#ff6a7a', '#bd2446', '#73122e'])}${lg(p + 'nuit', ['#372368', '#140a2e'])}${lg(p + 'creme', ['#fffaee', '#ecd8c4'])}</defs>`;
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
  /* La grande roue de la fête, la nuit : moyeu en (200, 232), jante de rayon 150, huit nacelles suspendues dont quatre portent les temps de la boucle. */
  const CX = 200, CY = 232, RJ = 150;
  const pt = (a, r, cx = CX, cy = CY) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)].map((v) => +v.toFixed(1));
  const ell = (cx, cy, rx, ry, f, plus = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${plus}/>`;
  const ampoule = (x, y, c, r = 3.6) => rond(x, y, r * 2.4, c, 'opacity=".22"') + rond(x, y, r, c) + rond(x - r * .3, y - r * .3, r * .38, '#fff');
  /* Un pied en treillis, du moyeu au sol. */
  function jambe(p, d) {
    const x0 = (t) => CX + d * (6 + t * 116), x1 = (t) => CX + d * (16 + t * 150), y = (t) => CY + t * (648 - CY);
    const treillis = fois(9, (i) => { const a = i / 9, b = (i + 1) / 9; return L(`M${x0(a)} ${y(a)}L${x1(b)} ${y(b)}M${x1(a)} ${y(a)}L${x0(b)} ${y(b)}M${x0(b)} ${y(b)}L${x1(b)} ${y(b)}`, '#9c86d4', 3); });
    const montant = (f) => L(`M${f(0)} ${y(0)}L${f(1)} ${y(1)}`, ENCRE, 11) + L(`M${f(0)} ${y(0)}L${f(1)} ${y(1)}`, '#bda8ee', 6);
    return treillis + montant(x0) + montant(x1) + R(Math.min(x0(1), x1(1)) - 8, 644, 60, 20, `url(#${p}or)`, `rx="4" ${K}`);
  }
  function jante() {
    const cercle = (r, e, c = '#cdbcf6') => rond(CX, CY, r, 'none', `stroke="${ENCRE}" stroke-width="${e + 4}"`) + rond(CX, CY, r, 'none', `stroke="${c}" stroke-width="${e}"`);
    const rayons = fois(24, (i) => L(`M${pt(i * 15, 24)}L${pt(i * 15, RJ - 22)}`, '#a793dc', 2.2));
    const treillis = fois(32, (i) => L(`M${pt(i * 11.25, RJ - 22)}L${pt(i * 11.25 + 5.625, RJ)}L${pt(i * 11.25 + 11.25, RJ - 22)}`, '#9c86d4', 2.5));
    return rond(CX, CY, RJ, '#1c0d40', 'opacity=".38"') + rayons + cercle(82, 3, '#8a76c4') + treillis + cercle(RJ - 22, 4, '#a994e2') + cercle(RJ, 7)
      + L(`M${pt(190, RJ + 1)}A${RJ + 1} ${RJ + 1} 0 0 1 ${pt(280, RJ + 1)}`, '#fff', 2.5, 'opacity=".8"')
      + fois(40, (i) => ampoule(...pt(i * 9 + 4.5, RJ), i % 2 ? '#ffd96b' : '#fff1cf'))
      /* le sens de la boucle, en néon discret */
      + [-45, 45, 135, 225].map((a) => L(`M${pt(a - 16, 59)}A59 59 0 0 1 ${pt(a + 12, 59)}`, '#5ff6f4', 3.5, 'opacity=".85"') + G(...pt(a + 16, 59), F('M-7-7L6 0L-7 7z', '#5ff6f4'), 1, a + 106)).join('');
  }
  function moyeu(p) {
    const etoile = 'M' + Array.from({ length: 10 }, (_, i) => pt(-90 + i * 36, i % 2 ? 8 : 19, CX, CY - 5)).join('L') + 'Z';
    return lueur(p + 'moyeu', CX, CY, 70, 70, '#ffd98a', .55) + rond(CX, CY, 36, `url(#${p}or)`, K) + fois(12, (i) => ampoule(...pt(i * 30, 30), '#fff1cf', 2.4)) + rond(CX, CY, 24, `url(#${p}nuit)`, K)
      + F(etoile, '#fff0a0', `stroke="#e5a73e" stroke-width="1.5"`) + T(CX, CY + 20, 'agent', 12, '#fff0cc');
  }
  /* Une nacelle ouvragée suspendue à la jante en (x, y) : toit en dôme festonné, colonnettes, intérieur éclairé, cuve galbée. */
  function nacelle(p, x, y, c, ic, nom) {
    const u = (n) => `url(#${p}${n})`, K1 = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
    const corps = L('M0 0V10', ENCRE, 6) + R(-21, 22, 42, 26, '#ffd98a', K1) + R(-21, 22, 42, 8, '#c4701c', 'opacity=".35"')
      + (ic ? G(0, 37, ic, .42) : R(-1.5, 22, 3, 26, '#a2551c') + L('M-18 27q6 3 14 0M4 27q6 3 14 0', '#fff6d0', 2.5))
      + [-22, 19].map((a) => R(a, 20, 3.5, 30, u('or'), K1)).join('')
      + F('M-29 23Q-27 6 0 5Q27 6 29 23Q22 29 14.500 23Q7 29 0 23Q-7 29-14.500 23Q-22 29-29 23z', c, K1) + L('M-20 16Q-13 9-2 9', '#fff', 2.5, 'opacity=".6"') + rond(0, 5, 4, u('or'), K1)
      + F('M-28 46H28Q27 68 14 70H-14Q-27 68-28 46z', c, K1) + F('M-28 46H28L27 53H-27z', u('or'), K1) + L('M-19 59Q-16 65-8 66', '#fff', 2.5, 'opacity=".45"') + [-9, 0, 9].map((a) => rond(a, 61, 2, '#ffe9a8')).join('')
      + rond(0, 0, 5.5, u('or'), K1);
    const plaque = nom ? R(-39, 72, 78, 21, u('nuit'), `rx="7" stroke="#e5a73e" stroke-width="2"`) + T(0, 87, nom, 15, '#fff0cc') : '';
    return G(x, y, corps + plaque);
  }
  function roue(p) {
    const demande = F('M-26-22H26q7 0 7 7v22q0 7-7 7H-6l-15 14V14h-5q-7 0-7-7v-22q0-7 7-7z', `url(#${p}creme)`, K) + L('M-18-11h36M-18 1h24', '#6a4a96', 5);
    const appel = R(-33, -24, 66, 44, `url(#${p}creme)`, `rx="8" ${K}`) + T(0, 8, '{ }', 30, '#1a6a78');
    const engr = fois(9, (i) => R(-6, -29, 12, 13, `url(#${p}or)`, `rx="3" transform="rotate(${i * 40})" ${K}`)) + rond(0, 0, 20, `url(#${p}or)`, K) + rond(0, 0, 8, '#43264a', K);
    const res = R(-22, -27, 44, 52, `url(#${p}creme)`, `rx="6" ${K}`) + L('M-13-15h26M-13-4h17', '#6a4a96', 5) + rond(11, 13, 14, '#2fbf7f', K) + L('M4 13l5 5 9-10', '#fff', 4);
    const N = [[-90, '#8a4fc4', demande, 'demande'], [-45, '#e5973e'], [0, '#23939f', appel, 'appel'], [45, '#d0449a'], [90, '#c8405f', engr, 'exécution'], [135, '#e5973e'], [180, '#4a55b8', res, 'résultat'], [225, '#d0449a']];
    return jambe(p, -1) + jambe(p, 1) + jante() + moyeu(p) + N.map(([a, c, ic, nom]) => nacelle(p, ...pt(a, RJ), c, ic, nom)).join('');
  }
  /* La billetterie au pied de la roue : dais rayé à festons, guichet éclairé, comptoir. */
  function billetterie(p) {
    const u = (n) => `url(#${p}${n})`;
    const toit = F('M200 506Q186 540 130 558H270Q214 540 200 506z', u('creme'), K) + [-1, 0, 1].map((i) => F(`M200 506L${200 + i * 46 - 12} 558h24z`, u('rouge'))).join('') + F('M200 506Q186 540 130 558H270Q214 540 200 506z', 'none', K)
      + L('M200 506v-16', '#e5a73e', 3) + F('M200 490l24 7-24 7z', '#ffd96b', K)
      + fois(7, (i) => F(`M${130 + i * 20} 558q10 20 20 0z`, i % 2 ? u('creme') : u('rouge'), K));
    return R(140, 558, 120, 106, u('rouge'), K) + R(154, 568, 92, 54, '#ffd98a', K) + lueur(p + 'gu', 200, 596, 44, 30, '#fffbe6', .9) + L('M154 578q18 2 18 22v22M246 578q-18 2-18 22v22', '#c8405f', 7)
      + R(166, 582, 68, 20, u('nuit'), `rx="4" stroke="#e5a73e" stroke-width="2"`) + T(200, 597, 'BILLETS', 14, '#fff0cc') + R(146, 622, 108, 11, u('bois'), `rx="3" ${K}`)
      + [170, 230].map((x) => R(x - 20, 640, 40, 18, 'none', 'rx="3" stroke="#e5a73e" stroke-width="2.5"')).join('') + toit + fois(9, (i) => ampoule(134 + i * 16.5, 559, '#ffd96b', 2.6));
  }
  /* La plate-forme et sa barrière. */
  const quai = (p) => ell(200, 690, 192, 8, '#0b0318', 'opacity=".5"') + R(10, 664, 380, 24, `url(#${p}bois)`, `rx="5" ${K}`) + L('M18 668H382', '#f0b878', 2.5)
    + [22, 58, 94, 306, 342, 378].map((x) => R(x - 3, 630, 6, 34, `url(#${p}or)`, `stroke="${ENCRE}" stroke-width="2"`) + rond(x, 628, 5.5, `url(#${p}or)`, `stroke="${ENCRE}" stroke-width="2"`)).join('')
    + L('M22 640q18 16 36 0t36 0M306 640q18 16 36 0t36 0', '#c8405f', 5) + fois(12, (i) => ampoule(26 + i * 31.6, 677, '#ffe2a0', 2.8));
  const fete = (p) => quai(p) + roue(p) + billetterie(p);
  function art() {
    const css = '<style>.d-tool-use .d-art .d-g,.d-tool-use .d-art .d-d{overflow:visible}</style>';
    /* La nuit de fête : étoiles, chapiteaux au loin, guirlandes. */
    const h = des(23);
    const tente = (x, l, ht) => { const y = 640 - ht, e = y + ht * .55; return F(`M${x + 8} 640V${e}H${x + l - 8}V640z`, '#2e1650') + F(`M${x + l / 2} ${y}Q${x + l * .35} ${e - 16} ${x - 6} ${e}H${x + l + 6}Q${x + l * .65} ${e - 16} ${x + l / 2} ${y}z`, '#3d1d60') + [-.3, 0, .3].map((d) => F(`M${x + l / 2} ${y}L${x + l / 2 + (d - .07) * l} ${e}h${l * .14}z`, '#4e2670')).join('') + fois(6, (i) => F(`M${x - 6 + i * (l + 12) / 6} ${e}q${(l + 12) / 12} 16 ${(l + 12) / 6} 0z`, '#3d1d60')) + L(`M${x + l / 2} ${y}v-18`, '#4e2670', 2.5) + F(`M${x + l / 2} ${y - 18}l16 5-16 5z`, '#6a3a8a'); };
    const guirlande = (x0, x1, y, creux) => L(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + creux * 2} ${x1} ${y}`, '#150a2e', 2.5) + fois(11, (i) => { const t = (i + .5) / 11, x = x0 + t * (x1 - x0), yy = y + 4 * creux * t * (1 - t) + 6; return rond(x, yy, 11, '#ffd98a', 'opacity=".14"') + rond(x, yy, 3.6, ['#ffd96b', '#ff9fc8', '#8ff3ec'][i % 3], 'opacity=".85"'); });
    const nuit = etoiles(h, 130, 430) + '<g class="tu-mur">' + tente(-20, 180, 150) + tente(140, 120, 100) + tente(1300, 130, 110) + tente(1420, 190, 170) + guirlande(1180, 1600, 40, 44) + '</g>';
    const etab = defs('tu-s') + `<defs>${lg('tu-sol', ['#6c3446', '#200c28'])}</defs>` + R(0, 100, 1600, 160, 'url(#tu-sol)') + R(0, 94, 1600, 8, '#b76a78')
      + fois(6, (i) => L(`M0 ${118 + i * i * 4 + i * 16}H1600`, '#1c0818', 2, 'opacity=".5"')) + fois(23, (i) => L(`M${800 + (i - 11) * 76} 104L${800 + (i - 11) * 130} 260`, '#1c0818', 2, 'opacity=".4"'))
      + lueur('tu-ls', 800, 160, 500, 110, '#ffd28a', .28);
    /* Le râtelier d'outils du stand : suspendu sous sa traverse à ampoules, près de la vidéo. */
    const g = css + defs('tu-g') + '<style>@media(min-width:701px) and (max-width:1500px){.tu-g{transform:translate(118px,65px) scale(.7)}}</style><g class="tu-g">' + lueur('tu-lg', 288, 290, 90, 120, '#ffcf8a', .22) + L('M230 160L222 192M346 160L354 192', '#c9a86a', 3.5) + R(202, 150, 172, 13, 'url(#tu-gbois)', `rx="5" ${K}`)
      + fois(6, (i) => rond(216 + i * 28.8, 168, 9, '#ffd96b', 'opacity=".25"') + rond(216 + i * 28.8, 168, 3.6, '#ffe9a8')) + G(205, 180, panneau('tu-g'), .46) + '</g>';
    const d = defs('tu-d') + '<g class="tu-b">' + lueur('tu-lb', 200, 240, 192, 230, '#ff9fc8', .2) + fete('tu-d') + '</g>';
    const tel = defs('tu-t') + lueur('tu-lt', 195, 150, 190, 170, '#ff9fc8', .25) + G(195 - 200 * .42, 8, fete('tu-t'), .42)
      + G(52, 130, outils('tu-t').cle, .72) + G(338, 134, outils('tu-t').marteau, .72) + rond(52, 60, 5, 'url(#tu-tor)', K) + rond(342, 64, 5, 'url(#tu-tor)', K);
    return ciel(css + '<style>@media(max-width:700px){.tu-mur{display:none}}</style>' + defs('tu-c') + nuit) + sol(etab) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['tool-use'] = { art, gens: [['chef', 'Le chef']], fond: 'linear-gradient(#150c38,#33185a 40%,#63286a 68%,#924a5c 84%,#3a1430)' };
})();
