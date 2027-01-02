/* « Agents sans surveillance », film « la ronde au clair de lune » : la nuit au bord du lac de la page (lune, sapins, lanterne de laiton, petit hibou sur sa branche).
   Le Raclette Palace dort ; un gardien fait sa ronde à la lanterne ; la lune sert d'horloge, et le jour se lève à 7 heures. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#ss2-${id})`;
  const INK = '#0b1230', PAP = '#fbf0d6', OR = '#ffc83d', TQ = '#5fe0d0', RG = '#ff6f7d', VI = '#b49cff', BR = '#6a3a28', GR = '#57668a', NUIT = '#0d2233', SOUS = '#6a4a5a';
  const lg = (id, c) => `<linearGradient id="ss2-${id}" x1="0" y1="0" x2="0" y2="1">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="ss2-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#030c1a', '#0a2036', '#1c4a5a']) + lg('aube', ['#33488a', '#a884ac', '#ffc08a']) + lg('lac', ['#1d4658', '#061620']) + lg('herbe', ['#17404a', '#061318'])
    + lg('laiton', ['#fff0b8', '#dca63e', '#7a4c16']) + lg('metal', ['#cfe6e8', '#3d6068']) + lg('bois', ['#a8795a', '#4d2e2c']) + lg('plume', ['#a8714a', '#4a2a20']) + lg('lune', ['#fffdf2', '#c9d6dd'])
    + halo('h-or', '#ffd27a', 0.7) + halo('h-lune', '#dcecff', 0.5) + halo('h-tq', '#5fe0d0', 0.45) + halo('h-rg', '#ff5470', 0.65);

  /* ---------- Les pièces de la nuit ---------- */
  const carte = (w, h, o = {}) => { const rx = o.rx ?? 14; return R(-w / 2 + 5, -h / 2 + 8, w, h, '#000814', `rx="${rx}" opacity=".45"`) + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="${rx}" stroke="${o.c || INK}" stroke-width="${o.e || 3.5}"`); };
  const etiq = (txt, c = OR, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.75; return carte(l, h, { rx: Math.min(h / 2, 18), c, f: o.f || NUIT, e: 3.5 }) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || '#fff', w: 750, max: l - 18 }); };
  /* Un terme officiel : une plaque de laiton. */
  const terme = (mot, sous, l = 420) => carte(l, 104, { f: NUIT, c: '#dca63e', e: 5 }) + R(-l / 2 + 9, -43, l - 18, 86, 'none', 'rx="9" stroke="#dca63e" stroke-width="1.5" opacity=".6"') + [-1, 1].map((k) => C(k * (l / 2 - 18), -33, 4, OR) + C(k * (l / 2 - 18), 33, 4, OR)).join('') + T(0, 5, mot, { s: 40, f: OR, w: 900, max: l - 50 }) + T(0, 35, sous, { s: 20, w: 650, max: l - 34 });
  const sapin = (x, y, h, c) => F(`M${x} ${y - h}l${h * 0.15} ${h * 0.34}h${-h * 0.07}l${h * 0.17} ${h * 0.32}h${-h * 0.08}l${h * 0.17} ${h * 0.34}h${-h * 0.68}l${h * 0.17} ${-h * 0.34}h${-h * 0.08}l${h * 0.17} ${-h * 0.32}h${-h * 0.07}z`, c);
  /* La lanterne du gardien, l'anneau en (0,0). */
  const lanterne = (o = {}) => (o.eteinte ? '' : AMB('pulse', 0.06, 2.6, C(0, 34, 56, U('h-or')))) + C(0, 2, 8, 'none', 'stroke="#dca63e" stroke-width="4"') + F('M-19 16L-11 8H11L19 16Z', U('laiton'), ct(2.5)) + R(-15, 16, 30, 36, o.eteinte ? '#22364a' : '#ffe3a0', ct(2.5)) + L('M-5 16v36M5 16v36', '#7a4c16', 2) + R(-19, 52, 38, 8, U('laiton'), `rx="3" ${ct(2.5)}`) + (o.eteinte ? '' : AMB('flick', 0.4, 0.7, F('M0 24Q8 36 0 44Q-8 36 0 24Z', '#ff9a3a')));
  /* Le gardien et sa lanterne, les pieds en (0,0). */
  const ronde = (h0, o = {}, h = h0 * 1.12) => EL(0, 0, h * 0.28, 7, '#000814', 'opacity=".45"') + perso('gardien', h) + (o.sans ? '' : K(-h * 0.24, -h * 0.34, h / 240, lanterne(o)));
  const hibou = (dort) => `<g>${F('M-8 -4L-6 20Q0 25 6 20L8 -4Z', U('plume'), ct(2))}${F('M0 -62C17 -62 24 -50 22 -38C28 -22 22 -6 9 0Q0 4 -9 0C-22 -6 -28 -22 -22 -38C-24 -50 -17 -62 0 -62Z', '#e8bd85', ct(2.5))}${[-7, 0, 7].map((x, i) => L(`M${x} ${-24 + (i % 2) * 5}l0 6M${x - 4} ${-13 + (i % 2) * 3}l0 5`, '#6b3a22', 2.4)).join('')}${[-1, 1].map((k) => F(`M${k * 19} -40C${k * 29} -22 ${k * 23} -6 ${k * 9} 6C${k * 13} -10 ${k * 11} -24 ${k * 19} -40Z`, U('plume'), ct(2.2))).join('')}${[-1, 1].map((k) => F(`M${k * 8} -60L${k * 20} -78L${k * 21} -54Z`, U('plume'), ct(2))).join('')}${EL(0, -48, 22, 17, '#a8714a', ct(2.5))}${EL(-9, -47, 10, 10.5, '#f0a55c') + EL(9, -47, 10, 10.5, '#f0a55c')}${dort ? L('M-15 -47q6 5 12 0M3 -47q6 5 12 0', INK, 2.5) : [-9, 9].map((x) => C(x, -47, 5.5, '#ffd24a', ct(1.5)) + C(x, -47, 2.6, INK)).join('')}${F('M-3 -42L3 -42L0 -34Z', '#3b3446')}${L('M-7 0v6M7 0v6', '#e9b672', 4)}</g>`;
  /* Le hibou, petit, posé sur sa branche ; x : le bord d'où vient la branche (à droite). */
  const perche = (x, y, s = 1, dort = false) => G(x, y, K(0, 0, s, F('M130 4C90 10 40 2 -44 8C-46 12 -40 14 -30 14C40 14 90 24 130 20Z', U('bois'), ct(2.5)) + many(3, (i) => G(-38 + i * 7, 10, many(7, (j) => L(`M0 0l${Math.cos((100 + j * 22) * Math.PI / 180) * 22} ${Math.sin((100 + j * 22) * Math.PI / 180) * 22 - 6}`, '#3f8a76', 2.4)), `opacity="${1 - i * 0.2}"`)) + G(34, 4, AMB('sway', 1.6, 5, hibou(dort)))));
  /* La lune qui sert d'horloge. */
  const lunehor = (r, h, m, txt) => C(0, 0, r * 1.5, U('h-lune')) + C(0, 0, r, U('lune'), ct(4)) + [[-0.5, -0.35, 0.16], [0.5, 0.3, 0.2], [0.35, -0.6, 0.09], [-0.55, 0.38, 0.1]].map(([a, b, c]) => C(a * r, b * r, c * r, '#a9bccd', 'opacity=".45"')).join('') + many(12, (i) => L(`M0 ${-r * (i % 3 ? 0.86 : 0.8)}V${-r * 0.93}`, '#4a5a78', i % 3 ? 3 : 5, `transform="rotate(${i * 30})"`))
    + L('M0 0V-' + n(r * 0.46), INK, 8, `transform="rotate(${(h % 12) * 30 + m / 2})"`) + L('M0 0V-' + n(r * 0.72), INK, 5, `transform="rotate(${m * 6})"`) + C(0, 0, 7, '#b03a3a', ct(2)) + (txt ? G(0, r + 8, etiq(txt, OR, 34)) : '');
  const cloche = (s = 1, c = U('laiton')) => K(0, 0, s, F('M-32 22C-20 14-27-28 0-32C27-28 20 14 32 22Z', c, ct(3.5)) + C(0, 32, 8, c, ct(3)) + C(0, -34, 5, c, ct(2.5)));
  const ondes = (r = 44) => AMB('flick', 0.9, 0.8, [-1, 1].map((k) => L(`M${k * r} -22q${k * 13} 20 0 40M${k * (r + 16)} -32q${k * 20} 30 0 60`, OR, 4)).join(''));
  const sonne = (s = 1) => AMB('sway', 14, 0.55, cloche(s)) + ondes(44 * s);
  const cle = (c = U('laiton'), s = 1) => K(0, 0, s, C(0, 0, 14, 'none', `stroke="${INK}" stroke-width="13"`) + L('M14 0H54M44 0v13M53 0v10', INK, 13) + C(0, 0, 14, 'none', `stroke="${c}" stroke-width="7"`) + L('M14 0H54M44 0v13M53 0v10', c, 7));
  /* Une porte ; « ouv » : entrouverte. */
  const porte = (o = {}) => R(-52, -172, 104, 172, '#1d1a30', ct(4)) + (o.ouv ? R(-44, -164, 88, 164, '#ffd98a') + F('M-44-164L16-150V-8L-44 0Z', U('bois'), ct(3)) : R(-44, -164, 88, 164, U('bois'), ct(3)) + L('M-22-164V0M0-164V0M22-164V0', '#3a1d1c', 2, 'opacity=".6"')) + C(o.ouv ? 6 : 30, -80, 7, OR, ct(2));
  const sablier = (s = 1) => K(0, 0, s, R(-26, -40, 52, 8, U('bois'), ct(2.5)) + R(-26, 32, 52, 8, U('bois'), ct(2.5)) + F('M-20-32H20L4 0L20 32H-20L-4 0Z', '#bfeee8', ct(3)) + F('M-12-18H12L0-2Z', OR) + F('M-16 30H16L0 12Z', OR) + AMB('flick', 0.9, 0.4, L('M0 0V12', OR, 3)));
  const enveloppe = (s = 1, c = PAP) => K(0, 0, s, R(-40, -27, 80, 54, c, `rx="5" ${ct(3)}`) + L('M-40-24L0 6 40-24', INK, 3));
  const drapeau = () => L('M0 0V-70', INK, 7) + L('M0 0V-70', '#cfe6e8', 3) + AMB('sway', 3, 2, F('M0-70L44-58 0-44Z', TQ, ct(2.5)));
  const grille = (cols, dx, dy, nb, f) => many(nb, (i) => f((i % cols) * dx - (cols - 1) * dx / 2, Math.floor(i / cols) * dy, i));
  const tele = (s = 1) => K(0, 0, s, R(-26, -46, 52, 92, '#1b1f3a', `rx="9" ${ct(3.5)}`) + R(-20, -36, 40, 68, '#bff6ee', 'rx="3"') + L('M-13-24h26M-13-12h20M-13 0h24', '#1d3a42', 4) + C(0, 39, 3.5, '#8a90b0'));
  const liens = (c) => `<g data-id="${c}"></g>`;

  /* ---------- Le décor permanent : le lac, le Palace au loin, les sapins ---------- */
  const SOL = (tel) => (tel ? 640 : 486);
  function fond({ W, H, tel }) {
    const h = des(9), hz = tel ? 452 : 322, sol = SOL(tel);
    const etoiles = many(90, () => C(h() * W, 40 + h() * (hz - 120), 0.7 + h() * 1.5, '#e6f4ff', `opacity="${(0.25 + h() * 0.65).toFixed(2)}"`));
    const foret = (base, min, var_, c, pas) => many(Math.ceil(W / pas) + 2, (i) => sapin(i * pas + h() * 10, base, min + h() * var_, c)) + R(0, base - 3, W, 8, c);
    const reflets = many(16, (i) => { const y = hz + 16 + i * 9, l = 70 - Math.abs(i - 4) * 4 + h() * 20; return L(`M${-l} ${y}h${l * 1.3}m${l * 0.3} 0h${l * 0.4}`, i % 3 ? '#fff3d0' : '#e8b04a', 3, `opacity="${(0.4 - i * 0.02).toFixed(2)}"`); });
    const palais = R(-70, -56, 140, 56, '#0a1c28') + F('M-82-56L0-96 82-56Z', '#0a1c28') + R(-100, -38, 34, 38, '#0a1c28') + R(66, -38, 34, 38, '#0a1c28') + many(10, (i) => R(-56 + (i % 5) * 25, -46 + Math.floor(i / 5) * 22, 11, 13, i === 7 ? '#ffd27a' : '#17313f'));
    const joncs = [22, W - 26].map((x) => many(7, (i) => G(x + (i - 3) * 9, sol + 30, AMB('sway', 2.4, 3.6, L(`M0 0Q${(i - 3) * 3} -40 ${(i - 3) * 7} ${-62 - (i % 3) * 18}`, i % 2 ? '#2f6f70' : '#1d4a52', 4), i * 0.13)))).join('');
    const chemin = `M-20 ${sol + 30}C${W * 0.2} ${sol - 6} ${W * 0.34} ${sol + 44} ${W * 0.52} ${sol + 16}S${W * 0.84} ${sol - 22} ${W + 20} ${sol + 12}`;
    const sentier = L(chemin, '#2c4f55', 40, 'opacity=".75"') + L(chemin, '#9fc4bd', 2.5, 'stroke-dasharray="3 16" opacity=".75"');
    const bord = (x, k) => G(x, sol - 20, sapin(k * 26, 20, tel ? 300 : 340, '#071c24') + sapin(k * -6, 44, tel ? 210 : 240, '#04121a') + sapin(k * 62, 30, tel ? 140 : 170, '#0a242c'));
    const reverbere = (x, y) => G(x, y, EL(0, 0, 46, 9, '#ffd27a', 'opacity=".16"') + L('M0 0V-62', '#03101a', 6) + K(0, -104, 0.7, lanterne()));
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + `<g data-id="aube" opacity="0">${R(-10, -10, W + 20, H + 20, U('aube'))}</g><g data-id="etoiles">${etoiles}</g>`
        + `<g data-id="lune">${C(0, 0, 70, U('h-lune'))}${C(0, 0, 30, U('lune'))}${C(-9, -7, 6, '#a9bccd', 'opacity=".5"')}${C(10, 8, 7, '#a9bccd', 'opacity=".5"')}</g>`
        + `<g data-id="soleil" opacity="0">${C(0, 0, 130, U('h-or'))}${C(0, 0, 38, '#fff0c4')}</g>`
        + foret(hz, 30, 46, '#0f2c36', 27) + G(W * (tel ? 0.72 : 0.68), hz + 2, K(0, 0, tel ? 0.8 : 1, palais))
        + R(0, hz, W, H - hz, U('lac')) + G(W * 0.5, 0, AMB('drift', 8, 30, reflets))
        + F(`M0 ${sol - 44}Q${W * 0.3} ${sol - 62} ${W * 0.55} ${sol - 40}T${W} ${sol - 48}V${H}H0Z`, U('herbe'), ct(3))
        + L(`M0 ${sol - 44}Q${W * 0.3} ${sol - 62} ${W * 0.55} ${sol - 40}T${W} ${sol - 48}`, '#3f8a8a', 2, 'opacity=".7"') + sentier + bord(-6, 1) + bord(W + 6, -1) + reverbere(tel ? 20 : 44, sol - 26) + reverbere(W - (tel ? 22 : 46), sol - 30) + joncs
        + many(7, (i) => G(h() * W, sol - 90 + h() * 100, AMB('flick', 0.95, 2 + h() * 2, AMB('bob', 6, 3 + h() * 3, C(0, 0, 2.4, '#ffe79a') + C(0, 0, 9, U('h-or'))), h()))),
      tick(t, $, { k, p, V }) {
        const i18 = V.plans.findIndex((q) => q.titre === 'À retenir'), t18 = i18 >= 0 ? V.plans[i18].t : V.duree;
        const a = cl((t - t18) / 3);
        $('aube').style.opacity = a; $('etoiles').style.opacity = 1 - a;
        const q = cl(t / V.duree);
        $('lune').setAttribute('transform', `translate(${n(W * (tel ? 0.86 : 0.93) - q * 30)} ${n((tel ? 92 : 100) + Math.sin(q * Math.PI) * -14)})`);
        const nom = V.plans[k].titre.replace(/’/g, "'");
        $('lune').style.opacity = /^(Trois heures deux|À retenir|La nuit, en entier)$/.test(nom) ? 0 : 0.85 * (1 - a);
        $('soleil').setAttribute('transform', `translate(${n(W * (tel ? 0.5 : 0.5))} ${n(hz + 40 - pr(t, t18, 12, E.io) * (tel ? 170 : 120))})`); $('soleil').style.opacity = a * 0.9;
      },
    };
  }

  const plans = {};

  /* 1. Trois heures deux : le Palace dort, quatorze fenêtres passent au rouge, un agent se réveille. */
  plans['Trois heures deux'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 240 : 300, py = tel ? 526 : 440;
    const pos = (i) => [-150 + (i % 7) * 50, -132 + Math.floor(i / 7) * 60];
    const palais = R(-190, -160, 380, 160, '#10293a', ct(4)) + F('M-212-160L0-222 212-160Z', '#1c3f52', ct(4)) + `<g data-fx="fade" data-a="0" data-z="${k.question - 0.2}">${R(-110, -190, 220, 28, PAP, `rx="7" ${ct(3)}`)}${T(0, -170, 'Raclette Palace', { s: 22, f: INK, w: 900, max: 206 })}</g>`
      + many(14, (i) => { const [x, y] = pos(i); return R(x - 16, y, 32, 40, '#06141f', `rx="5" ${ct(3)}`) + `<g data-fx="pop" data-a="${k.tests + i * 0.09}">${G(x, y + 20, C(0, 0, 34, U('h-rg')) + R(-16, -20, 32, 40, '#ff5470', `rx="5" ${ct(3)}`) + L('M-7-8l14 16M7-8l-14 16', '#fff', 4))}</g>`; })
      + R(-22, -30, 44, 30, '#06141f', ct(3));
    const zzz = [[-120, -175], [40, -200], [150, -150]].map(([x, y], i) => IN(px + x * (tel ? 0.9 : 1), py + y - 40, k.dort - 0.3 + i * 0.25, AMB('bob', 7, 2.4, T(0, 0, 'z z z', { s: 28, f: '#bfe0ff' }), i * 0.3), 'fade', { z: k.tests })).join('');
    return {
      html: G(px, py, K(0, 0, tel ? 1 : 1, palais)) + zzz
        + IN(tel ? 240 : 730, tel ? 150 : 180, 0, lunehor(tel ? 66 : 96, 3, 2, '03:02'), 'fade', { z: k.question - 0.3, d: 0.01 })
        + IN(px, py + (tel ? 24 : 36), k.rouge - 0.3, etiq('14 tests au rouge', RG, 26), 'stamp', { z: k.question - 0.3 })
        + IN(tel ? 352 : 730, tel ? 616 : 396, k.maj - 0.2, carte(tel ? 210 : 250, 92, { c: OR, f: NUIT }) + T(0, -8, '07:00', { s: 36, f: OR, w: 900 }) + T(0, 28, 'mise à jour du site', { s: 20, max: tel ? 190 : 230 }), 'droite', { z: k.question - 0.3 })
        + IN(tel ? 100 : 540, sol + (tel ? 24 : 20), k.agent - 0.1, AMB('bob', 3, 2, perso('robot', tel ? 140 : 180)) + K(tel ? 48 : 62, tel ? -54 : -70, 0.8, lanterne()), 'rise')
        + IN(tel ? 150 : 540, tel ? 444 : 262, k.seul, etiq('Un agent se réveille', TQ, 22), 'pop', { z: k.regarde - 0.2 })
        + IN(tel ? 240 : 540, tel ? 288 : 262, k.regarde, etiq('Personne ne regarde', VI, 26), 'stamp', { z: k.question - 0.3 })
        + perche(tel ? 420 : 900, tel ? 290 : 340, tel ? 0.9 : 1.1, true)
        + IN(W / 2, tel ? 300 : 250, k.question - 0.1, carte(tel ? 440 : 760, tel ? 180 : 130, { f: NUIT, c: OR, e: 6 }) + T(0, tel ? -34 : -10, tel ? 'Que laisser faire|à un agent pendant|que tu dors ?' : 'Que laisser faire à un agent|pendant que tu dors ?', { s: tel ? 36 : 40, f: OR, w: 900, max: tel ? 410 : 720 }), 'stamp'),
    };
  };

  /* 2. Le gardien de nuit : le jour on demande, la nuit le bureau est vide. */
  plans['Le gardien de nuit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), bx = tel ? 240 : 630, by = tel ? 330 : 270;
    const bureau = (nuit) => R(-150, -130, 300, 230, nuit ? '#14283a' : '#ffe2a8', `rx="16" ${ct(5)}`) + R(-116, -108, 80, 66, nuit ? '#06142a' : '#8fd4ff', ct(3)) + (nuit ? C(-60, -88, 10, '#f4f0ff') : C(-60, -82, 14, OR)) + R(-130, 40, 260, 18, U('bois'), ct(3)) + R(-110, 58, 14, 42, U('bois'), ct(2.5)) + R(96, 58, 14, 42, U('bois'), ct(2.5)) + R(-20, -2, 60, 42, '#1b1f3a', ct(3)) + R(-14, 4, 48, 30, nuit ? '#0a1420' : '#bff6ee');
    const coinq = (x, h, nom, a, z) => IN(x, sol, a, ronde(h), 'rise', { z }) + IN(x, sol + 26, a, etiq(nom, OR, 20), 'pop', { z });
    const quatre = [['ronde', 'Sa ronde', TQ], ['trousseau', 'Ses clés', OR], ['fin', 'Son heure de fin', VI], ['numero', 'Le numéro à appeler', RG]];
    const icone = [L('M-34 22q10-44 34-22t34-22', TQ, 6, 'stroke-dasharray="4 11"') + C(-34, 22, 8, TQ, ct(2)) + C(34, -22, 8, TQ, ct(2)), K(-18, 0, 0.9, cle()), C(0, 0, 32, PAP, ct(4)) + L('M0 0V-22M0 0H15', INK, 5), tele(0.75)];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.jour - 0.3}">${G(W / 2, sol, ronde(tel ? 260 : 300))}</g>`
        + IN(W / 2, tel ? 150 : 96, k.gardien - 0.3, etiq('Pense à un gardien de nuit', OR, 26), 'pop', { z: k.jour - 0.3 })
        /* le jour : un voisin à qui demander */
        + `<g data-fx="fade" data-a="${k.jour - 0.3}" data-z="${k.nuit - 0.1}">${G(bx, by, bureau(false))}${IN(bx + 80, by + 100, k.demande - 0.4, perso('expert', 190), 'droite')}${G(tel ? 110 : 250, sol, perso('employe', tel ? 170 : 240))}${IN(tel ? 130 : 270, sol - (tel ? 180 : 250), k.demande, etiq('Dis, je peux ?', TQ, 22), 'pop')}</g>`
        + IN(W / 2, tel ? 110 : 96, k.jour - 0.2, etiq('Le jour : on demande à côté', OR, 24), 'pop', { z: k.nuit - 0.2 })
        /* la nuit : personne */
        + `<g data-fx="fade" data-a="${k.nuit - 0.1}" data-z="${k.deux - 0.2}">${G(bx, by, bureau(true))}${G(tel ? 110 : 250, sol, ronde(tel ? 170 : 240))}${IN(tel ? 120 : 260, sol - (tel ? 190 : 260), k.nuit + 0.4, T(0, 0, '?', { s: 60, f: OR, w: 900 }), 'pop')}</g>`
        + IN(W / 2, tel ? 110 : 96, k.nuit, etiq('La nuit, le bureau est vide', VI, 26), 'stamp', { z: k.deux - 0.2 })
        /* les deux erreurs */
        + IN(W / 2, tel ? 78 : 96, k.deux - 0.1, etiq('Deux erreurs', RG, 30), 'stamp', { z: k.bonne - 0.2 })
        + IN(W / 2, sol, k.deux + 0.2, ronde(tel ? 220 : 260), 'fade', { z: k.porte - 0.6 })
        + IN(tel ? 136 : 250, tel ? 390 : sol - 8, k.porte - 0.6, porte() + `<g>${G(tel ? 66 : 90, 8, ronde(tel ? 150 : 200, { sans: true }))}</g>` + IN(tel ? 76 : 100, -(tel ? 168 : 228), k.porte + 0.6, AMB('bob', 6, 2.2, T(0, 0, 'z z', { s: 30, f: '#bfe0ff' })), 'fade'), 'gauche', { z: k.bonne - 0.2 })
        + IN(tel ? 150 : 270, tel ? 442 : 150, k.porte, etiq(tel ? 'Il attend jusqu’au matin' : 'Il attend jusqu’au matin', OR, 21), 'pop', { z: k.bonne - 0.2 })
        + IN(tel ? 300 : 690, sol + (tel ? 10 : -8), k.cles - 0.6, ronde(tel ? 150 : 230, { sans: true }) + many(11, (i) => `<g data-fx="drop" data-a="${n(k.cles - 0.3 + i * 0.1)}">${G(-100 + (i * 53) % 200, (i % 3) * -14 - 6, `<g transform="rotate(${(i * 67) % 90 - 45})">${cle(i % 3 ? U('laiton') : U('metal'), 0.85)}</g>`)}</g>`), 'droite', { z: k.bonne - 0.2 })
        + IN(tel ? 330 : 690, tel ? 478 : 150, k.cles, etiq('Toutes les clés', RG, 22), 'pop', { z: k.bonne - 0.2 })
        /* la bonne idée */
        + IN(W / 2, tel ? 100 : 96, k.bonne - 0.1, etiq('Tout décider avant son départ', TQ, tel ? 25 : 30), 'stamp')
        + IN(tel ? 240 : 150, sol + (tel ? 20 : 0), k.bonne, ronde(tel ? 140 : 230), 'rise')
        + quatre.map(([c, txt, col], i) => { const [x, y] = tel ? [240, 190 + i * 88] : [390 + (i % 2) * 340, 210 + Math.floor(i / 2) * 140]; return IN(x, y, k[c], carte(tel ? 400 : 300, tel ? 76 : 104, { c: col, f: NUIT, e: 4 }) + G(tel ? -150 : -100, 0, icone[i]) + T(tel ? 40 : 46, 8, txt, { s: 24, max: tel ? 270 : 180 }), tel ? 'droite' : 'pop'); }).join(''),
    };
  };

  /* 3. Ce qui le fait partir : l'heure, l'événement, l'objectif ; 288 rondes contre 2 ; le badge. */
  plans['Ce qui le fait partir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cols = (i) => (tel ? [240, 190 + i * 140] : [170 + i * 310, 265]);
    const bloc = (i, a, col, titre, sous, dessin) => IN(...cols(i), a, carte(tel ? 430 : 280, tel ? 126 : 250, { c: col, f: NUIT, e: 4 }) + (tel ? G(-150, 0, K(0, 0, 0.72, dessin)) + T(55, -8, titre, { s: 28, f: col, w: 900 }) + T(55, 28, sous, { s: 20, max: 270 }) : G(0, -28, dessin) + T(0, 72, titre, { s: 30, f: col, w: 900 }) + T(0, 104, sous, { s: 19, max: 262 })), 'rise', { z: k.panne - 0.3 });
    const calendrier = R(-56, -58, 112, 112, PAP, `rx="10" ${ct(3.5)}`) + R(-56, -58, 112, 30, RG, `rx="10" ${ct(3.5)}`) + T(0, 20, 'LUNDI', { s: 28, f: INK, w: 900 });
    const ferme = `<g transform="translate(0 66) scale(.72)">${porte({ ouv: true })}</g>` + `<g data-fx="fade" data-a="${k.ferme}"><g transform="translate(0 66) scale(.72)">${porte()}</g>${G(36, 40, ok(18))}</g>`;
    const nb = 288, pas = tel ? 16 : 17, lig = 12, col = 24;
    const points = many(nb, (i) => `<circle data-id="pt${i}" cx="${(i % col) * pas}" cy="${Math.floor(i / col) * pas}" r="${tel ? 5.4 : 6}" fill="#24445a"/>`);
    const gx = tel ? 56 : 60, gy = tel ? 244 : 210;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.heure - 0.4}">${G(W / 2, sol, ronde(tel ? 250 : 280))}</g>`
        + IN(W / 2, tel ? 140 : 96, k.quoi, etiq('Qu’est-ce qui le fait partir ?', OR, 27), 'pop', { z: k.heure - 0.4 })
        + [0, 1, 2].map((i) => `<g data-fx="fade" data-a="${k.heure - 0.3}" data-z="${[k.heure, k.evenement, k.objectif][i] - 0.1}">${G(...cols(i), R(tel ? -215 : -140, tel ? -63 : -125, tel ? 430 : 280, tel ? 126 : 250, NUIT, `rx="14" stroke="#33556a" stroke-width="3" stroke-dasharray="10 8" fill-opacity=".7"`) + T(0, 18, '?', { s: 52, f: '#57788a' }))}</g>`).join('')
        + bloc(0, k.heure - 0.2, VI, 'L’heure', 'chaque lundi : les pièces', calendrier)
        + bloc(1, k.evenement - 0.2, RG, 'L’événement', 'une alarme sonne', sonne(1.4))
        + bloc(2, k.objectif - 0.2, TQ, 'L’objectif', 'quand s’arrêter', ferme)
        + IN(W / 2, tel ? 100 : 96, k.panne - 0.2, etiq('Pour une panne : prends l’alarme', OR, tel ? 22 : 28), 'stamp', { z: k.badge - 0.3 })
        + `<g data-fx="fade" data-a="${k.panne}" data-z="${k.badge - 0.3}">${G(gx, gy, points)}${IN(tel ? 240 : 255, tel ? 190 : 162, k.passer, etiq('Passer toutes les 5 min', RG, 22), 'pop')}${IN(tel ? 150 : 255, tel ? 488 : 450, k.rondes, etiq('288 rondes / jour', RG, tel ? 24 : 32), 'stamp')}</g>`
        + `<g data-id="va">${IN(0, 0, k.panne, ronde(tel ? 130 : 160), 'fade', { z: tel ? k.deux - 0.4 : k.badge - 0.3 })}</g>`
        + IN(tel ? 370 : 720, tel ? 570 : 220, k.deux - 0.2, G(-46, 0, sonne(0.8)) + G(60, 0, K(0, 0, 0.8, sonne(1))) + G(6, 82, etiq('Alarme : 2 rondes', TQ, tel ? 20 : 28)), 'pop', { z: k.badge - 0.3 })
        + IN(W / 2, tel ? 98 : 96, k.badge - 0.2, etiq('Regarde aussi son badge', OR, 28), 'stamp', { z: k.parti - 0.2 })
        + IN(W / 2, tel ? 98 : 96, k.parti, etiq(tel ? 'Albert s’en va :|il ne vient plus' : 'Albert s’en va : le gardien ne vient plus', RG, 27), 'stamp')
        + `<g data-fx="fade" data-a="${k.badge - 0.2}">` + [0, 1, 2].map((i) => { const x = tel ? 120 + i * 120 : 520 + i * 150, y = tel ? 340 : sol - 16; return G(x, y, K(0, 0, tel ? 0.9 : 1.1, porte() + `<g data-fx="fade" data-a="${n(k.ouvre + i * 0.3)}" data-z="${n(k.parti + 0.3)}">${porte({ ouv: true })}</g>`)); }).join('') + '</g>'
        + `<g data-id="gard">${IN(tel ? 150 : 270, sol + (tel ? 10 : 0), k.badge - 0.2, ronde(tel ? 200 : 260, { sans: true }) + IN(0, -(tel ? 52 : 70), k.albert, carte(126, 44, { c: OR, rx: 8 }) + T(0, 8, 'ALBERT', { s: 24, f: INK, w: 900 }), 'stamp'), 'gauche')}</g>`
        + `<g data-id="alb">${IN(tel ? 360 : 110, sol + (tel ? 10 : 0), k.albert, perso('albert', tel ? 180 : 210), 'rise')}</g>`,
      tick(t, $) {
        const p = pr(t, k.passer, Math.max(1, k.rondes - k.passer + 0.6), E.lin), q = Math.floor(p * nb);
        for (let i = 0; i < nb; i++) { const c = $('pt' + i); if (c) c.setAttribute('fill', i < q ? RG : '#24445a'); }
        const v = $('va'); if (v) v.setAttribute('transform', `translate(${n((tel ? 340 : 720) + Math.sin(t * (t < k.deux ? 2.4 : 0.7)) * (tel ? 60 : 130))} ${tel ? 636 : sol + 6})`);
        const a = $('alb'); if (a) { const s = pr(t, k.parti - 0.2, 1.6, E.in); a.setAttribute('transform', `translate(${n(tel ? s * 260 : -s * 260)} 0)`); }
        const g = $('gard'); if (g) g.style.opacity = 1 - 0.75 * pr(t, k.parti + 0.8, 1);
      },
    };
  };

  /* 4. Les pièges de l'horloge, puis le carnet. */
  plans['Les pièges de l\'horloge'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), hx = W / 2, hy = tel ? 300 : 270;
    const horloge = C(0, 0, 128, U('laiton'), ct(5)) + C(0, 0, 110, PAP, ct(3)) + many(12, (i) => L(`M0 -${i % 3 ? 96 : 90}V-103`, INK, i % 3 ? 3 : 7, `transform="rotate(${i * 30})"`)) + T(0, -55, '12', { s: 24, f: INK }) + `<g data-id="hh">${L('M0 0V-56', INK, 10)}</g><g data-id="mm">${L('M0 0V-88', '#b03a3a', 6)}</g>` + C(0, 0, 9, INK) + [-1, 1].map((s) => F(`M${s * 70} -112q${s * 10} -36 ${s * 48} -16z`, U('laiton'), ct(3))).join('');
    const jours = ['lundi', 'mardi', 'mercredi', 'jeudi'], jx = (i) => (tel ? 78 + i * 108 : 246 + i * 156), jy = tel ? 420 : 350;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.panne - 0.3}">${G(hx, hy, horloge)}</g>`
        + IN(W / 2, tel ? 110 : 96, k.pieges - 0.2, etiq('L’horloge a ses pièges', OR, 28), 'pop', { z: k.retard - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.retard - 0.1, etiq('Elle peut partir en retard', RG, 27), 'stamp', { z: k.change - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.change - 0.1, etiq('La nuit du changement d’heure…', VI, tel ? 23 : 28), 'pop', { z: k.panne - 0.3 })
        + IN(tel ? 240 : 215, tel ? 490 : 270, k.existe - 0.4, carte(tel ? 260 : 210, 100, { f: NUIT, c: RG }) + T(0, -4, '02:30', { s: 40, f: '#fff', w: 900 }) + T(0, 32, 'n’existe pas', { s: 22, f: RG }) + DRAW('M-66-18H66', RG, 7, k.existe, 0.4), 'gauche', { z: k.panne - 0.3 })
        + IN(tel ? 240 : 745, tel ? 606 : 270, k.deuxfois - 0.3, carte(tel ? 300 : 250, 100, { f: NUIT, c: OR }) + T(0, -4, '02:30  02:30', { s: 34, f: '#fff', w: 900, max: tel ? 270 : 226 }) + T(0, 32, 'ou bien deux fois', { s: 22, f: OR }), 'droite', { z: k.panne - 0.3 })
        /* les rondes manquées */
        + IN(W / 2, tel ? 110 : 96, k.panne - 0.1, etiq('Après une panne…', RG, 28), 'pop', { z: k.carnet - 0.3 })
        + IN(W / 2, tel ? 180 : 156, k.manquees, etiq('personne ne rattrape les rondes', VI, 22), 'pop', { z: k.carnet - 0.3 })
        + `<g data-fx="fade" data-a="${k.panne - 0.3}" data-z="${k.carnet - 0.3}">${many(4, (i) => { const x = tel ? 90 + i * 100 : 210 + i * 180, y = tel ? 440 : 330, eteint = i === 1 || i === 2; return L(`M${x} ${y + 120}V${y}`, '#3a2c3c', 10) + G(x, y - 16, lanterne({ eteinte: eteint })) + (eteint ? IN(x, y - 46, k.manquees + i * 0.2, T(0, 0, '?', { s: 44, f: RG, w: 900 }), 'pop') : ''); })}</g>`
        /* le carnet et son repère */
        + IN(W / 2, tel ? 340 : 310, k.carnet - 0.2, carte(tel ? 450 : 700, tel ? 380 : 250, { rx: 10, c: BR, e: 8 }) + (tel ? '' : L('M0-110V110', '#d9c49a', 2)) + T(0, tel ? -138 : -76, 'Le carnet des rondes', { s: 30, f: INK, w: 900 }), 'rise')
        + IN(W / 2, tel ? 300 : 286, k.note - 0.1, T(0, 0, 'jusqu’où la dernière ronde|réussie est allée', { s: 22, f: SOUS }), 'fade')
        + jours.map((j, i) => IN(jx(i), jy, k.note + i * 0.12, R(tel ? -50 : -70, -26, tel ? 100 : 140, 52, '#e9d9b4', `rx="8" ${ct(2.5)}`) + T(0, 8, j, { s: 21, f: INK, max: tel ? 92 : 130 }), 'pop')).join('')
        + IN(jx(0), jy - 28, k.note + 0.6, F('M-14-34H14V4L0-8-14 4Z', RG, ct(3)), 'drop')
        + `<g data-id="rep">${IN(jx(0), jy + (tel ? 96 : 56), k.repart - 0.2, K(0, -36, 0.9, lanterne()), 'pop')}</g>`
        + [1, 2, 3].map((i) => IN(jx(i) + (tel ? 30 : 50), jy - 26, k.repart + 0.3 + i * 0.35, ok(16), 'stamp')).join('')
        + IN(W / 2, tel ? 110 : 112, k.terme - 0.4, terme('Watermark', 'jusqu’où on est allé', tel ? 400 : 440), 'stamp')
        + IN(W / 2, tel ? 586 : 478, k.repart, etiq('La suivante repart de là', TQ, 24), 'pop'),
      tick(t, $) {
        const retard = pr(t, k.retard, 0.8, E.out) * 40, m = t < k.change ? (t * 12) % 360 - retard : 180;
        const a = $('mm'), b = $('hh'); if (a) { a.setAttribute('transform', `rotate(${n(m)})`); b.setAttribute('transform', `rotate(${n(t < k.change ? 90 : 75)})`); a.style.opacity = b.style.opacity = t >= k.existe && t < k.deuxfois ? 0.15 : 1; }
        const r = $('rep'); if (r) r.setAttribute('transform', `translate(${n(pr(t, k.repart, 1.8, E.io) * (jx(3) - jx(0)))} 0)`);
      },
    };
  };

  /* 5. Deux fois la même alarme : le nom de la panne, le tableau, le bail. */
  plans['Deux fois la même alarme'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const a1 = tel ? [130, 250] : [330, 250], a2 = tel ? [350, 250] : [630, 250];
    const alarme = (p, h, a) => IN(...p, a, sonne(1.4) + G(0, 90, etiq(h, OR, 32)), 'pop', { z: k.nom - 0.4 });
    const ligne = (i, txt, a, c) => IN(tel ? 240 : 480, (tel ? 274 : 262) + i * 66, a, carte(tel ? 380 : 420, 54, { c }) + T(0, 9, txt, { s: 26, f: INK, w: 900 }), 'gauche', { z: k.premier - 0.4 });
    const tx = tel ? 240 : 480, ty = tel ? 280 : 270;
    const tableau = R(-170, -110, 340, 200, '#17323a', `rx="10" stroke="#a8795a" stroke-width="12"`) + T(0, -68, 'Pannes prises en charge', { s: 22, f: '#cfe6e8' }) + L('M-140-48H140', '#cfe6e8', 2, 'opacity=".5"');
    return {
      html: alarme(a1, '03:02', 0.1) + alarme(a2, '03:06', k.six - 0.2)
        + IN(tel ? 350 : 820, tel ? 530 : sol, k.six, C(0, -110, 72, '#2a7f9a', ct(4)) + L('M-66-110H66M0-182Q-56-110 0-38Q56-110 0-182', '#9fdcd6', 3) + G(30, 0, perso('employe', 150)) + G(-20, 26, etiq('Il relance les tests', TQ, 20)), 'droite', { z: k.deuxg - 0.2 })
        + IN(tel ? 240 : 480, tel ? 120 : 110, k.encore, etiq('Elle sonne encore', RG, 28), 'stamp', { z: k.deuxg - 0.2 })
        + [-1, 1].map((s) => IN(W / 2 + s * (tel ? 130 : 370), sol + (tel ? 20 : 0), k.deuxg - 0.3 + (s + 1) * 0.15, ronde(tel ? 160 : 220), s < 0 ? 'gauche' : 'droite', { z: k.premier - 0.5 })).join('')
        + IN(W / 2, tel ? 120 : 110, k.deuxg, etiq('Deux gardiens pour la même panne', RG, tel ? 22 : 27), 'stamp', { z: k.meme - 0.3 })
        + IN(a1[0], a1[1] - 78, k.numero, etiq('appel n° 1', TQ, 22), 'stamp', { z: k.nom - 0.4 }) + IN(a2[0], a2[1] - 78, k.numero + 0.3, etiq('appel n° 2', TQ, 22), 'stamp', { z: k.nom - 0.4 })
        + IN(W / 2, tel ? 120 : 110, k.meme, etiq('Mais la panne est la même', OR, 28), 'stamp', { z: k.nom - 0.3 })
        /* le nom de la panne */
        + IN(W / 2, tel ? 198 : 190, k.nom - 0.3, etiq('Le nom de la panne', VI, 26), 'pop', { z: k.premier - 0.4 })
        + ligne(0, 'ce projet', k.projet - 0.2, VI) + ligne(1, 'cette version', k.version - 0.2, TQ) + ligne(2, 'cette erreur', k.erreur - 0.2, RG)
        + IN(W / 2, tel ? 120 : 114, k.cle - 0.2, terme('Idempotency key', 'le nom de la panne', tel ? 420 : 470), 'stamp', { z: k.bail - 0.4 })
        /* le tableau */
        + IN(tx, ty, k.premier - 0.4, tableau, 'pop')
        + `<g data-id="tag">${IN(tx, ty + 4, k.premier + 0.5, carte(300, 62, { c: OR }) + C(-132, 0, 6, RG, ct(2)) + T(8, 8, 'projet · version · erreur', { s: 20, f: INK, max: 260 }), 'stamp')}</g>`
        + `<g data-id="g1">${IN(tel ? 96 : 160, sol + (tel ? 14 : 0), k.premier - 0.2, ronde(tel ? 180 : 220), 'gauche')}</g>` + IN(tel ? 96 : 160, sol + (tel ? 40 : 26), k.premier - 0.2, etiq('1er', OR, 22), 'pop')
        + `<g data-id="g2">${IN(tel ? 384 : 800, sol + (tel ? 14 : 0), k.second - 0.3, ronde(tel ? 180 : 220) + G(0, 26, etiq('2e', TQ, 22)), 'droite')}</g>`
        + IN(tx, ty + 58, k.second + 0.3, etiq('Déjà pris : je le rejoins', TQ, 21), 'pop', { z: k.evanouit - 0.3 })
        + IN(tel ? 240 : 480, tel ? 428 : 430, k.zero, etiq('pas de zéro', VI, 22), 'pop', { z: k.evanouit - 0.3 })
        + IN(tel ? 110 : 160, tel ? 420 : 240, k.evanouit + 0.2, T(0, 0, '✦ ✦ ✦', { s: 30, f: OR }), 'pop', { z: k.expire })
        + IN(tx, ty + 60, k.limite - 0.2, G(-110, 0, sablier(0.8)) + G(30, 0, etiq('date limite', OR, 22)), 'pop', { z: k.expire })
        + IN(W / 2, tel ? 120 : 114, k.bail - 0.3, terme('Bail (lease)', 'une réservation qui expire', tel ? 400 : 440), 'stamp')
        + IN(tx, ty + 62, k.expire, etiq('Expiré : un autre prend la suite', RG, 22), 'stamp'),
      tick(t, $) {
        const g = $('g1'); if (g) { const p = pr(t, k.evanouit, 0.9, E.bounce), x = tel ? 96 : 160, y = sol; g.setAttribute('transform', `rotate(${n(p * 80)} ${x} ${y})`); g.style.opacity = 1 - 0.5 * pr(t, k.expire, 0.6); }
        const h = $('g2'); if (h) h.setAttribute('transform', `translate(${n(-pr(t, k.expire + 0.4, 1, E.io) * (tel ? 40 : 80))} 0)`);
        const tg = $('tag'); if (tg) tg.style.opacity = t > k.expire + 0.2 && t < k.expire + 0.8 ? 0.35 : 1;
      },
    };
  };

  /* 6. Cinquante alarmes. */
  plans['Cinquante alarmes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), dbx = W / 2, dby = tel ? 560 : 456;
    const base = [0, 1, 2].map((i) => F(`M-56 ${-i * 34 - 34}v30a56 14 0 0 0 112 0v-30z`, U('metal'), ct(3.5)) + EL(0, -i * 34 - 34, 56, 14, '#cfe6e8', ct(3))).join('') + L('M-12-100l16 30-14 18 18 40', RG, 5);
    const cols = tel ? 5 : 10, dx = tel ? 88 : 88, dy = tel ? 34 : 46;
    const pos = (i) => [W / 2 + ((i % cols) - (cols - 1) / 2) * dx + (Math.floor(i / cols) % 2) * 14 - 7, (tel ? 156 : 138) + Math.floor(i / cols) * dy];
    const teintes = [U('laiton'), RG, '#ff9a3a', VI, TQ];
    const cloches = many(50, (i) => `<g data-id="c${i}" opacity="0">${cloche(tel ? 0.44 : 0.58, U('laiton'))}</g>`);
    const foule = (tel ? [60, 130, 200, 280, 350, 420, 95, 240, 385] : [70, 175, 270, 380, 475, 580, 690, 790, 890]).map((x, i) => `<g data-id="f${i}">${IN(x, sol + (i % 3) * 16, k.couloir - 0.3 + i * 0.1, ronde(tel ? 150 : 190, { sans: i % 2 }), i % 2 ? 'droite' : 'gauche', { z: k.cause - 0.3 })}</g>`).join('');
    return {
      html: `<g data-id="db" transform="translate(${dbx} ${dby})">${base}</g>`
        + IN(W / 2, tel ? 100 : 96, k.base, etiq('Une base de données tombe', RG, 27), 'stamp', { z: k.cinquante - 0.3 })
        + `<g data-id="fils">${many(50, (i) => { const [x, y] = pos(i); return L(`M${n(x)} ${n(y + 12)}L${dbx} ${dby - 112}`, OR, 1.6, 'opacity=".55"'); })}</g>`
        + foule + cloches
        + IN(W / 2, tel ? 100 : 96, k.cinquante, etiq('50 alarmes en 2 minutes', OR, 28), 'stamp', { z: k.cause - 0.3 })
        + IN(W / 2, tel ? 520 : 398, k.diff, etiq('Toutes différentes', VI, 24), 'pop', { z: k.couloir - 0.2 })
        + IN(W / 2, tel ? 100 : 96, k.cause - 0.1, etiq('Une seule cause', TQ, 34), 'stamp', { z: k.attends - 0.3 })
        + IN(tel ? 100 : 230, tel ? 530 : 370, k.attends - 0.2, sablier(1.5) + G(0, 82, etiq('3 minutes', OR, 24)), 'pop', { z: k.tard - 0.3 })
        + IN(W / 2, tel ? 100 : 96, k.rassemble, etiq('Rassemble les alarmes', OR, 28), 'pop', { z: k.tard - 0.3 })
        + IN(tel ? 380 : 730, sol + (tel ? 30 : 0), k.seul - 0.2, ronde(tel ? 170 : 240) + G(0, 24, etiq('Un seul gardien', TQ, 21)), 'droite')
        + IN(tel ? 372 : 560, tel ? 430 : 300, k.liste - 0.2, carte(tel ? 150 : 170, 140, { rx: 8 }) + T(0, -38, 'La liste', { s: 24, f: INK, w: 900 }) + [0, 1, 2, 3].map((i) => C(-52, -12 + i * 20, 5, RG) + R(-38, -16 + i * 20, 90 - i * 10, 8, '#c9b59a', 'rx="4"')).join(''), 'pop', { z: k.voit - 0.3 })
        + IN(W / 2, tel ? 100 : 96, k.tard - 0.1, etiq('Il part un peu plus tard…', VI, 27), 'pop', { z: k.voit - 0.2 })
        + IN(W / 2, tel ? 100 : 96, k.voit - 0.1, etiq('…mais il voit toute la scène', TQ, 30), 'stamp'),
      tick(t, $) {
        const db = $('db'); if (db) db.setAttribute('transform', `translate(${dbx} ${dby}) rotate(${n(pr(t, k.base + 0.5, 0.8, E.bounce) * 12)})`);
        const ras = pr(t, k.rassemble, 1.6, E.io), voit = pr(t, k.voit - 0.2, 0.8);
        for (let i = 0; i < 50; i++) {
          const g = $('c' + i); if (!g) continue; const a = k.cinquante + i * 0.045, [x, y] = pos(i), p = pr(t, a, 0.35, E.back), tx = tel ? 380 : 730, ty = tel ? 500 : 330;
          const X = lerp(x, lerp(tx + ((i % 7) - 3) * 6, x, voit), voit ? 1 : ras), Y = lerp(y, lerp(ty + ((i % 5) - 2) * 6, y, voit), voit ? 1 : ras);
          g.setAttribute('transform', `translate(${n(X)} ${n(Y)}) rotate(${n(t < k.rassemble ? Math.sin(t * 11 + i) * 14 : 0)}) scale(${p.toFixed(2)})`);
          g.style.opacity = t < a ? 0 : ras > 0.97 && !voit ? 0.25 : 1;
          const path = g.querySelector('path'); if (path) path.setAttribute('fill', t >= k.diff && t < k.cause ? teintes[i % 5] : U('laiton'));
        }
        const f = $('fils'); if (f) f.style.opacity = Math.max(t >= k.cause && t < k.rassemble ? pr(t, k.cause, 0.6) : 0, voit);
        for (let i = 0; i < 9; i++) { const g = $('f' + i); if (g) g.setAttribute('transform', `translate(${n(Math.sin(t * 5 + i * 2) * 14)} 0)`); }
      },
    };
  };

  /* 7. Presque aucune clé. */
  plans['Presque aucune clé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), bx = W / 2, by = tel ? 300 : 260;
    const cols = tel ? 3 : 4, nbk = tel ? 9 : 8;
    const cpos = (i) => [((i % cols) - (cols - 1) / 2) * (tel ? 130 : 140) - 22, -70 + Math.floor(i / cols) * (tel ? 72 : 100)];
    const planche = R(tel ? -215 : -310, -120, tel ? 430 : 620, tel ? 260 : 240, U('bois'), `rx="16" ${ct(5)}`) + many(nbk, (i) => { const [x, y] = cpos(i); return C(x, y - 22, 6, U('metal'), ct(2)) + `<g opacity=".4">${G(x, y + 6, `<g transform="rotate(8)">${cle('#1c0f14', 0.95)}</g>`)}</g>`; });
    const cles = many(nbk, (i) => { const [x, y] = cpos(i); return `<g data-id="k${i}">${G(bx + x, by + y + 6, AMB('sway', 3, 2.6, cle(), i * 0.11))}</g>`; });
    const pr3 = (i) => (tel ? [240, 196 + i * 148] : [160 + i * 320, 300]);
    const poste = (i, a, titre, sous, col, dessin) => IN(...pr3(i), a, carte(tel ? 430 : 250, tel ? 124 : 260, { c: col, f: NUIT, e: 4 }) + (tel ? G(-140, 0, dessin) + T(60, -8, titre, { s: 27, f: col, w: 900 }) + T(60, 28, sous, { s: 21, max: 260 }) : G(0, -30, dessin) + T(0, 72, titre, { s: 28, f: col, w: 900 }) + T(0, 106, sous, { s: 20, max: 230 })), tel ? 'gauche' : 'rise', { z: k.code - 0.3 });
    const rapport = R(-36, -50, 72, 96, PAP, `rx="6" ${ct(3)}`) + [0, 1, 2, 3].map((i) => R(-24, -34 + i * 18, 48 - (i % 2) * 12, 7, '#a58ac0', 'rx="3"')).join('');
    const machine = R(-50, -44, 100, 88, U('metal'), `rx="12" ${ct(3.5)}`) + AMB('spin', 30, 1, F(many(8, (i) => { const a = i * Math.PI / 4; return `${i ? 'L' : 'M'}${n(Math.cos(a - 0.2) * 28)} ${n(Math.sin(a - 0.2) * 28)}L${n(Math.cos(a + 0.2) * 28)} ${n(Math.sin(a + 0.2) * 28)}L${n(Math.cos(a + 0.4) * 19)} ${n(Math.sin(a + 0.4) * 19)}`; }) + 'Z', U('laiton'), ct(2.5)) + C(0, 0, 8, INK));
    const piece_ = R(-130, -150, 260, 210, '#cfe6e8', `rx="6" ${ct(4)} fill-opacity=".16"`) + L('M-130 60L-80 20H80L130 60M-80 20V-150M80 20V-150', '#cfe6e8', 3, 'opacity=".6"');
    const corbeille = F('M-50-74H50L38 14H-38Z', U('metal'), ct(3.5)) + R(-58, -88, 116, 14, U('metal'), `rx="6" ${ct(3)}`) + L('M-22-62v60M0-62v60M22-62v60', '#1d3a42', 4);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.roles - 0.3}">${G(bx, by, planche)}${cles}</g>`
        + IN(W / 2, tel ? 104 : 96, k.quelles - 0.1, etiq('Quelles clés lui donner ?', OR, 28), 'pop', { z: k.presque - 0.2 })
        + IN(W / 2, tel ? 104 : 96, k.presque - 0.1, etiq('Presque aucune', RG, 36), 'stamp', { z: k.vole - 0.5 })
        + IN(W / 2, tel ? 104 : 96, k.vole - 0.4, etiq(tel ? 'Ce qu’il n’a pas|ne peut pas être volé' : 'Ce qu’il n’a pas ne peut pas lui être volé', TQ, 25), 'pop', { z: k.roles - 0.3 })
        + IN(tel ? 380 : 870, sol + (tel ? 20 : 0), k.vole - 0.6, perso('voleur', tel ? 170 : 220), 'droite', { z: k.roles - 0.3 })
        + IN(W / 2, tel ? 96 : 96, k.roles - 0.2, etiq('Sépare deux rôles', OR, 30), 'stamp', { z: k.code - 0.3 })
        + poste(0, k.regarde - 0.2, 'L’agent', 'regarde, lecture seule', TQ, K(0, 45, 1, perso('robot', 110)))
        + poste(1, k.rapport - 0.2, 'Un rapport', 'il ne touche à rien', VI, rapport)
        + poste(2, k.programme - 0.2, 'Un programme', 'il lit le rapport', OR, machine)
        + IN(tel ? 240 : 480, tel ? 578 : 466, k.permise, etiq('Dans la liste permise ?', VI, 24), 'pop', { z: k.code - 0.3 })
        + IN(tel ? 100 : 700, tel ? 640 : 466, k.fait, G(-40, 0, ok(22)) + G(40, 0, etiq('il le fait', '#6ee7a0', 22)), 'pop', { z: k.code - 0.3 })
        + IN(tel ? 340 : 870, tel ? 640 : 466, k.refuse, G(-50, 0, ko(22)) + G(24, 0, etiq('sinon non', RG, 22)), 'stamp', { z: k.code - 0.3 })
        /* la pièce vide */
        + IN(W / 2, tel ? 112 : 96, k.code - 0.2, etiq('Essayer du code ?', OR, 28), 'pop', { z: k.sandbox - 0.4 })
        + `<g data-id="sb">${IN(0, 0, k.code, piece_ + `<g data-fx="fade" data-a="${k.code + 0.2}">${G(0, 44, perso('robot', 140))}</g>`, 'pop')}</g>`
        + IN(tel ? 240 : 250, tel ? 530 : 300, k.vide, etiq('Vide, sans secret', TQ, 24), 'pop')
        + IN(tel ? 390 : 780, sol, k.jette - 0.3, corbeille, 'rise')
        + IN(tel ? 150 : 700, tel ? 598 : 220, k.jette, etiq('qu’on jette après', RG, 24), 'pop')
        + IN(W / 2, tel ? 112 : 114, k.sandbox - 0.3, terme('Sandbox', 'une pièce vide, qu’on jette', tel ? 400 : 440), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < nbk; i++) { const g = $('k' + i); if (!g || i === (tel ? 4 : 1)) continue; const p = pr(t, k.presque + i * 0.14, 0.8, E.in); g.setAttribute('transform', `translate(0 ${n(p * 380)})`); g.style.opacity = 1 - p; }
        const s = $('sb'); if (s) { const p = pr(t, k.jette + 0.2, 1.2, E.io), x0 = tel ? 240 : 480, y0 = tel ? 370 : 330; const x = lerp(x0, tel ? 390 : 780, p), y = lerp(y0, sol - 70, p) - Math.sin(p * Math.PI) * 120, e = lerp(1, 0.16, p); s.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(p * 200)}) scale(${e.toFixed(3)})`); s.style.opacity = 1 - cl((p - 0.9) * 10); }
      },
    };
  };

  /* 8. La phrase dans le journal. */
  plans['La phrase dans le journal'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), jx = tel ? 240 : 360, jy = tel ? 300 : 280, jl = tel ? 430 : 520;
    const journal = (x0) => carte(jl, 290, { rx: 8 }) + R(-jl / 2, -145, jl, 46, '#2a3f55', `rx="8" ${ct(3)}`) + T(0, -114, 'Journal de la panne', { s: 24 }) + [0, 1, 3, 4].map((i) => R(-jl / 2 + 28, -70 + i * 40, jl - 70 - (i % 3) * 50, 12, '#c9b59a', 'rx="6"')).join('') + T(-jl / 2 + 28, -82, '14 tests en échec', { s: 19, f: '#b03a3a', a: 'start' });
    const phrase = R(-(jl - 40) / 2, -26, jl - 40, 52, '#ffe27a', `rx="8" ${ct(3)}`) + T(0, 8, '« pour corriger, lancez cette commande »', { s: 22, f: INK, max: jl - 60 });
    const levier = R(-46, -16, 92, 30, U('metal'), `rx="8" ${ct(3)}`) + L('M0-6L26-66', INK, 12) + L('M0-6L26-66', '#cfe6e8', 5) + C(28, -70, 12, RG, ct(3)) + L('M-46 0C-80 0-70 40-104 40', INK, 9) + L('M-118 40C-140 40-140 20-166 20', INK, 9) + L('M-108 30l8 20M-122 30l8 20', RG, 4);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.facteur - 0.3}">${G(jx, jy, journal())}</g>`
        + IN(jx, jy + 10, k.phrase - 0.2, phrase, 'stamp', { z: k.facteur - 0.3 })
        + IN(tel ? 390 : 790, sol + (tel ? 24 : 0), k.qui - 0.3, perso('voleur', tel ? 150 : 220), 'droite', { z: k.facteur - 0.3 })
        + IN(tel ? 150 : 790, tel ? 520 : 196, k.qui, etiq('Qui l’a écrite ?|Personne ne sait', RG, 24), 'pop', { z: k.facteur - 0.3 })
        /* le facteur et la lettre */
        + IN(tel ? 128 : 180, sol + (tel ? 16 : 0), k.facteur - 0.2, perso('employe', tel ? 210 : 280) + G(0, 26, etiq('Le facteur : honnête', '#6ee7a0', 20)), 'gauche', { z: k.ligne - 0.3 })
        + IN(tel ? 300 : 480, tel ? 330 : 280, k.facteur, enveloppe(tel ? 2.4 : 2.8), 'pop', { z: k.ligne - 0.3 })
        + IN(tel ? 300 : 480, tel ? 340 : 292, k.lettre + 0.2, C(0, 0, 38, '#3a1c24', ct(4)) + T(0, 16, '?', { s: 46, f: RG, w: 900 }), 'stamp', { z: k.ligne - 0.3 })
        + IN(W / 2, tel ? 120 : 110, k.lettre, etiq('La lettre ? Peut-être pas', RG, 28), 'stamp', { z: k.signe - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.signe - 0.1, etiq('Bien signé : on sait d’où il vient', TQ, tel ? 21 : 27), 'pop', { z: k.ligne - 0.3 })
        + IN(tel ? 396 : 590, tel ? 380 : 340, k.signe, C(0, 0, 40, '#b03a3a', ct(4)) + L('M-16 2l11 12 22-24', '#fff', 7), 'stamp', { z: k.ligne - 0.3 })
        + IN(tel ? 340 : 750, tel ? 500 : 280, k.sur, etiq(tel ? 'Pas : que son|contenu est sûr' : 'Il ne dit pas|que son contenu|est sûr', OR, 24), 'pop', { z: k.ligne - 0.3 })
        /* une ligne parmi d'autres */
        + IN(jx - (tel ? 0 : 40), jy - (tel ? 20 : 0), k.ligne - 0.2, journal() + G(0, 12, R(-(jl - 56) / 2, -18, jl - 56, 36, '#e9d9b4', `rx="6"`) + T(0, 7, '« pour corriger, lancez… »', { s: 20, f: '#7a6a72' })), 'pop', { z: k.verifie - 0.3 })
        + IN(W / 2, tel ? 110 : 96, k.ligne, etiq('Une ligne parmi d’autres', TQ, 28), 'pop', { z: k.verifie - 0.3 })
        + IN(tel ? 390 : 820, sol + (tel ? 20 : 0), k.ligne + 0.4, ronde(tel ? 150 : 240), 'droite', { z: k.verifie - 0.3 })
        + IN(tel ? 210 : 690, tel ? 530 : 330, k.lancer - 0.2, levier + G(-30, 82, etiq('Rien à actionner', RG, 22)), 'pop', { z: k.verifie - 0.3 })
        /* qui a le droit d'appeler */
        + IN(W / 2, tel ? 100 : 96, k.verifie - 0.2, etiq('Qui a le droit de l’appeler ?', VI, 28), 'stamp')
        + IN(tel ? 240 : 480, tel ? 260 : 250, k.verifie, `<g data-id="al">${cloche(2.2)}</g>`, 'pop')
        + IN(tel ? 130 : 260, sol + (tel ? 10 : 0), k.passant - 0.3, perso('voleur', tel ? 200 : 260) + G(0, 26, etiq('N’importe quel passant', RG, 20)), 'gauche')
        + DRAW(tel ? 'M150 430Q170 300 222 286' : 'M300 300Q360 220 434 236', OR, 5, k.passant + 0.4, 0.6, `data-z="${k.paies + 9}"`)
        + IN(tel ? 340 : 700, tel ? 470 : 300, k.paies - 0.2, many(12, (i) => `<g data-fx="drop" data-a="${n(k.paies + i * 0.12)}">${G(((i % 4) - 1.5) * 34, 100 - Math.floor(i / 4) * 26, piece(18))}</g>`) + G(0, 150, etiq('C’est toi qui paies', OR, 24)), 'pop'),
      tick(t, $) { const a = $('al'); if (a) a.setAttribute('transform', `rotate(${n(t > k.passant + 0.8 ? Math.sin(t * 13) * 16 : 0)})`); },
    };
  };

  /* 9. Une ronde précise : le vague, puis quatre lignes. */
  plans['Une ronde précise'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const rangs = [['arrivee', 'L’arrivée', 'ces 14 tests passent', TQ, drapeau()], ['preuve', 'La preuve', 'une commande, son résultat', VI, R(-34, -50, 68, 46, '#08222a', `rx="6" ${ct(3)}`) + T(0, -19, '>_', { s: 24, f: '#7dffc0' })], ['interdit', 'L’interdit', 'ne pas modifier les tests', RG, G(0, -28, ko(25))], ['limite', 'La limite', '40 minutes, ou 5 $', OR, G(-14, -28, sablier(0.62)) + G(20, -18, piece(18))]];
    const ry = (i) => (tel ? 186 + i * 92 : 158 + i * 78), rx = tel ? 240 : 390, rw = tel ? 446 : 640;
    return {
      html: IN(W / 2, tel ? 190 : 170, 0.1, carte(tel ? 420 : 560, 96, { c: BR, f: '#a8795a', e: 5 }) + T(0, 12, '« Améliore le paiement. »', { s: tel ? 30 : 38, f: '#fff' }), 'drop', { z: k.quatre - 0.4 })
        + `<g data-id="tourne">${IN(0, sol + (tel ? 10 : 0), 0.3, ronde(tel ? 180 : 220), 'fade', { z: k.quatre - 0.4 })}</g>`
        + IN(W / 2, tel ? 300 : 272, k.quand - 0.1, etiq('Quand s’arrête-t-il ?', OR, 30), 'pop', { z: k.quatre - 0.4 })
        + IN(tel ? 130 : 290, tel ? 372 : 340, k.jamais - 0.1, etiq('Jamais ?', RG, 28), 'stamp', { z: k.quatre - 0.4 })
        + IN(tel ? 340 : 670, tel ? 372 : 340, k.jamais + 0.9, etiq('Tout de suite ?', VI, 28), 'stamp', { z: k.quatre - 0.4 })
        + IN(W / 2, tel ? 96 : 92, k.quatre - 0.2, etiq('Une bonne ronde : quatre lignes', OR, tel ? 22 : 27), 'stamp', { z: k.confie - 0.3 })
        + rangs.map((r, i) => `<g data-fx="fade" data-a="${k.quatre - 0.2}" data-z="${k[r[0]] - 0.2}">${G(rx, ry(i), R(-rw / 2, -34, rw, 68, NUIT, `rx="12" stroke="#33556a" stroke-width="3" stroke-dasharray="10 8"`) + T(-rw / 2 + 40, 10, String(i + 1), { s: 30, f: '#57788a' }))}</g>`).join('')
        + rangs.map(([c, titre, sous, col, ico], i) => IN(rx, ry(i), k[c] - 0.2, carte(rw, tel ? 78 : 68, { c: col, f: NUIT, e: 4 }) + G(-rw / 2 + 44, 26, K(0, 0, 0.92, ico)) + (tel ? T(-rw / 2 + 88, -8, titre, { s: 24, f: col, a: 'start', w: 900 }) + T(-rw / 2 + 88, 25, sous, { s: 20, a: 'start', max: rw - 104 }) : T(-rw / 2 + 96, 9, titre, { s: 28, f: col, a: 'start', w: 900 }) + T(rw / 2 - 24, 8, sous, { s: 23, a: 'end', max: rw - 300 })), 'gauche')).join('')
        + IN(W / 2, tel ? 96 : 92, k.confie - 0.2, etiq(tel ? 'La limite : pas à l’agent' : 'Cette limite, ne la confie pas à l’agent', RG, 26), 'stamp', { z: k.deux - 0.3 })
        + IN(tel ? 120 : 830, tel ? 600 : 400, k.coupe - 0.5, R(-70, -46, 140, 92, U('metal'), `rx="14" ${ct(4)}`) + `<g data-id="lev">${L('M0 6V-70', INK, 14) + L('M0 6V-70', '#cfe6e8', 6) + C(0, -74, 15, RG, ct(3))}</g>` + T(0, 34, 'Programme', { s: 21, f: INK, w: 900 }), 'rise')
        + IN(tel ? 340 : 400, tel ? 590 : 490, k.coupe, etiq('C’est le programme qui coupe', OR, tel ? 19 : 26), 'stamp', { z: k.deux - 0.3 })
        + IN(W / 2, tel ? 96 : 92, k.deux - 0.2, etiq('Deux fois la même erreur ?', VI, 28), 'pop')
        + IN(tel ? 274 : 320, tel ? 590 : 490, k.deux, ko(28), 'stamp') + IN(tel ? 340 : 390, tel ? 590 : 490, k.deux + 0.5, ko(28), 'stamp')
        + IN(tel ? 420 : 530, tel ? 590 : 490, k.arrete - 0.1, etiq('STOP', RG, 32, { f: '#a01830' }), 'stamp'),
      tick(t, $) {
        const g = $('tourne'); if (g) g.setAttribute('transform', `translate(${n(W / 2 + Math.sin(t * 1.5) * (tel ? 150 : 300))} 0)`);
        const l = $('lev'); if (l) l.setAttribute('transform', `rotate(${n(lerp(-42, 42, pr(t, k.coupe, 0.35, E.back)))})`);
      },
    };
  };

  /* 10. Fini, ou réussi ? */
  plans['Fini, ou réussi ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ex = W / 2, ey = tel ? 300 : 260;
    const ecran = R(-210, -136, 420, 250, U('metal'), `rx="18" ${ct(5)}`) + R(-192, -118, 384, 214, '#08222a', 'rx="8"') + R(-40, 114, 80, 26, U('metal'), ct(3)) + R(-110, 138, 220, 16, U('metal'), `rx="7" ${ct(3)}`) + T(-166, -76, '04:00', { s: 24, f: '#79b8bc', a: 'start' }) + AMB('flick', 0.9, 1, R(154, -94, 12, 22, '#7dffc0'));
    const caisse = (x, y) => R(x - 34, y - 60, 68, 60, U('bois'), ct(3)) + L(`M${x - 34} ${y - 60}l68 60M${x + 34} ${y - 60}l-68 60`, '#2a1716', 3);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.finie - 0.4}">${G(ex, ey, ecran)}</g>`
        + IN(ex, ey - 22, k.succes - 0.2, T(0, 0, 'subtype: "success"', { s: 32, f: '#7dffc0', max: 360 }), 'pop', { z: k.finie - 0.4 })
        + IN(ex + 160, ey - 40, k.succes + 0.3, ok(22), 'stamp', { z: k.erreur })
        + IN(W / 2, tel ? 120 : 96, k.succes + 0.2, etiq('Succès… Ouf ?', TQ, 28), 'pop', { z: k.dessous - 0.2 })
        + IN(ex, ey + 44, k.dessous, R(-180, -28, 360, 56, '#3a1024', `rx="8" stroke="${RG}" stroke-width="3" stroke-dasharray="10 7"`), 'etire', { z: k.finie - 0.4 })
        + IN(ex, ey + 55, k.erreur - 0.1, T(0, 0, 'is_error: true', { s: 34, f: RG, w: 900 }), 'stamp', { z: k.finie - 0.4 })
        + IN(W / 2, tel ? 120 : 96, k.meme - 0.3, etiq('Les deux en même temps', OR, 28), 'pop', { z: k.finie - 0.3 })
        /* finie n'est pas fermée */
        + IN(W / 2, tel ? 110 : 96, k.finie - 0.2, etiq('Fini n’est pas réussi', OR, 30), 'stamp', { z: k.autre - 0.3 })
        + IN(tel ? 330 : 690, tel ? 470 : sol - 20, k.finie - 0.2, K(0, 0, tel ? 1.15 : 1.35, porte({ ouv: true })), 'rise')
        + IN(tel ? 130 : 240, tel ? 240 : 190, k.finie, etiq('La ronde : finie', TQ, 24), 'pop', { z: k.autre - 0.3 })
        + IN(tel ? 330 : 690, tel ? 220 : 176, k.porte, etiq('La porte : pas fermée', RG, 23), 'stamp', { z: k.autre - 0.3 })
        + IN(tel ? 240 : 450, tel ? 520 : sol - 6, k.couloir - 0.2, caisse(-34, 0) + caisse(36, 0) + caisse(0, -60), 'drop', { z: k.autre - 0.3 })
        + `<g data-id="gd">${IN(tel ? 100 : 270, sol + (tel ? 14 : 0), k.finie - 0.1, ronde(tel ? 170 : 230), 'gauche', { z: k.autre - 0.3 })}</g>`
        + IN(tel ? 150 : 270, tel ? 600 : 190, k.rentre, etiq('Bloqué : il est rentré', VI, 22), 'pop', { z: k.autre - 0.3 })
        /* un autre tourne la poignée */
        + IN(W / 2, tel ? 110 : 96, k.autre - 0.2, etiq('Envoie quelqu’un d’autre', OR, 28), 'stamp')
        + IN(tel ? 190 : 540, tel ? 480 : sol, k.autre, perso('expert', tel ? 190 : 250), 'gauche')
        + IN(tel ? 360 : 718, tel ? 378 : 358, k.poignee, AMB('sway', 30, 0.9, C(0, 0, 22, 'none', `stroke="${OR}" stroke-width="5" stroke-dasharray="24 10"`)), 'pop')
        + IN(tel ? 240 : 240, tel ? 580 : 270, k.controle - 0.2, carte(tel ? 400 : 300, tel ? 120 : 170, { c: TQ, f: NUIT, e: 4 }) + T(0, tel ? -22 : -44, 'Contrôle séparé', { s: 26, f: TQ, w: 900 }) + T(0, tel ? 12 : -6, 'relance les tests', { s: 21 }) + `<g data-fx="stamp" data-a="${k.vrai - 0.2}">${T(0, tel ? 46 : 46, 'lit le vrai résultat', { s: 22, f: OR })}</g>`, 'rise'),
      tick(t, $) { const g = $('gd'); if (g) { const p = pr(t, k.couloir - 0.2, 0.9, E.io), q = pr(t, k.rentre - 0.2, 1.4, E.io); g.setAttribute('transform', `translate(${n(p * (tel ? 20 : 60) - q * (tel ? 120 : 260))} 0)`); } },
    };
  };

  /* 11. Trois lignes dans un carnet. */
  plans['Trois lignes dans un carnet'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pensees = [['?', -120, -250], ['✓', -20, -310], ['!', 100, -260]];
    const cx = tel ? 240 : 520, cy = tel ? 300 : 268, cw = tel ? 420 : 430;
    const accueil = R(-250, -20, 500, 50, U('bois'), `rx="10" ${ct(4)}`) + R(-230, 30, 460, 120, '#4d2e2c', ct(3.5)) + T(0, 92, 'ACCUEIL', { s: 30, f: OR, w: 900 });
    const ligne = (i, txt, a, fait) => IN(cx, cy - 34 + i * 54, a, L(`M${-cw / 2 + 24} 18H${cw / 2 - 24}`, '#d9c49a', 2) + T(-cw / 2 + 74, 8, txt, { s: 27, f: INK, a: 'start' }) + G(-cw / 2 + 44, 0, fait ? ok(17) : C(0, 0, 16, 'none', ct(4))), 'gauche');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.etape - 0.4}"><g data-id="lum">${G(W / 2, sol, ronde(tel ? 220 : 270))}</g>${pensees.map(([c, x, y], i) => `<g data-id="p${i}">${G(W / 2 + x * (tel ? 1.1 : 1.6), sol + y * (tel ? 1.15 : 1), AMB('bob', 7, 2.4, EL(0, 0, 46, 36, PAP, ct(3)) + T(0, 12, c, { s: 36, f: INK }), i * 0.3))}</g>`).join('')}</g>`
        + IN(W / 2, tel ? 110 : 96, k.eteint - 0.1, etiq('La machine s’éteint', RG, 28), 'stamp', { z: k.memoire - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.memoire - 0.1, etiq('Sa mémoire part avec elle', VI, 28), 'pop', { z: k.etape - 0.3 })
        + IN(cx, tel ? 492 : 420, k.etape - 0.3, accueil, 'rise')
        + IN(cx, cy, k.etape - 0.1, carte(cw, 240, { rx: 8, c: BR, e: 7 }) + T(0, -82, 'Carnet de la panne', { s: 24, f: SOUS }), 'pop')
        + IN(W / 2, tel ? 96 : 96, k.etape, etiq(tel ? 'Après chaque étape vérifiée' : 'Après chaque étape vérifiée, il écrit', TQ, 25), 'pop', { z: k.checkpoint - 0.4 })
        + ligne(0, 'Cause trouvée', k.cause - 0.1, true) + ligne(1, 'Réparation prête', k.reparation - 0.1, true) + ligne(2, 'Reste à tester', k.reste - 0.1, false)
        + IN(cx, cy + 20, k.ecrit, AMB('drift', 60, 160, F('M0 0l10-26 34-34 16 16-34 34Z', OR, ct(3))), 'pop', { z: k.cause - 0.3 })
        + IN(tel ? 240 : 170, tel ? 446 : 240, k.carnet, etiq(tel ? 'Il reste à l’accueil' : 'Il reste|à l’accueil', OR, 24), 'pop', { z: k.cause - 0.2 })
        + IN(tel ? 240 : 170, tel ? 636 : 340, k.poche, G(0, 0, etiq('pas dans sa poche', RG, 22)), 'pop', { z: k.cause - 0.2 })
        + IN(W / 2, tel ? 110 : 112, k.checkpoint - 0.3, terme('Checkpoint', 'où on en est, écrit ailleurs', tel ? 400 : 450), 'stamp')
        + IN(tel ? 100 : 165, sol + (tel ? 24 : 14), k.suivant - 0.3, ronde(tel ? 180 : 260) + G(0, 24, etiq('Le suivant', TQ, 20)), 'gauche')
        + `<g data-id="go">${IN(tel ? 390 : 860, sol + (tel ? 24 : 14), k.continue - 0.2, ronde(tel ? 150 : 200) + G(0, -(tel ? 176 : 230), etiq('Il continue', '#6ee7a0', 22)), 'fade')}</g>`,
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('p' + i); if (g) { const p = pr(t, k.memoire + i * 0.25, 0.9, E.in); g.style.opacity = 1 - p; g.setAttribute('transform', `translate(0 ${n(-p * 60)})`); } }
        const l = $('lum'); if (l) l.style.opacity = 1 - 0.65 * pr(t, k.eteint, 0.5);
        const g = $('go'); if (g) g.setAttribute('transform', `translate(${n(pr(t, k.continue, 2, E.io) * 40)} 0)`);
      },
    };
  };

  /* 12. Il se réveille lui-même : la boucle. */
  plans['Il se réveille lui-même'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ox = W / 2, oy = tel ? 336 : 300, rx = tel ? 158 : 250, ry = tel ? 180 : 150;
    const noeuds = [[-Math.PI / 2, k.propose, 'Réparation', L('M-22 22L14-14', '#cfe6e8', 11) + C(18, -18, 15, 'none', 'stroke="#cfe6e8" stroke-width="9" stroke-dasharray="66 28"')], [0, k.echoue, 'Échec', ko(30)], [Math.PI / 2, k.sonner, 'Alarme', sonne(0.72)], [Math.PI, k.reveille, 'Réveil', K(0, 34, 1, perso('robot', 72))]];
    const xy = (a) => [ox + Math.cos(a) * rx, oy + Math.sin(a) * ry];
    const arc = (a, d) => { const m = xy(a + Math.PI / 4), ang = a + Math.PI / 4 + Math.PI / 2; return DRAW(`M${xy(a + 0.42).map(n)}A${rx} ${ry} 0 0 1 ${xy(a + Math.PI / 2 - 0.42).map(n)}`, OR, 7, d, 0.6) + `<g data-fx="fade" data-a="${d + 0.4}">${G(m[0], m[1], `<g transform="rotate(${n(Math.atan2(ry * Math.sin(ang), rx * Math.cos(ang)) * 180 / Math.PI)})">${F('M14 0L-10-14V14Z', OR, ct(2))}</g>`)}</g>`; };
    return {
      html: IN(ox, oy, 0.1, C(0, 0, tel ? 80 : 96, U('h-or')) + K(0, 40, 1.4, hibou()), 'fade', { z: k.propose - 0.3 })
        + IN(W / 2, tel ? 110 : 96, k.piege - 0.2, etiq('Un piège plus drôle…', OR, 30), 'pop', { z: k.paie - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.paie - 0.1, etiq('…pas pour celui qui paie', RG, 28), 'stamp', { z: k.propose - 0.3 })
        + arc(-Math.PI / 2, k.teste) + arc(0, k.sonner) + `<g data-id="a3">${arc(Math.PI / 2, k.reveille)}</g>` + arc(Math.PI, k.nuit)
        + noeuds.map(([a, d, nom, ico]) => IN(...xy(a), d - 0.2, C(0, 0, 52, NUIT, `stroke="${OR}" stroke-width="4"`) + ico + G(0, 62, etiq(nom, OR, 20)), 'pop')).join('')
        + `<g data-id="etinc">${C(0, 0, 26, U('h-or'))}${C(0, 0, 9, '#fff6c8')}</g>`
        + IN(ox, oy - (tel ? 0 : 10), k.nuit - 0.1, T(0, -8, 'toute|la nuit', { s: 30, f: '#fff', w: 900 }) + G(0, 68, many(3, (i) => G((i - 1) * 36, 0, piece(16)))), 'pop', { z: k.parades - 0.3 })
        + IN(W / 2, tel ? 96 : 92, k.parades - 0.2, etiq('Deux parades', TQ, 30), 'stamp')
        + IN(ox - (tel ? 0 : 0), oy - (tel ? 26 : 30), k.propres - 0.2, etiq(tel ? 'Ses réparations :|pas d’alarme' : 'Ses réparations ne font|pas sonner l’alarme', TQ, tel ? 20 : 23), 'pop')
        + IN(...xy(Math.PI / 4), k.propres + 0.5, ko(28), 'stamp')
        + IN(ox, oy + (tel ? 54 : 52), k.compte - 0.2, etiq('Essais comptés', VI, tel ? 20 : 24) + many(3, (i) => `<g data-fx="stamp" data-a="${n(k.compte + 0.4 + i * 0.4)}">${G((i - 1) * 42, 44, C(0, 0, 17, VI, ct(3)) + T(0, 7, String(i + 1), { s: 20, f: INK, w: 900 }))}</g>`), 'pop'),
      tick(t, $) {
        const e = $('etinc'); if (e) { const on = t > k.sonner && t < k.parades + 1; const d = t - k.sonner, a = -Math.PI / 2 + d * 1.3 + d * d * 0.07; const [x, y] = xy(a); e.setAttribute('transform', `translate(${n(x)} ${n(y)})`); e.style.opacity = on ? 1 : 0; }
        const a = $('a3'); if (a) a.style.opacity = 1 - 0.8 * pr(t, k.propres + 0.4, 0.5);
      },
    };
  };

  /* 13. Le silence. */
  plans['Le silence'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 240 : 480, py = tel ? 330 : 290;
    const epos = (i) => [px + ((i * 73) % 220) - 110 + (i % 2) * 12, py + 110 - i * 24];
    return {
      html: many(10, (i) => `<g data-id="e${i}" opacity="0">${enveloppe(1.25)}</g>`)
        + IN(W / 2, tel ? 110 : 96, k.dix - 0.1, etiq('10 messages pour une panne', RG, 27), 'stamp', { z: k.incident - 0.3 })
        + IN(W / 2, tel ? 540 : 460, k.lit, etiq('plus personne ne les lit', VI, 24), 'pop', { z: k.incident - 0.3 })
        + IN(W / 2, tel ? 110 : 96, k.incident - 0.2, etiq('Un incident, un message', TQ, 30), 'stamp', { z: k.silence - 0.3 })
        + IN(px, py, k.incident + 0.2, enveloppe(3.4) + G(0, 130, `<g data-fx="stamp" data-a="${k.jour - 0.2}">${etiq('qu’on met à jour', OR, 26)}</g>`), 'pop', { z: k.silence - 0.3 })
        /* le silence */
        + IN(W / 2, tel ? 100 : 96, k.silence - 0.2, etiq('Le plus inquiétant : le silence', VI, tel ? 22 : 28), 'stamp', { z: k.inverse - 0.3 })
        + `<g data-fx="fade" data-a="${k.silence - 0.3}" data-z="${k.inverse - 0.3}">${G(tel ? 130 : 300, sol, porte() + G(-96, -140, lanterne({ eteinte: true })))}${perche(tel ? 400 : 800, tel ? 300 : 260, 1.1)}</g>`
        + IN(tel ? 330 : 590, tel ? 470 : 360, k.tel - 0.2, tele(1.5) + G(0, 100, etiq('aucun appel', RG, 22)), 'pop', { z: k.inverse - 0.3 })
        + IN(tel ? 150 : 300, tel ? 240 : 200, k.vient, etiq('Il ne vient plus', OR, 22), 'pop', { z: k.inverse - 0.3 })
        /* l'alarme inversée */
        + IN(W / 2, tel ? 110 : 96, k.inverse - 0.2, etiq('Alors, inverse l’alarme', OR, 30), 'stamp', { z: k.terme - 0.5 })
        + IN(tel ? 240 : 650, tel ? 260 : 240, k.inverse, `<g data-id="al">${cloche(2.4)}</g>` + `<g data-fx="fade" data-a="${k.sonne - 0.1}">${ondes(110)}</g>`, 'drop')
        + IN(tel ? 240 : 290, tel ? 464 : 290, k.depuis - 0.6, carte(tel ? 390 : 360, 170, { c: TQ, f: NUIT, e: 4 }) + T(0, -40, 'Dernière ronde réussie', { s: 24, f: TQ }) + T(0, 24, 'Aucune', { s: 40, w: 900 }) + T(0, 62, 'depuis hier ?', { s: 24, f: RG }), 'gauche')
        + IN(tel ? 240 : 650, tel ? 600 : 420, k.sonne - 0.1, etiq('Ça sonne', RG, 34, { f: '#a01830' }), 'stamp')
        + IN(W / 2, tel ? 110 : 114, k.terme - 0.4, terme('Dead man’s switch', 'le silence donne l’alerte', tel ? 430 : 480), 'stamp'),
      tick(t, $) {
        const m = pr(t, k.incident - 0.1, 0.8, E.io);
        for (let i = 0; i < 10; i++) { const e = $('e' + i); if (!e) continue; const a = i ? k.dix + i * 0.18 : 0.1, p = pr(t, a, 0.6, E.bounce), [x, y] = epos(i); e.setAttribute('transform', `translate(${n(lerp(x, px, m))} ${n(lerp(lerp(y - 240, y, p), py, m))}) rotate(${n(((i * 37) % 30 - 15) * (1 - m))})`); e.style.opacity = t >= a && t < k.incident + 0.6 ? 1 : 0; }
        const al = $('al'); if (al) al.setAttribute('transform', `rotate(${n(t > k.sonne - 0.1 ? Math.sin(t * 12) * 18 : 0)})`);
      },
    };
  };

  /* 14. Le bon coup de fil. */
  plans['Le bon coup de fil'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ax = tel ? 100 : 180;
    const lit = R(-130, -74, 260, 44, '#5a6ab0', `rx="16" ${ct(3.5)}`) + R(-140, -110, 24, 110, U('bois'), ct(3.5)) + R(-140, -34, 280, 30, U('bois'), ct(3.5)) + R(118, -50, 22, 50, U('bois'), ct(3)) + EL(-86, -78, 34, 18, PAP, ct(3));
    const lignes = [['cause', 'La cause, et la preuve', TQ], ['ecarte', 'Ce que j’ai écarté', VI], ['fait', 'Ce que j’ai déjà fait', '#ff9a5a'], ['decision', 'La décision attendue', OR]];
    const nx = tel ? 240 : 650;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.rien - 0.4}">${IN(ax, sol + (tel ? 16 : 0), 0.1, perso('albert', tel ? 190 : 260), 'rise')}</g>`
        + IN(W / 2, tel ? 104 : 96, k.albert - 0.2, etiq('Et s’il faut réveiller Albert ?', OR, 27), 'pop', { z: k.bon - 0.3 })
        + IN(tel ? 240 : 590, tel ? 270 : 260, k.echoue - 0.1, carte(tel ? 400 : 440, 130, { c: RG, e: 4 }) + T(0, -10, '« Ça a échoué,|regarde les journaux. »', { s: 30, f: INK, max: tel ? 370 : 410 }), 'droite', { z: k.bon - 0.3 })
        + IN(tel ? 268 : 350, tel ? 470 : 200, k.quels - 0.1, etiq(tel ? 'Quels journaux ?|Il est 3 h !' : 'Quels journaux ? Il est 3 h !', TQ, 24), 'pop', { z: k.bon - 0.3 })
        + IN(W / 2, tel ? 96 : 96, k.bon - 0.2, etiq('Un bon appel : lu en 30 secondes', TQ, tel ? 22 : 28), 'stamp', { z: k.rien - 0.4 })
        + IN(nx, tel ? 292 : 300, k.bon, carte(tel ? 430 : 470, tel ? 320 : 350, { rx: 22, c: INK, e: 10, f: '#14283a' }) + R(-40, tel ? -148 : -163, 80, 10, '#000814', 'rx="5"'), 'rise', { z: k.rien - 0.4 })
        + lignes.map(([c, txt, col], i) => IN(nx, (tel ? 186 : 186) + i * (tel ? 70 : 76), k[c] - 0.2, carte(tel ? 400 : 430, tel ? 58 : 62, { c: col }) + C(tel ? -168 : -182, 0, 18, col, ct(3)) + T(tel ? -168 : -182, 7, String(i + 1), { s: 20, f: INK, w: 900 }) + T(20, 9, txt, { s: 25, f: INK, max: tel ? 320 : 350 }), 'droite', { z: k.rien - 0.4 })).join('')
        /* laisse-le dormir */
        + IN(W / 2, tel ? 120 : 110, k.rien - 0.2, etiq(tel ? 'Rien à décider|maintenant ?' : 'Rien à décider maintenant ?', VI, 30), 'pop')
        + IN(tel ? 240 : 480, sol - (tel ? 100 : 40), k.rien - 0.3, K(0, 0, tel ? 1.4 : 1.6, lit + G(-82, -84, C(0, 0, 24, '#eeb489', ct(3)) + F('M-24-6C-22-34 22-34 24-6Q4-18-24-6Z', '#6b3d24', ct(2.5)) + L('M-12 2q5 4 10 0M4 2q5 4 10 0', INK, 2.5))), 'rise')
        + IN(tel ? 110 : 270, tel ? 380 : 300, k.dormir - 0.4, AMB('bob', 9, 2.4, T(0, 0, 'z z z', { s: 44, f: '#bfe0ff' })), 'fade')
        + IN(W / 2, tel ? 220 : 180, k.dormir, etiq('Laisse-le dormir', TQ, 32), 'stamp'),
    };
  };

  /* 15. Les comptes du lundi. */
  plans['Les comptes du lundi'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cols = tel ? 8 : 10, dx = tel ? 46 : 52, dy = tel ? 48 : 58, gx = tel ? 240 : 550, gy = tel ? 238 : 190;
    const jeton = (c) => C(0, 0, tel ? 17 : 20, c, ct(3));
    const dl = tel ? 46 : 52;
    const outil = R(-52, -46, 104, 60, RG, `rx="8" ${ct(3.5)}`) + L('M-22-46v-18h44v18', INK, 8) + R(-10, -26, 20, 14, OR, ct(2.5));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${tel ? k.quarante - 0.4 : k.outils - 0.7}">${IN(tel ? 400 : 130, sol + (tel ? 24 : 0), 0.1, perso('expert', tel ? 150 : 250), 'rise')}</g>`
        + IN(tel ? 190 : 210, tel ? 560 : 120, k.resp - 0.2, etiq('Un responsable, avec un nom', OR, tel ? 20 : 22), 'pop', { z: k.quarante - 0.3 })
        + IN(W / 2, tel ? 110 : 96, k.lundi, etiq('Le lundi : 40 interventions', TQ, 27), 'pop', { z: k.trente - 0.4 })
        /* quarante */
        + `<g data-fx="fade" data-a="${k.quarante - 0.4}" data-z="${k.cout - 0.2}">${grille(cols, dx, dy, 40, (x, y, i) => `<g data-id="j${i}">${IN(gx + x, gy + y, k.quarante - 0.3 + i * 0.03, jeton('#2a4a60'), 'pop')}</g>`)}</g>`
        + IN(tel ? 150 : 430, tel ? 534 : 440, k.vingtsix - 0.1, etiq('26 utiles', TQ, 30), 'stamp', { z: k.trente - 0.4 })
        + IN(tel ? 300 : 690, tel ? 598 : 440, k.dix - 0.1, etiq('10 appels à un humain', VI, tel ? 21 : 24), 'stamp', { z: k.trente - 0.4 })
        + IN(tel ? 110 : 300, tel ? 640 : 506, k.sain, etiq('c’est sain', '#6ee7a0', 20), 'pop', { z: k.cout - 0.2 })
        + IN(tel ? 240 : 550, tel ? 400 : 290, k.cout - 0.1, carte(tel ? 320 : 380, 130, { c: OR, f: NUIT, e: 5 }) + T(0, 4, '2,31 $', { s: 54, f: OR, w: 900 }) + T(0, 42, 'par intervention utile', { s: 22 }), 'stamp', { z: k.trente - 0.4 })
        /* trente réparations */
        + IN(W / 2, tel ? 110 : 96, k.trente - 0.2, etiq('30 réparations', OR, 30), 'pop', { z: k.trop - 0.2 })
        + `<g data-fx="fade" data-a="${k.trente - 0.4}" data-z="${k.outils - 0.7}">${grille(tel ? 6 : 10, dl, dl, 30, (x, y, i) => IN(gx + x, gy + y + 10, k.trente - 0.2 + i * 0.03, ok(tel ? 18 : 20), 'pop') + ([4, 11, 17, 26].includes(i) ? IN(gx + x, gy + y + 10, k.fausses + i * 0.02, C(0, 0, 30, U('h-rg')) + ko(tel ? 20 : 23), 'stamp') : ''))}</g>`
        + IN(tel ? 190 : 550, tel ? 550 : 390, k.fausses, etiq('4 fausses', RG, 34, { tf: RG }), 'stamp', { z: k.outils - 0.7 })
        + IN(tel ? 240 : 550, tel ? 620 : 460, k.panne - 0.2, etiq('Une fausse = une panne de plus', VI, tel ? 20 : 24), 'pop', { z: k.outils - 0.7 })
        + IN(W / 2, tel ? 110 : 96, k.trop - 0.1, etiq('C’est trop', RG, 36), 'stamp', { z: k.outils - 0.2 })
        /* on reprend les outils */
        + IN(W / 2, tel ? 110 : 96, k.outils - 0.1, etiq('On lui reprend les outils', OR, 28), 'pop', { z: k.repare - 0.2 })
        + IN(tel ? 150 : 320, sol + (tel ? 10 : 0), k.outils - 0.6, ronde(tel ? 230 : 300, { sans: true }), 'gauche')
        + `<g data-id="boite">${IN(tel ? 280 : 450, sol - 40, k.outils - 0.5, outil, 'pop')}</g>`
        + IN(tel ? 260 : 480, tel ? 456 : 300, k.lampe - 0.2, K(0, 0, 1.5, lanterne()), 'drop')
        + IN(tel ? 360 : 720, tel ? 300 : 210, k.regarde - 0.1, etiq('Il regarde', TQ, 28), 'pop')
        + IN(tel ? 360 : 720, tel ? 370 : 290, k.regarde + 1, etiq('Il explique', TQ, 28), 'pop')
        + IN(tel ? 240 : 720, tel ? 130 : 380, k.repare - 0.1, etiq('Il ne répare plus', RG, 30), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 40; i++) { const c = $('j' + i)?.querySelector('circle'); if (c) c.setAttribute('fill', t >= k.vingtsix + i * 0.03 && i < 26 ? TQ : '#2a4a60'); }
        const b = $('boite'); if (b) { const p = pr(t, k.outils + 0.2, 1.2, E.in); b.setAttribute('transform', `translate(${n(p * W)} ${n(-Math.sin(p * Math.PI) * 120)})`); }
      },
    };
  };

  /* 16. Le gros bouton rouge. */
  plans['Le gros bouton rouge'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ax = tel ? 136 : 200, ay = tel ? 290 : 250;
    const bouton = EL(0, 40, 120, 26, '#000814', 'opacity=".4"') + R(-112, -6, 224, 52, U('metal'), `rx="12" ${ct(4)}`) + `<g data-id="btn">${F('M-76-6C-76-88 76-88 76-6Z', '#e83250', ct(5))}${L('M-46-34Q-30-62 4-66', '#ff9aa8', 9)}</g>`;
    const gardes = (a, z) => [0, 1].map((i) => `<g data-id="w${i}">${IN((tel ? 330 : 690) + i * (tel ? 84 : 130), sol + (tel ? 14 : 0) - i * 10, a, ronde(tel ? 140 : 190), 'fade', { z })}</g>`).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.couper - 0.4}">${G(W / 2, tel ? 400 : 360, K(0, 0, 1.3, bouton.replace('data-id="btn"', '')))}</g>`
        + IN(W / 2, tel ? 140 : 110, k.derape - 0.2, etiq('Et si tout dérape ?', RG, 32), 'stamp', { z: k.deux - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.deux - 0.1, etiq('Deux gestes', OR, 32), 'stamp', { z: k.bouton - 0.3 })
        + IN(ax, ay, k.couper - 0.3, C(0, 0, tel ? 70 : 90, NUIT, `stroke="${OR}" stroke-width="4"`) + `<g data-id="al">${cloche(1.4)}</g>` + `<g data-fx="stamp" data-a="${k.parte - 0.4}">${L('M-60 60L60-60', RG, 13)}</g>` + G(0, tel ? 106 : 128, etiq('1. Couper l’alarme', OR, 22)), 'pop', { z: k.bouton - 0.3 })
        + gardes(k.couper - 0.3, k.bouton - 0.3)
        + IN(tel ? 240 : 450, tel ? 470 : 210, k.parte, etiq('plus de départ', TQ, 22), 'pop', { z: k.rappeler - 0.2 })
        + IN(tel ? 340 : 740, tel ? 320 : 190, k.rappeler - 0.1, etiq('2. Rappeler|ceux dehors', TQ, 24), 'pop', { z: k.bouton - 0.3 })
        + IN(tel ? 240 : 480, tel ? 486 : 466, k.oublie, etiq(tel ? 'Oublie le 2e : ils|finissent leur ronde' : 'Oublie le second : ils finissent leur ronde', RG, 22), 'stamp', { z: k.bouton - 0.3 })
        + IN(W / 2, tel ? 400 : 340, k.bouton - 0.2, K(0, 0, tel ? 1.35 : 1.4, bouton), 'pop', { z: k.date - 0.4 })
        + IN(W / 2, tel ? 110 : 96, k.bouton, etiq('Les deux derrière un seul bouton', OR, tel ? 21 : 28), 'pop', { z: k.kill - 0.4 })
        + IN(W / 2, tel ? 540 : 466, k.essaie, etiq('Essaie-le un après-midi tranquille', VI, tel ? 20 : 24), 'pop', { z: k.date - 0.4 })
        + IN(W / 2, tel ? 120 : 116, k.kill - 0.3, terme('Kill switch', 'les deux gestes, un bouton', tel ? 400 : 440), 'stamp', { z: k.date - 0.3 })
        /* la date de fin */
        + IN(W / 2, tel ? 110 : 96, k.date - 0.2, etiq('Note la date de fin de ses clés', OR, tel ? 22 : 28), 'stamp', { z: k.perime - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.perime - 0.1, etiq(tel ? 'Badge périmé : plus de ronde,|sans un bruit' : 'Badge périmé : les rondes s’arrêtent sans un bruit', VI, tel ? 20 : 26), 'pop')
        + IN(tel ? 160 : 320, tel ? 320 : 290, k.date - 0.3, carte(tel ? 220 : 270, 170, { c: BR, e: 5 }) + R(tel ? -110 : -135, -85, tel ? 220 : 270, 38, U('metal'), `rx="12" ${ct(3)}`) + T(0, -58, 'BADGE', { s: 24, f: INK, w: 900 }) + G(-40, -6, cle(U('laiton'), 1.2)) + T(0, 66, 'valable jusqu’au …', { s: 21, f: INK, max: tel ? 200 : 250 }) + `<g data-fx="stamp" data-a="${k.perime}">${G(0, 2, `<g transform="rotate(-10)">${R(-86, -28, 172, 56, '#fbf0d6', 'rx="10" stroke="#c0203a" stroke-width="6"')}${T(0, 12, 'PÉRIMÉ', { s: 34, f: '#c0203a', w: 900 })}</g>`)}</g>`, 'gauche')
        + IN(tel ? 360 : 690, sol + (tel ? 10 : 0), k.date - 0.2, ronde(tel ? 180 : 250, { sans: true }) + K(tel ? -44 : -60, tel ? -62 : -86, 0.9, lanterne()) + `<g data-fx="fade" data-a="${k.perime + 0.5}">${K(tel ? -44 : -60, tel ? -62 : -86, 0.9, lanterne({ eteinte: true }))}</g>`, 'droite'),
      tick(t, $) {
        const a = $('al'); if (a) a.setAttribute('transform', `rotate(${n(t < k.parte - 0.4 ? Math.sin(t * 12) * 14 : 0)})`);
        for (let i = 0; i < 2; i++) { const g = $('w' + i); if (g) { const va = pr(t, k.couper, k.rappeler - k.couper, E.lin) * 30, retour = pr(t, k.rappeler, 1.2, E.io), file = pr(t, k.oublie + 0.2, 2.4, E.lin); g.setAttribute('transform', `translate(${n(va - retour * (tel ? 100 : 180) + file * (tel ? 70 : 190))} 0)`); } }
        const b = $('btn'); if (b) b.setAttribute('transform', `translate(0 ${n(t > k.essaie + 0.5 && t < k.essaie + 1.3 ? 18 : 0)})`);
      },
    };
  };

  /* 17. La nuit, en entier : le fil des heures en bas, une scène par étape. */
  plans['La nuit, en entier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const marques = [['02:41', k.piece], ['03:02', 0.2], ['05:50', k.cinq], ['06:00', k.reveil]];
    const mx = (i) => (tel ? 70 + i * 114 : 190 + i * 195), my = tel ? 676 : 512;
    const page = (titre, c) => carte(tel ? 190 : 220, 150, { c, e: 4 }) + T(0, -34, titre, { s: 24, f: INK, w: 900 }) + [0, 1, 2].map((i) => R(-70, -8 + i * 24, 140 - i * 24, 9, '#c9b59a', 'rx="4"')).join('');
    const rouage = AMB('spin', 40, 1, F(many(9, (i) => { const a = i * Math.PI * 2 / 9; return `${i ? 'L' : 'M'}${n(Math.cos(a - 0.17) * 52)} ${n(Math.sin(a - 0.17) * 52)}L${n(Math.cos(a + 0.17) * 52)} ${n(Math.sin(a + 0.17) * 52)}L${n(Math.cos(a + 0.35) * 37)} ${n(Math.sin(a + 0.35) * 37)}`; }) + 'Z', U('laiton'), ct(3.5)) + C(0, 0, 15, INK));
    const boite = R(-80, -56, 160, 112, U('bois'), `rx="8" ${ct(4)}`) + R(-64, -30, 128, 60, PAP, `rx="6" ${ct(2.5)}`) + T(0, -4, 'ancienne|version', { s: 22, f: INK, w: 900 });
    const reveil = [-1, 1].map((s) => G(s * 36, -52, F('M-20 8Q-18-18 0-20T20 8Z', U('laiton'), ct(3)))).join('') + L('M-36 50l-12 18M36 50l12 18', '#8a5a1c', 10) + C(0, 0, 62, U('laiton'), ct(4)) + C(0, 0, 49, PAP, ct(2.5)) + L('M0 0V32', INK, 7) + L('M0 0V-40', INK, 5) + T(0, -14, '06:00', { s: 20, f: '#b03a3a', w: 900 });
    const cx = W / 2, z1 = k.compare - 0.3, z2 = k.piece - 0.3, z3 = k.relance - 0.3, z4 = k.reveiller - 0.3, z5 = k.cinq - 0.4;
    return {
      html: L(`M${mx(0)} ${my}H${mx(3)}`, '#dca63e', 5, 'stroke-dasharray="3 12"')
        + marques.map(([h, a], i) => G(mx(i), my, etiq(h, '#33556a', 21, { tf: '#7d97a8' })) + IN(mx(i), my, a, etiq(h, OR, 21, { f: '#7a4c16' }), 'stamp')).join('')
        + IN(cx, tel ? 280 : 250, 0.2, lunehor(tel ? 100 : 110, 3, 2, ''), 'pop', { z: z1 })
        + IN(cx, tel ? 130 : 96, k.retour - 0.1, etiq('Retour à 03:02', OR, 30), 'pop', { z: z1 })
        /* comparer avec la veille */
        + IN(cx, tel ? 100 : 96, z1 + 0.1, etiq('Il compare avec la veille', TQ, 28), 'pop', { z: z2 })
        + IN(tel ? 130 : 300, tel ? 260 : 260, z1 + 0.2, page('Hier', VI), 'gauche', { z: z2 }) + IN(tel ? 350 : 660, tel ? 260 : 260, z1 + 0.4, page('Cette nuit', TQ), 'droite', { z: z2 })
        + IN(cx, tel ? 420 : 390, k.dernier, etiq('Dernier changement de l’équipe : une page d’aide', OR, tel ? 18 : 24), 'pop', { z: z2 })
        + IN(cx, tel ? 500 : 280, k.rien - 0.2, ko(30) + G(0, 56, etiq('rien à voir', RG, 24)), 'stamp', { z: z2 })
        + `<g data-fx="fade" data-a="0.6" data-z="${z2}">${G(tel ? 390 : 880, sol + (tel ? -14 : -20), ronde(tel ? 120 : 180))}</g>`
        /* la pièce qui a changé */
        + IN(cx, tel ? 100 : 96, k.piece - 0.2, etiq(tel ? '02:41 : une pièce a|changé de version' : '02:41 : une pièce a changé de version', RG, 27), 'stamp', { z: z3 })
        + IN(cx, tel ? 300 : 270, k.piece - 0.1, rouage, 'pop', { z: z3 })
        + IN(cx, tel ? 420 : 380, k.piece + 0.4, etiq('fournie par quelqu’un d’autre', VI, 22), 'pop', { z: z3 })
        + IN(tel ? 240 : 720, tel ? 500 : 270, k.version - 0.2, etiq('nouvelle version', OR, 24), 'stamp', { z: z3 })
        /* relancer, préparer, tester */
        + IN(cx, tel ? 100 : 96, k.relance - 0.2, etiq('Le programme relance une fois', TQ, tel ? 22 : 28), 'pop', { z: k.prepare - 0.3 })
        + IN(tel ? 120 : 220, tel ? 300 : 260, k.relance, AMB('spin', 90, 1, L('M40 0A40 40 0 1 1 20-35', TQ, 11) + F('M10-50L36-36 12-20Z', TQ)) + G(0, 78, etiq('pour confirmer', TQ, 20)), 'pop', { z: z4 })
        + IN(cx, tel ? 100 : 96, k.prepare - 0.2, etiq('Il prépare la réparation', OR, 28), 'pop', { z: k.installe - 0.3 })
        + IN(tel ? 340 : 490, tel ? 300 : 270, k.ancienne - 0.4, boite, 'pop', { z: z4 })
        + IN(tel ? 340 : 490, tel ? 396 : 366, k.ancienne, etiq('reprendre l’ancienne', VI, 20), 'pop', { z: z4 })
        + IN(tel ? 240 : 740, tel ? 482 : 270, k.teste - 0.1, G(0, -20, ok(38)) + G(0, 50, etiq('testée', '#6ee7a0', 26)), 'stamp', { z: z4 })
        + IN(cx, tel ? 100 : 96, k.installe - 0.2, etiq('Mais il ne l’installe pas', RG, 30), 'stamp', { z: z4 })
        /* ne réveiller personne */
        + IN(cx, tel ? 100 : 96, k.reveiller - 0.2, etiq('Réveiller quelqu’un ?', OR, 30), 'pop', { z: k.marche - 0.1 })
        + IN(cx, tel ? 100 : 96, k.marche, etiq('Non : le site fonctionne', '#6ee7a0', 28), 'stamp', { z: z5 })
        + IN(tel ? 240 : 480, tel ? 310 : 290, k.reveiller - 0.1, carte(tel ? 260 : 300, 180, { c: TQ, f: NUIT, e: 5 }) + R(tel ? -130 : -150, -90, tel ? 260 : 300, 36, '#dfeaf2', `rx="10" ${ct(3)}`) + T(0, -65, 'Le site', { s: 22, f: INK, w: 900 }) + G(0, 14, ok(40)), 'pop', { z: k.message - 0.3 })
        + IN(tel ? 130 : 300, tel ? 300 : 280, k.message - 0.1, enveloppe(2) + G(0, 92, etiq('un message', VI, 24)), 'gauche', { z: z5 })
        + IN(tel ? 350 : 660, tel ? 300 : 270, k.reveil - 0.2, AMB('sway', 2, 1.4, reveil) + G(0, 100, etiq('un réveil, au cas où', OR, 20)), 'droite', { z: z5 })
        /* Albert valide */
        + IN(cx, tel ? 100 : 96, k.cinq - 0.2, etiq('05:50 : Albert est déjà debout', OR, tel ? 22 : 28), 'stamp')
        + IN(tel ? 110 : 250, tel ? 610 : sol - 6, k.cinq - 0.3, perso('albert', tel ? 240 : 280), 'gauche')
        + IN(tel ? 310 : 480, tel ? 300 : 270, k.lit - 0.2, carte(tel ? 250 : 270, 200, { c: INK, e: 8, f: '#dff4ee', rx: 22 }) + T(0, -56, 'Le message', { s: 24, f: INK, w: 900 }) + [0, 1, 2].map((i) => R(-90, -30 + i * 24, 180 - i * 34, 10, '#57848a', 'rx="4"')).join('') + T(0, 74, 'il vérifie 2 lignes', { s: 21, f: SOUS }), 'pop')
        + IN(tel ? 412 : 636, tel ? 408 : 376, k.valide - 0.1, ok(42), 'stamp')
        + IN(tel ? 350 : 780, tel ? 520 : 270, k.sonnera - 0.5, K(0, 0, tel ? 0.75 : 1, reveil) + `<g data-fx="stamp" data-a="${k.sonnera}">${L('M-64 64L64-64', RG, 14)}</g>` + G(0, 96, etiq('Il ne sonnera pas', TQ, 21)), 'pop'),
    };
  };

  /* 18. À toi : trois pancartes. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const ry = (i) => (tel ? 320 + i * 92 : 284 + i * 78), rw = tel ? 444 : 660;
    const textes = ['Installer la réparation', tel ? 'La laisser prête : message|et rappel avant 07:00' : 'La laisser prête : message et rappel avant 07:00', 'Appeler Albert tout de suite'];
    const pancarte = (i, a) => IN(W / 2, ry(i), a - 0.2, carte(rw, tel && i === 1 ? 78 : 66, { c: BR, e: 5 }) + C(-rw / 2 + 36, 0, 21, [VI, TQ, OR][i], ct(3)) + T(-rw / 2 + 36, 9, String(i + 1), { s: 25, f: INK, w: 900 }) + T(8, tel && i === 1 ? -6 : 9, textes[i], { s: tel ? 22 : 25, f: INK, max: rw - 140 }), 'gauche', { z: k.seul - 0.4 })
      + (items[i].on != null ? IN(W / 2 + rw / 2 - 32, ry(i), items[i].on, ok(28), 'stamp', { z: k.seul - 0.4 }) : '') + (items[i].mal != null ? IN(W / 2 + rw / 2 - 32, ry(i), items[i].mal, ko(24), 'stamp', { z: k.seul - 0.4 }) : '');
    const faits = [['trouve', 'Panne trouvée', VI], ['vert', 'Réparation : tout vert', '#6ee7a0'], ['sept', 'Mise à jour à 07:00', OR]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.nuit - 0.2}">${G(W / 2, sol, ronde(tel ? 240 : 270))}</g>`
        + IN(W / 2, tel ? 150 : 120, k.toi - 0.1, etiq('À toi !', OR, 44), 'stamp', { z: k.nuit - 0.3 })
        + IN(W / 2, tel ? 88 : 90, k.nuit - 0.1, etiq('Une autre nuit, 04:00', TQ, 27), 'pop', { z: k.seul - 0.4 })
        + faits.map(([c, txt, col], i) => IN(tel ? 240 : 170 + i * 310, tel ? 146 + i * 52 : 166, k[c] - 0.1, etiq(txt, col, tel ? 21 : 23), 'pop', { z: k.seul - 0.4 })).join('')
        + `<g data-fx="fade" data-a="${k.nuit}" data-z="${k.un - 0.3}">${G(tel ? 240 : 480, sol + (tel ? 10 : 0), ronde(tel ? 220 : 250))}</g>`
        + pancarte(0, k.un) + pancarte(1, k.deux) + pancarte(2, k.trois)
        /* pourquoi */
        + IN(W / 2, tel ? 100 : 96, k.seul - 0.2, etiq('Installer seul : ça marchera cette nuit', OR, tel ? 19 : 27), 'pop', { z: k.prochaine - 0.2 })
        + IN(tel ? 110 : 250, sol + (tel ? 14 : 0), k.seul - 0.3, AMB('bob', 3, 2, perso('robot', tel ? 180 : 250)), 'gauche', { z: k.rien - 0.3 })
        + IN(W / 2, tel ? 100 : 96, k.prochaine - 0.1, etiq(tel ? 'La prochaine erreur|partira chez les clients' : 'La prochaine erreur partira chez les clients', RG, 26), 'stamp', { z: k.rien - 0.3 })
        + IN(tel ? 240 : 480, tel ? 300 : 270, k.prochaine, `<g data-id="colis">${R(-48, -40, 96, 80, U('bois'), `rx="6" ${ct(4)}`)}${T(0, 16, '!', { s: 48, f: RG, w: 900 })}</g>`, 'pop', { z: k.rien - 0.3 })
        + [0, 1].map((i) => IN((tel ? 270 : 680) + i * (tel ? 110 : 140), sol + (tel ? 14 : 0), k.clients - 0.4 + i * 0.2, perso('client', tel ? 170 : 230, { v: i }), 'droite', { z: k.rien - 0.3 })).join('')
        + IN(tel ? 240 : 480, tel ? 450 : 420, k.clients + 0.5, etiq('sans que personne l’ait vue', VI, 22), 'pop', { z: k.rien - 0.3 })
        + IN(W / 2, tel ? 130 : 110, k.rien - 0.2, etiq(tel ? 'À 4 h, Albert n’a|rien à décider' : 'Et à 4 h, Albert n’a rien à décider', TQ, 30), 'stamp')
        + IN(tel ? 240 : 480, sol - (tel ? 90 : 40), k.rien - 0.1, K(0, 0, tel ? 1.4 : 1.6, R(-130, -74, 260, 44, '#5a6ab0', `rx="16" ${ct(3.5)}`) + R(-140, -110, 24, 110, U('bois'), ct(3.5)) + R(-140, -34, 280, 30, U('bois'), ct(3.5)) + EL(-86, -78, 34, 18, PAP, ct(3)) + G(-82, -84, C(0, 0, 24, '#eeb489', ct(3)) + F('M-24-6C-22-34 22-34 24-6Q4-18-24-6Z', '#6b3d24', ct(2.5)) + L('M-12 2q5 4 10 0M4 2q5 4 10 0', INK, 2.5))) + G(0, -220, AMB('bob', 8, 2.4, T(0, 0, 'z z z', { s: 40, f: '#bfe0ff' }))), 'rise'),
      tick(t, $) { const c = $('colis'); if (c) c.setAttribute('transform', `translate(${n(Math.sin(cl((t - k.prochaine - 0.4) / 2) * Math.PI / 2) * (tel ? 60 : 110))} ${n(Math.sin(t * 5) * 4)}) rotate(${n(Math.sin(t * 3) * 6)})`); },
    };
  };

  /* 19. À retenir : l'aube, la mise à jour part. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const triple = [['ronde', 'Une ronde précise', TQ, L('M-30 20q8-40 30-20t30-20', TQ, 7, 'stroke-dasharray="4 11"') + C(-30, 20, 8, TQ, ct(2)) + C(30, -20, 8, TQ, ct(2))], ['cles', 'Peu de clés', OR, K(-20, 0, 1, cle())], ['numero', 'Un numéro à appeler', RG, tele(0.8)]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.4}">${IN(tel ? 120 : 260, sol + (tel ? 14 : 0), 0.1, perso('albert', tel ? 210 : 280), 'rise')}${IN(tel ? 360 : 700, sol + (tel ? 14 : 0), k.virginie - 0.4, perso('virginie', tel ? 210 : 280), 'droite')}</g>`
        + IN(W / 2, tel ? 110 : 100, k.sept - 0.1, etiq('07:00', OR, 46), 'stamp', { z: k.part - 0.1 })
        + IN(W / 2, tel ? 110 : 100, k.part, etiq('07:00 : la mise à jour part', OR, 30), 'pop', { z: k.tend - 0.3 })
        + IN(tel ? 300 : 620, tel ? 300 : 190, k.truc - 0.1, etiq(tel ? 'Il s’est passé un truc,|cette nuit ?' : 'Il s’est passé un truc, cette nuit ?', RG, 23), 'pop', { z: k.tend - 0.2 })
        + IN(tel ? 240 : 480, tel ? 300 : 290, k.tend - 0.1, carte(tel ? 230 : 240, 280, { c: INK, e: 10, f: '#dff4ee', rx: 28 }) + R(-30, -126, 60, 8, INK, 'rx="4"') + T(0, -84, 'Le message', { s: 25, f: INK, w: 900 }) + [0, 1, 2, 3, 4].map((i) => R(-84, -54 + i * 28, 168 - (i % 3) * 36, 11, '#57848a', 'rx="5"')).join('') + `<g data-fx="stamp" data-a="${k.ecran - 0.1}">${G(0, 104, etiq('un seul écran', TQ, 21))}</g>`, 'rise', { z: k.retiens - 0.4 })
        + IN(W / 2, tel ? 96 : 100, k.retiens - 0.2, etiq('Retiens la règle', OR, 34), 'stamp')
        + triple.map(([c, txt, col, ico], i) => IN(tel ? 240 : 190 + i * 290, tel ? 222 + i * 144 : 270, k[c] - 0.2, carte(tel ? 420 : 260, tel ? 120 : 220, { c: col, f: NUIT, e: 6 }) + (tel ? G(-140, 0, K(0, 0, 1.2, ico)) + T(56, 10, txt, { s: 30, f: col, w: 900, max: 270 }) : G(0, -30, K(0, 0, 1.4, ico)) + T(0, 78, txt, { s: 27, f: col, w: 900, max: 236 })), 'pop')).join('')
        + IN(tel ? 240 : 480, tel ? 640 : 468, k.numero + 0.6, many(5, (i) => G((i - 2) * 56, 0, K(0, 0, 0.7, lanterne()))), 'fade')
        + perche(tel ? 440 : 910, tel ? 670 : 410, 0.85, true),
    };
  };

  /* 20. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items;
    const icones = [R(-26, -34, 52, 66, PAP, `rx="5" ${ct(3)}`) + L('M-14-16h28M-14 0h28M-14 16h18', INK, 4), R(-30, -34, 60, 66, PAP, `rx="5" ${ct(3)}`) + R(-24, -6, 48, 14, '#ffe27a') + L('M-18 1h36M-18-18h36M-18 20h24', INK, 4), F('M-30-34H30V14L0 36-30 14Z', U('laiton'), ct(3.5)) + C(0, -6, 11, INK)];
    const quoi = ['Les trois lignes du carnet', 'La drôle de phrase du journal', 'Le badge du gardien'];
    const noms = [tel ? 'Exécution durable' : 'Exécution durable|d’un agent', tel ? 'Injection et tests adverses' : 'Injection, exfiltration|et tests adverses', tel ? 'Identité et secrets' : 'Identité, autorisation|et secrets'];
    return {
      html: IN(W / 2, tel ? 120 : 110, 0.1, etiq('Pour aller plus loin', OR, 34), 'pop')
        + items.map((it, i) => { const c = [TQ, RG, OR][i], a = [k.carnet, k.phrase, k.badge][i]; return IN(tel ? 240 : 180 + i * 300, tel ? 232 + i * 136 : 310, Math.min(a - 0.2, k.fin + i * 0.25), `<a href="#/m/${it.vers}">${carte(tel ? 430 : 270, tel ? 120 : 280, { c, f: NUIT, e: 4 })}${tel ? G(-165, 0, icones[i]) + T(42, -14, quoi[i], { s: 22, f: c, w: 900, max: 320 }) + T(42, 26, noms[i] + ' →', { s: 19, max: 320 }) : G(0, -70, K(0, 0, 1.3, icones[i])) + T(0, 24, quoi[i], { s: 19, f: c, w: 900, max: 250 }) + T(0, 70, noms[i], { s: 22, w: 900, max: 250 }) + T(0, 124, 'Ouvrir →', { s: 18, f: c })}</a>`, 'rise'); }).join('')
        + IN(tel ? 240 : 480, tel ? 662 : 500, k.fin + 1, K(0, -14, 0.75, lanterne()), 'fade')
        + perche(tel ? 420 : 900, tel ? 690 : 110, 0.75),
    };
  };

  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const a = cl(p * 2), b = cl(p * 2 - 0.7);
    avant.style.opacity = (1 - a).toFixed(3); avant.setAttribute('transform', `translate(${n(-E.in(a) * 80)} 0)`);
    cur.style.opacity = cl(b * 2.5).toFixed(3); cur.setAttribute('transform', `translate(${n((1 - E.out(cl(p * 1.4))) * 80)} 0)`);
  }

  FM.films['sans-surveillance'] = { defs, fond, plans, passage, dur: 0.7 };
})();
