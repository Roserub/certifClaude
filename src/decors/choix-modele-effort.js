/* Choisir le modèle et l'effort : le studio de réglage. Le grand cadran d'effort et le chronomètre p95 ; la table de mixage du studio, une tranche par modèle. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('ch-alu', ['#f4f7ff', '#aab6d0', '#6b7794'])}${lg('ch-vu', ['#fff6d8', '#f1d796'])}${lg('ch-bois', ['#b8713c', '#7a4222', '#43210f'])}${lg('ch-plan', ['#2b3558', '#3a466e', '#222a48'])}${lg('ch-cuir', ['#8a4a32', '#4a2218', '#2a120e'])}${lg('ch-coffret', ['#3a4568', '#222a46', '#131829'])}${lg('ch-cone', ['#131829', '#4a5580', '#1a2036'], 1, 1)}${lg('ch-acier', ['#8ea0bd', '#3d4a68', '#1a2138'])}${lg('ch-or', ['#7a5214', '#ffe6a6', '#c8932f', '#5f3f0e'], 1, 0)}${lg('ch-face', ['#fbf3df', '#dcc9a0'])}${lg('ch-mur', ['#1c2a4a', '#0d1428'])}</defs>`;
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
  /* La table de mixage, vue de trois quarts : le pont des vumètres, le plan incliné à quatre tranches, l'accoudoir. Dessus, les enceintes. */
  const P = (u, v) => { const a = [58 + 318 * u, 344], b = [12 + 344 * u, 586]; return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; };
  const pts = (l) => 'M' + l.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const quad = (u0, v0, u1, v1, f, plus = '') => F(pts([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)]), f, plus);
  const ell = (x, y, rx, ry, f, plus = '') => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${f}" ${plus}/>`;
  const fin = 'stroke="#070a14" stroke-width="2.5" stroke-linejoin="round"';
  /* Un potard : ombre, jupe, corps cylindrique, dessus brillant et repère. */
  function potard(u, v, c, a, k = 1) {
    const [x, y] = P(u, v), r = (11.5 + 2.5 * v) * k;
    return ell(x + 3, y + 5, r * 1.2, r * 0.7, '#02040a', 'opacity=".5"') + ell(x, y + 1, r * 1.12, r * 0.74, '#0b0f1e')
      + F(`M${x - r} ${y - 9}V${y}a${r} ${r * 0.62} 0 0 0 ${2 * r} 0V${y - 9}Z`, 'url(#ch-acier)', fin)
      + ell(x, y - 9, r, r * 0.62, c, fin) + ell(x - r * 0.25, y - 10.5, r * 0.45, r * 0.2, '#fff', 'opacity=".45"')
      + L(`M${x} ${y - 9}L${(x + r * 0.9 * Math.cos(a)).toFixed(1)} ${(y - 9 + r * 0.56 * Math.sin(a)).toFixed(1)}`, '#070a14', 3);
  }
  function fader(u, k, c) {
    let s = quad(u - 0.014, 0.4, u + 0.014, 0.87, '#05070f', 'stroke="#8ea0bd" stroke-width="1.2"');
    for (let i = 0; i <= 8; i++) { const v = 0.42 + i * 0.055, [x0, y] = P(u - 0.075, v), [x1] = P(u - 0.036, v); s += L(`M${x0} ${y}H${i % 4 ? x1 - 4 : x1}`, '#dfe6f6', 1.6, 'opacity=".55"'); }
    s += quad(u - 0.007, k, u + 0.007, 0.855, c, 'opacity=".9"');
    const h = 0.032, A = P(u - 0.058, k - h), B = P(u + 0.058, k - h), C = P(u + 0.062, k + h), D = P(u - 0.062, k + h), up = ([x, y]) => [x, y - 15];
    return s + F(pts([[A[0] + 5, A[1] + 6], [B[0] + 9, B[1] + 6], [C[0] + 9, C[1] + 7], [D[0] + 5, D[1] + 7]]), '#02040a', 'opacity=".45"')
      + F(pts([D, C, up(C), up(D)]), '#141a2e', fin) + F(pts([A, D, up(D), up(A)]), '#222b45', fin)
      + F(pts([up(A), up(B), up(C), up(D)]), 'url(#ch-alu)', fin)
      + L(`M${(up(A)[0] + up(D)[0]) / 2 + 3} ${(up(A)[1] + up(D)[1]) / 2}L${(up(B)[0] + up(C)[0]) / 2 - 3} ${(up(B)[1] + up(C)[1]) / 2}`, c, 5);
  }
  /* Un vumètre à aiguille derrière sa vitre. */
  function vumetre(x, y, val) {
    const cx = x + 34, cy = y + 66, arc = (r, a, b) => `M${pt(cx, cy, r, a)}A${r} ${r} 0 0 1 ${pt(cx, cy, r, b)}`;
    return R(x - 3, y - 3, 74, 66, 'url(#ch-or)', `rx="8" ${fin}`) + R(x + 2, y + 2, 64, 56, 'url(#ch-vu)', 'rx="4"')
      + L(arc(40, 228, 292), '#3a2c14', 2.5) + L(arc(40, 292, 312), '#c8303c', 5)
      + fois(8, (i) => L(`M${pt(cx, cy, 40, 228 + i * 12)}L${pt(cx, cy, 46, 228 + i * 12)}`, i > 5 ? '#c8303c' : '#3a2c14', 1.8))
      + T(cx, y + 41, 'VU', 11, '#5a441c') + L(`M${cx} ${y + 57}L${pt(cx, y + 57, 44, val)}`, '#151a2c', 2.8) + R(x + 2, y + 50, 64, 8, '#20180c') + rond(cx, y + 54, 6, 'url(#ch-acier)', fin)
      + F(`M${x + 6} ${y + 5}h30L${x + 8} ${y + 40}Z`, '#fff', 'opacity=".28"');
  }
  /* Une enceinte de studio : coffret laqué, flanc visible, tweeter, boomer à membrane. */
  function enceinte(x, y) {
    return G(x, y, ell(70, 190, 78, 7, '#02040a', 'opacity=".55"') + R(16, 180, 34, 10, '#0a0d18', 'rx="3"') + R(90, 180, 34, 10, '#0a0d18', 'rx="3"')
      + F('M20 10L2 22V172L20 182Z', '#10162a', E) + R(20, 4, 118, 178, 'url(#ch-coffret)', `rx="12" ${E}`) + L('M30 11H128', '#9fb4e0', 3, 'opacity=".6"')
      + rond(79, 44, 25, '#0a0d18', E) + rond(79, 44, 17, 'url(#ch-acier)') + rond(79, 44, 8, 'url(#ch-alu)') + rond(75, 40, 3, '#fff', 'opacity=".8"')
      + rond(79, 123, 50, 'url(#ch-alu)', E) + rond(79, 123, 44, '#0a0d18') + rond(79, 123, 38, 'url(#ch-cone)') + rond(79, 123, 27, 'none', 'stroke="#ffd98a" stroke-width="1.5" opacity=".35"') + rond(79, 123, 14, 'url(#ch-acier)', fin) + ell(73, 117, 5, 3.5, '#fff', 'opacity=".55"')
      + [[33, 85], [125, 85], [33, 170], [125, 170]].map(([a, b]) => rond(a, b, 3, '#8ea0bd')).join('') + rond(126, 20, 3.5, '#6ee49a'));
  }
  function mixage() {
    const mods = [['Haiku', '#6fe6f2', 0.76, 237], ['Sonnet', '#ffdf5e', 0.62, 268], ['Opus', '#ffa84a', 0.5, 284], ['Fable', '#f58ade', 0.69, 252]];
    let s = lueur('ch-lm', 205, 360, 196, 250, '#ffd59a', 0.2) + ell(204, 678, 184, 12, '#02040a', 'opacity=".6"')
      /* Le piètement. */
      + [[44, 1], [312, 1]].map(([x]) => F(`M${x} 622h34l8 62h-50Z`, 'url(#ch-acier)', E) + R(x - 16, 678, 66, 12, '#10162a', `rx="4" ${E}`)).join('') + R(70, 648, 250, 12, '#10162a', E)
      + enceinte(58, 40) + enceinte(236, 48)
      /* Le pont des vumètres. */
      + F('M58 230L40 244V350L58 344Z', '#3c1f14', E) + R(52, 232, 330, 112, 'url(#ch-bois)', `rx="10" ${E}`) + R(60, 240, 314, 98, 'url(#ch-plan)', `rx="6" ${fin}`) + L('M62 235H372', '#f0b884', 2.5, 'opacity=".7"')
      + mods.map(([, , , a], i) => vumetre(68 + i * 78, 258, a)).join('');
    /* Le flanc en bois, l'épaisseur de devant, le plan incliné. */
    s += F(pts([P(0, 0), P(0, 1), [12, 632], [40, 520], [58, 392]]), 'url(#ch-bois)', E) + F(pts([P(1, 0), [390, 350], [372, 590], P(1, 1)]), '#3c1f14', E)
      + quad(0, 0, 1, 1, 'url(#ch-plan)', E) + L(`M${P(0.012, 0.02)}L${P(0.012, 0.98)}`, '#a9bce6', 2, 'opacity=".4"');
    mods.forEach(([n, c, k], i) => {
      const u = 0.125 + i * 0.25;
      if (i) s += L(`M${P(i * 0.25, 0.04)}L${P(i * 0.25, 0.97)}`, '#05070f', 2.5) + L(`M${P(i * 0.25 + 0.006, 0.04)}L${P(i * 0.25 + 0.006, 0.97)}`, '#8ea0bd', 1, 'opacity=".5"');
      s += quad(u - 0.1, 0.035, u + 0.1, 0.065, c) + potard(u - 0.052, 0.17, '#d8403e', -2.3 + i * 0.4) + potard(u + 0.056, 0.17, '#c9d4ea', -1 - i * 0.5) + potard(u, 0.31, c, -2.6 + i * 0.75, 1.15)
        + fader(u, k, c);
      const [x, y] = P(u, 0.945);
      s += quad(u - 0.108, 0.9, u + 0.108, 0.99, n === 'Sonnet' ? '#ffe478' : '#f3ead4', fin) + T(x, y + 6.5, n, 19, '#161228');
    });
    return s + F(pts([P(0, 1), P(1, 1), [366, 606], [16, 606]]), '#0d1224', E) + R(8, 598, 366, 34, 'url(#ch-cuir)', `rx="16" ${E}`) + L('M24 606H356', '#ffd9b0', 2.5, 'opacity=".35"') + L('M26 623H354', '#e8b48a', 1.6, 'opacity=".5" stroke-dasharray="6 6"')
      + R(16, 632, 352, 18, 'url(#ch-bois)', `rx="5" ${E}`);
  }
  /* Le chronomètre p95 accroché au mur : la limite à tenir. */
  const chrono = (x, y, s = 1) => G(x, y, rond(8, 12, 104, '#000', 'opacity=".4"') + R(-14, -130, 28, 34, 'url(#ch-or)', `rx="6" ${E}`) + rond(0, -140, 18, 'none', 'stroke="url(#ch-or)" stroke-width="9"') + rond(0, 0, 104, 'url(#ch-or)', E) + rond(0, 0, 88, 'url(#ch-face)', E)
    + L(`M${pt(0, 0, 70, -30)}A70 70 0 0 1 ${pt(0, 0, 70, 90)}`, '#d8404e', 20, 'opacity=".85"') + fois(40, (i) => L(`M${pt(0, 0, i % 5 ? 79 : 72, i * 9)}L${pt(0, 0, 85, i * 9)}`, '#3a2c14', i % 5 ? 2 : 4))
    + T(0, -30, 'p95', 27, '#4a3716') + T(0, 52, '2 s', 34, '#a8202c') + L(`M0 0L${pt(0, 0, 68, -145)}`, '#151a2c', 7) + rond(0, 0, 10, '#151a2c'), s);
  function art() {
    /* La mousse acoustique : des carreaux à rainures, une fois en long, une fois en large, de part et d'autre de la vidéo. */
    const carreau = (x, y, k) => R(x, y, 76, 76, '#131d38', 'rx="5"') + fois(4, (i) => k % 2 ? R(x + 4 + i * 18, y + 3, 9, 70, '#2c3c66', 'rx="4"') + R(x + 13 + i * 18, y + 3, 5, 70, '#070c1a') : R(x + 3, y + 4 + i * 18, 70, 9, '#2c3c66', 'rx="4"') + R(x + 3, y + 13 + i * 18, 70, 5, '#070c1a'));
    const mousse = `<defs><pattern id="ch-mousse" width="160" height="160" patternUnits="userSpaceOnUse">${carreau(2, 2, 0) + carreau(82, 2, 1) + carreau(2, 82, 1) + carreau(82, 82, 0)}</pattern></defs>${R(0, 236, 1600, 404, 'url(#ch-mousse)')}`;
    const mur = R(0, 0, 1600, 640, 'url(#ch-mur)', 'opacity=".65"') + `<g opacity=".42">${mousse}</g>` + R(0, 226, 1600, 7, '#5a3420', 'opacity=".7"') + R(0, 226, 1600, 2, '#d29158', 'opacity=".45"');
    const support = R(190, 300, 20, 60, 'url(#ch-acier)', E);
    return ciel(defs + mur + lueur('ch-a', 1390, 400, 260, 250, '#ffc48a', 0.14) + lueur('ch-b', 170, 500, 330, 280, '#5f8fff', 0.16))
      + sol(R(0, 220, 1600, 40, '#1a2138') + R(0, 220, 1600, 5, '#c8932f') + lueur('ch-c', 800, 170, 300, 110, '#ffd27a', 0.3))
      + gauche(`<g class="ch-g">${G(28, 0, support + G(44, 146, cadran(), 0.82) + chrono(200, 250, 0.6))}</g>`) + droite(`<g class="ch-d">${mixage()}</g>`)
      + haut(G(2, -54, cadran(), 0.5) + G(196, -8, mixage(), 0.45));
  }
  DECORS['choix-modele-effort'] = { ...DECORS['choix-modele-effort'], art, fond: 'linear-gradient(#0a1022,#15213e 45%,#233358 75%,#0c1122)' };
})();
