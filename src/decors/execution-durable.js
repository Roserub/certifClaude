/* Exécution durable : la nuit de tempête, le phare. Les étapes faites sont des balises allumées sur une même chaîne ; la foudre l'a rompue ; on reprend à la dernière balise enregistrée, marquée « reprise ici ». */
(() => {
  const { ciel, sol, gauche, droite, haut, des, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bl', ['#7c93a6', '#f4f8fa', '#d3e0e8', '#6d8599', '#34495e'], 1, 0)}${lg(p + 'rg', ['#7c1f2c', '#ee5a55', '#c93a40', '#7d1f30', '#43101f'], 1, 0)}${lg(p + 'me', ['#1d2c3c', '#6f879b', '#26384a'], 1, 0)}${lg(p + 'la', ['#fffbe0', '#ffd45e', '#ff9f2e'])}${lg(p + 'ro', ['#55707c', '#263d4c', '#101f2c'])}${lg(p + 'or', ['#ffe6a6', '#d89b34', '#7a4e12'], 1, 1)}${lg(p + 'bo', ['#ffcf72', '#e87a2a', '#8a3614'], 1, 0)}${lg(p + 'fx', ['#fff1b8', '#fff1b8'], 1, 0).replace('stop-color="#fff1b8"/><stop offset="1"', 'stop-color="#fff1b8" stop-opacity="0"/><stop offset="1"')}</defs>`;
  const roche = (p, x, y, s = 1) => G(x, y, F('M-170 30L-148-26-104-44-78-78-18-70 22-92 84-66 106-36 152-22 178 30Z', `url(#${p}ro)`) + F('M-78-78L-18-70 22-92 10-58-40-46-100-40ZM84-66L106-36 152-22 96-28 62-52Z', '#7d98a4', 'opacity=".55"') + F('M-40-46L-56 30H-8ZM62-52L54 30H112Z', '#0b1824', 'opacity=".35"'), s);
  const ecume = (x, y, s) => G(x, y, F('M-80 14Q-60-8-40 4Q-30-24-4-6Q14-34 30-4Q52-18 58 2Q76-4 86 14Z', '#dff2f6', 'opacity=".85"') + fois(6, (i) => rond(-52 + i * 22, -16 - ((i * 7) % 19), 2.4, '#eaf8fb')), s);
  /* Le phare : tour tronconique rayée, galerie, lanterne. Origine : pied, milieu. Hauteur 470. */
  const phare = (p) => {
    const l = (y) => 78 - 32 * (-y / 350); /* demi-largeur à la hauteur y */
    const tr = (a, b, f) => F(`M${-l(a)} ${a}Q0 ${a + 14} ${l(a)} ${a}L${l(b)} ${b}Q0 ${b + 14} ${-l(b)} ${b}Z`, f);
    let s = fois(5, (i) => tr(-i * 70, -(i + 1) * 70, `url(#${p}${i % 2 ? 'rg' : 'bl'})`));
    for (const y of [-108, -250]) s += F(`M-31 ${y + 26}V${y}a13 13 0 0 1 26 0v26Z`, '#16283a') + F(`M-27 ${y + 22}V${y}a9 9 0 0 1 18 0v22Z`, '#ffd86a') + L(`M-18 ${y - 9}v31`, '#16283a', 2);
    s += F('M-20 2v-40a20 20 0 0 1 40 0v40q-20 5-40 0Z', '#16283a') + F('M-14 1v-38a14 14 0 0 1 28 0v38Z', `url(#${p}me)`);
    s += F('M-62-350H62L50-334H-50Z', `url(#${p}me)`) + R(-66, -362, 132, 13, `url(#${p}me)`, 'rx="4"') + fois(9, (i) => R(-60 + i * 14.6, -386, 3.5, 24, '#9db4c4')) + R(-64, -390, 128, 6, '#c9dbe6', 'rx="3"');
    s += lueur(p + 'g', 0, -420, 150, 110, '#ffd75e', 0.75) + R(-34, -446, 68, 60, `url(#${p}la)`) + fois(4, (i) => R(-36 + i * 22.6, -446, 4.5, 60, '#1d2c3c')) + rond(0, -416, 13, '#fffef2');
    return s + F('M-48-446Q-44-486 0-492Q44-486 48-446Z', `url(#${p}rg)`) + R(-52, -450, 104, 8, `url(#${p}me)`, 'rx="3"') + R(-2.5, -512, 5, 24, '#9db4c4') + rond(0, -514, 6, `url(#${p}or)`);
  };
  /* Une balise d'étape : flotteur, mât, feu. Allumée = enregistrée. */
  const balise = (p, x, y, s, n, fait) => G(x, y, (fait ? lueur(p + 'b' + n, 0, -150, 72, 60, '#5dffb0', 0.6) : '')
    + L('M-26-46L-10-130M26-46L10-130M-19-82H19M-19-82L13-110', '#b9cedb', 6)
    + R(-19, -136, 38, 8, `url(#${p}me)`, 'rx="3"') + R(-15, -166, 30, 30, fait ? '#8dffc6' : '#3a5061', 'rx="5"') + R(-2, -166, 4, 30, '#1d2c3c') + F('M-21-166L0-186 21-166Z', `url(#${p}me)`)
    + F('M-52-36Q-50-64 0-64Q50-64 52-36L38 4Q0 16-38 4Z', fait ? `url(#${p}bo)` : `url(#${p}me)`) + R(-53, -42, 106, 9, '#1d2c3c', 'rx="4"') + rond(0, -14, 17, fait ? '#f4fbff' : '#6a8296') + T(0, -6, n, 24, '#14283a') + ecume(0, 2, 0.75), s);
  const chaine = (d) => L(d, '#0a1622', 13) + L(d, '#9db6c6', 8, 'stroke-dasharray="17 9"') + L(d, '#eef8ff', 2.5, 'stroke-dasharray="9 17"');
  /* Le marqueur : écriteau de laiton et flèche, planté sur la balise où l'on reprend. */
  const marque = (p, x, y, s = 1) => G(x, y, R(-4, 0, 8, 46, `url(#${p}me)`) + F('M-17 44H17L0 70Z', '#ffd45e') + lueur(p + 'm', 0, -30, 150, 70, '#ffd45e', 0.5) + R(-112, -62, 224, 66, `url(#${p}or)`, 'rx="12"') + R(-103, -53, 206, 48, '#fff6dd', 'rx="7"') + T(0, -20, 'REPRISE ICI', 29, '#5a3208') + rond(-96, -55, 3, '#7a4e12') + rond(96, -55, 3, '#7a4e12'), s);
  const eclair = (d) => L(d, '#bfe4ff', 14, 'opacity=".18"') + L(d, '#eaf6ff', 4.5);
  function art() {
    const h = des(17);
    const nuee = (x, y, s, c) => G(x, y, [[-150, 4, 74, 32], [-80, -16, 82, 48], [10, -30, 96, 62], [100, -10, 88, 46], [170, 10, 70, 32], [-30, 14, 110, 40], [80, 20, 100, 34]].map(([a, b, rx, ry]) => `<ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}" fill="${c}"/>`).join(''), s);
    let pluie = '';
    for (let i = 0; i < 90; i++) { const x = h() * 1600, y = 60 + h() * 520; pluie += `M${x.toFixed(0)} ${y.toFixed(0)}l-9 28`; }
    const c = ciel(lueur('ex-l', 1180, 330, 520, 250, '#3f8fa0', 0.45) + nuee(120, 40, 1.4, '#17313f') + nuee(620, 10, 1.6, '#132a38') + nuee(1060, 60, 1.2, '#1b3745') + nuee(1500, 30, 1.5, '#17313f') + L(pluie, '#a9d4de', 1.6, 'opacity=".28"')
      + eclair('M1262 62L1226 150 1256 156 1212 262 1236 266 1196 348M1226 150L1184 176 1176 220M1212 250L1240 270 1238 286'));
    const vague = (y, a, f, dec) => F(`M${-40 + dec} ${y}` + 'q45-' + a + ' 90 0t90 0'.repeat(1) + ' t90 0'.repeat(20) + `V262H-60V${y}Z`, f);
    const s = sol(defs('ex-s') + `<defs>${lg('ex-m1', ['#2a6473', '#123241'])}${lg('ex-m2', ['#174658', '#0a1c2a'])}</defs>` + vague(100, 26, 'url(#ex-m1)', 0) + chaine('M318 200Q440 238 590 182M668 188Q740 214 790 190M880 154Q900 204 948 194M1022 190Q1180 238 1320 150')
      + '<g>' + eclair('M826 88L806 124 826 128 802 166') + rond(800, 192, 4, '#eaf6ff') + rond(866, 156, 4, '#eaf6ff') + '</g>'
      + balise('ex-s', 628, 200, 0.64, '4', false) + balise('ex-s', 985, 202, 0.64, '5', false) + vague(228, 18, 'url(#ex-m2)', -30) + ecume(840, 206, 0.8));
    const style = '<style>.d-execution-durable .d-art .d-d{overflow:visible}@media(min-width:701px) and (max-width:1499px){.ex-mg{transform:translate(0px,265px) scale(.58)}.ex-md{transform:translate(170px,262px) scale(.58)}}</style>';
    const g = gauche(style + defs('ex-g') + `<g class="ex-mg">${chaine('M-10 500Q40 560 74 556Q130 590 235 576Q330 640 410 628')}${balise('ex-g', 66, 562, 0.68, '1', true)}${balise('ex-g', 160, 580, 0.86, '2', true)}${balise('ex-g', 292, 610, 1.25, '3', true)}${marque('ex-g', 250, 292, 1.18)}${ecume(60, 648, 1.2)}${ecume(230, 662, 1)}</g>`);
    const d = droite(defs('ex-d') + `<g class="ex-md">${F('M196 168L-640-190V60Z', 'url(#ex-dfx)', 'opacity=".5"')}${G(218, 590, phare('ex-d'), 1)}${roche('ex-d', 220, 616, 1.15)}${ecume(70, 650, 1.1)}${ecume(330, 652, 1.3)}</g>`);
    const t = haut(defs('ex-t') + F('M293 55L-20 8V120Z', 'url(#ex-tfx)', 'opacity=".55"') + G(300, 252, phare('ex-t'), 0.47) + roche('ex-t', 300, 262, 0.55) + chaine('M-6 226Q30 262 62 248Q100 266 160 244Q220 268 264 252')
      + balise('ex-t', 56, 252, 0.54, '2', true) + balise('ex-t', 160, 256, 0.76, '3', true) + marque('ex-t', 132, 72, 0.74) + ecume(240, 272, 0.6) + ecume(345, 276, 0.6));
    return c + s + g + d + t;
  }
  DECORS['execution-durable'] = { ...DECORS['execution-durable'], art, fond: 'linear-gradient(#08131f,#12303f 40%,#235468 66%,#1a4354 80%,#0a1c2a)' };
})();
