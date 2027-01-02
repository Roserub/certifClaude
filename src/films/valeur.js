/* « Choisir par la valeur », film « la salle des pesées » : le comptoir de la page, sa grande balance de laiton, sa lampe d'émail vert,
   ses poids, ses pièces et ses registres. Chaque idée est un objet qu'on pose, qu'on mesure à la toise, qu'on pèse ; le sommelier finit au tiroir. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#va-${id})`;
  const INK = '#1c0c22', PAP = '#fff2d8', OR = '#ffc95c', CHAUD = '#ffd38a', ROU = '#ff4d6d', VE = '#3ddc97', BL = '#8fc4ff', VI = '#c3a4ff', GRIS = '#6d5a70';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="va-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((v, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="va-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#170a20', '#33163a', '#54283a']) + lg('lai', ['#8a5416', '#fff0b4', '#e0a23a', '#7a4712'], 1, 0) + lg('or', ['#fff3b8', '#f0b030', '#a86a12'], 1, 0) + lg('bois', ['#9a6038', '#3f2016']) + lg('plat', ['#dc9c5c', '#8a5430'])
    + lg('email', ['#4fb497', '#12463a']) + lg('cone', ['#ffd98a55', '#ffd98a00']) + lg('fer', ['#7a72b4', '#37315e', '#221d3e'], 1, 0) + lg('from', ['#ffe58a', '#f0ac28']) + lg('tel', ['#ff7a80', '#b81e44']) + lg('par', ['#fff6e0', '#eed9ae'])
    + halo('h', '#ffcf7a', 0.75) + halo('h-v', '#5cf0b0', 0.55) + halo('h-r', '#ff4d6d', 0.6);

  /* ---------- Les objets du comptoir ---------- */
  const lueur = (x, y, rx, ry, c = 'h') => EL(x, y, rx, ry, U(c));
  const ombre = (x, y, rx, ry = 9) => EL(x, y, rx, ry, '#0a0306', 'opacity=".5"');
  const pile = (x, y, q, r = 22) => many(q, (i) => EL(x, y - i * r * 0.3, r, r * 0.32, U('or'), ct(2))) + (q ? EL(x - r * 0.2, y - (q - 1) * r * 0.3 - 1, r * 0.45, r * 0.12, '#fff', 'opacity=".6"') : '');
  /* Un parchemin, centré ; « | » passe à la ligne. */
  const carte = (w, h, o = {}) => R(-w / 2 + 5, -h / 2 + 7, w, h, '#0a0210', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || U('par'), `rx="10" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`) + R(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 'none', 'rx="6" stroke="#b8893c" stroke-width="1.5" opacity=".65"');
  const etiq = (txt, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.54 + 36, h = li.length * s * 1.2 + s * 0.8; return carte(l, h, o) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.tf || INK, w: 800, max: l - 20 }); };
  /* Le nom officiel : plaque d'émail vert sertie de laiton. */
  const terme = (mot, sous, l = 420) => { const li = String(sous).split('|'), h = 68 + li.length * 25; return R(-l / 2 + 5, -h / 2 + 8, l, h, '#0a0210', 'rx="16" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('lai'), `rx="16" ${ct(3)}`) + R(-l / 2 + 8, -h / 2 + 8, l - 16, h - 16, U('email'), `rx="10" ${ct(2)}`) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (l / 2 - 16), b * (h / 2 - 16), 3.5, '#ffe9a6')).join('') + T(0, -h / 2 + 52, mot, { s: 38, f: '#fff6d8', w: 900, max: l - 56 }) + T(0, -h / 2 + 82, sous, { s: 20, f: '#d6fff0', w: 650, max: l - 44 }); };
  /* Un poids de laiton (ou de fonte), posé en (0,0). */
  const poids = (s = 1, o = {}) => K(0, 0, s, ombre(0, 1, 48, 7) + F('M-42 0L-34 -72H34L42 0Z', o.fer ? U('fer') : U('lai'), ct(3.5)) + R(-11, -96, 22, 26, o.fer ? U('fer') : U('lai'), ct(3)) + C(0, -102, 17, o.fer ? U('fer') : U('lai'), ct(3)) + L('M-26 -14H26M-22 -60H22', o.fer ? '#a8a0e0' : '#7a4712', 3) + (o.txt ? T(0, -28, o.txt, { s: 30, f: o.fer ? '#fff' : INK, w: 900, max: 62 }) : ''));
  /* Le sommelier : une meule au nœud papillon, son entame et ses yeux. */
  const fromage = (s = 1) => K(0, 0, s, ombre(0, 2, 66) + F('M-58 -54V-10C-58 8 58 8 58 -10V-54Z', '#e09a1f', ct(3.5)) + EL(0, -54, 58, 22, U('from'), ct(3.5)) + F('M0 -54L50 -66C56 -62 58 -58 58 -54Z', '#fff0b8', ct(2)) + [[-30, -58, 9, 4], [6, -46, 7, 3], [24, -62, 6, 3]].map((a) => EL(...a, '#e9a92e')).join('') + C(-16, -28, 5, INK) + C(16, -28, 5, INK) + C(-14, -30, 1.6, '#fff') + C(18, -30, 1.6, '#fff') + L('M-12 -15q12 11 24 0', INK, 3.5) + F('M0 2L-22 -8V14ZM0 2L22 -8V14Z', '#d8397a', ct(2.5)) + C(0, 2, 5, '#d8397a', ct(2.5)));
  /* L'outil : un dossier à sangle et son tampon mécanique. */
  const dossier = (s = 1) => K(0, 0, s, ombre(0, 2, 70) + F('M-58 -8V-96H-22L-10 -82H58V-8Z', '#2f8f86', ct(3.5)) + R(-48, -88, 92, 66, PAP, `${ct(2.5)} transform="rotate(-4)"`) + L('M-36 -70H28M-36 -56H30M-36 -42H10', '#a8865c', 4) + F('M-66 0L-56 -58H68L56 0Z', '#4fc0b0', ct(3.5)) + R(-22, -40, 44, 22, U('lai'), `rx="5" ${ct(2.5)}`) + C(0, -29, 5, INK));
  /* La réponse instantanée : un téléphone de bakélite. */
  const telephone = (s = 1) => K(0, 0, s, ombre(0, 2, 68) + F('M-54 0L-38 -58H38L54 0Z', U('tel'), ct(3.5)) + C(0, -28, 20, PAP, ct(3)) + many(8, (i) => C(Math.cos((i / 8) * 6.28) * 13, -28 + Math.sin((i / 8) * 6.28) * 13, 3, INK)) + L('M-46 -72Q-46 -96 -22 -90H22Q46 -96 46 -72', INK, 22) + L('M-46 -72Q-46 -96 -22 -90H22Q46 -96 46 -72', '#e83e5c', 14) + R(-18, -66, 36, 10, INK, 'rx="3"'));
  const etoile = (x, y, r, c = '#fff6c8') => F(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, c);
  const eclats = (x, y, rx, ry, q = 7, g = 3) => { const h = des(g); return many(q, (i) => G(x + (h() - 0.5) * 2 * rx, y + (h() - 0.5) * 2 * ry, AMB('pulse', 0.5, 0.9 + h(), etoile(0, 0, 7 + h() * 9), h()))); };
  /* La grande balance : le pied en (0,0), le fléau à 240 de haut. penche(angle) la fait vivre. */
  const plateau = (id, corps) => `<g data-id="${id}">` + L('M0 0L-56 108M0 0L56 108', INK, 6) + L('M0 0L-56 108M0 0L56 108', '#ffe9a6', 2.5) + EL(0, 108, 66, 11, '#ffe9a6', ct(3)) + F('M-66 108Q0 128 66 108Q58 142 0 142Q-58 142 -66 108Z', U('lai'), ct(3.5)) + C(0, 0, 8, U('lai'), ct(3)) + `<g transform="translate(0 108)">${corps}</g></g>`;
  const balance = (g, d, o = {}) => ombre(0, 2, 96) + R(-76, -22, 152, 22, U('lai'), `rx="7" ${ct(3.5)}`) + F('M-22 -20L-9 -236H9L22 -20Z', U('lai'), ct(3.5)) + F('M-9 -246L0 -292L9 -246Z', U('lai'), ct(3))
    + `<g data-id="${o.id || 'b'}f">${R(-158, -249, 316, 18, U('or'), `rx="9" ${ct(3.5)}`)}${L('M-140 -244H140', '#fff', 2.5, 'opacity=".6"')}</g>` + C(0, -240, 21, U('lai'), ct(3.5)) + C(0, -240, 7, INK)
    + plateau((o.id || 'b') + 'g', g) + plateau((o.id || 'b') + 'd', d);
  const penche = ($, a, id = 'b') => { const r = (a * Math.PI) / 180, dx = Math.cos(r) * 150, dy = Math.sin(r) * 150; $(id + 'f')?.setAttribute('transform', `rotate(${n(a)} 0 -240)`); $(id + 'g')?.setAttribute('transform', `translate(${n(-dx)} ${n(-240 - dy)})`); $(id + 'd')?.setAttribute('transform', `translate(${n(dx)} ${n(-240 + dy)})`); };
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h, o.v != null ? { v: o.v } : {}) + (nom ? G(0, 2, etiq(nom, 19)) : ''), o.fx || 'rise', { z: o.z });
  /* Une bulle, le bec en (0,0). */
  const dit = (txt, cote = 'g', s = 21) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.54 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, PAP, `${ct(3)}`) + T(x + l / 2, b - h + s * 1.28, txt, { s, f: INK, w: 750, max: l - 20 }); };
  const montre = (el, v) => { if (el) el.style.opacity = v; };
  const pose = (el, x, y, extra = '') => el?.setAttribute('transform', `translate(${n(x)} ${n(y)})${extra}`);
  const SOL = (tel) => (tel ? 520 : 398);

  /* ---------- La salle ---------- */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(77), TEINTES = ['#7a3a4a', '#8a5a2a', '#4a3a72', '#9a6a2a', '#2f5a52'], P = tel ? 160 : 192;
    const niches = many(Math.ceil(W / P), (i) => { const x = i * P + (tel ? 5 : 16), w = P - 30; return F(`M${x} ${sol}V150Q${x} 76 ${x + w / 2} 76Q${x + w} 76 ${x + w} 150V${sol}Z`, '#12081a', 'opacity=".55"') + L(`M${x} ${sol}V150Q${x} 76 ${x + w / 2} 76Q${x + w} 76 ${x + w} 150V${sol}`, '#c98a26', 3, 'opacity=".3"')
      + many(3, (j) => { const y = 186 + j * ((sol - 196) / 3); let s = R(x + 5, y, w - 10, 7, '#6a3a24', 'opacity=".75"'); for (let a = x + 12; a < x + w - 24;) { const l = 10 + h() * 13, t = 30 + h() * 30; if (h() > 0.25) s += R(a, y - t, l, t, TEINTES[Math.floor(h() * 5)], 'rx="2" opacity=".45"') + R(a + 2, y - t + 7, l - 4, 3, OR, 'opacity=".3"'); a += l + 3; } return s; }); });
    const lampe = (x) => L(`M${x} -5V66`, INK, 7) + L(`M${x} -5V66`, '#c98a26', 3, 'stroke-dasharray="7 5"') + F(`M${x - 30} 106L${x - 110} ${sol + 10}H${x + 110}L${x + 30} 106Z`, U('cone')) + lueur(x, 110, 110, 70) + F(`M${x - 48} 100Q${x - 44} 68 ${x} 64Q${x + 44} 68 ${x + 48} 100Z`, U('email'), ct(3)) + R(x - 52, 96, 104, 9, U('lai'), `rx="4" ${ct(2.5)}`);
    const comptoir = R(-10, sol, W + 20, 20, U('plat'), ct(3)) + L(`M0 ${sol + 4}H${W}`, '#ffe0a8', 2.5, 'opacity=".6"') + R(-10, sol + 20, W + 20, H - sol, U('bois'))
      + many(Math.ceil(W / (tel ? 160 : 192)), (i) => { const w = tel ? 160 : 192, x = i * w; return R(x + 14, sol + 38, w - 28, H - sol - 52, 'none', 'rx="8" stroke="#2a120c" stroke-width="4" opacity=".7"') + R(x + 20, sol + 44, w - 40, H - sol - 64, 'none', 'rx="5" stroke="#d99a5c" stroke-width="1.5" opacity=".35"') + C(x + w / 2, sol + 62, 7, U('lai'), ct(2)); });
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + `<g data-id="salle">${niches}</g>` + AMB('pulse', 0, 3, lampe(tel ? 34 : 60) + lampe(W - (tel ? 34 : 60))) + comptoir
        + many(22, (i) => G((i * 223) % W, 90 + ((i * 89) % (sol - 120)), AMB('bob', 10, 4 + (i % 4), C(0, 0, 1.2 + (i % 3) * 0.6, CHAUD, 'opacity=".4"'), i * 0.13))),
      tick(t, $, { k, p }) { const av = k ? k - 1 + E.io(p) : 0; $('salle').setAttribute('transform', `translate(${n(-((av * 34) % P))} 0)`); },
    };
  }

  /* ================= Les scènes ================= */
  const plans = {};

  plans['Trois idées, un seul budget'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), xs = tel ? [82, 240, 398] : [308, 480, 652], s = tel ? 0.92 : 1.05, noms = ['Le sommelier', 'L’outil', 'Le téléphone'], sous = ['conseille les clients', 'préremplit les dossiers', 'répond aussitôt'], heures = [k.sommelier, k.outil, k.tel];
    const objets = [fromage, dossier, telephone];
    const bourse = ombre(0, 2, 76) + F('M-36 -108Q-14 -92 -24 -84Q-82 -46 -66 -14Q-50 6 0 4Q50 6 66 -14Q82 -46 24 -84Q14 -92 36 -108Q18 -100 0 -108Q-18 -100 -36 -108Z', '#c98a4a', ct(4)) + L('M-26 -86Q0 -78 26 -86', '#7a1f3a', 9) + T(0, -30, '€', { s: 52, f: '#5a2f10', w: 900 });
    return {
      html: IN(W / 2, sol, 0.1, K(0, 0, tel ? 1.1 : 1.2, bourse + pile(-84, -2, 4, 17) + pile(86, -2, 3, 17)), 'drop', { z: k.albert - 0.2 })
        + IN(W / 2, tel ? 150 : 118, 0.3, etiq(tel ? 'Virginie peut financer|une amélioration' : 'Virginie peut financer une amélioration', 25), 'pop', { z: k.une })
        + IN(W / 2, tel ? 150 : 118, k.une, etiq(tel ? 'UNE seule,|cette année' : 'UNE seule, cette année', 32, { c: ROU }), 'stamp', { z: k.albert - 0.2 })
        + objets.map((f, i) => { const y = 268 + i * 125; return `<g data-id="o${i}">${tel
          ? IN(240, y, heures[i], R(-214, -4, 428, 16, U('plat'), `rx="5" ${ct(3)}`), 'etire') + IN(112, y, heures[i], f(0.92), 'drop') + IN(322, y - 66, heures[i] + 0.3, etiq(noms[i], 22, { l: 220 }), 'pop') + IN(322, y - 22, heures[i] + 0.6, T(0, 0, sous[i], { s: 19, f: '#ffe9c4', w: 700, max: 240 }), 'fade')
          : IN(xs[i], sol, heures[i], f(s), 'drop') + IN(xs[i], sol + 42, heures[i] + 0.3, etiq(noms[i], 22), 'pop') + IN(xs[i], sol + 86, heures[i] + 0.6, T(0, 0, sous[i], { s: 18, f: '#ffe9c4', w: 650, max: 168 }), 'fade', { z: k.quoi - 0.2 })}</g>`; }).join('')
        + IN(W / 2, tel ? 120 : 104, k.albert, etiq('Trois idées', 32), 'pop', { z: k.adore - 0.2 })
        + qui(tel ? 88 : 112, H - 22, tel ? 152 : 236, k.albert - 0.2, 'albert', 'Albert')
        + `<g data-fx="fade" data-a="${k.adore}" data-z="${k.quoi - 0.1}">${lueur(tel ? 112 : xs[0], tel ? 220 : sol - 60, 130, 120)}${eclats(tel ? 112 : xs[0], tel ? 220 : sol - 70, 90, 70, 10, 5)}</g>`
        + IN(tel ? 240 : xs[0], tel ? 120 : sol - 190, k.adore + 0.2, etiq('La salle adore !', 25, { c: '#d8397a' }), 'stamp', { z: k.quoi - 0.2 })
        + qui(tel ? 226 : 206, H - 22, tel ? 132 : 112, k.adore - 0.1, 'client', '', { z: k.quoi - 0.2, v: 1 }) + qui(tel ? 360 : 414, H - 22, tel ? 132 : 112, k.adore + 0.1, 'employe', '', { z: k.quoi - 0.2, v: 1 })
        + many(6, (i) => IN(tel ? 196 + i * 44 : xs[0] - 60 + i * 30, tel ? 596 - (i % 2) * 20 : sol - 112 - (i % 2) * 22, k.adore + 0.4 + i * 0.22, AMB('bob', 6, 1.4, F('M0 8C-18-4-10-18 0-8C10-18 18-4 0 8z', '#ff6f9a', ct(2)), i * 0.2), 'pop', { z: k.quoi - 0.2 }))
        + qui(tel ? 392 : 850, H - 22, tel ? 162 : 246, k.quoi - 0.3, 'virginie', 'Virginie')
        + IN(tel ? 240 : 520, tel ? 120 : 168, k.quoi, etiq(tel ? 'Et l’hôtel,|il y gagne quoi ?' : 'Et l’hôtel, il y gagne quoi ?', tel ? 32 : 36, { c: OR, e: 5 }), 'stamp'),
      tick(t, $) { const p = pr(t, k.adore, 0.6, E.io) - pr(t, k.quoi, 0.5, E.io); for (const i of [1, 2]) montre($('o' + i), 1 - 0.6 * p); },
    };
  };

  plans['La balance'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), bx = W / 2, by = tel ? 590 : 480, s = tel ? 0.98 : 1;
    const coutPoids = `<g data-fx="drop" data-a="${k.cout}" data-z="${k.pose - 0.2}">${pile(-18, -2, 6, 22)}${pile(22, 0, 4, 20)}</g>`;
    const gain = `<g data-fx="drop" data-a="${k.rapporte}" data-z="${k.pose - 0.2}">${F('M-26 -62H26Q30 -30 8 -24L6 -10H18V0H-18V-10H-6L-8 -24Q-30 -30 -26 -62Z', U('or'), ct(3))}${L('M-26 -54Q-46 -52 -30 -36M26 -54Q46 -52 30 -36', INK, 6)}</g>`;
    const trois = IN(-34, -2, k.pose, dossier(0.5), 'drop', { z: k.choisit }) + IN(34, -2, k.pose + 0.35, telephone(0.48), 'drop', { z: k.choisit }) + IN(0, -14, k.pose + 0.7, fromage(0.72), 'drop', { z: k.choisit }) + `<g data-fx="fade" data-a="${k.brille - 0.2}" data-z="${k.eclats}">${lueur(0, -50, 120, 100)}${eclats(0, -56, 80, 55, 9, 11)}</g>`;
    return {
      html: `<g transform="translate(${bx} ${by}) scale(${s})">${balance(coutPoids, gain + trois + `<g data-fx="drop" data-a="${k.paie}">${poids(0.85, { txt: '?' })}</g>`)}</g>`
        + IN(W / 2, tel ? 110 : 102, k.balance, etiq(tel ? 'Une grande|balance' : 'Une grande balance', 30), 'pop', { z: k.cout - 0.1 })
        + IN(tel ? 120 : 184, tel ? 150 : 142, k.cout, etiq(tel ? 'Ce que|ça coûte' : 'Ce que ça coûte', 26, { c: ROU }), 'gauche', { z: k.pose - 0.2 })
        + IN(tel ? 360 : 776, tel ? 150 : 142, k.rapporte, etiq(tel ? 'Ce que ça|rapporte' : 'Ce que ça rapporte', 26, { c: VE }), 'droite', { z: k.pose - 0.2 })
        + qui(tel ? 86 : 108, H - 12, tel ? 140 : 236, k.pose - 0.2, 'albert', tel ? '' : 'Albert', { z: k.poids - 0.2 })
        + IN(tel ? 90 : 190, tel ? 330 : 190, k.brille, dit(tel ? 'Celle-là|brille !' : 'Celle-là brille le plus !'), 'pop', { z: k.trompe - 0.1 })
        + IN(tel ? 90 : 176, tel ? 470 : 150, k.trompe, ko(tel ? 40 : 46), 'stamp', { z: k.poids - 0.2 })
        + IN(W / 2, tel ? 662 : 100, k.trompe + 0.1, etiq('C’est là qu’il se trompe', 27, { c: ROU }), 'stamp', { z: k.poids - 0.2 })
        + IN(W / 2, tel ? 120 : 108, k.poids, etiq(tel ? 'Des poids,|pas des éclats' : 'Des poids, pas des éclats', 34, { c: OR, e: 5 }), 'pop', { z: k.choisit - 0.2 })
        + qui(tel ? 398 : 860, H - 12, tel ? 140 : 236, k.choisit + 0.2, 'virginie', tel ? '' : 'Virginie')
        + IN(W / 2, tel ? 120 : 104, k.paie - 0.3, etiq(tel ? 'L’unité de poids :|celle qui paie la choisit' : 'Celle qui paie choisit l’unité de poids', tel ? 26 : 32, { c: VE, e: 5 }), 'stamp'),
      tick(t, $) {
        const a = lerp(0, -9, pr(t, k.cout + 0.2, 0.8, E.back)) + 9 * pr(t, k.rapporte + 0.2, 0.8, E.back) + 11 * pr(t, k.pose + 0.5, 0.8, E.back) * (1 - pr(t, k.choisit, 0.6)) - 12 * pr(t, k.choisit, 0.6) * (1 - pr(t, k.paie, 0.5)) + 10 * pr(t, k.paie + 0.4, 0.9, E.back);
        penche($, a + Math.sin(t * 1.7) * 0.9);
      },
    };
  };

  plans['Ce que Virginie achète'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    /* Le cadran d'un dossier : trente minutes, puis vingt. */
    const cadran = C(0, 0, 112, U('lai'), ct(4)) + C(0, 0, 96, U('par'), ct(3)) + many(12, (i) => L(`M0 -88V-76`, INK, 4, `transform="rotate(${i * 30})"`)) + '<g data-id="sect"></g>' + `<g data-id="aig">${L('M0 0V-74', ROU, 8)}</g>` + C(0, 0, 11, INK);
    const trois = [['comptable', 'eff', 'Efficiency', 'le même travail,|moins cher', 'expert', 'La comptable', OR], ['accueil', 'prod', 'Productivity', 'la même équipe,|plus de dossiers', 'employe', 'L’accueil', BL], ['sommelier', 'transfo', 'Transformation', 'ce qui|n’existait pas', null, 'Le sommelier', VI]];
    const colonnes = trois.map(([a, b, mot, sens, who, nom, c], i) => {
      const x = tel ? 240 : 180 + i * 300, y = tel ? 110 + i * 148 : 0;
      if (tel) return `<g data-fx="fade" data-a="0" data-z="${k.reste - 0.2}">${IN(x, y + 60, k[a], carte(440, 132, { c: INK }), 'gauche') + IN(66, y + 122, k[a] + 0.1, who ? perso(who, 116, { v: 1 }) : fromage(0.7), 'rise') + IN(296, y + 32, k[b], T(0, 0, mot, { s: 32, f: '#5a2f8a', w: 900, max: 270 }), 'stamp') + IN(296, y + 66, k[b] + 0.3, T(0, 0, sens.replace('|', ' '), { s: 19, f: INK, max: 290 }), 'fade') + IN(296, y + 106, k[a] + 0.2, T(0, 0, nom, { s: 19, f: '#8a5a2a', max: 280 }), 'fade')}</g>`;
      return `<g data-fx="fade" data-a="0" data-z="${k.reste - 0.2}">${IN(x, sol, k[a], who ? perso(who, 196, { v: 1 }) : fromage(1.15), 'rise') + IN(x, sol + 40, k[a] + 0.2, etiq(nom, 20), 'pop') + IN(x, 116, k[b], terme(mot, sens, 284), 'drop')}</g>`;
    }).join('');
    const cinq = [['Efficiency', OR, false], ['Productivity', BL, false], ['Transformation', VI, false], ['Solution|cost', ROU, true], ['Performance|SLAs', '#ff9a52', true]];
    const pos = (i) => (tel ? [i < 3 ? 82 + i * 158 : 160 + (i - 3) * 160, i < 3 ? 360 : 540] : [112 + i * 168, sol]);
    const heure = (i) => (i < 3 ? k.reste - 0.1 + i * 0.15 : i === 3 ? k.cout : k.delai);
    const poids5 = cinq.map(([nom, c, fer], i) => { const [x, y] = pos(i); return `<g data-id="w${i}">${IN(x, y, heure(i), poids(tel ? 0.9 : 1.05, { fer }), 'drop') + IN(x, y + 38, heure(i) + 0.2, etiq(nom, tel ? 19 : 21, { c, e: 4, l: tel ? 158 : 168 }), 'pop')}</g>`; }).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.comptable - 0.3}">${IN(W / 2, tel ? 340 : 270, 0.2, cadran, 'pop')}${IN(W / 2, tel ? 130 : 110, 0.4, etiq(tel ? 'Rapporter,|mais quoi ?' : 'Rapporter, mais quoi ?', 32), 'pop', { z: k.progres - 0.1 })}${IN(W / 2, tel ? 130 : 110, k.progres, etiq(tel ? 'Un dossier :|30 min → 20 min' : 'Un dossier : de 30 à 20 minutes', 30, { c: OR }), 'stamp')}${IN(tel ? 110 : 250, tel ? 560 : sol, k.progres, dossier(tel ? 0.9 : 1.1), 'drop')}${IN(tel ? 370 : 710, tel ? 560 : sol, k.vingt, pile(0, 0, 7, 28), 'rise')}</g>`
        + colonnes + poids5
        + IN(W / 2, tel ? 120 : 108, k.reste, etiq(tel ? 'Et deux poids qui|servent de limite' : 'Et deux poids qui servent souvent de limite', 27), 'pop', { z: k.examen - 0.2 })
        + IN(W / 2, tel ? 120 : 112, k.examen, terme('Value pillars', 'les cinq piliers de valeur', tel ? 420 : 440), 'stamp', { z: k.phrase - 0.1 })
        + IN(W / 2, tel ? 120 : 108, k.phrase, etiq(tel ? 'La phrase de celle|qui paie choisit' : 'La phrase de celle qui paie dit lequel compte', 27, { c: VE }), 'pop', { z: k.virginie - 0.3 })
        + qui(tel ? 402 : 894, H - 8, tel ? 136 : 134, k.virginie - 0.3, 'virginie', '')
        + IN(tel ? 170 : 560, tel ? 180 : 156, k.virginie, dit(tel ? '« Chaque dossier doit|nous coûter moins cher »' : '« Chaque dossier doit nous coûter moins cher »', tel ? 'g' : 'd', 24), 'pop')
        + IN(tel ? 150 : 370, tel ? 662 : 516, k.achete, etiq(tel ? 'Elle achète|Efficiency' : 'Elle achète de l’efficacité : Efficiency', tel ? 26 : 24, { c: VE, e: 5 }), 'stamp')
        + `<g data-fx="fade" data-a="${k.achete}">${lueur(...(tel ? [82, 310, 100, 110] : [112, sol - 80, 110, 130]), 'h-v')}</g>`,
      tick(t, $) {
        const a = $('aig'); if (a) { const v = lerp(180, 120, pr(t, k.vingt - 0.2, 0.9, E.io)); a.setAttribute('transform', `rotate(${n(v * pr(t, k.progres - 0.6, 0.7, E.io))})`); const r = (v * Math.PI) / 180, on = pr(t, k.progres, 0.4); $('sect').innerHTML = `<path d="M0 0V-70A70 70 0 ${v > 180 ? 1 : 0} 1 ${n(Math.sin(r) * 70)} ${n(-Math.cos(r) * 70)}Z" fill="${OR}" opacity="${n(on * 0.6)}"/>`; }
        const p = pr(t, k.achete - 0.1, 0.8, E.back); const w = $('w0'); if (w) w.setAttribute('transform', `translate(0 ${n(-p * (tel ? 22 : 36))})`); for (let i = 1; i < 5; i++) montre($('w' + i), 1 - 0.55 * cl(p));
      },
    };
  };

  plans['Gagner du temps, combien ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 336 : 262;
    const chrono = R(-16, -146, 32, 26, U('lai'), `rx="5" ${ct(3)}`) + C(0, 0, 124, U('lai'), ct(4)) + C(0, 0, 108, U('par'), ct(3)) + many(20, (i) => L(`M0 -100V-${i % 5 ? 92 : 86}`, INK, i % 5 ? 2.5 : 4, `transform="rotate(${i * 18})"`))
      + T(0, -62, '0', { s: 20, f: INK }) + `<g data-id="aig">${L('M0 12V-82', ROU, 7)}</g>` + C(0, 0, 10, INK) + `<g data-id="qm">${T(0, 34, '?', { s: 96, f: GRIS, w: 900 })}</g><g data-id="v12" opacity="0">${R(-74, 26, 148, 66, PAP, `rx="12" ${ct(3)}`)}${T(0, 58, '12 min', { s: 36, f: INK, w: 900 })}</g><g data-id="v8" opacity="0">${T(0, 82, 'visé : 8 min', { s: 22, f: '#0d6b48', w: 900 })}</g>`
      + `<g data-id="cible" opacity="0">${F('M0 -108L-13 -132H13Z', VE, ct(3))}${L('M0 -108V-70', VE, 7)}</g>`;
    const coches = [['quatre', 'Avant : 12 min'], ['vise', 'Visé : 8 min'], ['qui', 'La comptable'], ['date', 'Dans 3 mois']];
    const toile = L('M-70 -40Q-30 -30 -10 -60M-70 -10Q-34 -8 0 -60M-70 -60H0V10M-70 -60L-16 10', '#e8dcff', 1.6, 'opacity=".75"');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.monte - 0.4}">${G(cx, cy, chrono)}</g>`
        + qui(tel ? 80 : 130, H - 22, tel ? 144 : 240, 0.1, 'albert', 'Albert', { z: k.mesurent - 0.2 })
        + IN(tel ? 110 : 190, tel ? 150 : 168, k.outil, dit(tel ? 'Mon outil fera|gagner du temps !' : 'Mon outil fera gagner|du temps !', 'g', 22), 'pop', { z: k.silence })
        + qui(tel ? 398 : 830, H - 22, tel ? 144 : 240, k.combien - 0.4, 'leon', 'Léon', { z: k.mesurent - 0.2 })
        + IN(tel ? 372 : 776, tel ? 520 : 170, k.combien, dit(tel ? 'Combien,|aujourd’hui ?' : 'Combien de temps,|aujourd’hui ?', 'd', 22), 'pop', { z: k.avant - 0.1 })
        + IN(cx + (tel ? 100 : 112), cy - 70, k.silence, toile, 'fade', { z: k.mesurent })
        + IN(cx, tel ? 130 : 96, k.silence, etiq('Silence…', 30, { tf: GRIS }), 'pop', { z: k.personne - 0.1 })
        + IN(cx, tel ? 130 : 96, k.personne, etiq('Personne n’a mesuré', 30, { c: ROU }), 'stamp', { z: k.avant - 0.1 })
        + IN(cx, tel ? 130 : 110, k.baseline - 0.5, terme('Baseline', 'le chiffre d’avant, mesuré avant', tel ? 420 : 440), 'stamp', { z: k.mesurent - 0.1 })
        + IN(cx, tel ? 130 : 96, k.avant, etiq(tel ? 'Sans chiffre d’avant,|aucun gain prouvé' : 'Sans le chiffre d’avant, aucun gain prouvé', 25), 'pop', { z: k.baseline - 0.6 })
        + IN(cx, tel ? 130 : 96, k.mesurent, etiq('Alors ils mesurent', 30), 'pop', { z: k.huit - 0.1 })
        + IN(cx, tel ? 130 : 96, k.huit, etiq('La promesse : 8 minutes', 30, { c: VE }), 'pop', { z: k.quatre - 0.1 })
        + qui(tel ? 398 : 806, H - 22, tel ? 144 : 228, k.comptable - 0.2, 'expert', 'La comptable', { z: k.monte - 0.4 })
        + IN(tel ? 100 : 186, tel ? 590 : 300, k.mois, carte(150, 120, { c: INK }) + R(-75, -60, 150, 28, ROU, `rx="8" ${ct(3)}`) + T(0, 22, '3 mois', { s: 38, f: INK, w: 900 }) + T(0, 47, 'après', { s: 19, f: '#7a4a2a' }), 'drop', { z: k.quatre - 0.1 })
        + `<g data-fx="fade" data-a="0" data-z="${k.monte - 0.3}">${coches.map(([a, txt], i) => IN(tel ? (i % 2 ? 358 : 122) : (i < 2 ? 150 : 810), tel ? (i < 2 ? 136 : 556) + (tel && i >= 2 ? 0 : 0) : 196 + (i % 2) * 110, k[a], etiq(txt, tel ? 21 : 24, { l: tel ? 220 : 232, c: VE }) + G(tel ? -96 : -104, -30, ok(17)), 'stamp')).join('')}</g>`
        + `<g data-fx="fade" data-a="${k.monte - 0.4}"><g transform="translate(${cx} ${tel ? 630 : 490})">${balance('', '<g data-id="dos">' + dossier(0.8) + '</g>')}</g></g>`
        + IN(cx, tel ? 130 : 100, k.monte, etiq(tel ? 'Mesurable : elle peut|monter sur la balance' : 'Mesurable : l’idée peut monter sur la balance', 27, { c: VE }), 'stamp'),
      tick(t, $) {
        const a = $('aig'); if (a) { const v = 216 * pr(t, k.douze - 0.5, 1, E.io) - 72 * pr(t, k.huit, 0.8, E.io); const cherche = t > k.combien && t < k.silence ? Math.sin((t - k.combien) * 5) * 60 : 0; a.setAttribute('transform', `rotate(${n(v + cherche)})`); }
        const m = t >= k.douze; montre($('qm'), m ? 0 : 1); montre($('v12'), m ? 1 : 0); montre($('v8'), t >= k.huit ? 1 : 0); const c = $('cible'); if (c) { montre(c, t >= k.huit ? 1 : 0); c.setAttribute('transform', 'rotate(144)'); }
        const p = pr(t, k.monte, 0.7, E.in); pose($('dos'), 0, -(1 - p) * 200); penche($, 10 * pr(t, k.monte + 0.7, 0.7, E.back) + Math.sin(t * 2) * 0.6);
      },
    };
  };

  plans['La barre avant la balance'] = ({ k, W, H, tel }) => {
    const base = tel ? 540 : 430, ech = (tel ? 330 : 300) / 38000, yb = base - 15000 * ech;
    const xs = tel ? [86, 216, 346] : [270, 450, 630], lot = [['L’outil', 9000, '9 000 €', dossier], ['Sommelier', 14000, '14 000 €', fromage], ['Réponse|instantanée', 38000, '38 000 €', telephone]];
    const colonne = ([nom, v, txt, ico], i) => { const h = v * ech, q = Math.round(h / 11), x = xs[i]; return `<g data-id="col${i}">` + `<g data-id="h${i}">${many(q, (j) => EL(x, base - 6 - j * 11, 44, 11, i === 2 ? '#e8804a' : U('or'), ct(2)))}</g>` + `<g data-id="t${i}">${G(x, base - h - 10, ico(0.55))}</g>` + '</g>' + IN(x, base + 40, 0.3, etiq(nom, tel ? 19 : 21, { l: tel ? 136 : 160 }), 'pop') + IN(x, base + (nom.includes('|') ? 92 : 78), i === 2 ? k.trente : 0.6 + i * 0.3, T(0, 0, txt, { s: 26, f: i === 2 ? '#ff9a9a' : '#ffe9c4', w: 900 }), 'pop'); };
    const barre = R(-10, -9, tel ? 440 : 600, 18, PAP, `rx="8" ${ct(3.5)}`) + many(tel ? 8 : 11, (i) => F(`M${14 + i * 54} -9h26l-14 18h-26z`, ROU)) + C(-10, 0, 17, U('lai'), ct(3)) + C(tel ? 430 : 590, 0, 17, U('lai'), ct(3));
    const sablier = R(-56, -104, 112, 16, U('lai'), `rx="5" ${ct(3)}`) + R(-56, 88, 112, 16, U('lai'), `rx="5" ${ct(3)}`) + F('M-42 -88H42C42 -30 6 -18 6 0C6 18 42 30 42 88H-42C-42 30 -6 18 -6 0C-6 -18 -42 -30 -42 -88Z', '#bfe6ff', `fill-opacity=".3" ${ct(3.5)}`) + `<g data-id="sable1">${F('M-28 -50H28Q10 -20 0 -6Q-10 -20 -28 -50Z', OR)}</g>` + F('M-34 86Q0 30 34 86Z', OR) + L('M0 -4V60', OR, 4, 'stroke-dasharray="6 6" data-amb="dash" data-m="30" data-p="1" data-ph="0"');
    const fragile = R(-40, -76, 80, 76, U('fer'), `rx="12" ${ct(3.5)}`) + C(-14, -46, 8, '#fff') + C(14, -46, 8, '#fff') + C(-14, -44, 3.5, INK) + C(14, -44, 3.5, INK) + L('M-16 -18q16 -10 32 0', '#fff', 4) + L('M0 -76V-96', INK, 7) + C(0, -100, 9, ROU, ct(2.5)) + G(28, -8, T(0, 0, '€', { s: 22, f: OR }));
    const rate = (i) => `<g data-id="r${i}" opacity="0">${R(-26, -18, 52, 36, PAP, `rx="3" ${ct(2.5)}`)}${L('M-14 -9L14 9M14 -9L-14 9', ROU, 5)}</g>`;
    const bx = W / 2, by = tel ? 636 : 500;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.delai - 0.3}">${lot.map(colonne).join('')}<g data-id="barre">${barre}</g>`
        + IN(tel ? 150 : 108, yb - (tel ? 38 : 0), k.quinze, etiq(tel ? '15 000 € par mois' : '15 000 €|par mois', 24, { c: ROU, e: 4 }), 'stamp')
        + IN(xs[2], base - 38000 * ech * 0.5, k.monte + 0.3, ko(44), 'stamp')
        + IN(W / 2, tel ? 110 : 96, k.barre, etiq('D’abord, une barre', 30), 'pop', { z: k.reponse - 0.2 })
        + qui(tel ? 422 : 848, H - 8, tel ? 112 : 206, k.barre, 'virginie', '', { z: k.reponse - 0.2 })
        + IN(tel ? 360 : 770, tel ? 234 : 206, k.quinze - 0.2, dit(tel ? 'Pas plus de|15 000 € par mois' : 'Pas plus de 15 000 €|par mois', 'd', 21), 'pop', { z: k.reponse })
        + IN(tel ? 190 : W / 2, tel ? 120 : 100, k.plafond, terme('Plafond', 'il ne classe pas, il élimine', tel ? 340 : 400), 'stamp') + '</g>'
        /* Le délai promis : un autre plafond. */
        + `<g data-fx="fade" data-a="${k.delai - 0.2}" data-z="${k.reste - 0.3}">${IN(tel ? 240 : 270, tel ? 360 : 300, k.delai - 0.2, sablier, 'drop')}${IN(W / 2, tel ? 120 : 110, k.sla - 0.3, terme('SLA', 'le délai promis au client', tel ? 360 : 400), 'stamp')}`
        + IN(tel ? 140 : 610, tel ? 590 : SOL(tel), k.lente - 0.2, telephone(1), 'droite') + IN(tel ? 140 : 610, tel ? 452 : 270, k.lente + 0.1, etiq('trop lente', 24, { c: ROU }), 'pop')
        + IN(tel ? 360 : 780, tel ? 560 : 300, k.note - 0.2, etiq('meilleure note|★★★★★', 22, { c: OR }), 'pop') + IN(tel ? 240 : 650, tel ? 574 : 340, k.note + 0.6, L(tel ? 'M-200 40L200 -60' : 'M-120 70L190 -60', ROU, 16) + G(0, 0, etiq('BARRÉE', 34, { c: ROU, tf: ROU })), 'stamp') + '</g>'
        /* La valeur nette. */
        + `<g data-fx="fade" data-a="${k.reste - 0.2}" data-z="${k.mefie - 0.3}"><g transform="translate(${bx} ${by})">${balance(`<g data-fx="drop" data-a="${k.moins}">${pile(0, -2, 5, 24)}</g>`, dossier(0.45) + `<g data-fx="drop" data-a="${k.evite}">${pile(-24, -2, 9, 22)}${pile(22, 0, 12, 22)}</g>`, { id: 'n' })}</g>`
        + IN(W / 2, tel ? 120 : 100, k.reste, etiq(tel ? 'Ensuite, on pèse|ce qui reste' : 'Ensuite seulement, on pèse ce qui reste', 27), 'pop', { z: k.nette - 0.4 })
        + IN(tel ? 356 : 790, tel ? 210 : 180, k.evite, etiq(tel ? 'le travail|évité' : 'le travail évité', 24, { c: VE }), 'droite')
        + IN(tel ? 124 : 170, tel ? 210 : 180, k.moins, etiq(tel ? 'moins ce que|ça coûte' : 'moins ce que ça coûte', 24, { c: ROU }), 'gauche')
        + IN(W / 2, tel ? 120 : 110, k.nette - 0.3, terme('Valeur nette', 'travail évité − coût de l’option', tel ? 400 : 440), 'stamp') + '</g>'
        /* La moins chère qui échoue. */
        + `<g data-fx="fade" data-a="${k.mefie - 0.2}"><g transform="translate(${bx} ${by})">${balance(`<g data-fx="drop" data-a="${k.mefie}">${pile(0, -2, 2, 24)}</g><g data-fx="drop" data-a="${k.pese - 0.3}">${poids(0.8, { fer: true })}</g>`, `<g data-fx="fade" data-a="${k.mefie}">${pile(0, -2, 6, 24)}</g>`, { id: 'm' })}</g>`
        + IN(W / 2, tel ? 110 : 98, k.mefie, etiq(tel ? 'Méfie-toi de|la moins chère' : 'Méfie-toi de la moins chère', 31, { c: ROU }), 'stamp', { z: k.reprend - 0.2 })
        + IN(tel ? 70 : 150, tel ? 336 : 300, k.mefie + 0.3, AMB('sway', 3, 0.7, `<g transform="scale(1.3)">${fragile}</g>`), 'drop')
        + qui(tel ? 408 : 862, H - 8, tel ? 136 : 206, k.reprend - 0.3, 'employe', '')
        + IN(W / 2, tel ? 110 : 98, k.reprend, etiq(tel ? 'Quelqu’un reprend|ses échecs à la main' : 'Quelqu’un reprend ses échecs à la main', 28), 'pop', { z: k.pese - 0.2 })
        + IN(W / 2, tel ? 110 : 98, k.pese, etiq('Et ça pèse aussi', 34, { c: ROU, e: 5 }), 'stamp') + [0, 1, 2, 3].map(rate).join('') + '</g>',
      tick(t, $) {
        pose($('barre'), tel ? 24 : 190, lerp(70, yb, pr(t, k.barre - 0.3, 1, E.bounce)));
        const m = pr(t, k.monte, 0.8, E.in); const c = $('col2'); if (c) { c.style.opacity = 1 - 0.65 * pr(t, k.elimine, 0.5); }
        const tete = $('t2'); if (tete) tete.setAttribute('transform', `translate(${n(m * (tel ? 60 : 130))} ${n(m * m * 90)}) rotate(${n(m * 40)} ${xs[2]} ${base - 38000 * ech})`);
        const s = $('sable1'); if (s) s.setAttribute('transform', `translate(0 ${n(-6 * (1 - cl((t - k.delai) / 7)))}) translate(0 -6) scale(${(1 - 0.7 * cl((t - k.delai) / 7)).toFixed(3)}) translate(0 6)`);
        penche($, lerp(0, 16, pr(t, k.evite + 0.3, 0.8, E.back)) - 7 * pr(t, k.moins + 0.3, 0.8, E.back) + Math.sin(t * 2) * 0.7, 'n');
        penche($, 12 * pr(t, k.mefie + 0.2, 0.6) - 8 * pr(t, k.reprend + 0.6, 1.4) - 13 * pr(t, k.pese, 0.7, E.back) + Math.sin(t * 2) * 0.6, 'm');
        const [ox, oy] = tel ? [70, 296] : [150, 250], [px, py] = tel ? [bx - 147, by - 150] : [bx - 150, by - 150];
        for (let i = 0; i < 4; i++) { const r = $('r' + i); if (!r) continue; const p = pr(t, k.echoue - 0.2 + i * 0.5, 1.1, E.io); pose(r, lerp(ox, px + (i % 2 ? 18 : -18), p), lerp(oy, py + 20 - i * 16, p) - Math.sin(p * Math.PI) * 110, ` rotate(${n((1 - p) * 220 + (i - 1.5) * 8)})`); montre(r, p > 0 ? 1 : 0); }
      },
    };
  };
  plans['Le poids de Virginie'] = ({ k, W, H, tel }) => {
    const base = tel ? 500 : 402, ech = (tel ? 200 : 180) / 4.35, xs = tel ? [80, 240, 400] : [290, 480, 670];
    const lot = [['Aujourd’hui', 4, '4,00 €', k.quatre, '#c9b4e8', null], ['Avec l’outil', 2.89, '2,89 €', k.outil, VE, dossier], [tel ? 'Sommelier' : 'Avec le sommelier', 4.35, '4,35 €', k.monte, ROU, fromage]];
    const colonne = ([nom, v, txt, a, c, ico], i) => { const h = v * ech, q = Math.round(h / 12), x = xs[i]; return many(q, (j) => IN(x, base - 6 - j * 12, a - 0.3 + j * (0.7 / q), EL(0, 0, 50, 12, U('or'), ct(2)), 'drop'))
      + IN(x, base - h - 38, a + (i === 1 ? 0.6 : 0.2), etiq(txt, 30, { c, e: 5 }), 'stamp') + IN(x, base + 40, i === 0 ? a : i === 1 ? k.outil - 0.2 : k.sommelier, etiq(nom, tel ? 19 : 21, { l: tel ? 150 : 180 }), 'pop') + (ico ? IN(x, base - h - 66, i === 2 ? k.sommelier : k.outil, `<g data-id="i${i}">${ico(i === 2 ? 0.75 : 0.62)}</g>`, 'drop') : ''); };
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.perdu - 0.2}">`
        + `<g data-fx="fade" data-a="0" data-z="${k.quatre - 0.4}">${IN(tel ? 130 : 330, base, 0.2, fromage(1.2), 'drop')}${IN(tel ? 350 : 630, base, 0.5, dossier(1.2), 'drop')}${IN(W / 2, tel ? 230 : 180, k.deux, etiq('Deux idées sous la barre', 28), 'pop', { z: k.pese - 0.1 })}${IN(W / 2, tel ? 600 : 180, k.pese, poids(1.2, { txt: '€' }), 'drop')}</g>`
        + IN(W / 2, tel ? 110 : 96, k.pese, etiq(tel ? 'Le poids de Virginie :|le coût d’un dossier' : 'Le poids de Virginie : le coût d’un dossier', 28, { c: OR }), 'pop')
        + lot.map(colonne).join('')
        + DRAW(`M${xs[0] - 60} ${base - 4 * ech - 6}H${xs[2] + 60}`, '#fff2d8', 3, k.quatre + 0.8, 0.9, 'opacity=".7"')
        + IN(tel ? 240 : 480, tel ? 590 : 132 + 24, k.sous, etiq('sous les 3 € !', 24, { c: VE }), 'pop', { z: k.sommelier })
        + IN(W / 2, tel ? 620 : 500, k.aucun, etiq(tel ? 'Il ne traite|aucun dossier' : 'Il ne traite aucun dossier', 24, { c: ROU }), 'pop') + '</g>'
        /* La plus brillante sert un autre pilier. */
        + `<g data-fx="fade" data-a="${k.perdu - 0.2}" data-z="${k.donc - 0.3}">${IN(tel ? 240 : 270, base, k.perdu - 0.2, fromage(1.6), 'rise')}<g data-fx="fade" data-a="${k.perdu}" data-z="${k.pilier - 0.2}">${eclats(tel ? 240 : 270, base - 100, 110, 80, 8, 21)}</g>`
        + IN(W / 2, tel ? 110 : 100, k.perdu - 0.1, etiq(tel ? 'La plus brillante|a perdu' : 'L’idée la plus brillante a perdu', 30, { c: ROU }), 'stamp', { z: k.huitmille - 0.2 })
        + IN(tel ? 240 : 650, tel ? 200 : 220, k.pilier - 0.4, terme('Transformation', 'pas mauvaise : un autre pilier', tel ? 380 : 400), 'droite', { z: k.huitmille - 0.2 })
        + IN(tel ? 240 : 640, tel ? 250 : 240, k.huitmille, C(-120, 70, 9, PAP) + C(-145, 98, 6, PAP) + EL(0, 0, 160, 72, PAP, `${ct(3.5)} stroke-dasharray="12 9"`) + T(0, 2, '8 000', { s: 48, f: INK, w: 900 }) + T(0, 34, 'conversations', { s: 22, f: INK }), 'pop')
        + IN(W / 2, tel ? 110 : 100, k.mesurees - 0.5, etiq('espérées, pas mesurées', 30, { c: ROU }), 'stamp') + '</g>'
        /* Ce qu'elle retient, ce qu'elle laisse. */
        + `<g data-fx="fade" data-a="${k.donc - 0.2}">`
        + IN(tel ? 240 : 250, tel ? 190 : 258, k.donc - 0.2, carte(tel ? 420 : 300, tel ? 168 : 280, { c: VE, e: 6 }) + T(0, tel ? -50 : -100, 'Retenu', { s: 34, f: '#0d6b48', w: 900 }) + G(tel ? 0 : 0, tel ? 50 : 60, dossier(tel ? 0.75 : 1.15)) + T(0, tel ? 74 : 112, 'L’outil des dossiers', { s: 21, f: INK }), 'gauche')
        + IN(tel ? 240 : 620, tel ? 400 : 258, k.donc + 0.2, carte(tel ? 420 : 390, tel ? 210 : 280, { c: ROU, e: 6 }) + T(0, tel ? -68 : -100, 'Laissé', { s: 34, f: '#b0183a', w: 900 }), 'droite')
        + IN(tel ? 140 : 516, tel ? 436 : 316, k.donc + 0.5, fromage(tel ? 0.8 : 1), 'drop') + IN(tel ? 140 : 516, tel ? 464 : 360, k.donc + 0.7, T(0, 0, 'sommelier', { s: 21, f: INK }), 'fade')
        + IN(tel ? 340 : 718, tel ? 436 : 316, k.appels, telephone(tel ? 0.8 : 0.95), 'drop') + IN(tel ? 340 : 718, tel ? 464 : 360, k.appels + 0.2, T(0, 0, tel ? 'la réponse|instantanée' : 'réponse instantanée', { s: 20, f: INK, max: 200 }), 'fade')
        + qui(tel ? 398 : 880, H - 8, tel ? 124 : 200, k.donc - 0.2, 'virginie', '')
        + IN(W / 2, tel ? 600 : 500, k.laisse - 0.1, etiq(tel ? 'Elle dit ce|qu’elle laisse' : 'Elle dit aussi ce qu’elle laisse', 28, { c: OR }), 'stamp') + '</g>',
      tick(t, $) { const i = $('i2'); if (i) i.setAttribute('transform', `rotate(${n(Math.sin(t * 3) * 4 * (t > k.monte ? 1 : 0))})`); },
    };
  };

  plans['Le beau dossier'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 330 : 240;
    const ballon = L('M0 104q-14 30 6 56t-6 50', '#fff0d4', 2.5) + EL(0, 0, 112, 104, U('or'), ct(4)) + F('M-10 102L10 102L0 116Z', '#c98a16', ct(3)) + EL(-48, -46, 20, 34, '#fff', 'opacity=".55" transform="rotate(35 -48 -46)"') + T(0, 4, '380 %', { s: 64, f: INK, w: 900 }) + T(0, 54, 'de ROI', { s: 40, f: '#6a3a10', w: 900 });
    const questions = [['tous', 'Tout le monde|s’en sert ?', tel ? [100, 196] : [196, 170], [-78, -52]], ['temps', 'Le temps gagné|sert à quoi ?', tel ? [380, 196] : [764, 170], [78, -52]], ['entretien', 'Et|l’entretien ?', tel ? [376, 470] : [764, 334], [80, 50]]];
    const jauge = R(-180, -30, 360, 60, '#1a0b22', `rx="30" ${ct(4)}`) + R(-176, -26, 176, 52, '#8a2444', 'rx="26"') + R(0, -26, 176, 52, '#1f6b52', 'rx="26"') + L('M0 -44V44', PAP, 5) + T(-92, 10, 'perte', { s: 24 }) + T(92, 10, 'gain', { s: 24 }) + `<g data-id="fleche">${F('M0 -34L-16 -64H16Z', OR, ct(3))}</g>`;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.recalcule - 0.2}"><g data-id="ballon">${ballon}</g>`
        + IN(W / 2, tel ? 110 : 96, 0.2, etiq(tel ? 'Albert chiffre|son outil' : 'Albert chiffre son outil', 30), 'pop', { z: k.euro - 0.1 })
        + IN(tel ? 100 : 190, sol, k.euro, piece(30) + G(0, -54, etiq('1 € investi', 23)), 'drop', { z: k.tous - 0.2 }) + IN(tel ? 380 : 770, sol, k.quatre, pile(-22, 0, 8, 22) + pile(22, 0, 11, 22) + G(0, -124, etiq(tel ? '≈ 4 € de|bénéfice' : 'presque 4 € de bénéfice', 22)), 'drop', { z: k.tous - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.roi, terme('ROI', 'retour sur investissement', tel ? 400 : 420), 'stamp', { z: k.tous - 0.2 })
        + qui(tel ? 106 : 150, H - 22, tel ? 134 : 210, k.tous - 0.4, 'leon', 'Léon')
        + questions.map(([a, txt, [x, y], [dx, dy]]) => IN(x, y, k[a], etiq(txt, 22, { c: ROU }), 'pop') + IN(cx + dx, cy + dy, k[a] + 0.3, L(`M0 0L${dx < 0 ? -30 : 30} ${dy < 0 ? -30 : 30}`, '#e9e4ff', 6) + C(dx < 0 ? -34 : 34, dy < 0 ? -34 : 34, 11, ROU, ct(3)), 'pop')).join('') + '</g>'
        /* Le calcul refait : un bloc qui tient debout. */
        + `<g data-fx="fade" data-a="${k.recalcule - 0.2}" data-z="${k.casse - 0.3}">`
        + qui(tel ? 100 : 170, H - 22, tel ? 150 : 236, k.recalcule - 0.2, 'albert', 'Albert') + IN(tel ? 130 : 230, tel ? 360 : 196, k.recalcule, dit('Je refais le calcul', 'g', 22), 'pop', { z: k.tient })
        + IN(cx + (tel ? 60 : 40), sol, k.treize - 0.2, R(-110, -130, 220, 130, U('lai'), `rx="10" ${ct(4)}`) + R(-94, -114, 188, 98, 'none', 'rx="6" stroke="#7a4712" stroke-width="3"') + T(0, -58, '13 %', { s: 62, f: INK, w: 900 }) + T(0, -30, 'de ROI', { s: 22, f: INK }), 'drop')
        + IN(W / 2, tel ? 120 : 110, k.tient - 0.3, etiq(tel ? 'Moins beau,|mais ça tient debout' : 'Moins beau, mais ça tient debout', 30, { c: VE }), 'stamp') + '</g>'
        /* Où ça casse. */
        + `<g data-fx="fade" data-a="${k.casse - 0.2}">`
        + IN(W / 2, tel ? 110 : 96, k.casse, etiq('Où est-ce que ça casse ?', 28), 'pop', { z: k.analyse - 0.5 })
        + `<g data-fx="fade" data-a="${k.deux - 0.3}">${many(6, (i) => { const x = tel ? 66 + i * 70 : 230 + i * 100; return G(x, tel ? 330 : 312, perso('employe', tel ? 104 : 118, { v: i }) + `<g data-id="c${i}">${G(0, tel ? -122 : -138, ok(16))}</g><g data-id="n${i}" opacity="0">${G(0, tel ? -122 : -138, ko(16))}</g>`); })}</g>`
        + IN(W / 2, tel ? 400 : 350, k.deux, etiq(tel ? 'Et si 1 conseiller sur 2|s’en sert ?' : 'Et si un conseiller sur deux seulement s’en sert ?', 24), 'pop')
        + IN(W / 2, tel ? 530 : 438, k.deux + 0.4, jauge, 'etire')
        + IN(W / 2, tel ? 618 : 500, k.perd, etiq('Le projet perd de l’argent', 26, { c: ROU }), 'stamp')
        + IN(W / 2, tel ? 110 : 106, k.analyse - 0.4, terme('Analyse de sensibilité', 'chercher le chiffre fragile', tel ? 440 : 470), 'stamp') + '</g>',
      tick(t, $) {
        const b = $('ballon'); if (b) { const s = pr(t, k.euro, 1.4, E.back) * 0.4 + 0.65 + 0.25 * pr(t, k.roi - 0.3, 0.7, E.back) - 0.13 * (pr(t, k.tous + 0.4, 0.5) + pr(t, k.temps + 0.4, 0.5) + pr(t, k.entretien + 0.4, 0.5)); pose(b, cx, cy + Math.sin(t * 1.8) * 5, ` scale(${(s * (tel ? 0.96 : 1)).toFixed(3)})`); }
        const q = pr(t, k.deux + 0.2, 0.6); for (let i = 1; i < 6; i += 2) { montre($('c' + i), 1 - q); montre($('n' + i), q); }
        const f = $('fleche'); if (f) pose(f, lerp(110, -96, pr(t, k.deux + 1, Math.max(0.6, k.perd - k.deux - 0.6), E.io)), 0);
      },
    };
  };

  plans['Petit d\'abord'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const tete = (i) => C(0, -13, 6, ['#f7c7a3', '#c98a5e', '#eeb489', '#8d5a3b'][i % 4], ct(1.5)) + F('M-9 6Q-9 -7 0 -7Q9 -7 9 6Z', ['#3fb8c9', '#ffb03b', '#8d6bff', '#ff6fa1', '#4fb497'][i % 5], ct(1.5));
    const cols = tel ? 10 : 20, foule = many(40, (i) => IN((tel ? 96 : 252) + (i % cols) * (tel ? 32 : 24), (tel ? 300 : 260) + Math.floor(i / cols) * (tel ? 30 : 34), k.deuxcents - 0.2 + i * 0.022, tete(i), 'pop'));
    const semaines = many(8, (i) => IN((tel ? 51 : 228) + i * (tel ? 54 : 72), tel ? 484 : 352, k.semaines - 0.3 + i * 0.11, R(-23, -23, 46, 46, U('par'), `rx="7" ${ct(3)}`) + T(0, 9, String(i + 1), { s: 24, f: INK, w: 900 }), 'drop'));
    const th = tel ? 300 : 256, bas = tel ? 530 : 430, yv = (v) => bas - th * v;
    const jx = tel ? 120 : 360;
    const jauge = R(jx - 40, yv(1) - 10, 80, th + 20, '#1a0b22', `rx="22" ${ct(4)}`) + R(jx - 30, yv(1), 60, th * 0.5, '#1f6b52', 'rx="6"') + R(jx - 30, yv(0.5), 60, th * 0.2, '#6a4a2a') + R(jx - 30, yv(0.3), 60, th * 0.3, '#8a2444', 'rx="6"');
    const tiroir = R(-150, -10, 300, 120, U('bois'), `rx="8" ${ct(4)}`) + R(-136, 4, 272, 92, 'none', 'rx="5" stroke="#2a120c" stroke-width="3"') + R(-34, 44, 68, 20, U('lai'), `rx="9" ${ct(3)}`);
    const feuille = (i) => `<g data-id="p${i}">${R(-52, -60, 104, 118, U('par'), `rx="8" ${ct(3)}`)}${R(-52, -60, 104, 26, ROU, `rx="8" ${ct(3)}`)}${L('M-34 -6H34M-34 14H34M-34 34H10', '#a8865c', 5)}</g>`;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.seuils - 0.2}">`
        + IN(W / 2, tel ? 120 : 96, 0.2, etiq(tel ? 'Mesurer avant de|tout engager' : 'Mesurer avant de tout engager', 29), 'pop', { z: k.pilote - 0.1 })
        + IN(W / 2, tel ? 360 : 250, 0.4, `<g transform="scale(${tel ? 0.55 : 0.6}) translate(0 140)">${balance(pile(0, -2, 4, 22), fromage(0.5), { id: 'p' })}</g>`, 'pop', { z: k.deuxcents - 0.3 })
        + IN(W / 2, tel ? 120 : 108, k.pilote, terme('Pilote', '200 personnes, 8 semaines', tel ? 380 : 400), 'stamp') + foule + semaines + '</g>'
        /* Les deux seuils. */
        + `<g data-fx="fade" data-a="${k.seuils - 0.2}" data-z="${k.annees - 0.3}">${IN(0, 0, k.seuils - 0.2, jauge, 'fade')}<g data-id="niveau">${R(jx - 44, -5, 88, 10, PAP, `rx="5" ${ct(2.5)}`)}</g>`
        + IN(W / 2, tel ? 110 : 96, k.seuils, etiq('Deux seuils, écrits avant', 29), 'pop', { z: k.critere - 0.2 })
        + IN(tel ? 310 : 620, yv(0.76), k.moitie, etiq(tel ? 'Plus de la moitié|à la fin ?' : 'Plus de la moitié s’en sert à la fin ?', 22, { c: VE, e: 4 }), 'droite') + IN(tel ? 310 : 620, yv(0.76) + (tel ? 62 : 54), k.etend, etiq('On étend', 30, { c: VE, tf: '#0d6b48' }), 'stamp')
        + IN(tel ? 310 : 620, yv(0.2), k.trois, etiq(tel ? 'Moins de 3 sur 10|en semaine 5 ?' : 'Moins de 3 sur 10 en semaine 5 ?', 22, { c: ROU, e: 4 }), 'droite') + IN(tel ? 310 : 620, yv(0.2) + (tel ? 62 : 54), k.arrete, etiq('On arrête', 30, { c: ROU, tf: '#b0183a' }), 'stamp')
        + IN(W / 2, tel ? 110 : 102, k.critere - 0.1, terme('Critère d’arrêt', 'le deuxième seuil', tel ? 380 : 400), 'stamp') + '</g>'
        /* Sans lui : des années. */
        + `<g data-fx="fade" data-a="${k.annees - 0.3}" data-z="${k.sommelier - 0.3}">${IN(W / 2, tel ? 340 : 290, k.annees - 0.3, [0, 1, 2, 3, 4, 5].map(feuille).join(''), 'pop')}`
        + IN(W / 2, tel ? 130 : 110, k.annees - 0.2, etiq(tel ? 'Sans lui, un pilote moyen|dure des années' : 'Sans lui, un pilote moyen dure des années', 27, { c: ROU }), 'pop')
        + IN(W / 2, tel ? 610 : 480, k.eteindre - 0.4, etiq('personne n’ose l’éteindre', 26), 'stamp') + '</g>'
        /* Le tiroir du sommelier. */
        + `<g data-fx="fade" data-a="${k.sommelier - 0.3}">`
        + `<g data-id="from">${fromage(tel ? 1 : 1.15)}</g>` + IN(tel ? 240 : 270, tel ? 420 : sol, k.sommelier - 0.2, `<g data-id="tir">${tiroir}</g>`, 'rise')
        + qui(tel ? 398 : 862, H - 8, tel ? 136 : 222, k.sommelier, 'virginie', '')
        + IN(W / 2, tel ? 110 : 96, k.ni, etiq(tel ? 'Ni « jamais »,|ni « plus tard »' : 'Ni « jamais », ni « plus tard »', 31), 'pop', { z: k.ecrit - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.ecrit, etiq('Elle écrit :', 30), 'pop', { z: k.petit - 0.2 })
        + IN(tel ? 240 : 640, tel ? 270 : 258, k.budget - 0.6, carte(tel ? 380 : 380, tel ? 150 : 190, { c: OR, e: 5 }) + T(0, tel ? -40 : -54, 'On rouvre si…', { s: 30, f: INK, w: 900 }) + `<g data-fx="fade" data-a="${k.budget - 0.4}">${T(0, tel ? 4 : 2, '• le budget monte', { s: 25, f: INK })}</g><g data-fx="fade" data-a="${k.priorite}">${T(0, tel ? 44 : 44, tel ? '• priorité : un service nouveau' : '• ou la priorité devient|un service nouveau', { s: tel ? 22 : 24, f: INK, max: 350 })}</g>`, 'droite')
        + IN(W / 2, tel ? 120 : 104, k.petit, etiq(tel ? 'Choisir petit, très bien…|en écrivant ce qui|ferait changer d’avis' : 'Choisir petit, c’est très bien, à condition|d’écrire ce qui ferait changer d’avis', tel ? 25 : 27, { c: VE, e: 5 }), 'stamp') + '</g>',
      tick(t, $) {
        penche($, Math.sin(t * 2.4) * 5, 'p');
        const v = t < k.trois - 0.4 ? lerp(0.08, 0.58, pr(t, k.moitie - 0.2, 1.4, E.io)) : lerp(0.58, 0.22, pr(t, k.trois - 0.4, 1, E.io)); pose($('niveau'), 0, yv(v));
        for (let i = 0; i < 6; i++) { const p = $('p' + i); if (!p) continue; const a = cl((t - k.annees - 0.3 - (5 - i) * 0.55) / 0.8); p.setAttribute('transform', `translate(${n(a * (i % 2 ? 260 : -260))} ${n(a * a * 160 - i * 4)}) rotate(${n(a * (i % 2 ? 50 : -50) + (i - 2.5) * 3)})`); p.style.opacity = i ? 1 - cl((a - 0.6) / 0.4) : 1; }
        const p = pr(t, k.ni + 0.4, 1.1, E.io), x = tel ? 240 : 270, y = tel ? 420 : sol; pose($('from'), x, lerp(tel ? 250 : 220, y + 22, p) - Math.sin(p * Math.PI) * 40 + Math.sin(t * 2) * 3 * (1 - p)); const tir = $('tir'); if (tir) tir.setAttribute('transform', `translate(0 ${n(-8 * pr(t, k.ni + 1.4, 0.4, E.back))})`);
      },
    };
  };

  plans['Le devis du séminaire'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const lettre = R(-70, -48, 140, 96, PAP, `rx="6" ${ct(3.5)}`) + L('M-70 -46L0 6L70 -46', INK, 3) + C(0, 8, 13, '#c0264a', ct(2.5));
    const horloge = C(0, 0, 66, U('lai'), ct(4)) + C(0, 0, 55, U('par'), ct(3)) + F('M0 0V-50A50 50 0 0 1 43 25Z', ROU, 'opacity=".35"') + `<g data-id="aig">${L('M0 0V-42', INK, 6)}</g>` + C(0, 0, 7, INK);
    const caisse = R(-60, -84, 120, 84, U('lai'), `rx="10" ${ct(3.5)}`) + R(-46, -110, 92, 34, '#173a30', `rx="6" ${ct(3)}`) + T(0, -86, '€€€', { s: 22, f: '#7dffc4' }) + many(12, (i) => C(-36 + (i % 4) * 24, -62 + Math.floor(i / 4) * 20, 7, PAP, ct(2))) + `<g data-id="manivelle">${L('M0 0H30', INK, 8)}${C(30, 0, 9, ROU, ct(2.5))}</g>`;
    const xs = tel ? [90, 240, 390] : [220, 480, 740];
    const maillon = (c) => EL(0, 0, 40, 24, 'none', `stroke="${INK}" stroke-width="17"`) + EL(0, 0, 40, 24, 'none', `stroke="${c}" stroke-width="10"`);
    const train = [0, 1, 2].map((i) => G(-i * 74, 0, R(-32, -48, 64, 36, [VE, BL, OR][i], `rx="8" ${ct(3)}`) + R(-20, -62, 40, 22, PAP, ct(2.5)) + C(-16, -8, 11, INK) + C(16, -8, 11, INK) + C(-16, -8, 4, OR) + C(16, -8, 4, OR))).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.qui - 0.2}">${IN(W / 2, tel ? 120 : 96, 0.2, etiq(tel ? 'La même méthode,|sur un vrai chantier' : 'La même méthode, sur un vrai chantier', 28), 'pop', { z: k.deuxmin - 0.2 })}`
        + IN(tel ? 150 : 330, tel ? 400 : 300, k.mail - 0.3, K(0, 0, 1.4, lettre), 'gauche') + IN(tel ? 150 : 330, tel ? 520 : sol + 40, k.mail, etiq('Un séminaire ?', 26), 'pop')
        + IN(tel ? 360 : 650, tel ? 300 : 270, k.deuxmin - 0.4, K(0, 0, 1.4, horloge), 'drop') + IN(W / 2, tel ? 120 : 100, k.deuxmin, etiq('Un devis en 2 minutes', 32, { c: OR, e: 5 }), 'stamp') + '</g>'
        /* Qui fait quoi. */
        + `<g data-fx="fade" data-a="${k.qui - 0.2}" data-z="${k.barre - 0.2}">${IN(W / 2, tel ? 120 : 96, k.qui, etiq('Qui fait quoi ?', 31), 'pop')}`
        + IN(xs[0], sol, k.claude - 0.3, perso('robot', tel ? 190 : 200) + G(0, -12, K(0, 0, 0.5, lettre)), 'rise') + IN(xs[0], sol + 46, k.claude, etiq(tel ? 'Claude|lit le mail' : 'Claude lit le mail', 22, { c: '#ff9f7a', e: 4 }), 'pop')
        + IN(xs[1], sol, k.code - 0.3, K(0, 0, tel ? 1 : 1.3, caisse), 'drop') + IN(xs[1], sol + 46, k.code, etiq(tel ? 'Le code|calcule' : 'Le code calcule le prix', 22, { c: OR, e: 4 }), 'pop')
        + IN(xs[2], sol, k.personne - 0.3, perso('employe', tel ? 186 : 210, { v: 1 }), 'rise') + IN(xs[2], sol + 46, k.personne, etiq(tel ? 'Une personne|relit les gros' : 'Une personne relit|les gros devis', 22, { c: VE, e: 4, l: tel ? 164 : undefined }), 'pop')
        + DRAW(`M${xs[0] + 40} ${sol - 60}q${(xs[1] - xs[0]) / 2 - 40} -40 ${xs[1] - xs[0] - 106} 0`, PAP, 5, k.code - 0.4, 0.5) + DRAW(`M${xs[1] + 66} ${sol - 60}q${(xs[2] - xs[1]) / 2 - 60} -40 ${xs[2] - xs[1] - 106} 0`, PAP, 5, k.personne - 0.4, 0.5) + '</g>'
        /* La barre. */
        + `<g data-fx="fade" data-a="${k.barre - 0.1}" data-z="${k.balance - 0.2}">${IN(W / 2, tel ? 120 : 96, k.barre, etiq('La barre : 2 minutes', 31, { c: ROU }), 'pop')}`
        + IN(tel ? 130 : 330, sol, k.agent - 0.2, perso('robot', tel ? 200 : 220), 'gauche') + IN(tel ? 240 : 570, tel ? 220 : 200, k.agent + 0.2, etiq(tel ? 'Un agent réussit|un peu mieux…' : 'Un agent réussit un peu mieux…', 24), 'pop')
        + IN(tel ? 340 : 600, tel ? 306 : 300, k.troismin - 0.3, K(0, 0, 1.1, horloge.replace('data-id="aig"', 'data-id="aig2"')) + G(0, 98, etiq('3 minutes', 28, { c: ROU })), 'drop')
        + IN(W / 2, sol - (tel ? 40 : 60), k.barre2 - 0.1, R(-(tel ? 225 : 340), -11, tel ? 450 : 680, 22, ROU, `rx="10" ${ct(4)}`) + G(0, 0, etiq('BARRÉ', 44, { c: ROU, tf: '#b0183a', e: 6 })), 'stamp') + '</g>'
        /* La balance. */
        + `<g data-fx="fade" data-a="${k.balance - 0.1}" data-z="${k.casse - 0.3}">${IN(W / 2, tel ? 110 : 96, k.balance, etiq('Puis, la balance', 31), 'pop', { z: k.workflow - 0.2 })}`
        + `<g transform="translate(${W / 2} ${tel ? 600 : 486})">${balance(`<g data-fx="drop" data-a="${k.centimes - 0.2}">${piece(18)}</g>`, `<g data-fx="drop" data-a="${k.neuf - 0.2}">${pile(-24, -2, 8, 22)}${pile(22, 0, 11, 22)}</g>`, { id: 'q' })}</g>`
        + IN(W / 2, tel ? 110 : 98, k.workflow - 0.1, terme('Workflow', 'des étapes fixes', tel ? 340 : 360), 'stamp')
        + IN(tel ? 360 : 800, tel ? 216 : 190, k.neuf, etiq(tel ? 'presque|9 sur 10' : 'presque 9 sur 10', 27, { c: VE }), 'droite')
        + IN(tel ? 120 : 160, tel ? 216 : 190, k.centimes, etiq(tel ? 'quelques|centimes' : 'quelques centimes', 27, { c: OR }), 'gauche')
        + IN(W / 2, tel ? 660 : 516, k.plus - 0.2, etiq('C’est lui qui rapporte le plus', 24, { c: VE, e: 5 }), 'stamp') + '</g>'
        /* Lundi matin, et les saisons. */
        + `<g data-fx="fade" data-a="${k.casse - 0.2}">${IN(W / 2, tel ? 110 : 96, k.casse, etiq('Ce qui cassera lundi matin', 28, { c: ROU }), 'pop', { z: k.vieillira - 0.1 })}`
        + IN(W / 2, tel ? 110 : 96, k.vieillira, etiq('Et ce qui vieillira', 30, { c: OR }), 'pop')
        + IN(W / 2, tel ? 250 : 200, k.casse - 0.1, `<g data-id="chaine">${many(5, (i) => G((i - 2) * (tel ? 64 : 66), 0, i === 2 ? `<g data-id="casse">${maillon(ROU)}</g>` : maillon('#c9b8f2')))}</g>`, 'pop')
        + [['été', '#ffb03b'], ['automne', '#e8704a'], ['hiver', BL], ['printemps', VE]].map(([s, c], i) => IN(tel ? 130 + (i % 2) * 220 : 180 + i * 200, tel ? 420 + Math.floor(i / 2) * 130 : 344, k.tarifs - 0.3 + i * 0.35, AMB('sway', 5, 3, L('M0 -74V-46', '#fff0d4', 2.5) + R(-70, -46, 140, 92, U('par'), `rx="12" ${ct(3.5)}`) + R(-70, -46, 140, 30, c, `rx="12" ${ct(3)}`) + C(0, -36, 5, INK) + T(0, 26, 'tarif', { s: 30, f: INK, w: 900 }), i * 0.2) + T(0, 70, s, { s: 21, f: '#ffe9c4' }), 'drop')).join('') + '</g>',
      tick(t, $) {
        $('aig')?.setAttribute('transform', `rotate(${n(120 * cl((t - k.deuxmin) / 2))})`); $('aig2')?.setAttribute('transform', `rotate(${n(180 * pr(t, k.troismin - 0.3, 0.9))})`);
        $('manivelle')?.setAttribute('transform', `translate(60 -40) rotate(${n(t > k.code ? (t - k.code) * 260 : 0)})`);
        penche($, -4 * pr(t, k.centimes, 0.5) + 16 * pr(t, k.neuf, 0.8, E.back) + Math.sin(t * 2) * 0.7, 'q');
        const c = pr(t, k.casse + 0.5, 0.5, E.back); $('casse')?.setAttribute('transform', `translate(0 ${n(c * 22)}) rotate(${n(c * 28)})`);
      },
    };
  };

  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), ys = (i) => (tel ? 300 + i * 112 : 256 + i * 84), rw = tel ? 444 : 620, cx = tel ? 240 : 420;
    const textes = [tel ? 'Un agent : 9 sur 10,|en 20 secondes' : 'Un agent : 9 sur 10, en 20 secondes', tel ? 'Un workflow : 8 sur 10,|en 6 secondes' : 'Un workflow : 8 sur 10, en 6 secondes', tel ? 'Un assistant qui propose|aussi des offres' : 'Un assistant qui propose aussi des offres'];
    const choix = (i) => { const a = [k.un, k.deux, k.trois][i]; return `<g data-id="ch${i}">${IN(cx, ys(i), a, carte(rw, tel ? 96 : 68) + C(-rw / 2 + 40, 0, 24, [VI, BL, OR][i], ct(3)) + T(-rw / 2 + 40, 10, String(i + 1), { s: 28, f: INK, w: 900 }) + T(24, tel ? -4 : 9, textes[i], { s: tel ? 24 : 26, f: INK, max: rw - 140 }), 'gauche')}</g>`; };
    return {
      html: IN(W / 2, tel ? 330 : 270, k.toi, etiq('À toi !', 54, { c: OR, e: 6 }), 'stamp', { z: k.directrice - 0.2 })
        + qui(tel ? 240 : 140, tel ? 690 : H - 22, tel ? 190 : 250, 0.1, 'virginie', '', { z: k.un - 0.2 })
        + IN(W / 2, tel ? 150 : 130, k.directrice, carte(tel ? 444 : 700, tel ? 148 : 104, { c: OR, e: 5 }) + `<g data-fx="fade" data-a="${k.cout - 0.8}">${T(0, tel ? -32 : -10, tel ? 'Chaque réclamation doit|nous coûter moins cher' : 'Chaque réclamation doit nous coûter moins cher', { s: 27, f: INK, max: tel ? 420 : 660 })}</g><g data-fx="fade" data-a="${k.dix - 0.6}">${T(0, tel ? 46 : 34, 'Contrat : une réponse en 10 secondes', { s: tel ? 22 : 24, f: '#b0183a', w: 900, max: tel ? 420 : 660 })}</g>`, 'drop')
        + [0, 1, 2].map(choix).join('')
        + `<g data-fx="fade" data-a="${k.trois + 1.5}" data-z="${k.reponse - 0.1}">${G(tel ? 240 : 850, tel ? 640 : 340, C(0, 0, 50, '#1a0b22', ct(4)) + '<g data-id="arc"></g>' + T(0, 13, '?', { s: 40, f: OR, w: 900 }))}</g>`
        + IN(tel ? 420 : 850, tel ? 590 : ys(2), k.bravo, etiq(tel ? '👏' : 'Applaudi !', 24, { c: '#d8397a' }), 'stamp', { z: k.reponse - 0.1 })
        + IN(cx + rw / 2 - 12, ys(1) - (tel ? 40 : 24), k.reponse, ok(34), 'stamp')
        + IN(tel ? 360 : 838, tel ? 612 : ys(0), k.vingt, etiq(tel ? '20 s > 10 s|hors contrat' : '20 s > 10 s', tel ? 24 : 26, { c: ROU, tf: '#b0183a' }), 'stamp', { z: k.vend - 0.3 })
        + IN(cx, ys(0), k.sort, R(-rw / 2 - 10, -8, rw + 20, 16, ROU, `rx="8" ${ct(3)}`), 'etire') + IN(tel ? 120 : 838, tel ? 612 : ys(1), k.sort, etiq(tel ? 'éliminé avant|la pesée' : 'avant la pesée', 21), 'pop', { z: k.vend - 0.3 })
        + IN(tel ? 240 : 838, tel ? 612 : ys(0) + 30, k.achete - 0.2, etiq(tel ? 'Elle achète : un coût|par réclamation' : 'Elle achète|un coût par|réclamation', 22, { c: VE, e: 4 }), 'droite')
        + IN(tel ? 240 : 838, tel ? 684 : ys(2) + 20, k.autre - 0.1, etiq(tel ? 'Des ventes : un autre pilier' : 'Les ventes :|un autre pilier', 22, { c: VI, e: 4 }), 'stamp'),
      tick(t, $) {
        const a = $('arc'); if (a) { const p = cl((t - k.trois - 1.5) / Math.max(1, k.reponse - k.trois - 1.6)) * 6.28; a.innerHTML = p > 0.05 ? `<path d="M0 -40A40 40 0 ${p > 3.14 ? 1 : 0} 1 ${n(Math.sin(Math.min(p, 6.27)) * 40)} ${n(-Math.cos(Math.min(p, 6.27)) * 40)}" fill="none" stroke="${OR}" stroke-width="9" stroke-linecap="round"/>` : ''; }
        montre($('ch0'), 1 - 0.5 * pr(t, k.sort, 0.4)); montre($('ch2'), 1 - 0.5 * pr(t, k.autre, 0.4));
      },
    };
  };

  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const meuble = R(-140, -6, 280, 116, U('bois'), `rx="8" ${ct(4)}`) + R(-34, 46, 68, 20, U('lai'), `rx="9" ${ct(3)}`);
    const regles = [['ecarte', tel ? 'Écarte ce qui|dépasse la barre' : 'Écarte ce qui|dépasse la barre', R(-46, -8, 92, 16, ROU, `rx="7" ${ct(3)}`) + R(-40, -8, 14, 16, PAP) + R(4, -8, 14, 16, PAP), ROU], ['pese', 'Pèse avec le poids|de celle qui paie', G(0, 40, poids(0.72, { txt: '€' })), OR], ['dis', 'Et dis ce que|tu laisses', G(0, 34, fromage(0.65)), VI]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${IN(W / 2, tel ? 110 : 96, 0.2, etiq('Le soir…', 30), 'pop', { z: k.etiquette })}`
        + `<g data-id="from">${fromage(1.1)}</g>` + IN(tel ? 240 : 500, tel ? 470 : sol, 0.3, meuble, 'rise')
        + qui(tel ? 110 : 230, H - 22, tel ? 170 : 260, 0.1, 'albert', 'Albert')
        + IN(tel ? 320 : 690, tel ? 270 : 220, k.etiquette, AMB('sway', 4, 3, L('M-50 60L-10 20', '#fff0d4', 2.5) + etiq('à rouvrir si|le budget monte', 27, { c: OR, e: 5 })), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.retiens - 0.3}">${IN(W / 2, tel ? 110 : 106, k.retiens - 0.2, terme('La règle', 'à retenir', 300), 'stamp')}`
        + regles.map(([a, txt, ico, c], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 250 + i * 160 : 300; return IN(x, y, k.retiens + 0.2 + i * 0.15, R(tel ? -210 : -134, tel ? -68 : -105, tel ? 420 : 268, tel ? 136 : 210, '#12081a', `rx="10" fill-opacity=".5" stroke="${c}" stroke-width="3" stroke-dasharray="10 8"`) + T(0, 18, String(i + 1), { s: 52, f: c, w: 900 }), 'pop', { z: k[a] - 0.2 }) + IN(x, y, k[a] - 0.15, carte(tel ? 420 : 268, tel ? 136 : 210, { c, e: 6 }) + G(tel ? -140 : 0, tel ? 0 : -34, ico) + T(tel ? 52 : 0, tel ? -6 : 56, txt, { s: tel ? 28 : 27, f: INK, w: 900, max: tel ? 280 : 244 }), 'rise'); }).join('') + '</g>',
      tick(t, $) { const p = pr(t, k.tiroir - 0.5, 1, E.io), x = tel ? 240 : 500, y = tel ? 470 : sol; pose($('from'), lerp(tel ? 180 : 330, x, p), lerp(y - 150, y + 20, p) - Math.sin(p * Math.PI) * 60); },
    };
  };

  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, quand = [k.lundi, k.prix, k.decision], w = tel ? 444 : 720;
    const coupe = (txt, max) => { if (txt.length <= max) return txt; const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return txt.slice(0, i) + '|' + txt.slice(i + 1); };
    return {
      html: IN(W / 2, tel ? 120 : 100, 0.1, etiq('Pour aller plus loin', 34, { c: OR }), 'pop')
        + items.map((x, i) => { const y = (tel ? 230 : 198) + i * (tel ? 138 : 98), c = [ROU, '#2f8f66', '#6a4fb0'][i], t2 = coupe(x.titre, tel ? 30 : 60); return IN(W / 2, y, 0.4 + i * 0.25, `<a href="#/m/${x.vers}">${carte(w, tel ? 126 : 82, { c, e: 4 })}${R(-w / 2, -(tel ? 63 : 41), 52, tel ? 126 : 82, c, `rx="10" ${ct(3)}`)}${T(-w / 2 + 26, 13, '›', { s: 40 })}${T(26, tel ? -28 : -9, x.quoi, { s: 19, w: 650, f: '#8a5a2a', max: w - 110 })}${T(26, tel ? (t2.includes('|') ? 6 : 20) : 24, t2, { s: tel ? 22 : 25, f: INK, max: w - 90 })}</a>`, 'droite') + `<g data-fx="fade" data-a="${quand[i]}">${G(W / 2, y, R(-w / 2 - 7, -(tel ? 70 : 48), w + 14, tel ? 140 : 96, 'none', `rx="16" stroke="${OR}" stroke-width="4"`))}</g>`; }).join('')
        + qui(tel ? 240 : 880, tel ? 712 : H - 8, tel ? 136 : 120, 0.6, 'virginie', ''),
    };
  };

  /* D'un plan au suivant : le plateau bascule, l'ancienne scène tombe de côté, la nouvelle arrive. */
  function passage({ p, W, H, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} ${n(e * e * 60)}) rotate(${n(-e * 5)} ${W / 2} ${H})`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} ${n((1 - e) ** 2 * 60)}) rotate(${n((1 - e) * 5)} ${W / 2} ${H})`);
  }

  FM.films.valeur = { defs, fond, plans, passage, dur: 0.9 };
})();
