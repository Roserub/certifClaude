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
    /* Le signe du bâtiment : la bibliothèque orange aux livres néon, l'échelle jaune, le lecteur en bleu qui tire un livre, l'étoile. Aux cotes de l'enseigne. */
    const NEON = ['#ffef4a', '#6ff4ff', '#ff86f4', '#ffd6a8', '#ffa23c', '#e4c8ff'];
    const enseigne = () => {
      const cadre = (d, c, e) => L(d, ENCRE, e + 9) + L(d, c, e);
      let t = lueur('rg-halo', 413, 660, 430, 600, '#ff9a4a', 0.25)
        + F('M708 226L762 258V1150H708Z', '#8a3050', ct(5)) + R(118, 216, 590, 940, '#ff7a40', `rx="14" ${ct(6)}`) + R(122, 220, 582, 932, 'none', 'stroke="#ffc85a" stroke-width="10" rx="12"') + R(105, 190, 616, 26, '#a04aa8', ct(4));
      [253, 400, 547, 694, 841].forEach((y) => {
        t += R(154, y, 518, 118, '#170a10');
        for (let i = 0; i < 12; i++) { const ht = 72 + h() * 38; t += R(163 + i * 42, y + 114 - ht, 34, ht, NEON[Math.floor(h() * 6)]); }
        t += R(148, y + 116, 530, 11, '#b04a58');
      });
      t += [[157, 79], [247, 65], [506, 64], [590, 78]].map(([x, l]) => R(x, 1004, l, 106, '#fff6bc', `rx="7" stroke="${ENCRE}" stroke-width="8"`)).join('') + R(352, 1004, 118, 152, '#fff6bc', `rx="6" stroke="${ENCRE}" stroke-width="8"`) + L('M411 1008V1154', ENCRE, 8)
        + cadre('M517 362L427 996', '#ffd93c', 13) + cadre('M587 362L497 996', '#ffd93c', 13) + [448, 658, 728, 798, 868, 938].map((y) => cadre(`M${517 - (y - 362) * 0.142} ${y}h70`, '#ffd93c', 9)).join('')
        + cadre('M490 598L402 524', '#6ff4ff', 20) + F('M462 650V615Q466 572 518 570Q572 572 575 615V650Z', '#6ff4ff', ct(8)) + rond(518, 538, 37, '#fff0c0', ct(9))
        + R(362, 468, 49, 86, '#ffef4a', `rx="4" ${ct(8)}`) + lueur('rg-liv', 386, 510, 70, 80, '#fff36a', 0.6)
        + rond(413, 146, 44, '#fff3a0', 'opacity=".2"') + F('M413 118l8 19 21 2-16 14 5 20-18-11-18 11 5-20-16-14 21-2Z', '#fff6c0')
        + R(92, 1152, 690, 28, B, `rx="10" ${ct(5)}`);
      return t;
    };
    /* (x, y) : la pointe de l'étoile. */
    const signe = (x, y, k) => G(x - 413 * k, y - 118 * k, enseigne(), k);
    const page = (x, y, a, s, n, d = -46) => G(x, y, R(-52, -68, 112, 144, '#021013', 'opacity=".35" rx="6"') + R(-56, -74, 112, 144, PA, `rx="6" ${ct(3)}`) + fois(7, (i) => (i === 2 || i === 3 ? R(-44, -54 + i * 16, 88, 14, '#ffe14a') : '') + R(-40, -50 + i * 16, 52 + ((i * 29 + x) % 30), 5, '#43665e', 'rx="2"'))
      + (n ? rond(d, -66, 19, OR, ct(2.500)) + T(d, -58, n, 23, '#3a1a08') : ''), s, a);
    const tiroir = (x, y) => R(x, y, 76, 48, BH, `rx="4" ${ct(2)}`) + R(x + 20, y + 9, 36, 14, '#f4e3bd', 'stroke="#c9902c" stroke-width="2.500"') + R(x + 28, y + 31, 20, 7, OR, `rx="3" ${ct(1.500)}`);
    const pupitre = '<ellipse cx="190" cy="662" rx="185" ry="16" fill="#010f12" opacity=".6"/>'
      + R(36, 472, 312, 178, B, `rx="8" ${ct(4)}`) + fois(3, (i) => fois(3, (j) => tiroir(54 + i * 100, 486 + j * 54))) + R(52, 648, 26, 16, B, ct()) + R(306, 648, 26, 16, B, ct())
      + '<path d="M200 60L40 452H372z" fill="#eaffc4" opacity=".13"/>' + F('M30 430L62 250H322L354 430z', BH, ct(4)) + R(20, 428, 344, 24, B, `rx="6" ${ct()}`) + R(8, 452, 368, 22, BH, `rx="6" ${ct()}`)
      + page(280, 352, 8, 0.86, 3, 46) + page(108, 352, -8, 0.86, 2) + page(194, 340, 0, 1.1, 1)
      + L('M356 430C396 300 372 110 252 70', OR, 11) + F('M166 92Q178 40 226 44T270 96z', '#2f8f74', ct(3)) + F('M174 92H262L252 104H184z', '#f0ffd0', ct(2)) + rond(228, 46, 9, OR, ct(2));
    /* Le fond : les voûtes de la salle de lecture. */
    const voutes = fois(9, (i) => { const x = i * 200 - 60; return F(`M${x} 660V330Q${x} 240 ${x + 80} 220Q${x + 160} 240 ${x + 160} 330V660Z`, '#06191d', 'opacity=".38"') + L(`M${x} 660V330Q${x} 240 ${x + 80} 220Q${x + 160} 240 ${x + 160} 330V660`, '#6fb6a6', 3, 'opacity=".2"'); });
    return ciel(defs + voutes)
      + sol(R(0, 190, 1600, 70, B) + R(0, 186, 1600, 7, '#d39a58') + fois(11, (i) => L(`M${i * 160} 194L${800 + (i * 160 - 800) * 1.35} 260`, '#2a140a', 2.500))
        + '<ellipse cx="800" cy="185" rx="300" ry="90" fill="url(#rg-l)"/>')
      + gauche(defs + `<g class="rg-c">${G(190 * 0.22, 664 * 0.22, pupitre, 0.78)}</g>`)
      + droite(defs + `<g class="rg-d">${signe(192, 60, 0.59)}</g>`)
      + haut(defs + signe(195, 4, 0.27));
  }
  DECORS.rag = { ...DECORS.rag, art, fond: 'linear-gradient(#061a20,#0c333b 44%,#1b4a44 72%,#0b1a17)' };
})();
