/* Fiabilité : une seule histoire, de gauche à droite. Le premier colis s'écrase (voile déchirée) ; le même colis, même clé d'idempotence, est réessayé après attente et se pose sur la cible. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, lueur, R, F, L, G, T, fois, rond, ENCRE } = DKIT;
  const K = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bf', ['#f2c186', '#c98a4e'])}${lg(p + 'bc', ['#a86c3a', '#6e4023'])}${lg(p + 'bt', ['#ffe0ac', '#e8ad6c'])}${lg(p + 'vo', ['#0f6e70', '#28b3a3', '#d5fff0', '#28b3a3', '#0c5560'], 1, 0)}${lg(p + 'vc', ['#d8b98f', '#fff3dc', '#c9a87f'], 1, 0)}${lg(p + 'vr', ['#0c5560', '#1f9a90', '#0a4450'], 1, 0)}${lg(p + 'cr', ['#fff6e0', '#ecd3a6', '#b48f66'], 1, 0)}${lg(p + 'te', ['#49c9b6', '#1b8c88', '#0b4d5c'], 1, 0)}${lg(p + 'om', ['#fff4d8', '#fff4d8', '#1a0b2e', '#1a0b2e'], 1, 0).replace('offset="0" stop-color="#fff4d8"', 'offset="0" stop-color="#fff4d8" stop-opacity=".22"').replace('offset="0.3333333333333333" stop-color="#fff4d8"', 'offset=".45" stop-color="#fff4d8" stop-opacity="0"').replace('offset="0.6666666666666666" stop-color="#1a0b2e"', 'offset=".55" stop-color="#1a0b2e" stop-opacity="0"').replace('offset="1" stop-color="#1a0b2e"', 'offset="1" stop-color="#1a0b2e" stop-opacity=".42"')}<linearGradient id="${p}ch" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#ffb25e" stop-opacity="0"/><stop offset="1" stop-color="#ffc46e" stop-opacity=".7"/></linearGradient><radialGradient id="${p}in" cx=".5" cy=".95" r=".75"><stop offset="0" stop-color="#ffd692"/><stop offset=".55" stop-color="#b26a4c"/><stop offset="1" stop-color="#43223f"/></radialGradient></defs>`;
  const ombre = (x, y, rx, ry = 11, o = 0.45) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#140b28" opacity="${o}"/>`;
  /* Le colis : caisse de bois clair cerclée de fer, marquée de sa clé d'idempotence. Origine : milieu de la base. */
  const caisse = (p) => {
    const fer = (x) => F(`M${x} 0V-118l22-17h16l-22 17V0Z`, '#3d3f5c', K(2.5)) + L(`M${x + 3} -4V-116l20-16`, '#aab0d8', 2, 'opacity=".75"') + [-106, -82, -36, -12].map((y) => rond(x + 8, y, 3, '#d7dbf4', K(1.5))).join('');
    return F('M70-118L92-135V-17L70 0Z', `url(#${p}bc)`, K()) + L('M74-92l15-12M74-60l15-12M74-28l15-12', '#3f2112', 2.5)
      + F('M-70-118L-48-135H92L70-118Z', `url(#${p}bt)`, K()) + L('M-58-126H82M-10-118l22-17M30-118l22-17', '#a86c3a', 2)
      + R(-70, -118, 140, 118, `url(#${p}bf)`, K()) + L('M-68-89H68M-68-59H68M-68-30H68', '#8d5730', 2.5) + L('M-64-102q26-7 50 1t56-3M-60-73q40 8 66 0t56 2M-62-44q22-6 52 0t68-4M-58-15q30 7 60 1t62 3', '#a86c3a', 1.5, 'opacity=".65"')
      + fer(-56) + fer(34) + L('M-68-116H68', '#ffe4b6', 2.5)
      + R(-27, -84, 54, 58, '#fff4da', `rx="5" ${K(2.5)}`) + `<circle cx="-7" cy="-68" r="7" fill="none" stroke="#b6402f" stroke-width="3.5"/>` + L('M0-68h15M9-68v7M15-68v5', '#b6402f', 3.5) + T(0, -36, '7f3', 25, '#3a2044');
  };
  /* Le parachute en toile, vu d'un peu en dessous : huit fuseaux cousus, l'intérieur éclairé par le couchant. Apex en (200,30), ourlet vers y 232. */
  const voile = (p) => {
    const N = 8, ang = (i) => Math.PI - i * Math.PI / N, n = (v) => v.toFixed(1);
    const av = fois1(N + 1, (i) => [200 + 180 * Math.cos(ang(i)), 232 - 34 * Math.sin(ang(i))]);
    const ar = fois1(N + 1, (i) => [200 + 180 * Math.cos(ang(i)), 232 + 30 * Math.sin(ang(i))]);
    const mer = ([x, y]) => `C${n(200 + (x - 200) * 0.58)} 22 ${n(x)} ${n(92 + (y - 232) * 0.5)} ${n(x)} ${n(y)}`;
    const rem = ([x, y]) => `C${n(x)} ${n(92 + (y - 232) * 0.5)} ${n(200 + (x - 200) * 0.58)} 22 200 30`;
    const feston = (a, b, k) => `Q${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2 + k)} ${n(b[0])} ${n(b[1])}`;
    const hem = (pts, k) => pts.slice(1).map((b, i) => feston(pts[i], b, k)).join('');
    const dome = `M200 30${mer(av[0])}${hem(av, -17)}${rem(av[N])}Z`;
    const dedans = `M${av[0]}${hem(av, -17)}${hem(ar.slice().reverse(), 14)}Z`;
    let s = F(dedans, `url(#${p}in)`, K(3.5)) + ar.slice(1, N).map(([x, y]) => L(`M200 120Q${n(200 + (x - 200) * 0.75)} 170 ${n(x)} ${n(y)}`, '#3a1a30', 2, 'opacity=".45"')).join('')
      + L(`M${ar[0]}${hem(ar, 14)}`, '#ffdca0', 2.5, 'opacity=".8"');
    for (let i = 0; i < N; i++) {
      const a = av[i], b = av[i + 1], g = `M200 30${mer(a)}${feston(a, b, -17)}${rem(b)}Z`, mx = (a[0] + b[0]) / 2;
      s += F(g, `url(#${p}${i % 2 ? 'cr' : 'te'})`)
        + L(`M200 46C${n(200 + (mx - 200) * 0.5)} 44 ${n(mx - (b[0] - a[0]) * 0.18)} 104 ${n(mx - (b[0] - a[0]) * 0.2)} ${n((a[1] + b[1]) / 2 - 30)}`, '#fff', 5, 'opacity=".16"')
        + L(`M${n(a[0] + 4)} ${n(a[1] - 12)}Q${n(mx)} ${n((a[1] + b[1]) / 2 - 38)} ${n(b[0] - 4)} ${n(b[1] - 12)}`, '#1a0b2e', 1.8, 'opacity=".22"')
        + L(`M${n(a[0] + 9)} ${n(a[1] - 36)}q${n((mx - a[0]) * 0.7)}-2 ${n(mx - a[0])} 10`, '#1a0b2e', 1.6, 'opacity=".22"');
    }
    s += F(dome, `url(#${p}om)`) + F(dome, `url(#${p}ch)`);
    for (let i = 1; i < N; i++) s += L(`M200 30${mer(av[i])}`, ENCRE, 2.5) + L(`M200 30${mer(av[i])}`, '#fff2d2', 1.2, 'stroke-dasharray="4 7" transform="translate(3.5 0)" opacity=".8"');
    return s + L(`M${av[0]}${hem(av, -17)}`, ENCRE, 7) + L(`M${av[0]}${hem(av, -17)}`, '#e9cf9c', 3) + F(dome, 'none', K(4))
      + F('M176 36Q200 20 224 36Q200 46 176 36Z', '#3a1a30', K(3)) + L('M50 140C70 88 112 52 164 40', '#fff8e8', 4, 'opacity=".55"');
  };
  const fois1 = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  /* Voile ouverte, suspentes, anneau et élingues, colis posé. Repère : celui du calque (base du colis en y 654). */
  const porte = (p) => {
    const N = 8, ang = (i) => Math.PI - i * Math.PI / N;
    const fil = (x, y, c, e) => L(`M${x.toFixed(1)} ${y.toFixed(1)}L200 452`, c, e);
    const arr = fois1(3, (i) => { const a = ang(2 + i * 2); return fil(200 + 180 * Math.cos(a), 232 + 30 * Math.sin(a), '#8c5f52', 2); }).join('');
    const dev = fois1(N + 1, (i) => { const x = 200 + 180 * Math.cos(ang(i)), y = 232 - 34 * Math.sin(ang(i)); return fil(x, y, ENCRE, 4.5) + fil(x, y, '#ffe6b8', 2); }).join('');
    const sangle = (x, y) => L(`M200 460L${x} ${y}`, ENCRE, 10) + L(`M200 460L${x} ${y}`, '#c98d4e', 5.5);
    return arr + voile(p) + dev + sangle(232, 520) + G(192, 654, caisse(p)) + sangle(138, 536) + sangle(252, 536)
      + rond(200, 457, 11, 'none', `stroke="${ENCRE}" stroke-width="9"`) + rond(200, 457, 11, 'none', 'stroke="#ffd56e" stroke-width="4.5"');
  };
  /* La cible de toile tendue au sol, ses piquets et son fanion « réussi ». */
  const cible = (p, x, y) => `<g transform="translate(${x} ${y})">${ombre(0, 9, 188, 34, 0.4)}<ellipse cy="5" rx="180" ry="34" fill="#8d6a58" ${K()}/>` + [[180, '#f7e8c8'], [142, '#1d8a84'], [104, '#f7e8c8'], [66, '#c9463f']].map(([r, c]) => `<ellipse rx="${r}" ry="${(r * 0.19).toFixed(1)}" fill="${c}" stroke="${ENCRE}" stroke-width="2"/>`).join('')
    + L('M-170 0a170 31 0 0 0 340 0', '#fff6de', 1.5, 'stroke-dasharray="6 8" opacity=".7"') + [[-176, 6], [176, 6], [-104, 29], [112, 28]].map(([a, b]) => R(a - 4, b - 13, 8, 17, '#a86c3a', `rx="2" ${K(2)}`) + R(a - 7, b - 16, 14, 6, '#e8ad6c', `rx="2" ${K(2)}`)).join('') + '</g>';
  const fanion = (x, y) => R(x - 4, y - 150, 8, 150, '#c98d4e', K(2.5)) + rond(x, y - 154, 7, '#ffd56e', K(2.5))
    + F(`M${x - 4} ${y - 146}q-22-10-44 0t-34-2l12 27-12 27q14 10 34 2t44 0Z`, '#1f9a78', K(3)) + L(`M${x - 56} ${y - 119}l10 11 20-23`, '#fff6e0', 7);
  const coche = (x, y, ok, r = 30) => rond(x, y + 4, r, '#140b28', 'opacity=".35"') + rond(x, y, r, ok ? '#22a97f' : '#d8435a') + rond(x, y, r - 4, 'none', 'stroke="#fff" stroke-opacity=".5" stroke-width="2"') + L(ok ? `M${x - r * 0.45} ${y}l${r * 0.3} ${r * 0.34} ${r * 0.6}-${r * 0.66}` : `M${x - r * 0.35} ${y - r * 0.35}l${r * 0.7} ${r * 0.7}M${x + r * 0.35} ${y - r * 0.35}l-${r * 0.7} ${r * 0.7}`, '#fff', r * 0.2);
  /* L'échec : voile déchirée effondrée, caisse défoncée plantée de travers. Origine : le sol. */
  const epave = (p) => ombre(0, 2, 180, 18)
    + F('M-178 0C-176-60-132-104-82-96L-70-62-52-80-46-40-20-54C4-38 14-14 10 0Z', `url(#${p}vr)`) + F('M-150-18C-146-62-120-88-92-94C-104-66-108-34-104-4H-140ZM-64-4C-66-30-60-52-52-80L-46-40-26-50C-24-30-28-14-32-4Z', `url(#${p}vc)`, 'opacity=".9"')
    + L('M-160-6C-110 24-40-4 20-46M-120-2C-80 14-20-10 30-66M-70-30C-40-30 0-40 40-78', '#fbeedd', 2, 'opacity=".7"')
    + G(68, -14, caisse(p), 0.95, 13) + F('M20-8L52-44 64-16 92-30 84 2Z', '#3b1f1a', 'opacity=".8"') + F('M-6 2l46-14 6 8-44 16ZM142 2l40-26 7 7-34 24Z', '#ff8440');
  /* La reprise : la flèche en boucle et le sablier du délai. */
  const reprise = (x, y, r) => G(x, y, rond(0, 5, r, '#140b28', 'opacity=".35"') + rond(0, 0, r, '#fff3dc') + L(`M${r * 0.5} ${-r * 0.22}A${r * 0.55} ${r * 0.55} 0 1 0 ${r * 0.5} ${r * 0.24}`, '#1d9e83', r * 0.17) + F(`M${r * 0.26} ${-r * 0.24}H${r * 0.7}V${-r * 0.68}Z`, '#1d9e83') + L(`M${-r * 0.16} ${-r * 0.24}h${r * 0.32}l${-r * 0.32} ${r * 0.48}h${r * 0.32}Z`, '#d98b24', r * 0.08));
  /* L'avion cargo à ailes hautes qui largue le colis, rampe arrière ouverte. */
  const avion = (x, y) => {
    const defsA = `<defs>${lg('fi-av', ['#fbf6ff', '#c3bbdc', '#6d649c'])}${lg('fi-ai', ['#d8d2ee', '#746ba4'])}</defs>`;
    const moteur = (a, b) => F(`M${a} ${b}q0-11 16-11h42l14 7v9l-14 6H${a + 14}q-14-1-14-11Z`, 'url(#fi-ai)', K(2.5)) + `<ellipse cx="${a - 5}" cy="${b + 1}" rx="4" ry="27" fill="#d8d2ee" opacity=".22"/>` + L(`M${a - 5} ${b - 22}V${b + 24}`, '#2b2350', 3, 'opacity=".75"') + F(`M${a + 2} ${b - 7}q-14 2-14 8t14 7Z`, '#d8435a', K(2));
    return defsA + G(x, y, F('M76-12L124-82q4-7 14-6l14 1-14 75Z', 'url(#fi-av)', K()) + F('M122-70l10-14 18 1-4 20Z', '#d8435a')
      + F('M-128 4C-128-18-100-30-72-32H66L150-18q12 3 4 9L96 6 72 24Q60 30 44 30H-82C-112 30-128 20-128 4Z', 'url(#fi-av)', K())
      + F('M72 24L100 35q5 3 0 6l-9 1L50 30Z', '#5a527e', K(2.5)) + F('M72 22L104 6 96 6 58 28Z', '#2b2350')
      + F('M-122-6q10-18 36-20l6 2-2 16Z', '#27406e', K(2.5)) + L('M-112-14q10-7 22-8', '#bfe4ff', 2.5)
      + L('M-126 8C-60 16 40 12 148-14', '#d8435a', 5) + fois(3, (i) => rond(-48 + i * 22, -6, 4.5, '#27406e', 'stroke="#e9e4fb" stroke-width="1.5"')) + L('M-96 26H40', '#4a4276', 2)
      + F('M118-18L178-30q10 0 6 7l-46 16Z', 'url(#fi-ai)', K(2.5))
      + F('M-46-32q6-13 24-12l66 3 52 9q8 4-2 8l-56 3-78-2q-8-3-6-9Z', 'url(#fi-ai)', K()) + L('M-36-40l68 2 52 8', '#fff', 2, 'opacity=".7"')
      + moteur(-56, -20) + moteur(-6, -12) + rond(146, -86, 4, '#ff7a7a') + rond(92, -31, 3, '#9ff7c8'), 0.84);
  };
  function art() {
    const h = des(31);
    let nuages = '';
    for (const [x, y, s] of [[90, 300, 0.9], [1520, 250, 1.1]]) nuages += G(x, y, F('M-90 20q-6-34 30-34q6-40 52-32q24-34 60-8q40-6 44 32q36 4 28 42Z', '#f6c3b4', 'opacity=".28"') + F('M-90 20H124q-4 10-24 10H-70Z', '#a2628a', 'opacity=".3"'), s);
    const c = ciel(lueur('fi-l1', 760, 460, 1100, 178, '#ffb37a', 0.4) + fois(40, () => rond(h() * 1600, h() * 200, 0.7 + h(), '#fff', 'opacity=".5"')) + nuages + avion(1298, 102));
    /* Monts au loin, collines, puis l'aire d'atterrissage. */
    const s = sol(defs('fi-s') + `<defs>${lg('fi-sol', ['#3f6b62', '#1f3a45', '#121f30'])}</defs>` + F('M-20 150L130 60 230 120 380 44 520 130 700 72 850 140 1010 58 1150 126 1320 40 1460 118 1620 70V200H-20Z', '#7a5a8c')
      + F('M-20 162Q220 96 470 150T960 142T1620 126V220H-20Z', '#4d4670') + F('M-20 168Q400 140 800 166T1620 160V260H-20Z', 'url(#fi-sol)') + L('M-20 169Q400 141 800 167T1620 161', '#a7d3a8', 2, 'opacity=".5"'));
    const mat = R(56, 352, 13, 290, '#4b4170') + R(56, 352, 4, 290, '#a99fd0') + ombre(62, 642, 40, 9) + R(40, 632, 45, 12, '#2a2348', 'rx="4"')
      + R(22, 318, 150, 78, '#2a1a3c', 'rx="14" stroke="#d8435a" stroke-width="5"') + lueur('fi-g2', 97, 357, 89, 76, '#ff5c74', 0.35) + T(97, 375, '529', 50, '#ff8e9c') + coche(97, 274, false, 34);
    const g = gauche(defs('fi-g') + `<g class="fi-mg">${lueur('fi-g1', 200, 564, 190, 126, '#ff8a7a', 0.3)}${mat}${G(206, 634, epave('fi-g'), 1.08)}</g>`);
    const d = droite(defs('fi-d') + `<g class="fi-md">${lueur('fi-d1', 200, 330, 196, 250, '#ffd59a', 0.22)}${cible('fi-d', 200, 642)}${fanion(358, 640)}${porte('fi-d')}</g>`);
    const t = haut(defs('fi-t') + lueur('fi-t1', 195, 170, 210, 150, '#ffb37a', 0.35) + G(76, 278, epave('fi-t'), 0.4) + coche(62, 176, false, 19)
      + L('M108 150C130 70 190 60 226 100', '#fff3dc', 4, 'stroke-dasharray="2 12"') + F('M220 86L236 112 208 108Z', '#fff3dc') + reprise(152, 88, 21)
      + G(286, 268, cible('fi-t', 0, 0), 0.46) + G(188, -22, porte('fi-t'), 0.45) + coche(362, 190, true, 19));
    return c + s + g + d + t;
  }
  DECORS['fiabilite'] = { ...DECORS['fiabilite'], art, fond: 'linear-gradient(#162250,#31468a 30%,#6a5f9c 52%,#c9808a 68%,#efab85 78%,#1f3a45 90%)' };
})();
