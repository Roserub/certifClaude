(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, lueur, R, F, L, G, T, fois, etoiles, des, ENCRE } = DKIT;
  const lg = (id, c, h) => `<linearGradient id="an-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('fer', ['#d9e6ee', '#7f9bb0', '#3f566e', '#1a2a40'], 1)}${lg('rouille', ['#c99566', '#8a5434', '#4a2a1c'], 1)}${lg('p', ['#fff8e4', '#c3d0d8'])}${lg('b', ['#ff8a72', '#c92f44', '#701030'], 1)}${lg('g', ['#7ff0b8', '#1f9a6a', '#0d4a3a'], 1)}${lg('eau', ['#2a6a94', '#0d2a4c', '#06122a'])}${lg('bois', ['#a8784e', '#6a4028', '#2e1a12'], 1)}${lg('r', ['#3a5274', '#0c1730'])}</defs>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* Une chaîne suivant une courbe de Bézier : maillons de face et de profil. */
  const chaine = (p, n, k = 1) => fois(n, (i) => { const t = (i + 0.5) / n, u = 1 - t; const v = (j) => u * u * p[j] + 2 * u * t * p[j + 2] + t * t * p[j + 4], d = (j) => u * (p[j + 2] - p[j]) + t * (p[j + 4] - p[j + 2]);
    const x = v(0), y = v(1), a = Math.atan2(d(1), d(0)) * 180 / Math.PI;
    return G(x, y, i % 2 ? R(-15 * k, -3.500 * k, 30 * k, 7 * k, '#a8bfd2', `rx="${3.500 * k}" ${ct(1.800)}`) : `<ellipse rx="${14 * k}" ry="${9 * k}" fill="none" stroke="${ENCRE}" stroke-width="${8.500 * k}"/><ellipse rx="${14 * k}" ry="${9 * k}" fill="none" stroke="#8aa4bc" stroke-width="${5 * k}"/>`, 1, a); });
  /* L'ancre de marine : organeau, jas, verge, bras courbes et pattes. */
  const ancre = () => {
    const bras = 'M-18 452C-56 446-112 420-130 350L-156 366-134 270-74 336-102 336C-90 378-56 398-18 400Z';
    return `<circle cy="34" r="32" fill="none" stroke="${ENCRE}" stroke-width="19"/><circle cy="34" r="32" fill="none" stroke="url(#an-fer)" stroke-width="13"/>`
      + F('M-16 62H16L24 430H-24Z', 'url(#an-fer)', ct(3)) + L('M-9 80L-14 410', '#eef8ff', 3.500, 'opacity=".7"')
      + F(bras, 'url(#an-fer)', ct(3)) + `<g transform="scale(-1 1)">${F(bras, '#3a5068', ct(3))}${L('M-40 424Q-96 400-112 340', '#8fb0c8', 3)}</g>` + L('M-40 416Q-98 394-116 336M-132 290L-146 348', '#eef8ff', 3, 'opacity=".65"')
      + F('M-30 396H30L36 444Q0 486-36 444Z', 'url(#an-fer)', ct(3)) + rond(0, 428, 8, '#1a2a40') + rond(-3, 425, 3, '#d9e6ee')
      + R(-116, 96, 232, 26, 'url(#an-rouille)', `rx="13" ${ct(3)}`) + rond(-116, 109, 19, 'url(#an-rouille)', ct(3)) + rond(116, 109, 19, 'url(#an-rouille)', ct(3)) + L('M-104 101H100', '#f0c8a0', 3, 'opacity=".6"') + R(-22, 90, 44, 38, 'url(#an-fer)', `rx="5" ${ct()}`) + rond(0, 109, 5, '#1a2a40');
  };
  const mer = (y, x0, x1) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 60) d += 'q15-6 30 0t30 0'; return d; };
  /* La bouée : une étape du diagnostic, numérotée, flottante et amarrée. */
  const bouee = (n, ok) => { const f = ok ? 'url(#an-g)' : 'url(#an-b)'; return lueur('an-bl' + n, 0, -112, 40, 40, ok ? '#9dffc8' : '#ff8a96', 0.8)
    + F('M-30-62L-18-100H18L30-62Z', 'none', `stroke="#c3d6ea" stroke-width="5" stroke-linejoin="round"`) + rond(0, -108, 10, ok ? '#c9ffe2' : '#ffc2bc', ct(2))
    + F('M-34-62H34L48 0H-48Z', f, ct()) + R(-36, -66, 72, 9, '#e8f6ff', ct(1.800)) + rond(0, -32, 21, '#f6fbff', ct(2)) + T(0, -22, n, 30, '#10243c')
    + F('M-56 0H56Q46 22 0 24Q-46 22-56 0Z', f, ct()) + L(mer(6, -76, 44), '#bfe8ff', 3, 'opacity=".85"') + L('M-40 30h80M-24 40h48', '#7fd8ff', 3, 'opacity=".3"'); };
  /* La source citée : la page affichée sur le ponton, le passage surligné, son repère [1]. */
  const source = () => {
    const pieu = (x, y) => R(x, y, 28, 660 - y, 'url(#an-bois)', `rx="6" ${ct()}`) + `<ellipse cx="${x + 14}" cy="${y + 5}" rx="14" ry="6" fill="#c89a6a" ${ct(2)}/>` + L(`M${x + 2} 616h24M${x + 2} 624h24`, '#d9c49a', 4) + L(mer(648, x - 16, x + 30), '#bfe8ff', 3, 'opacity=".8"');
    return lueur('an-sl', 190, 420, 200, 220, '#ffe9a8', 0.28) + pieu(46, 330) + pieu(306, 330)
      + R(58, 296, 264, 258, 'url(#an-bois)', `rx="8" ${ct(3.500)}`) + R(74, 312, 232, 226, 'url(#an-p)', ct(2)) + R(92, 332, 120, 12, '#2c4c78', 'rx="3"') + T(272, 344, 'p. 4', 18, '#2c4c78')
      + L('M92 368h194M92 386h168', '#8a9db2', 5) + R(84, 404, 212, 66, '#ffd24a', 'rx="5"') + L('M98 420h180M98 438h150M98 455h170', '#5a3d10', 5) + L('M92 492h190M92 510h130', '#8a9db2', 5)
      + R(146, 272, 88, 40, '#ffd24a', `rx="9" ${ct(3)}`) + T(190, 302, '[1]', 28, '#10243c') + rond(82, 320, 5, '#c9902c', ct(1.500)) + rond(298, 320, 5, '#c9902c', ct(1.500))
      + L('M60 600Q180 650 320 600', ENCRE, 9) + L('M60 600Q180 650 320 600', '#d9c49a', 5);
  };
  /* L'ancre à demi immergée, retenue par sa chaîne à une bitte de quai. */
  const mouillage = () => lueur('an-al', 200, 300, 220, 300, '#8fd8ff', 0.22)
    + `<g transform="translate(178 176) rotate(-9) scale(.93)">${ancre()}</g>` + chaine([152, 208, 40, 268, 50, 570], 17)
    /* l'eau passe devant le bas de l'ancre */
    + `<radialGradient id="an-im"><stop offset=".45" stop-color="#11395c" stop-opacity=".66"/><stop offset="1" stop-color="#11395c" stop-opacity="0"/></radialGradient>`
    + '<ellipse cx="210" cy="612" rx="230" ry="80" fill="url(#an-im)"/>'
    + L(mer(548, 40, 380), '#cdefff', 3.500) + L(mer(566, 100, 300), '#9fdcff', 3, 'opacity=".6"') + L(mer(590, 70, 360), '#9fdcff', 2.500, 'opacity=".4"') + L(mer(618, 140, 290), '#9fdcff', 2.500, 'opacity=".25"');
  function art() {
    const h = des(21);
    const phare = (x, y, k) => G(x, y, F('M0-176L330-214V-136Z', '#fff1c4', 'opacity=".12"') + F('M0-176L-200-200V-150Z', '#fff1c4', 'opacity=".1"')
      + F('M-110 10L-70-26L-30-40L34-34L74-8L120 10Z', 'url(#an-r)', ct(2)) + L('M-70-26L-30-40L34-34', '#6f96c0', 2.500)
      + F('M-22-38L-13-162H13L22-38Z', 'url(#an-p)', ct(2)) + F('M-19-80L-17-112H17L19-80Z', 'url(#an-b)') + R(-20, -170, 40, 9, '#20304e') + R(-12, -192, 24, 22, '#ffe58a', ct(2)) + F('M-17-192L0-212 17-192Z', 'url(#an-b)', ct(2)) + lueur('an-ph', 0, -181, 56, 56, '#fff1c4', 0.85), k);
    const lune = lueur('an-lu', 1360, 120, 150, 150, '#fff1c4', 0.4) + rond(1360, 120, 34, '#fff3dc') + rond(1350, 110, 8, '#e8dcc0') + rond(1373, 134, 6, '#e8dcc0');
    const nuage = (x, y, k) => G(x, y, F('M0 40q10-24 44-20q16-32 58-20q30-24 62 4q40-6 50 20q30 2 36 16z', '#243a6e', 'opacity=".7"'), k);
    const eau = fois(46, () => { const y = 572 + h() * 68; return L(`M${h() * 1600} ${y}h${12 + h() * 40}`, '#7fb8e8', 2, 'opacity=".28"'); });
    const horizon = `<linearGradient id="an-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6a94" stop-opacity=".8"/><stop offset="1" stop-color="#1d4a74" stop-opacity="0"/></linearGradient>` + R(0, 560, 1600, 80, 'url(#an-h)') + L('M0 560H1600', '#8fc4f0', 2, 'opacity=".45"') + eau + R(1330, 566, 60, 3, '#fff1c4', 'opacity=".4"') + R(1342, 580, 36, 3, '#fff1c4', 'opacity=".3"');
    const css = '<style>@media(min-width:701px) and (max-width:1500px){.an-d{transform:scale(.55);transform-origin:400px 700px}.an-g{transform:scale(.55);transform-origin:0px 700px}.an-ph{transform:translate(-70px,0)}}@media(max-width:700px){.an-hz,.an-ph{display:none}}</style>';
    const fondmer = R(0, 150, 1600, 110, 'url(#an-eau)') + L(mer(150, 0, 1600), '#9fe0ff', 2.500, 'opacity=".6"') + L(mer(196, 30, 1600), '#9fe0ff', 2, 'opacity=".18"')
      + [[620, 1, 1], [800, 2, 1], [980, 3, 0]].map(([x, n, ok]) => chaine([x, 178, x + 18, 196, x + 4, 236], 4, 0.65) + G(x, 156, bouee(n, ok), 0.9)).join('');
    return ciel(defs + etoiles(h, 90, 330) + lune + nuage(1240, 150, 1.4) + `<g class="an-hz">${horizon}</g>` + css + `<g class="an-ph">${phare(230, 562, 0.9)}</g>`) + sol(defs + fondmer)
      + gauche(css + defs + `<g class="an-g">${source()}</g>`) + droite(css + defs + `<g class="an-d">${mouillage()}</g>`)
      + haut(defs + L(mer(250, 0, 390), '#9fe0ff', 2, 'opacity=".4"') + G(62, 252, phare(0, 0, 0.8)) + G(205, 20, ancre(), 0.54, -9) + chaine([190, 41, 140, 90, 130, 252], 11, 0.6)
        + '<ellipse cx="208" cy="266" rx="110" ry="24" fill="#0d2a4c" opacity=".85"/>' + L(mer(248, 120, 300), '#cdefff', 2.500) + L(mer(264, 140, 270), '#9fdcff', 2, 'opacity=".6"') + G(332, 262, bouee(1, 1), 0.72));
  }
  DECORS['ancrage'] = { ...DECORS['ancrage'], art, fond: 'linear-gradient(#070b26, #162552 42%, #2b4f86 66%, #123052 75%, #071530)' };
})();
