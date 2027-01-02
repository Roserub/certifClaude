/* Déléguer : le fond coupé en deux. La table de l'humain (chaude, il signe) et le poste de Claude (froid, il prépare). */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const CL = '#f0794a', HU = '#a97be8';
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('dg-bois', ['#d29158', '#8e5230', '#52291a'])}${lg('dg-acier', ['#9fc0d6', '#466482', '#1c2c48'])}${lg('dg-or', ['#fff0ba', '#cf9a3c', '#6f4612'], 1, 0)}${lg('dg-pap', ['#fffaf0', '#e4d4bc'])}${lg('dg-ecran', ['#123a54', '#06142a'])}</defs>`;
  const E = 'stroke="#160a14" stroke-width="3" stroke-linejoin="round"';
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0a0410" opacity=".5"/>`;
  const etoile = (x, y, r, c) => fois(8, (i) => L(`M${x} ${y - r * 0.28}V${y - r}`, c, r * 0.22, `transform="rotate(${i * 45 + 10} ${x} ${y})"`)) + rond(x, y, r * 0.25, c);
  const table = (c, x0, x1) => ombre(200, 668, 190, 12) + R(x0 + 24, 560, 18, 108, `url(#${c})`, E) + R(x1 - 42, 560, 18, 108, `url(#${c})`, E) + F(`M${x0} 538l20-16H${x1 + 20}L${x1} 538Z`, c === 'dg-bois' ? '#e6ad72' : '#b9d6e8', E) + R(x0, 538, x1 - x0, 26, `url(#${c})`, `rx="4" ${E}`);
  /* La place de l'humain : la lampe, le dossier à signer, ses lunettes, sa tasse, son tampon. */
  function humain() {
    return lueur('dg-lh', 190, 430, 186, 190, '#ffb866', 0.55) + table('dg-bois', 4, 368)
      + ombre(78, 536, 56, 8) + R(40, 518, 76, 14, 'url(#dg-or)', `rx="6" ${E}`) + L('M78 516L42 400 112 314', '#160a14', 16) + L('M78 516L42 400 112 314', 'url(#dg-or)', 9) + rond(42, 400, 11, 'url(#dg-or)', E)
      + F('M98 290q52-26 92 14l26 46-122 22q-14-46 4-82Z', '#2f8a6a', E) + `<ellipse cx="155" cy="362" rx="62" ry="12" transform="rotate(-11 155 362)" fill="#fff2c0" stroke="#160a14" stroke-width="3"/>` + F('M100 374L120 530H310L214 352Z', '#ffd88a', 'opacity=".14"')
      + F('M120 534l30-52h148l-14 52Z', 'url(#dg-pap)', E) + L('M158 494h108M152 505h96', '#8a7468', 4) + L('M176 524q10-18 18-4t16-6q10-10 12 4t22-6', '#3a2a8a', 4) + L('M238 522L292 464', '#160a14', 13) + L('M240 520L292 464', HU, 8) + F('M234 528l4-14 9 8Z', 'url(#dg-or)')
      + R(306, 478, 44, 56, '#5a8ac0', `rx="8" ${E}`) + L('M350 490q22 2 18 18t-20 16', '#5a8ac0', 9) + `<ellipse cx="328" cy="479" rx="22" ry="6" fill="#3a1c10" stroke="#160a14" stroke-width="3"/>` + L('M318 466q-10-12 2-24t0-22M336 462q-8-10 2-20', '#fff0e0', 4, 'opacity=".45"')
      + G(70, 530, `<g fill="#bfe4ff" fill-opacity=".35" stroke="#160a14" stroke-width="5"><ellipse cx="-2" rx="19" ry="12"/><ellipse cx="44" rx="19" ry="12"/></g>` + L('M17-3q4-4 8 0M-21-2l-16-14', '#160a14', 4));
  }
  /* Le poste de Claude, pendant du bureau de gauche : le terminal, le clavier, et le bras articulé qui tend le dossier préparé. */
  const fin = 'stroke="#160a14" stroke-width="2.5" stroke-linejoin="round"';
  /* Un segment du bras : coque claire, arête éclairée, gorge sombre. */
  const seg = (d, e) => L(d, '#160a14', e + 6) + L(d, '#8fa9c4', e) + L(d, '#dcebf8', e * 0.55, 'transform="translate(-2 -3)"') + L(d, '#33486a', 3, 'transform="translate(3 5)"');
  const joint = (x, y, r) => rond(x, y, r, 'url(#dg-acier)', E) + rond(x, y, r * 0.58, '#16243e', fin) + rond(x, y, r * 0.3, '#7fe8ff') + rond(x - r * 0.4, y - r * 0.45, r * 0.16, '#fff', 'opacity=".8"');
  function machine() {
    const code = [[0, 70, '#7fe8ff'], [1, 118, '#bfd4ec'], [1, 86, '#ffb08a'], [2, 104, '#bfd4ec'], [1, 58, '#8ee6a8']];
    return lueur('dg-lm', 196, 400, 196, 230, '#5fc8ff', 0.38) + table('dg-acier', 14, 368)
      + L('M22 543H360', '#eaf6ff', 2.5, 'opacity=".7"')
      /* La tour, au sol sous le bureau. */
      + ombre(208, 672, 60, 7) + R(172, 578, 74, 92, 'url(#dg-acier)', `rx="9" ${E}`) + R(182, 590, 54, 5, '#7fe8ff', 'rx="2.5"') + fois(4, (i) => R(184, 610 + i * 11, 50, 4, '#0c1830', 'rx="2"')) + rond(209, 659, 4.5, '#8ee6a8')
      /* Le terminal. */
      + ombre(140, 532, 78, 8) + F('M120 464h42l8 56h-58Z', 'url(#dg-acier)', E) + R(84, 514, 114, 15, 'url(#dg-acier)', `rx="7" ${E}`)
      + R(16, 256, 258, 214, 'url(#dg-acier)', `rx="16" ${E}`) + L('M30 262H260', '#eaf6ff', 2.5, 'opacity=".7"') + R(26, 266, 238, 190, 'url(#dg-ecran)', `rx="8" ${fin}`)
      + R(26, 266, 238, 26, '#1d4a68', 'rx="8"') + ['#ff7f6a', '#ffc24a', '#6ee49a'].map((c, i) => rond(42 + i * 17, 279, 5, c)).join('') + etoile(244, 279, 11, CL)
      + code.map(([n, l, c], i) => L(`M${44 + n * 18} ${314 + i * 22}h${l}`, c, 6.5) + L(`M${54 + n * 18 + l} ${314 + i * 22}h${[46, 30, 62, 24, 40][i]}`, '#bfeeff', 6.5, 'opacity=".4"')).join('')
      + L('M44 428l11 8-11 8', CL, 5) + R(64, 428, 13, 17, '#eafff2')
      + F('M32 270h90L32 400Z', '#fff', 'opacity=".07"')
      /* Le clavier, vu de dessus en biais. */
      + F('M56 536l18-20h164l14 20Z', '#22345a', E) + fois(12, (i) => R(80 + i * 12.8, 520, 9, 5, '#9fd8f0', 'rx="1.5"') + R(74 + i * 13.6, 528, 9.5, 5, '#6f9ac0', 'rx="1.5"'))
      /* Le bras, vissé sur le bureau. */
      + ombre(330, 534, 52, 7) + F('M296 532l6-22q28-10 56 0l6 22Z', 'url(#dg-acier)', E) + R(308, 492, 44, 20, '#33486a', `rx="7" ${E}`)
      + seg('M330 492L362 352', 28) + seg('M362 352L300 176', 23) + seg('M300 176L226 172', 17)
      + joint(330, 492, 20) + joint(362, 352, 22) + joint(300, 176, 19)
      /* La pince et le dossier qu'elle tend. */
      + G(168, 166, F('M-66-48l92-12 16 112-92 12Z', 'url(#dg-pap)', E) + L('M-48-30l56-7M-45-12l62-8M-43 6l46-6', '#7a7488', 5) + rond(-26, 30, 15, '#1f7a52', fin) + L('M-33 30l5 6 10-12', '#eafff2', 4))
      + R(206, 156, 30, 32, 'url(#dg-acier)', `rx="8" ${E}`) + F('M208 158l-26-4-6 10 30 5ZM208 186l-26 2-5-10 31-4Z', '#cfe0f2', E) + rond(222, 172, 5, '#7fe8ff');
  }
  function art() {
    const mur = F('M0 0H820L760 640H0Z', '#c05a3a', 'opacity=".16"') + F('M820 0H1600V640H760Z', '#2a80a8', 'opacity=".18"') + L('M820 0L760 640', '#f0cf8a', 3, 'opacity=".25"')
      + fois(3, (i) => R(20, 300 + i * 70, 290, 7, '#ffb48a', 'opacity=".14"') + fois(8, (k) => R(32 + k * 34, 258 + i * 70 + (k * 7 + i * 5) % 15, 22, 42 - (k * 7 + i * 5) % 15, '#ffb48a', 'opacity=".09" rx="3"')))
      + fois(7, (i) => L(`M${1150 + i * 70} 250V640`, '#7fd8ff', 1.5, 'opacity=".12"')) + fois(6, (i) => L(`M1130 ${300 + i * 60}H1600`, '#7fd8ff', 1.5, 'opacity=".12"'));
    return ciel(defs + mur + lueur('dg-a', 1390, 340, 260, 260, '#7fd8ff', 0.16))
      + sol(R(0, 215, 800, 45, '#4a2418') + R(800, 215, 800, 45, '#142b48') + R(0, 213, 800, 5, '#e6ad72') + R(800, 213, 800, 5, '#8fc8e8') + lueur('dg-s', 800, 130, 380, 130, '#ffe0b0', 0.2))
      + gauche(`<g class="dg-g">${humain()}</g>`) + droite(`<g class="dg-d">${machine()}</g>`)
      + haut(G(12, -38, humain(), 0.43) + G(206, -38, machine(), 0.43));
  }
  DECORS.delegation = { ...DECORS.delegation, art, fond: 'linear-gradient(100deg,#3c1620,#3a1c38 40%,#16254c 62%,#0a3048)' };
})();
