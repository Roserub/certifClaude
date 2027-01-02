(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const radial = (id, st, cx = 0.35, cy = 0.3, r = 0.75) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const DEFS = '<defs>' + radial('ss-corps', [[0, '#a48bd0'], [0.55, '#5e467f'], [1, '#261a3e']], 0.3, 0.25, 0.85) + deg('ss-aile', [[0, '#74589c'], [1, '#231739']]) + radial('ss-face', [[0, '#f3e9e0'], [0.7, '#c9b2bc'], [1, '#876d92']], 0.45, 0.4, 0.65) + radial('ss-oeil', [[0, '#ffe58a'], [0.6, '#f2a61f'], [1, '#9a4d08']], 0.4, 0.35, 0.65) + radial('ss-ventre', [[0, '#efe3dc'], [1, '#8d739c']], 0.4, 0.3, 0.75) + deg('ss-ecorce', [[0, '#8a6a62'], [0.4, '#4d3436'], [1, '#1e1218']]) + deg('ss-laiton', [[0, '#fff0b8'], [0.4, '#dca63e'], [1, '#6e4512']], 0.5, 1) + deg('ss-metal', [[0, '#cfe6e8'], [1, '#3d6068']]) + deg('ss-brun', [[0, '#9a7050'], [0.55, '#6b4833'], [1, '#33200f']]) + radial('ss-disque', [[0, '#f6e3c0'], [0.55, '#d0a474'], [1, '#8a5c3c']], 0.5, 0.5, 0.55) + radial('ss-ambre', [[0, '#fff08a'], [0.5, '#ffb01c'], [1, '#c05a05']], 0.4, 0.4, 0.62) + deg('ss-bec', [[0, '#7d6e66'], [0.5, '#3a2c28'], [1, '#150c0a']]) + deg('ss-ombre', [[0, '#1a0a06', 0], [0.6, '#1a0a06', 0], [1, '#1a0a06', 0.55]]) + radial('ss-lune', [[0, '#fffdf2'], [0.7, '#eef0e0'], [1, '#bccbd8']], 0.4, 0.4, 0.65) + `<clipPath id="ss-cc"><path d="M196 226C262 226 304 272 310 345C316 420 292 492 252 522Q196 548 140 522C100 492 76 420 82 345C88 272 130 226 196 226Z"/></clipPath><clipPath id="ss-cg"><path d="M122 262C82 284 62 345 66 420C70 490 86 556 112 606Q126 580 130 556Q142 540 144 512C160 440 160 330 122 262Z"/></clipPath><clipPath id="ss-cd"><path d="M270 262C310 284 330 345 326 420C322 490 306 556 280 606Q266 580 262 556Q250 540 248 512C232 440 232 330 270 262Z"/></clipPath>` + '</defs>';
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  /* Le grand-duc : aigrettes, disque facial rayonnant, plumes en écailles, yeux d'ambre, serres. Dessiné dans les 400x700 du calque droit. */
  const n = (v) => v.toFixed(1);
  const CORPS = 'M196 226C262 226 304 272 310 345C316 420 292 492 252 522Q196 548 140 522C100 492 76 420 82 345C88 272 130 226 196 226Z';
  const AILE_G = 'M122 262C82 284 62 345 66 420C70 490 86 556 112 606Q126 580 130 556Q142 540 144 512C160 440 160 330 122 262Z';
  const AILE_D = 'M270 262C310 284 330 345 326 420C322 490 306 556 280 606Q266 580 262 556Q250 540 248 512C232 440 232 330 270 262Z';
  /* Une plume : la racine en 0,0, la pointe vers le bas. */
  const plume = (x, y, l, h, a, f, trait, t = 1.6) => G(x, y, F(`M${n(-l / 2)} 0Q${n(-l * 0.56)} ${n(h * 0.7)} 0 ${n(h)}Q${n(l * 0.56)} ${n(h * 0.7)} ${n(l / 2)} 0Z`, f, `stroke="${trait}" stroke-width="${t}"`), 1, a);
  function plumage() {
    const h = des(31);
    let s = '';
    /* le poitrail : de bas en haut, chaque rang recouvre le précédent */
    for (let r = 12; r >= 0; r--) {
      const y = 262 + r * 21;
      for (let i = -6; i <= 6; i++) {
        const x = 196 + i * 21 + (r % 2) * 10.5 + (h() - 0.5) * 4, bord_ = Math.abs(x - 196) / 115;
        const f = bord_ > 0.62 ? '#8a6244' : bord_ > 0.36 ? (h() > 0.5 ? '#c79a6c' : '#b5865a') : (h() > 0.5 ? '#f1dfbd' : '#e6cda4');
        s += plume(x, y, 25, 30 + h() * 6, (x - 196) * -0.14, f, '#6a4630') + L(`M${n(x)} ${n(y + 8)}v${n(13 + h() * 6)}`, '#5a3826', bord_ > 0.36 ? 2.6 : 2, 'opacity=".8"') + (r > 2 && bord_ < 0.5 ? L(`M${n(x - 7)} ${n(y + 17)}q7 4 14 0`, '#8a6040', 1.6, 'opacity=".65"') : '');
      }
    }
    return s;
  }
  function aile(d, clip, sens) {
    const h = des(sens > 0 ? 8 : 19), x0 = sens > 0 ? 106 : 286;
    let s = F(d, 'url(#ss-brun)');
    /* les rémiges, longues et barrées */
    for (let i = 3; i >= 0; i--) {
      const x = x0 + sens * (i * 13 - 20), y = 430 + i * 6, long = 150 + i * 9;
      s += plume(x, y, 30, long, sens * (-4 - i), i % 2 ? '#6d4a34' : '#553826', '#241510', 2.5) + L(`M${x} ${y + 12}L${n(x + sens * (4 + i) * 1.7)} ${y + long - 14}`, '#c29a72', 1.4, 'opacity=".7"');
      for (let j = 44; j < long - 14; j += 22) s += L(`M${n(x - 9 + sens * j * 0.07)} ${y + j}q9 6 18 0`, '#caa079', 3.5, 'opacity=".55"');
    }
    /* les couvertures, en écailles */
    for (let r = 8; r >= 0; r--) {
      const y = 268 + r * 24;
      for (let i = -4; i <= 4; i++) {
        const x = x0 + i * 22 + (r % 2) * 11;
        s += plume(x, y, 27, 36, sens * -6, ['#7d5539', '#946a47', '#664330', '#a87c55'][Math.floor(h() * 4)], '#2c1a12', 2) + L(`M${x} ${y + 7}v20`, '#33200f', 2.2) + (h() > 0.55 ? `<ellipse cx="${x + 6}" cy="${y + 16}" rx="3.5" ry="5" fill="#ecd3a6" opacity=".8"/>` : '');
      }
    }
    return `<g clip-path="url(#${clip})">${s}</g>` + L(d, ENCRE, 3.5);
  }
  function tete() {
    const h = des(77);
    let s = '';
    /* les aigrettes : des faisceaux de plumes pointues, écartés */
    for (const k of [-1, 1]) {
      for (const [dx, dy, a, l, c] of [[66, -64, 52, 54, '#4a2f20'], [58, -72, 38, 76, '#6d4a32'], [46, -74, 27, 70, '#3a2418'], [36, -72, 20, 48, '#a57a52']]) {
        const x = 196 + k * dx, y = 204 + dy, ang = k * a;
        s += G(x, y, F(`M-15 26Q-18 ${-l * 0.35} 0 ${-l}Q7 ${-l * 0.6} 16 ${-l * 0.28}Q14 4 13 26Z`, c, bord(2.5)) + L(`M0 14Q-3 ${-l * 0.45} 0 ${-l + 10}`, '#d8b288', 1.8, 'opacity=".7"'), 1, ang);
      }
    }
    const crane = 'M196 130C252 128 300 162 300 216C300 262 262 298 196 300C130 298 92 262 92 216C92 162 140 128 196 130Z';
    s += F(crane, 'url(#ss-brun)', bord(3.5));
    for (let i = 0; i < 150; i++) {
      const a = h() * Math.PI * 2, q = 0.72 + h() * 0.25, x = 196 + Math.cos(a) * 102 * q, y = 214 + Math.sin(a) * 84 * q;
      s += L(`M${n(x)} ${n(y)}l${n(Math.cos(a) * 9)} ${n(Math.sin(a) * 9 + 2)}`, h() > 0.6 ? '#d9b386' : '#2e1c12', 3, 'opacity=".75"');
    }
    /* le disque facial : deux coupes, des barbes qui rayonnent autour de chaque œil */
    for (const k of [-1, 1]) {
      const cx = 196 + k * 45, cy = 222;
      s += `<ellipse cx="${cx}" cy="${cy + 6}" rx="52" ry="56" fill="url(#ss-disque)" stroke="#2a180e" stroke-width="5"/>`;
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2, r0 = 27 + h() * 6, r1 = 41 + h() * 10;
        s += L(`M${n(cx + Math.cos(a) * r0)} ${n(cy + Math.sin(a) * r0)}L${n(cx + Math.cos(a) * r1)} ${n(cy + 5 + Math.sin(a) * (r1 + 2))}`, i % 3 ? '#8c6140' : '#fff0d4', 1.5, 'opacity=".8"');
      }
    }
    /* les yeux */
    for (const k of [-1, 1]) {
      const x = 196 + k * 45, y = 216;
      s += lueur(`ss-yl${k}`, x, y, 48, 48, '#ffb52a', 0.45) + rond(x, y, 31, '#1c0e08') + rond(x, y, 26.5, 'url(#ss-ambre)');
      for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; s += L(`M${n(x + Math.cos(a) * 15)} ${n(y + Math.sin(a) * 15)}L${n(x + Math.cos(a) * 24)} ${n(y + Math.sin(a) * 24)}`, '#a85306', 1.2, 'opacity=".6"'); }
      s += rond(x - k * 2, y + 1, 13.5, '#0b0503') + rond(x - 8, y - 6, 5.5, '#fffdf2') + rond(x + 7, y + 9, 2.4, '#fff4d0', 'opacity=".8"');
      /* la paupière, basse vers le bec : le regard du grand-duc */
      s += F(`M${x - k * 33} ${y - 10}Q${x} ${y - 30} ${x + k * 33} ${y - 34}Q${x + k * 6} ${y - 40} ${x - k * 33} ${y - 10}Z`, '#5a3a26', bord(2.5));
    }
    /* les sourcils clairs, qui montent du bec vers les aigrettes */
    for (const k of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = 196 + k * (10 + i * 17), y = 199 - i * 9;
        s += F(`M${x - k * 8} ${y + 8}Q${x + k * 10} ${y - 16} ${x + k * 34} ${y - 19 - i}Q${x + k * 14} ${y - 2} ${x - k * 8} ${y + 8}Z`, i % 2 ? '#d9b78c' : '#f2ddb8', 'stroke="#4a2e1c" stroke-width="1.5"');
      }
    }
    /* les moustaches et le bec crochu */
    for (const k of [-1, 1]) for (let i = 0; i < 7; i++) s += L(`M${196 + k * 8} ${234 + i * 3}q${k * (16 + i * 2)} ${6 + i} ${k * (28 + i * 2)} ${20 + i * 4}`, i % 2 ? '#fff3da' : '#d7b88e', 2);
    s += F('M181 226Q196 214 211 226Q213 250 203 266Q198 275 195 280Q190 270 186 264Q178 248 181 226Z', 'url(#ss-bec)', bord(3)) + L('M190 228Q186 244 192 262', '#c9bba8', 3, 'opacity=".75"') + L('M186 238l5 3M206 238l-5 3', '#160c08', 3);
    /* la gorge blanche */
    for (let i = -3; i <= 3; i++) s += plume(196 + i * 14, 288 - Math.abs(i) * 3, 18, 30 - Math.abs(i) * 3, i * -9, '#fbf0da', '#a8835e');
    return s;
  }
  function pattes() {
    let s = '';
    for (const x of [156, 238]) {
      /* la jambe emplumée */
      s += F(`M${x - 14} 494C${x - 30} 504 ${x - 29} 534 ${x - 18} 548L${x - 10} 540L${x - 3} 555L${x + 6} 541L${x + 16} 550C${x + 30} 532 ${x + 29} 504 ${x + 14} 494Q${x} 488 ${x - 14} 494Z`, '#e0c295', `stroke="#6a4630" stroke-width="2"`) + [[-9, 500], [9, 500], [-16, 513], [0, 511], [16, 513], [-9, 525], [9, 525], [-15, 536], [0, 535], [15, 536]].map(([a, b]) => L(`M${x + a - 5} ${b}l5 8l5-8`, '#8a6040', 2)).join('');
      for (const [dx, y] of [[-23, 566], [0, 572], [23, 566]]) {
        const d = `M${x + dx * 0.25} 543Q${x + dx * 0.9} 543 ${x + dx} ${y - 8}`;
        s += L(d, ENCRE, 19) + L(d, '#b99a72', 13.5) + L(`M${x + dx - 5} ${y - 17}h10M${x + dx * 0.75 - 5} ${y - 25}h10`, '#7a5c40', 2) + F(`M${x + dx - 7} ${y - 10}Q${x + dx + 8} ${y - 12} ${x + dx + 7} ${y + 5}Q${x + dx + 5} ${y + 18} ${x + dx - 3} ${y + 21}Q${x + dx + 2} ${y + 6} ${x + dx - 7} ${y - 10}Z`, '#140a07', `stroke="${ENCRE}" stroke-width="1.5"`) + L(`M${x + dx + 2} ${y - 6}q4 6 1 15`, '#9aa7b8', 1.6);
      }
    }
    return s;
  }
  function hibou() {
    let queue = '';
    for (const [x, a, l] of [[174, 9, 112], [218, -9, 112], [188, 3, 124], [204, -3, 124]]) {
      queue += plume(x, 500, 34, l, a, '#6d4a34', '#241510', 2.5);
      for (let j = 60; j < l - 8; j += 20) queue += L(`M${n(x - a * j / 60 - 10)} ${500 + j}q10 7 20 0`, '#d9b386', 4, 'opacity=".7"');
    }
    return queue
      + F(CORPS, 'url(#ss-brun)') + `<g clip-path="url(#ss-cc)">${plumage()}<path d="${CORPS}" fill="url(#ss-ombre)"/></g>` + L(CORPS, ENCRE, 3.5)
      + aile(AILE_G, 'ss-cg', 1) + aile(AILE_D, 'ss-cd', -1)
      + tete()
      /* le liseré de lune */
      + L('M98 210C100 172 130 142 166 134M99 296C76 322 64 370 67 425', '#fff3d4', 3.5, 'opacity=".75"')
      + L('M294 210C292 172 262 142 226 134M293 296C316 322 328 370 325 425', '#bfe0ff', 2.5, 'opacity=".55"');
  }
  /* La branche noueuse, sur son vieux tronc. */
  function perchoir() {
    const tronc = 'M318 690Q334 640 326 590Q318 540 338 500Q352 470 346 438L362 452L374 424L379 462Q392 500 380 545Q372 600 388 650L392 690L370 682L356 690L340 680Z';
    const br = 'M352 548C322 532 288 552 250 556C214 560 188 544 150 550C112 556 96 574 62 566Q40 560 14 538Q22 566 44 580C70 598 108 596 138 588C176 578 196 596 244 592C286 588 318 584 356 598Z';
    let s = F(tronc, 'url(#ss-ecorce)', bord()) + L('M346 690q6-50-6-90t6-92M368 670q-10-46 0-90t-4-100', '#150b10', 4) + L('M330 640q6-30-2-56', '#a98d80', 2.5)
      + F(br, 'url(#ss-ecorce)', bord()) + L('M40 568q38 16 82 10t90 2t128-2M88 582q30 6 62-2M240 570q36-6 70 6', '#170c10', 3) + L('M50 566q30 8 66-6q30-6 60 0M250 558q40-2 78-12', '#b8a4a0', 2.5, 'opacity=".7"')
      + [[92, 577, 13, 7], [296, 573, 15, 8], [358, 524, 9, 14]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#2a171b" stroke="#8a6a62" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${a * 0.45}" ry="${b * 0.45}" fill="#150b10"/>`).join('')
      + L('M70 588Q56 616 30 628M50 616q2 14-6 26M30 540Q22 520 26 500', '#3f2a2c', 7);
    /* les aiguilles de pin au bout des rameaux */
    for (const [x, y, a] of [[30, 628, 70], [44, 642, 10], [26, 498, 178]]) for (let i = -5; i <= 5; i++) s += G(x, y, L('M0 0Q3 16 0 30', i % 2 ? '#2f7a70' : '#1f5a58', 3), 1, a + i * 13);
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
  function art() {
    return ciel(DEFS + etoiles(des(9), 80, 420, '#e6f4ff'))
      + sol(DEFS + L('M0 120H1600M0 190H1600', '#2c6a6c', 3, 'opacity=".45"'))
      + gauche(k + DEFS + `<g class="k">${veille()}</g>`)
      + droite(DEFS + lune(200, 248, 154) + `<g class="k">${perchoir() + hibou() + pattes()}</g>`)
      + haut(DEFS + G(85, 6, lune(200, 248, 154) + perchoir() + hibou() + pattes(), 0.42));
  }
  DECORS['sans-surveillance'] = { ...DECORS['sans-surveillance'], art, fond: `linear-gradient(transparent calc(100% - 298px),#14343c 0,#06141a),${foret},linear-gradient(#030c1a,#0a2036 45%,#1c4a5a calc(100% - 298px))` };
})();
