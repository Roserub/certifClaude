/* « Agent SDK et Managed Agents », film « le théâtre des marionnettes » : la scène du décor de la leçon (velours, or, plancher,
   pantin de laiton, machines à boucle). L'agent est une marionnette ; celui qui tient la croix fait tourner la boucle.
   Les quatre logements sont des décors de théâtre que l'on monte sur la scène. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#sd-${id})`;
  const CR = '#fff1dd', INK = '#2a1030', OR = '#ffc94d', BX = '#9c1236', AZ = '#6fd8ff', VE = '#5cf0a8', RG = '#ff6f8f', VI = '#c9a6ff', MUT = '#e6c9dc', VEL = '#2a0a26';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="sd-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="sd-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('fond', ['#170a26', '#33103a', '#5a1a3c', '#2a0d1c']) + lg('or', ['#fff1b8', '#e0a32e', '#7c4c10'], 1, 1) + lg('azur', ['#d8fbff', '#45c6e6', '#135f8c'], 1, 1) + lg('bois', ['#b4653a', '#74341c', '#3a180c'], 1, 1) + lg('laiton', ['#8a571c', '#e9b649', '#fff0b8', '#b87a22'], 1, 0)
    + lg('acier', ['#d7dcf0', '#767ea6', '#2c3054'], 1, 1) + lg('velours', ['#33020f', '#8c1033', '#d8355a', '#7d0e30', '#2c010d'], 1, 0) + lg('plancher', ['#a65f36', '#4a2015']) + lg('nuage', ['#ffffff', '#c9eefa', '#7fb6d6']) + lg('toile', ['#6a2f55', '#3d1440'])
    + lg('ciel', ['#1c1a52', '#4a2a68']) + lg('papier', ['#fff6e2', '#f0ddb8']) + lg('chaud', ['#fff3c4', '#f8bd62', '#a85f30']) + lg('carton', ['#dca96c', '#a8743f'], 1, 0)
    + halo('h-or', '#ffe2a8', 0.5) + halo('h-az', AZ, 0.4) + halo('h-rg', RG, 0.55) + halo('h-ve', VE, 0.5);

  const MONO = 'style="font-family:ui-monospace,Menlo,Consolas,monospace"';
  const mono = (x, y, t, s, f, o = {}) => T(x, y, t, { ...o, s, f, p: MONO });
  const ombre = (rx, ry = 8) => EL(0, 2, rx, ry, '#0c0312', 'opacity=".5"');
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));

  /* ---------- Les pièces du théâtre ---------- */
  /* Une étiquette sur velours, liseré de couleur. */
  const chip = (txt, c, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 36, h = li.length * s * 1.2 + s * 0.75; return R(-l / 2, -h / 2, l, h, o.fond || VEL, `rx="${Math.min(h / 2, 16)}" stroke="${c}" stroke-width="3.5"`) + (o.mono ? mono(0, -h / 2 + s * 1.27, txt, s, o.f || '#fff', { max: l - 18 }) : T(0, -h / 2 + s * 1.27, txt, { s, f: o.f || '#fff', max: l - 18 })); };
  /* L'enseigne d'un terme : velours, cadre d'or, vis. */
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 66 + li.length * 26; return R(-l / 2 - 7, -h / 2 - 7, l + 14, h + 14, U('or'), `rx="18" ${ct(3)}`) + R(-l / 2, -h / 2, l, h, VEL, 'rx="12"') + mono(0, -h / 2 + 50, mot, 40, c, { max: l - 36, w: 900 }) + T(0, -h / 2 + 80, sous, { s: 20, w: 600, f: CR, max: l - 30 }) + [-1, 1].map((k) => C(k * (l / 2 - 13), -h / 2 + 13, 4, U('or'), ct(1.2))).join(''); };
  /* Une plaque de laiton numérotée. */
  const plaque = (nb, nom, l = 180) => R(-l / 2, -22, l, 44, U('or'), `rx="9" ${ct(3)}`) + C(-l / 2 + 24, 0, 15, VEL, ct(1.5)) + T(-l / 2 + 24, 7, nb, { s: 20, f: '#fff1b8' }) + T(14, 7, nom, { s: 22, f: INK, w: 900, max: l - 56 });
  /* Une feuille, centrée. */
  const feuille = (w, h) => R(-w / 2 + 7, -h / 2 + 9, w, h, '#0c0312', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('papier'), `rx="10" ${ct(3)}`);
  const lignesF = (w, y, q, c = '#c9a77c') => many(q, (i) => R(-w / 2, y + i * 17, w - (i % 2) * 26, 7, c, 'rx="3"'));
  /* Un décor peint, sur châssis : posé sur (0,0). */
  const chassis = (w, h, f) => L(`M${-w / 2 + 14} ${-h + 20}L${-w / 2 - 22} 0M${w / 2 - 14} ${-h + 20}L${w / 2 + 22} 0`, '#74341c', 7) + R(-w / 2, -h, w, h, f, `rx="6" stroke="#c89050" stroke-width="7"`) + R(-w / 2 - 12, -8, w + 24, 12, U('bois'), ct(3));
  const estrade = (w) => ombre(w * 0.55, 12) + R(-w / 2, -14, w, 16, U('bois'), `rx="5" ${ct(3)}`) + R(-w / 2, -14, w, 4, U('or'));
  /* La boucle : l'anneau fléché de la page, avec Claude, les outils et le registre. */
  const boucle = (r, m = 'or') => { const pt = (a) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r]; const nd = (a, s) => { const [x, y] = pt(a); return G(x, y, C(0, 0, r * 0.29, U(m), ct(3)) + C(0, 0, r * 0.21, VEL) + K(0, 0, r / 80, s)); };
    return C(0, 0, r, 'none', `stroke="${O}" stroke-width="${n(r * 0.24)}"`) + C(0, 0, r, 'none', `stroke="${U(m)}" stroke-width="${n(r * 0.15)}"`)
      + AMB('spin', 40, 1, [60, 180, 300].map((a) => { const [x, y] = pt(a); return `<g transform="translate(${n(x)} ${n(y)}) rotate(${a})">${F(`M${-r * 0.14} ${-r * 0.16}L${r * 0.17} 0 ${-r * 0.14} ${r * 0.16}z`, U(m), ct(2.5))}</g>`; }).join(''))
      + nd(0, many(4, (i) => L('M0-12V12', CR, 4, `transform="rotate(${i * 45})"`))) + nd(120, L('M-10-8l8 8-8 8M2 10h10', '#ffe49a', 4)) + nd(240, L('M-9-9h18v18h-18zM-5-3h10M-5 3h10', '#ffe49a', 3)); };
  /* Le nuage d'Anthropic, centré. */
  const nuage = (txt = 'Anthropic', s = 1) => K(0, 0, s, F('M-118 30a34 34 0 0 1 8-66a46 46 0 0 1 68-34a56 56 0 0 1 96 6a42 42 0 0 1 58 40a28 28 0 0 1-8 54z', U('nuage'), ct(4)) + T(0, 2, txt, { s: 30, f: '#0f4a70', w: 900 }));
  /* La marionnette, les pieds en (0,0), haute de 220 ; « fils » : la croix et ses fils au-dessus. */
  const pantin = (o = {}) => {
    const os = (x0, y0, x1, y1, e) => L(`M${x0} ${y0}L${x1} ${y1}`, O, e + 6) + L(`M${x0} ${y0}L${x1} ${y1}`, U('bois'), e) + C(x1, y1, e * 0.55, U('or'), ct(2));
    const haut = o.haut ?? 320, fil = (x, y, x1) => L(`M${x} ${y}L${x1} ${-haut}`, '#f6e7c4', 1.8, 'opacity=".85"');
    const fils = o.fils === false ? '' : AMB('sway', 0.7, 3, fil(-62, -76, -66) + fil(62, -76, 66) + fil(0, -216, 0) + fil(-24, -40, -30) + fil(24, -40, 30)
      + L(`M-80 ${-haut}H80M0 ${-haut - 18}V${-haut + 16}`, O, 16) + L(`M-80 ${-haut}H80M0 ${-haut - 18}V${-haut + 16}`, '#b4653a', 9));
    const corps = os(-18, -88, -24, -44, 16) + os(-24, -44, -24, -8, 13) + os(18, -88, 24, -44, 16) + os(24, -44, 24, -8, 13) + R(-42, -12, 32, 12, U('laiton'), `rx="5" ${ct(2.5)}`) + R(10, -12, 32, 12, U('laiton'), `rx="5" ${ct(2.5)}`)
      + F('M-34-156H34L26-94H-26Z', U('bois'), ct(3.5)) + R(-30, -96, 60, 14, U('laiton'), `rx="5" ${ct(2.5)}`) + C(0, -126, 18, U('laiton'), ct(2.5)) + C(0, -126, 11, '#27120a') + AMB('spin', 50, 1, L('M-9 0H9M0-9V9', '#ffd96b', 3))
      + G(0, -128, '') + os(-34, -148, -56, -118, 13) + os(-56, -118, -62, -76, 11) + os(34, -148, 56, -118, 13) + os(56, -118, 62, -76, 11)
      + R(-8, -170, 16, 16, U('laiton'), ct(2)) + R(-38, -216, 76, 50, U('bois'), `rx="22" ${ct(3.5)}`) + R(-28, -204, 56, 26, '#2a1408', `rx="12" stroke="#e9b649" stroke-width="3"`) + [-12, 12].map((x) => C(x, -191, 6, '#ffc23c') + C(x - 2, -193, 2, '#fff')).join('') + C(0, -222, 7, U('or'), ct(2));
    return ombre(56) + fils + corps;
  };
  const perso2 = (qui, h) => ombre(h * 0.24) + perso(qui, h);
  const bulle = (txt, cote, s = 21, c = OR) => FM.bulle(txt, c, cote, s);
  const temps = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const poser = ($, id, x, y, rot = 0, s = 1) => { const g = $(id); if (g) g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})`); return g; };
  const vue = (g, v) => { if (g) g.style.opacity = v; };
  /* Une croix rouge barrant un objet. */
  const barre = (w, h, e = 12) => L(`M${-w} ${-h}L${w} ${h}M${w} ${-h}L${-w} ${h}`, O, e + 6) + L(`M${-w} ${-h}L${w} ${h}M${w} ${-h}L${-w} ${h}`, RG, e);
  /* Un carton de déménagement, posé en (0,0). */
  const carton = (w, h, txt) => ombre(w * 0.55) + R(-w / 2, -h, w, h, U('carton'), `rx="5" ${ct(3)}`) + R(-9, -h, 18, h * 0.34, '#f0d09c', ct(1.5)) + (txt ? T(0, -h * 0.26, txt, { s: 19, f: INK, max: w - 10 }) : '');
  /* Une porte : le pied en (0,0), 130 × 230. « lampe » : la couleur du voyant. */
  const porte = (nom, id, o = {}) => ombre(90) + R(-74, -240, 148, 240, U('or'), `rx="8" ${ct(3)}`) + R(-62, -228, 124, 228, '#2a1018') + `<g data-id="${id}">${R(-62, -228, 124, 228, U('bois'), ct(3.5))}${R(-46, -208, 92, 72, 'none', 'rx="6" stroke="#3a180c" stroke-width="5"')}${R(-46, -116, 92, 90, 'none', 'rx="6" stroke="#3a180c" stroke-width="5"')}${C(42, -104, 8, U('or'), ct(2.5))}${R(-54, -198, 108, 48, U('laiton'), `rx="7" ${ct(2.5)}`)}${T(0, -163, nom, { s: 34, f: INK, w: 900, max: 100 })}</g>`;

  /* ================= La scène ================= */
  const SOL = (tel) => (tel ? 616 : 462);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(17), cw = tel ? 20 : 44;
    const toile = many(Math.ceil(W / 90) + 1, (i) => R(i * 90 - 20, 0, 40, sol, '#ffffff', 'opacity=".025"')) + many(36, () => C(h() * W, 60 + h() * (sol - 200), 1 + h() * 1.8, '#ffe2a8', `opacity="${(0.15 + h() * 0.35).toFixed(2)}"`));
    const faisceaux = [W * 0.22, W * 0.78].map((x, i) => AMB('sway', 1.4, 7, F(`M${W * (i ? 0.92 : 0.08) - 24} -10h48L${x + 130} ${sol + 20}H${x - 130}Z`, '#ffe2a8', 'opacity=".055"'), i * 0.5)).join('');
    const plancher = R(-10, sol, W + 20, H - sol + 10, U('plancher')) + R(-10, sol - 3, W + 20, 6, U('or')) + L(many(19, (i) => `M${i * (W / 16) - W * 0.06} ${sol + 5}L${W / 2 + (i * (W / 16) - W * 0.06 - W / 2) * 1.35} ${H + 10}`), '#3a180c', 2.5, 'opacity=".6"') + EL(W / 2, sol + 40, W * 0.42, 46, U('h-or'), 'opacity=".5"');
    const pli = (x, l) => F(`M${x} -10H${x + l}C${x + l + 8} ${H * 0.35} ${x + l - 8} ${H * 0.65} ${x + l + 3} ${H + 10}H${x - 4}C${x - 8} ${H * 0.65} ${x + 8} ${H * 0.35} ${x} -10Z`, U('velours'), 'stroke="#22010a" stroke-width="2"');
    const rideaux = pli(-10, cw * 0.65) + pli(cw * 0.5 - 8, cw * 0.62) + pli(W - cw * 0.65 + 10, cw * 0.65) + pli(W - cw * 1.12 + 10, cw * 0.62);
    return { html: R(-10, -10, W + 20, H + 20, U('fond')) + toile + faisceaux + plancher + rideaux };
  }

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Le nouveau service, l'auditeur et ses deux trouvailles. */
  plans['L’audit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const resto = (c) => R(-36, -66, 72, 66, U('toile'), `rx="4" ${ct(3)}`) + F('M-42-62L0-94 42-62Z', c, ct(3)) + R(-24, -46, 18, 18, U('chaud'), ct(2)) + R(6, -34, 18, 34, '#3a180c', ct(2));
    const couleurs = [BX, '#1f7a7a', '#a86a14', '#5a3a9a'];
    const rue = many(tel ? 5 : 8, (i) => IN(tel ? 64 + i * 88 : 100 + i * 108, sol - 4, k.restos - 0.4 + i * 0.12, resto(couleurs[i % 4]), 'leve'));
    const code = feuille(tel ? 200 : 260, 190) + mono(0, -60, 'code du resto', 20, '#6a3c2a') + lignesF(tel ? 150 : 200, -40, 2) + lignesF(tel ? 150 : 200, 40, 3) + temps(k.script - 0.2, null, R(-(tel ? 84 : 110), -6, tel ? 168 : 220, 36, '#3a0a1a', `rx="7" stroke="${RG}" stroke-width="3"`) + mono(0, 19, 'script caché', 20, '#ff9db0'));
    const dossier = F(`M-100-80h68l16 20h116v140h-200z`, U('or'), ct(3.5)) + [-40, 40].map((x, i) => G(x, 4, R(-34, -34, 68, 68, U('papier'), `rx="12" ${ct(2.5)} transform="rotate(${i ? 12 : -10})"`) + T(0, 10, i ? 'B' : 'A', { s: 34, f: i ? '#1f7a7a' : BX, w: 900 }))).join('') + T(0, 66, 'même dossier', { s: 20, f: '#4a2c06' });
    return {
      html: temps(0, k.auditeur - 0.3, rue + IN(cx, tel ? 352 : 302, k.agent, K(0, 0, tel ? 0.8 : 0.72, pantin({ haut: 330 })), 'haut') + IN(cx, tel ? 150 : 104, k.service, chip('Un nouveau service', OR, 26), 'pop', { z: k.restos - 0.3 })
          + IN(cx, tel ? 408 : 336, k.restos, chip(tel ? 'Il relit le code de|300 restaurants' : 'Il relit le code de 300 restaurants', AZ, 23), 'stamp'))
        + temps(k.auditeur - 0.3, k.albert - 0.4, IN(tel ? 80 : 150, sol, k.auditeur, perso2('expert', tel ? 150 : 200), 'gauche') + IN(tel ? 240 : 400, tel ? 130 : 106, k.auditeur, chip('Un auditeur passe', OR, 24), 'pop', { z: k.deux - 0.1 })
          + IN(tel ? 240 : 500, tel ? 130 : 106, k.deux, chip('Deux problèmes', RG, 28), 'stamp')
          + IN(tel ? 134 : 420, tel ? 290 : 290, k.script - 0.6, code, 'drop') + IN(tel ? 352 : 730, tel ? 290 : 290, k.dossier, dossier, 'drop')
          + IN(tel ? 134 : 420, tel ? 420 : 420, k.script + 0.4, chip('1. Script exécuté', RG, tel ? 20 : 23), 'stamp') + IN(tel ? 352 : 730, tel ? 420 : 420, k.meme, chip('2. Dossier mélangé', OR, tel ? 20 : 23), 'stamp'))
        + temps(k.albert - 0.4, null, IN(cx, tel ? 420 : 466, k.albert - 0.4, K(0, 0, tel ? 0.75 : 0.8, pantin({ haut: 420 })), 'rise') + IN(tel ? 86 : 190, sol, k.albert - 0.3, perso2('albert', tel ? 160 : 210), 'gauche') + IN(tel ? 396 : 790, sol, k.leon - 0.3, perso2('leon', tel ? 160 : 210), 'droite')
          + IN(tel ? 70 : 200, sol - (tel ? 168 : 218), k.albert + 0.1, bulle(tel ? 'Je l’avais limité|à la lecture.' : 'Je l’avais limité à la lecture.', 'g', 21, AZ), 'pop', { z: k.leon - 0.1 })
          + IN(tel ? 412 : 780, sol - (tel ? 168 : 218), k.leon + 0.1, bulle(tel ? 'Et qui le fait|tourner ?' : 'Et qui le fait tourner ?', 'd', 21, RG), 'pop')
          + IN(cx, tel ? 130 : 96, k.tourner, T(0, 20, '?', { s: 80, f: OR, w: 900 }), 'stamp')),
    };
  };

  /* 2. Quatre logements : quatre décors qu'on monte, et qui tient la croix. */
  plans['Quatre logements'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const noms = [['API', k.un], ['runner', k.deux], ['SDK', k.trois], ['Managed', k.quatre]];
    const repere = noms.map(([nom, a], i) => IN(tel ? 128 + (i % 2) * 224 : 138 + i * 228, tel ? 98 + Math.floor(i / 2) * 56 : 100, k.un - 0.4 + i * 0.1, `<g opacity=".45">${plaque(i + 1, nom, 196)}</g>` + temps(a - 0.1, i < 3 ? noms[i + 1][1] - 0.2 : null, plaque(i + 1, nom, 196) + R(-104, -27, 208, 54, 'none', 'rx="12" stroke="#fff" stroke-width="4"')), 'pop')).join('');
    const titre = (txt, c, a) => IN(cx, tel ? 226 : 172, a, chip(txt, c, tel ? 22 : 25), 'pop');
    const tient = (qui_, c, a, x, y) => IN(x, y, a, chip(qui_, c, 21), 'stamp');
    const mx = tel ? 240 : 590, hx = tel ? 268 : 590;
    const dec = (i, a, z, corps) => temps(a, z, corps);
    const briques = many(9, (i) => R(-70 + (i % 3) * 48 + (Math.floor(i / 3) % 2) * 12, -22 - Math.floor(i / 3) * 24, 44, 20, '#c9603a', `rx="3" ${ct(2.5)}`));
    const marteau = L('M0 0L34-46', '#b4653a', 10) + R(18, -66, 44, 24, U('acier'), `rx="5" ${ct(3)} transform="rotate(36 40 -54)"`);
    const fn = (t) => R(-52, -26, 104, 52, U('laiton'), `rx="10" ${ct(3)}`) + mono(0, 8, t, 24, INK);
    const meuble = R(-170, -182, 340, 182, '#6a2f55', ct(3.5)) + F('M-188-178L0-244 188-178Z', U('bois'), ct(3.5)) + R(-146, -70, 118, 40, '#1f7a7a', `rx="14" ${ct(3)}`) + R(-146, -96, 24, 66, '#1f7a7a', `rx="8" ${ct(3)}`) + R(30, -150, 120, 110, U('bois'), ct(3)) + ['Read', 'Edit', 'Bash'].map((t, i) => R(40, -142 + i * 34, 100, 28, U('papier'), `rx="5" ${ct(2)}`) + mono(90, -121 + i * 34, t, 20, INK)).join('') + R(-120, -170, 58, 50, U('chaud'), ct(3));
    const hotel = R(-150, -220, 300, 220, '#3a2466', ct(4)) + F('M-166-216L0-268 166-216Z', U('or'), ct(3.5)) + many(12, (i) => R(-128 + (i % 4) * 68, -200 + Math.floor(i / 4) * 44, 50, 30, U('chaud'), `rx="6" ${ct(2.5)}`)) + R(-40, -56, 80, 56, '#2a1018', `rx="10" ${ct(3)}`) + R(-70, -66, 140, 24, U('or'), ct(2.5)) + T(0, -46, 'HÔTEL', { s: 24, f: INK, w: 900 });
    return {
      html: temps(0, k.un - 0.4, IN(cx, sol, k.loger - 1, K(0, 0, tel ? 1 : 1.05, pantin({ haut: 292 })), 'haut') + IN(cx, tel ? 150 : 100, k.loger, chip(tel ? 'Un agent, il faut|bien le loger' : 'Un agent, il faut bien le loger', OR, 25), 'pop', { z: k.runtime - 0.3 })
          + IN(cx, tel ? 140 : 110, k.runtime, terme('Runtime', 'le programme qui fait tourner sa boucle', OR, tel ? 420 : 460), 'stamp')
          + IN(tel ? 100 : 200, tel ? 276 : 270, k.boucle - 0.3, boucle(tel ? 50 : 70) + G(0, tel ? 86 : 112, chip('La boucle', AZ, 20)), 'pop') + IN(tel ? 390 : 750, tel ? 270 : 220, k.outils, chip('Les outils', AZ, 24), 'stamp') + IN(tel ? 390 : 750, tel ? 340 : 300, k.histo, chip('L’historique', AZ, 24), 'stamp'))
        + repere
        + dec(0, k.un - 0.3, k.deux - 0.3, titre(tel ? 'Tu construis ta maison' : 'Tu construis ta maison : la boucle à la main', RG, k.un) + IN(mx - (tel ? 100 : 90), sol, k.un, K(0, 0, tel ? 1 : 1.3, briques), 'drop')
          + IN(mx + (tel ? 60 : 80), sol, k.un + 0.3, chassis(tel ? 130 : 170, 170, 'none') + R(-(tel ? 64 : 84), -84, tel ? 128 : 168, 82, '#c9603a', ct(3)), 'leve') + IN(mx - (tel ? 70 : 40), sol - 110, k.ecris - 0.5, AMB('sway', 22, 0.7, marteau), 'pop')
          + IN(tel ? 414 : 180, sol, k.un, perso2('albert', tel ? 150 : 210), 'gauche') + IN(tel ? 100 : 330, tel ? 340 : 282, k.ecris, boucle(tel ? 46 : 52), 'pop') + tient(tel ? 'Tu décides de tout' : 'Tu décides de tout', OR, k.ecris + 0.6, tel ? 356 : 790, tel ? 300 : 250) + tient('Tu fais tout', RG, k.tout, tel ? 356 : 790, tel ? 360 : 316))
        + dec(1, k.deux - 0.3, k.trois - 0.3, titre(tel ? 'La maison en kit' : 'La maison en kit', VI, k.deux) + IN(mx, sol, k.deux, carton(tel ? 210 : 260, 120, 'KIT'), 'drop')
          + IN(mx, tel ? 350 : 262, k.runner - 0.2, boucle(tel ? 58 : 64), 'pop') + IN(mx, sol + (tel ? 30 : 32), k.runner + 0.4, chip('tool runner : il fait tourner', VI, 20), 'rise')
          + IN(tel ? 90 : 230, tel ? 520 : 300, k.fonctions, fn('f( )'), 'gauche') + IN(tel ? 390 : 230, tel ? 520 : 370, k.fonctions + 0.3, fn('g( )'), tel ? 'droite' : 'gauche') + IN(tel ? 240 : 230, tel ? 690 : 440, k.fonctions + 0.2, chip('Tu apportes tes fonctions', OR, 20), 'pop'))
        + dec(2, k.trois - 0.3, k.quatre - 0.3, titre('Le meublé : l’Agent SDK', AZ, k.trois) + IN(mx, sol, k.sdk - 0.8, K(0, 0, tel ? 0.95 : 1.05, meuble), 'leve')
          + tient('Outils déjà là', VE, k.deja, tel ? 130 : 210, tel ? 300 : 250) + tient('Chez toi', OR, k.cheztoi, tel ? 350 : 210, tel ? 300 : 316) + tient('Le ménage aussi', RG, k.menage, tel ? 240 : 210, tel ? 664 : 382)
          + IN(tel ? 420 : 868, sol, k.menage - 0.2, AMB('sway', 8, 0.9, L('M0 0L-14-130', '#b4653a', 9) + F('M-24 2L-10-34 18-34 26 2Z', U('or'), ct(3))), 'droite'))
        + dec(3, k.quatre - 0.3, null, titre('L’hôtel : Managed Agents', OR, k.quatre) + IN(hx, sol, k.managed - 0.8, K(0, 0, tel ? 0.8 : 1, hotel), 'leve')
          + IN(tel ? 92 : 220, tel ? 310 : 262, k.anthropic - 0.4, nuage('Anthropic', tel ? 0.68 : 0.9), 'gauche')
          + temps(k.anthropic, null, L(tel ? 'M66 336V350M112 336V350' : 'M190 300V330M250 300V330', '#f6e7c4', 2)) + IN(tel ? 90 : 220, tel ? 390 : 384, k.anthropic, boucle(tel ? 38 : 48, 'azur'), 'pop')
          + IN(tel ? 376 : 830, tel ? 320 : 260, k.registre, F('M-46-52h84v104h-84q-12-2-12-14v-76q0-12 12-14z', BX, ct(3.5)) + R(-44, -40, 82, 30, U('laiton'), ct(2)) + T(-3, -19, 'registre', { s: 20, f: INK, max: 78 }), 'drop') + IN(tel ? 240 : 400, tel ? 668 : 506, k.anthropic + 0.3, chip('La boucle et le registre : chez eux', AZ, tel ? 19 : 21), 'rise')),
    };
  };

  /* 3. Le bail : allowedTools pré-approuve, tools restreint, settingSources laisse les réglages dehors. */
  plans['Le bail du meublé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const tiroirs = ['Read', 'Grep', 'Bash', 'Write'];
    const pos = (i) => (tel ? [130 + (i % 2) * 220, 336 + Math.floor(i / 2) * 140] : [148 + i * 222, 366]);
    const armoire = (t) => R(-82, -52, 164, 104, U('bois'), `rx="10" ${ct(4)}`) + R(-70, -40, 140, 80, '#4a1f10', 'rx="6"') + R(-56, -24, 112, 48, U('papier'), `rx="7" ${ct(2.5)}`) + mono(0, 9, t, 26, INK, { w: 900 });
    const code = (txt, c) => chip(txt, c, tel ? 21 : 28, { mono: true, l: tel ? 438 : 600, fond: '#1a0818' });
    const badge = (txt, c) => chip(txt, c, 19);
    const valise = R(-24, -78, 48, 20, 'none', `rx="9" stroke="${O}" stroke-width="9"`) + R(-84, -64, 168, 104, '#8a4a28', `rx="16" ${ct(4)}`) + R(-56, -64, 16, 104, U('laiton'), ct(2)) + R(40, -64, 16, 104, U('laiton'), ct(2)) + T(0, -2, 'du resto', { s: 25, f: CR, max: 92 });
    return {
      html: temps(0, k.allowed - 0.3, IN(tel ? 380 : 730, sol, k.meuble - 0.4, perso2('albert', tel ? 170 : 220), 'droite') + IN(tel ? 190 : 380, tel ? 320 : 270, k.meuble, feuille(tel ? 260 : 340, tel ? 290 : 310) + T(0, -100, 'BAIL', { s: 44, f: BX, w: 900 }) + lignesF(tel ? 190 : 270, -60, 9), 'drop')
          + IN(tel ? 240 : 380, tel ? 120 : 92, k.bail, chip('Pas bien lu…', OR, 24), 'stamp'))
        + temps(k.allowed - 0.3, k.deux - 0.3, IN(cx, tel ? 112 : 108, k.allowed, code('allowedTools: ["Read", "Grep"]', RG), 'stamp', { z: k.tools - 0.2 })
          + IN(cx, tel ? 112 : 108, k.tools - 0.2, code('tools: ["Read", "Grep"]', VE), 'stamp')
          + tiroirs.map((t, i) => { const [x, y] = pos(i); return IN(x, y, k.allowed + 0.3 + i * 0.15, `<g data-id="t${i}">${armoire(t)}</g>`, 'pop') + (i < 2 ? IN(x, y - 62, k.demander - 0.6 + i * 0.25, badge('sans demander', VE), 'stamp', { z: k.vider - 0.2 }) : IN(x, y - 62, k.autres + i * 0.2, badge('toujours là', RG), 'stamp', { z: k.tools - 0.2 })); }).join('')
          + IN(cx, tel ? 192 : 188, k.croyait, chip(tel ? 'Il croyait : rien d’autre' : 'Il croyait que l’agent n’avait rien d’autre', MUT, 22), 'pop', { z: k.enfait - 0.1 })
          + IN(cx, tel ? 192 : 188, k.enfait, chip('Approuvés d’avance', OR, 24), 'stamp', { z: k.vider - 0.2 }) + IN(cx, tel ? 192 : 188, k.vider, chip('Pour vider les placards', VE, 24), 'pop')
          + [2, 3].map((i) => { const [x, y] = pos(i); return IN(x, y, k.tools + 0.5, ko(34), 'stamp'); }).join('')
          + IN(tel ? 240 : 270, tel ? 690 : 500, k.autres - 0.6, chip(tel ? 'Les autres restent, Bash aussi' : 'Les autres restent, Bash compris', RG, 20), 'pop', { z: k.vider - 0.2 }))
        /* settingSources */
        + temps(k.deux - 0.3, null, IN(cx, tel ? 112 : 104, k.setting, code('settingSources: []', OR), 'stamp')
          + IN(tel ? 360 : 750, sol, k.deux, porte('chez toi', 'p3'), 'rise')
          + `<g data-id="valise">${K(0, 0, 1, valise)}</g>`
          + IN(tel ? 240 : 420, tel ? 192 : 180, k.sans, chip(tel ? 'Sans elle : tous les|réglages sont chargés' : 'Sans elle : tous les réglages sont chargés', RG, 22), 'pop', { z: k.vide - 0.2 })
          + IN(tel ? 150 : 250, tel ? 280 : 250, k.restaurant, chip('ceux du restaurant', MUT, 20), 'pop', { z: k.vide - 0.2 })
          + IN(tel ? 190 : 330, tel ? 340 : 316, k.hooks, chip('ses hooks', RG, 24), 'stamp', { z: k.vide - 0.2 })
          + `<g data-id="scr" opacity="0">${chip('script !', RG, 24, { mono: true, fond: '#3a0a1a' })}</g>`
          + IN(tel ? 240 : 420, tel ? 192 : 190, k.vide, chip('Liste vide : ils restent dehors', VE, tel ? 20 : 23), 'stamp')),
      tick(t, $) {
        for (let i = 2; i < 4; i++) { const g = $('t' + i); if (g) { const p = pr(t, k.tools + 0.6 + (i - 2) * 0.2, 0.7, E.in); g.setAttribute('transform', `translate(0 ${n(p * 60)}) scale(${n(1 - p * 0.25)})`); g.style.opacity = 1 - p * 0.75; } }
        const v = $('valise'); if (v) { const x0 = tel ? 130 : 300, p = pr(t, k.restaurant - 1, 1, E.out), entre = pr(t, k.script - 0.8, 1.2, E.io), sort = pr(t, k.vide, 0.9, E.io); poser($, 'valise', lerp(lerp(lerp(-120, x0, p), tel ? 300 : 640, entre), tel ? 100 : 220, sort), sol - 44 - Math.abs(Math.sin((p + entre + sort) * 9)) * 8, 0, tel ? 0.8 : 1); v.style.opacity = t > k.restaurant - 1 ? 1 : 0; }
        const s = $('scr'); if (s) { const p = pr(t, k.script - 0.1, 0.8, E.back); poser($, 'scr', (tel ? 280 : 620) + Math.sin(t * 13) * 5, lerp(sol - 60, sol - 190, p), Math.sin(t * 9) * 8); vue(s, t > k.script - 0.1 && t < k.vide ? 1 : 0); }
      },
    };
  };

  /* 4. La sonnette sert à décider, la caméra sert à savoir. */
  plans['La sonnette et la caméra'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 320 : 640;
    const sonnette = R(-26, -44, 52, 88, U('laiton'), `rx="24" ${ct(3.5)}`) + C(0, -4, 15, '#3a180c') + C(0, -4, 9, RG, ct(2)) + T(0, 33, '♪', { s: 24, f: INK });
    const camera = L('M30-6L62-6V-34', '#767ea6', 9) + R(-46, -28, 80, 46, U('acier'), `rx="12" ${ct(3.5)}`) + C(-46, -5, 20, '#1a1030', ct(3)) + C(-46, -5, 10, AZ) + AMB('flick', 1, 1.2, C(18, -16, 6, '#ff3050'));
    const visiteur = (txt, cle_) => ombre(48) + R(-50, -74, 100, 60, U('papier'), `rx="14" ${ct(3.5)}`) + mono(0, -37, txt, 22, INK, { max: 88 }) + L('M-22-14v12M22-14v12', O, 7) + (cle_ ? G(34, -86, C(0, 0, 11, 'none', `stroke="${OR}" stroke-width="6"`) + L('M11 0h30M30 0v10M40 0v8', OR, 6)) : '');
    return {
      html: temps(0, k.branche - 0.3, IN(tel ? 110 : 220, sol, k.leon - 0.5, perso2('leon', tel ? 170 : 220), 'gauche') + IN(tel ? 360 : 700, sol, k.leon - 0.5, perso2('albert', tel ? 160 : 210), 'droite') + IN(tel ? 96 : 240, sol - (tel ? 180 : 230), k.leon, bulle(tel ? 'Mais t’as rien|vu passer ?' : 'Mais t’as rien vu passer ?', 'g', 24, RG), 'pop'))
        + temps(k.branche - 0.3, null, IN(px, sol, k.branche - 0.3, porte('agent', 'p4'), 'rise')
          + IN(px + (tel ? 104 : 120), sol - 130, k.sonnette - 0.6, `<g data-id="son">${sonnette}</g>`, 'pop')
          + IN(px + (tel ? -40 : 140), sol - (tel ? 290 : 296), k.camera - 0.4, camera, 'drop')
          + IN(W / 2, tel ? 112 : 100, k.fonction - 1.6, chip('canUseTool : il te prévient', OR, tel ? 22 : 25), 'pop', { z: k.sonnette - 0.3 })
          + IN(W / 2, tel ? 112 : 100, k.sonnette - 0.3, terme('canUseTool', 'la sonnette', OR, tel ? 300 : 340), 'stamp', { z: k.noter - 0.2 })
          + IN(W / 2, tel ? 112 : 100, k.noter - 0.2, chip('Pour noter tout le monde', AZ, 23), 'pop', { z: k.hook - 0.2 })
          + IN(W / 2, tel ? 112 : 100, k.hook - 0.2, terme('PreToolUse', 'le hook : la caméra à l’entrée', AZ, tel ? 350 : 380), 'stamp', { z: k.decider - 0.2 })
          + `<g data-id="v1">${visiteur('Bash', false)}</g><g data-id="v2">${visiteur('Read', true)}</g>`
          + IN(px + (tel ? 60 : 210), sol - (tel ? 252 : 190), k.sonne, T(0, 0, 'DRING !', { s: tel ? 30 : 40, f: OR, w: 900 }), 'stamp', { z: k.cle })
          + IN(tel ? 132 : 220, tel ? 232 : 220, k.personne - 0.4, chip(tel ? 'Pas encore|approuvé : ça sonne' : 'Pas encore approuvé : ça sonne', OR, 20), 'pop', { z: k.cle - 0.1 })
          + IN(tel ? 132 : 220, tel ? 232 : 220, k.cle, chip(tel ? 'Il a la clé :|sans bruit' : 'Il a la clé : il entre sans bruit', VE, 20), 'pop', { z: k.noter - 0.2 })
          + temps(k.noter + 0.6, null, G(tel ? 112 : 190, tel ? 300 : 280, R(-92, -70, 184, 150, '#0d0a1c', `rx="12" stroke="${AZ}" stroke-width="4"`) + mono(-70, -40, 'journal', 20, AZ, { a: 'start' }) + temps(k.camera, null, mono(-70, -10, '✓ Bash', 22, CR, { a: 'start' })) + temps(k.hook + 0.4, null, mono(-70, 22, '✓ Read', 22, CR, { a: 'start' })) + temps(k.hook + 1.2, null, mono(-70, 54, '✓ Grep', 22, CR, { a: 'start' }))))
          + IN(tel ? 240 : 250, tel ? 112 : 124, k.decider, chip('La sonnette : pour décider', OR, 24), 'stamp') + IN(tel ? 240 : 250, tel ? 176 : 188, k.savoir - 0.2, chip('La caméra : pour savoir', AZ, 24), 'stamp')
          + temps(k.decider - 0.2, null, '')),
      tick(t, $) {
        const a = $('v1'), b = $('v2');
        if (a) { const p = pr(t, k.sonnette - 0.2, 1.4, E.out), q = pr(t, k.cle - 0.2, 0.8, E.in); poser($, 'v1', lerp(lerp(-90, px - (tel ? 100 : 150), p), px, q), sol - Math.abs(Math.sin(p * 12)) * 8); vue(a, t > k.sonnette - 0.2 ? 1 - cl((q - 0.6) / 0.4) : 0); }
        if (b) { const p = pr(t, k.cle - 0.3, k.bruit - k.cle + 0.8, E.io); poser($, 'v2', lerp(-90, px, p), sol); vue(b, t > k.cle - 0.3 ? 1 - cl((p - 0.85) / 0.15) : 0); }
        const s = $('son'); if (s) s.setAttribute('transform', `rotate(${n(t > k.sonne - 0.1 && t < k.sonne + 1.6 ? Math.sin(t * 40) * 9 : 0)})`);
        const d = $('p4'); if (d) { const o = t > k.bruit - 0.2 && t < k.noter + 0.6 ? 0.25 : 1; d.setAttribute('transform', `translate(${-62 * (1 - o)} 0) scale(${o} 1)`); }
      },
    };
  };

  /* 5. Les voisins : un conteneur par restaurant ; la session ne garde pas les fichiers. */
  plans['Les voisins'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const conteneur = (nom, c, w) => ombre(w * 0.55) + R(-w / 2, -196, w, 196, '#2a1a4a', `rx="10" stroke="${c}" stroke-width="6"`) + many(5, (i) => L(`M${-w / 2 + (i + 1) * w / 6} -192V-4`, c, 2, 'opacity=".25"')) + R(-w / 2 + 12, -238, w - 24, 38, c, `rx="8" ${ct(3)}`) + T(0, -212, nom, { s: 21, f: INK, w: 900, max: w - 36 });
    const dossier = (t, c) => F('M-52-40h36l10 12h58v62h-104z', U('or'), ct(3)) + R(-34, -12, 68, 34, c, `rx="6" ${ct(2.5)}`) + T(0, 13, t, { s: 22, f: '#fff', w: 900 });
    const cw = tel ? 210 : 260, a = tel ? 130 : 260, b = tel ? 350 : 700;
    return {
      html: temps(0, k.conteneur - 0.5, IN(cx, sol, k.loge - 0.6, K(0, 0, tel ? 1.1 : 1.3, conteneur('un seul appartement', OR, 300)), 'rise')
          + IN(cx, tel ? 130 : 100, k.dossier, chip(tel ? 'Le dossier où|deux restos se mélangent' : 'Le dossier où deux restaurants se mélangent', RG, 23), 'pop', { z: k.session - 0.3 })
          + IN(cx, tel ? 130 : 100, k.session - 0.3, terme('session', 'une conversation, écrite sur le disque', AZ, tel ? 420 : 440), 'stamp')
          + temps(k.session + 0.4, k.loge - 0.7, IN(cx, tel ? 420 : 320, k.disque - 0.6, R(-100, -70, 200, 140, U('acier'), `rx="18" ${ct(4)}`) + C(-34, 0, 48, '#1c1a3a', ct(3)) + AMB('spin', 120, 1, C(0, 0, 44, 'none', `stroke="${AZ}" stroke-width="3" stroke-dasharray="40 30"`)).replace('<g data-amb', '<g transform="translate(-34 0)"><g data-amb') + '</g>' + C(-34, 0, 9, U('or'), ct(2)) + R(36, -44, 44, 10, INK, 'rx="4"') + AMB('flick', 1, 0.9, C(66, 40, 7, VE)), 'drop') + IN(cx, tel ? 540 : 422, k.disque, chip('écrite sur le disque', AZ, 22), 'stamp'))
          + many(8, (i) => `<g data-id="m${i}">${feuille(54, 40)}${R(-18, -8, 36, 8, i % 2 ? '#1f7a7a' : BX, 'rx="3"')}${R(-18, 5, 26, 6, '#c9a77c')}</g>`)
          + IN(cx, tel ? 660 : 504, k.loge + 1, chip('Les papiers se mélangent', RG, 22), 'pop'))
        + temps(k.conteneur - 0.5, k.demenage - 0.3, IN(a, sol, k.conteneur - 0.4, conteneur('Restaurant A', AZ, cw), 'gauche') + IN(b, sol, k.conteneur - 0.2, conteneur('Restaurant B', RG, cw), 'droite')
          + IN(cx, tel ? 130 : 110, k.conteneur, chip('Un conteneur par restaurant', VE, 25), 'stamp')
          + IN(a, sol - 90, k.propre - 0.3, dossier('A', '#1f7a7a'), 'drop') + IN(b, sol - 90, k.propre, dossier('B', BX), 'drop')
          + IN(cx, tel ? 258 : 240, k.secret - 0.3, G(0, 0, K(0, 0, 1, C(-24, 0, 20, 'none', `stroke="${OR}" stroke-width="10"`) + L('M-4 0h52M34 0v18M48 0v14', OR, 10))) + barre(40, 26, 9) + G(0, 56, chip(tel ? 'Aucun secret|de la maison' : 'Aucun secret de la maison', OR, 20)), 'stamp'))
        + temps(k.demenage - 0.3, k.eternise - 0.8, IN(cx, tel ? 122 : 100, k.demenage, chip('Le déménagement', OR, 26), 'pop', { z: k.garde - 0.2 }) + IN(cx, tel ? 130 : 108, k.garde - 0.2, chip(tel ? 'La session : la conversation,|pas les fichiers' : 'Une session garde la conversation, pas les fichiers', AZ, 22), 'stamp')
          + `<g data-id="camion">${ombre(120, 10)}${R(-116, -118, 156, 92, BX, `rx="10" ${ct(3.5)}`)}${F('M40-96h42l30 40v30H40z', U('or'), ct(3.5))}${R(52, -86, 28, 26, '#bfe8ff', ct(2.5))}${[-78, 2, 78].map((x) => C(x, -20, 20, '#1a1030', ct(3)) + C(x, -20, 8, U('acier'))).join('')}${G(-38, -72, F('M-56-30h112a10 10 0 0 1 10 10v32a10 10 0 0 1-10 10h-60l-18 20v-20h-34a10 10 0 0 1-10-10v-32a10 10 0 0 1 10-10z', U('papier'), ct(3)) + lignesF(96, -16, 2))}</g>`
          + IN(tel ? 70 : 150, sol, k.cartons - 0.8, carton(96, 72, 'fichiers'), 'drop') + IN(tel ? 166 : 250, sol, k.cartons - 0.6, carton(80, 58), 'drop') + IN(tel ? 116 : 200, sol - 72, k.cartons - 0.4, carton(72, 52), 'drop')
          + IN(tel ? 114 : 200, tel ? 444 : 300, k.cartons, chip('restés ici', RG, 22), 'stamp')
          + IN(tel ? 370 : 770, sol, k.souvient - 0.3, K(0, 0, tel ? 0.85 : 0.95, pantin({ haut: 290 })), 'rise')
          + IN(tel ? 340 : 700, tel ? 352 : 206, k.souvient, bulle(tel ? 'J’ai modifié|app.js…' : 'J’ai modifié app.js…', 'd', 21, AZ), 'pop') + IN(tel ? 250 : 540, tel ? 486 : 300, k.existe - 0.4, `<g opacity=".7">${R(-52, -64, 104, 128, 'none', `rx="12" stroke="${MUT}" stroke-width="5" stroke-dasharray="11 10"`)}</g>` + mono(0, 12, 'app.js', 22, MUT), 'pop') + IN(tel ? 250 : 540, tel ? 574 : 392, k.existe, chip('N’existe plus', RG, 21), 'stamp'))
        + temps(k.eternise - 0.8, null, IN(tel ? 240 : 300, tel ? 320 : 300, k.eternise - 0.6, AMB('spin', 90, 1, boucle(tel ? 80 : 108)), 'pop') + IN(tel ? 240 : 300, tel ? 130 : 110, k.eternise - 0.4, chip('Un agent qui s’éternise', RG, 25), 'pop')
          + IN(tel ? 240 : 690, tel ? 500 : 270, k.tours - 0.8, terme('nombre de tours', 'la limite : c’est à toi de la fixer', OR, tel ? 400 : 420), 'stamp') + IN(tel ? 240 : 300, tel ? 320 : 300, k.tours + 0.2, ko(40), 'stamp')),
      tick(t, $) {
        const q = pr(t, k.loge - 0.3, 2.5, E.out);
        for (let i = 0; i < 8; i++) { const x0 = cx + (i % 2 ? 1 : -1) * (tel ? 190 : 400), y0 = 180 + (i * 47) % 200, x1 = cx - 130 + (i * 97) % 260, y1 = sol - 40 - (i * 53) % 130; poser($, 'm' + i, lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(t * 2 + i) * 4, (i % 2 ? 14 : -18) + Math.sin(t + i) * 6); vue($('m' + i), t > k.loge - 0.3 ? 1 : 0); }
        const c = $('camion'); if (c) { const p = pr(t, k.garde - 0.6, k.souvient - k.garde + 0.4, E.io); poser($, 'camion', lerp(tel ? 150 : 300, tel ? 270 : 640, p), sol + Math.sin(t * 15) * (p > 0 && p < 1 ? 2 : 0), 0, tel ? 0.9 : 1.1); vue(c, 1 - cl((t - k.souvient + 0.5) / 0.4)); }
      },
    };
  };

  /* 6. L'hôtel : l'agent se décrit une fois, une session par restaurant. */
  plans['L’hôtel'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const fiche = (v) => feuille(tel ? 190 : 220, 200) + T(0, -66, 'Agent', { s: 30, f: BX, w: 900 }) + R(-50, -54, 100, 5, U('or'));
    const lig = (t, a, y) => temps(a, null, T(0, y, t, { s: 22, f: INK }));
    const chambre = (nb) => R(-62, -190, 124, 190, U('toile'), `rx="8" stroke="#c89050" stroke-width="6"`) + R(-44, -170, 88, 74, U('chaud'), `rx="6" ${ct(2.5)}`) + R(-44, -82, 88, 74, '#2a1a4a', `rx="6" stroke="${AZ}" stroke-width="4"`) + R(-30, -66, 60, 42, U('acier'), ct(2.5)) + L('M-15-62v34M0-62v34M15-62v34', '#2c3054', 3) + G(0, -212, plaque(nb, 'session', 148));
    const hotel = R(-100, -180, 200, 180, '#3a2466', ct(4)) + F('M-114-176L0-222 114-176Z', U('or'), ct(3.5)) + many(9, (i) => R(-80 + (i % 3) * 62, -160 + Math.floor(i / 3) * 42, 36, 30, U('chaud'), `rx="5" ${ct(2.5)}`)) + R(-24, -38, 48, 38, '#2a1018', ct(3));
    const grue = L('M0 0V-310M-40-310H170', OR, 10) + L('M150-310V-230', MUT, 3) + R(128, -230, 44, 30, '#c9603a', ct(3));
    const xs = (i) => (tel ? 92 + i * 148 : 430 + i * 170);
    return {
      html: temps(0, k.managed - 0.4, IN(tel ? 150 : 330, sol, k.menage - 0.9, perso2('leon', tel ? 180 : 230), 'gauche') + IN(tel ? 236 : 440, sol, k.menage, AMB('sway', 9, 1, L('M0 0L-16-150', '#b4653a', 10) + F('M-26 2L-12-40 20-40 28 2Z', U('or'), ct(3))), 'rise')
          + IN(tel ? 122 : 330, sol - (tel ? 190 : 240), k.menage - 0.5, bulle(tel ? 'J’en ai marre|du ménage.' : 'J’en ai marre de faire le ménage.', 'g', 23, RG), 'pop', { z: k.hotel - 0.2 }) + IN(tel ? 122 : 330, sol - (tel ? 190 : 240), k.hotel - 0.2, bulle('Et si on allait à l’hôtel ?', 'g', 23, OR), 'pop')
          + IN(tel ? 370 : 720, sol, k.hotel, K(0, 0, tel ? 0.72 : 1.1, hotel), 'leve'))
        + temps(k.managed - 0.4, k.erreur - 0.3, IN(cx, tel ? 110 : 96, k.managed, chip('Managed Agents', OR, 30), 'stamp', { z: k.session - 0.3 })
          + IN(tel ? 240 : 170, tel ? 280 : 290, k.une - 0.5, fiche() + lig('son modèle', k.modele, -14) + lig('ses consignes', k.consignes, 24) + lig('ses outils', k.outils, 62), 'drop')
          + IN(tel ? 240 : 170, tel ? 158 : 160, k.une, chip('une seule fois', VE, 22), 'stamp')
          + [1, 2, 3].map((nb, i) => IN(xs(i), tel ? 640 : sol, k.resto - 0.2 + i * 0.5, K(0, 0, tel ? 0.9 : 1.05, chambre(nb)), 'leve') + IN(xs(i), (tel ? 640 : sol) - (tel ? 90 : 101), k.chambre + i * 0.2, K(0, 0, 0.42, pantin({ fils: false })), 'pop')).join('')
          + IN(tel ? 240 : 600, tel ? 106 : 100, k.session - 0.3, chip('Une session par restaurant', AZ, 23), 'stamp')
          + IN(tel ? 240 : 600, tel ? 664 : 502, k.conteneur, chip('chacune son conteneur', VE, 22), 'pop'))
        + temps(k.erreur - 0.3, k.modifies - 0.4, IN(cx, tel ? 120 : 100, k.erreur, chip(tel ? 'L’erreur classique :|recréer l’agent à chaque fois' : 'L’erreur : recréer l’agent à chaque demande', RG, 23), 'stamp')
          + IN(tel ? 150 : 330, sol, k.recreer, K(0, 0, tel ? 1 : 0.95, grue), 'rise') + IN(tel ? 300 : 620, sol, k.reconstruire - 0.4, `<g data-id="rebat">${K(0, 0, tel ? 0.95 : 1.15, hotel)}</g>`)
          + IN(tel ? 440 : 850, sol, k.recreer + 0.4, K(0, 0, tel ? 0.7 : 0.9, perso2('client', 200)), 'droite') + IN(tel ? 350 : 840, tel ? 330 : 240, k.lent, chip('C’est lent', OR, 26), 'stamp') + IN(cx, tel ? 664 : 504, k.lent + 0.7, chip('et on ne s’y retrouve plus', MUT, 21), 'pop'))
        + temps(k.modifies - 0.4, null, IN(cx, tel ? 110 : 96, k.modifies, chip('Tu modifies l’agent', OR, 24), 'pop')
          + IN(tel ? 130 : 220, tel ? 280 : 290, k.modifies - 0.2, fiche() + T(0, 10, 'version 1', { s: 28, f: INK }), 'rise')
          + IN(tel ? 340 : 480, tel ? 280 : 290, k.version - 0.3, fiche() + T(0, 10, 'version 2', { s: 28, f: '#1d6a44', w: 900 }), 'droite')
          + IN(tel ? 240 : 480, tel ? 156 : 160, k.version, chip('nouvelle version', VE, 22), 'stamp')
          + IN(tel ? 130 : 760, tel ? 640 : sol, k.installes - 0.6, K(0, 0, tel ? 0.9 : 1, chambre(1)), 'rise') + IN(tel ? 130 : 760, (tel ? 640 : sol) - (tel ? 90 : 100), k.installes - 0.2, perso('client', 72), 'pop')
          + IN(tel ? 340 : 490, tel ? 530 : 440, k.installes, chip(tel ? 'Déjà installés :|ils gardent la 1' : 'Les clients installés gardent la leur', AZ, 20), 'stamp')),
      tick(t, $) { const g = $('rebat'); if (g) { const c = ((t - k.reconstruire + 0.4) / 2.2) % 1, h = t > k.reconstruire - 0.4 ? (c < 0.5 ? 1 - c * 1.8 : 0.1 + (c - 0.5) * 1.8) : 0; g.setAttribute('transform', `scale(1 ${n(cl(h) * 100) / 100})`); } },
    };
  };

  /* 7. La chambre silencieuse : idle n'est pas « fini » ; frapper et demander pourquoi. */
  plans['La chambre silencieuse'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 110 : 220;
    const cas = [['Il attend ton accord', 'Tu réponds', VI, k.accord, k.reponds], ['Son budget est épuisé', 'Tu le relèves : il repart', OR, k.budget, k.releves], ['Il a fini son tour', 'Tu donnes la suite', VE, k.fini, k.suite]];
    const carte = (a1, c) => feuille(tel ? 430 : 520, 88) + R(-(tel ? 215 : 260), -44, 14, 88, c, ct(2)) + T(0, -6, a1, { s: tel ? 22 : 27, f: INK, w: 900 });
    const cy = (i) => (tel ? 196 + i * 100 : 150 + i * 106), cx2 = tel ? 240 : 630;
    const lampe = `<g data-id="lampe">${C(0, 0, 60, U('h-rg'))}</g>${C(0, 0, 17, OR, ct(3))}`;
    const statut = chip('idle', OR, 34, { mono: true, l: 150 });
    return {
      html: temps(0, k.accord - 0.5, IN(px + (tel ? 20 : 120), sol, k.matin - 0.4, porte('4', 'p7'), 'rise') + IN(px + (tel ? 20 : 120), sol - 268, k.idle - 0.6, lampe, 'pop')
          + IN(tel ? 240 : 660, tel ? 120 : 100, k.matin, chip(tel ? 'Une chambre|silencieuse' : 'Une chambre silencieuse', MUT, 25), 'pop', { z: k.veut - 0.2 })
          + IN(tel ? 240 : 660, tel ? 190 : 180, k.idle - 0.2, terme('idle', 'le statut : à l’arrêt', OR, tel ? 300 : 340), 'stamp', { z: k.croit - 0.2 })
          + IN(tel ? 366 : 690, sol, k.croit - 0.2, perso2('albert', tel ? 170 : 220), 'droite')
          + IN(tel ? 350 : 660, sol - (tel ? 180 : 230), k.croit, bulle('Il a fini !', 'd', 24, VE), 'pop', { z: k.veut - 0.2 })
          + IN(tel ? 240 : 660, tel ? 120 : 100, k.veut - 0.2, chip(tel ? 'idle ne veut pas|dire « fini »' : 'idle ne veut pas dire « fini »', RG, 25), 'stamp')
          + IN(px + (tel ? 150 : 250), sol - 130, k.frapper, T(0, 0, 'TOC TOC', { s: tel ? 30 : 38, f: CR, w: 900 }), 'stamp') + IN(tel ? 240 : 660, tel ? 240 : 196, k.frapper + 0.8, chip('Demander pourquoi', AZ, 23), 'pop'))
        + temps(k.accord - 0.5, k.definitif - 0.3, IN(tel ? 96 : 170, tel ? 700 : sol, k.accord - 0.4, K(0, 0, tel ? 0.85 : 0.9, porte('4', 'p7b')) + G(0, tel ? -240 : -262, K(0, 0, 0.75, statut)), 'rise')
          + cas.map(([t1, t2, c, a, b], i) => temps(a - 0.2, k.lis - 0.4 && i < 2 && i !== 2 ? null : null, IN(cx2, cy(i), a - 0.1, carte(t1, c), 'droite') + IN(cx2, cy(i) + 26, b, T(0, 0, '→ ' + t2, { s: tel ? 21 : 23, f: '#1d6a44', w: 900 }), 'pop'))).join('')
          + temps(k.lis - 0.2, k.fini - 0.3, IN(tel ? 262 : 630, tel ? 520 : 416, k.lis, chip(tel ? 'Mais lis d’abord|ses derniers tours' : 'Mais lis d’abord ses derniers tours', RG, 22), 'stamp') + IN(tel ? 420 : 900, tel ? 474 : 420, k.rond - 0.4, AMB('spin', 140, 1, boucle(tel ? 34 : 40)), 'pop'))
          + IN(tel ? 312 : 630, tel ? 640 : 488, k.rond, chip(tel ? 'En rond : il videra|le prochain budget' : 'S’il tourne en rond, il videra aussi le prochain', OR, 20), 'pop', { z: k.fini - 0.3 }))
        + temps(k.definitif - 0.3, null, IN(tel ? 130 : 240, sol, k.definitif - 0.2, porte('4', 'p7c') + temps(k.terminated, null, [-150, -80].map((y, i) => `<g transform="translate(0 ${y}) rotate(${i ? -14 : 14})">${R(-90, -14, 180, 28, U('carton'), ct(3))}${C(-72, 0, 4, INK)}${C(72, 0, 4, INK)}</g>`).join('')), 'rise')
          + IN(tel ? 240 : 520, tel ? 124 : 130, k.definitif, chip('Un seul statut est définitif', RG, 25), 'pop', { z: k.terminated - 0.1 })
          + IN(tel ? 240 : 520, tel ? 150 : 150, k.terminated, terme('terminated', 'fini pour de bon', RG, tel ? 340 : 380), 'stamp')
          + IN(tel ? 350 : 730, sol, k.nouvelle - 0.9, porte('5', 'p7d'), 'droite') + IN(tel ? 350 : 730, sol - 274, k.nouvelle - 0.2, chip('nouvelle session', VE, 21), 'stamp')),
      tick(t, $) {
        const l = $('lampe'); if (l) l.style.opacity = 0.45 + 0.4 * Math.sin(t * 3);
        const p = $('p7'); if (p) { const o = t > k.ferme - 0.5 ? 1 : lerp(0.55, 1, pr(t, k.ferme - 1, 0.5)); p.setAttribute('transform', `translate(${n(-62 * (1 - o))} 0) scale(${n(o * 100) / 100} 1)`); if (t > k.frapper && t < k.frapper + 1.2) p.setAttribute('transform', `translate(${n(Math.sin(t * 34) * 3)} 0)`); }
      },
    };
  };

  /* 8. Le coffre : la clé reste dans le vault ; les gestes sans retour ; le carnet et le grader. */
  plans['Le coffre de l’hôtel'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const coffre = ombre(130, 12) + R(-110, -230, 220, 230, U('acier'), `rx="20" ${ct(5)}`) + R(-90, -210, 180, 190, '#1c1a3a', `rx="14" ${ct(3)}`) + G(0, -115, C(0, 0, 64, U('laiton'), ct(4)) + C(0, 0, 46, '#3a180c', ct(2)) + `<g data-id="volant">${many(4, (i) => L('M0 0V-56', U('or'), 9, `transform="rotate(${i * 90 + 45})"`))}</g>` + C(0, 0, 14, U('or'), ct(3))) + T(0, -30, 'vault', { s: 26, f: CR, w: 900 });
    const portes = [0, 1].map((i) => F(`M-24 0V-56a24 24 0 0 1 48 0V0Z`, U('bois'), ct(3)) + C(12, -28, 4, U('or'))).map((d, i) => G(i * 62 - 31, 0, d)).join('');
    const piege = feuille(140, 100) + T(0, -14, 'texte piégé', { s: 20, f: BX }) + lignesF(100, 2, 2);
    return {
      html: temps(0, k.gestes - 0.3, IN(tel ? 126 : 230, sol, k.cles - 0.8, K(0, 0, tel ? 0.88 : 1.1, coffre), 'rise') + IN(tel ? 370 : 700, sol, k.cles - 0.4, K(0, 0, tel ? 0.85 : 1.1, pantin({ haut: 280 })), 'haut')
          + IN(cx, tel ? 120 : 100, k.vault - 0.1, terme('vault', 'le coffre : les clés y restent', OR, tel ? 360 : 400), 'stamp', { z: k.porte - 0.3 })
          + IN(tel ? 250 : 470, tel ? 270 : 280, k.servir - 0.2, chip('Il s’en sert', VE, 22), 'pop', { z: k.porte - 0.3 }) + IN(tel ? 250 : 470, tel ? 328 : 342, k.voit, chip('Il ne voit jamais la clé', RG, 20), 'stamp', { z: k.porte - 0.3 })
          + temps(k.servir - 0.2, k.porte - 0.3, L(tel ? 'M190 505H330' : 'M345 420H640', OR, 5, 'stroke-dasharray="10 10"'))
          + IN(tel ? 388 : 866, tel ? 214 : 190, k.piege - 0.3, piege, 'droite', { z: k.porte - 0.3 }) + IN(tel ? 390 : 866, tel ? 404 : 266, k.piege + 0.8, chip('Rien à voler', VE, 20), 'stamp', { z: k.porte - 0.3 })
          + IN(cx, tel ? 130 : 100, k.porte - 0.3, chip(tel ? 'Il peut faire ouvrir|une porte autorisée' : 'Il peut encore faire ouvrir une porte autorisée', OR, 23), 'pop')
          + IN(tel ? 240 : 470, tel ? 320 : 300, k.porte - 0.2, K(0, 0, 1.2, portes), 'leve') + IN(tel ? 240 : 470, tel ? 372 : 360, k.courte - 0.6, chip('Une liste très courte', VE, 21), 'stamp'))
        + temps(k.gestes - 0.3, k.services - 0.3, temps(0, k.nuit - 0.3, IN(cx, tel ? 130 : 100, k.gestes, chip('Un geste qu’on ne peut pas annuler', RG, tel ? 21 : 26), 'pop', { z: k.ask - 0.2 }) + IN(cx, tel ? 140 : 120, k.ask - 0.1, terme('always_ask', 'l’agent attend ton accord', OR, tel ? 350 : 390), 'stamp'))
          + temps(k.nuit - 0.3, null, R(0, 0, W, H, '#0a0a34', 'opacity=".55"') + IN(tel ? 400 : 830, tel ? 240 : 150, k.nuit, C(0, 0, 40, '#f4f0ff') + C(16, -10, 34, '#23205a'), 'drop') + IN(tel ? 190 : 480, tel ? 130 : 100, k.nuit, chip('La nuit, tâche planifiée', VI, 24), 'pop') + IN(tel ? 190 : 480, tel ? 200 : 170, k.personne, chip('Personne ne répond', RG, 24), 'stamp'))
          + IN(tel ? 140 : 300, sol, k.gestes, K(0, 0, tel ? 0.9 : 1.05, pantin({ haut: 245 })), 'rise')
          + IN(tel ? 360 : 680, sol, k.gestes + 0.3, ombre(60) + R(-40, -50, 80, 50, U('bois'), ct(4)) + F('M-56-50a56 40 0 0 1 112 0Z', BX, ct(4)), 'rise')
          + IN(tel ? 320 : 560, tel ? 408 : 300, k.accord, bulle(tel ? 'J’ai ton|accord ?' : 'J’ai ton accord ?', 'g', 23, AZ), 'pop')
          + IN(tel ? 360 : 690, tel ? 486 : 290, k.fin - 0.4, AMB('spin', 60, 1, L('M0 0V-30M0 0H20', CR, 6)) + C(0, 0, 40, 'none', `stroke="${CR}" stroke-width="6"`), 'pop') + IN(tel ? 240 : 690, tel ? 668 : 504, k.fin, chip('Il attend sans fin', RG, 24), 'stamp'))
        + temps(k.services - 0.3, null, IN(cx, tel ? 104 : 96, k.services, chip('Les services de l’hôtel', OR, 24), 'pop', { z: k.outcome - 0.3 })
          + IN(tel ? 110 : 160, tel ? 250 : 286, k.carnet - 0.2, F('M-64-82h118v164h-118q-14-2-14-18v-128q0-16 14-18z', '#1f7a7a', ct(4)) + L('M-50-82V82', '#0c4a4a', 5) + R(-34, -54, 74, 36, U('papier'), ct(2.5)) + T(3, -29, 'carnet', { s: 21, f: INK, max: 66 }), 'drop') + IN(tel ? 110 : 160, tel ? 362 : 400, k.carnet + 0.6, chip(tel ? 'gardé d’un|séjour à l’autre' : 'd’un séjour à l’autre', MUT, 19), 'pop')
          + IN(tel ? 360 : 820, sol, k.grader - 0.4, perso2('juge', tel ? 150 : 200), 'droite') + IN(tel ? 360 : 820, sol - (tel ? 168 : 222), k.grader, chip('grader', AZ, 26, { mono: true }), 'stamp')
          + IN(tel ? 250 : 650, tel ? 260 : 290, k.grille - 0.4, feuille(120, 160) + T(0, -50, 'ta grille', { s: 21, f: BX }) + [0, 1, 2].map((i) => R(-40, -30 + i * 34, 20, 20, 'none', `stroke="${INK}" stroke-width="3"`) + R(-10, -24 + i * 34, 50, 8, '#c9a77c')).join(''), 'rise')
          + temps(k.tant - 0.3, null, G(tel ? 140 : 420, tel ? 494 : 320, boucle(tel ? 50 : 70) + T(0, 9, '', { s: 24 })) + [1, 2, 3].map((i) => IN(tel ? 244 : 550, tel ? 380 + i * 56 : 190 + i * 62, k.tant + 0.4 + (i - 1) * 0.9, C(0, 0, 24, U('or'), ct(3)) + T(0, 8, String(i), { s: 24, f: INK, w: 900 }), 'stamp')).join(''))
          + IN(tel ? 190 : 420, tel ? 590 : 432, k.trois - 0.4, chip(tel ? 'Il corrige,|3 fois par défaut' : 'Il corrige : 3 fois par défaut', OR, 21), 'pop', { z: k.outcome - 0.4 })
          + IN(tel ? 190 : 420, tel ? 640 : 130, k.outcome - 0.4, terme('outcome', 'noter, corriger, recommencer', VE, tel ? 320 : 360), 'stamp')),
      tick(t, $) { const v = $('volant'); if (v) v.setAttribute('transform', `rotate(${n(pr(t, k.cles - 0.2, 1.4, E.io) * 260)})`); },
    };
  };

  /* 9. Le registre : l'historique reste chez Anthropic ; self_hosted ne ramène que le shell et les fichiers. */
  plans['Le registre'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const livre = F('M0-90Q-90-122-160-96V80Q-90 56 0 88Q90 56 160 80V-96Q90-122 0-90Z', U('papier'), ct(5)) + L('M0-90V88', '#c9a77c', 4) + G(-80, -62, lignesF(110, 0, 7)) + G(80, -62, lignesF(110, 0, 7));
    const maison = (w) => F(`M${-w / 2} 0V-110L0-160 ${w / 2}-110V0Z`, '#7a3a66', 'stroke="#e9b649" stroke-width="4"') + [-1, 1].map((m) => R(m * (w / 2 - 34) - 18, -108, 36, 30, U('chaud'), `rx="5" ${ct(2.5)}`)).join('') + F(`M${-w / 2 - 14}-104L0-168 ${w / 2 + 14}-104`, 'none', 'stroke="#c89050" stroke-width="12" stroke-linejoin="round"');
    const a = tel ? 126 : 240, b = tel ? 354 : 700;
    return {
      html: temps(0, k.registre - 0.4, IN(tel ? 120 : 300, sol, k.tous - 0.7, perso2('albert', tel ? 180 : 230), 'gauche') + IN(tel ? 120 : 310, sol - (tel ? 192 : 242), k.tous - 0.4, bulle(tel ? 'Tout le monde à|l’hôtel, alors ?' : 'Tout le monde à l’hôtel, alors ?', 'g', 23, OR), 'pop')
          + IN(tel ? 360 : 700, sol, k.vite - 0.4, perso2('leon', tel ? 170 : 220), 'droite') + IN(tel ? 320 : 680, tel ? 200 : 170, k.vite, chip('Pas si vite.', RG, 34), 'stamp'))
        + temps(k.registre - 0.4, k.self - 0.4, IN(cx, tel ? 330 : 300, k.registre - 0.3, K(0, 0, tel ? 1.05 : 1.15, livre), 'drop') + IN(cx, tel ? 150 : 100, k.registre, chip('L’hôtel tient un registre', OR, 25), 'pop', { z: k.interdit - 0.4 })
          + IN(cx, tel ? 490 : 452, k.reste - 0.4, chip(tel ? 'L’historique reste chez|Anthropic…' : 'L’historique reste chez Anthropic', AZ, 23), 'stamp') + IN(cx, tel ? 560 : 508, k.effaces - 0.4, chip('… jusqu’à ce que tu l’effaces', MUT, 21), 'pop', { z: k.interdit - 0.4 })
          + `<g data-id="efface">${R(-34, -20, 68, 40, '#ff9ab0', `rx="8" ${ct(3.5)}`)}${R(-34, -20, 22, 40, '#7c9cff', `rx="8" ${ct(3)}`)}</g>`
          + IN(cx, tel ? 130 : 100, k.interdit - 0.2, chip(tel ? 'Client qui interdit|toute conservation' : 'Un client qui interdit toute conservation', RG, 23), 'pop') + IN(cx, tel ? 320 : 300, k.elimine, chip('ÉLIMINÉ', RG, 46, { fond: '#3a0a1a' }), 'stamp'))
        + temps(k.self - 0.4, k.deux - 0.5, IN(cx, tel ? 120 : 100, k.self - 0.2, terme('self_hosted', 'l’option qui trompe', RG, tel ? 320 : 360), 'stamp', { z: k.beta - 0.3 })
          + IN(a, sol, k.self, maison(tel ? 200 : 300), 'rise') + IN(b, sol, k.self + 0.2, maison(tel ? 200 : 300), 'rise')
          + IN(a, sol + (tel ? 30 : 28), k.self + 0.4, chip('chez toi', VE, 22), 'pop') + IN(b, sol + (tel ? 30 : 28), k.self + 0.6, chip('chez Anthropic', AZ, 22), 'pop')
          + temps(k.croit - 0.2, k.shell - 0.4, IN(a, sol - 220, k.croit, chip(tel ? 'Tout ici ?' : 'Tout revient ici ?', MUT, 24), 'pop'))
          + IN(a, sol - 88, k.shell - 0.2, chip('shell', VE, 24, { mono: true }), 'drop') + IN(a, sol - 38, k.shell + 0.6, chip('fichiers', VE, 24), 'drop')
          + IN(b, sol - 62, k.boucle - 0.2, boucle(tel ? 44 : 50, 'azur'), 'pop') + IN(b, sol - (tel ? 196 : 202), k.boucle + 0.6, chip('boucle + registre', AZ, 21), 'stamp')
          + IN(cx, tel ? 130 : 110, k.beta - 0.2, chip('Service en bêta', OR, 26), 'stamp') + IN(cx, tel ? 196 : 176, k.plateformes - 0.8, chip(tel ? 'Pas sur toutes|les plateformes' : 'Pas sur toutes les plateformes', RG, 22), 'pop'))
        + temps(k.deux - 0.5, null, R(cx - 10, tel ? 170 : 150, 20, sol - (tel ? 170 : 150), U('bois'), ct(3))
          + IN(cx, tel ? 110 : 100, k.deux - 0.3, chip('Albert garde deux adresses', OR, 24), 'pop')
          + IN(cx + (tel ? 16 : 40), tel ? 214 : 196, k.deux, F(`M-170-36H150L186 0 150 36H-170Z`, VEL, `stroke="${OR}" stroke-width="5"`) + T(-4, 9, 'L’hôtel', { s: 28, f: '#fff', w: 900 }), 'gauche') + IN(cx + (tel ? 16 : 40), tel ? 268 : 252, k.hotel, T(-4, 8, 'quand le client l’accepte', { s: 20, f: CR }), 'pop')
          + IN(cx - (tel ? 16 : 40), tel ? 340 : 328, k.meuble - 0.2, F(`M170-36H-150L-186 0-150 36H170Z`, VEL, `stroke="${AZ}" stroke-width="5"`) + T(4, 9, 'Le meublé', { s: 28, f: '#fff', w: 900 }), 'droite') + IN(cx - (tel ? 16 : 40), tel ? 396 : 384, k.meuble + 0.7, T(4, 8, 'quand son code ne doit pas sortir', { s: 20, f: CR }), 'pop')
          + IN(tel ? 380 : 770, sol, k.deux, perso2('albert', tel ? 160 : 200), 'droite')),
      tick(t, $) { const e = $('efface'); if (e) { const p = pr(t, k.effaces - 0.3, 1.4, E.lin); poser($, 'efface', (tel ? 240 : 480) - 130 + p * 260 + Math.sin(t * 20) * 10, (tel ? 320 : 290) + p * 30, -20); vue(e, p > 0 && p < 1 ? 1 : 0); } },
    };
  };

  /* 10. À toi : la banque et ses trois réponses. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const ry = (i) => (tel ? 340 + i * 96 : 266 + i * 88), rw = tel ? 440 : 640, cx = tel ? 240 : 560;
    const court = ['Managed Agents + self_hosted', 'Managed Agents + vault', 'Agent SDK, chez elle'];
    const banque = ombre(90) + R(-72, -96, 144, 96, U('papier'), ct(4)) + F('M-86-94L0-138 86-94Z', U('or'), ct(4)) + [-48, -16, 16, 48].map((x) => R(x - 8, -88, 16, 74, '#d8c49a', ct(2.5))).join('') + R(-80, -14, 160, 14, U('acier'), ct(3)) + T(0, -101, 'BANQUE', { s: 20, f: INK, w: 900 });
    return {
      html: IN(tel ? 100 : 130, tel ? 236 : 222, k.banque - 0.2, K(0, 0, tel ? 0.9 : 1, banque), 'drop')
        + IN(tel ? 328 : 560, tel ? 160 : 122, k.banque, feuille(tel ? 270 : 640, tel ? 130 : 104) + T(0, tel ? -22 : -8, tel ? 'Une banque : un agent|qui manipule|des fichiers' : 'Une banque : un agent qui manipule des fichiers', { s: tel ? 22 : 27, f: INK, max: tel ? 250 : 610 }) + (tel ? '' : temps(k.histo, null, T(0, 32, 'L’historique ne sort jamais de chez elle', { s: 22, f: BX, w: 900 }))), 'pop')
        + (tel ? IN(240, 272, k.histo, chip('Historique : jamais hors de chez elle', RG, 20), 'stamp') : '')
        + items.map((it, i) => IN(cx, ry(i), it.a, R(-rw / 2, -36, rw, 72, VEL, `rx="16" stroke="${OR}" stroke-width="4"`) + C(-rw / 2 + 36, 0, 20, U('or'), ct(2.5)) + T(-rw / 2 + 36, 8, i + 1, { s: 22, f: INK, w: 900 }) + T(-rw / 2 + 74, 9, court[i], { s: tel ? 22 : 27, a: 'start', max: rw - 110 }), 'gauche')
          + (it.on != null ? IN(cx, ry(i), it.on, R(-rw / 2, -36, rw, 72, 'none', `rx="16" stroke="${VE}" stroke-width="8"`) + G(rw / 2 - 20, -30, ok(24)), 'stamp') : '')
          + (it.mal != null ? IN(cx + rw / 2 - 20, ry(i) - 30, i ? k.vault - 0.2 : k.tentante, ko(22), 'stamp') : '')).join('')
        + (tel ? '' : IN(130, sol, k.toi, K(0, 0, 0.75, pantin({ fils: false })), 'rise'))
        + IN(tel ? 240 : 560, tel ? 636 : 506, k.outils - 1, chip('La 1 : « hébergé » ne parle que des outils', RG, tel ? 19 : 21), 'pop', { z: k.vault - 0.3 })
        + IN(tel ? 240 : 560, tel ? 636 : 506, k.vault, chip('Le vault protège les clés, pas l’historique', OR, tel ? 19 : 21), 'pop', { z: k.dire - 0.2 })
        + IN(tel ? 240 : 560, tel ? 636 : 506, k.dire, chip(tel ? 'Même avec la 3, les questions au|modèle partent chez un fournisseur' : 'Même avec la 3, les questions au modèle partent chez un fournisseur', AZ, tel ? 19 : 20), 'stamp'),
    };
  };

  /* 11. À retenir : les trois questions de Léon, chacune avec son image. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const q = [['Qui fait tourner|la boucle ?', k.boucle, AZ, () => boucle(46)], ['Qui exécute|les outils ?', k.outils, OR, () => L('M-26 30L22-18', U('acier'), 16) + C(28, -26, 18, 'none', `stroke="${U('acier')}" stroke-width="12"`) + L('M-22-22L26 30', '#b4653a', 14) + R(-40, -44, 34, 22, U('acier'), `rx="5" ${ct(3)} transform="rotate(-45 -23 -33)"`)], ['Qui garde|l’historique ?', k.histo, VE, () => F('M-36-46h66v92h-66q-12-2-12-14v-64q0-12 12-14z', BX, ct(3.5)) + R(-24, -30, 42, 24, U('laiton'), ct(2))]];
    return {
      html: temps(0, k.boucle - 0.4, IN(tel ? 130 : 270, sol, k.auditeur - 0.2, perso2('expert', tel ? 170 : 220), 'gauche') + IN(tel ? 340 : 640, tel ? 250 : 200, k.rien - 0.2, ok(tel ? 60 : 72), 'stamp') + IN(cx, tel ? 120 : 100, k.rien, chip('Il n’a rien trouvé', VE, 26), 'pop', { z: k.avant - 0.2 })
          + IN(tel ? 350 : 660, sol, k.avant, perso2('albert', tel ? 150 : 200), 'droite') + IN(cx, tel ? 120 : 100, k.avant, chip(tel ? 'Avant de choisir :|trois questions' : 'Avant de choisir un logement : trois questions', OR, 24), 'pop')
          + IN(tel ? 240 : 850, sol, k.leon - 0.4, perso2('leon', tel ? 140 : 190), 'droite'))
        + q.map(([txt, a, c, ico], i) => { const x = tel ? cx : 180 + i * 300, y = tel ? 160 + i * 170 : 292, w = tel ? 430 : 276, h = tel ? 150 : 300; return IN(x, y, a - 0.3, R(-w / 2, -h / 2, w, h, VEL, `rx="20" stroke="${c}" stroke-width="5"`) + R(-w / 2, -h / 2, w, 10, U('or'), 'rx="5"') + G(tel ? -144 : 0, tel ? 4 : -40, ico()) + T(tel ? 60 : 0, tel ? -6 : 72, txt, { s: tel ? 27 : 28, max: tel ? 280 : 256 }), 'rise'); }).join(''),
    };
  };

  /* 12. Pour aller plus loin : trois affiches cliquables. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 440 : 760, h = tel ? 116 : 90;
    return {
      html: IN(W / 2, tel ? 130 : 108, 0, T(0, 8, 'Pour aller plus loin', { s: tel ? 34 : 44, f: OR, w: 900, max: W - 60 }), 'pop')
        + items.map((x, i) => IN(W / 2, (tel ? 260 : 206) + i * (tel ? 142 : 108), x.a || 0.2 + i * 0.2, `<a href="#/m/${x.vers}">${R(-w / 2, -h / 2, w, h, U('or'), `rx="16" ${ct(3)}`)}${R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, VEL, 'rx="10"')}${T(0, -h / 2 + 32, x.quoi, { s: 19, w: 600, f: MUT, max: w - 40 })}${T(0, -h / 2 + (tel && x.titre.length > 32 ? 58 : 66), tel && x.titre.length > 32 ? coupe(x.titre) : x.titre, { s: tel ? 22 : 27, max: w - 40 })}</a>`, i % 2 ? 'droite' : 'gauche')).join(''),
    };
  };

  /* La frise de velours en haut, et les deux rideaux qui se ferment puis s'ouvrent d'un plan à l'autre. */
  const dessus = ({ W, H, tel }) => {
    const pas = tel ? 80 : 96, cote = (m) => { const w = W / 2 + 30; return many(6, (i) => { const x = i * (w / 6), l = w / 6 + 12; return F(`M${x} -10H${x + l}C${x + l + 12} ${H * 0.4} ${x + l - 14} ${H * 0.6} ${x + l + 6} ${H + 10}H${x - 4}C${x - 14} ${H * 0.6} ${x + 12} ${H * 0.4} ${x} -10Z`, U('velours'), 'stroke="#22010a" stroke-width="2"'); }) + R(m < 0 ? w - 6 : 0, -10, 6, H + 20, U('or')); };
    return { html: `<g data-id="rg" opacity="0">${cote(-1)}</g><g data-id="rd" opacity="0">${cote(1)}</g>`
      + R(0, -4, W, 50, '#1a0418', 'opacity=".9"') + many(Math.ceil(W / pas), (i) => F(`M${i * pas} 44h${pas}v2q-${pas / 2} 18-${pas} 0z`, '#5c0a24') + L(`M${i * pas} 46q${pas / 2} 18 ${pas} 0`, U('or'), 3)) };
  };
  function passage({ p, W, avant, cur, clip, $ }) {
    const g = $?.('rg'), d = $?.('rd'); cur.style.opacity = '';
    clip.setAttribute('width', W + 400);
    if (!g) return;
    if (!avant) { vue(g, 0); vue(d, 0); return; }
    const f = p < 0.45 ? E.io(p / 0.45) : p > 0.55 ? 1 - E.io((p - 0.55) / 0.45) : 1, w = W / 2 + 30;
    avant.style.opacity = p < 0.5 ? '' : 0; cur.style.opacity = p < 0.5 ? 0 : '';
    vue(g, 1); vue(d, 1);
    g.setAttribute('transform', `translate(${n(-(1 - f) * w)} 0)`); d.setAttribute('transform', `translate(${n(W - f * w)} 0)`);
  }

  FM.films['sdk-managed-agents'] = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
