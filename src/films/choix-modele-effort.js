/* « Choisir le modèle et l'effort », film « la séance de réglage » : le studio du décor de la leçon, mousse acoustique, laiton, bois et cadrans.
   Chaque idée est un appareil qu'on manipule (potard d'effort, vumètres, chronomètre p95, tranches, limiteur, bandes), et la cuisine de l'hôtel y est jouée par les cuisiniers. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#cm-${id})`;
  const INK = '#070a14', NU = '#131c34', CR = '#fbf1d8', OR = '#ffc24a', VE = '#5fd9a8', RG = '#f2536a', OG = '#ff8a4a', TQ = '#6fe6f2', RO = '#f58ade', JA = '#ffdf5e', BU = '#b9c6e4';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="cm-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="cm-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const carreau = (x, y, k) => R(x, y, 76, 76, '#131d38', 'rx="5"') + many(4, (i) => (k % 2 ? R(x + 4 + i * 18, y + 3, 9, 70, '#27355a', 'rx="4"') + R(x + 13 + i * 18, y + 3, 5, 70, '#070c1a') : R(x + 3, y + 4 + i * 18, 70, 9, '#27355a', 'rx="4"') + R(x + 3, y + 13 + i * 18, 70, 5, '#070c1a')));
  const defs = lg('alu', ['#f4f7ff', '#aab6d0', '#6b7794']) + lg('bois', ['#b8713c', '#7a4222', '#43210f']) + lg('or', ['#7a5214', '#ffe6a6', '#c8932f', '#5f3f0e'], 1, 0) + lg('face', ['#fff8e6', '#e4d0a4']) + lg('plan', ['#222a48', '#3a466e', '#222a48']) + lg('acier', ['#8ea0bd', '#3d4a68', '#1a2138']) + lg('mur', ['#1c2a4a', '#0d1428']) + lg('cuir', ['#8a4a32', '#4a2218'])
    + halo('chaud', '#ffc48a', 0.55) + halo('bleu', '#5f8fff', 0.45) + halo('rouge', '#ff4d66', 0.75) + halo('vert', '#6ee49a', 0.7)
    + `<pattern id="cm-mousse" width="160" height="160" patternUnits="userSpaceOnUse">${carreau(2, 2, 0) + carreau(82, 2, 1) + carreau(2, 82, 1) + carreau(82, 82, 0)}</pattern>`;

  /* ---------- Les matières du studio ---------- */
  const vis = (x, y) => C(x, y, 5, U('or'), ct(2)) + L(`M${x - 2.5} ${y + 2.5}l5-5`, '#3a2606', 1.6);
  /* Un panneau de laiton à face crème, centré. */
  const plaquette = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, INK, 'rx="14" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('or'), `rx="14" ${ct(3)}`) + R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, o.f || U('face'), `rx="9" stroke="${INK}" stroke-width="2"`) + (o.sans ? '' : [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (w / 2 - 14), b * (h / 2 - 14))).join(''));
  /* Un écran de régie, sombre, cerclé d'acier. */
  const ecran = (w, h, c = '#8ea0bd') => R(-w / 2 + 6, -h / 2 + 8, w, h, INK, 'rx="14" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('acier'), `rx="14" ${ct(3)}`) + R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, NU, `rx="9" stroke="${c}" stroke-width="2.5"`);
  /* Une étiquette de ruban, comme sur les tranches. « | » passe à la ligne. */
  const ruban = (txt, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 30, h = li.length * s * 1.18 + s * 0.65; return R(-l / 2 + 4, -h / 2 + 5, l, h, INK, 'rx="7" opacity=".45"') + R(-l / 2, -h / 2, l, h, o.f || CR, `rx="7" stroke="${o.c || INK}" stroke-width="3"`) + T(0, -h / 2 + s * 1.18, txt, { s, f: o.tf || NU, w: 800, max: l - 16 }); };
  /* Le terme officiel, gravé. */
  const terme = (mot, sous, l, s = 38) => { const li = String(sous).split('|'), h = s + 44 + li.length * 25; return plaquette(l, h) + T(0, -h / 2 + s + 12, mot, { s, f: NU, w: 900, max: l - 44 }) + T(0, -h / 2 + s + 44, sous, { s: 20, f: '#7a4a18', w: 700, max: l - 40 }); };
  const ampoule = (c, r = 9) => C(0, 0, r * 2.6, U(c === RG ? 'rouge' : 'vert')) + C(0, 0, r, c, ct(2.5)) + C(-r * 0.3, -r * 0.3, r * 0.3, '#fff', 'opacity=".8"');
  const pt = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
  const arc = (r, a, b) => { const [x0, y0] = pt(r, a), [x1, y1] = pt(r, b); return `M${n(x0)} ${n(y0)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${n(x1)} ${n(y1)}`; };
  /* Le potard d'effort : cinq crans. L'aiguille (data-id) tourne ; cran 0 à 4 → -90°, -45°, 0°, 45°, 90°. */
  const CRANS = ['low', 'medium', 'high', 'xhigh', 'max'], COL = [VE, '#b8e066', OR, OG, RG];
  const potard = (id, r = 120) => C(6, 10, r, INK, 'opacity=".4"') + C(0, 0, r, U('or'), ct(3.5)) + C(0, 0, r - 12, NU, ct(3))
    + CRANS.map((nom, i) => { const a = 180 + i * 45, [x, y] = pt(r + 24, a); return L(arc(r - 24, a - 19, a + 19), COL[i], 14) + `<g data-id="${id}-n${i}">${T(x, y + 7, nom, { s: 22, f: COL[i], w: 900 })}</g>`; }).join('')
    + C(0, 0, r * 0.5, U('acier'), ct(3)) + many(24, (i) => { const [x0, y0] = pt(r * 0.42, i * 15), [x1, y1] = pt(r * 0.49, i * 15); return L(`M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`, INK, 3.5); }) + C(0, 0, r * 0.36, U('face'), ct(3))
    + `<g data-id="${id}">${F(`M-11 0L0 ${-(r - 32)}L11 0Z`, '#c8303c', ct(3))}</g>` + C(0, 0, 15, U('or'), ct(3));
  const tourne = ($, id, cran) => { const a = $(id); if (a) a.setAttribute('transform', `rotate(${n(-90 + cran * 45)})`); for (let i = 0; i < 5; i++) { const g = $(`${id}-n${i}`); if (g) g.setAttribute('opacity', Math.abs(cran - i) < 0.5 ? 1 : 0.4); } };
  /* L'heure des étapes → la position, en glissant. */
  const suit = (t, etapes, d = 0.6) => etapes.reduce((v, [a, x]) => lerp(v, x, pr(t, a - 0.15, d, E.io)), etapes[0][1]);
  /* Un vumètre à aiguille, centré ; l'aiguille (data-id) va de -50° à 50°. */
  const vu = (id, w = 200, legende = '') => { const h = w * 0.62, r = w * 0.4; return plaquette(w, h, { sans: true }) + G(0, h * 0.28, L(arc(r, 220, 300), '#3a2c14', 3) + L(arc(r, 292, 320), '#c8303c', 7) + many(9, (i) => { const [x0, y0] = pt(r, 220 + i * 12.5), [x1, y1] = pt(r + 9, 220 + i * 12.5); return L(`M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`, '#3a2c14', 2); }) + `<g data-id="${id}">${L(`M0 0V${-r - 4}`, NU, 3.5)}</g>` + C(0, 0, 9, U('acier'), ct(2.5))) + (legende ? T(0, h * 0.4, legende, { s: 19, f: NU, w: 900 }) : ''); };
  const aiguille = ($, id, v, t = 0) => { const a = $(id); if (a) a.setAttribute('transform', `rotate(${n(lerp(-48, 48, cl(v)) + Math.sin(t * 7 + v * 9) * 1.2)})`); };
  /* Une tranche de la table : nom du modèle et curseur. */
  const MODS = { Haiku: TQ, Sonnet: JA, Opus: OG, Fable: RO };
  const tranche = (nom, w, h, pos = 0.5) => R(-w / 2 + 5, -h / 2 + 7, w, h, INK, 'rx="12" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('plan'), `rx="12" ${ct(3)}`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, 8, MODS[nom], 'rx="4"') + R(-4, -h / 2 + 30, 8, h - 90, INK, 'rx="4"') + many(7, (i) => L(`M-22 ${-h / 2 + 36 + i * ((h - 104) / 6)}h12M10 ${-h / 2 + 36 + i * ((h - 104) / 6)}h12`, BU, 1.6, 'opacity=".5"'))
    + G(0, -h / 2 + 30 + (h - 90) * (1 - pos), R(-24, -12, 48, 24, U('alu'), `rx="5" ${ct(2.5)}`) + L('M-18 0h36', MODS[nom], 5)) + R(-w / 2 + 8, h / 2 - 40, w - 16, 30, CR, `rx="5" ${ct(2)}`) + T(0, h / 2 - 18, nom, { s: 20, f: NU, w: 900, max: w - 20 });
  /* Un croisillon de ruban rouge, pour barrer. */
  const barre = (w = 120, h = 160) => L(`M${-w / 2} ${-h / 2}L${w / 2} ${h / 2}M${w / 2} ${-h / 2}L${-w / 2} ${h / 2}`, INK, 20) + L(`M${-w / 2} ${-h / 2}L${w / 2} ${h / 2}M${w / 2} ${-h / 2}L${-w / 2} ${h / 2}`, RG, 13);
  /* L'assiette, le dossier, l'enveloppe. */
  const assiette = (rate) => EL(0, 8, 42, 12, INK, 'opacity=".35"') + EL(0, 0, 42, 17, '#f4f0ff', ct(3)) + EL(0, -2, 28, 10, '#d9d4f0') + (rate ? F('M-18-2q2-20 14-16 6-12 16-2 14 0 10 18z', '#4a3a34', ct(3)) + AMB('bob', 3, 1.4, L('M-6-24q-8-10 0-18M8-22q-8-10 0-18', '#cfc8e0', 3)) : F('M-18-2q4-22 20-20t16 20z', OG, ct(3)) + C(2, -18, 5, VE, ct(2)) + C(-8, -8, 4, RG));
  const dossier = (c = CR, coche = '') => R(-23, -30, 46, 60, c, `rx="5" ${ct(3)}`) + L('M-13-14h26M-13-2h26M-13 10h16', '#8a7a5a', 3) + (coche === 'ko' ? G(12, 20, ko(13)) : coche === 'ok' ? G(12, 20, ok(13)) : '');
  /* Un personnage, les pieds en (0,0), avec son nom. */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, -4, ruban(nom, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  /* Une bulle, le bec en (0,0). */
  const bulle = (txt, cote = 'g', s = 21) => FM.bulle(txt, '#c8932f', cote, s, { fond: CR });
  const calc = (w, lignes, s = 24) => { const h = lignes.length * (s + 16) + 26; return ecran(w, h) + lignes.map(([txt, a, c], i) => IN(0, -h / 2 + 36 + i * (s + 16), a, T(0, 0, txt, { s, f: c || CR, w: 800, max: w - 36 }), 'gauche')).join(''); };

  /* ================= La régie, en permanence ================= */
  const SOL = (tel) => (tel ? 640 : 468);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), r = des(7);
    const vus = many(tel ? 8 : 16, (i) => many(7, (j) => `<rect data-id="led${i}-${j}" x="${30 + i * 56 + (tel ? 0 : 6)}" y="${sol + (tel ? 66 : 58) - j * 7}" width="26" height="4.5" rx="2" fill="${j > 4 ? RG : j > 3 ? OR : VE}"/>`));
    const boutons = many(tel ? 8 : 16, (i) => G(43 + i * 56 + (tel ? 0 : 6), sol + (tel ? 40 : 30) - 4, C(2, 3, 11, INK, 'opacity=".5"') + C(0, 0, 11, U('acier'), ct(2)) + `<g data-id="b${i}">${L('M0 0V-9', [RG, CR, OR, TQ][i % 4], 3)}</g>`));
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + R(-10, 60, W + 20, sol - 60, 'url(#cm-mousse)', 'opacity=".5"')
        + `<g opacity=".6">${(tel ? [[-18, 70, 0.62], [418, 70, 0.62]] : [[14, 78, 0.9], [856, 78, 0.9]]).map(([x, y, e]) => K(x, y, e, R(6, 7, 100, 158, INK, 'rx="12" opacity=".5"') + R(0, 0, 100, 158, U('plan'), `rx="12" ${ct(3)}`) + L('M10 7H90', '#9fb4e0', 2.5, 'opacity=".6"') + C(50, 38, 22, U('acier'), ct(3)) + C(50, 38, 8, U('alu')) + C(50, 108, 40, U('alu'), ct(3)) + C(50, 108, 34, '#0a0d18') + `<g data-id="hp">${C(50, 108, 27, U('acier'), ct(2.5))}${C(50, 108, 11, U('alu'), ct(2))}</g>` + C(86, 16, 3.5, '#6ee49a'))).join('')}</g>`
        + [0, W - 14].map((x) => R(x, 56, 14, sol - 70, U('bois'), ct(2.5)) + [90, sol / 2, sol - 50].map((y) => vis(x + 7, y)).join('')).join('')
        + `<g data-id="h1">${C(0, 0, 300, U('bleu'))}</g><g data-id="h2">${C(0, 0, 280, U('chaud'))}</g>`
        + R(-10, sol - 16, W + 20, 14, U('bois'), ct(2.5)) + L(`M-10 ${sol - 14}H${W + 10}`, '#f0b884', 2, 'opacity=".7"')
        + R(-10, sol - 2, W + 20, H - sol + 12, U('plan'), ct(3)) + vus + boutons
        + R(-10, H - (tel ? 0 : 6), W + 20, 20, U('cuir'))
        + many(22, () => `<circle cx="${n(r() * W)}" cy="${n(70 + r() * (sol - 100))}" r="${n(1 + r() * 1.5)}" fill="#ffe6b0" opacity="${(0.1 + r() * 0.25).toFixed(2)}"/>`),
      tick(t, $, { k }) {
        const hp = $('hp'); if (hp) hp.setAttribute('opacity', (0.85 + 0.15 * Math.sin(t * 9)).toFixed(2));
        $('h1').setAttribute('transform', `translate(${n(W * 0.12 + Math.sin(t * 0.11) * 60)} ${n(sol * 0.55)})`);
        $('h2').setAttribute('transform', `translate(${n(W * 0.9 + Math.cos(t * 0.09) * 60)} ${n(sol * 0.45)})`);
        for (let i = 0; i < (tel ? 8 : 16); i++) { const niv = 2.5 + 2 * Math.sin(t * 5.1 + i * 1.7) * Math.sin(t * 1.3 + i) + Math.sin(t * 11 + i * 3); for (let j = 0; j < 7; j++) { const e = $(`led${i}-${j}`); if (e) e.setAttribute('opacity', j <= niv ? 0.9 : 0.14); } const b = $('b' + i); if (b) b.setAttribute('transform', `rotate(${n(((i * 67 + k * 43) % 240) - 120)})`); }
      },
    };
  }

  const plans = {};

  /* 1. La belle économie, et le mois d'après. */
  plans['Une belle économie'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.mois - 0.3, z2 = k.alors - 0.3;
    const pile = many(9, (i) => G((i % 2) * 8 - 4, -i * 22, `<g data-id="p${i}" opacity="0">${R(-52, -20, 104, 20, i % 3 ? CR : '#ffd0b8', `rx="4" ${ct(2.5)}`)}${L('M-40-10h60', '#8a7a5a', 2.5)}</g>`));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + qui(tel ? 110 : 150, sol, tel ? 160 : 190, 0.2, 'robot', '', { fx: 'rise' }) + IN(tel ? 110 : 150, tel ? 450 : 248, k.claude, ruban('Claude', 22), 'pop')
        + IN(tel ? 330 : 480, tel ? 126 : 112, k.dix - 0.3, ecran(tel ? 260 : 300, 100, TQ) + `<g data-id="compte">${T(0, -2, '0', { s: 46, f: TQ, w: 900 })}</g>` + T(0, 32, 'demandes par mois', { s: 20, f: BU }), 'pop')
        + `<g data-id="vols">${many(5, (i) => `<g data-id="env${i}">${R(-24, -16, 48, 32, CR, `rx="4" ${ct(2.5)}`)}${L('M-23-14L0 3 23-14', INK, 2.5)}</g>`)}</g>`
        + qui(tel ? 350 : 800, sol, tel ? 170 : 200, k.albert - 0.4, 'albert', '', { fx: 'droite' })
        + IN(tel ? 346 : 750, sol - (tel ? 178 : 208), k.albert + 0.1, bulle(tel ? 'Un modèle 10×|moins cher !' : 'Un modèle 10× moins cher !', 'd', tel ? 22 : 24), 'pop', { z: k.facture - 0.2 })
        + IN(tel ? 240 : 480, tel ? 238 : 256, k.facture - 0.2, vu('v1', 210, 'la facture / mois'), 'pop')
        + IN(tel ? 160 : 400, tel ? 338 : 356, k.facture, ruban('200 $', 30, { tf: '#5a3a9a' }), 'pop') + IN(tel ? 320 : 560, tel ? 338 : 356, k.vingt, ruban('20 $', 30, { tf: '#0a7a62' }), 'stamp')
        + qui(tel ? 240 : 620, sol, tel ? 130 : 150, k.ravie - 0.3, 'virginie', '', { fx: 'rise' }) + IN(tel ? 300 : 664, sol - (tel ? 130 : 150), k.ravie, bulle('Ravie !', 'g', 22), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(tel ? 240 : 480, tel ? 104 : 96, k.mois - 0.2, ruban('Un mois plus tard', 28), 'stamp')
        + qui(tel ? 130 : 300, sol, tel ? 180 : 210, k.mois, 'employe', '') + IN(tel ? 130 : 300, tel ? 424 : 230, k.croule - 0.2, ruban('Service client :|un renfort !', 22, { c: RG }), 'pop', { z: k.trompait - 0.3 })
        + G(tel ? 350 : 620, sol - 20, pile) + IN(tel ? 340 : 620, tel ? 370 : 212, k.refaire, ruban('à refaire', 24, { f: RG, tf: '#fff' }), 'stamp', { z: k.trompait - 0.3 })
        + IN(tel ? 240 : 480, tel ? 186 : 186, k.trompait - 0.2, ecran(tel ? 440 : 600, 110, RG) + many(10, (i) => G((i - 4.5) * (tel ? 41 : 56), 6, K(0, 0, tel ? 0.74 : 0.9, `<g data-id="d${i}">${dossier()}</g>` + (i === 6 ? `<g data-fx="stamp" data-a="${k.erreur - 0.6}">${dossier('#ffb0b8', 'ko')}</g>` : '')))), 'pop')
        + IN(tel ? 240 : 480, tel ? 272 : 276, k.trompait + 0.4, ruban('1 erreur sur 10', 28, { tf: '#c8203c' }), 'stamp')
        + IN(tel ? 240 : 465, tel ? 340 : 424, k.main - 0.3, ruban(tel ? 'Reprise à la main,|une par une' : 'Reprise à la main, une par une', 22), 'rise') + '</g>'
        + IN(W / 2, tel ? 300 : 240, k.alors - 0.1, plaquette(tel ? 430 : 640, 180) + T(0, -12, tel ? 'Combien a coûté|l’économie ?' : 'Combien a coûté l’économie ?', { s: tel ? 40 : 42, f: NU, w: 900, max: tel ? 390 : 590 }) + G(0, 56, piece(18)), 'stamp')
        + IN(tel ? 240 : 480, tel ? 530 : 420, k.alors + 0.3, T(0, 0, '?', { s: 90, f: OR, w: 900 }), 'drop'),
      tick(t, $) {
        const c = $('compte'); if (c) c.firstChild.textContent = String(Math.round((10000 * pr(t, k.dix - 0.2, 1.4, E.out)) / 100) * 100).replace(/\B(?=(\d{3})+$)/, '\u00a0');
        for (let i = 0; i < 5; i++) { const e = $('env' + i); if (!e) continue; const p = ((t * 0.34 + i / 5) % 1); e.setAttribute('transform', `translate(${n(lerp(W + 40, tel ? 150 : 200, p))} ${n((tel ? 520 : 390) - Math.sin(p * Math.PI) * (tel ? 130 : 160))}) rotate(${n(Math.sin(p * 9) * 12)})`); e.style.opacity = p > 0.93 || t > k.albert - 0.3 ? 0 : 1; }
        aiguille($, 'v1', suit(t, [[0, 0.05], [k.facture, 0.9], [k.vingt, 0.12]]), t);
        for (let i = 0; i < 9; i++) { const e = $('p' + i); if (e) { const p = pr(t, k.croule + i * 0.22, 0.35, E.out); e.setAttribute('transform', `translate(0 ${n((1 - p) * -120)})`); e.setAttribute('opacity', p > 0 ? 1 : 0); } }
      },
    };
  };

  /* 2. Le devis : le prix de l'heure contre le prix de l'assiette réussie. */
  plans['Le devis'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.devis - 0.3, z2 = k.albert - 0.3, x1 = tel ? 124 : 270, x2 = tel ? 356 : 690;
    const ax = (i) => (tel ? 62 + (i % 5) * 89 : 152 + i * 73), ay = (i) => (tel ? 200 + Math.floor(i / 5) * 58 : 172);
    const colonne = (nom, mod, lignes, total, a, at, x) => IN(x, tel ? (x === x1 ? 196 : 418) : 282, a - 0.2, ecran(tel ? 440 : 400, tel ? 200 : 280, MODS[mod]) + G(0, tel ? -68 : -108, ruban(nom, 24, { l: 220 })) + lignes.map(([txt, la], i) => IN(0, (tel ? -22 : -46) + i * (tel ? 34 : 50), la, T(0, 0, txt, { s: tel ? 23 : 26, f: CR, w: 800, max: tel ? 400 : 370 }), 'gauche')).join('') + IN(0, tel ? 66 : 90, at, ruban(total, tel ? 34 : 44, { f: mod === 'Haiku' ? RG : VE, tf: NU }), 'stamp'), 'rise');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + IN(W / 2, tel ? 100 : 94, k.cuisine, ruban('La cuisine de l’hôtel', 26), 'pop', { z: k.revient - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.revient - 0.3}">` + qui(x1, sol, tel ? 180 : 230, k.cuisine, 'chef', '') + qui(x2, sol, tel ? 210 : 260, k.cuisine + 0.4, 'chef', '')
        + IN(x1, tel ? 390 : 176, k.dixeuros - 0.2, ruban('10 € / h', 34, { tf: '#0a7a62' }), 'drop') + IN(x2, tel ? 356 : 150, k.cent - 0.2, ruban('100 € / h', 34, { tf: '#c8203c' }), 'drop') + IN(x1, tel ? 220 : 270, k.imbattable, ok(34), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.revient - 0.3}">` + IN(W / 2, tel ? 106 : 96, k.revient - 0.2, ruban('1 assiette sur 10 revient', 26, { c: RG }), 'stamp')
        + many(10, (i) => IN(ax(i), ay(i), k.revient - 0.2 + i * 0.06, K(0, 0, tel ? 0.88 : 0.78, i === 7 ? `<g data-id="mauvaise">${assiette(true)}</g>` : assiette(false)), 'drop'))
        + IN(tel ? 100 : 270, tel ? 396 : 270, k.plat - 0.2, ruban('un plat neuf', 22), 'pop') + IN(tel ? 280 : 480, tel ? 396 : 270, k.excuses - 0.2, ruban('des excuses', 22), 'pop') + IN(tel ? 240 : 700, tel ? 450 : 270, k.fache - 0.2, ruban('un client fâché', 22, { f: RG, tf: '#fff' }), 'pop')
        + qui(tel ? 360 : 800, sol, tel ? 140 : 160, k.fache - 0.3, 'client', '') + qui(tel ? 100 : 160, sol, tel ? 130 : 150, k.revient, 'chef', '') + '</g></g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 130 : 110, k.devis - 0.1, ruban('Le bon devis', 32), 'stamp')
        + IN(tel ? 240 : 270, tel ? 262 : 270, k.devis + 0.2, plaquette(tel ? 340 : 310, 170) + T(0, -26, 'le prix de l’heure', { s: 26, f: '#7a6a4a', max: 280 }) + G(0, 34, C(0, 0, 28, CR, ct(4)) + L('M0 0V-18M0 0h13', NU, 4)), 'gauche') + IN(tel ? 240 : 270, tel ? 262 : 270, k.reussie - 0.3, barre(200, 110), 'stamp')
        + IN(tel ? 240 : 690, tel ? 470 : 270, k.reussie - 0.2, plaquette(tel ? 400 : 380, tel ? 190 : 200, { f: '#d8ffe8' }) + T(0, -44, 'le prix de|l’assiette réussie', { s: 32, f: NU, w: 900, max: 340 }) + G(0, 56, K(0, 0, 1.1, assiette(false))), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z2}">` + IN(W / 2, tel ? 78 : 88, k.albert, ruban(tel ? 'Un raté = 1,50 $ de reprise' : 'Un dossier raté = 1,50 $ de reprise', tel ? 22 : 26), 'pop', { z: k.terme - 0.3 })
        + IN(W / 2, tel ? 300 : 280, k.albert + 0.4, ecran(tel ? 360 : 420, 220, RG) + G(-90, -10, K(0, 0, 2, dossier(CR, 'ko'))) + IN(80, -30, k.reprise - 0.3, K(0, 0, 2.2, piece(18)), 'drop') + IN(80, 58, k.reprise, T(0, 0, '1,50 $', { s: 42, f: '#ff9aa8', w: 900 }), 'stamp'), 'pop', { z: k.petit - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.terme - 0.3}">` + colonne('Petit modèle', 'Haiku', [['modèle : 20 $', k.petit + 0.5], ['1 000 reprises : 1 500 $', k.mille]], '1 520 $', k.petit, k.total1 - 0.2, x1 === 124 ? x1 : 262)
        + colonne('Grand modèle', 'Opus', [['modèle : 200 $', k.grand + 0.5], ['300 reprises : 450 $', k.trois]], '650 $', k.grand, k.total2 - 0.2, tel ? 356 : 698)
        + IN(W / 2, tel ? 634 : 450, k.double - 0.2, ruban(tel ? 'Le moins cher :|plus du double' : 'Le moins cher coûtait plus du double', tel ? 24 : 28, { c: RG, tf: '#c8203c' }), 'stamp') + '</g>'
        + IN(W / 2, tel ? 260 : 240, k.terme - 0.1, terme('Cost per successful task', 'le coût par tâche réussie, échecs compris', tel ? 450 : 720, tel ? 34 : 48), 'stamp')
        + IN(W / 2, tel ? 470 : 400, k.terme + 0.5, G(-70, 0, K(0, 0, 1.3, assiette(false))) + G(60, -6, ok(30)), 'pop') + '</g>',
      tick(t, $) { const m = $('mauvaise'); if (m) { const p = pr(t, k.revient + 0.5, 0.7, E.out); m.setAttribute('transform', `translate(0 ${n(p * (tel ? 34 : 42))}) scale(${n(1 + p * 0.35)})`); } },
    };
  };
  /* Sur téléphone, les colonnes du devis sont l'une sous l'autre : même axe. */
  const devis = plans['Le devis'];
  plans['Le devis'] = (c) => { const s = devis(c); if (c.tel) s.html = s.html.replace(/translate\((124|356) (196|418)\)/g, 'translate(240 $2)'); return s; };

  /* 3. Le client attend : le chronomètre p95 et les quatre tranches. */
  plans['Le client attend'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 150 : 190, cy = tel ? 232 : 262, R0 = tel ? 92 : 118;
    const deg = (s) => -90 + (s / 10) * 360;
    const chrono = R(-14, -R0 - 26, 28, 30, U('or'), `rx="6" ${ct(3)}`) + C(8, 12, R0, INK, 'opacity=".4"') + C(0, 0, R0, U('or'), ct(3.5)) + C(0, 0, R0 - 14, U('face'), ct(3))
      + `<g data-id="rouge">${L(arc(R0 - 30, deg(3), 268), '#d8404e', 20, 'opacity=".85"')}</g>` + many(40, (i) => { const [x0, y0] = pt(i % 4 ? R0 - 22 : R0 - 30, i * 9 - 90), [x1, y1] = pt(R0 - 17, i * 9 - 90); return L(`M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`, '#3a2c14', i % 4 ? 2 : 3.5); })
      + T(0, -R0 * 0.28, 'p95', { s: 28, f: '#4a3716', w: 900 }) + `<g data-id="secs">${T(0, R0 * 0.46, '0 s', { s: 34, f: '#a8202c', w: 900 })}</g>` + `<g data-id="trot">${L(`M0 10V${-R0 + 30}`, NU, 7)}</g>` + C(0, 0, 11, NU);
    const noms = ['Fable', 'Opus', 'Haiku', 'Sonnet'], a = [k.fable, k.opus, k.haiku, k.sonnet], out = [k.neuf + 1, k.opus + 1.8, k.faux + 1.4], val = ['9 s', '3,9 s', 'pas assez|juste', '2 s'], h = tel ? 230 : 250, w = tel ? 106 : 112;
    const tx = (i) => (tel ? 69 + i * 114 : 420 + i * 136), ty = tel ? 496 : 310;
    return {
      html: IN(cx, cy, k.toujours - 0.5, chrono, 'pop')
        + IN(tel ? 360 : 636, tel ? 120 : 106, k.toujours - 0.2, ruban(tel ? 'Toujours|le meilleur ?' : 'Toujours le meilleur cuisinier ?', tel ? 24 : 28), 'pop', { z: k.direct - 0.3 }) + IN(tel ? 360 : 636, tel ? 210 : 182, k.non - 0.1, ruban('Non plus !', 30, { f: RG, tf: '#fff' }), 'stamp', { z: k.direct - 0.3 })
        + qui(tel ? 360 : 640, tel ? 356 : sol, tel ? 130 : 200, k.attend - 0.6, 'client', '', { z: k.fable - 0.4 }) + IN(tel ? 356 : 660, tel ? 154 : 168, k.direct - 0.2, ruban(tel ? 'Aide en direct|sur le site' : 'Aide en direct, sur le site', tel ? 21 : 26), 'droite', { z: k.limite - 0.3 })
        + IN(tel ? 360 : 640, tel ? 150 : 132, k.limite - 0.2, ecran(tel ? 220 : 360, 100, RG) + T(0, -6, '3 s au plus', { s: 34, f: '#fff' }) + T(0, 30, '95 fois sur 100', { s: 22, f: '#ffb0b8' }), 'stamp', { z: k.fable - 0.3 })
        + IN(tel ? 360 : 640, tel ? 152 : 122, k.fable - 0.1, ruban(tel ? 'Limite : 3 s' : 'Limite : 3 s au p95', 28, { c: RG }), 'pop', { z: k.binding - 0.3 })
        + IN(tel ? 360 : 640, tel ? 250 : 400, k.p95 - 0.2, terme('p95', '95 réponses sur 100|arrivent à temps', tel ? 220 : 300, 42), 'stamp', { z: k.fable - 0.3 })
        + noms.map((nom, i) => IN(tx(i), ty, k.fable - 0.4 + i * 0.1, tranche(nom, w, h, [0.9, 0.7, 0.2, 0.12][i]), 'rise', { z: k.binding - 0.3 }) + IN(tx(i), ty - h / 2 - 12, a[i] + (i === 0 ? 1.4 : i === 2 ? 1.6 : 0.8), ruban(val[i], 22, { tf: i === 3 ? '#0a7a62' : '#c8203c' }), 'pop', { z: k.binding - 0.3 })
          + (i < 3 ? IN(tx(i), ty - 10, out[i], barre(w - 30, h * 0.6), 'stamp', { z: k.binding - 0.3 }) : '')).join('')
        + IN(tx(3), ty - 10, k.seul - 0.2, ok(34), 'stamp', { z: k.binding - 0.3 }) + IN(tx(3), ty + h / 2 + (tel ? 20 : 4), k.sonnet + 0.4, ruban('effort low', 19, { f: VE }), 'pop', { z: k.binding - 0.3 })
        + IN(tel ? 360 : 640, tel ? 245 : 176, k.temps - 0.2, ruban(tel ? 'C’est le temps|qui a trié' : 'Ici, c’est le temps qui a trié', 24, { f: JA }), 'stamp', { z: k.binding - 0.2 })
        + IN(tel ? 240 : 640, tel ? 470 : 280, k.binding - 0.1, terme('Binding constraint', 'la contrainte qui compte vraiment', tel ? 430 : 500, tel ? 38 : 42), 'stamp'),
      tick(t, $) {
        const s = suit(t, [[0, 0], [k.limite + 0.4, 3], [k.fable + 0.4, 0], [k.neuf, 9], [k.opus, 3.9], [k.haiku, 0.9], [k.sonnet + 0.8, 2]], 0.9);
        const aig = $('trot'); if (aig) aig.setAttribute('transform', `rotate(${n(s * 36 + (t > k.attend && t < k.limite ? (t - k.attend) * 40 : 0))})`);
        const e = $('secs'); if (e) { e.firstChild.textContent = (Math.abs(s - Math.round(s)) < 0.05 ? Math.round(s) : s.toFixed(1).replace('.', ',')) + ' s'; }
        const rg = $('rouge'); if (rg) rg.setAttribute('opacity', pr(t, k.limite, 0.6));
      },
    };
  };

  /* 4. Dans quel ordre barrer : trois grilles, comme un signal qu'on filtre. */
  plans['Dans quel ordre barrer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z = k.rien - 0.3;
    const et = [[k.interdit, '1. Interdit', 'contrat, région', RG], [k.plafonne, '2. Plafonné', 'temps, budget', OR], [k.discute, '3. Négociable', 'confort, qualité', VE]];
    const pos = (i) => (tel ? [240, 196 + i * 156] : [172 + i * 308, 268]);
    const globe = C(0, 0, 40, '#3a6fc4', ct(3)) + L('M-40 0h80M0-40c-26 20-26 60 0 80M0-40c26 20 26 60 0 80', '#bfe0ff', 2.5) + G(30, 26, R(-18, -6, 36, 30, U('or'), `rx="5" ${ct(3)}`) + L('M-10-6v-8a10 10 0 0 1 20 0v8', INK, 5) + C(0, 8, 4, INK));
    const jauge = C(0, 0, 40, U('face'), ct(3)) + L(arc(29, 150, 390), '#3a2c14', 3) + L(arc(29, 330, 390), '#d8404e', 8) + `<g data-id="jg">${L('M0 0V-28', NU, 4)}</g>` + C(0, 0, 6, NU);
    const balance = L('M0-36V34M-22 34h44', CR, 6) + `<g data-id="fleau">${L('M-44-28H44', U('or'), 7)}${L('M-44-28l-16 30h32zM44-28L28 2h32z', CR, 2.5)}${F('M-62 2h36q-18 20-36 0zM26 2h36q-18 20-36 0z', U('or'), ct(2.5))}</g>`;
    const ico = [globe, jauge, balance];
    const bloc = (i) => { const [x, y] = pos(i), [a, titre, sous, c] = et[i]; return IN(x, y, a - 0.3, ecran(tel ? 440 : 280, tel ? 142 : 250, c) + G(tel ? -158 : 0, tel ? 0 : -54, ico[i]) + G(tel ? 44 : 0, tel ? -22 : 44, ruban(titre, 26, { l: tel ? 260 : 240, f: c })) + T(tel ? 44 : 0, tel ? 38 : 100, sous, { s: 22, f: CR, max: 250 }), tel ? 'gauche' : 'drop', { z }) ; };
    return {
      html: IN(W / 2, tel ? 88 : 94, k.ordre - 0.5, ruban('L’ordre pour barrer', 28), 'pop', { z })
        + (tel ? L('M240 268V284M240 424V440', CR, 6, 'stroke-dasharray="5 7"') : L(`M312 268H344M620 268H652`, CR, 6, 'stroke-dasharray="6 8"')) + [0, 1, 2].map(bloc).join('')
        + IN(tel ? 240 : 172, tel ? 196 : 430, k.europe - 0.2, ruban(tel ? 'Europe exigée : modèle absent' : 'Europe exigée, modèle absent', 19, { c: RG }), 'pop', { z: k.plafonne - 0.2 })
        + IN(tel ? 416 : 274, tel ? 160 : 168, k.reglage - 0.2, ko(30), 'stamp', { z })
        + IN(tel ? 240 : 480, tel ? 612 : 430, k.repasser - 0.4, ruban('un réglage peut suffire', 19, { f: JA }), 'pop', { z: k.discute - 0.2 })
        + IN(tel ? 240 : 480, tel ? 120 : 110, k.rien - 0.2, ruban('Et si rien ne passe ?', 34, { c: RG }), 'stamp')
        + IN(tel ? 240 : 480, tel ? 180 : 168, k.triche - 0.2, ruban('on ne triche pas en silence', 22), 'rise')
        + qui(tel ? 370 : 760, sol, tel ? 220 : 240, k.voir - 0.3, 'virginie', '', { fx: 'droite' }) + IN(tel ? 360 : 760, tel ? 370 : 190, k.voir, ruban('a fixé la limite', 19), 'pop')
        + IN(tel ? 130 : 240, tel ? 320 : 316, k.deux - 0.3, plaquette(tel ? 200 : 210, 150) + T(0, -14, 'Devis A', { s: 28, f: NU, w: 900 }) + T(0, 26, 'un prix', { s: 22, f: '#7a4a18' }) + G(0, 50, piece(18)), 'rise')
        + IN(tel ? 130 : 466, tel ? 496 : 316, k.deux, plaquette(tel ? 200 : 210, 150) + T(0, -14, 'Devis B', { s: 28, f: NU, w: 900 }) + T(0, 26, 'un autre prix', { s: 22, f: '#7a4a18' }) + G(-16, 50, piece(18)) + G(16, 50, piece(18)), 'rise')
        + IN(tel ? 360 : 820, tel ? 304 : 130, k.choisit - 0.2, ruban('Elle choisit', 30, { f: VE }), 'stamp'),
      tick(t, $) { const j = $('jg'); if (j) j.setAttribute('transform', `rotate(${n(suit(t, [[0, -120], [k.budget, 105], [k.repasser, -20]], 0.8))})`); const f = $('fleau'); if (f) f.setAttribute('transform', `rotate(${n(Math.sin(t * 2) * 7)} 0 -28)`); },
    };
  };

  /* 5. Le même, plus soigneux : le grand potard d'effort. */
  plans['Le même, plus soigneux'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z = k.devis - 0.3, cx = tel ? 240 : 500, cy = tel ? 334 : 336, r = tel ? 132 : 134;
    const etape = [[k.un, '1 $', 'low', VE, 0], [k.huit, '8 $', 'high', OR, 2], [k.cinquante, '50 $', 'xhigh', OG, 3]];
    const cout = (i) => { const [a, prix, ef, c] = etape[i], x = tel ? 88 + i * 152 : 800, y = tel ? 170 : 130 + i * 118; return IN(x, y, a - 0.2, ecran(tel ? 142 : 250, tel ? 128 : 100, c) + T(tel ? 0 : -54, tel ? -32 : -14, 'erreur', { s: 19, f: BU }) + T(tel ? 0 : -54, tel ? 2 : 26, prix, { s: 36, f: '#fff' }) + IN(tel ? 0 : 62, tel ? 38 : 0, a + [4.3, 1, 2.4][i], ruban(ef, 24, { f: c }), 'stamp'), tel ? 'drop' : 'droite'); };
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z}">` + qui(tel ? 100 : 170, tel ? 640 : sol, tel ? 130 : 240, k.avant, 'chef', '') + IN(tel ? 240 : 190, tel ? 104 : 120, k.avant + 0.3, ruban(tel ? 'Le même cuisinier,|plus de temps' : 'Le même, qui prend son temps', 25), 'pop', { z: k.bouton - 0.2 })
        + IN(tel ? 360 : 190, tel ? 560 : 110, k.temps - 0.2, C(0, 0, 38, U('face'), ct(4)) + L('M0 0V-26M0 0h18', NU, 4), 'pop', { z: k.bouton - 0.2 })
        + IN(W / 2, tel ? 110 : 102, k.bouton - 0.1, terme('effort', 'le bouton qui existe', tel ? 260 : 280, 40), 'stamp', { z: k.low - 0.3 })
        + IN(W / 2, tel ? 104 : 96, k.low - 0.2, ruban('low : droit au but', 26, { f: VE }), 'pop', { z: k.plus - 0.2 })
        + IN(W / 2, tel ? 104 : 96, k.plus - 0.1, ruban(tel ? 'plus haut : il réfléchit|davantage' : 'plus haut : il réfléchit davantage', 24, { f: OR }), 'pop', { z: k.max - 0.7 })
        + IN(tel ? 370 : 810, tel ? 590 : 240, k.plus + 0.6, ruban('…', 30, { l: 80 }), 'pop', { z: k.max - 0.5 }) + IN(tel ? 370 : 810, tel ? 590 : 350, k.outils - 0.4, ruban('+ d’outils', 24), 'pop', { z: k.max - 0.5 })
        + qui(tel ? 390 : 810, sol, tel ? 120 : 210, k.max - 0.8, 'albert', '', { fx: 'droite' }) + IN(tel ? 380 : 846, sol - (tel ? 124 : 214), k.max - 0.3, bulle(tel ? 'À fond ?' : 'On le met à fond ?', 'd', 23), 'pop') + '</g>'
        + `<g data-id="bouton">${K(0, 0, 1, potard('a', r))}</g>`
        + IN(tel ? 240 : 200, tel ? 606 : 200, k.devis - 0.1, ruban(tel ? 'Les devis d’abord' : 'Regarde d’abord les devis', 26), 'pop', { z: k.meme - 0.3 })
        + [0, 1, 2].map(cout).join('')
        + IN(tel ? 360 : 200, tel ? 560 : 300, k.polir - 0.3, ruban(tel ? 'pas la peine|de polir' : 'pas la peine de polir', 20), 'pop', { z: k.huit - 0.2 })
        + IN(tel ? 240 : 145, tel ? 600 : 200, k.meme - 0.2, ruban('Même modèle,|3 réponses', 26), 'stamp')
        + IN(tel ? 240 : 145, tel ? 664 : 270, k.prix - 0.2, ruban(tel ? 'Le prix de l’erreur|règle le bouton' : 'Le prix de l’erreur|règle le bouton', 24, { f: JA }), 'stamp'),
      tick(t, $) {
        const g = $('bouton'); if (g) { const p = pr(t, k.devis - 0.4, 0.8, E.io), a = pr(t, k.avant, 0.5); g.setAttribute('transform', `translate(${n(lerp(cx, tel ? 240 : 450, p))} ${n(lerp(cy, tel ? 450 : 330, p))}) scale(${n(lerp(0.4, 1, E.back(a)) * lerp(1, tel ? 0.84 : 1.06, p))})`); }
        const v = suit(t, [[0, 2], [k.low, 0], [k.plus, 2], [k.outils, 3], [k.max, 4], [k.devis, 2], [k.polir - 1.6, 0], [k.high, 2], [k.xhigh, 3], [k.meme + 0.5, 0], [k.meme + 1.2, 2], [k.prix, 3]], 0.55);
        tourne($, 'a', v);
      },
    };
  };

  /* 6. Un essai honnête : le banc d'essai. */
  plans['Un essai honnête'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.bouton - 0.3, z2 = k.fois - 0.3, z3 = k.bas - 0.3;
    const tordu = (i) => F('M-26-30L18-34 28-6 20 6 27 32-22 28-28 8-20-4z', '#ffb08a', ct(3)) + L('M-16-18l10 6 8-8 10 6M-16 2l12-6 8 10 12-6M-14 18l8-4 8 6', '#5a2a1a', 3) + G(18, -26, T(0, 0, '?', { s: 26, f: RG, w: 900 }));
    const rang = (y, c, a, z) => many(6, (i) => IN(tel ? 60 + i * 72 : 180 + i * 120, y, a + i * 0.08, c(i), 'drop', z != null ? { z } : {}));
    const grille = many(50, (i) => R((i % 10) * 30 - 148, Math.floor(i / 10) * 30 - 74, 24, 24, '#5fd9a8', `rx="4" ${ct(1.5)}`)) + `<g data-fx="stamp" data-a="${k.ecart - 0.1}">${R(-148 + 9 * 30, -74 + 4 * 30, 24, 24, JA, `rx="4" stroke="#fff" stroke-width="3.5"`)}</g>`;
    return {
      html: IN(W / 2, tel ? 96 : 94, k.mesurer - 0.5, ruban('Mesurer honnêtement', 30), 'pop', { z: z3 })
        + qui(tel ? 240 : 150, sol, tel ? 150 : 190, k.mesurer, 'albert', '', { z: z1 })
        + rang(tel ? 220 : 210, () => dossier(), k.faciles - 0.3, k.tordus - 0.3)
        + many(6, (i) => IN(tel ? 60 + i * 72 : 180 + i * 120, tel ? 278 : 268, k.reussissent - 0.2 + i * 0.07, ampoule(VE), 'pop', { z: k.tordus - 0.3 }))
        + IN(tel ? 240 : 480, tel ? 356 : 330, k.rien - 0.2, ruban(tel ? 'Tout réussit :|on n’a rien appris' : 'Tout réussit : on n’a rien appris', 26, { c: RG }), 'stamp', { z: k.tordus - 0.2 })
        + rang(tel ? 226 : 220, tordu, k.tordus - 0.2, z1) + IN(tel ? 240 : 480, tel ? 340 : 320, k.tordus, ruban('des dossiers vraiment tordus', 26, { f: OG }), 'stamp', { z: z1 })
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(tel ? 130 : 270, tel ? 330 : 310, z1 + 0.1, `<g>${potard('b', tel ? 84 : 110)}</g>` + T(0, tel ? 110 : 140, 'effort : il change', { s: 22, f: JA }), 'pop')
        + ['modèle', 'prompt', 'dossiers'].map((x, i) => IN(tel ? 360 : 690, tel ? 230 + i * 100 : 210 + i * 90, k.seul - 0.5 + i * 0.15, ecran(tel ? 180 : 280, 70) + T(-20, 8, x, { s: 24, f: CR }) + G(tel ? 60 : 100, -2, R(-13, -4, 26, 22, U('or'), `rx="4" ${ct(2.5)}`) + L('M-7-4v-6a7 7 0 0 1 14 0v6', CR, 4)), 'droite')).join('')
        + IN(W / 2, tel ? 560 : 150, k.seul, ruban('rien d’autre', 26, { f: VE }), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z2}" data-z="${z3}">` + [0, 1, 2].map((i) => IN(tel ? 100 + i * 140 : 140, tel ? 188 : 190 + i * 96, k.fois - 0.2 + i * 0.35, G(0, 0, C(0, 0, 40, U('alu'), ct(3)) + AMB('spin', 120 + i * 30, 2, C(0, 0, 40, 'none', 'stroke="none"') + many(3, (j) => { const [x, y] = pt(22, j * 120); return C(x, y, 11, NU); })) + C(0, 0, 6, NU)) + T(tel ? 0 : 98, tel ? 68 : 8, `essai ${i + 1}`, { s: 22, f: CR }), 'gauche')).join('')
        + IN(tel ? 240 : 520, tel ? 380 : 280, k.cinquante - 0.3, ecran(340, 250) + G(0, -16, grille) + T(0, 106, 'sur 50 dossiers', { s: 22, f: CR }), 'pop')
        + IN(tel ? 240 : 814, tel ? 546 : 200, k.ecart, ruban('2 points =|1 dossier', 26, { f: JA }), 'stamp')
        + IN(tel ? 240 : 814, tel ? 636 : 330, k.pile - 0.9, `<g data-id="piece">${piece(34)}</g>` + T(tel ? 140 : 0, tel ? 8 : 70, 'pile ou face', { s: 22, f: CR }), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z3}">` + IN(tel ? 240 : 270, tel ? 352 : 340, k.bas - 0.2, potard('c', tel ? 104 : 126), 'pop', { z: k.cuisinier - 0.6 })
        + IN(tel ? 240 : 690, tel ? 110 : 150, k.bas - 0.1, ruban(tel ? 'N’apporte rien ?|reste en bas' : 'Ça n’apporte rien ? Reste en bas', 24, { f: VE }), 'pop', { z: k.cuisinier - 0.4 })
        + IN(tel ? 240 : 690, tel ? 545 : 250, k.devis - 0.2, ruban(tel ? 'Ça monte ?|sors le devis' : 'Ça monte ? Sors le devis', 26, { f: OR }), 'pop', { z: k.cuisinier - 0.4 })
        + IN(tel ? 240 : 690, tel ? 630 : 360, k.fond - 0.1, ruban(tel ? 'Même à fond,|ça ne suffit pas' : 'Même à fond, ça ne suffit pas', 24, { c: RG }), 'pop', { z: k.cuisinier - 0.4 })
        + qui(tel ? 240 : 480, sol, tel ? 300 : 300, k.cuisinier - 0.3, 'chef', '') + IN(W / 2, tel ? 130 : 110, k.cuisinier - 0.1, ruban('Là, tu changes de cuisinier', 28, { f: JA }), 'stamp') + '</g>',
      tick(t, $) {
        tourne($, 'b', suit(t, [[0, 0], [k.bouton, 2], [k.seul, 2]], 0.8));
        tourne($, 'c', suit(t, [[0, 0], [k.devis - 0.2, 2], [k.fond - 0.1, 4]], 0.7));
        const p = $('piece'); if (p) { const q = pr(t, k.pile - 0.6, 1.4, E.out); p.setAttribute('transform', `translate(0 ${n(-Math.sin(q * Math.PI) * 60)}) scale(1 ${n(q > 0 && q < 1 ? Math.cos(q * 18) : 1)})`); }
      },
    };
  };

  /* 7. Les fausses économies. */
  plans['Les fausses économies'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z0 = k.max - 0.3, z1 = k.modele - 0.3, z2 = k.effort - 0.3, z3 = k.habitude - 0.3;
    const poele = EL(0, 0, 56, 16, '#2a3050', ct(3.5)) + EL(0, -3, 44, 10, '#11162a') + L('M52-2L104-14', INK, 14) + L('M52-2L104-14', '#8ea0bd', 7) + C(-14, -6, 9, '#fff', ct(2)) + C(-14, -6, 4, OR) + C(14, -4, 7, OG, ct(2));
    const flamme = many(5, (i) => F(`M${-40 + i * 20} 34q-10-16 0-30 10 14 0 30z`, i % 2 ? '#4a9aff' : TQ, ct(2)));
    const pages = (x, y, a, id) => IN(x, y, a, ecran(tel ? 300 : 320, 240) + many(8, (i) => R(-130, -96 + i * 24, i % 3 ? 240 : 180, 11, i % 2 ? '#4a5580' : '#5a678f', 'rx="5"')) + `<g data-id="${id}">${R(-140, -6, 280, 12, JA, 'opacity=".45" rx="5"')}</g>`, 'pop', { z: id === 'lit1' ? z2 : z3 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z0}">` + qui(tel ? 240 : 250, sol, tel ? 210 : 260, k.gratter - 1, 'albert', '') + IN(W / 2 + (tel ? 0 : 160), tel ? 140 : 150, k.gratter - 0.5, ruban('Encore gratter…', 30), 'pop')
        + [0, 1, 2].map((i) => IN(tel ? 100 + i * 140 : 500 + i * 130, tel ? 280 : 290, k.trois - 0.2 + i * 0.22, plaquette(110, 120) + T(0, 2, `${i + 1}`, { s: 52, f: NU, w: 900 }) + G(0, 38, ko(15)), 'drop')).join('') + '</g>'
        + `<g data-fx="fade" data-a="${z0}" data-z="${z1}">` + IN(W / 2, tel ? 110 : 102, k.max - 0.1, ruban('Baisser max_tokens', 32, { c: RG }), 'stamp') + IN(W / 2, tel ? 170 : 160, k.max + 0.4, ruban('la longueur maximale', 20), 'rise')
        + qui(tel ? 150 : 300, sol, tel ? 240 : 270, k.gaz - 0.8, 'chef', '') + IN(tel ? 330 : 540, sol - 100, k.gaz - 0.4, `<g data-id="feu">${flamme}</g>` + poele + R(-54, 38, 108, 16, U('acier'), `rx="5" ${ct(3)}`) + R(-46, 54, 92, 48, U('plan'), `rx="6" ${ct(3)}`) + C(0, 78, 10, U('alu'), ct(2.5)), 'pop')
        + IN(tel ? 380 : 770, tel ? 308 : 250, k.gaz, C(0, 0, 56, U('face'), ct(4)) + L('M0 0V-40M0 0V-28', NU, 6) + T(0, 84, 'midi pile', { s: 24, f: CR }), 'pop')
        + IN(tel ? 340 : 580, tel ? 420 : 300, k.poele - 0.2, ruban('coupé en route', 24, { f: RG, tf: '#fff' }), 'stamp') + IN(tel ? 240 : 770, tel ? 220 : 420, k.paies - 0.1, ruban(tel ? 'Tu paies, et tu recommences' : 'Tu paies… et tu recommences', 22), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 110 : 102, k.modele - 0.1, ruban(tel ? 'Changer de modèle|en route' : 'Changer de modèle en route', 30, { c: RG }), 'stamp')
        + pages(tel ? 240 : 360, tel ? 320 : 300, k.modele + 0.4, 'lit1') + qui(tel ? 360 : 690, sol, tel ? 160 : 230, k.modele + 0.8, 'chef', '') + IN(tel ? 120 : 690, tel ? 540 : 180, k.relire - 0.3, ruban('Le nouveau|relit tout', 24), 'pop') + IN(tel ? 120 : 830, tel ? 610 : 320, k.fort - 0.1, ruban('prix fort', 28, { f: RG, tf: '#fff' }), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z2}" data-z="${z3}">` + IN(W / 2, tel ? 110 : 102, k.effort - 0.1, ruban(tel ? 'Changer l’effort|à chaque message' : 'Changer l’effort à chaque message', 28, { c: RG }), 'stamp')
        + IN(tel ? 240 : 270, tel ? 300 : 320, k.effort, potard('d', tel ? 90 : 118), 'pop') + pages(tel ? 240 : 680, tel ? 526 : 290, k.effort + 1.2, 'lit2') + IN(tel ? 240 : 270, tel ? 420 : 440, k.depart - 0.3, ruban('On le règle au départ', 24, { f: VE }), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z3}">` + IN(W / 2, tel ? 110 : 104, k.habitude - 0.1, ruban('Dernière habitude à perdre', 28), 'pop', { z: k.bouton - 0.6 })
        + IN(W / 2, tel ? 210 : 196, k.etape - 1.2, ecran(tel ? 440 : 560, 96) + T(-(tel ? 190 : 250), -12, 'prompt', { s: 19, f: BU, a: 'start' }) + T(0, 26, '« réfléchis étape par étape »', { s: tel ? 26 : 32, f: CR, max: tel ? 400 : 500 }), 'gauche') + IN(W / 2, tel ? 224 : 210, k.etape + 0.6, L(`M${tel ? -200 : -260} 0H${tel ? 200 : 260}`, RG, 10), 'etire')
        + qui(tel ? 100 : 230, sol, tel ? 160 : 190, k.sait - 0.3, 'robot', '') + IN(tel ? 110 : 250, tel ? 306 : 280, k.sait, ruban(tel ? 'Claude sait|déjà réfléchir' : 'Claude sait déjà réfléchir', 22), 'pop', { z: k.bouton - 0.3 })
        + IN(tel ? 320 : 660, tel ? 470 : 378, k.sait + 0.6, potard('e', tel ? 86 : 104), 'pop') + IN(W / 2, tel ? 110 : 110, k.bouton - 0.3, ruban('Tourne le bouton', 34, { f: JA }), 'stamp') + '</g>',
      tick(t, $) {
        const f = $('feu'); if (f) { f.setAttribute('transform', `translate(0 ${n(Math.sin(t * 17) * 2)})`); f.setAttribute('opacity', t < k.gaz + 0.8 ? 1 : 0); }
        tourne($, 'd', t < k.effort || t > k.depart ? 2 : [0, 3, 1, 4, 2][Math.floor((t - k.effort) / 0.7) % 5]);
        tourne($, 'e', suit(t, [[0, 0], [k.bouton, 3]], 0.9));
        for (const [id, a] of [['lit1', k.relire - 0.6], ['lit2', k.effort + 1.6]]) { const s = $(id); if (s) s.setAttribute('transform', `translate(0 ${n(-90 + ((Math.max(0, t - a) * 60) % 180))})`); }
      },
    };
  };

  /* 8. L'apprenti d'abord : la cascade. */
  plans['L\'apprenti d\'abord'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.sur - 0.3, z2 = k.meme - 0.3;
    const app = tel ? [86, 250] : [140, 330], gou = tel ? [240, 400] : [480, 250], chef = tel ? [394, 250] : [820, 330], salle = tel ? [240, 560] : [480, 440];
    const gouteur = ecran(140, 120, OR) + G(0, -6, C(-8, -8, 26, '#bdf0ff', `fill-opacity=".25" stroke="${CR}" stroke-width="7"`) + L('M11 11L34 34', CR, 10)) + T(0, 46, 'on goûte', { s: 20, f: CR });
    return {
      html: IN(W / 2, tel ? 92 : 94, k.economie - 0.5, ruban('Une vraie économie', 30, { f: VE }), 'pop', { z: k.cascade - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${z1}">` + qui(app[0], tel ? 330 : sol, tel ? 130 : 170, k.apprenti - 0.4, 'chef', '') + IN(app[0], tel ? 356 : 180, k.apprenti, ruban('L’apprenti|petit modèle', 19), 'pop')
        + IN(gou[0], gou[1], k.goute - 0.2, `<g data-id="gout">${gouteur}</g>`, 'pop')
        + qui(chef[0], tel ? 336 : sol, tel ? 150 : 210, k.cheffe - 0.4, 'chef', '') + IN(chef[0], tel ? 362 : 154, k.cheffe, ruban('La cheffe|grand modèle', 19), 'pop')
        + IN(salle[0], salle[1], k.bon - 0.2, ruban('en salle ✓', 24, { f: VE }), 'rise')
        + DRAW(tel ? 'M120 270Q150 360 180 386' : 'M200 300Q300 190 396 236', CR, 5, k.goute - 0.2, 0.5, 'stroke-opacity=".8"') + DRAW(tel ? 'M240 466V530' : 'M480 316V412', VE, 6, k.bon - 0.2, 0.4) + DRAW(tel ? 'M300 386Q340 360 372 320' : 'M564 236Q660 190 752 280', RG, 6, k.cheffe - 0.3, 0.5)
        + `<g data-id="plat" opacity="0">${assiette(false)}</g><g data-id="rate" opacity="0">${assiette(true)}</g>`
        + IN(W / 2, tel ? 92 : 94, k.cascade - 0.1, ruban('Cascade', 40, { f: TQ }), 'stamp', { z: k.sans - 0.4 })
        + IN(tel ? 240 : 480, tel ? 640 : 140, k.prix - 0.1, ecran(tel ? 340 : 320, 64, VE) + T(0, 9, 'remboursements : 490 $', { s: 24, f: '#fff', max: 300 }), 'pop', { z: k.goute2 - 0.3 })
        + IN(tel ? 240 : 480, tel ? 150 : 150, k.goute2 - 0.2, ruban('Tout repose sur le goûteur', 24, { f: OR }), 'stamp', { z: k.sans - 0.2 })
        + IN(gou[0], gou[1], k.sans - 0.2, barre(110, 90), 'stamp') + IN(tel ? 240 : 480, tel ? 110 : 94, k.sans, ruban(tel ? 'Sans lui : les ratés|partent en salle' : 'Sans lui : les plats ratés partent en salle', 24, { c: RG }), 'stamp') + IN(tel ? 240 : 480, tel ? 640 : 154, k.sans + 1.8, ruban('et personne ne le sait', 22), 'rise') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + qui(tel ? 110 : 200, sol, tel ? 210 : 260, z1 + 0.1, 'chef', '') + IN(tel ? 150 : 250, tel ? 400 : 200, k.sur, bulle('Je suis sûr !', 'g', 24), 'pop') + IN(tel ? 306 : 300, tel ? 350 : 176, k.souvent - 0.2, ko(34), 'stamp')
        + IN(W / 2, tel ? 112 : 100, k.sur, ruban(tel ? '« Je suis sûr »|n’est pas un contrôle' : '« Je suis sûr » n’est pas un contrôle', 26, { c: RG }), 'stamp')
        + IN(tel ? 300 : 670, tel ? 250 : 190, k.verif - 0.1, ruban('Une vraie vérification', 24, { f: VE }), 'pop')
        + IN(tel ? 340 : 670, tel ? 470 : 296, k.total - 0.3, ecran(tel ? 240 : 320, 90, VE) + T(-22, 11, '42 + 8 = 50', { s: 32, f: '#fff' }) + G(tel ? 90 : 124, 0, ok(22)), 'droite')
        + IN(tel ? 340 : 670, tel ? 580 : 402, k.numero - 0.3, ecran(tel ? 240 : 320, 90, VE) + T(-22, 9, 'n° 4471 : existe', { s: 24, f: '#fff', max: tel ? 170 : 250 }) + G(tel ? 90 : 124, 0, ok(22)), 'droite') + '</g>'
        + `<g data-fx="fade" data-a="${z2}">` + IN(W / 2, tel ? 112 : 106, k.meme - 0.1, ruban(tel ? 'Ou le même modèle,|deux réglages' : 'Ou le même modèle, deux réglages', 28), 'pop')
        + qui(tel ? 240 : 480, tel ? 420 : sol, tel ? 180 : 220, k.meme, 'robot', '') + IN(tel ? 120 : 180, tel ? 520 : 300, k.low - 0.4, potard('f', tel ? 60 : 88) + G(0, tel ? 88 : 120, ruban('essai en low', 22, { f: VE })), 'pop')
        + IN(tel ? 360 : 780, tel ? 520 : 300, k.high - 0.4, potard('g', tel ? 60 : 88) + G(0, tel ? 88 : 120, ruban('en high', 22, { f: OR })), 'pop') + IN(W / 2, tel ? 670 : 190, k.high + 0.3, ruban('seulement si le contrôle échoue', 21, { c: RG }), 'rise') + '</g>',
      tick(t, $) {
        const p = $('plat'), r = $('rate');
        if (p) { const a = pr(t, k.goute - 0.3, 0.9, E.io), b = pr(t, k.bon, 0.8, E.io), vis_ = t > k.goute - 0.3 && t < k.bon + 0.9; const x = lerp(lerp(app[0], gou[0], a), salle[0], b), y = lerp(lerp(app[1] + (tel ? 20 : -20), gou[1] + 70, a), salle[1] - 30, b); p.setAttribute('transform', `translate(${n(x)} ${n(y)})`); p.setAttribute('opacity', vis_ ? 1 : 0); }
        if (r) { let x, y, o = 0; if (t > k.cheffe - 0.5 && t < k.goute2) { const a = pr(t, k.cheffe - 0.4, 0.9, E.io); x = lerp(gou[0], chef[0] - (tel ? 0 : 90), a); y = lerp(gou[1] + 70, chef[1] + (tel ? 20 : -20), a); o = 1; } else if (t > k.sans) { const a = ((t - k.sans) * 0.45) % 1, b = Math.min(1, a * 2), c = cl(a * 2 - 1); x = lerp(lerp(app[0], gou[0], b), salle[0], c); y = lerp(lerp(app[1], gou[1] + 20, b), salle[1] - 40, c); o = 1; } if (o) r.setAttribute('transform', `translate(${n(x)} ${n(y)})`); r.setAttribute('opacity', o); }
        const g = $('gout'); if (g) g.setAttribute('opacity', t > k.sans - 0.2 && t < k.sur ? 0.35 : 1);
        tourne($, 'f', 0); tourne($, 'g', suit(t, [[0, 0], [k.high - 0.1, 2]], 0.7));
      },
    };
  };

  /* 9. Un seul, bien réglé : le tableau de brassage. */
  plans['Un seul, bien réglé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.partage - 0.3, z2 = k.ticket - 0.5;
    const six = (i) => (tel ? [90 + (i % 3) * 150, 190 + Math.floor(i / 3) * 96] : [290 + (i % 3) * 190, 146 + Math.floor(i / 3) * 92]);
    const chefPt = tel ? [240, 424] : [480, 420];
    const porte = (txt, c) => EL(0, 2, 84, 9, INK, 'opacity=".4"') + R(-72, -200, 144, 200, U('bois'), ct(4)) + R(-58, -186, 116, 186, '#0b1022', ct(3)) + F('M-58-186L22-170V-6L-58 0z', U('or'), ct(3)) + C(6, -90, 7, CR, ct(2.5)) + G(0, -224, ruban(txt, 22, { f: c }));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">`
        + many(6, (i) => DRAW(`M${chefPt[0]} ${chefPt[1]}C${chefPt[0] + (i % 2 ? 180 : -180)} ${chefPt[1] - 60} ${six((i + 3) % 6)[0]} ${six(i)[1] + 130} ${six(i)[0]} ${six(i)[1] + 24}`, [TQ, JA, OG, RO, VE, BU][i], 5, k.six + i * 0.12, 0.7))
        + many(6, (i) => IN(...six(i), k.six - 0.3 + i * 0.14, ecran(tel ? 132 : 150, 78, [TQ, JA, OG, RO, VE, BU][i]) + T(0, -2, 'modèle', { s: 19, f: CR }) + T(0, 24, String(i + 1), { s: 24, f: '#fff' }), 'pop'))
        + IN(chefPt[0], chefPt[1], k.six + 0.6, ruban('un chef qui répartit', 22), 'pop', { z: k.leon - 0.2 })
        + qui(tel ? 80 : 90, tel ? 570 : sol, tel ? 100 : 150, 0.2, 'albert', '', { z: k.leon - 0.3 }) + qui(tel ? 390 : 850, sol, tel ? 130 : 180, k.leon - 0.3, 'leon', '', { fx: 'droite' })
        + IN(tel ? 360 : 880, sol - (tel ? 136 : 188), k.leon + 0.4, bulle(tel ? 'Mieux qu’un seul,|bien réglé ?' : 'Mieux qu’un seul,|bien réglé ?', 'd', 22), 'pop')
        + IN(W / 2, tel ? 92 : 92, k.premiere - 0.2, ruban('La première comparaison à faire', 24, { f: JA }), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 100 : 96, k.partage - 0.1, ruban('Le plus bête est souvent le meilleur', tel ? 21 : 28), 'pop', { z: k.routing - 0.2 })
        + IN(tel ? 120 : 270, tel ? 560 : 430, k.partage, porte('Réservations', TQ), 'rise') + IN(tel ? 360 : 690, tel ? 560 : 430, k.partage + 0.3, porte('Allergies', OG), 'rise')
        + IN(W / 2, tel ? 166 : 120, k.routing - 0.1, terme('Routing', 'chaque travail a sa porte', tel ? 340 : 360, 44), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z2}">` + IN(tel ? 128 : 270, tel ? 560 : 440, z2 + 0.1, porte('Haiku', TQ), 'rise') + IN(tel ? 352 : 690, tel ? 560 : 440, k.panne - 0.5, porte('Opus', OG), 'rise')
        + IN(tel ? 128 : 270, tel ? 190 : 124, k.ticket - 0.2, plaquette(tel ? 210 : 280, 110) + T(0, -8, 'Page : résumer|un ticket', { s: 22, f: NU, max: tel ? 180 : 250 }), 'drop') + IN(tel ? 352 : 690, tel ? 190 : 124, k.panne - 0.2, plaquette(tel ? 210 : 280, 110) + T(0, -8, 'Page : analyser|une panne', { s: 22, f: NU, max: tel ? 180 : 250 }), 'drop')
        + `<g data-id="t1" opacity="0">${dossier(CR)}</g><g data-id="t2" opacity="0">${dossier('#ffd0b8')}</g>`
        + IN(W / 2, tel ? 650 : 300, k.porte - 0.3, ruban(tel ? 'La porte le dit déjà' : 'Personne ne devine|la porte le dit', tel ? 24 : 22, { f: JA }), 'stamp') + '</g>',
      tick(t, $) {
        [['t1', k.haiku, tel ? 128 : 270], ['t2', k.opus, tel ? 352 : 690]].forEach(([id, a, x]) => { const e = $(id); if (!e) return; const p = pr(t, a - 0.4, 1, E.io); e.setAttribute('transform', `translate(${n(x)} ${n(lerp(tel ? 230 : 165, tel ? 480 : 360, p))}) scale(${n(1 - p * 0.3)})`); e.setAttribute('opacity', p > 0 && p < 1 ? 1 : 0); });
      },
    };
  };

  /* 10. Les longues journées : à chaque ennui son remède. */
  plans['Les longues journées'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), w = tel ? 226 : 440, h = tel ? 262 : 180, z = k.interdite - 0.4;
    const pos = (i) => (tel ? [122 + (i % 2) * 236, 222 + Math.floor(i / 2) * 274] : [254 + (i % 2) * 452, 166 + Math.floor(i / 2) * 194]);
    const bobine = (r) => C(0, 0, r, U('alu'), ct(3)) + many(3, (j) => { const [x, y] = pt(r * 0.56, j * 120); return C(x, y, r * 0.24, NU); }) + C(0, 0, r * 0.14, NU);
    const ico = [
      C(0, 0, 48, U('or'), ct(3)) + C(0, 0, 40, NU) + [0, 1, 2, 3, 4].map((i) => L(arc(33, 182 + i * 36, 210 + i * 36), COL[i], 8)).join('') + C(0, 0, 18, U('face'), ct(2.5)) + `<g data-id="h">${L('M0 0V-36', '#c8303c', 7)}</g>`,
      G(-8, 0, F('M-36-18h72l-9 52h-54z', U('acier'), ct(3)) + L('M-42-22h84', INK, 7)) + `<g data-id="epl">${many(3, (i) => L(`M${-26 + i * 22} ${-34 - (i % 2) * 10}q8-12 16 0t12 4`, [VE, OG, '#b8e066'][i], 5))}</g>`,
      `<g data-id="bob1">${G(-36, 0, bobine(34))}</g><g data-id="bob2">${G(38, 10, bobine(20))}</g>` + L('M-36-34Q10-14 38-10', '#7a4222', 4) + `<g data-id="perdu">${R(-6, -6, 12, 12, '#7a4222', 'rx="2"')}</g>`,
      R(-34, -40, 68, 80, '#7a4222', `rx="6" ${ct(3.5)}`) + R(-24, -40, 6, 80, U('or')) + T(8, -2, 'le|cahier', { s: 19, f: CR }) + L('M14-40v30l8-7 8 7v-30', RG, 4),
    ];
    const cas = [[k.bacle, 'Il bâcle', 'l’effort', OG, k.bacle + 1], [k.epluchures, 'Des épluchures', 'context editing', TQ, k.editing], [k.carnet, 'Carnet plein', 'compaction', RO, k.compaction], [k.oublie, 'Il a oublié', 'memory tool', JA, k.memory]];
    const note = [null, ['de la place,|pas des économies', k.place], ['un détail|peut se perdre', k.perdre], ['il reste|en cuisine', k.memory + 0.4]];
    return {
      html: IN(W / 2, tel ? 300 : 262, k.heures - 0.5, ruban(tel ? 'Des heures de travail :|d’autres ennuis' : 'Des heures de travail : d’autres ennuis', 28), 'pop', { z: k.bacle - 0.3 })
        + qui(W / 2, sol, tel ? 220 : 190, k.heures, 'chef', '', { z: k.bacle - 0.4 })
        + IN(W / 2, tel ? 170 : 130, k.remede - 0.2, ruban('À chacun son remède', 32, { f: JA }), 'stamp', { z: k.bacle - 0.3 })
        + cas.map(([a, pb, sol_, c, b], i) => { const [x, y] = pos(i); return IN(x, y, a - 0.3, ecran(w, h, c) + G(tel ? 0 : -w / 2 + 74, tel ? -26 : 8, ico[i]) + G(tel ? 0 : 60, tel ? -h / 2 + 28 : -h / 2 + 34, ruban(pb, 22, { l: tel ? 200 : 240 })) + IN(tel ? 0 : 60, tel ? 52 : 12, b - 0.2, ruban(sol_, 24, { f: c, l: tel ? 210 : 260 }), 'stamp') + (note[i] ? IN(tel ? 0 : 60, tel ? 98 : 60, note[i][1] - 0.2, T(0, 0, tel ? note[i][0] : note[i][0].replace('|', ' '), { s: 19, f: CR, max: tel ? 206 : 270, lh: 1.1 }), 'fade') : ''), 'pop', { z }); }).join('')
        + IN(W / 2, tel ? 150 : 110, k.interdite - 0.2, ruban(tel ? 'Vraiment interdit ?|Aucun des quatre' : 'Vraiment interdit ? Aucun des quatre ne suffit', 26, { c: RG }), 'stamp')
        + IN(W / 2, tel ? 400 : 300, k.interdite, ecran(tel ? 420 : 520, 230, RG) + ['if action == "interdite":', '    return refus'].map((x, i) => T(-(tel ? 190 : 230), -46 + i * 34, x.trim(), { s: 22, f: i ? RG : TQ, w: 700, a: 'start', p: i ? 'dx="28"' : '' })).join('') + T(0, 88, 'dans le code', { s: 24, f: CR }), 'rise')
        + IN(tel ? 370 : 660, tel ? 440 : 320, k.cadenas - 0.2, L('M-26-14v-22a26 26 0 0 1 52 0v22', U('alu'), 14) + R(-44, -18, 88, 68, U('or'), `rx="10" ${ct(4)}`) + C(0, 12, 9, INK) + R(-4, 14, 8, 20, INK), 'drop'),
      tick(t, $) {
        const hh = $('h'); if (hh) hh.setAttribute('transform', `rotate(${n(suit(t, [[0, -72], [k.bacle + 1, 36]], 0.7))})`);
        const e = $('epl'); if (e) { const p = pr(t, k.jette - 0.1, 1, E.in); e.setAttribute('transform', `translate(0 ${n(p * 40)})`); e.setAttribute('opacity', 1 - p); }
        const p = pr(t, k.compaction - 0.2, 1.6, E.io), a = $('bob1'), b = $('bob2');
        if (a) a.setAttribute('transform', `rotate(${n(p * 500)} -36 0)`); if (b) b.setAttribute('transform', `translate(38 10) scale(${n(0.7 + 0.5 * p)}) rotate(${n(p * 700)}) translate(-38 -10)`);
        const d = $('perdu'); if (d) { const q = pr(t, k.perdre - 0.2, 0.9, E.in); d.setAttribute('transform', `translate(${n(10 + q * 20)} ${n(-18 + q * 60)}) rotate(${n(q * 200)})`); d.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); }
      },
    };
  };

  /* 11. Le vrai plafond : le limiteur. */
  plans['Le vrai plafond'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.vite - 0.4, z2 = k.compteur - 0.4, z3 = k.arrete - 0.4;
    const bx = tel ? 40 : 240, bw = tel ? 400 : 480, base = tel ? 450 : 400, pas = (tel ? 250 : 220) / 3000;
    const onde = many(30, (i) => `<rect data-id="o${i}" x="${n(bx + i * (bw / 30) + 2)}" y="${base}" width="${n(bw / 30 - 4)}" height="1" rx="3" fill="${TQ}"/>`);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + IN(W / 2, tel ? 300 : 264, 0.1, ecran(bw + 30, tel ? 330 : 300) + T(0, -(tel ? 136 : 122), 'tokens par réponse', { s: 20, f: BU }), 'fade') + onde
        + IN(W / 2, base - 2000 * pas, k.deux - 0.3, L(`M${-bw / 2} 0H${bw / 2}`, JA, 5, 'stroke-dasharray="14 9"') + G(-bw / 2 + 60, -20, ruban('2 000', 24, { f: JA })), 'etire')
        + qui(tel ? 392 : 850, sol, tel ? 120 : 190, k.leon - 0.5, 'leon', '', { fx: 'droite' }) + IN(tel ? 370 : 820, tel ? 516 : sol - 196, k.leon, bulle(tel ? 'Une garantie !' : 'Jamais plus|de 2 000 !', 'd', 22), 'pop', { z: k.albert - 0.2 })
        + qui(tel ? 90 : 110, sol, tel ? 120 : 180, k.albert - 0.4, 'albert', '') + IN(tel ? 150 : 110, tel ? 515 : 190, k.albert, ruban('effort au minimum', 20, { f: VE }), 'pop')
        + IN(W / 2, tel ? 80 : 84, k.lendemain - 0.2, ruban('Le lendemain, un cas compliqué', 22), 'pop')
        + IN(W / 2 + (tel ? 90 : 120), base - 3000 * pas + 4, k.troismille - 0.1, ruban('3 000 !', 34, { f: RG, tf: '#fff' }), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(tel ? 240 : 250, tel ? 300 : 300, k.vite - 0.2, qui(0, 100, tel ? 200 : 220, 0, 'robot', '', { fx: 'fade' }), 'fade') + IN(tel ? 310 : 310, tel ? 196 : 180, k.vite, bulle('Fais vite !', 'g', 26), 'pop')
        + IN(tel ? 240 : 670, tel ? 490 : 220, k.vite + 1.4, ruban(tel ? 'Ce n’est pas|une limite' : 'Ce n’est pas une limite', 28, { c: RG }), 'stamp')
        + IN(tel ? 240 : 670, tel ? 610 : 340, k.tendance - 0.2, terme('effort', 'une tendance', tel ? 280 : 320, 42), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z2}" data-z="${z3}">` + IN(W / 2, tel ? 150 : 130, k.budget - 0.2, terme('task budget', 'un compteur qui descend', tel ? 340 : 380, 42), 'stamp')
        + IN(tel ? 240 : 360, tel ? 340 : 300, k.compteur - 0.2, ecran(280, 130, JA) + `<g data-id="cpt">${T(0, 14, '3 000', { s: 60, f: JA, w: 900 })}</g>` + T(0, 46, 'il reste', { s: 19, f: BU }), 'pop')
        + qui(tel ? 240 : 680, sol, tel ? 160 : 210, k.compteur, 'robot', '') + IN(tel ? 240 : 360, tel ? 450 : 420, k.ralentit - 0.1, ruban(tel ? 'Il ralentit, le plus souvent' : 'Il ralentit de lui-même, le plus souvent', 20), 'rise')
        + IN(tel ? 400 : 680, tel ? 260 : 200, k.indication - 0.3, ruban('une indication', 24, { c: RG }), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z3}">` + IN(W / 2, tel ? 92 : 94, k.arrete - 0.2, ruban('Ce qui arrête vraiment : deux', tel ? 24 : 30, { f: JA }), 'stamp')
        + IN(tel ? 240 : 260, tel ? 240 : 300, k.max - 1.2, ecran(tel ? 420 : 400, tel ? 200 : 270, RG) + many(14, (i) => { const v = [30, 52, 44, 70, 88, 100, 100, 100, 96, 0, 0, 0, 0, 0][i]; return R(-170 + i * 25, (tel ? 44 : 70) - v, 18, v, TQ, 'rx="3"'); }) + L(`M-180 ${tel ? -60 : -34}H180`, RG, 7) + T(0, tel ? 78 : 112, 'max_tokens : une réponse', { s: 22, f: CR, max: 380 }), 'gauche')
        + IN(tel ? 240 : 700, tel ? 500 : 300, k.code - 0.3, ecran(tel ? 420 : 400, tel ? 250 : 270, VE) + T(0, tel ? -88 : -96, 'ton code : toute la tâche', { s: 22, f: CR }) + T(-110, -38, 'tours', { s: 22, f: BU }) + `<g data-id="tours">${T(-110, 4, '0', { s: 38, f: '#fff' })}</g>` + T(110, -38, 'dollars', { s: 22, f: BU }) + `<g data-id="dol">${T(110, 4, '0 $', { s: 38, f: '#fff' })}</g>` + IN(0, tel ? 68 : 76, k.stop - 0.2, C(0, 0, 44, RG, ct(5)) + T(0, 10, 'STOP', { s: 28, f: '#fff', w: 900 }), 'stamp'), 'droite') + '</g>',
      tick(t, $) {
        for (let i = 0; i < 30; i++) { const e = $('o' + i); if (!e) continue; const grand = pr(t, k.lendemain + 0.6 + i * 0.05, 0.6), base_ = 1200 + 500 * Math.abs(Math.sin(i * 2.3 + t * 3)); const v = t < k.lendemain ? base_ * pr(t, k.albert + 0.4 + i * 0.03, 0.5) + 60 : lerp(base_ * 0.4, i > 14 && i < 24 ? 3000 : base_, grand); const hh = Math.max(3, v * pas); e.setAttribute('y', n(base - hh)); e.setAttribute('height', n(hh)); e.setAttribute('fill', v > 2000 ? RG : TQ); }
        const c = $('cpt'); if (c) { const u = Math.max(0, t - k.compteur), v = t < k.ralentit ? 3000 - u * 420 : 3000 - (k.ralentit - k.compteur) * 420 - (t - k.ralentit) * 110; c.firstChild.textContent = String(Math.max(0, Math.round(v / 10) * 10)).replace(/\B(?=(\d{3})+$)/, '\u00a0'); }
        const a = $('tours'), d = $('dol'), q = pr(t, k.code, k.stop - k.code - 0.2, E.lin); if (a) a.firstChild.textContent = Math.round(q * 20); if (d) d.firstChild.textContent = Math.round(q * 5) + ' $';
      },
    };
  };

  /* 12. À toi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), op = blocs.find((b) => b.t === 'question').options;
    const ry = (i) => (tel ? 340 + i * 106 : 270 + i * 76), rw = tel ? 456 : 760;
    const det = [['2 s · 240 $ · 12 erreurs sur 100', 'Haiku', TQ], ['9 s · 4 800 $ · 3 erreurs sur 100', 'Opus medium', OG], ['24 s · 13 200 $ · 2 erreurs sur 100', 'Opus xhigh', RG]];
    const carteOp = (i) => { const it = op[i], [d, nom, c] = det[i], a = [k.un, k.deux, k.trois][i]; return IN(W / 2, ry(i), a - 0.2, plaquette(rw, tel ? 94 : 66, { sans: true }) + C(-rw / 2 + 38, 0, 21, c, ct(3)) + T(-rw / 2 + 38, 9, String(i + 1), { s: 26, f: NU, w: 900 }) + (tel ? T(-6, -8, nom, { s: 26, f: NU, w: 900 }) + T(6, 24, d, { s: 19, f: '#5a3a18', max: rw - 110 }) : T(-215, 9, nom, { s: 27, f: NU, w: 900 }) + T(80, 8, d, { s: 23, f: '#5a3a18', max: 420 })), 'gauche')
      + (i === 1 ? IN(W / 2 + rw / 2 - 34, ry(i), k.reveal, ok(27), 'stamp') : IN(W / 2 + rw / 2 - 34, ry(i), k.reveal + 0.2 + i * 0.1, ko(23), 'stamp')) + (i === 1 ? IN(W / 2, ry(i), k.reveal, R(-rw / 2 - 5, -(tel ? 52 : 38), rw + 10, tel ? 104 : 76, 'none', `rx="16" stroke="${VE}" stroke-width="6"`), 'pop') : ''); };
    const limites = [['10 s au plus', 'écran', k.dix], ['6 000 $ au plus', 'modèle', k.budget], ['4 $ par erreur', 'reprise', k.erreur]];
    return {
      html: IN(W / 2, tel ? 150 : 150, k.toi - 0.3, ruban('À toi !', 52, { f: JA }), 'stamp', { z: k.service - 0.2 }) + qui(W / 2, sol, tel ? 260 : 260, 0.1, 'robot', '', { z: k.service - 0.2 })
        + IN(W / 2, tel ? 100 : 96, k.service - 0.2, ruban(tel ? '60 000 factures par mois' : '60 000 factures contrôlées par mois', 28), 'pop')
        + qui(tel ? 240 : 480, sol, tel ? 230 : 240, k.comptable - 0.3, 'expert', '', { z: k.un - 0.4 }) + IN(tel ? 240 : 720, tel ? 380 : 330, k.comptable + 0.2, ruban('Un comptable attend', 22), 'pop', { z: k.un - 0.4 })
        + limites.map(([a, b, t], i) => IN(tel ? 86 + i * 154 : 200 + i * 280, tel ? 188 : 174, t - 0.2, ecran(tel ? 148 : 240, tel ? 100 : 84, RG) + T(0, tel ? -8 : -4, a, { s: tel ? 20 : 26, f: '#fff', max: tel ? 132 : 220 }) + T(0, tel ? 26 : 28, b, { s: 19, f: BU }), 'drop', { z: k.barree - 0.3 })).join('')
        + [0, 1, 2].map(carteOp).join('')
        + IN(W / 2, tel ? 664 : 508, k.trois + 7, ruban('À toi de choisir…', 24, { f: JA }), 'pop', { z: k.reveal - 0.2 })
        + IN(W / 2, tel ? 664 : 508, k.trois + 7.5, `<g data-id="attente">${R(-150, 22, 300, 8, JA, 'rx="4"')}</g>`, 'fade', { z: k.reveal - 0.2 })
        + IN(W / 2, tel ? 196 : 176, k.barree - 0.1, ecran(tel ? 456 : 760, 96, RG) + T(0, -6, '3 : moins d’erreurs, mais', { s: 26, f: CR }) + T(0, 28, 'temps et budget dépassés', { s: 26, f: '#ff9aa8', max: tel ? 420 : 700 }), 'pop', { z: k.haiku - 0.3 })
        + IN(W / 2, tel ? 196 : 176, k.haiku - 0.1, ecran(tel ? 456 : 760, 120, TQ) + IN(0, -20, k.sept - 0.1, T(0, 0, 'Haiku : 240 $ + 7 200 erreurs × 4 $', { s: 25, f: CR, max: tel ? 420 : 700 }), 'fade') + IN(0, 30, k.vingtneuf - 0.1, T(0, 0, '≈ 29 000 $', { s: 40, f: '#ff9aa8', w: 900 }), 'stamp'), 'pop', { z: k.douze - 0.3 })
        + IN(W / 2, tel ? 196 : 176, k.douze - 0.1, ecran(tel ? 456 : 760, 120, VE) + T(0, -12, 'Opus medium, tout compris', { s: 26, f: CR }) + T(0, 36, '12 000 $', { s: 44, f: VE, w: 900 }), 'stamp'),
      tick(t, $) { const a = $('attente'); if (a) a.setAttribute('transform', `scale(${n(1 - cl((t - k.trois - 7.5) / Math.max(1, k.reveal - k.trois - 7.7)))} 1)`); },
    };
  };

  /* 13. Quatre phrases : quatre pistes pour convaincre Léon. */
  plans['Quatre phrases'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ph = [[k.prends, 'Ce que je prends', 'et les limites respectées', VE], [k.ecarte, 'Ce que j’écarte', 'et pourquoi', RG], [k.perd, 'Ce qu’on perd', 'une seconde de marge', OR], [k.avis, 'À revoir si…', 'le volume grimpe', RO]];
    const ry = (i) => (tel ? 182 + i * 100 : 168 + i * 82), w = tel ? 456 : 600, x = tel ? 240 : 360;
    return {
      html: IN(W / 2, tel ? 96 : 92, k.quatre - 0.4, ruban('Quatre phrases suffisent', 30, { f: JA }), 'stamp')
        + ph.map(([a, t1_, t2, c], i) => IN(x, ry(i), a - 0.2, ecran(w, tel ? 90 : 72, c) + C(-w / 2 + 34, 0, 18, c, ct(2.5)) + T(-w / 2 + 34, 8, String(i + 1), { s: 22, f: NU }) + (tel ? T(28, -6, t1_, { s: 26, f: '#fff', max: 360 }) + T(28, 27, t2, { s: 20, f: BU, max: 360 }) : T(-w / 2 + 70, 9, t1_, { s: 27, f: '#fff', a: 'start' }) + T(w / 2 - 22, 8, t2, { s: 21, f: BU, a: 'end' })), 'gauche')).join('')
        + qui(tel ? 240 : 830, tel ? 700 : sol, tel ? 120 : 250, k.defendre - 0.2, 'leon', '', { fx: 'droite' }) + IN(tel ? 372 : 830, tel ? 630 : 196, k.defendre + 0.3, ruban('Léon', 24), 'pop')
        + IN(tel ? 100 : 830, tel ? 630 : 130, k.volume - 0.1, ruban(tel ? 'on refait|le devis' : 'on refait le devis', 20, { f: RO }), 'stamp'),
    };
  };

  /* 14. À retenir. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z = k.retiens - 0.3;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z}">` + qui(tel ? 240 : 480, sol, tel ? 230 : 270, 0.1, 'virginie', '')
        + IN(W / 2, tel ? 92 : 94, k.virginie, ruban(tel ? 'Virginie reprend|le grand modèle' : 'Virginie reprend le grand modèle', 28), 'pop')
        + IN(tel ? 122 : 220, tel ? 270 : 270, k.donc - 0.2, vu('w1', 200, 'facture') , 'gauche') + IN(tel ? 358 : 740, tel ? 270 : 270, k.moins - 0.5, vu('w2', 200, 'dépense totale'), 'droite')
        + IN(tel ? 122 : 220, tel ? 366 : 374, k.donc + 0.4, ruban('plus haute ↑', 24, { tf: '#c8203c' }), 'pop') + IN(tel ? 358 : 740, tel ? 366 : 374, k.moins, ruban('plus basse ↓', 24, { tf: '#0a7a62' }), 'stamp') + '</g>'
        + IN(W / 2, tel ? 96 : 92, k.retiens - 0.2, ruban('La règle à retenir', 30, { f: JA }), 'stamp')
        + IN(W / 2, tel ? 240 : 192, k.limite - 1, plaquette(tel ? 450 : 780, tel ? 160 : 120) + T(0, tel ? -14 : 12, tel ? 'Barre ce qui dépasse|une limite,' : 'Barre ce qui dépasse une limite,', { s: tel ? 32 : 38, f: NU, w: 900, max: tel ? 410 : 730 }), 'gauche')
        + IN(W / 2, tel ? 420 : 334, k.compare - 0.3, plaquette(tel ? 450 : 780, tel ? 160 : 120, { f: '#d8ffe8' }) + T(0, tel ? -14 : 12, tel ? 'puis compare le prix|du travail réussi,' : 'puis compare le prix du travail réussi,', { s: tel ? 32 : 38, f: NU, w: 900, max: tel ? 410 : 730 }), 'droite')
        + IN(W / 2, tel ? 560 : 432, k.essai - 0.4, ruban('pas celui de l’essai.', 30, { c: RG }), 'stamp'),
      tick(t, $) { aiguille($, 'w1', suit(t, [[0, 0.2], [k.donc + 0.3, 0.86]]), t); aiguille($, 'w2', suit(t, [[0, 0.85], [k.moins, 0.35]]), t); },
    };
  };

  /* 15. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 456 : 720, a = [k.cuisiniers, k.facture, k.essai];
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((x, y) => Math.abs(x - txt.length / 2) - Math.abs(y - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: IN(W / 2, tel ? 112 : 104, 0.2, ruban('Pour aller plus loin', 34, { f: JA }), 'pop') + qui(tel ? 240 : 890, tel ? 700 : sol, tel ? 130 : 150, k.fini, 'robot', '')
        + items.map((x, i) => { const y = (tel ? 238 : 196) + i * (tel ? 128 : 94), deux = tel && x.titre.length > 28, c = [OG, OR, TQ][i]; return IN(W / 2, y, a[i] - 0.3, `<a href="#/m/${x.vers}">${plaquette(w, tel ? 108 : 78, { sans: true })}${C(-w / 2 + 40, 0, 20, c, ct(3))}${T(-w / 2 + 40, 9, '›', { s: 32, f: NU, w: 900 })}${T(22, tel ? -26 : -8, x.quoi, { s: 19, w: 700, f: '#7a4a18', max: w - 100 })}${T(22, deux ? 4 : tel ? 18 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 25, f: NU, w: 900, max: w - 100 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* Un voile en haut pour les titres des chapitres. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="cm-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#0a1022" stop-opacity=".92"/><stop offset="1" stop-color="#0a1022" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#cm-voile)"/>` });
  /* D'un plan à l'autre : on pousse le curseur, la scène monte et la suivante arrive par la droite, comme une bande qui défile. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films['choix-modele-effort'] = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
