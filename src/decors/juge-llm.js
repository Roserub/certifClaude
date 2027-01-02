/* Construire et calibrer un LLM-as-judge : la salle d'audience. Sur l'estrade sculptée du juge, la balance de laiton pèse les notes du modèle
   contre celles des humains, devant elle les notes du jury et le marteau ; en face, la matrice d'accord au tableau. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="jg-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#jg-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('or', ['#fff0b8', '#e0ac45', '#7c4e14'], 1, 0)}${lg('bol', ['#ffe9a8', '#c08a2c', '#5e3808'])}${lg('bois', ['#a65e32', '#6a2f18', '#34130a'])}${lg('boisv', ['#b86c3a', '#7a3a1e', '#3c180c'], 1, 0)}${lg('creux', ['#3a150a', '#7a3a1e'])}${lg('p', ['#fffaea', '#dcc39c'])}${lg('ard', ['#2e2020', '#150c10'])}${lg('jour', ['#ffd9a0', '#ff9a58'])}${lg('plat', ['#e0945a', '#9a522a'])}${lg('col', ['#3c180c', '#8a4422', '#d8864c', '#7a3a1e', '#34130a'], 1, 0)}${halo('jg-l', '#ffcf86', 0.42)}</defs>`;
  /* Panneau mouluré en creux. */
  const pan = (x, y, l, h) => R(x, y, l, h, U('creux'), `rx="4" ${K}`) + R(x + 7, y + 7, l - 14, h - 14, U('boisv'), 'rx="3"') + L(`M${x + 7} ${y + h - 7}V${y + 7}H${x + l - 7}`, '#e9a66a', 1.5, 'opacity=".7"');
  /* La balance : colonne tournée, fléau, deux bassins. Pied en (0,0), haute de 300. */
  function balance() {
    const plat = (s, t, c) => { const x = s * 132; return L(`M${x} -258L${x - 54} -128M${x} -258L${x + 54} -128M${x} -258V-128`, '#f4d283', 2.2)
      + G(x, -130, R(-26, -56, 52, 60, U('p'), `rx="4" ${K}`) + T(0, -25, t, 24, c) + L('M-15-12h30M-15-4h20', '#a08470', 2.5), 1, s * 4)
      + F(`M${x - 68} -130Q${x - 56} -94 ${x} -92Q${x + 56} -94 ${x + 68} -130z`, U('bol'), K) + `<ellipse cx="${x}" cy="-130" rx="68" ry="8" fill="none" stroke="#ffe9a8" stroke-width="3"/>` + rond(x, -258, 7, U('or'), K) + L(`M${x - 44} -116q14 16 40 18`, '#fff6d0', 3, 'opacity=".6"'); };
    return `<ellipse cx="0" cy="2" rx="96" ry="9" fill="#090204" opacity=".5"/>` + F('M-66 0q4-18 30-22h72q26 4 30 22z', U('or'), K) + R(-26, -36, 52, 15, U('or'), `rx="5" ${K}`) + F('M-11-36L-8-255H8L11-36z', U('or'), K) + rond(0, -110, 15, U('or'), K) + rond(0, -200, 11, U('or'), K)
      + F('M-136-254Q-60-274 0-274T136-254v-9Q70-284 0-284T-136-263z', U('or'), K) + L('M0-268V-316', '#d94058', 4) + L('M-28-306Q0-326 28-306', '#f4d283', 3) + rond(0, -268, 18, U('or'), K) + rond(0, -268, 5, '#4a2410')
      + plat(-1, 'IA', '#5a34b0') + plat(1, 'H', '#1f7a4c');
  }
  /* La matrice d'accord au tableau : lignes humain, colonnes IA, la diagonale en vert. */
  function matrice() {
    const cas = (i, j, ok, n) => { const x = 74 + i * 86, y = 172 + j * 78; return R(x, y, 80, 72, ok ? '#2d7c54' : '#8c2c40', `rx="7" ${K}`) + L(`M${x + 5} ${y + 7}H${x + 75}`, '#fff', 2, 'opacity=".25"') + T(x + 40, y + 47, n, 32, '#fff6e4'); };
    return L('M70 90L160 40 250 90', '#c08a2c', 4) + rond(160, 40, 8, U('or'), K) 
      + R(24, 94, 286, 268, '#090204', 'rx="12" opacity=".45"') + R(16, 84, 286, 268, U('boisv'), `rx="12" ${K}`) + R(30, 98, 258, 240, U('ard'), `rx="6" ${K}`) + R(22, 350, 274, 12, U('bois'), `rx="3" ${K}`)
      + T(160, 132, 'IA', 24, '#ffe29a') + T(52, 258, 'H', 24, '#ffe29a') + rond(117, 154, 9, '#2d7c54') + L('M112 154l4 4 7-8', '#fff', 2.5) + rond(203, 154, 9, '#8c2c40') + L('M199 150l8 8m0-8l-8 8', '#fff', 2.5)
      + cas(0, 0, true, '41') + cas(1, 0, false, '3') + cas(0, 1, false, '5') + cas(1, 1, true, '51');
  }
  /* L'estrade du juge, en chêne sculpté : corniche, colonnes cannelées, panneaux moulurés, médaillon aux lauriers, degré. */
  function estrade() {
    const colonne = (x) => R(x - 15, 458, 30, 180, U('col'), K) + fois(3, (i) => L(`M${x - 7 + i * 7} 472V624`, '#2a0e06', 2) + L(`M${x - 5 + i * 7} 472V624`, '#f0b07a', 1, 'opacity=".55"'))
      + R(x - 20, 446, 40, 16, U('boisv'), `rx="3" ${K}`) + R(x - 18, 462, 36, 7, U('or'), `rx="3" ${K}`) + R(x - 18, 626, 36, 8, U('or'), `rx="3" ${K}`) + R(x - 21, 634, 42, 18, U('boisv'), `rx="2" ${K}`);
    const feuille = (x, y, a) => `<path d="M0 0q8-9 20 0q-12 9-20 0z" transform="translate(${x} ${y}) rotate(${a})" fill="url(#jg-or)" stroke="${ENCRE}" stroke-width="1.4"/>`;
    const laurier = [-1, 1].map((k) => fois(6, (i) => { const a = (100 + i * 27) * Math.PI / 180, x = 200 + k * 46 * Math.cos(a), y = 546 + 46 * Math.sin(a), d = 190 + i * 27; return feuille(x.toFixed(1), y.toFixed(1), k > 0 ? d - 22 : 180 - d + 22); })).join('');
    return `<ellipse cx="200" cy="684" rx="192" ry="8" fill="#090204" opacity=".65"/>`
      + R(8, 664, 384, 24, U('boisv'), `rx="4" ${K}`) + R(20, 648, 360, 18, U('bois'), `rx="3" ${K}`) + L('M12 667H388M24 651H376', '#ffc894', 1.8, 'opacity=".75"')
      + R(22, 438, 356, 212, U('bois'), K) + pan(72, 458, 60, 176) + pan(268, 458, 60, 176) + pan(138, 458, 124, 176)
      + rond(200, 546, 33, U('creux'), K) + rond(200, 546, 28, 'none', 'stroke="#f0c060" stroke-width="3"')
      + L('M200 528V566M182 534H218M190 567H210', '#f4d283', 3) + [182, 218].map((x) => L(`M${x - 9} 550L${x} 534 ${x + 9} 550`, '#f4d283', 1.4) + F(`M${x - 11} 550q11 11 22 0z`, U('or'), K)).join('') + rond(200, 528, 4.5, U('or'), K)
      + laurier + colonne(48) + colonne(352)
      + R(16, 428, 368, 16, U('boisv'), K) + fois(27, (i) => R(24 + i * 13.3, 432, 7, 8, '#3a150a', 'opacity=".75"'))
      + F('M8 414H392V428Q392 432 386 432H14Q8 432 8 428Z', U('boisv'), K) + F('M22 398H378L392 414H8Z', U('plat'), K) + L('M10 416H390', '#ffd0a0', 2) + L('M40 403h110M230 408h96', '#f8c090', 1.5, 'opacity=".5"');
  }
  /* Une note du jury : petit panneau de bois et d'ivoire sur son pied de laiton. Pied en (0,0). */
  const note = (x, n) => G(x, 409, `<ellipse cx="4" cy="1" rx="34" ry="5" fill="#1a0604" opacity=".55"/>` + F('M-22 0q2-9 12-10h20q10 1 12 10z', U('or'), K) + R(-4, -20, 8, 12, U('or'), K)
    + R(-32, -96, 64, 78, U('boisv'), `rx="8" ${K}`) + R(-25, -89, 50, 64, U('p'), `rx="4" ${K}`) + L('M-27-93H27', '#ffd0a0', 2, 'opacity=".8"') + T(0, -40, n, 46, '#2a1008') + rond(0, -96, 5, U('or'), K), 0.86);
  /* Le marteau posé sur son socle. */
  const marteau = () => G(330, 408, `<ellipse cx="0" cy="3" rx="50" ry="7" fill="#1a0604" opacity=".55"/>` + F('M-40-10V-2a40 7 0 0 0 80 0V-10z', U('col'), K) + `<ellipse cx="0" cy="-10" rx="40" ry="7" fill="url(#jg-plat)" ${K}/>`
    + `<g transform="translate(-6 -34) rotate(-16)">${R(-3, -6, 62, 11, U('boisv'), `rx="5" ${K}`) + R(-27, -23, 36, 46, U('col'), `rx="7" ${K}`) + R(-30, -25, 42, 9, U('boisv'), `rx="4" ${K}`) + R(-30, 16, 42, 9, U('boisv'), `rx="4" ${K}`) + R(-27, -5, 36, 9, U('or'), K)}</g>`);
  const tribune = () => estrade() + G(200, 405, balance(), 0.93) + note(74, '8') + note(148, '6') + note(222, '9') + marteau();
  function art() {
    const css = '<style>@media(max-width:700px){.jg-v{display:none}}</style>';
    /* Une haute fenêtre cintrée et le rai de lumière qui en tombe. */
    const fenetre = (x) => F(`M${x - 58} 400V150a58 58 0 0 1 116 0V400z`, U('jour'), 'opacity=".5"') + L(`M${x - 58} 400V150a58 58 0 0 1 116 0V400zM${x} 92V400M${x - 58} 175H${x + 58}M${x - 58} 250H${x + 58}M${x - 58} 325H${x + 58}`, '#2a0e0a', 7) + R(x - 74, 398, 148, 16, U('boisv'), K) + F(`M${x - 58} 150L${x - 330} 640H${x - 130}L${x + 58} 180z`, '#ffcf86', 'opacity=".07"');
    const pilastre = (x) => R(x - 25, 40, 50, 450, U('boisv'), 'opacity=".55"') + R(x - 36, 26, 72, 18, U('bois')) + fois(3, (i) => L(`M${x - 12 + i * 12} 56V480`, '#2a0e0a', 3, 'opacity=".55"'));
    const mur = R(0, 490, 1600, 150, U('bois'), 'opacity=".8"') + R(0, 482, 1600, 10, U('boisv'));
    const fond = css + defs + '<g class="jg-v">' + fenetre(1408) + pilastre(1260) + pilastre(1560) + '</g>' + mur + '<ellipse cx="1420" cy="330" rx="330" ry="300" fill="url(#jg-l)"/><ellipse cx="150" cy="460" rx="300" ry="240" fill="url(#jg-l)"/>';
    /* Le parquet du prétoire : rien d'autre sous la vidéo. */
    const parquet = R(0, 140, 1600, 120, U('bois')) + L('M0 141H1600', '#ffd0a0', 2, 'opacity=".5"') + L('M0 176H1600M0 218H1600', '#2a0e0a', 3, 'opacity=".5"') + fois(12, (i) => L(`M${60 + i * 137} 142v34M${128 + i * 137} 176v42M${20 + i * 137} 218v42`, '#2a0e0a', 3, 'opacity=".45"'));
    /* À droite, l'estrade, la balance et les notes du jury. */
    const d = '<g class="jg-d">' + rond(200, 280, 200, 'url(#jg-l)') + tribune() + '</g>';
    const tel = '<ellipse cx="195" cy="150" rx="210" ry="160" fill="url(#jg-l)"/>' + G(97, -38, tribune(), 0.48);
    return ciel(fond) + sol(parquet) + gauche('<g class="jg-g">' + G(175, 124, matrice(), 0.66) + '</g>') + droite(d) + haut(tel);
  }
  DECORS['juge-llm'] = { art, gens: [['juge', 'Le juge']], fond: 'linear-gradient(#1c0a10,#3c1818 45%,#5e2e1c 74%,#25100a)' };
})();
