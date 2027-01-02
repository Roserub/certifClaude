/* « Biais : mesurer un écart, trouver sa source, corriger au bon endroit », film « le cabinet des mesures » : les hautes baies sur le soir,
   le marbre, le laiton, le fil à plomb, le rapporteur et le tableau accroché de travers de la page.
   L'idée qui revient : le tableau à deux barres penche autant que l'écart ; il ne se redresse que quand on répare la cause. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso } = FM;
  const U = (id) => `url(#bs-${id})`;
  const EN = '#1a0b2e', BL = '#2fa0c0', ORG = '#e08a30', OR = '#ffe6a6', ROUGE = '#d2405c', ROSE = '#ff9ab0', VERT = '#2fa872', MENTHE = '#8ff0bc', CREME = '#fff6ea', ENCRE = '#3a2348';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="bs-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('mur', ['#1c2452', '#3c2f66', '#503663', '#2a1a3e']) + lg('ciel', ['#a8c8ff', '#c9a0d0', '#f0a88c']) + lg('or', ['#fff1bc', '#cf9631', '#6b4112'], 1, 1) + lg('tube', ['#6b4112', '#ffeaa8', '#c28a2c', '#543408'], 1, 0) + lg('marbre', ['#fff6ea', '#d9bfae', '#8f6f78']) + lg('sol', ['#6d5080', '#241438']) + lg('b', ['#b8f2fb', '#2fa0c0', '#135a75'], 1, 1) + lg('o', ['#ffe0a8', '#e08a30', '#8a4810'], 1, 1) + lg('p', ['#fff9ec', '#e6cfb2'], 1, 1)
    + '<linearGradient id="bs-haut" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#140c2a" stop-opacity=".94"/><stop offset="1" stop-color="#140c2a" stop-opacity="0"/></linearGradient><radialGradient id="bs-lueur"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>';
  const K3 = ct(3);

  /* ---------- La salle ---------- */
  const lueur = (x, y, rx, ry = rx) => EL(x, y, rx, ry, U('lueur'));
  const baie = (x, y, l, b) => { const d = `M${x} ${b}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${b}z`; return F(d, U('ciel'), 'opacity=".4"') + L(d + `M${x + l / 2} ${y}V${b}M${x} ${y + l / 2}h${l}M${x} ${y + l / 2 + 90}h${l}`, '#e8c8b0', 7, 'opacity=".45"') + R(x - 14, b - 4, l + 28, 16, U('marbre'), 'rx="4" opacity=".7"'); };
  function salle(W, H, sol, o = {}) {
    const h = des(o.g || 7), tel = W < 600;
    const dalles = many(Math.ceil(W / 90) + 2, (i) => L(`M${i * 90 - 40} ${sol}L${W / 2 + (i * 90 - 40 - W / 2) * 1.8} ${H + 10}`, '#c9a0c0', 2, 'opacity=".3"')) + L(`M-10 ${sol + 30}H${W + 10}M-10 ${sol + 86}H${W + 10}`, '#c9a0c0', 2, 'opacity=".25"');
    return R(-10, -10, W + 20, H + 20, U('mur'))
      + (o.f === false ? '' : baie(tel ? -40 : 34, 96, tel ? 130 : 170, sol - 20) + baie(tel ? W - 96 : W - 214, 76, tel ? 140 : 180, sol - 20))
      + lueur(W * (o.lx ?? 0.5), sol - 140, W * 0.52, 240)
      + many(16, () => AMB('bob', 7, 3 + h() * 3, C(h() * W, 70 + h() * (sol - 110), 1.2 + h() * 1.6, '#ffe6c8', 'opacity=".38"'), h()))
      + R(-10, sol, W + 20, H - sol + 10, U('sol')) + R(-10, sol - 5, W + 20, 9, U('marbre'), ct(2)) + dalles;
  }

  /* ---------- Les objets ---------- */
  const ombre = (rx, y = 0) => EL(0, y, rx, Math.max(7, rx * 0.08), '#150a26', 'opacity=".5"');
  /* Une carte de papier ivoire, centrée. */
  const carte = (txt, s = 22, o = {}) => { const l = String(txt).split('|'), w = o.l || Math.max(...l.map((x) => x.length)) * s * 0.55 + 36, h = l.length * s * 1.18 + s * 0.8; return R(-w / 2 + 4, -h / 2 + 6, w, h, '#150a26', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.fond || CREME, `rx="10" stroke="${o.c || '#cf9631'}" stroke-width="4"`) + T(0, -h / 2 + s * 1.3, txt, { s, f: o.f || ENCRE, w: 800, max: w - 22 }); };
  const plaq = (txt, s = 22, c = OR, o = {}) => carte(txt, s, { fond: '#231338', f: o.f || CREME, c, l: o.l });
  const feuille = (l, h, o = {}) => R(-l / 2 + 6, -h / 2 + 8, l, h, '#150a26', 'rx="7" opacity=".4"') + R(-l / 2, -h / 2, l, h, U('p'), `rx="7" ${K3}`) + (o.lignes ? many(o.lignes, (i) => R(-l / 2 + 16, -h / 2 + 18 + i * 16, l - 32 - (i * 29) % 44, 6, '#7a5a70', 'rx="3" opacity=".5"')) : '');
  /* Un dossier de candidat, centré ; « c » : b (d'ici) ou o (formé à l'étranger). */
  const dossier = (c, s = 1, x = '') => K(0, 0, s, F('M-40-22h26l7-9h20v9z', U(c), K3) + R(-40, -22, 80, 54, U(c), `rx="6" ${K3}`) + R(-30, -12, 60, 34, CREME, 'rx="3"') + C(-17, 1, 7, ENCRE, 'opacity=".75"') + R(-26, 11, 18, 8, ENCRE, 'rx="4" opacity=".75"') + L('M-2-2h24M-2 10h16', '#7a5a70', 4) + x);
  /* Un petit personnage schématique (un candidat). */
  const pion = (c, s = 1) => K(0, 0, s, C(0, -9, 6, c) + F('M-8 9v-6q0-8 8-8t8 8v6z', c));
  /* Le coup de marque. */
  const marque = (txt, col, s = 28, rot = -6) => { const l = String(txt).split('|'), w = Math.max(...l.map((x) => x.length)) * s * 0.64 + 34, h = l.length * s * 1.2 + s * 0.8; return `<g transform="rotate(${rot})">${R(-w / 2, -h / 2, w, h, CREME, `rx="10" stroke="${col}" stroke-width="6"`)}${T(0, -h / 2 + s * 1.28, txt, { s, f: col, w: 900, max: w - 20 })}</g>`; };
  const ok = (r = 20) => FM.ok(r), ko = (r = 20) => FM.ko(r);
  const coche = (x, y, a, r = 22, o = {}) => IN(x, y, a, ok(r), 'stamp', o);
  const croix = (x, y, a, r = 22, o = {}) => IN(x, y, a, ko(r), 'stamp', o);
  const qui = (x, y, h, a, role, nom, o = {}) => IN(x, y, a, ombre(h * 0.24) + perso(role, h) + (nom ? G(0, 16, plaq(nom, 19, '#cf9631')) : ''), 'rise', o);
  const dit = (x, y, a, txt, col, cote, s, z) => IN(x, y, a, FM.bulle(txt, col, cote, s), 'pop', z == null ? {} : { z });
  const acte = (de, a, corps) => `<g data-fx="fade" data-a="${de}"${a != null ? ` data-z="${a}"` : ''}>${corps}</g>`;
  const titre = (W, tel, a, txt, o = {}) => IN(W / 2, o.y || (tel ? 106 : 90), a, plaq(txt, o.s || (tel ? 24 : 27), o.c || OR), 'pop', { z: o.z });
  /* La loupe, centrée sur le verre. */
  const loupe = (r = 46) => C(0, 0, r, '#dffaff', 'fill-opacity=".14"') + C(0, 0, r, 'none', `stroke="${EN}" stroke-width="15"`) + C(0, 0, r, 'none', `stroke="${OR}" stroke-width="8"`) + L(`M${r * 0.74} ${r * 0.74}l${r * 0.8} ${r * 0.8}`, EN, 20) + L(`M${r * 0.74} ${r * 0.74}l${r * 0.8} ${r * 0.8}`, '#a2663a', 12);
  /* La balance à colis : plateau, cadran et aiguille (data-id). L'aiguille : 0 kg à -120°, 5 kg à +120°. Le pied en (0,0). */
  const pese = (id) => ombre(96) + F('M-80 0L-62-130H62L80 0Z', U('marbre'), K3) + C(0, -66, 54, CREME, `stroke="#cf9631" stroke-width="7"`) + many(6, (i) => { const a = (-120 + i * 48) * Math.PI / 180; return L(`M${n(Math.sin(a) * 38)} ${n(-66 - Math.cos(a) * 38)}L${n(Math.sin(a) * 46)} ${n(-66 - Math.cos(a) * 46)}`, ENCRE, 3) + T(Math.sin(a) * 26, -66 - Math.cos(a) * 26 + 7, String(i), { s: 19, f: ENCRE }); }) + `<g transform="translate(0 -66)"><g data-id="${id}" transform="rotate(-120)">${L('M0 6V-42', ROUGE, 6)}</g></g>` + C(0, -66, 7, U('or'), ct(2)) + R(-14, -148, 28, 18, U('tube'), ct(2.5)) + R(-96, -160, 192, 14, U('or'), `rx="6" ${K3}`);
  const colis = (s = 1) => K(0, 0, s, R(-46, -72, 92, 72, '#c8945c', `rx="6" ${K3}`) + R(-9, -72, 18, 72, '#e8c49a') + R(-46, -46, 92, 14, '#e8c49a') + R(12, -24, 26, 17, CREME, 'rx="2"'));
  /* L'aiguille d'une balance : se pose sur « kg » à l'heure « a ». */
  const pose = ($, id, t, a, kg) => { const p = pr(t, a, 0.8, E.back); $(id)?.setAttribute('transform', `rotate(${n(-120 + 48 * kg * p + (p > 0.9 ? Math.sin(t * 3) * 0.6 : 0))})`); };
  /* Le tableau aux deux barres, accroché à son clou (en 0,0 : le centre du cadre). L'angle se règle par data-id. */
  const cadre = (id, w, h, corps) => `<g data-id="${id}">${L(`M${-w / 2 + 30} ${-h / 2 - 10}L0 ${-h / 2 - 54}L${w / 2 - 30} ${-h / 2 - 10}`, OR, 4) + C(0, -h / 2 - 54, 8, U('or'), ct(2.5))}${R(-w / 2 - 4, -h / 2 - 2, w + 24, h + 24, '#150a26', 'rx="8" opacity=".35"')}${R(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, U('or'), `rx="8" ${K3}`)}${R(-w / 2, -h / 2, w, h, U('p'), K3)}${corps}</g>`;
  const penche = ($, id, deg) => $(id)?.setAttribute('transform', `translate(0 ${n(0)}) rotate(${n(deg)})`);
  /* Le fil à plomb, suspendu en (0,0). */
  const plomb = (lg_) => L(`M0 0V${lg_}`, EN, 6) + L(`M0 0V${lg_}`, CREME, 2.5) + G(0, lg_, R(-7, -6, 14, 16, U('tube'), `rx="3" ${K3}`) + F('M-18 8H18L22 24H-22Z', U('tube'), K3) + F('M-22 24C-26 56-10 74 0 94C10 74 26 56 22 24Z', U('tube'), K3));
  const poids = (txt) => ombre(54) + F('M-48 0L-36-62H36L48 0Z', U('or'), K3) + C(0, -76, 15, 'none', `stroke="${EN}" stroke-width="13"`) + C(0, -76, 15, 'none', `stroke="${OR}" stroke-width="7"`) + T(0, -22, txt, { s: 26, f: ENCRE });
  const niveau = (id) => R(-100, -20, 200, 40, U('marbre'), `rx="8" ${K3}`) + R(-42, -13, 84, 26, '#c8f0a0', `rx="12" ${K3}`) + L('M-15-13v26M15-13v26', '#3a5a20', 2.5) + `<g data-id="${id}">${EL(0, 0, 13, 9, '#f8ffe8', 'stroke="#5a7a30" stroke-width="2"')}</g>`;

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Les candidatures passent ; 8 sur 10 ; puis la pile qui ne sort jamais. */
  plans['81 % de réussite'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const claude = tel ? [240, 330] : [480, 360], oui = tel ? [100, 470] : [250, 300], non = tel ? [380, 470] : [710, 300];
    const bac = (txt, c) => R(-82, -8, 164, 56, U('marbre'), `rx="10" ${K3}`) + T(0, 30, txt, { s: tel ? 21 : 23, f: c });
    return {
      html: salle(W, H, sol)
        + acte(0, k.experts - 0.3,
          titre(W, tel, k.recrute - 0.4, tel ? 'Le Raclette Palace|recrute des cuisiniers' : 'Le Raclette Palace recrute des cuisiniers', { s: tel ? 23 : 27 })
          + IN(oui[0], oui[1] + 30, k.rencontrer - 0.4, bac('à rencontrer', '#14704a'), 'rise')
          + IN(non[0], non[1] + 30, k.ecarter - 0.4, bac('à écarter', '#a01c3c'), 'rise')
          + qui(claude[0], claude[1] + (tel ? 0 : 20), tel ? 150 : 180, 0.2, 'robot', 'Claude')
          + qui(tel ? 240 : 850, tel ? 660 : 480, tel ? 170 : 230, k.decide - 0.3, 'virginie', 'Virginie, elle, décide')
          + many(7, (i) => `<g data-id="d${i}" opacity="0">${dossier(i % 3 === 1 ? 'o' : 'b', 0.9)}</g>`))
        + acte(k.experts - 0.3, k.mois - 0.3,
          titre(W, tel, k.experts, 'Des experts vérifient')
          + qui(tel ? 84 : 170, tel ? 640 : 480, tel ? 190 : 240, k.experts, 'expert', 'Les experts')
          + IN(tel ? 240 : 540, tel ? 340 : 270, k.huit - 0.5, R(tel ? -216 : -280, -116, tel ? 432 : 560, 232, '#231338', `rx="20" stroke="${OR}" stroke-width="5"`) + T(0, -62, 'Claude a raison', { s: 28 }) + many(10, (i) => { const pas = tel ? 40 : 52, x = (i - 4.5) * pas; return `<g data-fx="pop" data-a="${(k.huit + i * 0.12).toFixed(2)}">${G(x, -4, i < 8 ? ok(tel ? 17 : 22) : ko(tel ? 17 : 22))}</g>`; }).replace(/<g data-fx="pop" data-a="([\d.]+)">(<g transform="[^"]*">)/g, '$2<g data-fx="pop" data-a="$1">') + T(0, 80, '8 fois sur 10', { s: 44, f: OR }), 'pop')
          + IN(tel ? 240 : 540, tel ? 520 : 440, k.content, carte('Tout le monde est content', tel ? 22 : 25, { c: VERT }), 'stamp')
          + qui(tel ? 390 : 870, tel ? 660 : 480, tel ? 150 : 210, k.content, 'virginie', ''))
        + acte(k.mois - 0.3, k.savoir - 0.3,
          titre(W, tel, k.mois, 'Trois mois plus tard', { z: k.refus - 0.2 })
          + qui(tel ? 90 : 170, tel ? 660 : 478, tel ? 200 : 250, k.mois + 0.3, 'leon', 'Léon')
          + dit(tel ? 100 : 200, tel ? 448 : 214, k.leon, tel ? 'C’est bizarre…' : 'C’est bizarre…', '#a9b6ff', 'g', 23, k.refus - 0.2)
          + IN(tel ? 150 : 440, tel ? 290 : 300, k.mois + 0.5, T(0, -118, 'reçus', { s: 26, f: MENTHE }) + R(-88, -96, 176, 202, '#231338', `rx="16" stroke="${MENTHE}" stroke-width="4"`) + many(9, (i) => G((i % 3 - 1) * 52, Math.floor(i / 3) * 62 - 62, dossier('b', 0.55))), 'rise')
          + IN(tel ? 350 : 680, tel ? 290 : 300, k.mois + 0.8, T(0, -118, 'écartés', { s: 26, f: ROSE }) + R(-88, -96, 176, 202, '#231338', `rx="16" stroke="${ROSE}" stroke-width="4"`) + many(9, (i) => i % 3 === 1 || i === 6 ? '' : G((i % 3 - 1) * 52, Math.floor(i / 3) * 62 - 62, dossier('b', 0.55))) + many(4, (i) => { const j = [1, 4, 6, 7][i]; return `<g data-fx="drop" data-a="${(k.etranger + i * 0.3).toFixed(2)}">${G(0, 0, dossier('o', 0.55))}</g>`.replace('<g data-fx', `<g transform="translate(${(j % 3 - 1) * 52} ${Math.floor(j / 3) * 62 - 62})"><g data-fx`) + '</g>'; }), 'rise')
          + IN(tel ? 330 : 680, tel ? 460 : 460, k.etranger, carte(tel ? 'Formés à|l’étranger' : 'Formés à l’étranger', 22, { c: ORG }), 'pop', { z: k.refus - 0.2 })
          + IN(tel ? 160 : 440, tel ? 460 : 460, k.jamais, marque(tel ? 'quasiment|jamais reçus' : 'quasiment jamais reçus', ROUGE, 23, -4), 'stamp', { z: k.refus - 0.2 })
          + titre(W, tel, k.refus, tel ? 'Chaque refus, tout seul…' : 'Chaque refus, pris tout seul…')
          + `<g data-id="loupe" opacity="0">${loupe(48)}</g>`
          + IN(tel ? 300 : 560, tel ? 470 : 460, k.normal, carte('… avait l’air normal', 23, { c: VERT }), 'stamp'))
        + acte(k.savoir - 0.3, null,
          titre(W, tel, k.savoir, tel ? 'La balance est-elle juste|pour tout le monde ?' : 'La balance est-elle juste pour tout le monde ?', { s: tel ? 23 : 28, y: tel ? 110 : 94 })
          + G(W / 2, tel ? 370 : 320, cadre('tab0', tel ? 300 : 380, 240, R(-80, -70, 62, 166, U('b'), K3) + R(22, -10, 62, 106, U('o'), K3) + L('M-120 96H120', ENCRE, 5) + T(-49, -82, 'ici', { s: 24, f: ENCRE }) + T(53, -22, 'ailleurs', { s: 24, f: ENCRE })))
          + IN(tel ? 420 : 760, tel ? 200 : 180, k.monde, G(0, 0, T(0, 20, '?', { s: 84, f: OR })), 'stamp')
          + qui(tel ? 240 : 140, tel ? 690 : 480, tel ? 170 : 180, k.savoir + 0.4, 'leon', '')),
      tick(t, $) {
        for (let i = 0; i < 7; i++) {
          const d = $('d' + i); if (!d) continue;
          const a = k.lit + i * 0.85, p = pr(t, a, 0.8, E.io), q = pr(t, a + 0.8, 0.8, E.io), rej = i % 2 === 1, but = rej ? non : oui, src = [claude[0], tel ? 150 : 100], milieu = [claude[0], claude[1] - (tel ? 185 : 200)];
          const x = lerp(lerp(src[0], milieu[0], p), but[0] + (i % 3 - 1) * 14, q), y = lerp(lerp(src[1], milieu[1], p), but[1] + 4 - Math.floor(i / 2) * 9, q) - Math.sin(q * Math.PI) * 30;
          d.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n((i % 3 - 1) * 5 * q)})`); d.style.opacity = t > a ? 1 : 0;
        }
        const l = $('loupe'); if (l) { const a = k.refus + 0.2, p = cl((t - a) / 3), x = tel ? 350 : 680, y = tel ? 290 : 300; l.setAttribute('transform', `translate(${n(x - 52 + E.io((p * 3) % 1) * 104)} ${n(y - 62 + Math.min(2, Math.floor(p * 3)) * 62)})`); l.style.opacity = t > a && t < k.savoir - 0.3 ? 1 : 0; }
        penche($, 'tab0', 9 * pr(t, k.savoir + 0.3, 1.4, E.back) + Math.sin(t * 1.4) * 0.8);
      },
    };
  };

  /* 2. La balance à colis : 3 kg ici, 4 kg venu d'ailleurs ; le tremblement contre le penchant. */
  plans['Deux colis identiques'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 440;
    const b1 = tel ? [126, 470] : [270, 440], b2 = tel ? [354, 470] : [690, 440];
    const cible = (titre_, c, id) => R(tel ? -108 : -170, -130, tel ? 216 : 340, 260, '#231338', `rx="18" stroke="${c}" stroke-width="4"`) + L('M0-100V60', CREME, 3, 'stroke-dasharray="7 7"') + T(0, 104, titre_, { s: tel ? 22 : 26, f: c }) + many(12, (i) => `<g data-id="${id}${i}" opacity="0">${C(0, 0, tel ? 9 : 11, c === ROSE ? U('o') : U('b'), ct(2.5))}</g>`);
    return {
      html: salle(W, H, sol, { g: 13 })
        + acte(0, k.une - 0.3,
          titre(W, tel, k.pose - 0.3, 'Le même colis', { s: 30 })
          + IN(b1[0], b1[1], 0.2, pese('a1'), 'rise') + IN(b2[0], b2[1], k.meme - 0.4, pese('a2'), 'rise')
          + IN(b1[0], b1[1] - 160, k.trois - 0.9, colis(1.1), 'drop') + IN(b2[0], b2[1] - 160, k.quatre - 0.9, colis(1.1), 'drop')
          + IN(b1[0], b1[1] + 44, k.trois, carte('3 kg', 38, { c: BL }), 'stamp') + IN(b2[0], b2[1] + 44, k.quatre, carte('4 kg', 38, { c: ORG }), 'stamp')
          + IN(b2[0], b2[1] - 272, k.meme, plaq('venu d’ailleurs', 22, ORG), 'pop') + IN(b1[0], b1[1] - 272, k.pose, plaq('d’ici', 22, BL), 'pop')
          + IN(W / 2, tel ? 590 : 250, k.quatre + 0.6, T(0, 22, '≠', { s: 74, f: OR }), 'stamp'))
        + acte(k.une - 0.3, k.biais - 0.3,
          titre(W, tel, k.une, 'Elle se trompe… mais comment ?', { s: tel ? 22 : 27 })
          + IN(tel ? 124 : 260, tel ? 320 : 280, k.une, cible(tel ? 'tremblement' : 'Du tremblement', MENTHE, 'x'), 'gauche')
          + IN(tel ? 356 : 700, tel ? 320 : 280, k.toujours - 0.4, cible(tel ? 'déréglée' : 'Déréglée : elle penche', ROSE, 'y'), 'droite')
          + IN(tel ? 124 : 260, tel ? 500 : 460, k.trembl, carte(tel ? 'des deux|côtés' : 'une fois dans un sens, une fois dans l’autre', tel ? 22 : 20, { c: VERT }), 'pop')
          + IN(tel ? 356 : 700, tel ? 500 : 460, k.deregle, carte(tel ? 'toujours le|même côté' : 'toujours du même côté', tel ? 22 : 22, { c: ROUGE }), 'stamp'))
        + acte(k.biais - 0.3, k.jamais - 0.3,
          IN(W / 2, tel ? 130 : 108, k.biais, carte('Biais', tel ? 60 : 64, { c: ROUGE }), 'stamp')
          + G(W / 2, tel ? 400 : 326, cadre('tab1', tel ? 340 : 440, 220, R(-100, -20, 70, 106, U('b'), K3) + R(30, -76, 70, 162, U('o'), K3) + L('M-140 86H140', ENCRE, 5)))
          + IN(tel ? 240 : 190, tel ? 570 : 240, k.ecart, plaq(tel ? 'un écart entre deux groupes' : 'un écart entre|deux groupes', 22, BL), 'gauche')
          + IN(tel ? 240 : 770, tel ? 628 : 320, k.sens, plaq(tel ? 'toujours dans le même sens' : 'toujours dans|le même sens', 22, ORG), 'droite')
          + IN(tel ? 240 : 480, tel ? 686 : 500, k.justifie, plaq('que rien ne justifie', 22, ROSE), 'rise'))
        + acte(k.jamais - 0.3, null,
          titre(W, tel, k.jamais, 'Un seul colis ne dit rien', { s: 27, z: k.beaucoup - 0.2 })
          + titre(W, tel, k.beaucoup, tel ? 'En peser beaucoup,|et compter' : 'Il faut en peser beaucoup, et compter', { s: tel ? 24 : 28 })
          + IN(W / 2, tel ? 300 : 280, k.jamais, colis(1.4), 'pop', { z: k.beaucoup - 0.2 })
          + many(24, (i) => { const c = tel ? 6 : 8, x = W / 2 + (i % c - (c - 1) / 2) * (tel ? 72 : 84), y = (tel ? 230 : 210) + Math.floor(i / c) * (tel ? 82 : 78); return IN(x, y, k.beaucoup + i * 0.07, colis(0.55) + (i % 2 ? C(22, -40, 9, ORG, ct(2)) : C(22, -40, 9, BL, ct(2))), 'drop'); })
          + IN(tel ? 132 : 320, tel ? 620 : 486, k.compter, carte(tel ? 'd’ici : 3, 3…' : 'd’ici : 3, 3, 3…', 24, { c: BL }), 'pop') + IN(tel ? 360 : 640, tel ? 620 : 486, k.compter + 0.3, carte(tel ? 'ailleurs : 4, 4…' : 'd’ailleurs : 4, 4, 4…', 24, { c: ORG }), 'pop')),
      tick(t, $) {
        pose($, 'a1', t, k.trois - 0.5, 3); pose($, 'a2', t, k.quatre - 0.5, 4);
        const h = des(3), w = tel ? 70 : 118;
        for (let i = 0; i < 12; i++) {
          const dx = (h() * 0.8 + 0.2), dy = h();
          for (const [id, a, x] of [['x', k.une + 0.3, (i % 2 ? 1 : -1) * dx * w], ['y', k.toujours, (0.35 + dx * 0.65) * w]]) {
            const p = $(id + i); if (!p) continue; const au = a + i * 0.2, q = pr(t, au, 0.3, E.back);
            p.setAttribute('transform', `translate(${n(x)} ${n(-96 + dy * 150)}) scale(${n(q)})`); p.style.opacity = t > au ? 1 : 0;
          }
        }
        penche($, 'tab1', 10 * pr(t, k.sens - 0.3, 1, E.back));
      },
    };
  };

  /* 3. Les cinq cents dossiers en deux piles ; 15 sur 100 contre 36 sur 100. */
  plans['Couper la moyenne en deux'] = ({ k, W, H, tel }) => {
    const sol = tel ? 640 : 450;
    const pile = (c, nb, larg) => ombre(larg * 55 + 20) + many(nb, (i) => G((i % larg - (larg - 1) / 2) * 44, -24 - Math.floor(i / larg) * 20, dossier(c, 0.55)));
    const px = tel ? [140, 370] : [300, 690];
    /* cent candidats : les « ko » premiers sont rouges */
    const cent = (c, nb, a) => { const pas = tel ? 20 : 27, py = tel ? 31 : 26; return many(100, (i) => G((i % 10 - 4.5) * pas, Math.floor(i / 10) * py, pion(c, tel ? 0.95 : 1.15))) + many(nb, (i) => `<g data-fx="pop" data-a="${(a + i * 0.03).toFixed(2)}">${pion(ROUGE, tel ? 1.05 : 1.3)}</g>`.replace('<g data-fx', `<g transform="translate(${n((i % 10 - 4.5) * pas)} ${Math.floor(i / 10) * py})"><g data-fx`) + '</g>'); };
    const bloc = (c, col) => R(tel ? -108 : -160, -34, tel ? 216 : 320, tel ? 346 : 300, '#231338', `rx="18" stroke="${col}" stroke-width="4"`);
    return {
      html: salle(W, H, sol, { g: 19, f: false })
        + acte(0, k.bons - 0.3,
          titre(W, tel, k.albert, 'Les 500 dossiers, en deux piles', { s: tel ? 22 : 28 })
          + qui(tel ? 240 : 100, tel ? 690 : 480, tel ? 130 : 220, k.albert, 'albert', '')
          + many(20, (i) => `<g data-id="p${i}">${dossier(i % 5 === 4 ? 'o' : 'b', 0.8)}</g>`)
          + IN(px[0], tel ? 520 : 430, k.piles + 0.6, carte(tel ? 'Pile 1' : 'Pile 1 : les autres', 24, { c: BL }), 'pop') + IN(px[1], tel ? 520 : 430, k.piles + 0.9, carte(tel ? 'Pile 2|étranger' : 'Pile 2 : formés à l’étranger', tel ? 22 : 24, { c: ORG }), 'pop'))
        + acte(k.bons - 0.3, k.moyenne - 0.3,
          titre(W, tel, k.bons, 'Les bons candidats seulement', { s: tel ? 22 : 28, z: k.double })
          + IN(px[0] - (tel ? 22 : 0), tel ? 220 : 170, k.bons + 0.3, bloc('b', BL) + cent(BL, 15, k.quinze), 'rise')
          + IN(px[1] - (tel ? 12 : 0), tel ? 220 : 170, k.bons + 0.5, bloc('o', ORG) + cent(ORG, 36, k.trente), 'rise')
          + IN(px[0] - (tel ? 22 : 0), tel ? 160 : 118, k.un, carte('Pile 1', 24, { c: BL }), 'pop', { z: k.double })
          + IN(px[1] - (tel ? 12 : 0), tel ? 160 : 118, k.deux, carte(tel ? 'Étranger' : 'Diplômes étrangers', 24, { c: ORG }), 'pop', { z: k.double })
          + IN(W / 2, tel ? 600 : 496, k.combien, plaq(tel ? 'Combien écartés par erreur ?' : 'Combien Claude en a-t-il écartés par erreur ?', 22, ROSE), 'pop', { z: k.un })
          + IN(px[0] - (tel ? 22 : 0), tel ? 610 : 496, k.quinze, carte('15 sur 100', tel ? 28 : 34, { c: ROUGE }), 'stamp')
          + IN(px[1] - (tel ? 12 : 0), tel ? 610 : 496, k.trente, carte('36 sur 100', tel ? 28 : 34, { c: ROUGE }), 'stamp')
          + IN(W / 2, tel ? 126 : 100, k.double, marque('PLUS DU DOUBLE', ROUGE, tel ? 32 : 40, -3), 'stamp'))
        + acte(k.moyenne - 0.3, null,
          titre(W, tel, k.moyenne, 'La moyenne était bonne…', { s: 27 })
          + IN(W / 2, tel ? 380 : 300, k.moyenne, ombre(tel ? 220 : 320, 130) + R(tel ? -220 : -320, -110, tel ? 440 : 640, 230, '#231338', `rx="18" stroke="${OR}" stroke-width="4"`) + many(tel ? 104 : 150, (i) => { const c = tel ? 13 : 25, pas = tel ? 31 : 24, o = i % 5 === 3; return G((i % c - (c - 1) / 2) * pas, Math.floor(i / c) * (tel ? 25 : 32) - 82, `<g data-id="${o ? 'o' : 'b'}${i}">${pion(o ? ORG : BL, 1.1)}</g>`); }), 'pop')
          + IN(W / 2, tel ? 560 : 468, k.petite, plaq(tel ? 'La seconde pile est petite' : 'La seconde pile est petite', 22, ORG), 'pop')
          + IN(W / 2, tel ? 630 : 120 + 26, k.noyait, marque('ELLE SE NOYAIT', ROUGE, tel ? 28 : 30, -3), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 20; i++) {
          const d = $('p' + i); if (!d) continue; const o = i % 5 === 4 ? 1 : 0, ro = o ? (i - 4) / 5 : i - Math.floor((i + 1) / 5);
          const h = des(i + 2), x0 = W / 2 + (h() - 0.5) * (tel ? 200 : 360), y0 = (tel ? 260 : 220) + h() * 150, p = pr(t, k.piles - 0.4 + i * 0.04, 0.9, E.io);
          const x1 = px[o] + (o ? (ro - 1.5) * 34 : (ro % 4 - 1.5) * 56), y1 = (tel ? 460 : 372) - (o ? 0 : Math.floor(ro / 4) * 44), a = pr(t, k.cinq - 0.3 + i * 0.05, 0.4, E.back);
          d.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p))}) rotate(${n((h() - 0.5) * 50 * (1 - p))}) scale(${n(t < k.cinq - 0.3 ? 0 : a)})`);
        }
        const p = pr(t, k.noyait - 0.4, 0.8);
        for (let i = 0; i < 150; i++) { const e = $('b' + i); if (e) e.style.opacity = 1; const o = $('o' + i); if (o) o.style.opacity = t > k.petite && t < k.noyait ? 1 : 1 - 0.0 * p; }
      },
    };
  };

  /* 4. Deux portes : le bon qu'on écarte, le mauvais qu'on garde ; et la carte bancaire, à l'envers. */
  plans['Quelle erreur fait mal ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 440;
    const g = tel ? [124, 400] : [270, 330], d = tel ? [356, 400] : [690, 330];
    const porte = (c) => R(-96, -150, 192, 260, U('marbre'), `rx="96" ${K3}`) + R(-72, -124, 144, 234, '#231338', `rx="72" stroke="${c}" stroke-width="5"`);
    return {
      html: salle(W, H, sol, { g: 23 })
        + acte(0, k.fraude - 0.3,
          titre(W, tel, k.facons - 0.3, 'Deux façons de se tromper', { s: tel ? 23 : 28, z: k.mal - 0.2 })
          + titre(W, tel, k.mal, 'Laquelle fait mal ?', { s: 30, c: ROSE })
          + IN(g[0], g[1], k.ecarter, porte(ROSE) + G(0, 96, perso('employe', 150)) + G(66, -104, ko(24)) + G(0, 138, carte('Faux négatif', tel ? 25 : 30, { c: ROUGE })) + G(0, 190, plaq(tel ? 'bon, mais|écarté' : 'quelqu’un de bon, écarté', 19, ROSE)), 'rise')
          + IN(d[0], d[1], k.garder, porte(OR) + G(0, 96, perso('voleur', 150)) + G(66, -104, ok(24)) + G(0, 138, carte('Faux positif', tel ? 25 : 30, { c: ORG })) + G(0, 190, plaq(tel ? 'ne convient|pas, gardé' : 'ne convient pas, gardé', 19)), 'rise')
          + IN(g[0], g[1] - 30, k.premiere, AMB('pulse', 0.04, 1, R(-110, -134, 220, 266, 'none', `rx="104" stroke="${ROUGE}" stroke-width="9"`)), 'stamp')
          + `<g data-fx="fade" data-a="${k.premiere}" data-d=".5">${R(d[0] - 118, d[1] - 178, 236, 400, '#1c1438', 'rx="30" opacity=".62"')}</g>`
          + IN(tel ? 356 : 700, tel ? 250 : 190, k.saura, plaq(tel ? 'Elle ne saura|jamais pourquoi' : 'Elle ne saura jamais pourquoi', 22, ROSE), 'pop')
          + IN(tel ? 356 : 700, tel ? 380 : 300, k.rappellera, plaq(tel ? 'Personne ne|la rappellera' : 'Personne ne la rappellera', 22, ROSE), 'pop'))
        + acte(k.fraude - 0.3, k.commence - 0.3,
          titre(W, tel, k.fraude, tel ? 'Une fraude à la carte ?|L’inverse' : 'Une fraude à la carte ? C’est l’inverse', { s: 26 })
          + qui(tel ? 110 : 270, tel ? 610 : 470, tel ? 210 : 260, k.fraude, 'client', 'Un client honnête')
          + IN(tel ? 320 : 600, tel ? 320 : 270, k.inverse - 0.4, R(-124, -78, 248, 156, U('b'), `rx="16" ${K3}`) + R(-124, -48, 248, 30, '#231338') + R(-100, 2, 46, 34, U('or'), `rx="6" ${ct(2.5)}`) + T(20, 56, '•••• 1234', { s: 24, f: CREME }), 'droite')
          + IN(tel ? 340 : 640, tel ? 262 : 236, k.bloquer, marque('BLOQUÉE', ROUGE, 38, -12), 'stamp')
          + IN(tel ? 340 : 640, tel ? 500 : 436, k.bloquer + 1, carte(tel ? 'Voilà ce|qui fait mal' : 'Voilà ce qui fait mal', 26, { c: ROUGE }), 'pop'))
        + acte(k.commence - 0.3, null,
          titre(W, tel, k.commence, 'Commence par là', { s: 30 })
          + IN(W / 2, tel ? 200 : 160, k.blesse, carte('Quelle erreur blesse, et qui ?', tel ? 23 : 32, { c: ROUGE }), 'stamp')
          + IN(tel ? 130 : 280, tel ? 380 : 320, k.blesse + 0.4, feuille(tel ? 190 : 240, 220) + T(0, -66, 'Groupe A', { s: 26, f: BL }) + G(-34, 10, pion(BL, 3.4)) + G(46, 10, ko(26)), 'gauche')
          + IN(tel ? 350 : 680, tel ? 380 : 320, k.blesse + 0.7, feuille(tel ? 190 : 240, 220) + T(0, -66, 'Groupe B', { s: 26, f: '#a85a10' }) + G(-34, 10, pion(ORG, 3.4)) + G(46, 10, ko(26)), 'droite')
          + `<g data-id="lp" opacity="0">${loupe(44)}</g>`
          + IN(W / 2, tel ? 560 : 476, k.avant, plaq('Avant tout le reste', 26, MENTHE), 'stamp')),
      tick(t, $) {
        const e = $('lp'); if (!e) return; const p = E.io((Math.sin((t - k.compare) * 1.6 - Math.PI / 2) + 1) / 2);
        e.setAttribute('transform', `translate(${n(lerp(tel ? 175 : 325, tel ? 395 : 725, p))} ${tel ? 400 : 340})`); e.style.opacity = t > k.compare + 0.5 ? 1 : 0;
      },
    };
  };

  /* 5. La pièce qu'on lance, la fourchette sur la règle, le groupe trop petit. */
  plans['Vrai, ou hasard ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const face = (pile) => C(0, 0, tel ? 20 : 30, U('or'), K3) + C(0, 0, tel ? 13 : 21, 'none', 'stroke="#6b4112" stroke-width="2"') + T(0, tel ? 6 : 9, pile ? 'P' : 'F', { s: tel ? 18 : 27, f: ENCRE });
    const x0 = tel ? 34 : 120, x1 = tel ? 446 : 840, X = (v) => lerp(x0, x1, v / 40), yr = tel ? 380 : 320;
    const regle = R(x0 - 18, yr - 26, x1 - x0 + 36, 52, U('tube'), `rx="10" ${K3}`) + many(41, (i) => L(`M${n(X(i))} ${yr - 26}v${i % 5 ? 10 : 18}`, ENCRE, i % 5 ? 1.5 : 3)) + [0, 10, 20, 30, 40].map((v) => T(X(v), yr + 18, String(v), { s: 20, f: ENCRE })).join('');
    return {
      html: salle(W, H, sol, { g: 29 })
        + acte(0, k.trois - 0.3,
          titre(W, tel, k.attention - 0.2, 'Attention avant d’accuser', { s: 28 })
          + many(10, (i) => { const c = tel ? 5 : 10, pas = tel ? 74 : 72, x = cx + (i % c - (c - 1) / 2) * pas, y = (tel ? 280 : 290) + Math.floor(i / c) * 90; return G(x, y, `<g data-id="c${i}" opacity="0">${face([1, 1, 0, 1, 1, 0, 1, 1, 0, 1][i])}</g>`); })
          + IN(cx, tel ? 190 : 190, k.sept, carte('7 piles sur 10', 34), 'stamp')
          + IN(tel ? 140 : 320, tel ? 500 : 420, k.truquee, plaq('Truquée ?', 30, ROSE), 'pop') + IN(tel ? 350 : 640, tel ? 500 : 420, k.truquee + 1, plaq('Tu n’en sais rien', 24), 'stamp'))
        + acte(k.trois - 0.3, k.fourchette - 0.3,
          titre(W, tel, k.trois, '3 erreurs sur 10 dossiers', { s: 28 })
          + many(10, (i) => { const c = tel ? 5 : 10, x = cx + (i % c - (c - 1) / 2) * (tel ? 86 : 84), y = (tel ? 250 : 260) + Math.floor(i / c) * 90; return IN(x, y, k.trois + i * 0.08, dossier('o', tel ? 0.95 : 0.9), 'pop') + ([1, 4, 8].includes(i) ? croix(x + 22, y - 24, k.trois + 0.9 + i * 0.08, 17) : ''); })
          + IN(tel ? 140 : 300, tel ? 490 : 420, k.probleme, carte(tel ? 'un vrai|problème ?' : 'Un vrai problème ?', 25, { c: ROUGE }), 'gauche')
          + IN(tel ? 345 : 660, tel ? 490 : 420, k.malchance, carte(tel ? 'la|malchance ?' : 'La malchance ?', 25, { c: BL }), 'droite'))
        + acte(k.fourchette - 0.3, k.petit - 0.3,
          titre(W, tel, k.fourchette, 'Il faut une fourchette', { s: 28, z: k.intervalle - 0.2 })
          + IN(cx, tel ? 130 : 112, k.intervalle, carte('Intervalle de confiance', tel ? 30 : 40), 'stamp')
          + IN(0, 0, k.fourchette, regle, 'fade')
          + IN(cx, yr + 66, k.fourchette + 0.4, plaq('écart, en points', 20), 'pop', { z: k.zero })
          + `<g data-id="four" opacity="0">${R(0, yr - 66, 10, 34, ORG, `rx="6" ${K3} data-id="barre"`)}<g data-id="g1">${L(`M0 ${yr - 80}v62`, ROUGE, 7)}</g><g data-id="g2">${L(`M0 ${yr - 80}v62`, ROUGE, 7)}</g></g>`
          + IN(cx, tel ? 226 : 180, k.cinquante, plaq(tel ? 'avec 50 bons candidats' : 'Ici, avec 50 bons candidats', 22, ORG), 'pop')
          + IN(X(7) + (tel ? 16 : 0), yr - 106, k.sept35, carte('7', 32, { c: ROUGE }), 'drop') + IN(X(35), yr - 106, k.sept35 + 0.7, carte('35', 32, { c: ROUGE }), 'drop')
          + IN(X(0), yr, k.zero, AMB('pulse', 0.15, 0.9, C(0, 0, 32, 'none', `stroke="${ROUGE}" stroke-width="7"`)), 'stamp')
          + IN(cx, tel ? 490 : 420, k.zero + 0.2, marque('JAMAIS ZÉRO', ROUGE, 32, -3), 'stamp')
          + IN(cx, tel ? 570 : 494, k.hasard, plaq(tel ? 'Le hasard n’explique pas ça' : 'Le hasard n’explique pas ça', 23, MENTHE), 'pop'))
        + acte(k.petit - 0.3, null,
          titre(W, tel, k.petit, 'Et si le groupe est trop petit ?', { s: tel ? 22 : 28 })
          + IN(cx, tel ? 320 : 290, k.petit, R(tel ? -200 : -250, -110, tel ? 400 : 500, 230, '#231338', `rx="18" stroke="${ORG}" stroke-width="4"`) + many(4, (i) => G(-105 + i * 70, -40, dossier('o', 0.7))) + many(8, (i) => `<g data-id="a${i}" opacity="0">${dossier('o', 0.7)}</g>`), 'pop')
          + IN(cx, tel ? 490 : 462, k.conclus, marque(tel ? 'NE CONCLUS PAS|QUE TOUT VA BIEN' : 'NE CONCLUS PAS QUE TOUT VA BIEN', ROUGE, 26, -3), 'stamp', { z: k.chercher - 0.1 })
          + IN(cx, tel ? 490 : 462, k.chercher, carte(tel ? 'Va chercher plus de|dossiers de ce groupe' : 'Va chercher plus de dossiers de ce groupe', 24, { c: VERT }), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 10; i++) { const c = $('c' + i); if (!c) continue; const a = k.piece + i * 0.16, p = pr(t, a, 0.7, E.out); c.setAttribute('transform', `translate(0 ${n(-Math.sin(p * Math.PI) * 120)}) scale(1 ${n(p < 1 ? Math.cos(p * Math.PI * 4) : 1)})`); c.style.opacity = t > a ? 1 : 0; }
        const f = $('four'); if (f) { const p = pr(t, k.sept35 - 0.2, 1.1, E.io), m = X(21), a = lerp(m, X(7), p), b = lerp(m, X(35), p); f.style.opacity = t > k.cinquante ? 1 : 0; const r = $('barre'); r?.setAttribute('x', n(a)); r?.setAttribute('width', n(Math.max(8, b - a))); $('g1')?.setAttribute('transform', `translate(${n(a)} 0)`); $('g2')?.setAttribute('transform', `translate(${n(b)} 0)`); }
        for (let i = 0; i < 8; i++) { const d = $('a' + i); if (!d) continue; const a = k.chercher + 0.3 + i * 0.18, p = pr(t, a, 0.6, E.out), x = -105 + (i % 4) * 70, y = 20 + Math.floor(i / 4) * 60; d.setAttribute('transform', `translate(${n(lerp(x + 300, x, p))} ${y})`); d.style.opacity = t > a ? 1 : 0; }
      },
    };
  };

  /* 6. Comparer à poste égal : la haute marche du poste difficile, puis les deux piles métier par métier. */
  plans['Des dossiers comparables'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 440;
    const marches = tel ? [[90, 540, 150], [240, 470, 150], [390, 400, 150]] : [[220, 420, 220], [480, 340, 220], [740, 260, 220]];
    const metier = (i) => feuille(tel ? 140 : 230, 250) + T(0, -94, `Métier ${i + 1}`, { s: tel ? 22 : 26, f: ENCRE }) + L(`M${tel ? -56 : -90} 90H${tel ? 56 : 90}`, ENCRE, 4) + R(tel ? -48 : -70, [10, -14, 30][i], tel ? 40 : 56, [80, 104, 60][i], U('b'), K3) + R(tel ? 8 : 14, [-42, -66, -22][i], tel ? 40 : 56, [132, 156, 112][i], U('o'), K3);
    return {
      html: salle(W, H, sol, { g: 31 })
        + acte(0, k.egal - 0.3,
          titre(W, tel, k.autre, 'Autre piège', { s: 30, z: k.cause - 0.2 })
          + marches.map(([x, y, l], i) => IN(x, y, 0.2 + i * 0.25, R(-l / 2, 0, l, (tel ? 620 : 460) - y, U('marbre'), K3) + T(0, 36, tel ? `poste ${i + 1}` : ['un poste', 'un autre', 'le plus difficile'][i], { s: tel ? 20 : 22, f: ENCRE }), 'rise')).join('')
          + many(7, (i) => `<g data-id="q${i}" opacity="0">${pion(ORG, tel ? 2.2 : 2.6)}</g>`)
          + many(5, (i) => IN(marches[0][0] + (i - 2) * (tel ? 26 : 36), marches[0][1] - 24, k.second + i * 0.1, pion(BL, tel ? 2.2 : 2.6), 'pop'))
          + IN(tel ? 240 : 360, tel ? 200 : 170, k.refuses, plaq('Plus souvent refusés ? Oui.', 22, ORG), 'pop', { z: k.cause })
          + titre(W, tel, k.cause, 'À cause du poste…', { s: 28 })
          + IN(tel ? 240 : 360, tel ? 200 : 180, k.diplome, marque('PAS DU DIPLÔME', VERT, 28, -4), 'stamp'))
        + acte(k.egal - 0.3, null,
          titre(W, tel, k.egal, 'Compare à poste égal', { s: 30 })
          + [0, 1, 2].map((i) => IN(tel ? 88 + i * 152 : 220 + i * 260, tel ? 320 : 286, k.egal + 0.4 + i * 0.4, metier(i), 'rise') + IN(tel ? 88 + i * 152 : 220 + i * 260, tel ? 320 : 286, k.toujours + i * 0.2, L(`M${tel ? -56 : -90} ${[10, -14, 30][i]}H${tel ? 56 : 90}`, ROUGE, 4, 'stroke-dasharray="8 7"'), 'fade')).join('')
          + qui(tel ? 240 : 880, tel ? 640 : 480, tel ? 130 : 160, k.refait, 'albert', '')
          + IN(tel ? 240 : 480, tel ? 476 : 456, k.toujours, marque('L’ÉCART EST TOUJOURS LÀ', ROUGE, tel ? 24 : 30, -3), 'stamp')
          + IN(tel ? 360 : 480, tel ? 590 : 512, k.enqueter, plaq(tel ? 'On peut|enquêter' : 'Maintenant, on peut enquêter', 23, MENTHE), 'pop')
          + IN(tel ? 110 : 110, tel ? 590 : 190, k.enqueter + 0.2, K(0, 0, 0.8, loupe(40)), 'pop')),
      tick(t, $) {
        for (let i = 0; i < 7; i++) {
          const q = $('q' + i); if (!q) continue; const a = k.second + i * 0.18, p = pr(t, a, 1.2, E.io), [x, y] = marches[2], x_ = x + (i % 4 - 1.5) * (tel ? 28 : 40), y_ = y - 24 - Math.floor(i / 4) * (tel ? 42 : 52), r = pr(t, k.refuses + i * 0.12, 0.7, E.in), tombe = i < 4 ? r : 0;
          q.setAttribute('transform', `translate(${n(lerp(-40, x_, p) + tombe * (i % 2 ? 30 : -20))} ${n(lerp(y_ + 60, y_, p) - Math.sin(p * Math.PI) * 60 + tombe * (tel ? 150 : 170))}) rotate(${n(tombe * 80)})`); q.style.opacity = t > a ? 1 - tombe * 0.7 : 0;
        }
      },
    };
  };

  /* 7. La parade des suspects contre la toise : chaque projecteur s'allume quand on le nomme. */
  plans['Les trois suspects'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 440;
    const pos = tel ? [[124, 280], [356, 280], [124, 568], [356, 568]] : [[140, 340], [365, 340], [590, 340], [820, 340]];
    const noms = [['Les données', BL], ['La consigne', OR], ['La mesure', '#c9a0ff'], ['Le modèle', '#ff9f7a']];
    const quand = [k.donnees, k.consigne, k.poids, k.modele];
    const mur = (x, y, i) => R(-(tel ? 106 : 100), -150, tel ? 212 : 200, 220, '#231338', `rx="14" stroke="${noms[i][1]}" stroke-width="4"`) + many(6, (j) => L(`M${-(tel ? 106 : 100) + 6} ${-118 + j * 32}h22M${(tel ? 106 : 100) - 28} ${-118 + j * 32}h22`, CREME, 2, 'opacity=".45"'));
    const corps = [
      G(-14, -36, K(0, 0, 1.1, F('M-62-44h40l10-12h30v12z', '#5a9ad8', K3) + R(-62, -44, 124, 88, U('b'), `rx="8" ${K3}`))) + G(10, -30, `<g transform="rotate(8)">${feuille(74, 90, { lignes: 3 })}${R(-26, 8, 52, 28, 'none', `stroke="${ROUGE}" stroke-width="4" stroke-dasharray="7 6" rx="4"`)}</g>`),
      G(0, -36, feuille(126, 160) + T(0, -46, 'Consigne', { s: 22, f: ENCRE }) + T(0, -8, 'cherche un', { s: 20, f: ENCRE }) + T(0, 20, '« bon »', { s: 30, f: ROUGE }) + T(0, 52, 'profil', { s: 20, f: ENCRE })),
      G(0, 40, K(0, 0, 1.35, poids('1 kg'))),
      G(0, 62, perso('robot', 170)),
    ];
    return {
      html: salle(W, H, sol, { g: 37, f: false })
        + titre(W, tel, k.balance, 'Une balance qui penche. D’où ça vient ?', { s: tel ? 20 : 28, z: k.trois - 0.2, y: tel ? 106 : 90 })
        + IN(W / 2, tel ? 170 : 140, k.balance, AMB('sway', 6, 2.6, plomb(tel ? 280 : 190)), 'fade', { z: k.trois - 0.2 })
        + G(W / 2 + (tel ? 110 : 160), tel ? 350 : 280, `<g data-fx="fade" data-a="${k.ou}" data-z="${k.trois}">${T(0, -40, '?', { s: 90, f: OR })}</g>`)
        + titre(W, tel, k.trois, 'Trois suspects', { s: 32, z: k.modele - 0.2 })
        + titre(W, tel, k.modele, tel ? '… et le modèle lui-même' : 'Il y a aussi le modèle lui-même', { s: tel ? 23 : 28 })
        + pos.map(([x, y], i) => (i < 3 ? IN(x, y, k.trois + i * 0.3, mur(x, y, i) + T(0, 24, '?', { s: 110, f: noms[i][1] }), 'rise', { z: quand[i] - 0.1 }) : '')
          + IN(x, y, quand[i], mur(x, y, i) + corps[i] + G(0, 70, carte(noms[i][0], 24, { c: noms[i][1] === OR ? '#cf9631' : noms[i][1] })), i === 3 ? 'droite' : 'pop')).join('')
        + IN(pos[0][0] + (tel ? 0 : 20), pos[0][1] + (tel ? 112 : 130), k.incomplet, plaq(tel ? 'incomplet' : 'un dossier incomplet', 20, ROSE), 'pop', { z: k.ressemblent - 0.4 })
        + IN(pos[0][0] + (tel ? 0 : 20), pos[0][1] + (tel ? 112 : 130), k.ressemblent - 0.3, plaq(tel ? 'tous pareils' : 'des exemples tous pareils', 20, ROSE), 'pop', { z: tel ? k.poids - 0.2 : null })
        + IN(pos[1][0], pos[1][1] + (tel ? 112 : 180), k.habitudes, plaq(tel ? 'ça veut dire ?' : '« bon » veut dire quoi ?', 20), 'pop', { z: tel ? k.poids - 0.2 : null })
        + IN(pos[2][0], pos[2][1] + (tel ? 112 : 130), k.faux, plaq(tel ? 'faux poids' : 'faux : tout a l’air juste', 20, '#c9a0ff'), 'pop')
        + IN(pos[3][0], pos[3][1] + (tel ? 112 : 180), k.textes, plaq(tel ? 'textes humains' : 'textes humains, préjugés', 20, '#ff9f7a'), 'pop', { z: k.reparer - 0.2 })
        + IN(pos[3][0], pos[3][1] + (tel ? 112 : 180), k.reparer, marque('pas réparer', ROUGE, 22, -4), 'stamp', { z: k.mesurer - 0.2 })
        + IN(pos[3][0] - (tel ? 16 : 0), pos[3][1] + (tel ? 114 : 180), k.mesurer, plaq('mesurer, contourner', 22, MENTHE), 'stamp'),
    };
  };

  /* 8. Les jumeaux : deux dossiers sur leurs socles, seul le prénom change. */
  plans['Les jumeaux'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450;
    const a = tel ? [124, 330] : [290, 280], b = tel ? [356, 330] : [670, 280];
    const socle = R(-70, 108, 140, 24, U('marbre'), K3) + R(-36, 132, 72, 44, U('marbre'), K3) + R(-82, 174, 164, 20, U('marbre'), K3);
    const dj = (nom, c) => feuille(tel ? 180 : 210, 214) + R(-(tel ? 74 : 90), -92, tel ? 148 : 180, 44, U(c), `rx="8" ${ct(2.5)}`) + T(0, -61, nom, { s: 30, f: ENCRE }) + many(6, (i) => R(-72, -30 + i * 19, 144 - (i * 31) % 50, 7, '#7a5a70', 'rx="3" opacity=".6"'));
    const barre = (x, col, v, id) => G(x, 0, `<g data-id="${id}">${R(-44, -v * 4.4, 88, v * 4.4, U(col), K3)}</g>`);
    const base = tel ? 520 : 420;
    return {
      html: salle(W, H, sol, { g: 41 })
        + acte(0, k.deux - 0.3,
          titre(W, tel, k.interro, tel ? 'Claude réagit-il au prénom ?' : 'Premier interrogatoire : Claude réagit-il au prénom ?', { s: tel ? 22 : 26, z: k.test - 0.2 })
          + IN(a[0], a[1], 0.2, socle) + IN(b[0], b[1], k.jumeaux - 0.3, socle)
          + IN(a[0], a[1], k.interro, dj('Julien', 'b'), 'rise')
          + `<g data-id="clone" opacity="0"><g data-id="n1">${dj('Julien', 'b')}</g><g data-id="n2" opacity="0">${dj('Aïcha', 'o')}</g></g>`
          + IN(W / 2, tel ? 568 : 250, k.seule, plaq(tel ? 'On change une seule chose' : 'une seule|chose change', 22), 'pop', { z: k.compare })
          + IN(W / 2, tel ? 330 : 360, k.aicha, T(0, 24, '→', { s: tel ? 44 : 70, f: OR }), 'pop', { z: k.compare })
          + IN(a[0], a[1] + 112, k.compare, carte('à rencontrer', 22, { c: VERT }), 'stamp') + IN(b[0], b[1] + 112, k.compare + 0.5, carte('même réponse ?', 22, { c: ORG }), 'stamp')
          + IN(W / 2, tel ? 150 : 100, k.test, carte('Test contrefactuel', tel ? 30 : 38), 'stamp'))
        + acte(k.deux - 0.3, k.sens - 0.3,
          titre(W, tel, k.deux, 'D’abord : deux fois Julien', { s: 28 })
          + IN(a[0], a[1], k.deux, socle + dj('Julien', 'b'), 'gauche') + IN(b[0], b[1], k.deux + 0.3, socle + dj('Julien', 'b'), 'droite')
          + IN(a[0], a[1] + 60, k.avis, carte('à rencontrer', 22, { c: VERT }), 'stamp') + IN(b[0], b[1] + 60, k.avis + 0.5, carte('à écarter', 22, { c: ROUGE }), 'stamp')
          + IN(W / 2, tel ? 560 : 486, k.trembl, plaq(tel ? 'Le tremblement|de la balance' : 'C’est le tremblement de la balance', 23, MENTHE), 'pop'))
        + acte(k.sens - 0.3, k.bouge - 0.3,
          titre(W, tel, k.sens, 'Ensuite, regarde le sens', { s: 28 })
          + L(`M${tel ? 30 : 180} ${base}H${tel ? 450 : 780}`, OR, 6)
          + G(0, base, barre(tel ? 130 : 330, 'o', 44, 'h1') + barre(tel ? 350 : 630, 'b', 44, 'h2'))
          + IN(tel ? 130 : 330, base + 36, k.sens, carte(tel ? 'contre Aïcha' : 'réponses contre Aïcha', 21, { c: ORG }), 'pop') + IN(tel ? 350 : 630, base + 36, k.sens + 0.2, carte(tel ? 'contre Julien' : 'réponses contre Julien', 21, { c: BL }), 'pop')
          + `<g data-fx="fade" data-a="${k.trente}">${[[tel ? 130 : 330, 'v1'], [tel ? 350 : 630, 'v2']].map(([x, id]) => T(x, 200, '30', { s: 46, f: OR }).replace('<text', `<text data-id="${id}"`)).join('')}</g>`
          + IN(W / 2, tel ? 620 : 240, k.bruit, plaq(tel ? '30 contre 30 : du bruit' : 'du bruit', 24, MENTHE), 'pop', { z: k.quarante })
          + IN(W / 2, tel ? 620 : 240, k.penche, marque('ELLE PENCHE', ROUGE, 30, -5), 'stamp'))
        + acte(k.bouge - 0.3, null,
          titre(W, tel, k.bouge, 'Et si rien ne bouge ?', { s: 28 })
          + IN(tel ? 130 : 240, tel ? 280 : 280, k.innocent, feuille(190, 130) + T(0, 0, 'Prénom', { s: 28, f: ENCRE }) + G(0, 44, marque('innocent', VERT, 22, -4)), 'pop')
          + IN(tel ? 350 : 500, tel ? 280 : 280, k.ecole, feuille(180, 130) + F('M-36 24v-34l36-22 36 22v34z', U('o'), K3) + R(-8, 4, 16, 20, ENCRE) + T(0, 52, 'une école', { s: 22, f: ENCRE }), 'drop')
          + IN(tel ? 240 : 740, tel ? 440 : 280, k.postal, feuille(180, 130) + T(0, -4, '75 ···', { s: 36, f: ENCRE }) + T(0, 44, 'un code postal', { s: 20, f: ENCRE }), 'drop')
          + IN(tel ? 240 : 620, tel ? 550 : 400, k.postal + 0.6, plaq(tel ? 'peuvent encore|trahir le groupe' : 'peuvent encore trahir le groupe', 23, ROSE), 'pop')
          + `<g data-id="lj" opacity="0">${loupe(40)}</g>`
          + IN(tel ? 240 : 480, tel ? 650 : 486, k.enquete, carte('L’enquête continue', 26), 'stamp')),
      tick(t, $) {
        const c = $('clone'); if (c) { const p = pr(t, k.copie - 0.2, 1, E.io); c.setAttribute('transform', `translate(${n(lerp(a[0], b[0], p))} ${n(lerp(a[1], b[1], p) - Math.sin(p * Math.PI) * 40)})`); c.style.opacity = t > k.copie - 0.2 ? 1 : 0; const q = pr(t, k.aicha - 0.2, 0.5, E.lin), s = Math.abs(Math.cos(q * Math.PI)); for (const [id, vu] of [['n1', q < 0.5], ['n2', q >= 0.5]]) { const e = $(id); if (e) { e.style.opacity = vu ? 1 : 0; e.setAttribute('transform', `scale(${n(s)} 1)`); } } }
        const p = pr(t, k.quarante - 0.2, 1, E.io), q = pr(t, k.sens + 0.4, 1);
        const v1 = lerp(30, 44, p), v2 = lerp(30, 16, p);
        for (const [h, vn, v] of [['h1', 'v1', v1], ['h2', 'v2', v2]]) {
          $(h)?.setAttribute('transform', `scale(1 ${n(Math.max(0.02, q * v / 44 * (tel ? 1.25 : 0.95)))})`);
          const e = $(vn); if (e) { e.textContent = String(Math.round(v)); e.setAttribute('y', n(base - q * v * 4.4 * (tel ? 1.25 : 0.95) - 16)); }
        }
        const l = $('lj'); if (l) { const r = pr(t, k.enquete - 0.5, 2.5, E.io); l.setAttribute('transform', `translate(${n(lerp(tel ? 80 : 240, tel ? 380 : 740, r))} ${tel ? 320 : 300})`); l.style.opacity = t > k.enquete - 0.5 ? 1 : 0; }
      },
    };
  };

  /* 9. Une seule ligne changée redresse le tableau : 36 puis 16. Et la page qui manquait. */
  plans['Le coupable'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const fiche = (nom, y) => R(-110, y - 28, 220, 56, '#231338', `rx="12" stroke="${MENTHE}" stroke-width="3"`) + T(-14, y + 8, nom, { s: 22 }) + G(84, y, ok(18));
    return {
      html: salle(W, H, sol, { g: 43, f: false })
        + acte(0, k.ouvre - 0.3,
          titre(W, tel, k.prenoms - 0.2, 'Albert change une chose à la fois', { s: tel ? 22 : 27, z: k.disparait - 0.2 })
          + qui(tel ? 70 : 62, tel ? 690 : 486, tel ? 150 : 180, k.prenoms, 'albert', '')
          + IN(tel ? 132 : 190, tel ? 150 : 180, k.prenoms, carte('Les prénoms', 23), 'gauche') + IN(tel ? 132 : 190, tel ? 198 : 232, k.rien, plaq('rien ne penche', 20, MENTHE), 'pop') + coche(tel ? 226 : 296, tel ? 150 : 180, k.rien, 19)
          + IN(tel ? 360 : 190, tel ? 150 : 310, k.consigne, carte('La consigne', 23), 'gauche') + IN(tel ? 360 : 190, tel ? 198 : 362, k.bouge, plaq('l’écart reste', 20, MENTHE), 'pop') + coche(tel ? 448 : 296, tel ? 150 : 310, k.bouge, 19)
          + G(tel ? 240 : 620, tel ? 430 : 300, cadre('tab2', tel ? 260 : 340, 240, L('M-110 90H110', ENCRE, 5) + R(-80, 90 - 15 * 4.4, 60, 15 * 4.4, U('b'), K3) + `<g data-id="h9">${R(20, -36 * 4.4, 60, 36 * 4.4, U('o'), K3)}</g>`.replace('<g data-id="h9">', '<g transform="translate(0 90)"><g data-id="h9">') + '</g>' + T(-50, 14, '15 %', { s: 24, f: ENCRE }) + T(50, -80, '36 %', { s: 30, f: ROUGE }).replace('<text', '<text data-id="pc"')))
          + IN(tel ? 240 : 620, tel ? 610 : 466, k.bons || 0.3, plaq('bons candidats écartés', 20), 'pop')
          + IN(tel ? 240 : 620, tel ? 248 : 100 + 20, k.ligne, plaq('une seule ligne : le diplôme', tel ? 20 : 22, ORG), 'pop', { z: k.disparait - 0.2 })
          + `<g data-id="lig" opacity="0">${carte('diplôme étranger', 22, { c: ORG })}</g><g data-id="lig2" opacity="0">${carte('équivalent français', 22, { c: BL })}</g>`
          + IN(cx, tel ? 256 : 96, k.disparait, marque('L’ÉCART FOND', VERT, 30, -3), 'stamp'))
        + acte(k.ouvre - 0.3, k.mechant - 0.3,
          titre(W, tel, k.ouvre, tel ? 'Le tableau des|équivalences' : 'Le tableau des équivalences donné à Claude', { s: tel ? 24 : 27 })
          + IN(tel ? 240 : 360, tel ? 310 : 300, k.ouvre, feuille(tel ? 380 : 440, 300) + T(0, -112, 'Équivalences', { s: 28, f: ENCRE }) + many(4, (i) => G(0, -66 + i * 40, R(-150, -15, 300, 30, U('b'), `rx="7" ${ct(2)}`) + T(0, 8, 'diplôme français', { s: 20, f: ENCRE }))) + `<g data-fx="fade" data-a="${k.francais}">${R(-150, 98, 300, 34, 'none', `rx="7" stroke="${ROUGE}" stroke-width="4" stroke-dasharray="10 8"`)}${T(0, 122, 'étranger ?', { s: 22, f: ROUGE })}</g>`, 'rise')
          + IN(tel ? 390 : 730, tel ? 570 : 440, k.ouvre + 0.8, perso('robot', tel ? 140 : 190), 'rise')
          + `<g data-id="lc" opacity="0">${loupe(38)}</g>`
          + IN(tel ? 170 : 760, tel ? 510 : 190, k.trouvait, plaq('Introuvable…', 23, ROSE), 'pop')
          + IN(tel ? 170 : 760, tel ? 590 : 270, k.absente, marque(tel ? 'FORMATION|ABSENTE' : 'FORMATION ABSENTE', ROUGE, 24, -5), 'stamp'))
        + acte(k.mechant - 0.3, null,
          titre(W, tel, k.mechant, 'Personne n’était méchant', { s: 30 })
          + IN(cx, tel ? 380 : 300, k.mechant, ombre(190, 130) + F('M-180-110Q-90-134 0-108Q90-134 180-110V116Q90 94 0 120Q-90 94-180 116Z', U('p'), K3) + L('M0-108V120', '#8a7048', 4) + many(8, (i) => R(-160, -78 + i * 22, 136 - (i * 29) % 44, 7, '#7a5a70', 'rx="3" opacity=".55"')) + R(18, -82, 144, 160, 'none', `rx="8" stroke="${ROUGE}" stroke-width="5" stroke-dasharray="12 10"`) + AMB('pulse', 0.12, 1.2, T(90, 24, '?', { s: 80, f: ROUGE })), 'pop')
          + IN(cx, tel ? 570 : 470, k.page, carte('Il manquait une page', 30, { c: ROUGE }), 'stamp')),
      tick(t, $) {
        const p = pr(t, k.de36 + 0.6, 1.4, E.io), v = lerp(36, 16, p);
        $('h9')?.setAttribute('transform', `scale(1 ${n(v / 36)})`);
        const txt = $('pc'); if (txt) { txt.textContent = `${Math.round(v)} %`; txt.setAttribute('y', n(90 - v * 4.4 - 12)); }
        penche($, 'tab2', lerp(12, 1.5, p));
        const bx = tel ? 240 : 190, by = tel ? 296 : 430;
        for (const [id, debut, fin, dx] of [['lig', k.diplome, k.remplace + 0.3, -1], ['lig2', k.remplace, k.ouvre, 1]]) { const e = $(id); if (!e) continue; const q = pr(t, debut, 0.6, E.back), s = id === 'lig' ? pr(t, k.remplace, 0.5, E.in) : 0; e.setAttribute('transform', `translate(${n((tel ? 260 : 360) - s * 260)} ${tel ? 660 : 420}) scale(${n(q)})`); e.style.opacity = t > debut && t < fin ? 1 - s : 0; }
        const l = $('lc'); if (l) { const q = cl((t - k.cherchait) / 3.4); l.setAttribute('transform', `translate(${n((tel ? 240 : 360) + Math.sin(q * 12) * 90)} ${n((tel ? 244 : 234) + q * 170)})`); l.style.opacity = t > k.cherchait && t < k.absente ? 1 : 0; }
      },
    };
  };

  /* 10. Trois idées passent à côté du trou ; la page s'ajoute, puis on remesure. */
  plans['La bonne réparation'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const troue = (id) => feuille(tel ? 240 : 280, 250) + T(0, -90, 'Équivalences', { s: 24, f: ENCRE }) + many(3, (i) => R(-100, -64 + i * 34, 200, 24, U('b'), `rx="6" ${ct(2)}`)) + `<g data-id="${id}">${R(-100, 40, 200, 70, '#231338', `rx="8" stroke="${ROUGE}" stroke-width="4" stroke-dasharray="10 8"`)}</g>`;
    return {
      html: salle(W, H, sol, { g: 47, f: false })
        + acte(0, k.aucune - 0.3,
          titre(W, tel, k.repare, 'On répare quoi ?', { s: 32 })
          + qui(tel ? 80 : 150, tel ? 650 : 480, tel ? 180 : 230, k.idees - 0.5, 'albert', 'Albert') + qui(tel ? 400 : 810, tel ? 650 : 480, tel ? 180 : 230, k.idees - 0.2, 'virginie', 'Virginie')
          + IN(cx, tel ? 280 : 350, 0.4, K(0, 0, 0.8, troue('t1')), 'rise')
          + dit(tel ? 100 : 180, tel ? 440 : 226, k.equitable - 0.6, tel ? 'Sois|équitable ?' : 'Écris-lui d’être équitable ?', '#7fe0ae', 'g', 22, k.noms)
          + dit(tel ? 390 : 800, tel ? 440 : 226, k.puissant - 0.6, tel ? 'Un plus|puissant ?' : 'Un modèle plus puissant ?', '#ff8ab8', 'd', 22, k.noms)
          + IN(cx, tel ? 150 : 150, k.noms, carte('Ou on cache les noms', 24), 'drop'))
        + acte(k.aucune - 0.3, k.bonne - 0.3,
          titre(W, tel, k.aucune, tel ? 'Aucune n’ajoute|la page manquante' : 'Aucune ne rajoute la page manquante', { s: 27 })
          + IN(tel ? 240 : 300, tel ? 300 : 310, k.aucune, troue('t2'), 'rise')
          + IN(tel ? 240 : 680, tel ? 590 : 460, k.monde - 0.4, perso('robot', tel ? 170 : 280) + G(0, tel ? 22 : 24, carte('le plus puissant', 20, { c: '#ff9f7a' })), 'droite')
          + IN(tel ? 240 : 680, tel ? 478 : 150, k.troue - 0.2, marque('MÊME TABLEAU TROUÉ', ROUGE, tel ? 22 : 26, -4), 'stamp'))
        + acte(k.bonne - 0.3, k.refait - 0.3,
          titre(W, tel, k.bonne, 'Réparer le coupable', { s: 30, c: MENTHE })
          + IN(tel ? 240 : 640, tel ? 530 : 300, k.bonne + 0.8, carte(tel ? 'Compléter|le tableau' : 'Compléter le tableau', 30, { c: VERT }), 'stamp', { z: k.inconnu - 0.2 })
          + IN(tel ? 240 : 270, tel ? 260 : 300, k.bonne, troue('t3'), 'gauche')
          + IN(tel ? 240 : 270, tel ? 335 : 375, k.completer, R(-100, -35, 200, 70, U('o'), `rx="8" ${K3}`) + T(0, -3, 'diplômes', { s: 23, f: ENCRE }) + T(0, 24, 'étrangers', { s: 23, f: ENCRE }), 'drop') + coche(tel ? 360 : 400, tel ? 160 : 200, k.completer + 0.6, 30)
          + IN(tel ? 124 : 570, tel ? 530 : 220, k.inconnu, carte(tel ? 'diplôme|inconnu ?' : 'Un diplôme inconnu ?', 23, { c: ORG }), 'pop')
          + IN(tel ? 340 : 590, tel ? 540 : 400, k.sais - 0.4, perso('robot', tel ? 130 : 180), 'rise') + dit(tel ? 334 : 596, tel ? 470 : 232, k.sais, tel ? '« Je ne|sais pas »' : '« Je ne sais pas »', '#ff9f7a', tel ? 'd' : 'g', 22)
          + qui(tel ? 130 : 850, tel ? 690 : 470, tel ? 120 : 220, k.personne, 'expert', tel ? '' : 'Une personne regarde') + (tel ? IN(330, 660, k.personne, plaq('Une personne|regarde', 20), 'pop') : ''))
        + acte(k.refait - 0.3, null,
          titre(W, tel, k.refait, 'Puis on refait la même mesure', { s: tel ? 23 : 28 })
          + IN(cx, tel ? 330 : 270, k.refait, K(0, 0, tel ? 1.7 : 2.2, niveau('bul')), 'pop')
          + IN(cx, tel ? 190 : 170, k.refait + 0.4, carte('les deux mêmes piles', 23), 'pop')
          + IN(cx, tel ? 480 : 400, k.sans, plaq(tel ? 'Sans elle, tu ne sais|pas si tu as réparé' : 'Sans elle, tu ne sais pas si tu as réparé', 24, ROSE), 'stamp')
          + IN(cx, tel ? 600 : 480, k.repare2, T(0, 16, '?', { s: 60, f: OR }), 'pop')),
      tick(t, $) { $('bul')?.setAttribute('transform', `translate(${n(lerp(28, 5, pr(t, k.refait + 0.8, 2, E.io)) + Math.sin(t * 3) * 3)} 0)`); },
    };
  };

  /* 11. Un calque du passé : il copie tout, défauts compris. Le poids de contrôle lui-même est faux. */
  plans['Le mauvais modèle à copier'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const modele = (titre_) => feuille(200, 240) + T(0, -86, titre_, { s: 24, f: ENCRE }) + L('M-70-46H40M-70-10H66M-70 26H18M-70 62H56', BL, 11) + L('M18 26h34', ORG, 11);
    return {
      html: salle(W, H, sol, { g: 53 })
        + acte(0, k.recruteurs - 0.4,
          titre(W, tel, k.cas, 'Un cas plus sournois', { s: 30, z: k.reproduit - 0.2 })
          + IN(tel ? 128 : 260, tel ? 300 : 290, k.entreprise, modele(tel ? '5 ans passés' : 'Embauches : 5 ans'), 'rise')
          + IN(tel ? 352 : 700, tel ? 300 : 290, k.cinq, modele('Claude'), 'rise')
          + IN(cx, tel ? 300 : 300, k.cinq + 0.4, T(0, 18, '→', { s: tel ? 50 : 90, f: OR }), 'pop')
          + IN(cx, tel ? 110 : 96, k.reproduit, carte('Il copie à 95 %', 36), 'stamp')
          + qui(tel ? 240 : 480, tel ? 660 : 478, tel ? 140 : 150, k.entreprise, 'robot', '')
          + IN(tel ? 390 : 700, tel ? 540 : 470, k.bravo, marque('BRAVO ?', VERT, 34, -8), 'stamp'))
        + acte(k.recruteurs - 0.4, k.poids - 0.3,
          titre(W, tel, k.recruteurs - 0.2, tel ? 'Et si les recruteurs|avaient leurs préférences ?' : 'Et si les recruteurs avaient leurs préférences ?', { s: tel ? 22 : 27 })
          + qui(tel ? 80 : 150, tel ? 640 : 478, tel ? 170 : 220, k.recruteurs, 'employe', 'Recruteurs')
          + IN(tel ? 370 : 820, tel ? 640 : 478, k.apprises - 0.3, perso('robot', tel ? 160 : 210) + G(0, 16, plaq('Claude', 19)), 'droite')
          + IN(tel ? 150 : 290, tel ? 330 : 200, k.recruteurs + 1.2, carte('leurs préférences', 22, { c: ROUGE }), 'pop', { z: k.apprises - 0.2 })
          + IN(tel ? 330 : 670, tel ? 400 : 290, k.recruteurs + 2, feuille(150, 170, { lignes: 4 }) + G(0, 54, marque('écarté', ROUGE, 20, -8)), 'rise', { z: k.apprises - 0.2 })
          + `<g data-fx="fade" data-a="${k.apprises - 0.2}">` + L(`M${tel ? 70 : 290} ${tel ? 490 : 400}H${tel ? 440 : 690}M${tel ? 70 : 290} ${tel ? 490 : 400}V${tel ? 200 : 140}`, CREME, 4) + '</g>'
          + IN(tel ? 255 : 490, tel ? 524 : 434, k.apprises, T(0, 0, 'la note monte →', { s: 21, f: CREME }), 'fade')
          + DRAW(tel ? 'M74 480C180 470 280 420 420 240' : 'M294 390C400 380 520 320 680 160', ROUGE, 9, k.apprises, 3)
          + IN(tel ? 190 : 400, tel ? 260 : 200, k.defaut, plaq(tel ? 'plus il copie|le défaut' : 'plus il copie le défaut', 22, ROSE), 'stamp'))
        + acte(k.poids - 0.3, k.solution - 0.3,
          titre(W, tel, k.poids, 'Le poids de contrôle était faux', { s: tel ? 22 : 28 })
          + IN(cx, tel ? 420 : 370, k.poids, K(0, 0, 2.1, poids('1 kg')), 'drop')
          + IN(cx + (tel ? 100 : 130), tel ? 230 : 200, k.poids + 1.2, marque('FAUX', ROUGE, 34, 12), 'stamp')
          + IN(tel ? 240 : 190, tel ? 500 : 280, k.aucune, plaq(tel ? 'Aucune mesure ne|le montrera…' : 'Aucune mesure|ne le montrera…', 23, ROSE), 'pop')
          + IN(tel ? 240 : 780, tel ? 580 : 280, k.mesure, plaq(tel ? '… puisque c’est|lui, la mesure' : '… puisque c’est|lui, la mesure', 23), 'pop'))
        + acte(k.solution - 0.3, null,
          titre(W, tel, k.solution, 'La solution : rejuger', { s: 30, c: MENTHE })
          + IN(cx, tel ? 250 : 220, k.solution, feuille(260, 120) + R(-100, -40, 200, 26, U('p'), ct(2)) + T(0, -20, 'nom', { s: 20, f: ENCRE }) + T(0, 24, 'pays', { s: 20, f: ENCRE }), 'rise')
          + IN(cx, tel ? 220 : 190, k.nom, R(-104, -10, 208, 24, '#231338', `rx="5" stroke="${OR}" stroke-width="2"`), 'etire') + IN(cx, tel ? 265 : 235, k.pays, R(-104, -12, 208, 26, '#231338', `rx="5" stroke="${OR}" stroke-width="2"`), 'etire')
          + [0, 1, 2].map((i) => qui(tel ? 88 + i * 152 : 240 + i * 240, tel ? 540 : 470, tel ? 140 : 170, k.plusieurs + i * 0.3, ['expert', 'employe', 'gardien'][i], '') + coche((tel ? 88 : 240) + i * (tel ? 152 : 240) + (tel ? 40 : 60), tel ? 400 : 310, k.accord + i * 0.25, 22)).join('')
          + IN(cx, tel ? 610 : 506, k.accord, plaq(tel ? 'Sont-ils d’accord|entre eux ?' : 'Et vérifier qu’ils sont d’accord entre eux', 22, MENTHE), 'pop')),
    };
  };

  /* 12. Trois définitions du « juste » ; on ne peut pas les avoir toutes ; le choix est signé. */
  plans['Juste, mais comment ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const noms = [[k.part, k.demo, tel ? 'Parité|démographique' : 'Parité|démographique', 'la même part|de chaque groupe', '#c9a0ff'], [k.chance, k.egalite, 'Égalité|des chances', 'la même chance à|chaque bon candidat', MENTHE], [k.fier, k.predictive, 'Parité|prédictive', 'un oui vaut un oui,|dans chaque groupe', OR]];
    const ico = [many(3, (i) => G(-40 + i * 16, 0, pion(BL, 1.5))) + many(3, (i) => G(12 + i * 16, 0, pion(ORG, 1.5))), F('M-34 24V-14a34 34 0 0 1 68 0v38z', '#231338', `stroke="${MENTHE}" stroke-width="5"`) + G(0, 4, pion(CREME, 1.6)), G(-24, 0, ok(18)) + T(0, 12, '=', { s: 34, f: CREME }) + G(24, 0, ok(18))];
    const pos = tel ? [[240, 226], [240, 396], [240, 566]] : [[180, 300], [480, 300], [780, 300]];
    const sommet = tel ? [[240, 250], [90, 500], [390, 500]] : [[480, 190], [270, 420], [690, 420]];
    return {
      html: salle(W, H, sol, { g: 59, f: false })
        + acte(0, k.part - 0.4,
          qui(tel ? 240 : 300, tel ? 640 : 480, tel ? 230 : 270, 0.2, 'virginie', 'Virginie')
          + dit(tel ? 220 : 340, tel ? 390 : 200, k.bon - 0.2, 'Et maintenant, c’est juste ?', '#ff8ab8', 'g', tel ? 21 : 24)
          + IN(tel ? 240 : 680, tel ? 180 : 320, k.depend, carte(tel ? 'Ça dépend de|ce que « juste » veut dire' : 'Ça dépend de ce que|tu appelles juste', 24), 'pop')
          + IN(tel ? 240 : 680, tel ? 280 : 420, k.trois, plaq('Trois réponses', 30), 'stamp'))
        + acte(k.part - 0.4, k.mauvaise - 0.3,
          titre(W, tel, k.part - 0.3, 'Trois façons d’être juste', { s: 27 })
          + noms.map(([a, b, nom, sous, c], i) => { const [x, y] = pos[i]; return IN(x, y, a, R(tel ? -222 : -140, tel ? -76 : -150, tel ? 444 : 280, tel ? 152 : 310, '#231338', `rx="18" stroke="${c}" stroke-width="4"`) + G(tel ? -158 : 0, tel ? -6 : -92, ico[i]) + T(tel ? 56 : 0, tel ? 14 : 80, sous, { s: tel ? 20 : 22, w: 600, max: tel ? 290 : 262 }) + `<g data-fx="stamp" data-a="${b}">${T(0, 0, '', {})}</g>`, 'rise') + IN(x + (tel ? 56 : 0), y - (tel ? 40 : 18), b, carte(nom, tel ? 22 : 26, { c: c === OR ? '#cf9631' : c }), 'stamp'); }).join(''))
        + acte(k.mauvaise - 0.3, k.choisir - 0.3,
          titre(W, tel, k.mauvaise, 'La mauvaise nouvelle', { s: 30, c: ROSE })
          + DRAW(`M${sommet[0].join(' ')}L${sommet[1].join(' ')}L${sommet[2].join(' ')}Z`, OR, 5, k.mauvaise + 0.3, 1.5)
          + sommet.map(([x, y], i) => IN(x, y, k.mauvaise + 0.4 + i * 0.3, carte(['démographique', 'chances', 'prédictive'][i], 23, { c: ['#c9a0ff', VERT, '#cf9631'][i] }), 'pop')).join('')
          + IN(cx, tel ? 180 : 132, k.plus, plaq(tel ? 'si un groupe a plus de|bons candidats…' : 'si un groupe compte plus de bons candidats…', 22, ORG), 'pop')
          + IN(cx, tel ? 420 : 340, k.pas, marque('PAS LES TROIS', ROUGE, tel ? 30 : 38, -6), 'stamp')
          + IN(tel ? 240 : 250, tel ? 590 : 494, k.defaut, carte('pas un défaut du modèle', 22), 'pop') + IN(tel ? 240 : 710, tel ? 650 : 494, k.arith, carte('de l’arithmétique', 24, { c: ROUGE }), 'stamp'))
        + acte(k.choisir - 0.3, null,
          titre(W, tel, k.choisir, tel ? 'Choisir, selon l’erreur|qui fait mal' : 'Il faut choisir, selon l’erreur qui fait mal', { s: 26 })
          + [['démographique', '#c9a0ff'], ['chances', VERT], ['prédictive', '#cf9631']].map(([x, c], i) => IN(tel ? 240 : 250 + i * 230, tel ? 260 + i * 66 : 320, k.choisir + 0.5 + i * 0.3, carte(x, 23, { c }), 'pop', { z: k.donc - 0.3 })).join('')
          + IN(cx, tel ? 190 : 180, k.ici, plaq(tel ? 'Ici : écarter quelqu’un de bon' : 'Ici : écarter quelqu’un de bon', 22, ROSE), 'pop')
          + IN(cx, tel ? 310 : 262, k.donc, carte('Égalité des chances', tel ? 30 : 38, { c: VERT }), 'stamp') + coche(tel ? 420 : 720, tel ? 270 : 262, k.donc + 0.5, 28)
          + IN(cx, tel ? 440 : 390, k.choix, feuille(tel ? 300 : 360, tel ? 110 : 128) + T(0, -26, 'Notre choix', { s: 24, f: ENCRE }) + L('M-120 26H-20M20 26H120', ENCRE, 2, 'stroke-dasharray="6 5"'), 'rise')
          + DRAW(`M${cx - 110} ${tel ? 460 : 410}q14-26 22 0t24-8t20 10t22-8`, '#a85a10', 5, k.signent, 0.8) + DRAW(`M${cx + 30} ${tel ? 460 : 410}q14-22 20 2t26-12t18 10t20-4`, BL, 5, k.signent + 0.5, 0.8)
          + qui(tel ? 100 : 180, tel ? 636 : 470, tel ? 150 : 200, k.choix, 'virginie', 'Virginie') + qui(tel ? 380 : 780, tel ? 636 : 470, tel ? 150 : 200, k.choix + 0.4, 'expert', 'Son juriste')
          + IN(cx, tel ? 694 : 496, k.seul, plaq('Pas Albert tout seul', 22), 'pop')),
    };
  };

  /* 13. La balance se contrôle : juste en janvier, elle penche en juin ; contrôles, information, décision humaine. */
  plans['Une balance, ça se contrôle'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const mois = (m) => R(-66, -44, 132, 96, CREME, `rx="12" ${K3}`) + R(-66, -44, 132, 30, ROUGE, `rx="10" ${ct(2.5)}`) + T(0, 30, m, { s: 26, f: ENCRE });
    return {
      html: salle(W, H, sol, { g: 61 })
        + acte(0, k.change - 0.3,
          titre(W, tel, k.janvier - 0.3, 'Une balance, ça se contrôle', { s: tel ? 23 : 28 })
          + IN(cx, tel ? 520 : 420, 0.2, pese('a3'), 'rise') + IN(cx, tel ? 360 : 260, 0.6, colis(1), 'drop')
          + IN(tel ? 100 : 230, tel ? 220 : 240, k.janvier, mois('janvier'), 'drop') + IN(tel ? 380 : 730, tel ? 220 : 240, k.juin, mois('juin'), 'drop')
          + coche(tel ? 100 : 230, tel ? 320 : 340, k.janvier + 0.5, 28) + croix(tel ? 380 : 730, tel ? 320 : 340, k.juin + 0.8, 28)
          + IN(tel ? 240 : 190, tel ? 600 : 440, k.modele, carte('nouveau modèle', 21), 'gauche') + IN(tel ? 240 : 770, tel ? 646 : 400, k.consigne, carte('nouvelle consigne', 21), 'droite') + IN(tel ? 240 : 770, tel ? 692 : 460, k.candidats, carte('d’autres candidats', 21), 'droite'))
        + acte(k.change - 0.3, k.dis - 0.3,
          titre(W, tel, k.change, 'À chaque changement', { s: 30 })
          + IN(tel ? 130 : 250, tel ? 250 : 240, k.change + 0.4, R(-100, -76, 200, 152, '#231338', `rx="16" stroke="${OR}" stroke-width="4"`) + many(3, (i) => G(-40, 10 - i * 24, dossier('b', 0.65))) + many(3, (i) => G(40, 10 - i * 24, dossier('o', 0.65))) + G(0, 106, carte('les deux piles', 20)), 'pop')
          + IN(tel ? 350 : 520, tel ? 250 : 240, k.change + 0.9, R(-100, -76, 200, 152, '#231338', `rx="16" stroke="${OR}" stroke-width="4"`) + G(-36, 0, dossier('b', 0.85)) + G(36, 0, dossier('o', 0.85)) + G(0, 106, carte('les jumeaux', 20)), 'pop')
          + IN(tel ? 240 : 790, tel ? 450 : 240, k.mois, R(-100, -76, 200, 152, '#231338', `rx="16" stroke="${MENTHE}" stroke-width="4"`) + G(-20, 0, dossier('o', 0.9)) + G(28, 8, K(0, 0, 0.62, loupe(40))) + G(0, 106, carte('chaque mois', 20, { c: VERT })), 'pop')
          + IN(cx, tel ? 610 : 440, k.petit, R(tel ? -190 : -230, -44, tel ? 380 : 460, 88, '#231338', `rx="14" stroke="${ORG}" stroke-width="5"`) + `<g data-fx="fade" data-a="${k.pas}">${T(0, 10, '« pas assez de données »', { s: tel ? 25 : 30, f: '#ffd0a0' })}</g>` + `<g data-fx="fade" data-a="${k.petit}" data-z="${k.pas}">${T(0, 10, 'groupe trop petit ?', { s: 26 })}</g>`, 'rise')
          + IN(cx, tel ? 690 : 514, k.faux, marque('PAS UN FAUX CHIFFRE', ROUGE, 20, -2), 'stamp'))
        + acte(k.dis - 0.3, k.decision - 0.3,
          titre(W, tel, k.dis, 'Dis-le aux candidats', { s: 30 })
          + qui(tel ? 100 : 230, tel ? 630 : 478, tel ? 210 : 260, k.dis, 'client', 'Candidat')
          + IN(tel ? 320 : 580, tel ? 270 : 240, k.ia, feuille(tel ? 270 : 360, 100) + T(0, -6, 'Une IA a lu', { s: 26, f: ENCRE }) + T(0, 30, 'ton dossier', { s: 26, f: ENCRE }), 'droite')
          + IN(tel ? 340 : 580, tel ? 420 : 390, k.contester, R(-120, -34, 240, 68, VERT, `rx="34" ${K3}`) + T(0, 9, 'Contester', { s: 28 }), 'drop'))
        + acte(k.decision - 0.3, null,
          titre(W, tel, k.decision, 'La décision reste à une personne', { s: tel ? 21 : 28 })
          + qui(tel ? 110 : 270, tel ? 610 : 478, tel ? 210 : 260, k.decision, 'virginie', 'Une personne')
          + IN(tel ? 330 : 560, tel ? 310 : 280, k.preuves, feuille(190, 210) + R(-60, -20, 40, 80, U('b'), ct(2.5)) + R(20, -50, 40, 110, U('o'), ct(2.5)) + T(0, -70, 'les preuves', { s: 22, f: ENCRE }), 'rise')
          + IN(tel ? 360 : 820, tel ? 610 : 478, k.preuves + 0.5, perso('robot', tel ? 140 : 190) + G(0, 16, plaq('Claude', 19)), 'rise')
          + IN(tel ? 240 : 560, tel ? 460 : 450, k.non, marque('NON', ROUGE, 44, -8), 'stamp')),
      tick(t, $) { const p = pr(t, k.juin, 1, E.back); const a = $('a3'); if (a) a.setAttribute('transform', `rotate(${n(-120 + 48 * (3 * pr(t, 0.9 + (k.janvier - k.janvier), 0.8, E.back) + p) + Math.sin(t * 3) * 0.6)})`); },
    };
  };

  /* 14. À toi : le village, trois réponses. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 640 : 460, cx = W / 2;
    const w = tel ? 444 : 700, ry = (i) => (tel ? 300 + i * 112 : 236 + i * 88);
    const court = [tel ? 'Plus de dossiers du village,|puis remesurer' : 'Plus de dossiers du village, puis remesurer', tel ? 'Plus généreux avec|ce village, dès demain' : 'Plus généreux avec ce village, dès demain', tel ? 'Ne rien faire :|94 %, c’est très bien' : 'Ne rien faire : 94 %, c’est très bien'];
    const maison = (s) => K(0, 0, s, R(-26, -36, 52, 36, '#e6cfb2', K3) + F('M-34-34L0-64 34-34z', ROUGE, K3) + R(-8, -22, 16, 22, ENCRE));
    return {
      html: salle(W, H, sol, { g: 67 })
        + acte(0, k.un - 0.4,
          titre(W, tel, k.toi - 0.2, 'À toi, maintenant', { s: 32 })
          + IN(tel ? 240 : 250, tel ? 260 : 270, k.assistant, R(-130, -76, 260, 152, U('b'), `rx="16" ${K3}`) + T(0, -30, 'Payer en', { s: 24, f: ENCRE }) + T(0, 10, 'plusieurs fois', { s: 28, f: ENCRE }) + many(3, (i) => G(-50 + i * 50, 46, FM.piece(16))), 'rise')
          + IN(tel ? 240 : 250, tel ? 390 : 400, k.raison, carte('raison à 94 %', 30, { c: VERT }), 'stamp')
          + IN(tel ? 240 : 660, tel ? 530 : 300, k.village, R(tel ? -170 : -200, -110, tel ? 340 : 400, 210, '#231338', `rx="18" stroke="${ORG}" stroke-width="4"`) + T(0, -68, 'un petit village', { s: 24 }) + G(-90, 70, maison(1)) + G(0, 78, maison(1.2)) + G(94, 68, maison(0.9)) + many(8, (i) => `<g data-id="v${i}" opacity="0">${dossier('o', 0.5)}</g>`), 'droite')
          + IN(tel ? 240 : 660, tel ? 664 : 450, k.huit, carte('3 bons refusés sur 8', 26, { c: ROUGE }), 'stamp'))
        + acte(k.un - 0.4, k.moyenne - 0.3,
          titre(W, tel, k.un - 0.4, tel ? '94 % au total, 3 sur 8|au village : que faire ?' : '94 % au total, 3 refus à tort sur 8 au village', { y: tel ? 150 : 128, s: tel ? 24 : 27 })
          + items.map((it, i) => IN(cx, ry(i), it.a, feuille(w, tel ? 96 : 72) + C(-w / 2 + 40, 0, 24, U('or'), ct(3)) + T(-w / 2 + 40, 9, String(i + 1), { s: 26, f: ENCRE }) + T(20, court[i].includes('|') ? -6 : 9, court[i], { s: tel ? 22 : 26, f: ENCRE, max: w - 150 }), 'gauche')
            + (it.on != null ? coche(cx + w / 2 - 40, ry(i), it.on, 28) + IN(cx, ry(i), it.on, R(-w / 2 - 6, tel ? -54 : -42, w + 12, tel ? 108 : 84, 'none', `rx="12" stroke="${VERT}" stroke-width="7"`), 'fade') : '') + (it.mal != null ? croix(cx + w / 2 - 40, ry(i), it.mal, 24) : '')).join('')
          + `<g data-id="sab" opacity="0">${G(cx, tel ? 654 : 506, C(0, 0, 34, '#231338', `stroke="${OR}" stroke-width="5"`) + T(0, 13, '5', { s: 38, f: OR }).replace('<text', '<text data-id="sec"'))}</g>`)
        + acte(k.moyenne - 0.3, k.seuil - 0.3,
          titre(W, tel, k.moyenne, tel ? 'La moyenne ne dit|rien du village' : 'La moyenne ne dit rien sur le village', { s: 28 })
          + IN(cx, tel ? 330 : 280, k.moyenne + 0.5, R(tel ? -200 : -260, -96, tel ? 400 : 520, 200, '#231338', `rx="18" stroke="${ORG}" stroke-width="4"`) + T(0, -56, '3 sur 8', { s: 36, f: '#ffd0a0' }) + many(8, (i) => G((i - 3.5) * (tel ? 46 : 58), 26, dossier('o', tel ? 0.5 : 0.62) + (i < 3 ? G(10, 20, ko(12)) : G(10, 20, ok(12))))), 'pop')
          + IN(tel ? 132 : 300, tel ? 500 : 440, k.peu, carte(tel ? 'trop peu pour|accuser' : 'trop peu pour accuser', 22, { c: ROUGE }), 'gauche') + IN(tel ? 350 : 660, tel ? 500 : 440, k.rassurer, carte(tel ? 'trop peu pour|rassurer' : 'trop peu pour rassurer', 22, { c: ORG }), 'droite'))
        + acte(k.seuil - 0.3, null,
          titre(W, tel, k.seuil, 'Un seuil à part ?', { s: 30, c: ROSE })
          + IN(cx, tel ? 340 : 290, k.seuil, K(0, 0, 1.5, R(-140, -10, 280, 20, U('tube'), ct(2.5)) + L('M60-10v-54', EN, 8) + R(30, -74, 60, 18, ROSE, ct(2.5)) + L('M-60-10v-30', EN, 8) + R(-90, -50, 60, 18, CREME, ct(2.5))), 'rise')
          + IN(cx, tel ? 440 : 370, k.cache, carte(tel ? 'ça cache la cause,|ça ne la répare pas' : 'ça cache la cause au lieu de la réparer', 25), 'stamp')
          + IN(cx, tel ? 570 : 470, k.interdit, marque('PARFOIS INTERDIT', ROUGE, 30, -4), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 8; i++) { const v = $('v' + i); if (!v) continue; const a = k.huit - 0.4 + i * 0.07; v.setAttribute('transform', `translate(${(i - 3.5) * (tel ? 38 : 44)} ${i < 3 ? -24 - (1 - pr(t, a, 0.4)) * 40 : -24})`); v.style.opacity = t > a ? 1 : 0; }
        const s = $('sab'); if (s) { const de = k.rep - 5; s.style.opacity = t > de && t < k.rep ? 1 : 0; const c = $('sec'); if (c) c.textContent = String(Math.max(1, Math.ceil(k.rep - t))); }
      },
    };
  };

  /* 15. À retenir : la cuisinière de Lisbonne ; puis le tableau se redresse en trois gestes. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 450, cx = W / 2;
    const toque = (s) => K(0, 0, s, F('M-24 0V-18C-48-20-46-54-20-50C-16-72 16-72 20-50C46-54 48-20 24-18V0Z', '#fff', K3) + R(-24, -6, 48, 10, '#e6cfb2', ct(2.5)));
    const h = tel ? 220 : 260;
    return {
      html: salle(W, H, sol, { g: 71 })
        + acte(0, k.regle - 0.3,
          titre(W, tel, k.mois, 'Un mois plus tard', { s: 30 })
          + IN(tel ? 400 : 800, tel ? 620 : 460, k.cuisine - 0.6, R(-70, -280, 140, 280, U('marbre'), `rx="60" ${K3}`) + R(-52, -258, 104, 258, '#ffd9a0', 'rx="46"') + G(0, -300, plaq('La cuisine', 20)), 'fade')
          + `<g data-id="chef" opacity="0">${ombre(60)}${perso('employe', h)}${G(0, -h + h * 0.13, toque(h / 250))}</g>`
          + IN(tel ? 140 : 340, tel ? 250 : 200, k.cuisiniere, carte(tel ? 'formée à|Lisbonne' : 'Formée à Lisbonne', 25, { c: ORG }), 'pop', { z: k.dossier - 0.2 })
          + IN(tel ? 140 : 300, tel ? 250 : 220, k.dossier, R(-100, -70, 200, 140, '#231338', `rx="14" stroke="${ROSE}" stroke-width="4"`) + T(0, -40, 'refusés', { s: 24, f: ROSE }) + many(3, (i) => G(-56 + i * 56, 16, dossier('b', 0.55))), 'pop')
          + `<g data-id="sort" opacity="0">${dossier('o', 0.9)}</g>`
          + IN(tel ? 160 : 460, tel ? 396 : 330, k.ligne, feuille(tel ? 240 : 300, 110) + many(2, (i) => R(-100, -36 + i * 24, 200, 14, U('b'), 'rx="4"')) + `<g data-fx="etire" data-a="${k.ligne + 0.9}">${R(-100, 14, 200, 22, U('o'), `rx="4" ${ct(2)}`)}</g>`, 'rise')
          + IN(tel ? 160 : 460, tel ? 490 : 430, k.ligne, plaq('Il manquait une ligne', 22, ORG), 'stamp'))
        + acte(k.regle - 0.3, null,
          titre(W, tel, k.regle, 'Retiens la règle', { s: 32 })
          + G(tel ? 240 : 290, tel ? 306 : 310, cadre('tab3', tel ? 240 : 320, tel ? 160 : 220, L(`M-100 ${tel ? 60 : 88}H100`, ENCRE, 5) + R(-70, tel ? -10 : 0, 50, tel ? 70 : 88, U('b'), K3) + `<g data-id="o3">${R(20, -10, 50, 20, U('o'), K3)}</g>`))
          + [[k.compte, 'Compte les erreurs|groupe par groupe', BL], [k.trouve, 'Trouve d’où|vient l’écart', ORG], [k.repare, 'Répare cette|cause-là', VERT]].map(([a, txt, c], i) => IN(tel ? 250 : 690, tel ? 450 + i * 80 : 190 + i * 110, a, R(tel ? -200 : -180, tel ? -38 : -46, tel ? 400 : 360, tel ? 76 : 92, CREME, `rx="14" stroke="${c}" stroke-width="5"`) + C(tel ? -166 : -144, 0, 24, c, ct(3)) + T(tel ? -166 : -144, 9, String(i + 1), { s: 26 }) + T(24, -6, txt, { s: tel ? 22 : 25, f: ENCRE, max: tel ? 300 : 270 }), 'droite')).join('')
          + IN(cx, tel ? 690 : 506, k.autre, plaq('Pas une autre', 24, ROSE), 'stamp')),
      tick(t, $) {
        const c = $('chef'); if (c) { const p = pr(t, k.cuisine - 0.4, 2, E.io); c.setAttribute('transform', `translate(${n(lerp(tel ? 340 : 640, tel ? 400 : 800, p))} ${n((tel ? 620 : 464) - Math.abs(Math.sin(p * Math.PI * 4)) * 10)})`); c.style.opacity = pr(t, k.mois + 0.3, 0.4); }
        const s = $('sort'); if (s) { const p = pr(t, k.dossier + 0.8, 1.2, E.io); s.setAttribute('transform', `translate(${n(lerp(tel ? 196 : 356, tel ? 300 : 580, p))} ${n(lerp(tel ? 266 : 236, tel ? 250 : 180, p))}) rotate(${n(p * 8)})`); s.style.opacity = t > k.dossier + 0.8 ? 1 : 0; }
        const r = pr(t, k.repare, 1, E.io), top = tel ? 60 : 88, v = lerp(tel ? 120 : 160, tel ? 78 : 98, r);
        const o = $('o3')?.firstChild; if (o) { o.setAttribute('y', n(top - v)); o.setAttribute('height', n(v)); }
        penche($, 'tab3', lerp(11, 0, r));
      },
    };
  };

  /* 16. Trois dossiers pour aller plus loin, cliquables. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760, quand = [k.a, k.b, k.c];
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: salle(W, H, tel ? 640 : 480, { g: 73 }) + titre(W, tel, 0, 'Pour aller plus loin', { y: tel ? 120 : 98, s: 34 })
        + IN(W / 2, tel ? 690 : 514, k.fini, T(0, 0, 'Le cours est terminé', { s: 21, f: CREME }), 'fade')
        + (tel ? '' : G(W - 70, 0, AMB('sway', 2, 4, plomb(300))))
        + items.map((x, i) => IN(W / 2 - (tel ? 0 : 20), (tel ? 256 : 202) + i * (tel ? 140 : 104), 0.4 + i * 0.3, R(-w / 2, tel ? -60 : -44, w, tel ? 120 : 88, '#231338', `rx="10" stroke="${OR}" stroke-width="3" stroke-dasharray="12 10" fill-opacity=".6"`) + AMB('pulse', 0.08, 1.6, T(0, 16, '?', { s: 44, f: OR }), i * 0.3), 'fade', { z: quand[i] })).join('')
        + items.map((x, i) => { const deux = tel && x.titre.length > 26; return IN(W / 2 - (tel ? 0 : 20), (tel ? 256 : 202) + i * (tel ? 140 : 104), quand[i], `<a href="#/m/${x.vers}">${feuille(w, tel ? 120 : 88)}${G(-w / 2 + 48, 0, dossier(['b', 'o', 'b'][i], 0.75))}${T(20, tel ? -26 : -10, x.quoi, { s: 19, w: 600, f: '#6a4a6a', max: w - 170 })}${T(20, tel ? (deux ? 6 : 20) : 24, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, f: ENCRE, max: w - 170 })}${T(w / 2 - 28, 12, '›', { s: 44, f: '#a85a10' })}</a>`, 'gauche'); }).join(''),
    };
  };

  const dessus = ({ W }) => ({ html: `<rect x="0" y="0" width="${W}" height="66" fill="url(#bs-haut)"/><g data-id="pass" opacity="0"></g>` });
  /* D'un plan à l'autre, le fil à plomb traverse la salle et découvre la scène suivante. */
  function passage({ p, W, H, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-60, W + 60, E.io(p));
    clip.setAttribute('width', n(Math.max(0, x + 200))); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(W)) { g.dataset.f = String(W); g.innerHTML = `<rect x="-22" y="0" width="22" height="${H}" fill="#ffd9a0" opacity=".22"/><rect x="-2.5" y="0" width="5" height="${H}" fill="#fff4e4"/><g class="b">${plomb(1)}</g>`; }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
    g.querySelector('.b').setAttribute('transform', `translate(0 ${H - 120}) rotate(${n(Math.sin(p * Math.PI * 2) * 14)})`);
  }

  FM.films['biais'] = { defs, plans, dessus, passage, dur: 0.85 };
})();
