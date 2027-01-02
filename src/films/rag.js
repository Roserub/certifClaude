/* « RAG, agentic search ou corpus complet », film « la grande échelle » : la bibliothèque de chêne de la page, son échelle roulante
   sur rail de laiton, son pupitre à lampe verte et ses feuillets numérotés. L'idée qui revient : le rayonnage garde tout,
   Claude ne lit que ce qu'on pose sur son pupitre. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#rag-${id})`;
  const EN = '#12302c', CR = '#fff8e4', OR = '#ffd47a', RG = '#ff6b70', VE = '#7fe3a0', TU = '#6fd8d0', VI = '#c9b0ff', SU = '#ffe14a';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="rag-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="rag-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('salle', ['#061a20', '#0c333b', '#1b4a44', '#0b1a17']) + lg('bois', ['#a86538', '#6a3a1e', '#3f2110']) + lg('boisH', ['#5a2f17', '#c4824a', '#8a4c28', '#3f1f0e'], 1, 0)
    + lg('laiton', ['#fff0b8', '#d9a440', '#7a4e12']) + lg('pap', ['#fffdf2', '#dcebd8']) + lg('abat', ['#4fc0a0', '#1f6b55']) + lg('tapis', ['#14544a', '#0c342f'])
    + halo('h-or', '#ffe9a0', 0.55) + halo('h-vt', '#c8ffd8', 0.34) + halo('h-rg', RG, 0.55);

  /* ---------- Le lieu et ses objets ---------- */
  const lueur = (x, y, rx, ry, c = 'or') => EL(x, y, rx, ry, U('h-' + c));
  const CUIR = ['#a4584a', '#3f7268', '#a8843c', '#5c568a', '#86465c', '#46688a', '#7c7a4c', '#b59a74'];
  /* Une rangée de reliures, posée sur « bas ». */
  function rangee(x0, x1, bas, ht, h, o = 1) {
    let s = '', x = x0;
    while (x < x1 - 8) { const l = 9 + h() * 13, a = ht * (0.66 + h() * 0.32), c = CUIR[(h() * CUIR.length) | 0]; s += R(x, bas - a, l - 1.5, a, c) + R(x + 1, bas - a + 7, l - 3.5, 2.5, '#e9cf8a', 'opacity=".7"') + R(x + 1, bas - 10, l - 3.5, 2, '#e9cf8a', 'opacity=".5"'); x += l; }
    return `<g opacity="${o}">${s}</g>`;
  }
  /* La salle : travées de livres sous leurs arcs, rail de laiton, parquet à partir de « sol ». */
  function salle(W, H, sol, o = {}) {
    const h = des(o.g || 7), lw = 200;
    const travees = many(Math.ceil(W / lw) + 1, (i) => { const x = i * lw - 40 + (o.dx || 0); let s = F(`M${x} ${sol}V128Q${x} 74 ${x + 88} 66Q${x + 176} 74 ${x + 176} 128V${sol}Z`, '#0a211f');
      for (let y = sol - 12; y > 140; y -= 66) s += rangee(x + 10, x + 168, y, 54, h, 0.5) + R(x + 6, y, 164, 7, '#5a3418') + R(x + 6, y, 164, 2, '#d39a58', 'opacity=".5"');
      return s + L(`M${x} ${sol}V128Q${x} 74 ${x + 88} 66Q${x + 176} 74 ${x + 176} 128V${sol}`, '#8a5a30', 7) + R(x + 178, 100, 20, sol - 100, U('boisH'), 'opacity=".85"') + R(x + 174, 94, 28, 10, U('laiton')); });
    const rail = L(`M-10 138H${W + 10}`, '#2a1808', 9) + L(`M-10 138H${W + 10}`, '#d9a440', 5) + L(`M-10 136H${W + 10}`, '#fff0b8', 1.5);
    const plancher = R(-10, sol, W + 20, H - sol + 10, U('bois')) + R(-10, sol, W + 20, 6, '#d39a58') + many(Math.ceil(W / 96) + 1, (i) => L(`M${i * 96} ${sol + 7}L${W / 2 + (i * 96 - W / 2) * 1.6} ${H + 10}`, '#2a140a', 2.5)) + L(`M0 ${sol + 40}H${W}`, '#2a140a', 2, 'opacity=".7"');
    return R(-10, -10, W + 20, H + 20, U('salle')) + travees + rail + R(-10, 60, W + 20, sol - 60, '#041214', `opacity="${o.ombre ?? 0.34}"`) + plancher + lueur(W * (o.lx ?? 0.5), sol - 120, W * 0.4, 210, 'vt') + lueur(W / 2, sol + 40, W * 0.4, 60);
  }
  /* Un feuillet, centré : papier vert pâle, lignes, passages surlignés. */
  function feuille(l, h, o = {}) {
    const q = Math.max(0, Math.floor((h - (o.titre ? 52 : 22)) / 15));
    return R(-l / 2 + 5, -h / 2 + 7, l, h, '#010f12', 'rx="6" opacity=".4"') + R(-l / 2, -h / 2, l, h, o.fond || U('pap'), `rx="6" ${ct(3)}`)
      + (o.titre ? R(-l / 2 + 6, -h / 2 + 6, l - 12, 34, o.c || '#2c7268', 'rx="4"') + T(0, -h / 2 + 30, o.titre, { s: o.st || 20, max: l - 20 }) : '')
      + (o.txt ? T(0, -h / 2 + (o.titre ? 70 : 34) + (o.dy || 0), o.txt, { s: o.s || 22, f: EN, w: 800, max: l - 18 })
        : many(q, (i) => { const y = -h / 2 + (o.titre ? 50 : 14) + i * 15; return (o.sur && o.sur.includes(i) ? R(-l / 2 + 8, y - 3, l - 16, 12, SU) : '') + R(-l / 2 + 12, y, (l - 24) * (0.62 + ((i * 37) % 30) / 80), 5, '#43665e', 'rx="2"'); }));
  }
  /* La pastille d'or numérotée des feuillets de la page. */
  const medaille = (t, r = 18) => C(0, 0, r, U('laiton'), ct(2.5)) + T(0, r * 0.38, String(t), { s: r * 1.15, f: '#3a1a08', w: 900 });
  /* La lampe à abat-jour vert, le pied en (0,0). */
  const lampe = (s = 1, cote = 1) => `<g transform="scale(${s * cote} ${s})">` + F('M-64-104L-130 24H20Z', '#eaffc4', 'opacity=".12"') + L('M0 0C30-40 22-120-56-122', '#3a2408', 11) + L('M0 0C30-40 22-120-56-122', U('laiton'), 7) + F('M-98-100Q-92-140-62-140T-26-100Z', U('abat'), ct(3)) + F('M-94-101H-30L-40-92H-84Z', '#f4ffd0', ct(2)) + C(-62, -142, 7, U('laiton'), ct(2)) + EL(0, 2, 22, 7, U('laiton'), ct(2.5)) + '</g>';
  /* Le pupitre de chêne : le plateau en (0,0), large de l, pieds jusqu'à ht. */
  const pupitre = (l, ht) => EL(0, ht, l * 0.6, 11, '#010f12', 'opacity=".55"') + R(-l / 2 + 10, 8, l - 20, ht - 10, U('bois'), `rx="7" ${ct(3.5)}`)
    + many(3, (i) => { const w = (l - 44) / 3, x = -l / 2 + 22 + i * w; return R(x, 26, w - 8, Math.max(10, ht - 48), 'none', 'rx="4" stroke="#2a140a" stroke-width="3"') + (ht > 70 ? R(x + w / 2 - 16, 40, 24, 8, U('laiton'), ct(1.5)) : ''); })
    + R(-l / 2 - 8, -10, l + 16, 22, U('boisH'), `rx="6" ${ct(3.5)}`) + L(`M${-l / 2} -6H${l / 2}`, '#ffd9a0', 2.5, 'opacity=".8"');
  /* L'échelle roulante, les roulettes en (0,0), haute de h. */
  function echelle(h, l = 70) {
    const barre = (a, b) => L(`M${a} ${-h}L${b} -10`, O, 13) + L(`M${a} ${-h}L${b} -10`, '#c98a4c', 8);
    let s = EL(0, 2, l * 0.9, 9, '#010f12', 'opacity=".5"');
    for (let i = 1; i < h / 34; i++) { const p = i / (h / 34), w = l * (0.6 + 0.4 * p); s += R(-w / 2, -h + p * (h - 10) - 4, w, 9, U('bois'), `rx="2" ${ct(1.8)}`); }
    return s + barre(-l * 0.3, -l * 0.5) + barre(l * 0.3, l * 0.5) + [-1, 1].map((k) => L(`M${k * l * 0.3} ${-h}q2-22 18-12q6 5 2 12`, '#e6b248', 5) + C(k * l * 0.5, -6, 9, U('laiton'), ct(2))).join('');
  }
  /* La plaque de laiton d'un terme officiel. */
  const terme = (mot, sous, l) => { const q = String(sous).split('|').length, h = 66 + q * 24; return lueur(0, 0, l * 0.75, h) + R(-l / 2, -h / 2, l, h, '#0b2a28', `rx="16" stroke="${U('laiton')}" stroke-width="7"`) + R(-l / 2 + 10, -h / 2 + 10, l - 20, h - 20, 'none', 'rx="9" stroke="#e8c36a" stroke-width="1.5"') + [-1, 1].map((k) => C(k * (l / 2 - 17), 0, 4, '#e8c36a')).join('') + T(0, -h / 2 + 49, mot, { s: 40, f: OR, w: 900, max: l - 56 }) + T(0, -h / 2 + 80, sous, { s: 20, w: 600, f: '#d8f5ea', max: l - 44 }); };
  /* Une étiquette de la bibliothèque. */
  const carton = (txt, s = 22, c = '#e8c36a', o = {}) => chip(txt, c, s, { fond: o.fond || '#0b2a28', f: o.f, rx: 10, l: o.l });
  const qui = (x, y, h, a, role, nom, o = {}) => IN(x, y, a, EL(0, 0, h * 0.3, 10, '#010f12', 'opacity=".5"') + perso(role, h, o.o || {}) + (nom ? G(0, 8, plaque(nom, '', 19)) : ''), o.fx || 'rise', o.z == null ? {} : { z: o.z });
  const temps = (a, z, corps, d = 0.45) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  /* Les ciseaux, centrés sur leur axe, la pointe vers la droite. */
  const ciseaux = (s = 1) => `<g transform="scale(${s})">` + [1, -1].map((k) => AMB('sway', 11 * k, 0.8, F(`M-6 ${k * 4}L62 ${-k * 9}L64 ${-k * 3}L4 ${k * 12}Z`, '#e8eef6', ct(2.5)) + C(-30, k * 20, 15, 'none', `stroke="${O}" stroke-width="12"`) + C(-30, k * 20, 15, 'none', 'stroke="#ff7a59" stroke-width="7"') + L(`M-20 ${k * 10}L0 0`, '#ff7a59', 8))).join('') + C(0, 0, 6, U('laiton'), ct(2)) + '</g>';
  /* Une loupe de laiton, le verre en (0,0). */
  const loupe = (r = 34) => L(`M${r * 0.7} ${r * 0.7}L${r * 1.6} ${r * 1.6}`, O, r * 0.42) + L(`M${r * 0.75} ${r * 0.75}L${r * 1.55} ${r * 1.55}`, '#a86538', r * 0.26) + C(0, 0, r, '#dffcff', `fill-opacity=".16" stroke="${O}" stroke-width="${r * 0.24}"`) + C(0, 0, r, 'none', `stroke="${U('laiton')}" stroke-width="${r * 0.15}"`);
  const sablier = (s = 1) => `<g transform="scale(${s})">` + F('M-22-38H22L4 0L22 38H-22L-4 0Z', '#dffcff', `fill-opacity=".25" ${ct(3)}`) + F('M-13-22H13L0-3Z', OR) + F('M-18 34Q0 12 18 34Z', OR) + AMB('flick', 0.9, 0.7, L('M0 0V22', OR, 2.5)) + R(-28, -46, 56, 9, U('laiton'), `rx="3" ${ct(2.5)}`) + R(-28, 37, 56, 9, U('laiton'), `rx="3" ${ct(2.5)}`) + '</g>';
  /* La table de lecture, le dessus en y = 0. */
  const table = (l, ht = 80) => EL(0, ht, l * 0.52, 11, '#010f12', 'opacity=".5"') + [-1, 1].map((k) => R(k * (l / 2 - 34) - 10, 12, 20, ht - 12, U('boisH'), ct(3))).join('') + R(-l / 2, -6, l, 24, U('boisH'), `rx="7" ${ct(3.5)}`) + R(-l / 2 + 16, -12, l - 32, 8, U('tapis'), ct(2));

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Le dîner à Lyon, et le pupitre vide de Claude. */
  plans['Le chiffre inventé'] = ({ k, W, H, tel }) => {
    const sol = tel ? 636 : 470;
    const vx = tel ? 74 : 110, cx = tel ? 196 : 300, ty = tel ? 352 : 396, rx = tel ? 352 : 730, ry = tel ? 520 : 374;
    const fen = tel ? { x: 22, y: 100, w: 240, h: 170 } : { x: 60, y: 92, w: 300, h: 210 };
    const h = des(12);
    const fenetre = F(`M${fen.x} ${fen.y + fen.h}V${fen.y + 60}Q${fen.x + fen.w / 2} ${fen.y - 30} ${fen.x + fen.w} ${fen.y + 60}V${fen.y + fen.h}Z`, '#132a52', `stroke="${U('laiton')}" stroke-width="8"`)
      + many(Math.floor(fen.w / 42), (i) => { const t = 40 + h() * 60, x = fen.x + 12 + i * 42; return R(x, fen.y + fen.h - t - 6, 34, t, '#0a1630') + many(4, (j) => R(x + 5 + (j % 2) * 16, fen.y + fen.h - t + 4 + Math.floor(j / 2) * 18, 8, 9, SU, `opacity="${h() > 0.4 ? 0.85 : 0.15}"`)); })
      + C(fen.x + fen.w * 0.76, fen.y + 50, 15, '#fff3dc') + temps(0, k.comment, G(fen.x + fen.w / 2, fen.y + fen.h - (tel ? 50 : 62), carton('Lyon', tel ? 22 : 24)), 0.01);
    const repas = (x) => EL(x, 0, 30, 8, '#fff8e4', ct(2)) + EL(x, -3, 16, 5, '#ffc861', ct(1.5));
    const bougie = R(-5, -34, 10, 30, '#fff8e4', ct(2)) + AMB('flick', 0.25, 0.5, F('M0-58Q10-44 0-36Q-10-44 0-58Z', '#ffb347')) + lueur(0, -44, 52, 44);
    const diner = qui(vx, ty + (tel ? 62 : 70), tel ? 160 : 200, 0.1, 'virginie', '') + qui(cx, ty + (tel ? 62 : 70), tel ? 154 : 192, k.client - 0.4, 'client', '')
      + G((vx + cx) / 2, ty, R(-(tel ? 110 : 170), 0, tel ? 220 : 340, tel ? 78 : 66, '#f4ead6', `rx="8" ${ct(3.5)}`) + R(-(tel ? 120 : 182), -8, tel ? 240 : 364, 20, '#a4584a', `rx="6" ${ct(3)}`) + repas(-(tel ? 54 : 90)) + repas(tel ? 54 : 90) + G(0, -4, bougie))
      + G(vx, ty + (tel ? 98 : 94), plaque('Virginie', '', 19)) + temps(k.client - 0.4, k.albert - 0.2, G(cx, ty + (tel ? 98 : 94), plaque('Un client', '', 19)));
    /* Le pupitre de Claude : la place de la page est vide. */
    const vide = R(-42, -30, 84, 60, '#06181a', 'rx="6" fill-opacity=".55" stroke="#fff8e4" stroke-width="3" stroke-dasharray="9 8"');
    const claude = temps(k.interroge - 0.3, null, qui(rx, ry + 4, tel ? 160 : 210, k.interroge - 0.3, 'robot', '') + G(rx, ry, pupitre(tel ? 180 : 230, sol - ry)) + G(rx + (tel ? 96 : 124), ry - 10, lampe(tel ? 0.75 : 0.9)) + G(rx, ry + 40, vide) + G(rx, ry + (tel ? 92 : 60), '') );
    const mur = (() => { const q = tel ? 6 : 13, r = tel ? 8 : 6, dx = tel ? 70 : 68, dy = tel ? 58 : 60, ox = (W - (q - 1) * dx) / 2, oy = tel ? 104 : 96; return many(q * r, (i) => IN(ox + (i % q) * dx, oy + Math.floor(i / q) * dy, k.comment + ((i * 7) % (q * r)) * (1.1 / (q * r)), feuille(48, 50), 'pop', { d: 0.3 })); })();
    return {
      html: salle(W, H, sol, { lx: 0.75 }) + temps(0, null, fenetre) + diner + claude
        + IN(vx + (tel ? 0 : 10), tel ? 184 : 176, k.quoi, bulle(tel ? 'C’est quoi, le|plafond pour un repas ?' : 'C’est quoi, le plafond pour un repas ?', TU, 'g', tel ? 19 : 22), 'pop', { z: k.repond })
        + IN(rx + (tel ? 30 : -20), ry - (tel ? 172 : 226), k.repond, bulle('35 euros.', RG, 'd', tel ? 30 : 38), 'pop', { z: k.albert })
        + IN(tel ? 250 : 530, tel ? 300 : 200, k.sur, carton('Sûr de lui', tel ? 24 : 30, RG), 'stamp', { z: k.albert })
        + qui(tel ? 196 : 500, tel ? 676 : 528, tel ? 150 : 186, k.albert - 0.4, 'albert', '')
        + IN(tel ? 220 : 500, tel ? 494 : 306, k.albert, bulle(tel ? 'Un modèle|plus puissant !' : 'Un modèle plus puissant !', OR, 'g', tel ? 20 : 24), 'pop', { z: k.rien })
        + IN(rx, ry - (tel ? 168 : 218), k.albert + 1, AMB('bob', 3, 1.4, F('M-40 0L-34-28L-16-10L0-36L16-10L34-28L40 0Z', U('laiton'), ct(3))), 'drop')
        + IN(tel ? 240 : 520, tel ? 300 : 190, k.rien, carton('Ça ne changera rien', tel ? 24 : 30, RG) + G(tel ? 130 : 170, -26, ko(22)), 'stamp', { z: k.comment })
        + IN(rx, ry + 40, k.manque, AMB('pulse', 0.07, 0.9, lueur(0, 0, 100, 76, 'rg') + R(-46, -33, 92, 66, 'none', `rx="7" stroke="${RG}" stroke-width="5"`) + T(0, 12, '?', { s: 36, f: '#fff' })), 'pop')
        + IN(rx - (tel ? 30 : 0), tel ? 440 : 100, k.manque, carton('Il manque une page', tel ? 22 : 28, RG), 'stamp', { z: k.comment })
        + temps(k.comment, null, R(0, 0, W, H, '#041214', 'opacity=".9"') + mur)
        + IN(W / 2, H / 2, k.comment + 0.5, R(-(tel ? 220 : 330), -78, tel ? 440 : 660, 156, '#0b2a28', `rx="20" stroke="${U('laiton')}" stroke-width="7"`) + T(0, -14, tel ? 'Comment lui donner|la bonne page ?' : 'Comment lui donner la bonne page ?', { s: tel ? 34 : 36, f: CR }) + T(0, tel ? 62 : 46, '', { s: 20 }), 'pop')
        + IN(W / 2, tel ? 580 : 440, k.milliers, lueur(0, 0, 130, 120) + K(0, 0, 1, feuille(72, 90, { sur: [1, 2] })) + G(34, -44, medaille(1)), 'drop'),
    };
  };

  /* 2. L'élève à l'examen, puis le livre de trois mille pages et celui qui choisit. */
  plans['À livre ouvert'] = ({ k, W, H, tel }) => {
    const sol = tel ? 630 : 470, cx = tel ? 240 : 480, ty = tel ? 500 : 384;
    const livreOuvert = F('M-130 8Q-66-26 0 8Q66-26 130 8L120-60Q62-92 0-60Q-62-92-120-60Z', U('pap'), ct(3)) + L('M0 8V-60', '#8a6a34', 3) + many(4, (i) => L(`M-100 ${-48 + i * 13}Q-60 ${-66 + i * 13}-14 ${-46 + i * 13}M14 ${-46 + i * 13}Q60 ${-66 + i * 13} 100 ${-48 + i * 13}`, '#43665e', 3));
    const pile = (x, y, q, s = 1) => { const h = des(31); return K(x, y, s, many(q, (i) => { const l = 120 + h() * 50, dx = (h() - 0.5) * 26; return R(-l / 2 + dx, -(i + 1) * 22, l, 21, CUIR[i % CUIR.length], `rx="3" ${ct(2.5)}`) + R(-l / 2 + dx + 12, -(i + 1) * 22 + 3, 7, 15, '#e9cf8a') + R(l / 2 + dx - 14, -(i + 1) * 22 + 3, 8, 15, CR); })); };
    const fin = k.mille - 0.5;
    const ex = tel ? 240 : 480;
    const eleve = qui(ex, ty + 14, tel ? 190 : 210, k.eleve - 0.6, 'robot', '') + G(cx, ty, table(tel ? 380 : 420, sol - ty)) + G(cx + (tel ? 150 : 172), ty - 12, lampe(0.75))
      + temps(0, k.ouvert, G(cx - (tel ? 30 : 60), ty - 30, `<g transform="scale(1 .55) rotate(-4)">${feuille(120, 130, { titre: 'Examen', st: 22 })}</g>`));
    /* L'échelle et le bibliothécaire : il choisit trois feuillets. */
    const ex2 = tel ? 380 : 780;
    const feuillets = [0, 1, 2].map((i) => { const de = [ex2 - 30, tel ? 250 + i * 40 : 190 + i * 40], a = [cx + (i - 1) * (tel ? 100 : 106), ty - 44]; return `<g data-id="fl${i}" data-de="${de}" data-a2="${a}" opacity="0">${feuille(78, 94, { sur: [1, 2] })}${G(30, -44, medaille(i + 1, 18))}</g>`; }).join('');
    return {
      html: salle(W, H, sol)
        + temps(0, fin + 0.1, eleve
          + IN(W / 2, tel ? 90 : 92, k.eleve, carton(tel ? 'Un excellent élève' : 'Un excellent élève, à un examen', tel ? 22 : 25), 'rise', { z: k.deviner })
          + IN(tel ? 76 : 190, tel ? 280 : 250, k.jamais, K(0, 0, 0.9, R(-62, -74, 124, 148, '#a4584a', `rx="8" ${ct(4)}`) + R(-62, -74, 16, 148, '#5a241e') + T(6, -10, 'Le cours', { s: 24 }) + T(6, 26, 'jamais lu', { s: 22, f: SU })), 'drop', { z: k.coeur })
          + many(3, (i) => IN(cx + [-80, 96, 130][i] * (tel ? 1 : 1.3), tel ? [210, 230, 320][i] : [190, 170, 260][i], k.deviner + i * 0.35, AMB('bob', 7, 1.6 + i * 0.2, T(0, 0, '?', { s: 62 - i * 8, f: OR, w: 900 })), 'pop', { z: k.coeur }))
          + IN(ex, ty - (tel ? 178 : 196), k.meilleur, F('M-62 0L0-22L62 0L0 22Z', '#1b1530', ct(3)) + R(-26, 6, 52, 20, '#1b1530', ct(3)) + L('M40 8V40', OR, 4) + C(40, 44, 7, OR), 'drop', { z: k.coeur })
          + IN(W / 2, tel ? 140 : 100, k.meilleur, carton(tel ? 'Il devine mieux,|c’est tout' : 'Il devine mieux, c’est tout', tel ? 24 : 26, RG), 'stamp', { z: k.coeur })
          + temps(k.coeur, k.ouvert, pile(tel ? 90 : 190, sol + 30, 8, tel ? 0.75 : 0.95) + many(4, (i) => IN(lerp(tel ? 110 : 230, ex - 70, i / 4), ty - (tel ? 180 : 160) - Math.sin((i + 0.6) / 4 * Math.PI) * 70, k.coeur + 0.2 + i * 0.25, AMB('bob', 5, 1.2, K(0, 0, 0.7, feuille(56, 70)), i * 0.2), 'pop')))
          + IN(W / 2, tel ? 140 : 100, k.coeur, carton('Tout par cœur ?', tel ? 24 : 27), 'pop', { z: k.recommencer })
          + IN(tel ? 380 : 760, tel ? 270 : 240, k.recommencer, AMB('spin', 80, 2, L('M-46 0A46 46 0 0 1 32-33M46 0A46 46 0 0 1-32 33', OR, 12) + F('M44-46L36-18L16-40Z', OR) + F('M-44 46L-36 18L-16 40Z', OR)), 'pop', { z: k.ouvert })
          + IN(W / 2, tel ? 140 : 100, k.recommencer, carton(tel ? 'À refaire à chaque|changement' : 'À refaire à chaque changement', tel ? 24 : 27, RG), 'stamp', { z: k.ouvert })
          + IN(cx - (tel ? 30 : 40), ty - 14, k.ouvert, lueur(0, -40, 180, 110) + livreOuvert, 'pop')
          + IN(W / 2, tel ? 140 : 100, k.ouvert, carton('Examen à livre ouvert', tel ? 24 : 30, VE), 'stamp')
          + temps(k.lit, null, R(cx - (tel ? 124 : 134), ty - 50, 90, 12, SU, 'opacity=".85"') + G(cx + (tel ? 140 : 150), ty - (tel ? 170 : 160), ok(28))))
        + temps(fin, null,
          IN(tel ? 110 : 220, sol + (tel ? 40 : 40), k.mille, pile(0, 0, tel ? 17 : 14, tel ? 0.9 : 1), 'leve', { d: 1 })
          + IN(tel ? 128 : 220, tel ? 250 : 116, k.mille + 0.3, carton('3 000 pages', tel ? 30 : 36, OR), 'stamp', { z: k.rag - 0.3 })
          + IN(ex2, sol + 20, k.choisit - 0.5, echelle(tel ? 420 : 340, 96), 'droite')
          + IN(ex2, tel ? 370 : 268, k.choisit, perso('employe', tel ? 150 : 160) + G(36, -70, K(0, 0, 0.7, loupe(30))), 'drop')
          + G(cx, ty, table(tel ? 340 : 380, sol - ty)) + IN(cx, ty - 130, k.juste, '', 'fade')
          + IN(ex2 - (tel ? 140 : 190), tel ? 150 : 130, k.choisit, carton(tel ? 'Quelqu’un|choisit' : 'Quelqu’un qui choisit', tel ? 22 : 26), 'pop', { z: k.rag })
          + feuillets
          + IN(W / 2, tel ? 150 : 150, k.rag, terme('RAG', tel ? 'chercher, puis répondre' : 'chercher, puis répondre', tel ? 360 : 400), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('fl' + i); if (!g) continue; const [x0, y0] = g.dataset.de.split(',').map(Number), [x1, y1] = g.dataset.a2.split(',').map(Number), p = pr(t, k.juste - 0.4 + i * 0.25, 0.8, E.io); g.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p) - Math.sin(p * Math.PI) * 70)}) rotate(${n((1 - p) * 30 + (i - 1) * 5 * p)})`); g.style.opacity = cl((t - (k.juste - 0.4 + i * 0.25)) * 6); }
      },
    };
  };

  /* 3. Avant : on découpe et on étiquette. À chaque question : on cherche, on garde, Claude répond. */
  plans['Préparer les fiches'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 478, fin = k.puis - 0.5;
    const bx = tel ? 120 : 190, by = tel ? 286 : 270;
    const livre = R(-80, -106, 160, 212, '#3f7268', `rx="10" ${ct(4)}`) + R(-80, -106, 22, 212, '#183832') + R(-40, -70, 100, 40, CR, `rx="4" ${ct(2)}`) + T(10, -43, 'Le livre', { s: 22, f: EN }) + R(72, -98, 12, 196, CR, ct(2));
    const fiches = [0, 1, 2, 3].map((i) => { const x = tel ? 68 + i * 114 : 420 + i * 134, y = tel ? 428 : 250; return IN(x, y, k.decoupe + 0.5 + i * 0.3, feuille(tel ? 96 : 108, 130) + G(0, -66, medaille(i + 1, 18)), 'pop'); }).join('');
    const etiq = [[k.source, 'D’où elle vient', TU], [k.date, 'Sa date', OR], [k.droit, 'Qui peut la lire', VI]];
    const etiqs = etiq.map(([a, txt, c], i) => { const x = tel ? 240 : 240 + i * 240, y = tel ? 528 + i * 50 : 424; return IN(x, y, a, L('M-104-8L-86 0', '#e8c36a', 3) + chip(txt, c, tel ? 22 : 24, { fond: '#0b2a28', l: tel ? 260 : 210, rx: 8 }) + C(tel ? -114 : -90, 0, 5, c), 'drop'); }).join('');
    /* La question, l'échelle dans les rayons, le pupitre. */
    const qx = tel ? 120 : 130, ex = tel ? 360 : 400, px = tel ? 240 : 720, py = tel ? 560 : 370;
    const vol = [0, 1, 2, 3, 4].map((i) => `<g data-id="v${i}" opacity="0">${feuille(62, 76, { sur: [1] })}</g>`).join('');
    return {
      html: salle(W, H, sol)
        + temps(0, fin,
          IN(W / 2, tel ? 96 : 96, k.avant, carton('Avant l’examen : on prépare', tel ? 22 : 27, OR), 'rise')
          + G(bx, sol - 40, table(tel ? 220 : 280, 70)) + IN(bx, by + (tel ? 0 : 30), 0.2, livre, 'drop')
          + IN(bx - 40, by + (tel ? 0 : 30), k.decoupe - 0.3, ciseaux(1.4), 'gauche', { z: k.source })
          + temps(k.decoupe, null, DRAW(`M${bx - 88} ${by + (tel ? 0 : 30)}H${bx + 96}`, RG, 4, k.decoupe, 0.8, 'stroke-linecap="round"'))
          + fiches + etiqs
          + IN(W / 2, tel ? 150 : 140, k.oublies, carton(tel ? 'Pas noté : personne|ne le devinera' : 'Pas noté ici : personne ne le devinera', tel ? 22 : 26, RG), 'stamp'))
        + temps(fin, null,
          IN(W / 2, tel ? 96 : 96, k.puis, carton('À chaque question', tel ? 24 : 28, TU), 'rise')
          + IN(qx, tel ? 206 : 240, k.puis, feuille(tel ? 150 : 170, 100, { txt: 'Question|?', s: 24, dy: -2 }), 'gauche')
          + IN(ex, tel ? 420 : sol + 12, k.cherche - 0.4, echelle(tel ? 260 : 320, 80), 'droite')
          + IN(ex, tel ? 244 : 270, k.cherche, AMB('bob', 14, 1.8, loupe(34)), 'pop')
          + IN(tel ? 100 : ex - 120, tel ? 270 : 300, k.cherche, carton('1. Chercher', tel ? 21 : 24), 'pop')
          + qui(tel ? 396 : 866, py + 10, tel ? 150 : 200, k.puis + 0.5, 'robot', '')
          + G(px, py, pupitre(tel ? 380 : 300, sol - py)) + vol
          + IN(tel ? 112 : 720, tel ? 470 : 436, k.garde, carton('2. Garder les meilleures', tel ? 19 : 22), 'pop', { z: tel ? k.une : undefined })
          + IN(tel ? 420 : 800, tel ? 426 : 128, k.claude, bulle('3. Réponse', VE, 'd', tel ? 21 : 26), 'pop')
          + IN(tel ? 226 : 270, tel ? 680 : 520, k.une, carton(tel ? '1 recherche, 1 réponse' : '1 recherche, 1 réponse', tel ? 23 : 25, OR), 'stamp')
          + IN(tel ? 60 : 530, tel ? 660 : 456, k.rapide, sablier(tel ? 0.9 : 0.95), 'drop')
          + many(3, (i) => IN(tel ? 380 + i * 30 : 830 + i * 34, tel ? 664 : 474, k.coute + i * 0.2, AMB('bob', 3, 1.3, piece(18), i * 0.3), 'drop'))),
      tick(t, $) {
        for (let i = 0; i < 5; i++) {
          const g = $('v' + i); if (!g) continue;
          const garde = i === 0 || i === 2 || i === 4, j = i / 2;
          const p = pr(t, k.cherche + 0.4 + i * 0.16, 0.8, E.io), q = pr(t, k.garde + 0.2, 0.7, E.io), r = pr(t, k.garde, 0.5);
          const x0 = ex, y0 = 200 + i * 20, x1 = tel ? 80 + i * 80 : 480 + i * 66, y1 = tel ? 420 : 250;
          const x2 = garde ? px + (j - 1) * (tel ? 100 : 82) : x1, y2 = garde ? py - 44 : y1 + 80;
          g.setAttribute('transform', `translate(${n(lerp(lerp(x0, x1, p), x2, q))} ${n(lerp(lerp(y0, y1, p), y2, q))}) rotate(${n((i - 2) * 6 * (1 - q))})`);
          g.style.opacity = t < k.cherche + 0.4 + i * 0.16 ? 0 : garde ? 1 : 1 - r;
        }
      },
    };
  };

  /* 4. La fiche 12 sans son exception ; les ciseaux ; trois façons de couper. */
  plans['Le mauvais coup de ciseaux'] = ({ k, W, H, tel }) => {
    const sol = tel ? 650 : 486, p1 = k.ciseaux - 0.4, p2 = k.coupe - 0.4, p3 = k.repete - 0.4, p4 = k.petite - 0.4;
    const w = tel ? 400 : 430;
    const fiche12 = feuille(w, 116, { titre: 'Fiche 12', st: 23, txt: 'Un repas : 25 euros maximum.', s: 25 });
    const fiche13 = feuille(w, 116, { titre: 'Fiche 13', c: '#a4584a', st: 23, txt: 'Sauf avec un client : 60 euros.', s: 25 });
    const fx = tel ? 240 : 360, f1y = tel ? 250 : 210, f2y = tel ? 460 : 376;
    /* Le long rouleau, coupé à ses propres titres. */
    const doc = (() => { const dw = tel ? 280 : 360, x = W / 2; const secs = [[k.titre, 'Titre'], [k.article, 'Article'], [k.section, 'Section']]; return G(x, 0, R(-dw / 2, tel ? 170 : 136, dw, tel ? 440 : 340, U('pap'), `rx="8" ${ct(3.5)}`) + secs.map(([a, nom], i) => { const y = (tel ? 190 : 150) + i * (tel ? 142 : 108); return R(-dw / 2 + 20, y, 150, 30, '#2c7268', 'rx="5"') + T(-dw / 2 + 95, y + 22, nom, { s: 20 }) + many(tel ? 5 : 3, (j) => R(-dw / 2 + 20, y + 44 + j * 17, (dw - 50) * (0.7 + ((j * 29 + i) % 30) / 100), 6, '#43665e', 'rx="2"')) + (i ? temps(a, null, DRAW(`M${-dw / 2 - 46} ${y - 10}H${dw / 2 + 30}`, RG, 4, a, 0.5) + IN(-dw / 2 - 50, y - 10, a, ciseaux(0.75), 'gauche')) : IN(-dw / 2 - 40, y + 16, a, ok(18), 'stamp')); }).join('')); })();
    const moitie = (titre) => feuille(tel ? 300 : 320, 190, { titre, st: 22 });
    const ov = (() => { const a = tel ? [200, 270] : [290, 280], b = tel ? [280, 500] : [670, 280], bande = (y) => R(-(tel ? 138 : 148), y - 15, tel ? 276 : 296, 34, SU, 'rx="5"') + T(0, y + 9, 'la même phrase', { s: 20, f: EN }); return IN(a[0], a[1], p3, moitie('Fiche A') + temps(k.repete, null, bande(64)), 'gauche') + IN(b[0], b[1], p3, moitie('Fiche B') + temps(k.suivante - 0.6, null, bande(-34)), 'droite') + temps(k.suivante - 0.6, null, DRAW(tel ? `M${a[0] - 150} ${a[1] + 66}C20 400 60 470 ${b[0] - 150} ${b[1] - 34}` : `M${a[0] + 150} ${a[1] + 66}C520 360 440 246 ${b[0] - 152} ${b[1] - 34}`, OR, 6, k.suivante - 0.6, 0.7)); })();
    const pf = (() => { const sx = tel ? 140 : 280, sy = tel ? 460 : 300, gx = tel ? 300 : 670, gy = tel ? 280 : 300; return IN(sx, sy, p4, feuille(110, 80, { sur: [0, 1] }), 'pop') + IN(sx, sy + 70, k.petite, carton('Chercher : petite fiche', tel ? 19 : 22, TU), 'rise')
      + IN(sx - 34, sy - 24, k.petite, AMB('bob', 6, 1.6, loupe(40)), 'pop') + temps(k.entiere - 0.5, null, DRAW(tel ? `M${sx + 40} ${sy - 50}Q${sx + 130} ${sy - 80} ${gx} ${gy + 120}` : `M${sx + 80} ${sy}H${gx - 160}`, OR, 7, k.entiere - 0.5, 0.6))
      + IN(gx, gy, k.entiere, feuille(tel ? 230 : 260, tel ? 200 : 240, { titre: 'Section entière', sur: [3, 4] }), 'stamp') + IN(gx, gy + (tel ? 136 : 150), k.entiere, carton('Donner : la section', tel ? 19 : 22, VE), 'rise'); })();
    return {
      html: salle(W, H, sol)
        /* La fiche douze, bien citée, et fausse. */
        + temps(0, p1,
          qui(tel ? 62 : 730, tel ? 668 : 466, tel ? 134 : 220, k.repose - 0.4, tel ? 'virginie' : 'robot', '')
          + qui(tel ? 420 : 880, tel ? 668 : 478, tel ? 134 : 200, k.repose - 0.2, tel ? 'robot' : 'virginie', '')
          + IN(tel ? 160 : 820, tel ? 140 : 170, k.repose, bulle(tel ? 'Le plafond|pour un repas ?' : 'Le plafond ?', TU, 'd', tel ? 19 : 22), 'pop', { z: k.douze + 1 })
          + IN(fx, f1y, k.douze, fiche12, 'drop') + IN(fx - w / 2 + 6, f1y - 58, k.douze + 0.4, medaille(12, 22), 'pop')
          + IN(tel ? 380 : 700, tel ? 556 : 180, k.maximum, bulle('25 euros.', OR, tel ? 'd' : 'g', tel ? 26 : 30), 'pop', { z: k.cite })
          + IN(tel ? 380 : 700, tel ? 556 : 180, k.cite, bulle(tel ? 'Source :|fiche 12' : 'Source : fiche 12', VE, tel ? 'd' : 'g', tel ? 22 : 26), 'pop', { z: k.faux })
          + IN(fx + w / 2 - 30, f1y + 54, k.cite + 0.5, ok(28), 'stamp', { z: k.faux })
          + IN(fx, f1y + (tel ? 100 : 90), k.faux, carton('Et c’est faux', tel ? 34 : 40, RG, { fond: '#4e0a1e' }), 'stamp', { z: k.treize })
          + IN(fx, f2y, k.treize, fiche13, 'drop') + IN(fx - w / 2 + 6, f2y - 58, k.treize + 0.3, medaille(13, 22), 'pop')
          + IN(fx, f2y + (tel ? 96 : 84), k.soixante, carton(tel ? 'La règle avait une exception' : 'La règle avait une exception', tel ? 20 : 24, RG), 'rise'))
        /* Les ciseaux passent entre la règle et son exception. */
        + temps(p1, p2,
          IN(W / 2, tel ? 240 : 190, p1, fiche12, 'rise') + IN(W / 2, tel ? 420 : 370, p1, fiche13, 'rise')
          + temps(k.ciseaux, null, DRAW(`M${(W - w) / 2 - 20} ${tel ? 330 : 280}H${(W + w) / 2 + 20}`, RG, 5, k.ciseaux, 1.1))
          + `<g data-id="cis" opacity="0">${ciseaux(1.3)}</g>`
          + IN(W / 2, tel ? 120 : 106, k.ciseaux, carton(tel ? 'Coupé entre la règle|et son exception' : 'Coupé entre la règle et son exception', tel ? 22 : 26, RG), 'rise', { z: k.chunking })
          + IN(W / 2, tel ? 560 : 476, k.chunking, terme('Chunking', 'découper en fiches', tel ? 360 : 380), 'stamp'))
        + temps(p2, p3, doc + IN(W / 2, tel ? 110 : 96, k.coupe, carton(tel ? 'Couper là où ça se coupe|tout seul' : 'Couper là où le document se coupe tout seul', tel ? 21 : 25, TU), 'rise'))
        + temps(p3, p4, ov + IN(W / 2, tel ? 110 : 100, k.repete, carton(tel ? 'Répéter la fin au début|de la suivante' : 'Répéter la fin au début de la suivante', tel ? 22 : 26, VI), 'rise')
          + IN(W / 2, tel ? 660 : 456, k.suivante, carton('Le recouvrement : overlap', tel ? 22 : 26, OR), 'stamp'))
        + temps(p4, null, pf + IN(W / 2, tel ? 110 : 100, p4, carton(tel ? 'Petit pour chercher,|grand pour lire' : 'Petit pour chercher, grand pour lire', tel ? 22 : 26, OR), 'rise')),
      tick(t, $) {
        const c = $('cis'); if (c) { const p = pr(t, k.ciseaux, 1.1, E.io); c.setAttribute('transform', `translate(${n(lerp((W - w) / 2 - 40, (W + w) / 2 + 30, p))} ${tel ? 330 : 280})`); c.style.opacity = t > k.ciseaux - 0.2 && t < k.chunking ? 1 : 0; }
      },
    };
  };

  /* 5. Aucun mot en commun ; une carte déroulée sur la table ; l'embedding. */
  plans['Chercher par le sens'] = ({ k, W, H, tel }) => {
    const sol = tel ? 660 : 492, p1 = k.carte - 0.5;
    const m = tel ? { x: 24, y: 160, w: 432, h: 390 } : { x: 130, y: 100, w: 700, h: 340 };
    const carte = (id, fond) => R(m.x, m.y, m.w, m.h, fond, `rx="10" ${ct(4)}`) + R(m.x - 10, m.y - 8, 22, m.h + 16, U('boisH'), `rx="10" ${ct(3)}`) + R(m.x + m.w - 12, m.y - 8, 22, m.h + 16, U('boisH'), `rx="10" ${ct(3)}`)
      + many(5, (i) => L(`M${m.x + 20} ${m.y + 30 + i * (m.h - 60) / 4}q${m.w / 4} -22 ${m.w / 2 - 20} 0t${m.w / 2 - 20} 0`, '#8a6a34', 1.6, 'opacity=".35"')) + many(6, (i) => L(`M${m.x + 40 + i * (m.w - 80) / 5} ${m.y + 16}v${m.h - 32}`, '#8a6a34', 1.4, 'stroke-dasharray="4 8" opacity=".4"'));
    const P = (u, v) => [m.x + u * m.w, m.y + v * m.h];
    const pts = tel
      ? [[0.34, 0.24, '« ne chauffe plus »', TU], [0.6, 0.38, '« en panne »', VI], [0.64, 0.84, '« facture »', RG], [0.3, 0.68, '', OR], [0.8, 0.62, '', OR]]
      : [[0.22, 0.3, '« ne chauffe plus »', TU], [0.42, 0.44, '« en panne »', VI], [0.8, 0.76, '« facture »', RG], [0.66, 0.22, '', OR], [0.24, 0.8, '', OR]];
    const pin = (c, txt) => EL(0, 2, 10, 4, '#010f12', 'opacity=".4"') + L('M0 0V-22', O, 4) + C(0, -30, 13, c, ct(3)) + C(-4, -34, 4, '#fff', 'opacity=".7"') + (txt ? G(0, 24, chip(txt, c, tel ? 19 : 21, { fond: '#0b2a28', rx: 8 })) : '');
    const motif = (a, qui_, c) => IN(0, 0, a, feuille(tel ? 360 : 340, 140, { titre: qui_, c, st: 21 }), 'drop');
    const fa = tel ? [240, 240] : [250, 240], fb = tel ? [240, 450] : [710, 240];
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          IN(W / 2, tel ? 106 : 106, 0.2, carton('Comment retrouver une fiche ?', tel ? 22 : 27), 'rise')
          + G(fa[0], fa[1], motif(k.raclette - 0.4, 'Un client écrit', '#2c7268') + temps(k.raclette, null, T(0, 34, '« Ma raclette ne chauffe plus. »', { s: tel ? 22 : 21, f: EN, max: tel ? 340 : 320 })))
          + G(fb[0], fb[1], motif(k.panne - 0.4, 'La fiche dit', '#5c568a') + temps(k.panne, null, T(0, 34, '« Appareil en panne. »', { s: 24, f: EN })))
          + IN(W / 2, tel ? 346 : 360, k.aucun, carton('Aucun mot en commun', tel ? 25 : 30, RG, { fond: '#4e0a1e' }), 'stamp')
          + qui(tel ? 240 : 480, tel ? 690 : 530, tel ? 130 : 130, k.aucun + 0.2, 'client', ''))
        + temps(p1, null,
          carte('a', '#f4e3bd')
          + pts.map(([u, v, txt, c], i) => `<g data-id="p${i}" opacity="0">${pin(c, txt)}</g>`).join('')
          + IN(W / 2, tel ? 106 : 74, k.carte, carton('Chaque texte : une position', tel ? 22 : 24, OR), 'rise', { z: k.meme })
          + temps(k.cote, k.meme, DRAW(tel ? `M${P(0.16, 0.12).join(' ')}Q${P(0.9, 0.06).join(' ')} ${P(0.84, 0.44).join(' ')}Q${P(0.6, 0.56).join(' ')} ${P(0.16, 0.34).join(' ')}Q${P(0.04, 0.2).join(' ')} ${P(0.16, 0.12).join(' ')}` : `M${P(0.08, 0.18).join(' ')}Q${P(0.44, 0.08).join(' ')} ${P(0.58, 0.44).join(' ')}Q${P(0.46, 0.68).join(' ')} ${P(0.1, 0.48).join(' ')}Q${P(0.02, 0.3).join(' ')} ${P(0.08, 0.18).join(' ')}`, '#2c7268', 5, k.cote, 0.8, 'stroke-dasharray="1 1"'))
          + IN(W / 2, tel ? 608 : 486, k.embedding, terme('Embedding', 'une position selon le sens', tel ? 380 : 400), 'stamp', { z: k.meme })
          + temps(k.change - 0.2, null, carte('b', '#d5d0f4') + many(4, (i) => IN(...P(0.16 + i * 0.22, 0.14), k.change + i * 0.12, T(0, 0, '✦', { s: 30, f: '#5c568a' }), 'pop')))
          + [0, 1, 2, 3, 4].map((i) => `<g data-id="r${i}" opacity="0">${pin(pts[i][3], pts[i][2])}</g>`).join('')
          + IN(W / 2, tel ? 106 : 74, k.meme, carton('La même carte pour tout le monde', tel ? 20 : 24, OR), 'rise', { z: k.replacer - 0.3 })
          + IN(W / 2, tel ? 106 : 74, k.replacer - 0.3, carton(tel ? 'Nouvelle carte : replacer|toutes les fiches' : 'Nouvelle carte : il faut replacer toutes les fiches', tel ? 21 : 24, RG), 'stamp')
          + IN(W / 2, tel ? 620 : 486, k.change, carton('Autre modèle, autre carte', tel ? 22 : 24, VI), 'rise')),
      tick(t, $) {
        pts.forEach(([u, v], i) => {
          const a = k.carte + (i < 2 ? i * 0.4 : i === 2 ? k.cote - k.carte + 0.8 : 0.8 + i * 0.15), g = $('p' + i), r = $('r' + i); if (!g || !r) return;
          const p = pr(t, a, 0.9, E.io), [x, y] = P(u, v), s = [tel ? 240 : 480, H + 40];
          g.setAttribute('transform', `translate(${n(lerp(s[0], x, p))} ${n(lerp(s[1], y, p) - Math.sin(p * Math.PI) * 80)})`); g.style.opacity = t > a && t < k.change ? 1 : 0;
          /* Sur la nouvelle carte, chacun cherche sa nouvelle place, une à une. */
          const q = pr(t, k.replacer - 0.2 + i * 0.3, 0.8, E.io), [nx, ny] = P(...(tel ? [[0.62, 0.74], [0.4, 0.86], [0.4, 0.3], [0.72, 0.42], [0.24, 0.5]] : [[0.72, 0.62], [0.54, 0.74], [0.26, 0.32], [0.46, 0.28], [0.8, 0.32]])[i]);
          r.setAttribute('transform', `translate(${n(lerp(x, nx, q))} ${n(lerp(y, ny, q) - Math.sin(q * Math.PI) * 60)})`); r.style.opacity = t >= k.change ? 1 : 0;
        });
      },
    };
  };

  /* 6. La pièce 2041 contre la 2014, puis les deux listes qui se mêlent. */
  plans['Chercher le mot exact'] = ({ k, W, H, tel }) => {
    const sol = tel ? 650 : 486, p1 = k.ajoute - 0.5;
    const piece_ = (num, c) => { let d = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 60 : 74; d += `${i ? 'L' : 'M'}${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}`; } return F(d + 'Z', c, ct(4)) + C(0, 0, 44, '#fff8e4', ct(3)) + T(0, 11, num, { s: 32, f: EN, w: 900 }); };
    const lw = tel ? 206 : 240, xa = tel ? 124 : 180, xb = tel ? 356 : 780, ly = tel ? 220 : 180, pas = tel ? 72 : 74;
    const tete = (x, a, txt, c) => IN(x, ly - (tel ? 72 : 62), a, carton(txt, tel ? 21 : 24, c), 'drop');
    const carteR = (id, nom, c) => `<g data-id="${id}" opacity="0">${R(-lw / 2 + 4, -26, lw, 60, '#010f12', 'rx="10" opacity=".4"')}${R(-lw / 2, -30, lw, 60, U('pap'), `rx="10" stroke="${c}" stroke-width="5"`)}${T(12, 9, nom, { s: tel ? 22 : 25, f: EN })}</g>`;
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          qui(tel ? 110 : 190, tel ? 640 : 480, tel ? 200 : 260, 0.2, 'employe', 'Un technicien')
          + IN(tel ? 130 : 250, tel ? 310 : 190, k.piece, bulle('La pièce 2041 ?', TU, 'g', tel ? 24 : 28), 'pop')
          + qui(tel ? 390 : 780, tel ? 640 : 480, tel ? 170 : 230, k.sort - 0.6, 'robot', '')
          + IN(tel ? 320 : 540, tel ? 430 : 300, k.sort, piece_('2014', '#a4584a'), 'droite')
          + IN(tel ? 390 : 664, tel ? 360 : 220, k.sort + 0.6, ko(30), 'stamp')
          + IN(W / 2, tel ? 120 : 100, k.defaut, carton('La carte a un défaut', tel ? 24 : 28, RG), 'rise', { z: k.ressemblent })
          + IN(W / 2, tel ? 120 : 100, k.ressemblent, carton(tel ? '2041 et 2014 : voisines|par le sens' : '2041 et 2014 : voisines par le sens', tel ? 22 : 28, OR), 'stamp'))
        + temps(p1, null,
          tete(xa, p1, 'Par le sens', VI) + tete(xb, k.exact, 'Le mot exact', TU)
          + IN(xb, ly - (tel ? 116 : 108), k.bm, carton('BM25', tel ? 28 : 34, OR), 'stamp')
          + carteR('a0', 'Fiche C', VI) + carteR('a1', 'Fiche D', VI) + carteR('a2', 'Fiche B', VI) + carteR('b0', 'Fiche A', TU) + carteR('b1', 'Fiche E', TU) + carteR('b2', 'Fiche B', TU)
          + IN(tel ? 240 : 480, tel ? 446 : ly - 62, k.melange - 0.3, carton('Les deux, mêlées', tel ? 21 : 24, OR), 'pop')
          + IN(tel ? 240 : 480, tel ? 506 : ly, k.devant + 0.5, lueur(0, 0, 170, 52) + R(-lw / 2 - 6, -32, lw + 12, 64, U('pap'), `rx="12" stroke="${U('laiton')}" stroke-width="7"`) + T(10, 10, 'Fiche B', { s: 28, f: EN }) + G(-lw / 2 + 2, -24, medaille(1, 20)), 'stamp')
          + IN(tel ? 240 : 480, tel ? 398 : 484, k.listes, carton('B est dans les deux listes', tel ? 21 : 24, VE), 'rise', { z: k.hybrid })
          + IN(W / 2, tel ? 672 : 480, k.hybrid, terme('Hybrid search', 'le sens et le mot exact, ensemble', tel ? 400 : 440), 'stamp')),
      tick(t, $) {
        const meme = pr(t, k.melange, 1, E.io), monte = pr(t, k.devant - 0.2, 0.7, E.io);
        for (const [c, x, a] of [['a', xa, p1 + 0.3], ['b', xb, k.exact + 0.3]]) for (let i = 0; i < 3; i++) {
          const g = $(c + i); if (!g) continue;
          const B = i === 2, rang = c === 'a' ? i : i, q = pr(t, a + i * 0.2, 0.5);
          const cible = B ? [tel ? 240 : 480, tel ? 506 : ly] : [tel ? 240 : 480, (tel ? 506 : ly) + (1 + rang * 2 + (c === 'b' ? 1 : 0)) * (tel ? 30 : 52)];
          const m = B ? monte : meme, petit = B ? 1 : lerp(1, tel ? 0.62 : 0.78, meme);
          const yy = tel && !B ? lerp(ly + rang * pas, 556 + Math.floor((rang * 2 + (c === 'b' ? 1 : 0)) / 2) * 38, meme) : lerp(ly + rang * pas, cible[1], m);
          const xx = tel && !B ? lerp(x, c === 'a' ? 150 : 330, meme) : lerp(x, cible[0], m);
          g.setAttribute('transform', `translate(${n(xx)} ${n(yy + (1 - q) * 30)}) scale(${n(petit)})`);
          g.style.opacity = B && t > k.devant + 0.5 ? 0 : q;
        }
      },
    };
  };

  /* 7. Le lecteur sous la lampe note les fiches une à une. */
  plans['Le second tri'] = ({ k, W, H, tel }) => {
    const sol = tel ? 654 : 486, ty = tel ? 470 : 372, cx = tel ? 240 : 480;
    const px = tel ? 80 : 180, sx = tel ? 400 : 790;
    const pile = (q, w) => many(q, (i) => R(-w / 2 + ((i * 13) % 11) - 5, -(i + 1) * 7, w, 6, U('pap'), `rx="2" ${ct(1.4)}`));
    const flux = many(6, (i) => `<g data-id="s${i}" opacity="0">${feuille(tel ? 88 : 96, tel ? 104 : 116, { sur: i % 3 === 0 ? [1, 2] : [] })}<g data-id="n${i}" opacity="0">${G(0, -(tel ? 66 : 74), chip('★'.repeat([2, 3, 1, 3, 2, 1][i]), OR, 22, { fond: '#0b2a28', f: OR }))}</g></g>`);
    return {
      html: salle(W, H, sol)
        + qui(cx, ty + 10, tel ? 190 : 220, k.lecteur - 0.4, 'expert', '')
        + G(cx, ty, table(tel ? 430 : 820, sol - ty)) + G(cx + (tel ? 84 : 120), ty - 12, lampe(tel ? 0.85 : 1))
        + IN(px, ty - 12, 0.2, pile(tel ? 24 : 28, tel ? 96 : 130), 'leve', { d: 1 })
        + IN(px + (tel ? 10 : 0), tel ? 230 : 130, k.cent, carton('150 fiches', tel ? 27 : 34, OR), 'stamp')
        + IN(px + (tel ? 10 : 0), tel ? 274 : 184, k.trop, carton('Trop', tel ? 22 : 26, RG), 'pop', { z: k.lecteur })
        + IN(cx, tel ? 150 : 96, k.question - 0.2, feuille(tel ? 220 : 250, 62, { txt: 'La question ?', s: 24, dy: -2 }) + G(0, -30, C(0, 0, 7, RG, ct(2))), 'drop', { z: k.reranker })
        + flux
        + IN(cx, tel ? 172 : 116, k.reranker, terme('Reranker', 'il relit et il classe', tel ? 320 : 360), 'stamp', { z: k.lent - 0.6 })
        + IN(tel ? 130 : 380, tel ? 122 : 104, k.lent - 0.6, carton('Plus précis', tel ? 22 : 26, VE), 'pop') + IN(tel ? 340 : 630, tel ? 122 : 104, k.lent, carton('Plus lent', tel ? 22 : 26, RG), 'pop')
        + IN(tel ? 376 : 630, tel ? 196 : 182, k.lent, sablier(0.9), 'drop')
        + IN(cx, tel ? 586 : 520, k.dernier, carton(tel ? 'En dernier, sur les fiches|déjà trouvées' : 'Il passe en dernier, sur les fiches déjà trouvées', tel ? 20 : 23), 'rise', { z: tel ? k.vingt : undefined })
        + temps(k.vingt - 0.2, null, G(sx, ty - 8, R(-(tel ? 58 : 84), -6, tel ? 116 : 168, 22, U('laiton'), `rx="5" ${ct(3)}`)) + IN(sx, ty - 14, k.vingt, pile(9, tel ? 96 : 130), 'leve') + IN(sx - (tel ? 6 : 0), tel ? 300 : 200, k.vingt, carton('20 fiches', tel ? 27 : 34, VE), 'stamp') + IN(sx - (tel ? 6 : 0), tel ? 350 : 256, k.vingt + 0.4, carton('les meilleures', tel ? 19 : 22), 'rise')),
      tick(t, $) {
        const t0 = k.lecteur, dt = Math.max(0.8, (k.vingt - t0) / 7);
        for (let i = 0; i < 6; i++) {
          const g = $('s' + i), note = $('n' + i); if (!g) continue;
          const u = (t - t0 - i * dt) / (dt * 1.7); if (u <= 0 || u >= 1) { g.style.opacity = 0; continue; }
          const a = E.io(cl(u / 0.35)), b = E.io(cl((u - 0.65) / 0.35));
          const x = lerp(lerp(px, cx, a), sx, b), y = lerp(ty - 170, ty - 46, a) - Math.sin(b * Math.PI) * 60 + b * 10;
          g.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(.7)`); g.style.opacity = cl(u * 8) * cl((1 - u) * 6);
          if (note) note.style.opacity = t >= k.note - 0.2 && u > 0.38 ? 1 : 0;
        }
      },
    };
  };

  /* 8. La fiche qui a perdu son titre, le petit modèle qui le lui rend, la mesure. */
  plans['La fiche sans nom'] = ({ k, W, H, tel }) => {
    const sol = tel ? 654 : 486, p1 = k.mesure - 0.5;
    const cx = tel ? 240 : 420, cy = tel ? 340 : 296, w = tel ? 420 : 520;
    const doc = R(-w / 2, -44, w, 62, U('pap'), `rx="6" ${ct(3)}`) + T(0, -6, 'Titre du document', { s: 25, f: '#a01c3c' });
    const phrase = R(-w / 2 + 10, -30, w - 20, 58, SU, `rx="6" ${ct(3)}`) + T(0, 8, 'Fromages fumés, printemps 2026.', { s: 25, f: EN, max: w - 44 });
    const bx = tel ? 130 : 230, by = tel ? 520 : 420, bh = tel ? 250 : 240;
    const colonne = (x, q, c) => many(q, (i) => G(x, by - i * (bh / 12) - 10, R(-60, -8, 120, bh / 12 - 3, c, `rx="3" ${ct(1.6)}`)));
    const leviers = [[k.phrase, 'La phrase de contexte'], [k.recherches, 'Les deux recherches'], [k.tri, 'Le second tri']];
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          IN(cx, cy, 0.1, feuille(w, 130, { txt: ' ' }), 'rise') + IN(cx, cy, k.ventes - 0.5, T(0, 10, 'Les ventes ont augmenté de 3 %.', { s: tel ? 24 : 28, f: EN, max: w - 30 }), 'fade')
          + IN(cx - w / 2 + 20, cy - 66, k.fiche, medaille('?', 22), 'pop')
          + IN(cx - (tel ? 90 : 150), cy - (tel ? 100 : 104), k.quoi, bulle('De quoi ?', RG, 'g', tel ? 24 : 28), 'pop', { z: k.titre })
          + IN(cx + (tel ? 110 : 190), cy - (tel ? 100 : 104), k.quand, bulle('Quand ?', RG, 'd', tel ? 24 : 28), 'pop', { z: k.titre })
          + temps(k.titre - 0.4, k.modele, `<g data-id="doc">${doc}</g>`)
          + temps(k.perdu - 0.4, k.modele, `<g data-id="cis">${ciseaux(1)}</g>`)
          + IN(cx, tel ? 550 : 440, k.perdu, carton('Perdu à la découpe', tel ? 24 : 28, RG), 'stamp', { z: k.modele })
          + qui(tel ? 400 : 830, tel ? 670 : 486, tel ? 150 : 210, k.modele, 'robot', '')
          + IN(tel ? 190 : 820, tel ? 560 : 210, k.modele + 0.2, carton(tel ? 'Un petit modèle|écrit une phrase' : 'Un petit modèle|écrit une phrase', tel ? 20 : 22, TU), 'pop', { z: k.contextual })
          + IN(cx, cy - 92, k.fromages, lueur(0, 0, w * 0.6, 70) + phrase, 'drop', { d: 0.8 })
          + IN(cx, tel ? 130 : 104, k.contextual, terme('Contextual retrieval', 'une phrase qui situe la fiche', tel ? 420 : 470), 'stamp'))
        + temps(p1, null,
          IN(W / 2, tel ? 100 : 92, k.mesure, carton('Anthropic a mesuré', tel ? 24 : 28), 'rise')
          + leviers.map(([a, txt], i) => IN(tel ? 240 : 720, tel ? 150 + i * 48 : 180 + i * 62, a, chip(txt, [SU, TU, VI][i], tel ? 20 : 23, { fond: '#0b2a28', rx: 8, l: tel ? 300 : 290 }), 'droite', { z: tel ? k.rapport : undefined })).join('')
          + G(W / 2 - (tel ? 0 : 155), by, R(-(tel ? 190 : 190), 0, tel ? 380 : 380, 16, U('boisH'), `rx="5" ${ct(3)}`))
          + IN(bx, 0, k.rapport, colonne(0, 12, '#a4584a'), 'fade') + IN(bx, by + 40, k.rapport, T(0, 0, 'La carte seule', { s: tel ? 20 : 22 }), 'fade')
          + temps(k.tiers - 0.6, null, colonne(tel ? 350 : 420, 4, '#2c7268')) + IN(tel ? 350 : 420, by + 40, k.tiers - 0.6, T(0, 0, tel ? 'Tout ensemble' : 'Les trois', { s: tel ? 20 : 22 }), 'fade')
          + IN(bx, by - bh - 28, k.rapport + 0.3, carton('100', 22, RG), 'pop') + IN(tel ? 350 : 420, by - bh / 3 - 32, k.tiers - 0.3, carton('33', 22, VE), 'pop')
          + IN(tel ? 240 : 720, tel ? 176 : 390, k.tiers, carton(tel ? '2 recherches ratées|sur 3 évitées' : 'Les recherches ratées|baissent de 2 tiers', tel ? 24 : 28, VE), 'stamp')
          + IN(tel ? 240 : 270, tel ? 606 : 502, k.rapport, T(0, 0, 'Recherches ratées (base 100)', { s: tel ? 19 : 18, f: '#d8f5ea' }), 'fade')),
      tick(t, $) {
        const d = $('doc'), c = $('cis'), tombe = pr(t, k.perdu + 0.2, 1, E.in);
        if (d) { d.setAttribute('transform', `translate(${n(cx + tombe * 60)} ${n(cy - 88 - tombe * 130)}) rotate(${n(tombe * 14)})`); d.style.opacity = 1 - tombe * 0.75; }
        if (c) { const p = pr(t, k.perdu - 0.4, 0.8, E.io); c.setAttribute('transform', `translate(${n(lerp(cx - w / 2 - 40, cx + w / 2 + 40, p))} ${cy - 66})`); }
      },
    };
  };

  /* 9. Deux versions qui se ressemblent ; le code trie par date ; un document retiré. */
  plans['Les pages changent'] = ({ k, W, H, tel }) => {
    const sol = tel ? 654 : 486, p1 = k.interdit - 0.5;
    const a = tel ? [130, 270] : [260, 250], b = tel ? [350, 270] : [700, 250];
    const version = (titre, prix, c) => feuille(tel ? 196 : 250, 170, { titre, c, st: 20, txt: 'Repas|' + prix, s: 30 });
    const rx = tel ? 130 : 330, ex = tel ? 280 : 640;
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          IN(b[0], b[1], 0.2, version('Depuis juin', '30 euros', '#2c7268'), 'droite')
          + IN(a[0], a[1], k.ancienne - 0.4, version(tel ? 'Jusqu’en mai' : 'Jusqu’en mai', '25 euros', '#5c568a'), 'gauche')
          + IN(W / 2, tel ? 110 : 98, k.juin, carton('En juin : le plafond change', tel ? 22 : 26, OR), 'rise', { z: k.valable })
          + IN(W / 2, tel ? 270 : 250, k.ressemble, T(0, 20, '≈', { s: 70, f: OR, w: 900 }), 'pop', { z: k.code })
          + IN(W / 2, tel ? 110 : 98, k.valable, carton(tel ? 'Laquelle est valable ?|La recherche l’ignore' : 'Laquelle est valable ? La recherche l’ignore', tel ? 21 : 25, RG), 'stamp', { z: k.code })
          + IN(W / 2, tel ? 110 : 98, k.code, carton('Ton code trie avec les dates', tel ? 22 : 27, TU), 'stamp')
          + temps(k.code, null, [a, b].map(([x, y], i) => IN(x, y - (tel ? 98 : 100), k.dates + i * 0.2, carton(i ? 'à partir de juin' : 'jusqu’au 31 mai', 19, i ? VE : VI), 'drop')).join(''))
          + IN(tel ? 240 : 480, tel ? 520 : 440, k.mai - 0.2, EL(0, 0, 60, 18, CR, ct(3)) + EL(0, -6, 34, 12, '#ffc861', ct(2)) + G(0, 40, carton('Un dîner de mai', tel ? 20 : 22)), 'drop')
          + temps(k.mai + 0.6, null, DRAW(tel ? `M180 500Q90 470 ${a[0]} ${a[1] + 96}` : `M410 430Q270 420 ${a[0]} ${a[1] + 96}`, VE, 6, k.mai + 0.6, 0.6))
          + IN(a[0] + (tel ? 70 : 110), a[1] + 70, k.mai + 1.2, ok(24), 'stamp'))
        + temps(p1, null,
          G(rx, tel ? 420 : 330, R(-(tel ? 110 : 150), 0, tel ? 220 : 300, 16, U('boisH'), `rx="4" ${ct(3)}`)) + G(rx, tel ? 420 : 330, rangee(-(tel ? 100 : 140), -40, 0, 104, des(3)) + rangee(44, tel ? 106 : 146, 0, 104, des(8)) + T(0, 46, 'L’index', { s: 22 }))
          + `<g data-id="inter">${R(-30, -116, 60, 116, '#c83a44', `rx="5" ${ct(3.5)}`)}${R(-22, -96, 44, 12, '#ffe29a')}${R(-22, -24, 44, 8, '#ffe29a')}${G(0, -56, ko(16))}</g>`
          + IN(W / 2, tel ? 110 : 98, k.interdit, carton('Un document interdit ?', tel ? 23 : 27, RG), 'rise', { z: k.index })
          + IN(W / 2, tel ? 110 : 98, k.index, carton(tel ? 'Retiré de l’index|tout de suite' : 'Retiré de l’index tout de suite', tel ? 23 : 28, RG), 'stamp')
          + IN(tel ? 340 : 560, tel ? 190 : 184, k.nuit, carton('Pas la nuit prochaine', tel ? 20 : 23, VI) + G(0, -40, F('M8-16A18 18 0 1 0 8 18A22 22 0 0 1 8-16Z', '#fff3dc')), 'pop', { z: k.verifie })
          + qui(tel ? 416 : 850, tel ? 650 : 478, tel ? 150 : 210, k.verifie - 0.3, 'robot', '')
          + temps(k.verifie, null, G(ex, tel ? 520 : 380, pupitre(tel ? 130 : 160, sol - (tel ? 520 : 380))))
          + `<g data-id="page" opacity="0">${feuille(72, 88, { sur: [1] })}</g>`
          + IN(tel ? 250 : 480, tel ? 520 : 240, k.verifie, loupe(36), 'pop')
          + IN(tel ? 180 : 480, tel ? 640 : 150, k.verifie, carton(tel ? 'Vérifié encore,|juste avant' : 'Vérifié encore, juste avant de donner la page', tel ? 20 : 23, VE), 'rise')
          + IN(ex + 30, tel ? 420 : 296, k.verifie + 1.4, ok(24), 'stamp')),
      tick(t, $) {
        const d = $('inter'), out = pr(t, k.index, 0.6, E.io), part = pr(t, k.index + 0.6, 0.7, E.in);
        if (d) { d.setAttribute('transform', `translate(${n(rx - part * (tel ? 190 : 380))} ${n((tel ? 420 : 330) - out * 70 + part * 80)}) rotate(${n(-part * 70)})`); d.style.opacity = 1 - pr(t, k.index + 1, 0.4); }
        const g = $('page'), p = pr(t, k.verifie + 0.2, 1.4, E.io); if (g) { g.setAttribute('transform', `translate(${n(lerp(rx, ex, p))} ${n(lerp(tel ? 360 : 270, tel ? 470 : 330, p) - Math.sin(p * Math.PI) * 50)})`); g.style.opacity = t > k.verifie + 0.2 ? 1 : 0; }
      },
    };
  };

  /* 10. Le livre mince posé en entier sur la table ; le rythme des questions. */
  plans['Un livre mince'] = ({ k, W, H, tel }) => {
    const sol = tel ? 656 : 488, ty = tel ? 450 : 372, cx = tel ? 240 : 480, p1 = k.cache - 0.5, p2 = k.taille - 0.5;
    const mince = F('M-150 0Q-76-22 0 0Q76-22 150 0L138-64Q72-88 0-64Q-72-88-138-64Z', U('pap'), ct(3.5)) + L('M0 0V-64', '#8a6a34', 3) + L('M-150 0Q-76-14 0 8Q76-14 150 0', '#a4584a', 7) + many(4, (i) => L(`M-118 ${-52 + i * 12}Q-68 ${-68 + i * 12}-16 ${-50 + i * 12}M16 ${-50 + i * 12}Q68 ${-68 + i * 12} 118 ${-52 + i * 12}`, '#43665e', 3));
    const barre = (x, y, l) => L(`M${x} ${y}h${l}`, '#e8c36a', 6) + many(2, (i) => C(x + i * l, y, 8, U('laiton'), ct(2)));
    const y1 = tel ? 250 : 230, y2 = tel ? 470 : 390, x0 = tel ? 50 : 250, lg_ = tel ? 380 : 620;
    const q = (a, x, y, cout, c) => IN(x, y, a, R(-26, -46, 52, 36, CR, `rx="5" ${ct(3)}`) + T(0, -20, '?', { s: 24, f: EN }) + L('M0-10V0', '#e8c36a', 3), 'drop') + IN(x, y + 34, a + 0.25, cout, 'pop');
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          qui(cx, ty + 6, tel ? 190 : 220, 0.2, 'robot', '') + G(cx, ty, table(tel ? 420 : 560, sol - ty)) + G(cx + (tel ? 180 : 230), ty - 12, lampe(0.85))
          + IN(cx, ty - 10, k.table - 0.4, mince, 'drop', { d: 0.8 })
          + IN(W / 2, tel ? 110 : 98, k.mince, carton('Et si le livre est mince ?', tel ? 23 : 28), 'rise', { z: k.table })
          + IN(W / 2, tel ? 110 : 98, k.table, carton('En entier sur la table', tel ? 25 : 30, VE), 'stamp', { z: k.cinq })
          + ['Pas de fiches', 'Pas de recherche', 'Rien à rater'].map((txt, i) => IN(tel ? 240 : [180, 480, 780][i], tel ? 520 + i * 52 : 454, k.table + 1 + i * 0.6, chip(txt, [TU, VI, VE][i], tel ? 22 : 24, { fond: '#0b2a28', rx: 8 }), 'rise')).join('')
          + IN(W / 2, tel ? 140 : 118, k.cinq, terme('≈ 500 pages', tel ? 'en dessous, ça vaut|la peine d’y penser' : 'en dessous, ça vaut la peine d’y penser', tel ? 340 : 440), 'stamp'))
        + temps(p1, p2,
          IN(W / 2, tel ? 100 : 92, k.cache, carton(tel ? 'Avec le cache (prompt caching)' : 'Avec le cache : le prompt caching', tel ? 20 : 25, TU), 'rise')
          + temps(k.cache, null, barre(x0, y1, lg_))
          + many(5, (i) => q(k.cache + 0.5 + i * 0.45, x0 + 30 + i * (tel ? 68 : 80), y1, piece(17), VE))
          + IN(tel ? 240 : 480, y1 + (tel ? 76 : 70), k.suivent, carton(tel ? 'Rapprochées : relu|presque gratuitement' : 'Rapprochées : relu presque gratuitement', tel ? 20 : 23, VE), 'rise')
          + temps(k.deux - 0.4, null, barre(x0, y2, lg_))
          + [0, 1, 2].map((i) => q(k.deux + i * 0.6, x0 + 30 + i * (lg_ - 60) / 2, y2, many(3, (j) => G((j - 1) * 24, (j % 2) * -8, piece(17))), RG)).join('')
          + many(2, (i) => IN(x0 + 30 + (i + 0.5) * (lg_ - 60) / 2, y2 - 44, k.deux + 0.3 + i * 0.6, sablier(0.8) + G(44, 8, T(0, 0, '2 h', { s: 24, f: OR })), 'pop'))
          + IN(tel ? 240 : 480, y2 + (tel ? 96 : 76), k.repaies, carton(tel ? 'Espacées : tout le livre|repayé à chaque fois' : 'Espacées : tout le livre repayé à chaque fois', tel ? 20 : 23, RG), 'stamp'))
        + temps(p2, null,
          IN(W / 2, tel ? 110 : 98, p2 + 0.1, carton('Regarde les deux', tel ? 26 : 30, OR), 'rise')
          + IN(tel ? 240 : 270, tel ? 260 : 290, k.taille, terme('La taille', 'du livre', tel ? 300 : 320), 'gauche')
          + IN(tel ? 240 : 690, tel ? 440 : 290, k.rythme, terme('Le rythme', 'des questions', tel ? 300 : 320), 'droite')
          + IN(tel ? 120 : 270, tel ? 640 : 466, k.taille + 0.3, K(0, 0, 0.6, mince), 'pop')
          + IN(tel ? 360 : 690, tel ? 620 : 440, k.rythme + 0.3, AMB('sway', 8, 2, sablier(1)), 'pop')),
    };
  };

  /* 11. L'enquête : un fil rouge d'une page à l'autre. */
  plans['L’enquête'] = ({ k, W, H, tel }) => {
    const sol = tel ? 656 : 488, p1 = k.donner - 0.5, p2 = k.wiki - 0.5;
    const c1 = tel ? [130, 250] : [190, 240], c2 = tel ? [350, 330] : [480, 320], c3 = tel ? [140, 440] : [770, 240];
    const pique = (titre, txt, c) => feuille(tel ? 200 : 220, 124, { titre, c, st: 20, txt, s: tel ? 19 : 20 }) + C(0, -62, 8, RG, ct(2.5));
    const liege = tel ? R(16, 160, 448, 370, '#9a6a3c', `rx="14" stroke="${U('boisH')}" stroke-width="12"`) : R(50, 140, 860, 280, '#9a6a3c', `rx="14" stroke="${U('boisH')}" stroke-width="12"`);
    const pages = (() => { const x = tel ? 240 : 480, y = tel ? 500 : 390; return G(x, y, F('M-170 10Q-86-20 0 10Q86-20 170 10L156-80Q80-110 0-80Q-80-110-156-80Z', U('pap'), ct(3.5)) + L('M0 10V-80', '#8a6a34', 3) + many(4, (i) => L(`M-132 ${-66 + i * 15}Q-74 ${-84 + i * 15}-18 ${-64 + i * 15}M18 ${-64 + i * 15}Q74 ${-84 + i * 15} 132 ${-66 + i * 15}`, '#43665e', 3)) + '<path data-id="tourne" fill="#fffdf2" stroke="#1a0b2e" stroke-width="3"/>'); })();
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          temps(k.aucune - 0.4, null, liege + IN(W / 2, tel ? 340 : 270, k.aucune, T(0, 40, '?', { s: 120, f: CR, w: 900 }), 'pop', { z: k.contrat }))
          + qui(tel ? 408 : 880, tel ? 676 : 520, tel ? 140 : 160, 0.1, 'virginie', '')
          + IN(tel ? 400 : 860, tel ? 506 : 360, k.fourn - 0.4, bulle(tel ? 'On a le droit de|signer avec ?' : 'Le droit de signer ?', TU, 'd', tel ? 19 : 22), 'pop', { z: k.contrat })
          + IN(W / 2, tel ? 100 : 92, k.aucune, carton('Aucune fiche ne répond', tel ? 22 : 27, RG), 'rise', { z: k.contrat })
          + IN(c1[0], c1[1], k.contrat, pique(tel ? 'Le contrat' : 'Le contrat', '1re recherche', '#5c568a'), 'drop')
          + IN(c2[0], c2[1], k.etranger - 0.5, pique('Un indice', tel ? 'données à|l’étranger' : 'données stockées|à l’étranger', '#b88428'), 'pop')
          + temps(k.etranger, null, DRAW(`M${c1[0]} ${c1[1] - 60}Q${(c1[0] + c2[0]) / 2} ${c1[1] - 20} ${c2[0]} ${c2[1] - 60}`, RG, 5, k.etranger, 0.6))
          + temps(k.autre, null, DRAW(`M${c2[0]} ${c2[1] - 60}Q${(c2[0] + c3[0]) / 2} ${Math.max(c2[1], c3[1]) + (tel ? -30 : 40)} ${c3[0]} ${c3[1] - 60}`, RG, 5, k.autre, 0.8))
          + IN(c3[0], c3[1], k.regles, pique('Nos règles', tel ? '2e recherche|sur les données' : '2e recherche|sur les données', '#2c7268'), 'drop')
          + IN(W / 2, tel ? 100 : 96, k.dependait, carton(tel ? 'La 2e dépend|de la 1re' : 'La 2e recherche dépend de la 1re', tel ? 24 : 28, OR), 'stamp')
          + qui(tel ? 240 : 310, tel ? 682 : 530, tel ? 140 : 150, k.contrat - 0.3, 'robot', ''))
        + temps(p1, p2,
          qui(tel ? 240 : 480, tel ? 400 : 300, tel ? 190 : 200, p1, 'robot', '') + pages
          + G(tel ? 240 : 480, tel ? 500 : 390, table(tel ? 420 : 560, sol - (tel ? 500 : 390)))
          + IN(W / 2, tel ? 100 : 92, k.tourner - 0.4, carton('Claude tourne les pages', tel ? 22 : 26, TU), 'rise', { z: k.agentic })
          + IN(W / 2, tel ? 130 : 108, k.agentic, terme('Agentic search', 'Claude décide de la suite', tel ? 370 : 420), 'stamp', { z: k.limite })
          + IN(tel ? 80 : 180, tel ? 260 : 250, k.lent, sablier(1.2) + G(0, 78, carton(tel ? 'Plus lent' : 'Plus lent', tel ? 21 : 24, RG)), 'drop')
          + IN(tel ? 396 : 780, tel ? 270 : 250, k.lent + 0.8, K(0, 0, 1, AMB('sway', 14, 1.8, T(0, 16, '?', { s: 78, f: OR, w: 900 }))) + G(0, 68, carton(tel ? 'Moins|prévisible' : 'Moins prévisible', tel ? 20 : 24, RG)), 'drop')
          + temps(k.limite, null, IN(W / 2, tel ? 124 : 100, k.limite, carton(tel ? 'Ton code limite le nombre|de recherches' : 'Ton code limite le nombre de recherches', tel ? 20 : 26, OR), 'stamp') + many(8, (i) => IN(W / 2 - (tel ? 154 : 175) + i * (tel ? 44 : 50), tel ? 176 : 150, k.limite + 0.3 + i * 0.12, medaille(i + 1, 17), 'pop'))))
        + temps(p2, null,
          IN(tel ? 240 : 270, tel ? 300 : 300, k.wiki, R(-130, -140, 260, 250, U('bois'), `rx="14" ${ct(4)}`) + R(-112, -122, 224, 44, '#0b2a28', `rx="8" stroke="#e8c36a" stroke-width="3"`) + T(0, -91, 'Ton wiki', { s: 26, f: OR }) + rangee(-104, 104, -4, 58, des(21)) + rangee(-104, 104, 80, 58, des(22)) + R(-114, -4, 228, 8, '#d39a58') + R(-114, 80, 228, 8, '#d39a58'), 'gauche')
          + IN(tel ? 330 : 380, tel ? 330 : 340, k.wiki + 0.6, AMB('bob', 6, 1.7, loupe(34)), 'pop')
          + IN(W / 2, tel ? 100 : 96, k.copie, carton('Ne le copie pas', tel ? 26 : 32, RG), 'stamp', { z: k.outil })
          + IN(W / 2, tel ? 100 : 96, k.outil, carton('Donne-le à Claude, comme outil', tel ? 21 : 28, VE), 'stamp')
          + qui(tel ? 300 : 760, tel ? 660 : 478, tel ? 170 : 240, p2 + 0.2, 'robot', '')
          + temps(k.outil - 0.2, null, DRAW(tel ? 'M240 425C240 500 150 520 260 580' : 'M402 380C520 470 620 430 706 380', OR, 8, k.outil - 0.2, 0.7))),
      tick(t, $) {
        const p = $('tourne'); if (!p) return;
        const u = (Math.max(0, t - p1) % 0.9) / 0.9, x = lerp(156, -156, E.io(u)), lift = Math.sin(u * Math.PI) * 54;
        p.setAttribute('d', `M0 10Q${n(x * 0.5)} ${n(-14 - lift)} ${n(x * 1.06)} ${n(8 - lift)}L${n(x)} ${n(-80 - lift)}Q${n(x * 0.5)} ${n(-108 - lift * 0.6)} 0 -80Z`);
      },
    };
  };

  /* 12. Trois alcôves : personne, ton code, Claude. */
  plans['Qui choisit les pages ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 670 : 496;
    const pos = (i) => (tel ? [240, 214 + i * 168] : [170 + i * 310, 300]);
    const w = tel ? 444 : 280, h = tel ? 156 : 300;
    const alcove = (i, a, nom, sous, c, ico) => { const [x, y] = pos(i); return IN(x, y, a, R(-w / 2, -h / 2, w, h, '#0b2a28', `rx="${tel ? 20 : 30}" fill-opacity=".96" stroke="${c}" stroke-width="5"`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 'none', `rx="${tel ? 14 : 22}" stroke="#e8c36a" stroke-width="1.5"`)
      + G(tel ? -130 : 0, tel ? 6 : -40, ico) + T(tel ? 66 : 0, tel ? -16 : 84, nom, { s: tel ? 30 : 34, f: c === VE ? VE : c, w: 900 }) + T(tel ? 66 : 0, tel ? 18 : 116, sous, { s: tel ? 20 : 20, f: CR, w: 600, max: tel ? 260 : w - 30 }), 'rise'); };
    const gros = R(-56, -20, 112, 40, '#3f7268', `rx="5" ${ct(3)}`) + R(44, -16, 8, 32, CR) + F('M-56-20L-40-34H68L56-20Z', U('pap'), ct(2.5)) + R(-70, 20, 140, 12, U('boisH'), ct(2.5));
    const roue = (r, c) => { let d = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, q = i % 2 ? r * 0.78 : r; d += `${i ? 'L' : 'M'}${n(Math.cos(a) * q)} ${n(Math.sin(a) * q)}`; } return F(d + 'Z', c, ct(3)) + C(0, 0, r * 0.3, '#0b2a28', ct(3)); };
    const code = G(-20, -8, AMB('spin', 40, 4, roue(44, U('laiton')))) + G(40, 24, AMB('spin', -60, 4, roue(30, '#a86538')));
    return {
      html: salle(W, H, sol, { ombre: 0.5 })
        + IN(W / 2, tel ? 90 : 100, k.question - 0.6, carton('Qui choisit les pages ?', tel ? 27 : 36, OR), 'stamp')
        + alcove(0, k.personne, 'Personne', 'Livre mince : on donne tout', TU, gros)
        + alcove(1, k.code, 'Ton code', tel ? 'Simple, nombreux, pressé' : 'Simple, nombreux, pressé', OR, code)
        + alcove(2, k.claude, 'Claude', tel ? 'Enquête : on peut attendre' : 'Une enquête, si on peut attendre', VE, G(0, tel ? 56 : 68, perso('robot', tel ? 126 : 150)))
        + IN(pos(0)[0] + (tel ? 188 : 96), pos(0)[1] - (tel ? 56 : 120), k.tout, ok(20), 'stamp')
        + IN(pos(1)[0] + (tel ? 66 : 0), pos(1)[1] + (tel ? 52 : -122), k.rag, chip('RAG en une passe', OR, 20, { fond: '#3a2408', rx: 8 }), 'stamp')
        + IN(pos(2)[0] + (tel ? 190 : 96), pos(2)[1] - (tel ? 50 : 112), k.attendre, K(0, 0, 0.6, sablier(1)), 'pop')
        + temps(0, k.personne, IN(W / 2, tel ? 380 : 320, 0.2, K(0, 0, 2.2, AMB('bob', 3, 1.8, feuille(74, 92, { sur: [1, 2] }))) + G(0, -4, K(0, 0, 1, AMB('sway', 10, 2, loupe(54)))), 'pop')),
    };
  };

  /* 13. La fiche des salaires, la consigne inutile, puis la grille qui filtre. */
  plans['Les pages interdites'] = ({ k, W, H, tel }) => {
    const sol = tel ? 656 : 488, p1 = k.regle - 0.5, p2 = k.pendant - 0.4;
    const px = tel ? 240 : 600, py = tel ? 490 : 380;
    const sal = (s = 1) => K(0, 0, s, feuille(130, 120, { titre: 'Salaires', st: 23, c: '#a01c3c', fond: '#ffe6e6' }));
    const gx = tel ? 240 : 480, gy = tel ? 380 : 140;
    const grille = tel
      ? many(15, (i) => R(20 + i * 31, gy - 60, 9, 120, U('laiton'), ct(2))) + R(8, gy - 70, 464, 18, U('laiton'), `rx="6" ${ct(3)}`) + R(8, gy + 52, 464, 18, U('laiton'), `rx="6" ${ct(3)}`)
      : many(11, (i) => R(gx - 5, gy + 10 + i * 31, 10, 24, U('laiton'), ct(2))) + R(gx - 16, gy - 10, 32, 370, 'none', `rx="6" stroke="#e8c36a" stroke-width="5"`) + many(5, (i) => R(gx - 16, gy + 10 + i * 78, 32, 10, U('laiton'), ct(2)));
    const row = (y, a, txt, filtre) => { const q = tel ? 5 : 5, dx = tel ? 86 : 130, x0 = (W - 4 * dx) / 2; return IN(W / 2, y - (tel ? 82 : 78), a, carton(txt, tel ? 21 : 25, filtre ? VE : RG), 'rise')
      + many(q, (i) => G(x0 + i * dx, y, R(-(tel ? 38 : 52), -50, tel ? 76 : 104, 100, '#06181a', 'rx="8" fill-opacity=".6" stroke="#8a7a54" stroke-width="3" stroke-dasharray="8 7"'))); };
    const y1 = tel ? 260 : 220, y2 = tel ? 520 : 410, dx = tel ? 86 : 130, x0 = (W - 4 * dx) / 2;
    const fp = (x, y, a, z) => IN(x, y, a, feuille(tel ? 66 : 88, 90, { sur: [1] }), 'drop', z == null ? {} : { z });
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          qui(px + (tel ? 70 : 150), py + 10, tel ? 180 : 230, 0.1, 'robot', '') + G(px, py, pupitre(tel ? 270 : 360, sol - py))
          + IN(W / 2, tel ? 100 : 92, k.salaires - 0.4, carton('Dans le livre : les salaires', tel ? 22 : 27, OR), 'rise', { z: k.albert - 0.3 })
          + qui(tel ? 74 : 130, tel ? 480 : 470, tel ? 150 : 220, k.stagiaire, 'client', '', { z: k.albert - 0.3 })
          + IN(tel ? 60 : 130, tel ? 296 : 230, k.stagiaire + 0.3, bulle(tel ? 'Le stagiaire :|une question' : 'Un stagiaire|pose une question', TU, 'g', tel ? 19 : 22), 'pop', { z: k.albert - 0.3 })
          + IN(px - (tel ? 60 : 50), py - 66, k.sort - 0.6, sal(1), 'haut', { d: 0.8 })
          + qui(tel ? 58 : 150, tel ? 500 : 478, tel ? 170 : 240, k.albert - 0.3, 'albert', '')
          + IN(tel ? 60 : 180, tel ? 300 : 210, k.albert, bulle(tel ? 'J’avais écrit|de pas les révéler !' : 'J’avais pourtant écrit|de pas les révéler !', OR, 'g', tel ? 19 : 22), 'pop', { z: k.tournee })
          + IN(px + (tel ? 70 : 40), py + (tel ? 60 : 52), k.albert + 1, R(-100, -26, 200, 52, SU, `rx="4" ${ct(2.5)}`) + T(0, 8, 'Ne révèle pas !', { s: 22, f: EN }), 'stamp')
          + IN(W / 2, tel ? 110 : 100, k.yeux, carton('La page est déjà sous ses yeux', tel ? 21 : 27, RG), 'stamp', { z: k.tournee })
          + temps(k.tournee, null, IN(tel ? 150 : 200, tel ? 270 : 200, k.tournee, bulle(tel ? 'Question bien|tournée' : 'Une question bien tournée…', RG, 'g', tel ? 20 : 23), 'pop') + IN(tel ? 340 : 760, tel ? 210 : 120, k.tournee + 1, bulle('… les salaires !', RG, tel ? 'g' : 'd', tel ? 22 : 26), 'pop')))
        + temps(p1, p2,
          qui(tel ? 340 : 790, tel ? 650 : 480, tel ? 180 : 250, p1, 'robot', '') + G(tel ? 180 : 660, tel ? 550 : 380, pupitre(tel ? 230 : 240, sol - (tel ? 550 : 380)))
          + IN(tel ? 180 : 660, tel ? 500 : 326, p1 + 0.3, feuille(90, 100, { sur: [1, 2] }), 'drop')
          + IN(0, 0, k.regle, grille, tel ? 'gauche' : 'haut')
          + `<g data-id="sal">${sal(0.9)}</g>`
          + IN(tel ? 240 : 480, tel ? 100 : 92, k.regle, carton(tel ? 'Pas le droit de lire ?|Jamais sur la table' : 'Pas le droit de lire ? Jamais sur la table', tel ? 22 : 27, VE), 'stamp')
          + IN(tel ? 420 : 430, tel ? 300 : 190, k.jamais + 0.5, ko(30), 'stamp'))
        + temps(p2, null,
          row(y1, k.pendant, tel ? 'Filtrer pendant la recherche' : 'Filtrer pendant la recherche', true) + row(y2, k.apres, 'Filtrer après : trop tard', false)
          + many(5, (i) => fp(x0 + i * dx, y1, k.pendant + 0.4 + i * 0.15))
          + many(5, (i) => (i === 2 ? fp(x0 + i * dx, y2, k.cinq + i * 0.15) : fp(x0 + i * dx, y2, k.cinq + i * 0.15, k.quatre + i * 0.15) + IN(x0 + i * dx, y2, k.quatre + i * 0.15, ko(20), 'stamp')))
          + IN(W / 2, tel ? 630 : 500, k.reste, carton('Il ne reste presque rien', tel ? 23 : 26, RG), 'stamp')),
      tick(t, $) {
        const s = $('sal'); if (!s) return;
        const aller = pr(t, k.regle + 0.3, 0.9, E.in), retour = pr(t, k.regle + 1.2, 0.7, E.out);
        const x = tel ? 150 : lerp(150, gx - 70, aller) - 130 * retour, y = tel ? lerp(190, gy - 110, aller) - 60 * retour : 260 + retour * 40;
        s.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(-retour * 18)})`);
      },
    };
  };

  /* 14. Rien sur le zoo : vingt fiches quand même, une note minimale, puis le plan prévu. */
  plans['Savoir dire non trouvé'] = ({ k, W, H, tel }) => {
    const sol = tel ? 656 : 488, p1 = k.reformule - 0.5, p2 = k.panne - 1;
    const q = tel ? 10 : 20, dx = tel ? 44 : 42, x0 = (W - (q - 1) * dx) / 2;
    const base = tel ? 520 : 440, seuil = tel ? 300 : 240;
    const notes = [118, 104, 97, 90, 84, 78, 71, 66, 60, 56, 52, 48, 44, 41, 38, 35, 32, 30, 27, 24];
    const barres = notes.map((v, i) => { const r = tel ? Math.floor(i / 10) : 0, x = x0 + (i % q) * dx, y = base + r * 120; const ht = (tel ? v * 0.8 : v * 1.1); return `<g transform="translate(${n(x)} ${y})"><g data-fx="leve" data-a="${k.vingt + i * 0.05}">${R(-dx / 2 + 4, -ht, dx - 8, ht, U('pap'), `rx="4" ${ct(2)}`)}${many(Math.floor(ht / 16), (j) => R(-dx / 2 + 9, -ht + 9 + j * 14, dx - 18, 4, '#43665e'))}</g></g>`; }).join('');
    const etape = (i, a, txt, c, ico) => { const x = tel ? 240 : 170 + i * 310, y = tel ? 220 + i * 160 : 280; return IN(x, y, a, R(tel ? -190 : -125, tel ? -62 : -110, tel ? 380 : 250, tel ? 124 : 220, '#0b2a28', `rx="22" stroke="${c}" stroke-width="5"`) + G(tel ? -122 : 0, tel ? 0 : -30, ico) + T(tel ? 50 : 0, tel ? 10 : 74, txt, { s: tel ? 27 : 28, f: CR, max: tel ? 250 : 230 }), 'rise'); };
    return {
      html: salle(W, H, sol, { ombre: 0.5 })
        + temps(0, p1,
          IN(tel ? 240 : 480, tel ? 180 : 156, k.zoo - 0.6, bulle(tel ? 'On rembourse les|tickets de zoo ?' : 'On rembourse les tickets de zoo ?', TU, 'g', tel ? 21 : 25), 'pop', { z: k.classe })
          + qui(tel ? 240 : 480, tel ? 360 : 400, tel ? 150 : 190, 0.1, 'client', '', { z: k.vingt - 0.3 })
          + IN(W / 2, tel ? 440 : 450, k.rien, carton('Rien ne parle de zoo', tel ? 25 : 28, RG), 'stamp', { z: k.vingt - 0.3 })
          + barres
          + IN(tel ? 240 : 760, tel ? 210 : 190, k.vingt, carton('20 fiches quand même', tel ? 23 : 25, OR), 'stamp', { z: k.note })
          + IN(tel ? 240 : 480, tel ? 130 : 104, k.classe, carton('Elle classe, elle ne juge pas', tel ? 22 : 27), 'rise', { z: k.note })
          + IN(x0, base - (tel ? 118 : 155), k.moins, medaille(1, 20), 'pop', { z: k.note })
          + temps(k.note, null, DRAW(`M20 ${seuil}H${W - 20}`, RG, 7, k.note, 0.7) + IN(W / 2, seuil - 32, k.note + 0.4, carton('Note minimale', tel ? 23 : 25, RG), 'drop'))
          + IN(W / 2, tel ? 140 : 110, k.fallback - 0.6, terme('Fallback', 'le plan prévu d’avance', tel ? 350 : 380), 'stamp'))
        + temps(p1, p2,
          IN(W / 2, tel ? 100 : 100, p1, carton('Le plan prévu d’avance', tel ? 23 : 28, OR), 'rise')
          + etape(0, k.reformule, 'Reformuler une fois', TU, AMB('spin', 60, 3, L('M-30 0A30 30 0 0 1 21-21M30 0A30 30 0 0 1-21 21', TU, 9) + F('M30-30L24-10L10-27Z', TU) + F('M-30 30L-24 10L-10 27Z', TU)))
          + etape(1, k.non, '« Non trouvé »', RG, R(-34, -44, 68, 86, U('pap'), `rx="6" ${ct(3)}`) + G(0, 0, ko(22)))
          + etape(2, k.humain, 'Proposer un humain', VE, G(0, 48, perso('employe', tel ? 104 : 130))))
        + temps(p2, null,
          IN(W / 2, tel ? 100 : 98, k.panne - 0.8, carton('Et si le moteur est en panne ?', tel ? 22 : 28, OR), 'rise', { z: k.vide })
          + IN(tel ? 240 : 250, tel ? 260 : 300, p2 + 0.3, R(-120, -90, 240, 180, U('bois'), `rx="18" ${ct(4)}`) + C(-36, 0, 40, U('laiton'), ct(4)) + C(46, 20, 28, '#a86538', ct(4)) + C(-36, 0, 10, O) + C(46, 20, 8, O) + L('M-70-66L-10 40', RG, 9) + many(3, (i) => AMB('bob', 9, 1.3, C(40 + i * 26, -110 - i * 22, 15 + i * 4, '#cfe0dc', 'opacity=".6"'), i * 0.3)), 'drop')
          + IN(tel ? 240 : 250, tel ? 374 : 430, k.panne, carton('Dis-le : « en panne »', tel ? 23 : 25, VE), 'stamp')
          + IN(tel ? 150 : 590, tel ? 520 : 300, k.vide, R(-94, -44, 188, 88, U('boisH'), `rx="8" ${ct(4)}`) + R(-80, -32, 160, 62, '#06181a', 'rx="5"') + T(0, 8, 'liste vide', { s: 24, f: '#9fc8be' }), 'drop')
          + qui(tel ? 386 : 830, tel ? 660 : 478, tel ? 160 : 230, k.vide + 0.4, 'robot', '')
          + IN(tel ? 400 : 740, tel ? 480 : 262, k.existe - 0.4, bulle(tel ? '« Ça n’existe|pas. »' : '« Ça n’existe pas. »', RG, 'd', tel ? 22 : 27), 'pop')
          + IN(W / 2, tel ? 100 : 98, k.vide, carton(tel ? 'Liste vide ≠ panne' : 'Une liste vide n’est pas une panne', tel ? 25 : 28, RG), 'stamp')),
    };
  };

  /* 15. Le chronomètre : où gagner du temps. */
  plans['Trop lent'] = ({ k, W, H, tel }) => {
    const sol = tel ? 656 : 488, p1 = k.reglages - 0.5;
    const chrono = C(0, 0, 66, U('laiton'), ct(4)) + C(0, 0, 52, CR, ct(2.5)) + many(12, (i) => L(`M${n(Math.sin(i * Math.PI / 6) * 43)} ${n(-Math.cos(i * Math.PI / 6) * 43)}L${n(Math.sin(i * Math.PI / 6) * 49)} ${n(-Math.cos(i * Math.PI / 6) * 49)}`, EN, 3)) + R(-9, -84, 18, 18, U('laiton'), ct(3)) + AMB('spin', 150, 2, L('M0 0V-40', '#c83a44', 6) + C(0, 0, 1, '#c83a44')) + C(0, 0, 7, EN);
    const gain = (x, y, a, titre, val, c, h) => IN(x, y, a, R(-(tel ? 100 : 130), -h, tel ? 200 : 260, h, c, `rx="10" ${ct(3.5)}`) + T(0, 34, titre, { s: tel ? 20 : 23 }) + T(0, -h - 16, val, { s: tel ? 28 : 34, f: CR }), 'leve');
    const by = tel ? 576 : 444;
    const N = tel ? 6 : 9;
    const pluie = many(30, (i) => `<g data-id="g${i}" opacity="0">${feuille(36, 46)}</g>`);
    const fy = tel ? 360 : 280, fx = W / 2;
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          qui(tel ? 76 : 120, tel ? 400 : 470, tel ? 160 : 230, k.albert - 0.4, 'albert', '')
          + IN(tel ? 320 : 120, tel ? 230 : 160, k.mesure - 0.4, chrono, 'drop', { z: tel ? k.ms - 0.3 : undefined })
          + IN(W / 2 + (tel ? 0 : 60), tel ? 110 : 96, k.lent, carton('C’est lent', tel ? 28 : 34, RG), 'stamp', { z: k.mesure })
          + IN(W / 2 + (tel ? 0 : 60), tel ? 110 : 96, k.mesure, carton('Mesurer d’abord, étape par étape', tel ? 21 : 27, OR), 'rise')
          + G(tel ? 240 : 560, by, R(-(tel ? 230 : 320), 0, tel ? 460 : 640, 14, U('boisH'), `rx="4" ${ct(3)}`))
          + gain(tel ? 130 : 420, by, k.ms - 0.3, 'La recherche', '− 150 ms', '#5c568a', tel ? 26 : 30)
          + gain(tel ? 350 : 720, by, k.seconde - 0.5, tel ? 'Moins de fiches' : 'Moins de fiches', '> 1 s', '#2c7268', tel ? 220 : 230)
          + IN(tel ? 350 : 720, tel ? by - 110 : by - 130, k.soixante, many(60, (i) => R(-(tel ? 60 : 80) + (i % 10) * (tel ? 12 : 16), 14 + Math.floor(i / 10) * 13, tel ? 9 : 12, 10, U('pap'), ct(1))) + T(0, 0, '60 fiches', { s: tel ? 24 : 30, f: CR }), 'pop', { z: k.quinze })
          + IN(tel ? 350 : 720, tel ? by - 110 : by - 130, k.quinze, T(0, 0, '60 → 15', { s: tel ? 32 : 42, f: SU, w: 900 }), 'stamp'))
        + temps(p1, null,
          IN(W / 2, tel ? 96 : 92, p1, carton('Deux réglages', tel ? 26 : 30, OR), 'rise')
          + pluie
          + G(fx, fy, F(`M${-(tel ? 190 : 260)} -40H${tel ? 190 : 260}L44 90H-44Z`, '#d9a440', `fill-opacity=".35" stroke="${U('laiton')}" stroke-width="8" stroke-linejoin="round"`) + G(0, 14, carton('Second tri', tel ? 22 : 24, TU)))
          + G(fx, tel ? 600 : 458, R(-(tel ? 210 : 260), 0, tel ? 420 : 520, 16, U('boisH'), `rx="4" ${ct(3)}`))
          + many(15, (i) => IN(fx - (tel ? 182 : 231) + i * (tel ? 26 : 33), tel ? 576 : 434, k.apres + i * 0.09, feuille(tel ? 22 : 28, 46), 'drop'))
          + IN(W / 2, tel ? 168 : 152, k.avant, carton(tel ? 'Beaucoup avant le tri :|ne rien rater' : 'Beaucoup avant le tri : ne rien rater', tel ? 21 : 24, TU), 'stamp')
          + IN(W / 2, tel ? 668 : 512, k.apres, carton('Peu après : aller vite', tel ? 22 : 24, VE), 'stamp', { z: k.verifie })
          + IN(W / 2, tel ? 668 : 512, k.verifie, carton('La bonne page est-elle dans les 15 ?', tel ? 19 : 24, OR), 'rise')
          + IN(fx + (tel ? 0 : 0), tel ? 572 : 430, k.bonne, lueur(0, 0, 70, 80) + feuille(38, 60, { fond: SU }) + G(16, -36, medaille('★', 18)), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 30; i++) {
          const g = $('g' + i); if (!g) continue;
          const u = (t - k.avant + 0.6 - i * 0.12) / 1.3; if (u <= 0 || u >= 1 || t > k.vite + 1) { g.style.opacity = 0; continue; }
          const x = fx + (((i * 53) % 30) - 15) * (tel ? 11 : 15) * (1 - u * 0.75);
          g.setAttribute('transform', `translate(${n(x)} ${n(lerp(120, fy + 4, u * u))}) rotate(${n((((i * 31) % 20) - 10) * 3)})`); g.style.opacity = cl(u * 6) * cl((1 - u) * 5);
        }
      },
    };
  };

  /* 16. À toi : trois fiches numérotées sur la table. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 670 : 500;
    const rw = tel ? 440 : 680, ry = (i) => (tel ? 356 + i * 92 : 278 + i * 78);
    const ligne = (it, i) => IN(W / 2, ry(i), it.a, R(-rw / 2 + 5, -28, rw, 68, '#010f12', 'rx="12" opacity=".4"') + R(-rw / 2, -34, rw, 68, U('pap'), `rx="12" ${ct(3.5)}`) + G(-rw / 2 + 36, 0, medaille(i + 1, 23)) + T(tel ? 12 : 22, 9, it.txt.replace(/^\d\. /, ''), { s: tel ? 21 : 27, f: EN, max: rw - 160 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 32, ry(i), it.on, ok(27), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 32, ry(i), it.mal, ko(23), 'stamp') : '');
    return {
      html: salle(W, H, sol, { ombre: 0.55 })
        + IN(W / 2, tel ? 88 : 88, k.toi, carton('À toi', tel ? 28 : 32, OR), 'stamp')
        + IN(W / 2, tel ? 168 : 142, k.support, carton(tel ? '30 000 questions courtes|par jour' : '30 000 questions courtes par jour', tel ? 22 : 25), 'rise')
        + IN(W / 2, tel ? 236 : 186, k.secondes, carton('2 secondes pour répondre', tel ? 22 : 23, TU), 'pop')
        + IN(W / 2, tel ? 290 : 228, k.numeros - 0.6, carton(tel ? 'Confond les numéros de pièces' : 'La recherche par le sens confond les numéros de pièces', tel ? 20 : 22, RG), 'pop')
        + items.map(ligne).join('')
        + IN(W / 2, tel ? 640 : 502, k.tentante, carton(tel ? 'La 3 est tentante…' : 'La 3 est tentante : il finirait sans doute par trouver', tel ? 21 : 23, VI), 'rise', { z: k.pas })
        + IN(W / 2, tel ? 640 : 502, k.pas, carton(tel ? 'Pas en 2 s,|30 000 fois par jour' : 'Pas en 2 secondes, 30 000 fois par jour', tel ? 21 : 23, RG), 'stamp', { z: k.recu - 1.4 })
        + IN(W / 2, tel ? 640 : 502, k.recu - 1.4, carton(tel ? 'Plus puissant ne lit pas|une page pas reçue' : 'Plus puissant ne lit pas une page qu’il n’a pas reçue', tel ? 21 : 23, RG), 'stamp'),
    };
  };

  /* 17. La bonne page, le dessert, la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 656 : 488, p1 = k.retiens - 0.15, py = tel ? 440 : 374;
    const vx = tel ? 88 : 180, cx = tel ? 370 : 720;
    const regles = [[k.retiens + 0.35, 'Vérifie les pages avant|de changer d’élève', OR, K(0, 0, 0.75, feuille(74, 90, { sur: [1, 2] })) + G(14, 12, loupe(20))], [k.droits, 'Filtre les droits|dans ton code', TU, R(-26, -12, 52, 40, U('laiton'), `rx="8" ${ct(3.5)}`) + L('M-15-12v-10a15 15 0 0 1 30 0v10', '#e8eef6', 8) + C(0, 6, 6, O)], [k.non - 0.6, 'Prévois de dire :|« non trouvé »', RG, R(-28, -36, 56, 72, U('pap'), `rx="5" ${ct(3)}`) + G(0, 0, ko(18))]];
    return {
      html: salle(W, H, sol)
        + temps(0, p1,
          qui(vx, tel ? 640 : 486, tel ? 190 : 260, 0.1, 'virginie', 'Virginie')
          + qui(cx, py + 10, tel ? 180 : 240, 0.3, 'robot', '') + G(cx, py, pupitre(tel ? 200 : 300, sol - py))
          + IN(tel ? 130 : 260, tel ? 300 : 180, k.repose, bulle(tel ? 'Le plafond|pour un repas ?' : 'Le plafond pour un repas ?', TU, 'g', tel ? 20 : 23), 'pop', { z: k.client })
          + IN(tel ? 370 : 680, tel ? 250 : 120, k.client, bulle(tel ? 'Avec un client,|60 euros.' : 'Avec un client, 60 euros.', VE, 'd', tel ? 21 : 26), 'pop', { z: k.dessert })
          + IN(tel ? 240 : 470, tel ? 380 : 296, k.voici - 0.3, lueur(0, 0, 150, 120) + feuille(tel ? 160 : 230, 130, { titre: 'Fiche 13', st: 21, txt: tel ? 'Avec un client :|60 euros' : 'Avec un client : 60 euros', s: 20 }), 'droite')
          + IN(tel ? 310 : 580, tel ? 320 : 236, k.voici + 0.4, ok(24), 'stamp')
          + IN(tel ? 130 : 260, tel ? 300 : 180, k.dessert - 0.8, bulle(tel ? 'Du coup, je prends|un dessert !' : 'Du coup, je prends un dessert !', OR, 'g', tel ? 20 : 23), 'pop')
          + IN(tel ? 228 : 360, tel ? 580 : 420, k.dessert, EL(0, 16, 54, 14, CR, ct(3)) + F('M-34 12L-24-24H24L34 12Z', '#a86538', ct(3)) + F('M-28-24Q-18-48 0-36Q18-50 28-24Z', '#fff8e4', ct(3)) + C(0, -46, 9, '#c83a44', ct(2.5)), 'drop'))
        + temps(p1, null,
          IN(W / 2, tel ? 100 : 100, k.retiens, carton('Retiens la règle', tel ? 28 : 34, OR), 'stamp')
          + regles.map(([a, txt, c, ico], i) => { const x = tel ? 240 : 170 + i * 310, y = tel ? 230 + i * 150 : 300; return IN(x, y, a, R(tel ? -210 : -138, tel ? -64 : -130, tel ? 420 : 276, tel ? 128 : 260, '#0b2a28', `rx="22" stroke="${c}" stroke-width="5"`) + G(tel ? -150 : 0, tel ? 0 : -44, ico) + T(tel ? 44 : 0, tel ? -6 : 62, txt, { s: tel ? 23 : 24, f: CR, max: tel ? 280 : 252 }), 'rise'); }).join('')),
    };
  };

  /* 18. Trois volumes à tirer du rayon. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    return {
      html: salle(W, H, tel ? 650 : 488, { ombre: 0.5 }) + IN(W / 2, tel ? 130 : 100, 0, carton('Pour aller plus loin', tel ? 30 : 36, OR), 'pop')
        + items.map((x, i) => { const h = tel ? 116 : 84, c = ['#86465c', '#5c568a', '#8a6a34'][i]; return IN(W / 2, (tel ? 260 : 200) + i * (tel ? 140 : 108), x.a, `<a href="#/m/${x.vers}">${R(-w / 2 + 6, -h / 2 + 8, w, h, '#010f12', 'rx="10" opacity=".45"')}${R(-w / 2, -h / 2, w, h, c, `rx="10" ${ct(3.5)}`)}${R(-w / 2 + 20, -h / 2 + 3, 10, h - 6, U('laiton'))}${R(w / 2 - 56, -h / 2 + 3, 10, h - 6, U('laiton'))}${R(w / 2 - 34, -h / 2 + 8, 26, h - 16, CR, 'rx="3"')}${T(-14, -h / 2 + (tel ? 32 : 30), x.quoi, { s: tel ? 20 : 20, f: SU, max: w - 120 })}${T(-14, -h / 2 + (tel ? 66 : 64), tel ? coupe(x.titre) : x.titre, { s: tel ? 21 : 25, max: w - 110, lh: 1.15 })}${T(w / 2 - 21, 12, '›', { s: 36, f: EN })}</a>`, 'gauche'); }).join('')
        + IN(tel ? 240 : 870, tel ? 700 : 500, 0.3, K(0, 0, tel ? 0.5 : 0.8, echelle(tel ? 120 : 150)), 'fade'),
    };
  };
  const coupe = (txt) => { if (txt.length < 30) return txt; const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };

  /* Le passage d'un plan à l'autre : l'échelle roulante traverse la salle et découvre la scène suivante. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="rag-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#03110f" stop-opacity=".92"/><stop offset="1" stop-color="#03110f" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#rag-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-90, W + 90, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-7, 0, 14, H, U('boisH'), ct(2.5)) + R(-2, 0, 4, H, '#e8c36a') + G(0, H - 12, echelle(H - 150, tel ? 90 : 110)); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = p < 1 ? 1 : 0;
  }

  FM.films.rag = { defs, plans, dessus, passage, dur: 0.85 };
})();
