/* « Le coût d'une flotte d'agents », film « l'addition » : la salle lie-de-vin à filets d'or de la page, sa caisse en laiton,
   sa tirelire en céramique, ses cinq leviers et sa jauge cadenassée. La facture est une vraie note qui sort de la caisse ;
   le homard, ce que Claude écrit ; le frigo, le cache ; chaque dépense se voit en piles de pièces sur des tables nappées. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#ct-${id})`;
  const OR = '#ffc95c', VE = '#5fe0a8', RO = '#ff6f9e', RG = '#ff4466', TU = '#6fe0ee', VI = '#c3a2ff', CR = '#fff3dc', ENCRE = '#2c0f33';
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="ct-${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="ct-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#1a0624', '#45104a', '#6e2458', '#4d1844']) + lg('sol', ['#6a2a52', '#24091f']) + lg('or', ['#fff3c0', '#e9ab3c', '#8a5414'], 1, 1) + lg('tube', ['#6e4210', '#f4c45c', '#fff3c4', '#c4861f', '#5c350e'], 1, 0)
    + lg('bois', ['#8a4834', '#3c1a1c']) + lg('nappe', ['#cdb9c8', '#fffaf2', '#fff3e4', '#b89cb4'], 1, 0) + lg('argent', ['#6b6488', '#f7f4ff', '#b7aed0', '#6a6288'], 1, 0) + lg('laque', ['#4a1a58', '#a8448a', '#7c2c70', '#30103c'], 1, 0)
    + lg('frigo', ['#7fc9bd', '#d9f6ee', '#a4ded2', '#4f9a92'], 1, 0) + lg('froid', ['#eafcff', '#a8dcee']) + lg('voile', ['#14041c', '#14041c00']) + lg('ardoise', ['#2a1230', '#12061a'])
    + `<radialGradient id="ct-cochon" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#ffd9e6"/><stop offset=".3" stop-color="#f794b8"/><stop offset=".7" stop-color="#d65288"/><stop offset="1" stop-color="#85204f"/></radialGradient>`
    + halo('h-or', '#ffb46a', 0.45) + halo('h-ro', RO, 0.4) + halo('h-tu', TU, 0.4) + halo('h-rg', RG, 0.65) + halo('h-ve', VE, 0.45);

  /* ---------- La salle ---------- */
  const lueur = (x, y, rx, ry, c = 'or') => EL(x, y, rx, ry, U('h-' + c));
  /* Une suspension de laiton qui se balance un peu. */
  const lampe = (x, l, ph = 0) => G(x, 0, AMB('sway', 1.6, 5.5, L(`M0 -4V${l}`, '#7a5418', 3) + F(`M-30 ${l + 22}Q-28 ${l - 2} 0 ${l - 2}Q28 ${l - 2} 30 ${l + 22}Z`, U('or'), ct(2.5)) + EL(0, l + 23, 30, 5, '#fff3c0') + lueur(0, l + 50, 110, 74), ph));
  /* Boiseries, filet d'or et plancher à partir de « sol ». */
  function salle(W, H, sol, o = {}) {
    const pan = many(Math.ceil(W / 150) + 1, (i) => R(i * 150 - 40, 96, 122, sol - 140, '#ffb8d8', 'rx="10" opacity=".06"') + R(i * 150 - 28, 108, 98, sol - 164, '#14041c', 'rx="8" opacity=".2"') + R(i * 150 - 28, sol - 58, 98, 3, '#ffc6e0', 'opacity=".22"'));
    const lattes = many(Math.ceil(W / 80) + 2, (i) => L(`M${i * 80 - 40} ${sol + 8}L${n(W / 2 + (i * 80 - 40 - W / 2) * 1.6)} ${H + 10}`, '#2a0a24', 2, 'opacity=".7"'));
    return R(-10, -10, W + 20, H + 20, U('mur')) + pan + R(-10, sol - 36, W + 20, 9, U('tube')) + R(-10, sol, W + 20, H - sol + 10, U('sol')) + R(-10, sol, W + 20, 6, U('tube')) + lattes
      + lueur(W * 0.12, 190, W * 0.22, 170) + lueur(W * 0.9, 210, W * 0.22, 180, o.a || 'ro')
      + (o.lampes === false ? '' : lampe(o.l1 ?? 36, 70) + lampe(W - (o.l1 ?? 36), 70, 0.4));
  }
  const ombre = (x, y, rx, ry = 8) => EL(x, y, rx, ry, '#0d0313', 'opacity=".5"');
  /* Une table nappée ; le pied en (0,0), le plateau à -h. */
  const table = (w, h = 80) => ombre(0, 2, w * 0.5, 10) + R(-w * 0.06, -h, w * 0.12, h, U('bois'), ct(2.5)) + F(`M${-w / 2} ${-h}Q${-w / 2 - 6} ${-h + 30} ${-w / 2 - 2} ${-h + 46}q${w * 0.125} 14 ${w * 0.25} 0q${w * 0.125} 14 ${w * 0.25} 0q${w * 0.125} 14 ${w * 0.25} 0q${w * 0.125} 14 ${w * 0.25} 0Q${w / 2 + 6} ${-h + 30} ${w / 2} ${-h}Z`, U('nappe'), ct(3)) + EL(0, -h, w / 2, 11, '#fffaf2', ct(3));
  /* Une cloche d'argent posée sur (0,0). */
  const cloche = (s = 1) => K(0, 0, s, EL(0, 0, 54, 9, U('argent'), ct(2.5)) + F('M-46-2Q-46-50 0-50Q46-50 46-2Z', U('argent'), ct(3)) + C(0, -56, 7, U('or'), ct(2)) + L('M-30-14Q-28-36-6-42', '#fff', 5, 'opacity=".8"'));
  const assiette = (s = 1, c = '#d98a3a') => K(0, 0, s, EL(0, 0, 46, 13, '#fffaf2', ct(2.5)) + EL(0, -2, 30, 8, '#e9dccb') + F('M-22-3Q-14-22 2-18Q20-24 22-3Q0 6-22-3Z', c, ct(2)) + C(-6, -12, 3, '#fff1b0') + C(9, -9, 3, '#5fae54'));
  /* Le homard, couché, centré. */
  const homard = (s = 1) => { const c = '#e8432f', c2 = '#b8281f';
    const pince = (k) => K(k * 44, -14, 1, L(`M${-k * 22} 14Q0 14 ${k * 6} -6`, c2, 9) + F(`M${k * -6} -10C${k * -12} -40 ${k * 24} -46 ${k * 26} -20L${k * 6} -22L${k * 22} -8C${k * 12} 6 ${k * -2} 0 ${k * -6} -10Z`, c, ct(2.5)));
    return K(0, 0, s, many(3, (i) => L(`M-14 ${4 + i * 8}l-22 ${8 + i * 2}M14 ${4 + i * 8}l22 ${8 + i * 2}`, c2, 4)) + pince(-1) + pince(1)
      + F('M-20-12Q0-28 20-12Q24 12 12 24Q0 30-12 24Q-24 12-20-12Z', c, ct(3)) + L('M-16 6q16 8 32 0M-13 17q13 7 26 0', c2, 3) + F('M-12 24L-26 44Q0 52 26 44L12 24Z', c, ct(2.5))
      + L('M-7-20Q-22-48-40-46M7-20Q22-48 40-46', c2, 2.5) + C(-8, -16, 3.5, O) + C(8, -16, 3.5, O)); };
  const sou = (x, y, r = 20) => EL(x, y + 4, r, r * 0.38, '#7a4a10') + EL(x, y, r, r * 0.38, U('or')) + EL(x, y, r * 0.62, r * 0.22, 'none', 'stroke="#9a6418" stroke-width="1.5"');
  /* Une pile de q pièces, le pied en (0,0). */
  const pile = (q, r = 24, pas = 8) => ombre(3, 5, r + 8, 6) + many(q, (i) => sou(((i * 7) % 5) - 2, -i * pas, r));
  /* La tirelire en céramique, posée sur (0,0). */
  const cochon = (s = 1) => { const t = 'stroke="#5a1436" stroke-width="3" stroke-linejoin="round"';
    return K(0, 0, s, ombre(0, 2, 70, 10) + [-40, 30].map((x) => R(x - 11, -30, 22, 30, '#b83a70', `rx="8" ${t}`)).join('') + L('M62-64q26-2 16-18q-14-4-6 10q8 8 18-4', '#d65288', 6)
      + EL(0, -66, 68, 52, U('cochon'), t) + F('M-40-106Q-42-136-18-136Q-10-120-16-110Z', '#f58db4', t) + EL(-66, -62, 14, 22, '#f58db4', t) + C(-70, -62, 4, '#5a1436') + C(-61, -62, 4, '#5a1436')
      + EL(-34, -84, 5, 7, '#2a0a1e') + C(-36, -87, 2, '#fff') + EL(8, -116, 20, 4, '#2a0718') + L('M-16-110Q4-118 26-108', '#fff', 5, 'opacity=".6"')); };
  /* La caisse en laiton ; le pied en (0,0), l'écran affiche « txt ». */
  const caisse = (s = 1, txt = '$', id) => K(0, 0, s, ombre(0, 3, 100, 11) + R(-92, -44, 184, 44, U('bois'), `rx="7" ${ct(3)}`) + R(-30, -28, 60, 12, U('or'), 'rx="6"')
    + F('M-80-44L-68-150H68L80-44Z', U('laque'), ct(3)) + many(12, (i) => C(-45 + (i % 4) * 30, -122 + Math.floor(i / 4) * 24, 8.5, CR, ct(2.5))) + R(-84, -56, 168, 14, U('or'), `rx="6" ${ct(2)}`)
    + F('M-72-150v-30q0-16 16-16h112q16 0 16 16v30z', U('or'), ct(3)) + R(-60, -188, 120, 32, '#150a1c', 'rx="7"') + T(0, -164, txt, { s: 24, f: '#8dffc4', max: 110, p: id ? `data-id="${id}"` : '' })
    + L('M80-96h18v-30', U('or'), 9) + C(98, -132, 11, '#b95898', ct(2.5)) + C(0, -200, 8, U('tube'), ct(2)));
  /* La note : un ticket de papier, bord du haut en (0,0), bords crantés. */
  const ticket = (w, h, corps = '') => { const d = w / 16; return F(`M${-w / 2 + 6} 8V${h + 4}Z`, 'none') + F(`M${-w / 2} 0${many(8, () => `l${n(d)} -7l${n(d)} 7`)}V${h}${many(8, () => `l${n(-d)} 7l${n(-d)} -7`)}Z`, CR, 'stroke="#b89a78" stroke-width="2"') + corps; };
  const lignes = (w, y0, q, pas = 20) => many(q, (i) => L(`M${-w / 2 + 16} ${y0 + i * pas}h${n(w * (0.42 + ((i * 13) % 5) / 18))}M${w / 2 - 38} ${y0 + i * pas}h22`, '#c7b098', 5));
  /* Une plaque de laiton gravée, centrée : le terme officiel en grand, son sens dessous. */
  const enseigne = (mot, sous, l = 380) => { const h = sous ? 96 : 66; return R(-l / 2 + 5, -h / 2 + 8, l, h, '#0d0313', 'rx="16" opacity=".5"') + R(-l / 2, -h / 2, l, h, U('or'), `rx="16" ${ct(3.5)}`) + R(-l / 2 + 8, -h / 2 + 8, l - 16, h - 16, '#241030', 'rx="10"') + [-1, 1].map((k) => C(k * (l / 2 - 20), -h / 2 + 20, 3.5, '#f4c45c')).join('') + T(0, sous ? -4 : 12, mot, { s: 34, f: OR, max: l - 40 }) + (sous ? T(0, 29, sous, { s: 19, f: CR, w: 600, max: l - 36 }) : ''); };
  /* Une ardoise cerclée d'or. */
  const ardoise = (w, h, c = OR) => R(-w / 2, -h / 2, w, h, U('ardoise'), `rx="16" stroke="${c}" stroke-width="4"`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 'none', `rx="10" stroke="${c}" stroke-width="1.5" opacity=".5"`);
  const qui = (x, y, h, a, nom, q, o = {}) => IN(x, y, a, perso(q, h, o) + G(0, 14, plaque(nom, '', 19)), 'rise');
  /* La jauge du budget : aiguille data-id « aig ». */
  const cadran = (r, id = 'aig') => { const pt = (a, k) => `${n(r * k * Math.cos(a * Math.PI / 180))} ${n(r * k * Math.sin(a * Math.PI / 180))}`; const arc = (a, b, c) => L(`M${pt(a, 0.64)}A${r * 0.64} ${r * 0.64} 0 0 1 ${pt(b, 0.64)}`, c, r * 0.17, 'style="stroke-linecap:butt"');
    return C(6, 10, r, '#0d0313', 'opacity=".45"') + C(0, 0, r, U('or'), ct(3)) + C(0, 0, r * 0.86, CR, ct(2)) + arc(150, 270, VE) + arc(270, 330, '#f2a93a') + arc(330, 390, RG) + L(`M${pt(330, 0.46)}L${pt(330, 0.84)}`, '#7a0c24', r * 0.06) + `<g data-id="${id}" transform="rotate(150)">${L(`M0 0H${n(r * 0.62)}`, ENCRE, r * 0.065)}</g>` + C(0, 0, r * 0.11, U('or'), ct(2)); };
  const cadenas = (s = 1) => K(0, 0, s, L('M-16-4v-12a16 16 0 0 1 32 0v12', '#e8dccb', 9) + R(-26, -6, 52, 40, U('or'), `rx="8" ${ct(3)}`) + C(0, 10, 6, O) + L('M0 12v10', O, 5));
  /* Le frigo : le pied en (0,0), 150 × 270. La lumière intérieure est data-id « ampoule ». */
  const frigo = (s = 1, ouvert = true) => K(0, 0, s, ombre(0, 4, 96, 11) + R(-75, -272, 150, 268, U('frigo'), `rx="26" ${ct(4)}`) + R(-66, -4, 14, 8, O) + R(52, -4, 14, 8, O)
    + (ouvert ? R(-60, -184, 120, 168, U('froid'), `rx="10" ${ct(3)}`) + `<g data-id="ampoule">${lueur(0, -140, 80, 70, 'tu')}${C(0, -176, 6, '#fffbe0')}</g>` + L('M-60-128h120M-60-72h120', '#6aa8b8', 5)
      + G(-30, -129, assiette(0.6)) + R(12, -164, 22, 35, '#f2a93a', `rx="6" ${ct(2)}`) + G(16, -73, assiette(0.7, '#8ac0e8')) + R(-46, -114, 30, 41, '#e87a8a', `rx="6" ${ct(2)}`) + G(-6, -18, cloche(0.55))
      : L('M-75-184H75', '#4f9a92', 5) + R(44, -246, 10, 42, U('argent'), 'rx="5"') + R(44, -166, 10, 70, U('argent'), 'rx="5"'))
    + (s < 0.82 ? '' : R(-46, -248, 92, 30, '#2a1230', 'rx="8"') + T(0, -226, 'CACHE', { s: 20, f: TU })));
  /* Une toque posée sur un cuisinier. */
  const marmite = (s = 1) => K(0, 0, s, ombre(0, 2, 52, 7) + R(-44, -52, 88, 52, U('tube'), `rx="12" ${ct(3)}`) + R(-50, -62, 100, 12, U('or'), `rx="6" ${ct(2.5)}`) + L('M-44-34h-16M44-34h16', U('or'), 9)
    + AMB('bob', 6, 2.2, L('M-16-74q-10-14 0-26M12-76q10-14 0-28', '#fff', 5, 'opacity=".4"')));
  /* Une tête de bonne humeur ou de chiffre : le fond d'un écriteau sous les objets. */
  const carton = (txt, c, s = 20) => chip(txt, c, s, { fond: '#1e0a28' });

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La note sort de la caisse ; elle est trois fois plus longue. Puis la grande table et le homard. */
  plans['La note'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 450;
    const avant = { x: tel ? 120 : 360, y: tel ? 150 : 100 }, apres = { x: tel ? 340 : 590, y: tel ? 150 : 100 };
    const hA = tel ? 112 : 98, hB = hA * 3;
    const note = (titre, h, total) => ticket(tel ? 170 : 180, h, T(0, 30, titre, { s: 21, f: ENCRE }) + L(`M-70 42h140`, ENCRE, 2) + lignes(tel ? 170 : 180, 58, Math.floor((h - 90) / 19), 19) + T(0, h - 12, total, { s: 28, f: '#a01c3c', w: 900 }));
    const tx = tel ? 240 : 480, ty = tel ? 500 : 420, w = tel ? 430 : 560;
    const sieges = tel ? [-150, 0, 150] : [-210, -105, 105, 210];
    const total = tel ? 220 : 210;
    return {
      html: salle(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.total - 0.2}">`
        + IN(avant.x, sol + (tel ? 8 : 20), 0, caisse(tel ? 0.72 : 0.8, ''), 'fade')
        + IN(avant.x, avant.y, k.virginie + 0.6, note('Avant', hA, '× 1'), 'leve', { d: 0.7 })
        + `<g data-id="longue">${G(apres.x, apres.y, ticket(tel ? 170 : 180, 70, T(0, 30, 'Ce mois', { s: 21, f: ENCRE }) + L('M-70 42h140', ENCRE, 2)))}</g>`
        + IN(apres.x, apres.y, k.triple, note('Ce mois', hB, '× 3'), 'leve', { d: 0.9 })
        + IN(tel ? 240 : 475, tel ? 622 : 478, k.memes, carton(tel ? 'Mêmes clients,|mêmes demandes' : 'Mêmes clients, mêmes demandes', TU, 21), 'rise')
        + '</g>'
        + qui(tel ? 66 : 110, tel ? 696 : 500, tel ? 150 : 210, 0, 'Virginie', 'virginie')
        + qui(tel ? 414 : 850, tel ? 696 : 500, tel ? 150 : 210, k.albert - 0.4, 'Albert', 'albert')
        + IN(tel ? 414 : 800, tel ? 550 : 272, k.albert, bulle('Tu m’expliques ?', RO, 'd', 21), 'pop', { z: k.total })
        /* Un seul total */
        + `<g data-fx="fade" data-a="${k.total - 0.2}" data-z="${k.table - 0.2}">${IN(tx, tel ? 130 : 90, k.total - 0.2, ticket(280, 330, lignes(280, 30, 11, 22) + R(-130, 14, 260, 246, CR, 'opacity=".72"') + T(0, 140, '?', { s: 110, f: '#b89a78' }) + L('M-120 270h240', ENCRE, 3) + T(0, 312, 'TOTAL : × 3', { s: 32, f: '#a01c3c', w: 900 })), 'drop')}</g>`
        /* La grande table */
        + `<g data-fx="fade" data-a="${k.table - 0.2}">${sieges.map((x, i) => G(tx + x, ty - (tel ? 62 : 74), perso(['client', 'employe', 'expert', 'juge'][i], tel ? 136 : 160))).join('')}`
        + G(tx, ty + (tel ? 60 : 50), table(w, tel ? 130 : 140))
        + sieges.map((x, i) => G(tx + x * 0.9, ty - (tel ? 72 : 90), cloche(tel ? 0.72 : 0.9))).join('')
        + IN(tx, ty - (tel ? 66 : 84), k.note, K(0, 0, tel ? 0.8 : 0.9, G(0, -18, ticket(120, 70, lignes(120, 14, 2) + T(0, 62, '1 NOTE', { s: 24, f: '#a01c3c' })))), 'drop')
        + IN(tx, ty - (tel ? 252 : 214), k.homard - 0.5, EL(0, 26, total / 2, 18, U('argent'), ct(3)) + homard(tel ? 1.2 : 1.35), 'pop')
        + sieges.map((x, i) => IN(tx + x, ty - (tel ? 212 : 246), k.homard + 0.2 + i * 0.2, AMB('bob', 5, 1.6, T(0, 0, '?', { s: 44, f: OR, w: 900 }), i * 0.2), 'pop')).join('')
        + '</g>'
        + IN(tx, tel ? 112 : 90, k.note, carton('Qui a pris le homard ?', OR, tel ? 24 : 28), 'stamp', { z: k.qui })
        + IN(tx, tel ? 112 : 90, k.qui, enseigne('Qui a commandé quoi ?', '', tel ? 430 : 520), 'stamp'),
      tick(t, $) { const g = $('longue'); if (g) g.style.opacity = t > k.virginie + 0.6 && t < k.triple ? 1 : 0; },
    };
  };

  /* 2. Deux menus ; puis vingt assiettes chacun, les ratées reviennent, Léon les refait à la main. */
  plans['Le menu pas cher'] = ({ k, W, H, tel }) => {
    const xs = tel ? [122, 358] : [250, 710], y0 = tel ? 196 : 162;
    const ard = (titre, prix, c) => ardoise(tel ? 216 : 320, tel ? 148 : 150, c) + T(0, tel ? -38 : -40, titre, { s: 20, f: CR, w: 700 }) + T(0, 8, prix, { s: tel ? 38 : 46, f: c, w: 900 }) + T(0, 40, 'par demande', { s: 19, f: CR, w: 600 });
    /* vingt assiettes par menu : 11 réussies sur 20 contre 19 sur 20 */
    const pas = tel ? 42 : 56, gy = tel ? 338 : 268;
    const ordre = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0];
    const grille = (x, bon, a, nom) => many(20, (i) => { const rate = bon === 19 ? i === 13 : ordre[i] === 1; const px = x + ((i % 5) - 2) * pas, py = gy + Math.floor(i / 5) * (tel ? 44 : 46);
      return IN(px, py, a + i * 0.05, `<g data-id="${nom}${i}">${assiette(tel ? 0.4 : 0.52)}</g>` + (rate ? G(tel ? 11 : 15, -12, `<g data-fx="pop" data-a="${a + 1 + i * 0.03}">${ko(tel ? 8 : 10)}</g>`) : ''), 'pop'); });
    const fin = tel ? [[122, 520], [358, 520]] : [[250, 480], [710, 480]];
    return {
      html: salle(W, H, tel ? 640 : 490)
        + `<g data-fx="fade" data-a="0" data-z="${k.refais}">`
        + IN(xs[0], y0, k.premier - 0.6, ard('Assistant n° 1', '4 centimes', TU), 'drop') + IN(xs[1], y0, k.second - 0.4, ard('Assistant n° 2', '9 centimes', VI), 'drop')
        + IN(W / 2, tel ? 400 : 330, 0, enseigne('Le moins cher ?', 'une question piège', tel ? 330 : 380), 'pop', { z: k.premier - 0.5 })
        + IN(W / 2, tel ? 520 : 462, 0, cochon(tel ? 0.8 : 0.85), 'fade', { z: k.premier - 0.5 })
        + grille(xs[0], 11, k.p55 - 0.3, 'a') + grille(xs[1], 19, k.p95 - 0.3, 'b')
        + IN(xs[0], tel ? 524 : 510, k.p55, carton('11 sur 20', RO, 20), 'pop', { z: k.rate }) + IN(xs[1], tel ? 524 : 510, k.p95, carton('19 sur 20', VE, 20), 'pop', { z: k.rate })
        /* Léon refait les ratées */
        + qui(tel ? 240 : 480, tel ? 690 : 500, tel ? 150 : 132, k.leon - 0.2, 'Léon', 'leon')
        + IN(tel ? 380 : 690, tel ? 620 : 446, k.trois, K(0, 0, 1, piece(30) + G(0, 56, carton('3 $ la reprise', RG, 20))), 'drop')
        + IN(tel ? 100 : 250, tel ? 560 : 462, k.rate, carton(tel ? 'Raté ?|Repris à la main' : 'Ratée ? À la main', RG, 20), 'pop', { z: k.refais })
        + '</g>'
        /* Le calcul refait : deux piles */
        + `<g data-fx="fade" data-a="${k.refais}" data-z="${k.cuisine}">${IN(W / 2, tel ? 112 : 92, k.refais, carton('Avec la reprise de Léon', OR, tel ? 22 : 25), 'pop')}`
        + IN(xs[0], tel ? 500 : 420, k.un39 - 0.5, pile(tel ? 27 : 24, tel ? 44 : 54, tel ? 10 : 9), 'leve', { d: 0.9 }) + IN(xs[1], tel ? 500 : 420, k.c24 - 0.5, pile(5, tel ? 44 : 54, tel ? 10 : 9), 'leve', { d: 0.6 })
        + IN(fin[0][0], tel ? 190 : 150, k.un39, T(0, 0, '1,39 $', { s: tel ? 42 : 52, f: RO, w: 900 }), 'stamp') + IN(fin[1][0], tel ? 388 : 320, k.c24, T(0, 0, '0,24 $', { s: tel ? 42 : 52, f: VE, w: 900 }), 'stamp')
        + IN(fin[0][0], fin[0][1] + 40, k.refais, carton('n° 1 : 4 centimes', TU, 19), 'pop') + IN(fin[1][0], fin[1][1] + 40, k.refais, carton('n° 2 : 9 centimes', VI, 19), 'pop') + '</g>'
        /* Renvoyé en cuisine */
        + `<g data-fx="fade" data-a="${k.cuisine}" data-z="${k.reussie - 0.3}">${IN(W / 2, tel ? 150 : 110, k.cuisine, carton(tel ? 'Le menu pas cher repart|en cuisine une fois sur deux' : 'Le menu pas cher repart en cuisine une fois sur deux', RO, tel ? 20 : 24), 'pop')}`
        + G(tel ? 382 : 760, tel ? 600 : 460, R(-70, -230, 140, 230, U('bois'), `rx="10" ${ct(4)}`) + C(0, -160, 34, '#ffd890', ct(5)) + T(0, -80, 'CUISINE', { s: 20, f: OR }) + C(-48, -110, 7, U('or'), ct(2)))
        + `<g data-id="retour">${assiette(tel ? 1.6 : 2.2)}<g transform="translate(0 -56)">${ko(20)}</g></g>`
        + qui(tel ? 84 : 180, tel ? 600 : 460, tel ? 180 : 220, k.cuisine, 'Léon', 'leon') + '</g>'
        + `<g data-fx="fade" data-a="${k.reussie - 0.3}">${IN(W / 2, tel ? 220 : 170, k.reussie, enseigne('Tâche réussie', 'la seule chose dont on compte le prix', tel ? 440 : 520), 'stamp')}`
        + G(W / 2, tel ? 520 : 440, table(tel ? 300 : 360, 100)) + IN(W / 2, tel ? 420 : 340, k.reussie - 0.3, assiette(1.8), 'drop') + IN(W / 2 + 74, tel ? 372 : 290, k.reussie + 0.4, ok(28), 'stamp')
        + IN(W / 2 - (tel ? 100 : 130), tel ? 420 : 340, k.reussie + 0.2, pile(3, 26), 'leve') + '</g>',
      tick(t, $) {
        const r = $('retour'); if (r) { const p = pr(t, k.cuisine + 0.3, 2.4, E.io), x = lerp(tel ? 150 : 300, tel ? 370 : 730, p); r.setAttribute('transform', `translate(${n(x)} ${n((tel ? 420 : 340) - Math.sin(p * Math.PI) * 90)}) rotate(${n(Math.sin(p * 9) * 7)})`); r.style.opacity = 1 - cl((p - 0.88) * 8); }
      },
    };
  };

  /* 3. La note, ligne par ligne : lu 1, relu au plus 0,1, écrit 5. */
  plans['Lire la note'] = ({ k, W, H, tel }) => {
    const w = tel ? 452 : 640, x = W / 2, y = tel ? 118 : 90;
    const rang = (i) => y + (tel ? 112 : 88) + i * (tel ? 150 : 108);
    const nom = tel ? -206 : -296, valx = tel ? 176 : 260;
    const ligne = (i, titre, sous, c, a, av, q, dessin) => IN(x, rang(i), a, R(-w / 2 + 12, tel ? -56 : -46, w - 24, tel ? 130 : 94, c, 'rx="12" opacity=".16"') + T(nom, -12, titre, { s: 30, f: ENCRE, a: 'start', w: 900 }) + T(nom, 22, tel && i === 0 ? 'pour la première|fois : plein tarif' : sous, { s: 19, f: '#6a3a5c', a: 'start', w: 650, max: 250 })
      + G(tel ? 20 : 20, tel ? 46 : 28, dessin), 'gauche') + IN(x + valx, rang(i) + (tel ? 2 : 10), av, T(0, 0, q, { s: 38, f: '#a01c3c', w: 900 }), 'stamp');
    const h = tel ? 530 : 398;
    return {
      html: salle(W, H, tel ? 660 : 500, { l1: 20 })
        + `<g data-fx="fade" data-a="0" data-z="${k.vois}">` + IN(x, y, 0, ticket(w, h, T(0, 36, 'LA NOTE, le prix d’un token', { s: tel ? 22 : 24, f: ENCRE }) + L(`M${-w / 2 + 20} 50H${w / 2 - 20}`, ENCRE, 2.5)), 'fade')
        + `<g data-fx="fade" data-a="0" data-z="${k.lit}">${IN(x, y + (tel ? 250 : 190), 0, lignes(w - 60, 0, 6, 30), 'fade')}</g>`
        + ligne(0, 'Lu', 'pour la première fois : plein tarif', '#2a9ab0', k.lit, k.plein, '× 1', pile(2, 22))
        + ligne(1, 'Relu', 'déjà dans le cache', '#7a4ad0', k.relit, k.dix, '≤ 0,1', EL(0, 0, 14, 5, U('or'), ct(1.5)))
        + ligne(2, 'Écrit', 'la réponse', '#e0386a', k.ecrit, k.cinq, '× 5', pile(10, 22, 6))
        + IN(x + (tel ? 98 : 88), rang(1) + (tel ? 44 : 38), k.frigo, frigo(tel ? 0.3 : 0.29), 'drop')
        + IN(x + (tel ? 96 : 110), rang(2) + (tel ? 20 : 4), k.homard, homard(tel ? 0.85 : 0.8), 'pop')
        + `</g><g data-fx="fade" data-a="${k.vois}">`
        + G(tel ? 120 : 200, tel ? 640 : 490, perso('robot', tel ? 210 : 260))
        + IN(tel ? 230 : 370, tel ? 420 : 260, k.reflechit, C(-56, 60, 9, '#fff6e6') + C(-36, 40, 14, '#fff6e6') + EL(50, -10, tel ? 130 : 150, 62, '#fff6e6', ct(3)) + AMB('pulse', 0.06, 1.6, T(50, -14, 'Hmm… voyons', { s: 24, f: ENCRE })) + T(50, 22, 'avant de répondre', { s: 19, f: '#6a3a5c' }), 'pop')
        + IN(tel ? 240 : 660, tel ? 130 : 130, k.thinking, enseigne('Thinking', 'c’est de l’écriture', tel ? 300 : 360), 'stamp')
        + IN(tel ? 360 : 750, tel ? 500 : 250, k.thinking + 0.4, ticket(180, 190, T(0, 30, 'Écrit', { s: 24, f: ENCRE }) + lignes(180, 52, 5, 20) + R(-76, 148, 152, 30, '#e0386a', 'rx="6" opacity=".22"') + T(0, 170, 'thinking × 5', { s: 20, f: '#a01c3c' })), 'leve')
        + IN(tel ? 240 : 660, tel ? 690 : 500, k.sur, carton('Et c’est sur la note', RG, 22), 'stamp') + '</g>',
    };
  };

  /* 4. Le frigo était débranché : l'heure collée en tête des consignes. */
  plans['Le homard, c’était le frigo'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 466, fx = tel ? 370 : 760, fs = tel ? 0.95 : 1.1;
    const cx = tel ? 140 : 300, cy = tel ? 214 : 130;
    const feuille = ticket(tel ? 250 : 320, tel ? 250 : 230, T(0, 34, 'Les consignes', { s: 23, f: ENCRE }) + lignes(tel ? 250 : 320, 98, 6, 22));
    const prise = [fx - (tel ? 130 : 200), sol + 14];
    return {
      html: salle(W, H, sol, { l1: 30, a: 'tu' })
        + R(prise[0] - 24, prise[1] - 42, 48, 48, CR, `rx="10" ${ct(3)}`) + C(prise[0] - 8, prise[1] - 18, 4, O) + C(prise[0] + 8, prise[1] - 18, 4, O)
        + `<path data-id="fil" d="" fill="none" stroke="#1c0a1e" stroke-width="7" stroke-linecap="round"/><g data-id="fiche">${R(-13, -11, 26, 22, '#1c0a1e', 'rx="5"')}${L('M-6-11v-10M6-11v-10', '#c9c0d8', 4)}</g>`
        + G(fx, sol, frigo(fs))
        + `<g data-id="noir" opacity="0">${R(fx - 60 * fs, sol - 184 * fs, 120 * fs, 168 * fs, '#08121c', 'rx="10" opacity=".8"')}</g>`
        /* les deux prix */
        + `<g data-fx="fade" data-a="0" data-z="${k.mardi - 0.3}">${IN(W / 2, tel ? 112 : 88, k.explication, carton('Le coût d’une tâche', OR, 23), 'pop')}`
        + IN(tel ? 100 : 190, sol - 4, k.normale, caisse(tel ? 0.9 : 1.05, '0,21 $'), 'drop') + IN(tel ? 100 : 190, sol - (tel ? 230 : 270), k.avec, carton('avec le cache', VE, 21), 'pop')
        + IN(tel ? 120 : 450, tel ? 286 : sol - 4, k.sans, caisse(tel ? 0.9 : 1.05, '0,77 $'), 'drop') + IN(tel ? 120 : 450, tel ? 310 : sol - 270, k.sans + 0.4, carton('sans cache', RG, 21), 'pop') + '</g>'
        /* mardi : l'heure en tête */
        + `<g data-fx="fade" data-a="${k.mardi - 0.3}" data-z="${k.debranche - 0.3}">${IN(cx, cy, k.mardi - 0.3, feuille, 'drop')}`
        + IN(cx, tel ? 112 : 88, k.mardi, carton('Un mardi…', TU, 23), 'pop')
        + IN(cx, cy + (tel ? 58 : 62), k.heure, R(-92, -20, 184, 40, '#ffd24a', `rx="8" ${ct(3)}`) + `<text data-id="h" x="0" y="8" font-size="23" font-weight="900" fill="${ENCRE}" text-anchor="middle">Il est 09:00:00</text>`, 'stamp')
        + IN(cx, cy + (tel ? 300 : 276), k.vu, carton('Plus rien n’est « déjà vu »', RG, tel ? 20 : 23), 'pop', { z: k.plein - 0.2 })
        + IN(cx, cy + (tel ? 300 : 276), k.plein, carton(tel ? 'Même un peu plus|que le plein tarif' : 'Même un peu plus que le plein tarif', RG, tel ? 21 : 23), 'stamp')
        + `<g data-id="oeil" opacity="0">${G(0, 0, R(-(tel ? 130 : 166), -8, tel ? 260 : 332, 16, TU, 'opacity=".55" rx="6"'))}</g></g>`
        + IN(tel ? 116 : 286, tel ? 150 : 140, k.debranche, enseigne('Frigo débranché', 'le cache est perdu', tel ? 224 : 350), 'stamp')
        + IN(tel ? 120 : 420, tel ? 570 : sol, k.erreur, perso('robot', tel ? 210 : 240), 'rise')
        + IN(tel ? 176 : 570, tel ? 306 : 250, k.bien, bulle(tel ? 'Avec plaisir !' : 'Avec plaisir, voilà !', VE, 'd', 21), 'pop')
        + IN(tel ? 120 : 250, tel ? 664 : 396, k.erreur + 0.3, carton('Aucun message d’erreur', VE, tel ? 19 : 22), 'pop'),
      tick(t, $) {
        const p = pr(t, k.change, 0.7, E.out), bx = fx - 70 * fs, by = sol - 30;
        const px = lerp(prise[0], prise[0] + (tel ? 40 : 70), p), py = lerp(prise[1] - 30, prise[1] + 26, p);
        $('fil')?.setAttribute('d', `M${n(bx)} ${n(by)}Q${n((bx + px) / 2)} ${n(sol + 60)} ${n(px)} ${n(py + 6)}`);
        $('fiche')?.setAttribute('transform', `translate(${n(px)} ${n(py)}) rotate(${n(p * 40)})`);
        const noir = $('noir'); if (noir) noir.setAttribute('opacity', pr(t, k.change + 0.2, 0.4));
        const h = $('h'); if (h) { const s = Math.max(0, Math.floor((t - k.heure) * 3)); h.textContent = `Il est 09:0${Math.floor(s / 60) % 10}:${String(s % 60).padStart(2, '0')}`; }
        const o = $('oeil'); if (o) { const q = pr(t, k.relit, 1.5, E.lin); o.setAttribute('transform', `translate(${cx} ${n(cy + 30 + q * (tel ? 200 : 180))})`); o.setAttribute('opacity', t > k.relit && q < 1 ? 1 : 0); }
      },
    };
  };

  /* 5. Vingt tables ; deux flambent. Puis les tours, et ceux qui mangent en cuisine. */
  plans['Deux tables sur vingt'] = ({ k, W, H, tel }) => {
    const col = tel ? 4 : 5, px = (i) => (tel ? 66 + (i % col) * 116 : 200 + (i % col) * 140), py = (i) => (tel ? 230 + Math.floor(i / col) * 94 : 172 + Math.floor(i / col) * 92);
    const chaudes = [6, 13];
    const tables = many(20, (i) => G(px(i), py(i), `<g data-id="h${i}" opacity="0">${lueur(0, -14, 76, 56, 'rg')}</g>` + K(0, 22, 1, table(74, 30)) + `<g data-id="s${i}">${G(0, -10, pile(2, 14, 5))}</g>` + (chaudes.includes(i) ? `<g data-id="g${i}" opacity="0">${G(0, -10, pile(9, 18, 6))}</g>` : '')));
    /* tours : piles de feuilles relues */
    const bx = tel ? [130, 350] : [300, 660], base = tel ? 560 : 430;
    const feuilles = (q) => many(q, (i) => R(-56 + ((i * 11) % 7) - 3, -14 - i * 13, 112, 11, CR, 'rx="3" stroke="#a88a70" stroke-width="1.5"'));
    return {
      html: salle(W, H, tel ? 640 : 490)
        + `<g data-fx="fade" data-a="0" data-z="${k.tour - 0.3}">${tables}`
        + IN(W / 2, tel ? 124 : 96, k.moyenne, carton(tel ? 'La moyenne… et les excès' : 'Prévoir : la moyenne… mais aussi les excès', OR, 22), 'pop', { z: k.serie })
        + IN(W / 2, tel ? 124 : 96, k.serie, carton(tel ? '20 recherches, 20 tables' : 'Une série de 20 recherches : 20 tables', TU, 22), 'pop', { z: k.tables })
        + IN(W / 2, tel ? 124 : 96, k.tables, enseigne(tel ? '2 tables sur 20' : 'Deux tables sur vingt', 'presque la moitié du total', tel ? 320 : 400), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.tour - 0.3}" data-z="${k.cuisine - 0.3}">${IN(W / 2, tel ? 120 : 94, k.tour, carton('À chaque tour, il relit tout', OR, 22), 'pop')}`
        + G(bx[0], base, R(-70, 0, 140, 12, U('bois'), ct(2.5)) + `<g data-fx="leve" data-a="${k.tour + 0.2}" data-d="1.4">${feuilles(7)}</g>`)
        + G(bx[1], base, R(-70, 0, 140, 12, U('bois'), ct(2.5)) + `<g data-fx="leve" data-a="${k.double}" data-d="1.6">${feuilles(19)}</g>`)
        + IN(bx[0], base + 38, k.tour, carton('10 tours', TU, 21), 'pop') + IN(bx[1], base + 38, k.double, carton('20 tours', RO, 21), 'pop')
        + IN(bx[0], base - 122, k.relit, T(0, 0, '145 000|tokens lus', { s: tel ? 22 : 24, f: CR }), 'rise') + IN(bx[1], base - 296, k.trois, T(0, 0, '390 000|tokens lus', { s: tel ? 22 : 24, f: RO }), 'stamp')
        + IN(tel ? 240 : 480, tel ? 660 : 300, k.tour + 0.4, perso('robot', tel ? 90 : 160), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.cuisine - 0.3}">${IN(W / 2, tel ? 130 : 100, k.cuisine, carton('Ceux qui mangent en cuisine', OR, 23), 'pop')}`
        + R(tel ? 20 : 60, tel ? 180 : 140, W - (tel ? 40 : 120), tel ? 470 : 330, '#3a1a24', `rx="20" ${ct(5)}`) + many(tel ? 5 : 10, (i) => G((tel ? 60 : 110) + i * (tel ? 90 : 82), tel ? 200 : 158, L('M0 0v18', '#c9a04a', 3) + C(0, 34, 17, U('tube'), ct(2))))
        + [[k.juge, 'juge', 'Le modèle qui note', 'LLM-as-judge'], [k.tests, 'expert', 'Les tests', 'evals'], [k.essais, 'employe', 'Les nouveaux essais', 'retries']].map(([a, q, nom, en], i) => { const x = tel ? 150 : 210 + i * 270, y = tel ? 330 + i * 152 : 380; return IN(x - (tel ? 60 : 0), y, a, perso(q, tel ? 124 : 170), 'rise') + IN(x + (tel ? 10 : 0), y - (tel ? 34 : -22), a, G(0, 0, table(tel ? 90 : 130, 34)) + G(0, -36, assiette(0.8)), 'pop') + IN(x + (tel ? 166 : 0), tel ? y - 52 : 444, a + 0.2, carton(tel ? `${nom.replace(/ (qui|essais)/, '|$1')}|(${en})` : `${nom}|(${en})`, OR, 19), 'pop'); }).join('') + '</g>',
      tick(t, $) {
        chaudes.forEach((i, j) => { const q = pr(t, k.deux + j * 0.4, 0.5, E.back), h = $('h' + i), g = $('g' + i), s = $('s' + i); if (h) h.setAttribute('opacity', cl(q) * (0.8 + 0.2 * Math.sin(t * 5))); if (g) { g.setAttribute('opacity', cl(q)); g.setAttribute('transform', `scale(1 ${n(Math.max(0, q))})`); } if (s) s.style.opacity = q > 0.5 ? 0 : 1; });
        for (let i = 0; i < 20; i++) { if (chaudes.includes(i)) continue; const s = $('s' + i); if (s) s.style.opacity = t > k.tables ? 0.5 : 1; }
      },
    };
  };

  /* 6. La jauge du budget : en décembre l'aiguille passe le plafond. */
  plans['Décembre'] = ({ k, W, H, tel }) => {
    const gx = tel ? 240 : 270, gy = tel ? 286 : 280, r = tel ? 150 : 170, sx = tel ? 240 : 700;
    const h = des(31);
    const neige = many(40, (i) => AMB('drift', 10 + h() * 20, 60, C(h() * W, 60 + h() * (H - 120), 1.5 + h() * 2.5, '#fff', 'opacity=".75"'), h()));
    const salleP = many(tel ? 9 : 12, (i) => { const c = tel ? 3 : 4, x = tel ? 80 + (i % c) * 160 : 150 + (i % c) * 220, y = (tel ? 330 : 240) + Math.floor(i / c) * (tel ? 130 : 104); return IN(x, y, k.samedi - 0.3 + i * 0.07, G(-26, -20, perso(['client', 'employe', 'expert'][i % 3], 70)) + G(26, -20, perso(['employe', 'client', 'virginie'][i % 3], 70)) + G(0, 24, table(96, 34)) + G(0, -12, cloche(0.4)), 'pop'); });
    return {
      html: salle(W, H, tel ? 620 : 470)
        + `<g data-fx="fade" data-a="0" data-z="${k.mardi - 0.3}">`
        + G(gx, gy, cadran(r) + G(0, r * 0.52, R(-70, -22, 140, 34, '#241030', 'rx="8"') + `<text data-id="val" x="0" y="3" font-size="23" font-weight="900" fill="#8dffc4" text-anchor="middle">Raclette Palace</text>`))
        + IN(gx + r * 0.9, gy - r * 0.72, k.droit, cadenas(1.1) + G(tel ? -34 : 30, -46, carton('Plafond 50 000 $', RG, 20)), 'drop')
        + IN(sx, tel ? 484 : 160, k.droit, carton('50 000 $ par mois', CR, tel ? 23 : 27), 'pop')
        + IN(sx, tel ? 536 : 230, k.normal, carton('D’habitude : 40 000 $', VE, tel ? 23 : 27), 'pop')
        + IN(sx - (tel ? 140 : 0), tel ? 610 : 320, k.parfait, T(0, 0, 'Parfait ?', { s: 34, f: VE, w: 900 }), 'stamp', { z: k.decembre })
        + IN(sx, tel ? 590 : 306, k.soixante, carton('Décembre : 64 000 $', RG, tel ? 25 : 31), 'stamp')
        + IN(sx, tel ? 644 : 372, k.party, carton(tel ? 'La raclette party' : 'La raclette party', OR, 23), 'pop')
        + IN(sx, tel ? 694 : 438, k.passe, carton('Ça ne passe plus', RG, 27), 'stamp')
        + `<g data-fx="fade" data-a="${k.decembre}">${neige}</g></g>`
        + `<g data-fx="fade" data-a="${k.mardi - 0.3}" data-z="${k.samedi - 0.3}">${IN(W / 2, tel ? 170 : 130, k.mardi, enseigne('Un mardi moyen', 'on ne se prépare pas pour ça', tel ? 370 : 420), 'pop')}`
        + G(W / 2, tel ? 520 : 420, table(220, 80)) + G(W / 2 - 60, tel ? 470 : 370, perso('client', 150)) + G(W / 2, tel ? 520 : 420, table(220, 80)) + G(W / 2 + 40, tel ? 438 : 338, assiette(1)) + '</g>'
        + `<g data-fx="fade" data-a="${k.samedi - 0.3}">${salleP}`
        + IN(W / 2, tel ? 120 : 96, k.samedi, enseigne('Samedi soir', '', tel ? 300 : 340), 'stamp', { z: k.pointe })
        + IN(W / 2, tel ? 130 : 102, k.pointe, enseigne('Peak month', 'fais le calcul sur le mois de pointe', tel ? 420 : 500), 'stamp') + '</g>',
      tick(t, $) {
        const a = $('aig'); if (a) { const v = t < k.normal ? 150 : t < k.soixante - 0.6 ? lerp(150, 294, pr(t, k.normal, 0.9, E.back)) : lerp(294, 362, pr(t, k.soixante - 0.6, 1, E.back)); a.setAttribute('transform', `rotate(${n(v + Math.sin(t * 7) * (t > k.soixante ? 1.5 : 0.4))})`); }
        const val = $('val'); if (val) { val.textContent = t >= k.soixante ? '64 000 $' : t >= k.normal ? '40 000 $' : 'Raclette Palace'; val.setAttribute('fill', t >= k.soixante ? '#ff9db0' : '#8dffc4'); }
      },
    };
  };

  /* 7. La table bruyante : 70 % des appels, 5 % de la note. */
  plans['Le plus bruyant n’est pas le plus cher'] = ({ k, W, H, tel }) => {
    const L_ = tel ? { x: 126, y: 420 } : { x: 260, y: 370 }, D = tel ? { x: 354, y: 420 } : { x: 700, y: 370 };
    const cloches_ = (q, x, y) => many(q, (i) => G(x - (tel ? 66 : 96) + (i % 4) * (tel ? 44 : 64), y - Math.floor(i / 4) * (tel ? 30 : 38), AMB('sway', 13, 0.5 + (i % 3) * 0.09, L('M0-34v-6', OR, 3) + F('M-13-6Q-13-32 0-32Q13-32 13-6L17 0H-17Z', U('or'), ct(2)) + C(0, 3, 4, '#8a5414'), i * 0.13)));
    const h = tel ? 96 : 110;
    return {
      html: salle(W, H, tel ? 620 : 480)
        + G(L_.x, L_.y + h, table(tel ? 200 : 290, h)) + G(D.x, D.y + h, table(tel ? 200 : 290, h))
        + IN(L_.x, L_.y + (tel ? 150 : 145), k.tri, carton('Le tri', TU, 23), 'pop') + IN(D.x, D.y + (tel ? 150 : 145), k.redaction, carton('La rédaction', RO, 23), 'pop')
        + IN(0, 0, k.appels, cloches_(12, L_.x, L_.y - 8), 'fade') + IN(0, 0, k.quatre - 0.2, cloches_(4, D.x, D.y - 8), 'fade')
        + IN(tel ? 240 : 480, tel ? 116 : 90, k.ou, enseigne('Où agir ?', '', tel ? 260 : 300), 'pop', { z: k.appels })
        + IN(tel ? 240 : 480, tel ? 116 : 90, k.appels, carton('Albert compte les appels', TU, 23), 'pop', { z: k.argent })
        + IN(tel ? 240 : 480, tel ? 116 : 90, k.argent, carton('Regarde plutôt l’argent', OR, 24), 'stamp', { z: k.bruyante })
        + IN(L_.x, tel ? 190 : 150, k.tri + 1, T(0, 0, '70 %', { s: tel ? 46 : 56, f: TU, w: 900 }) + T(0, 30, 'des appels', { s: 21, f: CR }), 'pop', { z: k.cinqpc - 0.2 })
        + IN(L_.x, tel ? 190 : 150, k.cinqpc, T(0, 0, '5 %', { s: tel ? 46 : 56, f: VE, w: 900 }) + T(0, 30, 'de la note', { s: 21, f: CR }), 'stamp')
        + IN(D.x, tel ? 190 : 150, k.quatre, T(0, 0, '4', { s: tel ? 46 : 56, f: RO, w: 900 }) + T(0, 30, 'appels', { s: 21, f: CR }), 'pop', { z: k.soixante - 0.2 })
        + IN(D.x, tel ? 190 : 150, k.soixante, T(0, 0, '60 %', { s: tel ? 46 : 56, f: RG, w: 900 }) + T(0, 30, 'de la note', { s: 21, f: CR }), 'stamp')
        + IN(L_.x, L_.y - 12, k.cinqpc + 0.3, G(tel ? 60 : 110, 0, pile(2, tel ? 26 : 30)), 'leve') + IN(D.x + (tel ? 10 : 100), D.y - (tel ? 50 : 12), k.soixante + 0.2, pile(tel ? 13 : 16, tel ? 28 : 32, 9), 'leve', { d: 0.9 })
        + qui(tel ? 66 : 74, tel ? 696 : 510, tel ? 120 : 170, k.ou, 'Albert', 'albert')
        + IN(tel ? 96 : 110, tel ? 570 : 328, k.vire, bulle('Bon, je le vire !', RG, 'g', 21), 'pop', { z: k.argent })
        + IN(W / 2, tel ? 118 : 92, k.bruyante, carton(tel ? 'La plus bruyante n’est pas|la plus chère' : 'La table la plus bruyante n’est pas celle qui dépense le plus', OR, tel ? 19 : 22), 'stamp', { z: k.courts - 0.2 })
        + `<g data-fx="fade" data-a="${k.courts - 0.2}">${IN(tel ? 240 : 480, tel ? 118 : 92, k.courts, carton('Des textes plus courts d’un tiers', TU, tel ? 21 : 25), 'stamp')}`
        + IN(tel ? 240 : 480, tel ? 250 : 130, k.courts, `<g data-id="coupe">${ticket(tel ? 104 : 120, tel ? 180 : 190, lignes(tel ? 104 : 120, 20, 8, 20))}</g>`, 'drop')
        + IN(tel ? 240 : 480, tel ? 478 : 350, k.gain, T(0, 0, '- 14 %', { s: tel ? 44 : 50, f: VE, w: 900 }) + T(0, 28, 'sur la note', { s: 21, f: CR }), 'stamp')
        + IN(tel ? 300 : 480, tel ? 660 : 500, k.reste, carton('Sans toucher au reste', VE, 22), 'pop') + '</g>',
      tick(t, $) {
        const c = $('coupe'); if (c) { const p = pr(t, k.courts + 0.7, 0.8, E.io); c.setAttribute('transform', `scale(1 ${n(1 - p / 3)})`); }
      },
    };
  };

  /* 8. La balance : gros n'est pas lourd. */
  plans['Gros n’est pas cher'] = ({ k, W, H, tel }) => {
    const cx = W / 2, cy = tel ? 370 : 290, bras = tel ? 130 : 250;
    const plateau = (id) => `<g data-id="${id}">${L('M0 0L-70 96M0 0L70 96', '#e9ab3c', 3)}${EL(0, 100, 88, 13, U('or'), ct(3))}<g data-id="${id}c"></g></g>`;
    const outils = R(-76, -118, 152, 118, '#5a3a9a', `rx="12" ${ct(3.5)}`) + R(-76, -118, 152, 22, '#7a5ac0', `rx="10" ${ct(2.5)}`) + L('M-46-66l24 24M-22-66l-24 24', '#fff', 7) + C(36, -54, 18, 'none', 'stroke="#fff" stroke-width="7" stroke-dasharray="9 6"') + T(0, -10, 'les outils', { s: 20, f: CR });
    const dossier = F('M-46-6v-60h34l10 10h48v50z', '#e8a24a', ct(3)) + R(-38, -50, 76, 36, CR, 'rx="3"') + T(0, -26, 'client', { s: 20, f: ENCRE });
    return {
      html: salle(W, H, tel ? 630 : 480)
        + IN(cx, tel ? 112 : 88, k.meme, carton(tel ? 'Dans une seule demande' : 'Dans une seule demande aussi', OR, 23), 'pop', { z: k.multiplie })
        + G(cx, cy, ombre(0, 210, 110, 13) + R(-12, 0, 24, 200, U('tube'), ct(3)) + R(-90, 196, 180, 22, U('bois'), `rx="8" ${ct(3)}`) + `<g data-id="fleau">${R(-bras, -8, 2 * bras, 16, U('or'), `rx="8" ${ct(3)}`)}</g>` + C(0, 0, 18, U('or'), ct(3)) + plateau('pg') + plateau('pd'))
        + IN(cx, cy, 0, '', 'fade')
        + `<g data-id="po" opacity="0">${outils}</g><g data-id="pf" opacity="0">${dossier}</g>`
        + IN(cx - bras, tel ? 170 : 136, k.vingt, T(0, 0, '24 000', { s: 36, f: VI, w: 900 }) + T(0, 30, 'tokens : énorme', { s: 20, f: CR }), 'pop', { z: k.multiplie + 1 })
        + IN(cx + bras, tel ? 170 : 136, k.six, T(0, 0, '6 000', { s: 36, f: OR, w: 900 }) + T(0, 30, 'tokens seulement', { s: 20, f: CR }), 'pop', { z: k.multiplie + 1 })
        + IN(cx - bras + (tel ? 22 : 0), tel ? 612 : 500, k.cache, carton('relus dans le cache', TU, 20), 'pop', { z: k.moitie }) + IN(cx + bras - (tel ? 6 : 0), tel ? 612 : 500, k.neuf, carton('neufs à chaque fois', RG, 20), 'pop', { z: k.moitie })
        + IN(cx, tel ? 112 : 88, k.multiplie, carton('Taille × tarif', OR, 26), 'stamp', { z: k.pondere })
        + IN(cx, tel ? 116 : 90, k.pondere, enseigne('Coût pondéré', 'taille × tarif', tel ? 300 : 340), 'stamp')
        + IN(cx, tel ? 670 : 250, k.deux, carton(tel ? 'Le dossier coûte|2,5 fois plus' : 'Le dossier coûte|2,5 fois plus', RG, 23), 'stamp', { z: k.moitie })
        + IN(cx, tel ? 664 : 500, k.moitie, carton(tel ? 'N’envoie que la moitié|utile du dossier' : 'N’envoie que la moitié utile du dossier', VE, 22), 'pop')
        + IN(cx, tel ? 214 : 196, k.gagnes, T(0, 0, 'Là, tu gagnes', { s: 30, f: VE, w: 900 }), 'stamp'),
      tick(t, $) {
        const a = lerp(0, -10, pr(t, k.outils, 0.8)) + lerp(0, 19, pr(t, k.multiplie + 0.8, 1.1, E.back)) - lerp(0, 5, pr(t, k.moitie + 0.6, 0.8, E.back));
        const rad = a * Math.PI / 180;
        $('fleau')?.setAttribute('transform', `rotate(${n(a)})`);
        const pose = (id, s) => { const x = s * bras * Math.cos(rad), y = s * bras * Math.sin(rad); $(id)?.setAttribute('transform', `translate(${n(x)} ${n(y)})`); return [cx + x, cy + y + 96]; };
        const g = pose('pg', -1), d = pose('pd', 1);
        const pos = (id, p, a0, s) => { const e = $(id); if (!e) return; const q = pr(t, a0, 0.6, E.bounce); e.setAttribute('transform', `translate(${n(p[0])} ${n(p[1] - (1 - q) * 200)}) scale(${n(s)})`); e.setAttribute('opacity', t > a0 ? 1 : 0); };
        pos('po', g, k.outils, tel ? 1 : 1.1); pos('pf', d, k.dossier, (tel ? 1.1 : 1.2) * (1 - 0.14 * pr(t, k.moitie + 0.6, 0.8)));
      },
    };
  };

  /* 9. Une étiquette sur chaque plat ; les comptes d'Anthropic ; on compare. */
  plans['Un nom sur chaque plat'] = ({ k, W, H, tel }) => {
    const xs = tel ? [82, 240, 398] : [230, 480, 730], y = tel ? 330 : 300;
    const etiq = (titre, c) => L('M0-34v20', '#e9d8c0', 2.5) + F(`M-66-14H52L70 8 52 30H-66Z`, CR, `stroke="${c}" stroke-width="3.5"`) + C(56, 8, 4, ENCRE) + T(-8, 15, titre, { s: 21, f: ENCRE, max: 112 });
    const livre = R(-92, -118, 184, 130, '#7a3428', `rx="10" ${ct(4)}`) + R(-80, -108, 78, 110, CR, 'rx="4"') + R(2, -108, 78, 110, CR, 'rx="4"') + G(-41, -96, lignes(70, 12, 5, 17)) + G(41, -96, lignes(70, 12, 5, 17));
    return {
      html: salle(W, H, tel ? 640 : 490)
        + `<g data-fx="fade" data-a="0" data-z="${k.anthropic - 0.3}">${R(-10, y + 10, W + 20, 26, U('bois'), ct(3))}${R(-10, y + 10, W + 20, 6, U('tube'))}`
        + xs.map((x, i) => G(x, y + 8, cloche(tel ? 1.15 : 1.6))).join('')
        + [[k.client, 'Client', TU], [k.fonction, 'Fonction', VI], [k.etape, 'Étape', OR]].map(([a, txt, c], i) => IN(xs[i], y + 78, a, etiq(txt, c), 'stamp')).join('')
        + IN(W / 2, tel ? 130 : 110, k.savoir, enseigne('Qui a commandé ?', 'un nom sur chaque plat', tel ? 380 : 440), 'pop')
        + qui(tel ? 240 : 480, tel ? 666 : 506, tel ? 160 : 100, k.toi - 0.3, 'Toi', 'employe')
        + IN(tel ? 240 : 726, tel ? 478 : 470, k.toi + 0.3, carton('Dans ton propre suivi', VE, 21), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.anthropic - 0.3}" data-z="${k.compare - 0.3}">${IN(W / 2, tel ? 130 : 110, k.anthropic, carton('Anthropic tient aussi ses comptes', OR, tel ? 21 : 25), 'pop')}`
        + G(tel ? 240 : 290, tel ? 370 : 380, K(0, 0, tel ? 1.3 : 1.6, livre))
        + (tel ? '' : IN(720, 440, k.anthropic + 0.2, caisse(1.1, 'Total'), 'rise', { z: k.pas - 0.2 }))
        + IN(tel ? 240 : 290, tel ? 420 : 430, k.total, carton('Le total exact', VE, 22), 'pop')
        + IN(tel ? 240 : 680, tel ? 496 : 230, k.pas, carton('Pas tes étiquettes', RG, 22) + G(tel ? 130 : 130, 0, ko(18)), 'stamp')
        + IN(tel ? 240 : 680, tel ? 596 : 358, k.retard, C(0, 0, tel ? 46 : 62, U('or'), ct(3)) + C(0, 0, tel ? 37 : 52, CR) + AMB('spin', 50, 1, L(`M0 0V${tel ? -28 : -40}`, RG, 5)) + L('M0 0h22', ENCRE, 6) + G(0, tel ? 72 : 92, carton('Quelques heures de retard', OR, 20)), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.compare - 0.3}">${IN(W / 2, tel ? 112 : 92, k.compare, enseigne('Compare les deux', '', tel ? 300 : 360), 'pop')}`
        + IN(tel ? 124 : 300, tel ? 160 : 132, k.quatre, ticket(tel ? 200 : 250, 170, T(0, 36, 'Ton suivi', { s: 23, f: ENCRE }) + lignes(tel ? 200 : 250, 58, 3, 22) + T(0, 152, '80 000 $', { s: 34, f: '#17706a', w: 900 })), 'leve')
        + IN(tel ? 356 : 660, tel ? 160 : 132, k.cent, ticket(tel ? 200 : 250, 170, T(0, 36, 'Anthropic', { s: 23, f: ENCRE }) + lignes(tel ? 200 : 250, 58, 3, 22) + T(0, 152, '110 000 $', { s: 34, f: '#a01c3c', w: 900 })), 'leve')
        + R(-10, tel ? 500 : 430, W + 20, 22, U('bois'), ct(3))
        + many(tel ? 3 : 5, (i) => { const x = tel ? 82 + i * 158 : 160 + i * 160; return IN(x, tel ? 498 : 428, k.personne - 0.6 + i * 0.12, cloche(tel ? 1 : 1.1) + G(0, -84, AMB('bob', 5, 1.5, T(0, 0, '?', { s: 46, f: RG, w: 900 }), i * 0.2)), 'drop'); })
        + IN(W / 2, tel ? 590 : 490, k.personne, carton('Des plats que personne n’a notés', RG, tel ? 20 : 23), 'stamp') + '</g>',
    };
  };

  /* 10. Les cinq leviers de la page, abaissés dans l'ordre. */
  plans['D’abord le gaspillage'] = ({ k, W, H, tel }) => {
    const lx = (i) => (tel ? 52 + i * 94 : 220 + i * 130), ly = tel ? 246 : 226;
    const noms = ['Cache', 'Inutile', 'Batch', 'Effort', 'Modèle'], temps = [k.frigo, k.jeter, k.sans + 0.4, k.effort, k.modele];
    const levier = (i) => { const c = i < 3 ? VE : '#f2a93a'; return ombre(0, 22, 44, 7) + R(-38, 0, 76, 22, U('or'), `rx="7" ${ct(3)}`) + `<g data-id="lv${i}" transform="rotate(-30)">${R(-6, -66, 12, 70, U('tube'))}${R(-16, -94, 32, 40, c, `rx="12" ${ct(3)}`)}</g>` + R(-18, 28, 36, 36, '#1c0a22', `rx="7" stroke="${c}" stroke-width="3.5"`) + T(0, 55, String(i + 1), { s: 25, f: CR }) + T(0, 90, noms[i], { s: 20, f: c }); };
    const cx = W / 2, cy = tel ? 530 : 440, sx = tel ? 240 : 480;
    const scene = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
    return {
      html: salle(W, H, tel ? 660 : 500)
        + R(tel ? 6 : 130, ly - 2, W - (tel ? 12 : 260), 30, U('bois'), `rx="10" ${ct(3)}`) + many(5, (i) => G(lx(i), ly - 14, levier(i)))
        + IN(cx, tel ? 106 : 82, k.economise, carton('On économise, dans l’ordre', OR, 23), 'pop', { z: k.gaspillage })
        + IN(cx, tel ? 106 : 82, k.gaspillage, carton('Gratuit : ça n’abîme pas le plat', VE, tel ? 20 : 23), 'stamp', { z: k.apres })
        + IN(cx, tel ? 106 : 82, k.apres, carton(tel ? 'Compromis : on teste avant' : 'Compromis : le goût peut changer', '#f2a93a', tel ? 21 : 23), 'stamp')
        + scene(0, k.frigo - 0.2, IN(sx, cy + (tel ? 60 : 40), 0, G(0, -70, assiette(2)) + G(0, 40, table(240, 100)), 'fade'))
        + scene(k.frigo - 0.2, k.jeter - 0.2, IN(sx, tel ? 640 : 530, k.frigo, frigo(tel ? 0.9 : 0.83), 'drop') + IN(sx + (tel ? 150 : 170), cy - 30, k.frigo + 0.5, carton('rebranché', VE, 22), 'stamp'))
        + scene(k.jeter - 0.2, k.gouter - 0.2, IN(sx - (tel ? 110 : 150), tel ? 350 : 318, k.jeter, ticket(150, 170, lignes(150, 18, 8, 19)), 'drop') + IN(sx - (tel ? 110 : 150), tel ? 556 : 508, k.dix, carton('10 pages', RG, 21), 'pop')
          + IN(sx + (tel ? 110 : 150), tel ? 420 : 370, k.ligne, ticket(170, 56, T(0, 36, '1 ligne utile', { s: 22, f: ENCRE })), 'pop') + IN(sx, cy - 30, k.ligne - 0.3, T(0, 0, '➜', { s: 50, f: OR }), 'pop'))
        + scene(k.gouter - 0.2, k.horaires - 0.2, many(10, (i) => IN((tel ? 68 : 240) + (i % 5) * (tel ? 86 : 120), (tel ? 420 : 370) + Math.floor(i / 5) * (tel ? 100 : 80), k.gouter + i * 0.04, `<g data-id="a${i}">${assiette(tel ? 0.75 : 0.9)}</g>`, 'pop'))
          + [2, 8].map((i, j) => IN((tel ? 68 : 240) + (i % 5) * (tel ? 86 : 120), (tel ? 386 : 336) + Math.floor(i / 5) * (tel ? 100 : 80), k.echantillon + j * 0.25, L('M8 8L26 26', U('or'), 9) + C(0, 0, 18, '#bfe8ff55', `stroke="${OR}" stroke-width="5"`), 'drop')).join('')
          + IN(sx, tel ? 610 : 516, k.echantillon, carton('Un échantillon suffit', VE, 22), 'stamp'))
        + scene(k.horaires - 0.2, k.apres - 0.2, IN(sx - (tel ? 120 : 190), tel ? 620 : 500, k.horaires, perso('client', tel ? 150 : 170), 'rise') + IN(sx - (tel ? 140 : 152), tel ? 440 : 398, k.horaires, bulle('Vos horaires ?', TU, 'g', 21), 'pop')
          + many(3, (i) => IN(sx - (tel ? 150 : 300) + i * 30, tel ? 356 - i * 10 : 420 - i * 22, k.horaires + 0.5 + i * 0.2, carton('?', TU, 20), 'pop', { z: k.prete }))
          + IN(sx + (tel ? 100 : 130), tel ? 490 : 400, k.prete, ardoise(tel ? 210 : 260, 130) + T(0, -22, 'Horaires', { s: 26, f: OR }) + T(0, 16, 'réponse validée,|toute prête', { s: 19, f: CR, w: 600 }), 'drop') + IN(sx + (tel ? 100 : 130), tel ? 620 : 496, k.sans, carton('Sans appeler Claude', VE, 21), 'stamp'))
        + scene(k.apres - 0.2, null, IN(sx - (tel ? 110 : 250), tel ? 640 : 500, k.apres, perso('chef', tel ? 170 : 180), 'rise') + IN(sx + (tel ? 90 : 60), tel ? 600 : 480, k.apres, G(0, 0, table(tel ? 180 : 240, 80)) + G(0, -84, assiette(1.3)), 'fade')
          + IN(sx - (tel ? 0 : 30), tel ? 386 : 344, k.effort, carton('4. Réfléchir moins (effort)', '#f2a93a', 21), 'pop') + IN(sx + (tel ? 0 : 60), tel ? 438 : 390, k.modele, carton('5. Changer de modèle', '#f2a93a', 21), 'pop')
          + IN(sx + (tel ? 150 : 270), tel ? 520 : 430, k.teste, ok(34) + G(0, 58, carton('Tester avant', VE, 21)), 'stamp')),
      tick(t, $) {
        temps.forEach((a, i) => { const e = $('lv' + i); if (e) e.setAttribute('transform', `rotate(${n(lerp(-30, 32, pr(t, a, 0.6, E.back)))})`); });
        for (let i = 0; i < 10; i++) { const e = $('a' + i); if (e) e.style.opacity = t > k.echantillon + 0.3 && i !== 2 && i !== 8 ? 0.35 : 1; }
      },
    };
  };

  /* 11. max_tokens : la feuille arrachée au milieu de la phrase. */
  plans['Couper l’assiette en deux'] = ({ k, W, H, tel }) => {
    const x = tel ? 240 : 490, y = tel ? 190 : 136, w = tel ? 280 : 300;
    const texte = ['Bonjour, voici votre', 'réponse complète : le', 'colis est parti lundi', 'et il arrivera chez', 'vous avant vendredi.'];
    const ecr = (i) => `<g data-id="l${i}">${T(0, 52 + i * 34, texte[i], { s: 21, f: ENCRE, w: 650 })}</g>`;
    return {
      html: salle(W, H, tel ? 620 : 480)
        + IN(x, tel ? 112 : 88, k.fausse, carton('Une fausse bonne idée', RG, 23), 'pop', { z: k.longueur })
        + IN(x, tel ? 116 : 90, k.longueur, enseigne('max_tokens', 'la longueur maximale', tel ? 300 : 340), 'stamp')
        + G(x, y, `<g data-id="haut">${R(-w / 2, 0, w, 124, CR)}${L(`M${-w / 2} 0V124M${w / 2} 0V124M${-w / 2} 0H${w / 2}`, '#b89a78', 2)}${ecr(0)}${ecr(1)}</g><g data-id="bas">${F(`M${-w / 2} 124H${w / 2}V216H${-w / 2}Z`, CR, 'stroke="#b89a78" stroke-width="2"')}${[2, 3, 4].map(ecr).join('')}</g>`)
        + `<g data-id="ligne" opacity="0">${L(`M${x - w / 2 - 30} ${y + 128}H${x + w / 2 + 30}`, RG, 5, 'stroke-dasharray="12 9"')}${G(tel ? 412 : x - w / 2 - 90, y + (tel ? 100 : 128), carton('la limite', RG, 20))}</g>`
        + `<g data-id="main" opacity="0">${F('M0 0q30-26 70-14l70 10v40l-66 4q-44 16-74-10z', '#f7c7a3', ct(3.5)) + R(130, -10, 70, 58, '#7c2c70', ct(3))}</g>`
        + IN(tel ? 86 : 190, tel ? 636 : 500, 0, perso('robot', tel ? 160 : 230), 'fade', { z: k.demande })
        + qui(tel ? 404 : 830, tel ? 690 : 500, tel ? 150 : 200, k.baisse - 0.6, 'Albert', 'albert')
        + IN(tel ? 420 : 780, tel ? 536 : 272, k.baisse, bulle(tel ? 'Je baisse|la limite !' : 'Je baisse|la limite !', RO, 'd', 21), 'pop', { z: k.moins })
        + IN(tel ? 420 : 780, tel ? 536 : 272, k.moins, bulle(tel ? 'Moins cher !' : 'Moins cher !', VE, 'd', 22), 'pop', { z: k.non })
        + IN(tel ? 240 : 780, tel ? 492 : 180, k.voit, carton(tel ? 'Claude ne voit pas la limite' : 'Claude ne voit|pas la limite', TU, 22), 'pop', { z: k.paies })
        + IN(tel ? 240 : 780, tel ? 550 : 272, k.paies, carton('Tu paies une demi-réponse', RG, 20), 'stamp', { z: k.demande })
        + IN(tel ? 240 : 190, tel ? 474 : 190, k.paies, pile(4, 30), 'drop', { z: k.recommences })
        + IN(tel ? 240 : 190, tel ? 474 : 200, k.recommences, pile(8, 30), 'leve', { z: k.demande }) + IN(tel ? 320 : 280, tel ? 450 : 170, k.recommences, AMB('spin', 90, 1, L('M-24 0a24 24 0 1 1 8 18M-16 18l-2 14M-16 18l14-2', OR, 7)), 'pop', { z: k.demande })
        + IN(tel ? 110 : 190, tel ? 500 : 250, k.jettes, R(-30, -2, 60, 60, '#6a6288', `rx="8" ${ct(3)}`) + R(-36, -12, 72, 12, U('argent'), ct(2.5)) + L('M-12 10v36M12 10v36', '#c9c0d8', 4), 'drop', { z: k.demande })
        + IN(tel ? 262 : 300, tel ? 420 : 380, k.demande + 0.2, bulle('Réponds en une ligne.', VE, 'd', tel ? 20 : 22), 'pop')
        + IN(x, y + (tel ? 320 : 280), k.ligne, ticket(tel ? 290 : 340, 60, T(0, 38, 'Colis parti lundi.', { s: 24, f: ENCRE })), 'leve') + IN(x + (tel ? 150 : 190), y + (tel ? 320 : 280), k.ligne + 0.3, ok(22), 'stamp')
        + IN(tel ? 124 : 190, tel ? 690 : 240, k.demande, perso('employe', tel ? 130 : 180), 'rise'),
      tick(t, $) {
        for (let i = 0; i < 5; i++) { const e = $('l' + i); if (e) e.style.opacity = cl((t - (k.fausse + 0.4 + i * (i < 2 ? 0.5 : 0.35) + (i >= 2 ? Math.max(0, k.ecrit - k.fausse - 1.4) : 0))) * 3); }
        const l = $('ligne'); if (l) l.setAttribute('opacity', pr(t, k.longueur, 0.4) * (1 - pr(t, k.demande, 0.4)));
        const p = pr(t, k.arrache, 0.7, E.in), b = $('bas'), h = $('haut'), m = $('main');
        if (b) { b.setAttribute('transform', `translate(${n(p * (tel ? 60 : 190))} ${n(p * 90)}) rotate(${n(p * 20)})`); b.style.opacity = 1 - pr(t, k.jettes, 0.5); }
        if (h) h.style.opacity = 1 - pr(t, k.jettes, 0.5);
        if (m) { const q = pr(t, k.arrache - 0.6, 0.6); m.setAttribute('transform', `translate(${n(lerp(W + 40, x + w / 2 - 40, q) + p * (tel ? 60 : 190))} ${n(y + 150 + p * 90)})`); m.setAttribute('opacity', q > 0 && t < k.paies ? 1 : 0); }
      },
    };
  };

  /* 12. Le traiteur : commandé la veille, moitié prix. */
  plans['La commande de la veille'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 486;
    const boite = R(-34, -44, 68, 44, '#e8a24a', `rx="6" ${ct(3)}`) + L('M-34-30H34M-6-44v14M6-44v14', '#8a5414', 3);
    const camion = ombre(0, 4, 120, 10) + R(-110, -110, 140, 88, CR, `rx="10" ${ct(4)}`) + F('M30-92h44l30 34v36H30z', '#d65288', ct(4)) + R(42, -82, 28, 24, '#bfe8ff', ct(3)) + C(-70, -16, 20, '#1c0a1e', ct(3)) + C(64, -16, 20, '#1c0a1e', ct(3)) + C(-70, -16, 8, '#c9c0d8') + C(64, -16, 8, '#c9c0d8') + T(-40, -58, 'TRAITEUR', { s: 22, f: ENCRE });
    const scene = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
    return {
      html: salle(W, H, sol)
        + scene(0, k.resumes - 0.3, `<g data-id="camion">${camion}</g>`
          + IN(tel ? 120 : 200, tel ? 220 : 180, k.veille - 0.4, R(-80, -70, 160, 150, CR, `rx="14" ${ct(4)}`) + R(-80, -70, 160, 40, '#a8448a', 'rx="12"') + T(0, -42, 'LA VEILLE', { s: 22, f: '#fff' }) + T(0, 44, 'J-1', { s: 54, f: ENCRE, w: 900 }), 'drop')
          + IN(tel ? 350 : 480, tel ? 220 : 180, k.moitie, C(0, 0, tel ? 74 : 86, '#e02f52', ct(4)) + AMB('pulse', 0.05, 1.5, T(0, 6, '-50 %', { s: tel ? 40 : 46, f: '#fff', w: 900 })) + T(0, 38, 'moitié prix', { s: 19, f: '#fff' }), 'stamp')
          + IN(tel ? 240 : 760, tel ? 380 : 180, k.claude, perso('robot', tel ? 120 : 160), 'pop') + IN(W / 2, tel ? 440 : 300, k.batch, enseigne('Batch', 'les réponses arrivent plus tard', tel ? 390 : 420), 'stamp'))
        + scene(k.resumes - 0.3, k.heure - 0.3, IN(tel ? 110 : 240, sol - 10, k.resumes, perso('virginie', tel ? 180 : 220), 'rise')
          + IN(tel ? 110 : 240, tel ? 420 : 226, k.resumes + 0.3, ticket(160, 110, T(0, 32, 'Résumés', { s: 22, f: ENCRE }) + lignes(160, 52, 2) + T(0, 98, 'demain matin', { s: 19, f: '#6a3a5c' })), 'pop')
          + IN(tel ? 110 : 240, tel ? 204 : 116, k.oui, carton('Batch : oui', VE, 25) + G(tel ? 0 : 110, tel ? 52 : 0, ok(22)), 'stamp')
          + IN(tel ? 366 : 720, sol - 10, k.client, perso('client', tel ? 180 : 220), 'rise') + IN(tel ? 380 : 770, tel ? 416 : 250, k.client + 0.3, bulle('J’attends…', TU, 'd', 22), 'pop')
          + IN(tel ? 366 : 720, tel ? 204 : 116, k.surtout, carton('Batch : non', RG, 25) + G(tel ? 0 : 110, tel ? 52 : 0, ko(22)), 'stamp'))
        + scene(k.heure - 0.3, k.trente - 0.3, `<g data-fx="fade" data-a="0" data-z="${k.deuxieme - 0.3}">${IN(W / 2, tel ? 112 : 90, k.heure, carton('Souvent en moins d’une heure', VE, 23), 'pop')}`
          + G(tel ? 240 : 300, tel ? 290 : 290, C(0, 0, 110, U('or'), ct(4)) + C(0, 0, 94, CR, ct(2)) + many(12, (i) => L(`M0-82v-9`, ENCRE, 4, `transform="rotate(${i * 30})"`)) + '<g data-id="aiguille">' + L('M0 0V-74', RG, 8) + '</g>' + C(0, 0, 9, ENCRE))
          + IN(tel ? 240 : 650, tel ? 460 : 220, k.heures, carton('…jusqu’à 24 h', RG, 28), 'stamp')
          + IN(tel ? 240 : 650, tel ? 550 : 350, k.plan, carton(tel ? 'Prévois un plan|si ce n’est pas prêt' : 'Un plan si ce n’est pas prêt', OR, 23), 'pop') + '</g>'
          + `<g data-fx="fade" data-a="${k.deuxieme - 0.3}">${IN(W / 2, tel ? 130 : 100, k.deuxieme, carton('Une deuxième cuisine à entretenir', OR, tel ? 21 : 25), 'stamp')}`
          + (tel ? [[240, 360], [240, 580]] : [[260, 420], [700, 420]]).map(([x, y], i) => G(x, y, R(-160, -10, 320, 34, U('bois'), ct(3)) + G(-70, -10, marmite(1.2)) + G(80, -10, marmite(0.9)) + G(0, 54, carton(i ? 'Le batch' : 'Le temps réel', i ? VI : TU, 21)))).join('') + '</g>')
        + scene(k.trente - 0.3, null, IN(W / 2, tel ? 112 : 90, k.trente - 0.3, carton('Ce que tu gagnes par mois', OR, 23), 'pop')
          + IN(tel ? 120 : 260, sol - 60, k.trente, pile(2, 44), 'leve') + IN(tel ? 120 : 260, sol - 160, k.trente, T(0, 0, '30 $', { s: 46, f: CR, w: 900 }), 'pop') + IN(tel ? 120 : 260, sol - 10, k.laisse, carton('Laisse tomber', RG, 23), 'stamp')
          + IN(tel ? 360 : 700, sol - 60, k.six, pile(24, 54, 10), 'leve', { d: 0.9 }) + IN(tel ? 360 : 700, sol - 340, k.six, T(0, 0, '6 000 $', { s: 46, f: VE, w: 900 }), 'stamp') + IN(tel ? 360 : 700, sol - 10, k.six + 0.5, carton('Vas-y !', VE, 25), 'stamp')),
      tick(t, $) {
        const c = $('camion'); if (c) { const p = pr(t, k.traiteur, 1.4, E.out); c.setAttribute('transform', `translate(${n(lerp(-200, tel ? 240 : 480, p))} ${sol})`); }
        const a = $('aiguille'); if (a) a.setAttribute('transform', `rotate(${n(t < k.heures ? pr(t, k.heure, 1.2) * 300 : 300 + pr(t, k.heures, 1.4, E.io) * 2460)})`);
      },
    };
  };

  /* 13. La cascade : l'apprenti, le goûteur, le chef ; puis le routeur. */
  plans['L’apprenti et le chef'] = ({ k, W, H, tel }) => {
    const A = tel ? [80, 300] : [180, 340], Gt = tel ? [240, 300] : [480, 340], Ch = tel ? [400, 300] : [780, 340], hp = tel ? 150 : 190;
    const scene = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
    const poste = (p, q, nom, a) => IN(p[0], p[1], a, perso(q, hp), 'rise') + IN(p[0], p[1] + 30, a, carton(nom, CR, 20), 'pop');
    const bilan = (x, y, a, titre, sous, prix, c, z) => IN(x, y, a, ardoise(tel ? 440 : 420, tel ? 150 : 170, c) + T(0, -40, titre, { s: 25, f: CR }) + T(0, -6, sous, { s: 20, f: c, w: 700 }) + T(0, 50, prix, { s: 38, f: c, w: 900, max: 390 }), 'drop', z == null ? {} : { z });
    return {
      html: salle(W, H, tel ? 620 : 480)
        + scene(0, k.colis - 0.3, R(0, Gt[1] - 6, W, 16, U('argent'), ct(2.5)) + poste(A, 'employe', 'L’apprenti', k.apprenti - 0.8) + poste(Gt, 'juge', 'Le goûteur', k.goute - 0.2) + poste(Ch, 'chef', 'Le chef', k.refait - 0.4)
          + `<g data-id="plat">${assiette(tel ? 1 : 1.25)}</g>`
          + IN(Gt[0], tel ? 140 : 132, k.goute + 0.6, ko(24), 'stamp', { z: k.cascade })
          + IN(W / 2, tel ? 116 : 90, k.idee, carton('L’apprenti cuisine d’abord', OR, 23), 'pop', { z: k.cascade })
          + IN(W / 2, tel ? 120 : 92, k.cascade, enseigne('Cascade', '', tel ? 270 : 320), 'stamp')
          + IN(tel ? 160 : 330, tel ? 444 : 450, k.quatre, carton('apprenti + goûteur|4 centimes', TU, tel ? 20 : 23), 'pop') + IN(Ch[0] - (tel ? 20 : 0), tel ? 444 : 450, k.vingt, carton('le chef|20 centimes', RO, tel ? 20 : 23), 'pop')
          + IN(W / 2, tel ? 540 : 516, k.gagnes, carton(tel ? 'S’il rate peu,|tu gagnes beaucoup' : 'S’il rate peu, tu gagnes beaucoup', VE, 22), 'stamp'))
        + scene(k.colis - 0.3, k.donc - 0.3, IN(W / 2, tel ? 112 : 90, k.colis - 0.3, carton('Apprenti d’abord : le coût moyen', OR, tel ? 20 : 24), 'pop')
          + IN(tel ? 240 : 700, tel ? 430 : 220, k.colis + 0.4, ardoise(tel ? 440 : 420, tel ? 150 : 170, '#8a6a9a') + T(0, -10, 'Litiges', { s: 25, f: CR }) + T(0, 44, '?', { s: 44, f: OR, w: 900 }), 'fade', { z: k.litiges })
          + bilan(tel ? 240 : 260, tel ? 240 : 220, k.colis, 'Suivi de colis', 'raté 1 fois sur 10', '6 centimes', VE) + bilan(tel ? 240 : 700, tel ? 430 : 220, k.litiges, 'Litiges', 'raté presque toujours', '23 centimes', RG)
          + IN(tel ? 240 : 480, tel ? 590 : 390, k.six, carton('au lieu de 20 : gagné', VE, 23), 'stamp') + IN(tel ? 240 : 480, tel ? 660 : 460, k.vingttrois + 0.4, carton(tel ? 'Litiges : plus cher que|le chef tout seul !' : 'Litiges : plus cher que le chef tout seul !', RG, 22), 'stamp'))
        + scene(k.donc - 0.3, null, IN(W / 2, tel ? 110 : 90, k.donc, carton('Plat par plat', OR, 25), 'pop', { z: k.routeur })
          + IN(W / 2, tel ? 116 : 92, k.routeur, enseigne('Routeur', 'il aiguille à l’entrée', tel ? 300 : 340), 'stamp')
          + IN(tel ? 120 : 220, tel ? 380 : 340, k.donc, perso('employe', tel ? 160 : 200), 'rise') + IN(tel ? 360 : 740, tel ? 380 : 340, k.donc, perso('chef', tel ? 170 : 210), 'rise')
          + IN(tel ? 120 : 220, tel ? 410 : 374, k.lesColis, carton('Les colis', VE, 23), 'pop') + IN(tel ? 360 : 740, tel ? 410 : 374, k.direct, carton('Les litiges', RG, 23), 'pop')
          + DRAW(tel ? 'M240 560C240 480 120 500 120 440' : 'M480 420C440 300 380 300 300 280', VE, 7, k.lesColis, 0.8, 'stroke-linecap="round"') + DRAW(tel ? 'M240 560C240 480 360 500 360 440' : 'M480 420C520 300 580 300 660 280', RG, 7, k.direct, 0.8)
          + IN(W / 2, tel ? 690 : 506, k.donc + 0.2, perso('robot', tel ? 124 : 152), 'rise') + IN(W / 2, tel ? 510 : 296, k.donc + 0.4, ticket(90, 46, T(0, 31, '?', { s: 30, f: ENCRE })), 'pop')),
      tick(t, $) {
        const p = $('plat'); if (!p) return; const y = Gt[1] - 14;
        const x = t < k.goute ? lerp(A[0], Gt[0], pr(t, k.apprenti + 0.4, 0.9, E.io)) : lerp(Gt[0], Ch[0], pr(t, k.refait, 0.9, E.io));
        p.setAttribute('transform', `translate(${n(x)} ${n(y)})`); p.style.opacity = t > k.apprenti ? 1 : 0;
      },
    };
  };

  /* 14. Un seul cuisinier : vite d'abord, appliqué si c'est raté. */
  plans['Le même cuisinier, moins longtemps'] = ({ k, W, H, tel }) => {
    const ch = tel ? [110, 450] : [200, 440];
    return {
      html: salle(W, H, tel ? 620 : 470)
        + IN(W / 2, tel ? 112 : 90, k.simple, carton('Encore plus simple', OR, 24), 'pop', { z: k.vite })
        + IN(W / 2, tel ? 112 : 90, k.vite, carton('D’abord : va vite', TU, 24), 'stamp', { z: k.applique })
        + IN(W / 2, tel ? 112 : 90, k.applique, carton('Raté seulement : applique-toi', RO, 23), 'stamp', { z: k.signal })
        + IN(W / 2, tel ? 112 : 90, k.signal, carton('Il faut un signal clair : raté ?', OR, 23), 'stamp')
        + IN(ch[0], ch[1], 0, perso('chef', tel ? 200 : 250), 'fade') + IN(ch[0], ch[1] + 30, k.seul, carton('Un seul cuisinier', CR, 20), 'pop')
        + G(tel ? 340 : 480, tel ? 450 : 440, table(tel ? 220 : 280, 90)) + IN(tel ? 340 : 480, tel ? 354 : 344, k.vite, `<g data-id="p">${assiette(tel ? 1.4 : 1.8)}</g>`, 'drop')
        + G(tel ? 330 : 780, tel ? 220 : 220, C(0, 0, 62, U('or'), ct(3.5)) + C(0, 0, 52, CR) + '<g data-id="ai">' + L('M0 0V-40', RG, 7) + '</g>' + C(0, 0, 6, ENCRE) + R(-9, -76, 18, 14, U('or'), ct(2)))
        + IN(tel ? 420 : 560, tel ? 296 : 286, k.rate, ko(26), 'stamp', { z: k.applique + 1.2 }) + IN(tel ? 420 : 560, tel ? 296 : 286, k.applique + 1.4, ok(26), 'stamp', { z: k.signal })
        + `<g data-fx="fade" data-a="${k.test}" data-z="${k.signal - 0.3}">${IN(W / 2, tel ? 560 : 508, k.test, carton(tel ? 'Test d’Anthropic sur du code' : 'Dans un test d’Anthropic sur du code', TU, 21), 'pop')}`
        + IN(tel ? 240 : 780, tel ? 624 : 340, k.moitie, carton(tel ? 'À peine plus de la moitié du prix' : 'À peine plus de|la moitié du prix', VE, tel ? 20 : 23), 'stamp') + IN(tel ? 240 : 780, tel ? 684 : 430, k.reussites, carton('Autant de réussites, au moins', VE, 20), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.signal - 0.3}">${IN(tel ? 320 : 760, tel ? 560 : 380, k.signal, R(-90, -54, 180, 108, U('bois'), `rx="16" ${ct(4)}`) + T(0, -24, 'TEST', { s: 22, f: CR }) + C(-36, 16, 22, '#1c4a38', ct(3)) + C(36, 16, 22, '#5a1a28', ct(3)) + '<g data-id="lv">' + C(-36, 16, 22, VE, ct(3)) + '</g><g data-id="lr">' + C(36, 16, 22, RG, ct(3)) + '</g>', 'drop')}`
        + IN(tel ? 240 : 760, tel ? 624 : 472, k.passe, carton('Passe, ou pas', CR, 22), 'pop', { z: k.froids }) + IN(tel ? 240 : 730, tel ? 660 : 490, k.froids, carton('Sans signal : des plats froids', TU, tel ? 20 : 22), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.froids}">${IN(tel ? 340 : 480, tel ? 300 : 280, k.froids, many(5, (i) => G(Math.cos(i * 1.26) * 60, Math.sin(i * 1.26) * 30, AMB('bob', 4, 2, L('M-9 0h18M0-9v18M-6-6l12 12M6-6l-12 12', '#bfeaff', 3), i * 0.2))), 'pop')}</g>`,
      tick(t, $) {
        $('ai')?.setAttribute('transform', `rotate(${n(t < k.applique ? pr(t, k.vite, 0.7) * 90 : 90 + pr(t, k.applique, 2, E.io) * 240)})`);
        const on = Math.floor((t - k.passe) * 2) % 2 === 0, lv = $('lv'), lr = $('lr'); if (lv) lv.style.opacity = t > k.passe && on ? 1 : 0; if (lr) lr.style.opacity = t > k.passe && !on ? 1 : 0;
      },
    };
  };

  /* 15. La boucle qui vide la cave, puis le serveur qui dit non. */
  plans['La table qui vide la cave'] = ({ k, W, H, tel }) => {
    const sol = tel ? 630 : 480, jx = tel ? 350 : 700, jh = tel ? 270 : 280, jw = tel ? 170 : 210;
    const bocal = (id) => R(jx - jw / 2, sol - jh, jw, jh, '#bfe8ff22', `rx="26" stroke="#d8f4ff" stroke-width="5"`) + R(jx - jw / 2 + 16, sol - jh - 24, jw - 32, 24, U('bois'), `rx="6" ${ct(3)}`) + `<g data-id="${id}">${many(9, (r) => many(4, (c) => sou(jx - jw / 2 + 32 + c * ((jw - 64) / 3) + (r % 2) * 8 - 4, sol - 16 - r * (jh - 60) / 9, tel ? 20 : 24)))}</g>` + L(`M${jx - jw / 2 + 18} ${sol - jh + 30}v${jh - 90}`, '#fff', 7, 'opacity=".45"');
    const jours = [[k.vendredi, 'Vendredi soir'], [k.alerte, 'Samedi, 2 h'], [k.lundi, 'Lundi']];
    const cal = (txt) => R(-100, -26, 200, 52, CR, `rx="10" ${ct(3.5)}`) + T(0, 9, txt, { s: 24, f: ENCRE });
    const robot = (s) => G(0, 0, perso('robot', s));
    return {
      html: salle(W, H, sol, { a: 'tu' })
        + `<g data-fx="fade" data-a="0" data-z="${k.serveur - 0.3}">${bocal('sous')}${T(jx, sol + (tel ? 44 : 40), 'Le budget de tous', { s: 22, f: OR })}`
        + G(tel ? 130 : 270, tel ? 420 : 320, '<g data-id="boucle">' + L('M-92 0a92 92 0 1 1 27 65', VI, 12, 'stroke-dasharray="20 14"') + F('M-82 52l24 34 14-38z', VI) + '</g>')
        + G(tel ? 130 : 270, tel ? 484 : 390, robot(tel ? 130 : 160))
        + IN(tel ? 130 : 270, tel ? 552 : 456, k.vendredi + 0.4, carton('Le programme d’un hôtel', TU, tel ? 19 : 21), 'pop')
        + IN(tel ? 120 : 160, tel ? 120 : 90, k.vendredi, cal('Vendredi soir'), 'drop', { z: k.lundi })
        + IN(tel ? 120 : 160, tel ? 120 : 90, k.lundi, cal('Lundi'), 'drop', { z: k.alerte })
        + IN(tel ? 120 : 160, tel ? 120 : 90, k.alerte, cal('Samedi, 2 h'), 'drop')
        + IN(tel ? 350 : 480, tel ? 190 : 150, k.alerte, AMB('sway', 12, 0.5, F('M-34 20Q-34-40 0-40Q34-40 34 20L46 32H-46Z', U('or'), ct(3.5)) + C(0, 40, 9, '#8a5414')) + G(0, 72, carton('Alerte envoyée', OR, 20)), 'pop')
        + IN(tel ? 240 : 480, tel ? 590 : 300, k.lue, carton('Personne ne l’a lue', RG, 23), 'stamp')
        + IN(tel ? 240 : 480, tel ? 660 : 370, k.arrete, carton(tel ? 'Une alerte n’arrête rien' : 'Une alerte n’arrête rien', RG, 25), 'stamp') + '</g>'
        /* le serveur qui dit non */
        + `<g data-fx="fade" data-a="${k.serveur - 0.3}" data-z="${k.bloque - 0.3}">${IN(tel ? 120 : 250, sol - 10, k.serveur, perso('employe', tel ? 210 : 250), 'rise')}`
        + IN(tel ? 150 : 300, tel ? 350 : 206, k.non, bulle('Non.', RG, 'g', 40), 'stamp')
        + G(tel ? 340 : 620, sol, table(tel ? 210 : 260, 100)) + IN(tel ? 220 : 400, sol - (tel ? 110 : 130), k.serveur + 0.2, cloche(1), 'drop')
        + IN(tel ? 340 : 620, sol - 250, k.plafond, cadenas(1.6), 'drop') + IN(W / 2, tel ? 118 : 94, k.plafond, enseigne('Plafond strict', 'vérifié avant l’appel', tel ? 300 : 360), 'stamp', { z: k.tenant })
        + IN(tel ? 340 : 620, sol - 170, k.client, carton('par client', CR, 22), 'pop')
        + IN(W / 2, tel ? 120 : 96, k.tenant, enseigne('Tenant', 'le nom du client dans ce métier', tel ? 380 : 420), 'stamp') + '</g>'
        /* la caution : bloquer d'avance */
        + `<g data-fx="fade" data-a="${k.bloque - 0.3}" data-z="${k.cinquante - 0.3}">${IN(W / 2, tel ? 122 : 96, k.bloque, carton(tel ? 'Il bloque la somme|d’avance' : 'Il bloque la somme d’avance', OR, 25), 'pop')}`
        + G(tel ? 240 : 480, tel ? 430 : 340, R(-110, -6, 220, 60, U('bois'), `rx="10" ${ct(4)}`)) + IN(tel ? 240 : 480, tel ? 424 : 334, k.bloque + 0.3, pile(8, 44), 'drop') + IN(tel ? 240 : 480, tel ? 300 : 210, k.caution, cadenas(1.5), 'drop')
        + IN(W / 2, tel ? 560 : 462, k.caution, carton('Comme la caution d’un hôtel', TU, tel ? 21 : 24), 'stamp') + '</g>'
        /* cinquante demandes ensemble */
        + `<g data-fx="fade" data-a="${k.cinquante - 0.3}">${IN(W / 2, tel ? 112 : 90, k.cinquante, carton('Sinon : 50 demandes ensemble', RG, 23), 'pop', { z: k.passent })}`
        + IN(W / 2, tel ? 116 : 92, k.passent, carton('Et toutes passent', RG, 28), 'stamp')
        + G(tel ? 240 : 700, tel ? 600 : 450, caisse(tel ? 0.95 : 1.15, 'Solde : oui'))
        + many(50, (i) => `<g data-id="d${i}" opacity="0">${ticket(34, 40, lignes(50, 12, 2, 12))}</g>`)
        + IN(tel ? 240 : 700, tel ? 364 : 180, k.voient, carton('Toutes voient de l’argent', VE, 21), 'pop') + '</g>',
      tick(t, $) {
        const s = $('sous'); if (s) { const v = pr(t, k.boucle - 0.5, Math.max(2, k.budget - k.boucle + 1.5), E.io); [...s.children].forEach((e, i, a) => { e.style.opacity = i < a.length * (1 - v) ? 1 : 0; }); }
        $('boucle')?.setAttribute('transform', `rotate(${n((t * (t > k.boucle ? 260 : 60)) % 360)})`);
        for (let i = 0; i < 50; i++) { const d = $('d' + i); if (!d) continue; const c = i % 10, r = Math.floor(i / 10), p = pr(t, k.cinquante + r * 0.08 + c * 0.02, 0.8), q = pr(t, k.passent - 0.2 + r * 0.06, 0.7, E.in);
          const x = tel ? 60 + c * 40 : 50 + c * 46, y = tel ? 180 + r * 52 : 170 + r * 60;
          d.setAttribute('transform', `translate(${n(x + q * (tel ? 0 : 560))} ${n(y + q * (tel ? 500 : 60) - (1 - p) * 120)})`); d.setAttribute('opacity', p > 0 && q < 1 ? cl(p * 2) : 0); }
      },
    };
  };

  /* 16. À toi : la note des contrats, trois choix. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, rw = tel ? 448 : 680;
    const ry = (i) => (tel ? 360 + i * 96 : 262 + i * 86);
    const choix = (it, i) => IN(W / 2, ry(i), it.a, ardoise(rw, 72, [TU, VI, OR][i]) + T(-rw / 2 + 22, 8, it.txt, { s: tel ? 21 : 26, a: 'start', max: rw - 80 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.on, ok(27), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.mal, ko(22), 'stamp') : '');
    return {
      html: salle(W, H, tel ? 640 : 490, { l1: 24 })
        + IN(W / 2, tel ? 240 : 160, 0, enseigne('À toi', '', 220), 'pop', { z: k.contrats })
        + IN(W / 2, tel ? 470 : 370, 0, perso('expert', tel ? 180 : 190), 'fade', { z: k.un - 0.4 })
        + `<g data-fx="fade" data-a="${k.contrats}" data-z="${k.couper - 0.3}">${IN(W / 2, tel ? 120 : 92, k.contrats, carton('30 000 contrats par mois, grand modèle', CR, tel ? 19 : 24), 'pop')}`
        + IN(W / 2, tel ? 176 : 142, k.cher, carton('C’est trop cher', RG, 23), 'stamp') + IN(W / 2, tel ? 236 : 194, k.juristes, carton(tel ? 'Lus deux jours plus tard' : 'Les juristes lisent deux jours plus tard', TU, 21), 'pop')
        + items.map(choix).join('')
        + IN(W / 2, tel ? 664 : 516, k.moitie, carton('Moitié prix', VE, 23), 'stamp', { z: k.qualite }) + IN(W / 2, tel ? 664 : 516, k.qualite, carton(tel ? 'Moitié prix, même qualité' : 'Moitié prix, exactement la même qualité', VE, tel ? 21 : 23), 'stamp')
        + IN(W / 2, tel ? 290 : 30, k.personne, tel ? carton('Personne n’attend', OR, 22) : '', 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.couper - 0.3}">${IN(W / 2, tel ? 112 : 92, k.couper, carton('Couper : payer pour jeter', RG, 24), 'stamp')}`
        + IN(tel ? 130 : 270, tel ? 180 : 160, k.couper, ticket(160, 150, T(0, 30, 'Analyse', { s: 22, f: ENCRE }) + lignes(160, 50, 5, 20)), 'drop')
        + `<g data-id="ciseaux" opacity="0">${L('M-96 0H96', RG, 5, 'stroke-dasharray="10 8"')}</g>`
        + IN(tel ? 130 : 270, tel ? 390 : 360, k.couper + 0.6, ko(30), 'stamp')
        + IN(tel ? 360 : 690, tel ? 300 : 290, k.petit, perso('employe', tel ? 140 : 180), 'rise') + IN(tel ? 360 : 690, tel ? 340 : 330, k.petit + 0.2, carton(tel ? 'Petit modèle : rate|les compliqués' : 'Petit modèle : il raterait|les contrats compliqués', VI, tel ? 19 : 21), 'pop')
        + IN(W / 2, tel ? 520 : 440, k.essaiera, ardoise(tel ? 440 : 560, 100, VE) + T(0, -8, 'Peut-être après', { s: 26, f: VE }) + T(0, 28, 'sur les plus simples, avec un test', { s: 21, f: CR, w: 650 }), 'drop') + '</g>',
      tick(t, $) { const c = $('ciseaux'); if (c) { c.setAttribute('transform', `translate(${tel ? 130 : 270} ${(tel ? 180 : 160) + 80})`); c.setAttribute('opacity', t > k.couper + 0.3 ? 1 : 0); } },
    };
  };

  /* 17. À retenir : la note retombe, et trois réflexes. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const x = tel ? 336 : 640, y = tel ? 150 : 96;
    const regles = [[k.reussie, 'Le prix d’une|tâche réussie', VE, ok(26)], [k.pese, 'Ce qui pèse|vraiment', OR, pile(4, 28)], [k.bloque, 'Bloquer avant|l’appel, pas après', RG, cadenas(1)]];
    return {
      html: salle(W, H, tel ? 640 : 490)
        + `<g data-fx="fade" data-a="0" data-z="${k.regle - 0.3}">${G(x, tel ? 636 : 486, caisse(tel ? 0.6 : 0.5, ''))}<g data-id="note">${G(x, y, R(-100, 0, 200, 10, CR) )}</g><g data-id="corps">${G(x, y, ticket(tel ? 200 : 220, 300, T(0, 30, 'La facture', { s: 22, f: ENCRE }) + lignes(tel ? 200 : 220, 54, 9, 22)))}</g>`
        + `<g data-id="tot">${T(0, 0, '× 3', { s: 38, f: '#a01c3c', w: 900 })}</g>`
        + IN(tel ? 110 : 250, tel ? 620 : 490, 0, perso('albert', tel ? 190 : 260), 'fade')
        + IN(tel ? 124 : 250, tel ? 250 : 130, k.enleve, carton(tel ? 'L’heure sort|des consignes' : 'L’heure sort des consignes', TU, tel ? 20 : 23), 'pop', { z: k.mois })
        + IN(tel ? 124 : 250, tel ? 320 : 190, k.enleve + 0.2, `<g data-id="h">${R(-70, -18, 140, 36, '#ffd24a', `rx="8" ${ct(3)}`)}${T(0, 8, 'l’heure', { s: 22, f: ENCRE })}</g>`, 'pop', { z: k.retombe })
        + IN(tel ? 110 : 850, tel ? 420 : 490, k.mois - 0.2, perso('virginie', tel ? 130 : 200), 'rise')
        + IN(tel ? 240 : 250, tel ? 694 : 150, k.table, carton('Une note détaillée, table par table', VE, tel ? 19 : 22), 'stamp')
        + IN(x, y + 60, k.table, R(-96, 0, 192, 190, CR) + ['Table 1', 'Table 2', 'Table 3', 'Table 4'].map((s, i) => T(-80, 30 + i * 44, s, { s: 21, f: ENCRE, a: 'start' }) + L(`M8 ${23 + i * 44}h${70 - i * 14}`, [TU, VI, '#f2a93a', RO][i], 14)).join(''), 'fade') + '</g>'
        + `<g data-fx="fade" data-a="${k.regle - 0.3}">${IN(W / 2, tel ? 120 : 100, k.regle, enseigne('Retiens la règle', '', tel ? 340 : 400), 'stamp')}`
        + regles.map(([a, txt, c, ico], i) => { const px = tel ? 240 : 180 + i * 300, py = tel ? 260 + i * 165 : 310; return IN(px, py, a, ardoise(tel ? 420 : 270, tel ? 140 : 250, c) + G(tel ? -140 : 0, tel ? 4 : -40, ico) + T(tel ? 50 : 0, tel ? -6 : 52, txt, { s: tel ? 25 : 27, max: tel ? 270 : 244 }), 'rise'); }).join('') + '</g>',
      tick(t, $) {
        const p = pr(t, k.retombe, 1.1, E.io), sc = lerp(1, 0.4, p);
        const c = $('corps'); if (c) c.firstChild.setAttribute('transform', `translate(${x} ${y}) scale(1 ${n(t > k.table ? 1 : sc)})`);
        const tot = $('tot'); if (tot) { tot.setAttribute('transform', `translate(${x} ${n(y + 300 * (t > k.table ? 1 : sc) - 12)})`); tot.firstChild.textContent = p > 0.5 ? '× 1' : '× 3'; tot.firstChild.setAttribute('fill', p > 0.5 ? '#8dffc4' : '#ff9db0'); }
      },
    };
  };

  /* 18. Trois pistes pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 448 : 760;
    const icones = [frigo(0.22, false), G(0, 10, cloche(0.55)), G(0, 18, marmite(0.6))];
    const courts = ['Prompt caching|et emballage réutilisable', 'Débit, quotas et|planification de capacité', 'Choisir le modèle|et l’effort'];
    return {
      html: salle(W, H, tel ? 640 : 490) + IN(W / 2, tel ? 122 : 98, 0, enseigne('Pour aller plus loin', '', tel ? 380 : 460), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 260 : 198) + i * (tel ? 140 : 104), x.a, `<a href="#/m/${x.vers}">${ardoise(w, tel ? 120 : 90, [TU, RO, OR][i])}${G(-w / 2 + 48, tel ? 30 : 26, icones[i])}${T(-w / 2 + 100, tel ? -30 : -12, x.quoi, { s: 19, w: 700, f: [TU, RO, OR][i], a: 'start' })}${T(-w / 2 + 100, tel ? 2 : 20, tel ? courts[i] : x.titre, { s: tel ? 21 : 25, a: 'start', max: w - 140 })}${T(w / 2 - 30, 12, '›', { s: 40, f: CR })}</a>`, 'gauche')).join('')
        + IN(tel ? 400 : 900, tel ? 700 : 520, 0, cochon(tel ? 0.5 : 0.42), 'fade'),
    };
  };

  /* Le voile sous les titres, et le passage : la caisse déroule la note, un rouleau de laiton découvre la scène suivante. */
  const dessus = () => ({ html: R(-10, -10, 1000, 74, U('voile')) + '<g data-id="pass" opacity="0"></g>' });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('height', H + 400); return; }
    const y = lerp(-30, H + 60, E.io(p));
    clip.setAttribute('height', Math.max(0, y + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-10, -34, W + 20, 34, CR, 'opacity=".92"') + L(`M0 -24H${W}`, '#c7b098', 3, 'stroke-dasharray="14 10"') + R(-10, -4, W + 20, 26, U('or'), `rx="13" ${ct(3)}`) + L(`M10 4H${W - 10}`, '#fff3c4', 4, 'opacity=".8"'); }
    g.setAttribute('transform', `translate(0 ${n(y)})`); g.style.opacity = p < 1 ? 1 : 0;
  }

  FM.films['cout'] = { defs, plans, dessus, passage, dur: 0.8 };
})();
