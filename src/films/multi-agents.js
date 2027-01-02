/* « Orchestrateur et subagents », film « mission sous-marine » : l'océan du décor de la leçon. La pieuvre rose orchestre, les
   submersibles sont les subagents, chacun dans la lumière de son phare (son contexte), et ne remonte qu'une fiche. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#oc-${id})`;
  const INK = '#0b1228', TQ = '#4be3df', JA = '#ffd36b', RO = '#ff86c4', RG = '#ff5f6e', VE = '#5fe09a', VI = '#b89cff', CR = '#fdf6e2', BL = '#12385e';
  const COUL = [TQ, JA, RO, VI, VE];
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="oc-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const rg = (id, c) => `<radialGradient id="oc-${id}" cx=".36" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const halo = (id, c, o) => `<radialGradient id="oc-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mer', ['#12708a', '#0a416a', '#0c2050', '#060c26']) + lg('roc', ['#2c5a72', '#122c48', '#060f24']) + lg('metal', ['#e4eef8', '#6f86a6', '#233454']) + lg('papier', ['#fffaf0', '#efe4c8']) + lg('panneau', ['#1a4a72', '#0c2144'])
    + rg('pod', ['#ffffff', '#a8cbe0', '#4a6a8c', '#172a45']) + rg('hublot', ['#fff8d8', '#ffc45a', '#a85a1c']) + rg('bulle', ['#ffffff', '#bff4ff', '#5ab8d8'])
    + lg('rayon', ['#c9f6ff', '#c9f6ff']) + halo('h-ro', '#ff6fe0', 0.5) + halo('h-tq', TQ, 0.5) + halo('h-ja', JA, 0.55) + halo('h-rg', RG, 0.6) + halo('h-vi', VI, 0.5) + halo('h-ve', VE, 0.55)
    + COUL.map((c, i) => `<linearGradient id="oc-p${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".65"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('');
  const HC = ['tq', 'ja', 'ro', 'vi', 've'];
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));

  /* ---------- La faune et les engins ---------- */
  /* Un submersible (un subagent), centré ; « sens » : -1 regarde à gauche. */
  const pod = (i = 0, s = 1, sens = 1, o = {}) => K(0, 0, s, `<g transform="scale(${sens} 1)">${o.nu ? '' : F('M52 18L160-18V80Z', U('p' + (i % 5)), 'opacity=".7"')}${lueur(0, 0, 96, 70, HC[i % 5])}`
    + F('M-46-6l-32-22v54l32-20Z', U('metal'), ct(3)) + L('M-80-20v38', COUL[i % 5], 5) + EL(0, 0, 58, 40, U('pod'), ct(3.5)) + F('M-56 8Q0 30 56 8L52 19Q0 42-52 19Z', COUL[i % 5])
    + R(-16, -52, 24, 16, U('metal'), `rx="5" ${ct(3)}`) + L('M-4-52v-12h12', '#c9d8ea', 4) + L('M-28 36l-6 15M24 36l6 15M-46 53h86', U('metal'), 6)
    + C(22, -8, 24, U('metal'), ct(3)) + C(22, -8, 17, U('hublot'), ct(3)) + C(-20, -12, 12, U('metal'), ct(3)) + C(-20, -12, 8, U('hublot')) + C(52, 18, 7, '#fff6d0', ct(2.5)) + L('M-36-24Q-10-38 20-34', '#fff', 5, 'opacity=".7"') + '</g>');
  /* La pieuvre orchestratrice, le milieu du corps en (0,0), 180 de haut environ. */
  const bras = (d, e) => L(d, INK, e + 6) + L(d, '#ff8cf4', e) + L(d, '#ffd0fb', e / 4, 'opacity=".7"');
  const pieuvre = (s = 1, o = {}) => K(0, 0, s, lueur(0, -10, 140, 130, 'ro')
    + AMB('sway', 3, 3.4, bras('M-44 30C-96 40-70 90-112 84', 16) + bras('M-22 38C-40 90-6 96-34 118', 16) + bras('M22 38C46 86 8 100 40 118', 16) + bras('M44 30C100 34 70 96 114 80', 16))
    + F('M-66 44C-60 8-80-2-80-30C-78-82-46-110 0-110S78-82 80-30C80-2 60 8 66 44Q33 30 0 46Q-33 30-66 44Z', '#ff6fe0', ct(5))
    + L('M-70-36C-68-78-40-100 0-100', '#ffc0f8', 6) + [[-38, -74], [0, -88], [38, -74]].map(([x, y]) => C(x, y, 9, '#ffa238', 'stroke="#7a2a72" stroke-width="3"')).join('')
    + [-28, 28].map((x) => C(x, -30, 20, '#fffbe0', 'stroke="#7a2a72" stroke-width="4"') + C(x + 3, -27, 9, INK) + C(x + 6, -31, 3.5, '#fff')).join('') + L('M-16 2Q0 16 16 2', INK, 5)
    + (o.lunettes ? C(-28, -30, 24, 'none', `stroke="${INK}" stroke-width="4"`) + C(28, -30, 24, 'none', `stroke="${INK}" stroke-width="4"`) + L('M-5-30H5', INK, 4) : ''));
  /* Une fiche rendue, centrée. */
  const fiche = (c = TQ, s = 1) => K(0, 0, s, R(-26, -32, 52, 66, CR, `rx="6" ${ct(3)}`) + R(-26, -32, 52, 14, c, `rx="5" ${ct(3)}`) + L('M-14-6H14M-14 6H14M-14 18H4', '#5a5478', 4));
  /* Une pile de dossiers, le pied en (0,0). */
  const pile = (q = 7, w = 70) => many(q, (i) => R(-w / 2 + ((i * 37) % 11) - 5, -(i + 1) * 11, w, 11, [CR, '#4a7f9a', '#e8dcc0', '#7c5c9a'][i % 4], `rx="3" ${ct(2.5)}`));
  /* Une meule, centrée. */
  const meule = () => F('M-26-8v18q26 12 52 0V-8z', '#d9771f', ct(2.5)) + EL(0, -8, 26, 10, '#ffeaa0', ct(2.5)) + F('M0-8L25-11Q24-4 14 0z', '#fff8d8', ct(1.5)) + EL(-11, -9, 5, 3, '#b87410') + EL(0, -12, 3, 2, '#b87410') + EL(-2, -3, 3.5, 2, '#b87410') + C(-12, 8, 3.5, '#8a4a0c') + C(9, 10, 2.5, '#8a4a0c');
  /* La porte fermée : une écoutille dans la roche, grille et cadenas, le pied en (0,0). */
  const ecoutille = () => F('M-92 0q4-150 92-160q88 10 92 160z', U('roc'), ct(4)) + F('M-56 0v-66a56 56 0 0 1 112 0V0z', '#04101e', ct(4)) + many(5, (i) => L(`M${-40 + i * 20} 0V${-100 + Math.abs(i - 2) * 12}`, U('metal'), 7)) + L('M-56-52H56', U('metal'), 8) + G(0, -44, L('M-11-8v-9a11 11 0 0 1 22 0v9', '#e9e4ff', 6) + R(-17, -9, 34, 27, JA, `rx="6" ${ct(3)}`) + C(0, 4, 4, INK));
  /* Une cloche de plongée : le personnage à l'abri, les pieds en (0,0). */
  const cloche = (qui, h, nom) => EL(0, 8, h * 0.52, 11, INK, 'opacity=".5"') + F(`M${-h * 0.44} 0V${-h * 0.72}C${-h * 0.44} ${-h * 1.24} ${h * 0.44} ${-h * 1.24} ${h * 0.44} ${-h * 0.72}V0Z`, '#bff4ff', 'fill-opacity=".13"') + perso(qui, h) + L(`M${-h * 0.44} 0V${-h * 0.72}C${-h * 0.44} ${-h * 1.24} ${h * 0.44} ${-h * 1.24} ${h * 0.44} ${-h * 0.72}V0`, '#bff4ff', 4, 'opacity=".75"') + L(`M${-h * 0.33} ${-h * 0.4}V${-h * 0.72}q0 ${-h * 0.22} ${h * 0.18} ${-h * 0.3}`, '#fff', 4, 'opacity=".55"') + R(-h * 0.48, -6, h * 0.96, 14, U('metal'), `rx="6" ${ct(3)}`) + (nom ? G(0, 18, chip(nom, TQ, 19)) : '');
  /* Une plaque : un hublot allongé. « | » passe à la ligne. */
  const chip = (txt, c = TQ, s = 21, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.54 + 36, h = li.length * s * 1.2 + s * 0.8; return R(-l / 2 + 4, -h / 2 + 5, l, h, '#020818', `rx="${Math.min(h / 2, 18)}" opacity=".45"`) + R(-l / 2, -h / 2, l, h, o.f || U('panneau'), `rx="${Math.min(h / 2, 18)}" stroke="${c}" stroke-width="3.5"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.tf || '#fff', w: 750, max: l - 18 }); };
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 72 + li.length * 25; return R(-l / 2, -h / 2, l, h, U('panneau'), `rx="26" stroke="${c}" stroke-width="4.5"`) + R(-l / 2, -h / 2, l, h, 'none', `rx="26" stroke="${c}" stroke-width="15" opacity=".18"`) + [-1, 1].map((k) => C(k * (l / 2 - 16), -h / 2 + 16, 4, U('metal')) + C(k * (l / 2 - 16), h / 2 - 16, 4, U('metal'))).join('') + T(0, -h / 2 + 48, mot, { s: 38, w: 900, f: '#fff', max: l - 48 }) + T(0, -h / 2 + 78, sous, { s: 20, w: 650, f: c, max: l - 30 }); };
  /* Une feuille : centrée. */
  const papier = (w, h) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#020818', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('papier'), `rx="10" ${ct(3.5)}`);
  const bulle = (txt, cote = 'g', s = 20) => FM.bulle(txt, INK, cote, s, { fond: CR, f: INK });
  const carte = (w, h, c) => R(-w / 2, -h / 2, w, h, U('panneau'), `rx="18" stroke="${c}" stroke-width="3.5"`);
  /* Un poteau de fond marin avec le nom d'un pays, le pied en (0,0). */
  const borne = (nom, c, l = 120) => L('M0 0V-42', INK, 10) + L('M0 0V-42', U('metal'), 5) + G(0, -54, chip(nom, c, 20, { l }));
  const dans = (s, html) => `<g data-fx="fade" data-a="0" data-z="${s}">${html}</g>`;

  /* ================= La mer ================= */
  const SOL = (tel) => (tel ? 642 : 476);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(9);
    const neige = AMB('bob', 14, 9, many(46, () => C(h() * W, h() * sol, 0.8 + h() * 1.8, '#d9fbff', `opacity="${(0.15 + h() * 0.35).toFixed(2)}"`))) + AMB('bob', -20, 13, many(30, () => C(h() * W, h() * sol, 0.8 + h() * 1.4, '#d9fbff', `opacity="${(0.1 + h() * 0.3).toFixed(2)}"`)));
    const rayons = [0.12, 0.42, 0.73, 0.93].map((u, i) => AMB('sway', 2.5, 7 + i, F(`M${u * W - 24} -30h60l${90 - i * 20} ${sol}h-150z`, U('rayon'), 'opacity=".06"'), i * 0.2)).join('');
    const rocher = (x, y, s) => K(x, y, s, F('M-150 60q10-70 56-76q14-50 60-42q30-34 62 4q52-6 60 52q46 10 52 62z', U('roc')) + L('M-92-14q22-34 60-34M-18-70q22-20 42-4', '#8fd6e8', 3, 'opacity=".28"'));
    const algue = (x, c, k) => AMB('sway', 4, 4 + k, L(`M0 0q-14-26 0-48t0-50`, c, 7, 'opacity=".75"'), k * 0.3).replace('<g ', '<g ');
    const algues = [0.04, 0.09, 0.91, 0.96].map((u, i) => G(u * W, sol + 8, algue(0, i % 2 ? '#2f9e8a' : '#c0569a', i))).join('');
    return {
      html: R(-10, -10, W + 20, H + 20, U('mer')) + rayons + neige + rocher(W * 0.08, sol - 40, tel ? 0.7 : 1) + rocher(W * 0.93, sol - 36, tel ? 0.8 : 1.1) + algues
        + F(`M0 ${sol}q${W / 4} -18 ${W / 2} -4t${W / 2} -4V${H + 10}H0z`, U('roc')) + L(`M0 ${sol}q${W / 4} -18 ${W / 2} -4t${W / 2} -4`, '#6fc3d6', 2.5, 'opacity=".5"')
        + many(Math.round(W / 40), () => EL(h() * W, sol + 16 + h() * (H - sol - 20), 3 + h() * 9, 2 + h() * 3, '#3a7a92', 'opacity=".45"'))
        + many(6, (i) => G((i + 0.5) * W / 6, H + 20, `<g data-id="bu${i}">${C(0, 0, 4 + (i % 3) * 2, 'none', 'stroke="#d9fbff" stroke-width="1.6" opacity=".5"')}</g>`)),
      tick(t, $, { H }) { for (let i = 0; i < 6; i++) { const u = (t / (9 + i) + i * 0.37) % 1; $('bu' + i)?.setAttribute('transform', `translate(${n(Math.sin(t + i) * 9)} ${n(-u * H)})`); } },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};
  const PAYS = ['Espagne', 'Portugal', 'Italie', 'Grèce'];

  /* 1. Douze pays, un rapport « rien à signaler », deux cents meules bloquées. */
  plans['Rien à signaler'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 300 : 260, rx = tel ? 190 : 330, ry = tel ? 150 : 150;
    const douze = many(12, (i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return IN(cx + rx * Math.cos(a), cy + ry * Math.sin(a), k.pays - 0.2 + i * 0.09, C(0, 0, 30, 'none', `stroke="${TQ}" stroke-width="2" opacity=".5"`) + K(0, 2, 0.75, meule()), 'pop', { z: k.rapport - 0.4 }); });
    const rapport = papier(tel ? 360 : 430, 210) + T(0, -68, 'Rapport du mois', { s: 24, f: INK, w: 900 }) + L(`M${tel ? -150 : -180} -50H${tel ? 150 : 180}`, '#c9b99a', 3)
      + [0, 1, 2].map((i) => R(tel ? -150 : -180, -32 + i * 18, (tel ? 300 : 360) - (i % 2) * 60, 7, '#c9b99a', 'rx="3"')).join('') + `<g data-fx="stamp" data-a="${k.espagne}">${G(0, 54, chip('Espagne : rien à signaler', '#1c7a4a', 23, { f: '#e2f8ea', tf: '#0f5a34' }))}</g>`;
    const mur = many(3, (r) => many(6 - r, (i) => G(-125 + i * 50 + r * 25, -14 - r * 24, meule())));
    const barriere = R(-170, -124, 22, 124, U('metal'), ct(3)) + R(-170, -110, 340, 24, CR, ct(3)) + many(6, (i) => R(-150 + i * 52, -108, 26, 20, RG));
    return {
      html: IN(cx, tel ? 104 : 100, k.fromage - 0.6, chip('Raclette Palace', JA, 26), 'drop', { z: k.rapport - 0.4 })
        + douze + IN(cx, cy, k.pays, T(0, -6, '12', { s: 76, w: 900 }) + T(0, 34, 'pays à surveiller', { s: 22, f: TQ }), 'pop', { z: k.agents - 0.2 })
        + IN(cx, cy + 14, k.agents - 0.2, pieuvre(tel ? 0.8 : 0.85), 'pop', { z: k.rapport - 0.4 })
        + [0, 1, 2].map((i) => IN(cx + (i - 1) * (tel ? 130 : 200), cy + (i === 1 ? -110 : 90) - (tel && i === 1 ? 20 : 0), k.agents + i * 0.3, pod(i, tel ? 0.6 : 0.7, i === 0 ? -1 : 1), 'pop', { z: k.rapport - 0.4 })).join('')
        + IN(cx, tel ? 240 : 196, k.rapport - 0.3, rapport, 'rise', { z: k.semaines - 0.2 })
        + IN(tel ? 110 : 150, tel ? 520 : 330, k.rapport, pod(0, tel ? 0.9 : 1.1), 'gauche', { z: k.semaines - 0.2 })
        /* La frontière. */
        + IN(cx, tel ? 120 : 104, k.semaines, chip('Trois semaines plus tard', JA, 24), 'drop', { z: k.albert - 0.3 })
        + IN(cx, tel ? 400 : 420, k.semaines + 0.5, mur, 'rise', { z: k.albert - 0.3 }) + IN(cx, tel ? 410 : 430, k.bloquees - 0.6, barriere, 'drop', { z: k.albert - 0.3 })
        + IN(cx, tel ? 196 : 180, k.bloquees - 0.4, terme('200 meules bloquées', 'à la frontière espagnole', RG, tel ? 420 : 460), 'stamp', { z: k.albert - 0.3 })
        + IN(cx, tel ? 490 : 272, k['changé'], chip('La règle avait changé', RG, 27, { f: '#5a1030' }), 'stamp', { z: k.albert - 0.3 })
        /* Albert relit, Léon demande. */
        + IN(cx, tel ? 190 : 200, k.albert - 0.2, K(0, 0, tel ? 0.72 : 0.8, papier(360, 190) + T(0, -56, 'Rapport du mois', { s: 26, f: INK, w: 900 }) + [0, 1, 2, 3].map((i) => R(-140, -30 + i * 24, 280 - (i % 2) * 50, 8, '#c9b99a', 'rx="3"')).join('')) + `<g data-fx="stamp" data-a="${k.alerte}">${G(0, 40, chip('Aucune erreur, aucune alerte', '#1c7a4a', 22, { f: '#e2f8ea', tf: '#0f5a34' }))}</g>`, 'pop')
        + IN(tel ? 110 : 270, tel ? 690 - 10 : sol + 22, k.albert - 0.2, cloche('albert', tel ? 150 : 170), 'rise')
        + IN(tel ? 370 : 690, tel ? 680 : sol + 22, k.leon ?? k.menti - 1.8, cloche('leon', tel ? 150 : 170), 'rise')
        + IN(tel ? 360 : 800, tel ? 440 : 340, k.menti - 0.9, bulle('Qui a menti ?', 'd', 27), 'pop'),
    };
  };

  /* 2. La rédaction : douze sujets, des reporters qui lisent là-bas et ne remontent qu'une page. */
  plans['La rédaction'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, py = tel ? 250 : 230;
    const lieux = tel ? [[76, 520], [240, 570], [404, 520]] : [[150, 430], [480, 446], [810, 430]];
    const h = des(3);
    const tas = many(12, (i) => IN(cx + (i % 2 ? 1 : -1) * (80 + h() * (tel ? 110 : 250)), py + 140 - h() * 210, k.seule - 0.2 + i * 0.22, `<g transform="rotate(${n((h() - 0.5) * 40)})">${fiche(COUL[i % 5], 1.15)}</g>`, 'drop', { z: k.reporters - 0.2 }));
    return {
      html: IN(cx, tel ? 108 : 100, k.redaction - 0.4, chip('La rédaction d’un journal', JA, 24), 'drop', { z: k.isolation - 0.3 })
        + IN(cx, py + (tel ? 20 : 40), k.chef - 0.6, pieuvre(tel ? 1 : 1.1, { lunettes: true }), 'pop')
        + IN(cx, py + (tel ? 170 : 196), k.chef, chip('La rédactrice en chef', RO, 21), 'rise', { z: k.reporters - 0.2 })
        + tas + IN(tel ? 110 : 210, tel ? 600 : 420, k.confond - 0.2, borne('Espagne ?', JA, 140), 'rise', { z: k.reporters - 0.2 }) + IN(tel ? 370 : 750, tel ? 600 : 420, k.confond + 0.5, borne('Portugal ?', JA, 140), 'rise', { z: k.reporters - 0.2 })
        /* Les reporters partent. */
        + lieux.map(([x, y], i) => IN(x + (tel ? 0 : 54), y + 14, k.pays + i * 0.2, pile(9, 66), 'rise') + IN(x + (tel ? 0 : 54), y + 30, k.pays + 0.3 + i * 0.2, chip(PAYS[i], COUL[i], 20), 'pop')
          + `<g data-id="s${i}" opacity="0">${pod(i, tel ? 0.62 : 0.74, i === 2 ? -1 : 1)}</g>` + IN(x - (tel ? 0 : 66), y - (tel ? 122 : 120), k.pages + i * 0.15, chip('300 pages', COUL[i], 19), 'stamp', { z: k.isolation - 0.3 })
          + `<g data-id="f${i}" opacity="0">${fiche(COUL[i], 0.95)}</g>`).join('')
        + IN(cx, tel ? 140 : 100, k.isolation - 0.2, terme('Context isolation', tel ? 'les 300 pages restent là-bas' : 'les 300 pages restent là-bas, le bureau reste clair', TQ, tel ? 420 : 500), 'stamp', { z: k.orch - 0.4 })
        + IN(cx, tel ? 108 : 98, k.douze - 0.3, chip('Sur son bureau : 12 feuilles', JA, 22), 'pop', { z: k.isolation - 0.3 })
        + IN(cx, tel ? 130 : 100, k.orch - 0.2, terme('Orchestrateur', 'un Claude qui distribue', RO, tel ? 340 : 380), 'stamp')
        + IN(tel ? 240 : 780, tel ? 668 : 240, k.subagent - 0.3, terme('Subagent', tel ? 'avec son propre bureau' : 'un autre Claude,|avec son propre bureau', TQ, 300), 'stamp'),
      tick(t, $) {
        lieux.forEach(([x, y], i) => {
          const a = k.reporters - 0.3 + i * 0.2, p = pr(t, a, 1.4, E.io), s = $('s' + i);
          if (s) { s.setAttribute('transform', `translate(${n(lerp(cx, x - (tel ? 0 : 40), p))} ${n(lerp(py + 20, y - 52, p) + Math.sin(t * 2 + i) * 4)})`); s.style.opacity = t > a ? 1 : 0; }
          const f = $('f' + i), q = pr(t, k.une - 0.2 + i * 0.2, 1.5, E.io), dx = cx + (i - 1) * (tel ? 150 : 190), dy = py + (i === 1 ? (tel ? 144 : 150) : 40);
          if (f) { f.setAttribute('transform', `translate(${n(lerp(x, dx, q))} ${n(lerp(y - 60, dy, q) - Math.sin(q * Math.PI) * 60)})`); f.style.opacity = t > k.une - 0.2 + i * 0.2 ? 1 : 0; }
        });
      },
    };
  };

  /* 3. Trois bonnes raisons, sinon rester seul. */
  plans['Pourquoi envoyer quelqu’un'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const pos = tel ? [[240, 228], [240, 388], [240, 548]] : [[170, 300], [480, 300], [790, 300]];
    const w = tel ? 440 : 288, h = tel ? 148 : 270;
    const dessins = [
      (tel ? G(-150, 40, pile(9, 70)) : G(-66, 40, pile(11, 74))) + G(tel ? -60 : 10, -10, L('M-22 0H20M8-12L22 0 8 12', CR, 7)) + G(tel ? 16 : 76, -10, fiche(TQ, 1.05)),
      [0, 1, 2].map((i) => G(tel ? -140 + i * 110 : -66 + i * 12, tel ? -8 : -60 + i * 52, pod(i + 1, tel ? 0.46 : 0.6, 1, { nu: true }) + L('M-64-6h-26M-60 10h-40', '#bff4ff', 3, 'opacity=".6"'))).join(''),
      G(tel ? -120 : -62, -10, pod(2, tel ? 0.55 : 0.68, 1, { nu: true }) + (tel ? '' : T(0, 58, 'écrit', { s: 20, f: RO }))) + G(tel ? 20 : 66, -10, pod(3, tel ? 0.55 : 0.68, -1, { nu: true }) + (tel ? '' : T(0, 58, 'relit', { s: 20, f: VI }))),
    ];
    const titres = [['1. Rapporter peu', 'beaucoup à lire, une page', TQ, k.lire], ['2. Indépendants', 'suivis en même temps', JA, k.independants], ['3. Deux caractères', 'chaleureux, et sévère', RO, k.opposes]];
    const carte3 = (i) => { const [x, y] = pos[i], [titre, sous, c, a] = titres[i]; return IN(x, y, a - 0.4, carte(w, h, c) + (tel ? T(40, -36, titre, { s: 24, w: 900 }) + T(40, 50, sous, { s: 19, f: c }) + G(30, 6, K(0, 0, 0.9, dessins[i])) : T(0, -h / 2 + 38, titre, { s: 24, w: 900, max: w - 24 }) + G(0, 6, dessins[i]) + T(0, h / 2 - 22, sous, { s: 19, f: c, max: w - 20 })), 'rise', { z: k.seul - 0.5 }); };
    return {
      html: IN(cx, tel ? 110 : 110, k.plaisir - 0.6, chip('Trois bonnes raisons', JA, 26), 'drop', { z: k.seul - 0.5 })
        + [0, 1, 2].map(carte3).join('')
        + IN(tel ? 420 : 300, tel ? 150 : 170, k.meilleure - 0.2, chip('La meilleure', VE, 20), 'stamp', { z: k.independants - 0.2 })
        /* Sinon, reste seul. */
        + IN(cx, tel ? 116 : 110, k.seul - 0.3, chip('Sinon, reste seul', RG, 30), 'stamp', { z: k.consigne - 0.5 })
        + [0, 1, 2, 3, 4, 5, 6].map((i) => IN(tel ? 70 + (i % 4) * 112 : 150 + (i % 4) * 100, (tel ? 220 : 220) + Math.floor(i / 4) * (tel ? 80 : 110) + (i % 2) * 24, k.mois - 1.2 + i * 0.16, pod(i, tel ? 0.42 : 0.55, i % 2 ? -1 : 1, { nu: true }), 'pop', { z: k.consigne - 0.5 })).join('')
        + `<g data-fx="fade" data-a="${k.mois - 0.4}" data-z="${k.consigne - 0.5}">${L(tel ? 'M70 220L182 244L294 220L406 244L70 300L182 324L294 300' : 'M150 220L450 244L250 330L350 220L150 354L350 354L250 244L450 220', '#ff8cf4', 3, 'stroke-dasharray="6 8" opacity=".8"')}</g>`
        + IN(tel ? 240 : 300, tel ? 440 : 434, k.mois, chip('Des mois à monter l’équipe', RG, 22), 'rise', { z: k.consigne - 0.5 })
        + IN(cx, tel ? 130 : 110, k.consigne - 0.3, terme('Une meilleure consigne', 'un seul agent faisait aussi bien', VE, tel ? 430 : 480), 'stamp')
        + IN(tel ? 240 : 720, tel ? 400 : 322, k.decouvrir, pieuvre(tel ? 1.05 : 1.2), 'pop')
        + IN(tel ? 150 : 590, tel ? 540 : 396, k.consigne, papier(110, 130) + [0, 1, 2, 3].map((i) => R(-40, -42 + i * 24, 80 - (i % 2) * 20, 8, '#c9b99a', 'rx="3"')).join('') + G(36, 44, ok(20)), 'stamp'),
    };
  };

  /* 4. La chaîne qui perd l'information, puis la coupe par sujet. */
  plans['Où couper'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const p3 = tel ? [[120, 220], [320, 370], [150, 520]] : [[170, 300], [480, 300], [790, 300]];
    const roles = [['Prépare', 'les questions', k.prepare], ['Interroge', 'pose les questions', k.pose], ['Écrit', 'sans y avoir été', k.ecrit]];
    const lanes = tel ? [80, 240, 400] : [180, 480, 780], yl = tel ? 230 : 190;
    return {
      html: IN(cx, tel ? 108 : 102, k.repartir - 0.3, chip('Comment répartir le travail ?', JA, 24), 'drop', { z: k.imite - 0.2 })
        + IN(cx, tel ? 350 : 300, k.repartir, pieuvre(1.1), 'pop', { z: k.imite - 0.2 })
        + IN(cx, tel ? 500 : 420, k.piege - 0.3, chip('Un piège séduisant', RG, 24), 'stamp', { z: k.imite - 0.2 })
        + IN(cx, tel ? 104 : 100, k.imite - 0.1, chip('Imiter une entreprise', VI, 24), 'pop', { z: k.interview - 0.3 })
        + roles.map(([nom, sous, a], i) => { const [x, y] = p3[i]; return IN(x, y, a - 0.4, pod(i + 1, tel ? 0.75 : 0.95, i === 1 && tel ? -1 : 1, { nu: true }), 'pop', { z: k.sujet - 0.2 }) + IN(x, y + (tel ? 62 : 90), a, chip(`${i + 1}. ${nom}|${sous}`, COUL[i + 1], 19), 'rise', { z: k.sujet - 0.2 }); }).join('')
        + [0, 1].map((i) => DRAW(tel ? (i ? 'M280 430Q250 500 220 512' : 'M190 226Q300 240 318 306') : `M${p3[i][0] + 80} 290Q${p3[i][0] + 155} 220 ${p3[i + 1][0] - 80} 290`, CR, 5, roles[i + 1][2] - 0.5, 0.6, `data-z="${k.sujet - 0.2}"`)).join('')
        + IN(cx, tel ? 104 : 100, k.interview - 0.2, chip('Le 3e n’était pas à l’interview', RG, 23), 'stamp', { z: k.resume - 0.3 })
        + IN(cx, tel ? 104 : 100, k.resume - 0.2, chip('Un résumé de résumé', RG, 28), 'stamp', { z: k.sujet - 0.2 })
        + IN(tel ? 380 : 640, tel ? 610 : 160, k.resume - 0.2, `<g opacity=".5">${K(0, 0, 0.9, fiche(VI))}</g>` + G(12, 8, `<g opacity=".28">${K(0, 0, 0.7, fiche(VI))}</g>`), 'pop', { z: k.sujet - 0.2 })
        /* Par sujet : un pays, un reporter. */
        + IN(cx, tel ? 108 : 100, k.sujet - 0.1, chip('Coupe plutôt par sujet', VE, 28), 'stamp', { z: k.regle - 0.2 })
        + lanes.map((x, i) => `<g data-fx="fade" data-a="${k.sujet + 0.2 + i * 0.2}">${R(x - (tel ? 72 : 120), yl - 34, tel ? 144 : 240, tel ? 340 : 240, '#bff4ff', `rx="20" fill-opacity=".09" stroke="${COUL[i]}" stroke-width="3"`)}</g>`
          + IN(x, yl, k.pays + i * 0.2, chip(PAYS[i], COUL[i], 22), 'drop') + IN(x - 8, yl + (tel ? 100 : 86), k.pays + 0.4 + i * 0.2, pod(i, tel ? 0.66 : 0.9, 1, { nu: true }), 'pop') + IN(x, yl + (tel ? 250 : 170), k.pays + 1 + i * 0.2, chip('de A à Z', COUL[i], 19), 'rise')).join('')
        + IN(cx, tel ? 108 : 100, k.regle - 0.1, chip(tel ? 'Mêmes informations :|on ne coupe pas' : 'Mêmes informations : on ne coupe pas', JA, 24), 'stamp', { z: k.prix - 0.3 })
        + IN(cx, tel ? 108 : 100, k.prix - 0.2, chip(tel ? 'L’article sur les prix|part après l’Espagne' : 'L’article sur les prix part après l’Espagne', RO, 24), 'stamp', { z: k.invente - 0.5 })
        + IN(cx, tel ? 108 : 100, k.invente - 0.4, chip('Sinon, il invente les chiffres', RG, 25), 'stamp')
        + `<g data-id="chiffres" opacity="0">${R(-52, -24, 104, 48, CR, `rx="8" ${ct(3)}`)}${T(0, 8, '123 €', { s: 22, f: INK })}</g>`
        + IN(tel ? 240 : 480, tel ? 640 : 466, k.prix, chip('Les prix', RO, 22), 'rise'),
      tick(t, $) { const c = $('chiffres'); if (c) { const p = pr(t, k.apres - 0.5, 1.2, E.io), x0 = lanes[0], y0 = yl + (tel ? 190 : 130); c.setAttribute('transform', `translate(${n(lerp(x0, tel ? 240 : 360, p))} ${n(lerp(y0, tel ? 590 : 466, p))})`); c.style.opacity = t > k.apres - 0.6 ? 1 : 0; } },
    };
  };

  /* 5. La feuille de mission. */
  plans['La feuille de mission'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), fx = tel ? 240 : 610, fy = tel ? 400 : 290, w = tel ? 450 : 560;
    const ligne = (i, titre, txt, c, a) => { const y = (tel ? -156 : -112) + i * (tel ? 92 : 68); return `<g data-fx="gauche" data-a="${a}">${G(0, y, R(-w / 2 + 16, -12, 10, tel ? 62 : 44, c, 'rx="4"') + T(-w / 2 + 40, 6, titre, { s: 20, f: '#5a4a88', a: 'start', w: 800 }) + T(-w / 2 + 40, tel ? 38 : 32, txt, { s: tel ? 21 : 22, f: INK, a: 'start', max: w - 60 }))}</g>`; };
    const vrac = ['?', 'tapas', 'météo', 'foot', '?'].map((m, i) => IN((tel ? 90 : 520) + i * (tel ? 76 : 80), (tel ? 520 : 300) + (i % 2) * 70, k.nimporte - 0.3 + i * 0.16, K(0, 0, 1, fiche(COUL[i], 1.4)) + T(0, 66, m, { s: 24 }), 'pop', { z: k.precise - 0.2 })).join('');
    return {
      html: IN(tel ? 150 : 180, tel ? 330 : 300, k.rien - 0.8, pod(0, tel ? 1.1 : 1.3), 'gauche', { z: k.brief - 0.4 })
        + IN(tel ? 360 : 470, tel ? 260 : 240, k.rien, chip('?', JA, 54), 'pop', { z: k.brief - 0.4 })
        + IN(W / 2, tel ? 108 : 102, k.rien - 0.4, chip(tel ? 'Un reporter part|sans rien savoir' : 'Un reporter part sans rien savoir', JA, 24), 'drop', { z: k.brief - 0.4 })
        + IN(tel ? 240 : 700, tel ? 520 : 380, k.reunion - 0.2, chip('Pas à la réunion', RG, 22), 'stamp', { z: k.feuille - 0.4 })
        + IN(tel ? 240 : 700, tel ? 520 : 360, k.feuille - 0.3, papier(120, 150) + T(0, -40, 'Mission', { s: 22, f: INK }) + [0, 1, 2].map((i) => R(-42, -12 + i * 24, 84 - (i % 2) * 26, 8, '#c9b99a', 'rx="3"')).join(''), 'rise', { z: k.cherche - 0.3 })
        + IN(W / 2, tel ? 130 : 110, k.brief - 0.2, terme('Brief', 'tout ce que le subagent sait', TQ, tel ? 360 : 400), 'stamp', { z: k.precise - 0.3 })
        + IN(tel ? 240 : 250, tel ? 280 : 300, k.cherche, papier(tel ? 420 : 380, 130) + T(0, -14, 'Cherche les nouveautés', { s: 26, f: INK }) + T(0, 26, 'en Espagne.', { s: 26, f: INK }), 'pop', { z: k.precise - 0.2 })
        + vrac + IN(tel ? 240 : 680, tel ? 410 : 190, k.nimporte, chip('N’importe quoi', RG, 30), 'stamp', { z: k.precise - 0.2 })
        /* La bonne mission. */
        + IN(W / 2, tel ? 106 : 96, k.precise - 0.2, chip('Alors on précise', VE, 24), 'drop', { z: k.banale - 0.3 })
        + IN(fx, fy, k.precise, papier(w, tel ? 400 : 300)
          + ligne(0, 'Quoi, et pour quoi', 'Les règles sur le lait cru, de novembre', '#0f8a84', k.quoi)
          + ligne(1, 'Les autres', 'Le Portugal : quelqu’un s’en occupe', '#b8860b', k.autres)
          + ligne(2, 'Où regarder', 'Le journal officiel', '#b83a7a', k.ou)
          + ligne(3, 'S’arrêter', '15 recherches. Porte fermée : dis-le', '#c4223e', k.arreter)
          + `<g data-fx="fade" data-a="${k.banale - 0.2}">${R(-w / 2 + 12, (tel ? -156 : -112) + 3 * (tel ? 92 : 68) - 18, w - 24, tel ? 74 : 56, 'none', `rx="10" stroke="#c4223e" stroke-width="5"`)}</g>`, 'rise')
        + qui2(tel ? 420 : 160, tel ? 642 : sol, tel ? 0.55 : 1, k.precise + 0.3)
        + IN(W / 2, tel ? 112 : 96, k.sauve - 0.5, chip(tel ? 'Elle aurait sauvé|les 200 meules' : 'C’est elle qui aurait sauvé les 200 meules', RG, 24), 'stamp'),
    };
    function qui2(x, y, s, a) { return IN(x, y - (tel ? 0 : 150), a, pod(0, tel ? 0.55 : 0.85, 1, { nu: tel }), 'gauche'); }
  };

  /* 6. La porte fermée et le carnet. */
  plans['La porte fermée'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 130 : 210, py = tel ? 420 : sol - 20;
    const carnet = papier(tel ? 230 : 320, 190) + R(tel ? -115 : -160, -95, tel ? 230 : 320, 34, '#7c5c9a', `rx="8" ${ct(3)}`) + T(0, -70, 'Carnet : Espagne', { s: 20 }) + `<g data-fx="fade" data-a="${k.refuse - 0.3}">${T(0, -28, 'Accès refusé', { s: 22, f: '#c4223e' })}</g>` + `<g data-fx="fade" data-a="${k.deux - 0.2}">${T(0, 8, '2 essais', { s: 22, f: INK })}</g>` + `<g data-fx="fade" data-a="${k.ecrit - 0.2}">${T(0, 58, '« Je n’ai rien trouvé »', { s: tel ? 20 : 27, f: INK, w: 900, max: tel ? 214 : 300 })}</g>`;
    return {
      html: IN(W / 2, tel ? 104 : 100, k.carnet - 0.4, chip('Albert ouvre le carnet', JA, 23), 'drop', { z: k.trouve - 0.3 })
        + IN(px, py, k.carnet - 0.4, ecoutille(), 'rise', { z: k.lu - 0.4 })
        + `<g data-id="sub" opacity="0">${pod(0, tel ? 0.62 : 0.8, -1, { nu: true })}</g>`
        + IN(tel ? 348 : 690, tel ? 260 : 270, k.decouvre - 0.5, carnet, 'pop', { z: k.trouve - 0.3 })
        + IN(px, py - (tel ? 220 : 250), k.refuse, chip('Accès refusé', RG, 22), 'stamp', { z: k.menti - 0.2 })
        + IN(tel ? 360 : 690, tel ? 520 : 430, k.menti - 0.2, chip('Il n’a pas menti', VE, 23), 'pop', { z: k.trouve - 0.3 })
        /* Deux choses différentes. */
        + IN(tel ? 338 : 510, tel ? 210 : 230, k.trouve - 0.2, carte(tel ? 250 : 270, 150, VE) + G(0, -22, ok(28)) + T(0, 46, 'Rien trouvé', { s: 26 }), 'drop', { z: k.lu - 0.4 })
        + IN(tel ? 338 : 830, tel ? 430 : 230, k.pu - 0.2, carte(tel ? 250 : 240, 150, RG) + G(0, -22, ko(28)) + T(0, 46, 'Pas pu chercher', { s: 25, max: tel ? 230 : 220 }), 'drop', { z: k.lu - 0.4 })
        + IN(tel ? 338 : 670, tel ? 320 : 230, k.meme - 0.3, chip('≠', JA, 48), 'stamp', { z: k.lu - 0.4 })
        /* La rédactrice recopie. */
        + IN(tel ? 120 : 230, tel ? 300 : 300, k.lu - 0.3, pieuvre(tel ? 0.9 : 1.15, { lunettes: true }), 'pop', { z: k.panne - 0.4 })
        + IN(tel ? 320 : 640, tel ? 340 : 280, k.recopie - 0.4, papier(tel ? 270 : 400, 200) + T(0, -56, 'La synthèse', { s: 22, f: '#5a4a88' }) + `<g data-fx="fade" data-a="${k.recopie}">${T(0, 0, 'Rien de nouveau', { s: tel ? 27 : 38, f: INK, w: 900 })}</g>` + `<g data-fx="fade" data-a="${k.phrase - 0.2}">${L('M-100 44q30-22 60 0t60 0t60 0', '#b83a7a', 5)}</g>`, 'rise', { z: k.panne - 0.4 })
        + IN(W / 2, tel ? 240 : 190, k.silencieux - 1.6, terme('Échec silencieux', tel ? 'la panne à craindre' : 'la panne à craindre dans une équipe d’agents', RG, tel ? 430 : 500), 'stamp')
        + IN(W / 2, tel ? 450 : 370, k.panne - 0.3, pod(0, tel ? 1 : 1.1, 1, { nu: true }) + G(0, 78, chip('« tout va bien »', VI, 22)), 'pop'),
      tick(t, $) {
        const s = $('sub'); if (s) { const p = pr(t, k.refuse - 1.4, 1, E.out), choc = (a) => (t > a && t < a + 0.6 ? Math.sin((t - a) / 0.6 * Math.PI) : 0);
          const x = lerp(tel ? 520 : 700, px + (tel ? 120 : 150), p) - (choc(k.refuse) + choc(k.deux)) * (tel ? 50 : 70);
          s.setAttribute('transform', `translate(${n(x)} ${n(py - 60 + Math.sin(t * 2) * 4)})`); s.style.opacity = t > k.refuse - 1.4 && t < k.menti - 0.2 ? 1 : 0; }
      },
    };
  };

  /* 7. La feuille à rendre, puis le code qui compte. */
  plans['Compter les copies'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const etats = [['complet', VE, k.complet], ['partiel', JA, k.partiel], ['échec', RG, k.echec]];
    const feuilleR = papier(tel ? 440 : 520, 260) + T(0, -96, 'La feuille à rendre', { s: 25, f: INK, w: 900 }) + `<g data-fx="fade" data-a="${k.case - 0.2}">${T(tel ? -200 : -236, -56, 'Case obligatoire :', { s: 20, f: '#5a4a88', a: 'start' })}</g>`
      + etats.map(([nom, c, a], i) => `<g data-fx="pop" data-a="${a - 0.2}">${G((i - 1) * (tel ? 140 : 166), -14, R(-(tel ? 64 : 74), -24, tel ? 128 : 148, 48, c, `rx="10" ${ct(3)}`) + T(0, 9, nom, { s: 25, f: INK, w: 900 }))}</g>`).join('')
      + `<g data-fx="fade" data-a="${k.sites - 0.2}">${T(tel ? -200 : -236, 46, 'Les sites vraiment consultés :', { s: 20, f: '#5a4a88', a: 'start' })}${[0, 1].map((i) => R(tel ? -200 : -236, 64 + i * 24, (tel ? 340 : 420) - i * 90, 9, '#8aa8c0', 'rx="4"')).join('')}</g>`;
    const cols = tel ? 4 : 6, pos = (i) => [cx + (i % cols - (cols - 1) / 2) * (tel ? 100 : 118), (tel ? 300 : 262) + Math.floor(i / cols) * (tel ? 92 : 100)];
    const sonar = many(12, (i) => { const [x, y] = pos(i); return IN(x, y, k.compte - 0.3 + i * 0.07, `<g data-id="r${i}">${C(0, 0, 40, '#0c2144', `stroke="${TQ}" stroke-width="3"`)}${fiche(TQ, 0.7)}</g><g data-id="o${i}" opacity="0">${G(26, -26, ok(14))}</g>`, 'pop', { z: k.source - 0.4 }); });
    const source = (x, c, a, txt, val) => IN(x, tel ? 300 : 290, a, papier(tel ? 200 : 250, 150) + R(tel ? -100 : -125, -75, tel ? 200 : 250, 16, c, 'rx="7"') + T(0, -18, txt, { s: 20, f: '#5a4a88' }) + T(0, 24, val, { s: 28, f: INK, w: 900 }) + T(0, 58, 'source ↗', { s: 19, f: '#0f6a9a' }), 'rise');
    return {
      html: IN(cx, tel ? 108 : 100, k.change - 0.4, chip(tel ? 'Même modèle,|mêmes reporters' : 'Même modèle, mêmes reporters', VI, 22), 'drop', { z: k.feuille - 0.3 })
        + IN(cx, tel ? 360 : 300, k.change, pieuvre(1.1), 'pop', { z: k.feuille - 0.3 })
        + IN(cx, tel ? 290 : 270, k.feuille - 0.3, feuilleR, 'rise', { z: k.compte - 0.6 })
        + IN(cx, tel ? 108 : 102, k.avant - 0.2, chip(tel ? 'Avant de résumer,|le code compte' : 'Avant d’écrire quoi que ce soit, le code compte', JA, 24), 'stamp', { z: k.source - 0.4 })
        + sonar
        + IN(cx, tel ? 610 : 462, k.demandes - 0.2, carte(tel ? 420 : 520, 60, TQ) + T(0, 9, '', { s: 27 }).replace('<text', '<text data-id="cpt"'), 'rise', { z: k.source - 0.4 })
        + IN(cx, tel ? 190 : 178, k.douzieme - 0.1, chip('Manque : Espagne', RG, 30, { f: '#7a1030' }), 'stamp', { z: k.source - 0.4 })
        /* Sources. */
        + IN(cx, tel ? 110 : 110, k.source - 0.3, chip('Chaque affirmation, sa source', TQ, 24), 'drop', { z: k.vote - 0.2 })
        + source(tel ? 124 : 300, TQ, k.source, 'Reporter A', 'Oui') + source(tel ? 356 : 660, RO, k.contredisent - 0.4, 'Reporter B', 'Non')
        + IN(cx, tel ? 300 : 290, k.contredisent, chip('≠', JA, 36), 'stamp', { z: k.relit - 0.2 })
        + IN(cx, tel ? 420 : 430, k.relit, chip('On relit les sources', VE, 24), 'pop')
        + IN(cx, tel ? 300 : 292, k.relit + 0.2, `<g data-id="loupe">${C(0, 0, 40, '#bdf0ff', `fill-opacity=".25" stroke="${INK}" stroke-width="11"`)}${C(0, 0, 40, 'none', 'stroke="#e9e4ff" stroke-width="5"')}${L('M28 28l30 30', INK, 16)}${L('M28 28l30 30', '#c8743c', 9)}</g>`, 'pop')
        + IN(cx, tel ? 110 : 110, k.vote - 0.1, chip('On ne vote pas', RG, 30), 'stamp')
        + IN(cx, tel ? 510 : 500, k.raison - 0.8, chip(tel ? 'Celui qui est seul|a parfois raison' : 'Celui qui est seul a parfois raison', JA, 23), 'rise'),
      tick(t, $) {
        let q = 0;
        for (let i = 0; i < 12; i++) { const a = k.combien - 0.2 + (i / 11) * Math.max(1, k.onze - k.combien), o = $('o' + i), dernier = i === 11; if (o) o.style.opacity = !dernier && t > a ? 1 : 0; if (!dernier && t > a) q++;
          if (dernier) { const r = $('r' + i)?.firstElementChild; if (r) { const rouge = t >= k.douzieme; r.setAttribute('fill', rouge ? '#a01c3c' : '#0c2144'); r.setAttribute('stroke', rouge ? RG : TQ); r.setAttribute('r', n(40 + (rouge ? Math.sin(t * 6) * 4 : 0))); } } }
        const c = $('cpt'); if (c) c.textContent = `Demandés : 12 · Complets : ${q}`;
        const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(Math.sin((t - k.relit) * 2.2) * (tel ? 120 : 190))} 0)`);
      },
    };
  };

  /* 8. Fan-out, attendre, heure limite, script. */
  plans['Attendre ou pas'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const ox = tel ? 240 : 150, oy = tel ? 210 : 310;
    const dest = (i) => (tel ? [60 + (i % 4) * 120, 330 + Math.floor(i / 4) * 88] : [400 + (i % 4) * 140, 210 + Math.floor(i / 4) * 100]);
    const chrono = C(0, 0, 54, CR, `stroke="${INK}" stroke-width="5"`) + C(0, 0, 44, 'none', `stroke="${RG}" stroke-width="4" stroke-dasharray="4 19"`) + R(-9, -70, 18, 14, U('metal'), ct(3)) + `<g data-id="aig">${L('M0 0V-36', INK, 6)}</g>` + C(0, 0, 6, RG);
    const blocs = [[0, 0], [-56, -56], [56, -56], [-56, -112], [0, -112], [56, -112]];
    return {
      html: dans(k.fil - 0.4, IN(ox, oy, k.partent - 0.6, pieuvre(tel ? 0.62 : 0.85), 'pop')
          + many(12, (i) => `<g data-id="s${i}" opacity="0">${pod(i, tel ? 0.4 : 0.5, 1, { nu: true })}</g>`)
          + `<g data-id="it" opacity="0">${chip('Italie', RG, 19)}</g>`)
        + IN(cx, tel ? 110 : 100, k.fanout - 0.3, terme('Fan-out', 'les 12 partent en même temps', TQ, tel ? 340 : 400), 'stamp', { z: k.attendre - 0.2 })
        + IN(cx, tel ? 108 : 102, k.attendre - 0.1, chip(tel ? 'Le plus simple :|attendre tout le monde' : 'Le plus simple : attendre tout le monde', VE, 24), 'pop', { z: k.traine - 0.2 })
        + IN(cx, tel ? 108 : 102, k.traine, chip(tel ? 'L’Italie traîne :|onze patientent' : 'L’Italie traîne : les onze autres patientent', RG, 24), 'stamp', { z: k.heure - 0.3 })
        + IN(cx, tel ? 108 : 102, k.heure - 0.2, chip('Une heure limite', JA, 28), 'stamp', { z: k.manque - 0.3 })
        + IN(tel ? 420 : 150, tel ? 210 : 150, k.heure, chrono, 'drop', { z: k.fil - 0.4 })
        + IN(tel ? 150 : 150, tel ? 610 : 460, k.relance - 0.2, chip('On relance', TQ, 22), 'pop', { z: k.fil - 0.4 })
        + IN(cx, tel ? 120 : 102, k.manque - 0.2, chip('Ou on publie : « il manque l’Italie »', JA, 23), 'stamp', { z: k.fil - 0.4 })
        /* Au fil des retours : la tour sur le premier article. */
        + IN(cx, tel ? 108 : 102, k.fil - 0.2, chip(tel ? 'Au fil des retours :|plus rapide, plus risqué' : 'Au fil des retours : plus rapide, plus risqué', VI, 24), 'pop', { z: k.commence - 0.3 })
        + blocs.map(([x, y], i) => `<g data-fx="fade" data-a="0" data-z="${k.commence - 0.3}">${G(cx + x * 1.4, (tel ? 500 : 420) + y * 1.1, `<g data-id="b${i}" opacity="0">${R(-36, -28, 72, 56, i ? CR : JA, `rx="8" ${ct(3)}`)}${T(0, 9, i ? `+${i}` : '1er', { s: 22, f: INK, w: 900 })}</g>`)}</g>`).join('')
        + IN(cx, tel ? 590 : 490, k.faux - 0.2, chip('Le 1er est faux : tout à refaire', RG, 22), 'stamp', { z: k.commence - 0.3 })
        + IN(cx, tel ? 200 : 180, k.commence - 0.2, terme('Commence par attendre', 'au début, le plus simple', VE, tel ? 420 : 460), 'stamp', { z: k.qui - 0.3 })
        + IN(cx, tel ? 450 : 360, k.commence, pieuvre(1.1), 'pop', { z: k.qui - 0.3 })
        /* Qui distribue. */
        + IN(cx, tel ? 104 : 100, k.qui - 0.2, chip('Et qui distribue les sujets ?', JA, 24), 'drop')
        + IN(tel ? 240 : 250, tel ? 240 : 270, k.claude - 0.4, carte(tel ? 420 : 340, tel ? 180 : 300, RO) + T(tel ? 70 : 0, tel ? -20 : 90, 'Claude', { s: 30 }) + T(tel ? 70 : 0, tel ? 18 : 124, 'à découvrir', { s: 20, f: RO }) + G(tel ? -110 : 0, tel ? 10 : -58, pieuvre(tel ? 0.62 : 0.8)), 'gauche')
        + IN(tel ? 240 : 710, tel ? 470 : 270, k.centaines - 0.3, carte(tel ? 420 : 340, tel ? 240 : 300, TQ) + T(0, tel ? -84 : -110, 'Un script', { s: 30 }) + T(0, tel ? -52 : -74, 'des centaines de sujets', { s: 20, f: TQ })
          + many(20, (i) => { const x = -132 + (i % 5) * 66, y = (tel ? -20 : -34) + Math.floor(i / 5) * (tel ? 38 : 46); return `<g data-fx="pop" data-a="${k.script - 0.4 + i * 0.05}">${G(x, y, R(-26, -15, 52, 30, i + 17 === 27 ? JA : '#0c2144', `rx="6" stroke="${TQ}" stroke-width="2"`) + T(0, 7, String(i + 17), { s: 19, f: i + 17 === 27 ? INK : '#fff' }))}</g>`; }), 'droite')
        + IN(cx, tel ? 640 : 466, k.numero - 0.3, chip('Lui n’oublie pas le numéro 27', JA, 23), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 12; i++) { const g = $('s' + i); if (!g) continue; const [x, y] = dest(i), a = k.partent - 0.1 + i * 0.015, p = pr(t, a, 1.4, E.out), lent = i === 7;
          const retour = lent ? 0 : pr(t, k.attendre + 0.3 + i * 0.22, 1.1, E.io), relance = pr(t, k.relance, 0.8, E.io) * (lent ? 1 : 0), q = retour * 0.6 * (t < k.traine + 9 ? 1 : 1);
          const X = lerp(lerp(ox, x, p), ox + (x - ox) * (tel ? 1 : 0.35), tel ? 0 : q), Y = lerp(oy, y, p) - (tel ? q * 18 : 0);
          g.setAttribute('transform', `translate(${n(X)} ${n(Y + Math.sin(t * 2 + i) * 4)}) scale(${n(1 + relance * 0.25 * Math.abs(Math.sin(t * 5)))})`); g.style.opacity = t > a ? (lent || t < k.traine ? 1 : 0.5) : 0;
          if (lent) { const it = $('it'); if (it) { it.setAttribute('transform', `translate(${n(X)} ${n(Y + (tel ? 40 : 46))})`); it.style.opacity = t > k.traine - 0.2 ? 1 : 0; } } }
        $('aig')?.setAttribute('transform', `rotate(${n(360 * pr(t, k.heure, k.manque - k.heure, E.lin))})`);
        for (let i = 0; i < 6; i++) { const g = $('b' + i); if (!g) continue; const a = k.fil + 0.4 + i * 0.5, p = pr(t, a, 0.5, E.bounce), chute = pr(t, k.refaire - 0.9 + i * 0.05, 1, E.in); g.setAttribute('transform', `translate(${n((i % 3 - 1) * chute * 90)} ${n(-(1 - p) * 120 + chute * (i * 18 + 20))}) rotate(${n((i - 2.5) * chute * 30)})`); g.style.opacity = t > a ? 1 - chute * 0.4 : 0; }
      },
    };
  };

  /* 9. Dix, cent, mille : puis trois limites. */
  plans['Mille reporters'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const y = tel ? [196, 270, 370, 480] : [170, 234, 308, 392];
    const n1 = Array.from({ length: 10 }, (_, i) => cx + (i - 4.5) * (tel ? 44 : 78));
    const h = des(27), largeur = tel ? 440 : 820;
    const cent = many(100, (i) => C(cx - largeur / 2 + (i % 50) * (largeur / 49), y[2] - 12 + Math.floor(i / 50) * 26, tel ? 3.5 : 5.5, TQ));
    const mille = many(1000, (i) => C(cx - largeur / 2 + (i % (tel ? 40 : 100)) * (largeur / (tel ? 39 : 99)) + (h() - 0.5) * 2, y[3] - 30 + Math.floor(i / (tel ? 40 : 100)) * (tel ? 5.6 : 9), tel ? 1.8 : 2.6, RO));
    const lim = [['La profondeur', 'un reporter n’embauche personne', TQ, k.profondeur], ['En même temps', 'cinq dehors, pas plus', JA, k.nombre], ['La dépense', 'à 5 $, on rentre tous', RG, k.depense]];
    const lp = (i) => (tel ? [240, 224 + i * 150] : [170 + i * 310, 250]);
    const dess = [
      K(0, -8, 0.62, pod(0, 1, 1, { nu: true })) + G(52, -8, ko(18)),
      many(5, (i) => G(-88 + i * 44, -8, K(0, 0, 0.34, pod(i, 1, 1, { nu: true })))),
      many(5, (i) => G(-56 + i * 28, -8 - (i % 2) * 8, C(0, 0, 18, JA, ct(3)) + C(0, 0, 11, 'none', 'stroke="#c98a16" stroke-width="3"'))),
    ];
    return {
      html: dans(k.limites - 0.3,
          IN(cx, y[0], k.assistants - 1.2, pieuvre(0.38), 'pop')
          + n1.map((x, i) => DRAW(`M${cx} ${y[0] + 34}L${x} ${y[1] - 20}`, TQ, 2.5, k.dix - 0.4, 0.5, 'opacity=".7"') + IN(x, y[1], k.dix - 0.2 + i * 0.04, K(0, 0, tel ? 0.28 : 0.36, pod(i, 1, 1, { nu: true })), 'pop')).join('')
          + `<g data-fx="fade" data-a="${k.cent - 0.2}">${n1.map((x) => L(`M${x} ${y[1] + 18}L${x - 30} ${y[2] - 18}M${x} ${y[1] + 18}L${x + 30} ${y[2] - 18}`, TQ, 1.5, 'opacity=".45"')).join('')}${cent}</g>`
          + `<g data-fx="fade" data-a="${k.mille - 0.2}" data-d=".8">${mille}</g>`)
        + IN(tel ? 390 : 850, tel ? 226 : 150, k.dix, chip('10', TQ, 26), 'stamp', { z: k.limites - 0.3 })
        + IN(tel ? 420 : 880, tel ? 324 : 244, k.cent, chip('100', TQ, 26), 'stamp', { z: k.limites - 0.3 })
        + IN(tel ? 400 : 870, tel ? 426 : 330, k.mille, chip('1 000', RO, 26), 'stamp', { z: k.limites - 0.3 })
        + IN(cx, tel ? 112 : 96, k.total - 0.2, chip(tel ? '1 110 personnes,|pour un article' : '1 110 personnes, pour un article', RG, 26), 'stamp', { z: k.limites - 0.3 })
        + IN(cx, tel ? 112 : 96, k.assistants - 0.6, chip(tel ? 'Et si chacun prenait|dix assistants ?' : 'Et si chacun prenait dix assistants ?', JA, 24), 'drop', { z: k.total - 0.3 })
        + IN(tel ? 380 : 800, tel ? 640 : sol, k.assistants - 0.3, cloche('albert', tel ? 110 : 140), 'rise', { z: k.total - 0.3 })
        /* Trois limites. */
        + IN(cx, tel ? 108 : 104, k.limites - 0.2, chip(tel ? 'Trois limites, aucune|ne remplace les autres' : 'Trois limites, et aucune ne remplace les autres', JA, 24), 'drop')
        + lim.map(([titre, sous, c, a], i) => { const [x, yy] = lp(i), w = tel ? 440 : 292; return IN(x, yy, a - 0.3, tel ? carte(w, 132, c) + T(74, -20, titre, { s: 25 }) + T(74, 16, sous.replace(/(, | n’)/, (m) => (m === ', ' ? ',|' : '|n’')), { s: 19, f: c, max: 270 }) + G(-140, 8, K(0, 0, 0.62, dess[i])) : carte(w, 220, c) + T(0, -66, titre, { s: 26 }) + G(0, 12, dess[i]) + T(0, 78, sous, { s: 19, f: c, max: w - 20 }), 'rise'); }).join('')
        + IN(cx, tel ? 676 : 420, k.facture - 0.5, chip(tel ? 'Ne réduit pas la facture :|les autres partiront plus tard' : 'Ça ne réduit pas la facture : les autres partiront plus tard', VI, 20), 'pop', { z: k.depense - 0.3 }),
    };
  };

  /* 10. Transmettre n'est pas signer. */
  plans['Qui signe ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const guideL = R(-34, -44, 68, 88, '#7c5c9a', `rx="6" ${ct(3)}`) + T(0, -6, 'Guide', { s: 20 }) + T(0, 26, '200 €', { s: 20, f: JA });
    return {
      html: dans(k.accord - 0.4, IN(tel ? 110 : 190, tel ? 330 : 300, k.commander - 0.8, pod(1, tel ? 0.95 : 1.15), 'gauche') + IN(tel ? 360 : 800, tel ? 330 : 300, k.repond - 0.8, pieuvre(tel ? 0.85 : 1.05, { lunettes: true }), 'droite'))
        + IN(cx, tel ? 220 : 180, k.guide - 0.3, guideL, 'drop', { z: k.accord - 0.4 })
        + IN(tel ? 120 : 210, tel ? 220 : 200, k.commander, bulle(tel ? 'J’achète ?' : 'J’achète ce guide, 200 € ?', 'g', 20), 'pop', { z: k.leon - 0.3 })
        + IN(tel ? 360 : 820, tel ? 190 : 170, k.daccord - 1, bulle(tel ? 'Vas-y, Léon|est d’accord' : 'Vas-y, Léon est d’accord', 'd', 21), 'pop', { z: k.transmettre - 0.3 })
        + IN(cx, tel ? 600 : sol + 26, k.leon - 0.5, cloche('leon', tel ? 150 : 160), 'rise', { z: k.accord - 0.4 })
        + IN(tel ? 320 : 500, tel ? 420 : 330, k.leon, bulle(tel ? 'J’ai rien dit,|moi !' : 'Ah bon ? J’ai rien dit, moi !', 'g', 21), 'pop', { z: k.transmettre - 0.3 })
        + IN(cx, tel ? 110 : 100, k.transmettre - 0.2, chip(tel ? 'Transmettre une phrase,|oui' : 'Un agent peut transmettre une phrase', TQ, 23), 'drop', { z: k.accord - 0.4 })
        + IN(cx, tel ? 180 : 430, k.signer - 0.4, chip('Signer à la place : non', RG, 26), 'stamp', { z: k.accord - 0.4 })
        /* Le programme vérifie. */
        + IN(cx, tel ? 112 : 100, k.accord - 0.3, chip(tel ? 'L’accord vient|de la personne' : 'L’accord vient de la personne', VE, 26), 'drop', { z: k.piege - 0.4 })
        + IN(tel ? 110 : 170, tel ? 420 : sol, k.accord, cloche('leon', tel ? 140 : 180, 'La personne'), 'rise', { z: k.piege - 0.4 })
        + IN(tel ? 350 : 480, tel ? 280 : 280, k.achat - 0.2, papier(tel ? 210 : 240, 170) + T(0, -46, 'Achat exact', { s: 22, f: '#5a4a88' }) + T(0, -6, 'Guide, 200 €', { s: 27, f: INK, w: 900 }) + `<g data-fx="stamp" data-a="${k.programme}">${G(0, 46, chip('✓ Léon', '#1c7a4a', 22, { f: '#e2f8ea', tf: '#0f5a34' }))}</g>`, 'pop', { z: k.piege - 0.4 })
        + IN(tel ? 350 : 780, tel ? 480 : 290, k.programme - 0.3, carte(tel ? 220 : 220, 130, TQ) + T(0, -6, '</>', { s: 40, f: TQ }) + T(0, 40, 'le programme vérifie', { s: 19, max: 200 }), 'rise', { z: k.piege - 0.4 })
        /* Le site piégé. */
        + IN(cx, tel ? 112 : 100, k.piege - 0.3, chip('Un site piégé glisse un ordre', RG, 24), 'drop', { z: k.sur - 0.4 })
        + IN(tel ? 120 : 230, tel ? 430 : 330, k.piege, papier(tel ? 190 : 230, 190) + T(0, -62, 'Article', { s: 22, f: INK }) + [0, 1].map((i) => R(-70, -40 + i * 20, 140, 8, '#c9b99a', 'rx="3"')).join('') + `<g data-fx="stamp" data-a="${k.ordre}">${R(-82, 6, 164, 40, RG, `rx="8" ${ct(2.5)}`)}${T(0, 33, '« Achète ! »', { s: 22 })}</g>` + [0].map(() => R(-70, 62, 120, 8, '#c9b99a', 'rx="3"')).join(''), 'rise', { z: k.sur - 0.4 })
        + IN(tel ? 360 : 720, tel ? 430 : 330, k.informe - 0.8, pieuvre(tel ? 0.75 : 1, { lunettes: true }), 'pop', { z: k.sur - 0.4 })
        + IN(cx, tel ? 240 : 190, k.informe - 0.1, chip('Un rapport informe', TQ, 25), 'pop', { z: k.sur - 0.4 })
        + IN(cx, tel ? 590 : 466, k.commande - 0.3, chip('Il ne commande pas', RG, 27), 'stamp', { z: k.sur - 0.4 })
        /* Lire à plusieurs, agir à un seul. */
        + IN(cx, tel ? 130 : 110, k.sur - 0.2, terme('Les reporters lisent', 'un seul agit', VE, tel ? 380 : 440), 'stamp')
        + [0, 1, 2].map((i) => IN(tel ? 90 + i * 150 : 180 + i * 130, tel ? 300 : 300, k.sur + i * 0.2, pod(i, tel ? 0.6 : 0.75, 1, { nu: true }) + G(0, 62, chip('lit', COUL[i], 19)), 'pop')).join('')
        + IN(tel ? 240 : 730, tel ? 500 : 320, k.seul - 0.9, pieuvre(tel ? 0.85 : 1.1) + G(0, tel ? 136 : 160, chip('agit', RO, 24)), 'pop'),
    };
  };

  /* 11. Le prix, puis le conseiller. */
  plans['Le prix d’une rédaction'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const pieces = (x, q, a, c) => many(q, (i) => IN(x + ((i % 3) - 1) * 40 + (Math.floor(i / 3) % 2) * 6, (tel ? 500 : 420) - Math.floor(i / 3) * 24, a + i * 0.05, piece(18), 'drop', { z: k.consignes - 0.3 }));
    const angler = (s = 1) => K(0, 0, s, lueur(0, 0, 120, 100, 'vi') + F('M50 0L100-40 92 0 100 40Z', '#4a3a8a', ct(3.5)) + EL(0, 0, 68, 52, '#6a54b8', ct(4)) + F('M-66 10Q-30 44 24 24L10 14 0 28-12 14-22 30-34 14-46 28-56 10Z', '#1a0f3a', ct(2.5)) + C(-28, -16, 16, CR, ct(3)) + C(-30, -14, 7, INK) + C(-28, -16, 20, 'none', `stroke="${INK}" stroke-width="3"`) + L('M-6-50C0-90-60-96-76-62', INK, 4) + C(-76, -60, 10, JA, ct(2.5)) + lueur(-76, -60, 34, 34, 'ja') + L('M16-22q14-8 24 2', '#b89cff', 4));
    return {
      html: IN(cx, tel ? 108 : 100, k.paie - 0.6, chip('Une rédaction, ça se paie', JA, 26), 'drop', { z: k.consignes - 0.3 })
        + pieces(tel ? 110 : 270, 3, k.paie, TQ) + pieces(tel ? 350 : 660, 24, k.tokens - 1.4, RO)
        + IN(tel ? 110 : 270, tel ? 540 : 462, k.paie, chip('Un agent seul', TQ, 21), 'rise', { z: k.consignes - 0.3 }) + IN(tel ? 350 : 660, tel ? 540 : 462, k.tokens - 1.2, chip('L’équipe', RO, 21), 'rise', { z: k.consignes - 0.3 })
        + IN(cx, tel ? 196 : 180, k.tokens - 0.6, terme('3 à 10 fois', 'plus de tokens, pour le même travail', RG, tel ? 420 : 460), 'stamp', { z: k.consignes - 0.3 })
        /* Chacun relit tout. */
        + [['Lit ses consignes', k.consignes], ['Redécouvre le sujet', k.redecouvre], ['Écrit un rapport à relire', k.relire - 1]].map(([txt, a], i) => IN(tel ? 240 : 180 + i * 300, tel ? 230 + i * 160 : 300, a - 0.2, pod(i, tel ? 0.7 : 0.9, 1, { nu: true }) + G(0, tel ? 66 : 84, chip(txt, COUL[i], 20)), 'pop', { z: k.bureau - 0.4 })).join('')
        + IN(cx, tel ? 130 : 110, k.bureau - 0.3, chip(tel ? 'Un seul bureau,|ou la même page ?' : 'Tout tient sur un seul bureau, ou la même page ?', JA, 24), 'drop', { z: k.jugement - 0.4 })
        + IN(cx, tel ? 370 : 300, k.page - 1.2, pieuvre(1.15, { lunettes: true }), 'pop', { z: k.jugement - 0.4 })
        + IN(cx, tel ? 540 : 444, k.garde - 0.1, chip('Garde une seule personne', VE, 27), 'stamp', { z: k.jugement - 0.4 })
        /* L'advisor. */
        + IN(cx, tel ? 108 : 100, k.jugement - 0.2, chip('Il manque du jugement, parfois ?', JA, 23), 'drop', { z: k.advisor - 0.4 })
        + IN(tel ? 120 : 250, tel ? 400 : 320, k.numero - 0.8, pod(0, tel ? 0.95 : 1.25), 'gauche')
        + IN(tel ? 110 : 250, tel ? 500 : 430, k.rapide - 0.4, chip('Modèle rapide|fait tout le travail', TQ, 20), 'rise', { z: k.confie - 0.4 })
        + IN(tel ? 356 : 730, tel ? 300 : 280, k.fort - 0.6, angler(tel ? 0.95 : 1.25), 'droite')
        + IN(tel ? 360 : 730, tel ? 410 : 420, k.fort, chip('Modèle fort', VI, 21), 'pop', { z: k.confie - 0.4 })
        + DRAW(tel ? 'M140 340Q200 240 270 270' : 'M340 270Q480 180 620 250', JA, 6, k.decisions - 1.2, 0.8)
        + IN(cx, tel ? 210 : 190, k.decisions - 0.8, chip('2 ou 3 décisions difficiles', JA, 21), 'pop', { z: k.advisor - 0.4 })
        + IN(cx, tel ? 130 : 108, k.advisor - 0.3, terme('Advisor', 'un conseiller', VI, tel ? 300 : 320), 'stamp')
        + IN(tel ? 110 : 250, tel ? 500 : 440, k.confie - 0.2, chip(tel ? 'La rédactrice|confie le travail' : 'La rédactrice confie le travail', RO, 20), 'rise')
        + IN(tel ? 358 : 730, tel ? 420 : 430, k.avis - 1.2, chip(tel ? 'Le conseiller,|son avis' : 'Le conseiller donne son avis', VI, 20), 'rise'),
    };
  };

  /* 12. Remonter la piste, balise après balise. */
  plans['Remonter la piste'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const noms = [['Liste', 'le sujet y était ?', k.liste, true], ['Mission', 'claire ?', k.mission, true], ['Accès', 'il a pu entrer ?', k.entrer, false], ['Rapport', 'il le dit ?', k.rapport, null], ['Synthèse', 'gardé ?', k.synthese, null]];
    const pos = (i) => (tel ? [76 + (i % 2) * 36, 196 + i * 94] : [110 + i * 185, 280]);
    const balise = (i) => { const [x, y] = pos(i), [nom, q, a, bon] = noms[i]; return IN(x, y, k.piste - 0.4 + i * 0.15, C(0, 0, 38, U('panneau'), `stroke="${TQ}" stroke-width="4"`) + T(0, 12, String(i + 1), { s: 32, w: 900 }) + (tel ? '' : G(0, 66, chip(nom, TQ, 21))), 'pop', { z: k.douze - 0.3 })
      + IN(tel ? x + 210 : x, tel ? y : y + 108 + (i % 2) * 30, a, tel ? chip(`${nom} : ${q}`, bon === false ? RG : TQ, 20, { l: 290 }) : T(0, 8, q, { s: 20, f: '#dffbff' }), tel ? 'gauche' : 'rise', { z: k.douze - 0.3 })
      + (bon === null ? '' : IN(x + 30, y - 30, bon ? a + 0.5 : k.non, bon ? ok(18) : ko(22), 'stamp', { z: k.douze - 0.3 })); };
    const cable = tel ? `M76 196L112 290L76 384L112 478L76 572` : 'M110 280H850';
    const casier = (i) => { const esp = i === 11, x = tel ? 76 + (i % 4) * 110 : 380 + (i % 4) * 130, y = (tel ? 300 : 210) + Math.floor(i / 4) * (tel ? 86 : 96); return IN(x, y, k.douze - 0.2 + i * 0.05, R(-40, -34, 80, 68, '#0c2144', `rx="10" stroke="${esp ? RG : VE}" stroke-width="3"`) + (esp ? T(0, 12, '?', { s: 34, f: RG, w: 900 }) : K(0, 2, 0.72, fiche(TQ)) + G(26, -22, ok(12))), 'pop', { z: k.deux - 0.4 }); };
    const billet = papier(tel ? 300 : 340, 120) + T(0, -22, 'Achat : guide, 200 €', { s: 22, f: INK }) + L(`M${tel ? -130 : -150} -4H${tel ? 130 : 150}`, '#c9b99a', 3, 'stroke-dasharray="6 6"') + T(0, 34, 'N° unique : A-0427', { s: 24, f: '#5a2a88', w: 900 });
    return {
      html: IN(W / 2, tel ? 108 : 104, k.disparait - 0.4, chip(tel ? 'Une information|disparaît ?' : 'Une information disparaît ?', JA, 26), 'drop', { z: k.piste - 0.6 })
        + IN(W / 2, tel ? 108 : 160, k.piste - 0.5, chip('On remonte la piste, dans l’ordre', TQ, 22), 'pop', { z: k.liste - 0.2 })
        + dans(k.douze - 0.3, DRAW(cable, '#bff4ff', 4, k.piste - 0.5, 1.2, 'opacity=".6"'))
        + [0, 1, 2, 3, 4].map(balise).join('')
        + IN(W / 2, tel ? 112 : 104, k.non - 0.2, chip(tel ? 'Le premier « non » :|à réparer' : 'Le premier « non » : l’endroit à réparer', RG, 25), 'stamp', { z: k.douze - 0.3 })
        + IN(tel ? 380 : 480, tel ? 650 : 530 - 30, k.porte - 0.4, chip('Espagne : la porte', RG, 22), 'stamp', { z: k.douze - 0.3 })
        /* On ne renvoie qu'un reporter. */
        + IN(W / 2, tel ? 112 : 104, k.douze - 0.2, chip(tel ? 'Chaque rapport est rangé,|seul l’Espagnol repart' : 'Chaque rapport est rangé : seul l’Espagnol repart', VE, 24), 'drop', { z: k.deux - 0.4 })
        + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(casier).join('')
        + `<g data-fx="fade" data-a="0" data-z="${k.deux - 0.4}"><g data-id="esp" opacity="0">${pod(0, tel ? 0.7 : 0.9, -1, { nu: true })}</g></g>`
        /* Le numéro unique. */
        + IN(W / 2, tel ? 112 : 100, k.deux - 0.3, chip(tel ? 'Une action faite|deux fois ?' : 'Une action risque d’être faite deux fois ?', JA, 24), 'drop', { z: k.key - 0.4 })
        + IN(tel ? 240 : 270, tel ? 260 : 270, k.numero - 0.9, billet, 'gauche')
        + IN(tel ? 240 : 720, tel ? 450 : 270, k.numero - 0.4, carte(tel ? 300 : 280, 150, TQ) + T(0, -28, 'La caisse', { s: 24 }) + `<g data-fx="fade" data-a="${k.caisse - 2}" data-z="${k.caisse - 0.4}">${T(0, 14, '1re fois : payé', { s: 22, f: VE })}</g>` + `<g data-fx="fade" data-a="${k.caisse - 0.3}">${T(0, 14, 'Déjà passé : refusé', { s: 22, f: '#ff9aa4' })}</g>` + `<g data-fx="stamp" data-a="${k.caisse - 0.2}">${G(0, 50, ko(18))}</g>`, 'droite')
        + IN(W / 2, tel ? 130 : 110, k.key - 0.3, terme('Idempotency key', 'le même numéro ne passe pas deux fois', VI, tel ? 420 : 480), 'stamp'),
      tick(t, $) { const e = $('esp'); if (e) { const p = pr(t, k.seul - 0.2, 1.4, E.io), x0 = tel ? 406 : 770, y0 = tel ? 472 : 402; e.setAttribute('transform', `translate(${n(lerp(x0, tel ? 160 : 180, p))} ${n(lerp(y0, tel ? 600 : 400, p) - Math.sin(p * Math.PI) * 60)})`); e.style.opacity = t > k.seul - 0.2 ? 1 : 0; } },
    };
  };

  /* 13. À toi. */
  plans['À toi'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const parties = ['La boutique', 'Le compte client', 'Les avis'];
    const opts = [['1. Ajouter un coordinateur', k.un], ['2. Partager toute la conversation', k.deux], ['3. Un agent par partie du site', k.trois]];
    const oy = (i) => (tel ? 400 + i * 72 : 300 + i * 66);
    const agent = (i, nom, a) => IN(tel ? 90 + i * 150 : 250 + i * 230, tel ? 400 : 390, a - 0.3, pod(i + 1, tel ? 0.66 : 0.85, 1, { nu: true }) + G(0, 64, chip(nom, COUL[i + 1], 20)), 'pop', { z: k.un - 0.4 });
    return {
      html: IN(cx, tel ? 220 : 200, k.toi - 0.2, chip('À toi !', RO, 46), 'stamp', { z: k.equipe - 0.2 }) + IN(cx, tel ? 420 : 340, k.toi, pieuvre(1.15), 'pop', { z: k.equipe - 0.2 })
        + IN(cx, tel ? 108 : 100, k.equipe - 0.1, chip('Trois parties d’un site', JA, 26), 'drop')
        + parties.map((p, i) => IN(tel ? 90 + i * 150 : 250 + i * 230, tel ? 230 : 220, k.parties + i * 0.4, R(-(tel ? 70 : 96), -46, tel ? 140 : 192, 96, CR, `rx="10" ${ct(3)}`) + R(-(tel ? 70 : 96), -46, tel ? 140 : 192, 24, COUL[i], `rx="8" ${ct(3)}`) + T(0, 18, p.replace('Le compte client', tel ? 'Le compte|client' : 'Le compte client'), { s: 20, f: INK, max: (tel ? 128 : 180) }), 'drop', { z: k.un - 0.4 })).join('')
        + agent(0, 'Planifie', k.planifie) + agent(1, 'Code', k.code) + agent(2, 'Teste', k.teste)
        + IN(cx, tel ? 570 : 500, k.reexpliquer - 0.6, chip('Ils se réexpliquent tout', RG, 23), 'stamp', { z: k.un - 0.4 })
        + `<g data-fx="fade" data-a="${k.reexpliquer - 0.8}" data-z="${k.un - 0.4}">${L(tel ? 'M130 360q30-40 70 0M280 360q30-40 70 0' : 'M320 370q75-70 160 0M550 370q75-70 160 0', CR, 4, 'stroke-dasharray="3 12"')}</g>`
        + IN(cx, tel ? 250 : 190, k.un - 0.4, carte(tel ? 440 : 600, tel ? 110 : 80, TQ) + T(0, tel ? -8 : 9, tel ? 'Un agent par métier : ils se' : 'Un agent planifie, un code, un teste : que changer ?', { s: tel ? 23 : 22, max: tel ? 410 : 570 }) + (tel ? T(0, 26, 'réexpliquent. Que changer ?', { s: 23 }) : ''), 'drop', { z: k.tentant - 0.4 })
        + opts.map(([txt, a], i) => IN(cx, oy(i), a - 0.2, `<g data-id="o${i}">${R(-(tel ? 220 : 280), -28, tel ? 440 : 560, 56, U('panneau'), `rx="28" stroke="${TQ}" stroke-width="3.5"`)}${T(0, 8, txt, { s: tel ? 22 : 24, max: tel ? 400 : 520 })}</g>`, 'gauche', { z: k.tentant - 0.4 })).join('')
        + IN(tel ? 440 : 780, oy(2) - (tel ? 30 : 0), k.reponse, ok(28), 'stamp', { z: k.tentant - 0.4 })
        /* Pourquoi. */
        + IN(cx, tel ? 190 : 176, k.tentant - 0.2, chip('Toute la conversation : tentant', VI, 23), 'drop', { z: k.coordinateur - 0.3 })
        + IN(cx, tel ? 440 : 400, k.tentant, pod(2, tel ? 0.9 : 1.1, 1, { nu: true }), 'pop', { z: k.coordinateur - 0.3 })
        + [0, 1, 2, 3, 4, 5].map((i) => IN(cx + (i % 2 ? 1 : -1) * (100 + (i % 3) * 46), (tel ? 420 : 380) + (Math.floor(i / 2) - 1) * 70, k.encombre - 1.6 + i * 0.2, `<g transform="rotate(${(i - 3) * 9})">${fiche(COUL[i % 5], 1.1)}</g>`, 'drop', { z: k.coordinateur - 0.3 })).join('')
        + IN(cx, tel ? 600 : 496, k.encombre - 0.5, chip('Le bureau encombré', RG, 25), 'stamp', { z: k.coordinateur - 0.3 })
        + IN(cx, tel ? 200 : 180, k.coordinateur - 0.2, chip(tel ? 'Un coordinateur de plus :|un résumé de plus' : 'Un coordinateur de plus, un résumé de plus', RG, 23), 'drop', { z: k.tete - 1.6 })
        + IN(cx, tel ? 360 : 300, k.tete - 2, pieuvre(1.2), 'pop')
        + IN(cx, tel ? 530 : 466, k.tete - 1.4, chip(tel ? 'La boutique tient|dans une seule tête' : 'La boutique tient dans une seule tête', VE, 25), 'stamp'),
      tick(t, $) { for (let i = 0; i < 3; i++) { const g = $('o' + i); if (!g) continue; const bon = t >= k.reponse; g.style.opacity = bon && i < 2 ? 0.4 : 1; g.firstElementChild.setAttribute('fill', bon && i === 2 ? '#0f6a4a' : U('panneau')); } },
    };
  };

  /* 14. Le rapport moins joli, et la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const rapport = papier(tel ? 300 : 340, 230) + R(tel ? -136 : -156, -100, tel ? 272 : 312, 44, RG, `rx="8" ${ct(3)}`) + `<g data-fx="fade" data-a="${k.ligne - 0.3}">${T(0, -71, 'Grèce : site inaccessible', { s: 21, max: tel ? 256 : 296 })}</g>` + [0, 1, 2, 3, 4].map((i) => R(-120, -34 + i * 24, 240 - (i % 3) * 40, 8, '#c9b99a', 'rx="3"')).join('');
    const regles = [['Découpe par contexte', TQ, k.contexte], ['Écris un vrai brief', JA, k.brief], ['Compte ce qui revient', RO, k.compte]];
    return {
      html: IN(cx, tel ? 108 : 100, k.mois - 0.2, chip('Le mois suivant', JA, 26), 'drop', { z: k.regle - 0.3 })
        + IN(tel ? 240 : 250, tel ? 280 : 280, k.mois, rapport, 'rise', { z: k.regle - 0.3 })
        + IN(tel ? 110 : 560, tel ? 640 : sol, k.appelle - 0.4, cloche('leon', tel ? 140 : 180), 'rise', { z: k.regle - 0.3 })
        + IN(tel ? 250 : 660, tel ? 450 : 260, k.appelle, bulle('Allô, la Grèce ?', tel ? 'g' : 'g', 22), 'pop', { z: k.regle - 0.3 })
        + [0, 1, 2].map((i) => `<g data-fx="fade" data-a="0" data-z="${k.regle - 0.3}"><g data-id="m${i}" opacity="0">${K(0, 0, 1.3, meule())}</g></g>`).join('')
        + IN(tel ? 330 : 800, tel ? 560 : 360, k.meule, chip(tel ? 'Rien de bloqué' : 'Aucune meule bloquée', VE, 22), 'stamp', { z: k.regle - 0.3 })
        + IN(cx, tel ? 130 : 110, k.regle - 0.2, chip('La règle', VI, 30), 'drop')
        + regles.map(([txt, c, a], i) => IN(tel ? 240 : 170 + i * 310, tel ? 230 + i * 150 : 280, a - 0.3, carte(tel ? 430 : 290, tel ? 120 : 220, c) + (tel ? G(-150, 0, i === 0 ? K(0, 0, 0.6, pod(0, 1, 1, { nu: true })) : fiche(c, 1)) + T(50, 9, txt, { s: 25, max: 290 }) : T(0, -62, String(i + 1), { s: 40, f: c, w: 900 }) + G(0, 6, i === 0 ? K(0, 0, 0.7, pod(0, 1, 1, { nu: true })) : i === 1 ? fiche(c, 1.1) : G(-20, 0, fiche(c, 0.9)) + G(26, 8, ok(20))) + T(0, 78, txt, { s: 23, max: 270 })), 'rise')).join(''),
      tick(t, $) { for (let i = 0; i < 3; i++) { const g = $('m' + i); if (!g) continue; const a = k.meule - 1 + i * 0.35, p = pr(t, a, 3, E.lin); g.setAttribute('transform', `translate(${n(lerp(tel ? -40 : 120, tel ? 520 : 1000, p))} ${tel ? 500 : 450}) rotate(${n(p * 500)})`); g.style.opacity = t > a ? 1 : 0; } },
    };
  };

  /* 15. Pour aller plus loin : trois grottes à explorer. */
  plans['Pour aller plus loin'] = ({ k, W, H, tel }) => {
    const dest = [['Flotte d’agents sur du code', 'la même page, quand c’est du code', 'flotte-parallele', TQ, k.code], ['Contexte et mémoire', 'le bureau sous les papiers', 'contexte-memoire', JA, k.bureau], ['Télémétrie', 'la piste à remonter, sans y passer la nuit', 'telemetrie', RO, k.piste]];
    const py = (i) => (tel ? 222 + i * 145 : 190 + i * 112), w = tel ? 400 : 600, x = tel ? 262 : 540;
    return {
      html: IN(W / 2, tel ? 108 : 100, 0.3, chip('Pour aller plus loin', JA, 30), 'drop')
        + dest.map(([t1, t2, vers, c, a], i) => IN(x, py(i), Math.min(a - 0.6, k.fini + i * 0.5), `<a href="#/m/${vers}">${carte(w, tel ? 112 : 94, c)}${T(0, -8, t1, { s: tel ? 24 : 28, w: 900, max: w - 30 })}${T(0, 27, t2, { s: 19, f: c, max: w - 24 })}</a>`, 'droite')
          + IN(tel ? 34 : 170, py(i), a - 0.4, K(0, 0, tel ? 0.36 : 0.7, pod(i, 1, 1, { nu: true })), 'pop')).join(''),
    };
  };

  /* Une lame d'eau : le plan qui part s'enfonce, le suivant remonte, des bulles entre les deux. */
  function passage({ p, H, avant, cur }) {
    if (!avant) return;
    const q = E.io(p);
    avant.setAttribute('transform', `translate(0 ${n(-q * (H + 60))})`); cur.setAttribute('transform', `translate(0 ${n((1 - q) * (H + 60))})`);
  }

  FM.films['multi-agents'] = { defs, fond, plans, passage, dur: 0.9 };
})();
