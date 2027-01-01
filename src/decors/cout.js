/* Coût d'une flotte : la salle des comptes. La caisse enregistreuse additionne chaque appel ; la balance pèse la dépense contre la tâche réussie ; la jauge au mur tient le budget sous cadenas ; cinq leviers se tirent dans l'ordre. */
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
  /* La balance : à gauche ce qu'on paie, à droite la tâche réussie. Origine : sol, milieu. */
  const balance = (p) => {
    const plat = (x, y) => L(`M${x} ${y - 140}L${x - 66} ${y}M${x} ${y - 140}L${x + 66} ${y}M${x} ${y - 140}V${y}`, '#f0c86c', 3) + rond(x, y - 140, 8, `url(#${p}or)`) + F(`M${x - 80} ${y}H${x + 80}Q${x + 60} ${y + 34} ${x} ${y + 34}T${x - 80} ${y}Z`, `url(#${p}or)`) + R(x - 82, y - 4, 164, 8, '#fff0b8', 'rx="4"');
    const tas = (x, y) => [[-36, 8], [4, 12], [42, 6]].map(([d, n]) => fois(n, (i) => piece(p, x + d, y - 10 - i * 9, 22))).join('');
    const fiche = (x, y) => G(x, y, R(-46, -104, 92, 100, '#fff6e4', 'rx="7"') + [0, 1, 2].map((i) => R(-30, -88 + i * 16, 60 - i * 10, 6, '#9a7a9c', 'rx="3"')).join('') + rond(16, -28, 30, '#24a97c') + L('M3-29l9 10 18-20', '#fff', 7), 1, 4);
    return ombre(0, 2, 150, 15) + F('M-92 0Q-88-34-30-40H30Q88-34 92 0Z', `url(#${p}or)`) + R(-104, -8, 208, 10, `url(#${p}oh)`, 'rx="4"')
      + R(-11, -420, 22, 384, `url(#${p}oh)`) + [-52, -120, -396].map((y) => R(-18, y, 36, 12, `url(#${p}or)`, 'rx="6"')).join('')
      + G(0, -420, R(-158, -7, 316, 14, `url(#${p}or)`, 'rx="7"') + rond(0, 0, 24, `url(#${p}or)`) + rond(0, 0, 9, '#5a2a60') + F('M-9-20L0-58 9-20Z', `url(#${p}or)`), 1, -8)
      + plat(-149, -259) + tas(-149, -261) + plat(149, -301) + fiche(149, -303);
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
  function art() {
    /* Boiseries à panneaux et lampes de banquier. */
    const panneau = (x) => R(x, 370, 128, 190, '#ffb8d8', 'rx="8" opacity=".07"') + R(x + 12, 382, 104, 166, '#14041c', 'rx="6" opacity=".22"') + R(x + 12, 546, 104, 3, '#ffc6e0', 'opacity=".25"');
    const c = ciel(defs('co-c') + lueur('co-l', 1365, 220, 340, 270, '#ffa66a', 0.4) + '<g class="co-mur">' + fois(11, (i) => panneau(12 + i * 148)) + R(0, 340, 1600, 14, 'url(#co-coh)') + R(0, 578, 1600, 10, 'url(#co-coh)', 'opacity=".6"') + '</g>'
      + R(1360, -10, 10, 100, 'url(#co-coh)') + jauge('co-c', 1365, 198, 114));
    /* Les cinq leviers dans l'ordre : trois gratuits déjà tirés, deux compromis au repos. */
    const levier = (x, n) => { const tire = n < 4, k = tire ? '#3fbf8a' : '#f2a93a';
      return ombre(x, 172, 48, 8) + R(x - 40, 150, 80, 22, 'url(#co-sor)', 'rx="7"') + R(x - 28, 146, 56, 8, '#2a0f30', 'rx="4"')
        + G(x, 154, R(-5, -70, 10, 70, 'url(#co-soh)') + R(-14, -98, 28, 38, k, 'rx="11"') + R(-9, -92, 6, 22, '#fff', 'rx="3" opacity=".5"'), 1, tire ? 28 : -28)
        + R(x - 18, 180, 36, 30, '#1c0a22', `rx="6" stroke="${k}" stroke-width="3"`) + T(x, 202, n, 21, '#fff2d8'); };
    const s = sol(defs('co-s') + `<defs>${lg('co-pl', ['#6a2a58', '#1c0a22'])}</defs>` + R(0, 150, 1600, 110, 'url(#co-pl)') + R(0, 148, 1600, 6, 'url(#co-sor)') + lueur('co-s1', 800, 160, 400, 80, '#ffb46a', 0.35)
      + [580, 680, 780, 910, 1010].map((x, i) => levier(x, i + 1)).join('') + pile('co-s', 390, 202, 4) + pile('co-s', 446, 210, 7, 26) + pile('co-s', 1130, 208, 6, 26) + pile('co-s', 1192, 200, 3));
    const style = '<style>@media(max-width:700px){.co-mur{opacity:.25}}@media(min-width:701px) and (max-width:1499px){.co-mg{transform:translate(0px,265px) scale(.58)}.co-md{transform:translate(168px,265px) scale(.58)}}</style>';
    const g = gauche(style + defs('co-g') + `<g class="co-mg">${lueur('co-g1', 190, 430, 240, 260, '#ffb46a', 0.3)}${G(186, 632, caisse('co-g'))}</g>`);
    const d = droite(defs('co-d') + `<g class="co-md">${lueur('co-d1', 200, 370, 220, 260, '#ffb46a', 0.25)}${G(200, 632, balance('co-d'), 0.84)}${pile('co-d', 52, 638, 5, 25)}</g>`);
    const t = haut(defs('co-t') + lueur('co-t1', 195, 160, 220, 160, '#ffb46a', 0.3) + G(106, 274, caisse('co-t'), 0.52) + jauge('co-t', 297, 116, 80) + R(10, 274, 370, 5, 'url(#co-tor)', 'rx="2"'));
    return c + s + g + d + t;
  }
  DECORS['cout'] = { ...DECORS['cout'], art, fond: 'linear-gradient(#1d0826,#46124a 40%,#7a2a5c 68%,#5a1f4e 80%,#24091f)' };
})();
