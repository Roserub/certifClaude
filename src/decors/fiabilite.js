/* Fiabilité : une seule histoire, de gauche à droite. Le premier colis s'écrase (voile déchirée) ; le même colis, même clé d'idempotence, est réessayé après attente et se pose sur la cible. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'bf', ['#f2c186', '#c98a4e'])}${lg(p + 'bc', ['#a86c3a', '#6e4023'])}${lg(p + 'bt', ['#ffe0ac', '#e8ad6c'])}${lg(p + 'vo', ['#0f6e70', '#28b3a3', '#d5fff0', '#28b3a3', '#0c5560'], 1, 0)}${lg(p + 'vc', ['#d8b98f', '#fff3dc', '#c9a87f'], 1, 0)}${lg(p + 'vr', ['#7d2138', '#c4405a', '#6b1a30'], 1, 0)}</defs>`;
  const ombre = (x, y, rx, ry = 11, o = 0.45) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#140b28" opacity="${o}"/>`;
  /* La caisse, en trois faces, avec son étiquette de clé : la même des deux côtés. Origine : milieu de la base avant. */
  const caisse = (p) => F('M-66-104L-40-128H88L62-104Z', `url(#${p}bt)`) + F('M62-104L88-128V-26L62 0Z', `url(#${p}bc)`) + R(-66, -104, 128, 104, `url(#${p}bf)`)
    + R(-66, -104, 128, 4, '#fff1d4', 'opacity=".7"') + fois(3, (i) => R(-66, -78 + i * 26, 128, 2.5, '#8a552c', 'opacity=".55"')) + F('M-12-104L14-128H34L8-104Z', '#fff0c2') + R(-12, -104, 20, 104, '#f4cf78')
    + G(-2, -50, R(-54, -26, 108, 52, '#fffaf0', 'rx="6"') + `<circle cx="-34" cy="0" r="9" fill="none" stroke="#b6402f" stroke-width="5"/>` + L('M-25 0H-2M-10 0v9M-3 0v7', '#b6402f', 5) + T(27, 7, '7f3', 21, '#3a2044'));
  /* La voile : calotte à six fuseaux, éclairée de la gauche. Origine : centre du bord bas. */
  const voile = (p) => {
    const dome = 'M-150 0C-146-92-80-142 0-142S146-92 150 0q-25-20-50 0q-25-20-50 0q-25-20-50 0q-25-20-50 0q-25-20-50 0q-25-20-50 0Z';
    return F(dome, `url(#${p}vo)`) + F('M-100 0C-96-80-52-132 0-142C-24-120-48-70-50 0q-25-20-50 0ZM0 0C0-50 0-110 0-142C26-120 48-70 50 0q-25-20-50 0ZM100 0C96-80 52-132 0-142C80-142 146-92 150 0q-25-20-50 0Z', `url(#${p}vc)`) + L('M-132-52C-108-108-60-134-16-139', '#fff', 5, 'opacity=".55"') + rond(0, -142, 6, '#fff3dc');
  };
  /* Voile ouverte et caisse suspendue. Origine : base de la caisse ; la voile culmine à -440. */
  const porte = (p) => fois(7, (i) => L(`M${-150 + i * 50} -298L${-62 + i * 20} -118`, '#fbeedd', 2, 'opacity=".85"')) + G(0, -298, voile(p)) + caisse(p);
  const cible = (p, x, y) => `<g transform="translate(${x} ${y})">${ombre(0, 8, 172, 34, 0.35)}` + [[165, '#fff3dc'], [132, '#1d9e83'], [96, '#fff3dc'], [62, '#1d9e83'], [28, '#ffd15c']].map(([r, c]) => `<ellipse rx="${r}" ry="${r * 0.2}" fill="${c}"/>`).join('') + '</g>';
  const coche = (x, y, ok, r = 30) => rond(x, y + 4, r, '#140b28', 'opacity=".35"') + rond(x, y, r, ok ? '#22a97f' : '#d8435a') + rond(x, y, r - 4, 'none', 'stroke="#fff" stroke-opacity=".5" stroke-width="2"') + L(ok ? `M${x - r * 0.45} ${y}l${r * 0.3} ${r * 0.34} ${r * 0.6}-${r * 0.66}` : `M${x - r * 0.35} ${y - r * 0.35}l${r * 0.7} ${r * 0.7}M${x + r * 0.35} ${y - r * 0.35}l-${r * 0.7} ${r * 0.7}`, '#fff', r * 0.2);
  /* L'échec : voile déchirée effondrée, caisse défoncée plantée de travers. Origine : le sol. */
  const epave = (p) => ombre(0, 2, 180, 18)
    + F('M-178 0C-176-60-132-104-82-96L-70-62-52-80-46-40-20-54C4-38 14-14 10 0Z', `url(#${p}vr)`) + F('M-150-18C-146-62-120-88-92-94C-104-66-108-34-104-4H-140ZM-64-4C-66-30-60-52-52-80L-46-40-26-50C-24-30-28-14-32-4Z', `url(#${p}vc)`, 'opacity=".9"')
    + L('M-160-6C-110 24-40-4 20-46M-120-2C-80 14-20-10 30-66M-70-30C-40-30 0-40 40-78', '#fbeedd', 2, 'opacity=".7"')
    + G(68, -14, caisse(p), 0.95, 13) + F('M20-8L52-44 64-16 92-30 84 2Z', '#3b1f1a', 'opacity=".8"') + F('M-6 2l46-14 6 8-44 16ZM142 2l40-26 7 7-34 24Z', `url(#${p}bc)`);
  /* La reprise : la flèche en boucle et le sablier du délai. */
  const reprise = (x, y, r) => G(x, y, rond(0, 5, r, '#140b28', 'opacity=".35"') + rond(0, 0, r, '#fff3dc') + L(`M${r * 0.5} ${-r * 0.22}A${r * 0.55} ${r * 0.55} 0 1 0 ${r * 0.5} ${r * 0.24}`, '#1d9e83', r * 0.17) + F(`M${r * 0.26} ${-r * 0.24}H${r * 0.7}V${-r * 0.68}Z`, '#1d9e83') + L(`M${-r * 0.16} ${-r * 0.24}h${r * 0.32}l${-r * 0.32} ${r * 0.48}h${r * 0.32}Z`, '#d98b24', r * 0.08));
  /* L'avion cargo qui largue le colis : l'appel part d'en haut. */
  const avion = (x, y) => `<defs>${lg('fi-av', ['#f6f0fa', '#b9b0d4', '#6a6296'])}</defs>` + G(x, y, F('M14-2L66-58h20L70-4Z', '#8a80b4') + F('M-116 4C-110-18-84-26-52-26H80L108-62h22L120-8q2 14-24 20L-44 24C-86 24-112 18-116 4Z', 'url(#fi-av)') + F('M-108-6q12-16 40-18l-6 18Z', '#2c3f73') + fois(4, (i) => rond(-40 + i * 24, -8, 4.5, '#2c3f73')) + F('M-20 4L40 70h26L40 2Z', 'url(#fi-av)', 'stroke="#6a6296" stroke-width="2"') + R(2, 28, 40, 15, '#d8435a', 'rx="7"') + L('M-110 10q60 10 190-2', '#d8435a', 4) + rond(130, -62, 4, '#ff7a7a'))
    + L(`M${x} ${y + 60}V${y + 312}`, '#fff3dc', 5, 'stroke-dasharray="2 18" opacity=".8"');
  function art() {
    const h = des(31);
    let nuages = '';
    for (const [x, y, s] of [[150, 300, 1.2], [420, 190, 0.7], [1180, 330, 0.9], [1520, 250, 1.1]]) nuages += G(x, y, F('M-90 20q-6-34 30-34q6-40 52-32q24-34 60-8q40-6 44 32q36 4 28 42Z', '#f6c3b4', 'opacity=".28"') + F('M-90 20H124q-4 10-24 10H-70Z', '#a2628a', 'opacity=".3"'), s);
    const c = ciel(lueur('fi-l1', 760, 460, 1100, 178, '#ffb37a', 0.4) + fois(40, () => rond(h() * 1600, h() * 200, 0.7 + h(), '#fff', 'opacity=".5"')) + nuages + avion(1342, 165));
    /* Monts au loin, collines, puis l'aire d'atterrissage. */
    const s = sol(defs('fi-s') + `<defs>${lg('fi-sol', ['#3f6b62', '#1f3a45', '#121f30'])}</defs>` + F('M-20 150L130 60 230 120 380 44 520 130 700 72 850 140 1010 58 1150 126 1320 40 1460 118 1620 70V200H-20Z', '#7a5a8c')
      + F('M-20 162Q220 96 470 150T960 142T1620 126V220H-20Z', '#4d4670') + F('M-20 168Q400 140 800 166T1620 160V260H-20Z', 'url(#fi-sol)') + L('M-20 169Q400 141 800 167T1620 161', '#a7d3a8', 2, 'opacity=".5"')
      + fois(15, (i) => lueur('fi-b' + i, 60 + i * 106, 226, 14, 9, '#ffd27a', 0.9) + rond(60 + i * 106, 226, 3, '#fff2c8'))
      /* Sous la vidéo : la trajectoire du nouvel essai. */
      + '<g class="fi-arc">' + L('M520 196C640 60 900 60 1080 192', '#140b28', 11, 'opacity=".3" stroke-dasharray="4 30"') + L('M520 192C640 56 900 56 1080 188', '#fff3dc', 9, 'stroke-dasharray="4 30"') + F('M1068 160L1090 196 1050 190Z', '#fff3dc') + reprise(795, 91, 36) + '</g>');
    const style = '<style>@media(min-width:701px) and (max-width:1499px){.fi-mg{transform:translate(0px,240px) scale(.62)}.fi-md{transform:translate(212px,296px) scale(.47)}}@media(max-width:700px){.fi-arc{display:none}}</style>';
    const mat = R(56, 352, 13, 290, '#4b4170') + R(56, 352, 4, 290, '#a99fd0') + ombre(62, 642, 40, 9) + R(40, 632, 45, 12, '#2a2348', 'rx="4"')
      + R(22, 318, 150, 78, '#2a1a3c', 'rx="14" stroke="#d8435a" stroke-width="5"') + lueur('fi-g2', 97, 357, 120, 80, '#ff5c74', 0.35) + T(97, 375, '529', 50, '#ff8e9c') + coche(97, 274, false, 34);
    const g = gauche(style + defs('fi-g') + `<g class="fi-mg">${lueur('fi-g1', 200, 570, 210, 130, '#ff8a7a', 0.3)}${mat}${G(206, 634, epave('fi-g'), 1.08)}</g>`);
    const d = droite(defs('fi-d') + `<g class="fi-md">${lueur('fi-d1', 210, 400, 220, 300, '#7df0c8', 0.25)}${cible('fi-d', 212, 628)}${G(206, 622, porte('fi-d'), 1.16)}${coche(345, 425, true, 34)}</g>`);
    const t = haut(defs('fi-t') + lueur('fi-t1', 195, 170, 210, 150, '#ffb37a', 0.35) + G(76, 278, epave('fi-t'), 0.4) + coche(62, 176, false, 19)
      + L('M108 150C130 70 190 60 226 100', '#fff3dc', 4, 'stroke-dasharray="2 12"') + F('M220 86L236 112 208 108Z', '#fff3dc') + reprise(152, 88, 21)
      + cible('fi-t', 0, 0).replace('translate(0 0)', 'translate(286 268) scale(.52)') + G(286, 264, porte('fi-t'), 0.54) + coche(362, 190, true, 19));
    return c + s + g + d + t;
  }
  DECORS['fiabilite'] = { ...DECORS['fiabilite'], art, fond: 'linear-gradient(#162250,#31468a 30%,#6a5f9c 52%,#c9808a 68%,#efab85 78%,#1f3a45 90%)' };
})();
