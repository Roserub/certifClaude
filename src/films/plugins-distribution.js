/* « Emballer et distribuer des workflows Claude Code », film « l'expédition » : l'entrepôt du décor de la leçon, caisses de bois
   à coins verts, étiquettes de version, tapis roulant et store rouge de la marketplace. La méthode voyage en caisse jusqu'aux cuisines. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#pl-f-${id})`;
  const INK = '#1c0d12', CREME = '#fff3d8', PALE = '#a8d0cc', OR = '#ffd36b', VERT = '#6dffb4', TQ = '#45b3a4', RG = '#ff7d6c', BL = '#6fb0ff', VI = '#c3a0ff', BRUN = '#5a3a1c';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="pl-f-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('mur', ['#081c23', '#12363e', '#2a5558']) + lg('bois', ['#e7ab6a', '#93542a']) + lg('bois2', ['#8a4e27', '#54290f'], 1, 0) + lg('vert', ['#45b3a4', '#14534e']) + lg('rouge', ['#ff7d6c', '#9c2338']) + lg('creme', ['#fff6dd', '#d9b98a']) + lg('bleu', ['#6fb0ff', '#234a9e'], 1, 1) + lg('violet', ['#c3a0ff', '#55349c'], 1, 1) + lg('acier', ['#eef5f6', '#8fb0b4', '#3d5c63']) + lg('or', ['#ffe7a4', '#e4a93a', '#8a5a14'], 0.6, 1) + lg('ardoise', ['#163a40', '#0a1f25'])
    + `<radialGradient id="pl-f-lampe"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>`;

  /* ---------- Les pièces de l'entrepôt ---------- */
  const clou = (x, y) => C(x, y, 4.5, U('or'), ct(1.5));
  /* Une étiquette de version, centrée. */
  const etiq = (v, k = 1) => K(0, 0, k, R(-50, -24, 100, 48, U('creme'), `rx="8" ${ct(3)}`) + C(-36, 0, 5, INK) + T(8, 10, v, { s: 30, f: '#2a1430', w: 900 }));
  /* Une caisse de bois à coins verts, le fond en (0,0). */
  const caisse = (w = 150, h = 110, v = '', o = {}) => EL(6, 2, w * 0.6, 7, '#02090a', 'opacity=".55"') + F(`M${-w / 2} ${-h}l16-14h${w}l-16 14z`, '#f2c58a', ct(3)) + F(`M${w / 2} ${-h}l16-14v${h}l-16 14z`, U('bois2'), ct(3)) + R(-w / 2, -h, w, h, U('bois'), ct(3.5))
    + many(Math.floor(h / 30), (i) => L(`M${-w / 2 + 4} ${-h + 28 + i * 30}h${w - 8}`, '#7a4220', 2.5)) + [-w / 2, w / 2 - 16].map((x) => R(x, -h, 16, h, U('vert'), ct(2.5)) + clou(x + 8, -h + 10) + clou(x + 8, -10)).join('') + R(-w / 2, -h - 5, w, 11, '#f0bd80', ct(2.5))
    + (v ? G(0, -h * 0.44, etiq(v, o.k || Math.max(0.72, Math.min(1, (w - 40) / 104)))) : '');
  /* Caisse ouverte : le couvercle relevé. */
  const ouverte = (w, h) => F(`M${-w / 2} ${-h}L${-w / 2 - 34} ${-h - 62}l${w * 0.9} -12L${w / 2 - 16} ${-h}z`, U('bois'), ct(3)) + caisse(w, h);
  const panneau = (w, h, o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#02090a', 'rx="12" opacity=".45"') + R(-w / 2, -h / 2, w, h, U(o.f || 'ardoise'), `rx="12" stroke="${o.c || TQ}" stroke-width="${o.e || 3.5}"`) + (o.nu ? '' : clou(-w / 2 + 14, -h / 2 + 14) + clou(w / 2 - 14, -h / 2 + 14));
  const note = (txt, c = TQ, s = 22, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 36, h = li.length * s * 1.2 + s * 0.8; return R(-w / 2 + 4, -h / 2 + 5, w, h, '#02090a', 'rx="12" opacity=".5"') + R(-w / 2, -h / 2, w, h, o.f || '#0d2a2c', `rx="12" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.24, txt, { s, f: o.tf || CREME, w: 750, max: w - 16 }); };
  /* Une grande étiquette de colis : le mot officiel et sa légende. */
  const terme = (mot, sous, l = 420) => R(-l / 2 + 5, -50 + 7, l, 108, '#02090a', 'rx="12" opacity=".5"') + F(`M${-l / 2 + 30} -54H${l / 2}V54H${-l / 2 + 30}L${-l / 2} 20V-20z`, U('creme'), ct(3.5)) + C(-l / 2 + 22, 0, 8, '#14534e', ct(2.5)) + R(-l / 2 + 42, -44, l - 52, 88, 'none', 'rx="6" stroke="#a87c45" stroke-width="2" stroke-dasharray="8 6"') + T(14, 0, mot, { s: 40, f: '#2a1430', w: 900, max: l - 80 }) + T(14, 33, sous, { s: 20, f: BRUN, w: 700, max: l - 66 });
  /* Un tampon encreur. */
  const tampon = (txt, c, s = 28) => { const li = String(txt).split('|'), w = Math.max(...li.map((x) => x.length)) * s * 0.6 + 40, h = li.length * s * 1.18 + s * 0.9; return R(-w / 2, -h / 2, w, h, '#fff6dd', `rx="10" stroke="${c}" stroke-width="7"`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 'none', `rx="5" stroke="${c}" stroke-width="2.5"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: c, w: 900, max: w - 22 }); };
  const feuille = (w, h) => R(-w / 2 + 5, -h / 2 + 6, w, h, '#02090a', 'rx="8" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('creme'), `rx="8" ${ct(3)}`);
  const lignesP = (x, y, w, q, pas = 16) => many(q, (i) => R(x, y + i * pas, w - (i % 3) * w * 0.15, 6, '#a88c60', 'rx="3"'));
  const crochet = () => { const d = 'M4 34V-18c0-12-8-16-8-24a10 10 0 1 1 14 9M4-4c1 18-30 20-30 0'; return L(d, INK, 14) + L(d, U('acier'), 8) + R(-7, 30, 22, 16, U('rouge'), `rx="4" ${ct(2.5)}`); };
  const livre = () => R(-30, -40, 60, 78, U('bleu'), `rx="4" ${ct(3)}`) + F('M30-40l10 8v78l-10-8z', '#c9b48c', ct(2.5)) + R(-16, -26, 32, 22, U('or'), `rx="3" ${ct(2)}`) + L('M-22-40v78', '#fff', 5, 'opacity=".25"');
  const prise = () => L('M0 20C0 44 22 40 18 56', INK, 13) + L('M0 20C0 44 22 40 18 56', '#1d8a72', 7) + R(-17, -44, 8, 26, U('or'), `rx="3" ${ct(2.5)}`) + R(9, -44, 8, 26, U('or'), `rx="3" ${ct(2.5)}`) + F('M-28-18H28V-2Q28 22 8 26V34H-8V26Q-28 22-28-2z', U('vert'), ct(3));
  const bol = () => F('M-38-6H38Q34 32 0 32Q-34 32-38-6z', U('creme'), ct(3)) + EL(0, -6, 38, 9, '#e9d2a0', ct(3));
  const flamme = (k = 1) => K(0, 0, k, AMB('pulse', 0.07, 0.6, F('M0-48C18-26 26-14 20 4C14 22-14 22-20 4C-26-14-10-16-10-32C-2-26 0-22 2-18C8-26 6-36 0-48z', '#ff9d3c', ct(3)) + F('M0-18C8-8 12-2 8 6C4 14-6 14-9 6C-12-4-2-6 0-18z', '#ffe27a')));
  /* La sécurité du gaz : une vanne rouge sur son tuyau. */
  const vanne = (k = 1) => K(0, 0, k, L('M-62 22H62', INK, 22) + L('M-62 22H62', U('acier'), 15) + R(-16, 4, 32, 36, U('or'), `rx="6" ${ct(3)}`) + R(-5, -22, 10, 28, U('acier'), ct(2)) + C(0, -30, 27, 'none', `stroke="${INK}" stroke-width="14"`) + C(0, -30, 27, 'none', `stroke="${RG}" stroke-width="8"`) + L('M-24-30H24M0-54V-6', RG, 6) + C(0, -30, 7, RG, ct(2.5)));
  const bocal = (c) => R(-20, -46, 40, 46, '#dff4f0', `rx="8" ${ct(2.5)}`) + R(-16, -30, 32, 26, c, 'rx="5"') + R(-16, -57, 32, 13, U('or'), `rx="3" ${ct(2.5)}`);
  const cle = (k = 1) => K(0, 0, k, C(0, 0, 17, 'none', `stroke="${INK}" stroke-width="13"`) + C(0, 0, 17, 'none', `stroke="${OR}" stroke-width="8"`) + L('M19 0H66M50 0v15M64 0v13', INK, 13) + L('M19 0H66M50 0v15M64 0v13', OR, 8));
  const cadenas = () => L('M-16-2v-18a16 16 0 0 1 32 0V-2', INK, 13) + L('M-16-2v-18a16 16 0 0 1 32 0V-2', '#e2f0f0', 7) + R(-26, -4, 52, 44, U('or'), `rx="8" ${ct(3)}`) + C(0, 13, 6, INK) + R(-3, 14, 6, 14, INK);
  /* Une cuisine : hotte, fourneau et casseroles, le sol en (0,0). */
  const cuisine = (w = 220, o = {}) => EL(0, 2, w * 0.56, 7, '#02090a', 'opacity=".5"') + F(`M${-w * 0.3} -212h${w * 0.6}l22 38h${-w * 0.6 - 44}z`, U('acier'), ct(3)) + R(-w * 0.12, -236, w * 0.24, 26, U('acier'), ct(2.5))
    + R(-w / 2, -78, w, 78, U('acier'), `rx="6" ${ct(3)}`) + R(-w / 2 - 6, -88, w + 12, 14, '#dcecee', `rx="5" ${ct(3)}`) + R(-w / 2 + 14, -62, w * 0.34, 46, '#0d2a2c', `rx="5" ${ct(2.5)}`) + [0, 1, 2].map((i) => C(w * 0.08 + i * 22, -54, 6, [RG, OR, VERT][i], ct(2))).join('')
    + (o.sans ? '' : G(-w * 0.2, -88, R(-30, -34, 60, 34, U('rouge'), `rx="7" ${ct(3)}`) + L('M-40-30h10M30-30h10', INK, 6) + AMB('bob', 4, 1.7, L('M-8-44q8-10 0-20M12-42q8-10 0-20', '#fff', 3, 'opacity=".45"'))));
  /* Une assiette et son plat. */
  const plat = (c, k = 1) => K(0, 0, k, EL(0, 4, 44, 13, CREME, ct(3)) + F('M-26 0C-22-26 22-26 26 0z', c, ct(3)) + C(-8, -12, 4, '#3f9e5f') + C(9, -8, 4, '#d9466b'));
  const ecran = (w, h, corps) => R(-w / 2, -h / 2, w, h, U('acier'), `rx="12" ${ct(3.5)}`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, '#06181c', 'rx="7"') + corps + R(-14, h / 2, 28, 18, U('acier'), ct(2.5)) + R(-48, h / 2 + 16, 96, 10, U('acier'), `rx="4" ${ct(2.5)}`);
  const store = (w, nom) => { const q = 6, b = w / q; return R(-w / 2 + 10, 0, 12, 170, U('acier'), ct(3)) + R(w / 2 - 22, 0, 12, 170, U('acier'), ct(3)) + many(q, (i) => { const x = -w / 2 + i * b, c = i % 2 ? U('creme') : U('rouge'); return F(`M${x + b * 0.1} -50H${x + b * 0.9}L${x + b} 4H${x}z`, c, ct(3)) + F(`M${x} 4h${b}q0 ${b * 0.5}-${b / 2} ${b * 0.5}t-${b / 2}-${b * 0.5}z`, c, ct(3)); }) + R(-w / 2, -62, w, 16, U('or'), `rx="7" ${ct(3)}`) + (nom ? R(-w * 0.34, -112, w * 0.68, 46, U('bois'), `rx="9" ${ct(3)}`) + T(0, -79, nom, { s: 28, f: CREME, w: 900, max: w * 0.64 }) : ''); };
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, 10, note(nom, OR, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});

  /* ================= Le décor : l'entrepôt, ses lampes, le tapis roulant ================= */
  const SOL = (tel) => (tel ? 652 : 476);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(91);
    const planches = many(Math.ceil(W / 48), (i) => R(i * 48, 0, 3, sol, '#fff', 'opacity=".035"') + R(i * 48 + 22, 0, 18, sol, '#000', 'opacity=".1"'));
    const piles = many(tel ? 5 : 9, (i) => { const x = i * (W / (tel ? 4.4 : 8.4)) + h() * 20 - 10, q = 1 + Math.floor(h() * 3); return many(q, (j) => R(x + j * 5, sol - 46 - j * 46, 60 + h() * 14, 42, '#1d4248', 'rx="3" stroke="#0d2a2e" stroke-width="3"') + R(x + j * 5 + 22, sol - 46 - j * 46, 14, 42, '#2a555a')); });
    const lampes = (tel ? [70, 410] : [170, 480, 790]).map((x, i) => F(`M${x - 14} 74L${x - 120} ${sol}H${x + 120}L${x + 14} 74z`, '#ffd9a0', 'opacity=".05"') + G(x, 0, AMB('sway', 1.2, 5 + i, L('M0 0V58', '#0a1d22', 4) + F('M-24 76Q-20 56 0 56Q20 56 24 76z', U('vert'), ct(3)) + C(0, 78, 30, U('lampe')) + EL(0, 77, 9, 5, '#fff3c8'), i * 0.3))).join('');
    const tapis = R(-10, sol + 4, W + 20, 40, '#0f2b2f', ct(3)) + L(`M-10 ${sol + 7}H${W + 10}`, '#8fb0b4', 5) + L(`M-10 ${sol + 41}H${W + 10}`, '#8fb0b4', 5) + many(Math.ceil(W / 46) + 1, (i) => G(i * 46 + 8, sol + 24, C(0, 0, 13, U('acier'), ct(2.5)) + AMB('spin', 70, 1, L('M-9 0H9M0-9V9', '#14534e', 3)))) ;
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + planches + L(many(Math.ceil(W / 60) + 1, (i) => `M${i * 60} 46l30 24l30-24`), '#1c3b40', 4) + L(`M0 70H${W}`, '#1c3b40', 7) + piles + lampes
        + R(-10, sol, W + 20, H - sol + 10, '#122527') + tapis + L(`M-10 ${sol + 66}H${W + 10}`, '#e4a93a', 5, 'stroke-dasharray="44 36" opacity=".55"'),
    };
  }

  const plans = {};

  /* 1. La méthode d'Albert, photocopiée de bureau en bureau : la correction reste chez lui. */
  plans['Trois copies'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pos = (i) => (tel ? [110, 176 + i * 150] : [190 + i * 290, 220]);
    const dossier = (c, i) => F('M-82-62h62l16 18h86v100h-164z', c, ct(3.5)) + R(-74, -30, 148, 86, '#fff', 'opacity=".1"') + T(0, -2, i ? 'copie ' + (i + 1) : 'la méthode', { s: 24, f: INK }) + `<g data-fx="fade" data-a="${i ? k.arrange + i * 0.4 : 0}">${i === 1 ? C(-34, 30, 12, OR, ct(2.5)) + R(6, 20, 40, 14, VI, ct(2.5)) : i === 2 ? F('M-48 40l14-26 14 26z', VERT, ct(2.5)) + L('M8 34q14-22 28 0t26-4', RG, 6) : ''}</g>`;
    const faille = L('M-8-16L6 0-6 12 8 28', '#d11c3c', 9);
    const equipes = ['L’équipe d’Albert', 'L’équipe d’à côté', 'Une troisième'];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.comment - 0.3}">`
        + [0, 1, 2].map((i) => { const [x, y] = pos(i), a = [0.1, k.copie, k.troisieme][i];
          return IN(x, y, a, dossier([U('or'), U('violet'), U('bleu')][i], i), i ? 'gauche' : 'drop') + IN(tel ? 340 : x, tel ? y + 66 : y + 236, i ? a + 0.2 : 0.3, perso(['albert', 'leon', 'employe'][i], tel ? 100 : 166), 'rise') + IN(tel ? 340 : x, tel ? y - 56 : y - 100, i ? a + 0.3 : 0.4, note(equipes[i], [OR, VI, BL][i], 20, { l: tel ? 220 : 230 }), 'pop'); }).join('')
        + IN(tel ? 240 : W / 2, tel ? 636 : 100, k.relit - 0.2, note(tel ? 'relit chaque changement|de la base de données' : 'Claude Code relit chaque changement de la base', TQ, 21), 'pop', { z: k.cote - 0.3 })
        + IN(tel ? 240 : W / 2, tel ? 640 : 100, k.six, note('Six mois plus tard', VI, 25), 'drop', { z: k.chez - 0.3 })
        + IN(pos(0)[0], pos(0)[1] + 14, k.faille - 0.1, faille, 'stamp', { z: k.corrige + 0.3 })
        + IN(pos(0)[0] + 62, pos(0)[1] + 46, k.corrige + 0.3, ok(30), 'stamp')
        + [1, 2].map((i) => IN(pos(i)[0], pos(i)[1] + 14, k.autres - 0.3 + (i - 1) * 0.35, faille + G(62, 32, ko(24)), 'stamp')).join('')
        + IN(tel ? 240 : W / 2, tel ? 640 : 100, k.toujours - 0.3, note('La faille est toujours là', RG, 27), 'stamp')
        + '</g>'
        + IN(W / 2, tel ? 260 : 190, k.comment - 0.2, panneau(tel ? 440 : 660, tel ? 200 : 150, { c: OR, e: 5 }) + T(0, tel ? -42 : -14, tel ? 'Comment partager|une bonne méthode|sans la déformer ?' : 'Comment partager une bonne méthode|sans qu’elle se déforme en route ?', { s: 34, f: CREME, w: 900, max: tel ? 410 : 620 }), 'stamp')
        + IN(W / 2, sol, k.comment + 0.2, `<g data-id="route">${AMB('bob', 5, 0.5, caisse(170, 120, '?'))}</g>`, 'rise'),
      tick(t, $) { const r = $('route'); if (r) r.setAttribute('transform', `translate(${n(lerp(tel ? -130 : -300, tel ? 130 : 300, cl((t - k.comment) / 3.6)))} 0) rotate(${n(Math.sin(t * 7) * 3 * cl((t - k.deforme) * 2))})`); },
    };
  };

  /* 2. Le kit du grand chef : le téléphone déforme, la boîte ne déforme pas. */
  plans['La recette en kit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cols = 5;
    const rp = (i) => (tel ? [60 + (i % cols) * 90, 420 + Math.floor(i / cols) * 120] : [270 + (i % cols) * 145, 250 + Math.floor(i / cols) * 150]);
    const resto = R(-34, -28, 68, 56, U('creme'), ct(2.5)) + F('M-42-28L0-58 42-28z', U('rouge'), ct(2.5)) + R(-11, 2, 22, 26, U('bois2'), ct(2));
    const coul = ['#e8a33a', '#c94f6a', '#6fb0ff', '#6dbb5f', '#a983e0', '#d98040', '#4ab9ac', '#e2d05a', '#a0574a', '#ff9d8c'];
    const bx = tel ? 240 : 450, by = tel ? 420 : 420;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.kit - 0.3}">`
        + qui(tel ? 100 : 120, tel ? 290 : sol, tel ? 180 : 270, k.chef - 0.3, 'chef', 'Un grand chef')
        + IN(tel ? 340 : 480, tel ? 170 : 110, k.recette, K(0, 0, 1, feuille(150, 100) + T(0, -14, 'la recette', { s: 24, f: INK }) + lignesP(-52, 4, 104, 2)), 'drop', { z: k.telephone - 0.1 })
        + many(10, (i) => { const [x, y] = rp(i); return IN(x, y, k.dix - 0.2 + i * 0.09, resto, 'pop') + IN(x, y + (tel ? 46 : 58), k.plats - 0.2 + i * 0.1, plat(coul[i], 0.9), 'drop'); })
        + IN(tel ? 340 : 560, tel ? 200 : 108, k.telephone, F('M-46-14C-46-52 46-52 46-14l-22 6-6-14c-10-4-26-4-36 0l-6 14z', U('vert'), ct(3)) + AMB('flick', 0.9, 0.5, L('M-60-36q-12 14-4 30M60-36q12 14 4 30', OR, 5)) + G(0, 34, note('par téléphone', OR, 21)), 'stamp', { z: k.plats + 0.6 })
        + IN(tel ? 340 : 650, tel ? 260 : 108, k.plats + 0.7, note('Dix plats différents', RG, tel ? 21 : 27), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.kit - 0.3}">`
        + qui(tel ? 240 : 130, sol, tel ? 190 : 250, k.kit - 0.2, 'chef', 'Un grand chef', { z: tel ? k.catalogue - 0.4 : k.meme - 0.4 })
        + IN(bx, by, k.kit - 0.2, ouverte(tel ? 250 : 290, 140), 'drop', { z: k.etiquette - 0.5 })
        + IN(bx, by, k.etiquette - 0.5, caisse(tel ? 250 : 290, 140), 'pop', { z: k.meme - 0.2 })
        + [0, 1, 2].map((i) => IN(bx - 70 + i * 70, by - 92, k.ingredients - 0.2 + i * 0.25, bocal([OR, RG, VERT][i]), 'drop', { z: k.etiquette - 0.5 })).join('')
        + IN(bx, by - 176, k.fiche, feuille(110, 86) + T(0, -16, 'la fiche', { s: 21, f: INK }) + lignesP(-38, 0, 76, 2), 'drop', { z: k.etiquette - 0.5 })
        + IN(bx, by - 62, k.etiquette, etiq('v1.0', 1.25), 'stamp', { z: k.meme - 0.2 })
        + IN(tel ? 240 : 760, tel ? 500 : 300, k.numero, note('avec un numéro', OR, 24), 'pop', { z: k.meme - 0.2 })
        + IN(tel ? 240 : 760, tel ? 110 : 140, k.ingredients - 0.2, note('Les ingrédients pesés', TQ, 22), 'pop', { z: k.meme - 0.2 })
        + `<g data-fx="fade" data-a="${k.meme - 0.2}" data-z="${k.plugin - 0.3}">${[0, 1, 2].map((i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 262 + i * 196 : sol; return IN(x, y, k.meme + i * 0.25, K(0, 0, tel ? 0.72 : 1, cuisine(220, { sans: 1 }) + G(0, -88, caisse(130, 80, 'v1.0'))), 'drop'); }).join('')}${IN(W / 2, tel ? 104 : 120, k.meme, note('La même boîte, partout', VERT, 27), 'pop')}</g>`
        + IN(tel ? 240 : 270, tel ? 330 : 370, k.plugin - 0.3, caisse(tel ? 220 : 250, 150, 'v1.0'), 'pop')
        + IN(tel ? 240 : 270, tel ? 124 : 130, k.plugin - 0.1, terme('Plugin', 'la boîte', tel ? 300 : 320), 'stamp')
        + IN(tel ? 240 : 690, tel ? 575 : 330, k.catalogue - 0.2, K(0, 0, tel ? 0.78 : 1, store(260, 'le catalogue') + G(-62, 130, caisse(70, 54)) + G(46, 130, caisse(70, 54))), 'drop')
        + IN(tel ? 240 : 690, tel ? 420 : 130, k.market - 0.2, terme('Marketplace', 'le catalogue', tel ? 340 : 360), 'stamp')
        + '</g>',
    };
  };

  /* 3. Trois temps : cuisiner, emballer, imposer — trois marches de caisses. */
  plans["D'abord la cuisine"] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pos = (i) => (tel ? [240, 236 + i * 170] : [170 + i * 310, 350 - i * 30]);
    const marche = (i, nom, c, a) => { const [x, y] = pos(i); return IN(x, y, a - 0.15, tel ? panneau(450, 160, { c, nu: true }) : R(-140, 8, 280, sol - y - 8, U('bois'), ct(3.5)) + R(-148, 0, 296, 14, '#f0bd80', ct(3)) + many(Math.floor((sol - y - 20) / 34), (j) => L(`M-132 ${42 + j * 34}h264`, '#7a4220', 2.5)), 'rise').replace(/data-a="[^"]*"/, i ? '$&' : 'data-a="0.2"') + IN(tel ? x + 96 : x, tel ? y - 48 : y + 44, a, tampon(`${i + 1}. ${nom}`, c, tel ? 24 : 26), 'stamp'); };
    const art = (i, corps, a, z) => { const [x, y] = pos(i); return IN(tel ? x - 112 : x, tel ? y + 66 - (i === 2 ? 20 : 0) : y - (i === 2 ? 34 : 0), a, K(0, 0, tel ? 0.6 : 0.82, corps), 'rise', z != null ? { z } : {}); };
    const sous = (i, txt, a, c, z) => { const [x, y] = pos(i); return IN(tel ? x + 98 : x, tel ? y + 32 : y + 100, a, note(txt, c, tel ? 20 : 20, { l: tel ? 252 : 262 }), 'pop', z != null ? { z } : {}); };
    return {
      html: IN(W / 2, tel ? 106 : 100, k.emballe - 0.2, note(tel ? 'Pas d’emballage|le premier jour' : 'On n’emballe pas une recette le premier jour', OR, 24), 'drop', { z: k.trois - 0.25 })
        + IN(W / 2, tel ? 106 : 100, k.trois - 0.1, note('Trois temps', VERT, 30), 'stamp')
        + [0, 1, 2].map((i) => { const [x, y] = pos(i); return G(x, y, tel ? R(-225, -80, 450, 160, 'none', 'rx="12" stroke="#5a8a8e" stroke-width="3" stroke-dasharray="10 9"') : R(-140, 0, 280, sol - y, 'none', 'rx="8" stroke="#5a8a8e" stroke-width="3" stroke-dasharray="10 9"')); }).join('')
        + marche(0, 'Cuisiner', TQ, k.cuisiner) + art(0, cuisine(200) + G(74, 0, perso('albert', 190)), 0.35)
        + sous(0, 'une équipe, son dossier', k.equipe, TQ, k.goute - 0.2) + sous(0, 'on goûte, on corrige', k.goute, VERT)
        + marche(1, 'Emballer', '#e4a93a', k.emballer) + art(1, caisse(160, 116, 'v1.0'), k.emballer + 0.2)
        + sous(1, 'à la deuxième équipe', k.deuxieme, OR, k.tot - 0.2) + sous(1, 'trop tôt : idée figée', k.tot, RG)
        + marche(2, 'Imposer', '#e0526a', k.imposer) + art(2, vanne(1.3), k.imposer + 0.2)
        + sous(2, 'seulement la petite partie', k.petite, RG, k.protege - 0.2) + sous(2, 'qui protège tout le monde', k.protege, VERT),
    };
  };

  /* 4. Le sel du tiroir de gauche : la deuxième cuisine rate le plat. */
  plans['Le sel du tiroir de gauche'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const tiroirs = R(-90, -170, 180, 170, U('bois'), ct(3.5)) + [0, 1, 2].map((i) => R(-78, -158 + i * 52, 156, 42, U('bois2'), `rx="4" ${ct(2.5)}`) + R(-18, -141 + i * 52, 36, 9, U('or'), `rx="4" ${ct(2)}`)).join('');
    const oubli = (i, nom, ico, a, txt, c) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 190 + i * 148 : 250; return IN(x, y, a - 0.2, panneau(tel ? 440 : 262, tel ? 134 : 260, { c }) + G(tel ? -150 : 0, tel ? 0 : -44, ico) + T(tel ? 48 : 0, tel ? -10 : 56, nom, { s: 25, f: CREME, w: 900, max: tel ? 310 : 244 }) + T(tel ? 48 : 0, tel ? 28 : 96, txt, { s: 20, f: c, max: tel ? 310 : 244 }), 'drop'); };
    const robotK = tel ? [360, sol] : [760, sol];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.script - 0.4}">`
        + IN(tel ? 150 : 320, sol, 0.05, cuisine(tel ? 210 : 250), 'rise') + qui(tel ? 402 : 720, sol, tel ? 210 : 250, 0.3, 'chef', 'Le chef')
        + IN(tel ? 400 : 120, tel ? 300 : sol - 60, k.arrive - 0.2, caisse(tel ? 110 : 150, tel ? 80 : 104, 'v1.0'), 'gauche', { z: k.fiche - 0.3 })
        + IN(tel ? 150 : 320, sol - 118, k.rate - 0.2, plat('#6a6a55', 1.4), 'drop')
        + IN(tel ? 150 : 320, tel ? 360 : 170, k.rate, tampon('Raté', '#c22f48', 40), 'stamp', { z: k.pourquoi - 0.1 })
        + IN(tel ? 150 : 320, tel ? 360 : 170, k.pourquoi, T(0, 24, '?', { s: 96, f: OR, w: 900 }), 'stamp', { z: k.fiche - 0.2 })
        + IN(tel ? 140 : 320, tel ? 270 : 180, k.fiche - 0.1, feuille(250, 130) + T(0, -24, 'La fiche', { s: 22, f: BRUN }) + T(0, 22, '« Prends le sel. »', { s: 29, f: INK, max: 230 }), 'gauche', { z: k.ici - 0.3 })
        + IN(tel ? 390 : 720, tel ? 300 : 150, k.tiroir - 0.5, note(tel ? 'dans le tiroir|de gauche' : 'Dans le tiroir de gauche', OR, 22), 'pop', { z: k.ici - 0.2 })
        + IN(tel ? 150 : 520, tel ? 430 : sol, k.ici - 0.2, K(0, 0, tel ? 0.85 : 1, `<g data-fx="fade" data-a="0" data-z="${k.ici + 0.8}">${tiroirs}</g>` + `<g data-fx="fade" data-a="${k.ici + 0.8}">${R(-90, -170, 180, 170, 'none', `rx="6" stroke="${CREME}" stroke-width="4" stroke-dasharray="12 10"`) + T(0, -66, '?', { s: 70, f: CREME })}</g>`), 'pop')
        + IN(tel ? 180 : 420, tel ? 130 : 110, k.ici, note('Ici, il n’y a pas de tiroir', RG, 24), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.script - 0.4}" data-z="${k.albert - 0.4}">`
        + IN(W / 2, tel ? 96 : 100, k.script - 0.3, note('Ce qui est resté chez Albert', TQ, 24), 'pop', { z: k.pire - 0.2 })
        + oubli(0, 'Un script', F('M-40-48h50l26 26v70h-76z', U('creme'), ct(3)) + T(-2, 14, '>_', { s: 30, f: INK }), k.script, 'dans son dossier', VI)
        + oubli(1, 'Son mot de passe', cle(1.1), k.passe, 'à lui', OR)
        + oubli(2, 'Un outil', R(-34, -26, 68, 52, U('acier'), `rx="8" ${ct(3)}`) + L('M-14-26v-14h28v14', INK, 9) + R(-34, -4, 68, 10, U('rouge')), k.outil, 'sur sa machine', BL)
        + [0, 1, 2].map((i) => IN(tel ? 438 : 286 + i * 290, tel ? 140 + i * 148 : 140, k.erreur - 0.2 + i * 0.12, note('erreur !', RG, 19), 'stamp', { z: tel ? 9999 : 9999 })).join('')
        + IN(W / 2, tel ? 624 : 434, k.erreur + 0.3, note(tel ? 'Ça, au moins, ça se voit' : 'Ça, au moins, ça se voit : il y a une erreur', VERT, 23), 'pop', { z: k.pire - 0.2 })
        + IN(W / 2, tel ? 100 : 104, k.pire - 0.1, tampon('Le pire ne dit rien', '#c22f48', 28), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.albert - 0.4}" data-z="${k.remede - 0.4}">`
        + qui(tel ? 100 : 180, sol, tel ? 220 : 270, k.albert - 0.3, 'albert', 'Albert')
        + IN(tel ? 240 : 480, tel ? 214 : 160, k.albert, note(tel ? '« Les tables provisoires,|ça compte pas »' : '« Les tables provisoires, ça compte pas »', OR, 24), 'pop')
        + IN(tel ? 320 : 540, tel ? 400 : 300, k.tables - 0.2, ecran(tel ? 250 : 300, 150, T(0, -26, 'tables', { s: 25, f: PALE }) + T(0, 8, 'provisoires', { s: 25, f: PALE }) + T(0, 48, 'jamais écrit', { s: 21, f: RG })), 'rise')
        + IN(tel ? 340 : 790, sol - 30, k.plat - 0.1, K(0, 0, 1.8, plat('#e8a33a')), 'drop')
        + IN(tel ? 340 : 790, sol - 124, k.plat + 0.1, note('raté', RG, 26), 'stamp') + IN(tel ? 340 : 790, sol + (tel ? 0 : -4), k.bon - 0.2, note('mais il a l’air bon', VERT, 20), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.remede - 0.4}">`
        + IN(W / 2, tel ? 104 : 106, k.remede - 0.2, note(tel ? 'Le remède :|un poste neuf' : 'Le remède : un poste neuf, chez un autre', VERT, 26), 'drop')
        + IN(tel ? 160 : 400, tel ? 300 : 300, k.neuf - 0.3, ecran(tel ? 240 : 320, 190, T(0, -40, 'poste neuf', { s: 24, f: PALE }) + `<g data-fx="fade" data-a="${k.question - 0.2}">${T(0, 16, 'Où est le sel ?', { s: 30, f: OR, w: 900, max: tel ? 210 : 290 })}</g>` + AMB('flick', 1, 1, R(-6, 40, 12, 22, CREME))), 'pop')
        + qui(robotK[0] + (tel ? 20 : 60), robotK[1], tel ? 180 : 250, k.autre - 0.3, 'leon', 'Quelqu’un d’autre')
        + IN(tel ? 130 : 120, sol, k.neuf, caisse(tel ? 130 : 160, tel ? 90 : 110, 'v1.0'), 'gauche')
        + IN(tel ? 240 : 480, tel ? 436 : 440, k.question, note(tel ? 'Chaque question =|un sel oublié' : 'Chaque question qu’il pose est un sel oublié', OR, tel ? 23 : 21), 'stamp')
        + IN(tel ? 396 : 640, tel ? 250 : 220, k.oublie - 0.2, K(0, 0, 1.6, bocal('#fff')) + G(0, 24, note('sel', CREME, 20)), 'stamp')
        + '</g>',
    };
  };

  /* 5. Quatre ingrédients tombent dans la caisse. */
  plans['Quatre ingrédients'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pos = (i) => (tel ? [126 + (i % 2) * 228, 214 + Math.floor(i / 2) * 232] : [140 + i * 227, 238]);
    const w = tel ? 216 : 212, h = tel ? 198 : 236;
    const ing = (i, ico, cuis, off, txt, c, a, ao) => { const [x, y] = pos(i); return IN(x, y, a - 0.25, panneau(w, h, { c, nu: true }) + G(0, -h * 0.23, K(0, 0, tel ? 0.95 : 1.15, ico)) + T(0, h * 0.16, cuis, { s: tel ? 19 : 20, f: PALE, max: w - 18 }), 'drop') + IN(x, y + h * 0.35, ao, tampon(off, c, tel ? 24 : 26), 'stamp') + IN(x, y + h / 2 + (tel ? 5 : 18), ao + 0.4, note(txt, c, tel ? 19 : 19, { l: w }), 'pop', tel ? { z: 9999 } : {}); };
    return {
      html: [0, 1, 2, 3].map((i) => { const [x, y] = pos(i); return G(x, y, R(-w / 2, -h / 2, w, h, 'none', 'rx="12" stroke="#5a8a8e" stroke-width="3" stroke-dasharray="10 9"') + `<g data-fx="fade" data-a="0" data-z="${[k.gaz, k.fiche, k.commis, k.ligne][i] - 0.6}">${T(0, 20, String(i + 1), { s: 56, f: '#3d6a6e' })}</g>`); }).join('')
        + IN(W / 2, tel ? 86 : 90, k.met - 0.1, note('Que met-on dans la boîte ?', OR, 25), 'drop')
        + ing(0, vanne(0.8), 'la sécurité du gaz', 'Hook', 'à chaque fois', '#e0526a', k.gaz, k.hook - 0.1)
        + ing(1, feuille(70, 80) + lignesP(-22, -22, 46, 4, 13), 'la fiche recette', 'Skill', 'au besoin', '#3a7ad0', k.fiche, k.skill - 0.1)
        + ing(2, G(0, 10, perso('employe', 74)) + G(40, 20, K(0, 0, 0.6, bol())), 'le commis', 'Subagent', 'un travail à part', '#7c54c0', k.commis, k.subagent - 0.1)
        + ing(3, prise(), 'le fournisseur', 'MCP', 'accès à un système', '#1d8a72', k.ligne, k.mcp - 0.1)
        + IN(W / 2, sol, 0.15, caisse(tel ? 200 : 250, tel ? 50 : 46), 'rise')
        + [0, 1, 2, 3].map((i) => `<g data-id="v${i}" opacity="0">${[vanne(0.5), K(0, 0, 0.6, livre()), K(0, 0, 0.6, bol()), K(0, 0, 0.6, prise())][i]}</g>`).join(''),
      tick(t, $) { [k.hook, k.skill, k.subagent, k.mcp].forEach((a, i) => { const e = $('v' + i); if (!e) return; const p = pr(t, a + 0.5, 0.8, E.io), [x, y] = pos(i), tx = W / 2 - (tel ? 60 : 84) + i * (tel ? 40 : 56), ty = sol - (tel ? 66 : 62); e.setAttribute('transform', `translate(${n(lerp(x, tx, p))} ${n(lerp(y + 30, ty, p) - Math.sin(p * Math.PI) * 90)})`); e.style.opacity = p > 0 ? 1 : 0; }); },
    };
  };

  /* 6. La règle sur la fiche : un conseil. La vanne : un refus. */
  plans['La règle sur la fiche'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), fx = tel ? 130 : 250, fy = tel ? 270 : 260, vx = tel ? 354 : 710, vy = tel ? 270 : 270;
    return {
      html: IN(fx, fy, 0.1, `<g data-id="fiche">${feuille(tel ? 220 : 300, 230) + R(tel ? -110 : -150, -115, tel ? 220 : 300, 40, U('bleu'), ct(3)) + T(0, -87, 'La fiche (Skill)', { s: 22, f: '#fff', max: tel ? 200 : 280 }) + lignesP(tel ? -84 : -120, -52, tel ? 168 : 240, 2, 20) + `<g data-fx="etire" data-a="${k.ecrire}">${T(0, 28, '« Ne jamais effacer', { s: 24, f: '#9c2338', w: 900, max: tel ? 206 : 280 })}${T(0, 58, 'une table. »', { s: 24, f: '#9c2338', w: 900 })}</g>` + lignesP(tel ? -84 : -120, 78, tel ? 168 : 240, 1)}</g>`, 'rise')
        + IN(W / 2, tel ? 104 : 104, k.erreur - 0.1, note('L’erreur classique', RG, 27), 'drop', { z: k.conseil - 0.3 })
        + qui(tel ? 354 : 710, sol, tel ? 200 : 260, 0.3, 'albert', '', { z: k.presque - 0.3 })
        + IN(fx, tel ? 420 : 416, k.conseil - 0.1, tampon('Un conseil', '#b8791c', tel ? 24 : 28), 'stamp')
        + IN(vx, tel ? 210 : 190, k.presque - 0.1, note(tel ? 'suivi presque|toujours' : 'Claude la suit presque toujours', OR, 22), 'pop', { z: k.exception - 0.2 })
        + IN(vx, tel ? 330 : 280, k.sorti - 0.3, note(tel ? '… si la fiche|est sortie' : '… à condition d’avoir sorti la fiche', VI, 22), 'pop', { z: k.exception - 0.2 })
        + IN(W / 2, tel ? 104 : 104, k.exception - 0.1, note(tel ? 'Une règle|sans exception ?' : 'Pour une règle sans exception ?', OR, 27), 'drop', { z: k.garde - 0.3 })
        + IN(vx, vy, k.gaz - 0.2, `<g data-id="vanne">${vanne(tel ? 1.35 : 1.9)}</g>`, 'pop')
        + IN(vx, tel ? 386 : 380, k.refuse - 0.3, tampon('Un hook : refus', '#c22f48', tel ? 22 : 30), 'stamp')
        + qui(tel ? 240 : 480, sol, tel ? 150 : 170, k.garde - 0.3, 'robot', '')
        + IN(W / 2, tel ? 104 : 104, k.garde - 0.1, note('Garde quand même la phrase', VERT, tel ? 23 : 27), 'drop')
        + IN(tel ? 138 : 500, tel ? 476 : 190, k.saura - 0.1, note(tel ? 'Claude saura|pourquoi' : 'Claude saura pourquoi', VI, 21), 'pop', { z: k.propose - 0.2 })
        + IN(tel ? 348 : 610, tel ? 476 : 440, k.propose - 0.2, note(tel ? 'et proposera|autre chose' : '… et il proposera autre chose', VERT, 21), 'pop'),
      tick(t, $) { const v = $('vanne'); if (v) v.setAttribute('transform', `translate(${n(Math.sin(t * 45) * 5 * (t > k.refuse && t < k.refuse + 0.5 ? 1 : 0))} 0)`); },
    };
  };

  /* 7. On ouvre la boîte : l'étiquette dans son petit dossier, tout le reste à côté. */
  plans['On ouvre la boîte'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const ligne = (i, txt, c, a, z) => IN(tel ? 240 : 370, tel ? 210 + i * 76 : 164 + i * 70, a - 0.2, panneau(tel ? 420 : 440, tel ? 64 : 60, { c, nu: true }) + F('M-190-16h18l6 7h24v26h-48z', c, ct(2.5)) + T(-126, 9, txt, { s: 25, f: CREME, a: 'start', max: tel ? 320 : 330 }), 'gauche', z != null ? { z } : {});
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.installe - 0.4}">`
        + IN(W / 2, tel ? 96 : 96, 0.1, note('Ouvrons la boîte', OR, 27), 'drop', { z: k.trompe - 0.3 })
        + IN(tel ? 240 : 760, tel ? 590 : 440, 0.15, ouverte(tel ? 210 : 260, tel ? 80 : 130), 'rise')
        + ligne(0, '.claude-plugin/plugin.json', OR, k.dossier) + ligne(1, 'skills/', VI, k.skills) + ligne(2, 'hooks/', RG, k.hooks) + ligne(3, 'scripts/', TQ, k.scripts)
        + IN(tel ? 380 : 760, tel ? 510 : 176, k.etiquette - 0.2, etiq('v1.0', 1.1) + G(0, 52, note('l’étiquette', OR, 20)), 'stamp', { z: k.trompe - 0.3 })
        + IN(tel ? 120 : 760, tel ? 500 : 272, k.rien - 0.1, note('rien d’autre dedans', PALE, 20), 'pop', { z: k.cote - 0.2 })
        + IN(tel ? 150 : 760, tel ? 510 : 272, k.cote - 0.1, note('le reste : à côté', VERT, 22), 'pop', { z: k.trompe - 0.3 })
        + IN(W / 2, tel ? 96 : 96, k.trompe - 0.1, note('L’erreur fréquente', RG, 27), 'drop')
        + IN(tel ? 240 : 760, tel ? 520 : 200, k.range - 0.2, panneau(tel ? 420 : 300, tel ? 66 : 120, { c: RG, f: 'ardoise' }) + T(0, tel ? 8 : -6, tel ? 'tout dans .claude-plugin/' : 'tout rangé dans', { s: 22, f: CREME, max: tel ? 400 : 280 }) + (tel ? '' : T(0, 28, '.claude-plugin/', { s: 23, f: OR })), 'droite')
        + IN(tel ? 240 : 760, tel ? 576 : 310, k.trouve - 0.2, tampon('Rien trouvé', '#c22f48', 30), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.installe - 0.4}">`
        + IN(W / 2, tel ? 104 : 104, k.installe - 0.2, note(tel ? 'À l’installation :|photocopiée chez lui' : 'À l’installation : la boîte est photocopiée chez lui', VI, 25), 'drop', { z: k.tout - 0.3 })
        + IN(tel ? 130 : 210, tel ? 330 : sol, k.installe - 0.3, caisse(tel ? 180 : 220, tel ? 120 : 150, 'v1.0'), 'rise')
        + IN(tel ? 350 : 680, tel ? 330 : sol, k.copie - 0.2, `<g data-id="copie">${caisse(tel ? 180 : 220, tel ? 120 : 150, 'v1.0')}</g>`, 'pop')
        + IN(tel ? 240 : 450, tel ? 250 : 380, k.copie - 0.3, F('M-46-14h50v-18l42 32-42 32v-18h-50z', OR, ct(3)) + G(0, 54, note('copie', OR, 20)), 'pop', { z: k.sauce - 0.2 })
        + IN(tel ? 240 : 450, tel ? 420 : 210, k.sauce - 0.2, feuille(tel ? 420 : 400, 96) + T(0, -8, '« Prends la sauce dans', { s: 23, f: INK }) + T(0, 26, 'le placard d’à côté »', { s: 23, f: INK }), 'gauche', { z: k.tout - 0.3 })
        + IN(tel ? 116 : 900, tel ? 550 : sol, k.sauce, K(0, 0, tel ? 0.9 : 0.8, R(-60, -130, 120, 130, U('bois'), ct(3.5)) + L('M0-130V0', INK, 3) + C(-12, -64, 5, OR, ct(2)) + C(12, -64, 5, OR, ct(2)) + G(0, -136, K(0, 0, 0.9, bocal(RG)))), 'rise', { z: tel ? k.tout - 0.3 : 9999 })
        + IN(tel ? 340 : 690, tel ? 520 : 190, k.placard - 0.1, tampon(tel ? 'Plus de|placard' : 'Plus de placard', '#c22f48', 28), 'stamp', { z: k.tout - 0.3 })
        + IN(W / 2, tel ? 470 : 190, k.tout - 0.2, panneau(tel ? 430 : 620, tel ? 130 : 110, { c: VERT, e: 5 }) + T(0, tel ? -10 : 12, tel ? 'Tout le nécessaire|est dans la boîte' : 'Tout le nécessaire est dans la boîte', { s: 32, f: CREME, w: 900, max: tel ? 400 : 590 }), 'stamp')
        + '</g>',
      tick(t, $) { const c = $('copie'); if (c) { const f = cl((t - k.copie + 0.2) / 1.2); c.setAttribute('transform', `translate(0 ${n((1 - f) * -4 * Math.sin(t * 30))})`); } },
    };
  };

  /* 8. Le catalogue : la boutique, privée ou publique ; proposé n'est pas installé. */
  plans['Le catalogue'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const rang = (i, a) => IN(tel ? 240 : 570, tel ? 420 + i * 58 : 250 + i * 62, a + i * 0.2, panneau(tel ? 400 : 420, 50, { nu: true, e: 2.5 }) + T(tel ? -182 : -190, 8, 'kit ' + 'ABC'[i], { s: 22, f: OR, a: 'start' }) + L('M-70 0h84', PALE, 4, 'stroke-dasharray="8 8"') + T(tel ? 182 : 190, 8, 'son adresse', { s: 20, f: CREME, a: 'end' }), 'droite');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.prive - 0.4}">`
        + IN(tel ? 240 : 190, tel ? 260 : 300, 0.15, K(0, 0, tel ? 0.9 : 1, store(260, 'marketplace') + G(-56, 166, caisse(80, 60)) + G(52, 166, caisse(80, 60))), 'drop')
        + IN(tel ? 240 : 570, tel ? 116 : 130, k.market - 0.2, terme('Marketplace', 'le catalogue où on commande', tel ? 420 : 420), 'stamp')
        + [0, 1, 2].map((i) => rang(i, k.liste - 0.2)).join('')
        + IN(tel ? 240 : 570, tel ? 610 : 440, k.endroit - 0.4, note('une simple liste', VERT, 24), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.prive - 0.4}" data-z="${k.nuance - 0.4}">`
        + IN(tel ? 240 : 240, tel ? 200 : 290, k.prive - 0.2, panneau(tel ? 440 : 340, tel ? 200 : 300, { c: TQ, e: 5 }) + G(0, tel ? -18 : -40, K(0, 0, tel ? 0.9 : 1.5, cadenas())) + T(0, tel ? 58 : 82, 'Privé', { s: 34, f: CREME, w: 900 }) + T(0, tel ? 88 : 122, 'pour l’entreprise', { s: 21, f: PALE }), 'gauche')
        + IN(tel ? 240 : 710, tel ? 440 : 290, k.public - 0.2, panneau(tel ? 440 : 400, tel ? 250 : 300, { c: VI, e: 5 }) + T(0, tel ? -82 : -104, 'Public', { s: 34, f: CREME, w: 900 }) + T(0, tel ? -50 : -68, 'pour le monde entier', { s: 21, f: PALE }), 'droite')
        + [['sans secret', k.secret], ['sans nom de client', k.client], ['quelqu’un répond', k.repond]].map(([t, a], i) => IN(tel ? 240 : 710, (tel ? 434 : 266) + i * (tel ? 46 : 60), a - 0.2, note('✓ ' + t, VERT, 23, { l: tel ? 340 : 330 }), 'pop')).join('')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.nuance - 0.4}">`
        + IN(W / 2, tel ? 100 : 104, k.nuance - 0.2, note('Attention à la nuance', OR, 27), 'drop', { z: k.propose - 0.3 })
        + qui(tel ? 90 : 150, sol, tel ? 190 : 250, k.inscrit - 0.8, 'albert', 'Albert')
        + IN(tel ? 320 : 420, tel ? 250 : 270, k.inscrit - 0.2, F('M-110-70h80l20 22h120v124h-220z', U('or'), ct(3.5)) + T(0, -4, 'le projet', { s: 28, f: INK }) + G(0, 40, K(0, 0, 0.5, caisse(90, 70))), 'drop')
        + IN(tel ? 320 : 420, tel ? 130 : 160, k.croit - 0.1, note(tel ? '« Tout le monde l’a »' : '« Tout le monde l’a », croit-il', VI, 22), 'pop', { z: k.propose - 0.3 })
        + qui(tel ? 390 : 830, sol, tel ? 190 : 250, k.non - 0.2, 'leon', 'Un collègue')
        + IN(W / 2, tel ? 110 : 110, k.propose - 0.2, tampon(tel ? 'Proposé,|pas installé' : 'Proposé, pas installé', '#c22f48', 32), 'stamp')
        + IN(tel ? 240 : 650, tel ? 400 : 230, k.accepter - 0.2, note('1. l’accepter', TQ, 26, { l: 220 }), 'droite')
        + IN(tel ? 240 : 650, tel ? 466 : 300, k.installer - 0.2, note('2. l’installer', VERT, 26, { l: 220 }), 'droite')
        + '</g>',
    };
  };

  /* 9. Même étiquette : personne ne reçoit la correction. */
  plans['L’étiquette oubliée'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const bx = tel ? 240 : 500, by = tel ? 404 : 420;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.inverse - 0.4}">`
        + qui(tel ? 90 : 160, sol, tel ? 180 : 250, 0.1, 'albert', 'Albert', { z: k.claude - 0.3 })
        + IN(bx, by, 0.2, caisse(tel ? 230 : 270, 150), 'rise')
        + IN(bx, by - 92, k.corrige, T(0, 12, 'corrigé ✓', { s: 34, f: '#0d3a24', w: 900, p: `stroke="${VERT}" stroke-width="7" paint-order="stroke"` }), 'stamp')
        + IN(bx, by - 40, 0.4, `<g data-id="v13">${etiq('1.3', 1.3)}</g><g data-id="v14" opacity="0">${etiq('1.4', 1.3)}</g>`, 'pop')
        + IN(tel ? 380 : 790, tel ? 520 : 340, k.publie - 0.2, C(0, 0, 58, U('acier'), ct(3.5)) + C(0, 0, 44, U('vert'), ct(3)) + T(0, 8, 'Publier', { s: 22, f: CREME }), 'pop', { z: k.contenu - 0.3 })
        + IN(tel ? 240 : 500, tel ? 106 : 110, k.semaine - 0.1, note(tel ? 'Une semaine après :|personne ne l’a' : 'Une semaine après : personne n’a la correction', RG, 25), 'pop', { z: k.contenu - 0.3 })
        + IN(tel ? 310 : 300, tel ? 190 : 200, k.pourtant, note(tel ? '« J’ai appuyé sur|publier, pourtant »' : '« J’ai appuyé sur publier, pourtant »', OR, 22), 'pop', { z: k.contenu - 0.2 })
        + IN(tel ? 240 : 500, tel ? 106 : 104, k.contenu - 0.1, note(tel ? 'Le contenu a changé,|pas l’étiquette' : 'Le contenu a changé, pas l’étiquette', VI, 26), 'drop', { z: k.change - 0.3 })
        + IN(bx, by - 40, k.dit - 0.1, C(0, 0, 78, 'none', `stroke="${RG}" stroke-width="8"`), 'stamp', { z: k.change - 0.2 })
        + qui(tel ? 100 : 160, sol, tel ? 170 : 230, k.claude - 0.2, 'robot', 'Claude Code', { z: k.change - 0.2 })
        + IN(tel ? 280 : 290, tel ? 206 : 200, k.claude + 0.6, note('« 1.3 ? Je l’ai déjà. »', BL, 23), 'stamp', { z: k.change - 0.2 })
        + IN(tel ? 240 : 500, tel ? 106 : 110, k.change - 0.2, tampon(tel ? 'Nouvelle version|à chaque publication' : 'Nouvelle version à chaque publication', '#14785a', tel ? 22 : 26), 'stamp')
        + IN(tel ? 384 : 820, tel ? 540 : 270, k.verifie - 0.1, panneau(tel ? 170 : 220, 150, { c: OR }) + T(0, -34, 'mises à jour', { s: 20, f: CREME }) + T(0, -8, 'automatiques', { s: 20, f: CREME }) + R(-40, 16, 80, 38, '#06181c', `rx="19" ${ct(3)}`) + `<g data-id="bt">${C(0, 35, 15, '#8a9a9c', ct(2.5))}</g>`, 'droite')
        + IN(tel ? 240 : 500, tel ? 630 : 450, k.coupees - 1.2, note(tel ? 'catalogue interne : souvent coupées' : 'Catalogue interne : elles sont souvent coupées', RG, tel ? 19 : 22), 'rise')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.inverse - 0.4}">`
        + IN(W / 2, tel ? 104 : 104, k.inverse - 0.2, note(tel ? 'Le kit d’un inconnu :|que rien ne bouge' : 'À l’inverse, le kit d’un inconnu : que rien ne bouge', VI, 25), 'drop')
        + IN(tel ? 130 : 270, tel ? 340 : 400, k.nom - 0.4, caisse(tel ? 180 : 220, 130), 'rise') + IN(tel ? 350 : 690, tel ? 340 : 400, k.collee - 0.4, F('M-70-100l20-14h50l8 22h42v92h-120z', U('violet'), ct(3.5)) + T(-6, -10, 'autre', { s: 24 }) + T(-6, 18, 'contenu', { s: 24 }), 'droite', { z: k.empreinte - 0.3 })
        + IN(tel ? 130 : 270, tel ? 280 : 336, k.nom - 0.1, `<g data-id="saute">${etiq('1.3', 1.2)}</g>`, 'pop')
        + IN(tel ? 240 : 480, tel ? 430 : 180, k.collee - 0.1, note(tel ? 'un nom de version peut|changer de boîte' : 'Un nom de version peut changer de boîte', RG, 22), 'stamp', { z: k.empreinte - 0.3 })
        + IN(tel ? 240 : 690, tel ? 534 : 300, k.empreinte - 0.2, panneau(tel ? 380 : 340, tel ? 190 : 230, { c: VERT, e: 5 }) + G(0, tel ? -28 : -44, K(0, 0, tel ? 0.9 : 1.2, cadenas())) + T(0, tel ? 40 : 46, 'l’empreinte exacte', { s: 26, f: CREME, w: 900 }) + T(0, tel ? 72 : 82, 'du contenu', { s: 21, f: PALE }), 'droite')
        + IN(tel ? 130 : 270, tel ? 388 : 450, k.fige - 0.2, tampon('Fige celle-là', '#14785a', tel ? 24 : 28), 'stamp')
        + '</g>',
      tick(t, $) {
        const a = $('v13'), b = $('v14'), q = t > k.change + 0.3; if (a) { a.style.opacity = q ? 0 : 1; b.style.opacity = q ? 1 : 0; }
        const bt = $('bt'); if (bt) { const p = pr(t, k.auto + 0.4, 0.4, E.io); bt.setAttribute('transform', `translate(${n(-21 + 42 * p)} 0)`); bt.firstChild.setAttribute('fill', p > 0.5 ? VERT : '#8a9a9c'); }
        const s = $('saute'); if (s) { const p = pr(t, k.collee - 0.2, 1, E.io), r = pr(t, k.empreinte - 0.3, 0.6); s.setAttribute('transform', `translate(${n((tel ? 220 : 420) * p * (1 - r))} ${n(-Math.sin(p * Math.PI) * 110 * (1 - r) - 4 * p * (1 - r))}) rotate(${n(p * 360)})`); }
      },
    };
  };

  /* 10. Goûter avant de servir : un catalogue pour cinq volontaires, un pour les autres. */
  plans['Goûter avant de servir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const A = tel ? [240, 272] : [250, 260], B = tel ? [240, 504] : [710, 260];
    const rayon = (nom, c, v, idv) => panneau(tel ? 440 : 400, tel ? 220 : 260, { c, e: 5 }) + T(0, tel ? -70 : -86, nom, { s: 30, f: CREME, w: 900 }) + G(tel ? -140 : -110, tel ? 62 : 70, `<g data-id="${idv}a">${caisse(100, 80, v)}</g><g data-id="${idv}b" opacity="0">${caisse(100, 80, '2.0')}</g>`);
    const gens = (q, who, [x, y], id, h) => many(q, (i) => G(x + (tel ? -40 : -30) + i * (tel ? 48 : 50), y + (tel ? 82 : 90), perso(who[i % who.length], h) + `<g data-id="${id}${i}" opacity="0">${G(0, -h - 4, ok(13))}</g>`));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.deux - 0.4}">`
        + IN(W / 2, tel ? 104 : 104, 0.15, note('Nouvelle recette', OR, 28), 'drop')
        + many(10, (i) => IN(tel ? 60 + (i % 5) * 90 : 130 + (i % 5) * 175, tel ? 300 + Math.floor(i / 5) * 170 : 220 + Math.floor(i / 5) * 160, k.dix - 0.5 + i * 0.07, K(0, 0, tel ? 0.36 : 0.52, cuisine(180, { sans: 1 })) + `<g data-id="r${i}">${G(0, -52, plat('#e8a33a', 0.9))}</g>`, 'pop'))
        + IN(W / 2, tel ? 220 : 300, k.non - 0.1, tampon('Non.', '#c22f48', 56), 'stamp', { z: k.seul - 0.1 })
        + IN(W / 2, tel ? 560 : 440, k.seul - 0.1, note('Un seul d’abord', VERT, 28), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.deux - 0.4}">`
        + IN(W / 2, tel ? 92 : 94, k.deux - 0.2, note('Albert tient deux catalogues', TQ, 24), 'drop', { z: k.canary - 0.3 })
        + [A, B].map(([x, y]) => G(x, y, R(tel ? -220 : -200, tel ? -110 : -130, tel ? 440 : 400, tel ? 220 : 260, 'none', 'rx="12" stroke="#5a8a8e" stroke-width="3" stroke-dasharray="10 9"'))).join('')
        + IN(A[0], A[1], k.nouveau - 0.3, rayon('Le nouveau', OR, '2.0', 'n'), 'gauche')
        + IN(B[0], B[1], k.stable - 0.3, rayon('Le stable', TQ, '1.0', 's'), 'droite')
        + `<g data-fx="fade" data-a="${k.volontaires - 0.2}">${gens(5, ['leon', 'employe', 'virginie', 'gardien', 'albert'], A, 'o', tel ? 78 : 82)}</g>`
        + `<g data-fx="fade" data-a="${k.stable + 0.3}">${gens(5, ['employe', 'chef', 'leon', 'virginie', 'employe'], B, 'p', tel ? 78 : 82)}</g>`
        + IN(W / 2, tel ? 96 : 100, k.canary - 0.2, terme('Canary', 'quelques volontaires d’abord', tel ? 380 : 400), 'stamp', { z: k.mal - 0.3 })
        + IN(tel ? 240 : 480, tel ? 345 : 420, k.avance - 0.2, note(tel ? '↓ le stable avance' : '→ le stable avance →', VERT, 24), 'stamp', { z: k.mal - 0.2 })
        + IN(W / 2, tel ? 96 : 100, k.mal - 0.1, note('Et si ça tourne mal ?', RG, 27), 'drop', { z: k.rollback - 0.5 })
        + IN(W / 2, tel ? 96 : 100, k.rollback - 0.3, terme('Rollback', 'repointer vers la boîte d’avant', tel ? 400 : 420), 'stamp', { z: k.etiquette - 0.3 })
        + IN(W / 2, tel ? 96 : 100, k.etiquette - 0.2, note(tel ? 'avec une étiquette|différente !' : 'Avec une étiquette différente !', OR, 27), 'stamp')
        + IN(tel ? 240 : 480, tel ? 630 : 440, k.personne - 0.2, note(tel ? 'sinon personne ne le verra' : 'Sinon, personne ne verra le retour en arrière', PALE, 22), 'rise')
        + '</g>',
      tick(t, $) {
        for (let i = 0; i < 10; i++) { const r = $('r' + i); if (r) r.style.opacity = t > k.seul ? (i === 0 ? 1 : 0.08) : t > k.dix + i * 0.07 ? 1 : 0; }
        const avance = t > k.avance + 0.3 && t < k.repointe + 0.3, retour = t > k.repointe + 0.3;
        const a = $('sa'), b = $('sb'); if (a) { a.style.opacity = avance ? 0 : 1; b.style.opacity = avance ? 1 : 0; }
        for (let i = 0; i < 5; i++) { const o = $('o' + i); if (o) o.style.opacity = t > k.contents + i * 0.12 && t < k.mal ? 1 : 0; const p = $('p' + i); if (p) p.style.opacity = (t > k.avance + 0.6 + i * 0.1 && !retour && t < k.mal) ? 1 : 0; }
      },
    };
  };

  /* 11. Le gaz et les épices. */
  plans['Le gaz et les épices'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const px = (i) => (tel ? [240, 266 + i * 190] : [180 + i * 300, sol]);
    const epices = [['#e8a33a', '#c94f6a'], ['#6dbb5f', '#a983e0'], ['#d9644a', '#e2d05a']];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.imposee - 0.4}">`
        + [0, 1, 2].map((i) => { const [x, y] = px(i); return IN(x, y, 0.1 + i * 0.15, K(0, 0, tel ? 0.72 : 1, cuisine(220)), 'rise') + IN(x + (tel ? 130 : 84), y, k.epices - 0.6, perso('chef', tel ? 110 : 140), 'rise') + IN(x - (tel ? 140 : 66), y - (tel ? 30 : 250), k.gaz - 0.3 + i * 0.2, vanne(tel ? 0.75 : 0.85), 'drop') + IN(x + (tel ? 10 : 30), y - (tel ? 62 : 88), k.epices - 0.2 + i * 0.2, K(-22, 0, 0.9, bocal(epices[i][0])) + K(22, 0, 0.9, bocal(epices[i][1])), 'drop'); }).join('')
        + IN(W / 2, tel ? 92 : 100, k.meme - 0.2, note(tel ? 'le gaz : le même partout' : 'La sécurité du gaz : la même partout', RG, 25), 'pop', { z: k.debrancher - 0.4 })
        + IN(W / 2, tel ? 92 : 100, k.debrancher - 0.2, note('Personne ne la débranche', RG, 26), 'stamp', { z: k.epices - 0.3 })
        + IN(W / 2, tel ? 92 : 100, k.epices - 0.2, note('Chaque chef : ses épices', VERT, 27), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.imposee - 0.4}" data-z="${k.petite - 0.4}">`
        + IN(W / 2, tel ? 104 : 110, k.managed - 0.4, terme('Managed settings', 'les réglages de l’organisation', tel ? 440 : 500), 'stamp')
        + IN(tel ? 240 : 480, tel ? 200 : 196, k.devant - 0.2, note('passent devant ceux de chacun', VI, 22), 'pop', { z: k.gestes - 0.2 })
        + IN(tel ? 240 : 480, tel ? 400 : 330, k.imposee - 0.1, `<g data-id="amp">${panneau(300, 150, { c: RG, e: 5 }) + G(-84, 10, vanne(0.9)) + T(44, -4, 'la partie', { s: 25, f: CREME }) + T(44, 30, 'imposée', { s: 30, f: RG, w: 900 })}</g>`, 'drop', { z: k.gestes - 0.2 })
        + IN(W / 2, tel ? 206 : 196, k.gestes - 0.1, note('Trois gestes', OR, 27), 'drop')
        + [['1. Inscrire', 'le catalogue', VI, k.inscrire], ['2. Activer', 'le kit', OR, k.activer], ['3. Fermer', 'aux autres catalogues', RG, k.fermer]].map(([a1, a2, c, a], i) => IN(tel ? 240 : 190 + i * 290, tel ? 300 + i * 106 : 320, a - 0.2, panneau(tel ? 420 : 262, tel ? 92 : 150, { c, e: 4 }) + T(0, tel ? -4 : -10, a1, { s: 30, f: CREME, w: 900 }) + T(0, tel ? 30 : 34, a2, { s: 21, f: c, max: tel ? 390 : 240 }), 'drop') + IN(tel ? 420 : 190 + i * 290 + 110, tel ? 264 + i * 106 : 250, a + 0.4, ok(20), 'stamp')).join('')
        + IN(W / 2, tel ? 630 : 444, k.seul - 0.1, note('Un seul des trois ne suffit pas', RG, tel ? 22 : 27), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.petite - 0.4}">`
        + IN(W / 2, tel ? 104 : 104, k.petite - 0.2, note('Garde cette boîte toute petite', OR, tel ? 23 : 27), 'drop')
        + IN(tel ? 240 : 480, sol, k.petite - 0.3, `<g data-id="mini">${caisse(tel ? 140 : 150, 96) + G(0, -36, vanne(0.75))}</g>`, 'pop')
        + [0, 1, 2, 3].map((i) => `<g data-id="ep${i}" opacity="0">${K(0, 0, 1.3, bocal(['#e8a33a', '#6dbb5f', '#a983e0', '#c94f6a'][i]))}</g>`).join('')
        + qui(tel ? 88 : 170, sol, tel ? 180 : 250, k.glisses - 0.3, 'leon', '') + qui(tel ? 392 : 790, sol, tel ? 180 : 250, k.glisses, 'employe', '')
        + IN(W / 2, tel ? 240 : 190, k.cherchent - 0.3, tampon(tel ? 'Ils voudront|la débrancher' : 'Les gens chercheront à la débrancher', '#c22f48', tel ? 28 : 28), 'stamp')
        + '</g>',
      tick(t, $) {
        const a = $('amp'); if (a) a.setAttribute('transform', `translate(0 ${n(Math.sin(t * 1.4) * 4)})`);
        const m = $('mini'); if (m) m.setAttribute('transform', `scale(${n(1 + 0.5 * pr(t, k.glisses, 1.6))})`);
        for (let i = 0; i < 4; i++) { const e = $('ep' + i); if (!e) continue; const a0 = k.glisses + i * 0.35, p = pr(t, a0, 0.8, E.in), x0 = (tel ? [60, 420, 110, 370] : [230, 730, 300, 660])[i], y0 = tel ? 330 : 240; e.setAttribute('transform', `translate(${n(lerp(x0, W / 2 - 60 + i * 40, p))} ${n(lerp(y0, sol - 150, p) - Math.sin(p * Math.PI) * 60)}) rotate(${n(p * 30 - 15)})`); e.style.opacity = t > a0 ? 1 : 0; }
      },
    };
  };

  /* 12. La caisse d'un inconnu : on la passe à la lampe avant de la garder. */
  plans['Le kit d’un inconnu'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const noire = (w, h) => EL(6, 2, w * 0.6, 7, '#02090a', 'opacity=".55"') + R(-w / 2, -h, w, h, '#2a1c38', ct(3.5)) + [-w / 2, w / 2 - 16].map((x) => R(x, -h, 16, h, U('violet'), ct(2.5))).join('') + R(-w / 2, -h - 5, w, 11, '#6a4a8c', ct(2.5)) + T(0, -h * 0.4, '?', { s: h * 0.6, f: VI, w: 900 });
    const yeux = AMB('flick', 0.9, 1.7, EL(-22, 0, 9, 6, OR) + EL(22, 0, 9, 6, OR) + C(-22, 0, 3, INK) + C(22, 0, 3, INK));
    const lecture = (i, titre, sous, c, a) => IN(tel ? 240 : 190 + i * 290, tel ? 230 + i * 128 : 290, a - 0.2, panneau(tel ? 440 : 262, tel ? 114 : 200, { c, e: 4 }) + C(tel ? -180 : 0, tel ? 0 : -52, 28, c, ct(3)) + T(tel ? -180 : 0, tel ? 11 : -41, String(i + 1), { s: 30, f: INK, w: 900 }) + T(tel ? 36 : 0, tel ? -6 : 22, titre, { s: 25, f: CREME, w: 900, max: tel ? 320 : 244 }) + T(tel ? 36 : 0, tel ? 30 : 60, sous, { s: 20, f: c, max: tel ? 320 : 244 }), 'drop');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.lis - 0.4}">`
        + IN(tel ? 240 : 480, sol, 0.1, noire(tel ? 200 : 240, 150) + G(0, -126, yeux), 'drop')
        + IN(W / 2, tel ? 104 : 104, k.internet - 0.6, note('Un kit génial, sur internet', VI, 26), 'drop', { z: k.cuisinier - 0.3 })
        + qui(tel ? 80 : 190, sol, tel ? 180 : 250, k.cuisinier - 0.3, 'voleur', tel ? '' : 'Un inconnu')
        + IN(W / 2, tel ? 104 : 104, k.cuisinier - 0.1, note(tel ? 'un cuisinier inconnu|dans ta cuisine' : 'Un cuisinier inconnu dans ta cuisine', RG, 26), 'drop', { z: k.demarrent - 0.3 })
        + IN(tel ? 372 : 750, tel ? 330 : 310, k.cles - 0.2, K(-40, -10, 1.4, cle()) + K(-30, 30, 1.1, cle()) + G(10, 80, note('avec tes clés', OR, 23)), 'pop')
        + IN(W / 2, tel ? 104 : 104, k.demarrent - 0.2, note(tel ? 'Des pièces démarrent|toutes seules' : 'Certaines pièces démarrent toutes seules', OR, 26), 'stamp', { z: k.ferme - 0.3 })
        + [0, 1, 2].map((i) => IN((tel ? 160 : 400) + i * 80, tel ? 370 : 250, k.demarrent + i * 0.2, AMB('spin', 60 + i * 20, 1, many(8, (j) => R(-5, -30, 10, 12, U('or'), `transform="rotate(${j * 45})" ${ct(1.5)}`)) + C(0, 0, 21, U('or'), ct(2.5)) + C(0, 0, 7, BRUN)), 'pop')).join('')
        + IN(tel ? 240 : 480, tel ? 230 : 170, k.avant - 0.1, note('avant que Claude réfléchisse', BL, 22), 'pop', { z: k.droits - 0.4 })
        + IN(W / 2, tel ? 104 : 104, k.ferme - 0.1, note(tel ? 'L’espace fermé de Claude|ne les retient pas' : 'L’espace fermé de Claude ne les retient pas', RG, 26), 'drop')
        + IN(tel ? 240 : 480, tel ? 190 : 170, k.droits - 0.3, note('tes droits, tes fichiers', OR, 22), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.lis - 0.4}" data-z="${k.relu - 0.4}">`
        + IN(W / 2, tel ? 106 : 106, k.lis - 0.2, tampon('Alors, lis avant', '#14785a', 30), 'stamp')
        + [0, 1, 2].map((i) => G(tel ? 240 : 190 + i * 290, tel ? 230 + i * 128 : 290, R(tel ? -220 : -131, tel ? -57 : -100, tel ? 440 : 262, tel ? 114 : 200, 'none', 'rx="12" stroke="#5a8a8e" stroke-width="3" stroke-dasharray="10 9"'))).join('')
        + lecture(0, 'Ce qui démarre seul', 'avec tes droits', RG, k.seul) + lecture(1, 'Ce qui parle dehors', 'à l’extérieur', OR, k.exterieur) + lecture(2, 'Les textes', 'un ordre caché ?', VI, k.textes)
        + IN(tel ? 240 : 770, tel ? 610 : 430, k.cacher - 0.3, C(0, 0, 30, '#bdf0ff', `fill-opacity=".25" stroke="${INK}" stroke-width="11"`) + L('M22 22L52 52', INK, 17) + L('M22 22L52 52', U('or'), 10), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.relu - 0.4}">`
        + IN(W / 2, tel ? 104 : 104, k.relu - 0.2, note('Une fois relu, garde ta copie', VERT, tel ? 24 : 27), 'drop')
        + IN(tel ? 128 : 270, tel ? 400 : 420, k.copie - 0.4, caisse(tel ? 190 : 230, 140, '1.0') + G(0, -200, note('ta copie relue', VERT, 22)), 'rise')
        + IN(tel ? 128 : 270, tel ? 332 : 340, k.copie, K(0, 0, 1.4, cadenas()), 'stamp', { z: 9999 })
        + IN(tel ? 352 : 700, tel ? 400 : 420, k.auteur - 0.4, `<g data-id="aut">${noire(tel ? 190 : 230, 140)}</g>` + G(0, -200, note('celle de l’auteur', VI, 22)), 'droite')
        + IN(tel ? 240 : 700, tel ? 600 : 160, k.lendemain - 0.5, note(tel ? 'il peut la changer|le lendemain' : 'Il peut changer la recette le lendemain', RG, 22), 'stamp')
        + '</g>',
      tick(t, $) { const a = $('aut'); if (a) a.setAttribute('transform', `rotate(${n(Math.sin(t * 22) * 5 * (t > k.lendemain && t < k.lendemain + 1.4 ? 1 : 0))})`); },
    };
  };

  /* 13. La cuisine de nuit : la vanne en panne laisse passer. */
  plans['La cuisine de nuit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), vx = tel ? 240 : 470, vy = tel ? 330 : 306;
    const lune = C(0, 0, 30, '#f4f0ff') + C(11, -8, 25, '#0a1c30');
    const table = (txt) => R(-70, -42, 140, 84, U('creme'), `rx="8" ${ct(3)}`) + R(-70, -42, 140, 24, U('bleu'), ct(2.5)) + L('M-70 2H70M-70 22H70M-24-18V42M24-18V42', '#a88c60', 2) + T(0, -24, txt, { s: 19, f: '#fff', max: 130 });
    return {
      html: `<g data-fx="fade" data-a="0">${R(-10, 0, W + 20, sol, '#06122a', 'opacity=".55"')}${G(tel ? 420 : 880, tel ? 120 : 130, lune)}</g>`
        + `<g data-fx="fade" data-a="0" data-z="${k.imagine - 0.4}">` + IN(tel ? 240 : 480, sol, 0.1, cuisine(tel ? 230 : 280), 'rise') + qui(tel ? 90 : 220, sol, tel ? 190 : 250, k.nuit - 0.4, 'robot', 'le kit, seul')
        + IN(tel ? 200 : 480, tel ? 130 : 130, k.nuit - 0.1, note('La nuit, tout seul ?', VI, 28), 'drop', { z: k.jour - 0.2 })
        + IN(tel ? 150 : 330, tel ? 150 : 150, k.jour - 0.1, note('le jour : tu vois', OR, 24), 'pop') + IN(tel ? 320 : 640, tel ? 240 : 150, k.personne - 0.3, note('la nuit : personne', BL, 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.imagine - 0.4}" data-z="${k.piece - 0.4}">`
        + IN(vx, vy, k.imagine - 0.2, vanne(tel ? 1.6 : 1.9), 'pop')
        + IN(vx, vy - (tel ? 134 : 108), k.panne - 0.1, tampon('En panne', '#c22f48', 30), 'stamp', { z: k.inverse - 0.2 })
        + IN(tel ? 60 : 250, vy + 40, k.continue - 0.3, flamme(1.5), 'pop', { z: k.inverse - 0.1 })
        + IN(tel ? 420 : 690, vy + 40, k.continue - 0.1, flamme(1.5), 'pop', { z: k.inverse - 0.1 })
        + IN(W / 2, tel ? 110 : 100, k.defaut - 0.2, note(tel ? 'Par défaut : le hook ne|répond pas, ça passe' : 'Par défaut : le hook ne répond pas, l’action passe', RG, 24), 'drop', { z: k.inverse - 0.2 })
        + `<g data-id="action" opacity="0">${note('action', OR, 22)}</g>`
        + IN(W / 2, tel ? 110 : 100, k.inverse - 0.1, note(tel ? 'Inverse ce réglage :|en panne, on bloque' : 'Inverse ce réglage : en panne, on bloque', VERT, 26), 'stamp')
        + IN(tel ? 240 : 660, tel ? 470 : 250, k.bloque - 0.2, K(0, 0, 1.8, cadenas()), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.piece - 0.4}">`
        + IN(tel ? 240 : 320, tel ? 300 : 300, k.piece - 0.2, R(tel ? -200 : -230, -140, tel ? 400 : 460, 280, '#0d2a2c', `rx="10" stroke="${TQ}" stroke-width="7"`) + T(0, -106, 'une pièce à part', { s: 24, f: PALE }), 'rise')
        + IN(tel ? 120 : 180, tel ? 434 : 434, k.piece, perso('robot', tel ? 150 : 180), 'rise')
        + IN(tel ? 390 : 490, tel ? 210 : 224, k.cles - 0.3, K(-30, 0, 1, cle()) + G(-6, 38, note('peu de clés', OR, 19)), 'pop')
        + IN(tel ? 320 : 370, tel ? 360 : 380, k.essai - 0.2, `<g data-id="table">${table('table d’essai')}</g>`, 'pop')
        + IN(tel ? 240 : 320, tel ? 106 : 104, k.essai - 0.1, note('Et fais l’essai', OR, 27), 'drop')
        + IN(tel ? 130 : 760, tel ? 510 : 220, k.retire - 0.2, note('1. retire le hook', VI, 22, { l: tel ? 230 : 300 }), 'droite')
        + IN(tel ? 240 : 760, tel ? 564 : 290, k.demande - 0.2, note('2. demande d’effacer', VI, 22, { l: tel ? 300 : 300 }), 'droite')
        + IN(tel ? 240 : 760, tel ? 626 : 384, k.disparait - 0.1, tampon(tel ? 'Disparue ?|Pas protégé' : 'Disparue ? Pas protégé', '#c22f48', 24), 'stamp')
        + '</g>',
      tick(t, $) {
        const a = $('action'); if (a) { const p = pr(t, k.passe - 0.8, 1.6, E.io); a.setAttribute('transform', `translate(${n(lerp(-60, W + 60, p))} ${vy + (tel ? 116 : 130)})`); a.style.opacity = p > 0 && p < 1 ? 1 : 0; }
        const tb = $('table'); if (tb) { const q = pr(t, k.disparait - 0.3, 0.9, E.in); tb.style.opacity = 1 - q * 0.9; tb.setAttribute('transform', `translate(0 ${n(q * 24)}) scale(${n(1 - q * 0.4)})`); }
      },
    };
  };

  /* 14. L'étagère déborde ; le plat avec et sans. */
  plans['Est-ce que ça sert ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const ex = tel ? 240 : 320, q = tel ? 4 : 5;
    const planche = (y) => R(tel ? -220 : -280, y, tel ? 440 : 560, 16, U('bois'), ct(3));
    const desc = (i) => { const x = ((i % q) - (q - 1) / 2) * (tel ? 106 : 108), y = Math.floor(i / q) * 108; return `<g data-id="k${i}">${G(x, y, caisse(76, 58) + `<g data-id="d${i}">${R(-40, 5, 80, 22, U('creme'), `rx="4" ${ct(2)}`) + lignesP(-30, 12, 56, 1) + R(-30, 19, 40, 4, '#a88c60')}</g>`)}</g>`; };
    const essais = (x, y, a) => many(10, (i) => IN(x + ((i % 5) - 2) * (tel ? 40 : 52), y + Math.floor(i / 5) * (tel ? 42 : 54), a + i * 0.1, i < 9 ? ok(tel ? 15 : 20) : ko(tel ? 15 : 20), 'pop'));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.meilleur - 0.4}">`
        + G(ex, tel ? 300 : 230, planche(0) + planche(108) + planche(216) + many(tel ? 12 : 15, desc))
        + IN(W / 2, tel ? 106 : 104, k.etagere - 0.1, note(tel ? 'Même fermée, une boîte|prend de la place' : 'Même fermée, une boîte prend de la place', OR, 25), 'drop', { z: k.deborde - 0.3 })
        + qui(tel ? 400 : 780, sol, tel ? 128 : 240, k.lit - 0.3, 'robot', tel ? '' : 'Claude')
        + IN(tel ? 240 : 780, tel ? 180 : 170, k.lit, note(tel ? 'nom + description, à chaque session' : 'nom + description|à chaque session', BL, tel ? 19 : 22), 'pop', { z: k.deborde - 0.2 })
        + IN(W / 2, tel ? 106 : 104, k.deborde - 0.1, tampon('L’étagère déborde', '#c22f48', 28), 'stamp', { z: k.jamais - 0.3 })
        + IN(W / 2, tel ? 180 : 104, k.disparaissent - 0.2, note('des descriptions disparaissent', VI, 21), 'pop', tel ? { z: k.jamais - 0.3 } : { z: k.jamais - 0.3 })
        + IN(W / 2, tel ? 106 : 104, k.jamais - 0.2, note('certaines Skills ne servent plus', RG, 25), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.meilleur - 0.4}">`
        + IN(W / 2, tel ? 100 : 104, k.meilleur - 0.2, note('Le plat est-il meilleur ?', OR, 28), 'drop', { z: k.range - 0.3 })
        + IN(tel ? 240 : 250, tel ? 260 : 300, k.deux - 0.3, panneau(tel ? 440 : 380, tel ? 210 : 270, { c: TQ, e: 5 }) + T(0, tel ? -66 : -90, 'Avec le kit', { s: 30, f: CREME, w: 900 }), 'gauche')
        + IN(tel ? 240 : 710, tel ? 490 : 300, k.deux - 0.1, panneau(tel ? 440 : 380, tel ? 210 : 270, { c: '#e4a93a', e: 5 }) + T(0, tel ? -66 : -90, 'Sans le kit', { s: 30, f: CREME, w: 900 }), 'rise')
        + IN(tel ? 240 : 480, tel ? 376 : 456, k.essais - 0.2, note('plusieurs essais de chaque', PALE, 20), 'pop', { z: k.range - 0.3 })
        + essais(tel ? 240 : 250, tel ? 244 : 270, k.avec - 0.1) + essais(tel ? 240 : 710, tel ? 474 : 270, k.sans - 0.1)
        + IN(tel ? 240 : 250, tel ? 340 : 390, k.bravo - 0.3, T(0, 10, '9 sur 10', { s: 34, f: VERT, w: 900 }), 'stamp')
        + IN(tel ? 240 : 710, tel ? 570 : 390, k.aussi - 0.2, T(0, 10, '9 sur 10 aussi', { s: 34, f: OR, w: 900 }), 'stamp')
        + IN(W / 2, tel ? 106 : 108, k.range - 0.2, tampon('Alors, range-le', '#c22f48', 34), 'stamp')
        + '</g>',
      tick(t, $) {
        const total = tel ? 12 : 15;
        for (let i = 0; i < total; i++) {
          const e = $('k' + i), d = $('d' + i); if (!e) continue;
          const a = i < q ? 0.1 + i * 0.12 : k.fermee - 0.4 + (i - q) * ((k.deborde - k.fermee) / (total - q));
          const p = pr(t, a, 0.4, E.back); e.style.opacity = cl((t - a) * 4); e.setAttribute('transform', `translate(0 ${n((1 - p) * -30)})`);
          if (d) d.style.opacity = i % 3 === 1 && t > k.disparaissent + i * 0.07 ? 0.05 : 1;
        }
      },
    };
  };

  /* 15. Quelqu'un répond : un nom sur la boîte, une date de sortie. */
  plans['Quelqu’un répond'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const toile = L('M-90-130Q-50-118-12-160M-90-96Q-50-100-12-160M-90-130L-40-104M90-130Q50-110 20-160', '#fff', 1.8, 'opacity=".7"');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.entrer - 0.4}">`
        + IN(tel ? 240 : 480, sol - 20, 0.1, caisse(tel ? 250 : 300, 180), 'rise')
        + IN(W / 2, tel ? 104 : 104, k.qui - 0.1, note('Qui s’occupe de cette boîte ?', OR, 26), 'drop', { z: k.abandonnee - 0.3 })
        + IN(tel ? 240 : 480, sol - 104, k.nom - 0.2, R(-90, -34, 180, 68, U('creme'), `rx="8" ${ct(3)}`) + T(0, -6, 'responsable', { s: 19, f: BRUN }) + T(0, 24, 'un nom', { s: 28, f: INK, w: 900 }), 'stamp', { z: k.abandonnee - 0.2 })
        + IN(tel ? 240 : 480, sol - 20, k.abandonnee - 0.1, toile, 'fade')
        + IN(W / 2, tel ? 104 : 104, k.abandonnee, note(tel ? 'Abandonnée,|elle ne prévient pas' : 'Une recette abandonnée ne prévient pas', VI, 26), 'drop')
        + IN(tel ? 240 : 780, tel ? 260 : 270, k.previent + 0.8, K(0, 0, 1, feuille(200, 130) + T(0, -22, '« Fais comme', { s: 23, f: INK }) + T(0, 10, 'd’habitude »', { s: 23, f: INK }) + lignesP(-70, 30, 140, 1)), 'pop')
        + IN(tel ? 240 : 780, tel ? 350 : 360, k.perimes - 0.2, tampon('Périmé', '#c22f48', 30), 'stamp')
        + qui(tel ? 70 : 180, sol, tel ? 150 : 240, k.perimes - 0.4, 'robot', '')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.entrer - 0.4}" data-z="${k.livrees - 0.4}">`
        + [['Pour entrer', TQ, k.entrer, [['un propriétaire', k.proprietaire], ['une relecture', k.relecture]]], ['Pour sortir', RG, k.sortir, [['une date', k.date], ['ce qui la remplace', k.remplace]]]].map(([titre, c, a, items], j) => {
          const x = tel ? 240 : 250 + j * 460, y = tel ? 220 + j * 270 : 270;
          return IN(x, y, a - 0.2, panneau(tel ? 440 : 400, tel ? 240 : 300, { c, e: 5 }) + T(0, tel ? -72 : -98, titre, { s: 32, f: CREME, w: 900 }), j ? 'droite' : 'gauche') + items.map(([t, ai], i) => IN(x, y + (tel ? -14 : -20) + i * (tel ? 68 : 82), ai - 0.2, note('✓ ' + t, c, 25, { l: tel ? 340 : 330 }), 'pop')).join('');
        }).join('')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.livrees - 0.4}">`
        + IN(W / 2, tel ? 104 : 104, k.livrees - 0.2, note(tel ? 'Les boîtes déjà livrées|restent dans les cuisines' : 'Les boîtes déjà livrées restent dans les cuisines', OR, 26), 'drop')
        + [0, 1, 2].map((i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 300 + i * 170 : sol; return IN(x, y, k.livrees - 0.3 + i * 0.2, K(0, 0, tel ? 0.62 : 1, cuisine(220, { sans: 1 }) + G(0, -88, caisse(150, 82, '1.0'))), 'rise'); }).join('')
        + IN(W / 2, tel ? 690 : 180, k.retire - 0.5, tampon(tel ? 'tant qu’on ne les retire pas' : 'Tant qu’on ne les retire pas', '#c22f48', tel ? 20 : 28), 'stamp')
        + '</g>',
    };
  };

  /* 16. À toi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, t1 = k.un - 0.4;
    const ry = (i) => (tel ? 260 + i * 110 : 220 + i * 98);
    const choix = (it, i) => { const bon = it.on != null, w = tel ? 450 : 680, h = tel ? 90 : 80; return IN(W / 2, ry(i), it.a - 0.1, panneau(w, h, { c: [VI, TQ, OR][i], nu: true, e: 4 }) + C(-w / 2 + 40, 0, 22, [VI, TQ, OR][i], ct(3)) + T(-w / 2 + 40, 9, String(i + 1), { s: 26, f: INK }) + T(14, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 21 : 27, f: CREME, max: w - 130 }) + `<g data-fx="fade" data-a="${k.reponse}">${bon ? R(-w / 2, -h / 2, w, h, 'none', `rx="12" stroke="${VERT}" stroke-width="7"`) : R(-w / 2, -h / 2, w, h, '#06181c', 'rx="12" opacity=".6"')}</g>`, 'gauche') + IN(W / 2 + w / 2 - 34, ry(i), k.reponse, bon ? ok(24) : ko(20), 'stamp'); };
    return {
      html: IN(W / 2, tel ? 110 : 110, k.toi - 0.2, tampon('À toi !', '#c22f48', 40), 'stamp', { z: k.deux - 0.4 })
        + `<g data-fx="fade" data-a="0" data-z="${t1}">`
        + IN(tel ? 240 : 480, sol, 0.15, ouverte(tel ? 250 : 300, 130), 'rise', { z: k.debranchent - 0.2 })
        + IN(tel ? 132 : 330, tel ? 270 : 250, k.hook - 0.2, panneau(tel ? 200 : 250, 170, { c: RG, e: 4 }) + G(0, -14, vanne(0.8)) + T(0, 62, 'hook : ne pas effacer', { s: 19, f: CREME, max: tel ? 184 : 230 }), 'drop', { z: k.debranchent - 0.2 })
        + IN(tel ? 348 : 630, tel ? 270 : 250, k.regles - 0.2, panneau(tel ? 200 : 250, 170, { c: BL, e: 4 }) + G(0, -18, K(0, 0, 0.9, livre())) + T(0, 62, 'noms des colonnes', { s: 19, f: CREME, max: tel ? 184 : 230 }), 'drop', { z: k.debranchent - 0.2 })
        + IN(W / 2, tel ? 110 : 110, k.deux - 0.1, note('Un kit, deux choses', TQ, 28), 'drop', { z: k.equipes - 0.3 })
        + IN(W / 2, tel ? 110 : 110, k.equipes - 0.1, note(tel ? 'Deux équipes n’aiment|pas ces règles…' : 'Deux équipes n’aiment pas ces règles…', VI, 26), 'drop', { z: k.effacee - 0.4 })
        + qui(tel ? 90 : 180, sol, tel ? 200 : 260, k.equipes, 'leon', '') + qui(tel ? 390 : 780, sol, tel ? 200 : 260, k.equipes + 0.3, 'employe', '')
        + IN(tel ? 240 : 480, sol, k.debranchent - 0.2, `<g data-id="jete">${caisse(tel ? 180 : 220, 120, '1.0')}</g>`, 'pop')
        + IN(tel ? 240 : 480, tel ? 330 : 260, k.debranchent, note('débranché', RG, 30), 'stamp')
        + IN(W / 2, tel ? 110 : 110, k.effacee - 0.2, tampon('Table effacée', '#c22f48', 34), 'stamp')
        + '</g>'
        + IN(W / 2, tel ? 124 : 112, t1, note('Que faire ?', OR, 30), 'pop', { z: k.marchait - 0.3 })
        + `<g data-fx="fade" data-a="${t1}" data-z="${k.marchait - 0.3}">${items.map(choix).join('')}</g>`
        + `<g data-fx="fade" data-a="${k.marchait - 0.3}">`
        + IN(W / 2, tel ? 110 : 110, k.marchait - 0.2, note('Le hook marchait très bien', VERT, 27), 'drop', { z: k.impose - 0.3 })
        + IN(W / 2, tel ? 180 : 180, k.debranche - 0.2, note(tel ? 'débranché avec tout le reste' : 'Il était débranché, avec tout le reste', RG, 22), 'pop', { z: k.impose - 0.3 })
        + IN(tel ? 130 : 280, sol, k.marchait - 0.2, caisse(tel ? 180 : 230, 140) + G(0, -52, vanne(0.95)), 'rise')
        + IN(tel ? 350 : 680, sol, k.marchait, caisse(tel ? 180 : 230, 140) + G(-36, -40, bocal('#e8a33a')) + G(36, -40, bocal('#a983e0')), 'rise')
        + IN(tel ? 130 : 280, tel ? 360 : 260, k.impose - 0.2, tampon(tel ? 'Impose|le gaz' : 'Impose le gaz', '#c22f48', 30), 'stamp')
        + IN(tel ? 350 : 680, tel ? 360 : 260, k.epices - 0.2, tampon(tel ? 'Laisse|les épices' : 'Laisse les épices', '#14785a', 30), 'stamp')
        + '</g>',
      tick(t, $) { const j = $('jete'); if (j) { const p = pr(t, k.debranchent + 0.5, 1, E.in); j.setAttribute('transform', `translate(0 ${n(p * 30)}) rotate(${n(-p * 16)})`); j.style.opacity = 1 - p * 0.55; } },
    };
  };

  /* 17. À retenir : lundi corrigé, mercredi partout. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.4}">`
        + IN(tel ? 120 : 140, tel ? 104 : 130, k.lundi - 0.3, note('Lundi', RG, 32), 'stamp')
        + qui(tel ? 90 : 140, tel ? 330 : sol, tel ? 150 : 240, 0.15, 'albert', '')
        + IN(tel ? 270 : 330, tel ? 300 : sol, k.corrige - 0.6, caisse(tel ? 150 : 170, 116), 'rise')
        + IN(tel ? 270 : 330, tel ? 254 : sol - 50, k.etiquette - 0.3, etiq('1.4', 1.1), 'stamp')
        + IN(tel ? 390 : 330, tel ? 196 : 300, k.corrige, note('faille ✓', VERT, 23), 'pop')
        + `<g data-fx="fade" data-a="${k.volontaires - 0.3}">${many(5, (i) => IN(tel ? 60 + i * 90 : 490 + i * 90, tel ? 430 : 300, k.volontaires - 0.2 + i * 0.12, perso(['leon', 'employe', 'virginie', 'gardien', 'chef'][i], tel ? 96 : 134) + G(0, tel ? -104 : -146, ok(14)), 'pop'))}</g>`
        + IN(tel ? 390 : 480, tel ? 104 : 110, k.mercredi - 0.1, note('Mercredi', VERT, 32), 'stamp')
        + many(tel ? 4 : 5, (i) => IN(tel ? 66 + i * 116 : 500 + i * 100, sol, k.toutes - 0.2 + i * 0.14, caisse(tel ? 90 : 84, 62, '1.4'), 'drop'))
        + IN(tel ? 240 : 700, tel ? 540 : 340, k.telephone - 0.4, note(tel ? 'aucun coup de fil' : 'Il n’a téléphoné à personne', OR, 23), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.retiens - 0.4}">`
        + IN(W / 2, tel ? 106 : 106, k.retiens - 0.2, tampon('La règle', '#c22f48', 32), 'stamp')
        + [['Un kit', k.kit, caisse(100, 74)], ['Une étiquette', k.uneetiquette, G(0, -34, etiq('1.4', 1.1))], ['Un catalogue', k.catalogue, G(0, -20, K(0, 0, tel ? 0.36 : 0.46, store(240, '')))]].map(([t, a, ico], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 220 + i * 128 : 270, w = tel ? 440 : 262; return IN(x, y, a - 0.2, panneau(w, tel ? 116 : 220, { c: [OR, RG, TQ][i], e: 5 }) + G(tel ? -136 : 0, tel ? 38 : 30, ico) + T(tel ? 60 : 0, tel ? 10 : 82, t, { s: 30, f: CREME, w: 900, max: tel ? 280 : 244 }), 'drop'); }).join('')
        + IN(W / 2, tel ? 586 : 424, k.impose - 0.2, note(tel ? 'Impose seulement|ce qui protège,' : 'Impose seulement ce qui protège,', RG, 25), 'rise')
        + IN(W / 2, tel ? 656 : 466, k.choix - 0.8, note('et laisse le reste au choix', VERT, 23), 'rise')
        + '</g>',
    };
  };

  /* 18. Trois caisses pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items;
    const coupe = (s, m) => { const out = ['']; for (const mot of s.split(' ')) { if ((out[out.length - 1] + ' ' + mot).trim().length > m && out[out.length - 1]) out.push(mot); else out[out.length - 1] = (out[out.length - 1] + ' ' + mot).trim(); } return out.join('|'); };
    const carteP = (x, i) => { const c = [OR, RG, TQ][i], w = tel ? 440 : 282, h = tel ? 146 : 330; return `<a href="#/m/${x.vers}">${panneau(w, h, { c, e: 5, nu: true })}${G(tel ? -160 : 0, tel ? 44 : -34, caisse(tel ? 84 : 140, tel ? 66 : 100) + G(0, tel ? -30 : -48, [K(0, 0, 0.6, livre()), vanne(0.6), plat('#e8a33a', 0.9)][i]))}${T(tel ? 50 : 0, tel ? -32 : 26, x.quoi, { s: 20, f: c, max: tel ? 320 : 262 })}${T(tel ? 50 : 0, tel ? 4 : 72, coupe(x.titre, tel ? 28 : 24), { s: tel ? 21 : 21, f: CREME, max: tel ? 320 : 262 })}</a>`; };
    return {
      html: IN(W / 2, tel ? 104 : 100, 0.1, tampon('Pour aller plus loin', '#14785a', 28), 'pop')
        + items.map((x, i) => IN(tel ? 240 : 180 + i * 300, tel ? 230 + i * 164 : 314, x.a - 0.2, carteP(x, i), 'rise')).join(''),
    };
  };

  /* D'un plan à l'autre, le tapis roulant emporte la scène vers la gauche. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films['plugins-distribution'] = { defs, fond, plans, passage, dur: 0.85 };
})();
