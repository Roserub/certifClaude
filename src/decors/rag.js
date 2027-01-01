(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const gr = (id, c, h) => `<linearGradient id="rg-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const B = 'url(#rg-bois)', BH = 'url(#rg-boisH)', OR = 'url(#rg-or)', PA = 'url(#rg-pap)';
  const COUL = ['#a5483a', '#2c7268', '#b88428', '#4f4686', '#87365a', '#356080', '#6b7a3a'];
  function art() {
    const h = des(419);
    const defs = '<defs>' + gr('bois', ['#a05f34', '#3a1e0f']) + gr('boisH', ['#5a2f17', '#c4824a', '#8a4c28', '#3f1f0e'], 1) + gr('or', ['#7a4e12', '#ffe29a', '#c9902c', '#6a420e'], 1)
      + gr('pap', ['#fffdf2', '#d7e6d4']) + gr('dos', ['rgba(255,255,255,.34)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.42)'], 1) + gr('ombre', ['rgba(0,0,0,.65)', 'rgba(0,0,0,0)'])
      + halo('rg-l', '#e4ffb0', 0.7) + '</defs>';
    const dos = (u, y, w, t, c) => R(u, y - t, w, t, c, ct(1.200)) + R(u, y - t, w, t, 'url(#rg-dos)') + R(u + 1.500, y - t + 8, w - 3, 3, '#f4e3bd', 'opacity=".8"') + R(u + 1.500, y - 14, w - 3, 3, '#f4e3bd', 'opacity=".55"');
    /* Une travée ; « n » : le passage que la recherche fait sortir. */
    const rayon = (x, y, l, ht, n, ou) => { let s = '', u = x + 3, i = 0; while (u < x + l - 12) { let w = 10 + h() * 10; w = Math.min(w, x + l - 3 - u); const t = ht * (0.66 + h() * 0.3);
      if (n && i === ou) { w = 26; s += lueur('rg-h' + n, u + 13, y - ht / 2, 44, ht * 0.8, '#fff0a0', 0.75) + R(u, y - ht + 2, w, ht - 8, '#ffd75e', ct(2)) + R(u, y - ht + 2, w, ht - 8, 'url(#rg-dos)') + rond(u + 13, y - ht / 2 - 2, 11, '#fff6d8', ct(1.500)) + T(u + 13, y - ht / 2 + 4, n, 17, '#3a1a08'); }
      else s += dos(u, y, w, t, COUL[Math.floor(h() * 7)]);
      u += w + 1; i++; } return s; };
    /* La grande bibliothèque : base en (x,y) = coin haut gauche, posée à y + ht. */
    const meuble = (l, n, e, tires) => {
      const ht = n * e + 110, W = l;
      let s = `<ellipse cx="${W / 2 + 10}" cy="${ht}" rx="${W * 0.62}" ry="15" fill="#010f12" opacity=".65"/>`
        + F(`M${W} 34l18 12V${ht - 6}l-18 6Z`, '#2a140a', ct()) + R(0, 30, W, ht - 30, B, ct(3)) + R(18, 56, W - 36, n * e, '#190b06', ct(2));
      for (let i = 0; i < n; i++) { const y = 56 + (i + 1) * e; s += rayon(20, y - 10, W - 40, e - 18, tires[i] || 0, [0, 3, 0, 5, 0, 2, 0][i]) + R(18, y - e, W - 36, 16, 'url(#rg-ombre)') + R(14, y - 10, W - 28, 12, BH, ct(1.800)) + L(`M18 ${y - 8}H${W - 18}`, '#f0b878', 1.500, 'opacity=".7"'); }
      return s + R(2, 40, 18, ht - 56, BH, ct(2)) + R(W - 20, 40, 18, ht - 56, BH, ct(2))
        + R(-12, 20, W + 24, 20, BH, `rx="3" ${ct(3)}`) + F(`M-4 20Q${W / 2} -38 ${W + 4} 20Z`, B, ct(3)) + L(`M26 12Q${W / 2} -22 ${W - 26} 12`, OR, 3) + rond(W / 2, 0, 10, OR, ct(2))
        + R(-8, ht - 52, W + 16, 52, B, ct(3)) + R(-12, ht - 58, W + 24, 10, BH, ct(2)) + fois(3, (i) => { const x = 10 + i * (W - 20) / 3, w = (W - 20) / 3 - 10; return R(x + 5, ht - 40, w, 30, '#2a140a', `rx="3" ${ct(1.500)}`) + R(x + 5 + w / 2 - 12, ht - 28, 24, 6, OR, 'rx="3"'); });
    };
    /* L'échelle de bibliothèque : deux montants épais, des barreaux, des roulettes sur son rail. */
    const echelle = (x0, y0, x1, y1) => {
      const p = (t, d) => [x0 + (x1 - x0) * t + d, y0 + (y1 - y0) * t];
      const montant = (d) => L(`M${x0 + d} ${y0}L${x1 + d} ${y1}`, ENCRE, 15) + L(`M${x0 + d} ${y0}L${x1 + d} ${y1}`, '#d59a54', 10) + L(`M${x0 + d - 2} ${y0}L${x1 + d - 2} ${y1}`, '#ffd9a0', 2.500);
      let s = L(`M${x0 + 16} ${y0 + 8}L${x1 + 16} ${y1 + 4}`, '#000', 14, 'opacity=".3"') + L(`M${x0 + 72} ${y0 + 8}L${x1 + 72} ${y1 + 4}`, '#000', 14, 'opacity=".3"');
      for (let i = 1; i < 14; i++) { const [a, b] = p(i / 14, 0); s += R(a, b - 4, 56, 10, '#a8672f', `rx="3" ${ct(1.800)}`) + R(a + 2, b - 3, 52, 2.500, '#ffd9a0', 'opacity=".7"'); }
      return s + montant(0) + montant(56) + [0, 56].map((d) => L(`M${x0 + d} ${y0}q-2-22 16-18`, '#e6b248', 6) + rond(x1 + d, y1 + 8, 10, OR, ct(2)) + rond(x1 + d, y1 + 8, 3, ENCRE)).join('');
    };
    const grande = () => G(18, -330, meuble(346, 7, 124, [0, 1, 0, 2, 0, 3, 0])) + L('M14-150H376', ENCRE, 11) + L('M14-150H376', '#e6b248', 6) + echelle(262, -150, 218, 632);
    const page = (x, y, a, s, n, d = -46) => G(x, y, R(-52, -68, 112, 144, '#021013', 'opacity=".35" rx="6"') + R(-56, -74, 112, 144, PA, `rx="6" ${ct(3)}`) + fois(7, (i) => (i === 2 || i === 3 ? R(-44, -54 + i * 16, 88, 14, '#ffe14a') : '') + R(-40, -50 + i * 16, 52 + ((i * 29 + x) % 30), 5, '#43665e', 'rx="2"'))
      + (n ? rond(d, -66, 19, OR, ct(2.500)) + T(d, -58, n, 23, '#3a1a08') : ''), s, a);
    const tiroir = (x, y) => R(x, y, 76, 48, BH, `rx="4" ${ct(2)}`) + R(x + 20, y + 9, 36, 14, '#f4e3bd', 'stroke="#c9902c" stroke-width="2.500"') + R(x + 28, y + 31, 20, 7, OR, `rx="3" ${ct(1.500)}`);
    const pupitre = '<ellipse cx="190" cy="662" rx="185" ry="16" fill="#010f12" opacity=".6"/>'
      + R(36, 472, 312, 178, B, `rx="8" ${ct(4)}`) + fois(3, (i) => fois(3, (j) => tiroir(54 + i * 100, 486 + j * 54))) + R(52, 648, 26, 16, B, ct()) + R(306, 648, 26, 16, B, ct())
      + '<path d="M200 60L40 452H372z" fill="#eaffc4" opacity=".13"/>' + F('M30 430L62 250H322L354 430z', BH, ct(4)) + R(20, 428, 344, 24, B, `rx="6" ${ct()}`) + R(8, 452, 368, 22, BH, `rx="6" ${ct()}`)
      + page(280, 352, 8, 0.86, 3, 46) + page(108, 352, -8, 0.86, 2) + page(194, 340, 0, 1.1, 1)
      + L('M356 430C396 300 372 110 252 70', OR, 11) + F('M166 92Q178 40 226 44T270 96z', '#2f8f74', ct(3)) + F('M174 92H262L252 104H184z', '#f0ffd0', ct(2)) + rond(228, 46, 9, OR, ct(2));
    const livre = (x, y, w, c) => R(x, y, w, 20, c, `rx="3" ${ct(2)}`) + R(x, y, w, 10, '#fff', 'opacity=".12"') + R(x + w - 14, y + 3, 10, 14, '#f4e3bd') + R(x + 14, y, 6, 20, '#ffe29a', 'opacity=".8"');
    const piles = [[440, 5], [536, 3]].map(([x, n]) => fois(n, (i) => livre(x + h() * 10, 184 - i * 21, 80 + h() * 14, COUL[Math.floor(h() * 7)]))).join('');
    const loupe = G(800, 124, '<ellipse cx="0" cy="84" rx="90" ry="9" fill="#010f12" opacity=".5"/>' + L('M40 40L84 78', ENCRE, 26) + L('M40 40L84 78', OR, 18) + rond(0, 0, 58, '#bff4e8', 'fill-opacity=".18"') + page(0, 6, -6, 0.55, 0) + rond(0, 0, 58, 'none', `stroke="${ENCRE}" stroke-width="17"`) + rond(0, 0, 58, 'none', 'stroke="#e6b248" stroke-width="11"') + L('M-38-13A42 42 0 0 1-11-39', '#fff', 6));
    const fleche = (x) => G(x, 136, F('M-30-8H2v-13L30 0 2 21V8h-32z', '#ffd75e', ct()));
    /* Le fond : les voûtes de la salle de lecture, une fenêtre de lune. */
    const voutes = fois(9, (i) => { const x = i * 200 - 60; return F(`M${x} 660V330Q${x} 240 ${x + 80} 220Q${x + 160} 240 ${x + 160} 330V660Z`, '#06191d', 'opacity=".38"') + L(`M${x} 660V330Q${x} 240 ${x + 80} 220Q${x + 160} 240 ${x + 160} 330V660`, '#6fb6a6', 3, 'opacity=".2"'); });
    const css = '<style>.d-d{overflow:visible}@media(max-width:1500px){.rg-d{transform:scale(.52);transform-origin:400px 700px}.rg-c{transform:scale(.52);transform-origin:0px 700px}}@media(max-width:700px){.rg-s{transform:translate(181px,45px) scale(.75)}}</style>';
    return ciel(defs + voutes)
      + sol(css + R(0, 190, 1600, 70, B) + R(0, 186, 1600, 7, '#d39a58') + fois(11, (i) => L(`M${i * 160} 194L${800 + (i * 160 - 800) * 1.35} 260`, '#2a140a', 2.500))
        + '<ellipse cx="800" cy="185" rx="300" ry="90" fill="url(#rg-l)"/>' + `<g class="rg-s">${piles}${fleche(672)}${loupe}${fleche(916)}${page(1000, 136, -7, 0.68, 1)}${page(1076, 142, 2, 0.68, 2)}${page(1150, 148, 10, 0.68, 3)}</g>`)
      + gauche(css + `<g class="rg-c">${pupitre}</g>`)
      + droite(css + defs + `<g class="rg-d">${grande()}</g>`)
      + haut(G(72, 40, meuble(246, 2, 72, [1, 2]), 0.95) + G(194, 82, echelle(0, 0, -30, 188), 0.95));
  }
  DECORS.rag = { ...DECORS.rag, art, fond: 'linear-gradient(#061a20,#0c333b 44%,#1b4a44 72%,#0b1a17)' };
})();
