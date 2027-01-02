/* Changer sans casser : la gare de bifurcation au couchant. La voie v1 reste en service, la voie v2 s'en détache à l'aiguillage,
   et le grand levier au milieu ramène tout le monde sur v1. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="cg-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#cg-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('v1', ['#ff9a74', '#c4503c', '#6a2030'], 1, 0)}${lg('v2', ['#a8fbf4', '#2fb0bc', '#0f5060'], 1, 0)}${lg('ac', ['#f4f0ff', '#948ab0', '#443a60'], 1, 0)}${lg('bal', ['#8a5468', '#563044', '#2c1428'])}${lg('vit', ['#ffe9b0', '#ff9a5c'])}${lg('levier', ['#ff8a92', '#e0304c', '#7a0c2c'], 1, 0)}${lg('terre', ['#5a2c44', '#241022'])}${halo('cg-s', '#ffd28a', 0.75)}${halo('cg-g', '#5cf0a0', 0.8)}${halo('cg-a', '#ffc04a', 0.8)}</defs>`;
  const q = (P, t) => [0, 1].map((i) => (1 - t) ** 3 * P[0][i] + 3 * (1 - t) ** 2 * t * P[1][i] + 3 * (1 - t) * t * t * P[2][i] + t ** 3 * P[3][i]);
  /* Une voie en perspective le long d'une courbe de l'avant (t=0) vers l'horizon : demi-écartement de w0 à w1. */
  function voie(P, w0, w1, n) {
    const w = (t) => w0 + (w1 - w0) * (1 - (1 - t) ** 1.6), bord = (k) => fois(31, (i) => { const t = i / 30, [x, y] = q(P, t); return `${i ? 'L' : ''}${(x + k * w(t)).toFixed(1)} ${y.toFixed(1)}`; });
    let trav = '';
    for (let i = 0; i < n; i++) { const t = 1 - (1 - (i + 0.4) / n) ** 0.62, [x, y] = q(P, t), a = w(t) * 1.38, e = Math.max(2, w(t) * 0.17); trav += R(x - a, y - e / 2, 2 * a, e, '#6a3c2a', `rx="1.5" stroke="${ENCRE}" stroke-width="1.5"`) + R(x - a, y - e / 2, 2 * a, e * 0.3, '#d08a5c', 'opacity=".7"'); }
    return { trav, rails: [-1, 1].map((k) => L('M' + bord(k), ENCRE, 8) + L('M' + bord(k), U('ac'), 4.5)).join('') };
  }
  /* Une automotrice vue de face, pied en (0,0), large de 100. */
  const motrice = (mat, nom, feu) => `<ellipse cx="0" cy="2" rx="62" ry="8" fill="#150616" opacity=".55"/>` + [-30, 30].map((x) => R(x - 10, -14, 20, 16, '#231028', `rx="3" ${K}`)).join('')
    + R(-50, -128, 100, 116, U(mat), `rx="20" ${K}`) + F('M-42-118q42-20 84 0v8q-42-16-84 0z', '#fff3dc', 'opacity=".55"') + R(-40, -106, 37, 44, U('vit'), `rx="6" ${K}`) + R(3, -106, 37, 44, U('vit'), `rx="6" ${K}`) + L('M-33-99l14 0-14 20', '#fff', 3, 'opacity=".7"')
    + R(-27, -54, 54, 29, '#fff3dc', `rx="6" ${K}`) + T(0, -31, nom, 25, '#2a1048') + [-34, 34].map((x) => rond(x, -24, 14, `url(#cg-${feu})`) + rond(x, -24, 6, '#fff3c0', K)).join('') + R(-53, -17, 106, 10, '#2a1432', `rx="3" ${K}`) + L('M-14-130l14-14 14 14M-22-145h44', '#2a1432', 3.5);
  /* Le levier de retour : secteur cranté, bras, poignée ; la flèche montre le retour vers v1. */
  const levier = (x, y, s) => G(x, y, `<ellipse cx="4" cy="4" rx="66" ry="10" fill="#150616" opacity=".6"/>` + F('M-52 0l8-30h88l8 30z', U('ac'), K) + F('M-36-30a36 36 0 0 1 72 0z', '#3a2448', K) + fois(5, (i) => rond(-26 + i * 13, -34 - [0, 14, 20, 14, 0][i], 3, '#ffd98a'))
    + L('M0-28L-42-150', ENCRE, 19) + L('M0-28L-42-150', U('levier'), 13) + L('M-6-52L-36-140', '#ffc4c8', 3, 'opacity=".7"') + rond(-45, -158, 19, U('levier'), K) + rond(-51, -164, 5, '#ffe0e4') + rond(0, -28, 11, U('ac'), K) + rond(0, -28, 3.5, ENCRE)
    + L('M-28-184Q22-214 58-164', ENCRE, 13) + L('M-28-184Q22-214 58-164', '#fff3dc', 7) + F('M72-146l-32-14 30-20z', '#fff3dc', K), s);
  /* Le signe du bâtiment : la grue orange à flèche jaune, son contrepoids rose, l'échafaudage et le bloc cyan qu'on pose sans rien démonter. */
  function grue() {
    const neon = (d, c, e) => L(d, ENCRE, e + 5) + L(d, c, e);
    const bloc = (x, y, c) => R(x, y, 72, 62, c, `rx="5" ${K}`) + R(x + 6, y + 6, 60, 10, '#fff', 'rx="3" opacity=".35"');
    return `<ellipse cx="200" cy="692" rx="196" ry="8" fill="#150616" opacity=".6"/>`
      + R(292, 232, 38, 440, '#ff7a45', K) + fois(13, (i) => neon(`M296 ${662 - i * 33}l30-28`, '#ffe95a', 5))
      + neon('M44 232H386', '#ffe95a', 10) + neon('M62 228L308 160 376 228M308 160V232', '#ffe95a', 5) + rond(308, 158, 13, '#ff7a9c', K)
      + R(344, 240, 40, 58, '#ff96bc', `rx="5" ${K}`) + R(282, 250, 58, 62, '#fff8d8', `rx="9" ${K}`) + R(292, 260, 38, 26, '#6ad0e8', `rx="4" ${K}`)
      + neon('M122 232V322', '#fff3c0', 4) + L('M122 320L92 348M122 320l30 28', '#fff3c0', 3) + bloc(86, 346, '#8ffcff')
      + neon('M18 422V640M92 492V640M166 422V640M240 422V640', '#ffe95a', 7) + neon('M18 424H78M168 424H240M18 496H82M168 496H240M18 568H240', '#ffe95a', 5)
      + bloc(20, 572, '#ffa23c') + bloc(94, 502, '#ffa23c')
      + R(6, 640, 250, 18, '#a85ab8', `rx="3" ${K}`) + R(20, 658, 222, 34, '#c4708a', K) + fois(5, (i) => R(36 + i * 42, 664, 24, 20, '#ffe6a0', `rx="3" ${K}`))
      + R(270, 668, 82, 24, U('ac'), `rx="4" ${K}`);
  }
  function art() {
    const h = des(31);
    const css = '<style>@media(max-width:700px){.cg-v{display:none}}</style>';
    let ville = '';
    for (let x = -10; x < 1600;) { const l = 36 + h() * 56, t = 12 + h() * 78; if (x > 240 && x < 1300) { x += l + 3; continue; } ville += R(x, 590 - t, l, t + 60, '#6a3868', 'opacity=".55"'); if (h() > 0.55) ville += R(x + 9, 600 - t, 4, 6, '#ffd9a0', 'opacity=".8"'); x += l + 3; }
    const nuage = (x, y, s, o) => G(x, y, F('M0 20q60-12 90-10q30-16 66-8q30-2 52 8q40 0 72 10q-140 8-280 0z', '#f0a08a', `opacity="${o}"`), s);
    const fond = css + defs + etoiles(h, 40, 150) + '<g class="cg-v"><ellipse cx="1370" cy="550" rx="430" ry="240" fill="url(#cg-s)"/>' + nuage(1150, 190, 1.1, 0.4) + nuage(1330, 330, 0.9, 0.55) + '</g>' + ville;
    /* Sous la vidéo : la ligne qui traverse la plaine. */
    const ligne = R(0, 150, 1600, 110, U('terre')) + L('M0 151H1600', '#f0a070', 2, 'opacity=".6"') + R(0, 194, 1600, 30, U('bal')) + L('M0 194H1600M0 224H1600', '#a86a72', 2, 'opacity=".5"');
    /* La bifurcation : ballast, deux voies qui partagent le même départ, le levier dans la fourche. */
    const m = voie([[200, 690], [212, 560], [318, 520], [318, 250]], 96, 20, 17), b = voie([[200, 690], [188, 560], [70, 520], [70, 250]], 96, 20, 17);
    const signal = (x, y, c, coul) => R(x - 4, y, 8, 70, U('ac'), K) + rond(x, y - 6, 34, `url(#cg-${c})`) + R(x - 13, y - 20, 26, 30, '#231028', `rx="8" ${K}`) + rond(x, y - 5, 8, coul);
    const scene = F('M62 248H110L190 330 288 248h62L390 690H6Z', U('bal'), 'stroke="#8a4a58" stroke-width="2"') + b.trav + m.trav + b.rails + m.rails
      + signal(20, 196, 'a', '#ffc04a') + signal(378, 196, 'g', '#5cf0a0')
      + G(72, 300, motrice('v2', 'v2', 'a'), 0.92) + G(310, 332, motrice('v1', 'v1', 'g'), 1.2) + levier(202, 516, 0.92);
    const d = '<g class="cg-d">' + grue() + '</g>';
    const gare = G(20, 104, scene, 0.85);
    const tm = voie([[195, 300], [200, 235], [282, 180], [292, 104]], 66, 15, 11), tb = voie([[195, 300], [200, 220], [106, 190], [98, 104]], 66, 15, 11);
    const tel0 = '<ellipse cx="195" cy="120" rx="200" ry="130" fill="url(#cg-s)" opacity=".8"/>' + F('M76 104h44L192 150 270 104h44L292 292H98Z', U('bal')) + tb.trav + tm.trav + tb.rails + tm.rails + G(98, 134, motrice('v2', 'v2', 'a'), 0.7) + G(296, 140, motrice('v1', 'v1', 'g'), 0.8) + levier(200, 226, 0.58);
    const tel = G(0, 24, tel0, 0.66) + G(205, 4, grue(), 0.42);
    return ciel(fond) + sol(ligne) + gauche('<g class="cg-g">' + gare + '</g>') + droite(d) + haut(tel);
  }
  DECORS['changements'] = { ...DECORS['changements'], art, fond: 'linear-gradient(#1c1a46,#453062 34%,#95506c 58%,#e28a64 76%,#f2b474 84%,#3a1c34)' };
})();
