/* Construire et calibrer un LLM-as-judge : la salle d'audience. Sur le pupitre de chêne, la grande balance pèse les notes du modèle contre
   celles des humains ; devant, les pancartes de notes ; en face, la matrice d'accord au tableau. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="jg-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#jg-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('or', ['#fff0b8', '#e0ac45', '#7c4e14'], 1, 0)}${lg('bol', ['#ffe9a8', '#c08a2c', '#5e3808'])}${lg('bois', ['#a65e32', '#6a2f18', '#34130a'])}${lg('boisv', ['#b86c3a', '#7a3a1e', '#3c180c'], 1, 0)}${lg('creux', ['#3a150a', '#7a3a1e'])}${lg('p', ['#fffaea', '#dcc39c'])}${lg('ard', ['#2e2020', '#150c10'])}${lg('jour', ['#ffd9a0', '#ff9a58'])}${halo('jg-l', '#ffcf86', 0.42)}</defs>`;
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
  /* Le pupitre : tablette débordante, corps à panneaux, socle. */
  const pupitre = (x, y, l, h) => `<ellipse cx="${x + l / 2}" cy="${y + h}" rx="${l * 0.56}" ry="11" fill="#090204" opacity=".55"/>` + R(x + 10, y + 16, l - 20, h - 16, U('bois'), K) + R(x - 4, y + h - 18, l + 8, 18, U('bois'), `rx="3" ${K}`)
    + R(x - 8, y, l + 16, 18, U('boisv'), `rx="5" ${K}`) + L(`M${x - 3} ${y + 3}H${x + l + 3}`, '#ffd0a0', 2, 'opacity=".8"') + R(x + 2, y + 18, l - 4, 9, U('creux')) + fois(3, (i) => pan(x + 24 + i * (l - 48) / 3 + 4, y + 40, (l - 48) / 3 - 8, h - 70));
  /* Une pancarte de juré : manche tourné, carton cerclé. */
  const pancarte = (x, y, n, a, s = 1) => G(x, y, R(-6, -20, 12, 66, U('boisv'), `rx="5" ${K}`) + rond(4, -54, 38, '#090204', 'opacity=".35"') + rond(0, -58, 38, U('or'), K) + rond(0, -58, 31, U('p'), K) + T(0, -44, n, 40, '#3a1a10'), s, a);
  /* La matrice d'accord au tableau : lignes humain, colonnes IA, la diagonale en vert. */
  function matrice() {
    const cas = (i, j, ok, n) => { const x = 74 + i * 86, y = 172 + j * 78; return R(x, y, 80, 72, ok ? '#2d7c54' : '#8c2c40', `rx="7" ${K}`) + L(`M${x + 5} ${y + 7}H${x + 75}`, '#fff', 2, 'opacity=".25"') + T(x + 40, y + 47, n, 32, '#fff6e4'); };
    return L('M70 90L160 40 250 90', '#c08a2c', 4) + rond(160, 40, 8, U('or'), K) 
      + R(24, 94, 286, 268, '#090204', 'rx="12" opacity=".45"') + R(16, 84, 286, 268, U('boisv'), `rx="12" ${K}`) + R(30, 98, 258, 240, U('ard'), `rx="6" ${K}`) + R(22, 350, 274, 12, U('bois'), `rx="3" ${K}`)
      + T(160, 132, 'IA', 24, '#ffe29a') + T(52, 258, 'H', 24, '#ffe29a') + rond(117, 154, 9, '#2d7c54') + L('M112 154l4 4 7-8', '#fff', 2.5) + rond(203, 154, 9, '#8c2c40') + L('M199 150l8 8m0-8l-8 8', '#fff', 2.5)
      + cas(0, 0, true, '41') + cas(1, 0, false, '3') + cas(0, 1, false, '5') + cas(1, 1, true, '51');
  }
  function art() {
    const css = '<style>@media(min-width:701px) and (max-width:1499px){.jg-d{transform:scale(.6);transform-origin:400px 660px}.jg-g{transform:scale(.6);transform-origin:0 660px}}@media(max-width:700px){.jg-v{display:none}}</style>';
    /* Une haute fenêtre cintrée et le rai de lumière qui en tombe. */
    const fenetre = (x) => F(`M${x - 58} 400V150a58 58 0 0 1 116 0V400z`, U('jour'), 'opacity=".5"') + L(`M${x - 58} 400V150a58 58 0 0 1 116 0V400zM${x} 92V400M${x - 58} 175H${x + 58}M${x - 58} 250H${x + 58}M${x - 58} 325H${x + 58}`, '#2a0e0a', 7) + R(x - 74, 398, 148, 16, U('boisv'), K) + F(`M${x - 58} 150L${x - 330} 640H${x - 130}L${x + 58} 180z`, '#ffcf86', 'opacity=".07"');
    const pilastre = (x) => R(x - 25, 40, 50, 450, U('boisv'), 'opacity=".55"') + R(x - 36, 26, 72, 18, U('bois')) + fois(3, (i) => L(`M${x - 12 + i * 12} 56V480`, '#2a0e0a', 3, 'opacity=".55"'));
    const mur = R(0, 490, 1600, 150, U('bois'), 'opacity=".8"') + R(0, 482, 1600, 10, U('boisv')) + fois(12, (i) => pan(14 + i * 134, 506, 108, 120));
    const fond = css + defs + '<g class="jg-v">' + fenetre(1408) + pilastre(1260) + pilastre(1560) + '</g>' + mur + '<ellipse cx="1420" cy="330" rx="330" ry="300" fill="url(#jg-l)"/><ellipse cx="150" cy="460" rx="300" ry="240" fill="url(#jg-l)"/>';
    /* La barre du tribunal : balustres tournés, main courante. */
    const balustre = (x) => F(`M${x - 5} 156q-2 14 5 24-14 16-9 36l5 12h8l5-12q5-20-9-36 7-10 5-24z`, U('boisv'), K);
    const barre = R(0, 228, 1600, 32, U('bois')) + fois(34, (i) => balustre(24 + i * 48)) + R(0, 140, 1600, 18, U('boisv'), K) + L('M0 143H1600', '#ffd0a0', 2, 'opacity=".7"') + R(0, 224, 1600, 10, U('boisv'), K);
    const d = '<g class="jg-d">' + pupitre(34, 428, 330, 228) + G(199, 428, balance(), 0.95) + pancarte(104, 568, '8', -10) + pancarte(200, 552, '6', 0) + pancarte(296, 568, '9', 10) + '</g>';
    const tel = '<ellipse cx="195" cy="150" rx="210" ry="160" fill="url(#jg-l)"/>' + pupitre(86, 232, 218, 54) + G(195, 233, balance(), 0.68) + pancarte(46, 240, '8', -9, 0.9) + pancarte(344, 240, '9', 9, 0.9);
    return ciel(fond) + sol(barre) + gauche('<g class="jg-g">' + matrice() + '</g>') + droite(d) + haut(tel);
  }
  DECORS['juge-llm'] = { ...DECORS['juge-llm'], art, fond: 'linear-gradient(#1c0a10,#3c1818 45%,#5e2e1c 74%,#25100a)' };
})();
