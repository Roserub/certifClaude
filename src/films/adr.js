/* « Écrire une décision : l'ADR », film « le grand registre » : le cabinet vert de la page, son chêne, son cuir, son laiton, la lampe, la plume et le sceau de cire.
   Une décision est une page qu'on écrit, jamais qu'on arrache : les encres disent ce qu'on sait, les sceaux qui l'accepte, et l'on tourne la page d'un plan à l'autre. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#rg-${id})`;
  const INK = '#1a0b2e', ENCRE = '#33201a', CREME = '#fff3d6', OR = '#ffd36b', VE = '#16794f', VEC = '#7ee8b4', BL = '#2a5ab8', BLC = '#a9c8ff', RG = '#b3203a', RGC = '#ff8c9c', VI = '#5a3c9c';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="rg-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="rg-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#0a1c15', '#153a2e', '#2a4130']) + lg('chene', ['#c88a4e', '#85502a', '#43220f'], 1, 1) + lg('table', ['#9a6034', '#4a2712']) + lg('page', ['#fffaea', '#eedcb2']) + lg('cuir', ['#b0386a', '#6e1a48', '#3a0a28'], 1, 1) + lg('cuirv', ['#6a54b8', '#2e2068'], 1, 1)
    + lg('laiton', ['#ffeaa8', '#cf962f', '#6e4212'], 1, 1) + lg('vert', ['#b8ffd9', '#2f9b6f', '#0d4a38']) + lg('cire', ['#ee5a58', '#b01c34', '#650a1c'], 1, 1) + lg('mer', ['#2c6a86', '#0c2a44']) + lg('ciel', ['#ffd9a0', '#f0a080', '#7a5a8e']) + halo('h-l', '#ffe2a0', 0.55) + halo('h-v', '#7ee8b4', 0.5);
  const SOL = (tel) => (tel ? 644 : 476);

  /* ---------- Les pièces du cabinet ---------- */
  const serif = 'font-family="Georgia,\'Times New Roman\',serif"';
  /* Une feuille de registre, centrée, avec son double filet et son fil de marge. */
  const page = (w, h, o = {}) => R(-w / 2 + 7, -h / 2 + 9, w, h, '#04100b', 'rx="8" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('page'), `rx="8" ${ct(3)}`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 'none', 'rx="4" stroke="#b8945c" stroke-width="1.5"') + (o.c ? R(-w / 2 + 16, -h / 2 + 8, 10, h - 16, o.c, 'opacity=".85"') : '');
  /* Un carton écrit : « | » passe à la ligne. */
  const carte = (txt, s = 24, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.56 + 52, h = li.length * s * 1.22 + s * 1.05; return page(w, h) + T(0, -h / 2 + s * 1.42, txt, { s, f: o.f || ENCRE, max: w - 28, p: serif }); };
  /* Une plaque de laiton. */
  const plaque = (txt, s = 26, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.58 + 58, h = li.length * s * 1.22 + s; return R(-w / 2 + 5, -h / 2 + 7, w, h, '#04100b', 'rx="12" opacity=".45"') + R(-w / 2, -h / 2, w, h, o.fond || U('laiton'), `rx="12" ${ct(3)}`) + R(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 'none', 'rx="7" stroke="#fff4c8" stroke-width="1.5" opacity=".8"') + [-1, 1].map((k) => C(k * (w / 2 - 13), 0, 3, ENCRE)).join('') + T(0, -h / 2 + s * 1.36, txt, { s, f: o.f || '#241004', w: 900, max: w - 46 }); };
  /* Du texte à la plume, clair sur le fond sombre ou foncé sur la page. */
  const mot = (txt, s, f, o = {}) => T(0, 0, txt, { s, f, max: o.max, w: o.w || 800, p: o.clair ? `${serif} stroke="${INK}" stroke-width="${n(s * 0.2)}" paint-order="stroke"` : serif });
  const sceau = (r, txt = '', cs = r * 0.55) => F(`M0 ${-r}C${r * 0.5} ${-r * 1.15} ${r * 0.75} ${-r * 0.75} ${r * 0.9} ${-r * 0.5}C${r * 1.2} ${-r * 0.2} ${r * 0.9} ${r * 0.2} ${r} ${r * 0.45}C${r * 0.75} ${r} ${r * 0.35} ${r * 0.85} 0 ${r * 1.05}C${-r * 0.5} ${r * 0.85} ${-r * 0.85} ${r * 0.9} ${-r * 0.92} ${r * 0.45}C${-r * 1.2} ${r * 0.1} ${-r * 0.85} ${-r * 0.25} ${-r * 0.92} ${-r * 0.55}C${-r * 0.65} ${-r} ${-r * 0.35} ${-r * 0.85} 0 ${-r}Z`, U('cire'), ct(2.5)) + C(0, 0, r * 0.66, 'none', 'stroke="#6a0c1c" stroke-width="3"') + (txt ? T(0, cs * 0.35, txt, { s: cs, f: '#ffd9cf', w: 900 }) : L(`M${-r * 0.34} 0l${r * 0.24} ${r * 0.26} ${r * 0.46} ${-r * 0.5}`, '#ffc8bc', r * 0.14));
  const plume = (c = '#fffaf0') => F('M0 0C-2-34 10-72 34-102C48-118 60-122 66-120C68-102 62-82 48-62L56-60C44-42 30-30 16-24C10-16 6-8 4 1Z', c, ct(2.5)) + L('M1-1Q14-64 62-116', '#a58d60', 2);
  const encrier = (c) => EL(0, 2, 42, 7, '#04100b', 'opacity=".5"') + F('M-28-46H28L40-10Q42 0 30 0H-30Q-42 0-40-10Z', c, ct(3)) + R(-17, -58, 34, 14, U('laiton'), `rx="3" ${ct(2.5)}`) + L('M-27-36Q-34-20-30-10', '#fff', 4, 'opacity=".5"');
  /* Un livre couché, pour les piles. */
  const livre = (w, c) => R(-w / 2, -24, w, 24, c, `rx="4" ${ct(2.5)}`) + R(-w / 2 + 8, -20, w - 16, 5, '#f3e3bd') + R(-w / 2 + 14, -10, 16, 5, OR);
  /* Le calendrier à feuillet. */
  const calendrier = (haut, bas, c = RG) => R(-62, -62, 124, 124, U('page'), `rx="12" ${ct(3)}`) + R(-62, -62, 124, 36, c, `rx="12" ${ct(3)}`) + [-30, 30].map((x) => R(x - 5, -74, 10, 24, U('laiton'), `rx="4" ${ct(2)}`)).join('') + T(0, -37, haut, { s: 22, f: '#fff', max: 112 }) + T(0, 34, bas, { s: 46, f: ENCRE, w: 900, max: 112 });
  const acte = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const qui = (x, y, h, a, who, fx = 'rise', o = {}) => IN(x, y, a, perso(who, h), fx, o);
  const bul = (txt, cote, s = 22, c = ENCRE) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.54 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.2 : -l * 0.8, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, CREME, `stroke="${c}" stroke-width="3.5" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, max: l - 20 }); };
  const op = ($, id, v) => { const e = $(id); if (e) e.style.opacity = v; };
  const pose = ($, id, x, y, extra = '') => { const e = $(id); if (e) e.setAttribute('transform', `translate(${n(x)} ${n(y)})${extra}`); };

  /* ================= Le cabinet ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(41), COUL = ['#8a3a4e', '#44568f', '#9a7438', '#37684f', '#6b4a86', '#7d4a2c'];
    const rayon = (y) => { let s = '', x = -6; while (x < W + 6) { const l = 13 + h() * 17, q = 46 + h() * 34, c = COUL[Math.floor(h() * 6)]; s += R(x, y - q, l - 2, q, c, `stroke="${INK}" stroke-width="1.5"`) + R(x + 2, y - q + 11, l - 6, 3, '#e9c877', 'opacity=".8"') + (h() > 0.6 ? R(x + 2, y - 16, l - 6, 3, '#e9c877', 'opacity=".6"') : ''); x += l + (h() > 0.93 ? 18 : 0); } return s + R(-10, y, W + 20, 10, U('chene'), `stroke="${INK}" stroke-width="2"`); };
    const rangs = tel ? [150, 250, 350, 450, 550] : [140, 236, 332, 428];
    const lampe = (x) => G(x, 0, AMB('sway', 1.2, 6, L('M0-10V62', '#6e4212', 6) + F('M-52 108Q-50 62 0 60T52 108Z', U('vert'), ct(3)) + R(-55, 104, 110, 9, U('laiton'), `rx="4" ${ct(2)}`) + EL(0, 116, 40, 5, '#fff3bd')));
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + `<g opacity=".3">${rangs.map(rayon).join('')}</g>` + C(tel ? 60 : 110, 130, 230, U('h-l')) + C(W - (tel ? 60 : 110), 130, 230, U('h-l'))
        + lampe(tel ? 24 : 60) + (tel ? '' : lampe(W - 60))
        + R(-10, sol, W + 20, H - sol + 10, U('table')) + R(-10, sol - 3, W + 20, 8, '#e0a868') + many(9, (i) => L(`M${i * (W / 8) - 20} ${sol + 16}q60 10 150 0`, '#2a1206', 2.5, 'opacity=".35"')) + R(-10, sol + 40, W + 20, 6, '#2a1206', 'opacity=".5"'),
    };
  }

  const plans = {};

  /* 1. La facture, le modèle cher, la raison qui s'efface, l'allergie. */
  plans['La bonne raison'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.moins - 0.4, b3 = k.cetait - 0.4;
    const socle = (h) => R(-56, -h, 112, h, U('chene'), `rx="6" ${ct(3)}`) + R(-66, -h - 12, 132, 16, U('laiton'), `rx="5" ${ct(3)}`);
    const machine = (h, prix, c) => socle(70) + G(0, -82, perso('robot', h)) + G(52, -h - 60, AMB('sway', 7, 2, L('M0-16V0', ENCRE, 3) + F('M-34 0H34V42H-34Z', c, ct(3)) + T(0, 29, prix, { s: 22, f: '#241004', w: 900 })));
    const vx = tel ? 96 : 150, ax = tel ? 384 : 820, hp = tel ? 210 : 240, mx = tel ? 240 : 480;
    const factures = many(4, (i) => G(i * 3, -i * 12, R(-56, -62, 112, 66, U('page'), `rx="5" ${ct(2.5)}`) + L('M-40-44h58M-40-28h74M-40-12h44', '#8a6a4a', 4))) + G(30, -44, piece(18));
    const plat = EL(0, 0, 70, 18, '#fffaf0', ct(3)) + EL(0, -4, 44, 10, '#e8b45a', ct(2)) + [-18, 2, 20].map((x, i) => EL(x, -12 - (i % 2) * 5, 9, 12, '#b9763c', ct(2))).join('');
    return {
      html: acte(0, b2, IN(W / 2, tel ? 104 : 96, 0.1, plaque(tel ? 'Au Raclette Palace' : 'Au Raclette Palace, les factures', 26), 'pop', { z: k.huit - 0.2 })
          + qui(vx, sol, hp, 0.1, 'virginie', 'gauche') + IN(mx, sol, 0.3, K(0, 0, 1.7, factures), 'drop', { z: k.cher - 0.4 })
          + IN(mx, sol, k.cher - 0.3, machine(tel ? 130 : 150, '€€€', U('laiton')), 'rise')
          + IN(vx, sol - hp - 6, k.attends, bul(tel ? 'Un modèle|hyper cher…|pourquoi ?' : 'Un modèle hyper cher…|pourquoi celui-là ?', 'g', tel ? 21 : 23, RG), 'pop', { z: k.reflechit - 0.2 })
          + qui(ax, sol, hp, k.reflechit - 0.8, 'albert', 'droite')
          + IN(tel ? 350 : 700, tel ? 238 : 190, k.huit - 0.2, calendrier('il y a', '8 mois', VI), 'drop')
          + IN(tel ? 130 : 300, tel ? 260 : 180, k.raison - 0.2, `<g data-id="raison">${carte('la bonne raison…', 25)}</g>`, 'pop')
          + IN(ax - (tel ? 150 : 150), tel ? 330 : 282, k.laquelle, AMB('bob', 6, 2.5, T(0, 0, '?', { s: 100, f: OR, w: 900, p: `stroke="${INK}" stroke-width="10" paint-order="stroke"` })), 'pop'))
        + acte(b2, b3, IN(W / 2, tel ? 104 : 96, k.moins, plaque('Le moins cher a l’air très bien', tel ? 21 : 27), 'pop', { z: k.semaines - 0.2 }) + IN(W / 2, tel ? 104 : 96, k.semaines - 0.1, plaque('Trois semaines plus tard', 27), 'stamp')
          + qui(vx - (tel ? 20 : 30), sol, tel ? 160 : 210, b2 + 0.2, 'albert', 'fade') + `<g data-id="vieux">${machine(tel ? 130 : 150, '€€€', U('laiton'))}</g>` + `<g data-id="neuf">${machine(tel ? 100 : 118, '€', U('vert'))}</g>`
          + IN(tel ? 400 : 800, sol, k.semaines - 0.2, perso('client', tel ? 170 : 220), 'droite') + IN(tel ? 320 : 660, sol - 20, k.semaines + 0.3, K(0, 0, tel ? 0.9 : 1, plat), 'drop')
          + IN(tel ? 250 : 640, tel ? 240 : 170, k.allergies - 0.4, K(0, 0, tel ? 0.9 : 0.75, F('M0-56L62 48H-62Z', '#ffc53d', ct(4)) + T(0, 30, '!', { s: 66, f: INK, w: 900 })), 'stamp')
          + IN(tel ? 250 : 640, tel ? 340 : 232, k.allergies, carte(tel ? 'erreur sur les|allergies d’un client' : 'erreur sur les allergies d’un client', 23, { f: RG }), 'rise'))
        + acte(b3, null, IN(W / 2, tel ? 310 : 250, k.cetait, G(0, 0, page(tel ? 400 : 520, tel ? 330 : 300, { c: '#b0386a' })) + T(0, tel ? -110 : -96, 'La décision', { s: 30, f: ENCRE, p: serif }) + many(5, (i) => R(-(tel ? 160 : 220), -52 + i * 38, tel ? 340 : 460, 2, '#b8945c')), 'rise')
          + IN(W / 2, tel ? 300 : 236, k.cetait + 0.4, T(0, 0, 'la bonne raison :', { s: 30, f: RG, p: serif }), 'fade', { z: k.que - 0.2 }) + IN(W / 2, tel ? 356 : 290, k.personne - 0.2, T(0, 0, 'jamais écrite', { s: 40, f: RG, w: 900, p: serif }), 'stamp', { z: k.que - 0.2 })
          + IN(W / 2, tel ? 300 : 250, k.que - 0.1, T(0, 0, tel ? 'Que faut-il écrire,|le jour où|l’on décide ?' : 'Que faut-il écrire,|le jour où l’on décide ?', { s: tel ? 34 : 40, f: ENCRE, w: 900, p: serif }), 'pop')
          + IN(tel ? 400 : 750, tel ? 560 : 440, k.que, AMB('sway', 5, 1.8, plume()), 'droite') + IN(tel ? 90 : 210, sol, k.que + 0.3, encrier(U('cuirv')), 'rise')),
      tick(t, $) {
        const r = $('raison'); if (r) { r.style.opacity = 1 - 0.75 * pr(t, k.laquelle - 0.4, 1.4); r.style.filter = t > k.laquelle ? 'blur(1.6px)' : 'none'; }
        const p = pr(t, k.changent - 0.3, 1.1, E.io);
        pose($, 'vieux', mx - (tel ? 100 : 180) - p * (W * 0.75), sol); pose($, 'neuf', lerp(W + 120, mx - (tel ? 40 : 110), p), sol);
      },
    };
  };

  /* 2. Le hublot, le bateau, la tempête ; puis le grand sigle. */
  plans['Le cap et la tempête'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.nom - 0.5;
    const cx = tel ? 240 : 300, cy = tel ? 250 : 270, r = tel ? 160 : 180;
    const bateau = F('M-56 0H58L40 26H-36Z', U('chene'), ct(3)) + L('M0 0V-74', ENCRE, 5) + F('M4-72Q44-46 46-8H4Z', CREME, ct(2.5)) + F('M-4-62Q-34-38-36-8H-4Z', '#f0d9a8', ct(2.5)) + F('M0-76l22 7-22 8Z', RG);
    const orage = F('M-52 10C-72 10-70-24-42-24C-38-50 0-56 10-30C26-50 62-40 54-14C78-16 80 12 56 12Z', '#4a4c72', ct(3)) + AMB('flick', 0.8, 0.5, F('M-6 12L-20 44H-6L-14 70 18 32H2L12 12Z', OR, ct(2)));
    const vague = (y, c, a) => AMB('drift', a, 40, F(`M${-r - 60} ${y}` + many(12, () => 'q17-14 34 0t34 0').replace(/^/, '') + `V${r + 20}H${-r - 60}Z`, c));
    const hublot = `<clipPath id="rg-hublot"><circle r="${r}"/></clipPath>` + C(8, 12, r + 16, '#04100b', 'opacity=".5"') + `<g clip-path="url(#rg-hublot)">${R(-r, -r, 2 * r, 2 * r, U('ciel'))}<g data-id="nuit">${R(-r, -r, 2 * r, 2 * r, '#1a1c3e', 'opacity=".7"')}</g><g data-id="orage">${orage}</g><g data-id="bat">${bateau}</g>${vague(40, U('mer'), 14)}${vague(86, '#0c2a44', -18)}</g>` + C(0, 0, r, 'none', `stroke="${U('laiton')}" stroke-width="22"`) + C(0, 0, r + 11, 'none', `stroke="${INK}" stroke-width="3"`) + C(0, 0, r - 11, 'none', `stroke="${INK}" stroke-width="3"`) + many(8, (i) => C(r * Math.cos(i * 0.785 + 0.39), r * Math.sin(i * 0.785 + 0.39), 6, CREME, ct(2))) + T(0, -r + 38, 'N', { s: 26, f: INK, w: 900 }) + T(0, r - 24, 'S', { s: 26, f: CREME, w: 900 });
    const carnet = (() => { const w = tel ? 440 : 390, h = tel ? 180 : 270; return page(w, h, { c: '#b0386a' }) + T(6, -h / 2 + 40, 'carnet de bord', { s: 27, f: '#8a5a2a', p: serif }) + R(-w / 2 + 40, -h / 2 + 52, w - 64, 2, '#b8945c'); })();
    const lx = tel ? 240 : 710, ly = tel ? 530 : 270;
    return {
      html: acte(0, b2, IN(W / 2, tel ? 74 : 86, k.bateau - 0.2, plaque('Sur un bateau…', 24), 'pop')
          + IN(cx, tel ? cy : cy + 10, t0 + 0.2, `<g transform="scale(${tel ? 0.92 : 0.92})">${hublot}</g>`, 'pop')
          + IN(lx, ly, k.carnet - 0.5, carnet, 'droite')
          + `<g data-fx="fade" data-a="${k.cap - 0.2}">${G(lx, ly + (tel ? 6 : -30), mot('Cap au sud', tel ? 34 : 44, ENCRE))}</g>`
          + IN(lx, ly + (tel ? 44 : 34), k.tempete - 0.6, mot('à cause de la tempête', tel ? 27 : 30, BL), 'gauche') + IN(lx, ly + (tel ? 72 : 76), k.tempete - 0.1, mot('au nord', tel ? 27 : 30, BL), 'gauche')
          + IN(lx + (tel ? 160 : 130), ly - (tel ? 30 : 70), k.cap, K(0, 0, 0.7, AMB('sway', 8, 0.5, plume())), 'pop', { z: k.relit })
          + IN(cx, tel ? 440 - 2 : 468, k.remonter - 0.2, plaque(tel ? 'Quand remonter ?' : 'Quand remonter ?', 24), 'rise', { z: k.passee - 0.2 }) + IN(cx, tel ? 438 : 468, k.passee - 0.1, plaque(tel ? 'La tempête est passée' : 'Quand la tempête est passée', 23, { fond: U('vert') }), 'stamp'))
        + acte(b2, null, IN(W / 2, tel ? 100 : 96, k.nom, plaque('Cette page a un nom', 27), 'pop')
          + IN(W / 2, tel ? 340 : 280, k.adr - 0.8, page(tel ? 420 : 520, tel ? 320 : 300, { c: '#b0386a' }), 'rise')
          + IN(W / 2, tel ? 340 : 290, k.adr - 0.1, T(0, 0, 'ADR', { s: tel ? 130 : 150, f: ENCRE, w: 900, p: `${serif} letter-spacing="6"` }), 'stamp')
          + IN(W / 2, tel ? 430 : 376, k.anglais, mot('architecture decision record', tel ? 27 : 34, RG, { max: tel ? 370 : 480 }), 'rise')
          + IN(tel ? 390 : 700, tel ? 500 : 420, k.anglais + 0.5, sceau(tel ? 38 : 44), 'stamp')),
      tick(t, $) {
        const p = pr(t, k.passee - 0.8, 1.6, E.io), s = cl((t - k.bateau) / Math.max(1, k.relit - k.bateau));
        const sens = t < k.passee - 0.3 ? 1 : -1, y = t < k.passee - 0.3 ? lerp(-20, 46, s) : lerp(46, -6, p);
        pose($, 'bat', Math.sin(t * 0.8) * 8, y + Math.sin(t * 2.4) * 4, ` rotate(${n(Math.sin(t * 2) * 5)}) scale(${sens} 1)`);
        const dehors = pr(t, k.passee - 0.5, 1.8, E.in); pose($, 'orage', dehors * (r + 100), -r * 0.46 + Math.sin(t) * 3); op($, 'nuit', 1 - dehors);
      },
    };
  };

  /* 3. La grande page : ce qu'elle contient, la date, la page remplacée. */
  plans['Une page, une décision'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.raconte - 0.4, b3 = k.claude - 0.4, b4 = k.avis - 0.4;
    const cible = C(0, 0, 42, CREME, ct(3)) + C(0, 0, 27, RG) + C(0, 0, 13, CREME) + C(0, 0, 5, RG) + L('M4-4L40-40M40-40h-16M40-40v16', ENCRE, 6);
    const fourche = L('M0 42V8M0 8C0-18-30-12-34-38M0 8C0-18 30-12 34-38M0 8V-40', ENCRE, 11) + L('M0 42V8M0 8C0-18-30-12-34-38M0 8C0-18 30-12 34-38M0 8V-40', '#c88a4e', 5);
    const sect = [[k.voulait, 'ce qu’on|voulait', cible], [k.choix, 'les choix|possibles', fourche], [k.pris, 'ce qu’on|a pris', sceau(40)], [k.coute, 'ce que ça|coûte', G(-18, 10, piece(24)) + G(14, -8, piece(28))]];
    const pos = (i) => (tel ? [i % 2 ? 354 : 126, i < 2 ? 260 : 480] : [135 + i * 230, 290]);
    const questions = [[k.modele, 'Quel modèle ?'], [k.plateforme, 'Quelle plateforme ?'], [k.valide, 'Qui valide ?']];
    const sablier = (() => R(-48, -78, 96, 14, U('chene'), `rx="4" ${ct(3)}`) + R(-48, 64, 96, 14, U('chene'), `rx="4" ${ct(3)}`) + F('M-36-64H36Q36-30 6 0Q36 30 36 64H-36Q-36 30-6 0Q-36-30-36-64Z', '#cfe8ff', `fill-opacity=".45" ${ct(3)}`) + `<g data-id="haut">${F('M-26-42H26Q18-20 0-6Q-18-20-26-42Z', OR)}</g>` + `<g data-id="bas">${F('M-30 62Q-22 34 0 30Q22 34 30 62Z', OR)}</g>` + L('M0-6V58', OR, 3, 'stroke-dasharray="3 7"'))();
    const p12 = page(tel ? 190 : 220, tel ? 240 : 270) + T(0, tel ? -76 : -86, 'Page 12', { s: 30, f: ENCRE, p: serif }) + many(5, (i) => R(-70, -50 + i * 28, 140 - (i % 2) * 30, 7, '#b8945c', 'rx="3"'));
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.page - 0.3, plaque('Une page, une décision', 28), 'pop', { z: k.defaire - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.defaire - 0.1, plaque('…qui coûterait cher à défaire', 25), 'stamp')
          + IN(W / 2, tel ? 370 : 300, t0 + 0.6, page(tel ? 400 : 480, tel ? 420 : 330, { c: '#b0386a' }) + T(0, tel ? -150 : -110, 'ADR', { s: 56, f: ENCRE, w: 900, p: serif }), 'rise')
          + questions.map(([a, q], i) => IN(W / 2, (tel ? 320 : 262) + i * (tel ? 90 : 66), a - 0.15, mot(q, tel ? 34 : 36, [BL, VI, RG][i]), 'gauche') + DRAW(`M${W / 2 - 150} ${(tel ? 334 : 276) + i * (tel ? 90 : 66)}q150 12 300 0`, '#b8945c', 4, a + 0.2, 0.5)).join('')
          + IN(tel ? 390 : 820, tel ? 590 : 430, t0 + 1.4, encrier(U('cuir')), 'pop') + IN(tel ? 405 : 835, tel ? 532 : 372, t0 + 1.4, K(0, 0, 0.8, AMB('sway', 4, 2, plume())), 'pop'))
        + acte(b2, b3, IN(W / 2, tel ? 100 : 96, k.raconte, plaque('La page raconte', 28), 'pop')
          + (tel ? '' : L('M135 290H825', '#b8945c', 6, 'stroke-dasharray="6 14"'))
          + sect.map(([a, txt, ico], i) => { const [x, y] = pos(i); return IN(x, y, a - 0.4, page(tel ? 204 : 190, tel ? 190 : 250) + G(0, tel ? -32 : -40, ico) + T(0, tel ? 44 : 60, txt, { s: tel ? 25 : 27, f: ENCRE, p: serif }), 'drop') + IN(x - (tel ? 82 : 74), y - (tel ? 76 : 106), a, plaque(String(i + 1), 22, { l: 46 }), 'stamp'); }).join(''))
        + acte(b3, b4, IN(W / 2, tel ? 100 : 96, k.claude, plaque('Avec Claude : une difficulté en plus', tel ? 20 : 27), 'pop')
          + IN(tel ? 120 : 250, tel ? 270 : 280, k.claude + 0.2, sablier, 'pop') + IN(tel ? 120 : 250, tel ? 390 : 400, k.fin - 0.3, carte('le modèle|aura une fin', 24, { f: RG }), 'rise')
          + IN(tel ? 350 : 640, tel ? 270 : 280, k.mesurent - 0.4, C(0, 0, tel ? 92 : 104, U('laiton'), ct(3)) + C(0, 0, tel ? 78 : 88, CREME) + G(0, 20, L('M-60 0A60 60 0 0 1 60 0', '#d8c49a', 14) + `<g data-id="aig">${L('M0 0H-52', RG, 7)}</g>` + C(0, 0, 10, ENCRE)), 'pop')
          + IN(tel ? 350 : 640, tel ? 390 : 408, k.mesurent, carte('ses qualités|se mesurent', 24), 'rise') + IN(tel ? 404 : 740, tel ? 200 : 200, k.date - 0.1, K(0, 0, tel ? 0.88 : 0.9, calendrier('mesuré le', '…', BL)), 'stamp')
          + IN(W / 2, tel ? 525 : 458, k.notice - 0.6, carte(tel ? 'pas dans une notice' : 'elles ne se lisent pas dans une notice', 23), 'rise'))
        + acte(b4, null, IN(W / 2, tel ? 100 : 96, k.avis, plaque('Et si on change d’avis ?', 27), 'pop', { z: k.efface - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.efface - 0.1, plaque('On n’efface jamais la page', 27), 'stamp', { z: k.arrache - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.arrache - 0.2, plaque(tel ? 'On n’arrache pas|les pages' : 'Dans un carnet de bord, on n’arrache pas les pages', 25), 'stamp')
          + IN(tel ? 125 : 300, tel ? 320 : 300, k.avis + 0.2, p12, 'gauche') + DRAW(tel ? 'M50 390L200 250' : 'M215 380L385 220', RG, 10, k.remplacee - 0.4, 0.5) + IN(tel ? 125 : 300, tel ? 362 : 340, k.remplacee, R(-84, -26, 168, 44, 'none', `rx="6" stroke="${RG}" stroke-width="5"`) + T(0, 8, 'REMPLACÉE', { s: 24, f: RG, w: 900 }), 'stamp')
          + IN(tel ? 355 : 660, tel ? 320 : 300, k.nouvelle - 0.3, page(tel ? 190 : 220, tel ? 240 : 270, { c: '#2f8f63' }) + T(8, tel ? -76 : -86, 'Page 19', { s: 30, f: ENCRE, p: serif }) + many(5, (i) => R(-62, -50 + i * 28, 136 - (i % 2) * 30, 7, '#6a8a5a', 'rx="3"')) + G(46, tel ? 84 : 92, sceau(26)), 'droite')
          + IN(W / 2, tel ? 540 : 452, k.nouvelle + 0.4, carte('les deux restent', 25, { f: VE }), 'rise')),
      tick(t, $) {
        const q = cl((t - k.claude) / Math.max(1, b4 - k.claude)); const h = $('haut'), b = $('bas'); if (h) h.setAttribute('transform', `translate(0 ${n(-6 * (1 - (1 - q)))}) scale(${n(1 - q * 0.7)})`); if (b) b.setAttribute('transform', `translate(0 ${n(62 * (1 - (0.35 + q * 0.65)))}) scale(1 ${n(0.35 + q * 0.65)})`);
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(130 * pr(t, k.mesurent - 0.2, 1.4, E.io) + Math.sin(t * 2.6) * 4)})`);
      },
    };
  };

  /* 4. La belle page, la réunion, la phrase oubliée, puis le trou. */
  plans['La phrase oubliée'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.reunion - 0.4, b3 = k.methode - 0.4;
    const jx = tel ? 92 : 170, ax = tel ? 390 : 800, hp = tel ? 180 : 220;
    const coffre = (j) => R(-80, -96, 160, 96, U('cuirv'), `rx="10" ${ct(3.5)}`) + R(-86, -118, 172, 30, U('cuirv'), `rx="12" ${ct(3.5)}`) + R(-18, -96, 36, 30, U('laiton'), `rx="5" ${ct(2.5)}`) + T(0, -28, j, { s: 30, f: CREME, w: 900 });
    const rows = [['Finance', '0,15 € par question', true], ['Exploitation', 'personne la nuit', true], ['Juriste', 'rien garder', false]];
    const rw = tel ? 446 : 760, ry = (i) => (tel ? 220 + i * 118 : 206 + i * 82);
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.erreur - 0.3, plaque('L’erreur la plus fréquente', 27), 'pop')
          + IN(W / 2, tel ? 360 : 304, t0 + 0.4, page(tel ? 360 : 460, tel ? 400 : 340, { c: '#b0386a' }) + T(0, tel ? -140 : -112, 'Décision', { s: 40, f: ENCRE, w: 900, p: serif }) + L(`M-90 ${tel ? -118 : -92}q45-16 90 0t90 0`, '#b8945c', 3) + many(8, (i) => R(-(tel ? 130 : 170), (tel ? -88 : -66) + i * 28, (tel ? 260 : 340) - (i % 3) * 40, 7, '#a58a68', 'rx="3"')) + G(tel ? 120 : 160, tel ? 150 : 124, sceau(30)), 'rise')
          + IN(tel ? 330 : 780, tel ? 230 : 200, k.belle, carte('bien écrite', 24, { f: VE }), 'pop', { z: k.oublie })
          + IN(W / 2, tel ? 430 : 368, k.oublie - 0.1, carte(tel ? 'il manque|une phrase' : 'il manque une phrase', 34, { f: RG }), 'stamp'))
        + acte(b2, b3, IN(W / 2, tel ? 100 : 96, k.reunion, plaque('En réunion…', 27), 'pop', { z: k.personne - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.personne - 0.1, plaque(tel ? 'La page ne parle pas|de la juriste' : 'La page ne parle pas de la juriste', 25), 'stamp')
          + qui(jx, sol, hp, k.reunion - 0.3, 'expert', 'gauche') + IN(jx, sol + 16, k.reunion, plaque('la juriste', 19), 'pop') + qui(ax, sol, hp, k.note - 0.5, 'albert', 'droite')
          + IN(jx, sol - hp - 8, k.aucun - 0.1, bul(tel ? '« aucun échange|gardé chez le|fournisseur »' : '« aucun échange gardé|chez le fournisseur »', 'g', 22, VI), 'pop', { z: tel ? k.trente - 0.5 : k.personne - 0.3 })
          + IN(ax - (tel ? 100 : 130), tel ? 430 : 300, k.note, K(0, 0, tel ? 0.7 : 0.9, page(130, 150) + L('M-40-40h80M-40-16h62M-40 8h76', '#8a6a4a', 5) + G(30, 66, K(0, 0, 0.5, plume()))), 'pop', { z: k.choisi - 0.2 })
          + IN(W / 2, sol, k.choisi - 0.2, K(0, 0, tel ? 0.85 : 1.1, coffre('un modèle')), 'rise') + IN(W / 2, sol - (tel ? 168 : 210), k.trente - 0.3, K(0, 0, tel ? 0.85 : 1, calendrier('garde tout', '30 j')), 'drop')
          + `<g data-id="loupe" opacity="0">${C(0, 0, 58, '#bdf0ff', `fill-opacity=".2" stroke="${INK}" stroke-width="14"`)}${C(0, 0, 58, 'none', `stroke="${U('laiton')}" stroke-width="8"`)}${L('M42 42L86 86', INK, 20)}${L('M42 42L86 86', '#85502a', 12)}</g>`
          + IN(tel ? 240 : 480, tel ? 230 : 180, k.personne + 0.3, page(tel ? 220 : 260, 120) + T(0, -16, 'la page', { s: 26, f: ENCRE, p: serif }) + R(-80, 6, 160, 7, '#a58a68') + R(-80, 28, 120, 7, '#a58a68'), 'pop'))
        + acte(b3, null, IN(W / 2, tel ? 100 : 96, k.methode, plaque('La méthode', 28), 'pop', { z: k.trou - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.trou - 0.2, plaque('Tu as trouvé le trou', 30), 'stamp')
          + IN(W / 2, tel ? 150 : 150, k.nom - 0.3, mot(tel ? 'qui ? qu’exige-t-elle ?' : 'qui était là ? qu’exige-t-elle ?  et la réponse de la page ?', tel ? 22 : 24, CREME, { clair: true, max: W - 20 }), 'fade', { z: k.trou - 0.4 })
          + rows.map(([qui_, ex, bon], i) => { const y = ry(i), a = [k.nom, k.nom + 0.5, k.nom + 1][i]; return IN(W / 2, y, a - 0.1, page(rw, tel ? 104 : 70) + T(-rw / 2 + 24, tel ? -8 : 10, qui_, { s: 27, f: ENCRE, w: 900, a: 'start', p: serif }), 'gauche')
              + IN(tel ? W / 2 - rw / 2 + 24 : W / 2 - 110, y + (tel ? 30 : 9), k.exige - 0.2 + i * 0.35, T(0, 0, ex, { s: 24, f: bon ? BL : RG, a: 'start', p: serif }), 'fade')
              + (bon ? IN(W / 2 + rw / 2 - 40, y, k.cherche + 0.3 + i * 0.5, ok(24), 'stamp') : IN(W / 2 + rw / 2 - (tel ? 56 : 90), y, k.reponse - 0.1, EL(0, 0, tel ? 46 : 68, 28, '#05120d', 'stroke="#7a5a30" stroke-width="5" stroke-dasharray="9 5"') + T(0, 9, '?', { s: 28, f: RGC, w: 900 }), 'pop')); }).join('')
          + IN(tel ? 240 : 480, tel ? 590 : 452, k.reponse + 0.3, carte(tel ? 'pas de réponse' : 'la juriste : aucune réponse dans la page', 23, { f: RG }), 'rise')),
      tick(t, $) { const l = $('loupe'); if (l) { const p = cl((t - k.personne) / 3); pose($, 'loupe', lerp(tel ? 150 : 350, tel ? 300 : 540, Math.sin(p * Math.PI * 1.5) * 0.5 + 0.5), (tel ? 240 : 190) + Math.sin(p * 9) * 18); l.style.opacity = t > k.personne && t < b3 ? 1 : 0; } },
    };
  };

  /* 5. Trois encres, trois lignes. */
  plans['Trois encres'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.trois - 0.4, b3 = k.honte - 0.4;
    const enc = [[k.verte, '#2f9b6f', VE, 'IMPOSÉ'], [k.bleue, '#3f74d8', BL, 'MESURÉ'], [k.rouge, '#d8405a', RG, 'SUPPOSÉ']];
    const pw = tel ? 448 : 700, ly = (i) => (tel ? 210 + i * 138 : 186 + i * 104), px = tel ? 240 : 550;
    const lignes = [[[k.refuse, 'l’outil refuse au-dessus de 100 €'], [k.code, 'le code le garantit']], [[k.deux, '200 mails piégés, 4 ont marché'], [k.date, 'mesuré le 11 janvier']], [[k.pense, 'les clients poseront les mêmes'], [k.pense + 0.8, 'questions que pendant l’essai']]];
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.ecrit - 0.2, plaque('Albert écrit dans la page', 26), 'pop')
          + IN(W / 2, tel ? 260 : 220, t0 + 0.4, page(tel ? 430 : 600, 190, { c: '#b0386a' }), 'rise') + IN(W / 2, tel ? 240 : 206, k.ignore - 0.3, mot(tel ? '« Claude ignore les pièges|cachés dans les mails »' : '« Claude ignore les pièges|cachés dans les mails »', tel ? 27 : 36, ENCRE, { max: tel ? 380 : 540 }), 'gauche')
          + qui(tel ? 240 : 480, sol, tel ? 180 : 160, t0 + 0.2, 'albert') + IN(tel ? 120 : 260, tel ? 420 : 400, k.vrai - 0.2, plaque('C’est vrai ?', 30), 'stamp') + IN(tel ? 360 : 700, tel ? 420 : 400, k.espere - 0.2, plaque('Il l’espère ?', 30), 'stamp'))
        + acte(b2, b3, IN(W / 2, tel ? 96 : 92, k.trois, plaque('Trois encres', 30), 'pop')
          + enc.map(([a, c, cf, nom], i) => { const x = tel ? 60 : 110, y = ly(i) + 34; return IN(x, y, k.trois + 0.1 + i * 0.25, K(0, 0, tel ? 0.9 : 1.1, encrier(c)), 'drop') + IN(px + (tel ? 0 : 0), ly(i) + (tel ? 0 : 0), a - 0.2, `<g>${tel ? G(30, 0, page(pw - 90, 124)) : page(pw, 90)}</g>`, 'droite')
              + IN(tel ? 160 : 260, ly(i) + (tel ? -30 : 9), a, T(0, 0, nom, { s: 28, f: cf, w: 900, p: serif }), 'stamp')
              + lignes[i].map(([quand, txt], j) => IN(tel ? 125 : 356, ly(i) + (tel ? 10 + j * 30 : -8 + j * 30), quand - 0.1, T(0, 0, txt, { s: tel ? 21 : 24, f: cf, a: 'start', p: serif, max: tel ? 330 : 530 }), 'gauche')).join(''); }).join(''))
        + acte(b3, null, IN(W / 2, tel ? 100 : 96, k.honte, plaque('Le rouge n’est pas une honte', tel ? 23 : 28, { fond: U('page'), f: RG }), 'pop', { z: k.grave - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.grave - 0.1, plaque('Le grave : écrire en vert du rouge', tel ? 21 : 28), 'stamp')
          + IN(W / 2, tel ? 320 : 280, k.honte - 0.2, page(tel ? 430 : 600, 200), 'rise') + IN(W / 2, tel ? 290 : 250, k.honte + 0.4, mot('« on pense que… »', 36, RG), 'fade', { z: k.vert - 0.1 }) + IN(W / 2, tel ? 340 : 310, k.honte + 0.6, mot('supposé, et c’est dit', 27, ENCRE), 'fade', { z: k.grave - 0.2 })
          + IN(W / 2, tel ? 290 : 250, k.vert, mot(tel ? '« les clients poseront|les mêmes questions »' : '« les clients poseront les mêmes questions »', tel ? 27 : 30, VE, { max: tel ? 390 : 540 }), 'gauche') + IN(W / 2, tel ? 380 : 330, k.vert + 0.6, mot('écrit en vert, sans preuve', 24, ENCRE), 'fade')
          + IN(tel ? 240 : 480, tel ? 500 : 420, k.vert + 0.9, ko(tel ? 46 : 42), 'stamp') + IN(tel ? 100 : 180, sol, k.honte, encrier('#2f9b6f'), 'rise') + IN(tel ? 380 : 780, sol, k.honte + 0.3, encrier('#d8405a'), 'rise')),
    };
  };

  /* 6. La balance : « un peu moins bon » ne pèse rien, les chiffres si. */
  plans['Les deux côtés du prix'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cy = tel ? 290 : 210, lx = tel ? 132 : 250;
    const pied = F(`M-16 0H16L30 ${sol - cy - 20}H-30Z`, U('laiton'), ct(3)) + R(-80, sol - cy - 24, 160, 24, U('chene'), `rx="8" ${ct(3)}`);
    const plateau = L('M0 0L-70 100M0 0L70 100', '#ffd98a', 3) + F('M-96 100H96Q82 128 0 128T-96 100Z', U('laiton'), ct(3));
    const pieces = many(12, (i) => G((i % 5) * 26 - 52 + Math.floor(i / 5) * 13, -Math.floor(i / 5) * 20, piece(18)));
    const piles = many(10, (i) => G((i % 5) * 32 - 64, -Math.floor(i / 5) * 30, R(-14, -11, 28, 22, U('page'), `rx="3" ${ct(2)}`) + L('M-14-9L0 2 14-9', ENCRE, 2)));
    return {
      html: IN(W / 2, tel ? 100 : 96, k.premiere - 0.2, plaque('Première version', 27), 'pop', { z: k.seconde - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.seconde - 0.1, plaque('Seconde version', 27), 'pop', { z: k.choisir - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.choisir - 0.1, plaque('Là, on peut choisir', 27, { fond: U('vert') }), 'stamp', { z: k.compromis - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.compromis - 0.1, plaque('Compromis', 36), 'stamp')
        + IN(W / 2, cy, t0 + 0.2, pied, 'rise') + IN(W / 2, cy, t0 + 0.5, `<g data-id="fleau">${L(`M${-lx} 0H${lx}`, INK, 20)}${L(`M${-lx} 0H${lx}`, '#d29a38', 13)}</g>` + C(0, 0, 18, U('laiton'), ct(3)), 'pop')
        + `<g data-id="g">${plateau}${IN(0, 94, k.finance - 0.2, pieces, 'drop')}</g>` + `<g data-id="d">${plateau}${IN(0, 88, k.support - 0.1, piles, 'drop')}</g>`
        + IN(W / 2, tel ? 174 : 164, k.moins - 0.4, carte(tel ? '« moins cher, mais|un peu moins bon »' : '« moins cher, mais un peu moins bon »', 26), 'drop', { z: k.seconde - 0.3 }) + IN(W / 2, tel ? 520 : 404, k.decide - 0.1, carte('On décide quoi ?', 30, { f: RG }), 'stamp', { z: k.seconde - 0.3 })
        + IN(tel ? 118 : 190, tel ? 524 : 422, k.finance, carte('la finance|+ 600 € par mois', tel ? 22 : 24, { f: VE, l: tel ? 220 : 260 }), 'gauche')
        + IN(tel ? 362 : 770, tel ? 524 : 422, k.support + 0.4, carte('le support|+ 200 réponses', tel ? 22 : 24, { f: RG, l: tel ? 220 : 260 }), 'droite', { z: k.heures - 0.2 })
        + IN(tel ? 362 : 770, tel ? 524 : 422, k.heures - 0.1, carte('le support|33 heures', tel ? 22 : 24, { f: RG, l: tel ? 220 : 260 }), 'stamp')
        + IN(W / 2, tel ? 606 : 450, k.contre, carte('600 € contre 33 h', tel ? 25 : 24), 'rise', { z: k.compromis - 0.3 }) + IN(W / 2, tel ? 170 : 152, k.belle - 0.3, carte(tel ? 'plus si belle…' : 'l’affaire n’est plus si belle', 24), 'pop', { z: k.compromis - 0.3 })
        + IN(W / 2, tel ? 170 : 166, k.compromis + 0.3, mot(tel ? 'deux côtés,' : 'deux côtés, deux noms, un chiffre', tel ? 27 : 30, CREME, { clair: true }), 'rise') + (tel ? IN(W / 2, 206, k.nom, mot('deux noms, un chiffre', 27, CREME, { clair: true }), 'rise') : '')
        + IN(W / 2, tel ? 606 : 490, k.autre - 0.6, carte('un seul ? cherche l’autre', 24, { f: VI }), 'rise'),
      tick(t, $) {
        const a = 9 * pr(t, k.finance, 0.8, E.back) * -1 + 13 * pr(t, k.support, 0.8, E.back) + Math.sin(t * 1.7) * (t < k.finance ? 2.5 : 0.8);
        const f = $('fleau'); if (f) f.setAttribute('transform', `rotate(${n(a)})`);
        const r = (a * Math.PI) / 180;
        for (const [id, s] of [['g', -1], ['d', 1]]) pose($, id, W / 2 + s * lx * Math.cos(r), cy + s * lx * Math.sin(r), ` scale(${tel ? 0.9 : 1})`);
        for (const id of ['g', 'd']) op($, id, pr(t, t0 + 0.5, 0.5));
      },
    };
  };

  /* 7. Le prix payé aujourd'hui, le danger peut-être ; la bonne phrase signée. */
  plans['Le prix et le danger'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.reste - 0.4, b3 = k.plutot - 0.4;
    const recu = F('M-70-96H70V96L52 84 35 96 17 84 0 96-17 84-35 96-52 84-70 96Z', U('page'), ct(3)) + T(0, -54, 'REÇU', { s: 28, f: ENCRE, p: serif }) + L('M-46-30h92M-46-8h70', '#8a6a4a', 5) + G(0, 38, piece(28));
    const nuage = F('M-66 20C-90 20-86-22-54-22C-50-56 0-62 14-34C32-58 74-46 66-16C94-18 96 22 68 22Z', '#5a5c86', ct(3.5)) + AMB('flick', 0.85, 0.7, F('M-8 22L-24 58H-8L-18 88 22 44H4L16 22Z', OR, ct(2.5))) + T(0, 4, '?', { s: 44, f: '#fff', w: 900 });
    const bouclier = F('M0-96L88-64V0Q82 70 0 108Q-82 70-88 0V-64Z', U('cuirv'), ct(4)) + F('M0-72L62-48V0Q58 48 0 78Q-58 48-62 0V-48Z', 'none', 'stroke="#ffd36b" stroke-width="5"') + T(0, 10, 'protections', { s: 24, f: CREME, max: 110 });
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.confonds - 0.2, plaque(tel ? 'Le prix n’est pas|le danger' : 'Ne confonds pas le prix avec le danger', 26), 'pop')
          + IN(tel ? 125 : 260, tel ? 320 : 280, k.prix - 0.3, recu, 'drop') + IN(tel ? 125 : 260, tel ? 468 : 418, k.sur - 0.4, carte('le prix|certain', tel ? 26 : 28, { f: BL }), 'rise') + IN(tel ? 190 : 340, tel ? 250 : 210, k.sur, sceau(tel ? 36 : 38, 'payé', 22), 'stamp')
          + IN(tel ? 355 : 700, tel ? 300 : 260, k.danger - 0.3, AMB('bob', 8, 3, nuage), 'droite') + IN(tel ? 355 : 700, tel ? 468 : 418, k.danger, carte('le danger|peut-être', tel ? 26 : 28, { f: RG }), 'rise'))
        + acte(b2, b3, IN(W / 2, tel ? 100 : 96, k.residuel - 0.2, plaque('Risque résiduel', 36), 'stamp')
          + IN(W / 2, tel ? 306 : 288, k.reste - 0.2, K(0, 0, tel ? 1 : 1.05, bouclier), 'pop')
          + `<g data-id="goutte">${F('M0-18Q16 4 12 12A13 13 0 0 1-12 12Q-16 4 0-18Z', RGC, ct(2.5))}</g>`
          + IN(W / 2, tel ? 160 : 160, k.residuel + 0.3, mot('ce qui reste possible malgré tout', tel ? 22 : 26, CREME, { clair: true }), 'fade', { z: k.aucun - 0.2 })
          + IN(tel ? 126 : 210, tel ? 500 : 250, k.aucun - 0.1, carte('« aucun risque »', 22, { l: tel ? 226 : 260 }), 'gauche') + IN(tel ? 126 : 210, tel ? 556 : 316, k.croit - 0.2, carte('personne n’y croit', 20, { f: RG, l: tel ? 226 : 240 }), 'pop')
          + IN(tel ? 358 : 740, tel ? 500 : 250, k.tromper - 0.5, carte(tel ? '« il peut|se tromper »' : '« Claude peut se tromper »', 23), 'droite') + IN(tel ? 358 : 740, tel ? (570) : 316, k.personne - 0.2, carte('ça n’aide personne', 20, { f: RG }), 'pop'))
        + acte(b3, null, IN(W / 2, tel ? 96 : 92, k.plutot, plaque('Écris plutôt', 30, { fond: U('vert') }), 'pop')
          + IN(W / 2, tel ? 300 : 282, k.plutot + 0.2, page(tel ? 440 : 620, tel ? 320 : 300, { c: '#b0386a' }), 'rise')
          + IN(W / 2, tel ? 188 : 188, k.fausse - 0.2, mot(tel ? 'une réponse fausse peut|partir chez un client' : 'une réponse fausse peut partir chez un client', tel ? 28 : 28, ENCRE, { max: tel ? 370 : 540 }), 'gauche')
          + IN(W / 2, tel ? 290 : 258, k.relit - 0.1, mot(tel ? 'on la cherche : 200 échanges|relus par semaine' : 'pour la voir : 200 échanges relus par semaine', tel ? 24 : 24, BL, { max: tel ? 370 : 540 }), 'gauche')
          + IN(W / 2, tel ? 380 : 320, k.chef - 0.1, mot('accepté par : le chef du support', tel ? 24 : 26, RG, { max: tel ? 370 : 540 }), 'gauche')
          + DRAW(tel ? 'M150 428q30-30 50-6t50-6q14-22 30 2t56-12' : 'M370 392q30-30 50-6t50-6q14-22 30 2t56-12', VI, 5, k.nom - 0.3, 0.9)
          + IN(tel ? 404 : 730, tel ? 420 : 386, k.nom + 0.2, sceau(36), 'stamp') + IN(tel ? 240 : 860, sol, k.chef - 0.3, perso('employe', tel ? 170 : 190), 'rise')),
      tick(t, $) { const p = ((t - k.reste) % 1.8) / 1.8; pose($, 'goutte', W / 2 + 24, (tel ? 400 : 384) + p * p * 80); op($, 'goutte', t > k.reste + 0.6 ? 1 - p * p * p : 0); },
    };
  };

  /* 8. La girouette, les quatre signaux et leurs guetteurs, puis l'outil qu'on entretient pour rien. */
  plans['Quand rouvrir la page'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.retraite - 0.5, b3 = k.faute - 0.6;
    const gx = tel ? 240 : 480;
    const signaux = [[k.retraite, 'le modèle est retiré', 'l’équipe technique, chaque mois'], [k.moins, 'un moins cher devient aussi bon', 'la finance, à chaque sortie'], [k.note, 'la note passe sous 90', 'le support, chaque semaine'], [k.loi, 'la loi change', 'la juriste']];
    const rw = tel ? 448 : 760, ry = (i) => (tel ? 196 + i * 112 : 178 + i * 80);
    const gizmo = R(-70, -90, 140, 90, U('chene'), `rx="10" ${ct(3.5)}`) + R(-52, -74, 104, 40, '#0b2019', `rx="5" ${ct(2.5)}`) + T(0, -47, 'mon outil', { s: 20, f: VEC, max: 100 }) + [-40, 0, 40].map((x, i) => C(x, -18, 9, [RG, OR, '#2f9b6f'][i], ct(2))).join('') + L('M-40-90V-118M40-90V-108', ENCRE, 5) + C(-40, -122, 8, RG, ct(2));
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.cap - 0.2, plaque('Le cap était bon ce jour-là', tel ? 23 : 28), 'pop', { z: k.vent - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.vent - 0.1, plaque('Mais le vent tourne', 30), 'stamp', { z: k.rouvrir - 0.6 }) + IN(W / 2, tel ? 100 : 96, k.rouvrir - 0.5, plaque(tel ? 'La page dit|quand la rouvrir' : 'Une bonne page dit quand la rouvrir', 26), 'stamp')
          + IN(gx, sol, t0 + 0.2, L('M0 0V-220', INK, 16) + L('M0 0V-220', '#cf962f', 9) + L('M-70-150H70M0-180V-120', '#cf962f', 6) + T(-92, -142, 'O', { s: 24, f: CREME }) + T(92, -142, 'E', { s: 24, f: CREME }) + `<g transform="translate(0 -236)"><g data-id="coq">${F('M-100-8H40V-30L104 0 40 30V8H-100L-122 30V-30Z', U('laiton'), ct(3.5))}</g></g>` + C(0, -236, 12, U('laiton'), ct(3)) + T(0, -268, 'N', { s: 24, f: CREME }), 'rise')
          + many(6, (i) => AMB('drift', 60 + i * 7, 260, L(`M${(tel ? 40 : 110) + i * (tel ? 50 : 130)} ${200 + (i % 3) * 90}q30-14 60 0t60 0`, '#d8f4e8', 5, 'opacity=".4"'), i * 0.31)))
        + acte(b2, b3, IN(W / 2, tel ? 96 : 92, k.retraite - 0.4, plaque('Les signes pour rouvrir', 27), 'pop', { z: k.cote - 0.2 }) + IN(W / 2, tel ? 96 : 92, k.cote - 0.1, plaque('À chaque signe : un nom, un rythme', tel ? 21 : 27), 'stamp', { z: k.regarde - 0.3 }) + IN(W / 2, tel ? 96 : 92, k.regarde - 0.2, plaque(tel ? 'Sans guetteur,|rien ne rouvre' : 'Un signal que personne ne regarde ne rouvre rien', 25), 'stamp')
          + signaux.map(([a, s_, g], i) => { const y = ry(i); return IN(W / 2, y, a - 0.25, page(rw, tel ? 100 : 68) + G(-rw / 2 + 34, 0, F('M-14-16L18-16 8-4 18 8-14 8Z', [RG, '#b07c14', VI, BL][i], ct(2)) + L('M-14-18V20', ENCRE, 4)) + T(-rw / 2 + 62, tel ? -10 : 9, s_, { s: tel ? 24 : 25, f: ENCRE, w: 900, a: 'start', p: serif, max: tel ? 350 : 330 }), 'droite') + IN(tel ? W / 2 - rw / 2 + 62 : W / 2 + 40, y + (tel ? 28 : 9), k.cote + i * 0.3, T(0, 0, g, { s: tel ? 21 : 23, f: BL, a: 'start', p: serif, max: tel ? 360 : 320 }), 'gauche'); }).join(''))
        + acte(b3, null, IN(W / 2, tel ? 100 : 96, k.faute, plaque('Les choix faits faute de mieux', tel ? 23 : 28), 'pop', { z: k.sans - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.sans - 0.1, plaque('Sans date dans la page…', 28), 'stamp')
          + qui(tel ? 100 : 190, sol, tel ? 180 : 230, k.faute - 0.3, 'albert', 'gauche') + IN(tel ? 280 : 420, sol, k.outil - 0.2, `<g data-id="giz">${gizmo}</g>`, 'rise')
          + IN(tel ? 130 : 420, tel ? 250 : 230, k.plateforme - 0.2, carte('la plateforme|ne l’avait pas', 23), 'pop', { z: k.sans - 0.2 })
          + IN(tel ? 370 : 730, tel ? 280 : 250, k.mars - 0.4, calendrier('peut-être', 'mars', VI), 'drop')
          + IN(tel ? 240 : 730, tel ? 420 : 390, k.annees - 0.3, carte(tel ? 'entretenu des années' : 'entretenu pendant des années', 23), 'rise') + IN(tel ? 364 : 800, tel ? 520 : 446, k.rien - 0.2, carte('pour rien', 34, { f: RG }), 'stamp')
          + `<g data-id="toile" opacity="0">${(() => { const x = tel ? 280 : 420, y = sol - 90; return L(`M${x - 74} ${y - 4}L${x - 20} ${y + 40}M${x - 74} ${y + 30}Q${x - 50} ${y + 20} ${x - 48} ${y - 4}M${x - 74} ${y + 58}Q${x - 26} ${y + 38} ${x - 20} ${y - 4}M${x - 74} ${y - 4}H${x - 6}M${x - 74} ${y - 4}V${y + 66}`, '#e8f4ee', 2.5); })()}</g>`),
      tick(t, $) {
        const c = $('coq'); if (c) c.setAttribute('transform', `scale(${n(Math.cos(Math.PI * pr(t, k.vent - 0.2, 1.4, E.back)) )} 1) rotate(${n(Math.sin(t * 3) * 3)})`);
        op($, 'toile', pr(t, k.annees - 0.3, 2.5));
      },
    };
  };

  /* 9. À toi : trois corrections, une seule règle le problème. */
  plans['À toi'] = ({ k, blocs, t0, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, t1 = k.dit - 0.4, fin = k.mot - 0.3;
    const ry = (i) => (tel ? 330 + i * 108 : 284 + i * 76), rw = tel ? 448 : 640;
    const choix = (it, i) => IN(W / 2, ry(i), it.a, page(rw, tel ? 88 : 66) + C(-rw / 2 + 40, 0, 22, U('laiton'), ct(3)) + T(-rw / 2 + 40, 9, String(i + 1), { s: 26, f: INK, w: 900 }) + T(16, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 22 : 27, f: ENCRE, max: rw - 150, p: serif }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 34, ry(i), it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 34, ry(i), it.mal + (i ? 0.4 : 0.2), ko(24), 'stamp') : '');
    return {
      html: acte(0, t1, IN(W / 2, tel ? 300 : 240, t0 + 0.2, plaque('À toi !', 60), 'stamp') + qui(tel ? 240 : 480, sol, tel ? 160 : 160, t0 + 0.4, 'albert'))
        + acte(t1, fin, IN(W / 2, tel ? 140 : 130, k.dit - 0.2, page(tel ? 440 : 660, 132, { c: '#b0386a' }), 'drop') + IN(W / 2, tel ? 112 : 112, k.dit, mot('« le modèle le moins cher,', tel ? 25 : 30, ENCRE), 'fade') + IN(W / 2, tel ? 146 : 146, k.moins - 0.2, mot('un peu moins bon,', tel ? 25 : 30, ENCRE), 'fade')
          + IN(W / 2, 180, k.risque - 0.2, mot('aucun risque »', tel ? 25 : 30, RG), 'fade') + IN(W / 2, tel ? 246 : 230, k.corriges, plaque('Que corriges-tu d’abord ?', 22), 'pop') + items.map(choix).join('')
          + IN(W / 2, tel ? 636 : 510, k.cote - 0.2, carte('un seul côté : impossible de juger', tel ? 21 : 22, { f: RG }), 'rise'))
        + acte(fin, null, IN(W / 2, tel ? 110 : 96, k.mot - 0.1, plaque('Et les deux autres ?', 28), 'pop')
          + IN(tel ? 240 : 260, tel ? 250 : 270, k.mot, page(tel ? 400 : 400, tel ? 190 : 240) + T(0, -40, 'un peu moins bon', { s: 30, f: ENCRE, p: serif }) + L('M-130-48H130', RG, 5) + T(0, 20, 'très correct', { s: 36, f: VI, w: 900, p: serif }) + T(0, 66, 'le mot change, pas le problème', { s: 22, f: RG, max: 360 }), 'gauche')
          + IN(tel ? 240 : 710, tel ? 490 : 270, k.schema - 0.2, page(tel ? 400 : 390, tel ? 200 : 240) + [[-100, -60], [40, -60], [-30, 0]].map(([x, y]) => R(x, y, 74, 34, 'none', `rx="6" stroke="${BL}" stroke-width="4"`)).join('') + L('M-26-43H40M-63-26L-20 0M77-26L40 0', BL, 4) + T(0, 72, 'joli schéma : qui paie ?', { s: 23, f: RG, max: 360 }), 'droite')),
    };
  };

  /* 10. Un an plus tard : la page répond ; la règle en trois lignes. */
  plans['À retenir'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.test - 0.4, b3 = k.retiens - 0.4;
    const regles = [[k.pourquoi, 'Écris pourquoi', BL], [k.coute, 'ce que ça coûte, et à qui', RG], [k.avis, 'ce qui te ferait changer d’avis', VE]];
    const bx = tel ? 130 : 330, x2 = tel ? 340 : 610, base = tel ? 540 : 420, hh = (v) => (v / 100) * (tel ? 260 : 220);
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.an - 0.2, plaque('Un an plus tard', 30), 'pop', { z: k.sort - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.sort - 0.1, plaque(tel ? 'Nouveau modèle :|deux fois moins cher' : 'Un nouveau modèle, deux fois moins cher', 26), 'stamp', { z: k.ouvre - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.ouvre - 0.1, plaque('Virginie ouvre la page', 28), 'pop')
          + IN(tel ? 290 : 580, tel ? 320 : 286, t0 + 0.5, page(tel ? 340 : 520, tel ? 330 : 280, { c: '#b0386a' }), 'rise') + qui(tel ? 80 : 150, sol, tel ? 180 : 240, t0 + 0.3, 'virginie', 'gauche')
          + IN(tel ? 400 : 900, sol, k.sort - 0.4, perso('robot', tel ? 110 : 150) + G(0, tel ? -130 : -170, plaque('€ ÷ 2', 21)), 'droite')
          + IN(tel ? 298 : 590, tel ? 214 : 196, k.ouvre + 0.3, mot('la raison', 30, '#8a5a2a'), 'fade') + IN(tel ? 298 : 590, tel ? 270 : 254, k.raison - 0.1, mot('les allergies', tel ? 36 : 44, ENCRE), 'stamp')
          + IN(tel ? 298 : 590, tel ? 340 : 320, k.raison + 0.8, mot(tel ? '98 bonnes sur 100' : '98 bonnes réponses sur 100', tel ? 27 : 34, RG, { max: tel ? 300 : 470 }), 'gauche') + IN(tel ? 298 : 590, tel ? 390 : 370, k.minimum - 0.2, mot('au minimum', 28, RG), 'fade'))
        + acte(b2, b3, IN(W / 2, tel ? 100 : 96, k.test, plaque('Le nouveau passe le test', tel ? 23 : 28), 'pop', { z: k.changent - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.changent - 0.1, plaque('Ils changent', 32, { fond: U('vert') }), 'stamp')
          + IN(bx, base, k.test, R(-46, -hh(98), 92, hh(98), U('laiton'), `rx="8" ${ct(3)}`) + T(0, -hh(98) - 14, '98', { s: 40, f: OR, w: 900 }), 'leve') + IN(bx, base + 30, k.test, mot('exigé', 26, CREME, { clair: true }), 'fade')
          + IN(x2, base, k.neuf - 0.3, R(-46, -hh(99), 92, hh(99), U('vert'), `rx="8" ${ct(3)}`) + T(0, -hh(99) - 14, '99', { s: 48, f: VEC, w: 900 }), 'leve') + IN(x2, base + 30, k.neuf - 0.3, mot('le nouveau', 26, CREME, { clair: true }), 'fade')
          + DRAW(`M${bx - 80} ${base - hh(98)}H${x2 + 80}`, CREME, 3, k.neuf, 0.8, 'opacity=".8"') + IN(tel ? 430 : 730, base - hh(99) - 30, k.neuf + 0.4, ok(30), 'stamp')
          + IN(tel ? 240 : 860, sol, k.dorment - 1, perso('albert', tel ? 110 : 190), 'rise') + IN(tel ? 310 : 900, sol - (tel ? 110 : 210), k.dorment, AMB('bob', 6, 2, T(0, 0, 'z z z', { s: 30, f: BLC, w: 900 })), 'pop'))
        + acte(b3, null, IN(W / 2, tel ? 110 : 96, k.retiens - 0.2, plaque('La règle', 34), 'stamp')
          + IN(W / 2, tel ? 370 : 300, k.retiens, page(tel ? 450 : 700, tel ? 400 : 320, { c: '#b0386a' }), 'rise')
          + regles.map(([a, txt, c], i) => { const y = (tel ? 260 : 212) + i * (tel ? 120 : 88); return IN(tel ? 70 : 190, y - 8, a - 0.2, sceau(tel ? 24 : 28, String(i + 1), tel ? 22 : 20), 'stamp') + IN(tel ? 262 : 500, y, a - 0.1, mot(tel && i ? txt.replace(i === 1 ? ', et ' : ' changer', i === 1 ? ',|et ' : '|changer') : txt, tel ? 28 : 34, c, { max: tel ? 330 : 520 }), 'gauche'); }).join('')
          + IN(tel ? 400 : 780, tel ? 590 : 440, k.avis + 0.5, AMB('sway', 5, 2, plume()), 'droite')),
    };
  };

  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  /* 11. Trois volumes à tirer du rayon, cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, t0, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 110 : 96, t0 + 0.1, plaque('Pour aller plus loin', 34), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 28, h = tel ? 124 : 88; return IN(W / 2, (tel ? 250 : 200) + i * (tel ? 146 : 102), x.a, `<a href="#/m/${x.vers}">${R(-w / 2, -h / 2, w, h, [U('cuir'), U('cuirv'), '#2f5c48'][i], `rx="10" ${ct(3.5)}`)}${R(-w / 2 + 22, -h / 2, 12, h, U('laiton'))}${R(w / 2 - 38, -h / 2, 12, h, U('laiton'))}${T(0, deux ? -30 : -9, x.quoi, { s: 20, f: OR, max: w - 100, p: serif })}${T(0, deux ? -2 : 26, deux ? coupe(x.titre) : x.titre, { s: tel ? 23 : 27, f: CREME, max: w - 100, p: serif })}</a>`, 'droite'); }).join('')
        + IN(tel ? 240 : 480, tel ? 670 : 515, items[2].a + 0.3, encrier(U('cuirv')), 'rise'),
    };
  };

  /* D'un plan à l'autre, on tourne la page. */
  const dessus = ({ W, H }) => ({ html: `<g data-id="tourne" opacity="0">${R(0, -10, W * 1.16, H + 20, U('page'), `${ct(4)}`)}${R(22, 12, W * 1.16 - 44, H - 24, 'none', 'stroke="#b8945c" stroke-width="3"')}${many(Math.floor((H - 120) / 42), (i) => R(70, 70 + i * 42, W * 1.16 - 140 - (i % 3) * 90, 5, '#c8ac7a', 'rx="2" opacity=".6"'))}${F(`M0-10H46Q10 ${H / 2} 46 ${H + 10}H0Z`, '#d8bf8c', ct(3))}${F(`M${W * 1.16}-10h34q-16 ${H / 2} 0 ${H + 20}h-34Z`, '#04100b', 'opacity=".25"')}</g>` });
  function passage({ p, W, avant, cur, $ }) {
    const f = $?.('tourne'); if (!f) return;
    if (!avant || p >= 1) { f.style.opacity = 0; return; }
    f.style.opacity = 1; f.setAttribute('transform', `translate(${n(lerp(W + 10, -W * 1.16 - 40, E.io(p)))} 0)`);
    avant.style.opacity = p < 0.5 ? 1 : 0; cur.style.opacity = p < 0.5 ? 0 : 1;
  }

  FM.films.adr = { defs, fond, dessus, plans, passage, dur: 1 };
})();
