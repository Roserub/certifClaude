/* Les risques : sous le chapiteau, le balancier en équilibre sur le fil, le filet des contrôles, la matrice probabilité x impact et les scénarios classés. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#ri-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="ri-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="ri-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.ri-d){overflow:visible}.ri-po,.ri-tb{display:none}@media(min-width:1500px) and (max-width:1800px){.ri-d{transform:scale(.72);transform-origin:400px 660px}.ri-g{transform:scale(.72);transform-origin:0px 660px}}@media(min-width:701px) and (max-width:1499px){.ri-d,.ri-pc{display:none}.ri-po{display:inline}.ri-g{transform:translate(0px,-22px) scale(.54);transform-origin:0px 700px}}@media(max-width:700px){.ri-pc,.ri-nt{display:none}.ri-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="ri-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('or', ['#fff3bd', '#eeb03e', '#8a5018'], 1, 1)}${lg('mat', ['#ffb0a4', '#d5324c', '#5e0d28'], 1, 0)}${lg('creme', ['#fff8e8', '#e6cda4'])}${lg('toile', ['#8c2a44', '#3a0a22'])}${lg('bois', ['#c98650', '#7a4020', '#3e1c10'], 1, 0)}${lg('a', ['#fff0d2', '#e2c496'])}${lg('b', ['#ef5268', '#9c1638'])}${rg('boule', '#fff', .0)}<radialGradient id="ri-poids" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#9c93c4"/><stop offset=".5" stop-color="#433866"/><stop offset="1" stop-color="#160f2a"/></radialGradient>${rg('l', '#ffd98a', .42)}</defs>`;
  const n = (v) => v.toFixed(0);
  /* Un mât de chapiteau : fût rayé en spirale, bagues de laiton, boule et fanion, haubans ancrés au sol. */
  function mat(x, top, fil, sol_, s, k) {
    const w = 13 * k, h = sol_ - top;
    let r = L(`M${x} ${top + 8}L${x + s * 70 * k} ${sol_ - 4}`, '#e8cfa8', 2.5 * k, 'opacity=".75"') + R(x + s * 70 * k - 5 * k, sol_ - 12 * k, 10 * k, 14 * k, U('or'), `rx="2" ${K}`) + E(x, sol_ + 4, 44 * k, 9 * k, '#14040c', 'opacity=".55"') + R(x - w, top, w * 2, h, U('mat'), K);
    for (let y = top + 16 * k; y < sol_ - 60 * k; y += 46 * k) r += F(`M${n(x - w)} ${n(y + 18 * k)}L${n(x + w)} ${n(y)}v${n(15 * k)}L${n(x - w)} ${n(y + 33 * k)}z`, '#fff0d2', 'opacity=".88"');
    return r + R(x - w * .55, top, w * .35, h, '#fff', 'opacity=".25"') + F(`M${x - 32 * k} ${sol_ + 4}l${12 * k} ${-34 * k}h${40 * k}l${12 * k} ${34 * k}z`, U('or'), K) + R(x - 24 * k, fil - 2 * k, 48 * k, 13 * k, U('or'), `rx="${3 * k}" ${K}`) + R(x - 18 * k, fil - 12 * k, 36 * k, 8 * k, U('bois'), K) + R(x - 18 * k, top - 8 * k, 36 * k, 13 * k, U('or'), `rx="${4 * k}" ${K}`) + C(x, top - 22 * k, 14 * k, U('or'), K) + L(`M${x} ${top - 34 * k}v${-26 * k}`, '#e8cfa8', 3 * k) + F(`M${x} ${top - 60 * k}q${-s * 22 * k} ${-2 * k} ${-s * 42 * k} ${10 * k}q${s * 22 * k} ${-2 * k} ${s * 42 * k} ${10 * k}z`, '#ffc64a', K);
  }
  /* La grande scène : fil tendu entre deux mâts, filet dessous, et le balancier seul, posé en équilibre. */
  function fil(x0, x1, top, y, yf, sol_, k) {
    const m = (x0 + x1) / 2, cr = 20 * k, l = x1 - x0;
    const filet = (() => { const q = (t, y0, c) => [x0 + l * t, y0 + 4 * t * (1 - t) * c], N = 16; let s = '';
      const haut_ = (t) => q(t, yf, 42 * k), bas = (t) => q(t, yf + 8 * k, 96 * k), pt = (p) => `${n(p[0])} ${n(p[1])}`;
      for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N; s += `M${pt(haut_(a))}L${pt(bas(b))}M${pt(haut_(b))}L${pt(bas(a))}`; }
      return F(`M${x0} ${yf}Q${m} ${yf + 84 * k} ${x1} ${yf}L${x1} ${yf + 8 * k}Q${m} ${yf + 200 * k} ${x0} ${yf + 8 * k}z`, '#1c0410', 'opacity=".28"') + L(s, '#ffe6c4', 1.8 * k, 'opacity=".8"') + L(`M${x0} ${yf}Q${m} ${yf + 84 * k} ${x1} ${yf}`, U('or'), 8 * k) + L(`M${x0} ${yf + 8 * k}Q${m} ${yf + 200 * k} ${x1} ${yf + 8 * k}`, '#ffe6c4', 4 * k); })();
    /* Le balancier : une perche d'acier, son manchon posé sur le fil, deux charges pendues. */
    const e = l * .29, py = y + cr - 30 * k, bout = (s) => [m + s * e, py + s * 9 * k];
    const charge = (s) => { const [x, yy] = bout(s); return L(`M${x} ${yy}v${34 * k}`, '#ffe6c4', 3 * k) + G(x, yy + 62 * k, E(0, 0, 25 * k, 29 * k, U('poids'), K) + R(-9 * k, -36 * k, 18 * k, 10 * k, U('or'), K) + E(-9 * k, -10 * k, 6 * k, 9 * k, '#fff', 'opacity=".35"')) + C(x, yy, 9 * k, U('or'), K); };
    return mat(x0, top, y, sol_, -1, k) + mat(x1, top, y, sol_, 1, k) + filet
      + L(`M${x0} ${y}Q${m} ${y + cr * 2} ${x1} ${y}`, ENCRE, 9 * k) + L(`M${x0} ${y}Q${m} ${y + cr * 2} ${x1} ${y}`, U('or'), 5 * k)
      + F(`M${m} ${py - 4 * k}l${-22 * k} ${34 * k}h${44 * k}z`, U('or'), K) + L(`M${bout(-1.12).join(' ')}L${bout(1.12).join(' ')}`, ENCRE, 13 * k) + L(`M${bout(-1.12).join(' ')}L${bout(1.12).join(' ')}`, '#e4e0f4', 7 * k) + R(m - 17 * k, py - 10 * k, 34 * k, 20 * k, U('b'), `rx="${5 * k}" ${K}`)
      + charge(-1) + charge(1);
  }
  const COUL = ['#3f9e7c', '#dfb23e', '#e4773a', '#cc2b48'];
  /* La matrice probabilité x impact, panneau de foire à ampoules. */
  function matrice() {
    const jeton = (i, j, t) => { const x = 90 + i * 66, y = 222 + j * 62; return C(x + 3, y + 5, 20, '#14040c', 'opacity=".4"') + C(x, y, 20, U('creme'), K) + T(x, y + 9, t, 25, '#3a0c20'); };
    let s = E(200, 612, 170, 12, '#14040c', 'opacity=".55"') + L('M92 440L52 606M308 440L348 606', ENCRE, 22) + L('M92 440L52 606M308 440L348 606', U('bois'), 15)
      + F('M30 160Q30 96 200 96T370 160V472H30z', U('b'), K) + R(38, 166, 324, 296, U('or'), `rx="10" ${K}`) + R(48, 176, 304, 276, U('creme'), `rx="6" ${K}`) + T(200, 149, 'P × I', 34, '#fff0d2', 'letter-spacing="3"');
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = Math.min(3, Math.max(0, Math.floor((i + 3 - j) / 1.6))); s += R(60 + i * 66, 194 + j * 62, 60, 56, COUL[v], 'rx="6"') + R(60 + i * 66, 194 + j * 62, 60, 11, '#fff', 'rx="5" opacity=".22"'); }
    s += L('M270 240L186 318', '#2a0618', 6, 'stroke-dasharray="10 9"') + F('M172 332l10-30 20 22z', '#2a0618') + L('M204 314L120 390', '#2a0618', 6, 'stroke-dasharray="10 9"') + F('M106 404l10-30 20 22z', '#2a0618') + jeton(2, 1, '1') + jeton(0, 3, '2') + jeton(3, 2, '3')
      + fois(9, (i) => C(48 + i * 38, i === 0 || i === 8 ? 140 : i === 1 || i === 7 ? 118 : 107, 6, '#fff3bd', K)) + fois(6, (i) => C(34, 190 + i * 52, 5, '#fff3bd') + C(366, 190 + i * 52, 5, '#fff3bd'));
    return s + R(16, 466, 368, 20, U('bois'), `rx="6" ${K}`);
  }
  /* La liste ordonnée : trois marches, trois charges de taille décroissante. */
  function podium() {
    const bloc = (x, h, t) => R(x, 228 - h, 120, h, U('b'), K) + F(`M${x} ${228 - h}l16-16h120l-16 16z`, '#ff8b98', K) + F(`M${x + 120} ${228 - h}l16-16v${h}l-16 16z`, '#6a0c28', K) + R(x + 8, 228 - h + 8, 104, 8, U('or'), 'rx="3"') + T(x + 60, 228 - h / 2 + 20, t, 40, '#fff0d2');
    const kg = (x, y, k) => G(x, y, L('M-14-62a14 14 0 0 1 28 0', U('or'), 8) + F('M-26-60H26L40 0H-40z', U('poids'), K) + L('M-19-50l-9 40', '#fff', 5, 'opacity=".3"'), k);
    return E(800, 232, 260, 14, '#14040c', 'opacity=".55"') + bloc(612, 68, '2') + bloc(732, 104, '1') + bloc(852, 46, '3') + kg(672, 154, .85) + kg(792, 118, 1.15) + kg(912, 176, .6);
  }
  function art() {
    const toile = R(-200, -40, 2000, 700, U('toile')) + fois(17, (i) => F(`M800 -260L${-620 + i * 174} 700h87z`, '#f07a5c', 'opacity=".13"'))
      + K_('pc', E(1420, 300, 330, 380, U('l')));
    const feston = K_('pc', fois(5, (i) => L(`M${400 + i * 200} -4q100 44 200 0`, U('or'), 6) + fois(4, (j) => F(`M${432 + i * 200 + j * 40} ${[12, 22, 22, 12][j]}h24l-12 26z`, ['#ffc64a', '#fff0d2', '#43c2bd', '#ef5268'][j], K))));
    const piste = E(800, 300, 900, 120, '#b9743e') + E(800, 312, 860, 108, '#8a4a2c') + E(800, 200, 420, 60, U('l')) + L('M-40 214Q800 150 1640 214', U('or'), 7);
    return ciel(DEFS() + CSS + toile + feston + K_('po', fil(1135, 1440, 70, 190, 280, 405, .8)))
      + sol(piste + G(800, 228, G(-800, -228, podium()), .84))
      + gauche(K_('g', E(200, 330, 250, 280, U('l')) + matrice()))
      + droite(K_('d', E(200, 616, 210, 30, '#14040c', 'opacity=".35"') + fil(48, 340, -110, 200, 390, 610, 1.2)))
      + haut(E(195, 150, 210, 160, U('l')) + fil(46, 344, 70, 126, 188, 276, .85));
  }

  DECORS['risques'] = { ...DECORS['risques'], art, fond: 'linear-gradient(#22081a,#4c0f28 46%,#73292c 76%,#1c0810)' };
})();
