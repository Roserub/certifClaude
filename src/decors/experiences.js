/* Comparer deux configurations : la même scène pour A et B. Deux colonnes de mesure jumelles, chacune sous sa lumière, la bande de bruit
   qui les traverse toutes deux ; en face, les deux distributions qui se chevauchent ; en bas, les mêmes cas passés aux deux. */
(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="ex-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#ex-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('a', ['#0f2a72', '#3f8dff', '#bfe4ff', '#2a62d0', '#10245c'], 1, 0)}${lg('b', ['#6a0a2a', '#ff4d6a', '#ffc4cc', '#c92450', '#520820'], 1, 0)}${lg('met', ['#4a3c6c', '#f4efff', '#8f80b4', '#2e2348'], 1, 0)}${lg('pierre', ['#3a2c52', '#8a74a8', '#4a3a66', '#1e1532'], 1, 0)}${lg('pan', ['#2a1746', '#0c0618'])}${lg('fa', ['#8cc4ff77', '#8cc4ff00'])}${lg('fb', ['#ff8fa477', '#ff8fa400'])}${lg('plat', ['#43295c', '#140a22'])}${halo('ex-g', '#ffd96b', 0.45)}${halo('ex-sa', '#5aa4ff', 0.5)}${halo('ex-sb', '#ff5c7c', 0.5)}</defs>`;
  /* Une colonne de verre graduée, remplie jusqu'au score ; moustache d'incertitude. Pied en (0,0), haute de h0. */
  function colonne(c, lettre, h0, score, n, e, coul) {
    const niv = -score * h0;
    return `<ellipse cx="0" cy="0" rx="58" ry="11" fill="${coul}" opacity=".3"/>` + R(-42, -h0, 84, h0 - 8, '#d9ccff', 'rx="8" opacity=".09"')
      + R(-36, niv, 72, -niv - 10, U(c), 'rx="3"') + `<ellipse cx="0" cy="${niv}" rx="36" ry="8" fill="${coul}" stroke="#fff" stroke-width="1.5"/>`
      + fois(9, (i) => L(`M26 ${-h0 + 24 + i * (h0 - 44) / 9}h${i % 2 ? 9 : 15}`, '#fff', 1.5, 'opacity=".6"'))
      + R(-42, -h0, 84, h0 - 8, 'none', 'rx="8" stroke="#e6dcff" stroke-width="2.5" opacity=".75"') + L(`M-31 ${-h0 + 12}V-20`, '#fff', 6, 'opacity=".3"')
      + R(-52, -14, 104, 22, U('met'), `rx="7" ${K}`) + R(-48, -h0 - 14, 96, 18, U('met'), `rx="7" ${K}`) + `<ellipse cx="0" cy="${-h0 - 14}" rx="30" ry="6" fill="${coul}" ${K}/>`
      + L(`M0 ${niv - e}V${niv + e}M-17 ${niv - e}h34M-17 ${niv + e}h34`, ENCRE, 8) + L(`M0 ${niv - e}V${niv + e}M-17 ${niv - e}h34M-17 ${niv + e}h34`, '#fff4d0', 4) + rond(0, niv, 5, '#fff4d0', K)
      + T(0, niv + e + 38, n, 30, '#fff', `stroke="${ENCRE}" stroke-width="5" paint-order="stroke"`) + T(0, 48, lettre, 38, coul);
  }
  const socle = (x, y, l) => `<ellipse cx="${x}" cy="${y + 80}" rx="${l * 0.62}" ry="13" fill="#05020c" opacity=".6"/>` + F(`M${x - l / 2} ${y}l18-16h${l - 36}l18 16z`, '#a894c8', K) + R(x - l / 2, y, l, 62, U('pierre'), K) + R(x - l / 2 - 12, y + 60, l + 24, 20, U('pierre'), `rx="3" ${K}`) + L(`M${x - l / 2 + 4} ${y + 3}h${l - 8}`, '#e6dcff', 2, 'opacity=".6"');
  const bande = (x, y, l, h) => R(x, y, l, h, '#ffd96b', 'opacity=".2"') + L(`M${x} ${y}h${l}M${x} ${y + h}h${l}`, '#ffd96b', 2.5, 'stroke-dasharray="9 7"');
  /* Le rail et le projecteur d'une colonne. */
  const projo = (x, y, c, vers, bas) => F(`M${x - 16} ${y}h32L${vers + 70} ${bas}H${vers - 70}z`, U(c)) + G(x, y, R(-5, -30, 10, 18, U('met'), K) + F('M-18-14h36l8 22h-52z', U('met'), K) + `<ellipse cx="0" cy="9" rx="24" ry="6" fill="#fff8e0"/>`, 1, (x - vers) / 9);
  /* Le pupitre des distributions : deux cloches qui se recouvrent. */
  function cloches() {
    const cl = (cx, c, coul) => { const d = `M${cx - 88} 320C${cx - 40} 320 ${cx - 36} 170 ${cx} 170S${cx + 40} 320 ${cx + 88} 320`; return F(d + 'Z', coul, 'opacity=".32"') + L(d, coul, 5) + L(`M${cx} 170V320`, coul, 2, 'stroke-dasharray="5 6"'); };
    return `<ellipse cx="130" cy="648" rx="115" ry="11" fill="#05020c" opacity=".55"/>` + R(118, 360, 24, 276, U('met'), K) + F('M70 646q6-22 40-24h40q34 2 40 24z', U('met'), K)
      + R(10, 120, 252, 252, '#05020c', 'rx="14" opacity=".45"') + R(2, 110, 252, 252, U('met'), `rx="14" ${K}`) + R(14, 122, 228, 228, U('pan'), `rx="7" ${K}`)
      + cl(106, 'a', '#6db6ff') + cl(152, 'b', '#ff7088') + L('M26 320H230', '#cdbcf2', 2.5) + fois(11, (i) => L(`M${28 + i * 20} 320v7`, '#cdbcf2', 2)) + T(52, 160, 'A', 30, '#6db6ff') + T(206, 160, 'B', 30, '#ff7088') + L('M18 127H238', '#fff', 1.5, 'opacity=".22"');
  }
  /* Dix cas, chacun passé sous A puis sous B : des voyants jumeaux, les désaccords cerclés. */
  function cas() {
    let s = R(506, 172, 604, 78, '#05020c', 'rx="16" opacity=".5"') + R(498, 162, 604, 80, U('met'), `rx="16" ${K}`) + R(508, 170, 584, 64, U('pan'), `rx="10" ${K}`) + T(534, 194, 'A', 22, '#6db6ff') + T(534, 229, 'B', 22, '#ff7088');
    for (let i = 0; i < 10; i++) {
      const x = 578 + i * 53, d = i === 3 || i === 7, a = i !== 5 && i !== 7, b = d ? !a : a;
      if (d) s += R(x - 21, 166, 42, 72, '#ffd96b', 'rx="14" opacity=".25"') + R(x - 21, 166, 42, 72, 'none', 'rx="14" stroke="#ffd96b" stroke-width="3.5"');
      s += [[187, a, '#6db6ff'], [218, b, '#ff7088']].map(([y, ok, c]) => (ok ? rond(x, y, 17, c, 'opacity=".25"') : '') + rond(x, y, 11, ok ? c : '#241640', K) + rond(x - 3, y - 4, 3, '#fff', `opacity="${ok ? 0.8 : 0.15}"`)).join('');
    }
    return s;
  }
  function art() {
    const css = '<style>@media(min-width:701px) and (max-width:1499px){.ex-d{transform:scale(.6);transform-origin:400px 660px}.ex-g{transform:scale(.66);transform-origin:0 660px}}@media(max-width:700px){.ex-v{display:none}}@media(max-width:1499px){.ex-p{display:none}}</style>';
    const mur = fois(6, (i) => { const x = i < 3 ? 20 + i * 100 : 1290 + (i - 3) * 100; return R(x, 60, 80, 500, '#fff', 'opacity=".018"') + L(`M${x} 60V560`, '#b49ae0', 1.5, 'opacity=".16"'); });
    const fond = css + defs + mur + '<g class="ex-v ex-p">' + R(1392, 26, 210, 9, U('met')) + projo(1418, 70, 'fa', 1372, 640) + projo(1540, 70, 'fb', 1503, 640) + '</g>';
    const scene = R(0, 210, 1600, 50, U('plat')) + L('M0 211H1600', '#c9a8ee', 2, 'opacity=".6"') + '<ellipse cx="800" cy="210" rx="420" ry="80" fill="url(#ex-g)" opacity=".5"/>' + '<g class="ex-v">' + cas() + '</g>';
    const d = '<g class="ex-d"><ellipse cx="130" cy="300" rx="130" ry="300" fill="url(#ex-sa)" opacity=".55"/><ellipse cx="280" cy="300" rx="130" ry="300" fill="url(#ex-sb)" opacity=".55"/>' + socle(205, 578, 340)
      + bande(24, 174, 362, 40) + G(126, 566, colonne('a', 'A', 486, 0.76, '80', 44, '#6db6ff')) + G(284, 566, colonne('b', 'B', 486, 0.82, '85', 44, '#ff7088')) + '</g>';
    const tel = '<ellipse cx="130" cy="150" rx="130" ry="160" fill="url(#ex-sa)" opacity=".6"/><ellipse cx="260" cy="150" rx="130" ry="160" fill="url(#ex-sb)" opacity=".6"/>' + R(60, 258, 270, 16, U('pierre'), `rx="3" ${K}`)
      + bande(48, 72, 294, 30) + G(130, 250, colonne('a', 'A', 206, 0.76, '80', 25, '#6db6ff'), 1) + G(260, 250, colonne('b', 'B', 206, 0.82, '85', 25, '#ff7088'), 1);
    return ciel(fond) + sol(scene) + gauche('<g class="ex-g">' + cloches() + '</g>') + droite(d) + haut(tel);
  }
  DECORS['experiences'] = { ...DECORS['experiences'], art, fond: 'linear-gradient(#0b0819,#1f0d30 44%,#48143a 74%,#170712)' };
})();
