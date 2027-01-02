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
  const CSS = '<style>svg:has(>.ad-d){overflow:visible}.ad-po,.ad-tb{display:none}@media(max-width:700px){.ad-pc,.ad-nt{display:none}.ad-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="ad-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('chene', ['#c88a4e', '#85502a', '#43220f'], 1, 1)}${lg('fil', ['#5c3016', '#a86c3a', '#6a3a1c'], 1, 0)}${lg('laiton', ['#ffeaa8', '#cf962f', '#6e4212'], 1, 1)}${lg('page', ['#fffaea', '#efdfb8'], 1, 0)}${lg('pageb', ['#e2cd9e', '#fffaea'], 1, 0)}${lg('cuir', ['#b0386a', '#6e1a48', '#3a0a28'], 1, 1)}${lg('cuirv', ['#6a54b8', '#2e2068'], 1, 1)}${lg('vert', ['#b8ffd9', '#2f9b6f', '#0d4a38'])}${lg('mur', ['#1f4a3c', '#0b2019'])}${rg('l', '#ffe2a0', .38)}</defs>`;
  const txt = (x, y, l, c = '#6f5c46', h = 6) => R(x, y, l, h, c, `rx="${h / 2}" opacity=".75"`);
  const coche = (x, y) => L(`M${x} ${y}l6 7 13-17`, '#1f8a5c', 5);
  /* Le signe du bâtiment : le grand livre ouvert, pages jaune crème aux lignes courbes, marque-page rose, couverture rose corail. */
  function registre() {
    const g = 'M24 62Q112 34 200 88V358Q112 310 24 332z', d = 'M376 62Q288 34 200 88V358Q288 310 376 332z';
    const lignes_ = [0, 1, 2, 3].map((i) => { const y = 106 + i * 44; return L(`M50 ${y}Q108 ${y - 12} 174 ${y + 24}M350 ${y}Q292 ${y - 12} 226 ${y + 24}`, '#3a2018', 8); }).join('') + L('M92 286q10-14 82 22M308 286q-10-14-82 22', '#3a2018', 8);
    return F('M374 318l22 12v34l-22-10z', '#8a2c4c', K) + F('M8 316L200 356L392 316V358L200 400L8 358z', '#ff7096', K) + L('M12 352L200 392L388 352', '#ffa8c0', 5)
      + F(g, '#fff6b8', K) + F(d, '#fff9c4', K) + lignes_ + L('M200 88V358', '#3a2018', 9)
      + F('M262 56l44-7v150l-22-30-22 38z', '#ffa8e0', K) + L('M270 62v116', '#ffd4f0', 6);
  }
  /* Le lutrin de chêne et sa lampe de laiton. */
  const lutrin = () => E(200, 636, 190, 17, '#04100b', 'opacity=".65"') + F('M166 400H234L246 590H154z', U('fil'), K) + R(188, 420, 8, 150, '#000', 'opacity=".25"') + F('M76 632q10-44 78-46h92q68 2 78 46z', U('chene'), K) + R(146, 576, 108, 18, U('laiton'), `rx="6" ${K}`) + R(150, 396, 100, 22, U('laiton'), `rx="6" ${K}`)
    + F('M-6 388H406L396 422H4z', U('chene'), K) + L('M-2 391H402', '#f0bd80', 4) + registre()
    + R(140, 446, 120, 40, U('laiton'), `rx="7" ${K}`) + T(200, 475, 'ADR 019', 25, '#2c1c10');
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
  function art() {
    /* Le mur lambrissé de la salle d'archives. */
    const h = des(12), COUL = ['#7a3048', '#3c4c84', '#8c6a34', '#2f5c48'];
    const rayon = (x0, y, n) => { let s = '', x = x0; for (let i = 0; i < n; i++) { const l = 16 + h() * 14, t = 56 + h() * 30; s += R(x, y - t, l, t, COUL[Math.floor(h() * 4)], 'rx="2"') + R(x + 2, y - t + 12, l - 4, 4, '#e9cf8a'); x += l + 3; } return s + R(x0 - 10, y, x - x0 + 16, 11, '#6a4020'); };
    const rayons = K_('nt', `<g opacity=".3">${rayon(20, 450, 10) + rayon(20, 570, 10) + rayon(1340, 330, 15) + rayon(1340, 450, 15) + rayon(1340, 570, 15)}</g>`);
    const fond = rayons + E(1420, 340, 320, 330, U('l'));
    const parquet = R(-40, 180, 1680, 90, U('chene')) + R(-40, 178, 1680, 6, '#e0a868') + fois(18, (i) => L(`M${i * 96 - 20} 184L${800 + (i * 96 - 820) * 1.4} 262`, '#3a1c0c', 2.5, 'opacity=".28"'));
    return ciel(DEFS() + CSS + fond)
      + sol(parquet) + gauche(K_('g', E(190, 450, 200, 240, U('l')) + G(44, 155, meuble(), .82))) + droite(K_('d', E(200, 300, 220, 320, U('l')) + lampe(200, -40, 1.25) + G(0, 38, lutrin())))
      + haut(E(195, 140, 220, 170, U('l')) + G(91, -10, lutrin(), .52));
  }

  DECORS['adr'] = { ...DECORS['adr'], art, fond: 'linear-gradient(#081712,#10302a 46%,#2a3f2b 76%,#170f08)' };
})();
