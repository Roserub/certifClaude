/* Comparer deux configurations : la même scène pour A et B. Deux colonnes de mesure jumelles, chacune sous sa lumière, la bande de bruit
   qui les traverse toutes deux ; en face, les deux distributions qui se chevauchent ; en bas, les mêmes cas passés aux deux. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="ex-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#ex-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('a', ['#0f2a72', '#3f8dff', '#bfe4ff', '#2a62d0', '#10245c'], 1, 0)}${lg('b', ['#6a0a2a', '#ff4d6a', '#ffc4cc', '#c92450', '#520820'], 1, 0)}${lg('met', ['#4a3c6c', '#f4efff', '#8f80b4', '#2e2348'], 1, 0)}${lg('pierre', ['#3a2c52', '#8a74a8', '#4a3a66', '#1e1532'], 1, 0)}${lg('pan', ['#2a1746', '#0c0618'])}${lg('fa', ['#8cc4ff77', '#8cc4ff00'])}${lg('fb', ['#ff8fa477', '#ff8fa400'])}${lg('plat', ['#43295c', '#140a22'])}${halo('ex-g', '#ffd96b', 0.45)}${halo('ex-sa', '#5aa4ff', 0.5)}${halo('ex-sb', '#ff5c7c', 0.5)}</defs>`;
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
  /* Un boxeur de profil, tourné vers la droite ; pied en (0,0), garde haute, le gant avant vient toucher en x = 78. */
  function boxeur(lettre, corps, ombre, gant) {
    const membre = (d, c, e) => L(d, ENCRE, e + 6) + L(d, c, e);
    const poing = (x, y) => F(`M${x - 22} ${y - 10}q2-18 22-18t24 20q2 24-22 25q-22 1-24-27z`, gant, K) + L(`M${x - 12} ${y - 16}q10-7 20-1`, '#fff', 3, 'opacity=".8"') + R(x - 27, y - 11, 11, 24, '#fff', `rx="4" ${K}`);
    return `<ellipse cx="0" cy="0" rx="62" ry="8" fill="#05020c" opacity=".55"/>`
      + membre('M-16-76L-32-44-38-14', '#ffd9b0', 16) + membre('M14-76L30-46 30-14', '#ffd9b0', 16)
      + [-40, 30].map((x) => F(`M${x - 13} -30h22v14q18 2 18 16h-40z`, ombre, K) + L(`M${x - 9} -22h14`, '#fff', 3)).join('')
      + membre('M-22-148Q-42-122-14-116', ombre, 17) + poing(-2, -124)
      + F('M-32-100Q-40-150-14-166q26-12 40 6q10 20 2 60z', corps, K) + T(-3, -118, lettre, 36, '#fff', `stroke="${ENCRE}" stroke-width="6" paint-order="stroke"`)
      + F('M-32-104h60l8 40h-30l-8-16-8 16h-30z', ombre, K) + R(-33, -108, 62, 14, '#fff3dc', `rx="4" ${K}`)
      + rond(6, -196, 30, '#ffd9b0', K) + F('M-25-198q0-34 33-32q26 2 28 24q-30-12-46 2l-6 20q-10-4-9-14z', corps, K) + rond(22, -196, 4.5, ENCRE) + L('M14-207l17 5', ENCRE, 4) + L('M20-181h10', ENCRE, 3)
      + membre('M10-146Q26-122 52-150', corps, 18) + poing(58, -164);
  }
  /* Le ring du bâtiment : poteaux cyan et rose, trois cordes, plateau rose, enseigne « A VS B », gong et deux projecteurs. */
  function ring(scores) {
    const neon = (d, c, e) => L(d, c, e + 8, 'opacity=".25"') + L(d, c, e);
    const poteau = (x, c) => R(x, 372, 26, 238, '#140a22', `rx="6" ${K}`) + R(x + 3, 375, 20, 232, 'none', `rx="4" stroke="${c}" stroke-width="6"`) + rond(x + 13, 370, 12, c, K);
    return `<ellipse cx="200" cy="690" rx="200" ry="9" fill="#05020c" opacity=".6"/>`
      + [[70, 1], [330, -1]].map(([x, k]) => F(`M${x - 18} 160h36l${k * 62} 440h-132z`, '#fff3c0', 'opacity=".07"') + G(x, 168, F('M-28-16h40l16 32h-40z', '#fffbe0', K), 1, k > 0 ? 0 : 38)).join('')
      + L('M200 146V200', '#ffd96b', 6) + `<ellipse cx="200" cy="170" rx="34" ry="25" fill="#ffa63c" stroke="${ENCRE}" stroke-width="3"/><ellipse cx="200" cy="170" rx="31" ry="22" fill="none" stroke="#ffe95a" stroke-width="6"/>`
      + R(66, 204, 268, 78, '#0c0610', `rx="8" ${K}`) + R(74, 211, 252, 64, 'none', 'rx="5" stroke="#ff8fe0" stroke-width="5"') + T(200, 262, 'A&#160;&#160;VS&#160;&#160;B', 50, '#ffe95a')
      + [[420, '#ffe9a0'], [476, '#ff8fa4'], [534, '#ffe9a0']].map(([y, c]) => neon(`M30 ${y}H370`, c, 5)).join('')
      + poteau(10, '#6ff4ff') + poteau(364, '#ff8fa4')
      + G(122, 606, boxeur('A', '#4fd8ff', '#2a78d8', '#fdfdff'), 1.05) + G(278, 606, '<g transform="scale(-1 1)">' + boxeur('B', '#ff6a86', '#c52a55', '#ffc84a').replace(/<text[^>]*>B<\/text>/, '') + '</g>' + T(3, -118, 'B', 36, '#fff', `stroke="${ENCRE}" stroke-width="6" paint-order="stroke"`), 1.05)
      + F('M200 298l7 18 19-4-12 15 14 12-20 2 2 19-10-15-11 14 2-19-19-3 15-11-10-17 18 6z', '#ffe95a', K)
      + R(0, 606, 400, 34, '#ff8fae', `rx="5" ${K}`) + L('M4 611H396', '#ffd0dc', 3) + R(14, 640, 372, 48, U('pierre'), K)
      + (scores ? [[112, '80', '#6db6ff'], [288, '85', '#ff7088']].map(([x, n, c]) => R(x - 44, 646, 88, 36, U('pan'), `rx="8" stroke="${c}" stroke-width="3"`) + T(x, 673, n, 28, '#fff')).join('') : '');
  }
  function art() {
    const css = '<style>@media(max-width:700px){.ex-v{display:none}}</style>';
    const mur = fois(6, (i) => { const x = i < 3 ? 20 + i * 100 : 1290 + (i - 3) * 100; return R(x, 60, 80, 500, '#fff', 'opacity=".018"') + L(`M${x} 60V560`, '#b49ae0', 1.5, 'opacity=".16"'); });
    const fond = css + defs + mur;
    const scene = R(0, 210, 1600, 50, U('plat')) + L('M0 211H1600', '#c9a8ee', 2, 'opacity=".6"') + '<ellipse cx="800" cy="210" rx="420" ry="80" fill="url(#ex-g)" opacity=".5"/>';
    const lueurs = '<ellipse cx="120" cy="440" rx="130" ry="260" fill="url(#ex-sa)" opacity=".5"/><ellipse cx="290" cy="440" rx="130" ry="260" fill="url(#ex-sb)" opacity=".5"/>';
    const d = '<g class="ex-d">' + lueurs + ring(true) + '</g>';
    const tel = '<ellipse cx="130" cy="150" rx="130" ry="160" fill="url(#ex-sa)" opacity=".6"/><ellipse cx="260" cy="150" rx="130" ry="160" fill="url(#ex-sb)" opacity=".6"/>' + G(87, -58, ring(false), 0.54);
    return ciel(fond) + sol(scene) + gauche('<g class="ex-g">' + G(38, 110, cloches(), 0.95) + cas() + '</g>') + droite(d) + haut(tel);
  }
  DECORS['experiences'] = { ...DECORS['experiences'], art, fond: 'linear-gradient(#0b0819,#1f0d30 44%,#48143a 74%,#170712)' };
})();
