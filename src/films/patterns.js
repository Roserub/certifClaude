/* « Workflow, agent ou Skill », film « métro de nuit » : le quai carrelé du décor de la leçon, sa faïence verte, sa rame rouge,
   ses plaques émaillées et son plan de lignes. L'idée qui revient : le workflow est une voie posée d'avance, l'agent un taxi jaune. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#pn-${id})`;
  const INK = '#10121c', AQ = '#2fd0c2', AQF = '#0d6a64', RO = '#ff5f8f', ROF = '#a82a52', JA = '#ffc93c', VI = '#a98bff', CR = '#fbf4e2';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="pn-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="pn-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#08141e', '#173540', '#1f4a50']) + lg('rame', ['#ff7a62', '#c63a46', '#70203a']) + lg('laiton', ['#ffe4a8', '#c48a3a', '#6a4418'], 1, 1) + lg('acier', ['#eef2f4', '#8a98a8', '#3a4458']) + lg('email', ['#fffaf0', '#e6ddc8'])
    + lg('vitre', ['#0c1c2c', '#1e4050', '#d8a458']) + lg('cuir', ['#c8743c', '#8a421e', '#4e2010']) + lg('quai', ['#3a4c58', '#1c2a34']) + lg('nuit', ['#0a0c26', '#1c1c4a', '#4a2c58']) + lg('taxi', ['#ffe27a', '#f2ac1c', '#b06c08']) + lg('route', ['#2c3040', '#171a28']) + lg('papier', ['#fffaf0', '#efe4c8']) + lg('bois', ['#c08450', '#7a4626'])
    + halo('h-or', '#ffe9a8', 0.75) + halo('h-aq', AQ, 0.5) + halo('h-ro', RO, 0.55) + halo('h-vi', VI, 0.55);

  /* ---------- La station ---------- */
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));
  /* Le carrelage biseauté, le bandeau de faïence, le quai, la bande podotactile, la fosse et ses rails. « sol » : le nez du quai. */
  function station(W, H, sol) {
    let joints = '';
    for (let y = 0, r = 0; y < sol; y += 30, r++) { joints += `M0 ${y}H${W}`; for (let x = (r % 2) * 32; x < W; x += 64) joints += `M${x} ${y}v30`; }
    let reflets = '';
    for (let y = 5, r = 0; y < sol - 30; y += 30, r++) for (let x = (r % 2) * 32 + 5; x < W; x += 64) reflets += `M${x} ${y}h${30 + ((x + y) % 20)}`;
    const points = many(Math.ceil(W / 18), (i) => C(i * 18 + 8, sol + 13, 3.4, '#ffe08a'));
    const trav = many(Math.ceil(W / 54) + 1, (i) => F(`M${i * 54 + 12} ${H - 70}h16l${(i * 54 + 20 - W / 2) * 0.12} 78h-24z`, '#3a2c28'));
    return R(-10, -10, W + 20, H + 20, U('mur')) + L(joints, '#041016', 2.4, 'opacity=".75"') + L(reflets, '#d8f4ec', 1.6, 'opacity=".2"')
      + R(-10, 58, W + 20, 12, '#14756e', 'opacity=".75"') + L(`M0 58H${W}`, '#9ff0e0', 2, 'opacity=".4"') + R(-10, 74, W + 20, 4, '#14756e', 'opacity=".75"')
      + lueur(W * 0.16, 90, 240, 210, 'or') + lueur(W * 0.84, 90, 240, 210, 'or')
      + R(-10, sol, W + 20, 8, '#a8bcc0') + L(`M0 ${sol}H${W}`, '#f0fffb', 2, 'opacity=".8"') + R(-10, sol + 8, W + 20, 11, '#d8a42c') + points
      + R(-10, sol + 19, W + 20, H - sol, U('quai')) + R(-10, H - 78, W + 20, 90, '#080c14') + trav
      + L(`M0 ${H - 52}H${W}M0 ${H - 18}H${W}`, INK, 10) + L(`M0 ${H - 52}H${W}M0 ${H - 18}H${W}`, U('acier'), 4) + R(-10, H - 53, W + 20, 2, '#cfe0e8', 'opacity=".7"') + R(-10, H - 19, W + 20, 2, '#cfe0e8', 'opacity=".7"');
  }
  /* Une lampe suspendue. */
  const lampe = (x) => L(`M${x} -10V42`, INK, 4) + F(`M${x - 26} 52q26-26 52 0z`, U('laiton'), ct(2.5)) + EL(x, 54, 18, 5, '#fff3c0');

  /* ---------- Les objets ---------- */
  /* Une plaque émaillée de station : centrée. */
  const plaqueE = (w, h, c = '#17386e', o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#02060a', 'rx="12" opacity=".45"') + R(-w / 2, -h / 2, w, h, c, `rx="12" ${ct(3.5)}`) + R(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 'none', `rx="8" stroke="${o.liser || CR}" stroke-width="3"`) + (o.nu ? '' : [-1, 1].map((k) => C(k * (w / 2 - 15), 0, 3.5, '#d8c8a0', ct(1.5))).join(''));
  /* Le nom officiel : une grande plaque de station. */
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 72 + li.length * 25; return plaqueE(l, h, c) + T(0, -h / 2 + 48, mot, { s: 38, w: 900, f: '#fff', max: l - 48 }) + T(0, -h / 2 + 78, sous, { s: 20, w: 650, f: CR, max: l - 36 }); };
  /* Un billet : « | » passe à la ligne. */
  const billet = (txt, c = AQF, s = 21, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.54 + 42, h = li.length * s * 1.2 + s * 0.8; return R(-l / 2 + 4, -h / 2 + 5, l, h, '#02060a', 'rx="9" opacity=".45"') + R(-l / 2, -h / 2, l, h, o.f || U('papier'), `rx="9" ${ct(3)}`) + R(-l / 2 + 2, -h / 2 + 2, 10, h - 4, c, 'rx="4"') + T(5, -h / 2 + s * 1.28, txt, { s, f: o.tf || INK, w: 750, max: l - 30 }); };
  /* La bulle d'un personnage, le bec en (0,0). */
  const bulle = (txt, cote = 'g', s = 20, c = INK) => FM.bulle(txt, c, cote, s, { fond: CR, f: INK });
  /* Un personnage debout, avec son nom. */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, EL(0, 2, h * 0.26, 6, '#02060a', 'opacity=".5"') + perso(who, h) + (nom ? G(0, 14, plaqueE(nom.length * 11 + 30, 30, '#1b1030', { nu: true }) + T(0, 7, nom, { s: 19, f: CR })) : ''), 'rise', o.z != null ? { z: o.z } : {});
  /* Une voiture de métro vue de côté, les roues posées en (0,0) ; « nez » : la cabine à droite. */
  function voiture(l = 150, h = 78, o = {}) {
    const nv = Math.max(2, Math.floor((l - 30) / 44));
    const fen = many(nv, (i) => { const w = (l - (o.nez ? 44 : 22)) / nv, x = -l / 2 + 11 + i * w; return R(x, -h + 4, w - 8, h * 0.4, U('vitre'), `rx="7" ${ct(2.5)}`) + L(`M${x + 6} ${-h + 10}l10 ${h * 0.24}`, '#cfeaff', 3, 'opacity=".25"'); });
    const corps = o.nez ? `M${-l / 2} ${-h}Q${-l / 2} ${-h - 12} ${-l / 2 + 12} ${-h - 12}H${l / 2 - 30}Q${l / 2} ${-h - 8} ${l / 2 + 4} ${-h + 34}V-14H${-l / 2}Z` : `M${-l / 2} ${-h}q0-12 12-12H${l / 2 - 12}q12 0 12 12V-14H${-l / 2}Z`;
    return EL(0, 2, l * 0.52, 6, '#02060a', 'opacity=".55"') + F(corps, o.c || U('rame'), ct(3)) + L(`M${-l / 2 + 10} ${-h - 5}H${l / 2 - 34}`, '#ffc8b4', 3, 'opacity=".7"') + fen + R(-l / 2, -h * 0.4, l, 9, U('acier'), ct(2)) + R(-l / 2 + 4, -16, l - 8, 9, '#1a1e2c', 'rx="3"')
      + [-l / 2 + 24, -l / 2 + 52, l / 2 - 52, l / 2 - 24].map((x) => C(x, -5, 10, '#222a36', ct(2.5)) + C(x, -5, 3.5, '#8a98a8')).join('') + (o.nez ? C(l / 2 - 6, -30, 20, U('h-or')) + C(l / 2 - 6, -30, 6, '#fff6cc', ct(2)) : '');
  }
  /* Une rame : « q » voitures, la tête à droite, les roues en (0,0) au milieu de la tête. */
  const rame = (q = 2, l = 140, h = 70, o = {}) => many(q, (i) => G(-i * (l + 6), 0, voiture(l, h, { ...o, nez: i === 0 }))) + many(q - 1, (i) => R(-i * (l + 6) - l / 2 - 8, -34, 10, 12, INK));
  /* Le taxi jaune vu de côté, les roues en (0,0). « chauffeur » : Claude au volant. */
  function taxi(s = 1, o = {}) {
    return K(0, 0, s, EL(0, 2, 98, 8, '#02060a', 'opacity=".55"') + F('M-92-14V-44q0-12 14-14l24-4 24-30q6-8 16-8h38q12 0 18 9l18 29 26 6q12 3 12 16v30q0 8-10 8H-82q-10 0-10-8z', U('taxi'), ct(3.5))
      + F('M-46-62l19-25q4-5 10-5h19v30z', U('vitre'), ct(2.5)) + F('M10-92h20q8 0 12 7l14 23H10z', U('vitre'), ct(2.5))
      + (o.chauffeur === false ? '' : `<clipPath id="pn-vit"><path d="M10-92h20q8 0 12 7l14 23H10z"/></clipPath><g clip-path="url(#pn-vit)">${G(28, -40, perso('robot', 64))}</g>`)
      + R(-22, -116, 48, 18, '#ffe27a', `rx="6" ${ct(2.5)}`) + many(4, (i) => R(-18 + i * 10, -112 + (i % 2) * 5, 10, 5, INK))
      + many(10, (i) => R(-70 + i * 14, -40 + (i % 2) * 7, 14, 7, INK)) + C(89, -34, 22, U('h-or')) + C(87, -34, 7, '#fff6cc', ct(2)) + R(-96, -44, 7, 14, '#ff4f5f', ct(2))
      + [-54, 56].map((x) => C(x, -10, 21, INK) + C(x, -10, 10, U('acier')) + C(x, -10, 3, INK)).join(''));
  }
  /* Le levier d'aiguillage, le pied en (0,0) ; « lame » : la barre qu'on incline. */
  const levier = (id) => EL(0, 4, 40, 8, '#02060a', 'opacity=".5"') + F('M-34 0l10-22h48l10 22z', U('acier'), ct(3)) + `<g data-id="${id}">${L('M0-16V-100', INK, 14)}${L('M0-16V-100', U('laiton'), 8)}${C(0, -106, 14, '#e8465c', ct(3))}${C(-4, -110, 4, '#fff', 'opacity=".7"')}</g>`;
  /* Une voie du plan de lignes. */
  const voie = (d, c, a, dur = 1, e = 12) => DRAW(d, INK, e + 7, a, dur) + DRAW(d, c, e, a, dur) + DRAW(d, '#fff', 2.5, a, dur, 'opacity=".4"');
  const gareR = (x, y, c, r = 11) => C(x, y, r, '#fff', `stroke="${c}" stroke-width="5"`);
  /* Le grand panneau du plan : cadre de laiton, émail clair, centré. */
  const tableauP = (w, h) => R(-w / 2 + 6, -h / 2 + 9, w, h, '#02060a', 'rx="14" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('laiton'), `rx="14" ${ct(3.5)}`) + R(-w / 2 + 13, -h / 2 + 13, w - 26, h - 26, U('email'), `rx="6" ${ct(2.5)}`) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (w / 2 - 7), b * (h / 2 - 7), 3, '#4a2c0c')).join('');
  /* Un guide : un petit livre, centré. */
  const guide = (titre, c) => R(-58 + 7, -74 + 7, 116, 148, '#02060a', 'rx="8" opacity=".4"') + R(-58, -74, 116, 148, c, `rx="8" ${ct(3.5)}`) + R(-58, -74, 14, 148, '#000', 'opacity=".25" rx="6"') + R(-34, -54, 82, 60, CR, `rx="5" ${ct(2)}`) + T(7, -30, titre, { s: 19, f: INK, max: 76 }) + [0, 1, 2].map((i) => R(-34, 24 + i * 14, 82 - i * 14, 5, CR, 'rx="2" opacity=".75"')).join('');
  /* La loupe, le carnet, la boîte à outils : ce que Claude a à portée. */
  const loupe = (r = 24) => L(`M${r * 0.7} ${r * 0.7}l${r * 0.8} ${r * 0.8}`, INK, 15) + L(`M${r * 0.7} ${r * 0.7}l${r * 0.8} ${r * 0.8}`, '#c8743c', 9) + C(0, 0, r, '#bdf0ff', `fill-opacity=".35" stroke="${INK}" stroke-width="9"`) + C(0, 0, r, 'none', 'stroke="#eef2f4" stroke-width="4"');
  const outils = () => L('M-18-22v-8q0-7 7-7h22q7 0 7 7v8', INK, 8) + R(-36, -22, 72, 46, '#e8465c', `rx="7" ${ct(3)}`) + L('M-36-4H36', INK, 3) + R(-7, -12, 14, 15, U('laiton'), ct(2));
  const carnet = () => R(-27, -34, 54, 68, '#6a4fc0', `rx="6" ${ct(3)}`) + R(-15, -20, 32, 16, CR, 'rx="3"') + many(5, (i) => L(`M-32 ${-24 + i * 12}h12`, U('acier'), 4)) + L('M10-34v42l6-6 6 6v-42', JA, 4);
  /* Une feuille de papier, centrée. */
  const feuille = (w, h, titre) => R(-w / 2 + 5, -h / 2 + 6, w, h, '#02060a', 'rx="8" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('papier'), `rx="8" ${ct(3)}`) + (titre ? T(0, -h / 2 + 30, titre, { s: 20, f: INK, w: 850, max: w - 16 }) : '') + [0, 1, 2, 3].map((i) => (-h / 2 + 50 + i * 17 < h / 2 - 12 ? R(-w / 2 + 16, -h / 2 + 46 + i * 17, w - 32 - (i % 2) * 20, 6, '#c9b99a', 'rx="3"') : '')).join('');
  const fromage = (s = 1) => K(0, 0, s, EL(0, 20, 52, 10, '#02060a', 'opacity=".4"') + F('M-48-8v24q48 18 96 0V-8z', '#d89a2c', ct(3)) + EL(0, -8, 48, 15, '#ffd45c', ct(3)) + EL(-16, -10, 7, 3.5, '#c98a16') + EL(14, -5, 5, 2.5, '#c98a16') + C(22, 10, 4, '#a86c10'));

  /* ================= Le décor permanent ================= */
  const SOL = (tel) => (tel ? 586 : 424);
  function fond({ W, H, tel }) {
    return {
      html: station(W, H, SOL(tel)) + lampe(W * 0.16) + lampe(W * 0.84) + AMB('flick', 0.5, 2.7, lueur(W * 0.16, 70, 70, 40, 'or')) + `<g data-id="passe" opacity="0">${rame(3, 150, 76)}</g>`,
      tick(t, $, { tel, W }) {
        /* De temps en temps, une rame traverse la fosse, dans l'ombre. */
        const u = (t % 23) / 5, p = $('passe'); p.style.opacity = u < 1 ? 0.3 : 0; p.setAttribute('transform', `translate(${n(-100 + u * (W + 600))} ${(tel ? 720 : 540) - 18})`);
      },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Deux dossiers, deux trajets sur le plan de lignes. */
  plans['Deux paiements, deux routes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), bw = tel ? 440 : 620, bh = tel ? 300 : 290, bx = W / 2, by = tel ? 246 : 212;
    const x0 = -bw / 2 + 50, x1 = bw / 2 - 66, y1 = tel ? -62 : -56, y2 = tel ? 72 : 66;
    const ligne4 = [0, 1, 2, 3].map((i) => [lerp(x0, x1 * 0.5, i / 3), y1]);
    const ligne11 = Array.from({ length: 11 }, (_, i) => [lerp(x0, x1, i / 10), y2 + [0, 0, -26, -26, 12, 30, 12, -22, -30, 0, 0][i]]);
    const trace = (p) => 'M' + p.map((q) => q.map(n).join(' ')).join('L');
    const plan = tableauP(bw, bh) + T(0, -bh / 2 + 40, 'Même client, même montant', { s: 22, f: INK, w: 850 })
      + T(x0, y1 - 24, 'Dossier 1', { s: 20, f: AQF, a: 'start' }) + T(x0, y2 - 40, 'Dossier 2', { s: 20, f: ROF, a: 'start' })
      + voie(trace(ligne4), AQ, k.quatre - 0.6, 1.4) + ligne4.map(([x, y], i) => IN(x, y, k.quatre - 0.5 + i * 0.3, gareR(0, 0, AQF, 10), 'pop', { d: 0.3 })).join('')
      + voie(trace(ligne11), RO, k.onze - 0.8, 2) + ligne11.map(([x, y], i) => IN(x, y, k.onze - 0.7 + i * 0.17, gareR(0, 0, ROF, 9), 'pop', { d: 0.3 })).join('')
      + IN(x1 * 0.5 + 78, y1, k.quatre + 0.4, T(0, 10, '4 étapes', { s: 28, f: AQF, w: 900 }), 'stamp')
      + IN(x1 - 40, y2 + 52, k.onze + 0.9, T(0, 0, '11 étapes', { s: 28, f: ROF, w: 900 }), 'stamp');
    const dossier = (nom, c) => R(-56, -34, 112, 76, c, `rx="8" ${ct(3.5)}`) + F('M-56-34v-9q0-7 7-7h32l10 16z', c, ct(3.5)) + R(-44, -20, 88, 50, CR, 'rx="4"') + T(0, -1, nom, { s: 19, f: INK, max: 82 }) + T(0, 22, 'même €', { s: 19, f: '#6a4418' });
    return {
      html: /* D'abord : l'agent relie un paiement à sa facture. */
        IN(W / 2, tel ? 110 : 116, 0.2, terme('Raclette Palace', 'un agent pour les paiements', '#17386e', tel ? 420 : 460), 'drop', { z: k.dossiers - 0.4 })
        + IN(tel ? 82 : 262, tel ? 300 : 270, k.agent, K(0, 0, tel ? 1.1 : 1.3, piece(36)) + G(0, 70, billet('Paiement', JA, 19)), 'gauche', { z: k.dossiers - 0.4 })
        + IN(tel ? 398 : 700, tel ? 300 : 270, k.facture, feuille(112, 138, 'Facture'), 'droite', { z: k.dossiers - 0.4 })
        + `<g data-fx="fade" data-a="0" data-z="${k.dossiers - 0.4}">${voie(tel ? 'M130 300Q240 240 340 300' : 'M320 270Q480 190 640 270', AQ, k.facture, 0.9, 10)}</g>`
        + qui(W / 2, tel ? 520 : sol, tel ? 170 : 190, k.agent, 'robot', 'Un agent', { z: k.dossiers - 0.4 })
        + IN(W / 2, tel ? 178 : 190, k.fier, billet('Il se trompe rarement', AQF, 21), 'stamp', { z: k.dossiers - 0.4 })
        /* Puis Léon ouvre deux dossiers. */
        + IN(tel ? 140 : 320, tel ? 200 : 220, k.dossiers, dossier('Dossier 1', AQ), 'drop', { z: k.quatre - 0.7 })
        + IN(tel ? 340 : 640, tel ? 200 : 220, k.dossiers + 0.4, dossier('Dossier 2', RO), 'drop', { z: k.quatre - 0.7 })
        + IN(W / 2, tel ? 310 : 326, k.montant, billet('Même client, même montant', JA, 22), 'stamp', { z: k.quatre - 0.7 })
        + IN(bx, by, k.quatre - 0.8, plan, 'pop', { z: k.route - 0.2 })
        + qui(tel ? 398 : 876, tel ? 684 : 500, tel ? 150 : 180, k.dossiers, 'leon', 'Léon')
        + qui(tel ? 74 : 84, tel ? 684 : 500, tel ? 150 : 180, k.fier - 0.6, 'albert', 'Albert')
        + IN(tel ? 392 : 840, tel ? 512 : 310, k.leon, bulle(tel ? 'Là 4, là 11.|Pourquoi ?' : 'Là 4, là 11. Pourquoi ?', 'd', 21), 'pop', { z: k.albert - 0.1 })
        + IN(tel ? 82 : 110, tel ? 512 : 310, k.albert, bulle('Bonne question !', 'g', 20), 'pop', { z: k.route })
        + IN(W / 2, tel ? 210 : 132, k.route, terme('Personne n’a choisi|cette route'.replace('|', ' '), 'quatre fois ici, onze fois là', '#5a1c40', tel ? 440 : 600), 'stamp')
        + IN(W / 2 - (tel ? 0 : 10), tel ? 470 : sol, k.qui - 0.3, levier('lv'), 'rise')
        + IN(W / 2, tel ? 305 : 244, k.qui, billet('Qui aurait dû la choisir ?', RO, tel ? 25 : 30), 'stamp'),
      tick(t, $) { $('lv')?.setAttribute('transform', `rotate(${n(Math.sin((t - k.qui) * 2.2) * 32)} 0 -16)`); },
    };
  };

  /* 2. Le train sur ses rails, le taxi qui contourne les travaux. */
  plans['Le train et le taxi'] = ({ k, W, H, tel }) => {
    const yv = tel ? 300 : 250, yr = tel ? 590 : 458;
    const gares = (tel ? [150, 245, 340, 435] : [430, 570, 710, 850]);
    const stationG = (x, i) => IN(x, yv, k.gare - 0.4 + i * 0.25, L('M0 2V-96', INK, 9) + L('M0 2V-96', '#a8bcc0', 4) + G(0, -108, plaqueE(tel ? 74 : 90, 34, '#17386e', { nu: true }) + T(0, 7, (tel ? 'G.' : 'Gare ') + (i + 1), { s: 19 })) + C(0, 6, 9, '#fff', `stroke="${AQF}" stroke-width="5"`), 'rise');
    const rails = (y, a) => `<g data-fx="fade" data-a="${a}">${many(Math.ceil(W / 34), (i) => R(i * 34, y, 14, 12, '#7a4626', ct(1.5)))}${L(`M-10 ${y + 2}H${W + 10}`, INK, 9)}${L(`M-10 ${y + 2}H${W + 10}`, U('acier'), 5)}</g>`;
    const cx = W * (tel ? 0.56 : 0.6), rue = `M-60 ${yr}H${cx - 150}C${cx - 90} ${yr} ${cx - 90} ${yr - 76} ${cx} ${yr - 76}S${cx + 90} ${yr} ${cx + 150} ${yr}H${W + 60}`;
    const travaux = L('M-40 0l10-40M40 0l-10-40', INK, 7) + R(-46, -46, 92, 24, CR, `rx="4" ${ct(3)}`) + many(4, (i) => F(`M${-40 + i * 24} -45h12l-10 22h-12z`, '#ff7a2c')) + AMB('flick', 0.9, 0.9, C(-36, -56, 8, '#ff9a2c', ct(2.5)) + C(36, -56, 8, '#ff9a2c', ct(2.5)));
    return {
      html: IN(W / 2, tel ? 100 : 100, k.deux, billet('Deux façons de voyager', JA, tel ? 24 : 26), 'drop', { z: k.workflow - 0.3 })
        + rails(yv, k.train - 0.4) + gares.map(stationG).join('') + `<g data-id="train" opacity="0">${rame(2, tel ? 88 : 118, tel ? 52 : 66)}</g>`
        + `<g data-fx="fade" data-a="${k.taxi - 0.3}">${L(rue, INK, 66)}${L(rue, '#2c3040', 58)}${L(rue, '#ffe08a', 3, 'stroke-dasharray="16 14"')}</g>`
        + IN(cx, yr + 14, k.travaux - 1.2, travaux, 'drop')
        + `<g data-id="taxi" opacity="0">${taxi(tel ? 0.72 : 0.86)}</g>`
        + IN(tel ? 372 : 840, yr - (tel ? 150 : 112), k.adresse - 0.3, billet('Une adresse', JA, 21), 'stamp', { z: k.agent - 0.2 })
        + IN(tel ? 130 : 168, tel ? 104 : 104, k.workflow, terme('Workflow', 'ton code décide', AQF, tel ? 230 : 280), 'stamp')
        + IN(tel ? 352 : 168, tel ? 398 : 338, k.agent, terme('Agent', 'Claude décide', '#8a5a08', tel ? 210 : 260), 'stamp')
        + qui(tel ? 422 : 884, tel ? 690 : 530, tel ? 100 : 128, k.claude, 'robot', '')
        + IN(tel ? 240 : 590, tel ? 672 : 516, k.claude, billet('Dans les deux, c’est Claude', VI, tel ? 20 : 22), 'rise', { z: k.question - 0.2 })
        + IN(W / 2, tel ? 480 : 322, k.question, tel ? billet('Qui décide de la|prochaine étape ?', RO, 25) : billet('Qui décide ?', RO, 28), 'stamp', { z: k.code - 0.2 })
        + IN(tel ? 240 : 640, tel ? 220 : 356, k.code, billet('Ton code ? Un train', AQF, tel ? 25 : 26), 'stamp')
        + IN(tel ? 240 : 780, tel ? 666 : 516, k.cest - 0.4, billet('Claude ? Un taxi', JA, tel ? 25 : 26), 'stamp'),
      tick(t, $) {
        const tr = $('train'); if (tr) {
          const arrets = [k.train, k.voie, k.gare + 0.5, k.workflow, k.claude]; let x = -60;
          arrets.forEach((a, i) => { x = lerp(x, gares[Math.min(i, 3)] - 20, pr(t, a - 0.1, 0.9, E.io)); });
          tr.setAttribute('transform', `translate(${n(x)} ${n(yv - 1)})`); tr.style.opacity = t > k.train - 0.1 ? 1 : 0;
        }
        const tx = $('taxi'); if (tx) {
          const p = 0.3 * pr(t, k.taxi - 0.2, 1.4) + 0.54 * pr(t, k.travaux - 0.5, 1.8, E.io), x = lerp(-110, W - (tel ? 120 : 150), p / 0.84);
          const dy = (x) => { const d = Math.abs(x - cx); return d > 150 ? 0 : -76 * (0.5 + 0.5 * Math.cos(Math.PI * d / 150)); };
          tx.setAttribute('transform', `translate(${n(x)} ${n(yr + 10 + dy(x))}) rotate(${n(Math.atan((dy(x + 12) - dy(x - 12)) / 24) * 57.3)})`); tx.style.opacity = t > k.taxi - 0.2 ? 1 : 0;
        }
      },
    };
  };

  /* 3. Parfois, on y va à pied. */
  plans['Et si on y allait à pied ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), pas = (i) => [tel ? 60 + i * 30 : 90 + i * 60, (tel ? 520 : sol) - 6];
    const borne = L('M0 0V-150', INK, 13) + L('M0 0V-150', U('acier'), 7) + G(0, -150, F('M-92-26H72l28 26-28 26H-92z', '#17386e', ct(3.5)) + T(-6, 9, 'À pied ?', { s: 30 }));
    const manuel = F('M0-52Q-45-70-92-52V52Q-45 36 0 52Q45 36 92 52V-52Q45-70 0-52z', U('papier'), ct(3.5)) + L('M0-52V52', INK, 2.5) + [0, 1, 2, 3].map((i) => L(`M-76 ${-30 + i * 18}h58M18 ${-30 + i * 18}h58`, '#c9b99a', 5)).join('') + R(18, -14, 58, 14, JA, 'opacity=".75"') + G(46, -74, plaqueE(110, 30, '#8a5a08', { nu: true }) + T(0, 7, 'Chauffage', { s: 19 }));
    const cx = W / 2, cy = tel ? 360 : 286, sat = tel ? [[96, 214], [384, 214], [240, 556]] : [[226, 220], [734, 220], [776, 356]];
    const portee = (i, dessin, nom, a) => DRAW(`M${cx} ${cy}L${sat[i][0]} ${sat[i][1]}`, '#9ff0e0', 5, a, 0.5, 'opacity=".8"') + IN(sat[i][0], sat[i][1], a + 0.2, C(0, 0, 58, U('email'), ct(3.5)) + C(0, 0, 58, 'none', `stroke="${U('laiton')}" stroke-width="7"`) + dessin + G(0, 78, billet(nom, AQF, 19)), 'pop');
    const marches = many(4, (i) => { const h = 44 + i * 40, x = (tel ? 74 : 262) + i * (tel ? 108 : 128), y = tel ? 520 : sol; return IN(x, y, k.etape - 0.5 + i * 0.45, R(-48, -h, 96, h, i ? U('acier') : U('laiton'), `rx="6" ${ct(3)}`) + (i ? '' : T(0, -h / 2 + 9, 'Simple', { s: 22, f: INK, w: 900 })) + (i ? T(0, -h + 30, '+1', { s: 24, f: INK, w: 900 }) : ''), 'leve'); });
    return {
      html: /* La distance. */
        IN(tel ? 240 : 480, tel ? 380 : sol, k.pied - 2.4, borne, 'drop', { z: k.client - 0.2 })
        + IN(W / 2, tel ? 130 : 130, 0.3, billet(tel ? 'Avant le billet,|regarde la distance' : 'Avant de prendre un billet, regarde la distance', JA, 22), 'drop', { z: k.client - 0.2 })
        + qui(tel ? 150 : 250, tel ? 520 : sol, tel ? 150 : 180, 0.6, 'robot', 'Claude', { z: k.client - 0.2 })
        /* Un appel. */
        + qui(tel ? 80 : 180, tel ? 520 : sol, tel ? 160 : 200, k.client, 'client', 'Un client', { z: k.outils - 0.3 })
        + IN(tel ? 100 : 200, tel ? 330 : 190, k.client + 0.2, bulle(tel ? 'Comment régler|le chauffage ?' : 'Comment régler le chauffage ?', 'g', 20), 'pop', { z: k.outils - 0.3 })
        + IN(tel ? 332 : 520, tel ? 230 : 260, k.page, manuel, 'pop', { z: k.outils - 0.3 })
        + qui(tel ? 370 : 760, tel ? 520 : sol, tel ? 160 : 192, k.client + 0.5, 'robot', 'Claude', { z: k.outils - 0.3 })
        + IN(W / 2, tel ? 636 : 500, k.appel, billet('Un seul appel, et c’est fini', AQF, 24), 'stamp', { z: k.outils - 0.3 })
        /* Augmented LLM. */
        + IN(cx, cy, k.outils - 0.4, C(0, -8, 110, U('h-aq')) + G(0, 74, perso('robot', tel ? 156 : 172)), 'pop', { z: k.rue - 2.6 })
        + `<g data-fx="fade" data-a="0" data-z="${k.rue - 2.6}">${portee(0, loupe(22), 'Chercher', k.outils) + portee(1, G(0, -2, outils()), 'Des outils', k.boite) + portee(2, carnet(), 'Une mémoire', k.memoire)}</g>`
        + IN(W / 2, tel ? 122 : 124, k.augmented, terme('Augmented LLM', 'Claude avec ce qu’il lui faut à portée', '#17386e', tel ? 420 : 460), 'stamp', { z: k.rue - 2.6 })
        /* Un taxi pour traverser la rue. */
        + `<g data-fx="fade" data-a="${k.rue - 2.4}" data-z="${k.simple - 0.3}">${R(tel ? 0 : 280, sol - 140 + (tel ? -80 : 60), tel ? 480 : 400, 100, U('route'), ct(3))}${many(6, (i) => R((tel ? 190 : 420) + i * 20, sol - 134 + (tel ? -80 : 60), 11, 88, CR, 'opacity=".85"'))}</g>`
        + IN(tel ? 110 : 250, tel ? 494 : sol - 10, k.rue - 2.2, taxi(0.9), 'gauche', { z: k.simple - 0.3 })
        + IN(tel ? 396 : 750, tel ? 490 : sol - 2, k.rue - 2, perso('client', 140), 'rise', { z: k.simple - 0.3 })
        + IN(tel ? 280 : 500, tel ? 300 : 210, k.rue, ko(44), 'stamp', { z: k.simple - 0.3 })
        + IN(W / 2, tel ? 166 : 120, k.rue - 2.2, billet(tel ? 'Un agent, ici : un taxi|pour traverser la rue' : 'Un agent, ici : un taxi pour traverser la rue', RO, 23), 'drop', { z: k.simple - 0.3 })
        /* Du plus simple qui marche. */
        + IN(W / 2, tel ? 130 : 118, k.simple, terme('Le plus simple qui marche', 'pars toujours de là', AQF, tel ? 430 : 500), 'stamp')
        + marches + IN(W / 2, tel ? 590 : 490, k.etape, billet(tel ? 'Une étape de plus seulement|si le résultat s’améliore' : 'Une étape de plus seulement si le résultat s’améliore', JA, 22), 'rise')
        + IN(tel ? 240 : 780, tel ? 642 : 250, k.chiffres, billet('Chiffres à l’appui', RO, 22), 'stamp'),
      tick(t, $) {},
    };
  };

  /* 4. La chaîne : deux gares, un contrôleur entre elles. */
  plans['Un contrôleur entre deux gares'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), yv = tel ? 486 : 360;
    const xs = tel ? [92, 240, 388] : [200, 480, 760];
    const gare = (x, num, nom, a) => IN(x, yv, a, C(0, 8, 12, '#fff', `stroke="${AQF}" stroke-width="6"`) + G(0, 46, plaqueE(tel ? 132 : 170, 40, '#17386e', { nu: true }) + T(0, 8, `${num}. ${nom}`, { s: 22 })), 'pop');
    const docu = feuille(104, 128, 'Fromager') + G(0, 44, T(0, 0, 'les chiffres', { s: 19, f: '#8a5a08' }));
    const fiche = feuille(tel ? 190 : 230, 180) + T(0, -54, 'Fiche fromage', { s: 22, f: INK, w: 900 }) + L(`M${tel ? -80 : -96} -40H${tel ? 80 : 96}`, '#c9b99a', 3)
      + G(0, 34, `<g data-fx="fade" data-a="0" data-z="${k.zero - 0.9}">${T(0, 0, 'Poids : …', { s: 24, f: INK })}</g><g data-fx="stamp" data-a="${k.zero - 0.6}">${T(0, 4, 'Poids : 0 kg', { s: 32, f: '#c4223e', w: 900 })}</g>`);
    const portique = `<g data-id="barre">${R(0, -7, tel ? 110 : 130, 14, CR, ct(3))}${many(4, (i) => R(14 + i * (tel ? 25 : 30), -6, 12, 12, '#e8465c'))}</g>` + R(-9, -14, 18, 100, U('acier'), ct(3)) + C(0, 0, 11, U('laiton'), ct(3));
    return {
      html: IN(W / 2, tel ? 112 : 108, 0.2, billet(tel ? 'Les fiches des|nouveaux fromages' : 'Écrire les fiches des nouveaux fromages', JA, 24), 'drop', { z: k.chaining - 0.3 })
        + `<g data-fx="fade" data-a="0.3">${many(Math.ceil(W / 34), (i) => R(i * 34, yv, 14, 13, '#7a4626', ct(1.5)))}${L(`M-10 ${yv + 2}H${W + 10}`, INK, 9)}${L(`M-10 ${yv + 2}H${W + 10}`, U('acier'), 5)}</g>`
        + gare(xs[0], 1, 'Lire', k.lit) + gare(xs[2], 2, 'Écrire', k.ecrit)
        + `<g data-id="train" opacity="0">${rame(1, tel ? 104 : 140, tel ? 56 : 68)}<g data-id="meule">${G(0, tel ? -94 : -110, fromage(0.7))}</g></g>`
        + IN(tel ? 92 : 190, tel ? 250 : 202, k.fiches, docu, 'drop', { z: k.controleur - 0.4 })
        + qui(tel ? 240 : 400, sol - (tel ? 196 : 124), tel ? 96 : 112, k.lit, 'robot', '', { z: k.manque - 0.3 })
        + IN(tel ? 360 : 830, tel ? 252 : 240, k.ecrit, fiche, 'pop', { z: k.poids - 0.3 })
        + qui(tel ? 100 : 482, tel ? 688 : 510, tel ? 130 : 150, k.livrer - 1.6, 'albert', 'Albert', { z: k.controleur - 0.2 })
        + IN(tel ? 140 : 530, tel ? 590 : 400, k.livrer - 1, bulle('Facile à livrer !', 'g', 20), 'pop', { z: k.controleur - 0.2 })
        + IN(W / 2, tel ? 112 : 108, k.chaining, terme('Prompt chaining', 'des étapes en série', AQF, tel ? 400 : 430), 'stamp', { z: k.gate - 0.5 })
        + IN(xs[1] - (tel ? 56 : 66), yv - (tel ? 76 : 88), k.controleur, portique, 'drop')
        + qui(xs[1] - (tel ? 100 : 110), yv + 4, tel ? 124 : 146, k.controleur, 'gardien', '')
        + IN(tel ? 250 : 480, tel ? 226 : 196, k.poids, billet('Le poids est là ?', AQF, 23), 'pop', { z: k.stop - 0.2 })
        + IN(tel ? 250 : 480, tel ? 286 : 250, k.prix, billet('Le prix aussi ?', AQF, 23), 'pop', { z: k.stop - 0.2 })
        + IN(xs[1] + (tel ? 16 : 0), yv - (tel ? 130 : 150), k.stop, billet('Sinon, stop', RO, 24), 'stamp', { z: k.gate - 0.2 })
        + IN(W / 2, tel ? 130 : 116, k.gate, terme('Gate', 'un contrôle en code, entre deux étapes', '#8a1c3c', tel ? 420 : 470), 'stamp')
        + IN(W / 2 + (tel ? 0 : 230), tel ? 290 : 282, k.code, billet('</> du simple code', VI, 24), 'pop'),
      tick(t, $) {
        const tr = $('train'); if (tr) { const p1 = pr(t, k.lit - 0.7, 1.2, E.out), p2 = pr(t, k.ecrit - 0.3, 1.4, E.io), p3 = pr(t, k.controleur + 0.2, 1.2, E.io);
          let x = lerp(-120, xs[0], p1); x = lerp(x, xs[2], p2); x = lerp(x, xs[1] - (tel ? 150 : 190), p3);
          tr.setAttribute('transform', `translate(${n(x)} ${yv - 2})`); tr.style.opacity = t > k.lit - 0.7 ? 1 : 0; }
        $('meule') && ($('meule').style.opacity = t > k.manque - 0.2 ? 1 : 0);
        const b = $('barre'); if (b) b.setAttribute('transform', `rotate(${n(lerp(-80, 0, pr(t, k.stop, 0.5, E.bounce)))})`);
      },
    };
  };

  /* 5. L'aiguillage, vu d'en haut : trois voies. */
  plans['L’aiguillage'] = ({ k, W, H, tel }) => {
    const A = tel ? [240, 560] : [250, 310];
    const B = tel ? [[84, 250], [396, 250], [240, 190]] : [[720, 148], [720, 310], [720, 466]];
    const chemin = (i) => (tel ? `M${A[0]} ${A[1]}V500C${A[0]} 400 ${B[i][0]} 440 ${B[i][0]} 340V${B[i][1] + 6}` : `M${A[0]} ${A[1]}H320C430 ${A[1]} 430 ${B[i][1]} 540 ${B[i][1]}H${B[i][0] - 6}`);
    const pos = (i, p) => { const s = [[A[0], A[1]], ...(tel ? [[A[0], 500], [(A[0] + B[i][0]) / 2, 420], [B[i][0], 340], [B[i][0], B[i][1] + 72]] : [[320, A[1]], [430, (A[1] + B[i][1]) / 2], [540, B[i][1]], [B[i][0] - 166, B[i][1]]])]; const u = cl(p) * (s.length - 1), j = Math.min(s.length - 2, Math.floor(u)); return [lerp(s[j][0], s[j + 1][0], u - j), lerp(s[j][1], s[j + 1][1], u - j)]; };
    const wagon = (txt, c) => R(-52, -24, 104, 48, c, `rx="12" ${ct(3)}`) + R(-42, -15, 84, 30, CR, 'rx="6"') + T(0, 7, txt, { s: 19, f: INK, max: 80 });
    const but = (i, titre, sous, c, a, dessin) => IN(B[i][0], B[i][1], a, plaqueE(tel ? 162 : 210, 78, c, { nu: true }) + T(0, -6, titre, { s: 21, max: (tel ? 162 : 210) - 14 }) + T(0, 24, sous, { s: 19, f: CR, max: (tel ? 162 : 210) - 12 }) + (dessin || ''), 'pop');
    const branche = (i, c, a) => voie(chemin(i), c, a, 1, 14);
    return {
      html: IN(W / 2, tel ? 112 : 104, k.service - 0.4, billet('Au service client', JA, 22), 'drop', { z: k.entree - 0.3 })
        + voie(tel ? `M240 730V${A[1]}` : `M-20 ${A[1]}H${A[0]}`, '#5a6c86', 0.1, 0.8, 16)
        + branche(0, AQ, k.rembours - 0.4) + branche(1, VI, k.panne - 0.4) + branche(2, RO, k.sais - 1.9)
        + but(0, 'Petit modèle', 'remboursement', AQF, k.petit - 0.6) + but(1, 'Grand modèle', tel ? 'panne' : 'panne de moteur', '#46307e', k.grand - 1.2)
        + but(2, 'Une personne', tel ? 'regarde' : '« je ne sais pas »', '#8a1c3c', k.sais - 1.2)
        + qui(tel ? 408 : 900, tel ? 206 : 504, tel ? 90 : 110, k.sais - 0.8, 'employe', '')
        + IN(A[0] + (tel ? -96 : 0), A[1] + (tel ? 30 : -30), k.entree - 0.8, levier('lv'), 'rise')
        + C(A[0], A[1], 22, U('laiton'), ct(3.5)) + `<g data-id="fleche">${F('M-10-9L12 0-10 9z', INK)}</g>`.replace('<g', `<g`)
        + `<g data-id="w0" opacity="0">${wagon('Remb.', AQ)}</g><g data-id="w1" opacity="0">${wagon('Panne', VI)}</g><g data-id="w2" opacity="0">${wagon('?', RO)}</g><g data-id="w3" opacity="0">${wagon('Panne', VI)}</g>`
        + IN(tel ? W / 2 : 300, tel ? 116 : 130, k.routing - 0.3, terme('Routing', 'classer, puis envoyer sur la bonne voie', '#17386e', tel ? 420 : 420), 'stamp', { z: k.attention - 0.2 })
        + IN(B[0][0] + (tel ? 10 : 0), B[0][1] + (tel ? 92 : 78), k.mauvaise, ko(30) + G(0, tel ? 46 : 46, billet('Mauvaise voie', RO, 19)), 'stamp', { z: k.teste - 0.1 })
        + IN(tel ? W / 2 : 300, tel ? 116 : 130, k.attention, billet(tel ? 'Même le meilleur|conducteur n’arrive pas' : 'Même le meilleur conducteur n’arrive pas', RO, 21), 'pop', { z: k.teste - 0.2 })
        + IN(tel ? W / 2 : 300, tel ? 116 : 130, k.teste, billet(tel ? 'On teste l’aiguillage|à part' : 'On teste l’aiguillage à part', AQF, 24), 'stamp')
        + IN(A[0] + (tel ? 92 : 0), A[1] + (tel ? 20 : 62), k.teste + 0.8, ok(26), 'stamp'),
      tick(t, $) {
        const trajets = [['w0', 0, k.petit - 0.3, 1.4], ['w1', 1, k.grand - 1.4, 1.4], ['w3', 0, k.mauvaise - 1.6, 1.5], ['w2', 2, k.sais - 1.1, 1.3]];
        let dir = 0;
        for (const [nom, i, a, d] of trajets) { const g = $(nom); if (!g) continue; const p = pr(t, a, d, E.io), [x, y] = pos(i, p); g.setAttribute('transform', `translate(${n(x)} ${n(y)})`); g.style.opacity = t > a && !(nom === 'w3' && t > k.teste) ? 1 : 0; if (t > a - 0.5) dir = i; }
        const [x1, y1] = pos(dir, 0.35), a = Math.atan2(y1 - A[1], x1 - A[0]) * 57.3;
        $('fleche')?.setAttribute('transform', `translate(${A[0]} ${A[1]}) rotate(${n(a)})`); $('lv')?.setAttribute('transform', `rotate(${n((dir - 1) * 30)} 0 -16)`);
      },
    };
  };

  /* 6. Plusieurs trains à la fois : sectioning, puis voting. */
  plans['Plusieurs trains à la fois'] = ({ k, W, H, tel }) => {
    const ys = tel ? [292, 412, 532] : [250, 350, 450];
    const rails = (y) => L(`M-10 ${y}H${W + 10}`, INK, 10) + L(`M-10 ${y}H${W + 10}`, U('acier'), 5);
    const q = (i) => G(0, -92, feuille(74, 64) + T(0, 8, `Ch. ${i + 1}`, { s: 21, f: INK }));
    const code = (w, h) => R(-w / 2, -h / 2, w, h, '#0c1222', `rx="10" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, 30, '#222a44', 'rx="10"') + T(0, -h / 2 + 22, 'paiements', { s: 19, f: CR }) + many(6, (i) => R(-w / 2 + 14 + (i % 3) * 12, -h / 2 + 44 + i * 17, w - 50 - (i % 3) * 16, 7, [AQ, VI, JA][i % 3], 'rx="3"'));
    const px = W / 2, py = tel ? 296 : 262;
    const relect = tel ? [[76, 500], [240, 540], [404, 500]] : [[170, 380], [480, 486], [790, 380]];
    const avis = tel ? [[76, 390], [240, 434], [404, 390]] : [[170, 180], [790, 176], [300, 478]];
    return {
      html: IN(W / 2, tel ? 124 : 112, 0.2, billet(tel ? 'Rien n’oblige|à attendre' : 'Rien n’oblige à attendre', JA, 24), 'drop', { z: k.sectioning - 0.4 })
        + `<g data-fx="fade" data-a="0.2" data-z="${k.deuxieme - 0.3}">${ys.map(rails).join('')}${[0, 1, 2].map((i) => `<g data-id="t${i}">${rame(1, tel ? 120 : 150, tel ? 52 : 58)}<g data-id="c${i}">${q(i)}</g></g>`).join('')}</g>`
        + IN(tel ? 408 : 838, tel ? 400 : 320, k.rassemble, C(0, 0, 58, '#17386e', ct(4)) + fond3() + G(0, 86, billet('Rassembler', AQF, 19)), 'pop', { z: k.deuxieme - 0.3 })
        + IN(W / 2, tel ? 116 : 112, k.sectioning, terme('Sectioning', 'un morceau chacun', AQF, tel ? 340 : 360), 'stamp', { z: k.deuxieme - 0.3 })
        + IN(px, py, k.deuxieme, code(tel ? 210 : 250, 160), 'pop', { z: k.vite - 0.4 })
        + IN(W / 2, tel ? 124 : 112, k.deuxieme + 0.3, billet('Une seule page de code', JA, 24), 'drop', { z: k.voting - 0.2 })
        + relect.map(([x, y], i) => qui(x, y + (tel ? 60 : 44), tel ? 110 : 120, k.trois + i * 0.2, 'robot', '', { z: k.vite - 0.4 })
          + DRAW(`M${x} ${y - (tel ? 56 : 66)}L${px + (i - 1) * 90} ${py + 82}`, [AQ, JA, RO][i], 5, k.trois + 0.4 + i * 0.2, 0.5, `data-z="${k.vite - 0.4}"`)
          + IN(avis[i][0], avis[i][1], k.avis + i * 0.25, billet(['Avis A', 'Avis B', 'Avis C'][i], [AQF, '#8a5a08', ROF][i], 20), 'stamp', { z: k.vite - 0.4 })).join('')
        + IN(W / 2, tel ? 116 : 112, k.voting, terme('Voting', 'le même travail, on compare', '#46307e', tel ? 340 : 380), 'stamp', { z: k.vite - 0.3 })
        /* Vite ou sûr. */
        + IN(tel ? 240 : 250, tel ? 190 : 200, k.vite, terme('Aller vite', 'un morceau chacun', AQF, tel ? 330 : 340), 'gauche', { z: k.angle - 0.3 })
        + IN(tel ? 240 : 710, tel ? 400 : 200, k.sur - 0.8, terme('Être sûr', 'le même travail pour tous', '#46307e', tel ? 330 : 340), 'droite', { z: k.angle - 0.3 })
        + [0, 1, 2].map((i) => IN((tel ? 100 : 150) + i * 100, tel ? 306 : 380, k.vite + 0.3 + i * 0.12, feuille(76, 92) + T(0, 8, `${i + 1}/3`, { s: 24, f: INK }), 'drop', { z: k.angle - 0.3 }) + IN((tel ? 100 : 610) + i * 100, tel ? 516 : 380, k.sur - 0.5 + i * 0.12, feuille(76, 92) + G(0, -2, loupe(16)), 'drop', { z: k.angle - 0.3 })).join('')
        /* Des angles différents. */
        + IN(W / 2, tel ? 124 : 112, k.angle - 0.2, billet('Un angle différent à chacun', JA, tel ? 24 : 28), 'stamp', { z: k.faille - 0.9 })
        + IN(px, tel ? 360 : 300, k.angle - 0.2, code(tel ? 190 : 250, 160) + `<g data-fx="pop" data-a="${k.faille - 0.4}">${G(0, 20, C(0, 0, 19, '#ff3f62', ct(3)) + T(0, 9, '!', { s: 27 }))}</g>`, 'pop')
        + [0, 1, 2].map((i) => { const [x, y] = tel ? [[76, 240], [404, 240], [240, 548]][i] : [[180, 220], [780, 220], [480, 470]][i]; return IN(x, y, k.angle + i * 0.25, C(0, 0, 44, [AQF, '#8a5a08', ROF][i], ct(3.5)) + G(-4, -4, loupe(18)), 'pop') + DRAW(`M${x + (px - x) * 0.25} ${y + ((tel ? 360 : 300) - y) * 0.25}L${x + (px - x) * 0.62} ${y + ((tel ? 360 : 300) - y) * 0.62}`, [AQ, JA, RO][i], 7, k.angle + 0.3 + i * 0.25, 0.5); }).join('')
        + IN(W / 2, tel ? 124 : 112, k.faille - 0.7, billet(tel ? 'Sinon : la même faille|ratée trois fois' : 'Sinon : la même faille, ratée trois fois', RO, 24), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('t' + i); if (!g) continue; const a = k.plusieurs - 0.5, p = pr(t, a, 2.2, E.io), s = pr(t, k.chacun, 1.2, E.io); g.setAttribute('transform', `translate(${n(lerp(-90, tel ? 150 : 400, p) + s * (tel ? 120 : 250))} ${ys[i]})`); $('c' + i).style.opacity = t > k.premier ? 1 : 0; }
      },
    };
    function fond3() { return [-1, 0, 1].map((i) => G(i * 12, i * 6, R(-18, -24, 36, 46, CR, `rx="4" ${ct(2.5)}`))).join(''); }
  };

  /* 7. Le chef découpe quand il a ouvert le code. */
  plans['Le chef de chantier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 240 : 200;
    const eq = tel ? [[70, 450], [183, 470], [297, 470], [410, 450]] : [[190, 392], [370, 410], [590, 410], [770, 392]];
    const fichier = (c) => F('M-20-26H8l12 12v40h-40z', CR, ct(2.5)) + F('M8-26v12h12', 'none', ct(2.5)) + L('M-11-6H10M-11 4H6M-11 14H10', c, 3.5);
    const casque = F('M-34 0a34 30 0 0 1 68 0z', JA, ct(3)) + R(-42, -2, 84, 10, JA, `rx="5" ${ct(3)}`) + R(-7, -30, 14, 30, '#ffe27a', ct(2));
    const chef = perso('robot', tel ? 130 : 150) + G(0, tel ? -118 : -136, K(0, 0, tel ? 0.8 : 0.95, casque));
    return {
      html: IN(W / 2, tel ? 120 : 112, k.nombre - 1, billet(tel ? 'Combien de morceaux ?|On ne sait pas' : 'Et si on ne connaît pas le nombre de morceaux ?', JA, 23), 'drop', { z: k.premier - 0.2 })
        + qui(tel ? 110 : 220, tel ? 520 : sol, tel ? 150 : 180, k.albert, 'albert', 'Albert', { z: k.premier - 0.2 })
        + IN(tel ? 120 : 240, tel ? 330 : 200, k.albert + 0.3, bulle(tel ? 'Changer la|façon de payer' : 'Changer la façon de payer', 'g', 20), 'pop', { z: k.premier - 0.2 })
        + IN(tel ? 338 : 660, tel ? 470 : sol - 12, k.fichiers - 0.4, EL(0, 4, 96, 10, '#02060a', 'opacity=".45"') + R(-84, -130, 168, 130, U('cuir'), `rx="10" ${ct(4)}`) + `<g data-fx="fade" data-a="0" data-z="${k.ouvert - 0.5}">${R(-90, -148, 180, 30, U('cuir'), `rx="8" ${ct(4)}`)}${T(0, -48, '?', { s: 62, f: CR, w: 900 })}</g>` + `<g data-fx="fade" data-a="${k.ouvert - 0.5}">${G(-100, -138, R(0, -12, 130, 24, U('cuir'), `rx="6" ${ct(3)} transform="rotate(-28)"`))}${[-48, -6, 38].map((x, i) => G(x, -146 - (i % 2) * 20, fichier([AQF, ROF, '#6a4fc0'][i]))).join('')}</g>` + G(0, -20, billet('Le code', AQF, 19)), 'drop', { z: k.premier - 0.2 })
        + IN(W / 2, tel ? 590 : 486, k.ouvert - 1.6, billet(tel ? 'Personne ne le sait avant|d’avoir ouvert le code' : 'Personne ne le sait avant d’avoir ouvert le code', RO, 22), 'rise', { z: k.premier - 0.2 })
        /* Le chef et ses équipiers. */
        + IN(cx, cy + (tel ? 70 : 74), k.premier, chef, 'drop', { z: k.connait - 0.4 })
        + eq.map(([x, y], i) => DRAW(`M${cx} ${cy + 90}C${cx} ${y - 110} ${x} ${cy + 90} ${x} ${y - (tel ? 96 : 106)}`, [AQ, VI, RO, JA][i], 5, k.confie - 0.3 + i * 0.18, 0.5, `data-z="${k.connait - 0.4}"`)
          + IN(x, y, k.confie + i * 0.18, perso('robot', tel ? 90 : 100), 'rise', { z: k.connait - 0.4 }) + `<g data-fx="fade" data-a="0" data-z="${k.connait - 0.4}"><g data-id="f${i}" opacity="0">${fichier([AQF, '#6a4fc0', ROF, '#8a5a08'][i])}</g></g>`).join('')
        + IN(W / 2, tel ? 590 : 490, k.fin, billet('À la fin, il réunit tout', AQF, 23), 'stamp', { z: k.connait - 0.4 })
        + IN(W / 2, tel ? 110 : 100, k.orch, terme('Orchestrator-workers', 'un chef, et des équipiers', '#17386e', tel ? 430 : 440), 'stamp', { z: k.connait - 0.4 })
        /* Lequel choisir. */
        + IN(tel ? 240 : 248, tel ? 120 : 130, k.connait - 0.2, billet(tel ? 'Ton code connaît|déjà les morceaux' : 'Ton code connaît les morceaux', AQF, 22), 'drop')
        + [0, 1, 2].map((i) => IN(tel ? 190 : 250, (tel ? 200 : 216) + i * (tel ? 56 : 76), k.paralleles - 0.5 + i * 0.1, L(`M-200 2H200`, INK, 8) + L('M-200 2H200', U('acier'), 4) + rame(1, 100, 30), 'gauche')).join('')
        + IN(tel ? 240 : 248, tel ? 366 : 440, k.paralleles, terme('En parallèle', 'des trains suffisent', AQF, tel ? 300 : 320), 'stamp')
        + IN(tel ? 240 : 712, tel ? 450 : 130, k.decouvre - 0.3, billet('Claude les découvre', '#8a5a08', 22), 'drop')
        + IN(tel ? 240 : 712, tel ? 640 : sol - 30, k.decouvre, chef, 'rise')
        + IN(tel ? 380 : 820, tel ? 560 : 440, k.chef, terme('Un chef', 'il te le faut', '#8a1c3c', tel ? 170 : 200), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 4; i++) { const g = $('f' + i); if (!g) continue; const [x, y] = eq[i], a = pr(t, k.confie + 0.2 + i * 0.18, 0.8, E.io), r = pr(t, k.fin - 0.2 + i * 0.1, 0.9, E.io); const q = a * (1 - r); g.setAttribute('transform', `translate(${n(lerp(cx - 40 + i * 27, x + 34, q))} ${n(lerp(cy + 92, y - 40, q))}) scale(.85)`); g.style.opacity = t > k.confie ? 1 : 0; }
      },
    };
  };

  /* 8. La voie en boucle : écrire, juger, recommencer. */
  plans['Encore un essai'] = ({ k, W, H, tel }) => {
    const cx = W / 2, cy = tel ? 380 : 320, rx = tel ? 170 : 300, ry = tel ? 180 : 130;
    const pt = (a) => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    const boucle = `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}`;
    const gx = tel ? [90, 390] : [190, 770];
    const poste = (x, nom, a) => IN(x, cy + (tel ? 46 : 56), a, perso('robot', tel ? 106 : 124) + G(0, 14, plaqueE(110, 34, '#17386e', { nu: true }) + T(0, 7, nom, { s: 20 })), 'rise');
    const carton = (txt, c, a, z) => IN(cx, cy - (tel ? 0 : 4), a, billet(txt, c, tel ? 23 : 26), 'stamp', { z });
    return {
      html: IN(W / 2, tel ? 112 : 104, 0.2, billet(tel ? 'Des rails|qui font une boucle' : 'Dernier type de rails : la boucle', JA, 23), 'drop', { z: k.evaluator - 0.3 })
        + voie(boucle, VI, k.boucle - 1.6, 1.6, 16) + `<g data-id="train" opacity="0">${rame(1, 86, 40)}</g>`
        + IN(cx, cy - (tel ? 24 : 24), k.virginie, feuille(tel ? 160 : 220, 70) + T(0, tel ? -4 : 8, tel ? 'Un slogan|en anglais' : 'Un slogan en anglais', { s: 20, f: INK, max: (tel ? 160 : 220) - 18 }), 'pop', { z: k.court - 0.3 })
        + IN(cx, cy + (tel ? 130 : 96), k.virginie, perso('virginie', tel ? 100 : 104), 'rise', { z: k.court - 0.3 })
        + poste(gx[0], 'Écrit', k.ecrit - 0.2) + poste(gx[1], 'Juge', k.juge - 0.4)
        + carton('Court ?', AQF, k.court, k.long - 0.2)
        + IN(cx, cy + (tel ? 54 : 46), k.drole, billet('Drôle ?', AQF, tel ? 23 : 26), 'stamp', { z: k.long - 0.2 })
        + IN(cx, cy - (tel ? 54 : 54), k.fromage - 0.6, billet(tel ? 'Du fromage ?' : 'On comprend : fromage ?', AQF, tel ? 23 : 24), 'stamp', { z: k.long - 0.2 })
        + carton('Essai 1 : trop long', ROF, k.long, k.pasdrole - 0.3) + IN(cx, cy + 56, k.recommence - 0.2, billet('On recommence', '#8a5a08', 21), 'pop', { z: k.pasdrole - 0.3 })
        + carton('Essai 2 : pas drôle', ROF, k.pasdrole - 0.1, k.evaluator - 0.3) + IN(cx, cy + 56, k.pasdrole + 0.9, billet('On recommence', '#8a5a08', 21), 'pop', { z: k.evaluator - 0.3 })
        + IN(W / 2, tel ? 112 : 104, k.evaluator, terme('Evaluator-optimizer', 'l’un écrit, l’autre juge', '#46307e', tel ? 420 : 440), 'stamp', { z: k.nombre - 0.3 })
        + carton(tel ? 'La critique|améliore l’essai ?' : 'La critique améliore l’essai ?', AQF, k.critique, k.nombre - 0.2)
        + IN(cx, cy, k.nombre, plaqueE(tel ? 170 : 230, 104, '#8a1c3c') + T(0, -8, '3 essais', { s: 36, w: 900 }) + T(0, 30, 'maximum', { s: 22, f: CR }), 'stamp')
        + IN(W / 2, tel ? 112 : 104, k.rond - 0.3, billet(tel ? 'Sinon le train|tourne en rond' : 'Sinon, le train tourne en rond', RO, 24), 'drop')
        + many(7, (i) => IN(cx - 90 + i * 30, tel ? 650 : 500, k.paies - 0.3 + i * 0.16, piece(16), 'drop')),
      tick(t, $) {
        const tr = $('train'); if (tr) { const tours = [k.long - 1.2, k.recommence, k.pasdrole + 1]; let a = Math.PI; a += Math.PI * 2 * pr(t, tours[0], 1.8, E.io) + Math.PI * 2 * pr(t, tours[1], 1.6, E.io) + Math.max(0, t - k.rond + 0.6) * 2.4 + pr(t, k.ecrit, 1.6, E.io) * Math.PI;
          const [x, y] = pt(a), ang = Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 57.3; tr.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(ang)}) translate(0 20)`); tr.style.opacity = t > k.ecrit - 0.2 ? 1 : 0; }
      },
    };
  };

  /* 9. Trois feux sur le taxi : trois conditions. */
  plans['Quand appeler un taxi'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cond = [['1. La route', 'impossible à dessiner', k.un], ['2. Le retour', 'il voit où il est', k.deux], ['3. L’erreur', 'elle se rattrape', k.rattrape - 0.8]];
    const pos = (i) => (tel ? [240, 210 + i * 106] : [180 + i * 300, 216]);
    const feu = (i) => { const [x, y] = pos(i), [titre, sous, a] = cond[i], w = tel ? 380 : 280; return IN(x, y, k.trois + i * 0.2, plaqueE(w, 92, '#1c2638', { nu: true }) + T(20, -6, titre, { s: 25, w: 900, max: w - 90 }) + T(20, 26, sous, { s: 19, f: CR, max: w - 90 }) + C(-w / 2 + 30, 0, 16, '#3a2430', ct(3)), 'pop', { z: k.bug - 0.3 }) + IN(x - w / 2 + 30, y, a, C(0, 0, 36, U('h-aq')) + ok(18), 'stamp', { z: k.bug - 0.3 }); };
    const lettre = R(-48, -32, 96, 64, CR, `rx="5" ${ct(3)}`) + L('M-46-29L0 6 46-29', INK, 3) + C(0, 8, 11, '#c4223e', ct(2.5));
    return {
      html: IN(W / 2, tel ? 110 : 108, k.quand, billet(tel ? 'Trois conditions|en même temps' : 'Quand faut-il un taxi ? Trois conditions à la fois', JA, 24), 'drop', { z: k.bug - 0.3 })
        + [0, 1, 2].map(feu).join('')
        + IN(tel ? 120 : 250, tel ? 680 : sol - 6, k.quand - 0.6, taxi(tel ? 0.8 : 1.05), 'gauche', { z: k.bug - 0.3 })
        + IN(tel ? 340 : 620, tel ? 556 : 340, k.geste, billet(tel ? 'Il fait un geste…' : 'Il fait un geste, le monde répond', VI, 21), 'pop', { z: k.rattrape - 1 })
        + IN(tel ? 280 : 550, tel ? 624 : 398, k.passe, billet('Test : passe', AQF, 22), 'stamp', { z: k.bug - 0.3 })
        + IN(tel ? 384 : 760, tel ? 680 : 398, k.pas, billet(tel ? 'ou pas' : 'Test : ne passe pas', ROF, 22), 'stamp', { z: k.bug - 0.3 })
        /* Deux exemples. */
        + IN(tel ? 240 : 250, tel ? 150 : 140, k.bug, terme('Corriger un bug', 'les trois : un taxi', AQF, tel ? 340 : 380), 'gauche')
        + [0, 1, 2].map((i) => IN((tel ? 170 : 180) + i * 70, tel ? 248 : 246, k.bug + 0.5 + i * 0.25, ok(24), 'stamp')).join('')
        + IN(tel ? 120 : 250, tel ? 350 : sol - 6, k.bug, taxi(tel ? 0.62 : 0.9), 'gauche')
        + IN(tel ? 240 : 710, tel ? 416 : 140, k.avocat - 1.4, terme('Courriers d’avocat', 'pas de taxi', '#8a1c3c', tel ? 340 : 380), 'droite')
        + IN(tel ? 240 : 710, tel ? 516 : 246, k.avocat + 0.6, ko(30), 'stamp')
        + qui(tel ? 240 : 710, tel ? 700 : sol, tel ? 110 : 140, k.avocat - 1, 'robot', '')
        + `<g data-id="lettre" opacity="0">${lettre}</g>`
        + IN(tel ? 110 : 568, tel ? 600 : 326, k.rien, billet(tel ? 'Aucun|retour' : 'Rien ne lui dit', ROF, 20), 'stamp')
        + IN(tel ? 380 : 852, tel ? 640 : 326, k.partie - 0.6, billet(tel ? 'Déjà|partie' : 'Déjà partie', ROF, 22), 'stamp'),
      tick(t, $) { const l = $('lettre'); if (l) { const p = pr(t, k.partie - 1.2, 1.2, E.in), x = tel ? 300 : 770, y = tel ? 600 : 360; l.setAttribute('transform', `translate(${n(x + p * 300)} ${n(y - p * 120)}) rotate(${n(p * 40)})`); l.style.opacity = t > k.avocat ? 1 - pr(t, k.partie - 0.1, 0.3, E.lin) : 0; } },
    };
  };

  /* 10. La route à virages, vue de nuit. */
  plans['Vingt virages'] = ({ k, W, H, tel }) => {
    /* Vingt virages en lacets : 4 rangées de 5. */
    const x0 = tel ? 80 : 120, x1 = tel ? 400 : 840, y0 = tel ? 286 : 210, dy = tel ? 88 : 72, amp = tel ? 22 : 20;
    const pts = [];
    for (let r = 0; r < 4; r++) for (let i = 0; i <= 5; i++) { const c = r % 2 ? 5 - i : i; pts.push([lerp(x0, x1, c / 5), y0 + r * dy + (c % 2 ? amp : -amp) * (c && c < 5 ? 1 : 0)]); }
    const d = 'M' + pts.map((p) => p.map(n).join(' ')).join('L');
    const gros = (txt, sous, c, a, z) => IN(W / 2, tel ? 150 : 112, a, plaqueE(tel ? 400 : 520, tel ? 112 : 100, c) + T(tel ? 0 : -140, tel ? -2 : 18, txt, { s: 52, w: 900 }) + T(tel ? 0 : 90, tel ? 36 : 9, sous, { s: 22, f: CR, max: tel ? 340 : 280 }), 'stamp', z != null ? { z } : {});
    return {
      html: R(-10, 60, W + 20, H, '#0c1626', 'opacity=".96"') + many(40, (i) => C((i * 137) % W, 80 + (i * 89) % (H - 90), 1.6, '#bfe8ff', 'opacity=".35"'))
        + L(d, INK, 46) + L(d, '#3a4054', 38) + L(d, '#ffe08a', 2.5, 'stroke-dasharray="12 12" opacity=".8"')
        + many(20, (i) => { const r = Math.floor(i / 5), j = r * 6 + (i % 5); const [x, y] = [(pts[j][0] + pts[j + 1][0]) / 2, (pts[j][1] + pts[j + 1][1]) / 2]; return `<g data-id="v${i}">${C(x, y, 8, '#6a7088', ct(2))}</g>`; })
        + `<g data-id="tx" opacity="0">${K(0, 10, 0.44, taxi(1))}</g>`
        + IN(W / 2, tel ? 150 : 112, k.voir - 0.5, billet('Voir la route, c’est vital', JA, tel ? 26 : 30), 'drop', { z: k.excellent - 0.5 })
        + gros('95 %', 'de réussite par virage', AQF, k.excellent - 0.3, k.cinq - 0.2)
        + gros('77 %', 'sur 5 virages', '#8a5a08', k.quatre - 0.8, k.vingt - 0.2)
        + gros('36 %', 'sur 20 virages', '#8a1c3c', k.tiers - 0.6, k.sauf - 0.2)
        + IN(W / 2, tel ? 150 : 112, k.sauf, billet(tel ? 'Sauf s’il voit son erreur|et fait demi-tour' : 'Sauf s’il voit son erreur, et fait demi-tour', AQF, tel ? 23 : 26), 'stamp', { z: k.compteur - 0.3 })
        + IN(W / 2, tel ? 150 : 112, k.compteur, plaqueE(tel ? 420 : 500, tel ? 112 : 92, '#1c2638') + T(0, tel ? -14 : -6, 'COMPTEUR BLOQUÉ', { s: 30, w: 900, f: JA }) + T(0, tel ? 28 : 28, '', { s: 22, f: CR }).replace('<text', '<text data-id="cpt"'), 'drop')
        + IN(W / 2, tel ? 652 : 484, k.plafond, billet('Le plafond est dans ton code', AQF, tel ? 23 : 25), 'stamp')
        + IN(W / 2, tel ? 696 : 524, k.prompt - 0.4, billet('jamais dans le prompt', ROF, 20), 'pop'),
      tick(t, $) {
        const a5 = k.cinq - 0.2, a20 = k.vingt - 0.2;
        let u = 5 * pr(t, a5, k.quatre - a5, E.lin);
        u = t >= a20 ? 20 * pr(t, a20, k.tiers - a20, E.lin) : u;
        if (t >= k.sauf) u = 12 - 1.6 * pr(t, k.demitour - 0.5, 0.7, E.io) + 5 * pr(t, k.demitour + 0.4, 3, E.lin);
        const r = Math.min(3, Math.floor(u / 5)), v = u - r * 5, j = Math.min(4, Math.floor(v)), q = v - j, A = pts[r * 6 + j], B = pts[r * 6 + j + 1];
        const tx = $('tx'); if (tx) { const gauche = (r % 2 === 1) !== (t > k.demitour - 0.5 && t < k.demitour + 0.2); tx.setAttribute('transform', `translate(${n(lerp(A[0], B[0], q))} ${n(lerp(A[1], B[1], q))}) scale(${gauche ? -1 : 1} 1)`); tx.style.opacity = t > k.excellent - 0.3 ? 1 : 0; }
        for (let i = 0; i < 20; i++) { const g = $('v' + i); if (g) g.firstChild.setAttribute('fill', u > i + 0.5 ? AQ : '#6a7088'); }
        const c = $('cpt'); if (c) c.textContent = t > k.argent - 0.3 ? 'tant de tours, tant d’argent : stop' : `tour ${Math.min(20, Math.ceil(u))}`;
      },
    };
  };

  /* 11. La boîte à gants : le guide qu'on ouvre au besoin. */
  plans['Le guide dans la boîte à gants'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 330 : 300, w = tel ? 400 : 560;
    const boite = R(-w / 2 - 30, -150, w + 60, 280, U('cuir'), `rx="40" ${ct(4)}`) + L(`M${-w / 2 - 4} -132H${w / 2 + 4}`, '#f0bc84', 3, 'stroke-dasharray="8 7"') + R(-w / 2 + 20, -100, w - 40, 180, '#160c08', `rx="18" ${ct(3.5)}`) + `<g data-id="porte">${R(-w / 2 + 20, -100, w - 40, 180, U('cuir'), `rx="18" ${ct(3.5)}`)}${R(-34, -76, 68, 20, U('laiton'), `rx="8" ${ct(3)}`)}</g>`;
    const barriere = R(-100, -8, 200, 16, CR, ct(3)) + many(5, (i) => R(-84 + i * 38, -7, 16, 14, '#e8465c')) + R(-114, -20, 20, 90, U('acier'), ct(3));
    return {
      html: IN(tel ? 130 : 300, tel ? 110 : 116, k.ni - 0.5, billet('Ni un train', AQF, 22), 'drop', { z: k.boite - 0.6 }) + IN(tel ? 350 : 660, tel ? 110 : 116, k.ni + 0.3, billet('Ni un taxi', '#8a5a08', 22), 'drop', { z: k.boite - 0.6 })
        + IN(cx, cy, 0.3, boite, 'pop', { z: k.restaurant - 0.4 })
        + IN(cx, cy - 6, k.boite - 0.2, guide('Annuler', '#6a4fc0'), 'rise', { z: k.restaurant - 0.4 })
        + IN(W / 2, tel ? 130 : 108, k.boite - 0.4, terme('Skill', 'un mode d’emploi, ouvert au besoin', '#46307e', tel ? 400 : 440), 'stamp', { z: k.restaurant - 0.4 })
        + [0, 1, 2].map((i) => IN(tel ? 240 : 850, (tel ? 500 : 220) + i * (tel ? 46 : 64), k.annul + i * 0.3, billet(`Étape ${i + 1}`, VI, 20), 'droite', { z: k.restaurant - 0.4 })).join('')
        + qui(tel ? 70 : 100, tel ? 690 : 520, tel ? 120 : 160, k.ouvre - 0.5, 'robot', '', { z: k.restaurant - 0.4 })
        + IN(tel ? 150 : 180, tel ? 610 : 420, k.ouvre, billet('Au besoin', AQF, 21), 'pop', { z: k.restaurant - 0.4 })
        /* Chacun son guide. */
        + IN(tel ? 125 : 300, tel ? 310 : 300, k.restaurant, K(0, 0, 1.25, guide('Resto', AQF)), 'drop', { z: k.conseille - 0.3 })
        + IN(tel ? 355 : 660, tel ? 310 : 300, k.reception - 0.2, K(0, 0, 1.25, guide('Accueil', '#6a4fc0')), 'drop', { z: k.conseille - 0.3 })
        + IN(W / 2, tel ? 130 : 118, k.restaurant, billet('Chacun écrit le sien', JA, 25), 'stamp', { z: k.regle - 0.2 })
        + IN(W / 2, tel ? 130 : 118, k.regle, billet('Une règle change', RO, 25), 'stamp', { z: k.conseille - 0.3 })
        + IN(tel ? 125 : 300, tel ? 450 : 440, k.corrige, billet('corrigé ✓', AQF, 22), 'stamp', { z: k.conseille - 0.3 })
        + IN(tel ? 355 : 660, tel ? 450 : 440, k.corrige + 0.9, billet('rien ne bouge', '#5a6c86', 21), 'pop', { z: k.conseille - 0.3 })
        /* Conseiller ou obliger. */
        + IN(W / 2, tel ? 124 : 112, k.conseille, billet(tel ? 'Un guide conseille,|il n’oblige pas' : 'Un guide conseille, il n’oblige pas', JA, 26), 'stamp', { z: k.barriere - 0.4 })
        + IN(tel ? 120 : 250, tel ? 280 : 290, k.conseille + 0.2, K(0, 0, 1.15, guide('Guide', '#6a4fc0')), 'gauche', { z: k.avant - 0.3 })
        + IN(tel ? 340 : 450, tel ? 280 : 250, k.leon - 0.4, bulle(tel ? 'Fais valider|par Léon' : 'Fais valider par Léon', tel ? 'd' : 'g', 21), 'pop', { z: k.obligatoire - 0.2 })
        + qui(tel ? 382 : 826, tel ? 684 : sol, tel ? 140 : 180, k.leon, 'leon', 'Léon', { z: k.avant - 0.3 })
        + IN(tel ? 170 : 560, tel ? 450 : 356, k.souvent, billet(tel ? 'Fait… le plus|souvent' : 'Claude le fera… le plus souvent', RO, 22), 'stamp', { z: k.avant - 0.3 })
        + IN(tel ? 160 : 560, tel ? 570 : 250, k.barriere - 0.4, barriere, 'drop', { z: k.avant - 0.3 })
        + IN(W / 2, tel ? 124 : 112, k.barriere - 0.3, billet(tel ? 'Obligatoire ?|Une barrière : du code' : 'Obligatoire ? Une vraie barrière : du code', ROF, 24), 'stamp', { z: k.avant - 0.3 })
        + IN(W / 2, tel ? 124 : 112, k.avant, billet(tel ? 'Avant une étape précise :|prends un train' : 'Avant une étape précise : prends un train', AQF, 24), 'stamp')
        + `<g data-fx="fade" data-a="${k.avant - 0.2}">${L(`M-10 ${sol - 20}H${W + 10}`, INK, 11)}${L(`M-10 ${sol - 20}H${W + 10}`, U('acier'), 6)}</g>`
        + [1, 2, 3].map((i) => IN(W * i / 4, sol - 20, k.avant + i * 0.2, gareR(0, 0, AQF, 12) + G(0, 40, plaqueE(i === 2 ? 130 : 100, 34, i === 2 ? '#8a1c3c' : '#17386e', { nu: true }) + T(0, 7, i === 2 ? 'Validation' : 'Étape', { s: 19 })), 'pop')).join('')
        + IN(W * 0.5 - (tel ? 60 : 90), sol - 24, k.avant + 0.6, rame(1, 110, 56), 'gauche')
        + IN(W / 2, tel ? 330 : 234, k.gare - 1, taxi(0.9), 'droite') + IN(W / 2, tel ? 440 : 306, k.gare - 0.2, billet('Un taxi n’a pas de gare', '#8a5a08', 23), 'stamp'),
      tick(t, $) { const p = $('porte'); if (p) { const q = pr(t, k.boite - 0.6, 0.7, E.io); p.setAttribute('transform', `translate(0 ${n(q * 80)}) scale(1 ${n(1 - q * 0.92)})`); } },
    };
  };

  /* 12. Au guichet : les billets coûtent ce qu'ils coûtent, échecs compris. */
  plans['Le vrai prix du billet'] = ({ k, W, H, tel }) => {
    const base = tel ? 520 : 452, xs = tel ? [88, 240, 392] : [230, 480, 730], hmax = tel ? 230 : 228;
    const col = (i, v, txt, nom, c, a) => IN(xs[i], base, a - 0.8, R(-(tel ? 58 : 78), -hmax * v / 1120, tel ? 116 : 156, hmax * v / 1120, c, `rx="10" ${ct(3.5)}`) + many(Math.floor(hmax * v / 1120 / 24), (j) => L(`M${-(tel ? 50 : 70)} ${-14 - j * 24}H${tel ? 50 : 70}`, '#fff', 2, 'opacity=".25" stroke-dasharray="6 6"')), 'leve', { d: 0.9 })
      + IN(xs[i], base - hmax * v / 1120 - 26, a, billet(txt, c, tel ? 24 : 30), 'stamp') + IN(xs[i], base + 24, a - 0.9, plaqueE(tel ? 136 : 180, 40, '#17386e', { nu: true }) + T(0, 8, nom, { s: 21 }), 'pop');
    return {
      html: IN(W / 2, tel ? 104 : 96, k.prix, billet('Reste le prix', JA, 26), 'drop', { z: k.mille - 0.3 })
        + IN(tel ? 110 : 250, tel ? 400 : 420, k.cher - 1.4, taxi(tel ? 0.68 : 1), 'gauche', { z: k.mille - 0.3 }) + IN(tel ? 370 : 710, tel ? 400 : 420, k.cher - 1, rame(1, tel ? 150 : 210, tel ? 70 : 90), 'droite', { z: k.mille - 0.3 })
        + IN(tel ? 110 : 250, tel ? 240 : 230, k.cher, billet('Plus cher', RO, 26), 'stamp', { z: k.mille - 0.3 }) + IN(tel ? 370 : 710, tel ? 240 : 230, k.cher + 0.6, billet('Moins cher', AQF, 24), 'pop', { z: k.mille - 0.3 })
        + IN(W / 2, tel ? 110 : 98, k.mille - 0.2, plaqueE(tel ? 420 : 500, 66, '#1c2638') + T(0, 9, '1 000 demandes (exemple)', { s: 25 }), 'drop')
        + IN(W / 2, tel ? 176 : 160, k.echec, billet(tel ? 'Chaque échec repris|à la main : 6 €' : 'Chaque échec repris à la main : 6 €', ROF, 22), 'pop', { z: k.train - 0.2 })
        + qui(W / 2, tel ? 520 : SOL(tel), tel ? 140 : 180, k.six - 0.8, 'employe', 'Une personne', { z: k.train - 0.2 })
        + col(0, 1120, '1 120 €', 'Train', '#7a58d0', k.total1) + col(1, 760, '760 €', 'Taxi', '#c88a14', k.total2 - 0.3) + col(2, 620, '620 €', 'Les deux', AQF, k.total3)
        + IN(W / 2, tel ? 180 : 156, k.train, billet('Train : beaucoup d’échecs', '#6a4fc0', 21), 'pop', { z: k.taxi - 0.2 })
        + IN(W / 2, tel ? 180 : 156, k.cinq - 0.3, billet(tel ? 'Trajets 5 fois plus chers,|2 fois moins d’échecs' : 'Trajets 5 fois plus chers, échecs 2 fois moins nombreux', '#8a5a08', 21), 'pop', { z: k.hybride - 0.3 })
        + IN(W / 2, tel ? 590 : 512, k.hybride, billet(tel ? 'Le train pour tous, le taxi|pour ceux restés à quai' : 'Le train pour tous, le taxi pour ceux restés à quai', AQF, 22), 'rise', { z: k.condition - 0.2 })
        + IN(W / 2, tel ? 180 : 156, k.nom, terme('Hybride', 'le train d’abord, le taxi pour les échecs', AQF, tel ? 420 : 440), 'stamp')
        + IN(W / 2, tel ? 590 : 512, k.condition, billet(tel ? 'À une condition : repérer|ceux restés à quai' : 'À une condition : savoir repérer ceux restés à quai', ROF, 22), 'stamp'),
    };
  };

  /* 13. Neuf fois sur dix, la même route : on y pose des rails. */
  plans['Albert pose des rails'] = ({ k, W, H, tel }) => {
    const y = tel ? 380 : 300, xs = tel ? [60, 150, 250, 350] : [220, 380, 560, 720], fin = tel ? 440 : 880;
    const route = (i) => { const dy = (i - 4.5) * 3; return `M-20 ${y + dy}C${xs[0]} ${y + dy} ${xs[0]} ${y - 70 + dy} ${xs[1]} ${y - 70 + dy}S${xs[2]} ${y + 70 + dy} ${xs[2] + 40} ${y + 60 + dy}S${xs[3]} ${y + dy} ${fin + 60} ${y + dy}`; };
    const d0 = route(4.5);
    const gares = [[xs[0] - (tel ? 0 : 60), y - 22], [xs[1], y - 70], [xs[2], y + 52], [xs[3], y + 14]];
    const points = [1, 1.2, 0.8, 1, 1.1, 0.9, 1, 1.2, 0.9, 10].map((v, i) => [(tel ? 60 : 180) + i * (tel ? 40 : 66), v]);
    return {
      html: IN(W / 2, tel ? 110 : 104, k.revient + 0.3, billet('Le journal de l’agent', JA, 24), 'drop', { z: k.memes - 0.3 })
        + qui(tel ? 240 : 100, tel ? 684 : 508, tel ? 110 : 140, k.revient, 'albert', 'Albert', { z: k.variance - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.variance - 0.3}">${many(9, (i) => DRAW(route(i), AQ, 3.5, k.neuf - 0.4 + i * 0.22, 1.2, 'opacity=".8"'))}${DRAW(`M-20 ${y}C90 ${y + 160} ${W * 0.45} ${y - 190} ${W * 0.6} ${y + 120}S${fin} ${y - 100} ${fin + 60} ${y - 60}`, JA, 4, k.neuf + 2, 1.4)}
          <g data-fx="fade" data-a="${k.rails - 0.2}">${L(d0, INK, 44)}${L(d0, '#7a4626', 34, 'stroke-dasharray="9 13" stroke-linecap="butt"')}${DRAW(d0, INK, 24, k.rails, 1.6)}${DRAW(d0, '#cfd8e0', 19, k.rails, 1.6)}${DRAW(d0, '#2a3040', 9, k.rails, 1.6)}</g></g>`
        + `<g data-fx="fade" data-a="0" data-z="${k.variance - 0.3}">${gares.map(([x, yy], i) => IN(x, yy, k.memes - 0.4 + i * 0.25, C(0, 0, 21, '#fff', `stroke="${AQF}" stroke-width="7"`) + T(0, 8, String(i + 1), { s: 22, f: INK, w: 900 }), 'pop')).join('')}</g>`
        + IN(W / 2, tel ? 110 : 104, k.memes - 0.1, billet(tel ? '9 fois sur 10 :|la même route' : '9 fois sur 10 : la même route, dans le même ordre', AQF, 24), 'stamp', { z: k.workflow - 0.3 })
        + IN(W / 2, tel ? 120 : 110, k.workflow, terme('Workflow', 'ces quatre étapes, sur des rails', AQF, tel ? 400 : 420), 'stamp', { z: k.reste - 0.1 })
        + IN(tel ? 100 : 400, tel ? 540 : 490, k.reste, taxi(tel ? 0.8 : 0.9), 'gauche', { z: k.variance - 0.3 })
        + IN(tel ? 350 : 690, tel ? 520 : 478, k.reste + 0.4, billet(tel ? 'Pour les|bizarres' : 'Pour les paiements bizarres', '#8a5a08', 22), 'pop', { z: k.variance - 0.3 })
        + IN(W / 2, tel ? 120 : 110, k.compteur - 0.2, plaqueE(tel ? 370 : 400, 70, '#1c2638') + T(0, 10, 'COMPTEUR BLOQUÉ', { s: 28, w: 900, f: JA }), 'drop', { z: k.variance - 0.3 })
        + IN(W / 2, tel ? 196 : 176, k.dix - 0.2, billet('Des trajets à 10 fois le prix moyen', ROF, tel ? 21 : 23), 'stamp', { z: k.variance - 0.3 })
        /* La variance : le prix de chaque course. */
        + IN(W / 2, tel ? 120 : 108, k.variance - 0.2, terme('Variance', 'l’écart d’une course à l’autre', '#8a1c3c', tel ? 400 : 420), 'stamp', { z: k.leon - 0.3 })
        + `<g data-fx="fade" data-a="${k.variance - 0.3}" data-z="${k.leon - 0.3}">${R(tel ? 20 : 120, tel ? 220 : 190, tel ? 440 : 720, tel ? 340 : 290, U('email'), `rx="14" ${ct(3.5)}`)}${T(W / 2, tel ? 252 : 220, 'Prix de chaque course', { s: 21, f: INK })}</g>`
        + points.map(([x, v], i) => IN(x, (tel ? 520 : 446) - v * (tel ? 22 : 17), k.variance + i * 0.08, C(0, 0, 11, v > 5 ? RO : AQ, ct(3)), 'pop', { z: k.leon - 0.3 })).join('')
        + `<g data-fx="fade" data-a="0" data-z="${k.leon - 0.3}">${DRAW(`M${tel ? 40 : 150} ${(tel ? 520 : 446) - 1.9 * (tel ? 22 : 17)}H${tel ? 440 : 810}`, '#8a5a08', 4, k.moyenne, 0.8)}</g>`
        + IN(tel ? 150 : 300, tel ? 440 : 370, k.moyenne + 0.2, billet('La moyenne', '#8a5a08', 20), 'pop', { z: k.leon - 0.3 })
        + IN(tel ? 330 : 660, tel ? 300 : 260, k.moyenne + 0.8, billet('ne la montre pas', ROF, 20), 'pop', { z: k.leon - 0.3 })
        /* La voie. */
        + IN(W / 2, tel ? 300 : 260, k.leon - 0.1, tableauP(tel ? 420 : 520, 190) + T(0, -56, 'La route choisie, visible', { s: 22, f: INK }) + voie(`M${tel ? -160 : -200} 20H${tel ? 160 : 200}`, AQ, k.voie - 1.2, 1) + [0, 1, 2, 3].map((i) => IN((tel ? -150 : -180) + i * (tel ? 100 : 120), 20, k.voie - 1 + i * 0.2, C(0, 0, 16, '#fff', `stroke="${AQF}" stroke-width="6"`) + T(0, 52, String(i + 1), { s: 22, f: INK }), 'pop')).join(''), 'pop')
        + qui(tel ? 380 : 800, tel ? 640 : SOL(tel) + 40, tel ? 150 : 170, k.leon, 'leon', 'Léon')
        + qui(tel ? 100 : 180, tel ? 640 : SOL(tel) + 40, tel ? 150 : 170, k.leon + 0.4, 'albert', 'Albert')
        + IN(tel ? 360 : 770, tel ? 470 : 280 + (tel ? 0 : 130), k.leon + 0.1, bulle('Pourquoi ?', 'd', 22), 'pop', { z: k.voie - 0.4 }),
    };
  };

  /* 14. Le framework : ouvrir le capot. */
  plans['Sous le capot'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), mx = tel ? 240 : 500, my = tel ? 420 : 392, mw = tel ? 300 : 340;
    const moteur = R(-mw / 2, -130, mw, 130, U('acier'), `rx="18" ${ct(4)}`) + R(-mw / 2 + 18, -112, mw - 36, 84, '#1a1e2c', `rx="12" ${ct(3)}`)
      + [['La boucle', -mw / 4], ['Les outils', mw / 4]].map(([t, x]) => G(x, -70, C(0, 0, 30, U('laiton'), ct(3)) + AMB('spin', 40, 4, many(8, (i) => R(-4, -38, 8, 12, U('laiton'), `transform="rotate(${i * 45})"`))) + C(0, 0, 9, INK))).join('')
      + `<g data-id="capot">${R(-mw / 2, -146, mw, 146, U('rame'), `rx="18" ${ct(4)}`)}${R(-60, -40, 120, 12, U('acier'), `rx="6" ${ct(2.5)}`)}${T(0, -74, 'Framework', { s: 30, w: 900 })}</g>`;
    return {
      html: IN(W / 2, tel ? 110 : 104, k.vendeur + 0.2, billet('Un vendeur passe', JA, 24), 'drop', { z: k.monte - 0.3 })
        + qui(tel ? 80 : 150, tel ? 640 : sol, tel ? 150 : 190, k.vendeur, 'employe', 'Le vendeur', { z: k.compare - 0.4 })
        + IN(mx, my, k.framework - 0.4, moteur, 'droite', { z: k.ajoute - 0.4 })
        + IN(W / 2, tel ? 110 : 112, k.monte - 0.3, billet(tel ? 'La boucle, les outils :|tout est monté' : 'La boucle, les outils : tout est déjà monté', AQF, 23), 'pop', { z: k.capot - 0.6 })
        + IN(tel ? 330 : 826, tel ? 188 : 250, k.temps, billet('Du temps gagné', AQF, 22), 'stamp', { z: k.capot - 0.6 })
        + qui(tel ? 400 : 830, tel ? 640 : sol, tel ? 140 : 180, k.capot - 1.4, 'albert', 'Albert', { z: k.ajoute - 0.4 })
        + IN(tel ? 390 : 880, tel ? 470 : 236, k.capot - 0.5, bulle(tel ? 'Je peux ouvrir|le capot ?' : 'Je peux ouvrir le capot ?', 'd', 21), 'pop', { z: k.ajoute - 0.4 })
        /* Le prompt passe par la boîte. */
        + IN(tel ? 240 : 210, tel ? 230 : 300, k.ajoute - 0.4, feuille(tel ? 190 : 180, 120, 'Ton prompt'), 'gauche')
        + IN(tel ? 240 : 480, tel ? 380 : 300, k.ajoute - 0.2, R(-84, -46, 168, 92, U('rame'), `rx="14" ${ct(4)}`) + T(0, 9, 'Framework', { s: 25, w: 900 }), 'pop', { z: k.compare - 0.4 })
        + IN(tel ? 240 : 750, tel ? 534 : 300, k.ajoute, feuille(tel ? 190 : 180, 120, 'Claude reçoit') + `<g data-fx="fade" data-a="${k.ajoute}">${R(-74, 22, 148, 18, RO, 'rx="4" opacity=".9"')}${T(0, 37, '+ consigne', { s: 19 })}</g>` + `<g data-fx="fade" data-a="${k.coupe}">${L('M-100 16l30 -12 30 12 30 -12 30 12 30 -12 30 12 20-8', INK, 5)}</g>`, 'droite')
        + IN(tel ? 400 : 616, tel ? 380 : 200, k.coupe, billet(tel ? 'coupé ?' : 'Sans te le dire', ROF, 21), 'stamp', { z: k.compare - 0.4 })
        + IN(W / 2, tel ? 110 : 112, k.ajoute, billet(tel ? 'Il peut ajouter|ou couper' : 'Il peut ajouter une consigne, ou couper', ROF, 23), 'pop', { z: k.compare - 0.4 })
        + IN(W / 2, tel ? 110 : 112, k.compare - 0.2, billet(tel ? 'Avant de signer,|compare les deux' : 'Avant de signer, compare les deux', JA, 26), 'stamp', { z: k.formats - 0.6 })
        + IN(tel ? 420 : 480, tel ? 382 : 296, k.recoit - 0.8, `<g data-id="loupe">${loupe(40)}</g>`, 'pop', { z: k.formats - 0.6 })
        + IN(W / 2, tel ? 110 : 112, k.formats - 0.5, billet(tel ? 'Outils et guides :|formats communs' : 'Outils et guides dans des formats communs', AQF, 25), 'stamp')
        + IN(tel ? 100 : 380, tel ? 660 : 466, k.formats - 0.3, outils(), 'drop') + IN(tel ? 380 : 580, tel ? 660 : 452, k.formats, K(0, 0, 0.66, guide('Guide', '#6a4fc0')), 'drop'),
      tick(t, $) { const c = $('capot'); if (c) { const q = pr(t, k.capot + 0.2, 0.9, E.back); c.setAttribute('transform', `translate(0 ${n(-q * 140)}) scale(1 ${n(1 - q * 0.55)})`); } const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(tel ? 0 : Math.sin((t - k.recoit) * 2) * 110)} ${n(tel ? Math.sin((t - k.recoit) * 2) * 110 : 0)})`); },
    };
  };

  /* 15. À toi : le tableau des départs. */
  plans['À toi'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), etapes = ['Recevoir', 'Enquêter', 'Décider', 'Prévenir'];
    const xs = tel ? [62, 180, 298, 416] : [180, 380, 580, 780], ye = tel ? 260 : 220;
    const opts = [['1. Un agent pour tout', k.un], ['2. Un workflow, une branche par cas', k.deux], ['3. Un workflow, un agent pour l’enquête', k.trois]];
    const oy = (i) => (tel ? 380 + i * 70 : 306 + i * 58);
    const opt = ([txt, a], i) => { const w = tel ? 440 : 560; return IN(W / 2, oy(i), a, `<g data-id="o${i}">${R(-w / 2, -26, w, 52, '#1c2638', `rx="10" ${ct(3.5)}`)}<g data-id="fo${i}">${R(-w / 2 + 5, -21, w - 10, 42, 'none', `rx="7" stroke="${CR}" stroke-width="2.5"`)}</g>${T(0, 8, txt, { s: tel ? 20 : 23, max: w - 30 })}</g>`, 'gauche', { z: k.gares - 0.4 }); };
    return {
      html: IN(W / 2, tel ? 102 : 98, k.toi, billet('À toi !', RO, 32), 'stamp', { z: k.banque - 0.2 })
        + qui(W / 2, tel ? 520 : sol, tel ? 170 : 210, k.toi, 'robot', '', { z: k.banque - 0.2 })
        + IN(W / 2, tel ? 106 : 100, k.banque, billet(tel ? 'Une banque : les|paiements contestés' : 'Une banque traite les paiements contestés', JA, 24), 'drop', { z: k.gares - 0.4 })
        + `<g data-fx="fade" data-a="${k.fixe - 3.4}" data-z="${k.un - 0.3}">${voie(`M${xs[0]} ${ye}H${xs[3]}`, AQ, k.fixe - 3.4, 1.2, 12)}</g>`
        + etapes.map((nom, i) => IN(xs[i], ye, k.fixe - 3 + i * 0.4, C(0, 0, 17, '#fff', `stroke="${AQF}" stroke-width="6"`) + G(0, 46, plaqueE(tel ? 112 : 140, 36, '#17386e', { nu: true }) + T(0, 7, nom, { s: 20 })), 'pop', { z: k.un - 0.3 })).join('')
        + IN(xs[1], ye, k.enquete - 0.2, C(0, 0, 27, '#fff', `stroke="${ROF}" stroke-width="8"`) + T(0, 11, '?', { s: 32, f: ROF, w: 900 }), 'stamp', { z: k.un - 0.3 })
        + IN(tel ? 150 : 380, tel ? 380 : 340, k.enquete, billet(tel ? 'change à|chaque dossier' : 'change à chaque dossier', ROF, 21), 'pop', { z: k.un - 0.3 })
        + qui(tel ? 358 : 690, tel ? 520 : sol, tel ? 120 : 140, k.approuver - 0.5, 'employe', '', { z: k.un - 0.3 })
        + IN(tel ? 358 : 690, tel ? 550 : sol + 36, k.approuver, billet('Approuve avant l’envoi', JA, 20), 'stamp', { z: k.un - 0.3 })
        + IN(W / 2, tel ? 220 : 196, k.un - 0.3, plaqueE(tel ? 440 : 560, tel ? 100 : 80, '#17386e') + T(0, tel ? -8 : 9, tel ? 'Tout est fixe, sauf l’enquête.' : 'Tout est fixe, sauf l’enquête. Approbation avant l’envoi.', { s: tel ? 22 : 21, max: tel ? 390 : 500 }) + (tel ? T(0, 26, 'Approbation avant l’envoi.', { s: 22, f: CR }) : ''), 'drop', { z: k.gares - 0.4 })
        + opts.map(opt).join('')
        + IN(tel ? 446 : 780, oy(2) - (tel ? 30 : 0), k.reponse, ok(28), 'stamp', { z: k.gares - 0.4 })
        + IN(tel ? 240 : 480, tel ? 610 : 500, k.tentant - 0.2, billet(tel ? 'L’agent partout : prévenir|avant l’accord ?' : 'L’agent partout : il pourrait prévenir avant l’accord', ROF, 21), 'rise', { z: k.branches - 0.2 })
        + IN(tel ? 240 : 480, tel ? 610 : 500, k.branches, billet(tel ? 'Les branches : une de plus|chaque semaine' : 'Les branches : tu en ajouterais toutes les semaines', ROF, 21), 'rise', { z: k.gares - 0.4 })
        /* Le train garde ses gares, le taxi entre deux. */
        + IN(W / 2, tel ? 112 : 106, k.gares - 0.2, billet(tel ? 'Le train garde ses gares,|le taxi roule entre deux' : 'Le train garde ses gares, le taxi roule entre deux d’entre elles', AQF, 23), 'stamp')
        + `<g data-fx="fade" data-a="${k.gares - 0.2}">${voie(`M${xs[0]} 320H${xs[1]}M${xs[2]} 320H${xs[3]}`, AQ, k.gares - 0.2, 0.8, 12)}${voie(`M${xs[1]} 320C${xs[1] + 20} ${tel ? 240 : 220} ${xs[2] - 20} ${tel ? 400 : 420} ${xs[2]} 320`, RO, k.gares + 0.4, 1, 12)}${etapes.map((nom, i) => G(xs[i], 320, C(0, 0, 17, '#fff', `stroke="${AQF}" stroke-width="6"`)) + (tel ? '' : '') ).join('')}</g>`
        + [['Recevoir', 0], ['Décider', 2], ['Prévenir', 3]].map(([nom, i]) => IN(xs[i], tel ? 452 : 450, k.gares, plaqueE(tel ? 112 : 140, 36, '#17386e', { nu: true }) + T(0, 7, nom, { s: 20 }), 'pop')).join('')
        + IN((xs[1] + xs[2]) / 2, tel ? 248 : 226, k.gares + 0.8, K(0, 0, tel ? 0.6 : 0.7, taxi(1)), 'pop')
        + IN((xs[1] + xs[2]) / 2, tel ? 400 : 398, k.gares + 0.6, T(0, 8, 'Enquête', { s: 24, f: '#ffb0c8', w: 900 }), 'fade')
        + IN(tel ? 140 : 330, tel ? 540 : 508, k.lit, billet('Il lit, n’écrit rien', '#5a6c86', 21), 'rise')
        + IN(tel ? 340 : 630, tel ? 604 : 508, k.lit + 1.4, billet('Compteur bloqué', '#8a5a08', 21), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('o' + i); if (!g) continue; const bon = t >= k.reponse; g.style.opacity = bon && i < 2 ? 0.45 : 1; g.firstElementChild.setAttribute('fill', bon && i === 2 ? AQF : '#1c2638'); }
      },
    };
  };

  /* 16. La règle, au bout du quai. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), y = tel ? 560 : 462;
    return {
      html: `<g data-fx="fade" data-a="0">${L(`M-10 ${y}H${W + 10}`, INK, 11)}${L(`M-10 ${y}H${W + 10}`, U('acier'), 6)}</g>`
        + IN(tel ? 120 : 260, y - 4, 0.4, taxi(tel ? 0.86 : 1.05), 'gauche', { z: k.rails - 1 })
        + qui(tel ? 362 : 700, y - 4, tel ? 140 : 180, 0.5, 'albert', 'Albert', { z: k.regle - 0.2 })
        + IN(W / 2, tel ? 130 : 120, k.montre - 1, billet(tel ? 'C’est le taxi qui|lui a montré la route' : 'C’est le taxi qui lui a montré la route', JA, 26), 'stamp', { z: k.regle - 0.2 })
        + `<g data-id="tr">${rame(2, tel ? 130 : 170, tel ? 72 : 84)}</g>`
        + IN(W / 2, tel ? 220 : 180, k.regle, tableauP(tel ? 440 : 680, tel ? 240 : 170) + T(0, tel ? -76 : -40, 'LA RÈGLE', { s: 22, f: '#8a5a08', w: 900 }) + `<g data-fx="fade" data-a="${k.regle + 0.8}">${T(0, tel ? -30 : 6, 'Route connue : pose des rails', { s: tel ? 25 : 32, f: AQF, w: 900, max: tel ? 390 : 620 })}</g>` + `<g data-fx="fade" data-a="${k.taxi - 0.6}">${T(0, tel ? 24 : 50, 'Sinon : un taxi,', { s: tel ? 26 : 30, f: ROF, w: 900 })}</g>` + (tel ? `<g data-fx="fade" data-a="${k.compteur - 0.4}">${T(0, 62, 'compteur bloqué', { s: 26, f: ROF, w: 900 })}</g>` : ''), 'drop')
        + IN(tel ? 240 : 680, tel ? 440 : 316, k.compteur - 0.3, plaqueE(tel ? 240 : 340, 62, '#1c2638') + T(0, 9, tel ? 'BLOQUÉ' : 'COMPTEUR BLOQUÉ', { s: 28, f: JA, w: 900 }), 'stamp')
        + IN(tel ? 240 : 790, tel ? 672 : 458, k.taxi - 0.4, K(0, 0, tel ? 0.8 : 0.9, taxi(1)), 'droite'),
      tick(t, $) { const tr = $('tr'); if (tr) { const p = pr(t, k.rails - 1, 2, E.out); tr.setAttribute('transform', `translate(${n(lerp(-200, tel ? 300 : 360, p))} ${y - 4})`); tr.style.opacity = t > k.rails - 1 ? 1 : 0; } },
    };
  };

  /* 17. Trois correspondances. */
  plans['Pour aller plus loin'] = ({ k, W, H, tel }) => {
    const dest = [['Orchestrateur et subagents', 'le chef et ses équipiers', 'multi-agents', AQ, AQF, k.chef], ['Déléguer : Claude, l’humain', 'la validation de Léon', 'delegation', RO, '#8a1c3c', k.leon], ['Les outils et la boucle d’agent', 'le taxi, vu de l’intérieur', 'tool-use', JA, '#8a5a08', k.taxi - 1]];
    const py = (i) => (tel ? 220 + i * 150 : 190 + i * 118), w = tel ? 400 : 560, x = tel ? 250 : 520;
    return {
      html: IN(W / 2, tel ? 110 : 98, 0.2, billet('Pour aller plus loin', JA, 30), 'drop')
        + voie(`M${tel ? 30 : 180} ${tel ? 150 : 140}V${tel ? 590 : 480}`, '#5a6c86', 0.5, 1.4, 14)
        + dest.map(([t1, t2, vers, c, cf, a], i) => IN(x, py(i), Math.min(k.fini + i * 0.4, a), `<a href="#/m/${vers}">${plaqueE(w, tel ? 110 : 96, cf)}${T(0, -6, t1, { s: tel ? 23 : 27, w: 900, max: w - 50 })}${T(0, 28, t2, { s: 19, f: CR, max: w - 50 })}</a>`, 'droite') + IN(tel ? 30 : 180, py(i), a, C(0, 0, 22, '#fff', `stroke="${c}" stroke-width="9"`) + AMB('pulse', 0.18, 1.6, C(0, 0, 8, c)), 'pop')).join(''),
    };
  };

  /* La rame emporte le plan : les scènes glissent comme par la fenêtre. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const q = E.io(p);
    avant.setAttribute('transform', `translate(${n(-q * (W + 120))} 0)`); cur.setAttribute('transform', `translate(${n((1 - q) * (W + 120))} 0)`);
  }

  FM.films['patterns'] = { defs, fond, plans, passage, dur: 0.9 };
})();
