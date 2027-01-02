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
  /* La maison emportée : une cabane en planches soulevée par une grappe de ballons. Repère 400 x 700, sol à y = 690. */
  function envol(tel) {
    const C = [['#ffd9d0', '#ff6f86', '#a02458'], ['#fff0bc', '#ffbe45', '#b0641c'], ['#d4fdf6', '#3fd0c4', '#14687c'], ['#eadcff', '#a783f0', '#4c2f96'], ['#ffe0f2', '#f783c4', '#93307c'], ['#dcecff', '#68a8f4', '#27509c'], ['#fffaf0', '#f5dcb4', '#a8807c']];
    const grads = '<defs>' + C.map((c, i) => `<radialGradient id="mg-b${i}" cx=".34" cy=".28" r=".82"><stop offset="0" stop-color="${c[0]}"/><stop offset=".42" stop-color="${c[1]}" stop-opacity=".95"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')
      + lg('planche', ['#e8ac74', '#b8734a', '#85492f'], 1, 0) + lg('cote', ['#85492f', '#4c2638'], 1, 0) + lg('toit', ['#d46a70', '#8a3458']) + lg('toit2', ['#a8445f', '#552048'], 1, 1) + lg('brique', ['#d88870', '#7a3444'], 1, 0) + lg('feu', ['#fff4c0', '#ffaa48']) + '</defs>';
    const N = [200, 366];
    /* [x, y, rayon, couleur], du fond vers l'avant */
    const B = [[118, 78, 40, 3], [188, 50, 42, 5], [262, 66, 40, 2], [72, 132, 39, 2], [328, 128, 40, 4], [150, 112, 42, 6], [232, 108, 43, 0], [294, 188, 41, 3], [56, 200, 38, 4], [348, 202, 36, 1], [106, 178, 43, 1], [196, 166, 46, 4], [262, 158, 40, 5], [86, 250, 38, 5], [318, 256, 38, 2], [150, 232, 44, 2], [242, 226, 45, 1], [196, 268, 40, 0], [128, 292, 33, 3], [270, 288, 34, 6]];
    const fils = B.map(([x, y, r], i) => { const yn = y + r * 1.18 + 5; return L(`M${x} ${yn}Q${(x + N[0]) / 2 + (i % 2 ? 9 : -9)} ${(yn + N[1]) / 2 + 12} ${N[0]} ${N[1]}`, '#fff0d4', 1.3, 'opacity=".75"'); }).join('');
    const ballon = ([x, y, r, c]) => {
      const ry = r * 1.18;
      return `<path d="M${x} ${y + ry}C${x - r * 0.55} ${y + ry * 0.86} ${x - r} ${y + ry * 0.4} ${x - r} ${y - ry * 0.08}C${x - r} ${y - ry * 0.66} ${x - r * 0.56} ${y - ry} ${x} ${y - ry}C${x + r * 0.56} ${y - ry} ${x + r} ${y - ry * 0.66} ${x + r} ${y - ry * 0.08}C${x + r} ${y + ry * 0.4} ${x + r * 0.55} ${y + ry * 0.86} ${x} ${y + ry}Z" fill="url(#mg-b${c})" fill-opacity=".96" stroke="${ENCRE}" stroke-width="2.5"/>`
        + F(`M${x} ${y + ry - 1}l-6 8q6 3 12 0z`, C[c][2], `stroke="${ENCRE}" stroke-width="2" stroke-linejoin="round"`)
        + `<ellipse cx="${x - r * 0.42}" cy="${y - ry * 0.45}" rx="${r * 0.17}" ry="${r * 0.31}" transform="rotate(34 ${x - r * 0.42} ${y - ry * 0.45})" fill="#fff" opacity=".82"/>` + rond(x - r * 0.62, y - ry * 0.1, r * 0.065, '#fff', 'opacity=".7"')
        + L(`M${x + r * 0.76} ${y + ry * 0.18}Q${x + r * 0.55} ${y + ry * 0.66} ${x + r * 0.12} ${y + ry * 0.82}`, '#ffe6c8', 3, 'opacity=".55"');
    };
    const k = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
    /* rangées de bardeaux dans un pan de toit : a→b en haut, d→c en bas */
    const bardeaux = (a, b, c, d, n, m) => fois(n, (i) => {
      const P = (u, v) => { const g = [a[0] + (d[0] - a[0]) * v, a[1] + (d[1] - a[1]) * v], h = [b[0] + (c[0] - b[0]) * v, b[1] + (c[1] - b[1]) * v]; return `${(g[0] + (h[0] - g[0]) * u).toFixed(1)} ${(g[1] + (h[1] - g[1]) * u).toFixed(1)}`; };
      const v = (i + 1) / n; let s = `M${P(0, v)}`;
      for (let j = 0; j < m; j++) s += `Q${P((j + 0.5) / m, v + 0.34 / n)} ${P((j + 1) / m, v)}`;
      return L(s, '#3d1438', 2.2, 'opacity=".85"') + L(s, '#ff9c8c', 1, 'opacity=".45" transform="translate(0 -2.5)"') + fois(m, (j) => L(`M${P((j + (i % 2) * 0.5) / m, v - 1 / n)}L${P((j + (i % 2) * 0.5) / m, v)}`, '#3d1438', 1.6, 'opacity=".55"'));
    });
    const cabane =
      /* dessous : les solives arrachées */
      F('M92 590L240 590 316 566 316 580 240 608 92 608Z', '#5a2c34', k) + [106, 142, 178, 214].map((x) => R(x, 606, 13, 11, '#3c1c2c', `rx="2" ${k}`) + L(`M${x + 6} 617q-5 9 2 17`, '#c89870', 2)).join('')
      /* côté */
      + F('M240 482L316 462V568L240 592Z', U('cote'), k) + fois(5, (i) => L(`M240 ${501 + i * 19}L316 ${480 + i * 18}`, '#341628', 2, 'opacity=".8"'))
      /* pignon de face */
      + F('M92 482L166 410 240 482V592H92Z', U('planche'), k) + fois(7, (i) => L(`M${110 + i * 18.5} ${i < 4 ? 482 - (i + 1) * 18 : 482 - (7 - i) * 18}V592`, '#6a3428', 2, 'opacity=".75"')) + fois(8, (i) => rond(101 + i * 18.5, 585, 1.8, '#44202c'))
      /* porte en planches et ses pentures */
      + R(112, 512, 46, 80, '#7c3f36', `rx="3" ${k}`) + L('M127 514v76M142 514v76', '#4c2430', 2) + L('M113 528h24M113 572h24', '#2c1c34', 5) + rond(149, 553, 3.5, '#ffd27a', `stroke="${ENCRE}" stroke-width="1.5"`) + R(106, 592, 58, 8, '#9a5c40', `rx="2" ${k}`)
      /* hublot éclairé */
      + rond(203, 536, 22, U('feu'), `stroke="${ENCRE}" stroke-width="3"`) + rond(203, 536, 24, 'none', 'stroke="#f0bc84" stroke-width="5"') + rond(203, 536, 27, 'none', `stroke="${ENCRE}" stroke-width="2.5"`) + L('M203 515v42M182 536h42', '#7c3f36', 3)
      /* toit : pan droit, puis les deux rives du pignon */
      + F('M166 398L250 378 338 466 256 492Z', U('toit2'), k) + bardeaux([166, 398], [250, 378], [338, 466], [256, 492], 6, 6)
      + R(264, 372, 30, 56, U('brique'), k) + R(259, 364, 40, 12, '#b8685c', `rx="2" ${k}`) + L('M265 390h28M265 406h28M278 376v14M272 390v16M285 406v18', '#5a2438', 1.8)
      + F('M74 492L166 398 256 492 242 500 166 422 88 500Z', U('toit'), k) + L('M80 491L166 403 250 491', '#ffb09c', 2.5, 'opacity=".8"') + L('M166 398L250 378', '#ffb09c', 3)
      /* le panneau cloué */
      + G(166, 468, R(-36, -20, 72, 40, '#fbe6c0', `rx="6" ${k}`) + R(-31, -15, 62, 30, 'none', 'rx="3" stroke="#b8734a" stroke-width="1.5"') + rond(-27, -11, 2.2, '#6a3428') + rond(27, -11, 2.2, '#6a3428') + T(0, 11, '5.6', 31, '#33203f'), 1, -3)
      + L('M92 482V592M240 482V592', '#f8c894', 2, 'opacity=".55" transform="translate(3 0)"');
    const fumee = [[292, 348, 9], [305, 332, 12], [324, 320, 15]].map(([x, y, r]) => rond(x, y, r, '#f4e4ee', 'opacity=".4"')).join('');
    /* au sol : l'ombre, le piquet, le câble lâché, la poussière */
    const corde = (d, e) => L(d, ENCRE, e + 4) + L(d, '#d8b078', e) + L(d, '#8a5a40', e * 0.5, 'stroke-dasharray="2 6"');
    const sol0 = '<ellipse cx="196" cy="680" rx="118" ry="11" fill="#12062a" opacity=".5"/>'
      + corde('M120 606C112 632 140 640 128 658', 5) + L('M128 658l-8 12M128 658l1 14M128 658l9 11', '#e8c894', 2)
      + corde('M330 664C290 690 262 662 290 654S350 670 312 682C270 692 240 670 222 681', 5) + L('M222 681l-13-4M222 681l-12 4M222 681l-9 8', '#e8c894', 2)
      + F('M336 644l14 2-5 40h-8z', U('planche'), k) + rond(342, 654, 8, 'none', `stroke="${ENCRE}" stroke-width="6"`) + rond(342, 654, 8, 'none', 'stroke="#d6d0f8" stroke-width="2.5"')
      + [[70, 678, 16], [92, 682, 10], [290, 632, 0]].map(([x, y, r]) => r ? `<ellipse cx="${x}" cy="${y}" rx="${r * 1.5}" ry="${r * 0.6}" fill="#f4d0c4" opacity=".35"/>` : '').join('');
    const amarres = [[104, 476], [166, 404], [256, 390], [326, 462]].map(([x, y]) => L(`M${N[0]} ${N[1]}L${x} ${y}`, ENCRE, 4.5) + L(`M${N[0]} ${N[1]}L${x} ${y}`, '#e8c894', 2)).join('');
    const tout = grads + sol0 + fumee + fils + B.map(ballon).join('') + G(0, -8, cabane, 1, 0) + G(0, -8, amarres) + rond(200, 358, 7, 'none', `stroke="${ENCRE}" stroke-width="6"`) + rond(200, 358, 7, 'none', 'stroke="#ffe3a8" stroke-width="2.5"');
    return tel ? tout.replace(/(id="|url\(#)mg-(b\d|planche|cote|toit2?|brique|feu)/g, '$1mgt-$2') : tout;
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
    const neuf = '<ellipse cx="200" cy="250" rx="200" ry="250" fill="url(#mg-aube)" opacity=".45"/>' + envol();
    const tel = '<circle cx="284" cy="130" r="150" fill="url(#mg-aube)"/>' + R(0, 282, 390, 12, U('eau')) + G(82, 150, bloc(false, '4.6'), 0.52) + fois(3, (i) => F(`M${146 + i * 22} 158l20-12-20-12 7 12z`, '#fff3dc', K)) + preavis(80, 246, 0.6) + G(186, -2, envol(true), 0.43);
    return ciel(fond) + sol(fleuve) + gauche('<g class="mg-g">' + ancien + '</g>') + droite('<g class="mg-d">' + neuf + '</g>') + haut(tel);
  }
  DECORS['migration-modele'] = { ...DECORS['migration-modele'], art, fond: 'linear-gradient(100deg,#1a1a4a00 30%,#ffb48a44 100%),linear-gradient(#1c1e54,#47478c 36%,#9a7cb0 62%,#eaa89c 82%,#2c2250)' };
})();
