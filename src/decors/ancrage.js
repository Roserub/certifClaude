(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, lueur, R, F, L, G, T, fois, etoiles, des, ENCRE } = DKIT;
  const U = (n) => `url(#an-${n})`;
  const K = `stroke="${ENCRE}" stroke-width="2.500"`;
  const E = (x, y, rx, ry, f, o) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${f}" opacity="${o || 1}"/>`;
  const C = (x, y, r, f, p = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${p}/>`;
  const lg = (id, c, h) => `<linearGradient id="an-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('fer', ['#b4cadc', '#647e96', '#334a62', '#18283e'], 1)}${lg('ombre', ['#546c86', '#2c425a', '#122036'], 1)}${lg('jas', ['#b4cadc', '#4a647e', '#18283e'])}${lg('boule', ['#a8c0d4', '#2a4058'])}${lg('dalle', ['#7c94b0', '#4c6484'])}${lg('pierre', ['#46587a', '#1c2a46'])}${lg('rouille', ['#c99566', '#8a5434', '#4a2a1c'], 1)}${lg('p', ['#fff8e4', '#c3d0d8'])}${lg('b', ['#ff8a72', '#c92f44', '#701030'], 1)}${lg('g', ['#7ff0b8', '#1f9a6a', '#0d4a3a'], 1)}${lg('eau', ['#2a6a94', '#0d2a4c', '#06122a'])}${lg('bois', ['#a8784e', '#6a4028', '#2e1a12'], 1)}${lg('r', ['#3a5274', '#0c1730'])}</defs>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* Une chaîne suivant une courbe de Bézier : maillons de face et de profil. */
  const chaine = (p, n, k = 1) => fois(n, (i) => { const t = (i + 0.5) / n, u = 1 - t; const v = (j) => u * u * p[j] + 2 * u * t * p[j + 2] + t * t * p[j + 4], d = (j) => u * (p[j + 2] - p[j]) + t * (p[j + 4] - p[j + 2]);
    const x = v(0), y = v(1), a = Math.atan2(d(1), d(0)) * 180 / Math.PI;
    return G(x, y, i % 2 ? R(-15 * k, -3.500 * k, 30 * k, 7 * k, '#a8bfd2', `rx="${3.500 * k}" ${ct(1.800)}`) : `<ellipse rx="${14 * k}" ry="${9 * k}" fill="none" stroke="${ENCRE}" stroke-width="${8.500 * k}"/><ellipse rx="${14 * k}" ry="${9 * k}" fill="none" stroke="#8aa4bc" stroke-width="${5 * k}"/>`, 1, a); });
  /* L'ancre de marine en fer forgé patiné : organeau garni de cordage, jas, verge à pans, bras courbes et pattes, posée sur le quai de pierre. Origine au centre de l'organeau. */
  const V = (d, f, p = '') => F(d, f, `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" ${p}`);
  const ancre = () => {
    const h = des(31);
    const brasG = 'M-22 372C-58 366-96 346-112 306L-142 332C-126 398-80 442-26 456L0 464V404Z';
    const patte = 'M-128 322L-150 238C-122 256-98 280-78 316C-94 316-110 320-128 322Z';
    const bout = 'M-142 332L-112 306L-128 296Z';
    const moitie = (sombre) => V(brasG, U(sombre ? 'ombre' : 'fer')) + V(bout, U('fer'))
      + V(patte, U(sombre ? 'ombre' : 'fer')) + F('M-128 322L-150 238L-112 318Z', '#04101c', 'opacity=".35"') + L('M-148 242L-112 316', '#cfe2f0', 2, 'opacity=".8"')
      + L('M-138 336C-122 394-80 434-26 447', sombre ? '#8fb4d0' : '#dcebf6', 3, 'opacity=".7"') + L('M-110 318C-92 356-58 378-24 384', '#04101c', 5, 'opacity=".45"');
    const rouille = fois(46, () => { const y = 70 + h() * 340, x = -14 + h() * 28; return E(x, y, 1 + h() * 3.5, 1 + h() * 5, h() > 0.35 ? '#a0603a' : '#c98a58', (0.25 + h() * 0.45).toFixed(2)); })
      + [[-100, 372], [-70, 410], [-48, 420], [76, 408], [104, 366], [-128, 296], [130, 300], [38, 440]].map(([x, y]) => E(x, y, 3 + h() * 5, 3 + h() * 4, '#a0603a', '.55')).join('');
    return `<circle r="36" fill="none" stroke="${ENCRE}" stroke-width="21"/><circle r="36" fill="none" stroke="url(#an-fer)" stroke-width="15"/>` + L('M-29-21A36 36 0 0 1 8-35', '#eef8ff', 3, 'opacity=".8"')
      /* la verge, à pans */
      + V('M-17 40H17L23 420H-23Z', U('fer')) + F('M4 42H16L22 418H6Z', '#04101c', 'opacity=".38"') + L('M-10 50L-15 408', '#eef8ff', 3, 'opacity=".75"') + L('M4 50L6 410', '#a8c4da', 1.2, 'opacity=".6"')
      + R(-21, 30, 42, 24, U('fer'), `rx="7" stroke="${ENCRE}" stroke-width="3"`)
      + moitie(false) + `<g transform="scale(-1 1)">${moitie(true)}</g>`
      /* le diamant et son renfort */
      + V('M-27 392Q0 384 27 392L31 446Q16 474 0 478Q-16 474-31 446Z', U('fer')) + F('M4 390Q18 390 27 392L31 446Q16 474 4 476Z', '#04101c', 'opacity=".32"') + C(0, 430, 9, '#14263a', K) + C(-2.5, 427, 3, '#dcebf6')
      + rouille
      /* le jas : barre de fer ronde, boules aux bouts, bagues */
      + R(-122, 84, 244, 22, U('jas'), `rx="11" stroke="${ENCRE}" stroke-width="3"`) + L('M-108 89H108', '#eef8ff', 2.500, 'opacity=".7"') + C(-124, 95, 17, U('boule'), K) + C(124, 95, 17, U('boule'), K)
      + R(-27, 76, 54, 38, U('fer'), `rx="6" stroke="${ENCRE}" stroke-width="3"`) + [-17, 17].map((x) => C(x, 95, 4, '#14263a') + C(x - 1, 94, 1.5, '#dcebf6')).join('') + [-70, 66].map((x) => R(x, 92, 16, 5, '#a0603a', 'rx="2" opacity=".6"')).join('')
      /* l'organeau garni de cordage */
      + L('M-20-30Q0-44 20-30', '#6a4a2a', 20) + L('M-20-30Q0-44 20-30', '#d8b67e', 16) + [-15, -8, -1, 6, 13].map((x) => L(`M${x - 2} ${-29 - (1 - (x * x) / 400) * 13}l6 13`, '#7a5428', 2.500)).join('');
  };
  /* Un cordage de chanvre : âme claire, torons en biais. */
  const cordage = (d, e = 9) => L(d, ENCRE, e + 5) + L(d, '#c49c64', e) + L(d, '#6a4522', e, 'stroke-dasharray="2.500 7" stroke-linecap="butt"') + L(d, '#f4dcae', e * 0.25, 'opacity=".6"');
  /* Le quai de pierre : dessus en légère perspective, assises de moellons, pied mouillé et moussu. */
  const quai = () => {
    const h = des(57);
    let s = V('M30 612L62 568H392V612Z', U('dalle')) + L('M34 611H390', '#e8f2fa', 3, 'opacity=".75"') + L('M140 570L122 610M248 570L240 610M344 570L342 610', '#14243c', 2, 'opacity=".7"');
    s += V('M30 612H392V692H30Z', U('pierre'));
    [[612, 638, 0], [638, 666, 44], [666, 692, 10]].forEach(([y0, y1, d]) => { for (let x = 30 - d; x < 392; x += 88) { const a = Math.max(30, x), b = Math.min(392, x + 88); if (b - a < 8) continue; s += R(a + 2, y0 + 2, b - a - 4, y1 - y0 - 3, '#8aa2c0', `rx="4" opacity="${(0.05 + h() * 0.16).toFixed(2)}"`) + L(`M${a + 5} ${y0 + 4}H${b - 6}`, '#b8cce4', 1.5, 'opacity=".4"') + L(`M${a} ${y0}V${y1}`, '#0a1426', 2.500); } s += L(`M30 ${y1}H392`, '#0a1426', 2.500); });
    /* le pieu de défense en bois et l'anneau d'amarrage : c'est un quai */
    s += R(44, 596, 24, 96, U('bois'), `rx="6" stroke="${ENCRE}" stroke-width="3"`) + E(56, 599, 12, 5, '#c89a6a') + L('M44 622h24M44 630h24', '#d9c49a', 4) + L('M49 606V690', '#e0b080', 2, 'opacity=".6"')
      + C(128, 640, 6, U('fer'), K) + `<circle cx="128" cy="654" r="13" fill="none" stroke="${ENCRE}" stroke-width="9"/><circle cx="128" cy="654" r="13" fill="none" stroke="#7c94ac" stroke-width="5"/>`;
    return s + F('M30 660q20-8 40 0t40 0t40-2t40 3t40-3t40 2t40-2t40 3t42-2V692H30Z', '#1f5a52', 'opacity=".6"');
  };
  const bitte = () => E(350, 592, 34, 8, '#04101c', 'opacity=".55"') + V('M330 592L334 552H366L370 592Q350 600 330 592Z', U('fer')) + V('M322 552Q322 532 350 532T378 552Q350 562 322 552Z', U('fer')) + L('M330 545Q340 537 356 537', '#eef8ff', 3, 'opacity=".8"') + L('M339 558V588', '#eef8ff', 2.500, 'opacity=".5"');
  const mer = (y, x0, x1) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 60) d += 'q15-6 30 0t30 0'; return d; };
  /* La bouée : une étape du diagnostic, numérotée, flottante et amarrée. */
  const bouee = (n, ok) => { const f = ok ? 'url(#an-g)' : 'url(#an-b)'; return lueur('an-bl' + n, 0, -112, 40, 40, ok ? '#9dffc8' : '#ff8a96', 0.8)
    + F('M-30-62L-18-100H18L30-62Z', 'none', `stroke="#c3d6ea" stroke-width="5" stroke-linejoin="round"`) + rond(0, -108, 10, ok ? '#c9ffe2' : '#ffc2bc', ct(2))
    + F('M-34-62H34L48 0H-48Z', f, ct()) + R(-36, -66, 72, 9, '#e8f6ff', ct(1.800)) + rond(0, -32, 21, '#f6fbff', ct(2)) + T(0, -22, n, 30, '#10243c')
    + F('M-56 0H56Q46 22 0 24Q-46 22-56 0Z', f, ct()) + L(mer(6, -76, 44), '#bfe8ff', 3, 'opacity=".85"') + L('M-40 30h80M-24 40h48', '#7fd8ff', 3, 'opacity=".3"'); };
  /* La source citée : la page affichée sur le ponton, le passage surligné, son repère [1]. */
  const source = () => {
    const pieu = (x, y) => R(x, y, 28, 660 - y, 'url(#an-bois)', `rx="6" ${ct()}`) + `<ellipse cx="${x + 14}" cy="${y + 5}" rx="14" ry="6" fill="#c89a6a" ${ct(2)}/>` + L(`M${x + 2} 616h24M${x + 2} 624h24`, '#d9c49a', 4) + L(mer(648, x - 16, x + 30), '#bfe8ff', 3, 'opacity=".8"');
    return lueur('an-sl', 190, 424, 150, 176, '#ffe9a8', 0.28) + pieu(46, 330) + pieu(306, 330)
      + R(58, 296, 264, 258, 'url(#an-bois)', `rx="8" ${ct(3.500)}`) + R(74, 312, 232, 226, 'url(#an-p)', ct(2)) + R(92, 332, 120, 12, '#2c4c78', 'rx="3"') + T(272, 344, 'p. 4', 18, '#2c4c78')
      + L('M92 368h194M92 386h168', '#8a9db2', 5) + R(84, 404, 212, 66, '#ffd24a', 'rx="5"') + L('M98 420h180M98 438h150M98 455h170', '#5a3d10', 5) + L('M92 492h190M92 510h130', '#8a9db2', 5)
      + R(146, 272, 88, 40, '#ffd24a', `rx="9" ${ct(3)}`) + T(190, 302, '[1]', 28, '#10243c') + rond(82, 320, 5, '#c9902c', ct(1.500)) + rond(298, 320, 5, '#c9902c', ct(1.500))
      + L('M60 600Q180 650 320 600', ENCRE, 9) + L('M60 600Q180 650 320 600', '#d9c49a', 5);
  };
  /* L'ancre posée sur le quai, son cordage tourné sur la bitte, le reste lové ; la mer au pied. */
  const mouillage = () => lueur('an-al', 200, 330, 190, 300, '#8fd8ff', 0.2)
    + quai()
    + E(218, 590, 96, 11, '#04101c', 'opacity=".55"')
    + G(168, 124, ancre(), 1, -6)
    + bitte()
    /* du haut de l'organeau à la bitte, puis le rouleau */
    + cordage('M182 84C260 70 372 170 362 300C354 420 392 478 364 540C356 556 336 556 338 566C346 580 372 572 364 562')
    + [0, 1, 2].map((i) => `<ellipse cx="${330 - i * 2}" cy="${604 - i * 7}" rx="${44 - i * 7}" ry="${11 - i}" fill="none" stroke="${ENCRE}" stroke-width="12"/><ellipse cx="${330 - i * 2}" cy="${604 - i * 7}" rx="${44 - i * 7}" ry="${11 - i}" fill="none" stroke="#c49c64" stroke-width="7.500"/><ellipse cx="${330 - i * 2}" cy="${604 - i * 7}" rx="${44 - i * 7}" ry="${11 - i}" fill="none" stroke="#6a4522" stroke-width="7.500" stroke-dasharray="2.500 7"/>`).join('')
    + cordage('M372 604C388 612 380 640 382 672', 8)
    /* la mer au pied du quai */
    + L(mer(678, 10, 330), '#cdefff', 3.500, 'opacity=".9"') + L(mer(664, -16, 30), '#9fdcff', 3, 'opacity=".7"');
  function art() {
    const h = des(21);
    const lune = lueur('an-lu', 1360, 120, 150, 150, '#fff1c4', 0.4) + rond(1360, 120, 34, '#fff3dc') + rond(1350, 110, 8, '#e8dcc0') + rond(1373, 134, 6, '#e8dcc0');
    const nuage = (x, y, k) => G(x, y, F('M0 40q10-24 44-20q16-32 58-20q30-24 62 4q40-6 50 20q30 2 36 16z', '#243a6e', 'opacity=".7"'), k);
    const eau = fois(46, () => { const y = 572 + h() * 68; return L(`M${h() * 1600} ${y}h${12 + h() * 40}`, '#7fb8e8', 2, 'opacity=".28"'); });
    const horizon = `<linearGradient id="an-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6a94" stop-opacity=".8"/><stop offset="1" stop-color="#1d4a74" stop-opacity="0"/></linearGradient>` + R(0, 560, 1600, 80, 'url(#an-h)') + L('M0 560H1600', '#8fc4f0', 2, 'opacity=".45"') + eau + R(1330, 566, 60, 3, '#fff1c4', 'opacity=".4"') + R(1342, 580, 36, 3, '#fff1c4', 'opacity=".3"');
    const css = '<style>@media(max-width:700px){.an-hz{display:none}}</style>';
    const fondmer = R(0, 150, 1600, 110, 'url(#an-eau)') + L(mer(150, 0, 1600), '#9fe0ff', 2.500, 'opacity=".6"') + L(mer(196, 30, 1600), '#9fe0ff', 2, 'opacity=".18"');
    return ciel(defs + etoiles(h, 90, 330) + lune + nuage(1240, 150, 1.4) + `<g class="an-hz">${horizon}</g>` + css) + sol(defs + fondmer)
      + gauche(css + defs + `<g class="an-g">${G(94, -16, source(), 0.85)}${[[110, 1, 1], [224, 2, 1], [336, 3, 0]].map(([x, n, ok]) => G(x, 650, bouee(n, ok), 0.8)).join('')}</g>`) + droite(css + defs + `<g class="an-d">${mouillage()}</g>`)
      + haut(defs + G(107, -4, mouillage(), 0.44));
  }
  DECORS['ancrage'] = { ...DECORS['ancrage'], art, fond: 'linear-gradient(#070b26, #162552 42%, #2b4f86 66%, #123052 75%, #071530)' };
})();
