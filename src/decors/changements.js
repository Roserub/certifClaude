/* Changer sans casser : la gare de bifurcation au couchant. La voie v1 reste en service, la voie v2 s'en détache à l'aiguillage,
   et le grand levier au milieu ramène tout le monde sur v1. En face, le chantier : la grue pose la poutre v2 sur une charpente qui tient debout. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="cg-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#cg-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('v1', ['#ff9a74', '#c4503c', '#6a2030'], 1, 0)}${lg('v2', ['#a8fbf4', '#2fb0bc', '#0f5060'], 1, 0)}${lg('ac', ['#f4f0ff', '#948ab0', '#443a60'], 1, 0)}${lg('bal', ['#8a5468', '#563044', '#2c1428'])}${lg('vit', ['#ffe9b0', '#ff9a5c'])}${lg('levier', ['#ff8a92', '#e0304c', '#7a0c2c'], 1, 0)}${lg('terre', ['#5a2c44', '#241022'])}${lg('gj', ['#ffe08a', '#e8a032', '#8a4a1c'], 1, 0)}${lg('fer', ['#d8808a', '#8a3c50', '#42182c'])}${lg('ferv', ['#42182c', '#a85060', '#5a2438'], 1, 0)}${lg('bet', ['#c8c0d8', '#7a6e94', '#433a5e'])}${lg('pl', ['#c8864e', '#8a4e30', '#4a2418'])}${lg('vc', ['#d8f4ff', '#4a7a9c'])}${halo('cg-l', '#ffd080', 0.7)}${halo('cg-s', '#ffd28a', 0.75)}${halo('cg-g', '#5cf0a0', 0.8)}${halo('cg-a', '#ffc04a', 0.8)}</defs>`;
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
  /* Le chantier au crépuscule : grue en treillis (flèche dans le cadre), poutre au crochet, charpente, échafaudage, palissade, lampes. */
  /* Une membrure en treillis : deux profilés et leurs diagonales, de a à b, larges de w. */
  function treillis(x0, y0, x1, y1, w, n, vertical) {
    const d = vertical ? [w, 0] : [0, w], pt = (t, k) => `${(x0 + (x1 - x0) * t + d[0] * k).toFixed(1)} ${(y0 + (y1 - y0) * t + d[1] * k).toFixed(1)}`;
    const diag = 'M' + fois(n + 1, (i) => `${i ? 'L' : ''}${pt(i / n, i % 2)}`), bords = `M${pt(0, 0)}L${pt(1, 0)}M${pt(0, 1)}L${pt(1, 1)}`;
    return L(diag, ENCRE, 6) + L(diag, '#d8902c', 3) + L(bords, ENCRE, 9) + L(bords, '#f2b440', 5) + L(`M${pt(0, 0)}L${pt(1, 0)}`, '#fff0b0', 1.5);
  }
  const lampe = (x, y, c = '#ffd27a') => rond(x, y, 30, 'url(#cg-l)') + F(`M${x - 9} ${y - 5}q9-11 18 0z`, '#3a2040', K) + rond(x, y + 1, 6, c, K) + rond(x - 2, y - 1, 2, '#fff8e0');
  const cable = (d, e = 2.6) => L(d, ENCRE, e + 2) + L(d, '#cfc4e0', e * 0.6);
  /* Une poutre en I vue de trois quarts. */
  const ipn = (x, y, l) => F(`M${x} ${y}l12-9h${l}l-12 9z`, '#e89aa0', K) + R(x, y, l, 8, U('fer'), K) + R(x + 3, y + 8, l - 6, 20, '#6a2a40', K) + R(x, y + 28, l, 8, U('fer'), K) + F(`M${x + l} ${y}l12-9v36l-12 9z`, '#3a1426', K)
    + L(`M${x + 3} ${y + 2}h${l - 6}`, '#ffc8b8', 1.5) + [10, 22, l - 22, l - 10].map((a) => rond(x + a, y + 18, 2.4, '#e8a8a8')).join('');
  function grue() {
    const sol0 = `<ellipse cx="200" cy="684" rx="194" ry="9" fill="#150616" opacity=".6"/>`;
    /* La grue : massif de béton, mât, couronne, cabine, flèche, contre-flèche et ses blocs, haubans. */
    const g = F('M286 668h82l8 20h-98z', U('bet'), K) + treillis(308, 668, 308, 126, 38, 17, true)
      + cable('M327 48L70 106M327 48L190 106M327 48L380 106', 3) + treillis(318, 126, 324, 50, 18, 3, true)
      + treillis(22, 106, 308, 106, 22, 15) + treillis(346, 106, 386, 106, 22, 2) + F('M22 106l-12 22h14z', '#f2b440', K)
      + [350, 369].map((x) => R(x, 128, 18, 40, U('bet'), `rx="2" ${K}`)).join('')
      + R(298, 128, 58, 12, U('gj'), `rx="3" ${K}`) + F('M262 140h46v46h-34l-12-16z', U('gj'), K) + F('M268 147h32v24h-24l-8-10z', U('vc'), K) + L('M274 166l12-16', '#fff', 2.5, 'opacity=".7"')
      + rond(327, 44, 18, 'url(#cg-a)') + rond(327, 44, 5, '#ff6a5c', K);
    /* Le chariot, le câble, le crochet, les élingues et la poutre qui descend se poser. */
    const crochet = R(104, 128, 44, 13, '#3a2448', `rx="3" ${K}`) + rond(113, 143, 5, U('ac'), K) + rond(139, 143, 5, U('ac'), K) + cable('M122 146V262M130 146V262', 2.4)
      + R(110, 260, 32, 30, U('gj'), `rx="8" ${K}`) + L('M113 268l10-6M113 282l24-16M128 288l11-8', '#3a2030', 5) + L('M126 290v12q0 12-11 10', ENCRE, 9) + L('M126 290v12q0 12-11 10', '#d8d0e8', 4.5)
      + cable('M122 310L62 364M122 310L190 364') + ipn(32, 364, 180) + T(122, 389, 'v2', 22, '#fff0d8');
    /* La charpente en place : trois poteaux, deux planchers, et la place libre au sommet. */
    const poteau = (x, y) => R(x - 8, y, 16, 668 - y, U('ferv'), K) + R(x - 13, y - 5, 26, 8, U('fer'), K) + rond(x - 3, y + 10, 2.2, '#f0b0b0') + rond(x + 3, y + 10, 2.2, '#f0b0b0') + L(`M${x - 2} ${y + 20}V660`, '#e09098', 1.5, 'opacity=".5"');
    const charpente = L('M52 522L122 620M122 522L52 620M122 522L196 620M196 522L122 620', '#5a2438', 4) + poteau(48, 430) + poteau(200, 430) + poteau(124, 506) + ipn(38, 506, 168) + ipn(38, 606, 168);
    /* L'échafaudage de droite : tubes, planches, croisillons, échelle. */
    const tube = (d, e = 4) => L(d, ENCRE, e + 3) + L(d, '#b8aed0', e) + L(d, '#fff', 1, 'opacity=".45"');
    const echaf = tube('M218 420V670M286 420V670') + tube('M218 500L286 580M286 500L218 580M218 580L286 660M286 580L218 660', 2.2) + tube('M218 424H286', 2.6) + [468, 580].map((y) => R(210, y, 86, 11, U('pl'), `rx="2" ${K}`) + L(`M213 ${y + 2}h78`, '#f0b878', 1.5)).join('')
      + tube('M238 468V668M262 468V668', 2.4) + fois(9, (i) => tube(`M238 ${482 + i * 21}H262`, 2)) + lampe(218, 410);
    /* La palissade de chantier devant, ses lanternes. */
    const pal = fois(13, (i) => { const x = 10 + i * 21.4, y = 622 + [3, 0, 5, 1, 4, 2, 0, 5, 1, 3, 0, 4, 2][i]; return F(`M${x} 680V${y}l10-6 10 6V680z`, U('pl'), K) + L(`M${x + 3} ${y + 2}V676`, '#e8a870', 1.4, 'opacity=".6"') + L(`M${x + 13} ${y + 12}q-3 20 1 38`, '#4a2418', 1.4); })
      + R(10, 640, 277, 12, '#f2b440', `rx="2" ${K}`) + fois(11, (i) => F(`M${20 + i * 24} 641h11l-7 10h-11z`, '#2a1432')) + [22, 278].map((x) => lampe(x, 606, '#ffb03c') + R(x - 3, 612, 6, 12, '#3a2040')).join('');
    return sol0 + g + charpente + echaf + crochet + pal;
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
    const gare = G(46, 104, scene, 0.85);
    const tm = voie([[195, 300], [200, 235], [282, 180], [292, 104]], 66, 15, 11), tb = voie([[195, 300], [200, 220], [106, 190], [98, 104]], 66, 15, 11);
    const tel0 = '<ellipse cx="195" cy="120" rx="200" ry="130" fill="url(#cg-s)" opacity=".8"/>' + F('M76 104h44L192 150 270 104h44L292 292H98Z', U('bal')) + tb.trav + tm.trav + tb.rails + tm.rails + G(98, 134, motrice('v2', 'v2', 'a'), 0.7) + G(296, 140, motrice('v1', 'v1', 'g'), 0.8) + levier(200, 226, 0.58);
    const tel = G(-8, 24, tel0, 0.66) + G(210, 4, grue(), 0.42);
    return ciel(fond) + sol(ligne) + gauche('<g class="cg-g">' + gare + '</g>') + droite(d) + haut(tel);
  }
  DECORS['changements'] = { ...DECORS['changements'], art, fond: 'linear-gradient(#1c1a46,#453062 34%,#95506c 58%,#e28a64 76%,#f2b474 84%,#3a1c34)' };
})();
