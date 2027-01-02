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
  /* La matrice d'accord au tableau : lignes humain, colonnes IA, la diagonale en vert. */
  function matrice() {
    const cas = (i, j, ok, n) => { const x = 74 + i * 86, y = 172 + j * 78; return R(x, y, 80, 72, ok ? '#2d7c54' : '#8c2c40', `rx="7" ${K}`) + L(`M${x + 5} ${y + 7}H${x + 75}`, '#fff', 2, 'opacity=".25"') + T(x + 40, y + 47, n, 32, '#fff6e4'); };
    return L('M70 90L160 40 250 90', '#c08a2c', 4) + rond(160, 40, 8, U('or'), K) 
      + R(24, 94, 286, 268, '#090204', 'rx="12" opacity=".45"') + R(16, 84, 286, 268, U('boisv'), `rx="12" ${K}`) + R(30, 98, 258, 240, U('ard'), `rx="6" ${K}`) + R(22, 350, 274, 12, U('bois'), `rx="3" ${K}`)
      + T(160, 132, 'IA', 24, '#ffe29a') + T(52, 258, 'H', 24, '#ffe29a') + rond(117, 154, 9, '#2d7c54') + L('M112 154l4 4 7-8', '#fff', 2.5) + rond(203, 154, 9, '#8c2c40') + L('M199 150l8 8m0-8l-8 8', '#fff', 2.5)
      + cas(0, 0, true, '41') + cas(1, 0, false, '3') + cas(0, 1, false, '5') + cas(1, 1, true, '51');
  }
  /* Le signe du bâtiment : trois jurés dans leurs fauteuils, qui lèvent 8, 6 et 9 au néon. Largeur 390, pied à y = 660. */
  const etoile = (x, y, r) => F('M' + fois(10, (i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; return `${i ? 'L' : ''}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }) + 'z', '#ffe95a', K);
  function jure(x, y, n, bord, clair, chiffre) {
    const neon = (d, c, e) => L(d, c, e + 7, 'opacity=".25"') + L(d, c, e);
    return G(x, y,
      F('M-60 0V-130a60 64 0 0 1 120 0V0z', clair, K) + neon('M-56-4V-130a56 60 0 0 1 112 0V-4', bord, 5)
      + F('M-35-34v-32q4-30 35-30t35 30v32z', '#e9d2ff', K) + rond(0, -116, 27, '#ffe6b8', K) + F('M-29-118q0-30 29-30t29 30q-29-16-58 0z', '#ffd76a', K) + rond(-9, -112, 4, '#3a1a10') + rond(9, -112, 4, '#3a1a10') + L('M-7-101q7 5 14 0', '#3a1a10', 2.5)
      + R(-46, -36, 92, 36, clair, K) + R(-46, -42, 92, 12, '#ffe6a8', `rx="4" ${K}`) + [-62, 40].map((a) => R(a, -72, 22, 72, bord, `rx="10" ${K}`)).join('') + R(-64, -4, 128, 12, bord, `rx="4" ${K}`)
      + L('M22-66Q45-70 44-122', ENCRE, 17) + L('M22-66Q45-70 44-122', '#e9d2ff', 11) + L('M44-126V-188', ENCRE, 13) + L('M44-126V-188', '#ffa23c', 8) + rond(44, -124, 9, '#ffe6b8', K)
      + R(-50, -280, 100, 96, '#0c0610', `rx="12" ${K}`) + R(-50, -280, 100, 96, 'none', `rx="12" stroke="${bord}" stroke-width="12" opacity=".25"`) + R(-46, -276, 92, 88, 'none', `rx="9" stroke="${bord}" stroke-width="6"`)
      + T(0, -207, n, 74, chiffre));
  }
  const jury = () => R(2, 664, 396, 30, U('boisv'), `rx="5" ${K}`) + L('M6 668H394', '#ffd0a0', 2, 'opacity=".8"')
    + jure(68, 656, '8', '#6ff4ff', '#2f9fbc', '#8ffcff') + jure(332, 656, '9', '#fff0a8', '#d9885c', '#fff6cc') + jure(200, 656, '6', '#ff8fac', '#c93a62', '#fff04a')
    + etoile(68, 352, 15) + etoile(332, 352, 15);
  function art() {
    const css = '<style>@media(max-width:700px){.jg-v{display:none}}</style>';
    /* Une haute fenêtre cintrée et le rai de lumière qui en tombe. */
    const fenetre = (x) => F(`M${x - 58} 400V150a58 58 0 0 1 116 0V400z`, U('jour'), 'opacity=".5"') + L(`M${x - 58} 400V150a58 58 0 0 1 116 0V400zM${x} 92V400M${x - 58} 175H${x + 58}M${x - 58} 250H${x + 58}M${x - 58} 325H${x + 58}`, '#2a0e0a', 7) + R(x - 74, 398, 148, 16, U('boisv'), K) + F(`M${x - 58} 150L${x - 330} 640H${x - 130}L${x + 58} 180z`, '#ffcf86', 'opacity=".07"');
    const pilastre = (x) => R(x - 25, 40, 50, 450, U('boisv'), 'opacity=".55"') + R(x - 36, 26, 72, 18, U('bois')) + fois(3, (i) => L(`M${x - 12 + i * 12} 56V480`, '#2a0e0a', 3, 'opacity=".55"'));
    const mur = R(0, 490, 1600, 150, U('bois'), 'opacity=".8"') + R(0, 482, 1600, 10, U('boisv'));
    const fond = css + defs + '<g class="jg-v">' + fenetre(1408) + pilastre(1260) + pilastre(1560) + '</g>' + mur + '<ellipse cx="1420" cy="330" rx="330" ry="300" fill="url(#jg-l)"/><ellipse cx="150" cy="460" rx="300" ry="240" fill="url(#jg-l)"/>';
    /* Le parquet du prétoire : rien d'autre sous la vidéo. */
    const parquet = R(0, 140, 1600, 120, U('bois')) + L('M0 141H1600', '#ffd0a0', 2, 'opacity=".5"') + L('M0 176H1600M0 218H1600', '#2a0e0a', 3, 'opacity=".5"') + fois(12, (i) => L(`M${60 + i * 137} 142v34M${128 + i * 137} 176v42M${20 + i * 137} 218v42`, '#2a0e0a', 3, 'opacity=".45"'));
    /* En haut à droite, la balance qui pèse IA contre H sur sa console ; dessous, le jury. */
    const d = '<g class="jg-d">' + R(124, 244, 152, 12, U('boisv'), `rx="4" ${K}`) + G(200, 244, balance(), 0.47) + jury() + '</g>';
    const tel = '<ellipse cx="195" cy="150" rx="210" ry="160" fill="url(#jg-l)"/>' + G(39, -163, jury(), 0.64);
    return ciel(fond) + sol(parquet) + gauche('<g class="jg-g">' + G(34, 134, matrice(), 0.68) + '</g>') + droite(d) + haut(tel);
  }
  DECORS['juge-llm'] = { ...DECORS['juge-llm'], art, fond: 'linear-gradient(#1c0a10,#3c1818 45%,#5e2e1c 74%,#25100a)' };
})();
