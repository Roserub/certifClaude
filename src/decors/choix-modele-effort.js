/* Choisir le modèle et l'effort : le studio de réglage. Le grand cadran d'effort et le chronomètre p95 ; la table de mixage, un curseur par modèle. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const verre = (id, a, b, c) => lg(id, [a, b, c, a], 1, 0);
  const defs = `<defs>${lg('ch-acier', ['#8ea0bd', '#3d4a68', '#1a2138'])}${lg('ch-or', ['#7a5214', '#ffe6a6', '#c8932f', '#5f3f0e'], 1, 0)}${lg('ch-face', ['#fbf3df', '#dcc9a0'])}${lg('ch-mur', ['#1c2a4a', '#0d1428'])}${lg('ch-table', ['#b184e0', '#9a7ce8', '#c394ff'])}${verre('ch-c0', '#1d5a74', '#b9f0ff', '#2b8fb4')}${verre('ch-c1', '#8a4a10', '#fff0c0', '#eda03a')}${verre('ch-c2', '#6a2018', '#ffc0b0', '#c04a38')}${verre('ch-c3', '#561a4c', '#ffc6ee', '#a83a90')}</defs>`;
  const E = 'stroke="#070a14" stroke-width="3" stroke-linejoin="round"';
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02040a" opacity=".55"/>`;
  const pt = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)].map((v) => v.toFixed(1)).join(' ');
  const vis = (x, y) => rond(x, y, 6, 'url(#ch-or)', E) + L(`M${x - 3} ${y + 3}l6-6`, '#3a2606', 2);
  /* Le cadran d'effort : cinq crans, réglé sur high. */
  function cadran() {
    const cx = 190, cy = 420, noms = ['low', 'med', 'high', 'xhigh', 'max'], col = ['#5fd9a8', '#b8e066', '#ffc24a', '#ff8a4a', '#f2536a'];
    let s = ombre(190, 664, 180, 16) + F('M118 560h144l34 96H84Z', 'url(#ch-acier)', E) + R(66, 648, 248, 18, 'url(#ch-or)', `rx="5" ${E}`)
      + rond(cx, cy, 182, 'url(#ch-or)', E) + rond(cx, cy, 168, '#131c34', E);
    noms.forEach((n, i) => { const a = 180 + i * 45; s += L(`M${pt(cx, cy, 148, a - 19)}A148 148 0 0 1 ${pt(cx, cy, 148, a + 19)}`, col[i], 16, i === 2 ? '' : 'opacity=".55"'); const [x, y] = pt(cx, cy, 117, a).split(' ').map(Number); s += T(x, y + 8, n, i === 2 ? 30 : 22, i === 2 ? '#ffe39a' : '#b9c6e4'); });
    s += rond(cx + 6, cy + 12, 80, '#000', 'opacity=".45"') + rond(cx, cy, 80, 'url(#ch-acier)', E) + fois(30, (i) => L(`M${pt(cx, cy, 68, i * 12)}L${pt(cx, cy, 78, i * 12)}`, '#0d1428', 4)) + rond(cx, cy, 60, 'url(#ch-face)', E)
      + F(`M${cx - 13} ${cy}L${cx} ${cy - 90}L${cx + 13} ${cy}Z`, '#c8303c', E) + rond(cx, cy, 20, 'url(#ch-or)', E)
      + T(cx, cy + 112, 'effort', 30, '#f4e6c2') + [[44, 345], [336, 345], [70, 530], [310, 530]].map(([x, y]) => vis(x, y)).join('') + L(`M${pt(cx, cy, 160, 200)}A160 160 0 0 1 ${pt(cx, cy, 160, 250)}`, '#fff', 5, 'opacity=".25"');
    return s;
  }
  /* Le signe du bâtiment : la grande table de mixage. Un curseur par modèle, du plus léger au plus puissant. */
  function mixage() {
    let s = ombre(205, 668, 198, 15) + F('M366 128l24 14q6 6 6 16V618l-6 26-24 2Z', '#8c3a66', E) + R(16, 118, 356, 536, 'url(#ch-table)', `rx="26" ${E}`)
      + R(25, 127, 338, 518, 'none', 'rx="19" stroke="#f6dcff" stroke-width="6"') + R(8, 648, 378, 20, 'url(#ch-acier)', `rx="6" ${E}`);
    [['Haiku', '#7ff6ff', 462], ['Sonnet', '#fff25e', 372], ['Opus', '#ffbc48', 262], ['Fable', '#ff9ef4', 420]].forEach(([n, c, k], i) => {
      const x = 69 + i * 83, on = i === 1;
      s += fois(3, (j) => rond(x, 160 + j * 30, 15, '#5a3a8c', 'opacity=".75"') + rond(x, 160 + j * 30, 9, j >= 2 - Math.min(i, 2) ? c : '#fff'))
        + R(x - 15, 254, 30, 300, '#0a0612', `rx="13" ${E}`) + R(x - 7, k, 14, 546 - k, c, 'rx="5"')
        + R(x - 38, k - 22, 76, 48, '#3a2060', 'rx="16" opacity=".55"') + R(x - 34, k - 24, 68, 44, c, `rx="12" ${E}`) + L(`M${x - 22} ${k - 2}h44`, '#4a2a18', 7) + L(`M${x - 22} ${k - 16}h44`, '#fff', 4, 'opacity=".6"')
        + R(x - 39, 570, 78, 38, on ? '#fff25e' : '#1a1236', 'rx="8" stroke="#f6dcff" stroke-width="2.5"') + T(x, 597, n, 22, on ? '#231604' : '#f1e8ff');
    });
    return s + rond(152, 627, 15, '#1d8f5c', E) + L('M145 627l5 6 10-11', '#fff', 4.5);
  }
  /* Le chronomètre p95 accroché au mur : la limite à tenir. */
  const chrono = (x, y, s = 1) => G(x, y, rond(8, 12, 104, '#000', 'opacity=".4"') + R(-14, -130, 28, 34, 'url(#ch-or)', `rx="6" ${E}`) + rond(0, -140, 18, 'none', 'stroke="url(#ch-or)" stroke-width="9"') + rond(0, 0, 104, 'url(#ch-or)', E) + rond(0, 0, 88, 'url(#ch-face)', E)
    + L(`M${pt(0, 0, 70, -30)}A70 70 0 0 1 ${pt(0, 0, 70, 90)}`, '#d8404e', 20, 'opacity=".85"') + fois(40, (i) => L(`M${pt(0, 0, i % 5 ? 79 : 72, i * 9)}L${pt(0, 0, 85, i * 9)}`, '#3a2c14', i % 5 ? 2 : 4))
    + T(0, -30, 'p95', 27, '#4a3716') + T(0, 52, '2 s', 34, '#a8202c') + L(`M0 0L${pt(0, 0, 68, -145)}`, '#151a2c', 7) + rond(0, 0, 10, '#151a2c'), s);
  function art() {
    const mur = R(0, 0, 1600, 640, 'url(#ch-mur)', 'opacity=".65"') + fois(8, (i) => R(i * 220 - 30, 268, 190, 380, 'none', 'rx="10" stroke="#6f8fd0" stroke-width="3" opacity=".15"') + rond(i * 220 - 14, 286, 4, '#c8932f', 'opacity=".4"') + rond(i * 220 + 144, 286, 4, '#c8932f', 'opacity=".4"'))
      + R(0, 244, 1600, 5, 'url(#ch-or)', 'opacity=".3"') + L('M0 262H1600', '#6f8fd0', 2, 'opacity=".2"');
    const support = R(190, 300, 20, 60, 'url(#ch-acier)', E);
    return ciel(defs + mur + lueur('ch-a', 1390, 400, 260, 250, '#c59bff', 0.22) + lueur('ch-b', 170, 500, 330, 280, '#5f8fff', 0.16))
      + sol(R(0, 220, 1600, 40, '#1a2138') + R(0, 220, 1600, 5, '#c8932f') + lueur('ch-c', 800, 170, 300, 110, '#ffd27a', 0.3))
      + gauche(`<g class="ch-g">${support}${G(44, 146, cadran(), 0.82)}${chrono(200, 250, 0.6)}</g>`) + droite(`<g class="ch-d">${mixage()}</g>`)
      + haut(G(2, -54, cadran(), 0.5) + G(202, -11, mixage(), 0.45));
  }
  DECORS['choix-modele-effort'] = { ...DECORS['choix-modele-effort'], art, fond: 'linear-gradient(#0a1022,#15213e 45%,#233358 75%,#0c1122)' };
})();
