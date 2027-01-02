(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const radial = (id, st, cx = 0.35, cy = 0.3, r = 0.75) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const DEFS = '<defs>' + [['ss-p0', '#3f7fa6', '#14264f'], ['ss-p1', '#6a62b8', '#1a1f52'], ['ss-p2', '#9fdcd6', '#22527c'], ['ss-p3', '#ffe2a0', '#a9601f'], ['ss-p4', '#fffaea', '#dba957']].map(([id, a, b]) => deg(id, [[0, a], [1, b]])).join('') + radial('ss-coeur', [[0, '#fffdf4'], [0.65, '#f8e6c4'], [1, '#d79f58']], 0.5, 0.4, 0.62) + radial('ss-iris', [[0, '#fff3a0'], [0.55, '#ffb52a'], [1, '#b85a08']], 0.4, 0.4, 0.62) + '<clipPath id="ss-ccorps"><path d="M0 -52C50 -52 66 -8 60 42C54 92 26 128 0 150C-26 128 -54 92 -60 42C-66 -8 -50 -52 0 -52Z"/></clipPath><clipPath id="ss-ccoeur"><path d="M0 -128C-14 -150 -62 -148 -62 -104C-62 -70 -28 -46 0 -30C28 -46 62 -70 62 -104C62 -148 14 -150 0 -128Z"/></clipPath>' + deg('ss-ecorce', [[0, '#8a6a62'], [0.4, '#4d3436'], [1, '#1e1218']]) + deg('ss-laiton', [[0, '#fff0b8'], [0.4, '#dca63e'], [1, '#6e4512']], 0.5, 1) + deg('ss-metal', [[0, '#cfe6e8'], [1, '#3d6068']]) + radial('ss-lune', [[0, '#fffdf2'], [0.7, '#eef0e0'], [1, '#bccbd8']], 0.4, 0.4, 0.65) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* La chouette effraie, ailes ouvertes devant la lune, à la manière d'une affiche Art déco : plumes en éventail, filets d'or, visage en cœur.
     Dessinée autour de (0,0), le haut du poitrail, puis posée dans le calque. */
  const n = (v) => v.toFixed(1), rad = Math.PI / 180;
  /* Une plume : la racine en 0,0, la pointe vers le haut ; « f » son dégradé, un filet d'or au bord et sur le rachis. */
  const plume = (x, y, l, e_, a, f, or = '#e8b04a', t = 1.8) => G(x, y, F(`M0 0C${n(-e_ * 0.75)} ${n(-l * 0.3)} ${n(-e_ * 0.62)} ${n(-l * 0.86)} 0 ${n(-l)}C${n(e_ * 0.62)} ${n(-l * 0.86)} ${n(e_ * 0.75)} ${n(-l * 0.3)} 0 0Z`, `url(#${f})`, `stroke="#0b1230" stroke-width="${t + 1.6}"`)
    + L(`M${n(-e_ * 0.44)} ${n(-l * 0.72)}C${n(-e_ * 0.36)} ${n(-l * 0.88)} ${n(-e_ * 0.16)} ${n(-l * 0.94)} 0 ${n(-l + 4)}C${n(e_ * 0.16)} ${n(-l * 0.94)} ${n(e_ * 0.36)} ${n(-l * 0.88)} ${n(e_ * 0.44)} ${n(-l * 0.72)}`, or, t) + L(`M0 ${n(-l * 0.25)}V${n(-l + 12)}`, or, t * 0.7, 'opacity=".7"'), 1, a);
  /* Une aile : des éventails superposés, des rémiges aux petites plumes de l'épaule. */
  function aile() {
    const bras = (t) => [34 + 104 * t, 6 - 104 * t + 26 * Math.sin(t * Math.PI)]; /* de l'épaule au poignet */
    const rang = (nb, l0, l1, e0, f, a0, a1, t0 = 0, t1 = 1) => { let s = ''; for (let i = 0; i < nb; i++) { const k = i / (nb - 1), [x, y] = bras(t0 + (t1 - t0) * k); s += plume(x, y, l0 + (l1 - l0) * k, e0, a0 + (a1 - a0) * k, f); } return s; };
    let s = rang(8, 128, 168, 40, 'ss-p0', 158, 92);
    const [px, py] = bras(1);
    for (let i = 8; i >= 0; i--) s += plume(px, py, [176, 192, 200, 200, 196, 188, 180, 174, 168][i], 38, 8 + i * 10, i % 2 ? 'ss-p0' : 'ss-p1');
    s += rang(8, 84, 104, 34, 'ss-p2', 156, 88);
    for (let i = 6; i >= 0; i--) s += plume(px, py, 116 - Math.abs(i - 2) * 4, 32, 10 + i * 12, 'ss-p2');
    s += rang(9, 50, 62, 27, 'ss-p3', 150, 70);
    for (let i = 4; i >= 0; i--) s += plume(px, py, 66, 25, 8 + i * 15, 'ss-p3');
    return s + rang(10, 27, 32, 20, 'ss-p4', 140, 40);
  }
  function chouette() {
    const A = aile();
    let queue = ''; for (const i of [3, -3, 2, -2, 1, -1, 0]) queue += plume(i * 5, 112, 128 - Math.abs(i) * 7, 34, 180 - i * 11, Math.abs(i) % 2 ? 'ss-p1' : 'ss-p0');
    for (const i of [2, -2, 1, -1, 0]) queue += plume(i * 6, 108, 70 - Math.abs(i) * 5, 26, 180 - i * 13, 'ss-p2');
    /* le corps : une goutte, en écailles d'or et d'ivoire */
    const corps = 'M0 -52C50 -52 66 -8 60 42C54 92 26 128 0 150C-26 128 -54 92 -60 42C-66 -8 -50 -52 0 -52Z';
    let ec = ''; for (let r = 9; r >= 0; r--) for (let i = -4; i <= 4; i++) ec += plume(i * 19 + (r % 2) * 9.5, -38 + r * 18, 31, 21, 180, Math.abs(i * 19 + (r % 2) * 9.5) > 36 ? 'ss-p3' : 'ss-p4', '#c98a2e', 1.3);
    /* les serres, repliées sous le ventre */
    const serre = (x) => [-11, 0, 11].map((d) => L(`M${x} 122Q${x + d * 0.8} 136 ${x + d} 146`, '#0b1230', 9) + L(`M${x} 122Q${x + d * 0.8} 136 ${x + d} 146`, '#e8b04a', 5.5) + F(`M${x + d - 4} 143q9 2 5 17q-8-6-5-17z`, '#101a3c', 'stroke="#e8b04a" stroke-width="1"')).join('');
    /* la tête : un cœur d'ivoire cerclé d'or, deux yeux profonds */
    const coeur = 'M0 -128C-14 -150 -62 -148 -62 -104C-62 -70 -28 -46 0 -30C28 -46 62 -70 62 -104C62 -148 14 -150 0 -128Z';
    let rayons = ''; for (const k of [-1, 1]) for (let i = 0; i < 26; i++) { const a = (i / 26) * 360 * rad, cx = k * 27, cy = -101; rayons += L(`M${n(cx + Math.cos(a) * 19)} ${n(cy + Math.sin(a) * 19)}L${n(cx + Math.cos(a) * 31)} ${n(cy + Math.sin(a) * 33)}`, '#d9a860', 1.2, 'opacity=".75"'); }
    let couronne = ''; for (let i = -7; i <= 7; i++) couronne += plume(i * 4.5, -92, 66 - Math.abs(i) * 0.8, 21, i * 14.5, i % 2 ? 'ss-p3' : 'ss-p2', '#ffe2a0', 1.3);
    const tete = couronne + F(coeur, '#0b1230', 'stroke="#0b1230" stroke-width="15" stroke-linejoin="round"') + F(coeur, 'url(#ss-coeur)', 'stroke="#e8b04a" stroke-width="6" stroke-linejoin="round"') + `<g clip-path="url(#ss-ccoeur)">${rayons}</g>`
      + [-1, 1].map((k) => lueur(`ss-oe${k}`, k * 27, -101, 30, 30, '#ffb52a', 0.55) + G(k * 27, -101, F('M-20 3C-14 -15 12 -19 20 -7C17 12 -7 18 -20 3Z', '#0b1230') + rond(1, -2, 11.5, 'url(#ss-iris)') + rond(1, -2, 6.5, '#050818') + rond(-3, -6, 3, '#fffdf0') + L('M-21 2C-14 -17 12 -21 21 -8', '#e8b04a', 2.4), k < 0 ? 1 : 1, 0, k < 0 ? '' : 'style="transform-box:fill-box"')).join('')
      + F('M0 -94C9 -84 8 -62 0 -48C-8 -62 -9 -84 0 -94Z', 'url(#ss-p3)', 'stroke="#0b1230" stroke-width="2.5"') + L('M-2 -82C-5 -72 -4 -64 -1 -57', '#fff8e4', 1.8);
    return queue + A + `<g transform="scale(-1 1)">${A}</g>` + serre(-20) + serre(20) + F(corps, '#0b1230', 'stroke="#0b1230" stroke-width="7"') + F(corps, 'url(#ss-p3)') + `<g clip-path="url(#ss-ccorps)">${ec}</g>` + L(corps, '#e8b04a', 2.2) + tete;
  }
  /* Le lac sous la lune : son reflet en traits de lumière, et des roseaux filetés d'or sur les deux rives. */
  function lac() {
    const h = des(12);
    let s = lueur('ss-lac', 200, 598, 190, 90, '#ffe9b8', 0.28);
    for (let i = 0; i < 13; i++) {
      const y = 524 + i * 12.5, l = 128 - Math.abs(i - 3) * 9.5 + (h() - 0.5) * 22, x = 200 + (h() - 0.5) * 16, c = i % 3 === 1 ? '#e8b04a' : '#fff3d0', o = (0.85 - i * 0.045).toFixed(2);
      s += L(`M${n(x - l)} ${n(y)}H${n(x + l * (0.2 + h() * 0.3))}M${n(x + l * 0.62)} ${n(y)}H${n(x + l)}`, c, i % 3 === 1 ? 2.2 : 4.5 - i * 0.16, `opacity="${o}"`);
    }
    const roseau = (x, y, t, a, epi) => G(x, y, L(`M0 0Q${n(-t * 0.02)} ${n(-t * 0.5)} ${n(t * 0.05)} ${n(-t)}`, '#0b1a30', 6) + L(`M0 0Q${n(-t * 0.02)} ${n(-t * 0.5)} ${n(t * 0.05)} ${n(-t)}`, '#2f6f80', 3) + (epi ? G(t * 0.05, -t + 6, R(-6, -36, 12, 40, 'url(#ss-p3)', `rx="6" stroke="#0b1230" stroke-width="2.5"`) + L('M0 -36V-50', '#e8b04a', 2)) : ''), 1, a);
    const feuille = (x, y, t, a) => G(x, y, F(`M-5 0Q${n(-t * 0.14)} ${n(-t * 0.6)} ${n(t * 0.12)} ${n(-t)}Q${n(t * 0.03)} ${n(-t * 0.5)} 6 0Z`, 'url(#ss-p0)', 'stroke="#0b1230" stroke-width="2"') + L(`M0 -6Q${n(-t * 0.06)} ${n(-t * 0.56)} ${n(t * 0.11)} ${n(-t + 5)}`, '#e8b04a', 1.3, 'opacity=".8"'), 1, a);
    for (const k of [-1, 1]) {
      let g = ''; for (const [x, t, a] of [[10, 120, -16], [34, 150, -7], [58, 118, 8], [78, 84, 20]]) g += feuille(x, 0, t, a);
      for (const [x, t, a] of [[22, 168, -6], [46, 138, 5]]) g += roseau(x, 0, t, a, 1);
      for (const [x, t, a] of [[4, 78, -26], [48, 92, 0], [66, 62, 14]]) g += feuille(x, 0, t, a);
      s += `<g transform="translate(${k < 0 ? 40 : 360} 690) scale(${-k} 1)">${g}</g>`;
    }
    return s;
  }
  const lune = (x, y, r) => lueur(`ss-h${x}`, x, y, r * 1.22, r * 1.22, '#dcecff', 0.55) + rond(x, y, r, 'url(#ss-lune)') + [[-0.55, -0.3, 0.16], [0.52, 0.22, 0.2], [0.42, -0.55, 0.09], [-0.6, 0.34, 0.1], [0.16, -0.72, 0.07], [0.7, -0.12, 0.06]].map(([a, b, c]) => rond(x + a * r, y + b * r, c * r, '#a9bccd', 'opacity=".4"') + rond(x + a * r + 2, y + b * r + 2, c * r * 0.72, '#c3d1dc', 'opacity=".5"')).join('');
  /* La forêt lointaine, peinte dans le fond : une lisière qui se répète sans couture, posée sur l'horizon. */
  const foret = (() => { const h = des(4); let d = 'M0 160V130'; for (let x = 0; x < 480; x += 24) { const t = 30 + h() * 90; d += `L${x + 4} ${135 - t * 0.35}L${x + 1} ${136 - t * 0.36}L${x + 9} ${135 - t * 0.7}L${x + 6} ${136 - t * 0.71}L${x + 12} ${130 - t}L${x + 18} ${136 - t * 0.71}L${x + 15} ${135 - t * 0.7}L${x + 23} ${136 - t * 0.36}L${x + 20} ${135 - t * 0.35}L${x + 24} 130`; } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160"><path d="${d}V160Z" fill="#0b2631"/></svg>`)}") left bottom 292px/480px 160px repeat-x`; })();
  /* L'heure du déclencheur et le journal de l'agent, sur un billot, à la lanterne. */
  function veille() {
    let s = '<ellipse cx="190" cy="650" rx="180" ry="19" fill="#030c10" opacity=".65"/>';
    /* le billot et sa planche */
    s += R(50, 540, 270, 108, 'url(#ss-ecorce)', `rx="14" ${bord()}`) + L('M84 556q6 40-4 80M150 552q-8 50 2 88M232 556q10 40 0 80M290 552v84', '#140b10', 4);
    s += `<ellipse cx="185" cy="540" rx="170" ry="26" fill="#a8795a" ${bord()}/>` + [120, 78, 38].map((r) => `<ellipse cx="185" cy="540" rx="${r}" ry="${r * 0.15}" fill="none" stroke="#6d4734" stroke-width="2.5"/>`).join('');
    /* l'ordinateur resté allumé, en lecture seule */
    s += lueur('ss-ec', 130, 440, 120, 100, '#6fe8d8', 0.25) + F('M34 378Q34 368 44 368H212Q222 368 222 378L214 514H42Z', 'url(#ss-metal)', bord(4)) + F('M46 380H210L203 502H53Z', '#08222a');
    s += [402, 428, 454].map((y, i) => L(`M66 ${y}l6 7 12-14`, '#7dffc0', 4.5) + L(`M96 ${y}h${80 - i * 16}`, '#79b8bc', 6)).join('') + G(128, 482, L('M-26 0Q0-22 26 0Q0 22-26 0Z', '#bff6ee', 4) + rond(0, 0, 7, '#5fe0d0'));
    s += F('M16 540L42 514H214L240 540Z', 'url(#ss-metal)', bord(3)) + L('M60 524h136M50 532h156', '#1d3a42', 3, 'stroke-dasharray="9 5"');
    /* le réveil à cloches : le déclencheur planifié */
    s += G(288, 462, L('M-34 56l-14 20M34 56l14 20', '#8a5a1c', 11) + [-38, 38].map((x) => G(x, -56, F('M-24 8Q-22-22 0-22T24 8Z', 'url(#ss-laiton)', bord()), 1, x < 0 ? -34 : 34)).join('') + L('M0-62v-22M-14-86h28', '#dca63e', 7) + rond(0, 0, 68, 'url(#ss-laiton)', bord(4)) + rond(0, 0, 54, '#fbf6e6', bord(2.5)) + fois(12, (i) => L(`M0 -${i % 3 ? 47 : 42}V-50`, '#33232a', i % 3 ? 2.5 : 5, `transform="rotate(${i * 30})"`)) + L('M0 0H32', '#1a1018', 6) + L('M0 0V-40', '#1a1018', 4.5) + rond(0, 0, 6, '#b03a3a') + T(0, 30, '03:00', 15, '#5a4650', 'font-family="monospace"') + L('M-40-22Q-30-42-8-47', '#fff', 5, 'opacity=".7"'));
    return s;
  }
  const k = '<style>.d-sans-surveillance .d-d{overflow:visible}</style>';
  /* Les anneaux d'or autour de la lune, la chouette devant, le lac dessous. */
  const scene = () => lune(200, 262, 150) + [162, 174, 180].map((r, i) => `<circle cx="200" cy="262" r="${r}" fill="none" stroke="#e8b04a" stroke-width="${[1.5, 3, 1][i]}" opacity="${[0.5, 0.75, 0.4][i]}"/>`).join('') + lac() + G(200, 302, chouette(), 0.645);
  function art() {
    return ciel(DEFS + etoiles(des(9), 80, 420, '#e6f4ff'))
      + sol(DEFS + L('M0 120H1600M0 190H1600', '#2c6a6c', 3, 'opacity=".45"'))
      + gauche(k + DEFS + `<g class="k">${veille()}</g>`)
      + droite(DEFS + scene())
      + haut(DEFS + G(88, 0, scene(), 0.44));
  }
  DECORS['sans-surveillance'] = { ...DECORS['sans-surveillance'], art, fond: `linear-gradient(transparent calc(100% - 298px),#14343c 0,#06141a),${foret},linear-gradient(#030c1a,#0a2036 45%,#1c4a5a calc(100% - 298px))` };
})();
