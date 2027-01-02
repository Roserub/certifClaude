/* « Contexte et mémoire d'un agent », film « la cave et le plan de travail » : la nuit dans la cave à fromages du décor,
   cuivres, fondue et classeur. La context window est un plan de travail qui s'encombre, et un silo de verre qui se remplit. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#cm-${id})`;
  const INK = '#160c28', PAP = '#fff3da', RG = '#d63f5c', VE = '#1f8a6a', VI = '#6c4fc4', AM = '#d9862c', BL = '#3468b8', TQ = '#168a92', GR = '#6a5a74';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="cm-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('mur', ['#17123a', '#2e2058', '#5a3a70']) + lg('bois', ['#c98a52', '#8a4e2a', '#4a2412']) + lg('papier', ['#fffaee', '#efdcb6']) + lg('cuivre', ['#6a2a12', '#ffb27a', '#b9592c', '#481a08'], 1, 0)
    + lg('laiton', ['#ffeeb4', '#d89c36', '#764a14'], 1, 1) + lg('meule', ['#ffe08a', '#f0ac38', '#b87018']) + lg('fonte', ['#ff7a6a', '#c02c3c', '#6a1020']) + lg('verre', ['#cfe0ff', '#8fa8e0'])
    + lg('tiroir', ['#cd8b52', '#7d4424']) + lg('acier', ['#9aa2c0', '#f4f6ff', '#7a80a0'], 1, 0) + lg('aube', ['#5a6ab0', '#f4a88a', '#ffdca0'])
    + '<radialGradient id="cm-halo"><stop offset="0" stop-color="#ffbe6a" stop-opacity=".55"/><stop offset="1" stop-color="#ffbe6a" stop-opacity="0"/></radialGradient>';

  /* ---------- Les objets de la cave ---------- */
  const ombre = (y, rx) => EL(0, y, rx, 9, '#0a0418', 'opacity=".45"');
  const lignes = (x, y, w, q, pas = 12, c = '#9a7a68') => many(q, (i) => R(x, y + i * pas, w * [1, 0.82, 0.93, 0.68][i % 4], 4.5, c, 'rx="2" opacity=".65"'));
  const feuille = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#0a0418', 'rx="5" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || U('papier'), `rx="5" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`);
  const fiche = (w, h, c = VI) => feuille(w, h) + R(-w / 2 + 2, -h / 2 + 2, w - 4, 11, c, 'rx="4"');
  const tag = (txt, c = INK, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.75; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#0a0418', 'rx="12" opacity=".4"') + R(-l / 2, -h / 2, l, h, o.f || PAP, `rx="12" stroke="${c}" stroke-width="3.5"`) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || INK, w: 750, max: l - 18 }); };
  const terme = (mot, sous, l) => { const li = String(sous).split('|'), h = 66 + li.length * 26; return R(-l / 2 + 6, -h / 2 + 8, l, h, '#0a0418', 'rx="16" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('cuivre'), `rx="16" ${ct(4)}`) + R(-l / 2 + 9, -h / 2 + 9, l - 18, h - 18, '#1c1240', 'rx="9"') + [-1, 1].map((a) => [-1, 1].map((b) => C(a * (l / 2 - 16), b * (h / 2 - 16), 3.5, '#ffeeb4', ct(1.5))).join('')).join('') + T(0, -h / 2 + 52, mot, { s: 40, f: '#ffd9a0', w: 900, max: l - 44 }) + T(0, -h / 2 + 82, sous, { s: 20, f: '#e8dcff', w: 650, max: l - 36 }); };
  /* Une meule, posée sur (0,0). */
  const meule = (s = 1) => `<g transform="scale(${s})">${F('M-40-34V-8Q-40 2 0 2T40-8V-34Z', U('meule'), ct(3))}${EL(0, -34, 40, 11, '#ffe9a0', ct(3))}${C(-14, -16, 4.5, '#b87018')}${C(16, -10, 3, '#b87018')}${C(6, -35, 3, '#d89a30')}</g>`;
  /* La note de Léon, centrée. */
  const note = (w = 300, h = 110, o = {}) => feuille(w, h, { f: '#ffe880', c: o.c || INK, e: o.e }) + C(0, -h / 2, 10, RG, ct(2.5)) + T(0, -6, 'Ne commande rien', { s: o.s || 26, f: INK, w: 900, max: w - 20 }) + T(0, (o.s || 26) + 2, 'sans mon accord.', { s: o.s || 26, f: INK, w: 900, max: w - 20 });
  /* Un tableau de stock, centré. */
  const stock = (w = 110, h = 76, c = AM) => feuille(w, h, { e: 2.5 }) + R(-w / 2 + 6, -h / 2 + 7, w - 12, 13, c, 'rx="2"') + many(4, (i) => L(`M${-w / 2 + 8} ${-h / 2 + 30 + i * (h - 38) / 4}h${w - 16}`, '#b09a88', 2)) + L(`M0 ${-h / 2 + 22}v${h - 30}`, '#b09a88', 2);
  /* Le plan de travail : le plateau à y = 0. */
  const table = (w, h = 40) => [-1, 1].map((k) => R(k * (w / 2 - 44) - 14, h - 6, 28, 90, U('bois'), ct(3))).join('') + R(-w / 2, 0, w, h, U('bois'), `rx="8" ${ct(4)}`) + R(-w / 2, -8, w, 16, '#e3ab70', `rx="6" ${ct(3.5)}`) + L(`M${-w / 2 + 30} ${h * 0.55}q80-7 ${w * 0.25} 0M${w * 0.08} ${h * 0.7}q70-6 ${w * 0.24} 0`, '#4a2412', 3, 'opacity=".5"');
  /* Le silo de verre : la fenêtre. La base en (0,0), haut = h. Le niveau se règle dans tick. */
  const silo = (id, w = 90, h = 280) => R(-w / 2 - 12, -18, w + 24, 22, U('cuivre'), `rx="7" ${ct(3.5)}`) + R(-w / 2, -h - 18, w, h, '#191038', ct(3)) + `<rect data-id="${id}" x="${-w / 2 + 3}" y="${-18}" width="${w - 6}" height="0" fill="${AM}"/>`
    + many(9, (i) => L(`M${w / 2 - 18} ${-18 - (i + 1) * h / 10}h${12}`, '#fff', 2.5, 'opacity=".55"')) + R(-w / 2, -h - 18, w, h, U('verre'), `fill-opacity=".1" stroke="#cfe0ff" stroke-width="4"`) + R(-w / 2 + 9, -h - 8, 10, h - 20, '#fff', 'rx="5" opacity=".2"') + R(-w / 2 - 10, -h - 38, w + 20, 22, U('cuivre'), `rx="8" ${ct(3.5)}`);
  const niveau = ($, id, p, h = 280) => { const x = $(id); if (!x) return; const v = Math.max(0, p * (h - 4)); x.setAttribute('y', n(-18 - v)); x.setAttribute('height', n(v)); };
  /* Le classeur à carnets, la base en (0,0). */
  const classeur = () => R(-100, -220, 200, 210, U('bois'), `rx="8" ${ct(4.5)}`) + R(-112, -234, 224, 20, U('bois'), `rx="6" ${ct(3.5)}`) + [-84, 78].map((x) => R(x, -10, 12, 14, U('laiton'), ct(2))).join('')
    + [0, 1, 2].map((j) => R(-82, -200 + j * 62, 164, 52, U('tiroir'), `rx="6" ${ct(3)}`) + R(-24, -188 + j * 62, 48, 16, U('laiton'), `rx="3" ${ct(1.5)}`)).join('');
  /* Un carnet, centré. */
  const carnet = (w = 120, h = 150, nom = '') => R(-w / 2 + 6, -h / 2 + 8, w, h, '#0a0418', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('fonte'), `rx="10" ${ct(4)}`) + R(-w / 2 + 14, -h / 2 + 8, w - 22, h - 16, U('papier'), `rx="5" ${ct(2)}`) + many(6, (i) => C(-w / 2 + 12, -h / 2 + 22 + i * (h - 44) / 5, 5, U('laiton'), ct(1.5))) + (nom ? T(6, -h / 2 + 34, nom, { s: 19, f: INK, max: w - 30 }) + lignes(-w / 2 + 28, -h / 2 + 50, w - 48, Math.floor((h - 60) / 14)) : lignes(-w / 2 + 28, -h / 2 + 24, w - 48, Math.floor((h - 36) / 14)));
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, ombre(0, h * 0.24) + perso(who, h) + (nom ? G(0, 16, tag(nom, VI, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  const dit = (txt, cote = 'g', s = 21, c = INK) => FM.bulle(txt, c, cote, s);
  const loupe = (r = 34) => C(0, 0, r, '#bdf0ff', `fill-opacity=".22" stroke="${INK}" stroke-width="13"`) + C(0, 0, r, 'none', `stroke="${U('laiton')}" stroke-width="8"`) + L(`M${r * 0.74} ${r * 0.74}L${r * 1.65} ${r * 1.65}`, INK, 19) + L(`M${r * 0.74} ${r * 0.74}L${r * 1.65} ${r * 1.65}`, '#ad693c', 12);
  const horloge = (r, heure) => C(0, 0, r + 7, U('cuivre'), ct(4)) + C(0, 0, r, PAP, ct(3)) + many(12, (i) => { const a = (i / 12) * Math.PI * 2; return C(Math.sin(a) * r * 0.82, -Math.cos(a) * r * 0.82, 2.5, INK); }) + L(`M0 0L${n(Math.sin((heure % 12) / 12 * Math.PI * 2) * r * 0.5)} ${n(-Math.cos((heure % 12) / 12 * Math.PI * 2) * r * 0.5)}`, INK, 6) + L(`M0 0V${-r * 0.72}`, RG, 4) + C(0, 0, 5, INK);
  const corbeille = () => ombre(2, 70) + F('M-54-92H54L40 0H-40Z', '#241a3a', 'opacity=".8"') + many(7, (i) => L(`M${-54 + i * 18} -92L${n(-40 + i * 13.3)} 0`, U('acier'), 4)) + L('M-49-60H49M-44-30H44', U('acier'), 3) + R(-60, -102, 120, 14, U('acier'), `rx="6" ${ct(2.5)}`) + R(-44, -8, 88, 10, U('acier'), `rx="4" ${ct(2.5)}`);
  const fondue = () => F('M-46 0Q-46-22 0-22T46 0Z', U('laiton'), ct(3)) + L('M-62 2L-46-46M62 2L46-46', U('laiton'), 8) + AMB('flick', 0.35, 0.7, F('M-14-22C-22-40 0-46 0-60C10-46 24-38 14-22Z', '#ff9a34') + F('M-7-22Q-6-38 2-44Q10-32 7-22Z', '#ffe36a')) + F('M-76-98Q-74-46 0-46T76-98Z', U('fonte'), ct(3.5)) + EL(0, -98, 80, 15, U('meule'), ct(3.5)) + F('M46-92Q62-90 66-74Q70-62 60-62Q52-64 55-76Z', U('meule'), ct(2)) + L('M-72-88L-108-96', U('fonte'), 13);

  /* ================= La cave ================= */
  const SOL = (tel) => (tel ? 616 : 452);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(9);
    const pierres = many(Math.ceil(sol / 52), (j) => many(Math.ceil(W / 110) + 2, (i) => R(i * 110 - (j % 2) * 55, j * 52, 106, 48, '#fff', `rx="12" opacity="${(0.018 + h() * 0.032).toFixed(3)}"`)));
    const etagere = (x, y, q) => R(x - 8, y, q * 58 + 16, 12, U('bois'), ct(2.5)) + many(q, (i) => G(x + 29 + i * 58, y, meule(0.6 + h() * 0.12)));
    const casserole = (x, r, l) => L(`M${x} 0V${l}`, '#b9592c', 4) + G(x, l + r, C(0, 0, r, U('cuivre'), ct(3)) + C(0, 0, r * 0.62, '#7a3010', 'opacity=".5"') + C(-r * 0.3, -r * 0.3, r * 0.16, '#fff', 'opacity=".55"'));
    const braises = many(22, (i) => { const x = h() * W, y = 80 + h() * (sol - 100); return AMB('bob', 8 + h() * 10, 3.5 + h() * 5, C(x, y, 1 + h() * 1.8, '#ffc878', `opacity="${(0.18 + h() * 0.35).toFixed(2)}"`), h()); });
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + pierres
        + `<g opacity=".42">${etagere(18, tel ? 196 : 206, tel ? 2 : 3)}${etagere(W - (tel ? 134 : 192), tel ? 420 : 320, tel ? 2 : 3)}</g>`
        + `<g opacity=".4">${tel ? casserole(36, 22, 46) + casserole(440, 27, 70) : casserole(52, 28, 60) + casserole(126, 20, 40) + casserole(836, 22, 52) + casserole(906, 30, 74)}</g>`
        + `<g data-id="halo">${EL(W / 2, sol - 100, W * 0.6, tel ? 320 : 260, U('halo'))}</g>` + braises
        + R(-10, sol, W + 20, H - sol + 10, U('bois'), ct(3)) + R(-10, sol - 5, W + 20, 13, '#e3ab70', ct(2.5))
        + many(Math.ceil(W / 150), (i) => L(`M${i * 150 + 20} ${sol + 30 + (i % 3) * 18}q45-6 ${70 + (i % 2) * 30} 0`, '#2a1208', 3.5, 'opacity=".5"')),
      tick(t, $) { $('halo').style.opacity = (0.75 + Math.sin(t * 2.3) * 0.08 + Math.sin(t * 6.1) * 0.05).toFixed(3); },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La consigne du matin, les trois cents meules de l'après-midi. */
  plans['La consigne oubliée'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const tas = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 6 - r; i++) tas.push([i * 70 - (5 - r) * 35, -r * 33]);
    const A = `<g data-fx="fade" data-a="0" data-z="${k.albert - 0.3}">`
      + IN(W / 2, tel ? 112 : 108, k.agent - 0.1, tag(tel ? 'Un agent gère|la cave à fromages' : 'Un agent gère la cave à fromages', TQ, 24), 'pop', { z: k.matin - 0.3 })
      + G(tel ? 380 : 730, tel ? 150 : 140, `<g data-id="heure">${horloge(46, 9)}</g>`) + `<g data-id="mat" opacity="0">${G(tel ? 380 : 730, tel ? 230 : 222, tag('9 h', BL, 22))}</g><g data-id="soir" opacity="0">${G(tel ? 380 : 730, tel ? 230 : 222, tag('15 h', RG, 22))}</g>`
      + qui(tel ? 392 : 790, sol + (tel ? 70 : 60), tel ? 170 : 240, 0.2, 'robot', '')
      + qui(tel ? 92 : 170, sol + (tel ? 70 : 60), tel ? 190 : 260, k.matin - 0.2, 'leon', '', { z: k.parfait })
      + IN(tel ? 190 : 410, tel ? 330 : 240, k.accord - 0.2, note(tel ? 300 : 330, 120), 'drop', { z: k.quinze - 0.2 })
      + IN(W / 2, tel ? 470 : 390, k.parfait - 0.1, tag('Toute la matinée : parfait', VE, 24), 'pop', { z: k.quinze - 0.2 })
      + [0, 1, 2].map((i) => IN((tel ? 190 : 390) + i * (tel ? 55 : 80), tel ? 400 : 330, k.parfait + 0.3 + i * 0.25, ok(24), 'stamp', { z: k.quinze - 0.2 })).join('')
      + G(tel ? 196 : 400, sol, tas.map(([x, y], i) => IN(x * (tel ? 0.72 : 1), y * (tel ? 0.9 : 1), k.quinze + 0.5 + i * (k.demander - k.quinze) / 30, meule(tel ? 0.7 : 0.95), 'drop')).join(''))
      + IN(tel ? 200 : 400, tel ? 300 : 148, k.meules, tag('300 meules commandées !', RG, tel ? 26 : 32, { tf: RG }), 'stamp')
      + IN(tel ? 200 : 400, tel ? 370 : 210, k.demander, tag('Sans rien demander', INK, 22), 'pop') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.albert - 0.2}">`
      + qui(tel ? 392 : 780, sol + (tel ? 80 : 60), tel ? 190 : 270, k.albert - 0.1, 'albert', '', { fx: 'droite' })
      + G(tel ? 100 : 200, tel ? 558 : 440, silo('s1', tel ? 96 : 120, tel ? 400 : 330))
      + IN(tel ? 320 : 480, tel ? 230 : 190, k.haut - 0.8, note(tel ? 250 : 300, 112), 'gauche')
      + DRAW(tel ? 'M190 220C160 200 140 170 112 180' : 'M330 170C290 140 250 130 214 134', '#ffe880', 5, k.haut - 0.2, 0.6)
      + IN(tel ? 320 : 480, tel ? 330 : 296, k.haut, tag(tel ? 'Toujours là,|tout en haut' : 'Toujours là, tout en haut', VE, 23), 'pop')
      + IN(tel ? 310 : 480, tel ? 416 : 366, k.place, tag('Il reste de la place', BL, 22), 'pop')
      + IN(W / 2, tel ? 110 : 96, k.pourquoi, tag(tel ? 'Alors pourquoi ne|la voit-il plus ?' : 'Alors pourquoi ne la voit-il plus ?', RG, 28), 'stamp') + '</g>';
    return {
      html: A + B,
      tick(t, $) {
        const p = pr(t, k.quinze - 0.6, 1.4, E.io), h = $('heure'); if (h) h.innerHTML = horloge(46, 9 + 6 * p);
        const m = $('mat'), s = $('soir'); if (m) { m.style.opacity = t > k.matin && p < 0.5 ? 1 : 0; s.style.opacity = p >= 0.5 ? 1 : 0; }
        niveau($, 's1', 0.64 * pr(t, k.albert, 1.6), tel ? 400 : 330);
      },
    };
  };

  /* 2. Le cuisinier, son plan de travail, et les tableaux qui s'empilent jusqu'à 127 000. */
  plans['Le plan de travail'] = ({ k, W, H, tel }) => {
    const ty = tel ? 500 : 380, cx = tel ? 240 : 420, tw = tel ? 440 : 640, sh = tel ? 300 : 300;
    const outils = L('M-30 6L18-42', U('acier'), 7) + [0, 1, 2].map((i) => EL(28, -52, 8 + i * 5, 20, 'none', `stroke="${U('acier')}" stroke-width="3" transform="rotate(45 28 -52)"`)).join('') + L('M-34 10l14-14', U('bois'), 13) + F('M-4 6L34-30 48-20 14 8Z', U('acier'), ct(2));
    const bulles = [-22, 18].map((x, i) => G(x, -20 - i * 26, R(-34, -18, 68, 34, i ? '#bff0d8' : '#ddd0ff', `rx="12" ${ct(2.5)}`) + lignes(-22, -8, 44, 2, 10))).join('');
    const reflex = C(0, -34, 26, '#fff', ct(3)) + C(-24, -24, 18, '#fff', ct(3)) + C(24, -24, 18, '#fff', ct(3)) + R(-26, -30, 52, 22, '#fff') + T(0, -24, '…', { s: 28, f: INK }) + C(-14, 6, 7, '#fff', ct(2.5)) + C(-22, 20, 4, '#fff', ct(2));
    const poses = [[k.outils, -0.4, G(0, -16, outils), 'Outils', AM], [k.consignes, -0.16, G(0, -38, feuille(108, 60, { f: '#ffe880' }) + C(0, -30, 8, RG, ct(2.5)) + lignes(-40, -14, 80, 3, 13)), 'Consignes', RG], [k.conv, 0.08, G(0, -6, bulles), 'Conversation', VI], [k.reflex, 0.33, G(0, -28, reflex), 'Réflexions', TQ]];
    const piles = many(36, (i) => { const col = i % 4, x = cx - tw / 2 + (tel ? 70 : 120) + col * ((tw - (tel ? 140 : 240)) / 3), y = ty - 30 - Math.floor(i / 4) * 17, a = i < 3 ? k.tableau + i * (k.autre - k.tableau) / 2 : k.depart + 1 + (i - 3) * (k.cent - k.depart - 0.8) / 33; return IN(x + ((i * 37) % 13) - 6, y, a, `<g transform="rotate(${((i * 29) % 11) - 5})">${stock(tel ? 88 : 108, 50)}</g>`, 'drop'); });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.apportent - 0.4}">`
        + qui(tel ? 240 : 420, ty + 20, tel ? 230 : 236, k.cuisinier - 0.6, 'chef', '') + '</g>'
        + IN(cx, ty, 0.1, table(tw), 'rise')
        + IN(cx, tel ? 112 : 100, k.cuisinier, tag(tel ? 'Un cuisinier devant|son plan de travail' : 'Un cuisinier devant son plan de travail', TQ, 24), 'pop', { z: k.window - 0.3 })
        + IN(cx, tel ? 130 : 116, k.window - 0.2, terme('Context window', 'tout ce qui est posé sur la table', tel ? 420 : 440), 'stamp', { z: k.depart - 0.3 })
        + poses.map(([a, dx, obj, nom, c]) => `<g data-fx="fade" data-a="0" data-z="${k.tableau - 0.2}">${IN(cx + dx * tw * (tel ? 1.05 : 0.95), ty - 12, a, obj, 'drop')}${IN(cx + dx * tw * (tel ? 1.05 : 0.95), ty + (tel ? 70 + (dx === -0.16 || dx === 0.33 ? 36 : 0) : 66), a + 0.2, tag(nom, c, 19), 'pop')}</g>`).join('')
        + IN(cx, ty - 120, k.restent, tag('Elles restent là', TQ, 20), 'pop', { z: k.apportent })
        + piles
        + IN(cx, tel ? 580 : 490, k.apportent, tag(tel ? 'Tout ce que les outils|lui apportent' : 'Tout ce que les outils lui apportent', AM, 22), 'pop', { z: k.personne - 0.3 })
        + IN(cx, tel ? 124 : 104, k.depart, `<g data-id="cpt">${R(-170, -44, 340, 88, '#1c1240', `rx="18" stroke="${AM}" stroke-width="4"`)}<text data-id="nb" x="0" y="12" font-size="40" font-weight="900" fill="#ffd9a0" text-anchor="middle">10 000 tokens</text></g>`, 'stamp')
        + IN(cx, tel ? 200 : 178, k.quarante, tag('40 étapes plus tard', VI, 22), 'pop', { z: k.personne - 0.3 })
        + IN(cx, tel ? 210 : 182, k.personne, tag(tel ? 'Personne n’a écrit ça :|des résultats empilés' : 'Personne n’a écrit ça : des résultats empilés', RG, 22), 'stamp')
        + `<g data-fx="fade" data-a="${k.apportent}">${tel ? G(452, 300, silo('s2', 40, 180)) : G(840, 430, silo('s2', 96, 300))}</g>`,
      tick(t, $) {
        const p = pr(t, k.depart + 1, k.cent - k.depart - 0.4, E.io), v = Math.round(lerp(10000, 127000, p) / 1000) * 1000;
        const x = $('nb'); if (x) { const s = `${String(v / 1000)}\u00a0000 tokens`; if (x.textContent !== s) x.textContent = s; }
        niveau($, 's2', 0.05 + 0.6 * p + 0.04 * pr(t, k.tableau, 1.5), tel ? 180 : 300);
      },
    };
  };

  /* 3. La note sous quarante tableaux ; les trois signes ; la table plus grande. */
  plans['Trop de papiers'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), h = des(21), cx = W / 2, cy = tel ? 370 : 296;
    const papiers = many(40, (i) => { const a = h() * Math.PI * 2, r = i < 12 ? h() * 0.35 : 0.3 + h() * 0.75, x = cx + Math.cos(a) * r * (tel ? 170 : 300), y = cy + Math.sin(a) * r * (tel ? 170 : 120);
      return IN(x, y, i < 22 ? 0.1 : k.sous - 0.4 + (i - 22) * 0.07, `<g transform="rotate(${n((h() - 0.5) * 50)})">${stock(tel ? 104 : 128, 82, i % 3 ? AM : '#b0641c')}</g>`, 'drop'); });
    const A = `<g data-fx="fade" data-a="0" data-z="${k.signes - 0.4}">`
      + IN(cx, cy, k.consigne - 0.3, note(tel ? 250 : 300, 110), 'pop')
      + `<g data-id="tas">${papiers}</g>`
      + IN(cx, cy, k.sous + 1.4, C(0, 0, 74, 'none', 'stroke="#ffe880" stroke-width="5" stroke-dasharray="14 10"') + T(0, 104, 'là-dessous', { s: 24, f: '#fff', p: `stroke="${INK}" stroke-width="5" paint-order="stroke"` }), 'pop', { z: k.rot - 0.3 })
      + IN(cx, tel ? 112 : 104, k.consigne, tag(tel ? 'La consigne est|toujours sur la table' : 'La consigne de Léon est toujours sur la table', VE, 23), 'pop', { z: k.sous })
      + IN(cx, tel ? 112 : 104, k.sous, tag('Sous 40 tableaux de stock', RG, 26), 'stamp', { z: k.encombree - 0.2 })
      + IN(cx, tel ? 120 : 110, k.encombree, tag(tel ? 'Table encombrée :|chaque papier|attire moins l’œil' : 'Plus la table est encombrée, moins chaque papier attire l’œil', VI, 22), 'pop', { z: k.rot - 0.3 })
      + IN(cx, tel ? 150 : 140, k.rot - 0.1, terme('Context rot', 'trop de papiers, moins d’attention', tel ? 420 : 460), 'stamp')
      + IN(cx, tel ? 590 : 500, k.avant, tag(tel ? 'Bien avant que la|table soit pleine' : 'Bien avant que la table soit pleine', AM, 23), 'rise') + '</g>';
    const signe = (i, a, titre, sous, c, ic) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 220 + i * 150 : 300, w = tel ? 430 : 266, hh = tel ? 128 : 250; return IN(x, y, a - 0.3, fiche(w, hh, c) + G(tel ? -150 : 0, tel ? 8 : -38, ic) + T(tel ? 44 : 0, tel ? -4 : 62, titre, { s: 28, f: c, w: 900, max: tel ? 290 : w - 20 }) + T(tel ? 44 : 0, tel ? 32 : 98, sous, { s: 20, f: INK, max: tel ? 300 : w - 20 }), 'rise'); };
    const B = `<g data-fx="fade" data-a="${k.signes - 0.3}" data-z="${k.grande - 0.4}">`
      + IN(cx, tel ? 112 : 112, k.signes - 0.1, tag('Trois signes', VI, 30), 'stamp')
      + signe(0, k.refait, 'Il refait', 'une recherche déjà faite', AM, AMB('spin', 90, 4, L('M-34 0a34 34 0 1 1 10 24', '#d9862c', 11) + F('M-48 14L-18 14-32 40Z', '#d9862c', ct(2.5))))
      + signe(1, k.oublie, 'Il oublie', 'une règle du début', RG, G(0, 0, `<g opacity=".6">${note(100, 66, { s: 19 })}</g>` + AMB('flick', 0.7, 1.4, T(34, -24, '?', { s: 52, f: RG, w: 900 }))))
      + signe(2, k.perime, 'Il s’appuie', 'sur un chiffre périmé', VI, F('M-42-30H18L46 0 18 30H-42Z', PAP, ct(3.5)) + C(24, 0, 6, INK) + T(-12, 9, '12 €', { s: 25, f: INK }) + L('M-38 3H12', RG, 6)) + '</g>';
    const C_ = `<g data-fx="fade" data-a="${k.grande - 0.3}">`
      + `<g data-id="grande">${G(0, 0, table(tel ? 300 : 420))}</g>`
      + many(44, (i) => { const x = cx + ((i % 11) - 5) * (tel ? 38 : 78) + ((i * 31) % 17) - 8, y = (tel ? 450 : 356) - Math.floor(i / 11) * 26 - ((i * 13) % 9); return IN(x, y, i < 16 ? k.grande - 0.2 : k.desordre - 0.9 + (i - 16) * 0.04, `<g transform="rotate(${((i * 47) % 41) - 20})">${stock(tel ? 60 : 92, 56)}</g>`, 'drop', { z: k.question - 0.4 }); })
      + IN(cx, tel ? 120 : 108, k.grande, tag('Une table plus grande ?', BL, 28), 'pop', { z: k.question - 0.3 })
      + IN(cx, tel ? 190 : 170, k.desordre, tag('Juste plus de désordre', RG, 26), 'stamp', { z: k.question - 0.3 })
      + IN(cx, tel ? 120 : 108, k.question, tag('« Est-ce que ça tient ? »', GR, 24), 'pop', { z: k.besoin - 0.5 })
      + IN(cx, tel ? 120 : 108, k.besoin - 0.4, tag(tel ? 'De quoi a-t-il besoin,|là, maintenant ?' : 'De quoi a-t-il besoin, là, maintenant ?', VE, 30), 'stamp')
      + IN(cx, tel ? 350 : 262, k.question, EL(0, 40, tel ? 160 : 190, 110, U('halo')) + note(tel ? 270 : 300, 110), 'pop') + '</g>';
    return {
      html: A + B + C_,
      tick(t, $) { const g = $('grande'); if (g) { const p = pr(t, k.grande + 0.4, 1.2, E.io); g.firstChild.setAttribute('transform', `translate(${cx} ${tel ? 478 : 384}) scale(${n(lerp(1, tel ? 1.5 : 2.1, p))} 1)`); } },
    };
  };

  /* 4. Le robot relit toute la table à chaque étape : les relectures s'additionnent. */
  plans['Relu à chaque étape'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const tx = tel ? 160 : 250, ty = tel ? 440 : 350;
    const tas = many(18, (i) => G((i % 3 - 1) * (tel ? 60 : 88) + ((i * 7) % 9) - 4, -30 - Math.floor(i / 3) * 24, `<g transform="rotate(${((i * 23) % 9) - 4})">${stock(tel ? 82 : 100, 46)}</g>`));
    const bx = tel ? 290 : 590, by = tel ? 560 : 420, hm = tel ? 270 : 290;
    const barre = (x, id, c, nom, val, a) => G(x, by, R(-38, -6, 76, 6, INK) + `<rect data-id="${id}" x="-34" y="0" width="68" height="0" rx="7" fill="${c}" ${ct(3.5)}/>` + T(0, 30, nom, { s: 21 })) + `<g data-id="v${id}" opacity="0">${T(0, 0, val, { s: 28, f: '#ffe9b0', w: 900 })}</g>`;
    const A = `<g data-fx="fade" data-a="0" data-z="${k.double - 0.4}">`
      + IN(W / 2, tel ? 108 : 100, k.paie - 0.6, tag(tel ? 'Ce désordre se paie' : 'Ce désordre se paie', RG, 28), 'stamp', { z: k.millions - 0.3 })
      + G(tx, ty, table(tel ? 270 : 340) + tas)
      + qui(tel ? 90 : 120, sol + (tel ? 80 : 60), tel ? 150 : 220, 0.2, 'robot', '')
      + `<g data-id="scan" opacity="0">${R(tel ? -140 : -180, -8, tel ? 280 : 360, 16, '#8ff4ff', 'rx="8" opacity=".75"')}${R(tel ? -140 : -180, -2, tel ? 280 : 360, 4, '#fff')}</g>`
      + IN(tx, tel ? 176 : 150, k.relit, `<g data-id="et">${R(-130, -30, 260, 60, '#1c1240', `rx="14" stroke="#8ff4ff" stroke-width="3.5"`)}<text data-id="ne" x="0" y="9" font-size="25" font-weight="800" fill="#cffaff" text-anchor="middle">Étape 1 : tout relu</text></g>`, 'pop')
      + `<g data-fx="fade" data-a="${k.fin - 0.2}">${barre(bx, 'b1', U('meule'), 'Sur la table', '127 000', k.fin)}${barre(bx + (tel ? 120 : 210), 'b2', U('fonte'), 'Tout relu', '≈ 2,8 M', k.additionne)}</g>`
      + IN(tel ? 350 : 700, tel ? 176 : 100, k.vingt, tag('Vingt fois plus', RG, tel ? 24 : 34, { tf: RG }), 'stamp') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.double - 0.3}" data-z="${k.cache - 0.3}">`
      + IN(W / 2, tel ? 130 : 120, k.double, tag('Double le nombre d’étapes…', VI, 26), 'pop')
      + [[k.double + 0.3, 40, 'étapes', tel ? 130 : 280, 1], [k.quatre - 0.3, 80, 'étapes', tel ? 350 : 660, 4]].map(([a, e, u, x, q]) => IN(x, sol - 10, a, many(q, (i) => G((i % 2) * (tel ? 58 : 74) - (q > 1 ? (tel ? 29 : 37) : 0), -Math.floor(i / 2) * (tel ? 104 : 116), K(0, -48, 1, many(5, (j) => G(0, 40 - j * 18, EL(0, 0, tel ? 26 : 32, 11, U('laiton'), ct(2.5))))))), 'drop') + IN(x, sol + 36, a, tag(`${e} ${u}`, INK, 23), 'pop')).join('')
      + IN(W / 2, tel ? 220 : 220, k.quatre, tag(tel ? '… et tu paies à peu|près quatre fois plus' : '… et tu paies à peu près quatre fois plus', RG, 25), 'stamp') + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.cache - 0.2}">`
      + IN(W / 2, tel ? 130 : 110, k.cache, tag(tel ? 'Le cache baisse le|prix de la relecture' : 'Le cache baisse le prix de la relecture', VE, 26), 'pop')
      + IN(tel ? 240 : 730, tel ? 250 : 250, k.cache + 0.4, F('M-90-50H40L90 0 40 50H-90Z', PAP, ct(4)) + C(52, 0, 9, INK) + T(-26, 14, 'prix ↓', { s: 40, f: VE, w: 900 }), 'droite')
      + G(tel ? 240 : 360, tel ? 500 : 380, table(tel ? 400 : 460) + tas.replace(/translate\(/g, 'translate('))
      + IN(W / 2, tel ? 660 : 506, k.toujours - 0.5, tag(tel ? 'Les papiers, eux,|sont toujours là' : 'Les papiers, eux, sont toujours sur la table', AM, 25), 'stamp') + '</g>';
    return {
      html: A + B + Cq,
      tick(t, $) {
        const s = $('scan'); if (s) { const u = (t - k.relit + 0.4) / 0.85, p = u - Math.floor(u); s.style.opacity = u > 0 && t < k.vingt ? 0.9 : 0; s.setAttribute('transform', `translate(${tx} ${n(lerp(ty - 180, ty - 10, p))})`);
          const e = $('ne'); if (e) { const s2 = `Étape ${Math.max(1, Math.min(40, Math.floor(u) + 1 + Math.floor(Math.max(0, t - k.fin) * 12)))} : tout relu`; if (e.textContent !== s2) e.textContent = s2; } }
        [['b1', 0.05, k.fin, 1.0], ['b2', 1, k.additionne, k.millions - k.additionne]].forEach(([id, v, a, d], i) => { const b = $(id); if (!b) return; const h = Math.max(0, v * hm * pr(t, a, d, E.io)); b.setAttribute('y', n(-h - 6)); b.setAttribute('height', n(h)); const x = $('v' + id); x.setAttribute('transform', `translate(${bx + i * (tel ? 120 : 210)} ${n(by - h - 20)})`); x.style.opacity = cl((t - a - d * 0.8) / 0.3); });
      },
    };
  };

  /* 5. Réduire à la source : le rouleau de trois mille lignes, la fiche d'une ligne, le placard, la balance. */
  plans['Ne pas tout sortir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const outil = R(-70, -120, 140, 120, U('acier'), `rx="16" ${ct(4)}`) + R(-48, -100, 96, 44, '#1c1240', `rx="7" ${ct(2.5)}`) + T(0, -70, 'stock', { s: 24, f: '#8ff4ff' }) + C(-30, -28, 11, RG, ct(2.5)) + C(6, -28, 11, U('laiton'), ct(2.5));
    const lg_ = (w, q) => many(q, (i) => R(-w / 2 + 14, i * 17 + 12, w * [0.8, 0.55, 0.7, 0.62][i % 4], 7, i === 3 || i === 9 || i === 15 ? RG : '#b09a88', 'rx="3"'));
    const A = `<g data-fx="fade" data-a="0" data-z="${k.fichier - 0.4}">`
      + IN(W / 2, tel ? 108 : 98, k.simple, tag(tel ? 'Le plus simple :|ne pas poser ce|qui ne sert pas' : 'Le plus simple : ne pas poser ce qui ne sert pas', VE, 23), 'pop', { z: k.couper - 0.3 })
      + G(tel ? 90 : 170, sol, K(0, 0, tel ? 0.8 : 1, outil))
      + `<g data-fx="fade" data-a="${k.outil - 0.2}" data-z="${k.produit - 0.3}"><g data-id="rouleau">${R(tel ? -90 : -110, 0, tel ? 180 : 220, 330, U('papier'), ct(3.5))}${lg_(tel ? 180 : 220, 18)}</g></g>`
      + IN(tel ? 370 : 590, tel ? 270 : 220, k.outil + 0.5, tag('3 000 lignes', RG, 30, { tf: RG }), 'stamp', { z: k.produit - 0.3 })
      + IN(tel ? 370 : 590, tel ? 350 : 310, k.trois, tag('L’agent en lisait 3', VI, 22), 'pop', { z: k.produit - 0.3 })
      + qui(tel ? 394 : 800, sol + (tel ? 60 : 50), tel ? 150 : 230, k.outil, 'robot', '')
      + IN(tel ? 190 : 420, tel ? 340 : 290, k.produit, dit('Le prix du|reblochon ?', 'd', 22, TQ), 'pop', { z: k.couper - 0.3 })
      + IN(tel ? 210 : 440, tel ? 430 : 370, k.ligne - 0.2, fiche(tel ? 220 : 280, 70, VE) + T(0, 16, 'reblochon : 1 ligne', { s: 22, f: INK, max: tel ? 200 : 260 }), 'droite', { z: k.couper - 0.3 })
      + IN(tel ? 260 : 450, tel ? 290 : 250, k.couper, `<g>${feuille(tel ? 280 : 320, 170)}${lignes(tel ? -120 : -140, -66, tel ? 240 : 280, 5, 16)}${L(`M${tel ? -140 : -160} 20l18 -9 18 9 18 -9 18 9 18 -9 18 9 18 -9 18 9 18 -9 18 9 18 -9 18 9 18 -9 18 9 18 -9`, RG, 4)}</g>`, 'drop')
      + IN(tel ? 260 : 450, tel ? 340 : 300, k.quarante, tag('40 lignes sur 3 000', RG, 28), 'stamp')
      + IN(W / 2, tel ? 130 : 108, k.sinon - 0.1, tag(tel ? 'Dis-le, sinon il croira|avoir tout vu' : 'Dis-le : sinon, il croira avoir tout vu', AM, 25), 'pop') + '</g>';
    const placard = R(-110, -300, 220, 300, U('bois'), `rx="10" ${ct(4.5)}`) + R(-94, -284, 188, 268, '#2a1408', ct(2.5)) + many(3, (i) => R(-94, -200 + i * 84, 188, 10, U('bois'), ct(2))) + R(-124, -318, 248, 24, U('bois'), `rx="6" ${ct(3.5)}`) + R(-214 + 100, -286, 26, 268, U('tiroir'), ct(3));
    const dossier = R(-46, -76, 92, 76, '#e8b860', `rx="6" ${ct(3)}`) + lignes(-30, -62, 60, 4, 13) + T(0, -4, 'gros fichier', { s: 19, f: INK, max: 86 });
    const B = `<g data-fx="fade" data-a="${k.fichier - 0.3}" data-z="${k.pese - 0.5}">`
      + IN(W / 2, tel ? 112 : 100, k.placard - 0.5, tag('Laisse-le dans le placard', TQ, 26), 'pop', { z: k.programme - 0.2 })
      + G(tel ? 130 : 250, sol, K(0, 0, tel ? 0.9 : 1, placard))
      + IN(tel ? 130 : 250, sol - (tel ? 90 : 100), k.fichier, K(0, 0, 1.25, dossier), 'drop')
      + IN(W / 2, tel ? 112 : 100, k.programme - 0.1, tag(tel ? 'Un petit programme|va lire dedans' : 'Claude écrit un petit programme qui va lire dedans', VI, 23), 'pop')
      + `<g data-id="prog" opacity="0">${R(-52, -34, 104, 68, '#1c1240', `rx="12" stroke="#8ff4ff" stroke-width="4"`)}${T(0, 10, '>_', { s: 32, f: '#8ff4ff', p: 'font-family="monospace"' })}</g>`
      + G(tel ? 360 : 720, tel ? 540 : 400, table(tel ? 190 : 280))
      + IN(tel ? 360 : 720, tel ? 490 : 350, k.resultat - 0.1, fiche(tel ? 170 : 220, 68, VE) + T(0, 16, 'le résultat', { s: 24, f: INK }), 'drop')
      + IN(tel ? 360 : 720, tel ? 408 : 260, k.resultat + 0.3, tag('Seul lui arrive', VE, 21), 'pop') + '</g>';
    const poids = (w, h, txt, c) => R(-w / 2, -h, w, h, c, `rx="10" ${ct(3.5)}`) + T(0, -h / 2 + 7, txt, { s: 19, f: '#fff', max: w - 8 });
    const bx = tel ? 160 : 340, by = tel ? 420 : 340;
    const Cq = `<g data-fx="fade" data-a="${k.pese - 0.4}">`
      + IN(W / 2, tel ? 114 : 100, k.pese - 0.2, tag('Avant de couper, pèse', VI, 30), 'stamp')
      + G(tel ? 240 : 480, sol, L('M0 0V-40', U('laiton'), 20) + R(-70, -8, 140, 14, U('laiton'), `rx="6" ${ct(3)}`))
      + R((tel ? 240 : 480) - (tel ? 180 : 300), sol - 60, tel ? 360 : 600, 20, U('laiton'), `rx="9" ${ct(3.5)}`)
      + `<g data-id="gros">${poids(tel ? 150 : 220, tel ? 230 : 240, 'un seul poste', U('fonte'))}</g>`
      + IN(tel ? 310 : 580, sol - 60, k.pese + 0.2, poids(tel ? 76 : 100, 60, 'outils', BL), 'drop') + IN(tel ? 390 : 690, sol - 60, k.pese + 0.5, poids(tel ? 76 : 100, 46, 'échanges', VI), 'drop', { z: k.retire + 0.2 })
      + IN(tel ? 360 : 700, tel ? 260 : 220, k.retire, tag(tel ? 'Retire un morceau,|recompte' : 'Retire un morceau, recompte', TQ, 22), 'pop', { z: k.poste - 0.2 })
      + IN(tel ? 360 : 700, tel ? 340 : 290, k.sait, tag(tel ? 'tu sais ce|qu’il prend' : 'tu sais ce qu’il prend', TQ, 22), 'pop', { z: k.poste - 0.2 })
      + IN(tel ? 330 : 660, tel ? 300 : 240, k.poste, tag(tel ? 'Souvent, un seul|prend toute la place' : 'Souvent, un seul poste|prend toute la place', RG, 23), 'stamp') + '</g>';
    return {
      html: A + B + Cq,
      tick(t, $) {
        const r = $('rouleau'); if (r) { const p = pr(t, k.outil - 0.1, 1.5, E.out); r.setAttribute('transform', `translate(${tel ? 230 : 390} ${n(lerp(sol, tel ? 150 : 140, p))})`); }
        const g = $('prog'); if (g) { const p = pr(t, k.programme, 0.8, E.io), q = pr(t, k.resultat - 1, 0.9, E.io), x0 = tel ? 360 : 720, x1 = tel ? 150 : 270; g.style.opacity = t > k.programme - 0.1 ? 1 : 0; g.setAttribute('transform', `translate(${n(lerp(lerp(x0, x1, p), x0, q))} ${n((tel ? 300 : 210) + Math.sin(t * 5) * 4)})`); }
        const gros = $('gros'); if (gros) gros.setAttribute('transform', `translate(${tel ? 150 : 310} ${sol - 60}) scale(1 ${n(pr(t, k.pese, 0.7, E.back) * (1 + 0.02 * Math.sin(t * 3)))})`);
      },
    };
  };

  /* 6. Le commis lit les soixante fiches à sa propre table et rapporte une phrase. */
  plans['Confier au commis'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const a = tel ? [120, 470] : [210, 380], b = tel ? [356, 300] : [720, 300];
    const fiches = many(60, (i) => { const x = b[0] + ((i % 6) - 2.5) * (tel ? 28 : 40), y = b[1] - 26 - Math.floor(i / 6) * (tel ? 10 : 12) - (i % 2) * 3; return IN(x, y, k.soixante - 0.4 + i * 0.03, `<g data-id="f${i}">${R(tel ? -13 : -18, -14, tel ? 26 : 36, 20, U('papier'), `rx="2" ${ct(1.5)}`)}${L(tel ? 'M-7-7h14' : 'M-11-7h22', '#b09a88', 2)}</g>`, 'drop'); });
    const A = `<g data-fx="fade" data-a="0" data-z="${k.part - 0.4}">`
      + IN(W / 2, tel ? 108 : 98, k.lire - 0.4, tag(tel ? 'Parfois, il faut|vraiment tout lire' : 'Parfois, il faut vraiment tout lire', AM, 24), 'pop', { z: k.commis - 0.3 })
      + G(a[0], a[1], table(tel ? 220 : 330)) + G(b[0], b[1], table(tel ? 230 : 300, 30))
      + qui(tel ? 100 : 90, sol + (tel ? 90 : 60), tel ? 140 : 220, 0.2, 'robot', '')
      + fiches
      + IN(b[0], tel ? 370 : 170, k.soixante, tag(tel ? '60 fiches|de fournisseurs' : '60 fiches de fournisseurs', VI, 20), 'pop', { z: k.commis - 0.2 })
      + qui(tel ? 420 : 900, tel ? 560 : sol + 50, tel ? 130 : 220, k.commis - 0.1, 'employe', '', { fx: 'droite' })
      + IN(b[0] - (tel ? 20 : 0), tel ? 370 : 134, k.sur - 0.2, tag('Sur sa propre table', TQ, 21), 'pop', { z: k.subagent - 0.3 })
      + IN(W / 2, tel ? 130 : 104, k.subagent - 0.2, terme('Subagent', 'il lit ailleurs, il rend l’essentiel', tel ? 420 : 440), 'stamp', { z: k.payees - 0.2 })
      + `<g data-id="phrase" opacity="0">${fiche(tel ? 210 : 260, 70, VE)}${T(0, 16, 'Le moins cher : …', { s: 22, f: INK })}</g>`
      + IN(W / 2, tel ? 120 : 102, k.payees, tag('Lues, et payées', RG, 26), 'pop')
      + [0, 1, 2].map((i) => IN(b[0] + (i - 1) * 46, tel ? 360 : 380, k.payees + i * 0.15, K(0, 0, 1.5, piece(14)), 'drop')).join('')
      + IN(W / 2, tel ? 186 : 166, k.reviendront, tag(tel ? 'Pas à repayer à|chaque étape' : 'Mais elles ne reviendront pas à chaque étape', VE, 23), 'stamp') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.part - 0.3}" data-z="${k.details - 0.4}">`
      + qui(tel ? 360 : 700, sol + (tel ? 50 : 50), tel ? 190 : 280, k.part - 0.2, 'employe', '')
      + qui(tel ? 100 : 220, sol + (tel ? 50 : 50), tel ? 180 : 260, k.part - 0.2, 'robot', '')
      + IN(tel ? 350 : 690, tel ? 280 : 150, k.part, dit('La conversation ?|Jamais vue.', 'd', 22, RG), 'pop', { z: k.explique - 0.1 })
      + IN(tel ? 150 : 270, tel ? 300 : 170, k.explique, dit(tel ? 'Voici le but,|les critères,|ce que j’attends.' : 'Voici le but, les critères,|et ce que j’attends.', 'g', 22, VE), 'pop')
      + IN(W / 2, tel ? 120 : 98, k.explique + 0.2, tag('Explique-lui bien', VI, 28), 'stamp') + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.details - 0.3}">`
      + IN(W / 2, tel ? 120 : 110, k.details, tag(tel ? 'Besoin des détails|pour décider ?' : 'Besoin des détails pour décider ?', AM, 26), 'pop')
      + IN(W / 2, tel ? 300 : 260, k.details + 0.5, fiche(tel ? 340 : 420, 100, VE) + T(0, 18, 'Une phrase.', { s: 34, f: INK, w: 900 }), 'drop')
      + qui(tel ? 240 : 480, sol + (tel ? 50 : 56), tel ? 170 : 150, k.details, 'robot', '')
      + IN(tel ? 400 : 700, tel ? 300 : 260, k.suffira, ko(36), 'stamp')
      + IN(W / 2, tel ? 390 : 366, k.suffira, tag('ne suffira pas', RG, 26, { tf: RG }), 'stamp') + '</g>';
    return {
      html: A + B + Cq,
      tick(t, $) { const p = $('phrase'); if (p) { const q = pr(t, k.revient - 0.3, 1.3, E.io); p.style.opacity = t > k.revient - 0.3 ? 1 : 0; p.setAttribute('transform', `translate(${n(lerp(b[0], a[0] + (tel ? 20 : 50), q))} ${n(lerp(b[1] - 60, a[1] - 46, q) - Math.sin(q * Math.PI) * 90)}) rotate(${n(Math.sin(q * Math.PI) * -10)})`); } },
    };
  };

  /* 7. Les vieux résultats partent à la corbeille ; les décisions restent. */
  plans['Jeter les épluchures'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ty = tel ? 440 : 360, cx = tel ? 240 : 420;
    const vieux = many(12, (i) => `<g data-id="v${i}">${stock(tel ? 74 : 96, 54, '#b0641c')}</g>`);
    const garde = (txt, c) => feuille(tel ? 192 : 200, 72, { f: c }) + T(0, -3, txt, { s: 19, f: INK, max: tel ? 182 : 190 }) + T(0, 22, 'décision', { s: 19, f: GR });
    const A = `<g data-fx="fade" data-a="0" data-z="${k.nettoyage - 0.4}">`
      + IN(W / 2, tel ? 108 : 100, k.deja - 0.6, tag(tel ? 'Et ce qui est déjà|sur la table ? Jeter.' : 'Et ce qui est déjà sur la table ? Jeter.', VI, 25), 'pop', { z: k.editing - 0.3 })
      + G(cx, ty, table(tel ? 450 : 640))
      + `<g data-fx="fade" data-a="0">${vieux}</g>`
      + IN(tel ? 100 : 320, tel ? 196 : 154, k.neuf - 0.3, horloge(36, 9) + G(0, 60, tag('9 h', BL, 20)), 'pop', { z: k.editing - 0.3 })
      + IN(tel ? 380 : 540, tel ? 196 : 154, k.quinze - 0.3, horloge(36, 3) + G(0, 66, tag('15 h', RG, 20)), 'pop', { z: k.editing - 0.3 })
      + IN(cx, tel ? 298 : 256, k.quinze + 0.3, tag('Ne vaut plus rien', RG, 24), 'stamp', { z: k.api - 0.2 })
      + G(tel ? 410 : 860, sol + (tel ? 60 : 40), K(0, 0, tel ? 0.8 : 1, corbeille()))
      + `<g data-id="balai" opacity="0">${L('M0-130V-30', U('bois'), 13)}${R(-34, -34, 68, 18, U('fonte'), `rx="5" ${ct(3)}`)}${many(9, (i) => L(`M${-30 + i * 7.5} -18l${(i - 4) * 2} 30`, '#ffd27a', 4.5))}</g>`
      + IN(W / 2, tel ? 122 : 106, k.editing - 0.2, terme('Context editing', 'l’API efface les vieux résultats', tel ? 420 : 460), 'stamp')
      + [['Fournisseur choisi', '#bff0d8', -1], ['Commande validée', '#ddd0ff', 1]].map(([txt, c, s]) => IN(cx + s * (tel ? 102 : 120), ty - 46, k.decisions - 0.3, garde(txt, c), 'drop')).join('')
      + IN(cx, tel ? 296 : 220, k.decisions, tag('Les décisions restent, mot pour mot', VE, 22), 'pop', { z: k.question - 0.2 })
      + IN(cx, tel ? 296 : 220, k.question, tag(tel ? 'Il voit qu’il avait|posé la question' : 'Il voit encore qu’il avait posé la question', TQ, 22), 'pop', { z: k.reposer - 0.1 })
      + IN(cx, tel ? 296 : 220, k.reposer, tag('Il peut la reposer', TQ, 26), 'stamp')
      + qui(tel ? 90 : 60, sol + (tel ? 100 : 56), tel ? 120 : 160, k.question - 0.4, 'robot', '') + '</g>';
    const ligne = (i, c) => R(-150, i * 40, 300, 32, c, `rx="7" ${ct(2.5)}`) + lignes(-134, i * 40 + 11, 220, 1);
    const B = `<g data-fx="fade" data-a="${k.nettoyage - 0.3}" data-z="${k.clair - 1}">`
      + IN(W / 2, tel ? 118 : 104, k.nettoyage, tag(tel ? 'Chaque nettoyage fait|relire ce qui suit' : 'Chaque nettoyage oblige à relire ce qui suit', VI, 24), 'pop', { z: k.miette - 0.3 })
      + IN(tel ? 190 : 380, tel ? 200 : 180, k.nettoyage, ligne(0, PAP) + ligne(1, '#ffd0d8') + ligne(2, PAP) + ligne(3, PAP) + ligne(4, PAP), 'rise', { z: k.miette - 0.3 })
      + IN(tel ? 380 : 620, tel ? 300 : 300, k.tarif - 0.2, L('M0-60V60', RG, 9) + F('M-18 50L0 80 18 50Z', RG) + G(0, 110, tag('plein tarif', RG, 24, { tf: RG })), 'drop', { z: k.miette - 0.3 })
      + IN(W / 2, tel ? 118 : 104, k.miette, tag('Pas chaque miette', RG, 26), 'pop', { z: k.rarement - 0.1 })
      + IN(W / 2, tel ? 118 : 104, k.rarement, tag(tel ? 'Rarement, et|beaucoup à la fois' : 'Rarement, et beaucoup à la fois', VE, 30), 'stamp')
      + `<g data-fx="fade" data-a="${k.miette - 0.3}">${many(14, (i) => IN((tel ? 60 : 200) + (i * (tel ? 97 : 151)) % (tel ? 360 : 560), 230 + (i * 53) % (tel ? 260 : 150), k.miette - 0.2 + i * 0.03, R(-7, -5, 14, 10, U('papier'), ct(1.5)), 'pop', { z: k.rarement + 0.6 }))}</g>`
      + IN(W / 2, sol, k.rarement + 0.4, K(0, 0, 1.7, corbeille()), 'rise') + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.clair - 0.9}">`
      + IN(W / 2, tel ? 130 : 110, k.clair - 0.6, tag('Ça sert à y voir clair', VE, 30), 'stamp')
      + G(cx, ty, table(tel ? 420 : 560)) + IN(cx - (tel ? 104 : 110), ty - 46, k.clair - 0.5, note(tel ? 196 : 200, 78, { s: 19 }), 'pop') + IN(cx + (tel ? 100 : 120), ty - 46, k.clair - 0.3, garde('Fournisseur choisi', '#bff0d8'), 'pop')
      + IN(W / 2, tel ? 560 : 500, k.facture, tag(tel ? 'Pour la facture :|regarde d’abord ailleurs' : 'Pour la facture, regarde d’abord ailleurs', AM, 24), 'stamp') + '</g>';
    return {
      html: A + B + Cq,
      tick(t, $) {
        for (let i = 0; i < 12; i++) { const v = $('v' + i); if (!v) continue; const x0 = cx + ((i % 6) - 2.5) * (tel ? 72 : 100), y0 = ty - 36 - Math.floor(i / 6) * 52, a = k.api + 0.2 + i * 0.16, p = pr(t, a, 0.9, E.io), bx = tel ? 410 : 860, by = sol - (tel ? 20 : 60);
          v.setAttribute('transform', `translate(${n(lerp(x0, bx, p))} ${n(lerp(y0, by, p) - Math.sin(p * Math.PI) * 100)}) rotate(${n(((i * 23) % 11) - 5 + p * 200)}) scale(${n(1 - 0.6 * p)})`); v.style.opacity = 1 - cl((p - 0.85) / 0.15); }
        const b = $('balai'); if (b) { const u = (t - k.api) / 2.4; b.style.opacity = u > 0 && u < 1 ? 1 : 0; b.setAttribute('transform', `translate(${n(lerp(tel ? 20 : 100, tel ? 420 : 760, E.io(cl(u))))} ${ty - 20}) rotate(${n(Math.sin(t * 9) * 16)})`); }
      },
    };
  };

  /* 8. La presse à résumés ; le résumé qui perd l'allergie ; ce qui doit survivre. */
  plans['Résumer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const presse = R(-130, -20, 260, 24, U('cuivre'), `rx="7" ${ct(3.5)}`) + [-108, 86].map((x) => R(x, -260, 22, 244, U('bois'), ct(3))).join('') + R(-134, -280, 268, 30, U('bois'), `rx="8" ${ct(4)}`);
    const plateau = `<g data-id="vis">${R(-9, -130, 18, 130, U('acier'), ct(2.5))}${many(5, (i) => L(`M-9 ${-122 + i * 24}l18 10`, '#3c4366', 2.5))}${R(-82, -6, 164, 24, U('bois'), `rx="5" ${ct(3.5)}`)}</g>`;
    const A = `<g data-fx="fade" data-a="0" data-z="${k.agence - 0.4}">`
      + IN(cx, tel ? 108 : 96, k.resumer, tag('Deuxième solution : résumer', VI, 26), 'pop', { z: k.compaction - 0.4 })
      + G(tel ? 240 : 380, sol, presse)
      + `<g data-id="tas">${many(9, (i) => G((tel ? 240 : 380) + (i % 2) * 8 - 4, sol - 30 - i * 13, stock(150, 14)))}</g>`
      + G(tel ? 240 : 380, 0, plateau)
      + `<g data-id="page" opacity="0">${fiche(150, 180, VE)}${T(0, -46, 'Résumé', { s: 25, f: INK, w: 900 })}${lignes(-55, -24, 110, 6, 16)}</g>`
      + IN(cx, tel ? 124 : 104, k.compaction - 0.2, terme('Compaction', 'toute la matinée, en une page', tel ? 400 : 420), 'stamp')
      + IN(tel ? 240 : 730, tel ? 200 : 200, k.page, tag(tel ? 'et on continue' : 'une page,|et on continue', VE, 24), 'pop', { z: tel ? k.compaction : null }) + '</g>';
    const crevette = (s) => `<g transform="scale(${s})">${L('M-16 8C-30-12-6-30 14-18C26-10 22 6 10 8', INK, 17)}${L('M-16 8C-30-12-6-30 14-18C26-10 22 6 10 8', '#ff8a6a', 11)}${L('M-10-14l6 12M4-20l1 12', '#fff', 2.5)}${L('M-16 8l-10 6M-16 8l-2 12M10 8l-8 10', '#ff8a6a', 4)}${C(14, -12, 2.5, INK)}</g>`;
    const plat = EL(0, 30, 120, 40, U('acier'), ct(4)) + EL(0, 22, 98, 30, '#dff4ff', ct(2.5)) + [[-50, 14], [0, 26], [52, 12], [-14, 2], [26, 0]].map(([x, y], i) => G(x, y, crevette(i > 2 ? 0.9 : 1.15))).join('');
    const B = `<g data-fx="fade" data-a="${k.agence - 0.3}" data-z="${k.suffit - 0.5}">`
      + IN(cx, tel ? 104 : 94, k.agence, tag('Une agence de voyages', TQ, 24), 'pop', { z: k.agent - 0.3 })
      + qui(tel ? 86 : 110, sol + (tel ? 90 : 56), tel ? 150 : 250, k.agence, 'client', '')
      + qui(tel ? 404 : 850, sol + (tel ? 90 : 56), tel ? 150 : 240, k.agence + 0.4, 'robot', '')
      + IN(tel ? 110 : 160, tel ? 250 : 210, k.quatrieme, dit(tel ? 'Je suis allergique|aux crustacés.' : 'Je suis allergique|aux crustacés.', 'g', 22, RG), 'pop', { z: k.soir - 0.3 })
      + IN(tel ? 260 : 480, tel ? 360 : 290, k.agent - 0.1, fiche(tel ? 340 : 360, 140, AM) + T(0, -24, 'Le résumé', { s: 21, f: GR }) + T(0, 14, 'La cliente cherche', { s: 27, f: INK }) + T(0, 46, 'un bon restaurant.', { s: 27, f: INK }), 'drop', { z: k.soir - 0.2 })
      + IN(cx, tel ? 130 : 106, k.soir, tag('Le soir…', VI, 28), 'pop')
      + G(cx, tel ? 420 : 380, table(tel ? 300 : 380))
      + IN(cx, tel ? 370 : 330, k.fruits - 0.4, plat, 'drop')
      + IN(cx, tel ? 240 : 200, k.fruits, tag(tel ? 'Plateau de fruits|de mer réservé !' : 'Plateau de fruits de mer réservé !', RG, 27), 'stamp', { z: k.bien - 0.2 })
      + IN(tel ? 240 : 480, tel ? 210 : 190, k.bien, fiche(tel ? 360 : 420, 100, AM) + T(0, -8, 'Très bien écrit. Il disait juste :', { s: 20, f: GR, max: 340 }) + T(0, 28, '« cherche un bon restaurant »', { s: 24, f: INK, max: tel ? 330 : 390 }), 'drop') + '</g>';
    const items = [['La santé', k.sante], ['Le budget', k.budget], ['Les dates', k.dates], ['Les refus', k.refus]];
    const Cq = `<g data-fx="fade" data-a="${k.suffit - 0.4}" data-z="${k.teste - 0.4}">`
      + IN(cx, tel ? 116 : 100, k.suffit - 0.2, tag(tel ? '« Résume la conversation » :|ça ne suffit pas' : '« Résume la conversation » : ça ne suffit pas', RG, 25), 'pop', { z: k.survivre - 0.2 })
      + IN(cx, tel ? 116 : 100, k.survivre - 0.1, tag('Dis ce qui doit survivre', VE, 30), 'stamp')
      + IN(cx, tel ? 370 : 300, k.suffit + 0.3, fiche(tel ? 400 : 480, tel ? 380 : 320, VE), 'rise')
      + items.map(([txt, a], i) => IN(cx - (tel ? 110 : 130), (tel ? 236 : 178) + i * (tel ? 76 : 66), a, ok(25), 'stamp') + IN(cx + (tel ? 40 : 40), (tel ? 246 : 188) + i * (tel ? 76 : 66), a - 0.15, T(0, 0, txt, { s: 32, f: INK, w: 900 }), 'fade')).join('')
      + IN(cx, tel ? 610 : 490, k.refus + 0.5, tag('Mot pour mot', VI, 26), 'stamp') + '</g>';
    const D = `<g data-fx="fade" data-a="${k.teste - 0.3}">`
      + IN(cx, tel ? 112 : 100, k.teste, tag(tel ? 'Teste-le sur de|vraies conversations' : 'Teste-le sur de vraies conversations', VI, 26), 'pop')
      + IN(tel ? 120 : 280, tel ? 340 : 290, k.teste + 0.2, feuille(tel ? 200 : 250, 260) + T(0, -96, 'Avant', { s: 25, f: INK, w: 900 }) + [0, 1, 2, 3, 4].map((i) => ok(13).replace(/^/, '') && G(tel ? -70 : -90, -54 + i * 40, ok(13)) + R(tel ? -44 : -62, -60 + i * 40, tel ? 110 : 150, 10, '#b09a88', 'rx="4"')).join(''), 'gauche')
      + IN(tel ? 360 : 680, tel ? 340 : 290, k.teste + 0.5, feuille(tel ? 200 : 250, 260) + T(0, -96, 'Après', { s: 25, f: INK, w: 900 }) + [0, 1, 2, 3, 4].map((i) => (i === 1 || i === 3 ? '' : G(tel ? -70 : -90, -54 + i * 40, ok(13)) + R(tel ? -44 : -62, -60 + i * 40, tel ? 110 : 150, 10, '#b09a88', 'rx="4"'))).join(''), 'droite')
      + [1, 3].map((i, j) => IN(tel ? 360 : 680, (tel ? 286 : 236) + i * 40, k.manque + j * 0.25, R(tel ? -82 : -104, -15, tel ? 164 : 208, 30, '#ffe0e4', `rx="6" stroke="${RG}" stroke-width="3" stroke-dasharray="8 6"`) + T(0, 7, 'manque', { s: 20, f: RG }), 'stamp')).join('')
      + IN(cx, tel ? 530 : 466, k.perdre - 0.2, tag('1. Ne rien perdre', VE, 26), 'stamp') + IN(cx, tel ? 598 : 512, k.raccourcir - 0.2, tag('2. Ensuite, raccourcir', GR, 22), 'pop') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        const p = pr(t, k.page - 1.6, 1.4, E.io), v = $('vis'), tas = $('tas'), pg = $('page');
        const q = pr(t, k.page, 0.9, E.io);
        if (v) v.setAttribute('transform', `translate(0 ${n(lerp(sol - 190, sol - 56, p * (1 - q)))})`);
        if (tas) tas.style.opacity = 1 - cl((p - 0.7) / 0.3);
        if (pg) { pg.style.opacity = cl((p - 0.7) / 0.3); pg.setAttribute('transform', `translate(${n(lerp(tel ? 240 : 380, tel ? 240 : 580, q))} ${n(lerp(sol - 40, tel ? 300 : 320, q))}) scale(${n(lerp(0.5, 1, q))})`); }
      },
    };
  };

  /* 9. Le silo garde de la place pour la réponse, le gros résultat et le résumé. */
  plans['Avant que ça déborde'] = ({ k, W, H, tel }) => {
    const base = tel ? 610 : 480, hh = tel ? 420 : 308, sx = tel ? 130 : 300, w = tel ? 150 : 180;
    const y = (p) => base - 18 - p * hh;
    const bande = (p0, p1, c, txt, a) => IN(sx, (y(p0) + y(p1)) / 2, a, R(-w / 2 + 4, -(p1 - p0) * hh / 2 + 2, w - 8, (p1 - p0) * hh - 4, c, `rx="5" ${ct(2.5)}`) + T(0, 7, txt, { s: 20, max: w - 16 }), 'etire');
    const tx = tel ? 345 : 590;
    return {
      html: G(sx, base, silo('s9', w, hh))
        + bande(0.86, 1, AM, 'réponse', k.reponse - 0.3) + bande(0.72, 0.86, '#c2496f', 'gros résultat', k.gros - 0.3) + bande(0.6, 0.72, TQ, 'résumé', k.resume - 0.4)
        + IN(W / 2, tel ? 110 : 88, k.quand, tag('Quand résumer ?', VI, 30), 'pop', { z: k.tot - 0.3 })
        + IN(tx, tel ? 220 : 180, k.dernier - 0.4, tag(tel ? 'Pas au|dernier moment' : 'Pas au dernier moment', RG, 25), 'stamp', { z: k.tot - 0.3 })
        + IN(tx, tel ? 330 : 280, k.reponse - 0.2, tag(tel ? 'Garde de|la place' : 'Garde de la place', VE, 28), 'pop', { z: k.tot - 0.3 })
        + IN(W / 2, tel ? 110 : 88, k.tot, tag('Ni trop tôt', VI, 30), 'pop', { z: k.maximum - 0.3 })
        + IN(tx, tel ? 240 : 220, k.tot + 0.4, tag(tel ? 'Chaque résumé|relit toute la table' : 'Chaque résumé relit toute la table', AM, 22), 'pop', { z: k.maximum - 0.3 })
        + [0, 1, 2, 3].map((i) => IN(tx - 66 + i * 44, tel ? 340 : 330, k.paie - 0.5 + i * 0.15, K(0, 0, 1.4, piece(14)), 'drop', { z: k.maximum - 0.3 })).join('')
        + IN(W / 2, tel ? 110 : 88, k.maximum, tag(tel ? 'Un maximum,|pas un objectif' : 'Ce calcul donne un maximum, pas un objectif', RG, 24), 'stamp')
        + DRAW(`M${sx - w / 2 - 22} ${y(0.6)}H${sx + w / 2 + 22}`, '#ff6a7e', 6, k.maximum, 0.6)
        + IN(tx, y(0.6), k.objectif - 0.2, tag('maximum', RG, 22), 'gauche')
        + IN(tx, tel ? 440 : 340, k.moitie, tag(tel ? 'À moitié vide :|on y voit clair' : 'À moitié vide : on y voit clair', VE, 23), 'pop')
        + qui(tel ? 400 : 830, base + (tel ? 40 : 30), tel ? 140 : 230, k.clair - 0.8, 'robot', ''),
      tick(t, $) {
        let p = 0.58 * pr(t, k.quand - 0.5, 2, E.io);
        p = lerp(p, 0.4, pr(t, k.moitie - 0.6, 1.4, E.io));
        niveau($, 's9', p + Math.sin(t * 2) * 0.004, hh);
      },
    };
  };

  /* 10. La nuit passe, le résumé s'envole : le carnet rangé chez toi. */
  plans['Le carnet'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const A = `<g data-fx="fade" data-a="0" data-z="${k.entretient - 0.4}">`
      + IN(tel ? 390 : 830, tel ? 170 : 150, 0.1, C(0, 0, 52, U('aube'), ct(4)) + L('M-52 20H52M-40 36H40', '#1c1240', 4), 'rise', { z: k.carnet })
      + IN(cx, tel ? 108 : 96, k.lendemain, tag('Le lendemain : une table vide', BL, 24), 'pop', { z: k.nuit - 0.4 })
      + G(tel ? 170 : 330, tel ? 460 : 370, table(tel ? 290 : 420))
      + qui(tel ? 386 : 640, sol + (tel ? 40 : 40), tel ? 170 : 250, k.lendemain, 'robot', '')
      + IN(tel ? 370 : 620, tel ? 290 : 170, k.oublie - 0.2, dit('Il a tout|oublié.', 'd', 24, RG), 'pop', { z: k.nuit - 0.6 })
      + `<g data-id="resume" opacity="0">${fiche(130, 150, VE)}${T(0, -30, 'Résumé', { s: 22, f: INK })}${lignes(-46, -10, 92, 5, 14)}</g>`
      + IN(cx, tel ? 108 : 96, k.nuit - 0.3, tag('Un résumé ne passe pas la nuit', RG, 23), 'stamp', { z: k.carnet - 0.2 })
      + IN(tel ? 110 : 160, sol, k.chez - 0.6, K(0, 0, tel ? 0.85 : 1, classeur()), 'gauche')
      + IN(tel ? 110 : 160, tel ? 332 : 178, k.chez, tag('Chez toi', AM, 24), 'pop', { z: k.memory })
      + `<g data-id="carnet" opacity="0">${carnet(tel ? 120 : 140, tel ? 150 : 170, 'Carnet')}</g>`
      + IN(tel ? 310 : 480, tel ? 360 : 226, k.lit, tag('Lu en arrivant', TQ, 23), 'pop') + IN(tel ? 310 : 480, tel ? 420 : 290, k.remplit, tag('Rempli en partant', VI, 23), 'pop')
      + IN(cx, tel ? 124 : 104, k.memory - 0.2, terme('Memory tool', 'un carnet, relu chaque matin', tel ? 400 : 420), 'stamp') + '</g>';
    const page = (w) => feuille(w, 250) + T(-w / 2 + 20, -92, 'Fournisseurs', { s: 25, f: INK, a: 'start', w: 900 }) + lignes(-w / 2 + 20, -74, w - 40, 1);
    const B = `<g data-fx="fade" data-a="${k.entretient - 0.3}" data-z="${k.code - 0.4}">`
      + IN(cx, tel ? 112 : 100, k.entretient, tag('Le carnet s’entretient', VI, 28), 'pop', { z: k.ajoute - 0.2 })
      + IN(cx, tel ? 320 : 280, k.entretient + 0.2, page(tel ? 400 : 440), 'rise')
      + IN(cx, tel ? 300 : 260, k.entretient + 0.4, T(0, 8, 'Le tomme : 14 € le kilo', { s: 27, f: INK, max: 380 }), 'fade', { z: k.remplace })
      + IN(cx, tel ? 300 : 260, k.prix - 0.1, DRAW(`M-180 0H180`, RG, 7, k.prix, 0.5), 'fade', { z: k.remplace })
      + IN(cx, tel ? 300 : 260, k.remplace, T(0, 8, 'La tomme : 16 € le kilo', { s: 27, f: VE, w: 900, max: 380 }), 'pop')
      + IN(cx, tel ? 470 : 450, k.remplace + 0.2, tag('On remplace la ligne', VE, 24), 'stamp', { z: k.ajoute - 0.2 })
      + IN(cx, tel ? 360 : 320, k.ajoute, T(0, 8, 'La tomme : 14 € le kilo', { s: 27, f: RG, w: 900, max: 380 }), 'gauche')
      + IN(cx, tel ? 120 : 104, k.ajoute, tag(tel ? 'Une autre ligne|à côté ?' : 'Une autre ligne à côté ?', RG, 27), 'pop')
      + IN(cx, tel ? 500 : 460, k.mauvaise - 0.4, tag('Un jour, il lira la mauvaise', RG, 25), 'stamp') + '</g>';
    const casier = (nom, c) => R(-64, -100, 128, 200, U('bois'), `rx="10" ${ct(4)}`) + R(-50, -86, 100, 40, PAP, `rx="6" ${ct(2.5)}`) + T(0, -59, nom, { s: 21, f: INK, max: 94 }) + G(0, 28, K(0, 0, 0.62, carnet(130, 160))) + C(48, 24, 7, U('laiton'), ct(2));
    const Cq = `<g data-fx="fade" data-a="${k.code - 0.3}" data-z="${k.mefie - 0.4}">`
      + IN(cx, tel ? 120 : 104, k.code, tag('C’est ton code qui les tient', VI, 26), 'pop')
      + [0, 1, 2].map((i) => IN((tel ? 84 : 250) + i * (tel ? 156 : 230), tel ? 340 : 290, k.code + 0.3 + i * 0.2, casier(`client ${'ABC'[i]}`), 'drop')).join('')
      + IN(cx, tel ? 490 : 440, k.client, tag('Un carnet par client', VE, 26), 'stamp')
      + IN(cx, tel ? 570 : 500, k.voisin - 0.3, tag('Jamais celui du voisin', RG, 24), 'pop')
      + IN(tel ? 162 : 365, tel ? 340 : 290, k.voisin, ko(30), 'stamp') + '</g>';
    const piege = feuille(tel ? 220 : 250, 90, { f: '#ffd0d8', c: RG, e: 5 }) + T(0, -6, 'Ordre piégé', { s: 27, f: RG, w: 900 }) + T(0, 26, 'noté au carnet', { s: 20, f: INK });
    const D = `<g data-fx="fade" data-a="${k.mefie - 0.3}">`
      + IN(cx, tel ? 112 : 98, k.mefie, tag(tel ? 'Méfie-toi de ce|qu’on y écrit' : 'Méfie-toi aussi de ce qu’on y écrit', AM, 27), 'pop')
      + IN(tel ? 240 : 240, tel ? 290 : 280, k.mefie + 0.3, K(0, 0, tel ? 1.5 : 1.7, carnet(120, 160)), 'rise')
      + IN(tel ? 250 : 250, tel ? 300 : 290, k.piege - 0.2, `<g transform="rotate(-8)">${piege}</g>`, 'stamp')
      + [0, 1, 2, 3].map((i) => IN(tel ? 72 + i * 112 : 500 + i * 120, tel ? 520 : 300, k.matins - 1.1 + i * 0.35, feuille(tel ? 94 : 100, 110) + R(tel ? -47 : -50, -55, tel ? 94 : 100, 28, BL, `rx="5" ${ct(2.5)}`) + T(0, -34, `jour ${i + 1}`, { s: 19 }) + G(0, 14, F('M-24 20L0-24 24 20Z', RG, ct(3)) + T(0, 14, '!', { s: 24 })), 'drop')).join('')
      + IN(tel ? 240 : 680, tel ? 640 : 420, k.matins, tag('Il reviendrait tous les matins', RG, 23), 'stamp') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        const r = $('resume'); if (r) { const p = cl((t - k.nuit + 0.5) / 1.8); r.style.opacity = t > k.nuit - 1.4 && t < k.carnet ? 1 - p : 0; r.setAttribute('transform', `translate(${n((tel ? 160 : 320) + p * 240)} ${n((tel ? 380 : 290) - p * 200)}) rotate(${n(p * 60)})`); }
        const c = $('carnet'); if (c) { const a = pr(t, k.carnet - 0.3, 0.6, E.back), go = pr(t, k.lit - 0.5, 0.9, E.io), back = pr(t, k.remplit - 0.2, 0.9, E.io), q = go - back;
          c.style.opacity = t > k.carnet - 0.3 ? 1 : 0; c.setAttribute('transform', `translate(${n(lerp(tel ? 150 : 250, tel ? 270 : 480, q))} ${n(lerp(tel ? 470 : 380, tel ? 550 : 400, q) - Math.sin(q * Math.PI) * 60)}) scale(${n(a)}) rotate(-6)`); }
      },
    };
  };

  /* 11. Le registre : on ajoute en bas. Raturer en haut casse le sceau. */
  plans['Ne rien raturer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 240 : 430, rw = tel ? 420 : 520;
    const ciseaux = C(-16, 20, 11, 'none', `stroke="${RG}" stroke-width="7"`) + C(16, 20, 11, 'none', `stroke="${RG}" stroke-width="7"`) + L('M-10 10L16-34M10 10L-16-34', U('acier'), 8) + C(0, -8, 4, INK);
    const A = `<g data-fx="fade" data-a="0" data-z="${k.registre - 0.5}">`
      + qui(tel ? 110 : 250, sol + (tel ? 60 : 50), tel ? 200 : 290, 0.2, 'albert', '')
      + IN(tel ? 150 : 300, tel ? 360 : 140, k.coupe - 0.8, dit(tel ? 'Je coupe les|vieux messages ?' : 'Je coupe les vieux|messages moi-même ?', 'g', 23, VI), 'pop')
      + IN(tel ? 340 : 660, tel ? 250 : 270, k.coupe - 0.4, [0, 1, 2].map((i) => G(0, i * 56 - 56, R(-100, -22, 200, 44, ['#ddd0ff', PAP, '#bff0d8'][i], `rx="14" ${ct(3)}`) + lignes(-80, -8, 150, 2, 12))).join(''), 'droite')
      + IN(tel ? 340 : 660, tel ? 226 : 244, k.coupe, AMB('sway', 14, 0.9, K(0, 0, 1.4, ciseaux)), 'drop')
      + IN(tel ? 330 : 660, tel ? 430 : 420, k.mauvaise, tag('Mauvaise idée', RG, 30, { tf: RG }), 'stamp') + '</g>';
    const ry = (i) => (tel ? 220 : 176) + i * (tel ? 58 : 50), lw = tel ? 384 : 470;
    const ligne = (txt, c = PAP) => R(-lw / 2, -21, lw, 42, c, `rx="7" ${ct(2.5)}`) + T(-lw / 2 + 14, 7, txt, { s: 20, f: INK, a: 'start', max: lw - 28 });
    const livre = (h) => R(-rw / 2, 0, rw, h, U('fonte'), `rx="14" ${ct(5)}`) + R(-rw / 2 + 12, 10, rw - 24, h - 20, U('papier'), `rx="8" ${ct(2.5)}`);
    const B = `<g data-fx="fade" data-a="${k.registre - 0.4}" data-z="${k.pire - 0.3}">`
      + IN(cx, tel ? 150 : 106, 0.1 + k.registre - 0.3, livre(tel ? 390 : 380), 'rise')
      + ['1. Léon : la consigne', '2. Claude : compris', '3. Stock : le tableau', '4. Claude : la réponse'].map((x, i) => IN(cx, ry(i), k.registre - 0.2 + i * 0.12, ligne(x), 'rise')).join('')
      + IN(cx, ry(4), k.ajoute, ligne('5. On ajoute en bas', '#bff0d8'), 'drop') + IN(cx, ry(5), k.ajoute + 0.8, ligne('6. …et encore en bas', '#bff0d8'), 'drop', { z: k.rature - 0.2 })
      + IN(tel ? 240 : 830, tel ? 600 : 220, k.appendonly - 0.2, terme('Append-only', 'on ajoute,|on ne rature pas', tel ? 340 : 240), 'stamp', { z: k.rature - 0.2 })
      + DRAW(`M${cx - lw / 2 + 6} ${ry(1)}H${cx + lw / 2 - 6}`, RG, 7, k.rature, 0.5)
      + IN(cx, (ry(2) + ry(4)) / 2, k.tarif - 0.6, R(-lw / 2 - 8, -(tel ? 88 : 76), lw + 16, tel ? 176 : 152, 'none', `rx="12" stroke="${RG}" stroke-width="5" stroke-dasharray="14 9"`), 'pop')
      + IN(tel ? 240 : 830, tel ? 600 : 280, k.tarif - 0.3, tag(tel ? 'Tout ce qui suit :|plein tarif' : 'Tout ce qui suit :|plein tarif', RG, 25), 'stamp') + '</g>';
    const sceau = C(0, 0, 38, U('fonte'), ct(4)) + many(12, (i) => { const a = (i / 12) * Math.PI * 2; return C(Math.cos(a) * 38, Math.sin(a) * 38, 8, '#b02838'); }) + C(0, 0, 30, U('fonte'), ct(2)) + T(0, 10, '✳', { s: 34, f: '#ffd9a0' });
    const sx = tel ? 390 : 690;
    const Cq = `<g data-fx="fade" data-a="${k.pire - 0.2}" data-z="${k.regle - 0.4}">`
      + IN(W / 2, tel ? 110 : 98, k.pire, tag('Et il y a pire', RG, 27), 'pop', { z: k.preserved - 0.3 })
      + ['message', 'résultat d’outil', 'réponse', 'raisonnement de Claude'].map((x, i) => IN(cx - (tel ? 30 : 0), ry(i) + 10, k.pire + 0.3 + i * 0.12, `<g data-id="${i === 0 ? 'l0' : 'l' + i}">${R(-(tel ? 170 : 220), -21, tel ? 340 : 440, 42, i === 3 ? '#ffe9b0' : PAP, `rx="7" ${ct(2.5)}`)}${T(0, 7, x, { s: 21, f: INK })}</g>`, 'gauche')).join('')
      + L(`M${sx - 30} ${ry(0) + 10}V${ry(3) + 10}`, '#ffd9a0', 6, 'stroke-dasharray="4 12"')
      + `<g data-id="sceau">${G(sx, ry(3) + 20, `<g data-id="s1">${sceau}</g><g data-id="casse" opacity="0">${L('M-8-46L8-18-10 4 12 22-2 48', '#fff', 7)}</g>`)}</g>`
      + IN(W / 2, tel ? 520 : 420, k.signe - 0.2, tag(tel ? 'Signé, avec tout|ce qui le précède' : 'Signé, avec tout ce qui le précède', AM, 24), 'pop', { z: k.colle - 0.2 })
      + IN(W / 2, tel ? 120 : 98, k.preserved - 0.2, terme('Preserved thinking', 'le raisonnement signe ce qui le précède', tel ? 430 : 480), 'stamp')
      + IN(W / 2, tel ? 520 : 420, k.colle, tag('La signature ne colle plus', RG, 27), 'stamp', { z: k.refusee - 0.2 })
      + IN(W / 2, tel ? 520 : 420, k.refusee, `<g transform="rotate(-6)">${R(-190, -38, 380, 76, '#ffe4e8', `rx="10" stroke="${RG}" stroke-width="7"`)}${T(0, 12, 'Demande refusée', { s: 34, f: RG, w: 900, max: 350 })}</g>`, 'stamp') + '</g>';
    const D = `<g data-fx="fade" data-a="${k.regle - 0.3}">`
      + IN(W / 2, tel ? 110 : 98, k.regle, tag('Une nouvelle règle ?', VI, 28), 'pop', { z: k.coupe2 - 0.3 })
      + IN(cx, tel ? 150 : 140, 0.1 + k.regle - 0.2, livre(tel ? 330 : 300), 'rise', { z: k.coupe2 - 0.2 })
      + [0, 1, 2].map((i) => IN(cx, ry(i) + (tel ? 0 : 16), k.regle - 0.1 + i * 0.1, ligne(['1. …', '2. …', '3. …'][i]), 'rise', { z: k.coupe2 - 0.2 })).join('')
      + IN(cx, ry(3) + (tel ? 20 : 30), k.system - 0.5, ligne('system : la nouvelle règle', '#bff0d8'), 'drop', { z: k.coupe2 - 0.2 })
      + IN(tel ? 240 : 830, tel ? 560 : 326, k.system, tag(tel ? 'En bas, dans un|message system' : 'En bas, dans un|message system', VE, 24), 'stamp', { z: k.coupe2 - 0.2 })
      + IN(W / 2, tel ? 120 : 104, k.coupe2 - 0.1, tag(tel ? 'Les gros résultats :|coupe-les avant' : 'Les gros résultats : coupe-les avant de les poser', AM, 27), 'pop')
      + `<g data-fx="fade" data-a="${k.coupe2 - 0.2}">${G(tel ? 300 : 640, tel ? 480 : 390, table(tel ? 280 : 360))}</g>`
      + IN(tel ? 100 : 200, tel ? 300 : 270, k.coupe2, feuille(tel ? 150 : 200, 250) + lignes(tel ? -55 : -75, -104, tel ? 110 : 150, 14, 15) + L(`M${tel ? -90 : -110} -20H${tel ? 90 : 110}`, RG, 4, 'stroke-dasharray="12 8"'), 'drop')
      + IN(tel ? 100 : 200, tel ? 280 : 250, k.coupe2 + 0.5, AMB('sway', 12, 0.8, ciseaux), 'gauche')
      + IN(tel ? 300 : 640, tel ? 440 : 352, k.coupe2 + 1.1, fiche(tel ? 200 : 240, 74, VE) + T(0, 16, 'coupé, puis posé', { s: 21, f: INK }), 'droite')
      + IN(W / 2, tel ? 640 : 506, k.jamais - 0.2, tag('Jamais après', RG, 28), 'stamp') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        const c = $('casse'); if (c) c.style.opacity = t >= k.colle ? 1 : 0;
        const l = $('l0'); if (l) { const p = pr(t, k.change, 0.5, E.back); l.setAttribute('transform', `translate(${n(Math.sin(t * 30) * 4 * (t > k.change && t < k.colle ? 1 : 0))} 0) rotate(${n(-3 * p)})`); l.firstChild.setAttribute('fill', t > k.change ? '#ffc4cc' : PAP); }
      },
    };
  };

  /* 12. La table rangée d'Albert. */
  plans['La table d’Albert'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ty = tel ? 400 : 336, cx = tel ? 240 : 450;
    const cadran = C(0, 0, 58, U('acier'), ct(4)) + C(0, 0, 44, '#1c1240', ct(2.5)) + `<g data-id="aig">${L('M0 0V-36', '#ffd257', 8)}</g>` + C(0, 0, 8, U('laiton'), ct(2)) + T(0, 26, 'effort', { s: 19 });
    const cadenas = L('M-20-6V-24a20 20 0 0 1 40 0V-6', U('acier'), 10) + R(-32, -10, 64, 50, U('laiton'), `rx="9" ${ct(3.5)}`) + C(0, 10, 7, INK) + L('M0 12v13', INK, 5);
    const A = `<g data-fx="fade" data-a="0" data-z="${k.commandes - 0.4}">`
      + IN(W / 2, tel ? 108 : 94, k.journee - 0.4, tag('La nouvelle journée de l’agent', VI, 24), 'pop', { z: k.effort - 0.3 })
      + G(cx, ty, table(tel ? 440 : 540))
      + IN(cx - (tel ? 124 : 160), ty - 44, k.journee, note(tel ? 188 : 196, 74, { s: 19 }), 'pop')
      + IN(cx + (tel ? 40 : 30), ty - 42, k.lignes - 0.5, fiche(tel ? 130 : 160, 68, VE) + lignes(-48, -8, 100, 3, 13), 'drop')
      + IN(cx + (tel ? 20 : 30), tel ? 200 : 180, k.stock, tag(tel ? 'Quelques|lignes' : 'Quelques lignes', VE, 22), 'pop', { z: k.effort - 0.3 })
      + G(tel ? 420 : 850, sol + (tel ? 70 : 30), K(0, 0, tel ? 0.7 : 0.9, corbeille()))
      + [0, 1, 2].map((i) => `<g data-id="j${i}">${stock(90, 60, '#b0641c')}</g>`).join('')
      + IN(tel ? 100 : 190, sol + (tel ? 20 : 6), k.decisions - 0.5, K(0, 0, tel ? 0.75 : 0.62, carnet(140, 170)), 'rise') + IN(tel ? 100 : 190, sol + (tel ? 92 : 62), k.decisions - 0.3, tag('Carnet', AM, 20), 'pop')
      + `<g data-id="dec" opacity="0">${feuille(110, 40, { f: '#ddd0ff' })}${T(0, 7, 'décision', { s: 19, f: INK })}</g>`
      + IN(tel ? 240 : 450, tel ? 180 : 130, k.effort, K(0, 0, tel ? 1.2 : 1.1, cadran), 'pop')
      + IN(tel ? 110 : 240, tel ? 270 : 130, k.trier, tag('Bas : trier', TQ, 22), 'gauche') + IN(tel ? 356 : 660, tel ? 270 : 130, k.decider, tag('Plus haut : décider', AM, tel ? 20 : 22), 'droite')
      + IN(cx, tel ? 490 : 490, k.remplit - 0.6, tag(tel ? 'Plus il réfléchit,|plus il remplit la table' : 'Plus il réfléchit, plus il remplit la table', VI, 21), 'pop') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.commandes - 0.3}">`
      + IN(W / 2, tel ? 108 : 96, k.commandes, tag('Et les commandes ?', VI, 28), 'pop', { z: k.rangee - 0.3 })
      + IN(tel ? 240 : 480, tel ? 270 : 240, k.commandes + 0.3, R(-150, -70, 300, 140, U('fonte'), `rx="26" ${ct(5)}`) + T(0, -8, 'Commander', { s: 38, w: 900 }) + G(0, 40, K(0, 0, 0.9, meule(1))), 'drop', { z: k.rangee - 0.3 })
      + IN(tel ? 380 : 630, tel ? 220 : 190, k.bloque - 0.1, K(0, 0, 1.3, cadenas), 'stamp', { z: k.rangee - 0.3 })
      + IN(W / 2, tel ? 400 : 360, k.bloque + 0.4, tag('Bloqué dans le code', RG, 26), 'pop', { z: k.rangee - 0.3 })
      + qui(tel ? 100 : 180, sol + (tel ? 50 : 56), tel ? 170 : 250, k.leon - 1, 'leon', '', { z: k.rangee - 0.3 }) + qui(tel ? 390 : 780, sol + (tel ? 50 : 56), tel ? 160 : 230, k.commandes, 'robot', '')
      + IN(W / 2, tel ? 470 : 430, k.leon, tag(tel ? 'Tant que Léon|n’a pas dit oui' : 'Tant que Léon n’a pas dit oui', AM, 24), 'stamp', { z: k.rangee - 0.3 })
      + IN(W / 2, tel ? 130 : 110, k.rangee - 0.2, tag(tel ? 'Une table bien rangée|aide à ne pas oublier' : 'Une table bien rangée aide à ne pas oublier', VE, 26), 'pop')
      + IN(W / 2, tel ? 300 : 230, k.rangee, table(tel ? 380 : 420) + G(-100, -46, note(200, 74, { s: 19 })) + G(100, -42, fiche(140, 66, VE) + lignes(-48, -8, 100, 3, 13)), 'rise')
      + IN(W / 2, tel ? 470 : 390, k.garantit - 0.4, tag('Elle ne le garantit pas', RG, 28), 'stamp') + '</g>';
    return {
      html: A + B,
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const j = $('j' + i); if (!j) continue; const p = pr(t, k.vieux + i * 0.22, 0.8, E.io), x0 = cx + (tel ? 150 : 180) + i * 6, y0 = ty - 40 - i * 14; j.setAttribute('transform', `translate(${n(lerp(x0, tel ? 420 : 850, p))} ${n(lerp(y0, sol + (tel ? 20 : -40), p) - Math.sin(p * Math.PI) * 80)}) rotate(${n(p * 160 + i * 4)}) scale(${n(1 - p * 0.5)})`); j.style.opacity = 1 - cl((p - 0.85) / 0.15); }
        const d = $('dec'); if (d) { const p = pr(t, k.decisions - 0.1, 1, E.io); d.style.opacity = p > 0 && p < 0.98 ? 1 : 0; d.setAttribute('transform', `translate(${n(lerp(cx, tel ? 100 : 190, p))} ${n(lerp(ty - 40, sol - 20, p) - Math.sin(p * Math.PI) * 90)}) rotate(${n(-p * 12)})`); }
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(lerp(0, -70, pr(t, k.trier - 0.3, 0.6, E.back)) + 140 * pr(t, k.decider - 0.2, 0.8, E.back))})`);
      },
    };
  };

  /* 13. À toi : la cliente revient un mois plus tard. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, cx = W / 2;
    const oy = (i) => (tel ? 292 + i * 108 : 248 + i * 84), ow = tel ? 444 : 700;
    const ticket = (i) => { const it = items[i], txt = it.txt.replace(/^\d\.\s*/, ''); return IN(cx, oy(i), it.a, fiche(ow, tel ? 92 : 70, [VI, BL, AM][i]) + C(-ow / 2 + 38, 6, 20, [VI, BL, AM][i], ct(3)) + T(-ow / 2 + 38, 14, String(i + 1), { s: 23 }) + T(8, 15, txt, { s: tel ? 25 : 28, f: INK, max: ow - 160 }), 'gauche')
      + (it.on != null ? IN(cx + ow / 2 - 34, oy(i) + 4, it.on, ok(27), 'stamp') : '') + (it.mal != null ? IN(cx + ow / 2 - 34, oy(i) + 4, it.mal, ko(23), 'stamp') : ''); };
    const A = `<g data-fx="fade" data-a="0" data-z="${k.un - 0.5}">`
      + IN(cx, tel ? 112 : 104, k.toi, tag('À toi !', AM, 40), 'stamp', { z: k.mois - 0.2 })
      + IN(cx, tel ? 112 : 104, k.mois - 0.1, tag('Un mois plus tard', VI, 30), 'pop', { z: k.nouvelle - 0.2 })
      + IN(cx, tel ? 112 : 104, k.nouvelle, tag('Nouvelle conversation', TQ, 28), 'pop')
      + qui(tel ? 96 : 180, sol + (tel ? 60 : 50), tel ? 200 : 280, k.cliente - 0.3, 'client', '', { fx: 'gauche' })
      + qui(tel ? 390 : 780, sol + (tel ? 60 : 50), tel ? 180 : 260, k.cliente, 'robot', '')
      + IN(tel ? 240 : 480, tel ? 210 : 220, k.mois, feuille(150, 140) + R(-75, -70, 150, 34, RG, `rx="5" ${ct(3)}`) + T(0, -45, 'agence', { s: 21 }) + T(0, 36, '+1 mois', { s: 34, f: INK, w: 900 }), 'drop', { z: k.redemande - 0.3 })
      + IN(tel ? 350 : 690, tel ? 330 : 248, k.redemande, dit('Vos allergies ?', 'd', 25, TQ), 'pop')
      + IN(tel ? 150 : 330, tel ? 270 : 280, k.agacee - 0.2, dit('Encore ?!', 'g', 28, RG), 'pop') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.un - 0.4}" data-z="${k.tentante - 0.4}">`
      + IN(cx, tel ? 150 : 126, k.un - 0.3, feuille(tel ? 444 : 700, tel ? 120 : 84, { c: VI }) + T(0, tel ? -16 : -2, tel ? 'Un mois plus tard, nouvelle conversation :' : 'Un mois plus tard, nouvelle conversation :', { s: 22, f: INK, max: tel ? 420 : 670 }) + T(0, tel ? 26 : 28, 'l’agent redemande les allergies.', { s: 22, f: INK, max: tel ? 420 : 670 }), 'drop')
      + [0, 1, 2].map(ticket).join('')
      + IN(cx, tel ? 630 : 500, k.trois + 1, tag('À toi de choisir…', AM, 24), 'pop', { z: k.reponse - 0.1 }) + '</g>';
    const page = fiche(150, 180, VE) + T(0, -46, 'Résumé', { s: 24, f: INK, w: 900 }) + T(0, -6, 'allergie :', { s: 21, f: RG }) + T(0, 22, 'crustacés', { s: 21, f: RG }) + lignes(-54, 40, 108, 3, 13);
    const nom = T(0, -22, 'Conversation 1', { s: 25, f: INK, w: 900 });
    const Cq = `<g data-fx="fade" data-a="${k.tentante - 0.3}" data-z="${k.grande - 0.4}">`
      + IN(cx, tel ? 112 : 100, k.tentante, tag('La compaction est tentante…', BL, 24), 'pop', { z: k.vit - 0.2 })
      + IN(cx, tel ? 112 : 100, k.vit, tag(tel ? 'Un résumé vit dans|sa conversation' : 'Un résumé vit dans sa conversation', VI, 26), 'pop')
      + `<g data-id="page">${G(0, 0, page)}</g>`
      + `<rect data-id="dos" x="${cx - 130}" y="${(tel ? 490 : 410) - 150}" width="260" height="150" rx="12" fill="#e8b860" ${ct(4)}/>` + G(cx, tel ? 490 : 410, nom)
      + IN(cx, tel ? 190 : 180, k.garder, tag('Elle peut garder une allergie', VE, 22), 'pop', { z: k.vit - 0.2 })
      + IN(cx, tel ? 580 : 490, k.disparait, tag(tel ? 'Elle se ferme : il|disparaît avec' : 'Elle se ferme : il disparaît avec', RG, 28), 'stamp') + '</g>';
    const D = `<g data-fx="fade" data-a="${k.grande - 0.3}">`
      + IN(cx, tel ? 130 : 110, k.grande, tag(tel ? 'Une plus grande table ?' : 'Une plus grande table ?', BL, 30), 'pop')
      + IN(cx, tel ? 420 : 350, k.grande + 0.2, table(tel ? 450 : 820), 'rise')
      + IN(cx, tel ? 320 : 260, k.vide - 0.4, tag(tel ? 'Le lendemain,|tout aussi vide' : 'Le lendemain, tout aussi vide', RG, 30), 'stamp') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        const p = pr(t, k.ferme - 0.4, 1.4, E.io), y = tel ? 490 : 410, pg = $('page'), d = $('dos');
        if (d) { const h = lerp(150, tel ? 270 : 250, p); d.setAttribute('y', n(y - h)); d.setAttribute('height', n(h)); }
        if (pg) { pg.setAttribute('transform', `translate(${cx} ${n(lerp(tel ? 320 : 250, y - 80, p))}) scale(${n(1 - 0.35 * p)})`); pg.style.opacity = 1 - cl((t - k.disparait + 0.2) / 0.6); }
      },
    };
  };

  /* 14. À retenir : il demande, Léon tranche, et la règle en trois gestes. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const A = `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.4}">`
      + IN(cx, tel ? 110 : 96, k.soir, tag('Ce soir-là…', VI, 28), 'pop')
      + G(cx, sol, [[-70, 0], [0, 0], [70, 0], [-35, -34], [35, -34], [0, -68]].map(([x, y], i) => IN(x * (tel ? 0.85 : 1), y, k.meules + i * 0.12, meule(tel ? 0.75 : 0.95), 'drop')).join(''))
      + qui(tel ? 392 : 780, sol + (tel ? 70 : 56), tel ? 190 : 270, k.soir - 0.3, 'robot', '')
      + qui(tel ? 88 : 180, sol + (tel ? 70 : 56), tel ? 200 : 280, k.demande - 0.5, 'leon', '')
      + IN(tel ? 340 : 700, tel ? 340 : 232, k.arrete - 0.2, dit('Léon, je commande|300 meules ?', 'd', 23, TQ), 'pop', { z: k.trente - 0.2 })
      + IN(tel ? 120 : 215, tel ? 320 : 222, k.trente, dit('Trente, ça suffit|largement.', 'g', 24, VE), 'pop')
      + IN(cx, tel ? 188 : 298, k.arrete + 0.2, tag(tel ? 'Il s’est arrêté' : 'Il s’est arrêté, et il a demandé', VE, 23), 'stamp') + '</g>';
    const regles = [['Ne sors que|ce qui sert', TQ, k.sors, fiche(76, 60, VE) + lignes(-26, -8, 52, 2, 14)],
      ['Range avant|d’étouffer', AM, k.range, K(0, 36, 0.7, corbeille())],
      ['Note ce qui|doit survivre', VI, k.note, K(0, 0, 0.6, carnet(120, 150))]];
    const B = `<g data-fx="fade" data-a="${k.retiens - 0.3}">`
      + IN(cx, tel ? 118 : 116, k.retiens - 0.1, terme('La règle', 'à retenir', 300), 'stamp')
      + regles.map(([txt, c, a, ic], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 262 + i * 142 : 320, w = tel ? 430 : 264, h = tel ? 124 : 230; return IN(x, y, a - 0.2, fiche(w, h, c) + G(tel ? -150 : 0, tel ? 8 : -40, ic) + T(tel ? 42 : 0, tel ? -2 : 52, txt, { s: 29, f: INK, w: 900, max: tel ? 290 : w - 22 }), 'rise'); }).join('') + '</g>';
    return { html: A + B };
  };

  /* 15. Trois portes de la cave, cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 448 : 720;
    return {
      html: IN(W / 2, tel ? 126 : 106, 0.1, tag('Pour aller plus loin', AM, 34), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 30, cut = [...x.titre.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - x.titre.length / 2) - Math.abs(b - x.titre.length / 2))[0];
          return IN(W / 2, (tel ? 258 : 212) + i * (tel ? 132 : 96), x.a, `<a href="#/m/${x.vers}">${fiche(w, tel ? 112 : 80, [VI, AM, TQ][i])}${C(-w / 2 + 36, 6, 20, [VI, AM, TQ][i], ct(3))}${T(-w / 2 + 36, 15, '›', { s: 30 })}${T(26, tel ? -18 : -2, x.quoi, { s: 19, w: 600, f: GR, max: w - 96 })}${T(26, deux ? 10 : tel ? 22 : 27, deux ? x.titre.slice(0, cut) + '|' + x.titre.slice(cut + 1) : x.titre, { s: tel ? 22 : 25, f: INK, max: w - 96 })}</a>`, 'droite'); }).join('')
        + G(tel ? 240 : 480, SOL(tel) + (tel ? 92 : 76), K(0, 0, tel ? 0.8 : 0.65, fondue())),
    };
  };

  /* Un voile en haut pour les titres des chapitres. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="cm-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#0e0a26" stop-opacity=".9"/><stop offset="1" stop-color="#0e0a26" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#cm-voile)"/>` });
  /* D'un plan à l'autre, on débarrasse : la scène monte, la suivante arrive par le bas. */
  function passage({ p, H, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(0 ${n(-e * H)})`); cur.setAttribute('transform', `translate(0 ${n((1 - e) * H)})`);
  }

  FM.films['contexte-memoire'] = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
