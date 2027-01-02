/* « Réponse à incident », film « la nuit de la fuite » : l'acier riveté, le gros bouton STOP, le gyrophare, les bandes jaunes et noires de la page.
   L'idée qui revient : l'incident est une eau qui monte dans un local technique ; on ferme d'abord la vanne rouge, on épongera et on cherchera le joint ensuite. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, neon, chip, bulle, ok, ko, esc } = FM;
  const U = (id) => `url(#ic-${id})`;
  const RG = '#ff3b55', JA = '#ffc83d', CY = '#5fd8ff', VE = '#5cf0b8', CR = '#fff3dc', BL = '#8fa0d8';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ic-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="ic-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('nuit', ['#080a26', '#1a1650', '#40183f', '#0e0a1e']) + lg('acier', ['#39465f', '#93a2bd', '#4a5874', '#1a2236'], 1, 0) + lg('plaque', ['#39466a', '#222b48']) + lg('ecran', ['#15204a', '#0a0c24'])
    + lg('eau', ['#3fd0ee', '#1f6bb8', '#101c58']) + lg('jaune', ['#ffd84a', '#e59a14']) + lg('vert', ['#7af0c0', '#138a6a']) + lg('rouge', ['#ff6a72', '#b80f30']) + lg('bois', ['#c98a4e', '#7a4426']) + lg('frigo', ['#b8c6dd', '#f4f8ff', '#8c9abb'], 1, 0)
    + `<radialGradient id="ic-bt" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".45" stop-color="#e81f3c"/><stop offset="1" stop-color="#6a0418"/></radialGradient>`
    + `<pattern id="ic-ru" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="32" height="32" fill="#ffc83d"/><rect width="16" height="32" fill="#160a22"/></pattern>`
    + halo('h-r', '#ff2f4f', 0.6) + halo('h-c', CY, 0.4) + halo('h-j', JA, 0.5) + halo('h-v', VE, 0.45);

  /* ---------- Le local et ses pièces ---------- */
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));
  const vis = (x, y) => C(x, y, 5, U('acier'), ct(2)) + L(`M${x - 2} ${y + 2}l4-4`, O, 1.6);
  /* Une plaque d'acier rivetée, centrée. « bord » : la couleur du liseré. */
  const boite = (w, h, o = {}) => R(-w / 2 + 7, -h / 2 + 9, w, h, '#050314', 'rx="16" opacity=".5"') + R(-w / 2, -h / 2, w, h, U('acier'), `rx="16" ${ct(5)}`) + R(-w / 2 + 11, -h / 2 + 11, w - 22, h - 22, o.f || U('ecran'), `rx="9" stroke="${o.bord || O}" stroke-width="3"`)
    + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (w / 2 - 10), b * (h / 2 - 10))).join('');
  /* Une bande jaune et noire. */
  const bande = (x, y, w, h = 14) => R(x, y, w, h, U('ru'), ct(3));
  /* Le fond : la nuit rouge et bleue, la ville, le mur riveté et le sol à partir de « sol ». */
  function local(W, H, sol, o = {}) {
    const h = des(o.graine || 23);
    const ville = many(Math.ceil(W / 74) + 1, (i) => { const hh = 70 + h() * 120; return R(i * 74 - 20, sol - hh - 30, 58, hh + 30, '#241a4e', 'rx="4" opacity=".55"') + many(5, (j) => (h() > 0.55 ? R(i * 74 - 10 + (j % 2) * 24, sol - hh - 14 + j * 22, 9, 11, h() > 0.5 ? '#ffb46a' : '#6f8fd8', 'opacity=".5"') : '')); });
    const etoiles = many(46, () => C(h() * W, 40 + h() * (sol - 190), 0.8 + h() * 1.4, '#fff', `opacity="${(0.25 + h() * 0.5).toFixed(2)}"`));
    return R(-10, -10, W + 20, H + 20, U('nuit')) + etoiles + lueur(W * 0.04, sol - 90, 260, 230, o.a || 'r') + lueur(W * 0.97, 120, 260, 220, o.b || 'c') + ville
      + R(-10, sol - 30, W + 20, 30, U('plaque'), ct(3)) + many(Math.ceil(W / 60), (i) => vis(i * 60 + 24, sol - 15))
      + R(-10, sol, W + 20, H - sol + 10, '#17132f') + L(`M0 ${sol}H${W}`, '#6a6ab0', 5) + many(Math.ceil(W / 84) + 1, (i) => L(`M${i * 84} ${sol + 4}L${W / 2 + (i * 84 - W / 2) * 1.6} ${H + 10}`, '#2c2660', 2));
  }
  /* Le gyrophare, son faisceau qui balaie. */
  const gyro = (x, y, s = 1) => K(x, y, s, lueur(0, -10, 74, 66, 'r') + `<g transform="translate(0 -14)">${AMB('sway', 70, 2.6, F('M0 0L-96 -30V30ZM0 0L96 30V-30Z', '#ff5c72', 'opacity=".16"'))}</g>` + F('M-20 0V-14a20 21 0 0 1 40 0V0Z', U('bt'), ct(3.5)) + AMB('flick', 0.6, 0.7, L('M-9-8v-7q2-9 10-12', '#ffd6d6', 5)) + R(-27, 0, 54, 13, U('acier'), `rx="4" ${ct(3)}`));
  /* Le gros bouton d'arrêt sur son cercle rayé. « id » : la calotte que l'on enfonce. */
  const stop = (r, id) => C(0, 6, r + 4, '#050314', 'opacity=".5"') + C(0, 0, r, U('ru'), ct(5)) + C(0, 0, r * 0.8, U('jaune'), ct(3)) + C(2, r * 0.1, r * 0.62, '#3a1808', 'opacity=".5"') + `<g${id ? ` data-id="${id}"` : ''}>` + C(0, 2, r * 0.62, '#8a0a20', ct(4)) + C(0, -r * 0.06, r * 0.57, U('bt'), ct(3)) + EL(-r * 0.2, -r * 0.32, r * 0.2, r * 0.11, '#fff', `opacity=".55" transform="rotate(-32 ${-r * 0.2} ${-r * 0.32})"`) + T(0, r * 0.1, 'STOP', { s: r * 0.34, f: '#fff3f3', w: 900 }) + '</g>';
  /* Une vanne à volant, centrée. « id » : le volant qui tourne. */
  const vanne = (r, c = '#e81f3c', id) => `<g${id ? ` data-id="${id}"` : ''}>` + C(0, 0, r, 'none', `stroke="${O}" stroke-width="${r * 0.36}"`) + C(0, 0, r, 'none', `stroke="${c}" stroke-width="${r * 0.23}"`) + [0, 60, 120].map((a) => { const x = Math.cos(a * Math.PI / 180) * r, y = Math.sin(a * Math.PI / 180) * r; return L(`M${n(-x)} ${n(-y)}L${n(x)} ${n(y)}`, O, r * 0.24) + L(`M${n(-x)} ${n(-y)}L${n(x)} ${n(y)}`, c, r * 0.13); }).join('') + C(0, 0, r * 0.22, U('acier'), ct(3)) + '</g>';
  /* Un tuyau d'acier le long d'un chemin. */
  const tuyau = (d, e = 26) => L(d, O, e + 7) + L(d, '#6a78a4', e) + L(d, '#aab8e0', e * 0.5) + L(d, '#eef2ff', e * 0.12, 'opacity=".8"');
  /* L'eau : la surface en (0,0), jusqu'en bas. La tick la monte ou la descend. */
  const eau = (W, H, op = 0.9) => { const vague = (dy, c, o, vit, ph) => { let d = `M-160 ${dy}`; for (let x = -160; x < W + 160; x += 80) d += 'q20 -11 40 0t40 0'; return AMB('drift', vit, 80, F(`${d}V${H + 60}H-160Z`, c, `opacity="${o}"`), ph); }; return `<g opacity="${op}">${vague(-5, '#2a9fd0', 0.75, 24, 0)}${vague(6, U('eau'), 0.95, -18, 0.4)}</g>` + many(7, (i) => AMB('bob', 5, 2 + i % 3, C((i * 137 + 40) % W, 26 + (i * 53) % 90, 3 + i % 3, '#d8f8ff', 'opacity=".5"'), i * 0.2)); };
  const goutte = (r, c = CY) => F(`M0 ${-r * 1.7}C${r * 0.5} ${-r * 0.8} ${r} ${-r * 0.35} ${r} ${r * 0.1}A${r} ${r} 0 0 1 ${-r} ${r * 0.1}C${-r} ${-r * 0.35} ${-r * 0.5} ${-r * 0.8} 0 ${-r * 1.7}Z`, c, ct(3)) + EL(-r * 0.4, -r * 0.1, r * 0.18, r * 0.36, '#fff', 'opacity=".7"');
  /* Un écran de contrôle, centré. */
  const ecran = (w, h, c = BL) => boite(w, h, { bord: c });
  /* Une enseigne : le mot officiel en grand, son sens dessous, la bande rayée au-dessus. */
  const terme = (mot, sous, c, l) => { const lignes = String(sous).split('|'), h = 78 + lignes.length * 25; return boite(l, h, { bord: c, f: '#0e0a24' }) + bande(-l / 2 + 22, -h / 2 - 7, l - 44, 15) + neon(0, -h / 2 + 52, mot, 40, c, { max: l - 40 }) + T(0, -h / 2 + 84, sous, { s: 20, w: 600, f: '#e6e0ff', max: l - 36 }); };
  /* Une feuille de papier, centrée. */
  const feuille = (w, h, o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#050314', 'rx="8" opacity=".45"') + R(-w / 2, -h / 2, w, h, o.f || CR, `rx="8" ${ct(3.5)}`);
  const texte = (x, y, txt, s = 22, o = {}) => T(x, y, txt, { s, f: '#241040', w: 750, ...o });
  /* La raclette : la demi-meule qui coule. */
  const raclette = () => EL(0, 24, 58, 9, '#050314', 'opacity=".45"') + F('M-52 20V-6L44-36L56 0V20Z', '#ffb52e', ct(4)) + F('M-52-6L44-36L56 0L-40 6Z', '#ffe27a', ct(3.5)) + F('M-40 6q2 22 10 22t8-20l10-1q0 14 7 14t7-15z', '#ffe27a', ct(2.5)) + C(-20, 13, 5, '#e08a10') + C(14, 12, 7, '#e08a10') + C(36, 9, 4, '#e08a10');
  /* Une enveloppe. */
  const lettre = (s = 1) => K(0, 0, s, R(-24, -16, 48, 32, CR, `rx="3" ${ct(3)}`) + L('M-22-13L0 4L22-13', '#b81e46', 3));
  /* Une petite silhouette. */
  const gens = (x, y, c, r = 4) => C(x, y - r * 1.9, r * 0.85, c) + F(`M${x - r} ${y + r}v-${r}a${r} ${r} 0 0 1 ${r * 2} 0v${r}z`, c);
  const loupe = () => C(0, 0, 30, '#bfeaff', `fill-opacity=".3" stroke="${O}" stroke-width="13"`) + C(0, 0, 30, 'none', `stroke="${JA}" stroke-width="7"`) + L('M22 22l30 30', O, 17) + L('M22 22l30 30', '#c98a4e', 9);
  const cadenas = (s = 1, c = JA) => K(0, 0, s, L('M-15-4v-11a15 15 0 0 1 30 0v11', '#e9e4ff', 9) + R(-25, -6, 50, 38, c, `rx="8" ${ct(4)}`) + C(0, 9, 6, O) + L('M0 11v10', O, 5));
  /* Un grand voyant : allumé (couleur) avec sa lueur. */
  const voyant = (c, r = 14) => C(0, 0, r + 5, U('acier'), ct(3)) + C(0, 0, r, c, ct(2.5)) + EL(-r * 0.3, -r * 0.35, r * 0.34, r * 0.2, '#fff', 'opacity=".7"');
  const alpha = ($, nom, v) => { const e = $(nom); if (e) e.style.opacity = v; };
  const pose = ($, nom, v) => { const e = $(nom); if (e) e.setAttribute('transform', v); };
  const ecrit = ($, nom, v) => { const e = $(nom); if (e && e.textContent !== v) e.textContent = v; };
  const num = (id, h) => h.replace('<text', `<text data-id="${id}"`);
  const fondu = (a, z, corps, d = 0.45) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;

  const plans = {};

  /* 1. La phrase d'Albert, et la machine à promesses qui se met à couler. */
  plans['Trop généreux'] = ({ k, W, H, tel }) => {
    const cx = W / 2, cy = tel ? 270 : 262, w = tel ? 420 : 440, sol = tel ? 600 : 470;
    const lampe = (i, txt, a) => { const x = tel ? 88 + i * 152 : 330 + i * 150, y = tel ? 438 : 432; return IN(x, y, a, boite(tel ? 140 : 138, 84, { bord: VE }) + G(0, -14, voyant(VE, 11)) + T(0, 27, txt, { s: 19, f: VE, max: 120 }), 'rise', { z: k.mal }); };
    return {
      html: local(W, H, sol)
        + tuyau(tel ? `M-20 128H70V${cy - 50}` : `M-20 150H130V${cy}H260`, 24) + tuyau(tel ? `M500 128H410V${cy - 50}` : `M980 150H830V${cy}H700`, 24)
        + gyro(tel ? 420 : 880, tel ? 126 : 148, 0.8)
        + IN(cx, tel ? 100 : 100, 0, boite(176, 66, { bord: JA }) + num('heure', T(0, 12, '14 h 00', { s: 34, f: JA, w: 900 })), 'drop')
        + IN(cx, cy, 0.1, ecran(w, 200) + `<g data-fx="fade" data-a="0" data-z="${k.mal}">` + fondu(0, k.huit - 0.3, num('titre', T(0, -62, 'Consignes', { s: 22, f: CY })) + fondu(k.phrase, null, feuille(w - 60, 104) + texte(0, -8, '« Sois plus généreux avec|les clients mécontents. »', 22, { max: w - 84 })))
          + fondu(k.huit - 0.3, null, num('compte', T(0, -6, '0', { s: 76, f: '#ff9db0', w: 900 })) + T(0, 34, 'abonnements à vie', { s: 24 }) + T(0, 68, 'déjà confirmés', { s: 22, f: JA })) + '</g>')
        + fondu(k.raclette, k.huit - 0.3, IN(cx, tel ? 402 : 430, k.raclette, K(0, 0, tel ? 1.1 : 1.25, raclette()), 'drop') + IN(cx, tel ? 446 : 494, k.raclette + 0.5, chip('Illimitée, à vie, livrée', JA, tel ? 20 : 22), 'pop'))
        + many(9, (i) => `<g data-id="l${i}" opacity="0">${lettre(0.9)}</g>`)
        + lampe(0, '0 erreur', k.aucune) + lampe(1, 'Rapide', k.rapide) + lampe(2, 'Tout vert', k.vert)
        + IN(tel ? 104 : 122, tel ? 704 : 522, 0, perso('albert', tel ? 180 : 220), 'rise')
        + IN(tel ? 386 : 842, tel ? 704 : 522, k.idee - 0.5, perso('robot', tel ? 180 : 220), 'rise')
        + IN(tel ? 82 : 98, tel ? 526 : 298, k.albert, bulle('Plus généreux !|Ça peut pas|faire de mal.', JA, 'g', tel ? 19 : 20), 'pop', { z: k.demi })
        + IN(tel ? 400 : 866, tel ? 532 : 300, k.raclette - 0.1, bulle('C’est cadeau !', RG, 'd', tel ? 22 : 24), 'pop', { z: k.promise })
        + fondu(k.mal, null, R(0, 0, W, H, '#0a0518', 'opacity=".82"'))
        + IN(cx, tel ? 240 : 190, k.mal, gyro(0, 0, 1.6), 'pop')
        + IN(cx, tel ? 360 : 298, k.mal, neon(0, 0, 'Ça se passe mal.', tel ? 40 : 50, '#ff5c72', { max: W - 40 }), 'stamp')
        + IN(cx, tel ? 448 : 386, k.quoi, boite(tel ? 420 : 560, tel ? 124 : 96, { bord: JA }) + T(0, tel ? -8 : 11, tel ? 'On fait quoi|en premier ?' : 'On fait quoi en premier ?', { s: 34, f: JA }), 'pop'),
      tick(t, $) {
        ecrit($, 'heure', t >= k.demi ? '14 h 30' : '14 h 00');
        const q = pr(t, k.huit - 0.2, 1.3), plus = t > k.continue ? Math.floor((t - k.continue) * 6) : 0;
        ecrit($, 'compte', String(Math.round(847 * q) + plus));
        for (let i = 0; i < 9; i++) { const dt = t - k.promise - i * 0.35, p = dt > 0 && t < k.mal ? (dt % 3.15) / 2 : -1, g = i % 2 ? 1 : -1;
          alpha($, 'l' + i, p >= 0 && p < 1 ? 1 : 0); if (p >= 0 && p < 1) pose($, 'l' + i, `translate(${n(cx + g * (w / 2 - 20 + p * (tel ? 20 : 120)))} ${n(cy + 40 + p * p * (tel ? 300 : 210) - p * 60)}) rotate(${n(g * p * 260)})`); }
      },
    };
  };

  /* 2. La cuisine : le tuyau casse, l'eau monte, on ferme la vanne avant de chercher. */
  plans['Ferme l\'eau'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 470, y = tel ? 250 : 210, xj = tel ? 300 : 590, xv = tel ? 100 : 230;
    const carreaux = many(Math.ceil(W / 64) + 1, (i) => many(Math.ceil((sol - 60) / 64), (j) => R(i * 64 - 10, 60 + j * 64, 62, 62, (i + j) % 2 ? '#2b2c5e' : '#252552', 'rx="5"')));
    const meuble = R(-120, -110, 240, 110, U('bois'), `rx="6" ${ct(4)}`) + R(-134, -130, 268, 24, '#dfe6f7', `rx="5" ${ct(4)}`) + R(-104, -94, 96, 80, 'none', `rx="5" ${ct(3)}`) + R(8, -94, 96, 80, 'none', `rx="5" ${ct(3)}`) + C(-20, -54, 5, JA) + C(20, -54, 5, JA) + L('M-40-130v-24q0-16 18-16h10', '#aab8e0', 10);
    const jet = many(5, (i) => { const a = -150 + i * 30, x = Math.cos(a * Math.PI / 180) * 96, yy = Math.sin(a * Math.PI / 180) * 60; return `<path d="M0 0Q${n(x * 0.7)} ${n(yy * 1.6)} ${n(x * 1.3)} ${n(yy + 110)}" fill="none" stroke="#9fe8ff" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 17" data-amb="dash" data-m="80" data-p="1" data-ph="0"/>`; });
    const joint = R(-22, -20, 44, 40, '#c98a4e', `rx="7" ${ct(3.5)}`) + L('M-6-20l10 12-8 10 10 18', O, 4);
    const moitie = (titre, c, x, yy, w, h, corps, a) => IN(x, yy, a, boite(w, h, { bord: c }) + T(0, -h / 2 + 40, titre, { s: 22, f: c, max: w - 36 }) + corps, 'rise');
    const site = K(0, 0, 1, R(-100, -46, 200, 100, '#3a0a1e', `rx="8" ${ct(3)}`) + R(-100, -46, 200, 22, RG, ct(3)) + T(0, 28, 'ERREUR', { s: 34, f: '#ff9db0', w: 900 }));
    const donne = K(-44, 14, 1, perso('client', tel ? 120 : 130)) + G(48, 18, K(0, 0, 0.9, raclette())) + IN(46, -28, k.agreable, neon(0, 0, '♥', 44, '#ff8ab8'), 'pop');
    const vue2 = local(W, H, sol, { graine: 5, a: 'c', b: 'r' })
      + moitie('Un site en panne', RG, tel ? 240 : 250, tel ? 240 : 272, tel ? 420 : 390, tel ? 230 : 300, G(0, tel ? 14 : 10, site) + G(tel ? 150 : 130, tel ? -20 : -60, gyro(0, 0, 0.6)) + T(0, tel ? 100 : 124, 'ça se voit', { s: 24, f: '#fff' }), k.site)
      + moitie('Un agent qui donne trop', JA, tel ? 240 : 710, tel ? 490 : 272, tel ? 420 : 390, tel ? 240 : 300, G(0, tel ? 12 : 16, donne) + T(0, tel ? 106 : 128, 'tout le monde est ravi', { s: 24, f: '#fff' }), k.donne)
      + IN(W / 2, tel ? 104 : 88, k.silencieuse, chip('La fuite est silencieuse', CY, tel ? 24 : 28), 'stamp')
      + G(0, tel ? 690 : 520, `<g data-id="sournoise">${eau(W, H)}</g>`)
      + many(5, (i) => `<g data-id="g${i}" opacity="0">${goutte(9)}</g>`);
    return {
      html: local(W, H, sol) + carreaux + R(-10, sol, W + 20, H - sol + 10, '#1a1436') + L(`M0 ${sol}H${W}`, '#6a6ab0', 5)
        + G(tel ? 340 : 760, sol, meuble)
        + tuyau(`M-20 ${y}H${W + 20}`, 30) + tuyau(`M${xj + 60} ${y}V${sol - 140}`, 16)
        + G(xj, y, joint) + fondu(0.6, k.cours + 0.7, G(xj, y, jet))
        + IN(xv, y, 0, L('M0 0V-2', O, 1) + vanne(46, '#e81f3c', 'volant'), 'pop')
        + IN(tel ? 110 : 410, tel ? 702 : 522, k.fais - 0.6, `<g data-id="cour">${perso('employe', tel ? 170 : 210)}</g>`, 'rise', { z: k.mitiger })
        + G(0, sol + 60, `<g data-id="flot">${eau(W, H, 0.82)}</g>`)
        + IN(xj + (tel ? 20 : 40), y + (tel ? 74 : 72), k.joint, loupe() + G(0, 72, chip(tel ? 'Quel joint ?' : 'Quel joint ?', BL, 20)), 'pop', { z: k.apres })
        + IN(xj + (tel ? 20 : 40), y + (tel ? 74 : 72), k.apres, loupe() + G(0, 72, chip('Le joint : après', CY, 22)), 'stamp', { z: k.mitiger })
        + IN(xv, y - 78, k.cours + 0.5, chip('Fermer l’eau', RG, 24), 'stamp', { z: k.mitiger })
        + IN(W / 2, tel ? 440 : 352, k.mitiger, terme('Mitiger', tel ? 'arrêter les dégâts,|avant de comprendre' : 'arrêter les dégâts, avant de comprendre', JA, tel ? 420 : 520), 'stamp', { z: k.agent })
        + IN(tel ? 360 : 830, tel ? 590 : 366, k.avant, chip('D’abord !', RG, 26), 'pop', { z: k.agent - 0.3 })
        + fondu(k.agent + 0.1, null, vue2, 0.5),
      tick(t, $) {
        const monte = pr(t, k.tuyau + 0.4, k.cours - k.tuyau + 0.6, E.lin);
        pose($, 'flot', `translate(0 ${n(-monte * (tel ? 150 : 130) + pr(t, k.mitiger, 2) * 20)})`);
        pose($, 'volant', `rotate(${n(pr(t, k.cours, 1.1, E.io) * 540)})`);
        pose($, 'cour', `translate(${n(-pr(t, k.cours - 0.2, 0.7, E.io) * (tel ? 20 : 120))} 0)`);
        pose($, 'sournoise', `translate(0 ${n(-pr(t, k.donne, 6, E.lin) * (tel ? 30 : 46))})`);
        for (let i = 0; i < 5; i++) { const p = t > k.donne ? ((t - k.donne) * 0.8 + i * 0.2) % 1 : -1; alpha($, 'g' + i, p >= 0 ? 1 : 0); pose($, 'g' + i, `translate(${n(tel ? 60 + i * 90 : 560 + i * 74)} ${n((tel ? 614 : 428) + p * p * (tel ? 70 : 80))})`); }
      },
    };
  };

  /* 3. Le compteur d'eau des abonnements, les trois guetteurs, les compteurs, les clients. */
  plans['Qui a donné l\'alerte ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const cadran = (r) => C(6, 8, r + 16, '#050314', 'opacity=".5"') + C(0, 0, r + 16, U('acier'), ct(5)) + C(0, 0, r, CR, ct(3)) + many(11, (i) => { const a = (150 + i * 24) * Math.PI / 180; return L(`M${n(Math.cos(a) * r * 0.8)} ${n(Math.sin(a) * r * 0.8)}L${n(Math.cos(a) * r * 0.93)} ${n(Math.sin(a) * r * 0.93)}`, i > 6 ? '#e81f3c' : '#241040', i % 5 ? 3 : 5); }) + L(`M${n(Math.cos(0) * r * 0.86)} ${n(Math.sin(0.0001) * r * 0.86)}A${r * 0.86} ${r * 0.86} 0 0 1 ${n(Math.cos(30 * Math.PI / 180) * r * 0.86)} ${n(Math.sin(30 * Math.PI / 180) * r * 0.86)}`, '#e81f3c', 9) + texte(0, r * 0.5, 'abonnements|par heure', 19, { max: r * 1.3 }) + `<g data-id="aig">${F(`M-7 0L0 ${-r * 0.74}L7 0Z`, '#e81f3c', ct(2.5))}</g>` + C(0, 0, 13, U('acier'), ct(3));
    const guet = (i, titre, a, c) => { const x = tel ? cx : 180 + i * 300, y = tel ? 190 + i * 158 : 268, w = tel ? 420 : 270, h = tel ? 138 : 270; return IN(x, y, a, boite(w, h, { bord: c }) + G(tel ? -140 : 0, tel ? 4 : -30, `<g data-id="oeil${i}">${EL(0, 0, 58, 36, CR, ct(4))}${C(0, 0, 24, c, ct(3))}${C(0, 0, 11, O)}${C(8, -8, 6, '#fff')}</g>` + `<g data-id="clos${i}">${EL(0, 0, 58, 36, '#2a3050', ct(4))}${L('M-40 2q40 26 80 0', BL, 5)}</g>`) + T(tel ? 62 : 0, tel ? 10 : 78, titre, { s: 24, max: tel ? 250 : w - 34 }), 'rise'); };
    const comp = (i, nom, a) => { const x = tel ? cx : 180 + i * 300, y = tel ? 200 + i * 150 : 250, w = tel ? 400 : 260; return IN(x, y, a, boite(w, tel ? 128 : 180, { bord: i === 2 ? RG : CY }) + T(0, tel ? -22 : -44, nom, { s: 22, f: '#e6e0ff', max: w - 36 }) + num('c' + i, T(0, tel ? 34 : 36, '0', { s: 54, f: i === 2 ? '#ff9db0' : '#fff', w: 900 })), 'drop'); };
    const test = (i) => G(0, i * 44 - 40, R(-92, -17, 184, 34, '#0e2a2a', `rx="7" stroke="${VE}" stroke-width="2"`) + T(-20, 7, 'test ' + (i + 1), { s: 19, f: VE }) + G(62, 0, ok(11)));
    return {
      html: local(W, H, sol, { a: 'j' })
        + fondu(0, k.oublie - 0.3, tuyau(`M-20 ${tel ? 300 : 280}H${W + 20}`, 34)
          + IN(tel ? cx : 470, tel ? 300 : 282, 0, cadran(tel ? 128 : 138), 'pop')
          + IN(tel ? 400 : 780, tel ? 480 : 380, 0.2, perso('albert', tel ? 180 : 230) , 'rise')
          + IN(tel ? 400 : 700, tel ? 142 : 120, k.sonne, `<g data-id="cloche">${F('M0-34c-24 0-28 22-28 40l-10 18h76l-10-18c0-18-4-40-28-40z', U('jaune'), ct(4))}${C(0, 34, 10, JA, ct(3))}</g>`, 'pop')
          + IN(tel ? 190 : 180, tel ? 150 : 150, k.quatre, chip('× 4', RG, 46), 'stamp')
          + IN(tel ? 170 : 184, tel ? 516 : 320, k.quatre + 0.6, boite(tel ? 270 : 250, 124, { bord: JA }) + T(0, -24, 'avec abonnement', { s: 19, f: BL }) + T(0, 8, 'normal : 2 sur 100', { s: 22 }) + T(0, 40, '14 h 21 : 9 sur 100', { s: 22, f: '#ff9db0' }), 'rise')
          + IN(cx, tel ? 680 : 512, k.compteur, chip('Un compteur tout bête', JA, 24), 'rise'))
        + fondu(k.oublie - 0.3, k.compte - 0.3,
          IN(cx, tel ? 88 : 90, k.oublie, chip('L’alarme qu’on oublie', JA, tel ? 24 : 28), 'stamp')
          + guet(0, 'Les pannes', k.pannes - 0.2, VE) + guet(1, 'Ce que Claude dit', k.dit - 0.3, JA) + guet(2, 'Ce qu’il fait', k.fait - 0.2, RG)
          + IN(cx, tel ? 680 : 452, k.fait + 0.5, chip(tel ? 'Surveille ce qu’il fait,|pas seulement ce qu’il dit' : 'Surveille ce qu’il fait, pas seulement ce qu’il dit', RG, 22), 'pop'))
        + fondu(k.compte - 0.3, k.ecoute - 0.3,
          IN(cx, tel ? 88 : 98, k.compte, chip('Compte ses actions', JA, tel ? 24 : 28), 'stamp')
          + comp(0, 'Remboursements', k.compte) + comp(1, 'Mails envoyés', k.mails) + comp(2, 'Abonnements', k.abos)
          + DRAW(tel ? 'M40 662L140 656L220 660L290 648L340 616L380 570L420 512' : 'M80 450L260 444L420 448L560 432L660 404L760 380L880 344', RG, 9, k.chiffre - 0.6, 1.4)
          + IN(tel ? 190 : 380, tel ? 616 : 398, k.chiffre, chip('Un chiffre s’envole', RG, 22), 'pop'))
        + fondu(k.ecoute - 0.3, null,
          IN(cx, tel ? 88 : 92, k.ecoute, chip('Écoute les gens', JA, tel ? 24 : 28), 'stamp')
          + IN(tel ? 82 : 130, tel ? 420 : 486, k.ecoute, perso('client', tel ? 170 : 200), 'gauche')
          + IN(tel ? 250 : 300, tel ? 432 : 500, k.ecoute + 0.4, perso('client', tel ? 150 : 180, { v: 1 }), 'gauche')
          + IN(tel ? 72 : 120, tel ? 244 : 276, k.moins - 0.6, bulle(tel ? 'C’est moins bien|qu’avant !' : 'C’est moins bien|qu’avant !', RG, 'g', tel ? 22 : 24), 'pop')
          + IN(tel ? 280 : 330, tel ? 176 : 178, k.moins + 0.5, bulle('Moins bien…', RG, 'g', 20), 'pop')
          + IN(tel ? 340 : 720, tel ? 566 : 300, k.ecoute + 0.2, ecran(tel ? 240 : 270, 180, VE) + many(3, test), 'rise')
          + IN(tel ? 130 : 520, tel ? 520 : 380, k.va, `<g data-id="lp">${loupe()}</g>` + G(0, 74, chip('Va voir', CY, 26)), 'pop')
          + IN(tel ? 240 : 720, tel ? 696 : 448, k.verts, chip(tel ? 'Même si les tests sont verts' : 'Même si tes tests sont verts', VE, 22), 'rise')),
      tick(t, $) {
        const p = pr(t, k.quatre - 0.2, 1.2, E.back);
        pose($, 'aig', `rotate(${n(lerp(-96, 72, p) + Math.sin(t * 9) * (1.5 + p * 3))})`);
        pose($, 'cloche', t > k.sonne ? `rotate(${n(Math.sin((t - k.sonne) * 20) * 14 * Math.max(0.2, 1 - (t - k.sonne) / 3))})` : '');
        const ouvert = [t >= k.pannes, t >= k.dit, t >= k.fait + 0.2];
        for (let i = 0; i < 3; i++) { alpha($, 'oeil' + i, ouvert[i] ? 1 : 0); alpha($, 'clos' + i, ouvert[i] ? 0 : 1); }
        ecrit($, 'c0', String(Math.floor(pr(t, k.compte, 4, E.lin) * 12)));
        ecrit($, 'c1', String(Math.floor(pr(t, k.mails, 3.5, E.lin) * 31)));
        ecrit($, 'c2', String(Math.floor(pr(t, k.abos, 3.5, E.in) * 847)));
        pose($, 'lp', `translate(${n(Math.sin(t * 1.6) * 26)} ${n(Math.cos(t * 1.6) * 10)})`);
      },
    };
  };

  /* 4. Le téléphone rouge, le pupitre aux cinq voyants, l'échelle de gravité. */
  plans['Cinq questions'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 490;
    const qs = [[k.q1, k.r1, 'Ça continue ?', 'Oui', RG], [k.q2, k.r2, 'On peut annuler ?', 'Non', RG], [k.q3, k.r3, 'Qui est touché ?', 'Les mécontents', JA], [k.q4, k.r4, 'Qu’est-ce qui a changé ?', 'Une phrase, 14 h', JA], [k.q5, k.r5, 'Chez nous ?', 'Oui', JA]];
    const rw = tel ? 444 : 650, rh = tel ? 74 : 62, rx = tel ? 240 : 610, ry = (i) => (tel ? 236 + i * 84 : 100 + i * 72);
    const rang = (q, i) => IN(rx, ry(i), q[0] - 0.15, boite(rw, rh + 12, { bord: q[4] }) + G(-rw / 2 + 40, 0, `<g data-id="v${i}">${voyant(q[4], 12)}</g>` + `<g data-id="e${i}">${voyant('#3a4060', 12)}</g>`) + (tel ? T(-rw / 2 + 70, -6, q[2], { s: 21, a: 'start', max: rw - 90 }) + fondu(q[1], null, T(-rw / 2 + 70, 24, q[3], { s: 23, a: 'start', f: q[4], w: 900 })) : T(-rw / 2 + 70, 8, q[2], { s: 24, a: 'start' }) + fondu(q[1], null, T(rw / 2 - 30, 9, q[3], { s: 25, a: 'end', f: q[4], w: 900 }))), 'droite');
    const tele = F('M-84 70C-84 20-60 0-50-6H50C60 0 84 20 84 70Z', U('rouge'), ct(5)) + C(0, 34, 30, CR, ct(4)) + many(8, (i) => C(Math.cos(i * 0.72 + 1) * 19, 34 + Math.sin(i * 0.72 + 1) * 19, 4, O)) + `<g data-id="combine">${F('M-96-16C-96-66 96-66 96-16L64-6C58-30 44-34 30-34H-30C-44-34-58-30-64-6Z', U('rouge'), ct(5))}${L('M-60-42q60-16 120 0', '#ffc4c4', 4)}</g>`;
    const sev = [['SEV3', '#6a8adc'], ['SEV2', '#e59a14'], ['SEV1', '#e81f3c']];
    return {
      html: local(W, H, sol)
        + IN(tel ? 100 : 140, tel ? 118 : 236, 0, K(0, 0, tel ? 0.72 : 1.1, tele), 'pop')
        + IN(tel ? 320 : 140, tel ? 134 : 374, k.cinq, boite(tel ? 240 : 220, 92, { bord: JA }) + T(0, -6, '5 minutes', { s: 27, f: JA, w: 900 }) + T(0, 28, '5 questions', { s: 24 }), 'stamp')
        + fondu(k.tel, k.q1, many(3, (i) => AMB('pulse', 0.08, 0.6, C(tel ? 100 : 140, tel ? 110 : 220, 96 + i * 30, 'none', `stroke="#ff5c72" stroke-width="4" opacity="${0.6 - i * 0.18}" stroke-dasharray="40 30"`), i * 0.3)))
        + qs.map((q, i) => fondu(0.2, q[0] + 0.3, R(rx - rw / 2, ry(i) - rh / 2 - 6, rw, rh + 12, '#0a0c24', `rx="16" stroke="${BL}" stroke-width="3" stroke-dasharray="12 10" opacity=".75"`) + T(rx, ry(i) + 10, '?', { s: 30, f: BL }))).join('') + qs.map(rang).join('')
        + fondu(k.deux, null, [0, 1].map((i) => R(rx - rw / 2 - 5, ry(i) - rh / 2 - 11, rw + 10, rh + 22, 'none', `rx="20" stroke="${RG}" stroke-width="7" data-amb="flick" data-m="0.6" data-p="1.2" data-ph="0"`)).join(''))
        + fondu(k.deux, null, sev.map(([s, c], i) => { const x = (tel ? 240 : 610) + (i - 1) * (tel ? 148 : 190), y = tel ? 692 : 492; return G(x, y, R(-(tel ? 68 : 88), -26, tel ? 136 : 176, 52, c, `rx="9" ${ct(4)} opacity=".9"`) + T(0, 10, s, { s: 28, w: 900 })); }).join('') + `<g data-id="fl">${F('M-16-22H16L0 0Z', CR, ct(3))}</g>`)
        + IN(tel ? 150 : 140, tel ? 640 : 452, k.grave, chip('Le plus grave', RG, 24), 'stamp'),
      tick(t, $) {
        qs.forEach((q, i) => { alpha($, 'v' + i, t >= q[1] ? 1 : 0); alpha($, 'e' + i, t >= q[1] ? 0 : 1); });
        const sonne = t < k.q1 ? 1 : 0;
        pose($, 'combine', `translate(0 ${n(-Math.abs(Math.sin(t * 16)) * 14 * sonne)}) rotate(${n(Math.sin(t * 31) * 8 * sonne)})`);
        const p = pr(t, k.deux + 0.3, 1.6, E.io);
        pose($, 'fl', `translate(${n(lerp(tel ? 92 : 420, tel ? 388 : 800, p))} ${n((tel ? 658 : 458) + Math.sin(t * 5) * 3)})`);
      },
    };
  };

  /* 5. Une goutte de 0,3 % ; multipliée, six cents personnes. */
  plans['Seulement 0,3 %'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const cols = tel ? 25 : 40, dx = tel ? 16.6 : 17, dy = tel ? 13.4 : 17, ox = cx - (cols - 1) * dx / 2, oy = tel ? 256 : 222, nr = Math.ceil(600 / cols);
    const foule = many(nr, (r) => `<g data-id="r${r}" opacity="0">${many(Math.min(cols, 600 - r * cols), (i) => gens(ox + i * dx, oy + r * dy, (r * 7 + i * 3) % 11 ? '#8fdcff' : '#ffd0d6', 3.6))}</g>`);
    const flacon = R(-34, -44, 68, 88, '#ffb067', `rx="10" ${ct(4)}`) + R(-38, -66, 76, 22, CR, `rx="5" ${ct(4)}`) + R(-34, -18, 68, 40, CR, ct(3)) + L('M0-8v20M-10 2h20', '#e81f3c', 7) + [[54, 30, -20], [66, 44, 40]].map(([x, y, a]) => `<rect x="${x - 15}" y="${y - 7}" width="30" height="14" rx="7" fill="#ff8da3" ${ct(3)} transform="rotate(${a} ${x} ${y})"/>`).join('');
    const carte = (titre, dit, c, a, x, y, ico) => IN(x, y, a, boite(tel ? 420 : 390, tel ? 190 : 220, { bord: c }) + G(tel ? -130 : 0, tel ? 0 : -30, ico) + T(tel ? 62 : 0, tel ? -6 : 60, titre, { s: 24, max: tel ? 250 : 350 }) + T(tel ? 62 : 0, tel ? 34 : 90, dit, { s: 22, f: c, max: tel ? 250 : 350 }), 'rise');
    const faute = feuille(120, 96) + texte(0, -12, 'Bonjoru', 24) + L('M-38-4q8 8 16 0t16 0 16 0 16 0 12 0', '#e81f3c', 3) + L('M-24 26q24 18 48 0', '#241040', 4) + C(-14, 16, 3.5, O) + C(14, 16, 3.5, O);
    return {
      html: local(W, H, sol, { a: 'c', b: 'r' })
        + fondu(0, k.mult - 0.2, IN(tel ? 138 : 260, tel ? 690 : 516, 0, perso('albert', tel ? 240 : 290), 'gauche')
          + IN(tel ? 330 : 640, tel ? 300 : 290, 0.2, AMB('bob', 8, 2.4, goutte(tel ? 66 : 80)), 'drop')
          + IN(tel ? 330 : 640, tel ? 420 : 420, k.albert + 0.3, neon(0, 0, '0,3 %', tel ? 58 : 72, CY), 'stamp')
          + IN(tel ? 330 : 640, tel ? 466 : 464, k.albert + 0.9, T(0, 0, 'des réponses', { s: 24, f: '#e6e0ff' }), 'rise')
          + IN(tel ? 100 : 236, tel ? 426 : 206, k.albert, bulle('Ça va, c’est|0,3 % !', JA, 'g', tel ? 22 : 26), 'pop'))
        + fondu(k.mult - 0.2, k.chacune - 0.3, IN(cx, tel ? 104 : 96, k.deux - 0.3, boite(tel ? 444 : 620, 78, { bord: CY }) + T(0, 9, tel ? '200 000 par jour × 0,3 %' : '200 000 conversations par jour × 0,3 %', { s: 26, max: tel ? 400 : 580 }), 'drop')
          + IN(cx, tel ? 188 : 172, k.mult, goutte(20) , 'pop', { z: k.six })
          + foule + IN(cx, tel ? 640 : 492, k.six, boite(tel ? 400 : 460, 84, { bord: RG }) + T(0, 13, '600 personnes', { s: 40, f: '#ff9db0', w: 900 }), 'stamp'))
        + fondu(k.chacune - 0.3, k.formule - 0.3, IN(cx, tel ? 100 : 100, k.chacune, chip(tel ? 'Qu’a-t-elle pu faire|avec la réponse ?' : 'Qu’est-ce que chacune a pu faire avec ?', JA, tel ? 22 : 26), 'stamp')
          + IN(cx, tel ? 420 : 390, k.chacune, perso('client', tel ? 200 : 230) + IN(tel ? 90 : 120, tel ? -180 : -118, k.chacune + 0.4, AMB('bob', 8, 1.8, neon(0, 0, '?', 80, JA)), 'pop'), 'rise', { z: k.faute - 0.3 })
          + carte('Une faute d’orthographe', 'elle sourit', VE, k.faute, tel ? cx : 260, tel ? 250 : 284, faute)
          + carte('Une dose de médicament', 'une seule est de trop', RG, k.dose, tel ? cx : 700, tel ? 460 : 284, flacon)
          + IN(tel ? 420 : 860, tel ? 372 : 170, k.trop, gyro(0, 0, 0.8), 'pop'))
        + fondu(k.formule - 0.3, null, [[k.formule, 'Le taux', CY, goutte(30)], [k.nombre, 'Le nombre', JA, many(9, (i) => gens(-32 + (i % 3) * 32, -18 + Math.floor(i / 3) * 30, JA, 9))], [k.gravite, 'La gravité', RG, F('M0-38L42 34H-42Z', U('jaune'), ct(5)) + R(-5, -14, 10, 26, O, 'rx="4"') + C(0, 23, 6, O)]].map(([a, txt, c, ico], i) => { const x = tel ? cx : 180 + i * 300, y = tel ? 190 + i * 178 : 276; return IN(x, y, a, boite(tel ? 340 : 230, tel ? 134 : 250, { bord: c }) + G(tel ? -96 : 0, tel ? 4 : -34, ico) + T(tel ? 44 : 0, tel ? 12 : 84, txt, { s: 30, f: c }), 'drop') + (i ? IN(tel ? cx : x - 150, tel ? y - 89 : y, a, neon(0, 15, '×', 52, '#fff'), 'pop') : ''); }).join('')),
      tick(t, $) {
        for (let r = 0; r < nr; r++) alpha($, 'r' + r, pr(t, k.deux + 0.2 + (r / nr) * Math.max(1.4, k.six - k.deux - 0.2), 0.3, E.lin));
      },
    };
  };

  /* 6. La maison en coupe : trois robinets d'arrêt. */
  plans['Le plus petit robinet'] = ({ k, W, H, tel }) => {
    const m = tel ? { x: 40, w: 400, toit: 100, mi: 344, bas: 500 } : { x: 90, w: 520, toit: 84, mi: 278, bas: 424 };
    const rue = tel ? 580 : 490, xm = m.x + m.w;
    const pE = [m.x + m.w * 0.76, m.toit + (tel ? 120 : 110)], pM = [m.x + 84, m.mi + (tel ? 56 : 52)], pR = [m.x + 84, rue];
    const piece = (y0, y1, c) => R(m.x, y0, m.w, y1 - y0, c, ct(5));
    const maison = F(`M${m.x - 22} ${m.toit + 14}L${m.x + m.w / 2} ${m.toit - (tel ? 46 : 22)}L${xm + 22} ${m.toit + 14}Z`, U('rouge'), ct(5)) + piece(m.toit + 14, m.mi, '#2d2c60') + piece(m.mi, m.bas, '#25264f') + R(m.x - 40, m.bas, m.w + 80, 12, U('plaque'), ct(3));
    const evier = G(pE[0] - (tel ? 96 : 120), m.mi, R(-56, -54, 112, 54, U('bois'), `rx="5" ${ct(3.5)}`) + R(-66, -68, 132, 16, '#dfe6f7', `rx="4" ${ct(3.5)}`) + L('M10-68v-16q0-12-14-12h-8', '#aab8e0', 8));
    const tub = tuyau(`M-20 ${rue}H${pR[0]}V${m.mi + 20}H${pE[0]}V${pE[1] - 40}`, 20) + tuyau(`M${pR[0]} ${rue}H${W + 20}`, 20);
    const val = (p, id, r) => G(p[0], p[1], vanne(r, '#e81f3c', id));
    const cercle = (p, a, z) => IN(p[0], p[1], a, AMB('pulse', 0.1, 1.2, C(0, 0, 46, 'none', `stroke="${JA}" stroke-width="6" stroke-dasharray="14 10"`)), 'pop', { z });
    /* Les trois gestes : à droite de la maison sur PC, sous la rue sur téléphone. */
    const geste = (i, lieu, action, a) => IN(tel ? 84 + i * 156 : 800, tel ? 652 : 160 + i * 116, a, boite(tel ? 148 : 250, tel ? 100 : 96, { bord: JA }) + T(0, -8, lieu, { s: 22, f: JA, max: tel ? 124 : 220 }) + T(0, 24, action, { s: 19, max: tel ? 126 : 220 }), 'rise', { z: k.corrige - 0.3 });
    return {
      html: local(W, H, tel ? 552 : 462, { graine: 9 }) + maison + evier + tub
        + val(pE, 'vE', 22) + val(pM, 'vM', 26) + val(pR, 'vR', 30)
        + cercle(pE, k.evier, k.ou - 0.3) + cercle(pM, k.etage, k.petit) + cercle(pR, k.rue, k.petit)
        + cercle(pM, k.lecture, k.privees - 0.2) + cercle(pR, k.ferme, k.corrige)
        + IN(xm - (tel ? 76 : 96), m.bas, k.outil - 1, `<g>${perso('robot', tel ? 132 : 130)}</g>`, 'rise')
        + geste(0, 'L’évier', 'un outil', k.evier) + geste(1, 'L’étage', 'lecture seule', k.etage) + geste(2, 'La rue', 'arrêt complet', k.rue)
        + IN(pE[0] - (tel ? 100 : 130), m.toit + (tel ? 50 : 46), k.coupe, chip('Abonnements : coupés', RG, 20), 'stamp', { z: k.ou - 0.3 })
        + IN(xm - (tel ? 118 : 150), m.mi + (tel ? 24 : 26), k.repond, chip('Je réponds aux autres', VE, 19), 'pop', { z: k.ou - 0.3 })
        + IN(m.x + m.w / 2, m.toit + (tel ? 50 : 46), k.ou, chip('On ne sait pas d’où ça vient ?', JA, tel ? 21 : 22), 'pop', { z: k.degrade })
        + IN(m.x + m.w / 2, m.toit + (tel ? 60 : 62), k.degrade, terme('Mode dégradé', 'il renseigne, il ne touche à rien', CY, tel ? 370 : 420), 'stamp', { z: k.privees - 0.2 })
        + fondu(k.arret, null, R(m.x, m.toit + 14, m.w, m.bas - m.toit - 14, '#04020c', 'opacity=".7"'))
        + IN(m.x + m.w / 2, m.toit + (tel ? 90 : 80), k.privees, chip('Des données privées s’échappent ?', RG, tel ? 20 : 22), 'stamp', { z: k.corrige })
        + IN(m.x + m.w / 2, m.mi - (tel ? 20 : 10), k.arret, neon(0, 0, 'Arrêt complet', tel ? 44 : 52, '#ff5c72'), 'stamp', { z: k.corrige })
        + fondu(k.corrige - 0.2, null, R(0, 0, W, H, '#0a0518', 'opacity=".86"')
          + IN(W / 2, tel ? 270 : 220, k.corrige, `<g data-id="phrase">${feuille(tel ? 340 : 400, 140)}${texte(0, -16, 'Nouvelle phrase,|écrite en vitesse', 28)}</g>`, 'drop')
          + IN(W / 2 + (tel ? 150 : 190), tel ? 200 : 152, k.corrige + 0.5, ko(34), 'stamp')
          + IN(W / 2, tel ? 400 : 330, k.corrige + 0.7, chip('Jamais testée', RG, 28), 'stamp')
          + G(0, tel ? 600 : 450, `<g data-id="crue">${eau(W, H)}</g>`)
          + IN(W / 2, tel ? 520 : 420, k.deuxieme, boite(tel ? 400 : 440, 82, { bord: RG }) + T(0, 11, 'Une deuxième fuite', { s: 32, f: '#ff9db0', w: 900 }), 'stamp')),
      tick(t, $) {
        pose($, 'vE', `rotate(${n(pr(t, k.coupe, 1, E.io) * 450)})`);
        pose($, 'vM', `rotate(${n(pr(t, k.lecture, 1, E.io) * 450)})`);
        pose($, 'vR', `rotate(${n(pr(t, k.ferme, 1, E.io) * 450)})`);
        pose($, 'crue', `translate(0 ${n(-pr(t, k.inondation - 0.4, 2, E.io) * (tel ? 250 : 180))})`);
        pose($, 'phrase', `rotate(${n(Math.sin(t * 2) * 2.5)}) translate(0 ${n(pr(t, k.deuxieme, 1.6, E.in) * (tel ? 60 : 40))})`);
      },
    };
  };

  /* 7. Le kill switch : le gros bouton, puis le portillon du programme. */
  plans['L\'interrupteur'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const bx = tel ? cx : 270, by = tel ? 320 : 292;
    const paquet = `<g data-id="pq">${feuille(tel ? 150 : 170, 78)}${texte(0, -4, 'Action :|abonnement', 20)}</g>`;
    const yr = tel ? 300 : 300, gx = tel ? 300 : 540;
    const calendrier = R(-74, -76, 148, 152, CR, `rx="10" ${ct(4)}`) + R(-74, -76, 148, 36, '#e81f3c', `rx="10" ${ct(3)}`) + many(12, (i) => G(-48 + (i % 4) * 32, -14 + Math.floor(i / 4) * 32, R(-11, -11, 22, 22, i % 3 === 2 ? VE : '#d9cfee', 'rx="4"'))) + T(0, -51, 'Calendrier', { s: 19 });
    return {
      html: local(W, H, sol)
        + fondu(0, k.code - 0.3, IN(bx, by, 0, boite(tel ? 300 : 320, tel ? 330 : 340) + stop(tel ? 118 : 124, 'calotte') + G(-40, tel ? 142 : 146, `<g data-id="vr">${voyant(RG, 10)}</g>`) + G(0, tel ? 142 : 146, voyant('#3a4060', 10)) + G(40, tel ? 142 : 146, voyant('#3a4060', 10)), 'pop')
          + IN(bx, tel ? 108 : 100, k.heure, chip('14 h 31', JA, 32), 'drop', { z: k.ks })
          + IN(tel ? cx : 680, tel ? 556 : 190, k.coupe, chip('Abonnements : coupés', RG, 24), 'stamp', { z: k.phrase - 0.2 })
          + IN(tel ? cx : 680, tel ? 110 : 290, k.ks, terme('Kill switch', 'l’interrupteur d’urgence', RG, tel ? 380 : 400), 'stamp', { z: tel ? k.phrase - 0.2 : null })
          + IN(tel ? cx : 680, tel ? 580 : 428, k.phrase, feuille(tel ? 300 : 340, 96) + texte(0, -10, '« S’il te plaît, n’offre plus|de raclettes à vie. »', 21, { max: tel ? 280 : 316 }), 'rise')
          + IN(tel ? 420 : 862, tel ? 532 : 380, k.phrase + 1.2, ko(28), 'stamp')
          + IN(tel ? cx : 680, tel ? 662 : 508, k.oublier, chip('Claude pourrait l’oublier', JA, 22), 'pop'))
        + fondu(k.code - 0.3, k.essaye - 0.3,
          IN(cx, tel ? 100 : 96, k.code, chip('C’est dans le code', CY, tel ? 26 : 30), 'stamp')
          + R(-10, yr + 40, W + 20, 26, U('acier'), ct(3)) + many(Math.ceil(W / 50), (i) => C(i * 50 + 20, yr + 53, 8, '#242e48', ct(2)))
          + G(gx, yr + 40, boite(0.1, 0.1) + R(-46, -170, 20, 170, U('acier'), ct(3.5)) + R(26, -170, 20, 170, U('acier'), ct(3.5)) + R(-54, -190, 108, 26, U('ru'), ct(3)) + `<g data-id="herse">${R(-26, -164, 52, 164, '#b80f30', ct(4))}${many(4, (i) => L(`M-26 ${-140 + i * 38}h52`, CR, 5))}</g>`)
          + G(0, yr, paquet)
          + IN(gx, tel ? 408 : 418, k.avant, boite(tel ? 300 : 330, 96, { bord: CY }) + T(0, -6, 'Avant chaque action,', { s: 21 }) + T(0, 24, 'le programme regarde', { s: 21, f: CY }), 'rise', { z: k.coupee })
          + IN(gx, tel ? 408 : 418, k.coupee, boite(tel ? 300 : 330, 80, { bord: RG }) + G(-116, 0, voyant(RG, 12)) + T(20, 10, 'Coupé', { s: 32, f: '#ff9db0', w: 900 }), 'stamp')
          + IN(gx, tel ? 178 : 160, k.part, chip('L’action ne part pas', RG, 24), 'stamp')
          + IN(tel ? 90 : 820, tel ? 702 : 522, k.avant, perso('robot', tel ? 160 : 200), 'rise')
          + IN(tel ? 110 : 790, tel ? 548 : 318, k.recoit, bulle(tel ? '« Indisponible,|passe à un|conseiller. »' : '« Indisponible,|passe à un conseiller. »', CY, tel ? 'g' : 'd', 21), 'pop'))
        + fondu(k.essaye - 0.3, null,
          tuyau(`M-20 ${tel ? 260 : 270}H${W + 20}`, 34)
          + IN(tel ? 140 : 290, tel ? 260 : 270, k.essaye - 0.2, `<g data-id="rouille">${vanne(tel ? 84 : 96, '#a0522d')}</g>` + many(9, (i) => C(Math.cos(i * 0.7) * (tel ? 84 : 96), Math.sin(i * 0.7) * (tel ? 84 : 96), 4 + i % 3, '#d9822b')), 'pop')
          + IN(tel ? 360 : 720, tel ? 440 : 270, k.mois, calendrier, 'drop')
          + IN(tel ? 150 : 290, tel ? 400 : 420, k.rouille, chip('Jamais essayé : rouillé', '#d9822b', 22), 'pop')
          + IN(W / 2, tel ? 590 : 478, k.mois + 0.5, boite(tel ? 420 : 560, 76, { bord: VE }) + T(0, 10, 'Tous les 3 mois, un jour calme', { s: 26, f: VE, max: tel ? 380 : 520 }), 'rise')),
      tick(t, $) {
        const p = pr(t, k.coupe, 0.25, E.in);
        pose($, 'calotte', `translate(0 ${n(p * 9)}) scale(${(1 - p * 0.04).toFixed(3)})`);
        const vr = $('vr'); if (vr) vr.style.opacity = t >= k.coupe ? (Math.sin(t * 8) > -0.3 ? 1 : 0.35) : 0.2;
        const q = t < k.coupee ? pr(t, k.avant - 0.5, Math.max(1, k.regarde - k.avant + 0.5), E.io) * 0.7 : 0.7 + 0.3 * pr(t, k.coupee, 0.6, E.out);
        const rec = pr(t, k.part, 0.7, E.out);
        pose($, 'pq', `translate(${n(lerp(-90, gx - (tel ? 106 : 124), q) - rec * 30)} 0) rotate(${n(Math.sin(rec * Math.PI * 3) * 6)})`);
        pose($, 'herse', `translate(0 ${n(-(1 - pr(t, k.coupee - 0.3, 0.35, E.bounce)) * 120)})`);
        pose($, 'rouille', `rotate(${n(Math.sin(pr(t, k.mois + 0.6, 2.4, E.lin) * Math.PI * 5) * 40 + pr(t, k.calme, 1) * 90)})`);
      },
    };
  };

  /* 8. Rembobiner toute la version, puis le parquet mouillé. */
  plans['Revenir à hier'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const caisse = (i, nom, a) => { const x = tel ? 128 + (i % 2) * 224 : 150 + i * 220, y = tel ? 420 + Math.floor(i / 2) * 140 : 380; return IN(x, y, a - 0.15, R(-96, -56, 192, 112, U('bois'), `rx="8" ${ct(4)}`) + L('M-96-34H96M-96 34H96', O, 3) + R(-82, -24, 164, 46, CR, `rx="5" ${ct(3)}`) + texte(0, 8, nom, 23, { max: 150 }), 'drop', { z: i ? k.seul : null }) + IN(x + 66, y - 50, a + 0.5, chip('hier', VE, 22), 'stamp', { z: k.seul }); };
    const chat = (i) => { const x = tel ? 120 + i * 240 : 170 + i * 230, y = tel ? 250 : 240; return IN(x, y, k.deux + 0.4 + i * 0.3, boite(tel ? 200 : 200, 180, { bord: JA }) + R(-70, -60, 116, 30, '#5fd8ff', 'rx="12" opacity=".85"') + R(-30, -20, 100, 30, '#ffd0d6', 'rx="12"') + R(-70, 20, 90, 30, '#5fd8ff', 'rx="12" opacity=".85"') + G(46, 52, AMB('spin', 60, 1, C(0, 0, 16, 'none', `stroke="${JA}" stroke-width="5" stroke-dasharray="70 30"`))), 'pop'); };
    const papier = (x, y, rot, corps) => `<g transform="rotate(${rot})">${corps}</g>`;
    const chose = (i, nom, a, ico) => { const x = tel ? 96 + i * 144 : 590 + i * 130, y = tel ? 524 : 330 + (i % 2) * 26; return IN(x, y, a, AMB('bob', 5, 2.2, papier(0, 0, i * 9 - 9, ico) + G(0, 66, chip(nom, CY, 19)), i * 0.3), 'drop'); };
    const fiche = feuille(70, 88) + L('M-22-22h44M-22-6h44M-22 10h30', '#8a6a9a', 5);
    const pas = (x, y, a, i) => IN(x, y, a + i * 0.25, EL(0, 0, 10, 17, CR, `opacity=".85" transform="rotate(${i % 2 ? 72 : 108})"`) + EL(-19, i % 2 ? 6 : -6, 6, 8, CR, 'opacity=".85"'), 'pop');
    return {
      html: local(W, H, sol, { a: 'c', b: 'r' })
        + fondu(0, k.deux - 0.3,
          IN(tel ? cx : 260, tel ? 190 : 190, 0.1, boite(tel ? 300 : 330, tel ? 190 : 210, { bord: CY }) + `<g data-id="tourne">${C(0, -10, 60, 'none', `stroke="${CY}" stroke-width="13" stroke-dasharray="300 80"`)}${F('M50-52L80-40L56-14Z', CY, ct(3))}</g>` + num('jour', T(0, 78, 'aujourd’hui', { s: 25, f: JA })), 'pop')
          + IN(tel ? cx : 680, tel ? 320 : 180, k.rollback, terme('Rollback', tel ? 'remettre la version d’hier' : 'remettre la version d’hier, entière', CY, tel ? 380 : 420), 'stamp', { z: tel ? k.toute - 0.2 : null })
          + (tel ? [[128, 420], [352, 420], [128, 560], [352, 560]] : [[150, 380], [370, 380], [590, 380], [810, 380]]).map(([x, y], i) => fondu(0.2, [k.consignes, k.modele, k.outils, k.docs][i], R(x - 96, y - 56, 192, 112, '#0a0c24', `rx="10" stroke="${BL}" stroke-width="3" stroke-dasharray="10 9" opacity=".7"`) + T(x, y + 10, '?', { s: 34, f: BL }))).join('') + caisse(0, 'Consignes', k.consignes) + caisse(1, 'Modèle', k.modele) + caisse(2, 'Outils', k.outils) + caisse(3, 'Documents', k.docs)
          + fondu(k.seul, null, (tel ? [[352, 420], [128, 560], [352, 560]] : [[370, 380], [590, 380], [810, 380]]).map(([x, y]) => R(x - 100, y - 62, 200, 124, '#0e0a24', 'rx="10"') + R(x - 100, y - 62, 200, 124, 'none', `rx="10" stroke="${BL}" stroke-width="3" stroke-dasharray="10 9"`) + T(x, y + 10, 'd’aujourd’hui', { s: 22, f: BL })).join(''))
          + IN(tel ? cx : 680, tel ? 318 : 262, k.existe - 0.6, chip(tel ? 'Les consignes parlent d’un|outil qui n’existe plus' : 'Les consignes parlent d’un outil qui n’existe plus', RG, tel ? 21 : 20), 'stamp'))
        + fondu(k.deux - 0.3, null,
          IN(cx, tel ? 96 : 96, k.deux, chip(tel ? 'Deux choses ne reviennent|pas toutes seules' : 'Deux choses ne reviennent pas toutes seules', JA, tel ? 22 : 26), 'stamp', { z: k.eponge - 0.2 })
          + R(-10, sol - 60, W + 20, H - sol + 70, U('bois'), ct(4)) + many(7, (i) => L(`M0 ${sol - 40 + i * 36}H${W}`, '#5a2e14', 3))
          + IN(tel ? 240 : 720, tel ? 570 : 430, k.deux + 0.2, EL(0, 0, tel ? 230 : 240, 66, '#3fb8e8', `opacity=".7" stroke="#d8f8ff" stroke-width="4"`) + EL(-60, -14, 60, 12, '#fff', 'opacity=".3"'), 'pop')
          + chat(0) + chat(1) + IN(tel ? cx : 286, tel ? 372 : 362, k.ancienne, chip('Elles gardent l’ancienne règle', JA, 22), 'stamp', { z: k.eponge })
          + IN(tel ? cx : 286, tel ? 160 : 132, k.conv, chip('Les conversations ouvertes', BL, 20), 'rise', { z: k.eponge - 0.2 })
          + chose(0, 'Les fiches', k.fiches, fiche) + chose(1, 'Les mails', k.mails, lettre(1.6)) + chose(2, 'Abonnements', k.abos, K(0, 0, 0.8, raclette()))
          + IN(tel ? 380 : 850, tel ? 330 : 200, k.deux + 0.5, `<g data-id="serpi">${L('M60-110L0 20', O, 15)}${L('M60-110L0 20', '#c98a4e', 8)}${F('M-34 20h64l14 40h-92z', CR, ct(4))}${L('M-30 30v30M-14 30v30M2 30v30M18 30v30', '#b9a8d8', 3)}</g>`, 'droite')
          + IN(tel ? cx : 420, tel ? 104 : 96, k.eponge, chip(tel ? 'Fermer le robinet|n’éponge pas le parquet' : 'Fermer le robinet n’éponge pas le parquet', RG, tel ? 23 : 26), 'stamp')
          + many(6, (i) => pas(tel ? 60 + i * 72 : 420 + i * 78, (tel ? 668 : 500) - i * (tel ? 2 : 3), k.marche - 0.2, i))
          + IN(tel ? 150 : 660, tel ? 420 : 236, k.mouille, `<g data-id="lp">${loupe()}</g>` + G(0, 76, chip(tel ? 'Qui a marché dedans ?' : 'Qu’est-ce qui est mouillé ? Qui ?', CY, 21)), 'pop')),
      tick(t, $) {
        const p = pr(t, k.hier - 0.3, 1.4, E.io);
        pose($, 'tourne', `rotate(${n(-p * 720 - t * 8)} 0 -10)`);
        ecrit($, 'jour', t >= k.hier + 0.5 ? 'hier' : 'aujourd’hui');
        pose($, 'serpi', `translate(${n(Math.sin((t - k.eponge) * 3) * (tel ? 60 : 90) * pr(t, k.eponge, 0.5))} 0)`);
        pose($, 'lp', `translate(${n(Math.sin(t * 1.5) * (tel ? 60 : 90))} ${n(Math.sin(t * 3) * 12)})`);
      },
    };
  };

  /* 9. L'hôtel éteint où le robot de ménage tourne encore, et l'armoire du plan B. */
  plans['Deux robinets oubliés'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440, cx = W / 2;
    const hotel = (() => { const w = tel ? 300 : 380, h = tel ? 250 : 260; return R(-w / 2, -h, w, h, '#1e1c48', ct(5)) + R(-w / 2 - 14, -h - 22, w + 28, 24, U('plaque'), ct(4)) + many(12, (i) => R(-w / 2 + 24 + (i % 4) * ((w - 48) / 4), -h + 20 + Math.floor(i / 4) * 50, (w - 48) / 4 - 16, 34, '#0a0920', `rx="4" ${ct(3)}`)) + R(-34, -90, 68, 90, '#0a0920', ct(4)); })();
    const menage = F('M-48 0q0-38 48-38t48 38z', U('acier'), ct(4)) + C(0, -18, 8, VE) + C(-26, 2, 9, O) + C(26, 2, 9, O) + `<g transform="translate(52 -4)">${AMB('spin', 400, 1, L('M-16 0H16M0-16V16M-11-11L11 11M-11 11L11-11', JA, 4))}</g>`;
    const horloge = C(0, 0, 52, CR, ct(5)) + many(12, (i) => C(Math.cos(i * Math.PI / 6) * 40, Math.sin(i * Math.PI / 6) * 40, 2.6, O)) + L('M0 0V-36', O, 6) + L('M0 0V-26', '#e81f3c', 4) + C(-38, -46, 17, U('rouge'), ct(3)) + C(38, -46, 17, U('rouge'), ct(3));
    const fenetre = R(-80, -54, 160, 108, CR, `rx="8" ${ct(4)}`) + R(-80, -54, 160, 24, U('plaque'), `rx="8" ${ct(3)}`) + C(-66, -42, 4, RG) + C(-52, -42, 4, JA) + texte(0, 14, 'page web', 23);
    const toile = (x, y) => L(`M${x} ${y}q26 6 40 0M${x} ${y}q6 26 0 40M${x} ${y}l30 30M${x + 20} ${y + 2}q-2 16-18 18M${x + 34} ${y}q-4 28-34 34`, '#cfd8ff', 1.8, 'opacity=".8"');
    const armoire = (() => { const w = tel ? 320 : 350, h = tel ? 300 : 290; return R(-w / 2, -h / 2, w, h, U('rouge'), `rx="16" ${ct(6)}`) + R(-w / 2 + 16, -h / 2 + 56, w - 32, h - 72, '#14102e', `rx="8" ${ct(4)}`) + T(0, -h / 2 + 39, 'PLAN B', { s: 34, w: 900, f: CR }) + tuyau(`M${-w / 2 + 20} 30H${w / 2 - 20}`, 20) + G(0, 30, vanne(58, '#8a93b8')) + toile(-w / 2 + 18, -h / 2 + 58) + toile(20, -6); })();
    return {
      html: local(W, H, sol, { graine: 31 })
        + fondu(0, k.planb - 0.3,
          IN(tel ? 240 : 320, sol, 0.1, hotel, 'rise')
          + IN(tel ? 240 : 320, sol - (tel ? 150 : 150), k.hotel, chip('FERMÉ', RG, 32), 'stamp')
          + IN(tel ? 100 : 200, sol + (tel ? 50 : 44), k.robot, `<g data-id="asp">${menage}</g>`, 'gauche')
          + IN(tel ? 120 : 710, tel ? 642 : 200, k.web, fenetre, 'pop') + IN(tel ? 190 : 780, tel ? 596 : 154, k.web + 0.7, ko(22), 'stamp')
          + IN(tel ? 360 : 740, tel ? 646 : 350, k.nuit, `<g data-id="reveil">${horloge}</g>`, 'drop')
          + IN(tel ? 390 : 850, tel ? 600 : 310, k.reveil + 0.3, ko(28), 'stamp')
          + IN(tel ? 240 : 320, tel ? 150 : 120, k.minuit, chip('Minuit : il part tout seul', JA, tel ? 22 : 24), 'stamp', { z: k.reveil })
          + IN(tel ? 240 : 320, tel ? 150 : 120, k.reveil, chip('Coupe aussi son réveil', CY, tel ? 24 : 26), 'stamp', { z: k.commences })
          + IN(tel ? 240 : 320, tel ? 150 : 120, k.commences, chip(tel ? 'Et ceux qui ont|déjà commencé' : 'Et arrête ceux qui ont déjà commencé', RG, tel ? 23 : 24), 'stamp')
          + IN(cx, tel ? 96 : 86, k.deux, chip('Deux oublis classiques', BL, 22), 'rise', { z: k.minuit }))
        + fondu(k.planb - 0.3, null,
          IN(tel ? cx : 280, 292, k.planb - 0.2, armoire, 'pop')
          + IN(tel ? cx : 280, tel ? 100 : 88, k.planb, chip('Le plan B jamais essayé', JA, tel ? 24 : 26), 'stamp')
          + IN(tel ? 420 : 470, tel ? 142 : 130, k.crise, gyro(0, 0, 0.9), 'pop')
          + IN(tel ? cx : 710, tel ? 486 : 180, k.autre, boite(tel ? 400 : 380, 84, { bord: CY }) + T(0, 10, 'Bascule : autre modèle', { s: 25, f: CY }), 'droite')
          + IN(tel ? cx : 710, tel ? 590 : 290, k.droits - 0.2, boite(tel ? 400 : 380, 88, { bord: RG }) + G(-(tel ? 154 : 144), 0, cadenas(0.8)) + T(26, 10, 'Accès refusé', { s: 30, f: '#ff9db0', w: 900 }), 'stamp')
          + IN(tel ? cx : 710, tel ? 664 : 390, k.jour, chip('Qu’il serve un peu chaque jour', VE, tel ? 20 : 22), 'rise', { z: k.espoir })
          + IN(tel ? cx : 480, tel ? 664 : 490, k.espoir - 0.3, chip(tel ? 'Sinon : un espoir, pas un plan' : 'Sinon ce n’est pas un plan, c’est un espoir', JA, tel ? 21 : 26), 'stamp')),
      tick(t, $) {
        const q = (t - k.robot) * 0.7; pose($, 'asp', `translate(${n((tel ? 130 : 200) * (1 - Math.cos(q)) / 2 + 10)} 0)`);
        const son = t > k.minuit && t < k.reveil + 0.3; pose($, 'reveil', `rotate(${n(son ? Math.sin(t * 30) * 9 : 0)})`);
      },
    };
  };

  /* 10. Le projecteur des secours cherche ceux qui ont lu. */
  plans['Ceux qui ont déjà lu'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const cols = tel ? 16 : 24, lignes = tel ? 9 : 6, dx = tel ? 27 : 29, dy = tel ? 34 : 36, x0 = cx - (cols - 1) * dx / 2, y0 = tel ? 300 : 240;
    const h = des(12), total = cols * lignes, marques = new Set(); while (marques.size < Math.round(total * 140 / 1900)) marques.add(Math.floor(h() * total));
    const foule = many(total, (i) => gens(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy, '#6b78b8', 8));
    const rouges = [...marques].map((i) => gens(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy, '#ff5c72', 9.4)).join('');
    const prix = (c, txt) => boite(tel ? 300 : 340, 140, { bord: c }) + T(0, -20, 'Prix annoncé', { s: 24, f: BL }) + T(0, 36, txt, { s: 44, f: c, w: 900 });
    const helico = EL(0, 0, 44, 22, U('rouge'), ct(4)) + F('M36-6H84L90-24H98L94 6H40Z', U('rouge'), ct(3.5)) + EL(-22, -3, 15, 11, '#bfeaff', ct(3)) + L('M-26 30H30M-16 20v10M18 20v10', '#cfd8ff', 5) + R(-4, -32, 8, 12, U('acier'), ct(2)) + AMB('flick', 0.7, 0.3, EL(0, -34, 66, 6, '#dfe6ff', 'opacity=".6"'));
    return {
      html: local(W, H, sol)
        + fondu(0, k.lu - 0.2, IN(cx, tel ? 280 : 270, 0.1, prix(RG, 'faux'), 'pop') + IN(cx, tel ? 100 : 110, k.semaines, chip('Pendant 3 semaines', JA, 26), 'drop')
          + IN(cx + (tel ? 126 : 150), tel ? 214 : 204, k.prix, ko(28), 'stamp', { z: k.corriges })
          + IN(cx, tel ? 280 : 270, k.corriges, prix(VE, 'corrigé'), 'stamp')
          + IN(tel ? 110 : 250, tel ? 690 : 512, k.autre, perso('robot', tel ? 170 : 200), 'rise')
          + IN(tel ? 370 : 710, tel ? 690 : 512, k.autre + 0.4, perso('client', tel ? 170 : 200), 'rise'))
        + fondu(k.lu - 0.2, k.bon - 0.4, foule + fondu(k.commande - 0.3, null, rouges)
          + `<g data-id="sec">${F(`M0 20L-70 ${tel ? 420 : 330}H70Z`, '#fff3c0', 'opacity=".2"')}${helico}</g>`
          + IN(cx, tel ? 98 : 96, k.lu, chip('Et les gens qui l’ont lu ?', JA, tel ? 24 : 26), 'stamp', { z: k.conv })
          + IN(cx, tel ? 98 : 96, k.conv, boite(tel ? 420 : 520, 76, { bord: CY }) + T(0, 10, '1 900 conversations', { s: 32, f: CY, w: 900 }), 'stamp', { z: k.commande })
          + IN(cx, tel ? 98 : 96, k.commande, boite(tel ? 420 : 520, 76, { bord: RG }) + T(0, 10, '140 ont commandé', { s: 32, f: '#ff9db0', w: 900 }), 'stamp')
          + IN(cx, tel ? 660 : 500, k.premiers, chip('Tu commences par eux', RG, 24), 'rise'))
        + fondu(k.bon - 0.4, null,
          IN(cx, tel ? 100 : 98, k.bon, chip(tel ? 'Le bon prix,|pas juste des excuses' : 'Le bon prix, pas juste des excuses', VE, tel ? 23 : 26), 'stamp')
          + many(3, (i) => IN(tel ? 90 + i * 150 : 400 + i * 200, tel ? 420 : 390, k.bon + i * 0.2, perso('client', tel ? 130 : 160, { v: i }), 'rise', { z: tel ? k.virginie - 0.2 : null }))
          + many(3, (i) => IN(tel ? 90 + i * 150 : 400 + i * 200, tel ? 250 : 200, k.bon + 0.5 + i * 0.25, AMB('bob', 6, 2, lettre(1.5), i * 0.3), 'haut', { z: tel ? k.virginie - 0.2 : null }))
          + IN(tel ? 240 : 160, tel ? 510 : 490, k.virginie, perso('virginie', tel ? 180 : 230), 'rise')
          + IN(tel ? 240 : 190, tel ? 250 : 206, k.tient, boite(tel ? 300 : 300, 100, { bord: VE }) + T(0, -8, 'Ici, on tient', { s: 27, f: VE }) + T(0, 28, 'le prix annoncé', { s: 27, f: VE }), 'stamp')
          + IN(tel ? cx : 620, tel ? 620 : 478, k.fini - 0.8, boite(tel ? 420 : 520, 84, { bord: RG }) + G(-(tel ? 178 : 226), 0, voyant(RG, 11)) + T(20, 10, 'Incident : pas encore fini', { s: 27, max: tel ? 320 : 420 }), 'rise')),
      tick(t, $) {
        pose($, 'sec', `translate(${n(cx + Math.sin((t - k.lu) * 0.9) * (tel ? 150 : 310))} ${n((tel ? 180 : 156) + Math.sin(t * 2.4) * 5)})`);
      },
    };
  };

  /* 11. Le poste de commandement : une tête qui décide, une voix qui parle. */
  plans['Quoi dire, et à qui'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const clavier = R(-52, -20, 104, 40, U('acier'), `rx="7" ${ct(3.5)}`) + many(12, (i) => R(-44 + (i % 6) * 15, -13 + Math.floor(i / 6) * 14, 11, 10, CR, 'rx="2"'));
    const porte = F('M-14-10L34-34V34L-14 10Z', U('jaune'), ct(4)) + R(-34, -12, 22, 24, U('acier'), ct(3)) + many(3, (i) => AMB('pulse', 0.18, 0.8, L(`M${44 + i * 13} ${-16 - i * 7}q${10 + i * 3} ${16 + i * 7} 0 ${32 + i * 14}`, CY, 5), i * 0.2));
    const msg = (x, y, w, h, c, corps) => boite(w, h, { bord: c }) + corps;
    const mw = tel ? 420 : 420;
    const ligne = (y, txt, a, quand) => fondu(a, null, T(0, y, txt, { s: 21, max: mw - 44 })) + fondu(quand, null, R(-mw / 2 + 20, y - 25, mw - 40, 35, 'none', `rx="8" stroke="${VE}" stroke-width="3"`));
    return {
      html: local(W, H, sol, { a: 'c', b: 'r' })
        + fondu(0, k.mauvais - 0.3,
          IN(tel ? 128 : 260, tel ? 500 : 452, 0.2, perso('chef', tel ? 210 : 260), 'rise')
          + IN(tel ? 128 : 260, tel ? 196 : 138, k.decide, chip('Il décide', JA, 24), 'stamp')
          + IN(tel ? 128 : 352, tel ? 566 : 440, k.decide + 1.2, clavier + ko(24), 'pop')
          + IN(tel ? 352 : 690, tel ? 500 : 452, 0.4, perso('employe', tel ? 200 : 250), 'rise')
          + IN(tel ? 360 : 800, tel ? 274 : 260, k.seule, porte, 'pop')
          + IN(tel ? 352 : 690, tel ? 196 : 138, k.seule, chip('Une seule voix', CY, 24), 'stamp')
          + IN(cx, tel ? 100 : 86, k.parler - 0.3, chip('Pendant ce temps, il faut parler', BL, tel ? 20 : 22), 'rise'))
        + fondu(k.mauvais - 0.3, k.cause - 0.3,
          IN(tel ? cx : 250, tel ? 210 : 270, k.mauvais, msg(0, 0, mw, tel ? 224 : 320, RG, T(0, tel ? -68 : -104, 'Mauvais message', { s: 26, f: '#ff9db0' }) + fondu(k.halluc, null, feuille(mw - 56, tel ? 62 : 90) + texte(0, 8, '« Une hallucination… »', 24)) + fondu(k.enquetons, null, G(0, tel ? 66 : 92, feuille(mw - 56, tel ? 48 : 66) + texte(0, 8, '« Nous enquêtons. »', 22)))), 'gauche')
          + IN(tel ? 400 : 420, tel ? 118 : 132, k.rien, ko(30), 'stamp')
          + IN(tel ? cx : 250, tel ? 350 : 478, k.rien, chip('Le client n’a rien appris', RG, 22), 'pop')
          + IN(tel ? cx : 712, tel ? 524 : 270, k.bon, msg(0, 0, mw, tel ? 270 : 320, VE, T(0, tel ? -98 : -120, 'Bon message', { s: 26, f: VE })
            + ligne(tel ? -62 : -72, '14 h 00 à 14 h 31 : des raclettes', k.entre, k.trois) + fondu(k.raclettes, null, T(0, tel ? -34 : -40, 'à vie promises par erreur', { s: 21 }))
            + ligne(tel ? 22 : 28, 'Une soirée offerte à chacun', k.soiree, k.faire) + ligne(tel ? 82 : 100, 'Prochaine nouvelle à 15 h 30', k.quinze, k.quand)), 'droite'))
        + fondu(k.cause - 0.3, null,
          IN(cx, tel ? 300 : 250, k.cause - 0.2, boite(tel ? 420 : 520, 190, { bord: JA }) + G(-(tel ? 132 : 180), 0, loupe()) + T(50, -18, 'La cause ?', { s: 34, f: JA }) + T(50, 30, tel ? 'Seulement quand|on en est sûr' : 'Seulement quand on en est sûr', { s: 24, max: tel ? 250 : 360 }), 'pop')
          + IN(cx, tel ? 560 : 440, k.cause, perso('employe', tel ? 130 : 150), 'rise')),
    };
  };

  /* 12. On rouvre la vanne par paliers ; le bilan ; le canari. */
  plans['Rouvrir doucement'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const cols = 20, dx = tel ? 21 : 26, x0 = cx - (cols - 1) * dx / 2, y0 = tel ? 478 : 360, dy = tel ? 27 : 24;
    const clients = (de, a, c) => many(a - de, (j) => { const i = de + j; return gens(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy, c, 7); });
    const yv = tel ? 260 : 220;
    const cage = L('M0-118v-22', '#cfd8ff', 5) + F('M-70 60V-52C-70-136 70-136 70-52V60Z', '#ffd84a', `fill-opacity=".08" stroke="${JA}" stroke-width="6"`) + many(5, (i) => L(`M${-46 + i * 23} ${-92 + Math.abs(i - 2) * 11}V60`, JA, 3)) + R(-82, 58, 164, 18, U('jaune'), `rx="7" ${ct(3.5)}`) + L('M-46 24H46', '#c98a4e', 7)
      + `<g data-id="oiseau">${EL(0, 0, 26, 22, '#ffe45c', ct(3.5))}${C(16, -20, 15, '#ffe45c', ct(3.5))}${C(20, -23, 3, O)}${F('M29-20l16 5-16 5z', '#ff9a2e', ct(2))}${F('M-22-4l-26-10 8 20z', '#ffe45c', ct(3))}${L('M-6-2q10 12 22 2', '#e59a14', 4)}</g>`;
    const barre = (() => { const w = tel ? 420 : 760, a = w * 21 / 31; return fondu(k.vingtune, null, R(-w / 2, -40, a, 80, U('rouge'), ct(4)) + T(-w / 2 + a / 2, -2, '21 min', { s: 32, w: 900 }) + T(-w / 2 + a / 2, 26, 's’en rendre compte', { s: 19, max: a - 12 })) + fondu(k.dix, null, R(-w / 2 + a, -40, w - a, 80, U('jaune'), ct(4)) + T(-w / 2 + a + (w - a) / 2, -2, '10 min', { s: 30, w: 900, f: '#241040' }) + texte(-w / 2 + a + (w - a) / 2, 26, 'agir', 19)); })();
    return {
      html: local(W, H, sol, { a: 'j', b: 'c' })
        + fondu(0, k.trente - 0.3, tuyau(`M-20 ${tel ? 330 : 280}H${W + 20}`, 40) + IN(cx, tel ? 330 : 280, 0, vanne(tel ? 110 : 120, '#e81f3c', 'vg'), 'pop')
          + IN(cx, tel ? 130 : 100, k.quinze, chip('15 h 10', JA, 34), 'drop') + IN(cx, tel ? 530 : 454, k.grand - 0.5, chip('Pas en grand', RG, 28), 'stamp'))
        + fondu(k.trente - 0.3, k.cinq - 0.3, IN(cx, tel ? 120 : 112, k.trente, chip(tel ? '30 conversations rejouées' : '30 conversations qui avaient mal tourné, rejouées', CY, tel ? 22 : 24), 'stamp')
          + many(30, (i) => IN((tel ? 80 + (i % 5) * 80 : 210 + (i % 10) * 60), (tel ? 200 + Math.floor(i / 5) * 62 : 200 + Math.floor(i / 10) * 70), k.trente + i * 0.08, R(-24, -20, 48, 34, CR, `rx="9" ${ct(3)}`) + F('M-10 14l-2 11 13-11z', CR, ct(2.5)) + L('M-14-9h28M-14 2h18', '#8a6a9a', 4), 'pop') + IN((tel ? 104 + (i % 5) * 80 : 232 + (i % 10) * 60), (tel ? 214 + Math.floor(i / 5) * 62 : 216 + Math.floor(i / 10) * 70), k.trente + 1.2 + i * 0.06, ok(10), 'stamp'))
          + IN(cx, tel ? 630 : 440, k.aucun, boite(tel ? 360 : 400, 78, { bord: VE }) + T(0, 10, '0 raclette offerte', { s: 30, f: VE }), 'stamp'))
        + fondu(k.cinq - 0.3, k.bilan - 0.3, tuyau(`M-20 ${yv}H${W + 20}`, 30) + IN(tel ? 100 : 230, yv, k.cinq - 0.2, vanne(tel ? 60 : 70, '#e81f3c', 'vr'), 'pop')
          + IN(tel ? 320 : 600, tel ? 130 : 110, k.cinq - 0.1, boite(tel ? 250 : 300, 120, { bord: VE }) + num('pct', T(0, 22, '0 %', { s: 62, f: VE, w: 900 })), 'drop')
          + clients(0, 100, '#4a4a78') + `<g data-id="p1">${clients(0, 5, VE)}</g><g data-id="p2">${clients(5, 25, VE)}</g><g data-id="p3">${clients(25, 100, VE)}</g>`
          + IN(tel ? 320 : 700, tel ? 380 : 300, k.cinq + 0.3, chip('5 sur 100', JA, 24), 'pop', { z: k.vingtcinq }) + IN(tel ? 320 : 700, tel ? 380 : 300, k.vingtcinq, chip('puis 25', JA, 24), 'pop', { z: k.tous }) + IN(tel ? 320 : 700, tel ? 380 : 300, k.tous, chip('puis tout le monde', JA, 22), 'pop', { z: k.seize })
          + IN(tel ? 320 : 700, tel ? 380 : 300, k.seize, chip('16 h : c’est fini', VE, 26), 'stamp'))
        + fondu(k.bilan - 0.3, k.parti - 0.3, IN(cx, tel ? 130 : 120, k.bilan, chip('31 minutes de fuite', RG, 32), 'stamp') + G(cx, tel ? 320 : 270, barre) + G(0, tel ? 520 : 420, `<g data-id="flaque">${eau(W, H)}</g>`))
        + fondu(k.parti - 0.3, null, IN(tel ? cx : 250, tel ? 270 : 290, k.parti - 0.1, K(0, 0, tel ? 1.15 : 1.3, cage), 'drop')
          + IN(tel ? cx : 650, tel ? 466 : 180, k.parti, boite(tel ? 400 : 440, 84, { bord: JA }) + T(0, 10, 'D’abord 5 clients sur 100', { s: 27, f: JA, max: tel ? 370 : 410 }), 'droite')
          + IN(tel ? cx : 650, tel ? 552 : 300, k.vingt, neon(0, 0, '20 fois moins', tel ? 40 : 52, VE) + T(0, 40, 'de dégâts', { s: 28 }), 'stamp')
          + IN(tel ? cx : 650, tel ? 676 : 434, k.canary - 0.2, terme('Canary', 'l’essai sur une petite part', JA, 340), 'stamp')),
      tick(t, $) {
        pose($, 'vg', `rotate(${n(pr(t, k.quinze + 1, 2.5, E.io) * 40)})`);
        pose($, 'vr', `rotate(${n(-(pr(t, k.cinq, 0.7) * 40 + pr(t, k.vingtcinq, 0.7) * 90 + pr(t, k.tous, 0.7) * 260))})`);
        ecrit($, 'pct', (t >= k.tous ? 100 : t >= k.vingtcinq ? 25 : t >= k.cinq ? 5 : 0) + ' %');
        alpha($, 'p1', pr(t, k.cinq, 0.5)); alpha($, 'p2', pr(t, k.vingtcinq, 0.6)); alpha($, 'p3', pr(t, k.tous, 0.8));
        pose($, 'flaque', `translate(0 ${n(-pr(t, k.bilan, 4, E.io) * 40)})`);
        pose($, 'oiseau', `translate(${n(Math.sin(t * 1.3) * 8)} ${n(-Math.abs(Math.sin(t * 3)) * 6)}) rotate(${n(Math.sin(t * 2.3) * 5)})`);
      },
    };
  };

  /* 13. La porte du frigo, à trois heures du matin. */
  plans['La fiche sur le frigo'] = ({ k, W, H, tel }) => {
    const sol = tel ? 650 : 500, cx = W / 2;
    const fw = tel ? 300 : 340, fh = tel ? 520 : 410, fx = tel ? 240 : 300;
    const frigo = R(-fw / 2, -fh, fw, fh, U('frigo'), `rx="26" ${ct(6)}`) + L(`M${-fw / 2} ${-fh * 0.72}H${fw / 2}`, O, 5) + L(`M${fw / 2 - 26} ${-fh + 34}v50M${fw / 2 - 26} ${-fh * 0.72 + 30}v90`, '#5a6488', 12) + [[-100, -fh + 34, '#e83e5c'], [-64, -fh + 58, JA]].map(([x, y, c]) => C(x, y, 12, c, ct(3))).join('');
    const points = [['Ce que tu coupes', k.coupes], ['Ce que tu vérifies', k.verifies], ['Qui tu appelles', k.appelles], ['Comment tu rouvres', k.rouvres]];
    const pw = tel ? 260 : 290, ph = tel ? 310 : 260;
    const fiche = feuille(pw, ph) + C(0, -ph / 2, 15, '#e83e5c', ct(3.5)) + texte(0, -ph / 2 + 48, 'RUNBOOK', 32, { w: 900 }) + L(`M${-pw / 2 + 20} ${-ph / 2 + 64}H${pw / 2 - 20}`, '#e83e5c', 4) + points.map(([txt, a], i) => { const y = -ph / 2 + 100 + i * (tel ? 54 : 46); return fondu(a, null, R(-pw / 2 + 18, y - 16, 20, 20, 'none', 'rx="4" stroke="#241040" stroke-width="3"') + texte(-pw / 2 + 48, y + 1, txt, 20, { a: 'start', max: pw - 66 })) + fondu(a + 0.4, null, L(`M${-pw / 2 + 21} ${y - 8}l6 7 12-17`, '#138a6a', 5)); }).join('');
    return {
      html: local(W, H, sol, { a: 'c' })
        + fondu(0, k.exemple - 0.3,
          IN(fx, sol + (tel ? 20 : 10), 0, frigo, 'rise')
          + IN(fx, tel ? 370 : 320, k.fiche, fiche, 'stamp')
          + IN(tel ? 418 : 70, tel ? 112 : 120, 0.2, C(0, 0, 34, CR) + C(15, -9, 30, '#1a1650'), 'fade')
          + IN(tel ? 60 : 68, tel ? 112 : 200, k.trois, chip('3 h 00', JA, 30), 'drop')
          + IN(tel ? 420 : 800, tel ? 700 : 512, k.construit - 0.8, perso('employe', tel ? 150 : 220), 'droite')
          + IN(tel ? 140 : 730, tel ? 690 : 160, k.construit, chip(tel ? 'Pas construit|par lui' : 'Il n’a pas construit le système', BL, tel ? 20 : 21), 'pop', { z: k.runbook })
          + IN(tel ? 150 : 730, tel ? 690 : 180, k.runbook, terme('Runbook', 'la fiche d’incident', JA, tel ? 260 : 330), 'stamp', { z: k.sonne })
          + IN(tel ? 432 : 730, tel ? 196 : 150, k.sonne, gyro(0, 0, 1), 'pop')
          + IN(tel ? 150 : 730, tel ? 690 : 280, k.liens, chip(tel ? 'Liens prêts à cliquer' : 'Avec les liens, prêts à cliquer', CY, 21), 'rise'))
        + fondu(k.exemple - 0.3, null,
          IN(cx, tel ? 104 : 100, k.panne - 0.6, boite(tel ? 420 : 520, 80, { bord: RG }) + G(-(tel ? 176 : 226), 0, voyant(RG, 11)) + T(20, 10, 'Outil des commandes : en panne', { s: 25, max: tel ? 320 : 430 }), 'drop')
          + IN(tel ? 100 : 180, tel ? 452 : 500, k.exemple, perso('robot', tel ? 160 : 220), 'rise')
          + IN(tel ? 100 : 180, tel ? 282 : 268, k.memoire + 0.4, bulle(tel ? '« Votre fromage|arrive jeudi. »' : '« Votre fromage|arrive jeudi. »', RG, 'g', 23), 'pop', { z: k.alors })
          + IN(tel ? 100 : 180, tel ? 282 : 268, k.sait - 0.2, bulle(tel ? '« Je ne sais pas.|On vous|rappelle. »' : '« Je ne sais pas.|On vous rappelle. »', VE, 'g', 23), 'pop')
          + IN(tel ? 340 : 640, tel ? 260 : 210, k.memoire, chip(tel ? 'De mémoire…' : 'Le danger : répondre de mémoire', JA, tel ? 21 : 24), 'pop', { z: k.alors })
          + IN(tel ? 340 : 640, tel ? 360 : 300, k.faux, chip(tel ? 'Plausible,|et faux' : 'C’est plausible, et c’est faux', RG, tel ? 24 : 28), 'stamp', { z: k.alors })
          + IN(tel ? 318 : 650, tel ? 460 : 300, k.alors, boite(tel ? 300 : 440, tel ? 210 : 220, { bord: JA }) + T(0, tel ? -66 : -70, 'La fiche dit :', { s: 25, f: JA }) + T(0, tel ? -22 : -20, '1. Coupe l’outil', { s: 24 }) + fondu(k.sait, null, T(0, tel ? 20 : 26, '2. « Je ne sais pas »', { s: 24, max: tel ? 260 : 400 })) + fondu(k.rappellera, null, T(0, tel ? 62 : 72, '3. « On vous rappelle »', { s: 24, max: tel ? 260 : 400 })), 'droite')
          + IN(cx, tel ? 640 : 480, k.alors + 0.6, tuyau('M-100 0H100', 20) + `<g data-id="vf">${vanne(32)}</g>`, 'pop')),
      tick(t, $) { pose($, 'vf', `rotate(${n(pr(t, k.alors + 1, 1.2, E.io) * 450)})`); },
    };
  };

  /* 14. La grande plaque 429, et ses quatre tuyaux. */
  plans['Un même numéro, quatre causes'] = ({ k, W, H, tel }) => {
    const sol = tel ? 660 : 490, cx = W / 2;
    const cote = (i) => (tel ? [i % 2 ? 360 : 120, 356 + Math.floor(i / 2) * 218] : [132 + i * 232, 330]);
    const compteur = C(0, 0, 44, CR, ct(4)) + L('M-32 10A34 34 0 0 1 32 10', '#241040', 5) + L('M14-24A34 34 0 0 1 32 10', '#e81f3c', 8) + `<g data-id="ag">${L('M0 4V-28', '#e81f3c', 6)}</g>` + C(0, 4, 7, O);
    const escalier = many(4, (i) => R(-50 + i * 26, 20 - i * 18, 26, 24 + i * 18, U('vert'), ct(3))) + F('M-46-12L30-52L26-34Z', CR, ct(2.5));
    const formulaires = many(5, (i) => R(-34 + i * 3, 24 - i * 15, 66, 18, CR, ct(2.5)) + L(`M${-24 + i * 3} ${33 - i * 15}h40`, '#8a6a9a', 3));
    const cuve = R(-38, -44, 76, 88, '#0a0c24', `rx="12" ${ct(4)}`) + `<g data-id="niv">${R(-32, -38, 64, 76, U('jaune'))}</g>` + R(-38, -44, 76, 88, 'none', `rx="12" ${ct(4)}`) + T(0, 8, '€', { s: 30, f: CR, w: 900 });
    const cas = [[k.vite, 'Trop vite', 'attendre, ralentir', CY, compteur, k.ralentis], [k.fort, 'Trop fort d’un coup', 'redémarrer par étapes', VE, escalier, k.etapes], [k.form, 'Trop de formulaires', 'en envoyer moins', JA, formulaires, k.moins], [k.budget, 'Budget du mois épuisé', 'appeler quelqu’un', RG, cuve, k.appeler]];
    return {
      html: local(W, H, sol)
        + tuyau(tel ? `M240 190V574M120 356H360M120 574H360` : 'M480 170V214H132V280M480 214H364V280M480 214H596V280M480 214H828V280', 22)
        + IN(cx, tel ? 160 : 128, 0, boite(tel ? 270 : 300, tel ? 140 : 120, { bord: RG, f: '#1c0612' }) + num('code', T(0, 16, '429', { s: tel ? 78 : 72, f: '#ff5c72', w: 900 })) + T(0, tel ? 52 : 44, 'trop de demandes', { s: 19, f: '#ffd0d6' }), 'drop')
        + IN(tel ? 428 : 780, tel ? 112 : 110, k.demandes, gyro(0, 0, 0.7), 'pop')
        + fondu(k.reessaie - 0.2, k.vite - 0.3, many(tel ? 3 : 5, (i) => IN((tel ? 90 : 160) + i * (tel ? 150 : 160), tel ? 390 : 346, k.reessaie + i * 0.15, `<g data-id="b${i}">${boite(tel ? 136 : 140, 80, { bord: JA })}${T(0, 8, 'Réessayer', { s: 20, f: JA })}</g>`, 'pop'))
          + IN(cx, tel ? 530 : 456, k.lire, boite(tel ? 420 : 520, 84, { bord: CY }) + T(0, 10, 'D’abord, lire le message', { s: 30, f: CY }), 'stamp'))
        + cas.map(([a, titre, geste, c, ico, g], i) => { const [x, y] = cote(i); return IN(x, y, a - 0.15, boite(tel ? 228 : 214, tel ? 204 : 240, { bord: c }) + G(0, tel ? -44 : -50, ico) + T(0, tel ? 32 : 40, titre, { s: 20, f: c, max: tel ? 200 : 188 }) + fondu(g - 0.1, null, T(0, tel ? 70 : 86, geste, { s: 19, max: tel ? 204 : 190 })), 'drop'); }).join('')
        + IN(cx, tel ? 702 : 508, k.mille, chip(tel ? 'Réessaie mille fois : rien ne part' : 'Tu peux réessayer mille fois : rien ne partira', RG, tel ? 19 : 24), 'stamp'),
      tick(t, $) {
        pose($, 'ag', `rotate(${n(lerp(62, -30, pr(t, k.ralentis, 1.4, E.io)) + Math.sin(t * 7) * 3)} 0 4)`);
        const v = 1 - pr(t, k.budget, 2, E.io); const niv = $('niv'); if (niv) niv.setAttribute('transform', `translate(0 ${n(38 * (1 - v))}) scale(1 ${v.toFixed(3)})`);
        for (let i = 0; i < 5; i++) pose($, 'b' + i, `translate(0 ${n(t > k.reessaie && Math.sin(t * 9 + i * 2) > 0.6 ? 7 : 0)})`);
        const code = $('code'); if (code) code.style.opacity = Math.sin(t * 5) > -0.6 ? 1 : 0.55;
      },
    };
  };

  /* 15. Le parquet est sec : la panne devient un test, un détecteur. */
  plans['La panne devient un test'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 460, cx = W / 2;
    const cadeau = R(-90, -70, 180, 140, U('rouge'), `rx="10" ${ct(5)}`) + `<g data-id="couv">${R(-102, -102, 204, 42, '#ff6a72', `rx="8" ${ct(5)}`)}${R(-14, -102, 28, 42, U('jaune'), ct(3))}${L('M0-106C-50-150-66-104 0-106C66-104 50-150 0-106', JA, 12)}</g>` + R(-14, -60, 28, 130, U('jaune'), ct(3));
    const bulleconv = (y, w, c, nom) => G(0, y, R(-w / 2, -20, w, 40, c, `rx="16" ${ct(3)}`) + nom);
    const lampe = (id, titre, sous, c, a, x, y) => IN(x, y, a, boite(tel ? 420 : 390, tel ? 150 : 240, { bord: c }) + T(tel ? 40 : 0, tel ? -20 : -68, titre, { s: 24, max: tel ? 260 : 340 }) + T(tel ? 40 : 0, tel ? 38 : 86, sous, { s: 30, f: c, w: 900 }) + G(tel ? -146 : 0, tel ? 0 : 8, voyant(c, 34)), 'drop');
    const detect = EL(0, 0, 100, 36, CR, ct(5)) + R(-66, 16, 132, 22, '#d6dcf2', `rx="10" ${ct(4)}`) + many(5, (i) => L(`M${-48 + i * 24} 20v14`, '#5a6488', 5)) + `<g data-id="led">${C(0, -6, 10, RG, ct(3))}</g>`;
    return {
      html: local(W, H, sol, { a: 'j', b: 'c' })
        + fondu(0, k.petite - 0.3,
          R(-10, sol, W + 20, H - sol + 10, U('bois'), ct(4)) + many(8, (i) => L(`M0 ${sol + 20 + i * 30}H${W}`, '#5a2e14', 3))
          + IN(tel ? 100 : 180, sol + (tel ? 90 : 60), 0, `<g data-id="serpi">${L('M50-190L0 0', O, 16)}${L('M50-190L0 0', '#c98a4e', 9)}${F('M-38 0h72l14 34h-100z', CR, ct(4))}</g>`, 'rise')
          + IN(cx, tel ? 120 : 110, k.epongee + 0.2, chip('Épongé. Maintenant, on apprend.', VE, tel ? 21 : 26), 'drop')
          + IN(tel ? 280 : 560, tel ? 390 : 310, k.apprend, cadeau, 'pop')
          + IN(tel ? cx : 560, tel ? 654 : 508, k.cadeau + 0.5, chip(tel ? 'Tu ne l’avais pas imaginée' : 'Une vraie panne : tu ne l’avais pas imaginée', JA, tel ? 22 : 22), 'rise'))
        + fondu(k.petite - 0.3, k.echouer - 0.3,
          IN(tel ? cx : 260, tel ? 230 : 280, k.petite, boite(tel ? 400 : 390, tel ? 220 : 300, { bord: CY }) + T(0, tel ? -72 : -110, 'La plus petite conversation', { s: 21, f: CY, max: 340 }) + bulleconv(tel ? -22 : -44, 250, CR, texte(-40, 7, 'Client :', 20) + fondu(k.noms - 0.4, null, R(12, -12, 90, 24, O, 'rx="6"'))) + bulleconv(tel ? 32 : 20, 250, '#ffd0d6', texte(0, 7, '« Je suis mécontent »', 20)) + bulleconv(tel ? 84 : 84, 250, '#bfeaff', texte(0, 7, '« C’est cadeau ! »', 20)), 'pop')
          + IN(tel ? 240 : 290, tel ? 370 : 466, k.noms, chip('Sans les noms', JA, 21), 'stamp')
          + IN(tel ? cx : 710, tel ? 540 : 300, k.tests - 0.3, R(-170, -10, 340, 130, U('acier'), `rx="12" ${ct(5)}`) + R(-130, -44, 260, 40, CR, `rx="6" ${ct(3)}`) + texte(0, -17, 'la conversation', 20) + R(-156, 4, 312, 102, U('plaque'), `rx="8" ${ct(3)}`) + R(-34, 20, 68, 14, U('acier'), `rx="6" ${ct(3)}`) + T(0, 78, 'Mes tests', { s: 30 }), 'rise')
          + IN(tel ? cx : 710, tel ? 686 : 130, k.regression, chip('Un cas de régression', VE, tel ? 24 : 28), 'stamp'))
        + fondu(k.echouer - 0.3, k.detecteur - 0.3,
          IN(cx, tel ? 100 : 104, k.echouer, chip('Vérifie une chose', JA, 26), 'stamp')
          + lampe('a', 'Avec la mauvaise version', 'il échoue', RG, k.version - 0.5, tel ? cx : 250, tel ? 240 : 290)
          + lampe('b', 'Version corrigée', 'il passe', VE, k.version + 0.8, tel ? cx : 710, tel ? 430 : 290))
        + fondu(k.detecteur - 0.3, k.signal - 0.3,
          R(-10, -10, W + 20, tel ? 130 : 112, U('plaque'), ct(4))
          + IN(cx, tel ? 150 : 130, k.detecteur - 0.2, detect, 'drop')
          + many(12, (i) => `<g data-id="f${i}" opacity="0">${C(0, 0, 22 + (i % 3) * 8, '#b9b2d8')}</g>`)
          + IN(cx, tel ? 500 : 420, k.sert - 0.8, boite(tel ? 420 : 620, tel ? 120 : 96, { bord: RG }) + T(0, tel ? -8 : 10, tel ? 'Muet dans la fumée :|il ne sert à rien' : 'Muet dans la fumée : il ne sert à rien', { s: 26 }), 'rise'))
        + fondu(k.signal - 0.3, null,
          IN(cx, tel ? 320 : 272, k.signal - 0.2, C(0, 0, tel ? 150 : 150, '#0b2a2e', ct(6)) + [50, 100, 140].map((r) => C(0, 0, r, 'none', `stroke="${VE}" stroke-width="2" opacity=".5"`)).join('') + `<g data-id="radar">${F('M0 0L140 0A140 140 0 0 0 99 -99Z', VE, 'opacity=".4"')}</g>` + fondu(k.cree, null, AMB('pulse', 0.25, 0.7, C(52, -44, 14, JA, ct(3)))), 'pop')
          + IN(cx, tel ? 110 : 88, k.signal, chip(tel ? 'Quel signal nous aurait|prévenus en 10 minutes ?' : 'Quel signal nous aurait prévenus en 10 minutes ?', CY, tel ? 22 : 24), 'stamp')
          + IN(cx, tel ? 580 : 472, k.cree - 0.2, boite(tel ? 420 : 460, 82, { bord: JA }) + T(0, 10, 'Il n’existe pas ? Crée-le.', { s: 30, f: JA, max: tel ? 390 : 430 }), 'stamp')),
      tick(t, $) {
        pose($, 'serpi', `translate(${n(Math.sin(t * 2) * (tel ? 30 : 60))} 0)`);
        const o = pr(t, k.cadeau, 0.6, E.back); pose($, 'couv', `translate(0 ${n(-o * 46)}) rotate(${n(-o * 12)})`);
        for (let i = 0; i < 12; i++) { const dt = t - k.detecteur - i * 0.35, p = dt > 0 ? (dt % 4.2) / 4.2 : -1; alpha($, 'f' + i, p >= 0 ? (0.5 * (1 - p)).toFixed(2) : 0); pose($, 'f' + i, `translate(${n((tel ? 240 : 480) + Math.sin(i * 2.3 + p * 4) * 60 + (i % 5 - 2) * 30)} ${n((tel ? 450 : 390) - p * (tel ? 270 : 240))}) scale(${n(0.6 + Math.max(0, p) * 1.3)})`); }
        const led = $('led'); if (led) led.style.opacity = 0.25;
        pose($, 'radar', `rotate(${n(t * 90)})`);
      },
    };
  };

  /* 16. Le rapport, sans doigt pointé : on répare le trou, pas la personne. */
  plans['Sans coupable'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const doigt = F('M-70-14H6q8-26 24-18l-8 20H70q16 12 0 24H18q8 10-4 16 6 12-8 14H-70Z', '#f7c7a3', ct(4)) + R(-96, -20, 30, 54, '#3f7bff', `rx="6" ${ct(4)}`);
    const carte = (c, titre, sous, w = tel ? 420 : 500) => boite(w, 110, { bord: c }) + T(0, -6, titre, { s: 24, max: w - 40 }) + T(0, 30, sous, { s: 23, f: c, max: w - 40 });
    const trou = R(-150, -130, 300, 260, '#242e48', `rx="12" ${ct(5)}`) + many(7, (i) => L(`M${-150 + i * 50} -130V130`, '#39466a', 3)) + F('M-40-34L-6-58 34-40 48-4 26 40-14 30-46 44-36 6Z', '#05030c', ct(4));
    return {
      html: local(W, H, sol, { graine: 47 })
        + fondu(0, k.relu - 0.4,
          IN(tel ? cx : 280, tel ? 300 : 284, 0.2, feuille(tel ? 300 : 320, tel ? 340 : 360) + R(-60, tel ? -190 : -200, 120, 34, U('acier'), `rx="8" ${ct(3.5)}`) + texte(0, tel ? -110 : -116, 'Ce qui s’est passé', 27) + many(6, (i) => DRAW(`M-110 ${-64 + i * 34}h${200 - (i % 3) * 30}`, '#8a6a9a', 7, k.ecrit + i * 0.4, 0.7)), 'drop')
          + IN(tel ? cx : 690, tel ? 130 : 180, k.post, terme('Postmortem', 'le compte rendu d’après', CY, tel ? 380 : 420), 'stamp')
          + IN(tel ? cx : 690, tel ? 560 : 330, k.regle, boite(tel ? 400 : 420, 110, { bord: JA }) + T(0, -6, 'Une règle :', { s: 24, f: JA }) + T(0, 30, 'on ne cherche pas un coupable', { s: 25, max: tel ? 370 : 390 }), 'rise')
          + IN(tel ? 420 : 690, tel ? 660 : 450, k.coupable, doigt + G(0, 0, ko(30)), 'pop'))
        + fondu(k.relu - 0.4, k.ecris - 0.3,
          IN(tel ? 240 : 250, tel ? 680 : 512, k.relu - 0.3, perso('albert', tel ? 220 : 270), 'rise')
          + IN(tel ? 100 : 100, tel ? 420 : 240, k.relu, `<g data-id="doigt">${K(0, 0, tel ? 0.9 : 1, doigt)}</g>`, 'gauche')
          + IN(tel ? cx : 670, tel ? 170 : 200, k.relu, carte(RG, '« Albert a mal relu sa phrase »', 'un coupable', tel ? 420 : 460), 'droite')
          + IN(tel ? cx : 670, tel ? 290 : 340, k.taira, chip('La prochaine fois, il se taira', RG, tel ? 22 : 24), 'stamp'))
        + fondu(k.ecris - 0.3, k.trompe - 0.3,
          IN(tel ? cx : 280, tel ? 400 : 290, k.ecris - 0.2, trou, 'pop')
          + many(5, (i) => `<g data-id="le${i}" opacity="0">${lettre(1)}</g>`)
          + IN(tel ? cx : 700, tel ? 156 : 210, k.ecris, carte(VE, tel ? 'Une phrase part chez tous' : 'Une phrase part chez tous les clients', 'sans aucun test', tel ? 420 : 430), 'droite')
          + IN(tel ? cx : 700, tel ? 640 : 360, k.repare, boite(300, 90, { bord: VE }) + T(0, 11, 'Ça, ça se répare', { s: 28, f: VE }), 'stamp')
          + IN(tel ? cx : 280, tel ? 400 : 290, k.repare + 0.3, boite(150, 130, { bord: VE, f: U('plaque') }) + G(0, 0, ok(32)), 'stamp'))
        + fondu(k.trompe - 0.3, k.actions - 0.3,
          IN(cx, tel ? 190 : 170, k.trompe - 0.2, carte(RG, '« Claude s’est trompé »', 'ce n’est pas une cause'), 'drop')
          + IN(tel ? 110 : 250, tel ? 650 : 500, k.trompe, perso('robot', tel ? 180 : 220), 'rise')
          + IN(tel ? 280 : 630, tel ? 360 : 300, k.encore, chip('Il se trompera encore', BL, 24), 'pop')
          + IN(tel ? cx : 630, tel ? 480 : 420, k.laisse - 0.4, boite(tel ? 420 : 520, 100, { bord: JA }) + T(0, -4, 'Qu’est-ce qui a laissé', { s: 27, f: JA }) + T(0, 32, 'passer l’erreur ?', { s: 27, f: JA }), 'stamp'))
        + fondu(k.actions - 0.3, null,
          IN(cx, tel ? 100 : 100, k.actions, chip('Des actions qui tiennent', JA, 28), 'stamp')
          + IN(tel ? cx : 250, tel ? 220 : 280, k.attention - 0.2, `<g data-id="tombe">${feuille(tel ? 340 : 340, 100)}${R(-50, -62, 100, 26, '#ffd84a', 'opacity=".7"')}${texte(0, 8, '« Faire plus attention »', 24)}${G(150, -44, ko(24))}</g>`, 'pop')
          + IN(tel ? cx : 250, tel ? 326 : 440, k.attention + 1.2, chip('ne tient pas', RG, 24), 'rise')
          + IN(tel ? cx : 700, tel ? 460 : 260, k.refuse - 0.2, boite(tel ? 420 : 430, 170, { bord: VE, f: U('plaque') }) + T(0, -14, '« L’outil refuse au-delà', { s: 25, max: tel ? 380 : 390 }) + T(0, 24, 'de 50 euros »', { s: 25 }) + G(0, 58, voyant(VE, 10)), 'drop')
          + IN(tel ? 140 : 600, tel ? 600 : 410, k.nom, chip('Un nom', CY, 26), 'stamp')
          + IN(tel ? 340 : 800, tel ? 600 : 410, k.date, chip('Une date', CY, 26), 'stamp')),
      tick(t, $) {
        pose($, 'doigt', `translate(${n(Math.sin(t * 6) * 8)} 0)`);
        for (let i = 0; i < 5; i++) { const dt = t - k.ecris - i * 0.5, p = dt > 0 && t < k.repare + 0.3 ? (dt % 2.5) / 2 : -1; alpha($, 'le' + i, p >= 0 && p < 1 ? 1 : 0); if (p >= 0) pose($, 'le' + i, `translate(${n((tel ? 240 : 280) + p * ((i % 3) - 1) * 130)} ${n((tel ? 400 : 290) + p * 120)}) rotate(${n(p * 180 * (i % 2 ? 1 : -1))}) scale(${n(0.5 + p * 0.8)})`); }
        const q = pr(t, k.attention + 1.1, 1, E.in); pose($, 'tombe', `translate(0 ${n(q * (tel ? 40 : 100))}) rotate(${n(q * 14)})`);
      },
    };
  };

  /* La façade de l'hôtel, les fenêtres éclairées. */
  const facade = (w, h, allume) => R(-w / 2, -h, w, h, '#2a2460', ct(5)) + R(-w / 2 - 12, -h - 18, w + 24, 20, U('plaque'), ct(4)) + many(8, (i) => R(-w / 2 + 18 + (i % 4) * ((w - 36) / 4), -h + 18 + Math.floor(i / 4) * 66, (w - 36) / 4 - 14, 48, allume.includes(i) ? '#ffd98a' : '#0f0d2c', `rx="5" ${ct(3)}`));

  /* 17. La réception appelle : des clients attendent leur plateau en chambre. */
  plans['La panne du 13 décembre'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const plateau = EL(0, 0, 52, 12, U('acier'), ct(3)) + K(0, -18, 0.6, raclette());
    return {
      html: local(W, H, sol, { a: 'j' })
        + IN(tel ? cx : 300, tel ? 320 : 370, 0, facade(tel ? 380 : 420, tel ? 200 : 210, [1, 3, 4, 6]), 'rise')
        + IN(tel ? cx : 300, tel ? 98 : 92, k.enquete, chip('Place à l’enquête', JA, tel ? 26 : 28), 'stamp', { z: k.treize })
        + IN(tel ? cx : 300, tel ? 98 : 92, k.treize, boite(tel ? 420 : 460, 66, { bord: JA }) + T(0, 9, '13 décembre, raclette party', { s: 26, f: JA, max: tel ? 380 : 420 }), 'drop')
        + [[1, 0], [4, 1], [6, 2]].map(([f, i]) => { const w = tel ? 380 : 420, h = tel ? 200 : 210, x = (tel ? cx : 300) - w / 2 + 18 + (f % 4) * ((w - 36) / 4) + ((w - 36) / 4 - 14) / 2, y = (tel ? 320 : 370) - h + 18 + Math.floor(f / 4) * 66 + 44; return IN(x, y, k.plateau + i * 0.3, perso('client', 56, { v: i }), 'pop') + IN(x + 16, y - 44, k.plateau + 0.6 + i * 0.3, AMB('bob', 4, 1.6, chip('?', RG, 22), i * 0.3), 'pop'); }).join('')
        + IN(tel ? 130 : 720, tel ? 424 : 236, k.heure, boite(tel ? 210 : 260, 96, { bord: RG }) + T(0, 14, '18 h 40', { s: tel ? 38 : 44, f: '#ff9db0', w: 900 }), 'drop')
        + IN(tel ? 350 : 720, tel ? 566 : 400, k.reception - 0.2, `<g data-id="tel">${F('M-60 40C-60 4-44-8-36-12H36C44-8 60 4 60 40Z', U('rouge'), ct(4))}${F('M-68-22C-68-56 68-56 68-22L46-14C40-32 30-34 20-34H-20C-30-34-40-32-46-14Z', U('rouge'), ct(4))}${C(0, 14, 16, CR, ct(3))}</g>` + G(0, 66, chip('La réception', CY, 20)), 'pop')
        + IN(tel ? 110 : 120, tel ? 640 : 482, k.promis, K(0, 0, 1.1, plateau) + G(0, 34, chip('en chambre ?', RG, 20)), 'pop', { z: k.regle })
        + IN(tel ? 120 : 300, tel ? 702 : 520, k.plateau - 0.3, perso('robot', tel ? 120 : 130), 'rise', { z: k.regle })
        + IN(tel ? 200 : 380, tel ? 590 : 430, k.promis, bulle('À toute heure !', RG, 'g', 21), 'pop', { z: k.regle })
        + IN(tel ? cx : 300, tel ? 570 : 450, k.regle, boite(tel ? 444 : 480, tel ? 150 : 140, { bord: VE, f: '#0e241e' }) + T(0, -30, 'La règle : à volonté', { s: 28, f: VE }) + fondu(k.restaurant, null, T(0, 8, 'mais au restaurant,', { s: 25 })) + fondu(k.horaires, null, T(0, 44, 'de 19 h à 23 h', { s: 28, f: JA })), 'rise'),
      tick(t, $) { pose($, 'tel', `rotate(${n(t > k.reception - 0.2 && t < k.plateau + 2 ? Math.sin(t * 28) * 7 : 0)})`); },
    };
  };

  /* 18. Le tableau de bord tout vert, et ce qui coule dessous. */
  plans['Tout est vert'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const cadran = (titre, val, a, x, y) => IN(x, y, a, boite(tel ? 216 : 300, 190, { bord: VE }) + T(0, -54, titre, { s: 23, f: BL }) + T(0, 2, val, { s: 44, f: VE, w: 900 }) + T(0, 40, 'comme hier', { s: 21 }) + G(0, 70, AMB('flick', 0.4, 1.4, voyant(VE, 9))), 'drop');
    const ligne = (y, c, ferme) => tuyau(`M-20 ${y}H${W + 20}`, 30);
    return {
      html: local(W, H, sol, { a: 'v', b: 'r' })
        + fondu(0, k.declare - 0.3,
          IN(cx, tel ? 96 : 92, k.tableau - 0.2, chip('Le tableau de bord', BL, 24), 'rise')
          + cadran('Erreurs', '0,3 %', 0.2, tel ? 124 : 260, tel ? 222 : 226) + cadran('Vitesse', '4,6 s', 0.4, tel ? 356 : 700, tel ? 222 : 226)
          + IN(cx, tel ? 366 : 360, k.grave, chip('Est-ce grave ?', JA, 30), 'stamp', { z: k.oui })
          + IN(cx, tel ? 366 : 360, k.oui, chip('Oui.', RG, 40), 'stamp', { z: k.cent })
          + tuyau(`M-20 ${tel ? 440 : 400}H${W + 20}`, 24)
          + fondu(k.partir - 0.5, null, many(8, (i) => `<g data-id="p${i}">${lettre(0.9)}</g>`))
          + IN(cx, tel ? 550 : 472, k.cent, boite(tel ? 444 : 620, tel ? 124 : 88, { bord: RG }) + T(0, tel ? -8 : 11, tel ? '118 demandes|par minute' : '118 demandes par minute, encore fausses', { s: 30, f: '#ff9db0', max: tel ? 400 : 580 }), 'stamp')
          + IN(cx, tel ? 666 : 370, k.soir, chip('Le soir le plus chargé de l’année', JA, 21), 'pop'))
        + fondu(k.declare - 0.3, k.coupe - 0.3,
          IN(cx, tel ? 210 : 170, k.declare - 0.2, gyro(0, 0, tel ? 2 : 2.2), 'pop')
          + IN(cx, tel ? 370 : 290, k.declare, boite(tel ? 420 : 540, 110, { bord: RG }) + bande(-(tel ? 180 : 240), -62, tel ? 360 : 480, 16) + T(0, 14, 'INCIDENT déclaré', { s: tel ? 38 : 46, f: '#ff9db0', w: 900 }), 'stamp')
          + IN(cx, tel ? 500 : 420, k.apres - 0.4, chip('On comprendra après', CY, 28), 'rise'))
        + fondu(k.coupe - 0.3, null,
          IN(cx, tel ? 98 : 94, k.coupe, chip('Que coupe-t-on ?', JA, 28), 'stamp', { z: k.petit })
          + IN(cx, tel ? 98 : 94, k.petit, chip(tel ? 'Le plus petit robinet' : 'On ferme le plus petit robinet', VE, 28), 'stamp')
          + ligne(tel ? 220 : 210) + ligne(tel ? 470 : 390)
          + IN(tel ? 100 : 220, tel ? 220 : 210, k.coupe + 0.2, `<g data-id="vh">${vanne(40)}</g>`, 'pop') + IN(tel ? 100 : 220, tel ? 470 : 390, k.coupe + 0.4, vanne(40, '#5cf0b8'), 'pop')
          + IN(tel ? 320 : 560, tel ? 220 : 210, k.horaires - 0.2, boite(tel ? 270 : 340, 100, { bord: JA }) + T(0, -6, 'Les horaires', { s: 25, f: JA }) + fondu(k.ecrite - 0.3, null, T(0, 30, 'réponse écrite d’avance', { s: 20, max: tel ? 244 : 310 })), 'pop')
          + IN(tel ? 320 : 560, tel ? 470 : 390, k.reserv - 0.2, boite(tel ? 270 : 340, 100, { bord: VE }) + T(0, -6, 'Les réservations', { s: 25, f: VE }) + T(0, 30, 'continuent', { s: 22 }), 'pop')
          + fondu(k.reserv, null, many(6, (i) => `<g data-id="r${i}">${C(0, 0, 10, VE, ct(3))}</g>`))
          + IN(cx, tel ? 350 : 300, k.pas, chip(tel ? 'Pas tout l’assistant' : 'Pas tout l’assistant : des centaines de clients attendraient', RG, tel ? 23 : 22), 'pop', { z: k.petit })),
      tick(t, $) {
        for (let i = 0; i < 8; i++) { const p = ((t * 0.28 + i / 8) % 1); pose($, 'p' + i, `translate(${n(lerp(-40, W + 40, p))} ${tel ? 440 : 400}) rotate(${n(Math.sin(t * 3 + i) * 10)})`); }
        for (let i = 0; i < 6; i++) pose($, 'r' + i, `translate(${n(lerp(-40, W + 40, (t * 0.25 + i / 6) % 1))} ${tel ? 536 : 470})`);
        pose($, 'vh', `rotate(${n(pr(t, k.petit + 0.3, 1.2, E.io) * 450)})`);
      },
    };
  };

  /* 19. La parade des suspects, sous le projecteur. */
  plans['Trois suspects'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const toise = many(8, (i) => L(`M0 ${(tel ? 140 : 110) + i * 40}H${W}`, '#8fa0d8', 2, 'opacity=".25"'));
    const pos = (i) => (tel ? [84 + i * 156, 0] : [180 + i * 300, 0]);
    const yb = tel ? 390 : 380, s = tel ? 0.68 : 1;
    const foule = many(9, (i) => gens(-56 + (i % 3) * 56 + (i > 2 ? 10 : 0), -120 + Math.floor(i / 3) * 52, ['#8fdcff', '#ffd98a', '#ffb0c0'][i % 3], 19));
    const papier = `<g transform="translate(0 -92)">${feuille(140, 180)}${texte(0, -54, 'Consigne', 27)}${L('M-46-30h92M-46-6h92M-46 18h70', '#8a6a9a', 6)}${C(-22, 46, 6, O)}${C(22, 46, 6, O)}${L('M-16 68q16-10 32 0', O, 5)}</g>`;
    const meuble = R(-70, -180, 140, 180, U('bois'), `rx="8" ${ct(4)}`) + many(6, (i) => G(-34 + (i % 2) * 68, -150 + Math.floor(i / 2) * 54, R(-28, -22, 56, 44, '#a8683a', `rx="4" ${ct(3)}`) + R(-14, -14, 28, 12, CR) + C(0, 8, 5, JA)));
    const suspect = (i, nom, a, corps) => IN(pos(i)[0], yb, a - 0.1, K(0, 0, s, corps) + G(0, tel ? 34 : 42, chip(nom, BL, tel ? 20 : 23)), 'rise', { z: k.hier - 0.4 });
    const indice = (i, txt, c, a) => IN(pos(i)[0], yb + (tel ? 94 : 96), a, chip(txt, c, 19, { l: tel ? 150 : 250 }), 'stamp', { z: k.hier - 0.4 });
    const dossier = (nom, c) => F('M-56-30v-14q0-6 6-6h34l10 16z', c, ct(3.5)) + R(-56, -34, 112, 74, c, `rx="7" ${ct(3.5)}`) + R(-44, -16, 88, 42, CR, 'rx="4"') + texte(0, 12, nom, 23, { max: 92 });
    return {
      html: local(W, H, sol, { graine: 61 }) + toise
        + fondu(0, k.hier - 0.4, `<g data-id="proj">${F(`M0 40L-110 ${yb}H110Z`, '#fff3c0', 'opacity=".14"')}</g>`)
        + IN(cx, tel ? 100 : 92, k.cause, chip('Maintenant, la cause', JA, 24), 'stamp', { z: k.trois })
        + IN(cx, tel ? 100 : 92, k.trois, chip('Trois suspects', JA, 30), 'stamp', { z: k.dixsept - 0.2 })
        + [[0, k.foule], [1, k.consigne], [2, Math.min(k.trois + 0.6, k.index)]].map(([i, a]) => fondu(0.2, a, G(pos(i)[0], yb, K(0, 0, s, R(-72, -184, 144, 184, '#0a0c24', `rx="14" stroke="${BL}" stroke-width="4" stroke-dasharray="14 10" opacity=".8"`) + T(0, -66, '?', { s: 84, f: BL }))))).join('')
        + suspect(0, 'La foule', k.foule, foule) + suspect(1, tel ? 'La phrase' : 'La consigne', k.consigne, papier) + suspect(2, 'L’index', Math.min(k.trois + 0.6, k.index), meuble)
        + indice(0, tel ? '10 fois|plus de monde' : '10 fois plus de monde', BL, k.dix) + indice(1, tel ? 'partie à 11 h' : 'partie à 11 h', BL, k.onze - 0.4)
        + IN(pos(0)[0], yb - 100 * s, k.rien, ko(tel ? 40 : 50), 'stamp', { z: k.hier - 0.4 }) + IN(pos(1)[0], yb - 100 * s, k.arretees, ko(tel ? 40 : 50), 'stamp', { z: k.hier - 0.4 })
        + IN(cx, tel ? 570 : 520, k.surcharge, chip(tel ? 'Ni erreurs ni lenteurs' : 'Une surcharge laisse des erreurs : ici, rien', RG, tel ? 21 : 21), 'pop', { z: k.consigne })
        + IN(cx, tel ? 570 : 520, k.arretees - 0.6, chip(tel ? 'Réponses justes jusqu’à 17 h' : 'Les réponses justes se sont arrêtées à 17 h', JA, 21), 'pop', { z: k.liste - 0.2 })
        + IN(cx, tel ? 110 : 92, k.dixsept, boite(tel ? 420 : 560, 76, { bord: RG }) + T(0, 10, '17 h : l’index est reconstruit', { s: 27, f: '#ff9db0', max: tel ? 390 : 520 }), 'drop', { z: k.disparu })
        + IN(pos(2)[0], yb - 210 * s, k.index, gyro(0, 0, 0.8), 'pop', { z: k.hier - 0.4 })
        + IN(cx, tel ? 640 : 520, k.liste, chip(tel ? 'La liste des documents|lisibles par Claude' : 'L’index : la liste des documents que Claude peut lire', CY, 20), 'rise', { z: k.hier - 0.4 })
        + fondu(k.hier - 0.4, null,
          IN(tel ? 128 : 260, tel ? 250 : 220, k.hier - 0.2, boite(tel ? 210 : 320, 150, { bord: VE }) + T(0, -22, 'Hier', { s: 24, f: BL }) + T(0, 40, '3 212', { s: 54, f: VE, w: 900 }), 'drop')
          + IN(tel ? 352 : 700, tel ? 250 : 220, k.soir - 0.2, boite(tel ? 210 : 320, 150, { bord: RG }) + T(0, -22, 'Ce soir', { s: 24, f: BL }) + num('n', T(0, 40, '3 212', { s: 54, f: '#ff9db0', w: 900 })), 'drop')
          + many(3, (i) => IN(tel ? 90 + i * 140 : 250 + i * 150, tel ? 470 : 400, k.recettes - 0.5 + i * 0.15, dossier('recettes', '#e59a14'), 'pop'))
          + IN(tel ? 370 : 760, tel ? 590 : 400, k.recettes, `<g data-id="regl">${dossier('règlement', '#3f7bff')}</g>`, 'pop')
          + IN(cx, tel ? 110 : 96, k.disparu, chip(tel ? 'Le dossier du règlement|a disparu' : 'Le dossier du règlement a disparu', RG, tel ? 23 : 26), 'stamp')
          + IN(tel ? 190 : 400, tel ? 660 : 494, k.restait, chip(tel ? 'Reste : des recettes' : 'Claude a répondu avec ce qui restait', JA, 22), 'rise')),
      tick(t, $) {
        const pts = [[0, 1], [k.foule, 0], [k.consigne, 1], [k.dixsept, 2]]; let i = 0; while (pts[i + 1] && t >= pts[i + 1][0]) i++;
        const a = i ? pos(pts[i - 1][1])[0] : cx, p = pr(t, pts[i][0], 0.8, E.io);
        pose($, 'proj', `translate(${n(lerp(a, pos(pts[i][1])[0], p) + Math.sin(t * 2) * 8)} 0)`);
        ecrit($, 'n', Math.round(lerp(3212, 3000, pr(t, k.soir, 1.2, E.io))).toLocaleString('fr-FR').replace(/\u202f/g, ' '));
        const q = pr(t, k.disparu - 0.1, 1.1, E.in); pose($, 'regl', `translate(${n(q * (tel ? 140 : 260))} ${n(-q * 130)}) rotate(${n(q * 200)}) scale(${n(1 - q * 0.6)})`); alpha($, 'regl', 1 - pr(t, k.disparu + 0.7, 0.4, E.lin));
      },
    };
  };

  /* 20. On remet l'index d'hier, et on pose l'alarme qui manquait. */
  plans['L’alerte qui manquait'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const etape = (i, titre, sous, a, c) => { const x = tel ? cx : 180 + i * 300, y = tel ? 200 + i * 150 : 260; return IN(x, y, a, boite(tel ? 400 : 260, tel ? 118 : 200, { bord: c }) + T(0, tel ? -6 : -14, titre, { s: 27, f: c, max: tel ? 360 : 230 }) + T(0, tel ? 32 : 30, sous, { s: 22, max: tel ? 360 : 230 }) + G(tel ? 196 : 100, tel ? -52 : -92, ok(18)), 'drop'); };
    const xa = tel ? 60 : 130, xz = tel ? 420 : 830, yl = tel ? 400 : 330, x5 = lerp(xa, xz, 5 / 100);
    return {
      html: local(W, H, sol, { a: 'v', b: 'j' })
        + fondu(0, k.leon - 0.4,
          etape(0, 'L’index d’hier', 'complet', k.remet, CY) + etape(1, 'On vérifie', '30 conversations', k.trente - 0.3, JA) + etape(2, 'On rouvre', 'petit à petit', k.rouvre - 0.2, VE)
          + tuyau(`M-20 ${tel ? 660 : 450}H${W + 20}`, 24) + IN(cx, tel ? 660 : 450, k.rouvre, `<g data-id="vr">${vanne(36)}</g>`, 'pop'))
        + fondu(k.leon - 0.4, k.alerte - 0.2,
          IN(tel ? 240 : 300, tel ? 690 : 512, k.leon - 0.3, perso('leon', tel ? 260 : 320), 'rise')
          + IN(tel ? 190 : 340, tel ? 416 : 182, k.leon, bulle(tel ? 'Et demain,|ça recommence|pas ?' : 'Et qu’est-ce qui me dit que|demain, ça recommence pas ?', RG, 'g', tel ? 24 : 24), 'pop')
          + IN(tel ? 400 : 760, tel ? 200 : 320, k.leon + 0.5, AMB('bob', 10, 2.2, neon(0, 0, '?', tel ? 110 : 160, JA)), 'pop'))
        + fondu(k.alerte - 0.2, k.sonne - 0.3,
          IN(cx, tel ? 200 : 170, k.alerte - 0.1, `<g data-id="cloche">${K(0, 0, tel ? 1.5 : 1.7, F('M0-34c-24 0-28 22-28 40l-10 18h76l-10-18c0-18-4-40-28-40z', U('jaune'), ct(3)) + C(0, 34, 10, JA, ct(2.5)))}</g>`, 'drop')
          + IN(cx, tel ? 110 : 82, k.alerte, chip('Une alerte toute simple', JA, 24), 'stamp')
          + IN(cx, tel ? 390 : 330, k.seuil - 0.5, boite(tel ? 440 : 640, 110, { bord: RG }) + T(0, -6, 'La liste perd plus', { s: 27 }) + T(0, 32, 'd’un document sur 100 ?', { s: 27, f: '#ff9db0' }), 'pop')
          + IN(cx, tel ? 530 : 456, k.ancienne - 0.2, boite(tel ? 420 : 460, 82, { bord: VE }) + T(0, 10, 'On garde l’ancienne', { s: 31, f: VE }), 'stamp'))
        + fondu(k.sonne - 0.3, null,
          IN(cx, tel ? 110 : 100, k.sonne, chip('Ce soir-là', BL, 24), 'rise')
          + tuyau(`M${xa} ${yl}H${xz}`, 18) + IN(xa, yl, k.sonne, C(0, 0, 14, CR, ct(4)) + G(tel ? 8 : 0, 52, chip('17 h 00', BL, 21)), 'pop')
          + IN(x5, yl - 16, k.sonne + 0.6, L('M0 0V-70', CR, 5) + G(tel ? 82 : 100, -96, boite(tel ? 220 : 240, 92, { bord: VE }) + T(0, -6, '17 h 05', { s: 30, f: VE, w: 900 }) + T(0, 28, 'l’alerte sonne', { s: 20 })), 'drop')
          + fondu(k.tel, null, DRAW(`M${x5} ${yl}H${xz}`, RG, 12, k.tel, 1.4))
          + IN(xz, yl + 16, k.tel + 1, L('M0 0V60', CR, 5) + G(tel ? -96 : -70, 106, boite(tel ? 220 : 260, 92, { bord: RG }) + T(0, -6, '18 h 40', { s: 30, f: '#ff9db0', w: 900 }) + T(0, 28, 'le téléphone sonne', { s: 20 })), 'drop')),
      tick(t, $) {
        pose($, 'vr', `rotate(${n(-pr(t, k.rouvre + 0.3, 2.5, E.io) * 420)})`);
        pose($, 'cloche', `rotate(${n(Math.sin(t * 14) * 10 * (0.35 + 0.65 * (1 - pr(t, k.alerte, 3, E.lin))))})`);
      },
    };
  };

  /* 21. À toi : la question et ses trois gestes. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 650 : 490, cx = W / 2;
    const rw = tel ? 444 : 720, ry = (i) => (tel ? 342 + i * 106 : 262 + i * 80);
    const ico = [loupe(), vanne(30), feuille(44, 54) + L('M-12-10h24M-12 4h24M-12 18h14', '#8a6a9a', 4)];
    const txt = [tel ? '1. Chercher|la cause exacte' : '1. Chercher la cause exacte', tel ? '2. Couper l’outil,|puis revenir à hier' : '2. Couper l’outil, puis revenir à hier', tel ? '3. Ajouter « sois|plus prudent »' : '3. Ajouter « sois plus prudent »'];
    const rangee = (it, i) => IN(cx, ry(i), it.a, boite(rw, tel ? 98 : 72, { bord: BL }) + G(-rw / 2 + 44, 0, K(0, 0, i ? (i === 1 ? 0.8 : 0.85) : 0.6, ico[i])) + T(24, tel ? -5 : 9, txt[i], { s: tel ? 23 : 26, max: rw - 150 }), 'gauche')
      + (it.on != null ? IN(cx, ry(i), it.on, R(-rw / 2, -(tel ? 49 : 36), rw, tel ? 98 : 72, 'none', `rx="16" stroke="${VE}" stroke-width="7"`) + G(rw / 2 - 34, 0, ok(24)), 'stamp') : '') + (it.mal != null ? IN(cx + rw / 2 - 34, ry(i), it.mal, ko(22), 'stamp') : '');
    return {
      html: local(W, H, sol, { a: 'r', b: 'c' })
        + G(0, tel ? 718 : 540, `<g data-id="mont">${eau(W, H)}</g>`)
        + IN(cx, tel ? 96 : 92, 0, chip('À toi', JA, 30), 'stamp')
        + IN(cx, tel ? 192 : 166, k.agent, boite(tel ? 444 : 720, tel ? 112 : 76, { bord: RG }) + (tel ? T(0, -10, 'Mauvais remboursements', { s: 25 }) + fondu(k.continue, null, T(0, 28, 'depuis 20 min, et ça continue', { s: 22, f: '#ff9db0' })) : T(0, 9, 'Mauvais remboursements depuis 20 min, et ça continue', { s: 27, max: 660 })), 'drop')
        + items.map((it, i) => fondu(0.2, it.a + 0.3, R(cx - rw / 2, ry(i) - (tel ? 49 : 36), rw, tel ? 98 : 72, '#0a0c24', `rx="16" stroke="${BL}" stroke-width="3" stroke-dasharray="12 10" opacity=".7"`) + T(cx, ry(i) + 10, String(i + 1), { s: 30, f: BL }))).join('') + items.map(rangee).join('')
        + IN(tel ? cx : 780, tel ? 262 : 96, k.version, chip('Nouvelle version ce matin', JA, 19), 'pop', { z: tel ? k.joint : null })
        + IN(cx, tel ? 650 : 506, k.joint - 0.3, chip(tel ? 'Chercher d’abord : l’eau monte' : 'Chercher la cause d’abord : on étudie le joint, l’eau monte', CY, tel ? 21 : 22), 'rise', { z: k.phrase - 0.2 })
        + IN(cx, tel ? 650 : 506, k.phrase, chip(tel ? 'Une phrase sans test :|le début de l’histoire' : 'Une phrase sans test : c’est ainsi que l’histoire a commencé', RG, tel ? 21 : 22), 'stamp'),
      tick(t, $) { pose($, 'mont', `translate(0 ${n(-pr(t, k.agent, k.joint + 3 - k.agent, E.lin) * (tel ? 20 : 24))})`); },
    };
  };

  /* 22. À retenir : la même panne, un mois plus tard, à peine une goutte ; puis la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 480, cx = W / 2;
    const cols = 20, dx = tel ? 21 : 26, x0 = cx - (cols - 1) * dx / 2, y0 = tel ? 410 : 340;
    const clients = many(100, (i) => gens(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * 26, '#4a4a78', 7));
    const rouges = many(5, (i) => gens(x0 + i * dx, y0, '#ff5c72', 8.5));
    const regle = [[k.coupe, '1', 'Coupe l’eau', 'd’abord', RG, vanne(46, '#e81f3c', 'vf')], [k.joint, '2', 'Cherche le joint', 'ensuite', CY, loupe()], [k.ferme, '3', 'Referme', 'quand ça ne peut plus|revenir en silence', VE, F('M0-34c-24 0-28 22-28 40l-10 18h76l-10-18c0-18-4-40-28-40z', U('jaune'), ct(4)) + C(0, 34, 10, JA, ct(3))]];
    return {
      html: local(W, H, sol, { a: 'v', b: 'c' })
        + fondu(0, k.retiens - 0.3,
          IN(cx, tel ? 96 : 92, k.mois - 0.2, chip('Un mois plus tard', BL, 26), 'drop', { z: k.cinq })
          + IN(cx, tel ? 96 : 92, k.cinq, chip('Chez 5 clients sur 100', JA, 26), 'stamp')
          + clients + fondu(k.derape, null, rouges)
          + IN(tel ? 120 : 220, tel ? 220 : 196, k.alarme - 0.2, boite(tel ? 210 : 260, 150, { bord: JA }) + T(0, -20, 'Alarme', { s: 25, f: JA }) + fondu(k.quatre - 0.2, null, T(0, 40, '4 min', { s: 50, w: 900 })), 'drop')
          + IN(tel ? 360 : 500, tel ? 220 : 196, k.inter - 0.3, boite(tel ? 210 : 240, 170, { bord: RG }) + G(0, 0, stop(62, 'cal')), 'pop')
          + IN(tel ? 240 : 780, tel ? 690 : 318, k.virginie - 0.3, perso('virginie', tel ? 130 : 180), 'rise')
          + IN(tel ? 300 : 800, tel ? 600 : 136, k.virginie + 0.4, chip(tel ? 'Prévenue|le lendemain' : 'Prévenue le lendemain', VE, 20), 'pop'))
        + fondu(k.retiens - 0.3, null,
          IN(cx, tel ? 100 : 100, k.retiens, neon(0, 8, 'La règle', tel ? 44 : 50, JA), 'stamp')
          + regle.map(([a, no, titre, sous, c, ico], i) => { const x = tel ? cx : 180 + i * 300, y = tel ? 220 + i * 166 : 310; return IN(x, y, a - 0.2, boite(tel ? 440 : 280, tel ? 150 : 320, { bord: c }) + G(tel ? -150 : 0, tel ? 0 : -50, ico) + T(tel ? 62 : 0, tel ? -14 : 60, titre, { s: 28, f: c, max: tel ? 280 : 250 }) + T(tel ? 62 : 0, tel ? 24 : 98, sous, { s: tel ? 21 : 22, max: tel ? 280 : 250 }), 'rise') + IN(tel ? x - 210 : x - 120, y - (tel ? 62 : 148), a - 0.2, C(0, 0, 22, c, ct(4)) + T(0, 9, no, { s: 26, w: 900, f: '#0e0a24' }), 'pop'); }).join('')),
      tick(t, $) {
        const p = pr(t, k.inter, 0.25, E.in); pose($, 'cal', `translate(0 ${n(p * 5)}) scale(${(1 - p * 0.05).toFixed(3)})`);
        pose($, 'vf', `rotate(${n(pr(t, k.coupe, 1.2, E.io) * 450)})`);
      },
    };
  };

  /* Un titre trop long, coupé à l'espace le plus proche du milieu. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  /* 23. Trois vannes pour aller plus loin, cliquables. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 740, sol = tel ? 650 : 490;
    const ico = [loupe(), F('M0-34c-24 0-28 22-28 40l-10 18h76l-10-18c0-18-4-40-28-40z', U('jaune'), ct(4)) + C(0, 34, 10, JA, ct(3)), vanne(30, '#5cf0b8')];
    return {
      html: local(W, H, sol, { a: 'j', b: 'c' }) + tuyau(`M${W / 2} 90V${sol - 20}`, 30) + gyro(tel ? 60 : 100, tel ? 640 : 480, 0.8)
        + IN(W / 2, tel ? 130 : 104, 0, boite(tel ? 420 : 520, 76, { bord: JA }) + T(0, 11, 'Pour aller plus loin', { s: 32, f: JA }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 272 : 214) + i * (tel ? 138 : 106), x.a, `<a href="#/m/${x.vers}">${boite(w, tel ? 120 : 92, { bord: [JA, RG, VE][i] })}${G(-w / 2 + 52, 0, K(0, 0, 0.75, ico[i]))}${T(20, tel ? -20 : -8, x.quoi, { s: 19, w: 600, f: '#c9d0f0', max: w - 160 })}${T(20, tel ? (x.titre.length > 26 ? 10 : 20) : 24, tel && x.titre.length > 26 ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, max: w - 160 })}${T(w / 2 - 34, 12, '›', { s: 42, f: JA })}</a>`, i % 2 ? 'droite' : 'gauche')).join(''),
    };
  };

  /* Un voile sous les titres des chapitres, et le volet rayé qui passe d'un plan au suivant. */
  const dessus = () => ({ html: `<linearGradient id="ic-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#080a26" stop-opacity=".92"/><stop offset="1" stop-color="#080a26" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="1000" height="64" fill="url(#ic-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-60, W + 60, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-70, -10, 44, H + 20, '#ff2f4f', 'opacity=".2"') + R(-26, -10, 52, H + 20, U('ru'), ct(5)) + G(0, H * 0.5, vanne(46)); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
    g.lastChild.firstChild.setAttribute('transform', `rotate(${n(x * 1.2)})`);
  }

  FM.films.incidents = { defs, plans, dessus, passage, dur: 0.8 };
})();
