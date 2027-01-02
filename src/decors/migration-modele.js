/* Migrer d'un modèle à l'autre : un grand viaduc, du couchant vers l'aube. À gauche l'ancien modèle s'éteint avec son préavis de 60 jours,
   à droite le nouveau s'allume ; entre les deux, le pont qu'il faut traverser. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="mg-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mg-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  const defs = `<defs>${lg('neuf', ['#d4feff', '#3cc4e0', '#1a5a9c'], 1, 1)}${lg('nc', ['#2a7cae', '#0e2c5c'])}${lg('vieux', ['#a098b8', '#5a5278', '#2e2848'], 1, 1)}${lg('vc', ['#3c3458', '#17122a'])}${lg('pierre', ['#f0c4a4', '#a8788c', '#54406c'])}${lg('pg', ['#c9b4d4', '#7a6496', '#3a2c5c'], 1, 0)}${lg('arche', ['#2a1c4a', '#55406c'])}${lg('or', ['#ffe3a8', '#c08a3c', '#6a421c'], 1, 0)}${lg('eau', ['#6a5a92', '#1c1740'])}${halo('mg-aube', '#ffe2a8', 0.85)}${halo('mg-cy', '#8ff4ff', 0.6)}${halo('mg-r', '#ff5470', 0.75)}${halo('mg-l', '#ffd28a', 0.8)}</defs>`;
  /* Un modèle : un bloc en volume dont la face porte un réseau de neurones et le numéro. Centré en (0,0), face 180 x 180. */
  function bloc(neuf, nom) {
    const trait = neuf ? '#f4ffff' : '#bdb4d4', N = [[-56, [-50, -14, 22]], [0, [-62, -32, -2]], [56, [-46, -10]]];
    let liens = '', noeuds = '';
    N.forEach(([x, ys], i) => { ys.forEach((y) => { if (N[i + 1]) N[i + 1][1].forEach((z) => { liens += `M${x} ${y}L${N[i + 1][0]} ${z}`; }); noeuds += (neuf ? rond(x, y, 16, 'url(#mg-cy)') : '') + rond(x, y, 8.5, neuf ? '#fff' : '#8a82a4', K); }); });
    return F('M-90-90L-52-126H128L90-90z', neuf ? '#e4ffff' : '#a59cc0', K) + F('M90-90L128-126V54L90 90z', neuf ? U('nc') : U('vc'), K) + R(-90, -90, 180, 180, neuf ? U('neuf') : U('vieux'), `rx="6" ${K}`) + R(-76, -76, 152, 152, neuf ? '#0c4a78' : '#2a2444', `rx="14" opacity=".78" stroke="${trait}" stroke-width="2.5"`)
      + L(liens, trait, 2, `opacity="${neuf ? 0.6 : 0.28}"`) + noeuds + T(0, 62, nom, 44, neuf ? '#fff' : '#cfc6e4', `stroke="${ENCRE}" stroke-width="6" paint-order="stroke"`) + L('M-84-84H84', '#fff', 3, `opacity="${neuf ? 0.9 : 0.35}"`)
      + (neuf ? '' : L('M52-90l-14 24 16 14-20 30M-90 30l22 8 4 22', '#14102a', 3.5)) + fois(3, (i) => L(`M101 ${-66 + i * 40}l16-16`, trait, 4, 'opacity=".45"'));
  }
  /* La pile qui porte un modèle ; le haut est au niveau y, le pied plonge dans le fleuve. */
  const pile = (x, y, l) => `<ellipse cx="${x}" cy="690" rx="${l * 0.7}" ry="12" fill="#150c30" opacity=".55"/>` + F(`M${x - l / 2} ${y + 18}h${l}l12 ${670 - y}h-${l + 24}z`, U('pg'), K) + fois(Math.floor((660 - y) / 34), (i) => L(`M${x - l / 2 - 5} ${y + 52 + i * 34}h${l + 10}M${x + (i % 2 ? -34 : 28)} ${y + 52 + i * 34}v-34`, '#2a1c4a', 2, 'opacity=".6"')) + R(x - l / 2 - 16, y, l + 32, 20, U('pg'), `rx="4" ${K}`) + L(`M${x - l / 2 - 12} ${y + 3}h${l + 24}`, '#fff0dc', 2, 'opacity=".7"');
  /* Le calendrier du préavis. */
  const preavis = (x, y, s) => G(x, y, R(-42, -40, 92, 92, '#150c30', 'rx="10" opacity=".45"') + R(-46, -46, 92, 92, '#fff3dc', `rx="10" ${K}`) + R(-46, -46, 92, 28, '#d9466b', `rx="9" ${K}`) + [-22, 22].map((a) => R(a - 4, -56, 8, 20, U('or'), `rx="4" ${K}`)).join('') + T(0, 26, '60', 42, '#33203f') + T(0, 40, 'jours', 13, '#33203f'), s, -5);
  /* Quatre voyants : actif, legacy, déprécié, retiré (éteint). */
  const etats = (x, y, n) => G(x, y, R(-74, -17, 148, 34, U('vc'), `rx="17" ${K}`) + ['#55e39a', '#ffd257', '#ff9440', '#3a2040'].map((c, i) => (i === n ? rond(-51 + i * 34, 0, 18, c, 'opacity=".4"') : '') + rond(-51 + i * 34, 0, 10, c, `${K} opacity="${i === n ? 1 : 0.3}"`)).join('') + L('M46-5l10 10m0-10l-10 10', '#ff5470', 3));
  /* Le signe du bâtiment : la maison arrachée à son socle par sa grappe de ballons. Largeur 400, socle à y = 690. */
  function envol() {
    const ballon = (x, y, r, c) => { const ry = r * 1.12; return `<ellipse cx="${x + 7}" cy="${y + 4}" rx="${r}" ry="${ry}" fill="#1a0b2e" opacity=".4"/><ellipse cx="${x}" cy="${y}" rx="${r + 4}" ry="${ry + 4}" fill="${c}" opacity=".25"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${c}" stroke="${ENCRE}" stroke-width="3.5"/>` + L(`M${x - r * 0.62} ${y - ry * 0.18}Q${x - r * 0.48} ${y - ry * 0.62} ${x - r * 0.05} ${y - ry * 0.68}`, '#fff', 7, 'opacity=".75"'); };
    const B = [[130, 222, 58, '#ff86ee'], [272, 214, 58, '#6ff4ff'], [200, 180, 62, '#ffee4a'], [94, 310, 58, '#ffa23c'], [310, 304, 58, '#eed4ff'], [200, 290, 70, '#ff7a9c'], [146, 372, 48, '#6ff4ff'], [260, 370, 50, '#fff3b0']];
    return [[130, 270], [94, 370], [146, 420], [200, 360], [260, 420], [310, 360], [272, 270]].map(([x, y]) => L(`M${x} ${y}L200 484`, '#f0d090', 2.5)).join('') + B.map((b) => ballon(...b)).join('')
      + R(112, 548, 176, 96, '#ff9c8c', K) + F('M288 548l18 10v96l-18-10z', '#b85078', K)
      + [132, 238].map((x) => R(x, 570, 32, 40, '#fff4a8', `rx="4" ${K}`) + L(`M${x + 16} 572v36M${x + 2} 590h28`, '#c4703c', 2.5)).join('') + R(177, 574, 46, 70, '#fff0b0', `rx="4" ${K}`) + L('M200 576v66', ENCRE, 3)
      + F('M76 558L200 478 324 558z', '#a88cff', K) + L('M82 555L200 480 318 555z', '#fff0ff', 5) + rond(200, 528, 18, '#fffbe0', K)
      + L('M132 650l-5 24M200 650v24M268 650l5 24', '#f0d090', 4) + R(76, 672, 248, 24, '#ff7a45', `rx="4" ${K}`) + T(200, 692, '5.6', 22, '#fff', `stroke="${ENCRE}" stroke-width="5" paint-order="stroke"`);
  }
  function art() {
    const h = des(77);
    const css = '<style>@media(max-width:700px){.mg-v{display:none}}</style>';
    const monts = (base, t, c, o) => { let d = `M0 640V${base}`; for (let x = 0; x <= 1600; x += 100) d += `L${x} ${(base - h() * t * (Math.abs(x - 800) < 400 ? 0.4 : 1)).toFixed(0)}`; return F(d + 'V640z', c, `opacity="${o}"`); };
    const nuage = (x, y, s, o, c) => G(x, y, F('M-120 30C-140 30-140-8-104-8C-100-42-48-50-30-22C-12-58 56-52 62-14C92-30 128-8 116 12C142 12 142 30 120 30Z', c), s, 0, `opacity="${o}"`);
    const fond = css + defs + '<g class="mg-v">' + etoiles(h, 70, 260).replace(/cx="(\d+)/g, (m, x) => `cx="${Math.round(x * 0.4)}`) + '<ellipse cx="1420" cy="520" rx="520" ry="420" fill="url(#mg-aube)"/>' + nuage(1310, 150, 1.1, 0.5, '#ffe6da') + nuage(1500, 300, 0.75, 0.55, '#ffd9d0') + nuage(190, 400, 1, 0.22, '#b8a4d8') + '</g>'
      + monts(540, 110, '#7a6aa4', 0.5) + monts(600, 80, '#4e3f7a', 0.75);
    /* Sous la vidéo : le fleuve seul et ses reflets. */
    const fleuve = R(0, 180, 1600, 80, U('eau'), 'opacity=".85"') + fois(40, (i) => L(`M${(i * 211) % 1560} ${190 + (i * 37) % 64}h${30 + (i * 17) % 50}`, '#ffd0b0', 2.5, 'opacity=".35"'));
    const ancien = pile(170, 500, 150) + G(152, 409, bloc(false, '4.6')) + etats(160, 538, 2) + preavis(330, 450, 1) + rond(268, 292, 34, 'url(#mg-r)') + rond(268, 292, 9, '#ff5470', K);
    const neuf = '<ellipse cx="200" cy="300" rx="200" ry="230" fill="url(#mg-cy)" opacity=".7"/>' + G(-26, -90, envol(), 1.13);
    const tel = '<circle cx="284" cy="130" r="150" fill="url(#mg-aube)"/>' + R(0, 282, 390, 12, U('eau')) + G(82, 150, bloc(false, '4.6'), 0.52) + fois(3, (i) => F(`M${146 + i * 22} 158l20-12-20-12 7 12z`, '#fff3dc', K)) + preavis(80, 246, 0.6) + G(170, -44, envol(), 0.48);
    return ciel(fond) + sol(fleuve) + gauche('<g class="mg-g">' + ancien + '</g>') + droite('<g class="mg-d">' + neuf + '</g>') + haut(tel);
  }
  DECORS['migration-modele'] = { ...DECORS['migration-modele'], art, fond: 'linear-gradient(100deg,#1a1a4a00 30%,#ffb48a44 100%),linear-gradient(#1c1e54,#47478c 36%,#9a7cb0 62%,#eaa89c 82%,#2c2250)' };
})();
