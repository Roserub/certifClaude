/* « Télémétrie et instrumentation », film « le suivi au scope » : la salle des écrans verts de la page, son moniteur de chevet,
   sa cascade d'étapes et son tapis roulant. La tâche d'un agent est un colis qu'on suit, et son suivi s'écrit en phosphore. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#ftl-${id})`;
  const INK = '#06140f', VERT = '#52f2a0', AQ = '#45d6e0', AM = '#ffc45c', RG = '#ff5f7e', VI = '#b59cff', PAP = '#eafff4', GR = '#7fa89a';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ftl-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="ftl-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#03100d', '#0a2a22', '#123f33']) + lg('met', ['#e8fbf3', '#8dbcac', '#3c6a5c'], 1, 1) + lg('flanc', ['#3f6d60', '#142e27'], 1, 0) + lg('ecr', ['#0f3329', '#03110d'])
    + lg('carton', ['#e3b477', '#a97440'], 1, 0) + lg('tube', ['#1d4438', '#b9e4d3', '#4e8270', '#122b24']) + halo('h-ve', VERT, 0.35) + halo('h-aq', AQ, 0.3) + halo('h-rg', RG, 0.5) + halo('h-am', AM, 0.4);

  /* ---------- Les objets de la salle ---------- */
  const lueur = (x, y, rx, ry, c = 've') => EL(x, y, rx, ry, U('h-' + c));
  /* Un tracé lumineux : halo, trait, cœur blanc. */
  const trace = (d, c = VERT, a, dur = 1.2) => (a == null ? L(d, c, 12, 'opacity=".18"') + L(d, c, 4.5) + L(d, '#fff', 1.3, 'opacity=".7"') : DRAW(d, c, 11, a, dur, 'opacity=".22"') + DRAW(d, c, 4.5, a, dur) + DRAW(d, '#fff', 1.3, a, dur, 'opacity=".7"'));
  /* Un écran dans son boîtier de métal, centré. */
  const scope = (w, h, o = {}) => EL(0, h / 2 + 18, w * 0.48, 10, '#010806', 'opacity=".5"') + R(-w / 2 - 11, -h / 2 - 11, w + 22, h + 22, U('met'), `rx="20" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('ecr'), `rx="11" stroke="${o.c || INK}" stroke-width="3"`)
    + many(Math.floor(w / 36), (i) => L(`M${-w / 2 + 36 * (i + 0.6)} ${-h / 2 + 4}V${h / 2 - 4}`, VERT, 1, 'opacity=".11"')) + many(Math.floor(h / 36), (i) => L(`M${-w / 2 + 4} ${-h / 2 + 36 * (i + 0.6)}H${w / 2 - 4}`, VERT, 1, 'opacity=".11"'))
    + (o.vis === false ? '' : [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (w / 2 + 4), b * (h / 2 + 4), 3.5, '#2d554a')).join(''));
  /* Le nom officiel : le mot en grand sur un écran, son sens dessous. */
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 72 + li.length * 26; return scope(l, h, { c }) + lueur(0, -10, l * 0.55, h * 0.7) + T(0, -h / 2 + 49, mot, { s: 44, f: c, w: 900, max: l - 30 }) + T(0, -h / 2 + 84, sous, { s: 21, f: PAP, w: 650, max: l - 24 }); };
  /* Une étiquette. */
  const tag = (txt, c = VERT, s = 21, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 30, h = li.length * s * 1.2 + s * 0.7; return R(-l / 2, -h / 2, l, h, o.fond || '#06201a', `rx="11" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.24, txt, { s, f: o.f || PAP, w: 750, max: l - 18 }); };
  /* Un colis de carton, posé en (0,0). */
  const colis = (w = 80, h = 62, o = {}) => EL(0, 2, w * 0.6, 7, '#010806', 'opacity=".45"') + R(-w / 2, -h, w, h, U('carton'), `rx="6" ${ct(3)}`) + R(-7, -h, 14, h, '#f2d29c', 'opacity=".8"') + R(-w / 2 + 8, -h * 0.58, w * 0.42, h * 0.34, PAP, `rx="3" ${ct(2)}`) + L(`M${-w / 2 + 13} ${-h * 0.46}h${w * 0.26}M${-w / 2 + 13} ${-h * 0.36}h${w * 0.18}`, '#5a7a6e', 2.5)
    + (o.abime ? L(`M${w * 0.12} ${-h}l${w * 0.14} ${h * 0.3}l${-w * 0.1} ${h * 0.14}l${w * 0.18} ${h * 0.24}`, INK, 4) + C(w / 2 - 6, -h + 6, 10, RG, ct(2.5)) + T(w / 2 - 6, -h + 12, '!', { s: 19, f: '#fff', w: 900 }) : '');
  /* Un tapis roulant de x1 à x2, la surface à y. */
  const tapis = (x1, x2, y) => R(x1, y, x2 - x1, 22, U('tube'), `rx="11" ${ct(3)}`) + AMB('dash', 30, 1, L(`M${x1 + 12} ${y + 5}H${x2 - 12}`, '#eafff4', 3, 'stroke-dasharray="4 20"')) + many(Math.floor((x2 - x1) / 70) + 1, (i) => C(x1 + 14 + i * 70, y + 13, 7, U('met'), ct(2.5))) + R(x1 + 30, y + 22, 18, 34, U('flanc'), ct(3)) + R(x2 - 48, y + 22, 18, 34, U('flanc'), ct(3));
  /* Un camion, roues à y = 0, le nez à droite. */
  const camion = (txt = '') => EL(0, 2, 100, 9, '#010806', 'opacity=".5"') + R(-96, -100, 124, 78, U('met'), `rx="9" ${ct(3.5)}`) + F('M32-82h34l28 34v26H32z', U('flanc'), ct(3.5)) + R(42, -72, 26, 24, '#bff6ff', ct(2.5)) + [-66, -8, 66].map((x) => C(x, -16, 17, INK) + C(x, -16, 7, '#b9e4d3')).join('') + (txt ? T(-34, -52, txt, { s: 24, f: INK, w: 900 }) : '');
  /* La cascade de spans : des barres décalées. */
  const barre = (x, y, w, c, a) => IN(x, y, a, R(0, -11, w, 22, c, `rx="6" ${ct(2.5)}`) + R(5, -8, w - 10, 4, '#fff', 'rx="2" opacity=".45"'), 'etire', { d: 0.7 });
  const loupe = (r = 24) => C(0, 0, r, '#bdf6ff', `fill-opacity=".2" stroke="${INK}" stroke-width="9"`) + C(0, 0, r, 'none', `stroke="${PAP}" stroke-width="4"`) + L(`M${r * 0.75} ${r * 0.75}L${r * 1.55} ${r * 1.55}`, INK, 13) + L(`M${r * 0.75} ${r * 0.75}L${r * 1.55} ${r * 1.55}`, AM, 7);
  const cle = (c = AM) => L('M0 0h46M34 0v14M46 0v10', INK, 13) + C(-12, 0, 14, 'none', `stroke="${INK}" stroke-width="13"`) + C(-12, 0, 14, 'none', `stroke="${c}" stroke-width="7"`) + L('M0 0h46M34 0v14M46 0v10', c, 7);
  const cadenas = (c = AM) => L('M-16-4v-12a16 16 0 0 1 32 0v12', PAP, 9) + R(-26, -6, 52, 40, c, `rx="8" ${ct(4)}`) + C(0, 10, 6, INK) + L('M0 12v10', INK, 5);
  const bouclier = (c = VERT) => F('M0-46L40-32V2Q36 34 0 50Q-36 34-40 2V-32Z', U('met'), ct(4)) + F('M0-34L29-24V1Q26 24 0 37Q-26 24-29 1V-24Z', '#11483a', ct(2.5)) + L('M-13 0l9 10 18-21', c, 7);
  /* Une feuille de papier, centrée. */
  const feuille = (w, h, c = INK) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#010806', 'rx="9" opacity=".4"') + R(-w / 2, -h / 2, w, h, PAP, `rx="9" stroke="${c}" stroke-width="3.5"`);
  /* Un personnage debout, son nom sous les pieds. */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, EL(0, 0, h * 0.28, 8, '#010806', 'opacity=".45"') + perso(who, h) + (nom ? G(0, 19, tag(nom, GR, 19)) : ''), 'rise', o);
  /* Une bulle, le bec en (0,0). */
  const dit = (txt, cote = 'g', c = AQ, s = 21) => FM.bulle(txt, c, cote, s);
  /* Un groupe qui paraît à l'heure a et s'en va à l'heure z. */
  const entre = (a, z, html, fx = 'fade') => `<g data-fx="${fx}" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${html}</g>`;

  /* ================= Le mur de la salle ================= */
  function fond({ W, H, tel }) {
    const sol = H - (tel ? 96 : 78), h = des(23);
    const grille = many(Math.ceil(W / 60) + 1, (i) => L(`M${i * 60} 0V${sol}`, '#7fffc0', 1, `opacity="${i % 4 ? '.05' : '.11'}"`)) + many(Math.ceil(sol / 60), (i) => L(`M0 ${i * 60 + 30}H${W}`, '#7fffc0', 1, `opacity="${i % 4 ? '.05' : '.11'}"`));
    const points = many(36, () => C(h() * W, h() * sol * 0.8, 0.8 + h() * 1.5, '#dfffee', `opacity="${(0.15 + h() * 0.45).toFixed(2)}"`));
    const y = sol - 16; let d = `M-240 ${y}`; for (let x = -240; x < W + 480; x += 240) d += `H${x + 90}q9-12 18 0h8l5 7l9-48l10 66l7-25h12q13-20 27 0H${x + 240}`;
    const sols = R(-10, sol, W + 20, H - sol + 10, '#071b14') + R(-10, sol - 2, W + 20, 4, '#2f7a60') + many(15, (i) => L(`M${i * W / 14} ${sol + 2}L${n(W / 2 + (i * W / 14 - W / 2) * 1.7)} ${H + 10}`, '#1d4a3a', 1.5)) + L(`M0 ${sol + 30}H${W}`, '#1d4a3a', 1.5);
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + grille + points + lueur(W * 0.9, H * 0.28, 300, 240) + lueur(W * 0.05, H * 0.7, 280, 240, 'aq')
        + `<g data-id="pouls" opacity=".3">${L(d, VERT, 7, 'opacity=".25"')}${L(d, VERT, 2.5)}</g>` + sols,
      tick(t, $) { $('pouls').setAttribute('transform', `translate(${n(-((t * 46) % 240))} 0)`); },
    };
  }

  const plans = {};

  /* 1. La cliente au téléphone, le moniteur tout vert, puis ce que l'écran ne montrait pas. */
  plans['Tout est vert'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 240, y: 226, w: 420, h: 270 } : { x: 480, y: 228, w: 440, h: 290 };
    const cli = tel ? [92, 660] : [118, 480], alb = tel ? [390, 660] : [846, 480], hp = tel ? 178 : 220;
    const w = m.w / 2 - 20, bat = (x) => `H${x + 20}q7-10 14 0h6l4 7l8-52l9 70l6-25h8q11-18 22 0`;
    const vert = T(0, -m.h / 2 + 40, 'Tableau de bord', { s: 23, f: VERT }) + trace(`M${-w} -20${bat(-w)}${bat(-w + 110)}${bat(-w + 220)}H${w}`, VERT, k.ouvre, 2)
      + entre(k.erreur, null, G(-m.w / 4 + 6, 62, ok(17) + T(0, 50, 'Aucune erreur', { s: 22, f: PAP })), 'pop') + entre(k.quatorze, null, G(m.w / 4 - 6, 62, T(0, 12, '14 s', { s: 52, f: AM, w: 900 }) + T(0, 50, 'la réponse', { s: 22, f: PAP })), 'pop');
    const cache = T(0, -m.h / 2 + 40, 'Ce que l’agent a fait', { s: 23, f: AM })
      + [0, 1, 2].map((i) => IN(-m.w / 3.3 + i * m.w / 3.3, -18, k.trois - 0.9 + i * 0.45, feuille(118, 82, RG) + T(0, -14, 'commande', { s: 19, f: INK }) + T(-8, 24, 'n° ?', { s: 30, f: RG, w: 900 }) + G(46, -38, ko(16)), 'drop')).join('')
      + IN(0, 60, k.trois, tag('3 fois le mauvais numéro', RG, 21), 'pop') + IN(0, 108, k.invente - 0.2, tag('« mardi » : date inventée', AM, 23), 'stamp');
    return {
      html: IN(m.x, m.y, k.appelle - 1.5, scope(m.w, m.h) + entre(0, k.ouvre - 0.2, T(0, -40, 'LIVRAISON', { s: 30, f: GR }) + T(0, 24, 'MARDI', { s: 66, f: VERT, w: 900 }) + entre(k.appelle, null, T(0, 88, 'promise par l’assistant', { s: 21, f: PAP }))) + entre(k.ouvre, k.pourtant - 0.1, vert) + entre(k.pourtant, k.question - 0.2, cache)
          + entre(k.question, null, T(0, -34, 'Qu’a-t-il', { s: 46, f: PAP, w: 900 }) + T(0, 24, 'vraiment fait ?', { s: 46, f: AM, w: 900, max: m.w - 30 }) + G(0, 84, AMB('bob', 5, 2, K(0, 0, 1, loupe(22))))), 'pop', { d: 0.6 })
        + qui(cli[0], cli[1], hp, 0, 'client', 'La cliente')
        + IN(cli[0] + 44, cli[1] - hp + 4, k.promis - 0.2, dit('On est jeudi !', tel ? 'g' : 'g', RG), 'pop', { z: k.ouvre })
        + qui(alb[0], alb[1], hp, k.ouvre - 0.4, 'albert', 'Albert')
        + IN(alb[0] - 30, alb[1] - hp + 6, k.vert - 0.2, dit('Tout est vert !', 'd', VERT), 'pop', { z: k.pourtant }),
    };
  };

  /* 2. Le colis suivi d'étape en étape, la route écrite d'avance, puis le chemin que l'agent choisit. */
  plans['Le suivi de colis'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 240, y: 390, w: 430, h: 480 } : { x: 480, y: 290, w: 880, h: 400 };
    const P = tel ? [[-130, -120], [110, 0], [-90, 140]] : [[-300, 70], [0, -20], [300, 70]];
    const route = `M${P[0]}C${tel ? '-130-20 110-100' : '-180 60-140-20'} ${P[1]}C${tel ? '110 90-90 40' : '140-20 180 70'} ${P[2]}`;
    const etapes = [['Lyon', 'pris en charge', VERT, k.lyon], ['Dijon', 'trié', AQ, k.dijon], ['Paris', 'bloqué', RG, k.paris]];
    const suivi = DRAW(route, '#3f6d60', 10, k.suivi, 2.6) + etapes.map(([v, s, c, a], i) => IN(P[i][0], P[i][1], a, lueur(0, 0, 60, 60, i === 2 ? 'rg' : 've') + C(0, 0, 14, c, ct(3)) + (tel ? G(i === 1 ? -6 : 0, 44, tag(v + ' : ' + s, c, 21)) : G(0, 48, tag(v + ' : ' + s, c, 21))), 'pop')).join('')
      + IN(P[2][0] + (tel ? 104 : 84), P[2][1] - 6, k.paris + 0.4, R(-34, -30, 68, 18, PAP, ct(3)) + L('M-26-30l-6 18M-4-30l-6 18M18-30l-6 18', RG, 9) + L('M-24-12v28M24-12v28', PAP, 6), 'drop');
    const marche = `<g data-id="colis" opacity="0">${colis(74, 56)}</g>`;
    const droit = tel ? 'M-140-110V150' : 'M-330 20H330';
    const classique = T(0, -m.h / 2 + 52, 'Programme classique', { s: 30, f: AQ }) + T(0, -m.h / 2 + 86, 'la route est écrite d’avance', { s: 22, f: PAP })
      + trace(droit, AQ, k.classique, 1.2) + [0, 1, 2, 3].map((i) => (tel ? C(-140, -110 + i * 86, 12, PAP, ct(3)) : C(-330 + i * 220, 20, 12, PAP, ct(3)))).join('')
      + `<g data-id="train">${colis(64, 48)}</g>`
      + IN(tel ? 60 : 0, tel ? 20 : 112, k.retard - 0.8, C(0, 0, 46, PAP, ct(4)) + L('M0 0V-30M0 0h20', INK, 6) + G(0, 70, tag('en retard ?', AM, 22)), 'pop');
    const N = tel ? [[-150, 160], [-80, 40], [40, 90], [-20, -50], [130, -20], [60, -130]] : [[-360, 60], [-220, -40], [-70, 90], [40, -30], [200, 70], [330, -40]];
    const chemin = (o) => 'M' + o.map((i) => N[i]).join('L');
    const libre = T(0, -m.h / 2 + 52, 'Un agent', { s: 30, f: VERT }) + T(0, -m.h / 2 + 86, 'choisit sa route tout seul', { s: 22, f: PAP })
      + N.map(([x, y]) => C(x, y, 11, '#23473c', `stroke="${VERT}" stroke-width="2.5"`)).join('')
      + entre(k.agent + 0.3, k.change, trace(chemin([0, 1, 3, 4, 5]), VERT, k.agent + 0.3, 2.4)) + entre(k.change, null, trace(chemin([0, 2, 1, 3, 2, 4, 5]), AM, k.change, 1.6))
      + [[1, 'outil', k.noter], [2, 'document', k.noter + 0.4], [4, 'pourquoi ?', k.pourquoi]].map(([i, txt, a]) => IN(N[i][0], N[i][1] + 40, a, tag(txt, i === 4 ? AM : AQ, 20), 'pop')).join('')
      + `<g data-id="bot">${EL(0, 6, 30, 7, '#010806', 'opacity=".5"')}${perso('robot', 96)}</g>`;
    const fromage = IN(0, 40, k.fromage - 0.3, lueur(0, -40, 160, 120, 'am') + colis(170, 120) + G(0, -158, F('M-62 20L58-22 66 22-62 46Z', '#ffd257', ct(3.5)) + F('M-62 20L-2-22 58-22Z', '#ffe9a0', ct(3)) + C(-14, 22, 8, '#d99a2a') + C(30, 18, 6, '#d99a2a')), 'drop')
      + IN(0, tel ? 124 : 112, k.parti - 0.3, tag('« Parti » ? Pas assez', RG, 26), 'stamp');
    return {
      html: G(m.x, m.y, scope(m.w, m.h)
        + entre(k.fromage - 0.6, k.suivi - 0.2, fromage)
        + entre(k.suivi, k.classique - 0.2, T(0, -m.h / 2 + 52, 'Le suivi du colis', { s: 30, f: PAP }) + suivi + marche)
        + entre(k.classique, k.agent - 0.2, classique)
        + entre(k.agent, k.trace - 0.5, libre)
        + IN(0, -10, k.trace - 0.4, terme('Trace', 'le suivi complet d’une tâche', AM, tel ? 390 : 520) + trace(tel ? 'M-170 140l60-40 50 30 70-60 60 40 50-30' : 'M-330 150l110-40 100 30 130-50 120 40 150-46', VERT, k.trace, 1), 'stamp')),
      tick(t, $) {
        const c = $('colis'); if (c) { const p = pr(t, k.dijon - 0.9, 0.9, E.io), q = pr(t, k.paris - 0.8, 0.8, E.io); const x = q > 0 ? lerp(P[1][0], P[2][0], q) : lerp(P[0][0], P[1][0], p), y = q > 0 ? lerp(P[1][1], P[2][1], q) : lerp(P[0][1], P[1][1], p); c.setAttribute('transform', `translate(${n(x)} ${n(y - 24 - Math.sin((q > 0 ? q : p) * Math.PI) * 40)})`); c.style.opacity = t > k.lyon ? 1 : 0; }
        const tr = $('train'); if (tr) { const p = pr(t, k.classique + 0.6, Math.max(1.5, k.agent - k.classique - 1.4), E.lin); tr.setAttribute('transform', `translate(${n(tel ? -140 : lerp(-330, 330, p))} ${n(tel ? lerp(-100, 150, p) : 8)})`); }
        const b = $('bot'); if (b) { const change = t >= k.change, o = change ? [0, 2, 1, 3, 2, 4, 5] : [0, 1, 3, 4, 5], a = change ? k.change : k.agent + 0.3, d = change ? 3.6 : 2.6, s = cl((t - a) / d) * (o.length - 1), i = Math.min(o.length - 2, Math.floor(s)), f = s - i; b.setAttribute('transform', `translate(${n(lerp(N[o[i]][0], N[o[i + 1]][0], f))} ${n(lerp(N[o[i]][1], N[o[i + 1]][1], f))})`); }
      },
    };
  };

  /* 3. La cascade : une ligne par étape, puis deux pannes qui ne se réparent pas pareil. */
  plans['Les étapes'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 240, y: 372, w: 430, h: 520 } : { x: 480, y: 290, w: 880, h: 400 };
    const L_ = [['La tâche entière', VERT, 0, 1, k.tache], ['Claude réfléchit', AM, 0.04, 0.3, k.reflechit], ['Un outil', AQ, 0.34, 0.3, k.outil], ['Un document', VI, 0.66, 0.3, k.doc]];
    const xb = tel ? -190 : -160, lb = tel ? 380 : 560, y0 = tel ? -130 : -82, dy = tel ? 98 : 72;
    const lignes = L_.map(([nom, c, d, l, a], i) => { const y = y0 + i * dy; return IN(tel ? xb : -414, tel ? y - 24 : y + 8, a, T(0, 0, nom, { s: 24, f: c, a: 'start' }), 'gauche') + barre(xb + d * lb, tel ? y + 10 : y, l * lb, c, a + 0.2); }).join('');
    const prelude = [0, 1, 2, 3].map((i) => IN(xb, y0 + i * dy, k.quatre + i * 0.15, R(0, -11, lb * (i ? 0.3 : 1), 22, 'none', `rx="6" stroke="${GR}" stroke-width="2.5" stroke-dasharray="8 7"`), 'fade', { z: k.tache - 0.1 + i * 2 })).join('');
    const cas = (x, y, c, titre, sous, dessin, a) => IN(x, y, a, scope(tel ? 380 : 350, tel ? 180 : 250, { c }) + G(0, tel ? -40 : -54, dessin) + T(0, tel ? 36 : 44, titre, { s: 26, f: c, max: 330 }) + T(0, tel ? 72 : 88, sous, { s: 21, f: PAP, max: 330 }), 'rise');
    return {
      html: entre(0, k.repondre - 0.2, G(m.x, m.y, scope(m.w, m.h) + T(0, -m.h / 2 + 46, '1 ligne = 1 span', { s: 32, f: PAP, w: 900 })
          + IN(0, 20, 0, T(0, 0, 'Quatre sortes', { s: 40, f: GR }), 'pop', { z: k.tache - 0.3 }) + prelude + lignes
          + IN(0, m.h / 2 - 28, k.span - 0.2, tag('span : une étape du voyage', AM, 23), 'stamp')))
        + IN(W / 2, tel ? 92 : 86, k.repondre, tag('Deux pannes différentes', VERT, 26), 'pop')
        + cas(tel ? 240 : 254, tel ? 228 : 266, RG, 'L’outil est en panne ?', 'Répare l’outil', L('M-46 24L10-20', INK, 22) + L('M-46 24L10-20', U('met'), 14) + C(24, -30, 24, U('met'), ct(4)) + C(34, -40, 13, '#0a2a22', ct(3)) + G(62, 16, ko(18)), k.panne - 0.4)
        + cas(tel ? 240 : 706, tel ? 430 : 266, AM, 'Claude a mal lu ?', 'Répare ce qu’il lit ou comprend', G(-46, 40, perso('robot', 92)) + G(30, -8, feuille(64, 76) + L('M-20-20h40M-20-2h40M-20 16h26', GR, 5)) + G(72, -26, T(0, 12, '?', { s: 46, f: AM, w: 900 })), k.mallu - 0.6)
        + IN(W / 2, tel ? 585 : 462, k.repar, tag('Pas la même réparation', VERT, 25), 'stamp'),
    };
  };

  /* 4. Deux étiquettes : pourquoi il s'est arrêté, et ce que pesait le colis. */
  plans['Deux étiquettes oubliées'] = ({ k, W, H, tel }) => {
    const etiq = (txt, c) => F('M-86-26H72L96 0 72 26H-86Z', PAP, `stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + C(72, 0, 6, INK) + T(-10, 10, txt, { s: 27, f: INK, w: 900, max: 140 });
    const intro = [[-1, '?', AM], [1, '?', RG]].map(([s, txt, c], i) => IN(W / 2 + s * (tel ? 100 : 190), tel ? 320 : 250, k.oubliees - 1.4 + i * 0.3, AMB('sway', 5, 3, K(0, 0, 1.4, etiq(txt, c)), i * 0.4), 'drop')).join('') + IN(W / 2, tel ? 470 : 390, k.cher - 0.3, tag('Elles coûtent cher', RG, 30), 'stamp');
    const m = tel ? { x: 240, w: 420 } : { x: 480, w: 700 };
    const bande = (y, coupee) => { const w = tel ? 370 : 520, a = -w / 2; return G(0, y, F(coupee ? `M${a}-52H${a + w * 0.72}l-16 24 20 22-18 26 14 32H${a}Z` : `M${a}-52H${-a}V52H${a}Z`, PAP, ct(3.5)) + many(3, (i) => L(`M${a + 24} ${-24 + i * 24}h${(coupee ? [0.62, 0.58, 0.5] : [0.86, 0.82, 0.5])[i] * w}`, '#6c9285', 7))); };
    const coupe = G(m.x, tel ? 320 : 276, IN(0, tel ? -232 : -194, k.premiere - 0.2, tag('1. Pourquoi il s’est arrêté', AM, 27), 'pop')
      + IN(0, tel ? -172 : -138, k.stop - 0.3, T(0, 12, 'stop_reason', { s: 50, f: AM, w: 900 }), 'stamp')
      + IN(0, tel ? -30 : -8, k.premiere, bande(0, true), 'gauche') + IN(0, tel ? 156 : 142, k.coupee + 0.2, bande(0, false), 'gauche')
      + IN(tel ? 110 : 200, tel ? -30 : -8, k.coupee - 0.3, tag('coupée|max_tokens', RG, 22), 'stamp') + IN(tel ? 110 : 200, tel ? 156 : 142, k.finie - 0.4, tag('finie|end_turn', VERT, 22), 'stamp')
      + IN(0, tel ? 270 : 238, k.finie, tag('Sans l’étiquette, elles se ressemblent', GR, 21, { l: tel ? 420 : 470 }), 'rise'));
    const bx = tel ? 152 : 340, by = tel ? 450 : 420;
    const boite = EL(0, 2, 130, 11, '#010806', 'opacity=".5"') + R(-100, -130, 200, 130, U('carton'), `rx="7" ${ct(4)}`) + `<g data-fx="fade" data-a="${k.vide - 0.2}">${F('M-92-130H92L74-104H-74Z', '#3b2614', ct(3))}${F('M-100-130L-150-164-70-150-40-130Z', '#c99457', ct(3))}${F('M100-130L150-164 70-150 40-130Z', '#c99457', ct(3))}${G(0, -190, AMB('bob', 8, 2.4, T(0, 0, 'vide', { s: 40, f: RG, w: 900 })))}</g>` + R(-9, -130, 18, 130, '#f2d29c', 'opacity=".7"') + IN(0, -56, k.succes - 0.3, tag('« succès »', VERT, 27, { fond: '#0d4a33' }), 'stamp');
    const poids = G(m.x, 0, IN(0, tel ? 90 : 92, k.deuxieme - 0.2, tag('2. Le poids du colis', RG, 27), 'pop'))
      + IN(bx, by, k.deuxieme, R(-130, 0, 260, 24, U('met'), `rx="7" ${ct(3.5)}`) + R(-70, 24, 140, 46, U('flanc'), `rx="8" ${ct(3)}`) + R(-44, 33, 88, 28, INK, 'rx="5"') + T(0, 55, '0', { s: 26, f: VERT, w: 900 }) + boite, 'rise')
      + IN(tel ? 394 : 690, tel ? 530 : 488, k.vide + 0.6, perso('robot', tel ? 130 : 170), 'droite')
      + IN(tel ? 370 : 660, tel ? 396 : 310, k.invente - 0.4, dit('« mardi » !', 'd', AM, 26), 'pop')
      + IN(tel ? 240 : 340, tel ? 615 : 128 + 14, k.invente - 0.1, tag(tel ? 'Rien reçu : il a inventé' : 'Rien reçu, il a inventé', AM, 23), 'pop', { z: k.cliente - 0.1 })
      + qui(tel ? 80 : 110, tel ? 672 : 480, tel ? 140 : 190, k.cliente - 0.6, 'client', '')
      + IN(tel ? 280 : 340, tel ? 615 : 142, k.cliente, tag('L’histoire de notre cliente', RG, 23), 'stamp');
    return { html: entre(0, k.premiere - 0.3, intro) + entre(k.premiere - 0.2, k.deuxieme - 0.25, coupe) + entre(k.deuxieme - 0.2, null, poids) };
  };

  /* 5. Des adresses écrites n'importe comment, une étiquette commune, une case renommée, un bureau de tri. */
  plans['La même étiquette pour tous'] = ({ k, W, H, tel }) => {
    const gribouille = [['ADR. : Dijon', AM, -6], ['dest = DIJON', AQ, 5], ['ville? Dijon', VI, -3]];
    const pb = gribouille.map(([txt, c, r], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 190 + i * 170 : 300; return IN(x, y, Math.max(0, k.transporteur - 0.9) + i * 0.35, colis(tel ? 210 : 220, 124) + G(0, -78, `<g transform="rotate(${r})">${tag(txt, c, 24)}</g>`), 'drop'); }).join('')
      + IN(W / 2, tel ? 680 : 420, k.commune - 0.4, tag('Il faut une étiquette commune', VERT, 24), 'stamp');
    const std = G(W / 2, tel ? 140 : 140, IN(0, 0, k.standard - 0.3, terme('OpenTelemetry', 'l’étiquette commune des traces', AM, tel ? 420 : 540), 'stamp'));
    const ax = tel ? [110, 390] : [180, 770], ay = tel ? 350 : 340;
    const chaine = IN(ax[0], ay, k.anthropic - 0.4, scope(160, 130) + G(0, 44, perso('robot', 92)) + G(0, 98, tag('Outils d’Anthropic', AM, 19)), 'rise')
      + IN(tel ? 360 : 770, tel ? 510 : 340, k.lire - 1, scope(tel ? 200 : 240, 150) + [0, 1, 2, 3, 4].map((i) => R(-76 + i * 34, 50 - [46, 70, 38, 92, 64][i], 24, [46, 70, 38, 92, 64][i], i % 2 ? AQ : VERT, 'rx="4"')).join('') + G(0, 108, tag('Ton tableau de bord', AQ, 19)), 'rise')
      + [0, 1, 2].map((i) => IN(0, 0, k.anthropic + i * 0.5, `<g data-id="f${i}">${R(-24, -17, 48, 34, PAP, `rx="6" ${ct(3)}`)}${L('M-14-5h28M-14 6h18', '#2f7a60', 4)}</g>`, 'fade')).join('');
    const trou = tel ? { x: 240, w: 420, y: 320, h: 400 } : { x: 480, w: 700, y: 296, h: 360 };
    const piege = G(trou.x, trou.y, scope(trou.w, trou.h, { c: RG }) + T(0, -trou.h / 2 + 46, 'Un piège : les noms changent', { s: 27, f: RG, max: trou.w - 30 })
      + T(0, -trou.h / 2 + 90, 'cache_creation', { s: 30, f: GR }) + IN(0, -trou.h / 2 + 82, k.renommee - 0.3, L('M-108 0H108', RG, 5), 'etire') + IN(0, -trou.h / 2 + 134, k.renommee, T(0, 0, 'cache_write', { s: 34, f: VERT, w: 900 }), 'drop')
      + IN(0, tel ? 50 : 40, k.zero - 2.2, T(0, 74, '0', { s: 130, f: AM, w: 900 }) + T(0, -36, 'le tableau cherche l’ancien nom', { s: 21, f: PAP }), 'pop')
      + IN(tel ? 120 : 240, tel ? 110 : 110, k.zero - 0.2, tag('aucune erreur|affichée', RG, 21), 'stamp'));
    const tri = (() => { const y = tel ? 390 : 360, x = W / 2; return IN(x, tel ? 96 : 96, k.bureau - 1, tag(tel ? 'Un seul bureau de tri|(le collecteur)' : 'Un seul bureau de tri (le collecteur)', VERT, 25), 'pop')
      + G(x, y, tapis(tel ? -225 : -420, tel ? 225 : 420, 70) + IN(0, -30, k.bureau - 0.6, R(-92, -110, 184, 200, U('met'), `rx="22" ${ct(4)}`) + R(-62, -82, 124, 70, U('ecr'), `rx="9" ${ct(3)}`) + AMB('pulse', 0.06, 1.2, G(0, -46, bouclier(VERT), 'transform="scale(.6)"')) + R(-70, 60, 140, 40, INK, 'rx="8"') + T(0, 36, 'TRI', { s: 30, f: INK, w: 900 }), 'drop'))
      + many(4, (i) => `<g data-id="p${i}" opacity="0">${R(-34, -20, 68, 40, PAP, `rx="6" ${ct(3)}`)}<g class="a">${L('M-20-8l12 8-8 8M0-6l20 12M4 10h16', RG, 4)}</g><g class="b">${L('M-20-7h40M-20 7h28', '#2f7a60', 5)}</g></g>`)
      + IN(x, tel ? 560 : 500, k.propre - 0.4, tag('Les noms remis au propre', AM, 23), 'stamp'); })();
    return {
      html: entre(0, k.standard - 0.5, pb) + entre(k.standard - 0.4, k.piege - 0.1, std + chaine) + entre(k.piege, k.bureau - 1.2, piege) + entre(k.bureau - 1.1, null, tri),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('f' + i); if (g) { const p = (((t - k.anthropic - i * 0.5) / 1.8) % 1 + 1) % 1; g.setAttribute('transform', `translate(${n(lerp(ax[0] + 100, tel ? 330 : 640, p))} ${n(ay + (tel ? E.io(p) * 110 : Math.sin(p * Math.PI) * -30))})`); } }
        for (let i = 0; i < 4; i++) { const g = $('p' + i); if (!g) continue; const p = cl((t - k.bureau + 0.4 - i * 0.55) / 2.4), w = tel ? 200 : 390, x = lerp(W / 2 - w, W / 2 + w - i * (tel ? 42 : 74), p); g.setAttribute('transform', `translate(${n(x)} ${tel ? 438 : 408})`); g.style.opacity = p > 0 ? 1 : 0; g.querySelector('.a').style.opacity = x < W / 2 ? 1 : 0; g.querySelector('.b').style.opacity = x < W / 2 ? 0 : 1; }
      },
    };
  };

  /* 6. Deux guichets : chez toi et chez Anthropic. */
  plans['Deux guichets'] = ({ k, W, H, tel }) => {
    const pos = tel ? [[240, 250], [240, 500]] : [[250, 300], [710, 300]], w = tel ? 420 : 390, h = tel ? 220 : 340;
    const vitre = (c) => scope(w, h, { c }) + R(-w / 2, h / 2 - 34, w, 34, U('met'), ct(3));
    const maison = (x, y) => G(x, y, F('M-34 0V-34L0-62 34-34V0Z', U('met'), ct(3.5)) + R(-10, -24, 20, 24, INK));
    const nuage = (x, y, c = PAP) => G(x, y, F('M-40 0C-60 0-60-28-36-28C-34-54 6-58 16-34C40-46 62-20 46-8C58-6 54 0 40 0Z', c, ct(3.5)));
    const sdk = IN(pos[0][0], pos[0][1], k.ecrit - 0.2, vitre(AQ) + maison(-w / 2 + 52, -h / 2 + 76) + T(30, -h / 2 + 46, 'Chez toi', { s: 24, f: PAP }) + IN(30, -h / 2 + 84, k.sdk, T(0, 0, 'le SDK', { s: 36, f: AQ, w: 900 }), 'stamp')
      + IN(-92, tel ? 24 : 30, k.outils - 0.3, L('M-30 24L12-14', INK, 18) + L('M-30 24L12-14', U('met'), 11) + C(22, -22, 20, U('met'), ct(3.5)) + C(30, -30, 11, '#0a2a22'), 'pop')
      + IN(44, tel ? 24 : 40, k.outils, tag('Voit tes outils', VERT, 23), 'pop'), 'gauche');
    const api = IN(pos[1][0], pos[1][1], k.aucun - 0.4, vitre(AM) + nuage(-w / 2 + 58, -h / 2 + 74) + T(30, -h / 2 + 46, 'Chez Anthropic', { s: 24, f: PAP }) + IN(30, -h / 2 + 84, k.api, T(0, 0, 'l’API', { s: 36, f: AM, w: 900 }), 'stamp')
      + IN(-92, tel ? 24 : 30, k.web - 0.4, C(0, 0, 32, '#bff6ff', ct(3.5)) + L('M-32 0H32M0-32V32M-26-17q26 14 52 0M-26 17q26-14 52 0', '#11483a', 2.5) + G(20, 20, K(0, 0, 0.6, loupe(22))), 'pop')
      + IN(tel ? 44 : 34, tel ? 24 : 40, k.web, tag(tel ? 'Ex. : recherche web' : 'Recherche web', VERT, 22), 'pop')
      + IN(-92, tel ? 24 : 30, k.api + 0.4, [0, 1, 2].map((i) => R(-34, -40 + i * 27, 68, 22, U('met'), `rx="5" ${ct(2.5)}`) + AMB('flick', 0.8, 0.7 + i * 0.3, C(20, -29 + i * 27, 4, VERT))).join(''), 'pop', { z: k.web - 0.5 })
      + `<g data-id="volet" opacity="0">${R(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8, U('flanc'), `rx="10" ${ct(3)}`)}${many(7, (i) => L(`M${-w / 2 + 14} ${-h / 2 + 28 + i * (h - 44) / 7}h${w - 28}`, INK, 4))}${tag('Fermé', RG, 30)}</g>`, 'droite');
    return {
      html: IN(W / 2, tel ? 88 : 88, 0, tag('Qui écrit le suivi ?', VERT, 27), 'pop', { z: k.deux - 0.2 }) + sdk + api
        + IN(W / 2, tel ? 88 : 88, k.deux, tag('Il faut souvent les deux', VERT, 27), 'stamp', { z: k.nuage - 0.2 })
        + IN(W / 2, tel ? 90 : 88, k.nuage - 0.1, nuage(tel ? -170 : -210, 22, '#ffd9a0') + tag(tel ? 'Par Bedrock :|chez toi seulement' : 'Par Bedrock : seul le guichet de chez toi', AM, 24), 'drop')
        + IN(W / 2, tel ? 378 : 300, k.deux + 0.2, C(0, 0, 30, U('met'), ct(4)) + T(0, 14, '+', { s: 42, f: INK, w: 900 }), 'pop', { z: k.nuage - 0.2 })
        + IN(W / 2, tel ? 655 : 508, k.guichets, tag('Aucun ne voit tout', GR, 23), 'rise', { z: k.sdk - 0.2 }),
      tick(t, $) { const v = $('volet'); if (v) { const p = pr(t, k.bedrock + 0.2, 0.7, E.bounce); v.style.opacity = p > 0 ? 1 : 0; v.setAttribute('transform', `translate(0 ${n(-(1 - p) * 60)})`); } },
    };
  };

  /* 7. Le bac, le camion toutes les cinq secondes, et ce qui reste quand on coupe le courant. */
  plans['Le camion qui part à moitié vide'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440, bx = tel ? 140 : 300;
    const bac = R(-100, -74, 200, 74, U('met'), `rx="12" ${ct(4)}`) + R(-90, -64, 180, 14, INK, 'rx="7" opacity=".5"') + T(0, -20, 'le bac', { s: 26, f: INK, w: 900 });
    const span = (i, c) => R(-52, -13, 104, 26, c, `rx="8" ${ct(3)}`) + T(0, 7, 'étape ' + i, { s: 19, f: INK, w: 900 });
    const etapes = many(6, (i) => `<g data-id="e${i}" opacity="0">${span(i + 1, i > 3 ? RG : VERT)}</g>`);
    return {
      html: L(`M0 ${sol + 2}H${W}`, '#2f7a60', 6) + IN(bx, sol, 0, bac, 'rise') + etapes
        + `<g data-id="camion" opacity="0">${camion()}</g>`
        + IN(tel ? 380 : 750, tel ? 200 : 190, k.cinq - 0.9, C(0, 0, 58, U('met'), ct(4)) + C(0, 0, 46, U('ecr'), ct(3)) + G(0, 0, `<g data-id="aig">${L('M0 0V-36', AM, 7)}</g>`) + C(0, 0, 6, AM) + G(0, 88, tag('toutes les 5 s', AM, 21)), 'pop', { z: k.avant - 0.2 })
        + IN(tel ? 100 : 130, tel ? 200 : 190, k.eteint - 0.6, R(-56, -70, 112, 140, U('met'), `rx="18" ${ct(4)}`) + `<g data-id="inter">${R(-22, -46, 44, 92, INK, 'rx="22"')}<g data-id="bout">${C(0, -22, 19, VERT, ct(3))}</g></g>` + G(0, 92, tag('Ton programme', AQ, 20)), 'pop', { z: k.avant - 0.2 })
        + IN(W / 2, tel ? 92 : 88, k.perdues - 0.1, tag('Les dernières étapes : perdues', RG, 27), 'stamp', { z: k.dernieres - 0.2 })
        + IN(W / 2, tel ? 326 : 150, k.erreur - 0.1, tag('et aucune erreur', AM, 25), 'pop', { z: k.dernieres - 0.2 })
        + IN(W / 2, tel ? 92 : 88, k.dernieres, tag(tel ? 'Souvent celles|de la panne' : 'Souvent celles de la panne', RG, 29), 'stamp', { z: k.avant - 0.2 })
        + IN(W / 2, tel ? 92 : 88, k.avant, tag('Avant d’éteindre', VERT, 29), 'pop')
        + IN(tel ? 240 : 270, tel ? 178 : 170, k.ferme - 0.2, tag('1. Fermer la tâche', AQ, 27), 'gauche') + IN(tel ? 240 : 690, tel ? 248 : 170, k.vide - 0.2, tag('2. Vider le bac', AM, 27), 'droite')
        + IN(tel ? 240 : 480, tel ? 330 : 252, k.ordre - 0.3, tag('dans cet ordre', VERT, 23), 'stamp'),
      tick(t, $) {
        const coupe = t >= k.eteint && t < k.avant - 0.2, fin = t >= k.vide;
        for (let i = 0; i < 6; i++) {
          const g = $('e' + i); if (!g) continue;
          /* Les trois premières partent avec le camion ; les autres restent. */
          const a = i < 3 ? 0.4 + (k.bac - 156.7 + 154.2 - k.bac) + k.bac - 2.4 + i * 0.5 : k.restent - 5 + (i - 3) * 0.7;
          const arrive = pr(t, a, 0.7, E.bounce); let x = bx + ((i % 3) - 1) * 14, y = sol - 88 - (i % 3) * 28;
          y = lerp(y - 150, y, arrive);
          if (i < 3) { const p = pr(t, k.camion + 0.4, 1.2, E.in); x += p * (W - bx + 160); if (p > 0) y = sol - 90 - (i % 3) * 14; }
          else { const p = pr(t, k.vide + (i - 3) * 0.18, 0.6, E.io); x = lerp(x, (tel ? 340 : 620) - 34, p); y = lerp(y, sol - 66, p) - Math.sin(p * Math.PI) * 90; if (p >= 1) x += pr(t, k.ordre, 1, E.in) * W; }
          g.setAttribute('transform', `translate(${n(x)} ${n(y)})`); g.style.opacity = arrive > 0 ? (i < 3 ? (t < k.camion + 1.7 ? 1 : 0) : coupe && t > k.perdues ? 0.55 : 1) : 0;
        }
        const c = $('camion'); if (c) { let x, vu = 1; const park = tel ? 340 : 620;
          if (t < k.avant) { const p = pr(t, k.camion - 0.8, 0.9, E.out), q = pr(t, k.camion + 0.4, 1.2, E.in); x = lerp(-120, park, p) + q * W; vu = t > k.camion - 0.8 && q < 1 ? 1 : 0; }
          else { x = lerp(-120, park, pr(t, k.avant + 0.2, 1, E.out)) + pr(t, k.ordre, 1, E.in) * W; }
          c.setAttribute('transform', `translate(${n(x)} ${sol})`); c.style.opacity = vu; }
        const aig = $('aig'); if (aig) aig.setAttribute('transform', `rotate(${n((t * 72) % 360)})`);
        const b = $('bout'); if (b) { b.setAttribute('transform', `translate(0 ${n(pr(t, k.eteint, 0.3) * 44)})`); b.firstChild.setAttribute('fill', t >= k.eteint + 0.15 ? RG : VERT); }
        void fin;
      },
    };
  };

  /* 8. Quatre suivis sans lien, le numéro perdu entre deux camions, puis traceparent recopié. */
  plans['Le colis sans numéro'] = ({ k, W, H, tel }) => {
    const chef = tel ? [240, 220] : [220, 290], petits = tel ? [[80, 420], [240, 420], [400, 420]] : [[640, 160], [640, 300], [640, 440]];
    const bot = (h) => EL(0, 2, h * 0.3, 7, '#010806', 'opacity=".5"') + perso('robot', h);
    const liens = petits.map(([x, y], i) => DRAW(`M${chef[0] + (tel ? 0 : 55)} ${chef[1] + (tel ? 12 : -50)}L${x - (tel ? 0 : 55)} ${y - (tel ? 118 : 48)}`, GR, 3, k.confie + i * 0.3, 0.6, 'opacity=".6"')).join('');
    const suivis = IN(chef[0] + (tel ? -118 : 0), chef[1] + (tel ? -44 : 34), k.quatre, tag('suivi A', AM, 21), 'stamp') + petits.map(([x, y], i) => IN(x, y + (tel ? 24 : 26), k.quatre + 0.25 * (i + 1), tag('suivi ' + 'BCD'[i], [AQ, VI, RG][i], 21), 'stamp')).join('');
    const equipe = liens + IN(chef[0], chef[1], 0, bot(tel ? 120 : 150) + (tel ? '' : G(0, -170, tag('L’agent d’Albert', AM, 20))), 'rise')
      + petits.map(([x, y], i) => IN(x, y, k.confie + i * 0.3, bot(tel ? 98 : 100), 'pop') + `<g data-id="trou${i}">${IN(x + (tel ? 42 : 66), y - (tel ? 88 : 60), k.lequel + i * 0.2, AMB('bob', 4, 1.6, T(0, 12, '?', { s: 40, f: AM, w: 900 }), i * 0.3), 'pop', { z: k.tp })}</g>`).join('') + entre(0, k.tp - 0.2, suivis)
      + IN(tel ? 240 : 300, tel ? 520 : 500, k.vingt - 0.3, tag('1 réponse sur 20 incomplète', RG, 24), 'pop', { z: k.relie - 0.3 })
      + IN(tel ? 240 : 300, tel ? 520 : 500, k.relie - 0.2, tag(tel ? '4 suivis, rien|ne les relie' : '4 suivis, et rien ne les relie', RG, 26), 'stamp', { z: k.perdu - 0.2 });
    const sol = tel ? 420 : 360;
    const perte = IN(W / 2, tel ? 110 : 104, k.perdu, tag('Le numéro s’est perdu en route', RG, 26), 'pop')
      + IN(W / 2, sol - 40, k.camion - 0.6, L('M-150 40h300', '#3f6d60', 8) + [0, 1, 2, 3].map((i) => R(-26 + i * 30 - 20, -6 - (i % 2) * 4, 26, 40, U('met'), `rx="5" ${ct(2.5)}`)).join(''), 'fade')
      + IN(tel ? 100 : 180, sol, k.camion - 1, camion(), 'gauche') + IN(tel ? 380 : 780, sol, k.camion - 0.7, camion(), 'droite')
      + `<g data-id="num" opacity="0">${tag('n° 7', AM, 24)}</g>`
      + IN(tel ? 240 : 480, tel ? 500 : 450, k.file - 0.5, tag(tel ? 'D’un programme à l’autre,|ou dans une file' : 'D’un programme à un autre, ou dans une file', GR, 22), 'rise');
    const q = tel ? [[240, 300], [240, 440], [240, 580]] : [[180, 330], [480, 330], [780, 330]];
    const chaine = IN(W / 2, tel ? 112 : 130, k.tp - 0.2, terme('traceparent', 'le numéro de suivi à recopier', AM, tel ? 410 : 500), 'stamp')
      + trace(`M${q[0]}L${q[2]}`, VERT, k.recopie + 0.6, 2.4)
      + [['L’agent', bot(90)], ['La file', [0, 1, 2].map((i) => R(-48 + i * 34, -60, 28, 56, U('met'), `rx="6" ${ct(3)}`)).join('')], ['Petit agent', bot(90)]].map(([nom, d], i) => IN(q[i][0], q[i][1], k.tp + 0.3 + i * 0.3, scope(tel ? 250 : 190, tel ? 110 : 190, { vis: false }) + (tel ? G(-60, 46, K(0, 0, 0.9, d)) + T(50, -12, nom, { s: 22, f: PAP }) : G(0, 20, d) + T(0, -56, nom, { s: 22, f: PAP }))
        + IN(tel ? 50 : 0, tel ? 24 : 62, k.recopie + i * 0.7, tag('n° 7', AM, 23), 'stamp'), 'pop')).join('')
      + IN(W / 2, tel ? 668 : 478, k.seul - 0.2, tag('Un seul voyage', VERT, 27), 'stamp');
    const jours = [0, 1, 2].map((i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 240 + i * 150 : 300; return IN(x, y, k.jours - 0.6 + i * 0.3, scope(tel ? 380 : 240, tel ? 112 : 200) + T(tel ? -118 : 0, tel ? 8 : -56, 'Jour ' + (i + 1), { s: 28, f: PAP }) + IN(tel ? 60 : 0, tel ? -20 : -4, k.question + i * 0.2, tag('1 question, 1 trace', VERT, 20), 'pop') + IN(tel ? 60 : 0, tel ? 26 : 54, k.nom + i * 0.2, tag('client n° 12', AM, 20), 'stamp'), 'rise'); }).join('')
      + IN(W / 2, tel ? 108 : 112, k.jours - 0.5, tag('Et si ça dure trois jours ?', AQ, 26), 'pop') + IN(W / 2, tel ? 668 : 466, k.nom + 0.3, tag(tel ? 'Le même client|sur tous' : 'Le même identifiant de client sur tous', AM, 22), 'rise');
    return {
      html: entre(0, k.perdu - 0.25, equipe) + entre(k.perdu - 0.2, k.tp - 0.3, perte) + entre(k.tp - 0.2, k.jours - 0.7, chaine) + entre(k.jours - 0.6, null, jours),
      tick(t, $) { const g = $('num'); if (g) { const p = pr(t, k.camion - 0.2, 1.4, E.io), q = pr(t, k.camion + 1.2, 0.8, E.in); g.setAttribute('transform', `translate(${n(lerp(tel ? 100 : 180, W / 2, p))} ${n(sol - 150 + q * 200 + Math.sin(p * Math.PI) * -30)}) rotate(${n(q * 130)})`); g.style.opacity = t > k.camion - 0.6 ? 1 - q : 0; } },
    };
  };

  /* 9. Le tapis : trier au départ jette des pannes, trier à l'arrivée les garde. */
  plans['Garder les bons colis'] = ({ k, W, H, tel }) => {
    const q = 5, pas = tel ? 90 : 150, x0 = tel ? 60 : 180;
    const rang = (y, f) => many(q, (i) => f(i, x0 + i * pas, y));
    const y1 = tel ? 330 : 300;
    const depart = tapis(tel ? 10 : 70, tel ? 470 : 890, y1) + rang(y1, (i, x, y) => IN(x, y, 0.3 + i * 0.2, `<g data-id="a${i}">${colis(tel ? 66 : 84, 62)}</g>`, 'drop'))
      + rang(y1, (i, x, y) => IN(x, y - 104, k.sort - 0.2 + i * 0.08, i === 1 ? ok(22) : ko(22), 'pop', { z: k.probleme - 0.1 }) + IN(x, y - 104, k.perdre - 0.4 + i * 0.1, T(0, 12, '?', { s: 44, f: AM, w: 900 }), 'pop', { z: k.neuf - 0.1 }))
      + IN(W / 2, tel ? 96 : 92, 0, tag('Tout garder ? Trop cher', AM, 27), 'pop', { z: k.dix - 0.5 })
      + IN(W / 2, tel ? 96 : 92, k.dix - 0.4, tag(tel ? '1 suivi sur 10,|tiré au sort au départ' : '1 suivi sur 10, tiré au sort au départ', AQ, 26), 'stamp', { z: k.probleme - 0.1 })
      + IN(W / 2, tel ? 96 : 92, k.probleme, tag(tel ? 'Au départ, on ignore|lequel va se perdre' : 'Au départ, on ignore lequel va se perdre', RG, 26), 'pop', { z: k.neuf - 0.1 });
    const pannes = IN(W / 2, tel ? 96 : 92, k.neuf - 0.1, tag('9 pannes sur 10 jetées', RG, 30), 'stamp')
      + many(10, (i) => { const x = W / 2 + ((i % 5) - 2) * (tel ? 88 : 130), y = (tel ? 250 : 240) + Math.floor(i / 5) * (tel ? 150 : 140); return IN(x, y, k.neuf + i * 0.07, colis(tel ? 64 : 84, 60, { abime: true }) + IN(0, -30, k.neuf + 0.4 + i * 0.07, i === 3 ? C(0, 0, 50, 'none', `stroke="${VERT}" stroke-width="6"`) : K(0, 0, 1.5, L('M-20-20L20 20M20-20L-20 20', RG, 8)), 'stamp'), 'pop'); })
      + IN(W / 2, tel ? 520 : 470, k.neuf + 1, tag('1 seule gardée', VERT, 23), 'rise');
    const ax = tel ? 134 : 330, ay = tel ? 320 : 300, dx = tel ? 356 : 700;
    const arrivee = IN(W / 2, tel ? 96 : 92, k.mieux, tag('Mieux : décider à l’arrivée', VERT, 28), 'stamp')
      + tapis(tel ? 10 : 60, tel ? 250 : 500, ay) + IN(tel ? 70 : 190, ay - 100, k.mieux + 0.4, G(0, 0, loupe(30)), 'pop')
      + IN(dx, tel ? 262 : 240, k.abime - 0.4, scope(tel ? 200 : 300, tel ? 170 : 180, { c: RG }) + T(0, tel ? -50 : -52, 'Abîmé', { s: 27, f: RG }) + IN(0, tel ? 50 : 56, k.abime + 0.2, colis(80, 62, { abime: true }), 'gauche') + IN(0, tel ? 110 : 104, k.tout - 0.2, tag('tout le suivi', RG, 22), 'stamp'), 'droite')
      + IN(dx, tel ? 530 : 442, k.normal - 0.4, scope(tel ? 200 : 300, tel ? 170 : 130, { c: VERT }) + T(0, tel ? -48 : -28, 'Normal', { s: 27, f: VERT }) + IN(0, tel ? 30 : 26, k.quelques - 0.4, tag('quelques-uns', VERT, 22), 'stamp') + (tel ? IN(0, 72, k.quelques, colis(54, 30), 'pop') : ''), 'droite')
      + IN(ax, ay, k.abime - 0.6, colis(90, 66, { abime: true }), 'gauche', { z: k.abime + 0.2 }) + IN(ax, ay, k.normal - 0.6, colis(90, 66), 'gauche', { z: k.quelques })
      + IN(tel ? 130 : 280, tel ? 450 : 440, k.tout + 0.2, tag(tel ? 'On attend la fin|du voyage' : 'On attend la fin du voyage', AQ, 22), 'rise');
    return {
      html: entre(0, k.neuf - 0.15, depart) + entre(k.neuf - 0.1, k.mieux - 0.15, pannes) + entre(k.mieux - 0.1, null, arrivee),
      tick(t, $) { for (let i = 0; i < q; i++) { const g = $('a' + i); if (g && i !== 1) { g.style.opacity = t >= k.sort + 0.4 && t < k.probleme ? 0.3 : 1; } } },
    };
  };

  /* 10. Les jetons empilés : le cache est déjà dedans. */
  plans['Compté deux fois'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 450;
    const blocs = (x, q0, q1, a, u, larg) => many(q1 - q0, (j) => { const i = q0 + j; return IN(x, sol - (i + 1) * u, a + j * 0.06, R(-larg / 2, 0, larg, u - 3, i < 9 || i >= 10 ? AQ : VERT, `rx="4" ${ct(2)}`), 'drop', { d: 0.5 }); });
    const u = tel ? 17 : 14;
    const virg = IN(W / 2, tel ? 96 : 92, k.argent - 0.2, tag('L’argent', AM, 30), 'pop', { z: k.vraie - 0.3 })
      + qui(tel ? 124 : 240, tel ? 600 : 460, tel ? 190 : 250, k.argent, 'virginie', 'Virginie') + qui(tel ? 360 : 720, tel ? 600 : 460, tel ? 180 : 236, k.argent + 0.3, 'albert', 'Albert')
      + IN(tel ? 132 : 330, tel ? 260 : 200, k.vraie - 1.6, feuille(tel ? 190 : 220, 120) + T(0, -16, 'Facture', { s: 24, f: INK }) + T(0, 34, '€', { s: 46, f: '#11483a', w: 900 }), 'rise')
      + IN(tel ? 350 : 640, tel ? 250 : 190, k.vraie - 1.2, scope(tel ? 190 : 220, 140, { c: RG }) + T(0, -34, 'Ton tableau', { s: 21, f: PAP }) + [0, 1, 2].map((i) => R(-60 + i * 44, 48 - [30, 54, 82][i], 30, [30, 54, 82][i], RG, 'rx="4"')).join(''), 'rise')
      + IN(W / 2, tel ? 150 : 110, k.vraie, tag('bien plus que la facture', RG, 24), 'stamp', { z: k.demande - 0.2 });
    const xa = tel ? 90 : 190, xb = tel ? 244 : 480, xc = tel ? 390 : 770, larg = tel ? 110 : 150;
    const compte = IN(W / 2, tel ? 92 : 88, k.demande, tag('Une demande, tokens en entrée', VERT, 24), 'pop', { z: k.ajoute - 0.3 })
      + IN(xa, sol + 30, k.dixmille, tag('Le vrai', VERT, 22), 'pop') + blocs(xa, 0, 10, k.dixmille, u, larg)
      + IN(xa, sol - 10 * u - 30, k.dixmille + 0.5, T(0, 0, '10 000', { s: 32, f: VERT, w: 900 }), 'pop')
      + IN(tel ? 244 : 360, sol - 5 * u, k.neufmille, tag(tel ? '9 000|du cache' : '9 000 relus du cache', AQ, 20), 'gauche', { z: k.api - 0.2 })
      + IN(xb, sol + 30, k.api - 0.2, tag(tel ? 'API' : 'Réponse de l’API', AQ, 22), 'pop') + blocs(xb, 0, 9, k.mille + 1.1, u, larg) + IN(xb, sol - 9 * u - 22, k.mille + 0.1, R(-larg / 2, 0, larg, u - 3, VERT, `rx="4" ${ct(2)}`), 'drop')
      + IN(xb, sol - 10 * u - 66, k.mille, T(0, 0, '1 000', { s: 27, f: VERT, w: 900 }) + T(0, 32, '+ 9 000', { s: 27, f: AQ, w: 900 }), 'pop', { z: k.ajoute - 0.3 })
      + IN(xc, sol + 30, k.trace - 0.3, tag(tel ? 'Albert' : 'Trace lue par Albert', RG, 22), 'pop') + blocs(xc, 0, 10, k.trace, u, larg)
      + IN(xc, sol - 10 * u - 30, k.compris - 0.4, T(0, 0, '10 000', { s: 30, f: PAP, w: 900 }), 'pop', { z: k.total - 0.1 })
      + blocs(xc, 10, 19, k.ajoute, u, larg)
      + IN(xc + (tel ? -14 : 0), sol - 19 * u - 26, k.total - 0.1, T(0, 0, '19 000 !', { s: 40, f: RG, w: 900 }), 'stamp')
      + IN(tel ? 240 : 480, tel ? 134 : 150, k.compris - 0.2, tag(tel ? 'Dans la trace : cache compris' : 'Dans la trace : 10 000, cache compris', AM, 22), 'pop');
    const double = IN(W / 2, tel ? 96 : 92, k.guichets - 0.2, tag(tel ? 'La même demande,|notée deux fois' : 'La même demande, notée par les deux guichets', RG, 26), 'pop', { z: k.source - 0.2 })
      + [0, 1].map((i) => IN(tel ? 130 + i * 220 : 280 + i * 400, tel ? 300 : 290, k.guichets + i * 0.4, scope(tel ? 190 : 260, 170, { c: [AQ, AM][i] }) + T(0, -46, ['SDK', 'API'][i], { s: 32, f: [AQ, AM][i], w: 900 }) + R(-62, -10, 124, 30, VERT, `rx="8" ${ct(3)}`) + T(0, 12, 'demande', { s: 19, f: INK, w: 900 }) + IN(0, 52, k.encore + i * 0.2, T(0, 0, '+ compté', { s: 24, f: RG }), 'pop'), 'rise')).join('')
      + IN(W / 2, tel ? 96 : 92, k.source - 0.1, tag('Une seule source', VERT, 30), 'stamp')
      + IN(tel ? 350 : 680, tel ? 300 : 290, k.source + 0.3, K(0, 0, tel ? 2.4 : 2.8, ko(22)), 'stamp') + IN(W / 2, tel ? 468 : 440, k.niveau - 0.2, tag('un seul niveau', VERT, 30), 'stamp');
    const facture = IN(W / 2, tel ? 110 : 100, k.facture - 0.3, tag(tel ? 'La vraie facture ?|Pas dans les traces' : 'La vraie facture ? Pas dans les traces', RG, 27), 'pop')
      + IN(W / 2, tel ? 370 : 306, k.facturation - 2, lueur(0, 0, 200, 180) + feuille(tel ? 280 : 300, 260) + T(0, -82, 'Facturation', { s: 34, f: INK, w: 900 }) + L('M-100-50H100', '#11483a', 4) + many(3, (i) => L(`M-100 ${-18 + i * 30}h${[130, 100, 150][i]}M60 ${-18 + i * 30}h40`, '#8fb0a4', 8)) + T(0, 104, '€', { s: 54, f: '#11483a', w: 900 }), 'drop')
      + IN(W / 2, tel ? 590 : 480, k.facturation - 0.5, tag('Demande-la à la facturation', VERT, 24), 'stamp');
    return { html: entre(0, k.demande - 0.25, virg) + entre(k.demande - 0.2, k.guichets - 0.4, compte) + entre(k.guichets - 0.3, k.facture - 0.5, double) + entre(k.facture - 0.4, null, facture) };
  };

  /* 11. Le meuble à tiroirs qui grandit jusqu'à s'écrouler. */
  plans['Un tiroir par colis ?'] = ({ k, W, H, tel }) => {
    const cx = tel ? 240 : 600, sol = tel ? 640 : 480, tx = tel ? 240 : 190, ty = tel ? 120 : 200;
    const tiroir = (w, h, c) => R(-w / 2, -h / 2, w, h, c || U('met'), `rx="${Math.min(6, h / 4)}" ${ct(h > 30 ? 3.5 : 1.5)}`) + R(-w * 0.18, -h * 0.1, w * 0.36, Math.max(3, h * 0.16), INK, 'rx="2"');
    const trois = IN(cx, sol, k.meuble - 0.4, R(-135, -296, 270, 296, U('flanc'), `rx="14" ${ct(4)}`), 'rise') + [0, 1, 2].map((i) => IN(cx, sol - 248 + i * 96, k.modele + i * 0.3, tiroir(236, 82) + T(0, -14, 'modèle ' + (i + 1), { s: 22, f: INK, w: 900 }), 'gauche')).join('');
    const petits = IN(cx, sol, k.calcul - 0.4, R(-172, -352, 344, 352, U('flanc'), `rx="14" ${ct(4)}`), 'fade') + many(168, (i) => IN(cx - 154 + (i % 12) * 28, sol - 334 + Math.floor(i / 12) * 24.6, k.calcul - 0.2 + i * 0.008, tiroir(25, 21), 'pop', { d: 0.25 }));
    const sans = `<g data-id="tour">${many(48, (i) => IN(cx + ((i % 4) - 1.5) * (tel ? 104 : 118), sol - 24 - Math.floor(i / 4) * 50, k.commande - 0.4 + i * 0.085, `<g data-id="t${i}">${tiroir(tel ? 100 : 114, 46, i % 5 === 0 ? AM : null)}</g>`, 'pop', { d: 0.3 }))}</g>`;
    const titre = (a, z, txt, c, sous, cs) => IN(tx, ty, a, tag(txt, c, 23) + IN(0, 66, a + 0.3, T(0, 0, sous, { s: 46, f: cs, w: 900 }), 'stamp'), 'pop', { z });
    return {
      html: IN(W / 2, tel ? 96 : 92, 0, tag('Où ranger ces chiffres ?', AQ, 27), 'pop', { z: k.modele - 0.3 })
        + entre(0, k.calcul - 0.4, trois) + entre(k.calcul - 0.4, k.commande - 0.4, petits) + entre(k.commande - 0.4, k.donc - 0.2, sans)
        + titre(k.modele, k.hotel - 0.2, 'Un tiroir par modèle', VERT, '3', VERT)
        + titre(k.hotel - 0.1, k.commande - 0.3, 'Par hôtel, et par modèle', AQ, '400 × 3', AQ)
        + IN(tx, ty + 124, k.total - 0.1, T(0, 0, '= 1 200', { s: 44, f: AM, w: 900 }), 'stamp', { z: k.commande - 0.3 })
        + IN(tel ? W / 2 : 190, tel ? 96 : 200, k.commande - 0.2, tag(tel ? 'Un tiroir par numéro|de commande ?' : 'Un tiroir par|numéro de commande ?', RG, 24), 'pop', { z: k.card - 0.3 })
        + IN(tel ? W / 2 : 190, tel ? 172 : 300, k.sansfin - 0.2, T(0, 0, 'sans fin…', { s: 40, f: RG, w: 900 }), 'stamp', { z: k.card - 0.3 })
        + IN(tel ? W / 2 : 330, tel ? 170 : 160, k.card - 0.3, terme('Cardinalité', 'trop de tiroirs différents', AM, tel ? 400 : 440), 'stamp', { z: k.donc - 0.2 })
        + entre(k.donc - 0.1, null, IN(W / 2, tel ? 92 : 88, k.donc, tag('Chaque chose à sa place', VERT, 27), 'pop')
          + IN(tel ? 240 : 270, tel ? 260 : 290, k.peu - 0.6, scope(tel ? 400 : 370, tel ? 230 : 290, { c: AQ }) + T(0, tel ? -76 : -104, 'Les métriques', { s: 28, f: AQ }) + [0, 1, 2].map((i) => G(0, (tel ? -30 : -46) + i * (tel ? 48 : 58), tiroir(200, tel ? 40 : 48))).join('') + T(0, tel ? 106 : 132, 'peu de tiroirs', { s: 24, f: PAP }), 'gauche')
          + IN(tel ? 240 : 700, tel ? 520 : 290, k.reste - 0.5, scope(tel ? 400 : 370, tel ? 220 : 290, { c: AM }) + T(0, tel ? -70 : -104, 'Le suivi du colis', { s: 28, f: AM }) + G(0, tel ? 46 : 50, colis(150, 100)) + IN(0, tel ? 82 : 100, k.reste, tag('n° de commande', AM, 23), 'stamp'), 'droite')),
      tick(t, $) { for (let i = 0; i < 48; i++) { const g = $('t' + i); if (!g) continue; const p = cl((t - k.ecroule - (47 - i) * 0.006) / 1.1), d = E.in(p), s = i % 2 ? 1 : -1, monte = Math.floor(i / 4) * 50; g.setAttribute('transform', `translate(${n(s * d * (30 + (i % 7) * 18))} ${n(d * monte * 0.96)}) rotate(${n(s * d * (20 + (i % 5) * 22))})`); } },
    };
  };

  /* 12. Le cache à plat, et le diagnostic qui compare les deux demandes. */
  plans['Le cache est tombé'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 240, y: 340, w: 420, h: 420 } : { x: 480, y: 290, w: 820, h: 380 };
    const plat = T(0, -m.h / 2 + 50, 'Un matin', { s: 27, f: GR }) + IN(tel ? 0 : -200, tel ? -90 : -50, k.double - 0.3, T(0, 0, 'Facture', { s: 30, f: PAP }) + T(0, 78, '× 2', { s: 80, f: RG, w: 900 }), 'stamp')
      + G(tel ? 0 : 150, tel ? 90 : 10, T(0, -60, 'Relectures du cache', { s: 25, f: AQ }) + trace(tel ? 'M-180 -10H-110l10-46 14 60 12-14H180' : 'M-210 0H-130l10-60 14 74 12-14H210', AQ, 0.4, 2) + IN(0, 60, k.zero - 0.2, T(0, 0, '0', { s: 60, f: RG, w: 900 }), 'stamp'))
      + IN(0, m.h / 2 - 30, k.pourquoi - 0.1, tag('Mais pourquoi ?', AM, 27), 'pop');
    const px = tel ? [-100, 100] : [-200, 200], py = tel ? -10 : 10;
    const consigne = (x, titre, neuf) => G(x, py, feuille(tel ? 180 : 270, 210) + T(0, -76, titre, { s: 20, f: INK, w: 900 }) + R(tel ? -82 : -115, -58, tel ? 164 : 230, 40, neuf ? '#ffd9df' : '#d5f5e4', 'rx="7"') + many(4, (i) => L(`M${tel ? -70 : -100} ${6 + i * 24}h${(tel ? 140 : 200) - (i % 2) * 40}`, '#8fb0a4', 7)) + (neuf ? IN(0, -30, k.heure - 0.2, T(0, 0, 'l’heure', { s: 24, f: RG, w: 900 }), 'stamp') : T(0, -31, 'consignes', { s: 20, f: '#11483a' })));
    const diag = T(0, -m.h / 2 + 50, 'Demande à l’API', { s: 27, f: AM })
      + IN(0, 0, k.numero - 0.9, consigne(px[0], 'Réponse d’avant', false), 'gauche') + IN(0, 0, k.compare - 0.6, consigne(px[1], 'Maintenant', true), 'droite')
      + `<g data-id="scan" opacity="0">${R(tel ? -200 : -350, -3, tel ? 400 : 700, 6, VERT)}${R(tel ? -200 : -350, -16, tel ? 400 : 700, 32, VERT, 'opacity=".2"')}</g>`
      + IN(0, m.h / 2 - 44, k.diag - 0.2, T(0, 14, 'diagnostics', { s: 48, f: AM, w: 900 }), 'stamp', { z: k.reponse - 0.1 })
      + IN(0, m.h / 2 - 44, k.reponse, tag(tel ? 'Le début des consignes|a changé' : 'Le début de tes consignes a changé', RG, 24), 'pop', { z: k.minute - 0.1 })
      + IN(0, m.h / 2 - 44, k.minute, tag('Chaque minute : tout à relire', RG, 24), 'stamp');
    const expire = T(0, -m.h / 2 + 54, 'Rien n’a changé ?', { s: 34, f: VERT, w: 900 }) + IN(0, -10, k.rien + 0.4, F('M-56-84H56M-48-84C-48-36-8-22-8 0C-8 22-48 36-48 84H48C48 36 8 22 8 0C8-22 48-36 48-84Z', U('met'), ct(4)) + F('M-30 78H30L0 40Z', AM) + AMB('flick', 0.6, 0.9, L('M0-6V42', AM, 5)) + R(-62, -96, 124, 14, U('flanc'), ct(3)) + R(-62, 82, 124, 14, U('flanc'), ct(3)), 'pop') + IN(0, m.h / 2 - 50, k.expire - 0.4, tag('Le cache a simplement expiré', AM, 25), 'stamp');
    return {
      html: G(m.x, m.y, scope(m.w, m.h) + entre(0, k.api - 0.2, plat) + entre(k.api - 0.1, k.rien - 0.2, diag) + entre(k.rien - 0.1, null, expire)),
      tick(t, $) { const s = $('scan'); if (s) { const p = cl((t - k.compare) / 2.4); s.style.opacity = p > 0 && p < 1 ? 1 : 0; s.setAttribute('transform', `translate(0 ${n(py - 100 + Math.abs(((p * 2) % 2) - 1) * 200)})`); } },
    };
  };

  /* 13. Soixante jours ou trente : il faut la page de ce jour-là. */
  plans['La page de ce jour-là'] = ({ k, W, H, tel }) => {
    const page = (txt, jours, c, sous) => feuille(tel ? 190 : 220, 220, c) + T(0, -70, txt, { s: 22, f: INK, w: 900 }) + T(0, 16, jours, { s: 74, f: c === RG ? '#d02c52' : '#11483a', w: 900 }) + T(0, 52, 'jours', { s: 24, f: INK }) + T(0, 90, sous, { s: 19, f: '#3f6d60' });
    const litige = qui(tel ? 100 : 170, tel ? 640 : 480, tel ? 180 : 230, 0, 'client', 'Le client')
      + IN(tel ? 132 : 390, tel ? 270 : 270, k.soixante - 0.6, page('L’assistant', '60', RG, 'ce jour-là ?'), 'rise')
      + IN(tel ? 350 : 680, tel ? 270 : 270, k.trente - 0.8, page('Le règlement', '30', VERT, 'aujourd’hui'), 'rise')
      + IN(tel ? 322 : 780, tel ? 520 : 452, k.disait - 0.2, tag(tel ? 'Et ce jour-là ?' : 'Que disait-il ce jour-là ?', AM, 24), 'stamp');
    const m = tel ? { x: 240, w: 420 } : { x: 480, w: 820 };
    const archive = IN(W / 2, tel ? 94 : 88, k.disait + 1.7, tag('Il faut avoir noté', AQ, 27), 'pop', { z: k.pensees - 0.2 })
      + IN(W / 2, tel ? 300 : 290, k.page - 0.5, scope(tel ? 400 : 520, tel ? 270 : 300, { c: AQ }) + G(tel ? -90 : -130, 10, feuille(140, 170) + T(0, -50, 'Règlement', { s: 21, f: INK, w: 900 }) + many(4, (i) => L(`M-50 ${-18 + i * 24}h${100 - (i % 2) * 24}`, '#8fb0a4', 7))) + IN(tel ? 90 : 110, -34, k.page, tag('la page reçue', AQ, 23), 'pop') + IN(tel ? 90 : 110, 40, k.version, tag('version 3', AM, 28), 'stamp'), 'pop')
      + IN(W / 2, tel ? 520 : 494, k.trancher - 0.7, tag('Sinon, personne ne peut trancher', RG, 23), 'rise', { z: k.pensees - 0.2 });
    const y = tel ? [200, 470] : [290, 290], x = tel ? [240, 240] : [260, 700];
    const preuve = IN(x[0], y[0], k.pensees - 0.2, scope(tel ? 420 : 380, tel ? 230 : 320, { c: VI }) + T(0, tel ? -80 : -120, 'Ses pensées', { s: 30, f: VI }) + G(0, tel ? 4 : 0, F('M-80 20C-110 20-110-22-72-22C-70-60-10-66 6-34C38-56 84-34 70-8C104-10 104 24 72 24Z', '#33566a', ct(3)) + AMB('flick', 0.5, 2, many(3, (i) => L(`M${-56 + i * 10} ${-18 + i * 16}h${90 - i * 20}`, '#8fb0a4', 7)))) + IN(0, tel ? 56 : 70, k.resume - 0.2, T(0, 0, 'un résumé, ou rien', { s: 22, f: PAP }), 'fade') + IN(0, tel ? 90 : 120, k.indice - 0.2, tag('un indice', VI, 26), 'stamp'), 'gauche')
      + IN(x[1], y[1], k.preuve - 0.3, scope(tel ? 420 : 380, tel ? 240 : 320, { c: VERT }) + T(0, tel ? -82 : -118, 'La preuve', { s: 36, f: VERT, w: 900 }) + IN(0, tel ? -20 : -40, k.preuve, tag('ce qu’il a reçu', VERT, 27), 'pop') + IN(0, tel ? 44 : 40, k.fait - 0.5, tag('ce qu’il a fait', VERT, 27), 'pop') + IN(tel ? 150 : 0, tel ? 84 : 112, k.fait, ok(24), 'stamp'), 'droite');
    return { html: entre(0, k.disait + 1.5, litige) + entre(k.disait + 1.6, k.pensees - 0.3, archive) + entre(k.pensees - 0.25, null, preuve) };
  };

  /* 14. Des événements datés, des cases à cocher, jamais un nom dans un journal. */
  plans['Des cases à cocher'] = ({ k, W, H, tel }) => {
    const y = tel ? 300 : 300, x1 = tel ? 120 : 280, x2 = tel ? 360 : 680;
    const evt = IN(W / 2, tel ? 96 : 92, 0, tag('Des choses sans durée', AQ, 27), 'pop', { z: k.evenement - 0.3 })
      + IN(W / 2, tel ? 100 : 100, k.evenement - 0.2, terme('Événement', 'un fait daté, qu’on peut compter', AM, tel ? 400 : 480), 'stamp')
      + trace(`M${tel ? 20 : 80} ${y + 120}H${tel ? 460 : 880}`, VERT, 0.2, 2.5)
      + [[x1, 'un refus', RG, L('M-22-22L22 22M22-22L-22 22', RG, 10), k.refus], [x2, '« réponse inutile »', AM, F('M-26-26h18v34h-18zM-4 8l12 26q14 4 12-14l-3-12h18q10-4 4-14 6-8-3-14 2-10-10-10H-4Z', AM, ct(3)), k.clic]].map(([x, nom, c, d, a]) => IN(x, y, a - 0.2, scope(tel ? 200 : 260, 140, { c }) + G(0, -18, d) + T(0, 52, nom, { s: 22, f: PAP, max: 190 }), 'drop') + IN(x, y + 120, a, C(0, 0, 13, c, ct(3)), 'pop') + IN(x, y + 160, k.evenement + 0.6, tag('date', VERT, 20), 'pop') + IN(x, y + 204, k.numero - 0.2, tag('n° de suivi', VERT, 20), 'pop')).join('');
    const m = tel ? { x: 240, y: 262, w: 420, h: 260 } : { x: 250, y: 290, w: 420, h: 340 };
    const case_ = (yy, txt, coche) => G(-m.w / 2 + 44, yy, R(-16, -16, 32, 32, U('ecr'), `rx="6" stroke="${PAP}" stroke-width="3"`) + (coche ? IN(0, 0, k.montant, L('M-12 0l9 10 18-22', VERT, 8), 'stamp') : '') + T(34, 9, txt, { s: 23, f: PAP, a: 'start', max: m.w - 100 }));
    const libre = tel ? { x: 240, y: 530 } : { x: 710, y: 290 };
    const motif = IN(W / 2, tel ? 88 : 88, k.cases - 0.4, tag('Pour le motif', AQ, 27), 'pop')
      + IN(m.x, m.y, k.cases - 0.2, scope(m.w, m.h, { c: VERT }) + T(0, -m.h / 2 + 40, 'Des cases à cocher', { s: 27, f: VERT }) + case_(tel ? -38 : -62, 'Montant trop haut', true) + case_(tel ? 12 : 0, 'Produit manquant', false) + case_(tel ? 62 : 62, 'Autre motif', false) + IN(tel ? 70 : 0, tel ? 108 : 132, k.compte - 0.2, tag('ça se compte : +1', VERT, 22), 'pop'), 'gauche')
      + IN(libre.x, libre.y, k.libre - 0.3, scope(tel ? 420 : 400, tel ? 240 : 340, { c: RG }) + T(0, tel ? -82 : -126, 'Une phrase libre', { s: 27, f: RG }) + IN(0, tel ? -14 : -20, k.durand - 1.3, feuille(tel ? 380 : 360, 100) + T(0, -10, '« Trop élevé pour', { s: 25, f: INK }) + T(0, 26, 'monsieur Durand »', { s: 25, f: INK }), 'rise')
        + IN(0, tel ? 72 : 78, k.pascompte - 0.3, tag('ça ne se compte pas', RG, 22), 'stamp', { z: k.nom - 0.2 }) + IN(0, tel ? 72 : 78, k.nom - 0.1, tag('un nom de client dans tes journaux', RG, 21), 'stamp'), 'droite')
      + IN(libre.x + 64, libre.y + (tel ? 4 : 2), k.nom, C(0, 0, 46, 'none', `stroke="${RG}" stroke-width="6"`) + AMB('pulse', 0.12, 0.8, C(0, 0, 54, 'none', `stroke="${RG}" stroke-width="3" opacity=".6"`)), 'stamp');
    return { html: entre(0, k.cases - 0.5, evt) + entre(k.cases - 0.45, null, motif) };
  };

  /* 15. Le facteur lit l'étiquette sans ouvrir ; le contenu, au coffre. */
  plans['Sans ouvrir le colis'] = ({ k, W, H, tel }) => {
    const sol = tel ? 650 : 480;
    const leon = qui(tel ? 120 : 250, tel ? 620 : 470, tel ? 200 : 260, 0, 'leon', 'Léon')
      + IN(tel ? 150 : 300, tel ? 400 : 196, k.contenu, dit('Et le contenu ?', 'g', AQ, 25), 'pop')
      + IN(tel ? 350 : 680, tel ? 600 : 440, 0.1, colis(tel ? 170 : 230, tel ? 130 : 170), 'droite')
      + IN(tel ? 350 : 680, tel ? 430 : 220, k.gardez - 0.2, AMB('bob', 6, 2, T(0, 20, '?', { s: 90, f: AM, w: 900 })), 'pop')
      + IN(W / 2, tel ? 100 : 92, k.gardez, tag(tel ? 'Les messages des clients,|vous les gardez ?' : 'Les messages des clients, vous les gardez ?', VERT, 24), 'rise');
    const px = tel ? 240 : 600, py = tel ? 430 : 450;
    const facteur = IN(W / 2, tel ? 88 : 86, k.facteur, tag('Suivre sans ouvrir', VERT, 28), 'pop')
      + qui(tel ? 100 : 190, tel ? 650 : 470, tel ? 190 : 270, k.facteur - 0.1, 'employe', 'Le facteur')
      + IN(px, tel ? 630 : py, k.facteur, colis(tel ? 210 : 280, tel ? 130 : 170), 'droite') + IN(tel ? 140 : 320, tel ? 420 : 300, k.etiquette - 0.5, loupe(34), 'pop')
      + IN(tel ? 320 : 690, tel ? 300 : 246, k.meta - 0.4, scope(tel ? 290 : 380, tel ? 240 : 200, { c: AQ }) + T(0, tel ? -82 : -62, 'les métadonnées', { s: 30, f: AQ, w: 900, max: tel ? 270 : 360 }) + [['la durée', k.duree], ['l’outil', k.duree + 0.7], ['le résultat', k.duree + 1.4]].map(([t_, a], i) => IN(0, (tel ? -30 : -14) + i * (tel ? 50 : 42), a, tag(t_, VERT, 22, { l: 200 }), 'gauche')).join(''), 'pop')
      + IN(tel ? 320 : 690, tel ? 460 : 384, k.suffit - 0.2, tag('suffit presque toujours', AM, 21), 'stamp');
    const cx = tel ? 240 : 480, cy = tel ? 330 : 280;
    const coffre = IN(W / 2, tel ? 88 : 86, k.coffre - 2, tag('S’il te faut vraiment le contenu', AM, 25), 'pop')
      + IN(cx, cy, k.coffre - 1.9, R(-130, -130, 260, 260, U('met'), `rx="24" ${ct(5)}`) + R(-104, -104, 208, 208, U('flanc'), `rx="14" ${ct(4)}`) + AMB('spin', 10, 1, C(0, 0, 50, 'none', `stroke="${PAP}" stroke-width="10"`) + L('M-50 0H50M0-50V50', PAP, 8)) + C(0, 0, 16, AM, ct(3)) + R(-90, 128, 40, 22, INK) + R(50, 128, 40, 22, INK), 'drop')
      + IN(cx, tel ? 512 : 456, k.coffre, tag('un coffre à part', VERT, 24), 'pop')
      + IN(tel ? 110 : 190, tel ? 590 : 220, k.cles - 0.3, K(0, 0, 1.3, cle()) + G(10, 56, tag('peu de clés', AM, 22)), 'gauche')
      + IN(tel ? 360 : 770, tel ? 590 : 220, k.date - 0.6, R(-52, -56, 104, 96, PAP, `rx="10" ${ct(3.5)}`) + R(-52, -56, 104, 28, RG, `rx="8" ${ct(3)}`) + K(0, 8, 1, L('M-18-18L18 18M18-18L-18 18', '#d02c52', 9)) + G(0, 70, tag('date de destruction', RG, 20)), 'droite')
      + IN(tel ? 240 : 770, tel ? 660 : 410, k.cache - 0.2, R(-118, -26, 236, 52, PAP, `rx="9" ${ct(3)}`) + R(-102, -10, 96, 20, INK, 'rx="4"') + R(6, -10, 96, 20, INK, 'rx="4"') + G(0, -48, tag('noms cachés avant envoi', VERT, 20)), 'stamp');
    const dome = tel ? [150, 330] : [280, 320], toi = tel ? [370, 440] : [720, 320];
    const zdr = qui(tel ? 400 : 140, tel ? 690 : 480, tel ? 130 : 200, k.albert - 0.2, 'albert', '', { z: k.zdr })
      + IN(tel ? 360 : 210, tel ? 556 : 280, k.albert + 0.2, dit('On a signé !', 'd', AQ, 23), 'pop', { z: k.zdr })
      + IN(W / 2, tel ? 108 : 104, k.zdr - 0.3, terme('Zero data retention', 'la ZDR : elle engage Anthropic', RG, tel ? 430 : 540), 'stamp')
      + IN(dome[0], dome[1] + 40, k.engage - 0.8, F('M-130 60C-130-140 130-140 130 60Z', VERT, `opacity=".16" stroke="${VERT}" stroke-width="5"`) + R(-56, -40, 112, 100, U('met'), `rx="10" ${ct(4)}`) + many(6, (i) => R(-38 + (i % 2) * 48, -24 + Math.floor(i / 2) * 26, 28, 14, INK, 'rx="3"')) + G(0, 88, tag('Anthropic : couvert', VERT, 22)), 'pop')
      + IN(toi[0] - (tel ? 100 : 0), tel ? 590 : toi[1] + 40, k.outil - 0.4, scope(tel ? 220 : 240, 140, { c: RG }) + trace('M-90 20l30-30 30 20 30-46 30 30 30-14 30 20', AM) + G(0, 98, tag(tel ? 'Ton outil : non' : 'Ton outil de traces : non', RG, 22)), 'rise')
      + IN(tel ? 390 : toi[0] + 130, tel ? 590 : toi[1] - 40, k.outil + 0.2, K(0, 0, 1.5, ko(22)), 'stamp');
    return {
      html: entre(0, k.facteur - 0.15, leon) + entre(k.facteur - 0.1, k.coffre - 2.2, facteur) + entre(k.coffre - 2.1, k.albert - 0.3, coffre) + entre(k.albert - 0.25, null, zdr),
    };
  };

  /* 16. Claude Code : un interrupteur, deux chronos, deux pièges. */
  plans['Et Claude Code ?'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 240, y: 356, w: 420, h: 420 } : { x: 480, y: 290, w: 760, h: 380 };
    const inter = T(0, -m.h / 2 + 56, 'Claude Code', { s: 38, f: AM, w: 900 }) + T(0, -m.h / 2 + 94, 'sait envoyer son suivi', { s: 23, f: PAP })
      + R(-90, -30, 180, 84, INK, `rx="42" stroke="${GR}" stroke-width="4"`) + `<g data-id="rail" opacity="0">${R(-90, -30, 180, 84, '#1e7a55', `rx="42" stroke="${VERT}" stroke-width="4"`)}</g><g data-id="pion">${C(-48, 12, 34, U('met'), ct(4))}</g>`
      + IN(0, 106, k.eteint - 0.3, T(0, 0, 'éteint au départ', { s: 28, f: GR }), 'fade', { z: k.allumer - 0.1 }) + IN(0, 106, k.allumer, T(0, 0, 'à toi de l’allumer', { s: 30, f: VERT, w: 900 }), 'pop')
      + G(tel ? 0 : 270, tel ? 158 : 20, perso('robot', tel ? 90 : 150));
    const l = tel ? 360 : 600, xb = -l / 2;
    const chronos = T(0, -m.h / 2 + 56, 'Ce que le suivi mesure', { s: 28, f: PAP }) + T(xb, -70, 'L’outil travaille', { s: 24, f: AQ, a: 'start' }) + barre(xb, -34, l * 0.22, AQ, k.outil - 0.4)
      + T(xb, 40, 'On attend que l’humain dise oui', { s: 24, f: AM, a: 'start', max: l }) + barre(xb, 76, l, AM, k.attendu - 0.2) + IN(0, m.h / 2 - 46, k.lent - 0.5, tag('Souvent, c’est l’humain qui est lent', AM, 22), 'stamp');
    const silence = T(0, -m.h / 2 + 52, 'Piège 1', { s: 30, f: RG, w: 900 }) + T(0, -m.h / 2 + 88, 'l’envoi tombe en panne…', { s: 23, f: PAP })
      + trace(`M${xb} 0h40l10-44 14 74 12-30H${-l / 2 + 180}`, VERT, k.panne - 1.4, 1) + trace(`M${-l / 2 + 180} 0H${l / 2}`, RG, k.panne - 0.3, 1.6)
      + IN(0, 56, k.rien - 0.2, T(0, 0, '… et il ne dit rien', { s: 26, f: GR }), 'fade')
      + IN(tel ? 130 : 270, -74, k.alerte - 0.3, AMB('flick', 0.6, 0.6, lueur(0, 0, 70, 70, 'rg') + F('M-28 24V-2q0-34 28-34t28 34v26z', RG, ct(3.5)) + R(-38, 24, 76, 14, U('met'), ct(3))), 'pop') + IN(0, m.h / 2 - 46, k.alerte, tag('Mets une alerte sur le silence', RG, 24), 'stamp');
    const refus = T(0, -m.h / 2 + 52, 'Piège 2', { s: 30, f: VI, w: 900 }) + T(0, -m.h / 2 + 88, 'certains refus n’apparaissent pas', { s: 23, f: PAP, max: m.w - 30 })
      + IN(tel ? -100 : -200, tel ? 140 : 140, k.gardien - 1.2, perso('gardien', tel ? 190 : 210), 'rise')
      + IN(tel ? 80 : 110, 20, k.gardien - 0.3, feuille(tel ? 200 : 300, 180) + T(0, -56, 'Demandes', { s: 23, f: INK, w: 900 }) + [0, 1, 2].map((i) => IN(0, -20 + i * 38, k.note - 0.3 + i * 0.3, L(`M${tel ? -80 : -120} 0l8 9 14-18`, '#11813f', 6) + L(`M${tel ? -44 : -80} 0h${tel ? 120 : 200}`, '#8fb0a4', 8), 'fade')).join(''), 'droite')
      + IN(0, m.h / 2 - 34, k.gardien, tag(tel ? 'Ton gardien note tout' : 'Ton propre gardien note chaque demande', VERT, 22), 'stamp');
    return {
      html: G(m.x, m.y, scope(m.w, m.h) + entre(0, k.outil - 0.9, inter) + entre(k.outil - 0.6, k.pieges - 0.5, chronos) + entre(k.pieges - 0.1, k.refus - 0.7, silence) + entre(k.refus - 0.35, null, refus)),
      tick(t, $) { const p = pr(t, k.allumer, 0.5, E.io), a = $('rail'), b = $('pion'); if (a) a.style.opacity = p; if (b) b.setAttribute('transform', `translate(${n(p * 96)} 0)`); },
    };
  };

  /* 17. À toi : quatre agents, un cabinet d'avocats, trois choix. */
  plans['À toi'] = ({ k, W, H, tel }) => {
    const xs = tel ? [75, 185, 295, 405] : [270, 410, 550, 690], ya = tel ? 250 : 258;
    const agents = xs.map((x, i) => IN(x, ya, k.quatre + i * 0.2, EL(0, 2, 34, 7, '#010806', 'opacity=".5"') + perso('robot', tel ? 92 : 104), 'drop') + IN(x + 34, ya - (tel ? 84 : 96), k.qui + i * 0.15, AMB('bob', 3, 1.5, T(0, 10, '?', { s: 34, f: AM, w: 900 }), i * 0.25), 'pop', { z: k.reponse })).join('');
    const opt = [['1. Enregistrer tous les messages', k.un], ['2. Numéro de suivi, motif d’arrêt', k.deux], ['3. Demander à Claude', k.trois]];
    const oy = (i) => (tel ? 400 + i * 66 : 342 + i * 60);
    const choix = opt.map(([txt, a], i) => IN(W / 2, oy(i), a - 0.2, `<g data-id="o${i}">${scope(tel ? 400 : 560, tel ? 46 : 40, { vis: false })}${T(0, 8, txt, { s: 22, f: PAP, max: tel ? 370 : 520 })}</g>` + IN(tel ? 196 : 286, 0, k.reponse + (i === 1 ? 0 : 0.5), i === 1 ? ok(20) : ko(17), 'stamp'), 'droite')).join('');
    return {
      html: IN(W / 2, tel ? 96 : 88, 0, tag('À toi !', AM, 32), 'stamp', { z: k.quatre + 0.3 })
        + IN(W / 2, tel ? 96 : 88, k.quatre + 0.4, tag(tel ? 'Cabinet d’avocats :|réponses incomplètes' : 'Cabinet d’avocats : des réponses incomplètes', AQ, 24), 'pop', { z: k.qui - 0.1 })
        + IN(W / 2, tel ? 96 : 88, k.qui, tag('Quel agent a raté ?', VERT, 30), 'stamp', { z: k.reponse - 0.1 })
        + IN(W / 2, tel ? 96 : 88, k.reponse, tag('C’est la 2', VERT, 32), 'stamp')
        + agents
        + IN(W / 2, tel ? 320 : 292, k.interdit - 0.4, tag(tel ? 'Interdit de garder|le texte des dossiers' : 'Interdit de garder le texte des dossiers', RG, 22), 'stamp', { z: k.un - 0.4 })
        + choix
        + IN(W / 2, tel ? 630 : 506, k.tout, tag('1 : le client l’interdit', RG, 21), 'rise', { z: k.claude - 0.1 })
        + IN(W / 2, tel ? 630 : 506, k.claude, tag(tel ? '3 : il ignore ce qu’il|n’a jamais reçu' : '3 : Claude ignore ce qu’il n’a jamais reçu', RG, 21), 'rise', { z: k.trouves - 0.2 })
        + IN(W / 2, tel ? 630 : 506, k.trouves - 0.1, tag(tel ? 'Le coupable, sans|ouvrir un seul dossier' : 'Le coupable, sans ouvrir un seul dossier', VERT, 22), 'stamp'),
      tick(t, $) { for (let i = 0; i < 3; i++) { const g = $('o' + i); if (g) g.style.opacity = t > k.reponse + 0.3 && i !== 1 ? 0.45 : 1; } },
    };
  };

  /* 18. La cliente rappelle : la troisième étape, la boîte vide. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const pos = tel ? [[120, 250], [120, 360], [120, 470]] : [[230, 300], [480, 300], [730, 300]];
    const etape = (i, a) => IN(pos[i][0], pos[i][1], a, scope(tel ? 190 : 200, tel ? 86 : 170, { c: i === 2 ? RG : VERT }) + (tel ? G(-48, 30, colis(64, 46)) + T(34, -6, 'Étape ' + (i + 1), { s: 22, f: PAP }) + (i < 2 ? G(34, 20, ok(13)) : '') : T(0, -50, 'Étape ' + (i + 1), { s: 24, f: PAP }) + G(0, 30, colis(90, 62)) + (i < 2 ? G(0, 62, ok(18)) : '')), 'pop');
    const suivi = IN(W / 2, tel ? 96 : 92, k.rappelle, tag('La cliente rappelle', AQ, 27), 'pop', { z: k.regle - 0.2 })
      + qui(tel ? 360 : 70, tel ? 640 : 490, tel ? 170 : 150, k.ouvre - 0.6, 'albert', '')
      + trace(`M${pos[0]}L${pos[2]}`, VERT, k.ouvre, 1.6) + etape(0, k.ouvre) + etape(1, k.ouvre + 0.6) + etape(2, k.etape - 0.2)
      + IN(pos[2][0] + (tel ? 210 : 0), pos[2][1] + (tel ? 0 : 118), k.vide - 0.2, tag('boîte vide', RG, 27), 'stamp')
      + IN(tel ? 340 : 360, tel ? 240 : 476, k.reparer - 0.1, tag('quoi réparer', VERT, 24), 'pop') + IN(tel ? 340 : 620, tel ? 310 : 476, k.dire - 0.1, tag('quoi lui dire', VERT, 24), 'pop');
    const regle = [['Un seul numéro', 'pour la tâche entière', AM, k.numero], ['Chaque étape', 'notée', VERT, k.note], ['Les étiquettes', 'plutôt que le contenu', AQ, k.etiquettes]];
    const carte = IN(W / 2, tel ? 96 : 90, k.regle, tag('La règle', AM, 32), 'stamp')
      + regle.map(([a_, b, c, a], i) => IN(tel ? 240 : 180 + i * 300, tel ? 220 + i * 170 : 290, a - 0.4, scope(tel ? 400 : 260, tel ? 132 : 260, { c }) + (tel ? G(-140, 6, K(0, 0, 1, '')) : '') + T(tel ? 44 : 0, tel ? -6 : 56, a_, { s: 28, f: c, w: 900, max: tel ? 280 : 240 }) + T(tel ? 44 : 0, tel ? 32 : 94, b, { s: 21, f: PAP, max: tel ? 280 : 240 })
        + G(tel ? -140 : 0, tel ? 0 : -44, [K(0, 0, 1, tag('n° 7', AM, 28)), [0, 1, 2].map((j) => R(-40 + j * 20, -30 + j * 22, 56, 16, [VERT, AQ, VI][j], `rx="5" ${ct(2.5)}`)).join(''), F('M-46-26H22L46 0 22 26H-46Z', PAP, ct(3.5)) + C(22, 0, 5, INK) + L('M-32-8h38M-32 8h28', '#3f6d60', 5)][i]), 'rise')).join('');
    return { html: entre(0, k.regle - 0.25, suivi) + entre(k.regle - 0.2, null, carte) };
  };

  /* 19. Trois portes pour prolonger. */
  plans['Pour aller plus loin'] = ({ k, W, H, tel }) => {
    const l = [['monitoring', 'Supervision et SLO', 'Des milliers de colis', AQ, k.bord], ['diagnostic', 'Diagnostiquer une panne complexe', 'L’enquête', AM, k.boite], ['conformite', 'Conformité', 'Le coffre', VERT, k.coffre]];
    const dessins = [trace('M-60 20l24-24 22 16 22-40 22 30 30-14', AQ), G(-8, -8, loupe(30)), G(0, -6, cadenas(AM))];
    return {
      html: IN(W / 2, tel ? 100 : 100, 0, tag('Pour aller plus loin', AM, 30), 'pop')
        + l.map(([vers, titre, quoi, c, a], i) => IN(tel ? 240 : 180 + i * 300, tel ? 240 + i * 160 : 300, Math.min(a - 0.3, k.fini + 0.3 + i * 0.5), `<a href="#/m/${vers}">${scope(tel ? 420 : 270, tel ? 130 : 260, { c })}${tel ? G(-140, 0, dessins[i]) + T(60, -6, vers === 'diagnostic' ? 'Diagnostiquer|une panne' : titre, { s: 23, f: c, max: 250 }) + T(60, vers === 'diagnostic' ? 50 : 30, quoi, { s: 20, f: PAP }) : G(0, -56, dessins[i]) + T(0, 30, vers === 'diagnostic' ? 'Diagnostiquer|une panne' : titre, { s: 23, f: c, max: 250 }) + T(0, vers === 'diagnostic' ? 100 : 80, quoi, { s: 20, f: PAP })}</a>`, 'rise')
          + IN(tel ? 240 : 180 + i * 300, tel ? 240 + i * 160 : 300, a, R(tel ? -222 : -147, tel ? -77 : -142, tel ? 444 : 294, tel ? 154 : 284, 'none', `rx="24" stroke="${c}" stroke-width="5"`), 'stamp', { z: a + 2.2 })).join(''),
    };
  };

  /* La transition : le balayage du scope découvre le plan suivant. */
  function passage({ p, W, H, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-20, W + 20, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    avant.setAttribute('transform', `translate(${n(E.io(p) * 60)} 0)`); avant.style.opacity = 1 - cl(p * 1.6);
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }
  const dessus = ({ H }) => ({ html: `<g data-id="pass" opacity="0">${R(-70, 0, 70, H, VERT, 'opacity=".09"')}${R(-14, 0, 14, H, VERT, 'opacity=".3"')}${R(-3, 0, 4, H, PAP)}</g>` });

  FM.films.telemetrie = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
