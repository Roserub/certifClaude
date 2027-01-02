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
  const CSS = '<style>svg:has(>.ri-d){overflow:visible}.ri-po,.ri-tb{display:none}@media(max-width:700px){.ri-pc,.ri-nt{display:none}.ri-tb{display:inline}}</style>';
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
  /* Le signe du bâtiment : l'équilibriste au chapeau pointu, son balancier, le fil jaune ; dessous le filet (les contrôles) et les pointes (le risque). */
  const membre = (d, c, e) => L(d, ENCRE, e + 7) + L(d, c, e);
  const etoile = (x, y, r, c) => F(Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5, q = i % 2 ? r * .45 : r; return `${i ? 'L' : 'M'}${n(x + q * Math.sin(a))} ${n(y - q * Math.cos(a))}`; }).join('') + 'z', c, K);
  function artiste() {
    return etoile(70, 82, 19, '#ff9fe8') + etoile(332, 66, 19, '#8ffcff')
      /* jambes, l'une devant l'autre sur le fil, chaussons */
      + membre('M184 262L172 318L180 372', '#d9c4ff', 23) + membre('M216 262L232 316L214 374', '#eadcff', 23)
      + F('M158 374q4-16 24-12l14 6q4 12-8 14l-24 1q-8-2-6-9z', '#ef5268', K) + F('M194 378q4-18 24-14l14 5q6 14-8 16l-24 1q-8-1-6-8z', '#ef5268', K)
      /* veste */
      + F('M160 148q40-16 80 0l10 118q-50 16-100 0z', U('b'), K) + L('M154 258q46 14 92 0', '#ffd9e2', 6) + F('M172 142l28 24 28-24-10-6h-36z', '#fff0d2', K) + R(180, 178, 40, 62, '#17040c', `rx="6" ${K}`) + R(185, 183, 30, 52, '#ffd877', 'rx="3"') + L('M200 183v52', '#a8641c', 3)
      /* tête : joues, yeux, sourire, mèches ; chapeau pointu à pompon */
      + R(188, 124, 24, 22, '#f5c39a', K) + C(200, 100, 40, '#ffdcb6', K) + L('M164 90q-8 12-4 26M236 90q8 12 4 26', '#7a3a1c', 9) + C(186, 102, 5, ENCRE) + C(214, 102, 5, ENCRE) + C(187.5, 100, 1.6, '#fff') + C(215.5, 100, 1.6, '#fff') + C(174, 114, 7, '#ff7a90', 'opacity=".6"') + C(226, 114, 7, '#ff7a90', 'opacity=".6"') + L('M188 118q12 11 24 0', '#8a1c30', 4.5)
      + F('M158 82L200 -14L242 82q-42-16-84 0z', '#fff3c8', K) + F('M164 68q36-14 72 0l6 14q-42-16-84 0z', '#ef5268', K) + C(200, 44, 6, '#43c2bd') + C(200, -20, 15, '#ffe04a', K)
      /* bras pliés et mains refermées sur la perche */
      + membre('M166 162L138 200L106 212', '#ef5268', 20) + membre('M234 162L262 200L294 212', '#ef5268', 20)
      + membre('M30 214H370', '#7ff3fa', 11) + C(28, 214, 19, '#ffd93a', K) + C(372, 214, 19, '#ffd93a', K) + C(22, 208, 5, '#fff', 'opacity=".8"') + C(366, 208, 5, '#fff', 'opacity=".8"')
      + C(106, 214, 14, '#ffdcb6', K) + C(294, 214, 14, '#ffdcb6', K);
  }
  /* La scène complète : deux mâts, le fil, l'artiste ; « bas » est le pied des mâts. */
  function fil(bas) {
    const yf = 424, tendu = 'M50 374Q200 392 350 374';
    let s = mat(50, 350, 374, bas, -.5, .85) + mat(350, 350, 374, bas, .5, .85);
    if (bas > 600) {
      const q = (t, y0, c) => `${n(62 + 276 * t)} ${n(y0 + 4 * t * (1 - t) * c)}`;
      let maille = ''; for (let i = 0; i < 14; i++) { const a = i / 14, b = (i + 1) / 14; maille += `M${q(a, yf, 24)}L${q(b, yf + 8, 66)}M${q(b, yf, 24)}L${q(a, yf + 8, 66)}`; }
      s += F(`M108 ${bas}l30-100 28 100zM162 ${bas}l36-136 36 136zM230 ${bas}l30-104 30 104z`, '#ff9fc4', K)
        + L(maille, '#ffe6c4', 2.2) + L(`M62 ${yf}Q200 ${yf + 48} 338 ${yf}`, U('or'), 8) + L(`M62 ${yf + 8}Q200 ${yf + 140} 338 ${yf + 8}`, '#ffe6c4', 4);
    }
    return s + L(tendu, ENCRE, 13) + L(tendu, '#ffd93a', 8) + artiste();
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
  function art() {
    const toile = R(-200, -40, 2000, 700, U('toile')) + fois(17, (i) => F(`M800 -260L${-620 + i * 174} 700h87z`, '#f07a5c', 'opacity=".13"'))
      + K_('pc', E(1420, 300, 330, 380, U('l')));
    const feston = K_('pc', fois(5, (i) => L(`M${400 + i * 200} -4q100 44 200 0`, U('or'), 6) + fois(4, (j) => F(`M${432 + i * 200 + j * 40} ${[12, 22, 22, 12][j]}h24l-12 26z`, ['#ffc64a', '#fff0d2', '#43c2bd', '#ef5268'][j], K))));
    const piste = E(800, 300, 900, 120, '#b9743e') + E(800, 312, 860, 108, '#8a4a2c') + E(800, 200, 420, 60, U('l')) + L('M-40 214Q800 150 1640 214', U('or'), 7);
    return ciel(DEFS() + CSS + toile + feston)
      + sol(piste)
      + gauche(K_('g', E(200, 440, 240, 250, U('l')) + G(36, 182, matrice(), .82)))
      + droite(K_('d', E(200, 672, 190, 22, '#14040c', 'opacity=".35"') + G(0, 20, fil(650))))
      + haut(E(195, 150, 210, 160, U('l')) + G(75, 22, fil(450), .6));
  }

  DECORS['risques'] = { ...DECORS['risques'], art, fond: 'linear-gradient(#22081a,#4c0f28 46%,#73292c 76%,#1c0810)' };
})();
