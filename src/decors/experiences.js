/* Comparer deux configurations : la même scène pour A et B. Deux colonnes de mesure jumelles, chacune sous sa lumière, la bande de bruit
   qui les traverse toutes deux ; en face, les deux distributions qui se chevauchent ; en bas, les mêmes cas passés aux deux. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="ex-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#ex-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('a', ['#0f2a72', '#3f8dff', '#bfe4ff', '#2a62d0', '#10245c'], 1, 0)}${lg('b', ['#6a0a2a', '#ff4d6a', '#ffc4cc', '#c92450', '#520820'], 1, 0)}${lg('met', ['#4a3c6c', '#f4efff', '#8f80b4', '#2e2348'], 1, 0)}${lg('pierre', ['#3a2c52', '#8a74a8', '#4a3a66', '#1e1532'], 1, 0)}${lg('pan', ['#2a1746', '#0c0618'])}${lg('fa', ['#8cc4ff77', '#8cc4ff00'])}${lg('fb', ['#ff8fa477', '#ff8fa400'])}${lg('plat', ['#43295c', '#140a22'])}${lg('pa', ['#17408f', '#6db6ff', '#17408f'], 1, 0)}${lg('coussin', ['#3a1030', '#8a2a5e', '#c94a80', '#5a1840'], 1, 0)}${lg('or', ['#fff0b8', '#e4a93a', '#7a4a12'], 0.7, 1)}${lg('tapis', ['#6a5a90', '#b7a8d8', '#8a76b4'])}${lg('jupe', ['#43295c', '#140a22'])}${lg('bois', ['#a8693f', '#4a2414'])}${lg('cone', ['#fff3c029', '#fff3c000'])}<radialGradient id="ex-ca" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#8ecbff"/><stop offset=".45" stop-color="#2f74e0"/><stop offset="1" stop-color="#0f2a72"/></radialGradient><radialGradient id="ex-cb" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#ff98a6"/><stop offset=".45" stop-color="#dc2c52"/><stop offset="1" stop-color="#650a28"/></radialGradient>${halo('ex-g', '#ffd96b', 0.45)}${halo('ex-sa', '#5aa4ff', 0.5)}${halo('ex-sb', '#ff5c7c', 0.5)}</defs>`;
  /* Le pupitre des distributions : deux cloches qui se recouvrent. */
  function cloches() {
    const cl = (cx, c, coul) => { const d = `M${cx - 88} 320C${cx - 40} 320 ${cx - 36} 170 ${cx} 170S${cx + 40} 320 ${cx + 88} 320`; return F(d + 'Z', coul, 'opacity=".32"') + L(d, coul, 5) + L(`M${cx} 170V320`, coul, 2, 'stroke-dasharray="5 6"'); };
    return R(118, 360, 24, 96, U('met'), K)
      + R(10, 120, 252, 252, '#05020c', 'rx="14" opacity=".45"') + R(2, 110, 252, 252, U('met'), `rx="14" ${K}`) + R(14, 122, 228, 228, U('pan'), `rx="7" ${K}`)
      + cl(106, 'a', '#6db6ff') + cl(152, 'b', '#ff7088') + L('M26 320H230', '#cdbcf2', 2.5) + fois(11, (i) => L(`M${28 + i * 20} 320v7`, '#cdbcf2', 2)) + T(52, 160, 'A', 30, '#6db6ff') + T(206, 160, 'B', 30, '#ff7088') + L('M18 127H238', '#fff', 1.5, 'opacity=".22"');
  }
  /* Dix cas, chacun passé sous A puis sous B : voyants jumeaux, les désaccords cerclés. */
  function cas() {
    let s = R(4, 540, 382, 92, U('met'), `rx="16" ${K}`) + R(14, 548, 362, 76, U('pan'), `rx="10" ${K}`) + T(32, 576, 'A', 22, '#6db6ff') + T(32, 612, 'B', 22, '#ff7088') + R(50, 632, 20, 52, U('met'), K) + R(320, 632, 20, 52, U('met'), K) + R(30, 682, 330, 14, U('pierre'), `rx="4" ${K}`);
    for (let i = 0; i < 10; i++) {
      const x = 62 + i * 33, d = i === 3 || i === 7, a = i !== 5 && i !== 7, b = d ? !a : a;
      if (d) s += R(x - 15, 551, 30, 70, '#ffd96b', 'rx="12" opacity=".22"') + R(x - 15, 551, 30, 70, 'none', 'rx="12" stroke="#ffd96b" stroke-width="3.5"');
      s += [[568, a, '#6db6ff'], [604, b, '#ff7088']].map(([y, ok, c]) => rond(x, y, 11, ok ? c : '#241640', K) + rond(x - 3, y - 4, 3, '#fff', `opacity="${ok ? 0.8 : 0.15}"`)).join('');
    }
    return s;
  }
  /* Un gant de cuir pendu par son lacet : (0,0) en haut de la manchette, le pouce vers +x. */
  function gant(c, lettre, k) {
    const corps = 'M-28 58C-42 80-72 98-72 148C-72 206-46 244-4 244C38 244 62 212 62 160C62 112 46 80 28 58Z';
    const pouce = 'M34 90C66 84 98 112 97 150C96 178 82 198 66 193C52 188 57 170 56 152C55 136 47 130 39 121C29 110 24 95 34 90Z';
    const peau = F(corps, U('c' + c), K) + F('M-72 156C-68 212-42 244-4 244C38 244 62 212 62 160C54 200 30 222-6 220C-44 218-64 194-72 156Z', '#05020c', 'opacity=".28"')
      + L('M-56 112C-46 88-30 76-14 72', '#fff', 11, 'opacity=".5"') + L('M-64 140v14', '#fff', 8, 'opacity=".4"')
      + L('M-62 170C-48 216 24 236 50 190', '#fff', 2, 'stroke-dasharray="7 7" opacity=".55"')
      + F(pouce, '#05020c', 'opacity=".35" transform="translate(-7 7)"') + F(pouce, U('c' + c), K) + L('M60 100C76 108 85 126 84 146', '#fff', 6, 'opacity=".45"') + L('M50 96C72 100 88 122 87 148', '#fff', 1.6, 'stroke-dasharray="5 6" opacity=".55"')
      + R(-36, 0, 72, 64, U('c' + c), `rx="12" ${K}`) + R(-36, 46, 72, 14, '#fff3dc', K) + R(-30, 5, 8, 38, '#fff', 'rx="4" opacity=".28"')
      + R(-12, 3, 24, 42, '#05020c', 'rx="8" opacity=".55"') + L('M-11 10L11 20M11 10L-11 20M-11 22L11 32M11 22L-11 32M-11 34L11 42M11 34L-11 42', '#fff3dc', 3);
    return `<g transform="scale(${k} 1)">${peau}</g>` + rond(-12 * k, 158, 33, '#fff3dc', K) + rond(-12 * k, 158, 27, 'none', `stroke="${c === 'a' ? '#2a62d0' : '#c92450'}" stroke-width="2"`) + T(-12 * k, 172, lettre, 42, c === 'a' ? '#17408f' : '#a3133c');
  }
  /* Le coin du ring : poteau rembourré, cordes en fuite, tapis sous les projecteurs, les deux gants, la cloche et le tableau. */
  function ring(id) {
    const corde = (d) => L(d, ENCRE, 15) + L(d, '#e9e0ff', 10) + L(d, '#fff', 3, 'transform="translate(0 -2)"') + L(d, '#8a76b4', 3, 'transform="translate(0 3)"');
    const cordes = [[330, 372, 318], [420, 434, 428], [510, 496, 538]].map(([n, l, r]) => corde(`M262 ${n}Q140 ${(n + l) / 2 + 7} 30 ${l}`) + corde(`M262 ${n}Q330 ${(n + r) / 2 + 7} 392 ${r}`)).join('');
    const tendeur = (x, y) => R(x - 11, y - 9, 22, 18, U('or'), `rx="5" ${K}`);
    let s = [[42, 1], [358, -1]].map(([x, k]) => F(`M${x - 8 * k} 62L${x + 22 * k} 48L${x + 190 * k} 630L${x + 40 * k} 652Z`, U('cone'))).join('');
    s += [[42, 38], [358, -38]].map(([x, a]) => L(`M${x} 44L${x < 200 ? 80 : 344} 96`, ENCRE, 13) + L(`M${x} 44L${x < 200 ? 80 : 344} 96`, U('or'), 7) + G(x, 46, F('M-17-20h34l11 36h-56z', U('met'), K) + `<ellipse cx="0" cy="17" rx="28" ry="9" fill="#fffbe0" stroke="${ENCRE}" stroke-width="2.5"/>` + rond(0, 20, 34, 'url(#ex-g)'), 1, -a)).join('');
    /* le tableau de score, suspendu à ses chaînes */
    s += R(251, 196, 22, 68, U('met'), K) + R(240, 200, 44, 16, U('or'), `rx="4" ${K}`)
      + R(80, 84, 276, 130, '#05020c', 'rx="16" opacity=".4"') + R(74, 74, 276, 130, U('or'), `rx="16" ${K}`) + R(85, 85, 254, 108, U('pan'), `rx="9" ${K}`)
      + [[148, 'A', '80', '#6db6ff'], [276, 'B', '85', '#ff7088']].map(([x, l, n, c]) => T(x, 114, l, 26, c) + R(x - 50, 122, 100, 62, '#05020c', `rx="8" stroke="${c}" stroke-width="3"`) + T(x, 171, n, 52, '#fff3c0') ).join('')
      + L('M212 96V184', '#6a5aa8', 3) + L('M90 90H334', '#fff', 1.5, 'opacity=".25"')
      + [[87, 87], [337, 87], [87, 191], [337, 191]].map(([x, y]) => rond(x, y, 3.5, '#fff3c0', K)).join('');
    /* le tapis et sa jupe */
    s += F('M8 566L262 590L392 640V656H8Z', U('tapis'), K) + '<ellipse cx="196" cy="626" rx="172" ry="30" fill="url(#ex-g)"/>' + L('M12 578L258 601L372 646', '#fff', 2, 'opacity=".35"')
      + R(8, 652, 384, 38, U('jupe'), `rx="4" ${K}`) + R(8, 652, 384, 9, U('met'), K) + fois(8, (i) => L(`M${34 + i * 48} 664q4 12 0 24`, '#05020c', 3, 'opacity=".4"'));
    /* le poteau du fond, plus petit par la perspective */
    s += R(20, 344, 20, 226, U('met'), `rx="6" ${K}`) + R(15, 358, 30, 152, U('pa'), `rx="12" ${K}`) + rond(30, 342, 10, U('or'), K);
    s += cordes;
    /* le poteau de coin, rembourré */
    s += `<ellipse cx="264" cy="602" rx="52" ry="11" fill="#05020c" opacity=".55"/>` + R(249, 262, 26, 342, U('met'), `rx="6" ${K}`) + R(236, 590, 52, 16, U('met'), `rx="5" ${K}`)
      + R(236, 296, 52, 252, U('coussin'), `rx="22" ${K}`) + L('M247 316V528', '#fff', 6, 'opacity=".32"') + [348, 420, 492].map((y) => R(236, y - 4, 52, 8, '#05020c', 'opacity=".35"')).join('')
      + [330, 420, 510].map((y) => tendeur(232, y) + tendeur(292, y)).join('')
      + rond(262, 258, 19, U('or'), K) + rond(255, 251, 5, '#fff', 'opacity=".8"');
    /* les lacets, puis les gants */
    const lacet = (d) => L(d, ENCRE, 8) + L(d, '#fff3dc', 4);
    s += lacet('M262 270Q196 270 152 330') + lacet('M262 270Q316 280 312 356') + lacet('M262 270q-8 30-26 44') + rond(262, 270, 8, '#fff3dc', K);
    s += `<g opacity=".35">${G(166, 338, F('M-70 150C-72 206-46 244-4 244C38 244 62 212 62 160Z', '#05020c'), 1, 7)}</g>`;
    s += G(148, 324, gant('a', 'A', 1), 0.95, 10) + G(296, 346, gant('b', 'B', -1), 0.88, -6);
    /* la cloche de laiton et son marteau, vissée sur son socle au bord du tapis */
    s += `<ellipse cx="62" cy="650" rx="52" ry="7" fill="#05020c" opacity=".55"/>` + R(20, 632, 86, 18, U('bois'), `rx="5" ${K}`) + R(52, 616, 20, 18, U('met'), K)
      + F('M22 618C22 574 38 556 62 556S102 574 102 618Z', U('or'), K) + R(18, 612, 88, 12, U('or'), `rx="6" ${K}`) + L('M36 606C36 584 44 572 54 568', '#fff', 5, 'opacity=".65"') + rond(62, 553, 7, U('or'), K)
      + L('M108 640L112 584', U('met'), 7) + rond(112, 580, 9, U('or'), K);
    return s;
  }
  function art() {
    const css = '<style>@media(max-width:700px){.ex-v{display:none}}</style>';
    const mur = fois(6, (i) => { const x = i < 3 ? 20 + i * 100 : 1290 + (i - 3) * 100; return R(x, 60, 80, 500, '#fff', 'opacity=".018"') + L(`M${x} 60V560`, '#b49ae0', 1.5, 'opacity=".16"'); });
    const fond = css + defs + mur;
    const scene = R(0, 210, 1600, 50, U('plat')) + L('M0 211H1600', '#c9a8ee', 2, 'opacity=".6"') + '<ellipse cx="800" cy="210" rx="420" ry="80" fill="url(#ex-g)" opacity=".5"/>';
    const lueurs = '<ellipse cx="120" cy="440" rx="130" ry="260" fill="url(#ex-sa)" opacity=".5"/><ellipse cx="280" cy="440" rx="115" ry="260" fill="url(#ex-sb)" opacity=".5"/>';
    const d = '<g class="ex-d">' + lueurs + ring() + '</g>';
    const tel = '<ellipse cx="130" cy="150" rx="130" ry="160" fill="url(#ex-sa)" opacity=".6"/><ellipse cx="260" cy="150" rx="130" ry="160" fill="url(#ex-sb)" opacity=".6"/>' + G(101, -2, ring(), 0.43);
    return ciel(fond) + sol(scene) + gauche('<g class="ex-g">' + G(38, 110, cloches(), 0.95) + cas() + '</g>') + droite(d) + haut(tel);
  }
  DECORS['experiences'] = { ...DECORS['experiences'], art, fond: 'linear-gradient(#0b0819,#1f0d30 44%,#48143a 74%,#170712)' };
})();
