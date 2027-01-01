(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="arv-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<defs>${lg('j', ['#ffe39a', '#e39a2c', '#8a4a10'])}${lg('ac', ['#46557a', '#f2f7ff', '#93a3c4', '#2f3a5c'], 1)}${lg('br', ['#e88458', '#a8422a', '#601e16'])}${lg('tu', ['#b8e6ff', '#3d7fc4', '#102f60'])}${lg('ro', ['#ffb09a', '#e8384f', '#7a0f24'])}${lg('so', ['#6a4436', '#1f1018'])}${lg('or', ['#fff2b0', '#e0a22e', '#8a5a12'])}</defs>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const treillis = (x, y, l, h, n, vert) => {
    let d = '';
    for (let i = 0; i < n; i++) d += vert ? `M${x} ${y + i * h / n}L${x + l} ${y + (i + 1) * h / n}M${x} ${y + (i + 1) * h / n}H${x + l}` : `M${x + i * l / n} ${y + h}L${x + (i + .5) * l / n} ${y}L${x + (i + 1) * l / n} ${y + h}`;
    const cadre = vert ? `M${x} ${y}v${h}M${x + l} ${y}v${h}` : `M${x} ${y}h${l}M${x} ${y + h}h${l}`;
    return L(d, '#b8741c', 3.500) + L(cadre, ENCRE, 10) + L(cadre, '#f0ac38', 6);
  };
  const face = (x, y, f = 'url(#arv-ac)') => R(x - 15, y - 27, 30, 54, 'none', `rx="15" stroke="${ENCRE}" stroke-width="15"`) + R(x - 15, y - 27, 30, 54, 'none', `rx="15" stroke="${f}" stroke-width="10"`);
  const profil = (x, y) => R(x - 6, y - 27, 12, 54, 'url(#arv-ac)', `rx="6" ${ct()}`);
  /* Le maillon qui cède : ouvert d'un côté, rougi, des éclats. */
  const casse = (x, y) => lueur('arv-c', x, y, 90, 70, '#ff4a5c', 0.85)
    + L(`M${x + 8} ${y - 26}C${x + 22} ${y - 20} ${x + 13} ${y} ${x + 15} ${y + 9}C${x + 16} ${y + 34} ${x - 15} ${y + 34} ${x - 15} ${y + 12}V${y - 12}C${x - 15} ${y - 24} ${x - 10} ${y - 27} ${x - 5} ${y - 28}`, ENCRE, 15)
    + L(`M${x + 8} ${y - 26}C${x + 22} ${y - 20} ${x + 13} ${y} ${x + 15} ${y + 9}C${x + 16} ${y + 34} ${x - 15} ${y + 34} ${x - 15} ${y + 12}V${y - 12}C${x - 15} ${y - 24} ${x - 10} ${y - 27} ${x - 5} ${y - 28}`, '#ff5d6c', 10)
    + L(`M${x + 30} ${y - 22}l20-12M${x + 34} ${y}h22M${x + 28} ${y + 22}l16 14M${x - 30} ${y - 22}l-20-12M${x - 34} ${y}h-22`, '#ffd56a', 3.500);
  /* La grue : elle soulève la charge, et c'est un seul maillon qui décide. */
  const charge = (x, y) => F(`M${x - 74} ${y}l20-16h128l-20 16Z`, '#f29a6a', ct()) + F(`M${x + 54} ${y}l20-16v56l-20 18Z`, '#6a2418', ct()) + R(x - 74, y, 128, 58, 'url(#arv-br)', ct()) + L(`M${x - 74} ${y + 19}h128M${x - 74} ${y + 39}h128M${x - 32} ${y}v19M${x + 12} ${y}v19M${x - 52} ${y + 19}v20M${x - 10} ${y + 19}v20M${x + 32} ${y + 19}v20M${x - 32} ${y + 39}v19M${x + 12} ${y + 39}v19`, '#3a100c', 2);
  function grue() {
    return lueur('arv-g', 190, 360, 210, 300, '#ffb46a', 0.2) + `<ellipse cx="190" cy="648" rx="180" ry="12" fill="#080410" opacity=".55"/>`
      + treillis(30, 70, 46, 556, 12, 1) + treillis(76, 70, 262, 36, 7) + F('M30 70L53 18L76 70Z', 'url(#arv-j)', ct()) + L('M53 18L318 70', '#dfe8ff', 2.500)
      + R(10, 622, 86, 26, 'url(#arv-ac)', `rx="4" ${ct()}`) + R(8, 78, 22, 52, '#39466a', `rx="3" ${ct()}`)
      + R(74, 110, 34, 30, '#24416e', `rx="5" ${ct()}`) + R(80, 116, 22, 14, '#ffe39a')
      + R(196, 104, 56, 24, '#2a3554', `rx="6" ${ct()}`) + rond(224, 122, 9, 'url(#arv-ac)', ct())
      + face(224, 158) + profil(224, 199) + face(224, 240) + profil(224, 281) + casse(224, 326) + profil(224, 372) + face(224, 413) + profil(224, 454)
      + R(208, 476, 32, 22, 'url(#arv-j)', `rx="7" ${ct()}`) + L('M224 498v10q22 8 10 28q-14 18-30 2', ENCRE, 14) + L('M224 498v10q22 8 10 28q-14 18-30 2', '#dfe8ff', 8)
      + L('M216 530L148 570M232 530L290 570', '#dfe8ff', 3) + charge(224, 586);
  }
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
    let loin = '';
    for (let x = 30; x < 1600; x += 110 + h() * 80) { const y = 44 + h() * 40; loin += R(x, y, 56 + h() * 40, 124 - y, '#243a66', 'opacity=".9"') + fois(3, (i) => R(x + 10 + i * 14, y + 12, 6, 7, '#ffd08a', 'opacity=".35"')); }
    const plan = `<g fill="none" stroke="#a9ccff" stroke-width="1.500" opacity=".08">${fois(21, (i) => `<path d="M${i * 80} 0V640"/>`)}${fois(8, (i) => `<path d="M0 ${i * 80 + 30}H1600"/>`)}</g>`;
    /* en haut à droite : le relevé de capacité, une courbe qui bute sur la limite */
    const courbe = G(1215, 118, R(0, 0, 310, 200, '#0b1c40', 'rx="12" stroke="#7fa8e8" stroke-width="2" fill-opacity=".8"') + L('M30 22V168H290', '#a9ccff', 2.500) + L('M30 64H290', '#ff6578', 3, 'stroke-dasharray="9 7"')
      + F('M30 168C90 160 130 120 166 66H286V168Z', '#5cf0b8', 'opacity=".14"') + L('M30 168C90 160 130 120 168 64H286', '#5cf0b8', 5) + lueur('arv-pt', 168, 64, 36, 36, '#ff4a5c', 0.9) + rond(168, 64, 8, '#ff6578', 'stroke="#fff" stroke-width="2.500"'));
    const tuyau = (a, b, r, f) => R(a, 128 - r, b - a, r * 2, f, ct());
    const station = (x, n, c) => R(x - 24, 161, 48, 32, '#170d2a', `rx="7" stroke="${c}" stroke-width="2"`) + T(x, 185, n, 23, c);
    const colis = [[786, 82], [814, 82], [842, 82], [800, 60], [828, 60]].map(([x, y]) => R(x, y, 26, 22, 'url(#arv-j)', `rx="3" ${ct(2)}`) + L(`M${x + 13} ${y}v22`, '#8a4a10', 2.500)).join('');
    const chaine = sol(DEFS + loin + R(0, 124, 1600, 136, 'url(#arv-so)') + L('M0 125H1600', '#d9925a', 3) + lueur('arv-s', 910, 128, 130, 80, '#ff4a5c', 0.65)
      + tuyau(-10, 876, 22, 'url(#arv-tu)') + tuyau(876, 944, 8, 'url(#arv-ro)') + tuyau(944, 1610, 22, 'url(#arv-tu)')
      + F('M868 104L884 119V137L868 152ZM952 104L936 119V137L952 152Z', 'url(#arv-ro)', ct()) + L('M912 118l-5 10 10 4-6 8', '#fff3dc', 2.500)
      + [530, 670, 990, 1120].map((x) => R(x - 7, 100, 14, 56, 'url(#arv-ac)', `rx="4" ${ct()}`)).join('')
      + station(600, 1, '#cfe6ff') + station(750, 2, '#cfe6ff') + station(910, 3, '#ff8a96') + station(1056, 4, '#cfe6ff') + colis
      + L('M1090 152V209H556V158', '#5cf0b8', 3, 'stroke-dasharray="2 10"') + F('M548 166l8-14 8 14Z', '#5cf0b8'));
    const css = '<style>@media(min-width:701px) and (max-width:1500px){.arv-c{transform:translate(-55px,0)}.arv-g{transform:scale(.55);transform-origin:0px 700px}.arv-d{transform:scale(.55);transform-origin:400px 700px}}</style>';
    /* téléphone : la grue entière à gauche, la balance entière à droite */
    const tel = haut(DEFS + G(4, 14, treillis(12, 28, 24, 242, 9, 1) + treillis(36, 28, 104, 20, 4) + R(4, 268, 40, 12, 'url(#arv-ac)', `rx="3" ${ct()}`)
      + R(100, 48, 36, 12, '#2a3554', ct()) + G(118, 80, face(0, 0), 0.75) + G(118, 110, profil(0, 0), 0.75) + G(118, 142, casse(0, 0), 0.75) + G(118, 176, profil(0, 0), 0.75)
      + G(118, 208, face(0, 0), 0.75) + L('M118 228v8M118 236L88 254M118 236l30 18', '#dfe8ff', 2.500) + G(118, 254, charge(0, 0), 0.5)) + G(193, 40, balance(), 0.47, 0));
    return ciel(DEFS + plan + etoiles(h, 40, 220, '#cfe0ff') + `<g class="arv-c">${courbe}</g><style>@media(max-width:700px){.arv-c{display:none}}</style>`)
      + chaine + gauche(css + DEFS + `<g class="arv-g">${grue()}</g>`) + droite(css + DEFS + `<g class="arv-d">${G(6, 32, balance(), 0.95)}</g>`) + tel;
  }
  DECORS['architecture-valeur'] = { ...DECORS['architecture-valeur'], art, fond: 'linear-gradient(#0a1c40,#163a6e 48%,#6a4a6e 80%,#2a1420)' };
})();
