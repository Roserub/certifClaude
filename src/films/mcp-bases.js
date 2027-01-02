/* « MCP, le protocole de A à Z », film « Allô MCP » : le central téléphonique de la page, bois, laiton, cordons de couleur.
   Chaque branchement est un cordon qu'on enfiche ; la prise standard devient le standard, les serveurs sont des meubles à prises. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, chip, bulle, ok, ko } = FM;
  const U = (id) => `url(#mb-f-${id})`;
  const INK = '#1a0b2e', PAP = '#fbf0da', OR = '#ffcf55', TQ = '#48dbe0', RS = '#ff6fae', VE = '#2faa6a', RG = '#e83e5c', VI = '#a98be8', BL = '#1f4d7a', BRUN = '#5a2c1c';
  const lg = (id, c, h = 0) => `<linearGradient id="mb-f-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const defs = lg('fond', ['#1f0d09', '#4a2014', '#74382a', '#260e12']) + lg('bois', ['#b56b37', '#78391d', '#3f1b0e'], 1) + lg('chant', ['#5a2a16', '#240e07'], 1) + lg('laiton', ['#fff0b8', '#d59a33', '#6f430f'], 1) + lg('ebonite', ['#3a2a2e', '#140b0d']) + lg('acier', ['#d5e2ec', '#71879c', '#2b384c'], 1) + lg('vert', ['#74dcbd', '#23897a', '#0c3c3b'], 1) + lg('mur', ['#f0d4ac', '#cfa274'])
    + `<radialGradient id="mb-f-halo"><stop offset="0" stop-color="#ffd48a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient><radialGradient id="mb-f-alerte"><stop offset="0" stop-color="#ff5470" stop-opacity=".8"/><stop offset="1" stop-color="#ff5470" stop-opacity="0"/></radialGradient>`;

  /* ---------- Les pièces du central ---------- */
  const ombre = (w) => EL(0, 3, w, w * 0.08 + 3, '#0b0304', 'opacity=".45"');
  const vis = (x, y) => C(x, y, 4, U('laiton'), ct(1.2)) + L(`M${x - 2.5} ${y + 1.5}l5-3`, INK, 1.4);
  /* Une prise jack, centrée. */
  const jack = (r = 11) => C(0, 0, r + 5, U('laiton'), ct(2)) + C(0, 0, r, '#170806') + C(0, 0, r * 0.4, '#000');
  /* Une fiche, la pointe en (0,0), le cordon part vers le bas. */
  const fiche = (c, s = 1) => K(0, 0, s, R(-6, -4, 12, 16, U('laiton'), ct(1.5)) + R(-11, 10, 22, 34, c, `rx="6" ${ct(2.5)}`) + R(-6, 14, 4, 24, '#fff', 'rx="2" opacity=".5"'));
  const cordon = (d, c, e, p = '') => L(d, '#0b0304', e + 3, `opacity=".35" transform="translate(4 5)" ${p}`) + L(d, INK, e + 3, p) + L(d, c, e, p) + L(d, '#fff', e * 0.2, `opacity=".4" transform="translate(-1 -1.5)" ${p}`);
  /* Un cordon qui se tire entre a et a + d. */
  const tire = (d, c, e, a, dur = 0.5) => DRAW(d, INK, e + 3.5, a, dur) + DRAW(d, c, e, a, dur);
  /* Un panneau de bois à vis : la boîte de base du central. */
  const meuble = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 9, w, h, '#0b0304', 'rx="12" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('bois'), `rx="12" ${ct(3.5)}`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, o.f || U('ebonite'), `rx="7" stroke="${U('laiton')}" stroke-width="3.5"`) + (o.nu ? '' : [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (w / 2 - 6), b * (h / 2 - 6))).join(''));
  /* Une plaque émaillée : fond crème, filet bleu. « | » passe à la ligne. */
  const email = (txt, s = 24, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 42, h = li.length * s * 1.2 + s * 0.85, c = o.c || BL; return R(-l / 2 + 5, -h / 2 + 7, l, h, '#0b0304', 'rx="14" opacity=".4"') + R(-l / 2, -h / 2, l, h, '#f6efdc', `rx="14" ${ct(3)}`) + R(-l / 2 + 5, -h / 2 + 5, l - 10, h - 10, 'none', `rx="10" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.f || c, w: 850, max: l - 20 }); };
  /* Le terme officiel sur une enseigne de laiton. */
  const terme = (mot, sous, w, s = 44) => { const li = sous ? String(sous).split('|') : [], x = Math.max(0, s - 44), h = 62 + x + li.length * 25; return meuble(w, h, { f: '#f6efdc' }) + T(0, -h / 2 + 47 + x * 0.85, mot, { s, f: BL, w: 900, max: w - 40 }) + (li.length ? T(0, -h / 2 + 76 + x, sous, { s: 20, f: BRUN, w: 700, max: w - 34 }) : ''); };
  /* Les icônes. */
  const ICO = {
    appli: () => R(-22, -18, 44, 30, '#1c0d0a', `rx="5" stroke="${TQ}" stroke-width="4"`) + L('M0 13v9M-14 22h28', TQ, 4),
    dossier: () => F('M-20-14h14l6 7h20v23h-40z', U('laiton'), ct(2.5)),
    base: () => many(3, (k) => F(`M-18 ${10 - k * 12}v8a18 5.500 0 0 0 36 0v-8z`, U('acier'), ct(2)) + EL(0, 10 - k * 12, 18, 5.5, '#dbe8f2', ct(2))),
    globe: () => C(0, 0, 19, U('vert'), ct(2.5)) + L('M-18 0h36M-15-10h30M-15 10h30M0-19v38', '#d4fff0', 1.5) + EL(0, 0, 9, 19, 'none', 'stroke="#d4fff0" stroke-width="1.5"'),
    livre: () => F('M0-14q-12-8-24-2v30q12-6 24 2 12-8 24-2v-30q-12-6-24 2z', PAP, ct(2.5)) + L('M0-14v30', INK, 2),
    cloche: () => F('M-18 10C-10 4-16-18 0-18S10 4 18 10z', U('laiton'), ct(2.5)) + C(0, 15, 5, U('laiton'), ct(2)),
    panier: () => L('M-22-8C-22-40 22-40 22-8', BRUN, 6) + F('M-30-8H30L22 24H-22z', '#c98a4a', ct(3)) + L('M-24 2H24M-22 12H22M-10-8v32M10-8v32', BRUN, 2) + F('M-20-8L-4-26 8-8z', '#ffd45e', ct(2.5)) + C(-6, -14, 2.5, '#c9861c') + C(14, -12, 9, '#ffd45e', ct(2.5)),
    lampe: () => F('M-26 2L-14-32H14L26 2z', OR, ct(3)) + L('M0 3v26M-16 30h32', INK, 7) + C(0, 8, 5, '#fff6d2'),
    combine: () => L('M-24-6Q0-30 24-6', INK, 15) + L('M-24-6Q0-30 24-6', '#c9a25c', 8) + EL(-25, 4, 12, 9, U('ebonite'), ct(3)) + EL(25, 4, 12, 9, U('ebonite'), ct(3)),
    tele: () => R(-34, -26, 68, 46, U('ebonite'), `rx="7" ${ct(3)}`) + R(-26, -19, 52, 32, TQ, 'rx="3"') + L('M-16 30l8-10M16 30l-8-10', INK, 5),
  };
  /* Un petit meuble à icône (serveur ou application) avec son étiquette sous lui. */
  const boitier = (ico, nom, c, w = 92, h = 78) => meuble(w, h) + G(0, 0, ICO[ico]()) + C(w / 2 - 17, -h / 2 + 17, 4, c) + (nom ? G(0, h / 2 + 20, chip(nom, c, 19, { fond: '#1c0b08' })) : '');
  /* Un gros meuble serveur, centré, avec son jack. */
  const serveur = (nom, c, w = 150, h = 120, ico = 'base') => meuble(w, h) + G(-16, 0, K(0, 0, 1.25, ICO[ico]())) + G(w / 2 - 34, 14, jack(11)) + C(w / 2 - 34, -h / 2 + 24, 5, c) + (nom ? G(0, h / 2 + 22, chip(nom, c, 19, { fond: '#1c0b08' })) : '');
  const qui = (who, h, nom, c = OR) => ombre(h * 0.22) + perso(who, h) + (nom ? G(0, 2, chip(nom, c, 19, { fond: '#1c0b08' })) : '');
  /* Le disjoncteur : un coffret à levier. */
  const disj = (haut = true) => R(-46, -60, 92, 120, U('acier'), `rx="12" ${ct(4)}`) + R(-30, -44, 60, 74, '#1c0d0a', `rx="6" ${ct(2.5)}`) + G(0, haut ? -14 : 8, R(-18, -22, 36, 38, RG, `rx="7" ${ct(3)}`) + L('M-9-8h18M-9 2h18', '#fff', 3)) + F('M4 36L-8 50h8l-4 10 14-16H2l8-8z', OR, ct(2));
  /* Un laissez-passer. */
  const passe = (txt, c = OR) => R(-64, -38, 128, 76, c, `rx="10" ${ct(3.5)}`) + R(-56, -30, 112, 60, 'none', `rx="6" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"`) + T(0, txt.includes('|') ? -6 : 8, txt, { s: 22, f: INK, w: 900, max: 106 });
  /* Une porte de bois dans son cadre, le pied en (0,0). */
  const porte = (ouverte, c = RG) => R(-54, -160, 108, 160, U('chant'), `rx="8" ${ct(4)}`) + (ouverte ? R(-42, -148, 84, 148, '#ffe2a0', ct(2.5)) + F('M-42-148L-70-132V14L-42 0z', U('bois'), ct(3)) : R(-42, -148, 84, 148, U('bois'), ct(3)) + R(-30, -134, 60, 50, 'none', `rx="5" stroke="${BRUN}" stroke-width="4"`) + R(-30, -70, 60, 54, 'none', `rx="5" stroke="${BRUN}" stroke-width="4"`) + C(26, -74, 7, U('laiton'), ct(2))) + C(0, -178, 12, c, ct(3)) + AMB('flick', 0.6, 1.4, C(0, -178, 24, c, 'opacity=".3"'));
  const nuage = (txt) => F('M-110 34C-142 34-140-12-104-14C-102-56-40-66-20-34C0-70 70-62 74-20C116-30 140 34 96 34Z', '#f6efdc', ct(3.5)) + T(-4, 16, txt, { s: 26, f: '#a84a1c', w: 900, max: 170 });
  const briques = (x, y, w, h) => R(x, y, w, h, '#a84a3a', ct(3.5)) + many(Math.floor(h / 24), (j) => L(`M${x} ${y + 24 * (j + 1)}h${w}`, '#5a1f18', 3) + many(Math.ceil(w / 44), (i) => { const xx = x + i * 44 + (j % 2 ? 22 : 8); return xx < x + w ? L(`M${xx} ${y + 24 * j}v24`, '#5a1f18', 3) : ''; }));
  const sc = (a, z, corps) => `<g data-fx="fade" data-a="${a}" data-d="0.35"${z == null ? '' : ` data-z="${z}"`}>${corps}</g>`;
  const SOL = (tel) => (tel ? 682 : 496);

  /* ================= Le central, sa lampe et son plancher ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel);
    const grille = (x, y, nx, ny) => R(x, y, nx * 36 + 14, ny * 36 + 14, '#1c0b08', 'rx="12" stroke="#8a5a20" stroke-width="5"') + many(nx * ny, (i) => { const a = i % nx, b = Math.floor(i / nx), cx = x + 25 + a * 36, cy = y + 25 + b * 36; return C(cx, cy, 7.5, '#0a0303', 'stroke="#b07a2c" stroke-width="3"') + ((a * 7 + b * 5) % 11 === 0 ? AMB('flick', 0.9, 2 + (a % 3), C(cx, cy, 4, '#ffd98a'), a * 0.21 + b * 0.13) : ''); });
    const cords = [TQ, OR, RS];
    return {
      html: R(-10, -10, W + 20, H + 20, U('fond')) + `<g opacity=".3">${grille(-40, tel ? 170 : 120, tel ? 4 : 6, 8)}${grille(tel ? 340 : 770, tel ? 240 : 150, tel ? 4 : 6, 8)}</g>`
        + EL(W / 2, 40, W * 0.5, 240, U('halo'), 'opacity=".5"')
        + R(-10, sol - 12, W + 20, H - sol + 30, U('chant')) + R(-10, sol - 16, W + 20, 7, U('laiton'))
        + many(3, (i) => L(`M-10 ${sol + 8 + i * 15}H${W + 10}`, '#140806', 3, 'opacity=".6"'))
        + cords.map((c, i) => L(`M-10 ${sol + 12 + i * 8}C${W * 0.25} ${sol + 40 + i * 4} ${W * 0.6} ${sol - 2 + i * 10} ${W + 10} ${sol + 16 + i * 8}`, c, 5, 'opacity=".55"')).join(''),
    };
  }

  const plans = {};

  /* 1. Quarante branchements : quatre applications, dix systèmes, et le mur se couvre de cordons. */
  plans['Quarante branchements'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const sys = [['globe', 'chambres'], ['panier', 'fromages'], ['livre', 'agenda'], ['base'], ['dossier'], ['cloche'], ['globe'], ['base'], ['dossier'], ['livre']];
    const A = (i) => (tel ? [66 + i * 116, 172] : [228, 130 + i * 92]);
    const S = (j) => (tel ? [58 + (j % 5) * 91, 418 + Math.floor(j / 5) * 88] : [640 + (j % 2) * 112, 112 + Math.floor(j / 2) * 78]);
    const COUL = [TQ, OR, RS, VI];
    const lien = (a, b) => { const [x0, y0] = a, [x1, y1] = b; return tel ? `M${x0} ${y0 + 36}C${x0} ${y0 + 170} ${x1} ${y1 - 150} ${x1} ${y1 - 34}` : `M${x0 + 46} ${y0}C${x0 + 240} ${y0} ${x1 - 240} ${y1} ${x1 - 40} ${y1}`; };
    const A5 = tel ? [414, 172] : [228, 130 + 3.9 * 92];
    const t40 = Math.max(k.quarante - 0.6, k.albert + 2);
    const quand = (i) => (i < 12 ? k.albert + (i * (k.douzieme - k.albert - 0.4)) / 12 : t40 - 0.2 + ((i - 12) * 0.045));
    /* Les dix premiers branchements pendant qu'Albert relie, le reste quand on compte quarante. */
    const ordre = many(40, (i) => tire(lien(A(i % 4), S((i * 3 + Math.floor(i / 4)) % 10)), COUL[i % 4], tel ? 3 : 3.5, quand(i), 0.45));
    return {
      html: many(4, (i) => { const [x, y] = A(i); return IN(x, y, k.apps + i * 0.15, boitier('appli', '', COUL[i], 92, 70), 'pop'); })
        + ordre
        + sys.map(([ico, nom], j) => { const [x, y] = S(j); return IN(x, y, k.systemes + j * 0.09, meuble(tel ? 82 : 92, 66) + G(0, 0, K(0, 0, 0.9, ICO[ico]())), 'pop') + (nom && j < 3 ? IN(x, y, k.chambres + j * 0.9, `<g>${R(-45, 18, 90, 28, PAP, `rx="6" ${ct(2)}`)}${T(0, 39, nom, { s: 20, f: INK, max: 89 })}</g>`, 'pop', { z: k.albert }) : ''); }).join('')
        + IN(tel ? 240 : 120, tel ? 96 : 140, k.apps, email(tel ? '4 applications' : '4 applis', 22), 'pop', { z: k.albert })
        + IN(tel ? 240 : 880, tel ? 334 : 300, k.systemes, email(tel ? '10 systèmes' : '10|systèmes', 22), 'pop', { z: k.albert })
        + IN(tel ? 240 : 434, tel ? 296 : 96, t40, `<g>${meuble(tel ? 250 : 230, 82, { f: '#f6efdc' })}<g data-id="compte">${T(0, 20, '4 × 10 = 40', { s: 38, f: '#b8304a', w: 900, max: tel ? 220 : 200 })}</g></g>`, 'stamp', { z: k.cinquieme })
        + [['format', k.format, -1], ['mot de passe', k.passe, 0], ['pannes', k.pannes, 1]].map(([t, a, d]) => IN(tel ? 240 + d * 150 : 434, tel ? (d ? 360 : 240) : 250 + d * 62, a, email(t, 22, { c: d === 1 ? RG : BL }), 'stamp', { z: k.douzieme - 0.2 })).join('')
        + IN(...A5, k.cinquieme, boitier('appli', '', RG, 92, 70) + AMB('pulse', 0.09, 1, C(0, 0, 56, 'none', `stroke="${RG}" stroke-width="5" stroke-dasharray="12 10"`)), 'drop')
        + many(10, (j) => tire(lien(A5, S(j)), RG, tel ? 3 : 3.5, k.dix - 0.2 + j * 0.06, 0.35))
        + IN(tel ? 240 : 434, tel ? 296 : 96, k.dix, `<g>${meuble(tel ? 250 : 230, 82, { f: '#f6efdc' })}${T(0, 20, '40 + 10 = 50', { s: 36, f: '#b8304a', w: 900, max: tel ? 220 : 200 })}</g>`, 'stamp')
        + IN(tel ? 72 : 78, sol, k.albert, qui('albert', tel ? 150 : 200, 'Albert', VE), 'gauche')
        + IN(tel ? 408 : 884, sol, k.douzieme, qui('leon', tel ? 150 : 200, 'Léon', '#a9b6ff'), 'droite')
        + IN(tel ? 300 : 664, tel ? 560 : 470, k.cinquieme - 1.2, bulle(tel ? 'Et une|5e application ?' : 'Et une 5e application ?', '#a9b6ff', 'd', 22), 'pop', { z: k.compte - 0.5 })
        + IN(tel ? 90 : 130, tel ? 530 : 284, k.compte - 0.5, bulle(tel ? 'Je compte.|Dix de plus.' : 'Attends, je compte.|Dix de plus.', VE, 'g', 22), 'pop'),
      tick(t, $) { const c = $('compte'); if (c) { const v = Math.round(12 + 28 * cl((t - t40 + 0.2) / 1.4)); c.firstChild.textContent = t < k.quarante ? `${v} fils` : '4 × 10 = 40'; } },
    };
  };

  /* 2. La prise standard : un mur à formes bizarres, puis le standard. */
  plans['La prise standard'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), s2 = k.claude - 0.3, s3 = k.systeme - 0.4, s4 = k.seule - 0.6;
    const app = [['lampe', 'La lampe', OR, k.lampe], ['combine', 'Le téléphone', RS, k.tel], ['tele', 'La télé', TQ, k.tele]];
    const X = (i) => (tel ? 90 + i * 150 : 220 + i * 260);
    const forme = [C(0, 0, 15, '#170806'), R(-14, -14, 28, 28, '#170806'), F('M0-18L17 13H-17z', '#170806')];
    const plaque_ = R(-46, -46, 92, 92, PAP, `rx="12" ${ct(3.5)}`) + vis(-34, -34) + vis(34, -34) + vis(-34, 34) + vis(34, 34);
    const wallY = tel ? 210 : 190;
    const mur = R(tel ? 12 : 100, wallY - 90, tel ? 456 : 760, 180, U('mur'), `rx="16" ${ct(4)}`) + many(tel ? 11 : 18, (i) => L(`M${(tel ? 36 : 124) + i * 42} ${wallY - 84}v168`, '#b98a5c', 6, 'opacity=".4"'));
    /* Le standard : les quatre applications d'un côté, les dix systèmes de l'autre. */
    const pA = (i) => (tel ? [66 + i * 116, 262] : [180, 156 + i * 86]);
    const pS = (j) => (tel ? [58 + (j % 5) * 91, 564 + Math.floor(j / 5) * 66] : [724 + (j % 2) * 92, 140 + Math.floor(j / 2) * 70]);
    const hub = tel ? [240, 410] : [470, 290];
    return {
      html: sc(0, s2,
          IN(0, 0, k.maison - 0.2, mur, 'fade')
          + IN(W / 2, tel ? 96 : 76, k.maison, email(tel ? 'À chaque appareil|sa forme de prise' : 'À chaque appareil sa propre forme de prise', 22), 'pop', { z: k.prise - 0.4 })
          + app.map(([ico, nom, c, a], i) => IN(X(i), wallY, a - 0.1, plaque_ + forme[i], 'stamp', { z: k.prise })
            + `<g data-fx="fade" data-a="${a + 0.2}" data-z="${k.prise - 0.2}">${cordon(`M${X(i)} ${wallY}C${X(i)} ${wallY + 80} ${X(i)} ${wallY + 90} ${X(i)} ${sol - (tel ? 170 : 120)}`, c, 8)}${G(X(i), wallY - 6, fiche(c))}</g>`
            + IN(X(i), sol - (tel ? 130 : 86), a, ombre(50) + G(0, 0, K(0, 0, 1.6, ICO[ico]())) + G(0, 72, chip(nom, c, 20, { fond: '#1c0b08' })), 'drop', { z: k.prise - 0.1 })
            + IN(X(i) + (tel ? 36 : 60), wallY - 56, k.mur + i * 0.2, L('M-14-22l8 14-10 8 14 14-6 16', '#5a1f18', 5), 'pop', { z: k.prise - 0.2 })).join('')
          + IN(W / 2, tel ? 330 : 300, k.mur, email('refaire le mur', 24, { c: RG }), 'stamp', { z: k.solution })
          + IN(W / 2, wallY, k.prise, meuble(tel ? 200 : 220, 160) + G(0, -6, K(0, 0, 2.6, jack(12))), 'stamp')
          + app.map(([ico, , c], i) => IN(X(i), sol - (tel ? 150 : 100), k.prise + 0.2 + i * 0.2, ombre(44) + K(0, 0, 1.4, ICO[ico]()), 'rise') + tire(`M${W / 2} ${wallY + 10}C${W / 2} ${wallY + 160} ${X(i)} ${wallY + 60} ${X(i)} ${sol - (tel ? 190 : 134)}`, c, 7, k.prise + 0.3 + i * 0.2, 0.6)).join('')
          + IN(W / 2, sol - (tel ? 40 : 20), k.prise + 0.2, email('Une seule prise', 28, { c: VE }), 'pop'))
        + sc(s2 + 0.3, s3,
          IN(tel ? 110 : 190, sol, s2 + 0.4, qui('robot', tel ? 190 : 230, 'Claude', '#ff9f7a'), 'gauche')
          + IN(tel ? 380 : 790, sol - 90, s2 + 0.5, serveur('tes systèmes', TQ, 150, 120), 'droite')
          + tire(tel ? `M140 ${sol - 130}C200 ${sol - 30} 290 ${sol - 200} 380 ${sol - 80}` : `M240 ${sol - 110}C420 ${sol + 10} 560 ${sol - 220} 760 ${sol - 76}`, OR, 11, k.claude + 0.4, 0.9)
          + IN(W / 2, tel ? 220 : 180, k.mcp - 0.2, terme('MCP', 'Model Context Protocol', tel ? 400 : 480, 70), 'stamp')
          + IN(W / 2, tel ? 340 : 292, k.mcp + 1.6, email(tel ? 'la prise standard entre|Claude et tes systèmes' : 'la prise standard entre Claude et tes systèmes', 22), 'rise'))
        + sc(s3 + 0.3, s4,
          many(4, (i) => many(1, () => tire(tel ? `M${pA(i)[0]} ${pA(i)[1] + 34}C${pA(i)[0]} 340 ${hub[0]} 300 ${hub[0]} ${hub[1] - 60}` : `M${pA(i)[0] + 44} ${pA(i)[1]}C300 ${pA(i)[1]} 330 ${hub[1]} ${hub[0] - 66} ${hub[1]}`, TQ, 6, k.appli + i * 0.15, 0.6)))
          + many(10, (j) => tire(tel ? `M${hub[0]} ${hub[1] + 60}C${hub[0]} 500 ${pS(j)[0]} 480 ${pS(j)[0]} ${pS(j)[1] - 28}` : `M${hub[0] + 66} ${hub[1]}C620 ${hub[1]} 620 ${pS(j)[1]} ${pS(j)[0] - 36} ${pS(j)[1]}`, OR, 4, k.systeme + j * 0.07, 0.6))
          + many(4, (i) => IN(pA(i)[0], pA(i)[1], s3 + 0.4 + i * 0.08, boitier('appli', '', TQ, tel ? 92 : 88, 66), 'pop'))
          + many(10, (j) => IN(pS(j)[0], pS(j)[1], s3 + 0.4 + j * 0.05, meuble(tel ? 78 : 76, 56, { nu: true }) + G(0, 0, K(0, 0, 0.75, ICO[['globe', 'panier', 'livre', 'base', 'dossier'][j % 5]]())), 'pop'))
          + IN(hub[0], hub[1], s3 + 0.35, meuble(132, 120) + G(0, -22, jack(10)) + G(-28, 22, jack(8)) + G(28, 22, jack(8)), 'pop') + IN(hub[0], hub[1] - 82, k.systeme, email('MCP', 30), 'drop')
          + IN(tel ? 240 : 470, tel ? 110 : 96, k.quatorze - 1.2, email(tel ? '10 + 4 = 14 pièces|au lieu de 40' : '10 + 4 = 14 pièces, au lieu de 40', tel ? 28 : 30, { c: VE }), 'stamp', { z: k.cinq - 0.2 })
          + IN(tel ? 240 : 470, tel ? 110 : 96, k.cinq, email(tel ? '5e application :|une pièce de plus' : '5e application : une seule pièce de plus', 26, { c: RG }), 'stamp')
          + IN(tel ? 414 : 180, tel ? 172 : 486 - 3, k.cinq + 0.3, boitier('appli', '', RG, 88, tel ? 60 : 44), 'drop')
          + tire(tel ? `M414 202C414 320 ${hub[0] + 40} 300 ${hub[0] + 20} ${hub[1] - 56}` : `M224 483C340 483 360 ${hub[1] + 40} ${hub[0] - 66} ${hub[1] + 30}`, RG, 7, k.cinq + 0.6, 0.6))
        + sc(s4 + 0.3, null,
          IN(tel ? 120 : 270, tel ? 380 : 320, s4 + 0.4, ombre(70) + K(0, -30, 2.6, ICO.lampe()), 'pop')
          + IN(tel ? 370 : 700, tel ? 352 : 300, s4 + 0.5, meuble(110, 120) + G(0, 0, K(0, 0, 1.7, jack(12))), 'pop')
          + tire(tel ? 'M152 400C200 500 300 440 370 356' : 'M320 380C420 460 560 420 700 304', OR, 10, k.direct - 0.2, 0.8)
          + IN(W / 2, tel ? 130 : 118, k.seule, email(tel ? 'Une seule lampe|à brancher ?' : 'Une seule lampe à brancher ?', 30), 'pop')
          + IN(W / 2, tel ? 520 : 200, k.norme, email(tel ? 'Inutile de créer|une norme' : 'Inutile de créer une norme', 26, { c: RG }), 'stamp')
          + IN(W / 2, tel ? 620 : 462, k.direct, email('Un branchement direct suffit', 26, { c: VE }), 'pop')),
    };
  };

  /* 3. La maison : l'hôte, ses prises (clients), les appareils au bout du fil (serveurs). */
  plans['La maison'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const mx = tel ? 240 : 310, my = tel ? 250 : 300, mw = tel ? 440 : 500, mh = tel ? 300 : 300;
    const maison = F(`M${mx - mw / 2 - 20} ${my - mh / 2 + 10}L${mx} ${my - mh / 2 - (tel ? 70 : 82)}L${mx + mw / 2 + 20} ${my - mh / 2 + 10}z`, '#a83a4a', ct(4)) + R(mx - mw / 2, my - mh / 2, mw, mh, U('mur'), `rx="6" ${ct(4)}`) + R(mx - mw / 2, my + mh / 2 - 12, mw, 12, U('bois'), ct(2.5));
    const J = (i) => (tel ? [172 + i * 136, my + mh / 2 - 48] : [mx + mw / 2 - 40, 270 + i * 130]);
    const S = (i) => (tel ? [120 + i * 240, 556] : [800, 206 + i * 190]);
    const fil = (i) => (tel ? `M${J(i)[0]} ${J(i)[1]}C${J(i)[0]} ${J(i)[1] + 90} ${S(i)[0]} 400 ${S(i)[0]} ${S(i)[1] - 58}` : `M${J(i)[0]} ${J(i)[1]}C${J(i)[0] + 130} ${J(i)[1] + 60} 640 ${S(i)[1] - 40} ${S(i)[0] - 74} ${S(i)[1]}`);
    const vx = tel ? 74 : 142, hv = tel ? 130 : 180, pied = my + mh / 2 - 18;
    return {
      html: IN(0, 0, 0.1, maison, 'fade')
        + IN(W / 2 + (tel ? 0 : 320), tel ? 452 : 74, k.roles, email('Trois rôles', 26), 'pop', { z: k.serveur - 0.3 })
        + IN(mx, my - mh / 2 - 24, k.hote - 0.1, email(tel ? 'Hôte : l’application' : 'Hôte : l’application', 24, { c: '#a8581c' }), 'stamp')
        + IN(vx, pied, k.virginie - 0.4, qui('virginie', hv, 'Virginie', RS), 'rise')
        + IN(tel ? 406 : 400, pied, k.claude - 0.3, qui('robot', hv - 10, 'Claude', '#ff9f7a'), 'rise')
        + IN(tel ? 240 : 272, my - mh / 2 + (tel ? 66 : 80), k.garde, `<g>${R(-82, -40, 164, 80, '#fff', `rx="16" ${ct(3)}`)}${T(0, -10, 'la conversation', { s: 19, f: INK, max: 150 })}${L('M-56 8h96M-56 22h70', '#a98be8', 6)}</g>`, 'pop')
        + [0, 1].map((i) => tire(fil(i), i ? OR : TQ, 9, k.bout - 0.3 + i * 0.25, 0.8) + IN(...J(i), k.clients - 0.2 + i * 0.2, jack(16), 'stamp') + IN(J(i)[0], J(i)[1] - (tel ? 40 : 42), k.clients + i * 0.2, email('client', 19, { c: '#1f7a7a' }), 'pop')).join('')
        + IN(...S(0), k.bout - 0.1, serveur('le stock', TQ, 140, 110, 'base'), 'droite') + IN(...S(1), k.bout + 0.2, serveur('les commandes', OR, 140, 110, 'panier'), 'droite')
        + IN(tel ? 240 : 800, tel ? 440 : 74, k.serveur, terme('Serveur', '', 200, 34), 'stamp', { z: k.voit - 0.2 })
        + IN(tel ? 240 : 798, tel ? 456 : 88, k.voit, email(tel ? 'Il ne voit que|ce qu’on lui demande' : 'Il ne voit que|ce qu’on lui demande', 22), 'pop', { z: k.disjoncteur - 0.3 })
        + IN(tel ? 240 : 680, tel ? 516 : 240, k.ni, ko(20) + G(0, 40, chip('la conversation', RG, 19, { fond: '#1c0b08' })), 'stamp', { z: k.seule - 0.2 })
        + IN(tel ? 240 : 800, tel ? 640 : 303, k.autres, ko(20) + G(0, 40, chip('les autres', RG, 19, { fond: '#1c0b08' })), 'stamp', { z: k.seule - 0.2 })
        + IN(mx, my - mh / 2 - 24, k.seule, `<g data-fx="fade" data-a="${k.seule}">${AMB('pulse', 0.04, 1.2, R(-170, -32, 340, 64, 'none', `rx="18" stroke="${OR}" stroke-width="5"`))}</g>`, 'fade', { z: k.disjoncteur })
        + IN(tel ? 240 : 270, my + (tel ? 16 : 20), k.disjoncteur, K(0, 0, tel ? 0.85 : 1, disj()), 'drop')
        + IN(tel ? 128 : 690, tel ? 452 : 250, k.accords, email('les accords|à donner', 22, { c: VE }), 'pop')
        + IN(tel ? 356 : 690, tel ? 452 : 350, k.liste, email('la liste des|outils permis', 22, { c: VE }), 'pop'),
    };
  };

  /* 4. Qui appuie sur le bouton ? Trois boutons de laiton. */
  plans['Qui appuie sur le bouton ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), d2 = k.sens - 0.4, d3 = k.etiquette - 0.5;
    const btn = (c) => EL(0, 16, 62, 18, '#0b0304', 'opacity=".4"') + R(-66, 0, 132, 26, U('bois'), `rx="9" ${ct(3.5)}`) + EL(0, 0, 46, 14, U('laiton'), ct(3)) + `<g data-id="cap">${R(-34, -30, 68, 30, c, `${ct(3.5)}`)}${EL(0, -30, 34, 12, c, ct(3.5))}${EL(-10, -33, 12, 4, '#fff', 'opacity=".5"')}</g>`;
    const col = [['robot', 'Claude', '#ff9f7a', OR, k.claude, k.tool, 'tool', 'Claude décide'], ['appli', 'L’application', TQ, TQ, k.appli, k.resource, 'resource', 'la carte des fromages'], ['virginie', 'Virginie', RS, RS, k.virginie, k.prompt, 'prompt', 'un menu']];
    const colonne = ([who, nom, cc, c, a, am, mot, sous], i) => {
      const x = tel ? 140 : 180 + i * 300, y = tel ? 216 + i * 184 : 400, px = tel ? 68 : x, py = tel ? y + 66 : 300, h = tel ? 140 : 170;
      const acteur = who === 'appli' ? G(0, -h * 0.42, K(0, 0, tel ? 1.9 : 2.5, ICO.appli())) + G(0, 2, chip(nom, cc, 19, { fond: '#1c0b08' })) : qui(who, h, nom, cc);
      return IN(px, py, a - 0.2, acteur, 'rise') + IN(tel ? 188 : x, tel ? y + 30 : 364, k.qui + i * 0.25, `<g data-id="b${i}">${btn(c)}</g>`, 'pop')
        + IN(tel ? 360 : x, tel ? y + 20 : 445, am - 0.1, terme(mot, '', tel ? 200 : 210, 36), 'stamp')
        + IN(tel ? 360 : x, tel ? y + 78 : 96 + 0, am + 0.4, chip(sous, c, 19, { fond: '#1c0b08' }), 'pop');
    };
    const pince = L('M-16-8L12 22M-16 22L12-8', INK, 9);
    return {
      html: sc(0, d2,
          IN(W / 2, tel ? 108 : 90, 0.2, email(tel ? 'Trois choses offertes|par un appareil' : 'Trois choses offertes par un appareil', 24), 'pop', { z: k.qui - 0.1 })
          + IN(W / 2, tel ? 108 : 176, k.qui, email(tel ? 'Qui appuie sur|le bouton ?' : 'Qui appuie sur le bouton ?', 30, { c: '#a8581c' }), 'stamp', { z: k.claude - 0.2 })
          + col.map(colonne).join(''))
        + sc(d2 + 0.3, d3,
          IN(tel ? 120 : 220, sol, d2 + 0.4, qui('virginie', tel ? 220 : 270, 'Virginie', RS), 'gauche')
          + IN(tel ? 360 : 750, sol - 110, d2 + 0.5, serveur('l’appareil', TQ, 160, 130, 'combine'), 'droite')
          + tire(tel ? `M360 ${sol - 96}C340 ${sol + 20} 200 ${sol - 40} 170 ${sol - 110}` : `M790 ${sol - 96}C640 ${sol + 30} 420 ${sol - 40} 280 ${sol - 130}`, VI, 9, k.sens, 1)
          + IN(tel ? 380 : 730, tel ? sol - 210 : sol - 200, k.adresse, bulle(tel ? 'Tu confirmes|l’adresse ?' : 'Tu confirmes l’adresse ?', VI, 'd', 24), 'pop')
          + IN(W / 2, tel ? 170 : 130, k.elicit - 0.2, terme('elicitation', 'le serveur pose une question', tel ? 380 : 420, 46), 'stamp'))
        + sc(d3 + 0.3, null,
          IN(W / 2, tel ? 300 : 270, d3 + 0.4, serveur('un outil', TQ, 220, 170, 'base'), 'pop')
          + IN(tel ? 270 : 530, tel ? 262 : 234, k.lecture - 0.2, `<g transform="rotate(-9)">${R(-92, -26, 184, 52, '#fff59a', `rx="5" ${ct(3)}`)}${T(0, 9, 'lecture seule', { s: 25, f: INK, w: 900 })}</g>`, 'stamp')
          + IN(tel ? 400 : 800, sol, k.mefiance - 0.2, qui('employe', tel ? 160 : 200, 'le fabricant', OR), 'droite')
          + IN(tel ? 240 : 480, tel ? 140 : 110, k.mefiance, email('c’est le fabricant qui l’a collée', tel ? 22 : 26), 'pop', { z: k.garantie - 0.3 })
          + IN(W / 2, tel ? 140 : 110, k.garantie - 0.2, email(tel ? 'une indication,|pas une garantie' : 'une indication, pas une garantie', 30, { c: RG }), 'stamp')),
      tick(t, $) { [[k.tool, 0], [k.resource, 1], [k.prompt, 2]].forEach(([a, i]) => { const b = $('b' + i); const c = b?.querySelector('[data-id="cap"]'); if (c) c.setAttribute('transform', `translate(0 ${t > a - 0.3 && t < a + 0.35 ? 12 : 0})`); }); },
    };
  };

  /* 5. Deux appels sur trois : trois copies, un panier oublié, puis plus rien en mémoire. */
  plans['Deux appels sur trois'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), e2 = k.reponse - 0.4, e3 = k.manque - 0.5;
    const cx = (i) => (tel ? 84 + i * 156 : 220 + i * 260), cy = tel ? 300 : 260, sw = tel ? 138 : 180;
    const copie = (i) => meuble(sw, 150) + T(0, -40, `copie ${i + 1}`, { s: 22, f: PAP }) + G(0, 40, jack(10)) + C(sw / 2 - 22, -52, 6, i ? '#6a4a3a' : VE);
    const appel = (x1, y1, x2, y2) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${y1 - 30} ${x2} ${y2}`;
    const src = tel ? [240, 510] : [480, 470];
    return {
      html: sc(0, e2,
          IN(tel ? 70 : 100, sol, k.albert - 0.3, qui('albert', tel ? 150 : 200, 'Albert', VE), 'gauche', { z: k.prod - 0.2 })
          + IN(cx(0), cy, k.albert, copie(0), 'pop')
          + [1, 2].map((i) => IN(cx(i), cy, k.trois - 0.2 + i * 0.2, copie(i), 'drop')).join('')
          + IN(cx(0), cy + (tel ? 6 : 6), k.albert + 0.5, `<g data-id="panier">${K(0, 0, 0.8, ICO.panier())}</g>`, 'pop')
          + IN(W / 2, tel ? 108 : 100, k.poste, email('Sur son poste : tout marche ✓', tel ? 22 : 26, { c: VE }), 'pop', { z: k.prod - 0.2 })
          + IN(W / 2, tel ? 108 : 100, k.prod, email(tel ? 'En production :|trois copies' : 'En production : trois copies', 26), 'stamp', { z: k.memoire - 0.3 })
          + IN(...src, k.prod + 0.3, ombre(50) + meuble(120, 80) + G(0, 0, K(0, 0, 1.3, ICO.combine())), 'rise')
          + [0, 1, 2].map((i) => tire(appel(src[0], src[1] - 40, cx(i), cy + 78), i ? RG : VE, 6, k.echouent - 0.5 + i * 0.3, 0.6)).join('')
          + [0, 1, 2].map((i) => IN(cx(i), cy + (tel ? 104 : 108), k.echouent + i * 0.3, i ? ko(22) : ok(22), 'stamp', { z: k.reflexe - 0.2 })).join('')
          + [1, 2].map((i) => IN(cx(i), cy - 98, k.inconnue + (i - 1) * 0.2, email('session|inconnue', 19, { c: RG }), 'pop', { z: k.reflexe - 0.2 })).join('')
          + IN(cx(0), cy - 98, k.memoire, email(tel ? 'en mémoire|ici' : 'le panier est|dans sa mémoire', 19, { c: VE }), 'pop', { z: k.reflexe - 0.2 })
          + [1, 2].map((i) => IN(cx(i), cy + 6, k.deux + (i - 1) * 0.2, T(0, 16, '?', { s: 52, f: OR, w: 900 }), 'pop', { z: k.reflexe })).join('')
          + IN(W / 2, tel ? 108 : 100, k.reflexe, email(tel ? 'Toujours la même|copie ?' : 'Toujours la même copie ?', 26), 'pop', { z: k.redemarrage - 0.3 })
          + IN(cx(0), cy - 98, k.reflexe + 0.4, T(0, 10, '📌', { s: 46 }), 'drop', { z: k.redemarrage })
          + IN(W / 2, tel ? 108 : 100, k.redemarrage - 0.2, email(tel ? 'Redémarrage :|le panier disparaît' : 'Redémarrage : le panier disparaît', 26, { c: RG }), 'stamp')
          + IN(cx(0), cy, k.redemarrage, `<g data-id="eclair">${C(0, 0, 100, U('alerte'))}</g>`, 'pop', { z: k.disparait + 0.4 }))
        + sc(e2 + 0.3, e3,
          IN(W / 2, tel ? 124 : 112, k.reponse, email(tel ? 'Ne rien garder|en mémoire' : 'Ne rien garder en mémoire', 30, { c: VE }), 'pop', { z: k.stateless - 0.6 })
          + IN(W / 2, tel ? 124 : 112, k.stateless - 0.3, terme('stateless', tel ? 'depuis la version|de juillet 2026' : 'MCP, depuis la version de juillet 2026', tel ? 380 : 440, 52), 'stamp')
          + [0, 1, 2].map((i) => IN(cx(i), cy + (tel ? 20 : 20), e2 + 0.4 + i * 0.1, copie(i) + G(0, -2, T(0, 12, '∅', { s: 40, f: '#c9a25c' })), 'pop')).join('')
          + `<g data-id="colis">${R(-42, -30, 84, 60, '#d99a5c', `rx="8" ${ct(3.5)}`)}${R(-9, -30, 18, 22, '#f2d09c', ct(2))}${T(0, 20, 'tout', { s: 22, f: INK, w: 900 })}</g>`
          + IN(tel ? 120 : 220, tel ? 496 : 458, k.chaque, email(tel ? 'la requête|apporte tout' : 'chaque requête apporte tout', 22), 'gauche')
          + IN(tel ? 340 : 760, tel ? 530 : 430, k.base - 0.2, meuble(170, 110) + G(-34, 0, K(0, 0, 1.4, ICO.base())) + G(36, -6, K(0, 0, 0.9, ICO.panier())) + G(0, 78, chip('base commune', VI, 20, { fond: '#1c0b08' })), 'rise')
          + IN(tel ? 340 : 760, tel ? 438 : 336, k.numero, email('panier n° 7f3a', 22, { c: '#6a4fb0' }), 'stamp'))
        + sc(e3 + 0.3, null,
          IN(tel ? 100 : 230, sol - 190, e3 + 0.4, meuble(150, 130) + G(0, 0, K(0, 0, 1.8, ICO.combine())) + G(0, 88, chip('le client', TQ, 20, { fond: '#1c0b08' })), 'gauche')
          + IN(tel ? 380 : 730, sol - 190, e3 + 0.4, serveur('le serveur', OR, 150, 130), 'droite')
          + tire(tel ? `M340 ${sol - 270}C290 ${sol - 380} 190 ${sol - 380} 140 ${sol - 270}` : `M690 ${sol - 260}C600 ${sol - 360} 370 ${sol - 360} 280 ${sol - 260}`, OR, 8, k.manque, 0.7)
          + IN(W / 2, tel ? 206 : 140, k.manque + 0.3, email(tel ? '« Il me manque|une précision »' : '« Il me manque une précision »', 24, { c: '#a8581c' }), 'pop')
          + tire(tel ? `M140 ${sol - 150}C190 ${sol - 40} 290 ${sol - 40} 340 ${sol - 150}` : `M280 ${sol - 160}C370 ${sol - 60} 600 ${sol - 60} 690 ${sol - 160}`, TQ, 8, k.renvoie - 0.2, 0.7)
          + IN(W / 2, tel ? 636 : 472, k.renvoie, email('la demande complète', 24), 'pop')),
      tick(t, $) {
        const p = $('panier'); if (p) { const q = pr(t, k.disparait - 0.2, 0.7, E.in); p.style.opacity = 1 - q; p.setAttribute('transform', `translate(0 ${n(-q * 60)}) rotate(${n(q * 50)})`); }
        const c = $('colis'); if (c) { const a = k.chaque - 0.2, m = cl((t - a) / 2.4), i = Math.min(2, Math.max(0, Math.floor((t - a) / 2.4) % 3)), u = ((t - a) % 2.4) / 1.6, v = cl(u); const cible = t >= k.base - 0.4 ? 1 : i; const x = lerp(tel ? 60 : 130, cx(cible), E.io(t >= k.base - 0.4 ? 1 : v)), y = lerp(tel ? 590 : 370, cy + 122, E.io(t >= k.base - 0.4 ? 1 : v)); c.setAttribute('transform', `translate(${n(x)} ${n(tel ? y : y - 6)})`); c.style.opacity = t > a && m >= 0 ? 1 : 0; }
      },
    };
  };

  /* 6. Le numéro copié : un numéro de chambre n'est pas une clé. */
  plans['Le numéro copié'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), f2 = k.prouve - 0.5, f3 = k.compare - 0.5, h = tel ? 180 : 220;
    const etiq = R(-66, -28, 132, 56, PAP, `rx="10" ${ct(3)}`) + C(-48, 0, 7, '#3a1a12') + T(12, 9, 'n° 7f3a', { s: 24, f: INK, w: 900 });
    const cle_ = C(-28, 0, 22, 'none', `stroke="${INK}" stroke-width="17"`) + C(-28, 0, 22, 'none', 'stroke="#ffcf55" stroke-width="10"') + L('M-6 0H62M44 0v20M60 0v15', INK, 17) + L('M-6 0H62M44 0v20M60 0v15', '#ffcf55', 10);
    return {
      html: sc(0, f2,
          IN(tel ? 90 : 170, sol, k.test - 0.4, qui('leon', h, 'Léon', '#a9b6ff'), 'gauche')
          + IN(tel ? 340 : 690, tel ? sol - 130 : sol - 130, k.test, serveur('l’assistant', '#ff9f7a', 190, 150, 'panier'), 'droite', { z: k.ouvre })
          + IN(W / 2, tel ? 110 : 100, k.test, email('Son test préféré', 26), 'pop', { z: k.copie - 0.1 })
          + IN(W / 2, tel ? 110 : 100, k.copie, email(tel ? 'un numéro vu dans une|autre conversation' : 'un numéro vu dans une autre conversation', 22), 'pop', { z: k.mien - 0.5 })
          + `<g data-id="num" opacity="0">${etiq}</g>`
          + IN(tel ? 340 : 690, tel ? sol - 170 : sol - 170, k.ouvre, meuble(tel ? 240 : 300, 190, { f: '#f6efdc' }) + G(0, -24, K(0, 0, 1.6, ICO.panier())) + T(0, 66, 'Panier de M. Martin', { s: 22, f: INK, max: tel ? 210 : 270 }), 'leve')
          + IN(tel ? 110 : 200, sol - h - 14, k.mien - 0.2, bulle(tel ? 'Ça, c’est pas|le mien.' : 'Ça, c’est pas le mien.', '#a9b6ff', 'g', 24), 'pop'))
        + sc(f2 + 0.3, f3,
          IN(W / 2, tel ? 140 : 112, k.prouve - 0.2, email(tel ? 'Un numéro désigne,|il ne prouve rien' : 'Un numéro désigne un panier, il ne prouve rien', 26), 'stamp')
          + IN(tel ? 240 : 290, tel ? 320 : 300, f2 + 0.4, R(-96, -116, 192, 232, U('bois'), `rx="12" ${ct(4)}`) + C(54, 20, 10, U('laiton'), ct(2.5)) + R(-52, -78, 104, 58, U('laiton'), `rx="10" ${ct(3)}`) + T(0, -38, '7f3a', { s: 34, f: INK, w: 900 }) + `<g data-fx="pop" data-a="${k.chambre - 0.2}">${G(0, 146, chip('un numéro de chambre', OR, 21, { fond: '#1c0b08' }))}</g>`, 'pop')
          + IN(tel ? 240 : 690, tel ? 560 : 290, k.cle - 0.3, K(-10, 0, 1.8, cle_) + G(0, 78, chip('pas une clé', RG, 24, { fond: '#1c0b08' })), 'drop')
          + IN(tel ? 240 : 490, tel ? 560 : 300, k.cle + 0.2, ko(40), 'stamp'))
        + sc(f3 + 0.3, null,
          IN(W / 2, tel ? 110 : 100, k.compare - 0.2, email('À chaque appel', 28), 'stamp', { z: k.hasard - 0.2 })
          + IN(tel ? 100 : 230, tel ? 280 : 300, k.compare, meuble(tel ? 170 : 220, 170, { f: '#f6efdc' }) + G(0, -16, K(0, 0, 1.4, ICO.panier())) + T(0, 58, 'propriétaire', { s: 21, f: INK }), 'gauche')
          + IN(tel ? 380 : 730, tel ? 280 : 300, k.connectee - 0.4, meuble(tel ? 170 : 220, 170, { f: '#f6efdc' }) + `<g transform="translate(0 44)">${perso('client', 112)}</g>` + T(0, 66, 'connecté', { s: 21, f: INK }), 'droite')
          + IN(W / 2, tel ? 280 : 300, k.connectee, C(0, 0, 40, '#f6efdc', ct(4)) + T(0, 17, '=?', { s: 40, f: BL, w: 900 }), 'pop')
          + IN(W / 2, tel ? 430 : 450, k.connectee + 0.8, email(tel ? 'le serveur compare' : 'c’est le serveur qui compare', 24, { c: VE }), 'pop', { z: k.hasard - 0.2 })
          + IN(W / 2, tel ? 110 : 100, k.hasard, email(tel ? 'Un numéro au hasard|aide aussi…' : 'Un numéro au hasard aide aussi…', 26), 'pop')
          + [0, 1].map((i) => IN(W / 2 + (i ? 1 : -1) * (tel ? 100 : 150), tel ? 500 : 446, k.copier - 0.6 + i * 0.5, etiq, 'drop')).join('')
          + IN(W / 2, tel ? 590 : 490, k.copier, email('… mais un numéro se copie', 24, { c: RG }), 'stamp')),
      tick(t, $) {
        const e = $('num'); if (e) { const p = pr(t, k.copie, 0.8, E.out), q = pr(t, k.donne, 0.8, E.io); const x = lerp(lerp(tel ? 330 : 640, tel ? 130 : 260, p), tel ? 340 : 690, q), y = lerp(sol - (tel ? 180 : 190), sol - (tel ? 260 : 270), p) + q * 90; e.setAttribute('transform', `translate(${n(x)} ${n(y - Math.sin(q * Math.PI) * 80)}) rotate(${n(Math.sin(t * 3) * 4)})`); e.style.opacity = t > k.copie && t < k.ouvre ? 1 : 0; }
      },
    };
  };

  /* 7. Deux sortes de fil, puis le laissez-passer et les portes. */
  plans['Deux sortes de fil'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), g2 = k.pass - 0.6, g3 = k.livraison - 0.6, g4 = k.fermee - 0.6;
    const poteau = (x, y) => L(`M${x} ${y}V${sol - 10}`, U('chant'), 12) + L(`M${x - 26} ${y + 6}h52`, U('chant'), 9) + [-20, 20].map((d) => C(x + d, y, 6, '#dbe8f2', ct(2))).join('');
    const n3 = [tel ? [66, 300] : [150, 300], tel ? [240, 330] : [480, 300], tel ? [414, 300] : [810, 300]];
    return {
      html: sc(0, g2,
          IN(W / 2, tel ? 100 : 96, k.fil, email('Et le fil, il passe où ?', 28), 'pop', { z: k.stdio - 0.1 })
          + IN(tel ? 110 : 170, tel ? 230 : 300, k.poste, boitier('appli', 'l’application', TQ, 130, 100), 'pop')
          + IN(tel ? 360 : 360, tel ? 230 : 300, k.poste + 0.3, boitier('base', 'l’appareil', OR, 110, 100), 'pop')
          + tire(tel ? 'M175 240C220 300 270 300 305 240' : 'M235 300C260 340 290 340 305 300', OR, 9, k.poste + 0.6, 0.4)
          + IN(tel ? 240 : 260, tel ? 360 : 166, k.stdio - 0.1, terme('stdio', 'sur ton poste', tel ? 280 : 300, 46), 'stamp')
          + IN(tel ? 240 : 265, tel ? 344 : 392, k.poste + 0.2, `<g data-fx="fade" data-a="${k.poste}">${R(tel ? -200 : -185, tel ? -186 : -148, tel ? 400 : 370, tel ? 240 : 216, 'none', 'rx="20" stroke="#ffcf55" stroke-width="3" stroke-dasharray="10 9"')}</g>`, 'fade')
          + `<g data-fx="fade" data-a="${k.equipe - 0.3}">${poteau(tel ? 60 : 530, tel ? 440 : 190)}${poteau(tel ? 420 : 880, tel ? 440 : 190)}</g>`
          + tire(tel ? 'M60 440Q240 540 420 440' : 'M530 190Q705 290 880 190', VI, 9, k.equipe - 0.1, 0.9)
          + [0, 1, 2].map((i) => IN(tel ? 140 + i * 100 : 612 + i * 93, sol, k.equipe + i * 0.15, qui(['virginie', 'albert', 'leon'][i], tel ? 120 : 150, '', VI), 'rise')).join('')
          + IN(tel ? 240 : 705, tel ? 556 : 290, k.http - 0.1, terme('HTTP streamable', 'par le réseau, pour l’équipe', tel ? 360 : 330, 34), 'stamp'))
        + sc(g2 + 0.3, g3,
          IN(tel ? 110 : 240, sol, g2 + 0.4, ombre(60) + G(0, -60, boitier('appli', '', TQ, 120, 96)) + G(0, 2, chip('l’application', TQ, 20, { fond: '#1c0b08' })), 'gauche')
          + IN(tel ? 380 : 740, sol, g2 + 0.5, porte(false, OR) + G(0, 2, chip('le serveur', OR, 20, { fond: '#1c0b08' })), 'droite')
          + `<g data-id="laissez" opacity="0">${passe('laissez-|passer')}</g>`
          + IN(W / 2, tel ? 160 : 130, k.token - 0.2, terme('access token', tel ? 'un laissez-passer' : 'un laissez-passer', tel ? 360 : 400, 46), 'stamp')
          + IN(W / 2, tel ? 280 : 240, k.seul - 0.2, email(tel ? 'valable pour|un seul appareil' : 'valable pour un seul appareil', 24, { c: '#a8581c' }), 'pop'))
        + sc(g3 + 0.3, g4,
          IN(...n3[0], g3 + 0.4, boitier('appli', 'l’application', TQ, 112, 90), 'pop') + IN(...n3[1], g3 + 0.5, boitier('base', 'serveur d’Albert', OR, tel ? 120 : 130, 100), 'pop')
          + IN(...n3[2], k.livraison - 0.2, boitier('panier', 'la livraison', VI, 112, 90), 'pop')
          + tire(tel ? 'M124 300Q150 340 180 330' : 'M208 300Q320 340 414 300', OR, 8, g3 + 0.6, 0.4)
          + tire(tel ? 'M300 330Q330 340 356 300' : 'M546 300Q660 340 752 300', OR, 8, k.suivre, 0.6)
          + IN(tel ? 124 : 310, tel ? 210 : 220, g3 + 0.6, K(0, 0, 0.8, passe('token A')), 'pop')
          + IN(tel ? 340 : 650, tel ? 210 : 220, k.suivre + 0.3, K(0, 0, 0.8, passe('token A')), 'gauche', { z: k.sien - 0.2 })
          + IN(W / 2, tel ? 470 : 466, k.passthrough - 0.1, terme('token passthrough', 'faire suivre celui du client : interdit', tel ? 440 : 470, 36), 'stamp', { z: k.vole - 0.2 })
          + IN(tel ? 340 : 650, tel ? 210 : 220, k.passthrough + 0.6, ko(36), 'stamp', { z: k.sien - 0.2 })
          + IN(tel ? 240 : 480, sol, k.vole, qui('voleur', tel ? 140 : 108, '', RG), 'rise', { z: k.sien - 0.2 })
          + IN(tel ? 90 : 220, sol, k.deux - 0.2, K(0, 0, tel ? 0.75 : 0.72, porte(true, RG)), 'rise', { z: k.sien - 0.2 }) + IN(tel ? 390 : 740, sol, k.deux + 0.2, K(0, 0, tel ? 0.75 : 0.72, porte(true, RG)), 'rise', { z: k.sien - 0.2 })
          + IN(tel ? 340 : 650, tel ? 210 : 220, k.sien + 0.2, K(0, 0, 0.9, passe('token B', '#8ff0c0')), 'stamp')
          + IN(W / 2, tel ? 470 : 440, k.sien, email(tel ? 'Le serveur demande|son propre token' : 'Le serveur demande son propre token', 28, { c: VE }), 'stamp'))
        + sc(g4 + 0.3, null,
          IN(W / 2, tel ? 100 : 96, k.fermee - 0.3, email('La porte reste fermée ?', 28), 'pop')
          + IN(tel ? 120 : 280, tel ? 420 : 390, g4 + 0.4, K(0, 0, tel ? 1 : 1.15, porte(false, RG)), 'rise') + IN(tel ? 360 : 680, tel ? 420 : 390, g4 + 0.5, K(0, 0, tel ? 1 : 1.15, porte(false, OR)), 'rise')
          + IN(tel ? 120 : 280, tel ? 330 : 290, k.quatre - 0.2, email('401', 46, { c: RG }), 'stamp') + IN(tel ? 360 : 680, tel ? 330 : 290, k.trois - 0.2, email('403', 46, { c: '#a8581c' }), 'stamp')
          + IN(tel ? 120 : 280, tel ? 500 : 444, k.quatre + 0.8, email(tel ? 'absent ou|périmé :|reconnecte-toi' : 'absent ou périmé :|reconnecte-toi', 22, { c: RG }), 'pop')
          + IN(tel ? 360 : 680, tel ? 500 : 444, k.droit - 1, email(tel ? 'trop étroit :|demande le|droit manquant' : 'trop étroit : demande|le droit qui manque', 22, { c: '#a8581c' }), 'pop')),
      tick(t, $) { const l = $('laissez'); if (l) { const p = pr(t, k.pass - 0.2, 1.4, E.io); l.setAttribute('transform', `translate(${n(lerp(tel ? 120 : 260, tel ? 290 : 630, p))} ${n(sol - (tel ? 200 : 180) - Math.sin(p * Math.PI) * 50)}) rotate(${n(Math.sin(t * 2.4) * 5)})`); l.style.opacity = t > k.pass - 0.2 ? 1 : 0; } },
    };
  };

  /* 8. Qui tient la prise ? Claude Code, le MCP connector, ton code ; puis le projet copié. */
  plans['Qui tient la prise ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), m2 = k.danger - 0.5;
    const dossier_ = F('M-100-74h66l24 24h110v124h-200z', U('laiton'), ct(4)) + R(-78, -30, 156, 88, PAP, `rx="6" ${ct(2.5)}`) + T(0, -6, 'serveurs :', { s: 20, f: INK }) + L('M-56 12h112M-56 28h90M-56 44h104', '#6a4fb0', 6);
    const cop = [0, 1, 2].map((i) => (tel ? [100 + i * 140, 520] : [560 + i * 140, 400]));
    return {
      html: sc(0, m2,
          IN(W / 2, tel ? 100 : 96, k.question - 0.2, email('Qui tient la prise ?', 30), 'stamp', { z: k.code - 0.2 })
          /* Ton réseau, derrière son mur. */
          + IN(0, 0, k.code - 0.4, (tel ? R(16, 400, 448, 280, '#ffcf55', 'rx="16" opacity=".1"') + R(16, 400, 448, 280, 'none', 'rx="16" stroke="#ffcf55" stroke-width="3" stroke-dasharray="12 9"') : R(40, 190, 480, 290, '#ffcf55', 'rx="16" opacity=".1"') + R(40, 190, 480, 290, 'none', 'rx="16" stroke="#ffcf55" stroke-width="3" stroke-dasharray="12 9"')) + (tel ? briques(16, 358, 448, 40) : briques(536, 190, 46, 290)), 'fade')
          + IN(tel ? 100 : 130, tel ? 640 : 454, k.code - 0.4, chip('ton réseau', OR, 20, { fond: '#1c0b08' }), 'pop')
          + IN(tel ? 120 : 170, tel ? 500 : 320, k.code - 0.2, boitier('appli', 'ton poste', TQ, 140, 104), 'pop', { z: k.propre - 0.2 })
          + IN(tel ? 360 : 420, tel ? 500 : 320, k.poste - 0.6, boitier('base', 'un serveur', OR, 120, 104), 'pop')
          + tire(tel ? 'M190 500C220 560 270 560 300 500' : 'M240 320C280 360 320 360 360 320', TQ, 9, k.poste - 0.3, 0.6)
          + IN(W / 2, tel ? 100 : 100, k.code, terme('Claude Code', 'ton poste tient la prise', tel ? 360 : 400, 38), 'stamp', { z: k.connector - 0.2 })
          + IN(tel ? 240 : 790, tel ? 218 : 300, k.anthropic - 0.4, nuage('Anthropic'), 'droite', { z: k.propre - 0.2 })
          + IN(W / 2, tel ? 100 : 100, k.connector, terme('MCP connector', 'Anthropic branche, de l’extérieur', tel ? 420 : 460, 38), 'stamp', { z: k.propre - 0.2 })
          + IN(tel ? 240 : 790, tel ? 298 : 400, k.client, email('pas de client à écrire', 20, { c: VE }), 'pop', { z: k.cache - 0.2 })
          + IN(tel ? 240 : 790, tel ? 298 : 400, k.tools, email('les tools seulement', 22, { c: '#a8581c' }), 'stamp', { z: k.propre - 0.2 })
          + IN(tel ? 380 : 558, tel ? 378 : 232, k.cache, ko(28), 'stamp', { z: k.tunnel - 0.1 })
          + IN(tel ? 360 : 558, tel ? 380 : 400, k.tunnel - 0.2, R(-44, -30, 88, 60, '#170806', `rx="30" stroke="${U('laiton')}" stroke-width="8"`) + G(0, 54, chip('tunnel', VE, 22, { fond: '#1c0b08' })), 'pop', { z: k.propre - 0.2 })
          + tire(tel ? 'M330 250C390 300 360 340 360 460' : 'M750 330C700 420 620 400 458 340', VI, 9, k.tunnel, 0.8)
          + IN(tel ? 120 : 170, tel ? 500 : 320, k.propre - 0.1, boitier('dossier', 'ton code', VI, 140, 104), 'drop')
          + IN(W / 2, tel ? 100 : 100, k.propre, terme('Ton code', 'ton propre code tient la prise', tel ? 400 : 440, 38), 'stamp'))
        + sc(m2 + 0.3, null,
          IN(tel ? 240 : 220, tel ? 250 : 270, k.danger, dossier_ + G(0, 98, chip('projet copié d’internet', RG, 20, { fond: '#1c0b08' })), 'drop')
          + cop.map(([x, y], i) => IN(x, y, k.liste + i * 0.15, meuble(110, 90) + G(0, 6, K(0, 0, 1.1, ICO[['base', 'globe', 'dossier'][i]]())) + C(34, -28, 7, '#6a4a3a'), 'pop') + IN(x + 34, y - 28, k.demarrent - 0.2 + i * 0.25, C(0, 0, 8, RG) + AMB('flick', 0.7, 1, C(0, 0, 20, RG, 'opacity=".4"')), 'pop', { z: k.impose })).join('')
          + IN(W / 2, tel ? 100 : 96, k.devant, email(tel ? 'Devant toi, Claude Code|demande avant' : 'Devant toi, Claude Code demande avant', 24), 'pop', { z: k.auto - 0.2 })
          + IN(tel ? 240 : 700, tel ? 446 : 220, k.devant + 0.4, bulle('Les lancer ?', TQ, 'g', 26), 'pop', { z: k.auto })
          + IN(W / 2, tel ? 100 : 96, k.auto, email(tel ? 'Mode automatique :|personne ne répond' : 'Mode automatique : personne ne répond', 24, { c: RG }), 'stamp', { z: k.impose - 0.2 })
          + IN(W / 2, tel ? 100 : 96, k.impose, email('Impose ta propre liste', 28, { c: VE }), 'stamp')
          + IN(tel ? 400 : 750, tel ? 340 : 236, k.impose, R(-66, -84, 132, 168, PAP, `rx="10" ${ct(3.5)}`) + R(-24, -96, 48, 22, U('laiton'), `rx="6" ${ct(2.5)}`) + T(0, -46, 'ta liste', { s: 23, f: INK, w: 900 }) + [0, 1, 2].map((i) => G(-36, -12 + i * 34, ok(12)) + L(`M-14 ${-12 + i * 34}h56`, '#a98be8', 7)).join(''), 'leve')),
    };
  };

  /* 9. À qui parle l'erreur ? Le disjoncteur saute, deux lignes sonnent. */
  plans['À qui parle l\'erreur ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), q = k.version - 0.4, h = tel ? 170 : 210;
    const carte_ = (txt, c, s = 24) => email(txt, s, { c });
    return {
      html: IN(W / 2, tel ? 190 : 170, 0.1, `<g data-id="levier">${disj(true)}</g>`, 'drop', { z: k.date - 0.3 })
        + IN(W / 2, tel ? 340 : 320, k.qui - 0.2, carte_(tel ? 'À qui parle|l’erreur ?' : 'À qui parle l’erreur ?', BL, 34), 'stamp', { z: k.date - 0.3 })
        + sc(k.date - 0.2, q,
          IN(tel ? 380 : 780, sol, k.date, qui('robot', h, 'Claude', '#ff9f7a'), 'droite')
          + IN(tel ? 120 : 190, sol - 90, k.date, serveur('l’outil', TQ, 160, 124), 'gauche')
          + IN(tel ? 240 : 480, tel ? 130 : 110, k.date, carte_(tel ? 'Date invalide,|client introuvable' : 'Date invalide, client introuvable', RG, 26), 'stamp')
          + IN(tel ? 240 : 480, tel ? 238 : 190, k.outil, carte_('l’outil a échoué', '#a8581c'), 'pop')
          + tire(tel ? `M130 ${sol - 130}C170 ${sol - 260} 330 ${sol - 260} 360 ${sol - 170}` : `M250 ${sol - 90}C420 ${sol - 230} 600 ${sol - 230} 740 ${sol - 150}`, TQ, 9, k.claude - 0.3, 0.7)
          + IN(tel ? 240 : 480, tel ? 340 : 280, k.claude, carte_(tel ? 'le message est|pour Claude' : 'le message est pour Claude', VE), 'stamp')
          + IN(tel ? 380 : 760, sol - h - 14, k.corrige - 0.6, bulle(tel ? 'Je corrige.' : 'Je corrige ma demande.', '#ff9f7a', 'd', 24), 'pop'))
        + sc(q + 0.3, null,
          IN(tel ? 120 : 190, sol - 90, q + 0.4, serveur('le serveur', RG, 160, 124), 'gauche')
          + IN(tel ? 370 : 770, sol - 92, q + 0.4, meuble(170, 120) + G(0, 0, T(0, 16, '{ }', { s: 54, f: VI, w: 900 })) + G(0, 82, chip('ton code', VI, 22, { fond: '#1c0b08' })), 'droite')
          + IN(tel ? 240 : 480, tel ? 130 : 110, k.version, carte_(tel ? 'Version inconnue,|accès refusé' : 'Version inconnue, accès refusé', RG, 26), 'stamp')
          + tire(tel ? `M130 ${sol - 130}C170 ${sol - 260} 330 ${sol - 260} 360 ${sol - 124}` : `M250 ${sol - 90}C420 ${sol - 210} 600 ${sol - 210} 700 ${sol - 90}`, RG, 9, k.refuse, 0.7)
          + IN(tel ? 120 : 260, tel ? 290 : 240, k.rien, carte_(tel ? 'Claude n’y|peut rien' : 'Claude n’y peut rien', '#a8581c'), 'pop')
          + IN(tel ? 340 : 700, tel ? 380 : 240, k.code, carte_(tel ? 'à ton code|de réagir' : 'à ton code de réagir', VE, 26), 'stamp')),
      tick(t, $) { const l = $('levier'); if (l) { const saute = t > k.disjoncte; l.setAttribute('transform', saute ? `rotate(${n(Math.sin(t * 24) * 6 * (1 - cl((t - k.disjoncte) / 0.8)))})` : ''); } },
    };
  };

  /* 10. À toi : le pare-feu et les trois réponses. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, h1 = k.un - 0.4, h2 = k.tentant - 0.4, rw = tel ? 444 : 700;
    const ry = (i) => (tel ? 262 + i * 108 : 222 + i * 92);
    const choix = (it, i) => IN(W / 2, ry(i), it.a, meuble(rw, tel ? 92 : 76, { f: '#f6efdc', nu: true }) + G(-rw / 2 + 40, 0, jack(13)) + T(-rw / 2 + 40, -18 + 27, String(i + 1), { s: 20, f: '#fff', w: 900 }) + T(tel ? 14 : 20, tel && it.txt.length > 34 ? -5 : 9, tel && it.txt.length > 34 ? it.txt.replace(/^\d\.\s*/, '').replace(', ', ',|') : it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 22 : 28, f: INK, max: rw - (tel ? 150 : 160) }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 38, ry(i), it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 38, ry(i), it.mal, ko(22), 'stamp') : '');
    /* Le plan : Anthropic dehors, le mur, le serveur dedans. */
    const murX = tel ? 240 : 520;
    const scene_ = (a) => IN(tel ? 240 : 190, tel ? 200 : 290, a, nuage('Anthropic'), 'gauche')
      + IN(0, 0, a, tel ? briques(20, 310, 440, 60) : briques(murX - 30, 150, 60, 330), 'fade')
      + IN(tel ? 240 : 800, tel ? 500 : 290, a + 0.2, serveur('son serveur', OR, 160, 130), 'droite');
    return {
      html: sc(0, h1,
          IN(W / 2, tel ? 100 : 92, k.toi, email('À toi !', 38, { c: '#a8581c' }), 'stamp', { z: k.equipe - 0.1 })
          + scene_(k.equipe - 0.2)
          + IN(W / 2, tel ? 100 : 92, k.equipe, email(tel ? 'Une équipe utilise|le MCP connector' : 'Une équipe utilise le MCP connector', 26), 'pop')
          + IN(tel ? 240 : 700, tel ? 638 : 448, k.parefeu, email('derrière un pare-feu', 22, { c: '#a8581c' }), 'pop')
          + tire(tel ? 'M240 235V304' : 'M300 290H486', VI, 10, k.jamais - 0.5, 0.5)
          + IN(tel ? 240 : murX - 44, tel ? 306 : 290, k.jamais, ko(30), 'stamp'))
        + sc(h1 + 0.3, h2,
          IN(W / 2, tel ? 130 : 112, h1 + 0.35, email(tel ? 'La connexion n’aboutit|jamais. Que faire ?' : 'La connexion n’aboutit jamais. Que faire ?', 26), 'pop')
          + items.map(choix).join(''))
        + sc(h2 + 0.3, null,
          scene_(h2 + 0.35)
          + tire(tel ? 'M240 235V304' : 'M300 290H486', VI, 10, h2 + 0.5, 0.4)
          + IN(tel ? 110 : 300, tel ? 296 : 220, k.tentant, K(0, 0, 0.9, passe('token|neuf')), 'pop', { z: k.chemin - 0.4 })
          + IN(W / 2, tel ? 100 : 92, k.lu - 0.5, email(tel ? 'Personne ne l’a|encore lu' : 'Personne ne l’a encore lu', 26, { c: RG }), 'stamp', { z: k.pire - 0.2 })
          + IN(tel ? 380 : murX - 44, tel ? 306 : 290, k.porte - 0.4, ko(30), 'stamp', { z: k.chemin - 0.3 })
          + IN(W / 2, tel ? 100 : 92, k.pire, email(tel ? 'stdio : seulement sur|la même machine' : 'stdio : seulement sur la même machine', 26, { c: RG }), 'stamp', { z: k.chemin - 0.3 })
          + tire(tel ? 'M160 240C60 300 60 500 160 505' : 'M190 326C260 520 680 520 740 320', VE, 13, k.chemin - 0.2, 1)
          + IN(W / 2, tel ? 100 : 92, k.chemin, email(tel ? 'Il manquait un chemin,|pas une clé' : 'Il manquait un chemin, pas une clé', 28, { c: VE }), 'stamp')),
    };
  };

  /* 11. À retenir : une fiche de plus, le disjoncteur reste. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), r2 = k.regle - 0.4;
    const pA = (i) => (tel ? [60 + i * 90, 190] : [130, 118 + i * 74]);
    const hub = tel ? [240, 390] : [480, 270];
    const fil = (i) => (tel ? `M${pA(i)[0]} ${pA(i)[1] + 32}C${pA(i)[0]} 300 ${hub[0]} 280 ${hub[0]} ${hub[1] - 66}` : `M${pA(i)[0] + 40} ${pA(i)[1]}C280 ${pA(i)[1]} 300 ${hub[1]} ${hub[0] - 80} ${hub[1]}`);
    return {
      html: sc(0, r2,
          IN(...hub, 0.2, meuble(160, 130) + G(-40, -18, jack(10)) + G(0, -18, jack(10)) + G(40, -18, jack(10)) + G(-20, 24, jack(10)) + G(20, 24, jack(10)), 'pop')
          + [0, 1, 2, 3].map((i) => IN(...pA(i), 0.3 + i * 0.08, boitier('appli', '', TQ, 80, 62), 'pop') + tire(fil(i), TQ, 6, 0.5 + i * 0.08, 0.5)).join('')
          + IN(...pA(4), k.mois + 0.3, boitier('appli', '', RG, 80, 62), 'drop') + tire(fil(4), RG, 8, k.piece, 0.7)
          + IN(hub[0], hub[1] - (tel ? 100 : 92), 0.4, email('MCP', 30), 'drop')
          + IN(W / 2, tel ? 100 : 90, k.mois, email('La 5e application arrive', 26), 'pop', { z: k.piece - 0.1 })
          + IN(W / 2, tel ? 100 : 90, k.piece, email('Une seule pièce de plus', 28, { c: VE }), 'stamp', { z: k.disjoncteur - 0.4 })
          + IN(tel ? 380 : 720, sol, k.voila - 1, qui('albert', tel ? 170 : 220, 'Albert', VE), 'droite')
          + IN(tel ? 360 : 690, sol - (tel ? 184 : 234), k.voila - 0.1, bulle('Et voilà, c’est branché.', VE, 'd', 22), 'pop', { z: k.disjoncteur - 0.4 })
          + IN(tel ? 100 : 850, tel ? 560 : 200, k.disjoncteur - 0.3, disj(), 'drop')
          + IN(W / 2, tel ? 100 : 90, k.disjoncteur, email('Le disjoncteur reste', 28, { c: '#a8581c' }), 'stamp', { z: k.dangereux - 1 })
          + IN(W / 2, tel ? 100 : 90, k.dangereux - 0.8, email(tel ? 'Une prise accepte aussi|un appareil dangereux' : 'Une prise standard accepte aussi un appareil dangereux', 24, { c: RG }), 'stamp'))
        + sc(r2 + 0.3, null,
          IN(W / 2, tel ? 200 : 170, k.regle, terme('MCP', 'standardise le branchement,', tel ? 420 : 480, 72), 'stamp')
          + IN(W / 2, tel ? 320 : 286, k.confiance - 0.3, email('pas la confiance.', 38, { c: RG }), 'stamp')
          + IN(tel ? 130 : 300, tel ? 500 : 420, k.regle + 0.4, meuble(130, 120) + G(0, 0, K(0, 0, 2, jack(12))), 'rise')
          + IN(tel ? 350 : 660, tel ? 500 : 420, k.confiance, disj(), 'rise')),
    };
  };

  /* 12. Trois lignes du standard, pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    const quand = [k.lampe, k.pass, k.serveur], ico = ['lampe', 'cloche', 'base'], titres = [['Choisir comment brancher Claude', 'Choisir comment|brancher Claude'], ['Identité, autorisation et secrets', 'Identité, autorisation|et secrets'], ['MCP en production']];
    return {
      html: IN(W / 2, tel ? 112 : 100, 0.1, email('Pour aller plus loin', tel ? 28 : 32), 'pop')
        + items.map((x, i) => { const c = [OR, RS, TQ][i], h = tel ? 124 : 92, txt = (tel && titres[i]?.[1]) || titres[i]?.[0] || x.titre, deux = txt.includes('|'); return IN(W / 2, (tel ? 226 : 206) + i * (tel ? 146 : 106), quand[i] - 0.2, `<a href="#/m/${x.vers}">${meuble(w, h, { f: '#f6efdc', nu: true })}${C(-w / 2 + 52, 0, 31, '#1c0b08', `stroke="${c}" stroke-width="4"`)}${G(-w / 2 + 52, 0, K(0, 0, 0.85, ICO[ico[i]]()))}${T(40, tel ? (deux ? -30 : -14) : -10, x.quoi, { s: 19, w: 700, f: BRUN, max: w - 130 })}${T(40, tel ? (deux ? 4 : 26) : 25, txt, { s: tel ? 23 : 28, f: BL, w: 900, max: w - 130 })}</a>`, i % 2 ? 'droite' : 'gauche'); }).join(''),
    };
  };

  function passage({ p, W, cur, avant }) {
    if (!avant || p >= 1) return;
    const q = E.io(p);
    avant.setAttribute('transform', `translate(${n(-q * (W + 40))} 0)`);
    cur.setAttribute('transform', `translate(${n((1 - q) * (W + 40))} 0)`);
  }

  FM.films['mcp-bases'] = { defs, fond, plans, passage, dur: 0.9 };
})();
