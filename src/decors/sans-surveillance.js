(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const radial = (id, st, cx = 0.35, cy = 0.3, r = 0.75) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const DEFS = '<defs>' + radial('ss-corps', [[0, '#a48bd0'], [0.55, '#5e467f'], [1, '#261a3e']], 0.3, 0.25, 0.85) + deg('ss-aile', [[0, '#74589c'], [1, '#231739']]) + radial('ss-face', [[0, '#f3e9e0'], [0.7, '#c9b2bc'], [1, '#876d92']], 0.45, 0.4, 0.65) + radial('ss-oeil', [[0, '#ffe58a'], [0.6, '#f2a61f'], [1, '#9a4d08']], 0.4, 0.35, 0.65) + radial('ss-ventre', [[0, '#efe3dc'], [1, '#8d739c']], 0.4, 0.3, 0.75) + deg('ss-ecorce', [[0, '#8a6a62'], [0.4, '#4d3436'], [1, '#1e1218']]) + deg('ss-laiton', [[0, '#fff0b8'], [0.4, '#dca63e'], [1, '#6e4512']], 0.5, 1) + deg('ss-metal', [[0, '#cfe6e8'], [1, '#3d6068']]) + radial('ss-lune', [[0, '#fffdf2'], [0.7, '#eef0e0'], [1, '#bccbd8']], 0.4, 0.4, 0.65) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  const lune = (x, y, r) => lueur(`ss-h${x}`, x, y, r * 2.8, r * 2.8, '#d8e8ff', 0.3) + rond(x, y, r, 'url(#ss-lune)') + [[-0.35, -0.2, 0.2], [0.28, 0.3, 0.26], [0.35, -0.38, 0.1], [-0.15, 0.48, 0.11]].map(([a, b, c]) => rond(x + a * r, y + b * r, c * r, '#a9bccd', 'opacity=".35"')).join('');
  /* La forêt lointaine, peinte dans le fond : une lisière qui se répète sans couture, posée sur l'horizon. */
  const foret = (() => { const h = des(4); let d = 'M0 160V130'; for (let x = 0; x < 480; x += 24) { const t = 30 + h() * 90; d += `L${x + 4} ${135 - t * 0.35}L${x + 1} ${136 - t * 0.36}L${x + 9} ${135 - t * 0.7}L${x + 6} ${136 - t * 0.71}L${x + 12} ${130 - t}L${x + 18} ${136 - t * 0.71}L${x + 15} ${135 - t * 0.7}L${x + 23} ${136 - t * 0.36}L${x + 20} ${135 - t * 0.35}L${x + 24} 130`; } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160"><path d="${d}V160Z" fill="#0b2631"/></svg>`)}") left bottom 292px/480px 160px repeat-x`; })();
  /* La chouette, le signe du bâtiment : lavande, aigrettes pointues, grands yeux jaunes cerclés d'or, ailes roses, fenêtres sur le ventre, une étoile. Les pattes en 0,0. */
  function chouette() {
    const bd = bord(4);
    const corps = 'M-90 0C-108-100-108-180-101-210L-108-340L-66-298Q0-318 66-298L108-340L101-210C108-180 108-100 90 0Z';
    let s = F(corps, '#8a3f70', 'transform="translate(16 6)"') + F(corps, '#ab8cff', bd) + L('M-86-6C-102-102-101-180-95-212L-101-326L-64-291Q0-310 64-291L101-326L95-212C101-180 102-102 86-6Z', '#fbe8ff', 4);
    for (const k of [-1, 1]) s += F(`M${k * 98} -170Q${k * 52} -96 ${k * 72} -18Q${k * 108} -84 ${k * 98} -170Z`, '#ff5fc0', bd);
    for (const x of [-47, 47]) s += rond(x, -230, 48, '#ffb13d', bd) + rond(x, -230, 38, '#ffff6a', 'stroke="#b8641c" stroke-width="4"') + rond(x, -230, 21, '#0d0610') + rond(x + 7, -238, 7, '#fff8d8');
    s += F('M-18-209H18L0-170Z', '#ffc14a', bd);
    /* les fenêtres en ogive */
    for (const [y, xs] of [[-122, [-20, 20]], [-74, [-39, 0, 39]], [-26, [-39, 0, 39]]]) s += xs.map((x) => F(`M${x - 14} ${y}v-24a14 15 0 0 1 28 0v24z`, '#fff0a8', bord(3.5))).join('');
    /* les serres */
    for (const x of [-46, 46]) s += [-14, 0, 14].map((d) => { const p = `M${x} -2q${d} 2 ${d * 1.1} 22`; return L(p, ENCRE, 14) + L(p, '#ffb13d', 8); }).join('');
    const etoile = fois(10, (i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 8 : 18; return `${(-84 + Math.cos(a) * r).toFixed(1)} ${(-372 + Math.sin(a) * r).toFixed(1)} `; });
    return s + lueur('ss-et', -84, -372, 36, 36, '#ffee70', 0.7) + F(`M${etoile}Z`, '#ffee55', bord(2.5));
  }
  /* La branche, qui part du tronc. */
  const branche = (x0, x1, y) => F(`M${x1} ${y - 14}C${x1 - 120} ${y + 2} ${x0 + 130} ${y - 8} ${x0} ${y + 4}Q${x0 - 8} ${y + 14} ${x0 + 6} ${y + 18}C${x0 + 130} ${y + 24} ${x1 - 120} ${y + 34} ${x1} ${y + 46}Z`, 'url(#ss-ecorce)', bord()) + L(`M${x0 + 30} ${y + 8}q70-6 120 2M${x0 + 190} ${y + 20}q60-6 110 2`, '#a8877a', 2, 'opacity=".6"') + L(`M${x0 + 60} ${y + 2}q-18-14-20-34m8 14q-14-2-22-10`, '#3c272c', 6) + [[x0 + 38, y - 34], [x0 + 24, y - 20]].map(([a, b]) => F(`M${a} ${b}q-22-18-34 0q18 16 34 0z`, '#1f5a58', bord(2))).join('');
  const arbre = () => F('M346 -2000H420V660H326q26-20 28-80C362 420 344 300 352 140Z', 'url(#ss-ecorce)', bord()) + L('M372 40q10 70-2 140M388 260q-12 80 0 160M368 460q8 60-6 130M380-200q-8 90 4 170', '#140b10', 4) + L('M356 150C350 300 366 430 358 580', '#a8a0c0', 3, 'opacity=".45"');
  /* L'heure du déclencheur et le journal de l'agent, sur un billot, à la lanterne. */
  function veille() {
    let s = '<ellipse cx="190" cy="650" rx="205" ry="19" fill="#030c10" opacity=".65"/>';
    /* le billot et sa planche */
    s += R(50, 540, 270, 108, 'url(#ss-ecorce)', `rx="14" ${bord()}`) + L('M84 556q6 40-4 80M150 552q-8 50 2 88M232 556q10 40 0 80M290 552v84', '#140b10', 4);
    s += `<ellipse cx="185" cy="540" rx="170" ry="26" fill="#a8795a" ${bord()}/>` + [120, 78, 38].map((r) => `<ellipse cx="185" cy="540" rx="${r}" ry="${r * 0.15}" fill="none" stroke="#6d4734" stroke-width="2.5"/>`).join('');
    /* l'ordinateur resté allumé, en lecture seule */
    s += lueur('ss-ec', 130, 440, 170, 120, '#6fe8d8', 0.25) + F('M34 378Q34 368 44 368H212Q222 368 222 378L214 514H42Z', 'url(#ss-metal)', bord(4)) + F('M46 380H210L203 502H53Z', '#08222a');
    s += [402, 428, 454].map((y, i) => L(`M66 ${y}l6 7 12-14`, '#7dffc0', 4.5) + L(`M96 ${y}h${80 - i * 16}`, '#79b8bc', 6)).join('') + G(128, 482, L('M-26 0Q0-22 26 0Q0 22-26 0Z', '#bff6ee', 4) + rond(0, 0, 7, '#5fe0d0'));
    s += F('M16 540L42 514H214L240 540Z', 'url(#ss-metal)', bord(3)) + L('M60 524h136M50 532h156', '#1d3a42', 3, 'stroke-dasharray="9 5"');
    /* le réveil à cloches : le déclencheur planifié */
    s += G(288, 462, L('M-34 56l-14 20M34 56l14 20', '#8a5a1c', 11) + [-38, 38].map((x) => G(x, -56, F('M-24 8Q-22-22 0-22T24 8Z', 'url(#ss-laiton)', bord()), 1, x < 0 ? -34 : 34)).join('') + L('M0-62v-22M-14-86h28', '#dca63e', 7) + rond(0, 0, 68, 'url(#ss-laiton)', bord(4)) + rond(0, 0, 54, '#fbf6e6', bord(2.5)) + fois(12, (i) => L(`M0 -${i % 3 ? 47 : 42}V-50`, '#33232a', i % 3 ? 2.5 : 5, `transform="rotate(${i * 30})"`)) + L('M0 0H32', '#1a1018', 6) + L('M0 0V-40', '#1a1018', 4.5) + rond(0, 0, 6, '#b03a3a') + T(0, 30, '03:00', 15, '#5a4650', 'font-family="monospace"') + L('M-40-22Q-30-42-8-47', '#fff', 5, 'opacity=".7"'));
    return s;
  }
  const k = '<style>.d-sans-surveillance .d-d{overflow:visible}</style>';
  function art() {
    return ciel(DEFS + etoiles(des(9), 80, 420, '#e6f4ff') + lune(1370, 265, 70))
      + sol(DEFS + L('M0 120H1600M0 190H1600', '#2c6a6c', 3, 'opacity=".45"'))
      + gauche(k + DEFS + `<g class="k">${veille()}</g>`)
      + droite(DEFS + `<g class="k">${arbre() + '<ellipse cx="230" cy="652" rx="170" ry="14" fill="#030c10" opacity=".5"/>' + branche(8, 362, 532) + G(190, 530, chouette(), 1.24)}</g>`)
      + haut(DEFS + lune(262, 104, 70) + branche(40, 420, 238) + G(176, 236, chouette(), 0.6));
  }
  DECORS['sans-surveillance'] = { ...DECORS['sans-surveillance'], art, fond: `linear-gradient(transparent calc(100% - 298px),#14343c 0,#06141a),${foret},linear-gradient(#030c1a,#0a2036 45%,#1c4a5a calc(100% - 298px))` };
})();
