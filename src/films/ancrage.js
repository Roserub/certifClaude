/* « Ancrage, citations et diagnostic du retrieval », film « le port de nuit » : la lune, le quai de pierre, les pages clouées sur leurs pieux,
   les cordages et les bouées numérotées du décor de la leçon. L'idée qui revient : une phrase tient si un cordage l'amarre au passage ;
   encore faut-il que la page amarrée soit la bonne. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#anc-${id})`;
  const NU = '#0a1230', EN = '#10243c', CR = '#fff8e4', JA = '#ffd24a', RG = '#ff6f7d', VE = '#7ff0b8', BL = '#9fdcff', VI = '#c3b4ff';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="anc-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="anc-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#070b26', '#162552', '#2b4f86']) + lg('eau', ['#2a6a94', '#0d2a4c', '#06122a']) + lg('pierre', ['#46587a', '#1c2a46']) + lg('dalle', ['#7c94b0', '#4c6484']) + lg('bois', ['#a8784e', '#6a4028', '#2e1a12'], 1, 0) + lg('pap', ['#fff8e4', '#c9d8e0']) + lg('fer', ['#b4cadc', '#647e96', '#334a62'], 1, 0) + lg('rouge', ['#ff8a72', '#c92f44', '#701030']) + lg('vert', ['#7ff0b8', '#1f9a6a', '#0d4a3a']) + lg('laiton', ['#fff0b8', '#d9a440', '#7a4e12'])
    + halo('h-lune', '#fff1c4', 0.4) + halo('h-or', '#ffe9a8', 0.45) + halo('h-bl', '#8fd8ff', 0.3) + halo('h-rg', RG, 0.55) + halo('h-vt', '#9dffc8', 0.55);

  /* ---------- Le lieu et ses objets ---------- */
  const lueur = (x, y, rx, ry, c = 'or') => EL(x, y, rx, ry, U('h-' + c));
  const vagues = (x0, x1, y, c, e, o) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 60) d += 'q15-6 30 0t30 0'; return L(d, c, e, `opacity="${o}"`); };
  /* La nuit sur le port : le ciel, la lune, le phare, la mer, et le quai à partir de « sol ». */
  function port(W, H, sol, o = {}) {
    const h = des(o.g || 21), hz = o.hz ?? sol - 120;
    const etoiles = many(Math.round(W / 12), () => C(h() * W, 40 + h() * (hz - 70), 0.6 + h() * 1.5, '#fff', `opacity="${(0.25 + h() * 0.55).toFixed(2)}"`));
    const lx = W * (o.lune ?? 0.86), lune = lueur(lx, 112, 90, 90, 'lune') + C(lx, 112, 26, '#fff3dc') + C(lx - 8, 105, 6, '#e8dcc0') + C(lx + 9, 123, 4, '#e8dcc0');
    const px = W * (o.phare ?? 0.07), phare = G(px, hz + 4, `<g transform="translate(0 -112)">${AMB('sway', 12, 7, F('M0 0L230-34L230 40Z', '#fff1c4', 'opacity=".11"'))}</g>` + F('M-17 0L-11-100H11L17 0Z', '#dfe8f4', ct(2.5)) + R(-14, -68, 28, 18, '#c92f44') + R(-13, -34, 27, 16, '#c92f44') + R(-14, -118, 28, 18, JA, ct(2.5)) + F('M-18-118L0-134L18-118Z', '#701030', ct(2.5)) + AMB('pulse', 0.15, 2, lueur(0, -109, 34, 30)) + EL(0, 2, 40, 7, '#0a1426'));
    const mer = R(-10, hz, W + 20, sol - hz + 10, U('eau')) + L(`M0 ${hz}H${W}`, '#8fc4f0', 2, 'opacity=".5"') + many(Math.max(2, Math.floor((sol - hz) / 26)), (i) => AMB('drift', 12 + i * 5, 60, vagues(-90, W + 60, hz + 16 + i * 26, BL, 2.5, 0.28), i * 0.31)) + R(lx - 26, hz + 10, 52, 3, '#fff1c4', 'opacity=".4"') + R(lx - 16, hz + 24, 32, 3, '#fff1c4', 'opacity=".3"');
    const hq = des(57);
    let quai = R(-10, sol, W + 20, H - sol + 10, U('pierre')) + R(-10, sol - 6, W + 20, 14, U('dalle'), ct(2.5)) + L(`M0 ${sol - 3}H${W}`, '#e8f2fa', 2, 'opacity=".7"');
    for (let y = sol + 10, r = 0; y < H; y += 30, r++) { for (let x = -60 + (r % 2) * 44; x < W; x += 88) quai += R(x + 2, y + 2, 84, 27, '#8aa2c0', `rx="4" opacity="${(0.05 + hq() * 0.15).toFixed(2)}"`); quai += L(`M-10 ${y}H${W + 10}`, '#0a1426', 2.5); }
    return R(-10, -10, W + 20, hz + 20, U('ciel')) + etoiles + lune + mer + (o.phare === false ? '' : phare) + quai;
  }
  /* Un pieu de bois du quai, le pied en (0,0). */
  const pieu = (ht, l = 22) => EL(0, 0, l, 6, '#04101c', 'opacity=".5"') + R(-l / 2, -ht, l, ht, U('bois'), `rx="5" ${ct(2.5)}`) + EL(0, -ht + 4, l / 2, 5, '#c89a6a', ct(1.8)) + L(`M${-l / 2 + 1} ${-ht + 18}h${l - 2}M${-l / 2 + 1} ${-ht + 25}h${l - 2}`, '#d9c49a', 4);
  /* Un cordage de chanvre le long d'un chemin ; il se tend à l'heure a. */
  const corde = (d, e = 7, a) => (a == null ? L(d, O, e + 4) + L(d, '#c49c64', e) + L(d, '#6a4522', e, 'stroke-dasharray="2.5 7" stroke-linecap="butt"') : DRAW(d, O, e + 4, a, 0.6) + DRAW(d, '#d8b67e', e, a, 0.6));
  /* Le repère de citation. */
  const repere = (txt = '[1]', s = 22) => R(-s * 1.15, -s * 0.8, s * 2.3, s * 1.55, JA, `rx="7" ${ct(2.5)}`) + T(0, s * 0.35, txt, { s, f: EN, w: 900 });
  /* Une page clouée, centrée : titre, passage surligné (texte « txt »). */
  function page(l, h, o = {}) {
    let s = R(-l / 2 + 7, -h / 2 + 9, l, h, '#04101c', 'rx="6" opacity=".45"') + R(-l / 2 - 10, -h / 2 - 10, l + 20, h + 20, U('bois'), `rx="9" ${ct(3)}`) + R(-l / 2, -h / 2, l, h, o.fond || U('pap'), ct(2));
    if (o.titre) s += T(0, -h / 2 + 30, o.titre, { s: o.st || 20, f: '#2c4c78', w: 900, max: l - 24 });
    const y0 = -h / 2 + (o.titre ? 46 : 16);
    if (o.txt) { const q = String(o.txt).split('|').length, ss = o.s || 24, bh = q * ss * 1.2 + 16; s += many(2, (i) => L(`M${-l / 2 + 16} ${y0 + 4 + i * 14}h${(l - 32) * (i ? 0.7 : 1)}`, '#8a9db2', 5)); s += R(-l / 2 + 10, y0 + 30, l - 20, bh, o.sur || JA, 'rx="6"') + T(0, y0 + 30 + ss * 1.1, o.txt, { s: ss, f: EN, w: 800, max: l - 30 }); for (let y = y0 + 44 + bh; y < h / 2 - 10; y += 16) s += L(`M${-l / 2 + 16} ${y}h${(l - 32) * (0.6 + ((y * 7) % 37) / 100)}`, '#8a9db2', 5); }
    else for (let y = y0 + 6, i = 0; y < h / 2 - 8; y += 16, i++) s += (o.lignes && o.lignes.includes(i) ? R(-l / 2 + 10, y - 7, l - 20, 14, JA, 'rx="3"') : '') + L(`M${-l / 2 + 16} ${y}h${(l - 32) * (0.62 + ((i * 37) % 30) / 80)}`, '#8a9db2', 5);
    return s + [-1, 1].map((k) => C(k * (l / 2 - 4), -h / 2 - 2, 5, U('laiton'), ct(1.5))).join('');
  }
  /* Une page sur ses deux pieux, centrée en (0,0) : les pieux descendent de « bas ». */
  const poste = (l, h, bas, o = {}) => [-1, 1].map((k) => G(k * (l / 2 - 14), bas, pieu(bas + h / 2 - 10))).join('') + page(l, h, o);
  /* La plaque du port : bleu de nuit, liseré, deux rivets. */
  const carton = (txt, s = 22, c = BL, o = {}) => { const lignes = String(txt).split('|'), l = o.l || Math.max(...lignes.map((x) => x.length)) * s * 0.55 + 46, h = lignes.length * s * 1.18 + s * 0.8; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#04101c', 'rx="10" opacity=".45"') + R(-l / 2, -h / 2, l, h, o.fond || '#0c1a3a', `rx="10" stroke="${c}" stroke-width="3.5"`) + [-1, 1].map((k) => C(k * (l / 2 - 11), 0, 3.5, c)).join('') + T(0, -h / 2 + s * 1.32, txt, { s, f: o.f || '#fff', w: 800, max: l - 34 }); };
  /* La plaque d'un terme officiel. */
  const terme = (mot, sous, l) => { const q = String(sous).split('|').length, h = 66 + q * 24; return lueur(0, 0, l * 0.72, h) + R(-l / 2, -h / 2, l, h, '#0c1a3a', `rx="14" stroke="${U('laiton')}" stroke-width="7"`) + R(-l / 2 + 10, -h / 2 + 10, l - 20, h - 20, 'none', 'rx="8" stroke="#d9c49a" stroke-width="2" stroke-dasharray="3 6"') + [-1, 1].map((k) => [-1, 1].map((j) => C(k * (l / 2), j * (h / 2), 7, U('laiton'), ct(2))).join('')).join('') + T(0, -h / 2 + 49, mot, { s: 40, f: JA, w: 900, max: l - 40 }) + T(0, -h / 2 + 80, sous, { s: 20, w: 600, f: '#dcebff', max: l - 40 }); };
  /* Une bouée numérotée, le flotteur posé sur l'eau en (0,0). */
  const bouee = (num, c = 'fer') => F('M-22-46L-13-74H13L22-46Z', 'none', 'stroke="#c3d6ea" stroke-width="4.5"') + C(0, -80, 8, c === 'rouge' ? '#ffc2bc' : c === 'vert' ? '#c9ffe2' : '#dcebf6', ct(2)) + F('M-27-46H27L37 0H-37Z', U(c), ct(3)) + C(0, -23, 17, '#f6fbff', ct(2)) + T(0, -15, String(num), { s: 22, f: EN, w: 900 }) + F('M-43 0H43Q34 17 0 19Q-34 17-43 0Z', U(c), ct(3)) + vagues(-60, 60, 10, '#bfe8ff', 3, 0.8);
  /* Un colis ficelé, centré. */
  const colis = (s = 1) => K(0, 0, s, R(-34, -26, 68, 52, '#b9824e', `rx="5" ${ct(3.5)}`) + L('M0-26V26M-34 0H34', '#e9d2a4', 6) + C(0, 0, 13, JA, ct(2.5)) + T(0, 7, '★', { s: 19, f: EN }));
  const coffre = (l = 200) => EL(0, 4, l * 0.56, 10, '#04101c', 'opacity=".5"') + R(-l / 2, -74, l, 78, U('bois'), `rx="7" ${ct(3.5)}`) + [-0.3, 0.3].map((k) => R(k * l - 8, -74, 16, 78, U('fer'), ct(2))).join('') + R(-16, -60, 32, 30, U('laiton'), `rx="5" ${ct(2.5)}`) + C(0, -48, 5, EN);
  const loupe = (r = 34) => L(`M${r * 0.7} ${r * 0.7}L${r * 1.6} ${r * 1.6}`, O, r * 0.42) + L(`M${r * 0.75} ${r * 0.75}L${r * 1.55} ${r * 1.55}`, '#a8784e', r * 0.26) + C(0, 0, r, '#dffcff', `fill-opacity=".16" stroke="${O}" stroke-width="${r * 0.24}"`) + C(0, 0, r, 'none', `stroke="${U('laiton')}" stroke-width="${r * 0.15}"`);
  const qui = (x, y, h, a, role, nom, o = {}) => IN(x, y, a, EL(0, 0, h * 0.3, 10, '#04101c', 'opacity=".5"') + perso(role, h, o.o || {}) + (nom ? G(0, 8, plaque(nom, '', 19)) : ''), o.fx || 'rise', o.z == null ? {} : { z: o.z });
  const temps = (a, z, corps, d = 0.45) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La réponse amarrée à sa page : la page a trois ans. */
  plans['Faux, avec la preuve'] = ({ k, W, H, tel }) => {
    const sol = tel ? 610 : 456;
    const sx = tel ? 72 : 120, sy = tel ? 680 : 520, cx = tel ? 408 : 840, px = tel ? 240 : 480, py = tel ? 272 : 250, pw = tel ? 280 : 300;
    return {
      html: port(W, H, sol)
        + qui(sx, sy, tel ? 170 : 210, k.serveuse - 0.3, 'employe', 'La serveuse')
        + qui(cx, sy, tel ? 160 : 200, 0.2, 'robot', '')
        /* La page, au bout du cordage : le lien. */
        + temps(k.lien, k.question, G(px, py, poste(pw, tel ? 250 : 240, sol - py, { titre: 'Règlement', st: 24, txt: '25 jours|de congé', s: 30 })))
        + temps(k.lien, k.faux, corde(tel ? `M${cx - 30} ${sy - 110}C340 440 450 340 ${px + pw / 2 + 4} ${py + 40}` : `M${cx - 55} ${sy - 120}C700 400 730 260 ${px + pw / 2 + 4} ${py + 20}`, 7, k.lien) + G(tel ? 416 : 694, tel ? 398 : 302, repere()))
        + IN(tel ? 60 : 150, tel ? 486 : 258, k.demande, bulle(tel ? 'Combien de jours|de congé ?' : 'J’ai droit à combien|de jours de congé ?', BL, 'g', tel ? 20 : 22), 'pop', { z: k.lien })
        + IN(tel ? 420 : 810, tel ? 500 : 268, k.reponse, bulle(tel ? '25 jours.' : '25 jours.', JA, 'd', tel ? 30 : 36), 'pop', { z: k.faux })
        + IN(px + (tel ? 60 : 90), py + (tel ? 70 : 60), k.clique, F('M0 0L0 40L11 30L19 48L28 44L20 27L34 27Z', '#fff', ct(3)), 'droite', { d: 0.7, z: k.faux })
        + IN(px + pw / 2 - 6, py - (tel ? 110 : 104), k.dit, ok(28), 'stamp', { z: k.faux })
        + IN(px, py + 10, k.faux, AMB('pulse', 0.03, 0.9, carton('Et c’est faux', tel ? 36 : 44, RG, { fond: '#52102a' })), 'stamp', { z: k.ans })
        + IN(px - (tel ? 78 : 170), py - (tel ? 150 : 70), k.ans, carton('Page de 3 ans', tel ? 22 : 27, RG), 'stamp', { z: k.question })
        + temps(k.ans, k.question, R(px - pw / 2, py - (tel ? 125 : 120), pw, tel ? 250 : 240, '#a8702a', 'opacity=".26"'))
        + IN(tel ? 356 : 790, tel ? 150 : 150, k.today, carton('Aujourd’hui : 27', tel ? 24 : 32, VE), 'stamp', { z: k.question })
        + qui(tel ? 240 : 650, tel ? 690 : 524, tel ? 140 : 190, k.albert - 0.3, 'albert', '', { z: k.question })
        + IN(tel ? 250 : 660, tel ? 528 : 340, k.albert, bulle(tel ? 'Il a donné|sa source !' : 'Il a donné sa source, pourtant !', JA, 'g', tel ? 20 : 22), 'pop', { z: k.question })
        + IN(W / 2, tel ? 250 : 150, k.question, K(0, 0, 1, page(110, 130, { lignes: [2, 3] })) + G(52, -62, repere()), 'drop')
        + IN(W / 2, tel ? 440 : 262, k.question + 0.3, carton(tel ? 'Une source montrée…|et pourtant faux ?' : 'Une source montrée, et pourtant faux ?', tel ? 27 : 34, JA), 'stamp'),
    };
  };

  /* 2. Le journaliste, son témoin, et les deux questions. */
  plans['Le journaliste et son témoin'] = ({ k, W, H, tel }) => {
    const sol = tel ? 610 : 456, p1 = k.claude - 0.4, p2 = k.deux - 0.4, p3 = k.corrige - 0.4;
    const jx = tel ? 90 : 170, tx = tel ? 390 : 790, by = tel ? 680 : 522;
    const carnet = R(-(tel ? 95 : 130), -(tel ? 70 : 80), tel ? 190 : 260, tel ? 140 : 160, CR, `rx="8" ${ct(3.5)}`) + many(9, (i) => C(-(tel ? 80 : 112) + i * (tel ? 20 : 28), -(tel ? 70 : 80), 5, U('fer'), ct(1.5))) + many(4, (i) => DRAW(`M${-(tel ? 74 : 104)} ${-36 + i * 30}h${tel ? 148 : 208}`, '#2c4c78', 5, k.rien + i * 0.35, 0.5));
    const phrase = (y, txt) => R(-(tel ? 104 : 150), y - 24, tel ? 208 : 300, 48, CR, `rx="8" ${ct(3)}`) + T(0, y + 8, txt, { s: tel ? 20 : 23, f: EN });
    const ax = tel ? 120 : 240, dx = tel ? 370 : 700;
    return {
      html: port(W, H, sol, { lune: 0.9 })
        + temps(0, p1,
          qui(jx, by, tel ? 190 : 250, k.journaliste - 0.4, 'expert', 'Le journaliste')
          + qui(tx, by, tel ? 170 : 230, k.rien - 0.2, 'client', 'Le témoin')
          + IN(W / 2, tel ? 300 : 240, k.rien - 0.4, carnet, 'pop')
          + temps(k.rien, null, corde(tel ? `M250 372C260 450 330 420 ${tx - 30} ${by - 150}` : `M610 250C680 260 700 300 ${tx - 40} ${by - 180}`, 7, k.rien + 0.4))
          + IN(W / 2, tel ? 130 : 104, k.rien, carton('Rien sans un témoin', tel ? 24 : 28, JA), 'stamp'))
        + temps(p1, p2,
          qui(tel ? 66 : 110, by, tel ? 160 : 220, p1, 'robot', '')
          + G(tel ? 368 : 750, tel ? 290 : 250, poste(tel ? 180 : 250, tel ? 240 : 260, sol - (tel ? 290 : 250), { titre: 'Passage donné', lignes: [1, 2, 6, 7] }))
          + [0, 1].map((i) => { const y = (tel ? 250 : 200) + i * (tel ? 110 : 110), x = tel ? 130 : 330; return IN(x, y, k.phrase + i * 0.5, phrase(0, `Phrase ${i + 1}`), 'gauche') + temps(k.phrase + i * 0.5, null, corde(tel ? `M${x + 104} ${y}C260 ${y - 20} 260 ${y + 30} 280 ${240 + i * 80}` : `M${x + 150} ${y}C540 ${y - 30} 560 ${y + 40} 628 ${188 + i * 82}`, 6, k.phrase + 0.4 + i * 0.5)); }).join('')
          + IN(W / 2, tel ? 120 : 100, k.claude, carton('Pour Claude, c’est pareil', tel ? 23 : 27, BL), 'rise', { z: k.grounding })
          + IN(tel ? 240 : 360, tel ? 500 : 420, k.grounding, terme('Grounding', tel ? 'l’ancrage : chaque phrase|s’appuie sur un passage' : 'l’ancrage : chaque phrase s’appuie sur un passage', tel ? 400 : 480), 'stamp'))
        + temps(p2, p3,
          IN(W / 2, tel ? 100 : 100, k.deux, carton('Deux questions, pas une', tel ? 24 : 30, JA), 'stamp')
          + IN(tel ? 126 : 280, tel ? 270 : 250, k.rapporte, page(tel ? 190 : 280, tel ? 150 : 170, { titre: tel ? 'Bien rapporté ?' : 'Bien rapporté ?', txt: '25 = 25', s: 28 }), 'gauche')
          + IN(tel ? 354 : 690, tel ? 270 : 250, k.vrai, page(tel ? 190 : 280, tel ? 150 : 170, { titre: tel ? 'Dit-il vrai ?' : 'Le témoin dit vrai ?', txt: 'page de 2023', s: tel ? 23 : 28, sur: '#ff9aa4' }), 'droite')
          + IN(tel ? 126 : 280, tel ? 390 : 380, k.notre + 0.4, ok(tel ? 30 : 36), 'stamp')
          + IN(tel ? 354 : 690, tel ? 390 : 380, k.perime, ko(tel ? 30 : 36), 'stamp')
          + temps(p2, k.notre - 0.3, qui(jx, by, tel ? 180 : 220, p2, 'expert', 'Le journaliste') + qui(tx, by, tel ? 160 : 200, p2 + 0.1, 'client', 'Le témoin'))
          + qui(W / 2, tel ? 682 : 528, tel ? 170 : 150, k.notre, 'robot', '')
          + IN(tel ? 354 : 690, tel ? 460 : 440, k.perime, carton(tel ? 'Témoin périmé' : 'Le témoin était périmé', tel ? 20 : 23, RG), 'pop'))
        + temps(p3, null,
          IN(W / 2, tel ? 100 : 100, k.corrige, carton(tel ? 'On corrige les documents,|pas Claude' : 'On corrige les documents, pas Claude', tel ? 23 : 30, JA), 'stamp')
          + G(tel ? 150 : 400, tel ? 320 : 270, [-1, 1].map((s) => G(s * 70, sol - (tel ? 320 : 270), pieu(sol - (tel ? 320 : 270) + 40))).join(''))
          + `<g data-id="vieux">${page(tel ? 170 : 200, 190, { titre: '2023', st: 26, txt: '25 jours', s: 30, sur: '#ff9aa4' })}</g>`
          + IN(tel ? 150 : 400, tel ? 320 : 270, k.docs + 0.5, page(tel ? 170 : 200, 190, { titre: 'À jour', st: 26, txt: '27 jours', s: 30, sur: VE }), 'drop')
          + qui(tel ? 380 : 730, by, tel ? 180 : 250, p3 + 0.2, 'robot', '')
          + IN(tel ? 370 : 730, tel ? 440 : 210, k.pas, carton('Inchangé', tel ? 22 : 26, BL), 'pop')),
      tick(t, $) {
        const v = $('vieux'); if (!v) return; const p = pr(t, k.docs, 0.9, E.in);
        v.setAttribute('transform', `translate(${n((tel ? 150 : 400) - p * 60)} ${n((tel ? 320 : 270) + p * 380)}) rotate(${n(-p * 50)})`); v.style.opacity = 1 - pr(t, k.docs + 0.6, 0.35);
      },
    };
  };

  /* 3. La page qui n'existe pas, puis Citations : le passage découpé dans ton document. */
  plans['Montrer la phrase'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 466, p1 = k.api - 0.4, p2 = k.blocs - 0.4;
    const dx = tel ? 360 : 730, dy = tel ? 330 : 270;
    const doc = [0, 1, 2].map((i) => { const y = (tel ? 196 : 130) + i * (tel ? 122 : 112); return IN(dx, y, k.docs + i * 0.25, page(tel ? 190 : 270, tel ? 92 : 84, { lignes: i === 1 ? [1] : [] }), 'droite'); }).join('');
    const ys = tel ? [230, 370] : [190, 330], ax = tel ? 118 : 250;
    const bloc = (i, y) => IN(ax, y, k.phrase + i * 0.6, R(-(tel ? 102 : 150), -30, tel ? 204 : 300, 60, CR, `rx="10" ${ct(3)}`) + T(-14, 9, 'Une phrase', { s: tel ? 21 : 25, f: EN }) + G(tel ? 74 : 118, 0, repere(`[${i + 1}]`, 20)), 'gauche');
    return {
      html: port(W, H, sol, { lune: 0.5, phare: 0.94 })
        + temps(0, p1,
          qui(tel ? 80 : 150, tel ? 680 : 520, tel ? 160 : 230, k.debut - 0.3, 'albert', '')
          + IN(tel ? 130 : 270, tel ? 200 : 180, k.cite - 0.3, AMB('sway', 2, 3, R(-(tel ? 110 : 140), -50, tel ? 220 : 280, 100, '#ffe9a8', `rx="4" ${ct(3)}`) + C(0, -40, 7, RG, ct(2)) + T(0, 14, '« Cite tes sources »', { s: tel ? 22 : 27, f: EN })), 'drop')
          + qui(tel ? 400 : 830, tel ? 680 : 520, tel ? 150 : 210, k.citait - 0.4, 'robot', '')
          + IN(tel ? 380 : 780, tel ? 492 : 272, k.citait, bulle(tel ? 'Voir page 12.' : 'Source : page 12.', JA, 'd', tel ? 22 : 26), 'pop')
          + temps(k.citait + 0.3, null, G(tel ? 300 : 530, tel ? 360 : 290, [-1, 1].map((s) => G(s * 66, sol - (tel ? 360 : 290), pieu(sol - (tel ? 360 : 290) - 50))).join('')))
          + IN(tel ? 300 : 530, tel ? 360 : 290, k.existait - 0.2, R(-80, -90, 160, 180, '#0c1a3a', `rx="8" fill-opacity=".55" stroke="${RG}" stroke-width="5" stroke-dasharray="13 10"`) + T(0, 26, '?', { s: 82, f: RG, w: 900 }), 'pop')
          + IN(tel ? 300 : 530, tel ? 506 : 422, k.existait, carton('Cette page n’existe pas', tel ? 21 : 25, RG), 'stamp'))
        + temps(p1, p2,
          IN(tel ? 240 : 250, tel ? 100 : 100, k.api, terme('Citations', 'la fonction de l’API', tel ? 300 : 330), 'stamp', { z: tel ? k.phrase - 0.3 : undefined })
          + doc + IN(dx, tel ? 140 : 60 + 16, k.docs, carton('Tes documents', tel ? 19 : 21, BL), 'pop')
          + bloc(0, ys[0]) + bloc(1, ys[1])
          + [0, 1].map((i) => temps(k.pointeur + i * 0.4, null, corde(tel ? `M${ax + 102} ${ys[i]}C250 ${ys[i]} 240 ${196 + i * 122} 262 ${196 + i * 122}` : `M${ax + 150} ${ys[i]}C500 ${ys[i]} 490 ${130 + i * 224} 592 ${130 + i * 224}`, 6, k.pointeur + i * 0.4))).join('')
          + IN(dx, tel ? 318 : 242, k.endroit, AMB('pulse', 0.04, 1.1, R(-(tel ? 98 : 138), -14, tel ? 196 : 276, 30, 'none', `rx="6" stroke="${VE}" stroke-width="5"`)), 'pop')
          + IN(tel ? 240 : 270, tel ? 478 : 420, k.decoupe, carton(tel ? 'Découpé par l’API,|dans ton document' : 'Découpé par l’API, dans ton document', tel ? 22 : 25, VE), 'rise')
          + IN(tel ? 240 : 270, tel ? 556 : 500, k.invente - 0.6, carton(tel ? 'Il ne peut pas être inventé' : 'Il ne peut pas être inventé', tel ? 22 : 26, JA), 'stamp'))
        + temps(p2, null,
          IN(W / 2, tel ? 100 : 100, k.blocs, carton('Des petits blocs', tel ? 26 : 30, JA), 'stamp')
          + IN(tel ? 130 : 260, tel ? 300 : 270, k.para, page(tel ? 190 : 290, 110, { lignes: [1, 2] }), 'gauche')
          + IN(tel ? 130 : 260, tel ? 400 : 370, k.para, carton('Un paragraphe', tel ? 20 : 23, VE), 'rise')
          + IN(tel ? 130 : 260, tel ? 208 : 180, k.oeil, K(0, 0, 1, EL(0, 0, 44, 26, CR, ct(4)) + C(0, 0, 15, '#2c6fb4', ct(2.5)) + C(0, 0, 6, O) + C(5, -5, 3, '#fff')), 'pop')
          + IN(tel ? 240 : 480, tel ? 340 : 280, k.oeil + 0.4, ok(tel ? 24 : 30), 'stamp')
          + IN(tel ? 360 : 700, tel ? 360 : 300, k.deux, many(2, (i) => G((i ? 1 : -1) * (tel ? 30 : 66), i * 12, page(tel ? 96 : 150, tel ? 270 : 280, {}))), 'droite')
          + IN(tel ? 360 : 700, tel ? 540 : 484, k.relit - 0.5, carton(tel ? 'Deux pages :|personne ne relit' : 'Deux pages : personne ne les relit', tel ? 19 : 23, RG), 'stamp')),
    };
  };

  /* 4. La voiture rouge : citation exacte, conclusion fausse. */
  plans['Exact, mais ça ne prouve rien'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 464, p1 = k.mesurer - 0.4, p2 = k.relit - 0.4;
    const hotel = F('M-80 0V-200H80V0Z', '#2a2f5c', ct(3.5)) + F('M-92-200L0-244L92-200Z', '#4a2a4c', ct(3.5)) + many(9, (i) => R(-64 + (i % 3) * 50, -176 + Math.floor(i / 3) * 44, 26, 30, i % 4 === 1 ? '#3a466c' : '#ffd98a', ct(2))) + R(-52, -46, 104, 30, '#701030', ct(2.5)) + T(0, -24, 'HÔTEL', { s: 22 });
    const voiture = EL(0, 4, 100, 10, '#04101c', 'opacity=".5"') + F('M-92-14V-40Q-90-52-66-54L-42-80Q-36-86-24-86H30Q44-86 52-76L68-54Q94-50 94-30V-14Z', U('rouge'), ct(3.5)) + F('M-36-56L-20-76H4V-56ZM14-56V-76H34L50-56Z', '#bfe8ff', ct(2.5)) + [-52, 52].map((x) => C(x, -12, 19, '#1a1a2e', ct(3)) + C(x, -12, 8, '#c3d6ea')).join('') + C(88, -34, 6, JA);
    const journal = R(-(tel ? 160 : 190), -74, tel ? 320 : 380, 148, '#f1ead6', `rx="4" ${ct(3.5)}`) + T(0, -44, 'LE JOURNAL', { s: 20, f: '#6a5a3a', w: 900 }) + L(`M${-(tel ? 140 : 170)}-32H${tel ? 140 : 170}`, '#6a5a3a', 2.5) + T(0, 2, tel ? 'Le voleur roule|en voiture rouge' : 'Le voleur roule en voiture rouge', { s: tel ? 27 : 24, f: EN, w: 900, max: tel ? 290 : 350 });
    const ech = [1, 1, 0, 1, 1, 0].slice(0, 6);
    return {
      html: port(W, H, sol, { lune: 0.5, phare: false })
        + temps(0, p1,
          IN(tel ? 110 : 170, sol + (tel ? 20 : 24), k.temoin - 0.3, K(0, 0, tel ? 0.85 : 1, hotel), 'rise')
          + IN(tel ? 240 : 380, sol + (tel ? 44 : 46), k.voiture - 0.3, K(0, 0, tel ? 0.85 : 1, voiture), 'gauche', { d: 1 })
          + qui(tel ? 420 : 860, tel ? 690 : 524, tel ? 150 : 200, k.temoin - 0.5, 'client', '')
          + IN(tel ? 420 : 860, tel ? 526 : 318, k.voiture - 0.4, bulle(tel ? '« Une voiture rouge|près de l’hôtel. »' : '« J’ai vu une voiture rouge|près de l’hôtel. »', BL, 'd', tel ? 19 : 22), 'pop', { z: k.titre })
          + IN(W / 2, tel ? 120 : 100, k.regle - 0.3, carton('Tout est réglé ?', tel ? 25 : 30, JA), 'rise', { z: k.titre })
          + IN(tel ? 330 : 610, tel ? 120 : 100, k.non - 0.1, carton('Non', tel ? 30 : 36, RG, { fond: '#52102a' }), 'stamp', { z: k.temoin })
          + IN(tel ? 240 : 500, tel ? 180 : 190, k.titre, journal, 'drop')
          + IN(tel ? 150 : 370, tel ? 286 : 296, k.exacte, carton('Citation : exacte', tel ? 21 : 23, VE) , 'stamp')
          + IN(tel ? 288 : 652, tel ? 340 : 296, k.suit - 0.5, carton(tel ? 'La conclusion ne suit pas' : 'Conclusion : ne suit pas', tel ? 21 : 23, RG), 'stamp')
          + IN(tel ? 420 : 750, tel ? 130 : 190, k.suit, ko(40), 'stamp'))
        + temps(p1, p2,
          IN(W / 2, tel ? 100 : 100, k.mesurer, carton('Mesurer autre chose', tel ? 25 : 30, JA), 'rise')
          + G(tel ? 390 : 730, tel ? 360 : 280, poste(tel ? 140 : 220, tel ? 300 : 290, sol - (tel ? 360 : 280), { titre: 'Passage', lignes: [1, 3, 5, 8, 9] }))
          + ech.map((v, i) => { const y = (tel ? 180 : 164) + i * (tel ? 56 : 48), x = tel ? 130 : 280; return IN(x, y, k.part - 0.4 + i * 0.18, R(-(tel ? 100 : 130), -20, tel ? 200 : 260, 40, CR, `rx="7" ${ct(2.5)}`) + T(0, 7, `Phrase ${i + 1}`, { s: tel ? 19 : 21, f: EN }), 'gauche')
            + (v ? temps(k.part + 0.5 + i * 0.15, null, corde(tel ? `M${x + 100} ${y}C270 ${y} 270 ${y + 14} 318 ${Math.max(262, Math.min(470, y + 20))}` : `M${x + 130} ${y}C520 ${y} 520 ${y} 618 ${y + 8}`, 4, k.part + 0.5 + i * 0.15)) : IN(x + (tel ? 122 : 160), y, k.part + 1.2, ko(17), 'stamp')); }).join('')
          + IN(W / 2, tel ? 590 : 490, k.groundedness, terme('Groundedness', tel ? 'la part des phrases|vraiment soutenues' : 'la part des phrases vraiment soutenues', tel ? 390 : 440), 'stamp'))
        + temps(p2, null,
          IN(W / 2, tel ? 100 : 100, k.relit, carton('Relire un échantillon', tel ? 25 : 30, BL), 'rise')
          + qui(tel ? 100 : 230, tel ? 590 : 500, tel ? 180 : 250, k.relit, 'expert', 'Quelqu’un')
          + IN(tel ? 240 : 480, tel ? 270 : 270, k.relit + 0.4, page(tel ? 150 : 180, 190, { titre: 'Échantillon', lignes: [1, 3, 4] }), 'drop')
          + IN(tel ? 240 : 500, tel ? 300 : 300, k.relit + 0.8, AMB('bob', 12, 2, loupe(36)), 'pop')
          + qui(tel ? 380 : 730, tel ? 590 : 500, tel ? 170 : 240, k.modele - 0.3, 'robot', 'Un 2e modèle')
          + IN(W / 2, tel ? 660 : 446, k.juge - 0.4, carton('Après avoir vérifié|qu’il juge bien', tel ? 21 : 22, VE), 'stamp')
          + IN(tel ? 420 : 820, tel ? 410 : 260, k.juge, ok(30), 'stamp')),
    };
  };

  /* 5. Deux bateaux dans un chenal trop étroit ; puis les photos sans texte. */
  plans['Quand ça coince'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 482, p1 = k.choisir - 0.4, p2 = k.scans - 0.5;
    const bateau = (nom, c, l) => F(`M${-l / 2} -22H${l / 2}L${l / 2 - 26} 24H${-l / 2 + 26}Z`, c, ct(3.5)) + L(`M0-22V-86`, '#c89a6a', 7) + F('M4-86L56-52L4-34Z', CR, ct(2.5)) + T(0, 12, nom, { s: 22, max: l - 40 });
    const hy = tel ? 340 : 270;
    const chenal = [-1, 1].map((s) => G(tel ? 240 + s * 40 : 480 + s * 40, tel ? 350 : 300, pieu(150, 30))).join('') ;
    return {
      html: port(W, H, sol, { hz: tel ? 240 : 190, lune: 0.9, phare: 0.06 })
        + temps(0, p1,
          qui(tel ? 80 : 120, tel ? 690 : 532, tel ? 160 : 220, k.jours, 'albert', '')
          + IN(tel ? 240 : 480, tel ? 100 : 100, k.jours, carton('Deux jours plus tard…', tel ? 22 : 26, BL), 'rise', { z: k.refuse })
          + IN(tel ? 150 : 260, tel ? 400 : 330, k.jours + 0.8, AMB('bob', 4, 2.4, bateau('Citations', '#2c6fb4', tel ? 190 : 250)), 'gauche')
          + IN(tel ? 350 : 700, tel ? 520 : 330, k.json - 0.3, AMB('bob', 4, 2.4, bateau(tel ? 'JSON strict' : 'JSON, schéma strict', '#7650c4', tel ? 200 : 270), 0.5), 'droite')
          + chenal
          + IN(tel ? 240 : 480, tel ? 250 : 200, k.refuse, carton('L’API refuse', tel ? 32 : 40, RG, { fond: '#52102a' }), 'stamp')
          + IN(tel ? 240 : 480, tel ? 158 : 112, k.refuse + 0.5, carton(tel ? 'pas dans le même appel' : 'pas dans le même appel', tel ? 20 : 22, RG), 'pop')
          + IN(tel ? 240 : 480, tel ? 370 : 300, k.refuse, ko(36), 'stamp'))
        + temps(p1, p2,
          IN(W / 2, tel ? 100 : 100, k.choisir, carton('Il faut choisir', tel ? 27 : 32, JA), 'stamp', { z: k.ligne })
          + temps(p1, k.ligne - 0.3,
            IN(tel ? 150 : 270, tel ? 300 : 280, k.appels, AMB('bob', 5, 2.2, bateau('Appel 1', '#2c6fb4', 220)), 'gauche')
            + IN(tel ? 320 : 690, tel ? 500 : 380, k.appels + 0.5, AMB('bob', 5, 2.2, bateau('Appel 2', '#7650c4', 220), 0.5), 'droite')
            + IN(tel ? 150 : 270, tel ? 380 : 352, k.preuves, carton('les preuves', tel ? 21 : 24, VE), 'pop')
            + IN(tel ? 320 : 690, tel ? 580 : 452, k.format, carton('le format', tel ? 21 : 24, VI), 'pop')
            + temps(k.format, null, DRAW(tel ? 'M270 300C400 310 420 360 370 420' : 'M390 260C480 200 590 250 640 300', JA, 7, k.format, 0.6)))
          + temps(k.ligne - 0.3, null,
            IN(W / 2, tel ? 100 : 100, k.ligne, carton('Une ligne par champ', tel ? 25 : 30, BL), 'rise')
            + [0, 1, 2].map((i) => { const y = (tel ? 190 : 180) + i * (tel ? 82 : 76); return IN(tel ? 220 : 400, y, k.ligne + 0.2 + i * 0.35, R(-(tel ? 180 : 260), -30, tel ? 360 : 520, 60, CR, `rx="10" ${ct(3)}`) + T(-(tel ? 106 : 160), 8, `Champ ${i + 1}`, { s: tel ? 21 : 24, f: EN }) + T(tel ? 36 : 40, 8, 'citation', { s: tel ? 20 : 23, f: '#2c4c78' }) + G(tel ? 136 : 200, 0, repere(`[${i + 1}]`, 20)), 'gauche'); }).join('')
            + IN(tel ? 240 : 480, tel ? 540 : 474, k.code - 0.3, coffre(tel ? 300 : 360), 'rise')
            + IN(tel ? 240 : 480, tel ? 590 : 510, k.code, carton('Ton code range tout', tel ? 21 : 24, VE), 'stamp')
            + temps(k.code, null, DRAW(tel ? 'M430 200C470 300 450 420 340 458' : 'M690 180C760 280 720 380 600 400', JA, 7, k.code, 0.7))))
        + temps(p2, null,
          IN(W / 2, tel ? 100 : 100, k.scans, carton('Les vieux contrats scannés', tel ? 22 : 28, BL), 'rise', { z: k.machine })
          + IN(tel ? 130 : 240, tel ? 310 : 260, k.scans + 0.3, R(-100, -130, 200, 260, '#f4f0e4', ct(4)) + R(-88, -118, 176, 236, '#b9a98a') + G(0, -4, K(0, 0, 0.9, page(130, 170, { titre: 'Contrat' }))) + [[-100, -130], [100, -130], [-100, 130], [100, 130]].map(([x, y]) => F(`M${x - 18} ${y}h36M${x} ${y - 18}v36`, 'none', `stroke="${O}" stroke-width="6"`)).join(''), 'drop')
          + IN(tel ? 130 : 240, tel ? 478 : 420, k.photos, carton('Des photos', tel ? 22 : 26, JA), 'stamp', { z: k.texte })
          + IN(tel ? 130 : 240, tel ? 478 : 420, k.texte, carton(tel ? 'Pas de texte à citer' : 'Pas de texte à citer', tel ? 20 : 25, RG), 'stamp')
          + IN(tel ? 362 : 490, tel ? 330 : 270, k.machine - 0.3, R(-64, -60, 128, 130, U('fer'), `rx="18" ${ct(4)}`) + C(0, -8, 34, '#0c1a3a', ct(3)) + AMB('pulse', 0.18, 1, C(0, -8, 20, '#7fe8ff') + C(-6, -14, 6, '#fff')) + R(-44, 40, 88, 14, '#0c1a3a', 'rx="4"'), 'pop')
          + temps(k.machine, null, F(tel ? 'M300 320L230 260V400Z' : 'M428 262L350 160V360Z', '#7fe8ff', 'opacity=".28"') + corde(tel ? 'M362 400C362 430 362 440 350 458' : 'M556 276C610 276 620 270 650 270', 5, k.machine + 0.3))
          + IN(tel ? 350 : 750, tel ? 520 : 270, k.machine + 0.5, page(tel ? 190 : 200, tel ? 120 : 230, { titre: 'Texte lu', lignes: [1] }), 'droite')
          + IN(W / 2, tel ? 110 : 100, k.machine, carton(tel ? 'Faire lire les lettres|d’abord' : 'D’abord : faire lire les lettres par une machine', tel ? 21 : 25, VE), 'stamp')),
    };
  };

  /* 6. Les trois morceaux d'une réponse honnête, et deux sources qui se contredisent. */
  plans['On n\'a pas pu confirmer'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 474, p1 = k.obtenir - 0.4;
    const pos = (i) => (tel ? [240, 216 + i * 132] : [180 + i * 300, 262]);
    const morceau = (i, a, titre, c) => { const [x, y] = pos(i), w = tel ? 440 : 270, h = tel ? 116 : 190; return IN(x, y, a, R(-w / 2, -h / 2, w, h, CR, `rx="14" stroke="${c}" stroke-width="7"`) + R(-w / 2 + 10, -h / 2 + 10, w - 20, 38, '#0c1a3a', 'rx="8"') + T(0, -h / 2 + 37, titre, { s: tel ? 21 : 23, f: '#fff' }), 'drop'); };
    const txt = (i, a, s) => { const [x, y] = pos(i); return IN(x, y + (tel ? 24 : 26), a, T(0, 0, s, { s: tel ? 23 : 25, f: EN, max: tel ? 420 : 250 }), 'fade'); };
    return {
      html: port(W, H, sol, { lune: 0.5, phare: 0.94 })
        + temps(0, p1,
          temps(0, k.repas - 0.4, qui(tel ? 240 : 480, tel ? 590 : 500, tel ? 230 : 250, k.journaliste - 0.4, 'expert', '') + IN(W / 2, tel ? 260 : 170, k.confirmer - 0.3, carton(tel ? '« Nous n’avons pas|pu le confirmer »' : '« Nous n’avons pas pu le confirmer »', tel ? 30 : 36, JA), 'stamp'))
          + qui(tel ? 66 : 90, tel ? 690 : 528, tel ? 140 : 170, k.repas - 0.5, 'leon', '')
          + IN(tel ? 60 : 200, tel ? 526 : 456, k.repas, bulle(tel ? 'Un repas avec un client :|remboursé, oui ou non ?' : 'Un repas avec un client,|on le rembourse ?', BL, 'g', tel ? 19 : 21), 'pop', { z: k.obtenir - 1 })
          + IN(W / 2, tel ? 100 : 100, k.trois, carton('Une réponse en 3 morceaux', tel ? 22 : 28, JA), 'rise')
          + morceau(0, k.dit, 'Ce que dit la source', '#2faa6a') + txt(0, k.vingt, '25 euros par repas')
          + morceau(1, k.manque, 'Ce qui manque', '#d9a440') + txt(1, k.clients - 0.4, tel ? 'rien sur les clients' : 'rien sur les clients')
          + morceau(2, k.conclut, 'Ce qu’on en conclut', '#7650c4') + txt(2, k.peux, tel ? 'Je ne peux pas confirmer' : 'Je ne peux pas|confirmer'))
        + temps(p1, null,
          temps(p1, k.contredisent - 0.4,
            qui(tel ? 240 : 680, tel ? 640 : 506, tel ? 210 : 270, p1, 'robot', '')
            + IN(tel ? 240 : 330, tel ? 240 : 250, k.obtenir, R(-(tel ? 200 : 220), -100, tel ? 400 : 440, 200, CR, `rx="12" ${ct(4)}`) + C(-(tel ? 170 : 190), -74, 8, RG, ct(2)) + C(tel ? 170 : 190, -74, 8, RG, ct(2)) + T(0, -40, 'Consigne pour Claude', { s: tel ? 20 : 22, f: '#2c4c78' }), 'gauche')
            + IN(tel ? 240 : 330, tel ? 262 : 272, k.droit - 0.5, R(-(tel ? 172 : 190), -34, tel ? 344 : 380, 74, JA, 'rx="8"') + T(0, -2, 'Tu as le droit|de ne pas savoir', { s: 28, f: EN, w: 900 }), 'stamp')
            + IN(tel ? 390 : 800, tel ? 420 : 230, k.droit + 0.5, ok(30), 'stamp'))
          + temps(k.contredisent - 0.4, null,
            G(tel ? 130 : 270, tel ? 300 : 270, poste(tel ? 180 : 260, 180, sol - (tel ? 300 : 270), { titre: 'Source A', st: 22, txt: '…oui', s: 34, sur: VE }))
            + G(tel ? 350 : 690, tel ? 300 : 270, poste(tel ? 180 : 260, 180, sol - (tel ? 300 : 270), { titre: 'Source B', st: 22, txt: '…non', s: 34, sur: '#ff9aa4' }))
            + IN(W / 2, tel ? 300 : 270, k.contredisent, AMB('pulse', 0.12, 0.9, F('M8-52L-22 8H-2L-10 52L24-12H4L18-52Z', JA, ct(3))), 'pop')
            + qui(tel ? 240 : 480, tel ? 690 : 528, tel ? 170 : 160, k.contredisent, 'robot', '')
            + IN(W / 2, tel ? 110 : 110, k.dise, carton(tel ? 'Qu’il le dise' : 'Qu’il le dise', tel ? 30 : 36, VE), 'stamp', { z: k.silence - 0.5 })
            + IN(W / 2, tel ? 120 : 110, k.silence - 0.5, carton(tel ? 'Pas en choisir une|en silence' : 'Pas en choisir une en silence', tel ? 25 : 31, RG), 'stamp'))),
    };
  };

  /* 7. La jauge promise et la jauge réelle, puis les trois indices. */
  plans['Sûr à 95 %'] = ({ k, W, H, tel }) => {
    const sol = tel ? 630 : 474, p1 = k.verifie - 0.4, p2 = k.croise - 0.4;
    const gy = tel ? 560 : 466, gh = tel ? 300 : 245;
    /* Une mire de marée graduée : l'eau monte jusqu'à la valeur. */
    const mire = (id, titre, c) => R(-48, -gh - 12, 96, gh + 24, U('bois'), `rx="12" ${ct(3.5)}`) + R(-32, -gh, 64, gh, '#f4f0e4', ct(2)) + `<rect data-id="${id}" x="-32" y="0" width="64" height="0" fill="${c}" opacity=".88"/>` + many(11, (i) => L(`M-32 ${-i * gh / 10}h${i % 5 ? 12 : 22}`, EN, 3)) + G(0, 40, carton(titre, tel ? 22 : 25, c));
    const indice = (i, a, num, titre, sous, y0) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 220 + i * 150 : y0; return IN(x, y, a, R(tel ? -215 : -138, tel ? -62 : -96, tel ? 430 : 276, tel ? 124 : 192, '#0c1a3a', `rx="18" stroke="${VE}" stroke-width="4"`) + G(tel ? -160 : 0, tel ? 30 : -6, K(0, 0, tel ? 0.85 : 0.9, bouee(num, 'vert'))) + T(tel ? 50 : 0, tel ? -8 : 46, titre, { s: tel ? 27 : 26, f: VE, max: tel ? 300 : 260 }) + T(tel ? 50 : 0, tel ? 26 : 76, sous, { s: tel ? 20 : 20, w: 600, max: tel ? 300 : 258 }), 'rise'); };
    return {
      html: port(W, H, sol, { lune: 0.88 })
        + temps(0, p1,
          qui(tel ? 100 : 220, tel ? 680 : 524, tel ? 200 : 270, k.sinon - 0.3, 'albert', 'Albert')
          + qui(tel ? 380 : 740, tel ? 680 : 524, tel ? 190 : 260, 0.2, 'robot', 'Claude')
          + IN(tel ? 60 : 270, tel ? 380 : 210, k.sur - 0.4, bulle(tel ? 'Tu es sûr de toi ?' : 'Tu es sûr de toi ?', BL, 'g', tel ? 22 : 28), 'pop')
          + IN(tel ? 420 : 690, tel ? 270 : 200, k.repond, bulle('À 95 % !', JA, 'd', tel ? 34 : 44), 'pop'))
        + temps(p1, p2,
          IN(W / 2, tel ? 100 : 100, k.verifie, carton(tel ? 'Vérifié sur de vraies|questions' : 'Vérifié sur de vraies questions', tel ? 22 : 28, BL), 'rise', { z: k.calibre })
          + G(tel ? 110 : 260, gy, mire('m95', 'Promis', RG)) + G(tel ? 370 : 700, gy, mire('m70', 'Réel', VE))
          + IN(tel ? 110 : 260, gy - gh * 0.95 - 44, k.quand + 0.5, carton('95', tel ? 28 : 34, RG), 'pop', { z: k.calibre })
          + IN(tel ? 370 : 700, gy - gh * 0.7 - 30, k.soixante + 0.4, carton('70 sur 100', tel ? 24 : 30, VE), 'pop', { z: k.calibre })
          + IN(W / 2, tel ? 130 : 110, k.calibre - 0.4, terme('Calibré', 'le chiffre tient sa promesse', tel ? 360 : 400), 'stamp')
          + IN(tel ? 240 : 480, tel ? 360 : 300, k.pas, carton(tel ? 'Pas|celui-là' : 'Pas celui-là', tel ? 26 : 36, RG, { fond: '#52102a' }) + G(0, 62, ko(30)), 'stamp'))
        + temps(p2, null,
          IN(W / 2, tel ? 100 : 100, k.croise, carton('Croise trois indices', tel ? 26 : 32, JA), 'stamp')
          + indice(0, k.doc, 1, 'Un document', 'parle bien du sujet', 270)
          + indice(1, k.phrase, 2, 'La phrase', 'suit le document', 270)
          + indice(2, k.code, 3, 'Le montant', tel ? 'ton code le retrouve' : 'retrouvé par ton code', 270)
          + temps(k.phrase, null, tel ? corde('M54 285V310', 6) : corde('M318 250C330 270 330 270 342 250', 6))
          + temps(k.code, null, tel ? corde('M54 435V460', 6) : corde('M618 250C630 270 630 270 642 250', 6))),
      tick(t, $) {
        for (const [id, v, a] of [['m95', 95, k.quand], ['m70', 70, k.soixante]]) { const e = $(id); if (!e) continue; const h = gh * v / 100 * pr(t, a, 0.9, E.io); e.setAttribute('y', n(-h)); e.setAttribute('height', n(h)); }
      },
    };
  };

  /* 8. Les coûts empilés : le seuil dépend du prix d'une erreur. */
  plans['Quand se taire ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 478, p1 = k.mille - 0.5, p2 = k.nappe - 0.6, p3 = k.seuil - 0.4;
    const base = tel ? 560 : 440, hm = tel ? 300 : 260;
    const pieces = (q) => many(q, (i) => G(0, -i * (hm / 22) - 8, EL(0, 0, tel ? 44 : 58, 9, U('laiton'), ct(2)) + EL(0, -2, tel ? 28 : 38, 4, 'none', 'stroke="#a8741c" stroke-width="2"')));
    const pile = (i, a, av, nom, val, q, c) => { const x = tel ? 84 + i * 156 : 220 + i * 260; return temps(a - 0.3, null, G(x, base, R(-(tel ? 60 : 80), 0, tel ? 120 : 160, 16, U('bois'), ct(2.5)) + T(0, 46, nom, { s: tel ? 19 : 23 }))) + `<g transform="translate(${x} ${base})"><g data-fx="leve" data-a="${av - 0.5}">${pieces(q)}</g></g>` + IN(x, base - q * (hm / 22) - 40, av, carton(val, tel ? 24 : 30, c), 'stamp'); };
    return {
      html: port(W, H, sol, { lune: 0.9 })
        + temps(0, p1,
          IN(W / 2, tel ? 100 : 100, k.choisir, carton(tel ? 'Sous quelle note|se taire ?' : 'Sous quelle note on se tait ?', tel ? 24 : 30, JA), 'rise', { z: k.quatre })
          + G(tel ? 80 : 300, tel ? 470 : 420, R(-34, -250, 68, 260, U('bois'), `rx="9" ${ct(3)}`) + R(-22, -238, 44, 236, '#f4f0e4', ct(2)) + many(9, (i) => L(`M-22 ${-22 - i * 26}h14`, EN, 3)))
          + IN(tel ? 120 : 300, tel ? 360 : 300, k.note, R(-(tel ? 70 : 90), -5, tel ? 180 : 240, 10, RG, ct(2)) + G(tel ? 74 : 96, -30, carton('seuil', tel ? 20 : 22, RG)), 'gauche')
          + qui(tel ? 390 : 690, tel ? 660 : 508, tel ? 190 : 260, k.humain - 0.4, 'employe', 'Un humain')
          + temps(k.humain, null, corde(tel ? 'M190 362C280 360 280 480 350 530' : 'M440 300C540 290 560 360 644 370', 6, k.humain))
          + IN(tel ? 340 : 690, tel ? 254 : 190, k.quatre, carton('Passer la main : 4 €', tel ? 22 : 26, VE), 'stamp')
          + IN(tel ? 280 : 560, tel ? 180 : 110, k.quarante - 0.5, carton(tel ? 'Réponse fausse : 40 €' : 'Une réponse fausse : 40 €', tel ? 22 : 28, RG), 'stamp'))
        + temps(p1, p2,
          IN(W / 2, tel ? 100 : 100, k.mille, carton(tel ? 'Sur 1 000 questions' : 'Coût pour 1 000 questions', tel ? 23 : 28, BL), 'rise')
          + pile(0, k.toujours, k.sept, tel ? 'Toujours' : 'Répond toujours', '7 200 €', 22, RG)
          + pile(1, k.temps, k.trois, tel ? 'Parfois' : 'Se tait parfois', '3 280 €', 10, JA)
          + pile(2, k.souvent, k.deux, tel ? 'Prudent' : 'Se tait souvent', '2 040 €', 6, VE)
          + IN(W / 2, tel ? 666 : 520, k.prudence, carton('Ici, la prudence gagne', tel ? 24 : 26, VE), 'stamp'))
        + temps(p2, p3,
          IN(W / 2, tel ? 100 : 100, k.nappe, carton('La couleur d’une nappe', tel ? 23 : 30, BL), 'rise')
          + G(tel ? 240 : 250, tel ? 430 : 400, EL(0, 60, 150, 12, '#04101c', 'opacity=".5"') + F('M-120-70H120L160 40Q120 20 80 40T0 40T-80 40T-160 40Z', U('rouge'), ct(3.5)) + many(5, (i) => L(`M${-96 + i * 48}-70L${-128 + i * 64} 34`, '#ffd0c8', 7, 'opacity=".65"')) + EL(0, -70, 120, 20, '#ff9a8a', ct(3)) + EL(0, -76, 34, 8, CR, ct(2)))
          + IN(tel ? 240 : 250, tel ? 250 : 220, k.dix, carton('Une erreur : 10 €', tel ? 24 : 30, VE), 'stamp')
          + ['Toujours', 'Parfois', 'Prudent'].map((nom, i) => IN(tel ? 84 + i * 156 : 720, tel ? 560 : 200 + i * 88, k.dix + 0.4 + i * 0.25, carton(nom, tel ? 21 : 28, BL, { l: tel ? 132 : 220 }), 'droite')).join('')
          + IN(tel ? 240 : 720, tel ? 560 : 288, k.milieu, AMB('pulse', 0.05, 1, carton('Parfois', tel ? 24 : 32, JA, { fond: '#5a3d10', l: tel ? 146 : 240 })), 'stamp')
          + IN(tel ? 240 : 570, tel ? 624 : 288, k.milieu + 0.4, carton(tel ? 'Le milieu gagne' : 'gagne', tel ? 22 : 24, JA), 'pop'))
        + temps(p3, null,
          IN(W / 2, tel ? 130 : 120, k.seuil, carton(tel ? 'Le prix d’une erreur|fixe le seuil' : 'Le prix d’une erreur fixe le seuil', tel ? 26 : 34, JA), 'stamp')
          + G(W / 2, tel ? 340 : 290, R(-(tel ? 190 : 280), -14, tel ? 380 : 560, 28, U('bois'), `rx="14" ${ct(3.5)}`) + many(9, (i) => L(`M${-(tel ? 160 : 240) + i * (tel ? 40 : 60)}-14v-12`, '#d9c49a', 4)))
          + `<g data-id="cur">${C(0, 0, 30, U('laiton'), ct(4))}${C(0, 0, 10, EN)}</g>`
          + G(tel ? 100 : 230, tel ? 400 : 356, carton('erreur à 10 €', tel ? 20 : 23, VE)) + G(tel ? 380 : 730, tel ? 400 : 356, carton('erreur à 40 €', tel ? 20 : 23, RG))
          + qui(tel ? 240 : 480, tel ? 660 : 526, tel ? 160 : 140, k.metier - 0.4, 'chef', '')
          + IN(W / 2, tel ? 462 : 200, k.metier, carton(tel ? 'Le métier décide,|pas le modèle' : 'Le métier décide, pas le modèle', tel ? 22 : 26, BL), 'rise')),
      tick(t, $) {
        const c = $('cur'); if (c) c.setAttribute('transform', `translate(${n(W / 2 + Math.sin((t - p3) * 2.2) * (tel ? 140 : 210))} ${tel ? 340 : 290})`);
      },
    };
  };

  /* 9. Sur le quai : quatre ont tout vu, le journaliste en appelle cinq. */
  plans['Les bons témoins'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 380;
    /* Les cinq appelés dans l'ordre (2e, 3e et 5e ont vu), et celui qu'on a oublié. */
    const GENS = [0, 1, 1, 0, 1, 1];
    const pos = (i) => (tel ? (i < 3 ? [84 + i * 156, 298] : i < 5 ? [84 + (i - 3) * 156, 516] : [396, 516]) : [i < 5 ? 90 + i * 150 : 876, 396]);
    const gens = GENS.map((vu, i) => { const [x, y] = pos(i), h = tel ? 128 : 170; return IN(x, y, k.appeles - 0.6 + i * 0.12, EL(0, 0, 40, 9, '#04101c', 'opacity=".5"') + perso('client', h, { v: i }), 'rise') + (vu ? IN(x, y - h - 14, k.quatre + [0, 0, 0.2, 0, 0.4, 0.6][i], EL(0, 0, 27, 17, CR, ct(3)) + C(0, 0, 10, '#2c6fb4', ct(2)) + C(0, 0, 4, O), 'pop') : ''); }).join('');
    const appel = [0, 1, 2, 3, 4].map((i) => { const [x, y] = pos(i); return IN(x, y + 14, k.cinq + i * 0.25, R(-46, -2, 92, 34, JA, `rx="8" ${ct(3)}`) + T(0, 22, `appel ${i + 1}`, { s: 19, f: EN }), 'drop') + temps(k.cinq + i * 0.25, null, F(`M${x} ${y - (tel ? 170 : 220)}L${x - 40} ${y}H${x + 40}Z`, '#fff1c4', 'opacity=".12"')); }).join('');
    const marque = (liste, a, c, z) => liste.map((i) => { const [x, y] = pos(i), h = tel ? 128 : 170; return temps(a, z, AMB('pulse', 0, 1, R(x - (tel ? 54 : 60), y - h - 34, tel ? 108 : 120, h + 70, 'none', `rx="18" stroke="${c}" stroke-width="5" stroke-dasharray="12 9"`))); }).join('');
    const msg = (a, z, titre, sous, c) => IN(W / 2, tel ? 610 : 494, a, T(0, 0, '', { s: 20 }) + carton(titre + '|' + sous, tel ? 22 : 24, c), 'rise', z ? { z } : {});
    return {
      html: port(W, H, sol, { phare: false, lune: 0.9, hz: tel ? 200 : 180 })
        + (tel ? [298, 516] : [396]).map((y) => R(-10, y - 2, W + 20, 16, U('bois'), ct(3)) + many(9, (j) => R(20 + j * W / 9, y + 14, 14, 26, U('bois'), ct(2)))).join('')
        + gens + appel
        + IN(W / 2, tel ? 96 : 92, k.tot, carton(tel ? 'Et les témoins appelés ?' : 'Et les témoins qu’on a appelés ?', tel ? 22 : 28, BL), 'rise', { z: k.recall - 0.3 })
        + msg(k.quatre, k.cinq, '4 personnes ont tout vu', 'les bons témoins', BL)
        + msg(k.cinq, k.trois, 'Le journaliste en appelle 5', 'les passages retrouvés', JA)
        + msg(k.trois, k.recall, '3 sont dans les 4', 'vus et appelés', VE)
        + marque([1, 2, 4, 5], k.recall, VE, k.precision - 0.3)
        + IN(W / 2, tel ? 96 : 96, k.recall, terme('Recall', '3 trouvés sur 4', tel ? 300 : 320), 'stamp', { z: k.precision - 0.3 })
        + msg(k.oublie - 0.4, k.precision - 0.3, 'A-t-on oublié quelqu’un ?', 'Un témoin jamais appelé', RG)
        + marque([0, 1, 2, 3, 4], k.precision, JA, k.mrr - 0.3)
        + IN(W / 2, tel ? 96 : 96, k.precision, terme('Precision', '3 utiles sur 5 appelés', tel ? 320 : 340), 'stamp', { z: k.mrr - 0.3 })
        + msg(k.derange - 0.5, k.mrr - 0.3, 'Dérangés pour rien ?', 'Deux n’avaient rien vu', RG)
        + marque([1], k.mrr, JA)
        + IN(W / 2, tel ? 96 : 96, k.mrr, terme('MRR', 'le premier bon arrive-t-il vite ?', tel ? 380 : 400), 'stamp')
        + msg(k.mrr + 0.3, null, 'Premier bon témoin :', 'le 2e appelé', JA),
    };
  };

  /* 10. Le coffre des questions dont on connaît la réponse, puis les deux bouts de la recherche. */
  plans['Les questions témoins'] = ({ k, W, H, tel }) => {
    const sol = tel ? 630 : 468, p1 = k.debut - 0.5;
    const cx = tel ? 240 : 500, cy = tel ? 560 : 430;
    const fiche = (i, a, titre, sous, c) => { const x = tel ? 240 : 230 + i * 270, y = tel ? 216 + i * 108 : 262; return IN(x, y, a, page(tel ? 320 : 240, tel ? 86 : 150, { fond: c === RG ? '#ffe3e6' : undefined }) + R(tel ? -150 : -110, tel ? -34 : -50, tel ? 300 : 220, tel ? 68 : 100, CR, 'rx="6"') + T(0, tel ? -6 : -10, titre, { s: tel ? 23 : 25, f: c === RG ? '#a01c3c' : '#2c4c78', max: tel ? 290 : 212 }) + T(0, tel ? 24 : 28, sous, { s: tel ? 19 : 20, f: EN, max: tel ? 290 : 212 }), 'drop'); };
    const y2 = tel ? 300 : 280, x1 = tel ? 240 : 250, x2 = tel ? 240 : 710;
    return {
      html: port(W, H, sol, { lune: 0.5, phare: 0.94 })
        + temps(0, p1,
          IN(W / 2, tel ? 100 : 100, k.calculer, carton(tel ? 'Connaître les réponses|d’avance' : 'Connaître les bonnes réponses d’avance', tel ? 22 : 28, JA), 'rise', { z: k.golden })
          + qui(tel ? 70 : 100, tel ? 690 : 526, tel ? 140 : 210, k.albert - 0.4, 'albert', '')
          + IN(cx, cy + 10, k.albert - 0.2, coffre(tel ? 240 : 340), 'rise')
          + fiche(0, k.albert + 0.3, 'Une vraie question', 'posée d’avance', BL)
          + fiche(1, k.passage, 'Le bon passage', 'et la bonne réponse', BL)
          + temps(k.sans - 0.5, null, fiche(2, k.sans - 0.5, 'Sans réponse', 'sait-il se taire ?', RG))
          + IN(W / 2, tel ? 110 : 100, k.golden, terme('Golden set', 'questions à réponse connue', tel ? 340 : 380), 'stamp', { z: k.taire - 0.4 })
          + IN(W / 2, tel ? 110 : 100, k.taire - 0.4, carton(tel ? 'Sinon, comment savoir|s’il sait se taire ?' : 'Sinon, comment savoir s’il sait se taire ?', tel ? 22 : 27, RG), 'stamp')
          + temps(k.glisse, null, IN(tel ? 420 : 890, tel ? 524 : 390, k.glisse, AMB('bob', 8, 1.8, T(0, 0, '?', { s: 66, f: RG, w: 900 })), 'pop')))
        + temps(p1, null,
          IN(x1, tel ? 110 : 100, k.debut, carton(tel ? 'Au début de la recherche' : 'Au début de la recherche', tel ? 20 : 22, BL), 'rise', { z: tel ? k.fin - 0.3 : undefined })
          + temps(k.debut, tel ? k.fin - 0.3 : null,
            IN(x1, tel ? 178 : 168, k.recall, carton('Recall', tel ? 30 : 36, VE), 'stamp')
            + G(x1, y2 + 40, many(9, (i) => L(`M${-120 + i * 30} -50L${-60 + i * 15} 70`, '#d9c49a', 3)) + many(4, (j) => L(`M${-120 + j * 15} ${-50 + j * 32}Q0 ${-26 + j * 32} ${120 - j * 15} ${-50 + j * 32}`, '#d9c49a', 3)) + corde('M-132-50Q0-26 132-50', 7))
            + many(3, (i) => IN(x1 - 60 + i * 55, y2 + 40, k.recall + 0.2 + i * 0.25, K(0, 0, 0.55, page(70, 84, { lignes: [1] })), 'drop'))
            + `<g data-id="perdu">${K(0, 0, 0.6, page(70, 84, { lignes: [1, 2] }))}</g>`
            + IN(x1, tel ? 468 : 420, k.oublie, carton(tel ? 'Un passage oublié…' : 'Un passage oublié…', tel ? 22 : 24, RG), 'pop')
            + IN(x1, tel ? 524 : 474, k.tri - 0.3, carton(tel ? 'aucun tri ne le ramène' : 'aucun tri ne le fera revenir', tel ? 22 : 24, RG), 'stamp'))
          + temps(k.fin - 0.3, null,
            IN(x2, tel ? 110 : 100, k.fin, carton('À la fin', tel ? 22 : 22, BL), 'rise')
            + IN(x2, tel ? 178 : 168, k.precision, carton('Precision', tel ? 30 : 36, JA), 'stamp')
            + qui(x2 + (tel ? 0 : 0), tel ? 530 : 416, tel ? 170 : 170, k.fin, 'robot', '')
            + [[-110, 40, 1], [110, 40, 0], [-116, -40, 0], [116, -44, 0]].map(([x, y, bon], i) => IN(x2 + x, (tel ? 400 : 320) + y, k.fin + 0.3 + i * 0.25, AMB('bob', bon ? 2 : 11, 1.4 + i * 0.2, K(0, 0, 0.7, page(70, 84, bon ? { lignes: [1, 2], fond: '#d8ffe6' } : { fond: '#ffe3e6' })) + (bon ? '' : G(22, -26, ko(13))), i * 0.3), 'pop')).join('')
            + IN(x2, tel ? 590 : 474, k.distrait - 0.6, carton(tel ? 'Chaque passage inutile|distrait Claude' : 'Un passage inutile distrait Claude', tel ? 21 : 23, RG), 'stamp'))),
      tick(t, $) {
        const p = $('perdu'); if (!p) return; const q = pr(t, k.oublie - 0.5, 1.4, E.in);
        p.setAttribute('transform', `translate(${n(x1 + 120 + q * 20)} ${n(y2 - 60 + q * 200)}) rotate(${n(q * 70)})`); p.style.opacity = t > k.recall + 0.6 ? 1 - pr(t, k.oublie + 0.6, 0.5) * 0.7 : 0;
      },
    };
  };

  /* 11. Le colis de bouée en bouée. */
  plans['Suivre le passage'] = ({ k, W, H, tel }) => {
    const sol = tel ? 668 : 500, p1 = k.pas - 0.5;
    const B = (i) => (tel ? [i % 2 ? 340 : 140, 268 + i * 94] : [150 + i * 220, 336]);
    const ETAPES = [['Index', k.index], ['Recherche', k.recherche], ['Envoyé', k.envoye], ['Réponse', k.reponse]];
    const bouees = ETAPES.map(([nom, a], i) => { const [x, y] = B(i); return IN(x, y, k.prends - 0.2 + i * 0.25, AMB('bob', 4, 2.2, bouee(i + 1), i * 0.23), 'rise') + IN(x, y, a, lueur(0, -45, 70, 70, 'vt') + AMB('bob', 4, 2.2, bouee(i + 1, 'vert'), i * 0.23), 'fade', { z: i === 3 ? k.dernier + 0.2 : undefined }) + (i === 3 ? IN(x, y, k.dernier + 0.2, lueur(0, -45, 80, 80, 'rg') + AMB('bob', 4, 2.2, bouee(4, 'rouge'), 0.7), 'fade') : '') + IN(tel ? x + (i % 2 ? -140 : 140) : x, tel ? y - 22 : y + 60, a - 0.3, carton(nom + ' ?', tel ? 23 : 25, BL), 'pop'); }).join('');
    return {
      html: port(W, H, sol, { hz: tel ? 190 : 220, phare: false, lune: 0.9 })
        + temps(0, p1,
          IN(W / 2, tel ? 110 : 100, k.fausse, carton('Une réponse est fausse', tel ? 25 : 30, RG), 'stamp', { z: k.prends })
          + IN(W / 2, tel ? 166 : 162, k.touche, carton('Ne touche pas au prompt', tel ? 22 : 24, JA), 'pop', { z: k.prends })
          + IN(W / 2, tel ? 110 : 100, k.prends, carton('Suis le bon passage', tel ? 26 : 30, JA), 'rise', { z: k.dernier })
          + bouees
          + `<g data-id="colis" opacity="0">${colis(tel ? 0.85 : 1)}</g>`
          + IN(W / 2, tel ? 110 : 100, k.dernier, carton(tel ? 'Le dernier endroit vu|dit où ça casse' : 'Le dernier endroit où tu le vois dit où ça casse', tel ? 23 : 27, VE), 'stamp'))
        + temps(p1, null,
          IN(W / 2, tel ? 100 : 100, p1 + 0.2, carton('Où ça casse', tel ? 26 : 32, JA), 'rise')
          + IN(tel ? 240 : 250, tel ? 250 : 270, k.pas, R(-(tel ? 210 : 200), -(tel ? 100 : 140), tel ? 420 : 400, tel ? 200 : 280, '#0c1a3a', `rx="20" stroke="${RG}" stroke-width="5"`) + G(tel ? -130 : -84, tel ? 40 : 30, bouee(1, 'rouge')) + T(tel ? 60 : 0, tel ? -50 : -100, 'Pas dans l’index', { s: tel ? 24 : 30, max: 280 }), 'gauche')
          + IN(tel ? 310 : 320, tel ? 262 : 290, k.lu - 0.4, K(0, 0, tel ? 0.7 : 1, page(110, 130, { lignes: [] }) + F('M-40-20l30 24-18 10 44 30', 'none', `stroke="${RG}" stroke-width="7"`)), 'pop')
          + IN(tel ? 310 : 270, tel ? 322 : 388, k.lu, carton('Document mal lu', tel ? 20 : 26, RG), 'stamp')
          + IN(tel ? 240 : 710, tel ? 500 : 270, k.sorti, R(-(tel ? 210 : 200), -(tel ? 100 : 140), tel ? 420 : 400, tel ? 200 : 280, '#0c1a3a', `rx="20" stroke="${JA}" stroke-width="5"`) + G(tel ? -130 : -84, tel ? 40 : 30, bouee(3, 'rouge')) + T(tel ? 60 : 0, tel ? -50 : -100, tel ? 'Sorti, pas envoyé' : 'Sorti, mais pas envoyé', { s: tel ? 24 : 30, max: 300 }), 'droite')
          + IN(tel ? 310 : 766, tel ? 520 : 290, k.tri - 0.5, F('M-60-40H60L18 10V48L-18 34V10Z', U('laiton'), ct(4)), 'pop')
          + IN(tel ? 310 : 710, tel ? 572 : 388, k.tri, carton('C’est le tri', tel ? 22 : 26, JA), 'stamp')),
      tick(t, $) {
        const c = $('colis'); if (!c) return;
        /* Il saute d'une bouée à la suivante, et tombe à l'eau avant la quatrième. */
        const A = [k.colis, k.recherche, k.envoye, k.dernier - 0.4];
        let [x, y] = B(0); y -= 112;
        const entre = pr(t, k.prends, 0.8);
        for (let i = 1; i < 4; i++) { const p = pr(t, A[i] - 0.2, 0.8, E.io); if (p <= 0) break; const [nx, ny] = B(i); const fx = x, fy = y; x = lerp(fx, nx, p); y = lerp(fy, ny - 112, p) - Math.sin(p * Math.PI) * 50; }
        const coule = pr(t, k.dernier + 0.2, 1, E.in);
        c.setAttribute('transform', `translate(${n(x)} ${n(y - (1 - entre) * 200 + coule * 120)}) rotate(${n(coule * 40)})`); c.style.opacity = t > k.prends ? 1 - coule : 0;
      },
    };
  };

  /* 12. La page donnée à la main : l'oracle context. */
  plans['La page à la main'] = ({ k, W, H, tel }) => {
    const sol = tel ? 630 : 472, p1 = k.juste - 0.5;
    const cx = tel ? 370 : 700, by = tel ? 670 : 520, ax = tel ? 90 : 230;
    const panneau = (l, h, c) => R(-l / 2, -h / 2, l, h, '#0c1a3a', `rx="18" stroke="${c}" stroke-width="5"`);
    return {
      html: port(W, H, sol, { lune: 0.5, phare: 0.06 })
        + temps(0, p1,
          qui(ax, by, tel ? 200 : 260, k.test - 0.3, 'albert', '')
          + qui(cx, by, tel ? 200 : 260, 0.2, 'robot', '')
          + IN(W / 2, tel ? 100 : 100, k.test, carton('Un test encore plus rapide', tel ? 23 : 28, BL), 'rise', { z: k.oracle })
          + `<g data-id="don" opacity="0">${page(tel ? 140 : 160, 180, { titre: 'Le bon passage', st: 19, lignes: [1, 2, 3] })}</g>`
          + IN(W / 2, tel ? 490 : 440, k.seul - 0.3, carton('Tout seul', tel ? 24 : 28, JA), 'stamp')
          + IN(W / 2, tel ? 550 : 500, k.memes, carton(tel ? 'Mêmes question|et consignes' : 'Même question, mêmes consignes', tel ? 20 : 23, VI), 'rise')
          + IN(W / 2, tel ? 120 : 110, k.oracle, terme('Oracle context', 'le bon passage, seul', tel ? 360 : 400), 'stamp'))
        + temps(p1, null,
          IN(tel ? 240 : 260, tel ? 270 : 270, k.juste, panneau(tel ? 430 : 390, tel ? 300 : 340, VE) + G(0, tel ? -110 : -126, carton('Il répond juste', tel ? 24 : 28, VE)) + G(tel ? -160 : -140, tel ? -110 : -126, ok(20)), 'gauche')
          + IN(tel ? 240 : 260, tel ? 210 : 196, k.faire, T(0, 0, 'Claude sait faire', { s: tel ? 24 : 28 }), 'fade')
          + IN(tel ? 240 : 260, tel ? 262 : 256, k.avant, carton('Cherche avant lui', tel ? 24 : 28, JA), 'stamp')
          + IN(tel ? 120 : 170, tel ? 350 : 360, k.manquait, R(-46, -52, 92, 100, 'none', `rx="6" stroke="${CR}" stroke-width="4" stroke-dasharray="10 8"`) + T(0, 14, '?', { s: 44 }), 'pop')
          + IN(tel ? 120 : 170, tel ? 420 : 430, k.manquait, carton('il manquait', tel ? 19 : 22, RG), 'rise')
          + IN(tel ? 356 : 360, tel ? 350 : 360, k.noye, many(6, (i) => G(((i * 47) % 90) - 45, ((i * 31) % 50) - 25, K(0, 0, 0.55, page(70, 80, {})))) + K(0, 0, 0.55, page(70, 80, { lignes: [0, 1, 2, 3], fond: '#ffe9a8' })), 'pop')
          + IN(tel ? 356 : 360, tel ? 420 : 430, k.noye, carton('ou noyé', tel ? 19 : 22, RG), 'rise')
          + IN(tel ? 240 : 710, tel ? 546 : 270, k.faux, panneau(tel ? 430 : 390, tel ? 180 : 340, RG) + G(0, tel ? -52 : -126, carton('Encore faux', tel ? 24 : 28, RG)) + G(tel ? -160 : -140, tel ? -52 : -126, ko(20)), 'droite')
          + IN(tel ? 240 : 710, tel ? 576 : 292, k.consignes - 0.4, carton(tel ? 'Là, revois les consignes' : 'Là, oui : les consignes', tel ? 22 : 28, JA), 'stamp')
          + temps(p1, k.avant - 0.3, qui(tel ? 240 : 260, tel ? 390 : 420, tel ? 170 : 220, p1 + 0.2, 'robot', ''))
          + temps(p1, k.faux - 0.3, qui(tel ? 240 : 710, tel ? 660 : 500, tel ? 180 : 240, p1 + 0.4, 'albert', ''))),
      tick(t, $) {
        const d = $('don'); if (!d) return; const p = pr(t, k.main, 1.2, E.io);
        d.setAttribute('transform', `translate(${n(lerp(ax + 40, cx - (tel ? 110 : 160), p))} ${n((tel ? 340 : 270) - Math.sin(p * Math.PI) * 60)}) rotate(${n((1 - p) * -12)})`); d.style.opacity = cl((t - k.main + 0.5) * 3);
      },
    };
  };

  /* 13. Ce qui est arrivé à quai avant de juger ce qui a été dit. */
  plans['Ce qu’il a reçu'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 476, p1 = k.mefie - 0.4;
    const cx = tel ? 340 : 760, cy = tel ? 640 : 506;
    const tole = (l, h, c) => R(-l / 2, -h / 2, l, h, CR, `rx="12" stroke="${c}" stroke-width="6"`);
    const a1 = tel ? [140, 240] : [200, 220], a2 = tel ? [340, 390] : [460, 260];
    return {
      html: port(W, H, sol, { lune: 0.9 })
        + temps(0, p1,
          IN(W / 2, tel ? 100 : 98, k.coupable, carton('Le coupable est ailleurs ?', tel ? 23 : 28, BL), 'rise', { z: k.juger })
          + qui(cx, cy + 16, tel ? 180 : 250, 0.2, 'robot', '')
          + IN(a1[0], a1[1], k.outil, tole(tel ? 220 : 240, 130, '#d9a440') + T(0, -30, 'Un outil', { s: 25, f: '#2c4c78' }) + T(0, 12, 'Prix : faux', { s: 28, f: '#a01c3c', w: 900 }) + T(0, 46, 'sans erreur affichée', { s: 19, f: EN }), 'gauche')
          + temps(k.prix, null, corde(tel ? `M${a1[0]} ${a1[1] + 66}C60 420 150 520 ${cx - 60} ${cy - 100}` : `M${a1[0]} ${a1[1] + 66}C200 520 500 500 ${cx - 70} ${cy - 100}`, 6, k.prix))
          + IN(a2[0], a2[1], k.subagent, tole(tel ? 220 : 230, 140, '#7650c4') + T(0, -36, 'Un subagent', { s: 25, f: '#2c4c78' }) + L('M-80-8H80M-80 34H50', '#8a9db2', 7) + R(-84, 6, 168, 18, '#ffd0d6', `rx="3" stroke="${RG}" stroke-width="2.5" stroke-dasharray="7 5"`) + T(0, 58, 'une ligne oubliée', { s: 19, f: '#a01c3c' }), 'drop')
          + temps(k.ligne, null, corde(tel ? `M${a2[0]} ${a2[1] + 72}C340 500 320 500 ${cx - 20} ${cy - 130}` : `M${a2[0]} ${a2[1] + 72}C470 420 600 420 ${cx - 50} ${cy - 130}`, 6, k.ligne))
          + IN(W / 2, tel ? 110 : 100, k.juger, carton(tel ? 'Avant de juger,|lis ce qu’elle a reçu' : 'Avant de juger, lis ce qu’elle a reçu', tel ? 25 : 31, JA), 'stamp')
          + `<g data-id="lp" opacity="0">${loupe(46)}</g>`)
        + temps(p1, null,
          IN(W / 2, tel ? 110 : 100, k.mefie, carton('Méfie-toi du mot', tel ? 24 : 28, BL), 'rise')
          + IN(W / 2, tel ? 180 : 172, k.hallu - 0.3, terme('Hallucination', 'souvent une conséquence', tel ? 370 : 420), 'stamp')
          + IN(tel ? 130 : 250, tel ? 380 : 340, k.manquait, R(-(tel ? 92 : 120), -80, tel ? 184 : 240, 160, '#0c1a3a', `rx="14" fill-opacity=".8" stroke="${CR}" stroke-width="4" stroke-dasharray="13 10"`) + T(0, -10, 'La page|manquait', { s: tel ? 26 : 30 }), 'gauche')
          + temps(k.manquait + 0.4, null, DRAW(tel ? 'M226 380H250M240 368L256 380L240 392' : 'M376 340H580M556 316L584 340L556 364', JA, 9, k.manquait + 0.4, 0.6))
          + IN(tel ? 356 : 710, tel ? 380 : 340, k.manquait + 0.7, R(-(tel ? 92 : 120), -80, tel ? 184 : 240, 160, CR, `rx="14" stroke="${RG}" stroke-width="6"`) + T(0, -10, 'Claude a|inventé', { s: tel ? 26 : 30, f: EN }), 'droite')
          + IN(tel ? 130 : 250, tel ? 500 : 466, k.cause, carton('la cause', tel ? 25 : 28, JA), 'stamp')
          + IN(tel ? 356 : 710, tel ? 500 : 466, k.consequence, carton(tel ? 'la conséquence' : 'la conséquence', tel ? 23 : 28, RG), 'stamp')
          + qui(W / 2, tel ? 690 : 530, tel ? 140 : 110, p1 + 0.4, 'robot', '')),
      tick(t, $) {
        const l = $('lp'); if (!l) return; const p = pr(t, k.recu - 0.3, 0.9, E.io);
        l.setAttribute('transform', `translate(${n(lerp(-60, cx - (tel ? 100 : 110), p) + Math.sin(t * 2) * 10)} ${n(lerp(200, cy - 120, p))})`); l.style.opacity = cl((t - k.recu + 0.3) * 4);
      },
    };
  };

  /* 14. À toi : le site déménage. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 668 : 506, p1 = k.tableaux - 0.5;
    const rw = tel ? 444 : 640, ry = (i) => (tel ? 376 + i * 88 : 268 + i * 76);
    const ligne = (it, i) => IN(W / 2, ry(i), it.a, R(-rw / 2 + 5, -27, rw, 66, '#04101c', 'rx="12" opacity=".45"') + R(-rw / 2, -33, rw, 66, CR, `rx="12" ${ct(3.5)}`) + C(-rw / 2 + 36, 0, 22, U('laiton'), ct(3)) + T(-rw / 2 + 36, 9, String(i + 1), { s: 25, f: EN, w: 900 }) + T(14, 8, it.txt.replace(/^\d\. /, ''), { s: tel ? 20 : 26, f: EN, max: rw - 150 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.on, ok(26), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.mal, ko(22), 'stamp') : '');
    const vide = (x, y, a) => IN(x, y, a, page(tel ? 120 : 170, tel ? 170 : 210, { titre: 'Tableau' }) + many(3, (j) => many(2, (i) => R((i - 1) * (tel ? 48 : 70), (tel ? -30 : -44) + j * (tel ? 30 : 38), tel ? 48 : 70, tel ? 30 : 38, 'none', 'stroke="#8a9db2" stroke-width="3"'))), 'drop');
    return {
      html: port(W, H, sol, { lune: 0.9, phare: 0.05 })
        + temps(0, p1,
          IN(W / 2, tel ? 90 : 86, k.toi, carton('À toi', tel ? 28 : 32, JA), 'stamp')
          + IN(tel ? 240 : 270, tel ? 160 : 140, k.semaine, carton(tel ? 'Réponses fausses : × 2' : 'Réponses fausses : doublées', tel ? 22 : 24, RG), 'rise')
          + IN(tel ? 240 : 690, tel ? 210 : 140, k.modele - 0.3, carton('Même modèle', tel ? 22 : 24, BL), 'rise')
          + IN(tel ? 240 : 270, tel ? 260 : 190, k.passages, carton(tel ? 'Phrases fidèles aux passages' : 'Phrases fidèles à leurs passages', tel ? 21 : 23, VE), 'rise')
          + IN(tel ? 240 : 690, tel ? 310 : 190, k.demenage - 0.3, carton('Le site a déménagé', tel ? 22 : 24, JA), 'stamp')
          + items.map(ligne).join('')
          + IN(W / 2, tel ? 640 : 506, k.tentante, carton(tel ? 'La 3 est tentante…' : 'La 3 est tentante…', tel ? 24 : 26, VI), 'rise'))
        + temps(p1, null,
          IN(W / 2, tel ? 100 : 100, k.tableaux, carton(tel ? 'Les tableaux n’ont pas|été copiés' : 'Dans le nouveau site, les tableaux manquent', tel ? 23 : 28, RG), 'stamp', { z: k.travail })
          + temps(p1, k.travail - 0.3,
            vide(tel ? 90 : 230, tel ? 300 : 290, k.tableaux) + vide(tel ? 240 : 480, tel ? 300 : 290, k.tableaux + 0.25) + vide(tel ? 390 : 730, tel ? 300 : 290, k.tableaux + 0.5)
            + IN(W / 2, tel ? 450 : 448, k.vides, carton('Les pages sont vides', tel ? 24 : 28, JA), 'stamp')
            + IN(W / 2, tel ? 520 : 508, k.vide - 0.5, carton(tel ? 'En envoyer plus :|plus de vide' : 'En envoyer plus, c’est envoyer plus de vide', tel ? 22 : 23, RG), 'pop'))
          + temps(k.travail - 0.3, null,
            qui(tel ? 120 : 250, tel ? 620 : 510, tel ? 200 : 270, k.travail - 0.3, 'robot', '')
            + IN(tel ? 120 : 250, tel ? 250 : 130, k.travail, carton(tel ? 'Claude fait|son travail' : 'Claude fait son travail', tel ? 22 : 28, VE) + G(0, tel ? 66 : 54, ok(22)), 'stamp')
            + G(tel ? 356 : 690, tel ? 330 : 280, poste(tel ? 180 : 250, 220, sol - (tel ? 330 : 280), { titre: 'Passage', st: 24, txt: '?  ?  ?', s: 30, sur: '#ff9aa4' }))
            + IN(tel ? 356 : 690, tel ? 140 : 130, k.faux - 0.4, carton(tel ? 'Les passages|sont faux' : 'Les passages sont faux', tel ? 22 : 28, RG) + G(tel ? 0 : 196, tel ? 56 : 0, ko(22)), 'stamp'))),
    };
  };

  /* 15. La vieille page s'en va ; vingt-sept, la phrase surlignée. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 630 : 470, p1 = k.retiens - 0.15;
    const px = tel ? 240 : 500, py = tel ? 300 : 260;
    const regles = [[k.montre - 0.6, 'Fais montrer|la phrase', JA], [k.prouve - 0.4, 'Vérifie qu’elle|prouve', BL], [k.jour - 0.4, 'Vérifie qu’elle|est à jour', VE], [k.accepte, 'Accepte « je|ne sais pas »', VI]];
    return {
      html: port(W, H, sol, { lune: 0.88, phare: 0.06 })
        + temps(0, p1,
          qui(tel ? 70 : 130, tel ? 690 : 524, tel ? 150 : 220, k.retire - 0.4, 'albert', '', { z: tel ? k.repose : undefined })
          + [-1, 1].map((s) => G(px + s * 90, sol + 30, pieu(sol + 30 - py - 90))).join('')
          + `<g data-id="vieux">${page(230, 210, { titre: 'Règlement 2023', txt: '25 jours', s: 32, sur: '#ff9aa4' })}</g>`
          + IN(px, py, k.retire + 1, page(tel ? 250 : 270, 210, { titre: 'Règlement 2026', st: 22, txt: '', }), 'drop')
          + qui(tel ? 100 : 820, tel ? 690 : 524, tel ? 150 : 220, k.repose - 0.5, 'employe', 'La serveuse')
          + IN(tel ? 80 : 832, tel ? 520 : 296, k.repose, bulle(tel ? 'Combien de jours ?' : 'Combien de jours de congé ?', BL, tel ? 'g' : 'd', tel ? 19 : 21), 'pop')
          + IN(px, py + 24, k.jours, R(-(tel ? 112 : 120), -36, tel ? 224 : 240, 66, '#0c1a3a', 'rx="8"') + T(0, 12, '27 jours', { s: 38, f: '#fff', w: 900 }), 'stamp')
          + IN(px, py + 24, k.surlignee - 0.5, R(-(tel ? 112 : 120), -36, tel ? 224 : 240, 66, JA, 'rx="8"') + T(0, 12, '27 jours', { s: 38, f: EN, w: 900 }), 'etire')
          + temps(k.surlignee - 0.3, null, qui(tel ? 390 : 300, tel ? 690 : 524, tel ? 150 : 180, k.surlignee - 0.3, 'robot', '') + corde(tel ? `M390 560C420 450 430 340 ${px + 128} ${py + 20}` : `M300 390C290 300 320 270 ${px - 138} ${py + 20}`, 7, k.surlignee) + G(px + (tel ? 128 : -150), py + (tel ? 20 : -20), repere())))
        + temps(p1, null,
          IN(W / 2, tel ? 96 : 100, k.retiens, carton('Retiens la règle', tel ? 28 : 34, JA), 'stamp')
          + regles.map(([a, txt, c], i) => { const x = tel ? 240 : 132 + i * 232, y = tel ? 196 + i * 120 : 270; return IN(x, y, Math.max(a, k.retiens + 0.2 + i * 0.05), R(tel ? -210 : -108, tel ? -52 : -110, tel ? 420 : 216, tel ? 104 : 220, '#0c1a3a', `rx="18" stroke="${c}" stroke-width="5"`) + G(tel ? -160 : 0, tel ? 28 : -14, K(0, 0, tel ? 0.9 : 0.95, bouee(i + 1, 'vert'))) + T(tel ? 44 : 0, tel ? -6 : 50, txt, { s: tel ? 25 : 24, f: '#fff', max: tel ? 300 : 200 }), 'rise'); }).join('')
          + temps(k.accepte, null, tel ? '' : corde('M240 220H256M472 220H488M704 220H720', 6))),
      tick(t, $) {
        const v = $('vieux'); if (!v) return; const p = pr(t, k.retire + 0.2, 1, E.in);
        v.setAttribute('transform', `translate(${n(px - p * 260)} ${n(py + p * 240)}) rotate(${n(-p * 60)})`); v.style.opacity = 1 - pr(t, k.retire + 0.9, 0.35);
      },
    };
  };

  /* 16. Trois amarres pour la suite. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 740;
    const coupe = (txt) => { if (txt.length < 30) return txt; const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: port(W, H, tel ? 660 : 490, { lune: 0.9 }) + IN(W / 2, tel ? 130 : 100, 0, carton('Pour aller plus loin', tel ? 30 : 36, JA), 'pop')
        + items.map((x, i) => { const h = tel ? 116 : 84; return IN(W / 2, (tel ? 266 : 204) + i * (tel ? 140 : 108), x.a, `<a href="#/m/${x.vers}">${R(-w / 2 + 6, -h / 2 + 8, w, h, '#04101c', 'rx="12" opacity=".45"')}${R(-w / 2, -h / 2, w, h, '#0c1a3a', `rx="12" stroke="${U('laiton')}" stroke-width="5"`)}${G(-w / 2 + 44, 24, K(0, 0, 0.9, bouee(i + 1, 'vert')))}${T(20, -h / 2 + (tel ? 30 : 30), x.quoi, { s: 20, f: JA, max: w - 140 })}${T(20, -h / 2 + (tel ? 66 : 64), tel ? coupe(x.titre) : x.titre, { s: tel ? 21 : 25, max: w - 140, lh: 1.15 })}${T(w / 2 - 24, 12, '›', { s: 38, f: JA })}</a>`, 'gauche'); }).join(''),
    };
  };

  /* Le passage d'un plan à l'autre : une vague roule et découvre la scène suivante. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="anc-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#050a22" stop-opacity=".92"/><stop offset="1" stop-color="#050a22" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#anc-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-90, W + 90, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) {
      g.dataset.f = String(tel);
      let d = 'M0-20'; for (let y = -20; y < H; y += 60) d += 'q26 15 0 30t0 30';
      g.innerHTML = L(d, '#1f6a94', 56, 'opacity=".92"') + L(d, '#5fb4dc', 24) + L(d, '#e4faff', 7) + many(12, (i) => C(26 + ((i * 17) % 30), (i * H) / 12 + 20, 3 + (i % 3) * 2, '#e4faff', 'opacity=".8"'));
    }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = p < 1 ? 1 : 0;
  }

  FM.films.ancrage = { defs, plans, dessus, passage, dur: 0.85 };
})();
