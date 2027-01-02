/* « Analyser des traces à grande échelle », film « la carte du ciel » : l'observatoire de la page, sa coupole, sa lunette de laiton,
   sa lampe rouge et ses points rouges reliés. Une demande est une étoile ; le problème qu'aucune ne montre est la constellation qu'on trace. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#tc-${id})`;
  const INK = '#160a30', PAP = '#f4e3bd', RG = '#ff4d6d', OR = '#ffc857', VE = '#4fd79a', BL = '#8fc0ff', VI = '#b79cff', GR = '#6b76a8', ENC = '#2a1840';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="tc-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="tc-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('fond', ['#04061a', '#0d1540', '#1c2a66']) + lg('ciel', ['#04071c', '#0b1a4a', '#27519a']) + lg('lai', ['#8a5416', '#ffe9a6', '#e0a23a', '#7a4712'], 0, 1)
    + lg('fer', ['#8f9cd8', '#3a4580', '#1c2350'], 1, 0) + lg('bois', ['#8a5a3a', '#4a2a22']) + lg('sol', ['#222d66', '#0a0e28']) + lg('carte', ['#182a68', '#0b1436'], 1, 1)
    + halo('h-rg', RG, 0.55) + halo('h-bl', '#5f9dff', 0.5) + halo('h-or', '#ffd27a', 0.6) + halo('h-ve', VE, 0.5);

  /* ---------- Les pièces de l'observatoire ---------- */
  const sc = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const pt = (x, y, r, c, o = '') => C(x, y, r * 2.2, c, 'opacity=".22"') + C(x, y, r, c, o);
  /* Une plaque de laiton gravée : le mot officiel. */
  const terme = (mot, sous, l = 440, c = OR) => { const li = String(sous).split('|'), h = 72 + li.length * 26; return R(-l / 2 + 5, -h / 2 + 8, l, h, '#02040f', 'rx="14" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('lai'), `rx="14" ${ct(4)}`) + R(-l / 2 + 9, -h / 2 + 9, l - 18, h - 18, INK, 'rx="8"') + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => C(i * (l / 2 - 17), j * (h / 2 - 17), 3.5, '#ffe9a6')).join('') + T(0, -h / 2 + 52, mot, { s: 38, f: c, w: 900, max: l - 56 }) + T(0, -h / 2 + 82, sous, { s: 20, f: '#dfe6ff', w: 650, max: l - 36 }); };
  /* Une carte du ciel dans son cadre de bois, centrée. */
  const planche = (w, h, titre) => R(-w / 2 - 8, -h / 2 + 12, w + 24, h + 8, '#02040f', 'rx="14" opacity=".45"') + R(-w / 2 - 11, -h / 2 - 11, w + 22, h + 22, U('bois'), `rx="14" ${ct(4)}`) + R(-w / 2, -h / 2, w, h, U('carte'), `rx="6" ${ct(3)}`)
    + many(Math.floor(w / 58), (i) => L(`M${-w / 2 + 40 + i * 58} ${-h / 2}V${h / 2}`, '#6f8fe0', 1, 'opacity=".22"')) + many(Math.floor(h / 58), (i) => L(`M${-w / 2} ${-h / 2 + 40 + i * 58}H${w / 2}`, '#6f8fe0', 1, 'opacity=".22"'))
    + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => C(i * w / 2, j * h / 2, 6, OR, ct(2))).join('') + (titre ? T(0, -h / 2 + 32, titre, { s: 22, f: OR, max: w - 30 }) : '');
  /* Un feuillet de papier, centré. */
  const papier = (w, h, rot = 0, epingle = true) => `<g transform="rotate(${rot})">${R(-w / 2 + 5, -h / 2 + 7, w, h, '#02040f', 'rx="6" opacity=".4"')}${R(-w / 2, -h / 2, w, h, PAP, `rx="6" ${ct(3)}`)}${epingle ? C(0, -h / 2 + 6, 7, RG, ct(2.5)) : ''}</g>`;
  const lignes = (x, y, l, q, c = '#b59c72', e = 22) => many(q, (i) => R(x, y + i * e, l - (i % 2) * 30, 7, c, 'rx="3"'));
  /* La lunette de laiton sur son pilier, le pied en (0,0). */
  const lunette = () => EL(30, 4, 92, 11, '#02040f', 'opacity=".5"') + F('M8 0L18-150H54L62 0z', U('fer'), ct(3.5)) + R(-6, -8, 84, 14, U('fer'), `rx="4" ${ct(3)}`)
    + G(36, -168, R(-86, -21, 196, 42, U('lai'), `rx="4" ${ct(3.5)}`) + R(102, -28, 46, 56, U('lai'), `rx="6" ${ct(3.5)}`) + EL(148, 0, 7, 24, '#17356e', ct(2.5)) + R(-116, -11, 32, 22, U('fer'), `rx="3" ${ct(3)}`) + R(6, -23, 11, 46, '#9a6420', ct(2.5)) + R(-52, -23, 11, 46, '#9a6420', ct(2.5)), `transform="translate(36 -168) rotate(-38)"`).replace('translate(36 -168)" transform="', '') + C(36, -166, 15, U('lai'), ct(3)) + C(36, -166, 5, INK);
  /* Un personnage et son nom sous ses pieds. */
  const qui = (x, y, h0, a, who, nom, fx = 'rise', o = {}, h = h0 * 1.14) => IN(x, y, a, EL(0, 0, h * 0.26, 8, '#02040f', 'opacity=".45"') + perso(who, h) + (nom ? G(0, 22, chip(nom, OR, 19, { fond: INK })) : ''), fx, o);
  const mot = (x, y, a, txt, c = OR, s = 22, z, fx = 'pop') => IN(x, y, a, chip(txt, c, s), fx, z != null ? { z } : {});
  /* Une dépêche de conversation, dans un oculaire de laiton. */
  const oculaire = (r, dedans) => C(0, 0, r + 12, U('h-bl')) + C(0, 0, r, U('ciel'), `stroke="${INK}" stroke-width="13"`) + C(0, 0, r, 'none', `stroke="${U('lai')}" stroke-width="8"`) + dedans + L(`M${-r * 0.7} ${-r * 0.35}Q${-r * 0.4} ${-r * 0.74} 0 ${-r * 0.78}`, '#fff', 3, 'opacity=".5"');
  const chat = (r) => R(-r * 0.62, -r * 0.4, r * 0.85, r * 0.26, BL, 'rx="6"') + R(-r * 0.18, -r * 0.02, r * 0.8, r * 0.26, '#ff9f7a', 'rx="6"') + R(-r * 0.62, r * 0.36, r * 0.6, r * 0.2, BL, 'rx="5"');
  /* Un dossier, centré. */
  const dossier = (w, h, c = '#e0b466') => { const o = Math.min(12, h * 0.18), y = -h / 2; return F(`M${-w / 2} ${y}H${-w / 8}L0 ${y + o}H${w / 2}V${h / 2}H${-w / 2}z`, c, ct(w < 50 ? 1.5 : 3)); };
  /* Une grappe d'étoiles reliées : le motif de la page. */
  const motif = (pts, a, c = RG, e = 2.5, r = 6) => DRAW('M' + pts.map((p) => p.join(' ')).join('L'), c, e, a, 1.2) + pts.map(([x, y], i) => IN(x, y, a + i * 0.18, pt(0, 0, r, c, `stroke="#fff" stroke-width="1.5"`), 'pop')).join('');
  const cercle = (x, y, rx, ry, a, c = RG, rot = 0) => IN(x, y, a, EL(0, 0, rx, ry, c, `fill-opacity=".12" stroke="${c}" stroke-width="3.5" stroke-dasharray="11 8" transform="rotate(${rot})"`), 'pop');
  /* Un champ d'étoiles rangé : q points en colonnes. */
  const grille = (q, col, pas, r, c) => many(q, (i) => C((i % col - (col - 1) / 2) * pas, (Math.floor(i / col) - (Math.ceil(q / col) - 1) / 2) * pas, r, typeof c === 'function' ? c(i) : c));
  /* Une jauge : un tube de verre cerclé de laiton, le pied en (0,0), qui se remplit à l'heure a. */
  const tube = (id, h, c, nom) => R(-27, -h - 8, 54, h + 16, INK, 'rx="27" opacity=".9"') + `<rect data-id="${id}" x="-18" y="0" width="36" height="0" rx="12" fill="${c}"/>` + R(-27, -h - 8, 54, h + 16, 'none', `rx="27" stroke="${U('lai')}" stroke-width="5"`) + R(-36, 4, 72, 14, U('lai'), `rx="5" ${ct(3)}`) + T(0, 46, nom, { s: 20, f: '#dfe6ff', w: 700 });
  const remplit = (el, hmax, p) => { if (!el) return; const h = hmax * p; el.setAttribute('y', n(-h)); el.setAttribute('height', n(h)); };
  const blouse = (x, y, h, a, nom) => qui(x, y, h, a, 'expert', nom);

  /* ================= La coupole ================= */
  const SOL = (tel) => (tel ? 638 : 462);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(17), Z = [W * 0.5, -H * 0.5];
    const ciel = many(90, () => C(h() * W, h() * sol * 0.9, 0.6 + h() * 1.5, h() > 0.8 ? '#bfe0ff' : '#fff', `opacity="${(0.15 + h() * 0.5).toFixed(2)}"`));
    const nerv = many(15, (i) => { const x = -W + i * (W * 3 / 14); return `M${n(Z[0])} ${n(Z[1])}Q${n(x + (Z[0] - x) * 0.14)} 20 ${n(x)} ${sol}`; });
    const cercles = [0.62, 0.9, 1.2].map((k, i) => EL(Z[0], Z[1], W * k, H * k * 1.05, 'none', `stroke="#34478f" stroke-width="${4 + i}" opacity=".45"`)).join('');
    return {
      html: R(-10, -10, W + 20, H + 20, U('fond')) + C(W * 0.5, sol * 0.45, W * 0.55, U('h-bl'), 'opacity=".5"') + AMB('pulse', 0.004, 9, ciel) + cercles
        + `<g data-id="voute">${L(nerv, '#070b22', 12, 'opacity=".45"')}${L(nerv, '#3a4c98', 4, 'opacity=".55"')}</g>`
        + R(-10, sol, W + 20, H - sol + 10, U('sol')) + many(17, (i) => L(`M${i * W / 16} ${sol + 16}L${W / 2 + (i * W / 16 - W / 2) * 1.8} ${H + 30}`, '#33418a', 1.5, 'opacity=".7"'))
        + R(-10, sol - 6, W + 20, 20, U('fer'), ct(3)) + many(Math.ceil(W / 54), (i) => C(20 + i * 54, sol + 4, 2.5, '#0b1030')) + C(W * 0.86, sol + 30, W * 0.26, U('h-rg'), 'opacity=".45"'),
      tick(t, $, { k, p }) { const v = $('voute'); if (v) v.setAttribute('transform', `translate(${n(-((k - 1 + E.io(p)) * 36 % (W * 3 / 14)))} 0)`); },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  plans['Les clients rappellent'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel), a0 = t0 + 0.1;
    const vx = tel ? 240 : 200, hp = tel ? 290 : 300;
    const tels = [1, 2, 3].map((s, i) => { const [x, y] = tel ? [96 + i * 144, 150] : [440 + i * 180, 158]; return IN(x, y, k.rappellent + i * 0.35, AMB('sway', 7, 0.5, R(-34, -30, 68, 52, RG, `rx="12" ${ct(3)}`) + F('M-42-30q42-34 84 0l-12 12q-30-18-60 0z', U('lai'), ct(3)) + C(0, -2, 13, PAP, ct(2.5))) + G(0, 52, chip('semaine ' + s, OR, 19))); }).join('');
    const billet = R(-92, -48, 184, 96, '#2f9e6f', `rx="8" ${ct(3.5)}`) + C(0, 0, 30, PAP, ct(2.5)) + T(0, 12, '€', { s: 36, f: '#14583c', w: 900 }) + R(-82, -38, 164, 76, 'none', 'rx="5" stroke="#bff0d8" stroke-width="2"');
    const oc = [0, 1, 2, 3, 4].map((i) => (tel ? [[84, 132], [240, 132], [396, 132], [162, 254], [318, 254]] : [[120, 146], [300, 146], [480, 146], [660, 146], [840, 146]])[i]);
    const r = tel ? 54 : 64;
    const h = des(7), TW = tel ? 420 : 640, TH = tel ? 330 : 270, pts = Array.from({ length: 2000 }, () => [(h() - 0.5) * (TW - 24), (h() - 0.5) * (TH - 24)]);
    const nuee = (q, c, e) => L(pts.slice(0, q).map(([x, y]) => `M${n(x)} ${n(y)}h.1`).join(''), c, e);
    return {
      html: sc(a0, k.albert - 0.25,
        G(tel ? 360 : 820, sol, K(0, 0, tel ? 0.8 : 1.1, lunette()))
        + qui(vx, sol - 12, hp, a0, 'virginie', 'Virginie, la directrice') + IN(tel ? 240 : 200, tel ? 150 : 128, a0 + 0.2, chip('Au Raclette Palace', OR, 24), 'drop', { z: k.rappellent - 0.2 })
        + tels + IN(tel ? 150 : 520, tel ? 278 : 330, k.jamais - 1.6, billet, 'drop') + IN(tel ? 150 : 520, tel ? 278 : 330, k.jamais, G(0, 0, chip('Jamais arrivé', RG, 30, { fond: '#3a0f28' }), 'transform="rotate(-9)"'), 'stamp'))
        + sc(k.albert - 0.2, k.deuxmille - 0.2,
          qui(tel ? 100 : 130, sol - 12, tel ? 200 : 210, k.albert - 0.1, 'albert', 'Albert', 'gauche')
          + oc.map(([x, y], i) => IN(x, y, k.albert + 0.4 + i * 0.3, oculaire(r, chat(r))) + IN(x + r * 0.7, y + r * 0.7, k.sans + i * 0.12, ok(20), 'stamp')).join('')
          + [['polies', k.polies], ['rapides', k.rapides], ['sans erreur', k.sans]].map(([m, a], i) => mot(tel ? 270 : 330 + i * 150, tel ? 398 + i * 44 : 310, a, m, VE, 24, k.fin - 0.1)).join('')
          + qui(tel ? 356 : 800, sol - 12, tel ? 190 : 200, k.fin - 0.3, 'robot', 'l’assistant', 'droite')
          + IN(tel ? 388 : 750, tel ? 420 : 300, k.lance - 0.35, bulle('Votre remboursement|est lancé.', VE, 'd', tel ? 22 : 24), 'pop'))
        + sc(k.deuxmille - 0.15, k.comment - 0.3,
          IN(W / 2, tel ? 276 : 256, k.deuxmille - 0.15, planche(TW, TH, '') + nuee(2000, '#8ea4e8', 3.2), 'pop')
          + sc(k.cent - 0.1, null, G(W / 2, tel ? 276 : 256, nuee(100, INK, 13) + nuee(100, OR, 9)))
          + mot(W / 2, tel ? 94 : 96, k.deuxmille, '2 000 demandes par jour', BL, 28)
          + mot(tel ? 240 : 360, tel ? 486 : 428, k.cent, 'Albert en lit 100', OR, 26)
          + mot(tel ? 240 : 640, tel ? 546 : 428, k.air, 'toutes ont l’air réussies', OR, 22))
        + sc(k.comment - 0.25, null,
          IN(W / 2, tel ? 200 : 180, k.comment - 0.2, planche(tel ? 420 : 760, tel ? 250 : 240, '') + T(0, tel ? -30 : -8, tel ? 'Comment trouver|un problème qu’aucune|conversation ne montre ?' : 'Comment trouver un problème|qu’aucune conversation ne montre ?', { s: tel ? 30 : 36, f: '#fff', w: 900, max: tel ? 390 : 720 }), 'stamp')
          + motif(tel ? [[60, 500], [140, 420], [230, 470], [320, 380], [420, 410]] : [[240, 430], [360, 350], [480, 392], [600, 320], [720, 342]], k.aucune - 0.4, RG, 3, 9)),
    };
  };

  plans['Le médecin et l’épidémie'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    /* Un cabinet : la façade, la fenêtre éclairée et sa croix. */
    const cabinet = (nom) => C(0, -110, 120, U('h-or'), 'opacity=".5"') + R(-64, -116, 128, 116, '#3b4a8c', ct(3.5)) + F('M-78-112L0-170 78-112z', '#7a1830', ct(3.5)) + R(-46, -96, 40, 40, '#ffe2a0', ct(3)) + R(14, -70, 34, 70, U('bois'), ct(3)) + C(0, -132, 15, PAP, ct(2.5)) + L('M0-142v20M-10-132h20', RG, 6) + (nom ? G(0, 26, chip(nom, BL, 23)) : '');
    const cab = tel ? [[92, 236], [240, 236], [388, 236]] : [[190, 246], [480, 246], [770, 246]];
    const table = tel ? [240, 460] : [480, 392], tw = tel ? 420 : 620, th = tel ? 250 : 130;
    const cible = tel ? [300, 470] : [620, 390];
    const cas = [[0, 1], [1, 1], [2, 2]];
    let q = 0;
    const points = cas.flatMap(([c, nb]) => Array.from({ length: nb }, () => { const i = q++, [x, y] = cab[c]; return { de: [x + (i === 3 ? 22 : -4), y - 30], vers: [table[0] - tw / 2 + 60 + i * (tel ? 30 : 60), table[1] + [20, -30, 34, -10][i] * (tel ? 2 : 0.9)], fin: [cible[0] + [-22, 18, -6, 24][i], cible[1] + [-10, -16, 18, 10][i]], c }; }));
    const a = [k.patient, k.cote, k.face];
    return {
      html: sc(t0 + 0.05, k.cote - 0.25,
        IN(tel ? 240 : 250, sol - 24, t0 + 0.1, K(0, 0, tel ? 1.5 : 1.8, cabinet('')), 'rise')
        + blouse(tel ? 110 : 520, sol - 12, tel ? 180 : 250, k.medecin, '')
        + qui(tel ? 360 : 760, sol - 12, tel ? 180 : 250, k.patient, 'client', '', 'droite')
        + IN(tel ? 380 : 740, tel ? 240 : 170, k.mal - 0.2, bulle('J’ai mal au ventre', RG, 'd', tel ? 22 : 26), 'pop')
        + mot(tel ? 240 : 300, tel ? 110 : 92, k.rien, 'Rien d’inquiétant', VE, tel ? 26 : 30))
        + sc(k.cote - 0.25, k.cause - 0.3,
          cab.map(([x, y], i) => IN(x, y, i ? (i === 1 ? k.cote - 0.2 : k.face - 0.2) : k.cote - 0.2, K(0, 0, tel ? 0.86 : 1.1, cabinet('Cabinet ' + (i + 1))), 'rise')).join('')
          + IN(table[0], table[1], k.reporte - 0.3, planche(tw, th, '') + T(-tw / 2 + 16, -th / 2 + 30, 'Une même carte', { s: 20, f: OR, a: 'start' }), 'rise')
          + sc(k.diner - 0.3, null, G(cible[0], cible[1], C(0, 0, 90, U('h-rg')) + R(-26, -12, 52, 36, PAP, ct(2.5)) + F('M-34-10L0-36 34-10z', RG, ct(2.5)) + R(-6, 6, 14, 18, ENC)) + cercle(cible[0], cible[1], tel ? 70 : 100, tel ? 58 : 56, k.diner - 0.2, RG, -8))
          + points.map((p, i) => `<g data-id="p${i}" opacity="0">${pt(0, 0, 8, RG, 'stroke="#fff" stroke-width="2"')}</g>`).join('')
          + mot(W / 2, tel ? 90 : 92, k.diner, tel ? 'Tous ont dîné|au même endroit' : 'Tous ont dîné au même endroit', RG, 28))
        + sc(k.cause - 0.25, null,
          IN(W / 2, tel ? 380 : 330, k.cause - 0.2, planche(tel ? 420 : 760, tel ? 330 : 240, ''), 'pop')
          + motif(tel ? [[90, 430], [170, 340], [250, 420], [380, 300]] : [[190, 360], [350, 290], [540, 380], [740, 286]], k.cause, RG, 3, 10)
          + cercle(W / 2, tel ? 380 : 330, tel ? 185 : 330, tel ? 130 : 96, k.groupe - 0.2, OR, -6)
          + IN(W / 2, tel ? 136 : 128, k.systemique - 0.2, terme('Problème systémique', 'une seule cause, tout un groupe touché', tel ? 440 : 520), 'stamp')
          + IN(W / 2, tel ? 560 : 436, k.jamais - 0.1, chip('Un cas ne le montre jamais', GR, 22, { fond: INK }), 'pop', { z: k.compte - 0.3 })
          + IN(W / 2, tel ? 560 : 436, k.compte - 0.25, chip('Il se voit dans un compte', RG, 28, { fond: INK }), 'stamp')),
      tick(t, $) {
        points.forEach((p, i) => {
          const el = $('p' + i); if (!el) return;
          const u = pr(t, k.reporte + i * 0.25, 1.1, E.io), v = pr(t, k.diner - 0.2 + i * 0.1, 0.9, E.io);
          const x = lerp(lerp(p.de[0], p.vers[0], u), p.fin[0], v), y = lerp(lerp(p.de[1], p.vers[1], u), p.fin[1], v) - Math.sin(u * Math.PI) * 40;
          el.setAttribute('transform', `translate(${n(x)} ${n(y)})`); el.style.opacity = t > a[p.c] - 0.1 ? 1 : 0;
        });
      },
    };
  };

  plans['Lesquelles lire ?'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const px = tel ? 240 : 360, py = tel ? 292 : 268, pas = tel ? 20 : 25, col = 20, pw = col * pas + 26, ph = 10 * pas + 26;
    const h = des(23), rouges = []; while (rouges.length < 24) { const i = Math.floor(h() * 200); if (!rouges.includes(i)) rouges.push(i); }
    const pos = (i) => [(i % col - (col - 1) / 2) * pas, (Math.floor(i / col) - 4.5) * pas];
    const pile = (x, y, q) => many(q, (i) => G(x + ((i * 7) % 11) - 5, y - i * 17, R(-66, -15, 132, 17, i % 3 ? '#e0b466' : '#c98f4a', `rx="3" ${ct(2.5)}`) + R(-50, -19, 30, 6, PAP)));
    /* La salle d'attente. */
    const chaise = R(-34, -58, 68, 14, U('bois'), `rx="4" ${ct(3)}`) + R(-34, -116, 68, 40, U('bois'), `rx="8" ${ct(3)}`) + L('M-28-44V0M28-44V0M-28-78V-56M28-78V-56', INK, 7);
    const salle = tel ? [80, 190, 300, 410] : [150, 320, 490, 660];
    const ville = (x, y) => G(x, y, many(7, (i) => { const hx = (i - 3) * 56, hh = 40 + ((i * 29) % 40); return R(hx - 24, -hh, 48, hh, '#2b3a7a', ct(2.5)) + R(hx - 12, -hh + 10, 10, 10, '#ffe2a0') + R(hx + 4, -hh + 24, 10, 10, '#ffe2a0'); }));
    const langue = (x, nom, c, a, q) => IN(x, tel ? 390 : 300, a, planche(tel ? 136 : 250, tel ? 190 : 180, nom) + grille(q, tel ? 3 : 4, 30, 8, c), 'rise');
    return {
      html: sc(t0 + 0.05, k.q1 - 0.25,
        qui(tel ? 130 : 200, sol - 12, tel ? 230 : 270, t0 + 0.1, 'albert', 'Albert', 'rise')
        + IN(tel ? 360 : 750, sol - 14, t0 + 0.3, pile(0, 0, tel ? 13 : 14), 'drop') + IN(tel ? 300 : 640, sol - 14, t0 + 0.5, pile(0, 0, 7), 'drop')
        + mot(tel ? 240 : 420, tel ? 120 : 120, k.compter - 0.1, 'Compter quoi ?', OR, 32, k.echantillon - 0.3)
        + mot(tel ? 240 : 420, tel ? 210 : 190, k.tout, 'Impossible de tout lire', RG, 24, k.echantillon - 0.3)
        + IN(tel ? 240 : 460, tel ? 170 : 150, k.echantillon - 0.25, terme('Sampling', 'l’échantillonnage : choisir quoi lire', tel ? 430 : 460), 'stamp')
        + mot(tel ? 240 : 460, tel ? 290 : 260, k.question - 0.2, 'Le bon dépend de la question', VE, 24))
        + sc(k.q1 - 0.2, k.panier - 0.3,
          mot(W / 2, 100, k.q1, 'Combien de demandes échouent ?', OR, tel ? 25 : 28, k.q2 - 0.2)
          + mot(W / 2, 100, k.q2, 'Pourquoi échouent-elles ?', RG, 30)
          + IN(px, py, k.q1, planche(pw, ph, '') + grille(200, col, pas, 5, '#9db4f4'), 'pop')
          + sc(k.vingt - 0.15, null, G(px, py, rouges.map((i) => pt(...pos(i), 6, RG)).join('')))
          + sc(k.hasard - 0.2, k.q2 - 0.2, mot(tel ? 240 : 360, tel ? 460 : 434, k.hasard, '200 demandes d’hier, au hasard', BL, 22) + IN(tel ? 150 : 780, tel ? 560 : 220, k.douze - 0.15, T(0, 0, '12 %', { s: 80, f: OR, w: 900 }) + T(0, 36, '24 sur 200', { s: 22, f: '#dfe6ff' }), 'stamp') + IN(tel ? 350 : 780, tel ? 550 : 340, k.juste - 0.2, G(0, 0, ok(34)) + G(0, 58, chip('un taux juste', VE, 22)), 'stamp'))
          + sc(k.q2 - 0.1, null, `<g data-id="panier">${G(tel ? 240 : 780, tel ? 548 : 330, F('M-92-40H92L70 58H-70z', U('bois'), ct(4)) + L('M-80-8H80M-74 24H74M-40-38L-34 56M40-38L34 56', '#2a160f', 3) + L('M-92-40H92', U('lai'), 9))}</g>`
            + rouges.map((_, i) => `<g data-id="r${i}" opacity="0">${pt(0, 0, 7, RG)}</g>`).join('') + mot(tel ? 240 : 780, tel ? 628 : 420, k.prend, 'tous les échecs', RG, 22)))
        + sc(k.panier - 0.25, k.q3 - 0.25,
          sc(k.panier - 0.2, k.salle - 0.35,
            IN(tel ? 240 : 300, tel ? 330 : 280, k.panier - 0.2, K(0, 0, tel ? 1.5 : 1.7, F('M-92-40H92L70 58H-70z', U('bois'), ct(3)) + many(24, (i) => pt(-56 + (i % 8) * 16, -50 + Math.floor(i / 8) * 13, 5.5, RG)) + L('M-92-40H92', U('lai'), 8) + L('M-80-8H80M-74 24H74', '#2a160f', 3)), 'pop')
            + mot(tel ? 240 : 300, tel ? 110 : 110, k.panier, 'Dans ce panier, tout a échoué', RG, 24)
            + IN(tel ? 240 : 720, tel ? 540 : 250, k.centpc - 0.2, T(0, 20, '100 %', { s: 96, f: RG, w: 900 }) + T(0, 66, 'un taux ?', { s: 26, f: '#fff' }), 'stamp') + IN(tel ? 240 : 720, tel ? 532 : 240, k.centpc + 0.7, L('M-130-50L130 50M130-50L-130 50', '#fff', 11) + L('M-130-50L130 50M130-50L-130 50', RG, 6), 'stamp'))
          + sc(k.salle - 0.3, null,
            mot(W / 2, tel ? 96 : 96, k.salle - 0.2, 'La salle d’attente', OR, 28)
            + salle.map((x, i) => IN(x, sol - 14, k.salle - 0.2 + i * 0.1, chaise + G(0, -8, perso('client', tel ? 180 : 240)), 'rise') + IN(x + 14, sol - (tel ? 215 : 280) - (i % 2) * 34, k.tousse - 0.3 + i * 0.18, AMB('bob', 4, 0.7, chip('kof !', RG, 22, { fond: '#3a0f28' }), i * 0.3))).join('')
            + sc(k.ville - 0.2, null, ville(tel ? 240 : 480, tel ? 300 : 232) + IN(tel ? 240 : 480, tel ? 340 : 266, k.ville, chip('Pas toute la ville', VE, 26), 'stamp'))))
        + sc(k.q3 - 0.2, null,
          mot(W / 2, 104, k.q3, tel ? 'Et les clients qui|écrivent en japonais ?' : 'Et les clients qui écrivent en japonais ?', VI, 26, k.places - 0.2)
          + sc(k.q3 - 0.1, k.places - 0.25, IN(px + (tel ? 0 : 120), tel ? 350 : 300, k.q3, planche(pw, ph, '') + grille(200, col, pas, 5, '#9db4f4') + sc(k.japonais, null, [27, 113, 176].map((i) => pt(...pos(i), 8, VI, 'stroke="#fff" stroke-width="2"')).join('')))
            + mot(tel ? 240 : 150, tel ? 516 : 230, k.trois, '3 par jour', VI, 28)
            + `<g data-id="loupe">${C(0, 0, 46, '#bdf0ff', `fill-opacity=".14" stroke="${INK}" stroke-width="12"`) + C(0, 0, 46, 'none', `stroke="${U('lai')}" stroke-width="7"`) + L('M34 34L78 78', INK, 18) + L('M34 34L78 78', '#e0a23a', 10)}</g>`
            + mot(tel ? 240 : 480, tel ? 580 : 452, k.aucun - 0.2, 'au hasard : presque aucun', RG, 22))
          + sc(k.places - 0.25, null,
            mot(W / 2, 110, k.places - 0.1, tel ? 'On leur réserve|des places' : 'On leur réserve des places', VE, 28)
            + langue(tel ? 82 : 190, 'français', '#9db4f4', k.places - 0.1, 12) + langue(tel ? 240 : 480, tel ? 'autres' : 'autres langues', '#8fd6c8', k.places + 0.1, 12) + langue(tel ? 398 : 770, 'japonais', VI, k.places + 0.3, 12)
            + IN(W / 2, tel ? 560 : 440, k.quota - 0.2, chip('Un quota pour chaque langue', OR, 26), 'stamp'))),
      tick(t, $) {
        const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(px + (tel ? 0 : 120) + Math.sin(t * 1.7) * 150)} ${n((tel ? 350 : 300) + Math.cos(t * 2.3) * 70)})`);
        const [bx, by] = tel ? [240, 520] : [780, 300];
        rouges.forEach((i, j) => {
          const el = $('r' + j); if (!el) return; const u = pr(t, k.prend - 0.2 + j * 0.05, 0.8, E.io), [x, y] = pos(i);
          el.setAttribute('transform', `translate(${n(lerp(px + x, bx - 56 + (j % 8) * 16, u))} ${n(lerp(py + y, by - 20 + Math.floor(j / 8) * 13, u) - Math.sin(u * Math.PI) * 60)})`); el.style.opacity = u > 0 ? 1 : 0;
        });
      },
    };
  };

  plans['Tout le dossier, ou rien'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const ax = tel ? [108, 372] : [200, 760], hp = tel ? 190 : 230;
    const page = (c) => R(-30, -38, 60, 76, PAP, `rx="5" ${ct(3)}`) + R(-30, -38, 60, 14, c, 'rx="4"') + lignes(-20, -12, 44, 3, '#b59c72', 14);
    const dx = tel ? 240 : 480, dy = tel ? 262 : 250;
    /* Cent dossiers : les deux gardent 1 + 18 + 81. */
    const A = [3, 14, 22, 35, 47, 51, 60, 68, 83, 96], B = [7, 11, 29, 33, 47, 55, 72, 78, 89, 91];
    const cw = tel ? 38 : 46, ch = tel ? 32 : 31, gx = tel ? 240 : 320, gy = tel ? 314 : 262;
    const cases = many(100, (i) => { const x = gx + (i % 10 - 4.5) * cw, y = gy + (Math.floor(i / 10) - 4.5) * ch; return G(x, y, `<g data-id="c${i}">${dossier(cw - 9, ch - 9, '#7884b8')}</g>`); });
    const legende = (x, y, a, nb, txt, c) => IN(x, y, a, R(-150, -31, 300, 62, INK, `rx="14" stroke="${c}" stroke-width="3"`) + T(-100, 13, nb, { s: 36, f: c, w: 900 }) + T(34, 8, txt, { s: 21, f: '#fff', max: 190 }), 'droite');
    return {
      html: sc(t0 + 0.05, k.dix - 0.3,
        qui(ax[0], sol - 12, hp, t0 + 0.1, 'robot', 'l’assistant', 'gauche')
        + qui(ax[1], sol - 12, hp, k.second - 0.3, 'robot', 'la comptabilité', 'droite')
        + IN(ax[0], sol - hp - (tel ? 44 : 44), t0 + 0.4, bulle('Un remboursement', OR, 'g', 22), 'pop', { z: k.second - 0.1 })
        + DRAW(`M${ax[0] + 66} ${sol - 150}Q${dx} ${sol - (tel ? 240 : 250)} ${ax[1] - 66} ${sol - 150}`, OR, 5, k.second - 0.2, 0.9) + IN(ax[1] - 66, sol - 150, k.second + 0.6, F('M4 4L-26-6-10-26z', OR), 'pop')
        + mot(dx, sol - (tel ? 270 : 262), k.compta - 0.2, 'passe la main', OR, 22, k.etape - 0.2)
        + IN(dx, dy - (tel ? 40 : 40), k.etape - 0.2, dossier(tel ? 190 : 240, 150) + T(0, 58, 'un dossier', { s: 22, f: ENC }), 'pop')
        + [0, 1, 2, 3].map((i) => IN(dx - (tel ? 66 : 84) + i * (tel ? 44 : 56), dy - 56 - i * 3, k.etape + i * 0.5, page(i % 2 ? '#5a8fd0' : '#d9466b'), 'drop')).join('')
        + mot(dx, tel ? 100 : 74, k.etape, 'chaque étape, une page', BL, 22, k.complet - 0.2)
        + IN(dx, tel ? 130 : 108, k.trace - 0.3, terme('Trace', 'le dossier complet d’une demande', tel ? 420 : 440), 'stamp'))
        + sc(k.dix - 0.25, k.seule - 0.3,
          IN(gx, gy, k.dix - 0.25, planche(10 * cw + 22, 10 * ch + 22, ''), 'pop') + cases
          + mot(W / 2, tel ? 92 : 78, k.dix, tel ? 'Chacun garde 1 dossier|sur 10, de son côté' : 'Chacun garde 1 dossier sur 10, de son côté', OR, 24)
          + legende(tel ? 240 : 760, tel ? 506 : 180, k.entier - 0.2, '1', 'dossier entier', VE)
          + legende(tel ? 240 : 760, tel ? 574 : 258, k.trous - 0.2, '18', 'avec des trous', RG)
          + legende(tel ? 240 : 760, tel ? 642 : 336, k.trous + 0.6, '81', 'pas gardés', '#8892c0')
          + sc(k.dix + 0.5, k.entier - 0.3, mot(tel ? 130 : 760, tel ? 520 : 190, k.dix + 0.6, 'l’assistant : 10', '#5fd0e0', 22) + mot(tel ? 350 : 760, tel ? 520 : 270, k.memes - 0.2, 'la compta : 10', VI, 22))
          + mot(tel ? 240 : 760, tel ? 600 : 350, k.memes + 0.2, 'pas les mêmes !', RG, 24, k.entier - 0.3))
        + sc(k.seule - 0.25, null,
          mot(W / 2, tel ? 100 : 90, k.seule - 0.1, tel ? 'Une seule décision,|au départ' : 'Une seule décision, au départ de la demande', OR, 28)
          + IN(tel ? 240 : 480, tel ? 230 : 200, k.depart - 0.3, C(0, 0, 90, U('h-or')) + C(0, 0, 56, U('lai'), ct(4)) + C(0, 0, 40, INK) + T(0, -2, 'garder ?', { s: 20, f: OR }) + T(0, 22, 'oui', { s: 24, f: '#fff' }), 'stamp')
          + qui(tel ? 108 : 220, sol - 12, hp, k.seule, 'robot', 'l’assistant') + qui(tel ? 372 : 740, sol - 12, hp, k.seule + 0.2, 'robot', 'la comptabilité')
          + [tel ? 108 : 220, tel ? 372 : 740].map((x, i) => DRAW(`M${tel ? 240 : 480} ${tel ? 290 : 258}Q${x} ${tel ? 290 : 220} ${x} ${sol - hp - 60}`, OR, 5, k.garde - 0.3 + i * 0.3, 0.8) + IN(x, sol - hp - 38, k.garde + 0.3 + i * 0.3, dossier(92, 60) + G(34, -24, ok(18)), 'pop')).join('')
          + IN(W / 2, tel ? 696 : 440, k.suit - 0.3, chip('Tout le monde suit', VE, 26), 'stamp')),
      tick(t, $) {
        const g = cl((t - k.entier + 0.2) / 0.3), h = cl((t - k.trous + 0.1) / 0.3), j = cl((t - k.trous - 0.7) / 0.3), m = t >= k.memes - 0.2, d = t >= k.dix + 0.8;
        for (let i = 0; i < 100; i++) {
          const el = $('c' + i); if (!el) continue; const a = A.includes(i), b = B.includes(i), p = el.firstChild;
          let c = '#7884b8'; if (a && d) c = '#5fd0e0'; if (b && m) c = '#c39bff';
          if (a && b && g > 0.5) c = VE; else if ((a !== b) && h > 0.5) c = RG;
          p.setAttribute('fill', c); el.style.opacity = !a && !b ? 1 - j * 0.65 : 1;
          el.setAttribute('transform', a && b && g > 0 ? `scale(${(1 + 0.35 * g + Math.sin(t * 5) * 0.05).toFixed(3)})` : '');
        }
      },
    };
  };

  plans['Des notes, pas des cases'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const note = (a, txt, sous, i) => IN(tel ? 240 : 560, tel ? 130 + i * 114 : 130 + i * 118, a - 0.15, papier(tel ? 420 : 540, tel ? 108 : 96, [-1.4, 1.2, -0.8][i]) + T(0, -4, txt, { s: 24, f: ENC, max: tel ? 396 : 510 }) + T(0, 30, sous, { s: 22, f: '#a32550', max: tel ? 396 : 510 }), 'gauche');
    /* Les 24 notes et leurs quatre familles. */
    const fam = [['promis, pas fait', 13, RG], ['l’outil plante', 5, OR], ['réponse coupée', 3, VI], ['autres', 3, BL]];
    const centres = tel ? [[148, 300], [366, 240], [150, 480], [362, 470]] : [[222, 270], [500, 206], [668, 338], [832, 206]];
    const h = des(51), notes = fam.flatMap(([, q, c], f) => Array.from({ length: q }, (_, i) => {
      const a = i * 2.4, r = 17 * Math.sqrt(i + 0.5) * (f === 0 ? 1.15 : 1.1);
      return { f, c, de: [(tel ? 40 : 190) + h() * (tel ? 400 : 580), (tel ? 180 : 130) + h() * (tel ? 330 : 240)], vers: [centres[f][0] + Math.cos(a) * r * 1.2, centres[f][1] + Math.sin(a) * r * 1.2] };
    }));
    const traces = Array.from({ length: 13 }, (_, i) => (tel ? [60 + (i % 5) * 90, 170 + Math.floor(i / 5) * 76] : [180 + (i % 7) * 100, 130 + Math.floor(i / 7) * 88]));
    return {
      html: sc(t0 + 0.05, k.bout - 0.25,
        sc(t0 + 0.05, k.promet - 0.25,
          qui(tel ? 120 : 220, sol - 12, tel ? 240 : 270, t0 + 0.1, 'albert', 'Albert')
          + IN(tel ? 340 : 600, tel ? 300 : 260, t0 + 0.2, planche(tel ? 240 : 430, tel ? 300 : 260, '24 échecs') + many(24, (i) => pt((i % 4 - 1.5) * (tel ? 48 : 90), (tel ? -70 : -40) + Math.floor(i / 4) * (tel ? 36 : 28), 8, RG)), 'pop', { z: k.coche - 0.3 })
          + IN(tel ? 340 : 600, tel ? 260 : 240, k.coche - 0.2, papier(tel ? 220 : 300, 220, 2) + [0, 1, 2, 3].map((i) => R(-90, -64 + i * 42, 30, 30, 'none', `rx="5" stroke="${ENC}" stroke-width="3"`) + R(-46, -54 + i * 42, tel ? 120 : 150, 8, '#c8b088', 'rx="4"')).join(''), 'pop', { z: k.phrase - 0.3 }) + IN(tel ? 340 : 600, tel ? 260 : 240, k.coche + 0.5, L('M-100-90L100 90M100-90L-100 90', RG, 12), 'stamp', { z: k.phrase - 0.3 })
          + IN(tel ? 340 : 600, tel ? 260 : 240, k.phrase - 0.2, papier(tel ? 240 : 380, 220, -2) + DRAW(tel ? 'M-92-40q23-20 46 0t46 0 46 0 46 0' : 'M-150-40q30-20 60 0t60 0 60 0 60 0 60 0', ENC, 4, k.phrase, 0.9) + DRAW(tel ? 'M-92 14q23-20 46 0t46 0 46 0' : 'M-150 14q30-20 60 0t60 0 60 0 60 0', ENC, 4, k.phrase + 0.8, 0.9) + T(0, 78, 'avec ses mots', { s: 24, f: '#a32550' }), 'pop'))
          + note(k.promet, '« Promet un remboursement,', 'ne l’a jamais créé. »', 0) + note(k.outil, '« L’outil de commande plante,', 'il abandonne. »', 1) + note(k.coupee, '« Réponse coupée', 'au milieu. »', 2)
          + sc(k.promet - 0.2, null, tel ? qui(270, sol - 12, 200, k.promet - 0.2, 'albert', 'Albert') : qui(160, sol - 12, 230, k.promet - 0.2, 'albert', 'Albert')))
        + sc(k.bout - 0.2, k.regarde - 0.3,
          IN(W / 2, tel ? 370 : 268, k.bout - 0.2, planche(tel ? 440 : 880, tel ? 440 : 300, ''), 'pop')
          + notes.map((_, i) => `<g data-id="n${i}" opacity="0">${R(-9, -11, 18, 22, PAP, `rx="2" ${ct(2)}`)}<circle r="5" cy="1"/></g>`).join('')
          + centres.map(([x, y], f) => cercle(x, y, f === 0 ? (tel ? 100 : 118) : 66, f === 0 ? (tel ? 88 : 98) : 52, k.familles + f * 0.2, fam[f][2]) + IN(x, y + (f === 0 ? (tel ? 100 : 108) : 62), f === 0 ? k.nomme - 0.2 : k.nomme + f * 0.35, chip(fam[f][0], fam[f][2], 19, { fond: INK }), 'pop')).join('')
          + mot(W / 2, 94, k.bout, '24 notes : des familles', OR, 26, k.treize - 0.2)
          + mot(W / 2, 94, k.treize - 0.1, tel ? '13 fois la même :|annoncer, sans faire' : '13 fois la même : annoncer une action, sans la faire', RG, 25, k.liste - 0.2)
          + mot(W / 2, 94, k.liste - 0.1, tel ? 'La liste vient|de ce qu’il a lu' : 'La liste vient de ce qu’il a lu', VE, 27)
          + IN(centres[0][0], centres[0][1], k.treize, C(0, 0, 38, INK, `opacity=".85" stroke="#fff" stroke-width="3"`) + T(0, 16, '13', { s: 44, f: '#fff', w: 900 }), 'stamp')
          + mot(W / 2, tel ? 650 : 446, k.imagine - 0.2, 'pas de ce qu’il imaginait', GR, 22))
        + sc(k.regarde - 0.25, null,
          sc(k.regarde - 0.2, k.malade - 0.3,
            traces.map(([x, y], i) => IN(x, y, k.regarde - 0.2 + i * 0.07, dossier(70, 54) + G(0, 4, ok(16)), 'pop')).join('')
            + mot(W / 2, tel ? 96 : 76, k.regarde, 'Les 13 traces', OR, 28)
            + mot(tel ? 240 : 340, tel ? 430 : 340, k.erreur - 0.1, 'aucune erreur', VE, 28) + mot(tel ? 240 : 620, tel ? 494 : 340, k.normale - 0.2, 'une fin normale', VE, 28))
          + sc(k.malade - 0.25, k.preuve - 0.3,
            qui(tel ? 120 : 250, sol - 12, tel ? 220 : 260, k.malade - 0.2, 'client', '')
            + IN(tel ? 150 : 290, tel ? 200 : 140, k.malade, bulle('Je suis malade.', RG, 'g', 24), 'pop')
            + qui(tel ? 360 : 710, sol - 12, tel ? 220 : 260, k.ratee - 0.3, 'robot', '', 'droite')
            + IN(tel ? 390 : 690, tel ? 300 : 140, k.ratee, bulle('Tout va bien !', VE, 'd', 24), 'pop') + mot(W / 2, tel ? 96 : 76, k.ratee - 0.1, tel ? 'Une conversation ratée|ne le sait pas' : 'Une conversation ratée ne le sait pas', VI, 25))
          + sc(k.preuve - 0.25, null,
            C(W / 2, tel ? 340 : 280, 220, U('h-rg'))
            + IN(W / 2, tel ? 350 : 280, k.preuve - 0.2, R(-210, -140, 420, 280, U('bois'), `rx="12" ${ct(4)}`) + R(-196, -126, 392, 252, PAP, 'rx="4"') + L('M0-126V126', '#b59c72', 3) + T(0, -88, 'Livre des remboursements', { s: 25, f: ENC }) + many(5, (i) => L(`M-180 ${-56 + i * 40}H180`, '#b59c72', 2)), 'rise')
            + IN(W / 2, tel ? 370 : 300, k.existe - 0.5, G(0, 0, chip('INTROUVABLE', RG, 44, { fond: '#fff1f1', f: '#a31f45' }), 'transform="rotate(-10)"'), 'stamp')
            + mot(W / 2, tel ? 120 : 92, k.preuve, 'La seule preuve', OR, 30))),
      tick(t, $) {
        notes.forEach((p, i) => {
          const el = $('n' + i); if (!el) return; const a = pr(t, k.bout - 0.1 + i * 0.04, 0.5, E.back), u = pr(t, k.familles - 0.2 + i * 0.025, 1, E.io);
          el.setAttribute('transform', `translate(${n(lerp(p.de[0], p.vers[0], u))} ${n(lerp(p.de[1], p.vers[1], u))}) scale(${a.toFixed(3)})`); el.style.opacity = a > 0 ? 1 : 0; el.lastChild.setAttribute('fill', u > 0.5 ? p.c : '#c93a5c');
        });
      },
    };
  };

  plans['Un modèle pour étiqueter'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const h = des(61), nuee = L(Array.from({ length: 1400 }, () => `M${n((h() - 0.5) * (tel ? 420 : 860))} ${n((h() - 0.5) * (tel ? 380 : 260))}h.1`).join(''), RG, 4.5, 'opacity=".9"');
    const fam = [['Promis', RG], ['Outil', OR], ['Coupée', VI], ['Confus', BL]];
    const bx = (i) => (tel ? 66 + i * 116 : 420 + i * 136), by = tel ? 520 : 420;
    const boite = (nom, c) => F('M-52-56H52L44 0H-44z', U('bois'), ct(3.5)) + R(-56, -66, 112, 12, c, `rx="4" ${ct(3)}`) + R(-46, -40, 92, 28, PAP, `rx="4" ${ct(2)}`) + T(0, -19, nom, { s: 19, f: ENC, max: 86 });
    const vol = many(20, (i) => `<g data-id="v${i}" opacity="0">${pt(0, 0, 7, fam[i % 4][1])}</g>`);
    const scores = [19, 20, 20, 11];
    const ligneJ = (i) => (tel ? 204 + i * 92 : 154 + i * 76);
    const barres = fam.map(([nom, c], i) => { const y = ligneJ(i), x0 = tel ? 132 : 300, l = tel ? 250 : 460; return IN(0, 0, k.compare - 0.2 + i * 0.2, T(x0 - 16, y + 8, nom, { s: 24, f: '#fff', a: 'end' }) + R(x0, y - 17, l, 34, INK, `rx="17" stroke="${U('lai')}" stroke-width="3"`) + `<rect data-id="s${i}" x="${x0 + 4}" y="${y - 13}" width="0" height="26" rx="13" fill="${VE}"/>` + T(x0 + l + 46, y + 10, scores[i] + '/20', { s: 26, f: '#fff' }), 'fade'); }).join('');
    const carteB = (x, y, a) => IN(x, y, a, R(-100, -62, 200, 124, '#3a6fc4', `rx="12" ${ct(3.5)}`) + R(-100, -40, 200, 24, INK) + T(-82, 16, '•••• •••• ••••', { s: 22, f: '#fff', a: 'start' }) + T(-82, 44, 'carte bancaire', { s: 19, f: '#dfe6ff', a: 'start' }), 'pop');
    return {
      html: sc(t0 + 0.05, k.confie - 0.25,
        sc(t0, k.mille - 0.4, IN(W / 2, tel ? 330 : 270, t0 + 0.1, planche(tel ? 300 : 360, 220, '') + grille(24, 6, 40, 9, RG), 'pop') + mot(W / 2, tel ? 150 : 110, k.piste - 0.4, '24 échecs : une piste', OR, 28))
        + IN(W / 2, tel ? 340 : 270, k.mille - 0.4, planche(tel ? 444 : 900, tel ? 400 : 280, '') + nuee, 'pop')
        + IN(W / 2, tel ? 340 : 270, k.mille - 0.1, R(-180, -62, 360, 124, INK, `rx="18" stroke="${RG}" stroke-width="4"`) + T(0, 10, '7 000', { s: 64, f: '#fff', w: 900 }) + T(0, 45, 'échecs sur le mois', { s: 23, f: RG }), 'stamp'))
        + sc(k.confie - 0.2, k.comme - 0.3,
          qui(tel ? 118 : 160, tel ? 360 : sol - 12, tel ? 180 : 230, k.confie - 0.2, 'robot', 'un modèle', 'gauche')
          + IN(tel ? 340 : 400, tel ? 240 : 160, k.confie, papier(tel ? 200 : 240, tel ? 170 : 180, 2) + T(0, -46, 'Les familles', { s: 22, f: ENC }) + fam.map(([nom, c], i) => C(-56, -20 + i * 30, 7, c, ct(2)) + T(-36, -13 + i * 30, nom, { s: 20, f: ENC, a: 'start' })).join(''), 'droite', { z: k.lot - 0.3 })
          + sc(k.range - 0.2, k.lot - 0.3, fam.map(([nom, c], i) => G(bx(i), by, boite(nom, c))).join('') + vol + mot(tel ? 240 : 700, tel ? 610 : 246, k.range, tel ? 'un échec, une seule famille' : 'chaque échec dans une seule', VE, 22))
          + IN(tel ? 240 : 500, tel ? 520 : 430, k.lot - 0.25, F('M-130-150H130V0H-130z', U('bois'), ct(4)) + L('M-130-100H130M-130-50H130M-60-150V0M60-150V0', '#2a160f', 4) + R(-80, -110, 160, 60, PAP, `rx="6" ${ct(3)}`) + T(0, -70, 'un lot', { s: 32, f: ENC, w: 900 }), 'drop')
          + IN(tel ? 370 : 740, tel ? 270 : 200, k.presse - 0.2, C(0, 0, 70, U('h-or')) + C(0, 0, 34, '#f4f0ff') + C(13, -10, 28, '#16235a') + G(0, 62, chip('en différé', BL, 22)), 'pop')
          + IN(tel ? 370 : 760, tel ? 600 : 350, k.moitie - 0.2, F('M-74-36H46L80 0 46 36H-74z', OR, ct(3.5)) + C(52, 0, 6, INK) + T(-16, -4, 'moitié', { s: 24, f: ENC }) + T(-16, 24, 'prix', { s: 24, f: ENC }), 'stamp')
          + IN(W / 2, tel ? 110 : 110, k.api - 0.35, terme('Message Batches API', 'un lot, traité en différé', tel ? 444 : 500), 'stamp'))
        + sc(k.comme - 0.25, k.leon - 0.5,
          sc(k.comme - 0.2, k.compare - 0.35,
            mot(W / 2, 100, k.comme, tel ? 'Range-t-il|comme Albert ?' : 'Range-t-il comme Albert ?', OR, 30)
            + qui(tel ? 116 : 190, sol - 12, tel ? 200 : 240, k.comme - 0.1, 'albert', 'Albert', 'gauche') + qui(tel ? 364 : 770, sol - 12, tel ? 200 : 240, k.comme + 0.1, 'robot', 'le modèle', 'droite')
            + IN(W / 2, tel ? 290 : 280, k.quatrevingts - 0.2, [2, 1, 0].map((i) => G(i * 8, -i * 8, papier(150, 180, 0, false))).join('') + T(0, 6, '80', { s: 56, f: ENC, w: 900 }) + T(0, 40, 'échecs', { s: 22, f: '#a32550' }), 'pop')
            + IN(W / 2, tel ? 310 : 250, k.sans - 0.2, R(-9, -130, 18, 300, '#7a1830', `rx="8" ${ct(3)}`), 'leve') + mot(W / 2, tel ? 600 : 440, k.sans, 'sans regarder', VI, 24))
          + sc(k.compare - 0.3, null,
            mot(W / 2, tel ? 92 : 84, k.compare - 0.2, tel ? 'D’accord avec Albert,|famille par famille' : 'D’accord avec Albert, famille par famille', OR, 25) + barres
            + mot(W / 2, tel ? 586 : 458, k.neuf - 0.2, tel ? 'au total : presque|9 sur 10' : 'au total : presque 9 sur 10', VE, 25, k.vaut - 0.2)
            + IN(tel ? 428 : 900, ligneJ(3) + (tel ? 40 : 0), k.deux, ko(22), 'stamp')
            + IN(W / 2, tel ? 586 : 458, k.vaut - 0.1, chip(tel ? 'Ce compte ne vaut rien' : 'Ce compte-là ne vaut rien', RG, 25), 'pop', { z: k.precise - 0.2 })
            + IN(W / 2, tel ? 620 : 458, k.precise - 0.15, chip(tel ? 'préciser la définition,|et recommencer ↻' : 'préciser la définition, et recommencer ↻', VE, 25), 'stamp')))
        + sc(k.leon - 0.45, null,
          qui(tel ? 120 : 190, sol - 12, tel ? 230 : 270, k.leon - 0.4, 'leon', 'Léon, la sécurité', 'gauche')
          + mot(W / 2, tel ? 100 : 88, k.leon - 0.2, 'Avant tout envoi', OR, 30)
          + IN(tel ? 330 : 500, tel ? 260 : 270, k.leon, papier(tel ? 240 : 300, 230, -2) + T(-100, -58, 'Client :', { s: 22, f: ENC, a: 'start' }) + T(-100, -28, 'M. Dupont', { s: 22, f: ENC, a: 'start' }) + lignes(-100, 6, 200, 4), 'pop')
          + IN(tel ? 320 : 470, tel ? 228 : 238, k.retirer - 0.1, R(-92, -4, tel ? 140 : 150, 30, '#0b0b14', 'rx="4"'), 'etire')
          + carteB(tel ? 360 : 770, tel ? 490 : 270, k.cartes - 0.7) + IN(tel ? 360 : 770, tel ? 486 : 268, k.cartes, R(-92, -2, 184, 30, '#0b0b14', 'rx="4"'), 'etire')
          + IN(tel ? 340 : 640, tel ? 620 : 440, k.cartes + 0.2, chip('noms et cartes retirés', VE, 22), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 20; i++) { const el = $('v' + i); if (!el) continue; const a = k.range + i * 0.1, u = pr(t, a, 0.7, E.in); const x0 = tel ? 120 : 220, y0 = tel ? 270 : 300; el.setAttribute('transform', `translate(${n(lerp(x0, bx(i % 4) + ((i * 7) % 30) - 15, u))} ${n(lerp(y0, by - 64, u) - Math.sin(u * Math.PI) * 120)})`); el.style.opacity = u > 0 && u < 1 ? 1 : 0; }
        for (let i = 0; i < 4; i++) { const el = $('s' + i); if (!el) continue; const p = pr(t, k.compare + i * 0.25, 1); el.setAttribute('width', n(((tel ? 250 : 460) - 8) * scores[i] / 20 * p)); el.setAttribute('fill', i === 3 && t > k.famille - 0.2 ? RG : VE); }
      },
    };
  };

  plans['Le faux coupable'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const voies = tel ? ['M40 190C160 190 180 260 440 260', 'M40 190C160 190 180 430 440 430'] : ['M70 250C300 250 320 160 890 160', 'M70 250C300 250 320 350 890 350'];
    const pos = (v, u) => { const [x0, x1, y0, y1] = tel ? [40, 440, 190, v ? 430 : 260] : [70, 890, 250, v ? 350 : 160]; const s = cl(u * 1.7); return [lerp(x0, x1, u), lerp(y0, y1, s * s * (3 - 2 * s))]; };
    const billes = many(36, (i) => `<g data-id="b${i}">${pt(0, 0, 6, '#9db4f4')}</g>`);
    const jy = tel ? 520 : 390, jh = tel ? 240 : 190;
    const jx = tel ? [62, 180, 300, 418] : [210, 390, 570, 750];
    const pct = [12, 15, 29, 62], noms = ['toutes', 'rapide', tel ? 'remb.' : 'remboursements', 'croisé'], coul = [VI, BL, OR, RG], quand = [k.moyenne - 0.6, k.taux - 0.1, k.remb + 0.4, k.soixante - 0.2];
    const venn = (x, y, c, nom, dx) => C(x, y, tel ? 120 : 140, c, `fill-opacity=".2" stroke="${c}" stroke-width="5"`) + T(x + dx, y - (tel ? 134 : 152), nom, { s: 22, f: c });
    const v1 = tel ? [176, 330] : [380, 300], v2 = tel ? [304, 330] : [580, 300];
    return {
      html: sc(t0 + 0.05, k.comparer - 0.35,
        sc(t0, k.taux - 0.3,
          voies.map((d, i) => L(d, INK, 52) + L(d, i ? '#3b4a8c' : '#8a6a2a', 44) + L(d, i ? BL : OR, 3, 'stroke-dasharray="12 14"')).join('') + billes
          + IN(tel ? 330 : 700, tel ? 212 : 108, k.rapide - 0.2, chip('chemin rapide', OR, 22, { fond: INK }), 'pop')
          + IN(tel ? 330 : 700, tel ? 480 : 402, t0 + 0.4, chip('chemin normal', BL, 22, { fond: INK }), 'pop')
          + mot(tel ? 140 : 300, tel ? 150 : 100, k.court - 0.2, 'consignes raccourcies', VI, 21, k.trois - 0.2)
          + IN(tel ? 130 : 420, tel ? 540 : 250, k.trois - 0.2, C(0, 0, 66, '#3b4a8c', ct(4)) + F('M0 0V-66A66 66 0 1 1-66 0z', RG, ct(3)) + C(0, 0, 32, INK) + T(0, 10, '3/4', { s: 28, f: '#fff' }) + G(0, 92, chip('des échecs', RG, 20)), 'pop', { z: k.moitie - 0.3 })
          + mot(tel ? 360 : 760, tel ? 556 : 250, k.moitie - 0.1, tel ? 'plus de la moitié|de toutes les|demandes' : 'plus de la moitié de|toutes les demandes', BL, 22)
          + qui(tel ? 300 : 130, sol - 12, tel ? 170 : 200, k.trouve - 0.5, 'albert', '', 'rise', { z: k.moitie - 0.3 })
          + IN(tel ? 300 : 160, tel ? 450 : 260, k.trouve - 0.3, bulle('Ah, ben voilà !|On a trouvé.', OR, tel ? 'd' : 'g', 22), 'pop', { z: k.moitie - 0.3 })
          + IN(W / 2, tel ? 120 : 104, k.vite - 0.05, G(0, 0, chip('Pas si vite !', RG, 40, { fond: '#3a0f28' }), 'transform="rotate(-5)"'), 'stamp', { z: k.moitie + 1.6 }))
        + sc(k.taux - 0.25, null,
          mot(W / 2, tel ? 96 : 84, k.taux - 0.2, 'Taux d’échec', OR, 30, k.lift - 0.3)
          + [0, 1].map((i) => IN(tel ? 150 + i * 180 : 340 + i * 280, jy, t0, '', 'fade') + G(tel ? 150 + i * 180 : 340 + i * 280, jy, tube('j' + i, jh, coul[i], noms[i]) + `<g data-fx="pop" data-a="${quand[i]}">${T(0, -jh - 22, pct[i] + ' %', { s: 38, f: '#fff', w: 900 })}</g>`)).join('')))
        + sc(k.comparer - 0.3, k.croise - 0.35,
          jx.slice(0, 3).map((x, i) => G(x, jy, tube('h' + i, jh, coul[i], noms[i]) + T(0, -jh - 22, i < 2 ? pct[i] + ' %' : '', { s: 32, f: '#fff', w: 900 }) + (i === 2 ? `<g data-fx="pop" data-a="${k.remb + 0.3}">${T(0, -jh - 22, '29 %', { s: 38, f: OR, w: 900 })}</g>` : ''))).join('')
          + DRAW(`M${jx[0] - 44} ${jy - jh * 0.186}H${jx[2] + 60}`, '#fff', 3, k.comparer, 1)
          + IN(tel ? 380 : 750, tel ? 200 : 220, k.comparer, chip('taux du groupe|÷|taux de tous', VI, 22, { fond: INK }), 'pop', { z: k.groupe - 0.2 })
          + IN(W / 2, tel ? 106 : 92, k.lift - 0.35, terme('Lift', 'le taux du groupe, comparé à celui de tous', tel ? 444 : 520), 'stamp', { z: k.cohorte - 0.5 })
          + IN(W / 2, tel ? 106 : 92, k.cohorte - 0.4, terme('Cohorte', 'des demandes qui partagent un trait', tel ? 444 : 500), 'stamp', { z: k.remb - 0.3 })
          + IN(tel ? 400 : 750, tel ? 240 : 250, k.groupe - 0.1, [[-34, -20], [12, -40], [30, 8], [-12, 30], [-4, -6]].map(([x, y]) => pt(x, y, 8, OR)).join('') + EL(0, -4, 66, 62, OR, `fill-opacity=".08" stroke="${OR}" stroke-width="3" stroke-dasharray="10 8"`), 'pop', { z: k.remb - 0.3 })
          + mot(W / 2, tel ? 106 : 92, k.remb - 0.2, 'Les remboursements ?', OR, 28)
          + IN(tel ? 418 : 750, tel ? 210 : 220, k.brule - 0.1, AMB('pulse', 0.08, 0.8, C(0, 0, 80, U('h-rg')) + F('M0-48C30-16 40 2 30 28C18 54-24 52-32 24C-36 6-22-6-18-18C-8-6-8 0-2 4C8-14-4-30 0-48z', '#ff8a3c', ct(3))) + G(0, 74, chip('On brûle', RG, 24)), 'stamp'))
        + sc(k.croise - 0.3, null,
          mot(W / 2, 92, k.croise - 0.2, 'On croise les deux', OR, 28, k.adresse - 0.2)
          + IN(0, 0, k.croise - 0.2, venn(v1[0], v1[1], BL, 'chemin rapide', tel ? -44 : -90), 'fade') + IN(0, 0, k.croise + 0.3, venn(v2[0], v2[1], OR, 'remboursements', tel ? 44 : 90), 'fade')
          + IN(W / 2, v1[1], k.soixante - 0.2, C(0, 0, 90, U('h-rg')) + T(0, 14, '62 %', { s: tel ? 46 : 54, f: '#fff', w: 900 }) + T(0, 44, 'd’échecs', { s: 20, f: '#ffd0d8' }), 'stamp')
          + mot(W / 2, tel ? 520 : 476, k.cinq - 0.2, '5 fois la moyenne', RG, 28)
          + IN(W / 2, v1[1] - 64, k.adresse - 0.1, AMB('bob', 5, 1.2, C(0, -24, 22, RG, ct(3.5)) + F('M-8-6L0 18 8-6z', RG, ct(2.5)) + C(0, -24, 8, '#fff')), 'drop')
          + mot(W / 2, tel ? 96 : 92, k.adresse, tel ? 'La voilà,|l’adresse !' : 'La voilà, l’adresse !', VE, 32)),
      tick(t, $) {
        for (let i = 0; i < 36; i++) { const el = $('b' + i); if (!el) continue; const v = i % 9 < 5 ? 0 : 1, u = (t * 0.11 + i * 0.618) % 1, [x, y] = pos(v, u); el.setAttribute('transform', `translate(${n(x)} ${n(y + ((i * 13) % 22) - 11)})`); el.lastChild.setAttribute('fill', t > k.trois - 0.2 && t < k.moitie && (v === 0 ? i % 2 === 0 : i % 11 === 5) ? RG : '#dfe6ff'); }
        const H = (p) => jh * p / 65;
        [0, 1].forEach((i) => remplit($('j' + i), H(pct[i]), pr(t, quand[i] - 0.2, 1)));
        [0, 1, 2].forEach((i) => remplit($('h' + i), H(pct[i]), i < 2 ? 1 : pr(t, k.remb + 0.1, 1.2)));
      },
    };
  };

  plans['Que réparer en premier ?'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const pas = tel ? 19 : 22, gx = tel ? 240 : 360, gy = tel ? 270 : 250;
    const points = many(200, (i) => { const x = (i % 20 - 9.5) * pas, y = (Math.floor(i / 20) - 4.5) * pas; return `<circle data-id="q${i}" cx="${n(x)}" cy="${n(y)}" r="${tel ? 6 : 7}" fill="#9db4f4"/>`; });
    const horloge = C(0, 0, 70, U('lai'), ct(4)) + C(0, 0, 56, PAP, ct(3)) + F('M0 0V-52A52 52 0 0 1 52 0z', RG, 'opacity=".75"') + many(12, (i) => L(`M0-50v8`, ENC, 3, `transform="rotate(${i * 30})"`)) + L('M0 0V-40M0 0H30', ENC, 6) + C(0, 0, 6, ENC);
    const rang = (y, txt, c, a, fx = 'gauche') => IN(W / 2, y, a, R(-(tel ? 210 : 290), -34, tel ? 420 : 580, 68, PAP, `rx="12" ${ct(3.5)}`) + R(-(tel ? 210 : 290), -34, 16, 68, c, 'rx="6"') + T(8, 9, txt, { s: 25, f: ENC, max: tel ? 360 : 520 }), fx);
    return {
      html: sc(t0 + 0.05, k.deuxcents - 0.25,
        qui(tel ? 130 : 230, sol - 12, tel ? 250 : 280, t0 + 0.1, 'virginie', 'Virginie')
        + IN(tel ? 150 : 270, tel ? 300 : 160, k.grave - 0.9, bulle('D’accord.|Et c’est grave ?', RG, 'g', 28), 'pop')
        + qui(tel ? 370 : 720, sol - 12, tel ? 190 : 250, t0 + 0.5, 'albert', 'Albert', 'droite')
        + IN(tel ? 340 : 560, tel ? 128 : 180, k.nombre - 0.2, AMB('bob', 4, 1.4, T(0, 30, '123…', { s: 84, f: OR, w: 900 })), 'pop'))
        + sc(k.deuxcents - 0.2, k.quart - 0.35,
          IN(gx, gy, k.deuxcents - 0.2, planche(20 * pas + 24, 10 * pas + 24, '') + points, 'pop')
          + mot(W / 2, tel ? 96 : 90, k.deuxcents, tel ? '200 remboursements par jour|par ce chemin' : '200 remboursements par jour par ce chemin', OR, 23)
          + IN(tel ? 130 : 760, tel ? 440 : 170, k.echouent, T(0, 14, '62 %', { s: 52, f: RG, w: 900 }) + T(0, 46, 'échouent ici', { s: 21, f: '#fff' }), 'stamp')
          + IN(tel ? 350 : 760, tel ? 440 : 280, k.six - 0.3, T(0, 14, '6 %', { s: 52, f: BL, w: 900 }) + T(0, 46, 'ailleurs', { s: 21, f: '#fff' }), 'stamp')
          + IN(tel ? 240 : 360, tel ? 550 : 430, k.cent - 0.2, chip('110 échecs de trop, chaque jour', RG, 25, { fond: '#3a0f28' }), 'stamp', { z: k.evitables - 0.3 })
          + IN(W / 2, tel ? 580 : 438, k.evitables - 0.25, terme('Échecs évitables', '110 par jour, de trop', tel ? 430 : 460, RG), 'stamp'))
        + sc(k.quart - 0.3, k.exception - 0.3,
          IN(tel ? 120 : 250, tel ? 260 : 250, k.quart - 0.3, T(0, -6, '110', { s: 86, f: RG, w: 900 }) + T(0, 36, 'par jour', { s: 24, f: '#fff' }), 'pop')
          + IN(tel ? 250 : 450, tel ? 260 : 250, k.quart, T(0, 22, '×', { s: 70, f: OR }), 'pop')
          + IN(tel ? 380 : 680, tel ? 260 : 250, k.quart - 0.1, horloge + G(0, 106, chip('un quart d’heure', OR, 22)), 'pop')
          + mot(W / 2, tel ? 110 : 100, k.quart, tel ? 'chaque échec coûte|à la réception' : 'ce que chaque échec coûte à la réception', BL, 24, k.multiplie - 0.2)
          + mot(W / 2, tel ? 110 : 100, k.multiplie - 0.1, 'le nombre × le coût d’un cas', OR, 26)
          + IN(W / 2, tel ? 500 : 420, k.repare - 0.35, chip('= quoi réparer d’abord', VE, 30), 'stamp'))
        + sc(k.exception - 0.25, null,
          mot(W / 2, tel ? 100 : 88, k.exception - 0.15, 'Une seule exception', OR, 30)
          + `<g data-id="liste">${rang(tel ? 250 : 190, 'les remboursements jamais créés', OR, k.exception)}${rang(tel ? 340 : 274, 'le reste de la liste', GR, k.exception + 0.2)}</g>`
          + IN(W / 2, tel ? 480 : 390, k.virement - 0.3, F('M-66-36H66V30H-66z', '#2f9e6f', ct(3.5)) + T(0, 8, '€ →', { s: 30, f: '#fff' }) + G(0, 56, chip('virement chez le mauvais client', RG, 21)), 'pop', { z: k.devant - 0.5 })
          + rang(tel ? 250 : 190, tel ? 'virement au mauvais client' : 'un virement parti chez le mauvais client', RG, k.devant - 0.45, 'droite')
          + IN(W / 2, tel ? 520 : 456, k.devant - 0.1, chip(tel ? 'L’irrattrapable|passe toujours devant' : 'Ce qui ne se rattrape pas passe toujours devant', RG, 26, { fond: '#3a0f28' }), 'stamp')),
      tick(t, $) {
        const r = pr(t, k.echouent - 0.2, 1.4), s = t > k.cent - 0.2;
        for (let i = 0; i < 200; i++) { const el = $('q' + i); if (!el) break; const j = (i * 77) % 200; el.setAttribute('fill', j < 124 * r ? (s && j < 12 ? '#7a5a8a' : RG) : '#9db4f4'); }
        const l = $('liste'); if (l) l.setAttribute('transform', `translate(0 ${n(pr(t, k.devant - 0.5, 0.6, E.io) * 84)})`);
      },
    };
  };

  plans['Entre les dossiers'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const ag = tel ? [84, 240, 396] : [200, 480, 760];
    const rapport = (x, y, a) => IN(x, y, a, papier(tel ? 128 : 190, 170, 0, false) + T(0, -56, 'rapport', { s: 20, f: ENC }) + lignes(-(tel ? 48 : 74), -36, tel ? 96 : 148, 5, '#b59c72', 22), 'rise');
    const meme = (x, y) => [1, 3].map((i) => R(-(tel ? 48 : 74) + x, y - 37 + i * 22, (tel ? 96 : 148) - 24, 10, RG, 'rx="3"')).join('') + R(x - (tel ? 48 : 74), y - 37 + 88, (tel ? 96 : 148), 10, RG, 'rx="3"');
    /* L'arbre : un paiement, 3, 9, 27 appels. */
    const y0 = tel ? 158 : 110, dy = tel ? 130 : 96, L0 = tel ? 440 : 820;
    const X = (niv, i) => W / 2 + ((i + 0.5) / 3 ** niv - 0.5) * L0;
    const branches = (niv, a, c) => many(3 ** niv, (i) => DRAW(`M${n(X(niv - 1, Math.floor(i / 3)))} ${y0 + (niv - 1) * dy}L${n(X(niv, i))} ${y0 + niv * dy}`, c, 4 - niv, a, 0.6) + IN(X(niv, i), y0 + niv * dy, a + 0.4 + i * 0.015, C(0, 0, [0, 15, 11, 6][niv], c, ct(2)), 'pop'));
    const grad = (x, y, a, txt, c) => IN(x, y, a, chip(txt, c, 20, { fond: INK }), 'pop');
    const px = tel ? [70, 410] : [230, 730], py = tel ? [500, 270] : [380, 180];
    return {
      html: sc(t0 + 0.05, k.party - 0.25,
        [0, 1].map((i) => IN(tel ? 120 + i * 240 : 250 + i * 460, tel ? 330 : 270, t0 + 0.1 + i * 0.15, dossier(tel ? 160 : 240, tel ? 200 : 210) + lignes(-60, -40, 120, 4, '#a8792f'), 'rise')).join('')
        + IN(W / 2, tel ? 330 : 270, k.entre - 0.2, C(0, 0, 130, U('h-rg')) + AMB('pulse', 0.08, 1, T(0, 30, '?', { s: 100, f: '#fff', w: 900 })), 'pop')
        + mot(W / 2, tel ? 120 : 100, t0 + 0.4, tel ? 'Des problèmes entre|les dossiers' : 'Des problèmes entre les dossiers', OR, 30))
        + sc(k.party - 0.2, k.autre - 0.25,
          mot(W / 2, tel ? 96 : 84, k.party, tel ? 'Raclette party :|3 agents, en même temps' : 'Raclette party : 3 agents en même temps', OR, 25)
          + ag.map((x, i) => qui(x, sol - 12, tel ? 150 : 170, k.party - 0.1 + i * 0.15, 'robot', 'agent ' + (i + 1)) + rapport(x, tel ? 290 : 190, k.trois + i * 0.15) + IN(x + (tel ? 46 : 76), tel ? 360 : 260, k.bon + i * 0.15, ok(20), 'stamp', { z: k.cote - 0.1 })).join('')
          + sc(k.cote - 0.1, null, ag.map((x) => meme(x, tel ? 290 : 190)).join(''))
          + IN(W / 2, tel ? 425 : 322, k.double - 0.5, chip(tel ? 'les mêmes recherches :|plus de la moitié|en double' : 'les mêmes recherches : plus de la moitié en double', RG, 24, { fond: '#3a0f28' }), 'stamp'))
        + sc(k.autre - 0.2, k.lent - 0.3,
          IN(W / 2, y0, k.autre - 0.2, C(0, 0, 60, U('h-or')) + K(0, 0, 1.6, piece(16)), 'drop') + mot(tel ? 132 : 180, y0 - (tel ? 54 : 20), k.ralentit - 0.2, 'le paiement ralentit', BL, 20, k.vingtsept - 0.2)
          + IN(W / 2, y0 + 2 * dy, k.autre + 0.3, AMB('sway', 12, 1.6, F('M-38-60H38Q36-22 8 0Q36 22 38 60H-38Q-36 22-8 0Q-36-22-38-60z', '#bfe0ff', `fill-opacity=".25" ${ct(3)}`) + F('M-26-34H26L0-4z', OR) + F('M-30 58Q0 18 30 58z', OR) + R(-48, -74, 96, 14, U('bois'), `rx="4" ${ct(3)}`) + R(-48, 60, 96, 14, U('bois'), `rx="4" ${ct(3)}`)), 'pop', { z: k.reessaie - 0.3 })
          + branches(1, k.reessaie - 0.2, OR) + branches(2, k.programme - 0.1, VI) + branches(3, k.client, RG)
          + grad(tel ? 92 : 120, y0 + dy - (tel ? 6 : 0), k.reessaie, 'l’assistant × 3', OR) + grad(tel ? 100 : 130, y0 + 2 * dy - (tel ? 62 : 44), k.programme, 'le programme × 3', VI) + grad(tel ? 390 : 840, y0 + 2 * dy - (tel ? 62 : 44), k.client + 0.2, 'le client × 3', RG)
          + IN(W / 2 + (tel ? 0 : 110), y0 + 3 * dy + (tel ? 70 : 58), k.vingtsept - 0.2, chip(tel ? '27 appels pour|un seul paiement' : '27 appels pour un seul paiement', RG, 27, { fond: '#3a0f28' }), 'stamp')
          + cercle(X(2, 0), y0 + 3 * dy - (tel ? 14 : 20), tel ? 30 : 52, tel ? 38 : 38, k.aucun - 0.2, '#fff') + IN(tel ? 120 : 190, y0 + 3 * dy + (tel ? 148 : 58), k.aucun, chip('un dossier : 3 au plus', GR, 20, { fond: INK }), 'pop'))
        + sc(k.lent - 0.25, k.agreg - 0.35,
          IN(W / 2, tel ? 340 : 268, k.lent - 0.2, planche(tel ? 430 : 800, tel ? 340 : 300, 'échanges par réservation'), 'pop')
          + IN(px[0], py[0], k.mars - 0.2, pt(0, 0, 12, RG, 'stroke="#fff" stroke-width="2.5"') + T(0, -28, '4', { s: 44, f: '#fff' }) + T(0, 42, 'mars', { s: 22, f: OR }), 'pop')
          + IN(px[1], py[1], k.juin - 0.1, pt(0, 0, 12, RG, 'stroke="#fff" stroke-width="2.5"') + T(0, -28, '7', { s: 44, f: '#fff' }) + T(0, 42, 'juin', { s: 22, f: OR }), 'pop')
          + DRAW(`M${px[0]} ${py[0]}C${lerp(px[0], px[1], 0.3)} ${py[0] - 10} ${lerp(px[0], px[1], 0.6)} ${py[1] + 60} ${px[1]} ${py[1]}`, RG, 5, k.courbe - 0.3, 1.6)
          + mot(W / 2, tel ? 110 : 90, k.lent, 'Le plus lent', VI, 28, k.choque - 0.2)
          + mot(W / 2, tel ? 110 : 90, k.choque - 0.1, 'Aucune conversation ne choque', GR, 24, k.courbe - 0.2)
          + mot(W / 2, tel ? 110 : 90, k.courbe, tel ? 'seule la courbe|montre la pente' : 'seule la courbe montre la pente', RG, 27)
          + IN(tel ? 240 : 780, tel ? 590 : 370, k.courbe + 0.4, chip('semaine après semaine', OR, 20), 'pop'))
        + sc(k.agreg - 0.3, null,
          IN(W / 2, tel ? 140 : 120, k.agreg - 0.35, terme('Agrégation', 'un calcul sur beaucoup de traces à la fois', tel ? 444 : 520), 'stamp')
          + many(tel ? 12 : 18, (i) => { const c = tel ? 4 : 6, x = W / 2 + (i % c - (c - 1) / 2) * (tel ? 104 : 120), y = (tel ? 290 : 250) + Math.floor(i / c) * (tel ? 90 : 72), d = i % 3; return IN(x, y, k.agreg - 0.2 + i * 0.05, dossier(78, 56) + `<g data-fx="pop" data-a="${k.numero - 0.3 + d * 0.15}">${G(0, 8, R(-30, -15, 60, 28, [RG, BL, VE][d], `rx="8" ${ct(2.5)}`) + T(0, 6, 'n° ' + (d + 1), { s: 19, f: INK }))}</g>`, 'pop'); })
          + mot(W / 2, tel ? 610 : 462, k.numero - 0.1, 'chaque trace porte le numéro de sa demande', VE, tel ? 20 : 24)),
    };
  };

  plans['Chiffrer, puis agir'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const fw = tel ? 216 : 340, fx = tel ? [124, 356] : [260, 700], fy = tel ? 300 : 270;
    const feuille = (titre, coupee) => papier(fw, 260, 0) + T(0, -90, titre, { s: 22, f: ENC, max: fw - 20 }) + lignes(-fw / 2 + 24, -64, fw - 48, 2) + (coupee ? '' : R(-fw / 2 + 18, -14, fw - 36, 34, '#ffd257', 'rx="5"') + R(-fw / 2 + 28, -1, fw - 66, 8, ENC, 'rx="3"')) + lignes(-fw / 2 + 24, 38, fw - 48, 4);
    const phrase = (l) => R(-l / 2, -30, l, 60, '#ffd257', `rx="8" ${ct(3.5)}`) + T(0, tel ? -3 : 9, tel ? '« Crée le remboursement|avant de le confirmer. »' : '« Crée le remboursement avant de le confirmer. »', { s: tel ? 22 : 26, f: ENC, max: l - 24 });
    const ciseaux = C(-20, 18, 14, 'none', `stroke="${OR}" stroke-width="8"`) + C(20, 18, 14, 'none', `stroke="${OR}" stroke-width="8"`) + L('M-12 8L22-46M12 8L-22-46', '#e8ecff', 9);
    const pas = tel ? 19 : 22;
    const cloche = AMB('sway', 10, 0.7, F('M-46 20C-28 6-40-52 0-56C40-52 28 6 46 20z', U('lai'), ct(4)) + C(0, 32, 10, U('lai'), ct(3)) + C(0, -62, 8, U('lai'), ct(3)));
    return {
      html: sc(t0 + 0.05, k.verifie - 0.3,
        sc(t0, k.cree - 0.3, mot(W / 2, 92, t0 + 0.2, 'Comparer les deux chemins', OR, 28))
        + IN(fx[0], fy, t0 + 0.1, feuille('chemin normal', false), 'gauche') + IN(fx[1], fy, t0 + 0.3, feuille('chemin rapide', true), 'droite')
        + IN(fx[1], fy - 4, k.coupe - 0.6, R(-fw / 2 + 18, -14, fw - 36, 34, 'none', `rx="5" stroke="${RG}" stroke-width="3.5" stroke-dasharray="9 7"`), 'fade', { z: k.remet + 0.8 })
        + `<g data-id="ciseaux" opacity="0">${ciseaux}</g>`
        + mot(W / 2, tel ? 540 : 440, k.raccourcissant, 'en raccourcissant…', VI, 24, k.coupe - 0.1) + mot(W / 2, tel ? 540 : 440, k.coupe, 'une phrase a été coupée', RG, 26, k.cree - 0.3)
        + `<g data-id="phrase" opacity="0">${phrase(tel ? 320 : 580)}</g>`
        + mot(W / 2, 92, k.remet, 'Il remet la phrase', VE, 30)
        + IN(fx[1], fy + 3, k.remet + 0.8, R(-fw / 2 + 18, -17, fw - 36, 34, '#ffd257', 'rx="5"') + R(-fw / 2 + 28, -4, fw - 66, 8, ENC, 'rx="3"') + G(fw / 2 - 20, -18, ok(20)), 'pop')
        + IN(W / 2, fy + 190, k.jeter - 0.2, chip(tel ? 'le chemin rapide|reste : le reste va bien' : 'le chemin rapide reste : ses autres demandes vont bien', VE, tel ? 19 : 22), 'pop'))
        + sc(k.verifie - 0.25, k.presque - 0.3,
          IN(tel ? 240 : 400, tel ? 280 : 250, k.verifie - 0.2, planche(20 * pas + 24, 10 * pas + 24, '') + grille(200, 20, pas, tel ? 6 : 7, '#6b76a8'), 'pop')
          + sc(k.tires, null, G(tel ? 240 : 400, tel ? 280 : 250, many(20, (j) => `<g data-fx="fade" data-a="${k.tires + j * 0.08}">${many(10, (i) => C((j - 9.5) * pas, (i - 4.5) * pas, tel ? 6 : 7, VE))}</g>`)))
          + mot(W / 2, tel ? 96 : 84, k.verifie, tel ? '200 remboursements|au hasard, après correction' : '200 remboursements au hasard, après la correction', OR, 23)
          + IN(tel ? 240 : 780, tel ? 450 : 200, k.zero - 0.15, T(0, 20, '0', { s: 100, f: VE, w: 900 }) + T(0, 58, 'défaut', { s: 28, f: '#fff' }), 'stamp')
          + qui(tel ? 360 : 800, sol - 12, tel ? 130 : 150, k.regle - 0.7, 'albert', '', 'droite')
          + IN(tel ? 340 : 780, sol - (tel ? 145 : 162), k.regle - 0.5, bulle('C’est réglé !', VE, 'd', 24), 'pop'))
        + sc(k.presque - 0.25, k.tests - 0.5,
          mot(W / 2, tel ? 100 : 90, k.presque - 0.1, 'Presque.', OR, 40)
          + IN(W / 2, tel ? 330 : 280, k.presque, C(0, 0, 150, '#0e1c52', `stroke="${INK}" stroke-width="18"`) + C(0, 0, 150, 'none', `stroke="${U('lai')}" stroke-width="12"`) + L('M108 108L180 180', INK, 30) + L('M108 108L180 180', '#e0a23a', 20) + T(0, -50, '0 sur 200 :', { s: 28, f: '#fff' }), 'pop')
          + IN(W / 2, tel ? 346 : 296, k.moins - 0.2, T(0, 6, '< 1,5 %', { s: 66, f: OR, w: 900 }) + T(0, 52, 'encore possible', { s: 23, f: '#fff' }), 'stamp')
          + IN(W / 2, tel ? 570 : 478, k.paszero - 0.2, chip('Pas zéro', RG, 30, { fond: '#3a0f28' }), 'stamp'))
        + sc(k.tests - 0.45, null,
          mot(W / 2, tel ? 96 : 86, k.tests - 0.3, 'Pour que ça ne revienne pas', OR, 27)
          + IN(tel ? 130 : 270, tel ? 300 : 280, k.tests - 0.2, papier(tel ? 220 : 300, 250, -1.5) + T(0, -80, 'Tests', { s: 32, f: ENC, w: 900 }) + [0, 1, 2].map((i) => R(-(tel ? 80 : 110), -42 + i * 48, tel ? 110 : 160, 10, '#b59c72', 'rx="4"') + `<g data-fx="stamp" data-a="${k.rejoues + i * 0.3}">${G(tel ? 68 : 100, -37 + i * 48, ok(18))}</g>`).join(''), 'rise')
          + IN(tel ? 130 : 270, tel ? 476 : 450, k.rejoues - 0.2, chip(tel ? '↻ à chaque|changement' : '↻ rejoués à chaque changement', VE, 22), 'pop')
          + IN(tel ? 362 : 700, tel ? 290 : 250, k.alarme - 0.3, C(0, 0, 110, U('h-rg')) + cloche, 'drop')
          + IN(tel ? 362 : 700, tel ? 420 : 380, k.annonces - 0.3, chip(tel ? 'remboursement|annoncé,|pas créé' : 'remboursement annoncé, pas créé', RG, 23, { fond: '#3a0f28' }), 'stamp')),
      tick(t, $) {
        const c = $('ciseaux'); if (c) { const p = pr(t, k.coupe - 0.7, 0.9, E.io); c.setAttribute('transform', `translate(${n(lerp(fx[1] - fw / 2 - 20, fx[1] + fw / 2 + 20, p))} ${n(fy + 6)}) rotate(90) scale(${(1 + Math.sin(t * 22) * 0.06 * (p < 1 ? 1 : 0)).toFixed(3)})`); c.style.opacity = t > k.coupe - 0.7 && t < k.coupe + 0.6 ? 1 : 0; }
        const f = $('phrase'); if (f) { const a = pr(t, k.cree - 0.3, 0.6, E.back), u = pr(t, k.remet, 1, E.io); f.setAttribute('transform', `translate(${n(lerp(W / 2, fx[1], u))} ${n(lerp(tel ? 540 : 440, fy + 3, u))}) scale(${(a * lerp(1, fw / (tel ? 340 : 620), u)).toFixed(3)})`); f.style.opacity = a > 0 ? 1 - cl((u - 0.75) * 4) : 0; }
      },
    };
  };

  plans['À toi'] = ({ k, blocs, t0, W, tel }) => {
    const sol = SOL(tel), q = blocs[0], items = q.options;
    const ry = (i) => (tel ? 380 + i * 76 : 268 + i * 76), rw = tel ? 444 : 700;
    const opt = (it, i) => IN(W / 2, ry(i), it.a - 0.15, R(-rw / 2, -32, rw, 64, PAP, `rx="14" ${ct(3.5)}`) + C(-rw / 2 + 34, 0, 21, [VI, BL, OR][i], ct(3)) + T(-rw / 2 + 34, 9, String(i + 1), { s: 25, f: INK, w: 900 }) + T(8, 8, it.txt.replace(/^\d\.\s*/, ''), { s: 23, f: ENC, max: rw - 140 }), 'gauche')
      + (it.on != null ? IN(W / 2, ry(i), it.on, R(-rw / 2 - 4, -36, rw + 8, 72, 'none', `rx="17" stroke="${VE}" stroke-width="7"`) + G(rw / 2 - 34, 0, ok(25)), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 34, ry(i), it.mal, ko(21), 'stamp') : '');
    const filet = (x, y, a) => IN(x, y, a, planche(tel ? 430 : 520, tel ? 250 : 220, 'ce qui est gardé') + many(40, (i) => pt(-(tel ? 180 : 220) + (i % 10) * (tel ? 20 : 24), -40 + Math.floor(i / 10) * 30, 7, RG)) + many(40, (i) => pt((tel ? 4 : 10) + (i % 10) * (tel ? 20 : 22), -40 + Math.floor(i / 10) * 30, 7, VE)), 'pop');
    return {
      html: sc(t0 + 0.05, k.un - 0.35,
        IN(W / 2, tel ? 112 : 100, t0 + 0.1, chip('À toi !', OR, 44), 'stamp', { z: k.analyste - 0.3 })
        + mot(tel ? 240 : 300, tel ? 210 : 190, k.ratees - 0.2, 'toutes les ratées : gardées', RG, 23, k.analyste - 0.3)
        + mot(tel ? 240 : 660, tel ? 270 : 190, k.cent - 0.2, 'une réussie sur 100', VE, 23, k.analyste - 0.3)
        + sc(k.systeme - 0.1, k.analyste - 0.3, IN(W / 2, tel ? 440 : 340, k.systeme, F('M-140-100H140L110 70H-110z', U('bois'), ct(4)) + L('M-140-100H140', U('lai'), 11) + L('M-126-50H126M-116 10H116', '#2a160f', 4) + many(12, (i) => pt(-88 + (i % 6) * 35, -76 + Math.floor(i / 6) * 40, 9, i % 6 < 5 ? RG : VE)), 'rise'))
        + sc(k.analyste - 0.25, null, filet(tel ? 240 : 360, tel ? 240 : 270, k.analyste - 0.2)
          + qui(tel ? 100 : 790, sol - 12, tel ? 190 : 230, k.analyste - 0.1, 'employe', 'L’analyste', 'droite')
          + IN(tel ? 130 : 770, tel ? 440 : 210, k.moitie - 0.2, bulle('La moitié de nos|demandes échouent !', RG, tel ? 'g' : 'd', 23), 'pop')))
        + sc(k.un - 0.3, k.panier - 0.3,
          IN(W / 2, tel ? 170 : 130, k.un - 0.3, planche(tel ? 430 : 780, tel ? 210 : 130, '') + T(0, tel ? -44 : -14, tel ? 'Toutes les ratées gardées,|1 réussie sur 100.|Un échec sur deux.|Qu’en dire ?' : 'Toutes les ratées gardées, 1 réussie sur 100.|Un échec sur deux. Qu’en dire ?', { s: tel ? 27 : 30, max: tel ? 400 : 740 }), 'pop')
          + items.map(opt).join('') + [0, 1, 2, 3, 4].map((i) => IN(W / 2 - 100 + i * 50, tel ? 620 : 478, k.trois + 4.4 + i * 1, pt(0, 0, 10, OR), 'pop', { z: k.rep - 0.2 })).join(''))
        + sc(k.panier - 0.25, k.pese - 0.3,
          mot(W / 2, tel ? 110 : 100, k.panier - 0.1, 'Son panier : la salle d’attente', OR, 26)
          + (tel ? [90, 240, 390] : [220, 400, 580, 760]).map((x, i) => IN(x, sol - 14, k.panier - 0.2 + i * 0.1, R(-40, -60, 80, 14, U('bois'), `rx="4" ${ct(3)}`) + L('M-30-46V0M30-46V0', INK, 7) + G(0, -8, perso('client', tel ? 150 : 180)), 'rise') + IN(x + 10, sol - (tel ? 195 : 230) - (i % 2) * 30, k.panier + 0.3 + i * 0.2, AMB('bob', 4, 0.8, chip('kof !', RG, 22, { fond: '#3a0f28' }), i * 0.3))).join('')
          + IN(W / 2, tel ? 260 : 190, k.faux - 0.7, chip(tel ? 'en lire plus :|le même chiffre faux' : 'en lire davantage : le même chiffre faux', RG, 26), 'stamp'))
        + sc(k.pese - 0.25, null,
          mot(W / 2, tel ? 110 : 92, k.pese - 0.1, 'Chaque réussite en vaut 100', VE, 28)
          + IN(tel ? 120 : 250, tel ? 320 : 280, k.pese - 0.1, planche(tel ? 190 : 250, 220, 'échecs') + many(8, (i) => pt((i % 4 - 1.5) * 36, -8 + Math.floor(i / 4) * 40, 9, RG)), 'pop')
          + IN(tel ? 350 : 650, tel ? 320 : 280, k.pese, planche(tel ? 220 : 420, 220, tel ? 'réussites ×100' : 'réussites, comptées 100 fois') + many(8, (i) => G((i % 4 - 1.5) * (tel ? 50 : 90), -20 + Math.floor(i / 4) * 66, pt(0, 0, 11, VE) + `<g data-fx="pop" data-a="${k.pese + 0.5 + i * 0.1}">${T(0, 34, '×100', { s: 19, f: '#fff' })}</g>`)), 'pop')
          + IN(W / 2, tel ? 530 : 456, k.vrai - 0.2, R(-200, -50, 400, 100, INK, `rx="20" stroke="${VE}" stroke-width="5"`) + T(0, -10, 'le vrai taux', { s: 22, f: VE }) + T(0, 34, 'environ 1 %', { s: 44, f: '#fff', w: 900 }), 'stamp')),
    };
  };

  plans['À retenir'] = ({ k, t0, W, tel }) => {
    const sol = SOL(tel);
    const combine = F('M-70 0q0-40 70-40t70 40l-26 6q-10-24-44-24t-44 24z', RG, ct(4)) + R(-52, 4, 104, 50, RG, `rx="14" ${ct(4)}`) + C(0, 30, 17, PAP, ct(3));
    const etapes = [['Lire', 'pour savoir|quoi compter', k.lis, BL], ['Compter', 'pour savoir|où chercher', k.compte, OR], ['Chiffrer', 'avant de|décider', k.chiffre, VE]];
    const pos = tel ? [[150, 230], [320, 392], [150, 554]] : [[180, 330], [480, 210], [780, 330]];
    return {
      html: sc(t0 + 0.05, k.lues - 0.4,
        qui(tel ? 150 : 260, sol - 12, tel ? 240 : 270, t0 + 0.1, 'virginie', 'Virginie')
        + IN(tel ? 360 : 660, sol - 60, t0 + 0.2, combine, 'pop') + mot(tel ? 240 : 480, 104, k.mois, 'Un mois plus tard', VI, 30)
        + IN(tel ? 340 : 660, tel ? 300 : 240, k.personne - 0.1, chip(tel ? 'plus personne|ne rappelle' : 'plus personne ne rappelle', VE, 28), 'stamp'))
        + sc(k.lues - 0.35, k.retiens - 0.35,
          (tel ? [[84, 240], [240, 240], [396, 240], [162, 390], [318, 390]] : [[130, 270], [305, 270], [480, 270], [655, 270], [830, 270]]).map(([x, y], i) => IN(x, y, k.lues - 0.3 + i * 0.12, oculaire(tel ? 60 : 68, chat(tel ? 60 : 68)) + G(44, 48, ok(19)), 'pop')).join('')
          + mot(W / 2, 110, k.lues, 'Pas fausses', VE, 32) + IN(W / 2, tel ? 540 : 420, k.peu - 0.2, chip(tel ? 'trop peu nombreuses|pour dire la vérité' : 'trop peu nombreuses pour dire la vérité', RG, 28, { fond: '#3a0f28' }), 'stamp'))
        + sc(k.retiens - 0.3, null,
          mot(W / 2, tel ? 100 : 90, k.retiens - 0.2, 'La règle', OR, 34)
          + DRAW('M' + pos.map((p) => p.join(' ')).join('L'), RG, 4, k.lis, Math.max(1, k.chiffre - k.lis))
          + etapes.map(([m, sous, a, c], i) => { const [x, y] = pos[i]; return IN(x, y, k.retiens + i * 0.2, pt(0, 0, 14, '#5a669c'), 'pop') + IN(x, y, a - 0.15, C(0, 0, 86, U('h-or'), 'opacity=".5"') + C(0, 0, 74, INK, `stroke="${c}" stroke-width="6"`) + T(0, -14, m, { s: 29, f: c, w: 900, max: 136 }) + T(0, 18, sous, { s: 19, f: '#fff', w: 650, max: 130 }), 'stamp'); }).join('')),
    };
  };

  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, t0, W, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 740;
    return {
      html: IN(W / 2, tel ? 110 : 96, t0 + 0.1, chip('Pour aller plus loin', OR, 34), 'pop')
        + items.map((x, i) => { const c = [OR, VE, RG][i], deux = tel && x.titre.length > 26, y = (tel ? 240 : 200) + i * (tel ? 136 : 102); return IN(W / 2, y, t0 + 0.4 + i * 0.25, `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -58 : -44, w, tel ? 116 : 88, U('carte'), `rx="18" stroke="${U('lai')}" stroke-width="5"`)}${C(-w / 2 + 38, 0, 20, INK, `stroke="${c}" stroke-width="3"`)}${pt(-w / 2 + 38, 0, 7, c)}${T(24, tel ? -26 : -10, x.quoi, { s: 20, f: c, w: 700, max: w - 100 })}${T(24, deux ? 4 : tel ? 18 : 24, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, max: w - 100 })}</a>`, 'droite') + IN(W / 2, y, x.a, R(-w / 2 - 5, tel ? -63 : -49, w + 10, tel ? 126 : 98, 'none', `rx="22" stroke="${c}" stroke-width="4"`), 'fade', i < 2 ? { z: items[i + 1].a - 0.2 } : {}); }).join('')
        + motif(tel ? [[50, 650], [140, 610], [250, 660], [350, 600], [440, 630]] : [[200, 500], [340, 470], [480, 505], [620, 468], [760, 492]], t0 + 1),
    };
  };

  /* La coupole tourne : la vue s'efface d'un côté, la suivante arrive de l'autre. */
  function passage({ p, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * 140)} 0)`); avant.style.opacity = cl(1 - p * 2.2);
    cur.setAttribute('transform', `translate(${n((1 - e) * 140)} 0)`); cur.style.opacity = cl(p * 2.2 - 0.6);
  }

  FM.films.traces = { defs, fond, plans, passage, dur: 0.8 };
})();
