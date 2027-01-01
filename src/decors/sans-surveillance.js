(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const radial = (id, st, cx = 0.35, cy = 0.3, r = 0.75) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const DEFS = '<defs>' + radial('ss-corps', [[0, '#a48bd0'], [0.55, '#5e467f'], [1, '#261a3e']], 0.3, 0.25, 0.85) + deg('ss-aile', [[0, '#74589c'], [1, '#231739']]) + radial('ss-face', [[0, '#f3e9e0'], [0.7, '#c9b2bc'], [1, '#876d92']], 0.45, 0.4, 0.65) + radial('ss-oeil', [[0, '#ffe58a'], [0.6, '#f2a61f'], [1, '#9a4d08']], 0.4, 0.35, 0.65) + radial('ss-ventre', [[0, '#efe3dc'], [1, '#8d739c']], 0.4, 0.3, 0.75) + deg('ss-ecorce', [[0, '#8a6a62'], [0.4, '#4d3436'], [1, '#1e1218']]) + deg('ss-laiton', [[0, '#fff0b8'], [0.4, '#dca63e'], [1, '#6e4512']], 0.5, 1) + deg('ss-metal', [[0, '#cfe6e8'], [1, '#3d6068']]) + radial('ss-lune', [[0, '#fffdf2'], [0.7, '#eef0e0'], [1, '#bccbd8']], 0.4, 0.4, 0.65) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  const lune = (x, y, r) => lueur(`ss-h${x}`, x, y, r * 2.8, r * 2.8, '#d8e8ff', 0.3) + rond(x, y, r, 'url(#ss-lune)') + [[-0.35, -0.2, 0.2], [0.28, 0.3, 0.26], [0.35, -0.38, 0.1], [-0.15, 0.48, 0.11]].map(([a, b, c]) => rond(x + a * r, y + b * r, c * r, '#a9bccd', 'opacity=".35"')).join('');
  /* La forêt lointaine, peinte dans le fond : une lisière qui se répète sans couture, posée sur l'horizon. */
  const foret = (() => { const h = des(4); let d = 'M0 160V130'; for (let x = 0; x < 480; x += 24) { const t = 30 + h() * 90; d += `L${x + 4} ${135 - t * 0.35}L${x + 1} ${136 - t * 0.36}L${x + 9} ${135 - t * 0.7}L${x + 6} ${136 - t * 0.71}L${x + 12} ${130 - t}L${x + 18} ${136 - t * 0.71}L${x + 15} ${135 - t * 0.7}L${x + 23} ${136 - t * 0.36}L${x + 20} ${135 - t * 0.35}L${x + 24} 130`; } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160"><path d="${d}V160Z" fill="#0b2631"/></svg>`)}") left bottom 292px/480px 160px repeat-x`; })();
  /* La chouette, de face, les pattes en 0,0 : elle veille pendant que personne ne regarde. */
  function chouette() {
    let s = '';
    /* la queue, sous la branche */
    s += F('M-36 -30L-50 48Q-34 62-20 50Q0 68 20 50Q34 62 50 48L36 -30Z', 'url(#ss-aile)', bord()) + L('M-20 50L-12 4M20 50L12 4', '#b79ee0', 2, 'opacity=".55"');
    const corps = 'M0 8C-74 8-108-60-104-142C-102-184-92-200-100-232L-112-312L-60-282Q0-308 60-282L112-312L100-232C92-200 102-184 104-142C108-60 74 8 0 8Z';
    s += F(corps, 'url(#ss-corps)', bord(4)) + L('M-108-306L-98-232C-90-200-100-180-101-142C-105-84-86-36-52-8', '#cfe3ff', 4, 'opacity=".75"');
    /* le poitrail, ses chevrons */
    s += F('M0-166C-44-166-62-120-58-78C-52-26-28-4 0-4S52-26 58-78C62-120 44-166 0-166Z', 'url(#ss-ventre)');
    for (let j = 0; j < 5; j++) for (let i = 0; i < 4 - (j % 2 ? 1 : 0) - (j === 4 ? 1 : 0); i++) { const x = -39 + i * 26 + (j % 2) * 13 + (j === 4 ? 13 : 0), y = -140 + j * 27; s += L(`M${x - 8} ${y}q8 14 8 14t8-14`, '#5b4272', 3.5); }
    /* les ailes repliées, rang par rang */
    for (const k of [-1, 1]) {
      s += G(0, 0, F('M-86-176C-116-130-112-40-62 22C-56-4-46-20-44-44C-68-84-66-140-56-172Q-70-186-86-176Z', 'url(#ss-aile)', bord()) + [[-100, -128], [-102, -100], [-96, -72], [-86, -46]].map(([x, y], i) => L(`M${x} ${y}q14 16 26 2t20 4`, '#b79ee0', 2.5, `opacity="${0.75 - i * 0.1}"`)).join('') + L('M-86-40Q-78-14-64 10M-72-48Q-66-28-57-10', '#b79ee0', 2, 'opacity=".5"'), 1, 0, k > 0 ? 'transform="scale(-1 1)"' : '').replace('transform="translate(0 0)" transform', 'transform');
    }
    /* le masque, en cœur */
    s += F('M0-258C20-286 92-288 90-226C88-184 44-164 0-148C-44-164-88-184-90-226C-92-288-20-286 0-258Z', 'url(#ss-face)', 'stroke="#3a2550" stroke-width="6" stroke-linejoin="round"');
    for (const x of [-40, 40]) {
      s += [31, 25].map((r) => rond(x, -222, r + 5, 'none', 'stroke="#8d739c" stroke-width="1.5" opacity=".6"')).join('') + rond(x, -222, 27, ENCRE) + rond(x, -222, 22, 'url(#ss-oeil)') + rond(x, -219, 11, '#120a16') + rond(x - 5, -224, 4, '#fff');
      /* la paupière et le sourcil : un regard attentif */
      const k = x < 0 ? 1 : -1;
      s += F(`M${x - 28 * k} -242L${x + 28 * k} -226Q${x + 22 * k} -252 ${x - 4 * k} -250Q${x - 24 * k} -249 ${x - 28 * k} -242Z`, '#5e467f', bord(2.5)) + L(`M${x - 46 * k} -266Q${x - 6 * k} -256 ${x + 34 * k} -230`, '#36234f', 10);
    }
    s += F('M-13-214Q0-222 13-214Q14-188 0-168Q-4-188-13-214Z', 'url(#ss-laiton)', bord(2.5)) + L('M-3-211Q-6-198-2-188', '#fff6cc', 3);
    /* les serres */
    for (const x of [-34, 34]) s += [-15, 0, 15].map((d) => { const p = `M${x} -2q${d} 2 ${d * 1.2} 24`; return L(p, ENCRE, 13) + L(p, '#d79b3a', 8) + L(`M${x + d * 1.2} 22q1 7 -3 10`, '#1a1018', 4); }).join('');
    return s;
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
  const herbe = (graine, n) => { const h = des(graine); return fois(n, () => { const x = h() * 1600, y = 60 + h() * 190; return L(`M${x} ${y}q-3-10-10-16M${x} ${y}v-20M${x} ${y}q3-10 10-15`, '#2c6a6c', 2.5, 'opacity=".55"'); }); };
  const k = '<style>.d-sans-surveillance .d-d{overflow:visible}@media (min-width:701px) and (max-width:1640px){.d-sans-surveillance .d-g .k{transform:scale(.58);transform-origin:0 665px}.d-sans-surveillance .d-d .k{transform:scale(.6);transform-origin:400px 665px}}</style>';
  function art() {
    return ciel(DEFS + etoiles(des(9), 80, 420, '#e6f4ff') + lune(1370, 265, 70))
      + sol(DEFS + herbe(6, 70) + [[700, 215, 50], [820, 175, 38], [905, 142, 28], [968, 116, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.27}" fill="#5b8086" stroke="#0a1a20" stroke-width="3"/><ellipse cx="${x - r * 0.15}" cy="${y - r * 0.07}" rx="${r * 0.6}" ry="${r * 0.1}" fill="#a9cdd0" opacity=".5"/>`).join(''))
      + gauche(k + DEFS + `<g class="k">${veille()}</g>`)
      + droite(DEFS + `<g class="k">${arbre() + '<ellipse cx="230" cy="652" rx="170" ry="14" fill="#030c10" opacity=".5"/>' + branche(8, 362, 532) + G(190, 530, chouette(), 1.3)}</g>`)
      + haut(DEFS + lune(262, 104, 70) + branche(40, 420, 238) + G(176, 236, chouette(), 0.68));
  }
  DECORS['sans-surveillance'] = { ...DECORS['sans-surveillance'], art, fond: `linear-gradient(transparent calc(100% - 298px),#14343c 0,#06141a),${foret},linear-gradient(#030c1a,#0a2036 45%,#1c4a5a calc(100% - 298px))` };
})();
