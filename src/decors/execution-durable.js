/* Exécution durable : la nuit de tempête, le phare. Les étapes faites sont des balises allumées sur une même chaîne ; la foudre l'a rompue ; on reprend à la dernière balise enregistrée, marquée « reprise ici ». */
(() => {
  const { ciel, sol, gauche, droite, haut, des, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bl', ['#a8bccb', '#f6f8f6', '#cfdbe2', '#7890a4', '#42586e'], 1, 0)}${lg(p + 'rg', ['#7c1f2c', '#ee5a55', '#c93a40', '#7d1f30', '#43101f'], 1, 0)}${lg(p + 'me', ['#1d2c3c', '#6f879b', '#26384a'], 1, 0)}${lg(p + 'la', ['#fffbe0', '#ffd45e', '#ff9f2e'])}${lg(p + 'ro', ['#55707c', '#263d4c', '#101f2c'])}${lg(p + 'or', ['#ffe6a6', '#d89b34', '#7a4e12'], 1, 1)}${lg(p + 'bo', ['#ffcf72', '#e87a2a', '#8a3614'], 1, 0)}${lg(p + 'cu', ['#1f4a48', '#6fb8a4', '#2c6a60', '#123432'], 1, 0)}<linearGradient id="${p}fg" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffeaa8" stop-opacity=".6"/><stop offset="1" stop-color="#ffeaa8" stop-opacity="0"/></linearGradient><linearGradient id="${p}fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffeaa8" stop-opacity=".6"/><stop offset="1" stop-color="#ffeaa8" stop-opacity="0"/></linearGradient>${lg(p + 'fx', ['#fff1b8', '#fff1b8'], 1, 0).replace('stop-color="#fff1b8"/><stop offset="1"', 'stop-color="#fff1b8" stop-opacity="0"/><stop offset="1"')}</defs>`;
  const roche = (p, x, y, s = 1) => G(x, y, F('M-170 30L-148-26-104-44-78-78-18-70 22-92 84-66 106-36 152-22 178 30Z', `url(#${p}ro)`) + F('M-78-78L-18-70 22-92 10-58-40-46-100-40ZM84-66L106-36 152-22 96-28 62-52Z', '#7d98a4', 'opacity=".55"') + F('M-40-46L-56 30H-8ZM62-52L54 30H112Z', '#0b1824', 'opacity=".35"'), s);
  const ecume = (x, y, s) => `<g transform="translate(${x} ${y + 4}) scale(1 .5)">${brisant(0, 0, s * 0.82, 0.92)}</g>`;
  /* Les rochers : blocs taillés à facettes, mouillés, arête éclairée. */
  const bloc = (p, d, clair, ombre) => F(d, `url(#${p}ro)`, 'stroke="#07131d" stroke-width="3" stroke-linejoin="round"') + F(clair, '#93b2be', 'opacity=".4"') + F(ombre, '#050f18', 'opacity=".4"');
  const rochers = (p) => bloc(p, 'M-176 74L-166 20-128-8-92-16-66-38-20-44 24-34 70-42 104-14 150-4 176 30 182 74Z', 'M-166 20L-128-8-92-16-108 4-142 16ZM-66-38L-20-44 24-34-2-22-48-24ZM70-42L104-14 150-4 112-2 84-16Z', 'M-92-16L-70 30-96 74H-40L-52 12ZM84-16L96 38 70 74H150L128 20Z')
    + bloc(p, 'M-184 82L-168 44-132 30-100 48-84 82Z', 'M-168 44L-132 30-100 48-130 42Z', 'M-130 42L-116 82H-84L-100 48Z') + bloc(p, 'M62 82L80 40 120 24 156 42 178 82Z', 'M80 40L120 24 156 42 118 36Z', 'M118 36L128 82H178L156 42Z') + bloc(p, 'M-48 82L-26 52 18 44 50 60 62 82Z', 'M-26 52L18 44 50 60 14 56Z', 'M14 56L24 82H62L50 60Z');
  /* L'écume qui se brise : une nappe ourlée, des filets, des embruns fins. */
  const brisant = (x, y, s, k = 1) => G(x, y, `<g transform="scale(${k} 1)">${F('M-82 20C-66 2-52 6-44-4C-38-26-22-30-18-14C-12-34 2-46 6-26C14-40 30-34 26-14C38-20 48-10 46 0C60-6 72 6 84 20Q40 30 0 24T-82 20Z', '#cfe6ee', 'opacity=".88"')}${L('M-66 16Q-40 2-22 10T20 8T66 16M-40 0Q-26-8-16 2M4-8Q16-16 28-2', '#fff', 3, 'opacity=".85"')}${L('M-50 24Q-24 14 0 20T52 20', '#5d8c9e', 2.5)}</g>` + [[-34, -34, 3], [-22, -46, 2], [-6, -54, 2.6], [14, -50, 1.8], [34, -34, 2.8], [46, -22, 1.8], [-52, -18, 2], [0, -40, 1.5]].map(([a, b, r]) => rond(a, b, r, '#eaf8fb', 'opacity=".85"')).join(''), s);
  /* La tour de pierre blanchie, la galerie de fer, la lanterne vitrée. Origine : pied, milieu. */
  const phare = (p) => {
    const K = 'stroke="#101a2a" stroke-width="3.5" stroke-linejoin="round"';
    const l = (y) => 58 + ((y + 390) / 390) * 30;
    const h = des(31);
    const tour = `M-${l(-390)} -390H${l(-390)}L${l(0)} 0Q0 12 -${l(0)} 0Z`;
    let s = lueur(p + 'g', 0, -461, 150, 110, '#ffd98a', 0.55);
    /* les deux faisceaux, fondus dans la pluie */
    s += F('M-30-474L-192-556V-372L-30-450Z', `url(#${p}fg)`) + F('M30-474L192-556V-372L30-450Z', `url(#${p}fd)`) + L('M-66-478l-8 24M-104-476l-9 27M-140-505l-8 24M-160-440l-8 24M76-490l-8 24M122-456l-9 27M156-508l-8 24', '#fff6d0', 1.8, 'opacity=".5"');
    s += F(tour, `url(#${p}bl)`, K);
    /* les assises : joints, quelques pierres plus sombres ou plus claires */
    for (let y = -24, r = 0; y > -390; y -= 26, r++) {
      const w = l(y);
      s += L(`M${-w + 2} ${y}Q0 ${y + 7} ${w - 2} ${y}`, '#4a6072', 1.6, 'opacity=".5"');
      for (let i = 0; i < 4; i++) {
        const x = -w + ((i + (r % 2) * 0.5 + 0.25) / 4) * 2 * w, d = 7 * (1 - (x / w) ** 2) / 2;
        s += L(`M${x.toFixed(1)} ${(y + d).toFixed(1)}v24`, '#4a6072', 1.6, 'opacity=".4"');
        if (h() > 0.7 && x + 26 < w) s += R((x + 3).toFixed(1), (y + d + 4).toFixed(1), 22, 18, h() > 0.5 ? '#3f5a70' : '#fff', 'rx="4" opacity=".16"');
      }
    }
    s += F(`M${l(-390) * 0.45} -390H${l(-390)}L${l(0)} 0Q${l(0) * 0.75} 6 ${l(0) * 0.45} 8Z`, '#122438', 'opacity=".28"') + L(`M${-l(-390) + 9} -382L${-l(0) + 11} -8`, '#fff', 5, 'opacity=".55"') + F(`M-${l(-390)} -390H${l(-390)}L${l(-356)} -356H-${l(-356)}Z`, '#0c1a2a', 'opacity=".35"');
    /* deux meurtrières et la porte de chêne */
    for (const y of [-268, -150]) s += F(`M-11 ${y + 40}V${y + 8}Q-11 ${y - 6} 0 ${y - 6}T11 ${y + 8}V${y + 40}Z`, '#8fa6b8', K) + R(-4, y + 3, 8, 32, '#ffcf6a', 'rx="4" stroke="#101a2a" stroke-width="2"') + R(-15, y + 40, 30, 7, '#dfe9ee', `rx="2" ${K}`);
    s += F('M-31 6V-48Q-31-78 0-78T31-48V6Z', '#9db2c2', K) + F('M-22 7V-46Q-22-68 0-68T22-46V7Z', `url(#${p}bo)`, K) + L('M-8-66V6M8-66V6', '#4a2210', 2) + L('M-22-38H6M-22-14H6', '#1d2430', 4) + rond(13, -28, 3.5, '#ffe6a6') + R(-38, 4, 76, 10, '#6d8599', `rx="3" ${K}`);
    /* la corniche sur ses consoles, la galerie de fer */
    s += fois(5, (i) => F(`M${-56 + i * 28 - 7} -390h14l-2 16h-10Z`, '#7c93a6', K)) + R(-82, -408, 164, 20, `url(#${p}bl)`, `rx="4" ${K}`);
    /* la lanterne */
    s += R(-46, -420, 92, 14, `url(#${p}me)`, `rx="3" ${K}`) + R(-42, -506, 84, 88, `url(#${p}la)`, K) + lueur(p + 'le', 0, -462, 44, 42, '#fff', 0.9) + [0, 1, 2, 3, 4].map((i) => E2(0, -484 + i * 11, 13 + [0, 5, 7, 5, 0][i], '#fff6cc')).join('')
      + L('M-42-506V-418M-14-506V-418M14-506V-418M42-506V-418M-42-462H42', '#14283a', 4.5) + L('M-34-498L-22-470M20-452L34-424', '#fff', 3, 'opacity=".7"');
    s += L('M-80-440H80M-80-424H80', '#101a2a', 5) + fois(11, (i) => L(`M${-78 + i * 15.6} -442V-408`, '#101a2a', 3.5)) + L('M-80-442H80', '#9db6c6', 2) + rond(-80, -444, 4.5, '#9db6c6', K) + rond(80, -444, 4.5, '#9db6c6', K);
    /* le dôme de cuivre, sa boule, le paratonnerre */
    s += R(-54, -519, 108, 15, `url(#${p}me)`, `rx="5" ${K}`) + F('M-48-519C-46-556-22-570 0-572C22-570 46-556 48-519Z', `url(#${p}cu)`, K) + L('M-20-521Q-16-556 0-570M20-521Q16-556 0-570', '#0c2a28', 2.5, 'opacity=".6"') + L('M-36-530Q-30-552-12-562', '#c8fff0', 4, 'opacity=".55"') + R(-9, -584, 18, 14, `url(#${p}me)`, `rx="3" ${K}`) + rond(0, -592, 10, `url(#${p}or)`, K) + L('M0-601V-622', '#9db6c6', 3.5);
    return s;
  };
  const E2 = (x, y, r, f) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="4" fill="${f}" stroke="#e09a30" stroke-width="1.5"/>`;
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
      + `<g transform="translate(442 38) scale(.62)">${eclair('M1262 62L1226 150 1256 156 1212 262 1236 266 1196 348M1226 150L1184 176 1176 220M1212 250L1240 270 1238 286')}</g>`);
    const vague = (y, a, f, dec) => F(`M${-40 + dec} ${y}` + 'q45-' + a + ' 90 0t90 0'.repeat(1) + ' t90 0'.repeat(20) + `V262H-60V${y}Z`, f);
    const s = sol(defs('ex-s') + `<defs>${lg('ex-m1', ['#2a6473', '#123241'])}${lg('ex-m2', ['#174658', '#0a1c2a'])}</defs>` + vague(100, 26, 'url(#ex-m1)', 0) + vague(228, 18, 'url(#ex-m2)', -30));
    const style = '<style>.d-execution-durable .d-art .d-d{overflow:visible}</style>';
    const g = gauche(style + defs('ex-g') + `<g class="ex-mg">${chaine('M14 500Q40 560 74 556Q130 590 235 576Q300 620 346 622')}${chaine('M374 646Q392 656 402 682')}${eclair('M372 560L352 604 372 608 350 652')}${rond(348, 622, 5, '#eaf6ff')}${rond(373, 645, 5, '#eaf6ff')}${balise('ex-g', 66, 562, 0.68, '1', true)}${balise('ex-g', 160, 580, 0.86, '2', true)}${balise('ex-g', 292, 610, 1.25, '3', true)}${marque('ex-g', 250, 292, 1.18)}${ecume(108, 648, 1.2)}${ecume(230, 662, 1)}</g>`);
    const d = droite(defs('ex-d') + `<g class="ex-md">${G(200, 604, rochers('ex-d'))}${G(200, 628, phare('ex-d'))}${bloc('ex-d', 'M96 682L108 634 150 616 188 630 200 682Z', 'M108 634L150 616 188 630 146 628Z', 'M146 628L156 682H200L188 630Z')}${brisant(92, 670, .88, .95)}${brisant(300, 672, .9, .9)}${brisant(196, 678, .55)}</g>`);
    const t = haut(defs('ex-t') + G(300, 258, rochers('ex-t'), 0.44) + G(300, 268, phare('ex-t'), 0.43) + chaine('M-6 226Q30 262 62 248Q100 266 160 244Q220 268 264 252')
      + balise('ex-t', 56, 252, 0.54, '2', true) + balise('ex-t', 160, 256, 0.76, '3', true) + marque('ex-t', 132, 72, 0.74) + ecume(240, 272, 0.6) + ecume(345, 276, 0.6));
    return c + s + g + d + t;
  }
  DECORS['execution-durable'] = { ...DECORS['execution-durable'], art, fond: 'linear-gradient(#08131f,#12303f 40%,#235468 66%,#1a4354 80%,#0a1c2a)' };
})();
