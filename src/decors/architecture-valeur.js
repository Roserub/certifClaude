(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="arv-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<defs>${lg('j', ['#ffe39a', '#e39a2c', '#8a4a10'])}${lg('ac', ['#46557a', '#f2f7ff', '#93a3c4', '#2f3a5c'], 1)}${lg('br', ['#e88458', '#a8422a', '#601e16'])}${lg('tu', ['#b8e6ff', '#3d7fc4', '#102f60'])}${lg('ro', ['#ffb09a', '#e8384f', '#7a0f24'])}${lg('so', ['#6a4436', '#1f1018'])}${lg('or', ['#fff2b0', '#e0a22e', '#8a5a12'])}</defs>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* Le signe du bâtiment : la tour d'étages empilés, et l'étage rose fissuré qui cède. Dessiné aux cotes de l'enseigne. */
  function enseigne() {
    const fen = (x, y) => R(x, y, 48, 58, '#fff6bc', `rx="8" stroke="${ENCRE}" stroke-width="8"`);
    const large = (x, y) => F(`M${x + 345} ${y + 4}L${x + 394} ${y + 30}V${y + 112}H${x + 60}L${x + 18} ${y + 84}H${x + 345}Z`, '#6a2a50') + R(x, y, 348, 86, '#ff9a80', `rx="12" stroke="${ENCRE}" stroke-width="6"`) + L(`M${x + 12} ${y + 5}H${x + 336}`, '#ffc4b0', 5) + [25, 88, 151, 214, 277].map((d) => fen(x + d, y + 14)).join('');
    const etroit = (x, y, f = 3) => fois(3, (i) => R(x + i * 119, y - 14, 108, 100, '#ff7448', `rx="9" stroke="${ENCRE}" stroke-width="5"`) + (f ? fen(x + i * 119 + 29, y + 4) : ''));
    return lueur('arv-g', 350, 640, 340, 520, '#ffb46a', 0.22)
      + etroit(154, 1062, 0) + R(292, 1064, 62, 96, '#fff6bc', `stroke="${ENCRE}" stroke-width="8"`) + L('M323 1068V1156', ENCRE, 8) + etroit(141, 866) + etroit(169, 476) + etroit(172, 280)
      + lueur('arv-c', 396, 710, 240, 130, '#ff4a8c', 0.9) + R(258, 662, 278, 96, '#ffb0d8', `rx="14" stroke="${ENCRE}" stroke-width="8"`) + R(270, 674, 254, 72, 'none', 'stroke="#ff5d9c" stroke-width="7" rx="6"')
      + large(165, 953) + large(162, 757) + large(138, 562) + large(148, 366) + large(155, 170)
      + L('M358 676L380 702L356 716L392 750', ENCRE, 13) + L('M210 690l-34-14M204 724h-40M560 690l34-16M566 724h40', '#ffd56a', 9)
      + rond(322, 133, 32, '#fff6c0', 'opacity=".25"') + rond(322, 133, 15, '#fff6c0')
      + R(100, 1154, 490, 28, 'url(#arv-ac)', `rx="12" ${ct(5)}`);
  }
  /* (x, y) : la lampe du sommet. */
  const signe = (x, y, k) => G(x - 322 * k, y - 133 * k, enseigne(), k);
  /* La balance : ce que l'option rapporte contre ce qu'elle coûte. */
  function balance() {
    const plateau = (x, y, q) => L(`M${x} ${y - 138}L${x - 62} ${y}M${x} ${y - 138}L${x + 62} ${y}M${x} ${y - 138}V${y - 6}`, '#cfdcf8', 2) + rond(x, y - 138, 7, 'url(#arv-j)', ct(2))
      + (q ? [0, 1, 2].map((c) => fois([6, 9, 4][c], (i) => { const cx = x - 36 + c * 36, cy = y - 3 - i * 9; return `<path d="M${cx - 18} ${cy}v7a18 6 0 0 0 36 0v-7Z" fill="url(#arv-or)" ${ct(1.400)}/><ellipse cx="${cx}" cy="${cy}" rx="18" ry="6" fill="#ffe89a" ${ct(1.400)}/>`; })).join('')
        : R(x - 34, y - 38, 68, 38, 'url(#arv-br)', `rx="3" ${ct()}`) + L(`M${x - 34} ${y - 19}h68M${x} ${y - 38}v19M${x - 18} ${y - 19}v19M${x + 18} ${y - 19}v19`, '#3a100c', 2))
      + F(`M${x - 72} ${y}h144q-10 34-72 34t-72-34Z`, 'url(#arv-ac)', ct()) + L(`M${x - 66} ${y + 3}h132`, '#fff', 2);
    return lueur('arv-b', 200, 330, 220, 260, '#ffd58a', 0.2) + `<ellipse cx="200" cy="650" rx="150" ry="13" fill="#080410" opacity=".55"/>`
      + F('M110 646q8-40 56-46h68q48 6 56 46Z', 'url(#arv-j)', ct()) + R(94, 636, 212, 14, 'url(#arv-br)', `rx="5" ${ct()}`)
      + F('M186 600L192 190h16L214 600Z', 'url(#arv-j)', ct()) + L('M196 210V580', '#fff3c0', 2.500, 'opacity=".7"') + R(176, 560, 48, 14, 'url(#arv-ac)', `rx="6" ${ct()}`)
      + G(200, 180, F('M-128-22L128 14l-2 12L-130-10Z', 'url(#arv-j)', ct()) + L('M-124-19L124 16', '#fff3c0', 2, 'opacity=".7"'))
      + rond(200, 178, 19, 'url(#arv-ac)', ct()) + rond(200, 178, 7, 'url(#arv-j)', ct(1.500)) + F('M193 162L200 124l7 38Z', 'url(#arv-j)', ct(2))
      + plateau(74, 300, 0) + plateau(326, 358, 1);
  }
  function art() {
    const h = des(19);
    const plan = `<g fill="none" stroke="#a9ccff" stroke-width="1.500" opacity=".08">${fois(21, (i) => `<path d="M${i * 80} 0V640"/>`)}${fois(8, (i) => `<path d="M0 ${i * 80 + 30}H1600"/>`)}</g>`;
    return ciel(DEFS + plan + etoiles(h, 40, 220, '#cfe0ff'))
      + sol(DEFS + R(0, 124, 1600, 136, 'url(#arv-so)') + L('M0 125H1600', '#d9925a', 3))
      + gauche(DEFS + `<g class="arv-g">${G(200 - 200 * 0.68, 664 - 660 * 0.68, balance(), 0.68)}</g>`)
      + droite(DEFS + `<g class="arv-d">${signe(190, 76, 0.57)}</g>`)
      + haut(DEFS + signe(100, 12, 0.255) + G(192, 36, balance(), 0.47));
  }
  DECORS['architecture-valeur'] = { ...DECORS['architecture-valeur'], art, fond: 'linear-gradient(#0a1c40,#163a6e 48%,#6a4a6e 80%,#2a1420)' };
})();
