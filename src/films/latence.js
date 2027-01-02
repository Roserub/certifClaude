/* « La latence », film « la salle d'attente » : la grande horloge, les fauteuils de velours, le numéro appelé, le guichet et son tapis de la page.
   On y sert comme au buffet : le premier mot est la première assiette (la tuile bleue du tapis), et tout se chronomètre à l'horloge de laiton. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#la-${id})`;
  const INK = '#1a0b2e', CREME = '#fdf1da', OR = '#e0ac45', ORC = '#ffb347', CY = '#8fe6f0', ROSE = '#ff7b93', JA = '#ffc04d', RG = '#d42f4e', VE = '#2f9e6f', TQ = '#1f8087', VI = '#6a4fb0', BOIS = '#7a3e33';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="la-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="la-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#1e1033', '#3b1d48', '#6a3f58']) + lg('sol', ['#6a3f58', '#2a1730']) + lg('bois', ['#b06a48', '#7a3e33', '#48222c']) + lg('bh', ['#5a2a30', '#b9714c', '#8a4a38', '#3e1c28'], 1, 0)
    + lg('or', ['#fff0bd', '#e0ac45', '#8a5a18'], 1, 1) + lg('fer', ['#6f6790', '#322a4c']) + lg('te', ['#3fa6a0', '#1f6d72', '#103f4c']) + lg('th', ['#6cc8bc', '#23777a']) + lg('vitre', ['#ffeab0', '#ffb95e', '#c86a48'])
    + lg('four', ['#8f9cc0', '#4a5480']) + halo('h-or', '#ffd98a', 0.75) + halo('h-cy', '#52dcec', 0.75) + halo('h-rg', '#ff5470', 0.7) + halo('h-feu', '#ff9a3c', 0.85);
  const SOL = (tel) => (tel ? 636 : 478);

  /* ---------- Les pièces de la salle ---------- */
  /* Un carton crème à liseré de laiton ; « | » passe à la ligne. */
  const carte = (w, h, c = OR, o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#0d0616', `rx="${o.rx ?? 14}" opacity=".4"`) + R(-w / 2, -h / 2, w, h, o.f || CREME, `rx="${o.rx ?? 14}" stroke="${c}" stroke-width="4"`);
  const etiq = (txt, c = OR, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 36, h = li.length * s * 1.2 + s * 0.8; return carte(l, h, c, { rx: Math.min(h / 2, 16), f: o.f }) + T(0, -h / 2 + s * 1.3, txt, { s, f: o.tf || INK, max: l - 20 }); };
  /* L'afficheur du guichet : le terme officiel en grand, chiffres orange sur noir. */
  const affiche = (mot, sous, o = {}) => { const c = o.c || ORC, w = o.l || 420, s = o.s || 40, li = sous ? String(sous).split('|') : [], h = s * 1.15 + li.length * 26 + 34;
    return R(-w / 2 + 5, -h / 2 + 8, w, h, '#0d0616', 'rx="14" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('fer'), `rx="14" ${ct(3.5)}`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, '#140a14', 'rx="8"')
      + [-1, 1].map((k) => C(k * (w / 2 - 5), 0, 3.5, U('or'))).join('') + T(0, -h / 2 + 16 + s * 0.85, mot, { s, f: c, w: 900, max: w - 40 }) + (sous ? T(0, -h / 2 + s * 1.15 + 40, sous, { s: 20, f: '#f4fdff', w: 650, max: w - 36 }) : ''); };
  /* La grande horloge, centrée ; « id » : la grande aiguille ; « fx » le secteur du chronomètre. */
  const horloge = (r, id) => { const pt = (a, k) => `${n(r * k * Math.sin(a * 0.017453))} ${n(-r * k * Math.cos(a * 0.017453))}`;
    return C(7, 11, r, '#0d0616', 'opacity=".45"') + C(0, 0, r, U('or'), 'stroke="#3a1c0c" stroke-width="3"') + C(0, 0, r * 0.92, U('fer')) + C(0, 0, r * 0.84, U('or')) + C(0, 0, r * 0.8, '#fffaf0')
      + many(12, (i) => L(`M${pt(i * 30, i % 3 ? 0.68 : 0.6)}L${pt(i * 30, 0.75)}`, '#1a0f20', i % 3 ? 3 : 6))
      + `<g ${id ? `data-id="${id}"` : ''}>${L(`M0 ${r * 0.14}L0 ${-r * 0.66}`, RG, Math.max(3.5, r * 0.05))}</g>` + L(`M0 0L${pt(305, 0.46)}`, '#1a0f20', r * 0.07) + C(0, 0, r * 0.08, U('or'), 'stroke="#3a1c0c" stroke-width="2"'); };
  const tourne = ($, id, deg) => { const a = $(id); if (a) a.setAttribute('transform', `rotate(${n(deg % 360)})`); };
  /* Un fauteuil de velours, pieds au sol en (0,0). */
  const fauteuil = () => EL(4, -2, 68, 9, '#0d0616', 'opacity=".5"') + [-46, 46].map((x) => F(`M${x - 8}-34h16l-4 34h-8Z`, U('bois'), ct(2))).join('') + F('M-46-96V-186Q-46-222 0-222T46-186V-96Z', U('te'), ct(3)) + L('M-36-188Q-34-210 0-211T36-188', '#8fe0d8', 3, 'opacity=".6"')
    + R(-44, -108, 88, 36, U('th'), `rx="14" ${ct(3)}`) + R(-48, -76, 96, 46, U('te'), `rx="8" ${ct(3)}`) + [-1, 1].map((k) => R(k * 50 - 12, -124, 24, 92, U('te'), `rx="11" ${ct(3)}`) + R(k * 50 - 16, -134, 32, 26, U('th'), `rx="13" ${ct(3)}`) + C(k * 50, -121, 5, U('or'))).join('') + L('M-46-34H46', OR, 3);
  /* Une tuile du tapis : un morceau de la réponse. */
  const tuile = (c = JA, w = 30, h = 42) => R(-w / 2, -h, w, h, c, `rx="6" ${ct(2.5)}`) + R(-w / 2 + 5, -h + 5, w - 10, 7, '#fff', 'rx="3" opacity=".45"') + R(-w / 2 + 7, -h / 2, w - 14, 4, '#3a1a30', 'opacity=".4"');
  /* Le tapis roulant, son plateau en y = 0. */
  const tapis = (x, y, l, sol) => [x + 26, x + l - 26].map((a) => R(a - 8, y + 20, 16, sol - y - 20, U('fer'), ct(2))).join('') + R(x, y, l, 26, U('fer'), `rx="13" ${ct(3)}`) + R(x + 12, y + 3, l - 24, 4, '#c9bfe8', 'opacity=".7"') + many(Math.floor(l / 38), (i) => C(x + 22 + i * 38, y + 14, 7, U('or'), ct(1.5)));
  /* Une assiette garnie, posée en (0,0). */
  const assiette = (plat = 'soupe', r = 46) => EL(0, 0, r, r * 0.26, '#fffaf0', ct(2.5)) + EL(0, -2, r * 0.68, r * 0.17, '#e8dcc0')
    + (plat === 'soupe' ? EL(0, -6, r * 0.6, r * 0.16, '#5ec8d8', ct(2)) + AMB('bob', 3, 2, L(`M-10-20q8-10 0-20M10-18q8-10 0-20`, '#fff', 3, 'opacity=".7"'))
      : plat === 'dessert' ? F(`M${-r * 0.5}-4L${-r * 0.4}-34H${r * 0.4}L${r * 0.5}-4Z`, ROSE, ct(2.5)) + R(-r * 0.4, -38, r * 0.8, 9, CREME, ct(2)) + C(0, -46, 8, RG, ct(2))
        : F(`M${-r * 0.62}-4q4-30 ${r * 0.62}-30t${r * 0.62} 30Z`, '#d99a4a', ct(2.5)) + C(-12, -22, 6, '#5cae7c') + C(12, -18, 6, RG));
  const cloche = (r = 54) => F(`M${-r} 0Q${-r} ${-r} 0 ${-r}T${r} 0Z`, U('or'), ct(3.5)) + C(0, -r - 7, 9, U('or'), ct(2.5)) + L(`M${-r * 0.65} ${-r * 0.3}Q${-r * 0.55} ${-r * 0.75} ${-r * 0.1} ${-r * 0.82}`, '#fff', 6, 'opacity=".6"');
  /* Le four, posé en (0,0) ; « id » : la chaleur. */
  const four = (id) => EL(0, 2, 108, 9, '#0d0616', 'opacity=".45"') + R(-100, -170, 200, 170, U('four'), `rx="18" ${ct(4)}`) + R(-74, -128, 148, 100, '#1c2446', `rx="12" ${ct(3)}`) + [-52, -14, 24, 62].map((x) => C(x, -150, 7, U('or'), ct(1.5))).join('')
    + `<g ${id ? `data-id="${id}"` : ''} opacity="0">${C(0, -78, 128, U('h-feu'))}${R(-74, -128, 148, 100, '#ff9a3c', `rx="12" ${ct(3)}`)}${F('M-48-36q-6-30 18-52q-2 24 16 26q-6-34 24-56q-6 30 20 46q10 12 4 36Z', '#ffe27a')}</g>` + R(-60, -24, 120, 8, U('or'), `rx="4" ${ct(1.5)}`);
  const chaud = ($, id, v) => { const e = $(id); if (e) e.style.opacity = v; };
  /* Une page écrite, centrée. */
  const page = (w, h, o = {}) => R(-w / 2, -h / 2, w, h, o.f || '#fffaf0', `rx="6" ${ct(2.5)}`) + many(Math.floor((h - 22) / 17), (i) => R(-w / 2 + 11, -h / 2 + 13 + i * 17, w - 22 - (i % 3) * 13, 6, '#c2aa8c', 'rx="3"'));
  /* La borne à tickets, le pied en (0,0). */
  const borne = () => EL(0, 0, 36, 7, '#0d0616', 'opacity=".5"') + R(-27, -14, 54, 14, U('fer'), 'rx="5"') + R(-6, -160, 12, 148, U('or')) + R(-34, -250, 68, 94, '#b33652', `rx="24" ${ct(3)}`) + R(-22, -214, 44, 24, CREME, 'rx="4"') + T(0, -195, 'N°', { s: 19, f: RG, w: 900 }) + R(-22, -178, 44, 7, '#1a0710', 'rx="3"');
  const ticket = (no) => F('M-34-46H34V46L22 38 11 46 0 38-11 46-22 38-34 46Z', CREME, ct(2.5)) + T(0, -14, 'N°', { s: 20, f: '#6a3c6a' }) + T(0, 24, no, { s: 34, f: INK, w: 900 });
  /* Une casserole sur son feu, posée en (0,0) ; « id » : la flamme et la vapeur. */
  const casserole = (c, id) => `<g data-id="${id}" opacity="0">${C(0, 4, 74, U('h-feu'))}${F('M-40 12q4-26 16-6q6-34 24-6q10-30 22 0q14-16 18 12Z', '#ffb347')}${AMB('bob', 5, 1.4, L('M-22-96q12-14 0-28M4-98q12-14 0-28M30-96q12-14 0-28', '#fff', 5, 'opacity=".55"'))}</g>`
    + R(-64, -76, 128, 70, c, `rx="18" ${ct(3.5)}`) + R(-72, -88, 144, 16, U('or'), `rx="8" ${ct(2.5)}`) + L('M-64-52h-24M64-52h24', INK, 11) + R(-46, -60, 10, 40, '#fff', 'rx="4" opacity=".3"') + R(-58, 12, 116, 12, U('fer'), `rx="4" ${ct(2)}`);
  /* Une lampe pendue. */
  const lampe = (x, l) => G(x, 0, AMB('sway', 2, 5, L(`M0 0V${l}`, INK, 4) + C(0, l + 22, 70, U('h-or'), 'opacity=".55"') + F(`M-26 ${l + 20}Q-24 ${l - 4} 0 ${l - 4}T26 ${l + 20}Z`, U('or'), ct(2.5)) + C(0, l + 24, 7, '#fff6d0')));

  /* ================= Le lieu : la salle d'attente ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(91);
    const fenetre = (x, w, y) => { const d = `M${x - w} ${sol - 110}V${y}Q${x - w} ${y - w} ${x} ${y - w}T${x + w} ${y}V${sol - 110}Z`; return F(d, '#17234a') + many(6, () => C(x - w + 10 + h() * (w * 2 - 20), y - w * 0.5 + h() * 130, 1.6, '#dfe6ff', 'opacity=".7"')) + L(d, '#8a5468', 10) + L(`M${x} ${y - w}V${sol - 110}M${x - w} ${y + 40}H${x + w}`, '#8a5468', 5) + R(x - w - 12, sol - 112, w * 2 + 24, 11, '#a4667a', 'rx="4"'); };
    const fen = tel ? fenetre(100, 62, 250) + fenetre(380, 62, 250) : fenetre(130, 68, 200) + fenetre(480, 68, 200) + fenetre(830, 68, 200);
    return { html: R(-10, -10, W + 20, H + 20, U('mur')) + `<g opacity=".65">${fen}</g>` + R(-10, sol - 86, W + 20, 8, '#8a5468', 'opacity=".7"') + many(Math.ceil(W / 74) + 1, (i) => R(i * 74 - 16, sol - 68, 54, 58, '#000', 'rx="5" opacity=".13"'))
      + lampe(tel ? 22 : 34, 60) + lampe(tel ? 458 : 926, 60) + R(-10, sol, W + 20, H - sol + 10, U('sol')) + many(16, (i) => { const x = (i - 8) * (W / 11) + W / 2; return F(`M${x} ${sol}h${W / 24}L${W / 2 + (x + W / 24 - W / 2) * 1.9} ${H + 10}H${W / 2 + (x - W / 2) * 1.9}Z`, '#fff', 'opacity=".05"'); }) + R(-10, sol - 3, W + 20, 6, '#d8965e') };
  }

  const plans = {};

  /* 1. Léon au téléphone, Virginie et son rapport, Albert et son levier. */
  plans['C’est lent'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.jour - 0.3, b3 = k.cache - 0.4;
    const combine = F('M-16-30q-20 10-10 36t30 36l10-14-16-12-8 6q-14-10-16-30l9-4Z', '#b33652', ct(3));
    const s1 = IN(W / 2, tel ? 104 : 100, 0.1, etiq('Au Raclette Palace', OR, 27), 'pop', { z: k.souffler - 0.2 })
      + IN(W / 2, tel ? 112 : 100, k.souffler, etiq(tel ? 'L’assistant doit souffler|la réponse…' : 'L’assistant doit souffler la réponse…', VI, 24), 'pop', { z: k.allo - 0.2 })
      + IN(tel ? 80 : 170, sol, 0.1, perso('leon', tel ? 190 : 230), 'gauche') + IN(tel ? 138 : 250, sol - (tel ? 120 : 140), k.telephone, combine, 'pop')
      + IN(tel ? 400 : 790, sol, 0.4, perso('client', tel ? 180 : 220), 'droite')
      + IN(W / 2, tel ? 300 : 262, 0.8, horloge(tel ? 100 : 118, 'h1'), 'pop')
      + [k.une, k.deux, k.trois].map((a, i) => IN(W / 2 + (i - 1) * (tel ? 74 : 86), tel ? 452 : 430, a - 0.1, C(0, 0, tel ? 32 : 36, U('or'), ct(3)) + T(0, 14, String(i + 1), { s: 40, f: INK, w: 900 }), 'stamp')).join('')
      + IN(tel ? 330 : 730, tel ? 420 : 206, k.allo, etiq(tel ? 'Allô ?' : 'Allô ? Vous êtes là ?', RG, 25), 'pop');
    const s2 = IN(W / 2, tel ? 104 : 100, k.jour, etiq('Le même jour', OR, 28), 'pop', { z: k.rapport - 0.2 })
      + IN(W / 2, tel ? 104 : 100, k.rapport - 0.1, etiq('Le rapport du mois', VI, 28), 'pop', { z: k.quatre - 0.2 })
      + IN(W / 2, tel ? 110 : 104, k.quatre - 0.1, affiche('4 minutes', '', { s: 46, l: 300 }), 'stamp')
      + IN(tel ? 150 : 320, sol, b2, K(0, 0, tel ? 1.15 : 1.25, fauteuil()), 'fade') + IN(tel ? 150 : 320, sol - 20, b2 + 0.1, perso('virginie', tel ? 210 : 240), 'rise')
      + IN(tel ? 370 : 660, tel ? 300 : 280, b2 + 0.2, horloge(tel ? 80 : 120, 'h2'), 'pop')
      + IN(tel ? 360 : 660, sol, k.raclette - 0.5, F('M-66-44H66L50 0H-50Z', U('fer'), ct(3.5)) + R(-74, -58, 148, 16, JA, `rx="6" ${ct(3)}`) + F('M-50-46q6 26 14 0q8 40 20 0q8 22 18 0', JA) + L('M66-52h40', INK, 12) + AMB('bob', 5, 1.8, L('M-24-76q12-14 0-28M12-76q12-14 0-28', '#fff', 5, 'opacity=".6"')), 'rise');
    const manette = R(-70, -70, 140, 70, U('bois'), `rx="12" ${ct(3.5)}`) + `<g transform="translate(0 -62)"><g data-id="man">${L('M0 0V-96', INK, 18)}${L('M0 0V-96', '#d3d8f4', 10)}${C(0, -104, 22, RG, ct(3))}</g></g>` + T(0, -26, 'cache', { s: 26, f: CREME, w: 900 });
    const s3 = IN(tel ? 110 : 230, sol, b3, perso('albert', tel ? 200 : 250), 'gauche', { z: k.quoi - 0.2 }) + IN(tel ? 340 : 480, sol, b3 + 0.2, manette, 'rise', { z: k.quoi - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.cache, etiq('J’active le cache !', TQ, 28), 'pop', { z: k.seul - 0.2 })
      + IN(W / 2, tel ? 170 : 160, k.deuxcas, etiq(tel ? 'Pour les deux ?' : 'Pour les deux, ça devrait le faire', OR, 24), 'pop', { z: k.seul - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.seul - 0.1, etiq('Un seul des deux ira mieux', RG, tel ? 24 : 28), 'stamp', { z: k.quoi - 0.2 })
      + IN(tel ? 130 : 700, tel ? 300 : 300, k.seul + 0.1, etiq('Léon', TQ, 28) + G(0, 56, ok(24)), 'pop', { z: k.quoi - 0.2 }) + IN(tel ? 350 : 850, tel ? 300 : 300, k.seul + 0.5, etiq('Virginie', VI, 28) + G(0, 56, ko(24)), 'pop', { z: k.quoi - 0.2 })
      + IN(W / 2, tel ? 370 : 300, k.quoi - 0.1, horloge(tel ? 130 : 132, 'h3'), 'pop')
      + IN(W / 2, tel ? 130 : 100, k.quoi, affiche(tel ? 'Qu’est-ce qui' : 'Qu’est-ce qui prend du temps ?', tel ? 'prend du temps, au juste ?' : '', { s: tel ? 36 : 34, l: tel ? 420 : 540 }), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        tourne($, 'h1', t < k.une ? t * 30 : Math.floor(Math.max(0, t - k.une)) * 30 + 40); tourne($, 'h2', (t - b2) * 150); tourne($, 'h3', t * 90);
        const m = $('man'); if (m) m.setAttribute('transform', `rotate(${n(lerp(-36, 36, pr(t, k.cache, 0.6, E.back)))})`);
      },
    };
  };

  /* 2. Deux attentes : la première assiette, puis le dessert. */
  plans['L’entrée et le plat'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.entree - 0.3, b3 = k.claude - 0.3, b4 = k.leon - 0.3;
    const ty = tel ? 470 : 380, x1 = tel ? 130 : 330, x2 = tel ? 390 : 840, x0 = tel ? 24 : 70;
    const accol = (a, b, y, c, a_) => DRAW(`M${a} ${y + 12}V${y}H${b}V${y + 12}`, c, 7, a_, 0.7);
    const s1 = IN(W / 2, tel ? 100 : 100, 0.1, etiq('Au restaurant', OR, 28), 'pop', { z: k.deux - 0.2 }) + IN(W / 2, tel ? 100 : 100, k.deux - 0.1, etiq('Deux attentes', RG, 32), 'stamp')
      + tapis(10, ty, W - 20, sol) + IN(x1, ty, 0.3, cloche(tel ? 54 : 68), 'drop', { z: k.avant }) + IN(x2 - (tel ? 0 : 20), ty, 0.6, cloche(tel ? 54 : 68), 'drop', { z: k.dessert - 0.3 }) + IN(x1, ty, k.avant, assiette('soupe', tel ? 60 : 74), 'gauche') + IN(x2 - (tel ? 0 : 20), ty, k.dessert - 0.3, assiette('dessert', tel ? 60 : 74), 'gauche')
      + accol(x0, x1, tel ? 300 : 236, CY, k.avant) + IN((x0 + x1) / 2, tel ? 262 : 196, k.avant + 0.3, etiq(tel ? '1re assiette' : 'la première assiette', TQ, 22), 'pop')
      + accol(x0, x2, tel ? 188 : 152, JA, k.dessert - 0.2) + IN(W / 2, tel ? 164 : 150, k.dessert + 0.4, etiq('le dessert', OR, 22), 'pop')
      + IN(x0, ty, 0.2, horloge(tel ? 22 : 30, 'h0'), 'pop');
    const tx = tel ? 240 : 480;
    const table = R(-110, -96, 220, 16, U('bois'), `rx="6" ${ct(3)}`) + R(-8, -80, 16, 80, U('bois'), ct(2.5)) + R(-56, -8, 112, 10, U('bois'), `rx="4" ${ct(2)}`);
    const s2 = IN(tx, sol, b2, `<g data-id="cli">${perso('client', tel ? 210 : 240)}</g>`, 'fade') + IN(tx, sol, b2, table, 'fade')
      + IN(tx, sol - 96, k.entree + 0.2, assiette('soupe', 56), 'drop', { z: k.rien - 0.2 })
      + IN(tel ? 240 : 190, tel ? 130 : 180, k.entree, affiche('5 min', 'l’entrée arrive', { s: 44, l: 250 }), 'stamp', { z: k.rien - 0.2 })
      + IN(tel ? 240 : 780, tel ? 260 : 180, k.content - 0.1, etiq('Tu es content', VE, 28), 'pop', { z: k.rien - 0.2 })
      + IN(tel ? 240 : 780, tel ? 330 : 260, k.repas, etiq(tel ? 'même si le repas|dure 2 heures' : 'même si le repas dure 2 h', OR, 23), 'pop', { z: k.rien - 0.2 })
      + IN(tel ? 240 : 190, tel ? 130 : 180, k.rien, affiche('1 heure', 'rien n’arrive', { s: 44, l: 250, c: '#ff5a64' }), 'stamp')
      + IN(tel ? 240 : 780, tel ? 270 : 200, k.va, etiq('Tu t’en vas', RG, 32), 'stamp');
    const s3 = IN(W / 2, ty, b3 + 0.2, perso('robot', tel ? 180 : 190), 'rise', { z: k.ttft - 0.6 }) + IN(W / 2, tel ? 140 : 120, k.ttft - 0.2, affiche('Time to first token', 'le temps avant le premier mot', { s: tel ? 36 : 44, l: tel ? 440 : 520, c: CY }), 'stamp')
      + IN(W / 2, tel ? 140 : 110, k.claude, etiq('Pour Claude : la 1re attente', VI, tel ? 22 : 26), 'pop', { z: k.ttft - 0.3 })
      + tapis(10, ty, W - 20, sol) + `<g data-id="mot1">${tuile(CY, tel ? 60 : 76, tel ? 80 : 100)}</g>` + many(tel ? 4 : 7, (i) => `<g data-id="s${i}" opacity="0">${tuile(JA, tel ? 44 : 60, tel ? 62 : 78)}</g>`)
      + IN(tel ? 240 : 250, tel ? 270 : 236, k.ttft, horloge(tel ? 56 : 60, 'h4'), 'pop')
      + IN(tel ? 130 : 250, ty + 66, k.premier, etiq('le 1er mot', TQ, 25), 'rise');
    const s4 = IN(W / 2, tel ? 100 : 100, b4 + 0.1, etiq('Deux attentes différentes', OR, tel ? 25 : 28), 'pop', { z: k.reparations - 0.2 }) + IN(W / 2, tel ? 100 : 100, k.reparations - 0.1, etiq('Pas la même réparation', RG, 30), 'stamp')
      + [[k.leon, 'leon', 'Léon : l’entrée', TQ, 'soupe'], [k.virginie, 'virginie', 'Virginie : tout le repas', VI, null]].map(([a, qui, txt, c, plat], i) => { const x = tel ? 240 : 240 + i * 425, y = tel ? 380 + i * 256 : sol;
        return IN(x - (tel ? 100 : 100), y, a - 0.2, perso(qui, tel ? 180 : 230), 'gauche') + IN(x + (tel ? 100 : 100), y - 40, a, R(-96, 6, 192, 16, U('bois'), `rx="6" ${ct(2.5)}`) + R(-6, 20, 12, 20, U('bois'), ct(2)) + (plat ? G(0, 4, assiette(plat, 60)) : [['soupe', -62], ['plat', 0], ['dessert', 62]].map(([p, dx]) => G(dx, 4, assiette(p, 30))).join('')), 'pop')
          + IN(x + (tel ? 100 : 100), y - (tel ? 150 : 190), a + 0.2, etiq(tel ? txt.replace(/(:)\s/, '$1|') : txt, c, 22), 'drop'); }).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}" data-z="${b4}">${s3}</g><g data-fx="fade" data-a="${b4}">${s4}</g>`,
      tick(t, $) {
        tourne($, 'h0', t * 60);
        const c = $('cli'); if (c) { const u = pr(t, k.va, 1.4, E.in); c.setAttribute('transform', `translate(${n(u * W * 0.6)} ${n(-Math.abs(Math.sin(u * 14)) * 10)})`); }
        tourne($, 'h4', Math.min(Math.max(0, t - b3), k.premier - b3) * 110);
        const m = $('mot1'); if (m) { const u = pr(t, k.premier - 0.5, 0.8, E.out); m.setAttribute('transform', `translate(${n(lerp(W + 60, tel ? 130 : 250, u))} ${ty})`); }
        for (let i = 0; i < (tel ? 4 : 7); i++) { const e = $('s' + i); if (!e) continue; const a = k.premier + 0.25 + i * 0.3, u = pr(t, a, 0.7, E.out); e.setAttribute('transform', `translate(${n(lerp(W + 60, (tel ? 206 : 340) + i * (tel ? 68 : 84), u))} ${ty})`); e.style.opacity = t > a ? 1 : 0; }
      },
    };
  };

  /* 3. Le chronomètre découpe la tâche en trois parts. */
  plans['Quarante-six secondes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), x0 = tel ? 24 : 80, lt = tel ? 432 : 800, by = tel ? 430 : 372, bh = tel ? 90 : 100, u = lt / 46;
    const part = (id, c) => `<g data-id="${id}">${R(0, by, 1, bh, c, `rx="8" ${ct(3.5)}`)}</g>`;
    const leg = (x, y, a, txt, c, z) => IN(x, y, a, etiq(txt, c, tel ? 21 : 23), 'pop', z ? { z } : {});
    const cx = W / 2, cy = tel ? 236 : 210;
    return {
      html: IN(cx, cy, 0.1, horloge(tel ? 86 : 100, 'chr') + R(-12, tel ? -104 : -118, 24, 18, U('or'), `rx="4" ${ct(2.5)}`), 'pop')
        + IN(W / 2, tel ? 100 : 98, k.chrono, etiq('Chronomètre et découpe', OR, tel ? 24 : 28), 'pop', { z: k.albert - 0.2 })
        + part('tout', '#b5a6dc') + part('a', ROSE) + part('b', JA) + part('c', CY)
        + IN(W / 2, by + bh / 2 + 10, k.tache, T(0, 0, 'une tâche : 46 s', { s: 30, f: INK, w: 900 }), 'fade', { z: k.sept - 0.2 })
        + leg(tel ? 90 : x0 + 70, by + bh + 38, k.sept, tel ? 'attente|7 s' : 'attente : 7 s', RG)
        + leg(tel ? 260 : x0 + (7 + 15) * u, by + bh + 38, k.trente, tel ? 'écriture|30 s' : 'écriture : 30 s', OR)
        + leg(tel ? 406 : x0 + (37 + 4.5) * u, by + bh + 38, k.neuf, tel ? 'outils|9 s' : 'outils : 9 s', TQ)
        + many(6, (i) => IN(x0 + (i + 0.5) * (7 * u / 6), by + bh / 2, k.six + i * 0.12, C(0, 0, tel ? 4.5 : 8, '#fff', ct(2)), 'pop', { z: k.cache }))
        + IN(tel ? 70 : 130, by + 4, k.albert - 0.2, perso('albert', tel ? 160 : 210), 'gauche', { z: k.petit - 0.3 })
        + IN(tel ? 386 : 760, tel ? 250 : 190, k.cache, etiq(tel ? 'le cache :|la 1re part' : 'le cache : la 1re part', TQ, tel ? 20 : 24), 'droite', { z: k.gagne - 0.2 })
        + IN(tel ? 386 : 760, tel ? 250 : 190, k.gagne, affiche('− 3 s', 'sur 46', { s: 46, l: tel ? 160 : 220, c: CY }), 'stamp', { z: k.gros - 0.2 })
        + IN(W / 2, tel ? 100 : 98, k.petit, etiq(tel ? 'Le plus petit morceau :|presque rien' : 'Raccourcir le plus petit ne change presque rien', RG, tel ? 22 : 26), 'stamp', { z: k.gros - 0.2 })
        + IN(W / 2, tel ? 110 : 98, k.gros - 0.1, affiche('Regarde le plus gros', '', { s: 32, l: tel ? 420 : 480 }), 'stamp')
        + IN(x0 + (7 + 15) * u, by - (tel ? 52 : 46), k.gros, F('M-26-30H26V0H46L0 40-46 0H-26Z', RG, ct(3.5)), 'drop'),
      tick(t, $) {
        tourne($, 'chr', t < k.tache ? (t - k.chrono) * 40 : 276 * pr(t, k.tache, k.neuf - k.tache + 1, E.lin));
        const pose = (id, a, w, op) => { const g = $(id); if (!g) return; const r = g.firstChild; r.setAttribute('x', n(x0 + a * u)); r.setAttribute('width', n(Math.max(0.1, w * u))); g.style.opacity = w * u < 2 ? 0 : op; };
        const cut = 3 * pr(t, k.gagne - 0.2, 1, E.io);
        pose('tout', 0, 46 * pr(t, k.tache - 0.2, 1, E.io), t < k.sept + 0.6 ? 1 : 0);
        pose('a', 0, (7 - cut) * pr(t, k.sept - 0.2, 0.6), t > k.sept - 0.2 ? 1 : 0);
        pose('b', 7 - cut, 30 * pr(t, k.trente - 0.2, 0.9), t > k.trente - 0.2 ? 1 : 0);
        pose('c', 37 - cut, 9 * pr(t, k.neuf - 0.2, 0.6), t > k.neuf - 0.2 ? 1 : 0);
      },
    };
  };

  /* 4. Le menu relu, puis le four froid. */
  plans['Relire le menu'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.matin - 0.3, b3 = k.vingt - 0.3;
    const npg = 8, yy = tel ? 300 : 280;
    const vitrine = R(-92, -130, 184, 260, U('bois'), `rx="14" ${ct(4)}`) + R(-76, -104, 152, 200, '#123645', `rx="8" ${ct(3)}`) + C(0, 0, 100, U('h-cy'), 'opacity=".55"') + T(0, -112, 'CACHE', { s: 20, f: CREME, w: 900 }) + R(-76, 10, 152, 6, U('or'));
    const s1 = IN(W / 2, tel ? 100 : 100, 0.1, etiq(tel ? 'L’attente avant|le premier mot' : 'Morceau 1 : l’attente avant le premier mot', RG, tel ? 24 : 26), 'pop', { z: k.lit - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.lit - 0.1, etiq('Claude lit tout ce que tu envoies', VI, tel ? 22 : 27), 'pop', { z: k.consignes - 0.2 })
      + IN(tel ? 380 : 770, tel ? 252 : 280, k.cache - 0.5, vitrine, 'fade')
      + IN(tel ? 390 : 560, sol, 0.1, perso('robot', tel ? 180 : 210), 'rise', { z: k.neuves - 0.3 })
      + many(npg, (i) => `<g data-id="p${i}" opacity="0">${page(tel ? 74 : 96, tel ? 100 : 128, { f: i < 4 ? '#d8f4f6' : '#fffaf0' })}</g>`)
      + IN(W / 2, tel ? 100 : 100, k.consignes - 0.1, etiq(tel ? 'Les pages fixes|(tes consignes)' : 'Les pages fixes : tes consignes', TQ, 25), 'pop', { z: k.debut - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.debut - 0.1, etiq('Au début, et en cache', TQ, 29), 'stamp', { z: k.relit - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.relit - 0.1, etiq('Il ne les relit pas', VE, 31), 'stamp', { z: k.neuves - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.neuves - 0.1, etiq('Et moins de pages neuves', OR, 27), 'pop');
    const fx = tel ? 300 : 540;
    const s2 = IN(fx, sol, b2, K(0, 0, tel ? 1.3 : 1.5, four('f1')), 'rise') + IN(tel ? 78 : 200, sol, b2 + 0.2, perso('client', tel ? 180 : 230), 'gauche')
      + IN(W / 2, tel ? 110 : 100, k.matin, etiq('Le matin', OR, 30), 'pop', { z: k.froid - 0.2 }) + IN(W / 2, tel ? 110 : 100, k.froid - 0.1, etiq('Le four est froid', TQ, 30), 'stamp', { z: k.attend - 0.1 })
      + IN(W / 2, tel ? 110 : 100, k.attend, etiq('La première cliente attend', RG, tel ? 25 : 28), 'pop', { z: k.prechauffe - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.prechauffe - 0.1, affiche('Préchauffe', 'une demande vide avant l’ouverture', { s: 38, l: tel ? 420 : 460 }), 'stamp')
      + IN(0, 0, k.vide - 0.2, `<g data-id="vide">${R(-44, -30, 88, 60, CREME, `rx="6" ${ct(3)}`)}${T(0, 8, 'vide', { s: 24, f: INK })}</g>`, 'fade');
    const ox = tel ? 340 : 700;
    const s3 = IN(ox, sol, b3, K(0, 0, tel ? 1 : 1.25, four('f2')), 'fade')
      + many(20, (i) => `<g data-id="t${i}">${R(-23, -16, 46, 32, CREME, `rx="4" ${ct(2.5)}`)}${L('M-14-5h28M-14 5h18', '#8a6a8a', 3)}<g data-id="o${i}" opacity="0">${ok(13)}</g></g>`)
      + IN(W / 2, tel ? 108 : 100, k.vingt - 0.1, etiq('20 demandes à la même seconde', VI, tel ? 22 : 27), 'pop', { z: k.aucune - 0.2 })
      + IN(W / 2, tel ? 108 : 100, k.aucune - 0.1, etiq(tel ? 'Aucune ne trouve|le four chaud' : 'Aucune ne trouve le four chaud', RG, 28), 'stamp', { z: k.une - 0.2 })
      + IN(W / 2, tel ? 108 : 100, k.une - 0.1, etiq('Envoies-en une d’abord'.replace('Envoies', 'Envoie'), TQ, 28), 'pop', { z: k.mot - 0.2 })
      + IN(W / 2, tel ? 108 : 100, k.mot - 0.1, etiq('Attends son premier mot', TQ, 28), 'pop', { z: k.autres - 0.2 })
      + IN(W / 2, tel ? 108 : 100, k.autres - 0.1, etiq('Puis lance les autres', VE, 30), 'stamp')
      + IN(ox, sol - (tel ? 220 : 270), k.mot, G(0, 0, tuile(CY, 44, 58)) , 'drop', { z: k.autres });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        for (let i = 0; i < npg; i++) {
          const e = $('p' + i); if (!e) continue;
          const a = i < 4 ? 0.2 + i * 0.25 : k.lit - 1 + (i - 4) * 0.25, q = pr(t, a, 0.6);
          const gx = (tel ? 66 : 120) + (i % 4) * (tel ? 76 : 100), gy = tel ? (i < 4 ? 260 : 400) : (i < 4 ? 235 : 390);
          let x = lerp(-80, gx, q), y = gy, s = 1, o = q > 0 ? 1 : 0;
          if (i < 4) { const m = pr(t, k.cache - 0.2 + i * 0.15, 0.8, E.io); const vx = (tel ? 380 : 770) - 36 + (i % 2) * 72, vy = (tel ? 252 : 280) - 44 + Math.floor(i / 2) * 106; x = lerp(x, vx, m); y = lerp(y, vy, m); s = lerp(1, tel ? 0.72 : 0.6, m); }
          else if (i > 5) { const m = pr(t, k.neuves, 0.8, E.in); y += m * 260; o *= 1 - m; }
          e.setAttribute('transform', `translate(${n(x)} ${n(y + Math.sin(t * 2 + i) * 2)}) scale(${s.toFixed(3)})`); e.style.opacity = o;
        }
        chaud($, 'f1', pr(t, k.vide + 0.6, 1));
        const v = $('vide'); if (v) { const u = pr(t, k.vide, 0.9, E.io); v.setAttribute('transform', `translate(${n(lerp(tel ? 120 : 200, tel ? 300 : 540, u))} ${n(lerp(tel ? 250 : 220, sol - (tel ? 100 : 118), u))}) scale(${(1 - 0.5 * u).toFixed(3)})`); v.style.opacity = 1 - cl((u - 0.85) * 7); }
        chaud($, 'f2', pr(t, k.mot, 0.6));
        for (let i = 0; i < 20; i++) {
          const e = $('t' + i); if (!e) continue;
          const col = tel ? 4 : 5, gx = (tel ? 45 : 90) + (i % col) * (tel ? 54 : 76), gy = (tel ? 220 : 210) + Math.floor(i / col) * (tel ? 60 : 62);
          const fx = ox + (i % 4) * 14 - 21, fy = sol - 90 + (i % 3) * 12;
          let m = pr(t, k.vingt + 0.4, 0.8, E.in), x = lerp(gx, ox - (tel ? 100 : 160) + (i % 5) * 22, m), y = lerp(gy, sol - 40 - (i % 4) * 34, m);
          const retour = pr(t, k.une - 0.5, 0.7, E.io); x = lerp(x, gx, retour); y = lerp(y, gy, retour);
          const go = i === 0 ? pr(t, k.une, 0.8, E.io) : pr(t, k.autres + (i % 7) * 0.08, 0.8, E.io);
          x = lerp(x, fx, go); y = lerp(y, fy, go);
          e.setAttribute('transform', `translate(${n(x)} ${n(y)})`);
          const o = $('o' + i); if (o) o.style.opacity = go > 0.95 && (i > 0 || t > k.mot) ? 1 : 0;
        }
      },
    };
  };

  /* 5. Demander moins : le rouleau qui raccourcit, la retouche d'un mot. */
  plans['Écrire moins'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.corriger - 0.4;
    const rx = tel ? 160 : 330;
    const rouleau = R(-110, -20, 220, 26, U('or'), `rx="12" ${ct(3)}`) + `<g data-id="rou">${R(-92, 6, 184, tel ? 360 : 268, '#fffaf0', ct(2.5))}${many(tel ? 19 : 14, (i) => R(-74, 22 + i * 18, 148 - (i % 3) * 30, 7, '#c2aa8c', 'rx="3"'))}</g>` + `<g data-id="bas">${R(-104, 0, 208, 18, U('or'), `rx="9" ${ct(3)}`)}</g>`;
    const note = carte(tel ? 190 : 260, 190) + T(0, -52, 'Décision', { s: 30, f: VI, w: 900 }) + R(-90, -36, 180, 8, '#c2aa8c', 'rx="4"') + [0, 1].map((i) => G(0, 4 + i * 44, C(tel ? -72 : -96, 0, 14, TQ, ct(2.5)) + T(tel ? -72 : -96, 7, String(i + 1), { s: 19, f: '#fff' }) + T(tel ? 12 : 10, 8, 'raison', { s: 26, f: INK }))).join('');
    const s1 = IN(W / 2, tel ? 100 : 100, 0.1, etiq('Morceau 2, le plus gros', OR, 27), 'pop', { z: k.ecriture - 0.2 }) + IN(W / 2, tel ? 100 : 100, k.ecriture - 0.1, etiq('L’écriture', RG, 34), 'stamp', { z: k.moins - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.moins - 0.1, etiq('En demander moins', VE, 32), 'stamp')
      + IN(rx, tel ? 170 : 165, 0.2, rouleau, 'fade')
      + IN(tel ? 360 : 690, tel ? 220 : 210, k.note - 0.1, etiq(tel ? '« rédige|une note »' : '« rédige une note »', RG, 25), 'pop', { z: k.decision - 0.4 }) + IN(tel ? 360 : 690, tel ? 220 : 210, k.note + 0.6, ko(26), 'stamp', { z: k.decision - 0.4 })
      + IN(tel ? 368 : 690, tel ? 340 : 300, k.decision - 0.3, `<g data-fx="fade" data-a="0">${K(0, 0, tel ? 1 : 1.1, note)}</g>`, 'droite')
      + IN(tel ? 368 : 690, tel ? 476 : 434, k.raisons, etiq(tel ? 'ta décision,|deux raisons' : 'ta décision, et deux raisons', VE, 23), 'stamp');
    /* Le contrat de dix pages. */
    const cx = tel ? 160 : 260, cy = tel ? 270 : 280;
    const liasse = many(9, (i) => G(cx + (9 - i) * 6, cy - (9 - i) * 5, page(180, 230))) + G(cx, cy, page(180, 230) + `<g data-id="mot">${R(-60, -18, 96, 30, JA, `rx="5" ${ct(2.5)}`)}${T(-12, 4, 'ceci', { s: 22, f: INK, w: 900 })}</g><g data-id="neuf" opacity="0">${R(-60, -18, 96, 30, '#8fe6a8', `rx="5" ${ct(2.5)}`)}${T(-12, 4, 'cela', { s: 22, f: INK, w: 900 })}</g>`);
    const sablier = (h) => R(-42, -h - 12, 84, 12, U('or'), ct(2.5)) + R(-42, 0, 84, 12, U('or'), ct(2.5)) + F(`M-32 ${-h}H32L5 ${-h / 2}L32 0H-32L-5 ${-h / 2}Z`, '#bdf0ff', `fill-opacity=".35" ${ct(3)}`) + F(`M-22-2H22L0 ${-h / 3}Z`, JA);
    const s2 = IN(0, 0, b2, liasse, 'fade') + IN(cx, tel ? 420 : 436, k.contrat, etiq('contrat : 10 pages', VI, 23), 'rise')
      + IN(W / 2, tel ? 100 : 100, k.corriger, etiq('Corriger un mot', VI, 30), 'pop', { z: k.reecrire - 0.2 }) + IN(W / 2, tel ? 100 : 100, k.reecrire - 0.1, etiq('Ne fais pas tout réécrire', RG, 28), 'stamp', { z: k.remplace - 0.2 })
      + IN(W / 2, tel ? 112 : 100, k.remplace - 0.1, affiche(tel ? '« remplace ceci' : '« remplace ceci par cela »', tel ? 'par cela »' : '', { s: 30, l: tel ? 380 : 460 }), 'stamp', { z: k.quarante - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.quarante - 0.1, etiq('40 s deviennent 2 s', VE, 32), 'stamp')
      + IN(tel ? 350 : 600, tel ? 320 : 360, k.programme - 0.1, F('M-60-40H60V40H-60Z', U('fer'), ct(3.5)) + R(-46, -28, 92, 56, '#140a14', 'rx="6"') + T(0, 8, '</>', { s: 28, f: CY }) + G(0, 72, etiq('ton programme', TQ, 21)), 'pop', { z: k.quarante - 0.3 })
      + IN(tel ? 350 : 610, tel ? 440 : 420, k.quarante - 0.1, K(0, 0, 1, sablier(tel ? 180 : 220)) + T(0, 42, '40 s', { s: 30, f: ROSE, w: 900 }), 'leve')
      + IN(tel ? 420 : 800, tel ? 440 : 420, k.quarante + 0.5, sablier(46) + T(0, 42, '2 s', { s: 30, f: '#8fe6a8', w: 900 }), 'leve');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g>` + `<g data-fx="fade" data-a="${b2}">${s2}</g>`,
      tick(t, $) {
        const d = tel ? 360 : 268, q = lerp(0.1, 1, pr(t, 0.3, k.ecriture, E.io)), s = lerp(q, 0.22, pr(t, k.moins, 1.2, E.io));
        const r = $('rou'), b = $('bas'); if (r) r.setAttribute('transform', `translate(0 6) scale(1 ${s.toFixed(3)}) translate(0 -6)`); if (b) b.setAttribute('transform', `translate(0 ${n(6 + d * s - 4)})`);
        const m = t > k.remplace + 0.9; const a = $('mot'), z = $('neuf'); if (a) a.style.opacity = m ? 0 : t > k.corriger ? 1 : 0.5; if (z) z.style.opacity = m ? 1 : 0;
      },
    };
  };

  /* 6. Le serveur qui court renverse les plateaux. */
  plans['Trop vite, plus lent'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.sauf - 0.4, b3 = k.petit - 0.4;
    const plateau = EL(0, 0, 54, 9, U('or'), ct(2.5)) + G(-22, -4, assiette('plat', 22)) + G(24, -4, assiette('dessert', 22));
    const s1 = IN(W / 2, tel ? 104 : 100, 0.1, etiq('Lui demander de moins réfléchir', VI, tel ? 22 : 27), 'pop', { z: k.huit - 0.2 })
      + IN(W / 2, tel ? 104 : 100, k.huit - 0.1, affiche('8 s → 5 s', 'chaque réponse', { s: 44, l: 320, c: CY }), 'stamp', { z: k.gagne - 0.2 }) + IN(W / 2, tel ? 104 : 100, k.gagne - 0.1, etiq('Gagné ?', OR, 40), 'stamp')
      + `<g data-id="court">${perso('employe', tel ? 200 : 240)}<g transform="translate(${tel ? 66 : 80} ${tel ? -130 : -158})">${plateau}</g></g>`
      + IN(tel ? 240 : 480, tel ? 260 : 250, k.reflechir - 0.2, horloge(tel ? 64 : 76, 'h5'), 'pop');
    const rang = (y, titre, nb, c, a, id) => IN(tel ? 240 : 130, tel ? y - 74 : y - 40, a - 0.2, etiq(titre, c, 23), 'gauche') + many(nb, (i) => IN((tel ? 64 : 320) + i * (tel ? 88 : 124), y, a + i * 0.18, EL(0, 0, tel ? 40 : 54, 9, U('or'), ct(2.5)) + G(0, -4, assiette('plat', tel ? 30 : 42)), 'drop'));
    const s2 = IN(W / 2, tel ? 100 : 100, k.sauf, etiq('Il s’y reprend plus souvent', RG, tel ? 24 : 28), 'pop', { z: k.refaire - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.refaire - 0.1, etiq(tel ? 'Presque 1 fois sur 3 :|tout refaire' : 'Presque une fois sur trois : tout refaire', RG, 26), 'stamp', { z: k.compte - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.compte - 0.1, etiq('Compte par tâche réussie', VI, tel ? 25 : 30), 'pop', { z: k.serveur - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.serveur - 0.1, etiq(tel ? 'Le serveur qui court|renverse les plateaux' : 'Le serveur qui court renverse les plateaux', RG, tel ? 24 : 27), 'stamp')
      + rang(tel ? 300 : 260, 'avant : 3 fois', 3, VE, k.trois, 'x') + rang(tel ? 480 : 400, 'pressé : 5 fois', 5, RG, k.cinq, 'y')
      + IN(tel ? 380 : 810, tel ? 304 : 244, k.avant - 0.1, affiche('25 s', '', { s: 40, l: 150, c: '#8fe6a8' }), 'stamp')
      + IN(tel ? 240 : 880, tel ? 560 : 400, k.apres - 0.1, affiche('36 s', '', { s: tel ? 44 : 40, l: 140, c: '#ff5a64' }), 'stamp')
      + IN(0, 0, k.serveur, `<g data-id="chute">${plateau}</g>`, 'fade');
    const bx = (i) => (tel ? [120, 360][i] : [250, 710][i]);
    const bulleG = (w, h) => carte(w, h, INK, { rx: 22 }) + many(Math.floor((h - 20) / 18), (i) => R(-w / 2 + 14, -h / 2 + 14 + i * 18, w - 28 - (i % 3) * 20, 7, '#8a6a8a', 'rx="3"'));
    const s3 = IN(W / 2, tel ? 100 : 100, k.petit, etiq('Un petit modèle, c’est pareil', VI, tel ? 23 : 28), 'pop', { z: k.bavard - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.bavard - 0.1, etiq('S’il parle 3 fois plus…', OR, 28), 'pop', { z: k.fin - 0.2 }) + IN(W / 2, tel ? 100 : 100, k.fin - 0.1, etiq('… il finit après', RG, 32), 'stamp')
      + IN(bx(0), sol, b3 + 0.2, perso('robot', tel ? 190 : 210), 'gauche') + IN(bx(1), sol, b3 + 0.3, perso('robot', tel ? 120 : 130), 'droite')
      + IN(bx(0), tel ? 360 : 225, b3 + 0.5, bulleG(tel ? 190 : 250, tel ? 74 : 74), 'pop')
      + IN(bx(1), tel ? 370 : 218, k.vite, `<g data-id="bav">${bulleG(tel ? 190 : 250, tel ? 74 : 74)}</g>`, 'pop') + IN(bx(1), tel ? 456 : 306, k.vite + 0.2, etiq('petit : plus vite', TQ, 20), 'pop', { z: k.bavard - 0.1 })
      + IN(bx(1) - (tel ? 40 : 190), tel ? 490 : 300, k.bavard, etiq('× 3', RG, 40), 'stamp')
      + IN(bx(0), tel ? 280 : 150, k.fin - 0.2, etiq('fini', VE, 28) + G(70, 0, ok(22)), 'stamp') ;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        const c = $('court'); if (c) { const v = t < k.reflechir ? 90 : 230; const x = (((tel ? 60 : 120) + Math.max(0, t - 0.2) * 40 + Math.max(0, t - k.reflechir) * (v - 90)) % (W + 160)) - 60; c.setAttribute('transform', `translate(${n(x)} ${n(sol - Math.abs(Math.sin(t * (t < k.reflechir ? 5 : 10))) * 12)})`); }
        tourne($, 'h5', t * (t < k.reflechir ? 60 : 240));
        const h = $('chute'); if (h) { const u = pr(t, k.serveur + 0.2, 0.9, E.in); h.setAttribute('transform', `translate(${n((tel ? 150 : 590) + u * 120)} ${n((tel ? 520 : 300) + u * u * 130)}) rotate(${n(u * 130)})`); h.style.opacity = u < 1 ? 1 : 0.9; }
        const b = $('bav'); if (b) b.setAttribute('transform', `scale(1 ${(1 + 1.1 * pr(t, k.bavard, 1.2, E.io)).toFixed(3)})`);
      },
    };
  };

  /* 7. Deux tapis : le fast mode écrit plus vite, mais part au même moment. */
  plans['Payer pour la vitesse'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), x0 = tel ? 92 : 250, pas = tel ? 32 : 60, nb = 10, y1 = tel ? 390 : 300, y2 = tel ? 560 : 440;
    const rail = (y, c) => R(10, y, W - 20, 20, U('fer'), `rx="10" ${ct(3)}`) + R(22, y + 3, W - 44, 4, c);
    return {
      html: rail(y1, '#c9bfe8') + rail(y2, CY)
        + IN(tel ? 70 : 110, tel ? y1 - 86 : y1 - 26, 0.2, etiq('normal', VI, 22), 'pop') + IN(tel ? 78 : 110, tel ? y2 - 86 : y2 - 26, k.fast, etiq(tel ? 'fast mode' : 'fast|mode', TQ, 22), 'stamp')
        + many(nb, (i) => `<g data-id="a${i}" opacity="0">${tuile(i ? JA : CY, tel ? 28 : 42, tel ? 44 : 56)}</g>`) + many(nb, (i) => `<g data-id="b${i}" opacity="0">${tuile(i ? JA : CY, tel ? 28 : 42, tel ? 44 : 56)}</g>`)
        + IN(W / 2, tel ? 100 : 100, 0.1, etiq(tel ? 'Besoin de tout le texte ?' : 'Et si tu as besoin de tout le texte ?', OR, 26), 'pop', { z: k.fast - 0.2 })
        + IN(W / 2, tel ? 120 : 112, k.fast - 0.1, affiche('Fast mode', 'le même modèle', { s: 46, l: tel ? 360 : 380, c: CY }), 'stamp', { z: k.attention - 0.2 })
        + IN(tel ? 130 : 330, tel ? 222 : 206, k.rapide - 0.1, etiq(tel ? 'écrit jusqu’à|2,5 × plus vite' : 'écrit jusqu’à 2,5 × plus vite', VE, 23), 'pop', { z: k.leon - 0.2 })
        + IN(tel ? 370 : 680, tel ? 222 : 206, k.cher - 0.1, etiq('2 × plus cher', RG, 25), 'stamp', { z: k.leon - 0.2 })
        + IN(tel ? 390 : 850, tel ? 300 : 206, k.cher + 0.3, [0, 1].map((i) => C(-20 + i * 40, 0, 22, U('or'), ct(3)) + T(-20 + i * 40, 9, '€', { s: 26, f: INK, w: 900 })).join(''), 'drop', { z: k.leon - 0.2 })
        + IN(W / 2, tel ? 110 : 100, k.attention - 0.1, etiq(tel ? 'Il ne commence pas|plus tôt' : 'Il écrit plus vite, il ne commence pas plus tôt', RG, tel ? 26 : 27), 'stamp', { z: k.leon - 0.2 })
        + IN(x0 - (tel ? 20 : 36), tel ? 320 : 250, k.pas, '', 'fade') + DRAW(`M${x0 - (tel ? 18 : 28)} ${y1 - 74}V${y2 + 24}`, RG, 6, k.pas - 0.2, 0.5, 'stroke-dashoffset="1"')
        + IN(W / 2, tel ? 104 : 100, k.leon - 0.1, etiq('Léon attend le premier mot', TQ, tel ? 24 : 28), 'pop', { z: k.double - 0.2 })
        + IN(W / 2, tel ? 104 : 104, k.double - 0.1, affiche('Payer double pour rien', '', { s: 32, l: tel ? 420 : 500, c: '#ff5a64' }), 'stamp')
        + IN(tel ? 438 : 860, tel ? y2 : y1, k.leon, perso('leon', tel ? 130 : 170), 'droite'),
      tick(t, $) {
        /* Les deux commencent à la même heure ; le second écrit 2,5 fois plus vite. Puis ça recommence. */
        const debut = k.meme - 0.6, cycle = 5.2;
        const u = t < debut ? (t - 0.4) : ((t - debut) % cycle);
        for (let i = 0; i < nb; i++) {
          for (const [pre, y, v] of [['a', y1, 0.42], ['b', y2, 0.42 / 2.5]]) {
            const e = $(pre + i); if (!e) continue;
            const a = 0.3 + i * v, q = pr(u, a, 0.25);
            e.setAttribute('transform', `translate(${n(x0 + i * pas)} ${n(y - (1 - q) * 40)})`); e.style.opacity = u > a && (pre === 'a' || t > k.fast) ? q : 0;
          }
        }
      },
    };
  };

  /* 8. Les trajets du serveur, puis le plateau et les raccourcis. */
  plans['Douze allers-retours'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.agent - 0.4, xa = tel ? 110 : 200, xb = tel ? 360 : 740;
    const porte = R(-66, -220, 132, 220, U('bois'), `rx="10" ${ct(4)}`) + C(0, -150, 30, '#ffeab0', ct(3.5)) + R(38, -110, 10, 26, U('or'), ct(2)) + R(-66, -250, 132, 30, CREME, `rx="6" ${ct(2.5)}`) + T(0, -228, 'cuisine', { s: 22, f: INK });
    const table = R(-80, -92, 160, 16, U('bois'), `rx="6" ${ct(3)}`) + R(-7, -76, 14, 76, U('bois'), ct(2.5)) + G(0, -94, assiette('plat', 40));
    const sel = R(-13, -36, 26, 36, '#fffaf0', `rx="7" ${ct(2.5)}`) + R(-9, -46, 18, 12, '#8d91b9', ct(2));
    const poivre = R(-13, -36, 26, 36, '#5a4050', `rx="7" ${ct(2.5)}`) + R(-9, -46, 18, 12, '#8d91b9', ct(2));
    const eau = F('M-15-44H15L11 0H-11Z', '#bdf0ff', ct(2.5)) + R(-12, -30, 24, 28, '#52b8ec', 'opacity=".8"');
    const s1 = IN(xb, sol, 0.1, porte, 'fade') + IN(xa - (tel ? 40 : 70), sol, 0.1, table, 'fade')
      + `<g data-id="serv">${perso('employe', tel ? 180 : 210)}<g data-id="obj" transform="translate(${tel ? 60 : 72} -100)"><g data-id="o0">${sel}</g><g data-id="o1">${poivre}</g><g data-id="o2">${eau}</g></g><g data-id="plat" opacity="0" transform="translate(${tel ? 66 : 80} -104)">${EL(0, 2, 70, 10, U('or'), ct(2.5))}${G(-36, 0, sel)}${G(0, 0, poivre)}${G(36, 0, eau)}</g></g>`
      + IN(W / 2, tel ? 104 : 100, 0.2, etiq('Chercher le sel…', OR, 28), 'pop', { z: k.poivre - 0.2 }) + IN(W / 2, tel ? 104 : 100, k.poivre - 0.1, etiq('puis le poivre…', OR, 28), 'pop', { z: k.eau - 0.2 })
      + IN(W / 2, tel ? 104 : 100, k.eau - 0.1, etiq('puis l’eau…', OR, 28), 'pop', { z: k.douze - 0.2 })
      + IN(W / 2, tel ? 112 : 106, k.douze - 0.1, affiche('12 trajets', '1 s d’attente à chaque fois', { s: 40, l: 360 }), 'stamp', { z: k.plateau - 0.2 })
      + IN(W / 2, tel ? 112 : 106, k.plateau - 0.1, affiche('1 plateau', 'un seul voyage', { s: 40, l: 300, c: '#8fe6a8' }), 'stamp')
      + many(12, (i) => IN((tel ? 75 : 315) + (i % 6) * 66, (tel ? 210 : 200) + Math.floor(i / 6) * 58, k.douze + i * 0.08, C(0, 0, 24, U('or'), ct(2.5)) + T(0, 8, String(i + 1), { s: 22, f: INK, w: 900 }), 'pop', { z: k.plateau - 0.3 }));
    const pos = tel ? [[240, 240], [240, 400], [240, 566]] : [[180, 300], [480, 300], [780, 300]];
    const bloc = (i, a, titre, c, corps, z) => IN(pos[i][0], pos[i][1], a, carte(tel ? 440 : 270, tel ? 146 : 280, c) + G(tel ? -120 : 0, tel ? 10 : -20, corps) + T(tel ? 78 : 0, tel ? -6 : 100, titre, { s: 24, f: INK, max: tel ? 250 : 246 }), 'rise');
    const dossier = F('M-62-50h40l10 13h74v84h-124Z', JA, ct(3.5)) + R(-48, -20, 96, 50, '#fffaf0', `rx="4" ${ct(2)}`) + T(0, 12, 'client', { s: 24, f: INK });
    const caisse = R(-64, -44, 128, 90, U('bois'), `rx="8" ${ct(3.5)}`) + many(10, (i) => G(-46 + (i % 5) * 23, -16 + Math.floor(i / 5) * 32, R(-9, -12, 18, 24, CREME, `rx="3" ${ct(2)}`)));
    const calc = R(-52, -64, 104, 128, U('fer'), `rx="12" ${ct(3.5)}`) + R(-40, -52, 80, 34, '#140a14', 'rx="4"') + T(0, -27, '= total', { s: 20, f: CY }) + many(9, (i) => R(-38 + (i % 3) * 28, -6 + Math.floor(i / 3) * 22, 20, 15, CREME, 'rx="3"'));
    const s2 = IN(W / 2, tel ? 100 : 100, b2 + 0.1, etiq('Trois trajets en moins', VI, 30), 'pop', { z: k.demande - 0.2 })
      + bloc(0, k.agent - 0.1, tel ? 'Le dossier : tout de suite' : 'Le dossier, tout de suite', TQ, dossier)
      + bloc(1, k.dix - 0.1, tel ? '10 commandes d’un coup' : '10 d’un coup', OR, caisse)
      + bloc(2, k.code - 0.1, 'Ton code calcule', VI, calc)
      + IN(W / 2, tel ? 100 : 100, k.demande - 0.1, etiq('Ne le demande pas à Claude', RG, tel ? 24 : 30), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}">${s2}</g>`,
      tick(t, $) {
        const s = $('serv'); if (!s) return;
        let x, retour = false, tient = -1, plein = 0;
        if (t < k.plateau - 0.2) {
          const per = t < k.douze ? 1.5 : 0.7, q = t / per, i = Math.floor(q), f = q - i; retour = f > 0.5;
          x = lerp(xa, xb - (tel ? 80 : 110), 1 - Math.abs(f * 2 - 1)); tient = retour ? (t < k.poivre - 0.2 ? 0 : t < k.eau - 0.2 ? 1 : i % 3) : -1;
        } else { plein = 1; x = lerp(xb - (tel ? 80 : 110), xa, pr(t, k.seul - 0.2, 1.6, E.io)); }
        s.setAttribute('transform', `translate(${n(x)} ${n(sol - Math.abs(Math.sin(t * 9)) * 7)})`);
        for (let i = 0; i < 3; i++) { const o = $('o' + i); if (o) o.style.opacity = !plein && tient === i ? 1 : 0; }
        const p = $('plat'); if (p) p.style.opacity = plein;
      },
    };
  };

  /* 9. Les trois casseroles. */
  plans['Trois casseroles'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.sauce - 0.4, b3 = k.seul - 0.3;
    const xs = tel ? [84, 240, 396] : [220, 480, 740], py = tel ? 500 : 390, e = tel ? 0.92 : 1.3;
    const feu = R(10, py + (tel ? 22 : 31), W - 20, 20, U('fer'), `rx="6" ${ct(3)}`) + R(30, py + 44, W - 60, sol - py - 44, U('bois'), ct(3));
    const s1 = feu + [0, 1, 2].map((i) => IN(xs[i], py, k.casseroles - 1.2 + i * 0.25, K(0, 0, e, casserole(['#b33652', '#2f7a58', '#6a4fb0'][i], 'm' + i)), 'drop') + IN(xs[i], tel ? 320 : 196, k.claude + i * 0.15, etiq('outil ' + (i + 1), VI, 22), 'drop')).join('')
      + IN(W / 2, tel ? 100 : 100, 0.1, etiq('Morceau 3 : les outils', OR, 30), 'pop', { z: k.casseroles - 0.3 }) + IN(W / 2, tel ? 100 : 100, k.casseroles - 0.2, etiq(tel ? 'Trois casseroles|en même temps' : 'Trois casseroles en même temps', VE, 28), 'stamp', { z: k.claude - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.claude - 0.1, etiq('Claude sait en demander 3 d’un coup', VI, tel ? 21 : 27), 'pop', { z: k.lance - 0.2 })
      + IN(W / 2, tel ? 112 : 108, k.lance - 0.1, affiche('En file : 9 s', 'l’une après l’autre', { s: 38, l: 320, c: '#ff5a64' }), 'stamp', { z: k.ensemble - 0.2 })
      + IN(W / 2, tel ? 112 : 108, k.ensemble - 0.1, affiche('Ensemble : 4 s', 'c’est à ton code de le faire', { s: 38, l: 360, c: '#8fe6a8' }), 'stamp');
    const pates = (x) => G(x, py, K(0, 0, e, casserole('#2f7a58', 'pa') + L('M-40-92q10-26 20 0q10-26 20 0q10-26 20 0q10-26 20 0', JA, 7)));
    const minuterie = (id) => C(0, 0, 34, U('or'), ct(3)) + C(0, 0, 25, '#fffaf0') + R(-7, -46, 14, 14, U('or'), ct(2)) + `<g data-id="${id}">${L('M0 0V-20', RG, 5)}</g>` + C(0, 0, 4, INK);
    const s2 = feu + pates(xs[0]) + G(xs[2], py, K(0, 0, e, casserole('#b33652', 'sa'))) + IN(xs[0], tel ? 326 : 200, b2 + 0.2, etiq('les pâtes', TQ, 25), 'pop') + IN(xs[2], tel ? 326 : 200, k.sauce, etiq('la sauce', RG, 25), 'pop')
      + IN(W / 2, py - 60, k.pates - 0.4, F('M-40-16H6V-34L46 0 6 34V16H-40Z', U('or'), ct(3.5)), 'etire')
      + IN(W / 2, tel ? 100 : 100, k.sauce - 0.2, etiq(tel ? 'Pas toujours en même temps' : 'Pas toujours : les pâtes d’abord, la sauce après', OR, tel ? 23 : 27), 'pop', { z: k.minuterie - 0.2 })
      + IN(W / 2, tel ? 110 : 106, k.minuterie - 0.1, affiche('Timeout', 'la minuterie de chaque outil', { s: 44, l: 380 }), 'stamp')
      + [0, 2].map((i) => IN(xs[i] + (tel ? 40 : 110), py - (tel ? 110 : 130), k.minuterie + i * 0.15, minuterie('mi' + i), 'pop')).join('');
    const bocal = R(-70, -150, 140, 150, '#bdf0ff', `rx="26" fill-opacity=".3" ${ct(4)}`) + R(-50, -170, 100, 22, U('or'), `rx="8" ${ct(3)}`) + R(-44, -104, 88, 44, CREME, `rx="6" ${ct(2)}`) + T(0, -74, 'réponse', { s: 20, f: INK });
    const bx = tel ? 240 : 480;
    const s3 = IN(bx, tel ? 420 : 380, b3 + 0.1, casserole('#6a4fb0', 'le'), 'fade', { z: k.garde - 0.2 }) + IN(bx, tel ? 440 : 400, k.garde - 0.1, bocal, 'drop')
      + IN(W / 2, tel ? 100 : 100, k.seul - 0.1, etiq('Un seul outil est lent ?', RG, 30), 'pop', { z: k.garde - 0.2 }) + IN(W / 2, tel ? 100 : 100, k.garde - 0.1, etiq(tel ? 'Garde sa réponse|quelques minutes' : 'Garde sa réponse quelques minutes', VE, 28), 'stamp', { z: k.sept - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.sept - 0.1, etiq(tel ? '7 clients sur 10 :|la même question' : '7 clients sur 10 posent la même question', VI, 27), 'pop')
      + many(10, (i) => IN(tel ? 52 + (i % 5) * 94 : 120 + i * 80, tel ? 510 + Math.floor(i / 5) * 126 : sol, k.sept + i * 0.07, perso(i < 7 ? 'client' : 'employe', tel ? 92 : 118) + (i < 7 ? G(0, tel ? -104 : -134, C(0, 0, tel ? 13 : 16, JA, ct(2)) + T(0, 7, '?', { s: 22, f: INK, w: 900 })) : ''), 'rise'))
      + IN(tel ? 90 : 190, tel ? 250 : 260, k.six - 0.2, affiche('6 s', 'avant', { s: 40, l: 140, c: '#ff5a64' }), 'stamp') + IN(tel ? 390 : 770, tel ? 250 : 260, k.six + 0.6, affiche('< 2 s', 'après', { s: 40, l: 150, c: '#8fe6a8' }), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        const file = t >= k.lance - 0.2 && t < k.ensemble - 0.1;
        for (let i = 0; i < 3; i++) chaud($, 'm' + i, file ? (Math.floor((t - k.lance + 0.2) / 0.8) % 3 === i ? 1 : 0) : t >= k.ensemble - 0.1 || (t > k.casseroles - 0.2 && t < k.lance - 0.2) ? 1 : 0);
        chaud($, 'pa', t > b2 ? 1 : 0); chaud($, 'sa', t > k.pates + 0.4 ? 1 : 0); chaud($, 'le', 1);
        tourne($, 'mi0', (t - k.minuterie) * 120); tourne($, 'mi2', (t - k.minuterie) * 160);
      },
    };
  };

  /* 10. D'un bloc sous la cloche, ou mot par mot. */
  plans['Voir arriver les plats'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.programme - 0.3, b3 = k.longtemps - 0.3;
    const pos = tel ? [[240, 260], [240, 500]] : [[250, 300], [710, 300]];
    const w = tel ? 420 : 400, h = tel ? 180 : 250;
    const ecran = (titre, c) => carte(w, h, c) + R(-w / 2 + 10, -h / 2 + 10, w - 20, 40, c, 'rx="8"') + T(0, -h / 2 + 39, titre, { s: 24, f: '#fff' });
    const mots = (pre, q) => many(q, (i) => { const col = 5, mw = (w - 60) / col; return `<g data-id="${pre}${i}" opacity="0">${R(-w / 2 + 30 + (i % col) * mw, -h / 2 + 68 + Math.floor(i / col) * (tel ? 32 : 44), mw - 10 - (i % 3) * 8, tel ? 18 : 24, i ? JA : CY, `rx="6" ${ct(2)}`)}</g>`; });
    const s1 = IN(pos[0][0], pos[0][1], 0.2, ecran('d’un bloc', '#b33652') + mots('b', 15) + G(0, h / 2 - 12, `<g data-id="clo">${K(0, 0, tel ? 1.2 : 1.7, cloche(54))}</g>`), 'gauche')
      + IN(pos[1][0], pos[1][1], k.motmot - 0.4, ecran('mot par mot', TQ) + mots('m', 15), 'droite')
      + IN(W / 2, tel ? 110 : 100, 0.1, etiq(tel ? 'Une réponse met 10 s|à s’écrire' : 'Une réponse met 10 s à s’écrire', OR, 27), 'pop', { z: k.streaming - 0.2 })
      + IN(W / 2, tel ? 110 : 102, k.streaming - 0.1, affiche('Streaming', '', { s: 44, l: 300, c: CY }), 'stamp', { z: k.pasvite - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.pasvite - 0.1, etiq(tel ? 'La réponse n’arrive|pas plus vite' : 'La réponse n’arrive pas plus vite', RG, 28), 'stamp', { z: k.une - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.une - 0.1, etiq(tel ? 'Mais tu lis au bout|d’une seconde' : 'Mais tu lis au bout d’une seconde', VE, 28), 'stamp', { z: k.personne - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.personne - 0.1, etiq('Pour une personne : ça change tout', TQ, tel ? 21 : 28), 'pop')
      + IN(tel ? 240 : 480, tel ? 380 : 460, k.bloc + 0.3, etiq('à la fin', RG, 22), 'pop', { z: k.motmot });
    const s2 = IN(tel ? 240 : 300, tel ? 360 : 300, b2 + 0.1, R(-130, -104, 260, 208, U('fer'), `rx="20" ${ct(4)}`) + R(-110, -84, 220, 130, '#140a14', 'rx="10"') + T(0, -6, '{ … }', { s: 52, f: CY }) + T(0, 82, 'un programme', { s: 26, f: CREME }), 'pop')
      + IN(W / 2, tel ? 120 : 100, k.programme, etiq(tel ? 'Pour un programme :|rien ne change' : 'Pour un programme, ça ne change rien', RG, 29), 'stamp')
      + IN(tel ? 120 : 660, tel ? 560 : 300, k.fin - 0.3, horloge(tel ? 58 : 100, 'h6'), 'pop') + IN(tel ? 340 : 660, tel ? 560 : 444, k.fin - 0.1, etiq('il attend la fin', VI, 25), 'pop');
    const ex = W / 2, ey = tel ? 350 : 300;
    const s3 = IN(ex, ey, b3 + 0.1, R(-190, -120, 380, 230, U('bois'), `rx="22" ${ct(4)}`) + R(-168, -98, 336, 186, '#140a14', 'rx="10"') + R(-20, 110, 40, 30, U('bois'), ct(3)) + R(-90, 138, 180, 14, U('bois'), `rx="6" ${ct(3)}`) + AMB('flick', 1, 0.7, R(-148, -76, 5, 30, CY)), 'pop')
      + IN(ex, ey, k.consulte - 0.2, T(0, -14, '« Je consulte', { s: 30, f: CY }) + T(0, 30, 'votre commande »', { s: 30, f: CY }) + many(3, (i) => AMB('bob', 5, 0.9, C(-30 + i * 30, 66, 7, JA), i * 0.25)), 'fade')
      + IN(W / 2, tel ? 120 : 100, k.longtemps, etiq(tel ? 'Claude réfléchit|longtemps ?' : 'Et si Claude réfléchit longtemps ?', VI, 28), 'pop', { z: k.vide - 0.2 })
      + IN(W / 2, tel ? 120 : 100, k.vide - 0.1, etiq('L’écran reste vide', RG, 31), 'stamp', { z: k.affiche - 0.2 })
      + IN(W / 2, tel ? 120 : 100, k.affiche - 0.1, etiq('Affiche au moins un message', VE, tel ? 24 : 30), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        const fin = k.motmot + 7, clo = $('clo'); if (clo) { const p = pr(t, k.personne - 0.4, 0.6, E.in); clo.setAttribute('transform', `translate(${n(-p * 70)} ${n(-p * 200)}) rotate(${n(-p * 30)})`); clo.style.opacity = 1 - p; }
        for (let i = 0; i < 15; i++) {
          const m = $('m' + i), b = $('b' + i);
          if (m) m.style.opacity = cl((t - k.motmot - i * (fin - k.motmot - 1.5) / 15) * 5);
          if (b) b.style.opacity = t > k.personne - 0.2 ? 1 : 0;
        }
        tourne($, 'h6', t * 90);
      },
    };
  };

  /* 11. Quarante mille tokens : les consignes et les quarante livres. */
  plans['Ce qui bloque vraiment'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.mesure - 0.3, b3 = k.tri - 0.3;
    const livre = (c) => R(-17, -44, 34, 44, c, `rx="4" ${ct(2)}`) + R(-11, -36, 22, 6, CREME, 'rx="2"') + R(-17, -8, 34, 3, '#000', 'opacity=".2"');
    const combine = F('M-16-30q-20 10-10 36t30 36l10-14-16-12-8 6q-14-10-16-30l9-4Z', '#b33652', ct(3));
    const s1 = IN(tel ? 110 : 230, sol, 0.1, perso('leon', tel ? 220 : 260), 'gauche') + IN(tel ? 176 : 320, sol - (tel ? 140 : 160), 0.3, combine, 'pop')
      + IN(W / 2, tel ? 100 : 100, 0.2, etiq('Retour chez Léon', OR, 30), 'pop', { z: k.trois - 0.2 })
      + IN(tel ? 340 : 640, tel ? 330 : 280, 0.4, horloge(tel ? 96 : 130, 'h7'), 'pop')
      + IN(W / 2, tel ? 112 : 102, k.trois - 0.1, affiche('2,85 s', 'avant le premier mot', { s: 46, l: 320, c: '#ff5a64' }), 'stamp')
      + IN(tel ? 340 : 850, tel ? 470 : 280, k.demie - 0.1, etiq(tel ? 'objectif : 1,5 s' : 'il faut 1,5 s', VE, 25), 'stamp');
    /* La pile : à gauche les consignes (la même page), à droite les quarante extraits. */
    const col = tel ? 10 : 10, xa = tel ? 60 : 130, xb = tel ? 60 : 530, ya = tel ? 260 : 200, yb = tel ? 470 : 200;
    const pose = (i, ox, oy) => [ox + (i % col) * (tel ? 40 : 36), oy + 48 + Math.floor(i / col) * (tel ? 40 : 56)];
    const s2 = IN(0, 0, b2, many(40, (i) => { const [x, y] = pose(i, xa, tel ? ya - 46 : ya); return `<g data-id="c${i}" opacity="0">${G(x, y, K(0, 0, tel ? 0.8 : 1, livre('#6a4fb0')))}</g>`; }), 'fade')
      + many(40, (i) => `<g data-id="x${i}" opacity="0">${K(0, 0, tel ? 0.8 : 1, livre(i % 5 === 2 ? '#e0ac45' : '#b33652'))}</g>`)
      + IN(W / 2, tel ? 100 : 100, k.mesure, etiq('On mesure', OR, 30), 'pop', { z: k.quarante - 0.2 })
      + IN(W / 2, tel ? 100 : 106, k.quarante - 0.1, affiche('40 000 tokens', 'lus à chaque question', { s: 40, l: 360 }), 'stamp', { z: k.livres - 0.2 })
      + IN(tel ? 240 : 305, tel ? 398 : 440, k.consignes - 0.1, etiq(tel ? 'la moitié : les consignes' : 'la moitié : consignes, jamais en cache', VI, tel ? 21 : 21), 'rise', { z: k.tri - 0.2 })
      + IN(tel ? 240 : 705, tel ? 612 : 440, k.autre + 0.4, etiq(tel ? 'l’autre : 40 extraits' : 'l’autre moitié : 40 extraits', RG, tel ? 21 : 22), 'rise', { z: k.tri - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.livres - 0.1, etiq(tel ? '40 livres devant qui|cherche une phrase' : '40 livres devant quelqu’un qui cherche une phrase', RG, 26), 'stamp', { z: k.tri - 0.2 });
    const tx = tel ? 150 : 330;
    const tamis = F('M-110-50H110L40 40V80H-40V40Z', U('or'), ct(4)) + L('M-100-50H100', '#fff6d0', 5) + T(0, -10, 'reranker', { s: 26, f: INK, w: 900 });
    const s3 = IN(tx, tel ? 300 : 280, b3 + 0.1, tamis, 'pop') + IN(W / 2, tel ? 100 : 100, k.tri, etiq('On trie mieux', VE, 30), 'pop', { z: k.reranker - 0.2 })
      + IN(W / 2, tel ? 110 : 102, k.reranker - 0.1, affiche('Reranker', 'un second tri, plus fin', { s: 42, l: 340, c: CY }), 'stamp', { z: k.final - 0.2 })
      + many(40, (i) => `<g data-id="y${i}">${K(0, 0, 0.62, livre(i % 5 === 2 ? '#e0ac45' : '#b33652'))}</g>`)
      + IN(tel ? 240 : 730, tel ? 488 : 366, k.huit, etiq('8 bons extraits', OR, 24), 'pop')
      + IN(tel ? 380 : 730, tel ? 300 : 220, k.demiesec - 0.1, etiq(tel ? 'tri :|0,5 s' : 'le tri : 0,5 s', VI, 23), 'pop', { z: k.gagner - 0.1 })
      + IN(tel ? 380 : 730, tel ? 300 : 220, k.gagner, etiq(tel ? 'gain :|plus' : 'il fait gagner plus', VE, 24), 'stamp', { z: k.final - 0.2 })
      + IN(W / 2, tel ? 112 : 102, k.final - 0.1, affiche('< 1,5 s', 'consignes en cache, 8 extraits', { s: 46, l: 380, c: '#8fe6a8' }), 'stamp')
      + IN(tel ? 240 : 330, tel ? 570 : 440, k.final + 0.2, etiq('consignes en cache', TQ, 23), 'rise');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        tourne($, 'h7', Math.min(t, k.trois) * 120);
        for (let i = 0; i < 40; i++) {
          const c = $('c' + i), x = $('x' + i), y = $('y' + i);
          if (c) c.style.opacity = cl((t - k.moitie + 0.4 - i * 0.02) * 5);
          if (x) { const [px, py] = pose(i, xb, tel ? yb - 46 : yb); const a = k.autre + i * 0.035, u = pr(t, a, 0.4, E.out); x.setAttribute('transform', `translate(${n(px)} ${n(py - (1 - u) * 60)})`); x.style.opacity = t > a && t < b3 + 0.3 ? u : 0; }
          if (y) {
            const bon = i % 5 === 2, j = Math.floor(i / 5);
            const sx = (tel ? 30 : 110) + (i % 20) * (tel ? 22 : 23), sy = (tel ? 190 : 170) + Math.floor(i / 20) * 34;
            const a = k.reranker + 0.2 + i * 0.03, u = pr(t, a, 0.5, E.in), v = pr(t, a + 0.5, 0.6, E.out);
            let gx = lerp(sx, tx, u), gy = lerp(sy, tel ? 280 : 270, u), o = 1;
            if (bon) { gx = lerp(gx, (tel ? 86 : 625) + j * (tel ? 44 : 30), v); gy = lerp(gy, tel ? 452 : 330, v); } else { gy += v * (tel ? 100 : 130); o = 1 - v; }
            y.setAttribute('transform', `translate(${n(gx)} ${n(gy)})`); y.style.opacity = o;
          }
        }
      },
    };
  };

  /* 12. Le ticket : on ne fait plus attendre. */
  plans['Et le rapport de Virginie ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.ecran - 0.3;
    const num = tel ? 380 : 760;
    const s1 = IN(tel ? 210 : 470, sol, 0.1, K(0, 0, tel ? 1.1 : 1.2, borne()), 'fade') + `<g data-id="vir">${perso('virginie', tel ? 200 : 240)}</g>`
      + IN(0, 0, k.numero - 0.2, `<g data-id="tk">${ticket('88')}</g>`, 'fade')
      + IN(num, tel ? 270 : 260, k.boulangerie, R(tel ? -76 : -100, -60, tel ? 152 : 200, 120, U('fer'), `rx="14" ${ct(3.5)}`) + R(tel ? -64 : -88, -48, tel ? 128 : 176, 96, '#140a14', 'rx="8"') + `<g data-id="n87">${T(0, 18, 'N° 87', { s: tel ? 40 : 52, f: ORC, w: 900 })}</g><g data-id="n88" opacity="0">${C(0, 0, 90, U('h-or'))}${T(0, 18, 'N° 88', { s: tel ? 40 : 52, f: '#fff3c4', w: 900 })}</g>`, 'drop')
      + IN(W / 2, tel ? 100 : 100, 0.2, etiq(tel ? 'Et mon rapport,|4 minutes ?' : 'Et mon rapport qui met 4 minutes ?', VI, 28), 'pop', { z: k.plus - 0.2 })
      + IN(W / 2, tel ? 112 : 102, k.plus - 0.1, affiche('Ne plus attendre', '', { s: 38, l: tel ? 360 : 400 }), 'stamp', { z: k.numero - 0.2 })
      + IN(W / 2, tel ? 104 : 100, k.numero - 0.1, etiq('On te donne un numéro', OR, 28), 'pop', { z: k.appelle - 0.1 })
      + IN(W / 2, tel ? 104 : 100, k.appelle, etiq('et on t’appelle', OR, 30), 'pop', { z: k.autre - 0.2 })
      + IN(W / 2, tel ? 104 : 100, k.autre - 0.1, etiq('Tu fais autre chose', VE, 30), 'pop', { z: k.note - 0.2 })
      + IN(W / 2, tel ? 120 : 110, k.note - 0.1, etiq(tel ? '« C’est noté, vous|recevrez un message »' : '« C’est noté, vous recevrez un message »', TQ, 26), 'stamp')
      + IN(tel ? 400 : 850, tel ? 420 : 410, k.message + 0.3, R(-46, -32, 92, 64, CREME, `rx="6" ${ct(3.5)}`) + L('M-46-28L0 8 46-28', INK, 3.5) + C(46, -32, 14, RG, ct(2.5)), 'drop');
    const pos = tel ? [[128, 260], [352, 260], [128, 500], [352, 500]] : [[144, 300], [368, 300], [592, 300], [816, 300]];
    const mini = [tuile(CY, 30, 42) + G(-40, 0, tuile(JA, 30, 42)) + G(40, 0, tuile(JA, 30, 42)), R(-52, -64, 104, 64, '#140a14', `rx="10" ${ct(3)}`) + T(0, -22, 'oui', { s: 30, f: '#8fe6a8' }), C(0, -36, 36, '#f4f0ff', ct(3)) + C(16, -48, 30, CREME) + many(3, (i) => C(-50 + i * 50, -72 + (i % 2) * 14, 4, JA, ct(1.5)))];
    const guich = (i, a, qui, que, c, corps) => IN(pos[i][0], pos[i][1], a, carte(tel ? 210 : 208, tel ? 224 : 270, c) + T(0, tel ? -78 : -96, qui, { s: 22, f: c, w: 900, max: 190 }) + G(0, tel ? 8 : 10, corps) + T(0, tel ? 62 : 70, que, { s: tel ? 22 : 24, f: INK, max: 190 }), 'rise');
    const s2 = IN(W / 2, tel ? 100 : 100, b2 + 0.1, etiq('Qui attend, et quoi ?', OR, 30), 'pop', { z: k.personne - 0.2 })
      + guich(0, k.ecran - 0.1, 'Quelqu’un regarde', 'mot par mot', TQ, G(0, 14, mini[0]))
      + guich(1, k.programme - 0.1, 'Un programme', 'réponse courte', VI, G(0, 28, mini[1]))
      + guich(2, k.nuit - 0.1, 'La nuit', '1 000 résumés', '#b33652', G(0, 20, mini[2]))
      + guich(3, k.programme + 0.6, 'Virginie', 'un message', '#a8621c', G(0, -8, R(-46, -32, 92, 64, '#fffaf0', `rx="6" ${ct(3.5)}`) + L('M-46-28L0 8 46-28', INK, 3.5)))
      + IN(W / 2, tel ? 110 : 100, k.personne - 0.1, etiq(tel ? 'Personne n’attend la nuit' : 'La nuit, personne ne les attend', RG, tel ? 24 : 28), 'stamp', { z: k.prix - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.prix - 0.1, etiq('Moitié prix, demain matin', VE, tel ? 24 : 30), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}">${s2}</g>`,
      tick(t, $) {
        const v = $('vir'); if (v) { const a = pr(t, 0.1, 0.6), d = pr(t, k.autre - 0.2, 1.4, E.in); v.setAttribute('transform', `translate(${n(lerp(-80, tel ? 88 : 270, a) - d * (tel ? 30 : 70) + pr(t, k.message, 1.2, E.io) * (tel ? 240 : 360))} ${n(sol - Math.abs(Math.sin(t * 8)) * 8 * (d > 0 && d < 1 ? 1 : 0))})`); }
        const tk = $('tk'); if (tk) { const u = pr(t, k.numero, 0.9, E.io); tk.setAttribute('transform', `translate(${n(lerp(tel ? 210 : 470, tel ? 250 : 540, u))} ${n(lerp(sol - 190, tel ? 420 : 300, u))}) rotate(${n(Math.sin(t * 2) * 6)})`); tk.style.opacity = t > k.autre + 0.4 ? 0 : 1; }
        const app = t > k.appelle; const a = $('n87'), b = $('n88'); if (a) a.style.opacity = app ? 0 : 1; if (b) b.style.opacity = app ? 1 : 0;
      },
    };
  };

  /* 13. Cent fauteuils, une cliente qui attend ; puis dix agents. */
  plans['La centième cliente'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.malchance - 0.4, b3 = k.regarde - 0.4;
    const col = tel ? 10 : 20, pas = tel ? 42 : 40, x0 = W / 2 - (col - 1) * pas / 2, y0 = tel ? 210 : 220, ph = tel ? 34 : 44, lr = 73;
    const siege = R(-14, -22, 28, 24, U('te'), `rx="8" ${ct(2)}`) + R(-17, -6, 34, 14, U('th'), `rx="5" ${ct(2)}`) + C(0, -14, 8, '#ffd9b8', ct(1.5));
    const pos = (i) => [x0 + (i % col) * pas, y0 + Math.floor(i / col) * ph];
    const s1 = IN(0, 0, 0.2, many(100, (i) => { const [x, y] = pos(i); return `<g data-id="s${i}">${G(x, y, siege)}</g>`; }), 'fade')
      + IN(pos(lr)[0], pos(lr)[1] - 6, k.cent, C(0, 0, 44, U('h-rg')) + C(0, -10, 24, 'none', `stroke="#ff5470" stroke-width="5"`), 'stamp')
      + IN(W / 2, tel ? 100 : 100, 0.1, etiq('Dernier piège : la moyenne', OR, tel ? 24 : 28), 'pop', { z: k.moyenne - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.moyenne - 0.1, etiq('En moyenne, c’est rapide', VE, 28), 'pop', { z: k.cent - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.cent - 0.1, etiq(tel ? '1 cliente sur 100|attend 30 s' : '1 cliente sur 100 attend 30 s', RG, 30), 'stamp', { z: k.p50 - 0.2 })
      + IN(tel ? 130 : 300, tel ? 130 : 110, k.p50 - 0.1, affiche('p50', 'le délai ordinaire', { s: 44, l: tel ? 210 : 280, c: '#8fe6a8' }), 'stamp')
      + IN(tel ? 350 : 660, tel ? 130 : 110, k.p99 - 0.1, affiche('p99', 'la malchanceuse', { s: 44, l: tel ? 210 : 280, c: '#ff5a64' }), 'stamp');
    const ax = (i) => (tel ? 60 + (i % 5) * 90 : 100 + i * 84), ay = (i) => (tel ? 400 + Math.floor(i / 5) * 160 : sol);
    const s2 = (tel ? R(16, 400, 448, 14, U('bois'), `rx="6" ${ct(2.5)}`) + R(16, 560, 448, 14, U('bois'), `rx="6" ${ct(2.5)}`) : '') + many(10, (i) => IN(ax(i), ay(i), k.agents + i * 0.07, `<g data-id="r${i}">${perso('robot', tel ? 104 : 110)}</g>`, 'drop'))
      + IN(ax(6), ay(6) - (tel ? 124 : 134), k.chacun + 0.6, etiq('lent…', RG, 22), 'pop')
      + IN(W / 2, tel ? 100 : 100, k.malchance, etiq('La malchance s’additionne', VI, tel ? 25 : 30), 'pop', { z: k.chacun - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.chacun - 0.1, etiq(tel ? 'Chacun : 1 chance sur 100|d’être très lent' : 'Chacun : 1 chance sur 100 d’être très lent', OR, tel ? 22 : 27), 'pop', { z: k.dernier - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.dernier - 0.1, etiq('Il faut attendre le dernier', RG, 28), 'stamp', { z: k.tache - 0.2 })
      + IN(W / 2, tel ? 108 : 102, k.tache - 0.1, affiche('presque 1 tâche sur 10', '', { s: 32, l: tel ? 400 : 440, c: '#ff5a64' }), 'stamp')
      + many(10, (i) => IN((tel ? 44 : 255) + i * (tel ? 43.5 : 50), tel ? 214 : 250, k.tache + i * 0.08, R(-18, -22, 36, 44, i === 6 ? '#ff5470' : CREME, `rx="6" ${ct(2.5)}`) + (i === 6 ? T(0, 9, '!', { s: 28, f: '#fff', w: 900 }) : L('M-8 0l6 7 11-14', VE, 5)), 'pop'));
    const pt = tel ? [[240, 226], [240, 400], [240, 574]] : [[180, 300], [480, 300], [780, 300]];
    const cause = (i, a, titre, c, corps) => IN(pt[i][0], pt[i][1], a - 0.1, carte(tel ? 440 : 270, tel ? 154 : 280, c) + G(tel ? -130 : 0, tel ? 62 : 40, corps) + T(tel ? 70 : 0, tel ? 8 : 104, titre, { s: 24, f: INK, max: tel ? 250 : 246 }), 'rise');
    const s3 = IN(W / 2, tel ? 100 : 100, b3 + 0.1, etiq(tel ? 'Qu’ont de différent|les lentes ?' : 'Qu’est-ce que les demandes lentes ont de différent ?', VI, 26), 'pop')
      + cause(0, k.four, 'un four froid', TQ, K(0, 0, tel ? 0.6 : 0.75, four()))
      + cause(1, k.outil, tel ? 'un outil sans minuterie' : 'un outil sans minuterie', OR, G(0, tel ? -58 : -50, C(0, 0, 50, U('or'), ct(3)) + C(0, 0, 38, '#fffaf0') + G(0, 0, ko(18))))
      + cause(2, k.essai, 'un nouvel essai', RG, G(0, tel ? -60 : -54, L('M36-18A42 42 0 1 0 40 20', VI, 14) + F('M18-26L50-48 52-6Z', VI, ct(2.5))));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        for (let i = 0; i < 100; i++) { const e = $('s' + i); if (!e) continue; e.style.opacity = i !== lr && t > k.cent && t < k.p50 ? 0.55 : 1; }
        for (let i = 0; i < 10; i++) { const e = $('r' + i); if (e) { const lent = i === 6 && t > k.chacun + 0.4; e.style.opacity = !lent && t > k.dernier ? 0.55 : 1; e.setAttribute('transform', `translate(0 ${n(lent ? 0 : Math.abs(Math.sin(t * 5 + i)) * -5)})`); } }
      },
    };
  };

  /* 14. Chronométrer proprement. */
  plans['Bien chronométrer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.alterne - 0.3, b3 = k.trois - 0.3;
    const jour = (titre, nb, c) => carte(tel ? 206 : 340, tel ? 260 : 270, c) + T(0, tel ? -92 : -96, titre, { s: 28, f: c, w: 900 }) + many(nb, (i) => G((tel ? -66 : -124) + (i % (tel ? 4 : 6)) * (tel ? 44 : 50), (tel ? -18 : -8) + Math.floor(i / (tel ? 4 : 6)) * (tel ? 62 : 74), perso(i % 3 ? 'client' : 'employe', tel ? 58 : 68)));
    const s1 = IN(W / 2, tel ? 100 : 100, 0.1, etiq(tel ? 'As-tu vraiment gagné ?' : 'As-tu vraiment gagné ? Chronomètre proprement', OR, 27), 'pop', { z: k.hier - 0.2 })
      + IN(W / 2, tel ? 300 : 280, 0.3, horloge(tel ? 110 : 130, 'h8'), 'pop', { z: k.hier - 0.3 })
      + IN(tel ? 126 : 260, tel ? 340 : 290, k.hier, jour('hier : ancien', tel ? 3 : 4, '#6a4fb0'), 'gauche') + IN(tel ? 354 : 700, tel ? 340 : 290, k.hier + 1.2, jour('aujourd’hui', tel ? 11 : 16, '#b33652'), 'droite')
      + IN(W / 2, tel ? 110 : 100, k.hier - 0.1, etiq('Pas hier, puis aujourd’hui', RG, tel ? 24 : 30), 'stamp', { z: k.plein - 0.2 })
      + IN(W / 2, tel ? 110 : 100, k.plein - 0.1, etiq('La salle n’est pas aussi pleine', RG, tel ? 23 : 30), 'stamp')
      + IN(W / 2, tel ? 540 : 460, k.hier + 1.6, ko(30), 'stamp');
    const s2 = IN(W / 2, tel ? 100 : 100, b2 + 0.1, etiq('Alterne les deux, en même temps', VE, tel ? 22 : 30), 'stamp', { z: k.chaud - 0.2 })
      + IN(W / 2, tel ? 100 : 100, k.chaud - 0.1, etiq('Four chaud pour les deux', OR, 30), 'pop')
      + IN(tel ? 240 : 760, sol, b2 + 0.2, K(0, 0, tel ? 1 : 1.2, four('f3')), 'rise')
      + many(8, (i) => IN((tel ? 44 : 100) + (i % (tel ? 8 : 4)) * (tel ? 56 : 130), tel ? 290 : 240 + Math.floor(i / 4) * 120, k.alterne + i * 0.18, carte(tel ? 50 : 96, tel ? 70 : 92, i % 2 ? '#b33652' : '#6a4fb0') + T(0, tel ? 11 : 14, i % 2 ? 'B' : 'A', { s: tel ? 32 : 42, f: i % 2 ? '#b33652' : '#6a4fb0', w: 900 }), 'drop'))
      + IN(tel ? 240 : 295, tel ? 370 : 470, k.alterne + 1.2, etiq('A : ancien, B : nouveau', VI, 21), 'rise');
    const cad = tel ? [[100, 290], [380, 290], [240, 460]] : [[220, 320], [480, 320], [740, 320]];
    const cadran = (c, id) => C(4, 7, 88, '#0d0616', 'opacity=".4"') + C(0, 0, 88, U('or'), ct(3)) + C(0, 0, 74, '#fffaf0') + L('M-56 24A60 60 0 1 1 56 24', c, 12) + `<g data-id="${id}">${L('M0 10V-50', INK, 7)}</g>` + C(0, 0, 9, U('or'), ct(2));
    const s3 = IN(W / 2, tel ? 100 : 100, b3 + 0.1, etiq('Trois cadrans ensemble', OR, 30), 'pop', { z: k.fausses - 0.2 })
      + [[k.temps, 'temps', TQ], [k.qualite, 'qualité', VI], [k.prix, 'prix', '#b33652']].map(([a, nom, c], i) => IN(cad[i][0], cad[i][1], k.trois + i * 0.15, K(0, 0, tel ? 0.82 : 1, cadran(c, 'g' + i)), 'pop') + IN(cad[i][0], cad[i][1] + (tel ? 92 : 124), a - 0.1, etiq(nom, c, 26), 'stamp')).join('')
      + IN(W / 2, tel ? 100 : 100, k.fausses - 0.1, etiq(tel ? 'Rapide mais faux :|pas plus rapide' : 'Rapide mais faux : ce n’est pas plus rapide', RG, 28), 'stamp', { z: k.tot - 0.2 })
      + IN(W / 2, tel ? 110 : 106, k.tot - 0.1, affiche('C’est juste faux plus tôt', '', { s: 30, l: tel ? 430 : 460, c: '#ff5a64' }), 'stamp')
      + IN(cad[1][0], cad[1][1], k.fausses + 0.3, ko(38), 'stamp');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g><g data-fx="fade" data-a="${b2}" data-z="${b3}">${s2}</g><g data-fx="fade" data-a="${b3}">${s3}</g>`,
      tick(t, $) {
        tourne($, 'h8', t * 120); chaud($, 'f3', pr(t, k.chaud - 0.2, 0.8));
        tourne($, 'g0', -20 - 60 * pr(t, k.temps, 1, E.io) + Math.sin(t * 5) * 2); tourne($, 'g1', 50 - 120 * pr(t, k.fausses, 1, E.io) + Math.sin(t * 4) * 2); tourne($, 'g2', 10 + Math.sin(t * 3) * 3);
      },
    };
  };

  /* 15. Le défi : le rapport d'une minute. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const x0 = tel ? 30 : 120, lt = tel ? 420 : 720, by = tel ? 180 : 156, bh = tel ? 64 : 60;
    const ry = (i) => (tel ? 382 + i * 80 : 300 + i * 66), rw = tel ? 444 : 660;
    const opt = (it, i) => IN(W / 2, ry(i), it.a - 0.2, carte(rw, tel ? 68 : 56, OR) + C(-rw / 2 + 34, 0, 20, U('or'), ct(3)) + T(-rw / 2 + 34, 8, String(i + 1), { s: 24, f: INK, w: 900 }) + T(6, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 21 : 26, f: INK, max: rw - 150 }), 'gauche')
      + (it.on != null ? IN(W / 2, ry(i), it.on, R(-rw / 2, tel ? -34 : -28, rw, tel ? 68 : 56, 'none', `rx="14" stroke="#48d597" stroke-width="8"`) + G(rw / 2 - 32, 0, ok(23)), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 32, ry(i), it.mal + i * 0.15, ko(19), 'stamp') : '');
    return {
      html: IN(W / 2, tel ? 106 : 100, 0.1, etiq('À toi !', OR, 34), 'stamp', { z: k.agent - 0.2 }) + IN(W / 2, tel ? 106 : 100, k.agent - 0.1, etiq(tel ? 'Un rapport met|une minute' : 'Un agent met une minute à rédiger', VI, 27), 'pop', { z: k.programme - 0.2 })
        + IN(W / 2, tel ? 106 : 100, k.programme - 0.1, etiq('Lu par un programme', TQ, 28), 'stamp', { z: k.streaming - 0.3 })
        + R(x0, by, lt, bh, '#b5a6dc', `rx="10" ${ct(3.5)}`) + T(x0 + lt * 0.125, by + bh / 2 + 9, '15 s', { s: 24, f: INK, w: 900 }) + `<g data-id="ecr">${R(x0 + lt * 0.25, by, 1, bh, JA, `rx="10" ${ct(3.5)}`)}</g>`
        + IN(x0 + lt * 0.625, by + bh / 2 + 10, k.quarante, T(0, 0, tel ? 'écriture : 45 s' : 'écriture : 45 s sur 60', { s: 26, f: INK, w: 900 }), 'stamp')
        + items.map(opt).join('')
        + IN(tel ? 390 : 880, tel ? 270 : 250, k.programme, R(-40, -28, 80, 56, U('fer'), `rx="10" ${ct(3)}`) + T(0, 9, '{ }', { s: 28, f: CY }), 'pop')
        + IN(W / 2, tel ? 106 : 100, k.streaming - 0.2, etiq(tel ? 'Le streaming ?|Il attend la fin' : 'Le streaming ? Un programme attend la fin', RG, 27), 'stamp', { z: k.cache - 0.3 })
        + IN(W / 2, tel ? 106 : 100, k.cache - 0.2, etiq(tel ? 'Le cache ? Il raccourcit|la lecture' : 'Le cache ? Il raccourcit la lecture', TQ, 27), 'pop', { z: k.ecriture - 0.5 })
        + IN(W / 2, tel ? 106 : 100, k.ecriture - 0.4, etiq(tel ? 'Ici, l’écriture :|les 3/4 du temps' : 'Ici, l’écriture prend les trois quarts du temps', OR, 27), 'stamp')
        + IN(tel ? 96 : 100, tel ? 282 : 340, k.reponse - 3.2, `<g data-id="cpt">${horloge(tel ? 38 : 54, 'h9')}</g>`, 'pop', { z: k.reponse }),
      tick(t, $) {
        const g = $('ecr'); if (g) { const q = pr(t, k.quarante - 0.4, 1, E.io); g.firstChild.setAttribute('width', n(Math.max(0.1, lt * 0.75 * q))); g.style.opacity = q > 0 ? 1 : 0; }
        tourne($, 'h9', (t - k.reponse) * 100);
      },
    };
  };

  /* 16. À retenir : Léon et Virginie, puis la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.retiens - 0.3;
    const xl = tel ? 120 : 250, xv = tel ? 360 : 710;
    const s1 = IN(xl, sol, 0.1, perso('leon', tel ? 200 : 240), 'gauche') + IN(xv, sol, k.virginie - 0.3, perso('virginie', tel ? 200 : 240), 'droite')
      + IN(W / 2, tel ? 110 : 100, 0.2, etiq('Aujourd’hui', OR, 30), 'pop', { z: k.deux - 0.2 }) + IN(W / 2, tel ? 110 : 100, k.deux - 0.1, etiq('Deux lenteurs, deux remèdes', VE, tel ? 24 : 32), 'stamp')
      + IN(xl, tel ? 300 : 190, k.fini - 0.6, etiq(tel ? 'la réponse|avant la fin|de la phrase' : 'la réponse, avant|la fin de la phrase', TQ, 22), 'pop') + IN(xl + (tel ? 100 : 130), tel ? 520 : 390, k.fini, tuile(CY, 44, 60), 'drop')
      + IN(xv, tel ? 300 : 190, k.virginie + 0.4, etiq(tel ? 'un message|quand c’est prêt' : 'un message quand|le rapport est prêt', VI, 22), 'pop')
      + IN(xv - (tel ? 100 : 130), tel ? 510 : 370, k.virginie + 0.9, R(-46, -32, 92, 64, CREME, `rx="6" ${ct(3.5)}`) + L('M-46-28L0 8 46-28', INK, 3.5) + C(46, -32, 14, RG, ct(2.5)), 'drop')
      + IN(W / 2, tel ? 170 : 446, k.plus, etiq('elle n’attend plus', VE, 22), 'pop', { z: k.deux });
    const regles = [['Qui attend|quoi ?', TQ, k.qui, G(0, 60, perso('client', 100))], ['Mesure chaque|morceau', VI, k.mesure, G(0, 12, horloge(44))], ['Raccourcis|le plus long', RG, k.raccourcis, G(0, 12, R(-48, -14, 22, 28, CY, ct(2.5)) + R(-26, -14, 74, 28, JA, ct(2.5)) + L('M-26-36H48m-10-9l10 9-10 9M-26-36l10-9m-10 9l10 9', RG, 5))]];
    const s2 = IN(W / 2, tel ? 110 : 112, k.retiens - 0.2, affiche('La règle', 'à retenir', { s: 38, l: 300 }), 'drop')
      + regles.map(([txt, c, a, ico], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 260 + i * 146 : 326; return IN(x, y, a - 0.2, carte(tel ? 430 : 272, tel ? 132 : 240, c) + G(tel ? -144 : 0, tel ? -6 : -44, ico) + T(tel ? 56 : 0, tel ? -6 : 58, txt, { s: 28, f: INK, max: tel ? 270 : 246 }) + C((tel ? 215 : 136) - 24, -(tel ? 66 : 120) + 24, 17, c, ct(3)) + T((tel ? 215 : 136) - 24, -(tel ? 66 : 120) + 31, String(i + 1), { s: 20 }), 'rise'); }).join('');
    return { html: `<g data-fx="fade" data-a="0" data-z="${b2}">${s1}</g>` + s2 };
  };

  /* 17. Trois billets pour la suite, cliquables. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 116 : 108, 0.1, affiche('Pour aller plus loin', '', { s: 32, l: tel ? 400 : 440 }), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 28, c = [TQ, '#b33652', VI][i]; return IN(W / 2, (tel ? 260 : 220) + i * (tel ? 128 : 94), x.a - 0.3, `<a href="#/m/${x.vers}">${carte(w, tel ? 108 : 78, c)}${C(-w / 2 + 36, 0, 22, c, ct(3))}${T(-w / 2 + 36, 10, '›', { s: 32, f: '#fff', w: 900 })}${T(24, tel ? -24 : -8, x.quoi, { s: 19, w: 650, f: c, max: w - 96 })}${T(24, deux ? 6 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, f: INK, max: w - 96 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* Un voile en haut, pour les titres des chapitres. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="la-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#150a26" stop-opacity=".85"/><stop offset="1" stop-color="#150a26" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="64" fill="url(#la-voile)"/>` });
  /* D'un plan à l'autre, la grande aiguille balaie la salle : la scène suivante apparaît dans un disque qui s'ouvre. */
  function passage({ p, W, H, avant, cur, clip }) {
    if (!avant) return;
    const e = E.io(p);
    avant.style.opacity = (1 - cl(e * 1.8)).toFixed(3);
    cur.style.opacity = cl(e * 1.8 - 0.4).toFixed(3); cur.setAttribute('transform', `translate(0 ${n((1 - e) * 40)})`); avant.setAttribute('transform', `translate(0 ${n(-e * 40)})`);
  }

  FM.films['latence'] = { defs, fond, dessus, plans, passage, dur: 0.7 };
})();
