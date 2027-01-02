/* Coût d'une flotte : la tirelire en céramique sur le meuble du comptable et la jauge cadenassée du budget ; à gauche la caisse qui additionne chaque appel et les cinq leviers tirés dans l'ordre. */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'or', ['#fff3c0', '#e9ab3c', '#8a5414'], 1, 1)}${lg(p + 'oh', ['#6e4210', '#f4c45c', '#fff3c4', '#c4861f', '#5c350e'], 1, 0)}${lg(p + 'ca', ['#4a1a58', '#a8448a', '#7c2c70', '#30103c'], 1, 0)}${lg(p + 'fa', ['#b95898', '#7a2a6c'])}${lg(p + 'ro', ['#b9a58a', '#fffbee', '#fffbee', '#8c7460'])}${lg(p + 'bo', ['#7c4030', '#3c1a1c'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0d0313" opacity=".55"/>`;
  const piece = (p, x, y, r) => `<ellipse cx="${x}" cy="${y + 5}" rx="${r}" ry="${r * 0.36}" fill="#7a4a10"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" fill="url(#${p}or)"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.64}" ry="${r * 0.22}" fill="none" stroke="#9a6418" stroke-width="1.6"/>`;
  const pile = (p, x, y, n, r = 30) => ombre(x + 6, y + 8, r + 12, 8) + fois(n, (i) => piece(p, x + ((i * 7) % 5) - 2, y - i * 10, r));
  /* La caisse : afficheur du total, cinq compteurs d'une requête, manivelle, tiroir ouvert. Origine : sol, milieu. */
  const caisse = (p) => {
    const rouleaux = (y, ch, voy) => rond(-112, y, 10, voy) + rond(-115, y - 3, 3, '#fff') + R(-92, y - 22, 206, 44, `url(#${p}or)`, 'rx="8"') + R(-87, y - 17, 196, 34, '#1a0822', 'rx="5"')
      + [...ch].map((c, i) => R(-83 + i * 38, y - 15, 34, 30, `url(#${p}ro)`, 'rx="3"') + T(-66 + i * 38, y + 9, c, 25, '#2a0f30')).join('');
    return ombre(10, 2, 192, 17)
      + R(-160, -92, 320, 92, `url(#${p}bo)`, 'rx="8"') + R(-150, -80, 300, 58, '#1a0810', 'rx="5"') + fois(6, (i) => piece(p, -118 + i * 47, -54 - (i % 2) * 6, 25) + piece(p, -112 + i * 47, -44, 25))
      + R(-170, -46, 340, 46, `url(#${p}bo)`, 'rx="7"') + R(-170, -46, 340, 5, '#e0a06a', 'opacity=".7"') + R(-36, -30, 72, 14, `url(#${p}or)`, 'rx="7"')
      + F('M-150-92L-132-380H132L150-92Z', `url(#${p}ca)`) + F('M-132-380H132L128-368H-128Z', '#e9ab3c') + R(-152, -104, 304, 14, `url(#${p}or)`, 'rx="5"')
      + [['00482', '#5cd6ff'], ['00015', '#b98cff'], ['00004', '#8a7cff'], ['09310', '#3fbf8a'], ['00127', '#ff8a4a']].map(([ch, v], i) => rouleaux(-337 + i * 49, ch, v)).join('')
      + F('M-104-380V-434Q-104-456-82-456H82Q104-456 104-434V-380Z', `url(#${p}or)`) + R(-88, -442, 176, 50, '#140a1c', 'rx="8"') + T(0, -405, '$ 98,38', 33, '#8dffc4')
      + F('M-40-456Q-36-480 0-482Q36-480 40-456Z', `url(#${p}or)`) + rond(0, -486, 8, `url(#${p}oh)`)
      + L('M146-210H178V-262', `url(#${p}or)`, 12) + rond(178, -268, 17, `url(#${p}fa)`) + rond(146, -210, 16, `url(#${p}or)`);
  };
  /* La jauge du budget, cadenassée : l'aiguille bute contre le plafond. */
  const jauge = (p, x, y, r) => {
    const pt = (a, k) => [x + r * k * Math.cos(a * 0.017453), y + r * k * Math.sin(a * 0.017453)];
    const arc = (a, b, c) => L(`M${pt(a, 0.66)}A${r * 0.66} ${r * 0.66} 0 0 1 ${pt(b, 0.66)}`, c, r * 0.16, 'style="stroke-linecap:butt"');
    return rond(x + 7, y + 11, r, '#0d0313', 'opacity=".45"') + rond(x, y, r, `url(#${p}or)`) + rond(x, y, r * 0.87, '#5c350e') + rond(x, y, r * 0.83, '#fff3da') + arc(140, 260, '#3fbf8a') + arc(260, 340, '#f2a93a') + arc(340, 400, '#e02f52')
      + fois(14, (i) => L(`M${pt(140 + i * 20, 0.76)}L${pt(140 + i * 20, 0.81)}`, '#3a1a40', 3)) + L(`M${pt(340, 0.48)}L${pt(340, 0.85)}`, '#7a0c24', r * 0.06)
      + L(`M${x} ${y}L${pt(330, 0.62)}`, '#2a0f30', r * 0.065) + L(`M${x} ${y}L${pt(330, 0.62)}`, '#e02f52', r * 0.028) + rond(x, y, r * 0.11, `url(#${p}or)`) + T(x, y + r * 0.52, '$', r * 0.32, '#3a1a40')
      + G(x, y + r * 1.1, L('M-17 2v-15a17 17 0 0 1 34 0v15', '#e8dccb', 9) + R(-31, -4, 62, 50, `url(#${p}or)`, 'rx="8"') + rond(0, 16, 7, '#3a1a20') + R(-3, 18, 6, 15, '#3a1a20'), r / 120);
  };
  /* La tirelire en céramique vernie, sur le meuble du comptable. Origine de la colonne. */
  const cochon = (p) => {
    const E = 'stroke="#5a1436" stroke-width="3" stroke-linejoin="round"';
    const corps = 'M88 322C104 300 132 290 162 296C192 270 246 262 290 282C342 306 368 360 358 410C346 466 286 492 220 492C166 492 122 482 94 458C66 438 54 408 58 378C60 354 70 336 88 322Z';
    const patte = (x, f) => F(`M${x - 25} 448Q${x - 28} 480 ${x - 20} 503Q${x} 512 ${x + 20} 503Q${x + 28} 480 ${x + 25} 448`, f, E) + L(`M${x - 15} 470Q${x - 16} 488 ${x - 11} 498`, '#ffe4ee', 5, 'opacity=".55"');
    const oreille = (d, int, f) => F(d, f, E) + F(int, `url(#${p}oi)`, 'opacity=".9"');
    return `<defs><radialGradient id="${p}ce" cx=".36" cy=".24" r=".88"><stop offset="0" stop-color="#ffd9e6"/><stop offset=".3" stop-color="#f794b8"/><stop offset=".68" stop-color="#d65288"/><stop offset="1" stop-color="#85204f"/></radialGradient>${lg(p + 'co', ['#f58db4', '#b83a70'], 1, 1)}${lg(p + 'cf', ['#b8447a', '#6a1840'])}${lg(p + 'oi', ['#a82c64', '#ee7aa6'])}<clipPath id="${p}cl"><path d="${corps}"/></clipPath></defs>`
      + patte(148, `url(#${p}cf)`) + patte(318, `url(#${p}cf)`)
      + L('M352 390C384 392 392 362 374 354C358 348 350 366 364 374C378 382 390 370 388 356', '#5a1436', 13) + L('M352 390C384 392 392 362 374 354C358 348 350 366 364 374C378 382 390 370 388 356', '#e0639a', 8)
      + oreille('M156 306C160 272 180 246 208 232C214 260 208 290 190 312Z', 'M169 299C173 278 184 262 201 248C203 268 197 285 185 300Z', `url(#${p}cf)`)
      + F(corps, `url(#${p}ce)`, E)
      + `<g clip-path="url(#${p}cl)">` + `<ellipse cx="220" cy="500" rx="150" ry="52" fill="#5a1038" opacity=".35"/>` + L('M110 466Q210 500 318 462', '#ffb8d2', 7, 'opacity=".55"') + L('M346 352Q362 398 342 438', '#ffc2da', 6, 'opacity=".6"') + '</g>'
      /* les reflets du vernis */
      + F('M188 300C220 282 260 282 288 298C262 294 226 298 196 314C186 318 178 306 188 300Z', '#fff', 'opacity=".75"') + `<ellipse cx="306" cy="309" rx="9" ry="6" fill="#fff" opacity=".7" transform="rotate(35 306 309)"/>` + L('M84 350Q92 332 108 322', '#fff', 6, 'opacity=".7"')
      /* une fleur peinte à la main, filet d'or */
      + G(284, 392, fois(6, (i) => `<ellipse cx="0" cy="-19" rx="9" ry="17" fill="#fff4e0" stroke="#c98a2a" stroke-width="2" transform="rotate(${i * 60})"/>`) + rond(0, 0, 10, `url(#${p}or)`, 'stroke="#8a5414" stroke-width="2"') + L('M-30 26Q-48 34-58 22M28 28Q44 40 58 30', '#f4c45c', 3))
      + patte(112, `url(#${p}co)`) + patte(272, `url(#${p}co)`)
      /* le groin */
      + F('M74 360C58 354 40 358 34 370L34 418C42 434 60 438 80 428Z', `url(#${p}co)`, E) + `<ellipse cx="40" cy="394" rx="23" ry="37" fill="url(#${p}ce)" stroke="#5a1436" stroke-width="3"/><ellipse cx="40" cy="394" rx="17" ry="29" fill="none" stroke="#ffd0e0" stroke-width="2.5" opacity=".7"/><ellipse cx="33" cy="394" rx="4.5" ry="10" fill="#5a1436"/><ellipse cx="48" cy="394" rx="4.5" ry="10" fill="#5a1436"/>` + L('M52 438Q66 452 88 446', '#7a1c48', 3.5)
      /* l'oeil et sa paupière */
      + `<ellipse cx="114" cy="368" rx="11" ry="13" fill="#2a0a1e"/>` + rond(110, 363, 4, '#fff') + rond(118, 374, 2, '#fff') + L('M99 356Q114 343 130 355', '#5a1436', 4) + L('M130 355l8-4M127 350l6-7', '#5a1436', 2.5) + `<ellipse cx="128" cy="406" rx="22" ry="13" fill="#ff4f8e" opacity=".3"/>`
      + oreille('M118 318C104 290 104 256 118 230C148 244 172 270 176 304C160 318 136 324 118 318Z', 'M126 305C116 286 116 266 122 249C142 261 158 278 163 300C152 307 138 310 126 305Z', `url(#${p}co)`)
      /* la fente et la pièce qui y tombe */
      + `<ellipse cx="236" cy="278" rx="44" ry="9" fill="#ffc2d8" opacity=".9"/><ellipse cx="236" cy="279" rx="38" ry="5.500" fill="#2a0718"/>`
      + G(236, 226, `<ellipse cx="9" cy="0" rx="30" ry="44" fill="#8a5414"/>` + R(0, -44, 9, 88, '#b57a22') + `<ellipse rx="30" ry="44" fill="url(#${p}or)" stroke="#7a4a10" stroke-width="3"/><ellipse rx="21" ry="33" fill="none" stroke="#9a6418" stroke-width="2.500"/>` + T(0, 13, '$', 38, '#8a5414') + L('M-19-20Q-12-34 2-37', '#fff8dc', 4), 1, 14);
  };
  const meuble = (p) => { const E = 'stroke="#1c0a0c" stroke-width="3"';
    const tiroir = (x, y, w) => R(x, y, w, 48, `url(#${p}bo)`, `rx="4" ${E}`) + R(x + 6, y + 6, w - 12, 36, 'none', 'rx="3" stroke="#d8935a" stroke-width="2" opacity=".55"') + R(x + w / 2 - 20, y + 19, 40, 10, `url(#${p}or)`, 'rx="5" stroke="#5c350e" stroke-width="1.5"');
    return ombre(200, 686, 190, 11) + [38, 346].map((x) => F(`M${x} 636h18q4 24-2 52h-12q-8-28-4-52Z`, `url(#${p}bo)`, E)).join('')
      + R(24, 522, 352, 120, `url(#${p}bo)`, `rx="5" ${E}`) + tiroir(38, 532, 156) + tiroir(206, 532, 156) + tiroir(38, 586, 324)
      + R(8, 504, 384, 22, `url(#${p}bo)`, `rx="6" ${E}`) + R(20, 505, 360, 7, '#1f5c48') + R(12, 513, 376, 3, '#e8a86c', 'opacity=".7"');
  };
  function art() {
    /* Boiseries à panneaux. */
    const panneau = (x) => R(x, 370, 128, 190, '#ffb8d8', 'rx="8" opacity=".07"') + R(x + 12, 382, 104, 166, '#14041c', 'rx="6" opacity=".22"') + R(x + 12, 546, 104, 3, '#ffc6e0', 'opacity=".25"');
    const c = ciel(defs('co-c') + lueur('co-l', 1365, 220, 340, 270, '#ffa66a', 0.4) + '<g class="co-mur" transform="translate(0 60)">' + fois(11, (i) => panneau(12 + i * 148)) + R(0, 340, 1600, 14, 'url(#co-coh)') + R(0, 578, 1600, 10, 'url(#co-coh)', 'opacity=".6"') + '</g>');
    /* Les cinq leviers dans l'ordre : trois gratuits déjà tirés, deux compromis au repos. */
    const levier = (x, n) => { const tire = n < 4, k = tire ? '#3fbf8a' : '#f2a93a';
      return ombre(x, 172, 48, 8) + R(x - 40, 150, 80, 22, 'url(#co-gor)', 'rx="7"') + R(x - 28, 146, 56, 8, '#2a0f30', 'rx="4"')
        + G(x, 154, R(-6, -70, 12, 70, 'url(#co-goh)') + R(-16, -98, 32, 40, k, 'rx="12"') + R(-10, -92, 7, 24, '#fff', 'rx="3" opacity=".5"'), 1, tire ? 28 : -28)
        + R(x - 22, 178, 44, 38, '#1c0a22', `rx="7" stroke="${k}" stroke-width="4"`) + T(x, 207, n, 29, '#fff2d8'); };
    const s = sol(defs('co-s') + `<defs>${lg('co-pl', ['#6a2a58', '#1c0a22'])}</defs>` + R(0, 150, 1600, 110, 'url(#co-pl)') + R(0, 148, 1600, 6, 'url(#co-sor)') + lueur('co-s1', 800, 160, 400, 80, '#ffb46a', 0.35));
    const g = gauche('<style>@media(max-width:700px){.co-mur{opacity:.2}}</style>' + defs('co-g') + lueur('co-g1', 200, 500, 185, 200, '#ffb46a', 0.3) + [12, 388].map((x) => R(x - 5, 300, 10, 390, 'url(#co-goh)')).join('')
      + R(4, 266, 392, 42, 'url(#co-gbo)', 'rx="8"') + R(4, 266, 392, 4, '#e0a06a', 'opacity=".7"') + G(48, 136, [0, 92, 184, 296, 388].map((x, i) => levier(x, i + 1)).join(''), 0.78)
      + G(194, 690, caisse('co-g'), 0.73));
    const d = droite(defs('co-d') + lueur('co-d1', 200, 370, 185, 260, '#ffb46a', 0.25) + meuble('co-d') + ombre(210, 506, 165, 9) + cochon('co-d') + pile('co-d', 362, 500, 7, 22) + pile('co-d', 52, 500, 4, 25) + jauge('co-d', 326, 112, 56));
    const t = haut(defs('co-t') + lueur('co-t1', 195, 160, 220, 160, '#ffb46a', 0.3) + G(49, -103, meuble('co-t') + ombre(210, 506, 165, 9) + cochon('co-t') + pile('co-t', 362, 500, 7, 22) + pile('co-t', 52, 500, 4, 25), 0.58) + jauge('co-t', 335, 72, 42));
    return c + s + g + d + t;
  }
  DECORS['cout'] = { ...DECORS['cout'], art, fond: 'linear-gradient(#1d0826,#46124a 40%,#7a2a5c 68%,#5a1f4e 80%,#24091f)' };
})();
