/* « Débit, quotas et capacité », film « l'usine à jetons de nuit » : le portique à diodes, la barrière 429, le réservoir de jetons d'or et les cadrans de la page.
   La caisse de supermarché du texte est montée dans cette usine : chaque limite est un cadran, un tuyau, une barrière ou une cuve. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#dq-${id})`;
  const INK = '#1a0b2e', PAP = '#fff6e6', OR = '#ffc04a', AMBRE = '#ffb02e', RG = '#ff4d6d', VE = '#48d597', TQ = '#54d6e8', VI = '#a68fd4', GR = '#6b6488';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="dq-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="dq-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#100920', '#2a1743', '#562b5c', '#7a3a58']) + lg('sol', ['#4a2c58', '#170b29']) + lg('me', ['#3f3066', '#b8a4e0', '#efe6ff', '#7c68ac', '#2c2050'], 1, 0)
    + lg('or', ['#ffeaa8', '#e4a338', '#8a5310'], 1, 1) + lg('ac', ['#6a5a9a', '#241944']) + lg('acier', ['#d3d8f4', '#8d91b9', '#454269'], 1, 0) + lg('bois', ['#d9a066', '#8e5a34'], 1, 0) + lg('aube', ['#3c4a92', '#a783b8', '#f6b48c', '#ffe2a8'])
    + halo('h-or', '#ffd27a', 0.8) + halo('h-rg', '#ff4d6d', 0.75) + halo('h-ve', '#48d597', 0.7) + halo('h-tq', '#54d6e8', 0.65)
    + '<pattern id="dq-pts" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#ffb02e" opacity=".13"/></pattern>';
  const SOL = (tel) => (tel ? 636 : 478);

  /* ---------- Les pièces de l'usine ---------- */
  const plat = (w, h, c = VI, o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#07030f', `rx="${o.rx ?? 14}" opacity=".4"`) + R(-w / 2, -h / 2, w, h, o.f || '#1d1138', `rx="${o.rx ?? 14}" stroke="${c}" stroke-width="3.5"`);
  /* Une étiquette, « | » passe à la ligne. */
  const etiq = (txt, c = VI, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.75; return plat(l, h, c, { f: o.f, rx: Math.min(h / 2, 18) }) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || '#fff', max: l - 20 }); };
  /* Le panneau à diodes du portique : le terme officiel en grand. */
  const led = (mot, sous, o = {}) => { const c = o.c || AMBRE, w = o.l || 440, s = o.s || 44, li = sous ? String(sous).split('|') : [], h = s * 1.15 + li.length * 25 + 38;
    return [-w / 2 + 40, w / 2 - 40].map((x) => R(x - 6, -h / 2 - 22, 12, 24, '#4a4770', ct(2.5)) + C(x, -h / 2 - 26, 22, U('h-or')) + F(`M${x - 11} ${-h / 2 - 22}a11 12 0 0 1 22 0Z`, '#ffc04a', ct(2))).join('')
      + plat(w, h, '#8d91b9', { f: '#454269', rx: 14 }) + R(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, '#0b0810', `rx="6" ${ct(2)}`) + R(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, U('pts'), 'rx="6"')
      + T(0, -h / 2 + 18 + s * 0.85, mot, { s, f: c, w: 900, max: w - 44 }) + (sous ? T(0, -h / 2 + s * 1.15 + 44, sous, { s: 20, f: '#fff3dc', w: 650, max: w - 40 }) : ''); };
  /* Un jeton d'or, de face aplatie. */
  const jeton = (r = 16) => EL(0, 3, r, r * 0.46, '#7a470c') + EL(0, 0, r, r * 0.46, U('or'), ct(1.5)) + EL(0, 0, r * 0.6, r * 0.24, 'none', 'stroke="#9a6418" stroke-width="1.5"');
  /* Le cadran en laiton ; « id » : son aiguille, réglée par vise(). « v » de 0 à 1,2. */
  const ang = (v) => -130 + 260 * cl(v / 1.2);
  const cadran = (r, nom, o = {}) => { const pt = (a, k) => `${n(r * k * Math.sin(a * 0.017453))} ${n(-r * k * Math.cos(a * 0.017453))}`; const arc = (a, b, c) => L(`M${pt(a, 0.7)}A${r * 0.7} ${r * 0.7} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(b, 0.7)}`, c, r * 0.12, 'style="stroke-linecap:butt"');
    return C(4, 7, r, '#07030f', 'opacity=".45"') + C(0, 0, r, U(o.or ? 'or' : 'me'), ct(3)) + C(0, 0, r * 0.86, '#1b1036') + arc(ang(0), ang(0.85), '#d9ccff') + arc(ang(0.85), ang(1.2), RG)
      + many(11, (i) => L(`M${pt(-130 + i * 26, 0.52)}L${pt(-130 + i * 26, 0.6)}`, '#b5a6dc', 2))
      + `<g ${o.id ? `data-id="${o.id}"` : ''} transform="rotate(${n(ang(o.v || 0))})">${L(`M0 ${r * 0.14}L0 ${-r * 0.68}`, o.c || '#ffd45e', Math.max(3.5, r * 0.075))}</g>` + C(0, 0, r * 0.11, U('or'), ct(2))
      + (nom ? T(0, r * 0.6, nom, { s: Math.max(19, r * 0.25), f: '#fff3dc', max: r * 1.3 }) : ''); };
  const vise = ($, id, v, t = 0) => { const a = $(id); if (a) a.setAttribute('transform', `rotate(${n(ang(v) + Math.sin(t * 9) * 1.1)})`); };
  /* Un tuyau et les jetons qui y courent. */
  const tuyau = (d, e = 30) => L(d, INK, e + 7, 'style="stroke-linecap:butt"') + L(d, '#6d58a0', e, 'style="stroke-linecap:butt"') + L(d, '#d9ccff', e * 0.14, 'opacity=".55"');
  const flux = (d, e = 10, v = 40) => AMB('dash', v, 1, L(d, '#ffd45e', e, 'stroke-dasharray="3 22"'));
  /* La cuve à jetons, le pied en (0,0), 200 x 290 ; les rangées « id0 »… se remplissent avec niveau(). */
  const cuve = (id, q = 9) => EL(6, 2, 128, 13, '#07030f', 'opacity=".5"') + R(-82, -44, 20, 44, U('me'), ct(2)) + R(62, -44, 20, 44, U('me'), ct(2))
    + F('M-100-252Q-100-306 0-306T100-252V-48Q100-22 0-22T-100-48Z', U('me'), ct(3.5)) + [-246, -50].map((y) => F(`M-103 ${y - 6}Q0 ${y + 22} 103 ${y - 6}V${y + 7}Q0 ${y + 35}-103 ${y + 7}Z`, U('or'), ct(1.5))).join('')
    + R(-64, -232, 128, 180, U('or'), `rx="46" ${ct(3)}`) + R(-56, -224, 112, 164, '#170d30', 'rx="39"')
    + many(q, (j) => `<g data-id="${id}${j}">${many(j % 2 ? 2 : 3, (i) => G((j % 2 ? -17 : -34) + i * 34, -76 - j * (132 / (q - 1)), jeton(17)))}</g>`)
    + L('M-44-196q8-20 28-24', '#fff', 5, 'opacity=".3"') + R(-30, -322, 60, 20, U('me'), ct(2)) + R(-40, -332, 80, 13, U('or'), ct(2));
  const niveau = ($, id, v, q = 9) => { for (let j = 0; j < q; j++) { const e = $(id + j); if (e) e.style.opacity = cl(v * q - j); } };
  /* La barrière du péage, le pivot en (0,0), vers la droite ; « id » la fait monter et descendre. */
  const barriere = (l, id, angle = 0) => R(-16, -6, 32, 70, U('acier'), ct(3)) + `<g ${id ? `data-id="${id}"` : ''} transform="rotate(${angle})">${R(-10, -13, l, 26, PAP, `rx="9" ${ct(3)}`)}${many(Math.floor((l - 40) / 52), (i) => F(`M${18 + i * 52} -11.5h24l-13 23h-24Z`, '#d93248'))}</g>` + C(0, 0, 18, U('or'), ct(3)) + C(0, 0, 5, INK);
  const baisse = ($, id, p) => { const e = $(id); if (e) e.setAttribute('transform', `rotate(${n(-62 * (1 - p))})`); };
  /* Le panneau rond 429. */
  const rond429 = (r = 56) => C(3, 6, r, '#07030f', 'opacity=".4"') + C(0, 0, r, PAP, ct(3)) + C(0, 0, r * 0.82, 'none', `stroke="#d93248" stroke-width="${r * 0.22}"`) + T(0, r * 0.24, '429', { s: r * 0.68, f: INK, w: 900 });
  /* Un chalet, le pied en (0,0). */
  const chalet = (id) => R(-19, -28, 38, 28, U('bois'), ct(2)) + F('M-27-26L0-49 27-26z', '#7c3048', ct(2.5)) + R(-12, -20, 10, 10, '#ffd27a', ct(1.5)) + R(3, -19, 9, 19, '#5a2f3a') + (id ? `<g data-id="${id}" opacity="0">${R(-19, -28, 38, 28, '#ff3b52', 'opacity=".55"')}${C(0, -52, 9, '#ff3b52', ct(2))}</g>` : '');
  /* Un paquet, posé en (0,0). */
  const paquet = (w = 40, h = 32, c = '#c8935a') => R(-w / 2, -h, w, h, c, `rx="3" ${ct(2.5)}`) + R(-5, -h, 10, h, '#f0d09c', 'opacity=".8"');
  /* Un chariot plein, roues au sol en (0,0), 110 de large ; il roule vers la droite. */
  const chariot = (plein = 1) => EL(0, 2, 64, 6, '#07030f', 'opacity=".45"')
    + (plein ? [[-34, -62, 30, 30, '#c8935a'], [0, -62, 34, 40, '#b87a8c'], [34, -62, 28, 26, '#8c9ac8'], [-18, -96, 30, 28, '#d9b066'], [18, -100, 32, 26, '#7cb8a0'], [0, -126, 30, 24, '#c8935a']].slice(0, Math.ceil(6 * plein)).map(([x, y, w, h, c]) => G(x, y, paquet(w, h, c))).join('') : '')
    + F('M-56-68H52L38-22H-42Z', '#3a2c62', `fill-opacity=".72" stroke="#d3d8f4" stroke-width="4" stroke-linejoin="round"`) + L('M-32-66l4 42M-8-66v42M18-66l-3 42M-50-46H45M-56-68L-70-80H-82M-42-22L-34-10H38', '#d3d8f4', 3.5) + C(-28, -7, 8, '#d3d8f4', ct(2.5)) + C(32, -7, 8, '#d3d8f4', ct(2.5));
  const client = (h = 130, qui = 'client') => perso(qui, h);
  /* Une enveloppe, centrée. */
  const env = (w = 38, c = PAP) => R(-w / 2, -w * 0.35, w, w * 0.7, c, `rx="3" ${ct(2.5)}`) + L(`M${-w / 2} ${-w * 0.32}L0 ${w * 0.06} ${w / 2} ${-w * 0.32}`, INK, 2);
  /* Le camion de livraison, roues au sol en (0,0), 270 de large ; il roule vers la droite. */
  const camion = (txt = '') => EL(0, 2, 150, 9, '#07030f', 'opacity=".45"') + R(-132, -132, 180, 104, U('ac'), `rx="10" ${ct(3.5)}`) + R(-132, -132, 180, 12, U('or'), ct(2)) + (txt ? T(-42, -70, txt, { s: 22, f: '#fff3dc', max: 160 }) : '')
    + F('M52-108h46q10 0 16 12l20 36v32H52Z', '#d9466b', ct(3.5)) + F('M64-98h32l18 34H64Z', '#bdf0ff', ct(2.5)) + R(-136, -34, 272, 14, '#262342', ct(2.5)) + [-90, -40, 92].map((x) => C(x, -15, 19, '#1b1430', ct(3)) + C(x, -15, 8, '#d7dbf4')).join('') + C(130, -44, 22, U('h-or')) + C(130, -44, 6, '#fff3c0');
  /* Une horloge, centrée ; « id » : l'aiguille. */
  const horloge = (r, id) => C(0, 0, r, U('or'), ct(3)) + C(0, 0, r * 0.84, PAP) + many(12, (i) => L(`M0 ${-r * 0.74}v${r * 0.1}`, INK, 2.5, `transform="rotate(${i * 30})"`)) + `<g data-id="${id}">${L(`M0 0V${-r * 0.62}`, '#d93248', 5)}</g>` + L(`M0 0H${r * 0.4}`, INK, 6) + C(0, 0, 6, INK);
  /* Une feuille de texte, centrée. */
  const feuille = (w, h, o = {}) => R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="6" ${ct(2.5)}`) + many(Math.floor((h - 24) / 18), (i) => R(-w / 2 + 12, -h / 2 + 14 + i * 18, w - 24 - (i % 3) * 14, 6, '#bda88c', 'rx="3"'));

  /* ================= Le lieu ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(57);
    const silo = (x, w, hh, o) => F(`M${x - w} ${sol}V${sol - hh}Q${x - w} ${sol - hh - w * 0.8} ${x} ${sol - hh - w * 0.8}T${x + w} ${sol - hh}V${sol}Z`, '#6a4a8a', `opacity="${o}"`) + [0.25, 0.62, 0.94].map((q) => R(x - w, sol - hh * q, w * 2, 5, '#c79ad0', `opacity="${o * 0.9}"`)).join('');
    const loin = tel ? silo(40, 46, 170, 0.28) + silo(450, 52, 230, 0.24) + silo(250, 30, 110, 0.18) : silo(60, 58, 190, 0.3) + silo(180, 36, 120, 0.2) + silo(790, 40, 150, 0.2) + silo(905, 62, 230, 0.28) + silo(470, 30, 90, 0.16);
    const feux = many(44, () => C(h() * W, sol - 150 + h() * 140, 2.2, '#ffd98a', `opacity="${(0.25 + h() * 0.4).toFixed(2)}"`));
    const etoiles = many(46, () => C(h() * W, h() * sol * 0.55, 0.7 + h() * 1.4, '#fff', `opacity="${(0.25 + h() * 0.5).toFixed(2)}"`));
    const passerelle = L(`M-10 ${sol - 46}H${W + 10}`, '#2c1a48', 16) + L(`M-10 ${sol - 52}H${W + 10}`, '#8a6fb8', 2.5, 'opacity=".5"') + many(Math.ceil(W / 90) + 1, (i) => L(`M${i * 90} ${sol - 46}V${sol}M${i * 90} ${sol - 46}l45 46 45-46`, '#2c1a48', 5, 'opacity=".7"'));
    return { html: R(-10, -10, W + 20, H + 20, U('ciel')) + etoiles + loin + feux + passerelle + EL(W / 2, sol - 60, W * 0.6, 200, U('h-rg'), 'opacity=".22"')
      + R(-10, sol, W + 20, H - sol + 10, U('sol')) + R(-10, sol - 3, W + 20, 6, '#e4a338') + many(8, (i) => R(30 + i * 128, sol + 26, 66, 7, '#b5a6dc', 'opacity=".3" rx="3"')) };
  }

  const plans = {};

  /* 1. Quarante chalets, tous rouges ; puis le petit compteur qui devrait rassurer. */
  plans['Mardi, dix heures'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), col = tel ? 5 : 8, px = tel ? 88 : 98, py = tel ? 52 : 62, x0 = W / 2 - (col - 1) * px / 2, y0 = tel ? 222 : 188;
    const grille = many(40, (i) => IN(x0 + (i % col) * px, y0 + Math.floor(i / col) * py, i < 1 ? 0 : k.prete + i * 0.05, chalet('c' + i), 'pop'));
    const cx = tel ? 240 : 330, cy = tel ? 270 : 290, r = tel ? 124 : 140;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.mais - 0.3}">${grille}</g>`
        + IN(W / 2, tel ? 110 : 98, 0.2, etiq('Le Raclette Palace prête son assistant', VI, tel ? 20 : 25), 'pop', { z: k.quarante })
        + IN(W / 2, tel ? 110 : 98, k.quarante, etiq('40 chalets partenaires', OR, tel ? 28 : 32), 'stamp', { z: k.mardi - 0.2 })
        + IN(W / 2, tel ? 110 : 98, k.mardi - 0.1, etiq('Mardi, 10 h', TQ, 32), 'stamp', { z: k.erreur - 0.3 })
        + IN(W / 2, tel ? 126 : 116, k.erreur - 0.2, led('429', 'trop d’appels', { c: '#ff5a4e', s: 54, l: tel ? 330 : 360 }), 'drop', { z: k.mais - 0.3 })
        + IN(tel ? 430 : 884, tel ? 650 : 420, k.bloque, rond429(tel ? 40 : 52), 'stamp', { z: k.mais - 0.3 })
        + IN(cx, cy, k.mais - 0.2, cadran(r, 'RPM', { id: 'rpm', or: 1 }), 'pop')
        + IN(cx, cy + r + 34, k.mais + 0.5, etiq('300 requêtes / minute', TQ, 23), 'rise')
        + IN(cx, cy + r + 84, k.limite, etiq('limite : 4 000', VI, 23), 'rise')
        + IN(tel ? 360 : 700, sol, k.mais - 0.1, perso('albert', tel ? 176 : 250), 'rise')
        + IN(tel ? 330 : 690, tel ? 452 : 220, k.loin - 0.8, etiq('On est super loin !', PAP, 22, { f: PAP, tf: INK }), 'pop', { z: k.pourquoi - 0.2 })
        + IN(tel ? 240 : 700, tel ? 100 : 112, k.pourquoi - 0.15, led('Pourquoi ça bloque ?', '', { s: tel ? 34 : 34, l: tel ? 420 : 420 }), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 40; i++) { const e = $('c' + i); if (e) e.style.opacity = cl((t - k.bloque - ((i * 17) % 40) * 0.022) * 5); }
        vise($, 'rpm', (300 / 4000) * pr(t, k.mais, 0.9, E.back), t);
      },
    };
  };

  /* 2. La caisse : clients, articles, sacs ; puis les chariots énormes. */
  plans['Trois compteurs à la caisse'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ty = tel ? 500 : 378;
    const tapis = (x, y, l) => R(x, y, l, 26, '#2b2750', `rx="13" ${ct(3)}`) + AMB('dash', 34, 1, L(`M${x + 14} ${y + 8}H${x + l - 14}`, '#8d91b9', 5, 'stroke-dasharray="4 18"')) + R(x + 10, y + 26, 16, sol - y - 26, U('acier'), ct(2)) + R(x + l - 26, y + 26, 16, sol - y - 26, U('acier'), ct(2));
    const sac = (x) => G(x, 0, F('M-24 0V-46h48V0Z', '#a783f0', ct(3)) + L('M-12-46q0-20 12-20t12 20', '#d9ccff', 4) + C(0, -22, 8, U('or'), ct(1.5)));
    const cx = tel ? [84, 240, 396] : [180, 480, 780], cy = tel ? 252 : 200, r = tel ? 70 : 68;
    const noms = [['Les clients', 'RPM', 'requêtes', TQ, k.clients, k.requetes], ['Les articles', 'ITPM', 'tokens entrants', OR, k.articles, k.entrent], ['Les sacs', 'OTPM', 'tokens sortants', VI, k.sacs, k.sortent]];
    const trois = noms.map(([quoi, sig, sous, c, a, b], i) => IN(cx[i], cy, a, cadran(r, '', { id: 'd' + i, c }), 'pop')
      + IN(cx[i], cy + r + 26, a + 0.15, etiq(quoi, c, tel ? 20 : 23), 'rise', { z: b - 0.2 })
      + IN(cx[i], cy + r + 26, b - 0.1, etiq(sig, c, 30), 'stamp') + IN(cx[i], cy + r + 66, b + 0.2, T(0, 0, sous, { s: tel ? 19 : 20, f: '#fff3dc', max: tel ? 150 : 260 }), 'fade')).join('');
    const scene1 = tapis(tel ? 24 : 70, ty, tel ? 432 : 820)
      + `<g data-id="file">${IN(tel ? 58 : 130, ty + (sol - ty), k.caisse, client(tel ? 124 : 120, 'client'), 'gauche')}${IN(tel ? 122 : 220, sol, k.caisse + 0.4, client(tel ? 112 : 106, 'employe'), 'gauche')}</g>`
      + many(6, (i) => `<g data-id="a${i}" opacity="0">${paquet(34 + (i % 3) * 6, 26 + (i % 2) * 10, ['#c8935a', '#b87a8c', '#8c9ac8'][i % 3])}</g>`)
      + IN(tel ? 360 : 780, ty, k.caisse + 1.2, sac(-30) + sac(30), 'drop');
    const chx = tel ? 240 : 285;
    const cd = [['RPM', '8 %', TQ, k.fois, 0.08], ['ITPM', '180 %', RG, k.total, 1.8], ['OTPM', '', VI, k.nous + 0.2, 0.12]];
    const scene2 = IN(chx, tel ? 100 : 100, k.nous, etiq('Peu de clients, des chariots énormes', OR, tel ? 20 : 24), 'pop', { z: k.premier - 0.2 })
      + `<g data-id="chs">${[0, 1, 2].map((i) => IN(tel ? 82 + i * 150 : 110 + i * 150, sol, k.nous + 0.15 + i * 0.25, K(0, 0, tel ? 0.95 : 1.05, chariot(1)), 'gauche')).join('')}</g>`
      + IN(tel ? 160 : 560, tel ? 600 : sol, k.chariots + 0.3, client(tel ? 96 : 130, 'client'), 'rise', { z: k.premier - 0.2 })
      + IN(tel ? 240 : 285, tel ? 160 : 180, k.fois, etiq('300 × 12 000 tokens', VI, 25), 'gauche')
      + IN(tel ? 240 : 285, tel ? 216 : 240, k.total, etiq('= 3 600 000 tokens', RG, tel ? 28 : 30), 'stamp')
      + IN(tel ? 240 : 285, tel ? 272 : 296, k.deux, etiq('limite : 2 000 000', OR, 23), 'rise')
      + cd.map(([nom, val, c, a, v], i) => { const x = tel ? 84 + i * 156 : 550 + i * 150, y = tel ? 392 : 190 + (i === 1 ? 26 : 0), rr = tel ? (i === 1 ? 72 : 60) : (i === 1 ? 86 : 60); return IN(x, y, a - 0.1, cadran(rr, nom, { id: 'e' + i, c: i === 1 ? RG : '#ffd45e', or: i === 1 }), 'pop') + (val ? IN(x, y + rr + 24, a + 0.2, etiq(val, c, i === 1 ? 30 : 22), 'stamp') : ''); }).join('')
      + IN(tel ? 20 : 510, tel ? 556 : 408, k.premier - 0.2, barriere(tel ? 450 : 420, 'bar', -62), 'fade')
      + IN(W / 2, tel ? 100 : 98, k.premier, led('Le premier plein arrête tout', '', { s: 28, l: tel ? 420 : 440, c: '#ff5a4e' }), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.nous - 0.4}">${IN(W / 2, tel ? 110 : 98, k.caisse - 0.2, etiq('La caisse d’un supermarché', OR, tel ? 23 : 28), 'pop', { z: k.clients - 0.3 })}`
        + IN(W / 2, tel ? 380 : 322, k.trois - 0.2, etiq('Trois façons de la bloquer', RG, tel ? 24 : 28), 'stamp', { z: k.clients - 0.3 })
        + [0, 1, 2].map((i) => IN(cx[i], cy + 10, k.caisse + 0.2 + i * 0.25, plat(tel ? 120 : 150, tel ? 110 : 120, [TQ, OR, VI][i]) + T(0, -14, 'caisse', { s: 22, f: '#fff3dc' }) + T(0, 36, String(i + 1), { s: 48, f: [TQ, OR, VI][i], w: 900 }), 'drop', { z: [k.clients, k.articles, k.sacs][i] - 0.15 })).join('')
        + scene1 + trois + IN(W / 2, tel ? 108 : 94, k.pareil, etiq('Claude compte pareil, chaque minute', VI, tel ? 20 : 25), 'pop', { z: k.rate - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.rate - 0.1, led('Rate limit', '', { s: 40, l: tel ? 320 : 330 }), 'drop') + '</g>' + scene2,
      tick(t, $) {
        for (let i = 0; i < 6; i++) { const e = $('a' + i); if (!e) continue; const q = t - k.caisse - 0.8 - i * 0.28; const l = tel ? 300 : 420, x = (tel ? 110 : 290) + ((Math.max(0, q) * 70 + (5 - i) * l / 6) % l); e.setAttribute('transform', `translate(${n(x)} ${ty})`); e.style.opacity = q > 0 ? 1 : 0; }
        [[k.clients, 0.55], [k.articles, 0.7], [k.sacs, 0.6]].forEach(([a, v], i) => vise($, 'd' + i, v * pr(t, a + 0.1, 0.8, E.back), t));
        cd.forEach(([, , , a, v], i) => vise($, 'e' + i, Math.min(1.2, v) * pr(t, a, 0.9, E.back), t));
        baisse($, 'bar', pr(t, k.premier, 0.7, E.bounce));
      },
    };
  };

  /* 3. Le passage du cache, sans compteur ; puis la balance des sacs. */
  plans['Ce qui ne compte pas'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const y1 = tel ? 268 : 220, y2 = tel ? 486 : 392, gx = tel ? 240 : 470;
    const rail = (y, c) => R(-10, y, W + 20, 20, '#2b2750', ct(3)) + AMB('dash', 30, 1, L(`M0 ${y + 10}H${W}`, c, 5, 'stroke-dasharray="4 18"'));
    const portique = L(`M${gx - 62} ${y2}V${y2 - 112}H${gx + 62}V${y2}`, INK, 20) + L(`M${gx - 62} ${y2}V${y2 - 112}H${gx + 62}V${y2}`, '#a9afd2', 12) + G(gx, y2 - 146, cadran(tel ? 46 : 50, '', { id: 'cpt', or: 1 })) + G(gx, y2 + 44, etiq('compteur', OR, 20));
    const frigo = R(-66, -132, 132, 132, U('acier'), `rx="16" ${ct(3.5)}`) + R(-54, -120, 108, 108, '#143a52', 'rx="10"') + C(0, -66, 80, U('h-tq')) + many(3, (i) => G(-20 + i * 20, -36 - i * 8, paquet(30, 22, '#7fdcef'))) + many(5, (i) => L(`M${-44 + i * 22} -118l-4 16`, '#e8fbff', 3, 'opacity=".8"')) + T(0, -140, 'CACHE', { s: 28, f: TQ, w: 900 });
    const sc1 = rail(y1, TQ) + rail(y2, OR) + IN(tel ? 78 : 110, y1, 0, frigo, 'fade') + portique
      + many(5, (i) => `<g data-id="h${i}" opacity="0">${paquet(38, 30, '#7fdcef')}</g>`) + many(3, (i) => `<g data-id="m${i}">${paquet(38, 30, '#c8935a')}</g>`)
      + IN(tel ? 320 : 700, y1 - 66, k.cache, etiq('Relu depuis le cache', TQ, tel ? 21 : 24), 'droite', { z: k.nentre })
      + IN(tel ? 330 : 720, y1 - 66, k.nentre, etiq('non compté', VE, 30, { tf: VE }), 'stamp')
      + IN(W / 2, tel ? 100 : 98, k.bonne - 0.2, etiq(tel ? 'Certains articles passent|sans être comptés' : 'Certains articles passent sans être comptés', VE, tel ? 22 : 26), 'pop', { z: k.api - 0.2 })
      + IN(W / 2, tel ? 100 : 98, k.api - 0.1, etiq('Sur l’API Claude', VI, 28), 'pop', { z: k.mieux - 0.2 })
      + IN(W / 2, tel ? 110 : 98, k.mieux, etiq(tel ? 'Plus de monde passe,|même limite' : 'Plus de monde passe, avec la même limite', OR, tel ? 23 : 26), 'stamp')
      + [0, 1, 2, 3].map((i) => IN(tel ? 60 + i * 112 : 600 + i * 95, sol + (tel ? 0 : 34), k.plus + i * 0.22, client(tel ? 110 : 108, i % 2 ? 'employe' : 'client'), 'rise')).join('');
    const bx = tel ? 240 : 480, by = tel ? 470 : 404;
    const balance = R(bx - 12, by, 24, sol - by, U('acier'), ct(3)) + R(bx - 90, sol - 12, 180, 14, U('acier'), `rx="5" ${ct(2.5)}`) + R(bx - (tel ? 200 : 260), by - 8, tel ? 400 : 520, 18, U('or'), `rx="8" ${ct(3)}`);
    const gx1 = bx - (tel ? 112 : 180), gx2 = bx + (tel ? 112 : 180);
    const prevu = `<g data-id="prevu">${F('M-70 0L-84-170Q0-200 84-170L70 0Z', 'none', `stroke="#d9ccff" stroke-width="5" stroke-dasharray="12 10"`)}</g>`;
    const rempli = F('M-56 0L-62-70Q0-92 62-70L56 0Z', '#a783f0', ct(3.5)) + many(3, (i) => G(-24 + i * 24, -78 - (i === 1 ? 10 : 0), jeton(15))) + C(0, -34, 13, U('or'), ct(2));
    const sc2 = balance + IN(gx1, by - 8, k.revanche - 0.1, prevu, 'fade') + IN(gx2, by - 8, k.remplis - 0.2, rempli, 'drop')
      + IN(gx1, by + 44, k.revanche, etiq('max_tokens : prévu', VI, tel ? 19 : 23), 'rise') + IN(gx2, by + 44, k.remplis, etiq('rempli : compté', OR, tel ? 19 : 23), 'rise')
      + IN(W / 2, tel ? 110 : 100, k.revanche, etiq('Baisser max_tokens ?', VI, 28), 'pop', { z: k.sert - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.sert - 0.1, etiq(tel ? 'Ça ne libère|aucun quota' : 'Ça ne libère aucun quota', RG, 30), 'stamp')
      + IN(bx, tel ? 270 : 240, k.quota - 0.1, cadran(tel ? 66 : 76, '', { id: 'q' }), 'pop') + IN(bx, tel ? 360 : 344, k.quota + 0.2, etiq('quota', OR, 21), 'pop')
      + IN(tel ? 420 : 780, tel ? 270 : 240, k.sert + 0.2, ko(34), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.revanche - 0.4}">${sc1}</g>` + `<g data-fx="fade" data-a="${k.revanche - 0.4}">${sc2}</g>`,
      tick(t, $) {
        for (let i = 0; i < 5; i++) { const e = $('h' + i); if (!e) continue; const q = t - k.cache - i * 0.55, v = t > k.mieux ? 210 : 150, x = (tel ? 100 : 150) + ((Math.max(0, q) * v) % (W - 80)); e.setAttribute('transform', `translate(${n(x)} ${y1})`); e.style.opacity = q > 0 ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const e = $('m' + i); if (e) e.setAttribute('transform', `translate(${n((t * 46 + i * W / 3) % (W + 60) - 30)} ${y2})`); }
        vise($, 'cpt', 0.45, t * 0.4);
        const p = $('prevu'); if (p) p.setAttribute('transform', `scale(1 ${(1 - 0.45 * pr(t, k.quota, 1, E.io)).toFixed(3)})`);
        vise($, 'q', 0.6, t * 0.4);
      },
    };
  };

  /* 4. Un par seconde, le seau qui se remplit goutte à goutte, les caisses qu'on ouvre par étapes. */
  plans['Pas tous à la fois'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const a2 = k.seau - 0.4, a3 = k.caisses - 0.4;
    /* a) le tourniquet */
    const tx = tel ? 240 : 480;
    const s1 = IN(tx, tel ? 100 : 98, 0.1, etiq('60 clients par minute', VI, 28), 'pop', { z: k.seconde - 0.2 })
      + IN(tx, tel ? 100 : 98, k.seconde - 0.1, etiq('un par seconde', VE, 30), 'stamp', { z: k.coup - 0.2 })
      + IN(tx, tel ? 100 : 98, k.coup - 0.1, etiq('pas 60 d’un coup', RG, 30), 'stamp')
      + IN(tx, sol, 0, R(-16, -130, 32, 130, U('acier'), ct(3)) + `<g data-id="tour">${L('M0-110h62M0-110l-31 12M0-110l-31-12', '#d3d8f4', 9)}</g>` + C(0, -110, 14, U('or'), ct(3)), 'fade')
      + many(5, (i) => `<g data-id="p${i}">${client(tel ? 128 : 150, i % 2 ? 'employe' : 'client')}</g>`)
      + many(12, (i) => IN(tx - (tel ? 200 : 380) + (i % 6) * (tel ? 30 : 48), sol - (i > 5 ? 130 : 0) - (tel ? 0 : 0), k.coup + i * 0.04, client(tel ? 118 : 140, i % 3 ? 'client' : 'employe'), 'gauche'))
      + IN(tx, tel ? 280 : 250, 0.2, horloge(tel ? 62 : 72, 'aig'), 'pop') + IN(tx + (tel ? 150 : 190), tel ? 280 : 260, k.coup + 0.6, ko(40), 'stamp');
    /* b) le seau */
    const bx = tel ? 160 : 400, by = tel ? 590 : 450;
    const seau = F('M-112-210L-86 0H86L112-210', '#170d30', 'fill-opacity=".75"') + many(8, (j) => `<g data-id="g${j}">${many(4, (i) => G(-54 + i * 36 + (j % 2) * 5, -14 - j * 23, jeton(18)))}</g>`)
      + L('M-112-210L-86 0H86L112-210', '#d3d8f4', 8) + L('M-102-130H102M-92-50H92', U('or'), 9) + EL(0, -210, 112, 14, 'none', 'stroke="#d3d8f4" stroke-width="7"') + L('M-112-210Q0-300 112-210', '#d3d8f4', 5);
    const s2 = IN(bx, by, a2, seau, 'rise')
      + IN(0, 0, k.goutte - 0.4, tuyau(`M${bx - 200} ${by - 320}H${bx - 20}V${by - 284}`, 24), 'fade') + many(2, (i) => `<g data-id="gt${i}" opacity="0">${jeton(11)}</g>`)
      + many(3, (i) => `<g data-id="ap${i}" opacity="0">${env(46)}</g>`)
      + IN(tel ? 390 : 730, tel ? 440 : 290, k.puise, etiq('chaque appel|y puise', TQ, tel ? 21 : 24), 'droite', { z: k.vides - 0.1 })
      + IN(tel ? 390 : 730, tel ? 440 : 290, k.attendre - 0.4, horloge(tel ? 52 : 66, 'att') + G(0, tel ? 84 : 102, etiq('attendre', RG, 24)), 'pop', { z: a3 })
      + IN(tel ? 240 : 730, tel ? 110 : 130, k.bucket - 0.2, led('Token bucket', tel ? 'se remplit goutte à goutte' : 'un seau qui se remplit|goutte à goutte', { s: 38, l: tel ? 370 : 340 }), 'stamp')
      + IN(tel ? 240 : 730, tel ? 104 : 130, a2 + 0.2, etiq('Un seau', OR, 28), 'pop', { z: k.bucket - 0.3 });
    /* c) les caisses */
    const nc = 6, w = tel ? 66 : 112, x0 = W / 2 - (nc - 1) * (w + 10) / 2, cy = tel ? 470 : 340;
    const caisses = many(nc, (i) => { const x = x0 + i * (w + 10); return G(x, cy, R(-w / 2, -110, w, 110, U('ac'), `rx="8" ${ct(3)}`) + R(-w / 2 + 8, -98, w - 16, 44, '#0b0810', 'rx="4"') + `<g data-id="on${i}" opacity="0">${C(0, -122, 30, U('h-ve'))}${R(-w / 2 + 8, -98, w - 16, 44, VE, 'rx="4"')}</g><g data-id="off${i}" opacity="0">${C(0, -122, 30, U('h-rg'))}${R(-w / 2 + 8, -98, w - 16, 44, RG, 'rx="4"')}</g>` + C(0, -122, 10, U('or'), ct(2)) + R(-w / 2, -40, w, 12, U('or'), ct(2))); });
    const marches = many(nc, (i) => { const x = x0 + i * (w + 10), hh = 20 + i * (tel ? 20 : 20); return IN(x, cy + 14 + 130, k.ramp + i * 0.2, R(-w / 2, -hh, w, hh, U('or'), `rx="5" ${ct(2.5)}`), 'leve'); });
    const ruee = Array.from({ length: 6 }, (_, i) => i).map((i) => IN(x0 + i * (w + 10), cy + (tel ? 150 : 132), k.caisses + 0.1 + i * 0.08, client(tel ? 110 : 120, i % 2 ? 'employe' : 'client'), 'rise', { z: k.ramp - 0.4 })).join('');
    const s3 = IN(0, 0, a3, caisses, 'fade') + ruee + marches
      + IN(W / 2, tel ? 118 : 110, k.caisses - 0.1, etiq(tel ? 'Toutes les caisses|d’un coup ?' : 'Toutes les caisses d’un coup ?', VI, 28), 'pop', { z: k.aime - 0.2 })
      + IN(W / 2, tel ? 118 : 110, k.aime - 0.1, etiq('L’API n’aime pas', RG, 30), 'stamp', { z: k.ramp - 0.5 })
      + IN(W / 2, tel ? 126 : 130, k.ramp - 0.3, led('Ramp limit', 'la vitesse à laquelle tu grandis', { s: 42, l: tel ? 400 : 420 }), 'stamp', { z: k.etale - 0.2 })
      + IN(W / 2, tel ? 110 : 106, k.etale - 0.1, etiq(tel ? 'Étale tes envois,|monte par étapes' : 'Étale tes envois, monte par étapes', VE, 28), 'stamp')
      + many(6, (i) => IN(x0 + i * (w + 10), tel ? 240 : 220, k.etale + i * 0.3, env(tel ? 44 : 56), 'drop'));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${a2}">${s1}</g><g data-fx="fade" data-a="0" data-z="${a3}">${s2}</g>` + s3,
      tick(t, $) {
        for (let i = 0; i < 5; i++) { const e = $('p' + i); if (!e) continue; const u = (t * 1 + i) % 5; const pas = Math.floor(u) + E.io(cl((u % 1) * 2)); e.setAttribute('transform', `translate(${n(tx - (tel ? 270 : 360) + pas * (tel ? 95 : 130))} ${sol})`); e.style.opacity = t < k.coup || pas > 2.6 ? cl(Math.min(pas * 2, (5 - pas) * 2)) : 0; }
        const tr = $('tour'); if (tr) tr.setAttribute('transform', `translate(0 0) scale(${(1 - 0.18 * Math.abs(Math.sin(t * Math.PI))).toFixed(3)} 1)`);
        const ag = $('aig'); if (ag) ag.setAttribute('transform', `rotate(${Math.floor(t) * 6})`);
        const plein = t < k.goutte ? 0.25 : t < k.vides ? lerp(0.25, 0.9, pr(t, k.goutte, 2.5, E.lin)) - 0.22 * pr(t, k.puise, 1.4, E.io) : t < k.attendre ? lerp(0.68, 0, pr(t, k.vides, 0.9, E.io)) : lerp(0, 0.85, pr(t, k.attendre, a3 - k.attendre, E.lin));
        niveau($, 'g', plein, 8);
        for (let i = 0; i < 2; i++) { const e = $('gt' + i); if (!e) continue; const u = (t * 1.3 + i / 2) % 1; e.setAttribute('transform', `translate(${bx - 20} ${n(by - 276 + u * u * 250 * (1 - plein * 0.7))})`); e.style.opacity = t > k.goutte - 0.2 && t < a3 ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const e = $('ap' + i); if (!e) continue; const a = (t >= k.vides - 0.2 ? k.vides - 0.2 : k.puise - 0.2) + i * 0.3, u = cl((t - a) / 1); e.setAttribute('transform', `translate(${n(lerp(bx, bx + (tel ? 200 : 250), u) + i * 6)} ${n(by - 200 - Math.sin(u * 3.14) * 90 + i * 30)}) rotate(${n(u * 20)})`); e.style.opacity = u > 0 && u < 1 ? 1 : 0; }
        const at = $('att'); if (at) at.setAttribute('transform', `rotate(${n((t - k.attendre) * 90)})`);
        for (let i = 0; i < nc; i++) { const off = $('off' + i), on = $('on' + i); if (!off) continue; const rouge = t >= k.caisses + 0.4 && t < k.ramp - 0.2; const vert = t >= k.ramp + i * 0.25; off.style.opacity = rouge ? 1 : 0; on.style.opacity = vert ? 1 : 0; }
      },
    };
  };

  /* 5. Les trois tuyaux en série : le plus étroit décide. */
  plans['La caisse qui coince'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    /* Les trois vannes le long de la conduite : largeur à leur étranglement. */
    const P = tel ? [[150, 220], [150, 350], [150, 480]] : [[240, 320], [480, 320], [720, 320]];
    const conduite = tel ? tuyau('M150 140V610', 100) : tuyau('M40 320H920', 104);
    const etroit = (i, larg) => { const d = tel ? `translate(${P[i][0]} ${P[i][1]})` : `translate(${P[i][0]} ${P[i][1]}) rotate(-90)`; return `<g transform="${d}">${R(-66, -40, 132, 80, '#241944', `rx="10" ${ct(3)}`)}<g data-id="t${i}">${R(-1, -36, 2, 72, '#0b0810')}<g data-id="f${i}">${AMB('dash', 44, 1, L('M0-36V36', '#ffd45e', 1, 'stroke-dasharray="7 9"'))}</g></g>${R(-72, -48, 144, 14, U('or'), ct(2.5))}${R(-72, 34, 144, 14, U('or'), ct(2.5))}</g>`; };
    const infos = [['Les clients', 'RPM', '4 000', TQ, k.clients], ['Les articles', 'ITPM', '1 000', OR, k.articles], ['Les sacs', 'OTPM', '500', RG, k.sacs]];
    const legendes = infos.map(([quoi, sig, v, c, a], i) => { const x = tel ? 330 : P[i][0], y = tel ? P[i][1] : 186; return IN(x, y, a - 0.15, plat(tel ? 180 : 196, tel ? 100 : 110, c) + T(0, tel ? -18 : -22, sig, { s: 24, f: c, w: 900 }) + `<g data-id="v${i}">${T(0, tel ? 28 : 30, v, { s: 42, f: '#fff', w: 900 })}</g>`, 'pop') + IN(x, y, 0.2, plat(tel ? 180 : 196, tel ? 100 : 110, GR) + T(0, -2, sig, { s: 24, f: c, w: 900 }) + T(0, 32, '?', { s: 28, f: '#d9ccff' }), 'fade', { z: a - 0.15 }); }).join('');
    return {
      html: conduite + [0, 1, 2].map((i) => etroit(i)).join('') + legendes
        + IN(W / 2, tel ? 96 : 98, k.avant, etiq(tel ? 'Quelle caisse coince ?' : 'Avant de toucher à rien : où ça coince ?', VI, tel ? 25 : 28), 'pop', { z: k.compteur - 0.2 })
        + IN(W / 2, tel ? 96 : 98, k.compteur - 0.1, etiq('Requêtes possibles par minute', TQ, tel ? 22 : 27), 'pop', { z: k.cache - 0.3 })
        + IN(0, 0, k.coince - 0.2, `<g data-id="loupe">${C(0, 0, 46, '#bdf0ff', 'fill-opacity=".2" stroke="#e9e4ff" stroke-width="9"')}${L('M33 33L70 70', U('or'), 18)}</g>`, 'fade', { z: k.clients - 0.3 })
        + IN(tel ? 330 : 720, tel ? 578 : 412, k.petit, etiq('Ta vraie capacité : 500', RG, tel ? 20 : 26), 'stamp', { z: k.reste - 0.3 })
        + IN(tel ? 150 : 720, tel ? 480 : 320, k.petit - 0.1, EL(0, 0, 90, 66, 'none', `stroke="${RG}" stroke-width="5" stroke-dasharray="14 9"`), 'stamp')
        + IN(W / 2, tel ? 96 : 98, k.cache - 0.2, etiq('Tu améliores le cache…', VI, 27), 'pop', { z: k.mauvaise - 0.2 })
        + IN(tel ? 330 : 480, tel ? 428 : 434, k.deux + 0.4, etiq('élargi', OR, 22), 'rise')
        + IN(tel ? 330 : 720, tel ? 578 : 412, k.reste, etiq('toujours 500', RG, 28), 'stamp')
        + IN(W / 2, tel ? 96 : 100, k.mauvaise - 0.1, led('La mauvaise caisse', '', { s: 32, c: '#ff5a4e', l: tel ? 390 : 420 }), 'stamp'),
      tick(t, $) {
        const g = pr(t, k.cache + 1, 1.4, E.io), ouv = [lerp(96, 88, pr(t, k.clients, 0.8)), lerp(96, lerp(44, 78, g), pr(t, k.articles, 0.8)), lerp(96, 22, pr(t, k.sacs, 0.8))];
        const avant = [pr(t, k.clients, 0.8), pr(t, k.articles, 0.8), pr(t, k.sacs, 0.8)];
        [0, 1, 2].forEach((i) => { const a = $('t' + i); if (!a) return; const w = avant[i] ? ouv[i] : 96; a.firstChild.setAttribute('x', n(-w / 2)); a.firstChild.setAttribute('width', n(w)); a.querySelector('path').setAttribute('stroke-width', n(w * 0.8)); });
        const v = $('v1'); if (v) { const val = Math.round(lerp(1000, 2000, g) / 100) * 100; const x = v.querySelector('text'); const s = val >= 2000 ? '2\u00a0000' : val <= 1000 ? '1\u00a0000' : `1\u00a0${String(val - 1000).padStart(3, '0')}`; if (x.textContent !== s) x.textContent = s; x.setAttribute('fill', g > 0.5 ? OR : '#fff'); }
        const lp = $('loupe'); if (lp) { const u = cl((t - k.coince) / (k.clients - k.coince - 0.3)); const a = P[0], b = P[2]; lp.setAttribute('transform', `translate(${n(lerp(a[0], b[0], E.io(u)))} ${n(lerp(a[1], b[1], E.io(u)))})`); }
      },
    };
  };

  /* 6. Trois ateliers, un levier chacun, et l'ordre dans lequel les tirer. */
  plans['Le bon levier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const b2 = k.sacs - 0.3, b3 = k.clients - 0.3, b4 = k.commence - 0.3;
    const levier = (id) => EL(0, 2, 60, 8, '#07030f', 'opacity=".45"') + F('M-52 0L-38-40H38L52 0Z', U('acier'), ct(3)) + `<g transform="translate(0 -36)"><g data-id="${id}">${L('M0 0V-108', INK, 20)}${L('M0 0V-108', '#d3d8f4', 11)}${C(0, -118, 23, '#d93248', ct(3.5))}${C(-7, -126, 6, '#fff', 'opacity=".7"')}</g></g>` + C(0, -36, 14, U('or'), ct(3));
    const station = (id, nom, c, a, z, corps, dial) => `<g data-fx="fade" data-a="${a}" data-z="${z}">${IN(tel ? 240 : 480, tel ? 96 : 100, a, etiq(nom, c, 30), 'stamp')}${IN(tel ? 110 : 150, tel ? 240 : 250, a, cadran(tel ? 72 : 92, '', { id: dial, or: 1 }), 'pop')}${IN(tel ? 390 : 860, sol - (tel ? 0 : 0), a, levier(id), 'rise')}${corps}</g>`;
    /* ITPM : la pile de documents fond, et le reste se relit au froid. */
    const docs = many(9, (i) => `<g data-id="doc${i}">${G(tel ? 140 : 380, sol - 14 - i * (tel ? 20 : 22), K(0, 0, 1, R(-70, -9, 140, 18, i % 2 ? PAP : '#f0dcb8', `rx="3" ${ct(2)}`) + R(-56, -3, 70, 5, '#bda88c')))}</g>`);
    const s1 = station('l1', 'Trop d’articles : ITPM', OR, k.art - 0.2, b2, docs
      + IN(tel ? 340 : 640, tel ? 380 : 340, k.cache - 0.1, R(-70, -64, 140, 128, U('acier'), `rx="16" ${ct(3.5)}`) + R(-58, -52, 116, 104, '#143a52', 'rx="10"') + C(0, 0, 70, U('h-tq')) + G(0, 24, paquet(44, 34, '#7fdcef')) + T(0, -20, 'CACHE', { s: 26, f: '#e8fbff', w: 900 }), 'drop')
      + IN(tel ? 320 : 640, tel ? 492 : 444, k.docs - 0.1, etiq('moins de|documents', TQ, 23), 'droite'), 'd1');
    /* OTPM : le ticket de caisse raccourcit. */
    const tx = tel ? 260 : 480;
    const s2 = station('l2', 'Trop de sacs : OTPM', VI, b2, b3, `<g transform="translate(${tx} ${tel ? 176 : 160})">${R(-86, -22, 172, 26, U('or'), `rx="10" ${ct(3)}`)}<g data-id="ticket">${F('M-70 0H70V300l-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12Z', PAP, ct(2.5))}${many(13, (i) => R(-52, 20 + i * 20, 104 - (i % 3) * 22, 8, '#bda88c', 'rx="4"'))}</g></g>`
      + IN(tx, tel ? 530 : 428, k.courtes, etiq(tel ? 'réponses|plus courtes' : 'réponses plus courtes', VI, 23), 'stamp'), 'd2');
    /* RPM : vingt petites demandes dans une seule. */
    const cx = tel ? 250 : 480, cy = tel ? 420 : 320;
    const s3 = station('l3', 'Trop de clients : RPM', TQ, b3, b4, IN(cx, cy, b3, R(-130, -80, 260, 170, U('bois'), `rx="12" ${ct(3.5)}`) + R(-130, -80, 260, 22, U('or'), ct(2)), 'pop')
      + many(20, (i) => `<g data-id="e${i}">${env(40)}</g>`) + many(20, (i) => `<g data-id="k${i}" opacity="0">${ok(11)}</g>`)
      + IN(cx, tel ? 560 : 446, k.vingt, etiq('20 demandes en 1', TQ, 25), 'stamp', { z: k.verifie - 0.2 })
      + IN(cx, tel ? 560 : 446, k.verifie - 0.1, etiq(tel ? '20 réponses|au retour ?' : 'Vérifie : 20 réponses au retour', VE, 23), 'stamp')
      + IN(cx, tel ? 176 : 178, k.paniers - 0.2, etiq('paniers minuscules', GR, 21), 'pop', { z: k.vingt - 0.2 }), 'd3');
    /* L'ordre. */
    const m = tel ? [[240, 250], [240, 500]] : [[280, 300], [700, 300]];
    const s4 = IN(W / 2, tel ? 100 : 100, b4 + 0.1, etiq('Dans quel ordre ?', VI, 30), 'pop')
      + IN(m[0][0], m[0][1], k.commence, plat(tel ? 420 : 380, tel ? 176 : 240, VE) + T(0, tel ? -46 : -72, 'D’abord', { s: 34, f: VE, w: 900 }) + T(0, tel ? -10 : -32, 'sans abîmer la qualité', { s: 22, f: '#fff' }) + [['cache', TQ], ['court', VI], ['grouper', OR]].map(([txt, c], i) => G((i - 1) * (tel ? 128 : 112), tel ? 44 : 44, etiq(txt, c, 21))).join(''), 'gauche')
      + IN(m[1][0], m[1][1], k.modele - 0.15, plat(tel ? 420 : 380, tel ? 176 : 240, RG) + T(0, tel ? -46 : -72, 'En dernier', { s: 34, f: RG, w: 900 }) + T(0, tel ? 0 : -16, 'changer de modèle', { s: 27, f: '#fff' }), 'droite')
      + IN(m[1][0], m[1][1] + (tel ? 50 : 56), k.tests - 0.2, etiq('avec des tests', OR, 25), 'stamp');
    return {
      html: IN(W / 2, tel ? 110 : 100, 0.1, etiq('À chaque caisse, son remède', OR, 27), 'pop', { z: k.art - 0.3 })
        + [0, 1, 2].map((i) => IN(tel ? 100 + i * 140 : 240 + i * 240, tel ? 470 : 400, 0.1 + i * 0.25, K(0, 0, tel ? 1 : 1.25, levier('lv' + i)) + G(0, 40, etiq(['ITPM', 'OTPM', 'RPM'][i], [OR, VI, TQ][i], 24)), 'rise', { z: k.art - 0.3 })).join('')
        + s1 + s2 + s3 + `<g data-fx="fade" data-a="${b4}">${s4}</g>`,
      tick(t, $) {
        [[k.cache, 'l1'], [k.courtes, 'l2'], [k.vingt, 'l3']].forEach(([a, id]) => { const l = $(id); if (l) l.setAttribute('transform', `rotate(${n(lerp(-34, 34, pr(t, a - 0.1, 0.6, E.back)))})`); });
        for (let i = 0; i < 3; i++) { const l = $('lv' + i); if (l) l.setAttribute('transform', `rotate(${n(Math.sin(t * 1.4 + i * 2) * 16)})`); }
        vise($, 'd1', 1.05 - 0.5 * pr(t, k.cache, 2.2, E.io), t); vise($, 'd2', 1.05 - 0.5 * pr(t, k.courtes, 1.2, E.io), t); vise($, 'd3', 1.05 - 0.8 * pr(t, k.vingt, 1.2, E.io), t);
        for (let i = 0; i < 9; i++) { const d = $('doc' + i); if (!d) continue; const p = i < 3 ? 0 : pr(t, k.docs + (8 - i) * 0.12, 0.5, E.in); d.setAttribute('transform', `translate(${n(-p * 400)} ${n(-p * 40)})`); d.style.opacity = 1 - p; }
        const tk = $('ticket'); if (tk) tk.setAttribute('transform', `scale(1 ${(1 - 0.62 * pr(t, k.courtes, 1, E.io)).toFixed(3)})`);
        const sorti = pr(t, k.verifie - 0.2, 0.8, E.out);
        for (let i = 0; i < 20; i++) {
          const e = $('e' + i), o = $('k' + i); if (!e) continue;
          const gx = cx - 96 + (i % 5) * 48, gy = cy - 40 + Math.floor(i / 5) * 34, p = pr(t, k.vingt - 0.3 + i * 0.05, 0.7, E.io);
          const ex = cx + Math.cos(i * 1.9) * (tel ? 190 : 260), ey = cy - 40 + Math.sin(i * 2.7) * (tel ? 120 : 100);
          e.setAttribute('transform', `translate(${n(lerp(ex, gx, p))} ${n(lerp(ey + Math.sin(t * 2 + i) * 4, gy, p))})`);
          o.setAttribute('transform', `translate(${gx + 14} ${gy + 8})`); o.style.opacity = cl((t - k.verifie - i * 0.06) * 5) * sorti;
        }
      },
    };
  };

  /* 7. Les trois cents guichets, dont cinquante seulement sont ouverts. */
  plans['Pas assez de caissières'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), col = tel ? 20 : 25, lig = 300 / col, pas = tel ? 21 : 20;
    const x0 = tel ? 240 - (col - 1) * pas / 2 : 596 - (col - 1) * pas / 2, y0 = tel ? 200 : 190;
    const grille = many(300, (i) => C(x0 + (i % col) * pas, y0 + Math.floor(i / col) * pas, 7, '#2b2750', `stroke="#6d58a0" stroke-width="1.5" data-id="p${i}"`));
    const file = many(9, (i) => `<g data-id="q${i}" opacity="0">${client(tel ? 100 : 112, i % 3 ? 'client' : 'employe')}</g>`);
    const a2 = k.vingt - 0.3, by = tel ? 526 : 456;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${a2}">${IN(W / 2, tel ? 110 : 104, k.attend - 0.2, etiq('Tout le monde attend…', VI, 30), 'pop', { z: k.aucun - 0.2 })}${IN(W / 2, tel ? 110 : 104, k.aucun - 0.1, etiq('… et aucun 429', VE, 32), 'stamp', { z: k.chez - 0.2 })}${IN(W / 2, tel ? 110 : 104, k.chez - 0.1, etiq('Cherche chez toi', OR, 34), 'stamp')}`
        + IN(tel ? 240 : 760, tel ? 270 : 260, 0.1, rond429(tel ? 78 : 96), 'pop') + IN(tel ? 240 : 760, tel ? 270 : 260, k.aucun, L('M-80 80L80-80', VE, 18), 'stamp')
        + many(6, (i) => IN(tel ? 50 + i * 76 : 80 + i * 96, sol, 0.1 + i * 0.15, client(tel ? 132 : 150, i % 2 ? 'employe' : 'client'), 'rise')) + '</g>'
        + IN(0, 0, a2, grille, 'fade') + file
        + IN(tel ? 100 : 170, tel ? 106 : 150, k.vingt - 0.1, etiq('20 par seconde', TQ, tel ? 20 : 27), 'gauche')
        + IN(tel ? 360 : 170, tel ? 106 : 212, k.quinze - 0.1, etiq(tel ? '× 15 secondes' : '× 15 secondes chacune', OR, tel ? 20 : 24), 'gauche')
        + IN(tel ? 240 : 170, tel ? 156 : 286, k.trois - 0.1, etiq('300 à la fois', VI, tel ? 28 : 34), 'stamp', { z: tel ? k.cinquante - 0.2 : undefined })
        + IN(tel ? 240 : 596, tel ? 156 : 108, k.cinquante - 0.1, etiq(tel ? 'ton programme : 50' : 'ton programme n’en ouvre que 50', RG, tel ? 22 : 26), 'stamp')
        + IN(tel ? 390 : 860, sol, k.claude - 0.2, perso('robot', tel ? 112 : 132), 'rise')
        + IN(tel ? 330 : 680, tel ? 516 : 446, k.claude, etiq(tel ? 'Claude n’y est|pour rien' : 'Claude n’y est pour rien', '#ff9f7a', 22), 'pop'),
      tick(t, $) {
        const p1 = pr(t, k.vingt, 1.1, E.out), p15 = pr(t, k.quinze, 1.6, E.io), lim = pr(t, k.cinquante, 0.9, E.io);
        for (let i = 0; i < 300; i++) {
          const e = $('p' + i); if (!e) break; const c = i % col, l = Math.floor(i / col);
          const ouvert = (i < 20 && i / 20 < p1) || (i >= 20 && (i - 20) / 280 < p15);
          e.setAttribute('fill', !ouvert ? '#2b2750' : lim > 0 && i >= 50 ? (i / 300 < lim ? '#5a1f3c' : '#ffc04a') : lim > 0 ? VE : (Math.sin(t * 3 + c * 0.7 + l) > 0.8 ? '#ffeaa8' : '#ffc04a'));
        }
        for (let i = 0; i < (tel ? 6 : 9); i++) { const q = $('q' + i); if (!q) continue; const a = k.queue - 0.6 + i * 0.22, p = pr(t, a, 0.8, E.out); q.setAttribute('transform', `translate(${n(lerp(-80, (tel ? 250 - i * 44 : 330 - i * 38), p))} ${sol})`); q.style.opacity = t > a ? 1 : 0; }
      },
    };
  };

  /* 8. La file : une fin, un panneau à l'entrée, des voies prioritaires. */
  plans['La file d’attente'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const a2 = k.fin - 0.4, a3 = k.entree - 0.4, a4 = k.prio - 0.4;
    const poteau = (x, y) => G(x, y, R(-5, -64, 10, 64, U('or'), ct(2)) + C(0, -70, 9, U('or'), ct(2)) + EL(0, 0, 18, 5, '#8a5310', ct(2)));
    const de = R(-34, -34, 68, 68, PAP, `rx="14" ${ct(3.5)}`) + [[-16, -16], [16, -16], [0, 0], [-16, 16], [16, 16]].map(([x, y]) => C(x, y, 6, INK)).join('');
    const s1 = IN(W / 2, tel ? 110 : 104, 0.1, etiq('Vraiment trop de monde ?', VI, 28), 'pop', { z: k.choisir - 0.2 })
      + IN(W / 2, tel ? 110 : 104, k.choisir - 0.1, etiq('Choisir qui attend', OR, 32), 'stamp', { z: k.hasard - 0.2 })
      + IN(W / 2, tel ? 120 : 104, k.hasard - 0.1, etiq(tel ? 'Sinon, le hasard|choisit' : 'Sinon, c’est le hasard qui choisit', RG, 28), 'stamp')
      + many(tel ? 14 : 20, (i) => `<g data-id="f${i}">${client(tel ? 104 : 120, i % 3 ? 'client' : 'employe')}</g>`)
      + IN(W / 2, tel ? 280 : 240, k.hasard - 0.3, `<g data-id="de">${de}</g>`, 'drop');
    /* b) une file qui a une fin. */
    const yf = tel ? 560 : 440;
    const s2 = IN(W / 2, tel ? 100 : 104, k.fin - 0.2, etiq('Une file qui a une fin', TQ, 30), 'stamp')
      + [0, 1, 2, 3].map((i) => poteau(tel ? 30 + i * 100 : 150 + i * 170, yf + 20)).join('') + L(tel ? `M30 ${yf - 44}q50 22 100 0q50 22 100 0q50 22 100 0` : `M150 ${yf - 44}q85 30 170 0q85 30 170 0q85 30 170 0`, '#d93248', 7)
      + [0, 1, 2].map((i) => IN(tel ? 80 + i * 100 : 235 + i * 170, yf, a2 + i * 0.15, client(tel ? 124 : 140, i === 1 ? 'employe' : 'client'), 'rise')).join('')
      + IN(tel ? 396 : 700, yf + 20, k.fin, R(-6, -150, 12, 150, U('acier'), ct(2.5)) + G(0, -168, etiq(tel ? 'FIN|DE FILE' : 'FIN DE FILE', RG, 23)), 'drop')
      + IN(tel ? 190 : 400, tel ? 250 : 210, k.question - 0.1, etiq(tel ? 'Question posée|il y a 1 minute…' : 'Question posée il y a 1 minute…', PAP, 23, { f: PAP, tf: INK }), 'pop')
      + IN(tel ? 400 : 850, sol, k.question, `<g data-id="part">${client(tel ? 124 : 150)}</g>`, 'fade')
      + IN(tel ? 330 : 780, tel ? 330 : 232, k.partie - 0.1, etiq('déjà partie', RG, 25), 'stamp');
    /* c) on le dit à l'entrée. */
    const px = tel ? 240 : 480;
    const porte = R(-140, -250, 280, 250, U('ac'), `rx="16" ${ct(4)}`) + R(-104, -160, 208, 160, '#0b0810', ct(3)) + R(-104, -160, 100, 160, '#3f3066', ct(2.5)) + R(4, -160, 100, 160, '#3f3066', ct(2.5)) + C(-18, -80, 6, OR) + C(18, -80, 6, OR) + R(-116, -236, 232, 66, '#0b0810', `rx="6" ${ct(3)}`) + R(-116, -236, 232, 66, U('pts'));
    const s3 = IN(px, sol, a3, porte, 'rise') + IN(px, sol - 206, k.plein - 0.1, T(0, 9, 'MAGASIN PLEIN', { s: 27, f: '#ff5a4e', w: 900, max: 210 }), 'stamp', { z: k.vingt - 0.2 })
      + IN(px, sol - 206, k.vingt - 0.1, T(0, 9, 'revenez dans 20 s', { s: 25, f: AMBRE, w: 900, max: 215 }), 'stamp')
      + IN(tel ? 70 : 220, sol, a3 + 0.2, client(tel ? 130 : 170), 'gauche') + IN(W / 2, tel ? 110 : 104, k.entree - 0.2, etiq('On le dit à l’entrée', VI, 30), 'pop', { z: k.bp - 0.2 })
      + IN(W / 2, tel ? 130 : 112, k.bp - 0.15, led('Backpressure', 'dire « plein » dès l’entrée', { s: 40, l: tel ? 380 : 400 }), 'stamp');
    /* d) deux voies. */
    const y1 = tel ? 330 : 260, y2 = tel ? 540 : 450;
    const voie = (y, c) => R(-10, y, W + 20, 16, '#2b2750', ct(3)) + AMB('dash', 30, 1, L(`M0 ${y + 8}H${W}`, c, 5, 'stroke-dasharray="4 16"'));
    const s4 = voie(y1, OR) + voie(y2, VI) + many(5, (i) => `<g data-id="vite${i}">${client(tel ? 130 : 138, i % 2 ? 'employe' : 'client')}</g>`) + many(5, (i) => `<g data-id="lent${i}">${client(tel ? 130 : 138, i % 2 ? 'client' : 'employe')}</g>`)
      + IN(W / 2, tel ? 150 : 98, k.prio - 0.1, etiq('Des caisses prioritaires', OR, 28), 'pop')
      + IN(tel ? 240 : 480, y1 + 48, k.direct - 0.4, etiq('le direct passe devant', OR, 22), 'rise')
      + IN(tel ? 240 : 480, y2 + 50, k.garde, etiq('une caisse pour les autres', VI, 22), 'rise')
      + IN(tel ? 240 : 800, tel ? 648 : 324, k.jamais - 0.6, etiq(tel ? 'sinon ils n’avancent jamais' : 'sinon : jamais leur tour', RG, 20), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${a2}">${s1}</g><g data-fx="fade" data-a="${a2}" data-z="${a3}">${s2}</g><g data-fx="fade" data-a="${a3}" data-z="${a4}">${s3}</g><g data-fx="fade" data-a="${a4}">${s4}</g>`,
      tick(t, $) {
        const h = des(9), nn = tel ? 14 : 20;
        for (let i = 0; i < nn; i++) { const e = $('f' + i); if (!e) continue; const x = 30 + h() * (W - 60), y = sol - (i % 2) * (tel ? 90 : 60); e.setAttribute('transform', `translate(${n(x + Math.sin(t * (1.2 + (i % 4) * 0.4) + i) * 22)} ${n(y - Math.abs(Math.sin(t * 3 + i)) * 7)})`); }
        const d = $('de'); if (d) d.setAttribute('transform', `rotate(${n(Math.sin(t * 3) * 40 + (t - k.hasard) * 60)})`);
        const p = $('part'); if (p) { const u = pr(t, k.partie - 0.3, 1.2, E.in); p.setAttribute('transform', `translate(${n(u * 170)} 0)`); p.style.opacity = 1 - u; }
        const sp = W + 120;
        for (let i = 0; i < 5; i++) {
          const v = $('vite' + i), l = $('lent' + i); if (!v) continue;
          v.setAttribute('transform', `translate(${n(((t - a4) * 130 + i * sp / 5) % sp - 60)} ${y1})`);
          l.setAttribute('transform', `translate(${n((Math.max(0, t - k.garde) * 40 + i * sp / 5) % sp - 60)} ${y2})`);
        }
      },
    };
  };

  /* 9. La livraison de nuit, et le calcul de la veille. */
  plans['La livraison de nuit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const b2 = k.heure - 0.4, b3 = k.rapports - 0.4;
    const lune = C(0, 0, 70, U('h-tq'), 'opacity=".7"') + C(0, 0, 30, '#f4f0ff') + C(12, -8, 24, '#3a2158');
    const cx = tel ? 240 : 480;
    const s1 = IN(tel ? 64 : 96, tel ? 190 : 124, 0, lune, 'fade')
      + `<g data-id="camion">${camion('LA NUIT')}</g>`
      + IN(W / 2, tel ? 110 : 104, k.attendre - 0.2, etiq('Et ce qui peut attendre ?', VI, 28), 'pop', { z: k.commande - 0.2 })
      + IN(W / 2, tel ? 120 : 104, k.commande - 0.1, etiq(tel ? 'On commande,|on reçoit plus tard' : 'On commande, on reçoit plus tard', OR, 27), 'pop', { z: k.batches - 0.2 })
      + IN(W / 2, tel ? 124 : 120, k.batches - 0.1, led('Message Batches', 'traité en arrière-plan', { s: 40, l: tel ? 400 : 420 }), 'stamp')
      + IN(0, 0, k.liste - 0.4, `<g data-id="liste">${feuille(96, 150)}</g>`, 'fade')
      + IN(tel ? 130 : 240, tel ? 290 : 270, k.moitie - 0.1, C(0, 0, 58, U('or'), ct(3.5)) + T(0, 2, '−50 %', { s: 30, f: INK, w: 900 }) + T(0, 30, 'prix', { s: 20, f: INK }), 'drop')
      + IN(tel ? 350 : 730, tel ? 290 : 270, k.quota - 0.2, cadran(68, '', { id: 'qj' }) + G(0, 92, etiq(tel ? 'quota du jour|intact' : 'quota du jour intact', VE, 20)), 'pop');
    const traites = [0, 1, 2].map( (i) => IN(tel ? 120 + i * 120 : 580 + i * 120, tel ? 530 : 390, k.heure + i * 0.25, G(0, 30, paquet(86, 66)) + G(30, -34, ok(22)), 'drop', { z: k.jour - 0.2 })).join('');
    const s2 = traites + IN(tel ? 240 : 270, tel ? 240 : 260, k.heure - 0.3, horloge(tel ? 92 : 116, 'hh'), 'pop')
      + IN(tel ? 240 : 270, tel ? 370 : 414, k.heure - 0.2, etiq('souvent : 1 heure', VE, 27), 'stamp', { z: k.jour - 0.2 })
      + IN(tel ? 240 : 270, tel ? 370 : 414, k.jour - 0.1, etiq('jusqu’à 24 heures', OR, 27), 'stamp')
      + IN(tel ? 240 : 690, tel ? 540 : 360, k.jour, `<g data-id="exp">${G(0, 50, paquet(140, 106))}</g>`, 'pop')
      + IN(tel ? 240 : 690, tel ? 510 : 310, k.expire - 0.1, etiq('EXPIRÉ', RG, 38, { tf: RG }), 'stamp')
      + IN(tel ? 240 : 690, tel ? 110 : 150, k.jour + 0.6, etiq(tel ? 'pas fini à temps ?' : 'pas fini à temps : ça expire', RG, 25), 'pop');
    /* La frise : la veille 6 h, puis 24 h au pire, 2 h de secours, 8 h. */
    const P = tel ? [[110, 540], [110, 300], [110, 170]] : [[110, 340], [690, 340], [850, 340]];
    const jalon = (p, heure, sous, c) => C(0, 0, 18, c, ct(3.5)) + (tel ? G(140, -4, plat(190, 74, c) + T(0, -3, heure, { s: 30, f: '#fff', w: 900 }) + T(0, 25, sous, { s: 19, f: c })) : G(0, -100, plat(190, 88, c) + T(0, -2, heure, { s: 34, f: '#fff', w: 900 }) + T(0, 30, sous, { s: 20, f: c })));
    const seg = (a, b, c) => `M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}`;
    const s3 = IN(W / 2, tel ? 98 : 104, k.rapports - 0.2, etiq('Des rapports pour 8 h', VI, 28), 'pop', { z: k.veille - 0.2 })
      + IN(W / 2, tel ? 98 : 104, k.veille - 0.1, etiq(tel ? 'Déposer la veille à 6 h' : 'Déposer la liste la veille, à 6 h', OR, tel ? 25 : 30), 'stamp')
      + L(seg(0, 2), '#2b2750', 14)
      + IN(P[2][0], P[2][1], k.rapports, jalon(2, '8 h', 'les rapports', TQ), 'drop')
      + DRAW(seg(2, 1), RG, 10, k.secours - 0.2, 0.6) + IN(P[1][0], P[1][1], k.secours, jalon(1, '6 h', 'prêt au pire', RG), 'drop') + IN(tel ? 290 : 770, tel ? 238 : 396, k.secours + 0.3, etiq('2 h de secours', RG, 21), 'pop')
      + DRAW(seg(1, 0), OR, 10, k.veille - 0.3, 1.1) + IN(P[0][0], P[0][1], k.veille + 0.4, jalon(0, '6 h', 'la veille', OR), 'drop') + IN(tel ? 250 : 400, tel ? 420 : 396, k.six - 0.1, etiq('24 heures au plus', OR, 22), 'pop')
      + IN(0, 0, k.veille + 0.5, `<g data-id="petit">${K(0, 0, 0.42, camion(''))}</g>`, 'fade');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        const c = $('camion'); if (c) { const p = pr(t, 0.2 + k.attendre - 0.4, 1.4, E.out), d = pr(t, k.arriere, 1.1, E.in); c.setAttribute('transform', `translate(${n(lerp(-160, cx, p) + d * W)} ${sol})`); }
        const l = $('liste'); if (l) { const u = pr(t, k.liste + 0.5, 0.9, E.io); l.setAttribute('transform', `translate(${n(lerp(tel ? 360 : 700, cx - 40, u))} ${n(lerp(tel ? 420 : 300, sol - 80, u))}) scale(${(1 - 0.7 * u).toFixed(3)})`); l.style.opacity = 1 - cl((u - 0.85) * 7); }
        vise($, 'qj', 0.15, t);
        const h = $('hh'); if (h) h.setAttribute('transform', `rotate(${n(t < k.jour ? 30 * pr(t, k.heure - 0.2, 0.8) : 30 + 690 * pr(t, k.jour, 1.8, E.io))})`);
        const e = $('exp'); if (e) { const u = pr(t, k.expire, 0.5); e.style.opacity = 1 - u * 0.6; e.setAttribute('transform', `rotate(${n(u * 9)})`); }
        const pt = $('petit'); if (pt) { const u = pr(t, k.six - 0.2, 2, E.io); pt.setAttribute('transform', `translate(${n(lerp(P[0][0], P[1][0], u) + (tel ? -50 : 0))} ${n(lerp(P[0][1], P[1][1], u) - (tel ? 0 : -2))})`); }
      },
    };
  };

  /* 10. Les colis arrivent en désordre ; puis le compte des mille. */
  plans['Les colis manquants'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.livre - 0.3;
    const ty = tel ? 470 : 404;
    const ordre = [3, 1, 5, 2, 4], px = (i) => (tel ? 58 + i * 91 : 150 + i * 165);
    const colis = ordre.map((num, i) => IN(px(i), ty, k.matin + i * 0.22, paquet(tel ? 76 : 100, tel ? 66 : 80), 'drop') + IN(px(i), ty - (tel ? 33 : 40), k.id - 0.2 + i * 0.12, R(-36, -20, 72, 40, PAP, `rx="6" ${ct(2.5)}`) + T(0, 8, 'id ' + num, { s: 21, f: INK, w: 900 }), 'stamp')).join('');
    const dossier = (c, nom) => F('M-56-44h36l10 12h66v76h-112Z', c, ct(3)) + R(-40, -12, 80, 30, PAP, `rx="4" ${ct(2)}`) + T(0, 10, nom, { s: 22, f: INK });
    const s1 = R(-10, ty, W + 20, 24, '#2b2750', ct(3)) + AMB('dash', 30, 1, L(`M0 ${ty + 12}H${W}`, '#8d91b9', 5, 'stroke-dasharray="4 18"')) + colis
      + IN(W / 2, tel ? 100 : 104, k.matin - 0.1, etiq('Le matin, les colis arrivent', TQ, tel ? 23 : 28), 'pop', { z: k.desordre - 0.2 })
      + IN(W / 2, tel ? 100 : 104, k.desordre - 0.1, etiq('Dans le désordre', RG, 32), 'stamp', { z: k.etiquette - 0.2 })
      + IN(W / 2, tel ? 100 : 104, k.etiquette - 0.1, etiq('Une étiquette sur chacun', VI, 28), 'pop', { z: k.id - 0.2 })
      + IN(W / 2, tel ? 120 : 120, k.id - 0.1, led('custom_id', 'une étiquette par demande', { s: 42, l: tel ? 360 : 380 }), 'stamp')
      + IN(tel ? 130 : 330, tel ? 270 : 262, k.ordre - 0.1, `<g data-id="da">${dossier('#54d6e8', 'Léa')}</g>`, 'pop') + IN(tel ? 350 : 630, tel ? 270 : 262, k.ordre, `<g data-id="db">${dossier('#ff8ab8', 'Tom')}</g>`, 'pop')
      + IN(W / 2, tel ? 352 : 258, k.dossier + 0.5, ko(34), 'stamp') + IN(W / 2, sol + (tel ? 30 : 30), k.ordre + 0.2, etiq(tel ? 'se fier à l’ordre : dossiers mêlés' : 'se fier à l’ordre : les dossiers se mélangent', RG, 20), 'rise');
    /* Les mille demandes, un point chacune. */
    const col = tel ? 40 : 50, lig = 1000 / col, pas = tel ? 11 : 12, x0 = W / 2 - (col - 1) * pas / 2 - (tel ? 0 : 0), y0 = tel ? 210 : 176;
    const rate = (i) => (i * 137 + 11) % 1000;
    const bonnes = [], exp = [], coup = [];
    for (let i = 0; i < 1000; i++) { const r = rate(i); const s = `M${x0 + (i % col) * pas} ${y0 + Math.floor(i / col) * pas}h.1`; (r < 12 ? exp : r < 20 ? coup : bonnes).push(s); }
    const pts = (a, c, id, e = pas * 0.68) => `<g data-id="${id}">${L(a.join(''), c, e)}</g>`;
    const basY = y0 + lig * pas + (tel ? 24 : 22);
    const s2 = IN(0, 0, b2, pts(bonnes, '#8d82b8', 'gb') + pts(exp, '#8d82b8', 'gx') + pts(coup, '#8d82b8', 'gc'), 'fade')
      + IN(W / 2, tel ? 100 : 104, k.livre - 0.1, etiq('Livré ≠ complet', VI, 30), 'pop', { z: k.mille - 0.2 })
      + IN(W / 2, tel ? 100 : 104, k.mille - 0.1, etiq('Sur 1 000 demandes', VI, 28), 'pop', { z: k.pas - 0.2 })
      + IN(tel ? 240 : 230, tel ? basY + 2 : basY + 20, k.bons - 0.5, etiq('980 bonnes', VE, 24), 'stamp', { z: tel ? k.vingt - 0.3 : undefined })
      + IN(tel ? 120 : 490, tel ? basY + 52 : basY + 20, k.expire - 0.4, etiq('12 expirées', RG, 24), 'stamp', { z: tel ? k.vingt - 0.3 : undefined })
      + IN(tel ? 360 : 730, tel ? basY + 52 : basY + 20, k.coupes - 0.4, etiq('8 coupées', OR, 24), 'stamp', { z: tel ? k.vingt - 0.3 : undefined })
      + IN(W / 2, tel ? 100 : 104, k.pas - 0.1, etiq('Pas les 1 000', RG, 30), 'stamp', { z: k.vingt - 0.2 })
      + IN(W / 2, tel ? 110 : 104, k.vingt - 0.1, etiq(tel ? 'Recommande les 20|qui manquent' : 'Recommande les 20 qui manquent', VE, 30), 'stamp')
      + (tel ? IN(240, basY + 30, k.vingt, etiq('12 + 8 = 20 à refaire', OR, 24), 'pop') : '');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g>` + s2,
      tick(t, $) {
        const u = pr(t, k.dossier, 0.8, E.io), a = $('da'), b = $('db'), dx = tel ? 220 : 300;
        if (a) a.setAttribute('transform', `translate(${n(u * dx)} ${n(-Math.sin(u * 3.14) * 50)})`); if (b) b.setAttribute('transform', `translate(${n(-u * dx)} ${n(Math.sin(u * 3.14) * 50)})`);
        const col_ = (id, on, c) => { const g = $(id); if (g) g.firstChild.setAttribute('stroke', on ? c : '#8d82b8'); };
        col_('gb', t > k.bons - 0.4, VE); col_('gx', t > k.expire - 0.3, '#ff3b52'); col_('gc', t > k.coupes - 0.3, '#ffd45e');
        const gb = $('gb'); if (gb) gb.style.opacity = 1 - 0.75 * pr(t, k.vingt, 0.6);
        const p = 1 + Math.max(0, Math.sin((t - k.vingt) * 5)) * 0.5 * (t > k.vingt ? 1 : 0);
        for (const id of ['gx', 'gc']) { const g = $(id); if (g) g.firstChild.setAttribute('stroke-width', n(pas * (t > k.expire ? 0.95 : 0.68) * p)); }
      },
    };
  };

  /* 11. Le voisin bruyant : un chariot sans fin, puis une part pour chacun. */
  plans['Le chariot du voisin'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.albert - 0.3, b3 = k.vraie - 0.3, b4 = k.gateway - 0.3;
    const yv = tel ? 480 : 380;
    const train = `<g data-id="train">${many(9, (i) => G(-i * 118, 0, chariot(1)))}</g>`;
    const s1 = IN(W / 2, tel ? 100 : 104, 0.1, etiq('Mardi, 10 h : revenons-y', TQ, 27), 'pop', { z: k.trouve - 0.2 })
      + IN(tel ? 330 : 820, sol, 0.1, K(0, 0, tel ? 1.6 : 2, chalet()), 'fade')
      + IN(tel ? 110 : 150, sol, k.trouve - 0.3, perso('albert', tel ? 150 : 180), 'gauche', { z: k.chariot - 0.4 })
      + IN(W / 2, tel ? 110 : 104, k.seul - 0.1, etiq('Un seul chalet importe', RG, 28), 'pop', { z: k.noisy - 0.3 })
      + IN(W / 2, tel ? 170 : 162, k.fiches - 0.1, etiq('30 000 fiches', OR, 34), 'stamp', { z: k.noisy - 0.3 })
      + IN(0, yv, k.chariot - 0.5, train, 'fade')
      + IN(0, 0, k.autres - 0.2, many(39, (i) => { const c = tel ? 13 : 20, x = (tel ? 30 : 100) + (i % c) * (tel ? 35 : 40), y = (tel ? 536 : 422) + Math.floor(i / c) * (tel ? 36 : 44); return K(x, y, tel ? 0.62 : 0.72, chalet()); }), 'fade')
      + IN(tel ? 240 : 680, tel ? 230 : 230, k.autres, etiq('39 autres derrière', TQ, 24), 'stamp', { z: k.noisy - 0.3 })
      + IN(W / 2, tel ? 150 : 140, k.noisy - 0.15, led('Noisy neighbor', 'un voisin bruyant', { s: 40, c: '#ff5a4e', l: tel ? 390 : 400 }), 'stamp');
    const cx = tel ? 250 : 420;
    const s2 = IN(0, 0, b2, `<g data-id="cuveg"><g>${cuve('u')}</g></g>`, 'fade') + IN(tel ? 100 : 130, sol, b2, perso('albert', tel ? 160 : 220), 'rise')
      + IN(tel ? 240 : 190, tel ? 150 : 200, k.albert, etiq('Un plus gros quota ?', PAP, 25, { f: PAP, tf: INK }), 'pop', { z: k.remplirait - 0.2 })
      + IN(tel ? 240 : 700, tel ? 116 : 130, k.remplirait - 0.1, etiq('Il le remplirait aussi', RG, 30), 'stamp')
      + `<g data-id="gros">${chariot(1)}</g>`;
    /* La cuve commune, découpée en quarante parts. */
    const col = tel ? 5 : 10, pw = tel ? 84 : 78, ph = tel ? 44 : 52, x0 = W / 2 - (col - 1) * pw / 2, y0 = tel ? 200 : 206;
    const parts = many(40, (i) => { const x = x0 + (i % col) * pw, y = y0 + Math.floor(i / col) * ph; return G(x, y, R(-pw / 2 + 3, -ph / 2 + 3, pw - 6, ph - 6, '#1d1138', `rx="7" stroke="#a68fd4" stroke-width="2.5"`) + `<g data-id="s${i}">${G(-14, 2, jeton(13))}${G(12, 6, jeton(13))}${G(-1, -8, jeton(13))}</g>`); });
    const s3 = IN(0, 0, b3, parts, 'fade')
      + IN(W / 2, tel ? 112 : 100, k.vraie - 0.1, etiq('La vraie réponse', VI, 30), 'pop', { z: k.part - 0.2 })
      + IN(W / 2, tel ? 112 : 100, k.part - 0.1, etiq('Une part garantie à chacun', VE, tel ? 25 : 30), 'stamp', { z: k.place - 0.2 })
      + IN(W / 2, tel ? 124 : 100, k.place - 0.1, etiq(tel ? 'De la place libre ?|On emprunte' : 'De la place libre ? On peut l’emprunter', OR, 27), 'pop', { z: k.rend - 0.3 })
      + IN(W / 2, tel ? 124 : 100, k.rend - 0.2, etiq(tel ? 'Ils reviennent :|on la rend' : 'Ils reviennent : on la rend', TQ, 28), 'stamp')
      + IN(W / 2, tel ? 612 : 446, k.part + 0.6, etiq('40 chalets, 40 parts', VI, 22), 'rise');
    const gx = tel ? 240 : 480;
    const s4 = IN(gx, sol, b4, R(-150, -130, 300, 130, U('ac'), `rx="16" ${ct(4)}`) + R(-150, -130, 300, 22, U('or'), ct(2.5)) + T(0, -42, 'ta gateway', { s: 30, f: '#fff3dc', w: 900 }), 'rise')
      + IN(gx, tel ? 320 : 220, k.gateway, cadran(tel ? 100 : 110, 'tokens', { id: 'gw', or: 1 }), 'pop')
      + IN(W / 2, tel ? 110 : 100, k.tokens - 0.2, etiq('Elle compte en tokens', OR, 30), 'stamp')
      + IN(tel ? 90 : 190, tel ? 480 : 300, k.clients - 0.2, client(tel ? 100 : 150) + G(0, tel ? 12 : 30, etiq('pas en clients', RG, 20)), 'pop') + IN(tel ? 90 : 190, tel ? 430 : 230, k.clients + 0.2, ko(28), 'stamp')
      + many(6, (i) => `<g data-id="j${i}" opacity="0">${jeton(16)}</g>`);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}" data-z="${b4}">${s3}</g><g data-fx="fade" data-a="${b4}">${s4}</g>`,
      tick(t, $) {
        const tr = $('train'); if (tr) { const p = pr(t, k.chariot - 0.6, 2.2, E.out); tr.setAttribute('transform', `translate(${n(lerp(-80, tel ? 400 : 760, p) + Math.max(0, t - k.chariot - 1.6) * 16)} 0)`); }
        const g = pr(t, k.remplirait - 0.4, 1.4, E.io), s = (tel ? 0.8 : 0.9) * (1 + 0.3 * pr(t, k.albert + 0.2, 1, E.io));
        const c = $('cuveg'); if (c) c.setAttribute('transform', `translate(${tel ? 330 : 700} ${sol}) scale(${s.toFixed(3)})`);
        niveau($, 'u', t < k.remplirait ? 0.2 : lerp(0.2, 1, g));
        const gr = $('gros'); if (gr) gr.setAttribute('transform', `translate(${n(lerp(-100, tel ? 240 : 480, pr(t, k.albert + 0.5, 1.4, E.out)))} ${sol}) scale(${(1 + g * (tel ? 0.25 : 0.6)).toFixed(3)})`);
        const actif = (i) => i % 7 === 3;
        const pret = pr(t, k.emprunter - 0.4, 0.8, E.io), rendu = pr(t, k.rend, 0.8, E.io);
        for (let i = 0; i < 40; i++) {
          const e = $('s' + i); if (!e) continue;
          const plein = cl((t - k.part - i * 0.02) * 4);
          const dort = i % 3 === 1, prend = actif(i);
          e.style.opacity = dort ? plein * (1 - pret + pret * rendu) : plein;
          e.setAttribute('transform', prend ? `scale(${(1 + 0.4 * pret * (1 - rendu)).toFixed(3)})` : '');
          e.parentNode.firstChild.setAttribute('stroke', prend && pret > 0.5 && rendu < 0.5 ? OR : '#a68fd4');
          e.parentNode.firstChild.setAttribute('fill', prend && pret > 0.5 && rendu < 0.5 ? '#5a3a10' : '#1d1138');
        }
        vise($, 'gw', 0.3 + 0.55 * pr(t, k.tokens - 0.3, 1.2), t);
        for (let i = 0; i < 6; i++) { const j = $('j' + i); if (!j) continue; const u = ((t - b4) * 0.8 + i / 6) % 1; j.setAttribute('transform', `translate(${n(gx + (tel ? 190 : 330) - u * (tel ? 190 : 330))} ${n((tel ? 380 : 260) + u * u * (tel ? 120 : 90))})`); j.style.opacity = t > k.gateway ? 1 - cl((u - 0.85) * 7) : 0; }
      },
    };
  };

  /* 12. Dix devantures, une seule cuve ; puis la caisse du mois et les rideaux baissés. */
  plans['Créer dix magasins ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.autre - 0.4;
    const col = tel ? 5 : 10, px = tel ? 92 : 92, x0 = W / 2 - (col - 1) * px / 2;
    const pos = (i) => [x0 + (i % col) * px, (tel ? 226 : 228) + Math.floor(i / col) * 100];
    const yb = tel ? 402 : 290;
    const boutique = (i) => R(-38, -54, 76, 62, U('ac'), `rx="7" ${ct(2.5)}`) + F('M-44-52l8-20h72l8 20q-11 12-22 0q-11 12-22 0q-11 12-22 0q-11 12-22 0Z', ['#d9466b', '#e4a338', '#54a8b8', '#a783f0'][i % 4], ct(2)) + R(-24, -32, 22, 30, '#0b0810') + R(6, -32, 24, 18, '#ffd27a', ct(1.5)) + `<g data-id="r${i}" opacity="0">${R(-38, -40, 76, 48, '#6b6488', ct(2))}${L('M-36-28H36M-36-16H36M-36-4H36', '#454269', 3)}</g>`;
    const tank = tel ? [260, 612] : [480, 462];
    const tubes = many(10, (i) => { const [x, y] = pos(i); return L(`M${x} ${y + 8}V${y + 18}H${tel ? x + 46 : x}V${yb}`, INK, 9) + L(`M${x} ${y + 8}V${y + 18}H${tel ? x + 46 : x}V${yb}`, '#8a6fb8', 5); }) + tuyau(`M${x0} ${yb}H${x0 + (col - 1) * px + (tel ? 46 : 0)}`, 14) + tuyau(`M${tank[0]} ${yb}V${tank[1] - (tel ? 140 : 140)}`, 20);
    const s1 = tubes + many(10, (i) => IN(pos(i)[0], pos(i)[1], 0.05 + i * 0.07, boutique(i), 'pop'))
      + IN(tank[0], tank[1], 0.3, K(0, 0, tel ? 0.52 : 0.46, cuve('o')), 'rise') + IN(tel ? 390 : 670, tel ? 536 : 396, k.entreprise - 0.3, etiq(tel ? 'toute|l’entreprise' : 'toute l’entreprise', OR, 23), 'stamp', { z: k.workspace - 0.2 })
      + IN(tel ? 70 : 140, sol, k.albert - 0.2, perso('albert', tel ? 130 : 160), 'gauche', { z: k.essaye - 0.1 })
      + IN(W / 2, tel ? 110 : 106, k.albert, etiq(tel ? 'Dix workspaces,|dix quotas ?' : 'Dix workspaces, donc dix quotas ?', PAP, 28, { f: PAP, tf: INK }), 'pop', { z: k.essaye - 0.2 })
      + IN(W / 2, tel ? 120 : 106, k.essaye, etiq(tel ? 'La limite est à|toute l’entreprise' : 'La limite appartient à toute l’entreprise', RG, 28), 'stamp', { z: k.workspace - 0.2 })
      + IN(W / 2, tel ? 110 : 106, k.workspace - 0.1, etiq('Un workspace : un plafond', VI, 28), 'pop', { z: k.reserve - 0.3 })
      + IN(W / 2, tel ? 110 : 106, k.reserve - 0.2, etiq('Il ne réserve rien', RG, 32), 'stamp')
      + IN(pos(2)[0], pos(2)[1] - 78, k.trop - 0.5, R(-52, -15, 104, 30, RG, `rx="7" ${ct(3)}`) + T(0, 7, 'plafond', { s: 21, f: '#fff' }), 'drop');
    const bx = tel ? 240 : 300;
    const jauge = R(-50, -250, 100, 250, '#170d30', `rx="20" stroke="#a68fd4" stroke-width="4"`) + `<g data-id="jg">${R(-40, -240, 80, 230, '#e4a338', 'rx="12"')}</g>` + L('M-66-232H66', RG, 6) + T(0, -266, 'plafond de dépense', { s: 22, f: '#fff3dc' }) + T(0, -110, '€', { s: 54, f: '#fff', w: 900 });
    const s2 = IN(bx, tel ? 456 : 460, b2, jauge, 'rise') + IN(W / 2, tel ? 110 : 106, k.autre - 0.1, etiq('Une autre limite', VI, 30), 'pop', { z: k.depense - 0.2 })
      + IN(W / 2, tel ? 110 : 106, k.depense - 0.1, etiq('La dépense du mois', OR, 32), 'stamp', { z: k.arrete - 0.2 })
      + IN(W / 2, tel ? 110 : 106, k.arrete - 0.1, etiq('Atteinte : tout s’arrête', RG, 32), 'stamp')
      + (tel ? many(5, (i) => G(x0 + i * px, 590, boutique(i).replace(`data-id="r${i}"`, `data-id="z${i}"`))) : many(6, (i) => G(510 + (i % 3) * 130, 270 + Math.floor(i / 3) * 110, K(0, 0, 1.15, boutique(i).replace(`data-id="r${i}"`, `data-id="z${i}"`)))))
      + IN(tel ? 240 : 640, tel ? 496 : 444, k.rappeler - 0.1, etiq('rappeler ne sert à rien', RG, 24), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}">${s2}</g>`,
      tick(t, $) {
        niveau($, 'o', 0.75 - 0.2 * Math.max(0, Math.sin(t)));
        const j = $('jg'); if (j) { const v = lerp(0.35, 1, pr(t, k.depense - 0.3, k.arrete - k.depense + 0.3, E.in)); const r = j.firstChild; r.setAttribute('y', n(-10 - 230 * v)); r.setAttribute('height', n(230 * v)); r.setAttribute('fill', v > 0.97 ? '#d93248' : '#e4a338'); }
        for (let i = 0; i < 6; i++) { const z = $('z' + i); if (z) z.style.opacity = cl((t - k.arrete - i * 0.08) * 6); }
      },
    };
  };

  /* 13. La raclette party : la pire minute, la marge, et le cache qui lâche. */
  plans['Préparer la raclette party'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.moyenne - 0.5, b3 = k.accident - 0.4, b4 = k.surveille - 0.4;
    const guirlande = (y) => L(`M-10 ${y}Q${W / 4} ${y + 46} ${W / 2} ${y}T${W + 10} ${y}`, '#d9ccff', 2.5, 'opacity=".7"') + many(12, (i) => { const u = (i + 0.5) / 12, x = u * W, yy = y + 23 * Math.sin((u * 2 % 1) * Math.PI) * (Math.floor(u * 2) ? -1 : 1); return G(x, yy, AMB('sway', 8, 2.2, F('M-9 0L0 22 9 0Z', ['#ff4d6d', '#ffc04a', '#54d6e8', '#a783f0'][i % 4], ct(2)), i * 0.13)); });
    const roue = R(-70, -30, 140, 22, '#3a2c62', `rx="6" ${ct(3)}`) + F('M-62-30q0-62 62-62t62 62Z', '#e4a338', ct(3.5)) + many(4, (i) => C(-34 + i * 22, -52 - (i % 2) * 14, 7, '#fff0b0'));
    const s1 = guirlande(tel ? 150 : 140) + IN(W / 2, tel ? 104 : 100, 0.1, etiq(tel ? 'La raclette party,|dans 6 semaines' : 'La raclette party, dans 6 semaines', OR, 28), 'pop')
      + IN(tel ? 150 : 300, sol, k.prevoit - 0.6, perso('albert', tel ? 200 : 250), 'gauche')
      + IN(tel ? 340 : 640, tel ? 300 : 290, 0.4, R(-96, -86, 192, 172, PAP, `rx="14" ${ct(3.5)}`) + R(-96, -86, 192, 40, '#d9466b', `rx="12" ${ct(3)}`) + T(0, -58, 'dans', { s: 24, f: '#fff' }) + T(0, 30, '6', { s: 70, f: INK, w: 900 }) + T(0, 66, 'semaines', { s: 24, f: INK }), 'drop')
      + IN(tel ? 340 : 690, sol - 4, 0.8, roue, 'rise');
    /* La courbe de la journée. */
    const gx = tel ? 40 : 90, gw = tel ? 400 : 520, gy = tel ? 400 : 420, gh = tel ? 200 : 260;
    const courbe = [[0, 0.16], [0.14, 0.22], [0.28, 0.3], [0.42, 0.24], [0.54, 0.34], [0.64, 0.94], [0.72, 0.4], [0.86, 0.26], [1, 0.18]];
    const chemin = 'M' + courbe.map(([x, y]) => `${n(gx + x * gw)} ${n(gy - y * gh)}`).join('L');
    const s2 = IN(0, 0, b2, R(gx - 20, gy - gh - 30, gw + 40, gh + 56, '#170d30', `rx="16" stroke="#a68fd4" stroke-width="3"`) + L(`M${gx} ${gy}H${gx + gw}`, '#b5a6dc', 3) + T(gx + gw / 2, gy + 20, 'une journée', { s: 19, f: '#d9ccff' }), 'fade')
      + DRAW(chemin, OR, 7, b2 + 0.2, 1.4)
      + IN(0, 0, k.moyenne, L(`M${gx} ${gy - 0.33 * gh}H${gx + gw}`, '#8d82b8', 4, 'stroke-dasharray="10 9"') + T(gx + 66, gy - 0.33 * gh - 12, 'moyenne', { s: 20, f: '#d9ccff' }), 'fade')
      + IN(gx + 0.64 * gw, gy - 0.94 * gh, k.pire, C(0, 0, 30, U('h-rg')) + C(0, 0, 11, RG, ct(3)), 'pop')
      + IN(W / 2, tel ? 110 : 100, k.pire - 0.1, etiq('La pire minute, pas la moyenne', RG, tel ? 22 : 28), 'stamp', { z: k.soixante - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.soixante - 0.1, etiq('Viser 70 % de la limite', VE, tel ? 25 : 30), 'stamp', { z: k.depense - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.depense - 0.1, etiq(tel ? 'Et la dépense du mois' : 'Et vérifier la dépense du mois', OR, 28), 'pop')
      + IN(tel ? 150 : 790, tel ? 520 : 300, k.soixante - 0.3, cadran(tel ? 86 : 110, '', { id: 'm70', or: 1 }), 'pop') + IN(tel ? 150 : 790, tel ? 614 : 440, k.place - 0.4, etiq('de la place', VE, 22), 'rise')
      + IN(tel ? 360 : 790, tel ? 520 : 118, k.depense, C(0, 0, tel ? 50 : 36, U('or'), ct(3.5)) + T(0, 12, '€', { s: 36, f: INK, w: 900 }), 'drop');
    /* L'accident. */
    const px = tel ? 120 : 190;
    const prompt = feuille(tel ? 200 : 240, 250) + `<g data-id="debut">${R(tel ? -92 : -112, -118, tel ? 184 : 224, 30, '#ff4d6d', 'rx="5"')}${T(0, -96, 'début modifié', { s: 20, f: '#fff' })}</g>` + T(0, 158, 'le prompt', { s: 22, f: '#fff3dc' });
    const barre = (x, h, c, val, nom, a) => IN(x, tel ? 548 : 420, a, R(-46, -h, 92, h, c, `rx="8" ${ct(3)}`) + T(0, -h - 14, val, { s: 28, f: '#fff', w: 900 }) + T(0, 28, nom, { s: 20, f: '#d9ccff' }), 'leve');
    const froid = R(-62, -58, 124, 116, U('acier'), `rx="14" ${ct(3.5)}`) + R(-50, -46, 100, 92, '#143a52', 'rx="9"') + T(0, 8, 'CACHE', { s: 24, f: '#e8fbff', w: 900 }) + `<g data-id="casse" opacity="0">${L('M-8 -58L14 -20-10 8 12 58', '#ff3b52', 8)}${C(0, 0, 80, U('h-rg'))}</g>`;
    const s3 = IN(px, tel ? 320 : 280, b3, prompt, 'gauche') + IN(W / 2, tel ? 98 : 100, k.accident - 0.2, etiq('Imagine un accident', RG, 30), 'pop', { z: k.modifie - 0.2 })
      + IN(W / 2, tel ? 98 : 100, k.modifie - 0.1, etiq('Le début du prompt change', VI, 27), 'pop', { z: k.cache - 0.2 })
      + IN(W / 2, tel ? 98 : 100, k.cache - 0.1, etiq('Le cache ne marche plus', RG, 30), 'stamp', { z: k.client - 0.2 })
      + IN(W / 2, tel ? 98 : 100, k.client - 0.1, etiq(tel ? 'Pas un client de plus' : 'Sans un client de plus…', VI, 27), 'pop')
      + IN(tel ? 350 : 390, tel ? 190 : 270, b3 + 0.4, froid, 'pop') + barre(tel ? 300 : 520, 45, VE, '1 500', 'avec cache', b3 + 0.7) + barre(tel ? 416 : 700, 270, '#d93248', '9 000', 'sans', k.parsix - 0.6)
      + IN(tel ? 300 : 860, tel ? 340 : 230, k.parsix - 0.1, etiq('× 6', RG, 46), 'stamp') + IN(W / 2, tel ? 610 : 486, k.client, etiq('tokens d’entrée comptés, par requête', VI, tel ? 19 : 20), 'rise');
    const ex = tel ? [[240, 250], [240, 482]] : [[260, 300], [700, 300]];
    const ecran = (titre, c, dial) => plat(tel ? 400 : 370, tel ? 210 : 270, c) + T(0, tel ? -68 : -92, titre, { s: 30, f: c, w: 900 }) + G(0, tel ? 24 : 24, cadran(tel ? 66 : 92, '', { id: dial }));
    const s4 = IN(W / 2, tel ? 98 : 100, k.surveille - 0.1, etiq('Deux choses à surveiller', VI, 30), 'pop', { z: k.argent - 0.4 })
      + IN(W / 2, tel ? 98 : 100, k.argent - 0.3, etiq(tel ? 'Pas seulement de l’argent' : 'Le cache, ce n’est pas seulement de l’argent', OR, tel ? 24 : 27), 'pop', { z: k.deplace - 0.1 })
      + IN(W / 2, tel ? 98 : 100, k.deplace, led('C’est de la place', '', { s: 34, l: tel ? 390 : 420 }), 'stamp')
      + IN(ex[0][0], ex[0][1], k.surveille, ecran('Les compteurs', TQ, 'w1'), 'gauche') + IN(ex[1][0], ex[1][1], k.compteurs, ecran('Le cache', VE, 'w2'), 'droite');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}" data-z="${b4}">${s3}</g><g data-fx="fade" data-a="${b4}">${s4}</g>`,
      tick(t, $) {
        vise($, 'm70', 0.7 * pr(t, k.soixante, 1, E.back), t);
        const d = $('debut'); if (d) d.style.opacity = cl((t - k.modifie) * 4);
        const ca = $('casse'); if (ca) ca.style.opacity = cl((t - k.cache) * 4);
        vise($, 'w1', 0.55 + 0.1 * Math.sin(t * 1.3), t); vise($, 'w2', 0.8 + 0.08 * Math.sin(t), t);
      },
    };
  };

  /* 14. Le défi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const dy = tel ? 190 : 196, xs = tel ? [90, 240, 390] : [220, 480, 740], r = tel ? 64 : 80;
    const dials = [['sortie', '98 %', RG, k.sortent], ['entrée', '35 %', TQ, k.entrent], ['cache', 'peu utilisé', VI, k.peu]];
    const ry = (i) => (tel ? 372 + i * 78 : 356 + i * 62), rw = tel ? 444 : 640;
    const ticket = (it, i) => IN(W / 2, ry(i), it.a - 0.2, plat(rw, tel ? 66 : 54, VI) + C(-rw / 2 + 34, 0, 20, U('or'), ct(3)) + T(-rw / 2 + 34, 8, String(i + 1), { s: 24, f: INK, w: 900 }) + T(6, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 21 : 25, max: rw - 150 }), 'gauche')
      + (it.on != null ? IN(W / 2, ry(i), it.on, R(-rw / 2, tel ? -33 : -27, rw, tel ? 66 : 54, 'none', `rx="14" stroke="${VE}" stroke-width="7"`) + G(rw / 2 - 30, 0, ok(22)), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 30, ry(i), it.mal + i * 0.15, ko(18), 'stamp') : '');
    return {
      html: dials.map(([nom, val, c, a], i) => IN(xs[i], dy, 0.2 + i * 0.15, cadran(r, '', { id: 'q' + i, c, or: i === 0 }), 'pop') + IN(xs[i], dy + r + 18, 0.4 + i * 0.15, etiq(nom, c, 21), 'rise', { z: a - 0.2 }) + IN(xs[i], dy + r + (tel ? 30 : 18), a - 0.1, etiq(tel ? `${nom}|${val}` : `${nom} : ${val}`, c, tel ? 19 : 22), 'stamp')).join('')
        + IN(W / 2, tel ? 94 : 92, 0.1, etiq('À toi !', OR, 30), 'stamp', { z: k.service - 0.2 })
        + IN(W / 2, tel ? 94 : 92, k.service - 0.1, etiq('Un service reçoit des 429', RG, 26), 'pop', { z: k.tentante - 0.3 })
        + items.map(ticket).join('')
          + IN(W / 2, tel ? 94 : 92, k.tentante - 0.2, etiq('La 1 est tentante', OR, 28), 'pop', { z: k.entre - 0.3 })
        + IN(W / 2, tel ? 96 : 92, k.entre - 0.2, etiq(tel ? 'Le cache agit sur l’entrée' : 'Le cache agit sur ce qui entre', TQ, 26), 'pop', { z: k.sort - 0.3 })
        + IN(W / 2, tel ? 96 : 92, k.sort - 0.2, etiq(tel ? 'Ce qui coince : la sortie' : 'Et ce qui coince, c’est ce qui sort', RG, 27), 'stamp', { z: k.spaces - 0.2 })
        + IN(W / 2, tel ? 96 : 92, k.spaces - 0.1, etiq(tel ? '3 workspaces :|le même quota' : 'Trois workspaces : le même quota', VI, 27), 'stamp'),
      tick(t, $) {
        vise($, 'q0', 0.98 * pr(t, k.sortent - 0.2, 0.8, E.back), t); vise($, 'q1', 0.35 * pr(t, k.entrent, 0.8, E.back), t); vise($, 'q2', 0.12 * pr(t, k.peu, 0.8, E.back), t);
      },
    };
  };

  /* 15. À retenir : les fiches partent la nuit, la barrière se lève à l'aube. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.retiens - 0.3;
    const aube = `<g data-id="aube" opacity="0">${R(-10, -10, W + 20, sol + 7, U('aube'))}${C(tel ? 380 : 760, sol - 70, 110, U('h-or'))}${C(tel ? 380 : 760, sol - 70, 44, '#fff0c4')}</g>`;
    const s1 = aube + `<g data-id="cam">${camion('50 000 fiches')}</g>`
      + IN(tel ? 40 : 640, tel ? 490 : 420, 0.2, barriere(tel ? 300 : 260, 'bar'), 'fade')
      + IN(W / 2, tel ? 110 : 104, 0.2, etiq('Un mois plus tard', VI, 30), 'pop', { z: k.fiches - 0.2 })
      + IN(W / 2, tel ? 110 : 104, k.fiches - 0.1, etiq('50 000 fiches à importer', OR, 28), 'stamp', { z: k.nuit - 0.2 })
      + IN(W / 2, tel ? 110 : 104, k.nuit - 0.1, etiq('Elles partent la nuit', TQ, 30), 'pop', { z: k.matin - 0.2 })
      + IN(W / 2, tel ? 180 : 170, k.prix - 0.1, etiq('à moitié prix', OR, 28), 'stamp', { z: k.matin - 0.2 })
      + IN(W / 2, tel ? 120 : 110, k.matin - 0.1, etiq(tel ? 'Le matin : personne|n’a rien remarqué' : 'Le matin, personne n’a rien remarqué', VE, 28, { f: '#1d1138' }), 'stamp')
      + [0, 1, 2].map((i) => IN(tel ? 150 + i * 96 : 160 + i * 120, sol, k.matin + i * 0.18, client(tel ? 130 : 160, i === 1 ? 'albert' : i ? 'employe' : 'client'), 'rise')).join('');
    const regles = [['Trouve la caisse|qui coince', TQ, k.caisse, C(0, 0, 30, '#bdf0ff', 'fill-opacity=".25" stroke="#e9e4ff" stroke-width="7"') + L('M22 22L44 44', U('or'), 12)],
      ['Donne sa part|à chacun', VE, k.part, many(4, (i) => R(-36 + (i % 2) * 38, -36 + Math.floor(i / 2) * 38, 34, 34, '#1d1138', `rx="6" stroke="#48d597" stroke-width="3"`) + G(-19 + (i % 2) * 38, -19 + Math.floor(i / 2) * 38, jeton(12)))],
      ['La nuit, ce qui|peut attendre', OR, k.envoie, C(0, 0, 34, '#f4f0ff') + C(15, -10, 28, '#1d1138') + C(26, 22, 4, '#ffd45e') + C(-34, -28, 3, '#ffd45e')]];
    const s2 = IN(W / 2, tel ? 108 : 112, k.retiens - 0.2, led('La règle', 'à retenir', { s: 36, l: 300 }), 'drop')
      + regles.map(([txt, c, a, ico], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 260 + i * 140 : 326; return IN(x, y, a - 0.2, plat(tel ? 420 : 272, tel ? 124 : 230, c) + G(tel ? -140 : 0, tel ? 0 : -44, ico) + T(tel ? 56 : 0, tel ? -6 : 46, txt, { s: tel ? 27 : 27, f: '#fff', max: tel ? 280 : 244 }), 'rise'); }).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g>` + s2,
      tick(t, $) {
        const c = $('cam'); if (c) { const a = pr(t, k.fiches - 0.4, 1.2, E.out), d = pr(t, k.nuit + 0.3, 2, E.in); c.setAttribute('transform', `translate(${n(lerp(-160, tel ? 250 : 400, a) + d * W)} ${sol})`); }
        const au = pr(t, k.matin - 0.4, 1.4, E.io); const z = $('aube'); if (z) z.style.opacity = au;
        baisse($, 'bar', 1 - pr(t, k.nuit - 0.2, 0.9, E.back));
      },
    };
  };

  /* 16. Trois panneaux routiers, cliquables. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 120 : 108, 0.1, led('Pour aller plus loin', '', { s: 32, l: tel ? 400 : 440 }), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 28, c = [RG, OR, TQ][i]; return IN(W / 2, (tel ? 260 : 220) + i * (tel ? 128 : 94), x.a - 0.3, `<a href="#/m/${x.vers}">${plat(w, tel ? 108 : 78, c)}${C(-w / 2 + 36, 0, 22, c, ct(3))}${T(-w / 2 + 36, 10, '›', { s: 32, f: INK, w: 900 })}${T(24, tel ? -24 : -8, x.quoi, { s: 19, w: 650, f: c, max: w - 96 })}${T(24, deux ? 6 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, max: w - 96 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* Un voile en haut pour les titres des chapitres ; un poteau du portique passe d'un plan à l'autre. */
  const dessus = ({ W, H }) => ({ html: `<linearGradient id="dq-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#0d0719" stop-opacity=".85"/><stop offset="1" stop-color="#0d0719" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="64" fill="url(#dq-voile)"/><g data-id="poteau" style="opacity:0">${R(-17, -10, 34, H + 20, U('acier'), ct(3))}${many(Math.ceil(H / 60), (i) => L(`M-14 ${i * 60}l28 30-28 30`, '#3a3760', 3.5))}</g>` });
  function passage({ p, W, avant, cur, $ }) {
    const e = E.io(p), m = $ && $('poteau');
    if (m) { m.style.opacity = avant && p < 1 ? 1 : 0; m.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`); }
    if (!avant) return;
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films['debit-capacite'] = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
