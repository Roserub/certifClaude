/* « Migrer d'un modèle à l'autre », film « le grand voyage » : le viaduc du décor de la leçon, du couchant à l'aube.
   La caméra avance d'un plan à l'autre le long du pont ; les images sont des cartes, des panneaux de bois, des cartons.
   L'idée qui revient : l'ancien modèle est une maison de pierre (4.6), le nouveau une cabane portée par des ballons (5.6). */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#fm-${id})`;
  const INK = '#2a1840', PAP = '#fff4e2', RG = '#d9466b', VE = '#2f9e6f', AM = '#e0892a', BL = '#3a6fc4', VI = '#6a4fb0', TQ = '#1f94a8', GRIS = '#8a80a0';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="fm-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const rg = (id, c) => `<radialGradient id="fm-${id}" cx=".34" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${[0, 0.42, 1][i]}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const halo = (id, c, o) => `<radialGradient id="fm-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('soir', ['#2c2c70', '#7a5a9e', '#e4877f', '#ffc68c']) + lg('nuit', ['#0d1140', '#222a68', '#49478e', '#85689c']) + lg('aube', ['#46579c', '#9a8fc4', '#f4b4a2', '#ffe4b4']) + lg('eau', ['#7a679e', '#241d4c']) + lg('pierre', ['#f0c4a4', '#a8788c', '#54406c']) + lg('arche', ['#33224e', '#5d4674'])
    + lg('mur', ['#d9c4d8', '#9a86ac', '#6e5c86'], 1, 0) + lg('ardoise', ['#6a5a90', '#3a2c5c']) + lg('bois', ['#eeb27c', '#bb7650', '#8e4e34'], 1, 0) + lg('toit', ['#dc7074', '#8c3458']) + lg('feu', ['#fff4c0', '#ffaa48']) + lg('carton', ['#dca96c', '#b07c48'], 1, 0) + lg('or', ['#ffe9a8', '#dca038', '#96611c'], 1, 0) + lg('acier', ['#9aa2c0', '#f4f6ff', '#8a90b0'], 1, 0)
    + rg('b0', ['#ffd9d0', '#ff6f86', '#a02458']) + rg('b1', ['#fff0bc', '#ffbe45', '#b0641c']) + rg('b2', ['#d4fdf6', '#3fd0c4', '#14687c']) + rg('b3', ['#eadcff', '#a783f0', '#4c2f96']) + rg('b4', ['#dcecff', '#68a8f4', '#27509c'])
    + halo('h-or', '#ffe2a8', 0.9) + halo('h-lune', '#d8e4ff', 0.6) + halo('h-ve', '#6bf0a8', 0.75) + halo('h-ja', '#ffd257', 0.75) + halo('h-am', '#ff9440', 0.8) + halo('h-rg', '#ff5470', 0.75);

  /* ---------- Les pièces du voyage ---------- */
  /* Une carte de papier, centrée. */
  const carte = (w, h, o = {}) => { const rx = o.rx ?? 16; return R(-w / 2 + 6, -h / 2 + 8, w, h, '#150a30', `rx="${rx}" opacity=".3"`) + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="${rx}" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`) + (o.nu ? '' : R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 'none', `rx="${Math.max(2, rx - 6)}" stroke="#c9a77c" stroke-width="1.5" opacity=".6"`)); };
  /* Une étiquette : « | » passe à la ligne. */
  const pastille = (txt, c = INK, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.54 + 36, h = li.length * s * 1.2 + s * 0.75; return carte(l, h, { rx: Math.min(h / 2, 18), c, nu: true, e: 3.5, f: o.f }) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || INK, w: 750, max: l - 18 }); };
  /* Le nom officiel, en plaque émaillée. */
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 68 + li.length * 25; return carte(l, h, { c, e: 4, nu: true, rx: 14 }) + R(-l / 2 + 2, -h / 2 + 2, l - 4, 10, c, 'rx="5"') + C(-l / 2 + 16, -h / 2 + 28, 4, '#b39a80', ct(1.5)) + C(l / 2 - 16, -h / 2 + 28, 4, '#b39a80', ct(1.5)) + T(0, -h / 2 + 54, mot, { s: 42, f: INK, w: 900, max: l - 52 }) + T(0, -h / 2 + 83, sous, { s: 20, f: '#6a3c6a', w: 650, max: l - 28 }); };
  /* La maison de pierre de l'ancien modèle, le pied en (0,0). */
  const vieille = (o = {}) => EL(0, 2, 94, 10, '#150a30', 'opacity=".4"') + R(-68, -112, 136, 112, U('mur'), ct(3.5)) + L('M-68-84H68M-68-56H68M-68-28H68M-40-112v28M10-112v28M-10-84v28M44-84v28M-44-56v28M30-56v28', '#5a486e', 1.6, 'opacity=".7"')
    + R(38, -164, 20, 40, '#8a6a8a', ct(3)) + F('M-84-108L0-172 84-108z', U('ardoise'), ct(3.5)) + L('M-64-120H64M-44-136H44M-24-152H24', '#241a44', 2, 'opacity=".6"')
    + (o.lit === false ? R(-52, -94, 36, 36, '#3a2c58', `rx="4" ${ct(3)}`) : EL(-34, -76, 40, 40, U('h-or')) + R(-52, -94, 36, 36, U('feu'), `rx="4" ${ct(3)}`)) + L('M-34-94v36M-52-76h36', INK, 2.5)
    + R(-6, -64, 36, 64, '#5a3a4a', `rx="3" ${ct(3)}`) + C(22, -32, 3.5, '#ffd27a') + G(48, -78, R(-19, -14, 38, 28, PAP, `rx="4" ${ct(2.5)}`) + T(0, 7, o.nom || '4.6', { s: 19, f: INK, w: 900 }))
    + (o.ferme ? F('M-22-58L44-6 36 2-30-50z', U('bois'), ct(2.5)) + F('M44-58L-22-6-30-14 36-66z', U('bois'), ct(2.5)) + C(-18, -48, 2.5, INK) + C(32, -10, 2.5, INK) : '');
  /* La cabane à ballons du nouveau modèle, le pied en (0,0). */
  const BALLONS = [[-54, -196, 29, 0], [0, -224, 34, 1], [52, -200, 30, 2], [-26, -172, 30, 3], [28, -170, 31, 4], [68, -166, 22, 0], [-72, -160, 21, 2]];
  const neuve = (o = {}) => (o.ballons === false ? '' : BALLONS.map(([x, y, r]) => L(`M${x} ${y + r}Q${x * 0.45} -130 0 -112`, '#fff0d4', 1.3, 'opacity=".85"')).join('') + BALLONS.map(([x, y, r, c], i) => AMB('bob', 3, 3.1, EL(x, y, r, r * 1.16, U('b' + c), ct(2.5)) + EL(x - r * 0.4, y - r * 0.44, r * 0.17, r * 0.3, '#fff', 'opacity=".85"'), i * 0.17)).join(''))
    + EL(0, 2, 72, 8, '#150a30', 'opacity=".4"') + R(-52, -74, 104, 74, U('bois'), ct(3.5)) + L('M-35-72v70M-18-72v70M1-72v70M18-72v70M35-72v70', '#6a3428', 1.8, 'opacity=".65"')
    + R(-42, -52, 28, 52, '#7c3f36', `rx="3" ${ct(3)}`) + C(-19, -26, 3, '#ffd27a') + EL(24, -38, 30, 30, U('h-or')) + C(24, -38, 16, U('feu'), ct(3)) + L('M24-54v32M8-38h32', '#7c3f36', 2.5)
    + F('M-66-70L0-120 66-70 58-62 0-106-58-62z', U('toit'), ct(3.5)) + (o.nu ? '' : G(0, -80, R(-22, -13, 44, 26, PAP, `rx="5" ${ct(2.5)}`) + T(0, 7, o.nom || '5.6', { s: 19, f: INK, w: 900 })));
  /* Un carton de déménagement, posé en (0,0). */
  const carton = (w, h, txt) => { const li = String(txt).split('|').length; return EL(0, 2, w * 0.56, 7, '#150a30', 'opacity=".35"') + R(-w / 2, -h, w, h, U('carton'), `rx="5" ${ct(3)}`) + R(-9, -h, 18, h * 0.3, '#f0d09c', ct(1.5)) + R(-w / 2 + 7, -h * 0.64, w - 14, li * 23 + 8, PAP, `rx="4" ${ct(2)}`) + T(0, -h * 0.64 + 21, txt, { s: 19, f: INK, max: w - 20 }); };
  /* Un calendrier, centré : un grand nombre et son unité. */
  const calendrier = (nb, sous, c = RG) => carte(116, 120, { nu: true, rx: 12 }) + R(-58, -60, 116, 28, c, `rx="10" ${ct(3)}`) + [-28, 28].map((x) => R(x - 4, -72, 8, 22, U('or'), `rx="4" ${ct(2.5)}`)).join('') + T(0, 22, nb, { s: 46, f: INK, w: 900, max: 104 }) + T(0, 48, sous, { s: 19, f: '#6a3c6a', max: 104 });
  /* Une clé dorée, l'anneau en (0,0). */
  const cle = (c = U('or')) => C(0, 0, 26, 'none', `stroke="${INK}" stroke-width="19"`) + C(0, 0, 26, 'none', `stroke="${c}" stroke-width="13"`) + L('M30 0H108M88 0v24M104 0v18', INK, 19) + L('M30 0H108M88 0v24M104 0v18', c, 13);
  /* Une lanterne sur son poteau, le pied en (0,0). */
  const lanterne = (halo_, c) => L('M0 0V-92', INK, 10) + L('M0 0V-92', '#a58ac0', 5) + C(0, -114, 52, U('h-' + halo_)) + R(-19, -136, 38, 44, c, `rx="9" ${ct(3.5)}`) + L('M-19-114h38M0-136v44', INK, 2, 'opacity=".5"') + F('M-25-136H25L12-152H-12z', INK) + R(-14, -94, 28, 8, INK, 'rx="3"');
  /* Un panneau de bois sur son poteau, le pied en (0,0). */
  const panneau = (txt, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * 10.8 + 34, h = li.length * 23 + 24, hp = o.hp ?? 70; return EL(0, 2, w * 0.24, 6, '#150a30', 'opacity=".4"') + R(-7, -hp, 14, hp, '#8a5a40', ct(2.5)) + G(0, -hp - h / 2, carte(w, h, { c: INK, nu: true, rx: 8, f: o.f || PAP }) + R(-w / 2, -h / 2, w, 7, o.c || AM, 'rx="3"') + T(0, -h / 2 + 30, txt, { s: 19, f: INK, max: w - 16 })); };
  /* Un personnage avec son nom. */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h, o.o || {}) + (nom ? G(0, 8, pastille(nom, INK, 19)) : ''), 'rise', o.z != null ? { z: o.z } : {});
  /* Une copie d'examen, centrée. */
  const copie = (w = 120, h = 140) => carte(w, h, { nu: true, rx: 8 }) + [0, 1, 2, 3].map((i) => R(-w / 2 + 16, -h / 2 + 52 + i * 18, w - 32 - (i % 2) * 18, 7, '#c9b59a', 'rx="3"')).join('');
  /* Une bulle, le bec en (0,0). */
  const bulle = (txt, cote = 'g', s = 20, c = INK) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.53 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, PAP, `stroke="${c}" stroke-width="3.5" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, w: 750, max: l - 20 }); };
  /* Une loupe. */
  const loupe = (r = 34) => C(0, 0, r, '#bdf0ff', `fill-opacity=".25" stroke="${INK}" stroke-width="11"`) + C(0, 0, r, 'none', 'stroke="#e9e4ff" stroke-width="6"') + L(`M${r * 0.72} ${r * 0.72}L${r * 1.6} ${r * 1.6}`, INK, 17) + L(`M${r * 0.72} ${r * 0.72}L${r * 1.6} ${r * 1.6}`, '#c97a1c', 10);

  /* ================= Le paysage qui défile ================= */
  const SOL = (tel) => (tel ? 600 : 430);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(31), TW = 960;
    const crete = (base, amp, c, f1, f2, ph, o = 1) => { let d = `M0 ${H}`; for (let x = 0; x <= W + TW + 24; x += 24) { const a = (x / TW) * Math.PI * 2; d += `L${x} ${n(base - amp * (0.55 + 0.3 * Math.sin(a * f1 + ph) + 0.15 * Math.sin(a * f2 + ph * 2.3)))}`; } return F(d + `L${W + TW + 24} ${H}Z`, c, `opacity="${o}"`); };
    const etoiles = many(70, () => C(h() * W, h() * sol * 0.7, 0.8 + h() * 1.6, '#fff', `opacity="${(0.35 + h() * 0.6).toFixed(2)}"`));
    const nuage = (x, y, s, c) => K(x, y, s, F('M-120 30C-140 30-140-8-104-8C-100-42-48-50-30-22C-12-58 56-52 62-14C92-30 128-8 116 12C142 12 142 30 120 30Z', c));
    const nuages = [0, 1].map((j) => nuage(j * TW + 160, 150, 0.7, '#ffd9d0') + nuage(j * TW + 620, 96, 0.5, '#ffe6da') + nuage(j * TW + 840, 220, 0.9, '#f8c4cc')).join('');
    const P = 190, arches = many(Math.ceil(W / P) + 3, (i) => { const x = i * P; return F(`M${x} ${sol + 14}H${x + P}V${H + 10}H${x + P - 24}V${sol + 96}C${x + P - 24} ${sol + 22} ${x + 24} ${sol + 22} ${x + 24} ${sol + 96}V${H + 10}H${x}Z`, U('pierre'), ct(3)) + L(`M${x + 24} ${sol + 96}C${x + 24} ${sol + 22} ${x + P - 24} ${sol + 22} ${x + P - 24} ${sol + 96}`, '#fff0dc', 2.5, 'opacity=".55"') + L(`M${x} ${sol + 58}h22M${x + P - 22} ${sol + 58}h22M${x} ${sol + 100}h22M${x + P - 22} ${sol + 100}h22`, '#54406c', 2); });
    const pont = arches + R(-10, sol - 4, W + P * 3, 22, U('pierre'), ct(3)) + L(`M-10 ${sol - 1}H${W + P * 3}`, '#fff3dc', 2.5, 'opacity=".75"') + many(Math.ceil((W + P * 3) / 38), (i) => L(`M${i * 38} ${sol - 3}v19`, '#8a6484', 1.6, 'opacity=".6"'));
    const reflets = many(34, (i) => L(`M${(i * 211) % (W + 80) - 40} ${sol + 46 + ((i * 37) % Math.max(20, H - sol - 52))}h${26 + ((i * 17) % 44)}`, '#ffd0b0', 2.5, 'opacity=".32"'));
    return {
      html: R(-10, -10, W + 20, H + 20, U('soir')) + `<g data-id="nuit">${R(-10, -10, W + 20, H + 20, U('nuit'))}</g><g data-id="aube">${R(-10, -10, W + 20, H + 20, U('aube'))}</g>`
        + `<g data-id="etoiles">${etoiles}</g><g data-id="soleil">${C(0, 0, 120, U('h-or'))}${C(0, 0, 34, '#fff0c4')}</g><g data-id="lune">${C(0, 0, 66, U('h-lune'))}${C(0, 0, 24, '#f4f0ff')}${C(9, -7, 20, '#2a3070')}</g>`
        + `<g data-id="nuages" opacity=".38">${nuages}</g>`
        + `<g data-id="maison">${K(0, 0, 0.28, neuve({ nu: true }))}</g>`
        + `<g data-id="m1">${crete(sol - 70, 150, '#7b6aa8', 3, 7, 0.4, 0.62)}</g><g data-id="m2">${crete(sol - 10, 110, '#4d3d7c', 4, 9, 2.1, 0.86)}</g>`
        + R(-10, sol + 24, W + 20, H - sol, U('eau')) + AMB('drift', 12, 60, reflets)
        + `<g data-id="pont">${pont}</g>`,
      tick(t, $, { k, p, V }) {
        const q = t / V.duree, av = k ? k - 1 + E.io(p) : 0, nuit = cl((q - 0.06) / 0.16) * (1 - cl((q - 0.72) / 0.18)), aube = cl((q - 0.74) / 0.2);
        $('nuit').style.opacity = nuit; $('aube').style.opacity = aube; $('etoiles').style.opacity = nuit * (1 - aube);
        const soir = q < 0.5, s = $('soleil');
        s.setAttribute('transform', soir ? `translate(${n(W * 0.12 - q * W * 0.3)} ${n(sol - 190 + cl(q / 0.18) * 260)})` : `translate(${n(W * 0.84)} ${n(sol + 20 - cl((q - 0.76) / 0.22) * 230)})`);
        s.style.opacity = soir ? 1 - cl((q - 0.14) / 0.08) : cl((q - 0.76) / 0.06);
        $('lune').setAttribute('transform', `translate(${n(W * 0.9 - q * W * 0.12)} ${tel ? 92 : 100})`); $('lune').style.opacity = nuit * (1 - aube);
        $('nuages').setAttribute('transform', `translate(${n(-((av * 40 + t * 3) % TW))} 0)`);
        $('m1').setAttribute('transform', `translate(${n(-((av * 70) % TW))} 0)`); $('m2').setAttribute('transform', `translate(${n(-((av * 170) % TW))} 0)`);
        $('pont').setAttribute('transform', `translate(${n(-((av * W * 0.6) % P))} 0)`);
        const m = $('maison'); m.setAttribute('transform', `translate(${n(lerp(50, W - 60, q))} ${n((tel ? 210 : 190) + Math.sin(t * 0.9) * 6 - Math.sin(q * Math.PI) * 30)})`); m.style.opacity = k >= 17 ? 0 : 0.92;
      },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La lettre, le nom changé en un soir, et le lendemain. */
  plans['La lettre du propriétaire'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), mx = tel ? 112 : 220, ax = tel ? 326 : 390, cx = tel ? 240 : 670, cy = tel ? 236 : 220;
    const lettre = carte(tel ? 400 : 420, 220) + T(0, -68, 'Votre modèle s’arrête dans', { s: 24, f: INK }) + T(0, 30, '60', { s: 100, f: RG, w: 900 }) + T(0, 78, 'jours', { s: 30, f: INK });
    const enveloppe = R(-46, -30, 92, 60, PAP, `rx="5" ${ct(3)}`) + L('M-46-28L0 6 46-28', INK, 3) + C(0, 6, 11, RG, ct(2.5));
    const code = carte(tel ? 380 : 400, 150, { f: '#221844' }) + T(tel ? -160 : -170, -30, 'model:', { s: 28, f: '#b9a8ff', a: 'start' }) + `<g data-id="avant">${T(60, -30, '"claude-4.6"', { s: 28, f: '#ffd0b8' })}</g><g data-id="apres" opacity="0">${T(60, -30, '"claude-5.6"', { s: 28, f: '#9ff0c0' })}</g>` + `<g data-fx="stamp" data-a="${k.marche}">${G(0, 32, pastille('✓ aucune erreur', VE, 24, { tf: VE }))}</g>`;
    const coupe_ = carte(tel ? 420 : 430, 118) + T(-34, -14, 'Votre chambre est réservée pour', { s: 21, f: INK, max: tel ? 300 : 320 }) + T(-34, 22, 'vendredi, avec le petit-d', { s: 21, f: INK, max: tel ? 300 : 320 }) + F(`M${tel ? 150 : 160}-59L${tel ? 126 : 136}-20 ${tel ? 158 : 168} 6 ${tel ? 130 : 140} 59H${tel ? 210 : 215}V-59z`, '#2a2050', 'opacity=".9"') + L(`M${tel ? 150 : 160}-59L${tel ? 126 : 136}-20 ${tel ? 158 : 168} 6 ${tel ? 130 : 140} 59`, RG, 4);
    const facture = carte(190, 170) + T(0, -54, 'Facture', { s: 24, f: INK }) + [0, 1, 2, 3].map((i) => `<g data-id="bar${i}">${R(-70 + i * 36, -30 - 0, 26, 1, i === 3 ? RG : VI, 'rx="3"')}</g>`).join('') + L('M-78 60H78', INK, 3);
    const cloche = carte(190, 170) + T(0, -54, 'Alertes', { s: 24, f: INK }) + F('M-34 30C-20 20-30-26 0-30C30-26 20 20 34 30z', U('or'), ct(3)) + C(0, 40, 8, U('or'), ct(3)) + T(0, 70, 'rien', { s: 22, f: GRIS }) + T(48, -16, 'z z', { s: 24, f: VI });
    return {
      html: G(mx, sol, vieille({})) + `<g data-id="albert">${qui(ax, sol, tel ? 168 : 182, k.albert, 'albert', 'Albert')}</g>`
        + `<g data-id="env" opacity="0">${enveloppe}</g>`
        + IN(cx, cy, k.soixante - 0.5, lettre, 'pop', { z: k.nom - 0.3 })
        + IN(ax + (tel ? 20 : 40), sol - (tel ? 190 : 210), k.facile, bulle('Facile !', tel ? 'd' : 'g', 24), 'pop', { z: k.nom + 0.4 })
        + IN(cx, cy, k.nom, code, 'pop', { z: k.lendemain - 0.2 })
        + IN(cx, tel ? 150 : 128, k.coupees - 0.2, coupe_, 'droite', { z: k.question - 0.3 })
        + IN(tel ? 128 : 560, tel ? 310 : 292, k.facture - 0.2, facture, 'rise', { z: k.question - 0.3 })
        + IN(tel ? 352 : 780, tel ? 310 : 292, k.rien - 0.2, cloche, 'rise', { z: k.question - 0.3 })
        + IN(W / 2, tel ? 240 : 190, k.question, carte(tel ? 430 : 620, tel ? 170 : 150, { c: AM, e: 5 }) + T(0, tel ? -28 : -16, tel ? 'Comment changer|de modèle sans|mauvaise surprise ?' : 'Comment changer de modèle|sans mauvaise surprise ?', { s: tel ? 32 : 36, f: INK, w: 900, max: tel ? 400 : 580 }), 'stamp'),
      tick(t, $) {
        const e = $('env'), p = pr(t, k.mail - 0.2, 1.3, E.out); if (e) { e.setAttribute('transform', `translate(${n(lerp(W + 60, ax - (tel ? 20 : 50), p))} ${n(lerp(90, sol - 120, p) - Math.sin(p * Math.PI) * 90)}) rotate(${n((1 - p) * 40 - 8)}) scale(${n(lerp(1.3, 0.8, p))})`); e.style.opacity = t > k.mail - 0.2 && t < k.soixante - 0.3 ? 1 : 0; }
        const a = $('avant'), b = $('apres'), q = cl((t - k.nom - 0.7) / 0.35); if (a) { a.style.opacity = q < 0.5 ? 1 : 0; b.style.opacity = q >= 0.5 ? 1 : 0; }
        const al = $('albert'), s = pr(t, k.rentre, 1.4, E.in); if (al) al.setAttribute('transform', `translate(${n(-s * (ax + 120))} ${n(Math.abs(Math.sin(s * 22)) * -8 * (s > 0 && s < 1 ? 1 : 0))})`);
        for (let i = 0; i < 4; i++) { const g = $('bar' + i); if (g) { const h = [22, 34, 52, 96][i] * pr(t, k.facture + i * 0.18, 0.7, E.back); const r = g.firstChild; r.setAttribute('y', n(58 - h)); r.setAttribute('height', n(Math.max(0, h))); } }
      },
    };
  };

  /* 2. Déménager : la liste, la visite, les deux clés, et seulement après rendre l'ancienne. */
  plans['Un déménagement'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const camion = EL(0, 2, 130, 10, '#150a30', 'opacity=".4"') + R(-120, -110, 160, 86, U('toit'), `rx="8" ${ct(3.5)}`) + F('M44-92h40l30 40v28H44z', U('bois'), ct(3.5)) + R(56, -82, 28, 28, '#bfe8ff', ct(2.5)) + [-80, -2, 78].map((x) => C(x, -18, 19, INK) + C(x, -18, 8, '#c9c2e0')).join('')
      + [[-92, -110, 60, 46], [-26, -110, 52, 62], [22, -110, 40, 34], [-66, -156, 48, 38]].map(([x, y, w, h], i) => R(x, y - h, w, h, U('carton'), `${ct(3)} transform="rotate(${(i % 2 ? 7 : -9)} ${x + w / 2} ${y})"`)).join('');
    const etapes = [['liste', '1. La liste', VI], ['visite', '2. La visite', BL], ['cles', '3. Deux clés', AM], ['rends', '4. Rendre|l’ancienne', VE]];
    const pos = (i) => (tel ? [240, 214 + i * 74] : [340 + i * 125, sol]);
    return {
      html: G(tel ? 96 : 130, sol, K(0, 0, tel ? 0.86 : 1, vieille({}))) + IN(tel ? 390 : 858, sol, k.demenager, K(0, 0, tel ? 0.82 : 0.95, neuve()), 'rise')
        + IN(W / 2, tel ? 110 : 120, k.demenager, terme('Déménager', 'changer de modèle, c’est ça', TQ, tel ? 360 : 400), 'pop', { z: k.liste - 0.2 })
        + IN(W / 2, tel ? 110 : 112, k.liste - 0.1, pastille(tel ? 'Changer de modèle,|dans l’ordre' : 'Changer de modèle, dans l’ordre', TQ, 24), 'pop')
        + `<g data-id="camion" opacity="0">${camion}</g>`
        + IN(W / 2, tel ? 330 : 230, k.camion + 0.5, ko(44) + G(0, 76, pastille('Tout la veille', RG, 22)), 'stamp', { z: k.liste - 0.2 })
        + etapes.map(([c, txt, col], i) => { const [x, y] = pos(i); return tel ? IN(x, y, k[c], pastille(txt.replace('|', ' '), col, 24, { l: 270 }), 'gauche') : IN(x, y, k[c], panneau(txt, { c: col, hp: 86 + (i % 2) * 46, l: 120 }), 'drop'); }).join('')
        + IN(...(tel ? [188, 398] : [588, 190 + 40]), k.cles + 0.3, K(-30, 0, 0.62, cle()) + K(30, 26, 0.62, cle(U('acier'))), 'pop', { z: k.albert - 0.2 })
        + qui(tel ? 240 : 228, tel ? 652 : sol, tel ? 118 : 150, k.albert, 'albert', '')
        + IN(tel ? 140 : 270, tel ? 552 : 200, k.albert + 0.2, `<g data-fx="fade" data-a="${k.albert + 0.2}">${K(0, 0, 0.6, cle())}</g>`, 'rise')
        + IN(W / 2, tel ? 690 : 500, k.albert + 0.5, pastille(tel ? 'Albert a rendu ses clés|le premier soir' : 'Albert a rendu ses clés le premier soir', RG, 22), 'stamp'),
      tick(t, $) {
        const c = $('camion'), p = pr(t, k.camion - 0.9, 1.2, E.out), s = pr(t, k.liste - 0.3, 0.7, E.in);
        if (c) { c.setAttribute('transform', `translate(${n(lerp(-200, tel ? 250 : 480, p) + s * W)} ${n(sol + Math.sin(t * 16) * (p < 1 ? 2 : 0))})`); c.style.opacity = t > k.camion - 0.9 && s < 1 ? 1 : 0; }
      },
    };
  };

  /* 3. La fin du bail : quatre lanternes le long du chemin, et la maison qui vieillit. */
  plans['La fin du bail'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const st = [['Actif', 've', '#55e39a', k.actif], ['Legacy', 'ja', '#ffd257', k.vieillit], ['Deprecated', 'am', '#ff9440', k.lettre], ['Retired', 'rg', '#6a5a80', k.apres]];
    const pos = (i) => (tel ? [92, 262 + i * 104] : [136 + i * 229, sol]);
    const stations = st.map(([nom, h, c, a], i) => { const [x, y] = pos(i); return IN(x, y, Math.min(a, k.vie + i * 0.25), tel ? K(0, 0, 0.6, lanterne(h, c)) : lanterne(h, c), 'rise') + IN(tel ? x + 100 : x, tel ? y - 46 : y + 40, a, pastille(nom, [VE, AM, '#d86a10', RG][i], tel ? 24 : 24), 'pop'); }).join('');
    const marque = `<g data-id="marque">${K(0, 0, tel ? 0.4 : 0.52, `<g data-id="m-vive">${vieille({})}</g><g data-id="m-morte" opacity="0">${vieille({ lit: false, ferme: true })}</g>`)}</g>`;
    const demandes = many(4, (i) => `<g data-id="d${i}" opacity="0">${R(-22, -15, 44, 30, PAP, `rx="3" ${ct(2.5)}`)}${L('M-22-13L0 3 22-13', INK, 2.5)}</g>`);
    const epingle = C(0, -12, 17, RG, ct(3)) + L('M0 5v26', INK, 5) + C(-5, -18, 5, '#fff', 'opacity=".7"');
    return {
      html: (tel ? L('M92 220V590', '#fff3dc', 8, 'stroke-dasharray="4 16" opacity=".8"') : L(`M60 ${sol - 10}H900`, '#fff3dc', 6, 'stroke-dasharray="4 16" opacity=".7"')) + stations + marque + demandes
        + IN(W / 2, tel ? 116 : 130, k.vie, pastille(tel ? 'Un modèle a une vie,|comme un bail' : 'Un modèle a une vie, comme un bail', VI, 26), 'pop', { z: k.legacy - 0.5 })
        + IN(W / 2, tel ? 116 : 130, k.legacy - 0.3, terme('Legacy', 'on n’y fait plus de travaux', AM, tel ? 380 : 420), 'stamp', { z: k.deprecated - 0.6 })
        + IN(W / 2, tel ? 116 : 130, k.deprecated - 0.4, terme('Deprecated', 'il marche encore, mais il a une date de fin', '#d86a10', tel ? 420 : 500), 'stamp', { z: k.retired - 0.4 })
        + IN(tel ? 340 : 594, tel ? 520 : 258, k.soixante, K(0, 0, 1, calendrier('60', 'jours min.', '#d86a10')), 'drop', { z: k.rassure - 0.2 })
        + IN(W / 2, tel ? 116 : 130, k.retired - 0.2, terme('Retired', 'la porte est fermée', RG, tel ? 340 : 380), 'stamp', { z: k.rassure - 0.3 })
        + IN(tel ? 340 : 800, tel ? 662 : 206, k.echoue, pastille('Chaque demande échoue', RG, 20), 'pop', { z: k.rassure - 0.2 })
        + IN(W / 2, tel ? 116 : 130, k.rassure, pastille(tel ? 'Avant la date, on ne change|pas les meubles dans ton dos' : 'Avant la date, on ne change pas les meubles dans ton dos', VE, 23), 'pop', { z: k.pinned - 0.9 })
        + IN(W / 2, tel ? 118 : 134, k.pinned - 0.7, terme('Pinned version', 'le nom désigne une version figée', TQ, tel ? 420 : 460), 'stamp')
        + IN(tel ? 446 : 724, tel ? 74 : 86, k.pinned - 0.2, epingle, 'drop'),
      tick(t, $) {
        const m = $('marque'); if (m) { const pts = [0, 1, 2, 3].map((i) => (tel ? [206 + 0, pos(i)[1] + 20] : [pos(i)[0] + 86, sol])); let x = pts[0][0], y = pts[0][1]; [k.vieillit, k.lettre, k.apres].forEach((a, i) => { const p = pr(t, a - 0.2, 0.9, E.io); x = lerp(x, pts[i + 1][0], p); y = lerp(y, pts[i + 1][1], p); }); m.setAttribute('transform', `translate(${n(tel ? 340 : x)} ${n(tel ? y : y - 2)})`); m.style.opacity = t >= k.vie ? 1 : 0; }
        const mort = t >= k.retired - 0.3; $('m-vive') && ($('m-vive').style.opacity = mort ? 0 : 1); $('m-morte') && ($('m-morte').style.opacity = mort ? 1 : 0);
        const [hx, hy] = tel ? [340, pos(3)[1] - 30] : [pos(3)[0] + 86, sol - 40];
        for (let i = 0; i < 4; i++) { const d = $('d' + i); if (!d) continue; const a = k.echoue - 0.3 + i * 0.28, p = cl((t - a) / 0.6), r = cl((t - a - 0.6) / 0.5); const x0 = tel ? 470 : 560, y0 = tel ? hy - 120 : 250; d.setAttribute('transform', `translate(${n(lerp(x0, hx + 30, p) + r * 60)} ${n(lerp(y0, hy, p) + r * r * 130)}) rotate(${n(r * 140)})`); d.style.opacity = p > 0 && r < 1 && t < k.rassure ? 1 - r * 0.7 : 0; }
      },
    };
  };

  /* 4. Le logement conseillé : le visiter, vérifier les règles, regarder chez qui on loue. */
  plans['Le logement conseillé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const avis = carte(tel ? 260 : 270, 150) + T(0, -40, 'La lettre conseille', { s: 21, f: '#6a3c6a' }) + T(0, -2, 'un remplaçant', { s: 28, f: INK, w: 900 }) + `<g data-fx="stamp" data-a="${k.date}">${G(0, 44, pastille('daté de la lettre', AM, 19))}</g>`;
    const regles = carte(170, 170) + R(-34, -96, 68, 24, U('acier'), `rx="6" ${ct(2.5)}`) + T(0, -46, 'Tes règles', { s: 24, f: INK }) + [0, 1, 2].map((i) => R(-58, -22 + i * 30, 78, 8, '#c9b59a', 'rx="4"') + T(46, -12 + i * 30, '?', { s: 26, f: RG })).join('');
    const proprio = (nom, mois, c) => carte(tel ? 206 : 250, 190) + R(tel ? -103 : -125, -95, tel ? 206 : 250, 40, c, `rx="12" ${ct(3)}`) + T(0, -68, nom, { s: 23, f: '#fff' }) + T(0, -20, 's’arrête en', { s: 20, f: '#6a3c6a' }) + T(0, 42, mois, { s: 50, f: INK, w: 900, max: tel ? 190 : 230 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.chez - 0.4}">${G(tel ? 90 : 116, sol, K(0, 0, tel ? 0.72 : 0.9, vieille({})))}</g>`
        + IN(tel ? 240 : 250, tel ? 156 : 190, k.propose, avis, 'gauche', { z: k.chez - 0.4 })
        + IN(tel ? 372 : 520, sol, k.propose + 0.4, K(0, 0, tel ? 0.72 : 0.86, neuve({ nom: '5.5' })), 'rise', { z: k.chez - 0.4 })
        + IN(tel ? 330 : 520, tel ? 470 : 300, k.visite, `<g data-id="loupe">${loupe(32)}</g>`, 'pop', { z: k.sorti })
        + IN(tel ? W / 2 : 590, tel ? 286 : 96, k.visite + 0.2, pastille('Visite avant de signer', VE, 24), 'pop', { z: k.trente - 0.4 })
        + IN(tel ? 232 : 790, sol, k.sorti - 0.2, K(0, 0, tel ? 0.8 : 1, neuve({ nom: '5.6' })), 'drop', { z: k.chez - 0.4 })
        + IN(tel ? 232 : 800, tel ? 374 : 148, k.sorti + 0.1, pastille('Un plus récent !', AM, 22), 'stamp', { z: k.trente - 0.3 })
        + IN(tel ? 100 : 344, tel ? 420 : 372, k.regles - 0.3, K(0, 0, tel ? 0.82 : 1, regles), 'pop', { z: k.chez - 0.4 })
        + IN(tel ? 318 : 800, tel ? 326 : 118, k.trente - 0.2, pastille('Garde les données|30 jours', BL, 22), 'drop', { z: k.chez - 0.4 })
        + IN(tel ? 110 : 344, tel ? 528 : 466, k.interdit, pastille(tel ? 'Ton contrat|l’interdit' : 'Ton contrat l’interdit', RG, 22), 'stamp', { z: k.chez - 0.4 })
        + IN(tel ? 264 : 790, tel ? 484 : 300, k.exclu, ko(46) + G(0, 78, pastille('Exclu', RG, 34, { tf: RG })), 'stamp', { z: k.chez - 0.4 })
        + IN(W / 2, tel ? 646 : 486, k.meilleur, pastille('Même s’il est meilleur', INK, 22), 'rise', { z: k.chez - 0.4 })
        + IN(W / 2, tel ? 126 : 118, k.chez, pastille(tel ? 'Le même modèle,|chez deux propriétaires' : 'Le même modèle, chez deux propriétaires', VI, 25), 'pop', { z: k.deux - 0.2 })
        + IN(tel ? 124 : 240, tel ? 300 : 270, k.janvier - 0.3, proprio('Anthropic', 'janvier', VI), 'gauche')
        + IN(tel ? 356 : 720, tel ? 300 : 270, k.mai - 0.3, proprio('Amazon', 'mai', AM), 'droite')
        + IN(W / 2, sol, k.chez + 0.2, K(0, 0, tel ? 0.74 : 0.82, neuve({ nom: '4.5' })), 'rise')
        + IN(W / 2, tel ? 126 : 118, k.deux, terme('Deux calendriers', 'deux propriétaires', RG, tel ? 420 : 440), 'stamp'),
      tick(t, $) { const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(Math.sin((t - k.visite) * 2.4) * 34)} ${n(Math.cos((t - k.visite) * 3.1) * 14)})`); },
    };
  };

  /* 5. La liste des cartons. */
  plans['La liste des cartons'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cartons = [['app', 'L’appli', 124, 96], ['script', 'Le script|du stagiaire', 136, 108], ['juge', 'Le juge', 116, 86], ['prix', 'Les prix', 116, 92], ['alertes', 'Les alertes', 128, 82], ['secours', 'Le modèle|de secours', 132, 104]];
    const pos = tel ? [[84, 482], [240, 482], [396, 482], [84, sol], [240, sol], [396, sol]] : [[92, sol], [254, sol], [432, sol], [562, sol], [700, sol], [852, sol]];
    const toile = L('M-60-92Q-30-80-8-108M-60-70Q-34-66-10-108M-60-108L-20-82', '#fff', 1.4, 'opacity=".8"');
    const conso = carte(tel ? 420 : 430, 190) + T(0, -62, 'Page de consommation', { s: 24, f: INK }) + [0, 1, 2, 3, 4, 5].map((i) => R(-170 + i * 62, 40 - [96, 20, 38, 26, 16, 22][i], 40, [96, 20, 38, 26, 16, 22][i], i === 1 ? RG : VI, `rx="4" ${ct(2)}`)).join('') + T(0, 74, 'elle montre tout ce qui dépense', { s: 20, f: '#6a3c6a' });
    const remplace = carte(tel ? 430 : 500, 190, { f: '#221844' }) + T(0, -54, 'Remplacer « Opus 5 » partout ?', { s: 24, f: '#e8dcff' }) + `<g data-fx="fade" data-a="${k.debut - 0.3}">${R(-112, -14, 148, 48, '#ffd257', 'rx="6" opacity=".95"')}${T(-38, 22, 'Opus 5', { s: 34, f: INK, w: 900 })}${T(62, 22, '.6', { s: 34, f: '#fff', w: 900 })}</g>` + `<g data-fx="stamp" data-a="${k.abime}">${G(0, 66, pastille('Tu abîmerais les autres', RG, 22))}</g>`;
    return {
      html: IN(W / 2, tel ? 110 : 110, k.liste, terme('L’inventaire', 'où ce modèle est-il utilisé ?', VI, tel ? 390 : 430), 'stamp', { z: k.conso - 0.4 })
        + cartons.map(([c, txt, w, h], i) => IN(pos[i][0], pos[i][1], k[c], carton(w, h, txt) + (c === 'script' ? `<g data-fx="fade" data-a="${k.stagiaire}">${toile}</g>` : ''), 'drop')).join('')
        + qui(tel ? 240 : 396, tel ? 392 : sol, tel ? 120 : 150, k.stagiaire - 0.2, 'employe', 'Le stagiaire', { z: k.conso - 0.4 })
        + IN(W / 2, tel ? 206 : 196, k.conso - 0.2, conso, 'pop', { z: k.autour - 0.3 })
        + IN(W / 2, tel ? 150 : 130, k.autour - 0.1, pastille('Et ce qu’il y a autour', TQ, 28), 'pop', { z: k.auto - 0.3 })
        + IN(W / 2, tel ? 196 : 186, k.auto - 0.1, remplace, 'pop')
        + IN(pos[1][0], pos[1][1] - 150, k.script + 0.4, pastille('oublié', RG, 20), 'stamp', { z: k.juge }),
    };
  };

  /* 6. La prise qui ne rentre pas : une erreur qu'on voit tout de suite. */
  plans['La prise qui ne rentre pas'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 138 : 230, py = tel ? 420 : 300;
    const mur = R(-100, -150, 200, 300, '#e8d4e8', `rx="14" ${ct(4)}`) + many(6, (i) => L(`M${-84 + i * 34} -140V140`, '#c9aac9', 3, 'opacity=".5"')) + C(0, 0, 52, PAP, ct(4)) + [[-18, -10], [18, -10], [0, 22]].map(([x, y]) => R(x - 5, y - 13, 10, 26, INK, 'rx="4"')).join('');
    const fiche = C(0, 0, 34, U('acier'), ct(4)) + R(-52, -18, 20, 12, U('or'), ct(2.5)) + R(-52, 6, 20, 12, U('or'), ct(2.5)) + L('M32 0C70 0 70 60 110 60', INK, 13) + L('M32 0C70 0 70 60 110 60', '#7a6496', 7);
    const lampe = R(-30, 40, 60, 12, U('acier'), `rx="4" ${ct(2.5)}`) + L('M0 42V-20', INK, 9) + `<g data-id="halo" opacity="0">${C(0, -42, 90, U('h-or'))}</g>` + F('M-40-10L-24-66H24L40-10z', '#ffd27a', ct(3.5));
    const ligne = (txt, a) => carte(tel ? 400 : 430, 62, { f: '#221844', nu: true }) + T(0, 8, txt, { s: 23, f: '#e8dcff', max: tel ? 370 : 400 }) + DRAW(`M${tel ? -170 : -185} 1H${tel ? 170 : 185}`, RG, 4, a + 0.7, 0.5);
    const cx = tel ? 240 : 680;
    return {
      html: G(px, py, mur) + `<g data-id="fiche" opacity="0">${fiche}</g>`
        + IN(tel ? 390 : 452, sol - 54, k.lampe - 0.3, lampe, 'rise')
        + IN(W / 2, tel ? 120 : 110, k.prises - 0.3, pastille('Certaines prises ont changé', VI, 25), 'pop', { z: k.erreur - 0.4 })
        + IN(tel ? 240 : 410, tel ? 300 : 200, k.rentre + 0.1, pastille('Ça ne rentre pas !', RG, 22), 'stamp', { z: k.erreur - 0.3 })
        + IN(cx, tel ? 130 : 150, k.erreur - 0.2, terme('Erreur 400', 'visible dès le premier appel', RG, tel ? 380 : 420), 'stamp')
        + IN(cx, tel ? 240 : 270, k.temperature - 0.2, ligne('temperature: 0.2', k.temperature), 'droite')
        + IN(cx, tel ? 312 : 346, k.debut - 0.2, ligne('début de réponse écrit par toi', k.debut), 'droite')
        + IN(tel ? 340 : 680, tel ? 474 : 416, k.refusent, pastille(tel ? 'Les modèles|récents refusent' : 'Les modèles récents refusent', RG, 22), 'pop', { z: k.guide - 0.2 })
        + IN(tel ? 330 : 680, tel ? 468 : 424, k.guide - 0.1, R(-80, -26, 160, 56, U('toit'), `rx="6" ${ct(3)}`) + R(-70, -18, 8, 40, U('or')) + T(8, 10, 'Le guide', { s: 22 }) + `<g data-fx="stamp" data-a="${k.regle}">${G(76, -24, ok(22))}</g>`, 'pop', { z: k.mal - 0.2 })
        + IN(W / 2, tel ? 690 : 500, k.mal - 0.1, pastille(tel ? 'Pas ceux-là qui font mal' : 'Ce ne sont pas ces problèmes-là qui font mal', INK, 23), 'stamp'),
      tick(t, $) {
        const f = $('fiche'); if (f) { const va = pr(t, k.lampe, Math.max(0.5, k.rentre - k.lampe), E.in), rebond = Math.abs(Math.sin(cl((t - k.rentre) / 1.4) * Math.PI * 3)) * 26 * (1 - cl((t - k.rentre) / 1.4)), bon = pr(t, k.regle, 0.6, E.io); const x = lerp(px + 260, px + 88, va) + (t > k.rentre ? rebond : 0) - bon * 36; f.setAttribute('transform', `translate(${n(x)} ${py}) rotate(${n(t > k.rentre && t < k.regle ? Math.sin(t * 30) * 4 * (1 - cl((t - k.rentre) / 1.4)) : 0)})`); f.style.opacity = t > k.lampe ? 1 : 0; }
        const h = $('halo'); if (h) h.style.opacity = pr(t, k.regle + 0.5, 0.5);
      },
    };
  };

  /* 7. La fuite sous l'évier : des changements sans aucun bruit. */
  plans['La fuite sous l\'évier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ex = tel ? 110 : 210;
    const evier = R(-110, -150, 220, 26, U('acier'), `rx="8" ${ct(3.5)}`) + R(-100, -124, 200, 124, '#3a2458', ct(3.5)) + L('M-34-150v-40q0-24 26-24h6', INK, 13) + L('M-34-150v-40q0-24 26-24h6', '#d8dcf4', 7) + L('M8-124v56q0 22 22 22t22-22v-10h40', INK, 20) + L('M8-124v56q0 22 22 22t22-22v-10h40', '#b8bcd8', 12) + R(-100, -124, 12, 124, U('bois'), ct(2.5)) + R(88, -124, 12, 124, U('bois'), ct(2.5)) + R(16, -76, 28, 14, U('or'), ct(2.5));
    const goutte = (i) => `<g data-id="g${i}" opacity="0">${F('M0-11Q9 2 0 9Q-9 2 0-11z', '#9fe4ff', ct(2))}</g>`;
    const cadran = carte(tel ? 320 : 330, 210) + T(0, -68, 'effort', { s: 30, f: INK, w: 900 }) + L('M-108 62A108 108 0 0 1 108 62', '#c9b59a', 22) + T(-112, 90, 'faible', { s: 19, f: GRIS }) + T(0, -30, 'moyen', { s: 22, f: INK }) + T(112, 90, 'élevé', { s: 19, f: GRIS }) + `<g transform="translate(0 62)"><g data-id="aiguille">${L('M0 0V-82', RG, 9)}</g>${C(0, 0, 14, INK)}</g>`;
    const cx = tel ? 240 : 650;
    return {
      html: G(ex, sol, evier) + `<g data-id="flaque">${EL(ex + 30, sol - 2, 100, 11, '#7fd0ff', 'opacity=".75"')}</g>` + [0, 1, 2].map(goutte).join('')
        + `<g data-fx="fade" data-a="${k.pourri - 0.2}">${L(`M${ex - 50} ${sol + 4}l30 8M${ex + 40} ${sol + 2}l44 10M${ex + 100} ${sol + 6}l24 6`, '#3a1c24', 7)}</g>`
        + IN(cx, tel ? 130 : 130, k.fuite, terme('Changements silencieux', 'aucune erreur, aucun bruit', TQ, tel ? 440 : 470), 'stamp', { z: k.effort - 0.4 })
        + IN(tel ? 240 : 650, tel ? 290 : 280, k.pourri, pastille('Un mois plus tard…', INK, 24), 'rise', { z: k.effort - 0.4 })
        + IN(cx, tel ? 190 : 206, k.effort - 0.2, cadran, 'pop', { z: k.reflechit - 0.5 })
        + IN(tel ? 306 : 650, tel ? 330 : 352, k.jamais, pastille('jamais écrit dans le code', VI, 21), 'pop', { z: k.moyen - 0.2 })
        + IN(tel ? 340 : 650, tel ? 330 : 352, k.moyen, pastille(tel ? 'Nouveau défaut :|moyen' : 'Nouveau défaut : moyen', RG, 23), 'stamp', { z: k.reflechit - 0.5 })
        + IN(tel ? 346 : 650, tel ? 420 : 410, k.vu, pastille(tel ? 'Personne|n’a rien vu' : 'Personne n’a rien vu', INK, 21), 'pop', { z: k.reflechit - 0.5 })
        + qui(tel ? 380 : 470, sol, tel ? 150 : 176, k.reflechit - 0.3, 'robot', 'Claude', { z: k.mots - 0.4 })
        + IN(tel ? 370 : 500, sol - (tel ? 176 : 206), k.reflechit, bulle('Je réfléchis…', tel ? 'd' : 'g', 22, VI), 'pop', { z: k.mots - 0.4 })
        + many(9, (i) => IN((tel ? 180 : 620) + (i % 3) * 34, sol - 14 - Math.floor(i / 3) * 24, k.paie - 1.4 + i * 0.2, piece(16), 'drop', { z: k.mots - 0.4 }))
        + IN(tel ? 200 : 730, tel ? 280 : 140, k.paie - 0.2, pastille(tel ? 'Cette réflexion|se paie' : 'Cette réflexion prend de la place,|et elle se paie', AM, 23), 'stamp', { z: k.mots - 0.4 })
        + IN(cx, tel ? 150 : 140, k.mots - 0.2, carte(tel ? 410 : 420, 110, { f: '#221844' }) + T(0, -14, 'Le code cherche :', { s: 21, f: '#b9a8ff' }) + T(0, 28, '« dossier validé »', { s: 30, f: '#9ff0c0' }), 'droite')
        + IN(cx, tel ? 290 : 272, k.ecrit - 0.2, carte(tel ? 410 : 420, 110) + T(0, -14, 'Le nouveau écrit :', { s: 21, f: '#6a3c6a' }) + T(0, 28, '« le dossier est validé »', { s: 28, f: INK, max: 390 }), 'droite')
        + IN(cx, tel ? 420 : 386, k.arrete - 0.2, ko(30) + G(0, 56, pastille('Et tout s’arrête', RG, 26)), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('g' + i); if (!g) continue; const p = ((t - k.fuite) / 1.5 + i / 3) % 1; g.setAttribute('transform', `translate(${n(ex + 30)} ${n(sol - 46 + p * p * 40)})`); g.style.opacity = t > k.fuite ? 1 : 0; }
        const f = $('flaque'); if (f) { const s = 0.15 + 0.85 * cl((t - k.fuite) / 12); f.setAttribute('transform', `translate(${n((ex + 30) * (1 - s))} ${n((sol - 2) * (1 - s))}) scale(${s.toFixed(3)})`); f.style.opacity = t > k.fuite ? 1 : 0; }
        const a = $('aiguille'); if (a) a.setAttribute('transform', `rotate(${n(lerp(-80, 78, pr(t, k.eleve - 0.4, 0.7, E.back)) - 78 * pr(t, k.moyen - 0.1, 0.8, E.back))})`);
      },
    };
  };

  /* 8. Les mêmes meubles prennent plus de place. */
  plans['Les mêmes cartons, plus de place'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const tas = (s, x) => [[-52, 0, 86, 70], [44, 0, 86, 70], [-6, -72, 92, 66]].map(([a, b, w, h]) => G(x + a * s, sol + b * s, K(0, 0, s, carton(w, h, '')))).join('');
    const reponse = carte(tel ? 420 : 440, 150) + [0, 1, 2, 3, 4].map((i) => R(-(tel ? 184 : 194), -52 + i * 22, i === 4 ? 150 : tel ? 368 : 388, 9, i > 2 ? '#d8c8e0' : '#a58ac0', 'rx="4"')).join('');
    const prix = (id, titre, jetons, cents, c) => carte(tel ? 200 : 240, 170) + R(tel ? -100 : -120, -85, tel ? 200 : 240, 36, c, `rx="12" ${ct(3)}`) + T(0, -60, titre, { s: 21, f: '#fff' }) + T(0, -16, jetons, { s: 21, f: '#6a3c6a', max: tel ? 188 : 220 }) + `<g data-id="q${id}">${T(0, 46, '?', { s: 42, f: GRIS, w: 900 })}</g><g data-id="c${id}" opacity="0">${T(0, 46, cents, { s: 42, f: INK, w: 900, max: tel ? 188 : 220 })}</g>`;
    const metre = R(-130, -18, 260, 36, '#ffd257', `rx="6" ${ct(3)}`) + many(25, (i) => L(`M${-122 + i * 10} -18v${i % 5 ? 9 : 16}`, INK, 2)) + C(-136, 0, 26, U('toit'), ct(3.5)) + C(-136, 0, 7, PAP);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.limite - 0.5}">${tas(tel ? 0.72 : 1, tel ? 114 : 240)}${IN(tel ? 114 : 240, sol + 40 - (tel ? 0 : 0), 0.1, pastille('Avant', INK, 22), 'pop')}${tas(tel ? 0.94 : 1.34, tel ? 352 : 690)}${IN(tel ? 352 : 690, sol + 40, k.place, pastille('Maintenant', RG, 22), 'pop')}</g>`
        + IN(W / 2, tel ? 130 : 128, k.surprise, pastille(tel ? 'Les mêmes meubles,|plus de place' : 'Les mêmes meubles prennent plus de place', VI, 26), 'pop', { z: k.trente - 0.4 })
        + IN(W / 2, tel ? 150 : 150, k.trente - 0.2, terme('+ 30 %', 'de tokens pour le même texte', RG, tel ? 370 : 400), 'stamp', { z: k.limite - 0.5 })
        + `<g data-fx="fade" data-a="${k.coupees - 0.3}" data-z="${k.cher - 0.3}">${IN(W / 2, tel ? 340 : 300, k.coupees - 0.3, reponse, 'rise')}${IN(W / 2, tel ? 364 : 324, k.limite, L(`M${tel ? -220 : -236} 0H${tel ? 220 : 236}`, RG, 6, 'stroke-dasharray="14 10"') + F('M0 0l-14-6 6 16z', RG), 'etire')}</g>`
        + IN(W / 2, tel ? 154 : 150, k.limite - 0.1, terme('max_tokens', 'la longueur maximale de la réponse', TQ, tel ? 420 : 470), 'stamp', { z: k.cher - 0.3 })
        + IN(W / 2, tel ? 470 : 412, k.court - 0.2, pastille('Devenue trop courte', RG, 24), 'stamp', { z: k.cher - 0.3 })
        + IN(W / 2, tel ? 120 : 110, k.cher - 0.2, pastille('Donc 30 % plus cher ?', AM, 27), 'pop', { z: k.moins - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.moins - 0.1, pastille('Pas forcément', VE, 30), 'stamp', { z: k.recompte - 0.3 })
        + IN(tel ? 124 : 300, tel ? 260 : 262, k.cher, prix('a', 'Ancien', '40 000 tokens', '12 ct', VI), 'gauche', { z: k.recompte - 0.3 })
        + IN(tel ? 356 : 660, tel ? 260 : 262, k.cher + 0.25, prix('n', 'Nouveau', '52 000 tokens', '10 ct', VE), 'droite', { z: k.recompte - 0.3 })
        + IN(W / 2, tel ? 150 : 148, k.recompte - 0.1, terme('count_tokens', 'recompter le texte : c’est gratuit', TQ, tel ? 420 : 470), 'stamp')
        + IN(W / 2 + 20, tel ? 300 : 290, k.recompte + 0.2, metre, 'etire')
        + IN(W / 2, tel ? 380 : 380, k.gratuit - 0.1, pastille('0 €', VE, 34, { tf: VE }), 'stamp')
        + IN(W / 2, tel ? 690 : 500, k.vraies - 0.2, pastille(tel ? 'Et on vérifie sur|de vraies réponses' : 'Et on vérifie sur de vraies réponses', INK, 22), 'rise'),
      tick(t, $) { [['a', k.centimes], ['n', k.centimes + 0.9]].forEach(([id, a]) => { const q = $('q' + id), c = $('c' + id); if (q) { q.style.opacity = t >= a ? 0 : 1; c.style.opacity = t >= a ? 1 : 0; } }); },
    };
  };

  /* 9. Une chose à la fois : quatre marches. */
  plans['Une chose à la fois'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pas = [[k.porte - 0.3, '1', 'Une seule|demande', 'la porte s’ouvre ?', VI], [k.examen - 0.2, '2', 'L’ancien', 'l’examen, aujourd’hui', BL], [k.nouveau - 0.2, '3', 'Le nouveau', 'mêmes consignes', AM], [k.effort - 0.2, '4', 'Retoucher', 'l’effort, les consignes', VE]];
    const pos = (i) => (tel ? [240, 168 + i * 100] : [142 + i * 226, 316 - i * 34]);
    const marche = ([a, no, t1, t2, c], i) => { const [x, y] = pos(i), w = tel ? 400 : 206; return (tel ? '' : IN(x, sol, a, R(-w / 2 + 20, -(sol - y) + 66, w - 40, sol - y - 66, U('pierre'), ct(3)), 'leve')) + IN(x, y, a, carte(w, tel ? 84 : 132, { c, e: 4, nu: true }) + C(tel ? -w / 2 + 40 : 0, tel ? 0 : -66, 24, c, ct(3)) + T(tel ? -w / 2 + 40 : 0, tel ? 9 : -57, no, { s: 26 }) + (tel ? T(30, -6, t1.replace('|', ' '), { s: 25, f: INK, max: 310 }) + T(30, 27, t2, { s: 19, f: '#6a3c6a', max: 310 }) : T(0, t1.includes('|') ? -16 : -2, t1, { s: 25, f: INK, max: w - 16 }) + T(0, t1.includes('|') ? 48 : 36, t2, { s: 19, f: '#6a3c6a', max: w - 14 })), 'drop'); };
    return {
      html: IN(W / 2, tel ? 92 : 96, k.essaie, pastille('On essaie, dans l’ordre', TQ, 27), 'pop', { z: k.bouge - 0.3 })
        + IN(W / 2, tel ? 570 : 96, k.bouge - 0.2, pastille(tel ? 'La note bouge ?|C’est lui' : 'Si la note bouge, c’est lui', RG, 27), 'stamp', { z: k.enlever - 0.4 })
        + IN(W / 2, tel ? 92 : 96, k.enlever - 0.3, pastille('Commence par enlever', RG, 27), 'stamp')
        + pas.map(marche).join('')
        + IN(tel ? 240 : 300, tel ? 590 : 486, k.relis, carte(tel ? 400 : 420, 60, { f: '#fff9c8', nu: true, rx: 4 }) + T(0, 8, '« Relis toujours trois fois »', { s: 25, f: INK }) + DRAW('M-170 2H170', RG, 6, k.paies + 0.5, 0.5), 'rise')
        + many(3, (i) => IN((tel ? 180 : 660) + i * (tel ? 60 : 92), tel ? 668 : 484, k.paies - 0.5 + i * 0.35, K(0, 0, tel ? 0.42 : 0.52, copie()) + G(tel ? 12 : 20, tel ? 12 : 16, piece(tel ? 15 : 18)), 'drop')),
    };
  };

  /* 10. Le calendrier troué : soixante planches, et vingt-deux qui tombent. */
  plans['Le calendrier troué'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), x0 = tel ? 150 : 60, y0 = tel ? 596 : 316, pw = tel ? 130 : 14, ph = tel ? 7 : 56;
    const pos = (i) => (tel ? [x0, y0 - i * ph] : [x0 + i * pw, y0]);
    const planches = many(60, (i) => { const [x, y] = pos(i); return `<g data-id="p${i}">${tel ? R(x - 50, y - 6, 100, 5.4, U('bois'), `stroke="${INK}" stroke-width="1"`) : R(x, y, pw - 2, ph, U('bois'), ct(1.8)) + C(x + 6, y + 7, 1.8, INK) + C(x + 6, y + ph - 7, 1.8, INK)}</g>`; });
    const corde = tel ? L(`M${x0 - 54} ${y0}V${y0 - 60 * ph}M${x0 + 54} ${y0}V${y0 - 60 * ph}`, '#f0d09c', 4) : L(`M${x0 - 10} ${y0 - 26}H${x0 + 60 * pw + 8}M${x0 - 10} ${y0 + ph + 4}H${x0 + 60 * pw + 8}`, '#f0d09c', 4) + [x0 - 10, x0 + 60 * pw + 8].map((x) => R(x - 7, y0 - 44, 14, sol - y0 + 44, U('bois'), ct(2.5))).join('');
    const accolade = (a, b, txt, t, c) => { if (tel) { const y = y0 - ((a + b) / 2) * ph; return IN(330, y, t, pastille(txt, c, 24), 'droite'); } const xa = x0 + a * pw, xb = x0 + b * pw - 2; return IN(0, 0, t, L(`M${xa} ${y0 - 36}v-14H${xb}v14`, c, 5) + G((xa + xb) / 2, y0 - 82, pastille(txt, c, 24)), 'fade'); };
    const lettre = (tel ? G(160, 204, calendrier('?', 'date')) : G(838, 146, calendrier('?', 'date')));
    return {
      html: corde + planches
        + IN(W / 2, tel ? 92 : 100, k.long, pastille('60 jours : ça paraît long', VI, 27), 'pop', { z: k.gel - 0.3 })
        + IN(W / 2, tel ? 92 : 100, k.gel - 0.2, pastille(tel ? 'Gel des fêtes :|22 jours sans livrer' : 'Gel des fêtes : 22 jours sans mise en ligne', BL, 25), 'stamp', { z: k.fin - 0.4 })
        + IN(W / 2, tel ? 174 : 160, k.reste, pastille('Il en reste 38', RG, 30, { tf: RG }), 'stamp', { z: k.fin - 0.4 })
        + accolade(0, 21, '21 jours', k.morceaux, VE) + accolade(43, 60, '17 jours', k.morceaux + 0.4, VE) + accolade(21, 43, 'Gel : 22', k.gel + 0.4, BL)
        + IN(W / 2, tel ? 92 : 100, k.fin - 0.2, pastille(tel ? 'On part de la fin,|et on remonte' : 'On part de la fin, et on remonte', AM, 27), 'pop', { z: k.lettre - 0.9 })
        + DRAW(tel ? `M34 ${y0 - 58 * ph}V${y0 - 2 * ph}l-14-22m14 22l14-22` : `M${x0 + 60 * pw} ${y0 + ph + 24}H${x0 + 10}l22-14m-22 14l22 14`, AM, 9, k.fin, 1.6)
        + IN(tel ? 366 : x0 + 32 * pw, tel ? 642 : 458, k.prepare - 0.3, K(0, 0, tel ? 0.6 : 0.5, lanterne('ja', '#ffd257')) + G(0, tel ? 34 : 30, pastille(tel ? 'Pendant le gel :|tests, consignes' : 'Pendant le gel : tests et consignes', AM, 21)), 'rise')
        + IN(W / 2, tel ? 86 : 100, k.lettre - 0.3, pastille(tel ? 'La prochaine fois,|avant la lettre' : 'La prochaine fois, avant la lettre', VE, 24), 'pop')
        + IN(0, 0, k.publie - 0.2, lettre, 'drop')
        + IN(tel ? 352 : 640, tel ? 168 : 180, k.publie + 0.6, pastille(tel ? 'Pas d’arrêt|avant cette date' : 'Publiée par modèle :|pas d’arrêt avant', BL, 21), 'pop')
        + IN(tel ? 216 : 890, tel ? 118 : 110, k.agenda, ok(28), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 60; i++) { const p = $('p' + i); if (!p) continue; const dedans = i >= 21 && i < 43, a = k.gel + 0.3 + (i - 21) * 0.045, q = dedans ? cl((t - a) / 0.9) : 0, [x, y] = pos(i);
          p.setAttribute('transform', q ? (tel ? `translate(${n(-q * 30)} ${n(q * q * 160)}) rotate(${n(q * -30)} ${x} ${y})` : `translate(0 ${n(q * q * 200)}) rotate(${n((i % 2 ? 1 : -1) * q * 70)} ${x + pw / 2} ${y + ph / 2})`) : ''); p.style.opacity = t >= k.long + i * 0.012 ? 1 - cl((q - 0.6) / 0.4) : 0; }
      },
    };
  };

  /* 11. Seulement les nouveaux clients : les conversations traversent par paliers. */
  plans['Seulement les nouveaux clients'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const conv = (i) => { const c = ['#ff8fa0', '#6fd0c4', '#ffc85a', '#a890f0'][i % 4]; return R(-19, -15, 38, 28, c, `rx="10" ${ct(2.5)}`) + F('M-8 12l-6 10 16-10z', c, ct(2)) + C(-8, -1, 3, INK) + C(1, -1, 3, INK) + C(10, -1, 3, INK); };
    const dep = (i) => (tel ? [50 + (i % 5) * 38, 420 + Math.floor(i / 5) * 40] : [76 + (i % 5) * 50, 150 + Math.floor(i / 5) * 40]);
    const arr = (i) => (tel ? [270 + (i % 5) * 38, 420 + Math.floor(i / 5) * 40] : [686 + (i % 5) * 50, 150 + Math.floor(i / 5) * 40]);
    const ordre = [7, 12, 3, 16, 0, 9, 14, 5, 18, 11, 1, 6, 19, 2, 13, 8, 17, 4, 15, 10];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.cliente - 0.5}">${G(tel ? 110 : 170, sol, K(0, 0, tel ? 0.62 : 0.8, vieille({})))}${G(tel ? 356 : 786, sol, K(0, 0, tel ? 0.62 : 0.8, neuve()))}${many(20, (i) => `<g data-id="c${i}">${conv(i)}</g>`)}</g>`
        + IN(W / 2, tel ? 100 : 100, k.jour, pastille(tel ? 'On ne déménage pas|tout le monde' : 'On ne déménage pas tout le monde', VI, 26), 'pop', { z: k.dix - 0.3 })
        + IN(W / 2, tel ? 206 : 160, k.dix - 0.1, terme('10 %', 'd’abord, des conversations', TQ, 320), 'stamp', { z: k.moitie - 0.1 })
        + IN(W / 2, tel ? 206 : 160, k.moitie - 0.1, terme('50 %', 'puis la moitié', TQ, 320), 'pop', { z: k.toutes - 0.1 })
        + IN(W / 2, tel ? 206 : 160, k.toutes - 0.1, terme('100 %', 'puis toutes', VE, 320), 'pop', { z: k.entieres - 0.2 })
        + IN(W / 2, tel ? 206 : 160, k.entieres, pastille(tel ? 'Des conversations|entières, pas des|messages au hasard' : 'Des conversations entières,|pas des messages au hasard', RG, 24), 'stamp', { z: k.cliente - 0.5 })
        + qui(tel ? 90 : 220, sol, tel ? 170 : 200, k.cliente - 0.3, 'client', 'Une cliente', { z: k.ancien - 0.5, o: { v: 1 } })
        + IN(tel ? 70 : 240, sol - (tel ? 200 : 236), k.cliente, bulle(tel ? 'Pour la chambre|dont je parlais,|je voudrais…' : 'Pour la chambre dont je parlais…', 'g', 22), 'pop', { z: k.claude - 0.3 })
        + qui(tel ? 390 : 740, sol, tel ? 150 : 176, k.cliente + 0.8, 'robot', 'Le nouveau', { z: k.ancien - 0.5 })
        + IN(tel ? 420 : 720, sol - (tel ? 180 : 212), k.sait - 0.1, bulle(tel ? 'Quelle|chambre ?' : 'Quelle chambre ?', 'd', 22, RG), 'pop', { z: k.claude - 0.3 })
        + IN(W / 2, tel ? 140 : 120, k.claude - 0.1, pastille(tel ? 'Pour Claude, pareil :|le raisonnement|ne suit pas toujours' : 'Pour Claude, pareil : le raisonnement ne suit pas toujours', VI, 24), 'pop', { z: k.historique - 0.3 })
        + IN(W / 2, tel ? 140 : 120, k.historique - 0.2, pastille(tel ? 'Et tout l’historique|se relit au prix fort' : 'Et tout l’historique se relit au prix fort', AM, 24), 'stamp', { z: k.ancien - 0.4 })
        + IN(W / 2, tel ? 330 : 270, k.historique, carte(150, 210, { nu: true }) + many(8, (i) => R(-56, -86 + i * 23, 112 - (i % 3) * 20, 9, i % 2 ? '#a58ac0' : '#c9b59a', 'rx="4"')), 'leve', { z: k.ancien - 0.4 })
        + many(8, (i) => IN((tel ? 160 : 400) + (i % 4) * 52, (tel ? 470 : 400) - Math.floor(i / 4) * 26 + (i % 2) * 10, k.historique + 0.5 + i * 0.16, piece(17), 'drop', { z: k.ancien - 0.4 }))
        + IN(tel ? 120 : 250, sol, k.ancien - 0.3, K(0, 0, tel ? 0.72 : 0.9, vieille({})), 'rise')
        + IN(tel ? 360 : 710, sol, k.ancien - 0.1, K(0, 0, tel ? 0.72 : 0.9, neuve()), 'rise')
        + IN(tel ? 126 : 250, tel ? 320 : 196, k.ancien, pastille('En cours :|elles finissent|chez l’ancien', VI, 24), 'drop')
        + IN(tel ? 356 : 710, tel ? 220 : 130, k.nouveau - 0.1, pastille('Les nouvelles :|chez le nouveau', VE, 24), 'drop'),
      tick(t, $) {
        for (let r = 0; r < 20; r++) { const i = ordre[r], c = $('c' + i); if (!c) continue; const a = r < 2 ? k.dix + r * 0.2 : r < 10 ? k.moitie + (r - 2) * 0.06 : k.toutes + (r - 10) * 0.05, p = pr(t, a, 0.7, E.io), d = dep(i), f = arr(i);
          c.setAttribute('transform', `translate(${n(lerp(d[0], f[0], p))} ${n(lerp(d[1], f[1], p) - Math.sin(p * Math.PI) * 60)})`); }
      },
    };
  };

  /* 12. Garder la clé de l'ancien logement. */
  plans['Garder la clé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const levier = R(-70, -30, 140, 60, U('acier'), `rx="14" ${ct(3.5)}`) + R(-46, -8, 92, 16, INK, 'rx="8"') + `<g data-id="levier">${L('M0 0V-84', INK, 17) + L('M0 0V-84', U('acier'), 10) + C(0, -88, 18, RG, ct(3))}</g>` + T(-52, 56, 'ancien', { s: 19, f: '#fff' }) + T(52, 56, 'nouveau', { s: 19, f: '#fff' });
    const lot = [['L’ancien|modèle', k.modele - 0.2], ['Ses|consignes', k.modele + 1.1], ['Ses|limites', k.limites - 0.2]];
    return {
      html: G(tel ? 96 : 150, sol, K(0, 0, tel ? 0.72 : 0.92, vieille({})))
        + IN(tel ? 190 : 340, tel ? 330 : 270, k.cle - 0.2, `<g data-id="cle">${K(-40, 0, tel ? 1.2 : 1.35, cle())}</g>` + G(20, 70, pastille('la clé de l’ancien', AM, 21)), 'drop', { z: k.meubles - 0.5 })
        + IN(W / 2, tel ? 116 : 124, k.rollback - 0.2, terme('Rollback', 'revenir en arrière, en un seul geste', TQ, tel ? 420 : 460), 'stamp', { z: k.meubles - 0.4 })
        + IN(tel ? 350 : 680, tel ? 470 : 350, k.rollback, levier, 'rise', { z: k.meubles - 0.5 })
        + IN(tel ? 350 : 810, tel ? 280 : 250, k.essaye, ok(30) + G(tel ? 0 : 0, 58, pastille('essayé avant', VE, 22)), 'stamp', { z: k.meubles - 0.5 })
        + IN(W / 2, tel ? 116 : 112, k.meubles - 0.3, pastille('On revient avec tous ses meubles', VI, tel ? 23 : 27), 'pop', { z: k.jamais - 0.4 })
        + lot.map(([txt, a], i) => IN((tel ? 100 : 330) + i * (tel ? 140 : 190), tel ? 470 : sol, a, carton(tel ? 128 : 160, tel ? 110 : 130, txt), 'drop', { z: k.retrait - 0.4 })).join('')
        + IN(tel ? 240 : 520, tel ? 362 : 268, k.limites + 0.4, L(tel ? 'M-180 0H180' : 'M-250 0H250', '#f0d09c', 9) + C(0, 0, 14, '#f0d09c', ct(3)) + G(0, -44, pastille('tout le lot', AM, 22)), 'etire', { z: k.retrait - 0.4 })
        + IN(W / 2, tel ? 150 : 150, k.jamais - 0.3, pastille(tel ? 'Ancien modèle + nouvelles|consignes : jamais testé' : 'Ancien modèle + nouvelles consignes : jamais testé', RG, 24), 'stamp', { z: k.retrait - 0.3 })
        + IN(tel ? 340 : 660, tel ? 240 : 230, k.retrait - 0.1, calendrier('J', 'le retrait'), 'drop')
        + IN(tel ? 170 : 420, tel ? 390 : 300, k.retrait + 0.2, K(-40, 0, 1.2, cle(GRIS)) + `<g data-fx="stamp" data-a="${k.retrait + 1.2}">${G(10, 0, ko(34))}</g>`, 'pop')
        + IN(W / 2, tel ? 690 : 496, k.finis - 0.1, pastille('Finis plusieurs semaines avant', VE, 26), 'stamp'),
      tick(t, $) {
        const l = $('levier'); if (l) l.setAttribute('transform', `rotate(${n(38 - 76 * pr(t, k.geste, 0.45, E.back) + (t > k.essaye + 1.2 ? 0 : 0))})`);
        const c = $('cle'); if (c) c.setAttribute('transform', `rotate(${n(Math.sin(t * 2) * 4)})`);
      },
    };
  };

  /* 13. La réponse était juste, mais dite autrement. */
  plans['Fausse, ou dite autrement ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const note = copie(190, 170) + T(0, -44, 'Score', { s: 22, f: '#6a3c6a' });
    const fiches = (() => { const cols = tel ? 7 : 7, dx = tel ? 58 : 66, dy = tel ? 62 : 70; return many(14, (i) => { const x = W / 2 - ((cols - 1) * dx) / 2 + (i % cols) * dx, y = (tel ? 262 : 240) + Math.floor(i / cols) * dy; return IN(x, y, k.quatorze - 0.2 + i * 0.07, K(0, 0, 0.4, copie()) + `<g data-id="x${i}">${G(16, 20, ko(13))}</g><g data-id="v${i}" opacity="0">${G(16, 20, ok(13))}</g>`, 'pop', { z: k.final - 0.5 }); }); })();
    const barre = (v, nom, c) => { const h = (v - 70) * (tel ? 7 : 8); return R(-52, -h, 104, h, c, `rx="8" ${ct(3.5)}`) + T(0, -h - 14, String(v), { s: 46, w: 900, p: `stroke="${INK}" stroke-width="7" paint-order="stroke"` }) + G(0, 30, pastille(nom, INK, 21)); };
    return {
      html: IN(tel ? 240 : 220, tel ? 188 : 200, k.refait, note + `<g data-id="n92">${T(0, 30, '92', { s: 66, f: VE, w: 900 })}</g><g data-id="n84" opacity="0">${T(0, 30, '84', { s: 66, f: RG, w: 900 })}</g>`, 'pop', { z: k.quatorze - 0.5 })
        + IN(tel ? 240 : 620, tel ? 350 : 180, k.catastrophe - 0.1, pastille('Catastrophe ?', RG, 34, { tf: RG }), 'stamp', { z: k.quatorze - 0.5 })
        + qui(tel ? 150 : 190, sol, tel ? 150 : 180, k.lit - 0.6, 'albert', 'Albert', { z: k.final - 0.5 })
        + IN(tel ? 280 : 330, sol - 110, k.lit, `<g data-id="loupe">${loupe(36)}</g>`, 'pop', { z: k.quatorze })
        + IN(W / 2, tel ? 150 : 130, k.quatorze - 0.3, pastille('Dans 14 cas…', VI, 28), 'pop', { z: k.ecrit - 0.2 })
        + fiches
        + IN(tel ? 240 : 330, tel ? 150 : 128, k.ecrit - 0.1, pastille('Écrit : « 1 200 euros »', INK, 25), 'gauche', { z: k.final - 0.5 })
        + IN(tel ? 240 : 680, tel ? 410 : 128, k.signe - 0.5, pastille('Attendu : « 1 200 € »', AM, 25), 'droite', { z: k.final - 0.5 })
        + IN(tel ? 240 : 490, tel ? 480 : 396, k.juste - 0.1, pastille('La réponse était juste !', VE, 28), 'stamp', { z: k.corrige - 0.1 })
        + IN(tel ? 340 : 700, tel ? 552 : 396, k.corrige - 0.1, pastille(tel ? 'Il corrige|la notation' : 'Il corrige la notation,|et renote les deux', TQ, 22), 'pop', { z: k.final - 0.5 })
        + IN(tel ? 150 : 370, tel ? 556 : sol - 24, k.final - 0.2, barre(93, 'L’ancien', VI), 'leve')
        + IN(tel ? 330 : 590, tel ? 556 : sol - 24, k.final + 0.5, barre(91, 'Le nouveau', TQ), 'leve')
        + IN(W / 2, tel ? 130 : 122, k.deux - 0.2, terme('2 points', 'la vraie baisse, pas 8', VE, tel ? 340 : 380), 'stamp', { z: k.rates - 0.5 })
        + IN(W / 2, tel ? 130 : 122, k.rates - 0.3, terme('Lis 10 ou 20 ratés', 'avant de juger', RG, tel ? 420 : 440), 'stamp'),
      tick(t, $) {
        const q = t >= k.note + 1; $('n92') && ($('n92').style.opacity = q ? 0 : 1); $('n84') && ($('n84').style.opacity = q ? 1 : 0);
        const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(Math.sin((t - k.lit) * 3) * 50)} ${n(Math.cos((t - k.lit) * 2) * 24)})`);
        for (let i = 0; i < 14; i++) { const bon = t >= k.corrige + 0.4 + i * 0.07; $('x' + i) && ($('x' + i).style.opacity = bon ? 0 : 1); $('v' + i) && ($('v' + i).style.opacity = bon ? 1 : 0); }
      },
    };
  };

  /* 14. Deux changements d'un coup : l'élève et le prof. */
  plans['Deux changements d\'un coup'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cw = tel ? 120 : 160, ch = tel ? 84 : 76, gx = tel ? 268 : 460, gy = tel ? 300 : 270;
    const cell = (i, j) => [gx + i * (cw + 12), gy + j * (ch + 12)];
    const nb = (i, j, v, a, c = INK) => IN(...cell(i, j), a, carte(cw, ch, { nu: true, c, e: 4 }) + T(0, 17, String(v), { s: 46, f: c, w: 900 }), 'pop');
    const entete = tel
      ? IN(cell(0, 0)[0], gy - 70, k.copies, pastille('Ancien|modèle', VI, 20), 'pop') + IN(cell(1, 0)[0], gy - 70, k.copies, pastille('Nouveau|modèle', TQ, 20), 'pop') + IN(cell(0, 0)[0] - cw / 2 - 58, cell(0, 0)[1], k.copies, pastille('Ancien|prof', GRIS, 19), 'gauche') + IN(cell(0, 1)[0] - cw / 2 - 58, cell(0, 1)[1], k.meme - 0.3, pastille('Nouveau|prof', RG, 19), 'gauche')
      : IN(cell(0, 0)[0], gy - 66, k.copies, pastille('Ancien modèle', VI, 20), 'pop') + IN(cell(1, 0)[0], gy - 66, k.copies, pastille('Nouveau modèle', TQ, 19), 'pop') + IN(cell(0, 0)[0] - cw / 2 - 84, cell(0, 0)[1], k.copies, pastille('Ancien prof', GRIS, 21), 'gauche') + IN(cell(0, 1)[0] - cw / 2 - 90, cell(0, 1)[1], k.meme - 0.3, pastille('Nouveau prof', RG, 21), 'gauche');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.copies - 0.4}">${qui(tel ? 120 : 270, sol, tel ? 190 : 216, k.juge - 0.4, 'juge', 'Le prof')}${qui(tel ? 360 : 680, sol, tel ? 150 : 176, 0.2 + k.juge - 0.4, 'robot', 'L’élève')}</g>`
        + IN(W / 2, tel ? 130 : 130, k.juge, pastille(tel ? 'Et si le juge change|le même mois ?' : 'Et si celui qui note change le même mois ?', VI, 26), 'pop', { z: k.note - 0.2 })
        + IN(W / 2, tel ? 190 : 180, k.note - 0.1, carte(tel ? 340 : 380, 130) + T(0, -22, 'La note descend', { s: 22, f: '#6a3c6a' }) + T(0, 36, '88 → 83', { s: 58, f: RG, w: 900 }), 'stamp', { z: k.copies - 0.4 })
        + IN(W / 2, tel ? 690 : 500, k.faute - 0.1, pastille('La faute à qui ?', AM, 30), 'pop', { z: k.eleve - 0.2 })
        + IN(W / 2, tel ? 690 : 500, k.eleve - 0.1, pastille(tel ? 'L’élève ET le prof|ont changé' : 'Élève et prof changés en même temps', RG, 27), 'stamp', { z: k.copies - 0.4 })
        + IN(W / 2, tel ? 100 : 100, k.copies - 0.2, pastille('Heureusement, tu avais gardé les copies', VE, tel ? 20 : 24), 'pop', { z: k.meme - 0.2 })
        + IN(W / 2, tel ? 100 : 100, k.meme - 0.1, pastille('Les deux élèves, notés par le même prof', TQ, tel ? 20 : 24), 'pop', { z: k.regle - 0.4 })
        + entete
        + nb(0, 0, 88, k.copies) + nb(1, 0, 90, k.meilleur - 0.5) + nb(0, 1, 81, k.meme) + nb(1, 1, 83, k.copies + 0.3)
        + IN(cell(0, 1)[0] + (cw + 12) / 2, cell(0, 1)[1] + ch / 2 + 36, k.meilleur, pastille('Le nouveau : + 2 points', VE, 22), 'stamp', { z: k.severe - 0.2 })
        + IN(cell(0, 1)[0] + (cw + 12) / 2, cell(0, 1)[1] + ch / 2 + 36, k.severe - 0.1, pastille('Le prof est plus sévère', RG, 22), 'stamp', { z: k.regle - 0.4 })
        + IN(W / 2, tel ? 116 : 124, k.regle - 0.3, terme('D’abord le juge', 'ensuite le modèle', TQ, tel ? 380 : 420), 'stamp')
        + IN(W / 2, tel ? 590 : 480, k.jamais - 0.1, pastille('Jamais les deux', RG, 32, { tf: RG }), 'stamp'),
    };
  };

  /* 15. Quatre décisions : quatre chemins. */
  plans['Quatre décisions'] = ({ k, W, H, tel }) => {
    const voies = [[k.choisir, k.reste, 'Actif, rien de neuf', 'Rester', 'et noter la date', VE], [k.trop - 0.5, k.retouche, 'Parle trop, trop d’outils', 'Retoucher', 'un mot à la fois', BL], [k.cout - 0.6, k.baseline - 0.4, 'Coût, longueur ont bougé', 'Baseline', 'refaire la référence', AM], [k.grave - 0.2, k.reporte - 0.2, 'Un point grave échoue', 'Reporter', 'avec une date', RG]];
    const y = (i) => (tel ? 196 + i * 118 : 190 + i * 82), lx = tel ? 240 : 270, dx = tel ? 240 : 680;
    return {
      html: IN(W / 2, tel ? 96 : 96, k.choisir - 0.3, pastille('Service par service, il reste à choisir', VI, tel ? 21 : 26), 'pop', { z: k.baseline - 0.5 })
        + voies.map(([a, b, cond, quoi, sous, c], i) => tel
          ? IN(240, y(i) - 20, a, pastille(cond, INK, 20, { l: 390 }), 'gauche') + IN(240, y(i) + 34, b, carte(420, 56, { c, e: 5, nu: true }) + T(-190, 10, quoi, { s: 28, f: c, a: 'start', w: 900 }) + T(190, 8, sous, { s: 19, f: '#6a3c6a', a: 'end', max: 210 }), 'droite')
          : IN(lx, y(i), a, pastille(cond, INK, 23, { l: 390 }), 'gauche') + IN(0, 0, b - 0.2, L(`M${lx + 200} ${y(i)}H${dx - 196}m-16-10l16 10-16 10`, c, 6), 'fade') + IN(dx, y(i), b, carte(370, 66, { c, e: 5, nu: true }) + T(-168, 11, quoi, { s: 30, f: c, a: 'start', w: 900 }) + T(168, 9, sous, { s: 19, f: '#6a3c6a', a: 'end', max: 190 }), 'droite')).join('')
        + IN(W / 2, tel ? 96 : 96, k.baseline - 0.4, terme('Baseline', 'ta référence de coût et de longueur', AM, tel ? 420 : 440), 'stamp', { z: k.grave - 0.5 })
        + IN(tel ? 380 : 880, tel ? 500 : 354, k.alertes, K(0, 0, 0.8, F('M-34 30C-20 20-30-26 0-30C30-26 20 20 34 30z', U('or'), ct(3.5)) + C(0, 40, 8, U('or'), ct(3))) + G(tel ? -60 : -90, tel ? 58 : 60, pastille('sinon, vieilles alertes', RG, 19)), 'pop', { z: k.grave - 0.3 })
        + IN(W / 2, tel ? 96 : 96, k.retrait - 0.2, pastille(tel ? 'Retrait annoncé : rester|n’est plus un choix' : 'Retrait annoncé : rester n’est plus un choix', RG, 27), 'stamp')
        + IN(tel ? 120 : 680, y(0) + (tel ? 34 : 0), k.retrait, L(`M${tel ? -96 : -180} 0H${tel ? 336 : 180}`, RG, 9), 'etire') + IN(tel ? 450 : 870, y(0) + (tel ? 34 : 0), k.retrait + 0.4, ko(24), 'stamp'),
    };
  };

  /* 16. Changer de ville. */
  plans['Changer aussi de ville'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const immeuble = (x, h, c, lit) => R(x - 34, -h, 68, h, c, ct(3)) + F(`M${x - 40} ${-h}h80l-10-16h-60z`, '#3a2c5c', ct(2.5)) + many(Math.floor((h - 20) / 30), (j) => [-16, 10].map((a, i) => R(x + a - 2, -h + 14 + j * 30, 14, 18, lit === j * 2 + i ? U('feu') : '#3a2c58', ct(2))).join(''));
    const ville1 = immeuble(-40, 150, U('mur'), 3) + immeuble(34, 118, U('mur'), 99);
    const ville2 = immeuble(-78, 170, U('bois'), 5) + immeuble(-4, 214, U('toit'), 2) + immeuble(72, 140, U('carton'), 99);
    return {
      html: G(tel ? 112 : 190, sol, K(0, 0, tel ? 0.9 : 1, ville1)) + IN(tel ? 112 : 190, sol + 38, 0.1, pastille('Anthropic', VI, 21), 'pop')
        + IN(tel ? 350 : 770, sol, k.ville - 0.3, K(0, 0, tel ? 0.9 : 1, ville2), 'rise') + IN(tel ? 350 : 770, sol + 38, k.ville, pastille('Une autre plateforme', RG, 21), 'pop')
        + IN(W / 2, tel ? 110 : 106, 0.2, pastille(tel ? 'Changer de modèle,|c’est changer d’appartement' : 'Changer de modèle : changer d’appartement', VI, 25), 'pop', { z: k.ville - 0.4 })
        + IN(W / 2, tel ? 116 : 120, k.ville - 0.2, terme('Changer de ville', 'changer de plateforme', RG, tel ? 420 : 430), 'stamp', { z: k.deux - 0.4 })
        + IN(W / 2, tel ? 240 : 224, k.nom - 0.1, pastille('Le nom s’écrit autrement', BL, 24, { l: 360 }), 'droite', { z: k.deux - 0.3 })
        + IN(W / 2, tel ? 310 : 292, k.fonctions - 0.1, pastille('Des fonctions manquent', AM, 24, { l: 360 }), 'droite', { z: k.deux - 0.3 })
        + IN(W / 2, tel ? 380 : 360, k.erreurs - 0.1, pastille('Les erreurs changent de forme', RG, 23, { l: 360 }), 'droite', { z: k.deux - 0.3 })
        + IN(W / 2, tel ? 150 : 140, k.deux - 0.2, pastille('Les deux ? L’un après l’autre', VE, 28), 'stamp')
        + IN(tel ? 150 : 390, tel ? 300 : 270, k.deux + 0.3, C(0, 0, 40, VI, ct(4)) + T(0, 15, '1', { s: 44 }) + G(0, 72, pastille('le modèle', VI, 21)), 'pop')
        + DRAW(tel ? 'M202 300H278m-18-14l18 14-18 14' : 'M452 270H508m-18-14l18 14-18 14', '#fff3dc', 8, k.deux + 0.8, 0.5)
        + IN(tel ? 330 : 570, tel ? 300 : 270, k.deux + 1.2, C(0, 0, 40, RG, ct(4)) + T(0, 15, '2', { s: 44 }) + G(0, 72, pastille('la ville', RG, 21)), 'pop')
        + IN(W / 2, tel ? 470 : 420, k.casse - 0.2, pastille(tel ? 'Sinon, quand ça casse,|lequel accuser ?' : 'Sinon, quand ça casse, lequel accuser ?', INK, 24), 'stamp'),
    };
  };

  /* 17. Le défi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, t1 = items[0].a - 0.5;
    const ry = (i) => (tel ? 236 + i * 96 : 226 + i * 82), rw = tel ? 444 : 640;
    const ticket = (it, i) => IN(W / 2, ry(i), it.a, carte(rw, 68, { nu: true }) + C(-rw / 2 + 38, 0, 22, [VI, BL, AM][i], ct(3)) + T(-rw / 2 + 38, 9, String(i + 1), { s: 26 }) + T(6, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 20 : 25, f: INK, max: rw - 156 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 36, ry(i), it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 36, ry(i), it.mal, ko(24), 'stamp') : '');
    return {
      html: IN(W / 2, tel ? 130 : 130, k.toi, pastille('À toi !', AM, 40), 'stamp', { z: k.quarante - 0.3 }) + `<g data-fx="fade" data-a="0" data-z="${t1}">${IN(tel ? 124 : 250, tel ? 220 : 220, k.quarante - 0.2, K(0, 0, tel ? 1.1 : 1.3, calendrier('40', 'jours')), 'drop')}`
        + IN(tel ? 340 : 700, tel ? 190 : 276, k.coupees - 0.2, pastille(tel ? 'Réponses|coupées' : 'Des réponses coupées', RG, 26), 'droite') + IN(tel ? 340 : 700, tel ? 290 : 350, k.coupees + 1.2, pastille('Le coût monte', AM, 26), 'droite')
        + qui(tel ? 240 : 440, sol, tel ? 190 : 200, k.directeur - 0.3, 'expert', 'Le directeur') + IN(tel ? 280 : 470, sol - (tel ? 224 : 232), k.directeur + 0.2, bulle('Attendons la prochaine !', tel ? 'd' : 'g', 22, RG), 'pop') + '</g>'
        + IN(W / 2, tel ? 120 : 118, t1, carte(tel ? 430 : 620, 84, { c: INK, f: '#221844' }) + T(0, 9, tel ? 'Que faire ?' : 'Retrait dans 40 jours. Que faire ?', { s: tel ? 32 : 30, max: tel ? 400 : 590 }), 'pop')
        + `<g data-fx="fade" data-a="${t1}" data-z="${k.attendre - 0.4}">${items.map(ticket).join('')}</g>`
        + IN(tel ? 240 : 260, tel ? 300 : 300, k.attendre - 0.2, K(0, 0, 1.2, calendrier('0', 'réponse', GRIS)) + G(0, 100, pastille(tel ? 'Dans 40 jours,|plus rien ne répond' : 'Dans 40 jours, plus rien ne répond', RG, 22)), 'pop', { z: k.reecrire - 0.3 })
        + IN(tel ? 240 : 700, tel ? 520 : 300, k.date - 0.4, K(0, 0, 1.2, calendrier('?', 'date', GRIS)) + G(0, 100, pastille('La prochaine n’a pas de date', AM, 22)), 'pop', { z: k.reecrire - 0.3 })
        + IN(W / 2, tel ? 300 : 270, k.reecrire - 0.1, carte(tel ? 400 : 440, 130) + [0, 1, 2].map((i) => R(-170, -44 + i * 24, tel ? 330 : 340 - i * 40, 9, '#a58ac0', 'rx="4"')).join('') + L('M120-64v128', RG, 7, 'stroke-dasharray="12 9"') + F('M122-46l34-18v36z', RG) + G(120, -84, pastille('la limite', RG, 20)), 'rise')
        + IN(W / 2, tel ? 470 : 420, k.limite - 0.2, pastille(tel ? 'Réponse coupée :|une limite trop courte,|pas une consigne' : 'Réponse coupée : une limite trop courte, pas une consigne', VE, 25), 'stamp'),
    };
  };

  /* 18. À retenir : la maison arrive à l'aube. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cartes3 = [[k.inventaire, 'L’inventaire', VI, G(0, 24, carton(110, 90, ''))], [k.essaie, 'Un seul|changement', TQ, K(0, 24, 0.86, neuve({ ballons: false }))], [k.cle, 'La clé|de l’ancien', AM, K(-40, -26, 0.9, cle())]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.4}"><g data-id="arrive">${K(0, 0, tel ? 1.15 : 1.3, neuve())}</g>${IN(tel ? 400 : 760, tel ? 470 : 250, k.quinze, K(-40, 0, 0.9, cle()) + G(0, 60, pastille(tel ? 'encore|15 jours' : 'encore 15 jours', AM, 22)), 'pop')}`
        + IN(tel ? 240 : 220, tel ? 150 : 150, k.semaines, pastille(tel ? 'Trois semaines plus tard' : 'Trois semaines plus tard', VI, 25), 'pop') + IN(tel ? 240 : 230, tel ? 226 : 240, k.personne - 0.1, pastille(tel ? 'Personne ne s’est|aperçu de rien' : 'Personne ne s’est|aperçu de rien', VE, 24), 'stamp')
        + IN(W / 2, tel ? 690 : 496, k.reussi - 0.2, pastille('Un déménagement réussi', VE, 30, { tf: VE }), 'stamp') + qui(tel ? 90 : 300, sol, tel ? 150 : 176, k.personne - 0.4, 'albert', '') + '</g>'
        + IN(W / 2, tel ? 108 : 112, k.retiens - 0.2, terme('La règle', 'à retenir', AM, 300), 'stamp')
        + cartes3.map(([a, txt, c, ico], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 240 + i * 150 : 320, w = tel ? 400 : 256, h = tel ? 128 : 220; return IN(x, y, a - 0.2, carte(w, h, { c, e: 5 }) + G(tel ? -130 : 0, tel ? 36 : -6, ico) + T(tel ? 56 : 0, tel ? (txt.includes('|') ? -4 : 12) : 62, txt, { s: tel ? 28 : 28, f: INK, max: tel ? 250 : w - 24 }) + C(-w / 2 + 28, -h / 2 + 28, 18, c, ct(3)) + T(-w / 2 + 28, -h / 2 + 35, String(i + 1), { s: 20 }), 'rise'); }).join(''),
      tick(t, $) { const m = $('arrive'); if (m) { const p = pr(t, k.semaines - 0.3, 3.2, E.out); m.setAttribute('transform', `translate(${n(lerp(W + 40, tel ? 270 : 530, p))} ${n(lerp(sol - 190, sol, p) + Math.sin(t * 1.6) * 5 * (1 - p))})`); } },
    };
  };

  /* Un titre trop long, coupé en deux à l'espace le plus proche du milieu. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  /* 19. Trois destinations pour aller plus loin, cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 120 : 100, 0.1, pastille('Pour aller plus loin', AM, 34), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 26; return IN(W / 2, (tel ? 250 : 198) + i * (tel ? 128 : 94), x.a, `<a href="#/m/${x.vers}">${carte(w, tel ? 108 : 78, { c: [VI, TQ, RG][i], e: 5, nu: true })}${C(-w / 2 + 34, 0, 20, [VI, TQ, RG][i], ct(3))}${T(-w / 2 + 34, 8, '›', { s: 30 })}${T(22, tel ? -24 : -8, x.quoi, { s: 19, w: 600, f: '#6a3c6a', max: w - 90 })}${T(22, deux ? 6 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, f: INK, max: w - 90 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* Un voile en haut, pour que les titres des chapitres restent lisibles sur le ciel clair. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="fm-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#150d34" stop-opacity=".85"/><stop offset="1" stop-color="#150d34" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="64" fill="url(#fm-voile)"/>` });
  /* D'un plan à l'autre, la caméra avance sur le pont : la scène sort à gauche, la suivante arrive. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films['migration-modele'] = { defs, fond, dessus, plans, passage, dur: 1 };
})();
