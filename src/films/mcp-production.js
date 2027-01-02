/* « MCP en production », film « le grand pont de nuit » : le pont suspendu corail de la page, son péage à barrière,
   l'écran qui surveille, le couchant sur la ville. Du petit bureau d'Albert à l'hôtel il faut un vrai pont ; sous la rive,
   la cave vue en coupe, son tunnel et son badge ; le péage tient la liste des invités ; une lanterne numérotée fait la trace. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, chip, bulle, ok, ko } = FM;
  const U = (id) => `url(#mx-${id})`;
  const OR = '#ffc95c', CO = '#ff7a5c', VE = '#54f0a4', RG = '#ff5a72', TU = '#6ff7ec', VI = '#c3b2ff', CR = '#fff3dc', ENCRE = '#1a0f30';
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="mx-${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="mx-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#0d0f33', '#241c58', '#5a2e6e', '#b0526a', '#f0915c']) + lg('eau', ['#7a3f66', '#2a1f52', '#0c0c28']) + lg('acier', ['#ffae76', '#dc563c', '#7a1f36'], 1, 0) + lg('tab', ['#8a86ac', '#474470', '#22203e']) + lg('pierre', ['#6a5e86', '#2a2446'])
    + lg('terre', ['#4a2a3c', '#24142a', '#120a1a']) + lg('cave', ['#3a2440', '#1c1028']) + lg('bois', ['#a86a44', '#5a3020']) + lg('inox', ['#6a6890', '#f2efff', '#8a86ac'], 1, 0) + lg('fromage', ['#ffe08a', '#e8a83a']) + lg('ecran', ['#12324a', '#081426']) + lg('caisse', ['#322a62', '#171334']) + lg('voile', ['#0a0a24', '#0a0a2400'])
    + halo('h-or', '#ffcf86', 0.6) + halo('h-co', CO, 0.45) + halo('h-tu', TU, 0.4) + halo('h-ve', VE, 0.5) + halo('h-rg', RG, 0.6);

  /* ---------- Le paysage ---------- */
  const lueur = (x, y, rx, ry, c = 'or') => EL(x, y, rx, ry, U('h-' + c));
  /* Le ciel de la page, la ville au loin sur l'horizon « hz », l'eau dessous. */
  function nuit(W, H, hz, o = {}) {
    const h = des(o.graine || 17);
    const etoiles = many(46, () => C(h() * W, h() * hz * 0.55, 0.7 + h() * 1.4, '#fff', `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`)) + many(5, (i) => G(h() * W, h() * hz * 0.4 + 20, AMB('flick', 0.9, 2 + h() * 2, C(0, 0, 2.4, '#fff'), i * 0.2)));
    let ville = '';
    for (let x = -10; x < W; ) { const l = 34 + h() * 44, t = 24 + h() * 80; ville += R(x, hz - t, l, t, '#2c1c4e', 'rx="3"') + many(5, () => (h() > 0.45 ? R(x + 6 + h() * (l - 16), hz - t + 8 + h() * (t - 20), 4, 5, OR, 'opacity=".7"') : '')); x += l + 3; }
    const reflets = many(22, (i) => AMB('drift', 12 + (i % 5) * 5, 70, L(`M${n(h() * W)} ${n(hz + 14 + h() * (H - hz - 20))}h${n(16 + h() * 34)}`, i % 2 ? '#ffb27a' : '#a9b6ff', 2.5, 'opacity=".4"'), h()));
    return R(-10, -10, W + 20, hz + 10, U('ciel')) + etoiles + lueur(W * 0.78, hz, W * 0.35, 90, 'co') + ville + R(-10, hz, W + 20, H - hz + 10, U('eau')) + L(`M0 ${hz}H${W}`, '#ffb892', 2.5, 'opacity=".7"') + reflets;
  }
  /* Un pylône corail, le pied en y, de hauteur h. */
  const pylone = (x, y, h, l = 26) => F(`M${x - l * 0.34} ${y - h}H${x + l * 0.34}L${x + l / 2} ${y}H${x - l / 2}Z`, U('acier'), ct(3)) + many(5, (i) => L(`M${x - l * 0.36} ${y - h + (i + 1) * h / 6}h${l * 0.72}`, '#48122a', 2)) + R(x - l * 0.45, y - h - 10, l * 0.9, 12, U('acier'), `rx="3" ${ct(2.5)}`) + lueur(x, y - h - 16, 20, 20, 'rg') + AMB('flick', 0.7, 1.7, C(x, y - h - 16, 4, '#ffb0b8'));
  /* Le grand pont : tablier à la hauteur y, de x1 à x2, deux pylônes de hauteur h. */
  function pont(x1, x2, y, h, o = {}) {
    const a = x1 + (x2 - x1) * 0.22, b = x1 + (x2 - x1) * 0.78, top = y - h - 6, creux = y - 14;
    const q = (p0, c, p1, t) => (1 - t) ** 2 * p0 + 2 * (1 - t) * t * c + t * t * p1;
    const travee = (xa, ya, xc, yc, xb, yb, q_) => many(q_, (i) => { const t = (i + 1) / (q_ + 1), x = q(xa, xc, xb, t), yy = q(ya, yc, yb, t); return yy < y - 5 ? L(`M${n(x)} ${n(yy)}V${y}`, '#e9d6f0', 1.3, 'opacity=".6"') : ''; });
    const cab = (d) => L(d, ENCRE, 8) + L(d, '#c9566a', 5) + L(d, '#ffd2a8', 1.6);
    const deck = R(x1 - 4, y, x2 - x1 + 8, 20, U('tab'), ct(3)) + many(Math.floor((x2 - x1) / 24), (i) => L(`M${x1 + i * 24} ${y + 4}l12 13l12 -13`, '#b9b4dc', 1.5)) + L(`M${x1} ${y + 2}H${x2}`, '#ffd9a8', 3.5) + L(`M${x1} ${y - 12}H${x2}`, '#e6e0ff', 2) + many(Math.floor((x2 - x1) / 16), (i) => L(`M${x1 + 8 + i * 16} ${y}v-12`, '#d9d4f4', 1.2));
    return travee(x1, y - 6, (x1 + a) / 2, y - 12, a, top, 5) + travee(a, top, (a + b) / 2, creux * 2 - top, b, top, 12) + travee(b, top, (b + x2) / 2, y - 12, x2, y - 6, 5)
      + cab(`M${x1} ${y - 6}Q${(x1 + a) / 2} ${y - 12} ${a} ${top}Q${(a + b) / 2} ${creux * 2 - top} ${b} ${top}Q${(b + x2) / 2} ${y - 12} ${x2} ${y - 6}`) + pylone(a, y + (o.pied || 46), h + (o.pied || 46)) + pylone(b, y + (o.pied || 46), h + (o.pied || 46)) + deck
      + (o.lampes === false ? '' : many(Math.floor((x2 - x1) / 120) + 1, (i) => { const x = x1 + 30 + i * 120; return L(`M${x} ${y}v-34`, '#8f8ab8', 3) + lueur(x, y - 36, 22, 22) + C(x, y - 36, 4, '#fff2cc'); }));
  }
  const ombre = (x, y, rx, ry = 8) => EL(x, y, rx, ry, '#06041a', 'opacity=".5"');
  /* La cabine de péage, le pied en (0,0), et sa barrière (data-id « lisse ») à sa gauche. */
  const peage = (s = 1, id = 'lisse') => K(0, 0, s, lueur(0, -70, 80, 80) + R(-36, -96, 72, 96, U('inox'), ct(3)) + R(-26, -82, 38, 34, '#ffd890', ct(2.5)) + L('M-7-82v34', ENCRE, 2) + R(16, -76, 14, 70, '#3a3462', ct(2)) + F('M-46-94Q0-132 46-94V-88H-46Z', U('acier'), ct(3))
    + R(-58, -46, 14, 46, U('pierre'), ct(2.5)) + `<g transform="translate(-51 -40)"><g data-id="${id}">${R(-128, -7, 132, 14, CR, `rx="7" ${ct(2.5)}`)}${many(5, (i) => F(`M${-116 + i * 24} -5h11l-8 10h-11z`, '#dc3a50'))}</g></g>` + C(-51, -40, 7, '#e8e6fa', ct(2.5)));
  /* Une meule de fromage, posée sur (0,0). */
  const meule = (s = 1) => K(0, 0, s, ombre(0, 2, 36, 6) + R(-32, -30, 64, 30, U('fromage'), `rx="9" ${ct(2.5)}`) + EL(0, -30, 32, 8, '#ffe9a8', ct(2.5)) + C(-12, -14, 4, '#c98a2a') + C(10, -9, 3, '#c98a2a') + C(17, -19, 2.5, '#c98a2a'));
  const pile_meules = (s = 1) => K(0, 0, s, G(-36, 0, meule(1)) + G(32, 0, meule(1)) + G(-2, -30, meule(1)));
  /* Une machine (le stock) : baie à voyants, pied en (0,0). */
  const baie = (s = 1) => K(0, 0, s, ombre(0, 2, 48, 8) + R(-40, -116, 80, 116, U('caisse'), `rx="9" ${ct(3.5)}`) + many(4, (i) => R(-30, -104 + i * 25, 60, 17, '#080a1c', 'rx="4"') + AMB('flick', 0.8, 1.3 + i * 0.4, C(-20, -95.5 + i * 25, 4, i % 2 ? TU : VE), i * 0.3) + L(`M-6 ${-95.5 + i * 25}h28`, '#5a54a0', 3)));
  /* Un ticket de commande, bord du haut en (0,0). */
  const ticket = (w, h, corps = '') => F(`M${-w / 2} 0H${w / 2}V${h}${many(8, () => `l${n(-w / 16)} 7l${n(-w / 16)} -7`)}Z`, CR, 'stroke="#b89a78" stroke-width="2"') + corps;
  /* Un panneau de nuit cerclé. */
  const cadre = (w, h, c = TU) => R(-w / 2 + 5, -h / 2 + 8, w, h, '#06041a', 'rx="18" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('caisse'), `rx="18" stroke="${c}" stroke-width="4"`) + R(-w / 2, -h / 2, w, h, 'none', `rx="18" stroke="${c}" stroke-width="14" opacity=".16"`);
  /* Le terme officiel en grand, son sens dessous. */
  const terme = (mot, sous, c, l) => { const lignes = String(sous).split('|'), h = sous ? 62 + lignes.length * 24 : 66; return cadre(l, h, c) + T(0, sous ? -h / 2 + 43 : 12, mot, { s: 36, f: c, w: 900, max: l - 32 }) + (sous ? T(0, -h / 2 + 73, sous, { s: 20, f: CR, w: 600, max: l - 28 }) : ''); };
  const carton = (txt, c, s = 20) => chip(txt, c, s, { fond: '#140f34' });
  const qui = (x, y, h, a, nom, q, o = {}) => IN(x, y, a, perso(q, h, o) + G(0, 14, plaque(nom, '', 19)), 'rise');
  /* Un badge d'accès, centré. */
  const badge = (nom, c, s = 1) => K(0, 0, s, L('M-14-52L0-34 14-52', c, 5) + R(-56, -36, 112, 78, CR, `rx="10" ${ct(3)}`) + R(-56, -36, 112, 22, c, `rx="10" ${ct(2.5)}`) + C(-32, 14, 13, '#c9a088') + F('M-48 38q16-22 32 0z', '#6a5e86') + T(16, 12, nom, { s: 20, f: ENCRE, max: 68 }) + L('M-2 24h40', '#b89a78', 4));
  /* Un écran de surveillance comme sur la page, centré ; la courbe est data-id « courbe », le chiffre « nb ». */
  const moniteur = (w, h) => cadre(w + 24, h + 24, '#b9b4dc') + R(-w / 2, -h / 2, w, h, U('ecran'), `rx="10" ${ct(3)}`) + many(4, (i) => L(`M${-w / 2 + 14} ${-h / 2 + h * (0.28 + i * 0.18)}H${w / 2 - 14}`, '#7fd0e0', 1, 'opacity=".2"'));
  const scene_ = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;

  /* ---------- La rive en coupe : le ciel, la rue, la terre et la cave ---------- */
  function coupe(W, H, sol, o = {}) {
    const h = des(23);
    return nuit(W, H, sol - 10) + R(-10, sol, W + 20, H - sol + 10, U('terre')) + R(-10, sol - 10, W + 20, 16, U('pierre'), ct(2.5)) + many(Math.ceil(W / 50), (i) => L(`M${i * 50 + 12} ${sol - 2}h22`, '#d9d4f4', 3, 'opacity=".5"'))
      + many(o.cailloux || 60, () => EL(h() * W, sol + 20 + h() * (H - sol - 30), 3 + h() * 8, 2 + h() * 4, '#6a4a5c', 'opacity=".35"'));
  }
  const voute = (x, y, w, h) => F(`M${x - w / 2} ${y}V${y - h + 40}Q${x - w / 2} ${y - h} ${x - w / 2 + 50} ${y - h}H${x + w / 2 - 50}Q${x + w / 2} ${y - h} ${x + w / 2} ${y - h + 40}V${y}Z`, U('cave'), 'stroke="#9a7a96" stroke-width="7"') + L(`M${x - w / 2} ${y}h${w}`, '#6a4a5c', 8) + lueur(x, y - h * 0.6, w * 0.4, h * 0.45);

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Une passerelle pour un seul ; le treize décembre, quarante dessus : elle casse. */
  plans['Le soir où tout le monde arrive'] = ({ k, W, H, tel }) => {
    const y = tel ? 470 : 362, x1 = tel ? 20 : 150, x2 = tel ? 460 : 810, mx = (x1 + x2) / 2;
    const planches = (dir) => many(8, (i) => R(dir > 0 ? i * (mx - x1) / 8 : -(i + 1) * (mx - x1) / 8, -7, (mx - x1) / 8 - 3, 15, U('bois'), `rx="3" ${ct(2)}`) + (i % 2 ? L(`M${dir * i * (mx - x1) / 8} -7v-36`, '#8a5434', 5) : '')) + L(`M0-42L${dir * (mx - x1)}-42`, '#c9a078', 4);
    const qs = ['employe', 'client', 'expert', 'virginie', 'leon', 'chef'];
    const foule = many(40, (i) => { const c = tel ? 10 : 20, x = x1 + 34 + (i % c) * ((x2 - x1 - 68) / (c - 1)) + (Math.floor(i / c) % 2) * 8, r = Math.floor(i / c); return `<g data-id="f${i}" opacity="0">${perso(qs[i % 6], tel ? 80 : 94)}</g>`; });
    return {
      html: nuit(W, H, tel ? 330 : 270)
        + R(-10, y + 2, x1 + 10, H, U('pierre'), ct(3)) + R(x2, y + 2, W - x2 + 10, H, U('pierre'), ct(3))
        + `<g data-id="g">${planches(1)}</g><g data-id="d">${planches(-1)}</g>`
        + G(tel ? 420 : 866, y + 2, R(-40, -126, 80, 126, '#1c1638', `rx="6" ${ct(3)}`) + R(-28, -108, 24, 28, '#ffd890', ct(2)) + R(6, -108, 24, 28, '#ffd890', ct(2)) + R(-14, -46, 28, 46, '#8a4a3a', ct(2)))
        + IN(tel ? 60 : 96, y - 2, k.branche, R(-34, -54, 68, 42, U('ecran'), `rx="6" stroke="#d9d4f4" stroke-width="4"`) + T(0, -25, '>_', { s: 24, f: VE }) + R(-44, -12, 88, 10, U('inox'), ct(2)), 'pop')
        + IN(tel ? 396 : 770, y, k.stock, pile_meules(tel ? 0.8 : 0.9), 'drop') + IN(tel ? 340 : 780, tel ? 570 : 452, k.stock + 0.3, carton('Le stock de fromages', OR, 20), 'pop', { z: k.treize })
        + `<g data-id="albert">${perso('albert', tel ? 140 : 160)}</g>`
        + IN(tel ? 150 : 270, tel ? 296 : 190, k.ordi, bulle(tel ? 'Sur mon ordinateur,|ça marche !' : 'Sur mon ordinateur, ça marche !', OR, 'g', 21), 'pop', { z: k.treize })
        + foule
        + IN(W / 2, tel ? 110 : 88, k.mois, carton('Depuis un mois', VE, 23), 'pop', { z: k.treize })
        + IN(W / 2, tel ? 126 : 100, k.treize, cadre(tel ? 320 : 380, 88, CO) + T(0, -6, '13 décembre', { s: 34, f: CO, w: 900 }) + T(0, 27, 'la raclette party', { s: 21, f: CR }), 'drop', { z: k.arrete })
        + IN(W / 2, tel ? 208 : 184, k.reception + 0.8, carton('40 en même temps', RG, 25), 'stamp', { z: k.petit })
        + IN(W / 2, tel ? 126 : 100, k.arrete, T(0, 0, 'Tout s’arrête', { s: tel ? 42 : 52, f: RG, w: 900 }), 'stamp', { z: k.petit })
        + IN(W / 2, tel ? 130 : 104, k.petit, carton(tel ? 'Son programme n’avait servi|qu’à une personne' : 'Son petit programme n’avait jamais servi qu’à une seule personne', TU, tel ? 20 : 22), 'pop', { z: k.comment })
        + IN(W / 2, tel ? 200 : 170, k.seule, carton('Albert', OR, 28), 'stamp', { z: k.comment })
        + scene_(k.comment - 0.2, null, nuit(W, H, tel ? 420 : 330, { graine: 4 }) + pont(tel ? -20 : 60, tel ? 500 : 900, tel ? 520 : 420, tel ? 210 : 220)
          + IN(W / 2, tel ? 140 : 100, k.comment, terme(tel ? 'Bureau → hôtel ?' : 'Du bureau à tout l’hôtel ?', '', OR, tel ? 360 : 520), 'stamp')),
      tick(t, $) {
        const casse = pr(t, k.arrete, 1, E.bounce);
        $('g')?.setAttribute('transform', `translate(${x1} ${y}) rotate(${n(casse * 24)})`);
        $('d')?.setAttribute('transform', `translate(${x2} ${y}) rotate(${n(-casse * 24)})`);
        const a = $('albert'); if (a) a.setAttribute('transform', `translate(${tel ? 110 : 200} ${y - 6})`);
        const c = tel ? 10 : 20;
        for (let i = 0; i < 40; i++) { const f = $('f' + i); if (!f) continue; const p = pr(t, k.reception - 0.9 + i * 0.045, 0.6), r = Math.floor(i / c), xx = x1 + 40 + (i % c) * ((x2 - x1 - 80) / (c - 1)) + (r % 2) * 10;
          const enfonce = casse * Math.max(0, 1 - Math.abs(xx - mx) / ((x2 - x1) / 2)) * (tel ? 104 : 140);
          f.setAttribute('transform', `translate(${n(xx)} ${n(y - 8 - r * (tel ? 30 : 36) + enfonce + r * casse * 10 - (1 - p) * 40)}) rotate(${n(casse * ((i % 5) - 2) * 9)})`); f.setAttribute('opacity', p); }
      },
    };
  };

  /* 2. La cuisine de chez toi, puis celle du restaurant : tout est sur le ticket. */
  plans['Deux cuisines'] = ({ k, W, H, tel }) => {
    const mur = (c) => R(-10, -10, W + 20, H + 20, c) + many(Math.ceil(W / 60), (i) => many(6, (j) => R(i * 60, 210 + j * 42, 57, 39, '#fff', 'opacity=".035" rx="4"')));
    const plan = (y) => R(-10, y, W + 20, 18, U('inox'), ct(3)) + R(-10, y + 18, W + 20, H - y, U('caisse'), ct(3));
    const couteau = F('M0 0h34l10 5-10 5H0z', U('inox'), ct(2)) + R(-26, 1, 26, 8, U('bois'), ct(2));
    const toques = many(20, (i) => { const c = tel ? 4 : 10, x = (tel ? 66 : 66) + (i % c) * (tel ? 116 : 92), y = (tel ? 306 : 300) + Math.floor(i / c) * (tel ? 80 : 128); return IN(x, y, k.prod + 0.2 + i * 0.13, `<g data-id="c${i}">${perso('chef', tel ? 82 : 128)}</g>`, 'pop'); });
    return {
      html: mur('#241a4c') + plan(tel ? 640 : 478)
        /* le MCP server prête des outils */
        + `<g data-fx="fade" data-a="0" data-z="${k.chez - 0.3}">`
        + G(tel ? 130 : 260, tel ? 450 : 400, ombre(0, 4, 100, 10) + R(-86, -190, 172, 190, U('bois'), `rx="12" ${ct(4)}`) + R(-66, -140, 132, 90, '#ffd890', ct(3)) + F('M-96-190L0-236 96-190Z', U('acier'), ct(3.5)) + R(-82, -54, 164, 14, CR, ct(2.5)) + T(0, -162, 'MCP server', { s: 22, f: CR }))
        + IN(tel ? 360 : 760, tel ? 470 : 470, 0, perso('robot', tel ? 180 : 230), 'fade')
        + IN(tel ? 240 : 480, tel ? 130 : 100, k.serveur, terme('MCP server', 'il prête des outils à Claude', OR, tel ? 340 : 420), 'stamp')
        + IN(tel ? 340 : 520, tel ? 250 : 240, k.compter, cadre(tel ? 220 : 240, 70, TU) + T(20, 8, 'compter', { s: 24, f: CR }) + G(-70, 16, meule(0.8)), 'gauche')
        + IN(tel ? 340 : 520, tel ? 340 : 330, k.commander, cadre(tel ? 220 : 240, 70, VI) + T(20, 8, 'commander', { s: 24, f: CR }) + G(-74, 16, pile_meules(0.45)), 'gauche')
        + IN(tel ? 150 : 260, tel ? 610 : 450, k.deux, carton('Deux outils', CR, 22), 'pop') + '</g>'
        /* chez Albert */
        + scene_(k.chez - 0.3, k.prod - 0.3, mur('#4a2c46') + plan(tel ? 520 : 410)
          + G(tel ? 360 : 700, tel ? 130 : 90, R(-66, 0, 132, 150, '#181a44', ct(4)) + C(22, 46, 18, CR) + L('M0 0v150M-66 75h132', CR, 5))
          + IN(tel ? 150 : 330, tel ? 522 : 412, k.chez, perso('albert', tel ? 210 : 250), 'rise')
          + IN(tel ? 150 : 180, tel ? 130 : 110, k.chez, carton('Chez toi : l’ordinateur d’Albert', TU, tel ? 19 : 22), 'pop')
          + many(3, (i) => IN((tel ? 270 : 480) + i * (tel ? 60 : 80), tel ? 508 : 398, k.couteau - 0.2 + i * 0.15, couteau, 'drop'))
          + IN(tel ? 240 : 560, tel ? 590 : 470, k.seul, carton('Un seul cuisinier', CR, 22), 'pop') + IN(tel ? 340 : 600, tel ? 430 : 320, k.couteau, carton(tel ? 'Chaque couteau,|il sait où' : 'Il sait où est chaque couteau', OR, 20), 'pop'))
        /* au restaurant */
        + scene_(k.prod - 0.3, k.rien - 0.3, mur('#1e2a5a') + plan(tel ? 640 : 486)
          + IN(W / 2, tel ? 124 : 96, k.prod, terme('En production', 'la cuisine du restaurant', CO, tel ? 340 : 400), 'pop') + IN(tel ? 240 : 830, tel ? 196 : 100, k.vingt, carton('20 cuisiniers', OR, 24), 'stamp')
          + many(tel ? 0 : 6, (i) => { const x = (tel ? 90 : 100) + i * (tel ? 150 : 152), y = tel ? 640 : 486; return G(x, y, R(-40, -34, 80, 34, U('inox'), `rx="9" ${ct(3)}`) + R(-46, -42, 92, 10, U('acier'), `rx="5" ${ct(2)}`) + AMB('bob', 5, 2, L('M-14-52q-10-12 0-22M14-54q10-12 0-24', '#fff', 5, 'opacity=".35"'), i * 0.2)); }) + toques + IN(W / 2, tel ? 698 : 524, k.nimporte, carton('N’importe lequel prend la suivante', OR, tel ? 20 : 23), 'stamp')
          + `<g data-id="cmd" opacity="0">${ticket(60, 66, T(0, 40, 'n° 8', { s: 22, f: ENCRE }))}</g>`)
        /* tout est sur le ticket */
        + scene_(k.rien - 0.3, null, mur('#1e2a5a') + plan(tel ? 640 : 486)
          + R(-10, tel ? 196 : 130, W + 20, 16, U('inox'), ct(3))
          + IN(tel ? 240 : 300, tel ? 204 : 138, k.rien, `<g data-fx="fade" data-a="0">${ticket(230, 200, T(0, 38, 'TICKET', { s: 24, f: ENCRE }) + L('M-96 52h192', ENCRE, 2))}</g>`, 'drop')
          + IN(tel ? 240 : 300, tel ? 204 : 138, k.ticket, T(0, 84, '1 meule', { s: 24, f: ENCRE, w: 700 }) + T(0, 122, 'pour la réception', { s: 20, f: ENCRE, w: 600 }) + T(0, 162, 'n° 8', { s: 28, f: '#a01c3c', w: 900 }), 'fade')
          + IN(tel ? 240 : 700, tel ? 130 : 180, k.rien, carton('Rien dans la tête d’un seul', TU, tel ? 21 : 23), 'pop', { z: k.deuxfois })
          + IN(tel ? 240 : 700, tel ? 440 : 280, k.ticket, carton('Tout est sur le ticket', VE, 23), 'stamp', { z: k.deuxfois })
          + IN(tel ? 384 : 505, tel ? 372 : 172, k.deuxfois, `<g transform="rotate(8)">${ticket(150, 130, T(0, 40, 'TICKET', { s: 20, f: ENCRE }) + T(0, 92, 'n° 8', { s: 28, f: '#a01c3c', w: 900 }))}</g>`, 'droite')
          + IN(tel ? 240 : 700, tel ? 130 : 160, k.deuxfois, carton('Le même ticket, deux fois', OR, 22), 'pop')
          + IN(tel ? 150 : 660, tel ? 616 : 440, k.plats, G(0, 0, meule(2)), 'drop') + IN(tel ? 150 : 660, tel ? 670 : 496, k.plats + 0.2, carton('Un seul plat', VE, 23), 'stamp')
          + IN(tel ? 360 : 830, tel ? 616 : 440, k.plats + 0.2, `<g opacity=".35">${meule(2)}</g>` + G(0, -40, ko(28)), 'pop')
          + IN(tel ? 80 : 90, tel ? 560 : 490, k.rien, perso('chef', tel ? 120 : 170), 'fade', { z: tel ? k.plats : null })),
      tick(t, $) {
        const c = $('cmd'); if (c) { const p = pr(t, k.nimporte, 1.4, E.io), but = tel ? [330, 400] : [612, 262]; c.setAttribute('transform', `translate(${n(lerp(-40, but[0], p))} ${n(lerp(tel ? 300 : 260, but[1], p) - Math.sin(p * Math.PI) * 90)}) rotate(${n(p * 360)})`); c.setAttribute('opacity', t > k.nimporte ? 1 : 0); }
      },
    };
  };

  /* 3. La cave sous la rive : pas de porte sur la rue, un tunnel creusé de l'intérieur. */
  plans['Le passage dans la cave'] = ({ k, W, H, tel }) => {
    const sol = tel ? 330 : 264, cx = tel ? 140 : 250, cy = tel ? 640 : 496, cw = tel ? 250 : 360, ch = tel ? 220 : 180;
    const ax = tel ? 390 : 760;
    const d = tel ? `M${cx + cw / 2} ${cy - 60}C330 ${cy - 60} 330 ${sol + 120} ${ax - 30} ${sol - 6}` : `M${cx + cw / 2} ${cy - 60}C590 ${cy - 60} 570 ${sol + 70} ${ax - 100} ${sol - 6}`;
    return {
      html: coupe(W, H, sol) + voute(cx, cy, cw, ch)
        + IN(cx - (tel ? 50 : 70), cy - 6, 0, baie(tel ? 1 : 1.05), 'fade') + IN(cx + (tel ? 50 : 80), cy - 6, k.cave - 0.4, pile_meules(tel ? 0.9 : 1.1), 'drop')
        + IN(cx, cy - ch - 22, k.cave, carton('La cave : le stock', OR, 21), 'pop', { z: k.porte })
        + IN(cx - (tel ? 50 : 70), cy - (tel ? 152 : 150), k.coupee, G(0, 0, L('M-24-4q24-22 48 0M-14 7q14-13 28 0', '#d9d4f4', 5) + C(0, 17, 4, '#d9d4f4') + ko(12).replace(/^/, '')) , 'stamp')
        + IN(ax, sol - 8, k.claude - 0.4, perso('robot', tel ? 120 : 130), 'rise') + IN(ax, sol - (tel ? 166 : 176), k.claude, carton('Claude, dehors', TU, 20), 'pop', { z: k.porte })
        + IN(W / 2, tel ? 112 : 86, k.autre, carton('Autre problème', CO, 23), 'pop', { z: k.porte })
        /* la porte sur la rue */
        + scene_(k.porte - 0.2, k.creuse - 0.2, IN(cx, sol - 8, k.porte, R(-44, -118, 88, 118, U('bois'), `rx="8" ${ct(4)}`) + C(24, -58, 6, OR, ct(2)) + R(-34, -106, 68, 40, 'none', 'stroke="#3a1c10" stroke-width="3"'), 'drop')
          + IN(W / 2, tel ? 112 : 86, k.porte, carton('Une porte sur la rue ?', OR, 23), 'pop', { z: k.frapper })
          + many(5, (i) => IN(cx + (tel ? [-92, 82, 130, 172, -50] : [-150, -96, 92, 150, 204])[i], sol - 8, k.frapper - 0.5 + i * 0.12, perso(['voleur', 'client', 'voleur', 'employe', 'expert'][i], tel ? 78 : 96), 'rise'))
          + many(3, (i) => IN(cx - 30 + i * 30, sol - 130 - (i % 2) * 18, k.frapper + i * 0.15, T(0, 0, 'toc', { s: 24, f: OR, w: 900 }), 'stamp'))
          + IN(W / 2, tel ? 112 : 86, k.frapper, carton('Tout le monde peut frapper', RG, 23), 'stamp')
          + IN(cx, sol - 70, k.frapper + 0.4, ko(38), 'stamp'))
        + scene_(0, k.creuse - 0.1, qui(tel ? 262 : 470, tel ? 664 : 508, tel ? 140 : 150, k.non - 0.5, 'Léon', 'leon'))
        + IN(tel ? 286 : 494, tel ? 520 : 350, k.non, bulle('Non.', RG, 'g', 34), 'pop', { z: k.creuse })
        /* le tunnel */
        + `<path data-id="t1" d="${d}" fill="none" stroke="#9a7a96" stroke-width="56" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/><path data-id="t2" d="${d}" fill="none" stroke="#1c1028" stroke-width="42" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>`
        + `<path d="${d}" fill="none" stroke="${TU}" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 18" data-amb="dash" data-m="40" data-p="1" data-ph="0" data-fx="fade" data-a="${k.tunnel}"/>`
        + `<g data-id="pic" opacity="0">${lueur(0, 0, 40, 40)}${L('M-14 14L12-12', U('bois'), 7)}${L('M-2-22Q18-18 22 2', '#d9d4f4', 8)}</g>`
        + IN(W / 2, tel ? 112 : 86, k.creuse, carton('La cave creuse elle-même', VE, 23), 'pop', { z: tel ? k.interieur : k.tunnel })
        + IN(tel ? 240 : 760, tel ? 126 : 370, k.interieur, carton(tel ? 'De l’intérieur vers l’extérieur' : 'De l’intérieur|vers l’extérieur', TU, 21), 'pop', { z: tel ? k.tunnel : null })
        + IN(W / 2, tel ? 126 : 100, k.tunnel, terme('Tunnel', 'ouvert de l’intérieur', TU, tel ? 300 : 340), 'stamp')
        + IN(tel ? 120 : 200, tel ? 262 : 190, k.rue, carton(tel ? 'Rien ne s’ouvre|sur la rue' : 'Rien ne s’ouvre sur la rue', VE, 22), 'stamp'),
      tick(t, $) {
        const p = pr(t, k.creuse, Math.max(1.6, k.tunnel - k.creuse), E.io), a = $('t1'), b = $('t2');
        for (const e of [a, b]) if (e) { e.style.strokeDashoffset = (1 - p).toFixed(4); e.style.opacity = p > 0.01 ? 1 : 0; }
        const pic = $('pic'); if (pic && a?.getTotalLength) { const q = a.getPointAtLength(a.getTotalLength() * p); pic.setAttribute('transform', `translate(${n(q.x)} ${n(q.y)}) rotate(${n(Math.sin(t * 14) * 24)})`); pic.setAttribute('opacity', p > 0.01 && p < 0.99 ? 1 : 0); }
      },
    };
  };

  /* 4. Le couloir mène à la cave, mais il reste le badge. */
  plans['Le couloir et le badge'] = ({ k, W, H, tel }) => {
    const y = tel ? 560 : 440, dx = tel ? 330 : 660;
    const porte = R(-68, -206, 136, 206, '#2a1e3c', `rx="10" ${ct(5)}`) + R(-54, -190, 108, 190, U('bois'), ct(3)) + C(36, -92, 7, OR, ct(2)) + R(-38, -226, 76, 34, '#140f34', `rx="8" stroke="${OR}" stroke-width="3"`) + T(0, -202, 'CAVE', { s: 20, f: OR });
    return {
      html: coupe(W, H, 130, { cailloux: 90 })
        + R(-10, y - 220, dx + 20, 230, U('cave'), 'stroke="#9a7a96" stroke-width="8"') + many(5, (i) => G(40 + i * (dx - 60) / 5, y - 220, L('M0 0v20', '#c9a04a', 3) + lueur(0, 42, 46, 46) + C(0, 30, 9, '#fff2cc', ct(2)))) + L(`M-10 ${y + 6}H${dx}`, '#6a4a5c', 10)
        + R(dx, y - 220, W - dx + 10, 230, '#241634', 'stroke="#9a7a96" stroke-width="8"')
        + G(dx, y, porte) + G(tel ? 436 : 810, y, baie(tel ? 0.8 : 1)) + G(tel ? 434 : 900, y, pile_meules(0.6))
        + `<g data-id="marche">${perso('robot', tel ? 140 : 160)}</g>`
        + IN(dx + (tel ? 10 : 0), y - 98, k.qui, `<g data-id="scan">${R(-70, -4, 140, 8, TU, 'rx="4" opacity=".8"')}</g>`, 'fade', { z: k.impossible })
        + IN(dx - (tel ? 100 : 130), y, k.badge - 0.8, perso('gardien', tel ? 150 : 170), 'rise', { z: k.impossible - 0.2 })
        + IN(W / 2, tel ? 112 : 86, k.attention, carton('Mais attention', CO, 23), 'pop', { z: k.chemin })
        + IN(W / 2, tel ? 112 : 88, k.chemin, carton('Un tunnel, c’est un chemin', TU, 23), 'pop', { z: k.couloir })
        + IN(W / 2, tel ? 166 : 150, k.autorisation, carton('Pas une autorisation', RG, 25), 'stamp', { z: k.couloir })
        + IN(W / 2, tel ? 112 : 88, k.couloir, carton('Comme le couloir de service', OR, 23), 'pop', { z: k.badge })
        + IN(W / 2, tel ? 166 : 150, k.mene, carton('Il mène à la cave, d’accord', TU, 21), 'pop', { z: k.badge })
        + IN(tel ? 120 : 190, tel ? 250 : 156, k.badge, badge('Qui ?', CO, tel ? 1.1 : 1.15), 'drop', { z: k.impossible })
        + IN(W / 2, tel ? 112 : 88, k.badge, carton('Devant la cave : ton badge', OR, 23), 'stamp', { z: k.impossible })
        + IN(tel ? 330 : 560, tel ? 230 : 140, k.qui, carton('Qui demande ?', CR, 23), 'pop', { z: k.impossible })
        + IN(tel ? 320 : 600, tel ? 290 : 190, k.droit, carton(tel ? 'Le droit de|toucher quoi ?' : 'Le droit de toucher quoi ?', CR, 22), 'pop', { z: k.impossible })
        + IN(W / 2, tel ? 640 : 506, k.passage, carton('Le serveur vérifie à chaque passage', VE, tel ? 20 : 23), 'stamp', { z: k.impossible })
        + IN(W / 2, tel ? 112 : 88, k.impossible, carton('Tunnel impossible ?', RG, 23), 'pop')
        + IN(W / 2, tel ? 170 : 150, k.code, carton('Ton code descend à la cave', TU, 23), 'stamp')
        + IN(W / 2, tel ? 640 : 506, k.rapporte, carton('…et rapporte la réponse à Claude', VE, tel ? 20 : 23), 'pop')
        + `<g data-id="code" opacity="0">${perso('employe', tel ? 140 : 160)}${G(0, 14, plaque('Ton code', '', 19))}<g data-id="rep" opacity="0">${G(34, -70, ticket(70, 56, T(0, 36, 'stock', { s: 20, f: ENCRE })))}</g></g>`,
      tick(t, $) {
        const m = $('marche'); if (m) { const p = pr(t, k.couloir, Math.max(1.5, k.badge - k.couloir), E.io), q = pr(t, k.impossible - 0.3, 0.8); const x = lerp(lerp(tel ? 70 : 150, dx - (tel ? 200 : 300), p), tel ? 66 : 120, q); m.setAttribute('transform', `translate(${n(x)} ${n(y - (p > 0 && p < 1 ? Math.abs(Math.sin(t * 7)) * 6 : 0))})`); }
        const s = $('scan'); if (s) s.setAttribute('transform', `translate(0 ${n(Math.sin(t * 2.6) * 70)})`);
        const c = $('code'); if (c) { const aller = pr(t, k.code, 1.5, E.io), retour = pr(t, k.rapporte, 1.4, E.io), x = lerp(lerp(tel ? 150 : 300, dx - (tel ? 40 : 90), aller), tel ? 190 : 300, retour); c.setAttribute('transform', `translate(${n(x)} ${y})`); c.setAttribute('opacity', pr(t, k.impossible, 0.4)); $('rep')?.setAttribute('opacity', retour > 0 ? 1 : 0); }
      },
    };
  };

  /* 5. Au péage : le fournisseur arrive avec un outil de plus. */
  plans['L’outil surprise'] = ({ k, W, H, tel }) => {
    const y = tel ? 520 : 420, px = tel ? 400 : 640;
    const colis = (txt, c) => ombre(0, 2, 56, 7) + R(-70, -54, 140, 54, U('bois'), `rx="7" stroke="${c}" stroke-width="4"`) + R(-64, -42, 128, 30, CR, 'rx="4"') + T(0, -20, txt, { s: 20, f: ENCRE, max: 124 });
    const camion = ombre(0, 4, 110, 9) + R(-110, -96, 130, 78, U('inox'), `rx="9" ${ct(3.5)}`) + F('M20-78h42l28 30v30H20z', U('acier'), ct(3.5)) + R(32, -70, 24, 22, '#bfe8ff', ct(2.5)) + C(-70, -14, 17, ENCRE) + C(54, -14, 17, ENCRE) + C(-70, -14, 6, '#c9c0d8') + C(54, -14, 6, '#c9c0d8') + G(-45, -38, meule(0.9));
    const lignes = [['lire le stock', k.fournisseur], ['commander', k.fournisseur + 0.5]];
    return {
      html: nuit(W, H, tel ? 350 : 270, { graine: 6 }) + pont(-20, W + 20, y, tel ? 190 : 200, { lampes: false })
        + R(-10, y + 60, W + 20, H - y - 50, U('pierre'), ct(3))
        + G(px, y, peage(tel ? 1.15 : 1.25))
        + `<g data-id="camion">${camion}</g>`
        + `<g data-id="neuf" opacity="0">${colis('annuler tout', RG)}</g>`
        + IN(W / 2, tel ? 112 : 88, k.fournisseur, carton(tel ? 'Le serveur d’un fournisseur' : 'Albert utilise le serveur d’un fournisseur', TU, tel ? 20 : 23), 'pop', { z: k.ajoute })
        + lignes.map(([s, a], i) => IN(tel ? 106 : 150, (tel ? 190 : 150) + i * 58, a, cadre(tel ? 196 : 230, 48, TU) + T(0, 8, s, { s: 22, f: CR }), 'gauche', { z: k.parade })).join('')
        + IN(tel ? 106 : 150, tel ? 306 : 266, k.annuler, cadre(tel ? 196 : 230, 48, RG) + T(0, 8, 'annuler tout', { s: 22, f: RG, w: 900 }), 'stamp', { z: k.parade })
        + IN(tel ? 280 : 390, tel ? 232 : 230, k.annuler + 0.3, T(0, 0, 'NOUVEAU', { s: 26, f: OR, w: 900 }), 'stamp', { z: k.parade })
        + IN(W / 2, tel ? 112 : 88, k.ajoute, carton('Un matin : un outil de plus', OR, 23), 'pop', { z: k.parade })
        + IN(tel ? 90 : 160, tel ? 686 : 512, k.touche - 0.6, perso('albert', tel ? 150 : 170), 'rise', { z: k.parade })
        + IN(tel ? 120 : 200, tel ? 540 : 348, k.touche, bulle('J’ai touché à rien !', OR, 'g', 21), 'pop', { z: k.peut })
        + IN(tel ? 120 : 200, tel ? 540 : 348, k.peut, bulle(tel ? 'Mon agent peut|tout annuler !' : 'Mon agent peut tout annuler !', RG, 'g', 21), 'pop', { z: k.parade })
        /* la liste des invités */
        + IN(W / 2, tel ? 124 : 96, k.parade, terme('Allowlist', 'la liste des invités', VE, tel ? 320 : 360), 'stamp')
        + IN(tel ? 120 : 190, tel ? 296 : 260, k.allowlist, ticket(tel ? 200 : 240, 0) + G(0, -50, ticket(tel ? 200 : 240, 170, T(0, 34, 'INVITÉS', { s: 24, f: ENCRE }) + L('M-80 46h160', ENCRE, 2) + T(0, 88, 'lire le stock', { s: 22, f: '#17604a' }) + T(0, 128, 'commander', { s: 22, f: '#17604a' }))), 'drop')
        + qui(tel ? 150 : 850, tel ? 660 : 500, tel ? 140 : 180, k.nom - 0.4, 'Le gardien', 'gardien')
        + IN(px - (tel ? 140 : 150), y - (tel ? 110 : 150), k.entres, ko(30), 'stamp')
        + IN(tel ? 310 : 400, tel ? 608 : 490, k.nom, carton(tel ? 'Pas sur la liste ?|Tu n’entres pas' : 'Pas sur la liste ? Tu n’entres pas', RG, 22), 'pop', { z: k.arriver })
        + IN(tel ? 310 : 440, tel ? 608 : 490, k.arriver, carton(tel ? 'Même nouveau,|même inconnu' : 'Même si tu viens d’arriver, inconnu de tous', OR, 22), 'stamp'),
      tick(t, $) {
        const c = $('camion'); if (c) { const p = pr(t, k.matin - 0.5, 1.4, E.out); c.setAttribute('transform', `translate(${n(lerp(-200, tel ? 110 : 250, p))} ${y})`); }
        const b = $('neuf'); if (b) { const p = pr(t, k.ajoute, 0.8, E.io), q = pr(t, k.peut, 1.2, E.io), choc = t > k.entres - 0.4 ? Math.sin(cl((t - k.entres + 0.4) / 0.6) * Math.PI) * 30 : 0;
          b.setAttribute('transform', `translate(${n(lerp(tel ? 250 : 445, tel ? 290 : 475, q) - choc)} ${n(lerp(y - 96, y, q) - Math.sin(p * Math.PI) * 40)})`); b.setAttribute('opacity', p); }
        const l = $('lisse'); if (l) l.setAttribute('transform', `rotate(${n(t < k.parade ? lerp(0, 70, pr(t, k.fournisseur, 0.8)) : lerp(70, 0, pr(t, k.parade, 0.7, E.bounce)))})`);
      },
    };
  };

  /* 6. Trois péages, trois listes ; et l'adresse, jamais le nom. */
  plans['Trois listes'] = ({ k, W, H, tel }) => {
    const pos = (i) => (tel ? [320, 252 + i * 190] : [190 + i * 290, 410]);
    const etapes = [[k.premiere, k.serveurs, 'Les serveurs', 'à l’entrée', TU], [k.deuxieme, k.exact, 'Les outils', 'par leur nom exact', OR], [k.troisieme, k.adresses, 'Le réseau', 'les adresses permises', VI]];
    return {
      html: nuit(W, H, tel ? 300 : 250, { graine: 9 }) + `<g data-fx="fade" data-a="0" data-z="${k.reconnais - 0.3}">`
        + (tel ? many(3, (i) => R(-10, pos(i)[1], W + 20, 20, U('tab'), ct(3)) + L(`M0 ${pos(i)[1] + 2}H${W}`, '#ffd9a8', 3)) : R(-10, 410, W + 20, H, U('pierre'), ct(3)) + R(-10, 410, W + 20, 20, U('tab'), ct(3)) + L('M0 412H960', '#ffd9a8', 3.5))
        + etapes.map((e, i) => { const [x, y] = pos(i); return IN(x + (tel ? 70 : 40), y, e[0] - 0.6, peage(tel ? 0.85 : 1, 'b' + i), 'drop')
          + IN(tel ? 110 : x, tel ? y - 74 : 170, e[0], cadre(tel ? 224 : 260, tel ? 118 : 130, e[4]) + T(0, tel ? -24 : -26, String(i + 1), { s: 30, f: e[4], w: 900 }) + T(0, 12, e[2], { s: 26, f: CR }) + `<g data-fx="fade" data-a="${e[1]}">${T(0, 42, e[3], { s: 19, f: e[4], max: tel ? 210 : 240 })}</g>`, 'pop'); }).join('')
        + IN(W / 2, tel ? 112 : 78, k.trois, carton('Il en faut trois', OR, 24), 'stamp', { z: k.premiere })
        + IN(tel ? 60 : 480, tel ? 694 : 520, k.deuxieme, perso('robot', tel ? 110 : 120), 'rise')
        + IN(tel ? 250 : 650, tel ? 676 : 486, k.deuxieme + 0.4, carton('dans la main de l’agent', OR, 19), 'pop', { z: k.troisieme }) + '</g>'
        /* l'adresse, pas le nom */
        + scene_(k.reconnais - 0.3, null, nuit(W, H, tel ? 420 : 330, { graine: 12 }) + R(-10, tel ? 600 : 450, W + 20, H, U('pierre'), ct(3))
          + IN(W / 2, tel ? 112 : 88, k.reconnais, carton('Reconnais un serveur…', TU, 23), 'pop', { z: k.adresse })
          + IN(W / 2, tel ? 112 : 88, k.adresse, carton('…à son adresse', VE, 26), 'stamp', { z: k.jamais })
          + IN(W / 2, tel ? 112 : 88, k.jamais, carton('Jamais à son nom', RG, 26), 'stamp')
          + [0, 1].map((i) => { const x = tel ? 124 + i * 232 : 270 + i * 420, y = tel ? 560 : 410; return IN(x, y, k.reconnais + i * 0.2, perso(i ? 'voleur' : 'employe', tel ? 180 : 220), 'rise') + IN(x + (tel ? 20 : 120), tel ? 300 : 260, k.reconnais + 0.4 + i * 0.2, badge('github', CO, tel ? 1.25 : 1.4), 'drop')
            + IN(x, tel ? 636 : 486, k.adresse + i * 0.2, carton(i ? 'autre adresse' : 'la bonne adresse', i ? RG : VE, tel ? 20 : 23), 'stamp') + IN(x + (tel ? 50 : 170), tel ? 360 : 330, k.adresse + 0.5 + i * 0.2, i ? ko(30) : ok(30), 'stamp'); }).join('')
          + IN(W / 2, tel ? 190 : 170, k.badge - 1.6, carton(tel ? 'Un nom, chacun écrit|ce qu’il veut' : 'Un nom, chacun écrit ce qu’il veut', OR, 22), 'pop')),
      tick(t, $) { etapes.forEach((e, i) => { $('b' + i)?.setAttribute('transform', `rotate(${n(70 * (1 - pr(t, e[1], 0.7, E.bounce)))})`); }); },
    };
  };

  /* 7. Le mardi trop calme : la courbe tombe à zéro, aucune alarme. */
  plans['Le silence du mardi'] = ({ k, W, H, tel }) => {
    const mx = tel ? 240 : 420, my = tel ? 290 : 250, mw = tel ? 420 : 600, mh = tel ? 240 : 260;
    const x0 = -mw / 2 + 24, x1 = mw / 2 - 24, xc = x0 + (x1 - x0) * 0.6, yh = -mh * 0.22, yb = mh / 2 - 30;
    const pts = [[0, yh + 14], [0.1, yh - 8], [0.2, yh + 8], [0.3, yh - 18], [0.4, yh + 4], [0.5, yh - 10], [0.6, yh]].map(([u, y]) => `${n(x0 + (x1 - x0) * u)} ${n(y)}`).join('L');
    const alarme = AMB('sway', 3, 2.4, F('M-30 18Q-30-34 0-34Q30-34 30 18L40 28H-40Z', U('inox'), ct(3)) + C(0, 35, 8, '#8a86ac'));
    const tables = many(tel ? 4 : 5, (i) => { const x = tel ? 70 + i * 113 : 130 + i * 175, y = tel ? 664 : 494; return G(x, y, ombre(0, 4, 50, 8) + R(-6, -60, 12, 60, U('bois'), ct(2)) + EL(0, -60, 52, 13, CR, ct(3)) + EL(0, -63, 20, 6, '#fff', ct(2)) + L('M30-62v-18', '#c9a04a', 4) + AMB('flick', 0.5, 1.2, F('M30-96q8 10 0 16q-8-6 0-16z', '#ffd890'), i * 0.2)); });
    return {
      html: nuit(W, H, tel ? 420 : 330, { graine: 14 }) + R(-10, tel ? 640 : 478, W + 20, H, U('pierre'), ct(3))
        + scene_(0, k.resto - 0.3, G(mx, my, moniteur(mw, mh) + T(x0, -mh / 2 + 30, 'appels au stock, par jour', { s: 19, f: '#a9f4cd', a: 'start' })
            + DRAW(`M${pts}`, TU, 6, k.voir - 0.6, 2.4) + DRAW(`M${n(xc)} ${n(yh)}L${n(xc + (x1 - x0) * 0.08)} ${n(yb)}L${n(x1)} ${n(yb)}`, RG, 7, k.zero - 0.4, 1)
            + IN(x0 + (x1 - x0) * 0.3, yh + 58, k.deux, T(0, 0, '200', { s: 46, f: VE, w: 900 }), 'pop') + IN(x1 - 40, yb - 24, k.zero, T(0, 0, '0', { s: 66, f: RG, w: 900 }), 'stamp'))
          + IN(W / 2, tel ? 112 : 84, k.mardi, carton('Un mardi trop calme', OR, 23), 'pop', { z: k.renomme })
          + qui(tel ? 80 : 860, tel ? 686 : 500, tel ? 150 : 210, k.mardi - 0.3, 'Léon', 'leon')
          + IN(tel ? 240 : 250, tel ? 480 : 440, k.alarme, alarme + G(tel ? 100 : 150, 10, carton('Aucune alarme', VE, 22)), 'pop', { z: k.trompait })
          + IN(tel ? 290 : 430, tel ? 560 : 500, k.erreurs, carton(tel ? 'Elles attendaient|des erreurs' : 'Les alarmes attendaient des erreurs', CR, 21), 'pop', { z: k.trompait })
          + IN(tel ? 290 : 420, tel ? 460 : 430, k.trompait, carton('L’outil ne se trompait pas', TU, tel ? 20 : 22), 'pop')
          + IN(tel ? 290 : 420, tel ? 520 : 490, k.appelait, carton('On ne l’appelait plus', RG, 23), 'stamp', { z: tel ? null : k.renomme })
          + IN(tel ? 280 : 420, tel ? 630 : 490, k.renomme, cadre(tel ? 300 : 440, 74, OR) + T(tel ? -74 : -110, 8, 'ancien_nom', { s: tel ? 20 : 23, f: '#a99ac8' }) + L(`M${tel ? -134 : -180} 2h${tel ? 120 : 140}`, RG, 4) + T(0, 8, '→', { s: 30, f: OR }) + T(tel ? 78 : 110, 8, 'nouveau_nom', { s: tel ? 20 : 23, f: CR }) , 'drop')
          + IN(W / 2, tel ? 112 : 84, k.renomme, carton('Le fournisseur l’avait renommé', OR, tel ? 20 : 23), 'stamp'))
        + scene_(k.resto - 0.3, k.alerte - 0.3, tables
          + IN(W / 2, tel ? 124 : 96, k.resto, terme('Samedi soir', 'au restaurant', OR, tel ? 300 : 360), 'pop')
          + IN(W / 2, tel ? 260 : 220, k.commande, carton('Aucune commande n’arrive', CR, 23), 'pop') + IN(W / 2, tel ? 340 : 292, k.probleme, carton('Il y a un problème', RG, 28), 'stamp')
          + IN(W / 2, tel ? 430 : 366, k.assiette, carton(tel ? 'Même sans assiette cassée' : 'Même si aucune assiette n’est cassée', TU, 22), 'pop'))
        + scene_(k.alerte - 0.3, null, IN(W / 2, tel ? 130 : 100, k.alerte, terme('Alerte', 'sur ce qui disparaît', RG, tel ? 320 : 400), 'stamp')
          + G(W / 2, tel ? 340 : 300, lueur(0, 0, 170, 150, 'rg') + AMB('sway', 14, 0.55, F('M-66 40Q-66-74 0-74Q66-74 66 40L88 62H-88Z', U('acier'), ct(4)) + C(0, 78, 17, '#dc563c', ct(3))) + many(3, (i) => AMB('flick', 1, 0.9, L(`M${-116 - i * 22} -40q-16 36 0 72M${116 + i * 22} -40q16 36 0 72`, OR, 6), i * 0.25)))
          + IN(W / 2, tel ? 520 : 460, k.disparait, moniteur(tel ? 300 : 340, 76) + L(`M${tel ? -130 : -150} -14L-70 -20L-40 20H${tel ? 130 : 150}`, RG, 6) + T(60, 2, '0 appel', { s: 24, f: RG, w: 900 }), 'rise')),
    };
  };

  /* 8. Une lanterne numérotée suit tout le trajet : la trace. */
  plans['Le numéro du ticket'] = ({ k, W, H, tel }) => {
    const st = (i) => (tel ? [110, 230 + i * 150] : [140 + i * 226, 330]);
    const noms = ['Le client', 'L’agent', 'Le serveur', 'Le stock'], temps = [k.client, k.agent, k.ouvre, k.ouvre + 1];
    const dessin = [perso('client', tel ? 100 : 130), perso('robot', tel ? 100 : 130), G(0, 0, baie(tel ? 0.85 : 1.05)), G(0, 0, pile_meules(tel ? 0.9 : 1.1))];
    const journal = (c) => R(-48, -60, 96, 120, '#7a3428', `rx="8" ${ct(3)}`) + R(-38, -50, 80, 100, CR, 'rx="3"') + L('M-26-28h56M-26-8h56M-26 32h40', '#b89a78', 4) + R(-28, 6, 62, 20, c, 'rx="4"');
    const lampe = lueur(0, 0, 50, 50) + L('M0-34v8', '#c9a04a', 3) + R(-34, -26, 68, 48, '#ffd890', `rx="12" ${ct(3)}`) + R(-24, -34, 48, 10, U('acier'), ct(2)) + T(0, 6, '4412', { s: 22, f: ENCRE, w: 900 });
    return {
      html: nuit(W, H, tel ? 380 : 260, { graine: 19 })
        + scene_(0, k.note - 0.3, (tel ? L('M200 210V640', '#8f8ab8', 8) + L('M200 210V640', '#ffd9a8', 2) : R(-10, 330, W + 20, 20, U('tab'), ct(3)) + L('M0 332H960', '#ffd9a8', 3.5) + pylone(40, 390, 210) + pylone(920, 390, 210) + L('M40 180Q480 360 920 180', '#c9566a', 5))
          + noms.map((s, i) => { const [x, y] = st(i); return IN(x, y, i ? temps[i] - 0.6 : 0, dessin[i] + G(tel ? 0 : 0, tel ? 16 : 40, plaque(s, '', 19)), 'rise'); }).join('')
          + many(3, (i) => { const [x, y] = tel ? [380, st(i + 1)[1] - 50] : [st(i + 1)[0], 440]; return IN(x, y, k.trois + i * 0.2, journal([TU, OR, VI][i]) + `<g data-fx="pop" data-a="${k.numero + 0.5 + i * 0.5}">${R(-28, 6, 62, 20, '#ffd890', `rx="4" ${ct(2)}`)}${T(3, 22, '4412', { s: 19, f: ENCRE, w: 900 })}</g>`, 'drop'); })
          + `<g data-id="lampe" opacity="0">${lampe}</g>`
          + IN(W / 2, tel ? 112 : 88, k.casse, carton('Quand ça casse : où ?', RG, 23), 'pop', { z: k.numero })
          + IN(W / 2, tel ? 112 : 88, k.numero, carton('Le même numéro sur tout le trajet', OR, tel ? 20 : 23), 'pop', { z: k.trace })
          + IN(W / 2, tel ? 116 : 96, k.trace, terme('Trace', tel ? 'un numéro, toute l’histoire' : 'toute l’histoire, d’un bout à l’autre', OR, tel ? 320 : 420), 'stamp'))
        + scene_(k.note - 0.3, null, IN(W / 2, tel ? 112 : 88, k.note, carton('Que note-t-on ?', OR, 24), 'pop')
          + G(tel ? 240 : 400, tel ? 340 : 310, K(0, 0, 1, R(-200, -150, 400, 310, '#7a3428', `rx="16" ${ct(4)}`) + R(-184, -136, 368, 282, CR, 'rx="6"') + T(0, -96, 'JOURNAL n° 4412', { s: 24, f: ENCRE }) + L('M-150-80h300', ENCRE, 2)))
          + IN(tel ? 240 : 400, tel ? 300 : 270, k.note, T(0, 0, 'Qui a appelé', { s: 27, f: '#17604a', w: 800 }), 'gauche') + IN(tel ? 390 : 560, tel ? 292 : 262, k.note + 0.4, ok(18), 'stamp')
          + IN(tel ? 240 : 400, tel ? 364 : 334, k.version, T(0, 0, 'Version de l’outil', { s: 27, f: '#17604a', w: 800 }), 'gauche') + IN(tel ? 420 : 560, tel ? 356 : 326, k.version + 0.4, ok(18), 'stamp')
          + IN(tel ? 240 : 400, tel ? 430 : 400, k.prives, R(-150, -30, 300, 44, '#f8c8cc', 'rx="8"') + T(0, 2, 'Les détails privés', { s: 25, f: '#a01c3c' }), 'pop', { z: k.allergie - 0.2 })
          + IN(tel ? 240 : 400, tel ? 430 : 400, k.allergie, R(-140, -24, 280, 34, ENCRE, 'rx="6"') + T(0, 1, 'allergie : masquée', { s: 21, f: CR }), 'etire')
          + IN(tel ? 390 : 568, tel ? 424 : 394, k.allergie + 0.4, ko(24), 'stamp')
          + IN(tel ? 240 : 790, tel ? 660 : 450, k.allergie - 0.4, perso('client', tel ? 130 : 180), 'rise')
          + IN(tel ? 240 : 790, tel ? 524 : 230, k.journal - 1, carton(tel ? 'Rien à faire|dans un journal' : 'Rien à faire|dans un journal', RG, 22), 'stamp')),
      tick(t, $) {
        const l = $('lampe'); if (!l) return;
        const a = [k.client, k.agent, k.ouvre, k.ouvre + 1.1]; let i = 0; while (i < 3 && t >= a[i + 1]) i++;
        const de = st(Math.max(0, i - 1)), vers = st(i), p = i ? pr(t, a[i], 0.8, E.io) : 1, replay = pr(t, k.bout - 0.6, 2.4, E.io);
        let x = lerp(de[0], vers[0], p), y = lerp(de[1], vers[1], p);
        if (t > k.bout - 0.6) { const u = replay * 3, j = Math.min(2, Math.floor(u)), A = st(j), B = st(j + 1); x = lerp(A[0], B[0], u - j); y = lerp(A[1], B[1], u - j); }
        l.setAttribute('transform', `translate(${n(x + (tel ? 92 : 0))} ${n(y - (tel ? 50 : 174))})`); l.setAttribute('opacity', t > k.client ? 1 : 0);
      },
    };
  };

  /* 9. Deux routes, deux cuisines : la gateway choisit, mais une pièce manque d'un côté. */
  plans['L’autre cuisine'] = ({ k, W, H, tel }) => {
    /* deux tabliers qui partent du poste de contrôle */
    const dep = tel ? [240, 640] : [150, 330], A = tel ? [118, 330] : [760, 190], B = tel ? [362, 330] : [760, 430];
    const route = (b, c) => { const d = tel ? `M${dep}C${dep[0]} 500 ${b[0]} 540 ${b[0]} ${b[1] + 60}` : `M${dep[0] + 60} ${dep[1]}C400 ${dep[1]} 420 ${b[1]} ${b[0] - 130} ${b[1]}`; return L(d, ENCRE, 34) + L(d, '#6a648c', 28) + L(d, c, 4, 'stroke-dasharray="4 16" data-amb="dash" data-m="34" data-p="1" data-ph="0"'); };
    const cuisine = (nom, c) => R(-106, -66, 212, 132, U('caisse'), `rx="14" stroke="${c}" stroke-width="4"`) + F('M-116-66L0-104 116-66Z', U('acier'), ct(3)) + T(0, -34, nom, { s: 22, f: c, max: 196 });
    const tests = [k.tests + 0.2, k.tests + 0.7, k.tests + 1.2];
    return {
      html: nuit(W, H, tel ? 400 : 290, { graine: 27 })
        + `<g data-fx="fade" data-a="0">${route(A, TU)}${route(B, CO)}</g>`
        + IN(A[0], A[1], k.secours - 0.6, cuisine('API Claude', TU), 'drop') + IN(B[0], B[1], k.cloud - 0.4, cuisine('Amazon Bedrock', CO), 'drop')
        + IN(tel ? 300 : 226, tel ? 660 : 398, k.gateway - 0.3, peage(tel ? 0.9 : 1), 'drop')
        + IN(tel ? 90 : 62, tel ? 664 : 524, 0, perso('albert', tel ? 120 : 140), 'fade')
        + IN(W / 2, tel ? 112 : 88, k.secours, carton(tel ? 'Un plan de secours' : 'Un plan de secours : un autre fournisseur de cloud', OR, tel ? 22 : 23), 'pop', { z: k.gateway })
        + IN(W / 2, tel ? 124 : 96, k.gateway, terme('Gateway', 'le poste qui choisit la route', OR, tel ? 330 : 400), 'stamp', { z: k.materiel })
        + IN(W / 2, tel ? 112 : 88, k.materiel, carton('Pas le même matériel', CO, 23), 'pop', { z: k.connector })
        + IN(W / 2, tel ? 112 : 88, k.connector, carton(tel ? 'MCP connector : Anthropic|appelle le serveur' : 'MCP connector : Anthropic appelle le serveur à sa place', TU, tel ? 20 : 23), 'pop', { z: k.manque })
        + IN(A[0], A[1] + 14, k.connector, lueur(0, 0, 70, 50, 've') + R(-92, -22, 184, 44, '#0c2a26', `rx="10" stroke="${VE}" stroke-width="3"`) + T(0, 7, 'MCP connector', { s: 20, f: VE }), 'pop')
        + IN(A[0], A[1] + 51, k.anthropic, T(0, 0, 'oui (bêta)', { s: 20, f: VE }), 'fade')
        + IN(B[0], B[1] + 14, k.bedrock, R(-92, -22, 184, 44, '#2a0f20', `rx="10" stroke="${RG}" stroke-width="3" stroke-dasharray="10 8"`) + T(0, 7, 'MCP connector', { s: 20, f: '#c88a9a' }), 'pop')
        + IN(B[0], B[1] + 51, k.existe, T(0, 0, 'n’existe pas', { s: 20, f: RG }), 'stamp') + IN(B[0] + (tel ? 78 : 106), B[1] - 4, k.existe, ko(22), 'stamp')
        + IN(W / 2, tel ? 112 : 88, k.manque, carton(tel ? 'Une seule fonction manque :|plus de secours' : 'Une seule fonction manque, et le secours ne marche pas', RG, tel ? 21 : 23), 'stamp', { z: k.tests })
        + IN(W / 2, tel ? 112 : 88, k.tests, carton('Les mêmes tests des deux côtés', VE, tel ? 20 : 23), 'pop', { z: k.parite })
        + tests.map((a, i) => [A, B].map((p) => IN(p[0] - 44 + i * 44, p[1] + 96, a, R(-18, -18, 36, 36, CR, `rx="7" ${ct(3)}`) + G(0, 0, `<g data-fx="pop" data-a="${a + 0.3}">${L('M-9 1l6 7 12-14', '#17804a', 6)}</g>`), 'pop')).join('')).join('')
        + IN(tel ? 240 : 450, tel ? 520 : 500, k.avant, carton('Avant d’en avoir besoin', OR, 22), 'pop', { z: tel ? k.parite : null })
        + IN(W / 2, tel ? 124 : 96, k.parite, terme('Parité', 'la même chose des deux côtés', VE, tel ? 340 : 400), 'stamp'),
    };
  };

  /* 10. À toi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, rw = tel ? 448 : 700, ry = (i) => (tel ? 384 + i * 100 : 268 + i * 88);
    const choix = (it, i) => IN(W / 2, ry(i), it.a, cadre(rw, 74, [TU, VE, OR][i]) + T(-rw / 2 + 22, 8, it.txt, { s: tel ? 21 : 27, a: 'start', max: rw - 80 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.mal, ko(22), 'stamp') : '');
    return {
      html: nuit(W, H, tel ? 420 : 340, { graine: 33 }) + pont(-20, W + 20, tel ? 640 : 506, 150, { lampes: false })
        + `<g data-fx="fade" data-a="0" data-z="${k.tunnel - 0.3}">`
        + IN(W / 2, tel ? 250 : 180, 0, terme('À toi', '', OR, 240), 'pop', { z: k.reseau })
        + IN(W / 2, tel ? 124 : 96, k.reseau, carton(tel ? 'Un tunnel jusqu’aux|dossiers des clients' : 'Un tunnel jusqu’aux dossiers des clients', TU, tel ? 21 : 25), 'pop')
        + IN(W / 2, tel ? 210 : 164, k.chiffre, carton('« Tout est chiffré, plus besoin de badge »', RG, tel ? 19 : 24), 'stamp')
        + IN(W / 2, tel ? 272 : 214, k.reponds, carton('Que réponds-tu ?', OR, 24), 'pop')
        + items.map(choix).join('') + '</g>'
        + scene_(k.tunnel - 0.3, null, IN(tel ? 240 : 480, tel ? 450 : 390, k.tunnel, R(-150, -170, 300, 170, U('cave'), 'stroke="#9a7a96" stroke-width="8" rx="60"') + T(0, -140, 'le tunnel', { s: 22, f: TU }) + G(0, -6, perso('voleur', 126)), 'pop', { z: k.porte })
          + IN(W / 2, tel ? 140 : 110, k.tunnel, carton('Le tunnel dit par où on arrive', TU, tel ? 21 : 26), 'pop', { z: k.porte })
          + IN(W / 2, tel ? 206 : 180, k.pasqui, carton('Il ne dit pas qui arrive', RG, tel ? 24 : 28), 'stamp', { z: k.porte })
          + IN(tel ? 390 : 660, tel ? 330 : 290, k.pasqui + 0.2, T(0, 0, '?', { s: 80, f: OR, w: 900 }), 'pop', { z: k.porte })
          + IN(W / 2, tel ? 140 : 110, k.porte, carton(tel ? 'Une porte sur la rue,|même filtrée : non' : 'Une porte sur la rue, même filtrée : non', RG, tel ? 22 : 26), 'stamp')
          + IN(tel ? 150 : 400, tel ? 500 : 420, k.porte, R(-52, -150, 104, 150, U('bois'), `rx="8" ${ct(4)}`) + many(4, (i) => L(`M-36 ${-126 + i * 22}h72`, '#d9d4f4', 5)) + C(30, -40, 6, OR), 'drop') + IN(tel ? 150 : 400, tel ? 430 : 350, k.porte + 0.5, ko(34), 'stamp')
          + qui(tel ? 340 : 600, tel ? 500 : 420, tel ? 160 : 180, k.leon - 1.4, 'Léon', 'leon')),
    };
  };

  /* 11. À retenir : quarante traversent sans un bruit ; puis les quatre réflexes. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const y = tel ? 520 : 420;
    const regles = [[k.memoire, 'Rien en mémoire', TU, ticket(48, 52, L('M-14 16h28M-14 28h28M-14 40h16', '#b89a78', 4))], [k.badge, 'Un badge à l’arrivée', CO, badge('', CO, 0.62)], [k.liste, 'Une liste d’outils permis', VE, G(0, 0, ok(28))], [k.alerte, 'Une alerte de silence', OR, F('M-24 12Q-24-30 0-30Q24-30 24 12L32 20H-32Z', U('acier'), ct(3)) + C(0, 27, 7, '#dc563c')]];
    return {
      html: nuit(W, H, tel ? 370 : 300, { graine: 41 }) + `<g data-fx="fade" data-a="0" data-z="${k.regle - 0.3}">${pont(-20, W + 20, y, tel ? 220 : 210)}`
        + many(40, (i) => `<g data-id="p${i}">${perso(['employe', 'client', 'expert', 'virginie', 'chef'][i % 5], tel ? 58 : 66)}</g>`)
        + IN(W / 2, tel ? 112 : 88, k.treize, carton('Le 13 décembre suivant', CO, 23), 'pop', { z: k.rien })
        + IN(W / 2, tel ? 170 : 148, k.quarante, carton('40 en même temps', TU, 28), 'stamp', { z: k.rien })
        + IN(W / 2, tel ? 120 : 100, k.rien, terme('Rien à signaler', 'personne ne remarque rien', VE, tel ? 330 : 400), 'stamp')
        + qui(tel ? 240 : 850, tel ? 690 : 500, tel ? 120 : 160, k.albert - 1.4, 'Albert', 'albert') + '</g>'
        + scene_(k.regle - 0.3, null, IN(W / 2, tel ? 116 : 92, k.regle, terme('Retiens la règle', '', OR, tel ? 330 : 400), 'stamp')
          + regles.map(([a, txt, c, ico], i) => { const x = tel ? 240 : 150 + i * 220, yy = tel ? 226 + i * 122 : 292; return IN(x, yy, a, cadre(tel ? 440 : 198, tel ? 104 : 250, c) + G(tel ? -160 : 0, tel ? (i === 0 ? -26 : i === 1 ? 2 : 0) : (i === 0 ? -70 : -44), ico) + T(tel ? 50 : 0, tel ? 8 : 56, tel ? txt : txt.replace(/^(\S+ \S+) /, '$1|').replace(/^(Rien) (en) /, '$1 $2|'), { s: tel ? 24 : 23, max: tel ? 300 : 178 }), 'rise'); }).join('')),
      tick(t, $) {
        for (let i = 0; i < 40; i++) { const p = $('p' + i); if (!p) continue; const x = (((i * (tel ? 27 : 31) + (t - k.treize) * 34) % (W + 100)) + W + 100) % (W + 100) - 50; p.setAttribute('transform', `translate(${n(x)} ${n(y - (i % 3) * 3 - Math.abs(Math.sin(t * 5 + i)) * 4)})`); p.style.opacity = t > k.treize + (i % 12) * 0.12 ? 1 : 0; }
      },
    };
  };

  /* 12. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 448 : 780;
    const icones = [badge('', VI, 0.55), G(0, 4, baie(0.55)), F('M-18 10Q-18-22 0-22Q18-22 18 10L24 16H-24Z', U('acier'), ct(2.5)) + C(0, 22, 5, '#dc563c')];
    const courts = ['Identité, autorisation|et secrets', 'Changer un outil ou|un prompt sans casser', 'Télémétrie et|instrumentation'];
    return {
      html: nuit(W, H, tel ? 520 : 400, { graine: 51 }) + pont(-20, W + 20, tel ? 660 : 510, 140, { lampes: false })
        + IN(W / 2, tel ? 124 : 98, 0, terme('Pour aller plus loin', '', OR, tel ? 390 : 480), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 260 : 200) + i * (tel ? 140 : 100), x.a, `<a href="#/m/${x.vers}">${cadre(w, tel ? 120 : 86, [VI, OR, TU][i])}${G(-w / 2 + 48, tel ? (i === 1 ? 30 : 4) : (i === 1 ? 26 : 4), icones[i])}${T(-w / 2 + 100, tel ? -30 : -12, x.quoi, { s: 19, w: 700, f: [VI, OR, TU][i], a: 'start' })}${T(-w / 2 + 100, tel ? 2 : 22, tel ? courts[i] : x.titre, { s: tel ? 22 : 26, a: 'start', max: w - 140 })}${T(w / 2 - 28, 12, '›', { s: 40, f: CR })}</a>`, 'gauche')).join(''),
    };
  };

  /* Le voile sous les titres, et le passage : un pylône du pont traverse et découvre la scène suivante. */
  const dessus = () => ({ html: R(-10, -10, 1000, 74, U('voile')) + '<g data-id="pass" opacity="0"></g>' });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-50, W + 60, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = lueur(0, H / 2, 60, H * 0.6, 'co') + R(-17, -10, 34, H + 20, U('acier'), ct(3)) + many(9, (i) => R(-17, 40 + i * H / 9, 34, 7, '#48122a') + C(0, 62 + i * H / 9, 3, '#ffd9b8')); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = p < 1 ? 1 : 0;
  }

  FM.films['mcp-production'] = { defs, plans, dessus, passage, dur: 0.8 };
})();
