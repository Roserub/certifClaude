/* « Conformité : de l'obligation au contrôle d'architecture », film « l'étude au tampon » : la pièce verte de la page, son bureau de bois,
   le grand registre, le tampon, la cire, le globe, le sablier, le cadenas et les cartons.
   L'idée qui revient : une promesse n'est tamponnée que si elle a son réglage et sa preuve ; sinon on la raye. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso } = FM;
  const U = (id) => `url(#co-${id})`;
  const EN = '#1a0b2e', VERT = '#14805a', ROUGE = '#c4202e', OR = '#f0bd55', CREME = '#fff3dc', ENCRE = '#3a2140', TURQ = '#7fe0d0', ROSE = '#ff9aa8';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="co-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('mur', ['#081a17', '#14382f', '#245045', '#122a24']) + lg('laiton', ['#fff0b4', '#d29c3a', '#6a430f'], 1, 1) + lg('tube', ['#6a4110', '#ffeaa8', '#c28a2c', '#5a3608'], 1, 0) + lg('bois', ['#4a1c10', '#c06a3c', '#7a3320', '#2c0e08'], 1, 0) + lg('plat', ['#a8603a', '#4a2014']) + lg('page', ['#fffaea', '#ecdcb4'], 1, 1) + lg('cuir', ['#b24a34', '#5a1a18']) + lg('vitre', ['#6fb0a0', '#14302a']) + lg('brique', ['#c4643c', '#7a2e20']) + lg('voile', ['#06120f', '#06120f']).replace('</linearGradient>', '') + '<stop offset="0" stop-color="#06120f" stop-opacity=".9"/></linearGradient>'
    + '<linearGradient id="co-haut" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#06120f" stop-opacity=".92"/><stop offset="1" stop-color="#06120f" stop-opacity="0"/></linearGradient>'
    + '<radialGradient id="co-cire" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".45" stop-color="#c4202e"/><stop offset="1" stop-color="#6a0814"/></radialGradient><radialGradient id="co-mer" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#9ce2da"/><stop offset=".5" stop-color="#1f7f86"/><stop offset="1" stop-color="#0a2c3c"/></radialGradient><radialGradient id="co-lueur"><stop offset="0" stop-color="#ffdf90" stop-opacity=".42"/><stop offset="1" stop-color="#ffdf90" stop-opacity="0"/></radialGradient>';
  const K3 = ct(3);

  /* ---------- La pièce ---------- */
  const lueur = (x, y, rx, ry = rx) => EL(x, y, rx, ry, U('lueur'));
  const fenetre = (x, y, l, b) => F(`M${x - 12} ${b}V${y + l / 2}a${l / 2 + 12} ${l / 2 + 12} 0 0 1 ${l + 24} 0V${b}z`, '#3a2a80', 'opacity=".45"') + F(`M${x} ${b}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${b}z`, U('vitre'), 'opacity=".6"') + L(`M${x + l / 2} ${y}V${b}M${x} ${y + l / 2}h${l}M${x} ${y + l / 2 + 80}h${l}`, '#0a1c18', 5);
  /* Le mur vert, ses fenêtres en arc, ses lambris, et le bureau à partir de « sol ». */
  function piece(W, H, sol, o = {}) {
    const h = des(o.g || 7), tel = W < 600;
    const lambris = many(Math.ceil(W / 150) + 1, (i) => R(i * 150 - 40, sol - 118, 126, 100, '#0d241e', 'rx="8" stroke="#3a6a58" stroke-width="2" opacity=".75"'));
    return R(-10, -10, W + 20, H + 20, U('mur'))
      + (o.f === false ? '' : fenetre(tel ? -26 : 44, 92, tel ? 110 : 132, sol - 130) + fenetre(tel ? W - 90 : W - 190, 78, tel ? 116 : 144, sol - 130))
      + lueur(W * (o.lx || 0.5), sol - 150, W * 0.5, 240) + lambris + R(-10, sol - 126, W + 20, 7, '#3a6a58', 'opacity=".6"')
      + many(14, () => AMB('bob', 6, 3 + h() * 3, C(h() * W, 70 + h() * (sol - 150), 1.2 + h() * 1.6, '#ffe6a8', 'opacity=".35"'), h()))
      + R(-10, sol, W + 20, H - sol + 10, U('plat')) + R(-10, sol - 6, W + 20, 12, U('tube'), ct(2.5))
      + many(6, (i) => L(`M${h() * W} ${sol + 20 + i * ((H - sol - 24) / 6)}h${60 + h() * 160}`, '#2a100c', 3, 'opacity=".5"'));
  }

  /* ---------- Les objets ---------- */
  /* Une feuille de papier, centrée. */
  const feuille = (l, h, o = {}) => R(-l / 2 + 6, -h / 2 + 8, l, h, '#04100c', 'rx="6" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('page'), `rx="6" ${K3}`) + (o.lignes ? many(o.lignes, (i) => R(-l / 2 + 18, -h / 2 + 20 + i * 17, l - 36 - (i * 29) % 50, 6, '#7c6a50', 'rx="3" opacity=".55"')) : '');
  /* Une étiquette de parchemin cerclée de laiton, centrée. */
  const carte = (txt, s = 22, o = {}) => { const l = String(txt).split('|'), w = o.l || Math.max(...l.map((x) => x.length)) * s * 0.55 + 36, h = l.length * s * 1.18 + s * 0.8; return R(-w / 2 + 4, -h / 2 + 6, w, h, '#04100c', 'rx="10" opacity=".45"') + R(-w / 2, -h / 2, w, h, o.fond || CREME, `rx="10" stroke="${o.c || '#b07c24'}" stroke-width="4"`) + T(0, -h / 2 + s * 1.3, txt, { s, f: o.f || ENCRE, w: 800, max: w - 22 }); };
  /* Une plaque sombre, filet de laiton. */
  const plaq = (txt, s = 22, c = OR, o = {}) => carte(txt, s, { fond: '#0b211c', f: o.f || CREME, c, l: o.l });
  /* Le tampon de notaire, la semelle en (0,0). */
  function tampon() {
    const manche = 'M-24-84C-16-96-14-108-19-118C-26-130-20-138-14-146C-18-166-42-180-42-206C-42-232-22-246 0-246S42-232 42-206C42-180 18-166 14-146C20-138 26-130 19-118C14-108 16-96 24-84Z';
    return F('M-84-16H84L80 0Q40 5 0 4T-80 0Z', VERT, K3) + F('M-90-52H90V-20Q90-14 82-14H-82Q-90-14-90-20Z', U('bois'), K3) + F('M-90-52L-76-64H76L90-52Z', U('plat'), K3)
      + R(-52, -44, 104, 22, U('laiton'), `rx="4" ${K3}`) + R(-36, -74, 72, 13, U('tube'), `rx="4" ${K3}`) + R(-27, -85, 54, 12, U('tube'), `rx="4" ${K3}`) + F(manche, U('bois'), K3) + R(-18, -152, 36, 10, U('tube'), `rx="4" ${K3}`) + L('M-28-220C-20-236-6-240 6-239', '#ffe2c4', 6, 'opacity=".75"') + EL(0, -244, 11, 4, U('laiton'), K3);
  }
  /* L'empreinte à l'encre. */
  const empreinte = (txt, col = VERT, s = 28, rot = -7) => { const l = String(txt).split('|'), w = Math.max(...l.map((x) => x.length)) * s * 0.66 + 34, h = l.length * s * 1.15 + s * 0.8; return `<g transform="rotate(${rot})">${R(-w / 2, -h / 2, w, h, '#fff8e4', `rx="10" stroke="${col}" stroke-width="6" fill-opacity=".95"`)}${R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 'none', `rx="5" stroke="${col}" stroke-width="2"`)}${T(0, -h / 2 + s * 1.25, txt, { s, f: col, w: 900, max: w - 20 })}</g>`; };
  /* Le coup de tampon : le tampon descend, laisse son empreinte, remonte. */
  const coup = (x, y, a, txt, col, s = 28, o = {}) => IN(x, y, a, empreinte(txt, col, s, o.rot ?? -7), 'stamp', { d: 0.3, z: o.z }) + IN(x, y, a - 0.35, K(0, 0, o.k || 0.6, tampon()), 'haut', { d: 0.35, z: a + 0.2 });
  const sceau = (s = 1) => K(0, 0, s, F('M-6 4L-44 34-30 34-30 46 6 14ZM6 8L26 46 32 34 46 38 22 0Z', '#c9324a', K3) + F('M-44-2C-48-16-34-24-22-24C-12-34 12-32 20-24C36-26 48-12 42 0C48 14 32 26 18 22C8 32-14 30-22 22C-40 24-50 12-44-2Z', U('cire'), K3) + EL(0, -2, 27, 20, 'none', 'stroke="#6a0c18" stroke-width="3"') + L('M-13-3l9 8 17-16', '#ffd0c4', 5));
  /* Le globe sur son pied, centré ; le pied descend jusqu'à 1.5 r. */
  function globe(r = 90, o = {}) {
    const k = r / 134, terre = F('M-82-48q14-22 40-24q14 8 4 20q-14 2-12 16q-2 14-16 16q-14 0-20-8q2-10 4-20zM-44 4q18-6 28 8q4 16-8 28q-2 18-14 30q-12-8-12-26q-12-22 6-40zM30 16q20-8 36 6q14 2 16 14q-12 8-14 24q-12 14-22 2q-2-16-14-22q-10-12-2-24zM34-80q26 2 44 24q8 14-4 16q-14-4-22 4q-12-2-14-12z', '#5fae7a');
    return (o.pied === false ? '' : EL(0, r * 1.52, r * 0.9, r * 0.1, '#04100c', 'opacity=".5"') + F(`M${-r * 0.65} ${r * 1.5}q6-${r * 0.2} ${r * 0.3}-${r * 0.22}h${r * 0.7}q${r * 0.24} 2 ${r * 0.3} ${r * 0.22}z`, U('laiton'), K3) + R(-r * 0.1, r * 0.98, r * 0.2, r * 0.32, U('tube'), K3))
      + C(0, 0, r, U('mer'), K3) + K(0, 0, k * 1.22, terre) + EL(0, 0, r * 0.42, r, 'none', 'stroke="#d9fff4" stroke-width="1.5" opacity=".35"') + EL(0, 0, r * 0.78, r, 'none', 'stroke="#d9fff4" stroke-width="1.5" opacity=".35"') + L(`M${-r * 0.93} ${-r * 0.34}q${r * 0.93} ${r * 0.16} ${r * 1.86} 0M${-r * 0.93} ${r * 0.36}q${r * 0.93} ${r * 0.18} ${r * 1.86} 0`, '#d9fff4', 1.5, 'opacity=".35"')
      + EL(-r * 0.4, -r * 0.52, r * 0.28, r * 0.13, '#fff', `opacity=".28" transform="rotate(-40 ${-r * 0.4} ${-r * 0.52})"`)
      + (o.pied === false ? '' : L(`M${r * 0.6} ${-r * 0.96}Q${r * 1.34} ${-r * 0.3} ${r * 1.1} ${r * 0.52}Q${r * 0.8} ${r * 1.14} 0 ${r * 1.14}`, U('laiton'), Math.max(6, r * 0.09)));
  }
  /* Le sablier, posé en (0,0), haut de 132. */
  const sablier = () => EL(0, 2, 52, 7, '#04100c', 'opacity=".5"') + R(-36, -132, 72, 13, U('laiton'), `rx="4" ${K3}`) + R(-36, -12, 72, 13, U('laiton'), `rx="4" ${K3}`) + R(-33, -119, 6, 107, U('tube')) + R(27, -119, 6, 107, U('tube')) + F('M-23-119h46q0 34-19 53q19 18 19 54h-46q0-36 19-54q-19-19-19-53z', '#cfeee8', 'opacity=".35"') + F('M-15-92h30q-4 13-15 22q-11-9-15-22zM-22-13q3-28 22-33q19 5 22 33z', OR) + AMB('flick', 0.6, 0.5, L('M0-68v30', OR, 3));
  /* Le petit coffret cerclé de laiton, le pied en (0,0), 150 × 100. « ouvert » : le couvercle relevé. */
  const coffret = (ouvert) => EL(0, 3, 90, 9, '#04100c', 'opacity=".55"') + (ouvert ? F('M-75-72L-64-136H64L75-72Z', U('cuir'), K3) + F('M-60-78L-52-124H52L60-78Z', '#2a0c0c') : '') + R(-75, -72, 150, 72, U('cuir'), `rx="8" ${K3}`) + (ouvert ? '' : F('M-75-70Q-75-108 0-108T75-70Z', U('cuir'), K3) + L('M-46-100V-72M46-100V-72', U('laiton'), 9)) + R(-78, -76, 156, 12, U('tube'), `rx="3" ${K3}`) + R(-52, -66, 12, 66, U('laiton'), K3) + R(40, -66, 12, 66, U('laiton'), K3) + R(-17, -62, 34, 34, U('laiton'), `rx="6" ${K3}`) + C(0, -49, 5, EN) + L('M0-47v10', EN, 5);
  const cadenas = (s = 1, col = U('laiton'), ouvert) => K(0, 0, s, L(ouvert ? 'M-16-4v-22a16 16 0 0 1 32 0v8' : 'M-16-4v-12a16 16 0 0 1 32 0v12', '#c4d2dc', 9) + R(-26, -6, 52, 40, col, `rx="8" ${ct(4)}`) + C(0, 10, 6, EN) + L('M0 12v10', EN, 5));
  const cle = (s = 1) => K(0, 0, s, C(-40, 0, 26, 'none', `stroke="${EN}" stroke-width="18"`) + L('M-16 0H62M44 0v24M60 0v18', EN, 18) + C(-40, 0, 26, 'none', `stroke="${OR}" stroke-width="12"`) + L('M-16 0H62M44 0v24M60 0v18', OR, 12));
  /* Un carton d'archive, le pied en (0,0), 130 × 96. */
  const carton = (col = '#2f6b58') => EL(0, 3, 82, 8, '#04100c', 'opacity=".5"') + R(-62, -88, 124, 88, col, K3) + R(-67, -100, 134, 22, '#5a8a70', `rx="3" ${K3}`) + R(-32, -60, 64, 32, '#f1e2bd', `rx="3" ${K3}`) + R(-24, -52, 46, 4, '#6d5c4a') + R(-24, -42, 30, 4, '#6d5c4a');
  const ok = (r = 20) => FM.ok(r), ko = (r = 20) => FM.ko(r);
  const coche = (x, y, a, r = 22, o = {}) => IN(x, y, a, ok(r), 'stamp', o);
  const croix = (x, y, a, r = 22, o = {}) => IN(x, y, a, ko(r), 'stamp', o);
  /* Un personnage debout, son nom sous les pieds. */
  const qui = (x, y, h, a, role, nom, o = {}) => IN(x, y, a, EL(0, 0, h * 0.24, 8, '#04100c', 'opacity=".5"') + perso(role, h) + (nom ? G(0, 16, plaq(nom, 19, '#b07c24')) : ''), 'rise', o);
  const dit = (x, y, a, txt, col, cote, s, z) => IN(x, y, a, FM.bulle(txt, col, cote, s), 'pop', z == null ? {} : { z });
  /* Une partie de scène, entre deux heures. */
  const acte = (de, a, corps) => `<g data-fx="fade" data-a="${de}"${a != null ? ` data-z="${a}"` : ''}>${corps}</g>`;
  const titre = (W, tel, a, txt, o = {}) => IN(W / 2, o.y || (tel ? 104 : 88), a, plaq(txt, o.s || (tel ? 24 : 27), o.c || OR), 'pop', { z: o.z });

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Le contrat sur le bureau : la phrase, la plume pressée, la loupe d'Albert. */
  plans['La promesse'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420, cx = tel ? 240 : 480, cy = tel ? 310 : 262, w = tel ? 390 : 420, h = tel ? 290 : 300, ys = tel ? 112 : 118;
    const doc = feuille(w, h) + T(0, -h / 2 + 44, 'CONTRAT', { s: 30, f: ENCRE, w: 900 }) + T(0, -h / 2 + 74, 'séjours de convalescence', { s: 20, f: '#6a4a5a', w: 600 })
      + L(`M${-w / 2 + 30} ${-h / 2 + 92}H${w / 2 - 30}`, '#b07c24', 3);
    return {
      html: piece(W, H, sol) + `<g data-fx="fade" data-a="0" data-z="${k.comment}">`
        + IN(cx, cy, 0, doc, 'rise')
        + IN(cx, cy + 40, 0.5, R(-96, 22, 192, 10, U('tube'), ct(2.5)) + L('M-82 32v26M82 32v26', EN, 6) + R(-92, -2, 150, 24, '#5a9ad8', `rx="8" ${K3}`) + C(74, -6, 22, '#f7c7a3', K3) + L('M66-8h6M80-8h6M68 4q7 5 14 0', EN, 2.5) + AMB('bob', 5, 2.4, T(112, -30, 'z', { s: 24, f: '#6a4a5a' }) + T(132, -52, 'z', { s: 30, f: '#6a4a5a' })), 'pop', { z: k.contrat - 0.2 })
        + IN(cx, cy - 22, k.contrat, T(0, 0, 'Mutuelle × Raclette Palace', { s: tel ? 22 : 24, f: VERT, max: w - 40 }), 'pop', { z: k.phrase })
        + IN(cx - w / 2 + 50, cy + 96, k.contrat + 0.6, sceau(0.8), 'stamp', { z: k.phrase })
        + IN(cx, cy, k.phrase, AMB('pulse', 0.02, 1.4, R(-w / 2 + 24, -64, w - 48, 128, '#ffe27a', 'rx="10" opacity=".4" stroke="#b07c24" stroke-width="3" stroke-dasharray="10 8"') + T(0, 22, '?', { s: 64, f: '#b07c24' })), 'pop', { z: k.proteger })
        + IN(cx, cy - 32, k.proteger, T(0, 0, '« Les données des patients|doivent être protégées', { s: tel ? 24 : 25, f: ENCRE, max: w - 30 }), 'fade')
        + IN(cx, cy + 30, k.territoire, T(0, 0, 'et ne pas quitter|le territoire. »', { s: tel ? 24 : 25, f: ENCRE }), 'fade')
        + L(`M${cx - 130} ${cy + ys}H${cx + 130}`, '#8a7048', 2, 'stroke-dasharray="6 6"')
        + T(cx, cy + ys + 22, 'signature', { s: tel ? 19 : 17, f: '#6a4a5a', w: 600 })
        + qui(tel ? 88 : 150, tel ? 664 : 486, tel ? 186 : 230, k.phrase, 'virginie', 'Virginie')
        + dit(tel ? 170 : 100, tel ? 542 : 258, k.signe, 'Je signe où ?', '#ff8ab8', 'g', tel ? 21 : 23, k.relit)
        + `<g data-id="plume" opacity="0">${L('M0 0L46-74', EN, 11)}${L('M0 0L46-74', OR, 6)}${F('M30-52Q40-100 92-122Q84-72 46-50Z', '#fff', K3)}</g>`
        + qui(tel ? 392 : 812, tel ? 664 : 486, tel ? 186 : 230, k.relit - 0.4, 'albert', 'Albert')
        + `<g data-id="loupe" opacity="0">${C(0, 0, 54, '#dffaff', 'fill-opacity=".16" stroke="#6a430f" stroke-width="14"')}${C(0, 0, 54, 'none', `stroke="${OR}" stroke-width="7"`)}${L('M38 38L88 90', EN, 22)}${L('M38 38L88 90', U('bois'), 14)}</g>`
        + IN(cx + w / 2 - 36, cy - h / 2 + 34, k.relit + 0.4, `<g>${C(0, 0, 30, CREME, ct(3))}<g data-id="compte">${T(0, 9, '1×', { s: 24, f: ROUGE })}</g></g>`, 'pop', { z: k.question })
        + dit(tel ? 318 : 868, tel ? 542 : 252, k.regle, tel ? 'Je règle quoi,|concrètement ?' : 'Je règle quoi, concrètement ?', '#7fe0ae', 'd', tel ? 21 : 23, k.comment)
        + '</g>' + acte(k.comment, null, R(-10, 60, W + 20, H, '#06120f', 'opacity=".55"')
          + IN(tel ? 240 : 190, tel ? 190 : 270, k.comment, feuille(tel ? 300 : 220, tel ? 100 : 180) + T(0, tel ? 10 : 10, 'Promesse', { s: 30, f: ENCRE, w: 900 }), 'pop')
          + IN(tel ? 240 : 480, tel ? 370 : 270, k.comment + 0.9, K(0, 0, 1, C(0, 0, tel ? 70 : 100, '#0b211c', `stroke="${OR}" stroke-width="5"`)) + AMB('spin', 30, 1, many(8, (i) => `<rect x="-9" y="${tel ? -62 : -88}" width="18" height="22" rx="4" fill="${OR}" transform="rotate(${i * 45})"/>`) + C(0, 0, tel ? 44 : 64, U('laiton'), K3)) + C(0, 0, 18, '#0b211c', K3) + G(0, tel ? 98 : 140, plaq('Réglages', 28)), 'pop')
          + IN(tel ? 240 : 770, tel ? 580 : 270, k.prouver, feuille(tel ? 300 : 220, tel ? 110 : 180) + empreinte('PREUVE', VERT, 32), 'stamp')),
      tick(t, $) {
        const pl = $('plume'); if (pl) { const a = k.signe - 0.2, p = pr(t, a, 0.7, E.out), x = lerp(cx - w / 2 - 20, cx - 70, p), y = lerp(cy + 40, cy + 112, p); pl.setAttribute('transform', `translate(${n(x)} ${n(y + (p >= 1 ? Math.sin(t * 9) * 3 : 0))})`); pl.style.opacity = t > a && t < k.relit ? 1 : 0; }
        const lp = $('loupe'); if (lp) { const a = k.relit + 0.2, q = cl((t - a) / Math.max(2.4, k.question - a)) * 3, f = q % 1; lp.setAttribute('transform', `translate(${n(cx - 110 + 220 * E.io(f))} ${n(cy - 30 + (Math.floor(q) % 3) * 28)})`); lp.style.opacity = t > a && t < k.comment ? 1 : 0; const c = $('compte'); if (c) c.firstChild.textContent = `${Math.min(3, Math.floor(q) + 1)}×`; }
      },
    };
  };

  /* 2. Le coffret à la banque : les bijoux, puis les trois questions gravées. */
  plans['Le coffre'] = ({ k, W, H, tel }) => {
    const sol = tel ? 500 : 410, bx = tel ? 240 : 400, by = tel ? 350 : 408;
    const bijoux = C(-24, -6, 12, 'none', `stroke="${OR}" stroke-width="6"`) + F('M-26-24l8 6-8 10-8-10z', '#bff4ff', ct(2)) + many(9, (i) => C(-4 + i * 7, -4 - Math.sin(i / 8 * Math.PI) * 14, 5, '#fff3dc', ct(1.5))) + C(30, 4, 9, '#e83e5c', ct(2));
    const q = tel ? [[90, 624], [240, 624], [390, 624]] : [[140, 180], [140, 330], [820, 180]];
    const pl = [[k.ou, 'Où ?', 'le lieu', K(0, -10, 1, globe(34, { pied: false }))], [k.temps, tel ? 'Combien|de temps ?' : 'Combien de temps ?', 'la durée', K(0, 24, 0.56, sablier())], [k.qui, 'Qui a signé ?', 'la trace', R(-34, -34, 68, 54, U('page'), `rx="4" ${K3}`) + L('M-22-12q10-14 16 0t18-6t12 6', VERT, 4) + L('M-22 8h44', '#8a7048', 3)]];
    const pos = tel ? [[84, 588], [240, 588], [396, 588]] : [[150, 250], [440, 150], [820, 270]];
    return {
      html: piece(W, H, sol, { g: 12, lx: tel ? 0.5 : 0.42 })
        + titre(W, tel, k.coffre, 'Un coffre à la banque', { z: k.temps - 0.4 })
        + IN(bx, by, 0, `<g data-id="ouvert">${coffret(true)}</g><g data-id="ferme" opacity="0">${coffret(false)}</g>`, 'rise')
        + `<g data-id="bij" opacity="0">${bijoux}</g><g data-id="doc" opacity="0">${feuille(74, 92, { lignes: 4 })}</g>`
        + qui(tel ? 408 : 620, tel ? 486 : 468, tel ? 158 : 250, k.banquier - 0.6, 'gardien', 'Le banquier')
        + pl.map(([a, t1, t2, ico], i) => IN(pos[i][0], pos[i][1], a, R(tel ? -74 : -104, tel ? -62 : -76, tel ? 148 : 208, tel ? 168 : 176, '#0b211c', `rx="16" stroke="${OR}" stroke-width="4"`) + ico + T(0, tel ? 48 : 58, t1, { s: tel ? 20 : 22, max: tel ? 138 : 190 }) + `<g data-fx="fade" data-a="${k.lieu + i * 0.6}">${G(0, tel ? 106 : 100, carte(t2, tel ? 21 : 23))}</g>`, 'drop')).join('')
        + IN(bx, tel ? 168 : 490, k.donnee, plaq('Une donnée confiée à Claude :|les mêmes questions', tel ? 20 : 22, TURQ), 'stamp')
        + IN(tel ? 70 : 96, tel ? 484 : 500, k.donnee + 0.3, perso('robot', tel ? 110 : 130), 'pop'),
      tick(t, $) {
        const depot = (nom, a, z) => { const e = $(nom); if (!e) return; const p = pr(t, a, 1.2, E.io); e.setAttribute('transform', `translate(${n(bx - (1 - p) * (tel ? 150 : 200))} ${n(by - 96 - Math.sin(p * Math.PI) * 110 + p * 36)}) scale(${n(1 - 0.25 * p)})`); e.style.opacity = t > a && t < z ? 1 : 0; };
        depot('bij', k.bijoux, k.ou - 0.3); depot('doc', k.donnee, k.donnee + 1.4);
        const ferme = t >= k.ou - 0.3 && t < k.donnee - 0.2 || t >= k.donnee + 1.4;
        const o = $('ouvert'), f = $('ferme'); if (o) o.style.opacity = ferme ? 0 : 1; if (f) f.style.opacity = ferme ? 1 : 0;
      },
    };
  };

  /* 3. Le grand registre à trois colonnes : la ligne complète est tamponnée, le vœu est rayé. */
  plans['Trois colonnes'] = ({ k, W, H, tel }) => {
    const w = tel ? 456 : 850, x0 = (W - w) / 2, y0 = tel ? 128 : 112, h = tel ? 472 : 342, cw = w / 3;
    const X = (i) => x0 + cw * i + cw / 2, ya = y0 + (tel ? 128 : 112), yb = y0 + (tel ? 340 : 258);
    const livre = R(x0 - 14, y0 - 14, w + 28, h + 28, U('cuir'), `rx="16" ${K3}`) + R(x0, y0, w, h, U('page'), `rx="8" ${K3}`) + R(x0, y0 + 52, w, 4, ROUGE, 'opacity=".7"');
    const cell = (i, y, a, txt, o = {}) => IN(X(i), y, a, T(0, 0, txt, { s: tel ? 20 : 25, f: o.f || ENCRE, w: 700, max: cw - 14 }), 'fade');
    const ico = [F('M-20-26h30l12 12v40h-42z', CREME, K3) + L('M-10-6h20M-10 6h20M-10 16h12', '#8a7048', 3), AMB('spin', 18, 1, many(8, (i) => `<rect x="-6" y="-30" width="12" height="16" rx="3" fill="${OR}" transform="rotate(${i * 45})"/>`) + C(0, 0, 19, U('laiton'), K3)) + C(0, 0, 7, EN), ok(24)];
    return {
      html: piece(W, H, tel ? 620 : 470, { g: 3, f: false })
        + IN(0, 0, 0, livre, 'fade')
        + [['La promesse', k.promesse], ['Le réglage', k.reglage], ['La preuve', k.preuve]].map(([txt, a], i) => (i ? DRAW(`M${x0 + cw * i} ${y0 + 6}V${y0 + h - 6}`, '#8a7048', 4, k.feuille + i * 0.4, 0.8) : '') + IN(X(i), y0 + 36, a, T(0, 0, txt, { s: tel ? 22 : 30, f: VERT, w: 900, max: cw - 12 }), 'pop')).join('')
        + qui(tel ? 240 : 480, tel ? 590 : 444, tel ? 170 : 210, 0.3, 'albert', '', { z: k.client - 0.4 })
        + IN(X(0), ya - (tel ? 40 : 38), k.client, ico[0], 'pop') + cell(0, ya + 12, k.client, 'Un client|ne voit jamais|les données|d’un autre', {})
        + IN(X(1), ya - (tel ? 40 : 38), k.deux - 0.4, ico[1], 'pop') + cell(1, ya + 14, k.deux, 'Deux espaces|séparés')
        + IN(X(2), ya - (tel ? 40 : 38), k.test, ico[2], 'pop') + cell(2, ya + 14, k.test, 'Un test,|chaque nuit')
        + IN(X(2), ya + (tel ? 80 : 74), k.echoue, plaq(tel ? 'lecture : refusée' : 'lecture chez l’autre : refusée', tel ? 19 : 19, '#ff8da3'), 'pop', { z: k.autre })
        + DRAW(`M${x0 + 10} ${yb - (tel ? 88 : 60)}H${x0 + w - 10}`, '#8a7048', 3, k.autre, 0.6)
        + cell(0, yb - (tel ? 30 : 12), k.autre, tel ? 'Claude|doit être|discret' : 'Claude doit|être discret')
        + cell(1, yb - (tel ? 18 : 4), k.discret, tel ? '« Sois|discret »' : '« Sois discret »')
        + IN(X(2), yb, k.discret + 1.4, T(0, 18, '?', { s: 72, f: ROUGE }), 'pop', { z: k.pas })
        + cell(2, yb + (tel ? -8 : 6), k.pas, 'aucune', { f: ROUGE })
        + DRAW(`M${x0 + 14} ${yb - 4}L${x0 + w - 14} ${yb + 6}`, ROUGE, 9, k.raye, 0.5)
        + coup(x0 + w / 2, ya + (tel ? 96 : 66), k.echoue + 0.9, 'TENUE', VERT, 32, { k: 0.55, z: k.autre + 0.3 })
        + coup(x0 + w / 2, yb + (tel ? 70 : 72), k.voeu, tel ? 'UN VŒU,|PAS UN RÉGLAGE' : 'UN VŒU, PAS UN RÉGLAGE', ROUGE, tel ? 28 : 32, { k: 0.6, rot: -4 }),
    };
  };

  /* 4. Le globe (où) et le sablier (combien de temps) ; puis deux coffrets qui ne tiennent qu'une promesse chacun. */
  plans['Le lieu et la durée'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const g = tel ? [136, 280] : [262, 250], s = tel ? [356, 396] : [698, 386];
    const c1 = tel ? [240, 300] : [270, 362], c2 = tel ? [240, 570] : [700, 362];
    return {
      html: piece(W, H, sol, { g: 19 })
        + acte(0, k.bon - 0.3, titre(W, tel, k.melanger - 0.5, 'Deux promesses à ne pas mélanger', { s: tel ? 21 : 27, z: k.bon - 0.3 })
          + IN(g[0], g[1], k.lieu, globe(tel ? 88 : 98) + C(-6, -18, 10, ROUGE, ct(3)) + AMB('pulse', 0.35, 1.4, C(-6, -18, 22, 'none', `stroke="${ROUGE}" stroke-width="4"`)).replace('<g data-amb', '<g data-amb'), 'pop')
          + IN(tel ? 136 : 262, tel ? 476 : 466, k.residency, carte('Data residency|Où ?', tel ? 23 : 28), 'stamp')
          + IN(s[0], s[1], k.duree, K(0, 0, tel ? 1.4 : 1.8, sablier()), 'drop')
          + IN(tel ? 356 : 698, tel ? 476 : 466, k.retention, carte(tel ? 'Data retention|Combien ?' : 'Data retention|Combien de temps ?', tel ? 23 : 28), 'stamp'))
        + acte(k.bon - 0.3, k.deux - 0.2,
          IN(c1[0], c1[1], k.bon, K(0, 0, 1.1, coffret(true)), 'rise')
          + many(9, (i) => IN(c1[0] - 44 + (i % 3) * 44, c1[1] - 88 - Math.floor(i / 3) * 24, k.jamais + i * 0.18, `<g transform="rotate(${(i * 37) % 24 - 12})">${feuille(56, 36, { lignes: 1 })}</g>`, 'drop'))
          + IN(c1[0], tel ? 128 : 100, k.bon, plaq('Le bon endroit…', 23), 'pop', { z: k.vide })
          + coche(c1[0] - (tel ? 110 : 110), c1[1] + 30, k.seconde - 0.5, 24) + IN(c1[0] - (tel ? 110 : 110), c1[1] + 70, k.seconde - 0.5, carte('lieu', 20), 'pop')
          + croix(c1[0] + 110, c1[1] + 30, k.seconde, 24) + IN(c1[0] + 110, c1[1] + 70, k.seconde, carte('durée', 20), 'pop')
          + IN(c2[0], c2[1] - (tel ? 88 : 128), k.vide, globe(tel ? 64 : 100, { pied: false }) + AMB('spin', 12, 1, EL(0, 0, tel ? 80 : 122, tel ? 30 : 46, 'none', `stroke="${OR}" stroke-width="3" stroke-dasharray="8 10"`)), 'pop')
          + IN(c2[0] + (tel ? 20 : 32), c2[1] - (tel ? 104 : 154), k.bout, K(0, 0, 0.42, coffret(true)) + C(0, -62, 8, ROUGE, ct(2)), 'drop')
          + IN(c2[0] - (tel ? 150 : 170), c2[1] - 20, k.vide, K(0, 0, 0.9, sablier()), 'rise')
          + IN(c2[0] + (tel ? 150 : 170), c2[1] - 40, k.vide + 0.6, carte('vidé|chaque soir', 20), 'pop')
          + croix(c2[0] - (tel ? 110 : 110), c2[1] + 30, k.bout + 0.8, 24) + IN(c2[0] - (tel ? 110 : 110), c2[1] + 70, k.bout + 0.8, carte('lieu', 20), 'pop')
          + coche(c2[0] + 110, c2[1] + 30, k.bout + 1.3, 24) + IN(c2[0] + 110, c2[1] + 70, k.bout + 1.3, carte('durée', 20), 'pop'))
        + acte(k.deux - 0.2, null, IN(W / 2, tel ? 220 : 170, k.deux, plaq('Deux questions', 32), 'stamp')
          + IN(tel ? 130 : 300, tel ? 330 : 280, k.deux + 0.4, globe(tel ? 60 : 70), 'pop') + IN(tel ? 350 : 660, tel ? 416 : 384, k.deux + 0.7, K(0, 0, tel ? 1.1 : 1.35, sablier()), 'pop')
          + IN(W / 2, tel ? 530 : 466, k.deux + 1.1, plaq('Deux réglages', 32, TURQ), 'stamp')),
    };
  };

  /* 5. Le globe et inference_geo ; le panneau qu'on contourne, le mur qui arrête, le reçu qui prouve. */
  plans['Le panneau et le verrou'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const gx = tel ? 240 : 250, gy = tel ? 300 : 250;
    const route = (d) => L(d, EN, 66) + L(d, '#6a5a66', 58) + L(d, CREME, 4, 'stroke-dasharray="14 16" opacity=".7"');
    const auto = R(-40, -34, 80, 28, '#3aa0a8', `rx="10" ${K3}`) + F('M-22-34l8-18h30l12 18z', '#8ad8d8', K3) + C(-22, -6, 10, EN) + C(22, -6, 10, EN) + C(-22, -6, 4, CREME) + C(22, -6, 4, CREME) + C(38, -24, 5, OR);
    const fx = tel ? 240 : 480, fy = tel ? 430 : 340, gch = tel ? 100 : 260, dr = tel ? 380 : 700;
    const panneau = R(-7, -10, 14, 96, U('tube'), K3) + C(0, -40, 40, '#2a5ab8', `stroke="${CREME}" stroke-width="5"`) + L('M-16-26v-18h30M2-56l14 12-14 12', CREME, 7);
    const mur = (() => R(-80, -130, 160, 130, U('brique'), K3) + many(5, (j) => L(`M-80 ${-104 + j * 26}H80`, '#f0c8a0', 3) + many(3, (i) => L(`M${-52 + i * 52 + (j % 2) * 24} ${-130 + j * 26}v26`, '#f0c8a0', 3))))();
    const recu = (() => R(-150, -100, 300, 200, U('page'), `rx="8" ${K3}`) + T(0, -66, 'réponse de l’API', { s: 20, f: '#6a4a5a', w: 600 }) + L('M-120-48H120', '#8a7048', 2) + T(0, -6, 'usage.inference_geo', { s: 26, f: ENCRE, w: 800, max: 276 }))();
    return {
      html: piece(W, H, sol, { g: 23, f: false })
        + acte(0, k.defaut - 0.3,
          IN(gx, gy, k.lieu - 0.6, globe(tel ? 100 : 118), 'pop')
          + IN(tel ? 240 : 660, tel ? 116 : 130, k.reglage, plaq('API Claude : un réglage', 22), 'pop', { z: k.geo })
          + IN(tel ? 240 : 660, tel ? 128 : 150, k.geo, carte('inference_geo', tel ? 34 : 42), 'stamp')
          + IN(tel ? 240 : 660, tel ? 182 : 206, k.geo + 0.5, plaq('où le modèle calcule', 20, TURQ), 'pop', { z: k.choix })
          + IN(tel ? 130 : 560, tel ? 534 : 300, k.choix, carte('global|le monde entier', tel ? 22 : 25), 'drop')
          + IN(tel ? 350 : 770, tel ? 534 : 300, k.us, carte('us|les États-Unis', tel ? 22 : 25), 'drop')
          + IN(tel ? 420 : 850, tel ? 470 : 230, k.dix, C(0, 0, 40, U('cire'), ct(3)) + T(0, 9, '+10 %', { s: 24 }), 'stamp'))
        + acte(k.defaut - 0.3, k.preuve - 0.3,
          route(`M${fx} ${H + 20}V${fy}`) + route(`M${fx} ${fy}Q${fx} ${fy - 90} ${dr} ${fy - 100}H${W + 60}`) + route(`M${fx} ${fy}Q${fx} ${fy - 90} ${gch} ${fy - 100}H-60`)
          + titre(W, tel, k.defaut, tel ? 'Par défaut : États-Unis' : 'Réglé par défaut sur États-Unis', { z: k.liste - 0.2 })
          + IN(W / 2, tel ? 170 : 150, k.fini, T(0, 0, 'Fini ?  Non.', { s: 34, f: ROSE }), 'stamp', { z: k.panneau })
          + IN(tel ? 350 : 620, tel ? 466 : 390, k.panneau, panneau, 'drop', { z: k.mur - 0.3 })
          + IN(tel ? 384 : 780, tel ? 254 : 184, k.panneau + 0.3, carte('us', 24), 'pop')
          + IN(tel ? 96 : 180, tel ? 208 : 184, k.voiture, carte('ailleurs', 22, { c: ROUGE }), 'pop')
          + `<g data-id="auto" opacity="0">${auto}</g>`
          + IN(tel ? 110 : 270, tel ? 600 : 470, k.voiture + 1.4, plaq(tel ? 'Le défaut :|on peut passer outre' : 'Le défaut : on peut passer outre', 20, ROSE), 'pop', { z: k.liste - 0.2 })
          + titre(W, tel, k.liste, 'La liste des lieux permis', { c: TURQ })
          + IN(gch + (tel ? 44 : 60), fy - (tel ? 62 : 50), k.mur, mur, 'leve', { d: 0.4 })
          + IN(gch + (tel ? 60 : 60), tel ? 570 : 440, k.erreur, empreinte('ERREUR 400', ROUGE, 30), 'stamp')
          + IN(tel ? 360 : 700, tel ? 600 : 440, k.liste + 0.5, carte('permis : ["us"]', 22), 'pop'))
        + acte(k.preuve - 0.3, null,
          titre(W, tel, k.preuve, 'La preuve arrive toute seule')
          + IN(tel ? 240 : 480, tel ? 340 : 280, k.chaque - 0.4, K(0, 0, tel ? 1.3 : 1.35, recu), 'rise')
          + IN(tel ? 240 : 480, tel ? 384 : 326, k.chaque + 0.6, empreinte('"us"', VERT, 34), 'stamp', { d: 0.4 })
          + IN(tel ? 240 : 800, tel ? 600 : 392, k.garde, K(0, 0, 1, carton()) + G(0, 28, plaq('Garde-la', 24, TURQ)), 'drop')
          + coche(tel ? 400 : 160, tel ? 530 : 300, k.garde + 0.5, 34)),
      tick(t, $) {
        const a = $('auto'); if (!a) return;
        let x = fx, y = H + 60, sx = 1;
        const avance = pr(t, k.panneau - 0.5, 1.4, E.out), gauche = pr(t, k.voiture + 0.3, 1.6, E.io);
        y = lerp(H + 60, fy + 40, avance);
        if (gauche > 0) { const u = gauche, v = 1 - u; x = v * v * fx + 2 * v * u * fx + u * u * (gch - 40); y = v * v * (fy + 40) + 2 * v * u * (fy - 100) + u * u * (fy - 88); sx = u > 0.25 ? -1 : 1; }
        const mur_ = pr(t, k.mur - 0.4, 0.3), retour = pr(t, k.erreur - 1, 0.9, E.in);
        if (mur_ > 0) { x = lerp(fx, gch + (tel ? 100 : 150), retour); y = lerp(fy + 40, fy - 90, retour); sx = -1; }
        const choc = t > k.erreur - 0.1 ? Math.sin((t - k.erreur) * 30) * 5 * cl(1 - (t - k.erreur)) : 0;
        a.setAttribute('transform', `translate(${n(x + choc)} ${n(y)}) scale(${sx} 1)`); a.style.opacity = t > k.panneau - 0.5 ? 1 : 0;
      },
    };
  };

  /* 6. Pas de case Europe au tiroir : on change de banque ; le guichet mondial envoie le dépôt au bout du monde. */
  plans['Et en Europe ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const banque = (nom) => EL(0, 4, 110, 10, '#04100c', 'opacity=".5"') + F('M-108-120L0-172 108-120z', U('page'), K3) + [-76, -26, 26, 76].map((x) => R(x - 11, -116, 22, 100, U('page'), K3)).join('') + R(-110, -16, 220, 18, U('tube'), K3) + R(-96, -122, 192, 12, U('tube'), K3) + C(0, -140, 13, '#2a5ab8', ct(2)) + many(6, (i) => C(Math.cos(i * 1.05) * 8, -140 + Math.sin(i * 1.05) * 8, 1.8, OR)) + G(0, 34, carte(nom, 20));
    const cases = [['global', 0], ['us', 1], ['europe', 2]];
    const a1 = tel ? [124, 340] : [260, 340], a2 = tel ? [356, 340] : [700, 340];
    return {
      html: piece(W, H, sol, { g: 29 })
        + acte(0, k.banque - 0.3,
          titre(W, tel, k.europe - 0.5, 'Et l’Europe ?', { s: 32 })
          + IN(W / 2, tel ? 330 : 280, k.case - 1.2, R(tel ? -220 : -300, -110, tel ? 440 : 600, 190, U('bois'), `rx="14" ${K3}`) + T(0, -76, 'inference_geo, fin 2026', { s: 24, f: CREME }) + cases.map(([t, i]) => G((i - 1) * (tel ? 140 : 190), 10, R(tel ? -62 : -80, -50, tel ? 124 : 160, 100, i < 2 ? '#241410' : 'none', `rx="8" stroke="${i < 2 ? OR : ROSE}" stroke-width="4"${i < 2 ? '' : ' stroke-dasharray="10 8"'}`) + (i < 2 ? G(0, 0, carte(t, 24)) : T(0, 12, '?', { s: 44, f: ROSE }))).replace('<g', i < 2 ? '<g' : '<g data-id="vide"')).join(''), 'rise')
          + IN(tel ? 380 : 670, tel ? 420 : 376, k.case, empreinte('PAS DE CASE', ROUGE, 24), 'stamp')
          + IN(W / 2, tel ? 516 : 470, k.bouton, plaq('Inutile de chercher le bouton', 22), 'pop'))
        + acte(k.banque - 0.3, k.contrat - 0.3,
          titre(W, tel, k.banque, 'Change de banque', { s: 30 })
          + IN(a1[0], a1[1], k.bedrock, K(0, 0, tel ? 1 : 1.15, banque('Amazon Bedrock')), 'drop')
          + IN(a2[0], a2[1], k.google, K(0, 0, tel ? 1 : 1.15, banque('Google Cloud')) + G(0, tel ? 78 : 90, plaq('géré par Google', 19, TURQ)), 'drop')
          + IN(W / 2, tel ? 520 : 480, k.agence, carte('Une agence européenne', 25), 'stamp')
          + IN(W / 2, tel ? 590 : 178, k.modele, plaq('… si ton modèle y est proposé', 21, ROSE), 'pop'))
        + acte(k.contrat - 0.3, k.prix - 0.3,
          titre(W, tel, k.contrat, 'Lis bien le contrat')
          + IN(tel ? 240 : 760, tel ? 230 : 250, k.guichet - 0.4, globe(tel ? 72 : 100, { pied: false }), 'pop')
          + IN(tel ? 240 : 480, tel ? 372 : 312, k.guichet, R(-108, -10, 216, 104, U('bois'), `rx="8" ${K3}`) + R(-118, -22, 236, 18, U('tube'), `rx="4" ${K3}`) + R(-80, -100, 160, 78, '#dffaff', `rx="8" fill-opacity=".14" stroke="${OR}" stroke-width="5"`) + T(0, -54, 'mondial', { s: 24 }) + G(0, 40, carte('Guichet', 22)), 'rise')
          + IN(tel ? 78 : 200, tel ? 440 : 376, k.paris, perso('client', tel ? 140 : 180) + G(0, 24, carte('à Paris', 20)), 'rise')
          + `<g data-id="depot" opacity="0">${feuille(52, 66, { lignes: 3 })}</g>`
          + IN(tel ? 240 : 760, tel ? 230 : 250, k.monde + 0.9, K(20, -10, 0.4, coffret(false)) + C(20, -62, 9, ROUGE, ct(2)), 'drop')
          + IN(W / 2, tel ? 540 : 476, k.monde + 1.2, plaq(tel ? 'Le coffre est à l’autre|bout du monde' : 'Le coffre est à l’autre bout du monde', 21, ROSE), 'pop', { z: k.interdis })
          + coup(tel ? 240 : 480, tel ? 380 : 320, k.interdis, 'INTERDIT', ROUGE, 40)
          + IN(W / 2, tel ? 540 : 476, k.interdis + 0.3, carte('dans tes règles', 22), 'pop'))
        + acte(k.prix - 0.3, null,
          titre(W, tel, k.prix, 'Accepte le prix')
          + IN(W / 2, tel ? 370 : 270, k.prix, R(tel ? -200 : -300, -130, tel ? 400 : 600, 260, U('bois'), `rx="14" ${K3}`) + many(tel ? 9 : 12, (i) => { const c = tel ? 3 : 4, x = (i % c - (c - 1) / 2) * (tel ? 124 : 138), y = (Math.floor(i / c) - 1) * 80, vide = i % 3 === 1; return G(x, y, R(-52, -32, 104, 64, vide ? '#1a0a08' : U('page'), `rx="8" ${K3}`) + (vide ? L('M-20-12l40 24M20-12l-40 24', ROSE, 4) : ok(16))); }), 'rise')
          + IN(W / 2, tel ? 580 : 460, k.prix + 0.8, plaq('Tout n’est pas disponible partout', 22), 'pop')),
      tick(t, $) {
        const v = $('vide'); if (v) v.style.opacity = t < k.case ? 1 : 0.5 + 0.5 * Math.cos((t - k.case) * 7);
        const d = $('depot'); if (d) { const p = pr(t, k.paris + 0.5, 0.8, E.io), q = pr(t, k.monde, 1.2, E.io), a = tel ? [110, 380] : [250, 300], b = tel ? [240, 340] : [480, 270], c = tel ? [260, 220] : [780, 235];
          d.setAttribute('transform', `translate(${n(lerp(lerp(a[0], b[0], p), c[0], q))} ${n(lerp(lerp(a[1], b[1], p), c[1], q) - Math.sin(q * Math.PI) * 60)}) rotate(${n(q * 360)}) scale(${n(1 - 0.5 * q)})`); d.style.opacity = t > k.paris + 0.4 && t < k.monde + 1.2 ? 1 : 0; }
      },
    };
  };

  /* 7. La question entre, la réponse sort, la feuille s'efface ; puis trois services, et le lot accepté mais pas couvert. */
  plans['Le coffre qu’on vide'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420, cx = W / 2, cy = tel ? 340 : 300;
    const bureau = R(-110, -96, 220, 154, U('bois'), `rx="14" ${K3}`) + R(-88, -74, 176, 80, '#081a17', `rx="8" stroke="${OR}" stroke-width="4"`) + T(0, -24, 'Anthropic', { s: 28, f: CREME }) + R(-60, 24, 120, 12, U('laiton'), ct(2));
    const col = tel ? [[84, 300], [240, 300], [396, 300]] : [[180, 300], [480, 300], [780, 300]];
    const svc = [[k.directe, 'Question|directe', VERT, k.couvert, F('M-40-34h80v52h-46l-20 18v-18h-14z', CREME, K3) + T(0, 4, '?', { s: 34, f: ENCRE })], [k.lot, 'Lot de|la nuit', ROUGE, k.jours, many(5, (i) => G(i * 5 - 10, 16 - i * 12, feuille(66, 26, { lignes: 1 })))], [k.fichier, 'Fichier|déposé', ROUGE, k.fichier + 0.9, K(0, 34, 0.7, carton())]];
    return {
      html: piece(W, H, sol, { g: 31 })
        + acte(0, k.reflexe - 0.3,
          IN(cx, cy, 0, bureau, 'pop')
          + titre(W, tel, k.duree - 0.3, 'Et la durée ?', { z: k.zdr })
          + `<g data-id="qn" opacity="0">${feuille(96, 70)}${T(0, 10, 'question', { s: 19, f: ENCRE })}</g><g data-id="rp" opacity="0">${feuille(96, 70)}${T(0, 10, 'réponse', { s: 19, f: VERT })}</g>`
          + IN(cx, tel ? 500 : 470, k.accord, plaq('Un accord : Anthropic ne garde rien', tel ? 20 : 23), 'pop', { z: k.efface })
          + IN(cx, tel ? 500 : 470, k.efface, carte('… et on efface', 25), 'stamp', { z: k.exceptions })
          + many(16, (i) => `<g data-id="m${i}" opacity="0">${R(-7, -5, 14, 10, CREME, ct(1.5))}</g>`)
          + IN(cx, tel ? 130 : 122, k.zdr, carte('Zero data retention', tel ? 32 : 40), 'stamp') + IN(cx, tel ? 184 : 176, k.zdr + 0.4, plaq('ZDR', 24, TURQ), 'pop')
          + IN(cx, tel ? 500 : 470, k.exceptions, plaq('Des exceptions : la loi, les abus', 22, ROSE), 'pop', { z: k.tout })
          + IN(cx, tel ? 500 : 470, k.tout, empreinte('PAS TOUT', ROUGE, 32), 'stamp'))
        + acte(k.reflexe - 0.3, k.piege - 0.3,
          titre(W, tel, k.reflexe, tel ? 'Faut-il garder quelque|chose pour marcher ?' : 'Faut-il garder quelque chose pour marcher ?', { s: tel ? 22 : 27 })
          + col.map(([x, y], i) => IN(x, y, k.reflexe + 0.4 + i * 0.5, R(tel ? -72 : -120, -86, tel ? 144 : 240, 190, '#0b211c', `rx="16" stroke="${OR}" stroke-width="4" stroke-dasharray="12 10" fill-opacity=".7"`) + AMB('pulse', 0.1, 1.6, T(0, 34, '?', { s: 90, f: OR }), i * 0.3), 'pop', { z: svc[i][0] })).join('')
          + svc.map(([a, nom, c, v, ico], i) => IN(col[i][0], col[i][1], a, R(tel ? -72 : -120, -86, tel ? 144 : 240, 190, '#0b211c', `rx="16" stroke="${c === VERT ? '#5fd0a0' : ROSE}" stroke-width="4"`) + ico + T(0, 62, nom, { s: tel ? 21 : 25 }), 'rise')
            + IN(col[i][0], tel ? 476 : 466, v, empreinte(i === 0 ? 'COUVERT' : i === 1 ? '29 JOURS' : 'IL RESTE', c, tel ? 20 : 30), 'stamp')).join('')
          + IN(col[1][0] + (tel ? 50 : 90), col[1][1] - 70, k.jours, K(0, 20, 0.6, sablier()), 'pop'))
        + acte(k.piege - 0.3, null,
          titre(W, tel, k.piege, 'Le piège', { s: 32, c: ROSE })
          + qui(tel ? 82 : 190, tel ? 560 : 468, tel ? 190 : 240, k.piege, 'albert', 'Albert')
          + IN(tel ? 330 : 520, tel ? 300 : 300, k.envoie, many(4, (i) => G(i * 7 - 10, 30 - i * 16, feuille(190, 60, { lignes: 2 }))) + G(0, 100, carte('Un lot', 24)), 'droite')
          + IN(tel ? 330 : 780, tel ? 490 : 230, k.marche, R(-130, -56, 260, 112, '#0b3a24', `rx="16" stroke="#5fd0a0" stroke-width="5"`) + G(-84, 0, ok(28)) + T(30, -4, 'aucune|erreur', { s: 28 }), 'pop')
          + IN(tel ? 330 : 780, tel ? 600 : 370, k.croit, plaq('« Je suis couvert »', 22), 'pop')
          + coup(tel ? 320 : 520, tel ? 300 : 300, k.pas, 'PAS COUVERT', ROUGE, tel ? 32 : 40)
          + IN(tel ? 290 : 640, tel ? 680 : 470, k.previent, plaq(tel ? 'Le système ne prévient pas' : 'Le système ne prévient pas toujours', 20, ROSE), 'pop')),
      tick(t, $) {
        const vole = (nom, a, x1, x2) => { const e = $(nom); if (!e) return; const p = pr(t, a, 0.9, E.io), efface = pr(t, k.efface, 0.5); e.setAttribute('transform', `translate(${n(lerp(x1, x2, p))} ${n(cy - 20 + Math.sin(p * Math.PI) * -60)}) scale(${n(1 - efface)})`); e.style.opacity = t > a ? 1 : 0; };
        vole('qn', k.entre, -80, cx - (tel ? 160 : 220)); vole('rp', k.sort, cx, cx + (tel ? 160 : 220));
        for (let i = 0; i < 16; i++) { const m = $('m' + i); if (!m) continue; const p = (t - k.efface - 0.1) / 1.4, c = i % 2 ? 1 : -1, a = i * 2.4; m.setAttribute('transform', `translate(${n(cx + c * (tel ? 160 : 220) + Math.cos(a) * 80 * p)} ${n(cy - 20 + Math.sin(a) * 50 * p + 90 * p * p)}) rotate(${n(p * 400 + i * 30)})`); m.style.opacity = p > 0 && p < 1 ? 1 - p : 0; }
      },
    };
  };

  /* 8. Anthropic efface, mais la photocopieuse a déjà distribué la feuille. */
  plans['Les photocopies'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 420;
    const src = tel ? [110, 200] : [140, 240];
    const dest = tel ? [[120, 356], [360, 356], [120, 520], [360, 520]] : [[400, 200], [630, 200], [400, 362], [630, 362]];
    const ICO = [F('M-40-30h48v36h-30l-12 12v-12h-6z', '#5a9ad8', K3) + L('M-30-18h28M-30-8h18', '#fff', 4) + F('M-2-14h44v36h-6v12l-12-12h-26z', CREME, K3) + L('M8 0h24M8 10h16', '#8a4a34', 4), R(-34, -40, 68, 80, U('cuir'), `rx="6" ${K3}`) + R(-24, -30, 48, 60, CREME, K3) + L('M-14-16h28M-14-2h28M-14 12h18', '#8a7048', 3), C(-6, -8, 26, '#dffaff', `fill-opacity=".25" stroke="${OR}" stroke-width="8"`) + L('M12 10l24 26', OR, 11), K(0, 38, 0.66, carton('#6a5a9a'))];
    const noms = [['Traducteur en ligne', k.agent, '90 jours'], ['Ton journal', k.journal, 'une copie'], ['Ta recherche', k.recherche, 'une autre'], ['La sauvegarde', k.sauvegarde, 'encore une']];
    const bw = tel ? 212 : 196;
    return {
      html: piece(W, H, sol, { g: 37, f: false })
        + IN(src[0], src[1], 0, R(-84, -76, 168, 150, '#0b211c', `rx="14" stroke="${OR}" stroke-width="4"`) + T(0, -44, 'Anthropic', { s: 24 }) + `<g data-fx="fade" data-a="0" data-z="${k.efface + 0.6}">${G(0, 16, feuille(66, 82, { lignes: 4 }))}</g>`, 'pop')
        + IN(src[0], src[1] + 22, k.efface + 0.7, empreinte('EFFACÉ', VERT, 28), 'stamp')
        + IN(tel ? 350 : 520, tel ? 200 : 270, k.rien - 0.3, T(0, 0, 'Plus rien ?', { s: 38, f: ROSE }), 'pop', { z: k.suis })
        + IN(tel ? 350 : 520, tel ? 200 : 270, k.suis, carte('Suis la feuille', 28), 'stamp', { z: k.agent - 0.3 })
        + qui(tel ? 340 : 830, tel ? 270 : 448, tel ? 130 : 180, k.agent - 0.4, 'robot', 'L’agent', { z: k.porte - 0.3 })
        + noms.map(([nom, a, sous], i) => IN(dest[i][0], dest[i][1], a, R(-bw / 2, -74, bw, 148, '#0b211c', `rx="14" stroke="${i ? '#b07c24' : ROSE}" stroke-width="4"`) + G(0, -20, ICO[i]) + T(0, 58, nom, { s: 20, max: bw - 12 }), 'pop')
          + IN(dest[i][0] + bw / 2 - 30, dest[i][1] - 56, a + 0.5, `<g transform="rotate(12)">${feuille(38, 50, { lignes: 3 })}</g>`, 'drop', { z: i === 0 ? k.sans + 0.4 : null })).join('')
        + IN(dest[0][0], dest[0][1] - 86, k.garde, empreinte('90 JOURS', ROUGE, 24), 'stamp', { z: k.porte - 0.3 })
        + DRAW(tel ? 'M10 274H470' : 'M272 100V440', OR, 10, k.porte, 0.8)
        + IN(tel ? 340 : 140, tel ? 232 : 392, k.porte + 0.4, plaq(tel ? 'L’accord s’arrête|à la porte' : 'L’accord s’arrête|à la porte|d’Anthropic', 20), 'pop')
        + noms.map((_, i) => IN(dest[i][0] - bw / 2 + 22, dest[i][1] - 52, k.liste + i * 0.35, C(0, 0, 18, CREME, ct(3)) + T(0, 7, String(i + 1), { s: 21, f: ENCRE }), 'stamp')).join('')
        + IN(tel ? 240 : 830, tel ? 620 : 200, k.liste, carte(tel ? 'La liste de tous ceux|qui l’ont touchée' : 'La liste de|tous ceux qui|l’ont touchée', 21), 'rise')
        + coup(dest[0][0], dest[0][1], k.retire, 'RETIRÉ', ROUGE, 30, { k: 0.4, z: k.sans - 0.2 })
        + IN(dest[0][0], dest[0][1] - 20, k.sans, feuille(84, 100) + T(0, -22, 'nom :', { s: 20, f: ENCRE }) + R(-30, -10, 60, 12, EN) + L('M-28 14h56M-28 28h40', '#8a7048', 4), 'stamp')
        + IN(tel ? 240 : 830, tel ? 690 : 360, k.celui, plaq(tel ? 'Garde trop ? Retire-le,|ou feuille sans nom' : 'Garde trop ?|Retire-le, ou|feuille sans nom', 20, TURQ), 'pop'),
    };
  };

  /* 9. Le nouveau modèle, les demandes qui rebondissent, trente jours contre zéro, trois portes. */
  plans['Trente jours obligatoires'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const machine = (c, lum) => EL(0, 4, 100, 10, '#04100c', 'opacity=".5"') + R(-92, -170, 184, 170, U('bois'), `rx="18" ${K3}`) + R(-70, -148, 140, 70, '#081a17', `rx="10" stroke="${OR}" stroke-width="4"`) + AMB('pulse', 0.12, 1.2, G(0, -113, C(0, 0, 22, c))) + many(3, (i) => C(-40 + i * 40, -44, 13, U('laiton'), ct(3))) + (lum ? L('M-60-190l-14-20M0-196v-24M60-190l14-20', OR, 6) : '');
    const porte = (ico, t, c) => R(-70, -96, 140, 190, U('bois'), `rx="70" ${K3}`) + R(-54, -74, 108, 158, '#0b211c', 'rx="54"') + ico + G(0, 118, carte(t, 20, { c }));
    const dx = tel ? [84, 240, 396] : [230, 480, 730];
    return {
      html: piece(W, H, sol, { g: 41 })
        + acte(0, k.fable - 0.3,
          titre(W, tel, k.puissant - 0.3, 'Un modèle plus puissant', { z: k.echouent })
          + qui(tel ? 80 : 160, tel ? 640 : 484, tel ? 180 : 230, k.matin - 0.5, 'albert', 'Albert')
          + IN(tel ? 340 : 700, tel ? 470 : 420, k.puissant, K(0, 0, tel ? 1 : 1.2, machine('#5fd0a0', true)), 'drop')
          + IN(tel ? 240 : 420, tel ? 200 : 230, k.essais, feuille(200, 120) + T(0, -14, 'Essais de qualité', { s: 20, f: ENCRE }) + T(0, 30, 'excellents', { s: 28, f: VERT }), 'rise', { z: k.echouent - 0.2 })
          + many(7, (i) => `<g data-id="e${i}" opacity="0">${feuille(62, 44)}${L('M-30-20L0 2 30-20', '#8a7048', 3)}</g>`)
          + IN(tel ? 240 : 430, tel ? 180 : 190, k.echouent + 0.3, empreinte(tel ? 'TOUTES LES|DEMANDES ÉCHOUENT' : 'TOUTES LES DEMANDES ÉCHOUENT', ROUGE, 28, tel ? 0 : -5), 'stamp'))
        + acte(k.fable - 0.3, k.choix - 0.3,
          titre(W, tel, k.fable, 'Certains modèles, comme Fable')
          + IN(tel ? 132 : 250, tel ? 300 : 260, k.fable + 0.4, feuille(tel ? 190 : 260, 230) + T(0, -76, 'Le modèle', { s: 24, f: ENCRE }) + G(0, 74, K(0, 0, 0.9, sablier())), 'rise')
          + IN(tel ? 132 : 250, tel ? 466 : 420, k.trente, empreinte('30 JOURS', ROUGE, tel ? 30 : 38), 'stamp')
          + IN(tel ? 350 : 710, tel ? 300 : 260, k.zero - 0.4, feuille(tel ? 190 : 260, 230) + T(0, -76, 'Le contrat', { s: 24, f: ENCRE }) + T(0, 30, '0', { s: 96, f: VERT }) + T(0, 78, 'promis', { s: 22, f: ENCRE }), 'rise')
          + IN(tel ? 240 : 480, tel ? 300 : 260, k.zero + 0.4, T(0, 20, '≠', { s: 72, f: OR }), 'stamp'))
        + acte(k.choix - 0.3, k.avant - 0.3,
          titre(W, tel, k.choix, 'Trois choix', { s: 30 })
          + IN(dx[0], tel ? 340 : 290, k.garder, porte(K(0, 30, 0.44, machine('#5fd0a0')), tel ? 'Un autre|modèle' : 'Un autre modèle', VERT), 'rise')
          + IN(dx[1], tel ? 340 : 290, k.accord, porte(K(0, 10, 0.9, sceau()), tel ? 'Un accord|Anthropic' : 'Un accord d’Anthropic', '#7a5ac8'), 'rise')
          + IN(dx[2], tel ? 340 : 290, k.espace, porte(K(0, 30, 0.6, carton()), tel ? 'Un espace|à part' : 'Un espace à part', '#b07c24'), 'rise')
          + IN(tel ? 340 : 730, tel ? 556 : 470, k.sans, plaq(tel ? 'sans les patients' : 'sans les données des patients', 20, ROSE), 'pop'))
        + acte(k.avant - 0.3, null,
          titre(W, tel, k.avant, 'Avant de changer de modèle')
          + IN(W / 2, tel ? 370 : 286, k.avant, feuille(tel ? 380 : 520, tel ? 280 : 270) + L(`M0 ${-100}V110`, '#8a7048', 3), 'rise')
          + IN(W / 2 - (tel ? 96 : 130), tel ? 360 : 276, k.duree, T(0, -50, 'Durée de garde', { s: tel ? 22 : 26, f: ENCRE }) + G(0, 80, sablier()) + coche(0, 100, k.duree + 0.6, 22), 'pop')
          + IN(W / 2 + (tel ? 96 : 130), tel ? 360 : 276, k.note - 0.4, T(0, -50, 'Sa note', { s: tel ? 22 : 26, f: ENCRE }) + T(0, 40, '★★★', { s: 40, f: '#c98a16' }), 'pop')
          + IN(W / 2, tel ? 570 : 470, k.note, plaq('Pas seulement sa note', 24), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 7; i++) { const e = $('e' + i); if (!e) continue; const a = k.echouent - 0.3 + i * 0.3, p = ((t - a) / 1.5), x0 = tel ? 100 : 220, x1 = tel ? 270 : 570, y = tel ? 400 : 320;
          const u = p < 0.55 ? p / 0.55 : 1 - (p - 0.55) / 0.45 * 0.6; e.setAttribute('transform', `translate(${n(lerp(x0, x1, cl(u)))} ${n(y + (i % 3) * 22 + (p > 0.55 ? (p - 0.55) ** 2 * 400 : 0))}) rotate(${n(p > 0.55 ? (p - 0.55) * 300 : 0)})`); e.style.opacity = p > 0 && p < 1 ? 1 : 0; }
      },
    };
  };

  /* 10. Le dossier médical : deux signatures ensemble, un interrupteur sans retour, une aile réservée. */
  plans['Le dossier médical'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const dossier = F('M-120-84v-14q0-8 8-8h80l18 22z', '#d9a84c', K3) + R(-120, -84, 240, 168, '#e8bc62', `rx="10" ${K3}`) + R(-36, -44, 72, 72, CREME, `rx="12" ${K3}`) + L('M0-30v44M-22-8h44', ROUGE, 16);
    const lit = R(-34, -6, 68, 20, CREME, `rx="6" ${ct(2.5)}`) + C(-20, -12, 10, '#f7c7a3', ct(2.5)) + R(-8, -14, 40, 12, '#5a9ad8', `rx="4" ${ct(2.5)}`) + L('M-34-22v48M34-2v28', U('laiton'), 5);
    const c1 = tel ? [130, 350] : [270, 290], c2 = tel ? [350, 350] : [690, 290];
    return {
      html: piece(W, H, sol, { g: 43 })
        + acte(0, k.deux - 0.3,
          titre(W, tel, k.dossiers, 'Des dossiers médicaux, aux États-Unis ?', { s: tel ? 21 : 27, z: k.hipaa })
          + IN(W / 2, tel ? 330 : 290, 0, K(0, 0, tel ? 1.2 : 1.35, dossier), 'rise')
          + IN(W / 2, tel ? 150 : 122, k.hipaa, carte('HIPAA', 54), 'stamp')
          + IN(W / 2, tel ? 520 : 470, k.loi, plaq(tel ? 'La loi américaine sur|les données de santé' : 'La loi américaine sur les données de santé', 22), 'pop'))
        + acte(k.deux - 0.3, k.fois - 0.3,
          titre(W, tel, k.deux, 'Deux choses, et les deux ensemble', { s: tel ? 22 : 27, z: k.garder - 0.2 })
          + many(2, (i) => IN(i ? c2[0] : c1[0], c1[1], k.deux + 0.3 + i * 0.3, R(tel ? -95 : -120, -125, tel ? 190 : 240, 250, 'none', `rx="16" stroke="${OR}" stroke-width="4" stroke-dasharray="14 10"`) + T(0, 30, String(i + 1), { s: 90, f: OR }), 'pop', { z: i ? k.mode - 0.5 : k.contrat }))
          + IN(c1[0], c1[1], k.contrat, feuille(tel ? 190 : 240, 250, { lignes: 7 }) + G(0, 62, sceau(0.9)) + G(0, -152, carte('BAA', 34)) + G(0, 166, plaq('Un contrat signé', 20)), 'drop')
          + IN(c2[0], c2[1], k.mode - 0.5, R(tel ? -95 : -120, -125, tel ? 190 : 240, 250, U('bois'), `rx="16" ${K3}`) + R(-44, -76, 88, 150, '#081a17', `rx="44" stroke="${OR}" stroke-width="5"`) + `<g data-id="bouton">${C(0, 0, 34, U('laiton'), ct(4))}</g>` + G(0, -152, carte('Mode santé', tel ? 24 : 30)) + G(0, 166, plaq(tel ? 'Organisation Claude' : 'Dans l’organisation Claude', 20)), 'drop')
          + IN(c2[0], c2[1] + 100, k.allume, T(0, 9, 'ALLUMÉ', { s: 24, f: '#7ee0a4' }), 'pop')
          + IN(W / 2, c1[1], k.allume, C(0, 0, 30, '#0b211c', `stroke="${OR}" stroke-width="4"`) + T(0, 15, '+', { s: 44, f: OR }), 'stamp')
          + IN(W / 2, tel ? 598 : 104, k.garder, plaq(tel ? 'Ne rien garder (ZDR)|ne remplace pas le BAA' : 'Ne rien garder (ZDR) ne remplace pas le BAA', 23, ROSE), 'stamp')
          + IN(W / 2, tel ? 670 : 502, k.differents, carte('Deux accords différents', 22), 'pop'))
        + acte(k.fois - 0.3, k.aile - 0.3,
          titre(W, tel, k.fois, 'Une fois allumé…', { s: 30 })
          + IN(W / 2, tel ? 340 : 290, k.fois, R(-100, -150, 200, 300, U('bois'), `rx="20" ${K3}`) + R(-36, -110, 72, 200, '#081a17', `rx="36" stroke="${OR}" stroke-width="5"`) + C(0, -74, 30, U('laiton'), ct(4)) + T(0, -67, 'ON', { s: 22, f: ENCRE }) + T(0, 128, 'santé', { s: 26, f: CREME }), 'rise')
          + IN(W / 2, tel ? 370 : 318, k.eteint, cadenas(1.9), 'drop')
          + IN(W / 2, tel ? 560 : 470, k.eteint + 0.4, plaq(tel ? 'Il ne s’éteint plus, pour|toute l’organisation' : 'Il ne s’éteint plus, pour toute l’organisation', 23, ROSE), 'stamp'))
        + acte(k.aile - 0.3, null,
          titre(W, tel, k.aile, 'Comme à l’hôpital : une aile réservée', { s: tel ? 21 : 27 })
          + IN(tel ? 240 : 270, tel ? 260 : 290, k.aile + 0.3, R(tel ? -210 : -200, tel ? -110 : -130, tel ? 420 : 400, tel ? 230 : 260, '#0b3a34', `rx="14" stroke="#5fd0a0" stroke-width="6"`) + T(0, tel ? -76 : -92, 'Mode santé', { s: 26 }) + many(6, (i) => `<g data-fx="fade" data-a="${(k.patients + i * 0.22).toFixed(2)}">${G((i % 3 - 1) * (tel ? 120 : 114), Math.floor(i / 3) * 74 - 20, lit)}</g>`) + G(0, tel ? 100 : 106, carte('Les patients', 20)), 'gauche')
          + IN(tel ? 240 : 700, tel ? 530 : 290, k.aile + 0.6, R(tel ? -210 : -200, tel ? -110 : -130, tel ? 420 : 400, tel ? 230 : 260, '#241a14', `rx="14" stroke="${OR}" stroke-width="6"`) + `<g data-fx="fade" data-a="${k.reste}">${[-120, 0, 120].map((x, i) => G(x * (tel ? 1 : 0.95), 30, K(0, 0, 0.75, carton(['#2f6b58', '#6a5a9a', '#8a4a34'][i])))).join('')}${G(0, tel ? 74 : 82, carte('Le reste', 20))}</g>`, 'droite')),
      tick(t, $) { $('bouton')?.setAttribute('transform', `translate(0 ${n(40 - 80 * pr(t, k.allume - 0.5, 0.5, E.back))})`); },
    };
  };

  /* 11. Le nom de code : l'étiquette se colle sur le nom, la liste reste chez toi ; puis le tamis qui en rate, et la fuite par le journal. */
  plans['La feuille sans nom'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const fx = tel ? 240 : 400, fy = tel ? 300 : 278;
    const maison = F('M-150-40L0-130 150-40z', U('brique'), K3) + R(-124, -42, 248, 162, '#3a2a1c', K3) + R(-96, -20, 74, 60, '#ffdf90', `rx="6" ${K3}`) + R(38, 10, 62, 110, U('bois'), `rx="6" ${K3}`);
    const nomsP = ['Paul Martin', 'Mme Durand', 'J. Petit', 'Léa R.', 'le voisin', 'Dr Roux'];
    return {
      html: piece(W, H, sol, { g: 47 })
        + acte(0, k.resumer - 0.3,
          titre(W, tel, k.bijou, tel ? 'Le bijou le mieux gardé…' : 'Le bijou le mieux gardé…', { s: 27 })
          + IN(W / 2, tel ? 340 : 320, 0, K(0, 0, tel ? 1.35 : 1.25, maison), 'rise')
          + IN(W / 2 - (tel ? 78 : 74), tel ? 370 : 346, k.bijou + 0.5, C(0, 0, 14, 'none', `stroke="${OR}" stroke-width="7"`) + F('M0-26l9 8-9 11-9-11z', '#bff4ff', ct(2)) + AMB('pulse', 0.3, 1, C(0, -6, 30, 'none', 'stroke="#fff6cc" stroke-width="3" opacity=".7"')), 'drop')
          + IN(W / 2, tel ? 560 : 486, k.chez, carte('… reste chez toi', 28), 'stamp'))
        + acte(k.resumer - 0.3, k.pii - 0.3,
          titre(W, tel, k.nom - 0.8, 'Faut-il le nom pour résumer ?', { s: tel ? 22 : 27, z: k.remplace - 0.2 })
          + titre(W, tel, k.remplace, 'Remplace-le avant l’envoi', { c: TURQ, z: k.pseudo - 0.2 })
          + IN(W / 2, tel ? 116 : 96, k.pseudo, carte('Pseudonymisation', tel ? 32 : 40), 'stamp')
          + IN(fx, fy, k.resumer, feuille(tel ? 330 : 300, 260) + T(0, -86, 'Réclamation', { s: 28, f: ENCRE, w: 900 }) + many(6, (i) => R(-110 + (i % 2) * 6, 4 + i * 18, 220 - (i * 31) % 70, 7, '#7c6a50', 'rx="3" opacity=".55"')) + `<g data-fx="fade" data-a="0" data-z="${k.sept - 0.5}">${T(0, -30, 'Paul Martin', { s: 32, f: ROUGE })}</g>`, 'rise')
          + IN(fx, fy - 40, k.sept - 0.4, carte('patient 7', 32, { c: VERT, f: VERT, l: 220 }), 'stamp')
          + IN(tel ? 420 : 196, tel ? 180 : 280, k.non, empreinte('NON', ROUGE, 38), 'stamp', { z: k.sept })
          + IN(tel ? 380 : 770, tel ? 540 : 340, k.sept + 0.2, perso('robot', tel ? 150 : 190) + G(0, -(tel ? 180 : 224), carte('patient 7', 22, { c: VERT })), 'droite')
          + IN(tel ? 132 : 140, tel ? 540 : 416, k.liste, K(0, 0, tel ? 1 : 1.1, coffret(true)) + G(0, -122, feuille(tel ? 170 : 184, 70) + T(0, -6, 'patient 7 =|Paul Martin', { s: 21, f: ENCRE })) + cadenas(0.8) + G(0, 46, plaq(tel ? 'La liste : chez toi' : 'La liste reste chez toi', 20)), 'rise'))
        + acte(k.pii - 0.3, k.sortie - 0.3,
          titre(W, tel, k.pii, 'PII : ce qui désigne une personne', { s: tel ? 22 : 30 })
          + IN(tel ? 240 : 240, tel ? 240 : 280, k.pii + 0.5, R(-170, -96, 340, 192, '#0b211c', `rx="16" stroke="#5fd0a0" stroke-width="4"`) + T(0, -60, 'Un simple calcul', { s: 24 }) + R(-130, -36, 260, 74, '#2a5ab8', `rx="12" ${K3}`) + T(0, 12, '4970 •••• •••• 1234', { s: 23, max: 240 }) + G(0, 66, ok(22)), 'rise')
          + IN(tel ? 240 : 700, tel ? 530 : 280, k.noms, R(tel ? -200 : -200, -140, 400, 268, '#0b211c', `rx="16" stroke="${ROSE}" stroke-width="4"`) + T(0, -104, 'Les noms : un modèle', { s: 24 }) + nomsP.map((x, i) => G((i % 2 ? 94 : -94), Math.floor(i / 2) * 58 - 56, carte(x, 20, { l: 164 }) + ((i === 2 || i === 4) ? `<g data-fx="fade" data-a="${k.rate + i * 0.1}">${R(-86, -24, 172, 48, 'none', `rx="10" stroke="${ROUGE}" stroke-width="6" stroke-dasharray="9 7"`)}${G(66, -20, ko(13))}</g>` : `<g data-fx="stamp" data-a="${(k.noms + 0.5 + i * 0.15).toFixed(2)}">${G(0, 0, G(68, -18, ok(13)))}</g>`))).join('') + `<g data-fx="fade" data-a="${k.rate}">${T(0, 110, 'il en rate', { s: 24, f: ROSE })}</g>`, 'rise')
          + IN(tel ? 240 : 240, tel ? 372 : 448, k.mesure, plaq(tel ? 'Mesure combien, par type' : 'Mesure combien, pour chaque type', 20), 'stamp'))
        + acte(k.sortie - 0.3, null,
          titre(W, tel, k.sortie, 'Et surveille la sortie', { s: 30, c: ROSE })
          + IN(tel ? 150 : 270, tel ? 270 : 280, k.sortie, feuille(240, 200, { lignes: 0 }) + T(0, -60, 'Réponse', { s: 28, f: ENCRE }) + L('M-90 40h180M-90 62h120', '#8a7048', 5) + T(0, 4, 'patient 7', { s: 28, f: VERT }).replace('<text', '<text data-id="vrai"'), 'rise')
          + IN(tel ? 330 : 690, tel ? 500 : 300, k.journal - 0.4, R(-130, -140, 260, 280, U('cuir'), `rx="14" ${K3}`) + R(-112, -122, 224, 244, U('page'), `rx="6" ${K3}`) + T(0, -82, 'Ton journal', { s: 26, f: ENCRE }) + many(6, (i) => R(-90, -56 + i * 26, 150 - (i * 23) % 60, 7, '#7c6a50', 'rx="3" opacity=".5"')), 'rise')
          + `<g data-id="fuite" opacity="0">${carte('Paul Martin', 24, { c: ROUGE, f: ROUGE })}</g>`
          + IN(tel ? 240 : 480, tel ? 670 : 476, k.reparti, empreinte('LE NOM EST REPARTI', ROUGE, 26), 'stamp')),
      tick(t, $) {
        const v = $('vrai'); if (v) { const on = t >= k.remets + 0.3; v.textContent = on ? 'Paul Martin' : 'patient 7'; v.setAttribute('fill', on ? ROUGE : VERT); }
        const f = $('fuite'); if (f) { const p = pr(t, k.journal, 1.1, E.io), a = tel ? [150, 274] : [270, 284], b = tel ? [330, 550] : [690, 360]; f.setAttribute('transform', `translate(${n(lerp(a[0], b[0], p))} ${n(lerp(a[1], b[1], p) - Math.sin(p * Math.PI) * 80)}) rotate(${n(p * -5)})`); f.style.opacity = t > k.journal ? 1 : 0; }
      },
    };
  };

  /* 12. L'auditeur, puis le registre : des lignes à l'encre, sans gomme, écrites par le programme, sans les dossiers. */
  plans['Le registre'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const w = tel ? 452 : 640, x0 = tel ? 14 : 270, y0 = tel ? 176 : 130, h = tel ? 300 : 290;
    const lignes = [[k.ligne, '10 h 02 : Léon demande', 'nº 4412'], [k.encre, 'dossier 12 : lu', 'nº 4412'], [k.ajoute, 'accord : Virginie', 'nº 4412']];
    const gomme = R(-40, -20, 80, 40, '#ff9ab8', `rx="8" ${K3}`) + R(-2, -20, 42, 40, '#5a9ad8', `rx="6" ${K3}`);
    return {
      html: piece(W, H, sol, { g: 53 })
        + acte(0, k.registre - 0.3,
          titre(W, tel, k.trace, 'La trace', { s: 32 })
          + IN(tel ? 240 : 480, tel ? 190 : 150, k.trace + 0.8, plaq('Un an plus tard', 22), 'pop', { z: k.demande })
          + qui(tel ? 240 : 480, tel ? 660 : 470, tel ? 250 : 280, k.auditeur - 0.3, 'expert', 'L’auditeur')
          + IN(tel ? 384 : 680, tel ? 260 : 250, k.metier, carte(tel ? 'Il ne te|croit pas' : 'Il ne te croit pas', 23), 'pop', { z: k.demande })
          + IN(tel ? 130 : 220, tel ? 250 : 230, k.demande, carte('Qui a demandé ?', tel ? 22 : 26), 'gauche')
          + IN(tel ? 340 : 750, tel ? 330 : 230, k.droit, carte('Avec quel droit ?', tel ? 22 : 26), 'droite')
          + IN(tel ? 150 : 750, tel ? 178 : 370, k.oui, carte('Qui a dit oui ?', tel ? 22 : 26), 'stamp'))
        + acte(k.registre - 0.3, k.programme - 0.3,
          R(x0 - 12, y0 - 12, w + 24, h + 24, U('cuir'), `rx="16" ${K3}`) + R(x0, y0, w, h, U('page'), `rx="8" ${K3}`) + R(x0, y0 + 58, w, 4, ROUGE, 'opacity=".7"') + T(x0 + w / 2, y0 + 40, 'Registre', { s: 30, f: ENCRE, w: 900 })
          + IN(W / 2 + (tel ? 0 : 110), tel ? 108 : 88, k.log, carte('Audit log', tel ? 36 : 40), 'stamp')
          + qui(tel ? 408 : 128, tel ? 682 : 458, tel ? 140 : 230, k.registre, 'expert', '')
          + lignes.map(([a, txt, num], i) => IN(x0 + w / 2, y0 + 100 + i * 60, a, T(-w / 2 + 20, 8, txt, { s: tel ? 22 : 28, f: ENCRE, a: 'start' }) + L(`M${-w / 2 + 14} 22H${w / 2 - 14}`, '#b59c6c', 2), 'gauche')
            + IN(x0 + w - (tel ? 62 : 80), y0 + 100 + i * 60, k.numero + i * 0.25, carte(num, tel ? 20 : 22, { c: '#c97a1c' }), 'stamp')).join('')
          + DRAW(`M${x0 + w - (tel ? 124 : 160)} ${y0 + 100}V${y0 + 220}`, '#c97a1c', 6, k.numero + 0.3, 0.8)
          + IN(tel ? 240 : 590, tel ? 540 : 470, k.ligne, plaq('Une ligne à chaque geste', 22), 'pop', { z: k.encre })
          + IN(tel ? 150 : 590, tel ? 560 : 470, k.encre, plaq(tel ? 'On ajoute,|on n’efface pas' : 'On ajoute, on n’efface pas', 23, ROSE), 'pop', { z: k.numero })
          + IN(tel ? 300 : 860, tel ? 630 : 472, k.encre + 0.4, gomme, 'pop', { z: k.numero }) + croix(tel ? 300 : 860, tel ? 630 : 472, k.ajoute, 30, { z: k.numero })
          + IN(tel ? 174 : 590, tel ? 560 : 470, k.numero, plaq(tel ? 'Un même numéro :|demande, geste, résultat' : 'Un même numéro : demande, geste, résultat', 21, TURQ), 'pop'))
        + acte(k.programme - 0.3, k.recopie - 0.3,
          titre(W, tel, k.programme, 'Qui écrit ?', { s: 32 })
          + IN(tel ? 130 : 250, tel ? 400 : 370, k.programme, R(-90, -150, 180, 120, '#081a17', `rx="14" stroke="${OR}" stroke-width="7"`) + T(0, -78, '{ }', { s: 48, f: TURQ }) + R(-110, -28, 220, 24, U('tube'), `rx="6" ${K3}`) + G(0, 46, carte('Ton programme', 22, { c: VERT })) + G(70, -160, ok(30)), 'rise')
          + IN(tel ? 350 : 710, tel ? 440 : 420, k.claude, perso('robot', tel ? 170 : 220) + G(0, 26, carte('Claude', 22, { c: ROUGE })), 'rise')
          + croix(tel ? 420 : 800, tel ? 270 : 200, k.claude + 0.4, 30)
          + IN(tel ? 350 : 710, tel ? 200 : 180, k.croit - 0.4, plaq(tel ? '« Je crois|avoir fait ça »' : '« Je crois avoir fait ça »', 22, ROSE), 'pop')
          + IN(tel ? 240 : 480, tel ? 580 : 490, k.programme + 0.8, plaq(tel ? 'Le programme note|ce qui s’est passé' : 'Le programme note ce qui s’est passé', 21), 'pop'))
        + acte(k.recopie - 0.3, null,
          titre(W, tel, k.recopie, 'Sans recopier les dossiers', { s: 27 })
          + IN(W / 2, tel ? 250 : 230, k.coffre - 0.5, feuille(tel ? 430 : 620, 120) + T(0, -10, 'coffre 12 ouvert', { s: tel ? 30 : 38, f: ENCRE }) + T(0, 34, 'à 10 h', { s: tel ? 28 : 34, f: VERT }), 'rise')
          + IN(W / 2, tel ? 480 : 420, k.coffre, K(0, 0, tel ? 1 : 1.15, coffret(false)) + G(0, -40, carte('12', 28)), 'drop')
          + IN(tel ? 390 : 730, tel ? 450 : 390, k.dedans, many(3, (i) => G(i * 10 - 10, i * 8 - 20, feuille(86, 106, { lignes: 4 }))) + G(0, 0, ko(34)), 'droite')
          + IN(W / 2, tel ? 580 : 490, k.dedans + 0.4, plaq('Pas ce qu’il y avait dedans', 22, ROSE), 'stamp')),
    };
  };

  /* 13. Le mur de casiers : l'outil laisse choisir le numéro ; on retire la case, le badge le donne. */
  plans['Le casier du voisin'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 440;
    const cols = 4, cw = tel ? 104 : 130, ch = tel ? 70 : 82, gx = tel ? 32 : 370, gy = tel ? 150 : 110;
    const noms = ['Mutuelle', 'Garage', 'Hôtel', 'École'];
    const casier = (i) => { const x = gx + (i % cols) * cw, y = gy + Math.floor(i / cols) * ch, c = i % cols; return G(x + cw / 2, y + ch / 2, R(-cw / 2 + 4, -ch / 2 + 4, cw - 8, ch - 8, ['#2f6b58', '#6a5a9a', '#8a4a34', '#2a5a80'][c], `rx="8" ${K3}`) + R(-24, -14, 48, 18, '#f1e2bd', `rx="3" ${ct(2)}`) + L('M-12 18h24', U('laiton'), 6)); };
    const salle_ = R(gx - 12, gy - 12, cols * cw + 24, 3 * ch + 24, U('bois'), `rx="12" ${K3}`) + many(12, casier) + noms.map((x, i) => T(gx + i * cw + cw / 2, gy + 3 * ch + 38, x, { s: tel ? 19 : 21, f: CREME })).join('');
    const cadre = (i, c) => R(gx + i * cw + 2, gy - 4, cw - 4, 3 * ch + 8, 'none', `rx="10" stroke="${c}" stroke-width="7"`);
    const ox = tel ? 180 : 180, oy = tel ? 500 : 470;
    return {
      html: piece(W, H, sol, { g: 59, f: false })
        + IN(0, 0, 0, salle_, 'fade')
        + titre(W, tel, k.seule, 'La mutuelle n’est pas seule', { y: tel ? 100 : 78, s: 23, z: k.tenant })
        + IN(0, 0, k.seule, cadre(0, TURQ), 'fade', { z: k.autres })
        + IN(0, 0, k.autres, cadre(1, OR) + cadre(2, OR) + cadre(3, OR), 'fade', { z: k.outil })
        + IN(W / 2 + (tel ? 0 : 160), tel ? 100 : 78, k.tenant, carte('Tenant : une entreprise cliente', tel ? 21 : 26), 'stamp', { z: k.visiteur })
        + qui(tel ? 66 : 110, tel ? 668 : 470, tel ? 140 : 190, k.outil - 0.4, 'albert', '', { z: k.chercher })
        + IN(tel ? 240 : 188, tel ? 482 : 160, k.chercher, R(tel ? -200 : -160, -50, tel ? 400 : 320, 100, '#081a17', `rx="12" stroke="${ROSE}" stroke-width="4"`) + T(0, -10, 'chercher(question,', { s: 24 }) + T(0, 26, 'client)', { s: 24, f: ROSE }), 'pop', { z: k.retire + 0.4 })
        + IN(tel ? 420 : 188, tel ? 672 : 360, k.visiteur, perso('robot', tel ? 120 : 150), 'rise', { z: k.retire - 0.2 })
        + IN(tel ? 130 : 188, tel ? 616 : 418, k.visiteur + 0.4, carte(tel ? 'client :|« Garage »' : 'client : « Garage »', 22, { c: ROUGE }), 'pop', { z: k.retire - 0.2 })
        + IN(W / 2 + (tel ? 0 : 160), tel ? 100 : 78, k.visiteur, plaq(tel ? 'Le visiteur annonce son|propre numéro de casier' : 'Le visiteur annonce lui-même son numéro', tel ? 19 : 23, ROSE), 'pop', { z: k.retire - 0.2 })
        + IN(tel ? 286 : 500, tel ? 606 : 450, k.erreur, plaq(tel ? 'Une phrase|piégée' : 'Une erreur, une|phrase piégée', 20, ROSE), 'stamp', { z: k.retire - 0.2 })
        + IN(0, 0, k.ouvre, cadre(1, ROUGE) + G(gx + cw * 1.5, gy + ch * 1.5, K(0, 0, 0.8, feuille(110, 130, { lignes: 6 }))), 'fade', { z: k.retire - 0.2 })
        + IN(tel ? 240 : 188, tel ? 482 : 160, k.retire + 0.3, R(tel ? -200 : -160, -42, tel ? 400 : 320, 84, '#081a17', `rx="12" stroke="#5fd0a0" stroke-width="4"`) + T(0, 9, 'chercher(question)', { s: 26, f: '#7ee0a4' }), 'stamp')
        + IN(W / 2 + (tel ? 0 : 160), tel ? 100 : 78, k.retire, plaq('Retire cette case', 24, TURQ), 'pop', { z: k.claude })
        + IN(tel ? 100 : 100, tel ? 636 : 360, k.badge, R(-64, -50, 128, 100, CREME, `rx="10" ${K3}`) + R(-14, -62, 28, 18, U('tube'), ct(2)) + C(-30, -8, 18, '#f7c7a3', ct(2.5)) + T(20, 0, 'badge', { s: 20, f: ENCRE }) + T(0, 36, 'Mutuelle', { s: 22, f: VERT }), 'drop')
        + coche(tel ? 166 : 168, tel ? 590 : 320, k.entree, 22)
        + IN(tel ? 340 : 234, tel ? 636 : 360, k.programme, R(-56, -46, 112, 76, '#081a17', `rx="10" stroke="${OR}" stroke-width="5"`) + T(0, 4, '{ }', { s: 34, f: TURQ }) + R(-66, 34, 132, 14, U('tube'), ct(2)), 'rise')
        + IN(0, 0, k.programme + 0.4, cadre(0, '#5fd0a0') + R(gx + cw + 2, gy - 4, 3 * cw - 4, 3 * ch + 8, '#06120f', 'rx="10" opacity=".65"') + G(gx + cw * 2.5, gy + ch * 1.5, cadenas(1.7)), 'fade')
        + IN(tel ? 240 : 170, tel ? 400 : 450, k.claude, plaq(tel ? 'Le numéro vient du badge' : 'Le numéro vient|du badge', 20), 'pop', { z: k.salle2 })
        + IN(tel ? 240 : 630, tel ? 450 : 500, k.salle2, carte('Claude ne choisit pas la salle', tel ? 22 : 24), 'stamp'),
    };
  };

  /* 14. La grande clé du coffre : qui la tient, ce qu'elle permet, ce qu'elle ne fait pas. */
  plans['Qui tient la clé ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420, cx = W / 2;
    return {
      html: piece(W, H, sol, { g: 61 })
        + acte(0, k.reflechis - 0.3,
          IN(tel ? 240 : 250, tel ? 420 : 400, 0, K(0, 0, tel ? 1.25 : 1.5, coffret(false)), 'rise')
          + IN(tel ? 240 : 250, tel ? 420 : 400, k.chiffre, cadenas(1.1), 'drop')
          + titre(W, tel, k.cle - 0.3, 'La clé du coffre', { s: 30, z: k.qui })
          + IN(tel ? 240 : 250, tel ? 494 : 466, k.chiffre, plaq('Chiffré, sans rien demander', 21), 'pop')
          + titre(W, tel, k.qui, 'Mais qui tient la clé ?', { s: 30, z: k.cmek - 0.2, c: ROSE })
          + IN(tel ? 240 : 660, tel ? 210 : 220, k.fournir - 0.5, AMB('sway', 6, 2.5, cle(tel ? 1.4 : 1.8)), 'droite')
          + IN(W / 2, tel ? 110 : 106, k.cmek, carte('CMEK', 44), 'stamp')
          + IN(tel ? 240 : 660, tel ? 280 : 300, k.cmek + 0.4, plaq(tel ? 'Le client apporte sa clé' : 'Le client apporte sa propre clé', 20, TURQ), 'pop')
          + IN(tel ? 120 : 580, tel ? 580 : 400, k.vois, R(-90, -56, 180, 112, U('page'), `rx="10" ${K3}`) + F('M-46-12q46-40 92 0q-46 40-92 0z', '#fff', K3) + C(0, -12, 13, '#2a8a90', ct(2)) + C(0, -12, 5, EN) + T(0, 40, 'Tu vois', { s: 24, f: ENCRE }), 'drop')
          + IN(tel ? 360 : 790, tel ? 580 : 400, k.couper - 0.3, R(-90, -56, 180, 112, U('page'), `rx="10" ${K3}`) + L('M-50-14h30M50-14h-30', '#c97a1c', 12) + L('M-14-36l28 44', ROUGE, 7) + T(0, 40, 'Tu coupes', { s: 24, f: ENCRE }), 'drop'))
        + acte(k.reflechis - 0.3, k.surtout - 0.3,
          titre(W, tel, k.reflechis, 'Réfléchis avant de la donner', { s: tel ? 23 : 27, c: ROSE })
          + IN(tel ? 240 : 280, tel ? 260 : 270, k.reflechis, R(-80, -80, 160, 160, U('laiton'), `rx="24" ${K3}`) + C(0, -10, 22, EN) + L('M0 0v38', EN, 15) + AMB('pulse', 0.03, 1, cle(1.2)), 'pop')
          + IN(tel ? 240 : 280, tel ? 396 : 420, k.retirer, empreinte('ON NE LA RETIRE PLUS', ROUGE, tel ? 24 : 24), 'stamp')
          + IN(tel ? 240 : 700, tel ? 560 : 330, k.detruis - 0.4, `<g data-id="contenu">${many(3, (i) => G(i * 14 - 14, i * 10 - 30, feuille(110, 130, { lignes: 6 })))}</g>` + many(14, (i) => `<g data-id="p${i}" opacity="0">${R(-9, -7, 18, 14, CREME, ct(1.5))}</g>`), 'rise')
          + IN(tel ? 240 : 700, tel ? 670 : 470, k.perdu, plaq('Clé détruite : contenu perdu', 22, ROSE), 'stamp'))
        + acte(k.surtout - 0.3, null,
          titre(W, tel, k.surtout, 'Elle ne répond pas au reste', { s: 27 })
          + IN(cx, tel ? 240 : 250, k.surtout, cle(tel ? 1.3 : 1.6), 'pop')
          + IN(tel ? 130 : 240, tel ? 380 : 270, k.ou - 0.4, globe(tel ? 64 : 80) + G(0, -10, T(0, 24, '?', { s: 66, f: CREME })), 'rise')
          + IN(tel ? 350 : 720, tel ? 476 : 390, k.vidz - 0.6, K(0, 0, tel ? 1.3 : 1.7, sablier()), 'rise')
          + IN(tel ? 130 : 240, tel ? 540 : 460, k.ou, carte(tel ? 'Pas où est|le coffre' : 'Pas où est le coffre', 22, { c: ROUGE }), 'stamp')
          + IN(tel ? 350 : 720, tel ? 540 : 460, k.vidz, carte(tel ? 'Et elle ne le|vide pas' : 'Et elle ne le vide pas', 22, { c: ROUGE }), 'stamp')),
      tick(t, $) {
        const c = $('contenu'), p = pr(t, k.detruis + 0.3, 1.2, E.in); if (c) c.style.opacity = 1 - p;
        for (let i = 0; i < 14; i++) { const e = $('p' + i); if (!e) continue; const a = i * 2.4; e.setAttribute('transform', `translate(${n(Math.cos(a) * 110 * p)} ${n(Math.sin(a) * 60 * p + 90 * p * p)}) rotate(${n(p * 500 + i * 40)})`); e.style.opacity = p > 0 && p < 1 ? 1 - p * 0.7 : 0; }
      },
    };
  };

  /* 15. À toi : le dossier de l'éditeur, trois formulaires, un seul tampon vert. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 620 : 440;
    const w = tel ? 444 : 720, ry = (i) => (tel ? 300 + i * 112 : 230 + i * 88);
    const court = [tel ? 'Sa propre clé|de chiffrement' : 'Sa propre clé de chiffrement', tel ? 'Claude masque|les noms' : 'Claude masque les noms', tel ? 'Organisation à part,|contrat, envoi direct' : 'Organisation à part, contrat, envoi direct'];
    return {
      html: piece(W, H, sol, { g: 67 })
        + acte(0, k.un - 0.4,
          titre(W, tel, k.toi - 0.2, 'À toi, maintenant', { s: 32 })
          + IN(tel ? 130 : 330, 300, k.editeur - 0.3, feuille(tel ? 200 : 240, 200, { lignes: 8 }) + L('M60-70v36M42-52h36', ROUGE, 12) + G(0, 130, carte(tel ? 'Éditeur|américain' : 'Un éditeur américain', 21)), 'rise')
          + IN(tel ? 360 : 580, 290, k.depose, C(0, -50, 32, '#fff3dc') + C(14, -58, 28, '#122a24') + K(0, 70, 0.8, carton('#6a5a9a')) + G(0, 106, plaq('dépôt le soir', 20)), 'drop')
          + IN(tel ? 360 : 810, tel ? 500 : 300, k.lot, many(5, (i) => G(i * 5 - 10, 30 - i * 15, feuille(120, 34, { lignes: 1 }))) + G(0, 92, plaq('gros lot la nuit', 20)), 'droite')
          + qui(tel ? 90 : 120, tel ? 690 : 500, tel ? 150 : 210, k.auditeur, 'expert', '')
          + IN(tel ? 310 : 530, tel ? 640 : 458, k.zdr - 0.8, plaq(tel ? '« Tout va bien, nous|sommes en zero|data retention »' : '« Tout va bien, nous sommes en zero data retention »', 21, ROSE), 'pop'))
        + acte(k.un - 0.4, k.cle - 0.3,
          titre(W, tel, k.un - 0.4, tel ? 'Dossiers de patients,|déposés la nuit : que faire ?' : 'Dossiers de patients, déposés la nuit : que faire ?', { y: tel ? 150 : 128, s: tel ? 23 : 27 })
          + items.map((it, i) => IN(W / 2, ry(i), it.a, feuille(w, tel ? 96 : 72) + C(-w / 2 + 40, 0, 24, U('laiton'), ct(3)) + T(-w / 2 + 40, 9, String(i + 1), { s: 26, f: ENCRE }) + T(20, court[i].includes('|') ? -6 : 9, court[i], { s: tel ? 23 : 26, f: ENCRE, max: w - 150 }), 'gauche')
            + (it.on != null ? coup(W / 2 + w / 2 - (tel ? 46 : 70), ry(i), it.on, tel ? 'OUI' : 'OUI', VERT, 28, { k: 0.45 }) : '') + (it.mal != null ? croix(W / 2 + w / 2 - 40, ry(i), it.mal, 24) : '')).join('')
          + `<g data-id="sablier" opacity="0">${G(tel ? 210 : 452, tel ? 666 : 520, K(0, 0, 0.75, sablier()))}<g data-id="sec">${G(tel ? 278 : 524, tel ? 636 : 486, T(0, 0, '5', { s: 44, f: OR }))}</g></g>`)
        + acte(k.cle - 0.3, k.mois - 0.3,
          IN(tel ? 240 : 270, tel ? 270 : 260, k.cle, cle(1.5) + G(0, 70, carte(tel ? 'Une clé ne remplace|pas un contrat' : 'Une clé ne remplace pas un contrat', 22, { c: ROUGE })), 'drop')
          + IN(tel ? 140 : 640, tel ? 500 : 290, k.tard - 1.2, feuille(190, 150, { lignes: 0 }) + T(0, -20, 'Paul Martin', { s: 24, f: ROUGE }) + L('M-70 10h140M-70 32h100', '#8a7048', 5), 'droite')
          + IN(tel ? 370 : 840, tel ? 530 : 370, k.tard - 1, perso('robot', tel ? 140 : 180), 'rise')
          + IN(W / 2, tel ? 620 : 460, k.tard, plaq(tel ? 'Masquer dans Claude : trop|tard, les noms sont partis' : 'Masquer dans Claude : trop tard, les noms sont déjà partis', 22, ROSE), 'stamp'))
        + acte(k.mois - 0.3, null,
          titre(W, tel, k.mois, 'Aucune erreur, depuis des mois')
          + IN(W / 2, tel ? 340 : 280, k.mois, feuille(tel ? 400 : 560, 240) + many(12, (i) => G((i % 4 - 1.5) * (tel ? 92 : 130), Math.floor(i / 4) * 70 - 68, `<g data-fx="stamp" data-a="${(k.mois + i * 0.12).toFixed(2)}">${ok(22)}</g>`)), 'rise')
          + coup(W / 2, tel ? 340 : 280, k.cachait, 'PAS COUVERT', ROUGE, tel ? 40 : 52)
          + IN(W / 2, tel ? 560 : 466, k.cachait + 0.5, plaq('C’est ce qui cachait le problème', 22), 'pop')),
      tick(t, $) {
        const s = $('sablier'); if (!s) return; const de = k.rep - 5; s.style.opacity = t > de && t < k.rep ? 1 : 0;
        const c = $('sec'); if (c) { const x = c.querySelector('text'); if (x) x.textContent = String(Math.max(1, Math.ceil(k.rep - t))); }
      },
    };
  };

  /* 16. L'auditeur revient : trois questions, trois pièces posées, le dossier se referme. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420;
    const px = tel ? [90, 240, 390] : [290, 480, 670], py = tel ? 420 : 370;
    const reg = R(-52, -66, 104, 132, U('cuir'), `rx="10" ${K3}`) + R(-40, -54, 80, 108, U('page'), K3) + T(0, -22, 'nº 4412', { s: 20, f: ENCRE }) + L('M-26 0h52M-26 18h52M-26 36h30', '#8a7048', 4);
    return {
      html: piece(W, H, sol, { g: 71 })
        + acte(0, k.regle - 0.3,
          titre(W, tel, k.arrive, 'Au Raclette Palace', { s: 26, z: k.ou - 0.3 })
          + qui(tel ? 390 : 830, tel ? 660 : 480, tel ? 200 : 240, k.arrive, 'expert', 'L’auditeur')
          + qui(tel ? 90 : 130, tel ? 660 : 480, tel ? 200 : 240, k.arrive + 0.6, 'albert', 'Albert')
          + dit(tel ? 374 : 794, tel ? 440 : 236, k.ou - 0.8, tel ? 'Vos données,|elles sont où ?' : 'Vos données, elles sont où ?', OR, 'd', 22, k.ligne)
          + IN(px[0], py, k.ligne, feuille(tel ? 134 : 170, 140) + T(0, -34, 'Où ?', { s: 24, f: ENCRE }) + T(0, 4, 'inference_geo', { s: 20, f: VERT, max: tel ? 124 : 160 }) + T(0, 36, '"us"', { s: 26, f: VERT }), 'drop')
          + dit(tel ? 374 : 794, tel ? 440 : 236, k.temps - 0.5, tel ? 'Gardées combien|de temps ?' : 'Vous les gardez combien de temps ?', OR, 'd', 22, k.accord)
          + IN(px[1], py, k.accord, feuille(tel ? 134 : 170, 140, { lignes: 5 }) + G(0, 38, sceau(0.6)) + G(0, -92, carte('L’accord', 20)), 'drop') + IN(px[1], py + (tel ? 108 : 104), k.accord + 0.8, carte(tel ? '+ les copies' : '+ la liste des copies', 20), 'pop')
          + dit(tel ? 374 : 794, tel ? 440 : 236, k.signe - 0.3, tel ? 'Et ça, qui|l’a signé ?' : 'Et ça, qui l’a signé ?', OR, 'd', 22, k.registre)
          + IN(px[2], py, k.registre, reg + G(0, -92, carte('Le registre', 20)), 'drop')
          + coup(tel ? 240 : 480, tel ? 240 : 220, k.referme, 'DOSSIER FERMÉ', VERT, tel ? 32 : 38, { k: 0.65 })
          + IN(tel ? 240 : 480, tel ? 150 : 120, k.referme + 0.5, plaq('au bout d’une heure', 21), 'pop'))
        + acte(k.regle - 0.3, null,
          titre(W, tel, k.regle, 'Pour chaque promesse', { y: tel ? 110 : 92, s: 30 })
          + [[k.regle + 0.5, 'La promesse', feuille(64, 82, { lignes: 4 })], [k.reglage, 'Le réglage', AMB('spin', 18, 1, many(8, (i) => `<rect x="-8" y="-46" width="16" height="22" rx="4" fill="${OR}" transform="rotate(${i * 45})"/>`) + C(0, 0, 30, U('laiton'), K3)) + C(0, 0, 10, EN)], [k.preuve, 'La preuve', ok(38)]].map(([a, nom, ico], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 200 + i * 112 : 240; return IN(x, y, a, R(tel ? -170 : -110, tel ? -50 : -90, tel ? 340 : 220, tel ? 100 : 180, '#0b211c', `rx="18" stroke="${OR}" stroke-width="4"`) + G(tel ? -110 : 0, tel ? 0 : -22, ico) + T(tel ? 42 : 0, tel ? 9 : 64, nom, { s: 27 }), 'rise'); }).join('')
          + IN(W / 2, tel ? 560 : 410, k.copies, plaq('Et suis toutes les copies', 25, TURQ), 'stamp')
          + many(5, (i) => IN(W / 2 + (i - 2) * (tel ? 84 : 120), tel ? 630 : 474, k.copies + 0.3 + i * 0.25, `<g transform="rotate(${(i - 2) * 5})">${feuille(54, 60, { lignes: 3 })}</g>`, 'drop'))
          + IN(W / 2, tel ? 692 : 520, k.seulement, carte('Pas seulement celle de Claude', 20), 'pop')),
    };
  };

  /* 17. Trois cartons d'archive, cliquables. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760, quand = [k.a, k.b, k.c];
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: piece(W, H, tel ? 640 : 480, { g: 73 }) + titre(W, tel, 0, 'Pour aller plus loin', { y: tel ? 120 : 98, s: 34 })
        + IN(W / 2, tel ? 690 : 516, k.fini, T(0, 0, 'Le cours est terminé', { s: 21, f: CREME }), 'fade', { z: quand[2] + 1 })
        + items.map((x, i) => { const deux = tel && x.titre.length > 26; return IN(W / 2, (tel ? 256 : 202) + i * (tel ? 140 : 104), quand[i], `<a href="#/m/${x.vers}">${feuille(w, tel ? 120 : 88)}${G(-w / 2 + 50, tel ? 26 : 24, K(0, 0, 0.52, carton(['#2f6b58', '#8a4a34', '#6a5a9a'][i])))}${T(20, tel ? -26 : -10, x.quoi, { s: 19, w: 600, f: '#6a4a5a', max: w - 170 })}${T(20, tel ? (deux ? 6 : 20) : 24, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, f: ENCRE, max: w - 170 })}${T(w / 2 - 28, 12, '›', { s: 44, f: VERT })}</a>`, 'gauche'); }).join(''),
    };
  };

  const dessus = ({ W }) => ({ html: `<rect x="0" y="0" width="${W}" height="66" fill="url(#co-haut)"/><g data-id="pass" opacity="0"></g>` });
  /* D'un plan à l'autre, on tourne la page du registre. */
  function passage({ p, W, H, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('x', -200); clip.setAttribute('width', W + 400); return; }
    const q = E.io(p), x = lerp(W + 40, -110, q);
    clip.setAttribute('x', n(x + 30)); clip.setAttribute('width', n(W + 400)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(W)) { g.dataset.f = String(W); g.innerHTML = `<rect x="-26" y="-10" width="26" height="${H + 20}" fill="#04100c" opacity=".35"/><rect x="0" y="-10" width="60" height="${H + 20}" fill="url(#co-page)" stroke="${EN}" stroke-width="3"/><rect x="60" y="-10" width="16" height="${H + 20}" fill="url(#co-tube)" stroke="${EN}" stroke-width="2"/>`; }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['conformite'] = { defs, plans, dessus, passage, dur: 0.8 };
})();
