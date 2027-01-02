/* « Changer sans casser », film « le chantier des deux ponts » : le couchant, la grue jaune, le grand levier rouge et les rames corail (v1)
   et turquoise (v2) de la page, devenus deux ponts sur une rivière. Chaque demande est une voiture ; on construit à côté, on compte, on revient. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#cg2-${id})`;
  const V1 = '#ff8a6a', V2 = '#4be3df', OR = '#f2b440', JA = '#ffe27a', RG = '#ff5c74', VE = '#7ee0a4', VI = '#b492ff', CR = '#fff3dc', NU = '#231040';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="cg2-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('ciel', ['#15143a', '#453062', '#95506c', '#e28a64', '#f2b474']) + lg('nuit', ['#07081f', '#141848', '#2c2660', '#453062']) + lg('eau', ['#a8586a', '#4a2a5a', '#191034']) + lg('eauN', ['#2c2660', '#141234', '#090820'])
    + lg('v1', ['#ffb49a', '#d85a42', '#7a2434']) + lg('v2', ['#a8fbf4', '#2fb0bc', '#0f5060']) + lg('or', ['#ffe08a', '#e8a032', '#8a4a1c']) + lg('fer', ['#f4f0ff', '#948ab0', '#443a60'], 1, 0) + lg('pierre', ['#c8a8b8', '#6a4a72']) + lg('pan', ['#33205a', '#160c30'])
    + lg('rouge', ['#ff8a92', '#e0304c', '#7a0c2c'], 1, 0) + `<radialGradient id="cg2-sol"><stop offset="0" stop-color="#ffd28a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd28a" stop-opacity="0"/></radialGradient>`;

  /* ---------- Le paysage ---------- */
  const V = (a, z, corps, d = 0.45) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  function paysage(W, H, hz, o = {}) {
    const h = des(o.graine || 31), nuit = o.nuit;
    let ville = '';
    for (let x = -10; x < W;) { const l = 30 + h() * 50, t = 20 + h() * 90; ville += R(x, hz - t, l, t, nuit ? '#1c1a46' : '#5a3262', 'opacity=".7"'); for (let i = 0; i < 3; i++) if (h() > 0.45) ville += R(x + 7 + i * 12, hz - t + 10 + h() * 30, 5, 7, '#ffd9a0', 'opacity=".75"'); x += l + 4 + (h() > 0.7 ? 40 : 0); }
    const soleil = nuit ? C(W * 0.84, 110, 26, CR) + C(W * 0.84 + 12, 102, 23, '#141848') + many(40, () => AMB('flick', 0.8, 1.5 + h() * 3, C(h() * W, h() * hz * 0.6, 0.8 + h() * 1.4, '#fff'), h()))
      : EL(W * 0.78, hz - 30, 250, 170, U('sol')) + C(W * 0.78, hz - 46, 36, '#ffdf9a') + [[0.18, 110], [0.62, 160]].map(([x, y], i) => AMB('drift', 12, 80, G(W * x, y, F('M0 20q60-12 90-10q30-16 66-8q30-2 52 8q40 0 72 10q-140 8-280 0z', '#f0a08a', 'opacity=".4"')), i * 0.4)).join('');
    const vagues = many(5, (k) => { const yy = hz + 22 + k * ((H - hz - 24) / 5); let d = `M-80 ${yy}`; for (let x = -80; x < W + 80; x += 70) d += `q17 -7 35 0t35 0`; return AMB('drift', 24 + k * 7, 70, L(d, nuit ? '#8a8ad8' : '#ffc89a', 3, 'opacity=".28"'), k * 0.23); });
    return R(-10, -10, W + 20, hz + 20, U(nuit ? 'nuit' : 'ciel')) + soleil + ville + R(-10, hz, W + 20, H - hz + 10, U(nuit ? 'eauN' : 'eau')) + L(`M0 ${hz}H${W}`, '#f0a070', 2, 'opacity=".6"') + vagues;
  }
  /* Un pont de x0 à x1, le tablier à y : « v1 » en pierre et corail, « v2 » en acier turquoise. */
  function pont(x0, x1, y, v, o = {}) {
    const c = v === 'v2' ? V2 : V1, nb = o.nb || Math.max(2, Math.round((x1 - x0) / 170)), pas = (x1 - x0) / nb, bas = o.bas || 66;
    const arches = many(nb, (i) => { const a = x0 + i * pas; return v === 'v2' ? L(`M${a} ${y + bas}Q${a + pas / 2} ${y - 6} ${a + pas} ${y + bas}`, U('v2'), 11) + many(3, (j) => L(`M${a + (j + 1) * pas / 4} ${y + 10}V${y + bas * (j === 1 ? 0.44 : 0.56)}`, c, 4))
      : F(`M${a} ${y + 8}H${a + pas}V${y + bas}H${a + pas - 14}Q${a + pas / 2} ${y - 2} ${a + 14} ${y + bas}H${a}Z`, U('pierre'), ct(2.5)); });
    const piles = many(nb + 1, (i) => R(x0 + i * pas - 9, y + 6, 18, bas + 8, U(v === 'v2' ? 'v2' : 'pierre'), ct(2.5)));
    const garde = many(Math.floor((x1 - x0) / 34) + 1, (i) => L(`M${x0 + i * 34} ${y - 12}V${y - 2}`, c, 3)) + L(`M${x0} ${y - 12}H${x1}`, c, 4);
    return arches + piles + R(x0 - 4, y - 2, x1 - x0 + 8, 16, U(v === 'v2' ? 'v2' : 'v1'), `rx="4" ${ct(3)}`) + L(`M${x0 + 6} ${y + 6}H${x1 - 6}`, CR, 2.5, 'stroke-dasharray="14 14"') + garde;
  }
  /* Une petite voiture qui roule vers la droite, les roues en (0,0). « qui » : le passager. */
  const auto = (c = V1, s = 1, qui = '') => K(0, 0, s, EL(0, 2, 34, 5, '#150616', 'opacity=".5"') + (qui ? G(2, -20, perso(qui, 42)) : '') + F('M-34-8v-14q0-8 10-9l8-14q3-5 10-5h16q7 0 11 5l9 13q11 2 11 12v12q0 5-6 5H-28q-6 0-6-5z', c, ct(3)) + (qui ? '' : F('M-11-31l6-11h13q4 0 7 4l6 7z', '#ffe9b0', ct(2.5))) + [-19, 20].map((x) => C(x, -3, 9, NU, ct(2.5)) + C(x, -3, 3, '#cfc4e0')).join('') + C(34, -17, 4, JA));
  /* Une pancarte routière sur ses deux poteaux (le pied en (0,0)). */
  const pancarte = (w, h, hp, fond = CR, bord = NU) => [-w * 0.3, w * 0.3].map((x) => R(x - 5, -hp, 10, hp, U('fer'), ct(2))).join('') + R(-w / 2, -hp - h, w, h, fond, `rx="12" ${ct(3.5)}`) + R(-w / 2 + 7, -hp - h + 7, w - 14, h - 14, 'none', `rx="8" stroke="${bord}" stroke-width="3"`);
  /* Un panneau de chantier : fond sombre, bandeau jaune et noir. */
  const chantier = (w, h, c = OR) => R(-w / 2, -h / 2, w, h, U('pan'), `rx="14" stroke="${c}" stroke-width="4"`) + R(-w / 2 + 8, -h / 2 + 7, w - 16, 12, OR, 'rx="3"') + many(Math.floor((w - 30) / 26), (i) => F(`M${-w / 2 + 14 + i * 26} ${-h / 2 + 7}h11l-8 12h-11z`, NU));
  const terme = (mot, sous, c, l) => R(-l / 2, -46, l, 96, '#0e0720', `rx="18" stroke="${c}" stroke-width="4"`) + neon(0, -2, mot, 36, c, { max: l - 30 }) + T(0, 32, sous, { s: 20, w: 600, f: '#ecdcf5', max: l - 24 });
  const feu = (c, s = 1) => K(0, 0, s, R(-5, 0, 10, 60, U('fer'), ct(2)) + R(-17, -40, 34, 44, NU, `rx="10" ${ct(3)}`) + C(0, -18, 11, c) + C(0, -18, 20, c, 'opacity=".25"'));
  /* La grue : mât, flèche, crochet ; le pied en (0,0). « bras » : longueur de la flèche vers la gauche. */
  const grue = (h = 300, bras = 220) => { const treillis = (x0, y0, x1, y1, w, nb, vert) => { const p = (t, k) => `${n(x0 + (x1 - x0) * t + (vert ? w * k : 0))} ${n(y0 + (y1 - y0) * t + (vert ? 0 : w * k))}`; return L('M' + many(nb + 1, (i) => `${i ? 'L' : ''}${p(i / nb, i % 2)}`), '#c97a1c', 3) + L(`M${p(0, 0)}L${p(1, 0)}M${p(0, 1)}L${p(1, 1)}`, OR, 5); };
    return F('M-34 0H34L22-18H-22Z', U('pierre'), ct(2.5)) + treillis(-12, -18, -12, -h, 24, 14, 1) + treillis(-bras, -h - 16, 44, -h - 16, 16, 16) + R(26, -h - 2, 30, 26, U('pierre'), ct(2.5)) + R(-34, -h + 2, 28, 28, U('or'), `rx="5" ${ct(2.5)}`) + L(`M0 ${-h - 56}L${-bras} ${-h - 16}M0 ${-h - 56}L44 ${-h - 16}M0 ${-h - 16}V${-h - 56}`, '#cfc4e0', 2.5) + C(0, -h - 58, 5, RG); };
  const levier = (s = 1) => K(0, 0, s, EL(4, 4, 66, 10, '#150616', 'opacity=".6"') + F('M-52 0l8-30h88l8 30z', U('fer'), ct(3)) + F('M-36-30a36 36 0 0 1 72 0z', '#3a2448', ct(3)) + `<g data-id="bras">${L('M0-28V-150', O, 19) + L('M0-28V-150', U('rouge'), 13) + C(0, -158, 19, U('rouge'), ct(3)) + C(-6, -164, 5, '#ffe0e4')}</g>` + C(0, -28, 11, U('fer'), ct(3)));
  const enveloppe = (c = CR) => R(-26, -18, 52, 36, c, `rx="5" ${ct(3)}`) + L('M-26-16L0 4 26-16', O, 3);
  const ticket = F('M-30-18H30V-6a6 6 0 0 0 0 12V18H-30V6a6 6 0 0 0 0-12Z', JA, ct(3)) + L('M-16-5H16M-16 7H6', NU, 3);
  const qui = (x, y, h, a, nom, who, o = {}) => IN(x, y, a, perso(who, h) + G(0, 14, plaque(nom, '', 19)), o.fx || 'rise', o);
  /* Des voitures qui défilent en boucle de x0 à x1 ; à placer par rouler() dans tick. */
  const file = (id, nb, c, s = 1) => many(nb, (i) => `<g data-id="${id}${i}">${auto(Array.isArray(c) ? c[i % c.length] : c, s)}</g>`);
  const rouler = (t, $, id, nb, x0, x1, y, v = 90) => { const L_ = x1 - x0; for (let i = 0; i < nb; i++) { const g = $(id + i); if (!g) continue; const x = x0 + ((t * v + (i * L_) / nb) % L_); g.setAttribute('transform', `translate(${n(x)} ${y})`); g.style.opacity = cl((x - x0) / 40) * cl((x1 - x) / 40); } };

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Mardi : les voitures n'arrivent plus à la banque, elles partent au formulaire. */
  plans['La phrase améliorée'] = ({ k, W, H, tel }) => {
    const y = tel ? 468 : 372, cx = W / 2;
    const compteur = (titre, val, c) => chantier(tel ? 210 : 260, 150, c) + T(0, -26, titre, { s: 24, f: c }) + T(0, 36, val, { s: 60, f: '#fff3c0', w: 900 }) + T(0, 62, 'sur 100', { s: 19 });
    return {
      html: paysage(W, H, y + 40) + pont(-10, W + 10, y, 'v1') + file('a', tel ? 3 : 6, V1)
        + V(0, k.veille - 0.3,
          IN(cx, tel ? 112 : 96, k.mardi, chip('Mardi, au Raclette Palace', JA, 26), 'drop', { z: k.erreur - 0.2 })
          + qui(tel ? 74 : 110, tel ? 664 : 500, tel ? 150 : 190, k.mardi + 0.3, 'Léon', 'leon')
          + IN(tel ? 128 : 300, tel ? 250 : 220, k.dhab, compteur(tel ? 'd’habitude' : 'd’habitude', '31', V2), 'drop', { z: k.erreur - 0.2 })
          + IN(tel ? 356 : 650, tel ? 250 : 220, k.quatre, compteur('aujourd’hui', '4', RG), 'stamp', { z: k.erreur - 0.2 })
          + IN(cx, tel ? 370 : 126, k.cloche, chip('remboursements traités', VI, 20), 'pop', { z: k.erreur - 0.2 })
          + [['Aucune erreur', 0], ['Aucune panne', 1]].map(([t, i]) => IN(cx + (i ? 1 : -1) * (tel ? 118 : 160), tel ? 130 : 110, k.erreur + i * 0.9, feu(VE, 1) + G(0, 92, chip(t, VE, tel ? 20 : 24)), 'drop')).join('')
          + IN(cx, tel ? 340 : 304, k.poliment, bulle(tel ? '« Merci ! Voici|un formulaire. »' : '« Merci ! Voici un formulaire. »', V2, 'd', 21), 'pop')
          + IN(tel ? 390 : 790, y - 14, k.poliment - 0.6, perso('robot', tel ? 110 : 140), 'rise')
          + IN(tel ? 372 : 850, tel ? 610 : 500, k.formulaire, pancarte(tel ? 180 : 190, 70, tel ? 20 : 20, OR) + T(0, -62, 'Formulaire →', { s: 24, f: NU }), 'rise'))
        + V(k.veille - 0.3, k.comment - 0.3,
          IN(cx, tel ? 112 : 96, k.veille, chip('La veille…', VI, 28), 'drop')
          + IN(cx, y - 6, k.veille, pancarte(tel ? 420 : 540, 150, tel ? 130 : 96) + T(0, tel ? -246 : -212, 'Outil : remboursement', { s: 24, f: '#a01c3c' }) + `<g data-id="anc">${T(0, tel ? -196 : -162, 'Ancienne description', { s: 25, f: NU })}</g>` + `<g data-id="neu" opacity="0">${T(0, tel ? -196 : -162, 'Nouvelle description ✨', { s: 25, f: '#0f6a74' })}</g>`, 'drop')
          + qui(tel ? 100 : 150, tel ? 638 : 500, tel ? 140 : 200, k.veille + 0.5, 'Un collègue', 'employe', { fx: 'gauche' })
          + IN(tel ? 330 : 590, tel ? 304 : 244, k.phrase, `<g data-id="pinceau">${L('M0 0L60 70', '#a8693f', 12) + F('M-20-22L10-8-6 14Z', V2, ct(3))}</g>`, 'pop')
          + IN(cx, tel ? 694 : 520, k.phrase, chip('juste une phrase « améliorée »', JA, tel ? 20 : 22), 'rise'))
        + V(k.comment - 0.3, null,
          IN(cx, tel ? 150 : 130, k.comment, chantier(tel ? 440 : 680, 110) + T(0, 20, tel ? 'Changer un outil partagé…' : 'Changer un outil dont tout le monde se sert…', { s: tel ? 26 : 28, max: tel ? 410 : 650 }), 'haut')
          + IN(cx, tel ? 300 : 270, k.casser, neon(0, 0, 'sans rien casser ?', tel ? 44 : 60, JA), 'stamp')),
      tick(t, $) {
        const calme = t >= k.quatre && t < k.veille - 0.3; rouler(t, $, 'a', tel ? 3 : 6, -60, W + 60, y - 4, calme ? 45 : 100);
        const q = pr(t, k.outil, 0.6); const a = $('anc'), b = $('neu'); if (a) a.style.opacity = 1 - q; if (b) b.style.opacity = q;
        $('pinceau')?.setAttribute('transform', `translate(${n(Math.sin(t * 7) * 26 * (1 - pr(t, k.comment - 1, 0.5)))} 0)`);
      },
    };
  };

  /* 2. La pancarte change : Claude la lit et fait demi-tour. Puis le péage : des euros devenus des centimes. */
  plans['Un mot change tout'] = ({ k, W, H, tel }) => {
    const y = tel ? 500 : 400, cx = W / 2;
    const px = tel ? cx : 590;
    return {
      html: paysage(W, H, y + 40, { graine: 37 }) + pont(-10, W + 10, y, 'v1')
        + V(0, k.pire - 0.3,
          IN(px, y - 4, k.nouvelle - 0.6, pancarte(tel ? 420 : 500, 150, tel ? 150 : 110) + T(0, tel ? -266 : -226, 'Outil refund_order', { s: 22, f: '#a01c3c' }), 'drop')
          + IN(px, y - (tel ? 220 : 180), 0.1 + k.nouvelle - 0.4, T(0, 10, 'Nouvelle description…', { s: 26, f: '#8a6a9a' }), 'fade', { z: k.avoir - 0.3 })
          + IN(px, y - (tel ? 220 : 180), k.avoir, T(0, 0, '« Crée un avoir, après validation|du service financier. »', { s: tel ? 24 : 27, f: NU, max: tel ? 390 : 466 }), 'fade')
          + IN(tel ? 96 : 150, y - 4, k.nouvelle, `<g data-id="claude">${perso('robot', tel ? 110 : 190)}</g>`, 'gauche')
          + IN(tel ? 250 : 300, tel ? 600 : 160, k.pas, bulle('Ce n’est pas|pour moi.', V2, tel ? 'g' : 'g', 24), 'pop', { z: k.relit })
          + IN(tel ? 100 : 150, y - (tel ? 130 : 220), k.lue, chip('?', RG, 34), 'stamp', { z: k.relit })
          + IN(cx, tel ? 120 : 92, k.relit, chip(tel ? 'Il relit la notice|à chaque demande' : 'Claude relit la notice à chaque demande', JA, 24), 'pop', { z: k.code - 0.4 })
          + `<g data-fx="fade" data-a="${k.relit}" data-z="${k.code}">${file('b', 3, [V1, OR, VI])}</g>`
          + IN(cx, tel ? 120 : 92, k.code - 0.4, chip(tel ? 'La notice se teste|comme du code' : 'Une notice se teste comme du code', JA, 26), 'stamp')
          + IN(tel ? 380 : 880, tel ? 640 : 300, k.changer, R(-66, -74, 132, 150, U('pan'), `rx="12" stroke="${VE}" stroke-width="4"`) + T(0, -44, 'tests', { s: 24, f: VE }) + many(3, (i) => G(0, -10 + i * 32, G(-34, 0, ok(12)) + R(-10, -5, 52, 10, '#6a5aa8', 'rx="4"'))), 'droite'))
        + V(k.pire - 0.3, k.unite - 0.3,
          IN(cx, tel ? 110 : 92, k.pire, chip('Il y a pire', RG, 30), 'stamp', { z: k.sonne })
          + IN(cx, tel ? 110 : 92, k.sonne, chip('Rien ne sonne', RG, 30), 'stamp')
          + IN(tel ? 240 : 310, tel ? 270 : 230, k.montant, chantier(tel ? 400 : 420, 190) + T(0, -34, 'montant: 1500', { s: 36 }) + `<g data-id="e1">${T(0, 22, 'en euros : 1 500 €', { s: 26, f: V1 })}</g><g data-id="e2" opacity="0">${T(0, 22, 'en centimes : 15 €', { s: 26, f: V2 })}</g>` + `<g data-fx="fade" data-a="${k.valide}">${T(0, 68, 'toujours un nombre valide ✓', { s: 20, f: VE })}</g>`, 'drop')
          + IN(tel ? 120 : 900, tel ? 640 : 392, k.centimes, feu(VE, 1.5) , 'rise')
          + IN(tel ? 330 : 780, tel ? 470 : 240, k.cent, piece(26) + G(0, 66, chip(tel ? '100 fois|trop peu' : 'cent fois trop peu', RG, 26)), 'stamp'))
        + V(k.unite - 0.3, null,
          IN(cx, tel ? 110 : 94, k.unite, chip('Mets l’unité dans le nom', JA, tel ? 24 : 28), 'stamp')
          + IN(cx, y - 4, k.unite, pancarte(tel ? 430 : 560, 120, tel ? 150 : 110, '#dffcf8', '#0f6a74') + T(0, tel ? -194 : -150, 'montant_centimes', { s: tel ? 40 : 50, f: '#0f5060', w: 900, max: tel ? 390 : 520 }), 'drop')
          + IN(cx + (tel ? 180 : 260), y - (tel ? 276 : 232), k.unite + 0.6, ok(30), 'stamp')
          + IN(cx, tel ? 640 : 510, k.nom, chip('Le sens change ? Le nom change.', V2, tel ? 20 : 24), 'rise')),
      tick(t, $) {
        const c = $('claude'); if (c) { const p = pr(t, k.pas, 0.8, E.io) * (1 - pr(t, k.relit, 0.6)); c.setAttribute('transform', `translate(${n(-p * (tel ? 30 : 80))} 0) rotate(${n(-p * 7)})`); }
        rouler(t, $, 'b', 3, -60, W + 60, y - 4, 110);
        const q = pr(t, k.centimes, 0.4), a = $('e1'), b = $('e2'); if (a) a.style.opacity = 1 - q; if (b) b.style.opacity = q;
      },
    };
  };

  /* 3. Le deuxième pont se construit à côté ; les voitures passent une par une ; on compte ; on retire. */
  plans['Un deuxième pont'] = ({ k, W, H, tel }) => {
    const y1 = tel ? 520 : 408, y2 = tel ? 350 : 262, x0 = tel ? 14 : 40, x1 = tel ? 466 : 790, l = x1 - x0;
    const morceaux = many(4, (i) => { const a = x0 + (i * l) / 4; return IN(0, 0, k.cote + i * 0.45 - 0.3, pont(a, a + l / 4, y2, 'v2', { nb: 1, bas: 56 }), 'haut', { d: 0.6 }); });
    const feux = [k.un, k.un + 1.3, k.un + 2.6];
    return {
      html: paysage(W, H, y1 + 36, { graine: 41 })
        + `<g data-id="vieux">${pont(x0, x1, y1, 'v1')}${G(x0 + 30, y1 + 38, chip('v1', V1, 22))}</g>` + IN(tel ? 420 : 890, tel ? 600 : 470, 0, grue(tel ? 380 : 340, tel ? 200 : 250), 'rise')
        + morceaux + IN(x0 + 30, y2 + 36, k.deux, chip('v2', V2, 22), 'pop')
        + file('o', 4, V1, tel ? 0.85 : 1) + many(3, (i) => `<g data-id="m${i}" opacity="0">${auto(V2, tel ? 0.85 : 1)}${G(0, -62, ok(12))}</g>`)
        + IN(W / 2, tel ? 116 : 92, 0, chip('Alors, comment on fait ?', JA, 28), 'pop', { z: k.pont - 0.6 })
        + IN(W / 2, tel ? 116 : 92, k.pont - 0.6, chip('Des centaines de gens, chaque jour', VI, tel ? 20 : 24), 'pop', { z: k.refaire })
        + IN(W / 2, tel ? 116 : 92, k.refaire, chip(tel ? 'On ne démolit pas le vieux' : 'Il faut le refaire : on ne démolit pas le vieux', RG, tel ? 22 : 24), 'stamp', { z: k.cote })
        + IN(W / 2, tel ? 116 : 92, k.cote, chip('On construit à côté', JA, 28), 'stamp', { z: k.un })
        + IN(W / 2, tel ? 662 : 508, k.ancien, chip('l’ancien marche toujours', V1, tel ? 20 : 22), 'rise', { z: k.seul - 0.2 })
        + IN(W / 2, tel ? 116 : 92, k.un, chip('Les agents passent un par un', V2, tel ? 22 : 26), 'stamp', { z: k.seul - 0.2 })
        + IN(W / 2, tel ? 116 : 92, k.seul - 0.2, chip(tel ? 'Chaque agent n’en voit|qu’un des deux' : 'Chaque agent ne voit qu’un seul des deux', JA, 26), 'stamp', { z: k.compte })
        + IN(W / 2, tel ? 668 : 508, k.hesite, chip(tel ? 'Sinon : il hésite,|il prend le mauvais' : 'Sinon : il hésite, et il prend le mauvais', RG, 22), 'pop', { z: k.compte })
        + IN(W / 2, tel ? 200 : 140, k.compte, chantier(tel ? 300 : 330, 96) + T(0, 24, 'sur v1 : 3 voitures', { s: 26, p: 'data-id="cpt"' }), 'drop', { z: k.nom - 0.3 })
        + IN(W / 2, tel ? 662 : 508, k.cherche, chip('qui est-ce ?', VI, 24), 'pop', { z: k.trente })
        + IN(W / 2, tel ? 662 : 508, k.trente, chip('30 jours sans personne → on retire', RG, tel ? 20 : 24), 'stamp', { z: k.nom - 0.3 })
        + IN(W / 2, tel ? 150 : 124, k.nom - 0.3, terme('Expand and contract', 'ajouter, basculer, retirer', JA, tel ? 430 : 480), 'stamp'),
      tick(t, $) {
        const part = pr(t, k.retire, 1.4, E.in), v = $('vieux'); if (v) { v.setAttribute('transform', `translate(0 ${n(part * 150)})`); v.style.opacity = 1 - part; }
        const passes = feux.filter((a) => t >= a).length + (t >= k.cherche + 0.4 ? 1 : 0);
        for (let i = 0; i < 4; i++) { const g = $('o' + i); if (!g) continue; const a = i < 3 ? feux[i] : k.cherche + 0.4, x = x0 + 40 + ((t * 70 + (i * (l - 80)) / 4) % (l - 80)); g.setAttribute('transform', `translate(${n(x)} ${n(y1 - 4 + part * 150)})`); g.style.opacity = t < a && t >= i * 0.25 ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const g = $('m' + i); if (!g) continue; const p = pr(t, feux[i], 1.1, E.io), x = x0 + 40 + ((t * 70 + (i * (l - 80)) / 3) % (l - 80)); g.setAttribute('transform', `translate(${n(x)} ${n(lerp(y1, y2, p) - 4 - Math.sin(p * Math.PI) * 60)})`); g.style.opacity = t >= feux[i] ? 1 : 0; }
        const c = $('cpt'); if (c) { const r = Math.max(0, 4 - passes); c.textContent = t >= k.cherche + 0.4 ? 'sur v1 : 0 voiture' : `sur v1 : ${r} voiture${r > 1 ? 's' : ''}`; }
      },
    };
  };

  /* 4. On ne change pas la route sous les roues ; on photographie la liste et on la compare chaque nuit. */
  plans['Au milieu du pont'] = ({ k, W, H, tel }) => {
    const y = tel ? 500 : 400, cx = W / 2;
    const liste = (titre, lignes, c) => R(-90, -92, 180, 184, CR, `rx="10" ${ct(3.5)}`) + T(0, -60, titre, { s: 20, f: c }) + lignes.map((t, i) => R(-74, -38 + i * 40, 148, 32, i === 2 ? '#ffd9a0' : '#efe2c8', 'rx="6"') + T(0, -15 + i * 40, t, { s: 19, f: NU, max: 138 })).join('');
    const photo = (corps) => R(-108, -112, 216, 236, '#fff', `rx="6" ${ct(3.5)}`) + corps + T(0, 116, 'la photo figée', { s: 20, f: NU });
    return {
      html: V(0, k.photo - 0.6, paysage(W, H, y + 40, { graine: 43 }) + pont(-10, W + 10, y, 'v1')
          + `<g data-id="auto">${K(0, 0, tel ? 2 : 2.4, auto(V1, 1, 'client'))}</g>`
          + IN(cx, tel ? 114 : 92, k.milieu - 0.6, chip('Déjà au milieu du pont ?', JA, 28), 'drop', { z: k.debut - 0.3 })
          + IN(cx, tel ? 200 : 160, k.roues, chip(tel ? 'On ne change pas la route|sous leurs roues' : 'On ne change pas la route sous leurs roues', RG, 24), 'stamp', { z: k.debut - 0.3 })
          + IN(cx, tel ? 114 : 92, k.debut - 0.3, chip(tel ? 'Une conversation finit avec|les outils du début' : 'Une conversation finit avec les outils du début', VE, 22), 'pop')
          + IN(tel ? 130 : 270, tel ? 260 : 222, k.change, chantier(tel ? 220 : 290, 130) + T(0, -6, 'la liste change ?', { s: 22 }) + T(0, 36, 'en route', { s: 22, f: JA }), 'drop')
          + IN(tel ? 360 : 700, tel ? 240 : 192, k.tarif, G(0, 0, piece(34)) + G(0, 72, chip(tel ? 'tout relu|plein tarif' : 'tout relu au plein tarif', RG, 22)), 'stamp')
          + IN(tel ? 240 : 760, tel ? 390 : 330, k.refuse, chip('parfois, l’API refuse la suite', RG, tel ? 22 : 22), 'stamp'))
        + V(k.photo - 0.6, k.nuit - 0.4, paysage(W, H, y + 40, { graine: 47 }) + pont(-10, W + 10, y, 'v2')
          + IN(cx, tel ? 110 : 92, k.serveur - 2, chip('Un serveur extérieur…', VI, 26), 'pop')
          + IN(cx, tel ? 180 : 148, k.prevenir - 0.8, chip('…peut changer sa liste sans prévenir', RG, tel ? 19 : 22), 'pop')
          + IN(tel ? 130 : 280, tel ? 360 : 290, k.serveur - 1, R(-64, -100, 128, 200, U('fer'), `rx="12" ${ct(4)}`) + many(5, (i) => R(-46, -80 + i * 34, 92, 20, NU, 'rx="4"') + AMB('flick', 0.9, 1 + i * 0.3, C(32, -70 + i * 34, 5, VE), i * 0.2)) + G(0, 118, chip('serveur MCP', VI, 20)), 'rise')
          + IN(tel ? 350 : 660, tel ? 360 : 290, k.photo, photo(liste('ses outils', ['outil A', 'outil B', 'outil C'], '#0f5060')), 'pop')
          + IN(tel ? 350 : 660, tel ? 240 : 170, k.fige, C(0, 0, 18, U('rouge'), ct(3)) + L('M0 16v26', '#cfc4e0', 5), 'drop'))
        + V(k.nuit - 0.4, null, paysage(W, H, y + 40, { graine: 53, nuit: true }) + pont(-10, W + 10, y, 'v2')
          + IN(cx, tel ? 110 : 92, k.nuit, chip(tel ? 'Chaque nuit, un petit|programme compare' : 'Chaque nuit, un petit programme compare', JA, 24), 'pop', { z: k.diff })
          + IN(tel ? 124 : 260, tel ? 320 : 260, k.nuit, photo(liste('la photo', ['outil A', 'outil B', 'outil C'], '#0f5060')), 'gauche')
          + IN(tel ? 356 : 700, tel ? 320 : 260, k.compare, photo(liste('la réalité', ['outil A', 'outil B', 'outil C′'], '#a01c3c')).replace('la photo figée', 'aujourd’hui'), 'droite')
          + IN(cx, tel ? 320 : 260, k.diff, neon(0, 24, '≠', 90, RG), 'stamp')
          + IN(cx, tel ? 110 : 92, k.diff, chip('Une différence : on la relit', RG, tel ? 22 : 28), 'stamp')
          + qui(tel ? 240 : 480, tel ? 660 : 500, tel ? 160 : 150, k.relit2 - 0.6, 'Quelqu’un', 'employe')),
      tick(t, $) { const a = $('auto'); if (a) a.setAttribute('transform', `translate(${n(lerp(-80, cx, pr(t, k.milieu - 1.2, 2, E.out)) + pr(t, k.change, 10, E.lin) * 60)} ${y - 4})`); },
    };
  };

  /* 5. Une plainte sur mardi : six pièces, un seul numéro écrit sur chaque réponse. */
  plans['La fiche du jour'] = ({ k, W, H, tel }) => {
    const cx = W / 2, y = tel ? 560 : 420;
    const pieces = [['Code', k.code, V2], ['Modèle', k.modele, V1], ['Prompt', k.prompt, JA], ['Outils', k.outils, VI], ['Skills', k.skills, OR], ['Effort', k.effort, VE]];
    const pos = (i) => (tel ? [i % 2 ? 352 : 128, 240 + Math.floor(i / 2) * 82] : [230 + (i % 3) * 250, 210 + Math.floor(i / 3) * 90]);
    const fiche = R(-110, -84, 220, 168, CR, `rx="12" ${ct(3.5)}`) + T(0, -48, 'Réponse', { s: 29, f: NU }) + L('M-82-26H82M-82-2H82M-82 22H40', '#b09a80', 5);
    return {
      html: paysage(W, H, y + 40, { graine: 59 }) + pont(-10, W + 10, y, 'v1')
        + V(0, k.numero - 0.4,
          IN(cx, tel ? 110 : 92, k.client, chantier(tel ? 340 : 400, 70) + T(0, 22, 'Mardi, 14 h', { s: 28 }), 'drop', { z: k.code })
          + qui(tel ? 100 : 180, tel ? 660 : 496, tel ? 160 : 200, k.client, 'Un client', 'client')
          + IN(tel ? 280 : 420, tel ? 580 : 300, k.client + 0.5, bulle('Votre réponse|de mardi…', RG, 'g', 22), 'pop', { z: k.code - 0.2 })
          + IN(cx, tel ? 180 : 160, k.tournait, chip('Qu’est-ce qui tournait ?', JA, 28), 'stamp', { z: k.code - 0.2 })
          + IN(cx, tel ? 110 : 96, k.code, chip('Ce qui tournait à ce moment-là', VI, tel ? 22 : 26), 'pop')
          + pieces.map(([nom, a, c], i) => { const [x, yy] = pos(i); return IN(x, yy, a, `<g data-id="q${i}">${chantier(tel ? 210 : 220, 68, c)}${T(0, 22, nom, { s: 27, f: c })}</g>`, 'drop', { d: 0.4 }); }).join('')
          + IN(cx, tel ? 494 : 374, k.seul, chip('Un seul change ? La réponse aussi', RG, tel ? 20 : 24), 'stamp'))
        + V(k.numero - 0.4, k.skill - 0.4,
          IN(cx, tel ? 110 : 96, k.numero, chip('Un seul numéro, pour tous', JA, 30), 'stamp')
          + IN(cx, tel ? 240 : 196, k.numero + 0.3, neon(0, 22, 'v 12', 76, V2), 'pop')
          + many(3, (i) => IN(cx + (i - 1) * (tel ? 156 : 270), tel ? 420 + (i === 1 ? 40 : 0) : 332, k.numero + 0.9 + i * 0.35, `<g transform="scale(${tel ? 0.68 : 1})">${fiche}<g data-fx="stamp" data-a="${(k.reponse - 0.3 + i * 0.25).toFixed(2)}">${G(40, 56, chip('v 12', '#0f6a74', 26, { fond: '#dffcf8', f: '#0f5060' }))}</g></g>`, 'rise')))
        + V(k.skill - 0.4, null,
          IN(cx, tel ? 110 : 96, k.skill, chip(tel ? 'Skill réglée sur|« la dernière version »' : 'Une Skill réglée sur « la dernière version »', JA, 24), 'stamp')
          + IN(tel ? 150 : 320, tel ? 330 : 290, k.skill, chantier(tel ? 250 : 300, 180) + T(0, -24, 'Skill', { s: 30, f: OR }) + `<g data-id="s1">${T(0, 40, 'version : latest', { s: 25 })}</g><g data-id="s2" opacity="0">${T(0, 40, 'contenu changé !', { s: 25, f: RG })}</g>`, 'drop')
          + IN(tel ? 390 : 720, tel ? 470 : 404, k.collegue - 0.5, perso('employe', tel ? 150 : 210), 'droite')
          + IN(tel ? 310 : 620, tel ? 320 : 260, k.collegue, AMB('sway', 14, 0.7, L('M0 40L30-10', '#a8693f', 11) + R(10, -34, 50, 26, U('fer'), `rx="6" ${ct(3)}`)), 'pop')
          + IN(cx, tel ? 662 : 508, k.collegue, chip(tel ? 'Ton agent change|sans qu’on te le dise' : 'Un collègue peut changer ton agent sans te le dire', RG, 22), 'rise')),
      tick(t, $) {
        const p = pr(t, k.seul + 0.4, 0.5, E.back), g = $('q1'); if (g) g.setAttribute('transform', `rotate(${n(-8 * p)}) scale(${n(1 + 0.12 * p)})`);
        const q = pr(t, k.collegue, 0.4), a = $('s1'), b = $('s2'); if (a) a.style.opacity = 1 - q; if (b) b.style.opacity = q;
      },
    };
  };

  /* 6. La répétition se joue dans le reflet de la rivière. */
  plans['La répétition'] = ({ k, W, H, tel }) => {
    const y = tel ? 330 : 270, cx = W / 2;
    const reflet = `<g transform="translate(0 ${y * 2 + 132}) scale(1 -1)" opacity=".38">${pont(-10, W + 10, y, 'v2')}</g>`;
    const boite = (a) => R(-70, -36, 140, 76, U('or'), `rx="10" ${ct(3.5)}`) + L('M-24-36v-14h48v14', NU, 8) + T(0, 10, a, { s: 22, f: NU, max: 128 });
    return {
      html: paysage(W, H, y + 66, { graine: 61, nuit: true }) + pont(-10, W + 10, y, 'v1') + reflet + file('v', tel ? 3 : 5, V1) + `<g data-id="refl" opacity=".6">${file('r', tel ? 3 : 5, V2)}</g>`
        + V(0, k.attention - 0.2,
          IN(cx, tel ? 112 : 92, k.pret - 0.4, chip('Le nouvel agent est prêt', V2, 26), 'drop', { z: k.ombre })
          + IN(cx, tel ? 112 : 92, k.ombre, chip('Il répète dans l’ombre', VI, 28), 'pop', { z: k.shadow - 0.2 })
          + IN(cx, tel ? 130 : 112, k.shadow - 0.2, terme('Shadow mode', 'répéter dans l’ombre', VI, tel ? 340 : 380), 'stamp')
          + IN(tel ? 110 : 190, tel ? 590 : 468, k.pret, perso('robot', tel ? 120 : 120), 'rise')
          + many(3, (i) => IN(0, 0, k.copie + i * 0.5, `<g data-id="e${i}">${enveloppe()}</g>`, 'fade'))
          + IN(tel ? 230 : 320, tel ? 500 : 424, k.copie, chip('une copie des vraies demandes', JA, 19), 'pop', { z: k.personne })
          + IN(tel ? 330 : 690, tel ? 590 : 440, k.personne, chip(tel ? 'ses réponses ne|partent à personne' : 'ses réponses ne partent à personne', RG, 22), 'stamp'))
        + V(k.attention - 0.2, k.faux - 0.3,
          IN(cx, tel ? 112 : 92, k.attention, chip('Attention', RG, 34), 'stamp', { z: k.agit })
          + IN(cx, tel ? 112 : 92, k.agit, chip(tel ? 'Il ne répond à personne,|mais il agit' : 'Il ne répond à personne, et pourtant il agit', RG, 24), 'stamp')
          + IN(tel ? 240 : 240, tel ? 560 : 446, k.attention, perso('robot', tel ? 130 : 150), 'rise')
          + IN(tel ? 110 : 520, tel ? 200 : 180, k.mail, K(0, 0, 1.9, enveloppe()) + G(0, 66, chip('un 2e mail', V1, 22)), 'gauche')
          + IN(tel ? 360 : 760, tel ? 200 : 180, k.ticket, K(0, 0, 1.9, ticket) + G(0, 66, chip('un 2e ticket', V1, 22)), 'droite'))
        + V(k.faux - 0.3, null,
          IN(cx, tel ? 112 : 92, k.faux, chip('De faux outils, qui notent', JA, tel ? 24 : 28), 'stamp', { z: k.serveur - 0.3 })
          + IN(cx, tel ? 112 : 92, k.serveur - 0.3, chip(tel ? 'Le vrai serveur refuse|les badges de test' : 'Le vrai serveur refuse les badges de test', VE, 24), 'stamp')
          + IN(tel ? 100 : 190, tel ? 520 : 430, k.faux - 0.2, perso('robot', tel ? 120 : 150), 'rise')
          + IN(tel ? 150 : 370, tel ? 220 : 200, k.faux, boite('faux mail'), 'drop') + IN(tel ? 330 : 370, tel ? 220 : 310, k.faux + 0.3, boite('faux ticket'), 'drop')
          + IN(tel ? 240 : 370, tel ? 300 : 420, k.notent, R(-90, -30, 180, 60, CR, `rx="8" ${ct(3)}`) + T(0, 8, 'voulait : envoyer', { s: 20, f: NU, max: 166 }), 'pop', { z: k.adresse })
          + IN(tel ? 360 : 750, tel ? 440 : 330, k.serveur, R(-70, -110, 140, 170, U('fer'), `rx="12" ${ct(4)}`) + T(0, -76, tel ? 'vrai' : 'vrai serveur', { s: 20, f: NU }) + many(3, (i) => R(-48, -60 + i * 32, 96, 18, NU, 'rx="4"') + C(34, -51 + i * 32, 5, VE)), 'droite')
          + IN(tel ? 260 : 610, tel ? 470 : 350, k.badges, R(-44, -30, 88, 60, CR, `rx="8" ${ct(3)}`) + T(0, 8, 'TEST', { s: 26, f: '#a01c3c' }), 'gauche')
          + IN(tel ? 300 : 664, tel ? 430 : 300, k.badges + 0.8, ko(26), 'stamp')
          + IN(cx, tel ? 668 : 508, k.adresse, chip(tel ? 'Pas seulement une autre|adresse : ça se recopie' : 'Pas seulement une autre adresse : ça se recopie par erreur', RG, 21), 'rise')),
      tick(t, $) {
        rouler(t, $, 'v', tel ? 3 : 5, -60, W + 60, y - 4, 80);
        const L_ = W + 120, nb = tel ? 3 : 5; for (let i = 0; i < nb; i++) { const g = $('r' + i); if (!g) continue; const x = -60 + ((t * 80 + (i * L_) / nb) % L_); g.setAttribute('transform', `translate(${n(x)} ${y + 136}) scale(1 -1)`); g.style.opacity = t >= k.ombre - 0.5 ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const g = $('e' + i); if (!g) continue; const p = ((t - k.copie - i * 0.5) / 1.6) % 1; g.setAttribute('transform', `translate(${n(lerp(tel ? 440 : 520, tel ? 170 : 260, cl(p)))} ${n(lerp(y - 40, tel ? 530 : 420, cl(p)) - Math.sin(cl(p) * Math.PI) * 60)})`); }
      },
    };
  };

  /* 7. Vingt voitures : une seule sur le pont neuf. */
  plans['Quelques voitures d\'abord'] = ({ k, W, H, tel }) => {
    const y1 = tel ? 520 : 412, y2 = tel ? 360 : 320, cx = W / 2;
    const seuils = [[k.echecs, 'trop d’échecs', RG], [k.cher, 'trop cher', OR], [k.lent, 'trop lent', VI]];
    const jours = ['lun', 'mar', 'mer', 'jeu', 'ven'];
    return {
      html: paysage(W, H, y1 + 36, { graine: 67 }) + pont(-10, W + 10, y1, 'v1') + IN(0, 0, k.ouvre - 0.6, pont(-10, W + 10, y2, 'v2', { bas: 52 }), 'droite', { d: 0.8 })
        + file('a', tel ? 5 : 10, V1, tel ? 0.85 : 0.9) + `<g data-id="seule" opacity="0">${K(0, 0, tel ? 0.95 : 1.05, auto(V2, 1, 'client'))}</g>`
        + V(0, k.fixe - 0.4,
          IN(cx, tel ? 112 : 92, k.ouvre, chip('Quelques voitures d’abord', JA, 28), 'drop', { z: k.canary - 0.2 })
          + IN(cx, tel ? 220 : 170, k.cinq, neon(0, 18, '5 %', tel ? 70 : 76, V2), 'stamp', { z: k.conv - 0.2 })
          + IN(cx, tel ? 130 : 108, k.canary - 0.2, terme('Canary', 'peu de monde d’abord', JA, tel ? 340 : 380), 'stamp')
          + IN(cx, tel ? 236 : 196, k.conv, chip(tel ? '5 % des conversations,|pas des messages' : '5 % des conversations, pas des messages', V2, 22), 'pop')
          + IN(cx, tel ? 662 : 510, k.personne, chip(tel ? 'Une personne ne change|pas de pont au milieu' : 'Une même personne ne change pas de pont au milieu', VE, 21), 'rise'))
        + V(k.fixe - 0.4, k.petits - 0.3,
          IN(cx, tel ? 112 : 94, k.fixe, chip(tel ? 'Fixé d’avance : ce qui|nous fera arrêter' : 'Fixé d’avance : ce qui nous fera arrêter', JA, 26), 'stamp')
          + seuils.map(([a, nom, c], i) => IN(cx + (i - 1) * (tel ? 156 : 260), tel ? 240 : 190, a - 0.2, feu(c, 1.3) + G(0, 110, chip(nom, c, tel ? 19 : 24)), 'drop')).join(''))
        + V(k.petits - 0.3, null,
          IN(cx, tel ? 112 : 92, k.petits, chip('Attention aux petits nombres', RG, tel ? 22 : 28), 'stamp')
          + IN(cx, tel ? 172 : 144, k.cent, chip('100 conversations par jour', VI, 22), 'pop')
          + jours.map((j, i) => IN(cx + (i - 2) * (tel ? 90 : 130), tel ? 250 : 206, k.cent + 0.3 + i * 0.2, R(tel ? -40 : -54, -38, tel ? 80 : 108, 76, CR, `rx="10" ${ct(3)}`) + R(tel ? -40 : -54, -38, tel ? 80 : 108, 22, '#a01c3c', `rx="8" ${ct(2.5)}`) + T(0, 22, j, { s: 25, f: NU }), 'drop') + IN(cx + (i - 2) * (tel ? 90 : 130), tel ? 308 : 262, k.panne + i * 0.6, K(0, 0, 1, ko(15)), 'stamp')).join('')
          + IN(cx, tel ? 662 : 510, k.jours - 1.2, chip(tel ? '1 panne sur 100 : vue|une fois par jour. Attends.' : 'Une panne sur cent : vue une fois par jour. Attends plusieurs jours.', JA, tel ? 20 : 21), 'rise')),
      tick(t, $) {
        const nb = tel ? 5 : 10; rouler(t, $, 'a', nb, -60, W + 60, y1 - 4, 60);
        const g = $('seule'); if (g) { const p = pr(t, k.cinq - 0.3, 1.2, E.io), x = -40 + ((Math.max(0, t - k.cinq + 0.3) * 60 + cx * 0.6) % (W + 80)); g.setAttribute('transform', `translate(${n(x)} ${n(lerp(y1, y2, p) - 4)})`); g.style.opacity = t > k.cinq - 0.3 ? 1 : 0; }
      },
    };
  };

  /* 8. Le grand levier : tout le monde revient, si l'ancien pont est encore là. */
  plans['Le chemin du retour'] = ({ k, W, H, tel }) => {
    const y1 = tel ? 470 : 370, y2 = tel ? 320 : 240, cx = W / 2;
    const notes = R(-80, -96, 160, 192, CR, `rx="10" ${ct(3.5)}`) + T(0, -62, 'notes v2', { s: 24, f: '#0f5060' }) + T(0, -8, '◇▣ ⌬◇', { s: 36, f: '#6a4ab8' }) + T(0, 40, '⌬▣◇ ▣', { s: 36, f: '#6a4ab8' });
    return {
      html: paysage(W, H, y1 + 36, { graine: 71 })
        + V(0, k.debout - 0.4, pont(-10, W + 10, y2, 'v2', { bas: 52 }) + pont(-10, W + 10, y1, 'v1') + file('z', 4, V1)
          + IN(cx, tel ? 112 : 92, k.mal - 0.5, chip('Et si ça se passe mal ?', RG, 28), 'drop', { z: k.rollback - 0.2 })
          + IN(cx, tel ? 130 : 110, k.rollback - 0.2, terme('Rollback', 'revenir à la version d’avant', JA, tel ? 340 : 400), 'stamp')
          + IN(cx, tel ? 656 : 500, k.remet - 0.8, levier(1), 'rise')
          + IN(tel ? 110 : 270, tel ? 630 : 470, k.remet, chip(tel ? 'retour sur|l’ancien pont' : 'retour sur l’ancien pont', V1, 22), 'pop'))
        + V(k.debout - 0.4, k.notes - 1.6, pont(-10, W + 10, y2, 'v2', { bas: 52 }) + `<g data-id="vieux">${pont(-10, W * 0.42, y1, 'v1')}</g><g data-id="vieux2">${pont(W * 0.42, W + 10, y1, 'v1')}</g>`
          + `<g data-id="perdu">${auto(V1, tel ? 1.3 : 1.5)}</g>`
          + IN(cx, tel ? 112 : 92, k.debout - 0.2, chip('À condition qu’il soit encore debout', JA, tel ? 20 : 26), 'pop', { z: k.retire })
          + IN(cx, tel ? 112 : 92, k.retire, chip('L’ancien outil est déjà retiré ?', RG, tel ? 22 : 28), 'stamp')
          + IN(cx, tel ? 414 : 316, k.sans, chip(tel ? 'L’ancien agent repart|sans lui' : 'L’ancien agent repart sans son outil', RG, 24), 'stamp'))
        + V(k.notes - 1.6, k.retour - 0.3, pont(-10, W + 10, y1, 'v1')
          + IN(cx, tel ? 112 : 92, k.notes - 1.4, chip('Même problème avec les notes', RG, tel ? 22 : 28), 'stamp')
          + IN(tel ? 130 : 290, tel ? 300 : 250, k.notes - 0.6, notes, 'drop') + IN(tel ? 370 : 680, y1 - 4, k.notes, perso('robot', tel ? 160 : 190) + G(0, 14, plaque('l’ancien', '', 19)), 'droite')
          + IN(tel ? 340 : 590, tel ? 200 : 150, k.lire - 0.5, bulle('Je ne sais pas|lire ça.', V1, 'd', 22), 'pop'))
        + V(k.retour - 0.3, null, pont(-10, W + 10, y1, 'v1') + file('y', 4, V1)
          + IN(cx, tel ? 112 : 92, k.retour, chip(tel ? 'Un retour en arrière|s’essaie avant' : 'Un retour en arrière, ça s’essaie avant', JA, 26), 'stamp')
          + IN(tel ? 150 : 330, tel ? 640 : 490, k.essaie, levier(1.05), 'rise')
          + IN(tel ? 340 : 640, tel ? 260 : 220, k.incendie - 0.6, AMB('pulse', 0.08, 0.6, C(0, 0, 62, U('rouge'), ct(4)) + F('M-26 16q0-46 26-46t26 46zM-34 16h68v12h-68z', CR, ct(3)) + C(0, 38, 7, CR)) + G(0, 100, chip(tel ? 'comme un exercice|d’incendie' : 'comme un exercice d’incendie', RG, 22)), 'stamp')),
      tick(t, $) {
        const p = pr(t, k.remet, 0.8, E.back);
        const bras = $('bras');
        bras?.setAttribute('transform', `rotate(${n(lerp(-40, 40, p))} 0 -28)`);
        rouler(t, $, 'z', 4, -60, W + 60, lerp(y2, y1, pr(t, k.remet + 0.2, 1.4, E.io)) - 4, 70);
        rouler(t, $, 'y', 4, -60, W + 60, y1 - 4, 70);
        const q = pr(t, k.retire, 1.2, E.in), v = $('vieux2'); if (v) { v.setAttribute('transform', `translate(0 ${n(q * 220)}) rotate(${n(q * 6)} ${W * 0.42} ${y1})`); v.style.opacity = 1 - q; }
        const a = $('perdu'); if (a) { const go = pr(t, k.debout, Math.max(1, k.sans - k.debout), E.lin), chute = pr(t, k.sans, 0.9, E.in); a.setAttribute('transform', `translate(${n(lerp(-50, W * 0.42 - 20, go) + chute * 70)} ${n(y1 - 4 + chute * 190)}) rotate(${n(chute * 70)})`); }
      },
    };
  };

  /* 9. Un seul aiguillage à la fois ; puis la version plantée d'une punaise, et sa date de fin. */
  plans['Une chose à la fois'] = ({ k, W, H, tel }) => {
    const y = tel ? 540 : 420, cx = W / 2;
    const inter = (x, yy, nom, id, a) => IN(x, yy, a, chantier(tel ? 140 : 200, 150) + R(-22, -30, 44, 70, NU, `rx="22" ${ct(3)}`) + `<g data-id="${id}">${C(0, 20, 18, U('fer'), ct(3))}</g>` + T(0, 66, nom, { s: 22 }), 'drop');
    const carte = (titre, q, c, ico) => chantier(tel ? 420 : 270, tel ? 110 : 200, c) + (tel ? G(-160, 10, ico) + T(40, 0, titre, { s: 24, f: c }) + T(40, 34, q, { s: 22 }) : G(0, -36, ico) + T(0, 36, titre, { s: 25, f: c, max: 246 }) + T(0, 70, q, { s: 21, max: 246 }));
    return {
      html: paysage(W, H, y + 36, { graine: 73 }) + pont(-10, W + 10, y, 'v1')
        + V(0, k.notice - 1.2,
          IN(cx, tel ? 112 : 94, k.une - 0.6, chip('Une seule chose à la fois', JA, 30), 'stamp', { z: k.casse })
          + inter(tel ? 84 : 220, tel ? 300 : 250, 'prompt', 'i0', k.regle) + inter(cx, tel ? 300 : 250, 'outil', 'i1', k.regle + 0.3) + inter(tel ? 396 : 740, tel ? 300 : 250, 'modèle', 'i2', k.regle + 0.6)
          + IN(cx, tel ? 112 : 94, k.casse, chip('Les trois le même jour, et ça casse…', RG, tel ? 20 : 26), 'stamp')
          + IN(cx, tel ? 454 : 372, k.casse, K(0, 0, 1, ko(34)), 'stamp')
          + IN(cx, tel ? 662 : 508, k.jamais, chip('…tu ne sauras jamais pourquoi', VI, 24), 'rise'))
        + V(k.notice - 1.2, k.pinned - 1.6,
          IN(cx, tel ? 112 : 94, k.notice - 1.1, chip('Avant d’ouvrir', JA, 30), 'stamp')
          + IN(tel ? cx : 180, tel ? 220 : 240, k.notice - 0.4, carte('La notice', 'a-t-elle bougé ?', VI, R(-24, -32, 48, 62, CR, `rx="6" ${ct(3)}`) + L('M-12-16h24M-12-2h24M-12 12h14', NU, 4)), 'gauche')
          + IN(cx, tel ? 346 : 240, k.conv, carte(tel ? 'Anciennes conversations' : 'Anciennes conversations', 'même outil choisi ?', OR, K(0, 0, 1.3, auto(OR, 0.8))), 'rise')
          + IN(tel ? cx : 780, tel ? 472 : 240, k.travail, carte('Le résultat', 'vraiment fait ?', VE, ok(28)), 'droite'))
        + V(k.pinned - 1.6, null,
          IN(cx, tel ? 130 : 112, k.pinned - 0.4, terme('Pinned version', 'une version fixe', JA, tel ? 380 : 420), 'stamp')
          + IN(tel ? 150 : 320, tel ? 320 : 282, k.pinned - 1.2, chantier(tel ? 240 : 300, 160, V2) + T(0, -6, 'Modèle', { s: 24, f: V2 }) + T(0, 44, 'version fixe', { s: 30 }), 'drop')
          + IN(tel ? 150 : 320, tel ? 236 : 198, k.fixe, C(0, 0, 22, U('rouge'), ct(3)) + L('M0 20v30', '#cfc4e0', 6), 'drop')
          + IN(tel ? 360 : 660, tel ? 320 : 282, k.retire - 0.5, R(-84, -80, 168, 160, CR, `rx="12" ${ct(3.5)}`) + R(-84, -80, 168, 42, '#a01c3c', `rx="10" ${ct(3)}`) + T(0, -50, 'retrait', { s: 24 }) + T(0, 44, 'J', { s: 74, f: NU, w: 900 }), 'rise')
          + IN(tel ? 360 : 660, tel ? 320 : 282, k.date, AMB('pulse', 0.06, 0.8, C(4, 16, 58, 'none', `stroke="${RG}" stroke-width="6"`)), 'stamp')
          + IN(cx, tel ? 456 : 400, k.sans - 0.4, chip('Il ne change pas sans toi', VE, 24), 'pop', { z: k.retire - 0.5 })
          + IN(cx, tel ? 456 : 400, k.retire - 0.5, chip(tel ? 'Jusqu’au jour où il est retiré' : 'Jusqu’au jour où il est retiré', RG, 24), 'stamp', { z: k.date })
          + IN(cx, tel ? 456 : 400, k.date, chip('Note la date', JA, 32), 'stamp')),
      tick(t, $) { [k.prompt, k.outil, k.modele].forEach((a, i) => $('i' + i)?.setAttribute('transform', `translate(0 ${n(-34 * pr(t, a, 0.35, E.back))})`)); },
    };
  };

  /* 10. À toi : trois façons de poser le pont. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.options).options, rw = tel ? 444 : 700, cx = W / 2;
    const ry = (i) => (tel ? 356 + i * 112 : 268 + i * 86);
    const textes = [['Modifier l’outil la nuit'], tel ? ['v1 et v2,|montrées à tous'] : ['v1 et v2 montrées à tous'], tel ? ['v2 à côté,|chacun n’en voit qu’une'] : ['v2 à côté, chacun n’en voit qu’une']];
    const rangee = (it, i) => IN(cx, ry(i), it.a, chantier(rw, tel ? 96 : 76, [OR, V1, V2][i]) + C(-rw / 2 + 38, 8, 22, [OR, V1, V2][i], ct(3)) + T(-rw / 2 + 38, 17, String(i + 1), { s: 26, f: NU, w: 900 }) + T(24, textes[i][0].includes('|') ? 4 : 18, textes[i][0], { s: 25, max: rw - 150 }), 'gauche')
      + (it.on != null ? IN(cx + rw / 2 - 34, ry(i) + 6, it.on, ok(26), 'stamp') : '') + (it.mal != null ? IN(cx + rw / 2 - 34, ry(i) + 6, it.mal + i * 0.2, ko(22), 'stamp') : '');
    return {
      html: paysage(W, H, tel ? 620 : 470, { graine: 79 })
        + V(0, k.tentante - 0.3,
          IN(cx, tel ? 100 : 86, k.toi - 0.2, neon(0, 10, 'À toi', tel ? 46 : 46, JA), 'stamp')
          + IN(cx, tel ? 212 : 172, k.outil, chantier(tel ? 444 : 640, tel ? 130 : 100) + T(0, tel ? -6 : 4, tel ? 'L’outil à ticket reçoit un|champ obligatoire de plus' : 'L’outil à ticket reçoit un champ obligatoire de plus', { s: 24, max: tel ? 420 : 610 }) + T(0, tel ? 52 : 38, 'Dix agents s’en servent', { s: 21, f: JA }), 'haut')
          + items.map(rangee).join(''))
        + V(k.tentante - 0.3, k.nuit - 0.3,
          pont(-10, W + 10, tel ? 500 : 400, 'v1') + pont(-10, W + 10, tel ? 360 : 280, 'v2', { bas: 52 })
          + IN(cx, tel ? 112 : 92, k.tentante, chip(tel ? 'La 2 est tentante :|deux ponts debout' : 'La 2 est tentante : les deux ponts sont debout', V1, 24), 'pop')
          + IN(tel ? 120 : 220, tel ? 496 : 396, k.tentante + 0.5, `<g data-id="hes">${perso('robot', tel ? 120 : 150)}</g>`, 'rise')
          + IN(tel ? 250 : 420, tel ? 250 : 190, k.hesite, neon(0, 0, '?', 90, JA), 'stamp')
          + IN(cx, tel ? 660 : 506, k.mauvais - 0.6, chip(tel ? 'Deux outils presque pareils :|il prend parfois le mauvais' : 'Deux outils presque pareils : il prendra parfois le mauvais', RG, 21), 'stamp'))
        + V(k.nuit - 0.3, null,
          paysage(W, H, tel ? 500 : 400, { nuit: true, graine: 83 }) + pont(-10, W + 10, tel ? 460 : 360, 'v1') + file('n', 3, [V1, OR, VI])
          + IN(cx, tel ? 112 : 92, k.nuit, chip('Et la nuit ?', JA, 32), 'stamp')
          + IN(tel ? 150 : 300, tel ? 262 : 250, k.ouvertes - 0.5, bulle('conversation|ouverte', V2, 'g', 22), 'pop')
          + IN(tel ? 340 : 660, tel ? 310 : 220, k.ouvertes, R(-80, -46, 160, 92, U('pan'), `rx="10" stroke="${VE}" stroke-width="4"`) + T(0, -8, '> script', { s: 24, f: VE }) + T(0, 28, 'en cours…', { s: 20 }), 'pop')),
      tick(t, $) { rouler(t, $, 'n', 3, -60, W + 60, (tel ? 460 : 360) - 4, 80); $('hes')?.setAttribute('transform', `rotate(${n(t > k.hesite ? Math.sin(t * 5) * 9 : 0)})`); },
    };
  };

  /* 11. À retenir : le test sonne avant la mise en ligne. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const y = tel ? 520 : 420, cx = W / 2;
    const regles = [[k.cote, 'Construis le nouveau|à côté de l’ancien', V2, G(0, -14, L('M-46 0H46', V2, 10)) + G(0, 14, L('M-46 0H46', V1, 10))], [k.peu, 'Fais passer|peu de monde d’abord', JA, K(0, 22, 1.2, auto(V2))], [k.retour, 'Garde toujours|le chemin du retour', V1, L('M36-26H-14a24 24 0 0 0 0 48H30', V1, 10) + F('M-2-44L-34-26-2-8Z', V1, ct(2.5))]];
    return {
      html: paysage(W, H, y + 36, { graine: 89 }) + pont(-10, W + 10, y, 'v2')
        + V(0, k.regle - 0.3,
          IN(cx, tel ? 110 : 92, k.mois, chip('Le mois suivant…', VI, 28), 'drop', { z: k.sonne })
          + qui(tel ? 100 : 160, y - 4, tel ? 150 : 180, k.mois + 0.3, 'Le collègue', 'employe')
          + IN(tel ? 290 : 420, tel ? 300 : 250, k.phrase - 0.6, bulle('J’améliore|ma phrase !', V2, 'g', 23), 'pop', { z: k.sonne })
          + IN(tel ? 260 : 530, tel ? 230 : 170, k.sonne, `<g data-id="cl">${F('M-56 30C-56-14-36-60 0-60S56-14 56 30L70 46H-70Z', U('or'), ct(4)) + C(0, 58, 13, U('or'), ct(3))}</g>` + L('M-86-40q-18 20 0 48M86-40q18 20 0 48', JA, 6), 'stamp')
          + IN(cx, tel ? 110 : 92, k.sonne, chip(tel ? 'Le test sonne avant|la mise en ligne' : 'Le test sonne avant la mise en ligne', RG, 26), 'stamp')
          + IN(tel ? 380 : 800, y - 4, k.clients - 0.4, perso('client', tel ? 130 : 180), 'droite')
          + IN(cx, tel ? 660 : 510, k.clients, chip('Les clients, eux, n’ont rien vu', VE, 24), 'rise'))
        + V(k.regle - 0.3, null,
          IN(cx, tel ? 104 : 94, k.regle, neon(0, 8, 'Retiens', tel ? 46 : 52, JA), 'pop')
          + regles.map(([a, txt, c, ico], i) => { const x = tel ? cx : 180 + i * 300, yy = tel ? 210 + i * 132 : 250; return IN(x, yy, a, tel ? chantier(440, 116, c) + G(-150, 10, ico) + T(62, 4, txt, { s: 24, max: 280 }) : chantier(280, 220, c) + G(0, -26, ico) + T(0, 52, txt, { s: 23, max: 256 }), 'rise'); }).join('')),
      tick(t, $) { $('cl')?.setAttribute('transform', `rotate(${n(t > k.sonne && t < k.sonne + 2.4 ? Math.sin(t * 22) * 14 : 0)} 0 -60)`); },
    };
  };

  /* 12. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    const titres = { 'migration-modele': 'Migrer d’un modèle|à l’autre', evals: 'Concevoir un système|d’évaluation', telemetrie: 'Télémétrie et|instrumentation' };
    return {
      html: paysage(W, H, tel ? 620 : 470, { graine: 97 }) + pont(-10, W + 10, tel ? 640 : 490, 'v2', { bas: 44 }) + IN(W / 2, tel ? 130 : 100, 0, neon(0, 12, 'Pour aller plus loin', tel ? 34 : 44, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 250 : 200) + i * (tel ? 140 : 104), x.a, `<a href="#/m/${x.vers}">${chantier(w, tel ? 120 : 92, [OR, V2, VI][i])}${G(-w / 2 + 44, 24, auto([OR, V2, VI][i], 0.75))}${T(10, tel ? -12 : -2, x.quoi, { s: 19, w: 600, f: '#d9c4ee', max: w - 160 })}${T(10, tel ? 20 : 30, tel ? titres[x.vers] || x.titre : x.titre, { s: tel ? 22 : 26, max: w - 160 })}${T(w / 2 - 32, 20, '›', { s: 40, f: JA })}</a>`, 'gauche')).join(''),
    };
  };

  /* Un voile sous les titres des chapitres ; d'un plan à l'autre, une voiture traverse et tire la scène suivante. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="cg2-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#0c0a26" stop-opacity=".94"/><stop offset="1" stop-color="#0c0a26" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="66" fill="url(#cg2-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, k, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-130, W + 140, E.io(p)), c = k % 2 ? V2 : V1, cle = `${tel}${c}`;
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== cle) { g.dataset.f = cle; g.innerHTML = R(-8, 0, 10, H, OR) + many(Math.ceil(H / 34), (i) => F(`M-8 ${i * 34}h10v17h-10z`, NU)) + G(0, H - (tel ? 60 : 40), K(0, 0, tel ? 2.2 : 2.6, auto(c))); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films.changements = { defs, plans, dessus, passage, dur: 0.8 };
})();
