/* L'ADR : le grand registre ouvert sur son lutrin (options, décision, compromis), le meuble à fiches où l'ancienne fiche barrée reste à côté de la nouvelle, les volumes numérotés. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#ad-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="ad-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="ad-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.ad-d){overflow:visible}.ad-po,.ad-tb{display:none}@media(min-width:1500px) and (max-width:1800px){.ad-d{transform:scale(.72);transform-origin:400px 660px}.ad-g{transform:scale(.72);transform-origin:0px 660px}}@media(min-width:701px) and (max-width:1499px){.ad-d,.ad-pc{display:none}.ad-po{display:inline}.ad-g{transform:translate(0px,-22px) scale(.54);transform-origin:0px 700px}}@media(max-width:700px){.ad-pc,.ad-nt{display:none}.ad-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="ad-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('chene', ['#c88a4e', '#85502a', '#43220f'], 1, 1)}${lg('fil', ['#5c3016', '#a86c3a', '#6a3a1c'], 1, 0)}${lg('laiton', ['#ffeaa8', '#cf962f', '#6e4212'], 1, 1)}${lg('page', ['#fffaea', '#efdfb8'], 1, 0)}${lg('pageb', ['#e2cd9e', '#fffaea'], 1, 0)}${lg('cuir', ['#b0386a', '#6e1a48', '#3a0a28'], 1, 1)}${lg('cuirv', ['#6a54b8', '#2e2068'], 1, 1)}${lg('vert', ['#b8ffd9', '#2f9b6f', '#0d4a38'])}${lg('mur', ['#1f4a3c', '#0b2019'])}${rg('l', '#ffe2a0', .38)}</defs>`;
  const txt = (x, y, l, c = '#6f5c46', h = 6) => R(x, y, l, h, c, `rx="${h / 2}" opacity=".75"`);
  const coche = (x, y) => L(`M${x} ${y}l6 7 13-17`, '#1f8a5c', 5);
  /* Le grand registre d'archives ouvert : la décision à gauche (options, choix), ses compromis à droite. */
  function registre() {
    const tranche = (d) => F(d, '#d9c48e', K);
    const titre = (x, y, c) => R(x, y, 8, 18, c, 'rx="3"') + txt(x + 15, y + 5, 70, '#3b2a1c', 8);
    const gauche_ = T(112, 62, 'ADR 019', 30, '#2c1c10') + L('M40 76H184', '#a58d60', 3) + titre(40, 94, '#3f74b5') + txt(40, 122, 140) + txt(40, 136, 112) + titre(40, 160, '#b47a1c')
      + [0, 1, 2].map((i) => { const y = 190 + i * 28; return R(42, y, 18, 18, '#fffaea', 'rx="3" stroke="#3b2a1c" stroke-width="2.5"') + txt(70, y + 6, [104, 118, 88][i]) + (i === 1 ? coche(42, y + 9) : L(`M68 ${y + 9}h${[108, 122, 92][i]}`, '#b51f34', 3)); }).join('');
    const droite_ = R(234, 44, 130, 30, '#2f8f63', 'rx="15"') + coche(288, 58).replace('#1f8a5c', '#fff') + titre(236, 94, '#2f8f63') + R(232, 118, 140, 34, '#2f8f63', 'rx="7" opacity=".18"') + txt(242, 132, 118, '#1c3a28', 8)
      + titre(236, 170, '#b51f34') + L('M240 204h18M249 195v18', '#1f8a5c', 5) + txt(270, 201, 92) + L('M240 232h18', '#b51f34', 5) + txt(270, 229, 76)
      + C(300, 292, 30, '#a81c3a', K) + C(300, 292, 20, 'none', 'stroke="#ff9b8f" stroke-width="3"') + coche(289, 292).replace('#1f8a5c', '#ffd5c8');
    return F('M-14 30Q96 -8 200 34Q304 -8 414 30L430 352Q316 326 200 364Q84 326-30 352z', U('cuir'), K) + tranche('M2 322Q102 300 198 332V352Q100 320-12 340z') + tranche('M398 322Q298 300 202 332V352Q300 320 412 340z')
      + F('M12 30Q106 0 200 36V334Q102 300 2 322z', U('page'), K) + F('M388 30Q294 0 200 36V334Q298 300 398 322z', U('pageb'), K) + L('M200 36V334', '#8a7048', 5) + gauche_ + droite_
      + L('M-2 326Q100 310 196 342M402 326Q300 310 204 342', '#a58d60', 2) + F('M214 340l8 84 13-14 13 14-4-88z', U('cuirv'), K)
      + [[-24, 338], [398, 338]].map(([x, y]) => R(x, y - 6, 26, 24, U('laiton'), `rx="4" ${K}`) + C(x + 13, y + 6, 4, '#6e4212')).join('');
  }
  /* Le lutrin de chêne et sa lampe de laiton. */
  const lutrin = () => E(200, 636, 190, 17, '#04100b', 'opacity=".65"') + F('M166 400H234L246 590H154z', U('fil'), K) + R(188, 420, 8, 150, '#000', 'opacity=".25"') + F('M76 632q10-44 78-46h92q68 2 78 46z', U('chene'), K) + R(146, 576, 108, 18, U('laiton'), `rx="6" ${K}`) + R(150, 396, 100, 22, U('laiton'), `rx="6" ${K}`)
    + F('M-18 368H418L404 402H-4z', U('chene'), K) + L('M-14 371H414', '#f0bd80', 4) + G(12, 40, registre(), .94);
  const lampe = (x, y, k) => G(x, y, F('M-64 8L-130 170H130L64 8z', '#fff0b0', 'opacity=".09"') + L('M0-42V-460', '#6e4212', 6) + F('M-74 8Q-72-42 0-44T74 8z', U('vert'), K) + L('M-54-12Q-40-32-8-34', '#eafff3', 5, 'opacity=".7"') + R(-78, 5, 156, 9, U('laiton'), `rx="4" ${K}`) + E(0, 18, 62, 6, '#fff3bd') + C(0, -48, 8, U('laiton'), K), k);
  /* Le meuble des fiches : six tiroirs numérotés, un ouvert. */
  function meuble() {
    const tiroir = (x, y, n) => R(x, y, 138, 86, U('chene'), `rx="5" ${K}`) + R(x + 8, y + 8, 122, 70, 'none', 'rx="3" stroke="#3a1c0c" stroke-width="3"') + R(x + 40, y + 18, 58, 27, '#f1e3bf', `rx="3" stroke="${ENCRE}" stroke-width="2.5"`) + T(x + 69, y + 39, n, 20, '#2c1c10') + R(x + 44, y + 56, 50, 12, U('laiton'), `rx="6" ${K}`);
    /* La fiche remplacée reste dans le tiroir, barrée ; la nouvelle la cite. */
    const fiche = (x, y, a, n, vieille) => G(x, y, R(-54, -74, 108, 138, vieille ? '#cfc09a' : U('page'), `rx="6" ${K}`) + T(0, -46, n, 22, '#2c1c10') + L('M-40-33H40', '#a58d60', 3) + fois(4, (i) => txt(-40, -20 + i * 17, [78, 62, 72, 50][i])) + (vieille ? L('M-40 44L40-24', '#b51f34', 9) : R(-30, 48, 60, 11, '#2f8f63', 'rx="5"')), 1, a);
    return E(190, 636, 190, 16, '#04100b', 'opacity=".65"') + R(42, 590, 30, 44, '#3a1c0c', K) + R(308, 590, 30, 44, '#3a1c0c', K) + R(28, 290, 324, 310, U('fil'), `rx="8" ${K}`)
      + fiche(132, 238, -7, 'ADR 012', true) + fiche(248, 226, 6, 'ADR 019', false) + R(8, 272, 364, 32, U('chene'), `rx="6" ${K}`) + L('M14 276H366', '#f0bd80', 4)
      + tiroir(46, 318, '007') + tiroir(196, 318, '008') + tiroir(46, 412, '009') + tiroir(196, 412, '010') + tiroir(46, 506, '011') + tiroir(196, 506, '012');
  }
  /* Les volumes reliés : les décisions gardées, numéro après numéro. */
  function volumes(x0, nb, base, k) {
    const C_ = ['cuir', 'cuirv', 'chene', 'cuir', 'cuirv', 'chene', 'cuir'], Hh = [120, 138, 112, 132, 122, 140, 116];
    let s = E(x0 + nb * 31 * k, base + 4, nb * 36 * k, 9 * k, '#04100b', 'opacity=".6"');
    for (let i = 0; i < nb; i++) { const x = x0 + i * 62 * k, t = Hh[i % 7] * k, w = 56 * k; s += R(x, base - t, w, t, U(C_[i % 7]), `rx="${6 * k}" ${K}`) + R(x + 4 * k, base - t + 12 * k, w - 8 * k, 7 * k, U('laiton')) + R(x + 4 * k, base - 22 * k, w - 8 * k, 7 * k, U('laiton')) + R(x + 9 * k, base - t + 32 * k, w - 18 * k, 30 * k, '#f1e3bf', `rx="${3 * k}"`) + T(x + w / 2, base - t + 53 * k, String(7 + i).padStart(2, '0'), 19 * k, '#2c1c10') + R(x + 5 * k, base - t + 4, 6 * k, t - 8, '#fff', 'opacity=".18"'); }
    return s;
  }
  function art() {
    /* Le mur lambrissé de la salle d'archives. */
    const h = des(12), COUL = ['#7a3048', '#3c4c84', '#8c6a34', '#2f5c48'];
    const rayon = (x0, y, n) => { let s = '', x = x0; for (let i = 0; i < n; i++) { const l = 16 + h() * 14, t = 56 + h() * 30; s += R(x, y - t, l, t, COUL[Math.floor(h() * 4)], 'rx="2"') + R(x + 2, y - t + 12, l - 4, 4, '#e9cf8a'); x += l + 3; } return s + R(x0 - 10, y, x - x0 + 16, 11, '#6a4020'); };
    const rayons = K_('nt', `<g opacity=".3">${rayon(20, 450, 14) + rayon(20, 570, 14) + rayon(1190, 330, 15) + rayon(1190, 450, 15) + rayon(1190, 570, 15)}</g>`);
    const fond = rayons + E(1420, 340, 320, 330, U('l'));
    const parquet = R(-40, 180, 1680, 90, U('chene')) + R(-40, 178, 1680, 6, '#e0a868') + fois(18, (i) => L(`M${i * 96 - 20} 184L${800 + (i * 96 - 820) * 1.4} 262`, '#3a1c0c', 2.5, 'opacity=".5"'));
    const bande = parquet + K_('nt', E(800, 180, 340, 80, U('l')) + volumes(583, 7, 226, 1)) + K_('tb', E(800, 160, 270, 100, U('l')) + volumes(590, 5, 232, 1.35));
    return ciel(DEFS() + CSS + fond + K_('po', G(1180, 40, lutrin(), .6) ))
      + sol(bande) + gauche(K_('g', E(190, 400, 200, 250, U('l')) + G(6, -30, meuble()))) + droite(K_('d', E(200, 330, 220, 320, U('l')) + lampe(200, -40, 1.25) + G(12, 38, lutrin(), .94)))
      + haut(E(195, 140, 220, 170, U('l')) + G(105, 8, lutrin(), .45));
  }

  DECORS['adr'] = { ...DECORS['adr'], art, fond: 'linear-gradient(#081712,#10302a 46%,#2a3f2b 76%,#170f08)' };
})();
