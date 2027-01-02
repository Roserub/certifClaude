/* « Prompt caching », film « la réserve froide » : la bibliothèque givrée de la page (volumes pris dans la glace, fermoir de laiton,
   question sur papier ambré, sabliers, pièces d'or). L'idée qui revient : le froid garde ce qui est déjà lu, le chaud se relit. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#pc2-${id})`;
  const NU = '#071228', EN = '#0b1632', GI = '#bfefff', CY = '#6fdcff', OR = '#ffc861', OR2 = '#d9a441', RG = '#ff5d73', VE = '#63d99a', CR = '#f3e4bb', EC = '#241040', BR = '#3c2204';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="pc2-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="pc2-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('nuit', ['#071228', '#0d2748', '#123c5c', '#081630']) + lg('tools', ['#5fd6e6', '#1d7fa6', '#0e4566']) + lg('system', ['#7fb4ff', '#3a63c0', '#1f2f72']) + lg('msg', ['#c3a6ff', '#7650c4', '#3b2478'])
    + lg('chaud', ['#ffe0a0', '#f0a040', '#b9561c']) + lg('pap', ['#f4fbff', '#c3d8e6', '#8aa7bd'], 1, 0) + lg('laiton', ['#fff0b8', '#d9a441', '#7a4c12'], 1, 0) + lg('amb', ['#fff1c6', '#ffc861', '#e07f2a'])
    + lg('bois', ['#6e4027', '#442417', '#27130d']) + lg('niche', ['#0a1c3a', '#16406a']) + lg('feuille', ['#fffaf0', '#eadfc6']) + lg('givrage', ['#e4faff', '#9ed8f4']) + lg('voile', ['#050b1c', '#050b1c'])
    + `<linearGradient id="pc2-haut" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#050b1c" stop-opacity=".9"/><stop offset="1" stop-color="#050b1c" stop-opacity="0"/></linearGradient>`
    + halo('h-cy', CY, 0.4) + halo('h-or', '#ffc27a', 0.45) + halo('h-rg', RG, 0.45) + halo('h-vi', '#b492ff', 0.4);

  /* ---------- Le lieu et ses objets ---------- */
  const lueur = (x, y, rx, ry, c = 'cy') => EL(x, y, rx, ry, U('h-' + c));
  const ombre = (x, y, rx, ry = 10) => EL(x, y, rx, ry, '#020712', 'opacity=".55"');
  /* Les flocons, qui tombent sans fin. */
  const neige = (W, H, g) => { const h = des(g); return many(5, (i) => AMB('drift', 9 + i * 4, 90, many(7, () => C(h() * (W + 90) - 45, 60 + h() * (H - 80), 0.8 + h() * 2, '#e4faff', `opacity="${(0.2 + h() * 0.45).toFixed(2)}"`)), i * 0.23)); };
  /* La réserve : arches de volumes dans l'ombre, sol verni à « sol ». « a » : la couleur de la lampe. */
  function reserve(W, H, sol, o = {}) {
    const h = des(o.g || 9), lw = 210;
    const arches = many(Math.ceil(W / lw) + 1, (a) => { const x = a * lw - 55 + (o.dx || 0); let s = F(`M${x} ${sol}V${sol - 260}a78 66 0 0 1 156 0V${sol}Z`, U('niche'), 'opacity=".75"') + L(`M${x} ${sol}V${sol - 260}a78 66 0 0 1 156 0V${sol}`, '#6fb8e0', 3, 'opacity=".25"');
      for (let r = 0; r < 4; r++) { const y = sol - 22 - r * 66; let cx = x + 10; while (cx < x + 138) { const l = 9 + h() * 12, ht = 28 + h() * 24; s += R(cx, y - ht, l, ht, ['#3f6f9e', '#54489a', '#2f7f8e', '#7f9ec0'][h() * 4 | 0], 'opacity=".24"'); cx += l + 3; } s += R(x + 4, y, 148, 5, '#9fd4f0', 'opacity=".22"'); }
      return s; });
    const dalles = R(-10, sol, W + 20, H - sol + 10, EN) + R(-10, sol, W + 20, 4, '#8fc8ec', 'opacity=".55"') + many(Math.ceil(W / 80) + 1, (i) => L(`M${i * 80} ${sol + 5}L${W / 2 + (i * 80 - W / 2) * 1.8} ${H + 10}`, '#1d3566', 2));
    return R(-10, -10, W + 20, H + 20, U('nuit')) + arches + lueur(W * (o.lx ?? 0.5), sol - 150, W * 0.5, 240, o.a || 'cy') + dalles + lueur(W / 2, sol + 45, W * 0.42, 60, o.a || 'cy') + neige(W, H, (o.g || 9) + 4);
  }
  /* La frange de givre sous un bord : de (x,y), large de l. */
  const givre = (x, y, l, g = 3) => { const h = des(g); let d = `M${n(x)} ${n(y)}h${n(l)}v4`; for (let a = l; a > 14; a -= 20) { const p = 4 + h() * 15; d += `L${n(x + a - 6)} ${n(y + 5)}L${n(x + a - 10)} ${n(y + 5 + p)}L${n(x + a - 14)} ${n(y + 4)}L${n(x + a - 20)} ${n(y + 7)}`; } return F(d + `L${n(x)} ${n(y + 4)}Z`, '#eafcff', 'opacity=".95"'); };
  /* Un volume couché, posé sur (0,0) : dessus, tranche, dos titré. « gel » : pris dans la glace. */
  function tome(l, ht, c, nom, o = {}) {
    const x = -l / 2 - 10, y = -ht, petit = l < 240, m = petit ? 13 : 40;
    return F(`M${x} ${y}l20-17H${x + l + 20}L${x + l} ${y}Z`, '#d8f3ff', 'opacity=".9"') + F(`M${x + l} ${y}l20-17V${-17}L${x + l} 0Z`, U('pap'))
      + R(x, y, l, ht, U(c), 'rx="6" stroke="#061026" stroke-width="3"') + (petit ? [6] : [16, 27]).map((dx) => R(x + dx, y + 2, 6, ht - 4, U('laiton')) + R(x + l - dx - 6, y + 2, 6, ht - 4, U('laiton'))).join('')
      + (nom ? R(x + m, y + ht * 0.18, l - 2 * m, ht * 0.64, '#081a34', 'rx="8" stroke="#e8c36a" stroke-width="3"') + T(x + l / 2, y + ht * 0.5 + (o.s || 28) * 0.35, nom, { s: o.s || 28, max: l - 2 * m - 4 }) : '')
      + (o.gel === false ? '' : givre(x, y - 1, l, o.g || 3));
  }
  /* Le même volume en chaud : il se relit. */
  const tiede = (l, ht, nom, o = {}) => tome(l, ht, 'chaud', nom, { ...o, gel: false });
  /* Une feuille de papier, centrée, avec ses lignes. */
  const feuille = (l, ht, o = {}) => R(-l / 2, -ht / 2, l, ht, o.f || U('feuille'), `rx="${o.rx ?? 8}" stroke="${o.c || BR}" stroke-width="3"`) + (o.lignes === false ? '' : many(Math.max(0, Math.floor((ht - 30) / 20)), (i) => R(-l / 2 + 16, -ht / 2 + 22 + i * 20, (l - 32) * (i % 3 === 2 ? 0.62 : 1), 5, '#b9a886', 'rx="2" opacity=".7"')));
  /* Le marque-page de soie : le haut en (0,0), long de h. */
  const ruban = (h, l = 30) => F(`M${-l / 2} 0H${l / 2}V${h}L0 ${h - l * 0.6}L${-l / 2} ${h}Z`, '#d2364c', 'stroke="#fff0b8" stroke-width="3" stroke-linejoin="round"') + R(-l / 2 + 5, 4, 4, h - l * 0.7, '#fff', 'opacity=".28"') + R(-l / 2 - 5, -7, l + 10, 12, U('laiton'), `rx="4" stroke="${BR}" stroke-width="2"`);
  /* Le fermoir de la page : la barre de laiton et son bouton rouge, le breakpoint. */
  const fermoir = (l) => lueur(0, 0, l * 0.6, 26, 'or') + R(-l / 2, -8, l, 16, U('laiton'), 'rx="8" stroke="#061026" stroke-width="3"') + C(l / 2, 0, 16, '#d2364c', 'stroke="#fff0b8" stroke-width="5"') + C(l / 2 - 5, -5, 4, '#fff', 'opacity=".8"');
  /* La question, sur son papier ambré, centrée. */
  const billet = (l, ht, txt, s = 26) => lueur(0, 0, l * 0.75, ht, 'or') + F(`M${-l / 2} ${-ht / 2 + 6}Q0 ${-ht / 2 - 6} ${l / 2} ${-ht / 2 + 2}L${l / 2 - 5} ${ht / 2}Q0 ${ht / 2 - 10} ${-l / 2 + 5} ${ht / 2 - 2}Z`, U('amb'), 'stroke="#5a2a08" stroke-width="3"') + T(0, s * 0.35 - (String(txt).split('|').length - 1) * s * 0.6, txt, { s, f: '#4a1e06', max: l - 20 });
  /* Une plaque de laiton : le terme officiel, son sens dessous. Centrée. */
  const terme = (mot, sous, l) => { const q = String(sous).split('|').length, h = 66 + q * 24; return lueur(0, 0, l * 0.7, h, 'or') + R(-l / 2, -h / 2, l, h, '#081a34', `rx="16" stroke="${U('laiton')}" stroke-width="7"`) + R(-l / 2 + 9, -h / 2 + 9, l - 18, h - 18, 'none', 'rx="9" stroke="#e8c36a" stroke-width="1.5"') + T(0, -h / 2 + 49, mot, { s: 40, f: '#ffe9ac', w: 900, max: l - 40 }) + T(0, -h / 2 + 79, sous, { s: 20, w: 600, f: '#d6ecff', max: l - 34 }); };
  /* Une étiquette de cuivre, courte. */
  const carton = (txt, s = 22, c = '#e8c36a', o = {}) => chip(txt, c, s, { fond: o.fond || '#081a34', f: o.f, rx: 10, l: o.l });
  /* Une pile de « q » pièces vues de côté, posée sur (0,0). */
  const pile = (q, r = 34, e = 12) => ombre(4, 3, r * 1.25, 7) + many(q, (i) => { const y = -i * e, dx = [0, 2, -1, 1][i % 4]; return F(`M${-r + dx} ${y - e}v${e}a${r} ${r * 0.27} 0 0 0 ${r * 2} 0v${-e}z`, U('laiton'), `stroke="${BR}" stroke-width="2"`) + EL(dx, y - e, r, r * 0.27, '#f6d578', `stroke="${BR}" stroke-width="2"`) + EL(dx, y - e, r * 0.65, r * 0.16, 'none', 'stroke="#b9852b" stroke-width="1.6"'); });
  /* Le sablier : « id » anime son sable (voir « coule »). Centré, haut de 190. */
  const sablier = (id) => ombre(0, 100, 66) + R(-56, -108, 112, 18, U('laiton'), 'rx="6"') + R(-56, 90, 112, 18, U('laiton'), 'rx="6"') + L('M-48-92V92M48-92V92', U('laiton'), 9)
    + F('M-38-90H38C38-38 7-18 7 0S38 40 38 90H-38C-38 40-7 20-7 0S-38-38-38-90Z', '#a9e6ff', 'opacity=".22" stroke="#d9f6ff" stroke-width="2"')
    + `<path data-id="${id}h" fill="url(#pc2-amb)"/><path data-id="${id}b" fill="url(#pc2-amb)"/><path data-id="${id}f" stroke="#ffc861" stroke-width="3" d="M0 0V78"/>` + L('M-29-82C-29-46-10-22-8-10', '#fff', 5, 'opacity=".5"');
  /* q : ce qui reste en haut (1 plein, 0 vide). */
  const coule = ($, id, q) => { const h = $(id + 'h'), b = $(id + 'b'), f = $(id + 'f'); if (!h) return; const y = -6 - 70 * q, w = 8 + 27 * q, bas = 88 - 64 * (1 - q);
    h.setAttribute('d', q > 0.02 ? `M${n(-w)} ${n(y)}H${n(w)}Q${n(w * 0.5)} ${n(y * 0.35)} 3-4h-6Q${n(-w * 0.5)} ${n(y * 0.35)} ${n(-w)} ${n(y)}Z` : 'M0 0'); b.setAttribute('d', `M-36 89Q0 ${n(bas - (1 - q) * 14)} 36 89Z`); f.style.opacity = q > 0.02 && q < 0.995 ? 1 : 0; };
  /* Un voile qui fait passer une scène à son second temps. */
  const temps = (a, z, corps, d = 0.5) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const qui = (x, y, h, a, nom, role) => IN(x, y, a, ombre(0, 0, h * 0.3) + perso(role, h) + G(0, 6, plaque(nom, '', 19)), 'rise');
  const flip = (el, q) => el?.setAttribute('transform', `rotate(${n(180 * q)})`);

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La facture : sept piles au lieu d'une. */
  plans['Fois sept'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440, cx = W / 2;
    const bx = tel ? 70 : 290, by = tel ? 310 : 330, dx = tel ? 50 : 66;
    const lundi = many(7, (i) => IN((tel ? 170 : 420) + i * dx * (tel ? 0.86 : 1), by, k.sept + i * 0.22, pile(6, tel ? 19 : 27, 11), 'drop', { d: 0.6 }));
    const table = R(tel ? 24 : 220, by, tel ? 432 : 620, 20, U('bois'), `rx="6" ${ct(3)}`) + R(tel ? 24 : 220, by + 3, tel ? 432 : 620, 3, '#c98a52');
    return {
      html: reserve(W, H, sol, { a: 'cy' }) + IN(cx + (tel ? 0 : 60), tel ? 110 : 96, k.facture, R(-150, -34, 300, 68, '#fffaf0', `rx="6" stroke="${BR}" stroke-width="3"`) + T(0, -3, 'FACTURE · lundi', { s: 27, f: EC }) + T(0, 22, 'ce que Claude lit', { s: 19, w: 600, f: '#7a4c12' }), 'haut', { d: 0.7 })
        + table + IN(bx, by, 0.2, pile(6, tel ? 19 : 27, 11), 'drop') + IN(bx, by + 44, 0.4, carton('Avant', 20), 'rise')
        + lundi + IN(tel ? 320 : 618, by + 44, k.sept, carton('Lundi', 20, RG), 'rise')
        + IN(tel ? 322 : 620, tel ? 184 : 196, k.sept + 1.6, neon(0, 24, '× 7', tel ? 76 : 88, RG), 'stamp')
        + [[k.clients, tel ? 'Mêmes|clients' : 'Mêmes clients'], [k.modele, tel ? 'Même|modèle' : 'Même modèle'], [k.reponses, tel ? 'Mêmes|réponses' : 'Mêmes réponses']].map(([a, t], i) => IN(tel ? 90 + i * 150 : 320 + i * 220, tel ? 422 : 432, a, carton(t, tel ? 20 : 21, VE) + G(tel ? 50 : 82, -26, ok(13)), 'pop', { z: k.temps - 0.3 })).join('')
        + temps(k.temps - 0.3, k.ajoute - 0.2, G(tel ? 152 : 400, tel ? 440 : 464, K(0, 0, tel ? 0.5 : 0.44, sablier('s1'))) + G(tel ? 300 : 620, tel ? 440 : 464, many(3, (i) => G(i * (tel ? 56 : 66) - (tel ? 56 : 66), 0, K(0, 0, tel ? 0.5 : 0.44, sablier('s' + (i + 2)))))) + G(tel ? 152 : 400, tel ? 518 : 522, carton('Avant', 19)) + G(tel ? 300 : 620, tel ? 518 : 522, carton('Lundi : × 3', 19, RG)))
        + qui(tel ? 402 : 854, tel ? 680 : 500, tel ? 160 : 220, k.ajoute - 0.4, 'Albert', 'albert')
        + qui(tel ? 78 : 106, tel ? 680 : 500, tel ? 160 : 220, 0.4, 'Virginie', 'virginie')
        + IN(tel ? 240 : 520, tel ? 420 : 440, k.temps + 2.6 > k.ajoute ? k.temps + 2.6 : k.ajoute, R(-130, -30, 260, 60, U('amb'), 'rx="8" stroke="#5a2a08" stroke-width="3"') + T(0, 9, '+ 1 petite ligne', { s: 28, f: '#4a1e06' }), 'stamp') + IN(tel ? 240 : 520, tel ? 488 : 506, k.ligne, carton('pour suivre les conversations', 20), 'rise'),
      tick(t, $) { for (let i = 1; i < 5; i++) coule($, 's' + i, 1 - ((t - k.temps) / 4 + 0.15) % 1); },
    };
  };

  /* 2. Le conseiller sans mémoire relit tout le manuel ; puis le marque-page. */
  plans['Relire le manuel'] = ({ k, W, H, tel }) => {
    const bx = tel ? 240 : 530, by = tel ? 330 : 300, w = tel ? 200 : 260, ht = tel ? 250 : 300;
    const page = (s) => F(`M0 ${-ht / 2}Q${s * w * 0.5} ${-ht / 2 - 24} ${s * w} ${-ht / 2}V${ht / 2}Q${s * w * 0.5} ${ht / 2 - 24} 0 ${ht / 2}Z`, U('feuille'), ct(3)) + many(11, (i) => L(`M${s * 20} ${-ht / 2 + 34 + i * (ht - 56) / 11}q${s * (w - 40) * 0.5} -11 ${s * (w - 40)} 0`, '#b9a886', 4));
    const livre = R(-w - 14, -ht / 2 - 6, 2 * w + 28, ht + 22, U('msg'), 'rx="12" stroke="#061026" stroke-width="4"') + page(-1) + page(1) + L(`M0 ${-ht / 2}V${ht / 2}`, BR, 3) + R(-w * 0.9, -ht * 0.36, w * 0.8, 40, U('msg'), 'rx="6"') + T(-w * 0.5, -ht * 0.36 + 28, 'le manuel', { s: 25, max: w * 0.76 })
      + `<g data-id="lu"><rect data-id="scan" x="${-w + 6}" y="${-ht / 2 + 8}" width="0" height="${ht - 22}" fill="url(#pc2-amb)" opacity=".42" rx="6"/></g>`
      + temps(k.dejalu - 0.2, null, R(-w + 6, -ht / 2 + 8, w * 1.32, ht - 22, CY, 'rx="6" opacity=".45"') + givre(-w + 6, -ht / 2 + 4, w * 1.32, 7) + G(-w * 0.45, -10, carton('déjà lu', 30, GI)));
    const cartes = [[k.consignes, 'Consignes', 'system'], [k.docs, 'Documents', 'tools'], [k.conv, 'Conversation', 'msg']];
    return {
      html: reserve(W, H, tel ? 560 : 470, { a: 'or', g: 14 })
        + temps(0, k.pareil - 0.2, IN(W / 2 + (tel ? 0 : 50), tel ? 112 : 96, k.conseiller, carton('Un conseiller sans mémoire', 24), 'pop'))
        + IN(bx, by, 0.2, livre, 'pop')
        + temps(k.question, k.pareil - 0.2, `<g data-id="q">${G(tel ? 240 : 530, tel ? 512 : 488, billet(240, 56, 'une question…', 25))}</g>`)
        + qui(tel ? 402 : 884, tel ? 684 : 500, tel ? 134 : 200, k.conseiller, 'Le conseiller', 'employe').replace('data-a=', `data-z="${k.pareil - 0.2}" data-a=`)
        + qui(tel ? 402 : 884, tel ? 684 : 500, tel ? 134 : 200, k.pareil, 'Claude', 'robot')
        + cartes.map(([a, t, c], i) => IN(tel ? 84 + i * 156 : 150, tel ? 134 : 200 + i * 92, a, tome(tel ? 150 : 200, tel ? 56 : 62, c, t, { s: tel ? 19 : 23, gel: false, g: i }), 'gauche', { z: k.change - 0.3 })).join('')
        + temps(k.paie - 0.2, k.change - 0.3, G(tel ? 120 : 840, tel ? 570 : 246, IN(0, 0, k.paie, many(3, (i) => G(i * 34 - 34, 0, pile(5 - i, 17, 9))), 'drop') + G(0, 34, carton('ça se paie', 20, RG))))
        + IN(tel ? 240 : 150, tel ? 134 : 240, k.change, carton(tel ? 'Le manuel, lui, n’a pas changé' : 'Le manuel|n’a pas|changé', tel ? 21 : 24, VE), 'stamp', { z: k.nom - 0.3 })
        + IN(bx + w * 0.34, by - ht / 2 - 8, k.marque, ruban(ht + 40, 34), 'leve', { d: 0.8 })
        + temps(k.reprend, k.nom, IN(bx + w * 0.66, by + 30, k.reprend, carton(tel ? 'reprendre|ici' : 'reprendre ici', 22, OR), 'droite'))
        + IN(tel ? 240 : 150, tel ? 138 : 150, k.nom, terme('Prompt caching', tel ? 'reprendre au marque-page' : 'reprendre au|marque-page', tel ? 380 : 258), 'stamp')
        + temps(k.prix - 0.3, k.ecrire - 0.3, IN(tel ? 132 : 820, tel ? 530 : 190, k.prix, carton('Prix de la lecture ↓', tel ? 20 : 21, VE), 'droite') + IN(tel ? 160 : 820, tel ? 586 : 262, k.attente, carton(tel ? 'Attente avant le 1er mot ↓' : 'Attente avant|le 1er mot ↓', tel ? 20 : 21, VE), 'droite'), 0.3)
        + temps(k.ecrire - 0.3, null, IN(tel ? 148 : 830, tel ? 556 : 190, k.ecrire, feuille(tel ? 190 : 170, 90, { lignes: false }) + T(0, -10, 'la réponse', { s: 24, f: EC }) + `<g data-id="trait">${L('M-56 14q14-10 28 0t28 0 28 0 28 0', '#3a63c0', 4)}</g>` + `<g data-id="plume">${F('M0 0L14-14Q40-56 70-66Q60-34 30-8Z', '#fff', ct(2.5))}</g>`, 'pop') + IN(tel ? 148 : 830, tel ? 636 : 280, k.memeprix, carton(tel ? 'même temps,|même prix' : '= même temps,|= même prix', 20), 'rise')),
      tick(t, $) {
        const s = $('scan'), a = [k.question + 0.4, k.question + 2.4, k.pareil + 1, k.conv + 0.5].filter((x) => t >= x).pop();
        if (s) { const p = a == null ? 0 : cl((t - a) / 1.7); s.setAttribute('width', n(2 * w * p - 12 > 0 ? (2 * w - 12) * p : 0)); s.style.opacity = t < k.change - 0.3 && p < 1 ? 0.45 : 0; }
        const q = $('q'); if (q) { const p = ((t - k.question) / 2) % 1; q.setAttribute('transform', `translate(0 ${n(Math.max(0, 1 - p * 4) * 30)})`); }
        const pl = $('plume'), tr = $('trait'), p = cl((t - k.ecrire - 0.4) / Math.max(1.5, k.memeprix - k.ecrire));
        if (pl) pl.setAttribute('transform', `translate(${n(-56 + 112 * p)} ${n(14 + Math.sin(p * 25) * 6 * (p < 1 ? 1 : 0))})`);
        if (tr) tr.style.clipPath = `inset(-20% ${n((1 - p) * 100)}% -20% 0)`;
      },
    };
  };

  /* 3. Trente pages : une virgule change, et tout ce qui suit est à relire. Puis l'heure en page un. */
  plans['Une virgule en page un'] = ({ k, W, H, tel }) => {
    const col = tel ? 6 : 10, pw = tel ? 66 : 76, ph = tel ? 60 : 84, gx = tel ? 10 : 12, ox = (W - col * pw - (col - 1) * gx) / 2 + pw / 2, oy = tel ? 236 : 172;
    const pos = (i) => [ox + (i % col) * (pw + gx), oy + Math.floor(i / col) * (ph + 14)];
    const pages = many(30, (i) => { const [x, y] = pos(i); return G(x, y, `<g data-id="p${i}">${R(-pw / 2, -ph / 2, pw, ph, U('feuille'), `rx="6" stroke="${BR}" stroke-width="2.5"`)}<g data-id="g${i}" opacity="0">${R(-pw / 2, -ph / 2, pw, ph, U('givrage'), 'rx="6" stroke="#1d7fa6" stroke-width="3"')}</g><g data-id="c${i}" opacity="0">${R(-pw / 2, -ph / 2, pw, ph, U('amb'), 'rx="6" stroke="#8a3a08" stroke-width="3"')}</g>${T(0, 7, String(i + 1), { s: 21, f: EC })}</g>`); });
    const virgule = (i, a, z) => { const [x, y] = pos(i); return IN(x + 20, y - 8, a, C(0, 0, 26, RG, ct(3)) + T(0, 2, ',', { s: 56, w: 900 }), 'drop', z == null ? {} : { z }); };
    const bas = oy + Math.ceil(30 / col) * (ph + 14);
    const resume = (a, z, t, c) => IN(W / 2, tel ? 636 : 486, a, carton(t, tel ? 22 : 26, c), 'rise', { z });
    return {
      html: reserve(W, H, tel ? 590 : 450, { g: 22 })
        + temps(0, k.pire - 0.2, pages + IN(W / 2, tel ? 128 : 96, k.strict, carton('Un marque-page très strict', tel ? 22 : 27, RG), 'stamp', { z: k.prefix - 0.2 })
          + IN(...[pos(29)[0], pos(29)[1]], k.avant, K(0, 0, 1, G(pw / 2 - 12, -ph / 2 - 14, ruban(ph * 0.7, 20))), 'drop', { z: k.p30 })
          + virgule(29, k.p30, k.p1) + virgule(0, k.p1)
          + resume(k.avant, k.p30, tel ? 'Toutes les pages d’avant,|au caractère près' : 'Toutes les pages d’avant identiques, au caractère près', '#e8c36a')
          + resume(k.lues, k.p1, tel ? 'Pages 1 à 29 : restent lues' : 'Les 29 premières restent lues', GI)
          + resume(k.tout, k.prefix - 0.2, 'Tout est à relire', RG)
          + IN(W / 2, tel ? 126 : 100, k.prefix, terme('Prefix match', 'seul le début identique compte', tel ? 400 : 430), 'stamp')
          + resume(k.debut, k.pire - 0.2, tel ? 'Seul le début identique|est repris' : 'Début identique : repris. Le reste : relu.', GI))
        + temps(k.pire - 0.2, null, IN(W / 2, tel ? 380 : 330, k.pire, ombre(0, 152, 190) + feuille(tel ? 360 : 420, 300) + T(-(tel ? 160 : 190), -112, 'page 1', { s: 20, a: 'start', f: '#7a4c12' }), 'drop')
          + IN(W / 2, tel ? 366 : 318, k.heure, R(-(tel ? 160 : 180), -44, tel ? 320 : 360, 88, '#081a34', 'rx="12" stroke="#ff5d73" stroke-width="5"') + T(0, 17, '', { s: tel ? 40 : 48, f: '#ffe9ac', w: 900 }).replace('<text', '<text data-id="h"'), 'stamp')
          + IN(W / 2, tel ? 150 : 100, k.heure, carton('Le pire à mettre en page 1 : l’heure', tel ? 20 : 26, RG), 'pop')
          + `<g data-id="rub">${G(W / 2 + (tel ? 176 : 198), tel ? 226 : 176, ruban(210, 34))}</g>`
          + IN(W / 2, tel ? 600 : 500, k.rien, carton('Le marque-page ne vaut plus rien', tel ? 21 : 26, RG), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 30; i++) {
          const g = $('g' + i), c = $('c' + i), p = $('p' + i); if (!g) continue;
          const gele = t >= k.avant + i * 0.045, chaud1 = i === 29 && t >= k.p30 + 0.3 && t < k.p1, chaud2 = t >= k.tout - 0.6 + i * 0.035 && t < k.prefix + 0.2, repris = t >= k.prefix + 0.2 ? (t >= k.debut ? i < 18 : true) : false;
          const ambre = chaud1 || chaud2 || (i === 0 && t >= k.p1 + 0.3 && t < k.prefix + 0.2) || (t >= k.debut && i >= 18);
          g.style.opacity = !ambre && (gele || repris) ? 1 : 0; c.style.opacity = ambre ? 1 : 0;
          const j = chaud2 ? Math.max(0, 1 - (t - (k.tout - 0.6 + i * 0.035)) * 3) : 0; p.setAttribute('transform', `translate(0 ${n(-j * 16)})`);
        }
        const h = $('h'); if (h) h.textContent = `9 h 04 min ${t >= k.seconde + 0.6 ? '08' : '07'} s`;
        const r = $('rub'); if (r) { const q = pr(t, k.seconde + 0.9, 1.2, E.in); r.setAttribute('transform', `translate(0 ${n(q * 520)}) rotate(${n(q * 40)} ${W / 2 + 160} 270)`); }
      },
    };
  };

  /* 4. La pile de la page : outils en bas, puis system, puis messages. On touche plus bas, on perd plus. */
  plans['L\'ordre des pages'] = ({ k, W, H, tel }) => {
    const cx = tel ? 240 : 400, base = tel ? 570 : 460, w = tel ? 330 : 360, et = tel ? 92 : 88;
    const etage = (id, i, l, nom, c, a) => IN(cx, base - i * et, a, `<g data-id="${id}f">${tome(l, et - 20, c, nom, { g: i * 3 + 2 })}</g><g data-id="${id}c" opacity="0">${tiede(l, et - 20, nom)}</g>`, 'drop');
    const num = (i, a) => IN(cx - w / 2 - (tel ? 22 : 46), base - i * et - 34, a, C(0, 0, 19, U('laiton'), ct(3)) + T(0, 7, String(i + 1), { s: 21, f: BR, w: 900 }), 'pop');
    const verdict = (a, z, t, c) => IN(tel ? 240 : 778, tel ? 626 : 300, a, carton(t, tel ? 22 : 24, c), 'pop', z == null ? {} : { z });
    return {
      html: reserve(W, H, base, { g: 31 }) + ombre(cx, base + 4, w * 0.62, 14)
        + etage('a', 0, w, 'outils', 'tools', k.outils) + etage('b', 1, w - 30, 'system prompt', 'system', k.system) + etage('m', 2, w - 60, 'messages', 'msg', k.messages)
        + num(0, k.outils) + num(1, k.system) + num(2, k.messages)
        + IN(W / 2, tel ? 112 : 92, k.ordre, carton(tel ? 'L’ordre de lecture,|tu ne le choisis pas' : 'L’ordre de lecture : ce n’est pas toi qui le choisis', tel ? 21 : 24), 'pop', { z: k.ajout - 0.3 })
        + IN(tel ? 410 : 636, tel ? 536 : 426, k.ajout, K(0, 0, 1, R(-44, -24, 88, 48, U('amb'), `rx="9" ${ct(3)}`) + T(0, 7, '+ outil', { s: 21, f: BR })), 'droite', { z: k.modif - 0.3 })
        + verdict(k.perdu, k.modif - 0.3, 'Tout est perdu', RG)
        + IN(tel ? 418 : 626, tel ? 444 : 338, k.modif, C(0, 0, 30, RG, ct(3)) + L('M-12 12L8-8l6 6-20 20h-6zM10-10l5-5 6 6-5 5', '#fff', 3.5), 'stamp', { z: k.fin - 0.3 })
        + verdict(k.restent, k.fin - 0.3, tel ? 'Outils lus, conversation à relire' : 'Outils : lus|Conversation : à relire', RG)
        + IN(cx, base - 3 * et + 6, k.fin, tome(w - 110, 48, 'msg', '+ message', { s: 24, gel: false }), 'drop', { d: 0.9, z: k.modele - 0.3 })
        + verdict(k.rien, k.modele - 0.3, 'Rien n’est perdu', VE)
        + IN(W / 2, tel ? 112 : 92, k.modele, carton('Changer de modèle', tel ? 24 : 28, RG), 'stamp')
        + IN(tel ? 418 : 770, tel ? 240 : 440, k.autre, ombre(0, 0, 60) + `<g style="filter:hue-rotate(130deg)">${perso('robot', tel ? 120 : 220)}</g>`, 'droite')
        + IN(tel ? 240 : 778, tel ? 626 : 188, k.autre, carton(tel ? 'Un autre lecteur' : 'Un autre lecteur', 24, RG), 'pop')
        + IN(tel ? 240 : 778, tel ? 680 : 250, k.jamais, carton('Il n’a jamais ouvert ton livre', tel ? 20 : 21, RG), 'rise'),
      tick(t, $) {
        const etat = (id, chaud, a) => { const f = $(id + 'f'), c = $(id + 'c'); if (!f) return; f.style.opacity = chaud ? 0 : 1; c.style.opacity = chaud ? 1 : 0; const q = chaud ? Math.max(0, 1 - (t - a) / 0.9) : 0, dx = Math.sin(t * 40) * 9 * q; for (const e of [f, c]) e.setAttribute('transform', `translate(${n(dx)} 0)`); };
        const tout = t >= k.perdu - 0.2 && t < k.modif - 0.3, partie = t >= k.modif + 0.6 && t < k.fin - 0.3, autre = t >= k.autre;
        etat('a', tout || autre, autre ? k.autre : k.perdu); etat('b', tout || partie || autre, autre ? k.autre + 0.2 : partie ? k.modif + 0.9 : k.perdu + 0.2); etat('m', tout || partie || autre, autre ? k.autre + 0.4 : partie ? k.conv : k.perdu + 0.4);
      },
    };
  };

  /* 5. Où glisser le fermoir. */
  plans['Où glisser le marque-page'] = ({ k, W, H, tel }) => {
    const cx = tel ? 240 : 480, quatre = many(4, (i) => IN(tel ? 240 : 480, (tel ? 300 : 230) + i * (tel ? 70 : 66), k.quatre + i * 0.18, fermoir(300) + G(-190, 0, C(0, 0, 18, '#081a34', 'stroke="#e8c36a" stroke-width="3"') + T(0, 7, String(i + 1), { s: 21 })), 'gauche'));
    const bulles = many(7, (i) => `<g data-id="m${i}">${R(-130, -18, 260, 36, i % 2 ? '#dfd2ff' : '#d8f3ff', `rx="14" ${ct(2.5)}`)}${L(`M-108 0H${i % 2 ? 50 : 90}`, '#6a5a9a', 5)}</g>`);
    const mx = tel ? 150 : 300, my = tel ? 556 : 440, qy = tel ? 300 : 228;
    const perdus = many(4, (i) => `<g data-id="o${i}" opacity="0">${tome(tel ? 110 : 150, 40, ['tools', 'system', 'msg', 'tools'][i], '', { g: i + 4 })}</g>`);
    return {
      html: reserve(W, H, tel ? 560 : 450, { a: 'or', g: 44 })
        + temps(0, k.quatre - 0.2, IN(cx, tel ? 370 : 300, k.poser, fermoir(tel ? 300 : 420), 'gauche', { d: 0.8 }) + IN(cx, tel ? 190 : 150, k.nom, terme('Breakpoint', 'le marque-page posé dans la demande', tel ? 400 : 440), 'stamp'))
        + temps(k.quatre - 0.2, k.conv - 0.2, quatre + IN(cx, tel ? 150 : 128, k.quatre, carton('4 breakpoints au plus', 28), 'stamp'), 0.2)
        + temps(k.conv - 0.2, k.manuel - 0.3, G(cx, 0, bulles) + `<g data-id="f1">${G(cx, 0, fermoir(320))}</g>` + IN(tel ? 240 : 160, tel ? 120 : 260, k.api, carton(tel ? 'Conversation : laisse l’API faire' : 'Laisse l’API|faire', 24, VE), 'pop') + IN(tel ? 240 : 800, tel ? 636 : 260, k.avance, carton(tel ? 'Posé à la fin, il avance|à chaque message' : 'Posé à la fin,|il avance à|chaque message', 22), 'rise'))
        + temps(k.manuel - 0.3, null, IN(mx, my, k.manuel, ombre(0, 2, 150) + tome(tel ? 220 : 300, 120, 'system', 'manuel', { s: 34 }), 'drop') + IN(mx, qy + (tel ? 0 : 20), k.diff, `<g data-id="qq">${billet(tel ? 210 : 250, 66, 'question ?', 28)}</g>`, 'pop')
          + `<g data-id="f2">${G(mx, 0, fermoir(tel ? 250 : 340))}</g>` + perdus
          + IN(tel ? 380 : 730, tel ? 220 : 120, k.personne, carton(tel ? 'Personne ne|les rouvrira' : 'Des livres que personne|ne rouvrira', tel ? 20 : 22, RG), 'pop', { z: k.juste })
          + IN(tel ? 380 : 730, tel ? 306 : 192, k.paies, carton('Payé, jamais relu', tel ? 19 : 22, RG), 'stamp', { z: k.juste })
          + IN(tel ? 380 : 730, tel ? 240 : 230, k.juste, carton(tel ? 'Juste avant|la question' : 'Juste avant la question', tel ? 21 : 26, VE), 'stamp')
          + IN(tel ? 380 : 730, tel ? 340 : 304, k.stable, carton(tel ? 'là où finit|le stable' : 'là où s’arrête ce qui est stable', 21, GI), 'rise')),
      tick(t, $) {
        const base = tel ? 566 : 440, pas = tel ? 54 : 44, q = cl((t - k.conv) / Math.max(3, k.manuel - k.conv - 0.6)) * 7;
        let haut = base;
        for (let i = 0; i < 7; i++) { const m = $('m' + i); if (!m) continue; const p = E.out(cl(q - i + 0.4)); const y = base - i * pas - (1 - p) * 30; m.setAttribute('transform', `translate(0 ${n(y)})`); m.style.opacity = p; if (p > 0.5) haut = base - i * pas; }
        $('f1')?.setAttribute('transform', `translate(0 ${n(haut - base + (1 - pr(t, k.fin, 0.5)) * 0 - 24)})`);
        const f2 = $('f2'); if (f2) { const d = pr(t, k.juste, 0.9, E.io), y = lerp(qy - (tel ? 56 : 30), qy + (tel ? 112 : 106), d); f2.setAttribute('transform', `translate(0 ${n(y - (1 - pr(t, k.apres, 0.6)) * 300)})`); f2.style.opacity = pr(t, k.apres, 0.2); }
        const qq = $('qq'); if (qq) { const c = t > k.diff && t < k.juste ? ((t - k.diff) / 1.6) % 1 : 1; qq.setAttribute('transform', `scale(${n(0.8 + 0.2 * E.back(cl(c * 3)))})`); }
        for (let i = 0; i < 4; i++) { const o = $('o' + i); if (!o) continue; const a = k.personne + i * 0.45 - 0.9, p = pr(t, a, 0.8, E.io); o.setAttribute('transform', `translate(${n(lerp(mx, tel ? 392 : 730, p))} ${n(lerp(qy, (tel ? 566 : 442) - i * (tel ? 52 : 46), p) - Math.sin(p * Math.PI) * 60)})`); o.style.opacity = t > a ? (t > k.juste ? 0.3 : 1) : 0; }
      },
    };
  };

  /* 6. Cinq mille livres, puis un seul. */
  plans['Cinq mille livres'] = ({ k, W, H, tel }) => {
    const h = des(61), col = tel ? 12 : 26, lig = tel ? 8 : 6, x0 = tel ? 24 : 30, y0 = tel ? 190 : 150, pw = (W - 2 * x0) / col, ry = tel ? 52 : 48;
    const dos = many(lig, (r) => many(col, (i) => { const ht = 26 + h() * 16; return `<g data-id="d${r * col + i}">${R(x0 + i * pw + 2, y0 + r * ry + (44 - ht), pw - 4, ht, ['#7a2f38', '#2f5a55', '#34496e', '#8a6a34', '#5b3a5e', '#1d7fa6', '#7650c4'][h() * 7 | 0], 'rx="3" stroke="#061026" stroke-width="2"')}</g>`; }) + R(x0 - 6, y0 + r * ry + 44, W - 2 * x0 + 12, 6, U('bois')));
    const levier = (i, nom, a) => { const x = tel ? 84 + (i % 2) * 150 : 120, y = tel ? 160 + Math.floor(i / 2) * 78 : 130 + i * 92; return IN(x, y, a, R(-48, -20, 96, 40, '#081a34', 'rx="20" stroke="#e8c36a" stroke-width="3"') + `<g data-id="l${i}">${C(-26, 0, 14, '#8aa7bd', ct(2.5))}</g>` + T(0, 42, nom, { s: 19 }), 'gauche'); };
    const livres = many(16, (i) => { const x = tel ? 150 + (i % 4) * 82 : 360 + (i % 8) * 66, y = tel ? 420 + Math.floor(i / 4) * 62 : 260 + Math.floor(i / 8) * 130; return `<g data-id="s${i}" opacity="0">${G(x, y, K(0, 0, 1, R(-24, -tel * 0 - (tel ? 22 : 50), 48, tel ? 44 : 100, U(['tools', 'system', 'msg', 'chaud'][i % 4]), 'rx="5" stroke="#061026" stroke-width="3"') + R(-18, tel ? -12 : -34, 36, 6, U('laiton')) + R(-18, tel ? 6 : 28, 36, 6, U('laiton'))))}</g>`; });
    return {
      html: reserve(W, H, tel ? 590 : 450, { a: 'or', g: 52 })
        + temps(0, k.mille - 0.3, IN(tel ? 240 : 400, tel ? 300 : 280, k.erreur, feuille(tel ? 340 : 420, 260) + T(0, -96, 'system prompt', { s: 22, f: '#7a4c12' }), 'drop') + IN(tel ? 240 : 400, tel ? 290 : 270, k.dupont - 0.4, R(-(tel ? 160 : 195), -32, tel ? 320 : 390, 64, U('amb'), 'rx="8" stroke="#5a2a08" stroke-width="3"') + T(0, 9, '« Tu parles à madame Dupont »', { s: 26, f: '#4a1e06', max: tel ? 300 : 370 }), 'stamp')
          + qui(tel ? 360 : 820, tel ? 656 : 500, tel ? 180 : 230, k.erreur, 'Albert', 'albert') + IN(tel ? 320 : 780, tel ? 462 : 260, k.poli, bulle('Bah quoi ? C’est poli.', OR, 'd', 22), 'pop'))
        + temps(k.mille - 0.3, k.options - 0.3, dos
          + IN(W / 2, tel ? 118 : 96, k.mille, R(-170, -30, 340, 60, '#081a34', 'rx="12" stroke="#ff5d73" stroke-width="4"') + T(0, 11, '', { s: 32, f: '#ffb3bf' }).replace('<text', '<text data-id="n"'), 'pop', { z: k.seul })
          + IN(W / 2, tel ? 638 : 500, k.profite, carton(tel ? 'Personne ne profite du|marque-page des autres' : 'Personne ne profite du marque-page des autres', 22, RG), 'rise', { z: k.nom })
          + temps(k.nom, null, G(W / 2, tel ? 640 : 496, R(-170, -30, 340, 60, '#dfd2ff', `rx="18" ${ct(3)}`) + T(-62, 8, 'message…', { s: 22, f: EC }) + R(36, -20, 122, 40, U('amb'), 'rx="8" stroke="#5a2a08" stroke-width="2.5"') + T(97, 8, 'Dupont', { s: 22, f: '#4a1e06' })))
          + `<g data-id="un">${ombre(0, 60, 180)}${lueur(0, 0, 280, 170, 'or')}${G(0, 55, tome(tel ? 300 : 360, 104, 'system', 'le même pour tous', { s: 30 }))}</g>`
          + IN(W / 2, tel ? 118 : 100, k.seul, carton('Un seul livre, pour tout le monde', tel ? 21 : 28, VE), 'stamp'))
        + temps(k.options - 0.3, null, levier(0, 'option 1', k.options) + levier(1, 'option 2', k.options + 0.2) + levier(2, 'option 3', k.options + 0.4) + levier(3, 'option 4', k.options + 0.6) + livres
          + IN(tel ? 240 : 590, tel ? 348 : 130, k.options, carton('Des bouts de consigne optionnels', tel ? 20 : 23), 'pop', { z: k.seize })
          + IN(tel ? 240 : 590, tel ? 348 : 130, k.seize, carton('4 options = 16 livres', 30, RG), 'stamp')
          + IN(tel ? 240 : 590, tel ? 668 : 490, k.abo, carton(tel ? 'abonnés, professionnels…' : 'un pour les abonnés, un pour les professionnels…', 20), 'rise')),
      tick(t, $) {
        const total = (tel ? 12 : 26) * (tel ? 8 : 6), m = cl((t - k.mille) / Math.max(1.2, k.livres - k.mille + 0.6)), f = pr(t, k.seul - 0.9, 1, E.io);
        for (let i = 0; i < total; i++) { const d = $('d' + i); if (!d) break; d.style.opacity = i <= m * total ? (f > 0 ? Math.max(0.07, 1 - f * 1.3) : 1) : 0.08; }
        const c = $('n'); if (c) c.textContent = `${Math.max(1, Math.round(5000 * m)).toLocaleString('fr-FR')} livre${m > 0 ? 's' : ''}`;
        const u = $('un'); if (u) { u.setAttribute('transform', `translate(${W / 2} ${tel ? 370 : 310}) scale(${n(0.3 + 0.7 * E.back(f))})`); u.style.opacity = cl(f * 2); }
        const q = [k.options + 1.2, k.abo, k.pro, k.quatre + 0.5]; let on = 0;
        for (let i = 0; i < 4; i++) { const a = q[i], v = pr(t, a, 0.3); if (t >= a) on++; const l = $('l' + i); if (l) { l.setAttribute('transform', `translate(${n(52 * v)} 0)`); l.firstChild.setAttribute('fill', v > 0.5 ? OR : '#8aa7bd'); } }
        const nb = 2 ** on; for (let i = 0; i < 16; i++) { const s = $('s' + i); if (s) s.style.opacity = i < nb ? 1 : 0; }
      },
    };
  };

  /* 7. Le comptoir : les pièces disent le prix. */
  plans['Une avance, puis des remises'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 460, y = tel ? 420 : 380, xs = tel ? [90, 240, 390] : [220, 480, 740], r = tel ? 44 : 60, e = tel ? 11 : 12;
    const socle = (x) => R(x - r - 14, y, 2 * r + 28, 20, U('bois'), `rx="6" ${ct(3)}`) + R(x - r - 14, y + 3, 2 * r + 28, 3, '#c98a52');
    const col = (x, q, a, nom, val, c, extra = '') => socle(x) + IN(x, y, a, pile(q, r, e) + extra, 'drop', { d: 0.8 }) + IN(x, y + 58, a, carton(nom, tel ? 19 : 22, c), 'rise') + IN(x, y - q * e - 44, a + 0.3, T(0, 0, val, { s: tel ? 34 : 42, f: '#ffe9ac', w: 900 }), 'pop');
    const duo = tel ? [128, 352] : [300, 660];
    return {
      html: reserve(W, H, sol, { a: 'or', g: 66 })
        + temps(0, k.compte - 0.3, IN(W / 2, tel ? 118 : 94, k.combien, carton('Et ça rapporte combien ?', 27), 'pop')
          + col(xs[0], 10, k.poser - 0.4, tel ? 'Lecture|normale' : 'Lecture normale', '1', GI)
          + col(xs[1], 10, k.poser, tel ? 'Poser' : 'Poser', '1,25', RG)
          + IN(xs[1], y - 10 * e, k.quart, `<g transform="translate(0 0)">${pile(2.5 | 0, r, e)}${G(0, -2 * e, EL(0, -e * 0.5, r, r * 0.27, '#f6d578', `stroke="${BR}" stroke-width="2"`))}</g>`, 'drop')
          + IN(xs[1], tel ? 528 : 500, k.quart, carton('+ un quart', 20, RG), 'rise')
          + col(xs[2], 1, k.reprendre, 'Reprendre', '0,1', VE)
          + IN(xs[2], tel ? 196 : 196, k.dix, carton('10 fois moins', tel ? 21 : 26, VE), 'stamp')
          + IN(tel ? 240 : 740, tel ? 642 : 500, k.vingt, carton(tel ? 'parfois ÷ 20 ou ÷ 40,|selon le modèle' : 'parfois 20 ou 40, selon le modèle', 19), 'rise'))
        + temps(k.compte - 0.3, null, IN(W / 2, tel ? 118 : 94, k.compte, carton('Deux questions', 27), 'pop')
          + socle(duo[0]) + socle(duo[1])
          + IN(duo[0], tel ? 220 : 180, k.compte, billet(tel ? 170 : 200, 54, 'question 1', 25), 'drop', { z: k.sans }) + IN(duo[1], tel ? 220 : 180, k.compte + 0.4, billet(tel ? 170 : 200, 54, 'question 2', 25), 'drop', { z: k.sans })
          + IN(duo[0], y, k.sans, pile(10, r, e), 'drop') + IN(duo[0], y - 10 * e, k.sans + 0.4, pile(10, r, e), 'drop')
          + IN(duo[1], y, k.avec, pile(10, r, e) + G(0, -10 * e, pile(2, r, e)), 'drop') + IN(duo[1], y - 12 * e, k.presque, pile(1, r, e), 'drop')
          + IN(duo[0], y + 58, k.sans, carton('Sans : 2', 24, RG), 'rise') + IN(duo[1], y + 58, k.avec, carton('Avec : 1,35', 24, VE), 'rise')
          + IN(W / 2, tel ? 540 : 250, k.rentable, carton(tel ? 'Rentable dès la 2e question' : 'Rentable dès la|2e question', tel ? 22 : 26, VE), 'stamp')
          + IN(W / 2, tel ? 650 : 332, k.condition, carton(tel ? '…à condition qu’il|y en ait une' : '…s’il y en a une', 22, OR), 'rise')),
    };
  };

  /* 8. Le sablier : le marque-page tombe au bout de cinq minutes sans lecture. */
  plans['Cinq minutes'] = ({ k, W, H, tel }) => {
    const sx = tel ? 140 : 300, sy = tel ? 360 : 300, s = tel ? 1.35 : 1.5;
    const bk = tel ? [358, 420] : [640, 410];
    return {
      html: reserve(W, H, tel ? 560 : 450, { g: 71 })
        + temps(0, k.heure - 0.3, K(sx, sy, s, sablier('s1'))
          + IN(bk[0], bk[1], 0.2, ombre(0, 2, 110) + tome(tel ? 180 : 250, 90, 'system', 'manuel', { s: 30 }), 'drop')
          + `<g data-id="rub">${G(bk[0] + (tel ? 68 : 92), bk[1] - 112, ruban(150, 30))}</g>`
          + IN(sx, tel ? 520 : 496, k.cinq, carton('5 minutes sans lecture', tel ? 20 : 22, RG), 'rise', { z: k.remet - 0.2 })
          + IN(W / 2 + (tel ? 0 : 160), tel ? 128 : 100, k.reste, carton(tel ? 'Il ne reste pas|éternellement' : 'Il ne reste pas éternellement', 24), 'pop', { z: k.ttl - 0.2 })
          + IN(W / 2 + (tel ? 0 : 160), tel ? 132 : 128, k.ttl, terme('TTL', 'la durée de vie du marque-page', tel ? 360 : 380), 'stamp')
          + IN(tel ? 240 : 640, tel ? 610 : 486, k.remet, carton(tel ? 'Chaque lecture remet|le minuteur à zéro' : 'Chaque lecture remet le minuteur à zéro', 22, VE), 'rise')
          + `<g data-id="qs">${billet(150, 48, 'question ?', 22)}</g>`)
        + temps(k.heure - 0.3, k.ouverture - 0.3, K(tel ? 124 : 240, tel ? 400 : 320, tel ? 0.8 : 0.9, sablier('s2')) + K(tel ? 332 : 520, tel ? 370 : 290, tel ? 1.35 : 1.5, sablier('s3'))
          + G(tel ? 124 : 240, tel ? 516 : 446, carton('5 min', 24)) + G(tel ? 332 : 520, tel ? 556 : 482, carton('1 heure', 28, OR))
          + IN(W / 2, tel ? 124 : 94, k.vingt, carton(tel ? 'Une question toutes|les 20 minutes ?' : 'Une question toutes les 20 minutes ?', 24), 'pop')
          + IN(tel ? 240 : 780, tel ? 630 : 240, k.double, carton(tel ? 'Poser : le double' : 'Poser coûte|le double', 24, RG), 'stamp') + IN(tel ? 240 : 780, tel ? 686 : 350, k.trois, carton(tel ? 'Rentable dès 3 questions' : 'Rentable à partir|de 3 questions', 22, VE), 'rise'))
        + temps(k.ouverture - 0.3, null, IN(W / 2 + (tel ? 0 : 60), tel ? 390 : 340, k.ouverture, R(-(tel ? 190 : 230), 20, tel ? 380 : 460, 110, U('bois'), `rx="10" ${ct(4)}`) + R(-(tel ? 200 : 245), 4, tel ? 400 : 490, 24, U('laiton'), `rx="6" ${ct(3)}`) + T(0, 88, 'RÉCEPTION', { s: 34, f: '#ffe9ac', w: 900 }) + G(tel ? 60 : 110, 2, tome(tel ? 170 : 200, 70, 'system', 'manuel', { s: 26 })), 'rise')
          + IN(W / 2, tel ? 124 : 94, k.ouverture, carton('Avant l’ouverture', 26), 'pop')
          + IN(tel ? 130 : 340, tel ? 240 : 200, k.demande, `<g data-amb="bob" data-m="5" data-p="2" data-ph="0">${R(-64, -40, 128, 80, '#fffaf0', `rx="6" ${ct(3)}`)}${L('M-62-36L0 8l62-44', BR, 3)}</g>` + G(0, 66, carton('demande sans réponse', 19)), 'gauche')
          + IN(tel ? 328 : 690, tel ? 246 : 222, k.poser, ruban(94, 34), 'drop')
          + IN(tel ? 390 : 850, tel ? 660 : 500, k.client - 0.5, ombre(0, 0, 50) + perso('client', tel ? 140 : 190), 'droite')
          + IN(tel ? 180 : 590, tel ? 600 : 496, k.client, carton(tel ? 'Le 1er client|n’attendra pas' : 'Le premier client n’attendra pas', 22, VE), 'stamp')),
      tick(t, $) {
        /* Le sable coule ; chaque lecture le retourne. */
        const lectures = [0, k.remet + 0.6, k.remet + 2, k.ecrivent + 0.4, k.ecrivent + 1.9];
        const a = lectures.filter((x) => t >= x).pop() || 0, q = a === 0 ? 1 - cl((t - k.cinq + 0.6) / Math.max(1, k.tombe - k.cinq + 0.6)) : t >= k.remet ? 1 - (t - a) / 5 : 1;
        coule($, 's1', t >= k.remet && t < k.remet + 0.6 ? 1 : cl(q));
        const r = $('rub'); if (r) { const p = t >= k.remet - 0.2 ? 0 : pr(t, k.tombe, 1, E.in), retour = t >= k.remet - 0.2; r.setAttribute('transform', `translate(${n(p * 60)} ${n(p * 300)}) rotate(${n(p * 30)} ${bk[0]} ${bk[1]})`); r.style.opacity = retour || p < 1 ? 1 : 0; }
        const qs = $('qs'); if (qs) { const v = lectures.slice(1).find((x) => t >= x - 0.6 && t < x + 0.3); qs.style.opacity = v ? 1 : 0; if (v) { const p = pr(t, v - 0.6, 0.6, E.io); qs.setAttribute('transform', `translate(${n(bk[0])} ${n(lerp(tel ? 200 : 180, bk[1] - 140, p))})`); } }
        coule($, 's2', 1 - cl((t - k.heure) / 2.2)); coule($, 's3', 1 - cl((t - k.heure) / 30));
      },
    };
  };

  /* 9. La panne sans bruit : la cloche ne sonne pas, la jauge tombe. */
  plans['La panne sans bruit'] = ({ k, W, H, tel }) => {
    const gx = tel ? 240 : 480, gy = tel ? 450 : 420, r = tel ? 180 : 220;
    const pt = (v, q = 1) => { const a = Math.PI * (1 - v); return [Math.cos(a) * r * q, -Math.sin(a) * r * q]; };
    const arc = (v0, v1, c, e) => { const [a, b] = pt(v0), [x, y] = pt(v1); return L(`M${n(a)} ${n(b)}A${r} ${r} 0 0 1 ${n(x)} ${n(y)}`, c, e); };
    const cadran = arc(0, 1, '#061026', 46) + arc(0, 1, U('laiton'), 40) + arc(0, 0.8, '#5a2a44', 24) + arc(0.8, 1, '#2f8a64', 24) + many(11, (i) => { const [x, y] = pt(i / 10, 1.13); return i % 5 === 0 || i === 8 ? T(x, y + 6, i * 10 + ' %', { s: 19, f: i === 8 ? VE : '#d6ecff' }) : ''; })
      + `<g data-id="aig">${F('M-12-6L' + (r - 30) + ' -2V2L-12 6Z', OR, ct(2.5))}</g>` + C(0, 0, 20, U('laiton'), ct(3));
    const cloche = F('M-54 30Q-42 20-40-18a40 40 0 0 1 80 0Q42 20 54 30Z', U('laiton'), ct(4)) + C(0, 44, 12, U('laiton'), ct(3)) + C(0, -62, 8, U('laiton'), ct(3));
    const note = (a, t, i) => IN(tel ? 240 : 780, tel ? 520 + i * 62 : 220 + i * 90, a, carton(t, 24, RG) + G(tel ? 108 : 92, -20, ko(13)), 'pop', { z: k.facture });
    return {
      html: reserve(W, H, tel ? 600 : 470, { a: 'vi', g: 83 })
        + temps(0, k.chiffre - 0.3, IN(tel ? 240 : 380, tel ? 330 : 270, k.mystere, K(0, 0, tel ? 1.7 : 2, cloche) + L('M-130 100L130-130', RG, 14), 'pop')
          + IN(W / 2, tel ? 126 : 96, k.plus, carton('Quand le marque-page ne marche plus…', tel ? 20 : 26), 'pop')
          + note(k.previent, 'personne ne prévient', 0) + note(k.erreur, 'pas d’erreur', 1) + note(k.alerte, 'pas d’alerte', 2)
          + IN(tel ? 240 : 780, tel ? 586 : 280, k.facture, feuille(200, 170) + T(0, -40, 'FACTURE', { s: 30, f: EC }) + T(0, 40, '↑', { s: 80, f: '#d2364c', w: 900 }), 'stamp'))
        + temps(k.chiffre - 0.3, k.mefie - 0.3, IN(W / 2, tel ? 126 : 96, k.chiffre, carton(tel ? 'Surveille un chiffre' : 'Un chiffre à surveiller', 26), 'pop', { z: k.hit - 0.2 })
          + IN(W / 2, tel ? 132 : 112, k.hit, terme('Cache hit rate', 'la part de la lecture faite au marque-page', tel ? 430 : 470), 'stamp')
          + IN(gx, gy, k.part, cadran, 'pop')
          + IN(gx, gy + (tel ? 66 : 62), k.agent, carton('Agent à étapes : au moins 80 %', tel ? 20 : 24, VE), 'rise', { z: k.palace - 0.3 })
          + IN(gx, gy + (tel ? 66 : 62), k.palace, R(-180, -30, 360, 60, '#081a34', 'rx="12" stroke="#e8c36a" stroke-width="3"') + T(0, 10, '', { s: 26 }).replace('<text', '<text data-id="rp"'), 'pop'))
        + temps(k.mefie - 0.3, null, IN(tel ? 240 : 430, tel ? 330 : 300, k.montre - 0.6, ombre(0, 122, 180) + G(0, 118, tome(tel ? 300 : 380, 180, 'system', '', { g: 11 })) + G(0, 40, carton('lu au marque-page', 28, GI)), 'drop')
          + IN(tel ? 240 : 430, tel ? 120 : 108, k.mefie, carton('Le compteur input_tokens', tel ? 22 : 28, OR), 'pop')
          + IN(tel ? 240 : 430, tel ? 182 : 160, k.montre, billet(tel ? 240 : 260, 44, 'le reste, hors cache', 20), 'drop')
          + IN(tel ? 240 : 790, tel ? 480 : 300, k.montre, R(-90, -52, 180, 104, '#081a34', 'rx="14" stroke="#e8c36a" stroke-width="4"') + T(0, -20, 'input_tokens', { s: 22, f: '#d6ecff' }) + R(-64, 4, 20, 24, OR, 'rx="3"') + T(22, 24, 'petit', { s: 24, f: OR }), 'droite')
          + IN(W / 2, tel ? 600 : 490, k.petit, carton(tel ? 'Tout petit quand|tout va bien' : 'Il a l’air tout petit quand tout va bien', 24, VE), 'stamp')),
      tick(t, $) {
        const a = $('aig'); if (a) { const v = t < k.palace ? 0.8 * pr(t, k.agent + 0.4, 1.2, E.io) : t < k.zero ? lerp(0.8, 0.92, pr(t, k.palace, 0.9, E.io)) : lerp(0.92, 0, pr(t, k.zero + 0.5, 1.1, E.bounce)); a.setAttribute('transform', `rotate(${n(-180 + v * 180)})`); }
        const rp = $('rp'); if (rp) { rp.textContent = t >= k.zero + 0.5 ? 'Depuis lundi : 0 %' : 'Raclette Palace : 92 %'; rp.setAttribute('fill', t >= k.zero + 0.5 ? '#ff9db0' : '#fff'); }
      },
    };
  };

  /* 10. Deux pages côte à côte : la première ligne diffère. */
  plans['La ligne coupable'] = ({ k, W, H, tel }) => {
    const pw = tel ? 220 : 300, ph = tel ? 260 : 300, x = tel ? [122, 358] : [290, 630], y = tel ? 390 : 300;
    const compteur = (cx, cy, nom, id, c) => R(-(tel ? 104 : 140), -56, tel ? 208 : 280, 112, '#081a34', `rx="16" stroke="${c}" stroke-width="5"`) + T(0, -18, nom, { s: 21, f: '#d6ecff' }) + T(0, 34, '0', { s: 40, w: 900, f: c }).replace('<text', `<text data-id="${id}"`);
    const dy = -ph / 2 + 62;
    const doc = (i, code, a) => IN(x[i], y, a, feuille(pw, ph) + T(0, -ph / 2 - 16, 'demande ' + (i + 1), { s: 20 }), 'rise')
      + `<g data-id="li${i}">${G(x[i], y + dy, `<g data-fx="fade" data-a="${a}">${R(-pw / 2 + 10, -22, pw - 20, 44, U('amb'), `rx="8" stroke="#5a2a08" stroke-width="3"`)}${T(0, 8, 'session : ' + code + '…', { s: tel ? 22 : 26, f: '#4a1e06' })}</g>`)}</g>`;
    return {
      html: reserve(W, H, tel ? 590 : 470, { g: 95 })
        + temps(0, k.compare - 0.3, IN(W / 2, tel ? 124 : 96, k.deux, carton('Deux compteurs, sur chaque demande', tel ? 20 : 26), 'pop')
          + IN(tel ? 122 : 290, tel ? 230 : 210, k.ecrit, compteur(0, 0, tel ? 'Écrit au cache' : 'Écrit dans le cache', 'n1', '#ff9db0'), 'pop') + IN(tel ? 358 : 670, tel ? 230 : 210, k.lu, compteur(0, 0, tel ? 'Lu du cache' : 'Lu depuis le cache', 'n2', GI), 'pop')
          + IN(W / 2, tel ? 486 : 400, k.pose, ombre(0, 2, 160) + tome(tel ? 300 : 340, 90, 'system', 'manuel', { s: 30, gel: false }), 'drop') + `<g data-id="rubs">${ruban(70, 28)}</g>`
          + IN(W / 2, tel ? 590 : 490, k.change, carton('Quelque chose change tout en haut', tel ? 20 : 24, RG), 'stamp'))
        + temps(k.compare - 0.3, null, IN(W / 2, tel ? 116 : 88, k.compare, carton('Deux demandes, côte à côte', 24), 'pop', { z: k.numero })
          + IN(W / 2, tel ? 116 : 88, k.numero, carton(tel ? 'Un numéro par conversation,|en page 1' : 'Un numéro différent par conversation, en page 1', 21, RG), 'stamp', { z: k.deplace })
          + IN(W / 2, tel ? 116 : 88, k.deplace, carton('Derrière le marque-page', 26, VE), 'stamp')
          + doc(0, '7f3a', k.compare) + doc(1, '9c1', k.compare + 0.3)
          + `<g data-id="loupe" opacity="0">${C(0, 0, 44, GI, 'fill-opacity=".14" stroke="#e8c36a" stroke-width="8"')}${L('M32 32L66 66', BR, 16)}</g>`
          + temps(k.deplace - 0.2, null, x.map((a) => G(a, y + 36, fermoir(pw + 10))).join(''))
          + qui(tel ? 404 : 876, tel ? 690 : 500, tel ? 130 : 200, k.premiere, 'Albert', 'albert') + IN(tel ? 360 : 850, tel ? 556 : 280, k.petite - 0.8, bulle(tel ? 'Ah. C’est ma|petite ligne.' : 'Ah. C’est ma|petite ligne.', OR, 'd', 21), 'pop', { z: k.numero })
          + IN(tel ? 160 : 460, tel ? 620 : 502, k.retombe - 0.4, carton('La facture retombe', 26, VE) + G(-(tel ? 148 : 168), 0, pile(2, 18, 9)), 'stamp')),
      tick(t, $) {
        const a = $('n1'), b = $('n2'); if (a) a.textContent = `${Math.round(40000 * pr(t, k.ecrit + 0.3, 1.2)).toLocaleString('fr-FR')}`; if (b) b.textContent = '0';
        const rb = $('rubs'); if (rb) { const p = t > k.pose + 0.4 ? ((t - k.pose) / 1.1) % 1 : 0, i = Math.floor((t - k.pose) / 1.1); rb.setAttribute('transform', `translate(${n(W / 2 + ((i % 3) - 1) * 70)} ${n((tel ? 386 : 300) + Math.min(1, p * 2) * 0 - (1 - cl(p * 2)) * 60)})`); rb.style.opacity = t > k.pose + 0.4 ? 1 - cl((p - 0.7) * 3.3) : 0; }
        for (let i = 0; i < 2; i++) { const li = $('li' + i); if (li) { const p = pr(t, k.deplace, 1.1, E.io); li.setAttribute('transform', `translate(0 ${n(p * (ph - 104))})`); } }
        const lp = $('loupe'); if (lp) { const p = pr(t, k.premiere, Math.max(1.5, k.b - k.premiere), E.io); lp.setAttribute('transform', `translate(${n(lerp(x[0] + 50, x[1] + 50, p))} ${y + dy + 8})`); lp.style.opacity = t > k.premiere - 0.3 && t < k.petite - 0.8 ? 1 : 0; }
      },
    };
  };

  /* 11. Ne rature pas la page un : ajoute à la fin. Puis ranger par rythme. */
  plans['Ajouter sans déchirer'] = ({ k, W, H, tel }) => {
    const p1 = tel ? [134, 350] : [260, 300];
    const rang = (i) => (tel ? [240, 204 + i * 176] : [170 + i * 310, 300]);
    const plateau = (i, a, titre, sous, c, corps) => IN(...rang(i), k.rythme - 0.4 + i * 0.35, R(tel ? -220 : -140, tel ? -78 : -150, tel ? 440 : 280, tel ? 156 : 300, '#081a34', `rx="18" stroke="${c}" stroke-width="4" fill-opacity=".9"`)
      + `<g data-fx="pop" data-a="${a}">${G(tel ? -110 : 0, tel ? 38 : 4, corps)}</g>` + T(tel ? 104 : 0, tel ? -20 : -108, titre, { s: 28, f: c, max: tel ? 200 : 250 }) + T(tel ? 100 : 0, tel ? 16 : 106, tel ? sous.replace(', ', ',|').replace('à chaque', '|à chaque') : sous, { s: 20, w: 600, max: tel ? 226 : 260 }), tel ? 'droite' : 'rise');
    return {
      html: reserve(W, H, tel ? 600 : 470, { a: 'or', g: 105 })
        + temps(0, k.ranger - 0.3, IN(W / 2, tel ? 124 : 96, k.changer, carton('Une consigne doit changer ?', tel ? 22 : 28), 'pop')
          + IN(p1[0], p1[1], 0.2, feuille(tel ? 190 : 240, 270) + T(0, -105, 'page 1', { s: 20, f: '#7a4c12' }), 'rise')
          + IN(p1[0], p1[1], k.page, ko(48), 'stamp') + IN(p1[0], p1[1] + 176, k.page, carton(tel ? 'Ne la corrige pas' : 'Ne corrige pas la page 1', 22, RG), 'rise')
          + IN(tel ? 360 : 690, p1[1], 0.5, feuille(tel ? 190 : 240, 270) + T(0, -105, 'la fin', { s: 20, f: '#7a4c12' }), 'rise')
          + IN(tel ? 360 : 690, p1[1] + 80, k.note, `<g transform="rotate(-4)">${R(-(tel ? 84 : 105), -40, tel ? 168 : 210, 80, U('amb'), 'rx="6" stroke="#5a2a08" stroke-width="3"')}${T(0, 9, '+ une note', { s: 28, f: '#4a1e06' })}</g>`, 'drop')
          + IN(tel ? 340 : 690, p1[1] + 176, k.system, carton(tel ? 'message system' : 'un message system', 22, VE), 'stamp') + IN(W / 2, tel ? 600 : 520, k.system + 0.6, carton('accepté par beaucoup de modèles récents', tel ? 19 : 20), 'rise'))
        + temps(k.ranger - 0.3, null, IN(W / 2, tel ? 96 : 96, k.rythme - 0.6, carton(tel ? 'À quel rythme ça bouge ?' : 'À quel rythme chaque chose bouge ?', 24), 'pop')
          + plateau(0, k.devant - 0.8, 'Devant', 'pour tous, ne change jamais', GI, tome(tel ? 170 : 200, 76, 'tools', 'commun', { s: 24 }))
          + plateau(1, k.skill - 0.4, 'Skill', 'ouverte au besoin', '#c3a6ff', `<g data-id="sk">${G(0, 0, tome(tel ? 168 : 190, 56, 'msg', 'procédure', { s: 22, gel: false }))}</g>` + `<g data-id="sko" opacity="0">${G(0, -(tel ? 62 : 70), feuille(tel ? 110 : 130, tel ? 70 : 66))}</g>`)
          + plateau(2, k.message - 0.9, 'Message', 'ce qui change à chaque fois', OR, `<g data-amb="bob" data-m="5" data-p="1.8" data-ph="0">${G(0, -30, billet(tel ? 160 : 200, 70, 'question ?', 27))}</g>`)
          + IN(rang(1)[0] + (tel ? 104 : 0), rang(1)[1] + (tel ? 50 : 176), k.vingt - 0.4, carton('1 fois sur 20', 20), 'pop')
          + IN(rang(1)[0] + (tel ? -112 : 0), rang(1)[1] + (tel ? 58 : 56), k.ajoute, carton('ajoutée à la fin', 19, VE), 'rise')),
      tick(t, $) {
        const s = $('sk'), o = $('sko'); if (!s) return; const p = pr(t, k.besoin - 0.3, 0.7, E.back) * (1 - pr(t, k.ajoute + 1.2, 0.5));
        o.style.opacity = cl(p * 2); o.setAttribute('transform', `translate(0 ${n((1 - p) * 40)})`);
      },
    };
  };

  /* 12. Le défi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options;
    const ordre = tel ? [[240, 240], [240, 370], [240, 500]] : [[200, 330], [480, 330], [760, 330]];
    const rangee = (it, i) => IN(W / 2, (tel ? 342 : 250) + i * (tel ? 100 : 82), it.a, R(-(tel ? 226 : 340), -32, tel ? 452 : 680, 64, U('feuille'), `rx="12" ${ct(3.5)}`) + R(-(tel ? 226 : 340), -32, 14, 64, U(['tools', 'system', 'msg'][i])) + T(0, 9, it.txt, { s: tel ? 24 : 28, f: EC, max: tel ? 380 : 560 }), 'gauche')
      + (it.on != null ? IN(W / 2 + (tel ? 212 : 326), (tel ? 342 : 250) + i * (tel ? 100 : 82), it.on, ok(26), 'stamp') : '') + (it.mal != null ? IN(W / 2 + (tel ? 212 : 326), (tel ? 342 : 250) + i * (tel ? 100 : 82), it.mal, ko(22), 'stamp') : '');
    return {
      html: reserve(W, H, tel ? 620 : 480, { a: 'or', g: 117 })
        + temps(0, k.un - 0.3, IN(W / 2, tel ? 116 : 96, k.toi, carton('À toi', 34, OR), 'stamp')
          + IN(...ordre[0], k.date, billet(tel ? 300 : 230, tel ? 74 : 150, 'date et heure', 28), 'drop') + IN(...ordre[1], k.puis, ombre(0, 60, 130) + G(0, 55, tome(tel ? 280 : 230, tel ? 90 : 120, 'system', 'contrat', { s: 30, gel: false })), 'drop') + IN(...ordre[2], k.question, billet(tel ? 300 : 230, tel ? 74 : 110, 'question ?', 28), 'drop')
          + IN(ordre[1][0], ordre[1][1] + (tel ? 78 : 94), k.puis + 0.4, carton('30 000 tokens', 20), 'pop')
          + IN(W / 2, tel ? 590 : 190, k.minute, carton('Une question chaque minute', 23), 'pop') + IN(W / 2, tel ? 660 : 490, k.relu, carton('Le cache n’est jamais relu', tel ? 23 : 28, RG), 'stamp'))
        + temps(k.un - 0.3, k.tentante - 0.3, IN(W / 2, tel ? 150 : 124, k.un - 0.3, R(-(tel ? 220 : 330), -44, tel ? 440 : 660, 88, '#081a34', 'rx="14" stroke="#e8c36a" stroke-width="3"') + T(0, tel ? -8 : 10, tel ? 'Le cache n’est jamais relu :|que fais-tu ?' : 'Le cache n’est jamais relu : que fais-tu ?', { s: tel ? 24 : 28, max: tel ? 410 : 620 }), 'pop') + items.map(rangee).join(''))
        + temps(k.tentante - 0.3, null, IN(W / 2, tel ? 124 : 96, k.tentante, carton(tel ? 'Une heure de durée ?' : 'Une durée d’une heure ? Tentant…', 25), 'pop', { z: k.plus - 0.4 })
          + IN(tel ? 120 : 280, tel ? 330 : 300, k.tentante, K(0, 0, tel ? 1.1 : 1.3, sablier('s')), 'pop', { z: k.plus - 0.4 })
          + IN(tel ? 350 : 660, tel ? 330 : 310, k.arrivent, billet(tel ? 200 : 300, 100, 'nouvelle heure|même contrat', 24), 'pop', { z: k.plus - 0.4 })
          + IN(tel ? 240 : 660, tel ? 510 : 436, k.tomber, carton(tel ? 'Pas le temps de tomber :|il n’a pas à durer plus' : 'Une question par minute :|il n’a pas le temps de tomber', 22), 'rise', { z: k.correspond })
          + IN(tel ? 240 : 660, tel ? 510 : 436, k.correspond, carton('Il ne correspond jamais', 28, RG), 'stamp', { z: k.plus - 0.4 })
          + temps(k.plus - 0.4, null, IN(W / 2, tel ? 370 : 340, k.plus - 0.4, feuille(tel ? 300 : 340, 330) + R(-(tel ? 134 : 154), -148, tel ? 268 : 308, 46, U('amb'), 'rx="8" stroke="#5a2a08" stroke-width="3"') + T(0, -117, 'la page 1 change', { s: 24, f: '#4a1e06' }), 'pop')
            + many(4, (i) => IN(W / 2, (tel ? 300 : 276) + i * 58, k.plus + i * 0.35, fermoir(tel ? 320 : 380), 'gauche') + IN(W / 2, (tel ? 300 : 276) + i * 58, k.perdus - 0.8 + i * 0.12, ko(20), 'stamp'))
            + IN(W / 2, tel ? 124 : 96, k.perdus - 0.8, carton('4 marque-pages perdus', 30, RG), 'stamp'))
          + IN(tel ? 240 : 480, tel ? 636 : 506, k.tentante - 0.2, carton(tel ? 'La bonne réponse : la 3,|l’heure après le contrat' : 'La bonne réponse : la 3, l’heure après le contrat', 20, VE), 'rise')),
      tick(t, $) { coule($, 's', 1 - (((t - k.arrivent) / 1.6 % 1) + 1) % 1 * 0.2); },
    };
  };

  /* 13. La règle : le stable devant, le variable derrière, le marque-page entre les deux. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const m = tel ? [[140, 270], [340, 270]] : [[300, 260], [660, 260]];
    const dem = (i, a) => IN(m[i][0], m[i][1], a, feuille(tel ? 170 : 220, 180, { lignes: false }) + many(3, (j) => R(-70, 10 + j * 20, 140, 5, '#b9a886', 'rx="2" opacity=".7"')) + T(0, -55, 'demande ' + (i + 1), { s: 22, f: EC }) + T(0, -22, 'la même', { s: 19, f: '#7a4c12' }), 'drop');
    return {
      html: reserve(W, H, tel ? 590 : 470, { g: 129 })
        + temps(0, k.retiens - 0.3, IN(W / 2, tel ? 124 : 96, k.habitude, carton(tel ? 'L’habitude d’Albert :|un test avant chaque envoi' : 'L’habitude d’Albert : un test avant la mise à jour', 23), 'pop')
          + dem(0, k.test) + dem(1, k.test + 0.5)
          + IN(m[1][0], m[1][1] + 130, k.deuxieme, carton('lit le cache ?', 24, GI), 'pop')
          + IN(m[1][0] + (tel ? 80 : 104), m[1][1] - 96, k.deuxieme + 1.2, ok(26), 'stamp', { z: k.part - 0.5 }) + IN(m[1][0] + (tel ? 80 : 104), m[1][1] - 96, k.part - 0.4, ko(26), 'stamp')
          + IN(tel ? 240 : 480, tel ? 500 : 466, k.part, carton(tel ? 'Rien lu : la mise à jour|ne part pas' : 'Rien lu dans le cache : la mise à jour ne part pas', 22, RG), 'stamp')
          + qui(tel ? 400 : 876, tel ? 690 : 500, tel ? 130 : 190, k.habitude, 'Albert', 'albert'))
        + temps(k.retiens - 0.3, null, IN(W / 2, tel ? 114 : 94, k.retiens, carton('La règle', 32, OR), 'stamp')
          + (tel
            ? IN(240, 560, k.devant, ombre(0, 2, 170) + tome(320, 90, 'tools', 'ce qui ne bouge pas', { s: 28 }) + G(0, -108, tome(290, 70, 'system', 'devant', { s: 26 })), 'drop') + IN(240, 358, k.entre, fermoir(380), 'gauche') + IN(240, 264, k.derriere, billet(330, 92, 'ce qui bouge, derrière', 26), 'drop') + IN(240, 650, k.entre + 0.4, carton('Le marque-page entre les deux', 23, OR), 'rise')
            : IN(230, 390, k.devant, ombre(0, 2, 180) + tome(340, 100, 'tools', 'ce qui ne bouge pas', { s: 28 }) + G(0, -118, tome(300, 80, 'system', 'devant', { s: 30 })), 'gauche') + IN(500, 290, k.entre, `<g transform="rotate(90)">${fermoir(250)}</g>`, 'drop') + IN(750, 300, k.derriere, billet(320, 130, 'ce qui bouge,|derrière', 32), 'droite') + IN(480, 470, k.entre + 0.4, carton('Le marque-page juste entre les deux', 26, OR), 'rise'))),
    };
  };

  /* 14. Trois livres à emporter. */
  plans['Pour aller plus loin'] = ({ blocs, k, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 420 : 640;
    const noms = { 'contexte-memoire': ['Le livre qui grossit', 'Contexte et mémoire'], cout: ['La facture de Virginie', 'Le coût d’une flotte'], latence: ['Avant le premier mot', 'La latence'] };
    return {
      html: reserve(W, H, tel ? 640 : 480, { a: 'or', g: 141 }) + IN(W / 2, tel ? 124 : 96, 0.2, carton('Pour aller plus loin', 32, OR), 'pop')
        + items.map((x, i) => { const y = (tel ? 300 : 230) + i * (tel ? 140 : 108), [q, t] = noms[x.vers] || [x.quoi, x.titre];
          return IN(W / 2, y, x.a, `<a href="#/m/${x.vers}">${ombre(0, 2, w * 0.54)}${tome(w, tel ? 104 : 80, ['tools', 'system', 'msg'][i], '', { g: i * 2 + 1 })}${R(-w / 2 + 40, tel ? -90 : -70, w - 100, tel ? 76 : 60, '#081a34', 'rx="10" stroke="#e8c36a" stroke-width="3"')}${T(-10, tel ? -58 : -44, q, { s: tel ? 24 : 25, max: w - 120 })}${T(-10, tel ? -28 : -19, t + ' →', { s: 19, w: 600, f: '#ffe9ac', max: w - 120 })}</a>`, 'gauche'); }).join(''),
    };
  };

  /* Le voile sous les titres, et la page qui tourne d'un plan à l'autre. */
  const dessus = ({ W }) => ({ html: R(0, 0, W, 66, 'url(#pc2-haut)') + '<g data-id="pass" opacity="0"></g>' });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-70, W + 70, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-8, 0, 16, H, 'url(#pc2-laiton)') + R(-40, 0, 32, H, '#eafcff', 'opacity=".2"') + R(8, 0, 22, H, '#020712', 'opacity=".3"') + G(0, 0, ruban(tel ? 190 : 170, 34)); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['prompt-caching'] = { defs, plans, dessus, passage, dur: 0.8 };
})();
