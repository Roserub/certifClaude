/* « La famille de modèles Claude », film « tournée de nuit au pas de tir » : le ciel étoilé, la lune et la dalle du décor de la leçon,
   et la flotte de livraison aux couleurs des quatre lanceurs : chaque véhicule porte sa fusée (vélo Haiku, camionnette Sonnet, camion Opus, convoi Fable).
   La rue interdite, la plaque, la casse, les colis et la remorque sont des lieux et des objets de cette tournée. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko } = FM;
  const U = (id) => `url(#mdl-${id})`;
  const TE = '#6ff0ee', OR = '#ffb65c', RS = '#ff7cc4', VI = '#b99bff', JA = '#ffd76a', RG = '#ff4f6d', VE = '#7ee0a4', CR = '#fff3dc', IK = '#241040';
  const TIERS = { H: ['#b4fbf6', '#2fb3c2', '#0e5568', TE, 'Haiku'], S: ['#ffe0ae', '#e29443', '#7c421a', OR, 'Sonnet'], O: ['#ffb4da', '#d0449a', '#6c1857', RS, 'Opus'], F: ['#ded0ff', '#8c64e6', '#351f7a', VI, 'Fable'] };
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="mdl-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="mdl-h-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#070a22', '#131742', '#33235f', '#7a3f6c']) + lg('dalle', ['#5a5288', '#3a335f', '#151030']) + lg('acier', ['#6b6a96', '#fffdf6', '#9a9ac4', '#5a5888'], 1, 0) + lg('blanc', ['#fffdf6', '#cfcde4', '#8d7fae'])
    + lg('ecran', ['#241d55', '#0c0a26']) + lg('carton', ['#f0c58a', '#b9804a']) + lg('faisceau', ['#fff3d6', '#fff3d6']) + lg('lettre', ['#ffffff', '#e8ddf5'])
    + Object.entries(TIERS).map(([k, c]) => lg(k, [c[0], c[1], c[2]]) + lg('r' + k, [c[1], c[0], c[1], c[2]], 1, 0)).join('')
    + `<radialGradient id="mdl-lune" cx=".34" cy=".32" r=".75"><stop offset="0" stop-color="#fffaf0"/><stop offset=".65" stop-color="#d9d0f0"/><stop offset="1" stop-color="#8f86bd"/></radialGradient>`
    + halo('ja', '#ffd9a0', 0.55) + halo('te', TE, 0.45) + halo('rs', RS, 0.45) + halo('rg', RG, 0.6) + halo('vi', VI, 0.5) + halo('lu', '#cbbcff', 0.35);

  /* ---------- Le pas de tir ---------- */
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));
  /* La dalle : une seule plaque d'un bord à l'autre, à partir de y. */
  const dalle = (W, H, y) => R(-10, y, W + 20, H - y + 10, U('dalle')) + R(-10, y, W + 20, 4, '#a89fd8') + many(21, (i) => L(`M${W / 2 + (i - 10) * 70} ${y + 4}L${W / 2 + (i - 10) * 112} ${H + 10}`, '#181334', 2, 'opacity=".55"'));
  /* La bande jaune et noire des consoles. */
  const bande = (x, y, w, h = 12) => R(x, y, w, h, '#2a2450', ct(2)) + many(Math.floor(w / 30), (i) => F(`M${x + 6 + i * 30} ${y + 1}h14l-8 ${h - 2}h-14z`, '#eab14e'));
  /* Une route : bitume et tirets. */
  const route = (W, y, h = 40) => R(-10, y - h / 2, W + 20, h, '#1c1740', ct(2.5)) + L(`M0 ${y}H${W}`, '#cfc8f0', 3, 'stroke-dasharray="26 22" opacity=".7"');
  /* Une fusée couchée, le nez vers la droite, centrée. */
  function fusee(k, len, e) {
    const c = TIERS[k], x0 = -len / 2, x1 = len / 2 - e * 1.1;
    return F(`M${x0 + 6} ${-e / 2}L${x0 - e * 0.35} ${-e}H${x0 + e * 0.55}L${x0 + e * 0.9} ${-e / 2}Z`, c[1], ct(2.5)) + F(`M${x0 + 6} ${e / 2}L${x0 - e * 0.35} ${e}H${x0 + e * 0.55}L${x0 + e * 0.9} ${e / 2}Z`, c[2], ct(2.5))
      + R(x0, -e / 2, x1 - x0, e, U('blanc'), ct(2.5)) + R(x0 + e * 0.5, -e / 2, e * 0.28, e, U(k), ct(2)) + R(x1 - e * 0.8, -e / 2, e * 0.28, e, U(k), ct(2))
      + F(`M${x1} ${-e / 2}C${x1 + e * 0.7} ${-e / 2} ${x1 + e} ${-e * 0.2} ${x1 + e * 1.15} 0C${x1 + e} ${e * 0.2} ${x1 + e * 0.7} ${e / 2} ${x1} ${e / 2}Z`, U(k), ct(2.5))
      + C(x0 + (x1 - x0) * 0.6, 0, e * 0.22, '#7fe8ff', ct(2)) + C(x0 + (x1 - x0) * 0.6 - e * 0.07, -e * 0.07, e * 0.06, '#fff') + R(x0 + 8, -e * 0.36, len * 0.35, e * 0.1, '#fff', 'opacity=".8" rx="2"');
  }
  const roue = (x, y, r) => C(x, y, r, '#120e2a', ct(3)) + C(x, y, r * 0.55, U('acier'), ct(2)) + C(x, y, r * 0.16, O);
  const moteur = (corps, ph = 0) => AMB('bob', 1.4, 0.45, corps, ph);
  /* Les quatre véhicules, roues posées sur y = 0, tournés vers la droite. */
  function velo() {
    const r = (x) => C(x, -26, 26, 'none', 'stroke="#120e2a" stroke-width="8"') + C(x, -26, 20, 'none', 'stroke="#cfc8f0" stroke-width="2"') + G(x, -26, AMB('spin', 90, 1, L('M-20 0H20M0-20V20M-14-14L14 14M-14 14L14-14', '#8d89bd', 1.6))) + C(x, -26, 4, '#cfc8f0');
    return EL(0, 2, 70, 7, '#04030f', 'opacity=".55"') + r(-40) + r(40) + L('M-40-26L-8-26L-22-62L-40-26M-8-26L22-62H-22M40-26L22-62L18-82H30M-22-62L-26-70H-34', O, 10) + L('M-40-26L-8-26L-22-62L-40-26M-8-26L22-62H-22M40-26L22-62L18-82H30M-22-62L-26-70H-34', TIERS.H[1], 5)
      + moteur(G(-18, -86, fusee('H', 70, 20)) + R(-40, -74, 44, 8, '#3a335f', ct(2))) + C(44, -62, 6, CR) + lueur(54, -62, 24, 16, 'ja');
  }
  function camionnette() {
    return EL(0, 2, 106, 9, '#04030f', 'opacity=".55"') + moteur(F('M-96-18V-82q0-10 10-10H42q8 0 14 7l24 32 14 5q6 2 6 9V-18Z', U('S'), ct(3)) + F('M44-80l22 30H30V-80Z', '#a9e8ff', ct(2.5)) + L('M-2-90V-20', IK, 2, 'opacity=".5"') + R(-84, -76, 70, 30, CR, `rx="6" ${ct(2)}`) + G(-49, -61, fusee('S', 52, 13)) + G(-22, -104, fusee('S', 104, 22)) + L('M-56-92v6M16-92v6', O, 6) + R(90, -36, 10, 12, CR, ct(2)))
      + lueur(108, -30, 34, 20, 'ja') + roue(-58, -18, 19) + roue(58, -18, 19);
  }
  function camion() {
    return EL(0, 2, 136, 10, '#04030f', 'opacity=".55"') + moteur(R(-128, -46, 178, 20, '#3a335f', ct(3)) + G(-40, -76, fusee('O', 164, 42)) + R(-100, -58, 12, 16, '#6b64a0', ct(2)) + R(8, -58, 12, 16, '#6b64a0', ct(2))
      + F('M54-24V-108q0-8 8-8h38q8 0 12 8l16 32v52Z', U('O'), ct(3)) + F('M66-104h32l14 28H66Z', '#a9e8ff', ct(2.5)) + R(122, -48, 10, 14, CR, ct(2)) + C(86, -122, 6, OR, ct(2)))
      + lueur(140, -42, 38, 24, 'ja') + roue(-102, -20, 21) + roue(-52, -20, 21) + roue(92, -20, 21);
  }
  function convoi() {
    return EL(0, 2, 196, 11, '#04030f', 'opacity=".55"') + moteur(R(-188, -44, 296, 18, '#3a335f', ct(3)) + bande(-186, -40, 292, 10) + G(-46, -88, fusee('F', 262, 60)) + R(-150, -62, 14, 20, '#6b64a0', ct(2)) + R(48, -62, 14, 20, '#6b64a0', ct(2))
      + F('M112-24V-118q0-8 8-8h42q8 0 12 8l18 36v58Z', U('F'), ct(3)) + F('M124-114h36l16 32h-52Z', '#a9e8ff', ct(2.5)) + R(184, -48, 10, 14, CR, ct(2))
      + AMB('flick', 0.9, 0.7, C(146, -134, 20, U('h-ja'))) + C(146, -132, 7, JA, ct(2)))
      + lueur(200, -42, 40, 24, 'ja') + roue(-164, -20, 20) + roue(-116, -20, 20) + roue(-68, -20, 20) + roue(40, -20, 20) + roue(88, -20, 20) + roue(152, -20, 20);
  }
  const VEH = { H: velo, S: camionnette, O: camion, F: convoi };
  /* Une petite plaque de nom, comme sous les lanceurs. */
  const enseigne = (txt, c, s = 21, w) => { const l = w || txt.length * s * 0.6 + 26; return R(-l / 2, -s * 0.9, l, s * 1.65, '#140f2c', `rx="6" stroke="${c}" stroke-width="3"`) + T(0, s * 0.28, txt, { s, w: 800, f: c, max: l - 12 }); };
  /* Un panneau de console : fond de nuit, liseré. */
  const panneau = (w, h, c, o = {}) => R(-w / 2, -h / 2, w, h, U('ecran'), `rx="${o.rx ?? 16}" stroke="${c}" stroke-width="4"`) + R(-w / 2, -h / 2, w, h, 'none', `rx="${o.rx ?? 16}" stroke="${c}" stroke-width="14" opacity=".13"`);
  /* Un terme officiel, en grand. */
  const terme = (mot, sous, c, w) => panneau(w, 100, c) + bande(-w / 2 + 14, -60, w - 28, 10) + T(0, 2, mot, { s: 42, f: c, w: 900, max: w - 24 }) + T(0, 34, sous, { s: 19, w: 600, max: w - 20 });
  /* Une feuille de papier. */
  const feuille = (w, h, c = CR) => F(`M${-w / 2} ${-h / 2}H${w / 2 - 18}L${w / 2} ${-h / 2 + 18}V${h / 2}H${-w / 2}Z`, c, ct(3)) + F(`M${w / 2 - 18} ${-h / 2}v18h18z`, '#d9c9b0', ct(2));
  const enveloppe = (s = 1, c = U('lettre')) => K(0, 0, s, R(-26, -17, 52, 34, c, `rx="4" ${ct(3)}`) + L('M-24-15L0 3 24-15', O, 2.5));
  const colis = (s, c = U('carton')) => R(-s / 2, -s / 2, s, s, c, `rx="3" ${ct(2.5)}`) + R(-s * 0.1, -s / 2, s * 0.2, s, '#8a5a30', 'opacity=".55"');
  const calendrier = (w, gros, petit, c) => R(-w / 2, -48, w, 100, CR, `rx="10" ${ct(3)}`) + R(-w / 2, -48, w, 26, c, `rx="10" ${ct(3)}`) + L(`M${-w / 4} -56v16M${w / 4} -56v16`, '#cfc8f0', 7) + T(0, 18, gros, { s: 36, f: IK, w: 900, max: w - 12 }) + T(0, 43, petit, { s: 19, f: IK, max: w - 10 });
  const tampon = (txt, c = RG, s = 32, rot = -8) => { const l = txt.length * s * 0.6 + 30; return `<g transform="rotate(${rot})">${R(-l / 2, -s * 0.9, l, s * 1.7, '#2a0a22', `rx="8" stroke="${c}" stroke-width="5"`)}${T(0, s * 0.3, txt, { s, f: c, w: 900 })}</g>`; };

  /* ---------- Le décor permanent : ciel, étoiles, lune, crêtes, lanceurs au loin ---------- */
  const fond = ({ W, H, tel }) => {
    const h = des(41);
    const etoiles = many(tel ? 80 : 120, (i) => { const c = C(h() * W, h() * H * 0.72, 0.6 + h() * 1.4, '#fff', `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`); return i % 9 ? c : AMB('flick', 0.8, 2 + h() * 3, c, h()); });
    const y = H * 0.74;
    const crete = (b, a, c, o) => { let d = `M0 ${H}V${b}`; for (let x = 0; x <= W + 60; x += 60) d += `L${x} ${n(b - h() * a)}`; return F(d + `V${H}Z`, c, `opacity="${o}"`); };
    const loin = (x, s, k) => G(x, y - 6, K(0, 0, s, R(-9, -120, 18, 112, '#8d7fae') + F('M-9-120Q-9-150 0-164Q9-150 9-120Z', TIERS[k][1]) + F('M-9-40L-20-6H-9ZM9-40L20-6H9Z', TIERS[k][2]) + R(16, -170, 3, 166, '#57538a') + R(28, -170, 3, 166, '#57538a') + L('M17-170l12 24-12 24 12 24-12 24 12 24-12 24 12 24', '#57538a', 2)) + AMB('flick', 1, 2.4, C(22 * s, -172 * s, 3, '#ff8ea0'), s));
    return { html: R(-10, -10, W + 20, H + 20, U('ciel')) + etoiles + lueur(W * 0.88, tel ? 96 : 112, 120, 110, 'lu') + C(W * 0.88, tel ? 96 : 112, tel ? 30 : 38, U('lune')) + [[-10, -8, 7], [9, 9, 9], [-9, 14, 4]].map(([a, b, r]) => C(W * 0.88 + a, (tel ? 96 : 112) + b, r, '#9a91c6', 'opacity=".4"')).join('')
      + lueur(W / 2, y, W * 0.7, 70, 'rs') + crete(y - 20, 40, '#43346f', 0.75) + loin(W * 0.05, 0.5, 'H') + loin(W * 0.12, 0.66, 'S') + loin(W * 0.86, 0.9, 'O') + loin(W * 0.94, 1.1, 'F') + crete(y + 6, 16, '#261c4a', 1) + dalle(W, H, y + 10) };
  };

  /* Un personnage avec son nom. */
  const qui = (x, y, h, a, q, nom, o = {}) => IN(x, y, a, perso(q, h) + (nom ? G(0, 2, plaque(nom, '', 19)) : ''), 'rise', o);
  const plans = {};

  /* 1. Vingt mille messages, trois cases, un convoi pour les ranger, la facture. */
  plans['La facture'] = ({ k, W, H, tel }) => {
    const tapisY = tel ? 178 : 176, bx = tel ? [80, 240, 400] : [278, 440, 602], by = tel ? 338 : 328, bw = tel ? 156 : 152;
    const bacs = [['Réservation', TE, k.resa], ['Fromage', JA, k.fromage], ['Remboursement', RS, k.remb]];
    const bac = ([nom, c], i) => F(`M${-bw / 2} -78H${bw / 2}L${bw / 2 - 12} 0H${-bw / 2 + 12}Z`, U('ecran'), `stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + R(-bw / 2 - 3, -86, bw + 6, 12, c, `rx="5" ${ct(2.5)}`) + T(0, -30, nom, { s: 19, f: c, max: bw - 8 });
    const tx0 = tel ? -20 : 150, tx1 = tel ? 500 : 670;
    const tapis = R(tx0, tapisY, tx1 - tx0, 18, '#2a2450', `rx="9" ${ct(3)}`) + L(`M${tx0 + 10} ${tapisY + 9}H${tx1 - 10}`, '#6b64a0', 4, 'stroke-dasharray="8 16" data-amb="dash" data-m="46" data-p="1" data-ph="0"');
    const lettres = many(9, (i) => `<g data-id="l${i}" opacity="0">${enveloppe(0.8, i % 3 === 0 ? U('H') : i % 3 === 1 ? U('S') : U('O'))}</g>`);
    const facture = (() => { const w = tel ? 300 : 260; let d = `M${-w / 2} -108H${w / 2}V104`; for (let x = w / 2; x > -w / 2; x -= w / 10) d += `l${-w / 20} 14l${-w / 20} -14`; return F(d + 'Z', CR, ct(3.5)) + T(0, -72, 'Trier les messages', { s: 23, f: IK, w: 900 }) + L(`M${-w / 2 + 16} -56H${w / 2 - 16}`, '#b09a80', 2, 'stroke-dasharray="7 6"') + T(0, -26, '20 000 messages par jour', { s: 19, f: IK, w: 600, max: w - 20 }) + T(0, 2, 'Modèle : Fable', { s: 21, f: '#5a2fae' }) + `<g data-fx="stamp" data-a="${k.mille}">${T(0, 62, '1 120 $', { s: 50, f: '#a3164a', w: 900 })}</g>` + T(0, 94, 'la semaine', { s: 19, f: '#6a2c5a' }); })();
    const vx = tel ? 232 : 420, vy = tel ? 536 : 500;
    return {
      html: dalle(W, H, tel ? 342 : 332) + bande(0, tel ? 342 : 332, W)
        + IN(W / 2 - (tel ? 0 : 20), tel ? 100 : 100, k.messages, chip(tel ? '20 000 messages par jour' : '20 000 messages par jour au Raclette Palace', JA, tel ? 21 : 23), 'stamp', { z: k.facture - 0.3 })
        + `<g data-fx="fade" data-a="0" ${tel ? `data-z="${k.facture - 0.3}"` : ''}>${tapis}${lettres}${bacs.map((b, i) => IN(bx[i], by, [k.cases, k.cases + 0.25, k.cases + 0.5][i], bac(b, i), 'drop')).join('')}${bacs.map((b, i) => IN(bx[i], by - 108, b[2], ok(16), 'stamp', { z: b[2] + 1.6 })).join('')}</g>`
        + route(W, vy - 6, 36) + IN(vx, vy, k.tranquille, K(0, 0, tel ? 0.78 : 0.9, convoi()), 'gauche', { d: 1.6 })
        + IN(vx - (tel ? 20 : 40), vy - (tel ? 132 : 152), k.fable, enseigne('Fable, le plus puissant', VI, tel ? 20 : 22), 'stamp', { z: k.facture - 0.3 })
        + qui(tel ? 66 : 92, tel ? 700 : 508, tel ? 140 : 190, 1, 'albert', 'Albert')
        + qui(tel ? 414 : 872, tel ? 700 : 508, tel ? 140 : 180, k.semaine, 'leon', 'Léon')
        + IN(tel ? 240 : 814, tel ? 240 : 174, k.facture, facture, 'drop')
        + IN(tel ? 400 : 856, tel ? 546 : 366, k.mille - 0.2, bulle('Pour 3 cases ?!', RG, 'd', 20), 'pop', { z: k.meilleur - 0.4 })
        + IN(tel ? 86 : 120, tel ? 550 : 318, k.meilleur - 0.2, bulle('J’ai pris|le meilleur.', TE, 'g', 20), 'pop'),
      tick(t, $) {
        for (let i = 0; i < 9; i++) {
          const g = $('l' + i); if (!g) continue; const j = i % 3, cycle = 2.7, p = (((t - i * 0.3) % cycle) + cycle) % cycle / cycle;
          const a = cl(p / 0.6), b = cl((p - 0.6) / 0.4), x = lerp(tx0 + 10, bx[j], a), y = tapisY - 14 + b * b * (by - 82 - tapisY);
          g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(b * (j - 1) * 40)})`); g.style.opacity = t > k.messages && b < 0.9 ? 1 : 0;
        }
      },
    };
  };

  /* 2. Le semi-remorque, puis la flotte rangée par taille, puis le vélo qui fait le travail. */
  plans['Un semi-remorque pour une lettre'] = ({ k, W, H, tel }) => {
    const sy = tel ? 470 : 400;
    const semi = R(-210, -170, 300, 124, U('blanc'), `rx="12" ${ct(4)}`) + L('M-180-166v116M-140-166v116M-100-166v116M-60-166v116M-20-166v116M20-166v116M60-166v116', '#8d7fae', 2, 'opacity=".45"') + R(-210, -52, 330, 16, '#3a335f', ct(3))
      + lueur(-60, -108, 66, 50, 'ja') + G(-60, -108, enveloppe(0.9))
      + F('M106-40V-150q0-8 8-8h44q8 0 12 8l22 40v70Z', U('O'), ct(3.5)) + F('M118-144h38l18 34h-56Z', '#a9e8ff', ct(2.5)) + roue(-172, -22, 23) + roue(-122, -22, 23) + roue(60, -22, 23) + roue(150, -22, 23);
    const pompe = R(-56, -78, 112, 150, U('ecran'), `rx="14" stroke="${RG}" stroke-width="4"`) + T(0, -46, 'Gasoil', { s: 22, f: RG }) + R(-42, -30, 84, 46, '#04120a', `rx="6" ${ct(2)}`) + T(0, 3, '0 $', { s: 30, f: VE }).replace('<text', '<text data-id="pompe"') + L('M56-20q36 0 30 44t-24 34', '#cfc8f0', 7);
    const boite = R(-6, -66, 12, 66, '#6b64a0', ct(2.5)) + R(-34, -108, 68, 46, U('H'), `rx="22" ${ct(3)}`) + R(-20, -92, 40, 6, IK);
    /* La flotte : quatre places sur PC, quatre rangs sur téléphone. */
    const V = [['H', k.haiku, 'très rapide,|presque rien à payer', '× 1'], ['S', k.sonnet, 'les tâches|bien cadrées', '× 20'], ['O', k.opus, 'le travail long|et difficile', '× 40'], ['F', k.fable, 'ce que les autres|ne portent pas', '× 80']];
    const pos = (i) => (tel ? [120, [288, 392, 502, 620][i]] : [[92, 268, 490, 770][i], 396]);
    const ech = tel ? [0.72, 0.68, 0.6, 0.46] : [1, 0.92, 0.94, 0.9];
    const flotte = (tel ? many(4, (i) => R(8, pos(i)[1] - 2, 464, 5, '#a89fd8', 'opacity=".55"')) : dalle(W, H, 392) + bande(0, 400, W))
      + V.map(([c, a, txt, prix], i) => { const [x, y] = pos(i), col = TIERS[c][3]; return IN(x, y, a, K(0, 0, ech[i], VEH[c]()), 'gauche', { d: 0.8 })
        + (tel ? IN(352, y - 76, a, enseigne(TIERS[c][4], col, 22, 110) + T(0, 36, txt, { s: 19, w: 650, max: 228 }), 'droite') + IN(440, y - 76, k.tier + i * 0.18, T(0, 8, prix, { s: 24, f: JA, w: 900 }), 'stamp')
          : IN(x, 440, a, enseigne(TIERS[c][4], col, 23, 130), 'rise') + IN(x, 476, a, T(0, 0, txt, { s: 19, w: 650, max: i === 3 ? 260 : 190 }), 'rise') + IN(x, [270, 252, 232, 216][i], k.tier + i * 0.2, chip(prix, JA, 28), 'stamp')); }).join('');
    const recu = (nom, c, total) => F('M-105-100H105V86l-15 12-15-12-15 12-15-12-15 12-15-12-15 12-15-12-15 12-15-12-15 12-15-12-15 12-15-12Z', CR, ct(3.5)) + R(-105, -100, 210, 40, U(c), ct(3)) + T(0, -72, nom, { s: 23, f: '#14082a', w: 900 }) + T(0, -30, '140 000 messages', { s: 19, f: IK, w: 600 }) + T(0, 30, total, { s: 48, f: '#5a1458', w: 900, max: 190 }) + T(0, 64, 'la semaine', { s: 19, f: '#6a2c5a' });
    const vy = tel ? 600 : 482;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.flotte - 0.2}">${dalle(W, H, sy - 10)}${route(W, sy, 44)}`
        + IN(tel ? 210 : 360, sy, k.lettre - 0.4, K(0, 0, tel ? 0.86 : 1.12, semi), 'gauche', { d: 1.4 })
        + IN(tel ? 120 : 780, tel ? 600 : 250, k.gasoil, pompe, 'pop')
        + `<g data-id="bike">${K(0, 0, tel ? 0.9 : 1, velo())}</g>`
        + IN(tel ? 400 : 890, tel ? sy + 8 : sy + 8, k.velo, boite, 'leve')
        + IN(W / 2, tel ? 112 : 110, k.velo + 0.3, chip(tel ? 'Le vélo serait arrivé avant' : 'Un vélo serait arrivé avant toi', TE, 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.flotte - 0.2}" data-z="${k.trier - 0.2}">${flotte}`
        + IN(W / 2, tel ? 112 : 108, k.flotte, chip('La flotte Claude', JA, 28), 'pop', { z: k.tier - 0.2 })
        + IN(W / 2, tel ? 122 : 116, k.tier, terme('Tier', 'un compromis : capacité, vitesse, prix', JA, tel ? 420 : 470), 'stamp')
        + IN(W / 2, tel ? 690 : 522, k.tier + 0.9, T(0, 0, tel ? 'Prix du même texte, déc. 2026, prompts courts' : 'Prix du même texte, décembre 2026, prompts courts', { s: 19, f: '#e6dcff', max: W - 30 }), 'fade') + '</g>'
        + `<g data-fx="fade" data-a="${k.trier - 0.2}">${dalle(W, H, vy - 10)}${route(W, vy, 44)}`
        + IN(W / 2, tel ? 108 : 100, k.trier, chip(tel ? 'Trier des messages :|c’est une lettre' : 'Trier des messages, c’est une lettre', TE, 25), 'pop', { z: k.prend - 0.2 })
        + IN(W / 2, tel ? 108 : 100, k.prend, chip('Albert prend le vélo', TE, 28), 'stamp')
        + many(8, (i) => `<g data-id="e${i}" opacity="0">${enveloppe(tel ? 0.75 : 0.85)}</g>`)
        + `<g data-id="v2">${K(0, 0, tel ? 1.1 : 1.25, velo())}</g>`
        + IN(tel ? 124 : 270, tel ? 290 : 262, k.trier + 0.8, recu('Avec Fable', 'F', '1 120 $'), 'drop')
        + IN(tel ? 356 : 690, tel ? 290 : 262, k.quatorze - 0.3, recu('Avec Haiku', 'H', '14 $'), 'drop')
        + IN(tel ? 124 : 270, tel ? 246 : 222, k.quatorze + 0.3, ko(26), 'stamp', { z: 1e4 })
        + IN(W / 2, tel ? 690 : 524, k.quatorze + 0.5, chip(tel ? 'Exemple : 500 tokens lus,|100 écrits par message' : 'Exemple : 500 tokens lus et 100 écrits par message', VI, 19), 'rise') + '</g>',
      tick(t, $) {
        const p = $('pompe'); if (p) p.textContent = `${Math.round(pr(t, k.gasoil, 3, E.lin) * 98)} $`;
        const b = $('bike'); if (b) { const q = pr(t, k.velo - 0.7, 1.5, E.io); b.setAttribute('transform', `translate(${n(lerp(-90, tel ? 300 : 800, q))} ${sy + (tel ? 44 : 40)})`); b.style.opacity = t > k.velo - 0.7 ? 1 : 0; }
        const v = $('v2'); if (v) { const q = ((t - k.trier) / 3.2) % 1; v.setAttribute('transform', `translate(${n(lerp(-100, W + 100, q < 0 ? 0 : q))} ${vy + 16})`); }
        for (let i = 0; i < 8; i++) { const e = $('e' + i); if (!e) continue; const q = (((t * 0.35 + i / 8) % 1) + 1) % 1; e.setAttribute('transform', `translate(${n(lerp(-40, W + 40, q))} ${n((tel ? 480 : 420) + Math.sin(i * 2 + q * 8) * 14)}) rotate(${n(Math.sin(t * 2 + i) * 10)})`); e.style.opacity = t > k.trier ? 1 : 0; }
      },
    };
  };

  /* 3. Le deuxième chantier : partir d'Opus, monter l'effort, puis seulement Fable. */
  plans['Par où commencer'] = ({ k, W, H, tel }) => {
    const sy = tel ? 600 : 470;
    const taches = [['Répondre aux clients', TE, k.chantier + 1.2], ['Vérifier la réservation', JA, k.resa], ['Préparer l’échange', RS, k.echange]];
    const paquet = (txt, c, i) => panneau(tel ? 340 : 300, 58, c) + T(16, 8, txt, { s: 22, max: tel ? 270 : 232 }) + G(-(tel ? 142 : 124), 0, colis(34));
    const pente = F(`M-10 ${sy}L${W + 10} ${sy - (tel ? 150 : 170)}V${H + 10}H-10Z`, U('dalle'), ct(3)) + L(`M-10 ${sy}L${W + 10} ${sy - (tel ? 150 : 170)}`, '#a89fd8', 5);
    const drapeau = R(-4, -150, 8, 150, U('acier'), ct(2)) + AMB('sway', 2, 2, F('M4-150h150l-16 22 16 22H4z', U('O'), ct(3)) + T(72, -121, 'On part d’ici', { s: 19, f: '#14082a', w: 900, max: 128 }));
    const tests = (() => { const w = tel ? 380 : 340; return panneau(w, 190, CR) + T(0, -60, 'De vraies demandes', { s: 23, f: CR }) + many(10, (i) => { const x = -w / 2 + 48 + (i % 5) * ((w - 96) / 4), y = -14 + Math.floor(i / 5) * 58; return R(x - 24, y - 22, 48, 44, '#140f2c', 'rx="8" stroke="#57538a" stroke-width="2"') + IN(x, y, k.comptes - 0.6 + i * 0.22, [2, 6, 8].includes(i) ? ko(15) : ok(15), 'stamp'); }); })();
    const crans = ['low', 'medium', 'high', 'xhigh', 'max'];
    const manette = (() => { const w = tel ? 440 : 470, e = (w - 30) / 5; return panneau(w, 216, RS) + T(0, -76, 'L’effort d’Opus', { s: 25, f: RS }) + crans.map((c, i) => { const x = -w / 2 + 15 + e * i + e / 2, h = 24 + i * 20; return R(x - e / 2 + 6, 60 - h, e - 12, h, '#2a2450', `rx="6" ${ct(2.5)}`) + `<g data-id="cr${i}" opacity="0">${R(x - e / 2 + 6, 60 - h, e - 12, h, U('O'), `rx="6" ${ct(2.5)}`)}</g>` + T(x, 90, c, { s: 21, max: e - 6 }); }).join(''); })();
    const bulleR = EL(0, 0, 74, 44, CR, ct(3.5)) + C(-58, 44, 12, CR, ct(3)) + C(-78, 62, 7, CR, ct(2.5)) + T(0, 8, 'réflexion', { s: 22, f: IK });
    const tx = tel ? 120 : 210, ty = tel ? 668 : 496;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.opus - 0.6}">${pente}`
        + IN(W / 2, tel ? 106 : 104, k.chantier, chip('Deuxième chantier : un agent', JA, 24), 'stamp', { z: k.velo - 0.3 })
        + taches.map(([txt, c, a], i) => IN(tel ? 240 : 270 + i * 40, (tel ? 180 : 180) + i * (tel ? 70 : 68), a, paquet(txt, c, i), 'gauche', { z: k.velo - 0.4 + i * 0.05 })).join('')
        + qui(tel ? 400 : 770, tel ? 486 : 340, tel ? 130 : 170, k.chantier + 0.4, 'robot', '', {})
        + `<g data-id="grimpe">${G(0, 0, K(0, 0, tel ? 1 : 1.2, velo()))}</g>`
        + IN(W / 2, tel ? 120 : 116, k.velo, chip(tel ? 'Là, le vélo risque|de ne pas suffire' : 'Là, le vélo risque de ne pas suffire', RG, 26), 'stamp', { z: k.commencer - 0.2 })
        + IN(W / 2, tel ? 300 : 200, k.commencer, neon(0, 0, tel ? 'Par où|commencer ?' : 'Par où commencer ?', tel ? 56 : 60, JA), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.opus - 0.6}" data-z="${k.fond - 0.2}">${dalle(W, H, ty - 10)}${route(W, ty - 8, 36)}`
        + IN(tx, ty, k.opus - 0.4, K(0, 0, tel ? 0.72 : 1, camion()), 'gauche', { d: 1 })
        + IN(tel ? 240 : 380, ty - (tel ? 2 : 4), k.opus + 0.4, drapeau, 'leve', { z: k.echoue - 0.2 })
        + IN(tx + (tel ? 10 : 0), ty - (tel ? 108 : 154), k.opus, enseigne('Opus', RS, 24), 'stamp')
        + IN(tel ? 240 : 680, tel ? 190 : 190, k.defaut, chip('Réglages par défaut', VE, 23), 'pop', { z: k.essaie - 0.2 })
        + IN(tel ? 240 : 680, tel ? 120 : 112, k.opus, chip(tel ? 'La documentation conseille|le camion, Opus' : 'Dans le doute : le camion, Opus', RS, 23), 'pop', { z: k.essaie - 0.2 })
        + IN(tel ? 240 : 730, tel ? 260 : 210, k.essaie, tests, 'drop', { z: k.echoue - 0.2 })
        + IN(tel ? 240 : 710, tel ? 196 : 200, k.echoue, manette, 'rise')
        + IN(tel ? 240 : 710, 372, k.effort, chip('Plus d’effort avant de|changer de véhicule', JA, 22), 'stamp', { z: k.paie - 0.2 })
        + IN(tel ? 330 : 420, tel ? 448 : 150, k.reflechit, AMB('bob', 5, 2.4, bulleR), 'pop')
        + many(5, (i) => `<g data-id="p${i}" opacity="0">${C(0, 0, 15, '#ffc83d', ct(2.5))}${T(0, 7, '$', { s: 20, f: '#7a4a08', w: 900 })}</g>`)
        + IN(tel ? 240 : 720, tel ? 360 : 360, k.paie, chip('La réflexion se paie', RG, 26), 'stamp', { z: k.cache - 0.2 })
        + IN(tel ? 240 : 720, tel ? 360 : 360, k.cache, chip('Même quand tu ne la vois pas', RG, 23), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.fond - 0.2}">${dalle(W, H, tel ? 520 : 420)}${route(W, tel ? 540 : 440, 36)}${route(W, tel ? 660 : 510, 36)}`
        + IN(tel ? 190 : 250, tel ? 545 : 445, k.fond - 0.2, K(0, 0, tel ? 0.7 : 0.9, camion()), 'fade') + IN(tel ? 394 : 450, tel ? 545 : 445, k.fond + 0.4, ko(26), 'stamp')
        + IN(tel ? 240 : 570, tel ? 668 : 515, k.fable - 0.9, K(0, 0, tel ? 0.74 : 0.9, convoi()), 'gauche', { d: 1.1 })
        + IN(tel ? 240 : 250, tel ? 250 : 230, k.fond, panneau(tel ? 400 : 370, 130, RS) + T(0, -18, 'Opus, effort au max :', { s: 25, f: RS }) + T(0, 28, 'il échoue toujours', { s: 25 }), 'pop')
        + IN(tel ? 240 : 730, tel ? 400 : 230, k.fable, panneau(tel ? 400 : 370, 130, VI) + T(0, -18, 'Là, passe à Fable', { s: 30, f: VI, w: 900 }) + T(0, 28, 'avec une preuve', { s: 25, f: JA }), 'stamp') + '</g>',
      tick(t, $) {
        const g = $('grimpe'); if (g) { const monte = pr(t, k.velo - 2.2, 2.2, E.out), glisse = pr(t, k.velo + 0.6, 1.4, E.io), q = monte * 0.56 - glisse * 0.3 + Math.sin(t * 7) * 0.006 * monte; g.setAttribute('transform', `translate(${n(lerp(-60, W, q))} ${n(sy - (tel ? 150 : 170) * cl((lerp(-60, W, q) + 10) / (W + 20)) - 2)}) rotate(${tel ? -17 : -10})`); g.style.opacity = t > k.velo - 2.2 ? 1 : 0; }
        const niv = t >= k.fond - 0.4 ? 4 : t >= k.reflechit ? 3 : t >= k.effort ? 2 : t >= k.echoue + 0.4 ? 1 : -1;
        for (let i = 0; i < 5; i++) { const c = $('cr' + i); if (c) c.style.opacity = i <= niv ? 1 : 0; }
        for (let i = 0; i < 5; i++) { const p = $('p' + i); if (!p) continue; const q = (((t - k.paie) * 0.7 + i / 5) % 1 + 1) % 1; p.setAttribute('transform', `translate(${n((tel ? 330 : 420) + q * (tel ? 100 : 40) + Math.sin(i) * 10)} ${n((tel ? 500 : 205) + q * (tel ? 60 : 130))})`); p.style.opacity = t > k.paie && q < 0.9 ? 1 - q * 0.5 : 0; }
      },
    };
  };

  /* 4. La vieille carte : la route s'arrête à la date de coupure. */
  plans['La vieille carte'] = ({ k, W, H, tel }) => {
    const reponse = (nom, txt, c, w, s = 24) => panneau(w, 116, c) + enseigne(nom, c, 20).replace(/^/, '<g transform="translate(0 -60)">') + '</g>' + T(0, txt.includes('|') ? -2 : 14, txt, { s, max: w - 24 });
    const cx = tel ? 240 : 480, cy = tel ? 190 : 196;
    /* La carte dépliée : trois volets, la route, puis le brouillard. */
    const mw = tel ? 452 : 820, mh = tel ? 300 : 260, mx = W / 2, my = tel ? 350 : 310;
    const xj = tel ? -46 : -40, xo = tel ? 70 : 150;
    const volets = many(4, (i) => R(-mw / 2 + i * mw / 4, -mh / 2 + (i % 2) * 8, mw / 4, mh, i % 2 ? '#e9dcc0' : '#f8eed8', ct(3))) + L(`M${-mw / 2 + 20} 60C${-mw / 4} -20 ${-mw / 8} 90 ${xj} 30S${xo - 40} -10 ${xo} 20`, '#3a335f', 22) + L(`M${-mw / 2 + 20} 60C${-mw / 4} -20 ${-mw / 8} 90 ${xj} 30S${xo - 40} -10 ${xo} 20`, CR, 3, 'stroke-dasharray="12 10"')
      + many(7, (i) => G(-mw / 2 + 40 + i * mw / 9, i % 2 ? -50 : 94, F('M0-16L12 6H-12Z', '#7fae7f', ct(2))));
    const brouillard = many(9, (i) => AMB('drift', 10, 40, EL(xo + 70 + (i % 3) * (tel ? 40 : 80), -80 + Math.floor(i / 3) * 74, tel ? 60 : 96, 44, '#8a80bc', 'opacity=".8"'), i * 0.13));
    const borne = (k_, date, dx, y) => R(-3, -64, 6, 64, '#6b64a0', ct(2)) + G(0, -88, panneau(date.length * 13 + 40, 62, TIERS[k_][1], { rx: 10 }) + T(0, -5, TIERS[k_][4], { s: 19, f: TIERS[k_][3] }) + T(0, 22, date, { s: 22 })) + C(0, 0, 10, TIERS[k_][3], ct(3));
    const fiche = (titre, prix, c) => feuille(230, 130) + R(-115, -65, 212, 30, c) + T(-9, -43, titre, { s: 19, f: '#14082a', w: 900, max: 196 }) + T(0, 0, 'Suite Reblochon', { s: 21, f: IK }) + T(0, 44, prix, { s: 38, f: IK, w: 900 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.camion - 0.1}">${dalle(W, H, tel ? 520 : 400)}${bande(0, tel ? 520 : 400, W)}`
        + IN(cx, cy, k.tourne, reponse('Opus', 'La suite est à 890 €.', RS, tel ? 400 : 400), 'pop', { z: k.annonce - 0.2 })
        + IN(cx, cy, k.annonce, reponse('Fable', 'Avec grand plaisir :|la superbe suite est à 890 €.', VI, tel ? 420 : 430), 'stamp')
        + IN(cx, cy + (tel ? 86 : 90), k.ancien, chip('Ancien prix !', RG, 24), 'stamp', { z: k.souci - 0.2 })
        + IN(cx + (tel ? 180 : 210), cy + 46, k.joli, ko(28), 'stamp')
        + IN(cx, tel ? 640 : 500, k.souci, K(0, 0, tel ? 0.62 : 0.82, camion()), 'fade', { z: k.souci + 1.5 })
        + IN(cx, tel ? 640 : 500, k.souci + 1.5, K(0, 0, tel ? 0.6 : 0.8, convoi()), 'droite')
        + qui(tel ? 70 : 132, tel ? 690 : 504, tel ? 170 : 215, k.appelle, 'virginie', 'Virginie')
        + qui(tel ? 412 : 828, tel ? 690 : 504, tel ? 160 : 205, k.appelle + 0.5, 'albert', 'Albert')
        + IN(tel ? 70 : 150, tel ? 494 : 270, k.ancien - 0.2, bulle(tel ? 'Nouveau tarif|depuis vendredi !' : 'Nouveau tarif|depuis vendredi !', RS, 'g', 20), 'pop', { z: k.souci - 0.2 })
        + IN(tel ? 420 : 810, tel ? 504 : 280, k.souci, bulle('Je passe au|modèle au-dessus.', TE, 'd', 20), 'pop', { z: k.annonce }) + '</g>'
        + `<g data-fx="fade" data-a="${k.camion - 0.1}" data-z="${k.fiche - 0.2}">${IN(mx, my, k.camion, volets, 'etire', { d: 0.9 })}`
        + IN(mx, my, k.coupure - 0.2, brouillard + T(xo + (tel ? 110 : 140), 12, '?', { s: 64, f: '#2a1a55', w: 900 }), 'fade', { d: 1.2 })
        + IN(mx + xj, my + 30, k.juin - 0.5, borne('F', 'juin 2026'), 'drop')
        + IN(mx + xo, my + 20, k.octobre - 0.4, borne('S', 'octobre 2026'), 'drop')
        + IN(W / 2, tel ? 120 : 116, k.camion, chip(tel ? 'Changer de camion ne met|pas la carte à jour' : 'Changer de camion ne met pas la carte à jour', RG, 23), 'stamp', { z: k.coupure - 0.2 })
        + IN(W / 2, tel ? 128 : 124, k.coupure, terme('Date de coupure', 'après ce jour, le modèle ignore la suite', TE, tel ? 420 : 500), 'stamp')
        + IN(tel ? 240 : 790, tel ? 556 : 480, k.prix, K(0, 0, 1, F('M-96-30H70L100 0 70 30H-96Z', JA, ct(3.5)) + C(76, 0, 6, IK) + T(-14, 8, 'Tes prix', { s: 24, f: IK, w: 900 })), 'rise')
        + IN(W / 2 - (tel ? 0 : 140), tel ? 620 : 482, k.prix + 0.3, chip(tel ? 'Tes prix ne sont|sur aucune carte' : 'Tes prix ne sont sur aucune carte', JA, 24), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.fiche - 0.2}">${dalle(W, H, tel ? 590 : 450)}${bande(0, tel ? 590 : 450, W)}`
        + IN(W / 2, tel ? 112 : 104, k.fiche, chip('Ce qu’on donne à lire à l’agent', JA, tel ? 22 : 25), 'pop')
        + `<g data-id="vieux">${IN(0, 0, k.fiche + 0.3, fiche('La fiche de jeudi', '890 €', VI), 'pop')}</g>`
        + IN(tel ? 240 : 300, tel ? 240 : 270, k.remplace, fiche('La fiche de vendredi', '990 €', TE), 'gauche')
        + IN(tel ? 240 : 686, tel ? 460 : 250, k.bon - 0.9, reponse('Opus', 'La suite est à 990 €.', RS, tel ? 400 : 390), 'pop')
        + IN(tel ? 434 : 870, tel ? 500 : 292, k.bon, ok(28), 'stamp')
        + IN(tel ? 240 : 640, tel ? 680 : 506, k.remplace + 0.5, K(0, 0, tel ? 0.55 : 0.72, camion()), 'gauche')
        + IN(tel ? 240 : 640, tel ? 560 : 372, k.bon + 0.5, chip('Même modèle, bon prix', VE, 23), 'stamp') + '</g>',
      tick(t, $) {
        const v = $('vieux'); if (v) { const p = pr(t, k.remplace - 0.2, 0.9, E.in); v.setAttribute('transform', `translate(${n((tel ? 240 : 300) - p * (tel ? 360 : 460))} ${n((tel ? 240 : 270) + p * 150)}) rotate(${n(-p * 40)})`); v.style.opacity = 1 - pr(t, k.remplace + 0.4, 0.3); }
      },
    };
  };

  /* 5. La rue interdite aux camions, devant la clinique. */
  plans['La rue interdite'] = ({ k, W, H, tel }) => {
    const y1 = tel ? 476 : 390, y2 = tel ? 624 : 504, bx = tel ? 332 : 606, e = tel ? 0.64 : 0.84;
    const clinique = (() => { const w = tel ? 132 : 220, h = tel ? 180 : 250; return R(-w / 2, -h, w, h, U('blanc'), `rx="8" ${ct(3.5)}`) + R(-w / 2 - 8, -h - 14, w + 16, 18, '#6b64a0', ct(3)) + G(0, -h + 40, lueur(0, 0, 50, 44, 'rg') + R(-9, -24, 18, 48, '#e2364f') + R(-24, -9, 48, 18, '#e2364f')) + T(0, -h + 96, 'Clinique', { s: 21, f: IK, w: 900 }) + many(tel ? 2 : 3, (i) => R(-w / 2 + 16 + i * (w - 32) / (tel ? 2 : 3), -h + 112, (w - 32) / (tel ? 2 : 3) - 12, 30, '#ffe7a8', ct(2))) + R(-24, -44, 48, 44, '#3a335f', ct(2.5)); })();
    const panneauRue = R(-6, -190, 12, 190, U('acier'), ct(2.5)) + C(0, -222, 50, CR, `stroke="#e2364f" stroke-width="12"`) + K(0, -222, 0.23, camion()) + L('M-34-256L34-188', '#e2364f', 9);
    const barriere = R(-10, -96, 20, 96, '#3a335f', ct(3)) + `<g data-id="lame">${bande(-6, -96, 20, 10)}${R(-9, -94, 18, tel ? 190 : 200, U('blanc'), `rx="6" ${ct(3)}`)}${many(5, (i) => R(-9, -80 + i * 36, 18, 18, '#e2364f'))}</g>`;
    const veh = (id, corps, nom, c, dy) => `<g data-id="${id}" opacity="0">${K(0, 0, e, corps)}${G(-10, dy, enseigne(nom, c, 19))}</g>`;
    const bouton = R(-130, -46, 260, 92, '#2faa6a', `rx="46" ${ct(4)}`) + T(0, -6, 'Autoriser la', { s: 23 }) + T(0, 24, 'conservation', { s: 23 });
    const contrat = (() => { const moitie = (cote) => `<g data-id="ct${cote}">${F(cote === 'g' ? 'M-90-84H0L-10-52 8-24-8 8 10 40-4 84H-90Z' : 'M0-84H90V84H-4L10 40-8 8 8-24-10-52Z', CR, ct(3))}</g>`; return moitie('g') + moitie('d') + `<g data-id="cttxt">${T(0, -44, 'Contrat', { s: 25, f: IK, w: 900 })}${T(0, -6, 'aucun message', { s: 20, f: IK })}${T(0, 20, 'gardé', { s: 20, f: IK })}${C(38, 52, 17, '#e2364f', ct(2.5))}</g>`; })();
    const bonjour = (txt) => bulle(txt, RS, 'g', 20);
    const err = tel ? [190, 300] : [420, 178];
    return {
      html: dalle(W, H, y1 - 40) + route(W, y1 - 4, 44) + route(W, y2 - 4, 44)
        + IN(tel ? 408 : 830, y1 - 30, k.clinique - 0.6, clinique, 'leve', { d: 0.8 })
        + IN(tel ? 286 : 560, y1 - 30, k.zdr + 0.5, K(0, 0, tel ? 0.78 : 1, panneauRue), 'drop')
        + IN(tel ? 240 : 290, 100, k.rue, chip(tel ? 'Pas une panne : une rue|interdite aux camions' : 'Pas une panne :|une rue interdite aux camions', RG, 23), 'stamp', { z: k.fable - 0.2 })
        + veh('opus', camion(), 'Opus 5.6', RS, 20) + veh('sonnet', camionnette(), 'Sonnet 5.6', OR, 20) + veh('fable', convoi(), 'Fable', VI, 20)
        + IN(bx, y1 - 10, k.zdr + 0.5, barriere, 'drop')
        + IN(tel ? 150 : 250, tel ? 190 : 196, k.contrat, feuille(180, 168) + contrat.slice(contrat.indexOf('<g data-id="cttxt"')).replace('cttxt', 'entier'), 'pop', { z: k.zdr - 0.1 })
        + IN(W / 2, tel ? 120 : 130, k.zdr, terme('Zero Data Retention', 'un accord : Anthropic ne garde aucun message', JA, tel ? 440 : 520), 'stamp', { z: k.branche - 0.2 })
        + IN(tel ? 40 : 160, y1 - 106 * e - 30, k.branche + 0.6, bonjour('Bonjour !'), 'pop', { z: k.erreur })
        + IN(err[0], err[1], k.erreur, tampon('erreur 400'), 'stamp', { z: k.sonnet - 0.2 })
        + IN(err[0] + (tel ? 60 : 30), err[1] - (tel ? 70 : 60), k.encore + 0.7, tampon('encore 400', RG, 25, 7), 'stamp', { z: k.sonnet - 0.2 })
        + IN(tel ? 240 : 270, tel ? 190 : 170, k.marche, chip('Même clé : tout marche', VE, 25), 'stamp', { z: k.rue - 0.2 })
        + IN(tel ? 240 : 330, tel ? 190 : 110, k.fable, chip(tel ? 'Fable et Opus 5.6 :|échanges gardés 30 jours' : 'Fable et Opus 5.6 : échanges gardés 30 jours', RG, 22), 'pop', { z: k.clics - 0.2 })
        + IN(tel ? 150 : 270, tel ? 300 : 196, k.trente, calendrier(150, '30', 'jours gardés', '#e2364f'), 'drop', { z: k.clics - 0.2 })
        + IN(tel ? 240 : 420, tel ? 300 : 196, k.interdit, tampon('interdit', RG, 34), 'stamp', { z: k.clics - 0.2 })
        + IN(tel ? 150 : 270, tel ? 230 : 170, k.clics - 0.2, bouton, 'pop', { z: k.prend - 0.2 })
        + IN(tel ? 150 : 310, tel ? 262 : 196, k.clics + 0.2, F('M0 0L0 40 11 31 18 48 28 43 21 27 34 26Z', '#fff', ct(3)), 'pop', { z: k.prend - 0.2 })
        + IN(tel ? 378 : 520, tel ? 250 : 180, k.clics + 0.4, contrat.replace(/data-id="ct/g, 'data-id="k2'), 'pop', { z: k.prend - 0.2 })
        + IN(tel ? 240 : 270, 100, k.disparait, chip(tel ? 'Plus d’erreur… mais|contrat violé' : 'L’erreur disparaîtrait,|le contrat serait violé', RG, 23), 'stamp', { z: k.prend - 0.2 })
        + IN(tel ? 240 : 270, tel ? 112 : 106, k.prend, chip(tel ? 'Un modèle qui a|le droit de passer' : 'Il prend un modèle|qui a le droit de passer', VE, 23), 'stamp')
        + `<g data-id="courrier" opacity="0">${enveloppe(1.5)}</g>`
        + IN(tel ? 240 : 270, tel ? 190 : 206, k.exception, chip(tel ? 'À Anthropic : une exception|est-elle possible ?' : 'À Anthropic : une exception|est-elle possible ?', JA, 21), 'rise'),
      tick(t, $) {
        const pose = (id, x, y, op = 1) => { const g = $(id); if (g) { g.setAttribute('transform', `translate(${n(x)} ${n(y)})`); g.style.opacity = op; } };
        const stop = bx - (tel ? 104 : 140);
        const a1 = pr(t, k.branche - 0.2, 1.2, E.out), choc = (a) => (t > a && t < a + 0.8 ? -Math.sin((t - a) / 0.8 * Math.PI) * 46 : 0);
        pose('opus', lerp(-160, stop, a1) + choc(k.erreur - 0.1) + choc(k.encore + 0.4), y1, t > k.branche - 0.2 ? 1 : 0);
        const s = pr(t, k.sonnet, 2.4, E.io), s2 = pr(t, k.prend + 0.2, 2, E.io);
        if (t < k.fable - 0.4) pose('sonnet', lerp(-120, tel ? 430 : 790, s), y2, t > k.sonnet ? 1 - pr(t, k.fable - 0.8, 0.4) : 0);
        else pose('sonnet', lerp(-120, tel ? 420 : 770, s2), y2, t > k.prend + 0.2 ? 1 : 0);
        const f = pr(t, k.fable - 0.2, 1.4, E.out);
        pose('fable', lerp(-180, bx - (tel ? 180 : 310), f) + choc(k.interdit) - pr(t, k.prend - 0.2, 0.6, E.in) * 600, y2, t > k.fable - 0.2 && t < k.prend + 0.4 ? 1 : 0);
        const ouvre = pr(t, k.sonnet + 0.7, 0.4) * (1 - pr(t, k.fable - 0.8, 0.4)) + pr(t, k.prend + 0.8, 0.4);
        $('lame')?.setAttribute('transform', `rotate(${n(-ouvre * 100)} 0 -86)`);
        const d = pr(t, k.viole - 0.1, 0.8, E.out);
        $('k2g')?.setAttribute('transform', `translate(${n(-d * 26)} ${n(d * 10)}) rotate(${n(-d * 12)})`); $('k2d')?.setAttribute('transform', `translate(${n(d * 26)} ${n(d * 18)}) rotate(${n(d * 14)})`); const tx = $('k2txt'); if (tx) tx.style.opacity = 1 - d;
        const m = pr(t, k.exception - 0.4, 1.8, E.in); pose('courrier', lerp(tel ? 120 : 160, W + 60, m), lerp(tel ? 340 : 280, 90, m), t > k.exception - 0.4 && m < 1 ? 1 : 0);
      },
    };
  };

  /* 6. Trois portiques avant la pesée, puis le tableau de bord du camion. */
  plans['Filtrer, puis noter'] = ({ k, W, H, tel }) => {
    const sy = tel ? 620 : 452;
    const picto = { cle: C(-14, 0, 13, 'none', `stroke="${JA}" stroke-width="8"`) + L('M0 0h30M20 0v12M30 0v9', JA, 8), contrat: feuille(40, 50) + L('M-10-8h18M-10 2h18', IK, 3) + C(6, 14, 7, '#e2364f'), carte: F('M-28-18l18-8 20 8 18-8v40l-18 8-20-8-18 8Z', VI, ct(3)) + C(8, -4, 7, CR, ct(2.5)) };
    const portes = [['Accès ?', JA, picto.cle, k.acces], ['Contrats ?', RS, picto.contrat, k.contrats], ['Plateforme ?', TE, picto.carte, k.plateforme]];
    const gx = (i) => (tel ? 82 + i * 158 : 130 + i * 200), gw = tel ? 144 : 170;
    const portique = ([nom, c, ico], i) => R(-gw / 2, -168, 14, 168, U('acier'), ct(3)) + R(gw / 2 - 14, -168, 14, 168, U('acier'), ct(3)) + G(0, -208, panneau(gw, 100, c) + G(0, -16, ico) + T(0, 36, nom, { s: 22, max: gw - 12 })) + `<g data-id="f${i}" opacity="0">${lueur(0, -80, gw / 2, 90, 'te')}</g>` + C(0, -152, 11, '#3a335f', `data-id="v${i}" ${ct(3)}`);
    const balance = R(-8, -104, 16, 104, U('acier'), ct(3)) + R(-50, -8, 100, 14, '#6b64a0', `rx="5" ${ct(3)}`) + AMB('sway', 5, 2.6, R(-110, -110, 220, 10, U('acier'), ct(3)) + [-1, 1].map((d) => L(`M${d * 100}-106l-22 40M${d * 100}-106l22 40`, '#cfc8f0', 2.5) + F(`M${d * 100 - 32}-66h64q-8 24-32 24t-32-24Z`, U('S'), ct(3))).join(''), 0) + C(0, -106, 9, JA, ct(3));
    const inter = R(-70, -100, 140, 190, U('ecran'), `rx="18" stroke="#cfc8f0" stroke-width="4"`) + T(0, -66, 'thinking', { s: 25, f: VI }) + R(-26, -46, 52, 100, '#140f2c', `rx="26" ${ct(3)}`) + `<g data-id="btn">${C(0, -20, 22, U('H'), ct(3))}</g>` + G(0, 72, T(0, 0, 'actif', { s: 21, f: VE }));
    const effort = R(-70, -100, 140, 190, U('ecran'), `rx="18" stroke="${RS}" stroke-width="4"`) + T(0, -66, 'effort', { s: 25, f: RS }) + R(-6, -46, 12, 100, '#140f2c', `rx="6" ${ct(2.5)}`) + `<g data-id="lev">${R(-34, -12, 68, 24, U('O'), `rx="10" ${ct(3)}`)}</g>` + T(0, 80, 'low', { s: 21 });
    const code = (txt, c, w) => R(-w / 2, -28, w, 56, '#0a0820', `rx="12" stroke="${c}" stroke-width="3"`) + T(0, 8, txt, { s: tel ? 20 : 23, f: c, w: 700, max: w - 20, p: 'font-family="monospace"' });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.mais - 0.2}">${dalle(W, H, sy - 14)}${route(W, sy - 6, 44)}`
        + IN(W / 2, tel ? 108 : 100, k.regle, chip(tel ? 'Avant de comparer :|ont-ils le droit de rouler ?' : 'Avant de comparer : ont-ils le droit de rouler ?', JA, 24), 'stamp', { z: k.non - 0.2 })
        + portes.map((p, i) => IN(gx(i), sy - 12, k.regle + 0.4 + i * 0.25, portique(p, i), 'drop')).join('')
        + `<g data-id="van">${K(0, 0, tel ? 0.5 : 0.7, camionnette())}</g>`
        + `<g data-id="gros">${K(0, 0, tel ? 0.34 : 0.48, convoi())}</g>`
        + IN(W / 2, tel ? 108 : 100, k.non, chip(tel ? 'Un seul « non » :|éliminé' : 'Un seul « non » : il est éliminé', RG, 27), 'stamp', { z: k.noter - 0.2 })
        + IN(gx(1), sy - (tel ? 78 : 96), k.fort, tampon('Éliminé', RG, tel ? 26 : 32), 'stamp', { z: k.noter - 0.2 })
        + IN(tel ? 240 : 420, tel ? 108 : 100, k.noter, chip('Ensuite seulement, on note', VE, 27), 'stamp')
        + IN(tel ? 240 : 808, tel ? 322 : 340, k.noter, balance, 'rise')
        + [['qualité', k.qualite], ['vitesse', k.vitesse], ['prix', k.prix]].map(([x, a], i) => IN(tel ? 100 + i * 140 : 808, tel ? 178 : 100 + i * 50, a, chip(x, [TE, JA, RS][i], 22), 'pop')).join('') + '</g>'
        + `<g data-fx="fade" data-a="${k.mais - 0.2}">${dalle(W, H, tel ? 520 : 410)}${bande(0, tel ? 520 : 410, W)}`
        + IN(W / 2, tel ? 106 : 100, k.mais, chip(tel ? 'Toutes les erreurs 400|n’éliminent pas' : 'Toutes les erreurs 400 n’éliminent pas un modèle', JA, 24), 'stamp', { z: k.garde - 0.2 })
        + IN(W / 2, tel ? 106 : 100, k.garde, chip('On garde le camion, on règle', VE, 25), 'stamp')
        + IN(tel ? 120 : 190, tel ? 300 : 270, k.mais + 0.3, inter, 'pop')
        + IN(tel ? 360 : 770, tel ? 300 : 270, k.garde, effort, 'pop')
        + IN(W / 2, tel ? 462 : 200, k.coupe, code('thinking: {"type": "disabled"}', VI, tel ? 440 : 400), 'gauche')
        + IN(W / 2, tel ? 564 : 278, k.erreur, tampon('erreur 400', RG, 34), 'stamp', { z: k.garde - 0.2 })
        + IN(W / 2, tel ? 564 : 278, k.baisse, code('effort: "low" → ça passe', VE, tel ? 400 : 380), 'stamp')
        + IN(tel ? 240 : 480, tel ? 668 : 496, k.coupe - 0.8, K(0, 0, tel ? 0.72 : 0.86, camion()), 'gauche')
        + IN(tel ? 120 : 190, tel ? 422 : 392, k.pas, chip('Ne se coupe pas', RG, 21), 'pop') + '</g>',
      tick(t, $) {
        const a = [k.acces, k.contrats, k.plateforme];
        a.forEach((x, i) => { const g = $('f' + i), v = $('v' + i), on = t >= x + 0.6; if (g) g.style.opacity = on && t < k.non ? 1 : 0; v?.setAttribute('fill', on && !(i === 1 && t >= k.non) ? VE : i === 1 && t >= k.non ? RG : '#3a335f'); });
        const van = $('van'); if (van) { const x = t < k.contrats ? lerp(-90, gx(0), pr(t, k.acces - 0.4, 1, E.io)) : t < k.plateforme ? lerp(gx(0), gx(1), pr(t, k.contrats, 1, E.io)) : t < k.noter ? lerp(gx(1), gx(2), pr(t, k.plateforme, 1, E.io)) : lerp(gx(2), tel ? 240 : 690, pr(t, k.noter, 1.2, E.io)); const y = t >= k.noter && tel ? lerp(sy - 2, 470, pr(t, k.noter, 1.2, E.io)) : sy - 2; van.setAttribute('transform', `translate(${n(x)} ${n(y)})`); van.style.opacity = t > k.acces - 0.4 && !(t >= k.non - 0.2 && t < k.noter - 0.2) ? 1 : 0; }
        const gros = $('gros'); if (gros) { const p = pr(t, k.non - 0.2, 1.1, E.out), choc = t > k.fort && t < k.fort + 0.6 ? -Math.sin((t - k.fort) / 0.6 * Math.PI) * 26 : 0; gros.setAttribute('transform', `translate(${n(lerp(-120, gx(1), p) + choc)} ${sy - 2})`); gros.style.opacity = t >= k.non - 0.2 && t < k.noter - 0.2 ? 1 : 0; }
        const b = $('btn'); if (b) { const essai = t > k.coupe && t < k.pas + 0.8 ? Math.sin(cl((t - k.coupe) / (k.pas + 0.8 - k.coupe)) * Math.PI * 3) : 0; b.setAttribute('transform', `translate(0 ${n(Math.max(0, essai) * 18)})`); }
        $('lev')?.setAttribute('transform', `translate(0 ${n(lerp(-30, 34, pr(t, k.baisse - 0.1, 0.9, E.io)))})`);
      },
    };
  };

  /* 7. Le quai de chargement : des caisses refusées, puis le refus discret. */
  plans['Le chargement refusé'] = ({ k, W, H, tel }) => {
    const sy = tel ? 640 : 486;
    const caisse = (titre, sous, c) => R(-(tel ? 140 : 104), -54, tel ? 280 : 208, 108, U('carton'), `rx="8" ${ct(4)}`) + R(-(tel ? 126 : 90), -40, tel ? 252 : 180, 80, CR, `rx="6" ${ct(2)}`) + T(0, -6, titre, { s: 23, f: IK, w: 900, max: tel ? 244 : 172 }) + T(0, 24, sous, { s: 19, f: '#6a2c5a', max: tel ? 244 : 172 });
    const lettre = feuille(tel ? 300 : 290, 190) + T(0, -56, 'prompt', { s: 32, f: '#5a2fae', w: 900 }) + many(3, (i) => DRAW(`M-100 ${-22 + i * 26}q30-6 60 0t60 0t80 0`, '#8a7ab0', 4, k.prompt + 0.2 + i * 0.35, 0.5)) + T(0, 74, 'ce que tu veux, écrit ici', { s: 19, f: IK });
    const scanner = R(-66, -190, 26, 190, U('F'), `rx="8" ${ct(3)}`) + R(40, -190, 26, 190, U('F'), `rx="8" ${ct(3)}`) + R(-74, -214, 148, 34, U('F'), `rx="12" ${ct(3)}`) + `<g data-id="rayon">${L('M-36 0H36', '#ff8ae8', 6)}${lueur(0, 0, 44, 18, 'rs')}</g>` + G(0, -244, enseigne('Filtre de sûreté', VI, 22));
    const fx = tel ? 250 : 480, fy = tel ? 440 : 416;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.discret - 0.3}">${dalle(W, H, sy - 10)}${bande(0, sy - 10, W)}`
        + IN(tel ? 240 : 730, tel ? 672 : 484, 0, K(0, 0, tel ? 0.74 : 0.9, camion()), 'droite')
        + IN(W / 2, tel ? 106 : 100, k.vieux, chip('D’autres vieux réglages refusés', JA, 24), 'stamp', { z: k.prompt - 0.4 })
        + `<g data-id="c0">${caisse('prefill', 'début écrit à sa place', VI)}</g><g data-id="c1">${caisse('tool_choice: "any"', 'un outil forcé', VI)}</g>`
        + IN(tel ? 240 : 480, tel ? 540 : 250, k.erreur, tampon('erreur 400', RG, 38), 'stamp', { z: k.prompt - 0.4 })
        + IN(W / 2, tel ? 110 : 96, k.prompt - 0.4, chip(tel ? 'Ce qu’il veut, il le|demande dans le prompt' : 'Ce qu’il veut, il le demande dans le prompt', VE, 24), 'stamp')
        + IN(tel ? 240 : 480, tel ? 320 : 280, k.prompt - 0.2, lettre, 'drop')
        + qui(tel ? 66 : 96, tel ? 690 : 508, tel ? 130 : 180, k.debut - 0.4, 'albert', '') + '</g>'
        + `<g data-fx="fade" data-a="${k.discret - 0.3}">${dalle(W, H, fy)}${route(W, fy + 20, 40)}`
        + IN(W / 2, tel ? 106 : 98, k.discret, chip('Un refus plus discret', VI, 27), 'stamp', { z: k.aucune - 0.2 })
        + IN(W / 2, tel ? 106 : 98, k.aucune, chip(tel ? 'Aucune erreur, mais aucune|vraie réponse' : 'Aucune erreur, mais aucune vraie réponse', RG, 24), 'stamp', { z: k.refusal - 0.2 })
        + IN(fx, fy, k.discret, K(0, 0, tel ? 0.86 : 1, scanner), 'drop')
        + qui(tel ? 66 : 150, tel ? 690 : 504, tel ? 150 : 200, k.discret + 0.2, 'client', 'Le client')
        + `<g data-id="dem" opacity="0">${enveloppe(1.2)}${G(0, -36, T(0, 0, '?', { s: 26, f: RG, w: 900 }))}</g>`
        + `<g data-id="rep" opacity="0">${R(-40, -30, 80, 60, 'none', 'rx="8" stroke="#cfc8f0" stroke-width="4" stroke-dasharray="10 8"')}${T(0, 8, 'vide', { s: 22, f: '#cfc8f0' })}</g>`
        + IN(tel ? 240 : 480, tel ? 136 : 100, k.refusal, terme('refusal', 'stop_reason : la requête réussit, sans réponse', RS, tel ? 440 : 500), 'stamp', { z: k.donc - 0.2 })
        + IN(tel ? 90 : 180, tel ? 472 : 280, k.lit, K(0, 0, 1, F('M-26-36H26L4 0 26 36H-26L-4 0Z', '#a9e8ff', ct(3)) + AMB('pulse', 0.12, 1, F('M-16 30H16L0 10Z', JA))), 'pop', { z: k.secours })
        + IN(tel ? 240 : 300, tel ? 560 : 452, k.attend - 0.4, chip(tel ? 'Mot non lu : il attend' : 'Si le mot n’est pas lu, il attend pour rien', RG, 21), 'pop', { z: k.donc - 0.2 })
        + IN(W / 2, tel ? 136 : 100, k.donc, chip(tel ? 'Le programme lit le mot,|le secours prend le relais' : 'Le programme lit le mot, un modèle de secours prend le relais', VE, 22), 'stamp')
        + IN(tel ? 320 : 730, tel ? 664 : 500, k.secours - 0.5, K(0, 0, tel ? 0.75 : 1, camionnette()) + G(0, tel ? -114 : -140, enseigne('Modèle de secours', OR, 20)), 'droite')
        + IN(tel ? 96 : 250, tel ? 420 : 280, k.secours + 0.4, ok(30), 'stamp') + '</g>',
      tick(t, $) {
        [[k.debut, 0], [k.outil - 0.4, 1]].forEach(([a, i]) => { const g = $('c' + i); if (!g) return; const p = pr(t, a - 0.2, 0.9, E.out), r = pr(t, k.erreur + i * 0.2, 0.7, E.back); const x = lerp(-160, tel ? 240 : 300 + i * 240, p), y = (tel ? 230 + i * 125 : 250) + r * (tel ? 20 : 120); g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(r * (i ? 1 : -1) * (tel ? 2 : 9))})`); g.style.opacity = t > a - 0.2 && t < k.prompt - 0.4 ? 1 : 0; });
        const d = $('dem'); if (d) { const p = pr(t, k.client, Math.max(1.4, k.filtre - k.client - 0.4), E.io); d.setAttribute('transform', `translate(${n(lerp(tel ? 90 : 210, fx, p))} ${fy - 40})`); d.style.opacity = t > k.client && t < k.refusal ? 1 : 0; }
        const r = $('rep'); if (r) { const p = pr(t, k.filtre + 1, 1.6, E.io); r.setAttribute('transform', `translate(${n(lerp(fx, tel ? 100 : 270, p))} ${fy - 60})`); r.style.opacity = t > k.filtre + 1 && t < k.donc ? 1 : 0; }
        $('rayon')?.setAttribute('transform', `translate(0 ${n(-90 + Math.sin(t * 2.4) * 70)})`);
      },
    };
  };

  /* 8. La plaque d'immatriculation, puis la casse. */
  plans['La plaque'] = ({ k, W, H, tel }) => {
    const plaqueImm = (id, c) => { const w = tel ? 300 : 320; return R(-w / 2, -34, w, 68, CR, `rx="10" ${ct(4)}`) + R(-w / 2 + 6, -28, 26, 56, '#3b62c8', 'rx="4"') + T(16, 10, id, { s: 29, f: IK, w: 900, max: w - 56, p: 'font-family="monospace"' }); };
    const cul = (() => R(-180, -250, 360, 210, U('O'), `rx="22" ${ct(5)}`) + L('M0-244v194', '#6c1857', 5) + G(-76, -150, fusee('O', 110, 34)) + R(-180, -46, 360, 26, '#3a335f', ct(4)) + [-150, 110].map((x) => R(x, -24, 40, 46, '#120e2a', `rx="10" ${ct(3)}`) + C(x + 20, -232, 12, RG, ct(3))).join(''))();
    const cx = tel ? 240 : 420, cy = tel ? 470 : 440;
    const epave = K(0, 0, 0.9, camion()) + L('M-60-100l20 24-14 20 24 16M60-100l-8 26 20 10', O, 5);
    const grue = R(-14, -320, 28, 320, U('acier'), ct(3)) + R(-200, -320, 220, 22, U('S'), ct(3)) + L('M-160-298v70', '#cfc8f0', 5) + AMB('sway', 7, 3, L('M0 0v30a14 14 0 1 1-18-6', '#cfc8f0', 8)).replace(/^/, '<g transform="translate(-160 -228)">') + '</g>';
    const s404 = R(-6, -110, 12, 110, U('acier'), ct(2.5)) + G(0, -140, panneau(150, 84, RG) + T(0, 16, '404', { s: 46, f: RG, w: 900 }));
    const gy = tel ? 500 : 430;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.casse - 0.3}">${dalle(W, H, cy + 6)}${bande(0, cy + 6, W)}`
        + IN(cx, cy, k.ouvre - 0.4, K(0, 0, tel ? 0.92 : 1.05, cul), 'rise')
        + IN(cx, cy - (tel ? 100 : 114), k.sans, plaqueImm('claude-opus-5-6'), 'stamp')
        + IN(cx, cy - (tel ? 100 : 114), k.plaque, R(-(tel ? 156 : 166), -40, tel ? 312 : 332, 80, 'none', `rx="14" stroke="${JA}" stroke-width="6"`), 'pop')
        + qui(tel ? 66 : 110, tel ? 690 : 506, tel ? 160 : 200, 0, 'leon', 'Léon')
        + qui(tel ? 414 : 850, tel ? 690 : 506, tel ? 150 : 190, k.ouvre - 0.6, 'albert', 'Albert')
        + IN(tel ? 80 : 130, tel ? 490 : 286, k.change - 0.4, bulle(tel ? 'Et s’il change|sans prévenir ?' : 'Et si le modèle change|sans qu’on nous prévienne ?', JA, 'g', 20), 'pop', { z: k.ouvre })
        + IN(W / 2, tel ? 106 : 100, k.ouvre, chip('Un identifiant, sans aucune date', TE, 23), 'pop', { z: k.derniere - 0.2 })
        + IN(W / 2, tel ? 120 : 108, k.derniere, panneau(tel ? 400 : 420, 70, VI) + T(0, 10, '« La dernière version » ?', { s: 28, f: VI }), 'pop', { z: k.plaque - 0.2 })
        + IN(W / 2, tel ? 120 : 108, k.inverse, L(`M${-(tel ? 170 : 180)} 4H${tel ? 170 : 180}`, RG, 9) + G(0, 56, chip('C’est l’inverse', RG, 24)), 'stamp', { z: k.plaque - 0.2 })
        + IN(W / 2, tel ? 120 : 108, k.plaque, chip('Une plaque d’immatriculation', JA, 27), 'stamp', { z: k.camion - 0.2 })
        + IN(W / 2, tel ? 120 : 108, k.camion, chip('Elle désigne ce camion-là', RS, 27), 'stamp', { z: k.suivante - 0.2 })
        + IN(W / 2, tel ? 120 : 108, k.suivante, chip(tel ? 'La version suivante aura|sa propre plaque' : 'La version suivante aura sa propre plaque', VI, 24), 'stamp')
        + IN(tel ? 240 : 760, tel ? 590 : 200, k.suivante, K(0, 0, 0.8, plaqueImm('? ? ?')), 'droite') + '</g>'
        + `<g data-fx="fade" data-a="${k.casse - 0.3}">${dalle(W, H, gy)}${route(W, gy + 8, 30)}`
        + IN(tel ? 390 : 640, gy, k.casse - 0.2, K(0, 0, tel ? 0.7 : 0.9, grue), 'leve')
        + `<g data-id="epave">${epave}</g>`
        + IN(W / 2, tel ? 106 : 100, k.casse, chip('Un camion finit à la casse', JA, 27), 'stamp', { z: k.soixante - 0.6 })
        + IN(tel ? 110 : 150, tel ? 214 : 190, k.soixante - 0.5, calendrier(190, '60 jours', 'au moins, avant', '#e29443'), 'drop')
        + IN(W / 2, tel ? 106 : 100, k.soixante - 0.5, chip('Anthropic prévient avant', JA, 25), 'pop', { z: k['404'] - 0.3 })
        + IN(tel ? 240 : 330, gy, k['404'], s404, 'leve')
        + IN(W / 2, tel ? 106 : 100, k.remplacant, chip(tel ? 'Aucun remplaçant n’arrive|tout seul' : 'Aucun remplaçant n’arrive tout seul', RG, 24), 'stamp', { z: k.note - 0.2 })
        + IN(W / 2, tel ? 106 : 100, k.note, chip(tel ? 'Albert note la date et|essaie le suivant avant' : 'Albert note la date, et essaie le suivant bien avant', VE, 23), 'stamp')
        + qui(tel ? 66 : 110, tel ? 690 : 506, tel ? 150 : 190, k.note - 0.6, 'albert', 'Albert')
        + IN(tel ? 280 : 560, tel ? 668 : 508, k.essaie - 0.2, K(0, 0, tel ? 0.78 : 0.86, camion()) + G(tel ? -10 : 0, tel ? -116 : -140, enseigne('Le suivant, à l’essai', VE, 20)), 'gauche', { d: 1.2 }) + '</g>',
      tick(t, $) {
        const e = $('epave'); if (e) { const leve = pr(t, k['404'] - 1.4, 1.6, E.io); e.setAttribute('transform', `translate(${n(lerp(tel ? 150 : 400, tel ? 300 : 540, leve))} ${n(gy - leve * (tel ? 150 : 180))}) rotate(${n(leve * -14)}) scale(${tel ? 0.62 : 0.86})`); e.style.opacity = 1 - pr(t, k.remplacant - 0.2, 0.6); }
      },
    };
  };

  /* 9. Les mots découpés en colis, puis la remorque qui se remplit. */
  plans['Des colis plus petits'] = ({ k, W, H, tel }) => {
    const sy = tel ? 640 : 490;
    const compteur = R(-110, -60, 220, 120, U('ecran'), `rx="16" stroke="${OR}" stroke-width="4"`) + T(0, -24, 'le compteur', { s: 20, f: OR }) + T(0, 34, '0', { s: 48, f: VE, w: 900 }).replace('<text', '<text data-id="cpt"');
    const coupee = feuille(tel ? 300 : 280, 130) + T(0, -22, 'Votre réservation', { s: 22, f: IK }) + T(0, 10, 'est bien confirmée pour', { s: 20, f: IK }) + L('M-120 40l16-10 16 10 16-10 16 10 16-10 16 10 16-10 16 10 16-10 16 10 16-10 16 10 16-10 16 10', '#e2364f', 4);
    /* Le tokenizer : le texte passe sous la lame et sort en morceaux. */
    const ty = tel ? 360 : 330, tx = tel ? 240 : 480;
    const lame = R(-70, -190, 20, 190, U('acier'), ct(3)) + R(50, -190, 20, 190, U('acier'), ct(3)) + R(-84, -212, 168, 34, U('F'), `rx="10" ${ct(3)}`) + `<g data-id="lame">${F('M-50-170H50V-132L-50-108Z', U('blanc'), ct(3.5))}</g>`;
    const morceaux = ['une', ' rac', 'lette', ' au', ' from', 'age'];
    const barres = (() => { const nb = (i, x0, y, c, a) => IN(x0, y, a, colis(tel ? 27 : 38, c), 'drop'); const pas = tel ? 31 : 44, x0 = tel ? 44 : 270; return IN(tel ? 240 : 150, tel ? 246 : 226, k.texte, enseigne('Avant', TE, 22), 'pop') + many(10, (i) => nb(i, x0 + i * pas, tel ? 290 : 226, U('H'), k.texte + i * 0.07)) + IN(tel ? 240 : 150, tel ? 356 : 332, k.texte + 0.5, enseigne('Après', OR, 22), 'pop') + many(13, (i) => nb(i, x0 + (i % (tel ? 13 : 13)) * pas, tel ? 400 : 332, i < 10 ? U('carton') : U('S'), i < 10 ? k.texte + 0.7 + i * 0.07 : k.trente + (i - 10) * 0.15)) + IN(tel ? 320 : 792, tel ? 468 : 400, k.trente + 0.4, chip('+ 30 % de tokens', OR, tel ? 25 : 28), 'stamp'); })();
    /* La remorque de longueur fixe. */
    const pl = tel ? 40 : 50, rx0 = tel ? 30 : 180, ry = tel ? 420 : 370;
    const plateau = R(rx0 - 6, ry + 4, pl * 7 + 12, 22, '#3a335f', ct(3)) + R(rx0 - 12, ry - 46, 10, 72, U('acier'), ct(2.5)) + R(rx0 + pl * 7 + 2, ry - 46, 10, 72, U('acier'), ct(2.5)) + roue(rx0 + 40, ry + 44, 20) + roue(rx0 + pl * 7 - 40, ry + 44, 20)
      + many(7, (i) => IN(rx0 + i * pl + pl / 2, ry - pl / 2 + 4, k.longueur + i * 0.12, colis(pl - 6), 'drop'))
      + many(3, (i) => IN(rx0 + pl * 7 + (tel ? 48 : 120) + i * (tel ? 44 : 60) - (tel ? 0 : 0), tel ? 560 : 458, k.longueur + 0.9 + i * 0.2, colis(pl - 8, U('S')), 'drop'));
    const terminal = R(-(tel ? 220 : 240), -64, tel ? 440 : 480, 128, '#0a0820', `rx="14" stroke="${VE}" stroke-width="3"`) + T(0, -20, 'count_tokens', { s: 30, f: VE, w: 900, p: 'font-family="monospace"' }) + T(0, 24, 'model: claude-haiku-5-5', { s: tel ? 20 : 22, f: '#d9c4ee', w: 700, p: 'font-family="monospace"' });
    /* La context window : la grande remorque. */
    const ww = tel ? 420 : 640, wh = tel ? 260 : 240, wx = W / 2, wy = tel ? 380 : 320, cols = tel ? 10 : 16, ligs = tel ? 6 : 6, cw = (ww - 20) / cols, ch = (wh - 16) / ligs;
    const h = des(13), pile = many(cols * ligs, (i) => { const c = i % cols, l = ligs - 1 - Math.floor(i / cols); return `<g data-id="k${i}" opacity="0">${G(-ww / 2 + 10 + c * cw + cw / 2, -wh / 2 + 8 + l * ch + ch / 2, R(-cw / 2 + 2, -ch / 2 + 2, cw - 4, ch - 4, [U('carton'), U('carton'), '#a8784a', '#c99a60'][Math.floor(h() * 4)], `rx="3" ${ct(2)}`))}</g>`; });
    const utile = [0, 1, 2, 3];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.colis - 0.4}">${dalle(W, H, sy - 10)}${route(W, sy - 2, 40)}`
        + IN(W / 2, tel ? 106 : 100, k.remplace, chip('De Haiku 4.5 à Haiku 5.5', TE, 27), 'stamp')
        + `<g data-id="vieux">${K(0, 0, 1.1, velo())}${G(0, -128, enseigne('Haiku 4.5', VI, 20))}</g>`
        + IN(tel ? 150 : 280, sy + 6, k.nouveau - 0.4, K(0, 0, tel ? 1.1 : 1.3, velo()) + G(0, tel ? -132 : -148, enseigne('Haiku 5.5', TE, 22)), 'gauche', { d: 1 })
        + IN(tel ? 240 : 740, tel ? 240 : 230, k.compteur - 0.3, compteur, 'pop')
        + IN(tel ? 240 : 420, tel ? 390 : 240, k.coupees, coupee, 'drop') + IN(tel ? 390 : 560, tel ? 430 : 292, k.coupees + 0.9, ko(22), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.colis - 0.4}" data-z="${k.texte - 0.3}">${dalle(W, H, ty + 60)}`
        + R(-10, ty + 26, W + 20, 20, '#2a2450', ct(3)) + L(`M0 ${ty + 36}H${W}`, '#6b64a0', 4, 'stroke-dasharray="8 16" data-amb="dash" data-m="40" data-p="1" data-ph="0"')
        + IN(tx, ty + 26, k.tokenizer - 0.6, lame, 'drop')
        + IN(tel ? 96 : 180, ty, k.colis - 0.3, panneau(tel ? 170 : 270, 54, CR) + T(0, 9, tel ? 'une raclette…' : 'une raclette au fromage', { s: tel ? 19 : 22, max: tel ? 156 : 254 }), 'gauche')
        + morceaux.map((m, i) => { const x = tel ? 110 + (i % 3) * 130 : 590 + (i % 3) * 112, y = tel ? 490 + Math.floor(i / 3) * 80 : 246 + Math.floor(i / 3) * 78; return IN(x, y, k.colis + 0.4 + i * 0.22, R(-50, -30, 100, 60, U('carton'), `rx="8" ${ct(3.5)}`) + R(-38, -18, 76, 36, CR, `rx="5" ${ct(2)}`) + T(0, 8, m.trim(), { s: 22, f: IK, w: 800, max: 70 }), 'pop'); }).join('')
        + IN(W / 2, tel ? 128 : 124, k.tokens - 0.3, terme('Tokens', 'des morceaux de mots', JA, tel ? 380 : 380), 'stamp', { z: k.tokenizer - 0.2 })
        + IN(W / 2, tel ? 128 : 124, k.tokenizer, terme('Tokenizer', 'le programme qui découpe', TE, tel ? 380 : 400), 'stamp', { z: k.petit - 0.2 })
        + IN(W / 2, tel ? 128 : 124, k.petit, chip('Le nouveau coupe plus petit', RS, 27), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.texte - 0.3}" data-z="${k.longueur - 0.3}">${dalle(W, H, tel ? 530 : 450)}${bande(0, tel ? 530 : 450, W)}`
        + IN(W / 2, tel ? 116 : 114, k.texte, chip('Le même texte, en tokens', JA, 27), 'pop') + barres + '</g>'
        + `<g data-fx="fade" data-a="${k.longueur - 0.3}" data-z="${k.devine - 0.3}">${dalle(W, H, tel ? 590 : 480)}${plateau}`
        + IN(W / 2, tel ? 120 : 110, k.longueur, terme('max_tokens', 'la longueur maximale n’a pas bougé', RS, tel ? 420 : 460), 'stamp')
        + IN(tel ? 240 : 716, tel ? 646 : 330, k.trottoir - 0.3, chip(tel ? 'La fin reste sur le trottoir' : 'La fin reste|sur le trottoir', RG, 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.devine - 0.3}" data-z="${k.remorque - 0.3}">${dalle(W, H, tel ? 590 : 450)}${bande(0, tel ? 590 : 450, W)}`
        + IN(W / 2, tel ? 112 : 104, k.devine, chip('Albert ne devine pas : il recompte', JA, tel ? 22 : 27), 'stamp')
        + IN(tel ? 240 : 550, tel ? 320 : 260, k.recompter - 0.4, terminal, 'pop')
        + qui(tel ? 110 : 150, tel ? 690 : 500, tel ? 210 : 260, k.devine, 'albert', 'Albert')
        + IN(tel ? 340 : 550, tel ? 540 : 400, k.recompter + 0.6, chip('avec le nouveau modèle', VE, 22), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.remorque - 0.3}">${dalle(W, H, wy + wh / 2 + 30)}${route(W, wy + wh / 2 + 46, 30)}`
        + IN(wx, wy, k.remorque - 0.2, R(-ww / 2, -wh / 2, ww, wh, '#140f2c', `rx="14" stroke="#cfc8f0" stroke-width="5"`) + R(-ww / 2, wh / 2, ww, 16, '#3a335f', ct(3)) + roue(-ww / 2 + 50, wh / 2 + 32, 24) + roue(-ww / 2 + 106, wh / 2 + 32, 24) + roue(ww / 2 - 60, wh / 2 + 32, 24) + pile, 'gauche', { d: 1 })
        + IN(W / 2, tel ? 134 : 124, k.window, terme('Context window', 'tout ce que le modèle lit et écrit', VI, tel ? 420 : 460), 'stamp', { z: k.million - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.million, chip('Jusqu’à 1 million de tokens', TE, 28), 'stamp', { z: k.objectif - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.objectif, chip('Un maximum, pas un objectif', JA, 28), 'stamp', { z: k.rot - 0.6 })
        + IN(W / 2, tel ? 134 : 124, k.rot - 0.4, terme('Context rot', 'trop pleine, Claude retrouve moins bien', RS, tel ? 420 : 470), 'stamp', { z: k.charge - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.charge, chip(tel ? 'Ne charger que|ce qui sert au voyage' : 'Ne charger que ce qui sert au voyage', VE, 27), 'stamp')
        + `<g data-id="loupe" opacity="0">${C(0, 0, 44, '#bdf6ff', 'fill-opacity=".18" stroke="#e9e4ff" stroke-width="9"')}${L('M31 31L68 68', O, 20)}${L('M31 31L68 68', '#c97a1c', 13)}${T(0, 14, '?', { s: 42, f: '#fff', w: 900 })}</g>`
        + qui(tel ? 420 : 884, tel ? 700 : 508, tel ? 130 : 180, k.pleine - 0.4, 'robot', '') + '</g>',
      tick(t, $) {
        const v = $('vieux'); if (v) { const p = pr(t, k.nouveau - 0.6, 1, E.in); v.setAttribute('transform', `translate(${n((tel ? 150 : 280) + p * W)} ${sy + 6})`); v.style.opacity = 1 - pr(t, k.nouveau + 0.3, 0.4); }
        const c = $('cpt'); if (c) c.textContent = Math.round(1000 + pr(t, k.compteur, 2, E.out) * 300).toLocaleString('fr-FR').replace(/\u202f/g, ' ');
        const l = $('lame'); if (l) { const vif = t > k.tokenizer - 0.2 ? (t > k.petit ? 12 : 7) : 0; l.setAttribute('transform', `translate(0 ${n(Math.max(0, Math.sin(t * vif)) * 62)})`); }
        const nb = cols * ligs, q = pr(t, k.window, k.rot - k.window, E.lin), dech = pr(t, k.charge - 0.1, 1.2, E.lin);
        for (let i = 0; i < nb; i++) { const g = $('k' + i); if (!g) continue; const la = i < nb * (0.15 + 0.85 * q); g.style.opacity = la && (t < k.charge || utile.includes(i) || i / nb < 1 - dech) ? 1 : 0; }
        const lp = $('loupe'); if (lp) { const a = t - k.pleine; lp.setAttribute('transform', `translate(${n(wx + Math.sin(a * 1.4) * ww * 0.34)} ${n(wy + Math.sin(a * 2.3) * wh * 0.22)})`); lp.style.opacity = t > k.pleine && t < k.charge ? 1 : 0; }
      },
    };
  };

  /* 10. À toi : la banque, trois plans de tournée. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sy = tel ? 640 : 496;
    const banque = R(-78, -110, 156, 110, U('blanc'), ct(3)) + F('M-92-110L0-160 92-110Z', U('blanc'), ct(3.5)) + many(4, (i) => R(-62 + i * 36, -96, 16, 84, '#9a9ac4', ct(2))) + R(-90, -12, 180, 14, '#6b64a0', ct(2.5)) + T(0, -120, '€', { s: 28, f: IK, w: 900 });
    const rw = tel ? 448 : 640, ry = (i) => (tel ? 306 + i * 84 : 236 + i * 64), rx = tel ? 240 : 524;
    const rangee = (it, i) => IN(rx, ry(i), it.a, panneau(rw, 56, '#cfc8f0', { rx: 14 }) + C(-rw / 2 + 34, 0, 21, U(['F', 'S', 'H'][i]), ct(3)) + T(-rw / 2 + 34, 8, String(i + 1), { s: 23, f: '#14082a', w: 900 }) + T(6, 8, it.txt.replace(/^\d\. /, ''), { s: tel ? 21 : 25, max: rw - 140 }), 'gauche')
      + (it.on != null ? IN(rx, ry(i), it.on, R(-rw / 2 - 5, -33, rw + 10, 66, 'none', `rx="18" stroke="${VE}" stroke-width="6"`), 'pop') + IN(rx + rw / 2 - 30, ry(i), it.on, ok(24), 'stamp') : '') + (it.mal != null ? IN(rx + rw / 2 - 30, ry(i), it.mal, ko(22), 'stamp') : '');
    return {
      html: dalle(W, H, sy - 110) + route(W, sy - 4, 44)
        + (tel ? '' : IN(96, 392, k.banque - 0.5, K(0, 0, 0.9, banque), 'leve'))
        + IN(W / 2, tel ? 106 : 94, k.toi, chip('À toi', JA, 30), 'stamp')
        + IN(W / 2, tel ? 196 : 164, k.banque, panneau(tel ? 452 : 700, tel ? 96 : 80, JA) + T(0, tel ? -6 : -6, tel ? 'Une banque : aucune conservation,' : 'Une banque : aucune conservation, aucune exception.', { s: tel ? 21 : 24, max: tel ? 430 : 670 }) + T(0, tel ? 28 : 26, tel ? 'aucune exception. La meilleure qualité ?' : 'Elle veut la meilleure qualité possible.', { s: tel ? 21 : 22, f: JA, max: tel ? 430 : 670 }), 'pop')
        + items.map(rangee).join('')
        + IN(tel ? 150 : 420, sy, k.rue - 1.4, K(0, 0, tel ? 0.56 : 0.66, convoi()), 'gauche', { d: 1.2 })
        + IN(tel ? 296 : 610, sy + 6, k.rue - 0.8, R(-10, -96, 20, 96, '#3a335f', ct(3)) + R(-9, -100, 18, 110, U('blanc'), ct(3)) + many(3, (i) => R(-9, -88 + i * 34, 18, 17, '#e2364f')), 'drop')
        + IN(tel ? 380 : 722, tel ? 610 : 462, k.echouerait - 0.5, tampon('erreur 400', RG, tel ? 24 : 32), 'stamp')
        + IN(W / 2, tel ? 690 : 524, k.note, chip(tel ? 'Pas le droit de rouler :|on ne le note pas' : 'On ne note pas un camion qui n’a pas le droit de rouler', RG, tel ? 20 : 23), 'rise'),
    };
  };

  /* 11. À retenir : d'abord la barrière, ensuite la balance. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sy = tel ? 620 : 480;
    const porte = (c, titre, sous, corps) => panneau(tel ? 220 : 300, 210, c) + G(0, -34, corps) + T(0, 56, titre, { s: 30, f: c, w: 900 }) + T(0, tel ? 78 : 86, tel ? sous.replace(' de passer', '|de passer') : sous, { s: 19, max: tel ? 206 : 280 });
    const barr = R(-56, -40, 14, 80, '#6b64a0', ct(3)) + `<g transform="rotate(-18 -50 -30)">${R(-56, -38, 120, 18, U('blanc'), `rx="6" ${ct(3)}`)}${many(3, (i) => R(-36 + i * 34, -38, 16, 18, '#e2364f'))}</g>`;
    const balance = R(-6, -38, 12, 74, U('acier'), ct(2.5)) + R(-30, 32, 60, 10, '#6b64a0', ct(2.5)) + AMB('sway', 7, 2.4, R(-66, -40, 132, 9, U('acier'), ct(2.5)) + [-1, 1].map((d) => F(`M${d * 56 - 22}-2h44q-6 18-22 18t-22-18Z`, U('S'), ct(2.5)) + L(`M${d * 56} -36l-16 34M${d * 56} -36l16 34`, '#cfc8f0', 2)).join(''));
    return {
      html: dalle(W, H, sy - 20) + route(W, sy, 40)
        + ['H', 'S', 'O', 'F'].map((c, i) => IN(tel ? [52, 148, 268, 396][i] : [90, 250, 450, 760][i], sy + 16, 0.2 + i * 0.15, K(0, 0, tel ? [0.6, 0.52, 0.42, 0.32][i] : [0.8, 0.74, 0.74, 0.68][i], VEH[c]()), 'gauche', { z: k.retiens - 0.2 })).join('')
        + qui(tel ? 240 : 480, tel ? 530 : 384, tel ? 210 : 200, 0, 'leon', 'Léon', { z: k.retiens - 0.2 })
        + IN(tel ? 240 : 230, tel ? 210 : 220, k.leon - 0.3, chip('Le meilleur ? Je m’en fiche.', VI, tel ? 19 : 22), 'pop', { z: k.passer - 0.2 })
        + IN(tel ? 120 : 200, tel ? 200 : 210, k.passer, porte(TE, 'Filtre', 'lequel a le droit de passer', barr), 'drop', { z: k.retiens - 0.2 })
        + IN(tel ? 360 : 760, tel ? 200 : 210, k.suffit, porte(JA, 'Note', 'lequel suffit', balance), 'drop', { z: k.retiens - 0.2 })
        + IN(W / 2, tel ? 150 : 120, k.retiens, neon(0, 0, 'Retiens sa règle', tel ? 38 : 44, CR), 'pop')
        + IN(W / 2, tel ? 290 : 240, k.filtre, neon(0, 0, 'Filtre d’abord,', tel ? 52 : 72, TE, { max: W - 30 }), 'stamp')
        + IN(W / 2, tel ? 380 : 330, k.note, neon(0, 0, 'note ensuite.', tel ? 52 : 72, JA, { max: W - 30 }), 'stamp')
        + IN(tel ? 150 : 300, sy + 16, k.retiens, K(0, 0, tel ? 0.62 : 0.85, camionnette()), 'gauche', { d: 1.4 })
        + IN(tel ? 330 : 650, sy - 4, k.retiens + 0.3, R(-10, -96, 20, 96, '#3a335f', ct(3)) + `<g data-id="lv">${R(-9, -94, 18, 130, U('blanc'), ct(3))}${many(3, (i) => R(-9, -80 + i * 38, 18, 19, '#e2364f'))}</g>`, 'drop'),
      tick(t, $) { $('lv')?.setAttribute('transform', `rotate(${n(-pr(t, k.note + 0.4, 0.5) * 100)} 0 -86)`); },
    };
  };

  /* 12. Pour aller plus loin : trois destinations. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720, a = [k.effort, k.contrat, k.casse];
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    const sy = tel ? 660 : 494;
    return {
      html: dalle(W, H, sy - 20) + route(W, sy, 40)
        + IN(W / 2, tel ? 116 : 98, 0.2, neon(0, 10, 'Pour aller plus loin', tel ? 36 : 44, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 240 : 188) + i * (tel ? 130 : 96), a[i], `<a href="#/m/${x.vers}">${F(`M${-w / 2} ${tel ? -54 : -40}H${w / 2 - 26}L${w / 2} 0 ${w / 2 - 26} ${tel ? 54 : 40}H${-w / 2}Z`, U('ecran'), `stroke="${[JA, RS, TE][i]}" stroke-width="4" stroke-linejoin="round"`)}${C(-w / 2 + 36, 0, 22, U(['S', 'O', 'H'][i]), ct(3))}${T(-w / 2 + 36, 8, String(i + 1), { s: 22, f: '#14082a', w: 900 })}${T(14, tel ? -22 : -9, x.quoi, { s: 19, w: 650, f: [JA, RS, TE][i], max: w - 150 })}${T(14, tel ? (x.titre.length > 28 ? 6 : 18) : 22, tel && x.titre.length > 28 ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, max: w - 140 })}</a>`, 'gauche')).join('')
        + `<g data-id="fin">${K(0, 0, tel ? 0.7 : 0.8, camionnette())}</g>`,
      tick(t, $, ctx) { const g = $('fin'); if (g) g.setAttribute('transform', `translate(${n(lerp(-100, W + 100, (((t - ctx.t0) / 7) % 1 + 1) % 1))} ${sy + 18})`); },
    };
  };

  /* Le voile sous les titres, et le passage : un vélo de la flotte tire le rideau de nuit sur la scène suivante. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="mdl-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#070a22" stop-opacity=".9"/><stop offset="1" stop-color="#070a22" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#mdl-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-110, W + 110, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-16, 0, 16, H, JA, 'opacity=".9"') + R(-52, 0, 36, H, JA, 'opacity=".16"') + G(0, H - 34, K(0, 0, tel ? 1.1 : 1.3, velo())); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['modeles'] = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
