/* L'ADR : le grand registre ouvert sur son lutrin (options, décision, compromis), le meuble à fiches où l'ancienne fiche barrée reste à côté de la nouvelle, les volumes numérotés. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#reg-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="reg-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="reg-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.reg-d){overflow:visible}.reg-po,.reg-tb{display:none}@media(max-width:700px){.reg-pc,.reg-nt{display:none}.reg-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="reg-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('cire', ['#ee5a58', '#b01c34', '#650a1c'], 1, 1)}${lg('soie', ['#7a5ac8', '#4a2e8c', '#281660'], 1, 0)}${lg('penne', ['#fffaf0', '#d8c8e8', '#9a84b8'], 1, 1)}${lg('verre', ['#8fb8d8', '#31507a', '#14203e'])}${lg('chene', ['#c88a4e', '#85502a', '#43220f'], 1, 1)}${lg('fil', ['#5c3016', '#a86c3a', '#6a3a1c'], 1, 0)}${lg('laiton', ['#ffeaa8', '#cf962f', '#6e4212'], 1, 1)}${lg('page', ['#fffaea', '#efdfb8'], 1, 0)}${lg('pageb', ['#e2cd9e', '#fffaea'], 1, 0)}${lg('cuir', ['#b0386a', '#6e1a48', '#3a0a28'], 1, 1)}${lg('cuirv', ['#6a54b8', '#2e2068'], 1, 1)}${lg('vert', ['#b8ffd9', '#2f9b6f', '#0d4a38'])}${lg('mur', ['#1f4a3c', '#0b2019'])}${rg('l', '#ffe2a0', .38)}</defs>`;
  const txt = (x, y, l, c = '#6f5c46', h = 6) => R(x, y, l, h, c, `rx="${h / 2}" opacity=".75"`);
  const coche = (x, y) => L(`M${x} ${y}l6 7 13-17`, '#1f8a5c', 5);
  /* Le cabinet de l'archiviste : le grand registre relié de cuir, ouvert à la page « ADR 019 », sur un lutrin de bois sculpté ; sceau de cire, marque-page, plume et encrier. */
  const V = (d, f, p = '') => F(d, f, `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round" ${p}`);
  /* Une ligne manuscrite : de petites boucles irrégulières, réparties en mots, qui suivent la courbure de la page. */
  function plume(h, x0, x1, y, arc, c = '#4a2c1c') {
    let d = '', x = x0;
    const yy = (u) => y - arc * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - x0) / (x1 - x0))));
    while (x < x1 - 8) {
      const l = Math.min(x1 - x, 9 + h() * 24); d += `M${x.toFixed(1)} ${yy(x).toFixed(1)}`;
      for (let u = x; u < x + l - 3; u += 3.6) { const t = h(), m = t > 0.86 ? 7 : 2.4 + h() * 2; d += `Q${(u + 1.4).toFixed(1)} ${(yy(u) - m).toFixed(1)} ${(u + 2.2).toFixed(1)} ${(yy(u) - 0.6).toFixed(1)}T${(u + 3.6).toFixed(1)} ${yy(u + 3.6).toFixed(1)}`; }
      x += l + 5;
    }
    return L(d, c, 1.15, 'opacity=".85"');
  }
  function registre() {
    const h = des(77);
    /* le cuir qui déborde, les tranches, les deux pages bombées */
    let s = V('M12 130Q106 104 200 136Q294 104 388 130L397 386Q298 366 200 404Q102 366 3 386Z', U('cuir'))
      + L('M19 138Q108 114 192 142M208 142Q292 114 381 138L389 378Q296 362 208 392M192 392Q104 362 11 378L19 138', '#e0a24c', 1.6, 'opacity=".8"')
      + V('M22 358Q112 340 199 374V392Q112 358 14 376Z', '#d8c08c') + V('M378 358Q288 340 201 374V392Q288 358 386 376Z', '#c4a974')
      + L('M19 363Q112 346 196 379M17 368Q112 351 195 385M16 372Q110 355 195 389M381 363Q288 346 204 379M383 368Q288 351 205 385M384 372Q290 355 205 389', '#8a6a3c', 1, 'opacity=".7"')
      + V('M30 132Q120 104 200 142V374Q118 340 22 358Z', U('page')) + V('M370 132Q280 104 200 142V374Q282 340 378 358Z', U('pageb'))
      + F('M186 134Q194 137 200 142V374Q192 370 186 368Z', '#5a3a14', 'opacity=".2"') + F('M214 134Q206 137 200 142V374Q208 370 214 368Z', '#5a3a14', 'opacity=".28"') + L('M200 142V374', '#7a5a30', 2.5);
    /* page de gauche : le titre, le filet, la lettrine et le texte */
    s += `<text x="110" y="163" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="27" font-weight="700" letter-spacing="1" fill="#3a1c10">ADR 019</text>`
      + L('M54 173Q80 167 106 171M114 171Q140 167 166 172', '#8a5a2a', 1.4) + F('M110 167l5 5-5 5-5-5z', '#a8243c')
      + R(42, 188, 25, 28, '#8a1c34', 'rx="2"') + R(45, 191, 19, 22, 'none', 'stroke="#e9c06a" stroke-width="1.2"') + `<text x="54.5" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="21" font-weight="700" fill="#f6dc9a">C</text>`
      + plume(h, 72, 180, 198, 5) + plume(h, 72, 180, 212, 5);
    for (let i = 0; i < 9; i++) s += plume(h, 41 - i * 0.6, i % 4 === 3 ? 128 : 181, 229 + i * 13.6, 9 - i * 0.4);
    /* page de droite : suite, puis signature et sceau */
    for (let i = 0; i < 11; i++) s += plume(h, 219, i === 4 || i === 10 ? 300 : 359 + i * 0.6, 164 + i * 13.6 + (i > 4 ? 6 : 0), 9 - i * 0.3);
    s += L('M224 336q14-16 20-5t-8 8q22 2 30-12q4-6 6 0t-3 9q12 0 20-9', '#2c1c5a', 1.8) + L('M222 347q40-6 76-3', '#8a5a2a', 1);
    s += V('M322 322L308 366L319 361L325 372L336 332Z', '#8a1c34') + V('M336 322L352 362L341 359L336 370L322 332Z', '#a8243c')
      + V('M331 296q9-2 14 6q10 1 9 12q6 8-2 14q-1 11-13 9q-7 8-16 1q-12 2-13-10q-9-6-2-15q-2-11 10-11q4-8 13-6z', U('cire'))
      + C(331, 319, 14, 'none', 'stroke="#6a0c1c" stroke-width="2.5"') + L('M324 319l5 6 10-12', '#ffb4a8', 2.6) + L('M316 308q6-8 16-8', '#ffb4a8', 2, 'opacity=".8"');
    /* marque-page de soie, coins et fermoirs de laiton */
    s += V('M204 141Q214 130 226 128Q214 148 213 172L216 398L230 390L230 452L222 441L213 454L206 398Q204 260 204 141Z', U('soie')) + L('M209 396L218 440', '#d8c8ff', 1.4, 'opacity=".6"')
      + V('M3 386L6 352Q22 356 22 364L36 380Q18 380 3 386Z', U('laiton')) + V('M397 386L394 352Q378 356 378 364L364 380Q382 380 397 386Z', U('laiton'))
      + V('M12 130L11 154L24 140L40 123Q26 126 12 130Z', U('laiton')) + V('M388 130L389 154L376 140L360 123Q374 126 388 130Z', U('laiton'));
    return s;
  }
  /* Le lutrin : tablette inclinée moulurée, balustre tourné et cannelé, consoles à volutes, patins sculptés. */
  function lutrin() {
    const console_ = V('M178 418C168 452 130 458 104 444C86 434 86 412 102 408C116 406 120 422 110 425C122 432 148 428 158 400H178Z', U('chene')) + L('M170 420C158 448 128 452 108 441', '#f0bd80', 2, 'opacity=".7"');
    const pied = V('M182 604C150 606 112 626 76 652C54 662 44 676 58 686C70 694 90 690 92 678C100 664 140 646 184 648Z', U('chene'))
      + L('M178 610C146 614 112 634 82 656', '#f0bd80', 2.5, 'opacity=".75"') + L('M72 668c-8 2-10 12-2 14s12-6 7-9', '#3a1c0c', 2.2);
    return E(200, 686, 176, 13, '#030c08', 'opacity=".6"') + pied + `<g transform="matrix(-1 0 0 1 400 0)">${pied}</g>`
      + V('M168 656Q200 672 232 656L236 682Q200 700 164 682Z', U('chene')) + R(160, 596, 80, 62, U('fil'), `rx="6" ${K}`)
      + V('M174 418H226L222 444Q248 482 226 520Q212 542 214 566L232 596H168L186 566Q188 542 174 520Q152 482 178 444Z', U('fil'))
      + L('M186 452Q170 486 188 516M200 450V522M214 452Q230 486 212 516', '#3a1c0c', 3, 'opacity=".75"') + L('M183 452Q167 486 185 514', '#f0bd80', 1.6, 'opacity=".7"')
      + E(200, 444, 32, 7, U('chene'), K) + E(200, 522, 30, 7, U('chene'), K) + E(200, 566, 20, 6, U('chene'), K) + E(200, 596, 38, 8, U('chene'), K)
      + console_ + `<g transform="matrix(-1 0 0 1 400 0)">${console_}</g>`
      + R(150, 398, 100, 24, U('chene'), `rx="5" ${K}`) + L('M154 402H246', '#f0bd80', 2)
      + registre()
      /* la tablette qui porte le registre, sa moulure et sa rosace */
      + V('M0 378Q100 360 200 394Q300 360 400 378L398 390Q300 374 200 408Q100 374 2 390Z', U('chene')) + L('M3 380Q100 363 200 397Q300 363 397 380', '#f6cd92', 2.5)
      + V('M8 390Q102 376 200 408Q298 376 392 390L386 402Q298 392 200 422Q102 392 14 402Z', U('fil')) + L('M28 397Q100 389 172 408M372 397Q300 389 228 408', '#e0a868', 1.5, 'opacity=".7"')
      + C(200, 414, 11, U('laiton'), K) + fois(6, (i) => C(200 + 5.5 * Math.cos(i * 1.047), 414 + 5.5 * Math.sin(i * 1.047), 2, '#6e4212'));
  }
  /* L'encrier de cristal et la plume, sur une tablette de console accrochée au balustre. */
  function encrier() {
    return L('M204 550Q280 576 322 524', ENCRE, 11) + L('M204 550Q280 576 322 524', U('laiton'), 6)
      + V('M270 508H384L376 522H278Z', U('chene')) + L('M273 511H381', '#f6cd92', 2)
      /* la plume d'oie */
      + V('M322 486C320 452 332 408 358 374C372 356 386 350 391 352C392 368 388 392 374 416L382 418C370 438 356 452 340 462C334 470 329 478 326 487Z', U('penne'))
      + L('M323 488Q336 420 389 354', '#a58d60', 2) + L('M334 452l18-10M340 430l24-10M348 410l24-12M357 392l20-12M330 444l-4-18M338 420l-1-20M348 398l3-18', '#b8a888', 1, 'opacity=".8"')
      + V('M300 480H346L356 496Q358 508 346 508H300Q288 508 290 496Z', U('verre')) + R(312, 472, 22, 10, U('laiton'), `rx="2" ${K}`) + E(323, 472, 12, 3.5, '#14081c', K)
      + L('M299 486Q295 494 298 501', '#fff', 2.5, 'opacity=".6"') + F('M296 498H350Q350 505 343 505H303Q296 505 296 498Z', '#180c30', 'opacity=".85"');
  }
  /* La lampe suspendue à sa chaîne de laiton. */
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
  /* Le mur d'archives derrière le lutrin : une bibliothèque du sol au plafond, son échelle, des cartons numérotés et un buste. Dans la pénombre, pour que le registre reste le sujet. */
  function archives() {
    const h = des(41), COUL = ['#8a3a4e', '#44568f', '#9a7438', '#37684f', '#6b4a86', '#7d4a2c'], X0 = -34, X1 = 560, rangs = [176, 282, 388, 494, 600];
    let s = R(X0 - 14, 64, X1 - X0 + 28, 582, '#1a0f0a', `stroke="${ENCRE}" stroke-width="3"`) + R(X0 - 24, 46, X1 - X0 + 48, 22, U('chene'), `rx="3" stroke="${ENCRE}" stroke-width="3"`) + L(`M${X0 - 18} 52H${X1 + 18}`, '#f0bd80', 2, 'opacity=".6"');
    const livres = (x, fin, y, haut) => { let t = ''; while (x < fin - 14) { const l = Math.min(13 + h() * 15, fin - x), q = haut * (0.66 + h() * 0.3), c = COUL[Math.floor(h() * 6)]; t += R(x, y - q, l - 1.5, q, c, `stroke="${ENCRE}" stroke-width="1.5"`) + R(x + 2, y - q + 3, 2.5, q - 6, '#fff', 'opacity=".16"') + R(x + 1, y - q + 12, l - 3.5, 3, '#e9c877', 'opacity=".85"') + (h() > 0.5 ? R(x + 1, y - 18, l - 3.5, 3, '#e9c877', 'opacity=".7"') : R(x + 3, y - q * 0.62, l - 7.5, 14, '#f3e3bd', 'opacity=".75"')); x += l; } return t; };
    const carton = (x, y, nom) => R(x, y - 66, 50, 66, '#6d5238', `rx="2" stroke="${ENCRE}" stroke-width="2"`) + R(x + 9, y - 52, 32, 18, '#f3e3bd', 'rx="2"') + T(x + 25, y - 38, nom, 13, '#4a2a18') + rond(x + 25, y - 17, 5, '#d9a441', `stroke="${ENCRE}" stroke-width="1.5"`);
    rangs.forEach((y, r) => {
      const gros = r === 1 ? [[0, '013'], [1, '014'], [2, '015']] : r === 3 ? [[0, '020'], [1, '021'], [2, '022']] : r === 2 ? [[0, '016'], [1, '017'], [2, '018']] : [];
      const cote = r % 2 ? X0 + 4 : X1 - 330; gros.forEach(([i, nom]) => { s += carton(cote + i * 54, y, nom); });
      s += gros.length ? (r % 2 ? livres(X0 + 170, X1, y, 92) : livres(X0 + 4, X1 - 336, y, 92) + livres(X1 - 164, X1, y, 92)) : livres(X0 + 4, X1, y, 92);
      s += R(X0 - 6, y, X1 - X0 + 12, 12, U('chene'), `stroke="${ENCRE}" stroke-width="2"`);
    });
    for (const x of [X0 - 14, X1]) s += R(x, 66, 14, 580, U('chene'), `stroke="${ENCRE}" stroke-width="2"`);
    s += R(X0, 612, X1 - X0, 34, '#4a2816', `stroke="${ENCRE}" stroke-width="2"`) + L(`M${X0} 620H${X1}`, '#c98a52', 2, 'opacity=".6"');
    return `<g opacity=".62">${s}</g>`;
  }
  function art() {
    /* Le mur lambrissé de la salle d'archives. */
    const h = des(12), COUL = ['#7a3048', '#3c4c84', '#8c6a34', '#2f5c48'];
    const rayon = (x0, y, n) => { let s = '', x = x0; for (let i = 0; i < n; i++) { const l = 16 + h() * 14, t = 56 + h() * 30; s += R(x, y - t, l, t, COUL[Math.floor(h() * 4)], 'rx="2"') + R(x + 2, y - t + 12, l - 4, 4, '#e9cf8a'); x += l + 3; } return s + R(x0 - 10, y, x - x0 + 16, 11, '#6a4020'); };
    const travee = (x, l, t) => R(x - 14, t + 14, l + 28, 646 - t, '#0a150f') + [t + 104, t + 204, t + 304].filter((y) => y < 660).map((y) => rayon(x, y, Math.floor(l / 27))).join('') + R(x - 24, t, l + 48, 20, '#6a4020', 'rx="3"') + R(x - 20, t + 14, 12, 646 - t, '#5a3418') + R(x + l + 8, t + 14, 12, 646 - t, '#5a3418');
    const rayons = K_('nt', `<g opacity=".3">${travee(20, 300, 326)}</g>`);
    const fond = rayons + E(1420, 340, 320, 330, U('l'));
    const parquet = R(-40, 180, 1680, 90, U('chene')) + R(-40, 178, 1680, 6, '#e0a868') + fois(18, (i) => L(`M${i * 96 - 20} 184L${800 + (i * 96 - 820) * 1.4} 262`, '#3a1c0c', 2.5, 'opacity=".28"'));
    return ciel(DEFS() + CSS + fond)
      + sol(parquet) + gauche(K_('g', E(208, 450, 184, 240, U('l')) + G(74, 155, meuble(), .82))) + droite(K_('d', archives() + E(200, 250, 230, 250, U('l')) + lampe(200, 40, .9) + lutrin() + encrier()))
      + haut(E(195, 140, 220, 170, U('l')) + G(91, 2, lampe(200, 40, .9) + lutrin() + encrier(), .43));
  }

  DECORS['adr'] = { ...DECORS['adr'], art, fond: 'linear-gradient(#081712,#10302a 46%,#2a3f2b 76%,#170f08)' };
})();
