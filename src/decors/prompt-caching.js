/* Prompt caching : la réserve froide. Le préfixe (tools, system, docs) est gardé au froid ; seule la question, tiède, change. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  /* Les reliures, en tons sourds. */
  const B = [['#7a2f38', '#4c1a24'], ['#2f5a55', '#193634'], ['#34496e', '#1c2a46'], ['#8a6a34', '#53401e'], ['#5b3a5e', '#382340'], ['#6d5a4a', '#43362c']];
  const defs = `<defs>${lg('pc-v1', ['#5fd6e6', '#1d7fa6', '#0e4566'])}${lg('pc-v2', ['#7fb4ff', '#3a63c0', '#1f2f72'])}${lg('pc-v3', ['#c3a6ff', '#7650c4', '#3b2478'])}${lg('pc-pap', ['#f4fbff', '#c3d8e6', '#8aa7bd'], 1, 0)}${lg('pc-pierre', ['#7c93b8', '#3c4d72', '#1b2442'])}${lg('pc-or', ['#fff0b8', '#d9a441', '#7a4c12'], 1, 0)}${lg('pc-amb', ['#fff1c6', '#ffc861', '#e07f2a'])}${lg('pc-givre', ['#ffffff', '#bfefff'])}${lg('pc-niche', ['#0a1c3a', '#16406a'])}${lg('pc-bois', ['#6e4027', '#442417', '#27130d'])}${lg('pc-mont', ['#7a4a2c', '#4a281a', '#231009'], 1, 0)}${lg('pc-fond', ['#0c0608', '#24130f'])}${B.map((c, i) => lg('pc-r' + i, [c[1], c[0], c[1]], 1, 0)).join('')}</defs>`;
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#020712" opacity=".5"/>`;
  const givre = (x, y, l, g) => { const h = des(g); let d = `M${x} ${y}h${l}v5`; for (let a = l; a > 12; a -= 22) { const p = 5 + h() * 18; d += `L${x + a - 7} ${y + 6}L${x + a - 11} ${y + 6 + p}L${x + a - 15} ${y + 5}L${x + a - 22} ${y + 8}`; } return F(d + `L${x} ${y + 5}Z`, 'url(#pc-givre)', 'opacity=".95"'); };
  /* Un volume relié, dos de face, tranche et dessus visibles. */
  const tome = (x, y, l, grad, nom, g) => F(`M${x} ${y}l26-22H${x + l + 26}L${x + l} ${y}Z`, '#d8f3ff', 'opacity=".9"') + F(`M${x + l} ${y}l26-22V${y + 66}L${x + l} ${y + 90}Z`, 'url(#pc-pap)')
    + L(`M${x + l + 7} ${y + 2}v78M${x + l + 14} ${y - 4}v78M${x + l + 20} ${y - 10}v78`, '#6f8da6', 1.4) + R(x, y, l, 90, `url(#${grad})`, 'rx="6" stroke="#061026" stroke-width="3"')
    + [20, 34].map((dx) => R(x + dx, y + 2, 7, 86, 'url(#pc-or)') + R(x + l - dx - 7, y + 2, 7, 86, 'url(#pc-or)')).join('') + L(`M${x + 8} ${y + 7}H${x + l - 8}`, '#fff', 3, 'opacity=".4"')
    + R(x + l / 2 - 74, y + 22, 148, 48, '#081a34', 'rx="8" stroke="#e8c36a" stroke-width="3"') + T(x + l / 2, y + 57, nom, 33, '#f3fbff') + givre(x, y - 1, l, g);
  function pile() {
    return ombre(195, 662, 187, 14) + R(4, 628, 372, 30, 'url(#pc-pierre)', 'rx="5" stroke="#061026" stroke-width="3"') + F('M4 628l26-18H402L376 628Z', '#9fb6da')
      + tome(14, 536, 338, 'pc-v1', 'tools', 3) + tome(30, 445, 306, 'pc-v2', 'system', 5) + tome(46, 354, 274, 'pc-v3', 'docs', 8)
      /* le breakpoint : le fermoir de laiton qui marque la fin du préfixe gardé */
      + R(18, 320, 344, 15, 'url(#pc-or)', 'rx="7" stroke="#061026" stroke-width="3"') + rond(362, 327, 17, '#d2364c', 'stroke="#fff0b8" stroke-width="5"') + rond(357, 322, 4, '#fff', 'opacity=".8"')
      /* au-dessus : la question, tiède, différente à chaque requête */
      + lueur('pc-q' + 1, 180, 290, 150, 68, '#ffb347', 0.55) + G(74, 238, F('M0 8Q100-6 212 4L206 76Q100 66 6 78Z', 'url(#pc-amb)', 'stroke="#5a2a08" stroke-width="3"') + T(104, 50, 'question ?', 31, '#4a1e06'), 1, -2);
  }
  const sablier = (x, y, s, txt, k) => G(x, y, ombre(0, 118, 70) + R(-56, -108, 112, 18, 'url(#pc-or)', 'rx="6"') + R(-56, 94, 112, 18, 'url(#pc-or)', 'rx="6"') + L('M-48-92V96M48-92V96', 'url(#pc-or)', 9)
    + F('M-38-90H38C38-38 7-18 7 2S38 42 38 94H-38C-38 42-7 22-7 2S-38-38-38-90Z', '#a9e6ff', 'opacity=".2" stroke="#d9f6ff" stroke-width="2"')
    + F(`M${-32 + k * 20} ${-66 + k * 40}H${32 - k * 20}Q14-14 3-4h-6Q-14-14 ${-32 + k * 20} ${-66 + k * 40}Z`, 'url(#pc-amb)') + L('M0 0V78', '#ffc861', 3) + F('M-36 92Q0 34 36 92Z', 'url(#pc-amb)')
    + L('M-29-82C-29-46-10-22-8-10', '#fff', 5, 'opacity=".55"') + (txt ? R(-46, 124, 92, 36, '#081a34', 'rx="8" stroke="#e8c36a" stroke-width="3"') + T(0, 150, txt, 26, '#fff0c4') : ''), s);
  /* La réserve : un rayonnage de bois sombre, une niche-console pour les pièces, les deux sabliers sur la corniche. Posé sur y 690. */
  function biblio() {
    const h = des(31);
    const reliure = (x, y, l, ht, k, penche = 0) => G(x, y, R(0, -ht, l, ht, `url(#pc-r${k})`, `rx="2" stroke="${ENCRE2}" stroke-width="2"`) + R(1, -ht + 9, l - 2, 3, '#d9b466') + R(1, -ht + 14, l - 2, 1.5, '#d9b466') + R(1, -14, l - 2, 3, '#d9b466') + (l > 17 ? R(3, -ht * 0.66, l - 6, 17, '#e6d3a6', 'rx="2" opacity=".85"') : '') + R(3, -ht + 3, 2, ht - 8, '#fff', 'opacity=".18"'), 1, penche);
    const rang = (y, x0, x1) => { let s = '', x = x0; while (x < x1 - 14) { const l = Math.min(x1 - x, 15 + Math.floor(h() * 12)), ht = 66 + Math.floor(h() * 24); s += reliure(x, y, l, ht, Math.floor(h() * 6)); x += l + 1; } return s; };
    const planche = (y) => R(44, y, 312, 14, 'url(#pc-bois)', E) + L(`M48 ${y + 3}H352`, '#c98a52', 2, 'opacity=".75"') + R(46, y + 14, 308, 10, '#05030a', 'opacity=".45"');
    const pile = (x, n) => ombre(x + 5, 528, 44, 7) + fois(n, (i) => { const y = 526 - i * 15, dx = [0, 2, -1, 1][i % 4]; return F(`M${x - 34 + dx} ${y - 12}v12a34 9 0 0 0 68 0v-12z`, 'url(#pc-or)', 'stroke="#3c2204" stroke-width="2"') + L(fois(9, (k) => `M${x - 28 + dx + k * 7} ${y - 3 + (4 - Math.abs(4 - k)) * 1.1}v7`), '#7a4c12', 1.3) + `<ellipse cx="${x + dx}" cy="${y - 12}" rx="34" ry="9" fill="#f6d578" stroke="#3c2204" stroke-width="2"/><ellipse cx="${x + dx}" cy="${y - 12}" rx="24" ry="5.5" fill="none" stroke="#b9852b" stroke-width="1.8"/>` + L(`M${x - 26 + dx} ${y - 15}q8-5 20-5`, '#fffbe0', 2); });
    const tiroir = (x, mot, val) => R(x, 568, 142, 92, 'url(#pc-bois)', `rx="5" ${E}`) + R(x + 8, 576, 126, 76, 'none', 'rx="3" stroke="#a86c3e" stroke-width="2" opacity=".6"') + R(x + 22, 584, 98, 60, 'url(#pc-or)', `rx="6" ${E}`) + R(x + 27, 589, 88, 50, '#f3e4bb', 'rx="3"') + T(x + 71, 608, mot, 19, '#4a2a08') + T(x + 71, 634, val, 27, '#2a1604') + rond(x + 13, 614, 3, '#d9a441') + rond(x + 129, 614, 3, '#d9a441');
    return ombre(200, 690, 196, 11)
      /* la caisse, la corniche, le socle */
      + R(30, 174, 340, 500, 'url(#pc-mont)', E) + R(46, 190, 308, 338, 'url(#pc-fond)', E)
      + F('M16 152H384L376 166H370V184H30V166H24Z', 'url(#pc-bois)', E) + L('M22 156H378', '#c98a52', 2.5) + R(34, 184, 332, 9, '#2c150d', E) + L(fois(27, (i) => `M${42 + i * 12} 186v5`), '#a86c3e', 3, 'opacity=".7"')
      /* deux rayons de volumes ; au second, une place vide, éclairée : ce qui change à chaque requête */
      + rang(292, 50, 350) + planche(292)
      + lueur('pc-vide', 244, 364, 62, 66, '#ffcd72', 0.95) + R(218, 322, 52, 82, '#ffd98a', 'opacity=".22"') + rang(404, 50, 192) + reliure(194, 404, 17, 78, 3, 12) + rang(404, 272, 350)
      + F('M228 404L233 372L256 374L252 404Z', '#f3e4bb', E) + T(243, 397, '?', 22, '#6a3a0c') + planche(404)
      /* la niche des pièces, éclairée par une applique */
      + F('M180 428h40l8 12h-48z', 'url(#pc-or)', E) + F('M182 440L110 516H290L218 440Z', '#ffd98a', 'opacity=".13"') + `<ellipse cx="200" cy="441" rx="20" ry="3.5" fill="#fff3cc"/>`
      /* la console */
      + F('M36 508H364L384 536H16Z', 'url(#pc-mont)', E) + L('M42 512H358', '#d49a62', 2, 'opacity=".7"')
      + pile(124, 5) + pile(278, 1)
      + R(16, 536, 368, 18, 'url(#pc-bois)', `rx="4" ${E}`) + R(22, 540, 356, 3, 'url(#pc-or)')
      + R(30, 554, 340, 120, 'url(#pc-mont)', E) + tiroir(50, 'écrire', '1,25') + tiroir(208, 'relire', '0,1')
      + R(22, 672, 356, 18, 'url(#pc-bois)', `rx="4" ${E}`) + L('M28 676H372', '#c98a52', 2, 'opacity=".6"')
      /* les montants, arête éclairée */
      + [34, 354].map((x) => R(x, 193, 12, 315, 'url(#pc-mont)', E) + L(`M${x + 3} 200V500`, '#c98a52', 1.8, 'opacity=".7"')).join('')
      + sablier(126, 90, 0.52, '', 0.65) + sablier(274, 90, 0.52, '', 0.15)
      + [[126, '5 min'], [274, '1 h']].map(([x, t]) => R(x - 36, 158, 72, 25, 'url(#pc-or)', `rx="5" ${E}`) + T(x, 177, t, 19, '#2a1604')).join('');
  }
  const E = 'stroke="#12061c" stroke-width="3" stroke-linejoin="round"', ENCRE2 = '#12061c';
  function art() {
    const h = des(9);
    let fond = '';
    for (let a = 0; a < 5; a++) {
      const x = 30 + a * 325;
      fond += F(`M${x} 640V260a120 100 0 0 1 240 0V640Z`, 'url(#pc-niche)', 'opacity=".7"') + L(`M${x} 640V260a120 100 0 0 1 240 0V640`, '#6fb8e0', 4, 'opacity=".28"');
      for (let r = 0; r < 5; r++) { const y = 298 + r * 78; let cx = x + 14; while (cx < x + 214) { const l = 10 + h() * 14, ht = 34 + h() * 24; fond += R(cx, y - ht, l, ht, ['#3f6f9e', '#54489a', '#2f7f8e', '#7f9ec0'][h() * 4 | 0], 'opacity=".26"') ; cx += l + 3; } fond += R(x + 8, y, 224, 6, '#9fd4f0', 'opacity=".3"'); }
    }
    return ciel(defs + `<g opacity=".28">${fond}</g>` + lueur('pc-froid', 180, 430, 340, 300, '#6fdcff', 0.24))
      + sol(R(0, 205, 1600, 55, '#0b1632') + R(0, 205, 1600, 4, '#8fc8ec', 'opacity=".5"') + lueur('pc-sl', 800, 150, 420, 120, '#6fdcff', 0.2))
      + gauche(`<g class="pc-g">${pile()}</g>`) + droite(`<g class="pc-d">${lueur('pc-pl', 200, 400, 200, 290, '#ffc27a', 0.16)}${biblio()}</g>`)
      + haut(G(0, -41, pile(), 0.5) + G(205, 0, biblio(), 0.43));
  }
  DECORS['prompt-caching'] = { ...DECORS['prompt-caching'], art, fond: 'linear-gradient(#071228, #0d2748 45%, #123c5c 75%, #081630)' };
})();
