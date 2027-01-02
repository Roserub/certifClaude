/* « Les outils et la boucle d'agent », film « la baraque de la fête foraine » : une nuit de fête, la grande roue, une cuisine ambulante.
   Claude est le chef qui annonce des tickets sans rien toucher ; le commis (ton code) vérifie, exécute et répond. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, chip, bulle, ok, ko } = FM;
  const U = (id) => `url(#tu-f-${id})`;
  const INK = '#1a0b2e', PAP = '#fff4e2', OR = '#ffc83d', RG = '#e83e5c', TQ = '#4be3df', VE = '#2faa6a', OG = '#ff9f5e', VI = '#8a4fc4', BOIS = '#7a4430', GR = '#6a4a76';
  const lg = (id, c, h = 0) => `<linearGradient id="tu-f-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (id, c, o = 0.8) => `<radialGradient id="tu-f-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('nuit', ['#120a34', '#33185a', '#63286a', '#924a5c']) + lg('sol', ['#6c3446', '#200c28']) + lg('or', ['#ffefb4', '#e5a73e', '#8c5716'], 1)
    + lg('bois', ['#c98a56', '#8a4c2c', '#582c1c']) + lg('acier', ['#f6f3ff', '#a89fd0', '#5d548c'], 1) + lg('rouge', ['#ff6a7a', '#bd2446', '#73122e']) + lg('pap', ['#fffaee', '#f0dcc4'])
    + rg('halo', '#ffd98a') + rg('rose', '#ff9fc8', 0.5) + rg('vert', '#6bf0a8') + rg('feu', '#ff8a30', 0.95);

  /* ---------- Les pièces de la baraque ---------- */
  const ombre = (w) => EL(0, 2, w, w * 0.09 + 3, '#0b0318', 'opacity=".45"');
  const ampoule = (x, y, c = '#ffd96b', r = 4) => C(x, y, r * 2.6, c, 'opacity=".2"') + C(x, y, r, c) + C(x - r * 0.3, y - r * 0.3, r * 0.35, '#fff');
  /* Un ticket de caisse, centré : bandeau coloré, bas dentelé. « | » passe à la ligne. */
  const ticket = (w, h, o = {}) => {
    const c = o.c || OG, d = 10, m = Math.round(w / d / 2) * 2;
    let bas = '';
    for (let i = 1; i <= m; i++) bas += `L${n(w / 2 - (i * w) / m)} ${n(h / 2 - (i % 2 ? 7 : 0))}`;
    const forme = `M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}${bas}Z`;
    return F(forme, '#0b0318', 'opacity=".35" transform="translate(6 8)"') + F(forme, U('pap'), ct(3)) + R(-w / 2 + 2, -h / 2 + 2, w - 4, o.bh || 12, c);
  };
  /* Un ticket qui porte un texte ; « titre » en petit dans le bandeau. */
  const bon = (titre, txt, c, w, o = {}) => { const li = String(txt).split('|'), s = o.s || 22, h = li.length * s * 1.2 + 58; return ticket(w, h, { c, bh: 30 }) + T(0, -h / 2 + 23, titre, { s: 19, f: '#fff', max: w - 16, p: `stroke="${INK}" stroke-width="3" paint-order="stroke"` }) + T(0, -h / 2 + 38 + s, txt, { s, f: INK, max: w - 20 }); };
  /* L'enseigne lumineuse d'un terme officiel. */
  const enseigne = (mot, sous, w, o = {}) => {
    const li = sous ? String(sous).split('|') : [], h = 62 + li.length * 25, s = o.s || 40, nb = Math.round(w / 34);
    return R(-w / 2 + 6, -h / 2 + 10, w, h, '#0b0318', 'rx="16" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('rouge'), `rx="16" ${ct(4)}`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, '#1d0b36', `rx="9" stroke="${OR}" stroke-width="2.5"`)
      + many(nb + 1, (i) => AMB('flick', 0.6, 1.3, ampoule(-w / 2 + 12 + (i * (w - 24)) / nb, -h / 2 + 4.5, '#ffd96b', 2.6) + ampoule(-w / 2 + 12 + (i * (w - 24)) / nb, h / 2 - 4.5, '#ffd96b', 2.6), i * 0.31))
      + T(0, -h / 2 + 45, mot, { s, f: '#fff3c4', w: 900, max: w - 34 }) + (li.length ? T(0, -h / 2 + 74, sous, { s: 20, f: '#f4dcff', w: 650, max: w - 30 }) : '');
  };
  /* Le chef (Claude) et le commis (ton code), les pieds en (0,0). */
  const chef = (h, nom = 'Claude, le chef') => ombre(h * 0.22) + perso('chef', h) + (nom ? G(0, 2, chip(nom, OG, 19)) : '');
  const commis = (h, nom = 'Le commis : ton code') => ombre(h * 0.22) + perso('employe', h) + (nom ? G(0, 2, chip(nom, TQ, 19)) : '');
  const qui = (who, h, nom, c = OR) => ombre(h * 0.22) + perso(who, h) + (nom ? G(0, 2, chip(nom, c, 19)) : '');
  /* Le comptoir de la baraque, le pied en (0,0). */
  const comptoir = (w, h = 70) => ombre(w * 0.52) + R(-w / 2, -h, w, h, U('bois'), ct(3.5)) + many(Math.floor(w / 40), (i) => L(`M${-w / 2 + 40 * i + 30} ${-h + 4}v${h - 8}`, '#4a2418', 2.5, 'opacity=".7"')) + R(-w / 2 - 10, -h - 12, w + 20, 16, U('or'), `rx="6" ${ct(3)}`);
  /* Un auvent rayé à festons, de largeur w, son bord haut en (0,0). */
  const auvent = (w) => { const m = Math.round(w / 56), l = w / m; return many(m, (i) => F(`M${-w / 2 + i * l} 0h${l}v30q${-l / 2} 26 ${-l} 0z`, i % 2 ? PAP : U('rouge'), ct(3))) + R(-w / 2 - 8, -10, w + 16, 12, U('or'), `rx="5" ${ct(3)}`) + many(m + 1, (i) => AMB('flick', 0.5, 1.6, ampoule(-w / 2 + i * l, 34, '#ffd96b', 3.5), i * 0.23)); };
  const marmite = () => ombre(60) + R(-48, -66, 96, 66, U('acier'), `rx="14" ${ct(3.5)}`) + R(-56, -76, 112, 14, U('acier'), `rx="6" ${ct(3)}`) + R(-9, -90, 18, 14, INK, 'rx="5"') + L('M-48-48h-14M48-48h14', INK, 9) + AMB('bob', 5, 2.2, L('M-20-100q-10-12 0-22t0-20M14-98q-10-12 0-22t0-20', '#fff', 4, 'opacity=".55"'));
  const frigo = () => ombre(60) + R(-52, -184, 104, 184, U('acier'), `rx="14" ${ct(4)}`) + L('M-52-116H52', INK, 4) + L('M30-160v28M30-96v40', INK, 8) + R(-38, -168, 38, 26, PAP, `rx="4" ${ct(2)}`) + L('M-32-160h26M-32-151h18', VI, 3) + C(-26, -40, 14, OR, ct(2.5)) + C(-2, -34, 8, RG, ct(2));
  const boite = (txt) => R(-34, -28, 68, 56, '#d99a5c', `rx="7" ${ct(3)}`) + R(-8, -28, 16, 18, '#f2d09c', ct(1.5)) + T(0, 18, txt, { s: 22, f: INK, w: 900 });
  /* Le pique-notes et ses tickets. */
  const panneau = (txt, c, w, s = 22, o = {}) => chip(txt, c, s, { l: w, rx: 12, fond: o.fond || '#1d0b36', f: o.f });
  /* La nacelle d'une grande roue, accrochée en (0,0). */
  const nacelle = (c, nom, w = 124) => L('M0 0V16', INK, 7) + F(`M-46 34Q-40 10 0 8Q40 10 46 34z`, c, ct(3)) + R(-34, 34, 68, 30, '#ffd98a', ct(2.5)) + F('M-46 62H46Q42 98 20 100H-20Q-42 98-46 62z', c, ct(3)) + R(-46, 60, 92, 9, U('or'), ct(2)) + C(0, 0, 8, U('or'), ct(2.5)) + G(0, 80, chip(nom, OR, 22, { l: w }));
  /* Les outils du râtelier, centrés. */
  const OUTILS = {
    loupe: L('M10 12L34 40', INK, 17) + L('M10 12L33 39', '#b4712e', 10) + C(-6, -8, 26, '#bff1ff', `fill-opacity=".45" stroke="${INK}" stroke-width="10"`) + C(-6, -8, 26, 'none', `stroke="${OR}" stroke-width="5"`),
    cle: F('M-8-14V28Q-20 34-17 48Q-12 58 0 58T17 48Q20 34 8 28V-14Q22-20 20-36Q18-48 8-52V-34L0-28-8-34V-52Q-18-48-20-36Q-22-20-8-14z', U('acier'), ct(3)),
    marteau: R(-7, -28, 14, 80, U('bois'), `rx="6" ${ct(3)}`) + F('M-30-48H16Q34-46 40-30Q26-38 14-30V-24H-30z', U('acier'), ct(3)),
    gomme: R(-26, -20, 52, 40, U('rouge'), `rx="9" ${ct(3)}`) + R(-26, -2, 52, 12, PAP),
  };
  const ratelier = (w, h) => R(-w / 2, -h / 2, w, h, U('bois'), `rx="16" ${ct(4)}`) + R(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, '#6c3e34', `rx="8" ${ct(2.5)}`) + many(Math.floor((w - 40) / 36) * Math.floor((h - 40) / 36), (i) => { const m = Math.floor((w - 40) / 36); return C(-w / 2 + 38 + (i % m) * 36, -h / 2 + 38 + Math.floor(i / m) * 36, 3.4, '#3a1c22', 'opacity=".7"'); });
  /* Une page de calendrier. */
  const page = (jour, mois, c) => R(-64, -72, 128, 146, '#0b0318', 'rx="12" opacity=".35" transform="translate(6 8)"') + R(-64, -72, 128, 146, U('pap'), `rx="12" ${ct(3.5)}`) + R(-64, -72, 128, 36, c, `rx="12" ${ct(3)}`) + [-30, 30].map((x) => R(x - 4, -86, 8, 24, U('or'), `rx="4" ${ct(2)}`)).join('') + T(0, 26, jour, { s: 58, f: INK, w: 900 }) + T(0, 58, mois, { s: 22, f: GR });
  const sablier = () => L('M-24-40H24M-24 40H24', INK, 9) + F('M-18-36H18L3 0 18 36H-18L-3 0z', '#bff1ff', `${ct(3)} fill-opacity=".7"`) + F('M-10-26H10L0-6z', OR) + F('M-14 33H14L0 16z', OR) + L('M0-4V16', OR, 3, 'stroke-dasharray="3 5"');
  const enveloppe = (c = PAP) => R(-46, -30, 92, 60, c, `rx="6" ${ct(3)}`) + L('M-46-28L0 8 46-28', INK, 3);
  const sc = (a, z, corps) => `<g data-fx="fade" data-a="${a}" data-d="0.35"${z == null ? '' : ` data-z="${z}"`}>${corps}</g>`;
  const SOL = (tel) => (tel ? 682 : 496);

  /* ================= La fête, la nuit ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(23);
    const etoiles = many(90, () => C(h() * W, h() * sol * 0.72, 0.7 + h() * 1.5, '#fff', `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`));
    const tente = (x, l, ht) => { const y = sol - 26 - ht, e = y + ht * 0.55; return F(`M${x + 8} ${sol}V${e}H${x + l - 8}V${sol}z`, '#351a5a') + F(`M${x + l / 2} ${y}Q${x + l * 0.35} ${e - 16} ${x - 6} ${e}H${x + l + 6}Q${x + l * 0.65} ${e - 16} ${x + l / 2} ${y}z`, '#47216c') + many(6, (i) => F(`M${x - 6 + (i * (l + 12)) / 6} ${e}q${(l + 12) / 12} 16 ${(l + 12) / 6} 0z`, '#47216c')) + L(`M${x + l / 2} ${y}v-18`, '#5a2c80', 2.5) + F(`M${x + l / 2} ${y - 18}l16 5-16 5z`, '#7a3f96'); };
    const R0 = tel ? 120 : 150, rx = tel ? 408 : 830, ry = tel ? 260 : 250;
    const roue = C(0, 0, R0, 'none', 'stroke="#b9a2ee" stroke-width="5"') + C(0, 0, R0 * 0.8, 'none', 'stroke="#9c86d4" stroke-width="3"') + many(12, (i) => L(`M0 0L${n(R0 * Math.cos((i * Math.PI) / 6))} ${n(R0 * Math.sin((i * Math.PI) / 6))}`, '#9c86d4', 2.5)) + many(24, (i) => ampoule(R0 * Math.cos((i * Math.PI) / 12), R0 * Math.sin((i * Math.PI) / 12), i % 2 ? '#ffd96b' : '#ff9fc8', 3)) + many(8, (i) => G(R0 * Math.cos((i * Math.PI) / 4), R0 * Math.sin((i * Math.PI) / 4), F('M-13 8Q0-6 13 8v12q-13 9-26 0z', ['#8a4fc4', '#e5973e', '#23939f', '#d0449a'][i % 4], ct(2)))) + C(0, 0, 16, U('or'), ct(3));
    const guirlande = (x0, x1, y, creux) => L(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + creux * 2} ${x1} ${y}`, '#150a2e', 2.5) + many(13, (i) => { const u = (i + 0.5) / 13; return AMB('flick', 0.55, 2.1, ampoule(x0 + u * (x1 - x0), y + 4 * creux * u * (1 - u) + 6, ['#ffd96b', '#ff9fc8', '#8ff3ec'][i % 3], 3.4), i * 0.19); });
    return {
      html: R(-10, -10, W + 20, H + 20, U('nuit')) + etoiles + C(rx, ry, R0 * 1.4, U('rose')) + `<g opacity=".34">${L(`M${rx} ${ry}L${rx - 80} ${sol}M${rx} ${ry}L${rx + 80} ${sol}`, '#bda8ee', 8)}${G(rx, ry, AMB('spin', 6, 1, roue))}</g>`
        + (tel ? tente(-60, 200, 130) + tente(320, 220, 100) : tente(-40, 190, 170) + tente(150, 130, 110) + tente(540, 150, 120))
        + guirlande(-20, W * 0.5, 50, 12) + guirlande(W * 0.5, W + 20, 50, 12)
        + R(-10, sol - 16, W + 20, H - sol + 30, U('sol')) + R(-10, sol - 22, W + 20, 7, '#b76a78')
        + many(Math.ceil(W / 60) + 6, (i) => L(`M${W / 2 + (i - (Math.ceil(W / 60) + 6) / 2) * 60} ${sol - 12}L${W / 2 + (i - (Math.ceil(W / 60) + 6) / 2) * 96} ${H + 6}`, '#1c0818', 2, 'opacity=".45"')) + EL(W / 2, sol + 8, W * 0.44, 44, U('halo'), 'opacity=".22"'),
    };
  }

  const plans = {};

  /* 1. Quarante fois : l'addition qui monte au jeu de force, et le pique-notes qui déborde. */
  plans['Quarante fois'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), s1 = k.albert - 0.45, s3 = k.question - 0.4;
    const tx = tel ? 392 : 800, th = tel ? 300 : 300;
    const tour = R(-34, -th, 68, th, '#2a1250', `rx="10" ${ct(4)}`) + many(8, (i) => L(`M-34 ${-th + 20 + i * (th - 40) / 7}h14`, '#ffe9a8', 3)) + L(`M0 ${-th + 12}V-16`, '#6a4a96', 7) + C(0, -th - 24, 28, U('or'), ct(3.5)) + T(0, -th - 16, '🔔', { s: 24 }) + R(-52, -18, 104, 22, U('rouge'), `rx="6" ${ct(3)}`) + `<g data-id="palet">${R(-22, -18, 44, 26, U('rouge'), `rx="7" ${ct(3)}`)}</g>`;
    const px = tel ? 340 : 640, base = sol - 4;
    const pile = many(40, (i) => `<g data-id="t${i}" opacity="0">${G(px + ((i * 37) % 23) - 11, base - 22 - i * (tel ? 5.4 : 5), `<g transform="rotate(${((i * 53) % 25) - 12})">${R(-52, -9, 104, 18, U('pap'), `rx="2" ${ct(2)}`)}${L('M-40 0h50', i % 2 ? VI : OG, 3)}</g>`)}</g>`);
    return {
      html: sc(0, s1,
          IN(tel ? 100 : 180, sol, 0, qui('client', tel ? 200 : 220, 'Un client', TQ), 'rise')
          + IN(tel ? 110 : 200, sol - (tel ? 206 : 228), k.client, bulle('Mes commandes|de fromage ?', TQ, 'g', 22), 'pop')
          + IN(tel ? 272 : 560, sol, k.emballe, qui('robot', tel ? 160 : 190, 'Claude', OG), 'pop')
          + `<g data-id="tourne">${many(5, (i) => `<g data-id="v${i}">${ticket(74, 44, { c: OG, bh: 10 })}${L('M-24 0h48M-24 10h30', VI, 3)}</g>`)}</g>`
          + IN(tx, sol, k.client + 0.6, tour, 'rise')
          + IN(tel ? 240 : 500, tel ? 178 : 140, k.quinze, enseigne('× 15', tel ? 'le prix habituel' : 'le prix d’une conversation habituelle', tel ? 260 : 420, { s: 40 }), 'stamp'))
        + sc(k.albert - 0.1, s3,
          IN(tel ? 100 : 180, sol, k.albert, qui('albert', tel ? 210 : 240, 'Albert', VE), 'gauche')
          + IN(tel ? 130 : 250, tel ? 136 : 130, k.albert + 0.3, panneau('Le journal', OR, tel ? 190 : 220, 24), 'pop', { z: k.puissant - 0.3 })
          + ombre(0) + L(`M${px} ${base}V${tel ? 380 : 226}`, '#dcd6f4', 7) + EL(px, base, 80, 14, U('or'), ct(3)) + pile
          + IN(tel ? 190 : 400, tel ? 330 : 300, k.albert + 0.5, `<g transform="rotate(-4)">${R(-104, -96, 208, 192, U('bois'), `rx="10" ${ct(4)}`)}${R(-92, -86, 184, 172, U('pap'), `rx="5" ${ct(2.5)}`)}${T(0, -54, 'journal', { s: 22, f: GR })}${[0, 1, 2, 3].map((i) => T(-80, -18 + i * 30, 'recherche', { s: 19, f: INK, a: 'start' }) + T(80, -18 + i * 30, 'erreur', { s: 19, f: RG, a: 'end' })).join('')}</g>`, 'pop', { z: k.relance - 0.2 })
          + IN(px, tel ? 338 : 178, k.relance, `<g>${R(-98, -46, 196, 88, '#1d0b36', `rx="16" stroke="${OR}" stroke-width="4"`)}<g data-id="compte">${T(0, 20, '× 1', { s: 58, f: '#fff3c4', w: 900 })}</g></g>`, 'pop')
          + IN(px, tel ? 262 : 110, k.relance + 0.3, panneau('La même recherche', OG, tel ? 250 : 280, 22), 'drop')
          + IN(tel ? 340 : 820, tel ? 520 : 330, k.meme, `<g transform="rotate(-12)">${R(-86, -32, 172, 62, PAP, `rx="10" stroke="${RG}" stroke-width="7"`)}${T(0, 12, 'ERREUR', { s: 34, f: RG, w: 900 })}</g>`, 'stamp')
          + IN(tel ? 130 : 210, sol - (tel ? 216 : 246), k.puissant - 0.1, bulle(tel ? 'Il nous faut un|modèle plus puissant.' : 'Il nous faut un modèle|plus puissant.', VE, 'g', 22), 'pop'))
        + sc(k.question - 0.1, null,
          IN(tel ? 240 : 480, sol, k.question, chef(tel ? 270 : 280), 'pop')
          + IN(W / 2, tel ? 190 : 140, k.question, enseigne(tel ? 'Le problème…' : 'Le problème, c’est vraiment Claude ?', tel ? 'c’est vraiment Claude ?' : '', tel ? 380 : 760, { s: tel ? 38 : 38 }), 'stamp')
          + [[-1, k.question + 0.5], [1, k.question + 0.8]].map(([d, a]) => IN(W / 2 + d * (tel ? 160 : 270), tel ? 340 : 300, a, AMB('bob', 7, 2.2, T(0, 24, '?', { s: 86, f: OR, w: 900, p: `stroke="${INK}" stroke-width="8" paint-order="stroke"` }), d), 'pop')).join('')),
      tick(t, $) {
        const p = $('palet'); if (p) p.setAttribute('transform', `translate(0 ${n(-pr(t, k.quinze - 0.5, 1.1, E.back) * (th - 24))})`);
        for (let i = 0; i < 5; i++) { const g = $('v' + i); if (!g) continue; const a = t * (1.2 + pr(t, k.emballe, 3) * 2) + i * 1.257, cx = tel ? 286 : 560, cy = sol - (tel ? 240 : 270); g.setAttribute('transform', `translate(${n(cx + Math.cos(a) * (tel ? 58 : 100))} ${n(cy + Math.sin(a) * (tel ? 30 : 36))})`); g.style.opacity = t > k.emballe + i * 0.2 ? 1 : 0; }
        const nb = t < k.relance ? 0 : Math.max(1, Math.round(1 + 39 * cl((t - k.relance) / Math.max(0.8, k.meme - k.relance))));
        for (let i = 0; i < 40; i++) { const g = $('t' + i); if (g) g.style.opacity = i < Math.max(3, nb) ? 1 : 0; }
        const c = $('compte'); if (c) c.firstChild.textContent = '× ' + Math.max(1, nb);
      },
    };
  };

  /* 2. La cuisine : le chef annonce, le commis vérifie, va chercher, rapporte. */
  plans['La cuisine'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), h = tel ? 190 : 220;
    const xc = tel ? 84 : 170, xm = tel ? 240 : 490, xf = tel ? 408 : 830;
    const porte = R(-9, -150, 18, 150, U('or'), `rx="5" ${ct(3)}`) + C(0, -162, 14, OR, ct(3));
    return {
      html: G(W / 2, tel ? 60 : 56, sc(k.cuisine - 0.3, null, auvent(tel ? 500 : 980)))
        + IN(xf, sol, k.cuisine, K(0, 0, tel ? 0.86 : 1, frigo()), 'drop') + IN(tel ? 420 : 690, tel ? sol - 176 : sol, k.cuisine + 0.3, K(0, 0, tel ? 0.75 : 1, marmite()), 'drop')
        + IN(xc, sol, k.chef, chef(h, tel ? 'Claude' : 'Claude, le chef'), 'gauche')
        + IN(W / 2, tel ? 168 : 160, k.chef + 0.4, panneau(tel ? 'Un chef|un peu spécial' : 'Un chef un peu spécial', OG, tel ? 260 : 320, 26), 'pop', { z: k.annonce - 0.3 })
        + IN(tel ? 408 : 690, tel ? sol - 216 : sol - 110, k.casseroles, ko(30), 'stamp', { z: k.commis - 0.2 }) + IN(xf, sol - (tel ? 100 : 110), k.frigo, ko(30), 'stamp', { z: k.commis - 0.2 })
        + IN(tel ? 60 : 150, sol - h - 12, k.annonce + 0.3, bulle(tel ? 'Sors-moi la|commande 412.' : 'Sors-moi la commande 412.', OG, 'g', 22), 'pop', { z: k.permis - 0.2 })
        + `<g data-id="ordre" opacity="0">${bon('ticket', '412', OG, 96, { s: 26 })}</g>`
        + `<g data-id="commis">${sc(k.commis - 0.3, null, commis(h, tel ? 'Le commis' : 'Le commis') + `<g data-id="boite" opacity="0">${G(tel ? 44 : 52, -h * 0.34, boite('412'))}</g>`)}</g>`
        + IN(tel ? 262 : 510, sol - h - 44, k.permis - 0.1, R(-96, -28, 192, 56, '#10361f', `rx="28" stroke="${VE}" stroke-width="4"`) + G(-62, 0, ok(19)) + T(20, 8, 'permis ?', { s: 24 }), 'pop', { z: k.va + 0.4 })
        + IN(tel ? 250 : 480, sol - h - 12, k.rapporte, bulle(tel ? 'La voici :|livraison jeudi.' : 'La voici : livraison jeudi.', TQ, 'd', 22), 'pop', { z: k.code - 0.2 })
        + IN(xm, tel ? sol - h - 52 : sol - h - 40, k.code, panneau('le code d’Albert', TQ, tel ? 220 : 240, 22), 'pop', { z: k.harness - 0.1 })
        + IN(xm, tel ? sol - h - 58 : sol - h - 46, k.harness, enseigne('harness', '', tel ? 200 : 220, { s: 34 }), 'stamp', { z: k.garantie - 0.3 })
        + IN(W / 2, tel ? 172 : 160, k.tooluse, enseigne('tool use', 'Claude demande, ton code exécute', tel ? 420 : 500, { s: 48 }), 'stamp', { z: k.garantie - 0.3 })
        + IN(W / 2, tel ? 150 : 108, k.garantie, panneau(tel ? 'Ce qui doit être garanti|se place ici' : 'Ce qui doit être garanti se place ici', OR, tel ? 360 : 460, 24), 'pop')
        + IN(tel ? 330 : 620, sol, k.entre - 0.2, porte, 'leve')
        + IN(tel ? 240 : 480, tel ? 250 : 172, k.entre, `<g>${T(0, 8, 'la demande', { s: 24, f: '#ffd0a8' })}</g>` + G(tel ? -130 : -160, 0, F('M-14-10L10 0-14 10z', OG)) + G(tel ? -0 : 0, 40, panneau('les contrôles', TQ, 200, 22)) + G(0, 80, T(0, 8, 'le geste', { s: 24, f: '#a8f4f2' })), 'rise')
        + IN(tel ? 268 : 540, sol - h * 0.55, k.non, K(0, 0, 1, L('M0 34V80', INK, 11) + C(0, 0, 40, U('rouge'), ct(4)) + T(0, 10, 'NON', { s: 28, f: '#fff', w: 900 })), 'stamp'),
      tick(t, $) {
        const o = $('ordre'), p = pr(t, k.commis - 0.5, 0.9, E.io); if (o) { o.setAttribute('transform', `translate(${n(lerp(xc + 60, xm - 20, p))} ${n(sol - h * 0.62 - Math.sin(p * Math.PI) * 70)}) rotate(${n((1 - p) * -14)})`); o.style.opacity = t > k.annonce + 0.5 && t < k.va + 0.2 ? 1 : 0; }
        const c = $('commis'); if (!c) return;
        const aller = pr(t, k.va, 0.8, E.io), retour = pr(t, k.rapporte - 0.7, 0.8, E.io), x = lerp(xm, xf - (tel ? 70 : 110), aller - retour);
        c.setAttribute('transform', `translate(${n(x)} ${n(sol - Math.abs(Math.sin((aller + retour) * 14)) * ((aller > 0 && aller < 1) || (retour > 0 && retour < 1) ? 7 : 0))})`);
        const b = $('boite'); if (b) b.style.opacity = t > k.va + 0.85 && t < k.code ? 1 : 0;
      },
    };
  };

  /* 3. Les tickets : la souche et son talon, la grande roue de la boucle, trois tickets d'un coup. */
  plans['Les tickets'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), a2 = k.lit - 0.4, a3 = k.trois - 0.4, a4 = k.deux - 0.4, a5 = k.coupee - 0.5;
    const souche = (num, titre, txt, c) => bon(titre, `n° ${num}|${txt}`, c, tel ? 196 : 240, { s: 26 });
    const ex = tel ? 125 : 300, rx = tel ? 355 : 660;
    const cx = W / 2, cy = tel ? 330 : 262, Rr = tel ? 148 : 156;
    const rouef = C(0, 0, Rr, 'none', `stroke="${INK}" stroke-width="14"`) + C(0, 0, Rr, 'none', 'stroke="#cdbcf6" stroke-width="8"') + many(18, (i) => L(`M0 0L${n(Rr * Math.cos((i * Math.PI) / 9))} ${n(Rr * Math.sin((i * Math.PI) / 9))}`, '#a793dc', 2.5)) + many(30, (i) => ampoule(Rr * Math.cos((i * Math.PI) / 15), Rr * Math.sin((i * Math.PI) / 15), i % 2 ? '#ffd96b' : '#fff1cf', 3));
    const NAC = [[OG, 'Demander'], ['#23939f', 'Exécuter'], ['#c9902a', 'Lire']];
    const trois = [['la commande', OG, k.trois], ['le stock', '#23939f', k.stock], ['la livraison', VI, k.livraison]];
    const h = tel ? 170 : 190;
    return {
      html: sc(0, a2,
          IN(ex, tel ? 250 : 210, k.numero, souche(1, 'la demande', '412', OG), 'gauche')
          + IN(rx, tel ? 250 : 210, k.memenum - 0.2, souche(1, 'la réponse', 'jeudi', '#23939f'), 'droite')
          + IN(W / 2, tel ? 250 : 210, k.memenum + 0.4, C(0, 0, 30, '#1d0b36', `stroke="${OR}" stroke-width="4"`) + T(0, 12, '=', { s: 38, f: OR }), 'pop')
          + IN(ex, tel ? 430 : 372, k.manque, souche(2, 'la demande', 'stock', OG), 'gauche')
          + IN(rx, tel ? 430 : 372, k.manque + 0.4, R(-96, -52, 192, 104, '#1d0b36', `rx="12" stroke="${RG}" stroke-width="4" stroke-dasharray="12 10" opacity=".9"`) + T(0, 16, '?', { s: 52, f: RG, w: 900 }), 'fade')
          + IN(W / 2, tel ? 565 : 468, k.rejette, `<g transform="rotate(-5)">${R(-(tel ? 200 : 260), -34, tel ? 400 : 520, 66, PAP, `rx="12" stroke="${RG}" stroke-width="7"`)}${T(0, 10, tel ? 'L’API rejette la suite' : 'L’API rejette la requête suivante', { s: 28, f: RG, w: 900, max: tel ? 370 : 490 })}</g>`, 'stamp'))
        + sc(a2 + 0.3, a3,
          L(`M${cx} ${cy}L${cx - 90} ${sol - 10}M${cx} ${cy}L${cx + 90} ${sol - 10}`, '#bda8ee', 11) + R(cx - 120, sol - 16, 240, 18, U('or'), `rx="6" ${ct(3)}`)
          + `<g transform="translate(${cx} ${cy})"><g data-id="roue">${rouef}</g></g>`
          + NAC.map(([c, nom], i) => `<g data-id="nac${i}">${nacelle(c, nom, 130)}</g>`).join('')
          + G(cx, cy, C(0, 0, 50, U('or'), ct(4)) + C(0, 0, 38, '#1d0b36') + T(0, 9, 'agent', { s: 24, f: '#fff3c4' }))
          + IN(tel ? 100 : 150, tel ? 562 : 190, k.decide, panneau(tel ? 'Il décide…' : 'Le chef décide…', OG, tel ? 170 : 240, 22), 'gauche', { z: k.boucle - 0.2 })
          + IN(tel ? 100 : 150, tel ? 622 : 258, k.nouveau, panneau(tel ? 'un nouveau|ticket' : 'un nouveau ticket', OR, tel ? 170 : 240, 22), 'pop')
          + IN(tel ? 380 : 790, tel ? 622 : 258, k.pret, panneau('c’est prêt ✓', VE, tel ? 170 : 220, 24), 'pop')
          + IN(tel ? 240 : 790, tel ? 108 : 400, k.boucle, enseigne('boucle d’agent', '', tel ? 340 : 310, { s: 34 }), 'stamp'))
        + sc(a3 + 0.3, a4,
          IN(tel ? 240 : 150, sol, a3 + 0.35, chef(tel ? 150 : 210, 'Claude'), 'gauche')
          + trois.map(([nom, c, a], i) => { const x = tel ? 88 + i * 152 : 390 + i * 210; return IN(x, tel ? 262 : 224, a, bon(`ticket ${i + 1}`, nom, c, tel ? 146 : 186, { s: tel ? 20 : 22 }), 'drop') + IN(x, tel ? 390 : 372, a + 0.6, K(0, 0, tel ? 0.9 : 1, boite('✓')), 'rise') + DRAW(`M${x} ${tel ? 308 : 272}V${tel ? 356 : 336}`, '#fff3c4', 5, a + 0.3, 0.4); }).join('')
          + IN(W / 2, tel ? 120 : 108, k.trois, panneau('Trois tickets d’un coup', OR, tel ? 320 : 340, 24), 'pop', { z: k.lectures - 0.2 })
          + IN(W / 2, tel ? 120 : 108, k.lectures, panneau(tel ? 'En même temps :|2 allers-retours évités' : 'En même temps : 2 allers-retours évités', VE, tel ? 360 : 470, 24), 'stamp')
          + IN(tel ? 240 : 600, tel ? 470 : 450, k.lectures + 0.2, panneau('trois lectures', TQ, 220, 22), 'pop'))
        + sc(a4 + 0.3, a5,
          IN(W / 2, tel ? 130 : 110, k.deux, panneau(tel ? 'Deux modifications|de la même commande' : 'Deux modifications de la même commande', OR, tel ? 330 : 490, 24), 'pop')
          + R(tel ? 20 : 120, sol - 110, tel ? 250 : 500, 26, '#3a2466', `rx="13" ${ct(3.5)}`) + AMB('dash', 30, 1, L(`M${tel ? 30 : 130} ${sol - 97}H${tel ? 260 : 610}`, '#a793dc', 5, 'stroke-dasharray="14 16"'))
          + IN(tel ? 398 : 800, sol, k.deux, commis(h, tel ? 'Le commis' : 'Le commis'), 'droite')
          + `<g data-id="f1">${bon('modifier', '412', VI, 110, { s: 28 })}</g><g data-id="f2">${bon('modifier', '412', OG, 110, { s: 28 })}</g>`
          + IN(tel ? 150 : 370, tel ? 300 : 250, k.apres, panneau(tel ? 'l’une après|l’autre' : 'l’une après l’autre', TQ, tel ? 220 : 300, 30), 'stamp'))
        + sc(a5 + 0.3, null,
          IN(tel ? 150 : 330, tel ? 270 : 270, k.coupee - 0.2, `<g transform="rotate(-7)">${F('M-110-70H110V18L84 2 60 30 30 6 6 38-26 10-52 34-80 8-110 26Z', U('pap'), ct(3.5))}${R(-108, -68, 216, 28, RG)}${T(0, -47, 'ticket', { s: 20, f: '#fff' })}${T(0, -4, 'modifier la comm…', { s: 22, f: INK })}</g>`, 'drop')
          + IN(tel ? 150 : 330, tel ? 380 : 390, k.coupee + 0.4, `<g transform="rotate(12)">${F('M-60-10L-34-26-8 2 20-20 46 6 70-14V34H-60Z', U('pap'), ct(3))}</g>`, 'drop')
          + IN(tel ? 380 : 760, sol, a5 + 0.35, commis(tel ? 210 : 230, 'Le commis'), 'droite')
          + IN(tel ? 240 : 600, tel ? 500 : 180, k.rien, enseigne(tel ? 'On n’exécute rien' : 'On n’exécute rien', 'la demande est coupée', tel ? 330 : 360, { s: 32 }), 'stamp')),
      tick(t, $) {
        const r = $('roue'); if (r) { const rot = pr(t, k.decide - 0.5, 3) * 120 + Math.max(0, t - k.tour) * 55 + (t - k.lit) * 6; r.setAttribute('transform', `rotate(${n(rot % 360)})`); for (let i = 0; i < 3; i++) { const g = $('nac' + i); if (g) { const a = ((-90 + i * 120 + rot) * Math.PI) / 180; g.setAttribute('transform', `translate(${n(cx + Math.cos(a) * Rr)} ${n(cy + Math.sin(a) * Rr)}) scale(${tel ? 0.82 : 0.9})`); } } }
        for (const [id, a, dx] of [['f1', k.deux + 0.2, 0], ['f2', k.apres + 0.2, 1]]) { const g = $(id); if (!g) continue; const p = pr(t, a, 1.5, E.io), attend = tel ? 70 + (1 - dx) * 130 : 200 + (1 - dx) * 230, x = lerp(attend, tel ? 340 : 740, p); g.setAttribute('transform', `translate(${n(x)} ${n(sol - 164)})`); g.style.opacity = p < 0.97 ? 1 : 0; }
      },
    };
  };

  /* 4. Le commis qui ne dit rien : la cave de la base, sa limite cachée, puis la réponse utile. */
  plans['Le commis qui ne dit rien'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), h = tel ? 180 : 210, b2 = k.change - 0.4, b3 = k.api - 0.4, b4 = k.vide - 0.5;
    const xc = tel ? 80 : 150, xm = tel ? 390 : 590;
    const cave = ombre(86) + R(-82, -230, 164, 230, U('bois'), `rx="14" ${ct(4)}`) + [0, 1, 2, 3].map((i) => R(-66, -212 + i * 52, 132, 40, '#3a1c22', `rx="6" ${ct(2)}`) + [-40, 0, 40].map((x) => EL(x, -192 + i * 52, 16, 15, '#ffd45e', ct(2.5)) + C(x - 4, -196 + i * 52, 3, '#c9861c')).join('')).join('');
    const semaines = (x, y, w, a) => { const lots = [7, 7, 7, 7, 2]; let acc = 0; return lots.map((j, i) => { const l = (w * j) / 30, x0 = x + (w * acc) / 30; acc += j; return IN(x0 + l / 2, y, a + i * 0.35, R(-l / 2 + 2, -26, l - 4, 52, [OG, '#ffd257', '#4be3df', '#c59bff', '#ff8ab8'][i], `rx="8" ${ct(3)}`) + T(0, 8, i === 4 ? '2 j' : tel ? '7 j' : '7 jours', { s: 20, f: INK }), 'pop'); }).join(''); };
    return {
      html: sc(0, b2,
          IN(tel ? 240 : 830, tel ? sol : sol, 0, K(0, 0, tel ? 0.72 : 1, cave) + G(0, tel ? -194 : -250, chip('la base', OR, 22)), 'rise')
          + IN(xc, sol, 0, chef(h, 'Claude'), 'gauche') + IN(xm, sol, 0.2, commis(h, 'Le commis'), 'rise')
          + IN(W / 2, tel ? 108 : 106, k.quarante, panneau('Nos quarante tickets', OG, tel ? 300 : 320, 24), 'pop', { z: k.trente - 0.2 })
          + IN(tel ? 50 : 110, sol - h - 14, k.trente, bulle(tel ? 'Les commandes|des 30 derniers|jours.' : 'Les commandes des|30 derniers jours.', OG, 'g', 22), 'pop', { z: k.erreur - 0.3 })
          + IN(tel ? 240 : 830, tel ? 282 : 176, k.maj, panneau('mise à jour', VI, 190, 22), 'drop', { z: k.sept })
          + IN(tel ? 240 : 830, tel ? 282 : 176, k.sept, `<g>${R(-94, -40, 188, 76, OR, `rx="12" ${ct(4)}`)}${T(0, -8, '7 jours maximum', { s: 19, f: INK })}${T(0, 22, 'à la fois', { s: 22, f: INK, w: 900 })}</g>`, 'stamp', tel ? { z: k.autre - 0.2 } : {})
          + IN(tel ? 430 : 610, sol - h - 14, k.erreur + 0.5, bulle('Erreur.', RG, 'd', 34), 'pop', { z: k.autre })
          + IN(tel ? 50 : 110, sol - h - 14, k.dequoi - 0.5, bulle(tel ? 'Erreur ? Mais|erreur de quoi ?' : 'Erreur ? Mais erreur de quoi ?', OG, 'g', 22), 'pop', { z: k.autre - 0.1 })
          + ['Du 1er au 30 ?', 'Le mois dernier ?', '30 jours, encore ?'].map((x, i) => IN(W / 2 + (tel ? (i - 1) * 40 : -20 + (i - 1) * 50), (tel ? 170 : 150) + i * (tel ? 76 : 72), k.autre + i * 0.8, `<g transform="rotate(${(i - 1) * 4})">${K(0, 0, 1, bon('nouvel essai', x, OG, 240, { s: 22 }))}</g>`, 'drop', { z: k.change - 0.4 })).join('')
          + IN(tel ? 240 : 380, tel ? 396 : 400, k.attend, panneau(tel ? 'C’est ce qu’on|attend de lui' : 'C’est ce qu’on attend de lui', VE, tel ? 230 : 320, 22), 'stamp'))
        + sc(b2 + 0.3, b3,
          IN(xc, sol, b2 + 0.35, chef(h, 'Claude'), 'gauche') + IN(tel ? 390 : 810, sol, b2 + 0.35, commis(h, 'Le commis'), 'droite')
          + IN(tel ? 124 : 180, tel ? 110 : 110, k.change, panneau('Albert réécrit', VE, tel ? 200 : 220, 22), 'pop', { z: k.corrige - 0.2 })
          + IN(W / 2, tel ? 232 : 196, k.max, bon('la nouvelle réponse', tel ? '7 jours maximum.|Tu en as demandé 30.' : '7 jours maximum. Tu en as demandé 30.', '#23939f', tel ? 400 : 520, { s: 28 }), 'stamp')
          + IN(tel ? 240 : 470, sol, b2 + 0.5, qui('albert', tel ? 170 : 180, '', VE), 'rise')
          + semaines(tel ? 20 : 180, tel ? 372 : 336, tel ? 440 : 600, k.corrige)
          + IN(tel ? 60 : 130, sol - h - 14, k.corrige - 0.1, bulle(tel ? 'Alors, semaine|par semaine.' : 'Alors, semaine par semaine.', OG, 'g', 22), 'pop'))
        + sc(b3 + 0.3, b4,
          IN(W / 2, tel ? 136 : 118, k.api, enseigne('is_error', 'dans l’API : on signale l’échec', tel ? 400 : 440, { s: 46 }), 'stamp')
          + IN(W / 2, tel ? 310 : 274, k.signale - 0.2, bon('tool_result', 'is_error: true|"7 jours max, 30 demandés"', RG, tel ? 420 : 480, { s: 25 }), 'drop')
          + IN(tel ? 240 : 300, tel ? 480 : 420, k.quoi, G(0, 0, panneau(tel ? 'quoi corriger' : 'quoi corriger', VE, tel ? 300 : 280, 28)), 'gauche')
          + IN(tel ? 240 : 660, tel ? 562 : 420, k.insister, panneau(tel ? 'ou : ne pas insister' : 'ou : ne pas insister', OR, tel ? 300 : 300, 28), 'droite'))
        + sc(b4 + 0.3, null,
          IN(xc, sol, b4 + 0.35, chef(h + 10, 'Claude'), 'gauche')
          + IN(tel ? 320 : 600, tel ? 420 : 370, k.vide - 0.2, `<g>${EL(0, 40, tel ? 130 : 160, 30, '#0b0318', 'opacity=".4"')}${EL(0, 20, tel ? 128 : 160, 44, U('acier'), ct(4))}${EL(0, 16, tel ? 92 : 118, 28, '#dcd6f4', ct(2))}${T(0, 24, '" "', { s: 34, f: GR })}</g>`, 'rise')
          + IN(tel ? 60 : 180, sol - h - 24, k.croirait, bulle(tel ? 'Il n’y a rien|à trouver ?' : 'Il n’y a rien à trouver ?', OG, 'g', 24), 'pop')
          + IN(W / 2, tel ? 150 : 130, k.vide, panneau('Jamais de réponse vide', RG, tel ? 340 : 400, 28), 'stamp')
          + IN(tel ? 430 : 730, tel ? 380 : 320, k.vide + 0.5, ko(34), 'stamp')),
    };
  };

  /* 5. L'étiquette : le râtelier d'outils, et ce que dit l'étiquette. */
  plans['L\'étiquette'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), c2 = k.bonne - 0.4, c3 = k.jour - 0.4, c4 = k.consigne - 0.5;
    const noms = ['loupe', 'cle', 'marteau', 'gomme'];
    const rw = tel ? 430 : 600, ry = tel ? 252 : 210;
    const accroche = (i) => (tel ? W / 2 - 150 + i * 100 : W / 2 - 210 + i * 140);
    const etiquette = (w, h) => F(`M${-w / 2} ${-h / 2 + 30}L${-w / 2 + 30} ${-h / 2}H${w / 2 - 30}L${w / 2} ${-h / 2 + 30}V${h / 2}H${-w / 2}Z`, U('pap'), ct(4)) + C(0, -h / 2 + 22, 10, '#3a1c22', ct(2.5));
    const h = tel ? 190 : 220;
    return {
      html: sc(0, c2,
          IN(W / 2, ry, 0.1, ratelier(rw, 190), 'drop')
          + noms.map((nm, i) => IN(accroche(i), ry - 22, 0.35 + i * 0.12, C(0, -54, 6, U('or'), ct(2)) + AMB('sway', 3, 3, OUTILS[nm], i * 0.27), 'pop') + IN(accroche(i), ry + 58, k.etiq + i * 0.12, L('M0-18V-8', '#e5c48a', 3) + R(-30, -10, 60, 26, U('pap'), `rx="5" ${ct(2)}`) + L('M-19 0h38M-19 8h26', VI, 3), 'drop')).join('')
          + IN(tel ? 380 : 780, sol, 0.2, chef(h, 'Claude'), 'droite')
          + IN(tel ? 320 : 730, sol - h - 14, k.comment + 0.4, bulle(tel ? 'Que demander ?' : 'Quoi demander ?', OG, 'd', 22), 'pop', { z: k.desc - 0.2 })
          + IN(tel ? 240 : 430, tel ? 108 : 98, k.desc, enseigne('description', '', tel ? 300 : 320, { s: 36 }), 'stamp', { z: c2 })
          + IN(tel ? 145 : 390, tel ? 462 : 394, k.avait, etiquette(tel ? 270 : 400, 126) + T(0, -4, 'loupe', { s: 20, f: GR }) + T(0, tel ? 30 : 34, tel ? '« Recherche|dans la base. »' : '« Recherche dans la base. »', { s: tel ? 24 : 28, f: INK, w: 900, max: tel ? 240 : 370 }), 'pop')
          + [1, 2, 3].map((i) => IN(accroche(i), ry - 92, k.tout + (i - 1) * 0.3, K(0, 0, 0.62, OUTILS.loupe), 'pop')).join('')
          + IN(tel ? 150 : 390, tel ? 580 : 484, k.tout, panneau('il s’en sert pour tout', RG, 290, 22), 'stamp'))
        + sc(c2 + 0.3, c3,
          IN(W / 2, tel ? 262 : 270, k.bonne - 0.2, etiquette(tel ? 420 : 560, tel ? 360 : 340) + T(0, tel ? -106 : -96, 'Une bonne étiquette dit…', { s: tel ? 26 : 30, f: INK, w: 900, max: tel ? 390 : 520 }), 'drop')
          + [['quand s’en servir', VE, k.quand], ['quand ne pas s’en servir', RG, k.pas], ['ce qu’on reçoit', VI, k.recoit]].map(([t, c, a], i) => IN(W / 2, (tel ? 226 : 236) + i * (tel ? 70 : 66), a, R(-(tel ? 186 : 230), -27, tel ? 372 : 460, 54, '#fff', `rx="12" stroke="${c}" stroke-width="4"`) + G(-(tel ? 154 : 190), 0, i === 1 ? ko(17) : ok(17)) + T(18, 9, t, { s: tel ? 23 : 28, f: INK, max: tel ? 300 : 370 }), 'gauche')).join('')
          + IN(tel ? 240 : 480, tel ? 530 : 478, k.clair, panneau(tel ? 'La réponse aussi|doit être claire' : 'Ce qu’on reçoit doit être clair, lui aussi', OR, tel ? 320 : 520, 24), 'pop'))
        + sc(c3 + 0.3, c4,
          IN(W / 2, tel ? 150 : 128, k.jour, bon('l’outil répond', 'livraison : "03/04"', RG, tel ? 340 : 400, { s: 32 }), 'drop')
          + IN(tel ? 120 : 270, tel ? 330 : 312, k.avril - 0.1, page('3', 'avril', VE) + G(0, 100, chip('la vraie date', VE, 20)), 'pop')
          + IN(tel ? 360 : 690, tel ? 330 : 312, k.mars - 0.2, page('4', 'mars', RG) + G(0, 100, chip('Claude annonce', RG, 20)), 'pop')
          + IN(tel ? 420 : 832, tel ? 250 : 240, k.mars + 0.5, ko(28), 'stamp')
          + IN(tel ? 150 : 400, sol, k.attend - 0.5, qui('client', tel ? 180 : 130, '', TQ), 'gauche')
          + IN(tel ? 330 : 560, sol - (tel ? 90 : 60), k.attend, AMB('sway', 10, 2.4, sablier()), 'pop')
          + IN(tel ? 240 : 730, tel ? 470 : 470, k.attend + 0.3, panneau('il attend pour rien', OR, 240, 22), 'pop'))
        + sc(c4 + 0.3, null,
          IN(tel ? 240 : 250, tel ? 130 : 130, k.consigne - 0.2, panneau(tel ? 'Une consigne de plus ?' : 'Une consigne de plus ?', GR, 290, 22) + G(tel ? 145 : 145, -20, ko(22)), 'pop', { z: k.corrige })
          + IN(tel ? 240 : 250, tel ? 130 : 130, k.corrige, panneau('On corrige l’outil', VE, 290, 26), 'stamp')
          + IN(tel ? 120 : 210, tel ? 272 : 282, k.corrige - 0.1, ratelier(tel ? 180 : 230, tel ? 160 : 180) + K(-6, -6, 1.3, OUTILS.loupe) + `<g data-id="cleq">${K(0, 0, 1, OUTILS.cle)}</g>`, 'pop')
          + IN(tel ? 240 : 650, tel ? 420 : 266, k.complete, bon('l’outil répond', '"2026-04-03T14:00+02:00"', VE, tel ? 380 : 420, { s: 30 }), 'drop')
          + [0, 1, 2].map((i) => IN(tel ? 100 + i * 140 : 520 + i * 140, sol, k.tous + i * 0.25, ombre(30) + perso('robot', tel ? 150 : 140), 'rise')).join('')
          + IN(tel ? 240 : 270, tel ? 496 : 444, k.tous + 0.2, panneau(tel ? 'tous les agents en profitent' : 'tous les agents en profitent', TQ, tel ? 360 : 340, 22), 'pop')),
      tick(t, $) { const c = $('cleq'); if (c) c.setAttribute('transform', `translate(${tel ? 36 : 54} ${tel ? -6 : -8}) rotate(${n(-40 + Math.sin(t * 8) * 16 * (t < k.complete ? 1 : 0))})`); },
    };
  };

  /* 6. La case en trop : le bon de remboursement, et la case qu'on découpe. */
  plans['La case en trop'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), d2 = k.strict - 0.5, d3 = k.forcer - 0.5;
    const fx = tel ? 240 : 610, fy = tel ? 260 : 244, fw = tel ? 420 : 470;
    const feuille = ticket(fw, 270, { c: '#23939f', bh: 46 }) + T(0, -102, 'Rembourser', { s: 28, f: '#fff', p: `stroke="${INK}" stroke-width="4" paint-order="stroke"` });
    const champ = (w, t, c, f = '#fff') => R(-w / 2, -30, w, 60, f, `rx="10" stroke="${c}" stroke-width="4"`) + T(0, 8, t, { s: 23, f: INK, max: w - 20 });
    const ciseaux = L('M-22-22L20 14M-22 22L20-14', INK, 10) + L('M-22-22L20 14M-22 22L20-14', '#e9e4ff', 5) + C(-28, -27, 11, 'none', `stroke="${RG}" stroke-width="7"`) + C(-28, 27, 11, 'none', `stroke="${RG}" stroke-width="7"`);
    const h = tel ? 180 : 220;
    return {
      html: sc(0, d2,
          IN(tel ? 78 : 150, sol, k.leon, qui('leon', h, 'Léon', '#a9b6ff'), 'gauche')
          + IN(fx, fy, k.ticket - 0.5, feuille, 'drop')
          + IN(fx, fy - 30, k.ticket + 0.4, champ(fw - 50, 'client : rempli par Claude', RG), 'fade', { z: k.retire + 0.4 })
          + IN(fx, fy + 48, k.ticket + 0.7, champ(fw - 50, tel ? 'montant : …' : 'montant : …', OR), 'fade', { z: k.plafond - 0.2 })
          + IN(tel ? 96 : 170, sol - h - 14, k.qui - 0.2, bulle('C’est Claude qui|remplit le client ?', '#a9b6ff', 'g', 22), 'pop', { z: k.retire - 0.2 })
          + IN(tel ? 420 : 880, tel ? 505 : 380, k.piege - 0.3, qui('voleur', tel ? 120 : 160, '', RG), 'droite', { z: k.retire - 0.2 })
          + `<g data-id="lettre" opacity="0">${enveloppe('#ffd0d8') + T(0, 22, 'piégé', { s: 20, f: RG, w: 900 })}</g>`
          + IN(tel ? 290 : 590, tel ? 575 : 440, k.piege + 0.4, panneau('« un autre client »', RG, 260, 22), 'stamp', { z: k.retire - 0.2 })
          + IN(fx + (tel ? 150 : 180), fy - 30, k.retire - 0.1, `<g data-id="ciseaux">${ciseaux}</g>`, 'pop', { z: k.sait })
          + IN(fx, fy - 30, k.retire + 0.6, champ(fw - 50, 'client : ajouté par le code', VE, '#dcffe9'), 'stamp')
          + IN(tel ? 310 : 370, tel ? 560 : 440, k.sait, panneau(tel ? 'Le code sait qui|est connecté' : 'Le code sait qui est connecté', VE, tel ? 260 : 330, 22), 'pop', { z: k.plafond - 0.2 })
          + IN(fx, fy + 48, k.plafond, champ(fw - 50, 'montant : 100 € au plus', OR, '#fff3c4'), 'stamp')
          + IN(tel ? 300 : 480, tel ? 560 : 444, k.humain - 0.2, panneau(tel ? 'au-dessus : accord|d’un humain' : 'au-dessus : accord d’un humain', OR, tel ? 280 : 350, 22), 'pop')
          + IN(tel ? 420 : 870, sol, k.humain, qui('employe', tel ? 120 : 160, '', OR), 'droite'))
        + sc(d2 + 0.3, d3,
          IN(tel ? 82 : 150, sol, d2 + 0.35, qui('albert', h, 'Albert', VE), 'gauche') + IN(tel ? 398 : 810, sol, d2 + 0.35, qui('leon', h, 'Léon', '#a9b6ff'), 'droite')
          + IN(tel ? 70 : 180, sol - h - 14, k.strict - 0.3, bulle(tel ? 'Oui, mais y a|strict : il remplit|bien les cases.' : 'Oui, mais y a strict :|il remplit bien les cases.', VE, 'g', 22), 'pop', { z: k.mauvais - 0.8 })
          + IN(tel ? 420 : 780, sol - h - 14, k.mauvais - 0.5, bulle(tel ? 'Le mauvais client,|ça reste le|mauvais client.' : 'Ça reste le|mauvais client.', '#a9b6ff', 'd', 22), 'pop', { z: k.forme })
          + IN(W / 2, tel ? 260 : 250, d2 + 0.6, ticket(tel ? 300 : 330, 176, { c: VI, bh: 14 }) + [['client : autre', RG, -32], ['montant : 40', VE, 30]].map(([t, c, y]) => R(-130, y - 24, 260, 48, '#fff', `rx="8" stroke="${c}" stroke-width="3.5"`) + T(0, y + 8, t, { s: 23, f: INK })).join(''), 'pop')
          + IN(W / 2 - (tel ? 100 : 230), tel ? 390 : 250, k.forme - 0.1, panneau('la forme ✓', VE, 180, 26), 'stamp')
          + IN(W / 2 + (tel ? 100 : 230), tel ? 390 : 250, k.forme + 0.8, panneau('le droit ✗', RG, 180, 26), 'stamp')
          + IN(W / 2, tel ? 122 : 110, k.forme, enseigne('strict', tel ? 'la forme, pas le droit' : 'vérifie la forme, pas le droit', tel ? 320 : 400, { s: 42 }), 'stamp'))
        + sc(d3 + 0.3, null,
          IN(W / 2, tel ? 108 : 112, k.forcer - 0.2, panneau('Forcer un outil précis ?', OR, tel ? 340 : 380, 26), 'pop')
          + [['Forcer l’outil', 'souvent refusé', RG, k.forcer + 0.2], ['Le demander', 'dans la consigne', OR, k.consigne - 0.3], ['Vérifier', 'dans ton code', TQ, k.verifie]].map(([a, b, c, q], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 220 + i * 132 : 270; return IN(x, y, q, enseigne(a, b, tel ? 330 : 250, { s: 30 }) + R(-(tel ? 165 : 125), tel ? 46 : 56, tel ? 330 : 250, 8, c, 'rx="4"'), 'rise'); }).join('')
          + IN(tel ? 400 : 320, tel ? 190 : 210, k.refusent - 0.2, ko(30), 'stamp')
          + IN(tel ? 240 : 480, tel ? 604 : 410, k.refusent, panneau(tel ? 'Plusieurs modèles|récents refusent' : 'Plusieurs modèles récents le refusent', RG, tel ? 300 : 430, 22), 'stamp', { z: k.consigne - 0.3 })
          + IN(tel ? 400 : 900, tel ? 450 : 210, k.verifie + 0.7, ok(30), 'stamp')),
      tick(t, $) {
        const l = $('lettre'); if (l) { const p = pr(t, k.piege - 0.1, 0.9, E.io); l.setAttribute('transform', `translate(${n(lerp(tel ? 390 : 870, fx + (tel ? 60 : 130), p))} ${n(lerp(tel ? 420 : 300, fy - 30, p) - Math.sin(p * Math.PI) * 60)}) rotate(${n((1 - p) * 30 - 8)})`); l.style.opacity = t > k.piege - 0.1 && t < k.retire ? 1 : 0; }
        const c = $('ciseaux'); if (c) { const p = pr(t, k.retire, 0.7, E.io); c.setAttribute('transform', `translate(${n(-p * (tel ? 300 : 360))} 0) rotate(${n(Math.sin(t * 22) * 8)})`); }
      },
    };
  };

  /* 7. Hors de la cuisine : le traiteur, le four, la recette. */
  plans['Hors de la cuisine'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), e2 = k.mijotent - 0.6, e3 = k.soixante - 0.6;
    const camion = ombre(140) + R(-140, -150, 190, 124, U('rouge'), `rx="12" ${ct(4)}`) + F('M50-118h48l42 46v46H50z', U('or'), ct(4)) + R(62, -106, 32, 34, '#bfe8ff', ct(2.5)) + R(-124, -132, 158, 44, PAP, `rx="8" ${ct(3)}`) + T(-45, -101, 'Anthropic', { s: 30, f: INK, w: 900 }) + T(-45, -54, 'traiteur', { s: 22, f: '#fff' }) + [-92, 2, 96].map((x) => C(x, -20, 22, INK) + C(x, -20, 9, '#c9c2e0')).join('');
    const four = ombre(104) + R(-100, -190, 200, 190, U('acier'), `rx="16" ${ct(4)}`) + R(-84, -130, 168, 108, '#241040', `rx="10" ${ct(3.5)}`) + EL(0, -60, 76, 48, U('feu')) + AMB('pulse', 0.05, 1.4, '') + EL(0, -46, 52, 16, '#ffc83d', ct(3)) + L('M-70-142H70', INK, 9) + R(-46, -182, 92, 32, '#170a30', 'rx="6"');
    const h = tel ? 180 : 210;
    return {
      html: sc(0, e2,
          IN(tel ? 90 : 150, sol, 0.2, commis(h, 'Ton commis'), 'gauche')
          + IN(tel ? 300 : 680, sol, k.web - 0.2, K(0, 0, tel ? 0.92 : 1.2, camion), 'droite')
          + IN(W / 2, tel ? 120 : 118, k.plats, panneau(tel ? 'Pas tout dans|ta cuisine' : 'Certains plats ne se font pas chez toi', OR, tel ? 280 : 450, 24), 'pop', { z: k.web - 0.2 })
          + IN(W / 2, tel ? 120 : 118, k.web, panneau('la recherche web', TQ, 300, 28), 'pop', { z: k.server - 0.2 })
          + IN(tel ? 240 : 480, tel ? 268 : 242, k.traiteur + 0.3, panneau(tel ? 'Anthropic l’exécute|de son côté' : 'Anthropic l’exécute de son côté', VI, tel ? 300 : 390, 24), 'stamp')
          + IN(tel ? 100 : 160, sol - h - 20, k.rien, bulle(tel ? 'Rien à|rapporter !' : 'Rien à rapporter !', TQ, 'g', 24), 'pop')
          + IN(W / 2, tel ? 136 : 120, k.server, enseigne('server tool', 'Anthropic l’exécute', tel ? 340 : 400, { s: 40 }), 'stamp'))
        + sc(e2 + 0.3, e3,
          IN(tel ? 350 : 730, sol, k.mijotent - 0.2, K(0, 0, tel ? 0.95 : 1.1, four) + `<g data-id="chrono">${T(0, tel ? -154 : -180, '4:00', { s: 28, f: '#9ff0c0', w: 900 })}</g>`, 'rise')
          + IN(tel ? 100 : 500, sol, e2 + 0.35, commis(tel ? 160 : 190, 'Le commis'), 'rise')
          + IN(tel ? 110 : 170, tel ? 400 : sol, k.avance - 0.4, chef(tel ? 150 : 200, 'Claude'), 'gauche')
          + IN(tel ? 250 : 270, tel ? 300 : sol - 70, k.avance, K(0, 0, 0.8, marmite()), 'pop')
          + IN(W / 2, tel ? 124 : 116, k.quatre, panneau(tel ? 'Une suite de tests :|4 minutes' : 'Une suite de tests de 4 minutes', OR, tel ? 300 : 390, 24), 'pop', { z: k.async - 0.3 })
          + IN(W / 2, tel ? 136 : 120, k.async, enseigne('async tool', tel ? 'on avance en attendant' : 'le chef avance en attendant', tel ? 340 : 400, { s: 40 }), 'stamp')
          + IN(tel ? 130 : 500, sol - (tel ? 170 : 206), k.four - 0.2, bulle('C’est au four.', TQ, 'g', 24), 'pop'))
        + sc(e3 + 0.3, null,
          IN(tel ? 82 : 140, sol, e3 + 0.35, chef(tel ? 170 : 220, 'Claude'), 'gauche')
          + `<g data-fx="fade" data-a="${e3}" data-z="${k.recette - 0.2}">${many(60, (i) => `<g data-id="n${i}" opacity="0">${R(-24, -15, 48, 30, U('pap'), `rx="3" ${ct(2)}`)}${L('M-14-3h28M-14 5h18', i % 3 ? VI : OG, 3)}</g>`)}</g>`
          + IN(W / 2, tel ? 120 : 112, k.soixante, panneau('60 petites vérifications', OR, tel ? 340 : 380, 26), 'pop', { z: k.recette - 0.2 })
          + IN(tel ? 240 : 420, tel ? 280 : 300, k.recette, R(-130, -104, 260, 208, U('pap'), `rx="14" ${ct(4)}`) + R(-144, -120, 288, 26, U('bois'), `rx="13" ${ct(3)}`) + R(-144, 94, 288, 26, U('bois'), `rx="13" ${ct(3)}`) + T(0, -62, 'la recette', { s: 24, f: INK, w: 900 }) + T(-100, -22, 'pour chaque cas :', { s: 22, f: VI, a: 'start' }) + T(-74, 14, 'vérifier', { s: 22, f: INK, a: 'start' }) + T(-100, 52, 'puis résumer', { s: 22, f: VI, a: 'start' }) + G(84, 44, AMB('spin', 70, 1, L('M0-26A26 26 0 1 1-26 0', TQ, 8) + F('M-36 2L-26-14-16 2z', TQ))), 'drop')
          + IN(tel ? 320 : 790, tel ? 470 : 300, k.resultat, bon('résultat final', tel ? '60 ✓' : '60 ✓', VE, tel ? 220 : 220, { s: 40 }), 'stamp')
          + DRAW(tel ? 'M270 390Q330 400 320 420' : 'M562 300H668', '#fff3c4', 7, k.resultat - 0.5, 0.5)
          + IN(W / 2, tel ? 122 : 112, k.ptc, enseigne('programmatic tool calling', tel ? 'un script, un seul résultat lu' : 'un script enchaîne, Claude lit le résultat', tel ? 440 : 520, { s: tel ? 32 : 36 }), 'stamp')),
      tick(t, $) {
        const c = $('chrono'); if (c) { const s = Math.max(0, 240 - Math.floor(cl((t - k.quatre) / Math.max(1, e3 - k.quatre)) * 200)); c.firstChild.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
        for (let i = 0; i < 60; i++) { const g = $('n' + i); if (!g) continue; const cols = tel ? 6 : 10, x = tel ? 190 + (i % cols) * 52 : 290 + (i % cols) * 62, y = (tel ? 190 : 176) + Math.floor(i / cols) * (tel ? 36 : 42), a = k.soixante + i * 0.035, p = pr(t, a, 0.4, E.back); g.setAttribute('transform', `translate(${n(x + Math.sin(i * 7) * 6)} ${n(y - (1 - p) * 60)}) rotate(${n(((i * 37) % 17) - 8 + (t > k.encombre ? Math.sin(t * 9 + i) * 6 : 0))})`); g.style.opacity = t > a ? 1 : 0; }
      },
    };
  };

  /* 8. À toi : trois baraques, une seule garantie. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, t1 = k.garantie - 0.2, rw = tel ? 444 : 660;
    const ry = (i) => (tel ? 260 + i * 104 : 228 + i * 88);
    const choix = (it, i) => IN(W / 2, ry(i), it.a, `<g data-id="ch${i}">${ticket(rw, tel ? 86 : 72, { c: [OG, VI, '#23939f'][i], bh: 10 })}${C(-rw / 2 + 38, 2, 22, [OG, VI, '#23939f'][i], ct(3))}${T(-rw / 2 + 38, 11, String(i + 1), { s: 26 })}${T(8, 12, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 22 : 28, f: INK, max: rw - 150 })}</g>`, 'gauche')
      + (it.on != null ? IN(W / 2 + rw / 2 - 38, ry(i) + 2, it.on, ok(28), 'stamp') : '') + (it.mal != null ? IN(W / 2 + rw / 2 - 38, ry(i) + 2, it.mal, ko(22), 'stamp') : '');
    const outils = ['loupe', 'cle', 'gomme'];
    return {
      html: sc(0, t1,
          IN(W / 2, tel ? 112 : 106, k.toi, enseigne('À toi !', '', 240, { s: 42 }), 'stamp')
          + IN(W / 2, tel ? 300 : 280, k.jamais - 0.4, ratelier(tel ? 420 : 520, 220) + outils.map((o, i) => G((i - 1) * (tel ? 130 : 160), -14, OUTILS[o])).join('') + [['lire', -1], ['modifier', 0], ['supprimer', 1]].map(([t, d]) => G(d * (tel ? 130 : 160), 70, chip(t, d === 1 ? RG : VE, 22))).join(''), 'pop')
          + IN(tel ? 240 : 480, tel ? 466 : 456, k.jamais, panneau(tel ? 'Agent de support : jamais|besoin de supprimer' : 'Agent de support : jamais besoin de supprimer', OR, tel ? 380 : 500, 22), 'pop', { z: k.liste - 0.2 })
          + IN(tel ? 240 : 480, tel ? 466 : 456, k.liste, panneau('pourtant, il est dans sa liste', RG, tel ? 380 : 400, 22), 'stamp')
          + IN(tel ? 370 : 640, tel ? 244 : 214, k.liste, AMB('pulse', 0.07, 1, C(0, 0, 58, 'none', `stroke="${RG}" stroke-width="7" stroke-dasharray="16 11"`)), 'pop'))
        + sc(t1 + 0.3, k.tentante - 0.4,
          IN(W / 2, tel ? 140 : 122, k.garantie, enseigne(tel ? 'La garantie ?' : 'La garantie qu’il ne l’utilisera pas ?', '', tel ? 340 : 700, { s: 36 }), 'stamp')
          + items.map(choix).join('')
          + IN(tel ? 240 : 480, tel ? 600 : 490, k.cest + 0.3, panneau('On retire l’outil', VE, 300, 26), 'stamp'))
        + sc(k.tentante - 0.1, null,
          IN(tel ? 240 : 250, sol, k.tentante, chef(tel ? 150 : 220, 'Claude'), 'gauche', { z: k.jolie - 0.4 })
          + IN(tel ? 240 : 610, tel ? 240 : 236, k.tentante, bon('la consigne', 'Ne supprime jamais rien.', OG, tel ? 340 : 390, { s: 28 }), 'drop', { z: k.jolie - 0.4 })
          + IN(tel ? 240 : 610, tel ? 370 : 370, k.tentante + 0.8, panneau('suivie… presque toujours', OR, 340, 24), 'pop', { z: k.presque - 0.2 })
          + IN(tel ? 240 : 610, tel ? 390 : 390, k.presque, enseigne('presque ≠ garantie', '', tel ? 340 : 380, { s: 34 }), 'stamp', { z: k.jolie - 0.4 })
          + IN(W / 2, tel ? 270 : 260, k.jolie - 0.2, ticket(tel ? 380 : 420, 240, { c: RG, bh: 44 }) + T(0, -88, 'Supprimer', { s: 30, f: '#fff', p: `stroke="${INK}" stroke-width="4" paint-order="stroke"` }) + [['commande : 412', -24], ['format : parfait ✓', 42]].map(([t, y]) => R(-150, y - 26, 300, 52, '#fff', `rx="8" stroke="${VE}" stroke-width="3.5"`) + T(0, y + 8, t, { s: 24, f: INK })).join(''), 'pop')
          + IN(tel ? 240 : 480, tel ? 470 : 450, k.jolie + 0.6, panneau(tel ? 'strict : une jolie|demande de suppression' : 'strict : une très jolie demande de suppression', RG, tel ? 340 : 520, 24), 'stamp')),
    };
  };

  /* 9. À retenir : la phrase changée, puis la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), f2 = k.regle - 0.5, h = tel ? 190 : 230;
    return {
      html: sc(0, f2,
          IN(W / 2, tel ? 122 : 112, k.equipe, panneau('un modèle plus puissant', GR, tel ? 320 : 360, 24) + G(tel ? 160 : 180, -22, ko(24)), 'pop', { z: k.depuis - 0.2 })
          + IN(W / 2, tel ? 230 : 210, k.phrase - 0.5, bon('avant', 'Erreur.', RG, tel ? 300 : 340, { s: 32 }), 'drop', { z: k.depuis - 0.2 })
          + IN(W / 2, tel ? 370 : 356, k.phrase, bon('après', tel ? '7 jours maximum.|Tu en as demandé 30.' : '7 jours maximum. Tu en as demandé 30.', VE, tel ? 380 : 500, { s: 28 }), 'stamp', { z: k.depuis - 0.2 })
          + IN(tel ? 120 : 260, sol, k.depuis, qui('client', tel ? 210 : 250, 'Le client', TQ), 'gauche')
          + [0, 1, 2].map((i) => IN(tel ? 340 : 600 + i * 12, (tel ? 260 : 200) + i * (tel ? 92 : 88), k.depuis + 0.3 + i * 0.3, bon('ticket ' + (i + 1), 'vos commandes ✓', '#23939f', 260, { s: 22 }), 'droite')).join('')
          + IN(tel ? 240 : 380, tel ? 120 : 130, k.depuis + 0.2, panneau('quelques tickets suffisent', VE, tel ? 340 : 360, 24), 'pop'))
        + sc(f2 + 0.3, null,
          G(W / 2, tel ? 60 : 56, auvent(tel ? 500 : 980))
          + IN(tel ? 82 : 190, sol, k.demande - 0.2, chef(h, tel ? 'Claude' : 'Claude demande'), 'gauche')
          + IN(tel ? 240 : 480, sol, k.code - 0.2, commis(h, tel ? 'Ton code' : 'Ton code décide'), 'rise')
          + IN(tel ? 398 : 770, sol, k.repond - 0.2, qui('client', tel ? 190 : 220, tel ? 'Réponse' : 'Il répond clairement', TQ), 'droite')
          + [[tel ? 160 : 335, k.code - 0.4], [tel ? 320 : 625, k.repond - 0.4]].map(([x, a]) => IN(x, sol - (tel ? 90 : 120), a, AMB('bob', 6, 2, ticket(tel ? 60 : 80, 60, { c: OG, bh: 12 }) + T(0, 14, '412', { s: 22, f: INK, w: 900 })), 'pop')).join('')
          + IN(W / 2, tel ? 270 : 188, k.regle, enseigne(tel ? 'Claude demande,' : 'Claude demande, ton code décide,', tel ? 'ton code décide, et lui|répond clairement.' : 'et lui répond clairement.', tel ? 420 : 660, { s: tel ? 38 : 40 }), 'stamp')),
    };
  };

  /* 10. Trois tickets à garder, pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 440 : 700;
    const quand = [k.case, k.message, k.mur], titres = [['Outils et moindre privilège'], ['Injection, exfiltration et tests adverses', 'Injection, exfiltration|et tests adverses'], ['MCP, le protocole de A à Z']];
    return {
      html: IN(W / 2, tel ? 120 : 112, 0.1, enseigne('Pour aller plus loin', '', tel ? 360 : 420, { s: 32 }), 'pop')
        + items.map((x, i) => { const txt = titres[i] ? (tel && titres[i][1]) || titres[i][0] : x.titre, deux = txt.includes('|'), hh = tel ? 118 : 88, c = [TQ, '#ff8ab8', OR][i]; return IN(W / 2, (tel ? 232 : 216) + i * (tel ? 138 : 104), quand[i] - 0.2, `<a href="#/m/${x.vers}">${ticket(w, hh, { c, bh: 12 })}${C(-w / 2 + 38, 4, 21, c, ct(3))}${T(-w / 2 + 40, 15, '›', { s: 36, f: INK })}${T(30, deux ? -30 : -8, x.quoi, { s: 19, w: 650, f: GR, max: w - 110 })}${T(30, deux ? -2 : 27, txt, { s: tel ? 23 : 28, f: INK, max: w - 100 })}</a>`, 'droite'); }).join('')
        + IN(tel ? 240 : 480, SOL(tel), k.fini + 0.2, tel ? chef(96, '') : '', 'rise'),
    };
  };

  function passage({ p, t, W, cur, avant, clip }) {
    if (!avant || p >= 1) { clip?.setAttribute('width', W + 400); return; }
    const q = E.io(p);
    avant.setAttribute('transform', `translate(${n(-q * (W + 40))} 0)`);
    cur.setAttribute('transform', `translate(${n((1 - q) * (W + 40))} 0)`);
  }

  FM.films['tool-use'] = { defs, fond, plans, passage, dur: 0.9 };
})();
