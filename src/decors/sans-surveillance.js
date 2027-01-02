(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const radial = (id, st, cx = 0.35, cy = 0.3, r = 0.75) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const DEFS = '<defs>' + [['ss-p0', '#3f7fa6', '#14264f'], ['ss-p1', '#6a62b8', '#1a1f52'], ['ss-p2', '#9fdcd6', '#22527c'], ['ss-p3', '#ffe2a0', '#a9601f'], ['ss-p4', '#fffaea', '#dba957']].map(([id, a, b]) => deg(id, [[0, a], [1, b]])).join('') + radial('ss-coeur', [[0, '#fffdf4'], [0.65, '#f8e6c4'], [1, '#d79f58']], 0.5, 0.4, 0.62) + radial('ss-iris', [[0, '#fff3a0'], [0.55, '#ffb52a'], [1, '#b85a08']], 0.4, 0.4, 0.62) + '<clipPath id="ss-corps"><path d="M0 -214C40 -214 62 -190 62 -158C62 -142 60 -132 62 -118C68 -72 50 -24 24 -4C10 4 -10 4 -24 -4C-50 -24 -68 -72 -62 -118C-60 -132 -62 -142 -62 -158C-62 -190 -40 -214 0 -214Z"/></clipPath>' + deg('ss-poitrail', [[0, '#e8b77c'], [0.5, '#f6d9a8'], [1, '#c98c54']]) + deg('ss-aile', [[0, '#9a5f3a'], [0.55, '#6a3a28'], [1, '#3a1d1c']], 0.3, 1) + deg('ss-tete', [[0, '#8a5434'], [0.6, '#b57a48'], [1, '#d9a468']]) + radial('ss-disque', [[0, '#ffd59a'], [0.55, '#ee9f55'], [1, '#c56a30']], 0.45, 0.45, 0.62) + deg('ss-branche', [[0, '#8d6a5c'], [0.4, '#5a3c38'], [1, '#24151c']]) + deg('ss-ecorce', [[0, '#8a6a62'], [0.4, '#4d3436'], [1, '#1e1218']]) + deg('ss-laiton', [[0, '#fff0b8'], [0.4, '#dca63e'], [1, '#6e4512']], 0.5, 1) + deg('ss-metal', [[0, '#cfe6e8'], [1, '#3d6068']]) + radial('ss-lune', [[0, '#fffdf2'], [0.7, '#eef0e0'], [1, '#bccbd8']], 0.4, 0.4, 0.65) + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  const n = (v) => v.toFixed(1), rad = Math.PI / 180;
  /* Un hibou moyen-duc, petit, posé sur sa branche devant la lune : grandes aigrettes, disque roux, ailes repliées. Les pattes sont en (0,0). */
  function hibou() {
    const h = des(7), trait = (w = 3) => `stroke="#0b1230" stroke-width="${w}" stroke-linejoin="round"`;
    const corps = 'M0 -214C40 -214 62 -190 62 -158C62 -142 60 -132 62 -118C68 -72 50 -24 24 -4C10 4 -10 4 -24 -4C-50 -24 -68 -72 -62 -118C-60 -132 -62 -142 -62 -158C-62 -190 -40 -214 0 -214Z';
    /* la queue, sous la branche */
    let s = [[-13, 7], [13, -7], [0, 0]].map(([x, a]) => G(x, -14, F('M-12 0L-11 66Q0 80 11 66L12 0Z', 'url(#ss-aile)', trait(2.5)) + L('M-9 34Q0 39 9 34M-9 50Q0 55 9 50', '#d9a878', 3, 'opacity=".6"'), 1, a)).join('');
    s += F(corps, '#0b1230', trait(7)) + F(corps, 'url(#ss-poitrail)');
    /* le plumage du ventre : des flammèches brunes, en quinconce */
    let fl = ''; for (let r = 0; r < 7; r++) for (let i = -2; i <= 2; i++) { const x = (i + (r % 2 ? 0.5 : 0)) * 17 + (h() - 0.5) * 4, y = -122 + r * 17 + (h() - 0.5) * 3, t = 0.75 + h() * 0.35; if (Math.abs(x) < 42) fl += G(x, y, F('M0 -9C4 -3 3 5 0 10C-3 5 -4 -3 0 -9Z', '#6b3a22') + L('M-6 1Q0 5 6 1', '#6b3a22', 1.8, 'opacity=".7"'), t); }
    s += `<g clip-path="url(#ss-corps)">${fl}<path d="M-70 -130Q0 -92 70 -130V-112Q0 -74 -70 -112Z" fill="#5a2c1c" opacity=".28"/></g>`;
    /* les ailes repliées : couvertures en écailles, rémiges longues qui se rejoignent vers la queue */
    const aile = () => { let a = F('M-58 -136C-82 -112 -84 -58 -62 -24C-52 -8 -36 8 -20 18C-22 -6 -30 -24 -34 -50C-38 -78 -40 -108 -58 -136Z', 'url(#ss-aile)', trait(3));
      a += L('M-70 -62C-62 -34 -46 -8 -27 8M-60 -62C-54 -38 -44 -18 -30 -4M-50 -62C-46 -44 -40 -28 -32 -16', '#2a130f', 2.2, 'opacity=".75"') + L('M-74 -84Q-62 -74 -42 -84M-76 -66Q-62 -56 -38 -66', '#f0c48c', 3, 'opacity=".55" stroke-dasharray="7 5"');
      for (const [x, y] of [[-62, -116], [-52, -112], [-68, -102], [-57, -98], [-48, -97]]) a += F(`M${x - 6} ${y - 4}Q${x} ${y + 12} ${x + 6} ${y - 4}Z`, '#c98a54', 'opacity=".6"');
      return a + L('M-60 -130C-80 -106 -81 -62 -62 -28', '#ffe3b4', 2.5, 'opacity=".7"'); };
    s += aile() + `<g transform="scale(-1 1)">${aile()}</g>`;
    /* la tête : deux aigrettes, le disque roux partagé par un V clair */
    const aig = F('M-49 -190C-57 -212 -62 -230 -66 -262C-58 -256 -53 -250 -49 -243L-48 -252C-41 -246 -37 -238 -34 -230L-32 -238C-25 -230 -20 -220 -14 -206Z', 'url(#ss-aile)', trait(3)) + L('M-61 -250C-55 -232 -49 -216 -42 -204M-47 -241C-41 -228 -35 -217 -29 -208', '#e2a465', 3, 'opacity=".75"');
    s += aig + `<g transform="scale(-1 1)">${aig}</g>` + F('M0 -218C40 -218 64 -192 62 -160C60 -128 32 -112 0 -106C-32 -112 -60 -128 -62 -160C-64 -192 -40 -218 0 -218Z', 'url(#ss-tete)', trait(3));
    const disque = (k) => `<g transform="scale(${k} 1)">${F('M4 -176C16 -202 52 -200 55 -166C57 -136 30 -118 5 -116C2 -136 2 -156 4 -176Z', 'url(#ss-disque)', 'stroke="#3a1a14" stroke-width="3.5" stroke-linejoin="round"')}${Array.from({ length: 13 }, (_, i) => { const a = (-100 + i * 17) * rad; return L(`M${n(27 + Math.cos(a) * 17)} ${n(-160 + Math.sin(a) * 17)}L${n(27 + Math.cos(a) * 24)} ${n(-160 + Math.sin(a) * 26)}`, '#a4532a', 1.6, 'opacity=".6"'); }).join('')}</g>`;
    s += disque(-1) + disque(1);
    s += F('M0 -150C-9 -168 -17 -190 -29 -200C-14 -204 -5 -200 0 -190C5 -200 14 -204 29 -200C17 -190 9 -168 0 -150Z', '#fff3da') + F('M0 -152C-10 -142 -16 -128 -11 -117Q0 -109 11 -117C16 -128 10 -142 0 -152Z', '#fff3da');
    for (const k of [-1, 1]) s += rond(k * 26, -160, 15.5, '#1a0c12') + rond(k * 26, -160, 13, 'url(#ss-iris)') + rond(k * 25, -160, 7, '#06060f') + rond(k * 26 - 4, -165, 3.2, '#fffdf0') + L(`M${k * 9} -166Q${k * 22} -180 ${k * 43} -169`, '#1a0c12', 4.5);
    s += F('M-6 -148Q0 -153 6 -148C7 -138 4 -130 0 -125C-4 -130 -7 -138 -6 -148Z', '#3b3446', trait(2)) + L('M-2 -146Q-3 -139 -1 -133', '#a9a2b8', 2);
    return s + [-20, 20].map((x) => F(`M${x - 13} -14Q${x} -24 ${x + 13} -14L${x + 11} 4H${x - 11}Z`, '#f0c894', trait(2.5))).join('');
  }
  /* Les serres, par-dessus la branche. */
  const serres = () => [-20, 20].map((x) => [-9, 0, 9].map((d) => L(`M${x + d * 0.7} 0Q${x + d * 1.3} 6 ${x + d * 1.15} 14`, '#0b1230', 9.5) + L(`M${x + d * 0.7} 0Q${x + d * 1.3} 6 ${x + d * 1.15} 12`, '#e9b672', 6) + F(`M${x + d * 1.15 - 3} 12q6 1 2 11q-5-4-2-11z`, '#12101c')).join('')).join('');
  /* La branche de pin : elle vient du bord droit de l'écran et s'affine vers la vidéo, avec ses aiguilles et ses pommes. */
  function branche() {
    const aig = (x, y, t, a, c = '#2f7468') => G(x, y, Array.from({ length: 11 }, (_, i) => { const b = (-75 + i * 15) * rad, l = t * (1 - Math.abs(i - 5) * 0.045); return L(`M0 0Q${n(Math.sin(b) * l * 0.5)} ${n(-Math.cos(b) * l * 0.62)} ${n(Math.sin(b) * l)} ${n(-Math.cos(b) * l)}`, i % 3 ? c : '#63ad95', 3.2); }).join(''), 1, a);
    const pomme = (x, y, a) => G(x, y, L('M0 -6V4', '#2a1716', 5) + F('M0 0C17 2 20 24 0 46C-20 24 -17 2 0 0Z', '#8a5230', 'stroke="#0b1230" stroke-width="3"') + [10, 20, 30].map((v, i) => L(`M${-13 + i * 2} ${v - 3}Q-6 ${v + 7} 0 ${v}Q6 ${v + 7} ${13 - i * 2} ${v - 3}`, '#3a1c14', 2.6)).join('') + L('M-9 7Q-11 16 -7 25', '#e0a468', 2.4, 'opacity=".8"'), 1, a);
    let s = aig(296, 446, 44, 160, '#1f554f') + aig(112, 424, 42, -150, '#1f554f') + aig(366, 452, 46, 170, '#1f554f');
    s += F('M40 399C64 404 92 411 124 411C170 410 214 404 262 411C330 421 420 428 960 400V452C560 470 400 462 318 444C262 433 214 432 168 433C120 434 66 418 26 398Z', 'url(#ss-branche)', 'stroke="#0b1230" stroke-width="4" stroke-linejoin="round"');
    s += F('M118 416C100 440 84 452 62 462C84 462 112 452 140 428Z', 'url(#ss-branche)', 'stroke="#0b1230" stroke-width="3.5" stroke-linejoin="round"') + F('M296 424C316 396 336 384 362 372C348 392 336 410 334 432Z', 'url(#ss-branche)', 'stroke="#0b1230" stroke-width="3.5" stroke-linejoin="round"');
    s += L('M64 405C120 416 190 408 250 413C330 424 420 432 900 409', '#d8b9a0', 3, 'opacity=".6"') + L('M150 425C200 420 236 422 280 430M340 442C420 452 520 450 640 444M330 430q30 8 62 8', '#170c14', 3, 'opacity=".55"') + `<ellipse cx="292" cy="426" rx="9" ry="5" fill="#170c14" opacity=".6"/>`;
    s += aig(44, 400, 46, -70) + aig(66, 405, 42, -24) + aig(66, 460, 40, -118) + aig(364, 371, 60, 48) + aig(340, 392, 44, 2);
    return s + pomme(86, 424, 8) + pomme(350, 454, -6) + pomme(378, 458, 10);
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
      s += `<g transform="translate(${k < 0 ? 60 : 340} 690) scale(${-k * 0.74} 0.74)">${g}</g>`;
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
  /* La lune derrière, le hibou sur sa branche, le lac dessous. */
  const scene = () => lune(200, 262, 158) + lac() + G(200, 410, hibou(), 0.78) + branche() + G(200, 408, serres(), 0.78);
  function art() {
    return ciel(DEFS + etoiles(des(9), 80, 420, '#e6f4ff'))
      + gauche(k + DEFS + `<g class="k">${veille()}</g>`)
      + droite(DEFS + scene())
      + haut(DEFS + G(88, 0, scene(), 0.44));
  }
  DECORS['sans-surveillance'] = { ...DECORS['sans-surveillance'], art, fond: `linear-gradient(transparent calc(100% - 298px),#14343c 0,#06141a),${foret},linear-gradient(#030c1a,#0a2036 45%,#1c4a5a calc(100% - 298px))` };
})();
