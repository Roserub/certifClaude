/* « Lancer une flotte d'agents », film « la flotte au dépôt de nuit » : la verrière de fer, l'horloge, les tramways numérotés, le feu de la CI et la file du décor de la leçon.
   Les agents sont des peintres en rouleau ; une voiture ou une pièce chacun ; la porte, c'est le contrat ; à la fin, les rames entrent une par une au feu vert. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#fp-f-${id})`;
  const CY = '#4be0dc', RO = '#ff6fb4', JA = '#ffc540', OR = '#f2683a', VE = '#63f0a0', RG = '#ff4d66', VI = '#b492ff', CR = '#fff2d4';
  const LIV = [CY, RO, JA, OR];
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="fp-f-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="fp-f-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#080b26', '#1e2458', '#57417c']) + lg('dalle', ['#332a4e', '#14101f']) + lg('fer', ['#3c4474', '#8790c4', '#272e56'], 1, 0) + lg('acier', ['#e6e9ff', '#8f95c2', '#474d7a'], 1, 0)
    + lg('l0', ['#45b4b0', '#14707c', '#0b4552']) + lg('l1', ['#cc5c8c', '#8c2c5c', '#5a1a40']) + lg('l2', ['#e0a83c', '#a06c14', '#6c4408']) + lg('l3', ['#d4693c', '#94381c', '#621e10'])
    + lg('glace', ['#3a5a90', '#16244a', '#6a5a40']) + lg('ecran', ['#191d48', '#0a0c24']) + lg('brique', ['#7c3f55', '#43213c']) + lg('phare', ['#fff0c0', '#ffd890'])
    + halo('h-ja', '#ffe9b0', 0.55) + halo('h-vi', '#b069c0', 0.45) + halo('h-ve', VE, 0.7) + halo('h-rg', RG, 0.7) + halo('h-cy', CY, 0.4);

  /* ---------- Le dépôt et ses objets ---------- */
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));
  const barre = (d, e = 8) => L(d, O, e + 5) + L(d, '#6a73a8', e) + L(d, '#aab2e0', Math.max(1.5, e * 0.25));
  function depot(W, H, sol, o = {}) {
    const h = des(o.graine || 31);
    const etoiles = many(Math.round(W / 14), () => C(h() * W, h() * sol * 0.8, 0.7 + h() * 1.4, '#fff', `opacity="${(0.2 + h() * 0.6).toFixed(2)}"`));
    const arcs = many(Math.ceil(W / 300) + 1, (i) => { const x = i * 300 - 60; return L(`M${x} ${sol}V${sol - 150}C${x} ${sol - 320} ${x + 300} ${sol - 320} ${x + 300} ${sol - 150}V${sol}`, '#3c4474', 12, 'opacity=".7"') + L(`M${x + 24} ${sol}V${sol - 148}C${x + 24} ${sol - 292} ${x + 276} ${sol - 292} ${x + 276} ${sol - 148}V${sol}`, '#5a63a0', 4, 'opacity=".5"') + L(`M${x + 150} ${sol - 278}V${sol - 250}M${x + 60} ${sol - 236}l24 22M${x + 240} ${sol - 236}l-24 22`, '#5a63a0', 4, 'opacity=".5"'); });
    const voies = R(-10, sol, W + 20, H - sol + 10, U('dalle')) + L(`M0 ${sol}H${W}`, '#8b83c0', 3) + [sol + 26, sol + 62].filter((y) => y < H).map((y) => many(Math.ceil(W / 46) + 1, (i) => L(`M${i * 46} ${y - 7}v14`, '#3a2434', 7)) + L(`M-10 ${y}H${W + 10}`, O, 7) + L(`M-10 ${y}H${W + 10}`, '#cdd3f6', 3.5)).join('');
    return R(-10, -10, W + 20, H + 20, U('ciel')) + etoiles + lueur(W * 0.5, sol, W * 0.7, 150, 'vi') + (o.arcs === false ? '' : arcs) + voies;
  }
  function horloge(r = 34) { return lueur(0, 0, r * 2.4, r * 2.4, 'ja') + L(`M0 ${-r - 60}V${-r}`, '#8790c4', 6) + C(0, 0, r, U('acier'), ct(4)) + C(0, 0, r * 0.8, '#fff4d6', ct(2)) + many(12, (i) => { const a = (i * Math.PI) / 6; return L(`M${n(Math.cos(a) * r * 0.62)} ${n(Math.sin(a) * r * 0.62)}L${n(Math.cos(a) * r * 0.72)} ${n(Math.sin(a) * r * 0.72)}`, O, i % 3 ? 2 : 3.5); }) + `<g data-id="aig-h">${L(`M0 0V${-r * 0.42}`, O, 5)}</g><g data-id="aig-m">${L(`M0 0V${-r * 0.64}`, O, 3.5)}</g>` + C(0, 0, 4, '#c2463a'); }
  /* Un tramway vu de face, le bas des roues en (0,0), 190 de haut. c : 0 à 3 ; num : sa girouette. */
  function tramF(c, num = '', o = {}) {
    const d = 'M-46 -18V-150C-46-176-28-186 0-186S46-176 46-150V-18Q46-10 36-10H-36Q-46-10-46-18Z';
    return EL(0, 0, 58, 8, '#02030a', 'opacity=".6"') + L('M-10-186L8-204L-6-220M-22-221H22', O, 6) + L('M-10-186L8-204L-6-220M-22-221H22', '#c4caf0', 2.5) + C(-26, -8, 9, '#2a2440', ct(2.5)) + C(26, -8, 9, '#2a2440', ct(2.5))
      + F(d, o.gris ? '#6a6488' : U('l' + c), ct(3.5)) + R(-26, -176, 52, 30, '#0d0a18', `rx="6" ${ct(2.5)}`) + (num ? T(0, -154, num, { s: 22, f: '#ffd98a', max: 46 }) : '')
      + F('M-37-82V-130Q-37-141-24-141H24Q37-141 37-130V-82Z', U('glace'), ct(3)) + L('M0-141V-82', O, 3) + F('M-33-128q0-10 12-10h8l-22 44z', '#fff', 'opacity=".18"')
      + R(-46, -76, 92, 18, CR, ct(2.5)) + [-28, 28].map((x) => lueur(x, -36, 26, 26, 'ja') + C(x, -36, 10, '#fffbe4', ct(2.5))).join('') + R(-40, -22, 80, 9, U('acier'), `rx="3" ${ct(2)}`) + L('M-12-46H12M-12-38H12', O, 3);
  }
  /* Une voiture vue de côté, le bas des roues en (0,0), centrée. */
  function voiture(w, h, c, o = {}) {
    const q = o.fen ?? Math.max(1, Math.floor((w - 30) / 46)), pas = (w - 24) / q, y = -h - 16;
    return EL(0, 0, w * 0.52, 8, '#02030a', 'opacity=".55"') + [-w / 2 + 30, w / 2 - 30].map((x) => C(x, -11, 11, '#2a2440', ct(2.5)) + C(x, -11, 4, '#8f95c2')).join('')
      + R(-w / 2, y, w, h, o.fill || U('l' + c), `rx="18" ${ct(3.5)}`) + R(-w / 2 + 10, y - 8, w - 20, 10, U('acier'), `rx="4" ${ct(2.5)}`)
      + many(q, (i) => R(-w / 2 + 12 + i * pas + 4, y + 14, pas - 8, h * 0.42, o.allume ? U('phare') : U('glace'), `rx="7" ${ct(2.5)}`)) + R(-w / 2, y + h * 0.66, w, h * 0.12, CR, ct(2)) + (o.num ? T(0, y + h * 0.93, o.num, { s: Math.max(21, Math.min(23, h * 0.2)), f: '#fff', max: w - 20 }) : '');
  }
  /* Le feu de la CI sur son mât, le pied en (0,0). */
  const feu = (c, o = {}) => R(-6, -86, 12, 86, U('acier'), ct(2)) + R(-20, -162, 40, 80, '#14102a', `rx="18" stroke="#aab0dc" stroke-width="3.5"`) + C(0, -141, 12, c === 'r' ? RG : '#4a1826') + C(0, -105, 12, c === 'v' ? VE : '#173a2c') + (c ? lueur(0, c === 'r' ? -141 : -105, 40, 40, c === 'r' ? 'rg' : 've') : '') + (o.sans ? '' : T(0, -172, 'CI', { s: 19, f: '#dfe3ff' }));
  /* Un rouleau de peinture, le manche vers le bas, (0,0) dans la main. */
  const rouleau = (c, s = 1) => K(0, 0, s, L('M0 0L10-34L-14-46V-60', O, 8) + L('M0 0L10-34L-14-46V-60', '#c4caf0', 4) + R(-36, -74, 44, 22, c, `rx="8" ${ct(3)}`) + L('M-30-68h30', '#fff', 3, 'opacity=".5"'));
  /* Un agent-peintre : les pieds en (0,0). */
  const peintre = (h, c, o = {}) => perso('robot', h) + G(h * 0.24, -h * 0.34, AMB('sway', o.fixe ? 2 : 9, 1.1 + (o.ph || 0), rouleau(c, h / 170), o.ph || 0));
  const pot = (c, s = 1) => K(0, 0, s, EL(0, 0, 26, 6, '#02030a', 'opacity=".5"') + L('M-22-38a22 22 0 0 1 44 0', '#c4caf0', 3) + F('M-22-38H22L18 0H-18Z', U('acier'), ct(3)) + EL(0, -38, 22, 6, c, ct(2.5)) + F('M-14-36v14q4 6 7 0v-10z', c));
  /* La girouette des tramways : le mot officiel en lettres d'ambre. */
  const giro = (mot, sous, w = 420) => { const l = String(sous).split('|'), h = sous ? 66 + l.length * 25 : 66; return R(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, U('acier'), `rx="18" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, '#0d0a18', `rx="11" ${ct(3)}`) + T(0, -h / 2 + 46, mot, { s: 40, f: '#ffd98a', max: w - 30 }) + T(0, -h / 2 + 77, sous, { s: 20, w: 600, f: '#dfe3ff', max: w - 24 }); };
  /* Une fiche de papier, centrée. */
  const papier = (w, h) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#02030a', 'rx="8" opacity=".4"') + R(-w / 2, -h / 2, w, h, '#fff6e6', `rx="8" ${ct(3.5)}`) + R(-26, -h / 2 - 10, 52, 20, U('acier'), `rx="5" ${ct(2.5)}`);
  const cadre = (w, h, c, o = {}) => R(-w / 2, -h / 2, w, h, U('ecran'), `rx="16" stroke="${c}" stroke-width="${o.e || 4}"`);
  /* La pancarte : un chip posé sur un fond plein. */
  const pan = (txt, c, s = 22) => chip(txt, c, s, { fond: '#140f30' });
  /* Une porte, le seuil en (0,0). */
  const porte = (h, c = '#c98a52') => R(-22, -h, 44, h, c, `rx="3" ${ct(3.5)}`) + R(-14, -h + 10, 28, h * 0.32, 'none', `stroke="${O}" stroke-width="2"`) + R(-14, -h * 0.46, 28, h * 0.32, 'none', `stroke="${O}" stroke-width="2"`) + C(12, -h * 0.5, 4, JA, ct(2));
  /* Un billet de changement (pull request). */
  const billet = (c = CR) => R(-20, -13, 40, 26, c, `rx="4" ${ct(2.5)}`) + L('M-12-4H12M-12 4H4', O, 2.5);
  /* Une maison en coupe : le sol en (0,0) au milieu. cols : couleurs des pièces. */
  function maison(w, h, cols, o = {}) {
    const q = cols.length, l = w / q;
    return EL(0, 2, w * 0.56, 9, '#02030a', 'opacity=".5"') + F(`M${-w / 2 - 22} ${-h}L0 ${-h - (o.toit ?? 62)}L${w / 2 + 22} ${-h}Z`, '#4b5488', ct(4)) + R(-w / 2 - 10, -h - 2, w + 20, h + 2, U('brique'), ct(4))
      + cols.map((c, i) => R(-w / 2 + i * l + 4, -h + 8, l - 8, h - 14, c || '#d9cbe0', `rx="3" ${ct(2.5)}`)).join('');
  }

  /* Le décor : chaque scène porte le sien (le passage cache l'ancienne), l'horloge reste par-dessus. */
  const decor = (W, H, tel) => depot(W, H, tel ? 590 : 440);

  const plans = {};

  /* 1. Soixante voitures à repeindre, vingt agents, une file qui bouche au feu. */
  plans['Neuf sur quarante et une'] = ({ k, W, H, tel }) => {
    const cols = tel ? 6 : 10, rows = 60 / cols, cw = tel ? 70 : 66, rh = tel ? 36 : 42, ox = (W - cols * cw) / 2 + cw / 2, oy = tel ? 190 : 140;
    const pos = (i) => [ox + (i % cols) * cw, oy + Math.floor(i / cols) * rh];
    const mini = (i) => { const [x, y] = pos(i); return G(x, y, R(-cw / 2 + 5, -rh + 12, cw - 10, rh - 16, U('l' + (i % 4)), `rx="7" ${ct(2)}`) + C(-cw / 2 + 16, -3, 4, '#c4caf0') + C(cw / 2 - 16, -3, 4, '#c4caf0') + R(-7, -rh + 16, 14, 11, '#ffe9b0', `rx="2" ${ct(1.5)}`)); };
    const vingt = many(20, (i) => { const [x, y] = pos((i * 3 + (i % 3)) % 60); return IN(x + 20, y - 8, k.lance + 0.15 + i * 0.09, AMB('bob', 3, 0.9 + (i % 4) * 0.2, C(0, -6, 12, '#e8e4ff', ct(2.5)) + R(-9, -11, 18, 9, '#241040', 'rx="3"') + C(-4, -7, 2, VE) + C(4, -7, 2, VE) + rouleau(LIV[i % 4], 0.38), i * 0.13), 'drop', { d: 0.5 }); });
    const gx = tel ? 300 : 530, gy = tel ? 545 : 420;
    const bil = many(41, (i) => `<g data-id="b${i}" opacity="0">${billet(i < 9 ? '#d8ffe6' : CR)}</g>`);
    const grille = `<g data-fx="fade" data-a="0" data-z="${k.pourquoi - 0.3}">${many(60, mini)}</g>`;
    return {
      html: grille + IN(W / 2, tel ? 96 : 84, k.services, pan('60 petits services', CY, 24), 'pop', { z: k.lance })
        + IN(W / 2, tel ? 96 : 84, k.lance + 0.5, pan('20 agents d’un coup', JA, 26), 'stamp', { z: k.heures })
        + IN(W / 2, tel ? 96 : 84, k.heures, pan('3 heures plus tard', VI, 24), 'pop', { z: k.pourquoi - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.pourquoi - 0.3}">${vingt}</g>`
        + IN(tel ? 62 : 82, tel ? 706 : 528, k.albert - 1.3, perso('albert', tel ? 160 : 190), 'rise', { z: k.pourquoi - 0.3 })
        + IN(tel ? 210 : 226, tel ? 545 : 420, k.lance, bulle('Ce soir,|c’est plié', JA, 'g', 21), 'pop', { z: k.heures })
        + IN(tel ? 444 : 786, tel ? 590 : 490, k.heures, feu('', { sans: true }) + `<g data-id="feu-v">${lueur(0, -105, 44, 44, 've')}${C(0, -105, 12, VE)}</g>`, 'rise', { z: k.pourquoi - 0.3 })
        + `<g data-fx="fade" data-a="${k.propose}" data-z="${k.pourquoi - 0.3}">${bil}</g>`
        + IN(tel ? 214 : 330, tel ? 636 : 492, k.propose, cadre(tel ? 132 : 170, 70, JA) + T(0, -6, '0', { s: 34, f: JA }).replace('<text', '<text data-id="nb"') + T(0, 22, 'proposés', { s: 19 }), 'pop', { z: k.pourquoi - 0.3 })
        + IN(tel ? 380 : 884, tel ? 636 : 492, k.neuf, cadre(tel ? 120 : 130, 70, VE) + T(0, -6, '9', { s: 34, f: VE }) + T(0, 22, 'entrés', { s: 19 }), 'stamp', { z: k.pourquoi - 0.3 })
        + IN(tel ? 370 : 640, tel ? 500 : 344, k.autres, pan('32 se marchent|dessus', RG, 21), 'stamp', { z: k.pourquoi - 0.3 })
        + IN(W / 2, tel ? 170 : 118, k.pr, giro('Pull request', 'un changement proposé', tel ? 340 : 380), 'drop', { z: k.neuf - 0.2 })
        + `<g data-fx="fade" data-a="${k.pourquoi - 0.3}">${IN(W / 2, tel ? 190 : 140, k.pourquoi - 0.2, giro(tel ? '20 agents' : '20 agents, ou un seul ?', tel ? 'ou un seul ?' : 'Pourquoi vont-ils parfois moins vite ?', tel ? 400 : 560), 'pop')}${IN(tel ? 150 : 380, tel ? 590 : 440, k.pourquoi, tramF(1, '20') + G(-64, -8, peintre(110, RO)) + G(66, -8, peintre(110, JA, { ph: 0.4 })), 'gauche')}${IN(tel ? 380 : 700, tel ? 590 : 440, k.pourquoi + 0.4, tramF(0, '1') + G(tel ? -60 : 74, -8, peintre(110, CY, { ph: 0.2 })), 'droite')}${IN(W / 2, tel ? 300 : 238, k.pourquoi + 1, pan('Pourquoi moins vite ?', JA, 26), 'stamp')}</g>`,
      tick(t, $) {
        const nb = $('nb'); if (nb) nb.textContent = String(Math.round(41 * pr(t, k.propose, Math.max(1, k.neuf - k.propose - 1), E.lin)));
        const fv = $('feu-v'); if (fv) fv.style.opacity = t > k.neuf ? 1 : 0;
        for (let i = 0; i < 41; i++) {
          const g = $('b' + i); if (!g) continue;
          const a = k.propose + (i / 41) * 2.6, p = pr(t, a, 0.8, E.io), [x0, y0] = pos((i * 7) % 60);
          const ent = i < 9, col = (i - 9) % 8, lig = Math.floor((i - 9) / 8);
          const bx = ent ? gx : gx - (tel ? 70 : 60) + col * (tel ? 21 : 25), by = ent ? gy : gy - lig * 19 + 10;
          let x = lerp(x0, bx, p), y = lerp(y0, by, p) - Math.sin(p * Math.PI) * 50, rot = (i % 5 - 2) * 9 * p, op = t >= a ? 1 : 0;
          if (ent) { const q = pr(t, k.neuf + i * 0.12, 0.7, E.in); x = lerp(x, W + 60, q); y -= q * 20; }
          else if (t > k.autres) { x += Math.sin(t * 23 + i * 2) * 3 * (1 - pr(t, k.autres + 1, 1)); rot += Math.sin(t * 17 + i) * 8; }
          g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(rot)})`); g.style.opacity = op;
        }
      },
    };
  };

  /* 2. La maison : vingt peintres entassés, puis quatre, une pièce chacun. */
  plans['Vingt peintres'] = ({ k, W, H, tel }) => {
    const w = tel ? 440 : 700, h = tel ? 230 : 250, cx = W / 2, sol = tel ? 560 : 470, l = w / 4, hp = tel ? 104 : 122;
    const xs = [0, 1, 2, 3].map((i) => cx - w / 2 + l * (i + 0.5));
    const foule = many(20, (i) => IN(cx - w / 2 + 30 + ((i * 7) % 20) * ((w - 60) / 19), sol - 8 - (i % 3) * (tel ? 20 : 24), k.vingt + i * 0.06, peintre(tel ? 82 : 96, LIV[i % 4], { ph: (i % 5) * 0.17 }), 'drop', { d: 0.5 }));
    const murs = [[0, CY], [1, RO], [2, JA], [3, VE]].map(([i, c]) => `<g data-id="m${i}">${R(xs[i] - l / 2 + 8, sol - h + 12, l - 16, h - 22, c, 'rx="3" opacity=".75"')}</g>`).join('');
    return {
      html: maison(w, h, ['', '', '', ''], { toit: tel ? 56 : 66 }).replace(/^/, `<g transform="translate(${cx} ${sol})">`) + '</g>' + murs
        + `<g data-fx="fade" data-a="0" data-z="${k.vingt - 0.2}">${G(xs[1], sol - 8, peintre(hp, CY))}${pot(CY).replace(/^/, `<g transform="translate(${xs[2]} ${sol - 12})">`)}</g></g>`
        + IN(cx, tel ? 130 : 88, k.un, pan('1 peintre : 1 semaine', CY, 24), 'pop', { z: k.vingt })
        + IN(cx, tel ? 130 : 88, k.vingt, pan('20 peintres : 1 heure ?', JA, 26), 'stamp', { z: k.mur })
        + `<g data-fx="fade" data-a="${k.vingt - 0.2}" data-z="${k.piece - 0.3}">${foule}</g>`
        + IN(cx, tel ? 130 : 88, k.mur, pan('3 devant le même mur', RG, 23), 'pop', { z: k.bleu })
        + IN(xs[0], sol - h * 0.62, k.mur, C(0, 0, tel ? 50 : 66, 'none', `stroke="${RG}" stroke-width="7" stroke-dasharray="14 10"`) + ko(20), 'stamp', { z: k.bleu })
        + IN(cx, tel ? 130 : 88, k.bleu, pan('2 bleus différents', RG, 23), 'pop', { z: k.couloir })
        + IN(xs[1], sol - h + 60, k.bleu, R(-l / 2 + 10, -38, l / 2 - 10, 76, '#2a5cd8', `rx="5" ${ct(3)}`) + R(0, -38, l / 2 - 10, 76, '#55c8f0', `rx="5" ${ct(3)}`), 'stamp', { z: k.piece - 0.3 })
        + IN(cx, tel ? 130 : 88, k.couloir, pan('Tous bloqués dans le couloir', RG, 23), 'stamp', { z: k.piece - 0.3 })
        + IN(cx, sol - 4, k.couloir, R(-w / 2, -6, w, 46, RG, 'rx="6" opacity=".4"') + T(0, 30, 'COULOIR', { s: 24, f: '#fff' }), 'fade', { z: k.piece - 0.3 })
        + `<g data-fx="fade" data-a="${k.piece - 0.3}">${xs.map((x, i) => IN(x, sol - 8, k.piece + i * 0.15, peintre(hp, [CY, RO, JA, VE][i], { ph: i * 0.2 }), 'drop')).join('')}</g>`
        + [1, 2, 3].map((i) => IN(cx - w / 2 + l * i, sol - 6, k.portes + i * 0.15, porte(tel ? 112 : 130), 'leve')).join('')
        + IN(cx, tel ? 130 : 88, k.piece, pan('Une pièce chacun', CY, 24), 'pop', { z: k.portes })
        + IN(cx, tel ? 130 : 88, k.portes, pan('Les portes décidées d’avance', JA, 24), 'stamp', { z: k.distribuer })
        + xs.map((x, i) => IN(x, sol - h + 34, k.quatre + 1 + i * 0.2, ok(18), 'stamp')).join('')
        + IN(cx, tel ? 150 : 112, k.fanout - 0.5, giro('Fan-out', tel ? 'un travail distribué à|plusieurs agents à la fois' : 'un travail distribué à plusieurs agents à la fois', tel ? 420 : 500), 'drop')
        + DRAW(xs.map((x) => `M${cx} ${sol - h - (tel ? 56 : 66)}Q${x} ${sol - h - 30} ${x} ${sol - h + 14}`).join(''), JA, 4, k.fanout - 0.3, 0.8),
      tick(t, $) { for (let i = 0; i < 4; i++) { const m = $('m' + i); if (m) { const p = pr(t, k.quatre - 0.5 + i * 0.15, 2); m.setAttribute('transform', `translate(0 ${n((sol - 10) * (1 - p))}) scale(1 ${p.toFixed(3)})`); m.style.opacity = p > 0 ? 1 : 0; } } },
    };
  };

  /* 3. Trois questions : trois quais, trois feux ; puis dix architectes. */
  plans['Trois conditions'] = ({ k, W, H, tel }) => {
    const p = (i) => (tel ? [240, 196 + i * 150] : [170 + i * 310, 260]);
    const cw = tel ? 440 : 290, ch = tel ? 138 : 320;
    const titres = ['Découper ?', 'Vérifier ?', 'Livrer à part ?'], sous = ['Une pièce, un peintre', 'Un test dit « fini »', 'Le salon : on y habite'];
    const dessin = (i) => {
      if (i === 0) return G(0, tel ? 38 : 60, K(0, 0, tel ? 0.62 : 1, maison(190, 110, [CY, RO, JA], { toit: 40 }) + `<g data-fx="fade" data-a="${k.decouper + 0.9}">${L('M-32-118V8M32-118V8', '#fff', 5, 'stroke-dasharray="10 8"')}</g>`));
      if (i === 1) return G(0, tel ? 44 : 100, K(0, 0, tel ? 0.56 : 0.95, feu('', { sans: true }) + IN(0, -105, k.fini, lueur(0, 0, 60, 60, 've') + C(0, 0, 13, VE), 'pop') + IN(72, -110, k.fini, ok(24), 'stamp')));
      return G(0, tel ? 38 : 60, K(0, 0, tel ? 0.62 : 1, maison(190, 110, ['#5a4a72', '#5a4a72', '#5a4a72'], { toit: 40 }) + IN(0, 0, k.salon, R(-28, -102, 56, 96, U('phare'), ct(2.5)) + R(-22, -34, 44, 20, RO, `rx="7" ${ct(2.5)}`) + L('M0-102v18', O, 3) + F('M-12-72H12L7-86H-7Z', JA, ct(2)) + C(-6, -46, 8, '#f7c7a3', ct(2)), 'pop')));
    };
    const carte = (i, a) => { const [x, y] = p(i); return IN(x, y, a, cadre(cw, ch, [CY, JA, VI][i]) + (tel ? G(-110, -12, T(0, 0, titres[i], { s: 25, max: 200 }) + T(0, 34, sous[i], { s: 19, w: 600, f: '#dfe3ff', max: 205 })) + G(122, 0, dessin(i)) : T(0, -ch / 2 + 44, titres[i], { s: 30 }) + T(0, -ch / 2 + 78, sous[i], { s: 19, w: 600, f: '#dfe3ff', max: cw - 20 }) + G(0, 40, dessin(i))), 'rise'); };
    const arch = tel ? many(10, (i) => [70 + (i % 5) * 85, 300 + Math.floor(i / 5) * 130]) : '';
    const dix = many(10, (i) => { const x = tel ? 70 + (i % 5) * 85 : 140 + (i % 5) * 170, y = tel ? 310 + Math.floor(i / 5) * 130 : 240 + Math.floor(i / 5) * 160, s = tel ? 0.4 : 0.7, h = 70 + (i * 37) % 50, q = 1 + (i * 3) % 3;
      return IN(x, y, k.dix + i * 0.12, K(0, 0, s, maison(130 + (i * 23) % 50, h, many(q, () => '|').split('|').slice(0, q).map((_, j) => LIV[(i + j) % 4]), { toit: 20 + (i * 29) % 60 })), 'drop') + IN(x - (tel ? 26 : 60), y + 4, k.dix + i * 0.12, perso('employe', tel ? 60 : 84), 'rise'); });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.soixante - 0.3}">`
        + IN(W / 2, H / 2 - 20, 0.0 + k.quand - 0.4, giro('3 questions', 'quand est-ce que ça vaut le coup ?', tel ? 400 : 480), 'pop', { z: k.decouper - 0.2 })
        + carte(0, k.decouper) + carte(1, k.verifier) + carte(2, k.livrer) + IN(W / 2, tel ? 660 : 490, k.quand, tramF(0, '?'), 'gauche', { z: k.decouper - 0.2 }) + '</g>'
        + `<g data-fx="fade" data-a="${k.soixante - 0.3}" data-z="${k.mais - 0.3}">${IN(W / 2, tel ? 120 : 96, k.soixante, pan('60 services identiques', CY, 26), 'pop')}${many(60, (i) => { const c = tel ? 6 : 12, cw2 = tel ? 72 : 70, rh = tel ? 40 : 52, x = W / 2 + ((i % c) - (c - 1) / 2) * cw2, y = (tel ? 196 : 178) + Math.floor(i / c) * rh; return IN(x, y, k.soixante + 0.2 + i * 0.012, K(0, 0, 0.5, voiture(122, 56, i % 4, { fen: 3 }))) + IN(x, y - 20, k.fois + (i % c) * 0.05, ok(10), 'stamp'); })}${IN(W / 2, tel ? 656 : 496, k.fois, pan('Découper, vérifier, livrer : oui', VE, tel ? 21 : 26), 'stamp')}</g>`
        + `<g data-fx="fade" data-a="${k.mais - 0.3}">${IN(W / 2, tel ? 300 : 280, k.mais, papier(tel ? 380 : 420, 230) + L('M-150 70H150M-130 70V-20L0-75L130-20V70M-30 70V20H30V70M-100 0h40v30h-40zM60 0h40v30H60z', '#2a5cd8', 4) + T(0, 102, 'Les plans de la maison', { s: 21, f: '#241040' }), 'pop', { z: k.dix - 0.2 })}${IN(W / 2, tel ? 130 : 96, k.depend, pan('Chaque choix dépend du précédent', JA, tel ? 20 : 24), 'pop', { z: k.dix })}${IN(W / 2, tel ? 130 : 96, k.dix, pan('10 architectes : 10 maisons', RG, tel ? 22 : 26), 'stamp', { z: k.seul })}<g data-fx="fade" data-a="${k.dix}" data-z="${k.seul - 0.2}">${dix}</g>${IN(W / 2, tel ? 130 : 96, k.seul, pan('Là, prends-en un seul', VE, 28), 'stamp')}${IN(W / 2, tel ? 560 : 440, k.seul, maison(tel ? 300 : 380, 150, [CY, RO, JA], { toit: 60 }) + G(tel ? -180 : -260, 10, perso('employe', tel ? 150 : 180)), 'rise')}</g>`,
    };
  };

  /* 4. Deux pièces, deux agents : la porte ne va pas avec le cadre. */
  plans['La hauteur de la porte'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 600 : 478, w = tel ? 440 : 760, h = tel ? 290 : 300, hp = tel ? 118 : 140;
    const fichier = papier(tel ? 150 : 170, 190) + L('M-52-50H52M-52-24H30M-52 2H52M-52 28H18M-52 54H40', '#c9b59a', 5) + T(0, -66, 'Fichier', { s: 21, f: '#241040' });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.suffit - 0.3}">${IN(cx, tel ? 112 : 88, k.regle, pan(tel ? 'Règle 1 : une pièce,|un seul peintre' : 'Règle 1 : une pièce, un seul peintre', CY, 24), 'stamp')}${IN(cx, tel ? 380 : 300, 0.1, fichier, 'pop')}`
        + [0, 1, 2].map((i) => IN(tel ? 84 + i * 150 : [150, 250, 810][i], tel ? 280 : [330, 450, 330][i], k.lire + i * 0.2, perso('robot', tel ? 86 : 110) + G(0, -(tel ? 104 : 130), pan('lit', VI, 19)), 'pop')).join('')
        + IN(cx + (tel ? 90 : 170), tel ? 590 : 470, k.ecrit, peintre(tel ? 140 : 170, RO) + G(0, -(tel ? 164 : 196), pan('écrit', RO, 21)), 'droite') + DRAW(`M${cx + (tel ? 60 : 120)} ${tel ? 510 : 380}Q${cx + 50} ${tel ? 500 : 380} ${cx + 30} ${tel ? 440 : 340}`, RO, 6, k.ecrit + 0.4) + '</g>'
        + `<g data-fx="fade" data-a="${k.suffit - 0.3}" data-z="${k.entre - 0.3}">${G(cx, sol, maison(w, h, ['#d9cbe0', '#e8dcc8'], { toit: tel ? 50 : 50 }))}`
        + IN(cx - w / 4 - (tel ? 20 : 60), sol - 6, k.porte - 0.6, peintre(tel ? 140 : 170, CY), 'rise') + IN(cx + w / 4 + (tel ? 20 : 60), sol - 6, k.cadre - 0.6, peintre(tel ? 140 : 170, OR, { ph: 0.3 }), 'rise')
        + `<g data-id="porte">${porte(hp + 58)}</g><g data-id="cadr">${L(`M-28 0V${-hp}H28V0`, '#621e10', 11)}${L(`M-28 0V${-hp}H28V0`, OR, 5)}</g>`
        + IN(cx - w / 4, sol - h + 40, k.porte, pan('A : la porte', CY, 21), 'pop', { z: k.haute }) + IN(cx + w / 4, sol - h + 40, k.cadre, pan('B : le cadre', OR, 21), 'pop', { z: k.haute })
        + IN(cx, tel ? 122 : 92, k.chacun, pan('Chacun dans sa pièce…', VI, 23), 'pop', { z: k.haute })
        + IN(cx, tel ? 130 : 96, k.haute, pan('La porte est trop haute', RG, 28), 'stamp') + IN(cx, sol - hp - 60, k.haute, neon(0, 0, 'BOM !', 40, RG), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.entre - 0.3}">${IN(cx, tel ? 300 : 280, k.entre, papier(tel ? 400 : 520, tel ? 270 : 260), 'pop')}`
        + IN(cx, tel ? 222 : 206, k.entre + 0.3, T(0, 0, 'Ce qu’ils partagent', { s: 30, f: '#241040', max: 370 }), 'fade') + IN(cx, tel ? 292 : 266, k.champs, chip('le nom des champs', CY, 23, { fond: '#241040' }), 'gauche') + IN(cx, tel ? 356 : 326, k.erreurs, chip('les messages d’erreur', RO, 23, { fond: '#241040' }), 'droite')
        + IN(cx, tel ? 128 : 100, k.contrat, giro('Contrat', 'ce qu’ils partagent, écrit avant', tel ? 370 : 420), 'drop', { z: k.entrer - 0.2 }) + IN(cx + (tel ? 130 : 200), tel ? 412 : 384, k.ecris, K(0, 0, 1, L('M30-60L-6 8l-8 18 16-12L46-52z', JA, 5)), 'drop')
        + IN(cx, tel ? 128 : 100, k.entrer, pan(tel ? 'Il entre avant de lancer|les autres' : 'Il entre avant de lancer les autres', VE, 24), 'stamp')
        + IN(tel ? 400 : 830, sol, k.entrer, feu('v'), 'rise') + IN(0, 0, k.entrer, `<g data-id="rame">${K(0, 0, 1, voiture(tel ? 150 : 190, 80, 0, { num: 'Contrat' }))}</g>`, 'fade')
        + [0, 1, 2].map((i) => IN((tel ? 56 : 100) + i * (tel ? 80 : 120), tel ? 706 : 530, k.entrer + 0.3 + i * 0.15, peintre(tel ? 82 : 100, LIV[i + 1], { fixe: true }), 'rise')).join('') + '</g>',
      tick(t, $) {
        const a = $('porte'), b = $('cadr');
        const p = pr(t, k.haute - 1.6, 1.4, E.io), bump = t > k.haute ? Math.sin((t - k.haute) * 30) * 8 * Math.max(0, 1 - (t - k.haute) * 1.4) : 0;
        if (a) { a.setAttribute('transform', `translate(${n(lerp(cx - w / 4 + (tel ? 50 : 60), cx - 4, p) + bump)} ${sol - 6})`); a.style.opacity = t > k.porte - 0.2 ? 1 : 0; }
        if (b) { b.setAttribute('transform', `translate(${n(lerp(cx + w / 4 - (tel ? 50 : 60), cx, p))} ${sol - 6})`); b.style.opacity = t > k.cadre - 0.2 ? 1 : 0; }
        const r = $('rame'); if (r) r.setAttribute('transform', `translate(${n(lerp(tel ? -100 : -120, tel ? 240 : 660, pr(t, k.entrer, 1.6, E.out)))} ${sol + 4})`);
      },
    };
  };

  /* 5. Le couloir, vu du dessus : tout le monde veut passer au même endroit. */
  plans['Le couloir'] = ({ k, W, H, tel }) => {
    const cx = W / 2, cy = tel ? 390 : 300, lw = tel ? 150 : 170, long = tel ? 480 : 340, hy = cy - long / 2;
    const sol = R(-lw / 2, -long / 2, lw, long, '#b98a5c', ct(4)) + many(Math.floor(long / 34), (i) => L(`M${-lw / 2} ${-long / 2 + i * 34}h${lw}`, '#8a5a38', 2));
    const pieces = [0, 1, 2, 3].map((i) => { const s = i % 2 ? 1 : -1, y = cy - long / 4 + Math.floor(i / 2) * long / 2, x = cx + s * (lw / 2 + (tel ? 74 : 140)); return G(x, y, R(tel ? -70 : -136, -long / 4 + 6, tel ? 140 : 272, long / 2 - 12, ['#1f5c66', '#6c2c52', '#6c5018', '#6e3222'][i], `rx="6" ${ct(3.5)}`)) + G(cx + s * lw / 2, y, R(-5, -26, 10, 52, '#b98a5c')); }).join('');
    const bot = (c, i) => C(0, 0, 17, '#e8e4ff', ct(3)) + R(-11, -6, 22, 10, '#241040', 'rx="3"') + C(-5, -1, 2.4, VE) + C(5, -1, 2.4, VE) + (i % 2 ? L('M-26 14L26-22M-18 20L32-14M-14 5l8 10M4-8l8 10', JA, 3.5) : G(22, 12, K(0, 0, 0.5, pot(c))));
    const liste = papier(tel ? 230 : 250, 190) + T(0, -56, 'lockfile', { s: 30, f: '#241040' }) + many(5, (i) => G(0, -26 + i * 24, C(-90, 0, 5, LIV[i % 4]) + L(`M-74 0H${[50, 80, 30, 66, 45][i]}`, '#b3a08a', 7)));
    const qx = tel ? [60, 420, 90, 390] : [120, 840, 200, 760];
    return {
      html: pieces + G(cx, cy, sol)
        + IN(cx, tel ? 104 : 88, k.couloir, pan('Tout le monde y passe', CY, 24), 'pop', { z: k.fichier })
        + `<g data-fx="fade" data-a="0" data-z="${k.interdis - 0.2}">${many(20, (i) => `<g data-id="r${i}">${bot(LIV[i % 4], i)}</g>`)}</g>`
        + IN(cx, tel ? 104 : 88, k.fichier, pan(tel ? 'Un fichier que chaque|agent veut modifier' : 'Un fichier que chaque agent veut modifier', JA, 22), 'pop', { z: k.chaud })
        + IN(cx, tel ? 118 : 106, k.chaud, giro('Fichier chaud', 'tout le monde veut le modifier', tel ? 360 : 400), 'drop', { z: k.vingt })
        + IN(cx, cy, k.fichier, liste + `<g data-fx="fade" data-a="${k.liste}">${T(0, 122, '', { s: 1 })}</g>`, 'pop', { z: k.interdis - 0.2 })
        + IN(cx, tel ? cy + 140 : cy + 132, k.liste, pan(tel ? 'La liste exacte de tout|ce qui est installé' : 'La liste exacte de tout ce qui est installé', VI, 21), 'rise', { z: k.vingt })
        + IN(cx, tel ? 112 : 92, k.vingt, pan('20 lignes au même endroit', JA, 24), 'pop', { z: k.bouchon })
        + IN(cx, tel ? 112 : 92, k.bouchon, pan('Vingt embouteillages', RG, 30), 'stamp', { z: k.interdis })
        + IN(cx, cy, k.bouchon, C(0, 0, tel ? 160 : 180, 'none', `stroke="${RG}" stroke-width="9" stroke-dasharray="22 16"`) + lueur(0, 0, 190, 190, 'rg'), 'pop', { z: k.interdis })
        + IN(cx, tel ? 112 : 92, k.interdis, pan('Interdis le couloir', RG, 30), 'stamp', { z: k.seule })
        + IN(cx, hy + 14, k.interdis + 0.2, R(-lw / 2 - 16, -10, lw + 32, 20, JA, `rx="6" ${ct(3)}`) + many(6, (i) => L(`M${-lw / 2 + i * 34} -9l14 18`, O, 7)), 'drop') + IN(cx, cy + long / 2 - 14, k.interdis + 0.35, R(-lw / 2 - 16, -10, lw + 32, 20, JA, `rx="6" ${ct(3)}`) + many(6, (i) => L(`M${-lw / 2 + i * 34} -9l14 18`, O, 7)), 'drop')
        + IN(cx, tel ? 112 : 92, k.seule, pan('Une seule personne le peint', CY, 26), 'stamp')
        + `<g data-fx="fade" data-a="${k.seule}">${R(cx - lw / 2 + 4, hy + 30, lw - 8, long - 60, CY, 'data-id="peint" opacity=".85"')}</g>` + IN(0, 0, k.seule, `<g data-id="solo">${peintre(tel ? 130 : 150, CY)}</g>`, 'fade')
        + IN(cx, tel ? 666 : 500, k.avant, pan(tel ? 'Une fois, avant ou après|les autres' : 'Une fois, avant ou après les autres', VE, 23), 'rise'),
      tick(t, $) {
        for (let i = 0; i < 20; i++) {
          const g = $('r' + i); if (!g) continue;
          const s = i % 2 ? 1 : -1, y0 = cy + ((i * 97) % 100 - 50) / 100 * long * 0.85, x0 = qx[i % 4] + ((i * 31) % 40 - 20);
          const p = pr(t, k.echelle - 2 + (i % 10) * 0.25, 1.6, E.io), q = pr(t, k.vingt + i * 0.07, 1.2, E.io);
          let x = lerp(x0, cx + s * ((i * 17) % (lw / 2 - 16)), p), y = lerp(y0, cy + ((i * 53) % long - long / 2) * 0.75, p);
          x = lerp(x, cx + ((i % 5) - 2) * 30, q); y = lerp(y, cy - 60 + Math.floor(i / 5) * 40, q);
          const j = t > k.bouchon ? 3 : 1.2; g.setAttribute('transform', `translate(${n(x + Math.sin(t * 9 + i) * j)} ${n(y + Math.cos(t * 7 + i) * j)})`);
        }
        const so = $('solo'), av = pr(t, k.seule, 3.2, E.lin), yy = lerp(hy + 100, hy + long - 20, av); so?.setAttribute('transform', `translate(${cx} ${n(yy)})`); $('peint')?.setAttribute('height', n(Math.max(0, yy - hy - 40)));
      },
    };
  };

  /* 6. La fiche du peintre, puis la barrière. */
  plans['La fiche du peintre'] = ({ k, W, H, tel }) => {
    const cx = tel ? 240 : 620, fw = tel ? 420 : 540, fy = tel ? 300 : 292;
    const lig = [['Ta pièce', 'ce dossier-là', CY, k.piece], ['Fini quand', 'ce test est vert', VE, k.fini], ['Interdit', 'toucher aux portes', RG, k.interdit], ['Si bloqué', 'arrête, et dis-le', JA, k.bloque]];
    const ligne = ([a, b, c, h], i) => IN(cx, fy - 84 + i * 66, h, R(-fw / 2 + 20, -28, fw - 40, 56, '#241040', `rx="12" stroke="${c}" stroke-width="3"`) + T(-fw / 2 + 40, 9, a, { s: 24, f: c, a: 'start' }) + T(fw / 2 - 40, 8, b, { s: tel ? 19 : 22, w: 600, a: 'end', max: fw - 230 }), 'gauche');
    const sol = tel ? 580 : 476, w = tel ? 440 : 720, h = tel ? 250 : 270, mx = W / 2;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.sans - 0.3}">${IN(tel ? 240 : 150, tel ? 706 : 490, k.arrive - 0.2, peintre(tel ? 150 : 220, CY), 'gauche')}`
        + IN(tel ? 240 : 250, tel ? 520 : 230, k.reunion, bulle(tel ? 'Quelle réunion ?' : 'Quelle|réunion ?', CY, 'g', 22), 'pop', { z: k.fiche })
        + IN(W / 2, tel ? 106 : 88, k.reunion, pan('Il ne sait rien des autres', VI, 24), 'pop', { z: k.fiche })
        + IN(cx, fy, 0.2 + k.arrive, papier(fw, 350) + T(0, -132, 'Sa fiche', { s: 32, f: '#241040' }), 'drop')
        + lig.map(ligne).join('') + IN(W / 2, tel ? 106 : 88, k.interdit, pan(tel ? 'Les deux lignes qui|rapportent le plus' : 'Les deux lignes qui rapportent le plus', JA, 23), 'stamp')
        + IN(cx, fy + 81, k.bloque + 0.4, R(-fw / 2 + 12, -68, fw - 24, 136, 'none', `rx="16" stroke="${JA}" stroke-width="7"`), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.sans - 0.3}">${G(mx, sol, maison(w, h, ['#d9cbe0', '#e8dcc8'], { toit: tel ? 56 : 66 }))}`
        + IN(mx + w / 4 + 40, sol - 6, k.sans, peintre(tel ? 120 : 150, RO), 'rise')
        + `<g data-id="porte">${porte(tel ? 120 : 140)}</g>` + `<g data-fx="fade" data-a="${k.casse}">${DRAW(`M${mx + 40} ${sol - h + 12}l24 50-18 22 40 48-14 40 22 40M${mx + 90} ${sol - h + 90}l50 14 20 36`, O, 6, k.casse, 0.8)}</g>`
        + IN(0, 0, k.sans, `<g data-id="serv">${peintre(tel ? 130 : 160, CY)}</g>`, 'fade')
        + IN(mx, tel ? 112 : 92, k.sans, pan(tel ? 'Sans elles : un agent|serviable…' : 'Sans elles : un agent serviable…', JA, 24), 'pop', { z: k.casse })
        + IN(mx, tel ? 112 : 92, k.casse, pan(tel ? '…casse le travail|des autres' : '…casse le travail de tous les autres', RG, 24), 'stamp', { z: k.oublie })
        + IN(mx, tel ? 112 : 92, k.oublie, pan('Une fiche s’oublie', VI, 26), 'pop', { z: k.barriere })
        + IN(mx, sol - 6, k.barriere, R(-16, -h + 20, 32, h - 20, JA, `rx="6" ${ct(4)}`) + many(7, (i) => L(`M-15 ${-h + 34 + i * 32}l30 18`, O, 9)), 'drop')
        + IN(mx, tel ? 112 : 92, k.barriere, pan('Ajoute une barrière', JA, 28), 'stamp')
        + IN(mx + (tel ? 0 : 0), sol + (tel ? 66 : 40), k.refuse, pan('Écrire ailleurs : refusé', RG, 28), 'stamp') + IN(mx, sol - h / 2, k.refuse, ko(36), 'stamp') + '</g>',
      tick(t, $) {
        const p = pr(t, k.deplace, 1.2, E.io), px = lerp(mx, mx + (tel ? 70 : 140), p);
        $('porte')?.setAttribute('transform', `translate(${n(px)} ${sol - 6})`);
        const s = $('serv'); if (s) { const x = t < k.barriere + 0.4 ? lerp(mx - w / 4, mx - 10, pr(t, k.deplace - 1.6, 1.4, E.io)) + (px - mx) : mx - (tel ? 110 : 190) + Math.sin(pr(t, k.barriere + 0.4, 1.6, E.lin) * Math.PI) * 60; s.setAttribute('transform', `translate(${n(x - 40)} ${sol - 6})`); }
      },
    };
  };

  /* 7. Le pilote : trois rames d'abord, dont la plus abîmée. */
  plans['La pièce témoin'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const tx = (i) => (tel ? 84 + i * 156 : 190 + i * 290), ty = tel ? 420 : 370;
    const rame = (i) => G(tx(i), ty, K(0, 0, tel ? 0.86 : 1.35, voiture(164, 92, i === 2 ? 3 : i, { num: i === 2 ? 'La plus dure' : '' }) + (i === 2 ? L('M-60-96l18 22-14 14 24 20M30-92l-10 26 20 18', O, 4) + R(20, -70, 38, 22, '#8a7a9c', ct(2)) : '')));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.relis - 0.3}">${IN(cx, tel ? 112 : 92, 0.2 + k.avant, pan(tel ? 'Avant les 60,|fais-en 3' : 'Avant les soixante, fais-en trois', CY, 26), 'pop', { z: k.pilote })}`
        + [0, 1, 2].map((i) => IN(0, 0, k.avant + 0.1 + i * 0.25 + (i === 2 ? 0.8 : 0), rame(i), 'fade')).join('') + IN(tx(2) - (tel ? 40 : 0), ty - (tel ? 120 : 170), k.dure, pan('dont la plus difficile', RG, 20), 'stamp', { z: k.pilote })
        + IN(cx, tel ? 190 : 130, k.pilote, giro('Pilote', 'trois d’abord, dont la plus dure', tel ? 380 : 440), 'drop') + IN(cx, tel ? 660 : 500, k.avant, peintre(tel ? 140 : 110, CY), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.relis - 0.3}" data-z="${k.refaire - 0.3}">${IN(cx, tel ? 112 : 92, k.relis, pan('Relis tout', CY, 30), 'pop', { z: k.corrige })}${IN(cx, tel ? 360 : 300, k.relis, papier(tel ? 400 : 520, 300) + T(0, -106, 'La fiche', { s: 30, f: '#241040' }) + many(4, (i) => L(`M-170 ${-66 + i * 34}H${[150, 110, 170, 60][i]}`, '#b3a08a', 9)), 'rise')}`
        + IN(cx, tel ? 444 : 386, k.oubli, R(-170, -26, 340, 52, 'none', `rx="10" stroke="${RG}" stroke-width="4" stroke-dasharray="12 9"`) + T(0, 8, 'le délai d’attente ?', { s: 24, f: '#a01c3c' }), 'pop', { z: k.corrige })
        + IN(cx, tel ? 444 : 386, k.corrige, R(-170, -26, 340, 52, '#d8ffe6', `rx="10" stroke="#1f8a58" stroke-width="4"`) + T(-14, 8, '+ délai d’attente', { s: 24, f: '#14603c' }) + G(140, 0, ok(18)), 'stamp')
        + IN(cx, tel ? 112 : 92, k.corrige, pan('Tu corriges une ligne', VE, 28), 'stamp') + IN(tel ? 420 : 820, tel ? 640 : 500, k.relis, K(0, 0, 1, C(0, -90, 42, 'none', `stroke="#c4caf0" stroke-width="10"`) + C(0, -90, 37, '#9ab8ff', 'opacity=".25"') + L('M28-60L60-20', '#c4caf0', 14)), 'droite') + '</g>'
        + `<g data-fx="fade" data-a="${k.refaire - 0.3}" data-z="${k.mesurer - 0.3}">`
        + [[tel ? 130 : 270, '30 min', 'avec le pilote :|3 pièces à refaire', VE, k.demi, 180], [tel ? 350 : 690, '10 h', 'vu après|les 60', RG, k.dix, 3600]].map(([x, v, s, c, a], i) => IN(x, tel ? 330 : 270, k.refaire + i * 0.3, cadre(tel ? 204 : 300, tel ? 330 : 340, c) + (i ? IN(0, -110, 0, T(0, 0, '?', { s: 52, f: c }), 'fade', { z: a - 0.2 }) : '') + IN(0, -110, i ? a : 0, T(0, 0, v, { s: 52, f: c }), 'pop') + C(0, 0, 66, '#fff4d6', ct(4)) + `<g data-id="a${i}">${L('M0 0V-52', O, 6)}</g>` + L('M0 0H30', O, 6) + T(0, 106, s, { s: 20, w: 700, max: tel ? 185 : 280 }), 'rise')).join('')
        + IN(cx, tel ? 112 : 88, k.refaire, pan('Quand le vois-tu ?', JA, 28), 'pop') + IN(tel ? 240 : 100, tel ? 700 : 506, k.refaire, peintre(tel ? 150 : 180, CY), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.mesurer - 0.3}">${IN(cx, tel ? 104 : 88, k.mesurer, pan('Mesure aussi', CY, 30), 'pop', { z: k.coupe })}`
        + [[k.temps, 'Temps', C(0, 0, 34, '#fff4d6', ct(4)) + L('M0 0V-24M0 0l18 10', O, 5)], [k.argent, 'Argent', G(-10, 8, piece(24)) + G(14, -10, piece(24))], [k.lignes, 'Lignes à relire', R(-28, -36, 56, 72, '#fff6e6', `rx="6" ${ct(3)}`) + L('M-16-18H16M-16-4H16M-16 10H16M-16 24H4', O, 3.5)]].map(([a, s, ico], i) => IN(tel ? 84 + i * 156 : 220 + i * 260, tel ? 250 : 210, a, cadre(tel ? 146 : 220, 150, [CY, JA, VI][i]) + G(0, -16, ico) + T(0, 58, s, { s: 20, max: tel ? 136 : 200 }), 'pop', { z: k.coupe + 0.2 })).join('')
        + IN(cx, tel ? 420 : 380, k.quatrecents, pan(tel ? 'Plus de 400 lignes ?' : 'Plus de 400 lignes à relire ?', RG, 28), 'stamp', { z: k.coupe + 0.2 })
        + IN(cx, tel ? 112 : 92, k.coupe, pan('Coupe la pièce en deux', VE, 30), 'stamp')
        + IN(cx, tel ? 470 : 380, k.coupe - 0.2, AMB('sway', 9, 0.7, L('M-22-46L12 14M22-46L-12 14', '#e6e9ff', 11) + C(-18, 30, 16, 'none', `stroke="${JA}" stroke-width="9"`) + C(18, 30, 16, 'none', `stroke="${JA}" stroke-width="9"`)), 'drop')
        + IN(0, 0, k.mesurer, [0, 1].map((i) => `<g data-id="m${i}">${voiture(tel ? 180 : 250, 96, 1, { num: i ? '' : 'La pièce', fen: 3 })}</g>`).join('') + DRAW(`M${cx} ${tel ? 470 : 420}V${tel ? 600 : 530}`, '#fff', 5, k.coupe - 0.2, 0.3, 'stroke-dasharray="1 1"'), 'fade') + '</g>',
      tick(t, $) {
        $('a0')?.setAttribute('transform', `rotate(${n(180 * pr(t, k.demi, 0.8))})`); $('a1')?.setAttribute('transform', `rotate(${n(3600 * pr(t, k.dix, 2, E.out))})`);
        const s = pr(t, k.coupe, 0.9, E.back), d = tel ? 90 : 125;
        for (let i = 0; i < 2; i++) $('m' + i)?.setAttribute('transform', `translate(${n(cx + (i ? 1 : -1) * (d + s * 40 - 4))} ${tel ? 590 : 520})`);
      },
    };
  };

  /* 8. Un atelier chacun : trois voies, puis ce que les voies partagent encore. */
  plans['Chacun son atelier'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const q = (i) => (tel ? [240, 236 + i * 160] : [170 + i * 310, 330]);
    const atelier = (i) => { const [x, y] = q(i), w = tel ? 440 : 290, h = tel ? 146 : 220; return IN(x, y, k.copie + i * 0.2, cadre(w, h, LIV[i]) + G(tel ? 40 : 30, h / 2 - 14, K(0, 0, tel ? 0.72 : 0.9, voiture(210, 96, i, { fen: 4 }))) + G(tel ? -160 : -96, h / 2 - 10, peintre(tel ? 104 : 120, LIV[i], { ph: i * 0.2 })) + `<g data-fx="fade" data-a="${k.branche + i * 0.15}">${G(tel ? 40 : 0, -h / 2 + 28, T(0, 0, ['branche A', 'branche B', 'branche C'][i], { s: 21, f: LIV[i] }))}</g>`, 'pop'); };
    const dep = (i) => (tel ? [90 + i * 150, 604] : [200 + i * 280, 470]);
    const reseau = (y, c, nom, ico) => G(0, 0, '');
    const ressources = [['Base', k.base, (c) => F('M-30-18v36a30 10 0 0 0 60 0v-36z', c, ct(3)) + EL(0, -18, 30, 10, '#fff', ct(3)) + L('M-30-2a30 10 0 0 0 60 0', O, 2.5)], ['Port', k.port, (c) => R(-30, -24, 60, 48, c, `rx="9" ${ct(3)}`) + C(-11, -4, 6, O) + C(11, -4, 6, O) + R(-10, 8, 20, 8, O)], ['Clés', k.cles, (c) => C(-14, 0, 17, 'none', `stroke="${c}" stroke-width="9"`) + L('M2 0H34M22 0v14M32 0v10', c, 8)]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.copie - 0.3}">${IN(cx, tel ? 112 : 92, k.ou, pan('Où travaillent-ils ?', JA, 28), 'pop', { z: k.meme })}${IN(cx, tel ? 112 : 92, k.meme, pan(tel ? 'Tous dans le même|dossier' : 'Tous dans le même dossier', RG, 26), 'stamp')}`
        + G(cx, tel ? 480 : 420, voiture(tel ? 380 : 480, tel ? 200 : 210, 0, { fen: 1 })) + `<g data-id="bleu">${R(cx - (tel ? 160 : 200), tel ? 282 : 220, tel ? 320 : 400, tel ? 88 : 92, CY, `rx="8" ${ct(3)}`)}</g><g data-id="rose">${R(cx - (tel ? 160 : 200), tel ? 282 : 220, tel ? 320 : 400, tel ? 88 : 92, RO, `rx="8" ${ct(3)}`)}</g>`
        + IN(tel ? 90 : 120, tel ? 660 : 500, k.ou, peintre(tel ? 150 : 180, CY), 'gauche') + IN(tel ? 390 : 840, tel ? 660 : 500, k.meme, peintre(tel ? 150 : 180, RO, { ph: 0.3 }), 'droite')
        + IN(cx, tel ? 330 : 268, k.efface + 0.7, pan('effacé !', RG, 30), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.copie - 0.3}" data-z="${k.mais - 0.3}">${[0, 1, 2].map(atelier).join('')}${IN(cx, tel ? 100 : 88, k.copie, pan(tel ? 'À chacun sa copie' : 'À chacun sa copie du projet', CY, 24), 'pop', { z: k.worktree })}${IN(cx, tel ? 114 : 130, k.worktree, giro('Worktree', 'une copie du projet par agent', tel ? 370 : 400), 'drop', { z: k.atelier + 0.4 })}${IN(cx, tel ? 100 : 100, k.atelier + 0.4, pan('Chacun son atelier', VE, 30), 'stamp')}</g>`
        + `<g data-fx="fade" data-a="${k.mais - 0.3}">${IN(cx, tel ? 100 : 88, k.mais, pan('Mais ils partagent encore…', JA, 25), 'pop', { z: k.vide })}`
        + [0, 1, 2].map((i) => { const [x, y] = dep(i); return IN(x, y, k.mais + i * 0.15, peintre(tel ? 104 : 130, LIV[i], { ph: i * 0.2 }), 'rise'); }).join('')
        + `<g data-fx="fade" data-a="0" data-z="${k.chacune - 0.2}">${ressources.map(([nom, a, ico], i) => IN(tel ? 90 + i * 150 : 220 + i * 260, tel ? 260 : 210, a, cadre(tel ? 140 : 190, 140, [CY, JA, VI][i]) + G(0, -16, ico([CY, JA, VI][i])) + T(0, 52, nom, { s: 24 }), 'pop') + DRAW([0, 1, 2].map((j) => `M${tel ? 90 + i * 150 : 220 + i * 260} ${tel ? 330 : 280}L${dep(j)[0]} ${dep(j)[1] - (tel ? 112 : 140)}`).join(''), [CY, JA, VI][i], 3, a + 0.2, 0.6, 'opacity=".8"')).join('')}`
        + IN(0, 0, k.eau - 0.3, DRAW(`M-10 ${tel ? 400 : 228}H${W + 10}`, CY, 18, k.eau - 0.3, 0.8) + AMB('dash', 60, 1, L(`M-10 ${tel ? 400 : 228}H${W + 10}`, '#e0fffd', 5, 'stroke-dasharray="14 26"')) + DRAW(`M-10 ${tel ? 300 : 158}H${W + 10}`, JA, 6, k.eau + 0.2, 0.8) + [0, 1, 2].map((j) => L(`M${dep(j)[0]} ${tel ? 300 : 158}V${dep(j)[1] - (tel ? 104 : 136)}`, JA, 4, 'opacity=".7"')).join('') + G(cx, tel ? 400 : 228, pan('la même eau', CY, 20)) + G(cx, tel ? 300 : 158, pan('la même électricité', JA, 20)), 'fade', { z: k.base - 0.2 }) + '</g>'
        + IN(cx, tel ? 100 : 88, k.vide, pan('L’un vide la base…', RG, 28), 'stamp', { z: k.echoue })
        + IN(cx, tel ? 100 : 88, k.echoue, pan(tel ? '…le test du voisin échoue' : '…et le test du voisin échoue', RG, 26), 'stamp', { z: k.chacune })
        + IN(dep(1)[0], dep(1)[1] - (tel ? 140 : 172), k.echoue, ko(30), 'stamp', { z: k.chacune })
        + IN(cx, tel ? 100 : 88, k.chacune, pan('Une base chacun, un port chacun', VE, tel ? 22 : 28), 'stamp')
        + [0, 1, 2].map((i) => IN(dep(i)[0], tel ? 330 : 240, k.chacune + i * 0.2, cadre(tel ? 140 : 210, 170, LIV[i]) + G(-(tel ? 32 : 46), -18, ressources[0][2](LIV[i])) + G(tel ? 34 : 46, -18, ressources[1][2](LIV[i])) + T(0, 60, 'à lui', { s: 22 }) + G(0, 96, L('M0-8V28', LIV[i], 5)), 'drop')).join('') + '</g>',
      tick(t, $) {
        const a = $('bleu'), b = $('rose'), p = pr(t, k.meme - 0.4, 1.2), s = pr(t, k.efface, 1.1, E.io), x = cx - (tel ? 160 : 200);
        if (a) { a.setAttribute('transform', `translate(${n(x * (1 - p))} 0) scale(${p.toFixed(3)} 1)`); a.style.opacity = p > 0 ? 1 : 0; }
        if (b) { const w = x + (tel ? 320 : 400); b.setAttribute('transform', `translate(${n(w * (1 - s))} 0) scale(${s.toFixed(3)} 1)`); b.style.opacity = s > 0 ? 1 : 0; }
      },
    };
  };

  /* 9. L'atelier neuf est vide ; et la photo date d'hier. */
  plans['L’atelier vide'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 590 : 450, w = tel ? 440 : 640, h = tel ? 330 : 280;
    const local = R(-w / 2, -h, w, h, '#1a1636', `rx="6" ${ct(4)}`) + L(`M${-w / 2} -52H${w / 2}M${-w / 2 + 60} ${-h}V-52M${w / 2 - 60} ${-h}V-52`, '#3c4474', 3) + L(`M0 ${-h}v46`, '#8790c4', 3);
    const boite = (nom, c) => F('M-90-34L-72-56H72L90-34Z', c, ct(3)) + R(-90, -34, 180, 64, c, `rx="5" ${ct(3.5)}`) + R(-82, -20, 164, 36, '#fff6e6', 'rx="4"') + T(0, 5, nom, { s: 20, f: '#241040', max: 156 });
    const photo = (avec) => R(-86, -104, 172, 196, '#fff6e6', `rx="6" ${ct(3.5)}`) + R(-74, -92, 148, 140, U('ciel')) + G(0, 40, K(0, 0, 0.55, maison(220, 140, ['#d9cbe0', '#e8dcc8'], { toit: 50 }) + (avec ? porte(90, JA) : '')));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.surprise - 0.3}">${G(cx, sol, local)}<g transform="translate(${cx} ${sol - h + 60})">${AMB('flick', 0.5, 1.3, lueur(0, 10, 110, 100, 'ja') + C(0, 0, 15, '#fff4d6', ct(3)))}</g>`
        + IN(cx, sol - 6, k.neuf, peintre(tel ? 150 : 165, CY, { fixe: true }), 'rise')
        + IN(cx, tel ? 112 : 92, k.neuf, pan(tel ? 'L’atelier est neuf…' : 'L’atelier est neuf…', CY, 26), 'pop', { z: k.vide })
        + IN(cx, tel ? 112 : 92, k.vide, pan('…tellement neuf qu’il est vide', JA, tel ? 24 : 28), 'stamp', { z: k.manque })
        + IN(cx + (tel ? 130 : 180), sol - 150, k.echoue, feu('r', { sans: true }).replace(/^/, '<g transform="scale(.9)">') + '</g>' + G(0, 30, pan('test échoué', RG, 20)), 'pop', { z: k.install + 1 })
        + IN(tel ? 100 : cx - 210, tel ? 360 : 300, k.echoue + 0.8, neon(0, 0, '?', 90, JA), 'pop', { z: k.manque })
        + IN(cx, tel ? 112 : 92, k.manque, pan('Ce que git ne copie pas', RG, 28), 'stamp', { z: k.install })
        + IN(cx - (tel ? 130 : 220), sol - 30, k.reglages, boite('réglages locaux', RO), 'drop') + IN(cx + (tel ? 130 : 220), sol - 30, k.main, boite('installé main', OR), 'drop')
        + IN(cx, tel ? 112 : 92, k.install, pan(tel ? 'Une étape d’installation,|avant le travail' : 'Une étape d’installation, avant le travail', VE, 24), 'stamp') + IN(cx + (tel ? 130 : 180), sol - 170, k.install + 1, ok(38), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.surprise - 0.3}">${IN(cx, tel ? 112 : 92, k.surprise, pan('Autre surprise', JA, 30), 'pop', { z: k.porte })}`
        + IN(tel ? 130 : 280, tel ? 290 : 270, k.porte, photo(true) + T(0, 80, 'Il y a 10 min', { s: 22, f: '#14603c' }), 'pop') + IN(cx, tel ? 112 : 92, k.porte, pan(tel ? 'La porte : décidée|il y a 10 minutes' : 'La porte : décidée il y a 10 minutes', CY, 25), 'pop', { z: k.hier })
        + IN(tel ? 350 : 680, tel ? 290 : 270, k.hier, `<g data-id="ph">${photo(false)}${T(0, 80, 'La photo d’hier', { s: 20, f: '#a01c3c' })}</g>`, 'pop', { z: k.rafraichis + 0.5 })
        + IN(tel ? 350 : 680, tel ? 290 : 270, k.rafraichis + 0.6, photo(true) + T(0, 80, 'Rafraîchie', { s: 22, f: '#14603c' }) + G(70, -90, ok(22)), 'stamp')
        + IN(cx, tel ? 112 : 92, k.hier, pan(tel ? 'L’agent est parti|de la photo d’hier' : 'L’agent est parti de la photo d’hier', RG, 25), 'stamp', { z: k.rafraichis })
        + IN(tel ? 350 : 680, tel ? 600 : 500, k.hier, peintre(tel ? 150 : 110, CY), 'rise') + IN(tel ? 130 : 280, tel ? 600 : 500, k.porte, perso('albert', tel ? 150 : 110), 'rise')
        + IN(tel ? 350 : 680, tel ? 428 : 380, k.pas, pan('Pas de porte', RG, 22), 'stamp', { z: k.rafraichis })
        + IN(cx, tel ? 112 : 92, k.rafraichis, pan(tel ? 'Rafraîchis la photo|avant de lancer' : 'Rafraîchis la photo avant de lancer', VE, 26), 'stamp') + '</g>',
    };
  };

  /* 10. Qui dirige ? Quatre postes de commande. */
  plans['Qui dirige ?'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 590 : 470;
    const titre = (a, z, t, s, c) => IN(cx, tel ? 150 : 116, a, giro(t, s, tel ? 430 : 560), 'drop', { z });
    const mini = (c, h = 92) => peintre(h, c, { ph: 0.1 });
    const onglets = (i, a) => IN(cx + (i - 1.5) * (tel ? 112 : 180), tel ? 666 : 508, a, chip(['Claude', 'Un script', 'L’équipe', 'Toi'][i], [OR, CY, VI, JA][i], 20, { l: tel ? 106 : 150 }), 'pop');
    return {
      html: IN(cx, tel ? 320 : 280, 0.1 + k.code - 0.4, giro('Qui dirige ?', 'une seule question les sépare', tel ? 400 : 460), 'pop', { z: k.claude - 0.2 })
        + IN(cx, sol, k.code, tramF(0), 'rise', { z: k.claude - 0.2 }) + IN(cx - (tel ? 150 : 220), sol, k.code + 0.4, mini(RO, 130), 'gauche', { z: k.claude - 0.2 }) + IN(cx + (tel ? 150 : 220), sol, k.code + 0.6, mini(JA, 130), 'droite', { z: k.claude - 0.2 })
        /* Claude dirige */
        + `<g data-fx="fade" data-a="${k.claude - 0.2}" data-z="${k.script - 0.2}">${titre(k.claude, null, 'Claude', 'dirige lui-même : des subagents', OR)}${IN(cx, tel ? 380 : 340, k.claude, perso('robot', tel ? 160 : 170), 'drop')}`
        + [0, 1, 2, 3].map((i) => { const x = tel ? 70 + i * 113 : 180 + i * 200, y = tel ? 570 : 470; return DRAW(`M${cx} ${tel ? 390 : 350}Q${x} ${tel ? 400 : 360} ${x} ${y - 108}`, OR, 4, k.claude + 0.6 + i * 0.2, 0.6) + IN(x, y, k.claude + 0.9 + i * 0.2, mini(LIV[i]), 'pop') + IN(x + 30, y - 100, k.resumes + i * 0.15, billet(), 'pop'); }).join('')
        + IN(cx + (tel ? 150 : 210), tel ? 296 : 270, k.resumes, pan(tel ? 'il lit leurs|résumés' : 'il lit leurs résumés', VI, 19), 'pop') + IN(cx - (tel ? 150 : 250), tel ? 296 : 270, k.quatre, pan('3 ou 4', VE, 30), 'stamp') + '</g>'
        /* un script */
        + `<g data-fx="fade" data-a="${k.script - 0.2}" data-z="${k.equipe - 0.2}">${titre(k.script, k.workflow - 0.1, 'Un script', 'la même tâche, des dizaines de fois', CY)}${titre(k.workflow, null, 'Dynamic workflow', 'un script lance les agents', CY)}`
        + IN(tel ? 240 : 170, tel ? 300 : 330, k.script, papier(tel ? 300 : 210, tel ? 140 : 210) + T(0, tel ? -18 : -40, 'pour chaque service :', { s: 19, f: '#241040', w: 700, max: 190 }) + T(0, tel ? 18 : 4, 'peindre()', { s: 24, f: '#2a5cd8' }) + G(0, tel ? 44 : 60, AMB('spin', 90, 1, L('M-16 0a16 16 0 1 1 5 11M-11 11h-12M-11 11v-12', '#241040', 4))), 'gauche')
        + many(tel ? 24 : 36, (i) => { const c = tel ? 6 : 6, x = (tel ? 55 : 390) + (i % c) * (tel ? 74 : 92), y = (tel ? 440 : 250) + Math.floor(i / c) * (tel ? 54 : 46); return IN(x, y, k.script + 0.6 + i * 0.05, K(0, 0, 0.44, voiture(130, 66, i % 4, { fen: 3 })) + G(22, -14, C(0, -6, 8, '#e8e4ff', ct(2)) + C(-3, -7, 1.6, O) + C(3, -7, 1.6, O)), 'pop'); })
        + IN(cx, tel ? 630 : 506 - 40, k.soixante, pan('Parfait pour nos 60 services', VE, 24), 'stamp') + '</g>'
        /* l'équipe */
        + `<g data-fx="fade" data-a="${k.equipe - 0.2}" data-z="${k.toi - 0.2}">${titre(k.equipe, k.team - 0.1, 'Une équipe', 'qui discute', VI)}${titre(k.team, null, 'Agent team', 'les agents se contredisent', VI)}`
        + EL(cx, tel ? 450 : 390, tel ? 150 : 240, tel ? 58 : 60, U('acier'), ct(4))
        + [0, 1, 2, 3].map((i) => { const x = cx + [-1, -0.4, 0.4, 1][i] * (tel ? 184 : 300), y = [tel ? 500 : 440, tel ? 400 : 340, tel ? 400 : 340, tel ? 500 : 440][i]; return IN(x, y, k.equipe + 0.2 + i * 0.15, mini(LIV[i], tel ? 110 : 120), 'pop'); }).join('')
        + IN(cx - (tel ? 150 : 270), tel ? 330 : 270, k.contredire, bulle('Non, ici !', CY, 'g', 21), 'pop') + IN(cx + (tel ? 150 : 270), tel ? 330 : 270, k.contredire + 0.7, bulle('Plutôt là.', RO, 'd', 21), 'pop') + '</g>'
        /* toi */
        + `<g data-fx="fade" data-a="${k.toi - 0.2}">${titre(k.toi, null, 'Toi', 'des tâches sans lien', JA)}`
        + IN(cx, tel ? 366 : 300, k.toi, cadre(tel ? 400 : 520, tel ? 220 : 190, '#c4caf0', { e: 8 }), 'pop') + [0, 1, 2, 3].map((i) => { const c = tel ? 2 : 4, x = cx + ((i % c) - (c - 1) / 2) * (tel ? 188 : 124), y = (tel ? 316 : 300) + Math.floor(i / c) * 100; return IN(x, y, k.toi + 0.5 + i * 0.2, R(-tel * 86 - (tel ? 0 : 56), tel ? -44 : -72, tel ? 172 : 112, tel ? 88 : 144, '#191d48', `rx="10" stroke="${LIV[i]}" stroke-width="3"`) + G(0, tel ? -6 : -14, [L('M-22 6h44M-22-6h30', LIV[i], 6), C(0, 0, 18, 'none', `stroke="${LIV[i]}" stroke-width="7"`), R(-18, -18, 36, 36, LIV[i], 'rx="6"'), F('M0-22L22 18H-22Z', LIV[i])][i]) + T(0, tel ? 32 : 46, ['tâche 1', 'tâche 2', 'tâche 3', 'tâche 4'][i], { s: 19 }), 'pop'); }).join('')
        + IN(cx, sol, k.toi + 0.2, perso('employe', tel ? 120 : 140), 'rise') + IN(cx, tel ? 640 : 506 - 14, k.ecran, pan('Suivies sur un seul écran', VE, 22), 'stamp') + '</g>',
    };
  };

  /* 11. Le courant saute : on regarde les murs, pas sa mémoire. */
  plans['La coupure de courant'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 590 : 470;
    const noms = ['cuisine', 'salon', 'chambre', 'bureau'], fait = [1, 1, 0, 0];
    const xy = (i) => (tel ? [130 + (i % 2) * 220, 300 + Math.floor(i / 2) * 170] : [165 + i * 210, 320]);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.murs - 0.4}">${[0, 1, 2].map((i) => IN(cx + (i - 1) * (tel ? 150 : 290), sol, 0.05, tramF(i, String(i + 1)), 'fade')).join('')}`
        + `<g data-fx="fade" data-a="${k.coupe}" data-d=".25">${R(-10, -10, W + 20, H + 20, '#02020a', 'opacity=".86"')}</g>`
        + IN(cx, tel ? 130 : 100, k.coupe, pan('Le courant saute !', RG, 30), 'stamp', { z: k.ou }) + IN(cx, tel ? 240 : 190, k.coupe, F('M10-70L-34 8H-4L-14 72L38-14H6Z', JA, ct(3)), 'stamp', { z: k.tete })
        + IN(cx, tel ? 130 : 100, k.ou, pan('On en était où ?', JA, 32), 'pop', { z: k.tete })
        + IN(tel ? 120 : 280, sol + (tel ? 60 : 40), k.tete - 0.3, perso('chef', tel ? 180 : 220), 'rise')
        + IN(tel ? 300 : 600, tel ? 260 : 220, k.tete, EL(0, 0, tel ? 150 : 200, 110, '#fff6e6', ct(4)) + C(-(tel ? 150 : 210), 100, 16, '#fff6e6', ct(3)) + C(-(tel ? 176 : 252), 140, 10, '#fff6e6', ct(3)) + `<g data-fx="fade" data-a="0" data-z="${k.perdu}">${T(0, -22, 'La liste des pièces', { s: 21, f: '#241040' }) + T(0, 16, 'cuisine, salon…', { s: 21, f: '#241040', w: 600 })}</g>` + `<g data-fx="fade" data-a="${k.perdu}">${T(0, 14, '…  ?  …', { s: 44, f: '#a01c3c' })}</g>`, 'pop')
        + IN(cx, tel ? 130 : 100, k.perdu, pan('Dans sa tête : perdue', RG, 28), 'stamp', { z: k.oublie })
        + IN(cx, tel ? 130 : 100, k.oublie, pan(tel ? 'Il recommence tout,|ou il en oublie' : 'Il recommence tout, ou il en oublie', RG, 24), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.murs - 0.4}" data-z="${k.branche - 0.3}">${IN(cx, tel ? 112 : 90, k.murs, pan('Regarde les murs', CY, 30), 'pop', { z: k.difference })}`
        + noms.map((nom, i) => { const [x, y] = xy(i), w = tel ? 190 : 190; return IN(x, y, k.murs + i * 0.15, R(-w / 2, -70, w, 140, fait[i] ? '#3ab89c' : '#6a6488', `rx="8" ${ct(4)}`) + (fait[i] ? '' : L('M-70-40l30 30M10 10l40 30M40-50l20 20', '#8a84a8', 5)) + T(0, 8, nom, { s: 26 }), 'pop') + IN(x - (tel ? 0 : 0), y - 96, k.fiches + i * 0.1, papier(tel ? 150 : 150, 40) + T(0, 8, 'à peindre', { s: 19, f: '#241040' }), 'drop', { z: k.difference }) + IN(x + 66, y - 52, k.projet + i * 0.12, fait[i] ? ok(22) : ko(22), 'stamp') + (fait[i] ? '' : IN(x, y + (tel ? 66 : 108), k.difference + i * 0.1, tel ? pan('à lancer', JA, 20) : G(0, 20, peintre(104, JA)) + G(0, -96, pan('à lancer', JA, 20)), 'rise')); }).join('')
        + IN(cx, tel ? 112 : 90, k.difference, pan('On lance la différence', JA, 30), 'stamp') + IN(cx, tel ? 666 : 512, k.projet, pan(tel ? 'Fiches : voulu. Projet : fait.' : 'Les fiches : ce qu’on veut. Le projet : ce qui est fait.', VI, 20), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.branche - 0.3}">${IN(cx, tel ? 112 : 92, k.branche, pan(tel ? 'Branche = nom de la pièce' : 'Chaque branche porte le nom de sa pièce', CY, 24), 'pop')}`
        + DRAW(tel ? 'M240 700V200' : 'M-10 440H970', '#cdd3f6', 8, k.branche, 0.5) + noms.slice(0, 3).map((nom, i) => { const y = tel ? 290 + i * 130 : 200 + i * 100, x = tel ? 340 : 560; return DRAW(tel ? `M240 ${y + 70}Q240 ${y} 320 ${y}` : `M${160 + i * 90} 440Q${260 + i * 90} ${y} 450 ${y}`, LIV[i], 7, k.branche + 0.3 + i * 0.2, 0.6) + IN(x + (tel ? 20 : 0), y, k.branche + 0.6 + i * 0.2, R(-90, -30, 180, 60, U('ecran'), `rx="10" stroke="${LIV[i]}" stroke-width="4"`) + T(0, 9, nom, { s: 27 }), 'pop'); }).join('')
        + IN(tel ? 360 : 560, tel ? 290 : 200, k.cuisine, R(-100, -40, 200, 80, 'none', `rx="16" stroke="${JA}" stroke-width="7"`), 'stamp') + IN(tel ? 110 : 800, tel ? 380 : 360, k.occupe, peintre(tel ? 140 : 160, CY), 'droite') + IN(tel ? 360 : 740, tel ? 220 : 200, k.occupe, pan('Déjà prise', JA, 24), 'stamp') + '</g>',
    };
  };

  /* 12. Deux rames vertes, ensemble : rouge. Puis la file. */
  plans['Vert tout seul'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 600 : 460;
    const rw = tel ? 190 : 280;
    const bouton = (txt, c) => R(-72, -22, 144, 44, c, `rx="22" ${ct(3.5)}`) + T(0, 8, txt, { s: 22, f: '#241040' });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.renomme - 0.3}">${IN(cx, tel ? 112 : 92, k.reunir, pan('Il faut réunir', CY, 30), 'pop', { z: k.rouge })}`
        + `<g data-id="rA">${voiture(rw, 120, 0, { num: 'A', fen: 3 })}</g><g data-id="rB">${voiture(rw, 120, 1, { num: 'B', fen: 3 })}</g>`
        + IN(tel ? 122 : 250, sol - 150, k.a + 0.4, ok(30), 'stamp', { z: k.rouge }) + IN(tel ? 358 : 710, sol - 150, k.b + 0.4, ok(30), 'stamp', { z: k.rouge })
        + IN(tel ? 122 : 250, sol - 204, k.a, pan('A seul : vert', VE, 22), 'pop', { z: k.rouge }) + IN(tel ? 358 : 710, sol - 204, k.b, pan('B seul : vert', VE, 22), 'pop', { z: k.rouge })
        + IN(cx, tel ? 360 : 240, k.rouge, lueur(0, 0, 200, 160, 'rg') + pan('Ensemble : rouge', RG, 36), 'stamp')
        + IN(cx, sol + (tel ? 90 : 66), 0.1 + k.reunir, feu('', { sans: true }).replace(/^/, '<g transform="translate(0 0) scale(.5)">') + '</g>', 'fade') + '</g>'
        + `<g data-fx="fade" data-a="${k.renomme - 0.3}" data-z="${k.file - 0.3}">${IN(tel ? 128 : 270, tel ? 420 : 300, k.renomme, cadre(tel ? 220 : 340, 270, CY) + T(0, -96, 'A renomme', { s: 25, f: CY }) + G(0, -20, `<g data-fx="fade" data-a="0" data-z="${k.renomme + 1}">${bouton('Payer', CY)}</g>` + `<g data-fx="fade" data-a="${k.renomme + 1}">${bouton('Régler', CY)}</g>`), 'gauche')}`
        + IN(tel ? 360 : 690, tel ? 420 : 300, k.ancien - 1.4, cadre(tel ? 220 : 340, 270, RO) + T(0, -96, 'B appelle encore', { s: 25, f: RO, max: tel ? 200 : 300 }) + G(0, -20, bouton('Payer ?', RO)), 'droite')
        + IN(tel ? 360 : 690, tel ? 480 : 360, k.ancien, pan('ancien nom', RG, 22), 'stamp')
        + IN(cx, tel ? 112 : 92, k.renomme, pan('Un bouton change de nom', JA, 25), 'pop', { z: k.git })
        + IN(cx, tel ? 112 : 92, k.git, pan(tel ? 'Pas la même ligne :|git ne dit rien' : 'Pas la même ligne : git ne dit rien', RG, 26), 'stamp') + IN(cx, tel ? 640 : 490, k.git, perso('employe', tel ? 110 : 100) + G(0, -(tel ? 130 : 122), neon(0, 0, 'zzz', 30, VI)), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.file - 0.3}">${IN(tel ? 420 : 880, sol, k.file, feu('v'), 'rise')}`
        + [0, 1, 2, 3].map((i) => `<g data-id="q${i}">${voiture(tel ? 98 : 150, tel ? 66 : 90, i, { num: ['1', '2', '3', '4'][i], fen: 2 })}</g>`).join('')
        + IN(cx, tel ? 112 : 92, k.file, pan('La parade : une file', CY, 28), 'pop', { z: k.queue - 0.2 }) + IN(cx, tel ? 122 : 106, k.queue - 0.1, giro('Merge queue', 'la file d’entrée', tel ? 340 : 380), 'drop', { z: k.ordre })
        + IN(cx, tel ? 320 : 250, k.teste, cadre(tel ? 400 : 520, tel ? 150 : 130, JA) + T(0, -22, 'Chacun est testé', { s: 26 }) + T(0, 20, 'avec tous ceux entrés avant lui', { s: 22, w: 600, f: '#dfe3ff', max: tel ? 370 : 480 }), 'pop', { z: k.ordre })
        + IN(cx, tel ? 112 : 92, k.ordre, pan('L’ordre compte', JA, 30), 'stamp')
        + IN(cx, tel ? 250 : 190, k.depend - 0.8, pan('1. Ceux dont les autres dépendent', CY, tel ? 20 : 24), 'gauche') + IN(cx, tel ? 320 : 254, k.petits, pan('2. Ensuite les petits', VI, tel ? 22 : 24), 'droite') + '</g>',
      tick(t, $) {
        const p = pr(t, k.rouge - 1, 1, E.in), bump = t > k.rouge ? Math.sin((t - k.rouge) * 28) * 10 * Math.max(0, 1 - (t - k.rouge)) : 0;
        const a = pr(t, k.a - 0.6, 0.8), b = pr(t, k.b - 0.6, 0.8);
        $('rA')?.setAttribute('transform', `translate(${n(lerp(-200, tel ? 122 : 250, a) + p * (tel ? 20 : 88) - bump)} ${sol})`);
        $('rB')?.setAttribute('transform', `translate(${n(lerp(W + 200, tel ? 358 : 710, b) - p * (tel ? 20 : 88) + bump)} ${sol})`);
        const pas = tel ? 104 : 165, tete = tel ? 380 : 780;
        for (let i = 0; i < 4; i++) { const g = $('q' + i); if (!g) continue; const av = pr(t, k.file + i * 0.15, 1.2); const part = i < 2 ? pr(t, k.tour + i * 2.3, 1.1, E.in) : 0; const x = lerp(-300, tete - (i + 1) * pas + pas * 0.6, av) + [0, 1, 2, 3].filter((j) => j < i && j < 2).reduce((s, j) => s + pas * pr(t, k.tour + j * 2.3 + 0.5, 0.9), 0) + part * (W + 100 - tete + pas); g.setAttribute('transform', `translate(${n(x)} ${sol})`); }
      },
    };
  };

  /* 13. Deux rames se cognent : réparer, repeindre ou redécouper. */
  plans['Réparer, ou repeindre'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 590 : 460;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.petit - 0.3}">${IN(cx, tel ? 112 : 92, 0.2 + k.cognent - 1.4, pan(tel ? 'Et quand ils se cognent|quand même ?' : 'Et quand ils se cognent quand même ?', JA, 26), 'pop')}`
        + IN(tel ? 138 : 300, sol, k.cognent - 1.4, voiture(tel ? 200 : 320, 130, 0, { fen: 3 }), 'gauche') + IN(tel ? 342 : 660, sol, k.cognent - 1.4, voiture(tel ? 200 : 320, 130, 1, { fen: 3 }), 'droite')
        + IN(cx, sol - 90, k.cognent, F('M0-80L18-26L70-46L34 0L78 34L20 26L8 78L-14 28L-66 44L-34 0L-72-38L-18-26Z', JA, ct(4)) + neon(0, 12, 'CRAC', 32, RG), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.petit - 0.3}" data-z="${k.jette - 0.5}">${IN(cx, tel ? 112 : 92, k.petit, pan('C’est petit : un agent répare', CY, 25), 'pop', { z: k.effacera })}`
        + IN(cx, sol, k.petit, voiture(tel ? 380 : 560, 150, 0, { fen: 4 }) + L('M-10-160l22 40-26 34 28 40-8 20', O, 7), 'rise') + IN(cx - (tel ? 140 : 300), sol + (tel ? 80 : 40), k.petit + 0.3, peintre(tel ? 150 : 180, CY), 'gauche')
        + IN(tel ? 146 : 340, tel ? 280 : 240, k.fiches, papier(tel ? 160 : 200, 130) + T(0, -14, 'Fiche A', { s: 26, f: '#14707c' }) + L('M-60 14H60M-60 36H30', '#b3a08a', 7), 'drop') + IN(tel ? 338 : 620, tel ? 280 : 240, k.fiches + 0.3, `<g data-id="fb">${papier(tel ? 160 : 200, 130) + T(0, -14, 'Fiche B', { s: 26, f: '#8c2c5c' }) + L('M-60 14H60M-60 36H30', '#b3a08a', 7)}</g>`, 'drop')
        + IN(cx, tel ? 112 : 92, k.effacera, pan(tel ? 'Sinon il efface l’une|des deux idées' : 'Sinon il efface l’une des deux idées', RG, 25), 'stamp') + IN(tel ? 338 : 620, tel ? 280 : 240, k.effacera + 0.4, ko(44), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.jette - 0.5}" data-z="${k.mur - 0.5}">${IN(cx, tel ? 112 : 92, k.jette - 0.3, pan(tel ? 'Pièce petite : jette,|recommence' : 'Pièce petite : jette, et recommence', JA, 25), 'pop')}`
        + `<g data-id="vieux">${voiture(tel ? 250 : 360, 140, 3, { num: 'l’essai raté', fen: 3 })}</g>` + `<g data-id="neuve">${voiture(tel ? 250 : 360, 140, 2, { num: 'sur les murs du jour', fen: 3 })}</g>` + IN(tel ? 90 : 160, sol + (tel ? 60 : 40), k.jette, peintre(tel ? 130 : 170, JA), 'gauche')
        + IN(cx, tel ? 250 : 200, k.rapide, pan('Souvent plus rapide', VE, 28), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.mur - 0.5}" data-z="${k.dernier - 0.3}">${IN(cx, tel ? 112 : 92, k.mur - 0.3, pan('Toujours le même mur ?', RG, 28), 'pop', { z: k.decoupage })}${IN(cx, tel ? 112 : 92, k.decoupage, pan('Ton découpage est mauvais', RG, 28), 'stamp')}`
        + IN(cx, sol, k.mur - 0.3, maison(tel ? 400 : 520, 240, ['#d9cbe0', '#e8dcc8'], { toit: 60 }) + R(-14, -232, 28, 226, RG, `rx="4" ${ct(3)}`), 'rise')
        + [0, 1, 2].map((i) => IN(cx + (i % 2 ? 40 : -40), sol - 60 - i * 60, k.mur + i * 0.5, F('M0-22L6-6L24-12L10 0L22 14L4 9L-2 24L-7 8L-24 12L-10 0L-22-13L-5-8Z', JA, ct(3)), 'stamp')).join('')
        + IN(cx, sol, k.decoupage + 0.5, DRAW('M-130-232V-6M130-232V-6', VE, 10, k.decoupage + 0.5, 0.8) + T(-180, -110, '?', { s: 1 }), 'fade') + '</g>'
        + `<g data-fx="fade" data-a="${k.dernier - 0.3}">${IN(cx, tel ? 112 : 92, k.dernier, pan(tel ? 'Fais entrer les pièces|une par une' : 'Fais entrer les pièces une par une', CY, 26), 'pop', { z: k.cote })}`
        + IN(tel ? 420 : 880, tel ? 380 : 300, k.dernier, feu('v'), 'rise') + `<g data-id="u0">${voiture(110, 70, 0, { fen: 2 })}</g><g data-id="u1">${voiture(110, 70, 1, { fen: 2 })}</g><g data-id="u2">${voiture(110, 70, 2, { fen: 2 })}</g>`
        + IN(cx, tel ? 112 : 92, k.cote, pan('Tout garder à côté…', RG, 28), 'pop', { z: k.fin }) + IN(cx, tel ? 112 : 92, k.fin, pan(tel ? '…tous les conflits|pour la fin' : '…c’est tous les conflits pour la fin', RG, 27), 'stamp')
        + many(9, (i) => IN((tel ? 100 : 230) + (i % 5) * (tel ? 66 : 110) + Math.floor(i / 5) * 30, (tel ? 640 : 486) - Math.floor(i / 5) * 62, k.cote + i * 0.16, K(0, 0, 1, voiture(tel ? 84 : 110, 54, i % 4, { fen: 2 })), 'drop'))
        + many(4, (i) => IN((tel ? 130 : 290) + i * (tel ? 74 : 120), tel ? 590 : 430, k.fin + i * 0.15, ko(24), 'stamp')) + '</g>',
      tick(t, $) {
        const fb = $('fb'); if (fb) fb.style.opacity = 1 - 0.75 * pr(t, k.effacera + 0.1, 0.8);
        const v = pr(t, k.jette, 0.9, E.in), nv = pr(t, k.jette + 0.6, 1, E.out);
        $('vieux')?.setAttribute('transform', `translate(${n(cx + v * W)} ${n(sol - Math.sin(v * Math.PI) * 120)}) rotate(${n(v * 60)})`);
        const e = $('neuve'); if (e) { e.setAttribute('transform', `translate(${n(lerp(-300, cx + (tel ? 20 : 40), nv))} ${sol})`); e.style.opacity = t > k.jette + 0.6 ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const g = $('u' + i); if (!g) continue; const a = pr(t, k.dernier + 0.2 + i * 0.3, 0.7), b = pr(t, k.une - 0.3 + i * 0.55, 0.9, E.in); g.setAttribute('transform', `translate(${n(lerp(-200, (tel ? 340 : 730) - i * (tel ? 120 : 160), a) + b * W)} ${tel ? 380 : 300})`); g.style.opacity = t < k.cote ? 1 : 0; }
      },
    };
  };

  /* 14. L'entonnoir : ce qui entre, ce qui sort. */
  plans['Combien d’agents ?'] = ({ k, W, H, tel }) => {
    const ex = tel ? 240 : 480, ey = tel ? 340 : 250, lw = tel ? 190 : 240;
    const entonnoir = F(`M${-lw} -70H${lw}L34 60V120H-34V60Z`, 'url(#fp-f-acier)', `${ct(5)} fill-opacity=".38"`) + EL(0, -70, lw, 20, '#14102a', `stroke="#c4caf0" stroke-width="7"`);
    const compteur = (x, y, a, v, s, c) => IN(x, y, a, cadre(tel ? 150 : 180, 92, c) + T(0, -6, v, { s: 40, f: c }) + T(0, 30, s, { s: 19, max: tel ? 140 : 170 }), 'pop', { z: k.huit - 0.3 });
    return {
      html: IN(W / 2, tel ? 106 : 88, k.combien, pan('Combien d’agents ? Compte', JA, 25), 'pop', { z: k.goulot })
        + `<g data-fx="fade" data-a="0" data-z="${k.huit - 0.3}">${G(ex, ey, entonnoir)}<g data-fx="fade" data-a="${k.douze}">${many(30, (i) => `<g data-id="d${i}">${billet()}</g>`)}</g>`
        + IN(tel ? 240 : 150, tel ? 170 : 170, k.douze, tel ? '' : many(12, (i) => G((i % 4) * 46 - 70, Math.floor(i / 4) * 44, C(0, 0, 17, '#e8e4ff', ct(2.5)) + R(-11, -6, 22, 10, '#241040', 'rx="3"') + C(-5, -1, 2.4, VE) + C(5, -1, 2.4, VE))) + T(0, 130, '12 agents', { s: 22 }), 'pop')
        + '</g>'
        + compteur(tel ? 80 : 840, tel ? 206 : 160, k.dixhuit, '18 / h', tel ? 'écrits' : '12 agents écrivent', OR) + compteur(tel ? 240 : 840, tel ? 206 : 264, k.vingt, '20 / h', tel ? 'testés' : 'les tests avalent', CY) + compteur(tel ? 400 : 840, tel ? 206 : 368, k.lue, '12 / h', tel ? 'relus à 2' : 'à deux, relus', RO)
        + IN(tel ? 390 : 300, tel ? 590 : 492, k.leon - 0.4, perso('leon', tel ? 148 : 170), 'rise', { z: k.huit - 0.3 }) + IN(tel ? 94 : 660, tel ? 590 : 492, k.leon, perso('virginie', tel ? 148 : 170), 'rise', { z: k.huit - 0.3 })
        + IN(tel ? 350 : 350, tel ? 466 : 358, k.lire, bulle('Douze, pas plus.', VI, 'd', 20), 'pop', { z: k.goulot })
        + IN(W / 2, tel ? 106 : 100, k.goulot, giro('Goulot', 'l’étape la plus lente décide', tel ? 330 : 380), 'drop', { z: k.eau })
        + IN(W / 2, tel ? 106 : 88, k.eau, pan('Verse plus d’eau…', CY, 28), 'pop', { z: k.deborde }) + IN(W / 2, tel ? 106 : 88, k.deborde, pan(tel ? 'Il ne coule pas plus vite :|il déborde' : 'Il ne coule pas plus vite : il déborde', RG, 25), 'stamp', { z: k.huit })
        + `<g data-fx="fade" data-a="${k.huit - 0.3}">`
        + [[8, k.huit, VE, '8 agents', 'Les relecteurs sont occupés'], [12, k.avec, RG, '12 agents', '+ 6 en attente par heure']].map(([q, a, c, t1, t2], i) => { const x = tel ? 240 : 250 + i * 460, y = tel ? 260 + i * 260 : 290; return IN(x, y, a, cadre(tel ? 440 : 420, tel ? 240 : 360, c) + T(0, tel ? -82 : -136, t1, { s: 38, f: c }) + many(q, (j) => G(((j % 4) - 1.5) * 52, (tel ? -42 : -80) + Math.floor(j / 4) * (tel ? 40 : 52), C(0, 0, tel ? 15 : 20, '#e8e4ff', ct(2.5)) + R(-10, -6, 20, 9, '#241040', 'rx="3"') + C(-4, -2, 2, VE) + C(4, -2, 2, VE))) + (i ? many(6, (j) => IN(-130 + j * 52, tel ? 70 : 100, k.six + j * 0.2, `<g transform="rotate(${(j % 3 - 1) * 14})">${billet(j > 2 && tel >= 0 ? '#ffd9a8' : CR)}</g>`, 'drop')) : G(0, tel ? 72 : 100, ok(26))) + T(0, tel ? 106 : 156, t2, { s: 21, max: tel ? 420 : 390 }), 'rise'); }).join('')
        + IN(W / 2, tel ? 106 : 84, k.huit, pan('8 suffisent', VE, 30), 'stamp', { z: k.vieux }) + IN(W / 2, tel ? 106 : 84, k.vieux, pan('Ils vieillissent, et se cognent', RG, 25), 'stamp') + '</g>',
      tick(t, $) {
        const rapide = t > k.eau ? 2.4 : 1;
        for (let i = 0; i < 30; i++) {
          const g = $('d' + i); if (!g) continue;
          const deb = t > k.eau && i % 2;
          const p = ((t * 0.28 * rapide + i / 30) % 1);
          let x = ex + (((i * 73) % 100) / 100 - 0.5) * lw * 1.5 * (1 - p), y = ey - 120 + p * 250;
          if (p > 0.6) x = ex + ((i % 3) - 1) * 6;
          if (deb && t > k.eau + 0.4) { const s = i % 4 < 2 ? 1 : -1, q = pr(t, k.eau + 0.4 + (i % 10) * 0.25, 1.2); x = lerp(x, ex + s * (lw + 20 + (i % 5) * 12), q); y = lerp(y, ey - 70 + q * q * 210, q); }
          g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n((i % 7 - 3) * 10)}) scale(.9)`);
        }
      },
    };
  };

  /* 15. Le tableau de bord de la flotte : comparer les rames entre elles. */
  plans['Une panne, ou vingt ?'] = ({ k, W, H, tel }) => {
    const cx = W / 2;
    const cas = [[k.geste, k.cinq - 0.3, 'Même geste depuis 1 h', 'il tourne en rond : coupe-le', OR], [k.cinq, k.muet - 0.3, '5 fois plus que ses voisins', 'il repeint toute la maison', VI], [k.muet, k.dix - 0.3, 'Il ne dit plus rien', 'regarde avant de relancer', JA]];
    const dx = (i) => (tel ? 90 + (i % 3) * 150 : 120 + i * 180), dy = (i) => (tel ? 260 + Math.floor(i / 3) * 110 : 190);
    const dix = (i) => (tel ? [80 + (i % 2) * 150 + (i % 2) * 20, 210 + Math.floor(i / 2) * 82] : [110 + (i % 5) * 185, 220 + Math.floor(i / 5) * 140]);
    const rame = (c, h = 60) => voiture(tel ? 124 : 150, h, c, { fen: 3 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.geste - 0.3}">${IN(cx, tel ? 112 : 92, k.tourne, pan('Comment voir que ça va mal ?', JA, 25), 'pop', { z: k.compare })}${IN(cx, tel ? 112 : 92, k.compare, pan('Compare les agents entre eux', CY, 25), 'stamp')}`
        + many(5, (i) => { const x = tel ? 130 + (i % 2) * 220 : 120 + i * 180, y = tel ? 250 + Math.floor(i / 2) * 140 : 340; return IN(x, y, 0.1 + k.tourne + i * 0.1, voiture(tel ? 160 : 160, 70, i % 4, { fen: 3 }) + G(0, -80, peintre(tel ? 70 : 80, LIV[i % 4], { ph: i * 0.2 })), 'pop'); }) + '</g>'
        + cas.map(([a, z, t1, t2, c], j) => `<g data-fx="fade" data-a="${a - 0.3}" data-z="${z}">${IN(cx, tel ? 130 : 100, a, cadre(tel ? 430 : 520, 90, c) + T(0, -6, t1, { s: 28, f: c, max: tel ? 410 : 500 }) + T(0, 28, t2, { s: 20, w: 600, max: tel ? 410 : 500 }), 'drop')}`
          + IN(cx, tel ? 560 : 450, a, voiture(tel ? 340 : 440, 130, j + 1, { fen: 4 }), 'rise') + '</g>').join('')
        + IN(0, 0, k.geste, `<g data-id="rond">${peintre(tel ? 130 : 150, OR)}</g>`, 'fade', { z: k.cinq - 0.3 })
        + IN(cx, tel ? 320 : 260, k.rond, AMB('spin', 140, 1, L('M-70 0a70 70 0 1 1 20 50M-50 50h-36M-50 50l4-36', OR, 11)), 'pop', { z: k.coupe })
        + IN(cx, tel ? 320 : 260, k.coupe, pan('Coupé', RG, 36), 'stamp', { z: k.cinq - 0.3 })
        + IN(cx, tel ? 420 : 320, k.cinq, `<g data-id="tache">${R(tel ? -200 : -300, -18, tel ? 400 : 600, 36, VI, `rx="18" opacity=".85"`)}</g>`, 'etire', { z: k.muet - 0.3, d: 2 }) + IN(cx, tel ? 560 : 450, k.cinq + 0.3, G(0, -150, peintre(tel ? 130 : 150, VI)), 'pop', { z: k.muet - 0.3 })
        + IN(cx, tel ? 420 : 300, k.maison, pan('× 5', VI, 44), 'stamp', { z: k.muet - 0.3 })
        + IN(cx, tel ? 560 : 450, k.muet, G(0, -150, perso('robot', tel ? 140 : 160)), 'fade', { z: k.dix - 0.3 }) + IN(cx + (tel ? 60 : 80), tel ? 300 : 250, k.muet + 0.4, bulle('…', JA, 'g', 40, { l: 90 }), 'pop', { z: k.attend })
        + IN(cx + (tel ? 60 : 80), tel ? 300 : 250, k.attend, bulle(tel ? 'J’attends|une réponse' : 'J’attends une réponse', JA, 'g', 22), 'pop', { z: k.dix - 0.3 })
        + IN(cx - (tel ? 140 : 210), tel ? 420 : 300, k.geste2, cadre(tel ? 170 : 220, 90, JA) + T(0, -8, 'dernier geste', { s: 20, f: JA }) + T(0, 24, '« une question »', { s: 19 }), 'stamp', { z: k.dix - 0.3 })
        + `<g data-fx="fade" data-a="${k.dix - 0.3}">${many(10, (i) => { const [x, y] = dix(i); return IN(x, y, k.dix + i * 0.05, rame(i % 4) + IN(0, -48, k.dix + 0.4 + i * 0.07, lueur(0, 0, 40, 40, 'rg') + ko(18), 'stamp'), 'pop'); })}`
        + `<g data-fx="fade" data-a="${k.arrete}">${R(-10, -10, W + 20, H + 20, '#05030c', 'opacity=".78"')}</g>`
        + IN(cx, tel ? 112 : 92, k.dix, pan('10 échecs, le même test', RG, 26), 'pop', { z: k.une }) + IN(cx, tel ? 112 : 92, k.une, pan('Pas 10 pannes : une seule', JA, 28), 'stamp', { z: k.arrete })
        + IN(cx, tel ? 360 : 290, k.arrete, R(-90, -110, 180, 220, U('acier'), `rx="18" ${ct(4)}`) + R(-14, -70, 28, 140, '#14102a', 'rx="10"') + T(0, -84, 'ON', { s: 22, f: '#14102a' }) + T(0, 98, 'OFF', { s: 22, f: '#14102a' }) + `<g data-id="levier">${L('M0 0V-66', O, 18)}${L('M0 0V-66', '#c4caf0', 10)}${C(0, -74, 22, RG, ct(4))}</g>`, 'pop')
        + IN(cx, tel ? 112 : 92, k.arrete, pan('Arrête tout, répare la base', RG, 27), 'stamp', { z: k.breaker - 0.3 })
        + IN(cx, tel ? 140 : 112, k.breaker - 0.3, giro('Circuit breaker', 'un arrêt automatique', tel ? 380 : 420), 'drop') + IN(tel ? 240 : 760, tel ? 620 : 440, k.arrete + 0.8, peintre(tel ? 110 : 150, CY, { fixe: true }) + G(0, tel ? 34 : 34, pan('base à réparer', VE, 20)), 'rise') + '</g>',
      tick(t, $) {
        const r = $('rond'); if (r) { const coupe = pr(t, k.coupe, 0.5), a = Math.min(t, k.coupe) * 2.6; r.setAttribute('transform', `translate(${n(cx + Math.cos(a) * (tel ? 120 : 190))} ${n((tel ? 420 : 340) + Math.sin(a) * 40)})`); r.style.opacity = 1 - coupe * 0.6; }
        $('levier')?.setAttribute('transform', `rotate(${n(180 * pr(t, k.arrete + 0.3, 0.5, E.bounce))})`);
      },
    };
  };

  /* 16. Les pots ouverts, ou les pièces habitées. */
  plans['Ce qu’on compte'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 590 : 450;
    const tas = many(tel ? 15 : 21, (i) => { const c = tel ? 5 : 7, x = (tel ? 200 : 360) + (i % c) * (tel ? 56 : 74) + Math.floor(i / c) * 20, y = sol + 6 - Math.floor(i / c) * 46; return IN(x, y, k.lignes - 2 + i * 0.09, pot(LIV[i % 4], 1), 'drop'); });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.entres - 0.3}">${IN(tel ? 80 : 190, tel ? 590 : 488, 0.1 + k.soir, perso('albert', tel ? 176 : 230), 'gauche')}`
        + IN(cx, tel ? 112 : 92, k.soir, pan('Le soir, les chiffres d’Albert', VI, 24), 'pop', { z: k.albert })
        + IN(tel ? 110 : 250, tel ? 400 : 240, k.albert, bulle(tel ? '20 agents, 41 changements,|9 000 lignes. Pas mal, non ?' : '20 agents, 41 changements,|9 000 lignes. Pas mal, non ?', JA, 'g', 22), 'pop', { z: k.pots })
        + tas + IN(cx, tel ? 112 : 92, k.pots, pan(tel ? 'C’est compter les pots|de peinture ouverts' : 'C’est compter les pots de peinture ouverts', RG, 25), 'stamp', { z: k.habiter - 1 })
        + IN(cx, tel ? 112 : 92, k.habiter - 1, pan(tel ? 'Compte les pièces où|l’on peut habiter' : 'Compte les pièces où l’on peut habiter', VE, 25), 'stamp')
        + IN(tel ? 240 : 480, tel ? 340 : 300, k.habiter - 0.8, maison(tel ? 360 : 400, 110, [U('phare'), '#6a6488', U('phare'), '#6a6488'], { toit: 40 }), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.entres - 0.3}">${IN(cx, tel ? 96 : 88, k.entres, pan('Ce qu’on compte', CY, 30), 'pop')}`
        + [[k.entres, 'Entrés', 'pas « ouverts »', VE, G(0, 40, K(0, 0, 0.62, maison(190, 100, [U('phare'), U('phare')], { toit: 40 })))], [k.cout, 'Le prix de chacun', 'les jetés compris', JA, G(-22, 16, piece(28)) + G(16, -4, piece(28)) + IN(44, 30, k.jetes, K(0, 0, 0.7, billet('#b3a08a')) + ko(14), 'stamp')], [k.semaines, 'Retirés après', 'à deux semaines', RG, R(-46, -34, 92, 72, '#fff6e6', `rx="8" ${ct(3)}`) + R(-46, -34, 92, 18, RG, ct(3)) + T(0, 18, '2 sem.', { s: 24, f: '#241040' }) + IN(46, 30, k.retirer, L('M12-6a16 16 0 1 0-4 20M12-6h-14M12-6v-14', O, 6), 'pop')]].map(([a, t1, t2, c, ico], i) => IN(tel ? 240 : 180 + i * 300, tel ? 210 + i * 162 : 300, a, cadre(tel ? 440 : 276, tel ? 148 : 320, c) + (tel ? G(-140, -4, ico) + G(68, -10, T(0, 0, t1, { s: 27, f: c, max: 270 }) + T(0, 36, t2, { s: 21, w: 600 })) : G(0, -44, ico) + T(0, 80, t1, { s: 27, f: c, max: 256 }) + T(0, 116, t2, { s: 21, w: 600 })), 'rise')).join('') + '</g>',
    };
  };

  /* 17. À toi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, cx = W / 2;
    const ry = (i) => (tel ? 360 + i * 98 : 262 + i * 82), rw = tel ? 452 : 700;
    const coupe = (t) => (tel ? [['1. Passer à 40 agents'], ['2. « Ne touche pas|au lockfile »'], ['3. Suspendre, régler le fichier,|repartir à 8']] : null);
    const rangee = (it, i) => { const txt = tel ? coupe()[i][0] : it.txt, deux = txt.includes('|'); return IN(cx, ry(i), it.a, R(-rw / 2, -38, rw, 76, U('ecran'), `rx="16" stroke="${[CY, RO, JA][i]}" stroke-width="4"`) + G(-rw / 2 + 40, 24, K(0, 0, 0.28, tramF(i))) + T(tel ? 4 : 10, deux ? -6 : 8, txt, { s: tel ? 21 : 25, max: rw - 150 }), 'gauche') + (it.on != null ? IN(cx + rw / 2 - 34, ry(i), it.on, ok(26), 'stamp') : '') + (it.mal != null ? IN(cx + rw / 2 - 34, ry(i), it.mal, ko(22), 'stamp') : ''); };
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.un - 0.4}">${IN(cx, tel ? 130 : 100, k.toi, giro('À toi', '', tel ? 240 : 260), 'drop', { z: k.coinces })}`
        + IN(cx, tel ? 130 : 100, k.coinces, pan(tel ? '9 entrés, 32 coincés' : '20 agents : 9 entrés, 32 coincés', RG, 26), 'stamp')
        + IN(cx, tel ? 360 : 280, 0.2, papier(tel ? 220 : 240, 160) + T(0, -34, 'lockfile', { s: 30, f: '#241040' }) + many(3, (i) => L(`M-80 ${-4 + i * 24}H${[60, 80, 30][i]}`, '#b3a08a', 8)), 'pop')
        + many(12, (i) => { const a = (i / 12) * Math.PI * 2; return IN(cx + Math.cos(a) * (tel ? 185 : 300), (tel ? 360 : 280) + Math.sin(a) * (tel ? 165 : 120), k.albert + i * 0.12, AMB('sway', 10, 0.5 + (i % 3) * 0.2, billet(i % 2 ? CR : '#ffd9a8'), i * 0.1), 'pop') + DRAW(`M${n(cx + Math.cos(a) * (tel ? 158 : 268))} ${n((tel ? 360 : 280) + Math.sin(a) * (tel ? 140 : 105))}L${n(cx + Math.cos(a) * (tel ? 122 : 140))} ${n((tel ? 360 : 280) + Math.sin(a) * (tel ? 90 : 70))}`, RG, 5, k.lockfile + i * 0.05, 0.3); })
        + IN(tel ? 240 : 110, tel ? 700 : 500, k.albert - 0.2, perso('albert', tel ? 150 : 180), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${k.un - 0.4}" data-z="${k.collisions - 2.4}">${IN(cx, tel ? 140 : 126, k.un - 0.4, cadre(tel ? 452 : 700, tel ? 130 : 100, '#c4caf0') + T(0, tel ? -8 : 10, tel ? '32 changements coincés|sur le même fichier.' : '32 changements coincés sur le même fichier.', { s: tel ? 24 : 28 }), 'pop')}${items.map(rangee).join('')}</g>`
        + `<g data-fx="fade" data-a="${k.collisions - 2.4}" data-z="${k.consigne - 0.3}">${IN(cx, tel ? 112 : 92, k.collisions - 2.2, pan('Deux fois plus d’agents…', JA, 28), 'pop', { z: k.collisions })}${IN(cx, tel ? 112 : 92, k.collisions, pan(tel ? '…environ 4 fois|plus de collisions' : '…à peu près 4 fois plus de collisions', RG, 27), 'stamp')}`
        + [[2, tel ? 120 : 250, '× 2 agents', CY, k.collisions - 1.8], [4, tel ? 355 : 690, '× 4 collisions', RG, k.collisions]].map(([q, x, t1, c, a]) => IN(x, tel ? 380 : 310, a, cadre(tel ? 216 : 360, 300, c) + many(q, (i) => { const px = (i % 2) * 90 - 45, py = q === 2 ? -30 : -76 + Math.floor(i / 2) * 110; return G(px, py, q === 2 ? C(0, 0, 32, '#e8e4ff', ct(3)) + R(-21, -12, 42, 19, '#241040', 'rx="6"') + C(-9, -3, 4, VE) + C(9, -3, 4, VE) : F('M0-34L9-10L36-18L15 0L34 22L6 14L-3 38L-11 12L-36 18L-15 0L-34-20L-8-12Z', JA, ct(3))); }) + T(0, 122, t1, { s: 26, f: c }), 'pop')).join('') + '</g>'
        + `<g data-fx="fade" data-a="${k.consigne - 0.3}">${IN(cx, tel ? 112 : 92, k.consigne, pan(tel ? 'Une consigne|ne suffit pas' : 'Une consigne ne suffit pas', RG, 28), 'pop', { z: k.donne })}`
        + IN(cx, tel ? 112 : 92, k.donne, pan(tel ? 'Donne-leur la ligne|avant de commencer' : 'Donne-leur la ligne avant de commencer', VE, 27), 'stamp')
        + IN(cx, tel ? 300 : 250, k.ligne - 2, papier(tel ? 260 : 300, 170) + T(0, -40, 'lockfile', { s: 30, f: '#241040' }) + L('M-96-8H70M-96 18H40', '#b3a08a', 8) + R(-104, 38, 208, 28, '#b6f5cf', 'rx="6"') + T(0, 58, '+ la ligne', { s: 20, f: '#14603c' }), 'pop')
        + many(8, (i) => { const x = tel ? 70 + (i % 4) * 113 : 130 + i * 100, y = tel ? 520 + Math.floor(i / 4) * 130 : 480; return DRAW(`M${cx} ${tel ? 390 : 340}Q${x} ${tel ? 400 : 345} ${x} ${y - (tel ? 100 : 112)}`, VE, 3.5, k.donne + 0.2 + i * 0.06, 0.6) + IN(x, y, k.ligne - 0.6 + i * 0.08, peintre(tel ? 92 : 104, LIV[i % 4], { ph: i * 0.1 }), 'rise'); }) + '</g>',
    };
  };

  /* 18. À retenir : les rames entrent une par une, Léon relit. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const cx = W / 2, sol = tel ? 600 : 460;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${IN(cx, tel ? 112 : 92, k.repart, pan('8 agents, 60 services', CY, 30), 'pop', { z: k.soir })}${IN(cx, tel ? 112 : 92, k.soir, pan(tel ? 'Les derniers entrent,|un par un' : 'Les derniers services entrent, un par un', VE, 26), 'pop')}`
        + many(8, (i) => IN((tel ? 75 : 190) + (i % 4) * (tel ? 110 : 195), (tel ? 235 : 205) + Math.floor(i / 4) * (tel ? 105 : 110), k.repart + i * 0.12, peintre(tel ? 80 : 92, LIV[i % 4], { ph: i * 0.15 }), 'drop', { z: k.soir - 0.3 }))
        + IN(cx, tel ? 440 : 400, k.couloir, R(tel ? -220 : -380, -16, tel ? 440 : 760, 32, CY, `rx="6" ${ct(3)}`) + T(0, 8, 'couloir : déjà peint', { s: 20, f: '#06302e' }), 'etire', { z: k.soir - 0.3 })
        + IN(cx, tel ? 500 : 454, k.chacun, pan('Chacun sa pièce', JA, 24), 'pop', { z: k.soir - 0.3 })
        + IN(tel ? 310 : 660, sol, k.file - 0.4, feu('v'), 'rise') + IN(tel ? 420 : 900, tel ? 600 : 520, k.leon - 1, perso('leon', tel ? 150 : 160), 'droite')
        + `<g data-fx="fade" data-a="${k.soir - 0.2}">${[0, 1, 2].map((i) => `<g data-id="f${i}">${voiture(tel ? 120 : 170, 80, i, { fen: 2, allume: true })}</g>`).join('')}</g>`
        + IN(tel ? 360 : 770, tel ? 400 : 270, k.leon, cadre(tel ? 150 : 180, 60, VE) + T(-20, 8, 'relu', { s: 26 }) + G(44, 0, ok(18)), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.retiens - 0.3}">${IN(cx, tel ? 118 : 100, k.retiens, giro('Retiens', '', tel ? 260 : 280), 'drop')}`
        + [[k.piece, 'Une pièce par agent', CY, G(0, 30, K(0, 0, 0.5, maison(170, 100, [CY, RO], { toit: 36 })))], [k.portes, 'Les portes|décidées avant', JA, G(0, 34, porte(76))], [k.pas, 'Pas plus d’agents que|ce que tu peux relire', RG, C(-6, -6, 30, 'none', 'stroke="#c4caf0" stroke-width="9"') + L('M16 16L38 38', '#c4caf0', 12)]].map(([a, t1, c, ico], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 260 + i * 160 : 310; return IN(x, y, a, cadre(tel ? 450 : 282, tel ? 140 : 280, c) + (tel ? G(-164, 0, ico) + T(50, t1.includes('|') ? -6 : 9, t1, { s: 24, max: 310 }) : G(0, -40, ico) + T(0, 66, t1, { s: 25, max: 262 })), 'rise'); }).join('') + '</g>',
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const g = $('f' + i); if (!g) continue; const pas = tel ? 130 : 190, a = pr(t, k.soir + i * 0.2, 1.2), b = pr(t, k.file + i * 1.1, 1, E.in); const avant = [0, 1, 2].filter((j) => j < i).reduce((s, j) => s + pas * pr(t, k.file + j * 1.1 + 0.4, 0.8), 0); const x = lerp(-250, (tel ? 210 : 540) - i * pas, a) + avant + b * (W + 100 - (tel ? 210 : 540)); g.setAttribute('transform', `translate(${n(x)} ${sol})`); }
      },
    };
  };

  /* 19. Trois lignes pour continuer. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 450 : 780, cx = W / 2;
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: IN(cx, tel ? 128 : 98, 0.1, giro('Pour aller plus loin', '', tel ? 400 : 480), 'drop')
        + items.map((x, i) => { const long = tel && x.titre.length > 30; return IN(cx, (tel ? 280 : 198) + i * (tel ? 134 : 100), x.a, `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -58 : -42, w, tel ? 116 : 84, U('ecran'), `rx="18" stroke="${[CY, JA, VI][i]}" stroke-width="4"`)}${G(-w / 2 + 40, 26, K(0, 0, 0.32, tramF(i)))}${T(30, tel ? -30 : -12, x.quoi, { s: 19, w: 700, f: [CY, JA, VI][i], max: w - 110 })}${T(30, tel ? (long ? 0 : 12) : 22, long ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, max: w - 110 })}</a>`, 'gauche'); }).join('')
        + IN(tel ? 240 : 480, tel ? 706 : 532, 0.4, voiture(tel ? 200 : 240, 50, 0, { fen: 4, allume: true }), 'gauche', { d: 2 }),
    };
  };

  for (const [titre, f] of Object.entries(plans)) plans[titre] = (c) => { const sc = f(c); return { ...sc, html: decor(c.W, c.H, c.tel) + sc.html }; };

  /* Le passage : une rame traverse le dépôt et découvre la scène suivante. */
  const dessus = ({ W, tel }) => ({
    tick(t, $) { $('aig-h')?.setAttribute('transform', `rotate(${n(120 + t / 40)})`); $('aig-m')?.setAttribute('transform', `rotate(${n(t * 1.6)})`); },
    html: G(W - (tel ? 40 : 62), tel ? 104 : 118, horloge(tel ? 22 : 34)) + `<linearGradient id="fp-f-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#080a1e" stop-opacity=".94"/><stop offset="1" stop-color="#080a1e" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="64" fill="url(#fp-f-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant || p >= 1) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const l = tel ? 300 : 420, x = lerp(-30, W + l + 30, E.io(p));
    clip.setAttribute('width', n(Math.max(0, x + 200))); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = K(-l / 2, H - 4, 1, voiture(l, tel ? 150 : 170, 0, { fen: tel ? 4 : 6, allume: true, num: 'Flotte d’agents' })) + `<rect x="${-l / 2 - 4}" y="0" width="8" height="${H}" fill="#ffd98a" opacity=".7"/>`; }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['flotte-parallele'] = { defs, dessus, plans, passage, dur: 0.85 };
})();
