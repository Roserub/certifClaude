/* Choisir le modèle et l'effort : le banc d'essai. Le grand cadran d'effort ; quatre moteurs de taille croissante sous la barre des contraintes ; la balance du coût par tâche réussie. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const verre = (id, a, b, c) => lg(id, [a, b, c, a], 1, 0);
  const defs = `<defs>${lg('ch-acier', ['#8ea0bd', '#3d4a68', '#1a2138'])}${lg('ch-or', ['#7a5214', '#ffe6a6', '#c8932f', '#5f3f0e'], 1, 0)}${lg('ch-face', ['#fbf3df', '#dcc9a0'])}${lg('ch-mur', ['#1c2a4a', '#0d1428'])}${verre('ch-c0', '#1d5a74', '#b9f0ff', '#2b8fb4')}${verre('ch-c1', '#8a4a10', '#fff0c0', '#eda03a')}${verre('ch-c2', '#6a2018', '#ffc0b0', '#c04a38')}${verre('ch-c3', '#561a4c', '#ffc6ee', '#a83a90')}</defs>`;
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
  /* Les quatre modèles, du plus léger au plus puissant ; la barre rouge est la contrainte limitante. */
  function moteurs() {
    let s = ombre(205, 664, 195, 15) + R(20, 596, 374, 62, 'url(#ch-acier)', `rx="8" ${E}`) + R(20, 596, 374, 10, '#a9bcdb', 'rx="4"');
    ['Haiku', 'Sonnet', 'Opus', 'Fable'].forEach((n, i) => {
      const x = 38 + i * 90, ht = 120 + i * 66, y = 596 - ht, on = i === 1;
      s += (on ? lueur('ch-sel', x + 36, y + ht / 2, 100, 150, '#ffd27a', 0.6) : '') + R(x, y, 72, ht, `url(#ch-c${i})`, `rx="8" ${E}${on ? '' : ' opacity=".8"'}`)
        + fois(1 + i, (k) => R(x - 3, y + 24 + k * 44, 78, 10, 'url(#ch-or)', E)) + `<ellipse cx="${x + 36}" cy="${y}" rx="36" ry="10" fill="url(#ch-or)" stroke="#070a14" stroke-width="3"/>` + R(x + 26, y - 24, 20, 18, 'url(#ch-acier)', `rx="4" ${E}`) + L(`M${x + 16} ${y + 16}V${590}`, '#fff', 5, 'opacity=".35"')
        + R(x - 1, 614, 74, 30, on ? '#ffe39a' : '#121a30', `rx="6" stroke="#c8932f" stroke-width="2"`) + T(x + 36, 636, n, 20, on ? '#231604' : '#d7e2f8');
    });
    return s + R(6, 372, 378, 12, '#d8404e', `rx="6" ${E}`) + fois(12, (i) => L(`M${16 + i * 30} 382l10-8`, '#fff2e8', 4)) + R(4, 356, 14, 44, 'url(#ch-or)', E) + R(374, 356, 14, 44, 'url(#ch-or)', E)
      + rond(164, 462, 24, '#1d8f5c', E) + L('M153 462l8 9 14-17', '#fff', 6);
  }
  /* Le chronomètre p95 accroché au mur : la limite à tenir. */
  const chrono = (x, y, s = 1) => G(x, y, rond(8, 12, 104, '#000', 'opacity=".4"') + R(-14, -130, 28, 34, 'url(#ch-or)', `rx="6" ${E}`) + rond(0, -140, 18, 'none', 'stroke="url(#ch-or)" stroke-width="9"') + rond(0, 0, 104, 'url(#ch-or)', E) + rond(0, 0, 88, 'url(#ch-face)', E)
    + L(`M${pt(0, 0, 70, -30)}A70 70 0 0 1 ${pt(0, 0, 70, 90)}`, '#d8404e', 20, 'opacity=".85"') + fois(40, (i) => L(`M${pt(0, 0, i % 5 ? 79 : 72, i * 9)}L${pt(0, 0, 85, i * 9)}`, '#3a2c14', i % 5 ? 2 : 4))
    + T(0, -30, 'p95', 27, '#4a3716') + T(0, 52, '2 s', 34, '#a8202c') + L(`M0 0L${pt(0, 0, 68, -145)}`, '#151a2c', 7) + rond(0, 0, 10, '#151a2c'), s);
  const piece = (x, y) => `<path d="M${x - 24} ${y - 8}v8a24 7 0 0 0 48 0v-8z" fill="#a8761f"/><ellipse cx="${x}" cy="${y - 8}" rx="24" ry="7" fill="#ffe29a" stroke="#6a4312" stroke-width="2"/>`;
  function balance() {
    const plat = (x, y) => L(`M${x} ${y - 74}L${x - 48} ${y}M${x} ${y - 74}L${x + 48} ${y}`, '#e9cf95', 2.5) + F(`M${x - 60} ${y}h120q-14 22-60 22t-60-22Z`, 'url(#ch-or)', E);
    return ombre(800, 228, 180, 8) + F('M724 226q10-22 56-24h40q46 2 56 24Z', 'url(#ch-or)', E) + R(792, 70, 16, 136, 'url(#ch-or)', E) + L('M660 112L940 76', '#4a3008', 14) + L('M660 110L940 74', '#f0c870', 7) + rond(800, 93, 14, 'url(#ch-or)', E)
      + plat(660, 184) + fois(5, (i) => piece(642, 184 - i * 10)) + fois(3, (i) => piece(686, 184 - i * 10)) + plat(940, 148) + rond(940, 126, 27, '#1d8f5c', E) + L('M927 126l10 11 17-21', '#fff', 7);
  }
  function art() {
    const mur = R(0, 0, 1600, 640, 'url(#ch-mur)', 'opacity=".65"') + fois(8, (i) => R(i * 220 - 30, 268, 190, 380, 'none', 'rx="10" stroke="#6f8fd0" stroke-width="3" opacity=".15"') + rond(i * 220 - 14, 286, 4, '#c8932f', 'opacity=".4"') + rond(i * 220 + 144, 286, 4, '#c8932f', 'opacity=".4"'))
      + R(0, 244, 1600, 5, 'url(#ch-or)', 'opacity=".3"') + L('M0 262H1600', '#6f8fd0', 2, 'opacity=".2"');
    const style = '<style>@media(min-width:701px) and (max-width:1500px){.ch-g{transform:scale(.56);transform-origin:0 700px}.ch-d{transform:scale(.54);transform-origin:400px 700px}}</style>';
    return ciel(defs + style + mur + lueur('ch-a', 1350, 220, 280, 250, '#ffc66a', 0.25) + lueur('ch-b', 170, 500, 330, 280, '#5f8fff', 0.16) + chrono(1352, 220))
      + sol(R(0, 220, 1600, 40, '#1a2138') + R(0, 220, 1600, 5, '#c8932f') + lueur('ch-c', 800, 170, 300, 110, '#ffd27a', 0.3) + balance())
      + gauche(`<g class="ch-g">${cadran()}</g>`) + droite(`<g class="ch-d">${moteurs()}</g>`)
      + haut(G(2, -82, cadran(), 0.52) + G(200, -8, moteurs(), 0.45));
  }
  DECORS['choix-modele-effort'] = { ...DECORS['choix-modele-effort'], art, fond: 'linear-gradient(#0a1022,#15213e 45%,#233358 75%,#0c1122)' };
})();
