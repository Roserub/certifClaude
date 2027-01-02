/* « Diagnostiquer une panne complexe », film « l'enquête en salle machine » : les baies violettes, le chemin de câbles, l'écran de trace
   et le chat roux de la page. La panne est une fuite : l'eau (la valeur fausse) coule dans les tuyaux, on remonte jusqu'au trou. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, chip, bulle, ok, ko } = FM;
  const U = (id) => `url(#dg-${id})`;
  const INK = '#140c28', PAP = '#fff1dc', RG = '#ff4f6d', VE = '#4fe39a', AM = '#ffb547', CY = '#55e0e0', VI = '#a996ff', GR = '#7d75ad', ENC = '#2a1840', EAU = '#5cc8ff';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="dg-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="dg-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('salle', ['#0e0a22', '#1d1742', '#1a3050']) + lg('met', ['#d6d0f8', '#786fae', '#3a3266'], 1, 1) + lg('ecr', ['#16294a', '#080f22'])
    + lg('roux', ['#ffb45a', '#ec8430', '#c45e22']) + lg('bois', ['#8a5a4a', '#4c2c32']) + lg('mur', ['#5a4a8c', '#382c62']) + halo('h-rg', RG, 0.55) + halo('h-cy', CY, 0.4) + halo('h-ve', VE, 0.5) + halo('h-am', AM, 0.55);

  /* ---------- Les pièces de la salle machine ---------- */
  const sc = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const mot = (x, y, a, txt, c = AM, s = 22, z, fx = 'pop', o = {}) => IN(x, y, a, chip(txt, c, s, { fond: INK, ...o }), fx, z != null ? { z } : {});
  const alerte = (x, y, a, txt, s = 26, z) => IN(x, y, a, chip(txt, RG, s, { fond: '#3a0f2c' }), 'stamp', z != null ? { z } : {});
  /* Un écran d'acier, centré. */
  const ecran = (w, h, titre, c = CY) => R(-w / 2 + 2, -h / 2 + 14, w + 12, h + 4, '#03020a', 'rx="18" opacity=".45"') + R(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, U('met'), `rx="18" ${ct(4)}`) + R(-w / 2, -h / 2, w, h, U('ecr'), `rx="8" ${ct(3)}`)
    + R(-w / 2 + 16, -h / 2 + 12, 56, 7, c, 'rx="3"') + AMB('flick', 0.8, 1.7, C(w / 2 - 18, -h / 2 + 16, 5, VE)) + (titre ? T(0, -h / 2 + 40, titre, { s: 23, f: '#fff', max: w - 40 }) : '');
  /* La plaque d'un terme officiel. */
  const terme = (motx, sous, l = 440, c = CY) => { const h = 100; return R(-l / 2 + 5, -h / 2 + 8, l, h, '#03020a', 'rx="16" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('met'), `rx="16" ${ct(4)}`) + R(-l / 2 + 9, -h / 2 + 9, l - 18, h - 18, INK, 'rx="9"') + T(0, 8, motx, { s: 38, f: c, w: 900, max: l - 40 }) + T(0, 35, sous, { s: 19, f: '#e6e0ff', w: 650, max: l - 30 }); };
  const feuille = (w, h, rot = 0) => `<g transform="rotate(${rot})">${R(-w / 2 + 5, -h / 2 + 8, w, h, '#03020a', 'rx="6" opacity=".4"')}${R(-w / 2, -h / 2, w, h, PAP, `rx="6" ${ct(3)}`)}</g>`;
  const lignes = (x, y, l, q, e = 22, c = '#c3a87e') => many(q, (i) => R(x, y + i * e, l - (i % 2) * 34, 7, c, 'rx="3"'));
  /* Un tuyau de cuivre, le long d'un chemin ; et l'eau qui y court. */
  const tuyau = (d, e = 22) => L(d, INK, e + 7) + L(d, '#c8703f', e) + L(d, '#ffd2a0', e * 0.25, `opacity=".7" transform="translate(0 ${-e * 0.26})"`);
  const flux = (d, c = EAU, e = 7) => L(d, c, e, 'stroke-dasharray="6 20" data-amb="dash" data-m="46"');
  const goutte = (s = 1, c = EAU) => K(0, 0, s, F('M0-14Q11 2 9 8A9 9 0 0 1-9 8Q-11 2 0-14Z', c, ct(2)));
  /* Le chat roux de la salle, assis, les pattes en (0,0). */
  const chat = (s = 1) => K(0, 0, s, EL(0, 2, 48, 8, '#03020a', 'opacity=".5"') + AMB('sway', 5, 2.6, L('M26-14Q66-8 58-46Q54-66 70-70', INK, 17) + L('M26-14Q66-8 58-46Q54-66 70-70', '#e0782c', 12))
    + F('M-32 0Q-42-52-14-66H14Q42-52 32 0Z', U('roux'), ct(3.5)) + EL(0, -30, 14, 24, '#ffe6c2') + [-16, 16].map((x) => EL(x, -3, 11, 7, '#ffe6c2', ct(2.5))).join('')
    + F('M-32-82L-36-122-10-104ZM32-82L36-122 10-104Z', U('roux'), ct(3.5)) + EL(0, -82, 36, 30, U('roux'), ct(3.5)) + L('M0-111v13M-12-108l4 11M12-108l-4 11', '#a8441c', 4)
    + [-14, 14].map((x) => EL(x, -86, 9, 10, '#a6ee58', ct(2.5)) + EL(x, -86, 2.6, 7.5, INK) + C(x - 3, -90, 2, '#fff')).join('') + F('M-5-74h10l-5 6z', '#f0708c') + L('M-12-68q6 6 12 0q6 6 12 0', INK, 2) + L('M-18-72L-50-78M-18-66L-48-62M18-72L50-78M18-66L48-62', '#fff6e8', 1.6));
  /* Un personnage et son nom. */
  const qui = (x, y, h, a, who, nom, fx = 'rise', o = {}) => IN(x, y, a, EL(0, 0, h * 0.26, 8, '#03020a', 'opacity=".5"') + perso(who, h) + (nom ? G(0, 24, chip(nom, CY, 19, { fond: INK })) : ''), fx, o);
  /* Les icônes des quatre origines, centrées. */
  const ICO = {
    harness: L('M-14-26q-12 0-12 12v6q0 8-8 8q8 0 8 8v6q0 12 12 12M14-26q12 0 12 12v6q0 8 8 8q-8 0-8 8v6q0 12-12 12', CY, 6) + C(0, 0, 7, CY),
    outil: F('M22-24a17 17 0 0 0-23 21L-24 20a7 7 0 0 0 10 10L9 7a17 17 0 0 0 21-23L19-6L9-16Z', AM, ct(2.5)),
    donnees: EL(0, -18, 24, 9, 'none', `stroke="${VI}" stroke-width="6"`) + L('M-24-18V18q0 9 24 9t24-9V-18M-24 0q0 9 24 9t24-9', VI, 6),
    modele: R(-19, -19, 38, 38, 'none', 'rx="7" stroke="#ff9f7a" stroke-width="6"') + R(-7, -7, 14, 14, '#ff9f7a') + L('M-9-29v9M9-29v9M-9 20v9M9 20v9M-29-9h9M-29 9h9M20-9h9M20 9h9', '#ff9f7a', 4),
  };
  /* Une étape de la trace : une lampe numérotée. */
  const lampe = (id, x, y, r) => G(x, y, `<g data-id="${id}">${C(0, 0, r + 5, INK)}<circle r="${r}" fill="${GR}"/>${C(-r * 0.3, -r * 0.35, r * 0.25, '#fff', 'opacity=".55"')}</g>`);
  const allume = (el, c) => el && el.children[1].setAttribute('fill', c);
  const calendrier = (an, c = RG) => R(-66, -56, 132, 116, PAP, `rx="12" ${ct(3.5)}`) + R(-66, -56, 132, 32, c, `rx="12" ${ct(3.5)}`) + [-32, 32].map((x) => R(x - 5, -68, 10, 24, U('met'), `rx="4" ${ct(2.5)}`)).join('') + T(0, 6, 'mars', { s: 24, f: ENC }) + T(0, 46, an, { s: 38, f: ENC, w: 900 });
  const levier = (id) => R(-30, 0, 60, 20, U('met'), `rx="6" ${ct(3)}`) + `<g data-id="${id}">${L('M0 4V-40', INK, 11)}${L('M0 4V-40', '#d6d0f8', 6)}${C(0, -44, 12, RG, ct(3))}</g>`;

  /* ================= La salle ================= */
  const SOL = (tel) => (tel ? 636 : 458);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(9);
    const baie = (x, y, o) => { let s = R(x, y, 86, sol - y, '#241d4e', `rx="5"`); for (let j = y + 12; j < sol - 20; j += 26) s += R(x + 9, j, 68, 17, '#140f2e', 'rx="3"') + AMB(h() > 0.6 ? 'flick' : 'bob', h() > 0.6 ? 0.85 : 0, 1.4 + h() * 2, C(x + 66, j + 8.5, 3.2, h() > 0.85 ? RG : h() > 0.4 ? VE : CY), h()); return `<g opacity="${o}">${s}</g>`; };
    const allee = tel ? baie(-34, 150, 0.6) + baie(428, 150, 0.6) + baie(52, 230, 0.3) + baie(342, 230, 0.3) : baie(-20, 130, 0.65) + baie(76, 190, 0.45) + baie(172, 240, 0.25) + baie(894, 130, 0.65) + baie(798, 190, 0.45) + baie(702, 240, 0.25);
    const chemin = R(-10, 66, W + 20, 8, '#4a4284') + R(-10, 88, W + 20, 8, '#332c62') + many(Math.ceil(W / 32) + 2, (i) => L(`M${i * 32} 72v18`, '#433a78', 5))
      + L(`M-10 78C${W * 0.25} 92 ${W * 0.4} 72 ${W * 0.62} 82S${W * 0.9} 74 ${W + 10} 80`, CY, 3.5, 'opacity=".55"') + L(`M-10 84C${W * 0.2} 74 ${W * 0.55} 94 ${W + 10} 82`, AM, 3, 'opacity=".45"');
    return {
      html: R(-10, -10, W + 20, H + 20, U('salle')) + C(W / 2, sol * 0.5, W * 0.5, U('h-cy'), 'opacity=".28"') + `<g data-id="allee">${allee}</g><g opacity=".8">${chemin}</g>`
        + R(-10, sol - 2, W + 20, H - sol + 14, '#100c22') + R(-10, sol - 4, W + 20, 5, '#5d529c') + many(13, (i) => L(`M${i * W / 12} ${sol + 2}L${W / 2 + (i * W / 12 - W / 2) * 1.7} ${H + 20}`, '#322a66', 1.6)) + L(`M0 ${sol + 30}H${W}M0 ${sol + 66}H${W}`, '#322a66', 1.6),
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  plans['Mars 2028'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const bon = R(-130, -74, 260, 148, '#7a2450', `rx="16" ${ct(4)}`) + R(-119, -63, 238, 126, 'none', 'rx="10" stroke="#ffd27a" stroke-width="3" stroke-dasharray="9 6"') + T(0, -24, 'BON CADEAU', { s: 30, f: '#ffd27a', w: 900 }) + T(0, 8, 'Raclette Palace', { s: 20, f: '#fff' }) + T(0, 46, 'valable jusqu’à ?', { s: 22, f: PAP });
    return {
      html: sc(t0, k.invente - 0.3,
        qui(tel ? 90 : 170, sol - 14, tel ? 220 : 280, t0 + 0.05, 'client', 'le client', 'gauche')
        + qui(tel ? 390 : 790, sol - 14, tel ? 220 : 280, t0 + 0.3, 'robot', 'l’assistant', 'droite')
        + IN(tel ? 240 : 480, tel ? 170 : 206, k.bon - 0.2, bon, 'drop')
        + IN(tel ? 350 : 750, tel ? 330 : 140, k.reponse - 0.2, bulle('Jusqu’en mars 2028.', RG, 'd', 26), 'pop', { z: k.faux - 0.25 })
        + IN(tel ? 240 : 480, tel ? 300 : 340, k.faux - 0.1, G(0, 0, chip('FAUX', RG, 60, { fond: '#fff1f1', f: '#a31f45' }), 'transform="rotate(-13)"'), 'stamp')
        + mot(tel ? 240 : 480, tel ? 372 : 416, k.vrai, 'la vraie date : mars 2027', VE, 26))
        + sc(k.invente - 0.25, k.lendemain - 0.2,
          qui(tel ? 120 : 220, sol - 14, tel ? 220 : 270, k.invente - 0.25, 'virginie', 'Virginie', 'gauche')
          + IN(tel ? 150 : 270, tel ? 270 : 130, k.invente - 0.1, bulle('Claude a encore|inventé un truc.', RG, 'g', 24), 'pop', { z: k.consigne - 0.2 })
          + qui(tel ? 360 : 740, sol - 14, tel ? 220 : 270, k.consigne - 0.4, 'albert', 'Albert', 'droite')
          + IN(tel ? 340 : 710, tel ? 250 : 130, k.consigne - 0.2, bulle('J’ajoute|une consigne !', VE, 'd', 24), 'pop', { z: k.verifie + 0.8 })
          + IN(tel ? 240 : 480, tel ? 186 : 230, k.verifie - 0.2, feuille(tel ? 300 : 300, 150, -4) + C(0, -68, 9, RG, ct(2.5)) + T(0, -6, '« vérifie bien', { s: 30, f: ENC }) + T(0, 34, 'les dates »', { s: 30, f: ENC }), 'stamp'))
        + sc(k.lendemain - 0.15, k.ou - 0.25,
          [['le soir même', k.lendemain - 2.5], ['le lendemain', k.lendemain], ['le jour d’après', k.encore - 0.9]].map(([j, a], i) => { const [x, y] = tel ? [240, 136 + i * 184] : [190 + i * 290, 250]; return IN(x, y, Math.max(a, k.lendemain - 0.1 + i * 0.1), K(0, 0, tel ? 0.78 : 1.3, calendrier('2028')) + G(0, tel ? 68 : 106, chip(j, GR, 21, { fond: INK })), 'pop') + IN(x + (tel ? 80 : 90), y - (tel ? 30 : 50), k.lendemain + 0.4 + i * 0.5, ko(24), 'stamp'); }).join('')
          + mot(W / 2, tel ? 672 : 110, k.lendemain, 'même erreur, encore', RG, 28))
        + sc(k.ou - 0.25, null,
          [0].map(() => { const d = tel ? 'M-20 400H140V520H340V300H500' : 'M-20 350H240V180H470V390H720V250H980'; return tuyau(d, 30) + flux(d, RG, 9); }).join('')
          + IN(tel ? 240 : 480, tel ? 190 : 120, k.ou - 0.1, chip(tel ? 'Où est la|vraie panne ?' : 'Où est la vraie panne ?', AM, 38, { fond: INK }), 'stamp')
          + IN(tel ? 240 : 700, sol - 6, k.ou + 0.2, chat(tel ? 1.1 : 1.2), 'rise')
          + [[140, 520], [240, 180], [720, 390]].map(([x, y], i) => IN(tel ? [140, 340, 340][i] : x, tel ? [520, 520, 300][i] : [350, 180, 390][i], k.ou + 0.4 + i * 0.35, C(0, 0, 40, U('h-rg')) + AMB('pulse', 0.12, 0.9, T(0, 17, '?', { s: 50, f: '#fff', w: 900 }), i * 0.3), 'pop')).join('')),
    };
  };

  plans['La tache au plafond'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    /* La maison coupée en deux, dessinée en 400 × 380, les pieds en (0,0). */
    const maison = F('M-214-372L0-440 214-372Z', '#7a2450', ct(4)) + R(-200, -372, 400, 372, U('mur'), ct(4.5)) + R(-200, -254, 400, 16, U('bois'), ct(2.5)) + R(-200, -130, 400, 16, U('bois'), ct(2.5))
      + R(-190, -362, 380, 106, '#2c4870') + R(-190, -236, 380, 104, '#463a74') + R(-190, -112, 380, 108, '#6a4660')
      /* la salle de bains, la baignoire et le tuyau percé */
      + R(-172, -300, 110, 36, '#eef4ff', `rx="16" ${ct(3)}`) + L('M-158-264v8M-76-264v8', INK, 5) + tuyau('M-40-362V-268H70', 13) + C(70, -268, 8, U('cuivre'), ct(2.5))
      /* l'étage du milieu : une fenêtre et un lit ; le salon : canapé et lampe */
      + R(-160, -214, 52, 44, '#bfe0ff', ct(3)) + L('M-134-214v44M-160-192h52', INK, 2.5) + R(20, -160, 110, 24, RG, `rx="8" ${ct(3)}`) + R(122, -184, 16, 48, U('bois'), ct(3))
      + R(-150, -46, 130, 34, '#d9466b', `rx="12" ${ct(3)}`) + R(-150, -70, 24, 52, '#d9466b', `rx="10" ${ct(3)}`) + R(-44, -70, 24, 52, '#d9466b', `rx="10" ${ct(3)}`) + L('M160-4V-66', INK, 5) + F('M140-64h40l-10-26h-20z', AM, ct(3));
    const eau = 'M70-264V-244H96V-120H110V-108';
    const S = tel ? 0.98 : 0.94, mx = tel ? 240 : 270, my = tel ? 604 : 452;
    const P = (x, y) => [mx + x * S, my + y * S];
    const etiq = (y, a, titre, sous, c) => IN(tel ? 240 : 720, tel ? y[1] : y[0], a, R(-(tel ? 200 : 200), -34, 400, 68, INK, `rx="16" stroke="${c}" stroke-width="3.5"`) + T(0, -6, titre, { s: 24, f: c }) + T(0, 23, sous, { s: 20, f: '#fff', max: 380 }), 'droite');
    return {
      html: G(mx, my, K(0, 0, S, maison
        + `<g data-id="tache">${F('M58-112Q74-96 96-108Q120-94 140-108Q150-116 132-116H70Z', '#b07a3a', 'opacity=".95"')}${EL(102, -110, 34, 9, '#8a5a2a', 'opacity=".75"')}</g>`
        + `<g data-id="fuite" opacity="0">${C(70, -268, 30, U('h-rg'))}${L(eau, EAU, 7)}${flux(eau, '#fff', 3)}</g>`
        + [0, 1, 2].map((i) => `<g data-id="g${i}" opacity="0">${goutte(0.7)}</g>`).join('')))
        + sc(t0, k.trou - 0.2, qui(tel ? 350 : 640, sol - 8, tel ? 180 : 260, k.repeins - 0.5, 'albert', 'Albert', 'droite') + `<g data-id="rouleau" opacity="0">${L('M0 0V60', INK, 10) + L('M0 0V60', AM, 5) + R(-34, -14, 68, 28, PAP, `rx="12" ${ct(3)}`)}</g>`
          + mot(tel ? 240 : 720, tel ? 124 : 130, k.tache, 'Une tache au plafond', AM, 26, k.repeins - 0.2) + mot(tel ? 240 : 720, tel ? 124 : 130, k.repeins - 0.1, 'Tu repeins…', VE, 28, k.revient - 0.2) + alerte(tel ? 240 : 720, tel ? 124 : 130, k.revient - 0.15, 'Elle revient !', 32))
        + sc(k.trou - 0.15, k.albert - 0.25, mot(tel ? 240 : 720, tel ? 124 : 150, k.trou, 'Le trou n’est pas là', AM, 28) + alerte(tel ? 240 : 720, tel ? 186 : 240, k.haut, 'deux étages plus haut') + mot(tel ? 240 : 720, tel ? 660 : 330, k.poutre, 'l’eau suit une poutre', EAU, 24)
          + DRAW(`M${P(150, -118)[0]} ${P(0, -118)[1]}Q${P(220, -190)[0]} ${P(0, -200)[1]} ${P(96, -272)[0]} ${P(0, -282)[1]}`, '#fff', 4, k.haut, 1))
        + sc(k.albert - 0.2, k.premier - 0.35,
          etiq([380, 654], k.albert, 'La tache', 'mars 2028 : Albert a repeint ici', AM)
          + etiq([140, 124], k.outil - 0.5, 'Le trou', 'l’outil des bons compte un an de trop', RG)
          + etiq([260, 190], k.recopie - 0.2, 'La poutre', 'Claude recopie, sans se tromper', EAU))
        + sc(k.premier - 0.3, null,
          IN(P(70, -268)[0], P(70, -268)[1], k.premier, EL(0, 0, 56, 46, 'none', `stroke="${RG}" stroke-width="6" stroke-dasharray="12 8"`), 'stamp')
          + IN(tel ? 240 : 720, tel ? 148 : 220, k.cause - 0.35, terme('Cause première', 'le premier endroit où ça déraille', tel ? 430 : 420, RG), 'stamp')
          + IN(tel ? 390 : 720, sol - 6, k.cherche - 0.2, chat(tel ? 1 : 1.3), 'rise')
          + mot(tel ? 180 : 720, tel ? 668 : 282, k.cherche, 'c’est elle qu’on cherche', VE, 22)),
      tick(t, $) {
        /* La tache s'efface sous la peinture, puis revient. */
        const ta = $('tache'); if (ta) ta.style.opacity = t < k.repeins + 0.2 ? 1 : t < k.revient ? 1 - pr(t, k.repeins + 0.2, 1) : pr(t, k.revient, 0.9);
        const r = $('rouleau'); if (r) { const u = pr(t, k.repeins - 0.1, 0.5), [x, y] = P(100, -104); r.setAttribute('transform', `translate(${n(x + Math.sin(t * 9) * 36)} ${n(y)})`); r.style.opacity = t > k.repeins - 0.1 && t < k.revient - 0.5 ? u : 0; }
        const f = $('fuite'); if (f) f.style.opacity = pr(t, k.haut - 0.2, 0.8);
        for (let i = 0; i < 3; i++) { const g = $('g' + i); if (!g) continue; const u = (t * 0.9 + i / 3) % 1; g.setAttribute('transform', `translate(${98 + i * 16} ${n(-98 + u * u * 80)})`); g.style.opacity = t >= k.revient ? 1 - u * 0.5 : 0; }
      },
    };
  };

  plans['Quatre endroits où chercher'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const pos = tel ? [[124, 300], [356, 300], [124, 506], [356, 506]] : [[140, 280], [366, 280], [594, 280], [820, 280]];
    const cases = [['harness', 'Harness', 'ton code', k.code, CY], ['outil', 'Outil', 'il compte mal', k.outil, AM], ['donnees', 'Données', 'un vieux tarif', k.donnees, VI], ['modele', 'Claude', 'en dernier', k.claude, '#ff9f7a']];
    const w = tel ? 200 : 196, h = tel ? 186 : 230;
    const trappe = ([ico, nom, sous, a, c], i) => IN(pos[i][0], pos[i][1], a - 0.25, ecran(w, h, '', c) + T(-w / 2 + 24, -h / 2 + 44, String(i + 1), { s: 28, f: c, w: 900 }) + G(0, tel ? -28 : -34, ICO[ico]) + T(0, tel ? 40 : 46, nom, { s: 30, f: '#fff', w: 900 }) + T(0, tel ? 70 : 82, sous, { s: 20, f: c }), 'leve');
    const d = tel ? 'M-20 170H460V400H20V606H500' : 'M-20 420H940V430';
    return {
      html: sc(t0, k.code - 0.35,
        tuyau(tel ? 'M-20 330H500' : 'M-20 300H980', 40) + flux(tel ? 'M-20 330H500' : 'M-20 300H980', EAU, 12)
        + mot(W / 2, tel ? 170 : 150, k.maison, tel ? 'L’eau vient toujours|des mêmes endroits' : 'L’eau vient toujours des mêmes endroits', CY, 28)
        + IN(W / 2, tel ? 500 : 398, k.quatre - 0.2, T(0, 20, '4 origines', { s: 66, f: AM, w: 900 }), 'stamp') + IN(tel ? 100 : 150, sol - 6, t0 + 0.3, chat(1.15), 'rise'))
        + sc(k.code - 0.3, null,
          tuyau(d, 18) + flux(d, EAU, 6) + cases.map(trappe).join('')
          + mot(W / 2, 112, k.harness - 0.2, 'le harness : ton code, autour de Claude', CY, tel ? 20 : 26, k.coupe - 0.3)
          + mot(W / 2, 112, k.coupe - 0.2, 'il a coupé le début de la conversation', RG, tel ? 20 : 26, k.ordre - 0.2)
          + mot(W / 2, 112, k.ordre - 0.1, 'on vérifie dans cet ordre', VE, 28, k.accuse - 0.4)
          + alerte(W / 2, 112, k.accuse - 0.3, tel ? 'toujours accusé en premier' : '…et c’est toujours lui qu’on accuse en premier', 24)
          + (tel ? '' : DRAW('M140 150H820', VE, 7, k.ordre, 1.6, 'opacity=".9"'))
          + IN(pos[3][0], pos[3][1] + h / 2 + 6, k.accuse - 0.1, G(0, 0, chip('coupable ?!', RG, 24, { fond: '#3a0f2c' }), 'transform="rotate(-8)"'), 'stamp')
          + (tel ? '' : qui(594, sol - 2, 90, k.tarif - 0.2, 'virginie', '', 'pop', { z: k.claude }))),
    };
  };

  plans['La question de l’expert'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const px = tel ? 150 : 420, py = tel ? 300 : 260, pw = tel ? 250 : 270, ph = 250;
    const page = (an, c) => feuille(pw, ph, 0) + T(0, -ph / 2 + 36, 'Ce que Claude a reçu', { s: 21, f: ENC, max: pw - 20 }) + lignes(-pw / 2 + 24, -ph / 2 + 58, pw - 48, 3) + R(-pw / 2 + 16, 20, pw - 32, 44, c, 'rx="8"') + T(0, 49, 'valable : mars ' + an, { s: 22, f: ENC, max: pw - 40 }) + lignes(-pw / 2 + 24, 84, pw - 48, 2);
    const imp = R(-90, -40, 180, 80, U('met'), `rx="14" ${ct(4)}`) + R(-70, -52, 140, 18, INK, 'rx="6"') + AMB('flick', 0.9, 0.9, C(66, -16, 6, VE)) + R(-70, 14, 140, 10, INK, 'rx="5"');
    return {
      html: sc(t0, k.imprime - 0.25, IN(W / 2, tel ? 230 : 190, t0 + 0.1, ecran(tel ? 420 : 620, 150, '') + T(0, 8, tel ? 'Une question qui fait|gagner des heures' : 'Une question qui fait gagner des heures', { s: 30, max: tel ? 390 : 590 }), 'pop') + IN(W / 2, sol - 8, k.question - 0.3, chat(1.5), 'rise'))
        + sc(k.imprime - 0.2, k.complete - 0.35,
          IN(px, sol - 40, k.imprime - 0.2, imp, 'rise')
          + IN(px, py - (tel ? 20 : 10), k.imprime + 0.2, page('2028', '#ffb0bc'), 'leve', { z: k.complete - 0.35 })
          + qui(tel ? 380 : 790, sol - 14, tel ? 210 : 280, k.leon - 0.3, 'leon', 'Léon, l’expert', 'droite')
          + mot(W / 2, 112, k.seulement - 0.2, tel ? 'Avec cette feuille seule,|peut-on répondre juste ?' : 'Avec cette feuille seule, peut-on répondre juste ?', AM, 25, k.dit - 0.2)
          + mot(W / 2, 112, k.dit - 0.1, 'la feuille dit 2028…', RG, 28, k.pas - 0.4)
          + IN(tel ? 360 : 750, tel ? 340 : 220, k.dira - 0.2, bulle('Mars 2028.', RG, 'd', 28), 'pop', { z: k.lis - 0.3 })
          + IN(tel ? 390 : 750, tel ? 330 : 220, k.lis - 0.1, bulle(tel ? 'Moi, je lis|ce qu’on|me donne.' : 'Moi, je lis ce|qu’on me donne.', CY, 'd', 24), 'pop')
          + IN(W / 2, 118, k.pas - 0.2, chip('Alors ce n’est pas Claude', VE, 30, { fond: INK }), 'stamp'))
        + sc(k.complete - 0.3, null,
          IN(tel ? 140 : 300, tel ? 290 : 260, k.complete - 0.3, page('2027', '#b6f5cc') + G(pw / 2, -ph / 2, ok(26)), 'gauche')
          + qui(tel ? 362 : 690, sol - 14, tel ? 200 : 270, k.trompe - 0.6, 'robot', '', 'droite')
          + IN(tel ? 380 : 670, tel ? 360 : 222, k.trompe - 0.2, bulle('Mars 2028 !', RG, 'd', 26), 'pop')
          + mot(W / 2, 112, k.complete, 'feuille complète et juste…', VE, 26, k.travers - 0.4)
          + IN(tel ? 340 : 760, tel ? 520 : 300, k.travers - 0.3, AMB('sway', 6, 1.5, C(0, 0, 58, '#bdf0ff', `fill-opacity=".2" stroke="${INK}" stroke-width="13"`) + C(0, 0, 58, 'none', `stroke="${U('met')}" stroke-width="8"`) + L('M42 42L92 92', INK, 20) + L('M42 42L92 92', '#d6d0f8', 11)), 'drop')
          + alerte(W / 2, 112, k.travers - 0.2, tel ? 'là, regarde-le|de travers' : 'là, tu peux le regarder de travers', 28)),
    };
  };

  plans['La vraie feuille'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const lettre = (w, trous) => feuille(w, 250, 0) + T(0, -88, trous ? 'La lettre envoyée' : 'Le modèle', { s: 23, f: trous ? '#a31f45' : ENC }) + lignes(-w / 2 + 24, -68, w - 48, 1)
      + T(-w / 2 + 22, -8, 'Le client a l’offre', { s: 21, f: ENC, a: 'start' }) + T(-w / 2 + 22, 66, 'et parle', { s: 21, f: ENC, a: 'start' }) + lignes(-w / 2 + 24, 96, w - 48, 1);
    const vide = (x, y, l) => R(x, y - 18, l, 34, '#ffd0d8', `rx="6" stroke="${RG}" stroke-width="3" stroke-dasharray="8 6"`);
    const pw = tel ? 360 : 420;
    const barriere = (id) => R(-16, -96, 32, 96, U('met'), `rx="6" ${ct(3.5)}`) + `<g data-id="${id}" transform="translate(0 -84)">${R(-6, -10, 190, 20, PAP, `rx="6" ${ct(3)}`)}${many(4, (i) => R(24 + i * 42, -8, 20, 16, RG))}</g>` + C(0, -84, 11, INK);
    return {
      html: sc(t0, k.regarde - 0.3,
        /* le tiroir et son modèle, puis la lettre qui part */
        IN(tel ? 240 : 250, tel ? 600 : 400, t0 + 0.1, R(-160, -30, 320, 80, U('bois'), `rx="10" ${ct(4)}`) + R(-38, -4, 76, 18, U('met'), `rx="8" ${ct(3)}`), 'rise')
        + IN(tel ? 240 : 250, tel ? 496 : 300, k.modele - 0.5, K(0, 0, tel ? 0.72 : 0.66, feuille(300, 250, -2) + T(0, -84, 'Le modèle', { s: 30, f: ENC }) + lignes(-120, -50, 240, 7)), 'rise')
        + IN(tel ? 240 : 690, tel ? 270 : 280, k.partie - 0.3, K(0, 0, tel ? 0.9 : 1, feuille(300, 250, 3) + T(0, -84, 'La lettre partie', { s: 30, f: '#a31f45' }) + lignes(-120, -50, 240, 7) + R(-122, -8, 110, 22, '#b6f5cc', 'rx="5"') + R(-30, 36, 130, 22, '#b6f5cc', 'rx="5"')), 'gauche')
        + mot(W / 2, 112, k.vraie, 'Il faut la vraie feuille', AM, 28, k.rendue - 0.35)
        + IN(W / 2, 120, k.rendue - 0.3, terme('Requête rendue', 'la lettre partie, blancs remplis', tel ? 430 : 460, VE), 'stamp')
        + IN(tel ? 80 : 450, sol - 6, k.vraie, chat(tel ? 0.9 : 1), 'rise'))
        + sc(k.regarde - 0.25, k.remede - 0.25,
          IN(W / 2, tel ? 300 : 262, k.regarde - 0.2, lettre(pw, true), 'pop')
          + IN(W / 2, tel ? 300 : 262, k.trou1 - 0.4, vide(tel ? 10 : 10, -14, 150), 'etire') + IN(W / 2, tel ? 300 : 262, k.trou2 - 0.5, vide(-pw / 2 + 120, 60, tel ? 190 : 220), 'etire')
          + alerte(W / 2, tel ? 486 : 430, k.vides - 0.2, 'Deux cases vides', 30, k.vu - 0.2)
          + mot(W / 2, tel ? 486 : 430, k.vu, 'personne ne l’avait vu…', GR, 24, k.parfaite - 0.4)
          + mot(W / 2, tel ? 486 : 430, k.parfaite - 0.3, tel ? 'dans le tiroir,|la lettre est parfaite' : 'dans le tiroir, la lettre est parfaite', VE, 24)
          + mot(W / 2, 112, k.regarde, 'Regarde celle-ci', AM, 26))
        + sc(k.remede - 0.2, null,
          mot(W / 2, 116, k.remede, tel ? 'Le remède n’est pas|dans les consignes' : 'Le remède n’est pas dans les consignes', AM, 28)
          + IN(tel ? 130 : 290, tel ? 350 : 300, k.obligatoire - 0.4, K(0, 0, tel ? 0.62 : 0.74, feuille(pw, 250, 0) + lignes(-pw / 2 + 24, -88, pw - 48, 3) + vide(10, -14, 150) + vide(-pw / 2 + 120, 60, 190) + lignes(-pw / 2 + 24, 96, pw - 48, 1)), 'gauche')
          + IN(tel ? 270 : 570, sol - 10, k.obligatoire, K(0, 0, 1.15, barriere('bar')), 'rise')
          + IN(tel ? 240 : 620, tel ? 200 : 210, k.refuse - 0.3, G(0, 0, chip('ENVOI REFUSÉ', RG, 34, { fond: '#3a0f2c' }), 'transform="rotate(-5)"'), 'stamp')
          + mot(W / 2, tel ? 680 : 452, k.refuse, 'une case vide : le code n’envoie pas', VE, tel ? 20 : 24)),
      tick(t, $) { const b = $('bar'); if (b) b.setAttribute('transform', `translate(0 -84) rotate(${n(lerp(-72, 0, pr(t, k.obligatoire + 0.4, 0.9, E.bounce)))})`); },
    };
  };

  plans['Une fois ne prouve rien'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const cw = tel ? 58 : 44, col = tel ? 6 : 10, lignesN = 30 / col;
    const planche30 = (id, x, y) => G(x, y, many(30, (i) => lampe(id + i, (i % col - (col - 1) / 2) * cw, (Math.floor(i / col) - (lignesN - 1) / 2) * (tel ? 52 : 44), tel ? 17 : 14)));
    const rates = [2, 7, 11, 16, 22, 27];
    const robinet = F('M-110-34H6Q40-34 40 0V20H12V2Q12-6 4-6H-110Z', U('cuivre'), ct(3.5)) + R(-46, -62, 14, 30, U('met'), ct(3)) + R(-68, -72, 58, 14, RG, `rx="6" ${ct(3)}`) + R(6, 16, 40, 10, U('met'), ct(2.5));
    const montre = C(0, 0, 62, U('met'), ct(4)) + C(0, 0, 50, PAP, ct(3)) + R(-9, -76, 18, 16, U('met'), ct(3)) + `<g data-id="aig">${L('M0 0V-38', ENC, 6)}</g>` + C(0, 0, 6, ENC);
    const jauge = (x, y, a, nb, pc, h, c) => IN(x, y, a, R(-40, -h, 80, h, c, `rx="8" ${ct(3.5)}`) + T(0, -h - 14, pc, { s: 34, f: '#fff', w: 900 }) + T(0, 32, nb, { s: 22, f: c }), 'leve');
    return {
      html: sc(t0, k.robinet - 0.35,
        qui(tel ? 160 : 300, sol - 14, tel ? 250 : 290, t0 + 0.05, 'albert', 'Albert')
        + IN(tel ? 350 : 640, tel ? 260 : 270, k.corrige - 0.2, ecran(tel ? 180 : 240, 170, '1 essai') + G(0, 20, ok(40)), 'pop')
        + IN(tel ? 190 : 340, tel ? 300 : 150, k.marche - 0.2, bulle('Voilà, ça marche.|C’est réparé !', VE, 'g', 24), 'pop', { z: k.vite - 0.2 })
        + alerte(W / 2, 130, k.vite - 0.1, 'Pas si vite.', 42))
        + sc(k.robinet - 0.3, k.rejoue - 0.3,
          IN(tel ? 190 : 330, tel ? 220 : 200, k.robinet - 0.3, K(0, 0, 1.3, robinet), 'gauche')
          + `<g data-id="gou" opacity="0">${goutte(1.5)}</g>` + IN(tel ? 240 : 372, sol - 14, k.robinet, F('M-46-30H46L34 10H-34Z', U('met'), ct(3.5)), 'rise')
          + mot(W / 2, 114, k.robinet, tel ? 'un robinet qui goutte|une fois sur dix' : 'un robinet qui goutte une fois sur dix', EAU, 25, k.chance - 0.3)
          + IN(tel ? 360 : 680, tel ? 420 : 240, k.cinq - 0.3, montre + G(0, 98, chip('5 secondes', AM, 24, { fond: INK })), 'pop')
          + mot(tel ? 130 : 680, tel ? 500 : 420, k.rien - 0.2, 'rien vu', GR, 28)
          + alerte(W / 2, 114, k.chance - 0.25, tel ? 'plus d’une chance sur deux|de rater la goutte' : 'plus d’une chance sur deux de rater la goutte', 24))
        + sc(k.rejoue - 0.25, k.sans - 0.35,
          mot(W / 2, 114, k.rejoue, tel ? 'la même demande,|30 fois' : 'la même demande, rejouée 30 fois', AM, 28)
          + IN(W / 2, tel ? 336 : 260, k.rejoue - 0.2, ecran(col * cw + 30, lignesN * (tel ? 52 : 44) + 44, ''), 'pop') + planche30('e', W / 2, tel ? 342 : 264)
          + alerte(tel ? 240 : 300, tel ? 510 : 428, k.six - 0.2, 'avant : 6 ratés', 28) + mot(tel ? 240 : 660, tel ? 576 : 428, k.zero - 0.2, 'après : 0', VE, 30)
          + mot(W / 2, tel ? 648 : 160, k.croire - 0.3, 'là, tu commences à y croire', CY, 22))
        + sc(k.sans - 0.3, null,
          mot(W / 2, 112, k.sans, tel ? 'zéro raté :|la panne reste possible' : 'zéro raté : à quel point la panne reste possible', AM, 25)
          + jauge(tel ? 100 : 220, sol - 80, k.pire - 0.6, '30 essais', '10 %', tel ? 180 : 170, AM)
          + jauge(tel ? 380 : 740, sol - 80, k.cent - 0.3, '100 essais', '3 %', tel ? 54 : 51, VE)
          + mot(tel ? 240 : 480, tel ? 220 : 196, k.pire, 'au pire, une fois sur dix', RG, 24)
          + IN(tel ? 240 : 480, sol - 6, k.cent, chat(tel ? 1 : 1.2), 'rise')),
      tick(t, $) {
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(cl((t - k.cinq) / 2.4) * 30)})`);
        const g = $('gou'); if (g) { const u = cl((t - k.chance - 0.2) / 0.8), x = tel ? 190 + 34 : 330 + 34; g.setAttribute('transform', `translate(${x} ${n((tel ? 260 : 240) + u * u * (sol - 290 - (tel ? 0 : 0) - (tel ? 0 : 0)) * (tel ? 0.95 : 0.9))})`); g.style.opacity = u > 0 && u < 1 ? 1 : 0; }
        for (let i = 0; i < 30; i++) {
          const el = $('e' + i); if (!el) break; const av = t >= k.rejoue + 0.2 + i * 0.07, ap = t >= k.zero - 0.2 + i * 0.02;
          allume(el, ap ? VE : av ? (rates.includes(i) && t >= k.six - 0.3 ? RG : '#8fe8ff') : GR);
        }
      },
    };
  };

  plans['Couper en deux'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const col = tel ? 8 : 20, pas = tel ? 54 : 44, pasy = tel ? 56 : 70, y0 = tel ? 226 : 214;
    const pos = (i) => [W / 2 + (i % col - (col - 1) / 2) * pas, y0 + Math.floor(i / col) * pasy];
    const chemin = many(40 / col, (r) => { const y = y0 + r * pasy; return tuyau(`M${pos(0)[0] - 20} ${y}H${pos(col - 1)[0] + 20}`, 10); });
    const sonde = (id, txt) => `<g data-id="${id}" opacity="0">${F('M0-22L-12-46H12z', AM, ct(3)) + G(0, -66, chip(txt, AM, 19, { fond: INK }))}</g>`;
    return {
      html: IN(W / 2, y0 + (40 / col - 1) * pasy / 2, t0 + 0.05, ecran(col * pas + (tel ? 14 : 36), (40 / col) * pasy + 54, ''), 'pop') + chemin + many(40, (i) => { const [x, y] = pos(i); return lampe('s' + i, x, y, tel ? 16 : 14); })
        + mot(W / 2, 118, t0 + 0.3, '40 étapes', AM, 34, k.relire - 0.2) + mot(W / 2, 118, k.relire - 0.1, 'tu ne vas pas tout relire', GR, 26, k.milieu - 0.2)
        + mot(W / 2, 118, k.milieu - 0.1, 'au milieu : l’étape 20', CY, 28, k.apres - 0.2) + mot(W / 2, 118, k.apres - 0.1, 'juste : la panne est après', VE, 28, k.trente - 0.2)
        + mot(W / 2, 118, k.trente - 0.1, 'à la trente ?', CY, 28, k.faux - 0.2) + alerte(W / 2, 118, k.faux - 0.15, 'déjà faux : c’est entre les deux', 25, k.moitie - 0.2)
        + mot(W / 2, 118, k.moitie - 0.1, tel ? 'à chaque coup,|la moitié en moins' : 'à chaque coup, tu élimines la moitié', AM, 28, k.biss - 0.4)
        + IN(W / 2, 128, k.biss - 0.3, terme('Bissection', 'couper en deux, encore et encore', tel ? 420 : 440), 'stamp', { z: k.boucher - 0.3 })
        + mot(W / 2, 118, k.boucher - 0.2, tel ? 'pour être sûr :|tu bouches le trou' : 'pour être sûr : tu bouches le trou', AM, 27, k.arrivee - 0.4)
        + alerte(W / 2, 118, k.arrivee - 0.3, 'l’arrivée devient juste : trouvé !', tel ? 22 : 28)
        + sonde('p20', 'étape 20') + sonde('p30', 'étape 30')
        + `<g data-id="bouchon" opacity="0">${C(0, 0, 34, U('h-ve')) + R(-20, -20, 40, 40, VE, `rx="9" ${ct(3.5)}`) + L('M-9 0l6 7 12-14', INK, 5)}</g>`
        + sc(k.coups - 0.2, k.boucher - 0.4, mot(W / 2, tel ? 596 : 400, k.coups - 0.2, 'en 5 ou 6 coups, tu y es', VE, 26))
        + qui(tel ? 360 : 830, sol - 20, tel ? 140 : 160, k.valeur - 0.4, 'albert', '', 'rise') + mot(tel ? 200 : 480, tel ? 600 : 410, k.valeur, 'la bonne valeur, ici', VE, 24, k.trouve + 2)
        + sc(k.relire - 0.3, k.boucher - 0.3, IN(tel ? 100 : 150, sol - 6, k.relire - 0.3, chat(tel ? 0.9 : 1), 'rise')),
      tick(t, $) {
        /* Les bornes de la panne se resserrent : 1-40, puis 21-40, puis 21-30, puis la 25. */
        const lo = t < k.apres ? (t < k.juste ? -1 : 19) : t < k.moitie + 1.2 ? 19 : t < k.coups ? 24 : 26;
        const hi = t < k.faux ? 40 : t < k.moitie + 0.3 ? 29 : t < k.coups ? 29 : 27;
        const repare = pr(t, k.couler - 0.2, 1.8, E.lin), trou = 27;
        for (let i = 0; i < 40; i++) {
          const el = $('s' + i); if (!el) break; const vu = t >= t0 + 0.1 + i * 0.03;
          let c = i <= lo ? VE : i >= hi ? RG : '#b9b0e6'; if (t >= k.valeur && i >= trou && (i - trou) / 13 <= repare) c = VE;
          allume(el, c); el.style.opacity = vu ? 1 : 0;
        }
        const met = (id, i, a, z) => { const e = $(id); if (!e) return; const [x, y] = pos(i), p = pr(t, a, 0.45, E.back); e.setAttribute('transform', `translate(${n(x)} ${n(y - (1 - p) * 40)})`); e.style.opacity = t >= a && t < z ? 1 : 0; };
        met('p20', 19, k.vingt - 0.2, k.moitie + 1); met('p30', 29, k.trente - 0.1, k.moitie + 1);
        met('bouchon', trou, k.valeur - 0.1, 1e9);
      },
    };
  };

  plans['Une pièce à la fois'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const y = (i) => (tel ? 188 + i * 152 : 250);
    const x = (i) => (tel ? 240 : 170 + i * 310);
    const essais = [
      ['le bon document', 'Ça répare : la recherche', k.doc, k.recherche, VI, R(-26, -32, 52, 64, PAP, `rx="5" ${ct(3)}`) + lignes(-16, -20, 36, 4, 12, '#a88c64')],
      ['la bonne date', 'Ça répare : l’outil', k.date, k.outil, AM, R(-32, -26, 64, 56, PAP, `rx="7" ${ct(3)}`) + R(-32, -26, 64, 16, VE, `rx="7" ${ct(3)}`) + T(0, 20, '27', { s: 26, f: ENC, w: 900 })],
      ['un modèle plus fort', 'Rien ne change : pas lui', k.fort, k.rien, '#ff9f7a', K(0, 0, 1.15, ICO.modele)],
    ];
    const w = tel ? 444 : 286, h = tel ? 132 : 250;
    const carte = ([titre, res, a, b, c, ico], i) => IN(x(i), y(i), a - 0.2, ecran(w, h, '', c) + G(tel ? -160 : 0, tel ? -6 : -36, ico) + T(tel ? 10 : 0, tel ? -22 : -82, titre, { s: 25, f: c, max: tel ? 250 : w - 20 }), 'rise')
      + IN(x(i) + (tel ? 40 : 0), y(i) + (tel ? 22 : 48), b - 0.2, chip(res, i === 2 ? GR : VE, tel ? 20 : 19, { fond: INK }), 'stamp')
      + IN(x(i) + (tel ? 180 : 0), y(i) + (tel ? -26 : 160), a - 0.1, K(0, 0, tel ? 0.8 : 1, levier('lv' + i)), 'pop');
    return {
      html: sc(t0, k.doc - 0.35,
        tuyau(tel ? 'M-20 330H180M300 330H500' : 'M-20 270H410M550 270H980', 38) + flux(tel ? 'M-20 330H180M300 330H500' : 'M-20 270H410M550 270H980', EAU, 11)
        + `<g data-id="piece">${tuyau(tel ? 'M190 330H290' : 'M420 270H540', 38)}</g>`
        + qui(tel ? 240 : 250, sol - 14, tel ? 220 : 130, k.plombier - 0.2, 'employe', 'le plombier')
        + mot(W / 2, tel ? 150 : 140, k.un - 0.2, tel ? 'il en change un,|et il regarde' : 'il en change un, et il regarde', AM, 30) + IN(tel ? 400 : 750, sol - 6, t0 + 0.4, chat(tel ? 1 : 1.1), 'rise'))
        + sc(k.doc - 0.3, k.trois - 0.35,
          mot(W / 2, tel ? 88 : 96, k.doc - 0.2, 'une pièce à la fois', CY, 24, k.test - 0.2)
          + alerte(W / 2, tel ? 88 : 96, k.test - 0.1, tel ? 'un test, pas une réparation' : 'c’est un test, pas une réparation', 24)
          + essais.map(carte).join(''))
        + sc(k.trois - 0.3, null,
          mot(W / 2, 114, k.trois - 0.2, 'trois choses d’un coup…', AM, 30)
          + essais.map(([titre, , , , c, ico], i) => IN(tel ? 100 + i * 140 : 250 + i * 230, tel ? 300 : 250, k.trois - 0.2 + i * 0.15, ecran(tel ? 112 : 160, 150, '', c) + ico + G(0, tel ? 120 : 112, levier('tr' + i)), 'drop')).join('')
          + IN(tel ? 240 : 480, tel ? 500 : 402, k.trois + 1.2, ok(36), 'stamp')
          + alerte(W / 2, tel ? 584 : 452, k.jamais - 0.2, tel ? 'tu ne sauras jamais|laquelle garder' : 'tu ne sauras jamais laquelle garder', 28)
          + IN(tel ? 240 : 480, tel ? 190 : 160, k.jamais, AMB('pulse', 0.1, 1, T(0, 16, '? ? ?', { s: 54, f: '#fff', w: 900 })), 'pop')),
      tick(t, $) {
        const p = $('piece'); if (p) { const u = pr(t, k.un - 0.2, 0.8, E.io); p.setAttribute('transform', `translate(0 ${n(-Math.sin(u * Math.PI) * 70)})`); }
        [k.doc, k.date, k.fort].forEach((a, i) => { const l = $('lv' + i); if (l) l.setAttribute('transform', `rotate(${n(-35 + 70 * pr(t, a + 0.2, 0.5, E.back))})`); const m = $('tr' + i); if (m) m.setAttribute('transform', `rotate(${n(-35 + 70 * pr(t, k.trois + 0.6, 0.5, E.back))})`); });
      },
    };
  };

  plans['Deux patrons'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const ordre = (x, y, a, l, txt, c, z) => IN(x, y, a, R(-(tel ? 112 : 160), -52, tel ? 224 : 320, 104, INK, `rx="18" stroke="${c}" stroke-width="4"`) + T(0, -22, l, { s: 19, f: c }) + T(0, 8, txt, { s: tel ? 22 : 24, f: '#fff', max: tel ? 206 : 300 }), 'pop', z != null ? { z } : {});
    const gx = tel ? 110 : 190, dx = tel ? 370 : 770, cy = tel ? 190 : 180;
    return {
      html: sc(t0, k.avant - 0.3,
        mot(W / 2, tel ? 94 : 96, t0 + 0.2, 'la panne dans tes consignes', AM, 24, k.maj - 0.3)
        + qui(gx, sol - 14, tel ? 190 : 240, k.l1 - 1.4, 'chef', '', 'gauche') + ordre(gx + (tel ? 4 : 0), cy, k.l1 - 0.5, 'ligne 4', 'Réponds en 3 phrases', CY)
        + qui(dx, sol - 14, tel ? 190 : 240, k.l2 - 1.2, 'expert', '', 'droite') + ordre(dx - (tel ? 4 : 0), cy, k.l2 - 0.4, 'ligne 31', tel ? 'Explique tout' : 'Explique chaque étape', RG)
        + qui(W / 2, sol - 14, tel ? 150 : 200, t0 + 0.1, 'robot', 'Claude')
        + mot(W / 2, tel ? 360 : 236, k.patrons - 0.1, 'deux ordres contraires', VI, 24, k.jour - 0.3)
        + IN(W / 2, sol - (tel ? 180 : 232), k.jour - 0.2, T(0, 16, '←', { s: 66, f: CY, w: 900 }), 'pop', { z: k.lendemain - 0.2 }) + IN(W / 2, sol - (tel ? 180 : 232), k.lendemain - 0.1, T(0, 16, '→', { s: 66, f: RG, w: 900 }), 'pop', { z: k.maj - 0.3 })
        + mot(W / 2, tel ? 340 : 272, k.jour - 0.1, 'un jour l’un…', CY, 22, k.lendemain - 0.2) + mot(W / 2, tel ? 340 : 272, k.lendemain - 0.1, '…le lendemain l’autre', RG, 22, k.maj - 0.3)
        + IN(W / 2, tel ? 350 : 250, k.maj - 0.2, G(0, 0, chip('TRÈS IMPORTANT !!!', AM, tel ? 32 : 36, { fond: '#3a0f2c' }), 'transform="rotate(-6)"'), 'stamp')
        + mot(W / 2, tel ? 94 : 96, k.crie - 0.4, tel ? 'un troisième patron|qui crie' : 'un troisième patron qui crie', RG, 26))
        + sc(k.avant - 0.25, null,
          mot(W / 2, 110, k.avant - 0.1, 'Dis plutôt qui passe avant', AM, 30)
          + IN(W / 2, tel ? 240 : 210, k.habitude - 0.5, ecran(tel ? 420 : 640, 110, '') + T(0, -8, 'D’habitude', { s: 22, f: CY }) + T(0, 30, 'trois phrases', { s: 34 }), 'gauche')
          + IN(W / 2, tel ? 390 : 344, k.procedure - 0.6, ecran(tel ? 420 : 640, 110, '') + T(0, -8, 'Si on demande une procédure', { s: 22, f: VE }) + T(0, 30, 'tout le détail', { s: 34 }), 'droite')
          + IN(tel ? 240 : 870, sol - 6, k.procedure, chat(tel ? 1.1 : 1), 'rise')),
    };
  };

  plans['Deux étiquettes échangées'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const ex = tel ? [120, 360] : [230, 730], ey = tel ? 280 : 270, w = tel ? 210 : 300;
    const entrepot = (nom) => F(`M${-w / 2}-46L0-96 ${w / 2}-46Z`, '#7a2450', ct(4)) + R(-w / 2, -46, w, 136, U('mur'), ct(4)) + R(-w / 2 + 18, -6, w - 36, 96, INK) + many(6, (i) => L(`M${-w / 2 + 22} ${8 + i * 15}H${w / 2 - 22}`, '#4a4284', 4)) + T(0, -18, nom, { s: 28, f: '#fff', w: 900 });
    const caisses = (q) => many(q, (i) => R(-66 + (i % 4) * 34, 54 - Math.floor(i / 4) * 30, 30, 28, '#d99a58', ct(2)));
    const etiq = (id, txt, c) => `<g data-id="${id}" opacity="0">${R(-76, -28, 152, 56, PAP, `rx="12" stroke="${c}" stroke-width="5"`) + T(0, 10, txt, { s: 30, f: ENC, w: 900 })}</g>`;
    return {
      html: sc(t0, k.numero - 0.35,
        ex.map((x, i) => IN(x, ey, t0 + 0.1 + i * 0.2, entrepot(i ? 'Lille' : 'Lyon') + `<g data-fx="fade" data-a="${k.zero - 0.2 + i * 1}">${i ? caisses(12) : T(0, 56, 'vide', { s: 30, f: RG })}</g>`, 'rise')).join('')
        + qui(W / 2, sol - 8, tel ? 150 : 190, t0 + 0.4, 'robot', 'l’assistant')
        + mot(W / 2, tel ? 94 : 96, k.sournoise - 0.3, 'une panne sournoise', VI, 26, k.deux - 0.2)
        + mot(W / 2, tel ? 94 : 96, k.deux - 0.1, 'deux stocks, en même temps', CY, 26, k.six - 0.2)
        + alerte(W / 2, tel ? 94 : 96, k.six - 0.1, tel ? '1 fois sur 6 : expédié|d’un entrepôt vide' : 'une fois sur 6 : expédié depuis un entrepôt vide', 24, k.bien - 0.2)
        + mot(W / 2, tel ? 94 : 96, k.bien - 0.1, 'l’outil avait bien répondu', VE, 26, k.premier - 0.2)
        + mot(W / 2, tel ? 94 : 96, k.premier - 0.1, tel ? 'mais Lille répond|en premier' : 'mais Lille a répondu en premier', AM, 26, k.lu - 0.3)
        + alerte(W / 2, tel ? 94 : 96, k.lu - 0.2, 'Claude lit : Lyon, 140', 30, k.raisonne - 0.3)
        + mot(W / 2, tel ? 94 : 96, k.raisonne - 0.2, tel ? 'bien raisonné, sur des|étiquettes échangées' : 'bien raisonné, sur deux étiquettes échangées', RG, 24)
        + mot(tel ? 240 : 480, tel ? 420 : 210, k.ordre - 0.3, 'rangé par ordre d’arrivée', RG, 20, k.lu - 0.4)
        + etiq('z', '0', CY) + etiq('c', '140', AM))
        + sc(k.numero - 0.3, null,
          IN(W / 2, 126, k.id - 0.35, terme('tool_use_id', 'le numéro que porte chaque demande', tel ? 430 : 460), 'stamp')
          + ex.map((x, i) => IN(x, tel ? 280 : 260, k.numero - 0.2 + i * 0.2, ecran(tel ? 190 : 250, 130, i ? 'Lille' : 'Lyon') + G(0, 26, chip(i ? 'demande B' : 'demande A', i ? AM : CY, 21)), 'pop')
            + IN(x, tel ? 450 : 410, k.range - 0.3 + i * 0.3, R(-80, -30, 160, 60, PAP, `rx="12" stroke="${i ? AM : CY}" stroke-width="5"`) + T(0, 10, (i ? '140' : '0') + ' · ' + (i ? 'B' : 'A'), { s: 30, f: ENC, w: 900 }), 'rise')
            + DRAW(`M${x} ${tel ? 416 : 378}V${tel ? 354 : 332}`, i ? AM : CY, 7, k.range + i * 0.3, 0.6)).join('')
          + alerte(W / 2, tel ? 560 : 460, k.jamais - 0.1, 'jamais avec l’ordre d’arrivée', 25)
          + IN(tel ? 240 : 480, tel ? 690 : 410, k.range, chat(tel ? 0.8 : 1), 'rise')),
      tick(t, $) {
        /* Les réponses sortent des entrepôts ; Lille part la première, et le code les range dans l'ordre d'arrivée. */
        const bx = tel ? [110, 370] : [390, 570], by = tel ? 380 : 270;
        [['z', 0, k.premier + 0.9], ['c', 1, k.premier - 0.1]].forEach(([id, i, a]) => {
          const e = $(id); if (!e) return; const p = pr(t, k.zero - 0.2 + i, 0.5, E.back), q = pr(t, a, 0.8, E.io), s = pr(t, k.ordre - 0.2, 1, E.io);
          const dest = bx[i ? 0 : 1], x = lerp(ex[i], lerp(ex[i], dest, s), q), y = lerp(ey - 118, by, q) - Math.sin(s * Math.PI) * (i ? 40 : -40);
          e.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${p.toFixed(3)})`); e.style.opacity = p > 0 ? 1 : 0;
        });
      },
    };
  };

  plans['Deux travaux le même jour'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const gx = tel ? 262 : 520, gy = tel ? 340 : 290, cw = tel ? 148 : 230, ch = tel ? 112 : 96;
    const cellule = (i, j, a, txt, c) => IN(gx + (i - 0.5) * cw, gy + (j - 0.5) * ch, a, R(-cw / 2 + 5, -ch / 2 + 5, cw - 10, ch - 10, INK, `rx="14" stroke="${c}" stroke-width="5"`) + T(0, 16, txt, { s: 46, f: c, w: 900 }), 'stamp');
    return {
      html: sc(t0, k.croise - 0.3,
        qui(tel ? 240 : 480, sol - 14, tel ? 200 : 260, t0 + 0.05, 'albert', 'Albert')
        + mot(W / 2, tel ? 96 : 104, k.mardi - 0.5, 'mardi : deux livraisons', AM, 28, k.erreurs - 0.3)
        + IN(tel ? 118 : 220, tel ? 262 : 284, k.modele - 0.3, ecran(tel ? 200 : 230, 170, 'nouveau modèle', '#ff9f7a') + G(0, 20, ICO.modele), 'gauche')
        + IN(tel ? 362 : 740, tel ? 262 : 284, k.code - 0.3, ecran(tel ? 200 : 230, 170, 'nouveau code', CY) + G(0, 20, ICO.harness), 'droite')
        + IN(W / 2, tel ? 120 : 124, k.erreurs - 0.2, ecran(tel ? 360 : 420, 100, '') + T(0, 18, 'erreurs : 6 % → 15 %', { s: 32, f: RG, w: 900 }), 'stamp')
        + mot(W / 2, tel ? 410 : 206, k.lequel - 0.1, 'Lequel des deux ?', AM, 30))
        + sc(k.croise - 0.25, null,
          mot(W / 2, 100, k.croise - 0.1, 'On croise', AM, 34, k.cest - 0.3)
          + alerte(W / 2, 100, k.cest - 0.2, 'C’est le code.', 36, k.sans - 0.3)
          + mot(W / 2, 100, k.sans - 0.2, tel ? 'sans croiser, on jetait|un bon modèle' : 'sans ce croisement, on jetait un bon modèle', VI, 26)
          + IN(gx, gy, k.croise - 0.2, ecran(cw * 2 + 8, ch * 2 + 8, ''), 'pop')
          + ['ancien code', 'nouveau code'].map((n2, i) => mot(gx + (i - 0.5) * cw, gy - ch - 40, k.croise + i * 0.2, n2, CY, 19)).join('')
          + ['ancien modèle', 'nouveau modèle'].map((n2, j) => IN(gx - cw - (tel ? 50 : 106), gy + (j - 0.5) * ch, k.croise + 0.3 + j * 0.2, chip(tel ? n2.replace(' ', '|') : n2, '#ff9f7a', 19, { fond: INK }), 'pop')).join('')
          + cellule(1, 0, k.ancien + 0.9, '15 %', RG) + cellule(0, 1, k.nouveau + 0.9, '6 %', VE)
          + mot(W / 2, tel ? 510 : 420, k.garde, 'garder le nouveau modèle', VE, 24) + mot(W / 2, tel ? 568 : 466, k.revient, 'revenir à l’ancien code', AM, 22)
          + IN(tel ? 400 : 860, sol - 6, k.jete - 0.4, chat(tel ? 1 : 1.1), 'rise')),
    };
  };

  plans['Deux questions pour s’orienter'] = ({ k, t0, W, tel }) => {
    const gx = tel ? 282 : 610, gy = tel ? 396 : 300, cw = tel ? 182 : 290, ch = tel ? 150 : 116;
    const cellule = (i, j, a, titre, sous, c) => IN(gx + (i - 0.5) * cw, gy + (j - 0.5) * ch, a, R(-cw / 2 + 6, -ch / 2 + 6, cw - 12, ch - 12, INK, `rx="16" stroke="${c}" stroke-width="5"`) + T(0, -6, titre, { s: tel ? 22 : 27, f: c, w: 900, max: cw - 30 }) + T(0, tel ? 22 : 26, tel ? sous.replace(/ (?=(d’où|Lyon|des ))/, '|') : sous, { s: 19, f: '#fff', max: cw - 24 }), 'pop');
    return {
      html: mot(W / 2, tel ? 88 : 98, t0 + 0.15, 'avant de chercher : deux questions', AM, tel ? 20 : 28, k.mauvaise - 0.3)
        + sc(k.avant, k.troisieme - 0.35,
          IN(gx, gy, k.infos - 0.6, ecran(cw * 2 + 8, ch * 2 + 8, ''), 'pop')
          + IN(tel ? 240 : 132, tel ? 150 : gy, k.infos - 0.4, chip(tel ? 'Claude avait-il les bonnes informations ?' : 'Claude avait-il|les bonnes|informations ?', CY, tel ? 19 : 24, { fond: INK }), 'gauche')
          + [['à chaque fois', k.toujours], ['de temps en temps', k.parfois]].map(([x, a], i) => mot(gx + (i - 0.5) * cw, gy - ch - 36, a - 0.2, x, VI, tel ? 19 : 22)).join('')
          + ['non', 'oui'].map((x, j) => mot(gx - cw - (tel ? 40 : 36), gy + (j - 0.5) * ch, k.infos + j * 0.2, x, j ? VE : RG, 24)).join('')
          + cellule(0, 0, k.mauvaise - 0.1, tel ? 'outil, docs' : 'outil, documents', 'regarde d’où ça vient', RG)
          + cellule(1, 0, k.croisent - 1, 'un croisement', 'comme Lyon et Lille', AM)
          + cellule(0, 1, k.bonnes - 0.1, 'les consignes', 'relis-les', VI)
          + cellule(1, 1, k.mesure - 0.3, 'mesure', 'demande des preuves', VE))
        + sc(k.troisieme - 0.3, null,
          C(W / 2, tel ? 330 : 270, 230, U('h-am'))
          + mot(W / 2, tel ? 170 : 150, k.troisieme - 0.2, tel ? 'la troisième,|la plus rentable' : 'la troisième question, la plus rentable', VI, 26)
          + IN(W / 2, tel ? 340 : 280, k.troisieme, ecran(tel ? 430 : 720, 160, ''), 'pop') + IN(W / 2, tel ? 340 : 280, k.change - 0.4, T(0, 10, tel ? 'Qu’est-ce qui|a changé ?' : 'Qu’est-ce qui a changé ?', { s: tel ? 44 : 52, f: AM, w: 900, max: tel ? 400 : 680 }).replace(/y="([\d.]+)"/g, (m, v) => `y="${+v - (tel ? 18 : -6)}"`), 'stamp')
          + IN(tel ? 240 : 480, SOL(tel) - 6, k.troisieme, chat(tel ? 1.3 : 1.1), 'rise').replace(/translate\(480 /, 'translate(860 ')),
    };
  };

  plans['Claude a l’air bête'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const rx = tel ? 240 : 230, ex = tel ? 240 : 670;
    const bonnet = F('M-30 0L0-82 30 0Z', PAP, ct(3.5)) + T(0, -14, '?', { s: 30, f: ENC, w: 900 });
    const symptome = (a, z, titre, cause, dessin) => sc(a - 0.25, z,
      IN(ex, tel ? 170 : 200, a - 0.2, ecran(tel ? 440 : 500, 170, titre, RG) + G(0, 22, dessin), 'droite')
      + IN(ex, tel ? 300 : 340, cause - 0.2, chip(tel ? titre && '' : '', AM, 1), 'fade'));
    return {
      html: qui(rx, sol - 14, tel ? 210 : 270, t0 + 0.05, 'robot', 'Claude', 'rise', { z: k.pourquoi - 0.3 })
        + IN(rx, sol - (tel ? 212 : 268), k.idiot - 0.2, bonnet, 'drop', { z: k.pourquoi - 0.3 })
        + mot(W / 2, tel ? 150 : 150, k.defauts, tel ? 'des défauts de TON code|le font passer pour un idiot' : 'des défauts de ton code le font passer pour un idiot', AM, tel ? 20 : 26, k.oublie - 0.3)
        + sc(k.oublie - 0.25, k.arrete - 0.35,
          IN(ex, tel ? 190 : 190, k.oublie - 0.2, ecran(tel ? 440 : 480, 170, 'Il oublie la fin de ses phrases ?', RG) + T(0, 14, '« … et votre bon est vala—', { s: 24, f: CY }) + L('M130-12v44', RG, 6, 'stroke-dasharray="8 6"'), 'droite')
          + alerte(ex, tel ? 320 : 340, k.limite - 0.1, 'la limite de longueur l’a coupé', tel ? 20 : 25))
        + sc(k.arrete - 0.3, k.pourquoi - 0.35,
          IN(ex, tel ? 190 : 190, k.arrete - 0.25, ecran(tel ? 440 : 480, 170, 'Il s’arrête au milieu du travail ?', RG) + many(8, (i) => R(-180 + i * 46, 0, 38, 38, i < 4 ? VE : 'none', `rx="8" stroke="${i < 4 ? INK : GR}" stroke-width="4"`)), 'droite')
          + alerte(ex, tel ? 320 : 340, k.cru - 0.1, 'ton code a cru qu’il avait fini', tel ? 20 : 25))
        + sc(k.pourquoi - 0.3, k.succes - 0.35,
          IN(W / 2, tel ? 300 : 270, k.pourquoi - 0.25, ecran(tel ? 420 : 560, 250, '') + T(-(tel ? 180 : 250), -60, '{ "content": …,', { s: 24, f: '#9d94d0', a: 'start' }) + R(-(tel ? 190 : 262), -30, tel ? 380 : 524, 56, '#4a3410', `rx="10" stroke="${AM}" stroke-width="3"`) + T(-(tel ? 180 : 250), 6, '"stop_reason": …', { s: 28, f: AM, a: 'start' }) + T(-(tel ? 180 : 250), 62, '}', { s: 24, f: '#9d94d0', a: 'start' }), 'pop')
          + mot(W / 2, tel ? 120 : 96, k.pourquoi - 0.1, 'lis pourquoi il s’est arrêté', CY, 26, k.stop - 0.4)
          + IN(W / 2, tel ? 124 : 112, k.stop - 0.3, terme('stop_reason', 'écrit dans chaque réponse', tel ? 420 : 440, AM), 'stamp')
          + IN(tel ? 240 : 850, sol - 6, k.ecrit, chat(tel ? 1.2 : 1.1), 'rise'))
        + sc(k.succes - 0.3, k.dis - 0.3,
          mot(ex, tel ? 110 : 120, k.succes - 0.2, 'il annonce un faux succès ?', RG, 25)
          + IN(ex, tel ? 240 : 250, k.echoue - 0.4, ecran(tel ? 400 : 420, 130, 'réponse de l’outil', AM) + G(-100, 24, ko(22)) + T(30, 32, 'échec', { s: 28, f: RG }), 'droite')
          + IN(ex, tel ? 360 : 390, k.normale - 0.4, chip('présenté comme une réponse normale', AM, tel ? 20 : 22, { fond: INK }), 'rise')
          + qui(rx, sol - 14, tel ? 180 : 240, k.succes - 0.2, 'robot', tel ? '' : 'Claude')
          + IN(rx - (tel ? 20 : 0), sol - (tel ? 196 : 262), k.succes, bulle('C’est fait !', VE, 'g', 26), 'pop'))
        + sc(k.dis - 0.25, null,
          IN(W / 2, tel ? 250 : 230, k.dis - 0.2, ecran(tel ? 430 : 600, 220, 'Dis-lui clairement', VE) + R(-(tel ? 190 : 260), -44, tel ? 380 : 520, 58, '#4a1330', `rx="12" stroke="${RG}" stroke-width="3"`) + T(0, -6, 'c’est une erreur', { s: 30, f: '#fff' }) + `<g data-fx="rise" data-a="${k.essayer - 0.6}">${R(-(tel ? 190 : 260), 30, tel ? 380 : 520, 58, '#0f3a2c', `rx="12" stroke="${VE}" stroke-width="3"`) + T(0, 68, 'et voilà quoi essayer', { s: 30, f: '#fff' })}</g>`, 'pop')
          + qui(tel ? 240 : 840, sol - 14, tel ? 190 : 200, k.erreur - 0.2, 'robot', '', 'rise') + IN(tel ? 350 : 790, sol - (tel ? 150 : 190), k.essayer, ok(30), 'stamp')),
    };
  };

  plans['Le refus qui se répète'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const msg = (x, y, a, txt, c, z, fx = 'pop') => IN(x, y, a, R(-(tel ? 150 : 180), -28, tel ? 300 : 360, 56, INK, `rx="18" stroke="${c}" stroke-width="4"`) + T(0, 8, txt, { s: 22, max: tel ? 280 : 340 }), fx, z != null ? { z } : {});
    const mx = tel ? 240 : 420;
    const panne = (i, a, b, titre, cause, c, ico) => { const [x, y] = tel ? [240, 196 + i * 132] : [180 + i * 300, 260]; const w = tel ? 444 : 272, h = tel ? 118 : 220;
      return IN(x, y, Math.min(a - 0.25, k.confusion + 0.3 + i * 0.4), ecran(w, h, '', c) + G(tel ? -165 : 0, tel ? 2 : -38, ico) + T(tel ? 45 : 0, tel ? -14 : 40, titre, { s: 25, f: '#fff', max: tel ? 310 : w - 20 }), 'rise')
        + IN(x + (tel ? 45 : 0), y + (tel ? 28 : 80), b - 0.2, chip(cause, VE, 20, { fond: INK }), 'stamp'); };
    return {
      html: sc(t0, k.confusion - 0.35,
        qui(tel ? 390 : 820, sol - 14, tel ? 180 : 270, t0 + 0.05, 'robot', 'Claude', 'droite')
        + qui(tel ? 90 : 120, sol - 14, tel ? 180 : 270, t0 + 0.2, 'client', '', 'gauche')
        + msg(mx, tel ? 126 : 130, k.bizarre - 0.4, 'une question bizarre', VI, k.retire - 0.1)
        + msg(mx, tel ? 196 : 196, k.refuse - 0.1, 'Claude : je refuse.', RG, k.retire - 0.1)
        + IN(tel ? 240 : 780, tel ? 276 : 132, k.refusal - 0.25, chip('refusal', RG, 34, { fond: '#3a0f2c' }), 'stamp', { z: k.raclette - 0.3 })
        + msg(mx, tel ? 268 : 268, k.raclette - 0.2, 'Et la raclette, à quelle heure ?', CY)
        + msg(mx, tel ? 338 : 340, k.aussi - 0.2, 'Claude : je refuse.', RG, k.normal - 0.4)
        + mot(tel ? 240 : 780, tel ? 410 : 220, k.sujet - 0.3, 'le client change de sujet', GR, 20, k.aussi - 0.2)
        + alerte(tel ? 240 : 780, tel ? 410 : 220, k.pourquoi - 0.1, 'Pourquoi ?', 34, k.restee - 0.2)
        + mot(tel ? 240 : 780, tel ? 410 : 220, k.restee - 0.1, tel ? 'la question bizarre est restée' : 'la question bizarre|est restée là', AM, 21, k.retire - 0.2)
        + `<g data-id="boucle" opacity="0">${L('M0 0q-64 16-64 66t64 70', AM, 6, 'stroke-dasharray="12 10" data-amb="dash" data-m="40"') + F('M8 140l-20-14-2 22z', AM)}</g>`
        + mot(tel ? 240 : 780, tel ? 410 : 220, k.retire - 0.1, 'retire-la', VE, 30)
        + msg(mx, tel ? 338 : 340, k.normal - 0.35, 'Claude : à 20 h !'.replace('à 20 h !', 'avec plaisir !'), VE))
        + sc(k.confusion - 0.3, null,
          mot(W / 2, tel ? 90 : 104, k.confusion - 0.1, tel ? 'la réponse n’est pas|dans les documents' : 'autre confusion : la réponse n’est pas dans les documents', AM, 22, k.trois - 0.3)
          + alerte(W / 2, tel ? 90 : 104, k.trois - 0.2, 'trois pannes, trois réparations', 25, k.attention - 0.4)
          + IN(W / 2, tel ? 96 : 104, k.attention - 0.3, G(0, 0, chip('« fais attention »', GR, 30, { fond: INK })) + L('M-150 0H150', RG, 8), 'stamp')
          + panne(0, k.manquait, k.ajoute, 'Il manquait', 'l’ajouter', VI, ICO.donnees)
          + panne(1, k.existait, k.recherche, 'Pas trouvé', 'réparer la recherche', AM, C(-6, -6, 22, 'none', `stroke="${AM}" stroke-width="8"`) + L('M10 10l18 18', AM, 10))
          + panne(2, k.avait, k.citer, 'Mal utilisé', 'faire citer', '#ff9f7a', ICO.modele)
          + IN(tel ? 240 : 880, tel ? 668 : 456, k.trois, chat(tel ? 0.9 : 0.8), 'rise')),
      tick(t, $) { const b = $('boucle'); if (b) { b.setAttribute('transform', `translate(${mx - (tel ? 150 : 180) - 2} ${tel ? 128 : 130})`); b.style.opacity = t > k.repart - 0.3 && t < k.retire ? 1 : 0; } },
    };
  };

  plans['Le téléphone arabe'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const xs = tel ? [80, 240, 400] : [160, 480, 800];
    const pages = many(6, (i) => `<g data-id="pg${i}">${feuille(220, 40, 0) + lignes(-90, -4, 150, 1) + (i === 5 ? R(-100, -12, 200, 24, '#ffd0d8', 'rx="5"') + T(0, 8, 'une règle', { s: 24, f: '#a31f45' }) : '')}</g>`);
    return {
      html: sc(t0, k.compaction - 0.35,
        mot(W / 2, tel ? 94 : 102, t0 + 0.15, tel ? 'une erreur du début…' : 'dans une longue conversation, une erreur du début…', AM, 24, k.verite - 0.4)
        + alerte(W / 2, tel ? 94 : 102, k.verite - 0.3, '…devient une vérité à la fin', 27)
        + [['lue une fois', k.lue - 0.3], ['recopiée', k.lue + 0.9], ['résumée', k.resumee - 0.1]].map(([x, a], i) => { const [px, py] = tel ? [240, 220 + i * 150] : [190 + i * 290, 270]; return IN(px, py, Math.min(a, t0 + 0.4 + i * 1.6), feuille(tel ? 190 : 200, tel ? 100 : 180) + lignes(-70, tel ? -30 : -60, 150, tel ? 2 : 4, 22) + R(-66, tel ? 14 : 38, 132, 20, '#ffb0bc', 'rx="5"'), 'pop') + mot(px + (tel ? 150 : 0), py + (tel ? 0 : 130), a, x, VI, tel ? 19 : 24) + IN(px + (tel ? 80 : 86), py - (tel ? 46 : 86), a + 0.2, C(0, 0, 14 + i * 8, RG, ct(3)) + T(0, 8 + i * 2, '!', { s: 22 + i * 8, f: '#fff', w: 900 }), 'stamp'); }).join(''))
        + sc(k.compaction - 0.3, k.agents - 0.35,
          IN(W / 2, 118, k.compaction - 0.25, terme('Compaction', 'le résumé automatique', tel ? 420 : 440, VI), 'stamp')
          + IN(tel ? 240 : 420, sol - 70, k.compaction - 0.2, R(-140, 30, 280, 34, U('met'), `rx="10" ${ct(4)}`), 'rise') + IN(tel ? 240 : 420, sol - 60, k.compaction, pages, 'fade')
          + `<g data-id="presse">${R(-16, -130, 32, 100, U('met'), ct(3.5)) + R(-140, -34, 280, 34, U('met'), `rx="10" ${ct(4)}`)}</g>`
          + alerte(tel ? 240 : 760, tel ? 230 : 260, k.perdre - 0.1, tel ? 'une règle peut se perdre' : 'une règle|peut se perdre', 24, k.compare - 0.2)
          + mot(tel ? 240 : 760, tel ? 230 : 260, k.compare - 0.1, tel ? 'compare avec les premiers messages' : 'compare avec|les premiers messages', VE, tel ? 20 : 24))
        + sc(k.agents - 0.3, null,
          mot(W / 2, tel ? 94 : 100, k.agents - 0.1, 'plusieurs agents', CY, 28, k.arabe - 0.3) + alerte(W / 2, tel ? 94 : 100, k.arabe - 0.2, 'c’est le téléphone arabe', 28, k.donc - 0.3)
          + mot(W / 2, tel ? 94 : 100, k.donc - 0.2, tel ? 'avant de gronder un agent,|lis sa consigne' : 'avant de gronder un agent, lis la consigne qu’on lui a donnée', AM, 24)
          + qui(xs[0], sol - 14, tel ? 180 : 240, k.agents - 0.2, 'virginie', 'Virginie', 'gauche') + qui(xs[1], sol - 14, tel ? 180 : 240, k.agents, 'employe', 'le chef', 'rise') + qui(xs[2], sol - 14, tel ? 180 : 240, k.agents + 0.2, 'robot', 'l’agent', 'droite')
          + IN(tel ? 110 : 190, tel ? 370 : 238, k.veux - 0.2, bulle(tel ? 'les fromages|fumés vendus|en France' : 'Je veux les fromages|fumés vendus en France.', VE, 'g', tel ? 21 : 24), 'pop')
          + IN(tel ? 320 : 620, tel ? 210 : 190, k.vendus - 0.3, chip(tel ? '« les fromages|vendus »' : '« les fromages vendus »', AM, 22, { fond: INK }), 'stamp')
          + `<g data-id="perdu" opacity="0">${chip('fumés, en France', RG, 20, { fond: '#3a0f2c' })}</g>`
          + IN(tel ? 380 : 800, tel ? 330 : 186, k.mauvaise - 0.6, G(0, 0, ok(24)) + G(0, 50, chip(tel ? 'mauvaise|question' : 'bon travail, mauvaise question', RG, 20, { fond: INK })), 'pop')
          + IN(tel ? 318 : 640, tel ? 640 : 452, k.consigne - 0.3, chat(tel ? 0.6 : 0.8), 'rise')),
      tick(t, $) {
        const a = pr(t, k.compaction + 0.5, 1.4, E.io), pz = $('presse');
        if (pz) pz.setAttribute('transform', `translate(${tel ? 240 : 420} ${n(sol - 270 + a * 130)})`);
        for (let i = 0; i < 6; i++) { const g = $('pg' + i); if (!g) continue; const y = -i * lerp(34, 15, a), s = i === 5 ? pr(t, k.perdre - 0.2, 1, E.in) : 0; g.setAttribute('transform', `translate(${n(s * (tel ? 90 : 260))} ${n(y + s * 130)}) rotate(${n(s * 20)})`); if (i === 5) g.style.opacity = 1 - cl((s - 0.5) * 2); }
        const p = $('perdu'); if (p) { const u = pr(t, k.vendus - 0.1, 1.2, E.in), x = tel ? 300 : 600, y = tel ? 270 : 240; p.setAttribute('transform', `translate(${x} ${n(y + u * (tel ? 120 : 100))}) rotate(${n(u * 18)})`); p.style.opacity = t > k.vendus - 0.1 && t < k.donc ? 1 - u * 0.3 : 0; }
      },
    };
  };

  plans['Le hasard qui n’en est pas un'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const LG = [3, 10, 5, 2, 12, 4, 11, 3, 6, 9, 2, 13, 4, 8, 3, 10], ordre = LG.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
    const pas = tel ? 27 : 44, x0 = W / 2 - 7.5 * pas, yb = tel ? 470 : 370, u = tel ? 17 : 15;
    const contrats = LG.map((v, i) => `<g data-id="c${i}">${R(-(tel ? 10 : 15), -v * u, tel ? 20 : 30, v * u, PAP, `rx="4" ${ct(2.5)}`) + lignes(-(tel ? 6 : 9), -v * u + 8, tel ? 12 : 18, Math.max(1, Math.floor(v * u / 26)), 22) + `<g data-id="x${i}" opacity="0">${C(0, -v * u - 16, tel ? 10 : 13, RG, ct(2))}</g>`}</g>`).join('');
    const guil = R(-110, -150, 18, 170, U('met'), ct(3)) + R(92, -150, 18, 170, U('met'), ct(3)) + R(-110, -162, 220, 18, U('met'), ct(3)) + `<g data-id="lame">${F('M-92-34H92V0L-92 22Z', '#e8ecff', ct(3))}</g>`;
    const score = (x, y, a, titre, nb, c) => IN(x, y, k.entier - 0.1, ecran(tel ? 200 : 260, 180, titre, c) + T(0, 74, 'erreurs sur 30', { s: 19, f: '#fff' }), 'pop') + IN(x, y, a, T(0, 40, nb, { s: 70, f: c, w: 900 }), 'stamp');
    return {
      html: sc(t0, k.change - 0.35,
        IN(W / 2, yb - 60, t0 + 0.05, ecran(16 * pas + 20, tel ? 300 : 260, ''), 'pop') + contrats
        + mot(W / 2, tel ? 94 : 104, k.enquete, 'dernière enquête : des contrats', CY, tel ? 22 : 28, k.huit - 0.4)
        + alerte(W / 2, tel ? 94 : 104, k.huit - 0.3, '1 erreur sur 8… « au hasard » ?', tel ? 22 : 28, k.trie - 0.3)
        + mot(W / 2, tel ? 94 : 104, k.trie - 0.2, 'on trie par longueur', AM, 28, k.cohortes - 0.4)
        + IN(W / 2, 122, k.cohortes - 0.3, terme('Cohortes', 'des groupes qui se ressemblent', tel ? 420 : 440, AM), 'stamp')
        + mot(tel ? 130 : 240, tel ? 540 : 430, k.courts - 0.1, 'courts : 0 %', VE, 28)
        + alerte(tel ? 340 : 720, tel ? 600 : 430, k.pc - 0.4, tel ? '+ de 30 pages : 71 %' : 'plus de 30 pages : 71 %', tel ? 22 : 28)
        + mot(W / 2, tel ? 668 : 486, k.disparait - 0.3, 'le hasard disparaît', VI, 24))
        + sc(k.change - 0.3, k.entier - 0.35,
          mot(W / 2, tel ? 110 : 110, k.change - 0.2, tel ? 'qu’est-ce qui a changé|10 jours plus tôt ?' : 'qu’est-ce qui a changé dix jours plus tôt ?', AM, 27, k.coupe - 0.3)
          + alerte(W / 2, tel ? 110 : 110, k.coupe - 0.2, 'il coupe les longs documents', 27)
          + IN(tel ? 240 : 400, tel ? 350 : 310, k.change + 0.3, K(0, 0, tel ? 1.2 : 1, guil), 'rise')
          + `<g data-id="doc">${feuille(140, 210) + lignes(-50, -86, 110, 8, 23)}</g>`
          + mot(tel ? 240 : 720, tel ? 560 : 260, k.lecture - 0.1, 'l’outil de lecture', CY, 26)
          + mot(tel ? 240 : 720, tel ? 622 : 340, k.dit - 0.2, 'et il ne le dit pas', RG, 24)
          + IN(tel ? 80 : 150, sol - 6, k.change, chat(tel ? 0.9 : 1.1), 'rise'))
        + sc(k.entier - 0.3, null,
          mot(W / 2, 110, k.entier - 0.2, 'on vérifie : 30 essais', CY, 28, k.classee - 0.4)
          + score(tel ? 124 : 270, tel ? 280 : 270, k.zero - 0.3, 'texte entier', '0', VE)
          + score(tel ? 356 : 690, tel ? 280 : 270, k.vingtetune - 0.3, 'texte coupé', '21', RG)
          + IN(tel ? 356 : 690, tel ? 410 : 408, k.fort - 0.2, chip(tel ? 'modèle plus fort' : 'même avec un modèle plus fort', '#ff9f7a', 20, { fond: INK }), 'pop')
          + IN(W / 2, tel ? 130 : 130, k.classee - 0.2, G(0, 0, chip('AFFAIRE CLASSÉE', AM, tel ? 34 : 40, { fond: '#3a0f2c' }), 'transform="rotate(-4)"'), 'stamp')
          + IN(tel ? 240 : 480, sol - 6, k.classee - 0.2, chat(tel ? 1.2 : 1), 'rise')),
      tick(t, $) {
        const s = pr(t, k.trie - 0.1, 1.4, E.io);
        LG.forEach((v, i) => { const g = $('c' + i); if (!g) return; const r = ordre.indexOf(i); g.setAttribute('transform', `translate(${n(lerp(x0 + i * pas, x0 + r * pas, s))} ${n(yb - Math.sin(s * Math.PI) * ((i % 3) * 16))})`); const x = $('x' + i); if (x) { const long = v >= 9, faux = long && i % 7 !== 2; x.style.opacity = faux && t > k.huit - 0.2 && (i % 3 === 0 || t > k.longs) ? 1 : 0; } });
        const d = $('doc'); if (d) { const p = pr(t, k.coupe - 0.8, 0.9), c = pr(t, k.coupe, 0.35, E.in); d.setAttribute('transform', `translate(${n(tel ? 240 : 400)} ${n((tel ? 350 : 330) + (1 - p) * -60)})`); d.style.opacity = p; const l = $('lame'); if (l) l.setAttribute('transform', `translate(0 ${n(lerp(-110, -6, c))})`); }
      },
    };
  };

  plans['Ne plus y revenir'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const cx = tel ? 240 : 480;
    const classeur = (titre) => R(-130, -100, 260, 200, '#2f6fa8', `rx="14" ${ct(4)}`) + R(-130, -100, 36, 200, '#1e4a74', `rx="10" ${ct(3)}`) + R(-70, -74, 180, 46, PAP, `rx="6" ${ct(2.5)}`) + T(20, -43, titre, { s: 24, f: ENC });
    const dy = tel ? 'M-20 300H500' : 'M-20 280H980';
    return {
      html: sc(t0, k.garde - 0.3,
        tuyau(dy, 36) + flux(dy, EAU, 11) + IN(cx, tel ? 300 : 280, t0 + 0.1, R(-36, -28, 72, 56, U('met'), `rx="10" ${ct(3.5)}`) + G(0, 0, ok(18)), 'stamp')
        + mot(W / 2, tel ? 170 : 150, k.reparee, 'La fuite est réparée', VE, 32)
        + qui(tel ? 240 : 250, sol - 14, tel ? 180 : 140, t0 + 0.2, 'albert', '') + mot(tel ? 240 : 640, tel ? 400 : 390, k.outils - 0.3, tel ? 'on ne range pas|encore les outils' : 'on ne range pas encore les outils', AM, 26)
        + IN(tel ? 400 : 850, sol - 6, t0 + 0.5, chat(1), 'rise'))
        + sc(k.garde - 0.25, k.sinon - 0.3,
          IN(tel ? 240 : 190, tel ? 220 : 280, k.garde - 0.2, feuille(tel ? 260 : 260, 180, -3) + T(0, -50, 'ce cas', { s: 28, f: ENC }) + T(0, -8, 'erreurs avant', { s: 22, f: '#a31f45' }) + T(0, 24, 'erreurs après', { s: 22, f: '#1c7a4c' }), 'gauche')
          + IN(tel ? 240 : 490, tel ? 452 : 280, k.examen - 0.3, classeur('L’examen'), 'rise')
          + DRAW(tel ? 'M360 250C450 290 440 380 370 410' : 'M300 200Q380 140 440 170', VE, 7, k.examen, 0.8)
          + IN(tel ? 400 : 790, tel ? 590 : 280, k.changement - 0.4, C(0, 0, tel ? 44 : 78, U('h-ve')) + AMB('spin', 70, 1, L('M-34 0A34 34 0 0 1 24-24M34 0A34 34 0 0 1-24 24', VE, 10) + F('M12-38l24 14-26 10zM-12 38l-24-14 26-10z', VE)), 'pop')
          + mot(tel ? 190 : 790, tel ? 600 : 392, k.changement - 0.1, 'à chaque changement', VE, 22)
          + IN(W / 2, tel ? 112 : 112, k.regression - 0.3, terme('Test de régression', 'la panne ne revient pas en douce', tel ? 430 : 460, VE), 'stamp'))
        + sc(k.sinon - 0.25, null,
          mot(W / 2, tel ? 120 : 130, k.sinon - 0.1, 'sinon, dans trois mois…', AM, 30)
          + tuyau(dy, 36) + flux(dy, RG, 11) + IN(cx, tel ? 300 : 280, k.tuyau - 0.4, C(0, 0, 62, U('h-rg')) + EL(0, 0, 14, 11, INK) + L('M0-8q-6-26-22-40M6-6q18-26 34-34M-6 8q-22 18-28 42M8 8q16 22 14 46', EAU, 6), 'stamp')
          + qui(tel ? 150 : 250, sol - 14, tel ? 180 : 140, k.sinon, 'employe', 'quelqu’un', 'gauche')
          + alerte(tel ? 300 : 620, tel ? 404 : 390, k.zero - 0.5, tel ? 'l’enquête repart|à zéro' : 'l’enquête repart à zéro', 28)),
    };
  };

  plans['À toi'] = ({ k, blocs, t0, W, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const ry = (i) => (tel ? 360 + i * 78 : 252 + i * 78), rw = tel ? 444 : 700;
    const opt = (it, i) => IN(W / 2, ry(i), it.a - 0.15, R(-rw / 2, -33, rw, 66, INK, `rx="14" stroke="${[CY, VI, AM][i]}" stroke-width="4"`) + C(-rw / 2 + 34, 0, 21, [CY, VI, AM][i], ct(3)) + T(-rw / 2 + 34, 9, String(i + 1), { s: 25, f: INK, w: 900 }) + T(8, 8, it.txt.replace(/^\d\.\s*/, ''), { s: 23, max: rw - 140 }), 'gauche')
      + (it.on != null ? IN(W / 2, ry(i), it.on, R(-rw / 2 - 5, -38, rw + 10, 76, 'none', `rx="18" stroke="${VE}" stroke-width="7"`) + G(rw / 2 - 34, 0, ok(25)), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 34, ry(i), it.mal, ko(21), 'stamp') : '');
    return {
      html: sc(t0, k.un - 0.35,
        IN(W / 2, tel ? 116 : 112, t0 + 0.1, chip('À toi !', AM, 44, { fond: INK }), 'stamp', { z: k.trace - 0.3 })
        + qui(tel ? 130 : 220, sol - 14, tel ? 210 : 260, t0 + 0.2, 'robot', 'l’assistant', 'gauche')
        + mot(tel ? 240 : 360, tel ? 200 : 180, k.mardi - 0.1, 'depuis mardi', CY, 28, k.trace - 0.2)
        + IN(tel ? 350 : 640, tel ? 330 : 280, k.prix - 0.3, ecran(tel ? 200 : 300, 180, 'le prix', RG) + T(0, 40, '€ ?', { s: 60, f: RG, w: 900 }), 'pop', { z: k.trace - 0.2 })
        + mot(tel ? 240 : 640, tel ? 440 : 420, k.cinq - 0.2, 'faux une fois sur cinq', RG, 24, k.trace - 0.2)
        + IN(tel ? 350 : 640, tel ? 300 : 270, k.trace - 0.2, ecran(tel ? 220 : 380, 220, 'la trace', AM) + [0, 1, 2].map((i) => C(-(tel ? 74 : 140), -30 + i * 48, 14, i ? RG : VE, ct(3)) + R(-(tel ? 50 : 112), -36 + i * 48, tel ? 130 : 240, 12, i ? RG : VE, 'rx="6"')).join(''), 'pop')
        + alerte(W / 2, tel ? 112 : 108, k.trace, tel ? 'le prix reçu par Claude|est déjà faux' : 'le prix reçu par Claude est déjà faux', 27))
        + sc(k.un - 0.3, k.recu - 0.3,
          IN(W / 2, tel ? 188 : 130, k.un - 0.3, ecran(tel ? 430 : 720, tel ? 160 : 100, '') + T(0, tel ? -12 : -4, tel ? 'Depuis mardi, le prix|reçu par Claude|est déjà faux.' : 'Depuis mardi, le prix reçu par Claude est déjà faux.', { s: tel ? 27 : 28, max: tel ? 400 : 690 }) + (tel ? '' : T(0, 30, 'On fait quoi ?', { s: 22, f: AM })), 'pop')
          + items.map(opt).join('') + [0, 1, 2, 3, 4].map((i) => IN(W / 2 - 100 + i * 50, tel ? 620 : 476, k.trois + 3.6 + i, C(0, 0, 11, AM, ct(3)), 'pop', { z: k.rep - 0.2 })).join(''))
        + sc(k.recu - 0.25, null,
          IN(tel ? 120 : 220, tel ? 210 : 250, k.recu - 0.2, ecran(tel ? 190 : 270, 170, 'prix reçu', RG) + T(0, 36, 'FAUX', { s: 46, f: RG, w: 900 }), 'gauche')
          + qui(tel ? 360 : 700, sol - 14, tel ? 200 : 270, k.recu, 'robot', '', 'droite')
          + DRAW(tel ? 'M224 210Q330 220 350 380' : 'M368 250Q500 190 640 260', RG, 6, k.recu + 0.4, 0.9)
          + mot(W / 2, tel ? 94 : 104, k.cher - 2.4, tel ? 'un modèle plus puissant|recopierait le même prix' : 'un modèle plus puissant recopierait le même prix', AM, 24, k.avec - 0.3) + mot(tel ? 300 : 700, tel ? 364 : 166, k.cher - 0.2, '… en plus cher', RG, 26, k.avec - 0.2)
          + alerte(W / 2, tel ? 94 : 104, k.avec - 0.2, 'vérifier avec quoi ?', 32)
          + mot(tel ? 180 : 320, tel ? 670 : 420, k.yeux - 0.6, tel ? 'il n’a que ce prix-là|sous les yeux' : 'il n’a que ce prix-là sous les yeux', CY, 22)),
    };
  };

  plans['À retenir'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const col = tel ? 6 : 10, cw = tel ? 58 : 44;
    const etapes = [['1', 'Remonte', 'à la première|étape fausse', k.remonte, CY], ['2', 'Une pièce', 'à la fois', k.piece, AM], ['3', 'Claude', 'en dernier', k.claude, '#ff9f7a']];
    return {
      html: sc(t0, k.trente - 0.3,
        qui(tel ? 140 : 250, sol - 14, tel ? 220 : 280, t0 + 0.05, 'albert', 'Albert')
        + IN(tel ? 340 : 600, tel ? 220 : 200, t0 + 0.2, feuille(240, 110, -4) + T(0, -6, '« vérifie bien', { s: 24, f: ENC }) + T(0, 28, 'les dates »', { s: 24, f: ENC }), 'pop', { z: k.outil - 0.3 })
        + IN(tel ? 340 : 600, tel ? 220 : 200, k.enleve, L('M-130-60L130 60M130-60L-130 60', RG, 13), 'stamp', { z: k.outil - 0.3 })
        + IN(tel ? 340 : 620, tel ? 240 : 230, k.outil - 0.2, ecran(tel ? 220 : 300, 180, 'l’outil des bons', AM) + G(-40, 30, ICO.outil) + G(46, 30, ok(30)), 'pop')
        + mot(tel ? 300 : 620, tel ? 400 : 380, k.outil, 'corrigé', VE, 28))
        + sc(k.trente - 0.25, k.repeint - 0.3,
          IN(W / 2, tel ? 320 : 260, k.trente - 0.2, ecran(col * cw + 30, (30 / col) * (tel ? 52 : 46) + 44, ''), 'pop')
          + G(W / 2, tel ? 326 : 264, many(30, (i) => `<g data-fx="pop" data-a="${k.trente + i * 0.07}">${G((i % col - (col - 1) / 2) * cw, (Math.floor(i / col) - (30 / col - 1) / 2) * (tel ? 52 : 46), ok(tel ? 19 : 16))}</g>`))
          + mot(W / 2, tel ? 110 : 112, k.mars - 0.2, '30 essais, 30 fois mars 2027', VE, tel ? 24 : 32))
        + sc(k.repeint - 0.25, k.retiens - 0.35,
          tuyau(tel ? 'M-20 280H500' : 'M-20 250H980', 36) + flux(tel ? 'M-20 280H500' : 'M-20 250H980', EAU, 11)
          + IN(tel ? 240 : 480, tel ? 280 : 250, k.bouche - 0.2, R(-36, -28, 72, 56, U('met'), `rx="10" ${ct(3.5)}`) + G(0, 0, ok(18)), 'drop')
          + mot(W / 2, tel ? 150 : 130, k.repeint, 'il n’a pas repeint le plafond', GR, 26) + alerte(W / 2, tel ? 420 : 380, k.bouche - 0.1, 'il a bouché le trou', 32) + IN(tel ? 240 : 800, sol - 6, k.repeint, chat(1.2), 'rise'))
        + sc(k.retiens - 0.3, null,
          mot(W / 2, tel ? 96 : 106, k.retiens - 0.2, 'La règle', AM, 36)
          + etapes.map(([nb, m, sous, a, c], i) => { const [x, y] = tel ? [240, 220 + i * 160] : [180 + i * 300, 270]; const w = tel ? 400 : 264, h = tel ? 136 : 210;
            return IN(x, y, k.retiens + i * 0.15, ecran(w, h, '', GR) + T(tel ? -150 : 0, tel ? 20 : -34, nb, { s: 58, f: GR, w: 900 }), 'pop', { z: a - 0.2 }) + IN(x, y, a - 0.2, ecran(w, h, '', c) + T(tel ? -150 : 0, tel ? 20 : -34, nb, { s: 58, f: c, w: 900 }) + T(tel ? 40 : 0, tel ? -8 : 20, m, { s: 30, w: 900, max: tel ? 300 : w - 20 }) + T(tel ? 40 : 0, tel ? 26 : 56, tel ? sous.replace('|', ' ') : sous, { s: 20, f: c, max: tel ? 300 : w - 20 }), 'stamp'); }).join('')
          + IN(tel ? 430 : 890, sol - 4, k.claude, chat(0.8), 'rise')),
    };
  };

  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, t0, W, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 740;
    return {
      html: IN(W / 2, tel ? 110 : 112, t0 + 0.1, chip('Pour aller plus loin', AM, 34, { fond: INK }), 'pop')
        + items.map((x, i) => { const c = [AM, RG, CY][i], long = x.titre.length > (tel ? 30 : 60), y = (tel ? 240 : 208) + i * (tel ? 136 : 100); return IN(W / 2, y, t0 + 0.4 + i * 0.25, `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -58 : -44, w, tel ? 116 : 88, U('ecr'), `rx="16" stroke="${U('met')}" stroke-width="6"`)}${C(-w / 2 + 38, 0, 19, INK, `stroke="${c}" stroke-width="4"`)}${C(-w / 2 + 38, 0, 7, c)}${T(24, tel ? -26 : -10, x.quoi, { s: 20, f: c, w: 700, max: w - 100 })}${T(24, long ? 4 : tel ? 18 : 24, long ? coupe(x.titre) : x.titre, { s: tel ? 22 : 25, max: w - 100 })}</a>`, 'droite') + IN(W / 2, y, x.a, R(-w / 2 - 6, tel ? -64 : -50, w + 12, tel ? 128 : 100, 'none', `rx="20" stroke="${c}" stroke-width="4"`), 'fade', i < 2 ? { z: items[i + 1].a - 0.2 } : {}); }).join('')
        + IN(tel ? W / 2 : 905, SOL(tel) + (tel ? 20 : 40), t0 + 0.8, chat(tel ? 0.8 : 0.65), 'rise'),
    };
  };

  /* D'une baie à l'autre : la vue glisse dans l'allée. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * 160)} 0)`); avant.style.opacity = cl(1 - p * 2.2);
    cur.setAttribute('transform', `translate(${n((1 - e) * 160)} 0)`); cur.style.opacity = cl(p * 2.2 - 0.6);
  }

  FM.films.diagnostic = { defs, fond, plans, passage, dur: 0.8 };
})();
