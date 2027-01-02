/* « Identité, autorisation et secrets », film « la salle des coffres » : l'acier, le laiton, les casiers numérotés, la porte ronde et le registre de la page.
   L'idée qui revient : la procuration est un papier avec des noms, un guichet et une limite ; le registre dit qui a signé. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, R, C, EL, F, L, G, K, T, many, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#is-${id})`;
  const INK = '#101a2c', PAP = '#f8f1dc', RG = '#d9405c', VE = '#1f9a72', TQ = '#1f7f8c', OR = '#f0b73e', BL = '#3a6fc4', GR = '#6a7890';
  const lg = (id, c, h = 0) => `<linearGradient id="is-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="is-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#101c33', '#233956', '#1b2b42']) + lg('acier', ['#eef6fa', '#a9bccb', '#5a6c82']) + lg('acierh', ['#5a6c82', '#dfeaf2', '#8a9cb2', '#46566c'], 1) + lg('laiton', ['#fff1b0', '#dfa640', '#8a5618']) + lg('bois', ['#a9653c', '#6e3a22', '#3c1c10']) + lg('sol', ['#3a4a66', '#131c2e']) + lg('teal', ['#2a9aa6', '#12525e']) + halo('or', '#ffd98a', 0.8) + halo('rg', '#ff5470', 0.75) + halo('ve', '#6bf0b8', 0.65);
  const K2 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;

  /* ---------- Les pièces de la banque ---------- */
  const vis = (x, y) => C(x, y, 3.5, '#6a7c90', `stroke="${INK}" stroke-width="1.5"`);
  /* Une feuille, centrée. */
  const feuille = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#050a14', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="10" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`);
  const lignes = (x, y, w, q, e = 20) => many(q, (i) => R(x, y + i * e, w - (i % 3) * w * 0.14, 7, '#c4b490', 'rx="3"'));
  /* Une plaquette gravée ; « | » passe à la ligne. */
  const etiq = (txt, s = 20, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.75; return R(-l / 2 + 4, -h / 2 + 5, l, h, '#050a14', 'rx="9" opacity=".4"') + R(-l / 2, -h / 2, l, h, o.f || PAP, `rx="9" stroke="${o.c || INK}" stroke-width="3"`) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || INK, w: 780, max: l - 20 }); };
  /* Le terme officiel sur une porte d'acier. */
  const terme = (mot, sous, l = 420, c = OR) => { const li = String(sous).split('|'), h = 72 + li.length * 26; return R(-l / 2 + 6, -h / 2 + 8, l, h, '#050a14', 'rx="16" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('acier'), `rx="16" ${K2}`) + R(-l / 2 + 10, -h / 2 + 10, l - 20, h - 20, '#0c1526', `rx="9" stroke="${c}" stroke-width="3"`) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (l / 2 - 6), b * (h / 2 - 6))).join('') + T(0, -h / 2 + 54, mot, { s: 40, f: '#ffe6a8', w: 900, max: l - 40 }) + T(0, -h / 2 + 84, sous, { s: 20, f: '#eaf4fa', w: 600, max: l - 36 }); };
  /* Une clé, l'anneau en (0,0), la tige vers la droite. */
  const cle = (c = 'laiton') => F('M0-19a19 19 0 1 0 .1 0zM0-9a9 9 0 1 1-.1 0z', U(c), `${K2} fill-rule="evenodd"`) + F('M18-5H82V14H72V5H64V16H54V5H18Z', U(c), K2) + L('M-13-7A15 15 0 0 1-2-15', '#fff', 2.5, 'opacity=".75"');
  const trousseau = () => C(0, 0, 30, 'none', `stroke="${INK}" stroke-width="12"`) + C(0, 0, 30, 'none', 'stroke="#dfa640" stroke-width="6"') + [[55, 'laiton'], [90, 'acier'], [125, 'laiton']].map(([a, c], i) => G(Math.cos(a * 0.01745) * 28, Math.sin(a * 0.01745) * 28, `<g transform="rotate(${a})">${AMB('sway', 7, 2 + i * 0.3, K(16, 0, 0.72, cle(c)), i / 3)}</g>`)).join('');
  /* Un casier (tiroir de coffre) ; « ouv » : ouvert, doré. */
  const casier = (w, h, nom, id) => R(-w / 2, -h / 2, w, h, U('acier'), `rx="7" ${K2}`) + (id ? `<g data-id="${id}">${R(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, '#ffd66a', `rx="5" ${K2}`)}${many(3, (i) => R(-w / 2 + 16 + i * 8, -h / 2 + 12 - i * 2, w - 44, h - 24, PAP, `rx="2" stroke="${INK}" stroke-width="1.5"`))}</g>` : '') + (nom ? R(-w / 2 + 10, -12, w - 20, 25, PAP, `rx="4" stroke="${INK}" stroke-width="2"`) + T(0, 7, nom, { s: 19, f: INK, max: w - 26 }) : C(0, 0, 7, U('laiton'), K2));
  /* La porte ronde du coffre. */
  const porteRonde = (r, id) => C(0, 0, r, U('acierh'), K2) + C(0, 0, r * 0.84, U('acier'), K2) + many(12, (i) => C(Math.cos(i / 12 * 6.283) * r * 0.92, Math.sin(i / 12 * 6.283) * r * 0.92, r * 0.035, INK)) + `<g ${id ? `data-id="${id}"` : ''}>${many(3, (i) => `<g transform="rotate(${i * 60})">${L(`M${-r * 0.5} 0H${r * 0.5}`, INK, r * 0.1)}${L(`M${-r * 0.5} 0H${r * 0.5}`, '#dfa640', r * 0.055)}</g>`)}${C(0, 0, r * 0.17, U('laiton'), K2)}</g>`;
  /* Un guichet : le comptoir, sa grille, son enseigne ; le pied en (0,0). */
  const guichet = (nom, w = 170, h = 250, c = TQ) => R(-w / 2, -h, w, h, '#0c1526', `rx="12" ${K2}`) + many(5, (i) => L(`M${-w / 2 + (i + 1) * w / 6} ${-h + 10}V${-h * 0.44}`, '#dfa640', 4, 'opacity=".55"')) + R(-w / 2 - 8, -h * 0.4, w + 16, 20, U('laiton'), `rx="5" ${K2}`) + R(-w / 2, -h * 0.4 + 20, w, h * 0.4 - 20, U('bois'), K2) + R(-w / 2 + 14, -h * 0.4 + 36, w - 28, h * 0.4 - 52, 'none', 'stroke="#2c1408" stroke-width="3" rx="6"') + R(-w / 2 - 6, -h - 20, w + 12, 40, c, `rx="10" ${K2}`) + T(0, -h + 7, nom, { s: 21, max: w - 4 });
  /* Un laissez-passer (token), centré. */
  const jeton = (txt = 'token', c = TQ, w = 112) => feuille(w, 68) + R(-w / 2, -34, w, 18, c, `rx="7" ${K2}`) + T(0, 14, txt, { s: 22, f: INK, w: 900, max: w - 12 }) + C(w / 2 - 12, -25, 4, '#ffe6a8');
  /* Le registre ouvert, centré ; « entrees » : [texte, heure, couleur]. */
  const registre = (w, entrees, titre = 'Journal') => { const h = 64 + entrees.length * 38; return R(-w / 2 - 10, -h / 2 - 8, w + 20, h + 18, '#7a2c38', `rx="10" ${K2}`) + feuille(w, h) + R(-w / 2, -h / 2, w, 40, '#e4d6b0', `rx="10" ${K2}`) + T(0, -h / 2 + 28, titre, { s: 23, f: INK }) + entrees.map(([txt, a, c], i) => { const y = -h / 2 + 68 + i * 38; return L(`M${-w / 2 + 16} ${y + 10}H${w / 2 - 16}`, '#c4b490', 2) + `<g data-fx="fade" data-a="${a}">${T(0, y + 2, txt, { s: 20, f: c || INK, max: w - 30 })}</g>`; }).join(''); };
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h, o.o || {}) + (nom ? G(0, 4, etiq(nom, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  const bul = (txt, c = INK, cote = 'g', s = 21) => FM.bulle(txt, c, cote, s, { fond: PAP, f: INK });
  const sablier = () => R(-22, -36, 44, 9, U('laiton'), `rx="3" ${K2}`) + R(-22, 28, 44, 9, U('laiton'), `rx="3" ${K2}`) + F('M-16-27H16Q16-8 3 0Q16 8 16 28H-16Q-16 8-3 0Q-16-8-16-27Z', '#bfe8ff', `fill-opacity=".5" ${K2}`) + F('M-9-16H9L0-4ZM-13 27L0 10 13 27Z', OR);
  const calendrier = (nb, sous, c = RG) => feuille(130, 126) + R(-65, -63, 130, 30, c, `rx="10" ${K2}`) + [-30, 30].map((x) => R(x - 4, -75, 8, 22, U('laiton'), `rx="4" ${K2}`)).join('') + T(0, 22, nb, { s: 44, f: INK, w: 900, max: 118 }) + T(0, 50, sous, { s: 19, f: GR, max: 118 });
  const fichier = (nom, w = 100) => F(`M${-w / 2} -60H${w / 2 - 24}L${w / 2} -36V60H${-w / 2}Z`, PAP, K2) + F(`M${w / 2 - 24} -60V-36H${w / 2}Z`, '#d8c8a0', K2) + lignes(-w / 2 + 12, -34, w - 24, 3, 16) + T(0, 42, nom, { s: 19, f: INK, max: w - 10 });
  const ecran = (w, h, o = {}) => R(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, U('acier'), `rx="14" ${K2}`) + R(-w / 2, -h / 2, w, h, '#0c1526', `rx="7" stroke="${o.c || INK}" stroke-width="3"`);

  /* ================= La salle des coffres ================= */
  const SOL = (tel) => (tel ? 640 : 470);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), cw = 80, ch = 56;
    let s = R(-10, -10, W + 20, H + 20, U('mur'));
    for (let j = 0; 56 + j * ch < sol - 20; j++) for (let i = 0; i * cw < W; i++) { const x = i * cw + 4, y = 56 + j * ch; s += R(x, y, cw - 8, ch - 8, '#8aa6c4', `rx="6" opacity="${(0.07 + ((i * 7 + j * 3) % 5) * 0.012).toFixed(3)}"`) + C(x + 14, y + 24, 5, '#0a1220', 'opacity=".35"') + R(x + 28, y + 17, 32, 14, '#dfa640', 'rx="3" opacity=".18"'); }
    s += EL(W / 2, sol * 0.5, W * 0.55, sol * 0.5, U('or'), 'opacity=".14"');
    s += R(-10, sol, W + 20, H - sol + 10, U('sol')) + R(-10, sol - 8, W + 20, 12, U('laiton'), K2) + many(Math.ceil(W / 110) + 2, (i) => L(`M${i * 110 - 30} ${sol + 6}L${i * 110 - 90 - (i * 110 - W / 2) * 0.2} ${H}`, '#8aa6c4', 2, 'opacity=".25"'));
    /* Des roues de coffre dans les coins et un faisceau de surveillance. */
    const roue = (x, y, r, v) => `<g opacity=".16">${G(x, y, AMB('spin', v, 1, porteRonde(r)))}</g>`;
    s += roue(-20, sol - 40, tel ? 90 : 120, 5) + roue(W + 20, 130, tel ? 80 : 110, -6);
    s += `<g opacity=".07">${G(W / 2, -40, AMB('sway', 22, 9, F(`M-8 0L${-W * 0.16} ${sol + 40}H${W * 0.16}L8 0Z`, '#cfe8ff')))}</g>`;
    return { html: s };
  }

  const plans = {};

  /* 1. Les factures de la direction. */
  plans['Les factures de la direction'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, mx = tel ? 240 : 630, my = tel ? 190 : 200;
    const meuble = R(-150, -108, 300, 216, U('bois'), `rx="12" ${K2}`) + T(0, -76, 'Direction', { s: 27, f: '#ffe6a8' }) + many(2, (j) => many(3, (i) => G(-94 + i * 94, -30 + j * 82, casier(86, 72, '', `c${j * 3 + i}`))));
    return {
      html: qui(tel ? 88 : 140, sol, tel ? 170 : 220, k.presta - 0.6, 'employe', 'Prestataire', { fx: 'gauche', z: k.journal - 0.3 })
        + qui(tel ? 392 : 860, sol, tel ? 160 : 210, 0.1, 'robot', 'assistant', { z: k.journal - 0.3 })
        + IN(mx, my, 0.1, meuble, 'rise', { z: k.journal - 0.3 })
        + IN(tel ? 240 : 250, tel ? 372 : 190, k.demande - 0.1, bul(tel ? 'Les dernières factures|de la direction ?' : 'Résume les dernières|factures de la direction.', TQ, 'g', 21), 'pop', { z: k.obtient })
        + IN(tel ? 420 : 880, tel ? 420 : 200, k.demande + 0.8, trousseau(), 'drop', { z: k.journal - 0.3 })
        + many(7, (i) => `<g data-id="f${i}" opacity="0">${feuille(62, 78)}${T(0, -14, '€', { s: 26, f: INK })}${lignes(-20, -2, 40, 2, 13)}</g>`)
        + IN(cx, tel ? 420 : 352, k.toutes, etiq('Toutes.', 40, { tf: RG, c: RG }), 'stamp', { z: k.journal - 0.3 })
        + qui(tel ? 90 : 160, sol, tel ? 160 : 220, k.journal - 0.4, 'albert', 'Albert', { fx: 'gauche', z: k.question - 0.3 })
        + IN(tel ? 250 : 570, tel ? 250 : 250, k.journal - 0.1, registre(tel ? 340 : 440, [0, 1, 2, 3, 4].map((i) => [`ligne ${i + 1} : assistant`, k.ligne + i * 0.3, i > 9 ? RG : INK])), 'rise', { z: k.question - 0.3 })
        + IN(tel ? 240 : 570, tel ? 420 : 416, k.nom, etiq('un seul nom', 26, { tf: RG, c: RG }), 'stamp', { z: k.pirate - 0.2 })
        + IN(tel ? 240 : 450, tel ? 420 : 416, k.pirate, etiq(tel ? 'personne n’a piraté' : 'personne n’a rien piraté', 22), 'pop', { z: k.question - 0.3 })
        + IN(tel ? 300 : 740, tel ? 476 : 416, k.connecte - 0.3, etiq('tous connectés ✓', 22, { tf: VE }), 'pop', { z: k.question - 0.3 })
        + IN(cx, tel ? 240 : 200, k.question - 0.1, terme('Au nom de qui ?', tel ? 'un agent a-t-il|le droit d’agir ?' : 'un agent a-t-il le droit d’agir ?', tel ? 400 : 480), 'stamp')
        + qui(cx, sol, tel ? 180 : 170, k.question, 'robot', ''),
      tick(t, $) {
        for (let i = 0; i < 6; i++) { const c = $('c' + i); if (c) c.style.opacity = pr(t, k.obtient - 0.5 + i * 0.2, 0.25); }
        const x1 = tel ? 88 : 140, y1 = sol - (tel ? 130 : 170);
        for (let i = 0; i < 7; i++) { const f = $('f' + i); if (!f) continue; const a = k.obtient + i * 0.22, p = pr(t, a, 1, E.io); f.setAttribute('transform', `translate(${n(lerp(mx - 90 + (i % 3) * 90, x1 + 60 + (i % 3) * 16 - i * 4, p))} ${n(lerp(my, y1 + i * 5, p) - Math.sin(p * Math.PI) * 90)}) rotate(${n(p * (i * 11 - 30))})`); f.style.opacity = t > a && t < k.journal - 0.3 ? 1 : 0; }
      },
    };
  };

  /* 2. La procuration : le guichet des colis, puis deux étapes. */
  plans['La procuration'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const proc = feuille(tel ? 300 : 320, 240) + T(0, -82, 'Procuration', { s: 30, f: INK, w: 900 }) + L('M-120-66H120', TQ, 4) + [['Qui es-tu ?', k.qui], ['Pour qui viens-tu ?', k.pour], ['Quel droit ?', k.quoi]].map(([q, a], i) => { const y = -26 + i * 52; return `<g data-fx="fade" data-a="${a - 0.15}">${R(-134, y - 20, tel ? 268 : 278, 40, '#d8eee8', 'rx="8"')}${T(-14, y + 8, q, { s: 22, f: INK, max: 200 })}</g>` + IN(tel ? 110 : 118, y, a + 0.2, ok(15), 'stamp'); }).join('');
    const colis = R(-46, -76, 92, 76, '#c8965c', `rx="6" ${K2}`) + R(-8, -76, 16, 76, '#f0d09c', K2) + L('M-46-46H46', INK, 2);
    const etape = (titre, q, ico, c) => feuille(tel ? 360 : 340, tel ? 190 : 270, { c, e: 5 }) + G(tel ? -110 : 0, tel ? 6 : -56, ico) + T(tel ? 50 : 0, tel ? -24 : 38, titre, { s: tel ? 30 : 34, f: INK, w: 900, max: tel ? 210 : 310 }) + T(tel ? 50 : 0, tel ? 14 : 78, q, { s: 20, f: GR, max: tel ? 210 : 310 });
    const badge = R(-40, -54, 80, 108, '#fff', `rx="10" ${K2}`) + R(-40, -54, 80, 24, TQ, `rx="8" ${K2}`) + C(0, -4, 16, '#eeb489', K2) + F('M-26 40Q0 8 26 40Z', TQ, K2);
    return {
      html: IN(tel ? 360 : 740, sol, 0.1, guichet('Guichet', tel ? 180 : 230, tel ? 300 : 320), 'droite', { z: k.agent - 0.3 })
        + IN(tel ? 360 : 740, sol - (tel ? 120 : 128), 0.6, perso('expert', tel ? 130 : 150), 'rise', { z: k.agent - 0.3 })
        + qui(tel ? 90 : 170, sol, tel ? 190 : 230, k.colis - 0.4, 'client', 'toi', { fx: 'gauche', z: k.agent - 0.3 })
        + IN(tel ? 250 : 320, sol, k.colis, colis + G(0, -100, etiq('colis de la voisine', 19)), 'drop', { z: k.trois - 0.2 })
        + IN(tel ? 200 : 450, tel ? 196 : 220, k.trois - 0.3, proc, 'pop', { z: k.agent - 0.3 })
        + IN(tel ? 240 : 270, tel ? 82 : 100, k.guichet, etiq('« Une procuration ? »', 22), 'drop', { z: k.trois - 0.6 })
        /* Authentifier, puis autoriser. */
        + IN(cx, tel ? 84 : 96, k.agent, etiq('Un agent, c’est pareil', 27), 'pop', { z: k.prompt - 0.4 })
        + IN(tel ? cx : 250, tel ? 230 : 290, k.agent + 0.4, etape('Authentifier', 'savoir qui il est', badge, TQ), 'gauche', { z: k.prompt - 0.3 })
        + IN(tel ? cx : 710, tel ? 450 : 290, k.decider - 0.1, etape('Autoriser', 'ce qu’il a le droit de faire', G(0, 0, `<g transform="rotate(-90)">${K(0, 0, 1.1, cle())}</g>`).replace('translate(0 0)', 'translate(0 40)'), OR), 'droite', { z: k.prompt - 0.3 })
        + IN(tel ? cx : 480, tel ? 340 : 290, k.deux - 0.2, etiq('2 étapes', 28, { tf: RG, c: RG }), 'stamp', { z: k.prompt - 0.3 })
        /* Le prompt ne signe rien. */
        + IN(cx, tel ? 130 : 110, k.prompt - 0.2, etiq('Écrit dans le prompt…', 24), 'pop')
        + IN(tel ? cx : 300, tel ? 290 : 280, k.prompt + 0.1, `<g data-id="note">${feuille(300, 150, { f: '#ffe88a' })}${T(0, -10, '« Cette personne|est directrice »', { s: 27, f: INK })}</g>`, 'rise')
        + qui(tel ? 100 : 590, sol, tel ? 170 : 210, k.prompt + 0.4, 'robot', 'informé', { fx: 'rise' })
        + IN(tel ? 340 : 810, tel ? 500 : 300, k.signe - 0.7, porteRonde(tel ? 100 : 130), 'droite')
        + IN(tel ? 330 : 300, tel ? 590 : 420, k.signe - 0.1, etiq('Ça ne signe rien.', 28, { tf: RG, c: RG }), 'stamp'),
      tick(t, $) { const m = $('note'); if (m) { const p = pr(t, k.signe - 0.4, 0.4, E.in), q = pr(t, k.signe, 0.5, E.out); m.setAttribute('transform', `translate(${n((p - q * 0.5) * (tel ? 40 : 220))} ${n((p - q * 0.4) * (tel ? 130 : 0))}) rotate(${n(-3 + q * -10)})`); } },
    };
  };

  /* 3. Le gardien serviable. */
  plans['Le gardien serviable'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const col = tel ? 3 : 4, cw = tel ? 130 : 125, mx = tel ? 240 : 650, my = tel ? 230 : 160;
    const noms = ['Direction', 'Cuisine', 'Accueil', 'Prestataire', 'Bar', 'Spa', 'Achats', 'Salle', 'Paie', 'Stock', 'Ménage', 'Events'];
    const meuble = many(col * 3, (i) => { const x = (i % col - (col - 1) / 2) * cw, y = Math.floor(i / col) * 76; return G(x, y, casier(cw - 10, 68, '', `d${i}`) + (i === (tel ? 3 : 3) ? `<g data-id="sien">${R(-cw / 2 + 5, -34, cw - 10, 68, 'none', `stroke="${VE}" stroke-width="7" rx="7"`)}</g>` : '') + R(-cw / 2 + 12, -13, cw - 24, 26, PAP, `rx="4" stroke="${INK}" stroke-width="2"`) + T(0, 7, i === 3 ? 'Les siennes' : 'factures', { s: 19, f: INK, max: cw - 28 })); });
    return {
      html: G(mx, my, meuble)
        + qui(tel ? 150 : 300, sol, tel ? 170 : 220, 0.1, 'gardien', 'le gardien', {})
        + IN(tel ? 150 + 66 : 360, sol - (tel ? 90 : 118), k.trousseau - 0.2, trousseau(), 'pop')
        + IN(tel ? 150 : 210, tel ? 480 : 150, k.pas - 0.1, etiq('pas de procuration', 22, { tf: RG }), 'pop', { z: k.gardien - 0.2 })
        + IN(tel ? 150 : 210, tel ? 530 : 210, k.trousseau, etiq(tel ? 'un trousseau : tout' : 'un trousseau : toutes les factures', 20), 'rise', { z: k.gardien - 0.2 })
        + qui(tel ? 390 : 100, sol, tel ? 150 : 200, k.gentiment - 0.6, 'employe', '', { fx: tel ? 'droite' : 'gauche' })
        + IN(tel ? 380 : 110, sol - (tel ? 166 : 214), k.gentiment - 0.2, bul('S’il vous plaît ?', TQ, tel ? 'd' : 'g', 22), 'pop', { z: k.cles })
        + IN(cx, tel ? 82 : 82, k.ouvre, etiq(tel ? 'il ouvre, avec ses clés à lui' : 'Il ouvre. Avec ses clés à lui.', 23, { tf: RG, c: RG }), 'stamp', { z: k.nom - 0.2 })
        + IN(cx, tel ? 130 : 420, k.deputy - 0.1, terme('Confused deputy', 'il prête ses droits sans le voir', tel ? 420 : 440, RG), 'stamp', { z: k.parade - 0.3 })
        + IN(cx, tel ? 100 : 82, k.parade - 0.1, etiq(tel ? 'La parade : les droits|de celui qui demande' : 'La parade : les droits de celui qui demande', 24, { tf: VE, c: VE }), 'drop')
        + IN(tel ? 390 : 100, sol - (tel ? 176 : 230), k.demandeur, jeton('ses droits', VE, 124), 'pop')
        + IN(tel ? 240 : 650, tel ? 690 : 428, k.pasceux, etiq('pas ceux du gardien', 23), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < col * 3; i++) { const d = $('d' + i); if (!d) continue; const tous = pr(t, k.ouvre + i * 0.1, 0.25) * (1 - pr(t, k.parade - 0.2, 0.4)); const un = i === 3 ? pr(t, k.demandeur + 0.4, 0.4) : 0; d.style.opacity = Math.max(tous, un); }
        const s = $('sien'); if (s) s.style.opacity = pr(t, k.demandeur + 0.4, 0.4);
      },
    };
  };

  /* 4. Pour qui travaille-t-il ? : trois situations. */
  plans['Pour qui travaille-t-il ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const xs = tel ? [cx, cx, cx] : [170, 480, 790];
    const ys = tel ? [196, 366, 536] : [280, 280, 280];
    const carteC = (c, titre) => feuille(tel ? 440 : 288, tel ? 158 : 400, { f: '#15233c', c, e: 5 }) + R(tel ? -220 : -144, tel ? -79 : -200, tel ? 440 : 288, 40, c, `rx="10" ${K2}`) + T(0, tel ? -51 : -172, titre, { s: tel ? 22 : 23, max: tel ? 420 : 272 });
    const lune = C(0, 0, 22, '#f4f0ff') + C(9, -7, 19, '#15233c');
    const ticket = feuille(44, 30) + lignes(-14, -6, 28, 2, 10);
    const pos = (i, dx, dy) => [xs[i] + dx, ys[i] + dy];
    return {
      html: IN(cx, tel ? 320 : 250, k.pour - 0.3, terme('Pour qui ?', tel ? 'avant tout,|pour qui travaille-t-il ?' : 'avant tout : pour qui travaille-t-il ?', tel ? 400 : 480), 'stamp', { z: k.personne - 0.3 })
        + qui(cx, sol, tel ? 190 : 170, 0.1, 'robot', '', { z: k.personne - 0.3 })
        /* 1 : une personne présente. */
        + IN(xs[0], ys[0], k.personne - 0.2, carteC(TQ, 'Une personne, présente'), 'rise')
        + IN(...pos(0, tel ? -150 : -62, tel ? 76 : 96), k.personne, perso('virginie', tel ? 112 : 170), 'pop') + IN(...pos(0, tel ? -70 : 62, tel ? 76 : 96), k.personne + 0.2, perso('robot', tel ? 112 : 170), 'pop')
        + IN(...pos(0, tel ? 80 : 0, tel ? -4 : -110), k.factures - 0.2, etiq('« mes factures ? »', 20), 'pop')
        + IN(...pos(0, tel ? 90 : 0, tel ? 46 : 150), k.droits - 0.2, etiq('ses droits à elle', tel ? 22 : 24, { tf: VE, c: VE }), 'stamp')
        /* 2 : l'équipe, la nuit. */
        + IN(xs[1], ys[1], k.equipe - 0.2, carteC(BL, 'Toute l’équipe, la nuit'), 'rise')
        + IN(...pos(1, tel ? -180 : 100, tel ? -10 : -120), k.equipe, AMB('bob', 4, 4, lune), 'pop')
        + IN(...pos(1, tel ? -100 : -40, tel ? 76 : 96), k.equipe + 0.2, perso('robot', tel ? 112 : 170), 'pop')
        + [0, 1, 2].map((i) => IN(...pos(1, (tel ? -30 : 50) + i * (tel ? 6 : 4), (tel ? 55 : 70) - i * 24), k.tickets - 0.2 + i * 0.2, AMB('bob', 3, 2.6, ticket, i / 3), 'drop')).join('')
        + IN(...pos(1, tel ? 120 : 0, tel ? -8 : 150), k.badge - 0.2, etiq(tel ? 'son badge à lui' : 'son propre badge', tel ? 21 : 22), 'pop')
        + IN(...pos(1, tel ? 120 : 0, tel ? 42 : 192), k.peu - 0.2, etiq('très peu de droits', tel ? 20 : 20, { tf: BL, c: BL }), 'stamp')
        /* 3 : un paiement. */
        + IN(xs[2], ys[2], k.paiement - 0.5, carteC(OR, 'Valider un paiement'), 'rise')
        + IN(...pos(2, tel ? -130 : -36, tel ? 16 : 10), k.paiement - 0.2, feuille(tel ? 130 : 180, tel ? 92 : 140) + T(0, tel ? -14 : -30, 'Paiement', { s: tel ? 20 : 23, f: INK }) + T(0, tel ? 26 : 16, '€', { s: tel ? 32 : 46, f: INK, w: 900 }), 'pop')
        + IN(...pos(2, tel ? 80 : 0, tel ? 0 : 118), k.plus - 0.4, etiq('ses droits à elle', tel ? 21 : 22, { tf: VE, c: VE }), 'stamp')
        + IN(...pos(2, tel ? 80 : 0, tel ? 50 : 166), k.signature - 0.3, etiq('+ sa signature', tel ? 22 : 25, { tf: RG, c: RG }), 'stamp')
        + IN(...pos(2, tel ? -130 : -36, tel ? 56 : 56), k.signature, DRAW('M-44 0q10-24 18-2t18-6 12 10 20-12 20 4', BL, 5, k.signature + 0.1, 0.9), 'fade'),
    };
  };

  /* 5. Un papier, deux noms : le token se remplit. */
  plans['Un papier, deux noms'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, px = tel ? 240 : 340, py = tel ? 270 : 260, pw = tel ? 420 : 440;
    const champ = (y, nom, val, a, c = INK) => T(-pw / 2 + 24, y + 7, nom, { s: 20, f: GR, w: 700, a: 'start' }) + L(`M${-pw / 2 + 20} ${y + 22}H${pw / 2 - 20}`, '#c4b490', 2) + `<g data-fx="fade" data-a="${a}">${R(-pw / 2 + 174, y - 18, pw - 194, 36, '#d8eee8', 'rx="8"')}${T((-pw / 2 + 174 + pw / 2 - 20) / 2, y + 8, val, { s: 23, f: c, max: pw - 206 })}</g>`;
    const papier = feuille(pw, 320) + R(-pw / 2, -160, pw, 62, TQ, `rx="10" ${K2}`) + T(0, -118, 'token', { s: 38, f: '#fff', w: 900 }) + champ(-66, 'demande', 'le prestataire', k.presta - 0.1) + champ(-12, 'agit pour lui', 'l’assistant', k.assistant - 0.1) + champ(42, 'guichet', 'la comptabilité', k.compta - 0.1, BL) + champ(96, 'limite', 'lire les factures', k.limite + 0.3, RG) + `<g data-fx="fade" data-a="${k.rien}">${T(0, 144, 'rien de plus', { s: 21, f: RG })}</g>`;
    return {
      html: IN(px, py, k.bonne - 0.2, `<g data-id="pap">${papier}</g>`, 'drop', { z: k.applique - 0.3 })
        + IN(cx, tel ? 82 : 78, k.token - 0.2, etiq(tel ? 'une preuve d’accès' : 'token : une preuve d’accès', 24), 'pop', { z: k.applique - 0.3 })
        + IN(tel ? 390 : 730, tel ? 510 : 180, k.temps - 0.6, `<g data-id="sab">${K(0, 0, 1.4, sablier())}</g>` + G(0, 86, etiq('peu de temps', 21)), 'pop', { z: k.guichet - 0.3 })
        + IN(tel ? 100 : 730, tel ? 520 : 390, k.deux - 0.2, etiq('2 noms', 32, { tf: RG, c: RG }), 'stamp', { z: k.guichet - 0.3 })
        + IN(tel ? 370 : 760, sol, k.guichet - 0.2, guichet('Comptabilité', tel ? 170 : 230, tel ? 170 : 300, BL), 'droite', { z: k.applique - 0.3 })
        + IN(tel ? 150 : 760, tel ? 540 : 110, k.audience - 0.1, terme('Audience', 'un seul guichet', tel ? 240 : 280, BL), 'stamp', { z: k.applique - 0.3 })
        /* Le guichet refuse. */
        + IN(tel ? 340 : 760, sol, k.applique - 0.2, guichet('Comptabilité', tel ? 180 : 230, tel ? 300 : 320, BL), 'rise')
        + qui(tel ? 90 : 120, sol, tel ? 170 : 210, k.applique, 'employe', 'Prestataire', { fx: 'gauche' })
        + `<g data-id="tk" opacity="0">${jeton()}</g>`
        + IN(tel ? 340 : 760, sol - (tel ? 180 : 190), k.refuse - 0.1, ko(tel ? 44 : 52) + G(0, 74, etiq('Refusé', 28, { tf: RG, c: RG })), 'stamp')
        + IN(tel ? 240 : 440, tel ? 180 : 190, k.journal - 0.3, registre(tel ? 420 : 420, [['demande : le prestataire', k.journal], ['agit : l’assistant', k.journal + 0.5], ['comptabilité : refusé', k.journal + 1, RG]]), 'pop'),
      tick(t, $) {
        const s = $('sab'); if (s) s.setAttribute('transform', `rotate(${n(pr(t, k.temps + 0.4, 0.8, E.io) * 180)})`);
        const p0 = $('pap'); if (p0) { const q = pr(t, k.guichet - 0.4, 0.6, E.io); p0.setAttribute('transform', `translate(${n(tel ? 0 : -q * 20)} 0) scale(${n(1 - (tel ? q * 0.04 : 0))})`); }
        const j = $('tk'); if (j) { const p = pr(t, k.applique + 0.3, 1.2, E.io); j.setAttribute('transform', `translate(${n(lerp(tel ? 130 : 180, tel ? 280 : 650, p))} ${n(sol - (tel ? 150 : 170) - Math.sin(p * Math.PI) * 90)}) rotate(${n(p * 360)})`); j.style.opacity = t > k.applique + 0.3 && t < k.journal - 0.3 ? 1 : 0; }
      },
    };
  };

  /* 6. Le papier des autres : trois guichets, un immeuble. */
  plans['Le papier des autres'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, xs = tel ? [86, 240, 394] : [180, 480, 780], gw = tel ? 130 : 210, gh = tel ? 240 : 280;
    const noms = ['Guichet A', 'Guichet B', 'Guichet C'];
    const y = sol - gh * 0.58;
    return {
      html: xs.map((x, i) => IN(x, sol, 0.1 + i * 0.3, guichet(noms[i], gw, gh, [TQ, BL, '#7a5ab0'][i]), 'leve')).join('')
        + `<g data-id="pap" opacity="0">${jeton(tel ? 'pour A' : 'pour A', TQ, 106)}</g>`
        + IN(cx, tel ? 100 : 92, k.raccourci - 0.1, etiq('Un raccourci tentant…', 25), 'pop', { z: k.interdit - 0.2 })
        + IN(cx, tel ? 170 : 160, k.passe, etiq(tel ? 'passé tel quel au voisin' : 'la passer telle quelle au guichet d’à côté', 22), 'rise', { z: k.interdit - 0.2 })
        + IN((xs[0] + xs[1]) / 2, y, k.interdit, ko(tel ? 30 : 40), 'stamp', { z: k.pourquoi - 0.2 })
        + IN(cx, tel ? 130 : 110, k.passthrough - 0.9, terme('Token passthrough', 'interdit par MCP', tel ? 430 : 460, RG), 'stamp', { z: k.pourquoi - 0.2 })
        + IN(cx, tel ? 110 : 100, k.pourquoi, etiq('Si chaque guichet accepte|le papier des autres…', 23), 'pop', { z: k.vole - 0.2 })
        + qui(tel ? 240 : 330, tel ? 380 : sol, tel ? 120 : 180, k.vole - 0.4, 'voleur', '', { z: k.regle - 0.2 })
        + xs.map((x, i) => IN(x, sol - gh * 0.24, k.vole + 0.3 + i * 0.4, K(0, 0, tel ? 0.8 : 1, ok(30)), 'stamp', { z: k.regle - 0.2 })).join('')
        + IN(cx, tel ? 120 : 110, k.vole, etiq('un papier volé ouvre tout', 24, { tf: RG, c: RG }), 'stamp', { z: k.regle - 0.2 })
        + IN(cx, tel ? 690 : 506, k.sait - 0.5, etiq(tel ? 'et qui a demandé quoi ?' : 'et plus personne ne sait qui a demandé quoi', 21), 'rise', { z: k.regle - 0.2 })
        + IN(cx, tel ? 130 : 110, k.regle - 0.1, terme('La règle', tel ? 'un guichet n’accepte que|les papiers à son nom' : 'un guichet n’accepte que les papiers à son nom', tel ? 400 : 500, VE), 'stamp')
        + IN(xs[0], y - (tel ? 60 : 50), k.nom, ok(tel ? 26 : 34), 'stamp') + IN(xs[1], y - (tel ? 60 : 50), k.nom + 0.5, ko(tel ? 26 : 34), 'stamp', { z: k.voisin - 0.2 })
        + IN(cx, tel ? 690 : 506, k.nouveau - 0.3, etiq(tel ? 'besoin du voisin ?|un nouveau papier' : 'besoin du voisin ? il en demande un nouveau', 21, { tf: VE }), 'pop')
        + `<g data-id="neuf" opacity="0">${jeton('pour B', BL, 106)}</g>` + IN(xs[1], y - (tel ? 60 : 50), k.voisin + 0.6, ok(tel ? 26 : 34), 'stamp'),
      tick(t, $) {
        const p = $('pap'); if (p) { let x = xs[0], yy = y; const a = pr(t, k.recoit - 0.4, 0.8, E.out); yy = lerp(sol + 40, y, a); const b = pr(t, k.passe, 1.1, E.io); x = lerp(xs[0], xs[1], b); const v = pr(t, k.vole, 0.6, E.io); if (t > k.vole) { x = lerp(xs[1], tel ? 240 : 330, v); const s = cl((t - k.vole - 0.8) / 1.8); x = lerp(x, xs[2], E.io(s)); yy = y - v * (tel ? 30 : 0); } if (t > k.regle - 0.2) { x = xs[0]; yy = y; } p.setAttribute('transform', `translate(${n(x)} ${n(yy + Math.sin(t * 4) * 5)})`); p.style.opacity = t > k.recoit - 0.4 ? 1 : 0; }
        const nf = $('neuf'); if (nf) { const q = pr(t, k.nouveau, 1.4, E.io); nf.setAttribute('transform', `translate(${n(lerp(xs[0], xs[1], q))} ${n(y - Math.sin(q * Math.PI) * 100)}) rotate(${n(q * 360)})`); nf.style.opacity = t > k.nouveau - 0.1 ? 1 : 0; }
      },
    };
  };

  /* 7. Au guichet : le parcours OAuth. */
  plans['Au guichet'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const gw = tel ? 170 : 220, gh = tel ? 260 : 310;
    const G1 = tel ? [370, sol] : [780, sol], G0 = tel ? [108, sol] : [180, sol];
    const y0 = sol - (tel ? 100 : 120);
    return {
      html: IN(G1[0], G1[1], k.stock - 0.6, guichet('Stock', gw, gh, TQ), 'droite')
        + IN(G0[0], G0[1], k.labas - 0.5, guichet('Connexion', gw, gh, OR), 'gauche')
        + IN(cx, tel ? 120 : 110, k.oauth - 0.2, terme('OAuth', 'comment on obtient le papier', tel ? 340 : 380), 'stamp', { z: k.sans - 0.2 })
        + qui(tel ? 80 : 130, sol, tel ? 180 : 210, k.virginie - 0.3, 'virginie', 'Virginie', { z: k.labas - 0.6 })
        + IN(0, 0, 0.2, `<g data-id="robot">${perso('robot', tel ? 150 : 190)}</g>`, 'fade')
        + IN(cx, tel ? 110 : 96, k.sans - 0.1, etiq('sans papier', 26), 'pop', { z: k.non - 0.4 })
        + IN(G1[0] - (tel ? 20 : 40), sol - gh - (tel ? 22 : 30), k.non - 0.2, bul(tel ? 'Non : d’abord|là-bas.' : 'Non. Va d’abord là-bas.', RG, 'd', 21), 'pop', { z: k.connecte - 0.3 })
        /* Virginie se connecte et donne son accord. */
        + IN(cx, sol, k.connecte - 0.3, perso('virginie', tel ? 150 : 200) + G(0, 4, etiq('Virginie', 19)), 'rise', { z: k.verifie - 0.3 })
        + IN(cx, tel ? 190 : 170, k.connecte, feuille(tel ? 260 : 300, 150) + T(0, -30, 'Connexion', { s: 27, f: INK }) + R(-70, -2, 140, 48, VE, `rx="10" ${K2}`) + T(0, 31, 'J’accepte', { s: 24 }) + `<g data-fx="stamp" data-a="${k.accord}">${G(104, 24, ok(24))}</g>`, 'pop', { z: k.verifie - 0.3 })
        + `<g data-id="tk" opacity="0">${jeton('token', TQ)}</g>`
        + IN(cx, tel ? 100 : 82, k.revient, etiq('un token fait pour ce guichet', 22, { tf: TQ }), 'pop', { z: k.verifie - 0.3 })
        /* Vérifié à chaque demande. */
        + IN(cx, tel ? 110 : 96, k.verifie - 0.1, etiq(tel ? 'vérifié à chaque demande' : 'Le guichet vérifie à chaque demande', 24), 'drop', { z: k.peu - 0.3 })
        + [0, 1, 2, 3].map((i) => IN(G1[0] - (tel ? 60 : 78) + i * (tel ? 40 : 52), sol - gh * 0.68, k.verifie + 0.4 + i * 0.6, ok(tel ? 17 : 21), 'stamp', { z: k.peu - 0.3 })).join('')
        /* Peu au début. */
        + IN(cx, tel ? 100 : 96, k.peu - 0.1, etiq('Demande peu au début', 25), 'pop')
        + IN(tel ? 240 : 480, tel ? 186 : 180, k.lire - 0.3, etiq('droit : lire', 27, { tf: VE, c: VE }), 'stamp')
        + IN(tel ? 240 : 480, tel ? 250 : 250, k.modifier - 0.3, `<g data-id="mod">${etiq('+ modifier ?', 27, { tf: GR })}</g>`, 'rise')
        + IN(tel ? 360 : 780, sol - gh - (tel ? 40 : 44), k.dira - 0.6, etiq('il faut un accord', 20, { tf: RG, c: RG }), 'pop', { z: k.plus })
        + IN(tel ? 140 : 400, sol, k.plus - 0.4, perso('virginie', tel ? 170 : 200) + G(0, 4, etiq('Virginie', 19)), 'rise')
        + IN(tel ? 170 : 530, tel ? 350 : 340, k.plus + 0.1, ok(30) + G(0, 54, etiq('un accord de plus', 20, { tf: VE })), 'stamp'),
      tick(t, $) {
        const r = $('robot'); if (r) { const xg = G1[0] - gw / 2 - (tel ? 10 : 30), xc = G0[0] + gw / 2 + (tel ? 0 : 20); let x = cx; x = lerp(x, xg, pr(t, k.sans - 0.6, 1, E.io)); x = lerp(x, xc, pr(t, k.labas + 0.2, 1, E.io)); x = lerp(x, xg, pr(t, k.revient - 0.3, 1.2, E.io)); const marche = (t > k.sans - 0.6 && t < k.sans + 0.4) || (t > k.labas + 0.2 && t < k.labas + 1.2) || (t > k.revient - 0.3 && t < k.revient + 0.9); r.setAttribute('transform', `translate(${n(x)} ${n(sol - (marche ? Math.abs(Math.sin(t * 12)) * 9 : 0))})`); }
        const j = $('tk'); if (j) { const p = pr(t, k.revient - 0.3, 1.2, E.io); const xg = G1[0] - gw / 2 - (tel ? 10 : 30), xc = G0[0] + gw / 2 + (tel ? 0 : 20); j.setAttribute('transform', `translate(${n(lerp(xc, xg, p))} ${n(sol - (tel ? 180 : 220) + Math.sin(t * 3) * 5)}) rotate(-6)`); j.style.opacity = t > k.revient - 0.3 && t < k.peu - 0.3 ? 1 : 0; }
        const m = $('mod'); if (m) m.style.opacity = t > k.plus + 0.3 ? 1 : 0.65;
      },
    };
  };

  /* 8. La clé sous le paillasson, puis la carte d'identité du serveur. */
  plans['La clé sous le paillasson'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const porte = R(-96, -300, 192, 300, U('bois'), `rx="8" ${K2}`) + R(-70, -270, 140, 100, 'none', 'stroke="#2c1408" stroke-width="4" rx="6"') + R(-70, -148, 140, 112, 'none', 'stroke="#2c1408" stroke-width="4" rx="6"') + C(66, -150, 10, U('laiton'), K2) + T(0, -214, 'API Claude', { s: 27, f: '#ffe6a8' });
    const paillasson = F('M-100 0L-76-34H76L100 0Z', '#b8894c', K2) + L('M-70-24H70M-82-10H82', '#7a5428', 4, 'stroke-dasharray="8 6"');
    const serveur = R(-70, -190, 140, 190, U('acier'), `rx="12" ${K2}`) + many(4, (i) => R(-52, -172 + i * 40, 104, 28, '#0c1526', `rx="5" ${K2}`) + AMB('flick', 0.8, 1.4 + i * 0.3, C(34, -158 + i * 40, 5, '#6bf0b8'), i * 0.2) + R(-40, -162 + i * 40, 46, 8, '#5a6c82', 'rx="3"')) + G(0, -212, etiq('ton serveur', 20));
    const carteId = feuille(180, 116) + R(-90, -58, 180, 28, TQ, `rx="8" ${K2}`) + T(0, -37, 'identité', { s: 19 }) + C(-52, 12, 20, '#5a6c82', K2) + lignes(-18, -6, 88, 3, 18);
    const px = tel ? 240 : 300;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.passer - 0.3}">${G(px, sol - 16, porte)}${G(px, sol + 8, `<g data-id="tapis">${paillasson}</g>`)}</g>`
        + IN(cx, tel ? 90 : 86, k.api - 0.6, etiq(tel ? 'Se présenter à l’API ?' : 'Comment se présenter à l’API Claude ?', 24), 'pop', { z: k.paillasson - 0.2 })
        + `<g data-id="cle" opacity="0">${K(0, 0, 1.3, cle())}</g>`
        + IN(tel ? 390 : 680, tel ? 450 : 260, k.mois - 0.5, calendrier('des', 'mois'), 'drop', { z: k.passer - 0.3 })
        + IN(cx, tel ? 90 : 86, k.paillasson - 0.2, etiq('La clé sous le paillasson', 26, { tf: RG }), 'drop', { z: k.passer - 0.3 })
        + [1, 2].map((i) => IN((tel ? 90 : 640) + i * (tel ? 110 : 100), tel ? 190 + i * 20 : 360 + i * 20, k.copie - 0.3 + i * 0.35, AMB('bob', 5, 2.5, K(-30, 0, 1.1, cle()), i / 3), 'pop', { z: k.passer - 0.3 })).join('')
        + IN(tel ? 120 : 760, tel ? 320 : 130, k.qui - 0.4, etiq(tel ? 'qui s’en sert ?' : 'et qui s’en sert ?', 24), 'stamp', { z: k.passer - 0.3 })
        /* La carte d'identité du serveur contre un token d'une heure. */
        + IN(cx, tel ? 90 : 86, k.passer - 0.1, etiq('On peut s’en passer', 27, { tf: VE }), 'pop', { z: k.wif - 0.3 })
        + IN(tel ? 100 : 190, sol, k.passer, serveur, 'gauche')
        + IN(tel ? 385 : 770, sol, k.passer + 0.3, guichet('API Claude', tel ? 160 : 220, tel ? 250 : 300, OR), 'droite')
        + `<g data-id="carte" opacity="0">${carteId}</g>`
        + IN(cx, tel ? 190 : 170, k.signee - 0.2, etiq(tel ? 'signée par ton|infrastructure' : 'signée par ton infrastructure', 22), 'rise', { z: k.heure - 0.4 })
        + `<g data-id="tk" opacity="0">${jeton('token', TQ)}</g>`
        + IN(tel ? 240 : 480, tel ? 470 : 390, k.heure - 0.3, K(0, 0, 1, sablier()) + G(0, 66, etiq('valable 1 heure', 22)), 'pop')
        + IN(cx, tel ? 130 : 110, k.wif - 0.1, terme('Workload Identity Federation', 'une identité signée contre un token', tel ? 450 : 560, VE), 'stamp')
        + IN(cx, tel ? 690 : 506, k.cacher - 0.6, etiq('plus de clé à cacher', 24, { tf: VE, c: VE }), 'stamp'),
      tick(t, $) {
        const m = $('tapis'), lev = pr(t, k.paillasson - 0.1, 0.5) * (1 - pr(t, k.qui + 0.5, 0.5)); if (m) m.setAttribute('transform', `rotate(${n(-lev * 16)} -100 0) translate(0 ${n(-lev * 6)})`);
        const c = $('cle'); if (c) { const p = pr(t, k.cle - 0.4, 0.9, E.out), q = pr(t, k.paillasson - 0.4, 0.8, E.io); c.setAttribute('transform', `translate(${n(lerp(px + (tel ? 130 : 130), px - 40, q))} ${n(lerp(lerp(140, 260, p), sol - (tel ? 2 : 2), q) - lev * 0)}) rotate(${n((1 - p) * 90)})`); c.style.opacity = t > k.cle - 0.4 && t < k.passer - 0.3 ? 1 : 0; }
        const d = $('carte'); if (d) { const p = pr(t, k.carte - 0.4, 0.6), q = pr(t, k.montre - 0.2, 1, E.io), r = pr(t, k.heure - 0.2, 0.4); d.setAttribute('transform', `translate(${n(lerp(tel ? 200 : 370, tel ? 330 : 640, q))} ${n((tel ? 310 : 280) - Math.sin(q * Math.PI) * 50)}) scale(${n(p * (1 - r * 0.2))})`); d.style.opacity = t > k.carte - 0.4 ? 1 - r : 0; }
        const j = $('tk'); if (j) { const p = pr(t, k.montre + 1, 1.1, E.io); j.setAttribute('transform', `translate(${n(lerp(tel ? 360 : 700, tel ? 160 : 320, p))} ${n((tel ? 330 : 290) - Math.sin(p * Math.PI) * 60)}) scale(1.3)`); j.style.opacity = t > k.montre + 1 ? 1 : 0; }
      },
    };
  };

  /* 9. Une règle trop large. */
  plans['Une règle trop large'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, col = tel ? 4 : 5, fw = tel ? 84 : 92, ix = tel ? 240 : 300;
    const imm = R(-col * fw / 2 - 14, -312, col * fw + 28, 312, '#2a3c5c', `rx="8" ${K2}`) + R(-col * fw / 2 - 26, -330, col * fw + 52, 24, U('acier'), `rx="6" ${K2}`)
      + many(col * 3, (i) => { const x = (i % col - (col - 1) / 2) * fw, y = -260 + Math.floor(i / col) * 92; return G(x, y, R(-32, -32, 64, 64, '#0c1526', `rx="6" ${K2}`) + `<g data-id="w${i}">${R(-32, -32, 64, 64, '#ffd66a', `rx="6" ${K2}`)}${ok(21)}</g>` + R(-15, -12, 30, 24, '#8aa6c4', `rx="6" ${K2}`) + C(-6, -2, 3, INK) + C(6, -2, 3, INK)); });
    const bx = tel ? 240 : 480;
    const branche = (x, y, txt, c) => G(x, y, C(0, 0, 13, c, K2) + G(0, 38, etiq(txt, 19)));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.github - 0.3}">${G(ix, sol, imm)}</g>`
        + IN(tel ? 240 : 760, tel ? 190 : 190, k.quelle - 0.3, feuille(300, 130) + T(0, -24, 'La règle', { s: 24, f: GR }) + T(0, 20, 'qui a droit à un token ?', { s: 23, f: INK, max: 280 }), 'pop', { z: k.immeuble - 0.4 })
        + IN(tel ? 240 : 760, tel ? 90 : 180, k.immeuble - 0.4, etiq(tel ? '« tout l’immeuble »' : '« toutes celles|de l’immeuble »', 25, { tf: RG, c: RG }), 'stamp', { z: k.github - 0.3 })
        + IN(tel ? 240 : 760, tel ? 688 : 320, k.petit - 0.2, etiq(tel ? 'n’importe quel programme|en obtient un' : 'n’importe quel petit|programme en obtient un', 22), 'rise', { z: k.github - 0.3 })
        /* GitHub : tout le dépôt. */
        + IN(cx, tel ? 86 : 86, k.github - 0.1, etiq('Même chose sur GitHub', 26), 'pop', { z: k.programme - 0.3 })
        + IN(bx, tel ? 300 : 280, k.github, ecran(tel ? 430 : 620, tel ? 250 : 250) + T(0, tel ? -92 : -92, 'ton dépôt', { s: 24, f: '#ffe6a8' }) + L(tel ? 'M-180 0H180' : 'M-260 0H260', VE, 8) + L(tel ? 'M-90 0Q-60 74 0 74H100' : 'M-130 0Q-90 74 0 74H150', '#8aa6c4', 6, 'stroke-dasharray="10 8"') + branche(tel ? -140 : -210, 0, 'main', VE), 'rise', { z: k.programme - 0.3 })
        + IN(bx + (tel ? 70 : 120), tel ? 374 : 354, k.propose - 0.2, C(0, 0, 13, '#7a2c48', K2) + G(0, -40, etiq(tel ? 'proposition' : 'une proposition', 20, { tf: RG })), 'pop', { z: k.programme - 0.3 })
        + qui(tel ? 400 : 890, sol, tel ? 120 : 180, k.propose, 'voleur', 'quelqu’un', { fx: 'droite', z: k.programme - 0.3 })
        + IN(bx, tel ? 490 : 458, k.depot - 0.2, etiq('règle : tout le dépôt', 23, { tf: RG, c: RG }), 'stamp', { z: k.code - 0.2 })
        + `<g data-id="tk" opacity="0">${jeton(tel ? 'droits' : 'tes droits', RG, 116)}</g>`
        + IN(bx - (tel ? 60 : 0), tel ? 490 : 458, k.code, etiq(tel ? 'son code a tes droits' : 'son code part avec tes droits', 23, { tf: RG }), 'pop', { z: k.programme - 0.3 })
        + IN(tel ? 150 : 480, tel ? 550 : 500, k.relu - 0.4, etiq('avant ta relecture', 21), 'rise', { z: k.programme - 0.3 })
        /* La règle étroite : trois crans. */
        + IN(cx, tel ? 110 : 100, k.programme - 0.2, terme('Une règle étroite', 'un seul de chaque', tel ? 380 : 420, VE), 'stamp')
        + [['1 programme', k.programme], ['1 dépôt', k.seul], ['1 branche', k.branche]].map(([txt, a], i) => { const x = tel ? cx : 210 + i * 270, y = tel ? 240 + i * 164 : 300; return IN(x, y, a - 0.15, porteRonde(tel ? 52 : 88, `v${i}`) + G(0, tel ? 76 : 128, etiq(txt, tel ? 23 : 26, { tf: VE, c: VE })), 'pop') + IN(x + (tel ? 70 : 72), y - (tel ? 30 : 66), a + 0.3, ok(24), 'stamp'); }).join(''),
      tick(t, $) {
        for (let i = 0; i < col * 3; i++) { const w = $('w' + i); if (w) w.style.opacity = pr(t, (i === col + 1 ? k.petit : k.immeuble + ((i * 7) % (col * 3)) * 0.1), 0.25); }
        const j = $('tk'); if (j) { const p = pr(t, k.code - 0.5, 1.4, E.io); j.setAttribute('transform', `translate(${n(lerp(bx - (tel ? 140 : 210), bx + (tel ? 150 : 210), p))} ${n((tel ? 300 : 280) + p * (tel ? 74 : 74) - Math.sin(p * Math.PI) * 60)})`); j.style.opacity = t > k.code - 0.5 && t < k.programme - 0.3 ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const v = $('v' + i); if (v) v.setAttribute('transform', `rotate(${n(pr(t, [k.programme, k.seul, k.branche][i] + 0.1, 0.9, E.io) * 150)})`); }
      },
    };
  };

  /* 10. L'ancienne clé : l'ordre des réglages, puis le mois complet. */
  plans['L\'ancienne clé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, sx = tel ? 240 : 600, sy = tel ? 260 : 240;
    const rang = (y, txt, c, id) => `<g data-id="${id}">${R(tel ? -190 : -220, y - 28, tel ? 380 : 440, 56, '#15233c', `rx="10" stroke="${c}" stroke-width="4"`)}${T(20, y + 9, txt, { s: 23, max: tel ? 300 : 360 })}</g>`;
    const reglages = ecran(tel ? 420 : 490, 240) + T(0, -84, 'Réglages : qui passe d’abord', { s: 21, f: '#ffe6a8' }) + rang(-30, 'l’ancienne clé', RG, 'vieille') + rang(46, 'le nouveau token', VE, 'neuve') + T(tel ? -164 : -194, -21, '1', { s: 26, f: '#ffe6a8' }) + T(tel ? -164 : -194, 55, '2', { s: 26, f: '#ffe6a8' });
    return {
      html: qui(tel ? 90 : 150, sol, tel ? 170 : 240, 0.1, 'albert', 'Albert', { z: k.heureusement - 0.3 })
        + IN(tel ? 110 : 180, tel ? 452 : 190, k.installe, bul(tel ? 'Tous les appels|passent !' : 'Tous les appels|passent. On est bons ?', VE, 'g', 21), 'pop', { z: k.vite })
        + IN(sx, sy, 0.3, reglages, 'rise', { z: k.retire - 0.2 })
        + IN(sx, tel ? 82 : 78, k.vite - 0.1, etiq('Pas si vite.', 27, { tf: RG, c: RG }), 'stamp', { z: k.retire - 0.2 })
        + IN(tel ? 340 : 760, tel ? 470 : 420, k.premier - 0.2, etiq(tel ? 'elle passe avant' : 'elle passe en premier', 23, { tf: RG }), 'pop', { z: k.retire - 0.2 })
        + IN(tel ? 340 : 480, tel ? 528 : 420, k.rien - 0.1, etiq('rien n’a changé', 22), 'stamp', { z: k.retire - 0.2 })
        /* Retirer, vérifier, attendre. */
        + IN(sx, tel ? 130 : 130, k.retire - 0.1, etiq('1. La retirer de partout', 25), 'drop', { z: k.heureusement - 0.3 })
        + IN(sx, tel ? 220 : 230, k.verifie - 0.1, registre(tel ? 340 : 420, [['quel nom dans les appels ?', k.verifie + 0.3]], '2. Vérifier'), 'rise', { z: k.heureusement - 0.3 })
        + IN(tel ? 330 : 600, tel ? 440 : 390, k.mois - 0.3, K(0, 0, 1, calendrier('1', 'mois complet', TQ)), 'pop', { z: k.heureusement - 0.3 })
        /* Le premier du mois. */
        + IN(tel ? 130 : 240, tel ? 260 : 240, k.heureusement - 0.1, K(0, 0, 1.4, calendrier('1er', 'du mois', RG)), 'drop', { z: k.desactiver - 0.3 })
        + IN(tel ? 360 : 700, sol, k.facturation - 0.3, guichet('Facturation', tel ? 180 : 230, tel ? 260 : 310, BL), 'droite', { z: k.desactiver - 0.3 })
        + `<g data-id="vk" opacity="0">${K(0, 0, 1.3, cle('acier'))}</g>`
        + IN(cx, tel ? 100 : 90, k.facturation, etiq(tel ? 'la vieille clé sert encore' : 'la facturation se sert de la vieille clé', 22, { tf: RG }), 'pop', { z: k.supprimee - 0.2 })
        + IN(cx, tel ? 100 : 90, k.supprimee, etiq('supprimée trop tôt ?', 24), 'pop', { z: k.desactiver - 0.3 })
        + IN(cx, tel ? 450 : 420, k.factures - 0.2, etiq('pas de factures', 28, { tf: RG, c: RG }), 'stamp', { z: k.desactiver - 0.3 })
        /* Désactiver, puis supprimer. */
        + IN(cx, tel ? 110 : 100, k.desactiver - 0.2, etiq('Dans cet ordre :', 25), 'pop')
        + IN(tel ? cx : 260, tel ? 250 : 290, k.desactiver - 0.1, ecran(300, 190, { c: OR }) + R(-70, -54, 140, 62, '#3a4a66', `rx="31" ${K2}`) + `<g data-id="bouton">${C(-39, -23, 25, U('acier'), K2)}</g>` + T(0, 60, '1. Désactiver', { s: 27, f: '#ffe6a8' }), 'gauche')
        + IN(tel ? cx : 700, tel ? 465 : 290, k.supprimer - 0.2, ecran(300, 190, { c: RG }) + F('M-40-48H40L32 24H-32Z', U('acier'), K2) + R(-48, -62, 96, 14, U('acier'), `rx="4" ${K2}`) + L('M-16-36v46M0-36v46M16-36v46', INK, 3) + T(0, 60, '2. Supprimer', { s: 27, f: '#ffb0bc' }), 'droite')
        + qui(tel ? 80 : 480, sol, tel ? 120 : 190, k.desactiver, 'albert', '', {}),
      tick(t, $) {
        const a = $('vieille'), b = $('neuve'); if (a) { const clign = t > k.premier - 0.1 && t < k.retire - 0.2; a.setAttribute('transform', `translate(${n(clign ? Math.sin(t * 14) * 4 : 0)} 0)`); a.style.opacity = t > k.traine - 0.4 ? 1 : 0.15; if (b) b.style.opacity = t > k.traine ? 0.5 : 1; }
        const v = $('vk'); if (v) { const p = pr(t, k.facturation - 0.1, 1.2, E.io), q = cl((t - k.supprimee - 0.3) / 0.6); v.setAttribute('transform', `translate(${n(lerp(tel ? 150 : 300, tel ? 300 : 600, p))} ${n(sol - (tel ? 140 : 160) + Math.sin(t * 3) * 6 + q * q * 90)}) rotate(${n(q * 70)})`); v.style.opacity = t > k.facturation - 0.1 && t < k.desactiver - 0.3 ? 1 - q * 0.7 : 0; }
        const s = $('bouton'); if (s) s.setAttribute('transform', `translate(${n(lerp(78, 0, pr(t, k.desactiver + 0.6, 0.6, E.io)))} 0)`);
      },
    };
  };

  /* 11. La clé perdue. */
  plans['La clé perdue'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    return {
      html: IN(cx, tel ? 110 : 96, k.outils - 0.3, etiq(tel ? 'Seulement une clé ?|Et quand on part ?' : 'Seulement une clé ? Et quand quelqu’un part ?', 25), 'pop', { z: k.fuite - 0.3 })
        + qui(tel ? 90 : 190, sol, tel ? 170 : 220, 0.2, 'employe', '', { o: { v: 1 }, z: k.fuite - 0.3 })
        + IN(0, 0, k.part - 0.6, `<g data-id="kp">${K(0, 0, 1.2, cle())}</g>`, 'fade', { z: k.fuite - 0.3 })
        + IN(tel ? 130 : 230, tel ? 190 : 180, k.perso - 0.2, etiq(tel ? 'clé perso :|elle s’arrête avec' : 'clé personnelle :|s’arrête avec la personne', 21, { tf: RG }), 'pop', { z: k.fuite - 0.3 })
        + IN(tel ? 320 : 670, tel ? 270 : 180, k.service - 0.2, etiq(tel ? 'outil partagé :|clés de service' : 'outil partagé : clés de service', tel ? 20 : 23, { tf: VE }), 'pop', { z: k.fuite - 0.3 })
        + [0, 1, 2].map((i) => IN(tel ? 330 : 670, (tel ? 360 : 270) + i * (tel ? 90 : 80), k.service + i * 0.25, R(-110, -34, 220, 68, U('bois'), `rx="10" ${K2}`) + G(-80, 0, K(0, 0, 0.9, cle('acier'))) + `<g data-fx="fade" data-a="${k.usage - 0.2 + i * 0.15}">${T(54, 8, `usage ${i + 1}`, { s: 22, f: '#ffe6a8' })}</g>`, 'droite', { z: k.fuite - 0.3 })).join('')
        /* La fuite. */
        + IN(cx, tel ? 100 : 86, k.fuite - 0.1, etiq('Et si une clé fuit ?', 28, { tf: RG, c: RG }), 'stamp', { z: k.coupe - 0.3 })
        + IN(tel ? 240 : 340, tel ? 310 : 270, k.fuite + 0.2, `<g data-id="fic">${K(0, 0, 1.5, fichier('publié', 120))}${G(30, -20, K(0, 0, 0.6, cle()))}</g>`, 'drop', { z: k.coupe - 0.3 })
        + IN(tel ? 240 : 340, tel ? 470 : 420, k.effacer, etiq('effacer : ne sert à rien', 23), 'rise', { z: k.coupe - 0.3 })
        + [0, 1, 2].map((i) => `<g data-id="cp${i}" opacity="0">${fichier('copie', 90)}${G(20, -14, K(0, 0, 0.45, cle()))}</g>`).join('')
        /* Couper, puis chercher. */
        + IN(tel ? cx : 250, tel ? 210 : 230, k.coupe - 0.2, ecran(300, 180, { c: RG }) + G(-40, -24, K(0, 0, 1.2, cle())) + `<g data-id="coupe">${L('M20-70L-20 24', RG, 10)}</g>` + T(0, 62, '1. Couper la clé', { s: 27, f: '#ffb0bc' }), 'stamp')
        + IN(tel ? cx : 710, tel ? 440 : 230, k.cherche - 0.2, registre(300, [['qu’en a-t-on fait ?', k.cherche + 0.3]], '2. Chercher'), 'droite')
        + IN(tel ? 300 : 710, tel ? 520 : 330, k.cherche + 0.4, `<g data-id="loupe">${C(0, 0, 30, '#bdf0ff', `fill-opacity=".25" stroke="${INK}" stroke-width="10"`)}${C(0, 0, 30, 'none', 'stroke="#dfa640" stroke-width="5"')}${L('M22 22L52 52', INK, 16)}${L('M22 22L52 52', '#dfa640', 9)}</g>`, 'pop')
        + qui(cx, sol, tel ? 150 : 180, k.coupe, 'albert', '', {}),
      tick(t, $) {
        const p0 = $('kp'); if (p0) { const q = pr(t, k.part, 1.6, E.in); p0.setAttribute('transform', `translate(${n((tel ? 130 : 250) - q * 200)} ${n(sol - (tel ? 90 : 120))}) rotate(${n(Math.sin(t * 2) * 6)})`); p0.style.opacity = t > k.perso + 0.8 ? 0.35 : 1; }
        const f = $('fic'); if (f) { const q = pr(t, k.effacer + 0.3, 1, E.in); f.style.opacity = 1 - q * 0.85; f.setAttribute('transform', `scale(${n(1 - q * 0.4)}) rotate(${n(q * 14)})`); }
        for (let i = 0; i < 3; i++) { const c = $('cp' + i); if (!c) continue; const a = k.copie - 0.5 + i * 0.25, p = pr(t, a, 0.9); const x0 = tel ? 240 : 340, y0 = tel ? 310 : 270; const [x1, y1] = tel ? [[80, 220], [400, 240], [380, 560]][i] : [[600, 180], [760, 320], [560, 390]][i]; c.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p) + Math.sin(t * 2 + i) * 4)}) rotate(${n((i - 1) * 12 * p)})`); c.style.opacity = t > a && t < k.coupe - 0.3 ? cl((t - a) * 3) : 0; }
        const s = $('coupe'); if (s) s.style.opacity = t > k.coupe + 0.3 ? 1 : 0;
        const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(Math.sin(t * 2.2) * 60)} ${n(Math.cos(t * 2.9) * 16)})`);
      },
    };
  };

  /* 12. S'en servir sans la lire : le portier à la sortie. */
  plans['S\'en servir sans la lire'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const etiquette = F('M-52-20H34L56 0 34 20H-52Z', '#ffe88a', K2) + C(38, 0, 4, INK) + T(-9, 7, 'étiquette', { s: 19, f: INK });
    const secret = R(-52, -22, 104, 44, U('laiton'), `rx="10" ${K2}`) + T(0, 8, '●●●●●', { s: 20, f: INK });
    const lettre = R(-62, -42, 124, 84, PAP, `rx="6" ${K2}`) + L('M-62-40L0 0 62-40', INK, 3);
    const R0 = tel ? [110, sol] : [140, sol], Po = tel ? [270, sol] : [470, sol], St = tel ? [404, sol] : [810, sol];
    const ly = sol - (tel ? 250 : 280);
    return {
      html: IN(R0[0], R0[1], 0.1, perso('robot', tel ? 170 : 230), 'rise')
        + IN(cx, tel ? 100 : 90, k.secrets - 0.2, etiq(tel ? 'L’agent a besoin de secrets' : 'L’agent aussi a besoin de secrets', 25), 'pop', { z: k.lire - 0.3 })
        + IN(cx, tel ? 240 : 220, k.passe - 0.2, feuille(280, 120) + T(0, -14, 'Stock : mot de passe', { s: 23, f: INK }) + T(0, 30, '●●●●●●●', { s: 28, f: INK }), 'drop', { z: k.lire - 0.3 })
        + IN(cx, tel ? 100 : 90, k.lire - 0.1, etiq('S’il le lit, il le répète', 26, { tf: RG, c: RG }), 'stamp', { z: k.envoie - 0.3 })
        + [['dans une réponse', k.reponse], ['dans un journal', k.journal], ['à qui le demande bien', k.demande]].map(([txt, a], i) => IN(tel ? 240 : 560, (tel ? 200 : 180) + i * 100, a - 0.4, feuille(tel ? 320 : 360, 78) + T(0, -6, txt, { s: 22, f: INK }) + T(0, 26, 'mot de passe ●●●', { s: 19, f: RG }), 'droite', { z: k.envoie - 0.3 })).join('')
        /* La sortie. */
        + IN(Po[0], Po[1], k.envoie - 0.2, R(-14, -290, 28, 290, U('acier'), `rx="8" ${K2}`) + G(0, -312, etiq('sortie', 20)), 'leve', { z: k.managed - 0.3 })
        + qui(Po[0] + (tel ? 10 : 20), sol, tel ? 150 : 200, k.portier - 0.4, 'gardien', 'le portier', { z: k.managed - 0.3 })
        + IN(St[0], St[1], k.envoie, guichet('Stock', tel ? 130 : 200, tel ? 220 : 290, TQ), 'droite', { z: k.managed - 0.3 })
        + IN(cx, tel ? 100 : 90, k.envoie, etiq('une demande sans mot de passe', 23, { tf: VE }), 'pop', { z: k.managed - 0.3 })
        + `<g data-id="let" opacity="0">${lettre}<g data-id="eti">${G(0, 10, etiquette)}</g><g data-id="sec">${G(0, 10, secret)}</g></g>`
        + IN(tel ? 240 : 560, tel ? 180 : 170, k.vrai - 0.2, etiq('étiquette → vrai secret', 22), 'stamp', { z: k.managed - 0.3 })
        /* Le vault. */
        + IN(tel ? 310 : 620, tel ? 330 : 280, k.managed - 0.1, porteRonde(tel ? 120 : 160, 'volant'), 'droite')
        + IN(cx, tel ? 110 : 90, k.vault - 0.3, terme('vault', 'Managed Agents : le coffre des secrets', tel ? 430 : 480), 'stamp', { z: k.peu - 0.4 })
        + IN(tel ? 240 : 320, tel ? 500 : 290, k.voit - 0.4, etiq(tel ? 'il s’en sert,|sans le voir' : 'il s’en sert,|sans jamais le voir', 24, { tf: VE }), 'pop', { z: k.toujours - 0.4 })
        + IN(tel ? 310 : 620, tel ? 500 : 470, k.toujours - 0.3, etiq(tel ? 'mais il peut|toujours s’en servir' : 'mais il peut toujours s’en servir', tel ? 21 : 23, { tf: RG, c: RG }), 'stamp')
        + IN(cx, tel ? 130 : 100, k.peu - 0.3, etiq('Donc : peu de droits', 27, { tf: VE, c: VE }), 'drop')
        + IN(cx, tel ? 690 : 506, k.site - 0.6, etiq(tel ? 'et seulement vers le bon site' : 'et le secret ne part que vers le bon site', 22), 'rise'),
      tick(t, $) {
        const l = $('let'); if (l) { const p = pr(t, k.etiquette - 1, 1.6, E.io), q = pr(t, k.vrai + 0.5, 1.2, E.io); const x = lerp(lerp(R0[0] + 40, Po[0], p), St[0], q), y = ly + (tel ? 70 : 40) - Math.sin((q || p) * Math.PI) * 30; l.setAttribute('transform', `translate(${n(x)} ${n(y)})`); l.style.opacity = t > k.envoie && t < k.managed - 0.3 ? 1 : 0; }
        const e = $('eti'), s = $('sec'); if (e) { const b = t > k.vrai; e.style.opacity = b ? 0 : 1; s.style.opacity = b ? 1 : 0; }
        const v = $('volant'); if (v) v.setAttribute('transform', `rotate(${n(pr(t, k.coffre - 0.3, 1.2, E.io) * 200)})`);
      },
    };
  };

  /* 13. Le coffre et le papier : le secret posé dans la pièce de l'agent. */
  plans['Le coffre et le papier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const Co = tel ? [110, 220] : [170, 270], Rm = tel ? { x: 20, y: 380, w: 440, h: 260 } : { x: 390, y: 150, w: 540, h: 320 };
    const fx = tel ? 340 : 590, fy = tel ? 560 : 380;
    return {
      html: IN(Co[0], Co[1], k.coffre - 0.3, porteRonde(tel ? 90 : 130, 'v') + G(0, tel ? 120 : 162, etiq('HashiCorp Vault', tel ? 20 : 23)), 'gauche')
        + qui(tel ? 280 : 340, tel ? 300 : sol, tel ? 150 : 200, 0.2, 'albert', 'Albert', { z: k.terminal - 0.3 })
        + IN(0, 0, k.sort - 1, R(Rm.x, Rm.y, Rm.w, Rm.h, '#243652', `rx="16" ${K2}`) + T(Rm.x + Rm.w / 2, Rm.y + 36, 'la pièce où travaille l’agent', { s: tel ? 21 : 23, f: '#ffe6a8' }), 'fade')
        + IN(tel ? 150 : 790, tel ? 560 : 360, k.sort - 0.6, ecran(tel ? 150 : 180, 120) + T(0, 10, 'programme', { s: 21 }), 'rise', { z: k.terminal - 0.3 })
        + qui(tel ? 150 : 780, tel ? 636 : sol - 6, tel ? 180 : 220, k.terminal - 0.2, 'robot', '', {})
        + `<g data-id="sec" opacity="0">${R(-44, -18, 88, 36, U('laiton'), `rx="9" ${K2}`)}${T(0, 7, 'secret', { s: 20, f: INK })}</g>`
        + IN(fx, fy, k.ecrit - 0.1, `<g data-id="fic">${K(0, 0, 1.15, fichier('', 100))}</g>`, 'pop', { z: k.dehors - 0.2 })
        + IN(tel ? 340 : 590, tel ? 466 : 230, k.fichier, etiq('un petit fichier', 21), 'pop', { z: k.terminal - 0.2 })
        + IN(tel ? 250 : 600, tel ? 112 : 88, k.ordinaire - 0.3, etiq(tel ? 'programme ordinaire :|très bien' : 'Pour un programme ordinaire : très bien', 22, { tf: VE }), 'pop', { z: k.terminal - 0.3 })
        + IN(tel ? 340 : 590, tel ? 466 : 230, k.ouvrir - 0.2, etiq('il peut l’ouvrir', 25, { tf: RG, c: RG }), 'stamp', { z: k.bon - 0.2 })
        + `<g data-id="term" opacity="0">${ecran(tel ? 180 : 200, 58)}${T(0, 8, '> ouvre', { s: 23, f: '#6bf0b8' })}</g>`
        + IN(tel ? 340 : 600, tel ? 150 : 88, k.bon - 0.1, etiq('Le coffre est bon.', 26, { tf: VE }), 'pop', { z: k.dehors - 0.2 })
        + IN(tel ? 340 : 600, tel ? 230 : 120 + 12, k.endroit, etiq(tel ? 'C’est l’endroit|qui ne va pas' : 'L’endroit où tu poses le secret ne va pas', 21, { tf: RG }), 'rise', { z: k.dehors - 0.2 })
        + IN(tel ? 340 : 600, tel ? 200 : 96, k.dehors, terme('Lis-le dehors', 'hors de la pièce de l’agent', tel ? 260 : 400, VE), 'stamp'),
      tick(t, $) {
        const v = $('v'); if (v) v.setAttribute('transform', `rotate(${n(pr(t, k.sort - 0.6, 1, E.io) * 180)})`);
        const s = $('sec'); if (s) { const p = pr(t, k.sort, 1.4, E.io), q = pr(t, k.dehors + 0.2, 1.2, E.io); const x = lerp(lerp(Co[0], fx, p), tel ? 240 : 340, q), y = lerp(lerp(Co[1], fy - 14, p) - Math.sin(p * Math.PI) * 70, tel ? 300 : 210, q); s.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(1.15)`); s.style.opacity = t > k.sort ? 1 : 0; }
        const tm = $('term'); if (tm) { tm.setAttribute('transform', `translate(${tel ? 340 : 590} ${tel ? 500 : 280})`); tm.style.opacity = t > k.terminal + 0.2 && t < k.ouvrir - 0.2 ? 1 : 0; }
      },
    };
  };

  /* 14. L'adresse piégée : le mur du réseau. */
  plans['L\'adresse piégée'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const N = tel ? { x: 20, y: 340, w: 440, h: 300 } : { x: 420, y: 130, w: 520, h: 340 };
    const reseau = R(N.x, N.y, N.w, N.h, '#1c2e4a', `rx="16" stroke="${OR}" stroke-width="6" stroke-dasharray="22 8"`) + T(N.x + N.w / 2, N.y + 34, 'ton réseau', { s: 23, f: '#ffe6a8' });
    const S = tel ? [110, 620] : [530, 450], I = tel ? [370, 520] : [840, 300];
    return {
      html: G(0, 0, reseau)
        + qui(tel ? 80 : 120, tel ? 300 : sol, tel ? 150 : 210, k.dernier + 0.2, 'voleur', 'quelqu’un', { fx: 'gauche' })
        + IN(S[0], S[1], 0.2, perso('robot', tel ? 160 : 210) + G(0, 4, etiq('ton serveur', 19)), 'rise')
        + IN(cx, tel ? 82 : 82, k.dernier - 0.1, etiq('Dernier danger', 26, { tf: RG, c: RG }), 'stamp', { z: k.ssrf - 0.3 })
        + IN(I[0], I[1], k.interne - 0.4, ecran(tel ? 140 : 160, 110, { c: RG }) + T(0, -10, 'adresse', { s: 22 }) + T(0, 24, 'interne', { s: 25, f: '#ffb0bc' }), 'pop')
        + `<g data-id="adr" opacity="0">${etiq('une adresse', 22, { tf: RG })}</g>`
        + IN(tel ? 310 : 240, tel ? 180 : 150, k.page - 0.4, etiq('« lis cette page »', 22), 'pop', { z: k.dehors - 0.2 })
        + IN(tel ? 330 : 240, tel ? 260 : 240, k.dehors, ko(26) + G(0, 50, etiq('de l’extérieur : fermé', 20)), 'stamp', { z: k.ssrf - 0.3 })
        + IN(tel ? 240 : 680, tel ? 420 : 420, k.dedans - 0.2, etiq('lui est déjà dedans', 22, { tf: RG }), 'pop', { z: k.ssrf - 0.3 })
        + DRAW(tel ? 'M150 530Q220 420 330 490' : 'M580 340Q680 180 780 270', RG, 7, k.dedans, 1.2, 'stroke-opacity=".8"')
        + `<g data-id="butin" opacity="0">${K(0, 0, 1.1, trousseau())}</g>`
        + IN(tel ? cx : 250, tel ? 108 : 100, k.ssrf - 0.1, terme('SSRF', 'le serveur visite une adresse interne', tel ? 420 : 470, RG), 'stamp', { z: k.refuse - 0.3 })
        + IN(tel ? 330 : 220, tel ? 270 : 200, k.procuration - 0.2, jeton('token', TQ) + G(0, 58, etiq('n’y change rien', 20)), 'pop', { z: k.refuse - 0.3 })
        + IN(cx, tel ? 100 : 82, k.refuse - 0.1, etiq('Ton code refuse les adresses internes', tel ? 20 : 27, { tf: VE, c: VE }), 'drop')
        + IN(tel ? 235 : 420, tel ? 520 : 300, k.refuse + 0.3, R(-14, -130, 28, 250, U('acier'), `rx="8" ${K2}`) + G(0, 0, K(0, 0, 1.1, ko(30))), 'leve')
        + IN(tel ? 330 : 190, tel ? 170 : 130, k.avant - 0.2, etiq('avant chaque visite', 22), 'stamp')
        + IN(tel ? 330 : 190, tel ? 240 : 200, k.apres - 0.2, etiq(tel ? 'après chaque redirection' : 'et après chaque redirection', tel ? 20 : 22), 'stamp'),
      tick(t, $) {
        const a = $('adr'); if (a) { const p = pr(t, k.adresse - 0.3, 1.4, E.io); const x0 = tel ? 110 : 160, y0 = tel ? 190 : 260; a.setAttribute('transform', `translate(${n(lerp(x0, S[0] + (tel ? 20 : 0), p))} ${n(lerp(y0, S[1] - (tel ? 200 : 260), p))})`); a.style.opacity = t > k.adresse - 0.3 && t < k.dedans ? 1 : 0; }
        const b = $('butin'); if (b) { const p = pr(t, k.rapporte, 1.6, E.io), q = cl((t - k.refuse) / 0.4); b.setAttribute('transform', `translate(${n(lerp(I[0], S[0] + (tel ? 90 : 80), p))} ${n(lerp(I[1], S[1] - (tel ? 110 : 150), p) - Math.sin(p * Math.PI) * 80)})`); b.style.opacity = t > k.rapporte ? 1 - q : 0; }
      },
    };
  };

  /* 15. À toi. */
  plans['À toi'] = ({ k, blocs, t0, W, H, tel }) => {
    const sol = SOL(tel), q = blocs.find((b) => b.t === 'question'), cx = W / 2;
    const rw = tel ? 444 : 640, ry = (i) => (tel ? 240 + i * 110 : 220 + i * 90);
    const choix = ['1. Changer la clé chaque semaine', '2. Un token au nom de l’apprenti', '3. Transmettre son token tel quel'];
    const rep = (i) => IN(cx, ry(i), q.options[i].a, `<g data-id="c${i}">${feuille(rw, 70)}${C(-rw / 2 + 36, 0, 21, [TQ, BL, '#7a5ab0'][i], K2)}${T(-rw / 2 + 36, 9, String(i + 1), { s: 24 })}${T(24, 8, choix[i].slice(3), { s: tel ? 21 : 26, f: INK, max: rw - 140 })}</g>`, 'gauche');
    return {
      html: IN(cx, tel ? 110 : 96, k.toi - 0.2, terme('À toi !', 'l’apprenti et le prix', tel ? 360 : 400), 'stamp', { z: k.un - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.un - 0.3}">${IN(tel ? 90 : 170, sol, k.apprenti - 0.3, perso('employe', tel ? 180 : 230, { v: 1 }) + G(0, 4, etiq('L’apprenti', 19)), 'rise')}${IN(tel ? 390 : 790, sol, k.apprenti, perso('robot', tel ? 180 : 230) + G(0, 4, etiq('cuisine', 19)), 'rise')}</g>`
        + IN(tel ? 240 : 360, tel ? 240 : 250, k.apprenti + 0.5, bul('Quel est le prix ?', TQ, 'g', 22), 'pop', { z: k.compte - 0.2 })
        + IN(tel ? 240 : 480, tel ? 260 : 260, k.compte - 0.2, trousseau() + G(0, tel ? 130 : 128, etiq('un compte qui voit tout', 21)), 'pop', { z: k.un - 0.3 })
        + IN(tel ? 150 : 480, tel ? 450 : 450, k.marges - 0.3, feuille(220, tel ? 80 : 70) + T(0, 10, 'les marges', { s: 27, f: RG }), 'stamp', { z: k.un - 0.3 })
        + IN(cx, tel ? 110 : 108, k.un - 0.2, etiq(tel ? 'Il voit les marges.|Que faire ?' : 'L’apprenti voit aussi les marges. Que faire ?', 26), 'pop', { z: k.tentante - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.tentante - 0.2}">${[0, 1, 2].map(rep).join('')}</g>`
        + IN(cx + rw / 2 - 34, ry(1), k.reponse, ok(28), 'stamp', { z: k.tentante - 0.2 })
        + IN(cx + rw / 2 - 34, ry(0), k.reponse + 0.2, ko(22), 'stamp', { z: k.tentante - 0.2 }) + IN(cx + rw / 2 - 34, ry(2), k.reponse + 0.35, ko(22), 'stamp', { z: k.tentante - 0.2 })
        /* Pourquoi pas la trois, ni la une. */
        + IN(cx, tel ? 100 : 90, k.tentante - 0.1, etiq(tel ? 'La 3 : le bon nom…' : 'La 3 est tentante : il y a bien son nom', 25), 'pop', { z: k.semaine - 0.2 })
        + IN(tel ? 130 : 260, tel ? 290 : 280, k.tentante + 0.4, K(0, 0, tel ? 1.6 : 2, jeton('l’apprenti', '#7a5ab0')), 'drop', { z: k.semaine - 0.2 })
        + IN(tel ? 360 : 710, sol, k.tentante + 0.9, guichet(tel ? 'Prix' : 'Le système', tel ? 180 : 230, tel ? 260 : 310, TQ), 'droite', { z: k.semaine - 0.2 })
        + IN(tel ? 240 : 480, tel ? 440 : 280, k.autre - 0.1, ko(36) + G(0, 68, etiq(tel ? 'fait pour un|autre guichet' : 'fait pour un autre guichet', 22, { tf: RG })), 'stamp', { z: k.semaine - 0.2 })
        + IN(cx, tel ? 100 : 90, k.semaine - 0.1, etiq(tel ? 'La 1 : nouvelle clé ?' : 'La 1 : changer la clé chaque semaine ?', 25), 'pop')
        + IN(tel ? 240 : 300, tel ? 290 : 280, k.semaine, `<g data-id="tourne">${many(3, (i) => `<g transform="rotate(${i * 120})">${G(70, 0, `<g transform="rotate(90)">${G(-30, 0, K(0, 0, 0.9, cle(i === 1 ? 'acier' : 'laiton')))}</g>`)}</g>`)}</g>` + T(0, 8, 'clé', { s: 26, f: '#ffe6a8' }), 'pop')
        + IN(tel ? 240 : 660, tel ? 500 : 280, k.tout - 0.6, porteRonde(tel ? 100 : 140, 'pr'), 'droite')
        + IN(cx, tel ? 670 : 462, k.tout - 0.2, etiq('la nouvelle ouvre toujours tout', tel ? 21 : 25, { tf: RG, c: RG }), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const c = $('c' + i); if (c) c.style.opacity = i !== 1 && t > k.reponse ? 0.6 : 1; }
        const r = $('tourne'); if (r) r.setAttribute('transform', `rotate(${n(t * 60)})`);
        const p = $('pr'); if (p) p.setAttribute('transform', `rotate(${n(pr(t, k.tout - 0.2, 1.2, E.io) * 240)})`);
      },
    };
  };

  /* 16. À retenir. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const regles = [[k.droits, 'Les droits', 'de celui qui demande', jeton('droits', TQ, 104)], [k.secret, 'Un secret', 'utilisé, jamais lu', K(0, 0, 0.6, porteRonde(72))], [k.signe, 'Deux noms', 'tout est signé', registreMini()]];
    function registreMini() { return feuille(96, 84) + L('M-34-14q10-16 16-2t16-4 14 6 16-6', BL, 4) + L('M-34 20q8-14 18 0t18-6 22 4', INK, 4); }
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.regle - 0.3}">${IN(tel ? 100 : 130, sol, k.repose - 0.6, perso('employe', tel ? 170 : 230) + G(0, 4, etiq('Prestataire', 19)), 'gauche')}${IN(tel ? 380 : 830, sol, 0.2, perso('robot', tel ? 170 : 230) + G(0, 4, etiq('assistant', 19)), 'droite')}</g>`
        + IN(tel ? 120 : 160, tel ? 380 : 190, k.repose, bul(tel ? 'Les factures ?' : 'Les factures de la direction ?', TQ, 'g', 21), 'pop', { z: k.journal - 0.3 })
        + IN(tel ? 380 : 820, tel ? 280 : 190, k.claude - 1.2, bul(tel ? 'Vous n’avez pas accès|à ces factures.' : 'Vous n’avez pas accès|à ces factures.', RG, 'd', 22), 'pop', { z: k.journal - 0.3 })
        + IN(cx, tel ? 220 : 220, k.journal - 0.2, registre(tel ? 360 : 400, [['agit : l’assistant', k.noms - 0.2], ['demandeur : le prestataire', k.noms + 0.8, TQ]]), 'pop', { z: k.regle - 0.3 })
        + IN(cx, tel ? 360 : 370, k.noms - 0.1, etiq('deux noms', 28, { tf: VE, c: VE }), 'stamp', { z: k.regle - 0.3 })
        + IN(cx, tel ? 100 : 100, k.regle - 0.1, terme('La règle', 'un agent agit avec…', 320, OR), 'stamp')
        + regles.map(([a, t1, t2, ico], i) => { const x = tel ? cx : 190 + i * 290, y = tel ? 260 + i * 156 : 320; return IN(x, y, a - 0.2, feuille(tel ? 430 : 266, tel ? 140 : 250, { c: [TQ, OR, BL][i], e: 5 }) + G(tel ? -150 : 0, tel ? 0 : -46, ico) + T(tel ? 50 : 0, tel ? -6 : 60, t1, { s: tel ? 31 : 34, f: INK, w: 900, max: tel ? 270 : 240 }) + T(tel ? 50 : 0, tel ? 30 : 96, t2, { s: 21, f: GR, max: tel ? 280 : 240 }), 'rise'); }).join(''),
    };
  };

  /* 17. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: IN(W / 2, tel ? 120 : 100, 0.1, terme('Pour aller plus loin', 'trois coffres à ouvrir', tel ? 420 : 460), 'pop')
        + items.map((x, i) => { const deux = x.titre.length > (tel ? 26 : 48); return IN(W / 2, (tel ? 270 : 222) + i * (tel ? 128 : 94), Math.min(x.a, 1 + i * 2), `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -56 : -42, w, tel ? 112 : 84, U('acier'), `rx="12" ${K2}`)}${R(-w / 2 + 66, tel ? -48 : -35, w - 76, tel ? 96 : 70, PAP, 'rx="8"')}${G(-w / 2 + 34, 0, K(0, 0, 0.16, porteRonde(140)))}${T(30, tel ? -25 : deux ? -18 : -12, x.quoi, { s: 19, w: 600, f: TQ, max: w - 100 })}${T(30, deux ? 5 : tel ? 16 : 20, deux ? coupe(x.titre) : x.titre, { s: tel ? 21 : deux ? 19 : 24, f: INK, max: w - 100 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* D'un plan à l'autre, la porte ronde du coffre s'ouvre en grandissant sur la scène suivante. */
  function passage({ p, W, H, avant, cur, clip }) {
    if (!avant) return;
    const e = E.io(p), r = e * Math.hypot(W, H) * 0.62;
    avant.style.opacity = (1 - cl(e * 1.6)).toFixed(3);
    avant.setAttribute('transform', `translate(${n(-e * 120)} 0)`);
    cur.style.opacity = cl(e * 1.4).toFixed(3);
    cur.setAttribute('transform', `translate(${n(W / 2)} ${n(H / 2)}) scale(${(0.86 + 0.14 * e).toFixed(3)}) translate(${n(-W / 2)} ${n(-H / 2)})`);
  }

  FM.films['identite-secrets'] = { defs, fond, plans, passage, dur: 0.8 };
})();
