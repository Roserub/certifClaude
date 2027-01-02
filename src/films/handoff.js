/* « Passer la main sans perdre le service », film « le relais de nuit » : le stade de la page (projecteurs, piste rouge, tribunes, témoin d'aluminium, bipeur).
   L'idée qui revient : ce qu'on transmet est un témoin de relais ; il n'est passé que lorsque l'autre court avec. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko } = FM;
  const U = (id) => `url(#ho-f-${id})`;
  const AMBRE = '#ffb547', CY = '#6fe6f0', RO = '#ff6f8e', VE = '#7ee0a4', CR = '#fff4e0', VI = '#b9a6ff';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ho-f-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('ciel', ['#0a1238', '#232566', '#5a3a70', '#b87262']) + lg('piste', ['#b9503d', '#6a2232']) + lg('alu', ['#5b6782', '#f4f9ff', '#b7c3d8', '#6f7c99', '#a9b6cf'], 1, 0)
    + lg('rouge', ['#7a1430', '#ff6a6a', '#d22f48', '#701028'], 1, 0) + lg('cone', ['#fff0cc', '#b87262']) + lg('tableau', ['#141a4a', '#070a1c']) + lg('cuir', ['#35b3a2', '#0f4a48'], 1, 1) + lg('papier', ['#fffaf0', '#dccac2'])
    + lg('bois', ['#c98b52', '#6d3c20']) + lg('mer', ['#243a86', '#0a1236']) + lg('or', ['#fff6c4', '#ffcb45', '#c07f17']) + lg('metal', ['#d9d6f2', '#55508c'], 1, 0)
    + `<radialGradient id="ho-f-halo"><stop offset="0" stop-color="#fff2cc" stop-opacity=".55"/><stop offset="1" stop-color="#fff2cc" stop-opacity="0"/></radialGradient>`;

  /* ---------- Le stade ---------- */
  function mat(x, y, sol) {
    return F(`M${x} ${y}L${x - 120} ${sol}H${x + 90}Z`, U('cone'), 'opacity=".12"') + R(x - 4, y + 16, 8, sol - y - 16, '#121a48') + EL(x, y, 100, 62, U('halo'))
      + R(x - 40, y - 20, 80, 40, '#151d4e', 'rx="5" stroke="#3a4690" stroke-width="2"') + many(8, (i) => C(x - 27 + (i % 4) * 18, y - 8 + Math.floor(i / 4) * 17, 6, '#fff6da'));
  }
  function foule(W, y, rangs, graine = 41) {
    const h = des(graine), COUL = ['#ffd98a', '#9fdcff', '#ff9fc0', '#fff1dc', '#8d86d0'], tetes = COUL.map(() => '');
    let s = R(-10, y, W + 20, rangs * 18 + 14, '#1e1a4c') + R(-10, y - 3, W + 20, 5, '#6a63a8');
    for (let r = 0; r < rangs; r++) { const yy = y + 14 + r * 18; s += R(-10, yy + 8, W + 20, 4, '#37307a'); for (let x = (r % 2) * 9 + 6; x < W; x += 18) if (h() > 0.24) tetes[Math.floor(h() * 5)] += `M${x - 3.4} ${yy - 1}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0zM${x - 6} ${yy + 8}q6-11 12 0z`; }
    return s + tetes.map((d, i) => F(d, COUL[i], 'opacity=".42"')).join('') + many(Math.ceil(W / 200) + 1, (i) => L(`M${i * 200 + 60} ${y + 4}v${rangs * 18 + 6}`, '#15103a', 11));
  }
  function stade(W, H, sol, o = {}) {
    const h = des(o.graine || 5);
    return R(-10, -10, W + 20, H + 20, U('ciel')) + many(Math.round(W / 14), () => C(h() * W, h() * (sol - 130), 0.7 + h() * 1.4, '#fff', `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`))
      + mat(W * 0.07, sol - 190, sol) + mat(W * 0.93, sol - 230, sol) + foule(W, sol - 82, 4, o.graine || 41)
      + R(-10, sol - 2, W + 20, H - sol + 14, U('piste')) + L(`M0 ${sol}H${W}`, '#ffe6c8', 4) + [22, 56, 104, 168, 250].map((d, i) => (sol + d < H ? L(`M0 ${sol + d}H${W}`, '#fff3dc', 2 + i * 0.7, 'opacity=".55"') : '')).join('');
  }

  /* ---------- Les objets ---------- */
  /* Le témoin, couché, centré. */
  const temoin = (l = 120, e = 24) => K(0, 0, 1, R(-l / 2, -e / 2, l, e, U('alu'), `rx="${e / 3}" ${ct(3)}`) + [-0.4, 0, 0.4].map((k) => R(-l / 2 + l * (k + 0.5) - l * 0.06, -e / 2, l * 0.12, e, U('rouge'), `stroke="${O}" stroke-width="1.5"`)).join('') + L(`M${-l / 2 + 8} ${-e * 0.22}H${l / 2 - 8}`, '#fff', e * 0.12, 'opacity=".8"'));
  /* Le grand tableau d'affichage, centré. */
  const tableau = (w, h) => R(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, U('metal'), `rx="14" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('tableau'), 'rx="8"') + many(Math.floor(w / 24), (i) => C(-w / 2 + 16 + i * 24, -h / 2 + 7, 2.2, AMBRE, 'opacity=".5"') + C(-w / 2 + 16 + i * 24, h / 2 - 7, 2.2, AMBRE, 'opacity=".5"'));
  /* Le classeur ouvert, appuyé, centré. */
  const classeur = (w, h, corps = '') => EL(0, h / 2 + 8, w * 0.5, 10, '#12040a', 'opacity=".5"') + R(-w / 2 - 14, -h / 2 - 8, w + 28, h + 16, U('cuir'), `rx="14" ${ct(4)}`) + R(-w / 2, -h / 2, w, h, U('papier'), 'rx="6"') + many(4, (i) => C(-w / 2 - 6, -h / 2 + 24 + i * ((h - 48) / 3), 5, '#082624') + L(`M${-w / 2 - 7} ${-h / 2 + 24 + i * ((h - 48) / 3)}h16`, '#e4e2f6', 4)) + corps;
  const titreDoc = (y, txt, s = 26) => T(0, y, txt, { s, f: '#2b1c4a', p: 'font-family="monospace"' });
  /* Le banc de touche, le dessus à y = 0. */
  const banc = (w) => R(-w / 2 + 14, 8, 14, 52, U('metal'), ct(2)) + R(w / 2 - 28, 8, 14, 52, U('metal'), ct(2)) + R(-w / 2, -6, w, 18, U('bois'), `rx="6" ${ct(3)}`);
  const bipeur = (txt = '03:00') => R(-56, -32, 112, 64, '#3a58b8', `rx="12" ${ct(4)}`) + R(-44, -20, 88, 34, '#090717', 'rx="6"') + T(0, 6, txt, { s: 24, f: AMBRE, p: 'font-family="monospace"' }) + R(-34, -40, 26, 8, '#8b82d0', 'rx="3"');
  const ondes = (c = AMBRE) => L('M70-26q16 24 0 48M88-38q26 36 0 72M-70-26q-16 24 0 48M-88-38q-26 36 0 72', c, 5);
  const cle = (c = '#ffc83d') => C(-26, 0, 20, 'none', `stroke="${O}" stroke-width="15"`) + L('M-6 0h54M34 0v18M48 0v14', O, 16) + C(-26, 0, 20, 'none', `stroke="${c}" stroke-width="9"`) + L('M-6 0h54M34 0v18M48 0v14', c, 9);
  const cadenas = (c = '#a8a4d4') => L('M-14-4v-10a14 14 0 0 1 28 0v10', '#e9e4ff', 8) + R(-22, -6, 44, 34, c, `rx="7" ${ct(3.5)}`) + C(0, 8, 5, O) + L('M0 10v8', O, 4);
  /* Une page de consigne, centrée. */
  const page = (w, h) => R(-w / 2, -h / 2, w, h, U('papier'), `rx="10" ${ct(3.5)}`);
  const lignes = (x, y, l, q, p = 20) => many(q, (i) => L(`M${x} ${y + i * p}h${l - (i % 3) * l * 0.14}`, '#a898ba', 5));
  /* Une haie de la piste, pied en (0,0). */
  const haie = (w = 90, txt = '') => L(`M${-w / 2 + 8} 0v-46M${w / 2 - 8} 0v-46`, '#e9e4ff', 7) + R(-w / 2, -66, w, 24, '#fff4e0', `rx="4" ${ct(3)}`) + many(4, (i) => R(-w / 2 + 6 + i * (w / 4), -63, w / 9, 18, '#d22f48')) + (txt ? G(0, -88, chip(txt, CR, 19)) : '');
  /* Un carton de dossard numéroté. */
  const dossard = (num, c) => R(-26, -30, 52, 60, CR, `rx="8" ${ct(3.5)}`) + R(-26, -30, 52, 12, c, 'rx="4"') + T(0, 22, String(num), { s: 32, f: '#241040', w: 900 });
  const serveur = () => R(-52, -160, 104, 160, '#2a2f66', `rx="10" ${ct(3.5)}`) + many(5, (i) => R(-40, -146 + i * 28, 80, 20, '#0b0f2c', 'rx="4"') + C(-26, -136 + i * 28, 5, i % 2 ? VE : AMBRE));
  const qui = (x, y, h, a, q, nom, o = {}) => IN(x, y, a, perso(q, h) + (nom ? G(0, 8, plaque(nom, '', 19)) : ''), o.fx || 'rise', o);

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Trois heures du matin. */
  plans['Trois heures du matin'] = ({ k, W, H, tel }) => {
    const sol = tel ? 470 : 380, cx = W / 2;
    const sby = tel ? 140 : 128, sbw = tel ? 360 : 380;
    const score = IN(cx, sby, 0, tableau(sbw, 104) + T(0, 28, '03:00', { s: 82, f: AMBRE, p: 'font-family="monospace"' }), 'pop', { z: k.refuse - 0.3 })
      + IN(cx, sby, k.refuse - 0.2, tableau(sbw, 104) + T(0, -6, 'REFUS', { s: 30, f: RO }) + T(0, 34, 'une question sur deux', { s: 22 }), 'pop', { z: k.ouvre - 0.3 });
    const tickets = many(8, (i) => { const x = cx - 3.5 * (tel ? 54 : 70) + i * (tel ? 54 : 70), y = tel ? 250 : 232; return IN(x, y, k.refuse + i * 0.12, R(-22, -18, 44, 34, i % 2 ? '#5a1030' : CR, `rx="9" ${ct(3)}`) + F('M-10 16l-2 12 14-12z', i % 2 ? '#5a1030' : CR) + (i % 2 ? ko(12) : L('M-11-5h22M-11 5h14', '#8a6a9a', 4)), 'pop', { z: k.ouvre - 0.3 }); });
    const montagne = R(-96, -70, 192, 140, '#182058', `rx="16" stroke="${VI}" stroke-width="3"`) + F('M-96 52L-40-26L-14 8L18-40L96 52z', '#6a62ad') + F('M18-40L2-18 14-22 22-14 34-22zM-40-26l-12 17 10-4 8 7 8-6z', CR)
      + G(-64, -36, many(4, (i) => R(i * 11 - 2, 12 - (i + 1) * 7, 7, (i + 1) * 7, '#5a5a8a')) + L('M-6-18l44 36M38-18l-44 36', RO, 4)) + T(0, 66 - 4, 'sans réseau', { s: 20 });
    const bx = tel ? 332 : 470, by = tel ? 596 : 462;
    return {
      html: stade(W, H, sol) + score + tickets
        + IN(bx, by, 0, banc(tel ? 170 : 220) + `<g data-id="bip">${G(0, -40, bipeur())}<g data-id="ondes">${G(0, -40, ondes())}</g></g>`, 'rise', { z: k.ouvre - 0.2 })
        + qui(tel ? 100 : 220, tel ? 668 : 520, tel ? 190 : 230, 0, 'leon', 'Léon')
        + IN(tel ? 362 : 800, tel ? 360 : 290, k.albert, K(0, 0, tel ? 1.05 : 1.3, montagne + G(52, 54, perso('albert', 108))), 'droite', { z: k.ouvre - 0.2 })
        + IN(tel ? 240 : 560, tel ? 280 : 268, k.ouvre, classeur(tel ? 300 : 340, tel ? 300 : 320, titreDoc(tel ? -104 : -114, 'dossier d’Albert', 24) + L(`M${-120} ${tel ? -86 : -96}H120`, '#c2365a', 3)
            + `<g data-fx="pop" data-a="${k.ligne}">${T(0, -8, 'Tout fonctionne|bien.', { s: 34, f: '#a01c3c' })}</g>`), 'drop', { z: k.question - 0.2 })
        + IN(cx, tel ? 268 : 236, k.question, neon(0, 0, tel ? 'Que faut-il laisser|à celui qui prend|la suite ?' : 'Que faut-il laisser|à celui qui prend la suite ?', tel ? 36 : 46, AMBRE, { max: W - 40 }), 'pop')
        + IN(tel ? 300 : 560, tel ? 482 : 400, k.question + 0.3, AMB('bob', 10, 2.4, K(0, 0, 1, temoin(tel ? 200 : 300, tel ? 42 : 54), -14)), 'droite'),
      tick(t, $) {
        const b = $('bip'), o = $('ondes'), sonne = t >= k.sonne && t < k.albert;
        b?.setAttribute('transform', sonne ? `rotate(${n(Math.sin(t * 40) * 4)})` : ''); if (o) o.style.opacity = sonne ? 0.4 + 0.6 * Math.abs(Math.sin(t * 6)) : 0;
      },
    };
  };

  /* 2. L'équipage change au port. */
  plans['L’équipage change au port'] = ({ k, W, H, tel }) => {
    const mer = tel ? 520 : 400, h = des(3);
    const decor = R(-10, -10, W + 20, H + 20, U('ciel')) + many(50, () => C(h() * W, h() * 220, 0.8 + h() * 1.4, '#fff', 'opacity=".5"')) + mat(W * 0.08, tel ? 210 : 150, mer)
      + foule(W, mer - 60, 3, 9) + R(-10, mer, W + 20, H - mer + 10, U('mer')) + many(5, (i) => AMB('drift', 20 + i * 6, 60, L(`M-60 ${mer + 16 + i * 24}` + 'q15-8 30 0t30 0'.repeat(Math.ceil(W / 60) + 2), i % 2 ? '#ffb27a' : CY, 3, 'opacity=".3"'), i * 0.2));
    /* Le bateau, la ligne de pont à y = 0. */
    const l = tel ? 440 : 660, q = l / 2;
    const coque = F(`M${-q} 0H${q}L${q - 60} 78Q0 104 ${-q + 44} 78Z`, U('piste'), ct(4)) + L(`M${-q + 12} 22H${q - 18}`, CR, 7) + R(-q, -8, l, 14, U('bois'), `rx="6" ${ct(3)}`);
    const xm = tel ? -40 : -40, hm = tel ? 270 : 290;
    const mats = R(xm - 6, -hm, 12, hm, U('bois'), ct(3)) + F(`M${xm + 10} ${-hm + 10}L${xm + 10} -86L${xm + (tel ? 150 : 190)} -86Z`, U('papier'), ct(3.5)) + F(`M${xm - 10} ${-hm + 40}L${xm - 10} -96L${xm - (tel ? 110 : 150)} -96Z`, '#e9dccb', ct(3.5)) + F(`M${xm} ${-hm}h46l-14 14 14 14h-46z`, '#d22f48', ct(2.5));
    const moteur = R(-44, -46, 88, 46, U('metal'), `rx="10" ${ct(3.5)}`) + R(-28, -62, 56, 18, '#55508c', ct(3)) + C(-18, -22, 10, '#241b48') + C(18, -22, 10, '#241b48');
    const canot = F('M-52-26H52Q40 4 0 4T-52-26Z', '#e8753f', ct(3.5)) + L('M-46-26H46', CR, 6);
    const roue = C(0, -54, 30, 'none', `stroke="${O}" stroke-width="13"`) + C(0, -54, 30, 'none', 'stroke="#c98b52" stroke-width="7"') + many(8, (i) => L(`M0-54L${n(Math.cos((i * Math.PI) / 4) * 42)} ${n(-54 + Math.sin((i * Math.PI) / 4) * 42)}`, '#c98b52', 6)) + C(0, -54, 9, U('or'), ct(2)) + R(-7, -26, 14, 26, U('bois'), ct(2.5));
    const bx = W / 2, by = mer - (tel ? 2 : 6), rx = tel ? 152 : 232;
    const et = (x, y, a, txt, c) => IN(x, y, a, chip(txt, c, tel ? 20 : 22), 'pop', { z: k.barre - 0.5 });
    const mx = tel ? -150 : -256, cxb = tel ? -76 : -150;
    return {
      html: decor + `<g data-id="bateau">${G(bx, by, mats + coque + IN(mx, -6, k.moteur - 0.4, moteur, 'pop') + IN(cxb, -8, k.canots - 0.3, canot, 'pop') + G(rx, -6, roue)
          + `<g data-id="albert">${perso('albert', tel ? 180 : 200)}</g><g data-id="leon">${perso('leon', tel ? 180 : 200)}</g>`
          + DRAW(`M${xm + 34} -150q30 22 4 40t26 26`, '#d22f48', 7, k.voile, 0.6))}</g>`
        + IN(tel ? 240 : 330, tel ? 140 : 140, k.part, bulle(tel ? '« Tout va bien,|bonne chance »' : '« Tout va bien, bonne chance »', RO, 'g', tel ? 24 : 26), 'pop', { z: k.moteur - 0.3 })
        + IN(tel ? 350 : 600, tel ? 104 : 118, k.bonne, ko(30), 'stamp', { z: k.moteur - 0.3 })
        + et(bx + mx + (tel ? 12 : 0), by + 40, k.moteur, 'le moteur', AMBRE) + et(bx + cxb + (tel ? 20 : 30), by + (tel ? 88 : 60), k.canots, 'les canots', AMBRE) + et(tel ? 338 : 660, tel ? 170 : 180, k.voile, tel ? 'la voile qui|coince' : 'la voile qui coince', RO)
        + IN(W / 2, tel ? 132 : 116, k.barre, chip('Il laisse la barre…', CR, tel ? 24 : 28), 'rise', { z: k.systeme - 0.3 })
        + IN(W / 2, tel ? 194 : 176, k.bord, chip('… pendant qu’il est à bord', CY, tel ? 22 : 24), 'rise', { z: k.systeme - 0.3 })
        + IN(W / 2, tel ? 150 : 146, k.systeme, R(-(tel ? 216 : 250), -70, tel ? 432 : 500, 140, '#0d0a28', `rx="20" stroke="${AMBRE}" stroke-width="4"`) + `<g data-fx="stamp" data-a="${k.handoff - 0.2}">${neon(0, 8, 'Handoff', tel ? 66 : 74, AMBRE)}</g>` + T(0, 48, 'passer la main', { s: 24 }), 'pop'),
      tick(t, $) {
        $('bateau')?.setAttribute('transform', `translate(0 ${n(Math.sin(t * 1.6) * 3)})`);
        const p = pr(t, k.barre - 0.5, 1.2, E.io), a = $('albert'), l_ = $('leon');
        a?.setAttribute('transform', `translate(${n(lerp(rx - 4, rx - (tel ? 150 : 180), p))} -6)`);
        l_?.setAttribute('transform', `translate(${n(lerp(tel ? 20 : 20, rx - (tel ? 58 : 70), p))} -6)`); if (l_) l_.style.opacity = pr(t, k.moteur - 0.6, 0.4);
      },
    };
  };

  /* 3. Le test de la nuit : quatre réponses, une par couloir. */
  plans['Le test de la nuit'] = ({ k, W, H, tel }) => {
    const sol = tel ? 520 : 400, cx = W / 2;
    const titres = [['Normal ?', k.normal, CY], ['Que faire ?', k.faire, AMBRE], ['Qui décide ?', k.decide, VI], ['La clé ?', k.cles, RO]];
    const bandeau = titres.map(([t, a, c], i) => { const x = tel ? 124 + (i % 2) * 232 : 132 + i * 232, y = tel ? 94 + Math.floor(i / 2) * 56 : 100; const w = tel ? 220 : 220;
      return IN(x, y, k.quatre + i * 0.15, R(-w / 2, -24, w, 48, '#140f38', `rx="12" stroke="#5a5490" stroke-width="3"`) + `<g data-fx="fade" data-a="${a}">${R(-w / 2, -24, w, 48, '#140f38', `rx="12" stroke="${c}" stroke-width="5"`)}</g>` + G(-w / 2 + 26, 0, K(0, 0, 0.62, dossard(i + 1, c))) + T(22, 8, t, { s: 22, max: w - 66 }), 'drop', { z: k.casse - 0.2 }); }).join('');
    const zy = tel ? 370 : 262;
    /* Les cent demandes : quatre refus (ou un incendie). */
    const pas = tel ? 24 : 26, sieges = many(100, (i) => { const x = (i % (tel ? 10 : 20)) * pas, y = Math.floor(i / (tel ? 10 : 20)) * pas; return C(x, y, 9, i % 27 === 3 ? '#ff4f66' : '#8f89c8', ct(1.5)); });
    const gw = (tel ? 9 : 19) * pas, gh = (tel ? 9 : 4) * pas;
    const normal = IN(cx, tel ? 400 : 260, k.refus - 0.4, G(-gw / 2, -gh / 2, sieges) + G(0, -gh / 2 - 34, chip('4 refus sur 100', CY, 24)), 'pop', { z: k.faire - 0.2 })
      + IN(tel ? 132 : 270, tel ? 600 : 436, k.incendie, chip('Un incendie ?', RO, 24), 'stamp', { z: k.faire - 0.2 }) + IN(tel ? 348 : 690, tel ? 600 : 436, k.mardi, chip('Un mardi ordinaire ?', VE, tel ? 21 : 24), 'stamp', { z: k.faire - 0.2 });
    /* Que faire : trois haies. */
    const hx = tel ? [90, 240, 390] : [250, 480, 710];
    const runb = [['symptôme', k.symptome], ['vérification', k.verif], ['geste', k.geste]].map(([t, a], i) => IN(hx[i], tel ? 500 : 402, a, haie(tel ? 120 : 140, t), 'leve', { z: k.decide - 0.2 })).join('')
      + `<g data-fx="fade" data-a="${k.faire}" data-z="${k.decide - 0.2}"><g data-id="sauteur">${G(0, tel ? 660 : 500, perso('leon', tel ? 180 : 170))}</g></g>`
      + IN(cx, tel ? 240 : 178, k.faire, chip('Pas une théorie', CR, 24), 'pop', { z: k.runbook - 0.2 })
      + IN(cx, tel ? 240 : 190, k.runbook, neon(0, 10, 'Runbook', tel ? 58 : 68, AMBRE), 'stamp', { z: k.decide - 0.2 });
    const decide = IN(tel ? 240 : 330, tel ? 520 : 440, k.decide, perso('virginie', tel ? 200 : 210), 'rise', { z: k.cles - 0.2 })
      + IN(tel ? 240 : 620, tel ? 280 : 270, k.nom, R(-130, -56, 260, 112, CR, `rx="16" ${ct(4)}`) + R(-130, -56, 260, 34, '#7c5cff', 'rx="12"') + T(0, -31, 'DÉCIDE D’ARRÊTER', { s: 20 }) + T(0, 28, 'un nom', { s: 40, f: '#241040' }), 'stamp', { z: k.cles - 0.2 });
    const coffre = R(-110, -120, 220, 200, U('metal'), `rx="16" ${ct(4)}`) + R(-92, -102, 184, 164, '#353b68', `rx="10" ${ct(3)}`) + C(40, -20, 30, U('metal'), ct(3)) + L('M40-44v48M16-20h48', O, 6) + R(-100, 80, 30, 16, '#241b48') + R(70, 80, 30, 16, '#241b48');
    const cles = IN(tel ? 240 : 480, tel ? 370 : 290, k.cles, coffre + G(0, -146, chip('Où ?  le coffre, le service', CY, 22)), 'pop', { z: k.casse - 0.2 })
      + IN(tel ? 240 : 480, tel ? 556 : 440, k.endroit, chip('Écrire l’endroit', VE, 24), 'rise', { z: k.casse - 0.2 })
      + IN(tel ? 370 : 700, tel ? 460 : 300, k.jamais, G(0, 0, cle()) + G(6, 0, ko(28)) + G(0, 54, chip('jamais la clé', RO, 22)), 'stamp', { z: k.casse - 0.2 });
    const connu = IN(tel ? 240 : 360, tel ? 250 : 230, k.casse, classeur(tel ? 330 : 360, 220, titreDoc(-70, 'known issues') + L('M-130-52H130', '#c2365a', 3) + lignes(-120, -22, 200, 4, 30) + G(104, 40, K(0, 0, 1, chip('accepté', '#1f9d6a', 22, { fond: '#dff5e8', f: '#0c4a30' }), -12))), 'drop')
      + IN(tel ? 120 : 690, tel ? 560 : 450, k.casse + 0.3, haie(120) + G(0, -40, L('M-40 14L40-14', '#d22f48', 10)), 'rise')
      + IN(tel ? 340 : 830, tel ? 640 : 500, k.passera - 0.8, perso('leon', tel ? 170 : 210) + G(44, -(tel ? 150 : 190), neon(0, 0, '?', 52, AMBRE)), 'droite')
      + IN(tel ? 240 : 370, tel ? 420 : 480, k.passera, chip(tel ? 'Sinon : toute la nuit|à chercher' : 'Sinon : toute la nuit à chercher ce que tu savais', RO, 22), 'pop');
    return {
      html: stade(W, H, sol, { graine: 12 }) + bandeau
        + IN(tel ? 240 : 480, tel ? 300 : 252, k.test - 0.4, tableau(tel ? 340 : 400, 120) + T(0, 30, '03:00', { s: 84, f: AMBRE, p: 'font-family="monospace"' }), 'pop', { z: k.quatre - 0.2 })
        + IN(cx, tel ? 420 : 362, k.injoignable, chip('Toi : injoignable', RO, 26), 'stamp', { z: k.quatre - 0.2 })
        + IN(cx, tel ? 484 : 424, k.peut, chip(tel ? 'Que peut faire celui|qui ouvre ton dossier ?' : 'Que peut faire celui qui ouvre ton dossier ?', CR, 22), 'rise', { z: k.quatre - 0.2 })
        + IN(tel ? 120 : 170, tel ? 660 : 500, 0.5 + k.test - 0.5, perso('leon', tel ? 130 : 190), 'rise', { z: k.quatre - 0.2 })
        + normal + runb + decide + cles + connu,
      tick(t, $) { const g = $('sauteur'); if (g) { const p = cl((t - k.faire) / Math.max(1, k.decide - k.faire - 0.3)), x = lerp(tel ? 40 : 80, tel ? 440 : 860, p), saut = Math.max(0, ...hx.map((h_) => 1 - ((x - h_) / (tel ? 60 : 90)) ** 2)) * (tel ? 190 : 150); g.setAttribute('transform', `translate(${n(x)} ${n(-saut)})`); } },
    };
  };

  /* 4. La clé d'Albert. */
  plans['La clé d’Albert'] = ({ k, W, H, tel }) => {
    const sol = tel ? 540 : 410, cx = W / 2;
    const ax = tel ? 110 : 250, rx = tel ? 370 : 790, fy = tel ? 640 : 490, hp = tel ? 190 : 220;
    const albert = `<g data-id="al">${IN(ax, fy, k.piege - 0.3, perso('albert', hp) + G(0, 8, plaque('Albert', '', 19)), 'rise', { z: k.ordre - 0.2 })}</g>`;
    const robot = IN(rx, fy, 0, `<g data-id="rob">${perso('robot', tel ? 170 : 200)}</g>` + G(0, 8, plaque('L’assistant', '', 19)), 'rise', { z: k.ordre - 0.2 });
    const vieux = [tel ? 150 : 300, tel ? 380 : 270], neuf = [tel ? 330 : 540, tel ? 330 : 270];
    /* L'écriteau du compte de service : un casier qui appartient au système. */
    const casier = R(-100, -90, 200, 180, U('metal'), `rx="16" ${ct(4)}`) + R(-84, -74, 168, 148, '#0f4a48', `rx="10" ${ct(3)}`) + T(0, -46, 'au nom du|système', { s: 19, f: CR, max: 160 });
    const etapes = [['La nouvelle', 'en place', k.nouvelle, CY], ['L’ancienne', 'désactivée', k.ancienne, AMBRE], ['Vérifier', 'que tout passe', k.verifie, VI], ['Supprimer', 'l’ancienne', k.supprime, RO]];
    const pos = (i) => (tel ? [i % 2 ? 356 : 124, 230 + Math.floor(i / 2) * 210] : [132 + i * 232, 268]);
    const dessin = [G(0, -10, cle(CY)) + G(46, -34, ok(16)), G(-12, -6, K(0, 0, 0.9, cle('#a8a4d4'))) + G(44, -6, cadenas()), K(0, 0, 1, C(-8, -14, 28, '#dff6ff', `stroke="${O}" stroke-width="5"`) + L('M12 6l26 26', O, 12) + G(-8, -14, ok(16))), G(0, -8, K(0, 0, 0.8, cle('#7a6ea8'))) + G(28, -18, ko(20))];
    const chaine = etapes.map(([a, b, h_, c], i) => { const [x, y] = pos(i); return IN(x, y, h_, R(-104, -88, 208, 176, '#140f38', `rx="18" stroke="${c}" stroke-width="4"`) + G(-104 + 30, -88, K(0, 0, 0.7, dossard(i + 1, c))) + G(0, -18, dessin[i]) + T(0, 46, a, { s: 24 }) + T(0, 74, b, { s: 20, f: c }), 'drop'); }).join('');
    return {
      html: stade(W, H, sol, { graine: 22 }) + albert + robot
        + `<g data-id="lacet">${IN(vieux[0], vieux[1], k.piege, `<g data-id="cle">${cle()}</g>`, 'pop', { z: k.ordre - 0.2 })}</g>`
        + IN(tel ? 240 : 480, tel ? 124 : 112, k.change, chip(tel ? 'Albert change|d’entreprise' : 'Albert change d’entreprise', CR, 26), 'pop', { z: k.donne - 0.2 })
        + IN(tel ? 240 : 480, tel ? 196 : 176, k.ferme, chip('COMPTE FERMÉ', RO, 30), 'stamp', { z: k.nom - 0.2 })
        + IN(tel ? 370 : 790, tel ? 560 : 440, k.arrete, chip('À l’arrêt', RO, 26), 'stamp', { z: k.survit - 0.3 })
        + IN(vieux[0], vieux[1] - 66, k.nom, chip('Clé « Albert »', AMBRE, 22), 'pop', { z: k.donne })
        + IN(neuf[0], neuf[1], k.donne, casier, 'drop', { z: k.ordre - 0.2 })
        + IN(neuf[0], neuf[1] + 22, k.compte, cle(CY), 'pop', { z: k.ordre - 0.2 })
        + IN(tel ? 240 : 480, tel ? 130 : 112, k.donne, chip(tel ? 'La clé au bateau,|pas au capitaine' : 'La clé au bateau, pas au capitaine', AMBRE, 25), 'stamp', { z: k.service - 0.3 })
        + IN(tel ? 240 : 480, tel ? 130 : 112, k.service, neon(0, 10, 'Compte de service', tel ? 38 : 48, CY, { max: W - 40 }), 'stamp', { z: k.ordre - 0.2 })
        + IN(tel ? 240 : 480, tel ? 198 : 172, k.service + 0.4, chip('service account', CY, 22), 'pop', { z: k.ordre - 0.2 })
        + IN(cx, tel ? 490 : 420, k.survit, chip('Il survit aux départs', VE, 26), 'rise', { z: k.ordre - 0.2 })
        + IN(cx, tel ? 100 : 108, k.ordre - 0.1, chip('Changer dans l’ordre', CR, 28), 'pop') + chaine
        + IN(cx, tel ? 628 : 430, k.detruite, chip(tel ? 'désactivée,|pas détruite' : 'désactivée, pas détruite : on peut la réactiver', AMBRE, 22), 'rise', { z: k.verifie + 1.6 })
        + IN(tel ? 240 : 480, tel ? 628 : 490, k.ordre + 0.2, temoin(tel ? 220 : 340, 30), 'gauche', { z: k.detruite - 0.2 }),
      tick(t, $) {
        const part = pr(t, k.ferme - 0.6, Math.max(1, k.compte - k.ferme + 0.6), E.io), al = $('al'); if (al) { al.setAttribute('transform', `translate(${n(-part * (tel ? 150 : 330))} 0)`); al.style.opacity = 1 - pr(t, k.nom + 0.5, 0.6); }
        const mort = t >= k.arrete && t < k.survit - 0.3, r = $('rob'); if (r) { r.setAttribute('transform', mort ? `rotate(${n(12 * pr(t, k.arrete, 0.4))})` : ''); r.style.filter = mort ? 'grayscale(1) brightness(.55)' : ''; }
        const c = $('cle'); if (c) c.style.opacity = t < k.donne ? 1 : 1 - pr(t, k.donne, 0.6);
      },
    };
  };

  /* 5. Ce que tout le monde sait. */
  plans['Ce que tout le monde sait'] = ({ k, W, H, tel }) => {
    const sol = tel ? 520 : 400, cx = W / 2;
    /* a : la tribune sait, le carnet reste blanc. */
    const xs = tel ? [80, 240, 400] : [180, 480, 780];
    const sait = xs.map((x, i) => IN(x, tel ? 390 : 372, k.danger + i * 0.4, perso(['virginie', 'leon', 'albert'][i], tel ? 150 : 180) + G(0, -(tel ? 190 : 208), chip('je sais', CR, 20)), 'rise', { z: k.francais - 0.3 })).join('')
      + IN(cx, tel ? 128 : 112, k.danger, chip('Ce que tout le monde sait', AMBRE, tel ? 24 : 30), 'pop', { z: k.francais - 0.3 })
      + IN(cx, tel ? 530 : 440, k.ecrit - 0.6, page(tel ? 300 : 360, tel ? 130 : 116) + T(0, 10, 'personne ne l’écrit', { s: 24, f: '#8a6a9a' }), 'drop', { z: k.francais - 0.3 });
    /* b : le français, puis les Espagnols. */
    const langue = IN(tel ? 130 : 260, tel ? 240 : 250, k.francais, bulle('Bonjour !', CY, 'g', 32), 'pop', { z: k.relit - 0.2 })
      + IN(tel ? 130 : 260, tel ? 470 : 460, k.francais, perso('client', tel ? 180 : 190), 'rise', { z: k.relit - 0.2 })
      + IN(tel ? 350 : 700, tel ? 240 : 250, k.espagnols, bulle('¡Hola!', RO, 'd', 36), 'pop', { z: k.relit - 0.2 })
      + IN(tel ? 350 : 700, tel ? 470 : 460, k.espagnols - 0.4, perso('client', tel ? 180 : 190).replace('data-qui="client"', 'data-qui="client2"'), 'droite', { z: k.relit - 0.2 })
      + IN(cx, tel ? 130 : 120, k.francais, chip(tel ? '« Les clients écrivent|en français »' : '« Les clients écrivent en français »', CR, 26), 'pop', { z: k.relit - 0.2 })
      + IN(cx, tel ? 552 : 340, k.teste, chip('Jamais testé', RO, 30), 'stamp', { z: k.relit - 0.2 });
    /* c : la relecture : le tapis et le tampon « oui ». */
    const ty = tel ? 440 : 380, feuille = (i) => `<g data-id="rep${i}">${R(-34, -44, 68, 54, CR, `rx="6" ${ct(3)}`)}${lignes(-22, -30, 44, 3, 12)}<g data-id="oui${i}">${G(8, -8, K(0, 0, 1, chip('oui', '#1f9d6a', 22, { fond: '#dff5e8', f: '#0c4a30' }), -14))}</g></g>`;
    const relit = `<g data-fx="fade" data-a="${k.relit - 0.2}" data-z="${k.piece - 0.5}">${R(-10, ty + 10, W + 20, 30, '#2a2456', ct(3))}${many(Math.ceil(W / 60) + 1, (i) => C(i * 60, ty + 25, 11, U('metal'), ct(2)))}${G(tel ? 240 : 480, ty + 4, perso('employe', tel ? 150 : 180))}${many(6, (i) => G(0, ty, feuille(i)))}
      ${G(tel ? 330 : 580, ty - (tel ? 100 : 96), `<g data-id="tampon">${R(-14, -80, 28, 50, U('bois'), `rx="10" ${ct(3)}`)}${R(-40, -34, 80, 26, '#1f9d6a', `rx="6" ${ct(3.5)}`)}</g>`)}</g>`
      + IN(cx, tel ? 128 : 112, k.relit, chip(tel ? '« Quelqu’un relit|chaque réponse »' : '« Quelqu’un relit chaque réponse »', CR, 26), 'pop', { z: k.personne - 0.2 })
      + IN(tel ? 130 : 180, tel ? 250 : 226, k.deux, tableau(180, 96) + T(0, 10, '2 s', { s: 52, f: AMBRE }) + T(0, 36, 'par réponse', { s: 19 }), 'pop', { z: k.piece - 0.5 })
      + IN(tel ? 350 : 780, tel ? 250 : 226, k.oui, tableau(180, 96) + T(0, 10, '99 %', { s: 52, f: VE }) + T(0, 36, 'de oui', { s: 19 }), 'pop', { z: k.piece - 0.5 })
      + IN(cx, tel ? 550 : 480, k.personne, chip('Plus personne ne relit', RO, 28), 'stamp', { z: k.piece - 0.5 });
    /* d : devant chaque pièce, une condition et son signal. */
    const pieces = [['langue', 'les clients parlent|français'], ['relecture', 'quelqu’un lit|vraiment'], ['volume', 'le volume reste|celui prévu']];
    const py = (i) => (tel ? 262 + i * 128 : 286), px = (i) => (tel ? 240 : 170 + i * 310);
    const verif = pieces.map(([t, v], i) => IN(px(i), py(i), k.piece - 0.4 + i * 0.2, R(tel ? -200 : -140, tel ? -56 : -80, tel ? 400 : 280, tel ? 112 : 190, '#140f38', `rx="18" stroke="${VI}" stroke-width="4"`) + T(tel ? -130 : 0, tel ? 8 : -42, t, { s: tel ? 22 : 28, f: CY, max: tel ? 120 : 250 })
        + `<g data-fx="pop" data-a="${k.vrai + i * 0.35}">${T(tel ? 40 : 0, tel ? -4 : 10, v, { s: tel ? 20 : 24, max: tel ? 190 : 250 })}</g>` + `<g data-fx="drop" data-a="${k.avertira + i * 0.2}">${G(tel ? 168 : 0, tel ? -12 : 96, F('M-18 6q0-30 18-30t18 30z', '#ff4f66', ct(3)) + R(-22, 6, 44, 10, U('metal'), ct(2)) + AMB('flick', 0.9, 0.7, L('M-30-14l-14-8M30-14l14-8M0-32v-16', AMBRE, 5)))}</g>`, 'drop')).join('')
      + IN(cx, tel ? 128 : 118, k.piece, chip(tel ? 'Qu’est-ce qui doit|rester vrai ?' : 'Qu’est-ce qui doit rester vrai pour que ça marche ?', AMBRE, tel ? 26 : 28), 'stamp')
      + IN(cx, tel ? 650 : 456, k.ecris, chip('Écris-le', VE, 26), 'rise', { z: k.avertira })
      + IN(cx, tel ? 650 : 456, k.avertira, chip(tel ? 'Et le signal qui avertit' : 'Et choisis ce qui t’avertira si ça change', RO, 24), 'pop');
    return { html: stade(W, H, sol, { graine: 31 }) + sait + langue + relit + verif,
      tick(t, $) {
        for (let i = 0; i < 6; i++) { const g = $('rep' + i); if (!g) continue; const v = t < k.deux ? 60 : 190, x = (((t - k.relit) * v + i * ((W + 120) / 6)) % (W + 120) + W + 120) % (W + 120) - 60; g.setAttribute('transform', `translate(${n(x)} 0)`); const o = $('oui' + i); if (o) o.style.opacity = x > W / 2 && x < W - 40 ? 1 : 0; }
        const tp = $('tampon'); if (tp) tp.setAttribute('transform', `translate(0 ${n(Math.max(0, Math.sin(t * (t < k.deux ? 6 : 13))) * 36)})`);
      },
    };
  };

  /* 6. La recette exacte. */
  plans['La recette exacte'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 420, cx = W / 2;
    const items = [['le modèle', k.modele], ['la consigne', k.consigne], ['les outils', k.outils], ['les documents', k.documents], ['les réglages du cache', k.cache]];
    const recette = IN(cx, tel ? 350 : 292, k.recette, classeur(tel ? 340 : 400, 330, titreDoc(-118, 'release manifest') + L('M-160-98H160', '#c2365a', 3)
        + items.map(([t, a], i) => `<g data-fx="gauche" data-a="${a}">${R(-150, -76 + i * 46, 26, 26, '#fff', 'rx="5" stroke="#5a4a78" stroke-width="3"')}${L(`M-145 ${-63 + i * 46}l7 7l15-17`, '#1f9d6a', 5)}${T(-108, -55 + i * 46, t, { s: 25, f: '#2b1c4a', a: 'start', max: 270 })}</g>`).join('')), 'drop', { z: k.pourquoi - 0.2 });
    const arriere = IN(cx, tel ? 300 : 270, k.arriere - 0.4, DRAW(tel ? 'M190 60C190 -80 -190 -80 -190 60' : 'M280 40C280 -110 -280 -110 -280 40', AMBRE, 10, k.arriere, 1) + G(tel ? -190 : -280, 40, F('M-18 0L0 30L18 0z', AMBRE)) + temoin(tel ? 220 : 300, 40), 'pop', { z: k.recette - 0.2 })
      + IN(cx, tel ? 460 : 380, k.arriere + 0.6, chip('Où était l’arrière ?', CR, 28), 'rise', { z: k.recette - 0.2 });
    /* La consigne et le cache. */
    const pw = tel ? 300 : 330, px = tel ? 240 : 250, py = tel ? 300 : 300;
    const consigne = IN(px, py, k.pourquoi, page(pw, 270) + T(0, -104, 'la consigne', { s: 24, f: '#2b1c4a' })
        + `<g data-id="relu">${R(-pw / 2 + 14, -52, pw - 28, 170, '#ffb547', 'opacity=".4" rx="8"')}</g>` + lignes(-pw / 2 + 30, -30, pw - 60, 7, 22)
        + `<g data-fx="drop" data-a="${k.heure}">${R(-pw / 2 + 20, -86, pw - 40, 36, '#d22f48', `rx="8" ${ct(3)}`)}${T(0, -61, 'l’heure : 03:00', { s: 22 })}</g>`, 'gauche', { z: k.avec - 0.2 });
    const droite = (y) => (tel ? [240, y] : [690, y]);
    const ligne = (y, a, txt, c, z, s = 26) => IN(...droite(y), a, chip(txt, c, s), 'pop', { z });
    const etat = ligne(tel ? 480 : 170, k.casse, 'Rien ne casse', VE, k.reconnait - 0.2) + ligne(tel ? 540 : 240, k.bonnes, 'Les réponses sont bonnes', VE, k.reconnait - 0.2, 24)
      + IN(tel ? 420 : 880, tel ? 640 : 490, k.pourquoi, perso('robot', tel ? 120 : 150), 'rise', { z: k.avec - 0.2 })
      + ligne(tel ? 480 : 170, k.reconnait, tel ? 'Début non reconnu' : 'Claude ne reconnaît plus le début', RO, k.prix - 0.2, 24)
      + ligne(tel ? 540 : 240, k.relit, 'Il relit tout, à chaque fois', AMBRE, k.prix - 0.2, 24);
    const bx = tel ? 240 : 690, base = tel ? 640 : 396, bh = tel ? 120 : 220;
    const barre = (x, v, c, txt, nom, a) => IN(bx + x, base, a, R(-44, -bh * v, 88, bh * v, c, `rx="8" ${ct(3.5)}`) + T(0, -bh * v - 12, txt, { s: 28 }) + T(0, 28, nom, { s: 22 }), 'leve', { z: k.avec - 0.2 });
    const prix = barre(-80, 0.17, CY, '0,5 c', 'avant', k.prix - 0.3) + barre(80, 1, '#ff4f66', '2,9 c', 'après', k.prix + 0.5)
      + IN(tel ? 240 : 690, tel ? 428 : 116, k.six, chip('presque × 6', RO, 30), 'stamp', { z: k.avec - 0.2 })
      + IN(tel ? 100 : 500, tel ? 470 : 460, k.alarme, F('M-24 10q0-38 24-38t24 38z', '#77739a', ct(3)) + R(-30, 10, 60, 12, U('metal'), ct(2)) + G(0, 46, chip('aucune alarme', CR, 20)), 'pop', { z: k.avec - 0.2 });
    const diff = IN(cx, tel ? 270 : 240, k.avec, classeur(tel ? 340 : 420, 230, titreDoc(-72, 'la recette') + L('M-150-54H150', '#c2365a', 3) + T(-140, -18, 'modèle, outils, documents  ✓', { s: 20, f: '#2b1c4a', a: 'start', max: 280 })
        + `<g data-fx="fade" data-a="${k.bouge}">${R(-156, 4, 312, 40, '#ffd0d6', 'rx="8"')}${T(-140, 31, '+ l’heure dans la consigne', { s: 22, f: '#a01c3c', a: 'start', max: 280 })}</g>` + T(-140, 80, 'cache  ✓', { s: 20, f: '#2b1c4a', a: 'start' })), 'drop')
      + IN(tel ? 100 : 160, tel ? 650 : 500, k.avec, perso('leon', tel ? 170 : 220), 'rise')
      + IN(tel ? 240 : 760, tel ? 450 : 250, k.revient, K(0, 0, 1, L('M50 30A60 60 0 1 0-56-4', AMBRE, 16) + F('M-82-14l28 34 20-38z', AMBRE)), 'pop', { z: k.rollback - 0.2 })
      + IN(cx, tel ? 500 : 420, k.rollback - 0.1, neon(0, 10, 'Rollback', tel ? 60 : 72, AMBRE), 'stamp') + IN(cx, tel ? 550 : 472, k.rollback + 0.2, chip('revenir à la version d’avant', CR, 24), 'rise');
    return { html: stade(W, H, sol, { graine: 47 }) + arriere + recette + consigne + etat + prix + diff,
      tick(t, $) { const r = $('relu'); if (r) r.style.opacity = t >= k.relit ? 0.4 + 0.5 * Math.abs(Math.sin((t - k.relit) * 3)) : 0; },
    };
  };

  /* 7. Des pannes d'un autre genre. */
  plans['Des pannes d’un autre genre'] = ({ k, W, H, tel }) => {
    const sol = tel ? 540 : 410, cx = W / 2;
    const debut = IN(tel ? 210 : 420, tel ? 640 : 490, 0.2, perso('leon', tel ? 170 : 200), 'rise', { z: k.refuse - 0.3 }) + IN(tel ? 90 : 240, tel ? 500 : 440, 0, serveur() + G(0, 22, plaque('un serveur', '', 19)), 'rise', { z: k.refuse - 0.3 })
      + IN(tel ? 360 : 700, tel ? 500 : 440, k.autrement - 1.2, perso('robot', tel ? 190 : 220) + G(0, 22, plaque('Claude', '', 19)), 'droite', { z: k.refuse - 0.3 })
      + IN(tel ? 120 : 260, tel ? 280 : 220, k.serveur, C(0, 0, 40, '#1f9d6a', ct(4)) + L('M-18 4a20 20 0 1 0 8-18M-14-24v12h12', '#fff', 6) + G(0, 68, chip('redémarrer', VE, 22)), 'pop', { z: k.refuse - 0.3 })
      + IN(tel ? 360 : 700, tel ? 280 : 200, k.autrement, neon(0, 10, 'autrement', tel ? 40 : 52, RO), 'stamp', { z: k.refuse - 0.3 });
    const refus = IN(tel ? 110 : 180, tel ? 400 : 440, k.refuse - 0.2, perso('robot', tel ? 180 : 230) + G(60, -(tel ? 90 : 120), C(0, 0, 30, '#d22f48', ct(3.5)) + R(-16, -5, 32, 10, CR)), 'rise', { z: k.arrete - 0.2 })
      + IN(tel ? 330 : 480, tel ? 180 : 140, k.refusal, neon(0, 12, 'refusal', tel ? 52 : 66, RO), 'stamp', { z: k.arrete - 0.2 })
      + many(3, (i) => IN(tel ? 250 + i * 70 : 360 + i * 60, tel ? 270 : 230, k.refuse + i * 0.2, R(-26, -20, 52, 38, '#5a1030', `rx="9" ${ct(3)}`) + ko(12), 'pop', { z: k.change - 0.1 }))
      + IN(tel ? 320 : 620, tel ? 252 : 220, k.change, chip('Quelque chose a changé', CR, tel ? 20 : 24), 'pop', { z: k.arrete - 0.2 })
      + [['la consigne ?', k.consigne], ['le modèle ?', k.modele], ['les questions ?', k.questions]].map(([t, a], i) => IN(tel ? 340 : 400 + i * 220, tel ? 316 + i * 56 : 300, a, chip(t, AMBRE, tel ? 22 : 24), 'drop', { z: k.arrete - 0.2 })).join('')
      + IN(tel ? 240 : 620, tel ? 590 : 420, k.premier, R(-190, -40, 380, 80, U('cuir'), `rx="18" ${ct(4)}`) + T(0, -6, '1er geste', { s: 20, f: '#c9fff4' }) + T(0, 24, 'la version d’avant', { s: 28 }), 'stamp', { z: k.arrete - 0.2 });
    /* Le plafond. */
    const py = tel ? 230 : 160;
    const plafond = `<g data-fx="fade" data-a="${k.arrete - 0.2}" data-z="${k.agent - 0.2}">${many(tel ? 5 : 7, (i) => many(2 + (i % 3) + Math.floor(i / 2), (j) => EL((tel ? 60 : 100) + i * (tel ? 44 : 50), (tel ? 530 : 440) - j * 17, 22, 8, '#ffc83d', ct(2.5))))}</g>`
      + IN(tel ? 160 : 260, py + 40, k.arrete, R(-(tel ? 140 : 200), -12, tel ? 280 : 400, 24, '#d22f48', `rx="6" ${ct(3.5)}`) + many(8, (i) => R(-(tel ? 130 : 190) + i * (tel ? 35 : 50), -9, 16, 18, CR)) + G(0, -40, chip('plafond de dépense', RO, 22)), 'haut', { z: k.agent - 0.2 })
      + IN(cx, tel ? 122 : 100, k.arrete, chip('Tout s’arrête d’un coup ?', CR, 28), 'stamp', { z: k.agent - 0.2 })
      + IN(tel ? 390 : 590, tel ? 420 : 280, k.inutile, R(-64, -44, 128, 88, '#2a2456', `rx="16" ${ct(3.5)}`) + T(0, 10, '↻ × 10', { s: 30 }) + G(52, -36, ko(22)), 'pop', { z: k.agent - 0.2 })
      + IN(tel ? 240 : 750, tel ? 620 : 490, k.appelle, perso('virginie', tel ? 130 : 210), 'droite', { z: k.agent - 0.2 })
      + IN(tel ? 240 : 760, tel ? 690 : 190, k.appelle + 0.4, chip(tel ? 'Appeler qui peut le relever' : 'Appelle celui qui|peut le relever', VE, 22), 'rise', { z: k.agent - 0.2 });
    /* L'interrupteur. */
    const sx = tel ? 240 : 480, sy = tel ? 320 : 280;
    const inter = R(-66, -100, 132, 200, U('metal'), `rx="20" ${ct(4)}`) + R(-30, -70, 60, 140, '#1c1840', 'rx="30"') + `<g data-id="levier">${C(0, 0, 34, '#d22f48', ct(4))}</g>`;
    const interrupteur = IN(sx, sy, k.inter - 0.4, inter + G(0, 130, chip('interrupteur', AMBRE, 24)), 'pop')
      + IN(tel ? 110 : 190, tel ? 580 : 470, k.agent, perso('robot', tel ? 160 : 210), 'rise')
      + IN(cx, tel ? 130 : 112, k.seul, chip(tel ? 'Pour lui seul' : 'Un interrupteur pour lui seul', VE, 28), 'stamp', { z: k.partage - 0.2 })
      + IN(tel ? 370 : 760, tel ? 530 : 420, k.partage, R(-70, -20, 140, 70, '#7a3f2c', `rx="8" ${ct(4)}`) + R(-30, -70, 60, 48, U('tableau'), `rx="6" stroke="#c9d0f0" stroke-width="4"`) + T(0, -38, '€', { s: 30, f: VE }) + T(0, 26, 'la caisse', { s: 22 }), 'droite')
      + DRAW(tel ? `M150 600C230 660 320 640 370 590` : `M240 470C400 520 600 520 700 450`, RO, 8, k.partage + 0.5, 0.8)
      + IN(cx, tel ? 130 : 112, k.partage, chip('Compte partagé avec la caisse', RO, tel ? 22 : 28), 'pop')
      + IN(cx, tel ? 682 : 510, k.personne - 0.2, chip('Personne n’osera appuyer', RO, 26), 'stamp');
    return { html: stade(W, H, sol, { graine: 53 }) + debut + refus + plafond + interrupteur,
      tick(t, $) { $('levier')?.setAttribute('transform', `translate(0 ${n(lerp(-36, 36, pr(t, k.inter + 0.2, 0.4, E.back) - pr(t, k.partage - 0.1, 0.4)))})`); },
    };
  };

  /* 8. La pièce qui bloque : quatre scènes sur la piste. */
  plans['La pièce qui bloque'] = ({ k, W, H, tel }) => {
    const sol = tel ? 500 : 390, cx = W / 2;
    const quatre = [['une panne|la nuit', k.panne, RO, F('M-22 10q0-34 22-34t22 34z', '#ff4f66', ct(3)) + R(-28, 10, 56, 10, U('metal'), ct(2)) + L('M-34-12l-12-8M34-12l12-8M0-30v-14', AMBRE, 5)], ['une clé|à changer', k.cle, AMBRE, K(0, 0, 0.9, cle())], ['un modèle|à la retraite', k.retraite, CY, K(0, 24, 1, perso('robot', 78))], ['une phrase|à corriger', k.phrase, VI, R(-30, -34, 60, 68, CR, `rx="6" ${ct(3)}`) + lignes(-20, -18, 40, 4, 12) + L('M-22 6h40', '#d22f48', 5)]];
    const pos = (i) => (tel ? [i % 2 ? 356 : 124, 226 + Math.floor(i / 2) * 176] : [132 + i * 232, 220]);
    const cartes = quatre.map(([t, a, c, d], i) => { const [x, y] = pos(i); return IN(x, y, a, R(-104, -76, 208, 152, '#140f38', `rx="18" stroke="${c}" stroke-width="4"`) + G(0, -28, d) + T(0, 36, t, { s: 20, max: 192 }) + G(-76, -76, K(0, 0, 0.6, dossard(i + 1, c))), 'drop', { z: k.endroit - 0.3 }); }).join('');
    const lx = tel ? 70 : 100;
    const debut = IN(cx, tel ? 180 : 150, k.parfait - 0.6, classeur(tel ? 260 : 300, 130, titreDoc(-22, 'jamais parfait') + lignes(-100, 10, 190, 2, 22)), 'drop', { z: k.scenes - 0.2 })
      + IN(tel ? 240 : 260, tel ? 350 : 310, k.manque, chip('ce qui manque', CR, 28), 'pop', { z: k.scenes - 0.2 }) + IN(tel ? 340 : 360, tel ? 320 : 280, k.manque + 0.5, ko(24), 'stamp', { z: k.scenes - 0.2 })
      + IN(tel ? 240 : 700, tel ? 430 : 310, k.bloque, chip('ce qui bloque', RO, 34), 'stamp', { z: k.scenes - 0.2 });
    const manque = IN(cx, tel ? 240 : 240, k.endroit, R(-(tel ? 220 : 300), -90, tel ? 440 : 600, 180, '#0d0a28', `rx="22" stroke="${AMBRE}" stroke-width="4" stroke-dasharray="16 12"`) + T(0, -34, tel ? 'Il faut téléphoner|à Albert ?' : 'Il faut téléphoner à Albert ?', { s: 30 }) + `<g data-fx="stamp" data-a="${k.piece - 0.2}">${neon(0, tel ? 62 : 44, 'la pièce qui manque', tel ? 32 : 40, AMBRE, { max: tel ? 400 : 560 })}</g>`, 'pop', { z: k.schema - 0.3 })
      + IN(tel ? 360 : 760, tel ? 560 : 500, k.endroit + 0.4, G(0, -70, bipeur('Albert ?')) + AMB('flick', 0.8, 0.8, G(0, -70, ondes())), 'pop', { z: k.schema - 0.3 });
    const juge = IN(tel ? 240 : 280, tel ? 210 : 230, k.schema, R(-150, -90, 300, 180, U('papier'), `rx="12" ${ct(3.5)}`) + R(-110, -56, 70, 44, CY, ct(3)) + R(40, -56, 70, 44, AMBRE, ct(3)) + R(-35, 20, 70, 44, VI, ct(3)) + L('M-40-34H40M-75-12L-20 20M75-12L20 20', O, 4) + G(0, 120, chip('un plus joli schéma', CR, 22)), 'drop')
      + IN(tel ? 390 : 430, tel ? 140 : 140, k.code - 0.3, chip('on s’en passe', VE, 22), 'stamp')
      + IN(tel ? 240 : 690, tel ? 576 : 360, k.chiffre, perso('albert', tel ? 150 : 190) + G(0, -(tel ? 186 : 236), chip('un chiffre : ?', AMBRE, 24)), 'rise')
      + IN(tel ? 240 : 690, tel ? 650 : 440, k.non, chip('seulement dans sa tête : il bloque', RO, tel ? 21 : 24), 'stamp');
    return { html: stade(W, H, sol, { graine: 63 }) + debut + cartes + manque + juge
        + `<g data-id="coureur">${IN(0, tel ? 690 : 500, k.parfait - 0.8, perso('leon', tel ? 190 : 180) + G(tel ? 44 : 34, -(tel ? 112 : 110), temoin(tel ? 70 : 56, 16)), 'rise', { z: k.schema - 0.3 })}</g>`
        + IN(cx, tel ? 104 : 340, k.semblant, chip('Fais semblant d’être Léon, et avance', CY, tel ? 19 : 24), 'pop', { z: k.endroit - 0.3 }),
      tick(t, $) { const c = $('coureur'); if (c) { const p = pr(t, k.avance - 0.6, Math.max(1.4, k.endroit - k.avance + 0.6), E.io), x = lerp(tel ? 70 : 100, tel ? 250 : 560, p); c.setAttribute('transform', `translate(${n(x)} ${n(-Math.abs(Math.sin(p * 18)) * 8)})`); } },
    };
  };

  /* 9. Il prend la barre. */
  plans['Il prend la barre'] = ({ k, W, H, tel }) => {
    const sol = tel ? 520 : 390, cx = W / 2;
    const signe = IN(tel ? 240 : 480, tel ? 260 : 240, k.etape, classeur(tel ? 300 : 340, 220, titreDoc(-66, 'dossier de handoff') + lignes(-130, -36, 250, 3, 26) + L('M-130 70H130', '#5a4a78', 3) + DRAW('M-70 62q20-44 34-8t30-6q14-22 24 4t50-16', '#1c3aa8', 5, k.signe, 0.8)), 'drop', { z: k.signature - 0.3 })
      + IN(tel ? 100 : 180, tel ? 640 : 490, k.envoie, perso('albert', tel ? 160 : 210) + G(0, 6, plaque('Albert', '', 19)), 'rise', { z: k.assoit - 0.4 })
      + IN(tel ? 380 : 780, tel ? 640 : 490, k.signe, perso('leon', tel ? 160 : 210) + G(0, 6, plaque('Léon', '', 19)), 'rise', { z: k.assoit - 0.4 })
      + IN(cx, tel ? 440 : 420, k.fini, chip('C’est fini ?', AMBRE, 34), 'stamp', { z: k.signature - 0.3 });
    const roue = C(0, 0, 66, 'none', `stroke="${O}" stroke-width="24"`) + C(0, 0, 66, 'none', 'stroke="#c98b52" stroke-width="15"') + many(8, (i) => L(`M0 0L${n(Math.cos((i * Math.PI) / 4) * 94)} ${n(Math.sin((i * Math.PI) / 4) * 94)}`, '#c98b52', 12)) + C(0, 0, 18, U('or'), ct(3));
    const barre = IN(cx, tel ? 280 : 250, k.signature - 0.2, AMB('sway', 14, 3, roue), 'pop', { z: k.assoit - 0.3 }) + IN(cx, tel ? 440 : 400, k.signature, chip(tel ? 'Une signature n’apprend|pas à tenir une barre' : 'Une signature n’apprend pas à tenir une barre', RO, 24), 'rise', { z: k.assoit - 0.3 });
    /* Albert sur le banc, Léon fait les gestes. */
    const ax = tel ? 110 : 150, ay = tel ? 640 : 482;
    const assis = IN(ax, ay, k.assoit, G(0, -34, banc(tel ? 170 : 210)) + G(0, -14, perso('albert', tel ? 150 : 190)) + G(0, 34, plaque('Albert', '', 19)), 'gauche')
      + IN(tel ? 380 : 810, ay, k.retour - 1, perso('leon', tel ? 170 : 220) + G(0, 8, plaque('Léon', '', 19)), 'droite')
      + IN(cx, tel ? 108 : 108, k.touche, chip('Il ne touche plus à rien', CR, 26), 'pop', { z: k.retour - 0.2 });
    const gestes = [['le rollback', k.retour, VI, K(0, 0, 0.6, L('M50 30A60 60 0 1 0-56-4', AMBRE, 16) + F('M-82-14l28 34 20-38z', AMBRE))], ['les tests', k.tests, AMBRE, ok(26)], ['la clé', k.cle, CY, K(0, 0, 0.8, cle(CY))]];
    const g3 = gestes.map(([t, a, c, d], i) => { const x = tel ? 90 + i * 150 : 300 + i * 180, y = tel ? 250 : 232; return IN(x, y, a, R(tel ? -70 : -80, -72, tel ? 140 : 160, 144, '#140f38', `rx="18" stroke="${c}" stroke-width="4"`) + G(0, -20, d) + T(0, 36, t, { s: 22 }) + T(0, 62, 'par Léon', { s: 20, f: c }), 'drop', { z: k.hesite - 0.2 }); }).join('');
    const fin = IN(ax + (tel ? 60 : 70), ay - (tel ? 190 : 240), k.bouton, bulle(tel ? 'Je peux quand même|appuyer sur|un bouton ?' : 'Je peux quand même|appuyer sur un bouton ?', AMBRE, 'g', tel ? 20 : 22), 'pop', { z: k.hesite - 0.2 })
      + IN(tel ? 380 : 790, tel ? 390 : 230, k.non, bulle('Non.', RO, 'd', 40), 'stamp', { z: k.hesite - 0.2 })
      + IN(cx, tel ? 270 : 260, k.hesite, classeur(tel ? 300 : 320, 190, titreDoc(-56, 'le dossier') + lignes(-130, -30, 240, 3, 26) + `<g data-fx="gauche" data-a="${k.complete}">${R(-136, 44, 272, 34, '#dff5e8', 'rx="8"')}${T(0, 68, '+ ce qui manquait', { s: 22, f: '#0c4a30' })}</g>`), 'drop', { z: k.relais - 0.2 })
      + IN(tel ? 390 : 810, tel ? 420 : 210, k.hesite, neon(0, 0, '?', 70, AMBRE), 'pop', { z: k.complete })
      + IN(cx, tel ? 130 : 118, k.relais, chip('Le relais est passé…', AMBRE, tel ? 26 : 32), 'stamp')
      + IN(tel ? 300 : 500, tel ? 300 : 280, k.relais, AMB('bob', 8, 1.2, K(0, 0, 1, temoin(tel ? 200 : 280, tel ? 40 : 52), -20)), 'gauche')
      + IN(cx, tel ? 392 : 380, k.ennuie - 0.9, chip('… quand Albert s’ennuie', CR, tel ? 24 : 28), 'rise')
      + IN(ax + 62, ay - (tel ? 160 : 200), k.ennuie, AMB('bob', 5, 2, neon(0, 0, 'zzz', 40, VI)), 'pop');
    return { html: stade(W, H, sol, { graine: 71 }) + signe + barre + assis + g3 + fin };
  };

  /* 10. À toi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const opts = blocs.find((b) => b.t === 'question').options, sol = tel ? 560 : 420, cx = W / 2;
    const recu = [['le schéma', k.schema], ['les contacts', k.contacts], ['les pannes courantes', k.pannes], ['l’endroit des clés', k.cles]];
    const equipe = IN(cx, tel ? 320 : 290, k.equipe, classeur(tel ? 340 : 420, 340, titreDoc(-124, 'un agent à reprendre', 23) + L('M-160-104H160', '#c2365a', 3)
        + recu.map(([t, a], i) => `<g data-fx="gauche" data-a="${a}">${L(`M-145 ${-72 + i * 40}l7 7l15-17`, '#1f9d6a', 5)}${T(-108, -64 + i * 40, t, { s: 23, f: '#2b1c4a', a: 'start', max: 260 })}</g>`).join('')
        + `<g data-fx="drop" data-a="${k.ligne}">${R(-158, 88, 316, 68, '#ffe2a8', `rx="10" stroke="#c07f17" stroke-width="3"`)}${T(0, 116, 'qualité validée par le métier', { s: 20, f: '#5a3000', max: 300 })}<g data-fx="fade" data-a="${k.septembre}">${T(0, 143, 'en septembre', { s: 22, f: '#a01c3c' })}</g></g>`), 'drop', { z: k.demandes - 0.3 })
      + IN(cx, tel ? 104 : 98, k.toi, neon(0, 8, 'À toi', 40, AMBRE), 'pop', { z: k.arrete - 0.2 })
      + IN(cx, tel ? 588 : 494, k.arrete - 0.4, chip('Le modèle s’arrête dans 5 semaines', RO, tel ? 20 : 24), 'stamp', { z: k.demandes - 0.3 });
    const ry = (i) => (tel ? 284 + i * 110 : 220 + i * 86), rw = tel ? 444 : 700;
    const rangee = (o, i) => { const bon = o.on != null; return `<g ${bon ? '' : `data-id="faux${i}"`}>` + IN(cx, ry(i), o.a, R(-rw / 2, -36, rw, 72, '#140f38', `rx="16" stroke="${AMBRE}" stroke-width="3"`) + G(-rw / 2 + 36, 0, dossard(i + 1, [CY, VI, AMBRE][i])) + T(26, 9, o.txt.replace(/^\d\. /, ''), { s: tel ? 21 : 27, max: rw - 150 }), 'gauche', { z: k.juger - 0.3 }) + '</g>'
      + (bon ? IN(cx + rw / 2 - 34, ry(i), o.on, ok(28), 'stamp', { z: k.juger - 0.3 }) : IN(cx + rw / 2 - 34, ry(i), o.mal, ko(24), 'stamp', { z: k.juger - 0.3 })); };
    const question = IN(cx, tel ? 150 : 124, k.demandes - 0.2, tableau(tel ? 430 : 640, 96) + T(0, -6, 'Le modèle s’arrête dans 5 semaines.', { s: tel ? 20 : 24, f: AMBRE, max: tel ? 400 : 600 }) + T(0, 28, 'Que demandes-tu avant de signer ?', { s: tel ? 20 : 26, max: tel ? 400 : 600 }), 'pop', { z: k.juger - 0.3 });
    const pourquoi = IN(cx, tel ? 210 : 190, k.juger, chip('Il faudra juger un nouveau modèle', CY, tel ? 22 : 28), 'stamp', { z: k.dernier - 0.3 })
      + IN(cx, tel ? 370 : 320, k.juger + 0.5, R(-150, -46, 300, 92, '#ffe2a8', `rx="12" ${ct(3.5)}`) + T(0, 10, '« Validé en septembre »', { s: 24, f: '#5a3000', max: 280 }), 'drop', { z: k.dernier - 0.3 })
      + IN(cx, tel ? 500 : 420, k.relance, chip('Ça ne se relance pas', RO, 30), 'stamp', { z: k.dernier - 0.3 });
    const h = des(8), my = tel ? 500 : 390;
    const mer = `<g data-fx="fade" data-a="${k.dernier - 0.3}">${R(-10, -10, W + 20, H + 20, U('ciel'))}${many(40, () => C(h() * W, h() * 300, 0.8 + h() * 1.4, '#fff', 'opacity=".5"'))}${R(-10, my, W + 20, H - my + 10, U('mer'))}${many(6, (i) => AMB('drift', 30 + i * 8, 60, L(`M-60 ${my + 14 + i * 30}` + 'q15-14 30 0t30 0'.repeat(Math.ceil(W / 60) + 2), i % 2 ? '#ffb27a' : CY, 4, 'opacity=".4"'), i * 0.17))}
      ${G(cx, my, AMB('sway', 3, 3, F('M-170-40H170L130 30Q0 52-140 30Z', U('piste'), ct(4)) + R(-6, -230, 12, 190, U('bois'), ct(3)) + F('M10-220V-70H130Z', U('papier'), ct(3.5)) + G(-80, -44, perso('robot', 120))))}</g>`
      + IN(cx + (tel ? 120 : 200), tel ? 300 : 300, k.moteur, R(-44, -46, 88, 46, U('metal'), `rx="10" ${ct(3.5)}`) + R(-28, -62, 56, 18, '#55508c', ct(3)) + G(0, -96, neon(0, 0, '↻', 60, AMBRE)) + G(0, 30, chip('un autre moteur', AMBRE, 22)), 'drop')
      + IN(cx, tel ? 130 : 112, k.dernier, chip(tel ? '« Toujours le dernier » :|en pleine mer, sans regarder' : '« Toujours le dernier » : en pleine mer, sans regarder', RO, 24), 'stamp');
    return { html: stade(W, H, sol, { graine: 83 }) + equipe + question + opts.map(rangee).join('') + pourquoi + mer,
      tick(t, $) { for (let i = 0; i < 2; i++) { const g = $('faux' + i); if (g) g.style.opacity = 1 - 0.55 * pr(t, k.bonne, 0.5); } },
    };
  };

  /* 11. À retenir. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 520 : 390, cx = W / 2;
    const lune = (x, y) => C(x, y, 30, '#fff3dc') + C(x + 14, y - 9, 27, '#232566');
    const heure = (txt, a, z) => IN(cx, tel ? 130 : 112, a, tableau(220, 78) + T(0, 22, txt, { s: 60, f: AMBRE, p: 'font-family="monospace"' }), 'pop', { z });
    const nuit = heure('03:00', 0, k.dort - 0.3) + heure('03:12', k.dort - 0.2, k.retiens - 0.3)
      + IN(cx, tel ? 202 : 180, k.mois - 0.2, chip('un mois plus tard', VI, 22), 'pop', { z: k.carnet - 0.2 })
      + IN(tel ? 130 : 220, tel ? 636 : 490, 0, perso('leon', tel ? 190 : 240), 'rise', { z: k.dort - 0.3 })
      + IN(tel ? 340 : 600, tel ? 500 : 380, k.sonne - 0.8, `<g data-id="bip">${bipeur()}</g>` + AMB('flick', 0.8, 0.8, ondes()), 'pop', { z: k.carnet - 0.2 })
      + IN(tel ? 240 : 600, tel ? 350 : 310, k.carnet, classeur(tel ? 320 : 380, 220, titreDoc(-70, 'le carnet') + L('M-150-52H150', '#c2365a', 3)
          + `<g data-fx="gauche" data-a="${k.normal - 0.4}">${T(-140, -8, 'normal', { s: 24, f: '#2b1c4a', a: 'start' })}${T(140, -8, '4 sur 100', { s: 30, f: '#1f7a50', a: 'end' })}</g>`
          + `<g data-fx="gauche" data-a="${k.soir - 0.2}">${T(-140, 48, 'ce soir', { s: 24, f: '#2b1c4a', a: 'start' })}${T(140, 48, '50 sur 100', { s: 30, f: '#a01c3c', a: 'end' })}</g>`), 'drop', { z: k.dort - 0.3 })
      + IN(tel ? 350 : 600, tel ? 520 : 470, k.revient, chip('↶ version d’avant', AMBRE, 24), 'stamp', { z: k.dort - 0.3 })
      /* Il se rendort : le banc-lit. */
      + IN(cx, tel ? 470 : 400, k.dort - 0.2, R(-160, -30, 320, 90, '#7a3f2c', `rx="14" ${ct(4)}`) + G(-96, -34, K(0, 0, 0.5, perso('leon', 200).replace('data-qui="leon"', 'data-qui="dort"'), -70)) + R(-130, -46, 290, 70, '#d22f48', `rx="30" ${ct(4)}`) + L('M-100-20H130', CR, 5), 'pop', { z: k.retiens - 0.3 })
      + IN(tel ? 150 : 280, tel ? 380 : 300, k.dort, AMB('bob', 6, 2, neon(0, 0, 'zzz', 46, VI)), 'pop', { z: k.retiens - 0.3 })
      + IN(cx, tel ? 600 : 488, k.lundi - 0.3, chip('Albert l’apprendra lundi', CY, 24), 'rise', { z: k.retiens - 0.3 })
      + IN(tel ? 390 : 780, tel ? 240 : 190, k.dort - 0.2, lune(0, 0), 'fade', { z: k.retiens - 0.3 });
    const regle = [['ce qui est normal', k.ecris, CY], ['ce qu’il faut faire', k.faire, AMBRE], ['qui décide', k.decide, VI]];
    const carnet = IN(cx, tel ? 280 : 240, k.retiens, classeur(tel ? 330 : 400, 220, titreDoc(-68, 'Écris') + L('M-150-48H150', '#c2365a', 3)
        + regle.map(([t, a, c], i) => `<g data-fx="gauche" data-a="${a}">${R(-150, -30 + i * 46, 16, 34, c, ct(2))}${T(-116, -4 + i * 46, t, { s: 27, f: '#2b1c4a', a: 'start', max: 260 })}</g>`).join('')), 'drop');
    const passe = IN(cx, tel ? 440 : 390, k.gestes - 0.1, chip(tel ? 'Puis fais-lui faire|les gestes' : 'Puis fais faire les gestes à celui qui reprend', AMBRE, 26), 'stamp')
      + IN(tel ? 100 : 110, tel ? 650 : 510, k.gestes, perso('albert', tel ? 185 : 180), 'gauche') + IN(tel ? 390 : 850, tel ? 650 : 510, k.gestes, perso('leon', tel ? 185 : 180), 'droite')
      + `<g data-id="temoin" opacity="0">${temoin(tel ? 90 : 130, 24)}</g>`
      + IN(cx, tel ? 690 : 514, k.encore - 0.5, chip('pendant que tu es là', CR, 22), 'rise');
    return { html: stade(W, H, sol, { graine: 91 }) + nuit + carnet + passe,
      tick(t, $) {
        $('bip')?.setAttribute('transform', t < k.carnet ? `rotate(${n(Math.sin(t * 40) * 4)})` : '');
        const g = $('temoin'); if (g) { const p = pr(t, k.gestes + 0.4, 2, E.io), x = lerp(tel ? 150 : 170, tel ? 344 : 790, p), y = tel ? 570 : 450; g.setAttribute('transform', `translate(${n(x)} ${n(y - Math.sin(p * Math.PI) * 30)}) rotate(-18)`); g.style.opacity = t > k.gestes + 0.2 ? 1 : 0; }
      },
    };
  };

  /* 12. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760, sol = tel ? 560 : 430;
    return {
      html: stade(W, H, sol, { graine: 97 }) + IN(W / 2, tel ? 140 : 100, 0, neon(0, 12, 'Pour aller plus loin', tel ? 34 : 44, AMBRE, { max: W - 30 }), 'pop')
        + items.map((x, i) => { const c = [VI, RO, CY][i]; const dessin = i === 0 ? L('M-14 14L14-18M-14 14l4-12 8 8z', CR, 7) : i === 1 ? R(-13, -22, 26, 44, 'none', `rx="6" stroke="${RO}" stroke-width="5"`) + L('M-4 14h8', CR, 4) : C(0, 6, 22, 'none', `stroke="${CY}" stroke-width="7" stroke-dasharray="70 140" transform="rotate(180 0 6)"`) + L('M0 6l12-18', CR, 5);
          return IN(W / 2, (tel ? 270 : 200) + i * (tel ? 120 : 100), x.a, `<a href="#/m/${x.vers}">${R(-w / 2, -44, w, 88, '#140f38', `rx="20" stroke="${c}" stroke-width="4"`)}${G(-w / 2 + 40, 0, dessin)}${T(28, tel && x.titre.length > 30 ? -14 : -8, x.quoi, { s: 24, f: c, max: w - 110 })}${(tel && x.titre.length > 30 ? T(28, 16, x.titre.replace(' et boucle', '|et boucle'), { s: 19, w: 650, max: w - 100 }) : T(28, 24, x.titre, { s: 19, w: 650, max: w - 100 }))}</a>`, 'gauche'); }).join('')
        + IN(W / 2, tel ? 660 : 490, 0.3, AMB('bob', 6, 2.2, temoin(tel ? 200 : 260, 34)), 'droite'),
    };
  };

  /* Le passage : un témoin file d'un bord à l'autre et découvre la scène suivante. */
  const dessus = () => ({ html: `<linearGradient id="ho-f-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#0a1030" stop-opacity=".92"/><stop offset="1" stop-color="#0a1030" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="100%" height="66" fill="url(#ho-f-voile)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-40, W + 260, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-14, 0, 14, H, CR, 'opacity=".9"') + R(-44, 0, 30, H, AMBRE, 'opacity=".25"') + G(-100, H - 90, temoin(190, 40) + L('M-120-14h-90M-120 14h-60', CR, 6, 'opacity=".6"')); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['handoff'] = { defs, plans, dessus, passage, dur: 0.85 };
})();
