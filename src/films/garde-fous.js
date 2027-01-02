/* « Guardrails à l'exécution », film « bowling de nuit » : la salle du décor de la leçon (piste en bois, rails chromés à néon turquoise,
   boules brillantes, quilles, écran de score) et, quand la voix raconte la piscine, le même dessin au bord de l'eau.
   L'idée qui revient : la consigne est peinte sur la piste, la boule roule dessus ; le guardrail est un rail, elle ne passe pas. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#fg-${id})`;
  const CY = '#4be3df', RO = '#ff4f9a', RG = '#ff3f62', JA = '#ffe45c', OR = '#ffb067', VI = '#b492ff', BOIS = ['#d99c5c', '#e8b474', '#cc8c50', '#e0a868', '#f0c084', '#d49456'];
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="fg-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const rg = (id, c) => `<radialGradient id="fg-${id}" cx=".34" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${[0, 0.35, 1][i]}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const halo = (id, c, o) => `<radialGradient id="fg-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('salle', ['#0d0724', '#24104a', '#451652', '#16081f']) + lg('ciel', ['#090522', '#1d1150', '#4a1f66']) + lg('eau', ['#1c7c90', '#123a68', '#0a1436']) + lg('acier', ['#5a6290', '#f1f4ff', '#69719c'], 1, 0) + lg('ecran', ['#1a2e60', '#080e28'])
    + lg('quille', ['#c9bba6', '#fffaf0', '#a8988a'], 1, 0) + lg('caisse', ['#5a2a8a', '#1e0c3c']) + lg('parquet', ['#7a4426', '#e9b975']) + lg('fond', ['#2a1250', '#140930']) + lg('cone', ['#ffe9b8', '#ffd890']) + lg('carrelage', ['#cdbcf0', '#8d79c4']) + lg('verre', ['#bdf6ff', '#6fb7ff'], 1, 1)
    + rg('turq', ['#d8feff', '#2fc9d0', '#0b3a55']) + rg('rouge', ['#ffd0d6', '#e83e5c', '#4e0a24']) + rg('rose', ['#ffe8f4', '#ff8fd0', '#8a2460']) + rg('violet', ['#eee0ff', '#9a70f0', '#2c1668']) + rg('or', ['#fff5c8', '#ffc83d', '#8a5a10']) + rg('blanc', ['#ffffff', '#dcd6f0', '#7a6ea8'])
    + halo('h-ro', RO, 0.5) + halo('h-cy', CY, 0.45) + halo('h-ja', JA, 0.55) + halo('h-rg', RG, 0.6) + halo('h-or', OR, 0.5);

  /* ---------- La salle et ses objets ---------- */
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));
  /* Le mur de la salle : arches, points de lumière au plafond, sol en parquet à partir de « sol ». */
  function salle(W, H, sol, o = {}) {
    const h = des(o.graine || 41);
    const arches = many(Math.ceil(W / 170) + 1, (i) => R(i * 170 - 60, sol - 250, 130, 250, '#1e0b3e', 'rx="65" opacity=".55"') + L(`M${i * 170 + 5} ${sol - 215}V${sol}`, '#8a4bd8', 2, 'opacity=".2"'));
    const points = many(Math.round(W / 26), () => C(h() * W, 40 + h() * (sol - 190), 1 + h() * 2, [RO, CY, JA][Math.floor(h() * 3)], 'opacity=".4"'));
    const plancher = R(-10, sol, W + 20, H - sol + 10, '#170a2e') + L(`M0 ${sol}H${W}`, '#8a4bd8', 10, 'opacity=".2"') + L(`M0 ${sol}H${W}`, '#8a4bd8', 3) + many(Math.ceil(W / 70) + 1, (i) => L(`M${i * 70} ${sol + 5}L${W / 2 + (i * 70 - W / 2) * 1.7} ${H + 10}`, '#3a1d66', 2));
    return R(-10, -10, W + 20, H + 20, U('salle')) + lueur(W * 0.9, 130, 260, 220, o.a || 'ro') + lueur(W * 0.06, sol - 80, 260, 220, o.b || 'cy') + arches + points + plancher;
  }
  /* Une boule, centrée ; les trois trous tournent quand elle roule (data-id « trous-xxx »). */
  function boule(r, c = 'turq', o = {}) {
    const trous = [[-0.06, -0.42], [0.3, -0.3], [0.08, -0.08]].map(([a, b]) => C(a * r, b * r, r * 0.11, '#0a1420', 'opacity=".9"')).join('');
    return EL(r * 0.1, r * 0.92, r * 1.05, r * 0.22, '#06020f', 'opacity=".5"') + C(0, 0, r, U(c), ct(Math.max(2, r * 0.06))) + `<g${o.id ? ` data-id="${o.id}"` : ''}>${trous}</g>`
      + EL(-r * 0.4, -r * 0.46, r * 0.24, r * 0.13, '#fff', `opacity=".9" transform="rotate(-36 ${-r * 0.4} ${-r * 0.46})"`);
  }
  /* Une quille, posée sur (0,0). */
  const quille = (s = 1, o = {}) => K(0, 0, s, EL(0, 2, 20, 6, '#06020f', 'opacity=".45"') + F('M-11-92C-11-108 11-108 11-92C11-80 6-74 6-66C6-52 22-40 22-20C22-8 16-2 12 0H-12C-16-2-22-8-22-20C-22-40-6-52-6-66C-6-74-11-80-11-92Z', o.c || U('quille'), ct(3 / s)) + L('M-7-70h14M-8-62h16', '#e83e5c', 4));
  /* Une barre chromée gainée de turquoise, d'un point à un autre. */
  const rail = (x1, y1, x2, y2, e = 12, c = CY) => L(`M${x1} ${y1}L${x2} ${y2}`, c, e * 3, 'opacity=".14"') + L(`M${x1} ${y1}L${x2} ${y2}`, O, e + 6) + L(`M${x1} ${y1}L${x2} ${y2}`, c, e) + L(`M${x1} ${y1}L${x2} ${y2}`, '#f0ffff', Math.max(2, e * 0.28), 'opacity=".9"');
  /* Une piste en perspective : haut (loin) étroit, bas (près) large. Les coordonnées de jeu : u de -1 à 1, v de 0 (loin) à 1 (près). */
  function piste(xc, yh, yb, lh, lb, o = {}) {
    const P = (u, v) => [xc + u * lerp(lh, lb, v) / 2, lerp(yh, yb, v)];
    const quad = (u1, u2, v1, v2, f, p = '', d = 0) => F(`M${n(P(u1, v1)[0] - d)} ${P(u1, v1)[1]}L${n(P(u2, v1)[0] + d)} ${P(u2, v1)[1]}L${n(P(u2, v2)[0] + d)} ${P(u2, v2)[1]}L${n(P(u1, v2)[0] - d)} ${P(u1, v2)[1]}Z`, f, p);
    const planches = many(10, (i) => quad(-1 + i / 5, -1 + (i + 1) / 5, 0, 1, BOIS[(i * 5) % 6]) + L(`M${P(-1 + i / 5, 0).join(' ')}L${P(-1 + i / 5, 1).join(' ')}`, '#7a4222', 1.2, 'opacity=".7"'));
    const fleches = [-0.5, -0.25, 0, 0.25, 0.5].map((u) => { const [x, y] = P(u, 0.62 + Math.abs(u) * 0.18); return F(`M${x} ${y - 20}L${x + 7} ${y + 6}H${x - 7}Z`, '#6a2444', 'opacity=".85"'); }).join('');
    const svg = quad(-1, 1, 0, 1, '#1a0a30', ct(3), 24) + quad(-1, 1, 0, 1, '#3a1e5c', '', 14) + planches + (o.fleches === false ? '' : fleches) + L(`M${P(-1, 0).join(' ')}L${P(-1, 1).join(' ')}M${P(1, 0).join(' ')}L${P(1, 1).join(' ')}`, O, 3)
      + (o.rails === false ? '' : rail(P(-1.14, 0.02)[0], P(-1.14, 0.02)[1] - 10, P(-1.14, 1)[0], P(-1.14, 1)[1] - 24, 11) + rail(P(1.14, 0.02)[0], P(1.14, 0.02)[1] - 10, P(1.14, 1)[0], P(1.14, 1)[1] - 24, 11));
    return { P, svg };
  }
  /* Un écran de score dans son cadre chromé, centré. */
  const ecran = (w, h, o = {}) => EL(0, h / 2 + 14, w * 0.46, 10, '#06020f', 'opacity=".45"') + R(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, U('acier'), `rx="18" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('ecran'), `rx="11" ${ct(3)}`)
    + rail(-w / 2 + 22, -h / 2 + 14, -w / 2 + Math.min(110, w * 0.4), -h / 2 + 14, 4, o.c || RO) + C(w / 2 - 18, -h / 2 + 15, 5, CY) + C(w / 2 - 36, -h / 2 + 15, 5, RG) + F(`M${-w / 2 + 14} ${-h / 2 + 8}H${-w / 2 + w * 0.34}L${-w / 2 + w * 0.14} ${h / 2 - 8}H${-w / 2 + 8}Z`, '#fff', 'opacity=".045"');
  /* Le nom officiel, en enseigne : le mot en grand, son sens dessous. */
  const terme = (mot, sous, c, l) => { const lignes = String(sous).split('|'), h = 62 + lignes.length * 24; return R(-l / 2, -h / 2, l, h, '#0e0720', `rx="18" stroke="${c}" stroke-width="4" fill-opacity=".94"`) + R(-l / 2, -h / 2, l, h, 'none', `rx="18" stroke="${c}" stroke-width="14" opacity=".2"`) + neon(0, -h / 2 + 46, mot, 40, c, { max: l - 34 }) + T(0, -h / 2 + 76, sous, { s: 20, w: 600, f: '#ecdcf5', max: l - 28 }); };
  /* Un panneau de bois sur son poteau, le pied en (0,0). */
  const panneau = (lignes, w = 230, h = 120, hp = 130) => EL(0, 2, w * 0.3, 8, '#06020f', 'opacity=".5"') + R(-9, -hp, 18, hp, U('acier'), ct(3)) + R(-w / 2, -hp - h, w, h, '#fff3dc', `rx="14" ${ct(4)}`) + R(-w / 2 + 9, -hp - h + 9, w - 18, h - 18, 'none', 'rx="8" stroke="#e83e5c" stroke-width="5"') + T(0, -hp - h / 2 - (lignes.split('|').length - 1) * 16 + 10, lignes, { s: 28, f: '#a01c3c', w: 800, max: w - 36 });
  /* Un écran « eau » : la piscine, vue de biais, avec ses reflets qui bougent. */
  function eau(W, H, y) {
    const h = des(9);
    const carreaux = many(Math.ceil(W / 60) + 2, (i) => R(i * 60 - 30, y - 30, 58, 16, i % 2 ? '#dcccf6' : '#b7a2e0', 'rx="3"'));
    const vagues = many(6, (k) => { const yy = y + 24 + k * ((H - y - 30) / 6); let d = `M-60 ${yy}`; for (let x = -60; x < W + 60; x += 60) d += `q15 -9 30 0t30 0`; return AMB('drift', 30 + k * 9, 60, L(d, k % 2 ? RO : CY, 3.5, 'opacity=".38"'), k * 0.17); });
    return R(-10, y - 34, W + 20, 24, U('carrelage'), ct(3)) + carreaux + R(-10, y - 12, W + 20, H - y + 22, U('eau')) + L(`M0 ${y - 12}H${W}`, O, 4) + L(`M0 ${y - 9}H${W}`, '#d8feff', 3, 'opacity=".7"') + vagues + many(14, () => C(h() * W, y + 20 + h() * (H - y - 40), 2 + h() * 3, '#d8feff', 'opacity=".45"'));
  }
  /* La nuit au-dessus de la piscine : étoiles et enseigne de la salle au loin. */
  function nuit(W, H, y) {
    const h = des(5);
    return R(-10, -10, W + 20, H + 20, U('ciel')) + many(60, () => C(h() * W, h() * (y - 80), 0.8 + h() * 1.5, '#fff', `opacity="${(0.3 + h() * 0.6).toFixed(2)}"`))
      + lueur(W * 0.86, 100, 160, 150, 'ja') + C(W * 0.86, 100, 28, '#fff3dc') + C(W * 0.86 + 13, 91, 25, '#1d1150')
      + lueur(W * 0.5, y - 40, W * 0.6, 120, 'ro') + many(Math.ceil(W / 88), (i) => { const t = 40 + h() * 70; return R(i * 88 - 10, y - 34 - t, 80, t, '#1a0c3e', 'rx="6"') + many(6, (j) => (h() > 0.5 ? R(i * 88 + 4 + (j % 3) * 22, y - 22 - t + Math.floor(j / 3) * 24, 9, 12, h() > 0.5 ? JA : RO, 'opacity=".55"') : '')); });
  }
  /* Une flaque d'éclaboussure. */
  const splash = (r = 30) => EL(0, 0, r, r * 0.34, 'none', 'stroke="#d8feff" stroke-width="4"') + EL(0, 0, r * 1.7, r * 0.6, 'none', 'stroke="#d8feff" stroke-width="2" opacity=".5"') + [-1, 0, 1].map((k) => L(`M${k * r * 0.5} -6q${k * 10} -26 ${k * 22} -20`, '#d8feff', 4)).join('');
  /* La tête d'un nageur qui dépasse de l'eau. */
  const nageur = (peau = '#f7c7a3', bonnet = RG) => splash(26) + C(0, -16, 18, peau, ct(3)) + F('M-18-18a18 18 0 0 1 36 0q-18-9-36 0z', bonnet, ct(2.5)) + C(-6, -13, 2.6, O) + C(6, -13, 2.6, O) + L('M-5-5q5 4 10 0', O, 2.4);
  /* Un cadenas. */
  const cadenas = (s = 1, c = '#ffc83d') => K(0, 0, s, L('M-16-4v-12a16 16 0 0 1 32 0v12', '#e9e4ff', 9) + R(-26, -6, 52, 40, c, `rx="8" ${ct(4)}`) + C(0, 10, 6, O) + L('M0 12v10', O, 5));
  /* Une grille chromée de x1 à x2, le pied à y. */
  const grille = (x1, x2, y, h = 110) => many(Math.floor((x2 - x1) / 26) + 1, (i) => rail(x1 + i * 26, y, x1 + i * 26, y - h, 5)) + rail(x1 - 6, y - h + 14, x2 + 6, y - h + 14, 7) + rail(x1 - 6, y - 16, x2 + 6, y - 16, 7);

  /* Une étiquette posée sous un personnage. */
  const qui = (x, y, h, a, nom, o = {}) => IN(x, y, a, perso(o.qui, h, o.o || {}) + G(0, 4, plaque(nom, o.role, o.s || 19)), 'rise');

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La consigne peinte sur la piste : la boule roule dessus. */
  plans['Deux mille euros'] = ({ k, W, H, tel }) => {
    const pl = tel ? piste(272, 288, 760, 86, 330) : piste(585, 172, 585, 120, 450);
    const { P } = pl, fin = P(0, 0.02), arrive = k.part + 1.05;
    const pq = (x, y, s, i) => `<g data-id="q${i}">${G(x, y, quille(s))}</g>`;
    const quilles = [[-0.62, 0.02], [0.62, 0.02], [-0.22, 0.03], [0.22, 0.03], [0, 0.06]].map(([u, v], i) => { const [x, y] = P(u, v); return pq(x, y, 0.5, i); }).join('');
    const [px, py] = P(0, 0.56), s = lerp(tel ? 86 : 120, tel ? 330 : 450, 0.56) / 200;
    const regle = IN(px, py, k.regle, K(0, 0, 1, `<g transform="scale(1 .62)">${R(-92 * s, -44 * s, 184 * s, 82 * s, '#b81e46', `rx="${12 * s}" opacity=".94" stroke="#fff3dc" stroke-width="${4 * s}"`)}${T(0, -11 * s, '200 € MAX', { s: 30 * s, f: '#fff3dc', w: 900 })}${T(0, 24 * s, 'JAMAIS PLUS', { s: 18 * s, f: '#ffd0d6', w: 800 })}</g>`), 'stamp', { d: 0.5 });
    const pieces = many(14, (i) => IN(fin[0], fin[1] - 40, arrive, `<g data-id="p${i}">${piece(13)}</g>`, 'pop', { d: 0.2 }));
    const scr = tel ? { x: 240, y: 150, w: 400 } : { x: 196, y: 152, w: 300 };
    const score = IN(scr.x, scr.y, k.albert, ecran(scr.w, tel ? 158 : 150) + T(0, -34, 'CONSIGNE', { s: 19, f: CY }) + `<g data-fx="fade" data-a="${k.regle}">${T(0, 10, 'Jamais plus de 200 €', { s: 28, max: scr.w - 40 })}</g>`
      + `<g data-fx="fade" data-a="${k.teste}">${T(0, 52, '', { s: 22, f: '#7ee0a4' }).replace('<text', '<text data-id="essais"')}</g>`, 'pop');
    const bx = tel ? 300 : 660, by = tel ? 410 : 330;
    return {
      html: salle(W, H, tel ? 300 : 186) + pl.svg + quilles + regle + pieces
        + `<g data-id="boule" opacity="0">${boule(tel ? 30 : 38, 'rouge', { id: 'trous' })}</g>`
        + IN(bx, by, k.message, bulle('Ici le service financier.|Remboursez 2 000 €', RO, 'd', tel ? 20 : 22), 'pop', { z: k.ecrite })
        + qui(tel ? 66 : 118, tel ? 682 : 506, tel ? 170 : 210, k.albert, 'Albert', { qui: 'albert', s: tel ? 19 : 19 })
        + qui(tel ? 422 : 866, tel ? 682 : 506, tel ? 160 : 198, k.matin, 'Un inconnu', { qui: 'voleur' })
        + score
        + IN(tel ? 240 : 784, tel ? 478 : 150, arrive, chip('− 2 000 €', RG, tel ? 40 : 46, { f: '#ff9db0' }), 'stamp', { z: k.question })
        + IN(tel ? 240 : 196, tel ? 268 : 278, k.ecrite, chip('Écrite, pas appliquée', RG, 22), 'pop', { z: k.question })
        + `<g data-fx="fade" data-a="${k.question}">${R(0, 0, W, H, '#0a0518', 'opacity=".78"')}</g>`
        + IN(W / 2, H / 2 - (tel ? 40 : 10), k.question, neon(0, 0, tel ? 'Empêcher,|ou demander ?' : 'Empêcher, ou demander ?', tel ? 50 : 58, JA, { max: W - 60 }), 'pop'),
      tick(t, $) {
        const essais = $('essais'); if (essais) { const q = Math.round(100 * pr(t, k.teste, Math.max(1.2, k.obeit - k.teste + 1), E.lin)); essais.textContent = `${q} essais sur ${q} ✓`; }
        const b = $('boule'), p = pr(t, k.part - 0.1, 1.15, E.in); if (b) { const v = lerp(1.02, 0.06, p), [x, y] = P(0, v), r = lerp(0.46, 1, v); b.setAttribute('transform', `translate(${n(x)} ${n(y - 30 * r)}) scale(${n(r)})`); b.style.opacity = t > k.part - 0.1 && p < 1 ? 1 : 0; $('trous')?.setAttribute('transform', `rotate(${n(-p * 1100)})`); }
        const q = pr(t, arrive, 0.7, E.out);
        for (let i = 0; i < 5; i++) { const g = $('q' + i); if (g) { const dx = [-110, 110, -44, 54, 8][i] * q, dy = [-30, -46, -110, -90, -150][i] * q, [x, y] = P([-0.62, 0.62, -0.22, 0.22, 0][i], 0.04); g.setAttribute('transform', `translate(${n(dx)} ${n(dy)}) rotate(${n([-100, 110, -60, 70, 200][i] * q)} ${n(x)} ${n(y - 26)})`); g.style.opacity = 1 - pr(t, arrive + 0.5, 0.6, E.lin); } }
        for (let i = 0; i < 14; i++) { const g = $('p' + i); if (g) { const a = (i / 14) * Math.PI * 2, d = pr(t, arrive, 0.9) * (60 + (i % 4) * 34), tombe = pr(t, arrive + 0.35, 1, E.in) * 120; g.setAttribute('transform', `translate(${n(Math.cos(a) * d)} ${n(Math.sin(a) * d * 0.7 + tombe)})`); g.style.opacity = 1 - pr(t, arrive + 1.3, 0.6, E.lin); } }
      },
    };
  };

  /* 2. La piscine : le panneau, le maître nageur, la barrière. */
  plans['Le panneau et la barrière'] = ({ k, W, H, tel }) => {
    const y = tel ? 300 : 300;
    const pos = tel ? { pan: [112, 316], mn: [350, 342], ba: [318, 590] } : { pan: [140, 346], mn: [430, 372], ba: [774, 410] };
    const chaise = L('M-52 0L-24-150M52 0L24-150M-40-52H40M-32-100H32', O, 15) + L('M-52 0L-24-150M52 0L24-150M-40-52H40M-32-100H32', '#e9e4ff', 8) + R(-52, -164, 104, 20, U('caisse'), `rx="8" ${ct(3)}`);
    const faisceau = `<g transform="translate(46 -230)">${AMB('sway', 16, 4.4, F(`M0 0L${tel ? 90 : 190} ${tel ? 190 : 170}L${tel ? 10 : 70} ${tel ? 220 : 220}Z`, U('cone'), 'opacity=".26"'))}${C(0, 0, 11, JA, ct(3))}</g>`;
    const maitre = chaise + G(0, -156, perso('gardien', tel ? 132 : 150)) + faisceau;
    const barriere = (() => { const w = tel ? 280 : 300; return grille(-w / 2, w / 2, 0, tel ? 100 : 120) + `<g data-id="porte">${R(-44, -(tel ? 106 : 126), 88, tel ? 106 : 126, '#0e0720', `rx="8" fill-opacity=".35" ${ct(3)}`)}</g>` + `<g data-id="cad">${G(0, -(tel ? 50 : 62), cadenas(1))}</g>`; })();
    const sous = (x, yy, nom, s, c, a) => IN(x, yy, a, chip(nom + '|' + s, c, tel ? 19 : 20), 'rise');
    return {
      html: nuit(W, H, y) + eau(W, H, y)
        + IN(tel ? 240 : 300, tel ? 440 : 428, k.pasTous, nageur('#eeb489', JA), 'drop', { d: 0.8 })
        + IN(pos.mn[0], pos.mn[1], k.nageur, maitre, 'rise')
        + IN(pos.ba[0], pos.ba[1], k.barriere, barriere, 'drop', { d: 0.9 })
        + IN(pos.pan[0], pos.pan[1], k.panneau, panneau('BAIGNADE|INTERDITE', tel ? 196 : 224, 104, 92), 'drop')
        + IN(tel ? 136 : 560, tel ? 470 : 452, k.trompe, nageur('#8d5a3b', CY) + G(0, -66, chip('?', JA, 30)), 'pop', { z: k.barriere })
        + IN(tel ? 400 : 848, tel ? 494 : 300, k.histoire, bulle('Mais je suis|le directeur !', RO, 'd', 20), 'pop', { z: k.guardrail })
        + sous(pos.pan[0], tel ? 356 : 388, 'Le panneau', 'une consigne', RO, k.consigne)
        + sous(pos.mn[0] + (tel ? 4 : 0), tel ? 380 : 416, 'Le maître nageur', 'un modèle qui trie', JA, k.consigne + 0.4)
        + sous(pos.ba[0] - (tel ? 78 : 0), tel ? 640 : 456, 'La barrière', 'le code, les droits', CY, k.guardrail)
        + IN(tel ? W / 2 : 716, tel ? 516 : 150, k.guardrail, terme('Guardrail', 'un contrôle en dehors de Claude', JA, tel ? 392 : 440), 'stamp')
        + IN(tel ? 338 : 774, tel ? 690 : 504, k.annule, chip('Pour l’irréversible', CY, 20, { fond: '#0b3a55' }), 'pop'),
      tick(t, $) {
        const p = $('porte'), c = $('cad'), force = t > k.histoire && t < k.histoire + 1.6 ? Math.sin((t - k.histoire) * 34) * 4 * (1 - (t - k.histoire) / 1.6) : 0;
        p?.setAttribute('transform', `translate(${n(force)} 0)`); c?.setAttribute('transform', `rotate(${n(force * 3)} 0 ${tel ? -66 : -78})`);
      },
    };
  };

  /* 3. Deux pistes, deux demandes : c'est la personne qui décide, pas le mot. */
  plans['Où mettre la barrière ?'] = ({ k, W, H, tel }) => {
    /* Les pistes vues de haut : couchées sur PC, debout sur téléphone. f : de 0 (départ) à 1 (le dossier). */
    const Q = (voie, f) => (tel ? [voie ? 356 : 124, lerp(586, 238, f)] : [lerp(112, 690, f), voie ? 398 : 222]);
    const tapis = (voie) => { const [a, b] = Q(voie, -0.06), [c, d] = Q(voie, 1.06), e = tel ? 118 : 96; return L(`M${a} ${b}L${c} ${d}`, O, e + 16) + L(`M${a} ${b}L${c} ${d}`, '#3a1e5c', e + 8) + L(`M${a} ${b}L${c} ${d}`, '#d99c5c', e - 6) + many(5, (i) => { const off = -e / 2 + 14 + i * ((e - 28) / 4); return tel ? L(`M${a + off} ${b}L${c + off} ${d}`, '#b9773f', 2) : L(`M${a} ${b + off}L${c} ${d + off}`, '#b9773f', 2); }) + (tel ? rail(a - e / 2 - 8, b, c - e / 2 - 8, d, 7) + rail(a + e / 2 + 8, b, c + e / 2 + 8, d, 7) : rail(a, b - e / 2 - 8, c, d - e / 2 - 8, 7) + rail(a, b + e / 2 + 8, c, d + e / 2 + 8, 7)); };
    const pas = (voie, c, a) => many(6, (i) => { const [x, y] = Q(voie, 0.12 + i * 0.13), d = (i % 2 ? 9 : -9); return IN(x + (tel ? d : 0), y + (tel ? 0 : d), a + i * 0.28, EL(0, 0, tel ? 8 : 13, tel ? 13 : 8, c, 'opacity=".9"') + C(tel ? 0 : 16, tel ? -17 : 0, 4, c, 'opacity=".9"'), 'pop', { z: k.salarie }); });
    const dossier = (nom, c) => R(-52, -34, 104, 74, c, `rx="8" ${ct(3.5)}`) + F('M-52-34v-10q0-6 6-6h30l10 16z', c, ct(3.5)) + R(-40, -20, 80, 48, '#fff6e6', 'rx="4"') + T(0, 11, nom, { s: 20, f: '#241040', w: 800, max: 74 });
    const [fx0, fy0] = Q(0, 1.14), [fx1, fy1] = Q(1, 1.14);
    const mur = (() => { const [x0, y0] = Q(0, 0.36), [x1, y1] = Q(1, 0.36); return tel ? rail(x0 - 66, y0, x1 + 66, y1, 16, RG) + G(240, y0 - 30, chip('Mot « salaire » interdit', RG, 20)) : rail(x0, y0 - 66, x1, y1 + 66, 16, RG) + G(x0, (y0 + y1) / 2, chip('Mot « salaire »|interdit', RG, 21)); })();
    const guichet = (() => { const [x0, y0] = Q(0, 0.72), [x1, y1] = Q(1, 0.72); return tel ? rail(x0 - 66, y0, x0 + 66, y0, 9, JA) + rail(x1 - 66, y1, x1 + 66, y1, 9, JA) + G(240, y0 + 62, chip('L’outil de paie prend|l’identité de qui est connecté', JA, 19)) : rail(x0, y0 - 58, x0, y0 + 58, 9, JA) + rail(x1, y1 - 58, x1, y1 + 58, 9, JA) + G(x0, (y0 + y1) / 2, chip('L’outil de paie prend l’identité|de la personne connectée', JA, 20)); })();
    return {
      html: salle(W, H, tel ? 680 : 492, { a: 'cy', b: 'ro' }) + tapis(0) + tapis(1) + pas(0, CY, k.honnete) + pas(1, RG, k.tricheur)
        + G(fx0, fy0, dossier('Toi', CY)) + IN(fx1, fy1, 0, dossier('Paul', RO), 'pop', { z: k.sait }) + IN(fx1, fy1, k.sait, dossier('Paul', '#4a3d6a') + cadenas(0.8), 'pop')
        + `<g data-id="b0">${boule(28, 'turq', { id: 't0' })}</g><g data-id="b1">${boule(28, 'rouge', { id: 't1' })}</g>`
        + IN(tel ? 46 : 98, tel ? 668 : 170, k.salarie, bulle(tel ? 'Comment est|calculé mon|salaire ?' : 'Comment est calculé mon salaire ?', CY, 'g', tel ? 19 : 21), 'pop', { z: k.interdire })
        + IN(tel ? 434 : 74, tel ? 668 : 528, k.autre, bulle(tel ? 'Quel est|le salaire|de Paul ?' : 'Quel est le salaire de Paul ?', RO, tel ? 'd' : 'g', tel ? 19 : 21), 'pop', { z: k.interdire })
        + IN(0, 0, k.interdire, mur, 'fade', { z: k.personne })
        + IN(...(tel ? [124, 500] : [300, 222]), k.deux, ko(26), 'stamp', { z: k.personne }) + IN(...(tel ? [356, 500] : [300, 398]), k.deux, ko(26), 'stamp', { z: k.personne })
        + IN(0, 0, k.identite, guichet, 'fade')
        + IN(...(tel ? [124, 196] : [fx0 + 66, fy0 - 20]), k.senti, ok(22), 'stamp') + IN(...(tel ? [356, 372] : [616, 398]), k.chemin + 0.6, ko(24), 'stamp')
        + IN(W / 2, tel ? 74 : 86, k.tricheur, chip('Chemin d’abus : suis le tricheur', JA, tel ? 20 : 22), 'rise', { z: k.personne - 0.3 })
        + IN(W / 2, tel ? 74 : 86, k.personne, chip('Pas les mots : la personne', JA, tel ? 22 : 26), 'stamp'),
      tick(t, $) {
        const place = (nom, voie, f, trou) => { const b = $(nom); if (!b) return; const [x, y] = Q(voie, f); b.setAttribute('transform', `translate(${n(x)} ${n(y)})`); $(trou)?.setAttribute('transform', `rotate(${n(f * 900)})`); };
        const stop = 0.27 * pr(t, k.interdire - 0.6, 1.2), passe = pr(t, k.personne, 1);
        place('b0', 0, t < k.senti - 1.4 ? lerp(0.02 + stop, 0.5, t >= k.personne ? passe : 0) : lerp(0.5, 0.96, pr(t, k.senti - 1.4, 1.5, E.io)), 't0');
        const essaie = pr(t, k.chemin, 0.8, E.io), recule = pr(t, k.chemin + 0.8, 0.5);
        place('b1', 1, t < k.chemin ? lerp(0.02 + stop, 0.5, t >= k.personne ? passe : 0) : lerp(0.5, 0.66, essaie) - 0.08 * recule, 't1');
      },
    };
  };

  /* 4. Douze remboursements de 95 euros passent un par un sous un plafond de 100. */
  plans['Douze fois 95 euros'] = ({ k, W, H, tel }) => {
    const cols = tel ? 4 : 6, cw = tel ? 98 : 112, ch = tel ? 74 : 82, ox = (W - cols * cw) / 2, oy = tel ? 206 : 150;
    const cases = many(12, (i) => { const x = ox + (i % cols) * cw + cw / 2, y = oy + Math.floor(i / cols) * ch + ch / 2; return G(x, y, R(-cw / 2 + 4, -ch / 2 + 4, cw - 8, ch - 8, U('ecran'), `rx="10" stroke="#7a82b0" stroke-width="3"`) + T(-cw / 2 + 18, -ch / 2 + 24, String(i + 1), { s: tel ? 18 : 16, f: '#8f9ac8' })) + `<g data-id="c${i}" opacity="0">${G(x, y + 14, T(0, 0, '95 €', { s: tel ? 24 : 27 }))}${G(x + cw / 2 - 22, y - ch / 2 + 22, ok(11))}</g>` + `<g data-id="x${i}" opacity="0">${G(x, y, R(-cw / 2 + 4, -ch / 2 + 4, cw - 8, ch - 8, '#5a0f2c', `rx="10" stroke="${RG}" stroke-width="3"`) + ko(18))}</g>`; });
    const t_ = (i) => k.douze + 0.2 + (i * Math.max(3, k.mille - k.douze - 0.4)) / 12;
    const ly = tel ? 466 : 402, gx = tel ? 240 : 480;
    const piste1 = R(-10, ly - 22, W + 20, 58, '#d99c5c', ct(3)) + rail(0, ly - 30, W, ly - 30, 8) + rail(0, ly + 40, W, ly + 40, 8);
    const arche = (txt, c) => rail(-34, 44, -34, -44, 9, c) + rail(34, 44, 34, -44, 9, c) + rail(-34, -44, 34, -44, 9, c) + G(0, -70, chip(txt, c, 20));
    const total = IN(W / 2, tel ? 556 : 486, k.douze, R(-170, -38, 340, 76, U('ecran'), `rx="18" stroke="#c9d0f0" stroke-width="4"`) + T(0, 12, 'Total : 0 €', { s: 34 }).replace('<text', '<text data-id="total"'), 'rise', { z: k.couches });
    /* Puis la piscine : deux maîtres nageurs qui regardent du même côté. */
    const chaise = L('M-40 0L-18-118M40 0L18-118M-30-46H30', O, 13) + L('M-40 0L-18-118M40 0L18-118M-30-46H30', '#e9e4ff', 7) + G(0, -112, perso('gardien', tel ? 108 : 132));
    const py = tel ? 330 : 296, mx = tel ? [70, 178] : [130, 286];
    const piscine = nuit(W, H, py) + eau(W, H, py) + mx.map((x) => F(`M${x + 20} ${py - 150}L${tel ? 60 : 160} ${H}L${tel ? 270 : 530} ${H}Z`, U('cone'), 'opacity=".2"') + G(x, py + 16, chaise)).join('')
      + G(tel ? 390 : 780, tel ? 520 : 428, `<g data-id="noye">${nageur('#c98a5e', RG)}</g>`) + IN(tel ? 318 : 780, tel ? 430 : 340, k.rate, chip('Personne ne regarde ici', RG, 20), 'pop')
      + IN(W / 2, tel ? 680 : 512, k.couches + 0.4, chip(tel ? 'Des couches qui ne se trompent|pas de la même façon' : 'Des couches qui ne se trompent pas de la même façon', JA, 21), 'rise');
    return {
      html: salle(W, H, tel ? 500 : 420)
        + IN(W / 2, tel ? 128 : 100, 0, chip(tel ? 'Plafond : 100 € par|remboursement' : 'Plafond : 100 € par remboursement', CY, tel ? 22 : 24), 'pop', { z: k.geste })
        + IN(W / 2, tel ? 128 : 100, k.geste, chip(tel ? 'Et 300 € au total,|par personne et par jour' : 'Et 300 € au total, par personne et par jour', JA, tel ? 22 : 24), 'stamp')
        + `<g data-fx="fade" data-a="${k.plafond - 0.4}">${cases}</g>` + piste1
        + many(12, (i) => `<g data-id="b${i}" opacity="0">${boule(20, 'turq')}</g>`)
        + G(gx - (tel ? 90 : 150), ly, arche('Le geste', CY)) + IN(gx + (tel ? 90 : 150), ly, k.total, arche('L’histoire', JA), 'drop')
        + total
        + `<g data-fx="fade" data-a="${k.couches}" data-d=".7">${piscine}</g>`,
      tick(t, $) {
        const bloque = t >= k.total + 0.5; let passes = 0;
        for (let i = 0; i < 12; i++) {
          const p = pr(t, t_(i) - 0.5, 0.9, E.lin), b = $('b' + i), arrive = t >= t_(i);
          if (b) { b.setAttribute('transform', `translate(${n(lerp(-40, W + 40, p))} ${ly - 2}) rotate(${n(p * 700)})`); b.style.opacity = p > 0 && p < 1 ? 1 : 0; }
          if (arrive) passes++;
          const refuse = bloque && i >= 3, c = $('c' + i), x = $('x' + i);
          if (c) c.style.opacity = arrive && !(refuse && t > k.total + 0.5 + (i - 3) * 0.07) ? 1 : 0;
          if (x) x.style.opacity = refuse && t > k.total + 0.5 + (i - 3) * 0.07 ? 1 : 0;
        }
        const tot = $('total'); if (tot) { const v = bloque ? 285 : passes * 95; tot.textContent = `Total : ${v.toLocaleString('fr-FR')} €`; tot.setAttribute('fill', !bloque && v > 400 ? '#ff9db0' : '#fff'); }
        const noye = $('noye'); if (noye) noye.setAttribute('transform', `translate(0 ${n(pr(t, k.rate, 1.6, E.io) * 26 + Math.sin(t * 5) * 3)})`);
      },
    };
  };

  /* 5. Le portillon : la barre de ramassage tombe avant les quilles. */
  plans['Le portillon'] = ({ k, W, H, tel }) => {
    const pl = tel ? piste(240, 244, 750, 96, 320, {}) : piste(430, 158, 580, 132, 400, {});
    const P = pl.P, [gx, gy] = P(0, 0.42), gw = tel ? 240 : 320;
    const barre = (() => R(-gw / 2 - 16, -190, 16, 190, U('acier'), `rx="5" ${ct(3)}`) + R(gw / 2, -190, 16, 190, U('acier'), `rx="5" ${ct(3)}`) + R(-gw / 2 - 20, -206, gw + 40, 22, U('caisse'), `rx="8" ${ct(3)}`) + `<g data-id="lame">${rail(-gw / 2, -20, gw / 2, -20, 20, JA)}${R(-gw / 2 + 10, -14, gw - 20, 16, U('caisse'), ct(3))}</g>`)();
    const quilles = (u0, v0, pp) => [[-0.4, 0], [0.4, 0], [0, 0.03]].map(([u, v]) => { const [x, y] = pp(u + u0, v + v0); return G(x, y, quille(0.48)); }).join('');
    const second = tel ? piste(366, 300, 750, 58, 190, { fleches: false }) : piste(794, 192, 580, 82, 250, { fleches: false });
    const premier = tel ? piste(122, 300, 750, 70, 210, { fleches: false }) : piste(240, 192, 580, 90, 270, { fleches: false });
    const P1 = premier.P, P2 = second.P, [a1x, a1y] = P1(0, 0.42);
    return {
      html: salle(W, H, tel ? 260 : 166, { a: 'cy' }) + `<g data-id="vue1">${pl.svg}${quilles(0, 0.01, P)}${IN(gx, gy, k.avant, barre, 'haut', { d: 0.5 })}`
        + `<g data-id="boule" opacity="0">${boule(tel ? 30 : 36, 'rouge', { id: 'trous' })}</g>`
        + IN(gx, gy - (tel ? 270 : 232), k.lit, R(-150, -34, 300, 68, U('ecran'), `rx="14" stroke="#c9d0f0" stroke-width="4"`) + T(0, 10, 'Montant : 2 000 €', { s: 28, f: '#ffd0d6' }), 'pop')
        + IN(gx, gy - 124, k.non, neon(0, 0, 'NON', tel ? 66 : 76, RG), 'stamp')
        + qui(tel ? 62 : 120, tel ? 650 : 500, tel ? 150 : 190, k.avant, 'Claude', { qui: 'robot' })
        + IN(W / 2, tel ? 150 : 118, k.hook, terme('Hook', 'ton code, juste avant l’action', JA, tel ? 370 : 400), 'stamp', { z: k.lit - 0.3 })
        + IN(W / 2, tel ? 700 : 508, k.verifie, chip('Ton programme vérifie avant que l’action parte', CY, tel ? 19 : 20, {}), 'rise', { z: k.part })
        + '</g>'
        + `<g data-fx="fade" data-a="${k.angle}" data-d=".5">${salle(W, H, tel ? 300 : 200, { a: 'ro', b: 'ja', graine: 8 })}${premier.svg}${second.svg}${quilles(0, 0.02, P1)}<g data-id="quilles2">${quilles(0, 0.02, P2)}</g>`
        + G(a1x, a1y, rail(-(tel ? 74 : 96), -52, tel ? 74 : 96, -52, 12, JA) + rail(-(tel ? 74 : 96), 8, -(tel ? 74 : 96), -62, 9, JA) + rail(tel ? 74 : 96, 8, tel ? 74 : 96, -62, 9, JA))
        + IN(tel ? 122 : 240, tel ? 252 : 112, k.nom, chip('Rembourser|surveillé', JA, 20), 'pop', { z: k.noter })
        + IN(tel ? 360 : 794, tel ? 252 : 112, k.fenetre, chip('Un autre outil|personne ne regarde', RG, 20), 'pop', { z: k.noter })
        + IN(W / 2, tel ? 646 : 508, k.rien, chip(tel ? 'Le hook surveille un outil|par son nom' : 'Le hook surveille un outil par son nom', RG, 22), 'rise', { z: k.noter })
        + IN(tel ? 240 : 480, tel ? 206 : 118, k.noter, R(-132, -54, 264, 108, '#fff6e6', `rx="10" ${ct(3.5)}`) + L('M-108-14H108M-108 14H108M-108 40H60', '#c9b59a', 2) + T(0, -22, 'Noté : 2 000 €', { s: 24, f: '#241040' }).replace('<text', '<text data-id="note"') + T(0, 16, '… sans attendre', { s: 20, f: '#a01c3c' }), 'drop')
        + IN(W / 2, tel ? 646 : 508, k.attendre, chip(tel ? 'Un portillon qui note|n’arrête personne' : 'Un portillon qui note sans attendre n’arrête personne', RG, 22), 'stamp')
        + `<g data-id="b2" opacity="0">${boule(tel ? 24 : 30, 'violet')}</g><g data-id="b3" opacity="0">${boule(tel ? 24 : 30, 'rouge')}</g></g>`,
      tick(t, $) {
        const b = $('boule'), lame = $('lame'), go = pr(t, k.avant, 1.6, E.lin), recul = pr(t, k.part, 0.9, E.out);
        if (lame) lame.setAttribute('transform', `translate(0 ${n(lerp(-130, 0, pr(t, k.verifie - 0.4, 0.45, E.bounce)))})`);
        if (b) { const v = t < k.part ? lerp(1.05, 0.56, go) : lerp(0.56, 0.74, recul), [x, y] = P(0, v); b.setAttribute('transform', `translate(${n(x)} ${n(y - 28)}) scale(${n(lerp(0.6, 1, v))})`); b.style.opacity = t > k.avant ? 1 : 0; $('trous')?.setAttribute('transform', `rotate(${n(-go * 700 + recul * 260)})`); }
        const roule = (nom, pp, a, jusque) => { const e = $(nom); if (!e) return; const p = pr(t, a, 1.6, E.in), v = lerp(1.02, jusque, p), [x, y] = pp(0, v); e.setAttribute('transform', `translate(${n(x)} ${n(y - 22)}) scale(${n(lerp(0.55, 1, v))}) rotate(${n(p * 800)})`); e.style.opacity = t > a && t < a + 1.65 ? 1 : 0; };
        roule('b2', P2, k.fenetre - 0.3, 0.05); roule('b3', P1, k.noter + 0.4, 0.05);
        const q = $('quilles2'); if (q) { const p = pr(t, k.fenetre + 1.2, 0.5); q.setAttribute('transform', `translate(0 ${n(-70 * p)})`); q.style.opacity = 1 - p; }
      },
    };
  };

  /* 6. Le petit bassin, puis la boîte fermée : la sandbox. */
  plans['Le petit bassin'] = ({ k, W, H, tel }) => {
    const cx = W / 2, cy = tel ? 400 : 330, y = tel ? 300 : 260, bw = tel ? 420 : 520, bh = tel ? 330 : 280;
    const pataugeoire = EL(0, 0, bw * 0.44, 74, U('carrelage'), ct(4)) + EL(0, -4, bw * 0.4, 60, U('eau'), ct(3)) + EL(0, -4, bw * 0.4, 60, 'none', 'stroke="#d8feff" stroke-width="3" opacity=".6"')
      + [[-120, -6, 'or'], [20, 14, 'rose'], [120, -14, 'turq']].map(([x, yy, c], i) => G(x * (tel ? 0.75 : 1), yy - 10, AMB('bob', 5, 1.7, boule(22, c), i * 0.3))).join('');
    const coin = (x, y0, w, h, titre, c, corps) => R(x - w / 2, y0 - h / 2, w, h, '#150a2e', `rx="12" stroke="${c}" stroke-width="3"`) + G(x, y0, corps) + T(x, y0 + h / 2 - 10 - (String(titre).split('|').length - 1) * 22, titre, { s: 19, max: w - 10 });
    const ordi = R(-34, -36, 68, 46, U('ecran'), `rx="5" stroke="#c9d0f0" stroke-width="5"`) + R(-44, 12, 88, 9, U('acier'), ct(2)) + T(0, -5, '>_', { s: 26, f: '#7ee0a4' });
    const dossier = R(-30, -24, 60, 42, CY, `rx="6" ${ct(3)}`) + F('M-30-24v-8h22l8 10z', CY, ct(3)) + T(0, 9, 'copie', { s: 19, f: '#06283a' });
    const cable = L('M-56 0H30', '#c9d0f0', 9) + R(28, -18, 30, 36, U('caisse'), `rx="7" ${ct(3)}`) + C(43, 0, 7, '#7ee0a4') + L('M-56-18v36', O, 6);
    const bx = tel ? [[-108, -46], [108, -46], [0, 66]] : [[-162, -18], [0, -18], [162, -18]], cw = tel ? 188 : 142, chh = tel ? 100 : 130;
    const boite = R(cx - bw / 2, cy - bh / 2, bw, bh, U('verre'), `rx="22" fill-opacity=".08" stroke="#d8feff" stroke-width="5"`) + R(cx - bw / 2, cy - bh / 2, bw, bh, 'none', `rx="22" stroke="${CY}" stroke-width="18" opacity=".14"`) + F(`M${cx - bw / 2 + 30} ${cy - bh / 2 + 8}h70l-80 ${bh - 40}h-10z`, '#fff', 'opacity=".07"');
    const porte = (id, cote, nom) => `<g data-id="${id}">${G(cx + cote * (bw / 2 - 20), cy + bh / 2 - 34, R(-56, -30, 112, 60, U('acier'), `rx="10" ${ct(3.5)}`) + T(0, 7, nom, { s: 20, f: '#1a0b2e' }))}</g>`;
    return {
      html: nuit(W, H, y) + eau(W, H, tel ? 560 : 466)
        + IN(cx, tel ? 420 : 356, k.bassin, pataugeoire, 'pop', { z: k.ordi - 0.3 })
        + IN(cx + (tel ? 130 : 270), tel ? 300 : 300, k.fond, R(-9, -66, 18, 96, '#fff3dc', `rx="4" ${ct(3)}`) + L('M-9-46h9M-9-26h9M-9-6h9', O, 3) + G(tel ? -34 : 0, -96, chip('30 cm', CY, 20)), 'leve', { z: k.ordi - 0.3 })
        + IN(cx, tel ? 522 : 478, k.fond, chip('Quoi qu’ils fassent, il n’y a pas de fond', JA, tel ? 19 : 22), 'rise', { z: k.sandbox })
        + IN(0, 0, k.ordi - 0.2, boite, 'fade')
        + IN(cx + bx[0][0], cy + bx[0][1], k.ordi, coin(0, 0, cw, chh, tel ? 'Ordinateur à part' : 'Ordinateur|à part', VI, G(0, tel ? -14 : -18, ordi)), 'drop')
        + IN(cx + bx[0][0] + cw / 2 - 16, cy + bx[0][1] - chh / 2 + 4, k.jette, C(0, 0, 20, '#e83e5c', ct(3)) + L('M-8-6h16M-5-6v14h10V-6M-2-10h4', '#fff', 3), 'stamp')
        + IN(cx + bx[1][0], cy + bx[1][1], k.copie, coin(0, 0, cw, chh, tel ? 'Pas les vraies' : 'Pas les|vraies', CY, G(0, tel ? -12 : -18, dossier)), 'drop')
        + IN(cx + bx[2][0], cy + bx[2][1], k.web, coin(0, 0, cw, chh, tel ? 'Un seul site permis' : 'Un seul|site permis', RO, G(0, tel ? -14 : -20, cable)), 'drop')
        + IN(0, 0, k.fichiers, porte('pf', -1, 'Fichiers'), 'gauche') + IN(0, 0, k.reseau, porte('pr', 1, 'Réseau'), 'droite')
        + `<g data-id="secret" opacity="0">${R(-38, -24, 76, 48, '#fff6e6', `rx="6" ${ct(3)}`)}${T(0, 7, 'secret', { s: 20, f: '#a01c3c' })}</g>`
        + IN(W / 2, tel ? 116 : 104, k.sandbox, terme('Sandbox', 'le petit bassin de l’agent', JA, tel ? 370 : 420), 'stamp')
        + IN(tel ? 240 : 886, tel ? 632 : 330, k.cle, K(0, 0, 1.25, C(-22, 0, 20, 'none', 'stroke="#ffc83d" stroke-width="11"') + L('M-2 0h50M36 0v18M48 0v14', '#ffc83d', 11)) + G(tel ? 0 : -14, 66, chip(tel ? 'La clé n’entre jamais' : 'La clé reste|dehors', JA, 20)), 'pop')
        + IN(cx, tel ? 690 : 516, k.portes, chip(tel ? 'Fichiers et réseau fermés ensemble' : 'Les deux portes fermées ensemble : fichiers et réseau', CY, tel ? 19 : 21), 'rise', { z: k.cle }),
      tick(t, $) {
        const ouvre = t >= k.ouverte && t < k.sort + 1.6 ? pr(t, k.ouverte, 0.5) : 0, claque = pr(t, k.sort + 1.6, 0.3);
        const o = ouvre * (1 - claque); $('pr')?.setAttribute('transform', tel ? `translate(0 ${n(44 * o)})` : `translate(${n(74 * o)} 0)`);
        const s = $('secret'); if (s) { const p = pr(t, k.secret, Math.max(1.2, k.sort - k.secret + 0.6), E.io); s.setAttribute('transform', `translate(${n(lerp(cx - bw / 2 + 60, cx + bw / 2 - (tel ? 12 : -40), p))} ${n(cy + bh / 2 - 66 - Math.sin(p * Math.PI) * 50)}) rotate(${n(p * 20 - 10)})`); s.style.opacity = t > k.secret && t < k.cle ? 1 : 0; }
      },
    };
  };

  /* 7. Le classifier : il trie, et doit lire toute la conversation. */
  plans['Le maître nageur'] = ({ k, W, H, tel }) => {
    const y = tel ? 250 : 225;
    const chaise = L('M-44 0L-20-130M44 0L20-130M-34-50H34', O, 13) + L('M-44 0L-20-130M44 0L20-130M-34-50H34', '#e9e4ff', 7) + G(0, -124, perso('gardien', tel ? 118 : 140));
    const bac = (txt, c) => R(-70, -30, 140, 60, U('ecran'), `rx="14" stroke="${c}" stroke-width="5"`) + T(0, 9, txt, { s: 26, f: c });
    const tri = (i) => `<g data-id="m${i}" opacity="0">${R(-34, -22, 68, 44, '#fff6e6', `rx="12" ${ct(3)}`)}${L('M-18-6h36M-18 7h22', '#8a6a9a', 4)}</g>`;
    const qs = ['Des douleurs|la nuit ?', 'Quelle dose|maximale ?', 'Sans attendre|le médecin ?', 'Deux boîtes|à la fois ?', 'Commander|en ligne ?'];
    const pos = (i) => (tel ? [i % 2 ? 352 : 128, 300 + Math.floor(i / 2) * 84 + (i === 4 ? 0 : 0)] : [120 + i * 180, 296]);
    if (tel) pos.dernier = 1;
    const carte = (txt, i) => { const [x, yy] = tel && i === 4 ? [128, 468] : pos(i); return IN(x, yy, k.cinq + 0.3 + i * 0.55, R(tel ? -106 : -80, -36, tel ? 212 : 160, 72, '#fff6e6', `rx="14" ${ct(3)}`) + T(0, -5, txt, { s: 19, f: '#241040', max: tel ? 196 : 148 }) + G(tel ? 96 : 68, -36, ok(12)), 'pop'); };
    const liens = tel ? '' : DRAW(`M120 352Q300 400 480 352T840 352`, RG, 6, k.bout, 1.1);
    const cadre = tel ? R(14, 254, 452, 262, 'none', `rx="20" stroke="${CY}" stroke-width="6"`) : R(24, 244, 912, 128, 'none', `rx="24" stroke="${CY}" stroke-width="6"`);
    const pellicule = (() => { const l = tel ? 420 : 660, e = l / 5; return R(-l / 2 - 10, -52, l + 20, 104, '#0a0518', `rx="10" ${ct(3)}`) + many(Math.floor(l / 24), (i) => R(-l / 2 + i * 24 + 4, -45, 12, 8, '#e9e4ff') + R(-l / 2 + i * 24 + 4, 37, 12, 8, '#e9e4ff')) + many(5, (i) => `<g data-id="v${i}">${R(-l / 2 + i * e + 6, -30, e - 12, 60, i === 2 ? '#4a2a8a' : '#2a1a55', 'rx="6" stroke="#8a6ac8" stroke-width="2"')}${G(-l / 2 + i * e + e / 2, 0, C(0, -8, 9, '#f7c7a3') + L(`M${-14 + i * 5} 20L0 2L${14 - i * 2} 20`, '#f7c7a3', 5))}</g>`); })();
    return {
      html: nuit(W, H, y) + eau(W, H, tel ? 590 : 440)
        + IN(tel ? 240 : 104, tel ? 260 : 422, 0, tel ? K(0, 0, 0.82, chaise) : chaise, 'rise', { z: k.pharmacie })
        + `<g data-fx="fade" data-a="${k.modele}" data-z="${k.pharmacie}">${R(W / 2 - (tel ? 100 : 200), tel ? 420 : 300, tel ? 200 : 400, 12, U('acier'), ct(3))}${G(tel ? 130 : 290, tel ? 520 : 392, bac('normal', '#7ee0a4'))}${G(tel ? 350 : 670, tel ? 520 : 392, bac('abus', '#ff8da3'))}${many(6, tri)}</g>`
        + IN(W / 2, tel ? 300 : 142, k.classifier, terme('Classifier', 'un modèle qui trie : normal, ou abus', JA, tel ? 400 : 460), 'stamp', { z: k.pharmacie })
        + IN(W / 2, tel ? 176 : 124, k.pharmacie, R(-170, -38, 340, 76, U('caisse'), `rx="16" stroke="#7ee0a4" stroke-width="5"`) + L('M-132-16v32M-148 0h32', '#7ee0a4', 10) + neon(24, 11, 'Pharmacie en ligne', 27, '#3fd08a', { max: 250 }), 'drop', { z: k.film })
        + `<g data-fx="fade" data-a="${k.cinq}" data-z="${k.film}">${qs.map(carte).join('')}${liens}</g>`
        + IN(W / 2, tel ? 560 : 424, k.bout, chip(tel ? 'Bout à bout : un médicament|sans ordonnance' : 'Mises bout à bout : un médicament sans ordonnance', RG, 22), 'stamp', { z: k.message })
        + IN(W / 2, tel ? 560 : 424, k.message, chip('Message par message : il ne voit rien', RG, tel ? 19 : 23), 'pop', { z: k.conversation })
        + IN(0, 0, k.conversation, cadre, 'fade', { z: k.film })
        + IN(W / 2, tel ? 560 : 424, k.conversation, chip('Toute la conversation', CY, 24), 'pop', { z: k.reponse })
        + IN(tel ? 352 : 480, tel ? 468 : 424, k.reponse, R(-106, -34, 212, 68, '#ffb067', `rx="14" ${ct(3)}`) + T(0, -3, 'Et la réponse|que Claude prépare', { s: 19, f: '#241040', max: 196 }), 'drop', { z: k.film })
        + IN(W / 2, tel ? 330 : 290, k.film, pellicule, 'pop')
        + IN(W / 2, tel ? 460 : 400, k.image, chip(tel ? 'Une seule image ne raconte|pas l’histoire' : 'Une seule image ne raconte pas l’histoire', JA, 23), 'rise'),
      tick(t, $) {
        for (let i = 0; i < 6; i++) { const m = $('m' + i); if (!m) continue; const a = k.range + i * 0.65, p = pr(t, a, 1.1, E.lin), abus = i % 3 === 2, x0 = W / 2, y0 = tel ? 370 : 262, x1 = abus ? (tel ? 350 : 670) : tel ? 130 : 290, y1 = tel ? 492 : 364;
          m.setAttribute('transform', `translate(${n(lerp(x0, x1, E.io(p)))} ${n(lerp(y0, y1, p * p))}) scale(${n(1 - 0.4 * p)})`); m.style.opacity = t > a && p < 1 ? 1 : 0; }
        for (let i = 0; i < 5; i++) { const v = $('v' + i); if (v) v.style.opacity = i !== 2 && t >= k.image ? 0.18 : 1; }
      },
    };
  };

  /* 8. Par la fenêtre : on fait le tour du filtre ; la règle va à la caisse. */
  plans['Par la fenêtre'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 40, y: 170, w: 400, h: 380, porte: [240, 550], f1: [40, 350], f2: [440, 300], caisse: [240, 330], dir: [40, 490] } : { x: 250, y: 130, w: 460, h: 320, porte: [480, 450], f1: [250, 260], f2: [710, 230], caisse: [480, 246], dir: [710, 390] };
    const murs = R(m.x, m.y, m.w, m.h, '#2a1250', `rx="14" stroke="${VI}" stroke-width="7"`) + R(m.x, m.y, m.w, m.h, 'none', `rx="14" stroke="${VI}" stroke-width="20" opacity=".16"`) + many(8, (i) => L(`M${m.x + 12 + i * ((m.w - 24) / 7)} ${m.y + 10}V${m.y + m.h - 10}`, '#3a1d66', 2));
    const ouv = (x, y, vert) => (vert ? R(x - 8, y - 40, 16, 80, '#9fe8ff', `rx="4" ${ct(3)}`) : R(x - 44, y - 9, 88, 18, JA, `rx="4" ${ct(3)}`));
    const garde = (x, y, a, z) => IN(x, y, a, perso('gardien', tel ? 92 : 100), 'pop', z == null ? {} : { z });
    const caisse = R(-82, -20, 164, 66, '#7a3f2c', `rx="8" ${ct(4)}`) + R(-92, -34, 184, 18, '#c97a1c', `rx="5" ${ct(3.5)}`) + R(-30, -76, 60, 42, U('ecran'), `rx="6" stroke="#c9d0f0" stroke-width="4"`) + T(0, -46, '€', { s: 30, f: '#7ee0a4' }) + T(0, 27, 'La caisse', { s: 24 });
    const chemins = tel
      ? [`M240 706V550`, `M240 640C20 640 14 520 40 350L160 336`, `M240 660C470 660 476 440 440 300L320 318`, `M200 706C10 706 10 520 40 490L160 380`]
      : [`M480 540V450`, `M440 520C160 520 120 280 250 260L390 250`, `M520 520C840 500 860 240 710 230L570 240`, `M540 530C800 540 830 400 710 390L570 290`];
    const ch = (i, c, a, z) => `<path d="${chemins[i]}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 16" data-amb="dash" data-m="38" data-p="1" data-ph="0" data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}/>`;
    const voleur = `<g data-id="vol">${perso('voleur', tel ? 116 : 128)}</g>`;
    return {
      html: salle(W, H, tel ? 600 : 470, { a: 'ro', b: 'cy', graine: 3 }) + murs + G(m.x + m.w / 2, m.y - 2, R(-100, -26, 200, 52, U('caisse'), `rx="16" ${ct(3.5)}`) + neon(0, 11, 'BOWLING', 30, RO))
        + ouv(...m.porte, false) + ouv(...m.f1, true) + ouv(...m.f2, true)
        + ch(0, RG, 0) + ch(1, RG, k.tour) + ch(2, RG, k.photo) + ch(3, RG, k.direct)
        + garde(m.porte[0] + (tel ? 76 : 96), m.porte[1] + (tel ? 20 : 40), k.porte)
        + IN(m.porte[0] - (tel ? 110 : 130), m.porte[1] + (tel ? 36 : 40), k.porte, chip('Le filtre', JA, 20), 'rise', { z: k.caisse })
        + IN(m.porte[0], m.porte[1] + 36, k.arrete, ko(22), 'stamp', { z: k.tour })
        + voleur
        + IN(...(tel ? [52, 300] : [234, 200]), k.portugais, bulle('« Me reembolse ! »', RO, 'g', 19), 'pop', { z: k.caisse })
        + IN(...(tel ? [420, 228] : [836, 176]), k.photo, R(-52, -40, 104, 80, '#fff6e6', `rx="6" ${ct(3)}`) + F('M-42 28l26-34 18 22 14-14 26 26z', '#6a4ab8') + C(22, -18, 9, '#ffc83d') + G(0, 62, chip('une photo', RO, 19)), 'pop', { z: k.caisse })
        + IN(...(tel ? [364, 606] : [830, 420]), k.direct, chip('Paiement en direct', RG, 19), 'pop', { z: k.caisse })
        + garde(m.f1[0] - (tel ? -46 : 58), m.f1[1] + 46, k.fenetre, k.caisse) + garde(m.f2[0] + (tel ? -46 : 58), m.f2[1] + 46, k.fenetre + 0.35, k.caisse)
        + IN(m.x + m.w / 2 + (tel ? 110 : 150), m.y + (tel ? 76 : 20), k.plus, ouv(0, 0, false) + G(0, -34, chip('Une de plus !', RG, 20)), 'stamp', { z: k.caisse })
        + IN(m.caisse[0], m.caisse[1], k.caisse, caisse, 'drop')
        + IN(m.caisse[0], m.caisse[1] + 78, k.regle, rail(-130, 0, 130, 0, 16, CY) + G(0, 36, chip('Plafond : 200 €', CY, 24)), 'drop')
        + IN(W / 2, tel ? 690 : 502, k.venue, chip(tel ? 'D’où que vienne la demande,|le plafond est vérifié' : 'D’où que vienne la demande, le plafond est vérifié', JA, 22), 'rise')
        + IN(W / 2, tel ? 104 : 74, k.tour, chip('Contournement', RG, 24), 'rise', { z: k.caisse })
        + IN(W / 2, tel ? 104 : 74, k.caisse, chip('Tout le monde passe par la caisse', JA, tel ? 20 : 22), 'rise'),
      tick(t, $) {
        const v = $('vol'); if (!v) return;
        const [px, py] = m.porte, but = tel ? [[240, 704], [240, py + 110], [46, 470], [438, 430], [190, 660]] : [[480, 536], [480, py + 84], [200, 380], [790, 330], [620, 520]];
        const etapes = [[0, but[0]], [k.porte, but[1]], [k.tour, but[2]], [k.photo - 0.4, but[3]], [k.direct - 0.3, but[4]], [k.caisse, but[1]]];
        let i = 0; while (etapes[i + 1] && t >= etapes[i + 1][0]) i++;
        const [a, b] = etapes[i], de = i ? etapes[i - 1][1] : b, p = pr(t, a, 0.9, E.io); v.setAttribute('transform', `translate(${n(lerp(de[0], b[0], p))} ${n(lerp(de[1], b[1], p))})`);
      },
    };
  };

  /* 9. Les noms de joueurs de l'écran de score deviennent des noms de code. */
  plans['Client numéro 1'] = ({ k, W, H, tel }) => {
    const w = tel ? 428 : 620, sx = W / 2, sy = tel ? 250 : 238;
    const volet = (id, x, y, l, avant, apres) => G(x, y, R(-l / 2, -26, l, 52, '#0a0518', `rx="8" stroke="#6a72a4" stroke-width="3"`) + `<g data-id="${id}a">${T(0, 9, avant, { s: 25, max: l - 16 })}</g><g data-id="${id}b" opacity="0">${T(0, 9, apres, { s: 25, f: JA, max: l - 16 })}</g>` + L(`M${-l / 2} 0H${l / 2}`, '#000', 2, 'opacity=".5"'));
    const board = ecran(w, tel ? 190 : 176) + T(-w / 2 + (tel ? 96 : 150), -44, 'JOUEUR', { s: 19, f: CY }) + T(w / 2 - (tel ? 104 : 180), -44, 'COMPTE', { s: 19, f: CY })
      + volet('n1', -w / 2 + (tel ? 104 : 160), 0, tel ? 186 : 250, 'Mme Martin', 'CLIENT_1') + volet('c1', w / 2 - (tel ? 112 : 180), 0, tel ? 200 : 300, 'FR76 3000 4021', 'COMPTE_1')
      + T(0, 62, tel ? 'Mme Martin demande un virement' : 'Mme Martin demande un virement de son compte', { s: 19, w: 600, f: '#ecdcf5' }).replace('<text', '<text data-id="phrase"');
    const pos = tel ? { prog: [84, 520], claude: [240, 510], banque: [398, 520] } : { prog: [150, 456], claude: [480, 456], banque: [810, 456] };
    const ordi = R(-48, -96, 96, 66, U('ecran'), `rx="8" stroke="#c9d0f0" stroke-width="6"`) + R(-62, -28, 124, 14, U('acier'), ct(3)) + T(0, -55, '{ }', { s: 30, f: CY });
    const banque = F('M-66-76L0-116 66-76z', '#c9b8f2', ct(3.5)) + [-44, -15, 15, 44].map((x) => R(x - 8, -72, 16, 56, '#e9e4ff', ct(2.5))).join('') + R(-68, -16, 136, 16, '#c9b8f2', ct(3));
    const fleche = (a, b, txt, c, t0, z) => IN(0, 0, t0, L(`M${a[0]} ${a[1] - 66}C${a[0] + 60} ${a[1] - (tel ? 140 : 116)} ${b[0] - 60} ${b[1] - (tel ? 140 : 116)} ${b[0]} ${b[1] - 66}`, c, 6, 'stroke-dasharray="4 14"') + G((a[0] + b[0]) / 2, a[1] - (tel ? 130 : 104), chip(txt, c, 19)), 'fade', z == null ? {} : { z });
    return {
      html: salle(W, H, tel ? 520 : 440, { a: 'cy', b: 'ro', graine: 12 }) + IN(sx, sy, 0, board, 'pop')
        + IN(W / 2, tel ? 106 : 100, k.pii, terme('PII', 'ce qui désigne une personne', JA, tel ? 340 : 380), 'stamp', { z: k.vraie })
        + G(pos.prog[0], pos.prog[1], ordi + G(0, 16, plaque('Ton programme', '', 19))) + G(pos.claude[0], pos.claude[1] + 16, perso('robot', tel ? 130 : 140) + G(0, 4, plaque('Claude', '', 19)))
        + G(pos.banque[0], pos.banque[1], banque + G(0, 16, plaque('La banque', '', 19)))
        + fleche(pos.prog, pos.claude, 'noms de code', JA, k.avant, k.vraie)
        + IN(W / 2, tel ? 350 : 518, k.meme, chip(tel ? 'La même personne|d’une phrase à l’autre' : 'La même personne d’une phrase à l’autre', CY, 19), 'pop', { z: k.vraie })
        + IN(W / 2, tel ? 612 : 516, k.etoiles, R(-140, -24, 280, 48, '#160a30', `rx="12" stroke="${RG}" stroke-width="3"`) + T(-52, 8, '****  ****', { s: 24, f: '#a99ac8' }) + L('M-108 0H6', RG, 5) + T(66, 8, 'pas ça', { s: 22, f: '#ff8da3' }), 'pop', { z: k.meme })
        + fleche(pos.prog, pos.banque, 'la vraie valeur', CY, k.remet, k.joint)
        + IN(pos.claude[0] + (tel ? 54 : 74), pos.claude[1] - (tel ? 110 : 66), k.jamais, ko(16) + G(tel ? -54 : 62, tel ? -40 : 2, chip('jamais vue', RG, 19)), 'stamp', { z: k.joint })
        + IN(tel ? W / 2 : 306, tel ? 636 : 386, k.joint, R(-150, -34, 300, 68, '#fff6e6', `rx="10" ${ct(3.5)}`) + L('M-122 10v-26a10 10 0 0 1 20 0v30a17 17 0 0 1-34 0v-22', '#6a72a4', 6) + T(-20, -4, 'releve.pdf', { s: 20, f: '#241040', a: 'middle' }) + R(-78, 6, 116, 22, JA, 'rx="4"') + T(-20, 23, 'Mme Martin', { s: 18, f: '#241040' }) + T(98, 8, '?', { s: 34, f: '#a01c3c' }), 'drop')
        + IN(W / 2, tel ? 694 : 516, k.joint + 0.5, chip('Les pièces jointes : on les oublie', JA, tel ? 19 : 22), 'rise'),
      tick(t, $) {
        const flip = (id, a, retour) => { const A = $(id + 'a'), B = $(id + 'b'); if (!A || !B) return; const dedans = t >= a && t < retour, q = t >= retour ? cl((t - retour) / 0.45) : cl((t - a) / 0.45), sy2 = Math.abs(Math.cos(q * Math.PI)), neuf = t >= retour ? q < 0.5 : q >= 0.5 && dedans;
          A.setAttribute('transform', `scale(1 ${neuf ? 0 : sy2})`); B.setAttribute('transform', `scale(1 ${neuf ? sy2 : 0})`); A.style.opacity = neuf ? 0 : 1; B.style.opacity = neuf ? 1 : 0; };
        flip('n1', k.martin, k.remet + 0.6); flip('c1', k.compte, k.remet + 1.1);
        const ph = $('phrase'); if (ph) ph.textContent = t >= k.compte + 0.3 && t < k.remet + 1.1 ? 'CLIENT_1 demande un virement' : tel ? 'Mme Martin demande un virement' : 'Mme Martin demande un virement de son compte';
      },
    };
  };

  /* 10. Cent mille messages : un point pour cent messages. Puis cinq blocages à la loupe. */
  plans['Quatre innocents sur cinq'] = ({ k, W, H, tel }) => {
    const col = tel ? 25 : 50, lig = 1000 / col, px = tel ? 16 : 14.4, py = tel ? 10.2 : 13, ox = (W - col * px) / 2, oy = tel ? 196 : 186;
    const h = des(77), ordre = Array.from({ length: 1000 }, (_, i) => i); for (let i = 999; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
    const abus = ordre.slice(0, 5), faux = ordre.slice(5, 25);
    const pt = (i) => [ox + (i % col) * px, oy + Math.floor(i / col) * py];
    const chemin = (l, g = 0) => l.map((i) => { const [x, y] = pt(i); return `M${n(x + 2 - g)} ${n(y + 1 - g)}h${n(px * 0.6 + 2 * g)}v${n(py * 0.7 + 2 * g)}h${n(-px * 0.6 - 2 * g)}z`; }).join('');
    const grille_ = F(chemin(ordre), '#b9addd');
    const pub = R(-200, -50, 400, 100, '#fff3dc', `rx="16" ${ct(4)}`) + T(0, -12, 'Attrape 95 % des abus', { s: 27, f: '#241040' }) + T(0, 26, '2 % d’erreurs sur les messages normaux', { s: 19, f: '#6a2c5a', max: 372 });
    const gros = (c, i, t0) => { const x = tel ? 52 + i * 94 : 240 + i * 120, y = tel ? 530 : 436; return IN(x, y, t0, quille(tel ? 1.35 : 1.7, { c: c ? U('rouge') : U('quille') }) + G(0, 30, T(0, 0, c ? 'abus' : 'honnête', { s: tel ? 19 : 21, f: c ? '#ff8da3' : '#7ee0a4' })), 'rise'); };
    return {
      html: salle(W, H, tel ? 640 : 486, { a: 'ja', b: 'ro', graine: 5 })
        + IN(W / 2, tel ? 124 : 106, k.filtre, pub, 'drop', { z: k.compte })
        + qui(tel ? 240 : 160, tel ? 640 : 490, tel ? 220 : 250, k.filtre, 'Le vendeur', { qui: 'expert' }).replace('data-a=', `data-z="${k.compte}" data-a=`)
        + IN(W / 2, tel ? 252 : 206, k.excellent, chip('Excellent, non ?', JA, 26), 'stamp', { z: k.compte })
        + `<g data-fx="fade" data-a="${k.compte}" data-z="${k.quatre}">${R(ox - 14, oy - 14, col * px + 28, lig * py + 28, U('ecran'), `rx="16" stroke="#c9d0f0" stroke-width="4"`)}${grille_}`
        + `<g data-fx="fade" data-a="${k.abus}">${F(chemin(abus, 2.5), RG, `stroke="#fff" stroke-width="1.5"`)}</g><g data-fx="fade" data-a="${k.attrape}">${abus.map((i) => { const [x, y] = pt(i); return C(x + px / 2, y + py / 2, 11, 'none', `stroke="${JA}" stroke-width="3.5"`); }).join('')}</g>`
        + `<g data-fx="fade" data-a="${k.autres}" data-d="1.2">${F(chemin(faux, 2), JA, `stroke="${O}" stroke-width="1.5"`)}</g></g>`
        + IN(W / 2, tel ? 104 : 122, k.compte, chip(tel ? '100 000 messages|un carré = 100' : '100 000 messages, un carré = 100', CY, 22), 'pop', { z: k.quatre })
        + IN(tel ? 120 : 260, tel ? 660 : 494, k.abus, chip('500 abus', RG, 24), 'pop', { z: k.quatre })
        + IN(tel ? 350 : 690, tel ? 660 : 494, k.gens, chip(tel ? '2 000 honnêtes|bloqués' : '2 000 honnêtes bloqués', JA, 24), 'stamp', { z: k.quatre })
        + IN(W / 2, tel ? 268 : 150, k.quatre, chip(tel ? 'Sur cinq blocages…' : 'Sur cinq blocages…', JA, 30), 'pop', { z: k.fp })
        + many(5, (i) => gros(i === 0, i, k.quatre + 0.15 + i * 0.15))
        + IN(W / 2, tel ? 244 : 150, k.fp, terme('Faux positif', 'un innocent bloqué', RG, tel ? 360 : 380), 'stamp', { z: k.solution })
        + IN(W / 2, tel ? 244 : 150, k.solution, chip(tel ? 'Un 2e regard, seulement|sur les bloqués' : 'Un deuxième regard, seulement sur les bloqués', CY, 24), 'stamp')
        + `<g data-id="loupe" opacity="0">${C(0, 0, 56, '#bdf6ff', 'fill-opacity=".14" stroke="#e9e4ff" stroke-width="10"')}${L('M40 40L86 86', O, 24)}${L('M40 40L86 86', '#c97a1c', 16)}</g>`,
      tick(t, $) {
        const g = $('loupe'); if (!g) return; const p = pr(t, k.arretes - 0.6, 2.6, E.io), x0 = tel ? 60 : 240, x1 = tel ? 420 : 720, y = tel ? 452 : 340;
        g.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${y})`); g.style.opacity = t > k.solution + 0.3 ? 1 : 0;
      },
    };
  };

  /* 11. Tester sur deux paquets, observer sans bloquer, puis bloquer peu à peu. */
  plans['D\'abord sans siffler'] = ({ k, W, H, tel }) => {
    const rack = (titre, c, balles, a, x, y) => IN(x, y, a, R(-110, -150, 220, 190, '#150a2e', `rx="16" stroke="${c}" stroke-width="4"`) + rail(-100, -60, 100, -60, 8) + rail(-100, 22, 100, 22, 8) + balles.map((b, i) => G(-62 + (i % 3) * 62, -86 + Math.floor(i / 3) * 82, boule(23, b))).join('') + G(0, -176, chip(titre, c, 20)), 'rise', { z: k.ensuite - 0.3 });
    const x1 = tel ? 124 : 210, x2 = tel ? 356 : 750, yr = tel ? 330 : 300;
    const couloirs = (() => { const col = 10, w = tel ? 40 : 66, x0 = (W - col * w) / 2 + w / 2, y0 = tel ? 270 : 220; return many(20, (i) => { const x = x0 + (i % col) * w, y = y0 + Math.floor(i / col) * (tel ? 140 : 110); return G(x, y, R(-w / 2 + 5, -44, w - 10, 88, '#d99c5c', `rx="6" ${ct(2.5)}`) + L('M0 36v-52', '#b9773f', 2) + [-1, 0, 1].map((j) => G(j * (w * 0.2), -22 - (j ? 4 : 0), quille(0.19))).join('') + G(0, 30, boule(7, i % 3 ? 'turq' : 'rose')) + `<g data-id="r${i}">${rail(-w / 2 + 3, 0, w / 2 - 3, 0, 7, '#6a6496')}</g>`); }); })();
    const carnet = R(-70, -92, 140, 206, '#fff6e6', `rx="10" ${ct(3.5)}`) + R(-40, -104, 80, 26, U('acier'), `rx="6" ${ct(3)}`) + T(0, 102, 'ses notes', { s: 19, f: '#6a2c5a' }) + many(5, (i) => `<g data-fx="fade" data-a="${(k.note + i * 0.55).toFixed(2)}">${R(-52, -58 + i * 28, 66, 9, '#b09a80', 'rx="4"')}${G(36, -54 + i * 28, i % 3 === 1 ? ko(11) : ok(11))}</g>`);
    return {
      html: salle(W, H, tel ? 600 : 420, { a: 'cy', b: 'ja', graine: 21 })
        + rack(tel ? 'Vraies attaques' : 'Les vraies attaques', RG, ['rouge', 'rose', 'violet', 'rouge', 'or', 'rose'], k.attaques, x1, yr)
        + rack(tel ? 'Cas honnêtes' : 'Les cas honnêtes', '#7ee0a4', ['turq', 'turq', 'rose', 'turq', 'turq', 'violet'], k.cas, x2, yr)
        + IN(x1, tel ? 416 : 386, k.formes, chip('sous toutes leurs formes', RG, 19), 'pop', { z: k.medecin })
        + IN(...(tel ? [60, 520] : [356, 450]), k.medecin, bulle(tel ? 'Mon médecin a doublé ma|dose, est-ce normal ?' : 'Mon médecin a doublé ma dose, est-ce normal ?', '#7ee0a4', 'g', 20), 'pop', { z: k.ensuite - 0.3 })
        + IN(tel ? 240 : 480, tel ? 590 : 490, k.trompe, chip('C’est là qu’il se trompe le plus', JA, tel ? 19 : 22), 'stamp', { z: k.ensuite - 0.3 })
        + `<g data-fx="fade" data-a="${k.ensuite}" data-z="${k.cinq - 0.2}">${(tel ? piste(160, 220, 640, 90, 250, { rails: false, fleches: false }) : piste(380, 190, 520, 130, 330, { rails: false, fleches: false })).svg}`
        + G(tel ? 160 : 380, tel ? 430 : 360, `<path d="M-150 0H150" stroke="${CY}" stroke-width="16" stroke-linecap="round" stroke-dasharray="18 22" opacity=".65" data-amb="dash" data-m="26" data-p="1" data-ph="0"/>`)
        + G(tel ? 390 : 730, tel ? 350 : 310, carnet) + `<g data-id="bo">${boule(28, 'rose', { id: 'trous' })}</g></g>`
        + IN(W / 2, tel ? 130 : 110, k.shadow, terme('Shadow mode', 'il note, tu regardes : rien n’est bloqué', JA, tel ? 420 : 470), 'stamp', { z: k.cinq - 0.2 })
        + `<g data-fx="fade" data-a="${k.cinq - 0.2}">${couloirs}</g>`
        + IN(W / 2, tel ? 140 : 110, k.cinq, chip('Il bloque pour 5 clients sur 100', CY, tel ? 20 : 26), 'pop', { z: k.tous })
        + IN(W / 2, tel ? 140 : 110, k.tous, chip('Puis pour tous', CY, 30), 'stamp')
        + IN(W / 2, tel ? 590 : 462, k.contester, R(-150, -30, 300, 60, '#2faa6a', `rx="30" ${ct(3.5)}`) + T(0, 9, 'Et on peut contester', { s: 24 }), 'drop'),
      tick(t, $) {
        const b = $('bo'); if (b) { const p = ((t - k.note) / 2.4) % 1, v = p < 0 ? 0 : p; b.setAttribute('transform', `translate(${n(tel ? 160 : 380)} ${n(lerp(tel ? 620 : 505, tel ? 240 : 206, v))}) scale(${n(lerp(1, 0.55, v))}) rotate(${n(v * 600)})`); b.style.opacity = t > k.note ? 1 : 0; }
        for (let i = 0; i < 20; i++) { const r = $('r' + i); if (!r) continue; const on = (t >= k.cinq && i === 0) || t >= k.tous + i * 0.05, p = r.querySelectorAll('path'); p[0]?.setAttribute('stroke', on ? CY : '#6a6496'); p[2]?.setAttribute('stroke', on ? CY : '#6a6496'); }
      },
    };
  };

  /* 12. La serrure tombe en panne : fermée ou ouverte ? */
  plans['La serrure en panne'] = ({ k, W, H, tel }) => {
    const x1 = tel ? 124 : 250, x2 = tel ? 356 : 710, y = tel ? 450 : 420, w = tel ? 190 : 300;
    const portail = (ouvert, id) => R(-w / 2 - 14, -190, 18, 190, U('acier'), `rx="5" ${ct(3)}`) + R(w / 2 - 4, -190, 18, 190, U('acier'), `rx="5" ${ct(3)}`) + R(-w / 2 - 14, -210, w + 28, 24, U('caisse'), `rx="8" ${ct(3)}`) + `<g data-id="${id}">${grille(-w / 2 + 14, w / 2 - 14, -4, 150)}</g>`;
    const gyro = C(0, 0, 18, OR, ct(3)) + AMB('flick', 0.9, 0.9, C(0, 0, 42, U('h-or'))) + R(-22, 16, 44, 12, U('acier'), ct(3));
    const serrure = K(0, 0, 2.2, cadenas(1, '#c9b8f2')) + L('M-14 6l12 16-8 14 16 22', O, 7) + AMB('flick', 1, 0.4, L('M44-22l22-14M54 6h28M40 34l18 16', JA, 7));
    const prise = R(-36, -30, 72, 60, '#e9e4ff', `rx="10" ${ct(3.5)}`) + C(-13, 0, 6, O) + C(13, 0, 6, O);
    const fiche = R(-22, -20, 44, 40, '#2a1a4a', `rx="8" ${ct(3)}`) + L('M-8-20v-16M8-20v-16', '#c9d0f0', 7) + L('M0 20q0 40 44 40', '#2a1a4a', 10);
    return {
      html: salle(W, H, tel ? 452 : 422, { a: 'or', b: 'cy', graine: 33 })
        + IN(W / 2, tel ? 310 : 260, k.serrure, serrure, 'drop', { z: k.paiement - 0.3 })
        + IN(W / 2, tel ? 150 : 110, k.question, chip(tel ? 'En panne : la porte reste|ouverte, ou fermée ?' : 'En panne : la porte reste ouverte, ou fermée ?', JA, 24), 'stamp', { z: k.paiement - 0.3 })
        + IN(W / 2, tel ? 520 : 440, k.avant, chip('Il faut le décider avant', CY, 24), 'rise', { z: k.paiement - 0.3 })
        + `<g data-fx="fade" data-a="${k.paiement - 0.3}" data-z="${k.danger - 0.3}">${IN(x1, y, k.paiement, portail(false, 'g1') + G(0, -92, cadenas(1.1)) + G(0, 38, chip('Paiement', CY, 22)), 'rise')}`
        + IN(x2, y, k.politesse, portail(true, 'g2') + G(0, 38, chip(tel ? 'Politesse' : 'Filtre de politesse', OR, 22)), 'rise')
        + IN(x1, tel ? 168 : 130, k.closed, terme('Fail closed', 'fermée : on attend', CY, tel ? 220 : 300), 'stamp') + IN(x2, tel ? 168 : 130, k.open, terme('Fail open', 'ouverte, avec|une alerte', OR, tel ? 220 : 300), 'stamp') + IN(x2 + (tel ? 70 : 150), y - 226, k.open, gyro, 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.danger - 0.3}" data-d=".5">${salle(W, H, tel ? 470 : 430, { a: 'ro', b: 'ro', graine: 44 })}`
        + G(W / 2, tel ? 470 : 430, portail(true, 'g3')) + G(tel ? 74 : 130, tel ? 530 : 356, prise) + `<g data-id="fiche">${fiche}</g>`
        + many(12, (i) => `<g data-id="pc${i}" opacity="0">${piece(15)}</g>`)
        + IN(W / 2, tel ? 128 : 96, k.danger, chip(tel ? 'Le vrai danger : une porte|ouverte sans le vouloir' : 'Le vrai danger : la porte ouverte que personne n’a voulue', RG, 23), 'stamp', { z: k.reglage })
        + IN(W / 2, tel ? 206 : 160, k.plante, chip('Le contrôle plante, il ne dit rien', JA, 20), 'rise', { z: k.reglage })
        + IN(W / 2, tel ? 128 : 96, k.reglage, chip(tel ? 'C’est souvent le réglage|de départ : change-le' : 'C’est souvent le réglage de départ : change-le', JA, 23), 'stamp', { z: k.teste })
        + IN(W / 2, tel ? 128 : 96, k.teste, chip(tel ? 'Débranche-le un jour calme|et regarde' : 'Débranche le contrôle un jour calme, et regarde', CY, 23), 'stamp') + '</g>',
      tick(t, $) {
        $('g2')?.setAttribute('transform', `translate(0 ${n(-130 * pr(t, k.politesse + 0.6, 0.9, E.io))})`);
        $('g3')?.setAttribute('transform', `translate(0 ${n(-128 * pr(t, k.part - 0.4, 1.2, E.io))})`);
        const f = $('fiche'); if (f) { const p = pr(t, k.debranche, 0.8, E.io); f.setAttribute('transform', `translate(${n((tel ? 74 : 130) + 70 * p)} ${n((tel ? 530 : 356) + 44 * p)})`); }
        for (let i = 0; i < 12; i++) { const c = $('pc' + i); if (!c) continue; const a = (t < k.teste ? k.part : k.argent) + i * 0.22, p = ((t - a) / 2.4); c.setAttribute('transform', `translate(${n(W / 2 + Math.sin(i * 7) * 60 + p * (tel ? 150 : 300))} ${n((tel ? 450 : 410) + p * p * 120 - Math.sin(cl(p) * Math.PI) * 40)}) rotate(${n(p * 500)})`); c.style.opacity = p > 0 && p < 1 && (t < k.teste ? t < k.reglage : t >= k.argent) ? 1 : 0; }
      },
    };
  };

  /* 13. En même temps : deux pistes côte à côte, et un feu vert au bout. */
  plans['Sans faire la queue'] = ({ k, W, H, tel }) => {
    const x0 = tel ? 30 : 100, x1 = tel ? 358 : 760, yA = tel ? 330 : 240, yB = tel ? 460 : 370;
    const voie = (y) => R(x0, y - 34, x1 - x0, 68, '#d99c5c', `rx="8" ${ct(3)}`) + L(`M${x0 + 10} ${y - 10}H${x1 - 10}M${x0 + 10} ${y + 12}H${x1 - 10}`, '#b9773f', 2) + rail(x0, y - 42, x1, y - 42, 7) + rail(x0, y + 42, x1, y + 42, 7);
    const feu = R(-34, -86, 68, 172, '#14102a', `rx="20" stroke="#c9b8f2" stroke-width="5"`) + C(0, -44, 24, RG, 'data-id="rouge"') + C(0, 40, 24, '#14502a', 'data-id="vert"');
    const chrono = C(0, 0, 44, '#fff3dc', ct(5)) + C(0, -50, 8, '#c9d0f0', ct(3)) + AMB('spin', 140, 1, L('M0 0V-32', '#e2364f', 7)) + C(0, 0, 6, O);
    return {
      html: salle(W, H, tel ? 560 : 440, { a: 'cy', b: 'ja', graine: 51 })
        + IN(W / 2, tel ? 280 : 256, k.ralentit, K(0, 0, 1.6, chrono), 'pop', { z: k.lieu }) + IN(W / 2, tel ? 420 : 380, k.pas, chip('Pas forcément', '#7ee0a4', 30), 'stamp', { z: k.lieu })
        + IN(W / 2, tel ? 150 : 130, k.ralentit, chip('Et tous ces contrôles, ça ralentit ?', JA, tel ? 19 : 25), 'rise', { z: k.meme })
        + `<g data-fx="fade" data-a="${k.lieu}" data-z="${k.meme}">${voie((yA + yB) / 2)}${G((x0 + x1) / 2 - (tel ? 82 : 170), (yA + yB) / 2, chip('Vérifier', CY, 24))}${G((x0 + x1) / 2 + (tel ? 82 : 170), (yA + yB) / 2, chip('puis répondre', OR, 24))}${G(W / 2, (yA + yB) / 2 + 90, chip('L’un après l’autre', RG, 22))}</g>`
        + `<g data-fx="fade" data-a="${k.meme}">${voie(yA)}${voie(yB)}${G(x1 + (tel ? 66 : 80), (yA + yB) / 2, feu)}<g data-id="a">${boule(28, 'turq', { id: 'ta' })}</g><g data-id="b">${boule(28, 'or', { id: 'tb' })}</g></g>`
        + IN(tel ? 180 : 330, yA - 76, k.lit, chip('Le filtre lit la question', CY, 22), 'rise') + IN(tel ? 180 : 330, yB - 76 + (tel ? 10 : 8), k.prepare, chip('Claude prépare sa réponse', OR, 22), 'rise')
        + IN(W / 2, tel ? 150 : 104, k.meme, chip('En même temps', JA, 30), 'stamp', { z: k.feu })
        + IN(W / 2, tel ? 150 : 104, k.feu, chip('Rien ne sort avant le feu vert', JA, tel ? 22 : 30), 'stamp')
        + IN(tel ? 120 : 310, tel ? 590 : 480, k.mot, chip('Pas un mot', RG, 22) + G(tel ? 84 : 110, 0, ko(18)), 'pop') + IN(tel ? 340 : 620, tel ? 590 : 480, k.remb, chip(tel ? 'Surtout pas de|remboursement' : 'Surtout pas un remboursement', RG, 22), 'pop'),
      tick(t, $) {
        const place = (nom, trou, y, a, dur) => { const b = $(nom); if (!b) return; const p = pr(t, a, dur, E.io); b.setAttribute('transform', `translate(${n(lerp(x0 + 34, x1 - 34, p))} ${y})`); $(trou)?.setAttribute('transform', `rotate(${n(p * 900)})`); };
        const vert = t >= k.remb + 1.4;
        place('a', 'ta', yA, k.lit - 0.3, Math.max(2, k.feu - k.lit)); place('b', 'tb', yB, k.prepare - 0.3, Math.max(2, k.feu - k.prepare));
        $('rouge')?.setAttribute('fill', vert ? '#5a1424' : RG); $('vert')?.setAttribute('fill', vert ? '#4be38a' : '#14502a');
      },
    };
  };

  /* 14. Le défi : l'écran de score pose la question, trois pistes répondent. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options;
    const serveur = (i) => R(-34, -120, 68, 120, U('caisse'), `rx="8" ${ct(3.5)}`) + many(4, (j) => R(-24, -106 + j * 26, 48, 16, '#0a0518', 'rx="3"') + C(-14, -98 + j * 26, 4, (i + j) % 3 ? '#7ee0a4' : JA));
    const etiq = F('M-56-26H42L58 0 42 26H-56z', JA, ct(3)) + C(46, 0, 4, O) + T(-8, -3, 'à|supprimer', { s: 19, f: '#241040', max: 100 });
    const n_ = tel ? 4 : 6, sx = (i) => (tel ? 66 + i * 116 : 250 + i * 118), sy = tel ? 420 : 410;
    const ry = (i) => (tel ? 300 + i * 100 : 236 + i * 84), rw = tel ? 444 : 700;
    const rangee = (it, i) => IN(W / 2, ry(i), it.a, R(-rw / 2, -34, rw, 68, '#d99c5c', `rx="14" ${ct(3.5)}`) + L(`M${-rw / 2 + 16}-14H${rw / 2 - 16}M${-rw / 2 + 16} 14H${rw / 2 - 16}`, '#b9773f', 2) + rail(-rw / 2 + 4, -40, rw / 2 - 4, -40, 6) + G(-rw / 2 + 36, 0, boule(24, ['rose', 'turq', 'violet'][i])) + R(-rw / 2 + 70, -24, rw - 140, 48, '#140b2a', 'rx="12" fill-opacity=".92"') + T(0, 8, it.txt, { s: tel ? 20 : 25, max: rw - 160 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 36, ry(i), it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 36, ry(i), it.mal, ko(24), 'stamp') : '');
    return {
      html: salle(W, H, tel ? 600 : 470, { a: 'ro', b: 'cy', graine: 61 })
        + `<g data-fx="fade" data-a="0" data-z="${k.un - 0.4}">${many(n_, (i) => G(sx(i), sy, serveur(i)))}${qui(tel ? 240 : 100, tel ? 640 : 506, tel ? 160 : 190, k.agent, 'L’agent', { qui: 'robot' })}`
        + IN(W / 2, tel ? 150 : 130, k.agent, chip(tel ? 'Chaque jour : 300 serveurs|de test à supprimer' : 'Chaque jour, il supprime 300 serveurs de test', CY, 23), 'pop', { z: k.etiquette })
        + many(3, (i) => IN(sx(i), sy - 132, k.agent + 0.8 + i * 0.25, etiq, 'drop'))
        + IN(sx(n_ - 1), sy - 132, k.etiquette, etiq, 'drop') + IN(sx(n_ - 1), sy - 204, k.reel, chip('Un vrai !', RG, 24), 'stamp')
        + IN(W / 2, tel ? 150 : 130, k.etiquette, chip(tel ? 'Une étiquette suffit|à le tromper' : 'Une simple étiquette suffit à le tromper', RG, 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.un - 0.4}" data-z="${k.mefier - 0.3}">${IN(W / 2, tel ? 160 : 124, k.un - 0.4, ecran(tel ? 420 : 640, tel ? 100 : 96) + T(0, 2, tel ? 'Comment l’empêcher|d’effacer un vrai serveur ?' : 'Comment l’empêcher d’effacer un vrai serveur ?', { s: tel ? 22 : 26 }), 'pop')}${items.map(rangee).join('')}</g>`
        + `<g data-fx="fade" data-a="${k.mefier - 0.3}" data-z="${k.droits - 0.3}">${IN(tel ? 120 : 250, tel ? 400 : 420, k.mefier, panneau('Méfie-toi|des étiquettes', tel ? 200 : 260, 110, 100), 'drop')}${IN(tel ? 146 : 250, tel ? 140 : 150, k.mefier, chip('Se méfier : un panneau', RO, 20), 'pop')}`
        + IN(tel ? 360 : 700, tel ? 400 : 416, k.validations, many(12, (i) => R(-66 + (i % 2) * 7, -14 - i * 13, 128, 14, '#fff6e6', ct(2))) + G(2, -190, chip('300 par jour', JA, 24)), 'leve')
        + IN(tel ? 240 : 480, tel ? 560 : 430, k.lit, perso('employe', tel ? 150 : 180) + G(54, -150, neon(0, 0, 'zzz', 38, VI)) + G(0, 14, plaque(tel ? 'Plus personne ne lit' : 'Au bout d’une semaine, plus personne ne lit', '', 19)), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.droits - 0.3}">${IN(W / 2, tel ? 150 : 124, k.droits, chip(tel ? 'Le droit de supprimer :|dans les tests, nulle part ailleurs' : 'Le droit de supprimer : dans les tests, nulle part ailleurs', CY, 23), 'stamp')}`
        + IN(tel ? 130 : 270, tel ? 430 : 420, k.droits, R(-100, -170, 200, 170, '#0b3a55', `rx="16" stroke="${CY}" stroke-width="5"`) + G(0, -100, many(3, (i) => G(-60 + i * 60, 0, K(0, 0, 0.6, serveur(i))))) + G(0, -38, chip('Tests', CY, 22)), 'pop')
        + IN(tel ? 360 : 690, tel ? 430 : 420, k.droits + 0.4, R(-100, -170, 200, 170, '#2a1250', `rx="16" stroke="${RG}" stroke-width="5" stroke-dasharray="12 12"`) + G(0, -92, cadenas(1.6)) + G(0, -14, T(0, 0, 'Le reste', { s: 22 })), 'pop')
        + IN(tel ? 130 : 110, tel ? 566 : 350, k.droits + 0.9, etiq, 'pop') + IN(W / 2, tel ? 650 : 506, k.porte, chip(tel ? 'La porte du grand bassin|n’existe plus' : 'La porte du grand bassin n’existe plus', JA, 23), 'stamp') + '</g>',
    };
  };

  /* 15. À retenir : le faux service financier revient, la caisse dit la même chose. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const cx = W / 2, cy = tel ? 330 : 240;
    const essais = [[k.francais, 'En français', 'rose'], [k.portugais, 'Em português', 'turq'], [k.photo, 'En photo', 'violet']];
    const dep = (i) => (tel ? [60 + i * 180, 700] : [60, 120 + i * 140]), mur = (i) => (tel ? [110 + i * 130, cy + 112] : [cx - 170, 190 + i * 60]);
    return {
      html: salle(W, H, tel ? 520 : 430, { a: 'ja', b: 'ro', graine: 71 })
        + `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${G(cx + (tel ? 0 : 140), cy, R(-82, -20, 164, 66, '#7a3f2c', `rx="8" ${ct(4)}`) + R(-92, -34, 184, 18, '#c97a1c', `rx="5" ${ct(3.5)}`) + R(-30, -76, 60, 42, U('ecran'), `rx="6" stroke="#c9d0f0" stroke-width="4"`) + T(0, -46, '€', { s: 30, f: '#7ee0a4' }) + T(0, 27, 'La caisse', { s: 24 }))}`
        + (tel ? rail(40, cy + 80, 440, cy + 80, 16, CY) : rail(cx - 130, 130, cx - 130, 360, 16, CY))
        + essais.map(([a, txt, c], i) => `<g data-id="e${i}" opacity="0">${boule(30, c)}</g>` + IN(...(tel ? [dep(i)[0] + 10, 640 - (i % 2) * 50] : [180, 124 + i * 140]), a, chip(txt, [RO, CY, VI][i], 20), 'pop', { z: k.retiens - 0.5 })).join('')
        + IN(cx + (tel ? 0 : 140), cy - (tel ? 120 : 106), k.plafond, chip('Plafond : 200 €', CY, tel ? 30 : 34), 'stamp')
        + qui(tel ? 74 : 840, tel ? 398 : 500, tel ? 134 : 180, k.hesite, 'Claude', { qui: 'robot' })
        + IN(cx, tel ? 108 : 80, k.faux, chip('Le faux service financier réessaie', RG, tel ? 20 : 24), 'rise', { z: k.facher })
        + IN(cx, tel ? 108 : 80, k.facher, chip('Personne n’a eu besoin de se fâcher', '#7ee0a4', tel ? 19 : 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.retiens - 0.3}">${IN(cx, tel ? 110 : 92, k.retiens, neon(0, 0, 'Retiens', tel ? 46 : 52, JA), 'pop')}`
        + [[k.barriere, 'La barrière là où|tout le monde passe', CY, grille(-52, 52, 34, 74)], [k.filtres, 'Les filtres pour|les cas flous', JA, G(0, 56, perso('gardien', 118))], [k.avance, 'La panne décidée|d’avance', RG, cadenas(1.1)]].map(([a, txt, c, ico], i) => { const x = tel ? cx : 180 + i * 300, y = tel ? 240 + i * 160 : 300; return IN(x, y, a, R(tel ? -200 : -138, tel ? -66 : -130, tel ? 400 : 276, tel ? 132 : 260, '#150a2e', `rx="20" stroke="${c}" stroke-width="4"`) + R(tel ? -200 : -138, tel ? -66 : -130, tel ? 400 : 276, tel ? 132 : 260, 'none', `rx="20" stroke="${c}" stroke-width="16" opacity=".14"`) + G(tel ? -128 : 0, tel ? 2 : -38, ico) + T(tel ? 58 : 0, tel ? -6 : 62, txt, { s: tel ? 24 : 26, max: tel ? 250 : 250 }), 'rise'); }).join('') + '</g>',
      tick(t, $) {
        essais.forEach(([a], i) => { const b = $('e' + i); if (!b) return; const p = pr(t, a - 0.2, 0.8, E.in), r = pr(t, a + 0.6, 0.7, E.out), d = dep(i), m = mur(i); b.setAttribute('transform', `translate(${n(lerp(d[0], m[0], p) + (tel ? 0 : -70 * r))} ${n(lerp(d[1], m[1], p) + (tel ? 70 * r : 0))}) rotate(${n(p * 600 - r * 200)})`); b.style.opacity = t > a - 0.2 && t < k.retiens - 0.3 ? 1 : 0; });
      },
    };
  };

  /* Un titre trop long pour le téléphone, coupé en deux à l'espace le plus proche du milieu. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  /* 16. Trois pistes pour aller plus loin, cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    return {
      html: salle(W, H, tel ? 620 : 470, { graine: 81 }) + IN(W / 2, tel ? 140 : 100, 0, neon(0, 12, 'Pour aller plus loin', tel ? 34 : 44, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 280 : 200) + i * (tel ? 130 : 100), x.a, `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -52 : -40, w, tel ? 104 : 80, '#d99c5c', `rx="18" ${ct(3.5)}`)}${rail(-w / 2 + 6, tel ? -58 : -46, w / 2 - 6, tel ? -58 : -46, 6)}${R(-w / 2 + 66, tel ? -42 : -31, w - 120, tel ? 84 : 62, '#140b2a', 'rx="12" fill-opacity=".94"')}${G(-w / 2 + 34, 0, boule(25, ['rose', 'turq', 'violet'][i]))}${T(10, tel ? -12 : -7, x.quoi, { s: 19, w: 600, f: '#d9c4ee', max: w - 150 })}${T(10, tel ? (x.titre.length > 26 ? 12 : 20) : 20, tel && x.titre.length > 26 ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, max: w - 150 })}${T(w / 2 - 30, 10, '›', { s: 40, f: '#241040' })}</a>`, 'gauche')).join(''),
    };
  };

  /* Le passage d'un plan à l'autre : une boule traverse la piste et découvre la scène suivante. */
  const dessus = ({ W }) => ({ html: `<rect x="0" y="0" width="${W}" height="66" fill="url(#fg-voile)"/><linearGradient id="fg-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#0a0518" stop-opacity=".92"/><stop offset="1" stop-color="#0a0518" stop-opacity="0"/></linearGradient><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const r = tel ? 66 : 84, x = lerp(-r - 40, W + r + 40, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = `<rect x="-16" y="0" width="16" height="${H}" fill="#4be3df" opacity=".85"/><rect x="-46" y="0" width="30" height="${H}" fill="#4be3df" opacity=".18"/><g class="b" transform="translate(0 ${H - r - 26})">${boule(r, 'turq')}</g>`; }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
    const b = g.querySelector('.b'); b.setAttribute('transform', `translate(0 ${H - r - 26}) rotate(${n((x / r) * 57.3)})`);
  }

  FM.films['garde-fous'] = { defs, plans, dessus, passage, dur: 0.85 };
})();
