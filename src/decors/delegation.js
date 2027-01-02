/* Déléguer : le poste de travail partagé. La table de l'humain (il signe), celle de la machine, les paliers d'autonomie, et le visage moitié humain moitié robot. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const CL = '#f0794a', CO = '#2fc0c4', HU = '#a97be8';
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('dg-bois', ['#d29158', '#8e5230', '#52291a'])}${lg('dg-acier', ['#9fc0d6', '#466482', '#1c2c48'])}${lg('dg-or', ['#fff0ba', '#cf9a3c', '#6f4612'], 1, 0)}${lg('dg-pap', ['#fffaf0', '#e4d4bc'])}${lg('dg-ecran', ['#123a54', '#06142a'])}${lg('dg-peau', ['#ffa284', '#ffc6a0'])}${lg('dg-robot', ['#6cd8f4', '#5ff4fa', '#78ffff'])}${lg('dg-cheveux', ['#f2703c', '#ff8048', '#e0622a'])}</defs>`;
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
  /* Le signe du bâtiment : un visage, moitié humain, moitié robot. */
  function visage() {
    const T3 = 'stroke="#3a1840" stroke-width="9" stroke-linejoin="round"';
    return lueur('dg-v', 360, 390, 290, 330, '#ffb0c0', 0.28)
      + F('M372 205H560q28 4 28 34V628q0 24-28 24H372Z', '#6a2c4c') + F('M345 612Q150 590 140 420Q135 250 240 235L345 220Z', 'url(#dg-peau)', T3)
      + R(345, 196, 215, 442, 'url(#dg-robot)', `rx="24" ${T3}`) + R(358, 209, 190, 416, 'none', 'rx="14" stroke="#b8ffff" stroke-width="7"')
      + L('M453 190V142', '#8a4a78', 12) + rond(453, 133, 19, '#ff9ec4', 'stroke="#3a1840" stroke-width="6"')
      + F('M350 140Q140 135 131 285Q132 345 182 365Q228 276 350 273Z', 'url(#dg-cheveux)', T3)
      + rond(266, 385, 38, '#fff4d8', T3) + rond(272, 389, 17, '#140a14') + rond(278, 382, 5, '#fff')
      + R(405, 349, 107, 79, '#0c0814', 'rx="10"') + R(428, 367, 63, 43, '#a8ffff', 'rx="4"')
      + L('M259 518Q298 560 352 558', '#160a14', 13) + fois(4, (i) => R(353 + i * 32, 534, 30, 38, '#a8ffff', 'stroke="#0c2030" stroke-width="7"'));
  }
  /* Les paliers d'autonomie, gagnés un à un. */
  const paliers = R(1228, 336, 272, 14, 'url(#dg-or)', `rx="4" ${E}`) + fois(4, (i) => { const x = 1238 + i * 64, ht = 52 + i * 40; return R(x, 336 - ht, 58, ht, i < 2 ? '#a24a44' : '#2a4470', `rx="6" ${E}`) + R(x + 5, 341 - ht, 48, 6, '#fff', 'rx="3" opacity=".3"') + T(x + 29, 326, i, 27, '#fff1dc'); }) + emb(1331, 214, 'c', 28);
  function art() {
    const mur = F('M0 0H820L760 640H0Z', '#c05a3a', 'opacity=".16"') + F('M820 0H1600V640H760Z', '#2a80a8', 'opacity=".18"') + L('M820 0L760 640', '#f0cf8a', 3, 'opacity=".25"')
      + fois(3, (i) => R(20, 300 + i * 70, 290, 7, '#ffb48a', 'opacity=".14"') + fois(8, (k) => R(32 + k * 34, 258 + i * 70 + (k * 7 + i * 5) % 15, 22, 42 - (k * 7 + i * 5) % 15, '#ffb48a', 'opacity=".09" rx="3"')))
      + fois(7, (i) => L(`M${1150 + i * 70} 250V640`, '#7fd8ff', 1.5, 'opacity=".12"')) + fois(6, (i) => L(`M1130 ${300 + i * 60}H1600`, '#7fd8ff', 1.5, 'opacity=".12"'));
    const cou = R(166, 396, 26, 44, 'url(#dg-acier)', E);
    return ciel(defs + mur + lueur('dg-a', 1390, 340, 260, 260, '#7fd8ff', 0.16))
      + sol(R(0, 215, 800, 45, '#4a2418') + R(800, 215, 800, 45, '#142b48') + R(0, 213, 800, 5, '#e6ad72') + R(800, 213, 800, 5, '#8fc8e8') + lueur('dg-s', 800, 130, 380, 130, '#ffe0b0', 0.2))
      + gauche(`<g class="dg-g">${G(-765, 40, paliers, 0.7)}${humain()}</g>`) + droite(`<g class="dg-d">${cou}${G(-23, -3, visage(), 0.62)}${G(68, 249, machine(), 0.66)}</g>`)
      + haut(G(0, 90, humain(), 0.3) + G(274, 90, machine(), 0.3) + G(66, -32, visage(), 0.36));
  }
  DECORS.delegation = { ...DECORS.delegation, art, fond: 'linear-gradient(100deg,#3c1620,#3a1c38 40%,#16254c 62%,#0a3048)' };
})();
