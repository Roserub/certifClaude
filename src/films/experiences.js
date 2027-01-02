/* « Comparer deux configurations », film « le gala des deux coins » : la salle de boxe de la page (coin bleu A, coin rouge B, cordes, cloche
   de laiton, tableau à chaînes, voyants jumeaux). L'ancienne et la nouvelle version montent sur le ring ; les deux gâteaux sont goûtés au bord. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#ex2-${id})`;
  const BL = '#6db6ff', RG = '#ff6b85', OR = '#ffc83d', JA = '#ffe27a', VE = '#7ee0a4', VI = '#b492ff', CR = '#fff3dc';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ex2-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const rg = (id, c) => `<radialGradient id="ex2-${id}" cx=".34" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${[0, 0.45, 1][i]}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const defs = lg('salle', ['#0b0819', '#1f0d30', '#48143a', '#170712']) + lg('or', ['#fff0b8', '#e4a93a', '#7a4a12'], 0.7, 1) + lg('met', ['#4a3c6c', '#f4efff', '#8f80b4', '#2e2348'], 1, 0) + lg('pan', ['#2a1746', '#0c0618'])
    + lg('tapis', ['#8a76b4', '#d3c6ee', '#a793cc']) + lg('jupe', ['#43295c', '#140a22']) + lg('cone', ['#fff3c04d', '#fff3c000']) + lg('bois', ['#a8693f', '#4a2414']) + lg('dome', ['#6c7396', '#f4f6ff', '#7d84a8'], 1, 0)
    + rg('ca', ['#a8d8ff', '#2f74e0', '#0f2a72']) + rg('cb', ['#ffb0bc', '#dc2c52', '#650a28']) + rg('co', ['#fff5c8', '#ffc83d', '#8a5a10']);

  /* ---------- La salle et ses objets ---------- */
  const V = (a, z, corps, d = 0.45) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const panneau = (w, h, c = OR, f = U('pan')) => R(-w / 2, -h / 2, w, h, f, `rx="14" stroke="${c}" stroke-width="5"`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 'none', 'rx="8" stroke="#fff" stroke-width="1.5" opacity=".18"');
  const chaines = (w, h, haut = 400) => L(`M${-w / 2 + 24} ${-h / 2}v${-haut}M${w / 2 - 24} ${-h / 2}v${-haut}`, '#8f80b4', 5, 'stroke-dasharray="9 5"');
  /* Le tableau suspendu : un titre et un ou deux lignes. */
  const ecriteau = (w, h, lignes, o = {}) => (o.nu ? '' : chaines(w, h)) + panneau(w, h, o.c || OR) + T(0, -(String(lignes).split('|').length - 1) * (o.s || 26) * 0.6 + (o.s || 26) * 0.36, lignes, { s: o.s || 26, f: o.f || '#fff', max: w - 28 });
  const terme = (mot, sous, c, l) => { const ls = String(sous).split('|'), h = 66 + ls.length * 24; return panneau(l, h, c, '#0e0720') + neon(0, -h / 2 + 46, mot, 36, c, { max: l - 30 }) + T(0, -h / 2 + 76, sous, { s: 20, w: 600, f: '#ecdcf5', max: l - 24 }); };
  function salle(W, H, sol, o = {}) {
    const h = des(o.graine || 7);
    const cones = [[0.1, 1], [0.9, -1]].map(([fx, s], i) => `<g transform="translate(${W * fx} -10)">${AMB('sway', 5, 5 + i, F(`M-16 0H16L${s * 150 + 110} ${H * 0.9}H${s * 150 - 110}Z`, U('cone'), 'opacity=".5"') + EL(0, 6, 24, 9, '#fffbe0'), i * 0.4)}</g>`).join('');
    const rangs = many(3, (r) => many(Math.ceil(W / 44) + 1, (i) => { const x = i * 44 + (r % 2) * 22 + h() * 8, y = sol - 62 + r * 28 + h() * 6, c = ['#2c1747', '#241240', '#1b0d33'][r]; return C(x, y, 13, c) + EL(x, y + 25, 22, 17, c); }));
    const flashs = many(9, () => { const x = h() * W, y = sol - 80 + h() * 60; return AMB('flick', 1, 1.5 + h() * 3, C(x, y, 2.5, '#fff', 'opacity=".8"'), h()); });
    return R(-10, -10, W + 20, H + 20, U('salle')) + many(Math.ceil(W / 130), (i) => R(i * 130 + 30, 60, 70, sol - 130, '#fff', 'opacity=".022"')) + cones + rangs + flashs
      + R(-10, sol + 18, W + 20, H - sol, '#140821') + L(`M0 ${sol + 18}H${W}`, '#c9a8ee', 2, 'opacity=".45"');
  }
  /* Le ring : le tapis en perspective (y = arête arrière), les poteaux bleu et rouge, les cordes derrière. */
  function ring(cx, y, w, h = 80, o = {}) {
    const a = w * 0.42, b = w / 2, corde = (dy) => L(`M${cx - a} ${y - dy}H${cx + a}`, O, 9) + L(`M${cx - a} ${y - dy}H${cx + a}`, '#e9e0ff', 5);
    const poteau = (x, c) => R(x - 9, y - 106, 18, 112, U('met'), `rx="5" ${ct(2.5)}`) + R(x - 14, y - 96, 28, 78, U(c), `rx="12" ${ct(2.5)}`) + C(x, y - 108, 9, U('or'), ct(2.5));
    return (o.sans ? '' : poteau(cx - a, 'ca') + poteau(cx + a, 'cb') + corde(88) + corde(62) + corde(36))
      + F(`M${cx - a} ${y}H${cx + a}L${cx + b} ${y + h}H${cx - b}Z`, U('tapis'), ct(3)) + EL(cx, y + h * 0.55, w * 0.3, h * 0.3, '#fff', 'opacity=".22"')
      + R(cx - b, y + h, w, 30, U('jupe'), ct(3)) + R(cx - b, y + h, w, 7, U('met'));
  }
  /* Un gant de boxe, le poing vers le haut, la manchette en bas ; centré. */
  const gant = (c, s = 1, o = {}) => K(0, 0, s, F('M-26 22C-48 8-48-38-22-48C2-58 34-46 34-18C34 2 26 14 22 24Z', U(c), ct(3.5)) + F('M20-14C42-22 50 0 38 16C30 26 18 22 16 12', U(c), ct(3.5)) + R(-26, 20, 48, 30, U(c), `rx="7" ${ct(3.5)}`) + R(-26, 36, 48, 8, CR) + L('M-30-26C-22-40-6-42 4-40', '#fff', 6, 'opacity=".55"') + (o.t ? C(-6, -14, Math.max(17, 14 / s), CR, ct(2)) + T(-6, -14 + Math.max(8, 7 / s), o.t, { s: Math.round(Math.max(23, 20 / s)), f: '#241040', w: 900 }) : ''));
  /* Un gâteau sur son plat, posé sur (0,0). */
  const gateau = (c, s = 1, lettre) => K(0, 0, s, EL(0, 4, 62, 11, U('met'), ct(2.5)) + R(-48, -40, 96, 42, '#f2c078', `rx="10" ${ct(3)}`) + F('M-48-30v-6q0-12 12-12h72q12 0 12 12v6q-8 16-16 0-8 12-16 0-8 18-18 0-8 12-16 0-10 16-18 0-6 10-12 0z', U(c), ct(2.5)) + C(0, -56, 9, '#e83e5c', ct(2.5)) + L('M0-64q6-10 14-8', '#3c7a3c', 3) + L('M-44-14H44', '#b07a3c', 3, 'stroke-dasharray="8 7"') + (lettre ? C(0, -16, 14, CR, ct(2)) + T(0, -9, lettre, { s: 20, f: '#241040', w: 900 }) : ''));
  const cloche = (s = 1, t = '?') => K(0, 0, s, EL(0, 4, 66, 11, U('met'), ct(2.5)) + F('M-56 2C-56-70 56-70 56 2Z', U('dome'), ct(3.5)) + C(0, -55, 9, U('met'), ct(2.5)) + L('M-38-18C-34-36-22-44-10-46', '#fff', 5) + T(0, -10, t, { s: 32, f: '#241040', w: 900 }));
  /* La cloche du ring, sur son socle. */
  const sonnette = (s = 1) => K(0, 0, s, R(-40, 12, 80, 16, U('bois'), `rx="5" ${ct(2.5)}`) + F('M-34 12C-34-28-18-42 0-42S34-28 34 12Z', U('or'), ct(3)) + R(-38, 6, 76, 10, U('or'), `rx="5" ${ct(2.5)}`) + C(0, -46, 6, U('or'), ct(2)) + L('M-20-4C-20-18-13-26-5-29', '#fff', 4, 'opacity=".7"'));
  const ondes = (c = JA) => many(2, (i) => L(`M${-52 - i * 14} -34q-12 16 0 34M${52 + i * 14} -34q12 16 0 34`, c, 4, `opacity="${0.9 - i * 0.4}"`));
  const voyant = (r, c, on = true) => C(0, 0, r, on ? c : '#241640', ct(2)) + (on ? C(-r * 0.3, -r * 0.35, r * 0.28, '#fff', 'opacity=".8"') : '');
  /* Le score d'un coin : une case bordée de sa couleur. */
  const score = (titre, val, c, w = 150, id) => R(-w / 2, -62, w, 124, U('pan'), `rx="14" stroke="${c}" stroke-width="5"`) + T(0, -32, titre, { s: 20, f: c, max: w - 14 }) + T(0, 40, val, { s: 62, f: '#fff3c0', w: 900, max: w - 14, p: id ? `data-id="${id}"` : '' });
  const qui = (x, y, h, a, nom, who, o = {}) => IN(x, y, a, perso(who, h) + G(0, 14, plaque(nom, '', 19)), o.fx || 'rise', o);
  /* Une spectatrice ou un spectateur vu de dos, tout simple (les foules du tableau). */
  const tete = (c, s = 1) => K(0, 0, s, C(0, -18, 10, c, ct(2)) + F('M-16 10C-16-14 16-14 16 10Z', c, ct(2)));
  /* La règle graduée : de v0 à v1 sur la largeur l. */
  const regle = (x0, y, l, v0, v1, pas, s = 19) => { const X = (v) => x0 + ((v - v0) / (v1 - v0)) * l; return { X, svg: R(x0 - 18, y - 12, l + 36, 24, U('or'), `rx="6" ${ct(2.5)}`) + many(Math.round((v1 - v0) / pas) + 1, (i) => { const v = v0 + i * pas; return L(`M${X(v)} ${y - 12}v12`, O, 2.5) + T(X(v), y + 34, String(v).replace('-', '−'), { s, f: '#d9c4ee', w: 700 }); }) }; };
  /* La bande élastique d'un intervalle, centrée sur x, de largeur w. */
  const bande = (w, c) => R(-w / 2, -17, w, 34, c, 'rx="17" opacity=".42"') + R(-w / 2, -17, w, 34, 'none', `rx="17" stroke="${c}" stroke-width="4"`) + L(`M${-w / 2}-30v60M${w / 2}-30v60`, c, 7);

  /* Un jeton sans écriture, pour les piles. */
  const jeton = (r = 13) => C(0, 0, r, U('co'), ct(2.5)) + C(0, 0, r * 0.62, 'none', 'stroke="#8a5a10" stroke-width="2"');

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Douze consignes, douze gants ; le meilleur monte ; trois semaines plus tard, la note. */
  plans['Le prompt gagnant'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 520 : 400;
    const gx = (i) => (tel ? 66 + (i % 4) * 116 : 190 + (i % 6) * 116), gy = (i) => (tel ? 150 + Math.floor(i / 4) * 106 : 150 + Math.floor(i / 6) * 118);
    const gants = many(12, (i) => IN(gx(i), gy(i), 0.1 + i * 0.12, L('M0-44V-70', '#8f80b4', 4) + AMB('sway', 5, 2.6, gant(i % 2 ? 'cb' : 'ca', 0.72, { t: String(i + 1) }), i * 0.13), 'pop'));
    const sc = tel ? [[128, 190], [352, 190]] : [[330, 176], [630, 176]];
    const facture = R(-70, -10, 140, 150, CR, ct(3)) + T(0, 24, 'Facture', { s: 22, f: '#241040' }) + L('M-46 44H46M-46 62H46M-46 80H20', '#c9b59a', 4) + T(0, 122, '+30 %', { s: 34, f: '#b81238', w: 900 });
    return {
      html: salle(W, H, sol) + ring(cx, sol - 6, tel ? 470 : 760, 70)
        + V(0, k.neuf - 0.4, gants + IN(cx, tel ? 490 : 390, k.douze, ecriteau(tel ? 340 : 380, 60, '12 consignes à l’essai', { nu: 1 }), 'pop') + qui(tel ? 240 : 92, tel ? 642 : 470, tel ? 100 : 170, 0, 'Albert', 'albert'))
        + V(k.neuf - 0.4, k.semaines - 0.2,
          IN(sc[1][0], sc[1][1], k.neuf, chaines(160, 124) + score('Nouvelle', '88', RG, tel ? 170 : 210), 'haut') + IN(sc[0][0], sc[0][1], k.ancien, chaines(160, 124) + score('Ancienne', '80', BL, tel ? 170 : 210), 'haut')
          + IN(cx, tel ? 292 : 280, k.neuf + 0.6, chip('cas réussis, sur 100', VI, 20), 'fade')
          + IN(sc[1][0], tel ? 398 : 358, k.neuf + 0.3, gant('cb', 1.1), 'drop') + IN(sc[0][0], tel ? 404 : 364, k.ancien + 0.2, gant('ca', 0.9), 'drop')
          + IN(cx, tel ? 492 : 332, k.ligne, chip('EN LIGNE ✓', VE, 30), 'stamp')
          + qui(tel ? 240 : 116, tel ? 642 : 476, tel ? 100 : 170, k.neuf - 0.4, 'Albert', 'albert'))
        + V(k.semaines - 0.2, k.alors - 0.2,
          IN(cx, tel ? 100 : 92, k.semaines, ecriteau(320, 52, '3 semaines plus tard', { nu: 1, s: 24 }), 'drop')
          + IN(cx, tel ? 330 : 240, k.semaines + 0.3, many(3, (i) => IN(0, 0, k.semaines + 0.3 + i * 0.8, G(0, 0, R(-80, -70, 160, 150, CR, `rx="10" ${ct(3.5)}`) + R(-80, -70, 160, 40, '#c92450', `rx="10" ${ct(3)}`) + T(0, -42, 'semaine', { s: 22 }) + T(0, 56, String(i + 1), { s: 72, f: '#241040', w: 900 })), 'fade', i < 2 ? { d: 0.15, z: k.semaines + 0.3 + (i + 1) * 0.8 - 0.35 } : { d: 0.15 })), 'fade', { z: k.clients - 0.2 })
          + qui(tel ? 356 : 810, tel ? 642 : 476, tel ? 170 : 210, k.semaines, 'Virginie', 'virginie')
          + IN(tel ? 132 : 330, tel ? 230 : 240, k.clients, panneau(220, 176, BL) + T(0, -52, 'Clients', { s: 24, f: BL }) + F('M-80 50A80 80 0 0 1 80 50Z', '#241640', ct(3)) + L('M0 50L-6-16', CR, 7) + C(0, 50, 10, U('or'), ct(2)) + T(0, 78, 'rien n’a changé', { s: 20, f: '#ecdcf5' }), 'pop')
          + IN(tel ? 360 : 590, tel ? 160 : 170, k.facture, `<g data-id="fact">${facture}</g>`, 'drop')
          + qui(tel ? 120 : 116, tel ? 642 : 476, tel ? 170 : 210, k.semaines, 'Albert', 'albert')
          + IN(tel ? 110 : 210, tel ? 452 : 258, k.albert, bulle(tel ? 'Huit points|d’écart !' : 'Y avait huit points d’écart !', BL, 'g', 21), 'pop'))
        + V(k.alors - 0.2, null,
          IN(sc[0][0], tel ? 190 : 190, k.alors, score('A', '80', BL), 'gauche') + IN(sc[1][0], tel ? 190 : 190, k.alors, score('B', '88', RG), 'droite')
          + IN(cx, tel ? 356 : 300, k.alors + 0.2, neon(0, 0, 'Meilleur ?', tel ? 60 : 72, JA), 'stamp')
          + IN(cx, tel ? 456 : 384, k.chance, neon(0, 0, 'ou chanceux ?', tel ? 46 : 58, RG), 'stamp')
          + IN(tel ? 240 : 824, tel ? 590 : 350, k.alors + 0.4, AMB('spin', 50, 1, R(-36, -36, 72, 72, CR, `rx="14" ${ct(4)}`) + [[-18, -18], [18, 18], [0, 0], [18, -18], [-18, 18]].map(([x, y]) => C(x, y, 7, '#241040')).join('')), 'pop')
          + IN(tel ? 60 : 136, tel ? 590 : 350, k.alors + 0.5, AMB('sway', 12, 2, many(4, (i) => `<g transform="rotate(${i * 90})">${F('M0 0C-30-14-26-44-10-40Q0-38 0-30Q0-38 10-40C26-44 30-14 0 0Z', '#3fbf72', ct(3))}</g>`)), 'pop')),
      tick(t, $) { const f = $('fact'); if (f) f.setAttribute('transform', `scale(1 ${n(lerp(0.75, 1, pr(t, k.facture, 0.9, E.back)))})`); },
    };
  };

  /* 2. La dégustation au bord du ring. */
  plans['Deux gâteaux'] = ({ k, W, H, tel }) => {
    const cx = W / 2, ty = tel ? 330 : 310, xa = tel ? 128 : 300, xb = tel ? 352 : 660;
    const table = (x) => R(x - 88, ty + 8, 176, 16, U('bois'), `rx="6" ${ct(3)}`) + R(x - 70, ty + 24, 14, 84, U('bois'), ct(3)) + R(x + 56, ty + 24, 14, 84, U('bois'), ct(3));
    const coeur = F('M0 14C-30-6-16-30 0-14C16-30 30-6 0 14Z', '#ff5c8a', ct(2.5));
    const nb = tel ? 5 : 8, gx = (i) => (tel ? 52 + i * 94 : 130 + i * 100), gy = tel ? 590 : 454;
    return {
      html: salle(W, H, tel ? 470 : 400, { graine: 12 }) + ring(cx, tel ? 430 : 380, tel ? 470 : 820, 40, { sans: 1 }) + table(xa) + table(xb)
        + V(0, k.memes - 0.3,
          IN(xa, ty + 4, k.deux, gateau('ca', 1.25, 'A'), 'drop') + IN(xb, ty + 4, k.deux + 0.25, gateau('cb', 1.25, 'B'), 'drop')
          + IN(cx, tel ? 150 : 118, k.laquelle, ecriteau(tel ? 340 : 420, 66, 'Laquelle est la meilleure ?'), 'drop', { z: k.mere - 0.4 })
          + qui(tel ? 100 : 124, tel ? 600 : 470, tel ? 150 : 210, k.mere - 0.5, 'Ta mère', 'client', { fx: 'gauche' }) + qui(tel ? 380 : 836, tel ? 600 : 470, tel ? 150 : 210, k.voisin - 0.4, 'Ton voisin', 'expert', { fx: 'droite' })
          + many(3, (i) => IN((tel ? 62 : 126) + i * 44, (tel ? 240 : 190) - (i % 2) * 30, k.mere + i * 0.25, AMB('bob', 6, 1.4 + i * 0.2, coeur), 'pop'))
          + IN(tel ? 390 : 836, tel ? 232 : 196, k.voisin + 0.5, chip('Bof.', RG, 30), 'stamp')
          + IN(xa, tel ? 206 : 172, k.gagne, AMB('pulse', 0.06, 1, F('M-34-36H34C34 4 16 16 6 18V32H22V44H-22V32H-6V18C-16 16-34 4-34-36Z', U('co'), ct(3.5)) + L('M-34-28h-14q0 28 22 28M34-28h14q0 28-22 28', OR, 6)), 'drop', { z: k.rien })
          + IN(cx, tel ? 130 : 112, k.gagne + 0.2, chip('La première gagne !', JA, 28), 'stamp', { z: k.rien })
          + IN(cx, tel ? 130 : 112, k.rien, chip(tel ? 'Rien appris|sur les gâteaux' : 'Tu n’as rien appris sur les gâteaux', RG, 26), 'stamp')
          + IN(xa, tel ? 210 : 190, k.rien, ko(36), 'stamp'))
        + V(k.memes - 0.3, k.claude - 0.2,
          IN(xa, ty + 4, k.memes, gateau('ca', 1.25, 'A'), 'fade', { z: k.aveugle }) + IN(xb, ty + 4, k.memes, gateau('cb', 1.25, 'B'), 'fade', { z: k.aveugle })
          + IN(xa, ty + 4, k.aveugle, cloche(1.35), 'drop') + IN(xb, ty + 4, k.aveugle + 0.15, cloche(1.35), 'drop')
          + IN(cx, tel ? 130 : 112, k.memes, ecriteau(tel ? 380 : 520, 62, 'Les mêmes goûteurs pour les deux', { nu: 1, s: 25 }), 'drop')
          + IN(cx, tel ? 196 : 180, k.aveugle, chip('à l’aveugle', VI, 26), 'pop')
          + many(nb, (i) => IN(gx(i), gy, i < 3 ? k.memes + i * 0.25 : k.nombreuses + (i - 3) * 0.12, perso(['client', 'employe', 'expert', 'virginie', 'leon', 'chef', 'client', 'employe'][i], tel ? 104 : 118), 'rise'))
          + IN(cx, tel ? 670 : 510, k.nombreuses, chip('et assez nombreux', VE, 22), 'pop'))
        + V(k.claude - 0.2, null,
          IN(cx, tel ? 130 : 118, k.claude, ecriteau(tel ? 420 : 560, 66, 'Comparer deux versions de Claude', { nu: 1 }), 'drop')
          + [[xa, 'Version A', BL, 'ca'], [xb, 'Version B', RG, 'cb']].map(([x, t, c, g], i) => IN(x, ty + 12, k.claude + i * 0.2, perso('robot', tel ? 148 : 160) + G(0, 34, chip(t, c, 22)), 'rise') + IN(x + (i ? -1 : 1) * (tel ? 58 : 100), ty - (tel ? 120 : 110), k.claude + 0.4, gant(g, 0.8), 'pop')).join('')
          + IN(cx, ty - 40, k.claude + 0.5, neon(0, 0, 'VS', 52, JA), 'stamp')),
    };
  };

  /* 3. Le même gant frappe trois fois, le tableau n'affiche jamais la même chose. */
  plans['La même recette, deux notes'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const xs = tel ? [84, 240, 396] : [270, 480, 690], ys = tel ? 250 : 200;
    const notes = [[k.hier, 'Hier', '80'], [k.auj, 'Matin', '77'], [k.puis, 'Soir', '83']];
    const onde = (() => { let d = `M0 0`; const h = des(31), w = tel ? 440 : 760; for (let i = 1; i <= 38; i++) d += `L${n((i * w) / 38)} ${n((h() - 0.5) * 66)}`; return L(d, '#ff9f7a', 5); })();
    const src = tel ? [[126, 300], [354, 300], [240, 520]] : [[190, 300], [480, 300], [770, 300]];
    const carte = (i, a, titre, sous, c, corps) => IN(src[i][0], src[i][1], a, panneau(tel ? 212 : 250, tel ? 196 : 270, c) + G(0, tel ? -14 : -26, corps) + T(0, tel ? 64 : 88, titre, { s: 22, f: c, max: tel ? 200 : 230 }) + T(0, tel ? 88 : 116, sous, { s: 19, w: 600, f: '#ecdcf5', max: tel ? 206 : 232 }), 'rise');
    const paquet = many(3, (i) => G(0, 0, R(-34, -48, 68, 90, CR, `rx="8" ${ct(3)}`) + T(0, 12, '?', { s: 40, f: '#241040' }), `transform="rotate(${(i - 1) * 18}) translate(${(i - 1) * 16} 0)"`));
    return {
      html: salle(W, H, tel ? 560 : 420, { graine: 19 }) + ring(cx, tel ? 550 : 410, tel ? 470 : 760, 60)
        + V(0, k.trois - 0.3,
          IN(cx, tel ? 110 : 90, 0, ecriteau(tel ? 400 : 500, 54, 'La même version : l’ancienne', { nu: 1, s: 24, c: BL }), 'drop')
          + notes.map(([a, nom], i) => IN(xs[i], ys, 0.2 + i * 0.15, chaines(140, 124) + panneau(tel ? 140 : 170, 124, BL) + T(0, -28, nom, { s: 20, f: BL }) + T(0, 40, '…', { s: 40, f: '#6a5a90' }), 'haut', { z: a })
            + IN(xs[i], ys, a, score(nom, notes[i][2], BL, tel ? 140 : 170), 'stamp')
            + IN(xs[i], ys + 112, a, sonnette(0.9) + ondes(), 'pop', { z: a + 1.4 })).join('')
          + qui(tel ? 100 : 116, tel ? 660 : 476, tel ? 140 : 190, k.relance, 'Albert', 'albert')
          + IN(cx, tel ? 408 : 348, k.relance, gant('ca', 1.5), 'pop', { z: k.meme })
          + IN(tel ? 340 : 760, tel ? 640 : 380, k.relance + 0.6, chip('sans rien changer', VI, 20), 'pop', { z: k.meme })
          + IN(cx, tel ? 444 : 376, k.meme, chip(tel ? 'Même recette,|notes différentes' : 'Même recette, notes différentes', JA, 26), 'stamp', { z: k.bruit - 0.2 })
          + IN(tel ? 20 : 180, tel ? 356 : 300, k.meme + 0.5, `<g transform="scale(${tel ? 1 : 0.8} 1)">${DRAW(`M0 0${onde.match(/d="M0 0([^"]*)"/)[1]}`, RG, 5, k.meme + 0.5, 2)}</g>`, 'fade', { z: k.bruit - 0.2 })
          + IN(cx, tel ? 440 : 362, k.bruit - 0.2, terme('Bruit', 'la note bouge toute seule', JA, tel ? 370 : 420), 'stamp'))
        + V(k.trois - 0.3, null,
          IN(cx, tel ? 116 : 100, k.trois, ecriteau(tel ? 360 : 460, 62, 'Le bruit : trois sources', { nu: 1, c: JA }), 'drop')
          + carte(0, k.questions, 'Les questions', 'tirées ce jour-là', BL, AMB('sway', 5, 2.4, paquet))
          + carte(1, k.claude, 'Claude', 'jamais deux fois pareil', '#ff9f7a', G(0, 52, perso('robot', tel ? 104 : 134)))
          + carte(2, k.note, 'Celui qui note', 'change parfois d’avis', VI, G(0, 52, perso('juge', tel ? 104 : 134)))
          + IN(src[0][0], src[0][1] - (tel ? 112 : 156), k.questions, chip('1', BL, 22), 'stamp') + IN(src[1][0], src[1][1] - (tel ? 112 : 156), k.claude, chip('2', '#ff9f7a', 22), 'stamp') + IN(src[2][0], src[2][1] - (tel ? 112 : 156), k.note, chip('3', VI, 22), 'stamp')
          + IN(src[2][0] + (tel ? 148 : 70), src[2][1] - (tel ? 10 : 80), k.note + 0.6, AMB('sway', 14, 1.2, ok(18) + G(36, 14, ko(18))), 'pop')),
    };
  };

  /* 4. La règle du ring : un point, puis l'élastique autour. */
  plans['Une fourchette, pas un chiffre'] = ({ k, W, H, tel }) => {
    const cx = W / 2, x0 = tel ? 46 : 130, l = tel ? 388 : 700, ry = tel ? 450 : 380, rg_ = regle(x0, ry, l, 60, 100, tel ? 10 : 5), X = rg_.X, px = (l / 40);
    const foule = many(100, (i) => { const col = tel ? 20 : 25, lig = 100 / col, x = cx + ((i % col) - (col - 1) / 2) * (tel ? 21 : 22), y = (tel ? 180 : 130) + Math.floor(i / col) * (tel ? 30 : 30); return `<g data-id="p${i}">${G(x, y + (tel ? 0 : 0), tete(i % 5 ? BL : '#5a4a80', 0.62))}</g>`; });
    return {
      html: salle(W, H, tel ? 560 : 440, { graine: 23 })
        + V(0, k.ici - 0.3,
          IN(cx, tel ? 110 : 92, k.sondage, chip('Un sondage', VI, 26), 'pop') + IN(0, 0, k.sondage, foule, 'fade')
          + IN(cx, tel ? 382 : 306, k.cent, chip('100 personnes interrogées', BL, 22), 'pop')
          + IN(cx, tel ? 492 : 402, k.cent + 1.2, ecriteau(tel ? 300 : 340, 110, '80 %', { nu: 1, s: 62, f: '#fff3c0' }), 'drop') + IN(cx, tel ? 592 : 494, k.pres, chip('à 8 points près', JA, 28), 'stamp'))
        + V(k.ici - 0.3, k.donc - 0.3,
          rg_.svg + T(cx, ry + 70, 'cas réussis, sur 100', { s: 19, f: VI })
          + IN(X(80), ry - 70, k.ici, L('M0 22V64', CR, 4) + gant('ca', 1), 'drop', { z: k.vingt }) + IN(X(80), ry - 156, k.ici + 0.2, chip('l’ancienne : 80', BL, 22), 'pop', { z: k.entre })
          + `<g data-id="el" opacity="0">${bande(16 * px, BL)}</g>` + `<g data-id="el2" opacity="0">${bande(35 * px, RG)}</g>`
          + IN(X(72), ry - 118, k.entre, chip('72', BL, 30), 'stamp', { z: k.vingt }) + IN(X(88), ry - 118, k.entre + 0.8, chip('88', BL, 30), 'stamp', { z: k.vingt })
          + IN(cx, tel ? 170 : 130, k.nom, terme('Intervalle de confiance', 'la fourchette autour du score', JA, tel ? 440 : 500), 'stamp', { z: k.vingt })
          + IN(cx, tel ? 140 : 116, k.vingt, chip('Avec 20 cas seulement', RG, 28), 'stamp')
          + IN(cx, tel ? 240 : 196, k.large, neon(0, 0, '± 17,5 points', tel ? 50 : 58, RG), 'stamp')
          + IN(cx, tel ? 314 : 264, k.rien, chip('Autant dire qu’on ne sait rien', VI, 22), 'pop'))
        + V(k.donc - 0.3, null,
          ring(cx, tel ? 550 : 420, tel ? 470 : 820, 50)
          + IN(cx, tel ? 150 : 120, k.donc, chip(tel ? 'Un chiffre tout seul|ne vaut rien' : 'Un chiffre tout seul ne vaut rien', RG, 28), 'stamp')
          + IN(cx - (tel ? 100 : 160), tel ? 286 : 240, k.donc + 0.4, score('score', '80', BL), 'pop', { z: k.ecris }) + IN(cx + (tel ? 100 : 160), tel ? 286 : 240, k.donc + 0.5, neon(0, 20, '?', 100, RG), 'pop', { z: k.ecris })
          + IN(cx, tel ? 370 : 300, k.ecris, chaines(tel ? 420 : 640, 200) + panneau(tel ? 420 : 640, 200) + T(0, -50, 'Écris toujours', { s: 24, f: JA }) + T(0, 28, '80 ± 8', { s: 76, f: '#fff3c0', w: 900 }) + T(0, 76, 'sur 100 cas', { s: 28 }), 'haut')),
      tick(t, $) {
        for (let i = 0; i < 100; i++) { const p = $('p' + i); if (p) p.style.opacity = cl((t - k.sondage - i * 0.018) * 4); }
        const e = $('el'), e2 = $('el2');
        if (e) { const p = pr(t, k.entre, 1, E.back), q = pr(t, k.vingt, 0.5); e.setAttribute('transform', `translate(${n(X(80))} ${ry - 40}) scale(${n(Math.max(0.01, p))} 1)`); e.style.opacity = t > k.entre ? 1 - q : 0; }
        if (e2) { const p = pr(t, k.vingt + 0.2, 2.2, E.io); e2.setAttribute('transform', `translate(${n(X(80))} ${ry - 40}) scale(${n(lerp(16 / 35, 1, p) + Math.sin(t * 7) * 0.008)} 1)`); e2.style.opacity = t > k.vingt ? 1 : 0; }
      },
    };
  };

  /* 5. On range le ring : un réglage, une note, et on lave. */
  plans['Une cuisine propre'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const potard = (x, y, nom, id) => G(x, y, C(0, 0, 58, U('met'), ct(4)) + many(9, (i) => { const a = (-135 + i * 33.75) * Math.PI / 180; return C(Math.sin(a) * 76, -Math.cos(a) * 76, 4, JA); }) + `<g data-id="${id}">${C(0, 0, 40, U('pan'), ct(3)) + L('M0-6V-32', CR, 8)}</g>` + G(0, 108, chip(nom, VI, 24)));
    const notes = many(10, (i) => { const x = tel ? 60 + (i % 5) * 90 : 160 + (i % 5) * 160, y = (tel ? 230 : 190) + Math.floor(i / 5) * (tel ? 110 : 130); return IN(x, y, k.dix + i * 0.1, `<g data-id="n${i}">${panneau(tel ? 78 : 130, tel ? 84 : 96, '#6a5aa8') + T(0, -8, tel ? `n° ${i + 1}` : `note ${i + 1}`, { s: 19, f: VI }) + T(0, 28, i === 6 ? '▲' : i % 3 ? '=' : '▼', { s: 30, f: i === 6 ? VE : '#a99ac8' })}</g>`, 'pop', { z: k.lave - 0.3 }); });
    const dossier = F('M-80-56v-18q0-8 8-8h50l14 18z', '#c9892a', ct(3)) + R(-80, -60, 160, 118, '#e4a93a', `rx="8" ${ct(3.5)}`);
    return {
      html: salle(W, H, tel ? 560 : 420, { graine: 29 }) + ring(cx, tel ? 540 : 400, tel ? 470 : 820, 66)
        + V(0, k.une - 0.3,
          IN(cx, tel ? 150 : 130, k.range - 0.8, ecriteau(tel ? 400 : 500, 70, 'Avant de goûter : on range', { nu: 1 }), 'drop')
          + `<g data-id="balai">${perso('employe', tel ? 190 : 220)}${L('M30-110L92 0', '#a8693f', 10)}${F('M70-6h46l10 22H62z', OR, ct(3))}</g>`
          + many(6, (i) => `<g data-id="mt${i}">${C(0, 0, 7 + (i % 3) * 3, i % 2 ? CR : '#ff98a6', ct(2))}</g>`))
        + V(k.une - 0.3, k.note - 0.3,
          IN(cx, tel ? 118 : 100, k.une, chip('Une seule chose change', JA, 28), 'stamp')
          + potard(tel ? 128 : 300, tel ? 280 : 260, 'la farine', 'p1') + potard(tel ? 352 : 660, tel ? 280 : 260, 'le four', 'p2')
          + IN(cx, tel ? 270 : 252, k.jamais, neon(0, 30, '?', 120, RG), 'stamp') + IN(cx, tel ? 500 : 464, k.jamais, chip(tel ? 'Les deux à la fois :|qu’est-ce qui a joué ?' : 'Les deux à la fois : qu’est-ce qui a joué ?', RG, 24), 'pop'))
        + V(k.note - 0.3, k.lave - 0.3,
          IN(cx, tel ? 112 : 96, k.note, chip('Une note, choisie d’avance', JA, 26), 'stamp')
          + IN(cx, tel ? 320 : 250, k.note + 0.4, panneau(220, 180, OR) + T(0, -40, 'la note', { s: 24, f: JA }) + G(0, 24, ok(40)), 'pop', { z: k.dix - 0.2 })
          + notes
          + IN(cx, tel ? 470 : 452, k.plaisir, chip(tel ? 'Sur dix, une te fera|toujours plaisir' : 'Sur dix, il y en aura toujours une pour te faire plaisir', RG, 22), 'pop'))
        + V(k.lave - 0.3, null,
          IN(cx, tel ? 112 : 96, k.lave, chip('On lave tout entre deux essais', BL, 26), 'stamp')
          + IN(tel ? 110 : 230, tel ? 400 : 360, k.lave, F('M-62-50H62L48 50H-48Z', U('met'), ct(4)) + EL(0, -50, 62, 14, '#8cc4ff', ct(3)) + many(7, (i) => AMB('bob', 12, 1 + i * 0.13, C(-48 + i * 16, -74 - (i % 3) * 18, 9 + (i % 2) * 6, '#fff', 'opacity=".7"'), i * 0.2)), 'pop', { z: k.agent - 0.2 })
          + IN(tel ? 330 : 620, tel ? 360 : 300, k.agent, dossier + T(0, 16, 'dossier', { s: 24, f: '#4a2414' }), 'pop')
          + IN(tel ? 330 : 620, tel ? 220 : 180, k.reponse, R(-86, -30, 172, 60, CR, `rx="8" ${ct(3)}`) + T(0, 9, 'la réponse', { s: 26, f: '#b81238' }), 'rise')
          + qui(tel ? 110 : 220, tel ? 530 : 438, tel ? 170 : 210, k.agent, 'Un agent', 'robot')
          + IN(cx, tel ? 640 : 496, k.reponse, chip(tel ? 'L’essai précédent l’avait laissée' : 'Réussi du premier coup : l’essai précédent l’avait laissée', RG, tel ? 19 : 21), 'rise')),
      tick(t, $) {
        const b = $('balai'); if (b) { const p = pr(t, 0, k.une, E.lin); b.setAttribute('transform', `translate(${n(lerp(W * 0.16, W * 0.72, p))} ${tel ? 590 : 454}) rotate(${n(Math.sin(t * 6) * 3)})`); }
        for (let i = 0; i < 6; i++) { const m = $('mt' + i); if (!m) continue; const p = pr(t, 0, k.une, E.lin), x = lerp(W * 0.16, W * 0.72, p) + 150 + i * 14; m.setAttribute('transform', `translate(${n(Math.min(W - 16, x))} ${n((tel ? 576 : 442) + (i % 2) * 14 - Math.abs(Math.sin(t * 6 + i)) * 18)})`); }
        const a = pr(t, k.deux, 1.2, E.io) * 100;
        $('p1')?.setAttribute('transform', `rotate(${n(-40 + a)})`); $('p2')?.setAttribute('transform', `rotate(${n(40 - a)})`);
        for (let i = 0; i < 10; i++) { const g = $('n' + i); if (g && i !== 6) g.style.opacity = 1 - 0.7 * pr(t, k.plaisir, 0.5); else if (g) g.setAttribute('transform', `scale(${n(1 + 0.2 * pr(t, k.plaisir, 0.5, E.back))})`); }
      },
    };
  };

  /* 6. Cent cas, deux voyants chacun. */
  plans['Cas par cas'] = ({ k, W, H, tel }) => {
    const col = tel ? 10 : 20, cw = tel ? 43 : 44, ch = tel ? 40 : 54, ox = (W - col * cw) / 2, oy = tel ? 170 : 150, cx = W / 2;
    const h = des(3), ordre = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
    const diff = ordre.slice(0, 15), gagne = diff.slice(0, 10), sw = new Set(ordre.slice(15, 27));
    const pos = (i) => [ox + (i % col) * cw + cw / 2, oy + Math.floor(i / col) * ch + ch / 2];
    const cas = many(100, (i) => { const [x, y] = pos(i), d = diff.includes(i), g = gagne.includes(i), a = d ? !g : !sw.has(i), b = d ? g : a;
      return `<g data-id="c${i}">${G(x, y, (d ? `<g data-id="h${i}" opacity="0">${R(-cw / 2 + 3, -ch / 2 + 2, cw - 6, ch - 4, JA, 'rx="9" opacity=".25"')}${R(-cw / 2 + 3, -ch / 2 + 2, cw - 6, ch - 4, 'none', `rx="9" stroke="${JA}" stroke-width="3"`)}</g>` : '') + G(0, tel ? -8 : -12, voyant(tel ? 8 : 10, BL, a)) + G(0, tel ? 10 : 12, voyant(tel ? 8 : 10, '#ff7088', b)))}</g>`; });
    const pile = (x, titre, nb, c, a) => IN(x, tel ? 270 : 240, a, panneau(tel ? 206 : 260, tel ? 216 : 220, c) + T(0, tel ? -66 : -68, titre, { s: 22, f: c, max: 190 }) + many(nb, (i) => G(-64 + (i % 5) * 32, -22 + Math.floor(i / 5) * 40, voyant(13, c))) + T(0, tel ? 88 : 88, String(nb), { s: 50, f: '#fff3c0', w: 900 }), 'rise');
    const x0 = tel ? 40 : 120, l = tel ? 400 : 720, ry = tel ? 500 : 400, rg_ = regle(x0, ry, l, -4, 14, 2), X = rg_.X;
    return {
      html: salle(W, H, tel ? 600 : 460, { graine: 37 })
        + V(0, k.pile - 0.3,
          R(ox - 12, oy - 12, col * cw + 24, Math.ceil(100 / col) * ch + 24, U('pan'), `rx="16" stroke="${OR}" stroke-width="5"`) + cas
          + IN(cx, tel ? 106 : 92, k.goute, chip('Les mêmes 100 cas pour les deux', JA, tel ? 20 : 24), 'pop', { z: k.nom - 0.2 })
          + IN(tel ? 70 : 96, tel ? 610 : 470, k.cent, G(0, -12, voyant(12, BL)) + G(0, 20, voyant(12, '#ff7088')) + T(26, -5, 'ancienne', { s: 20, f: BL, a: 'start' }) + T(26, 27, 'nouvelle', { s: 20, f: '#ff7088', a: 'start' }), 'pop')
          + IN(cx, tel ? 106 : 92, k.nom - 0.2, chip('Comparaison appariée', JA, tel ? 26 : 30), 'stamp')
          + IN(tel ? 320 : 480, tel ? 610 : 478, k.pareil, chip('85 cas : pareil', VI, 24), 'pop', { z: k.quinze })
          + IN(tel ? 320 : 480, tel ? 670 : 516, k.rien, chip('ils n’apprennent rien', VI, 20), 'pop', { z: k.quinze })
          + IN(tel ? 320 : 480, tel ? 610 : 478, k.quinze, chip('15 cas décident', JA, 26), 'stamp', { z: k.gagne })
          + IN(tel ? 320 : 480, tel ? 598 : 478, k.gagne, chip('10 gagnés', RG, 26), 'stamp') + IN(tel ? 320 : 740, tel ? 666 : 478, k.perd, chip('5 perdus', BL, 26), 'stamp'))
        + V(k.pile - 0.3, null,
          V(0, k.entre - 0.3, pile(tel ? 124 : 300, 'Nouvelle gagne', 10, '#ff7088', k.pile - 0.3) + pile(tel ? 356 : 660, 'Nouvelle perd', 5, BL, k.pile - 0.2)
            + IN(cx, tel ? 112 : 96, k.pile, chip('10 contre 5…', JA, 30), 'stamp') + IN(cx, tel ? 500 : 420, k.pile, `<g data-id="piece">${jeton(42)}</g>`, 'pop') + IN(cx, tel ? 590 : 496, k.pile + 0.6, chip('À pile ou face, ça arrive souvent', VI, 20), 'pop'))
          + V(k.entre - 0.3, null, rg_.svg + T(cx, ry + 70, 'vraie différence, en points', { s: 20, f: VI })
            + IN(cx, tel ? 150 : 120, k.entre, ecriteau(tel ? 420 : 520, 74, 'Entre −2 et +12', { s: 34 }), 'drop')
            + IN(X(-2), ry - 60, k.entre, `<g data-id="band">${G((X(12) - X(-2)) / 2, 0, bande(X(12) - X(-2), JA))}</g>`, 'fade')
            + IN(X(5), ry - 60, k.entre + 0.6, gant('cb', 0.7), 'pop')
            + IN(X(0), ry - 60, k.zero, L('M0-70V60', RG, 7) + G(0, -96, chip('0 est dedans', RG, 22)), 'drop')
            + IN(cx, tel ? 632 : 510, k.zero + 0.8, chip('On ne peut pas conclure', RG, 26), 'stamp'))),
      tick(t, $) {
        diff.forEach((i) => { const g = $('h' + i); if (g) g.style.opacity = pr(t, k.quinze + (diff.indexOf(i) * 0.05), 0.3); });
        const q = pr(t, k.pareil, 0.8), perd = pr(t, k.perd, 0.4);
        for (let i = 0; i < 100; i++) { const c = $('c' + i); if (!c) continue; c.style.opacity = t < k.cent + i * 0.015 ? 0 : diff.includes(i) ? 1 : 1 - 0.78 * q; }
        diff.forEach((i, j) => { const c = $('c' + i); if (c && t >= k.gagne) c.style.opacity = j < 10 ? 1 - 0.65 * perd : perd ? 1 : 0.35; });
        $('piece')?.setAttribute('transform', `translate(0 ${n(-Math.abs(Math.sin(t * 3.2)) * 70)}) scale(${n(Math.max(0.08, Math.abs(Math.cos(t * 9))))} 1)`);
        $('band')?.setAttribute('transform', `scale(${n(Math.max(0.02, pr(t, k.entre, 1, E.back)))} 1)`);
      },
    };
  };

  /* 7. Les lumières s'éteignent ; la lampe ne trouve pas les clés. Puis la ligne à ne pas franchir. */
  plans['Pas de preuve n\'est pas égalité'] = ({ k, W, H, tel }) => {
    const cx = W / 2, x0 = tel ? 44 : 150, l = tel ? 392 : 660, ry = tel ? 470 : 380, rg_ = regle(x0, ry, l, -6, 6, 2), X = rg_.X;
    const cles = C(-22, 0, 18, 'none', `stroke="${OR}" stroke-width="10"`) + L('M-4 0h48M32 0v16M44 0v12', OR, 10);
    const kx = tel ? 370 : 760, ky = tel ? 540 : 430;
    return {
      html: salle(W, H, tel ? 560 : 420, { graine: 41 })
        + V(0, k.cles - 0.3,
          ring(cx, tel ? 550 : 400, tel ? 470 : 820, 70) +
          IN(cx, tel ? 112 : 96, k.piege, chip('Le piège inverse', RG, 30), 'stamp')
          + [[k.piege + 0.5, 'Pas vu de différence', VI], [k.donc, 'Donc elles se valent', VI], [k.cher, 'Donc la moins chère ?', VI]].map(([a, t, c], i) => IN(cx, (tel ? 220 : 180) + i * (tel ? 100 : 80), a, ecriteau(tel ? 390 : 440, tel ? 70 : 62, t, { nu: 1, c, s: 27 }) + (i ? G(0, tel ? -50 : -40, T(0, 8, '▼', { s: 20, f: JA })) : ''), 'drop')).join('')
          + IN(cx, tel ? 490 : 420, k.non, neon(0, 24, 'NON', tel ? 90 : 100, RG), 'stamp'))
        + V(k.cles - 0.3, k.veux - 0.3,
          R(-10, -10, W + 20, H + 20, '#05020c', 'opacity=".9"') + `<g data-id="lampe">${C(0, 0, 110, '#fff3c0', 'opacity=".16"') + C(0, 0, 80, '#fff3c0', 'opacity=".2"') + C(0, 0, 80, 'none', 'stroke="#fff3c0" stroke-width="4" opacity=".7"')}</g>`
          + IN(kx, ky, k.cles, cles, 'fade', { d: 0.1 }) + R(-10, -10, 1, 1, 'none')
          + IN(tel ? 100 : 130, tel ? 690 : 520, k.cles - 0.3, perso('employe', tel ? 170 : 210), 'rise')
          + IN(cx, tel ? 116 : 100, k.cles, chip('Tes clés, dans le noir : tu ne les vois pas', VI, tel ? 19 : 24), 'pop')
          + IN(cx, tel ? 190 : 170, k.prouve, chip(tel ? 'Pas la preuve|qu’elles n’y sont pas' : 'Ça ne prouve pas qu’elles ne sont pas là', JA, 26), 'stamp')
          + IN(kx, ky, k.prouve, AMB('pulse', 0.15, 0.9, C(6, 0, 62, 'none', `stroke="${JA}" stroke-width="5"`)), 'stamp'))
        + V(k.veux - 0.3, null,
          rg_.svg + T(cx, ry + 70, 'écart avec la plus chère, en points', { s: 19, f: VI })
          + IN(cx, tel ? 112 : 92, k.veux, chip(tel ? 'Dis d’abord combien|tu acceptes de perdre' : 'Dis d’abord combien tu acceptes de perdre', JA, 24), 'pop', { z: k.nom - 0.2 })
          + IN(X(-2), ry, k.deux, R(-(X(-2) - X(-6)), -150, X(-2) - X(-6), 136, RG, 'opacity=".2"') + L('M0-170V10', RG, 9) + G(0, -190, chip('−2 : la limite', RG, 22)), 'drop')
          + IN(X(1.5), ry - 70, k.verifie, `<g data-id="f">${bande(X(3) - X(-1) , VE) + gant('ca', 0.6)}</g>`, 'fade')
          + IN(tel ? 340 : 700, ry - (tel ? 150 : 140), k.verifie + 1.2, chip('tout au-dessus ✓', VE, 20), 'pop', { z: k.nom - 0.2 })
          + IN(cx, tel ? 140 : 112, k.nom - 0.2, terme('Non-infériorité', 'la perte acceptée, fixée avant', JA, tel ? 420 : 470), 'stamp')),
      tick(t, $) {
        const g = $('lampe'); if (g) { const p = t - k.cles; g.setAttribute('transform', `translate(${n(cx + Math.sin(p * 1.5) * (tel ? 150 : 290))} ${n((tel ? 420 : 330) + Math.sin(p * 2.3) * 90)})`); }
        $('f')?.setAttribute('transform', `translate(${n((1 - pr(t, k.verifie, 1, E.io)) * -(X(2) - X(-2)))} 0)`);
      },
    };
  };

  /* 8. L'éléphant et la souris, puis les gradins de cas. */
  plans['Combien de goûteurs ?'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const elephant = EL(0, -96, 112, 82, '#9a8fc0', ct(4)) + [-70, -30, 30, 66].map((x) => R(x - 17, -52, 34, 62, '#8a7fb0', `rx="12" ${ct(3.5)}`)).join('') + C(100, -132, 52, '#9a8fc0', ct(4)) + EL(70, -130, 34, 46, '#b3a8d8', ct(3.5)) + L('M132-112C172-80 160-30 184-24', O, 30) + L('M132-112C172-80 160-30 184-24', '#9a8fc0', 22) + C(116, -146, 6, O) + L('M120-100q12 14 28 8', CR, 9) + L('M-108-110q-26 10-22 44', '#9a8fc0', 8);
    const souris = EL(0, -8, 18, 11, '#d9d2ee', ct(2.5)) + C(15, -16, 9, '#d9d2ee', ct(2.5)) + C(12, -24, 6, '#ff98a6', ct(2)) + C(19, -17, 2, O) + L('M-17-6q-22 0-26-16', '#d9d2ee', 3);
    const grille_ = (nb, col, pas, c, x, y) => many(nb, (i) => C(x + (i % col) * pas, y + Math.floor(i / col) * pas, pas * 0.36, c));
    const a = tel ? { x: 120, y: 170 } : { x: 160, y: 190 }, b = tel ? { x: 50, y: 350 } : { x: 470, y: 180 };
    return {
      html: salle(W, H, tel ? 520 : 430, { graine: 43 })
        + V(0, k.dix - 0.3,
          ring(cx, tel ? 470 : 390, tel ? 470 : 860, 90)
          + IN(cx, tel ? 130 : 110, 0, ecriteau(tel ? 360 : 460, 70, 'Combien de cas faut-il ?', { nu: 1, s: 30 }), 'drop', { z: k.depend })
          + IN(cx, tel ? 130 : 110, k.depend, chip('Ça dépend de ce que tu veux voir', JA, tel ? 20 : 26), 'pop')
          + IN(tel ? 196 : 300, tel ? 500 : 430, k.elephant, elephant, 'gauche') + IN(tel ? 140 : 300, tel ? 240 : 196, k.elephant + 0.7, chip('un coup d’œil suffit', VE, 22), 'pop')
          + IN(tel ? 420 : 780, tel ? 520 : 436, k.souris, souris, 'pop') + IN(tel ? 350 : 750, tel ? 598 : 500, k.souris + 0.6, chip('il faut chercher longtemps', RG, 20), 'pop')
          + `<g data-id="lp" opacity="0">${C(0, 0, 44, '#bdf6ff', 'fill-opacity=".14" stroke="#e9e4ff" stroke-width="9"') + L('M32 32L68 68', O, 19) + L('M32 32L68 68', '#c97a1c', 12)}</g>`)
        + V(k.dix - 0.3, k.decide - 0.3,
          IN(cx, tel ? 106 : 92, k.dix, chip('Les cas à prévoir', VI, 24), 'pop')
          + IN(a.x, a.y, k.dix, grille_(100, 10, tel ? 13 : 16, BL, 0, 0), 'fade') + IN(a.x + (tel ? 250 : 70), a.y + (tel ? 40 : 190), k.dix + 0.4, T(0, 0, '≈ 100 cas', { s: 32, f: BL, w: 900 }) + T(0, 30, 'pour voir 10 points', { s: 20, w: 600 }), 'pop')
          + IN(tel ? 240 : 680, tel ? 470 : 260, k.dix + 0.8, R(tel ? -196 : -220, -110, tel ? 392 : 440, 220, 'none', 'rx="18" stroke="#ff7088" stroke-width="4" stroke-dasharray="12 12" opacity=".7"') + T(0, 0, 'Pour voir 5 points ?', { s: 26, f: '#ff7088' }), 'pop', { z: k.cinq })
          + IN(b.x, b.y, k.cinq, `<g data-id="g5">${many(8, (r) => `<g data-id="r${r}">${grille_(r < 7 ? 58 : 58, 29, tel ? 13.6 : 14.8, '#ff7088', 0, r * 2 * (tel ? 13.6 : 14.8))}</g>`)}</g>`, 'fade')
          + IN(tel ? 240 : 680, tel ? 608 : 450, k.plus, T(0, 0, '464 cas', { s: 40, f: '#ff7088', w: 900 }) + T(0, 30, 'pour voir 5 points', { s: 20, w: 600 }), 'stamp')
          + IN(cx, tel ? 686 : 512, k.quatre, chip('Écart ÷ 2  →  cas × 4, environ', JA, tel ? 22 : 24), 'stamp'))
        + V(k.decide - 0.3, null,
          ring(cx, tel ? 520 : 410, tel ? 470 : 820, 66)
          + IN(cx, tel ? 130 : 110, k.decide, chip('Décide avant', JA, 34), 'stamp')
          + IN(cx, tel ? 270 : 236, k.decide + 0.5, ecriteau(tel ? 420 : 640, 120, tel ? 'Quel écart me ferait|changer d’avis ?' : 'Quel écart me ferait changer d’avis ?', { s: 32 }), 'haut')
          + qui(tel ? 240 : 480, tel ? 596 : 478, tel ? 180 : 166, k.decide, 'Albert', 'albert')),
      tick(t, $) {
        const g = $('lp'); if (g) { const p = pr(t, k.souris, 2.3, E.io); g.setAttribute('transform', `translate(${n(lerp(tel ? 60 : 500, tel ? 418 : 776, p))} ${n((tel ? 510 : 424) + Math.sin(p * 9) * 30 * (1 - p))})`); g.style.opacity = t > k.souris && t < k.dix ? 1 : 0; }
        for (let r = 0; r < 8; r++) { const e = $('r' + r); if (e) e.style.opacity = pr(t, k.cinq + r * 0.18, 0.25); }
      },
    };
  };

  /* 9. Trois cents jetons à répartir. */
  plans['Répéter ou élargir'] = ({ k, W, H, tel }) => {
    const cx = W / 2, xa = tel ? 124 : 262, xb = tel ? 356 : 698, w = tel ? 220 : 400, y = tel ? 350 : 300, h = tel ? 300 : 300;
    const large = many(12, (i) => G(-w / 2 + (tel ? 40 : 62) + (i % 4) * (tel ? 47 : 92), -h / 2 + (tel ? 80 : 60) + Math.floor(i / 3.99) * (tel ? 70 : 74), gateau(['ca', 'cb', 'co'][i % 3], tel ? 0.34 : 0.5)));
    const etroit = G(0, tel ? -30 : 20, gateau('cb', tel ? 1.3 : 1.6)) + many(4, (i) => AMB('bob', 5, 1.4, G(-66 + i * 44, tel ? 60 : 96, L('M0-26v40', U('met'), 7) + EL(0, -34, 11, 15, U('met'), ct(2))), i * 0.25));
    const zone = (x, c, titre, a) => IN(x, y, a, panneau(w, h, c) + T(0, -h / 2 + 34, titre, { s: tel ? 20 : 24, f: c, max: w - 24 }), 'rise');
    return {
      html: salle(W, H, tel ? 560 : 450, { graine: 47 })
        + V(0, k.source - 0.3,
          IN(cx, tel ? 120 : 100, k.payer - 0.4, ecriteau(tel ? 380 : 420, 70, '300 essais à répartir', { nu: 1, s: 30 }), 'drop')
          + many(30, (i) => IN(cx + ((i % 10) - 4.5) * 34, (tel ? 192 : 170) + Math.floor(i / 10) * 20, 0.3 + i * 0.05, EL(0, 0, 16, 8, U('co'), ct(2)), 'drop', { z: k.beaucoup - 0.2 }))
          + zone(xa, BL, tel ? 'Beaucoup de cas' : 'Beaucoup de cas, une fois', k.beaucoup) + IN(xa, y, k.beaucoup + 0.2, large, 'fade')
          + zone(xb, RG, tel ? 'Peu de cas' : 'Peu de cas, plusieurs fois', k.peu) + IN(xb, y, k.peu + 0.2, etroit, 'fade')
          + IN(cx, y, k.peu + 0.5, neon(0, 22, '?', 74, JA), 'stamp'))
        + V(k.source - 0.3, k.dix - 0.3,
          IN(cx, tel ? 112 : 96, k.source, chip('Regarde d’où vient le bruit', JA, 26), 'stamp')
          + IN(xb, y, k.source + 0.8, R(-w / 2, -h / 2, w, h, 'none', `rx="14" stroke="${RG}" stroke-width="4" stroke-dasharray="12 12" opacity=".7"`) + T(0, 24, '?', { s: 70, f: RG }), 'pop', { z: k.matin })
          + IN(xa, y, k.differents, panneau(w, h, BL) + T(0, -h / 2 + 34, tel ? 'Cas très|différents ?' : 'Cas très différents ?', { s: tel ? 21 : 24, f: BL }) + [['ca', -0.28, 0], ['cb', 0.02, 1], ['co', 0.3, 0]].map(([c, dx, d]) => G(dx * w, d * 34 - (tel ? 0 : 10), gateau(c, tel ? 0.5 : 0.8))).join(''), 'rise')
          + many(5, (i) => IN(xa - w * 0.36 + i * w * 0.18, y + (tel ? 104 : 96), k.gens + i * 0.1, perso(['client', 'employe', 'leon', 'expert', 'chef'][i], tel ? 62 : 90), 'pop'))
          + IN(xa, y + h / 2 + 34, k.differents + 1.4, chip('Prends plus de cas', BL, tel ? 20 : 24), 'stamp')
          + IN(xb, y, k.matin, panneau(w, h, RG) + T(0, -h / 2 + 34, tel ? 'Le même cas|change ?' : 'Le même cas change ?', { s: tel ? 21 : 24, f: RG }) + G(0, tel ? 12 : 10, gateau('cb', tel ? 1 : 1.3)) + T(-w * 0.24, tel ? 66 : 74, 'matin', { s: 19 }) + T(w * 0.24, tel ? 66 : 74, 'après-midi', { s: 19 }) + G(-w * 0.24, tel ? 100 : 112, ok(18)) + G(w * 0.24, tel ? 100 : 112, ko(18)), 'rise')
          + IN(xb, y + h / 2 + 34, k.repete, chip('Répète 3 à 5 fois', RG, tel ? 20 : 24), 'stamp'))
        + V(k.dix - 0.3, null,
          IN(xa, y - (tel ? 100 : 90), k.dix, T(0, 0, '10 goûteurs × 20', { s: tel ? 24 : 30, f: RG }), 'pop')
          + many(10, (i) => IN(xa - (tel ? 72 : 120) + (i % 5) * (tel ? 36 : 60), y - 10 + Math.floor(i / 5) * (tel ? 60 : 84), k.dix + i * 0.06, perso(['client', 'employe', 'leon', 'expert', 'chef'][i % 5], tel ? 56 : 80), 'pop'))
          + IN(xb, y - (tel ? 100 : 90), k.deuxcents, T(0, 0, '200 personnes', { s: tel ? 24 : 30, f: VE }), 'pop')
          + IN(xb, y, k.deuxcents, many(200, (i) => G((-((tel ? 10 : 20) - 1) / 2 + (i % (tel ? 10 : 20))) * (tel ? 20 : 19), -54 + Math.floor(i / (tel ? 10 : 20)) * (tel ? 12 : 22), C(0, 0, tel ? 4.5 : 6, VE))), 'fade')
          + IN(cx, y, k.deuxcents, neon(0, 20, '≠', 74, JA), 'stamp')
          + IN(cx, tel ? 120 : 100, k.dix, chip('Répéter n’est pas élargir', JA, 26), 'pop')),
    };
  };

  /* 10. Les billets au guichet, puis trois sorties honnêtes. */
  plans['Trop cher'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const billet = (titre, prix, total, c) => panneau(tel ? 210 : 340, 220, c) + T(0, -66, titre, { s: tel ? 22 : 26, f: c }) + T(0, -30, prix, { s: tel ? 20 : 24, w: 600, f: '#ecdcf5' });
    const caseF = (i) => { const y = (tel ? 250 : 220) + i * 50; return G(cx - 130, y, R(-18, -18, 36, 36, '#fff', `rx="6" ${ct(3)}`) + R(34, -7, 190 - (i % 2) * 40, 14, '#b09a80', 'rx="6"')) + IN(cx - 130, y, k.cases + i * 0.22, i === 3 ? ko(20) : ok(20), 'stamp'); };
    return {
      html: salle(W, H, tel ? 580 : 440, { graine: 53 })
        + V(0, k.fin - 0.3,
          IN(cx, tel ? 116 : 98, 0, ecriteau(tel ? 330 : 380, 66, 'Et si c’est trop cher ?', { nu: 1, s: 28 }), 'drop')
          + qui(cx, tel ? 670 : 498, tel ? 130 : 150, 0.3, 'Albert', 'albert')
          + IN(tel ? 122 : 260, tel ? 290 : 262, k.petit, billet('Petit test', '4 centimes l’essai', '', BL), 'rise')
          + IN(tel ? 122 : 260, tel ? 352 : 332, k.dollars, T(0, 0, '37 $', { s: 44, f: '#fff3c0', w: 900 }), 'stamp')
          + IN(tel ? 358 : 700, tel ? 290 : 262, k.gros, billet('Gros agent', '2 $ l’essai', '', RG), 'rise')
          + many(14, (i) => IN((tel ? 358 : 700) - 66 + (i % 7) * 22, (tel ? 298 : 270) + Math.floor(i / 7) * 16, k.gros + 0.3 + i * 0.07, jeton(13), 'drop'))
          + IN(tel ? 358 : 700, tel ? 364 : 344, k.mille, T(0, 0, '+ de 1 800 $', { s: tel ? 30 : 44, f: '#ff9db0', w: 900 }), 'stamp'))
        + V(k.fin - 0.3, k.ecarts - 0.4,
          IN(cx, tel ? 112 : 96, k.fin, chip('1. Regarde plus finement', JA, 26), 'stamp')
          + R(cx - 180, tel ? 190 : 160, 360, tel ? 310 : 300, CR, `rx="14" ${ct(4)}`) + T(cx, tel ? 222 : 192, '', { s: 20 }) + many(5, caseF)
          + IN(cx, tel ? 540 : 490, k.cases, chip(tel ? 'Pas « réussi ou raté » :|les cases justes' : 'Pas « réussi ou raté » : les cases justes', VI, 22), 'pop', { z: k.apprends })
          + IN(cx, tel ? 540 : 490, k.apprends, chip('Plus d’information à chaque essai', VE, tel ? 20 : 24), 'stamp'))
        + V(k.ecarts - 0.4, k.franc - 0.3,
          IN(cx, tel ? 112 : 96, k.ecarts - 0.3, chip('2. Ne voir que les gros écarts', JA, 26), 'stamp')
          + ring(cx, tel ? 500 : 400, tel ? 470 : 760, 70)
          + IN(tel ? 150 : 300, tel ? 480 : 420, k.ecarts, K(0, 0, tel ? 1.1 : 1.3, gant('cb', 2.2)), 'drop') + IN(tel ? 390 : 690, tel ? 530 : 440, k.ecarts + 0.3, gant('ca', 0.35), 'pop')
          + IN(tel ? 150 : 300, tel ? 260 : 190, k.ecarts + 0.4, chip('vu ✓', VE, 28), 'stamp') + IN(tel ? 380 : 690, tel ? 440 : 356, k.ecarts + 0.7, chip('pas vu', RG, 22), 'pop'))
        + V(k.franc - 0.3, null,
          ring(cx, tel ? 550 : 420, tel ? 470 : 820, 60)
          + IN(cx, tel ? 112 : 96, k.franc, chip('3. Le dire franchement', JA, 26), 'stamp')
          + IN(cx, tel ? 210 : 190, k.franc + 0.4, ecriteau(tel ? 420 : 560, tel ? 100 : 80, tel ? '« À ce prix,|je ne peux pas savoir »' : '« À ce prix, je ne peux pas savoir »', { s: 29 }), 'haut')
          + IN(tel ? 120 : 250, tel ? 480 : 378, k.franc, perso('juge', tel ? 170 : 200) + G(56, -130, AMB('sway', 8, 2, R(-6, -20, 60, 74, '#fff', `rx="8" ${ct(3)}`))), 'rise')
          + IN(tel ? 240 : 452, tel ? 300 : 494, k.vraie, chip('Une vraie réponse ✓', VE, tel ? 20 : 26), 'stamp')
          + IN(tel ? 340 : 700, tel ? 420 : 360, k.livrer, panneau(tel ? 230 : 280, 150, RG) + T(0, -34, '+3 points', { s: 30, f: '#fff3c0' }) + T(0, 4, 'sur 50 cas', { s: 24 }) + T(0, 52, 'Livrer ? NON', { s: 28, f: '#ff8da3' }), 'stamp')),
    };
  };

  /* 11. La billetterie : vingt billets, un gagnant par hasard. */
  plans['Vingt tickets de loterie'] = ({ k, W, H, tel }) => {
    const cx = W / 2, col = 5, px = tel ? 90 : 120, py = tel ? 72 : 66, ox = cx - (col - 1) * px / 2, oy = tel ? 190 : 156;
    const ticket = (c, txt = '') => F('M-40-26H40V-9a9 9 0 0 0 0 18V26H-40V9a9 9 0 0 0 0-18Z', c, ct(3)) + (txt ? T(0, 9, txt, { s: 24, f: '#241040', w: 900 }) : L('M-22-6H22M-22 8H10', '#241040', 3, 'opacity=".45"'));
    const vingt = (id) => many(20, (i) => `<g data-id="${id}${i}" opacity="0">${ticket(CR)}</g>`);
    return {
      html: salle(W, H, tel ? 580 : 450, { graine: 59 })
        + V(0, k.un - 0.3,
          ring(cx, tel ? 520 : 400, tel ? 470 : 760, 60)
          + qui(tel ? 240 : 250, tel ? 590 : 456, tel ? 200 : 250, k.revenons, 'Albert', 'albert')
          + many(12, (i) => IN(tel ? 60 + (i % 4) * 120 : 430 + (i % 4) * 130, (tel ? 150 : 170) + Math.floor(i / 4) * (tel ? 70 : 80), 0.2 + i * 0.1, AMB('bob', 4, 2, R(-44, -26, 88, 52, CR, `rx="6" ${ct(3)}`) + T(0, 8, `n° ${i + 1}`, { s: 21, f: '#241040' }), i * 0.1), 'pop'))
          + IN(cx, tel ? 100 : 100, k.erreur, chip('Son erreur…', RG, 28), 'stamp'))
        + V(k.un - 0.3, k.versions - 0.3,
          IN(cx, tel ? 108 : 92, k.un, chip('Achète un ticket : perdu', VI, 24), 'pop', { z: k.vingt - 0.2 })
          + IN(cx, tel ? 320 : 270, k.un, K(0, 0, 2.2, ticket(CR)), 'pop', { z: k.vingt - 0.2 }) + IN(cx, tel ? 320 : 270, k.un + 1, ko(48), 'stamp', { z: k.vingt - 0.2 })
          + IN(cx, tel ? 108 : 92, k.vingt - 0.2, chip('Achètes-en vingt…', JA, 28), 'stamp')
          + many(20, (i) => IN(ox + (i % col) * px, oy + Math.floor(i / col) * py, k.vingt + i * 0.05, i === 13 ? `<g data-id="or">${ticket(OR, '★')}</g>` : ticket(CR), 'drop'))
          + IN(cx, tel ? 500 : 440, k.vingt + 1.4, chip('…tu as des chances d’en avoir un gagnant', VE, tel ? 19 : 22), 'pop', { z: k.meilleur })
          + IN(cx, tel ? 500 : 440, k.meilleur, chip('Ça ne le rend pas meilleur', RG, 26), 'stamp'))
        + V(k.versions - 0.3, k.parade - 0.3,
          IN(cx, tel ? 104 : 90, k.versions, chip('20 versions qui ne changent rien', VI, tel ? 20 : 24), 'pop', { z: k.nom - 0.2 })
          + many(20, (i) => IN(ox + (i % col) * px, oy + Math.floor(i / col) * py, k.versions + i * 0.05, `<g data-id="g${i}">${gant('ca', 0.52)}</g>`, 'pop'))
          + IN(ox + 2 * px, oy + 2 * py, k.chances + 0.8, AMB('pulse', 0.08, 0.8, C(0, 0, 40, 'none', `stroke="${JA}" stroke-width="5"`) + gant('co', 0.62)), 'stamp')
          + IN(cx, tel ? 500 : 428, k.chances, T(0, 0, '64 %', { s: 58, f: '#fff3c0', w: 900 }) + T(0, 30, 'de chances qu’au moins une semble différente', { s: 19, w: 600, max: tel ? 440 : 600 }), 'stamp')
          + IN(cx, tel ? 104 : 96, k.nom - 0.2, terme('Comparaisons multiples', 'à force d’essayer, on gagne', JA, tel ? 440 : 480), 'stamp'))
        + V(k.parade - 0.3, k.jours - 0.3,
          ring(cx, tel ? 500 : 390, tel ? 470 : 820, 66)
          + IN(cx, tel ? 112 : 96, k.parade, chip('La parade : repasser l’examen', JA, tel ? 22 : 28), 'stamp')
          + IN(tel ? 120 : 260, tel ? 400 : 330, k.parade + 0.3, G(0, -20, gant('co', 1.5)) + G(0, 96, chip('la gagnante, seule', OR, 20)), 'gauche')
          + IN(tel ? 350 : 520, tel ? 300 : 300, k.neufs, many(9, (i) => G((i % 3) * 16 - 16, -i * 9 + 40, R(-52, -12, 104, 22, CR, `rx="4" ${ct(2)}`))) + G(0, 80, chip('des cas neufs', VE, 20)), 'drop')
          + IN(tel ? 240 : 770, tel ? 612 : 270, k.annonces, chaines(240, 130) + panneau(250, 130, VE) + T(0, -24, '2e score', { s: 24, f: VE }) + T(0, 30, 'celui qu’on annonce', { s: 22, max: 226 }), 'pop'))
        + V(k.jours - 0.3, null,
          IN(cx, tel ? 112 : 96, k.jours, chip(tel ? 'Regarder tous les jours|jusqu’à ce que ça plaise ?' : 'Regarder tous les jours, jusqu’à ce que ça te plaise ?', VI, 22), 'pop')
          + ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'].map((j, i) => { const x = cx + (i - 2) * (tel ? 92 : 150), y = tel ? 280 : 270; return IN(x, y, k.jours + i * 0.35, R(tel ? -42 : -60, -50, tel ? 84 : 120, 100, CR, `rx="10" ${ct(3)}`) + R(tel ? -42 : -60, -50, tel ? 84 : 120, 26, '#c92450', `rx="10" ${ct(3)}`) + T(0, 24, j, { s: 28, f: '#241040' }), 'drop') + IN(x, y + 112, k.jours + i * 0.35 + 0.5, K(0, 0, tel ? 0.85 : 1.1, ticket(OR)), 'pop'); }).join('')
          + IN(cx, tel ? 500 : 466, k.ticket, chip('Un ticket de plus à chaque fois', RG, tel ? 22 : 28), 'stamp')),
      tick(t, $) {
        const or = $('or'); if (or) { const p = pr(t, k.vingt + 1.4, 0.5, E.back); or.setAttribute('transform', `scale(${n(1 + 0.25 * p)})`); }
        for (let i = 0; i < 20; i++) { const g = $('g' + i); if (g) { g.style.opacity = i === 12 ? 1 - pr(t, k.chances + 0.8, 0.2) : 1; g.setAttribute('transform', `rotate(${n(Math.sin(t * 2 + i) * 5)})`); } }
      },
    };
  };

  /* 12. L'entraînement contre l'ombre, deux tables au bord du ring, la salle en deux. */
  plans['Du labo au restaurant'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const boxeur = (c, s, h) => G(0, 0, perso('robot', h)) + G(-h * 0.36, -h * 0.42, gant(c, s)) + G(h * 0.36, -h * 0.42, `<g transform="scale(-1 1)">${gant(c, s)}</g>`);
    const table = (x, y, c, mal) => G(x, y, R(-70, -8, 140, 14, U('bois'), `rx="6" ${ct(3)}`) + R(-8, 6, 16, 62, U('bois'), ct(3)) + G(0, -12, gateau(c, 0.75)));
    const canari = EL(0, 0, 24, 19, '#ffd93d', ct(3)) + C(16, -17, 13, '#ffd93d', ct(3)) + F('M27-20l14 5-14 6z', '#ff8a3d', ct(2)) + C(20, -20, 2.5, O) + F('M-20-2l-20-8 4 16z', '#f0b820', ct(2.5)) + L('M-6 18v10M8 18v10', '#c97a1c', 3);
    const siege = (x, y, c, a) => IN(x, y, a, tete(c, tel ? 0.9 : 1), 'pop');
    return {
      html: salle(W, H, tel ? 560 : 420, { graine: 61 })
        + V(0, k.abord - 0.3,
          IN(cx, tel ? 120 : 100, 0, ecriteau(tel ? 340 : 420, 66, 'Bon en cuisine…', { nu: 1, s: 30 }), 'drop', { z: k.salle })
          + IN(cx, tel ? 120 : 100, k.salle, ecriteau(tel ? 420 : 560, 66, 'Et avec de vrais clients ?', { nu: 1, s: 30 }), 'drop')
          + IN(tel ? 160 : 270, tel ? 470 : 400, 0.1, perso('chef', tel ? 180 : 230) + G(80, -60, gateau('cb', 0.9)), 'rise')
          + many(6, (i) => IN((tel ? 300 : 560) + (i % 3) * (tel ? 66 : 100), (tel ? 390 : 300) + Math.floor(i / 3) * (tel ? 110 : 110), k.salle + i * 0.15, perso(['client', 'employe', 'expert', 'leon', 'client', 'virginie'][i], tel ? 92 : 104), 'pop'))
          + IN(cx, tel ? 620 : 494, k.doucement, chip('On y va doucement', JA, 30), 'stamp'))
        + V(k.abord - 0.3, k.tables - 0.4,
          ring(cx, tel ? 500 : 380, tel ? 470 : 820, 80)
          + IN(cx, tel ? 104 : 90, k.abord, chip('Préparé à côté, sans le servir', VI, tel ? 22 : 24), 'pop', { z: k.shadow - 0.2 })
          + IN(cx, tel ? 118 : 100, k.shadow - 0.2, terme('Shadow mode', 'préparé, pas servi', VI, tel ? 340 : 380), 'stamp')
          + IN(tel ? 340 : 660, tel ? 506 : 430, k.abord, `<g opacity=".55" transform="scale(1.06)"><g style="filter:brightness(0)">${boxeur('cb', 0.7, tel ? 170 : 220)}</g></g>`, 'fade')
          + IN(tel ? 140 : 300, tel ? 506 : 430, k.abord + 0.3, AMB('bob', 8, 0.8, boxeur('cb', tel ? 0.75 : 0.9, tel ? 160 : 210)) + G(0, 18, chip('la nouvelle', RG, 20)), 'gauche')
          + IN(tel ? 360 : 820, tel ? 280 : 230, k.shadow, chip('aucun coup ne porte', VI, 19), 'pop', { z: k.attention })
          + IN(cx, tel ? 210 : 190, k.attention, chip(tel ? 'Elle peut rembourser ?|Simule !' : 'Elle peut rembourser ? Simule !', JA, 26), 'stamp', { z: k.double })
          + IN(cx, tel ? 210 : 190, k.double, chip(tel ? 'Sinon : le client est|remboursé deux fois' : 'Sinon : deux remboursements pour le client', RG, 24), 'stamp')
          + IN(tel ? 240 : 480, tel ? 360 : 300, k.double, many(2, (i) => G(-42 + i * 84, 0, AMB('bob', 10, 1, piece(34), i * 0.4))), 'drop'))
        + V(k.tables - 0.4, k.moitie - 0.4,
          ring(cx, tel ? 550 : 410, tel ? 470 : 820, 60)
          + IN(cx, tel ? 104 : 96, k.tables - 0.3, chip('Servi à deux tables', JA, 26), 'pop', { z: k.canary - 0.2 })
          + IN(cx, tel ? 118 : 104, k.canary - 0.2, terme('Canary', 'quelques clients d’abord', JA, tel ? 340 : 380), 'stamp')
          + IN(0, 0, k.tables - 0.4, table(tel ? 120 : 290, tel ? 400 : 330, 'cb') + table(tel ? 360 : 670, tel ? 400 : 330, 'cb'), 'fade')
          + [0, 1].map((i) => qui(tel ? 120 + i * 240 : 140 + i * 680, tel ? 580 : 440, tel ? 120 : 190, k.tables + i * 0.2, 'Client', i ? 'employe' : 'client')).join('')
          + IN(tel ? 360 : 670, tel ? 250 : 240, k.malade, chip('malade ?|on arrête', RG, 24), 'stamp')
          + IN(tel ? 120 : 290, tel ? 268 : 244, k.canary, AMB('bob', 8, 1.2, canari), 'pop')
          + IN(cx, tel ? 670 : 508, k.pannes, chip(tel ? 'Trouve les pannes,|pas les petits progrès' : 'Il trouve les pannes, pas les petits progrès', VI, 22), 'rise'))
        + V(k.moitie - 0.4, null,
          IN(cx, tel ? 104 : 90, k.moitie, chip('La moitié de la salle chacun', JA, 24), 'pop', { z: k.ab })
          + many(2, (s) => { const x0 = s ? (tel ? 268 : 540) : (tel ? 40 : 90), col = tel ? 5 : 8; return R(x0 - 26, tel ? 240 : 190, (col - 1) * (tel ? 43 : 47) + 52, tel ? 300 : 206, s ? '#c92450' : '#2a62d0', 'rx="18" opacity=".22"') + many(col * (tel ? 6 : 4), (i) => siege(x0 + (i % col) * (tel ? 43 : 47), (tel ? 272 : 226) + Math.floor(i / col) * (tel ? 48 : 46), s ? '#ff7088' : BL, k.moitie + (i % col) * 0.08 + s * 0.4)); })
          + IN(tel ? 126 : 255, tel ? 200 : 158, k.moitie, chip('A : l’ancien', BL, 22), 'pop') + IN(tel ? 354 : 705, tel ? 200 : 158, k.moitie + 0.6, chip('B : le nouveau', RG, 22), 'pop')
          + IN(cx, tel ? 112 : 96, k.ab, chip('A/B test', JA, 36), 'stamp')
          + IN(cx, tel ? 626 : 452, k.mesure, sonnette(1) + ondes() + G(0, 54, chip('Lui, il mesure', VE, 24)), 'pop')),
    };
  };

  /* 13. La salle coupée en deux : trois pièges, puis le comptage. */
  plans['Partager la salle'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const jours = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
    const courbe = tel ? 'M60 500C100 390 130 380 180 440S300 510 420 506' : 'M180 430C260 250 320 250 420 340S620 420 780 412';
    return {
      html: salle(W, H, tel ? 580 : 450, { graine: 67 })
        + V(0, k.personne - 0.4,
          ring(cx, tel ? 500 : 390, tel ? 470 : 820, 70)
          + IN(cx, tel ? 130 : 110, 0, ecriteau(tel ? 340 : 440, 70, 'Partager la salle…', { nu: 1, s: 32 }), 'drop')
          + many(2, (s) => many(3, (i) => IN((s ? cx + (tel ? 50 : 90) : cx - (tel ? 190 : 310)) + i * (tel ? 70 : 110), tel ? 470 : 380, 0.2 + i * 0.15 + s * 0.1, perso(['client', 'employe', 'leon', 'expert', 'virginie', 'chef'][i + s * 3], tel ? 96 : 130) + G(0, 14, chip(s ? 'B' : 'A', s ? RG : BL, 20)), 'rise'))) + L(`M${cx} ${tel ? 240 : 190}V${tel ? 550 : 430}`, JA, 6, 'stroke-dasharray="14 12"')
          + IN(cx, tel ? 220 : 180, k.pieges, chip('Trois pièges', RG, 32), 'stamp'))
        + V(k.personne - 0.4, k.semaine - 0.4,
          ring(cx, tel ? 550 : 420, tel ? 470 : 820, 60)
          + IN(cx, tel ? 112 : 96, k.personne, chip(tel ? '1. Tirer au sort|par personne' : '1. Tirer au sort par personne, pas par question', JA, 24), 'stamp')
          + qui(tel ? 130 : 260, tel ? 590 : 450, tel ? 180 : 220, k.personne - 0.3, 'Un client', 'client')
          + [0, 1, 2].map((i) => IN(tel ? 330 : 590, (tel ? 250 : 200) + i * (tel ? 90 : 78), k.personne + 1 + i * 0.9, `<g data-id="m${i}">${panneau(tel ? 250 : 320, 62, BL)}${T(0, 9, `réponse ${i + 1} : ${i === 1 ? '…' : 'assistant A'}`, { s: 22, p: `data-id="t${i}"` })}</g>`, 'droite')).join('')
          + IN(cx, tel ? 678 : 506, k.milieu, chip('Sinon : il change d’assistant en pleine conversation', RG, tel ? 17.6 : 22), 'stamp'))
        + V(k.semaine - 0.4, k.tetes - 0.4,
          IN(cx, tel ? 112 : 96, k.semaine, chip('2. Au moins une semaine entière', JA, tel ? 22 : 26), 'stamp')
          + jours.map((j, i) => IN(cx + (i - 3) * (tel ? 64 : 104), tel ? 220 : 190, k.semaine + i * 0.14, `<g data-id="j${i}">${R(tel ? -29 : -44, -38, tel ? 58 : 88, 76, CR, `rx="8" ${ct(3)}`)}${R(tel ? -29 : -44, -38, tel ? 58 : 88, 20, i === 6 || i === 1 ? '#c92450' : '#2a62d0', `rx="8" ${ct(3)}`)}${T(0, 20, j, { s: 22, f: '#241040' })}</g>`, 'drop')).join('')
          + IN(cx, tel ? 296 : 268, k.dimanche, chip('dimanche ≠ mardi', VI, 24), 'pop', { z: k.nouveaute })
          + V(k.dimanche, k.nouveaute - 0.3, many(5, (i) => G(cx + (i - 2) * (tel ? 88 : 150), tel ? 500 : 420, perso(['client', 'employe', 'leon', 'expert', 'chef'][i], tel ? 100 : 130))))
          + IN(0, 0, k.nouveaute - 0.2, L(tel ? 'M60 340V530H430' : 'M170 280V450H800', CR, 4) + DRAW(courbe, JA, 8, k.nouveaute, k.retombe - k.nouveaute + 1) + T(tel ? 250 : 480, tel ? 560 : 480, 'clics sur la nouveauté', { s: 22, f: VI }), 'fade')
          + IN(tel ? 240 : 400, tel ? 360 : 292, k.nouveaute, chip('tout le monde clique !', JA, 22), 'pop') + IN(tel ? 340 : 720, tel ? 460 : 368, k.retombe, chip('…puis ça retombe', RG, 22), 'stamp'))
        + V(k.tetes - 0.4, null,
          IN(cx, tel ? 112 : 96, k.tetes, chip('3. Compter les têtes', JA, 28), 'stamp')
          + IN(cx, tel ? 320 : 280, k.tetes, F('M-30 150L0 10L30 150Z', U('or'), ct(3)) + `<g data-id="fleau">${R(tel ? -190 : -290, -6, tel ? 380 : 580, 14, U('met'), `rx="7" ${ct(3)}`)}${[-1, 1].map((s) => G(s * (tel ? 134 : 230), -6, panneau(tel ? 130 : 180, 110, s < 0 ? BL : RG) + T(0, 20, '50', { s: 54, f: '#fff3c0', w: 900, p: `data-id="n${s < 0 ? 'a' : 'b'}"` }), `transform="translate(${s * (tel ? 134 : 230)} -66)"`).replace(/^<g transform="translate\([^)]*\)" /, '<g ')).join('')}</g>` + C(0, 0, 12, U('or'), ct(3)), 'pop')
          + IN(cx, tel ? 160 : 150, k.moitie, chip('voulu : 50 / 50', VE, 22), 'pop', { z: k.ratio }) + IN(cx, tel ? 160 : 150, k.ratio, chip('trouvé : 53 / 47, sur beaucoup de monde', RG, tel ? 19 : 22), 'stamp')
          + IN(cx, tel ? 570 : 466, k.casse, neon(0, 0, 'Tirage cassé', tel ? 48 : 54, RG), 'stamp')
          + IN(cx, tel ? 636 : 512, k.pourquoi - 1.4, chip(tel ? 'Ne lis rien avant|de savoir pourquoi' : 'Ne lis rien avant d’avoir trouvé pourquoi', VI, 22), 'rise')),
      tick(t, $) {
        const mauvais = t >= k.milieu, x = $('t1'); if (x) { x.textContent = mauvais ? 'réponse 2 : assistant B !' : 'réponse 2 : assistant A'; x.setAttribute('fill', mauvais ? '#ff8da3' : '#fff'); }
        for (const i of [1, 6]) $('j' + i)?.setAttribute('transform', `scale(${n(1 + 0.22 * pr(t, k.dimanche, 0.4, E.back) * (1 - pr(t, k.nouveaute, 0.4)))})`);
        const p = pr(t, k.ratio, 0.7, E.back), a = $('na'), b = $('nb'); if (a && b) { a.textContent = t >= k.ratio ? '53' : '50'; b.textContent = t >= k.ratio ? '47' : '50'; }
        $('fleau')?.setAttribute('transform', `rotate(${n(-6 * p)})`);
      },
    };
  };

  /* 14. Le plateau : les petits fours de A et de B mélangés. */
  plans['Le plateau mélangé'] = ({ k, W, H, tel }) => {
    const cx = W / 2, y = tel ? 400 : 330, pas = tel ? 106 : 160;
    const four = (c, l) => F('M-38 4q0-46 38-46t38 46z', U(c), ct(3)) + R(-40, 0, 80, 22, '#f2c078', `rx="6" ${ct(3)}`) + C(0, -46, 7, '#e83e5c', ct(2)) + C(0, -15, 17, CR, ct(2)) + T(0, -7, l, { s: 22, f: '#241040', w: 900 });
    const lettre = (c) => R(-80, -60, 160, 120, CR, `rx="8" ${ct(3.5)}`) + L('M-56-32H56M-56-10H56M-56 12H56M-56 34H10', c, 6);
    const pris = [0, 2];
    return {
      html: salle(W, H, tel ? 560 : 430, { graine: 71 }) + ring(cx, tel ? 540 : 420, tel ? 470 : 820, 60)
        + V(0, k.listes - 0.4,
          IN(cx, tel ? 112 : 96, k.moteurs - 0.8, chip('Deux moteurs de recherche', VI, 26), 'pop', { z: k.nom - 0.2 })
          + [[-1, 'ca', 'A', BL], [1, 'cb', 'B', RG]].map(([s, c, l, coul]) => IN(cx + s * (tel ? 118 : 230), tel ? 240 : 210, k.moteurs + (s > 0 ? 0.25 : 0), panneau(tel ? 190 : 220, 130, coul) + T(0, -30, `Moteur ${l}`, { s: 24, f: coul }) + R(-70, -6, 140, 40, '#fff', 'rx="20"') + C(-46, 14, 9, 'none', 'stroke="#241040" stroke-width="4"') + L('M-40 21l9 9', '#241040', 4), 'rise', { z: k.plateau - 0.3 })).join('')
          + IN(cx, tel ? 400 : 330, k.salle, chip(tel ? 'On ne partage pas|la salle' : 'Tu ne partages pas la salle', RG, 26), 'stamp', { z: k.plateau - 0.3 })
          + IN(cx, y + 24, k.plateau - 0.2, EL(0, 6, tel ? 226 : 340, 30, U('met'), ct(4)) + EL(0, 2, tel ? 206 : 316, 20, U('dome')), 'droite')
          + [0, 1, 2, 3].map((i) => IN(cx + (i - 1.5) * pas, y, k.four + i * 0.42, `<g data-id="f${i}">${K(0, -8, tel ? 1.15 : 1.5, four(i % 2 ? 'cb' : 'ca', i % 2 ? 'B' : 'A'))}</g>`, 'drop')).join('')
          + IN(tel ? 68 : 110, tel ? 640 : 490, k.regardes - 0.4, perso('client', tel ? 130 : 160), 'gauche') + IN(tel ? 412 : 850, tel ? 640 : 490, k.regardes - 0.2, perso('employe', tel ? 130 : 160), 'droite')
          + IN(cx, tel ? 230 : 190, k.regardes, chip('lesquels partent en premier ?', JA, 24), 'pop', { z: k.compare })
          + IN(cx, tel ? 230 : 190, k.compare, chip(tel ? 'Chacun compare les deux|sans le savoir' : 'Chaque client compare les deux sans le savoir', VI, 22), 'pop', { z: k.moins })
          + IN(cx, tel ? 230 : 190, k.moins, chip('beaucoup moins de monde', VE, 26), 'stamp')
          + IN(cx, tel ? 118 : 104, k.nom - 0.2, terme('Interleaving', 'deux listes mélangées', JA, tel ? 350 : 400), 'stamp')
          + IN(tel ? 170 : 330, tel ? 520 : 452, k.regardes + 1, chip('A : 2', BL, 28), 'stamp') + IN(tel ? 310 : 630, tel ? 520 : 452, k.regardes + 1.2, chip('B : 0', RG, 28), 'stamp'))
        + V(k.listes - 0.4, null,
          IN(cx, tel ? 112 : 96, k.listes, chip('Seulement pour des listes', JA, 28), 'stamp')
          + IN(cx, tel ? 250 : 240, k.listes, many(4, (i) => G(0, -60 + i * 40, R(-130, -16, 260, 32, i % 2 ? '#c92450' : '#2a62d0', `rx="8" ${ct(2.5)}`) + T(0, 7, i % 2 ? 'résultat de B' : 'résultat de A', { s: 20 }))) + G(176, -10, ok(28)), 'pop')
          + IN(tel ? 120 : 360, tel ? 470 : 426, k.lettres, `<g transform="rotate(-6)">${lettre(BL)}</g>`, 'gauche') + IN(tel ? 360 : 600, tel ? 470 : 426, k.lettres, `<g transform="rotate(6)">${lettre(RG)}</g>`, 'droite')
          + IN(cx, tel ? 470 : 426, k.lettres + 0.5, ko(38), 'stamp')),
      tick(t, $) { pris.forEach((i, j) => { const g = $('f' + i); if (!g) return; const p = pr(t, k.regardes + j * 0.8, 1, E.io), s = i ? 1 : -1; g.setAttribute('transform', `translate(${n(s * p * (tel ? 30 : 90))} ${n(-Math.sin(p * Math.PI) * 80 + p * (tel ? 130 : 80))})`); g.style.opacity = 1 - pr(t, k.regardes + j * 0.8 + 0.9, 0.3); }); },
    };
  };

  /* 15. Deux paniers : le hasard et les plaintes. */
  plans['Écouter la salle'] = ({ k, W, H, tel }) => {
    const cx = W / 2, xa = tel ? 124 : 270, xb = tel ? 356 : 690, y = tel ? 500 : 390;
    const h = des(83), col = tel ? 20 : 50;
    const salle_ = many(100, (i) => G(cx + ((i % col) - (col - 1) / 2) * (tel ? 22 : 17), (tel ? 150 : 150) + Math.floor(i / col) * (tel ? 30 : 34), tete(i === 42 ? '#7ee0a4' : '#6a5a98', 0.6)));
    const panier = (c) => F('M-94-40H94L74 60H-74Z', U('bois'), ct(4)) + L('M-86-10H86M-80 24H80', '#6a3a1e', 4) + EL(0, -40, 94, 16, '#241040', `stroke="${c}" stroke-width="5"`);
    const papiers = (c, nb) => many(nb, (i) => G(-56 + (i % 5) * 28 + h() * 8, -48 - Math.floor(i / 5) * 16, R(-17, -12, 34, 24, c, `rx="3" ${ct(2)}`), `transform="rotate(${n(h() * 40 - 20)})"`));
    const pouce = F('M-26 0h14v40h-14zM-8 2L8-34q14-2 12 14l-4 14h22q10 2 6 12l-2 22q-4 8-12 8H-8Z', '#ffc83d', ct(3));
    return {
      html: salle(W, H, tel ? 580 : 450, { graine: 73 })
        + V(0, k.pouces - 0.6,
          IN(0, 0, k.interroger - 1.6, salle_, 'fade')
          + IN(cx, tel ? 104 : 88, k.interroger, chip(tel ? 'On ne peut pas|interroger tout le monde' : 'On ne peut pas interroger tout le monde', VI, 22), 'pop', { z: k.tas })
          + IN(cx, tel ? 104 : 88, k.tas, chip('Deux tas, jamais mélangés', JA, 28), 'stamp')
          + IN(xa, y, k.tas, panier(VE), 'gauche') + IN(xb, y, k.tas + 0.2, panier(RG), 'droite') + IN(cx, y - 10, k.tas + 0.6, L('M0-100V80', JA, 8, 'stroke-dasharray="14 12"'), 'fade')
          + IN(xa, y, k.hasard, papiers(CR, 10), 'drop') + IN(xa, y + 92, k.hasard, chip('au hasard', VE, 24), 'pop')
          + IN(xa, y - 150, k.cent, chip('1 demande sur 100', VE, tel ? 20 : 22), 'pop', { z: k.vrai })
          + IN(xa, y - 150, k.vrai, chip(tel ? 'le vrai taux|d’erreur' : 'le vrai taux d’erreur ✓', VE, 24), 'stamp')
          + IN(xb, y, k.plaintes, papiers('#ff98a6', 10), 'drop') + IN(xb, y + 92, k.plaintes, chip('les plaintes', RG, 24), 'pop')
          + IN(xb, y - 150, k.trouver, chip(tel ? 'trouver les|problèmes' : 'trouver les problèmes', JA, 22), 'pop', { z: k.taux })
          + IN(xb, y - 150, k.taux, chip(tel ? 'un taux ici ?|tout va mal !' : 'un taux ici ? « tout va mal »', RG, 22), 'stamp'))
        + V(k.pouces - 0.6, null,
          ring(cx, tel ? 550 : 420, tel ? 470 : 820, 60)
          + IN(cx, tel ? 112 : 96, k.pouces - 0.4, chip('Pas seulement les pouces levés', JA, tel ? 22 : 26), 'stamp')
          + IN(tel ? 90 : 170, tel ? 220 : 230, k.pouces, AMB('bob', 6, 1.5, K(0, 0, 1.4, pouce)), 'pop')
          + qui(tel ? 100 : 320, tel ? 590 : 450, tel ? 170 : 220, k.reecrit - 0.6, 'Un client', 'client')
          + [0, 1, 2].map((i) => IN(tel ? 320 : 600, (tel ? 200 : 170) + i * 66, k.reecrit + i * 0.5, panneau(tel ? 270 : 320, 54, VI) + T(0, 8, ['ma question…', 'ma question, autrement…', 'ma question, encore !'][i], { s: 21, max: tel ? 250 : 300 }), 'droite')).join('')
          + IN(tel ? 330 : 600, tel ? 430 : 390, k.rouvre, F('M-70-34v-16q0-8 8-8h42l12 14z', '#c9892a', ct(3)) + R(-70, -40, 140, 90, '#e4a93a', `rx="8" ${ct(3.5)}`) + T(0, 16, 'rouvert', { s: 26, f: '#4a2414' }), 'stamp')
          + IN(cx, tel ? 672 : 506, k.repondu, chip('Il t’a répondu', RG, 30), 'stamp')),
    };
  };

  /* 16. Deux tableaux qui se contredisent, puis le prix d'un problème résolu. */
  plans['Le bon compteur'] = ({ k, W, H, tel }) => {
    const cx = W / 2, xa = tel ? 124 : 270, xb = tel ? 356 : 690;
    const fleche = (s, c) => F(s > 0 ? 'M0-48L36 0H14V48H-14V0H-36Z' : 'M0 48L36 0H14V-48H-14V0H-36Z', c, ct(4));
    const pile = (x, y, nb, c) => many(nb, (i) => G(x, y - i * 14, EL(0, 0, 34, 11, U('co'), ct(2.5))));
    return {
      html: salle(W, H, tel ? 580 : 440, { graine: 79 })
        + V(0, k.compte - 0.4,
          ring(cx, tel ? 550 : 420, tel ? 470 : 820, 60)
          + IN(cx, tel ? 112 : 96, k.deux, chip('Deux vérifications', JA, 30), 'stamp', { z: k.accord - 0.3 })
          + IN(cx, tel ? 112 : 96, k.accord - 0.3, chip('La cuisine et la salle sont d’accord ?', JA, tel ? 19 : 26), 'stamp')
          + IN(xa, tel ? 240 : 210, k.deux + 0.5, panneau(tel ? 200 : 260, 120, BL) + T(0, -18, 'Le test', { s: 26, f: BL }) + T(0, 32, 'en cuisine', { s: 22, w: 600 }), 'haut')
          + IN(xb, tel ? 240 : 210, k.deux + 0.7, panneau(tel ? 200 : 260, 120, RG) + T(0, -18, 'Les clients', { s: 26, f: RG }) + T(0, 32, 'en salle', { s: 22, w: 600 }), 'haut')
          + IN(xa, tel ? 360 : 340, k.monte, AMB('bob', 5, 1.3, fleche(1, VE)), 'rise') + IN(xa, tel ? 452 : 430, k.monte + 0.2, chip('+5 points', VE, 28), 'stamp')
          + IN(xb, tel ? 360 : 340, k.baissent, AMB('bob', 5, 1.3, fleche(-1, RG)), 'drop') + IN(xb, tel ? 452 : 430, k.baissent + 0.2, chip('−2 points', RG, 28), 'stamp')
          + IN(cx, tel ? 570 : 300, k.predit, chip(tel ? 'Ton test ne|prédit plus rien' : 'ton test ne prédit plus rien', RG, 22), 'stamp', { z: k.genre })
          + IN(cx, tel ? 570 : 300, k.genre, chip(tel ? 'Il lui manque un genre|de demande, sans doute' : 'il lui manque un genre de demande', VI, 20), 'pop'))
        + V(k.compte - 0.4, k.resolu - 0.4,
          IN(cx, tel ? 112 : 96, k.compte, chip('Comptes-tu la bonne chose ?', JA, tel ? 22 : 28), 'stamp')
          + IN(xa, tel ? 380 : 340, k.six - 0.2, pile(0, 0, 8, BL), 'drop', { d: 0.6 }) + IN(xb, tel ? 380 : 340, k.six, pile(0, 0, 6, RG), 'drop')
          + IN(xa, tel ? 440 : 392, k.huit, chip('ancienne : 8 ¢', BL, 22), 'pop') + IN(xb, tel ? 440 : 392, k.six, chip('nouvelle : 6 ¢', RG, 22), 'pop')
          + T(cx, tel ? 492 : 440, 'par conversation', { s: 20, f: VI })
          + IN(xb, tel ? 206 : 180, k.moins, chip('Moins cher !', VE, 28), 'stamp', { z: k.reviennent })
          + IN(xb, tel ? 206 : 180, k.reviennent, chip(tel ? 'mais ils reviennent|2 fois plus' : 'mais les clients reviennent 2 fois plus', RG, 20), 'stamp')
          + many(2, (i) => IN(xb - 44 + i * 88, tel ? 640 : 510, k.reviennent + i * 0.3, perso('client', tel ? 110 : 88), 'rise')))
        + V(k.resolu - 0.4, null,
          IN(cx, tel ? 112 : 96, k.resolu, chip('Prix d’un problème résolu', JA, tel ? 24 : 30), 'stamp')
          + IN(xa, tel ? 300 : 280, k.resolu + 0.4, score('ancienne', '', BL, tel ? 210 : 260) + T(0, 32, '0,096 $', { s: tel ? 44 : 54, f: '#fff3c0', w: 900 }), 'haut')
          + IN(xb, tel ? 300 : 280, k.resolu + 1.8, score('nouvelle', '', RG, tel ? 210 : 260) + T(0, 32, '0,144 $', { s: tel ? 44 : 54, f: '#ff9db0', w: 900 }), 'haut')
          + ring(cx, tel ? 540 : 420, tel ? 470 : 820, 60, { sans: 1 })
          + IN(xa, tel ? 520 : 416, k.resolu + 0.6, gant('ca', 1.1), 'drop') + IN(xb, tel ? 520 : 416, k.resolu + 2, gant('cb', 1.1), 'drop')
          + IN(cx, tel ? 650 : 506, k.vrai - 1, chip('C’est ça, le vrai prix', RG, 30), 'stamp')),
    };
  };

  /* 17. Les cordes du ring : les guardrails. */
  plans['Les barrières écrites d\'avance'] = ({ k, W, H, tel }) => {
    const cx = W / 2, y = tel ? 520 : 420;
    const jauge = (x, yy, titre, id, a) => IN(x, yy, a, C(0, 0, 56, U('pan'), `stroke="${OR}" stroke-width="5"`) + L('M-40 14A42 42 0 0 1 18-38', VE, 8) + L('M18-38A42 42 0 0 1 40 14', '#ff4d6a', 8) + `<g data-id="${id}">${L('M0 0V-40', CR, 6)}</g>` + C(0, 0, 8, U('or'), ct(2)) + G(0, 84, chip(titre, RG, 20)), 'pop', { z: k.coupe - 0.2 });
    return {
      html: salle(W, H, tel ? 560 : 430, { graine: 89 })
        + V(0, k.ambigu - 0.4,
          ring(cx, y, tel ? 440 : 760, tel ? 90 : 70)
          + many(3, (i) => DRAW(`M${cx - (tel ? 184 : 318)} ${y - 88 + i * 26}H${cx + (tel ? 184 : 318)}`, OR, 7, k.barrieres + i * 0.25, 0.8))
          + IN(cx, tel ? 112 : 96, k.barrieres - 0.6, chip('Les barrières', JA, 30), 'pop', { z: k.nom - 0.2 })
          + IN(cx, tel ? 190 : 170, k.avant, chip('écrites avant de commencer', VI, 22), 'pop', { z: k.nom - 0.2 })
          + IN(cx, tel ? 120 : 110, k.nom - 0.2, terme('Guardrails', 'les limites fixées d’avance', JA, tel ? 360 : 400), 'stamp')
          + jauge(cx - (tel ? 150 : 230), tel ? 250 : 240, tel ? 'erreurs' : 'trop d’erreurs', 'j0', k.trop) + jauge(cx, tel ? 250 : 240, 'trop lent', 'j1', k.lent) + jauge(cx + (tel ? 150 : 230), tel ? 250 : 240, 'trop cher', 'j2', k.cher)
          + IN(cx, y + 30, 0.2, `<g data-id="neuve">${perso('robot', tel ? 130 : 150)}${G(-52, -60, gant('cb', 0.6))}${G(52, -60, gant('cb', 0.6))}</g>`, 'rise')
          + IN(tel ? 70 : 110, tel ? 668 : 490, k.coupe, perso('juge', tel ? 130 : 170), 'gauche')
          + IN(cx, tel ? 250 : 220, k.coupe, sonnette(1.4) + ondes() + G(0, 66, chip('elle se coupe toute seule', RG, 22)), 'stamp')
          + IN(cx + (tel ? 40 : 0), tel ? 680 : 522, k.retour, chip('tout le monde revient à l’ancienne', BL, tel ? 19 : 22), 'rise'))
        + V(k.ambigu - 0.4, k.critere - 0.5,
          IN(cx, tel ? 112 : 96, k.ambigu, chip('Et quand c’est ambigu ?', VI, 28), 'stamp')
          + IN(tel ? 124 : 270, tel ? 300 : 280, k.contents, panneau(tel ? 210 : 300, 220, VE) + T(0, -66, 'Clients', { s: 26, f: VE }) + G(0, 10, C(0, 0, 48, '#ffd93d', ct(4)) + C(-16, -12, 6, O) + C(16, -12, 6, O) + L('M-24 12q24 28 48 0', O, 7)) + T(0, 90, 'plus contents', { s: 22 }), 'gauche')
          + IN(tel ? 356 : 690, tel ? 300 : 280, k.justes, panneau(tel ? 210 : 300, 220, RG) + T(0, -66, 'Réponses', { s: 26, f: RG }) + G(0, 10, ko(46)) + T(0, 90, 'moins justes', { s: 22 }), 'droite')
          + IN(cx, tel ? 490 : 440, k.livre, neon(0, 0, 'On ne livre pas', tel ? 44 : 52, RG), 'stamp')
          + IN(cx, tel ? 580 : 506, k.plait, chip(tel ? 'Faux et agréable : plaît,|puis coûte cher' : 'Une réponse fausse et agréable plaît, puis coûte cher', JA, 22), 'pop'))
        + V(k.critere - 0.5, null,
          ring(cx, tel ? 550 : 420, tel ? 470 : 820, 60)
          + IN(cx, tel ? 280 : 240, k.critere - 0.4, chaines(tel ? 380 : 480, 230) + panneau(tel ? 380 : 480, 230, OR, '#241040') + T(0, -64, 'Critères', { s: 32, f: JA }) + T(0, -14, 'erreurs · lenteur · coût', { s: 23 }) + G(0, 62, R(-28, -8, 56, 44, U('co'), `rx="8" ${ct(3.5)}`) + L('M-17-8v-14a17 17 0 0 1 34 0v14', CR, 9) + C(0, 13, 6, O)), 'haut')
          + IN(cx, tel ? 476 : 412, k.critere, chip(tel ? 'Jamais changés après|avoir vu les chiffres' : 'Jamais changés après avoir vu les chiffres', RG, 24), 'stamp')),
      tick(t, $) {
        [k.trop, k.lent, k.cher].forEach((a, i) => $('j' + i)?.setAttribute('transform', `rotate(${n(lerp(-70, 66, pr(t, a + 0.3, 0.8, E.back)) + Math.sin(t * 9 + i) * 3)})`));
        const r = $('neuve'); if (r) { const p = pr(t, k.coupe + 0.3, 0.8, E.in); r.setAttribute('transform', `translate(${n(p * (tel ? 300 : 520))} ${n(-Math.sin(p * Math.PI) * 90)}) rotate(${n(p * 40)})`); r.style.opacity = 1 - p; }
      },
    };
  };

  /* 18. Trois choix, trois cartons de combat. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.options).options, rw = tel ? 444 : 720, cx = W / 2;
    const ry = (i) => (tel ? 356 + i * 104 : 262 + i * 86);
    const textes = [['Livrer ce soir'], ['Refaire 10 fois les 50 cas'], tel ? ['Ancien contre gagnant,|cas neufs'] : ['Ancien contre gagnant, cas neufs']];
    const rangee = (it, i) => IN(cx, ry(i), it.a, `<g data-id="o${i}">${panneau(rw, tel ? 90 : 72, [BL, RG, VI][i])}${G(-rw / 2 + 40, 0, gant(['ca', 'cb', 'co'][i], 0.52, { t: String(i + 1) }))}${T(10, tel && i === 2 ? -6 : 10, textes[i][0], { s: tel ? 24 : 28, max: rw - 150 })}</g>`, 'gauche') + (it.on != null ? IN(cx + rw / 2 - 34, ry(i), it.on, ok(26), 'stamp') : '') + (it.mal != null ? IN(cx + rw / 2 - 34, ry(i), it.mal + i * 0.15, ko(22), 'stamp') : '');
    return {
      html: salle(W, H, tel ? 560 : 440, { graine: 97 })
        + V(0, k.bruit - 0.6,
          IN(cx, tel ? 100 : 86, k.toi - 0.2, neon(0, 10, 'À toi', tel ? 46 : 48, JA), 'stamp')
          + IN(cx, tel ? 198 : 164, k.equipe, panneau(tel ? 444 : 620, tel ? 110 : 86) + T(0, tel ? -8 : -6, tel ? '8 prompts, 50 cas' : '8 prompts, 50 cas. Le meilleur : +6 points', { s: tel ? 28 : 28, max: tel ? 420 : 590 }) + T(0, tel ? 32 : 28, 'le chef veut livrer ce soir', { s: 21, w: 600, f: '#ecdcf5' }), 'haut')
          + (tel ? IN(cx, 281, k.six, chip('Le meilleur : +6 points', RG, 22), 'stamp') : '')
          + items.map(rangee).join('')
          + IN(tel ? 380 : 900, tel ? 690 : 500, k.chef, perso('chef', tel ? 90 : 130), 'droite', { z: k.bonne }))
        + V(k.bruit - 0.6, null,
          IN(cx, tel ? 106 : 92, k.bruit - 0.5, chip('C’est la 3', VE, 30), 'stamp')
          + V(0, k.refaire - 0.3,
            IN(cx, tel ? 270 : 230, k.bruit - 0.4, ecriteau(tel ? 420 : 560, 100, tel ? '+6 points sur 50 cas :|dans le bruit' : '+6 points sur 50 cas : dans le bruit', { s: 30, c: RG }), 'haut')
            + IN(tel ? 40 : 100, tel ? 370 : 320, k.bruit - 0.2, DRAW(`M0 0l${many(20, (i) => `l${tel ? 20 : 38} ${i % 2 ? -(20 + (i * 7) % 30) : 20 + (i * 11) % 30} `).replace(/^l/, '')}`.replace('M0 0l', 'M0 0l'), RG, 5, k.bruit - 0.2, 1.2), 'fade')
            + IN(cx, tel ? 500 : 420, k.chance, G(0, -20, gant('co', 1.4)) + G(0, 74, chip(tel ? 'le gagnant de 8 essais|a eu de la chance' : 'le gagnant de 8 essais a sûrement eu de la chance', JA, 22)), 'drop'))
          + V(k.refaire - 0.3, null,
            IN(cx, tel ? 200 : 170, k.refaire, chip('Refaire les mêmes 50 cas ?', VI, 26), 'pop')
            + IN(tel ? 120 : 270, tel ? 330 : 290, k.refaire + 0.3, many(50, (i) => C(-72 + (i % 10) * 16, -32 + Math.floor(i / 10) * 16, 6.5, VE)) + G(0, 82, chip(tel ? 'ces 50 : connus' : 'ces 50 : très connus', VE, 19)), 'pop')
            + IN(tel ? 360 : 690, tel ? 330 : 290, k.autres - 1, many(50, (i) => C(-72 + (i % 10) * 16, -32 + Math.floor(i / 10) * 16, 6.5, '#3a2a60', 'stroke="#8f80b4" stroke-width="1.5"')) + T(0, 16, '?', { s: 56, f: JA, w: 900 }) + G(0, 82, chip(tel ? 'les autres : non' : 'les autres : toujours pas', RG, 19)), 'pop'))),
    };
  };

  /* 19. À retenir. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const regles = [[k.memes, 'Les mêmes cas|pour les deux', BL, G(-22, 0, voyant(17, BL)) + G(22, 0, voyant(17, '#ff7088'))], [k.ecart, 'L’écart qui compte,|décidé avant', JA, R(-44, -16, 88, 32, U('or'), `rx="6" ${ct(3)}`) + L('M-28-16v14M-12-16v9M4-16v14M20-16v9M34-16v14', O, 3)], [k.hasard, 'Conclure seulement|au-delà du hasard', VE, K(0, 0, 0.7, sonnette(1.2))]];
    return {
      html: salle(W, H, tel ? 560 : 430, { graine: 101 })
        + V(0, k.regle - 0.3,
          ring(cx, tel ? 520 : 410, tel ? 470 : 820, 66)
          + IN(tel ? 120 : 270, tel ? 340 : 320, k.remet, G(0, -20, gant('ca', 1.5)) + G(0, 84, chip(tel ? 'l’ancienne|revient' : 'l’ancienne consigne revient', BL, 20)), 'gauche')
          + IN(tel ? 360 : 690, tel ? 340 : 320, k.seule, G(0, -20, gant('co', 1.5)) + G(0, 84, chip(tel ? 'la gagnante,|seule' : 'la gagnante, seule', OR, 20)), 'droite')
          + IN(cx, tel ? 150 : 140, k.neufs - 0.4, chaines(320, 110) + panneau(tel ? 340 : 400, 110, VE) + T(0, 20, '464 cas neufs', { s: 46, f: '#fff3c0', w: 900 }), 'haut')
          + qui(tel ? 240 : 480, tel ? 640 : 478, tel ? 150 : 180, k.remet, 'Albert', 'albert')
          + IN(cx, tel ? 244 : 222, k.saura, chip('Cette fois, il saura', VE, 26), 'stamp'))
        + V(k.regle - 0.3, null,
          IN(cx, tel ? 110 : 96, k.regle, neon(0, 8, 'Retiens', tel ? 46 : 52, JA), 'pop')
          + regles.map(([a, txt, c, ico], i) => { const x = tel ? cx : 180 + i * 300, y = tel ? 250 + i * 164 : 300, w = tel ? 420 : 276, h = tel ? 136 : 270; return IN(x, y, a, panneau(w, h, c) + G(tel ? -136 : 0, tel ? 0 : -44, ico) + T(tel ? 56 : 0, tel ? -6 : 60, txt, { s: 24, max: tel ? 260 : 252 }), 'rise'); }).join('')),
    };
  };

  /* 20. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    const titres = { evals: 'Concevoir un système|d’évaluation', 'juge-llm': 'Construire et calibrer|un LLM-as-judge', telemetrie: 'Télémétrie et|instrumentation' };
    return {
      html: salle(W, H, tel ? 620 : 470, { graine: 103 }) + IN(W / 2, tel ? 140 : 100, 0, neon(0, 12, 'Pour aller plus loin', tel ? 34 : 44, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 280 : 200) + i * (tel ? 136 : 104), x.a, `<a href="#/m/${x.vers}">${panneau(w, tel ? 114 : 88, [BL, RG, VI][i])}${G(-w / 2 + 44, 0, gant(['ca', 'cb', 'co'][i], 0.6))}${T(10, tel ? -24 : -12, x.quoi, { s: 19, w: 600, f: '#d9c4ee', max: w - 160 })}${T(10, tel ? 8 : 22, tel ? titres[x.vers] || x.titre : x.titre, { s: tel ? 22 : 26, max: w - 160 })}${T(w / 2 - 32, 12, '›', { s: 40, f: JA })}</a>`, 'gauche')).join(''),
    };
  };

  /* Un voile sous les titres des chapitres ; d'un plan à l'autre, un gant traverse et pousse la scène suivante. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="ex2-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#07040f" stop-opacity=".94"/><stop offset="1" stop-color="#07040f" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="66" fill="url(#ex2-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, k, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-120, W + 130, E.io(p)), c = k % 2 ? 'cb' : 'ca', cle = `${tel}${c}`;
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== cle) { g.dataset.f = cle; g.innerHTML = R(-12, 0, 12, H, '#e4a93a') + R(-40, 0, 28, H, '#e4a93a', 'opacity=".22"') + G(0, H * 0.6, `<g transform="rotate(90)">${gant(c, tel ? 1.7 : 2.1)}</g>`); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films.experiences = { defs, plans, dessus, passage, dur: 0.8 };
})();
