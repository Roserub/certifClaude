/* « Exigences et SLA tenables », film « la ligne de nuit » : la ville bleue, l'abribus, les plaques émaillées, le tableau à palettes et la chaîne d'acier de la page.
   Chaque promesse est un horaire de bus : on l'affiche seulement si quelque chose la porte ; un bus qui passe change de scène. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#sl-${id})`;
  const INK = '#1a0b2e', CREME = '#fdf6e4', VE = '#55e69a', VEF = '#1f8f5c', OR = '#ffd36b', RG = '#ff5f7e', RGF = '#c22f48', CY = '#8fe6f0', BL = '#2f5fa8', GR = '#8f9ac4';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="sl-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="sl-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#070e26', '#101d4a', '#2a3c7c']) + lg('rue', ['#1b2450', '#070a1c']) + lg('acier', ['#ffffff', '#9aa6d4', '#4a5488'], 0.4, 1) + lg('or', ['#fff0b0', '#d89c34', '#7a4a0e'], 1, 1) + lg('fonte', ['#5a67a8', '#323c70', '#161b3c'], 1, 1) + lg('email', ['#3a6cbc', '#16346e']) + lg('flap', ['#2a3052', '#141830', '#0c0f22'])
    + lg('bus', ['#ff8a6a', '#d9405e', '#8a2050']) + lg('bus2', ['#5ee6c4', '#1f9a96', '#10506c']) + lg('vitre', ['#fff3c4', '#ffc36a']) + lg('papier', ['#fffaf0', '#e6dcc4']) + halo('h-or', '#ffd98a', 0.6) + halo('h-ve', '#55e69a', 0.55) + halo('h-rg', '#ff5f7e', 0.55) + halo('h-bl', '#7f9cff', 0.45);
  const SOL = (tel) => (tel ? 648 : 478);

  /* ---------- Les pièces de la ligne ---------- */
  /* Une plaque émaillée bleue à liseré crème, centrée. */
  const email = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#02051a', 'rx="12" opacity=".45"') + R(-w / 2, -h / 2, w, h, o.f || U('email'), `rx="12" ${ct(3)}`) + R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 'none', `rx="7" stroke="${o.c || CREME}" stroke-width="2.5"`) + [-1, 1].map((a) => [-1, 1].map((b) => C(a * (w / 2 - 13), b * (h / 2 - 13), 2.5, OR)).join('')).join('');
  /* Une plaque écrite ; « | » passe à la ligne. */
  const pl = (txt, s = 24, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.56 + 52, h = li.length * s * 1.2 + s * 1.05; return email(w, h, o) + T(0, -h / 2 + s * 1.4, txt, { s, f: o.tf || CREME, max: w - 30 }); };
  /* Une feuille de papier, centrée. */
  const feuille = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#02051a', 'rx="8" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('papier'), `rx="8" ${ct(3)}`) + (o.c ? R(-w / 2 + 2, -h / 2 + 2, w - 4, 10, o.c, 'rx="5"') : '');
  const fp = (txt, s = 22, c = BL, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 44, h = li.length * s * 1.22 + s * 1.1; return feuille(w, h, { c }) + T(0, -h / 2 + s * 1.5, txt, { s, f: o.tf || INK, max: w - 24 }); };
  /* Une rangée de palettes qui basculent une à une à l'heure a. */
  const flaps = (txt, a, c = CREME, w = 30, h = 44) => { const N = [...txt].length, x0 = -(N * (w + 2)) / 2; return [...txt].map((ch, i) => G(x0 + i * (w + 2) + w / 2, 0, R(-w / 2, -h / 2, w, h, U('flap'), 'rx="4" stroke="#05060f" stroke-width="2"') + (ch === ' ' ? '' : `<g data-fx="leve" data-a="${(a + i * 0.035).toFixed(2)}" data-d=".25">${T(0, h * 0.24, ch, { s: h * 0.66, f: c, w: 900 })}</g>`) + L(`M${-w / 2} 0H${w / 2}`, '#03040a', 2))).join(''); };
  /* Un bus, roues au sol en (0,0), de longueur l ; il regarde à droite. */
  const bus = (l, o = {}) => { const h = o.h || l * 0.45, r = h * 0.17, nf = Math.max(2, Math.floor((l - 50) / 46)), lw = (l - 44) / nf;
    return EL(0, 2, l * 0.54, 9, '#02051a', 'opacity=".55"') + C(l / 2 + 8, -r * 2.2, 26, U('h-or')) + R(-l / 2, -h - r, l, h, o.f || U('bus'), `rx="${h * 0.2}" ${ct(3.5)}`)
      + many(nf, (i) => R(-l / 2 + 14 + i * lw, -h - r + h * 0.14, lw - 8, h * 0.36, U('vitre'), `rx="6" ${ct(2.5)}`)) + R(-l / 2 + 3, -r - h * 0.34, l - 6, 5, CREME, 'opacity=".9"')
      + (o.nom ? T(0, -r - h * 0.09, o.nom, { s: o.s || 20, f: '#fff', w: 900, max: l - 30 }) : '')
      + [-l * 0.3, l * 0.3].map((x) => G(x, -r, C(0, 0, r, INK) + AMB('spin', o.v || 0, 1, C(0, 0, r * 0.5, '#c9d0f0') + L(`M${-r * 0.4} 0H${r * 0.4}M0 ${-r * 0.4}V${r * 0.4}`, '#3a4470', 3)))).join('') + C(l / 2 - 5, -r - h * 0.22, 5, '#fff3b0'); };
  /* Un maillon de chaîne de face et son lien. */
  const maillon = (w, h) => { const a = (c, e) => R(-w / 2, -h / 2, w, h, 'none', `rx="${Math.min(w, h) / 2}" stroke="${c}" stroke-width="${e}"`); return a(INK, 22) + a(U('acier'), 16); };
  const lienv = (l) => L(`M0 0V${l}`, INK, 20) + L(`M0 0V${l}`, U('acier'), 13);
  const poids = (txt, sous) => L('M-22 0a22 24 0 0 1 44 0', INK, 17) + L('M-22 0a22 24 0 0 1 44 0', U('acier'), 10) + F('M-66 0H66L86 96Q88 108 74 108H-74Q-88 108-86 96z', U('or'), ct(3.5)) + T(0, 36, sous, { s: 20, f: '#5a3408', w: 900 }) + T(0, 88, txt, { s: 44, f: INK, w: 900, max: 140 });
  /* Un lampadaire, le pied en (0,0). */
  const lampadaire = (h) => C(30, -h + 20, 90, U('h-or')) + L(`M0 0V${-h}q0-14 30-14v18`, '#3a4684', 9) + F(`M14 ${-h + 2}h32l8 18h-48Z`, U('fonte'), ct(2.5)) + C(30, -h + 22, 7, '#fff6d0');
  /* Une horloge ronde ; « id » : l'aiguille. */
  const horloge = (r, id) => C(5, 8, r, '#02051a', 'opacity=".45"') + C(0, 0, r, U('or'), ct(3)) + C(0, 0, r * 0.82, CREME) + many(12, (i) => { const a = i * Math.PI / 6; return L(`M${n(Math.cos(a) * r * 0.64)} ${n(Math.sin(a) * r * 0.64)}L${n(Math.cos(a) * r * 0.74)} ${n(Math.sin(a) * r * 0.74)}`, INK, i % 3 ? 2 : 4); }) + `<g data-id="${id}">${L(`M0 ${r * 0.12}V${-r * 0.64}`, RGF, 5)}</g>` + C(0, 0, 6, INK);
  const tourne = ($, id, deg) => { const e = $(id); if (e) e.setAttribute('transform', `rotate(${n(deg % 360)})`); };
  const op = ($, id, v) => { const e = $(id); if (e) e.style.opacity = v; };
  const pose = ($, id, x, y, extra = '') => { const e = $(id); if (e) e.setAttribute('transform', `translate(${n(x)} ${n(y)})${extra}`); };
  /* Un groupe en coordonnées absolues visible de a à z. */
  const acte = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const qui = (x, y, h, a, who, fx = 'rise', o = {}) => IN(x, y, a, perso(who, h), fx, o);
  const bul = (txt, cote, s = 22, c = BL) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.54 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.2 : -l * 0.8, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, CREME, `stroke="${c}" stroke-width="3.5" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, max: l - 20 }); };

  /* ================= La ville de nuit et sa rue ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(97), P = 960;
    const ville = (base, c, o, fen) => { let v = '', f = ''; for (let x = 0; x < P;) { const l = 50 + h() * 70, t = 40 + h() * (tel ? 220 : 150); v += `M${n(x)} ${sol}V${n(base - t)}h${n(l)}V${sol}z`; if (fen) for (let i = 12; i < l - 10; i += 20) for (let j = 16; j < t; j += 26) if (h() > 0.82) f += `M${n(x + i)} ${n(base - t + j)}h6v9h-6z`; x += l + 5; } const un = F(v, c, `opacity="${o}"`) + (f ? F(f, '#ffd98a', 'opacity=".45"') : ''); return un + G(P, 0, un); };
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + many(60, () => C(h() * W, h() * sol * 0.6, 0.8 + h(), '#fff', `opacity="${(0.25 + h() * 0.5).toFixed(2)}"`)) + C(W * 0.8, tel ? 150 : 120, 150, U('h-bl'))
        + `<g data-id="v1">${ville(sol - 60, '#17245a', 0.55, false)}</g><g data-id="v2">${ville(sol + 4, '#121c4a', 0.92, true)}</g>`
        + R(-10, sol - 6, W + 20, 14, '#8ea0dc') + R(-10, sol + 8, W + 20, H - sol, U('rue')) + many(12, (i) => R(i * 90 - 10, sol + (H - sol) * 0.62, 44, 5, OR, 'rx="2" opacity=".45"'))
        + many(10, (i) => L(`M${i * 110} ${sol + 8}L${W / 2 + (i * 110 - W / 2) * 1.35} ${H}`, '#8ea0dc', 1.5, 'opacity=".14"'))
        + G(tel ? -8 : 12, sol, lampadaire(tel ? 300 : 260)) + G(tel ? 488 : 950, sol, K(0, 0, 1, `<g transform="scale(-1 1)">${lampadaire(tel ? 300 : 260)}</g>`)),
      tick(t, $, { k, p, tel }) {
        const av = k ? k - 1 + E.io(p) : 0;
        pose($, 'v1', -((av * 60 + t * 1.5) % 960), 0); pose($, 'v2', -((av * 150 + t * 3) % 960), 0);
      },
    };
  }

  const plans = {};

  /* 1. Le contrat, les quatre promesses au tableau, Albert pâlit. */
  plans['Le stylo en l’air'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const hotel = EL(0, 2, 150, 12, '#02051a', 'opacity=".5"') + R(-120, -260, 240, 260, U('fonte'), ct(3.5)) + R(-134, -276, 268, 20, U('or'), `rx="6" ${ct(3)}`) + many(20, (i) => R(-100 + (i % 5) * 42, -240 + Math.floor(i / 5) * 42, 26, 28, i % 3 ? U('vitre') : '#243060', `rx="4" ${ct(2)}`)) + R(-30, -60, 60, 60, U('vitre'), ct(3)) + L('M0-60V0', INK, 3) + F('M-46-62H46L58-82H-58Z', RGF, ct(3)) + G(0, -308, pl('HÔTELS', 24, { tf: OR }));
    const bx = W / 2 + (tel ? 0 : 0), by = tel ? 118 : 100, pas = tel ? 58 : 54;
    const lignes = [[k.exactes, 'EXACTES', 'zéro erreur'], [k.memes, 'IDENTIQUES', 'toujours'], [k.rapides, 'RAPIDES', 'moins de 2 s'], [k.nuit, 'DISPONIBLES', 'jour et nuit']];
    const bw = tel ? 460 : 620;
    const tableau = G(bx, by + pas * 1.5, R(-bw / 2, -pas * 2 - 8, bw, pas * 4 + 16, U('fonte'), `rx="14" ${ct(4)}`) + R(-bw / 2 + 10, -pas * 2 + 2, bw - 20, pas * 4 - 4, '#080b1c', 'rx="8" stroke="#d29a38" stroke-width="4"'))
      + lignes.map(([a, mot, sous], i) => G(tel ? 140 : bx - 130, by + i * pas, flaps(mot.padEnd(11, ' '), a, OR, tel ? 18 : 24, tel ? 40 : 42)) + IN(tel ? 360 : bx + 170, by + i * pas + 7, a + 0.3, T(0, 0, sous, { s: tel ? 20 : 23, f: CREME, max: tel ? 180 : 220 }), 'fade')).join('');
    const vx = tel ? 100 : 130, ax = tel ? 380 : 830, hp = tel ? 190 : 210;
    const stylo = R(-5, -46, 10, 70, U('or'), `rx="3" ${ct(2.5)}`) + F('M-5 24h10L0 40Z', INK);
    return {
      html: acte(0, k.exactes - 0.4, IN(W / 2, tel ? 120 : 96, 0.1, pl(tel ? 'Une grande chaîne|d’hôtels' : 'Une grande chaîne d’hôtels', 27), 'pop', { z: k.virginie - 0.3 }) + IN(tel ? 240 : 680, sol, 0.1, K(0, 0, tel ? 0.95 : 1, hotel), 'rise', { z: k.virginie - 0.2 })
          + IN(tel ? 330 : 560, tel ? 330 : 270, k.virginie - 0.1, feuille(tel ? 240 : 300, tel ? 300 : 320, { c: BL }) + T(0, -106, 'CONTRAT', { s: 32, f: INK, w: 900 }) + many(6, (i) => R(-(tel ? 90 : 120), -70 + i * 30, (tel ? 180 : 240) - (i % 3) * 30, 9, '#b8a888', 'rx="4"')) + L('M-90 126H60', INK, 3), 'drop')
          + IN(tel ? 212 : 400, tel ? 500 : 340, k.stylo, AMB('sway', 7, 1.6, K(0, 0, 1.5, stylo, -28)), 'pop'))
        + acte(k.exactes - 0.5, k.pale - 0.1, tableau)
        + qui(vx, sol, hp, 0.4, 'virginie', 'gauche') + IN(ax, sol, k.virginie + 0.3, `<g data-id="albert">${perso('albert', hp)}</g>`, 'droite')
        + IN(W / 2, sol, k.client - 0.2, perso('client', tel ? 150 : 140), 'rise', { z: k.signer - 0.3 }) + IN(W / 2 + (tel ? 10 : 30), sol - (tel ? 170 : 136), k.client, bul('Parfait !', 'g', 24, VEF), 'pop', { z: k.pale - 0.2 })
        + `<g data-id="sueur" opacity="0">${[[-34, 20], [38, 34], [-46, 52]].map(([x, y]) => F(`M${ax + x} ${sol - hp + y}q-9 14 0 18t9-4q0-4-9-14Z`, CY, ct(2))).join('')}</g>`
        + IN(tel ? 240 : 480, tel ? 250 : 180, k.pale, fp('Albert devient tout pâle', 24, GR), 'pop', { z: k.promis - 0.6 })
        + IN(ax - 20, sol - hp - 8, k.promis - 0.4, bul(tel ? 'On a promis|quoi, là ?' : 'On a promis quoi, là ?', 'd', 24, RGF), 'pop', { z: k.signer - 0.3 })
        + IN(W / 2, tel ? 190 : 150, k.signer - 0.2, pl(tel ? 'Lesquelles|signer ?' : 'Lesquelles peut-on signer ?', tel ? 34 : 38, { tf: VE }), 'stamp')
        + IN(W / 2, tel ? 340 : 252, k.reecrire - 0.2, pl(tel ? 'Lesquelles|réécrire ?' : 'Lesquelles faut-il réécrire ?', tel ? 34 : 38, { tf: OR }), 'stamp'),
      tick(t, $) {
        const a = $('albert'); if (a) a.style.filter = t > k.pale && t < k.signer ? 'saturate(.35) brightness(1.25)' : 'none';
        op($, 'sueur', t > k.pale && t < k.signer - 0.3 ? 1 : 0);
        pose($, 'sueur', 0, (t * 14) % 10);
      },
    };
  };

  /* 2. L'arrêt de bus : la fréquence, les retards, le taux. */
  plans['L’horaire de bus'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel);
    const ax = tel ? 96 : 190;
    const arret = L('M0 0V-250', INK, 14) + L('M0 0V-250', '#8ea0dc', 7) + G(0, -280, C(0, 0, 34, U('email'), ct(3.5)) + T(0, 9, 'BUS', { s: 22, f: CREME, w: 900 })) + EL(0, 0, 30, 6, '#02051a');
    const panneau = email(tel ? 280 : 330, 150, {}) + T(0, -34, 'HORAIRE', { s: 22, f: OR, w: 900 }) + T(0, 6, 'un bus toutes les', { s: 25, f: CREME }) + T(0, 46, '10 minutes', { s: 40, f: CREME, w: 900 });
    const px = tel ? 286 : 450, py = tel ? 170 : 170;
    const voit = (x, c) => G(x, 0, bus(tel ? 100 : 120, { f: c, h: 56 }));
    const jauge = (() => { const r = tel ? 100 : 104; return email(r * 2 + 50, r + 100) + G(0, 24, L(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0`, '#0c1a40', 24) + L(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0`, VE, 18, 'pathLength="100" stroke-dasharray="95 100"') + `<g data-id="aig">${L(`M0 0H${-r + 16}`, OR, 8)}</g>` + C(0, 0, 13, U('or'), ct(2)) + T(0, 44, '95 bus sur 100 à l’heure', { s: 22, f: CREME, max: r * 2 + 20 })); })();
    return {
      html: IN(ax, sol, k.arret - 0.6, arret, 'rise') + IN(px, py, k.dix - 0.5, panneau, 'pop', { z: k.frequence - 0.4 })
        + IN(W / 2, tel ? 84 : 84, t0 + 0.2, pl('À l’arrêt', 24), 'pop', { z: k.dix - 0.5 })
        + `<g data-id="bus1">${bus(tel ? 200 : 250, { v: 300, nom: 'LIGNE 10' })}</g>`
        + `<g data-id="jam" opacity="0">${voit(0, U('fonte'))}${voit(tel ? 104 : 126, U('bus2'))}${voit(tel ? 208 : 252, U('fonte'))}</g>`
        + IN(W / 2, tel ? 330 : 286, k.bouchon - 0.1, pl(tel ? '« jamais d’embouteillage »' : '« jamais d’embouteillage »', 23, { f: '#6a1a38' }), 'pop', { z: k.frequence - 0.4 }) + IN(W / 2 + (tel ? 200 : 200), tel ? 294 : 286, k.bouchon + 0.4, ko(30), 'stamp', { z: k.frequence - 0.4 })
        + IN(W / 2, tel ? 400 : 348, k.circulation, fp('pas sa circulation', 22, RGF), 'rise', { z: k.frequence - 0.4 })
        + IN(px, tel ? 130 : 110, k.frequence - 0.2, pl('1. une fréquence', 25, { l: tel ? 280 : 330 }), 'droite', { z: k.claude - 0.3 })
        + IN(px, tel ? 196 : 176, k.retards - 0.2, pl('2. ses retards comptés', 25, { l: tel ? 280 : 330 }), 'droite', { z: k.claude - 0.3 })
        + IN(px, tel ? 262 : 242, k.taux - 0.2, pl('3. un taux', 25, { l: tel ? 280 : 330, tf: VE }), 'droite', { z: k.claude - 0.3 })
        + IN(tel ? 240 : 760, tel ? 420 : 190, k.retards + 0.3, jauge, 'pop', { z: k.claude - 0.3 })
        + IN(tel ? 410 : 894, tel ? 500 : 290, k.verifier, ok(36) , 'stamp', { z: k.claude - 0.3 })
        + IN(tel ? 240 : 760, tel ? 520 : 318, k.verifier - 0.2, fp('ça se vérifie', 24, VEF), 'rise', { z: k.claude - 0.3 })
        + IN(tel ? 290 : 620, sol, k.claude - 0.3, perso('robot', tel ? 190 : 220), 'droite')
        + IN(tel ? 270 : 660, tel ? 190 : 170, k.claude, feuille(tel ? 300 : 360, 200, { c: BL }) + T(0, -50, 'Avec Claude,', { s: 26, f: INK }) + T(0, -6, 'tu écris des', { s: 30, f: INK }) + T(0, 46, 'horaires de bus', { s: 38, f: BL, w: 900, max: tel ? 270 : 330 }), 'stamp'),
      tick(t, $) {
        /* le bus passe, puis attend dans le bouchon, puis repart */
        const a = pr(t, t0 + 0.4, 3.4, E.out), s = pr(t, k.frequence - 0.6, 1.6, E.in), x = lerp(-180, tel ? 250 : 420, a) + s * (W + 100);
        pose($, 'bus1', x, sol + (tel ? 24 : 16));
        const j = pr(t, k.pas - 0.2, 1.2, E.out), jx = lerp(W + 130, tel ? 390 : 640, j) + pr(t, k.frequence - 0.6, 1.2, E.in) * W;
        pose($, 'jam', jx, sol + (tel ? 24 : 16) + Math.sin(t * 18) * 1.2); op($, 'jam', t > k.pas - 0.2 && t < k.frequence + 0.8 ? 1 : 0);
        tourne($, 'aig', lerp(0, 171, pr(t, k.taux - 0.2, 1.4, E.io)));
      },
    };
  };

  /* 3. La promesse posée sur trois piliers : le code, la mesure, quelqu'un d'autre. */
  plans['Sur quoi tu t’appuies ?'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel);
    const xs = tel ? [90, 240, 390] : [180, 480, 780], top = tel ? 220 : 190, hp = sol - top, w = tel ? 140 : 240;
    const pilier = (i, c) => G(0, 0, R(-w * 0.18, -hp, w * 0.36, hp, U('fonte'), ct(3.5)) + R(-w * 0.28, -hp - 4, w * 0.56, 20, U('or'), `rx="5" ${ct(3)}`) + R(-w * 0.3, -18, w * 0.6, 18, U('or'), `rx="5" ${ct(3)}`) + R(-w * 0.09, -hp + 22, 6, hp - 48, c, 'rx="3" opacity=".8"'));
    const dalle = R(-(tel ? 226 : 430), -30, tel ? 452 : 860, 60, U('email'), `rx="12" ${ct(4)}`) + T(0, 11, 'LA PROMESSE', { s: 30, f: CREME, w: 900, p: 'letter-spacing="4"' });
    const barriere = R(-w * 0.44, -96, 22, 96, U('or'), `rx="5" ${ct(3)}`) + R(w * 0.3, -50, 20, 50, U('fonte'), ct(2.5)) + `<g transform="translate(${-w * 0.36} -84)"><g data-id="barre">${R(0, -9, w * 0.8, 18, '#fff', `rx="9" ${ct(3)}`)}${many(4, (i) => R(14 + i * w * 0.19, -8, w * 0.08, 16, RGF))}</g></g>`;
    const cadran = (() => { const r = tel ? 58 : 70; return C(0, -r * 0.55, r + 10, U('fonte'), ct(3.5)) + C(0, -r * 0.55, r - 2, CREME) + G(0, -r * 0.4, L(`M${-r * 0.75} 0A${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.75} 0`, '#c9c0e0', 12) + L(`M${-r * 0.75} 0A${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.75} 0`, VEF, 12, 'pathLength="100" stroke-dasharray="97 100"') + `<g data-id="aig">${L(`M0 0H${-r * 0.65}`, RGF, 6)}</g>` + C(0, 0, 8, INK)) + T(0, r * 0.2 - r * 0.2 + 22, '97/100', { s: tel ? 20 : 26, f: INK, w: 900 }); })();
    const nuage = AMB('bob', 5, 3, F('M-62 8C-84 8-82-30-52-30C-48-60-2-68 12-38C28-62 70-50 62-22C88-26 90 8 66 8Z', '#c8d4ff', ct(3.5)) + T(0, -10, 'un tiers', { s: 21, f: INK }));
    const noms = [['ton CODE', '« jamais »', VE], ['une MESURE', 'un taux', OR], ['un AUTRE', 'pas plus que lui', CY]];
    const tags = noms.map(([nom, q, c], i) => { const a = [k.code, k.mesure, k.autre][i], b = [k.jamais, k.taux, k.plus][i]; return IN(xs[i], tel ? 402 : 254, a - 0.1, pl(tel ? nom.replace(' ', '|') : nom, tel ? 22 : 28, { l: w - 6 }), 'drop') + IN(xs[i], tel ? 480 : 314, b, fp(tel ? q.replace(' que ', '|que ') : q, tel ? 20 : 24, c === VE ? VEF : c === OR ? '#b07c14' : BL, { l: w - (tel ? 6 : 30) }), 'stamp'); }).join('');
    return {
      html: xs.map((x, i) => IN(x, sol, [k.code, k.mesure, k.autre][i] - 0.3, pilier(i, [VE, OR, CY][i]), 'leve') + IN(x, sol - hp / 2, t0 + 0.6 + i * 0.25, T(0, 20, '?', { s: 90, f: OR, w: 900 }), 'pop', { z: [k.code, k.mesure, k.autre][i] - 0.4 })).join('')
        + IN(W / 2, top - 34, t0 + 0.3, dalle, 'drop') + IN(W / 2, tel ? 110 : 96, k.quoi - 0.4, pl('Elle s’appuie sur quoi ?', 26, { tf: OR }), 'pop', { z: k.code - 0.4 }) + IN(W / 2, tel ? 110 : 96, k.code - 0.3, pl('Trois réponses', 26), 'pop')
        + tags
        + IN(xs[0], sol, k.cent - 0.3, barriere, 'rise') + `<g data-id="euros" opacity="0">${piece(22)}${T(0, -30, '> 100 €', { s: 20, f: OR })}</g>` + IN(xs[0], sol - 140, k.refuse + 0.3, ko(22), 'stamp', { z: k.mesure })
        + IN(xs[1], sol - 24, k.fois - 0.8, cadran, 'pop')
        + IN(xs[2], sol - (tel ? 56 : 30), k.cloud - 0.2, K(0, 0, tel ? 1 : 0.8, nuage), 'pop')
        + IN(tel ? 390 : 830, tel ? 632 : 500, k.panne - 0.2, fp(tel ? 'sauf panne|prévue' : 'sauf panne prévue', tel ? 20 : 22, VEF), 'pop'),
      tick(t, $) {
        const p = cl((t - k.cent) / 1.1), q = pr(t, k.refuse + 0.2, 0.6);
        pose($, 'euros', lerp(xs[0] - w * 0.6, xs[0] - w * 0.4, p) - q * 26, sol - 90 + Math.sin(q * Math.PI) * -40 + q * 50); op($, 'euros', t > k.cent && t < k.mesure + 0.5 ? 1 : 0);
        tourne($, 'barre', -70 * (1 - pr(t, k.refuse - 0.1, 0.35, E.back)) );
        tourne($, 'aig', 175 * pr(t, k.fois - 0.6, 1.2, E.io));
      },
    };
  };

  /* 4. Trois cents tickets verts, puis le mois entier. */
  plans['Zéro erreur'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.mois - 0.3, b3 = k.docs - 0.3, b4 = k.question - 0.3;
    const cols = tel ? 15 : 25, lig = 300 / cols, pas = tel ? 27 : 19, gx = W / 2 - ((cols - 1) * pas) / 2, gy = tel ? 190 : 170;
    const grille = (c, id) => many(300, (i) => R(gx + (i % cols) * pas - pas * 0.38, gy + Math.floor(i / cols) * pas * (tel ? 0.86 : 0.9), pas * 0.76, pas * 0.62, c, `rx="3" data-id="${id}${i}" opacity="0"`));
    /* Le mois : 50 000 questions, un carré = 100 ; 5 en rouge = 500. */
    const mc = tel ? 20 : 40, mp = tel ? 21 : 19, mx = W / 2 - ((mc - 1) * mp) / 2, my = tel ? 200 : 200, rouges = new Set([37, 139, 248, 361, 442]);
    const mois = many(500, (i) => R(mx + (i % mc) * mp - 7, my + Math.floor(i / mc) * (tel ? 13 : 17), 14, tel ? 10 : 12, rouges.has(i) ? RG : '#3a4a86', `rx="2"`));
    const bw = tel ? 420 : 560, by = tel ? 330 : 290;
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.zero, pl('Promesse 1 : zéro erreur', 28), 'stamp', { z: k.prouve - 0.3 })
          + IN(W / 2, tel ? 102 : 96, k.prouve - 0.2, pl(tel ? '300 essais sans faute|ne prouvent pas zéro' : '300 essais sans faute ne prouvent pas zéro', 26, { tf: OR }), 'stamp')
          + grille(VE, 'g') + IN(W / 2, tel ? 530 : 432, k.vrai, fp(tel ? 'le vrai taux : peut-être|encore 1 erreur sur 100' : 'le vrai taux peut encore être de 1 erreur sur 100', 23, RGF), 'rise')
          + qui(tel ? 90 : 88, sol, tel ? 110 : 150, k.test - 0.4, 'virginie', 'gauche', { z: k.prouve - 0.2 }) + IN(tel ? 320 : 330, tel ? 560 : 440, k.faute - 0.3, fp('300 questions, 0 faute', 22, VEF), 'pop', { z: k.prouve - 0.2 }))
        + acte(b2, b3, IN(W / 2, tel ? 100 : 96, k.mois, pl('50 000 questions par mois', 28), 'pop') + IN(W / 2, tel ? 152 : 150, k.mois + 0.5, T(0, 0, 'un carré = 100 questions', { s: 20, f: CREME }), 'fade') + `<g data-fx="fade" data-a="${k.mois}">${mois}</g>`
          + IN(W / 2, tel ? 590 : 474, k.cinqcents - 0.2, pl('1 sur 100 = 500 erreurs', 30, { f: '#7a1c3a' }), 'stamp'))
        + acte(b3, b4, IN(W / 2, tel ? 110 : 96, k.docs - 0.1, pl(tel ? 'Bons documents|+ citations' : 'Bons documents + citations', 28), 'pop')
          + IN(tel ? 120 : 200, tel ? 260 : 250, k.docs, feuille(120, 150, { c: BL }) + many(5, (i) => R(-42, -42 + i * 22, 84 - (i % 2) * 20, 8, '#b8a888', 'rx="3"')), 'drop') + IN(tel ? 360 : 760, tel ? 260 : 250, k.citations, feuille(130, 150, { c: '#b07c14' }) + T(0, 14, '« … »', { s: 50, f: INK }), 'drop')
          + G(W / 2, by + (tel ? 130 : 110), R(-bw / 2, -30, bw, 60, '#080b1c', `rx="30" stroke="#d29a38" stroke-width="4"`) + `<g data-id="jauge">${R(-bw / 2 + 8, -22, 1, 44, RG, 'rx="20"')}</g>` + T(0, -48, 'les inventions', { s: 24, f: CREME }))
          + IN(W / 2, tel ? 580 : 476, k.annule - 0.2, pl('ça réduit, ça n’annule pas', 25, { tf: OR }), 'stamp'))
        + acte(b4, null, IN(W / 2, tel ? 110 : 96, k.question, pl(tel ? 'Et vos conseillers ?|Combien d’erreurs ?' : 'Vos conseillers se trompent combien de fois ?', 27, { tf: OR }), 'stamp')
          + G(W / 2, tel ? 300 : 230, F('M-14 0H14L28 190H-28Z', U('or'), ct(3)) + R(-70, 188, 140, 18, U('fonte'), `rx="6" ${ct(3)}`) + `<g data-id="fleau">${L(`M${tel ? -150 : -240} 0H${tel ? 150 : 240}`, INK, 18)}${L(`M${tel ? -150 : -240} 0H${tel ? 150 : 240}`, U('acier'), 11)}</g>` + C(0, 0, 14, U('or'), ct(3)))
          + [-1, 1].map((s, i) => `<g data-id="pan${i}">${L('M0 0L-56 92M0 0L56 92', GR, 3)}${EL(0, 96, 72, 13, U('or'), ct(3))}${G(0, 92, perso(i ? 'robot' : 'expert', tel ? 100 : 108))}</g>`).join('')
          + IN(tel ? 110 : 240, tel ? 540 : 470, k.conseillers, pl('le processus actuel', 21), 'rise') + IN(tel ? 360 : 720, tel ? 540 : 470, k.conseillers + 0.4, pl('l’assistant', 22), 'rise')
          + IN(W / 2, tel ? 620 : 158, k.comparer - 0.2, fp(tel ? 'la bonne référence :|eux' : 'la bonne référence : eux', 25, VEF), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 300; i++) { op($, 'g' + i, t > k.test - 0.3 + i * 0.007 || t > t0 + 0.9 + i * 0.004 ? (t > k.test - 0.3 + i * 0.007 ? 1 : 0.22) : 0); }
        const j = $('jauge'); if (j) j.firstChild.setAttribute('width', n((bw - 16) * (1 - 0.8 * pr(t, k.citations, 2.2, E.io))));
        const a = Math.sin((t - k.question) * 2.2) * 7 * (1 - pr(t, k.comparer - 0.5, 2, E.io) * 0.7), lx = tel ? 150 : 240, cy = tel ? 300 : 230;
        tourne($, 'fleau', a);
        for (const i of [0, 1]) { const s = i ? 1 : -1, r = (a * Math.PI) / 180; pose($, 'pan' + i, W / 2 + s * lx * Math.cos(r), cy + s * lx * Math.sin(r)); }
      },
    };
  };

  /* 5. Deux bulles, puis trois machines. */
  plans['Toujours pareil'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.decision - 0.4;
    const x = tel ? [240, 240, 240] : [170, 480, 790], y = tel ? [262, 434, 606] : [450, 450, 450];
    const socle = (titre, c) => (tel ? R(-226, -80, 452, 160, U('fonte'), `rx="16" ${ct(3.5)}`) + R(-216, -70, 432, 140, '#0c1334', `rx="10" stroke="${c}" stroke-width="3"`) : R(-142, -300, 284, 300, U('fonte'), `rx="18" ${ct(3.5)}`) + R(-130, -288, 260, 276, '#0c1334', `rx="12" stroke="${c}" stroke-width="3"`)) + T(tel ? 0 : 0, tel ? -40 : -248, titre, { s: tel ? 26 : 28, f: c, w: 900, max: tel ? 420 : 240 });
    /* 1 : le dossier entre, le programme applique la règle. */
    const regle = (a, b) => { const dy = tel ? 8 : -120; return IN(tel ? -150 : -76, dy, a, R(-42, -26, 84, 52, U('papier'), `rx="5" ${ct(3)}`) + R(-42, -34, 30, 10, U('or'), ct(2)) + T(0, 8, 'dossier', { s: 20, f: INK, max: 80 }), 'gauche') + IN(0, dy, a + 0.2, T(0, 12, '→', { s: 36, f: CREME }), 'fade') + IN(tel ? 110 : 66, dy, b, AMB('spin', 40, 1, many(8, (i) => R(-7, -50, 14, 18, U('or'), `${ct(2)} transform="rotate(${i * 45})"`)) + C(0, 0, 38, U('or'), ct(3)) + C(0, 0, 13, '#0c1334')), 'pop') + IN(tel ? 40 : 0, tel ? 72 : -40, b + 0.2, T(0, 0, 'le programme décide', { s: tel ? 20 : 21, f: CREME, max: tel ? 300 : 240 }), 'fade'); };
    const resert = (a, b) => { const dy = tel ? 18 : -140; return IN(tel ? -90 : 0, dy, a, feuille(tel ? 150 : 170, 60) + T(0, 8, 'réponse écrite', { s: 20, f: INK, max: 140 }), 'rise') + IN(tel ? -30 : 66, dy - 16, b, ok(22), 'stamp') + many(3, (i) => IN(tel ? 70 + i * 52 : -70 + i * 70, tel ? dy : -76, k.ressers + i * 0.3, feuille(tel ? 44 : 52, 56) + L('M-12-8H12M-12 6H8', '#8a6a8a', 4), 'drop')) + IN(0, tel ? 66 : -26, k.ressers + 0.4, T(0, 0, 'resservie, au mot près', { s: 20, f: CREME }), 'fade'); };
    const taux = () => { const dy = tel ? 38 : -82, r = tel ? 44 : 78; return G(tel ? -80 : 0, dy, L(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0`, '#3a4a86', 16) + `<g data-id="arc">${L(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0`, VE, 16, 'pathLength="100" stroke-dasharray="0 100"')}</g>` + `<g data-id="aig">${L(`M0 0H${-r + 14}`, OR, 7)}</g>` + C(0, 0, 10, U('or'), ct(2))) + IN(tel ? 110 : 0, tel ? 30 : -32, k.taux, T(0, 0, 'un taux mesuré', { s: 22, f: CREME }), 'pop'); };
    const acteur = (i, a, corps) => IN(x[i], y[i], a, corps, tel ? 'droite' : 'rise');
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, t0 + 0.4, pl(tel ? 'Promesse 2 :|toujours la même réponse' : 'Promesse 2 : toujours la même réponse', 26), 'stamp', { z: k.client - 0.3 })
          + qui(tel ? 110 : 200, sol, tel ? 180 : 230, k.ami - 0.5, 'client', 'gauche') + qui(tel ? 370 : 760, sol, tel ? 180 : 230, k.ami - 0.3, 'employe', 'droite')
          + IN(tel ? 130 : 250, tel ? 440 : 230, k.ami + 0.4, bul('Tu viens ?', 'g', 24), 'pop', { z: k.client - 0.3 })
          + IN(tel ? 390 : 730, tel ? 280 : 250, k.pareil, bul('Oui, j’arrive !', 'd', 24, VEF), 'pop', { z: k.client - 0.3 })
          + IN(tel ? 390 : 730, tel ? 360 : 340, k.mots, bul('Bien sûr, je suis là.', 'd', 22, VEF), 'pop', { z: k.client - 0.3 })
          + IN(W / 2, tel ? 190 : 170, k.mots + 0.6, fp(tel ? 'pareil…|pas les mêmes mots' : 'pareil, pas les mêmes mots', 24, '#b07c14'), 'rise', { z: k.client - 0.3 })
          + IN(W / 2, tel ? 140 : 150, k.client - 0.1, pl(tel ? '« Pareil »,|ça veut dire quoi ?' : '« Pareil », ça veut dire quoi ?', 36, { tf: OR }), 'stamp') + IN(W / 2, tel ? 320 : 290, k.client + 0.4, T(0, 0, '?', { s: 130, f: OR, w: 900 }), 'pop'))
        + acte(b2, null, IN(W / 2, tel ? 100 : 96, k.decision, pl('Un mot, trois machines', 28), 'pop', { z: k.trois - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.trois - 0.2, pl(tel ? '« Pareil » :|trois machines différentes' : '« Pareil » : trois machines différentes', tel ? 22 : 28, { tf: OR }), 'stamp')
          + (tel ? y : x).map((_, i) => IN(x[i], y[i], k.decision - 0.1 + i * 0.15, (tel ? R(-226, -80, 452, 160, '#0c1334', `rx="16" stroke="#3a4a86" stroke-width="4" stroke-dasharray="14 10"`) : R(-142, -300, 284, 300, '#0c1334', `rx="18" stroke="#3a4a86" stroke-width="4" stroke-dasharray="14 10"`)) + T(0, tel ? 22 : -130, '?', { s: 70, f: '#8f9ac4', w: 900 }), 'fade', { z: [k.decision - 0.2, k.virgule - 0.9, k.sens - 0.2][i] })).join('')
          + acteur(0, k.decision - 0.2, socle('la même décision', VE) + regle(k.dossier, k.regle - 0.2))
          + acteur(1, k.virgule - 0.9, socle('les mêmes mots', CY) + resert(k.virgule, k.valider))
          + acteur(2, k.sens - 0.2, socle('le même sens', OR) + taux())),
      tick(t, $) { const p = pr(t, k.taux - 0.4, 1.2, E.io); tourne($, 'aig', 150 * p + Math.sin(t * 3) * 3 * p); const a = $('arc'); if (a) a.firstChild.setAttribute('stroke-dasharray', `${n(83 * p)} 100`); },
    };
  };

  /* 6. La ligne des six secondes, puis le premier mot et le fallback. */
  plans['Deux secondes'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.autre - 0.4, b3 = k.minuterie - 0.4;
    const x0 = tel ? 30 : 80, x1 = tel ? 450 : 880, u = (x1 - x0) / 6, ly = tel ? 400 : 340;
    const seg = (a, b, c, quand, nom, dur, i) => DRAW(`M${x0 + a * u} ${ly}H${x0 + b * u}`, c, 22, quand - 0.2, 0.9) + IN(x0 + ((a + b) / 2) * u, ly + (tel ? 60 : 56) + (tel && i === 2 ? 0 : 0), quand, pl(`${nom}|${dur}`, 22, { l: tel ? (i === 1 ? 160 : 96) : (i === 1 ? 220 : 120) }), 'drop');
    const arretp = (s) => C(x0 + s * u, ly, 15, CREME, ct(4));
    const cx = W / 2;
    return {
      html: acte(0, b2, IN(cx, tel ? 100 : 96, k.deux - 0.4, pl('Promesse 3 : deux secondes', 28), 'stamp', { z: k.six - 0.3 }) + IN(cx, tel ? 100 : 96, k.six - 0.2, pl('Six secondes', 40, { tf: RG }), 'stamp')
          + IN(cx, tel ? 240 : 210, t0 + 0.8, horloge(tel ? 72 : 66, 'h6'), 'pop') + L(`M${x0} ${ly}H${x1}`, '#3a4a86', 22, 'opacity=".8"') + IN(cx, ly - 44, k.addition - 0.2, T(0, 0, 'l’addition', { s: 24, f: CREME }), 'fade')
          + seg(0, 1, '#9a82ee', k.lit, 'Lire', '1 s', 0) + seg(1, 5, OR, k.ecrit, 'Écrire', '4 s', 1) + seg(5, 6, CY, k.stock, 'Stock', '1 s', 2)
          + [0, 1, 5, 6].map(arretp).join('') + `<g data-id="petit">${bus(tel ? 90 : 110, { v: 300 })}</g>`
          + IN(tel ? 240 : 300, tel ? 560 : 462, k.vite - 0.2, fp('« réponds vite »', 26, RGF), 'rise') + IN(tel ? 390 : 480, tel ? 560 : 462, k.vite + 0.8, ko(28), 'stamp') + IN(tel ? 240 : 700, tel ? 620 : 462, k.vite + 1.1, T(0, 8, 'ne change rien', { s: 26, f: RG }), 'fade'))
        + acte(b2, b3, IN(cx, tel ? 96 : 96, k.autre - 0.2, pl('Promets autre chose', 28), 'pop', { z: k.ttft - 0.3 })
          + IN(cx, tel ? 130 : 110, k.ttft - 0.2, pl('Time to first token', 38, { tf: OR, l: tel ? 440 : 520 }), 'stamp') + IN(cx, tel ? 192 : 176, k.ttft + 0.4, T(0, 0, 'le temps avant le premier mot', { s: 23, f: CREME }), 'fade')
          + IN(tel ? 240 : 250, tel ? 300 : 320, k.premier - 0.3, horloge(tel ? 74 : 104, 'h7') + T(0, tel ? 110 : 142, '2 secondes', { s: 30, f: CREME }), 'pop')
          + IN(tel ? 120 : 590, tel ? sol : 420, k.premier, perso('robot', tel ? 150 : 200), 'rise') + IN(tel ? 150 : 620, tel ? sol - 148 : 250, k.premier + 0.5, bul('Bonjour…', 'g', 28), 'pop')
          + IN(tel ? 348 : 820, tel ? 520 : 374, k.fois - 0.9, pl('95 fois|sur 100', 34, { tf: VE }), 'stamp'))
        + acte(b3, null, IN(cx, tel ? 96 : 96, k.minuterie, pl('Les jours sans : une minuterie', 25), 'pop', { z: k.fallback - 0.3 })
          + IN(cx, tel ? 130 : 110, k.fallback - 0.2, pl('Fallback', 44, { tf: OR, l: 300 }), 'stamp') + IN(cx, tel ? 196 : 180, k.fallback + 0.3, T(0, 0, 'la réponse de secours', { s: 24, f: CREME }), 'fade')
          + IN(tel ? 130 : 240, tel ? 330 : 310, k.minuterie + 0.2, horloge(tel ? 86 : 104, 'h8') + T(0, tel ? 124 : 144, '10 secondes', { s: 28, f: CREME }), 'pop')
          + IN(tel ? 360 : 610, tel ? 350 : 310, k.secours - 0.2, feuille(tel ? 190 : 260, 150, { c: VEF }) + T(0, -14, 'réponse de|secours', { s: 25, f: INK }) + T(0, 52, 'prête d’avance', { s: 20, f: '#5a4a78' }), 'droite')
          + IN(tel ? cx : 620, tel ? 570 : 456, k.garantir - 0.4, pl('ton code peut le garantir', 26, { tf: VE }), 'stamp') + IN(tel ? 420 : 820, tel ? 490 : 440, k.garantir, ok(30), 'stamp')),
      tick(t, $) {
        const s = t < k.lit - 0.2 ? 0 : t < k.ecrit - 0.2 ? pr(t, k.lit - 0.2, 0.9, E.io) : t < k.stock - 0.2 ? 1 + 4 * pr(t, k.ecrit - 0.2, 0.9, E.io) : 5 + pr(t, k.stock - 0.2, 0.9, E.io);
        pose($, 'petit', x0 + s * u, ly - 18); tourne($, 'h6', s * 36); tourne($, 'h7', 12 * pr(t, k.premier, 1.2, E.io)); tourne($, 'h8', 60 * cl((t - k.minuterie - 0.3) / Math.max(1, k.secours - k.minuterie - 0.5)));
      },
    };
  };

  /* 7. Le dossier préparé en trois minutes attend derrière le volet de Léon. */
  plans['Le samedi soir'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b3 = k.coupe - 0.4;
    const gx = tel ? 350 : 680, rx = tel ? 110 : 230;
    const guichet = EL(0, 2, 150, 10, '#02051a', 'opacity=".5"') + R(-130, -290, 260, 290, U('fonte'), `rx="10" ${ct(4)}`) + R(-106, -246, 212, 156, U('vitre'), ct(3.5)) + G(0, -88, perso('leon', 156)) + `<g data-id="volet" transform="scale(1 0)">${R(-106, 0, 212, 156, U('acier'), ct(3.5))}</g>`;
    const volet = many(9, (i) => L(`M-104 ${14 + i * 16}H104`, '#4a5488', 3));
    const dossier = R(-40, -54, 80, 62, U('or'), `rx="6" ${ct(3)}`) + R(-40, -64, 34, 14, U('or'), ct(2.5)) + R(-30, -40, 60, 36, U('papier'), `rx="3" ${ct(2)}`) + L('M-20-28h40M-20-16h28', '#8a6a8a', 3);
    return {
      html: acte(0, b3, IN(W / 2, tel ? 100 : 96, k.phrase - 0.4, pl(tel ? '« tout litige traité en 1 h,|jour et nuit »' : '« tout litige traité en une heure, jour et nuit »', 25, { f: '#6a1a38' }), 'stamp')
          + IN(rx, sol, t0 + 0.8, perso('robot', tel ? 170 : 200), 'gauche') + IN(gx, sol, k.signature - 0.8, guichet, 'rise')
          + IN(gx, sol - 316, k.signature, pl('la signature de Léon', 22, { l: 260 }), 'pop', { z: k.bosse - 0.2 })
          + IN(gx, sol - 316, k.bosse, pl('9 h à 17 h', 28, { tf: OR }), 'stamp') + IN(gx, sol - 44, k.apres, pl('fermé', 30, { f: '#7a1c3a' }), 'stamp')
          + IN(rx + (tel ? 20 : 30), tel ? 250 : 220, k.prepare, fp('préparé en 3 min', 24, VEF), 'pop', { z: k.bosse - 0.2 })
          + `<g data-id="doss" opacity="0">${dossier}</g>`
          + `<g data-id="cal">${IN(rx, tel ? 210 : 220, k.samedi - 0.2, email(150, 130, { f: U('papier'), c: INK }) + R(-68, -58, 136, 34, RGF, 'rx="6"') + `<g data-id="sam">${T(0, -33, 'SAMEDI', { s: 24 })}${T(0, 24, 'soir', { s: 34, f: INK })}</g><g data-id="lun" opacity="0">${T(0, -33, 'LUNDI', { s: 24 })}${T(0, 24, '9 h', { s: 38, f: INK, w: 900 })}</g>`, 'drop')}</g>`
          + IN(tel ? 240 : 450, tel ? 340 : 300, k.rapide - 0.4, fp(tel ? 'le modèle le plus rapide|n’y change rien' : 'le modèle le plus rapide n’y change rien', 21, RGF), 'rise'))
        + acte(b3, null, IN(W / 2, tel ? 100 : 96, k.coupe - 0.1, pl('Coupe la promesse en deux', 28, { tf: OR }), 'stamp')
          + IN(tel ? 240 : 250, tel ? 270 : 300, k.recu - 0.3, email(tel ? 420 : 400, tel ? 220 : 300) + T(0, tel ? -62 : -96, 'REÇU ET PRÉPARÉ', { s: 28, f: VE, w: 900, max: 380 }) + T(0, tel ? -22 : -52, 'à toute heure', { s: 28, f: CREME }) + K(tel ? -120 : 0, tel ? 100 : 130, tel ? 0.42 : 0.62, perso('robot', 200)) + G(tel ? 80 : 110, tel ? 60 : 70, dossier) + C(tel ? 170 : -120, tel ? 50 : 40, 22, '#fff3b0') , 'gauche')
          + IN(tel ? 240 : 710, tel ? 530 : 300, k.signe - 0.3, email(tel ? 420 : 400, tel ? 220 : 300, { f: '#5a3a14' }) + T(0, tel ? -62 : -96, 'SIGNÉ', { s: 32, f: OR, w: 900 }) + T(0, tel ? -22 : -52, 'aux heures d’ouverture', { s: 27, f: CREME, max: 380 }) + K(tel ? -90 : -60, tel ? 100 : 130, tel ? 0.44 : 0.62, perso('leon', 200)) + G(tel ? 80 : 80, tel ? 40 : 60, horloge(tel ? 40 : 52, 'h9')) , 'droite')),
      tick(t, $) {
        const v = $('volet'); if (v) { const q = pr(t, k.apres, 0.5, E.in); v.setAttribute('transform', `translate(0 -246) scale(1 ${q.toFixed(3)})`); if (!v.dataset.v) { v.dataset.v = 1; v.innerHTML += volet; } }
        const p = pr(t, k.prepare, 1.2, E.io), q = pr(t, k.signature, 1.2, E.io);
        pose($, 'doss', lerp(rx + (tel ? 70 : 100), gx - (tel ? 110 : 160), q), sol - (tel ? 30 : 40) - Math.sin(q * Math.PI) * 70); op($, 'doss', p > 0 && t < b3 ? 1 : 0);
        const l = t > k.lundi; op($, 'sam', l ? 0 : 1); op($, 'lun', l ? 1 : 0); tourne($, 'h9', t * 40);
      },
    };
  };

  /* 8. Quatre bus, une chaîne au portique, puis le ticket. */
  plans['Quatre correspondances'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.service - 0.4, b3 = k.solution - 0.4;
    const noms = [[k.porte, 'la porte|d’entrée', U('bus2')], [k.recherche, 'la|recherche', U('fonte')], [k.fichier, 'le fichier|clients', U('bus2')], [k.modele, 'le|modèle', U('bus')]];
    const pos = (i) => (tel ? [i % 2 ? 340 : 140, 250 + i * 104] : [135 + i * 230, 360]);
    const quatre = noms.map(([a, nom, f], i) => { const [x, y] = pos(i); return IN(x, y, a - 0.25, bus(tel ? 180 : 206, { f, h: tel ? 72 : 88, v: 60 }) + G(0, tel ? -54 : -58, T(0, 0, nom.replace('|', ' '), { s: 21, f: '#fff', w: 900, max: tel ? 160 : 190, p: `stroke="${INK}" stroke-width="5" paint-order="stroke"` })), 'gauche') + IN(x, y - (tel ? 88 : 128), k.ponctuel + i * 0.15, ok(tel ? 17 : 22), 'pop') + (tel ? '' : IN(x, 420, k.tous + i * 0.1, fp(String(i + 1), 24, BL, { l: 60 }), 'drop')); }).join('');
    const cw = tel ? 86 : 110, ch = 58, chx = tel ? 120 : 240, cy0 = tel ? 160 : 100;
    const chaine = G(chx, cy0 - 20, R(-90, -22, 180, 22, U('fonte'), `rx="6" ${ct(3)}`)) + many(4, (i) => G(chx, cy0 + 24 + i * 64, (i ? G(0, -44, lienv(22)) : '') + `<g data-id="m${i}">${maillon(cw + 30, ch - 16)}${T(0, 8, '99,9', { s: 22, f: VE, w: 900 })}</g>`)) + G(chx, cy0 + 240, lienv(22)) + G(chx, cy0 + 268, `<g data-id="poids">${K(0, 0, tel ? 0.9 : 1, poids('99,6', 'les 4'))}</g>`);
    const barre = (x, y, a, titre, val, frac, c) => IN(x, y, a, email(tel ? 200 : 210, 130) + T(0, -30, titre, { s: 20, f: CREME, max: 180 }) + T(0, 30, val, { s: 40, f: c, w: 900, max: 180 }) + R(-80, 44, 160 * frac, 10, c, 'rx="5"'), 'pop');
    const borne = EL(0, 2, 60, 8, '#02051a') + R(-52, -170, 104, 170, U('bus'), `rx="18" ${ct(3.5)}`) + R(-34, -140, 68, 34, '#0c1334', `rx="6" ${ct(2.5)}`) + T(0, -116, 'TICKET', { s: 20, f: OR }) + R(-34, -86, 68, 8, INK, 'rx="4"');
    const tk = (txt) => F('M-40-50H40V50L26 42 13 50 0 42-13 50-26 42-40 50Z', CREME, ct(2.5)) + T(0, -14, 'N°', { s: 20, f: '#6a3c6a' }) + T(0, 24, txt, { s: 30, f: INK, w: 900 });
    return {
      html: acte(0, b2, IN(W / 2, tel ? 96 : 96, k.jour - 0.2, pl('Jour et nuit', 30), 'pop', { z: k.tous - 0.3 }) + IN(W / 2, tel ? 96 : 96, k.tous - 0.2, pl('Il te les faut tous les quatre', 26, { tf: OR }), 'stamp', { z: k.retards - 0.2 }) + IN(W / 2, tel ? 96 : 96, k.retards - 0.1, pl('Les petits retards s’additionnent', 24, { tf: RG }), 'stamp')
          + IN(W / 2, tel ? 142 : 162, k.quatre - 0.3, T(0, 0, 'ta question prend quatre bus', { s: 24, f: CREME }), 'fade') + `<g data-id="file">${IN(tel ? 240 : 480, tel ? 180 : 210, k.quatre, fp('ta question', 22, '#b07c14'), 'pop')}</g>`
          + (tel ? '' : L('M40 362H920', '#8ea0dc', 4, 'stroke-dasharray="14 14" opacity=".5"')) + quatre)
        + acte(b2, b3, chaine
          + IN(tel ? 350 : 520, tel ? 240 : 190, k.service, email(tel ? 200 : 210, 130) + T(0, -30, 'un service à 99,9 %', { s: 20, f: CREME, max: 180 }), 'pop') + IN(tel ? 350 : 520, tel ? 240 : 190, k.minutes - 0.2, T(0, 30, '43 min', { s: 40, f: VE, w: 900 }) + R(-80, 44, 26, 10, VE, 'rx="5"'), 'pop') + IN(tel ? 350 : 520, tel ? 320 : 272, k.minutes, T(0, 0, 'd’arrêt par mois', { s: 20, f: CREME }), 'fade')
          + barre(tel ? 350 : 780, tel ? 420 : 190, k.heures - 0.3, 'avec tes quatre bus', '+ de 5 h', 1, RG) + IN(tel ? 350 : 780, tel ? 500 : 272, k.heures, T(0, 0, 'd’arrêt par mois', { s: 20, f: CREME }), 'fade')
          + IN(tel ? 350 : 650, tel ? 580 : 380, k.bug - 0.4, pl('sans un seul bug', 26, { tf: OR }), 'stamp'))
        + acte(b3, null, IN(W / 2, tel ? 96 : 96, k.solution, pl('Change ce que tu promets', 28, { tf: OR }), 'stamp')
          + IN(tel ? 100 : 230, sol, k.solution + 0.2, borne, 'rise') + IN(tel ? 400 : 780, sol, k.solution + 0.5, perso('client', tel ? 170 : 210), 'droite')
          + IN(W / 2, tel ? 170 : 170, k.reponse - 0.2, fp('une réponse…', 28, VEF), 'pop') + IN(W / 2, tel ? 240 : 240, k.ticket - 0.3, fp('… ou un ticket', 28, '#b07c14'), 'pop')
          + `<g data-id="tk" opacity="0">${tk('27')}</g>`
          + IN(tel ? 60 : 470, tel ? 420 : sol, k.tombe - 0.2, `<g data-id="mod">${K(0, 0, tel ? 0.6 : 0.8, perso('robot', 180))}</g>` + G(0, tel ? -126 : -164, ko(22)), 'rise')
          + many(4, (i) => IN(tel ? 190 + i * 60 : 552, tel ? 360 : sol - 40 - i * 46, k.file - 0.3 + i * 0.25, R(-28, -20, 56, 40, U('papier'), `rx="4" ${ct(2.5)}`) + L('M-18-6h36M-18 6h22', '#8a6a8a', 3), 'gauche'))
          + IN(tel ? 240 : 652, tel ? 410 : sol - 180, k.file, pl('la file', 22), 'pop') + IN(tel ? 240 : 250, tel ? 490 : 290, k.tient - 0.3, pl('la promesse tient', 25, { tf: VE }), 'stamp')),
      tick(t, $) {
        const f = $('file'); if (f) { const p = [k.porte, k.recherche, k.fichier, k.modele]; let [x, y] = [tel ? 0 : 0, 0]; const cib = (i) => (tel ? [pos(i)[0] - 240, pos(i)[1] - 180 - 96] : [pos(i)[0] - 480, 24]); p.forEach((a, i) => { const q = pr(t, a - 0.2, 0.6, E.io), [cx2, cy2] = cib(i); x = lerp(x, cx2, q); y = lerp(y, cy2, q); }); f.setAttribute('transform', `translate(${n(x)} ${n(y)})`); f.style.opacity = t < k.ponctuel ? 1 : 0; }
        for (let i = 0; i < 4; i++) { const m = $('m' + i); if (!m) continue; const s = pr(t, k.heures - 0.3 + i * 0.1, 0.5); m.setAttribute('transform', `translate(${n(Math.sin(t * 14 + i) * 4 * s * (1 - pr(t, k.bug, 1.5)))} 0)`); }
        const pd = $('poids'); if (pd) pd.setAttribute('transform', `rotate(${n(Math.sin(t * 1.8) * 4)})`);
        const q = pr(t, k.ticket - 0.2, 1.2, E.io); pose($, 'tk', lerp(tel ? 100 : 230, tel ? 380 : 740, q), lerp(sol - 80, sol - (tel ? 220 : 240), q) - Math.sin(q * Math.PI) * 60); op($, 'tk', t > k.ticket - 0.2 ? 1 : 0);
        const md = $('mod'); if (md) md.style.filter = t > k.tombe ? 'grayscale(1) brightness(.6)' : 'none';
      },
    };
  };

  /* 9. Le plan de ligne : l'arrêt promis n'est pas dessus. */
  plans['Pas sur cette ligne'] = ({ k, t0, W, H, tel }) => {
    const y1 = tel ? 420 : 330, x0 = tel ? 40 : 90, x1 = tel ? 440 : 870, mid = tel ? 240 : 480;
    const stop = (x, y, c = CREME) => C(x, y, 14, c, ct(4));
    const ax = tel ? 240 : 720, ay = tel ? 240 : 150;
    const y2 = tel ? 590 : 452;
    return {
      html: email(0, 0, {}).slice(0, 0) + G(W / 2, tel ? 380 : 296, R(-(tel ? 232 : 450), -(tel ? 250 : 182), tel ? 464 : 900, tel ? 500 : 364, '#0c1334', `rx="18" stroke="#d29a38" stroke-width="5" opacity=".9"`))
        + DRAW(`M${x0} ${y1}C${x0 + 150} ${y1} ${mid - 100} ${y1 + 40} ${mid} ${y1 + 40}S${x1 - 120} ${y1} ${x1} ${y1}`, '#d9405e', 16, t0 + 0.4, 1.6) + [x0, mid, x1].map((x, i) => IN(x, y1 + (i === 1 ? 40 : 0), t0 + 0.8 + i * 0.4, C(0, 0, 14, CREME, ct(4)), 'pop')).join('')
        + `<g data-id="rame">${bus(tel ? 80 : 100, { h: 46, v: 200 })}</g>`
        + IN(W / 2, tel ? 100 : 96, k.echouent - 0.2, pl(tel ? 'Des promesses échouent|avant de commencer' : 'Certaines promesses échouent avant de commencer', 24), 'pop', { z: k.bedrock - 0.4 })
        + IN(ax, ay, k.arret - 0.1, AMB('pulse', 0.06, 1.2, C(0, 0, 30, 'none', `stroke="${OR}" stroke-width="6" stroke-dasharray="10 8"`) + T(0, 14, '?', { s: 40, f: OR, w: 900 })), 'drop', { z: k.bedrock - 0.4 })
        + IN(ax, ay + 58, k.arret + 0.3, T(0, 0, 'l’arrêt promis', { s: 22, f: CREME }), 'fade', { z: k.bedrock - 0.4 })
        + acte(k.bedrock - 0.4, k.europe - 0.4, IN(W / 2, tel ? 100 : 96, k.bedrock - 0.2, pl('Contrat : « par Amazon Bedrock »', tel ? 22 : 27), 'pop')
          + IN(tel ? 120 : 250, tel ? 250 : 190, k.pages - 0.2, feuille(tel ? 160 : 200, 130, { c: RGF }) + T(0, 0, '3 pages|plus loin…', { s: 24, f: INK }), 'rise')
          + IN(ax - (tel ? -110 : 0), tel ? 250 : ay + 40, k.outil - 0.3, C(0, 0, 44, 'none', `stroke="${RG}" stroke-width="6" stroke-dasharray="12 9"`) + T(0, -4, 'outil', { s: 22, f: CREME }) + T(0, 22, 'absent', { s: 22, f: RG }), 'stamp')
          + IN(ax - (tel ? -110 : 0), tel ? 322 : ay + 112, k.outil, T(0, 0, 'pas chez Bedrock', { s: 20, f: CREME }), 'fade'))
        + acte(k.europe - 0.4, k.consigne - 0.3, IN(W / 2, tel ? 100 : 96, k.europe - 0.2, pl('« Les calculs restent en Europe »', tel ? 22 : 27), 'pop')
          + IN(tel ? 130 : 270, tel ? 250 : 200, k.api - 0.3, pl('API Claude|directe', 28, { f: '#6a1a38' }), 'gauche')
          + IN(tel ? 360 : ax, tel ? 250 : ay + 40, k.europe, C(0, 0, 52, 'none', `stroke="${CY}" stroke-width="6" stroke-dasharray="12 9"`) + T(0, 10, 'Europe', { s: 26, f: CY }), 'pop') + IN(tel ? 404 : ax + 44, tel ? 206 : ay - 2, k.reglage + 0.2, ko(24), 'stamp')
          + IN(tel ? 340 : ax, tel ? 320 : ay + 120, k.reglage, T(0, 0, 'pas de réglage Europe', { s: 22, f: CREME }), 'fade') + IN(tel ? 130 : 270, tel ? 340 : 270, k.fin - 0.2, fp('fin 2026', 24, BL), 'rise'))
        + acte(k.consigne - 0.3, null, IN(W / 2, tel ? 100 : 96, k.consigne - 0.1, pl('Aucune consigne ne déplace la ligne', tel ? 21 : 27, { tf: RG }), 'stamp', { z: k.change - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.change - 0.2, pl('Change de ligne', 34, { tf: VE }), 'stamp')
          + DRAW(`M${x0} ${y2}C${x0 + 90} ${y2} ${ax - 260} ${ay + 30} ${ax} ${ay + 10}S${x1} ${ay} ${x1} ${ay}`, VE, 16, k.change - 0.1, 1.2) + IN(ax, ay + 10, k.change + 0.9, C(0, 0, 22, CREME, ct(4)) + G(0, 0, ok(14)), 'pop')
          + IN(tel ? 200 : 690, tel ? 520 : 408, k.verifie - 0.2, fp(tel ? 'vérifie le plan|le jour de la signature' : 'vérifie le plan le jour de la signature', 22, BL), 'rise')
          + IN(tel ? 380 : 830, tel ? 600 : 290, k.date - 0.2, C(0, 0, 52, 'none', `stroke="${OR}" stroke-width="6"`) + T(0, -2, 'daté', { s: 28, f: OR, w: 900 }) + T(0, 26, '__/__', { s: 22, f: OR }), 'stamp')),
      tick(t, $) {
        const p = (t * 0.12) % 1, x = lerp(x0, x1, p), yy = y1 + 40 * Math.sin(Math.PI * cl(p)) ** 2;
        pose($, 'rame', x, yy - 12); op($, 'rame', t > t0 + 1.4 ? 1 : 0);
      },
    };
  };

  /* 10. Le bus part à la retraite ; on promet la façon de changer. */
  plans['Cinq ans sans bouger'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.facon - 0.6;
    const depot = R(-100, -210, 200, 210, U('fonte'), ct(4)) + F('M-116-208L0-268 116-208Z', U('or'), ct(3.5)) + R(-72, -150, 144, 150, '#080b1c', ct(3)) + T(0, -168, 'DÉPÔT', { s: 26, f: CREME, w: 900 });
    const etapes = [[k.previent, 'On prévient', F('M-30 10L-10-14Q14-22 30-34V34Q14 22-10 14Z', U('or'), ct(3)) + R(-36, -14, 16, 28, U('or'), ct(2.5)) + L('M40-18q14 18 0 36', CREME, 5)],
      [k.tests, 'Les mêmes tests', feuille(70, 84) + many(4, (i) => L(`M-22 ${-22 + i * 16}l5 5 9-10`, VEF, 4) + L(`M0 ${-18 + i * 16}H24`, '#8a6a8a', 4))],
      [k.note, 'La même note', C(0, 0, 44, U('vitre'), ct(3.5)) + T(0, 13, '=', { s: 46, f: INK, w: 900 })]];
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.phrase - 0.2, pl(tel ? '« le comportement ne|changera pas pendant 5 ans »' : '« le comportement ne changera pas pendant cinq ans »', 25, { f: '#6a1a38' }), 'stamp', { z: k.passe - 0.2 })
          + IN(tel ? 370 : 760, sol, t0 + 0.6, K(0, 0, tel ? 0.85 : 1.05, depot), 'rise') + `<g data-id="vieux">${bus(tel ? 220 : 280, { nom: 'le modèle', v: 100 })}</g>`
          + IN(tel ? 240 : 300, tel ? 290 : 236, k.bus + 0.3, fp('les bus aussi partent à la retraite', tel ? 20 : 22, BL), 'pop', { z: k.date - 0.2 })
          + IN(tel ? 150 : 280, tel ? 300 : 260, k.date - 0.2, email(180, 150, { f: U('papier'), c: INK }) + R(-82, -68, 164, 38, RGF, 'rx="6"') + T(0, -40, 'DATE DE FIN', { s: 22 }) + T(0, 44, '?', { s: 70, f: INK, w: 900 }) , 'drop')
          + IN(tel ? 250 : 480, tel ? 420 : 390, k.repond - 0.3, pl('il ne répond plus', 30, { tf: RG }), 'stamp') + IN(W / 2, tel ? 100 : 96, k.passe - 0.1, pl('Passé ce jour…', 28), 'pop'))
        + acte(b2, null, IN(W / 2, tel ? 100 : 96, k.facon - 0.3, pl('Promets la façon de changer', 28, { tf: OR }), 'stamp')
          + L(tel ? 'M80 200V590' : 'M110 336H850', '#8ea0dc', 10, 'stroke-dasharray="6 16" opacity=".8"')
          + etapes.map(([a, txt, ico], i) => { const x = tel ? 80 : 190 + i * 290, y = tel ? 220 + i * 170 : 236; return IN(x, y, a - 0.3, C(0, 0, 70, U('fonte'), ct(4)) + ico, 'drop') + IN(tel ? x + 220 : x, tel ? y : y + 128, a, pl(`${i + 1}. ${txt}`, 24, { l: tel ? 290 : 270 }), tel ? 'droite' : 'rise'); }).join('')
          + `<g data-id="neuf">${bus(tel ? 110 : 150, { f: U('bus2'), h: 60, v: 200 })}</g>`),
      tick(t, $) {
        const p = pr(t, k.bus - 0.4, 1.4, E.out), q = pr(t, k.passe - 0.5, 2.2, E.io);
        pose($, 'vieux', lerp(lerp(-200, tel ? 150 : 330, p), tel ? 360 : 745, q), sol + 14 - q * 14, q > 0.4 ? ` scale(${n(1 - (q - 0.4) * 0.9)})` : ''); const v = $('vieux'); if (v) { v.style.opacity = q < 0.97 ? 1 : 0; v.style.filter = t > k.passe ? 'grayscale(.8)' : 'none'; }
        const r = cl((t - k.previent) / Math.max(1, k.note - k.previent + 0.6)); pose($, 'neuf', lerp(tel ? 380 : 100, tel ? 380 : 860, r), tel ? lerp(260, 640, r) : sol + 6);
      },
    };
  };

  /* 11. L'hôpital : la plaque qui ne garde rien contre les lots qui attendent 29 jours. */
  plans['Deux phrases ennemies'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.calcule - 0.4, b3 = k.cachette - 0.6;
    const g = tel ? [240, 220] : [240, 200], d = tel ? [240, 450] : [720, 200];
    const hop = R(-70, -120, 140, 120, U('papier'), ct(3.5)) + R(-16, -108, 32, 32, RGF) + T(0, -83, '+', { s: 34, w: 900 }) + many(6, (i) => R(-54 + (i % 3) * 40, -64 + Math.floor(i / 3) * 30, 28, 20, '#3a4a86', ct(1.5)));
    const boite = (x, y) => G(x, y, R(-34, -26, 68, 52, U('or'), `rx="5" ${ct(3)}`) + L('M-34-8H34', INK, 2.5) + T(0, 18, 'lot', { s: 20, f: INK }));
    const pile = (x, y, q, c) => many(q, (i) => G(x, y - i * 13, EL(0, 0, 34, 10, c, ct(2.5))));
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.tenable - 0.3, pl('Chaque phrase est tenable', 28, { tf: VE }), 'pop', { z: k.ensemble - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.ensemble - 0.1, pl('Pas les deux ensemble', 30, { tf: RG }), 'stamp', { z: k.hopital - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.hopital - 0.1, pl('Un hôpital écrit…', 28), 'pop', { z: k.interdit - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.interdit - 0.1, pl(tel ? 'La 1re interdit ce|que la 2e suppose' : 'La première interdit ce que la seconde suppose', 25, { tf: RG }), 'stamp')
          + IN(tel ? 90 : 480, sol, k.hopital - 0.3, K(0, 0, tel ? 0.75 : 1, hop), 'rise')
          + `<g data-id="pg">${IN(g[0], g[1], t0 + 0.8, pl('Phrase 1', 24), 'drop', { z: k.rien - 0.3 }) + IN(g[0], g[1], k.rien - 0.3, pl(tel ? '« ne rien garder »' : '« le fournisseur|ne garde rien »', 28), 'drop')}</g>`
          + `<g data-id="pd">${IN(d[0], d[1], t0 + 1.4, pl('Phrase 2', 24, { f: '#6a1a38' }), 'drop', { z: k.lots - 0.3 }) + IN(d[0], d[1], k.lots - 0.3, pl('40 000 dossiers|la nuit, par lots', 27, { f: '#6a1a38' }), 'drop')}</g>`
          + IN(g[0], g[1] + (tel ? 72 : 100), k.zdr - 0.2, fp('zero data retention', 25, VEF), 'stamp') + IN(d[0], d[1] + (tel ? 72 : 100), k.tarif, fp('tarif réduit', 23, '#b07c14'), 'rise')
          + [0, 1, 2].map((i) => IN(tel ? 250 + i * 80 : 670 + i * 80, tel ? 578 : 452, k.range - 0.3 + i * 0.2, boite(0, -14), 'drop')).join('')
          + IN(tel ? 330 : 750, tel ? 630 : 382, k.jours - 0.2, pl('gardés 29 jours', 25, { tf: OR }), 'stamp'))
        + acte(b2, b3, IN(W / 2, tel ? 100 : 96, k.calcule, pl('On calcule : le prix d’une nuit', 27), 'pop')
          + [[k.avec, 'avec les lots', '200 €', 5, tel ? 130 : 300, VE], [k.sans, 'sans les lots', '400 €', 10, tel ? 350 : 660, RG]].map(([a, nom, v, q, x, c]) => IN(x, sol - 60, a - 0.2, pile(0, 0, q, U('or')), 'leve') + IN(x, sol - 100 - q * 13 - (tel ? 30 : 20), a + 0.2, T(0, 0, v, { s: 52, f: c, w: 900 }), 'stamp') + IN(x, sol - 14, a, pl(nom, 22, { l: tel ? 190 : 220 }), 'rise')).join(''))
        + acte(b3, null, IN(W / 2, tel ? 100 : 96, k.cachette - 0.2, pl('Albert ne choisit pas en cachette', tel ? 22 : 27, { tf: OR }), 'stamp', { z: k.prix - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.prix - 0.1, pl('Il montre le prix', 30), 'pop', { z: k.cede - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.cede - 0.1, pl('L’un des deux cède, par écrit', 27, { tf: VE }), 'stamp')
          + qui(tel ? 240 : 480, sol, tel ? 180 : 180, k.cachette - 0.4, 'albert') + qui(tel ? 100 : 190, tel ? 420 : sol, tel ? 150 : 210, k.prix - 0.3, 'expert', 'gauche') + qui(tel ? 380 : 780, tel ? 420 : sol, tel ? 150 : 210, k.prix, 'employe', 'droite')
          + IN(tel ? 100 : 190, tel ? 230 : 190, k.prix, pl('phrase 1|son auteur', 20), 'pop') + IN(tel ? 380 : 780, tel ? 230 : 190, k.prix + 0.3, pl('phrase 2|son auteur', 20, { f: '#6a1a38' }), 'pop')
          + IN(W / 2, tel ? 290 : 250, k.prix + 0.5, fp('200 € ou 400 € la nuit', tel ? 22 : 26, '#b07c14'), 'rise', { z: k.ecrit - 0.3 })
          + IN(W / 2, tel ? 300 : 220, k.ecrit - 0.2, feuille(tel ? 180 : 270, 150, { c: BL }) + T(0, -16, 'Décision', { s: 30, f: INK, w: 900 }) + L('M-90 30q20-26 34 0t34-6q10-18 24 2t40-8', BL, 5) + L('M-96 46H96', INK, 2), 'stamp')),
      tick(t, $) { const p = pr(t, k.interdit + 0.1, 0.5, E.in) * (1 - pr(t, k.interdit + 0.6, 0.8)); const a = $('pg'), b = $('pd'); if (a) a.setAttribute('transform', `translate(${n(tel ? 0 : p * 80)} ${n(tel ? p * 40 : 0)})`); if (b) b.setAttribute('transform', `translate(${n(tel ? 0 : -p * 80)} ${n(tel ? -p * 40 : 0)})`); },
    };
  };

  /* 12. SLI, SLO, SLA sur la même colonne, puis le bulletin à cinq lignes. */
  plans['La bonne phrase'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.complete - 0.4;
    const colX = tel ? 110 : 330, y0 = tel ? 580 : 470, hh = tel ? 400 : 330, yslo = y0 - hh * 0.8, ysla = y0 - hh * 0.55;
    const rows = [[k.question, 'Quelle question ?', 'Facturation, en français'], [k.taux, 'Quel taux ?', '95 % de bonnes réponses'], [k.temps, 'Sur combien de temps ?', 'Chaque mois, 1 000 cas'], [k.qui, 'Qui vérifie ?', ''], [k.rate, 'Et si on le rate ?', 'Retour à la version d’avant']];
    const fw = tel ? 444 : 600, ry = (i) => (tel ? 210 : 192) + i * (tel ? 78 : 60);
    return {
      html: acte(0, b2, IN(W / 2, tel ? 100 : 96, k.comment - 0.3, pl('Comment écrire la bonne phrase ?', tel ? 23 : 28), 'pop', { z: k.trois - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.trois - 0.1, pl('Trois mots d’abord', 30, { tf: OR }), 'pop', { z: k.haut - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.haut - 0.1, pl('Objectif plus haut que la promesse', tel ? 22 : 28, { tf: VE }), 'stamp')
          + G(colX, 0, R(-34, y0 - hh, 68, hh, '#080b1c', `rx="34" stroke="#d29a38" stroke-width="5"`) + `<g data-id="niv">${R(-24, y0 - 10, 48, 1, U('bus2'), 'rx="10"')}</g>`)
          + IN(colX, y0 - 30, k.sli - 0.2, T(0, 0, '|||', { s: 30, f: CREME, w: 900 }), 'pop') + IN(tel ? 300 : 620, y0 - (tel ? 26 : 50), k.sli - 0.1, pl('SLI|ce que tu comptes', 27, { l: tel ? 260 : 300 }), 'droite')
          + DRAW(`M${colX - 56} ${yslo}H${colX + 70}`, VE, 8, k.slo, 0.5) + IN(tel ? 300 : 620, yslo, k.slo, pl('SLO|l’objectif que tu te fixes', 27, { l: tel ? 260 : 340, tf: VE }), 'droite')
          + DRAW(`M${colX - 56} ${ysla}H${colX + 70}`, OR, 8, k.sla, 0.5) + IN(tel ? 300 : 620, ysla + (tel ? 20 : 10), k.sla, pl('SLA|la promesse au client', 27, { l: tel ? 260 : 340, tf: OR }), 'droite')
          + IN(tel ? 300 : 844, tel ? ysla + 88 : ysla + 10, k.penalite - 0.1, piece(28) + G(0, 50, T(0, 0, 'pénalité', { s: 22, f: OR })), 'drop')
          + IN(tel ? 110 : 150, (yslo + ysla) / 2, k.payer - 0.6, fp(tel ? 'réagir|ici' : 'réagir ici', 22, VEF), 'pop'))
        + acte(b2, null, IN(W / 2, tel ? 100 : 96, k.complete - 0.2, pl('Puis complète la phrase', 28), 'pop', { z: k.manque - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.manque - 0.2, pl('Un morceau manque : invérifiable', tel ? 22 : 28, { tf: RG }), 'stamp')
          + IN(W / 2, tel ? 400 : 312, k.complete - 0.1, feuille(fw + 20, tel ? 450 : 330, { c: BL }), 'rise')
          + rows.map(([a, q, r], i) => `<g data-id="row${i}">${G(W / 2, ry(i), T(-fw / 2 + 16, tel ? -4 : 9, q, { s: tel ? 22 : 24, f: BL, a: 'start' }) + R(-fw / 2 + 10, tel ? 38 : 28, fw - 20, 2, '#b8a888') + (r ? IN(tel ? -fw / 2 + 16 : 20, tel ? 26 : 9, a + 0.2, T(0, 0, r, { s: tel ? 22 : 23, f: INK, a: 'start', max: tel ? fw - 40 : fw / 2 - 26 }), 'gauche') : IN(tel ? -fw / 2 + 50 : 60, tel ? 22 : 2, a + 0.2, T(0, 4, '✎ ?', { s: 28, f: INK }), 'pop')) + IN(fw / 2 - 28, tel ? -6 : 0, a + 0.4, ok(15), 'stamp', { z: k.manque - 0.2 }))}</g>`).join('')
          + IN(tel ? 240 : 480, ry(3) + (tel ? 10 : 10), k.tenue - 0.3, T(0, 0, 'tenue ?', { s: 34, f: RGF, w: 900 }), 'stamp')),
      tick(t, $) {
        const p = pr(t, k.sli - 0.2, 3, E.io), nv = $('niv'); if (nv) { const h = hh * 0.86 * p; nv.firstChild.setAttribute('y', n(y0 - 8 - h)); nv.firstChild.setAttribute('height', n(Math.max(0, h))); }
        const r = $('row3'); if (r) { const q = pr(t, k.manque - 0.2, 0.9, E.in); r.setAttribute('transform', `translate(${n(q * (tel ? 500 : 700))} ${n(q * q * 120)}) `); r.style.opacity = 1 - q; }
      },
    };
  };

  /* 13. La règle graduée : la fourchette à 100 questions, puis à 1 000. */
  plans['Cent, ou mille ?'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), x0 = tel ? 30 : 110, x1 = tel ? 450 : 850, X = (v) => x0 + ((v - 90) / 10) * (x1 - x0), ay = tel ? 380 : 340;
    const grad = R(x0 - 14, ay, x1 - x0 + 28, 40, U('or'), `rx="8" ${ct(3.5)}`) + many(11, (i) => L(`M${X(90 + i)} ${ay}v${i % 5 ? 10 : 18}`, INK, 3)) + [90, 92, 94, 96, 98, 100].map((v) => T(X(v), ay + 66, `${v} %`, { s: 20, f: CREME })).join('');
    const fourche = (a, b, y, c, quand, txt) => DRAW(`M${X(a)} ${y}H${X(b)}`, c, 20, quand, 0.9) + [a, b].map((v, i) => IN(X(v), y, quand + i * 0.6, R(-5, -24, 10, 48, CREME, `rx="4" ${ct(2.5)}`), 'pop')).join('') + IN((X(a) + X(b)) / 2, y - 40, quand + 0.6, T(0, 0, txt, { s: 25, f: c, w: 900, p: `stroke="${INK}" stroke-width="6" paint-order="stroke"` }), 'fade');
    return {
      html: IN(W / 2, tel ? 100 : 96, k.oser - 0.3, pl('Quel chiffre oser ?', 30, { tf: OR }), 'pop', { z: k.teste - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.teste - 0.2, pl('Seulement pour ce qu’il a testé', tel ? 23 : 28, { tf: RG }), 'stamp')
        + IN(W / 2, ay - 20, t0 + 0.3, G(0, -ay + 20, grad).replace(/translate\(0 [-\d.]+\)/, `translate(${-W / 2} ${-ay + 20})`), 'fade')
        + IN(tel ? 240 : 300, tel ? 180 : 170, k.cent - 0.2, fp('100 questions : 97 bonnes', 24, BL), 'pop', { z: tel ? k.mille - 0.2 : k.teste - 0.3 })
        + IN(X(97), ay - 2, k.bonnes - 0.2, L('M0 0V-46', INK, 7) + C(0, -52, 16, OR, ct(3)), 'drop', { z: k.avec - 0.2 })
        + IN(tel ? 386 : 800, sol, k.contrat - 1.2, perso('albert', tel ? 130 : 160), 'droite', { z: k.mille - 0.4 }) + IN(tel ? 380 : 780, sol - (tel ? 140 : 170), k.contrat - 1.1, bul('97 au contrat !', 'd', 22, '#b07c14'), 'pop', { z: k.pile - 0.2 })
        + `<g data-id="sou" opacity="0">${piece(30)}</g>` + IN(tel ? 190 : 460, tel ? 560 : 452, k.pile - 0.1, pl('pile ou face', 26, { tf: OR }), 'stamp', { z: k.mille - 0.3 })
        + acte(k.avec, k.teste - 0.3, fourche(91, 99, ay - (tel ? 70 : 60), RG, k.avec + 0.2, '100 questions : 91 à 99')
        + fourche(95.5, 98, ay - (tel ? 160 : 132), VE, k.mille + 0.2, '1 000 questions : 95,5 à 98'))
        + IN(X(95), ay + 4, k.promet - 0.1, L('M0 0V-96', INK, 8) + F('M4-96H66L52-78 66-60H4Z', VE, ct(3)) + T(30, -71, '95', { s: 22, f: INK, w: 900 }), 'leve')
        + IN(tel ? 120 : 130, tel ? 560 : 260, k.dort - 0.3, fp(tel ? 'il promet 95,|il dort bien' : 'il promet 95|et il dort bien', 23, VEF) + T(0, tel ? 70 : 76, 'z z z', { s: 28, f: CY }), 'pop', { z: k.teste - 0.3 })
        + IN(tel ? 240 : 300, tel ? 178 : 170, k.teste, fp('français : testé', 26, VEF), 'gauche') + IN(tel ? 240 : 660, tel ? 248 : 170, k.finnois - 0.6, fp('finnois : rien de promis', 26, RGF), 'droite'),
      tick(t, $) { const p = cl((t - k.pile + 0.3) / 2.2); pose($, 'sou', tel ? 70 : 240, (tel ? 566 : 456) - Math.sin(p * Math.PI) * 150, ` scale(${n(Math.abs(Math.cos(p * 18)) * 0.9 + 0.1)} 1)`); op($, 'sou', t > k.pile - 0.3 && t < k.mille - 0.3 ? 1 : 0); },
    };
  };

  /* 14. Le kiosque des questions : la discovery. */
  plans['Demander avant'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), kx = tel ? 130 : 230, cx = tel ? 370 : 740;
    const kiosque = R(-110, -120, 220, 120, U('email'), `rx="10" ${ct(4)}`) + T(0, -50, 'discovery', { s: 30, f: CREME, w: 900 }) + [-104, 92].map((x) => R(x, -300, 12, 182, U('fonte'), ct(2.5))).join('') + F('M-130-292H130L100-340H-100Z', U('bus'), ct(3.5)) + T(0, -305, '?', { s: 34, w: 900 });
    const hp = tel ? 150 : 190;
    return {
      html: IN(W / 2, tel ? 100 : 96, k.question - 0.4, pl(tel ? 'Une question|qu’on n’a pas posée' : 'Une question qu’on n’a pas posée', 27), 'pop', { z: k.discovery - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.discovery - 0.2, pl('La discovery', 36, { tf: OR }), 'stamp', { z: k.simple - 0.3 }) + IN(W / 2, tel ? 100 : 96, k.simple - 0.2, pl(tel ? 'Le besoin est souvent|plus simple' : 'Le besoin est souvent plus simple que la phrase', 26, { tf: VE }), 'stamp')
        + IN(kx, sol, t0 + 0.2, K(0, 0, tel ? 0.7 : 1, kiosque.slice(kiosque.indexOf('<rect x="-104'))), 'rise') + IN(kx, sol - (tel ? 20 : 30), t0 + 0.5, perso('albert', hp + 20), 'rise') + IN(cx, sol, t0 + 1, perso('client', hp), 'droite')
        + IN(kx, sol, t0 + 0.2, K(0, 0, tel ? 0.7 : 1, R(-110, -74, 220, 74, U('email'), `rx="10" ${ct(4)}`) + T(0, -28, 'discovery', { s: 30, f: CREME, w: 900 })), 'rise')
        + acte(k.aucune - 0.4, k.dispo - 0.4, IN(cx + 20, sol - hp - 20, k.aucune - 0.2, bul('« aucune erreur »', 'd', 24, RGF), 'pop')
          + IN(tel ? 60 : 430, tel ? 300 : 190, k.fausse - 0.2, bul(tel ? '1 réponse fausse|sur 100 : qui la voit ?' : '1 réponse sur 100 fausse…', 'g', 23), 'pop') + IN(tel ? 240 : 500, tel ? 390 : 286, k.voit, fp('qui la voit ?', 25, BL), 'pop') + IN(tel ? 240 : 500, tel ? 460 : 362, k.rattraper, fp('peut-on la rattraper ?', 23, BL), 'pop'))
        + acte(k.dispo - 0.4, k.simple - 0.3, IN(cx + 20, sol - hp - 20, k.dispo - 0.2, bul('« toujours disponible »', 'd', 24, RGF), 'pop')
          + IN(tel ? 60 : 430, tel ? 300 : 250, k.panne - 0.6, bul(tel ? 'Et pendant 1 h|de panne ?' : 'Pendant 1 h de panne…', 'g', 23), 'pop') + IN(tel ? 240 : 500, tel ? 400 : 320, k.panne, fp('que fait votre client ?', 25, BL), 'pop') + IN(tel ? 240 : 880, tel ? 220 : 190, k.panne + 0.4, horloge(52, 'h14'), 'pop'))
        + acte(k.simple - 0.3, null, IN(W / 2, tel ? 260 : 220, k.simple, feuille(tel ? 280 : 340, 130, { c: VEF }) + T(0, -8, 'le vrai besoin', { s: 30, f: INK, w: 900 }) + R(-60, 22, 120, 10, VEF, 'rx="5"'), 'stamp')),
      tick(t, $) { tourne($, 'h14', (t - k.panne) * 60); },
    };
  };

  /* 15. La fourche : réécrire la plaque, ou changer de voie. */
  plans['Réécrire, ou reconstruire'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), a = tel ? [240, 250] : [250, 250], b = tel ? [240, 490] : [720, 250];
    const peint = AMB('sway', 12, 1.2, R(-6, -10, 12, 60, U('or'), `rx="4" ${ct(2.5)}`) + R(-24, -38, 48, 30, '#fff', `rx="6" ${ct(3)}`));
    return {
      html: acte(0, k.reecrire - 0.4, IN(W / 2, tel ? 100 : 96, k.tient - 0.4, pl('La promesse ne tient pas ?', 28), 'pop', { z: k.deux - 0.2 }) + IN(W / 2, tel ? 100 : 96, k.deux - 0.1, pl('Deux réparations, pas plus', 28, { tf: OR }), 'stamp')
          + G(W / 2, sol, L('M0 0V-150M0-150C0-220-140-200-200-290M0-150C0-220 140-200 200-290', '#8ea0dc', 26) + C(0, -150, 26, U('or'), ct(3)) + T(0, -140, '2', { s: 30, f: INK, w: 900 })) + qui(tel ? 240 : 480, sol - 6, tel ? 120 : 130, t0 + 0.4, 'albert'))
        + acte(k.reecrire - 0.4, k.durcir - 0.4, IN(W / 2, tel ? 100 : 96, k.reecrire - 0.2, pl('Deux réparations', 28), 'pop')
          + IN(a[0], a[1], k.reecrire - 0.2, email(tel ? 440 : 420, tel ? 200 : 270, { f: '#14305e' }) + T(0, tel ? -62 : -92, 'Réécrire la phrase', { s: 28, f: OR, w: 900 }) + `<g data-fx="fade" data-a="0" data-z="${k.devient}">${T(0, tel ? -6 : -12, '« zéro erreur »', { s: 32, f: CREME })}</g>` + IN(0, tel ? 10 : -12, k.devient, T(0, -14, '« tant de brouillons|acceptés sans correction »', { s: 24, f: VE, max: tel ? 380 : 380 }), 'leve') + IN(tel ? 0 : 0, tel ? 66 : 88, k.relit, T(0, 0, 'un conseiller relit chaque brouillon', { s: 20, f: CREME, max: 390 }), 'fade') + IN(tel ? 190 : 170, tel ? -20 : 30, k.devient - 0.5, peint, 'pop', { z: k.devient + 1.5 }), 'gauche')
          + IN(b[0], b[1], k.suffit, email(tel ? 440 : 420, tel ? 220 : 270, { f: '#4a1c44' }) + T(0, tel ? -70 : -92, 'Changer la machine', { s: 28, f: OR, w: 900 }) + L(`M-170 ${tel ? 40 : 60}H-20C40 ${tel ? 40 : 60} 40 ${tel ? -18 : -20} 100 ${tel ? -18 : -20}H180`, '#3a4a86', 14) + DRAW(`M-170 ${tel ? 40 : 60}H-20C40 ${tel ? 40 : 60} 60 ${tel ? 70 : 100} 120 ${tel ? 70 : 100}H180`, VE, 14, k.plateforme - 0.2, 0.8) + IN(-80, tel ? -8 : 0, k.loi - 0.1, T(0, 0, 'la loi exige l’Europe', { s: 22, f: CREME }), 'pop') + IN(-90, tel ? 78 : 108, k.negocie, T(0, 0, 'non négociable', { s: 22, f: RG, w: 900 }), 'stamp') + IN(126, tel ? 30 : 50, k.plateforme, T(0, 0, 'autre plateforme', { s: 20, f: VE }), 'fade'), 'droite'))
        + acte(k.durcir - 0.4, null, IN(W / 2, tel ? 300 : 250, k.durcir - 0.2, feuille(tel ? 420 : 520, 190, { c: RGF }) + T(0, -20, 'Durcir la consigne|de Claude', { s: 36, f: INK, w: 900, max: tel ? 390 : 480 }), 'drop') + IN(tel ? 420 : 730, tel ? 215 : 165, k.liste - 0.5, ko(46), 'stamp')
          + IN(W / 2, tel ? 500 : 420, k.liste, pl('pas dans la liste', 32, { tf: RG }), 'stamp')),
    };
  };

  /* 16. À toi : trois quais, un seul refuse pour de vrai. */
  plans['À toi'] = ({ k, blocs, t0, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, t1 = k.exige - 0.3, fin = k.detail - 0.4;
    const ry = (i) => (tel ? 300 + i * 112 : 210 + i * 86), rw = tel ? 448 : 660;
    const choix = (it, i) => IN(W / 2, ry(i), it.a, email(rw, tel ? 92 : 70) + C(-rw / 2 + 40, 0, 22, U('or'), ct(3)) + T(-rw / 2 + 40, 9, String(i + 1), { s: 26, f: INK, w: 900 }) + T(16, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 21 : 26, f: CREME, max: rw - 150 }), 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 34, ry(i), it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 34, ry(i), it.mal + (i ? 1.4 : 0.2), ko(24), 'stamp') : '');
    return {
      html: acte(0, t1, IN(W / 2, tel ? 300 : 260, k.toi - 0.4, pl('À toi !', 60, { tf: OR }), 'stamp') + qui(tel ? 240 : 480, sol, tel ? 150 : 150, k.toi, 'albert'))
        + acte(t1, fin, IN(W / 2, tel ? 120 : 110, k.exige, pl(tel ? '« Jamais plus de 100 €|de remboursement »' : '« Jamais plus de 100 € de remboursement »', 28, { f: '#6a1a38' }), 'pop') + IN(W / 2, tel ? 200 : 160, k.jamais, T(0, 12, 'Que fait Albert ?', { s: 28, f: CREME }), 'fade') + items.map(choix).join('')
          + IN(tel ? 240 : 480, tel ? 640 : 474, k.majuscules, fp(tel ? 'les majuscules :|une demande' : 'les majuscules : ça reste une demande', 22, RGF), 'rise', { z: k.trop - 0.2 }) + IN(tel ? 240 : 480, tel ? 640 : 474, k.trop - 0.1, fp(tel ? '1 % de trop gros :|personne n’en veut' : '1 % de remboursements trop gros : personne n’en veut', 22, RGF), 'rise'))
        + acte(fin, null, IN(W / 2, tel ? 110 : 96, k.detail - 0.1, pl('Attention à un détail', 30, { tf: OR }), 'stamp')
          + [0, 1, 2].map((i) => IN(tel ? 100 + i * 140 : 270 + i * 210, tel ? 230 : 230, k.fois - 0.2 + i * 0.35, piece(44) + G(0, 84, T(0, 0, '90 €', { s: 34, f: CREME, w: 900 })), 'drop') + IN(tel ? 134 + i * 140 : 312 + i * 210, tel ? 196 : 196, k.passe + i * 0.2, ok(20), 'stamp')).join('')
          + IN(W / 2, tel ? 430 : 386, k.total - 0.1, pl('total : 270 €', 42, { tf: RG }), 'stamp') + IN(W / 2, tel ? 540 : 476, k.compter - 0.3, pl('ton code doit compter le total', 25, { tf: VE }), 'pop')),
    };
  };

  /* 17. À retenir : le contrat réécrit, signé, et la règle en deux plaques. */
  plans['À retenir'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), b2 = k.retiens - 0.4;
    const cx = tel ? 250 : 480, cy = tel ? 310 : 304;
    return {
      html: acte(0, b2, IN(cx, cy, t0 + 0.4, feuille(tel ? 300 : 380, 320, { c: BL }) + T(0, -116, 'CONTRAT', { s: 30, f: INK, w: 900 }) + [0, 1, 2, 3].map((i) => G(0, -64 + i * 42, R(-(tel ? 120 : 160), -8, (tel ? 240 : 320), 10, '#c9b59a', 'rx="4"') + IN(-(tel ? 120 : 160), -8, k.quatre + i * 0.35, R(0, 0, tel ? 240 : 320, 10, VEF, 'rx="4"'), 'etire') + IN((tel ? 134 : 172), -4, k.quatre + 0.3 + i * 0.35, ok(13), 'pop'))).join('') + DRAW('M-40 130q20-30 36 0t36-8q10-20 26 2t40-10', BL, 5, k.signe, 0.8), 'rise')
          + qui(tel ? 80 : 150, sol, tel ? 160 : 220, t0 + 0.6, 'virginie', 'gauche') + qui(tel ? 400 : 810, sol, tel ? 160 : 220, k.relit - 0.4, 'expert', 'droite')
          + IN(tel ? 110 : 180, tel ? 440 : 210, k.stylo, K(0, 0, 1.3, R(-5, -46, 10, 70, U('or'), `rx="3" ${ct(2.5)}`) + F('M-5 24h10L0 40Z', INK), 76), 'drop')
          + IN(tel ? 240 : 480, tel ? 100 : 96, k.directeur - 0.2, pl(tel ? '« des chiffres que|je peux vérifier »' : '« des chiffres que je peux vérifier »', 27, { tf: VE }), 'stamp') + IN(tel ? 400 : 800, tel ? 450 : 190, k.signe + 0.4, ok(40), 'stamp'))
        + acte(b2, null, IN(W / 2, tel ? 100 : 96, k.retiens - 0.2, pl('La règle', 34, { tf: OR }), 'stamp')
          + IN(tel ? 240 : 260, tel ? 250 : 280, k.jamais - 0.3, email(tel ? 440 : 400, tel ? 210 : 270) + T(0, tel ? -52 : -74, '« jamais »', { s: 46, f: VE, w: 900 }) + T(0, tel ? -8 : -24, 'seulement si', { s: 26, f: CREME }) + IN(0, tel ? 46 : 52, k.code - 0.4, T(0, 0, 'ton code l’impose', { s: 30, f: CREME, w: 900, max: 380 }) + R(-120, 14, 240, 6, VE, 'rx="3"'), 'pop'), 'gauche')
          + IN(tel ? 240 : 700, tel ? 500 : 280, k.claude - 0.3, email(tel ? 440 : 400, tel ? 230 : 270, { f: '#4a2c6e' }) + T(0, tel ? -68 : -74, 'pour ce que Claude répond', { s: 24, f: CREME, max: 380 }) + IN(0, tel ? -6 : -6, k.taux - 0.2, T(0, 0, 'un taux', { s: 54, f: OR, w: 900 }), 'stamp') + IN(0, tel ? 66 : 76, k.mesures - 0.4, T(0, 0, 'et comment tu le mesures', { s: 26, f: CREME, max: 380 }), 'rise'), 'droite')),
    };
  };

  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  /* 18. Les panneaux de direction, cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, t0, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 420 : 680;
    return {
      html: IN(W / 2, tel ? 110 : 96, t0 + 0.1, pl('Pour aller plus loin', 34, { tf: OR }), 'pop')
        + L(`M${W / 2} ${SOL(tel)}V${tel ? 200 : 160}`, U('fonte'), 16)
        + items.map((x, i) => { const s = i % 2 ? -1 : 1, deux = tel && x.titre.length > 28, h = tel ? 116 : 84; return IN(W / 2, (tel ? 260 : 196) + i * (tel ? 138 : 100), x.a, `<a href="#/m/${x.vers}">${F(s > 0 ? `M${-w / 2} ${-h / 2}H${w / 2 - 22}L${w / 2 + 12} 0 ${w / 2 - 22} ${h / 2}H${-w / 2}Z` : `M${w / 2} ${-h / 2}H${-w / 2 + 22}L${-w / 2 - 12} 0 ${-w / 2 + 22} ${h / 2}H${w / 2}Z`, U('email'), ct(3.5))}${R(-w / 2 + 18, -h / 2 + 8, w - 36, h - 16, 'none', `rx="6" stroke="${[VE, OR, CY][i]}" stroke-width="2.5"`)}${T(0, deux ? -28 : -8, x.quoi, { s: 20, f: [VE, OR, CY][i], max: w - 60 })}${T(0, deux ? 0 : 24, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 25, f: CREME, max: w - 60 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* D'un plan à l'autre, un bus traverse et emporte la scène. */
  const dessus = ({ W, H, tel }) => { const l = W * 1.5, h = H * 0.86; return { html: `<g data-id="passe" opacity="0">${bus(l, { h, nom: 'LIGNE DE NUIT', s: 34 })}</g>` }; };
  function passage({ p, W, H, avant, cur, $ }) {
    const b = $?.('passe'); if (!b) return;
    if (!avant || p >= 1) { b.style.opacity = 0; return; }
    const l = W * 1.5;
    b.style.opacity = 1; b.setAttribute('transform', `translate(${n(lerp(-l / 2 - 40, W + l / 2 + 40, p))} ${H + 10})`);
    avant.style.opacity = p < 0.5 ? 1 : 0; cur.style.opacity = p < 0.5 ? 0 : 1;
  }

  FM.films['exigences-sla'] = { defs, fond, dessus, plans, passage, dur: 1.1 };
})();
