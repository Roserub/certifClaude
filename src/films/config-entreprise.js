/* « Déployer Claude Code dans une organisation », film « l'immeuble en coupe » : la nuit bleu acier, les câbles ambre et cyan,
   le coffre et le laiton de la page. L'organisation est un immeuble qu'on visite pièce par pièce ; ce que décide le syndic est en laiton. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#ce-f-${id})`;
  const INK = '#0b0f24', TXT = '#eef5ff', PALE = '#a9c4e8', OR = '#ffd36b', CY = '#49c8e8', VE = '#5fe0a8', RG = '#ff6478', AM = '#ffb43d', VI = '#a99bff';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ce-f-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('ciel', ['#071326', '#102b4c', '#1b4763']) + lg('acier', ['#9db6dc', '#54709f', '#2a3d66', '#17233f'], 1, 0) + lg('face', ['#3f5784', '#1a2949']) + lg('fond', ['#0b1730', '#172c4e']) + lg('or', ['#fff0b4', '#eeb441', '#a86f1c'], 0.35, 1) + lg('bois', ['#b9825a', '#6e452f']) + lg('papier', ['#fffaf0', '#e9dfc8'])
    + `<radialGradient id="ce-f-lueur"><stop offset="0" stop-color="#ffdc94" stop-opacity=".8"/><stop offset="1" stop-color="#ffdc94" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="ce-f-lueurb"><stop offset="0" stop-color="#7fd0ff" stop-opacity=".45"/><stop offset="1" stop-color="#7fd0ff" stop-opacity="0"/></radialGradient>`;

  /* ---------- La matière de l'immeuble ---------- */
  const vis = (x, y) => C(x, y, 4, '#dfeaff', ct(1.5)) + L(`M${x - 2} ${y + 2}l4-4`, '#4a618c', 1.5);
  /* Une plaque d'acier riveté, centrée. */
  const acier = (w, h, o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#02060f', 'rx="12" opacity=".45"') + R(-w / 2, -h / 2, w, h, U(o.f || 'face'), `rx="12" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`) + R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 'none', 'rx="7" stroke="#8aa6d4" stroke-width="1.5" opacity=".45"') + (o.nu ? '' : vis(-w / 2 + 13, -h / 2 + 13) + vis(w / 2 - 13, -h / 2 + 13) + vis(-w / 2 + 13, h / 2 - 13) + vis(w / 2 - 13, h / 2 - 13));
  /* Une plaque de laiton : les mots du syndic. « | » passe à la ligne. */
  const laiton = (txt, s = 24, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.57 + 54, h = li.length * s * 1.2 + s * 0.8; return R(-w / 2 + 4, -h / 2 + 6, w, h, '#02060f', 'rx="9" opacity=".5"') + R(-w / 2, -h / 2, w, h, U('or'), `rx="9" ${ct(3)}`) + vis(-w / 2 + 12, 0) + vis(w / 2 - 12, 0) + T(0, -h / 2 + s * 1.23, txt, { s, f: '#33200a', w: 900, max: w - 40 }); };
  /* Le terme officiel : grande plaque et sa légende. */
  const terme = (mot, sous, l = 420) => R(-l / 2 + 5, -52 + 7, l, 112, '#02060f', 'rx="14" opacity=".5"') + R(-l / 2, -52, l, 112, U('or'), `rx="14" ${ct(3.5)}`) + R(-l / 2 + 8, -44, l - 16, 96, 'none', 'rx="9" stroke="#7a4f0e" stroke-width="2"') + vis(-l / 2 + 18, -34) + vis(l / 2 - 18, -34) + T(0, 0, mot, { s: 40, f: '#2a1803', w: 900, max: l - 56 }) + T(0, 36, sous, { s: 20, f: '#4a2f08', w: 700, max: l - 34 });
  const note = (txt, c = CY, s = 21, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.8; return R(-w / 2 + 4, -h / 2 + 5, w, h, '#02060f', 'rx="12" opacity=".5"') + R(-w / 2, -h / 2, w, h, o.f || '#0d1b36', `rx="12" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.24, txt, { s, f: o.tf || TXT, w: 750, max: w - 16 }); };
  /* Une feuille de papier, centrée. */
  const feuille = (w, h) => R(-w / 2 + 5, -h / 2 + 6, w, h, '#02060f', 'rx="6" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('papier'), `rx="6" ${ct(2.5)}`);
  const lignesP = (x, y, w, q, c = '#b3a58a', pas = 16) => many(q, (i) => R(x, y + i * pas, w - (i % 3) * w * 0.14, 6, c, 'rx="3"'));
  const fen = (x, y, w, h, allume = true) => (allume ? C(x + w / 2, y + h / 2, w * 1.1, U('lueur'), 'opacity=".45"') : '') + R(x, y, w, h, allume ? '#ffd98a' : '#22355c', `rx="3" ${ct(2.5)}`) + L(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, allume ? '#a8742c' : '#0f1c38', 2);
  const env = (k = 1) => K(0, 0, k, R(-34, -22, 68, 44, '#fff6e2', `rx="4" ${ct(2.5)}`) + L('M-34-20L0 6 34-20', INK, 2.5) + C(0, 6, 7, RG, ct(2)));
  const cadenas = (ouvert) => L(ouvert ? 'M-16-6v-24a16 16 0 0 1 32 0' : 'M-16-2v-18a16 16 0 0 1 32 0V-2', INK, 13) + L(ouvert ? 'M-16-6v-24a16 16 0 0 1 32 0' : 'M-16-2v-18a16 16 0 0 1 32 0V-2', '#d5e2f8', 7) + R(-26, -4, 52, 44, U('or'), `rx="8" ${ct(3)}`) + C(0, 13, 6, INK) + R(-3, 14, 6, 14, INK);
  const cle = (k = 1) => K(0, 0, k, C(0, 0, 18, 'none', `stroke="${INK}" stroke-width="13"`) + C(0, 0, 18, 'none', `stroke="${OR}" stroke-width="8"`) + L('M20 0H70M54 0v16M68 0v14', INK, 13) + L('M20 0H70M54 0v16M68 0v14', OR, 8));
  /* Un poste : écran sur pied, le pied en (0,0). */
  const poste = (corps = '', w = 150, h = 100) => EL(0, 2, w * 0.42, 6, '#02060f', 'opacity=".5"') + R(-8, -26, 16, 26, U('acier'), ct(2)) + R(-34, -8, 68, 9, U('acier'), `rx="3" ${ct(2)}`) + R(-w / 2, -h - 26, w, h, U('acier'), `rx="10" ${ct(3)}`) + R(-w / 2 + 8, -h - 18, w - 16, h - 16, '#06101f', 'rx="5"') + G(0, -26 - h / 2, corps);
  /* Une machine sans personne : une baie à diodes, le pied en (0,0). */
  const baie = (k = 1) => K(0, 0, k, EL(0, 2, 56, 8, '#02060f', 'opacity=".5"') + R(-46, -150, 92, 150, U('acier'), `rx="8" ${ct(3)}`) + R(-36, -140, 72, 130, '#0a1428', 'rx="4"') + many(5, (i) => R(-30, -132 + i * 25, 60, 18, U('face'), `rx="3" ${ct(1.5)}`) + L(`M-24 ${-123 + i * 25}h22`, '#0a1426', 4) + AMB('flick', 0.8, 1.3 + i * 0.4, C(18, -123 + i * 25, 3.5, VE), i * 0.21)));
  /* Une boîte aux lettres, centrée. */
  const bal = (nom, c = '#54709f') => R(-34, -28, 68, 56, c, `rx="7" ${ct(3)}`) + R(-22, -16, 44, 7, INK, 'rx="3"') + R(-22, 0, 44, 16, '#f4ecd8', `rx="2" ${ct(1.5)}`) + (nom ? T(0, 13, nom, { s: 16, f: INK, max: 40 }) : '');
  /* Une porte, le seuil en (0,0). */
  const porte = (w, h, c = U('bois')) => R(-w / 2 - 8, -h - 8, w + 16, h + 8, U('acier'), ct(3)) + R(-w / 2, -h, w, h, c, ct(3)) + R(-w / 2 + 10, -h + 12, w - 20, h * 0.36, 'none', 'rx="4" stroke="#3a2115" stroke-width="3" opacity=".7"') + R(-w / 2 + 10, -h * 0.46, w - 20, h * 0.36, 'none', 'rx="4" stroke="#3a2115" stroke-width="3" opacity=".7"') + C(w / 2 - 14, -h * 0.48, 5, OR, ct(2));
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, 10, note(nom, OR, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  const fichierMdp = (k = 1) => K(0, 0, k, F('M-38-48H18L38-28V48H-38z', U('papier'), ct(3)) + F('M18-48v20h20z', '#c9bd9e', ct(2)) + T(0, -6, '••••', { s: 26, f: INK }) + K(0, 22, 0.5, cadenas(false)));

  /* ================= Le décor permanent : la nuit, l'immeuble voisin, les câbles sous le plancher ================= */
  const SOL = (tel) => (tel ? 662 : 486);
  function fond({ W, H, tel }) {
    const h = des(53), sol = SOL(tel);
    const ville = many(tel ? 7 : 13, (i) => { const w = 60 + h() * 40, x = i * (W / (tel ? 6.4 : 12)) - 20, ht = 90 + h() * (tel ? 220 : 170); return R(x, sol - ht, w, ht, '#132b4d', 'opacity=".75"') + many(Math.floor(ht / 30), (j) => many(3, (q) => (h() > 0.62 ? R(x + 9 + q * (w - 18) / 3, sol - ht + 12 + j * 30, 9, 11, h() > 0.5 ? '#c9a85f' : '#4aa3c4', 'opacity=".45"') : ''))); });
    const cables = [['#f0b84a', 22, 26], [CY, 34, -34]].map(([c, dy, v]) => L(`M-20 ${sol + dy}H${W + 20}`, INK, 9) + L(`M-20 ${sol + dy}H${W + 20}`, c, 4, 'opacity=".75"') + AMB('dash', v, 1, L(`M-20 ${sol + dy}H${W + 20}`, '#fff', 2.5, 'stroke-dasharray="6 74" opacity=".9"'))).join('');
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + F(`M${W * 0.2} -10L${W * 0.02} ${sol}H${W * 0.34}zM${W * 0.8} -10L${W * 0.66} ${sol}H${W * 0.98}z`, '#8fd8ff', 'opacity=".055"')
        + many(46, () => C(h() * W, h() * sol * 0.5, 0.7 + h() * 1.3, '#dff0ff', `opacity="${(0.25 + h() * 0.5).toFixed(2)}"`)) + ville
        + R(-10, sol, W + 20, H - sol + 10, '#0b1427') + L(`M-10 ${sol}H${W + 10}`, '#87a6d8', 3) + L(many(tel ? 9 : 15, (i) => `M${W / 2 + (i - (tel ? 4 : 7)) * 66} ${sol + 44}L${W / 2 + (i - (tel ? 4 : 7)) * 112} ${H}`), '#6f97d0', 1.5, 'opacity=".3"') + cables,
    };
  }

  const plans = {};

  /* 1. Quatre personnes, puis trois cents : l'immeuble pousse ; le mail que personne n'a lu. */
  plans['Trois cents clés'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 240 : 480;
    const petit = R(-96, -150, 192, 150, U('face'), ct(3.5)) + F('M-112-150L0-210 112-150z', U('acier'), ct(3.5)) + [[-66, -130], [26, -130], [-66, -66], [26, -66]].map(([x, y]) => fen(x, y, 40, 42)).join('') + porte(30, 46);
    const cols = tel ? 10 : 15, lig = tel ? 11 : 8, bw = tel ? 360 : 420, bh = tel ? 360 : 300;
    const grand = R(-bw / 2, -bh, bw, bh, U('face'), ct(3.5)) + R(-bw / 2 - 10, -bh - 14, bw + 20, 16, U('acier'), ct(3)) + many(lig, (j) => many(cols, (i) => `<g data-id="f${j * cols + i}">${R(-bw / 2 + 14 + i * (bw - 28) / cols, -bh + 16 + j * (bh - 40) / lig, (bw - 28) / cols - 9, (bh - 40) / lig - 10, '#ffd98a', 'rx="2"')}</g>`));
    const boites = many(6, (i) => { const x = (i % 3) * 82 - 82, y = Math.floor(i / 3) * 70; return G(x, y, bal('')); });
    const mx = tel ? 330 : 680, my = tel ? 292 : 230;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.mail - 0.3}">`
        + IN(cx, sol, k.trois - 1.3, grand, 'leve', { d: 1.2 })
        + `<g data-id="petit">${petit}</g>`
        + IN(cx, tel ? 96 : 92, 0.1, laiton('Raclette Palace', 28), 'drop')
        + IN(cx, tel ? 190 : 168, k.rachete - 0.1, note('Racheté !', AM, 38), 'stamp', { z: k.hier - 0.1 })
        + IN(tel ? 240 : 190, tel ? 220 : 250, k.hier, T(0, 0, '4', { s: 110, f: OR, w: 900 }) + T(0, 36, 'utilisateurs', { s: 24, f: TXT }), 'pop', { z: k.demain - 0.2 })
        + IN(tel ? 240 : 134, tel ? 190 : 250, k.trois - 0.1, note('300|utilisateurs', OR, 38), 'stamp')
        + IN(tel ? 240 : 830, tel ? 270 : 260, k.trois + 0.4, K(-30, 0, 1.1, cle()) + K(-14, 26, 1, cle()) + K(-26, -30, 0.9, cle()) + G(0, 74, note('300 clés', CY, 22)), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.mail - 0.3}" data-z="${k.comment - 0.3}">`
        + qui(tel ? 118 : 190, sol - 8, tel ? 230 : 270, k.mail - 0.2, 'virginie', 'Virginie')
        + IN(tel ? 120 : 250, tel ? 292 : 172, k.bonjour, note(tel ? '« Claude ne doit|jamais ouvrir|les mots de passe »' : '« Claude ne doit jamais ouvrir|le fichier des mots de passe »', OR, tel ? 20 : 23), 'pop', { z: k.semaine - 0.2 })
        + IN(tel ? 340 : 690, tel ? 500 : 280, k.mail, boites, 'rise', { z: k.semaine - 0.2 })
        + `<g data-fx="fade" data-a="${k.mail}" data-z="${k.semaine - 0.2}">${many(6, (i) => `<g data-id="e${i}">${env(0.8)}</g>`)}</g>`
        + IN(mx, tel ? 150 : 110, k.semaine, note('Une semaine plus tard', VI, 24), 'drop')
        + qui(tel ? 344 : 770, sol - 8, tel ? 220 : 250, k.semaine + 0.2, 'employe', 'Quelqu’un')
        + IN(mx - (tel ? 0 : 130), my + (tel ? 100 : 90), k.lu - 0.6, fichierMdp(1.25), 'pop')
        + IN(tel ? 236 : 450, tel ? 536 : 420, k.lu, env(1.3) + G(0, 54, note('jamais ouvert', RG, 22)), 'stamp')
        + '</g>'
        + IN(cx, tel ? 280 : 210, k.comment - 0.2, acier(tel ? 440 : 660, tel ? 210 : 170, { f: 'fond', c: OR, e: 5 }) + T(0, tel ? -44 : -18, tel ? 'Comment faire|respecter une règle|par 300 personnes ?' : 'Comment faire respecter une règle|par trois cents personnes ?', { s: tel ? 36 : 36, w: 900, max: tel ? 410 : 610 }), 'stamp')
        + IN(cx, sol, k.comment, many(tel ? 7 : 13, (i) => { const who = ['employe', 'virginie', 'albert', 'leon', 'employe', 'gardien', 'client'][i % 7]; return G((i - (tel ? 3 : 6)) * (tel ? 62 : 66), i % 2 ? -8 : 0, perso(who, tel ? 130 : 140)); }), 'rise'),
      tick(t, $) {
        const p = $('petit'); if (p) { const q = pr(t, k.demain - 0.2, 1.1, E.io); p.setAttribute('transform', `translate(${n(cx)} ${n(sol)}) scale(${n(lerp(tel ? 1.25 : 1.35, 0.6, q))})`); p.style.opacity = t > k.trois - 0.6 ? 0 : 1; }
        for (let i = 0; i < cols * lig; i++) { const f = $('f' + i); if (f) f.style.opacity = 0.16 + 0.84 * cl((t - (k.trois - 0.4) - ((i * 37) % (cols * lig)) / (cols * lig) * 1.4) / 0.2); }
        for (let i = 0; i < 6; i++) { const e = $('e' + i); if (!e) continue; const a = k.bonjour + 0.4 + i * 0.35, q = pr(t, a, 1, E.io), x0 = tel ? 150 : 250, y0 = tel ? 400 : 330, x1 = (tel ? 340 : 690) + (i % 3) * 82 - 82, y1 = (tel ? 500 : 280) + Math.floor(i / 3) * 70 - 14; e.setAttribute('transform', `translate(${n(lerp(x0, x1, q))} ${n(lerp(y0, y1, q) - Math.sin(q * Math.PI) * 90)}) scale(${n(1 - q * 0.35)}) rotate(${n((1 - q) * -25)})`); e.style.opacity = t > a ? 1 : 0; }
      },
    };
  };

  /* 2. Rappel : le bureau d'un développeur, le terminal, la permission, la feuille de réglages. */
  plans['Rappel : Claude Code'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ex = tel ? 240 : 480, ey = tel ? 270 : 276, ew = tel ? 420 : 440, eh = tel ? 250 : 270;
    const ecran = R(-ew / 2 - 14, -eh / 2 - 14, ew + 28, eh + 28, U('acier'), `rx="18" ${ct(4)}`) + R(-ew / 2, -eh / 2, ew, eh, '#06101f', 'rx="8"') + C(-ew / 2 + 20, -eh / 2 + 18, 6, RG) + C(-ew / 2 + 40, -eh / 2 + 18, 6, AM) + C(-ew / 2 + 60, -eh / 2 + 18, 6, VE) + T(8, -eh / 2 + 25, 'le terminal d’un développeur', { s: 19, f: PALE }) + L(`M${-ew / 2} ${-eh / 2 + 38}h${ew}`, '#2a4470', 2) + R(-26, eh / 2 + 14, 52, 22, U('acier'), ct(3)) + R(-80, eh / 2 + 34, 160, 12, U('acier'), `rx="5" ${ct(3)}`);
    const geste = (y, txt, c, a) => IN(ex, ey + y, a, R(-ew / 2 + 24, -24, ew - 48, 48, '#10233f', `rx="8" stroke="${c}" stroke-width="2.5"`) + T(-ew / 2 + 44, 8, '›', { s: 28, f: c, a: 'start' }) + T(-ew / 2 + 72, 8, txt, { s: 23, a: 'start', max: ew - 130 }) + G(ew / 2 - 52, 0, ok(13)), 'gauche', { z: k.permission - 0.4 });
    const reglages = (c, w = 120, h = 140) => feuille(w, h) + R(-w / 2, -h / 2, w, 26, c, `rx="6" ${ct(2.5)}`) + many(4, (i) => R(-w / 2 + 14, -h / 2 + 42 + i * 22, w * 0.4, 7, '#9c8d70', 'rx="3"') + C(w / 2 - 22, -h / 2 + 45 + i * 22, 7, (i + (c === CY ? 1 : 0) + (c === VI ? 2 : 0)) % 3 ? VE : RG, ct(1.5)));
    const cols = tel ? 8 : 14, lig = tel ? 5 : 4, coul = [CY, OR, VI, RG, VE];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.quatre - 0.4}">`
        + IN(ex, ey, 0.05, ecran, 'pop')
        + IN(ex, ey + 20, k.rappel, T(0, -20, '>_', { s: 74, f: CY, p: 'font-family="monospace"' }) + T(0, 40, 'Un rappel', { s: 28, f: PALE }), 'fade', { z: k.cc - 0.1 })
        + IN(ex, ey + 14, k.cc, T(0, -14, 'Claude Code', { s: 52, f: OR, w: 900 }) + T(0, 34, 'Claude dans le terminal', { s: 24, f: TXT }), 'stamp', { z: k.lit - 0.25 })
        + geste(-52, 'Lire les fichiers', CY, k.lit) + geste(6, 'Modifier le code', OR, k.modifie) + geste(64, 'Lancer des commandes', VI, k.lance)
        + IN(ex, ey + 24, k.permission - 0.4, acier(ew - 60, 150, { c: AM, e: 4 }) + T(0, -22, 'Geste sensible : autoriser ?', { s: 23, max: ew - 90 }) + G(-74, 30, note('Oui', VE, 24, { l: 100 })) + G(74, 30, note('Non', RG, 24, { l: 100 })), 'pop', { z: k.fichier - 0.3 })
        + qui(tel ? 100 : 130, sol, tel ? 190 : 250, 0.2, 'albert', tel ? '' : 'Le développeur') + qui(tel ? 392 : 836, sol, tel ? 180 : 240, k.cc - 0.2, 'robot', 'Claude')
        + IN(tel ? 240 : 480, tel ? 550 : 274, k.fichier, K(0, 0, tel ? 1.05 : 1.45, reglages(OR)) + G(0, tel ? 100 : 140, laiton('Fichier de réglages', 23)), 'drop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.quatre - 0.4}">`
        + `<g data-fx="fade" data-a="${k.quatre - 0.4}" data-z="${k.trois - 0.2}">${[0, 1, 2, 3].map((i) => IN(tel ? 134 + (i % 2) * 212 : 150 + i * 220, tel ? 240 + Math.floor(i / 2) * 236 : 262, k.quatre - 0.2 + i * 0.18, reglages(coul[i], 140, 160) + G(0, 118, perso(['albert', 'leon', 'employe', 'virginie'][i], tel ? 70 : 150)), 'pop')).join('')}</g>`
        + IN(W / 2, tel ? 100 : 98, k.quatre, note('À quatre : chacun le sien', CY, 26), 'drop', { z: k.trois - 0.2 })
        + IN(W / 2, tel ? 100 : 98, k.trois, note('À trois cents ?', OR, 28), 'drop')
        + `<g data-fx="fade" data-a="${k.trois - 0.1}">${many(cols * lig, (i) => { const x = (tel ? 40 : 47) + (i % cols) * (tel ? 57 : 66.5), y = (tel ? 180 : 170) + Math.floor(i / cols) * (tel ? 96 : 84); return IN(x, y, k.trois + ((i * 23) % (cols * lig)) * 0.02, K(0, 0, tel ? 0.4 : 0.45, reglages(coul[(i * 7) % 5])), 'pop'); })}</g>`
        + IN(W / 2, tel ? 320 : 296, k.marche - 0.1, acier(tel ? 390 : 520, 110, { c: RG, e: 5 }) + T(0, 14, 'Ça ne marche plus', { s: tel ? 38 : 46, f: '#ffd4da', w: 900 }), 'stamp')
        + '</g>',
    };
  };

  /* 3. La coupe de l'immeuble : les salons à chacun, les communs au syndic, et l'ordre de priorité. */
  plans["Le règlement de l'immeuble"] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 240 : 330, lw = tel ? 156 : 190, mid = tel ? 110 : 130, eh = tel ? 130 : 120, y0 = sol - eh * 3;
    const salons = [[-1, 0, '#c9566a', 'albert'], [1, 0, '#3f9e8f', 'leon'], [-1, 1, '#c98a3a', 'employe'], [1, 1, '#7a62c9', 'client']];
    const piece = salons.map(([s, j, c, who], i) => { const x = s < 0 ? -mid / 2 - lw : mid / 2, y = -eh * (3 - j); return R(x, y, lw, eh, '#223a62', ct(3)) + `<g data-fx="etire" data-a="${k.salon - 0.3 + i * 0.35}">${R(x + 3, y + 3, lw - 6, eh - 6, c)}</g>` + fen(x + 16, y + 18, 38, 36) + R(x + lw - 88, y + eh - 36, 68, 24, '#2a1c3c', `rx="8" ${ct(2.5)}`) + G(x + (s < 0 ? 92 : 70), y + eh - 4, perso(who, eh * 0.82)); }).join('');
    const commun = (d, a) => `<g data-fx="fade" data-a="${a}">${d}</g>`;
    const coupe = F(`M${-mid / 2 - lw - 16} ${-eh * 3}L0 ${-eh * 3 - (tel ? 52 : 58)} ${mid / 2 + lw + 16} ${-eh * 3}z`, U('acier'), ct(3.5)) + piece + R(-mid / 2 - lw, -eh, lw * 2 + mid, eh, '#1c3054', ct(3)) + R(-mid / 2, -eh * 3, mid, eh * 3, '#132546', ct(3))
      + many(8, (i) => R(-mid / 2 + 8, -eh - i * 30, mid * 0.44, 9, '#5a749e', ct(1.5))) + R(mid / 2 - mid * 0.4, -eh * 3 + 10, mid * 0.34, eh * 2 - 16, '#0a1428', ct(2.5)) + porte(tel ? 58 : 70, eh - 28)
      + commun(R(mid / 2 - mid * 0.4, -eh * 3 + 10, mid * 0.34, eh * 2 - 16, 'none', `stroke="${OR}" stroke-width="6"`) + `<g data-id="cabine">${R(mid / 2 - mid * 0.38, 0, mid * 0.3, 62, U('or'), `rx="4" ${ct(3)}`) + L(`M${mid / 2 - mid * 0.23} 8v46`, INK, 2)}</g>`, k.ascenseur - 0.1)
      + commun(many(8, (i) => R(-mid / 2 + 8, -eh - i * 30, mid * 0.44, 9, OR, ct(1.5))), k.escalier - 0.1)
      + commun(R(-(tel ? 37 : 43), -eh + 20, tel ? 74 : 86, eh - 20, 'none', `stroke="${OR}" stroke-width="6"`), k.porte - 0.1);
    const clavier = K(0, 0, 1, acier(92, 124) + many(12, (i) => R(-30 + (i % 3) * 22, -44 + Math.floor(i / 3) * 24, 16, 17, '#dfeaff', `rx="4" ${ct(1.5)}`)) + G(0, 66, K(0, 0, 0.6, cadenas(false))));
    const couche = (y, txt, a, c) => IN(tel ? 240 : 756, y, a, acier(tel ? 300 : 290, tel ? 54 : 62, { c, nu: true }) + T(0, 8, txt, { s: 22, max: 270 }), 'droite');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.managed - 0.4}">` + IN(cx, sol, 0.05, coupe, 'rise')
        + IN(tel ? 240 : 756, tel ? 104 : 120, k.salon, note('Chacun peint son salon', CY, 23), 'pop', { z: k.ascenseur - 0.2 })
        + IN(tel ? 240 : 756, tel ? 104 : 120, k.ascenseur - 0.1, laiton('Les communs', 30), 'stamp')
        + qui(tel ? 408 : 756, sol, tel ? 132 : 250, k.syndic - 0.5, 'virginie', 'Le syndic')
        + IN(tel ? 70 : 640, tel ? 150 : 260, k.code - 0.2, clavier, 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.managed - 0.4}">`
        + IN(tel ? 240 : 480, tel ? 140 : 130, k.managed - 0.2, terme('Managed settings', 'le règlement de l’organisation', tel ? 420 : 500), 'stamp')
        + qui(tel ? 240 : 190, sol, tel ? 150 : 210, k.managed, 'virginie', 'Le syndic', tel ? { z: k.devant - 0.3 } : {})
        + IN(tel ? 240 : 640, tel ? 360 : 350, k.managed + 0.3, K(0, 0, tel ? 0.9 : 1.2, feuille(200, 190) + R(-100, -95, 200, 38, U('or'), ct(2.5)) + T(0, -69, 'Règlement', { s: 22, f: '#33200a' }) + lignesP(-78, -36, 156, 6, '#8d7c5c', 20)), 'drop', { z: k.devant - 0.3 })
        + IN(tel ? 240 : 330, tel ? 262 : 240, k.devant - 0.2, laiton('1. Managed settings', 26, { l: tel ? 340 : 360 }), 'stamp')
        + couche(tel ? 340 : 292, 'les réglages de chacun', k.devant + 0.4, CY) + couche(tel ? 420 : 370, 'les réglages du projet', k.projet, VI) + couche(tel ? 500 : 448, 'ce qu’on tape au clavier', k.clavier - 0.2, PALE)
        + IN(tel ? 240 : 460, tel ? 600 : 360, k.devant, L('M60 40H-10Q-60 40-60-30', OR, 10) + F('M-84-22L-60-64-36-22z', OR) + T(34, 14, 'passent devant', { s: 24, f: OR }), 'rise')
        + '</g>',
      tick(t, $) { const c = $('cabine'); if (c) c.setAttribute('transform', `translate(0 ${n(-eh * 3 + 16 + (0.5 - 0.5 * Math.cos(t * 1.1)) * (eh * 2 - 92))})`); },
    };
  };

  /* 4. Trois façons : la poste, le gardien, le mur. */
  plans["Trois façons de l'afficher"] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pos = (i) => (tel ? [240, 158 + i * 188] : [166 + i * 314, 300]);
    const w = tel ? 452 : 292, h = tel ? 176 : 356;
    const cadre = (i) => { const [x, y] = pos(i); return G(x, y, R(-w / 2, -h / 2, w, h, U('fond'), `rx="16" stroke="#3a5a8c" stroke-width="3"`) + C(-w / 2 + 28, -h / 2 + 28, 18, '#2a4470', ct(2.5)) + T(-w / 2 + 28, -h / 2 + 35, String(i + 1), { s: 21 })); };
    const titre = (i, txt, a) => { const [x, y] = pos(i); return IN(tel ? x + 100 : x, tel ? y - 38 : y + 112, a, laiton(txt, tel ? 25 : 26), 'stamp'); };
    const sous = (i, txt, a) => { const [x, y] = pos(i); return IN(tel ? x + 100 : x, tel ? y + 36 : y + 154, a, note(txt, CY, tel ? 20 : 18, { l: tel ? 222 : 268 }), 'pop'); };
    const ill = (i, corps, a, fx = 'pop') => { const [x, y] = pos(i); return IN(tel ? x - 112 : x, tel ? y + 14 : y - 44, a, K(0, 0, tel ? 0.8 : 1.15, corps), fx); };
    const nuage = F('M-60 10c-24 0-24-36 2-36 2-30 46-40 60-14 22-18 52-2 46 22 24 0 24 28 0 28z', '#dfeaff', ct(3)) + T(0, 2, 'console', { s: 22, f: INK });
    const boite = G(0, 58, bal('')) + `<g data-id="lettre">${env(0.75)}</g>`;
    const mur = R(-84, -66, 168, 132, '#8c5b62', ct(3)) + L('M-84-33H84M-84 0H84M-84 33H84M-42-66v33M28-66v33M-14-33v33M56-33v33M-42 0v33M28 0v33M-14 33v33M56 33v33', '#3d2430', 2.5) + `<g data-fx="etire" data-a="${k.fichier - 0.2}">${R(-64, -24, 128, 48, U('or'), `rx="5" ${ct(3)}`) + T(0, 8, 'fichier', { s: 24, f: '#33200a' })}</g>`;
    return {
      html: cadre(0) + cadre(1) + cadre(2)
        + IN(W / 2, tel ? 290 : 250, 0.2, acier(tel ? 420 : 560, 110, { c: OR, e: 5 }) + T(0, -6, 'Comment il arrive', { s: 30, w: 900 }) + T(0, 30, 'dans chaque appartement ?', { s: 26, f: PALE }), 'pop', { z: k.poste - 0.3 })
        + IN(W / 2, tel ? 470 : 420, k.trois - 0.1, laiton('Trois façons', 34), 'stamp', { z: k.poste - 0.3 })
        + ill(0, G(0, -42, nuage) + G(0, 6, boite), k.poste - 0.1) + titre(0, 'Par la poste', k.poste) + sous(0, 'reçu en se connectant', k.console + 0.5)
        + IN(pos(0)[0] + (tel ? 100 : 36), pos(0)[1] - (tel ? -72 : 150), k.installer - 0.1, note('rien à installer', VE, 18), 'stamp')
        + ill(1, G(-14, 78, perso('gardien', 170)) + G(46, -8, C(0, 0, 24, 'none', `stroke="${OR}" stroke-width="6"`) + AMB('sway', 12, 1.8, G(8, 22, K(0, 0, 0.6, cle()), 'transform="rotate(70)"') + G(-14, 24, K(0, 0, 0.6, cle()), 'transform="rotate(110)"'))), k.gardien - 0.1, 'rise')
        + titre(1, 'Le gardien', k.gardien) + sous(1, 'les clés de tous', k.cles) + IN(pos(1)[0] + (tel ? 100 : 92), pos(1)[1] - (tel ? -72 : 150), k.mdm - 0.1, note('MDM', OR, 28), 'stamp')
        + ill(2, mur, k.mur - 0.1, 'drop') + titre(2, 'Dans le mur', k.mur) + sous(2, 'posé à la fabrication', k.fabrique - 0.6)
        + IN(pos(2)[0] + (tel ? -44 : 100), pos(2)[1] + (tel ? 42 : 24), k.personne - 0.6, baie(tel ? 0.55 : 0.75), 'rise')
        + IN(pos(2)[0] + (tel ? 100 : 20), pos(2)[1] - (tel ? -72 : 150), k.personne - 0.3, note('personne ne s’y connecte', VI, 18), 'stamp'),
      tick(t, $) { const l = $('lettre'); if (l) { const q = ((t - k.poste) / 1.8) % 1; l.setAttribute('transform', `translate(0 ${n(-14 + cl(q) * 58)}) scale(${n(1 - cl(q) * 0.4)})`); l.style.opacity = q > 0 && q < 0.85 ? 1 : 0; } },
    };
  };

  /* 5. Quarante règles au panneau ; une ligne arrive par la console et tout s'éteint. */
  plans['Un seul règlement'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 240 : 300, py = tel ? 340 : 300, cols = tel ? 8 : 8;
    const panneau = R(-214, -160, 428, 320, U('bois'), `rx="14" ${ct(4)}`) + R(-198, -144, 396, 288, '#e4d3ae', `rx="6" ${ct(2)}`) + many(40, (i) => { const x = -190 + (i % cols) * 48.5, y = -134 + Math.floor(i / cols) * 55; return `<g data-id="r${i}">${R(x, y, 40, 47, ['#fff8ea', '#ffe9b0', '#d6f0ff'][i % 3], `rx="3" ${ct(1.8)}`)}${lignesP(x + 6, y + 14, 28, 3, '#8d7c5c', 10)}${C(x + 20, y + 5, 4, RG, ct(1))}</g>`; });
    const marche = (i, txt, a) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 250 + i * 124 : 270 + i * 32; return IN(x, y, a - 0.15, acier(tel ? 380 : 240, tel ? 104 : 140, { c: [OR, CY, VI][i], e: 4 }) + T(0, tel ? -4 : -14, `${i + 1}. ${['La console', 'Le gardien', 'Le mur'][i]}`, { s: 30, w: 900, max: tel ? 340 : 216 }) + T(0, tel ? 32 : 30, ['par la poste', 'le MDM', 'le fichier'][i], { s: 22, f: PALE }), 'drop'); };
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.defaut - 0.4}">`
        + IN(px, py, 0.05, panneau, 'rise')
        + IN(tel ? 240 : 730, tel ? 110 : 150, k.deux - 0.2, note('Et si on en utilise deux ?', CY, 25), 'pop', { z: k.an - 0.6 })
        + IN(tel ? 240 : 730, tel ? 560 : 330, k.piege - 0.3, note('Un piège…', AM, 40), 'stamp', { z: k.quarante - 0.3 })
        + IN(tel ? 240 : 730, tel ? 120 : 130, k.quarante, laiton('40 règles', 40), 'stamp')
        + IN(tel ? 240 : 730, tel ? 184 : 194, k.an - 0.2, note('affichées il y a un an', VI, 21), 'pop', { z: k.cessent - 0.2 })
        + qui(tel ? 398 : 640, sol, tel ? 140 : 180, k.deux, 'gardien', tel ? '' : 'Le gardien')
        + qui(tel ? 100 : 852, sol, tel ? 140 : 180, k.ligne - 1, 'employe', tel ? '' : 'Un collègue')
        + IN(tel ? 240 : 760, tel ? 566 : 250, k.ligne - 0.1, K(0, 0, 1.1, feuille(190, 84) + R(-95, -42, 190, 26, CY, ct(2)) + T(0, -23, 'Console', { s: 19, f: INK }) + R(-70, 2, 140, 9, '#7c6c4e', 'rx="3"') + T(0, 32, '1 ligne', { s: 19, f: '#5a4a2c' })), 'droite')
        + IN(tel ? 240 : 760, tel ? 650 : 330, k.importance - 0.2, note('sans importance', PALE, 20), 'pop', { z: k.cessent - 0.2 })
        + IN(px, py, k.cessent + 0.2, acier(tel ? 400 : 380, 120, { c: RG, e: 5 }) + T(0, -6, 'Les 40 ne s’appliquent plus', { s: 28, f: '#ffd4da', w: 900, max: tel ? 370 : 350 }) + `<g data-fx="fade" data-a="${k.mot - 0.1}">${T(0, 34, '… sans un mot', { s: 24, f: PALE })}</g>`, 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.defaut - 0.4}">`
        + IN(W / 2, tel ? 108 : 120, k.defaut - 0.2, laiton(tel ? 'Par défaut :|un seul règlement' : 'Par défaut : un seul règlement', 28), 'stamp')
        + marche(0, '', k.console) + marche(1, '', k.gardien) + marche(2, '', k.mur)
        + IN(tel ? 240 : 190, tel ? 170 : 190, k.premier, note('le premier non vide gagne', VE, tel ? 19 : 21), 'stamp')
        + IN(W / 2, tel ? 610 : 418, k.canal - 0.2, note(tel ? 'Choisis un seul canal' : 'Choisis un seul canal…', OR, 27), 'rise')
        + IN(W / 2, tel ? 662 : 465, k.reunir - 0.5, note('ou demande de les réunir', VI, 21), 'rise')
        + '</g>',
      tick(t, $) { for (let i = 0; i < 40; i++) { const r = $('r' + i); if (!r) continue; const q = cl((t - k.cessent - ((i * 13) % 40) * 0.018) / 0.4); r.style.opacity = (1 - q * 0.72) * cl((t - (k.quarante - 1.4) - i * 0.03) / 0.2); r.setAttribute('transform', `translate(0 ${n(q * 7)})`); } },
    };
  };

  /* 6. La poste n'atteint pas tout le monde ; on grave, puis on vérifie à l'interphone. */
  plans['Ceux qui ne reçoivent rien'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const casier = R(-150, -66, 300, 132, U('acier'), `rx="12" ${ct(3.5)}`) + [-100, 0, 100].map((x) => G(x, -14, bal('', '#3a5486'))).join('') + T(0, 48, 'les boîtes aux lettres', { s: 19, f: INK });
    const nuage = F('M-62 24c-26 0-26-38 2-38 2-32 48-42 62-14 22-20 56-2 50 24 26 0 26 28 0 28z', '#b9a8e8', ct(3)) + T(0, 14, '?', { s: 40, f: INK });
    const ax = tel ? 124 : 236, bx = tel ? 356 : 724, y = tel ? 400 : 300;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.grave - 0.4}">`
        + IN(W / 2, tel ? 170 : 140, 0.05, casier, 'drop')
        + IN(W / 2, tel ? 272 : 236, k.adresse - 0.1, laiton('Il faut une adresse', 24), 'stamp', { z: k.machine - 0.4 })
        + IN(W / 2, tel ? 174 : 140, k.limite - 0.1, env(1), 'haut', { z: k.cloud })
        + IN(ax, y, k.cloud - 0.5, nuage + G(0, 66, note('Un autre cloud', VI, 22)), 'gauche')
        + IN(ax, y + 120, k.boite - 0.2, note(tel ? 'pas de boîte|aux lettres' : 'pas de boîte aux lettres', RG, 21), 'stamp', { z: k.signale - 0.3 })
        + IN(bx, y + 70, k.machine - 0.2, baie(1), 'droite')
        + IN(bx, y - 106, k.compte - 0.3, K(-30, 0, 1, cle()) + G(0, 38, note('clé d’un autre compte', VI, 19)), 'pop')
        + IN(bx, y + 120, k.compte + 0.8, note('elle non plus', RG, 21), 'stamp', { z: k.signale - 0.3 })
        + IN(W / 2, tel ? 272 : 258, k.signale - 0.1, note('Rien ne le signale', AM, 27), 'stamp')
        + [ax, bx].map((x) => IN(x, y + 132, k.bien - 0.2, ok(24), 'pop', { z: k.sans - 0.1 }) + IN(x, y + 132, k.sans, note('sans règlement', RG, 23), 'stamp')).join('')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.grave - 0.4}">`
        + IN(tel ? 240 : 250, tel ? 250 : 272, k.grave - 0.3, R(-180, -140, 360, 280, '#8c5b62', `rx="6" ${ct(4)}`) + L('M-180-94H180M-180-47H180M-180 0H180M-180 47H180M-180 94H180M-90-140v46M60-140v46M-30-94v47M120-94v47M-90-47v47M60-47v47M-30 0v47M120 0v47M-90 47v47M60 47v47M-30 94v46M120 94v46', '#3d2430', 3), 'rise')
        + IN(tel ? 240 : 250, tel ? 250 : 272, k.grave + 0.3, laiton(tel ? 'Un fichier|dans la machine' : 'Un fichier|dans la machine', 30, { l: 300 }), 'stamp')
        + IN(tel ? 240 : 250, tel ? 100 : 100, k.grave, note('Pour elles : grave-le', OR, 25), 'drop')
        + IN(tel ? 240 : 690, tel ? 520 : 270, k.verifie - 0.2, acier(tel ? 410 : 400, tel ? 220 : 270, { c: CY, e: 4 }) + R(tel ? -180 : -176, tel ? -84 : -110, tel ? 360 : 352, tel ? 168 : 220, '#06101f', `rx="8" ${ct(2)}`), 'droite')
        + IN(tel ? 240 : 690, tel ? 482 : 214, k.status - 0.2, T(0, 10, '/status', { s: 58, f: VE, p: 'font-family="monospace"' }), 'stamp')
        + IN(tel ? 240 : 690, tel ? 558 : 316, k.vraiment - 1.2, T(0, -8, 'quel règlement s’applique', { s: 23, f: TXT }) + T(0, 26, 'vraiment ?', { s: 30, f: OR }), 'rise')
        + IN(tel ? 240 : 690, tel ? 388 : 110, k.verifie, note('Vérifie sur place', AM, 24), 'pop')
        + '</g>',
    };
  };

  /* 7. La liste des invités et son stylo ; le verrou. */
  plans["La liste qu'on rallonge"] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 176 : 330, py = tel ? 320 : 276;
    const liste = feuille(260, 336) + R(-130, -168, 260, 42, U('or'), ct(2.5)) + T(0, -139, 'Commandes permises', { s: 20, f: '#33200a' }) + many(10, (i) => T(-108, -99 + i * 24, String(i + 1), { s: tel ? 19 : 16, f: '#5a4a2c', a: 'start' }) + `<g data-fx="etire" data-a="${k.liste - 0.3 + i * 0.12}">${R(-78, -110 + i * 24, 150 + ((i * 37) % 50), 9, '#8d7c5c', 'rx="4"')}</g>`);
    const stylo = R(-10, -80, 20, 120, RG, `rx="6" ${ct(2.5)}`) + R(-10, -80, 20, 24, U('or'), ct(2)) + F('M-10 40L0 70 10 40z', '#f4ecd8', ct(2.5)) + F('M-4 58L0 70 4 58z', INK);
    return {
      html: R(px - 170, sol - 100, 340, 18, U('bois'), `rx="6" ${ct(3)}`) + R(px - 146, sol - 82, 16, 82, U('bois'), ct(3)) + R(px + 130, sol - 82, 16, 82, U('bois'), ct(3))
        + IN(px, py, 0.1, liste, 'drop')
        + IN(tel ? 400 : 740, tel ? 140 : 140, k.liste, note('Virginie :|10 commandes', CY, tel ? 20 : 26), 'pop', { z: k.invites - 0.3 })
        + qui(tel ? 404 : 590, sol, tel ? 170 : 230, k.onzieme - 0.6, 'employe', tel ? '' : 'Un développeur', { z: k.valeur - 0.3 })
        + IN(px + 4, py + 144, k.onzieme, R(-116, -14, 232, 28, '#ffd0d6', `rx="6" ${ct(2)}`) + T(0, 7, '11. la sienne', { s: 19, f: '#8c1830' }), 'gauche')
        + IN(tel ? 404 : 760, tel ? 270 : 220, k.passe, note('Elle passe ?', AM, 24), 'pop', { z: k.oui - 0.1 })
        + IN(tel ? 404 : 760, tel ? 270 : 220, k.oui, note('Oui.', RG, 44), 'stamp', { z: k.invites - 0.3 })
        + IN(tel ? 404 : 770, tel ? 200 : 140, k.invites - 0.1, note(tel ? 'Liste des|invités' : 'Comme une liste d’invités', VI, 22), 'pop', { z: k.valeur - 0.3 })
        + IN(px - (tel ? 0 : 0), tel ? 120 : 82, k.officielle - 0.1, laiton('Officielle', 24), 'stamp', { z: k.stylo + 1 })
        + `<g data-id="stylo" opacity="0">${stylo}</g>`
        + IN(tel ? 396 : 750, tel ? 300 : 260, k.valeur - 0.1, acier(tel ? 164 : 300, 110, { c: CY }) + T(0, -14, 'Une valeur', { s: tel ? 21 : 28 }) + T(0, 24, 'remplacée', { s: tel ? 21 : 26, f: CY }), 'droite', { z: k.verrou - 0.3 })
        + IN(tel ? 396 : 750, tel ? 440 : 400, k.listes - 0.1, acier(tel ? 164 : 300, 110, { c: RG, e: 4 }) + T(0, -14, 'Les listes', { s: tel ? 21 : 28 }) + T(0, 24, 's’additionnent', { s: tel ? 20 : 26, f: RG, max: tel ? 150 : 280 }), 'droite', { z: k.verrou - 0.3 })
        + IN(px, py - 10, k.verrou, K(0, 0, 2.4, cadenas(false)), 'stamp')
        + IN(tel ? 360 : 720, tel ? 210 : 190, k.verrou + 0.1, laiton('Le verrou', tel ? 28 : 34), 'stamp')
        + IN(tel ? 390 : 730, tel ? 380 : 300, k.seules - 0.1, note(tel ? 'seules les|règles de|l’organisation' : 'seules les règles|de l’organisation', VE, tel ? 20 : 26), 'pop')
        + IN(tel ? 388 : 720, sol - 44, k.range - 0.4, R(-66, -30, 132, 74, U('bois'), `rx="6" ${ct(3)}`) + R(-56, -20, 112, 12, INK, 'rx="3"') + C(0, 16, 7, OR, ct(2)) + G(0, 62, note('Range le stylo', OR, 19)), 'rise'),
      tick(t, $) { const s = $('stylo'); if (s) { const a = k.stylo - 0.2, p = pr(t, a, 0.5), r = pr(t, k.range - 0.1, 0.8, E.io), x = lerp(tel ? 330 : 500, tel ? 388 : 720, r), y = lerp(tel ? 520 : 360, sol - 62, r) - Math.sin(r * Math.PI) * 90; s.setAttribute('transform', `translate(${n(x)} ${n(y + (r ? 0 : Math.sin(t * 2.4) * 5))}) rotate(${n(lerp(32, 180, r))}) scale(${n(lerp(1, 0.6, r))})`); s.style.opacity = p * (1 - cl((r - 0.85) / 0.15)); } },
    };
  };

  /* 8. L'ascenseur sans frein ; la session qui démarre quand même ; le voyant vert. */
  plans['Le mode sans frein'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), gx = tel ? 140 : 250, cabw = 190, cabh = 236, top = tel ? 66 : 62;
    const gaine = R(gx - 116, top, 232, sol - top, '#0a1428', ct(4)) + L(`M${gx - 100} ${top}V${sol}M${gx + 100} ${top}V${sol}`, '#5a749e', 6) + many(Math.floor((sol - top) / 60), (i) => L(`M${gx - 112} ${top + 30 + i * 60}h224`, '#22355c', 4));
    const cab = L(`M0-118V${-sol}`, '#b9cbe8', 5) + R(-cabw / 2, -cabh / 2, cabw, cabh, U('acier'), `rx="10" ${ct(4)}`) + R(-cabw / 2 + 12, -cabh / 2 + 34, cabw - 24, cabh - 46, U('fond'), ct(3)) + R(-46, -cabh / 2 + 8, 92, 20, '#06101f', 'rx="5"') + G(0, cabh / 2 - 16, perso('robot', 164));
    const dx = tel ? 364 : 700;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.machine - 0.4}">${gaine}`
        + `<clipPath id="ce-f-puits"><rect x="0" y="${top}" width="${W}" height="${H}"/></clipPath><g clip-path="url(#ce-f-puits)"><g data-id="cab">${cab}</g></g>`
        + IN(tel ? 362 : 680, tel ? 130 : 130, k.frein - 0.1, note('Mode sans frein', RG, tel ? 22 : 30), 'stamp', { z: k.attention - 0.3 })
        + IN(tel ? 250 : 680, tel ? 200 : 216, k.bypass - 0.1, terme('bypassPermissions', 'il fait tout, sans demander', tel ? 420 : 440), 'stamp', { z: k.attention - 0.3 })
        + IN(dx, tel ? 420 : 380, k.interdis - 0.2, ko(tel ? 44 : 52) + G(0, 88, note(tel ? 'Avec tes clés :|interdis-le' : 'Sur un poste avec tes clés :|interdis-le', OR, tel ? 20 : 23)), 'stamp', { z: k.attention - 0.3 })
        + qui(tel ? 362 : 560, sol, tel ? 200 : 250, k.demande - 0.6, 'employe', 'Quelqu’un')
        + IN(tel ? 362 : 560, tel ? 400 : 196, k.demande, note('Je le veux quand même', AM, tel ? 18 : 22), 'pop', { z: k.erreur - 0.2 })
        + IN(tel ? 356 : 770, tel ? 280 : 270, k.erreur - 0.1, note('Une erreur ?', VI, tel ? 26 : 32), 'pop', { z: k.demarre - 0.2 })
        + IN(tel ? 356 : 770, tel ? 340 : 340, k.non, note('Non.', RG, 38), 'stamp', { z: k.demarre - 0.2 })
        + IN(tel ? 356 : 770, tel ? 190 : 200, k.demarre, acier(tel ? 220 : 300, 150, { c: VE, e: 4 }) + T(0, -24, 'La session', { s: 27 }) + T(0, 10, 'démarre', { s: 34, f: VE }) + T(0, 48, 'dans un autre mode', { s: 20, f: PALE, max: tel ? 200 : 280 }), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.machine - 0.4}" data-z="${k.dontask - 0.4}">`
        + IN(tel ? 120 : 220, sol, k.machine - 0.2, baie(tel ? 1.3 : 1.6) + G(0, 24, note('machine automatique', CY, 18)), 'rise')
        + many(4, (i) => IN(tel ? 340 : 520, (tel ? 250 : 190) + i * 74, k.questions - 0.9 + i * 0.35, note('Autoriser ?', AM, 26, { l: 210 }), 'droite', { z: k.refuse - 0.1 }) + IN(tel ? 340 : 520, (tel ? 250 : 190) + i * 74, k.refuse + i * 0.18, note('✕ refusé', RG, 26, { l: 210 }), 'pop'))
        + IN(tel ? 240 : 520, tel ? 120 : 100, k.questions, note('Personne ne répond', VI, 25), 'pop')
        + IN(tel ? 120 : 800, tel ? 230 : 260, k.voyant - 0.2, C(0, 0, 100, U('lueur'), 'opacity=".4"') + C(0, 0, 52, '#3fdc8f', ct(5)) + C(-16, -18, 12, '#fff', 'opacity=".7"') + G(0, 90, note(tel ? 'voyant vert' : 'Le voyant est vert', VE, 23)), 'stamp')
        + IN(tel ? 240 : 800, tel ? 600 : 420, k.refuse + 0.9, note('rien n’est fait', RG, 27), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.dontask - 0.4}">`
        + IN(W / 2, tel ? 124 : 130, k.dontask - 0.1, terme('dontAsk', 'la liste passe, le reste est refusé', tel ? 430 : 480), 'stamp')
        + qui(tel ? 92 : 150, sol, tel ? 170 : 260, k.dontask, 'robot', 'Claude')
        + IN(tel ? 300 : 400, tel ? 330 : 330, k.lit - 0.2, K(0, 0, 1, F('M-70-60h48l14 16h78v104h-140z', U('or'), ct(3.5)) + lignesP(-48, -14, 96, 4, '#7a4f0e', 16)) + G(0, 96, note('lit le dossier', CY, 21)), 'pop', { z: tel ? k.liste - 0.4 : 9999 })
        + IN(tel ? 318 : 640, tel ? 370 : 336, k.liste - 0.3, feuille(tel ? 260 : 230, 220) + T(0, -76, 'Sur la liste', { s: 24, f: INK }) + [0, 1, 2].map((i) => G(-72, -34 + i * 50, ok(16)) + R(-44, -38 + i * 50, 130 - i * 16, 9, '#8d7c5c', 'rx="4"')).join(''), 'drop')
        + IN(tel ? 318 : 840, tel ? 570 : 340, k.reste - 0.1, ko(44) + G(0, 76, note('refusé,|sans attendre', RG, 21)), 'stamp')
        + '</g>',
      tick(t, $) {
        const c = $('cab'); if (!c) return;
        const bas = sol - cabh / 2 - 6, haut = top + cabh / 2 + 20, fou = cl((t - k.bypass + 0.2) / 0.3) * (1 - cl((t - k.interdis + 0.2) / 0.6));
        let y = lerp(lerp(bas, haut, 0.5 - 0.5 * Math.cos((t - k.bypass) * 4.6)), (bas + haut) / 2, 1 - fou);
        y = lerp(y, bas, pr(t, k.demarre - 0.1, 1, E.io));
        c.setAttribute('transform', `translate(${n(gx + Math.sin(t * 60) * 3 * fou)} ${n(y)})`);
      },
    };
  };

  /* 9. Le hall : le portillon avant, la caméra après. */
  plans['La caméra du hall'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), gx = tel ? 262 : 520, cx = tel ? 392 : 760, cy = tel ? 226 : 150;
    const portillon = R(-74, -130, 26, 130, U('acier'), `rx="8" ${ct(3)}`) + R(48, -130, 26, 130, U('acier'), `rx="8" ${ct(3)}`) + AMB('flick', 0.5, 1.4, C(-61, -116, 6, RG) + C(61, -116, 6, RG)) + `<g data-id="bras">${R(-50, -92, 100, 14, U('or'), `rx="7" ${ct(3)}`)}${R(-50, -60, 100, 14, U('or'), `rx="7" ${ct(3)}`)}</g>`;
    const camera = L('M30-70V-26H10', '#8aa6d4', 10) + `<g data-id="cam">${R(-58, -30, 80, 46, U('acier'), `rx="12" ${ct(3.5)}`) + C(-58, -7, 20, '#06101f', ct(3.5)) + C(-62, -10, 7, CY) + AMB('flick', 0.9, 1, C(8, -18, 6, RG), 0)}</g>`;
    const maison = (x, y, a, i) => IN(x, y, a, K(0, 0, tel ? 1.2 : 1.7, R(-36, -40, 72, 44, U('face'), ct(2.5)) + F('M-44-40L0-70 44-40z', U('acier'), ct(2.5)) + `<g data-id="lum${i}">${fen(-14, -32, 28, 24)}</g>` + `<g data-id="off${i}" opacity="0">${fen(-14, -32, 28, 24, false)}</g>`), 'pop');
    return {
      html: R(tel ? 20 : 120, sol - (tel ? 330 : 320), tel ? 440 : 720, tel ? 330 : 320, U('fond'), `rx="10" stroke="#3a5a8c" stroke-width="3" opacity=".85"`) + many(tel ? 8 : 12, (i) => R((tel ? 20 : 120) + i * (tel ? 55 : 60), sol - 14, tel ? 27 : 30, 14, '#2a4470'))
        + IN(tel ? 240 : 480, tel ? 100 : 92, 0.1, laiton('Le hall du syndic', 24), 'drop', { z: k.hooks - 0.2 })
        + IN(gx, sol, k.portillon - 0.2, portillon, 'rise', { z: k.prix - 0.3 }) + IN(cx, cy, k.camera - 0.2, camera, 'drop', { z: k.prix - 0.3 })
        + IN(tel ? 240 : 300, tel ? 118 : 130, k.hooks - 0.1, terme('Hooks gérés', 'posés par le syndic', tel ? 340 : 360), 'stamp', { z: k.seuls - 0.3 })
        + `<g data-id="geste" opacity="0">${R(-34, -24, 68, 48, '#0d1b36', `rx="8" stroke="${AM}" stroke-width="3"`) + T(0, 9, 'geste', { s: 19 })}</g>`
        + IN(gx, sol - 176, k.arrete - 0.1, note('AVANT : il arrête', RG, 22), 'stamp', { z: k.seuls - 0.3 })
        + IN(cx, cy + 70, k.note - 0.1, note('APRÈS : elle note', CY, 22, { l: tel ? 170 : 220 }), 'stamp', { z: k.seuls - 0.3 })
        + IN(cx, cy + 160, k.note + 0.3, feuille(130, 88) + lignesP(-48, -26, 96, 4, '#5a6a8c', 17), 'rise', { z: k.seuls - 0.3 })
        + IN(tel ? 104 : 250, tel ? 330 : 310, k.debrancher - 0.5, K(0, 0, 1.3, cadenas(false)) + G(0, 92, note('pas débranchables|depuis chez soi', OR, 19)), 'pop', { z: k.loin - 0.2 })
        + IN(W / 2, tel ? 122 : 130, k.seuls - 0.1, laiton(tel ? 'Seulement les hooks|du syndic' : 'Seulement les hooks du syndic', 27), 'stamp', { z: k.prix - 0.3 })
        + IN(tel ? 98 : 240, sol - 30, k.inconnu - 0.2, R(-62, -60, 124, 96, '#3a2350', `rx="10" stroke="${VI}" stroke-width="3" stroke-dasharray="9 6"`) + T(0, -24, 'Projet', { s: 22 }) + T(0, 4, 'inconnu', { s: 22 }) + T(0, 28, 'd’internet', { s: 19, f: PALE }), 'gauche', { z: k.prix - 0.3 })
        + IN(tel ? 98 : 240, sol - 148, k.lancer - 0.3, ko(30) + G(0, 50, note('ses hooks', RG, 19)), 'stamp', { z: k.prix - 0.3 })
        + IN(W / 2, tel ? 122 : 130, k.prix - 0.1, note('Le prix à payer', AM, 30), 'drop')
        + [0, 1, 2, 3].map((i) => maison(tel ? 74 + i * 111 : 220 + i * 176, tel ? 250 : 286, k.prix + i * 0.15, i)).join('')
        + IN(W / 2, tel ? 318 : 340, k.automatisations, note(tel ? 'les petites automatisations|de chacun s’arrêtent' : 'les petites automatisations de chacun s’arrêtent', RG, 20), 'pop')
        + qui(tel ? 398 : 790, sol, tel ? 150 : 190, k.previens - 0.4, 'virginie', '')
        + IN(tel ? 262 : 640, tel ? 446 : 420, k.previens, note('Préviens les habitants', OR, tel ? 19 : 22), 'stamp'),
      tick(t, $) {
        const g = $('geste'); if (g) { const a = k.arrete - 1, p = pr(t, a, 0.9, E.io), rebond = cl((t - k.arrete) / 0.5); g.setAttribute('transform', `translate(${n(lerp(-20, gx - 112, p) - Math.sin(rebond * Math.PI) * 30)} ${n(sol - 66)}) rotate(${n(Math.sin(rebond * 12) * 8 * (rebond > 0 && rebond < 1 ? 1 : 0))})`); g.style.opacity = t > a && t < k.debrancher - 0.6 ? 1 : 0; }
        const c = $('cam'); if (c) c.setAttribute('transform', `rotate(${n(-14 + Math.sin(t * 0.9) * 12)})`);
        for (let i = 0; i < 4; i++) { const off = t > k.automatisations + 0.5 + i * 0.25, l = $('lum' + i), o = $('off' + i); if (l) { l.style.opacity = off ? 0 : 1; o.style.opacity = off ? 1 : 0; } }
      },
    };
  };

  /* 10. Quatre serrures : un fichier veut sortir, porte après porte. */
  plans['Quatre serrures'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), pos = (i) => (tel ? [320, 170 + i * 132] : [232 + i * 196, 300]);
    const noms = [['La règle', 'lit la commande', RG, k.une], ['La sandbox', 'regarde ce qui sort', AM, k.deux], ['Le pare-feu', 'toute la machine', OR, k.trois], ['La clé', 'ne sait que lire', VE, k.derniere]];
    const icones = [feuille(68, 78) + T(0, 8, '>_', { s: 30, f: INK, p: 'font-family="monospace"' }), R(-42, -34, 84, 68, '#0a1428', `rx="8" stroke="${AM}" stroke-width="4" stroke-dasharray="10 6"`) + C(0, 0, 14, AM, ct(3)) + C(0, 0, 5, INK), R(-42, -36, 84, 72, '#b0605a', ct(3)) + L('M-42-12H42M-42 12H42M-14-36v24M16-12v24M-14 12v24', '#4a2430', 3), K(-26, 0, 0.95, cle())];
    const serrure = (i) => { const [x, y] = pos(i), [nom, sous, c, a] = noms[i], w = tel ? 288 : 178, h = tel ? 116 : 226; return G(x, y, R(-w / 2, -h / 2, w, h, '#0d1b36', `rx="14" stroke="#33507e" stroke-width="3" stroke-dasharray="8 8"`) + `<g data-fx="fade" data-a="0" data-z="${a - 0.4}">${T(0, 8, String(i + 1), { s: 44, f: '#33507e' })}</g>`) + IN(x, y, a - 0.2, acier(w, h, { c, e: 4 }) + G(tel ? -96 : 0, tel ? 0 : -46, icones[i]) + T(tel ? 38 : 0, tel ? -8 : 34, nom, { s: 26, w: 900, max: tel ? 190 : 156 }) + T(tel ? 38 : 0, tel ? 26 : 70, sous, { s: 19, f: PALE, max: tel ? 190 : 166 }), 'drop'); };
    const ex = tel ? 82 : 70, ey = tel ? 130 : 300;
    return {
      html: (tel ? L('M82 130V620', '#33507e', 8, 'stroke-dasharray="2 18"') : L('M70 300H900', '#33507e', 8, 'stroke-dasharray="2 18"'))
        + [0, 1, 2, 3].map(serrure).join('')
        + IN(W / 2, tel ? 640 : 112, 0.2, note('Un fichier veut sortir', AM, 28), 'pop', { z: k.une - 0.3 })
        + IN(W / 2, tel ? 690 : 112, k.commande - 0.1, note(tel ? 'interdite : la commande qui envoie' : 'Interdite : la commande qui envoie', RG, tel ? 19 : 25), 'pop', { z: k.script - 0.3 })
        + IN(W / 2, tel ? 690 : 112, k.script - 0.1, note(tel ? 'cachée dans un script : rien vu' : 'Cachée dans un petit script : la règle ne voit rien', VI, tel ? 19 : 24), 'pop', { z: k.deux - 0.3 })
        + IN(W / 2, tel ? 690 : 112, k.sandbox - 0.1, note(tel ? 'regarde ce qui sort : bloque' : 'Elle regarde ce qui sort, et elle bloque', AM, tel ? 20 : 25), 'pop', { z: k.service - 0.3 })
        + IN(W / 2, tel ? 690 : 112, k.service - 0.1, note(tel ? 'un service branché la contourne' : 'Un service branché à côté ne passe pas par elle', CY, tel ? 19 : 24), 'pop', { z: k.derniere - 0.3 })
        + IN(W / 2, tel ? 690 : 112, k.cede - 0.3, note(tel ? 'tout a cédé ? rien à écrire' : 'Même si tout a cédé, elle ne peut rien écrire', VE, tel ? 20 : 25), 'pop')
        + IN(tel ? 320 : 820, tel ? 84 : 454, k.derniere, note('loin d’ici : la clé du dépôt', VE, tel ? 19 : 20), 'rise')
        + `<g data-id="fichier">${AMB('bob', 4, 1.6, fichierMdp(tel ? 0.8 : 1))}</g>`
        + `<g data-id="script" opacity="0">${R(-34, -20, 68, 40, '#2a1c4c', `rx="8" stroke="${VI}" stroke-width="3"`) + T(0, 7, 'script', { s: 19 })}</g>`
        + `<g data-id="svc" opacity="0">${R(-48, -22, 96, 44, '#0d2b40', `rx="8" stroke="${CY}" stroke-width="3"`) + T(0, 7, 'service', { s: 19 })}</g>`
        + [0, 1, 2].map((i) => { const [x, y] = pos(i); const a = [k.refuse, k.bloque, k.feu + 0.6][i]; return IN(x + (tel ? 136 : 66), y - (tel ? 44 : 100), a - 0.1, ko(22), 'stamp'); }).join('')
        + IN(pos(3)[0] + (tel ? 136 : 66), pos(3)[1] - (tel ? 44 : 100), k.ecrire - 0.4, ok(22), 'stamp'),
      tick(t, $) {
        const f = $('fichier'); if (f) { const p = pr(t, k.sortir - 0.3, 0.8, E.out), choc = [k.refuse, k.bloque, k.feu + 0.6].reduce((s, a) => s + Math.sin(cl((t - a + 0.2) / 0.5) * Math.PI), 0); f.setAttribute('transform', tel ? `translate(${n(ex + choc * 44)} ${n(lerp(100, ey + 40, p))})` : `translate(${n(lerp(-40, ex, p) + choc * 30)} ${ey})`); }
        const glisse = (el, a, b, i, j) => { if (!el) return; const p = pr(t, a, b - a, E.io), [x1, y1] = pos(i), [x2, y2] = pos(j), dx = tel ? -182 : 0, dy = tel ? 0 : 150; el.setAttribute('transform', `translate(${n(lerp(tel ? ex : ex + 30, x2 + dx, p))} ${n(lerp(tel ? y1 - 40 : ey + 150, y2 + dy, p))})`); };
        const s = $('script'); glisse(s, k.script - 0.2, k.rien + 0.4, 0, 1); if (s) s.style.opacity = t > k.script - 0.2 && t < k.service - 0.4 ? 1 : 0;
        const v = $('svc'); glisse(v, k.service - 0.2, k.trois + 0.4, 0, 2); if (v) v.style.opacity = t > k.service - 0.2 && t < k.derniere - 0.3 ? 1 : 0;
      },
    };
  };

  /* 11. La serrure pas fermée : trois interrupteurs. */
  plans['La serrure pas fermée'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), lx = tel ? 240 : 230, ly = tel ? 260 : 288;
    const inter = (i, txt, sous, a, c) => { const x = tel ? 240 : 660, y = tel ? 218 + i * 124 : 170 + i * 108; return IN(x, y, a - 0.25, acier(tel ? 440 : 470, tel ? 108 : 94, { c, e: 4, nu: true }) + R(tel ? -200 : -212, -22, 88, 44, '#06101f', `rx="22" ${ct(3)}`) + `<g data-id="bt${i}">${C(0, 0, 18, '#8a9abc', ct(3))}</g>` + T(tel ? -94 : -100, -6, txt, { s: 27, w: 900, a: 'start', max: tel ? 300 : 320 }) + T(tel ? -94 : -100, 27, sous, { s: 19, f: PALE, a: 'start', max: tel ? 300 : 320 }), 'droite'); };
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.trois - 0.4}">`
        + IN(lx, ly, 0.05, `<g data-id="lock">${K(0, 0, 3.2, cadenas(true))}</g>`, 'pop')
        + IN(tel ? 240 : 670, tel ? 110 : 150, k.allumee - 0.6, note('La sandbox, allumée ?', AM, 28), 'pop', { z: k.piece - 0.3 })
        + IN(tel ? 240 : 670, tel ? 500 : 260, k.non, note('Par défaut : non', RG, 38), 'stamp', { z: k.piece - 0.3 })
        + IN(tel ? 240 : 670, tel ? 110 : 120, k.piece - 0.1, note('Une pièce manque ?', VI, 28), 'pop')
        + IN(tel ? 132 : 520, tel ? 500 : 280, k.piece, C(0, 0, 46, 'none', `stroke="${PALE}" stroke-width="5" stroke-dasharray="11 8"`) + T(0, 16, '?', { s: 46, f: PALE }), 'pop')
        + qui(tel ? 340 : 700, tel ? 596 : 408, tel ? 160 : 210, k.travaille - 0.4, 'robot', '')
        + IN(tel ? 340 : 700, tel ? 630 : 440, k.travaille, note('travaille quand même', AM, 21), 'pop')
        + IN(tel ? 132 : 850, tel ? 610 : 240, k.ligne - 0.1, R(-96, -22, 192, 44, '#06101f', `rx="6" stroke="#33507e" stroke-width="2"`) + L('M-80-6h100M-80 8h140', '#5a749e', 5) + G(0, 46, note('personne ne la lit', PALE, 18)), 'rise')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.trois - 0.4}">`
        + IN(tel ? 240 : 660, tel ? 108 : 94, k.trois - 0.2, laiton('Trois réglages', 30), 'stamp', { z: k.taille - 0.3 })
        + IN(tel ? 240 : 190, tel ? 624 : 280, k.trois - 0.2, `<g data-id="lock2">${K(0, 0, tel ? 1.2 : 2.6, cadenas(true))}</g>` + `<g data-id="lock3" opacity="0">${K(0, 0, tel ? 1.2 : 2.6, cadenas(false))}</g>`, 'pop', { z: k.taille - 0.3 })
        + `<g data-fx="fade" data-a="${k.trois - 0.3}" data-z="${k.taille - 0.3}">${inter(0, '1. Allumée', 'elle ne l’est pas par défaut', k.allume, OR)}${inter(1, '2. Obligatoire', 'sinon, on ne démarre pas', k.refuse, RG)}${inter(2, '3. Sans détour', 'pas de contournement', k.contourner - 0.3, CY)}</g>`
        + IN(W / 2, tel ? 112 : 110, k.taille - 0.1, note('Et souviens-toi de sa taille', VI, 26), 'drop')
        + IN(tel ? 136 : 270, tel ? 300 : 300, k.serrure - 0.2, K(0, 0, 2, cadenas(false)) + G(0, 120, note('une bonne serrure', VE, tel ? 20 : 24)), 'pop', { z: k.hostile - 0.4 })
        + IN(tel ? 350 : 690, tel ? 300 : 300, k.coffre - 0.2, R(-80, -80, 160, 160, U('acier'), `rx="16" ${ct(4)}`) + C(0, 0, 46, 'none', `stroke="${OR}" stroke-width="11"`) + L('M-46 0H46M0-46V46', OR, 7) + C(0, 0, 13, OR, ct(3)) + L('M-70-70L70 70', RG, 13) + G(0, 118, note('pas un coffre-fort', RG, tel ? 20 : 24)), 'pop', { z: k.hostile - 0.4 })
        + IN(tel ? 120 : 250, sol, k.hostile - 0.3, R(-100, -170, 200, 170, U('face'), ct(3.5)) + F('M-116-170L0-236 116-170z', U('acier'), ct(3.5)) + porte(50, 80) + fen(-76, -140, 40, 36) + fen(36, -140, 40, 36) + G(0, -272, note('tes postes', CY, 19)), 'rise')
        + IN(tel ? 360 : 730, sol, k.part - 0.5, R(-70, -140, 140, 140, '#3a2350', `rx="8" stroke="${RG}" stroke-width="4"`) + baie(0.8) + G(0, -200, note(tel ? 'projet hostile :|machine à part' : 'Projet hostile : une machine à part', AM, tel ? 19 : 23)), 'droite')
        + '</g>',
      tick(t, $) {
        const l = $('lock'); if (l) l.setAttribute('transform', `rotate(${n(Math.sin(t * 1.5) * 3)})`);
        [k.allume, k.refuse, k.contourner].forEach((a, i) => { const b = $('bt' + i); if (!b) return; const p = pr(t, a + 0.2, 0.35, E.io), x0 = tel ? -178 : -190; b.setAttribute('transform', `translate(${n(x0 + p * 44)} 0)`); b.firstChild.setAttribute('fill', p > 0.5 ? VE : '#8a9abc'); });
        const o = $('lock2'), f = $('lock3'); if (o) { const ferme = t > k.contourner + 0.5; o.style.opacity = ferme ? 0 : 1; f.style.opacity = ferme ? 1 : 0; }
      },
    };
  };

  /* 12. Le badge fait maison. */
  plans['Le badge plombier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), dx = tel ? 344 : 760;
    const badge = (c = '#fff8ea') => R(-78, -38, 156, 76, c, `rx="10" ${ct(3)}`) + R(-14, -50, 28, 16, U('acier'), `rx="4" ${ct(2)}`) + T(0, -8, 'Bonjour, je suis', { s: 19, f: '#5a4a2c', max: 148 }) + T(0, 26, 'github', { s: 28, f: INK, w: 900 });
    const registre = (titre, a, z, corps) => IN(tel ? 130 : 370, tel ? 250 : 262, a, feuille(tel ? 236 : 280, 220) + R(tel ? -118 : -140, -110, tel ? 236 : 280, 38, U('or'), ct(2.5)) + T(0, -84, titre, { s: 20, f: '#33200a', max: tel ? 220 : 260 }) + corps, 'drop', z ? { z } : {});
    return {
      html: G(dx, sol, porte(tel ? 130 : 160, tel ? 240 : 270)) + IN(tel ? 240 : 480, tel ? 106 : 96, k.services - 0.1, laiton('Les serveurs MCP', 27), 'drop', { z: k.badge - 0.3 })
        + qui(tel ? 90 : 120, sol, tel ? 170 : 220, k.approuve - 0.6, 'virginie', 'Virginie', { z: k.adresse - 0.3 })
        + registre('Liste des approuvés', k.approuve, k.adresse - 0.3, `<g data-fx="etire" data-a="${k.liste - 0.4}">${R(-100, -34, 200, 48, '#d6f0ff', `rx="6" ${ct(2)}`) + T(0, 0, 'github', { s: 30, f: INK })}</g>` + lignesP(-90, 38, 180, 3, '#c9bd9e', 20))
        + qui(tel ? 260 : 564, sol, tel ? 190 : 260, k.dev - 0.2, 'employe', 'Un développeur', { z: k.adresse - 0.3 })
        + IN(tel ? 280 : 570, tel ? 440 : 346, k.nomme - 0.1, badge(), 'stamp', { z: k.badge - 0.3 })
        + IN(dx, tel ? 290 : 190, k.passe - 0.1, ok(40) + G(0, 70, note('Ça passe', VE, 26)), 'stamp', { z: k.badge - 0.3 })
        + IN(tel ? 240 : 570, tel ? 440 : 290, k.badge - 0.2, K(0, 0, tel ? 1.6 : 1.8, badge('#ffe3e8')) + G(0, 100, note('un badge fait à la maison', RG, 22)), 'stamp', { z: k.adresse - 0.3 })
        + IN(W / 2, tel ? 110 : 120, k.adresse - 0.1, note(tel ? 'Demande plutôt :' : 'Demande plutôt…', OR, 30), 'drop')
        + IN(tel ? 240 : 300, tel ? 240 : 250, k.adresse, acier(tel ? 420 : 420, 100, { c: CY, e: 4 }) + T(0, -6, 'l’adresse exacte', { s: 30, w: 900 }) + T(0, 30, 'du service', { s: 21, f: PALE }), 'gauche')
        + IN(tel ? 240 : 300, tel ? 370 : 370, k.commande - 0.2, acier(tel ? 420 : 420, 100, { c: VI, e: 4 }) + T(0, -6, 'ou la commande exacte', { s: 28, w: 900, max: 390 }) + T(0, 30, 'qui le lance', { s: 21, f: PALE }), 'gauche')
        + IN(dx, tel ? 530 : 370, k.verrou - 0.4, K(0, 0, 1.9, cadenas(false)), 'stamp')
        + IN(tel ? 240 : 580, tel ? 478 : 456, k.verrou, laiton('La liste, avec son verrou', 22), 'stamp')
        + IN(tel ? 120 : 850, tel ? 560 : 130, k.stylo - 0.5, R(-9, -60, 18, 90, RG, `rx="5" ${ct(2.5)}`) + F('M-9 30L0 52 9 30z', '#f4ecd8', ct(2)) + L('M-34 40L34-50', INK, 13) + L('M-34 40L34-50', '#fff', 6) + G(0, 78, note('le stylo', RG, 20)), 'pop'),
    };
  };

  /* 13. L'accueil : la gateway. */
  plans['Une seule sortie'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const A = tel ? [100, 278] : [150, 320], B = tel ? [240, 440] : [480, 320], D = tel ? [380, 606] : [810, 320];
    const immeuble = R(-80, -96, 160, 172, U('face'), ct(3.5)) + F('M-94-96L0-132 94-96z', U('acier'), ct(3)) + many(3, (j) => many(4, (i) => `<g data-id="w${j * 4 + i}">${R(-66 + i * 36, -80 + j * 40, 24, 26, '#ffd98a', ct(2))}</g>`)) + T(0, 66, '300 postes', { s: 22 });
    const comptoir = R(-96, -4, 192, 74, U('bois'), `rx="8" ${ct(3.5)}`) + R(-108, -14, 216, 16, U('or'), `rx="5" ${ct(3)}`) + G(0, -14, perso('gardien', 130)) + T(0, 46, 'L’accueil', { s: 26 });
    const modele = (who, nom) => R(-80, -80, 160, 156, U('fond'), `rx="16" stroke="${AM}" stroke-width="4"`) + G(0, 38, perso(who, 112)) + T(0, 66, nom, { s: 21 });
    const cab = (p, q) => tel ? (q === B ? 'M100 340V470H150' : 'M330 470H380V530') : `M${p[0] + 82} ${p[1]}H${q[0] - (q === B ? 110 : 82)}`;
    const flux = (d, c, a) => `<g data-fx="fade" data-a="${a}">${L(d, INK, 14) + L(d, c, 8) + AMB('dash', 40, 1, L(d, '#fff', 4, 'stroke-dasharray="4 22"'))}</g>`;
    const bx = tel ? 400 : 480;
    return {
      html: IN(A[0], A[1], 0.05, immeuble, 'rise')
        + IN(D[0], D[1], k.par - 0.1, modele('robot', 'Claude'), 'pop')
        + `<g data-fx="fade" data-a="${k.directement - 0.2}" data-z="${k.accueil - 0.2}">${tel ? L('M100 340C60 520 160 620 300 610', CY, 7, 'stroke-dasharray="12 12"') : L('M230 250C400 130 560 130 730 250', CY, 7, 'stroke-dasharray="12 12"')}</g>`
        + IN(W / 2, tel ? 420 : 140, k.directement - 0.1, note('Directement ?', CY, 27), 'pop', { z: k.accueil - 0.2 })
        + IN(B[0], B[1], k.accueil - 0.2, comptoir, 'drop') + flux(cab(A, B), '#f0b84a', k.accueil) + flux(cab(B, D), CY, k.accueil + 0.3)
        + IN(W / 2, tel ? 100 : 108, k.gateway - 0.15, terme('Gateway', 'l’accueil par où tout passe', tel ? 380 : 400), 'stamp', { z: k.tombe - 0.3 })
        + IN(tel ? 82 : 314, tel ? 530 : 444, k.cles - 0.1, acier(138, 82, { c: OR }) + K(-36, -12, 0.75, cle()) + T(0, 28, 'les clés', { s: 20 }), 'pop', { z: k.tombe - 0.2 })
        + IN(tel ? 398 : 494, tel ? 310 : 444, k.compte - 0.1, acier(tel ? 138 : 190, 82, { c: VE }) + [0, 1, 2, 3].map((i) => R(-40 + i * 22, 4 - [18, 30, 12, 24][i], 16, [18, 30, 12, 24][i], [CY, OR, VI, VE][i], ct(1.5))).join('') + T(0, 28, 'par équipe', { s: 20 }), 'pop', { z: k.tombe - 0.2 })
        + IN(tel ? 398 : 810, tel ? 380 : 444, k.fournisseur - 0.1, note('changer de|fournisseur', VI, 20), 'pop', { z: k.tombe - 0.2 })
        + IN(tel ? 100 : 150, tel ? 610 : 444, k.postes - 0.4, note('sans toucher|aux postes', CY, 20), 'pop', { z: k.tombe - 0.2 })
        + `<g data-id="noir" opacity="0">${R(0, 60, W, sol - 60, '#02060f', 'opacity=".45"')}</g>`
        + IN(B[0], B[1] - 10, k.tombe, K(0, 0, 1.6, ko(40)), 'stamp', { z: k.mets - 0.3 })
        + IN(W / 2, tel ? 100 : 108, k.coince - 0.3, note(tel ? 'S’il tombe :|tout l’immeuble coincé' : 'S’il tombe : tout l’immeuble est coincé', RG, 27), 'stamp', { z: k.avantages - 0.3 })
        + IN(W / 2, tel ? 100 : 108, k.avantages - 0.2, note(tel ? 'Aucun des trois avantages ?|N’en mets pas.' : 'Aucun des trois avantages ? N’en mets pas.', OR, 26), 'pop', { z: k.mets - 0.3 })
        + IN(W / 2, tel ? 100 : 108, k.obligatoire - 0.3, laiton(tel ? 'Tu en mets un ?|Rends-le obligatoire.' : 'Tu en mets un ? Rends-le obligatoire.', 27), 'stamp')
        + IN(tel ? 394 : 330, tel ? 300 : 200, k.pancarte - 0.2, R(-6, 0, 12, 70, U('bois'), ct(2)) + R(-80, -54, 160, 60, '#f4ecd8', `rx="8" ${ct(3)}`) + T(0, -28, 'Passez par', { s: 20, f: INK }) + T(0, -5, 'l’accueil', { s: 20, f: INK }), 'drop')
        + `<g data-id="presse" opacity="0">${perso('client', 104)}</g>`,
      tick(t, $) {
        const coupe = t > k.tombe + 0.3 && t < k.mets - 0.3;
        const no = $('noir'); if (no) no.style.opacity = coupe ? pr(t, k.tombe + 0.3, 0.5) : 0;
        for (let i = 0; i < 12; i++) { const w = $('w' + i); if (w) w.style.opacity = coupe ? 0.15 : 1; }
        const p = $('presse'); if (p) { const q = pr(t, k.pancarte + 0.5, 2.6, E.lin); p.setAttribute('transform', tel ? `translate(${n(70 + Math.sin(q * Math.PI) * -6)} ${n(lerp(320, 650, q) - Math.abs(Math.sin(q * 20)) * 8)})` : `translate(${n(lerp(160, 840, q))} ${n(sol - Math.abs(Math.sin(q * 24)) * 10)})`); p.style.opacity = t > k.pancarte + 0.5 ? 1 : 0; }
      },
    };
  };

  /* 14. Les compteurs électriques. */
  plans['Les compteurs'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), noms = ['paiement', '', '', ''];
    const pos = (i) => (tel ? [128 + (i % 2) * 224, 270 + Math.floor(i / 2) * 210] : [150 + i * 220, 300]);
    const compteur = (i) => R(-74, -86, 148, 172, U('acier'), `rx="16" ${ct(3.5)}`) + C(0, -24, 50, '#eef4ff', ct(3)) + many(9, (j) => { const a = Math.PI * (0.8 + j * 0.175); return L(`M${n(Math.cos(a) * 36)} ${n(-24 + Math.sin(a) * 36)}l${n(Math.cos(a) * 8)} ${n(Math.sin(a) * 8)}`, '#25324e', 2.5); }) + `<g data-id="aig${i}">${L('M0 0L0-34', '#c22f48', 4)}</g>` + C(0, -24, 6, INK) + R(-52, 40, 104, 30, '#06101f', 'rx="5"') + AMB('dash', 30, 1, L('M-42 55H42', VE, 5, 'stroke-dasharray="10 8"'));
    const coul = [OR, CY, VI, VE];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.paiement - 0.4}">`
        + [0, 1, 2, 3].map((i) => IN(...pos(i), 0.1 + i * 0.15, compteur(i), 'drop')).join('')
        + IN(W / 2, tel ? 106 : 120, k.fin, note('Fin du mois : qui a dépensé quoi ?', AM, 24), 'pop', { z: k.standard - 0.3 })
        + IN(W / 2, tel ? 106 : 112, k.otel - 0.3, terme('OpenTelemetry', 'un standard, chez tous les fournisseurs', tel ? 440 : 500), 'stamp', { z: k.autre - 0.4 })
        + [0, 1, 2, 3].map((i) => { const [x, y] = pos(i); return IN(x, y + (tel ? 104 : 116), k.envoie - 0.2 + i * 0.15, note('chiffres ↑', PALE, 18), 'rise', { z: k.etiquette - 0.2 }) + IN(x, y + (tel ? 102 : 112), k.etiquette + i * 0.18, laiton(noms[i] || 'équipe ' + 'ABC'[i - 1], 19, { l: 150 }), 'stamp') + IN(x + 54, y - 86, k.trier - 0.2 + i * 0.1, C(0, 0, 13, coul[i], ct(3)), 'pop'); }).join('')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.autre - 0.4}" data-z="${k.ecouter - 0.4}">`
        + IN(W / 2, tel ? 106 : 106, k.autre - 0.2, note('Les compteurs racontent autre chose', VI, tel ? 21 : 24), 'pop')
        + IN(tel ? 240 : 250, sol, k.paiement - 0.2, R(-150, -250, 300, 250, U('face'), ct(3.5)) + fen(-120, -220, 60, 56) + fen(60, -220, 60, 56) + G(-40, -2, perso('employe', 150)) + G(60, -2, perso('leon', 150)) + G(0, -280, laiton('équipe paiement', 22)), 'rise', { z: tel ? k.fois - 0.3 : 9999 })
        + IN(tel ? 240 : 620, tel ? 300 : 270, k.fois - 0.2, acier(tel ? 300 : 260, 210, { c: VE, e: 4 }) + T(0, -40, 'Oui, à la main', { s: 24 }) + `<g data-id="cpt">${T(0, 52, '300', { s: 80, f: VE, w: 900 })}</g>` + T(0, 86, 'fois cette semaine', { s: 20, f: PALE }), 'stamp')
        + IN(tel ? 240 : 820, tel ? 530 : 270, k.regle - 0.3, feuille(tel ? 300 : 180, 150) + T(0, -30, 'Une règle', { s: 25, f: INK }) + T(0, 4, 'manque', { s: 25, f: INK }) + T(0, 52, 'sans doute', { s: 20, f: '#6a5a3c' }), 'drop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.ecouter - 0.4}">`
        + IN(W / 2, tel ? 106 : 112, k.ecouter - 0.2, note('Compter n’est pas écouter aux portes', OR, tel ? 22 : 27), 'drop')
        + IN(tel ? 240 : 360, sol, k.ecouter - 0.3, porte(200, 300), 'rise')
        + IN(tel ? 240 : 360, sol - 196, k.masque - 0.2, R(-82, -62, 164, 124, '#06101f', `rx="8" ${ct(3)}`) + many(4, (i) => R(-60, -40 + i * 25, 120 - i * 14, 13, '#33507e', 'rx="6"')) + G(0, 96, note('contenu masqué', CY, 22)), 'pop')
        + IN(tel ? 240 : 700, tel ? 190 : 250, k.raison - 0.2, acier(tel ? 390 : 300, 88, { c: AM }) + T(0, 9, 'Une raison valable', { s: 25 }), 'droite')
        + IN(tel ? 240 : 700, tel ? 286 : 350, k.lecteurs - 0.5, acier(tel ? 390 : 300, 88, { c: RG }) + T(0, 9, 'Très peu de lecteurs', { s: 25 }), 'droite')
        + '</g>',
      tick(t, $) {
        for (let i = 0; i < 4; i++) { const a = $('aig' + i); if (a) a.setAttribute('transform', `translate(0 -24) rotate(${n(-70 + [118, 62, 92, 40][i] * pr(t, 0.5 + i * 0.2, 2) + Math.sin(t * 3 + i * 2) * 4)})`); }
        const c = $('cpt'); if (c) c.firstChild.textContent = String(Math.round(300 * pr(t, k.fois - 0.2, 1.2, E.out)));
      },
    };
  };

  /* 15. La salle des machines sans personne. */
  plans["Personne devant l'écran"] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const chaise = R(-34, -124, 14, 124, U('acier'), ct(3)) + R(-34, -66, 72, 16, U('face'), `rx="5" ${ct(3)}`) + R(24, -50, 12, 50, U('acier'), ct(3)) + R(-34, -130, 20, 66, U('face'), `rx="6" ${ct(3)}`);
    const tuile = (i, txt, sous, c, a) => { const x = tel ? 240 : 270 + (i % 2) * 420, y = tel ? 206 + i * 112 : 210 + Math.floor(i / 2) * 150; return IN(x, y, a - 0.2, acier(tel ? 430 : 390, tel ? 98 : 120, { c, e: 4 }) + T(0, -6, txt, { s: 28, w: 900, max: tel ? 380 : 350 }) + T(0, 30, sous, { s: 20, f: PALE }), 'drop'); };
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.liste - 0.4}">`
        + IN(tel ? 100 : 220, sol, 0.1, chaise, 'rise') + IN(tel ? 400 : 760, sol, 0.25, baie(tel ? 1.2 : 1.5), 'rise')
        + IN(tel ? 100 : 220, sol - 176, k.assis - 0.1, note(tel ? 'personne' : 'personne ici', PALE, 22), 'pop', { z: k.repondre - 0.2 })
        + qui(tel ? 262 : 520, sol, tel ? 190 : 230, k.robot - 0.2, 'robot', '')
        + IN(tel ? 262 : 520, tel ? 400 : 196, k.robot, note(tel ? 'relit le code|à chaque envoi' : 'relit le code à chaque envoi', CY, 21), 'pop', { z: k.ci - 0.2 })
        + IN(W / 2, tel ? 130 : 130, k.ci - 0.2, terme('CI', 'le robot qui relit chaque envoi', 400), 'stamp', { z: k.repondre - 0.2 })
        + IN(W / 2, tel ? 110 : 108, k.repondre, note('Personne pour répondre', AM, 27), 'drop')
        + IN(tel ? 110 : 290, tel ? 240 : 236, k.inconnus - 0.3, acier(tel ? 190 : 250, 100, { c: VI }) + T(0, -6, 'du code', { s: 24 }) + T(0, 28, 'd’inconnus', { s: 24, f: VI }), 'gauche')
        + IN(tel ? 360 : 700, tel ? 260 : 236, k.passe - 0.2, K(-60, 0, 0.9, fichierMdp()) + G(26, 0, K(0, -14, 1, cle()) + K(0, 20, 0.8, cle())) + G(0, 78, note('des mots de passe', RG, 20)), 'droite')
        + IN(W / 2, tel ? 370 : 150 + 190, k.avant - 0.5, laiton(tel ? 'Tout se décide|avant de lancer' : 'Tout se décide avant de lancer', 27), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.liste - 0.4}" data-z="${k.sdk - 0.4}">`
        + IN(W / 2, tel ? 106 : 106, k.liste - 0.3, note('Avant de lancer', CY, 27), 'drop') + [0, 1, 2, 3].map((i) => R(tel ? 25 : 75 + (i % 2) * 420, tel ? 157 + i * 112 : 150 + Math.floor(i / 2) * 150, tel ? 430 : 390, tel ? 98 : 120, '#0d1b36', 'rx="12" stroke="#3a5a8c" stroke-width="3" stroke-dasharray="10 8" opacity=".7"')).join('')
        + tuile(0, 'Une liste courte', 'le reste est refusé', VE, k.liste) + tuile(1, 'Un plafond', 'de dépense', OR, k.plafond) + tuile(2, 'Projet inconnu', 'ses réglages : ignorés', VI, k.reglages) + tuile(3, 'Un seul mot de passe', 'celui du modèle', RG, k.seul)
        + IN(tel ? 90 : 480, tel ? 640 : 440, k.modele - 0.3, K(-34, 0, 1.2, cle()), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.sdk - 0.4}">`
        + IN(W / 2, tel ? 120 : 124, k.sdk - 0.2, terme('Agent SDK', 'un programme : c’est pareil', 400), 'stamp')
        + IN(tel ? 128 : 270, tel ? 340 : 320, k.ecarter - 0.4, feuille(tel ? 200 : 240, 200) + T(0, -62, 'Réglages', { s: 25, f: INK }) + T(0, -32, 'de chacun', { s: 25, f: INK }) + lignesP(-70, -4, 140, 4, '#8d7c5c', 20), 'drop')
        + IN(tel ? 128 : 270, tel ? 380 : 360, k.ecarter + 0.5, L('M-70-50L70 50M70-50L-70 50', RG, 14) + G(0, 84, note('tu peux écarter', RG, 20)), 'stamp')
        + IN(tel ? 352 : 690, tel ? 340 : 320, k.syndic - 0.4, R(tel ? -104 : -124, -104, tel ? 208 : 248, 208, U('or'), `rx="10" ${ct(4)}`) + T(0, -58, 'Règlement', { s: 25, f: '#33200a' }) + T(0, -28, 'du syndic', { s: 25, f: '#33200a' }) + lignesP(-70, 0, 140, 4, '#7a4f0e', 20) + G(0, 126, note('s’applique toujours', VE, 20)), 'stamp')
        + qui(W / 2, sol, tel ? 150 : 140, k.sdk, 'robot', '')
        + '</g>',
    };
  };

  /* 16. L'exception : écrite, signée, datée. */
  plans["L'exception qui dure"] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const fenetre = R(-80, -100, 160, 180, U('acier'), `rx="6" ${ct(3.5)}`) + R(-68, -88, 136, 156, '#0a1a34', ct(2.5)) + C(30, -56, 16, '#f4f0ff') + L('M0-88v156M-68-10h136', '#54709f', 5);
    const champ = (y, txt, a) => `<g data-fx="rise" data-a="${a - 0.1}">${R(-164, y, 328, 44, '#fff', `rx="6" stroke="#b3a58a" stroke-width="2"`) + T(-150, y + 29, txt, { s: 21, f: INK, a: 'start', max: 270 })}</g><g data-fx="pop" data-a="${a + 0.4}">${G(142, y + 22, ok(13))}</g>`;
    const fx = tel ? 240 : 480;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.ecris - 0.4}">`
        + qui(tel ? 110 : 230, sol, tel ? 200 : 260, 0.15, 'employe', 'Une équipe') + qui(tel ? 370 : 730, sol, tel ? 200 : 260, k.equipe, 'virginie', 'Le syndic')
        + IN(W / 2, tel ? 150 : 130, k.equipe + 0.5, note(tel ? '« Votre règle nous empêche|de travailler »' : '« Votre règle nous empêche de travailler »', AM, 25), 'pop', { z: k.refuses - 0.3 })
        + IN(W / 2, tel ? 240 : 196, k.raison - 0.1, note('Et elle a raison', VE, 27), 'stamp', { z: k.refuses - 0.3 })
        + IN(tel ? 128 : 300, tel ? 180 : 180, k.refuses - 0.1, note('Tu refuses ?', RG, 25), 'pop')
        + IN(tel ? 128 : 200, tel ? 346 : 300, k.fenetre - 0.8, K(0, 0, tel ? 0.9 : 1, fenetre), 'pop')
        + IN(tel ? 128 : 300, tel ? 250 : 130, k.fenetre, note('par la fenêtre', RG, 22), 'stamp')
        + IN(tel ? 352 : 660, tel ? 180 : 180, k.couloir - 1.4, note(tel ? 'Oui, dans|le couloir ?' : 'Oui, dans le couloir ?', VI, 25), 'pop')
        + IN(tel ? 352 : 650, tel ? 330 : 250, k.couloir + 0.2, note(tel ? 'plus de règle' : 'il n’y a plus de règle', RG, 24), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.ecris - 0.4}" data-z="${k.outil - 0.4}">`
        + IN(fx, tel ? 370 : 286, k.ecris - 0.2, feuille(380, 420) + R(-190, -210, 380, 54, U('or'), ct(3)) + T(0, -173, 'Exception', { s: 30, f: '#33200a', w: 900 }) + champ(-140, 'Pour qui', k.qui) + champ(-86, 'Pourquoi', k.pourquoi) + champ(-32, 'Qui en répond', k.repond) + champ(22, 'Protection en attendant', k.protection) + R(-164, 88, 328, 76, 'none', 'rx="8" stroke="#b3a58a" stroke-width="3" stroke-dasharray="10 8"')
          + `<g data-fx="stamp" data-a="${k.date - 0.2}">${R(-164, 88, 328, 76, '#ffe3e8', `rx="8" stroke="${RG}" stroke-width="5"`) + T(0, 136, 'DATE DE FIN', { s: 34, f: '#a01c38', w: 900 })}</g>`, 'rise')
        + IN(tel ? 240 : 814, tel ? 640 : 300, k.regle - 1.2, note(tel ? 'Sans elle, l’exception|devient la règle' : 'Sans date,|l’exception devient|la règle', RG, 22), 'stamp')
        + (tel ? '' : qui(140, sol, 220, k.ecris, 'virginie', ''))
        + '</g>'
        + `<g data-fx="fade" data-a="${k.outil - 0.4}" data-z="${k.compter - 0.4}">`
        + IN(W / 2, tel ? 112 : 112, k.outil - 0.2, note('Même chose : chaque outil partagé', CY, 24), 'drop')
        + IN(tel ? 240 : 190, tel ? 300 : 300, k.outil, K(0, 0, 1.2, R(-70, -40, 140, 92, '#c9566a', `rx="12" ${ct(3.5)}`) + L('M-34-40v-14q0-12 12-12h44q12 0 12 12v14', INK, 9) + R(-70, -8, 140, 14, U('or'), ct(2.5))) + G(0, 100, note('un outil', PALE, 22)), 'pop')
        + [['un nom dessus', k.nom, OR], ['un essai', k.essai, CY], ['un jour, un retrait', k.retrait, RG]].map(([t, a, c], i) => IN(tel ? 240 : 630, tel ? 440 + i * 82 : 210 + i * 96, a - 0.2, acier(tel ? 360 : 360, tel ? 68 : 76, { c, e: 4 }) + T(0, 9, t, { s: 27 }), 'droite')).join('')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.compter - 0.4}">`
        + IN(W / 2, tel ? 116 : 112, k.compter - 0.2, laiton('Utilisé ≠ utile', 34), 'stamp')
        + IN(tel ? 240 : 270, tel ? 270 : 300, k.compter, acier(tel ? 360 : 340, tel ? 190 : 230, { c: PALE }) + T(0, tel ? -56 : -74, 'Qui s’en sert ?', { s: 25 }) + G(0, tel ? 74 : 92, many(5, (i) => G((i - 2) * 58, 0, perso(['employe', 'leon', 'albert', 'virginie', 'employe'][i], tel ? 100 : 116)))), 'rise')
        + IN(tel ? 240 : 690, tel ? 510 : 300, k.meilleur - 0.9, acier(tel ? 360 : 340, tel ? 200 : 230, { c: VE, e: 5 }) + T(0, tel ? -56 : -70, 'Le travail est-il meilleur ?', { s: 25, f: VE, max: 310 }) + L('M-120 66H120', PALE, 4) + DRAW('M-110 50L-55 30 0 36 55-4 112-32', VE, 9, k.meilleur - 0.5, 1.2), 'pop')
        + '</g>',
    };
  };

  /* 17. À toi : quatorze robots. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options, t1 = k.un - 0.5;
    const rp = (i) => (tel ? [57 + (i % 7) * 61, 250 + Math.floor(i / 7) * 130] : [150 + (i % 7) * 110, 280 + Math.floor(i / 7) * 160]);
    const robot = (i) => { const [x, y] = rp(i); return IN(x, y, k.quatorze - 0.3 + i * 0.07, perso('robot', tel ? 104 : 136) + C(0, tel ? -114 : -144, 8, RG, ct(2.5)), 'pop'); };
    const ry = (i) => (tel ? 260 + i * 110 : 220 + i * 98);
    const choix = (it, i) => { const bon = it.on != null; return IN(W / 2, ry(i), it.a - 0.1, acier(tel ? 450 : 680, tel ? 88 : 78, { c: [VI, CY, AM][i], e: 4, nu: true }) + C(tel ? -192 : -300, 0, 22, [VI, CY, AM][i], ct(3)) + T(tel ? -192 : -300, 9, String(i + 1), { s: 26, f: INK }) + T(tel ? 10 : 6, 8, it.txt.replace(/^\d\.\s*/, ''), { s: tel ? 21 : 27, max: tel ? 326 : 520 }) + `<g data-fx="fade" data-a="${k.reponse}">${bon ? R(tel ? -225 : -340, tel ? -44 : -39, tel ? 450 : 680, tel ? 88 : 78, 'none', `rx="12" stroke="${VE}" stroke-width="7"`) : R(tel ? -225 : -340, tel ? -44 : -39, tel ? 450 : 680, tel ? 88 : 78, '#071326', 'rx="12" opacity=".6"')}</g>`, 'gauche') + IN(W / 2 + (tel ? 196 : 306), ry(i), k.reponse, bon ? ok(24) : ko(20), 'stamp'); };
    return {
      html: IN(W / 2, tel ? 112 : 112, k.toi - 0.2, laiton('À toi !', 44), 'stamp', { z: k.interdit - 0.5 })
        + `<g data-fx="fade" data-a="0" data-z="${t1}">`
        + qui(W / 2, sol, tel ? 240 : 270, 0.1, 'virginie', '', { z: k.quatorze - 0.6 })
        + IN(W / 2, tel ? 120 : 118, k.interdit - 0.3, note(tel ? 'Mode sans frein :|interdit depuis la console' : 'Mode sans frein : interdit depuis la console', RG, 25), 'drop', { z: k.quatorze - 0.4 })
        + IN(tel ? 240 : 760, tel ? 240 : 300, k.verifie - 0.2, ok(38) + G(0, 66, note('postes : vérifié', VE, 22)), 'stamp', { z: k.quatorze - 0.4 })
        + [...Array(14).keys()].map(robot).join('')
        + IN(W / 2, tel ? 110 : 110, k.quatorze, note('14 robots l’utilisent encore', AM, 28), 'stamp')
        + IN(W / 2, tel ? 560 : 100 + 400, k.compte - 0.5, K(-92, 0, 0.8, cle()) + G(30, 0, note('clé d’un autre compte', VI, 22)), 'rise')
        + '</g>'
        + IN(W / 2, tel ? 122 : 110, t1, note(tel ? '14 robots ignorent la règle.|Que faire ?' : '14 robots ignorent la règle. Que faire ?', OR, 27), 'pop', { z: k.boite - 0.3 })
        + `<g data-fx="fade" data-a="${t1}" data-z="${k.boite - 0.3}">${items.map(choix).join('')}</g>`
        + `<g data-fx="fade" data-a="${k.boite - 0.3}" data-z="${k.consigne - 0.3}">`
        + IN(W / 2, tel ? 120 : 110, k.boite - 0.2, note('Pas de boîte aux lettres', CY, 28), 'drop')
        + many(5, (i) => IN(tel ? 58 + i * 91 : 140 + i * 140, sol, k.boite - 0.2 + i * 0.1, perso('robot', tel ? 110 : 160) + G(0, tel ? -140 : -194, ok(16)), 'rise'))
        + IN(tel ? 240 : 850, tel ? 380 : sol - 130, k.quinzieme - 0.3, perso('robot', tel ? 180 : 200) + G(0, tel ? -212 : -232, note('le 15e', RG, 26)), 'stamp')
        + IN(tel ? 240 : 420, tel ? 300 : 210, k.boite + 1.4, laiton(tel ? 'Le fichier dans|l’image évite ça' : 'Le fichier dans l’image évite ça', 24), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.consigne - 0.3}">`
        + IN(W / 2, tel ? 300 : 260, k.consigne - 0.2, K(0, 0, tel ? 2.4 : 2.8, env(1.2)), 'pop')
        + IN(W / 2, tel ? 480 : 400, k.mail - 0.5, note(tel ? 'Une consigne à Claude :|encore un mail à tous' : 'Une consigne à Claude : encore un mail à tous', RG, 26), 'stamp')
        + '</g>',
    };
  };

  /* 18. À retenir : le nouveau du lundi, puis la règle gravée. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.4}">`
        + G(tel ? 380 : 790, sol, porte(tel ? 110 : 140, tel ? 220 : 260))
        + qui(tel ? 100 : 190, sol, tel ? 200 : 260, 0.15, 'employe', 'Le nouveau')
        + IN(tel ? 240 : 480, tel ? 106 : 106, k.lundi - 0.2, note('Un lundi', VI, 30), 'drop', { z: k.demande - 0.3 })
        + IN(tel ? 120 : 220, tel ? 240 : 150, k.mail - 0.2, K(0, 0, 1.2, env(1)) + G(0, 52, note('aucun mail lu', PALE, 20)), 'pop', { z: k.demande - 0.3 })
        + IN(tel ? 270 : 500, tel ? 490 : 400, k.demande - 0.3, poste(T(0, -4, 'ouvre les|mots de passe', { s: 19, f: CY }), 190, 110), 'rise')
        + IN(tel ? 240 : 500, tel ? 280 : 190, k.refuse - 0.15, acier(260, 100, { c: RG, e: 6 }) + T(0, 16, 'Refusé', { s: 46, f: '#ffd4da', w: 900 }), 'stamp')
        + IN(tel ? 100 : 190, tel ? 398 : 184, k.sourit, note('il sourit', OR, 24), 'pop')
        + IN(tel ? 286 : 500, tel ? 566 : 440, k.couleur - 0.4, G(0, 40, note('la couleur du terminal', CY, 19)) + many(5, (i) => `<g data-id="pot${i}">${C((i - 2) * 46, 0, 17, [CY, VE, OR, RG, VI][i], ct(3))}</g>`), 'pop')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.retiens - 0.4}">`
        + IN(W / 2, tel ? 106 : 106, k.retiens - 0.2, laiton('La règle', 34), 'stamp')
        + IN(W / 2, tel ? 290 : 270, k.pose - 0.3, R(tel ? -226 : -350, -130, tel ? 452 : 700, 260, '#8c5b62', `rx="8" ${ct(4)}`) + L(many(5, (i) => `M${tel ? -226 : -350} ${-87 + i * 43}h${tel ? 452 : 700}`), '#3d2430', 3) + R(tel ? -200 : -310, -100, tel ? 400 : 620, 200, U('or'), `rx="12" ${ct(4)}`), 'rise')
        + IN(W / 2, tel ? 244 : 228, k.pose - 0.1, T(0, 0, tel ? 'Pose la règle|là où elle|ne peut pas être changée' : 'Pose la règle là où|elle ne peut pas être changée', { s: tel ? 29 : 36, f: '#2a1803', w: 900, max: tel ? 370 : 570 }), 'fade')
        + many(5, (i) => IN(tel ? 60 + i * 90 : 150 + i * 165, sol, k.machine - 0.2 + i * 0.14, i === 2 || i === 4 ? baie(tel ? 0.72 : 0.9) : poste(K(0, 0, 0.6, cadenas(false)), tel ? 80 : 120, tel ? 66 : 90), 'rise'))
        + IN(W / 2, tel ? 370 : 338, k.sans - 0.2, T(0, 0, tel ? 'y compris sans personne devant' : 'sur chaque machine, y compris sans personne devant', { s: tel ? 22 : 23, f: '#5a3a0a', max: tel ? 380 : 580 }), 'fade')
        + IN(tel ? 240 : 790, tel ? 510 : 106, k.verifier - 0.2, note('✓ Et va vérifier', VE, 30), 'stamp')
        + '</g>',
      tick(t, $) { for (let i = 0; i < 5; i++) { const p = $('pot' + i); if (p) { const s = Math.floor(Math.max(0, t - k.couleur) * 3) % 5 === i; p.setAttribute('transform', `translate(0 ${s ? -14 : 0})`); } } },
    };
  };

  /* 19. Trois portes pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, court = ['Claude Code, les règles testables', 'Emballer et distribuer|des workflows Claude Code', 'Conformité : de l’obligation|au contrôle d’architecture'];
    const carteP = (x, i) => { const c = [CY, OR, RG][i], w = tel ? 440 : 280, h = tel ? 150 : 340; return `<a href="#/m/${x.vers}">${acier(w, h, { c, e: 5, nu: true })}${G(tel ? -160 : 0, tel ? 56 : -10, porte(tel ? 62 : 90, tel ? 104 : 140, [U('bois'), '#3a6a8c', '#8c3a5a'][i]))}${T(tel ? 44 : 0, tel ? -34 : 44, x.quoi, { s: tel ? 20 : 20, f: c, max: tel ? 320 : 256 })}${T(tel ? 44 : 0, tel ? 8 : 96, tel ? court[i] : court[i].includes('|') ? court[i] : 'Claude Code,|les règles testables', { s: tel ? 22 : 20, f: TXT, max: tel ? 310 : 256 })}</a>`; };
    return {
      html: IN(W / 2, tel ? 106 : 100, 0.1, laiton('Pour aller plus loin', 30), 'pop')
        + items.map((x, i) => IN(tel ? 240 : 180 + i * 300, tel ? 232 + i * 166 : 318, x.a - 0.2, carteP(x, i), 'rise')).join(''),
    };
  };

  /* D'un plan à l'autre, on monte d'un étage en ascenseur : tout défile vers le bas, une poutre sépare les étages. */
  function passage({ p, H, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(0 ${n(e * H)})`); cur.setAttribute('transform', `translate(0 ${n((e - 1) * H)})`);
  }

  FM.films['config-entreprise'] = { defs, fond, plans, passage, dur: 0.8 };
})();
