/* « Choisir la surface et le runtime », film « la grande gare de nuit » : les couleurs et le tableau à palettes de l'aérogare de la page.
   Une surface est une gare (qui conduit le train ?), un runtime est ce qui porte les valises. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#srf-${id})`;
  const INK = '#1a0b2e', PAP = '#fff4e2', JA = '#ffc23d', VE = '#53e39a', RG = '#ff6578', VI = '#6f45c4', TQ = '#2a8c7e', OR = '#ff9a5c', BL = '#63d6e0';
  const lg = (id, c, h = 0) => `<linearGradient id="srf-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="srf-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#131a4a', '#2c2a66', '#6b4884', '#d06f7c', '#ffb07a']) + lg('sol', ['#4a3268', '#221740', '#0f0a20']) + lg('cadre', ['#5d548e', '#231c44']) + lg('fer', ['#2c2358', '#8a7cc0', '#332860'], 1)
    + lg('email', ['#ffd566', '#ffb429']) + lg('loco', ['#ff9a6a', '#d23f5e', '#7c2050']) + lg('loco2', ['#9d86e8', '#5b43b0', '#2c2060']) + lg('loco3', ['#62d8c4', '#1f8d8a', '#124a5c']) + lg('mur', ['#7b6aa8', '#43356e']) + lg('verre', ['#fff1c0', '#ffab58'])
    + halo('h-or', '#ffd78a', 0.75) + halo('h-rg', '#ff5a70', 0.75) + halo('h-ve', '#6dffb0', 0.65) + halo('h-bl', '#8fd8ff', 0.6);

  /* ---------- Les pièces de la gare ---------- */
  const mots = (txt, s, k = 0.55) => Math.max(...String(txt).split('|').map((x) => x.length)) * s * k;
  /* Une plaque émaillée jaune, comme « Porte 4 » sur la page. */
  const email = (txt, s = 24, o = {}) => { const li = String(txt).split('|'), l = o.l || mots(txt, s) + 40, h = li.length * s * 1.2 + s * 0.8; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#0b0618', 'rx="12" opacity=".45"') + R(-l / 2, -h / 2, l, h, o.f || U('email'), `rx="12" ${ct(3.5)}`) + R(-l / 2 + 5, -h / 2 + 5, l - 10, h - 10, 'none', `rx="8" stroke="${o.t || INK}" stroke-width="1.6" opacity=".55"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.t || INK, w: 800, max: l - 20 }); };
  /* Une affichette sombre. */
  const pan = (txt, s = 22, c = '#c3b8f0', o = {}) => { const li = String(txt).split('|'), l = o.l || mots(txt, s) + 36, h = li.length * s * 1.2 + s * 0.8; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#0b0618', 'rx="12" opacity=".45"') + R(-l / 2, -h / 2, l, h, o.f || '#1d1540', `rx="12" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.t || '#fff4e2', w: 750, max: l - 20 }); };
  /* Le terme officiel, en très grand. */
  const terme = (mot, sous, l, c = JA) => { const li = String(sous).split('|'), h = 72 + li.length * 26; return R(-l / 2 + 5, -h / 2 + 7, l, h, '#0b0618', 'rx="16" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('cadre'), `rx="16" ${ct(4)}`) + R(-l / 2 + 8, -h / 2 + 8, l - 16, h - 16, '#120c2a', 'rx="10"') + T(0, -h / 2 + 52, mot, { s: 40, f: c, w: 900, max: l - 40 }) + T(0, -h / 2 + 86, sous, { s: 21, f: '#ecdcf5', w: 650, max: l - 32 }); };
  /* Une rangée du tableau à palettes, comme le panneau de la page. « etat » : ok, ko ou rien. */
  const palette = (l, txt, etat, s = 26, h = 52) => R(-l / 2, -h / 2, l, h, etat === 'ok' ? '#173f3a' : '#1d1838', `rx="7" ${ct(2.5)}`) + L(`M${-l / 2} 0H${l / 2}`, '#0d0a1e', 2.5) + T(-l / 2 + 16, s * 0.36, txt, { s, a: 'start', f: etat === 'ok' ? '#c8ffe0' : '#f1e9ff', w: 800, max: l - (etat ? 80 : 32) }) + (etat === 'ok' ? G(l / 2 - 30, 0, ok(18)) : etat === 'ko' ? G(l / 2 - 30, 0, ko(18)) : '');
  const tableau = (l, h) => R(-l / 2, 0, l, h, U('cadre'), `rx="18" ${ct(4)}`) + L(`M${-l / 2 + 14} 5H${l / 2 - 14}`, '#c3b8f0', 2.5) + R(-l / 2 + 11, 12, l - 22, h - 23, '#0d0a1e', 'rx="10"');
  /* Une valise, le pied en (0,0). */
  const valise = (w, h, c, txt, s = 19) => L(`M${-w * 0.18} ${-h}v-13h${w * 0.36}v13`, '#a99cdc', 5) + R(-w / 2, -h, w, h, c, `rx="10" ${ct(3)}`) + R(-w / 2 + 10, -h + 4, 6, h - 8, '#fff', 'opacity=".25"') + R(w / 2 - 17, -h + 4, 8, h - 8, '#000', 'opacity=".22"') + (txt ? R(-w / 2 + 5, -h / 2 - s * 0.9, w - 10, s * 1.7, PAP, `rx="5" ${ct(2)}`) + T(0, -h / 2 + s * 0.28, txt, { s, f: INK, max: w - 18 }) : '');
  const roue = (x, y, r) => C(x, y, r, '#150f2c', `stroke="#a99cdc" stroke-width="3"`) + C(x, y, r * 0.3, '#d9cbe4') + AMB('spin', 0, 1, '');
  /* Une locomotive vers la gauche, posée sur le rail en (0,0) ; « qui » est écrit sur son flanc, le conducteur porte sa casquette. */
  const loco = (col, qui, o = {}) => {
    const cap = o.cap || JA;
    return EL(0, 4, 160, 9, '#08040f', 'opacity=".45"') + R(-138, -40, 272, 16, '#2a2150', `rx="6" ${ct(3)}`) + F('M-138-40L-164-8H-128V-40z', '#8a7fb8', ct(3))
      + R(-102, -132, 30, 40, '#3a2c68', ct(3)) + R(-108, -142, 42, 14, '#5a4c94', `rx="4" ${ct(3)}`) + [0, 1, 2].map((i) => AMB('bob', 5, 2.4 + i * 0.4, C(-82 + i * 30, -164 - i * 13, 12 + i * 6, '#d9cdf5', `opacity="${(0.55 - i * 0.14).toFixed(2)}"`), i * 0.3)).join('')
      + R(-128, -100, 176, 62, U(col), `rx="26" ${ct(3.5)}`) + C(-128, -74, 9, JA, ct(2.5)) + C(-128, -74, 30, U('h-or'))
      + R(40, -138, 94, 102, U(col), `rx="8" ${ct(3.5)}`) + R(32, -150, 110, 16, '#2a2150', `rx="7" ${ct(3)}`) + R(52, -126, 70, 52, U('verre'), `rx="7" ${ct(3)}`)
      + C(86, -96, 14, '#f0b58c', ct(2.5)) + F('M66-74q2-14 20-14t20 14z', '#2a2150', ct(2)) + F('M70-106q2-16 16-16t16 16z', cap, ct(2.5)) + L('M64-105H98', cap, 5) + C(80, -95, 2, INK) + C(92, -95, 2, INK)
      + G(-40, -69, R(-76, -19, 152, 38, PAP, `rx="7" ${ct(2.5)}`) + T(0, 8, qui, { s: 24, f: INK, w: 900, max: 140 }))
      + [-96, -44, 8].map((x) => roue(x, -18, 22)).join('') + roue(68, -20, 19) + roue(112, -20, 19) + L('M-96-18H8', '#d9cbe4', 5);
  };
  /* Une gare : fronton, horloge, porte éclairée. Le pied en (0,0). */
  const gare = (w, h, o = {}) => EL(0, 2, w * 0.58, 8, '#08040f', 'opacity=".45"') + R(-w / 2, -h, w, h, U('mur'), ct(3.5)) + F(`M${-w / 2 - 12} ${-h}L0 ${-h - 46} ${w / 2 + 12} ${-h}z`, '#2c2358', ct(3.5)) + C(0, -h - 17, 12, PAP, ct(2.5)) + L(`M0 ${-h - 24}v7l6 3`, INK, 2.5)
    + (o.ferme ? R(-w * 0.2, -h * 0.55, w * 0.4, h * 0.55, '#3a2c58', ct(3)) + L(`M${-w * 0.2} ${-h * 0.4}h${w * 0.4}M${-w * 0.2} ${-h * 0.25}h${w * 0.4}M${-w * 0.2} ${-h * 0.1}h${w * 0.4}`, '#8a7fb8', 3) : EL(0, -h * 0.25, w * 0.4, h * 0.38, U('h-or')) + F(`M${-w * 0.18} 0V${-h * 0.4}a${w * 0.18} ${w * 0.18} 0 0 1 ${w * 0.36} 0V0z`, U('verre'), ct(3)))
    + [-0.36, 0.36].map((x) => R(w * x - 10, -h + 18, 20, 30, U('verre'), `rx="9" ${ct(2.5)}`)).join('');
  /* Des rails posés à la hauteur y. */
  const rails = (x0, x1, y) => many(Math.floor((x1 - x0) / 34) + 1, (i) => R(x0 + i * 34, y - 1, 12, 13, '#5a3f5e', 'rx="2"')) + L(`M${x0} ${y}H${x1}M${x0} ${y + 9}H${x1}`, '#c3b8f0', 3.5);
  const bulle = (txt, cote = 'g', s = 21, c = INK) => { const li = String(txt).split('|'), l = mots(txt, s, 0.54) + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, PAP, `stroke="${c}" stroke-width="3.5" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, w: 750, max: l - 20 }); };
  /* Un personnage et son nom, les pieds en (x,y). */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, 16, pan(nom, 19)) : ''), 'rise', o.z != null ? { z: o.z } : {});
  const umbrella = F('M-70 0A70 62 0 0 1 70 0q-12-14-23 0q-12-14-23 0q-12-14-24 0q-12-14-23 0q-12-14-23 0q-12-14-24 0z', U('loco'), ct(3.5)) + L('M0-62v-12M0 0v58a12 12 0 0 0 22 4', '#d9cbe4', 6);
  const feuilles = (w, h) => R(-w / 2, -h / 2, w, h, PAP, `rx="8" ${ct(3)}`) + many(Math.floor((h - 36) / 18), (i) => R(-w / 2 + 14, -h / 2 + 18 + i * 18, w - 28 - (i % 3) * 14, 7, '#b9a8c8', 'rx="3"'));
  const chariot = (cassé) => EL(0, 3, 110, 8, '#08040f', 'opacity=".45"') + L('M88-22L122-132', '#c3b8f0', 9) + L('M106-132h34', '#c3b8f0', 9) + R(-96, -34, 190, 16, U('fer'), `rx="6" ${ct(3)}`) + roue(-64, -13, 14) + (cassé ? '' : roue(62, -13, 14));
  const horloge = (r, h, m) => C(0, 0, r + 7, U('cadre'), ct(3.5)) + C(0, 0, r, PAP, ct(2)) + many(12, (i) => { const a = (i / 12) * Math.PI * 2; return L(`M${n(Math.sin(a) * r * 0.8)} ${n(-Math.cos(a) * r * 0.8)}L${n(Math.sin(a) * r * 0.9)} ${n(-Math.cos(a) * r * 0.9)}`, INK, 2.5); }) + L(`M0 0L${n(Math.sin(h / 12 * Math.PI * 2) * r * 0.5)} ${n(-Math.cos(h / 12 * Math.PI * 2) * r * 0.5)}`, INK, 6) + L(`M0 0L${n(Math.sin(m / 60 * Math.PI * 2) * r * 0.74)} ${n(-Math.cos(m / 60 * Math.PI * 2) * r * 0.74)}`, INK, 4) + C(0, 0, 5, '#d23f5e');

  /* ================= La halle de nuit ================= */
  const SOL = (tel) => (tel ? 628 : 452);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(17);
    const etoiles = many(60, () => C(h() * W, h() * sol * 0.55, 0.7 + h() * 1.4, '#fff', `opacity="${(0.3 + h() * 0.6).toFixed(2)}"`));
    const P = tel ? 240 : 320;
    const verriere = many(Math.ceil(W / P) + 1, (i) => { const x = i * P; return L(`M${x} ${sol}V190C${x} 70 ${x + P / 2} 40 ${x + P / 2} 40C${x + P / 2} 40 ${x + P} 70 ${x + P} 190`, '#6a5c9e', 5, 'opacity=".5"') + R(x - 7, 180, 14, sol - 180, U('fer'), 'opacity=".9"') + R(x - 14, 176, 28, 10, '#8a7cc0', 'rx="3"'); }) + L(`M0 190H${W}M0 112H${W}`, '#6a5c9e', 3, 'opacity=".4"');
    const ville = many(26, (i) => { const x = (i * W) / 24 - 10, hh = 26 + ((i * 47) % 66); return R(x, sol - 40 - hh, W / 26, hh + 40, '#2a1c4c', 'opacity=".9"') + R(x + 8, sol - 30 - hh, 5, 7, '#ffd78a', `opacity="${(i % 3) * 0.3}"`) + R(x + 20, sol - 12 - hh, 5, 7, '#ffd78a', `opacity="${((i + 1) % 3) * 0.3}"`); });
    const lointain = [0, 1, 2, 3].map((i) => R(i * 76, -28, 72, 24, '#8a7cc0', 'rx="6"') + many(4, (j) => R(i * 76 + 8 + j * 15, -23, 10, 9, '#ffe2a0', 'rx="2"')) + C(i * 76 + 14, -3, 4, '#150f2c') + C(i * 76 + 58, -3, 4, '#150f2c')).join('') + F('M-4-28H-34Q-56-26-58-4H-4z', '#d23f5e') + R(-44, -22, 16, 9, '#ffe2a0', 'rx="2"');
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + etoiles + ville + `<g data-id="rame">${lointain}</g>` + verriere + L(`M0 ${sol - 40}H${W}`, '#8a7cc0', 4, 'opacity=".8"') + R(-10, sol, W + 20, H - sol + 10, U('sol')) + L(`M0 ${sol + 1}H${W}`, '#ffb98e', 3, 'opacity=".8"')
        + L(`M0 ${sol + 14}H${W}`, JA, 5, 'stroke-dasharray="26 18" opacity=".55"') + many(9, (i) => L(`M${W / 2 + (i - 4) * W / 9} ${sol + 22}L${W / 2 + (i - 4) * W / 4.4} ${H}`, '#8a7cc0', 1.5, 'opacity=".25"'))
        + many(tel ? 2 : 3, (i) => { const x = P * (i + 0.5); return x < W ? L(`M${x} 40v34`, '#8a7cc0', 2, 'opacity=".7"') + AMB('flick', 0.15, 3 + i, C(x, 84, 34, U('h-or')), i * 0.3) + C(x, 82, 8, '#fff1c0') : ''; }),
      tick(t) { const r = arguments[1]('rame'); r.setAttribute('transform', `translate(${n(W + 60 - ((t * 38) % (W + 520)))} ${sol - 40})`); },
    };
  }
  const dessus = ({ W }) => ({ html: `<linearGradient id="srf-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#0f0a2a" stop-opacity=".88"/><stop offset="1" stop-color="#0f0a2a" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#srf-voile)"/>` });

  /* ================= Les plans ================= */
  const plans = {};

  plans['La phrase du contrat'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const contrat = () => { const w = tel ? 420 : 520, h = tel ? 300 : 260; return R(-w / 2 + 8, -h / 2 + 10, w, h, '#0b0618', 'rx="14" opacity=".45"') + R(-w / 2, -h / 2, w, h, PAP, `rx="14" ${ct(3.5)}`) + T(0, -h / 2 + 44, 'CONTRAT', { s: 30, f: INK, w: 900 })
      + [0, 1].map((i) => R(-w / 2 + 34, -h / 2 + 66 + i * 20, w - 68 - i * 70, 8, '#c9b59a', 'rx="4"')).join('')
      + `<g data-fx="etire" data-a="${k.ue - 0.5}">${R(-(tel ? 180 : 230), -22, tel ? 360 : 460, tel ? 92 : 80, '#ffd566', 'rx="8" opacity=".85"')}</g>`
      + `<g data-fx="fade" data-a="${k.phrase + 0.5}">${T(0, 10, 'Les calculs se font dans|l’Union européenne.', { s: tel ? 28 : 31, f: INK, w: 900, max: tel ? 380 : 440 })}</g>`
      + L(`M${-w / 2 + 40} ${h / 2 - 34}h${w * 0.34}`, INK, 2.5) + DRAW(`M${-w / 2 + 50} ${h / 2 - 44}q20-26 30-4t26-6 22 8 34-10`, '#3a6fc4', 4, k.accord + 0.3, 1.6); };
    const dossiers = many(4, (i) => G(i * 5, -i * 14, R(-62, -14, 124, 24, ['#6f45c4', '#2a8c7e', '#d23f5e', '#c98a16'][i], `rx="5" ${ct(2.5)}`) + R(-48, -8, 60, 11, PAP, 'rx="2"')));
    const carte = R(-130, -100, 260, 200, '#1d1540', `rx="16" stroke="${BL}" stroke-width="3"`) + F('M-34-72l28-6 24 12 22 2 2 30-14 24 10 28-24 22-34-4-26 10 4-34-12-26 14-22z', '#43356e', ct(3)) + T(0, 84, 'région en Allemagne', { s: 20, f: '#ecdcf5', max: 240 });
    return {
      html: rails(-20, W + 20, sol + 26)
        + IN(cx, tel ? 210 : 190, 0.2, K(0, 0, 1.2, umbrella), 'drop', { z: k.dossiers - 0.4 })
        + IN(cx, tel ? 370 : 322, k.assurance, email('Assurance annulation', tel ? 30 : 32), 'stamp', { z: k.dossiers - 0.3 })
        + IN(cx, tel ? 440 : 386, k.assurance + 1.4, pan('Raclette Palace + un grand assureur', 21, '#c3b8f0'), 'rise', { z: k.dossiers - 0.3 })
        + IN(tel ? 130 : 300, sol, k.dossiers - 0.2, dossiers, 'drop', { z: k.accord - 0.4 })
        + qui(tel ? 340 : 580, sol, tel ? 210 : 230, k.dossiers, 'robot', '', { z: k.accord - 0.4 })
        + IN(cx, tel ? 180 : 130, k.dossiers + 0.6, email('Claude lit les dossiers', 28), 'pop', { z: k.accord - 0.4 })
        + IN(cx, tel ? 262 : 206, k.decisions, pan('et prépare les décisions', 25, VE), 'pop', { z: k.accord - 0.4 })
        + IN(cx, tel ? 270 : 228, k.accord - 0.2, contrat(), 'drop', { z: k.aws - 0.3 })
        + IN(cx, tel ? 478 : 406, k.accord + 0.8, pan('Accord presque signé', 23, JA), 'rise', { z: k.phrase - 0.2 })
        + IN(cx, tel ? 100 : 100, k.aws - 0.2, email(tel ? 'Calculs : dans|l’Union européenne' : 'Les calculs : dans l’Union européenne', 24), 'haut')
        + qui(tel ? 110 : 220, sol, tel ? 180 : 210, k.aws - 0.4, 'albert', 'Albert')
        + IN(tel ? 150 : 270, tel ? 434 : 226, k.aws, bulle('Pas de souci, chez AWS !', 'g', 21), 'pop', { z: k.claude - 0.2 })
        + IN(tel ? 334 : 545, tel ? 262 : 300, k.allemagne - 1, carte + `<g data-fx="drop" data-a="${k.allemagne}">${G(0, -12, C(0, -18, 14, RG, ct(3)) + L('M0-4v18', INK, 4))}</g>`, 'pop', { z: k.silence - 0.1 })
        + qui(tel ? 372 : 790, sol, tel ? 180 : 210, k.claude - 0.5, 'virginie', 'Virginie')
        + IN(tel ? 396 : 770, tel ? 434 : 226, k.claude, bulle(tel ? 'Et Claude, il|calcule où, lui ?' : 'Et Claude, il calcule où, lui ?', 'd', 22), 'pop')
        + IN(cx, tel ? 280 : 320, k.silence, AMB('pulse', 0.05, 2, C(0, 0, 66, U('h-rg')) + T(0, 36, '?', { s: 110, f: JA, w: 900 })), 'stamp'),
    };
  };

  plans['La gare et les bagages'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, dy = tel ? 238 : 190;
    const xs = tel ? [82, 240, 398] : [180, 480, 780], gy = tel ? 500 : sol - 14, s = tel ? 0.78 : 1;
    const voies = xs.map((x, i) => DRAW(`M${x} ${gy - 140 * s}C${x} ${dy + 110} ${cx} ${dy + 130} ${cx} ${dy + 48}`, '#ffd78a', 6, k.dest - 0.7 + i * 0.15, 1, 'opacity=".85"')).join('');
    const dest = C(0, 0, 96, U('h-or')) + C(0, 0, 54, '#1d1540', `stroke="${JA}" stroke-width="5"`) + G(0, 46, perso('robot', 96)) + G(0, 72, email('Claude', 22));
    const porteur = chariot() + G(-52, -34, valise(84, 74, VI, '')) + G(34, -34, valise(76, 58, TQ, ''));
    const charge = [[k.fichiers, 'Fichiers', VI, -62, 0, 100, 60], [k.conversation, 'Conversation', TQ, 58, 0, 128, 60], [k.outils, 'Outils', '#d23f5e', -6, -64, 110, 56]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.deuxieme - 0.4}">${voies}${xs.map((x, i) => IN(x, gy, k.ville + i * 0.3, K(0, 0, s, gare(150, 110)), 'rise')).join('')}</g>`
        + IN(cx, dy, k.dest - 0.4, dest, 'pop', { z: k.deuxieme - 0.4 })
        + IN(cx, tel ? 100 : 88, k.ville, pan('Une ville, plusieurs gares', 25, JA), 'pop', { z: k.premiere - 0.3 })
        + IN(cx, tel ? 100 : 86, k.premiere - 0.2, email('De quelle gare pars-tu ?', 26), 'pop', { z: k.surface - 0.2 })
        + IN(cx, tel ? 576 : 500, k.premiere + 0.8, '', 'pop')
        + IN(tel ? 240 : 178, tel ? 582 : 150, k.surface - 0.2, terme('Surface', tel ? 'le service par lequel tu appelles Claude' : 'le service par lequel|tu appelles Claude', tel ? 420 : 300), 'stamp', { z: k.deuxieme - 0.4 })
        + IN(xs[0], gy - (tel ? 150 : 186), k.surface + 0.3, AMB('bob', 6, 1.4, F('M-20-24h40v18h14L0 22-34-6h14z', JA, ct(3))), 'drop', { z: k.deuxieme - 0.4 })
        + IN(cx, tel ? 100 : 100, k.deuxieme - 0.2, email('Qui porte les bagages ?', 28), 'pop', { z: k.runtime - 0.3 })
        + qui(tel ? 398 : 690, sol, tel ? 196 : 236, k.deuxieme, 'employe', '', { z: k.choisis - 0.4 })
        + IN(tel ? 190 : 450, sol, k.deuxieme + 0.2, K(0, 0, tel ? 1.15 : 1.35, chariot()), 'gauche', { z: k.choisis - 0.4 })
        + charge.map(([a, txt, c, x, y, w, h]) => { const q = tel ? 1.15 : 1.35; return IN((tel ? 190 : 450) + x * q, sol - (34 - y) * q, a - 0.1, K(0, 0, q, valise(w, h, c, txt, 18)), 'drop', { z: k.choisis - 0.4 }); }).join('')
        + IN(cx, tel ? 180 : 152, k.runtime - 0.2, terme('Runtime', 'ce qui fait tourner l’agent', tel ? 380 : 420, VE), 'stamp', { z: k.choisis - 0.4 })
        + IN(cx, tel ? 104 : 96, k.choisis - 0.1, email('D’abord la gare', 30), 'stamp')
        + IN(tel ? 150 : 300, sol, k.choisis, K(0, 0, tel ? 1 : 1.3, gare(170, 130, { ferme: true })), 'rise')
        + qui(tel ? 360 : 640, sol, tel ? 170 : 200, k.porteur - 0.5, 'employe', '')
        + IN(tel ? 320 : 560, sol, k.porteur - 0.3, K(0, 0, 0.66, porteur), 'droite')
        + IN(tel ? 150 : 300, sol - (tel ? 66 : 90), k.pas - 0.2, ko(44), 'stamp')
        + IN(cx, tel ? 220 : 180, k.pas + 0.1, pan(tel ? 'Le porteur ne travaille|pas dans cette gare' : 'Le porteur ne travaille pas dans cette gare', 24, RG), 'pop'),
    };
  };

  plans['Le panneau ment un peu'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const pos = tel ? [[240, 330], [240, 590]] : [[250, sol], [710, sol]];
    const s = tel ? 1 : 1.08;
    const quai = (i) => rails(pos[i][0] - 220, pos[i][0] + 220, pos[i][1] + 2);
    const recu = R(-44, -56, 88, 112, PAP, `rx="6" ${ct(3)}`) + T(0, -30, 'Facture', { s: 19, f: INK }) + T(0, 2, 'AWS', { s: 26, f: '#d86a10', w: 900 }) + [0, 1].map((j) => R(-28, 18 + j * 14, 56, 6, '#b9a8c8')).join('');
    const pas = (i) => (tel ? [[66, 150], [66, 410]][i] : [[100, 246], [560, 246]][i]);
    const nomCP = tel ? 150 : 148;
    return {
      html: /* les deux quais AWS */ `<g data-fx="fade" data-a="0" data-z="${k.google - 0.4}">${quai(0)}${quai(1)}</g>`
        + IN(cx, tel ? 92 : 88, k.pointe, email('Gare « AWS »', 30), 'drop', { z: k.deux - 0.2 })
        + qui(tel ? 240 : 480, tel ? 590 : sol, tel ? 200 : 230, k.pointe + 0.2, 'albert', '', { z: k.premiere - 0.3 })
        + [0, 1].map((i) => IN(tel ? 360 : pos[i][0], tel ? pos[i][1] - 190 : 106, k.deux + i * 0.25, email('AWS', 34, { l: tel ? 150 : 190 }), 'stamp', { z: k.google - 0.4 })).join('')
        + IN(pos[0][0], pos[0][1], k.premiere - 0.3, K(0, 0, s, loco('loco', 'Anthropic', { cap: OR })), 'droite', { z: k.google - 0.4 })
        + IN(tel ? 130 : pos[0][0], tel ? 140 : nomCP + 24, k.anthropic, pan(tel ? 'Anthropic|conduit' : 'Anthropic conduit', 24, OR), 'pop', { z: k.cp - 0.2 })
        + IN(tel ? 130 : pos[0][0], tel ? 140 : nomCP + 24, k.cp - 0.1, terme(tel ? 'Claude Platform' : 'Claude Platform on AWS', tel ? 'on AWS :|Anthropic conduit' : 'Anthropic conduit', tel ? 244 : 420, OR), 'stamp', { z: k.meme - 0.3 })
        + IN(pos[1][0], pos[1][1], k.seconde - 0.3, K(0, 0, s, loco('loco2', 'AWS', { cap: '#ff9900' })), 'droite', { z: k.google - 0.4 })
        + IN(tel ? 130 : pos[1][0], tel ? 400 : nomCP + 24, k.seconde + 1, pan(tel ? 'AWS|conduit' : 'AWS conduit', 24, '#b9a8ff'), 'pop', { z: k.bedrock - 0.2 })
        + IN(tel ? 130 : pos[1][0], tel ? 400 : nomCP + 24, k.bedrock - 0.1, terme('Amazon Bedrock', 'AWS conduit', tel ? 244 : 380, '#c8b8ff'), 'stamp', { z: k.meme - 0.3 })
        + [0, 1].map((i) => IN(...(tel ? [76, pas(i)[1]] : [pos[i][0] - 70, 176]), k.meme + i * 0.3, K(0, 0, 1, recu), 'drop', { z: k.google - 0.4 })).join('')
        + [0, 1].map((i) => IN(...(tel ? [176, pas(i)[1] + 14] : [pos[i][0] + 70, 180]), k.meme + 0.6 + i * 0.3, R(-46, -36, 92, 72, '#ff9900', `rx="10" ${ct(3)}`) + C(0, -12, 12, PAP, ct(2)) + T(0, 24, 'IAM', { s: 22, f: INK, w: 900 }), 'pop', { z: k.donnees - 0.3 })).join('')
        + [0, 1].map((i) => IN(...(tel ? [180, pas(i)[1] + 16] : [pos[i][0] + 86, 180]), k.donnees - 0.2 + i * 0.25, valise(132, 66, i ? VI : '#d23f5e', 'tes données', 19), 'stamp', { z: k.google - 0.4 })).join('')
        + IN(cx, tel ? 676 : 500, k.donnees, pan(tel ? 'Pas la même entreprise|qui lit tes données' : 'Pas la même entreprise qui lit tes données', 23, RG), 'rise', { z: k.google - 0.4 })
        /* Google */
        + `<g data-fx="fade" data-a="${k.google - 0.2}" data-z="${k.microsoft - 0.4}">${quai(0)}${quai(1)}</g>`
        + IN(cx, tel ? 88 : 94, k.google - 0.1, email('Google Cloud : deux offres', 27), 'drop', { z: k.microsoft - 0.4 })
        + IN(pos[0][0], pos[0][1], k.google + 0.3, K(0, 0, s, loco('loco', 'Anthropic', { cap: OR })), 'droite', { z: k.microsoft - 0.4 })
        + IN(pos[1][0], pos[1][1], k.google + 1.2, K(0, 0, s, loco('loco3', 'Google', { cap: BL })), 'droite', { z: k.microsoft - 0.4 })
        + IN(tel ? 240 : pos[0][0], tel ? 145 : 200, k.google + 1, pan('Anthropic conduit', 25, OR), 'pop', { z: k.microsoft - 0.4 })
        + IN(tel ? 240 : pos[1][0], tel ? 400 : 200, k.google + 2.2, pan('Google conduit', 25, BL), 'pop', { z: k.vertex - 0.3 })
        + IN(tel ? 240 : pos[1][0], tel ? 390 : 200, k.vertex - 0.2, terme('Vertex AI', 'le nom longtemps porté', tel ? 340 : 360, BL), 'stamp', { z: k.microsoft - 0.4 })
        /* Microsoft */
        + `<g data-fx="fade" data-a="${k.microsoft - 0.2}" data-z="${k.facture - 0.3}">${rails(-20, W + 20, sol + 2)}</g>`
        + IN(cx, tel ? 190 : 150, k.foundry - 0.3, terme('Microsoft Foundry', 'toujours Anthropic qui conduit', tel ? 420 : 500, JA), 'stamp', { z: k.facture - 0.3 })
        + IN(cx, sol, k.microsoft - 0.1, K(0, 0, tel ? 1.25 : 1.4, loco('loco', 'Anthropic', { cap: OR })), 'droite', { z: k.facture - 0.3 })
        /* la question */
        + IN(cx, tel ? 140 : 100, k.facture - 0.1, tableau(tel ? 440 : 600, tel ? 340 : 262), 'fade')
        + IN(cx, tel ? 220 : 180, k.facture, palette(tel ? 400 : 540, 'Qui envoie la facture ?', 'ko', 27, 64), 'leve')
        + IN(cx, tel ? 320 : 280, k.conduit - 0.2, palette(tel ? 400 : 540, 'Qui conduit ?', 'ok', 36, 84), 'leve')
        + (tel ? IN(cx, sol + 30, k.conduit + 0.2, K(0, 0, 0.9, loco('loco', '', { cap: JA })), 'droite') : ''),
    };
  };

  plans['Pas les mêmes services'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    /* Une échoppe de quai, ouverte ou rideau baissé, le pied en (0,0). */
    const echoppe = (w, h, nom, ouverte, ico, s = 21) => EL(0, 2, w * 0.55, 6, '#08040f', 'opacity=".45"') + R(-w / 2, -h, w, h, U('mur'), `rx="6" ${ct(3)}`) + R(-w / 2 + 9, -h + 40, w - 18, h - 48, ouverte ? U('verre') : '#3a2c58', ct(2.5))
      + (ouverte ? G(0, -(h - 40) / 2, ico) : many(Math.floor((h - 56) / 12), (i) => L(`M${-w / 2 + 12} ${-h + 52 + i * 12}h${w - 24}`, '#8a7fb8', 3)) + G(0, -(h - 40) / 2, ko(19)))
      + F(`M${-w / 2 - 6} ${-h + 40}V${-h + 4}H${w / 2 + 6}V${-h + 40}` + many(5, (i) => `q${-(w + 12) / 10} 12 ${-(w + 12) / 5} 0`) + 'z', ouverte ? U('email') : '#5a4c94', ct(3)) + T(0, -h + 28, nom, { s, f: ouverte ? INK : '#f1e9ff', w: 850, max: w - 8 });
    const bulleI = R(-30, -22, 60, 40, '#fff4e2', `rx="16" ${ct(3)}`) + F('M-14 16l-8 14 20-14z', PAP, ct(2.5)) + C(-13, -2, 4, INK) + C(0, -2, 4, INK) + C(13, -2, 4, INK);
    const cle = C(-12, 0, 14, 'none', `stroke="${INK}" stroke-width="7"`) + L('M2 0H34M24 0v11M34 0v11', INK, 7);
    const pdf = R(-22, -28, 44, 56, PAP, `rx="5" ${ct(3)}`) + R(-26, 0, 52, 18, '#d23f5e', 'rx="3"') + T(0, 15, 'PDF', { s: 19, w: 900 });
    const xs = tel ? [86, 240, 394] : [92, 236, 380], xd = tel ? [86, 240, 394] : [580, 724, 868];
    const y1 = tel ? 360 : sol, y2 = tel ? 612 : sol, w = tel ? 140 : 132, h = tel ? 140 : 180;
    const sandwich = F('M-56 10L0-40 56 10z', '#e9b262', ct(3.5)) + R(-56, 10, 112, 10, '#53c07a', ct(2.5)) + R(-56, 20, 112, 12, '#ffd566', ct(2.5)) + R(-56, 32, 112, 16, '#e9b262', `rx="6" ${ct(3.5)}`);
    return {
      html: /* toutes des trains, pas toutes une consigne */ IN(cx, tel ? 92 : 94, k.gares, pan('Toutes les gares ont des trains', 24, JA), 'pop', { z: k.idee - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.idee - 0.3}">${rails(-20, W + 20, tel ? 612 : sol)}</g>`
        + IN(tel ? 260 : 300, tel ? 612 : sol, k.gares, K(0, 0, tel ? 0.85 : 1, loco('loco', 'un train', {})), 'droite', { z: k.idee - 0.3 })
        + IN(tel ? 130 : 600, tel ? 350 : sol, k.consigne - 0.2, echoppe(tel ? 180 : 170, tel ? 170 : 200, 'Consigne', false, ''), 'drop', { z: k.idee - 0.3 })
        + IN(tel ? 350 : 820, tel ? 350 : sol, k.resto - 0.2, echoppe(tel ? 180 : 170, tel ? 170 : 200, 'Restaurant', false, ''), 'drop', { z: k.idee - 0.3 })
        + IN(cx, tel ? 280 : 220, k.idee, email('Une seule idée suffit', 34), 'stamp', { z: k.produit - 0.3 })
        /* ce que le modèle produit / ce qu'un serveur exécute */
        + IN(tel ? 240 : 236, tel ? 128 : 130, k.produit - 0.1, terme('Claude le produit', 'à peu près partout', tel ? 400 : 420, VE), 'stamp', { z: tel ? k.serveur - 0.3 : k.complete - 0.4 })
        + [[k.repondre, 'Répondre', bulleI], [k.outil, 'Outil', cle], [k.pdf, 'PDF', pdf]].map(([a, nom, ico], i) => IN(xs[i], y1, a - 0.2, echoppe(w, h, nom, true, ico), 'drop', { z: k.complete - 0.4 })).join('')
        + IN(tel ? 240 : 724, tel ? 418 : 130, k.serveur - 0.1, terme('Un serveur l’exécute', 'ou le garde : manque souvent', tel ? 400 : 420, RG), 'stamp', { z: k.complete - 0.4 })
        + [[k.code, 'Code'], [k.web, 'Web'], [k.fichier, 'Fichiers']].map(([a, nom], i) => IN(xd[i], y2, a - 0.2, echoppe(w, tel ? 130 : h, nom, false, ''), 'drop', { z: k.complete - 0.4 })).join('')
        /* la gare la plus complète */
        + IN(cx, tel ? 104 : 102, k.complete, email('La gare la plus complète', 28), 'pop', { z: k.sandwich - 0.3 })
        + IN(cx, tel ? 185 : 170, k.api - 0.2, terme('API Claude', 'la gare d’Anthropic', tel ? 360 : 420), 'stamp', { z: k.sandwich - 0.3 })
        + ['Réponses', 'Outils', 'PDF', 'Code', 'Web', 'Fichiers'].map((nom, i) => IN(tel ? 90 + (i % 3) * 150 : 100 + i * 152, tel ? 430 + Math.floor(i / 3) * 180 : sol, k.complete + 0.2 + i * 0.14, echoppe(tel ? 140 : 136, tel ? 150 : 170, nom, true, ok(22)), 'rise', { z: k.sandwich - 0.3 })).join('')
        /* le sandwich */
        + IN(cx, tel ? 100 : 98, k.sandwich - 0.1, email(tel ? 'Apporte ton sandwich ?' : 'Avant de changer de gare : ton sandwich ?', 25), 'pop', { z: k.recherche - 0.3 })
        + qui(tel ? 110 : 250, sol, tel ? 210 : 250, k.sandwich - 0.3, 'albert', '')
        + IN(tel ? 330 : 530, tel ? 420 : 300, k.sandwich, AMB('bob', 5, 2.2, C(0, 0, 100, U('h-or')) + K(0, 0, tel ? 1.3 : 1.6, sandwich)), 'drop')
        + IN(cx, tel ? 120 : 112, k.recherche - 0.2, terme('Ton propre outil', 'de recherche, si le web manque', tel ? 420 : 460, VE), 'stamp')
        + IN(tel ? 330 : 530, tel ? 540 : 402, k.recherche, pan('ta recherche web', 23, VE), 'pop')
        + IN(tel ? 340 : 780, tel ? 290 : 250, k.prix - 0.1, AMB('sway', 5, 3, L('M0-74v34', '#d9cbe4', 3) + F('M-100-40h200v112h-200z', PAP, ct(3.5)) + T(0, -8, 'Le prix :', { s: 24, f: '#d23f5e', w: 900 }) + T(0, 26, 'à toi de', { s: 23, f: INK }) + T(0, 54, 'l’entretenir', { s: 23, f: INK })), 'drop'),
    };
  };

  plans['Quatre questions en une'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const q = [[k.ou, 'Où calculé ?', 'où la réponse est calculée'], [k.rangees, 'Où rangé ?', 'les données stockées'], [k.temps, 'Combien de temps ?', 'la durée de garde'], [k.ouvrir, 'Qui peut ouvrir ?', 'les accès']];
    const bx = tel ? 240 : 600, bw = tel ? 440 : 600;
    const consigne = R(-110, -150, 220, 150, U('cadre'), `rx="10" ${ct(3.5)}`) + many(6, (i) => R(-100 + (i % 3) * 68, -140 + Math.floor(i / 3) * 68, 62, 62, '#43356e', `rx="5" ${ct(2)}`) + C(-48 + (i % 3) * 68, -108 + Math.floor(i / 3) * 68, 4, JA));
    const sablier = R(-40, -76, 80, 12, '#c98a16', `rx="4" ${ct(2.5)}`) + R(-40, 64, 80, 12, '#c98a16', `rx="4" ${ct(2.5)}`) + F('M-32-64H32C32-30 6-14 6 0S32 30 32 64H-32C-32 30-6 14-6 0S-32-30-32-64z', '#d8f4ff', `${ct(3)} opacity=".9"`) + F('M-26 62C-22 34-8 28 0 24 8 28 22 34 26 62z', '#ffb429') + L('M0 0v26', '#ffb429', 3);
    return {
      html: IN(cx, tel ? 100 : 100, k.juriste, email('Le juriste de l’assureur appelle', 25), 'pop', { z: k.sourit - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.ou - 0.4}">${qui(tel ? 112 : 240, sol, tel ? 210 : 250, k.juriste, 'expert', 'Le juriste')}${qui(tel ? 370 : 720, sol, tel ? 200 : 236, k.sourit - 0.3, 'virginie', 'Virginie')}</g>`
        + IN(tel ? 160 : 290, tel ? 386 : 190, k.europe - 1.3, bulle(tel ? 'Nos données, elles|restent bien en Europe ?' : 'Nos données, elles restent bien en Europe ?', 'g', 22), 'pop', { z: k.quatre - 0.2 })
        + IN(cx, tel ? 180 : 170, k.quatre - 0.1, T(-80, 30, '1', { s: 90, f: '#c3b8f0', w: 900 }) + L('M-30 0H30M14-16L32 0 14 16', JA, 10) + T(90, 30, '4', { s: 110, f: JA, w: 900 }), 'stamp', { z: k.ou - 0.4 })
        + IN(cx, tel ? 262 : 260, k.quatre + 0.4, pan('quatre questions d’un coup', 24, JA), 'pop', { z: k.ou - 0.4 })
        /* les quatre palettes */
        + IN(bx, tel ? 74 : 74, k.ou - 0.4, tableau(bw, tel ? 446 : 396), 'fade', { z: k.allemagne - 0.4 })
        + q.map(([a, t1, t2], i) => { const y = (tel ? 138 : 134) + i * (tel ? 106 : 92); return IN(bx, y, a - 0.2, palette(bw - 40, t1, null, 30, 56), 'leve', { z: k.allemagne - 0.4 }) + IN(bx, y + (tel ? 50 : 46), a + 0.3, T(0, 0, t2, { s: 20, f: '#b9a8ff', w: 650 }), 'fade', { z: k.allemagne - 0.4 }); }).join('')
        + (tel ? '' : `<g data-fx="fade" data-a="${k.ou}" data-z="${k.allemagne - 0.4}">${K(160, sol, 1, loco('loco3', 'données', {}))}</g>`)
        + IN(cx, tel ? 570 : 502, k.bonne, email(tel ? 'Une réponse ne dit rien|des trois autres' : 'Une bonne réponse à l’une ne dit rien des autres', 24), 'stamp', { z: k.allemagne - 0.4 })
        /* des données en Allemagne, trop longtemps */
        + IN(cx, tel ? 130 : 110, k.allemagne - 0.1, email('Données en Allemagne', 30), 'drop')
        + IN(tel ? 150 : 340, sol, k.allemagne, K(0, 0, tel ? 1.1 : 1.35, consigne), 'rise')
        + IN(tel ? 150 : 340, sol - (tel ? 215 : 265), k.allemagne + 0.4, G(0, 0, ok(30)), 'stamp')
        + IN(tel ? 370 : 650, tel ? 500 : 320, k.allemagne + 1, AMB('sway', 4, 3, K(0, 0, tel ? 1.35 : 1.6, sablier)), 'pop')
        + IN(cx, tel ? 226 : 196, k.longtemps - 0.3, pan('… et y rester trop longtemps', 25, RG), 'stamp'),
    };
  };

  plans['Où passe le train'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    /* Le levier d'aiguillage : trois positions. */
    const cran = (txt, etat) => pan(txt, 24, etat === 'ko' ? RG : VE, { l: tel ? 140 : 190 }) + G(tel ? 56 : 82, -26, etat === 'ko' ? ko(17) : ok(17));
    const lx = tel ? [86, 240, 394] : [220, 480, 740], ly = tel ? 360 : 268;
    const levier = R(-70, -26, 140, 26, U('cadre'), `rx="8" ${ct(3)}`) + `<g data-id="manche">${L('M0 -14V-96', '#c3b8f0', 12)}${C(0, -104, 17, RG, ct(3))}</g>`;
    /* La carte : l'Union est la zone étoilée. */
    const zx = tel ? 240 : 330, zy = tel ? 322 : 282, rx = tel ? 170 : 210, ry = tel ? 120 : 130;
    const zone = EL(0, 0, rx, ry, '#22306e', `stroke="${JA}" stroke-width="4" stroke-dasharray="12 10" opacity=".95"`) + many(12, (i) => { const a = (i / 12) * Math.PI * 2; return i >= 2 && i <= 4 ? '' : T(Math.cos(a) * (rx - 24), Math.sin(a) * (ry - 20) + 7, '★', { s: 19, f: JA }); }) + G(0, ry - (tel ? 30 : 36), pan('Union européenne', 21, JA));
    const ville = (nom, c) => C(0, 0, 13, c, ct(3)) + G(0, 34, pan(nom, 20, c));
    const fr = [zx + (tel ? 30 : 50), zy + (tel ? 22 : 20)], lon = tel ? [90, 490] : [640, 380];
    const monde = tel ? [[50, 190], [440, 200], [430, 470], [60, 480], [250, 520]] : [[80, 150], [540, 150], [660, 400], [60, 420], [420, 480]];
    return {
      html: IN(cx, tel ? 100 : 98, k.trajet, email('Le trajet d’abord', 28), 'pop', { z: k.api - 0.4 })
        + `<g data-fx="fade" data-a="0" data-z="${k.restent - 0.4}">${rails(-20, W + 20, sol)}</g>`
        + IN(cx, sol, k.trajet, K(0, 0, tel ? 1 : 1.15, loco('loco', 'Anthropic', { cap: OR })), 'droite', { z: k.geo - 0.4 })
        + IN(cx, tel ? 100 : 98, k.api, pan('API Claude : un réglage', 24, OR), 'pop', { z: k.cp - 0.3 })
        + IN(cx, tel ? 185 : 160, k.geo - 0.2, terme('inference_geo', 'choisit la zone du calcul', tel ? 380 : 420), 'stamp', { z: k.restent - 0.4 })
        + IN(cx, tel ? 470 : 420, k.geo, levier, 'rise', { z: k.cp - 0.3 })
        + IN(lx[0], ly, k.usa - 0.2, cran('us', 'ok'), 'pop', { z: k.restent - 0.4 })
        + IN(lx[1], tel ? 280 : ly - 10, k.usa + 1.2, cran('global', 'ok'), 'pop', { z: tel ? k.restent - 0.4 : k.cp - 0.3 })
        + IN(lx[2], ly, k.europe - 0.2, cran(tel ? 'Europe' : 'Europe', 'ko'), 'stamp', { z: k.restent - 0.4 })
        + IN(cx, tel ? 100 : 98, k.cp - 0.1, email(tel ? 'Claude Platform on AWS|même règle' : 'Claude Platform on AWS : même règle', 24), 'drop', { z: k.restent - 0.4 })
        + `<g data-id="idee" opacity="0">${C(0, 0, 54, U('h-or'))}${C(0, -6, 24, '#ffe27a', ct(3))}${R(-11, 16, 22, 16, '#a99cdc', `rx="4" ${ct(2.5)}`)}</g>`
        + IN(tel ? 240 : 480, tel ? 470 : 268, k.eau - 0.4, `<g data-fx="fade" data-a="${k.eau + 0.3}">${EL(0, 38, 100, 18, '#3fb8c9', ct(3))}${L('M-46 20q-8-30-28-30M46 20q8-30 28-30M0 16v-40', '#bff4ff', 6)}</g>`, 'pop', { z: k.restent - 0.4 })
        /* Bedrock et Vertex AI */
        + IN(tel ? 240 : 270, tel ? 160 : 160, k.restent - 0.1, terme('Bedrock', 'AWS conduit', tel ? 320 : 340, '#c8b8ff'), 'stamp', { z: k.quai - 0.3 })
        + IN(tel ? 240 : 690, tel ? 300 : 160, k.restent + 0.5, terme('Vertex AI', 'Google conduit', tel ? 320 : 340, BL), 'stamp', { z: k.quai - 0.3 })
        + `<g data-fx="fade" data-a="${k.restent - 0.2}" data-z="${k.quai - 0.3}">${rails(-20, W + 20, sol)}</g>`
        + IN(tel ? 240 : 270, sol, k.restent, K(0, 0, tel ? 0.95 : 1.1, loco('loco2', 'Bedrock', {})), 'droite', { z: k.quai - 0.3 })
        + (tel ? '' : IN(700, sol, k.restent + 0.6, K(0, 0, 1.1, loco('loco3', 'Vertex AI', { cap: BL })), 'droite', { z: k.quai - 0.3 }))
        + IN(cx, tel ? 400 : 262, k.quai - 0.2, email('Attention au quai !', 34), 'stamp', { z: k.global - 0.2 })
        /* la carte */
        + IN(zx, zy, k.global - 0.3, zone, 'pop')
        + monde.map(([x, y], i) => DRAW(`M${zx} ${zy}Q${(zx + x) / 2} ${Math.min(zy, y) - 40} ${x} ${y}`, RG, 5, k.global + 0.6 + i * 0.25, 0.8, '') + IN(x, y, k.global + 1.3 + i * 0.25, T(0, 14, '?', { s: 40, f: RG, w: 900 }), 'pop', { z: k.eu - 0.3 })).join('').replace(/data-a="([\d.]+)" data-d="0.8" /g, `data-a="$1" data-d="0.8" data-z="${k.eu - 0.3}" `)
        + IN(tel ? 240 : 760, tel ? 120 : 170, k.global, terme('Quai global', tel ? 'là où il y a de la place' : 'là où il y a|de la place', tel ? 360 : 300, RG), 'stamp', { z: k.eu - 0.3 })
        + IN(tel ? 240 : 760, tel ? 120 : 170, k.eu - 0.2, terme('Quai européen', tel ? 'le calcul reste dans l’Union' : 'le calcul reste|dans l’Union', tel ? 360 : 300, VE), 'stamp')
        + `<g data-id="tour" opacity="0">${R(-24, -15, 48, 28, U('loco'), `rx="9" ${ct(3)}`)}${R(-14, -9, 12, 11, PAP)}${R(4, -9, 12, 11, PAP)}</g>`
        + IN(fr[0], fr[1], k.francfort - 0.4, ville('Francfort', VE), 'drop')
        + IN(fr[0] + 36, fr[1] - 24, k.francfort + 0.1, ok(20), 'stamp')
        + IN(lon[0], lon[1], k.londres - 0.1, ville('Londres', RG), 'drop')
        + DRAW(`M${lon[0]} ${lon[1] - 16}q${tel ? -40 : 30}-50 ${tel ? 10 : 70} -${tel ? 30 : 60}`, RG, 6, k.londres + 1.4, 0.8)
        + IN(tel ? 320 : 830, tel ? 560 : 430, k.dehors - 0.8, pan(tel ? 'calcul sur place :|hors de l’Union' : 'calcul sur place :|donc hors de l’Union', 22, RG), 'stamp'),
      tick(t, $) {
        const m = $('manche'); if (m) { const a = t < k.usa ? 0 : t < k.usa + 1.2 ? -36 : t < k.europe ? 0 : 36 * Math.sin(Math.min(1, (t - k.europe) * 2) * Math.PI); m.setAttribute('transform', `rotate(${n(a)} 0 -14)`); }
        const i = $('idee'); if (i) { const p = pr(t, k.eau - 0.9, 1.2, E.in); i.setAttribute('transform', `translate(${tel ? 240 : 480} ${n((tel ? 260 : 216) + p * (tel ? 220 : 66))}) rotate(${n(p * 60)})`); i.style.opacity = t > k.cp + 1 && p < 1 ? 1 : 0; }
        const tr = $('tour'); if (tr) { const a = (t - k.eu) * 1.5; tr.setAttribute('transform', `translate(${n(zx + Math.cos(a) * rx * 0.55)} ${n(zy + Math.sin(a) * ry * 0.5)}) rotate(${n(Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 57.3 + 180)})`); tr.style.opacity = t > k.eu ? 1 : 0; }
      },
    };
  };

  plans['Combien de temps'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const casier = (w, h, titre, ico) => R(-w / 2, -h / 2, w, h, U('cadre'), `rx="12" ${ct(3.5)}`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 58, '#43356e', `rx="6" ${ct(2)}`) + G(0, -22, ico) + T(0, h / 2 - 17, titre, { s: 20, max: w - 14 });
    const ticketM = (nom) => R(-100, -34, 200, 68, PAP, `rx="10" ${ct(3)}`) + C(-100, 0, 10, '#2c2358') + C(100, 0, 10, '#2c2358') + T(0, 10, nom, { s: 28, f: INK, w: 900, max: 170 });
    const doc = R(-26, -34, 52, 68, PAP, `rx="5" ${ct(3)}`) + [0, 1, 2].map((i) => R(-17, -20 + i * 15, 34, 6, '#a58ac0')).join('');
    const hist = [0, 1, 2].map((i) => R(-44 + (i % 2) * 22, -34 + i * 25, 66, 20, i % 2 ? BL : PAP, `rx="9" ${ct(2.5)}`)).join('');
    const papier = R(-70, -90, 140, 180, PAP, `rx="10" ${ct(3.5)}`) + T(0, -55, 'Accord', { s: 25, f: INK, w: 900 }) + T(0, -26, 'ZDR', { s: 30, f: '#6f45c4', w: 900 }) + [0, 1].map((i) => R(-50, -6 + i * 16, 100, 7, '#b9a8c8')).join('') + DRAW('M-48 58q14-26 24-2t24-8 20 10 30-14', '#3a6fc4', 4, k.signe - 0.2, 1);
    return {
      html: IN(cx, tel ? 110 : 106, k.deuxieme, email('Combien de temps ?', 32), 'pop', { z: k.zdr - 0.3 })
        + IN(cx, tel ? 360 : 300, k.deuxieme + 0.3, AMB('sway', 3, 4, K(0, 0, tel ? 1.6 : 1.5, horloge(70, 10, 10))), 'pop', { z: k.zdr - 0.3 })
        + IN(cx, tel ? 546 : 452, k.accord - 0.2, pan(tel ? 'un accord : les échanges|ne sont pas gardés' : 'un accord, et les échanges ne sont pas gardés', 23, VE), 'rise', { z: k.zdr - 0.3 })
        + IN(cx, tel ? 130 : 126, k.zdr - 0.2, terme('Zero data retention', 'aucune conservation des échanges', tel ? 440 : 540, VE), 'stamp', { z: k.tout - 0.3 })
        + IN(tel ? 130 : 290, tel ? 350 : 310, k.case - 0.6, R(-108, -80, 216, 160, '#221844', `rx="12" ${ct(3.5)}`) + R(-80, -20, 40, 40, PAP, `rx="6" ${ct(3)}`) + T(20, 10, 'zdr=on', { s: 25, f: '#b9a8ff' }) + T(0, -48, 'dans ton code', { s: 20, f: '#ecdcf5' }), 'gauche', { z: k.tout - 0.3 })
        + IN(tel ? 212 : 388, tel ? 278 : 236, k.case, ko(32), 'stamp', { z: k.tout - 0.3 })
        + IN(tel ? 350 : 670, tel ? 350 : 310, k.signe - 0.6, papier, 'droite', { z: k.tout - 0.3 })
        + IN(cx, tel ? 540 : 462, k.signe - 0.1, email(tel ? 'Ça se demande|et ça se signe' : 'Ça se demande, et ça se signe', 26), 'stamp', { z: k.tout - 0.3 })
        /* hors accord */
        + IN(cx, tel ? 100 : 100, k.tout - 0.1, email('Ça ne couvre pas tout', 30), 'drop', { z: k.modeles - 0.3 })
        + IN(tel ? 135 : 300, tel ? 300 : 280, k.fichier - 0.2, casier(tel ? 210 : 260, 200, 'un fichier stocké', K(0, 0, 1.3, doc)), 'rise', { z: k.modeles - 0.3 })
        + IN(tel ? 345 : 660, tel ? 300 : 280, k.agent - 0.2, casier(tel ? 210 : 260, 200, 'historique d’agent', hist), 'rise', { z: k.modeles - 0.3 })
        + [0, 1].map((i) => IN(tel ? [135, 345][i] : [300, 660][i], tel ? 440 : 426, k.hors - 0.2 + i * 0.2, pan('hors accord', 24, RG), 'stamp', { z: k.modeles - 0.3 })).join('')
        /* les modèles */
        + IN(cx, tel ? 100 : 100, k.modeles - 0.1, email('Certains modèles non plus', 28), 'drop', { z: k.gare - 0.3 })
        + [[k.fable, 'Fable'], [k.mythos, 'Mythos'], [k.opus, 'Opus 5.6']].map(([a, nom], i) => IN(tel ? 150 : 200 + i * 280, tel ? 190 + i * 92 : 196, a - 0.1, ticketM(nom), 'gauche', { z: k.gare - 0.3 })).join('')
        + IN(tel ? 366 : cx, tel ? 282 : 340, k.trente - 0.2, C(0, 0, 70, '#1d1540', `stroke="${JA}" stroke-width="6"`) + T(0, 8, '30', { s: 58, f: JA, w: 900 }) + T(0, 38, 'jours', { s: 21, f: '#fff' }), 'stamp', { z: k.gare - 0.3 })
        + IN(cx, tel ? 500 : 452, k.derog - 0.2, pan('gardés 30 jours, sauf dérogation', 22, JA), 'rise', { z: k.gare - 0.3 })
        /* l'accord reste sur le quai */
        + `<g data-fx="fade" data-a="${k.gare - 0.3}">${rails(-20, W + 20, tel ? 520 : 392)}</g>`
        + `<g data-id="depart" opacity="0">${loco('loco2', 'toi', {})}</g>`
        + IN(tel ? 380 : 800, sol + (tel ? 10 : 30), k.gare, K(0, 0, tel ? 0.75 : 0.72, papier), 'pop')
        + IN(cx, tel ? 110 : 110, k.gare, email(tel ? 'Tu changes de gare ?|L’accord reste à quai' : 'Tu changes de gare ? L’accord reste à quai', 26), 'pop')
        + IN(tel ? 190 : 560, tel ? 610 : 484, k.redemander - 0.2, pan('à redemander', 25, RG), 'stamp'),
      tick(t, $) { const d = $('depart'); if (d) { const p = pr(t, k.gare + 0.6, 3, E.io); d.setAttribute('transform', `translate(${n(lerp(W * 0.72, tel ? 170 : 240, p))} ${tel ? 520 : 392}) scale(${tel ? 1 : 1.15})`); d.style.opacity = t >= k.gare - 0.2 ? 1 : 0; } },
    };
  };

  plans['Ce qui part quand même'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const bx = tel ? 140 : 250, rx = tel ? 390 : 790, ry = tel ? 286 : 190;
    const maison = R(-130, -220, 260, 220, '#33285e', ct(3.5)) + F('M-150-220L0-296 150-220z', U('loco2'), ct(3.5)) + R(-112, -204, 224, 190, U('verre'), 'opacity=".22"') + T(0, -232, 'chez toi', { s: 25 }) + G(-60, -4, valise(86, 100, VI, '')) + G(44, -4, valise(100, 76, TQ, '')) + G(8, -108, valise(70, 52, '#d23f5e', ''));
    const dossier = R(-34, -44, 68, 88, PAP, `rx="6" ${ct(3)}`) + [0, 1, 2, 3].map((i) => R(-23, -28 + i * 16, 46, 7, '#a58ac0')).join('');
    const dep = [bx + (tel ? 40 : 60), tel ? 460 : 330];
    const fil = `M${dep[0]} ${dep[1]}C${dep[0] + 60} ${dep[1] - 150} ${rx - 170} ${ry - 60} ${rx - 40} ${ry}`;
    const telephone = R(-22, -66, 44, 132, U('cadre'), `rx="22" ${ct(3.5)}`) + C(0, -46, 15, '#c3b8f0', ct(2)) + C(0, 46, 15, '#c3b8f0', ct(2));
    const masque = R(-90, -118, 180, 236, PAP, `rx="12" ${ct(3.5)}`) + T(0, -84, 'Dossier', { s: 26, f: INK, w: 900 }) + [0, 1, 2, 3, 4, 5, 6].map((i) => R(-66, -62 + i * 24, 132 - (i % 3) * 22, 9, '#b9a8c8', 'rx="4"')).join('');
    return {
      html: IN(bx, sol, k.heberge - 0.5, K(0, 0, tel ? 0.86 : 1, maison), 'rise', { z: k.interdite - 0.4 })
        + qui(tel ? 390 : 520, sol, tel ? 180 : 220, k.heberge - 0.3, 'albert', 'Albert', { z: k.fichiers - 0.3 })
        + IN(tel ? 390 : 540, tel ? 408 : 200, k.heberge, bulle(tel ? 'Tout chez nous,|rien ne sort !' : 'Tout chez nous : rien ne sort !', 'd', 22), 'pop', { z: k.si - 0.2 })
        + IN(tel ? 370 : 690, tel ? 250 : 130, k.si, email('Si.', 44), 'stamp', { z: k.ouvre - 0.3 })
        + IN(tel ? 360 : 690, tel ? 360 : 260, k.fichiers, pan(tel ? 'Les fichiers|restent ici' : 'Les fichiers restent dans ton bâtiment', 22, VE), 'pop', { z: k.ouvre - 0.3 })
        + IN(dep[0], dep[1], k.ouvre - 0.1, dossier, 'pop', { z: k.interdite - 0.4 })
        + IN(rx, ry, k.ouvre, C(0, 0, 80, U('h-or')) + G(0, 62, perso('robot', 132)) + G(0, 92, email('Claude', 22)), 'pop', { z: k.interdite - 0.4 })
        + DRAW(fil, '#ffd78a', 7, k.ouvre + 0.6, 1.4, `data-z="${k.interdite - 0.4}"`)
        + many(5, (i) => `<g data-id="mot${i}" opacity="0">${R(-19, -13, 38, 26, PAP, `rx="4" ${ct(2.5)}`)}${L('M-11-4h22M-11 4h15', INK, 2.5)}</g>`)
        + IN(cx, tel ? 104 : 100, k.envoye - 0.2, email(tel ? 'Ce qu’il lit part|vers Claude' : 'Ce que l’agent lit part vers Claude', 27), 'stamp', { z: k.valise - 0.2 })
        + IN(cx, tel ? 104 : 100, k.valise - 0.1, pan(tel ? 'La valise reste à la maison,|son contenu part au téléphone' : 'La valise reste à la maison, son contenu part au téléphone', 22, RG), 'pop', { z: k.interdite - 0.4 })
        + IN(tel ? 330 : 520, tel ? 470 : 320, k.telephone - 0.6, AMB('sway', 12, 0.5, telephone), 'pop', { z: k.interdite - 0.4 })
        /* retirer avant */
        + IN(cx, tel ? 104 : 100, k.interdite - 0.2, email('Donnée interdite ? Avant !', 28), 'drop')
        + IN(tel ? 150 : 280, tel ? 350 : 300, k.interdite, K(0, 0, tel ? 1.1 : 1.15, masque), 'gauche')
        + IN(tel ? 150 : 280, tel ? 350 - 38 * 1.1 : 300 - 38 * 1.15, k.retire - 0.2, R(-82, -14, 164, 28, '#1a0b2e', 'rx="4"') + T(0, 7, 'interdit', { s: 19, f: RG }), 'etire')
        + IN(tel ? 150 : 280, tel ? 350 + 40 * 1.1 : 300 + 40 * 1.15, k.masque - 0.2, R(-82, -14, 164, 28, '#1a0b2e', 'rx="4"') + T(0, 7, 'masqué', { s: 19, f: VE }), 'etire')
        + IN(tel ? 380 : 750, tel ? 420 : 320, k.interdite + 0.4, C(0, 0, 70, U('h-or')) + G(0, 64, perso('robot', 140)), 'droite')
        + DRAW(tel ? 'M244 380H320m-20-18l20 18-20 18' : 'M420 300H650m-26-22l26 22-26 22', VE, 9, k.retire + 0.3, 0.9)
        + IN(cx, tel ? 560 : 500, k.retire + 0.2, pan(tel ? 'Retirée ou masquée|avant la table de l’agent' : 'Retirée ou masquée avant d’arriver sur la table de l’agent', 22, VE), 'rise'),
      tick(t, $) {
        const p0 = [dep[0], dep[1]], p1 = [dep[0] + 60, dep[1] - 150], p2 = [rx - 170, ry - 60], p3 = [rx - 40, ry];
        const pt = (u, i) => { const v = 1 - u; return v ** 3 * p0[i] + 3 * v * v * u * p1[i] + 3 * v * u * u * p2[i] + u ** 3 * p3[i]; };
        for (let i = 0; i < 5; i++) { const g = $('mot' + i); if (!g) continue; const u = (((t - k.ouvre - 1.6) / 2.4 + i / 5) % 1 + 1) % 1; g.setAttribute('transform', `translate(${n(pt(u, 0))} ${n(pt(u, 1))})`); g.style.opacity = t > k.ouvre + 1.6 && t < k.interdite - 0.4 ? Math.min(1, u * 6, (1 - u) * 6) : 0; }
      },
    };
  };

  plans['Qui porte les bagages'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const titre = (a, z, mot, sous, c) => IN(cx, tel ? 128 : 122, a, terme(mot, sous, tel ? 440 : 520, c), 'stamp', { z });
    const agence = R(-150, -220, 300, 220, U('mur'), ct(3.5)) + R(-160, -252, 320, 40, U('email'), `rx="8" ${ct(3.5)}`) + T(0, -224, 'AGENCE', { s: 28, f: INK, w: 900 }) + many(6, (i) => R(-132 + (i % 3) * 92, -192 + Math.floor(i / 3) * 92, 80, 80, '#2c2358', `rx="7" ${ct(2.5)}`) + G(-92 + (i % 3) * 92, -122 + Math.floor(i / 3) * 92, valise(54, 44, [VI, TQ, '#d23f5e'][i % 3], '')));
    return {
      html: IN(cx, tel ? 104 : 104, k.choisie, email('La gare est choisie. Et les bagages ?', 25), 'pop', { z: k.boucle - 0.4 })
        /* la boucle à la main */
        + titre(k.boucle - 0.2, k.chariot - 0.4, 'Boucle Messages API', 'tu portes tout toi-même', JA)
        + qui(tel ? 240 : 420, sol, tel ? 230 : 250, k.toi - 0.4, 'albert', '', { z: k.chariot - 0.4 })
        + [[-90, 0, 74, 96, VI], [95, 0, 80, 70, TQ], [95, -70, 60, 52, '#d23f5e'], [-90, -96, 58, 46, '#c98a16']].map(([x, y, w, h, c], i) => IN((tel ? 240 : 420) + x, sol + y, i < 2 ? k.toi + i * 0.3 : k.heure + (i - 2) * 0.4, valise(w, h, c, ''), 'drop', { z: k.chariot - 0.4 })).join('')
        + IN(tel ? 350 : 750, tel ? 300 : 280, k.rapide - 0.2, pan('départ le plus rapide', 22, VE), 'droite', { z: k.heure - 0.3 })
        + IN(tel ? 350 : 750, tel ? 356 : 350, k.chat - 0.2, pan('parfait pour un chat', 22, VE), 'droite', { z: k.heure - 0.3 })
        + IN(tel ? 370 : 750, tel ? 330 : 310, k.heure - 0.2, pan(tel ? 'une heure,|des fichiers :|c’est lourd' : 'une heure et des fichiers :|c’est lourd', 22, RG), 'stamp', { z: k.chariot - 0.4 })
        /* le chariot */
        + titre(k.sdk - 0.4, k.agence - 0.4, 'Agent SDK', 'le chariot : il roule seul, chez toi', VE)
        + `<g data-fx="fade" data-a="${k.chariot - 0.4}" data-z="${k.agence - 0.4}">${rails(-20, W + 20, sol + 20)}</g>`
        + `<g data-id="char" opacity="0"><g data-id="penche">${chariot(true)}<g data-id="casse">${roue(62, -13, 14)}</g>${G(-52, -34, valise(84, 90, VI, ''))}${G(32, -34, valise(80, 68, TQ, ''))}${G(-14, -124, valise(70, 48, '#d23f5e', ''))}</g></g>`
        + IN(tel ? 390 : 780, tel ? 300 : 260, k.roue - 0.1, AMB('pulse', 0.08, 0.6, C(0, 0, 60, U('h-rg')) + K(0, 0, 0.75, horloge(54, 3, 0))), 'stamp', { z: k.agence - 0.4 })
        + IN(cx, tel ? 262 : 232, k.equipe - 0.2, pan(tel ? 'Roue cassée la nuit :|ton équipe se lève' : 'Une roue casse la nuit : c’est ton équipe qu’on réveille', 22, RG), 'pop', { z: k.agence - 0.4 })
        /* l'agence */
        + titre(k.managed - 0.4, k.deux - 0.4, 'Managed Agents', 'tu confies tout à une agence', JA)
        + IN(cx, sol, k.agence - 0.3, K(0, 0, tel ? 1 : 0.98, agence), 'rise', { z: k.deux - 0.4 })
        + IN(tel ? 240 : 780, tel ? 262 : 300, k.agence + 1.6, pan('peu d’effort', 24, VE), 'droite', { z: k.dorment - 0.3 })
        + IN(tel ? 240 : 780, tel ? 262 : 290, k.dorment - 0.2, pan(tel ? 'tes bagages dorment chez elle' : 'tes bagages|dorment chez elle', 23, JA), 'pop', { z: k.deux - 0.4 })
        + IN(tel ? 240 : 780, tel ? 670 : 380, k.zdr - 0.1, email('Pas de ZDR', 30, { f: '#e83e5c', t: '#fff' }), 'stamp', { z: k.deux - 0.4 })
        /* deux questions */
        + IN(cx, tel ? 100 : 100, k.deux - 0.2, email('Demande-toi deux choses', 30), 'drop')
        + IN(tel ? 240 : 260, tel ? 270 : 258, k.attend - 0.2, R(-110, -90, 220, 150, U('cadre'), `rx="14" ${ct(4)}`) + R(-96, -76, 192, 122, '#120c2a', 'rx="8"') + AMB('pulse', 0.15, 1, T(0, 6, '• • •', { s: 40, f: BL })) + R(-14, 60, 28, 20, '#5d548e') + R(-50, 80, 100, 12, '#5d548e', `rx="5" ${ct(2)}`), 'pop')
        + qui(tel ? 390 : 420, tel ? 362 : sol, tel ? 120 : 170, k.attend, 'client', '')
        + IN(tel ? 240 : 260, tel ? 398 : 420, k.attend + 0.3, pan('Quelqu’un attend devant ?', 22, BL), 'rise')
        + IN(tel ? 150 : 720, tel ? 530 : 258, k.nuit - 0.6, AMB('sway', 4, 0.4, K(0, 0, tel ? 0.9 : 1.15, horloge(68, 3, 0))), 'drop')
        + qui(tel ? 390 : 870, sol, tel ? 150 : 170, k.nuit - 0.2, 'employe', '')
        + IN(tel ? 190 : 720, tel ? 676 : 420, k.nuit, pan('Qui se lève à 3 h ?', 24, RG), 'stamp'),
      tick(t, $) {
        const c = $('char'); if (c) { const p = pr(t, k.chariot - 0.2, 1.4, E.out); const roule = lerp(-150, tel ? 220 : 430, p) + Math.max(0, t - k.chariot - 1.2) * 12; const x = t < k.roue ? Math.min(roule, tel ? 260 : 500) : Math.min(lerp(-150, tel ? 220 : 430, 1) + (k.roue - k.chariot - 1.2) * 12, tel ? 260 : 500);
          c.setAttribute('transform', `translate(${n(x)} ${sol + 20}) scale(${tel ? 1.15 : 1.25})`); c.style.opacity = t > k.chariot - 0.2 && t < k.agence - 0.3 ? 1 : 0;
          const q = pr(t, k.roue, 0.5, E.bounce); $('penche').setAttribute('transform', `rotate(${n(q * 9)} 20 -20)`); $('casse').setAttribute('transform', `translate(${n(pr(t, k.roue, 1.6, E.out) * 120)} 0)`); }
      },
    };
  };

  plans['Le billet d’Albert'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const bx = tel ? 240 : 610, bw = tel ? 444 : 640;
    const lignes = [['API Claude', k.api, 'ko'], ['Claude Platform on AWS', k.cp, 'ko'], ['Bedrock, quai européen', k.bedrock, 'ok']];
    const ligne = (i) => (tel ? 196 : 184) + i * 66;
    const billet = (nom, c) => R(-116, -42, 232, 84, PAP, `rx="10" ${ct(3.5)}`) + R(-116, -42, 232, 18, c, 'rx="8"') + C(-116, 6, 10, '#2c2358') + C(116, 6, 10, '#2c2358') + T(0, 20, nom, { s: 32, f: INK, w: 900, max: 200 });
    const base = EL(0, 30, 48, 14, VI, ct(3)) + R(-48, -26, 96, 56, VI) + L('M-48-26v56M48-26v56', INK, 3) + EL(0, -26, 48, 14, '#9d86e8', ct(3)) + L('M-48-8q48 20 96 0M-48 12q48 20 96 0', INK, 3);
    return {
      html: qui(tel ? 90 : 130, sol, tel ? 160 : 216, k.feuille - 0.4, 'albert', '', { z: k.opus56 - 0.4 })
        + IN(bx, 76, k.feuille, tableau(bw, tel ? 296 : 300), 'haut', { z: k.opus56 - 0.4 })
        + IN(bx, tel ? 120 : 116, k.feuille + 0.2, T(0, 0, 'Calcul en Europe ?', { s: 30, f: JA, w: 900 }), 'fade', { z: k.opus56 - 0.4 })
        + IN(bx, tel ? 150 : 140, k.barrer, T(0, 5, 'd’abord, barrer', { s: 20, f: '#b9a8ff' }), 'fade', { z: k.opus56 - 0.4 })
        + lignes.map(([txt, a, e], i) => IN(bx, ligne(i), k.feuille + 0.3 + i * 0.25, palette(bw - 40, txt, null, 27, 54), 'leve', { z: k.opus56 - 0.4 }) + IN(bx, ligne(i), a - 0.1, palette(bw - 40, txt, e, 27, 54), 'leve', { z: k.opus56 - 0.4 }) + (e === 'ko' ? `<g data-fx="fade" data-a="${a}" data-z="${k.opus56 - 0.4}">${DRAW(`M${bx - bw / 2 + 32} ${ligne(i)}h${tel ? 300 : 400}`, RG, 5, a, 0.5)}</g>` : '')).join('')
        + IN(tel ? 340 : 600, tel ? 420 : 430, k.francfort - 0.2, pan('départ : Francfort', 24, VE), 'droite', { z: k.opus56 - 0.4 })
        + IN(tel ? 340 : 600, tel ? 490 : 490, k.contrat - 0.2, pan('contrat AWS déjà là', 24, JA), 'rise', { z: k.opus56 - 0.4 })
        /* les deux modèles */
        + IN(cx, tel ? 96 : 96, k.opus56 - 0.2, email('Bedrock, quai européen', 27), 'drop', { z: k.bagages - 0.4 })
        + `<g data-fx="fade" data-a="${k.opus56 - 0.3}" data-z="${k.bagages - 0.4}">${rails(-20, W + 20, sol)}</g>`
        + IN(tel ? 240 : 300, sol, k.opus56 - 0.2, K(0, 0, tel ? 1 : 1.15, loco('loco2', 'Bedrock', {})), 'droite', { z: k.bagages - 0.4 })
        + IN(tel ? 130 : 250, tel ? 200 : 188, k.opus56, billet('Opus 5.6', '#d23f5e'), 'pop', { z: k.bagages - 0.4 })
        + IN(tel ? 130 : 250, tel ? 200 : 188, k.pas, ko(38), 'stamp', { z: k.bagages - 0.4 })
        + IN(tel ? 130 : 250, tel ? 270 : 258, k.pas + 0.2, pan('pas sur ce quai', 21, RG), 'pop', { z: k.bagages - 0.4 })
        + IN(tel ? 360 : 700, tel ? 340 : 188, k.opus55 - 0.1, billet('Opus 5.5', TQ), 'pop', { z: k.bagages - 0.4 })
        + IN(tel ? 360 : 700, tel ? 410 : 262, k.opus55 + 0.6, pan(tel ? 'testé sur de|vrais dossiers' : 'testé sur de vrais dossiers', 21, JA), 'rise', { z: k.bagages - 0.4 })
        + IN(tel ? 450 : 814, tel ? 300 : 150, k.passe - 0.1, ok(32), 'stamp', { z: k.bagages - 0.4 })
        /* les bagages */
        + IN(cx, tel ? 96 : 96, k.bagages - 0.2, email('Et pour les bagages ?', 29), 'drop', { z: k.ordre - 0.3 })
        + IN(tel ? 110 : 190, tel ? 340 : sol, k.bagages, valise(150, 130, VI, 'dossier', 24), 'drop', { z: k.ordre - 0.3 })
        + IN(tel ? 350 : 190, tel ? 240 : 190, k.bagages + 1.4, pan('une demi-heure', 22, JA), 'pop', { z: k.ordre - 0.3 })
        + IN(tel ? 350 : 190, tel ? 300 : 248, k.demain - 0.3, pan('reprend le lendemain', 21, JA), 'pop', { z: k.ordre - 0.3 })
        + IN(cx, tel ? 420 : 188, k.sdk - 0.2, terme('Agent SDK', 'le chariot, chez soi', tel ? 360 : 340, VE), 'stamp', { z: k.ordre - 0.3 })
        + IN(tel ? 150 : 490, sol, k.sdk, K(0, 0, tel ? 0.9 : 1.1, chariot() + G(-30, -34, valise(100, 80, VI, ''))), 'gauche', { z: k.ordre - 0.3 })
        + IN(tel ? 370 : 790, sol - 40, k.base - 0.4, K(0, 0, 1.25, base), 'drop', { z: k.ordre - 0.3 })
        + IN(tel ? 370 : 790, tel ? 508 : 292, k.base, pan(tel ? 'historique :|sa base' : 'historique dans sa base', 21, BL), 'pop', { z: k.ordre - 0.3 })
        /* l'ordre */
        + IN(cx, tel ? 110 : 110, k.ordre, email('Remarque l’ordre', 34), 'stamp')
        + IN(tel ? 240 : 270, tel ? 260 : 270, k.ordre + 0.6, terme('1. Barrer', 'les interdits', tel ? 340 : 320, RG), 'gauche')
        + IN(tel ? 240 : 690, tel ? 420 : 270, k.confort - 0.4, terme('2. Comparer', 'le confort', tel ? 340 : 320, VE), 'droite')
        + IN(cx, sol, k.ordre + 0.4, K(0, 0, tel ? 0.9 : 0.8, loco('loco2', 'Bedrock', {})), 'droite'),
    };
  };

  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, items = blocs[0].options, t1 = items[0].a - 0.4;
    const ry = (i) => (tel ? 230 + i * 120 : 206 + i * 86), rw = tel ? 444 : 760;
    const txt = [tel ? '1. Même modèle,|quai global' : '1. Même modèle, quai global', tel ? '2. API Claude,|zero data retention' : '2. API Claude, zero data retention', tel ? '3. Autre modèle testé,|même quai européen' : '3. Autre modèle testé, même quai européen'];
    const opt = (it, i) => { const h = tel ? 100 : 66, s = tel ? 25 : 28; return IN(cx, ry(i), it.a - 0.2, R(-rw / 2, -h / 2, rw, h, '#1d1838', `rx="10" ${ct(3)}`) + T(-rw / 2 + 20, tel ? -6 : 10, txt[i], { s, a: 'start', f: '#f1e9ff', max: rw - 90 }), 'gauche', { z: k.global - 0.4 })
      + (it.on != null ? IN(cx, ry(i), it.on, R(-rw / 2, -h / 2, rw, h, 'none', `rx="10" stroke="${VE}" stroke-width="6"`) + G(rw / 2 - 36, 0, ok(24)), 'pop', { z: k.global - 0.4 }) : IN(cx + rw / 2 - 36, ry(i), it.mal + i * 0.15, ko(20), 'stamp', { z: k.global - 0.4 })); };
    return {
      html: IN(cx, tel ? 280 : 230, k.toi, email('À toi !', 54), 'stamp', { z: k.marche - 0.3 })
        + IN(cx, tel ? 96 : 96, k.marche - 0.1, pan('Tout marche…', 26, VE), 'pop', { z: k.panne - 0.3 })
        + IN(cx, tel ? 96 : 96, k.panne - 0.2, email(tel ? 'Opus 5.5 ne répond plus' : 'Quai européen : Opus 5.5 ne répond plus', 27), 'stamp', { z: t1 })
        + `<g data-fx="fade" data-a="${k.marche - 0.3}" data-z="${t1}">${rails(-20, W + 20, sol)}</g>`
        + IN(cx, sol, k.marche - 0.2, K(0, 0, tel ? 1.1 : 1.3, loco('loco2', 'Opus 5.5', {})), 'droite', { z: t1 })
        + IN(cx, tel ? 330 : 220, k.panne, AMB('pulse', 0.1, 0.8, C(0, 0, 80, U('h-rg')) + ko(40)), 'stamp', { z: t1 })
        + IN(cx, tel ? 200 : 306, k.secours, pan(tel ? 'Un secours, même contrat' : 'Il faut un secours, et le contrat n’a pas changé', 22, JA), 'rise', { z: t1 })
        + IN(cx, tel ? 96 : 104, t1, email('Quel secours ?', 32), 'drop', { z: k.global - 0.4 })
        + items.map(opt).join('')
        /* pourquoi */
        + IN(cx, tel ? 150 : 130, k.global - 0.2, terme('Quai global', 'même modèle, même facture', tel ? 400 : 440, RG), 'stamp', { z: k.deux - 0.3 })
        + IN(cx, sol, k.global, K(0, 0, tel ? 1 : 1.15, loco('loco', 'global', {})), 'droite', { z: k.deux - 0.3 })
        + IN(cx, tel ? 300 : 244, k.quitter - 0.2, pan('le train peut quitter l’Europe', 24, RG), 'pop', { z: k.deux - 0.3 })
        + IN(cx, tel ? 150 : 130, k.deux - 0.2, terme('La 2 : ZDR', 'règle la durée, pas le lieu', tel ? 400 : 440, RG), 'stamp', { z: k.regle - 0.3 })
        + IN(tel ? 130 : 330, tel ? 380 : 320, k.deux, K(0, 0, 1.3, horloge(60, 10, 10)) + G(0, 122, pan('durée ✓', 23, VE)), 'pop', { z: k.regle - 0.3 })
        + IN(tel ? 350 : 630, tel ? 380 : 320, k.deux + 0.9, C(0, 0, 86, '#22306e', `stroke="${JA}" stroke-width="4" stroke-dasharray="10 8"`) + T(0, 26, '?', { s: 74, f: JA, w: 900 }) + G(0, 122, pan('lieu ✗', 23, RG)), 'pop', { z: k.regle - 0.3 })
        + IN(cx, tel ? 150 : 130, k.regle - 0.2, terme('La règle', 'un secours obéit aux mêmes règles', tel ? 440 : 520, VE), 'stamp')
        + IN(cx, tel ? 280 : 220, k.regle + 0.6, pan('résidence · rétention · contrat', 23, JA), 'pop')
        + IN(cx, tel ? 380 : 292, k.attendre - 1.4, email(tel ? 'Aucun secours conforme ?|Faire patienter' : 'Aucun secours conforme ? Faire patienter', 25), 'stamp')
        + [0, 1, 2].map((i) => qui(tel ? 160 + i * 110 : 380 + i * 110, sol, tel ? 120 : 110, k.attendre - 0.8 + i * 0.25, 'client', '')).join(''),
    };
  };

  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const cartes = [[k.interdit - 0.2, '1', 'Commence par|l’interdit', RG], [k.conduit - 0.2, '2', 'Demande qui|conduit', JA], [k.confort - 0.2, '3', 'Le confort|en dernier', VE]];
    return {
      html: IN(cx, tel ? 104 : 104, k.signe - 0.2, email('L’assureur a signé', 32), 'stamp', { z: k.retiens - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${rails(-20, W + 20, sol)}</g>`
        + `<g data-id="fin" opacity="0">${loco('loco2', 'Bedrock', {})}</g>`
        + IN(cx, tel ? 240 : 200, k.techno - 0.6, pan(tel ? 'Pas grâce à la|meilleure technologie' : 'Pas grâce à la meilleure technologie', 23, '#c3b8f0'), 'pop', { z: k.retiens - 0.3 })
        + IN(cx, tel ? 340 : 270, k.savait - 0.2, pan(tel ? 'Il savait dire|où passait le train' : 'Il savait dire où passait le train', 25, VE), 'stamp', { z: k.retiens - 0.3 })
        + IN(cx, 76, k.retiens - 0.2, tableau(tel ? 448 : 900, tel ? 450 : 290), 'fade')
        + IN(cx, tel ? 124 : 122, k.retiens, T(0, 0, 'LA RÈGLE', { s: 32, f: JA, w: 900 }), 'fade')
        + cartes.map(([a, no, txt, c], i) => { const x = tel ? 240 : 196 + i * 284, y = tel ? 204 + i * 128 : 250, w = tel ? 410 : 262, h = tel ? 112 : 170; return IN(x, y, a, R(-w / 2, -h / 2, w, h, '#1d1838', `rx="12" stroke="${c}" stroke-width="5"`) + C(tel ? -160 : 0, tel ? 0 : -42, 28, c, ct(3)) + T(tel ? -160 : 0, tel ? 11 : -31, no, { s: 30, f: INK, w: 900 }) + (tel ? T(34, -6, txt, { s: 29, max: 300 }) : T(0, 24, txt, { s: 27, max: w - 20 })), 'leve'); }).join('')
        + IN(cx, sol, k.retiens + 0.3, K(0, 0, tel ? 0.8 : 0.75, loco('loco2', 'Bedrock', {})), 'droite'),
      tick(t, $) { const f = $('fin'); if (f) { const p = pr(t, k.signe, 3.4, E.out); f.setAttribute('transform', `translate(${n(lerp(W + 180, W / 2, p))} ${sol}) scale(${tel ? 1.15 : 1.3})`); f.style.opacity = t < k.retiens - 0.3 ? 1 : 0; } },
    };
  };

  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    return {
      html: IN(W / 2, 100, 0.1, email('Pour aller plus loin', 34), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 26, c = [BL, JA, RG][i], h = tel ? 120 : 88; return IN(W / 2, (tel ? 240 : 200) + i * (tel ? 140 : 100), x.a - 0.2, `<a href="#/m/${x.vers}">${R(-w / 2, -h / 2, w, h, '#1d1838', `rx="14" stroke="${c}" stroke-width="4"`)}${C(-w / 2 + 34, 0, 20, c, ct(3))}${T(-w / 2 + 34, 9, '›', { s: 32, f: INK, w: 900 })}${T(22, tel ? -30 : -12, x.quoi, { s: 19, w: 650, f: c, max: w - 100 })}${T(22, deux ? 2 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, max: w - 96 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* D'un plan au suivant, le train traverse et tire la nouvelle scène. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films['surfaces-runtimes'] = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
