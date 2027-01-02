/* Les SLA tenables : quatre services à 99,9 en chaîne portent 99,6 ; le grand afficheur 97 % (promesse mesurable) ; le verrou, le cadran et le contrat (les trois garanties). */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#sl-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="sl-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="sl-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.sl-d){overflow:visible}.sl-po,.sl-tb{display:none}@media(max-width:700px){.sl-pc,.sl-nt{display:none}.sl-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="sl-${c}">${s}</g>`;

  const VERT = '#55e69a', OR = '#ffd36b', ROU = '#ff5f7e';
  const DEFS = () => `<defs>${lg('acier', ['#ffffff', '#9aa6d4', '#4a5488'], .4)}${lg('or', ['#fff0b0', '#d89c34', '#7a4a0e'], 1, 1)}${lg('poutre', ['#7b8cd0', '#3a4684', '#161c44'], 1, 0)}${lg('violet', ['#9a82ee', '#5a42b0', '#2e2066'], 1, 1)}${lg('ecran', ['#14254a', '#050a1c'])}${lg('quai', ['#34457c', '#0a1030'])}${lg('flap', ['#2a3052', '#141830', '#0c0f22'])}${lg('fonte', ['#5a67a8', '#323c70', '#161b3c'], 1, 1)}${lg('laiton', ['#fff0b4', '#d29a38', '#7a4c10', '#e0b255'], .6, 1)}${lg('cadran', ['#fffaf0', '#d8d0e8'])}${lg('email', ['#2f5fa8', '#16346e'])}${rg('lb', '#7f9cff', .3)}${rg('lo', '#ffd36b', .24)}${rg('lv', '#55e69a', .3)}</defs>`;
  const plaque = (x, y, k = 1) => G(x, y, R(-52, -24, 104, 48, U('ecran'), `rx="11" ${K}`) + T(-8, 11, '99,9', 30, VERT) + C(38, 0, 6, VERT), k);
  /* Un maillon d'acier vu de face, portant sa disponibilité. */
  const maillon = (x, y, l, h) => { const r = Math.min(l, h) / 2, a = (p, c, w) => R(x - l / 2, y - h / 2, l, h, 'none', `rx="${r}" stroke="${c}" stroke-width="${w}" ${p}`); return a('', ENCRE, 31) + a('', U('acier'), 24) + L(`M${x - l / 2 + r * .6} ${y - h / 2 - 5}H${x + l / 2 - r}`, '#fff', 4, 'opacity=".85"'); };
  /* L'anneau de profil qui relie deux maillons. */
  const lien = (x, y, dx, dy) => L(`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`, ENCRE, 28) + L(`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`, U('acier'), 20) + L(`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`, '#fff', 3, 'opacity=".7"');
  const poids = (x, y, k = 1) => G(x, y, L('M-26 0a26 28 0 0 1 52 0', ENCRE, 22) + L('M-26 0a26 28 0 0 1 52 0', U('acier'), 14) + F('M-84 0H84L112 142Q114 156 98 156H-98Q-114 156-112 142z', U('or'), K) + R(-74, 10, 148, 7, '#fff8d8', 'rx="3" opacity=".7"') + T(0, 55, 'SLA', 30, '#5a3408', 'letter-spacing="6"') + T(2, 124, '99,6', 70, '#1a0b2e'), k);
  /* Le portique et la chaîne : quatre services en série, la promesse composée au bout. */
  function portique() {
    let s = E(190, 618, 190, 18, '#02051a', 'opacity=".65"') + R(352, -96, 44, 712, U('poutre'), K) + R(364, -80, 9, 680, '#fff', 'opacity=".12"') + fois(7, (i) => C(374, -40 + i * 100, 6, OR, K))
      + F('M326 624l18-36h60l18 36z', U('poutre'), K) + L('M356 30L258-70', ENCRE, 22) + L('M356 30L258-70', '#6a7cc0', 13) + R(30, -112, 380, 40, U('poutre'), `rx="6" ${K}`) + fois(8, (i) => C(52 + i * 44, -92, 5, '#c8d4ff'))
      + R(158, -74, 64, 26, U('or'), `rx="6" ${K}`) + lien(190, -30, 0, 18);
    for (let i = 0; i < 4; i++) { const y = 34 + i * 116; s += maillon(190, y, 162, 88) + plaque(190, y) + (i < 3 ? lien(190, y + 58, 0, 22) : ''); }
    return s + lien(190, 440, 0, 24) + poids(190, 466, .96);
  }
  /* Le tableau de gare à palettes : la promesse « 99,99 » bascule, les 97 % tiennent. */
  const palette = (x, y, c, couleur, bascule) => {
    let s = R(x, y, 42, 64, U('flap'), `rx="5" ${K}`) + (c.trim() ? T(x + 21, y + 50, c, 50, couleur) : '');
    s += R(x + 1.5, y + 2, 39, 29, '#fff', 'opacity=".06"') + L(`M${x + 1} ${y + 32}H${x + 41}`, '#03040a', 3) + L(`M${x + 2} ${y + 34}H${x + 40}`, '#8f9ac4', 1, 'opacity=".5"') + R(x - 2, y + 27, 5, 10, U('acier')) + R(x + 39, y + 27, 5, 10, U('acier'));
    if (bascule) s += F(`M${x} ${y + 32}H${x + 42}L${x + 47} ${y + 53}H${x - 5}Z`, '#2c3358', K) + L(`M${x - 2} ${y + 51}H${x + 44}`, '#aab4e0', 2);
    return s;
  };
  const rangee = (y, txt, couleur, b = -1) => [...txt].map((c, i) => palette(46 + i * 45, y, c, couleur, i === b)).join('');
  function gare() {
    let s = E(200, 686, 190, 12, '#02051a', 'opacity=".65"');
    /* les deux poteaux de fonte */
    for (const x of [62, 338]) s += R(x - 13, 430, 26, 240, U('fonte'), K) + L(`M${x - 5} 440V660`, '#b8c4f0', 3, 'opacity=".45"') + R(x - 20, 430, 40, 18, U('laiton'), `rx="3" ${K}`) + F(`M${x - 36} 688L${x - 22} 656H${x + 22}L${x + 36} 688Z`, U('fonte'), K) + R(x - 19, 644, 38, 14, U('laiton'), `rx="4" ${K}`);
    s += L('M75 470Q130 476 132 436M325 470Q270 476 268 436', U('fonte'), 9);
    /* l'horloge de quai */
    s += R(188, 104, 24, 36, U('fonte'), K) + C(200, 70, 56, U('laiton'), K) + C(200, 70, 46, U('cadran'), K) + fois(12, (i) => { const a = i * Math.PI / 6; return L(`M${(200 + Math.cos(a) * 36).toFixed(1)} ${(70 + Math.sin(a) * 36).toFixed(1)}L${(200 + Math.cos(a) * 41).toFixed(1)} ${(70 + Math.sin(a) * 41).toFixed(1)}`, ENCRE, i % 3 ? 2 : 4); }) + L('M200 70L182 52M200 70L224 44', ENCRE, 5) + C(200, 70, 5, '#c22f48') + L('M166 54Q178 32 204 29', '#fff', 4, 'opacity=".7"');
    /* le caisson */
    s += R(12, 136, 376, 300, U('fonte'), `rx="16" ${K}`) + R(12, 136, 376, 9, '#c8d2ff', 'rx="4" opacity=".4"') + R(28, 154, 344, 266, '#080b1c', `rx="8" ${K}`) + R(28, 154, 344, 266, 'none', `rx="8" stroke="url(#sl-laiton)" stroke-width="5"`);
    s += [[20, 145], [380, 145], [20, 427], [380, 427]].map(([x, y]) => C(x, y, 5, U('laiton'), 'stroke="#1a0b2e" stroke-width="2"')).join('');
    s += T(104, 184, 'PROMIS', 22, '#e8d9a8', 'letter-spacing="4"') + rangee(194, '99,99 %', '#ff8a7a') + T(110, 297, 'TENABLE', 22, '#e8d9a8', 'letter-spacing="4"') + rangee(307, '  97 % ', VERT);
    s += C(340, 290, 9, VERT, K) + C(340, 290, 17, VERT, 'opacity=".22"') + C(340, 177, 9, ROU, K) + C(340, 177, 17, ROU, 'opacity=".22"');
    s += F('M36 160H170L70 414H36Z', '#fff', 'opacity=".045"') + F('M196 160H226L126 414H96Z', '#fff', 'opacity=".035"') + T(200, 405, 'SLA', 19, '#8f9ac4', 'letter-spacing="8"');
    /* la plaque émaillée des trois appuis */
    s += L('M120 436V500M280 436V500', '#8f9ac4', 3) + R(86, 492, 228, 118, U('email'), `rx="10" ${K}`) + R(93, 499, 214, 104, 'none', 'rx="6" stroke="#f4ecd8" stroke-width="2.5"');
    s += ['CODE', 'MESURE', 'CONTRAT'].map((t, i) => T(200, 528 + i * 31, t, 23, '#fdf6e4', 'letter-spacing="3"')).join('') + [[96, 502], [304, 502], [96, 600], [304, 600]].map(([x, y]) => C(x, y, 3, U('laiton'))).join('');
    return s;
  }
  function art() {
    const h = des(97);
    let ville = '', fen = '';
    for (let x = -10; x < 1600;) { const l = 50 + h() * 70, t = 40 + h() * 130; ville += `M${x.toFixed(0)} 640V${(520 - t).toFixed(0)}h${l.toFixed(0)}V640z`; for (let i = 12; i < l - 10; i += 20) for (let j = 16; j < 100; j += 26) if (h() > .8) fen += `M${(x + i).toFixed(0)} ${(520 - t + j).toFixed(0)}h6v9h-6z`; x += l + 5; }
    const fond = E(1400, 320, 340, 320, U('lb')) + fois(50, () => C(h() * 1600, h() * 330, .8 + h(), '#fff', 'opacity=".5"')) + K_('nt', F(ville, '#17245a', 'opacity=".7"') + F(fen, '#ffd98a', 'opacity=".4"'))
;
    const quai = R(-40, 178, 1680, 90, U('quai')) + R(-40, 176, 1680, 7, '#8ea0dc') + fois(21, (i) => L(`M${i * 80} 183L${800 + (i * 80 - 800) * 1.4} 262`, '#8ea0dc', 2, 'opacity=".22"'));
    const dr = E(200, 290, 200, 290, U('lb')) + gare();
    const tel = E(195, 130, 220, 160, U('lb')) + G(111, 6, gare(), .42);
    return ciel(DEFS() + CSS + fond)
      + sol(quai) + gauche(K_('g', E(200, 450, 192, 240, U('lv')) + G(66, 289, portique(), .63))) + droite(K_('d', dr))
      + haut(tel);
  }

  DECORS['exigences-sla'] = { ...DECORS['exigences-sla'], art, fond: 'linear-gradient(#070e26,#101d4a 46%,#2a3c7c 76%,#060a1a)' };
})();
