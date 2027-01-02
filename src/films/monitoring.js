/* « Supervision et SLO », film « la vigie de nuit » : la tour de contrôle de la page, ses vitres penchées sur la piste et ses feux,
   le radar à collerette de laiton, les instruments de bord. Surveiller l'assistant, c'est tenir un vol à l'œil : il roule, mais vers où ? */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#fmo-${id})`;
  const INK = '#0a0f26', VERT = '#5dffad', ROU = '#ff4d6d', AM = '#ffc94d', BL = '#6fb0ff', VI = '#b9a4ff', PAP = '#eef2ff', GR = '#9aa8dc', LAI = '#d29a38';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="fmo-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="fmo-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#060a1e', '#101a42', '#2c3a7c']) + lg('met', ['#dfe6ff', '#7f8cc0', '#36406e'], 1, 1) + lg('capot', ['#8c9ad0', '#454f86', '#1d2448'], 0.5, 1) + lg('ecr', ['#122a4a', '#050c1e']) + lg('phos', ['#0d4a32', '#052018'], 0.3, 1)
    + lg('laiton', ['#fff0b4', '#d29a38', '#7a4c10', '#e0b255'], 0.5, 1) + lg('eau', ['#7fd0ff', '#2a5fb4']) + lg('feu', ['#ff8aa0', '#b01c40']) + halo('h-bl', BL, 0.35) + halo('h-ve', VERT, 0.35) + halo('h-rg', ROU, 0.55) + halo('h-am', AM, 0.5);

  /* ---------- La vigie ---------- */
  const lueur = (x, y, rx, ry, c = 'bl') => EL(x, y, rx, ry, U('h-' + c));
  /* Un tableau de métal riveté à écran bleu nuit, centré. */
  const panneau = (w, h, o = {}) => R(-w / 2 - 2, -h / 2 - 2, w + 20, h + 22, '#02040f', 'rx="20" opacity=".4"') + R(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, U('met'), `rx="18" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('ecr'), `rx="10" stroke="${o.c || INK}" stroke-width="3"`)
    + many(Math.floor(w / 52), (i) => L(`M${-w / 2 + 52 * (i + 0.5)} ${-h / 2 + 5}V${h / 2 - 5}`, BL, 1, 'opacity=".13"')) + many(Math.floor(h / 44), (i) => L(`M${-w / 2 + 5} ${-h / 2 + 44 * (i + 0.6)}H${w / 2 - 5}`, BL, 1, 'opacity=".13"'))
    + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (w / 2 + 3), b * (h / 2 + 3), 3.5, '#c9d4ff', ct(1.5))).join('');
  /* Une étiquette à liseré. */
  const tag = (txt, c = AM, s = 21, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 30, h = li.length * s * 1.2 + s * 0.7; return R(-l / 2, -h / 2, l, h, o.fond || '#131b42', `rx="10" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.24, txt, { s, f: o.f || PAP, w: 750, max: l - 18 }); };
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 74 + li.length * 26; return lueur(0, 0, l * 0.6, h, 'am') + R(-l / 2 - 8, -h / 2 - 8, l + 16, h + 16, U('laiton'), `rx="20" ${ct(3.5)}`) + R(-l / 2, -h / 2, l, h, '#0b1232', `rx="13" ${ct(2.5)}`) + T(0, -h / 2 + 50, mot, { s: 44, f: c, w: 900, max: l - 26 }) + T(0, -h / 2 + 86, sous, { s: 21, f: PAP, w: 650, max: l - 22 }); };
  const feuille = (w, h, c = INK) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#02040f', 'rx="9" opacity=".4"') + R(-w / 2, -h / 2, w, h, PAP, `rx="9" stroke="${c}" stroke-width="3.5"`);
  /* Un cadran à collerette de laiton, l'aiguille en data-id ; « v » de 0 à 1 sur trois quarts de tour. */
  const ang = (v) => -135 + 270 * v;
  const cadran = (r, o = {}) => EL(0, r + 12, r * 0.9, 8, '#02040f', 'opacity=".45"') + C(0, 0, r + 9, U('laiton'), ct(3.5)) + C(0, 0, r, o.fond || U('phos'), ct(3))
    + many(11, (i) => { const a = (ang(i / 10) - 90) * Math.PI / 180; return L(`M${n(Math.cos(a) * r * 0.9)} ${n(Math.sin(a) * r * 0.9)}L${n(Math.cos(a) * r * (i % 5 ? 0.8 : 0.72))} ${n(Math.sin(a) * r * (i % 5 ? 0.8 : 0.72))}`, i > 7 && o.rouge ? ROU : '#b8ffd8', i % 5 ? 2.5 : 4); })
    + (o.id ? `<g data-id="${o.id}">` : `<g transform="rotate(${ang(o.v ?? 0.5)})">`) + L(`M0 ${r * 0.14}V${-r * 0.7}`, o.c || AM, Math.max(4, r * 0.07)) + '</g>' + C(0, 0, r * 0.1, U('laiton'), ct(2)) + F(`M${-r * 0.75} ${-r * 0.2}C${-r * 0.65} ${-r * 0.6} ${-r * 0.3} ${-r * 0.82} 0 ${-r * 0.85}C${-r * 0.3} ${-r * 0.65} ${-r * 0.55} ${-r * 0.4} ${-r * 0.62} ${-r * 0.06}Z`, '#fff', 'opacity=".09"');
  /* Le radar de la vigie, avec son balayage. */
  const radar = (r) => C(0, 0, r + 14, U('capot'), ct(3.5)) + C(0, 0, r + 6, U('laiton'), ct(2.5)) + C(0, 0, r, U('phos'), ct(2.5)) + [0.33, 0.66, 0.95].map((q) => C(0, 0, r * q, 'none', `stroke="${VERT}" stroke-width="1.5" opacity=".4"`)).join('') + L(`M${-r} 0H${r}M0 ${-r}V${r}`, VERT, 1, 'opacity=".35"')
    + AMB('spin', 70, 1, many(8, (i) => { const a = (-90 - i * 6) * Math.PI / 180, b = (-90 - (i + 1) * 6) * Math.PI / 180; return F(`M0 0L${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}A${r} ${r} 0 0 0 ${n(Math.cos(b) * r)} ${n(Math.sin(b) * r)}Z`, VERT, `opacity="${(0.34 * (1 - i / 8)).toFixed(3)}"`); }) + L(`M0 0V${-r}`, '#c8ffe0', 3));
  const echo = (c = VERT, r = 7) => C(0, 0, r * 2.4, c, 'opacity=".22"') + AMB('pulse', 0.18, 1.1, C(0, 0, r, c, ct(2)));
  /* Un avion vu de dessus, nez en haut. */
  const avion = (c = PAP, s = 1) => K(0, 0, s, F('M0-34C7-34 7-22 7-12L34 6V14L7 6L5 20L15 28V33L0 28L-15 33V28L-5 20L-7 6L-34 14V6L-7-12C-7-22-7-34 0-34Z', c, ct(3)));
  /* Le gyrophare, posé sur (0,0) ; allumé ou non. */
  const phare = (on = true, s = 1) => K(0, 0, s, (on ? AMB('flick', 0.65, 0.7, EL(0, -30, 78, 66, U('h-rg'))) : '') + F('M-30-8V-30C-30-66 30-66 30-30V-8Z', on ? U('feu') : '#4a547e', ct(3.5)) + L('M-18-26q2-20 18-24', '#fff', 4, 'opacity=".7"') + R(-42, -8, 84, 18, U('met'), `rx="5" ${ct(3)}`)
    + (on ? L('M-48-50l-20-10M48-50l20-10M0-70v-20', AM, 6) : ''));
  const lune = (r = 22) => C(0, 0, r, '#f4f0ff') + C(r * 0.4, -r * 0.3, r * 0.85, '#131b42');
  const soleil = (r = 18) => C(0, 0, r, AM, ct(2.5)) + many(8, (i) => { const a = i * Math.PI / 4; return L(`M${n(Math.cos(a) * r * 1.4)} ${n(Math.sin(a) * r * 1.4)}L${n(Math.cos(a) * r * 1.9)} ${n(Math.sin(a) * r * 1.9)}`, AM, 4); });
  const cle = (c = AM) => L('M0 0h62M46 0v18M62 0v13', INK, 15) + C(-16, 0, 19, 'none', `stroke="${INK}" stroke-width="15"`) + C(-16, 0, 19, 'none', `stroke="${c}" stroke-width="9"`) + L('M0 0h62M46 0v18M62 0v13', c, 9);
  const auto = (c = ROU) => EL(0, 2, 92, 8, '#02040f', 'opacity=".5"') + F('M-86-18V-42L-54-48L-30-74H28L52-48L86-40V-18Z', c, ct(3.5)) + F('M-26-68H-2V-50H-44Z', '#bfe8ff', ct(2.5)) + F('M6-68H24L42-50H6Z', '#bfe8ff', ct(2.5)) + [-52, 52].map((x) => C(x, -14, 17, INK) + C(x, -14, 7, '#c9d4ff')).join('');
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, EL(0, 0, h * 0.28, 8, '#02040f', 'opacity=".5"') + perso(who, h) + (nom ? G(0, 19, tag(nom, GR, 19)) : ''), 'rise', o);
  const dit = (txt, cote = 'g', c = BL, s = 21) => FM.bulle(txt, c, cote, s);
  const entre = (a, z, html, fx = 'fade') => `<g data-fx="${fx}" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${html}</g>`;

  /* ================= La vigie : le ciel, les vitres penchées, la piste ================= */
  function fond({ W, H, tel }) {
    const hz = tel ? 500 : 340, h = des(202);
    const etoiles = many(70, () => C(h() * W, h() * (hz - 30), 0.6 + h() * 1.4, '#fff', `opacity="${(0.2 + h() * 0.55).toFixed(2)}"`));
    const ville = many(Math.round(W / 11), (i) => C(h() * W, hz + h() * h() * 20, 0.9 + h(), ['#ffd98a', '#9cc6ff', '#fff'][i % 3], `opacity="${(0.3 + h() * 0.5).toFixed(2)}"`));
    const piste = F(`M${W / 2 - 8} ${hz}L${W * -0.1} ${H + 10}H${W * 1.1}L${W / 2 + 8} ${hz}Z`, '#0b1128');
    const feux = many(4, (j) => { const xb = [-W * 0.16, W * 0.04, W * 0.96, W * 1.16][j], c = j < 2 ? AM : BL; return many(11, (i) => { const q = ((i + 1) / 11) ** 1.8, x = W / 2 + (xb - W / 2) * q, y = hz + 4 + (H - hz) * q, r = 1.2 + 4 * q; return C(x, y, r * 2.8, c, 'opacity=".17"') + C(x, y, r, c); }); });
    const montants = (tel ? [12, W - 12] : [16, W - 16]).map((x) => { const xt = W / 2 + (x - W / 2) * 1.1; return F(`M${xt - 9} 0H${xt + 9}L${x + 7} ${H}H${x - 7}Z`, INK) + L(`M${xt + 9} 0L${x + 7} ${H}`, '#5d6db0', 2, 'opacity=".7"'); }).join('');
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + etoiles + lueur(W * 0.85, 110, 260, 200, 've') + lueur(W * 0.08, hz, 320, 190) + L(`M0 ${hz}H${W}`, '#5a78c8', 1.5, 'opacity=".5"') + ville + R(-10, hz + 2, W + 20, H - hz, '#0d1434', 'opacity=".75"') + piste + feux
        + `<g data-id="vol" opacity=".65">${C(0, 0, 3, PAP)}${AMB('flick', 1, 1.1, C(-14, 2, 3.5, ROU))}${AMB('flick', 1, 1.4, C(14, 2, 3.5, VERT), 0.5)}</g>` + montants,
      tick(t, $) { $('vol').setAttribute('transform', `translate(${n(((t * 13) % (W + 120)) - 60)} ${n((tel ? 66 : 62) + Math.sin(t / 7) * 8)})`); },
    };
  }

  const plans = {};

  /* 1. Onze jours : les nouveaux tarifs bloqués, l'écran d'Albert tout vert. */
  plans['Onze jours'] = ({ k, W, H, tel }) => {
    const bot = tel ? [390, 545] : [690, 400], bar = tel ? [140, 250] : [300, 270];
    const tarifs = G(bar[0], bar[1], IN(0, 0, 0, panneau(tel ? 190 : 240, 170) + T(0, -40, 'Nouveaux', { s: 24, f: VERT }) + T(0, -12, 'tarifs', { s: 24, f: VERT }) + G(0, 40, feuille(76, 60) + T(0, 12, '€', { s: 36, f: '#11483a', w: 900 })), 'gauche'))
      + IN(tel ? 240 : 484, tel ? 250 : 270, k.tarifs - 0.3, R(-8, -70, 16, 140, U('met'), ct(3)) + many(3, (i) => R(-26, -58 + i * 42, 52, 22, ROU, `rx="5" ${ct(2.5)}`)), 'drop')
      + IN(W / 2, tel ? 96 : 92, k.lundi, tag('Un lundi…', AM, 28), 'pop', { z: k.personne - 0.2 })
      + IN(W / 2, tel ? 96 : 92, k.personne, tag('Personne ne le remarque', ROU, 26), 'stamp', { z: k.anciens - 0.4 })
      + IN(bot[0], bot[1], 0.4, EL(0, 2, 44, 8, '#02040f', 'opacity=".5"') + perso('robot', tel ? 150 : 170), 'rise')
      + IN(bot[0] - 24, bot[1] - (tel ? 150 : 172), k.repondre, dit('Voilà le prix !', 'd', VERT, 22), 'pop', { z: k.anciens - 0.2 })
      + IN(bot[0] - 24, bot[1] - (tel ? 150 : 172), k.anciens, dit('Ancien prix', 'd', ROU, 24), 'stamp')
      + IN(W / 2, tel ? 96 : 92, k.anciens - 0.2, tag(tel ? 'Vite, poliment, sans erreur,|mais les anciens prix' : 'Vite, poliment, sans erreur : mais les anciens prix', ROU, 23), 'pop');
    const jours = many(11, (i) => { const x = tel ? 60 + (i % 6) * 72 : 130 + i * 70, y = tel ? 540 + Math.floor(i / 6) * 66 : 486; return IN(x, y, k.anciens + 0.2 + i * 0.12, R(-27, -27, 54, 54, U('feu'), `rx="9" ${ct(3)}`) + T(0, 8, String(i + 1), { s: 24, f: '#fff', w: 900 }), 'pop'); })
      + IN(tel ? 240 : 480, tel ? 690 : 432, k.onze, tag('11 jours', ROU, 32), 'stamp');
    const m = tel ? { x: 240, y: 260, w: 420, h: 300 } : { x: 400, y: 270, w: 560, h: 340 };
    const lampe = (i, txt, a) => G((i - 1) * (tel ? 134 : 170), tel ? 20 : 20, C(0, 0, 40, U('laiton'), ct(3)) + C(0, 0, 31, '#233a5a', ct(2.5)) + IN(0, 0, a, lueur(0, 0, 74, 74, 've') + C(0, 0, 31, VERT, ct(2.5)) + L('M-13 0l9 10 18-21', '#0a3a24', 7), 'pop') + T(0, 78, txt, { s: 23, f: PAP, max: tel ? 128 : 160 }));
    const ecranAlbert = IN(m.x, m.y, k.albert - 0.9, panneau(m.w, m.h, { c: VERT }) + T(0, -m.h / 2 + 50, 'L’écran d’Albert', { s: 30, f: PAP }) + lampe(0, 'Disponible', k.dispo - 0.2) + lampe(1, 'Rapide', k.rapide - 0.2) + lampe(2, 'Pas cher', k.cher - 0.2), 'pop')
      + qui(tel ? 340 : 830, tel ? 660 : 480, tel ? 200 : 250, k.albert - 0.8, 'albert', 'Albert') + IN(tel ? 300 : 800, tel ? 450 : 224, k.albert, dit('Tout est vert !', 'd', VERT, 24), 'pop');
    const q = IN(W / 2, tel ? 150 : 130, k.question, T(0, 0, tel ? 'Comment voir|la panne ?' : 'Comment voir la panne ?', { s: 44, f: AM, w: 900 }), 'stamp')
      + IN(W / 2, tel ? 370 : 320, k.question - 0.2, radar(tel ? 118 : 120) + IN(46, -38, k.question + 0.4, echo(ROU, 10), 'pop'), 'pop')
      + IN(tel ? W / 2 : 480, tel ? 550 : 490, k.clients - 0.2, tag(tel ? 'avant les clients,|quand tout est vert' : 'avant les clients, quand tout est vert', BL, 23), 'rise')
      + qui(tel ? 250 : 790, tel ? 712 : 470, tel ? 135 : 190, k.clients, 'client', '');
    return { html: entre(0, k.albert - 1, tarifs + jours) + entre(k.albert - 0.9, k.question - 0.35, ecranAlbert) + entre(k.question - 0.3, null, q) };
  };

  /* 2. La vitesse est bonne, la direction est fausse. */
  plans['La vitesse, pas la direction'] = ({ k, W, H, tel }) => {
    const pos = tel ? [[240, 250], [120, 470], [360, 470]] : [[480, 270], [190, 300], [770, 300]], r0 = tel ? 120 : 130;
    const bord = IN(W / 2, tel ? 88 : 88, k.voiture, tag('Imagine une voiture', BL, 27), 'pop', { z: k.bien - 0.3 })
      + IN(W / 2, tel ? 88 : 88, k.bien - 0.2, tag('Tout va bien', VERT, 30), 'stamp')
      + IN(pos[0][0], pos[0][1], k.voiture + 0.2, cadran(r0, { id: 'vit' }) + IN(0, r0 * 0.52, k.vitesse, T(0, 0, '110', { s: 46, f: AM, w: 900 }) + T(0, 26, 'km/h', { s: 20, f: PAP }), 'pop'), 'pop')
      + IN(pos[1][0], pos[1][1], k.moteur, cadran(tel ? 84 : 90, { v: 0.48, c: VERT }) + G(0, (tel ? 84 : 90) + 36, tag('moteur : bon', VERT, 20)), 'gauche')
      + IN(pos[2][0], pos[2][1], k.reservoir, cadran(tel ? 84 : 90, { v: 0.94, c: VERT }) + G(0, (tel ? 84 : 90) + 36, tag('réservoir : plein', VERT, 20)), 'droite');
    const vous = tel ? [240, 570] : [480, 470], mar = tel ? [370, 190] : [780, 160], lil = tel ? [110, 190] : [180, 160];
    const route = (b) => `M${vous}C${vous[0]} ${vous[1] - 150} ${b[0]} ${b[1] + 190} ${b[0]} ${b[1] + 40}`;
    const carte = L(route(mar), '#46548e', 30) + L(route(lil), '#46548e', 30) + L(route(mar), PAP, 3, 'stroke-dasharray="10 14"') + L(route(lil), PAP, 3, 'stroke-dasharray="10 14"')
      + IN(mar[0], mar[1], k.marseille - 0.4, C(0, 0, 22, VERT, ct(3)) + G(0, -50, tag('Marseille', VERT, 27)) + G(0, 56, tag('où tu voulais aller', GR, 19)), 'drop')
      + IN(lil[0], lil[1], k.lille - 0.4, C(0, 0, 22, ROU, ct(3)) + G(0, -50, tag('Lille', ROU, 27)) + G(0, 56, tag('où tu roules', ROU, 19)), 'drop')
      + `<g data-id="car">${K(0, 0, 0.6, auto(BL))}</g>`
      + IN(tel ? 240 : 480, tel ? 650 : 250, k.bord, tag(tel ? 'Le tableau de bord : elle roule.|Pas vers où.' : 'Le tableau de bord : elle roule. Pas vers où.', AM, 23), 'pop');
    const claude = IN(W / 2, tel ? 96 : 96, k.pareil - 0.2, tag('Avec Claude, c’est pareil', AM, 28), 'pop')
      + IN(tel ? 120 : 220, tel ? 540 : 450, k.pareil - 0.2, perso('robot', tel ? 170 : 240), 'rise')
      + IN(tel ? 240 : 570, tel ? 270 : 280, k.inventee - 0.5, panneau(tel ? 400 : 460, 220, { c: ROU }) + T(0, -62, 'Réponse inventée', { s: 32, f: ROU, w: 900 }) + IN(-100, 20, k.inventee + 0.5, ok(22) + T(0, 58, 'à l’heure', { s: 24, f: PAP }), 'stamp') + IN(100, 20, k.inventee + 1.3, ok(22) + T(0, 58, 'sans erreur', { s: 24, f: PAP }), 'stamp'), 'pop');
    return {
      html: entre(0, k.marseille - 0.9, bord) + entre(k.marseille - 0.8, k.pareil - 0.35, carte) + entre(k.pareil - 0.3, null, claude),
      tick(t, $) {
        const a = $('vit'); if (a) a.setAttribute('transform', `rotate(${n(ang(lerp(0.05, 0.62, pr(t, k.vitesse - 0.4, 0.9, E.back))) + Math.sin(t * 7) * 1.2)})`);
        const c = $('car'); if (c) { const p = pr(t, k.marseille - 0.5, Math.max(2, k.direction - k.marseille), E.io) * 0.86, q = 1 - p, P = [vous, [vous[0], vous[1] - 150], [lil[0], lil[1] + 190], [lil[0], lil[1] + 40]]; const f = (j) => q * q * q * P[0][j] + 3 * q * q * p * P[1][j] + 3 * q * p * p * P[2][j] + p * p * p * P[3][j]; c.setAttribute('transform', `translate(${n(f(0))} ${n(f(1) + 14)})`); }
      },
    };
  };

  /* 3. Un nouveau cadran, le SLI, et quatre questions pour dire « bon ». */
  plans['Que veut dire « bon » ?'] = ({ k, W, H, tel }) => {
    const gros = IN(W / 2, tel ? 90 : 88, 0, tag('Il faut de nouveaux cadrans', BL, 25), 'pop', { z: k.sli - 0.3 })
      + IN(W / 2, tel ? 330 : 310, 0.2, cadran(tel ? 130 : 130, { id: 'sli' }), 'drop')
      + IN(W / 2, tel ? 520 : 482, k.compte, tag('compte les bons résultats', VERT, 24), 'pop', { z: k.sli - 0.3 })
      + IN(W / 2, tel ? 560 : 476, k.sli - 0.3, terme('SLI', 'le cadran qui compte les bons résultats', AM, tel ? 420 : 500), 'stamp')
      + IN(W / 2, tel ? 90 : 88, k.toi - 0.2, tag('Toi, tu décides ce que « bon » veut dire', AM, 22), 'pop');
    const q = [['Entière ?', 'pas coupée', BL, k.entiere], ['Réglé ?', 'le problème du client', VERT, k.regle], ['Sourcée ?', 'un vrai document', VI, k.source], ['Refusal', 'compté à part', ROU, k.refus]];
    const dessin = [feuille(52, 64) + L('M-16-14h32M-16 0h32M-16 14h32', '#46548e', 5), ok(30), G(0, 0, F('M0-20C-14-30-34-30-42-24V26C-30 20-12 22 0 30C12 22 30 20 42 26V-24C34-30 14-30 0-20Z', PAP, ct(3)) + L('M0-20V30', INK, 3)), C(0, 0, 32, ROU, ct(3)) + R(-18, -7, 36, 14, '#fff', 'rx="3"')];
    const quatre = q.map(([titre, sous, c, a], i) => { const x = tel ? 128 + (i % 2) * 224 : 138 + i * 228, y = tel ? 260 + Math.floor(i / 2) * 250 : 292; return IN(x, y, a - 0.4, panneau(tel ? 196 : 196, tel ? 220 : 270, { c }) + G(0, tel ? -44 : -54, dessin[i]) + T(0, tel ? 38 : 50, titre, { s: 28, f: c, w: 900, max: 180 }) + T(0, tel ? 74 : 92, sous, { s: 20, f: PAP, max: 182 }), 'drop'); }).join('')
      + IN(W / 2, tel ? 94 : 90, k.entiere - 1.2, tag('Une bonne réponse', VERT, 28), 'pop', { z: k.refus - 0.2 })
      + IN(W / 2, tel ? 94 : 90, k.refusal - 0.3, tag(tel ? 'Pour ton serveur, un refus|poli est un succès' : 'Pour ton serveur, un refus poli est un succès', ROU, 23), 'stamp');
    const verif = IN(W / 2, tel ? 94 : 90, k.demande - 0.1, tag(tel ? 'Ne demande pas à Claude|s’il a réussi' : 'Ne demande pas à Claude s’il a réussi', ROU, 25), 'pop')
      + IN(tel ? 116 : 220, tel ? 470 : 450, k.demande - 0.1, perso('robot', tel ? 150 : 210) + G(0, -(tel ? 180 : 240), dit('J’ai réussi !', 'g', GR, 22)), 'rise')
      + IN(tel ? 116 : 220, tel ? 400 : 360, k.demande + 1.2, K(0, 0, 2.4, ko(22)), 'stamp')
      + IN(tel ? 340 : 640, tel ? 420 : 300, k.existe - 1.3, feuille(tel ? 220 : 330, 240) + T(0, -76, 'Remboursement', { s: 27, f: INK, w: 900, max: tel ? 200 : 300 }) + many(3, (i) => L(`M${tel ? -80 : -120} ${-36 + i * 32}h${tel ? 160 : 240}`, '#a9b3da', 8)) + G(0, 72, K(0, 0, 1.4, ok(20))), 'droite')
      + IN(tel ? 340 : 640, tel ? 240 : 140 + 40, k.existe - 0.9, K(0, 0, 1, C(0, 0, 30, '#bfe8ff', `fill-opacity=".3" stroke="${AM}" stroke-width="7"`) + L('M22 22l26 26', AM, 11)), 'pop')
      + IN(tel ? 240 : 640, tel ? 620 : 470, k.existe - 0.2, tag('Va voir s’il existe', VERT, 26), 'stamp');
    return {
      html: entre(0, k.entiere - 1.5, gros) + entre(k.entiere - 1.4, k.demande - 0.35, quatre) + entre(k.demande - 0.3, null, verif),
      tick(t, $) { const a = $('sli'); if (a) a.setAttribute('transform', `rotate(${n(ang(0.15 + 0.65 * pr(t, k.compte - 0.3, 1.4, E.back)) + Math.sin(t * 3) * 1.5)})`); },
    };
  };

  /* 4. Deux versions : le prix d'une réussite. */
  plans['Le moins cher coûte plus'] = ({ k, W, H, tel }) => {
    const pos = tel ? [[240, 250], [240, 520]] : [[215, 290], [745, 290]], w = tel ? 420 : 400, h = tel ? 246 : 320;
    const version = (i, nom, prix, ap, nb, q, a2, cout, a3, c) => {
      const pas = tel ? 36 : 34, y0 = tel ? 4 : 10;
      return IN(pos[i][0], pos[i][1], ap - 0.4, panneau(w, h, { c }) + T(-w / 2 + 24, -h / 2 + 44, 'Version ' + nom, { s: 30, f: c, w: 900, a: 'start' }) + T(w / 2 - 24, -h / 2 + 44, prix, { s: 27, f: PAP, a: 'end' })
        + many(20, (j) => { const x = (j % 10 - 4.5) * pas, y = y0 - 38 + Math.floor(j / 10) * 40; return C(x, y, 13, '#33406e', ct(2)) + IN(x, y, nb + j * 0.035, j < q ? C(0, 0, 13, VERT, ct(2.5)) : C(0, 0, 13, ROU, ct(2.5)) + L('M-5-5l10 10M5-5l-10 10', '#fff', 3), 'pop', { d: 0.3 }); })
        + IN(0, tel ? 58 : 66, nb + 0.6, T(0, 0, a2, { s: 22, f: PAP }), 'fade', { z: a3 - 0.4 })
        + IN(0, tel ? 78 : 100, a3 - 0.3, T(0, 0, cout, { s: 40, f: c, w: 900 }) + T(0, 30, 'par réussite', { s: 20, f: PAP }), 'stamp'), i ? 'droite' : 'gauche');
    };
    return {
      html: IN(W / 2, tel ? 88 : 86, 0, tag('Le prix aussi peut tromper', AM, 27), 'pop', { z: k.prenda - 0.2 })
        + version(0, 'A', '4 c la demande', k.a, k.sept, 14, 'réussit 7 fois sur 10', '≈ 5,7 c', k.ra, ROU)
        + version(1, 'B', '5 c la demande', k.b, k.vingt, 19, 'réussit 19 fois sur 20', '≈ 5,3 c', k.rb, VERT)
        + IN(W / 2, tel ? 90 : 88, k.ratee - 0.5, tag(tel ? 'Une demande ratée,|tu l’as payée quand même' : 'Une demande ratée, tu l’as payée quand même', ROU, 23), 'stamp', { z: k.divise - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.divise, tag('Divise par les réussites', AM, 29), 'stamp', { z: k.moins - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.moins - 0.1, tag('B est la moins chère', VERT, 30), 'stamp')
        + qui(tel ? 360 : 480, tel ? 692 : 506, tel ? 130 : 170, k.prenda - 0.5, 'virginie', '', { z: k.sept - 0.1 })
        + IN(tel ? 330 : 460, tel ? 566 : 338, k.prenda, dit('On prend A !', tel ? 'd' : 'g', ROU, 24), 'pop', { z: k.sept - 0.1 }),
    };
  };

  /* 5. Le réservoir d'erreurs et la vitesse à laquelle il coule. */
  plans['Le réservoir d’erreurs'] = ({ k, W, H, tel }) => {
    const cuve = (w, h, id) => R(-w / 2 - 10, -h / 2 - 16, w + 20, 18, U('laiton'), `rx="5" ${ct(3)}`) + R(-w / 2, -h / 2, w, h, '#0b1232', 'rx="16"') + `<clipPath id="fmo-c-${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16"/></clipPath><g clip-path="url(#fmo-c-${id})"><g data-id="${id}">${R(-w / 2, 0, w, h + 40, U('eau'))}${AMB('drift', 20, 40, L(`M${-w} 2${many(Math.ceil(w / 20) + 4, () => 'q10-8 20 0t20 0')}`, '#dff4ff', 4), 0.3)}</g></g>`
      + R(-w / 2, -h / 2, w, h, 'none', `rx="16" ${ct(4.5)}`) + L(`M${-w / 2 + 16} ${-h / 2 + 22}V${h / 2 - 30}`, '#fff', 7, 'opacity=".22"') + R(-w / 2 - 10, h / 2 - 2, w + 20, 18, U('laiton'), `rx="5" ${ct(3)}`);
    const gx = tel ? 160 : 300, gy = tel ? 380 : 300, cw = tel ? 190 : 230, ch = tel ? 320 : 320;
    const fuite = (x, y) => many(3, (i) => `<g transform="translate(${x} ${y})"><g data-id="goutte${i}">${F('M0-12C6-2 9 3 9 8A9 9 0 0 1-9 8C-9 3-6-2 0-12Z', BL, ct(2))}</g></g>`);
    const grand = IN(W / 2, tel ? 88 : 86, k.zero - 0.1, tag('Zéro erreur, ça n’existe pas', ROU, 25), 'pop', { z: k.objectif - 0.2 })
      + IN(W / 2, tel ? 88 : 86, k.objectif, tag('On fixe un objectif', AM, 27), 'pop', { z: k.reservoir - 0.2 })
      + IN(W / 2, tel ? 88 : 86, k.reservoir, tag('Ce qui reste : un réservoir', BL, 27), 'stamp', { z: k.fuite - 0.3 })
      + IN(W / 2, tel ? 88 : 86, k.fuite, tag(tel ? 'À quelle vitesse|ça coule ?' : 'À quelle vitesse ça coule ?', AM, 27), 'stamp')
      + IN(gx, gy, 0.1, cuve(cw, ch, 'niv'), 'rise') + fuite(gx + cw / 2 + 24, gy + ch / 2 - 40)
      + IN(gx + cw / 2 + 4, gy + ch / 2 - 56, k.fuite, R(-4, -12, 40, 24, U('laiton'), `rx="6" ${ct(3)}`), 'pop')
      + IN(tel ? 376 : 660, tel ? 226 : 200, k.neuf - 0.4, panneau(tel ? 170 : 300, tel ? 130 : 160, { c: AM }) + T(0, tel ? -10 : -8, '99 sur 100', { s: tel ? 28 : 50, f: AM, w: 900 }) + T(0, tel ? 24 : 34, 'réussites', { s: 21, f: PAP }) + IN(0, tel ? 88 : 104, k.slo, tag('C’est le SLO', AM, tel ? 23 : 27), 'stamp'), 'droite', { z: k.burn - 0.4 })
      + IN(tel ? 376 : 660, tel ? 430 : 422, k.mois, tag('3 000 échecs|par mois', BL, tel ? 22 : 28) + IN(0, tel ? 74 : 78, k.budget, T(0, 0, 'budget d’erreur', { s: tel ? 22 : 34, f: VERT, w: 900 }), 'stamp'), 'pop', { z: k.burn - 0.4 })
      + IN(tel ? 376 : 660, tel ? 330 : 280, k.burn - 0.3, terme('Burn rate', 'la vitesse|de la fuite', ROU, tel ? 184 : 320), 'stamp');
    const t3 = [['burn rate 1', 'un mois', VERT, k.un, 'a'], ['burn rate 14', '2 jours', ROU, k.quatorze, 'b'], ['burn rate 2', '15 jours', AM, k.deux, 'c']];
    const trois = t3.map(([nom, duree, c, a, id], i) => { const x = tel ? 150 : 180 + i * 300, y = tel ? 170 + i * 200 : 286; return IN(x, y, Math.min(a - 0.2, k.un - 0.4 + i * 0.2), cuve(tel ? 130 : 150, tel ? 118 : 220, id), 'rise')
        + IN(tel ? 340 : x, tel ? y - 46 : 128, a - 0.2, tag(nom, c, 25), 'pop') + IN(tel ? 340 : x, tel ? y + 6 : 446, i === 1 ? k.vide - 0.2 : a + 0.2, T(0, 8, i === 0 ? 'tient le mois' : 'vide en ' + duree, { s: tel ? 24 : 28, f: PAP }), 'pop'); }).join('')
      + IN(tel ? 340 : 480, tel ? 440 : 498, k.reveille - 0.2, tag(tel ? 'On réveille|quelqu’un' : 'On réveille quelqu’un', ROU, 22), 'stamp') + IN(tel ? 70 : 344, tel ? 360 : 220, k.reveille, phare(true, tel ? 0.6 : 0.7), 'pop')
      + IN(tel ? 340 : 780, tel ? 660 : 498, k.ticket - 0.5, tag('Un ticket suffit', AM, 22), 'stamp');
    return {
      html: entre(0, k.un - 0.7, grand) + entre(k.un - 0.6, null, trois),
      tick(t, $) {
        const poser = (id, h, v) => { const g = $(id); if (g) g.setAttribute('transform', `translate(0 ${n(h / 2 - v * h)})`); };
        poser('niv', ch, t < k.fuite ? 0.9 * pr(t, k.reservoir - 2, 2, E.out) + 0.04 : 0.94 - 0.4 * pr(t, k.fuite, 8, E.lin));
        const h3 = tel ? 118 : 220;
        poser('a', h3, 1 - 0.75 * pr(t, k.un, 10, E.lin)); poser('b', h3, 1 - pr(t, k.quatorze, Math.max(1.5, k.reveille - k.quatorze), E.in)); poser('c', h3, 1 - 0.55 * pr(t, k.deux - 1, 6, E.lin));
        for (let i = 0; i < 3; i++) { const g = $('goutte' + i); if (g) { const p = ((t * 0.9 + i / 3) % 1); g.setAttribute('transform', `translate(${n(p * 14)} ${n(p * p * 90)})`); g.style.opacity = t > k.fuite && t < k.un - 0.7 ? 1 - p * 0.6 : 0; } }
      },
    };
  };

  /* 6. Deux montres, une sirène, et l'alarme qui ne peut pas sonner. */
  plans['Une alarme calme'] = ({ k, W, H, tel }) => {
    const px = tel ? [120, 360] : [220, 740], py = tel ? 280 : 290, r = tel ? 86 : 104;
    const montre = (i, nom, sous, c, a, a2, id) => IN(px[i], py, a - 0.4, R(-12, -r - 30, 24, 22, U('laiton'), `rx="5" ${ct(3)}`) + cadran(r, { id, c }) + G(0, r + 40, tag(nom, c, 22)) + IN(0, r + 90, a2, T(0, 0, sous, { s: 20, f: PAP }), 'pop') + IN(0, r * 0.5, k.oui - 0.2, ok(20), 'stamp', { z: k.tait }), i ? 'droite' : 'gauche');
    const deux = IN(W / 2, tel ? 88 : 86, 0, tag('Une bonne alarme : deux montres', BL, 24), 'pop', { z: k.sonne - 0.3 })
      + montre(0, 'La longue', tel ? 'depuis 1 heure ?' : 'ça dure depuis une heure ?', VI, k.longue, k.longue + 1, 'm1')
      + montre(1, 'La courte', tel ? 'encore là ?' : 'ça continue, maintenant ?', BL, k.courte, k.courte + 1, 'm2')
      + IN(W / 2, tel ? 560 : 340, k.courte + 0.3, `<g data-id="sir0">${phare(false, 1.2)}</g><g data-id="sir1" opacity="0">${phare(true, 1.2)}</g>`, 'pop', { z: k.pic - 0.3 })
      + IN(W / 2, tel ? 88 : 86, k.sonne - 0.2, tag('Les deux disent oui : elle sonne', ROU, 23), 'stamp', { z: k.pic - 0.3 });
    const y0 = tel ? 420 : 370, xa = tel ? 40 : 120, xb = tel ? 440 : 840, mx = (xa + xb) / 2;
    const pic = IN(W / 2, tel ? 110 : 96, k.pic - 0.2, tag(tel ? 'Un pic de 30 secondes|ne réveille personne' : 'Un petit pic de 30 secondes ne réveille personne', VERT, 24), 'pop', { z: k.tait - 0.3 })
      + IN(W / 2, tel ? 110 : 96, k.tait - 0.2, tag('Réparé : elle se tait vite', VERT, 27), 'stamp')
      + IN(W / 2, y0 - 70, k.pic - 0.3, panneau(xb - xa + 20, tel ? 240 : 220), 'fade') + DRAW(`M${xa} ${y0}H${mx - 90}l18-110 18 110H${xb}`, VERT, 6, k.pic, 1.8)
      + IN(mx - 72, y0 - 136, k.pic + 0.6, tag('30 s', AM, 22), 'pop') + IN(mx + (tel ? 110 : 220), y0 - 110, k.pic + 1, phare(false, 0.9) + G(0, 40, tag('silence', GR, 20)), 'pop', { z: k.tait - 0.2 })
      + IN(mx + (tel ? 110 : 220), y0 - 110, k.tait, phare(false, 0.9) + G(30, -60, T(0, 0, 'z z', { s: 34, f: VI, w: 900 })) + G(0, 40, tag('elle se tait', VERT, 20)), 'pop');
    const gx = W / 2, gy = tel ? 380 : 330, gr = tel ? 150 : 130;
    const pol = (v, rr) => { const a = (ang(v) - 90) * Math.PI / 180; return [n(Math.cos(a) * rr), n(Math.sin(a) * rr)]; };
    const piege = IN(W / 2, tel ? 90 : 86, k.piege - 0.1, tag(tel ? 'Un piège : certaines|ne peuvent jamais sonner' : 'Un piège : certaines ne peuvent jamais sonner', ROU, 24), 'pop', { z: k.calcul - 0.3 })
      + IN(W / 2, tel ? 90 : 86, k.calcul - 0.2, tag('Refais toujours le calcul', AM, 29), 'stamp')
      + IN(gx, gy, k.piege + 0.4, cadran(gr, { id: 'fuite', c: BL }) + IN(0, gr * 0.5, k.panne - 0.2, T(0, 0, 'la fuite', { s: 24, f: PAP }), 'fade')
        + IN(0, 0, k.dix - 0.2, DRAW(`M${pol(0, gr + 20)}A${gr + 20} ${gr + 20} 0 0 1 ${pol(0.6, gr + 20)}`, VERT, 12, k.dix - 0.2, 0.8) + G(...pol(0.6, gr + 20), C(0, 0, 11, VERT, ct(3))) + G(pol(0.6, gr)[0] + (tel ? 12 : 60), pol(0.6, gr)[1] + (tel ? 40 : 20), tag('10 max', VERT, 23)), 'fade')
        + IN(0, 0, k.muette - 2, L(`M${pol(0.86, gr - 20)}L${pol(0.86, gr + 30)}`, ROU, 10) + G(pol(0.86, gr)[0] - (tel ? 4 : -70), pol(0.86, gr)[1] - (tel ? 46 : 6), tag('alarme à 14', ROU, 23)), 'stamp'), 'pop')
      + IN(tel ? 110 : 190, tel ? 190 : 260, k.objectif - 0.8, tag(tel ? 'Objectif :|9 sur 10' : 'Objectif : 9 sur 10', AM, 23) + IN(0, tel ? 74 : 70, k.panne, tag('tout en panne', ROU, 21), 'stamp'), 'gauche')
      + IN(tel ? 240 : 800, tel ? 640 : 420, k.muette - 0.2, phare(false, 1) + G(0, 40, tag('muette', GR, 24)), 'drop');
    return {
      html: entre(0, k.pic - 0.5, deux) + entre(k.pic - 0.4, k.piege - 0.3, pic) + entre(k.piege - 0.25, null, piege),
      tick(t, $) {
        const a = $('m1'), b = $('m2'); if (a) a.setAttribute('transform', `rotate(${n((t * 30) % 360)})`); if (b) b.setAttribute('transform', `rotate(${n((t * 220) % 360)})`);
        const on = t >= k.sonne - 0.1; $('sir0') && ($('sir0').style.opacity = on ? 0 : 1); $('sir1') && ($('sir1').style.opacity = on ? 1 : 0);
        const f = $('fuite'); if (f) f.setAttribute('transform', `rotate(${n(ang(0.06 + 0.54 * pr(t, k.panne, 1.4, E.out)) + Math.sin(t * 9) * 1)})`);
      },
    };
  };

  /* 7. Le thermomètre qui tremble : un seuil trop près, puis douze heures. */
  plans['Le thermomètre qui tremble'] = ({ k, W, H, tel }) => {
    const tx = tel ? 110 : 250, ty = tel ? 360 : 290, ht = tel ? 340 : 320, Y = (v) => ht / 2 - 44 - ((v - 91) / 6) * (ht - 70);
    const thermo = R(-24, -ht / 2, 48, ht, PAP, `rx="24" ${ct(4.5)}`) + C(0, ht / 2 + 10, 40, PAP, ct(4.5)) + `<g data-id="merc">${R(-11, 0, 22, ht / 2, ROU)}</g>` + C(0, ht / 2 + 10, 30, ROU) + many(7, (i) => L(`M26 ${n(Y(91 + i))}h14`, PAP, 3));
    const repere = (v, txt, c, a, dx = 52) => IN(tx + dx, ty + Y(v), a, L('M-14 0h26', c, 5) + G(68, 0, tag(txt, c, 21)), 'droite');
    const g = IN(W / 2, tel ? 88 : 86, 0, tag(tel ? 'La qualité : notée par un juge,|sur quelques réponses' : 'La qualité : un juge, sur quelques réponses', BL, 23), 'pop', { z: k.seuil - 0.4 })
      + IN(tx, ty, 0.1, thermo, 'rise')
      + IN(tel ? 340 : 860, tel ? 600 : 450, k.juge - 0.4, perso('juge', tel ? 160 : 200) , 'rise', { z: k.seuil - 0.4 })
      + IN(W / 2 + (tel ? 100 : 0), tel ? 190 : 200, k.tremble - 0.3, tag('il tremble un peu', AM, 23), 'pop', { z: k.vraie - 0.2 })
      + repere(95, 'vraie : 95', VI, k.vraie, tel ? 40 : 52)
      + ''
      + IN(tel ? 340 : 640, tel ? 166 : 200, k.h96 - 0.3, tag(tel ? 'une heure :|96' : 'une heure : 96', VERT, 27), 'pop', { z: k.seuil - 0.3 })
      + IN(tel ? 340 : 640, tel ? 246 : 280, k.h93 - 0.1, tag(tel ? 'l’heure d’après :|93' : 'l’heure d’après : 93', AM, 24), 'pop', { z: k.seuil - 0.3 })
      + IN(tel ? 340 : 640, tel ? 450 : 370, k.rien - 0.1, tag('rien n’a changé', GR, 24), 'stamp', { z: k.seuil - 0.3 })
      + repere(94, 'seuil : 94', ROU, k.seuil - 0.1, tel ? 40 : 52)
      + IN(tel ? 320 : 680, tel ? 170 : 150, k.seuil, tag(tel ? 'Sonner sous 94 ?' : 'Si tu sonnes sous 94…', ROU, 24), 'pop')
      + many(5, (i) => IN(tel ? 345 : 480 + i * 100, tel ? 250 + i * 68 : 290, k.cinq - 0.6 + i * 0.12, panneau(tel ? 150 : 76, tel ? 46 : 120, { c: i === 2 ? ROU : INK }) + (tel ? T(-24, 8, 'heure ' + (i + 1), { s: 20, f: PAP }) + (i === 2 ? G(48, 12, phare(true, 0.34)) : '') : T(0, -30, 'h ' + (i + 1), { s: 22, f: PAP }) + (i === 2 ? G(0, 34, phare(true, 0.6)) : G(0, 20, T(0, 8, '…', { s: 30, f: GR })))), 'drop'))
      + IN(tel ? 320 : 680, tel ? 640 : 440, k.pourrien - 0.2, tag(tel ? '1 heure sur 5,|pour rien' : '1 heure sur 5, pour rien', ROU, 25), 'stamp');
    const m = tel ? { x: 240, y: 330, w: 420, h: 280 } : { x: 360, y: 300, w: 600, h: 300 };
    const vals = [96, 93, 95, 96, 94, 95, 93.5, 96, 95, 94.5, 95.5, 95], px = (i) => -m.w / 2 + 30 + i * (m.w - 60) / 11, py = (v) => (95 - v) * 30 + 10;
    const douze = IN(W / 2, tel ? 96 : 90, k.douze - 0.4, tag('Sur douze heures, pas sur une', AM, 25), 'stamp', { z: k.ticket - 0.5 })
      + IN(m.x, m.y, k.douze - 0.8, panneau(m.w, m.h) + DRAW('M' + vals.map((v, i) => `${n(px(i))} ${n(py(v))}`).join('L'), GR, 3, k.douze - 0.6, 1.4) + vals.map((v, i) => G(px(i), py(v), C(0, 0, 6, BL, ct(2)))).join('') + DRAW(`M${-m.w / 2 + 30} ${py(95)}H${m.w / 2 - 30}`, VERT, 8, k.douze + 0.4, 1.2) + T(0, -m.h / 2 + 40, 'moyenne sur 12 h', { s: 24, f: VERT }), 'pop')
      + IN(W / 2, tel ? 96 : 90, k.ticket - 0.4, tag('La qualité ouvre un ticket', BL, 27), 'pop')
      + IN(tel ? 130 : 810, tel ? 560 : 220, k.ticket - 0.2, G(0, -54, soleil(20)) + feuille(150, 62) + T(0, 8, 'ticket de jour', { s: 21, f: INK, max: 136 }), 'rise')
      + IN(tel ? 350 : 810, tel ? 560 : 420, k.nuit - 0.2, G(0, -54, lune(24)) + tag(tel ? 'la nuit : ce qui|est sûr' : 'la nuit : le sûr', VI, 21), 'rise');
    return {
      html: entre(0, k.douze - 1, g) + entre(k.douze - 0.9, null, douze),
      tick(t, $) { const m_ = $('merc'); if (m_) { const col = m_.firstChild; const pts = [[0, 91.5], [1.5, 95], [k.h96, 96], [k.h93, 93], [k.rien + 1, 95]]; let v = 91.5; for (const [a, b] of pts) v = lerp(v, b, pr(t, a - 0.2, 0.8, E.io)); const y = Y(v) + Math.sin(t * 11) * 2.5; col.setAttribute('y', n(y)); col.setAttribute('height', n(ht / 2 + 10 - y)); } },
    };
  };

  /* 8. Trois pages, des traits à chaque changement, un nom par alarme, et l'alarme de voiture. */
  plans['L’alarme qu’on n’écoute plus'] = ({ k, W, H, tel }) => {
    const pages = [['Santé', 'Ça marche ?', VERT, k.marche, cadran(46, { v: 0.6, c: VERT })], ['Qualité', 'C’est bon ?', AM, k.bon, G(0, 4, F('M0-48L14-16 48-12 22 12 30 46 0 28-30 46-22 12-48-12-14-16Z', AM, ct(3.5)))], ['Coût', 'Où part l’argent ?', ROU, k.argent, C(0, 0, 46, U('laiton'), ct(3.5)) + T(0, 18, '€', { s: 52, f: '#5b3d12', w: 900 })]];
    const trois = IN(W / 2, tel ? 88 : 88, 0, tag('Trois questions, trois pages', BL, 26), 'pop')
      + pages.map(([nom, q, c, a, d], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 210 + i * 180 : 300; return IN(x, y, Math.min(a - 0.4, 0.5 + i * 0.35), panneau(tel ? 410 : 250, tel ? 140 : 290, { c }) + (tel ? G(-136, 0, d) + T(60, -8, nom, { s: 30, f: c, w: 900 }) + IN(60, 30, a - 0.2, T(0, 0, q, { s: 23, f: PAP }), 'pop') : G(0, -40, d) + T(0, 66, nom, { s: 32, f: c, w: 900 }) + IN(0, 106, a - 0.2, T(0, 0, q, { s: 23, f: PAP, max: 232 }), 'pop')), 'rise'); }).join('');
    const xa = tel ? -190 : -360, xm1 = tel ? -70 : -130, xm2 = tel ? 60 : 110, xb = -xa;
    const drapeau = (x, txt, a, c, dy) => IN(x, 0, a, L('M0-110V100', c, 4, 'stroke-dasharray="10 8"') + G(0, -126 - dy, tag(txt, c, 20)), 'drop');
    const courbe = IN(W / 2, tel ? 88 : 86, k.courbe - 0.2, tag('Un trait à chaque changement', AM, 25), 'pop', { z: k.tombe - 0.2 })
      + IN(W / 2, tel ? 88 : 86, k.tombe - 0.1, tag(tel ? 'Tu vois tout de suite|ce qui a fait tomber la ligne' : 'Tu vois tout de suite ce qui a fait tomber la ligne', VERT, 23), 'stamp')
      + IN(W / 2, tel ? 380 : 320, k.courbe - 0.4, panneau(tel ? 420 : 780, 330) + DRAW(`M${xa} -30L${xm1} -40L${(xm1 + xm2) / 2} -28L${xm2} -36L${xm2 + 40} 40L${xb - 50} 70L${xb} 66`, VERT, 7, k.courbe, 3.6)
        + drapeau(xm1, tel ? 'consignes' : 'nouvelles consignes', k.trait, BL, 0) + drapeau(xm2, 'nouveau modèle', k.modele - 0.3, ROU, tel ? -34 : 0) + IN(xm2 + 34, 20, k.tombe, C(0, 0, 30, 'none', `stroke="${ROU}" stroke-width="7"`), 'stamp'), 'pop');
    const nom = IN(W / 2, tel ? 96 : 90, k.nom - 0.3, tag('Chaque alarme a un nom', BL, 28), 'pop')
      + IN(W / 2, tel ? 300 : 300, k.nom - 0.3, phare(true, tel ? 1.5 : 1.7), 'drop')
      + IN(tel ? 240 : 250, tel ? 450 : 420, k.nom, feuille(tel ? 320 : 280, 90) + T(0, -8, 'Qui s’en occupe ?', { s: 23, f: INK }) + T(0, 26, 'Albert', { s: 28, f: '#a01c3c', w: 900 }), 'gauche')
      + IN(tel ? 240 : 710, tel ? 580 : 420, k.geste - 0.3, feuille(tel ? 320 : 280, 90) + T(0, -8, 'Le premier geste', { s: 23, f: INK }) + T(0, 26, 'à faire', { s: 28, f: '#11683a', w: 900 }), 'droite');
    const car = IN(W / 2, tel ? 96 : 90, k.voiture - 0.3, tag('L’alarme qu’on n’écoute plus', ROU, 27), 'pop', { z: k.quarante - 0.4 })
      + IN(W / 2, tel ? 96 : 90, k.quarante - 0.3, tag('40 fois pour rien ?', ROU, 31), 'stamp', { z: k.eteins - 0.1 })
      + IN(W / 2, tel ? 96 : 90, k.eteins, tag('Éteins-la', VERT, 36), 'stamp')
      + IN(W / 2, tel ? 470 : 420, k.voiture - 0.4, K(0, 0, tel ? 1.6 : 1.8, auto()), 'gauche')
      + IN(W / 2, tel ? 332 : 268, k.voiture, `<g data-id="al1">${phare(true, 0.9)}</g><g data-id="al0" opacity="0">${phare(false, 0.9)}</g>`, 'pop')
      + IN(tel ? 100 : 190, tel ? 250 : 240, k.voiture + 0.6, T(0, 0, 'TUUUT', { s: 38, f: AM, w: 900 }), 'stamp', { z: k.eteins }) + IN(tel ? 380 : 770, tel ? 280 : 290, k.voiture + 1.4, T(0, 0, 'TUUUT', { s: 32, f: AM, w: 900 }), 'stamp', { z: k.eteins })
      + IN(W / 2, tel ? 590 : 490, k.leve - 0.5, tag('plus personne ne se lève', VI, 23), 'rise', { z: k.quarante - 0.3 });
    return {
      html: entre(0, k.courbe - 0.6, trois) + entre(k.courbe - 0.5, k.nom - 0.6, courbe) + entre(k.nom - 0.5, k.voiture - 0.6, nom) + entre(k.voiture - 0.5, null, car),
      tick(t, $) { const off = t >= k.eteins + 0.2; $('al1') && ($('al1').style.opacity = off ? 0 : 1); $('al0') && ($('al0').style.opacity = off ? 1 : 0); },
    };
  };

  /* 9. La moyenne baisse : les avions difficiles sont plus nombreux. */
  plans['Une baisse sans panne'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 240, y: 280, w: 420, h: 280 } : { x: 480, y: 280, w: 620, h: 300 };
    const xa = -m.w / 2 + 60, xb = m.w / 2 - 60;
    const baisse = IN(W / 2, tel ? 90 : 88, k.baisse, tag('La courbe baisse', ROU, 29), 'pop')
      + IN(m.x, m.y, 0.1, panneau(m.w, m.h, { c: ROU }) + DRAW(`M${xa} -40L${xa * 0.5} -46L0 -36L${xb * 0.4} 20L${xb} 56`, ROU, 7, k.baisse, 2) + IN(xa + 20, -80, k.de - 0.2, T(0, 0, '≈ 92', { s: 36, f: PAP, w: 900 }), 'pop') + IN(xb - 10, 112, k.de + 1.2, T(0, 0, '88', { s: 44, f: ROU, w: 900 }), 'stamp'), 'pop')
      + qui(tel ? 360 : 830, tel ? 660 : 480, tel ? 170 : 230, k.annule - 1, 'albert', '')
      + IN(tel ? 330 : 800, tel ? 484 : 240, k.annule - 0.5, dit('On annule tout !', 'd', ROU, 24), 'pop', { z: k.attends })
      + IN(tel ? 140 : 160, tel ? 560 : 410, k.attends - 0.1, K(0, 0, 1.6, C(0, 0, 34, ROU, ct(3)) + R(-7, -18, 5, 36, '#fff') + R(3, -18, 5, 36, '#fff')) + G(0, 96, tag('Attends.', AM, 27)), 'stamp');
    /* deux semaines : dix avions, puis le mélange change. */
    const semaine = (j, nb, a) => { const y = tel ? 260 + j * 200 : 230 + j * 150; const l = tel ? 420 : 760; return IN(W / 2, y, a - 0.3, panneau(l, tel ? 160 : 130) + T(-l / 2 + 18, tel ? -44 : -30, j ? 'Cette semaine' : 'D’habitude', { s: 24, f: PAP, a: 'start' }) + IN(l / 2 - 18, tel ? -44 : -30, a, T(0, 0, nb === 1 ? '1 sur 10 difficile' : '2 sur 10 difficiles', { s: 22, f: AM, a: 'end' }), 'fade'), 'droite')
        + many(10, (i) => IN(W / 2 + (i - 4.5) * (tel ? 40 : 68), y + (tel ? 24 : 20), a + i * 0.07, K(0, 0, tel ? 0.6 : 0.95, avion(i >= 10 - nb ? AM : BL)), 'pop')); };
    const mix = IN(W / 2, tel ? 88 : 86, k.ecrit - 0.2, tag('Regarde qui a écrit', BL, 27), 'pop', { z: k.reussit - 0.2 })
      + semaine(0, 1, k.habitude) + semaine(1, 2, k.semaine)
      + IN(W / 2, tel ? 88 : 86, k.reussit - 0.1, tag(tel ? 'Faciles et difficiles :|réussite inchangée' : 'Faciles et difficiles : toujours aussi bien réussis', VERT, 24), 'stamp', { z: k.melange - 0.4 })
      + IN(W / 2, tel ? 110 : 108, k.melange - 0.3, terme('Mélange de trafic', 'ce ne sont plus les mêmes questions', AM, tel ? 410 : 520), 'stamp')
      + IN(tel ? 150 : 250, tel ? 570 : 478, k.difficiles - 1, tag('plus de difficiles', AM, 22), 'pop');
    const h0 = tel ? 250 : 220, base = tel ? 560 : 440;
    const barre = (x, v, c, id) => G(x, base, R(-34, -h0, 68, h0, '#131b42', `rx="8" ${ct(2.5)}`) + `<g data-id="${id}">${R(-34, -h0 * v, 68, h0 * v, c, `rx="8" ${ct(3)}`)}</g>`);
    const pays = IN(W / 2, tel ? 96 : 90, k.inverse - 0.1, tag('L’inverse existe', BL, 29), 'pop', { z: k.groupe - 0.6 })
      + IN(W / 2, tel ? 96 : 90, k.groupe - 0.5, tag(tel ? 'Regarde toujours|groupe par groupe' : 'Regarde toujours groupe par groupe', VERT, 24), 'stamp')
      + IN(0, 0, k.inverse, barre(tel ? 110 : 280, 0.85, ROU, 'petit') + barre(tel ? 370 : 680, 0.9, BL, 'moy'), 'fade')
      + IN(tel ? 110 : 280, base + 36, k.pays - 0.2, tag('un petit pays', ROU, 22), 'pop') + IN(tel ? 370 : 680, base + 36, k.moyenne - 0.2, tag('la moyenne', BL, 22), 'pop')
      + IN(tel ? 110 : 280, base - h0 - 30, k.pays + 0.5, tag('− moitié', ROU, 24), 'stamp') + IN(tel ? 370 : 680, base - h0 - 30, k.moyenne, tag('bouge à peine', GR, 22), 'pop');
    return {
      html: entre(0, k.ecrit - 0.5, baisse) + entre(k.ecrit - 0.4, k.inverse - 0.3, mix) + entre(k.inverse - 0.25, null, pays),
      tick(t, $) {
        const p = $('petit'), q = $('moy');
        if (p) { const v = lerp(1, 0.5, pr(t, k.pays + 0.3, 1, E.io)); p.setAttribute('transform', `scale(1 ${v.toFixed(3)})`); }
        if (q) q.setAttribute('transform', `scale(1 ${lerp(1, 0.965, pr(t, k.moyenne - 0.2, 0.8, E.io)).toFixed(3)})`);
      },
    };
  };

  /* 10. La dérive : l'avion quitte l'axe sans qu'on ait touché à rien. */
  plans['Ce qui bouge tout seul'] = ({ k, W, H, tel }) => {
    const y0 = tel ? 600 : 470, y1 = tel ? 200 : 170;
    const derive = IN(W / 2, tel ? 90 : 88, k.touche - 0.6, tag('Tu n’as rien touché…', BL, 27), 'pop', { z: k.derive - 0.3 })
      + L(`M${W / 2} ${y0}V${y1}`, PAP, 5, 'stroke-dasharray="20 16" opacity=".8"') + `<g data-id="avion">${K(0, 0, 1.5, avion())}</g>`
      + IN(tel ? 110 : 210, tel ? 320 : 280, k.document - 0.2, feuille(150, 130) + L('M-52-34h104M-52-10h80', '#46548e', 8) + L('M-52 18h104M-52 40h70', ROU, 8) + G(0, 96, tag('document réécrit', AM, 20)), 'gauche', { z: k.derive - 0.3 })
      + IN(tel ? 370 : 750, tel ? 320 : 280, k.questions - 0.9, feuille(150, 130) + T(0, 24, '?', { s: 80, f: '#46548e', w: 900 }) + G(0, 96, tag(tel ? 'autres|questions' : 'autres questions', AM, 20)), 'droite', { z: k.derive - 0.3 })
      + IN(W / 2, tel ? 150 : 140, k.derive - 0.2, terme('Dérive', 'ça bouge, et tu n’as rien touché', AM, tel ? 400 : 460), 'stamp');
    const signes = [['Réponses plus courtes ?', BL, k.courtes, feuille(70, 76) + L('M-22-18h44M-22 0h28', '#46548e', 7)], ['Moins de sources ?', VI, k.sources, F('M0-16C-12-24-28-24-36-20V26C-24 22-10 24 0 30C10 24 24 22 36 26V-20C28-24 12-24 0-16Z', PAP, ct(3)) + L('M0-16V30', INK, 3)], ['Plus souvent vers un humain ?', AM, k.humain, G(0, 44, perso('employe', 92))]];
    const simples = IN(W / 2, tel ? 90 : 88, k.tot - 0.3, tag('Regarde des choses simples', VERT, 27), 'pop')
      + signes.map(([txt, c, a, d], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 220 + i * 175 : 300; return IN(x, y, a - 0.4, panneau(tel ? 410 : 260, tel ? 140 : 280, { c }) + (tel ? G(-140, 0, d) + T(52, 8, txt, { s: 22, f: PAP, max: 280 }) : G(0, -30, d) + T(0, 100, txt, { s: 22, f: PAP, max: 240 })), 'drop'); }).join('');
    const grille = (x, y, nb, a, id) => many(100, (i) => { const px = x + (i % 10 - 4.5) * (tel ? 19 : 24), py = y + (Math.floor(i / 10) - 4.5) * (tel ? 19 : 24), r = tel ? 7.5 : 9.5; return C(px, py, r, '#46548e') + (i < nb ? IN(px, py, a + i * 0.09, C(0, 0, r, ROU, ct(1.5)), 'stamp') : ''); });
    const g = tel ? [[240, 250], [240, 520]] : [[280, 310], [680, 310]];
    const compte = IN(W / 2, tel ? 88 : 86, k.normal - 0.2, tag('Réponses sans source, sur 100', AM, 25), 'pop', { z: k.savoir - 0.3 })
      + IN(W / 2, tel ? 88 : 86, k.savoir - 0.2, tag(tel ? '9, c’est beaucoup ?|Connais ton lundi normal' : '9, c’est beaucoup ? Connais ton lundi normal', BL, 24), 'pop', { z: k.baseline - 0.3 })
      + IN(W / 2, tel ? 92 : 94, k.baseline - 0.2, terme('Baseline', tel ? 'ton lundi normal' : 'ton lundi normal', VERT, tel ? 300 : 360), 'stamp')
      + IN(0, 0, k.normal - 0.4, grille(g[0][0], g[0][1], 4, k.normal + 0.6, 'a'), 'fade') + IN(0, 0, k.lundi - 0.3, grille(g[1][0], g[1][1], 9, k.neuf - 0.2, 'b'), 'fade')
      + (tel ? IN(70, 250, k.normal, tag('normal|4', GR, 22), 'pop') + IN(70, 520, k.lundi, tag('ce lundi|9', ROU, 22), 'pop') : IN(g[0][0], 458, k.normal, tag('un lundi normal : 4', GR, 23), 'pop') + IN(g[1][0], 458, k.lundi, tag('ce lundi : 9', ROU, 23), 'pop'))
      + IN(W / 2, tel ? 670 : 506, k.change - 1.3, tag('Aucune erreur, et pourtant…', AM, 22), 'rise', { z: k.semaines - 1.8 })
      + IN(W / 2, tel ? 670 : 506, k.semaines - 1.7, tag('à mesurer quelques semaines calmes', VERT, 22), 'rise');
    return {
      html: entre(0, k.tot - 0.6, derive) + entre(k.tot - 0.5, k.normal - 0.5, simples) + entre(k.normal - 0.45, null, compte),
      tick(t, $) { const a = $('avion'); if (a) { const p = cl((t - (k.touche - 2)) / Math.max(4, k.tot - k.touche + 2)), d = p * p * (tel ? 110 : 190); a.setAttribute('transform', `translate(${n(W / 2 + d)} ${n(lerp(y0 - 60, y1 + 90, p))}) rotate(${n(p * 28)})`); } },
    };
  };

  /* 11. Le client mystère : une question dont on connaît la réponse, toutes les heures. */
  plans['Le client mystère'] = ({ k, W, H, tel }) => {
    const cx = tel ? [90, 380] : [170, 790], cy = tel ? 640 : 478, h = tel ? 170 : 230;
    const appel = IN(W / 2, tel ? 88 : 86, k.hotels, tag(tel ? 'Un client mystère connaît|déjà la réponse' : 'Le client mystère connaît déjà la réponse', AM, 24), 'pop', { z: k.heures - 0.2 })
      + IN(W / 2, tel ? 88 : 86, k.heures, tag('Toutes les heures', VERT, 29), 'stamp', { z: k.onze - 0.3 })
      + IN(W / 2, tel ? 88 : 86, k.onze - 0.2, tag('En une heure, pas en onze jours', VERT, 24), 'stamp')
      + qui(cx[0], cy, h, 0.2, 'client', 'Client mystère') + qui(cx[1], cy, h, 0.5, 'robot', 'Assistant')
      + IN(W / 2, tel ? 330 : 270, 0.8, radar(tel ? 78 : 92) + `<g data-id="ping" opacity="0">${echo(VERT, 9)}</g>`, 'pop')
      + IN(tel ? 60 : 150, tel ? 420 : 210, k.nuit - 1.4, dit('Combien coûte|une nuit ?', 'g', BL, 23), 'pop', { z: k.trompe - 0.2 })
      + IN(tel ? 420 : 810, tel ? 420 : 210, k.trompe - 0.2, dit('490 € !', 'd', ROU, 30), 'stamp')
      + IN(tel ? 310 : 660, tel ? 466 : 300, k.trompe + 0.5, K(0, 0, 1.4, ko(20)), 'stamp')
      + IN(tel ? 240 : 480, tel ? 216 : 150, k.prix - 0.1, tag('vrai prix : 540 €', VERT, 23), 'pop');
    const dots = many(12, (i) => IN((tel ? 72 : 227) + (tel ? (i % 6) * 67 : i * 46), (tel ? 400 : 320) + (tel ? Math.floor(i / 6) * 76 : 0), k.douze - 0.4 + i * 0.06, i === 7 ? C(0, 0, 20, ROU, ct(3)) + L('M-8-8l16 16M8-8l-16 16', '#fff', 4) : C(0, 0, 20, VERT, ct(3)), 'pop'));
    const sondes = IN(W / 2, tel ? 110 : 110, k.sondes - 0.3, terme('Sondes', 'des questions dont tu as la réponse', AM, tel ? 410 : 500), 'stamp')
      + IN(tel ? 240 : 300, tel ? 250 : 270, k.modele - 0.3, tag('quand tu changes de modèle', BL, 23), 'gauche', { z: k.douze - 0.5 })
      + IN(tel ? 240 : 660, tel ? 320 : 270, k.peu - 0.3, tag('quand tu as peu de clients', BL, 23), 'droite', { z: k.douze - 0.5 })
      + IN(W / 2, tel ? 500 : 420, k.sondes, radar(tel ? 80 : 74), 'pop', { z: k.douze - 0.5 })
      + IN(W / 2, tel ? 290 : 240, k.douze - 0.2, tag('12 demandes dans l’heure', PAP, 24), 'pop') + dots
      + IN(W / 2, tel ? 566 : 396, k.huit - 0.3, tag(tel ? '1 seul raté,|déjà 8 %' : '1 seul raté : déjà 8 %', ROU, 29), 'stamp')
      + IN(W / 2, tel ? 662 : 470, k.attends - 0.2, tag(tel ? 'Attends quelques échecs,|ou regarde la journée' : 'Attends quelques échecs, ou regarde la journée', VERT, 22), 'rise');
    return {
      html: entre(0, k.sondes - 0.7, appel) + entre(k.sondes - 0.6, null, sondes),
      tick(t, $) { const g = $('ping'); if (g) { const p = ((t - k.heures) % 1.6) / 1.6, r = tel ? 44 : 52; g.style.opacity = t > k.heures ? 1 - p : 0; g.setAttribute('transform', `translate(${n(r * 0.7)} ${n(-r * 0.6)}) scale(${n(0.6 + p)})`); } },
    };
  };

  /* 12. Trois heures du matin : boucle, succès ou vol. */
  plans['La clé volée'] = ({ k, W, H, tel }) => {
    const rx = tel ? 240 : 480, ry = tel ? 340 : 300, r = tel ? 130 : 150;
    const alerte = IN(W / 2, tel ? 88 : 86, k.trois, tag('3 h du matin', VI, 30), 'pop', { z: k.vol - 0.2 })
      + IN(tel ? 62 : 100, tel ? 160 : 120, k.trois + 0.2, lune(30), 'drop')
      + IN(rx, ry, 0.1, radar(r) + IN(r * 0.4, -r * 0.38, k.partenaire - 0.2, echo(ROU, 11), 'pop') + IN(-r * 0.5, r * 0.3, 0.4, echo(VERT, 6), 'pop') + IN(-r * 0.2, -r * 0.55, 0.7, echo(VERT, 6), 'pop'), 'pop')
      + IN(tel ? 330 : 750, tel ? 188 : 160, k.partenaire, tag('un hôtel partenaire', AM, 21), 'pop')
      + IN(tel ? 240 : 760, tel ? 530 : 300, k.dix - 0.2, T(0, 0, '× 10', { s: 76, f: ROU, w: 900 }), 'stamp', { z: k.leon - 1.5 })
      + IN(W / 2, tel ? 88 : 86, k.vol, tag('Panne, succès, ou vol ?', AM, 30), 'stamp', { z: k.compare - 0.3 })
      + qui(tel ? 390 : 800, tel ? 660 : 478, tel ? 150 : 220, k.leon - 1.4, 'leon', '', { z: k.compare - 0.3 })
      + IN(tel ? 340 : 770, tel ? 504 : 262, k.leon - 0.2, dit('Vol !', 'd', ROU, 36), 'stamp', { z: k.compare - 0.3 })
      + IN(W / 2, tel ? 88 : 86, k.compare - 0.2, tag(tel ? 'Compare-le à lui-même :|même heure, semaine d’avant' : 'Compare-le à lui-même : même heure, la semaine d’avant', BL, 23), 'pop')
      + IN(W / 2, tel ? 600 : 490, k.details - 0.4, tag('et regarde les détails', VERT, 24), 'stamp');
    const cas = (titre, a, c, dessin, signe, as, geste, ag, at = a) => IN(0, 0, a - 0.3, IN(W / 2, tel ? 380 : 300, a - 0.3, panneau(tel ? 420 : 760, tel ? 500 : 330, { c }) + G(tel ? 0 : -252, tel ? -112 : 0, K(0, 0, tel ? 1.25 : 1.4, dessin))
      + IN(tel ? 0 : 140, tel ? 40 : -96, at, T(0, 0, titre, { s: tel ? 30 : 34, f: c, w: 900, max: tel ? 390 : 400 }), 'pop') + IN(tel ? 0 : 140, tel ? 96 : -30, as - 0.2, T(0, 0, signe, { s: 23, f: PAP, max: tel ? 390 : 420 }), 'fade')
      + IN(tel ? 0 : 140, tel ? 185 : 80, ag - 0.2, tag(geste, c, tel ? 25 : 26), 'stamp'), 'pop'), 'fade');
    const boucle = AMB('spin', 140, 1, L('M0-70A70 70 0 1 1-70 0', AM, 18) + F('M-96 8L-70-26-44 8Z', AM, ct(3))) + G(0, 40, perso('robot', 86));
    const fete = G(0, 52, F('M-70 30L64-40 78 30Z', '#ffd257', ct(4)) + C(-6, 12, 10, '#d99a2a') + C(40, 6, 8, '#d99a2a') + L('M-80 44H90', U('met'), 12)) + [[-70, -60, 'client'], [10, -72, 'employe'], [84, -60, 'client']].map(([x, y, q], i) => G(x, y + 62, AMB('bob', 5, 1, perso(q, 96), i * 0.3))).join('');
    const intrus = C(0, -10, 92, '#131b42', ct(4)) + L('M-92-10H92M0-102V82M-78-58q78 44 156 0M-78 38q78-44 156 0', BL, 3, 'opacity=".7"') + G(34, -46, echo(ROU, 12)) + G(-6, 60, `<g data-id="cle">${cle()}</g>`) + `<g data-id="coupe" opacity="0">${L('M-70 20L70 100', ROU, 13)}</g>`;
    return {
      html: entre(0, k.appel - 0.6, alerte)
        + entre(k.appel - 0.5, k.memes - 0.4, cas('Il tourne en rond', k.appel, AM, boucle, 'le même appel raté, des centaines de fois', k.appel + 0.6, 'Ralentis-le', k.ralentis))
        + entre(k.memes - 0.3, k.pays - 0.6, cas('La raclette party', k.memes, VERT, fete, tel ? 'mêmes horaires, mêmes outils,|plus de monde' : 'mêmes horaires, mêmes outils, plus de monde', k.memes + 0.4, tel ? 'Laisse son plafond,|appelle-le' : 'Laisse son plafond, et appelle-le', k.plafond, k.raclette - 0.2))
        + entre(k.pays - 0.5, null, cas(tel ? 'Nouveau pays, la nuit' : 'Un nouveau pays, la nuit', k.pays, ROU, intrus, 'un modèle jamais utilisé', k.modele, 'Coupe la clé', k.coupe)
          + IN(W / 2, tel ? 672 : 502, k.donnee - 1.8, tag(tel ? 'Une clé se rallume.|Une donnée volée ne revient pas.' : 'Une clé se rallume. Une donnée volée ne revient pas.', AM, 22), 'rise')),
      tick(t, $) { const c = $('coupe'); if (c) c.style.opacity = t >= k.coupe ? 1 : 0; const q = $('cle'); if (q) q.style.opacity = t >= k.coupe ? 0.45 : 1; },
    };
  };

  /* 13. À toi. */
  plans['À toi'] = ({ k, W, H, tel }) => {
    const opt = [['1. Revenir à l’ancien modèle', k.un], ['2. Vérifier le serveur plus souvent', k.deux], ['3. Compter par groupe', k.trois]], oy = (i) => (tel ? 384 + i * 62 : 340 + i * 62);
    const haut = IN(tel ? 130 : 300, tel ? 280 : 210, k.modele - 1, panneau(tel ? 200 : 260, tel ? 130 : 120, { c: AM }) + T(0, -14, 'Nouveau modèle', { s: 22, f: AM }) + T(0, 26, 'depuis 3 semaines', { s: 20, f: PAP, max: 190 }), 'gauche', { z: k.coupee - 0.5 })
      + IN(tel ? 350 : 600, tel ? 280 : 210, k.contents - 0.4, panneau(tel ? 190 : 260, tel ? 130 : 120, { c: ROU }) + T(0, -14, 'Clients', { s: 24, f: PAP }) + T(0, 26, 'moins contents', { s: 23, f: ROU, max: 180 }), 'droite', { z: k.coupee - 0.5 })
      + qui(tel ? 240 : 110, tel ? 700 : 470, tel ? 160 : 170, k.chef - 0.2, 'chef', '', { z: k.reponse - 0.3 });
    const choix = opt.map(([txt, a], i) => IN(W / 2, oy(i), a - 0.2, `<g data-id="o${i}">${panneau(tel ? 396 : 520, tel ? 44 : 40)}${T(0, 8, txt, { s: 22, f: PAP, max: tel ? 370 : 490 })}</g>` + IN(tel ? 194 : 268, 0, k.reponse + (i === 2 ? 0 : 0.5), i === 2 ? ok(21) : ko(17), 'stamp'), 'droite')).join('');
    const fin = IN(tel ? 240 : 450, tel ? 280 : 210, k.coupee - 0.3, panneau(tel ? 420 : 620, 140, { c: VERT }) + T(0, -30, 'Par groupe, on trouve', { s: 24, f: VERT }) + IN(0, 6, k.piece - 0.3, T(0, 0, 'les demandes avec pièce jointe', { s: 22, f: PAP }), 'fade') + IN(0, 42, k.limite - 0.3, T(0, 0, '+ une limite trop courte', { s: 22, f: AM }), 'fade'), 'pop');
    return {
      html: IN(W / 2, tel ? 90 : 88, 0, tag('À toi !', AM, 33), 'stamp', { z: k.erreur - 0.3 })
        + IN(W / 2, tel ? 90 : 88, k.erreur - 0.2, tag('Aucune erreur affichée', BL, 25), 'pop', { z: k.chef - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.chef, tag(tel ? 'Un chef a lu 5 mauvaises|conversations : on revient ?' : 'Un chef a lu 5 mauvaises conversations : on revient ?', ROU, 23), 'pop', { z: k.reponse - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.reponse, tag('C’est la 3', VERT, 34), 'stamp', { z: k.cinq - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.cinq - 0.1, tag(tel ? '5 cas choisis exprès :|décider sans mesurer' : '5 conversations choisies exprès : décider sans mesurer', ROU, 23), 'pop', { z: k.serveur - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.serveur, tag(tel ? 'Le serveur répond bien.|La réponse est coupée.' : 'Le serveur répond bien. La réponse est coupée.', AM, 23), 'pop')
        + IN(W / 2, tel ? 280 : 210, 0.3, radar(tel ? 70 : 60), 'pop', { z: k.modele - 1.2 })
        + haut + choix + fin,
      tick(t, $) { for (let i = 0; i < 2; i++) { const g = $('o' + i); if (g) g.style.opacity = t > k.reponse + 0.5 ? 0.45 : 1; } },
    };
  };

  /* 14. Onze jours sont devenus une heure. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const y = tel ? 310 : 260, xs = tel ? [90, 240, 390] : [180, 480, 780];
    const ligne = IN(W / 2, tel ? 90 : 88, k.lundi, tag(tel ? 'Un lundi, les tarifs|se bloquent de nouveau' : 'Un lundi, les tarifs se bloquent de nouveau', AM, 22), 'pop', { z: k.onze - 0.3 })
      + L(`M${xs[0]} ${y + 70}H${xs[2]}`, GR, 4, 'stroke-dasharray="6 12" opacity=".7"') + xs.map((x) => C(x, y + 70, 13, '#131b42', `stroke="${GR}" stroke-width="3"`)).join('')
      + DRAW(`M${xs[0]} ${y + 70}H${xs[2]}`, BL, 6, k.neuf - 0.5, k.dix - k.neuf + 0.5)
      + [['9 h', 'mauvaise|réponse', k.neuf - 0.2, radar(tel ? 44 : 54) + G(20, -18, echo(ROU, 8))], ['', 'l’alarme sonne|chez Albert', k.sonne - 0.3, G(0, 24, phare(true, tel ? 0.85 : 1))], ['10 h', 'c’est réparé', k.dix - 0.2, K(0, 0, tel ? 2 : 2.4, ok(20))]].map(([h, txt, a, d], i) => IN(xs[i], y - 20, a, d, 'pop') + IN(xs[i], y + 70, a, C(0, 0, 13, [ROU, AM, VERT][i], ct(3)), 'pop') + (h ? IN(xs[i], y + 116, a, T(0, 0, h, { s: 34, f: PAP, w: 900 }), 'pop') : '') + IN(xs[i], y + (tel ? 176 : 178), i === 0 ? k.mauvaise - 0.2 : a + 0.2, tag(txt, [ROU, AM, VERT][i], tel ? 20 : 23), 'pop')).join('')
      + qui(tel ? 390 : 830, tel ? 666 : 500, tel ? 130 : 150, k.sonne - 0.2, 'albert', '');
    const bx = tel ? 40 : 250, bl = tel ? 400 : 560;
    const bilan = IN(W / 2, tel ? 110 : 100, k.onze - 0.1, tag('Onze jours sont devenus une heure', VERT, 24), 'stamp')
      + IN(tel ? 240 : 480, tel ? 360 : 300, k.onze - 0.2, panneau(tel ? 430 : 780, tel ? 280 : 280), 'pop')
      + G(bx, tel ? 280 : 240, T(0, 0, 'Avant : 11 jours', { s: 28, f: ROU, a: 'start' }) + IN(0, 40, k.onze, R(0, -20, bl, 40, ROU, `rx="8" ${ct(3)}`), 'etire', { d: 1 }))
      + G(bx, tel ? 400 : 360, T(0, 0, 'Après : 1 heure', { s: 28, f: VERT, a: 'start' }) + IN(0, 40, k.onze + 0.8, R(0, -20, 12, 40, VERT, `rx="5" ${ct(3)}`), 'etire'));
    const regle = [['Le bon résultat', 'le client a eu|ce qu’il voulait', VERT, k.voulait - 0.5, cadran(46, { v: 0.8, c: VERT })], ['La vitesse', 'à laquelle|tu perds', AM, k.vitesse - 0.2, G(0, 4, F('M0-46C24-12 36 2 36 18A36 36 0 0 1-36 18C-36 2-24-12 0-46Z', U('eau'), ct(3.5)))], ['Groupe par groupe', 'avant de|tout annuler', BL, k.groupe - 0.4, [-1, 0, 1].map((i) => G(i * 36, Math.abs(i) * 16, K(0, 0, 0.9, avion(i ? BL : AM)))).join('')]];
    const carte = IN(W / 2, tel ? 90 : 90, k.regle, tag('La règle', AM, 32), 'stamp')
      + regle.map(([titre, sous, c, a, d], i) => IN(tel ? 240 : 180 + i * 300, tel ? 210 + i * 180 : 300, Math.max(k.regle + 0.2 + i * 0.25, a - 1.4), panneau(tel ? 410 : 262, tel ? 140 : 290, { c }) + IN(0, 0, a, (tel ? G(-140, 0, d) + T(56, -20, titre, { s: 27, f: c, w: 900, max: 270 }) + T(56, 18, sous, { s: 21, f: PAP }) : G(0, -60, d) + T(0, 46, titre, { s: 27, f: c, w: 900, max: 245 }) + T(0, 86, sous, { s: 21, f: PAP })), 'pop'), 'rise')).join('');
    return { html: entre(0, k.onze - 0.35, ligne) + entre(k.onze - 0.3, k.regle - 0.3, bilan) + entre(k.regle - 0.2, null, carte) };
  };

  /* 15. Trois pistes pour prolonger. */
  plans['Pour aller plus loin'] = ({ k, W, H, tel }) => {
    const l = [['telemetrie', 'Télémétrie', 'd’où viennent les chiffres', BL, k.chiffres, radar(40)], ['incidents', 'Réponse à incident', 'l’alarme sonne', ROU, k.alarme, G(0, 30, phare(true, 0.9))], ['juge-llm', 'LLM-as-judge', 'noter la qualité', AM, k.thermo, G(0, 44, perso('juge', 96))]];
    return {
      html: IN(W / 2, tel ? 98 : 100, 0, tag('Pour aller plus loin', AM, 30), 'pop')
        + l.map(([vers, titre, quoi, c, a, d], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 220 + i * 170 : 300, w = tel ? 410 : 260, h = tel ? 136 : 270; return IN(x, y, Math.min(a - 0.3, k.fini + 0.2 + i * 0.5), `<a href="#/m/${vers}">${panneau(w, h, { c })}${tel ? G(-140, 0, d) + T(52, -6, titre, { s: 26, f: c, max: 270 }) + T(52, 32, quoi, { s: 20, f: PAP, max: 270 }) : G(0, -36, d) + T(0, 62, titre, { s: 25, f: c, max: 244 }) + T(0, 100, quoi, { s: 20, f: PAP, max: 244 })}</a>`, 'rise')
          + IN(x, y, a, R(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 'none', `rx="24" stroke="${c}" stroke-width="5"`), 'stamp', { z: a + 2.4 }); }).join(''),
    };
  };

  /* La transition : le balayage du radar ouvre le plan suivant. */
  function passage({ p, W, H, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); clip.removeAttribute('transform'); return; }
    const x = lerp(-40, W + 120, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    avant.style.opacity = 1 - cl(p * 1.6);
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1 - cl((p - 0.85) / 0.15);
  }
  const dessus = ({ H }) => ({ html: `<g data-id="pass" opacity="0">${many(6, (i) => R(-18 * (i + 1), 0, 18, H, VERT, `opacity="${(0.2 * (1 - i / 6)).toFixed(3)}"`))}${R(-3, 0, 5, H, '#c8ffe0')}</g>` });

  FM.films.monitoring = { defs, fond, dessus, plans, passage, dur: 0.8 };
  /* Les objets du film, repris par les schémas du « Détail » (src/schemas/monitoring.js). */
  FM.objets.monitoring = { defs, U, INK, VERT, ROU, AM, BL, VI, PAP, GR, panneau, feuille, cadran, ang, radar, echo, avion, phare, lune, soleil };
})();
