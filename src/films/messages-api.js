/* « L'API Messages de bout en bout », film « la poste pneumatique » : la salle de tri du décor de la leçon (arches, casiers, tubes de laiton,
   capsules, feuilles de parchemin, comptoir de bois). Chaque appel est une lettre : la requête part par le tube, la réponse revient,
   et il faut l'ouvrir et lire sa dernière ligne. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, ok, ko } = FM;
  const U = (id) => `url(#mai-${id})`;
  const OR = '#ffcf7a', JA = '#ffd76a', RS = '#ff8ec4', RG = '#ff5a6e', VE = '#66e0a6', TE = '#8fe6f0', VI = '#c4a8ff', EN = '#2a1a44', PA = '#fff6e2', BR = '#9a5a10';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="mai-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="mai-h-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#0b4050', '#15395a', '#33285f', '#1a0d30']) + lg('niche', ['#1d6072', '#13364f', '#241f4c']) + lg('lai', ['#6d4312', '#ffe09a', '#b9802a', '#55330e'], 1, 0) + lg('laih', ['#ffe6a6', '#c89234', '#6d4312'])
    + lg('bois', ['#8a4a3a', '#3c1a24']) + lg('pap', ['#fffaec', '#ecdcbc']) + lg('or', ['#ffd27a', '#d98a24']) + lg('rose', ['#ff9fd0', '#cc3f8c']) + lg('vert', ['#8ff0c0', '#2fa873']) + lg('violet', ['#d9c8ff', '#8c6ad8']) + lg('nuit', ['#102f45', '#0a1a2c'])
    + halo('or', OR, 0.35) + halo('rg', RG, 0.5) + halo('ve', VE, 0.55) + halo('te', TE, 0.4);

  /* ---------- La salle et les objets de la poste ---------- */
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));
  const tuyau = (d, e = 20) => L(d, O, e + 6) + L(d, '#8a5a1c', e) + L(d, '#d9a03e', e * 0.66) + L(d, '#ffe6a6', e * 0.2, 'transform="translate(-2 -3)"');
  const bride = (x, y, e = 20) => R(x - 8, y - e * 0.8, 16, e * 1.6, U('laih'), `rx="4" ${ct(2.5)}`);
  /* Le comptoir de poste, dessus à la hauteur y. */
  const comptoir = (W, H, y) => R(-10, y, W + 20, H - y + 10, U('bois')) + R(-10, y - 12, W + 20, 16, U('bois'), ct(3)) + L(`M0 ${y - 8}H${W}`, '#e0a06a', 3) + R(-10, y + 5, W + 20, 5, '#b9802a')
    + many(Math.ceil(W / 130) + 1, (i) => R(i * 130 - 20, y + 22, 108, H - y - 34, '#2c101a', 'rx="6" stroke="#b9802a" stroke-width="2.5"') + C(i * 130 + 34, y + 22 + (H - y - 34) / 2, 8, U('lai'), ct(2)));
  /* La capsule : un cylindre de laiton aux bagues rouges, centrée. */
  const capsule = (s = 1, dedans = '') => K(0, 0, s, R(-50, -20, 100, 40, U('laih'), `rx="20" ${ct(3)}`) + R(-36, -23, 14, 46, '#a23a3a', `rx="4" ${ct(2.5)}`) + R(22, -23, 14, 46, '#a23a3a', `rx="4" ${ct(2.5)}`) + R(-18, -8, 36, 16, '#1a0b1e', 'rx="4"') + L('M-40-12H40', '#fff6d0', 3) + dedans);
  const enveloppe = (s = 1, sceau = '#c0392b') => K(0, 0, s, R(-40, -26, 80, 52, U('pap'), `rx="4" ${ct(3)}`) + L('M-38-24L0 6 38-24M-38 24L-12-2M38 24L12-2', '#b39a70', 2.5) + C(0, 5, 9, sceau, ct(2)));
  /* Une feuille de parchemin avec son bandeau, centrée. */
  const feuille = (w, h, titre, teinte = 'or', s = 24) => R(-w / 2 + 8, -h / 2 + 10, w, h, '#041018', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('pap'), `rx="10" ${ct(3)}`) + (titre ? F(`M${-w / 2} ${-h / 2 + 46}V${-h / 2 + 10}q0-10 10-10H${w / 2 - 10}q10 0 10 10V${-h / 2 + 46}Z`, U(teinte), ct(3)) + T(0, -h / 2 + 32, titre, { s, f: '#1e0f33', w: 900, max: w - 20 }) : '');
  const traits = (x, y, l, q = 2, c = '#8b7690') => many(q, (i) => L(`M${x} ${y + i * 16}h${n(l * (i % 2 ? 0.72 : 1))}`, c, 6));
  /* Un cadre de laiton riveté autour d'un fond de nuit. */
  const cadre = (w, h) => R(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, U('lai'), `rx="20" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('nuit'), `rx="12" ${ct(3)}`) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (w / 2 + 6), b * (h / 2 + 6), 4, '#fff0c0', ct(1.5))).join('');
  /* Un terme officiel, sur sa plaque de laiton. */
  const terme = (mot, sous, c, w) => cadre(w, 96) + T(0, 6, mot, { s: 40, f: c, w: 900, max: w - 20 }) + T(0, 36, sous, { s: 19, w: 600, max: w - 16 });
  const tampon = (txt, c = '#c0264a', s = 32, rot = -8) => { const l = txt.length * s * 0.6 + 30; return `<g transform="rotate(${rot})">${R(-l / 2, -s * 0.9, l, s * 1.7, PA, `rx="8" stroke="${c}" stroke-width="5"`)}${T(0, s * 0.3, txt, { s, f: c, w: 900 })}</g>`; };
  const piece = (r = 14) => C(0, 0, r, '#ffc83d', ct(2.5)) + T(0, r * 0.42, '$', { s: r * 1.3, f: '#7a4a08', w: 900 });
  const manometre = (r, aiguille = '') => C(0, 0, r, U('lai'), ct(3)) + C(0, 0, r * 0.76, '#fdf1d6', ct(2)) + many(9, (i) => { const t = Math.PI * (0.85 + i * 0.1625); return L(`M${n(Math.cos(t) * r * 0.52)} ${n(Math.sin(t) * r * 0.52)}L${n(Math.cos(t) * r * 0.66)} ${n(Math.sin(t) * r * 0.66)}`, '#4a2a30', 2); }) + aiguille + C(0, 0, r * 0.1, O);
  /* Une fiche du classeur. */
  const mini = (vide) => R(-11, -14, 22, 28, vide ? '#ff8a9a' : U('pap'), `rx="3" ${ct(1.8)}`) + (vide ? '' : L('M-6-6H6M-6 0H6M-6 6H2', '#8b7690', 2.5));

  /* ---------- Le décor permanent : la grande salle de tri ---------- */
  const fond = ({ W, H, tel }) => {
    const h = des(41);
    const casiers = (x0, y0, nx, ny) => many(nx * ny, (i) => { const x = x0 + (i % nx) * 46, y = y0 + Math.floor(i / nx) * 40; return R(x, y, 40, 34, '#0a2c3c', 'rx="4"') + R(x, y + 29, 40, 5, '#25647a', 'opacity=".6"') + (h() < 0.5 ? R(x + 6, y + 17 + h() * 5, 27, 9, ['#d9c9a0', '#a9d8e2', '#d99a55'][Math.floor(h() * 3)], 'opacity=".45" rx="1"') : ''); });
    const arche = (x, y, l, ht) => F(`M${x} ${y + ht}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + ht}`, U('niche')) + L(`M${x} ${y + ht}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + ht}`, '#c98a26', 6, 'opacity=".45"');
    const arches = tel ? arche(20, 120, 200, 600) + arche(260, 120, 200, 600) : arche(20, 90, 250, 450) + arche(355, 60, 250, 480) + arche(690, 90, 250, 450);
    const haut_ = L(`M-10 58H${W + 10}`, O, 14) + L(`M-10 58H${W + 10}`, '#8a5a1c', 9) + L(`M-10 55H${W + 10}`, '#ffe6a6', 2, 'opacity=".7"') + many(Math.ceil(W / 190), (i) => bride(90 + i * 190, 58, 10)) + L(`M0 58H${W}`, '#fff6d0', 4, 'stroke-dasharray="3 74" data-amb="dash" data-m="150" data-p="1" data-ph="0"');
    return { html: R(-10, -10, W + 20, H + 20, U('mur')) + arches + casiers(tel ? -14 : 8, tel ? 420 : 300, tel ? 3 : 4, 5) + casiers(tel ? 360 : 768, tel ? 420 : 300, tel ? 3 : 4, 5) + lueur(W / 2, H * 0.42, W * 0.55, H * 0.4, 'or') + haut_ };
  };

  const qui = (x, y, h, a, q, nom, o = {}) => IN(x, y, a, perso(q, h) + (nom ? G(0, 2, plaque(nom, '', 19)) : ''), 'rise', o);
  /* Une bulle claire, le bec en (0,0). */
  const dit = (txt, c, cote = 'g', s = 20) => FM.bulle(txt, c, cote, s);
  const plans = {};

  /* 1. Le classeur aux six fiches vides, et le tableau tout vert. */
  plans['Tout est vert'] = ({ k, W, H, tel }) => {
    const sol = tel ? 622 : 452;
    const gx = tel ? 240 : 394, gy = tel ? 372 : 270, pas = tel ? 27 : 26, ligne = tel ? 31 : 27;
    const vides = [13, 27, 44, 58, 72, 91];
    const grille = R(-pas * 5 - 14, -ligne * 5 - 14, pas * 10 + 28, ligne * 10 + 28, U('bois'), `rx="12" ${ct(3.5)}`) + many(100, (i) => { const x = -pas * 4.5 + (i % 10) * pas, y = -ligne * 4.5 + Math.floor(i / 10) * ligne; return `<g data-id="f${i}" opacity="0">${G(x, y, mini(false))}</g>` + (vides.includes(i) ? `<g data-id="v${i}" opacity="0">${G(x, y, mini(true))}</g>` : ''); });
    const bx = tel ? 240 : 736, by = tel ? 142 : 196, bw = tel ? 420 : 300, bh = tel ? 112 : 220;
    const lampes = many(3, (i) => G((i - 1) * 64, tel ? 30 : 20, C(0, 0, 30, U('h-ve')) + C(0, 0, 15, U('vert'), ct(3))));
    const tableau = cadre(bw, bh) + T(0, -bh / 2 + 30, 'Tableau de bord', { s: 22, f: OR }) + (tel ? `<g transform="translate(-150 14) scale(.5)">${lampes}</g>` : lampes) + `<g data-fx="stamp" data-a="${k.erreur}">${T(tel ? 70 : 0, tel ? 22 : 92, 'Erreurs : 0', { s: tel ? 34 : 36, f: VE, w: 900 })}</g>`;
    return {
      html: comptoir(W, H, sol)
        + IN(gx, gy, k.fiche - 1.2, grille, 'rise')
        + IN(W / 2, tel ? 100 : 98, 0.4, chip(tel ? 'Une fiche par contrat|de fromager' : 'Une fiche pour chaque contrat de fromager', OR, 22), 'pop', { z: k.vides - 0.3 })
        + qui(tel ? 66 : 116, tel ? 704 : 500, tel ? 160 : 200, 0.2, 'robot', 'Claude', { z: k.virginie - 0.4 })
        + qui(tel ? 66 : 116, tel ? 704 : 500, tel ? 170 : 215, k.virginie, 'virginie', 'Virginie')
        + qui(tel ? 414 : 866, tel ? 704 : 500, tel ? 160 : 195, k.albert, 'albert', 'Albert')
        + IN(tel ? 240 : 680, tel ? 586 : 340, k.vides, chip('6 fiches vides sur 100', RG, 24), 'stamp', { z: k.redemande - 0.3 })
        + IN(bx, by, k.tableau - 0.3, tableau, 'drop')
        + IN(tel ? 340 : 780, tel ? 522 : 340, k.vert - 0.2, dit('Bah, tout est vert.', VE, 'd', 20), 'pop', { z: k.monde })
        + IN(tel ? 240 : 736, tel ? 240 : 340, k.redemande, chip(tel ? 'Fiche vide ? On redemande' : 'Fiche vide ? On redemande', JA, 22), 'pop', { z: k.facture - 0.2 })
        + many(3, (i) => IN(tel ? 120 + i * 120 : 668 + i * 70, tel ? 590 : 430, k.trois - 0.3 + i * 0.45, capsule(tel ? 0.8 : 0.62) + G(0, tel ? -40 : -34, T(0, 0, `× ${i + 1}`, { s: 24, f: JA, w: 900 })), 'pop', { z: k.facture - 0.2 }))
        + IN(tel ? 240 : 680, tel ? 560 : 408, k.facture, feuille(220, tel ? 96 : 96, '') + T(0, -14, 'La facture', { s: 22, f: EN }) + T(0, 30, '+ 15 %', { s: 44, f: '#b0204a', w: 900 }), 'drop')
        + IN(tel ? 240 : 680, tel ? 646 : 340, k.restent, chip('Les fiches restent vides', RG, 23), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 100; i++) { const f = $('f' + i); if (!f) continue; const on = t > k.fiche - 0.6 + i * 0.028, vide = vides.includes(i) && t >= k.vides + vides.indexOf(i) * 0.12; f.style.opacity = on && !vide ? 1 : 0; const v = $('v' + i); if (v) { v.style.opacity = vide ? (0.6 + 0.4 * Math.abs(Math.sin(t * 2.4))) : 0; } }
      },
    };
  };

  /* La lettre de requête, ligne à ligne : la grande feuille REQUÊTE. */
  const bloc = (y, w, h, fond_, titre, txt, c, a, o = {}) => IN(o.x || 0, y, a, R(-w / 2, -h / 2, w, h, fond_, `rx="12" ${ct(2.5)}`) + T(-w / 2 + 14, -h / 2 + 22, titre, { s: 19, f: c, w: 900, a: 'start', p: 'font-family="monospace"' }) + T(-w / 2 + 14, h / 2 - 11, txt, { s: 20, f: EN, w: 700, a: 'start', max: w - 26 }), 'gauche');

  /* 2. L'expert au guichet oublie tout ; chaque enveloppe emporte le dossier entier. */
  plans['Un expert par courrier'] = ({ k, W, H, tel }) => {
    const sol = tel ? 616 : 446;
    const ax = tel ? 80 : 150, ex = tel ? 400 : 810, ph = tel ? 190 : 250, py = tel ? 616 : 446;
    const ty = tel ? 300 : 142;
    const tube = tuyau(`M${ax} ${py - ph - 20}V${ty}H${ex}V${py - ph - 20}`, 26) + bride(ax, py - ph - 24, 26) + bride(ex, py - ph - 24, 26);
    const sw = tel ? 440 : 450, sh = tel ? 490 : 430, sx = W / 2, sy = tel ? 352 : 295;
    const bw = sw - 40;
    const souvenir = C(0, 0, 1, 'none') + EL(0, 0, 70, 46, PA, ct(3)) + C(36, 48, 10, PA, ct(2.5)) + enveloppe(0.9);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.enveloppe - 0.2}">${comptoir(W, H, sol)}${tube}`
        + qui(ax, py - 4, ph, 0.3, 'albert', '') + IN(ax, py + 34, 0.3, plaque('Albert', '', 20), 'rise')
        + qui(ex, py - 4, ph, k.expert, 'expert', '') + IN(ex, py + 34, k.expert, plaque('L’expert', '', 20), 'rise')
        + `<g data-id="lettre" opacity="0">${capsule(0.9, enveloppe(0.4))}</g>`
        + IN(W / 2, tel ? 110 : 98, k.courrier - 0.6, chip('Claude : un expert à qui on écrit', OR, tel ? 21 : 24), 'pop', { z: k.brillant - 0.2 })
        + IN(W / 2, tel ? 110 : 98, k.brillant, chip('Il est brillant…', VE, 26), 'pop', { z: k.oublie - 0.2 })
        + IN(W / 2, tel ? 110 : 98, k.oublie, chip('…mais il oublie tout', RG, 28), 'stamp')
        + `<g data-id="memo" opacity="0">${souvenir}</g></g>`
        + `<g data-fx="fade" data-a="${k.enveloppe - 0.2}">${comptoir(W, H, tel ? 640 : 500)}`
        + (tel ? '' : qui(108, 496, 220, k.enveloppe, 'albert', 'Albert') + qui(852, 496, 220, k.enveloppe + 0.3, 'expert', 'L’expert'))
        + '<g data-id="doc">' + IN(sx, sy, k.enveloppe, feuille(sw, sh, '', 'or') + F(`M${-sw / 2} ${-sh / 2 + 62}V${-sh / 2 + 10}q0-10 10-10H${sw / 2 - 10}q10 0 10 10V${-sh / 2 + 62}Z`, U('or'), ct(3)) + T(0, -sh / 2 + 30, 'REQUÊTE', { s: 28, f: '#1e0f33', w: 900 }) + T(0, -sh / 2 + 54, 'le dossier entier, à chaque fois', { s: 19, f: '#1e0f33' }), 'drop')
        + IN(sx, sy - sh / 2, 0, '<g></g>', 'fade')
        + bloc(sy - sh / 2 + 108, bw, 62, '#ffe09a', 'system', 'Tu remplis les fiches des fournisseurs.', BR, k.system, { x: sx })
        + bloc(sy - sh / 2 + 180, bw - 60, 62, '#ffe3ae', 'user', 'Quel est le préavis du contrat ?', '#7c4608', k.user, { x: sx - 30 })
        + bloc(sy - sh / 2 + 250, bw - 60, 62, '#e4d6fa', 'assistant', 'Trois mois.', '#43277a', k.assistant, { x: sx + 30 })
        + bloc(sy - sh / 2 + 320, bw - 60, 62, '#ffe3ae', 'user', 'Et la garantie ?', '#7c4608', k.dernier - 0.4, { x: sx - 30 })
        + bloc(sy - sh / 2 + 392, bw, 62, '#ffd4e8', 'max_tokens', '4 000 : la taille de la réponse', '#8c1e59', k.feuille, { x: sx })
        + IN(sx, sy - sh / 2 + 392, k.tete, AMB('pulse', 0.03, 0.9, R(-bw / 2 - 8, -39, bw + 16, 78, 'none', `rx="16" stroke="${RG}" stroke-width="6"`)), 'pop', { z: k.retient }) + '</g>'
        + IN(W / 2, tel ? 260 : 190, k.retient, many(3, (i) => G((i - 1) * (tel ? 130 : 170), 0, enveloppe(1.2) + G(0, 52, T(0, 0, `appel ${i + 1}`, { s: 21, f: PA })) + `<g data-fx="stamp" data-a="${k.retient + 0.9 + i * 0.4}">${G(0, -4, ko(18))}</g>`)), 'rise')
        + IN(W / 2, tel ? 430 : 360, k.stateless - 0.3, terme('Stateless', 'il ne retient rien d’un appel à l’autre', JA, tel ? 400 : 480), 'stamp') + '</g>',
      tick(t, $) {
        const l = $('lettre'); if (l) {
          const y0 = py - ph - 20;
          const trajet = (p) => (p < 0.25 ? [ax, lerp(y0, ty, p / 0.25)] : p < 0.75 ? [lerp(ax, ex, (p - 0.25) / 0.5), ty] : [ex, lerp(ty, y0, (p - 0.75) / 0.25)]);
          const aller = pr(t, k.courrier - 0.5, 1.8, E.lin), retour = pr(t, k.brillant + 0.5, 1.8, E.lin);
          const p = retour > 0 ? 1 - retour : aller, [x, y] = trajet(p);
          l.setAttribute('transform', `translate(${n(x)} ${n(y)})${y !== ty ? ' rotate(90)' : ''}`); l.style.opacity = (aller > 0 && aller < 1) || (retour > 0 && retour < 1) ? 1 : 0;
        }
        const m = $('memo'); if (m) { const q = pr(t, k.oublie, 1.4, E.io); m.setAttribute('transform', `translate(${n(ex - (tel ? 100 : 130))} ${n((tel ? 370 : 240) - q * 60)}) scale(${n(1 + q * 0.5)})`); m.style.opacity = t > k.brillant + 1.6 ? 1 - q : 0; }
        const v = $('doc'); if (v) v.style.opacity = 1 - 0.86 * pr(t, k.retient - 0.2, 0.5);
      },
    };
  };

  /* 3. La pile qui grossit à chaque lettre, les jauges, le brouillon, les deux tiroirs du budget. */
  plans['Le dossier qui grossit'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 466;
    const page = (i) => G((i % 3) * 3 - 3, -i * (tel ? 17 : 17), R(-62, -16, 124, 20, U('pap'), `rx="3" ${ct(2.5)}`) + L('M-46-6H30', '#8b7690', 4));
    const pile = (q, id) => many(q, (i) => `<g data-id="${id}${i}" opacity="0">${page(i)}</g>`);
    /* Les jauges : trois tubes de verre cerclés de laiton. */
    const jy = tel ? 530 : 420, jh = tel ? 300 : 250, jx = (i) => (tel ? 90 + i * 150 : 250 + i * 230);
    const jauge = (i, nom, v, txt, c) => R(-34, -jh - 6, 68, jh + 12, '#04141f', `rx="34" stroke="#c89234" stroke-width="7"`) + `<g data-id="j${i}">${R(-24, -Math.max(22, jh * v), 48, Math.max(22, jh * v) - 4, c, 'rx="22"')}</g>` + R(-14, -jh + 10, 8, jh - 30, '#fff', 'opacity=".18" rx="4"') + G(0, 42, T(0, 0, nom, { s: 21, f: PA })) + G(0, -jh - 24, `<g data-fx="pop" data-a="${[k.ecrits, k.lus, k.double + 1][i]}">${T(0, 0, txt, { s: 30, f: [OR, VI, RS][i], w: 900 })}</g>`);
    const tiroir = (titre, c) => R(-(tel ? 105 : 120), -70, tel ? 210 : 240, 140, U('bois'), `rx="10" ${ct(3.5)}`) + R(-(tel ? 90 : 104), -54, tel ? 180 : 208, 54, PA, `rx="6" ${ct(2.5)}`) + T(0, -32, titre, { s: 21, f: EN, w: 900, max: tel ? 170 : 196 }) + C(0, 32, 13, U('lai'), ct(2.5)) + R(-(tel ? 105 : 120), -74, tel ? 210 : 240, 8, c, 'rx="4"');
    const brouillon = (() => many(3, (i) => G([-46, 6, 52][i], [-6, 14, -12][i], F('M-30-22L-8-30 22-26 34-4 24 22-4 30-30 18-36-4Z', U('violet'), ct(3)) + L('M-20-10L8-4M-16 6l30 8M-4-20l10 10', '#43277a', 3))))();
    return {
      html: comptoir(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.vingt - 0.3}">`
        + IN(W / 2, tel ? 110 : 102, k.paie - 0.4, chip('L’expert se paie à la lecture', OR, 26), 'stamp')
        + qui(tel ? 240 : 150, tel ? 370 : 462, tel ? 170 : 240, 0.2, 'expert', '')
        + IN(tel ? 120 : 420, sol - 14, k.premiere, K(0, 0, 1.25, pile(1, 'a')) + G(0, 44, T(0, 0, '1re lettre : 1 page', { s: 21, f: PA })), 'rise')
        + IN(tel ? 360 : 700, sol - 14, k.dixieme, K(0, 0, 1.25, pile(10, 'b')) + G(0, 44, T(0, 0, '10e lettre : il relit tout', { s: 21, f: JA })), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.vingt - 0.3}" data-z="${k.courtes - 0.3}">`
        + IN(W / 2, tel ? 112 : 100, k.vingt, chip(tel ? 'Une conversation de|20 messages (exemple)' : 'Une conversation de 20 messages (exemple)', OR, 23), 'pop', { z: k.double - 0.2 })
        + IN(W / 2, tel ? 112 : 100, k.double, chip(tel ? 'Deux fois plus longue :|lecture × 3' : 'Deux fois plus longue : la lecture est multipliée par trois', RS, 24), 'stamp')
        + IN(jx(0), jy, k.vingt, jauge(0, 'écrits', 0.03, '12 000', U('or')), 'rise')
        + IN(jx(1), jy, k.vingt + 0.3, jauge(1, 'lus', 0.316, '276 000', U('violet')), 'rise')
        + IN(jx(2), jy, k.double, jauge(2, tel ? 'lus, × 2' : 'lus, 40 messages', 1, '872 000', U('rose')), 'rise')
        + IN(tel ? 390 : 825, jy - jh * 0.5, k.triple, tampon('× 3', '#c0264a', 38), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.courtes - 0.3}" data-z="${k.brouillon - 0.4}">`
        + IN(W / 2, tel ? 112 : 102, k.courtes, chip('Réponses courtes : deux gains', VE, 26), 'stamp')
        + IN(tel ? 240 : 270, tel ? 260 : 280, k.ecriture, feuille(230, 150, 'à l’écriture', 'vert') + traits(-80, -6, 110, 2) + G(70, 38, piece(22)), 'drop')
        + IN(tel ? 240 : 690, tel ? 460 : 280, k.relecture, feuille(230, 150, 'à chaque relecture', 'vert', 22) + many(3, (i) => G(-50 + i * 46, 30, piece(20))) + traits(-80, -6, 160, 1), 'drop') + '</g>'
        + `<g data-fx="fade" data-a="${k.brouillon - 0.4}" data-z="${k.leon - 0.3}">`
        + qui(tel ? 240 : 250, tel ? 616 : 462, tel ? 220 : 260, k.brouillon - 0.4, 'expert', '')
        + IN(tel ? 240 : 610, tel ? 350 : 300, k.brouillon, K(0, 0, 1.4, brouillon), 'pop')
        + IN(W / 2, tel ? 140 : 120, k.brouillon, terme('Thinking', 'son brouillon, dans ce qu’il écrit', VI, tel ? 380 : 420), 'stamp')
        + IN(tel ? 240 : 610, tel ? 470 : 426, k.paye, chip('Facturé, même sans le voir', JA, 24), 'stamp')
        + many(4, (i) => `<g data-id="p${i}" opacity="0">${piece(16)}</g>`) + '</g>'
        + `<g data-fx="fade" data-a="${k.leon - 0.3}">`
        + qui(tel ? 66 : 100, tel ? 704 : 506, tel ? 160 : 200, k.leon, 'leon', 'Léon')
        + qui(tel ? 414 : 860, tel ? 704 : 506, tel ? 160 : 200, k.part - 0.5, 'albert', 'Albert')
        + IN(W / 2, tel ? 112 : 100, k.budget, chip('Léon réclame un budget', OR, 25), 'pop', { z: k.moyenne - 0.2 })
        + IN(W / 2, tel ? 320 : 280, k.budget, feuille(220, 150, 'Budget', 'or') + T(0, 40, '?', { s: 62, f: EN, w: 900 }), 'drop', { z: k.part - 0.3 })
        + IN(tel ? 128 : 345, tel ? 300 : 270, k.part, tiroir('Conversations|courtes', VE) + G(0, -104, K(0, 0, 0.8, page(0))), 'drop')
        + IN(tel ? 352 : 615, tel ? 300 : 270, k.part + 0.5, tiroir('Conversations|longues', RG) + G(0, -104, many(5, (i) => K(0, 0, 0.8, page(i)))), 'drop')
        + IN(W / 2, tel ? 112 : 100, k.moyenne, chip(tel ? 'Une moyenne cacherait|tout ça' : 'Une moyenne cacherait tout ça', RG, 26), 'stamp')
        + IN(W / 2, tel ? 470 : 418, k.moyenne, feuille(tel ? 220 : 220, 74, '') + T(0, 9, 'la moyenne', { s: 26, f: EN }) + DRAW('M-80 18L80-18', RG, 9, k.moyenne + 0.5, 0.4), 'pop') + '</g>',
      tick(t, $) {
        const a0 = $('a0'); if (a0) a0.style.opacity = t > k.premiere ? 1 : 0;
        for (let i = 0; i < 10; i++) { const p = $('b' + i); if (p) { const a = k.dixieme + i * 0.17, q = pr(t, a, 0.4, E.out); p.style.opacity = t > a ? 1 : 0; p.setAttribute('transform', `translate(0 ${n(-(1 - q) * 80)})`); } }
        [[0, k.ecrits - 0.5, 0.03], [1, k.lus - 0.3, 0.316], [2, k.double + 0.2, 1]].forEach(([i, a, v]) => { const g = $('j' + i); if (g) g.setAttribute('transform', `scale(1 ${pr(t, a, 1.4, E.io).toFixed(3)})`); });
        for (let i = 0; i < 4; i++) { const p = $('p' + i); if (!p) continue; const q = (((t - k.paye) * 0.6 + i / 4) % 1 + 1) % 1; p.setAttribute('transform', `translate(${n((tel ? 180 : 520) + i * 44)} ${n((tel ? 530 : 370) + q * 70)})`); p.style.opacity = t > k.paye && !tel ? 1 - q : 0; }
      },
    };
  };

  /* 4. Trois guichets d'erreur, et le 200 qui ne dit rien du contenu. */
  plans['L\'enveloppe'] = ({ k, W, H, tel }) => {
    const sol = tel ? 622 : 466;
    const y0 = tel ? 330 : 300, xa = tel ? 70 : 180, xb = tel ? 410 : 780;
    const guichet = (code, c, titre, action, corps) => cadre(tel ? 440 : 270, tel ? 150 : 340) + (tel
      ? G(-142, -14, T(0, 0, code, { s: 48, f: c, w: 900 })) + G(-142, 36, corps(0.62)) + T(62, titre.includes('|') ? -34 : -20, titre, { s: 21, max: 270 }) + T(62, 38, action, { s: 23, f: c, max: 270 })
      : T(0, -104, code, { s: 60, f: c, w: 900 }) + G(0, -14, corps(1)) + T(0, titre.includes('|') ? 74 : 86, titre, { s: 20, max: 250 }) + T(0, 132, action, { s: 23, f: c, max: 250 }));
    const mal = (s) => K(0, 0, s, feuille(100, 90, '') + L('M-34-20q10-14 20 0t20 0M-30 6l50 14M20 0L-26 26', '#c0264a', 5));
    const flot = (s) => K(0, 0, s, [[-44, 14, -20], [-10, -22, 14], [36, 8, 26], [6, 24, -8], [-36, -20, 8], [42, -26, -14]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${enveloppe(0.62)}</g>`).join(''));
    const poste = (s) => K(0, 0, s, R(-52, -22, 104, 62, U('bois'), ct(3)) + F('M-62-22L0-56 62-22Z', U('laih'), ct(3)) + R(-12, 6, 24, 34, '#1a0b1e') + [[-56, 30, -30], [58, 26, 24], [-40, -30, -12], [36, -34, 18], [2, -2, 6]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${enveloppe(0.42)}</g>`).join(''));
    const pos = (i) => (tel ? [240, 190 + i * 166] : [175 + i * 305, 300]);
    return {
      html: comptoir(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.c400 - 0.4}">`
        + IN(W / 2, tel ? 110 : 98, k.vides, chip('Revenons aux fiches vides', RG, 25), 'pop', { z: k.http - 0.3 })
        + tuyau(`M${xa} ${y0 - 40}H${xb}`, 24) + tuyau(`M${xa} ${y0 + 40}H${xb}`, 24) + bride(xa + 20, y0 - 40, 24) + bride(xb - 20, y0 + 40, 24)
        + qui(tel ? 66 : 104, sol - 4, tel ? 150 : 170, 0.3, 'albert', '')
        + `<g data-id="cap" opacity="0">${capsule(0.8, enveloppe(0.36))}</g>`
        + IN(W / 2, tel ? 486 : 408, k.tableau, cadre(tel ? 330 : 380, 70) + T(-22, 9, 'Aller-retour de l’enveloppe', { s: 21 }) + `<g data-fx="stamp" data-a="${k.aller + 0.3}">${G(tel ? 136 : 160, 0, ok(18))}</g>`, 'rise')
        + IN(W / 2, tel ? 150 : 130, k.http, terme('Code HTTP', 'l’enveloppe est-elle arrivée ?', JA, tel ? 370 : 420), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.c400 - 0.4}" data-z="${k.dure - 0.3}">`
        + IN(...pos(0), k.c400, guichet('400', RG, 'Ta lettre est mal remplie', 'corrige-la', mal), 'drop')
        + IN(...pos(1), k.c429, guichet('429', JA, 'Le plus souvent :|trop de courrier', 'attends, recommence', flot), 'drop')
        + IN(...pos(2), k.c529, guichet('529', VI, 'Le bureau de poste déborde', 'réessaie plus tard', poste), 'drop')
        + IN(tel ? 440 : 270, tel ? 118 : 150, k.corrige, ok(22), 'stamp')
        + IN(tel ? 428 : 576, tel ? 320 : 150, k.attends, K(0, 0, 1, C(0, 0, 25, PA, ct(3)) + AMB('spin', 90, 1, L('M0 0V-17', RG, 5)) + L('M0 0H12', EN, 4) + C(0, 0, 3, EN)), 'pop')
        + IN(W / 2, tel ? 680 : 512, k.corrige - 1.4, chip(tel ? 'La renvoyer telle quelle : inutile' : 'La renvoyer telle quelle ne sert à rien', RG, 21), 'rise', { z: k.c429 - 0.2 })
        + IN(W / 2, tel ? 680 : 512, k.reessaie, chip('Un peu plus tard à chaque fois', VI, 21), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.dure - 0.3}" data-z="${k.sauf - 0.3}">`
        + IN(W / 2, tel ? 112 : 100, k.dure, chip('Si ça dure, on arrête d’insister', JA, 24), 'stamp')
        + tuyau(tel ? 'M240 600V420Q240 340 130 340V280' : 'M480 470V360Q480 300 270 300V260', 24) + tuyau(tel ? 'M240 420Q240 340 350 340V280' : 'M480 360Q480 300 690 300V260', 24)
        + IN(tel ? 120 : 270, tel ? 220 : 200, k.dure, cadre(tel ? 180 : 230, 90) + T(0, 10, 'Modèle habituel', { s: 21, max: tel ? 164 : 210 }) + `<g data-fx="stamp" data-a="${k.dure + 0.8}">${G(0, -46, ko(26))}</g>`, 'pop')
        + IN(tel ? 360 : 690, tel ? 220 : 200, k.autre, cadre(tel ? 196 : 230, 90) + T(0, 0, 'Autre modèle', { s: 23, f: VE }) + T(0, 30, 'testé avant la panne', { s: 19, max: tel ? 188 : 210 }), 'pop')
        + `<g data-id="sec" opacity="0">${capsule(0.8, enveloppe(0.36))}</g></g>`
        + `<g data-fx="fade" data-a="${k.sauf - 0.3}">`
        + many(6, (i) => IN(tel ? 100 + (i % 3) * 140 : 150 + i * 132, tel ? 250 + Math.floor(i / 3) * 110 : 270 + (i % 2) * 26, k.sauf + i * 0.12, enveloppe(1.3) + `<g data-fx="stamp" data-a="${k.c200 + i * 0.1}">${G(6, 4, tampon('200', '#127a4c', 25, -12))}</g>`, 'drop'))
        + IN(W / 2, tel ? 120 : 110, k.sauf, chip(tel ? 'Les fiches vides :|toutes le même code' : 'Les fiches vides portaient toutes le même code', RG, 25), 'pop')
        + IN(W / 2, tel ? 486 : 404, k.c200 + 0.3, neon(0, 0, '200', 90, VE), 'stamp')
        + IN(W / 2, tel ? 566 : 460, k.arrivee, chip(tel ? 'Bien arrivée.|Mais que dit la lettre ?' : 'Bien arrivée. Mais que dit la lettre ?', TE, 25), 'stamp') + '</g>',
      tick(t, $) {
        const c = $('cap'); if (c) { const p = pr(t, k.aller - 1.8, 1.4, E.io), q = pr(t, k.aller - 0.2, 1.4, E.io); c.setAttribute('transform', `translate(${n(q > 0 ? lerp(xb - 40, xa + 40, q) : lerp(xa + 40, xb - 40, p))} ${q > 0 ? y0 + 40 : y0 - 40})`); c.style.opacity = t > k.aller - 1.8 && q < 1 ? 1 : 0; }
        const s = $('sec'); if (s) { const p = pr(t, k.autre + 0.3, 1.8, E.io), x = tel ? lerp(240, 350, cl(p * 1.6 - 0.4)) : lerp(480, 690, cl(p * 1.6 - 0.4)), y = tel ? lerp(590, 300, p) : lerp(460, 270, p); s.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(-70)`); s.style.opacity = t > k.autre + 0.3 && p < 1 ? 1 : 0; }
      },
    };
  };

  /* 5. On ouvre les enveloppes : la dernière ligne dit pourquoi. */
  plans['La dernière ligne'] = ({ k, W, H, tel }) => {
    const sol = tel ? 634 : 486;
    const cx = W / 2;
    const lettre = (() => { const w = tel ? 430 : 520, h = tel ? 390 : 340; return feuille(w, h, 'RÉPONSE', 'rose', 28) + T(-w / 2 + 28, -h / 2 + 84, 'Fournisseur : …', { s: 22, f: EN, a: 'start' }) + traits(-w / 2 + 28, -h / 2 + 112, w - 90, tel ? 10 : 7) + L(`M${-w / 2 + 20} ${h / 2 - 76}H${w / 2 - 20}`, '#c9b38c', 3, 'stroke-dasharray="8 7"') + `<g data-fx="fade" data-a="${k.derniere}">${R(-w / 2 + 16, h / 2 - 62, w - 32, 46, '#ffe09a', `rx="10" ${ct(3)}`)}${T(0, h / 2 - 31, 'stop_reason : …', { s: 27, f: EN, w: 900, p: 'font-family="monospace"' })}</g>`; })();
    const ligne = (v, c, w) => R(-w / 2, -26, w, 52, c, `rx="26" ${ct(3)}`) + T(0, 9, v, { s: 26, f: '#14081f', w: 900, p: 'font-family="monospace"', max: w - 20 });
    const sh = tel ? 340 : 300, sw = tel ? 220 : 270, fx = tel ? 124 : 290, fy = tel ? 300 : 272;
    /* La feuille qui se remplit de brouillon. */
    const pleine = feuille(sw, sh, 'la feuille', 'or') + `<g data-id="br">${R(-sw / 2 + 14, -sh / 2 + 56, sw - 28, sh - 124, U('violet'), `rx="10" ${ct(2.5)}`)}</g>` + T(0, -sh / 2 + 96, 'brouillon', { s: 26, f: '#1e0f33', w: 900 }) + R(-sw / 2 + 14, sh / 2 - 62, sw - 28, 48, '#ffe09a', `rx="10" ${ct(2.5)}`) + T(0, sh / 2 - 31, 'max_tokens', { s: 23, f: EN, w: 900, p: 'font-family="monospace"' });
    const grande = feuille(sw, sh + 70, 'plus grande', 'vert') + R(-sw / 2 + 14, -sh / 2 + 22, sw - 28, sh * 0.42, U('violet'), `rx="10" ${ct(2.5)}`) + T(0, -sh / 2 + 66, 'brouillon', { s: 24, f: '#1e0f33' }) + traits(-sw / 2 + 30, 30, sw - 60, 5) + T(0, sh / 2 + 10, 'la fiche tient', { s: 24, f: '#127a4c' });
    const nx = tel ? 358 : 680;
    return {
      html: comptoir(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.end - 0.3}">`
        + IN(cx, tel ? 386 : 340, k.derniere - 1.6, lettre, 'etire')
        + `<g data-id="env">${enveloppe(tel ? 3.4 : 3.8)}</g>`
        + IN(cx, tel ? 124 : 122, k.stop, terme('stop_reason', 'pourquoi il s’est arrêté', JA, tel ? 390 : 420).replace(/y="6"/, 'y="6"'), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.end - 0.3}" data-z="${k.max - 0.3}">`
        + IN(W / 2, tel ? 112 : 102, k.end, chip('Presque partout', VE, 26), 'pop')
        + many(12, (i) => IN(tel ? 76 + (i % 4) * 110 : 150 + (i % 6) * 132, tel ? 220 + Math.floor(i / 4) * 92 : 200 + Math.floor(i / 6) * 96, k.end + i * 0.08, enveloppe(1.15) + G(22, 14, ok(14)), 'drop'))
        + IN(cx, tel ? 530 : 390, k.end + 0.4, ligne('end_turn', U('vert'), 260), 'pop')
        + IN(cx, tel ? 600 : 444, k.fini, chip('« J’ai fini »', VE, 26), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.max - 0.3}" data-z="${k.refusal - 0.3}">`
        + IN(fx, fy, k.max, pleine, 'drop')
        + IN(W / 2, tel ? 96 : 90, k.max, ligne('max_tokens', U('or'), 300), 'pop', { z: k.renvoyer - 0.2 })
        + IN(nx, tel ? 250 : 200, k.pleine, chip('« Ma feuille|est pleine »', JA, tel ? 22 : 25), 'pop', { z: k.renvoyer - 0.2 })
        + IN(nx, tel ? 370 : 310, k.brouillon, chip(tel ? 'Le brouillon a|pris toute la place' : 'Le brouillon a pris|toute la place', VI, tel ? 19 : 22), 'pop', { z: k.renvoyer - 0.2 })
        + IN(nx, tel ? 470 : 400, k.brouillon + 1.6, chip('Rien pour la fiche', RG, tel ? 19 : 24), 'stamp', { z: k.renvoyer - 0.2 })
        + IN(W / 2, tel ? 96 : 92, k.renvoyer, chip(tel ? 'La même lettre :|la même feuille pleine' : 'Renvoyer la même lettre : la même feuille pleine', RG, 23), 'stamp', { z: k.grande - 0.2 })
        + IN(nx, fy, k.renvoyer + 0.6, feuille(tel ? 170 : 220, sh * 0.8, 'renvoi', 'or') + R(tel ? -70 : -95, -sh * 0.4 + 56, tel ? 140 : 190, sh * 0.8 - 74, U('violet'), `rx="10" ${ct(2.5)}`), 'droite', { z: k.grande - 0.2 })
        + IN(nx, fy + sh * 0.4 + 40, k.payee, G(-70, 0, piece(22)) + T(20, 8, 'payée 2 fois', { s: 22, f: JA }), 'pop', { z: k.grande - 0.2 })
        + IN(W / 2, tel ? 96 : 92, k.grande, chip('Il faut une feuille plus grande', VE, 25), 'stamp')
        + IN(nx, tel ? 342 : 300, k.grande, K(0, 0, tel ? 0.86 : 1, grande), 'leve') + '</g>'
        + `<g data-fx="fade" data-a="${k.refusal - 0.3}" data-z="${k.six - 0.3}">`
        + IN(W / 2, tel ? 100 : 96, k.refusal, ligne('refusal', U('rose'), 260), 'pop')
        + IN(tel ? 140 : 250, tel ? 250 : 270, k.refusal, feuille(tel ? 230 : 260, 200, 'RÉPONSE', 'rose') + traits(-90, -26, 180, 2) + `<g data-fx="stamp" data-a="${k.refuse}">${G(0, 44, tampon('je refuse', '#c0264a', 30))}</g>`, 'drop')
        + IN(tel ? 366 : 520, tel ? 250 : 270, k.agrandir, feuille(tel ? 170 : 160, 250, '') + traits(-56, -90, 110, 9) + G(0, 20, ko(42)), 'leve', { z: k.autre - 0.2 })
        + IN(tel ? 240 : 760, tel ? 616 : 478, k.autre - 0.4, K(0, 0, 1, capsule(1.3)), 'droite', { z: 1e4 })
        + IN(tel ? 120 : 640, tel ? 480 : 260, k.autre, cadre(tel ? 190 : 200, 96) + T(0, 0, 'Autre modèle', { s: 23, f: VE }) + T(0, 30, 'déjà testé', { s: 20 }), 'pop')
        + qui(tel ? 360 : 842, tel ? 560 : 400, tel ? 150 : 200, k.humain - 0.3, 'employe', 'Un humain')
        + IN(tel ? 240 : 480, tel ? 660 : 434, k.agrandir + 0.3, chip('Agrandir ne change rien', RG, 22), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.six - 0.3}" data-z="${k.sosie - 0.3}">`
        + IN(W / 2, tel ? 116 : 110, k.six, neon(0, 10, 'Voilà nos 6 %', tel ? 46 : 58, JA), 'stamp')
        + many(6, (i) => IN(tel ? 100 + (i % 3) * 140 : 150 + i * 132, tel ? 280 + Math.floor(i / 3) * 140 : 280, k.six + i * 0.14, enveloppe(1.35) + `<g data-id="vd${i}">${G(0, 66, feuille(84, 56, '') + T(0, 8, 'vide', { s: 22, f: '#c0264a' }))}</g>`, 'drop'))
        + IN(W / 2, tel ? 590 : 440, k.dedans, chip(tel ? 'Bien arrivées, mais|pas de réponse dedans' : 'Des lettres bien arrivées, mais pas de réponse dedans', TE, 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.sosie - 0.3}">`
        + IN(W / 2, tel ? 96 : 92, k.sosie, chip('Attention à un sosie', RG, 27), 'stamp')
        + IN(tel ? 128 : 250, tel ? 280 : 260, k.sosie + 0.4, feuille(tel ? 206 : 260, 260, 'Feuille pleine', 'or', 23) + R(tel ? -88 : -110, -64, tel ? 176 : 220, 180, U('violet'), `rx="10" ${ct(2.5)}`) + T(0, 36, 'réponse', { s: 24, f: '#1e0f33' }), 'gauche')
        + IN(tel ? 356 : 710, tel ? 280 : 260, k.sosie + 0.8, feuille(tel ? 206 : 260, 260, 'Dossier trop gros', 'rose', 22) + T(0, -56, 'la fenêtre de Claude', { s: 19, f: EN, max: tel ? 190 : 240 }) + `<g data-id="tas">${many(9, (i) => G((i % 2) * 8 - 4, 104 - i * 17, R(tel ? -80 : -100, -8, tel ? 160 : 200, 15, '#ffd4e8', `rx="3" ${ct(2)}`)))}</g>`, 'droite')
        + IN(tel ? 128 : 250, tel ? 470 : 444, k.sosie + 1.4, chip('relève max_tokens', JA, 20), 'rise')
        + IN(tel ? 356 : 710, tel ? 470 : 444, k.allege, chip('allège le dossier', VE, 20), 'stamp') + '</g>',
      tick(t, $) {
        const e = $('env'); if (e) { const p = pr(t, k.derniere - 1.5, 1.1, E.in); e.setAttribute('transform', `translate(${cx} ${n((tel ? 340 : 300) + p * 420)})`); e.style.opacity = 1 - pr(t, k.derniere - 0.8, 0.4); }
        const br = $('br'); if (br) { const p = pr(t, k.brouillon - 1.6, 2.6, E.io), top = -sh / 2 + 56; br.setAttribute('transform', `translate(0 ${n(top)}) scale(1 ${lerp(0.22, 1, p).toFixed(3)}) translate(0 ${n(-top)})`); }
        for (let i = 0; i < 6; i++) { const v = $('vd' + i); if (v) v.setAttribute('transform', `translate(0 ${n(Math.sin(t * 2 + i) * 3)})`); }
        const tas = $('tas'); if (tas) { const q = pr(t, k.allege, 1, E.io); [...tas.children].forEach((c, i) => { c.style.opacity = i < 3 || q < (9 - i) / 7 ? 1 : 0; }); }
      },
    };
  };

  /* 6. La politesse qui casse tout, le formulaire, le faux montant, les citations. */
  plans['Le formulaire'] = ({ k, W, H, tel }) => {
    const sol = tel ? 636 : 490;
    const mono = 'font-family="monospace"';
    const fw = tel ? 440 : 500, fh = tel ? 350 : 316, fx = W / 2, fy = tel ? 372 : 346;
    const champ = (y, nom, val, a, o = {}) => T(-fw / 2 + 26, y - 14, nom, { s: 19, f: BR, w: 900, a: 'start', p: mono }) + R(-fw / 2 + 22, y - 2, fw - 44, 46, '#fff', `rx="8" ${ct(2.5)}`) + `<g data-fx="fade" data-a="${a}">${T(-fw / 2 + 38, y + 29, val, { s: 23, f: o.f || EN, w: 800, a: 'start', max: fw - 120 })}</g>`;
    const formulaire = feuille(fw, fh, 'Fiche fournisseur', 'vert', 26) + champ(-fh / 2 + 88, 'fournisseur', 'Fromagerie Duval', k.cases + 0.4) + champ(-fh / 2 + 174, 'montant', '42 000 €', k.montant, { f: '#c0264a' }) + champ(-fh / 2 + 260, 'garantie', 'absent du document', k.absent, { f: '#6a3fb8' });
    const machine = cadre(tel ? 200 : 210, 130) + T(0, -18, 'Ton code', { s: 27, f: TE }) + G(-40, 28, AMB('spin', 60, 1, many(8, (i) => `<rect x="-5" y="-26" width="10" height="52" rx="3" fill="#c89234" transform="rotate(${i * 45})"/>`) + C(0, 0, 14, U('lai'), ct(2)))) + G(36, 32, AMB('spin', -80, 1, many(6, (i) => `<rect x="-4" y="-20" width="8" height="40" rx="2" fill="#b9802a" transform="rotate(${i * 60})"/>`) + C(0, 0, 10, U('lai'), ct(2))));
    return {
      html: comptoir(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.formulaire - 0.3}">`
        + IN(W / 2, tel ? 110 : 98, k.forme, chip('Un défaut : la forme', RG, 26), 'pop', { z: k.cassait - 0.2 })
        + qui(tel ? 70 : 120, tel ? 704 : 500, tel ? 170 : 230, 0.3, 'albert', 'Albert') + qui(tel ? 410 : 846, tel ? 704 : 500, tel ? 170 : 230, k.politesse - 1.4, 'expert', 'L’expert')
        + IN(tel ? 70 : 180, tel ? 494 : 240, k.json, dit(tel ? 'Réponds en JSON,|s’il te plaît.' : 'Réponds en JSON,|s’il te plaît.', TE, 'g', 21), 'pop')
        + IN(tel ? 240 : 540, tel ? 270 : 300, k.politesse - 0.4, feuille(tel ? 420 : 400, 150, '') + `<g data-id="poli">${R(tel ? -190 : -180, -54, tel ? 380 : 360, 40, '#ffd4e8', 'rx="8"')}${T(0, -27, 'Avec plaisir ! Voici :', { s: 24, f: '#8c1e59' })}</g>` + T(0, 38, '{ "montant": 4200 }', { s: 27, f: EN, p: mono }), 'drop')
        + IN(W / 2, tel ? 110 : 98, k.cassait, chip('…et tout casse', RG, 30), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.formulaire - 0.3}" data-z="${k.moi - 0.3}">`
        + IN(fx, fy, k.formulaire, formulaire, 'drop')
        + IN(W / 2, tel ? 110 : 88, k.cases, chip('Un schéma, avec des cases', TE, 25), 'pop', { z: k.so - 0.2 })
        + IN(W / 2, tel ? 126 : 122, k.so, terme('Structured outputs', 'la forme est tenue, à de rares exceptions près', TE, tel ? 440 : 500), 'stamp', { z: k.mentir - 0.2 })
        + IN(W / 2, tel ? 110 : 88, k.mentir, chip('Bien rempli, il peut mentir', RG, 26), 'stamp', { z: k.obligatoire - 0.2 })
        + IN(fx + fw / 2 - 46, fy - fh / 2 + 195, k.passe, ok(20), 'stamp')
        + IN(tel ? 240 : 860, tel ? 556 : 280, k.montant + 0.8, tampon(tel ? 'au lieu de 4 200 €' : '4 200 € !', '#c0264a', tel ? 24 : 28), 'stamp', { z: k.obligatoire - 0.2 })
        + IN(W / 2, tel ? 110 : 88, k.obligatoire, chip(tel ? 'Case obligatoire, info absente :|risque d’inventer' : 'Case obligatoire, info absente : il risque d’inventer', JA, 22), 'pop', { z: k.absent - 0.2 })
        + IN(W / 2, tel ? 110 : 88, k.absent, chip('Autoriser : « absent du document »', VI, tel ? 21 : 24), 'stamp')
        + qui(tel ? 240 : 110, tel ? 704 : 500, tel ? 140 : 190, k.inventer - 0.4, 'expert', '') + '</g>'
        + `<g data-fx="fade" data-a="${k.moi - 0.3}">`
        + qui(tel ? 66 : 110, tel ? 704 : 500, tel ? 160 : 220, k.moi - 0.3, 'virginie', 'Virginie')
        + IN(tel ? 60 : 130, tel ? 516 : 262, k.moi, dit(tel ? 'Il me faut|la page exacte !' : 'Il me faut la page|exacte de chaque valeur.', RS, 'g', 20), 'pop', { z: k.donc })
        + `<g data-fx="fade" data-a="${k.moi + 0.8}" data-z="${k.donc - 0.2}">`
        + IN(tel ? 128 : 465, tel ? 250 : 270, k.page, feuille(tel ? 200 : 210, 190, 'citations', 'violet') + T(0, 6, '« … »', { s: 44, f: EN }) + T(0, 60, 'page exacte', { s: 21, f: '#43277a' }), 'gauche')
        + IN(tel ? 356 : 745, tel ? 250 : 270, k.citations + 0.4, feuille(tel ? 200 : 210, 190, 'schéma', 'vert') + many(3, (i) => R(-70, -30 + i * 34, 140, 24, '#fff', `rx="5" ${ct(2)}`)), 'droite')
        + IN(tel ? 240 : 605, tel ? 252 : 270, k.citations + 0.8, T(0, 14, '+', { s: 50, f: PA, w: 900 }), 'pop')
        + IN(tel ? 240 : 565, tel ? 430 : 420, k.erreur, tampon('erreur 400', '#c0264a', 40), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.donc - 0.2}">`
        + IN(W / 2, tel ? 110 : 98, k.donc, chip(tel ? 'Les valeurs avec leurs|citations, puis ton code' : 'Albert demande les valeurs avec leurs citations', VE, 23), 'pop')
        + IN(tel ? 240 : 300, tel ? 210 : 250, k.donc + 0.4, feuille(tel ? 360 : 240, 130, '') + T(0, -18, 'valeur', { s: 25, f: EN }) + T(0, 24, '+ la page citée', { s: 23, f: '#43277a' }), 'pop')
        + IN(tel ? 240 : 565, tel ? 370 : 250, k.code - 0.5, machine, 'drop')
        + IN(tel ? 240 : 830, tel ? 530 : 250, k.code + 0.2, feuille(tel ? 240 : 200, 150, 'formulaire', 'vert') + many(2, (i) => R(-70, -10 + i * 38, 140, 28, '#fff', `rx="5" ${ct(2)}`) + G(50, 4 + i * 38, ok(10))), 'droite')
        + IN(tel ? 240 : 565, tel ? 660 : 420, k.code, chip('C’est ton code qui remplit', TE, 24), 'stamp') + '</g></g>',
      tick(t, $) {
        const p = $('poli'); if (p) { const q = t > k.cassait ? 1 : 0; p.setAttribute('transform', q ? `rotate(${n(-5 + Math.sin(t * 9) * 0.6)}) translate(0 -6)` : ''); }
      },
    };
  };

  /* 7. Le ruban de la réponse sort ligne par ligne. */
  plans['Ligne par ligne'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 490;
    const rw = tel ? 440 : 520, rx = tel ? 240 : 500, top = tel ? 210 : 200;
    const lignes = [['Le contrat 212 lie le Raclette Palace', k.ligne], ['à la Fromagerie Duval, pour deux ans,', k.premiers], ['avec un préavis de trois mois.', k.premiers + 1.2]];
    const rail = tuyau(`M${rx - rw / 2 - 20} ${top - 22}H${rx + rw / 2 + 20}`, 30) + bride(rx - rw / 2, top - 22, 30) + bride(rx + rw / 2, top - 22, 30) + R(rx - rw / 2 + 24, top - 16, rw - 48, 10, '#1a0b1e', 'rx="5"');
    const ruban = `<g data-id="ruban">${R(rx - rw / 2 + 30, top - 12, rw - 60, 100, U('pap'), `${ct(3)} data-id="pap"`)}</g>`;
    const stop = R(-rw / 2 + 46, -24, rw - 92, 48, '#ffe09a', `rx="10" ${ct(3)}`) + T(0, 9, 'stop_reason : end_turn', { s: tel ? 23 : 26, f: EN, w: 900, p: 'font-family="monospace"' });
    const ecranVide = cadre(tel ? 360 : 420, 210) + T(0, -66, 'L’écran', { s: 22, f: OR }) + many(3, (i) => G(-40 + i * 40, 10, AMB('flick', 0.85, 1.2, C(0, 0, 11, PA), i * 0.3)));
    return {
      html: comptoir(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.ligne - 0.4}">`
        + IN(W / 2, tel ? 110 : 100, k.grande, chip(tel ? 'Une longue réponse :|des minutes' : 'Une longue réponse peut prendre des minutes', OR, 23), 'pop', { z: k.vide - 0.3 })
        + IN(tel ? 240 : 430, tel ? 260 : 270, k.grande + 0.4, ecranVide, 'pop')
        + qui(tel ? 410 : 824, tel ? 704 : 500, tel ? 180 : 230, k.vide - 0.8, 'virginie', 'Virginie')
        + qui(tel ? 70 : 104, tel ? 704 : 500, tel ? 160 : 210, k.plante, 'albert', 'Albert')
        + IN(tel ? 420 : 820, tel ? 486 : 240, k.vide - 0.2, dit(tel ? 'L’écran est vide.|C’est planté ?' : 'L’écran est vide.|C’est planté, ton truc ?', RS, 'd', 21), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.ligne - 0.4}" data-z="${k.direct - 0.3}">${rail}${ruban}`
        + lignes.map(([txt, a], i) => IN(rx, top + 28 + i * 44, a, T(0, 0, txt, { s: tel ? 21 : 24, f: EN, w: 700, max: rw - 90 }), 'fade', i === 2 ? { z: k.casser } : {})).join('')
        + IN(rx, top + 176, k.derniere + 0.8, stop, 'drop', { z: k.casser })
        + IN(W / 2, tel ? 120 : 122, k.streaming, terme('Streaming', 'la lettre arrive pendant qu’il l’écrit', TE, tel ? 400 : 440), 'stamp', { z: k.derniere - 0.2 })
        + IN(W / 2, tel ? 106 : 96, k.derniere, chip(tel ? 'La dernière ligne arrive|toujours en dernier' : 'La dernière ligne arrive toujours en dernier', JA, 24), 'stamp', { z: k.avant - 0.2 })
        + IN(W / 2, tel ? 106 : 96, k.avant, chip(tel ? 'Avant elle : complète ?|On ne sait pas' : 'Avant elle, tu ne sais pas si la lettre est complète', VI, 23), 'pop', { z: k.casser - 0.2 })
        + IN(W / 2, tel ? 106 : 96, k.casser, chip('Le courrier peut casser au milieu', RG, tel ? 21 : 25), 'stamp', { z: k.relancer - 0.4 })
        + IN(W / 2, tel ? 106 : 96, k.relancer - 0.4, chip('À ton code de relancer', VE, 26), 'stamp')
        + IN(tel ? 120 : 130, tel ? 520 : 240, k.affiche - 0.3, tampon('200 OK', '#127a4c', 28), 'stamp')
        + IN(rx, top + 112, k.casser + 0.3, F('M-250-6l30-16 24 20 34-24 30 26 40-22 28 24 36-26 30 28 38-24 32 22 36-20 30 18 32-14v24l-32 16-30-18-36 22-32-22-38 24-30-28-36 26-28-24-40 22-30-26-34 24-24-20-30 16Z', '#15395a', ct(3)).replace('<path', `<path transform="scale(${(rw - 40) / 520} 1)"`), 'etire')
        + IN(tel ? 340 : 840, tel ? 520 : 400, k.relancer, capsule(1) + G(0, -50, AMB('spin', 140, 1, L('M-18 0A18 18 0 1 1 0 18M0 18l-2-12M0 18l12-4', VE, 7))), 'droite') + '</g>'
        + `<g data-fx="fade" data-a="${k.direct - 0.3}">`
        + IN(W / 2, tel ? 110 : 100, k.direct, chip('Deux destinations', OR, 26), 'pop')
        + IN(tel ? 240 : 270, tel ? 270 : 290, k.direct, cadre(tel ? 380 : 330, 190) + T(0, -54, 'À l’écran : en direct', { s: 24, f: TE }) + many(4, (i) => DRAW(`M-130 ${-20 + i * 30}h${[250, 220, 260, 150][i]}`, PA, 8, k.direct + 0.2 + i * 0.4, 0.6)), 'gauche')
        + IN(tel ? 240 : 690, tel ? 500 : 290, k.enregistre, cadre(tel ? 380 : 330, 190) + T(0, -54, 'La fiche : enregistrée', { s: 24, f: VE }) + T(0, -20, 'après la dernière ligne', { s: 21 }) + G(0, 40, K(0, 0, 1.1, feuille(110, 70, '') + traits(-38, -12, 76, 2)) + `<g data-fx="stamp" data-a="${k.apres}">${G(50, -18, ok(20))}</g>`), 'droite') + '</g>',
      tick(t, $) {
        const p = $('pap'); if (p) { const h = 20 + 30 * pr(t, k.ligne, 0.8) + 44 * pr(t, k.premiers, 0.7) + 44 * pr(t, k.premiers + 1.2, 0.7) + 78 * pr(t, k.derniere + 0.6, 0.7); p.setAttribute('height', n(h)); }
      },
    };
  };

  /* 8. La balance postale, le PDF, le courrier lent. */
  plans['Peser avant d\'envoyer'] = ({ k, W, H, tel }) => {
    const sol = tel ? 636 : 486;
    const balance = R(-90, -34, 180, 34, U('laih'), `rx="8" ${ct(3.5)}`) + R(-14, -120, 28, 88, U('lai'), ct(3)) + R(-110, -134, 220, 18, U('laih'), `rx="6" ${ct(3.5)}`);
    const cadran = G(0, -18, manometre(52, `<g data-id="aig">${L('M0 0L0-38', '#d2353f', 5)}</g>`));
    const bx = tel ? 240 : 480, by = tel ? 480 : 440;
    const page = (txt) => feuille(tel ? 180 : 200, 250, '') + T(0, -90, txt, { s: 24, f: EN, w: 900 });
    const wagon = R(-66, -70, 132, 62, U('bois'), `rx="6" ${ct(3)}`) + [-40, 0, 40].map((x, i) => G(x, -78 - (i % 2) * 8, enveloppe(0.55))).join('') + [-36, 36].map((x) => C(x, 0, 15, '#1a0b1e', ct(2)) + C(x, 0, 6, U('lai'))).join('');
    return {
      html: comptoir(W, H, sol)
        + `<g data-fx="fade" data-a="0" data-z="${k.pdf - 0.4}">`
        + qui(tel ? 70 : 130, tel ? 704 : 500, tel ? 180 : 230, 0.2, 'leon', 'Léon')
        + IN(tel ? 60 : 200, tel ? 496 : 250, k.attends - 0.2, dit(tel ? 'Payer pour découvrir|que c’est trop long ?' : 'Il faut payer pour découvrir|qu’un contrat est trop long ?', JA, 'g', 20), 'pop', { z: k.pese })
        + IN(bx, by, k.pese - 0.5, balance, 'rise') + IN(bx, by, k.pese - 0.3, cadran, 'pop')
        + IN(bx, by - 158, k.pese, enveloppe(2), 'drop')
        + IN(W / 2, tel ? 110 : 98, k.pese, chip('Non : on pèse avant de poster', VE, 25), 'stamp', { z: k.count - 0.2 })
        + IN(W / 2, tel ? 140 : 116, k.count, terme('count_tokens', 'estime ce que Claude va lire', JA, tel ? 390 : 430), 'stamp')
        + IN(tel ? 380 : 750, tel ? 250 : 330, k.gratuit, tampon('gratuit', '#127a4c', 36), 'stamp')
        + IN(tel ? 360 : 760, tel ? 640 : 440, k.travailler, chip(tel ? 'L’expert ne|travaille pas' : 'Sans le faire travailler', TE, 21), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.pdf - 0.4}" data-z="${k.vieux - 0.3}">`
        + IN(W / 2, tel ? 110 : 98, k.pdf, chip('Avec un PDF', RS, 27), 'pop')
        + IN(tel ? 130 : 300, tel ? 320 : 290, k.pdf, page('Le texte') + traits(-70, -50, 140, 9), 'drop')
        + IN(tel ? 240 : 480, tel ? 320 : 290, k.image - 0.3, T(0, 18, '+', { s: 58, f: PA, w: 900 }), 'pop')
        + IN(tel ? 350 : 660, tel ? 320 : 290, k.image - 0.2, page('et une image') + R(-66, -60, 132, 148, '#bfe3ee', `rx="6" ${ct(2.5)}`) + C(30, -28, 14, OR) + F('M-66 88L-20 20 12 60 36 32 66 88Z', '#3f8f7c', ct(2)), 'drop')
        + IN(W / 2, tel ? 530 : 444, k.image + 0.6, chip(tel ? 'Chaque page compte aussi|comme une image' : 'Chaque page compte aussi comme une image, même vide', JA, 22), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.vieux - 0.3}">`
        + IN(W / 2, tel ? 110 : 98, k.vieux, chip('Les vieux contrats qu’on n’attend pas', OR, tel ? 21 : 25), 'pop')
        + tuyau(`M-20 ${tel ? 430 : 380}H${W + 20}`, 16)
        + `<g data-id="train">${many(3, (i) => G(i * 150, 0, wagon))}</g>`
        + IN(tel ? 130 : 300, tel ? 530 : 220, k.lots, chip('Par lots, en courrier lent', VI, tel ? 19 : 23), 'pop')
        + IN(tel ? 340 : 680, tel ? 220 : 220, k.moitie, tampon('à moitié prix', '#127a4c', tel ? 26 : 32), 'stamp') + '</g>',
      tick(t, $) {
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(-110 + pr(t, k.count, 1.2, E.back) * 170 + Math.sin(t * 3) * 2)})`);
        const tr = $('train'); if (tr) tr.setAttribute('transform', `translate(${n(lerp(-440, W + 40, cl((t - k.vieux + 0.4) / 8)))} ${tel ? 410 : 360})`);
      },
    };
  };

  /* 9. À toi : trois casiers, un seul bon geste. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 640 : 492;
    const rw = tel ? 448 : 660, ry = (i) => (tel ? 340 + i * 76 : 256 + i * 66), rx = tel ? 240 : 480;
    const rangee = (it, i) => IN(rx, ry(i), it.a, R(-rw / 2, -29, rw, 58, U('pap'), `rx="12" ${ct(3)}`) + C(-rw / 2 + 34, 0, 20, U(['or', 'violet', 'vert'][i]), ct(3)) + T(-rw / 2 + 34, 8, String(i + 1), { s: 23, f: '#14082a', w: 900 }) + T(6, tel && it.txt.length > 34 ? -3 : 8, tel && it.txt.length > 34 ? it.txt.replace(/^\d\. /, '').replace(', ', ',|') : it.txt.replace(/^\d\. /, ''), { s: tel ? 20 : 24, f: EN, max: rw - 140 }), 'gauche')
      + (it.on != null ? IN(rx, ry(i), it.on, R(-rw / 2 - 5, -34, rw + 10, 68, 'none', `rx="16" stroke="${VE}" stroke-width="7"`), 'pop') + IN(rx + rw / 2 - 30, ry(i), it.on, ok(23), 'stamp') : '') + (it.mal != null ? IN(rx + rw / 2 - 30, ry(i), it.mal, ko(21), 'stamp') : '');
    return {
      html: comptoir(W, H, sol)
        + IN(W / 2, tel ? 102 : 92, k.toi, chip('À toi', JA, 30), 'stamp')
        + IN(W / 2, tel ? 206 : 166, k.service, cadre(tel ? 440 : 660, tel ? 130 : 82) + (tel
          ? T(0, -28, 'Des résumés de rapports.', { s: 22 }) + `<g data-fx="fade" data-a="${k.codes}">${T(0, 8, 'Tous les codes : 200.', { s: 22, f: VE })}</g>` + `<g data-fx="fade" data-a="${k.coupe}">${T(0, 44, 'Les longs sont coupés : max_tokens', { s: 21, f: JA, max: 424 })}</g>`
          : T(0, -10, 'Des résumés de rapports, tous les codes à 200.', { s: 24 }) + `<g data-fx="fade" data-a="${k.coupe}">${T(0, 26, 'Les plus longs sont coupés, avec max_tokens.', { s: 24, f: JA })}</g>`), 'pop', { z: k.tentant - 0.2 })
        + IN(W / 2, tel ? 190 : 166, k.tentant, chip(tel ? 'Réessayer : tentant quand|la poste déborde' : 'Réessayer, ça marche quand la poste déborde', VI, 24), 'pop', { z: k.rien - 0.2 })
        + IN(W / 2, tel ? 190 : 166, k.rien, chip(tel ? 'Ici, rien ne déborde :|même lettre, même coupure' : 'Ici rien ne déborde : même lettre, même coupure', RG, 24), 'stamp', { z: k.debit - 0.2 })
        + IN(W / 2, tel ? 190 : 166, k.debit, chip(tel ? 'Débit : courrier par minute,|pas la taille de la feuille' : 'Le débit : du courrier par minute, pas la taille de la feuille', TE, 23), 'stamp')
        + items.map(rangee).join('')
        + qui(tel ? 240 : 78, tel ? 704 : 500, tel ? 100 : 170, k.service - 0.4, 'expert', '')
        + (tel ? '' : IN(882, 400, k.coupe - 0.3, feuille(110, 170, '') + traits(-40, -66, 80, 8) + F('M-55 60l14-12 14 12 14-12 14 12 14-12 14 12 14-12 13 11v26H-55Z', '#15395a', ct(2)), 'drop')),
    };
  };

  /* 10. À retenir : le tableau de bord refait, trois voyants dans l'ordre. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 636 : 486;
    const pos = (i) => (tel ? [240, 210 + i * 140] : [180 + i * 300, 280]);
    const poste = (nom, sous, c, picto) => cadre(tel ? 420 : 250, tel ? 110 : 250) + (tel
      ? G(-150, 0, picto) + T(50, -6, nom, { s: 28, f: c, w: 900 }) + T(50, 30, sous, { s: 22 })
      : G(0, -40, picto) + T(0, 60, nom, { s: 30, f: c, w: 900, max: 232 }) + T(0, 98, sous, { s: 22 }));
    const pictos = [enveloppe(1.3), R(-42, -38, 84, 76, U('pap'), `rx="8" ${ct(3)}`) + traits(-28, -20, 56, 2) + R(-32, 12, 64, 16, '#ffe09a', ct(2.5)), R(-34, -44, 68, 88, U('pap'), `rx="8" ${ct(3)}`) + traits(-22, -26, 44, 4) + C(22, 30, 14, U('vert'), ct(2.5))];
    const P = [['Code HTTP', 'l’enveloppe', TE, k.enveloppes - 0.6, k.un], ['stop_reason', 'la dernière ligne', JA, k.lignes - 0.6, k.deux], ['La réponse', 'le contenu', RS, k.prochaine, k.trois]];
    return {
      html: comptoir(W, H, sol)
        + IN(W / 2, tel ? 104 : 96, k.refait, chip('Le nouveau tableau de bord', OR, 25), 'pop', { z: k.retiens - 0.2 })
        + IN(W / 2, tel ? 104 : 96, k.retiens, neon(0, 10, 'Retiens l’ordre', tel ? 40 : 48, JA), 'stamp')
        + (tel ? '' : DRAW('M305 280H355M605 280H655', OR, 8, k.retiens, 0.8))
        + P.map(([nom, sous, c, a, on], i) => IN(...pos(i), a, poste(nom, sous, c, pictos[i]), 'drop') + IN(...pos(i), on, AMB('pulse', 0.015, 1.6, R(-(tel ? 222 : 137), -(tel ? 67 : 137), tel ? 444 : 274, tel ? 134 : 274, 'none', `rx="26" stroke="${c}" stroke-width="7"`)), 'pop') + IN(pos(i)[0] - (tel ? 206 : 118), pos(i)[1] - (tel ? 52 : 126), on, C(0, 0, 22, c, ct(3)) + T(0, 9, String(i + 1), { s: 26, f: '#14082a', w: 900 }), 'stamp')).join('')
        + qui(tel ? 70 : 110, tel ? 704 : 506, tel ? 110 : 100, k.refait, 'albert', '', { z: tel ? k.prochaine : 1e4 })
        + qui(tel ? 410 : 850, tel ? 704 : 506, tel ? 110 : 100, k.virginie - 0.6, 'virginie', '', { z: 1e4 })
        + IN(W / 2, tel ? 656 : 462, k.prochaine, chip(tel ? 'Il saura pourquoi,|avant Virginie' : 'Il saura pourquoi avant Virginie', VE, 23), 'rise', { z: k.retiens - 0.2 }),
    };
  };

  /* 11. Pour aller plus loin : trois destinations au bout des tubes. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 700, a = [k.dossier, k.poste, k.lettres];
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    const sol = tel ? 636 : 486;
    return {
      html: comptoir(W, H, sol)
        + IN(W / 2, tel ? 114 : 98, 0.2, neon(0, 10, 'Pour aller plus loin', tel ? 36 : 44, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 240 : 190) + i * (tel ? 130 : 96), a[i], `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -54 : -40, w, tel ? 108 : 80, U('pap'), `rx="18" ${ct(3.5)}`)}${R(-w / 2, tel ? -54 : -40, 70, tel ? 108 : 80, U(['or', 'violet', 'rose'][i]), `rx="18" ${ct(3.5)}`)}${T(-w / 2 + 35, 10, String(i + 1), { s: 28, f: '#14082a', w: 900 })}${T(36, tel ? -22 : -9, x.quoi, { s: 19, w: 700, f: BR, max: w - 130 })}${T(36, tel ? (x.titre.length > 28 ? 6 : 18) : 22, tel && x.titre.length > 28 ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, f: EN, max: w - 120 })}</a>`, 'gauche')).join('')
        + `<g data-id="fin">${capsule(0.8)}</g>`,
      tick(t, $, ctx) { const g = $('fin'); if (g) g.setAttribute('transform', `translate(${n(lerp(-80, W + 80, (((t - ctx.t0) / 4) % 1 + 1) % 1))} ${tel ? 612 : 462})`); },
    };
  };

  /* Le voile sous les titres, et le passage : une capsule file dans son tube et découvre la scène suivante. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="mai-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#07131f" stop-opacity=".92"/><stop offset="1" stop-color="#07131f" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="60" fill="url(#mai-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-110, W + 110, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-18, 0, 18, H, U('lai'), ct(2)) + R(-50, 0, 32, H, OR, 'opacity=".18"') + G(0, H - 40, capsule(tel ? 1.3 : 1.6)); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['messages-api'] = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
