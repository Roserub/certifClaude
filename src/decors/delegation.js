/* Déléguer : le poste de travail partagé. La table de l'humain (il signe), celle de la machine, et les six étapes réparties entre Claude, le code et l'humain. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const CL = '#f0794a', CO = '#2fc0c4', HU = '#a97be8';
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('dg-bois', ['#d29158', '#8e5230', '#52291a'])}${lg('dg-acier', ['#9fc0d6', '#466482', '#1c2c48'])}${lg('dg-or', ['#fff0ba', '#cf9a3c', '#6f4612'], 1, 0)}${lg('dg-pap', ['#fffaf0', '#e4d4bc'])}${lg('dg-ecran', ['#123a54', '#06142a'])}${lg('dg-verre', ['#ff9b78', '#b5452c'], 1, 0)}</defs>`;
  const E = 'stroke="#160a14" stroke-width="3" stroke-linejoin="round"';
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0a0410" opacity=".5"/>`;
  const etoile = (x, y, r, c) => fois(8, (i) => L(`M${x} ${y - r * 0.28}V${y - r}`, c, r * 0.22, `transform="rotate(${i * 45 + 10} ${x} ${y})"`)) + rond(x, y, r * 0.25, c);
  const MAIN = 'M-11 17C-17 10-22 1-21-3s6-3 9 2l3 4V-16c0-6 7-6 7 0V-3V-21c0-6 8-6 8 0V-3V-18c0-6 7-6 7 0V-1V-11c0-6 7-5 7 0V6c0 9-6 15-14 15H-1c-5 0-7-1-10-4z';
  const emb = (x, y, q, r) => rond(x, y, r, { c: CL, k: CO, h: HU }[q], E) + (q === 'c' ? etoile(x, y, r * 0.72, '#fff4e8') : q === 'k' ? T(x, y + r * 0.34, '{ }', r, '#052a30') : G(x, y, F(MAIN, '#fff4ff'), r / 30));
  const table = (c, x0, x1) => ombre(200, 668, 190, 12) + R(x0 + 24, 560, 18, 108, `url(#${c})`, E) + R(x1 - 42, 560, 18, 108, `url(#${c})`, E) + F(`M${x0} 538l20-16H${x1 + 20}L${x1} 538Z`, c === 'dg-bois' ? '#e6ad72' : '#b9d6e8', E) + R(x0, 538, x1 - x0, 26, `url(#${c})`, `rx="4" ${E}`);
  /* La place de l'humain : la lampe, le dossier à signer, ses lunettes, sa tasse, son tampon. */
  function humain() {
    return lueur('dg-lh', 190, 430, 210, 190, '#ffb866', 0.55) + table('dg-bois', 4, 368)
      + ombre(78, 536, 56, 8) + R(40, 518, 76, 14, 'url(#dg-or)', `rx="6" ${E}`) + L('M78 516L42 400 112 314', '#160a14', 16) + L('M78 516L42 400 112 314', 'url(#dg-or)', 9) + rond(42, 400, 11, 'url(#dg-or)', E)
      + F('M98 290q52-26 92 14l26 46-122 22q-14-46 4-82Z', '#2f8a6a', E) + `<ellipse cx="155" cy="362" rx="62" ry="12" transform="rotate(-11 155 362)" fill="#fff2c0" stroke="#160a14" stroke-width="3"/>` + F('M100 374L120 530H310L214 352Z', '#ffd88a', 'opacity=".14"')
      + F('M120 534l30-52h148l-14 52Z', 'url(#dg-pap)', E) + L('M158 494h108M152 505h96', '#8a7468', 4) + L('M176 524q10-18 18-4t16-6q10-10 12 4t22-6', '#3a2a8a', 4) + L('M238 522L292 464', '#160a14', 13) + L('M240 520L292 464', HU, 8) + F('M234 528l4-14 9 8Z', 'url(#dg-or)')
      + R(306, 478, 44, 56, '#5a8ac0', `rx="8" ${E}`) + L('M350 490q22 2 18 18t-20 16', '#5a8ac0', 9) + `<ellipse cx="328" cy="479" rx="22" ry="6" fill="#3a1c10" stroke="#160a14" stroke-width="3"/>` + L('M318 466q-10-12 2-24t0-22M336 462q-8-10 2-20', '#fff0e0', 4, 'opacity=".45"')
      + G(70, 530, `<g fill="#bfe4ff" fill-opacity=".35" stroke="#160a14" stroke-width="5"><ellipse cx="-2" rx="19" ry="12"/><ellipse cx="44" rx="19" ry="12"/></g>` + L('M17-3q4-4 8 0M-21-2l-16-14', '#160a14', 4))
      + emb(200, 616, 'h', 28);
  }
  /* La place de la machine : l'écran où Claude travaille, le boîtier où le code applique la règle. */
  function machine() {
    return lueur('dg-lm', 210, 400, 210, 200, '#5fc8ff', 0.4) + table('dg-acier', 22, 380)
      + ombre(160, 530, 70, 9) + R(142, 476, 36, 50, 'url(#dg-acier)', E) + R(110, 514, 100, 16, 'url(#dg-acier)', `rx="7" ${E}`)
      + R(38, 270, 246, 212, 'url(#dg-acier)', `rx="18" ${E}`) + R(50, 282, 222, 180, 'url(#dg-ecran)', `rx="10" ${E}`) + etoile(104, 348, 38, CL) + L('M164 328h86M164 350h64M164 372h76', '#bfeeff', 7, 'opacity=".8"')
      + R(70, 408, 182, 36, '#1f7a52', `rx="18" ${E}`) + L('M92 426l9 9 16-19', '#eafff2', 6) + L('M134 426h96', '#eafff2', 7) + F('M56 288h80L60 380Z', '#fff', 'opacity=".07"')
      + ombre(320, 532, 56, 8) + R(274, 370, 96, 164, 'url(#dg-acier)', `rx="10" ${E}`) + R(286, 384, 72, 44, 'url(#dg-ecran)', `rx="6" ${E}`) + T(322, 415, '{ }', 30, CO) + fois(4, (i) => R(286, 442 + i * 18, 72, 9, '#0c1830', 'rx="4"') + rond(346, 446.5 + i * 18, 3.5, i < 3 ? '#6ee49a' : '#ffc24a'))
      + F('M80 536l16-22h130l10 22Z', '#2a3c5c', E) + L('M102 522h112M96 530h126', '#9fc0d6', 3, 'stroke-dasharray="7 5"') + emb(166, 616, 'c', 28) + emb(232, 616, 'k', 28);
  }
  const ICONE = [
    rond(-5, -5, 12, 'none', 'stroke="#3a2140" stroke-width="5"') + L('M4 5L17 18', '#3a2140', 7),
    R(-17, -15, 34, 32, '#fff', 'rx="4" stroke="#3a2140" stroke-width="3.5"') + R(-17, -15, 34, 9, '#c8475a') + L('M-8 5l5 6 11-12', '#2f8f6a', 4.5),
    R(-20, -16, 40, 32, '#fff', 'rx="3" stroke="#3a2140" stroke-width="3.5"') + F('M-16 11L-5-1 2 7 8 1 16 11Z', '#3e7fa8') + rond(8, -7, 4, '#f2b33d'),
    F('M0-18L19-9V3Q16 14 0 20-16 14-19 3V-9Z', '#ffd36b', 'stroke="#3a2140" stroke-width="3.5"') + L('M0-8V5M0 12v0', '#3a2140', 5),
    [11, 2, -7].map((y) => `<ellipse cx="0" cy="${y}" rx="17" ry="6.5" fill="#f2b33d" stroke="#5a370c" stroke-width="3"/>`).join('') + T(0, -3, '€', 13, '#5a370c'),
    R(-20, -13, 40, 28, '#fff', 'rx="3" stroke="#3a2140" stroke-width="3.5"') + L('M-18-11L0 4 18-11', '#3a2140', 3.5),
  ];
  const QUI = ['c', 'k', 'ch', 'h', 'k', 'c'], COL = { c: CL, k: CO, h: HU };
  const carte = (x, y, i, l, ht) => {
    const [a, b] = QUI[i];
    return R(x + 5, y + 7, l, ht, '#0a0410', 'rx="10" opacity=".45"') + R(x, y, l, ht, 'url(#dg-pap)', `rx="10" ${E}`) + R(x + 2, y + ht - 16, l - 4, 14, COL[a], 'rx="5"') + (b ? R(x + l / 2, y + ht - 16, l / 2 - 2, 14, COL[b], 'rx="5"') : '') + (l < 70 ? T(x + 12, y + 18, i + 1, 16, '#6a4660') + G(x + l / 2, y + 40, ICONE[i], 0.8) : T(x + 16, y + 26, i + 1, 22, '#6a4660') + G(x + l / 2 + 6, y + ht / 2 - 10, ICONE[i]));
  };
  const etapes = fois(6, (i) => { const x = 506 + i * 100; return carte(x, 62, i, 88, 98) + (QUI[i][1] ? emb(x + 26, 182, QUI[i][0], 21) + emb(x + 64, 182, QUI[i][1], 21) : emb(x + 44, 182, QUI[i], 24)) + (i < 5 ? L(`M${x + 90} 110h7`, '#ffe6b0', 5) : ''); });
  /* Les paliers d'autonomie, gagnés un à un. */
  const paliers = R(1228, 336, 272, 14, 'url(#dg-or)', `rx="4" ${E}`) + fois(4, (i) => { const x = 1238 + i * 64, ht = 52 + i * 40; return R(x, 336 - ht, 58, ht, i < 2 ? '#a24a44' : '#2a4470', `rx="6" ${E}`) + R(x + 5, 341 - ht, 48, 6, '#fff', 'rx="3" opacity=".3"') + T(x + 29, 326, i, 27, '#fff1dc'); }) + emb(1331, 214, 'c', 28);
  function art() {
    const mur = F('M0 0H820L760 640H0Z', '#c05a3a', 'opacity=".16"') + F('M820 0H1600V640H760Z', '#2a80a8', 'opacity=".18"') + L('M820 0L760 640', '#f0cf8a', 3, 'opacity=".25"')
      + fois(3, (i) => R(20, 300 + i * 70, 290, 7, '#ffb48a', 'opacity=".14"') + fois(8, (k) => R(32 + k * 34, 258 + i * 70 + (k * 7 + i * 5) % 15, 22, 42 - (k * 7 + i * 5) % 15, '#ffb48a', 'opacity=".09" rx="3"')))
      + fois(7, (i) => L(`M${1150 + i * 70} 250V640`, '#7fd8ff', 1.5, 'opacity=".12"')) + fois(6, (i) => L(`M1130 ${300 + i * 60}H1600`, '#7fd8ff', 1.5, 'opacity=".12"'));
    const style = '<style>@media(min-width:701px) and (max-width:1500px){.dg-g{transform:scale(.57);transform-origin:0 700px}.dg-d{transform:scale(.55);transform-origin:400px 700px}}@media(min-width:701px){.dg-t{display:none}}@media(max-width:700px){.dg-e{display:none}}</style>';
    return ciel(defs + style + mur + lueur('dg-a', 1340, 240, 260, 220, '#7fd8ff', 0.16) + G(-30, 0, paliers))
      + sol(R(0, 215, 800, 45, '#4a2418') + R(800, 215, 800, 45, '#142b48') + R(0, 213, 800, 5, '#e6ad72') + R(800, 213, 800, 5, '#8fc8e8') + `<g class="dg-e">${lueur('dg-s', 800, 130, 380, 130, '#ffe0b0', 0.2)}${etapes}</g><g class="dg-t">${fois(4, (i) => { const x = 600 + i * 104, ht = 60 + i * 40; return R(x, 232 - ht, 92, ht, i < 2 ? '#a24a44' : '#2a4470', `rx="8" ${E}`) + R(x + 8, 240 - ht, 76, 8, '#fff', 'rx="4" opacity=".3"') + T(x + 46, 216, i, 38, '#fff1dc'); }) + emb(750, 98, 'c', 30)}</g>`)
      + gauche(`<g class="dg-g">${humain()}</g>`) + droite(`<g class="dg-d">${machine()}</g>`)
      + haut(G(6, -78, humain(), 0.37) + G(236, -78, machine(), 0.37) + fois(6, (i) => { const x = 14 + i * 62; return carte(x, 176, i, 52, 78) + (QUI[i][1] ? emb(x + 13, 270, QUI[i][0], 13) + emb(x + 39, 270, QUI[i][1], 13) : emb(x + 26, 270, QUI[i], 15)); }));
  }
  DECORS.delegation = { ...DECORS.delegation, art, fond: 'linear-gradient(100deg,#3c1620,#3a1c38 40%,#16254c 62%,#0a3048)' };
})();
