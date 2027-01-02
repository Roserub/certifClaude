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
    /* DANS la bibliothèque : un pan de rayonnages en chêne vu en biais, sa galerie à balustres, l'échelle roulante sur son rail de laiton, un livre éclairé à moitié tiré du rayon. */
    const CUIR = [['#a4584a', '#5a241e'], ['#3f7268', '#183832'], ['#a8843c', '#5a4018'], ['#5c568a', '#282448'], ['#86465c', '#401c30'], ['#46688a', '#1c304a'], ['#7c7a4c', '#3a3a20'], ['#b59a74', '#6a5234'], ['#6a4430', '#2e1c14']];
    const dosD = '<defs>' + CUIR.map(([a, b], i) => gr('c' + i, [b, a, a, b], 1)).join('') + gr('fond', ['#1c0d06', '#321a0c']) + gr('laiton', ['#fff0b8', '#c9932e', '#6a4410']) + halo('rg-liv', '#ffe9a0', 0.85) + halo('rg-lm', '#ffd890', 0.55) + '</defs>';
    const etageres = () => {
      const hz = 440, k = (x) => 0.8 + 0.2 * (x - 8) / 384;
      const Y = (x, y) => hz + (y - hz) * k(x);
      const q = (x0, x1, y0, y1, f, p = '') => F(`M${x0.toFixed(1)} ${Y(x0, y0).toFixed(1)}L${x1.toFixed(1)} ${Y(x1, y0).toFixed(1)}L${x1.toFixed(1)} ${Y(x1, y1).toFixed(1)}L${x0.toFixed(1)} ${Y(x0, y1).toFixed(1)}Z`, f, p);
      /* une rangée de reliures : nerfs, pièce de titre, filets dorés ; quelques livres penchés ou couchés */
      const rangee = (x0, x1, bas, ht) => {
        let t = '', x = x0, n = 0;
        while (x < x1 - 7) {
          const l = Math.min(x1 - x, (9 + h() * 13) * k(x)), a = ht * (0.7 + h() * 0.27), c = Math.floor(h() * CUIR.length);
          if (++n % 11 === 0 && x < x1 - 40) { for (let i = 0, y = bas; i < 3; i++) { const e = 10 + h() * 5; t += q(x + i * 2, x + 34 - i * 2, y - e, y, `url(#rg-c${(c + i * 3) % CUIR.length})`, ct(1)) + q(x + i * 2 + 3, x + i * 2 + 6, y - e, y, '#e9cf8a', 'opacity=".6"'); y -= e; } x += 36; continue; }
          t += q(x, x + l - 0.8, bas - a, bas, `url(#rg-c${c})`, ct(1));
          t += q(x + 1, x + l - 1.8, bas - a + 7, bas - a + 9.5, '#e9cf8a', 'opacity=".75"') + q(x + 1, x + l - 1.8, bas - 11, bas - 9, '#e9cf8a', 'opacity=".55"');
          if (l > 11 && n % 3) t += q(x + 1.5, x + l - 2.3, bas - a + 15, bas - a + 27, n % 2 ? '#3a1410' : '#e6d2a4', 'opacity=".85"');
          if (l > 13) for (const u of [0.55, 0.68]) t += q(x + 1, x + l - 1.8, bas - a * (1 - u) - 1, bas - a * (1 - u) + 1, '#000', 'opacity=".35"');
          x += l;
        }
        return t;
      };
      const tablette = (y) => q(8, 392, y, y + 12, BH, ct(1.800)) + q(8, 392, y, y + 2.500, '#f0b878', 'opacity=".75"') + q(22, 378, y + 12, y + 30, 'url(#rg-ombre)');
      let t = q(8, 392, 6, 690, 'url(#rg-fond)', ct(3));
      /* les rayons : au-dessus de la galerie, puis quatre grandes rangées */
      t += rangee(24, 376, 100, 74);
      const niveaux = [[238, 98], [342, 88], [446, 88], [550, 88]];
      for (const [bas, ht] of niveaux) t += rangee(24, 376, bas, ht) + tablette(bas);
      /* le soubassement à panneaux et tiroirs */
      t += q(8, 392, 562, 690, B, ct(3)) + q(8, 392, 562, 574, BH, ct(1.800));
      for (const x of [28, 148, 268]) t += q(x, x + 104, 590, 668, '#3a1e0f', ct(2)) + q(x + 8, x + 96, 598, 660, BH, ct(1.500)) + q(x + 40, x + 64, 622, 630, 'url(#rg-laiton)', ct(1));
      /* montants cannelés */
      for (const [x0, x1] of [[8, 26], [192, 208], [374, 392]]) t += q(x0, x1, 110, 690, BH, ct(2)) + q(x0 + 5, x0 + 7, 130, 550, '#2a140a', 'opacity=".7"') + q(x1 - 7, x1 - 5, 130, 550, '#2a140a', 'opacity=".7"') + q(x0 - 0, x1, 110, 126, 'url(#rg-laiton)', ct(1.500));
      /* la galerie : plancher mouluré, balustres tournés, main courante, corniche */
      t += q(8, 392, 100, 128, B, ct(2.500)) + q(8, 392, 100, 105, '#f0b878', 'opacity=".7"') + q(8, 392, 118, 121, 'url(#rg-laiton)') + q(8, 392, 128, 148, 'url(#rg-ombre)');
      for (let x = 18; x < 390; x += 26) { const s = k(x); t += G(x, Y(x, 100), F('M-3 0V-7Q-9-14-4-24Q-1-30-3-42H3Q1-30 4-24Q9-14 3-7V0Z', B, ct(1.500)) + L('M-2-9Q-5-15-2-22', '#f0b878', 1.200), s); }
      t += q(8, 392, 46, 58, BH, ct(2)) + q(8, 392, 46, 48.500, '#ffd9a0', 'opacity=".8"') + q(8, 392, 0, 22, B, ct(3)) + q(8, 392, 16, 22, 'url(#rg-laiton)', ct(1));
      /* le rail de laiton de l'échelle et ses pitons */
      t += L(`M10 ${Y(10, 166)}L390 ${Y(390, 166)}`, ENCRE, 9) + L(`M10 ${Y(10, 166)}L390 ${Y(390, 166)}`, '#d9a440', 5) + L(`M12 ${Y(12, 164)}L388 ${Y(388, 164)}`, '#fff0b8', 1.500);
      for (const x of [20, 200, 380]) t += rond(x, Y(x, 166), 5, 'url(#rg-laiton)', ct(1.500));
      return t;
    };
    /* Le livre que l'on a trouvé : à moitié sorti du rayon, éclairé. */
    const trouve = () => G(108, 338, '<ellipse cx="4" cy="-36" rx="86" ry="92" fill="url(#rg-liv)"/>'
      + F('M-16-70L-4-78L26-74L14-66Z', '#f8ecc8', ct(1.800)) + L('M-6-73L18-70M-9-71L15-68', '#b89c68', 1)
      + F('M14-66L26-74L24 4L12 18Z', '#d8c08c', ct(1.800)) + F('M-18-70L14-66L12 18L-20 10Z', '#c83a44', ct(2.500))
      + L('M-16-58L12-54M-18-2L11 6', '#ffe29a', 3.500) + F('M-12-44L8-41L7-18L-13-22Z', '#fff0c8', ct(1.200)) + L('M-9-36L4-34M-9-29L3-27', '#8a4020', 2)
      + L('M-16-66L-18 6', '#ff9a94', 2, 'opacity=".8"') + L('M-2 14L-2 44L4 38L9 45L8 17', '#ffe29a', 2));
    /* L'échelle roulante : crochets sur le rail, roulettes au sol. */
    const echelle = () => {
      const a = [262, 186], b = [216, 676], l0 = 46, l1 = 62;
      const pt = (t, c) => [a[0] + (b[0] - a[0]) * t + c * (l0 + (l1 - l0) * t), a[1] + (b[1] - a[1]) * t];
      const barre = (c) => { const [x0, y0] = pt(0, c), [x1, y1] = pt(1, c); return L(`M${x0} ${y0}L${x1} ${y1}`, ENCRE, 13) + L(`M${x0} ${y0}L${x1} ${y1}`, '#c98a4c', 8.500) + L(`M${x0 - 2} ${y0}L${x1 - 2} ${y1}`, '#ffd9a0', 2); };
      let t = '';
      for (const c of [0, 1]) { const [x0, y0] = pt(0, c), [x1, y1] = pt(1, c); t += L(`M${x0 + 16} ${y0 + 10}L${x1 + 20} ${y1}`, '#000', 11, 'opacity=".3"'); }
      for (let i = 1; i < 12; i++) { const [x0, y] = pt(i / 12, 0), [x1] = pt(i / 12, 1); t += R(x0, y - 4, x1 - x0, 9, B, `rx="2" ${ct(1.800)}`) + R(x0 + 3, y - 3, x1 - x0 - 6, 2, '#ffd9a0', 'opacity=".75"'); }
      t += barre(0) + barre(1);
      for (const c of [0, 1]) { const [x0, y0] = pt(0, c), [x1, y1] = pt(1, c); t += L(`M${x0} ${y0}q2-24 18-14q6 5 3 12`, ENCRE, 8) + L(`M${x0} ${y0}q2-24 18-14q6 5 3 12`, '#e6b248', 4) + rond(x1, y1 + 6, 10, 'url(#rg-laiton)', ct(2)) + rond(x1, y1 + 6, 3, ENCRE); }
      return t;
    };
    const grande = () => '<ellipse cx="205" cy="678" rx="196" ry="13" fill="#010f12" opacity=".6"/>' + dosD + etageres() + trouve() + echelle() + '<ellipse cx="150" cy="300" rx="190" ry="250" fill="url(#rg-lm)" opacity=".45"/>';
    const page = (x, y, a, s, n, d = -46) => G(x, y, R(-52, -68, 112, 144, '#021013', 'opacity=".35" rx="6"') + R(-56, -74, 112, 144, PA, `rx="6" ${ct(3)}`) + fois(7, (i) => (i === 2 || i === 3 ? R(-44, -54 + i * 16, 88, 14, '#ffe14a') : '') + R(-40, -50 + i * 16, 52 + ((i * 29 + x) % 30), 5, '#43665e', 'rx="2"'))
      + (n ? rond(d, -66, 19, OR, ct(2.500)) + T(d, -58, n, 23, '#3a1a08') : ''), s, a);
    const tiroir = (x, y) => R(x, y, 76, 48, BH, `rx="4" ${ct(2)}`) + R(x + 20, y + 9, 36, 14, '#f4e3bd', 'stroke="#c9902c" stroke-width="2.500"') + R(x + 28, y + 31, 20, 7, OR, `rx="3" ${ct(1.500)}`);
    const pupitre = '<ellipse cx="190" cy="662" rx="185" ry="16" fill="#010f12" opacity=".6"/>'
      + R(36, 472, 312, 178, B, `rx="8" ${ct(4)}`) + fois(3, (i) => fois(3, (j) => tiroir(54 + i * 100, 486 + j * 54))) + R(52, 648, 26, 16, B, ct()) + R(306, 648, 26, 16, B, ct())
      + '<path d="M200 60L40 452H372z" fill="#eaffc4" opacity=".13"/>' + F('M30 430L62 250H322L354 430z', BH, ct(4)) + R(20, 428, 344, 24, B, `rx="6" ${ct()}`) + R(8, 452, 368, 22, BH, `rx="6" ${ct()}`)
      + page(280, 352, 8, 0.86, 3, 46) + page(108, 352, -8, 0.86, 2) + page(194, 340, 0, 1.1, 1)
      + L('M356 430C396 300 372 110 252 70', OR, 11) + F('M166 92Q178 40 226 44T270 96z', '#2f8f74', ct(3)) + F('M174 92H262L252 104H184z', '#f0ffd0', ct(2)) + rond(228, 46, 9, OR, ct(2));
    /* Le fond : les travées de la salle de lecture, dans la pénombre, sous leurs arcs, et la galerie qui court tout du long. */
    const salle = (() => {
      const m = des(73), T_ = ['#5c3430', '#27473f', '#5c4a26', '#363458', '#4c2a3a', '#2a4054'];
      let t = '';
      for (let x = -20; x < 1620; x += 180) {
        t += F(`M${x + 14} 640V300Q${x + 14} 226 ${x + 90} 212Q${x + 166} 226 ${x + 166} 300V640Z`, '#0c1a18');
        for (let y = 330; y <= 610; y += 56) { for (let u = x + 20; u < x + 154;) { const l = 7 + m() * 10, a = 28 + m() * 18; t += R(u, y - a, l, a, T_[Math.floor(m() * 6)]) + R(u + 1, y - a + 5, l - 2, 2, '#c9a860', 'opacity=".5"'); u += l + 1.500; } t += R(x + 16, y, 148, 7, '#4a2a16'); }
        t += L(`M${x + 14} 640V300Q${x + 14} 226 ${x + 90} 212Q${x + 166} 226 ${x + 166} 300V640`, '#6a4426', 9) + R(x - 7, 292, 28, 348, '#33200f') + R(x - 2, 300, 4, 340, '#8a6236', 'opacity=".6"') + R(x - 12, 284, 38, 12, '#6a4426');
      }
      return `<g opacity=".5">${t}</g>` + R(0, 420, 1600, 220, 'url(#rg-ombre)', 'transform="rotate(180 800 530)" opacity=".5"');
    })();
    return ciel(defs + salle)
      + sol(R(0, 190, 1600, 70, B) + R(0, 186, 1600, 7, '#d39a58') + fois(11, (i) => L(`M${i * 160} 194L${800 + (i * 160 - 800) * 1.35} 260`, '#2a140a', 2.500))
        + '<ellipse cx="800" cy="185" rx="300" ry="90" fill="url(#rg-l)"/>')
      + gauche(defs + `<g class="rg-c">${G(128, 664 * 0.32, pupitre, 0.68)}</g>`)
      + droite(defs + `<g class="rg-d">${grande()}</g>`)
      + haut(defs + G(109, 0, grande(), 0.43));
  }
  DECORS.rag = { ...DECORS.rag, art, fond: 'linear-gradient(#061a20,#0c333b 44%,#1b4a44 72%,#0b1a17)' };
})();
