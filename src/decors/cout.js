/* Coût d'une flotte : la tirelire cochon du bâtiment et la jauge cadenassée du budget ; à gauche la caisse qui additionne chaque appel et les cinq leviers tirés dans l'ordre. */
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
  /* Le signe du bâtiment : la tirelire cochon rose, sa pièce d'or marquée $. Origine : celle de la colonne ; x 10..390, y 260..668. */
  const cochon = (p) => lueur(p + 'pg', 190, 500, 210, 190, '#ff6fd0', 0.35)
    + [60, 118, 232, 290].map((x, i) => R(x, 590, 46, 78, i % 3 ? '#d9469a' : '#ff62c0', 'rx="12"') + R(x + 6, 600, 8, 56, '#fff', 'rx="4" opacity=".18"')).join('')
    + L('M40 512C4 500 8 468 22 448s6-34-12-42', '#ff8fe8', 12)
    + `<ellipse cx="208" cy="525" rx="166" ry="130" fill="#6a1c4a"/><ellipse cx="188" cy="515" rx="162" ry="128" fill="#ff69c8" stroke="#ffb0f6" stroke-width="7"/><ellipse cx="140" cy="466" rx="84" ry="46" fill="#fff" opacity=".13" transform="rotate(-22 140 466)"/>`
    + F('M232 402L272 338 308 412Z', '#ff80ee', 'stroke="#a8307c" stroke-width="5" stroke-linejoin="round"') + F('M272 424L342 368 352 466Z', '#ff8cf4', 'stroke="#a8307c" stroke-width="5" stroke-linejoin="round"')
    + R(108, 393, 108, 18, '#160714', 'rx="9"') + rond(280, 472, 14, '#160714') + rond(276, 467, 4, '#fff')
    + `<ellipse cx="331" cy="528" rx="53" ry="55" fill="#a8307c"/><ellipse cx="326" cy="523" rx="51" ry="54" fill="#ffe6ae" stroke="#ffb0d8" stroke-width="6"/><ellipse cx="308" cy="525" rx="9" ry="17" fill="#2a0a1e"/><ellipse cx="342" cy="525" rx="9" ry="17" fill="#2a0a1e"/>`
    + lueur(p + 'pc', 162, 320, 96, 96, '#ffe66a', 0.6) + rond(167, 326, 60, '#a8641a') + rond(162, 320, 60, '#ffe94f', 'stroke="#fff6b8" stroke-width="6"') + rond(162, 320, 46, 'none', 'stroke="#c97a1a" stroke-width="5"')
    + T(162, 343, '$', 68, '#f59a1c', 'stroke="#8a4210" stroke-width="7" paint-order="stroke"');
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
    const g = gauche('<style>@media(max-width:700px){.co-mur{opacity:.2}}</style>' + defs('co-g') + lueur('co-g1', 190, 500, 220, 200, '#ffb46a', 0.3) + [12, 388].map((x) => R(x - 5, 300, 10, 390, 'url(#co-goh)')).join('')
      + R(4, 266, 392, 42, 'url(#co-gbo)', 'rx="8"') + R(4, 266, 392, 4, '#e0a06a', 'opacity=".7"') + G(48, 136, [0, 92, 184, 296, 388].map((x, i) => levier(x, i + 1)).join(''), 0.78)
      + G(194, 690, caisse('co-g'), 0.73));
    const d = droite(defs('co-d') + lueur('co-d1', 200, 370, 220, 260, '#ffb46a', 0.25) + cochon('co-d') + R(8, 666, 384, 22, 'url(#co-dbo)', 'rx="6"') + R(8, 666, 384, 4, '#e0a06a') + jauge('co-d', 325, 218, 66));
    const t = haut(defs('co-t') + lueur('co-t1', 195, 160, 220, 160, '#ffb46a', 0.3) + G(8, -124, cochon('co-t'), 0.6) + jauge('co-t', 315, 126, 66) + R(10, 276, 370, 5, 'url(#co-tor)', 'rx="2"'));
    return c + s + g + d + t;
  }
  DECORS['cout'] = { ...DECORS['cout'], art, fond: 'linear-gradient(#1d0826,#46124a 40%,#7a2a5c 68%,#5a1f4e 80%,#24091f)' };
})();
