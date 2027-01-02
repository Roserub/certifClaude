/* « Fiabilité d'un service Claude », film « l'aire de largage au crépuscule » : le ciel du soir de la page, l'avion cargo, les parachutes,
   les caisses cerclées de fer, la cible et le fanion. L'idée qui revient : un appel est un colis qu'on largue ; il s'écrase, arrive coupé,
   ou se pose ; la clé peinte sur la caisse empêche de payer deux fois, et le parachute de secours est le fallback. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, ok, ko, piece } = FM;
  const U = (id) => `url(#fi2-${id})`;
  const TU = '#49c9b6', CR = '#fff3dc', OR = '#ffb25e', JA = '#ffd56e', RG = '#ff5c74', VE = '#5fe0a0', VI = '#b9a2ff', NU = '#1d1340';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="fi2-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('ciel', ['#121c48', '#2b3f82', '#6a5f9c', '#c9808a', '#f3b488']) + lg('sol', ['#3f6b62', '#1f3a45', '#121f30']) + lg('bois', ['#f2c186', '#c98a4e']) + lg('flanc', ['#a86c3a', '#6e4023'])
    + lg('dessus', ['#ffe0ac', '#e8ad6c']) + lg('avion', ['#fbf6ff', '#c3bbdc', '#6d649c']) + lg('ecran', ['#1c2c63', '#0a1030']) + lg('voile', ['#121c48', '#121c48'])
    + `<linearGradient id="fi2-haut" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#0d1436" stop-opacity=".9"/><stop offset="1" stop-color="#0d1436" stop-opacity="0"/></linearGradient>`;

  /* ---------- Les objets de l'aire ---------- */
  const ombre = (x, y, rx, ry = 9) => EL(x, y, rx, ry, '#140b28', 'opacity=".4"');
  /* La caisse cerclée de fer, base en (0,0), 100 × 82 environ. L'étiquette porte « tag ». */
  const caisse = (tag = '', o = {}) => {
    const fer = (x) => R(x, -74, 11, 74, '#3d3f5c', ct(2)) + C(x + 5.5, -64, 2.4, '#d7dbf4') + C(x + 5.5, -10, 2.4, '#d7dbf4');
    const l = Math.max(44, Math.min(o.l || 90, tag.length * (o.s || 20) * 0.58 + 14));
    return F('M50-74L66-86V-12L50 0Z', U('flanc'), ct(3)) + F('M-50-74L-34-86H66L50-74Z', U('dessus'), ct(3)) + R(-50, -74, 100, 74, U('bois'), ct(3)) + L('M-48-50H48M-48-25H48', '#8d5730', 2.5) + fer(-40) + fer(29)
      + (tag ? R(-l / 2, -58, l, 34, '#fff4da', `rx="5" ${ct(2.5)}`) + T(0, -34, tag, { s: o.s || 20, f: '#3a2044', w: 900, max: l - 8 }) : '');
  };
  /* La voile, ourlet en (0,0), rayée de deux couleurs. */
  const voile = (r = 74, a = TU, b = CR) => {
    const h = r * 0.82, x = (i) => -r + (i * r) / 3;
    const dome = (f) => F(`M${-r} 0C${-r} ${-h * 1.3} ${r} ${-h * 1.3} ${r} 0${many(6, (i) => `Q${n(x(6 - i) - r / 6)} ${-h * 0.18} ${n(x(5 - i))} 0`)}Z`, f, ct(3));
    return dome(a) + [1, 3, 5].map((i) => F(`M0 ${n(-h * 0.98)}Q${n(x(i) * 0.9)} ${n(-h * 0.8)} ${n(x(i))} 0Q${n(x(i) + r / 6)} ${n(-h * 0.18)} ${n(x(i + 1))} 0Q${n(x(i + 1) * 0.9)} ${n(-h * 0.8)} 0 ${n(-h * 0.98)}Z`, b)).join('') + dome('none') + L(`M${-r * 0.7} ${-h * 0.42}Q${-r * 0.45} ${-h * 0.82} ${-r * 0.1} ${-h * 0.88}`, '#fff', 3, 'opacity=".5"');
  };
  const suspentes = (r, bas = 70) => [-1, -0.66, -0.33, 0.33, 0.66, 1].map((u) => L(`M${n(u * r)} 0L0 ${bas}`, '#fff3dc', 1.6, 'opacity=".85"')).join('');
  /* Un colis sous sa voile, le bas de la caisse en (0,0). */
  const saut = (tag = '', o = {}) => G(0, -148, suspentes(o.r || 72, 66) + voile(o.r || 72, o.a || TU, o.b || CR)) + caisse(tag, o);
  /* Le petit colis des foules. */
  const mini = (c = TU) => G(0, -40, suspentes(22, 22) + voile(22, c)) + R(-10, -18, 20, 18, U('bois'), ct(2));
  /* La caisse défoncée et sa toile à plat. */
  const epave = () => ombre(0, 2, 80) + F('M-92 0C-84-38-50-52-24-40L-16-20 0-30 8 0Z', '#1d8a84', ct(3)) + L('M-70-4C-48-26-26-20-6-30', CR, 2) + K(22, -2, 0.62, caisse(), 16) + F('M2 0l22-22 10 14 18-8-4 16z', '#3b1f1a');
  /* La cible de toile au sol. */
  const cible = (r = 100) => ombre(0, 6, r * 1.05, r * 0.2) + [[1, CR], [0.76, '#1d8a84'], [0.52, CR], [0.28, '#c9463f']].map(([k, c]) => EL(0, 0, r * k, r * k * 0.2, c, `stroke="${O}" stroke-width="2"`)).join('');
  const fanion = (c = '#1f9a78', signe = true) => R(-4, -130, 8, 130, '#c98d4e', ct(2.5)) + C(0, -134, 6, JA, ct(2)) + AMB('sway', 2, 2.4, F('M-4-128q-20-9-40 0t-32-2l10 24-10 24q13 9 31 2t41 0z', c, ct(3)) + (signe ? L('M-52-106l9 10 18-21', CR, 6) : ''));
  /* L'avion cargo, centre en (0,0), nez à gauche. */
  const avion = (s = 1) => K(0, 0, s, F('M50-10L92-70h22l-10 62z', U('avion'), ct(3)) + F('M-110 4C-110-16-86-26-60-28H54L124-16q14 4 4 10L80 6 60 20q-10 6-26 6H-70C-96 26-110 16-110 4Z', U('avion'), ct(3)) + F('M-104-6q8-16 30-18l6 2-2 14z', '#27406e', ct(2.5))
    + L('M-108 8C-50 16 30 12 124-12', '#d8435a', 5) + many(3, (i) => C(-40 + i * 22, -6, 4.5, '#27406e', 'stroke="#fff" stroke-width="1.5"')) + F('M-40-30q6-12 24-11l60 3 44 8q6 8-4 8l-120-1z', '#a99fd0', ct(3))
    + AMB('flick', 0.6, 0.25, EL(-46, -26, 4, 24, '#fff', 'opacity=".45"')) + C(110, -70, 4, RG));
  /* Un panneau sur son mât, le pied en (0,0). */
  const panneau = (txt, c, w = 180, h = 80, hp = 90, s = 30) => ombre(0, 2, 34, 7) + R(-6, -hp, 12, hp, '#4b4170', ct(2.5)) + R(-w / 2, -hp - h, w, h, '#2a1a3c', `rx="14" stroke="${c}" stroke-width="5"`) + T(0, -hp - h / 2 + s * 0.36 - (String(txt).split('|').length - 1) * s * 0.6, txt, { s, f: c === CR ? '#fff' : c, w: 900, max: w - 22 });
  /* Une fiche de papier kraft, centrée. */
  const fiche = (w, h, c = '#fff4da') => R(-w / 2 + 4, -h / 2 + 6, w, h, '#140b28', 'rx="10" opacity=".35"') + R(-w / 2, -h / 2, w, h, c, `rx="10" ${ct(3)}`);
  /* Un écran de radio, centré. */
  const ecran = (w, h, c = TU) => R(-w / 2 - 9, -h / 2 - 9, w + 18, h + 18, '#4b4170', `rx="16" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('ecran'), `rx="9" stroke="${c}" stroke-width="3"`) + C(w / 2 - 14, -h / 2 + 14, 5, c);
  /* Le grand mot officiel sur sa toile de parachute. */
  const terme = (mot, sous, c, l) => R(-l / 2, -50, l, 104, '#15102f', `rx="18" stroke="${c}" stroke-width="4"`) + neon(0, -4, mot, 40, c, { max: l - 30 }) + T(0, 36, sous, { s: 20, w: 600, f: '#f1e6ff', max: l - 24 });
  const ph = (a, z, h) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${h}</g>`;
  const mob = (id, h) => `<g data-id="${id}" opacity="0">${h}</g>`;
  const pose = ($, id, x, y, s = 1, o = 1, r = 0) => { const g = $(id); if (!g) return; g.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${n(s)})${r ? ` rotate(${n(r)})` : ''}`); g.style.opacity = o; };

  /* Le ciel du soir, les monts et l'aire. « sol » : la ligne d'horizon. */
  function terre(W, H, sol, o = {}) {
    const h = des(o.g || 31);
    const etoiles = many(Math.round(W / 22), () => C(h() * W, h() * sol * 0.4, 0.7 + h() * 1.2, '#fff', 'opacity=".55"'));
    const nuage = (x, y, s, ph_) => G(x, y, AMB('drift', 12, 340, K(0, 0, s, F('M-90 20q-6-34 30-34q6-40 52-32q24-34 60-8q40-6 44 32q36 4 28 42Z', '#f6c3b4', 'opacity=".3"')), ph_));
    const monts = F(`M-20 ${sol}V${sol - 70}L${W * 0.14} ${sol - 130} ${W * 0.27} ${sol - 60} ${W * 0.42} ${sol - 108} ${W * 0.6} ${sol - 50} ${W * 0.76} ${sol - 134} ${W * 0.9} ${sol - 66} ${W + 20} ${sol - 112}V${sol}Z`, '#7a5a8c')
      + F(`M-20 ${sol - 30}Q${W * 0.25} ${sol - 80} ${W * 0.5} ${sol - 34}T${W + 20} ${sol - 50}V${sol + 10}H-20Z`, '#4d4670');
    return R(-10, -10, W + 20, sol + 30, U('ciel')) + etoiles + nuage(W * 0.16, sol * 0.4, 0.8, 0.1) + nuage(W * 0.8, sol * 0.52, 1.05, 0.55) + monts
      + F(`M-20 ${sol}Q${W / 2} ${sol - 22} ${W + 20} ${sol}V${H + 20}H-20Z`, U('sol')) + L(`M-20 ${sol}Q${W / 2} ${sol - 22} ${W + 20} ${sol}`, '#a7d3a8', 2.5, 'opacity=".6"')
      + many(22, () => { const x = h() * W, y = sol + 14 + h() * (H - sol - 20); return L(`M${n(x)} ${n(y)}l4-9 3 9 4-7`, '#7fb58f', 2, 'opacity=".4"'); });
  }

  const plans = {};

  /* 1. Samedi : Albert largue sans attendre, mille clients aussi. */
  plans['Le samedi de la raclette party'] = ({ k, W, H, tel }) => {
    const sol = tel ? 540 : 420;
    const px = tel ? 330 : 730, albert = tel ? [84, 676] : [128, 514];
    const palace = R(-110, -130, 220, 130, '#8a4a34', ct(4)) + F('M-130-126L0-196 130-126Z', '#c9463f', ct(4)) + L('M-100-90H100M-100-45H100', '#6e3626', 3) + R(-28, -70, 56, 70, '#3a1a30', ct(3))
      + [-70, 70].map((x) => R(x - 22, -78, 44, 36, JA, ct(3)) + L(`M${x} -78v36M${x - 22} -60h44`, '#8a5a10', 3)).join('') + R(-105, -126, 210, 32, CR, `rx="8" ${ct(3)}`) + T(0, -103, 'Raclette Palace', { s: 21, f: '#7a2436', w: 900, max: 196 });
    const N = 30, h = des(8), foule = Array.from({ length: N }, () => ({ x: h(), d: h() * 1.8, v: 0.9 + h() * 0.7, c: [TU, '#e86a8a', JA, VI][Math.floor(h() * 4)] }));
    return {
      html: terre(W, H, sol) + G(tel ? 360 : 770, tel ? 150 : 130, AMB('bob', 6, 3, avion(tel ? 0.7 : 0.9)))
        + IN(px, sol + 24, 0, palace, 'rise')
        + IN(tel ? 110 : 160, tel ? 150 : 130, k.samedi, chip(tel ? 'Samedi, 11 h|raclette party' : 'Samedi, 11 h : raclette party', JA, 22), 'drop', { z: k.mille })
        + IN(tel ? 240 : px, tel ? 226 : sol - 220, k.assistant, chip('L’assistant ne répond plus', RG, tel ? 20 : 24), 'stamp', { z: k.mille })
        + many(6, (i) => mob('e' + i, K(0, 0, tel ? 0.65 : 0.85, epave())))
        + many(6, (i) => mob('s' + i, K(0, 0, tel ? 0.65 : 0.85, saut())))
        + IN(albert[0], albert[1], k.samedi + 0.5, perso('albert', tel ? 180 : 250) + G(0, 6, plaque('Albert', '', 19)), 'rise', { z: k.alors })
        + IN(tel ? 130 : 250, tel ? 318 : 300, k.reessaie, chip(tel ? 'On réessaie|tout de suite !' : 'On réessaie tout de suite !', JA, 22), 'pop', { z: k.mille })
        + ph(k.mille - 0.2, k.alors, many(N, (i) => mob('f' + i, mini(foule[i].c))))
        + IN(W / 2, tel ? 110 : 96, k.mille, chip('1 000 clients en même temps', RG, tel ? 22 : 28), 'stamp', { z: k.alors })
        + ph(k.double - 0.6, k.alors, G(W / 2, tel ? 340 : 240, fiche(tel ? 440 : 560, 150, '#15102f') + T(tel ? -206 : -260, -30, 'Panne prévue', { s: 20, a: 'start' }) + R(tel ? -206 : -260, -18, tel ? 190 : 240, 22, TU, 'rx="8"')
          + T(tel ? -206 : -260, 34, 'Avec les rappels en boucle', { s: 20, a: 'start', f: '#ffb3c0' }) + mob('barre', R(0, 0, tel ? 380 : 480, 22, RG, 'rx="8"')) + IN(tel ? 150 : 200, -22, k.double, neon(0, 0, '× 2', 46, JA), 'stamp')))
        + ph(k.alors, null, R(0, 0, W, H, '#0d1030', 'opacity=".55"'))
        + IN(W / 2, tel ? 244 : 320, k.alors, K(0, 0, tel ? 1 : 1.15, AMB('sway', 4, 3, saut('?', { s: 34 }))), 'haut', { d: 1 })
        + IN(W / 2, tel ? 360 : 430, k.rappeler, neon(0, 0, tel ? 'Faut-il|rappeler ?' : 'Faut-il rappeler ?', tel ? 56 : 66, JA, { max: W - 50 }), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 6; i++) {
          const a = k.reessaie + 0.2 + i * 0.75, p = pr(t, a, 0.9, E.lin), x0 = albert[0] + 60, y0 = albert[1] - 130, x1 = px - 150 + ((i * 53) % 170) - (tel ? 0 : 40), y1 = sol + 60 + (i % 3) * 14;
          pose($, 's' + i, lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * (tel ? 170 : 190), 1, t > a && p < 1 && t < k.alors ? 1 : 0);
          pose($, 'e' + i, x1, y1, 1, p >= 1 && t < k.alors ? 1 : 0);
        }
        for (let i = 0; i < N; i++) {
          const q = foule[i], u = Math.max(0, t - k.mille + 0.2 - q.d) / (2.6 / q.v), v = u % 1;
          pose($, 'f' + i, 24 + q.x * (W - 48), lerp(tel ? 150 : 130, sol + 70, v), 1, u > 0 ? 1 : 0, Math.sin(t * 3 + i) * 8);
        }
        const b = $('barre'); if (b) { const p = pr(t, k.double - 0.5, 1.1, E.io), w = tel ? 190 : 240; b.setAttribute('transform', `translate(${tel ? -206 : -260} 44)`); b.style.opacity = 1; b.firstChild.setAttribute('width', n(w * (1 + p))); }
      },
    };
  };

  /* 2. Deux façons de rater : la piste occupée, ou la réponse coupée en plein milieu. */
  plans['Deux façons de rater'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 430;
    const gx = tel ? 118 : 240, dx = tel ? 350 : 700, y = sol + (tel ? 40 : 40);
    const lignes = ['Bonjour ! Pour la raclette,', 'il vous faut : un appareil,', 'des pommes de terre et du'];
    const lw = tel ? 440 : 440;
    const parch = (id) => fiche(lw, 190) + lignes.map((l, i) => `<g data-fx="fade" data-a="${(k.decroche + i * 0.8).toFixed(2)}">${T(-lw / 2 + 24, -48 + i * 38, l, { s: 24, a: 'start', f: '#3a2044', w: 650, max: lw - 40 })}</g>`).join('')
      + IN(0, 70, k.milieu, L(`M${-lw / 2} 0l34-12 30 16 36-18 32 14 40-16 34 18 38-14 36 12 40-18 34 14 36-12 ${lw - 390} 10`, RG, 5), 'fade');
    const scr = tel ? { x: 240, y: 600 } : { x: 780, y: 190 };
    return {
      html: terre(W, H, sol, { g: 7 })
        /* a : les deux pistes */
        + ph(0, k.decroche - 0.2, IN(W / 2, tel ? 122 : 110, k.standard, chip(tel ? 'Deux façons|de rater un appel' : 'Deux façons de rater un appel', JA, 28), 'drop')
          + G(gx, y, cible(tel ? 96 : 150)) + G(dx, y, cible(tel ? 96 : 150))
          + IN(gx, tel ? 262 : 232, k.deux, neon(0, 0, '1', 64, TU), 'pop') + IN(dx, tel ? 262 : 232, k.deux + 0.3, neon(0, 0, '2', 64, VI), 'pop')
          + IN(gx - (tel ? 38 : 80), y - 6, k.premiere, panneau('OCCUPÉ', RG, tel ? 140 : 190, 66, 96, tel ? 28 : 36), 'rise')
          + mob('rebond', K(0, 0, tel ? 0.62 : 0.75, saut())) + IN(gx + (tel ? 40 : 60), y - (tel ? 150 : 170), k.occupe + 0.4, ko(30), 'stamp')
          + IN(gx, tel ? 640 : 506, k.sais, chip(tel ? 'Tu le sais|tout de suite' : 'Tu le sais tout de suite', RG, 22), 'pop')
          + mob('descente', K(0, 0, tel ? 0.7 : 0.85, saut('', { a: VI }))))
        /* b : la réponse coupée, le tableau de bord content */
        + ph(k.decroche - 0.2, k.pourquoi - 0.2, G(tel ? 240 : 300, tel ? 250 : 270, parch('p1')) + G(tel ? 90 : 100, tel ? 470 : 500, K(0, 0, 1, caisse()) + '')
          + IN(tel ? 320 : 330, tel ? 400 : 410, k.milieu, chip('Coupé au milieu', RG, 24), 'stamp')
          + IN(scr.x, scr.y, k.tableau, ecran(tel ? 330 : 270, tel ? 130 : 180, VE) + T(0, tel ? -30 : -52, 'Tableau de bord', { s: 20, f: '#cfe0ff' })
            + IN(0, tel ? 20 : 12, k.reussi, ok(tel ? 30 : 40), 'stamp') + IN(0, tel ? 58 : 76, k.reussi, T(0, 0, 'Appel réussi', { s: 22, f: VE }), 'fade'), 'droite'))
        /* c : l'étiquette stop_reason */
        + ph(k.pourquoi - 0.2, k.longueur - 0.4, G(W / 2, tel ? 600 : 500, K(0, 0, 1.35, caisse())) + IN(W / 2, tel ? 300 : 280, k.pourquoi, L('M0 74V160', CR, 4) + fiche(tel ? 400 : 520, 150) + C(0, -56, 10, '#3a1a30') + T(0, -28, 'pourquoi il s’est arrêté', { s: tel ? 24 : 30, f: '#6a2c5a', max: 370 }), 'drop')
          + IN(W / 2, tel ? 352 : 336, k.stop, neon(0, 0, 'stop_reason', tel ? 52 : 70, RG, { max: tel ? 370 : 500 }), 'stamp')
          + IN(W / 2, tel ? 150 : 130, k.lis, chip(tel ? 'À lire avant|de lire la réponse' : 'À lire avant de lire la réponse', JA, 28), 'pop'))
        /* d : deux remèdes opposés */
        + ph(k.longueur - 0.4, null, IN(W / 2, tel ? 96 : 92, k.opposes, chip('Deux remèdes opposés', JA, tel ? 24 : 28), 'stamp')
          + G(tel ? 240 : 250, tel ? 230 : 240, fiche(tel ? 440 : 420, tel ? 190 : 240) + T(0, tel ? -58 : -78, 'max_tokens', { s: 32, f: '#a01c3c', w: 900 }) + T(0, tel ? -26 : -40, 'longueur atteinte', { s: 20, f: '#3a2044' })
            + R(-160, tel ? 2 : 4, 320, 26, '#e6d3ae', 'rx="8"') + mob('regle', R(0, 0, 150, 26, TU, `rx="8" ${ct(2)}`)) + IN(0, tel ? 62 : 82, k.allonge, chip('Allonge la limite', TU, 22), 'pop'))
          + ph(k.fenetre - 0.3, null, G(tel ? 240 : 710, tel ? 490 : 240, fiche(tel ? 440 : 420, tel ? 280 : 240, '#e9e0fb') + T(0, tel ? -96 : -78, 'Fenêtre pleine', { s: 30, f: '#3a2060', w: 900 })
            + G(0, tel ? 30 : 26, R(-90, -50, 180, 100, '#4b4170', `rx="10" ${ct(3)}`) + many(5, (i) => mob('f' + i, R(-36, -44, 72, 88, CR, `rx="4" ${ct(2.5)}`) + L('M-22-22h44M-22-4h44M-22 14h30', '#8a6a9a', 4))) + R(-90, 10, 180, 40, U('bois'), ct(3))) + IN(0, tel ? 108 : 92, k.enleve, chip('Enlève du contenu', VI, 22), 'pop')))),
      tick(t, $) {
        const p = pr(t, k.premiere, Math.max(0.8, k.occupe - k.premiere), E.in), r = pr(t, k.occupe + 0.3, 0.8, E.out);
        pose($, 'rebond', gx + (tel ? 24 : 40) + r * (tel ? 20 : 50), lerp(150, y - 40, p) - r * 60, 1, t > k.premiere ? 1 - pr(t, k.deuxieme, 0.4) * 0.6 : 0, r * 26);
        const d = pr(t, k.deuxieme, Math.max(1, k.decroche - k.deuxieme), E.out);
        pose($, 'descente', dx, lerp(110, y, d), 1, t > k.deuxieme ? 1 : 0, Math.sin(t * 2) * 3 * (1 - d));
        const g = $('regle'); if (g) { g.setAttribute('transform', `translate(-160 ${tel ? 2 : 4})`); g.style.opacity = 1; g.firstChild.setAttribute('width', n(160 + 160 * pr(t, k.allonge, 0.9, E.io))); }
        for (let i = 0; i < 5; i++) { const sort = pr(t, k.enleve + (i - 3) * 0.35, 0.8, E.io) * (i >= 3 ? 1 : 0); pose($, 'f' + i, -56 + i * 28 + sort * (tel ? 60 : 70), -34 - sort * (tel ? 20 : 44), 0.9, 1 - (i >= 3 ? pr(t, k.enleve + 1.1, 0.5) * 0.9 : 0), (i - 2) * 5 + sort * 25); }
      },
    };
  };

  /* 3. Occupé, mais pourquoi : toi, tout le monde, ou le mauvais numéro. */
  plans['Occupé, mais pourquoi ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 430, cx = tel ? 320 : 700, cy = sol + 50;
    const tete = (code, sous, c, a) => IN(tel ? 240 : 250, tel ? 130 : 130, a, neon(0, 12, code, tel ? 72 : 96, c), 'stamp') + IN(tel ? 240 : 250, tel ? 190 : 190, a + 0.3, chip(sous, c, 22), 'rise');
    const h = des(4), foule = Array.from({ length: 26 }, () => ({ x: h(), d: h(), c: [TU, '#e86a8a', JA, VI][Math.floor(h() * 4)] }));
    const toiXY = tel ? [82, sol + 110] : [150, 520];
    const lettre = (ecr, c) => fiche(tel ? 300 : 360, 130) + T(0, -14, ecr, { s: 26, f: c, w: 900, max: 330 });
    return {
      html: terre(W, H, sol, { g: 12 })
        + ph(0, k.toi - 0.2, G(cx, cy, cible(tel ? 110 : 150)) + IN(cx, cy - 4, 0, panneau('OCCUPÉ', RG, tel ? 180 : 230, 82, 110, tel ? 34 : 44), 'rise') + IN(tel ? 150 : 330, tel ? 220 : 250, k.pourquoi, neon(0, 0, 'Pourquoi ?', tel ? 52 : 72, JA), 'stamp'))
        /* 429 : toi */
        + ph(k.toi - 0.2, k.tous - 0.2, tete('429', 'Toi, tu appelles trop', JA, k.c429) + G(cx, cy, cible(tel ? 110 : 150))
          + G(toiXY[0], toiXY[1], perso('employe', tel ? 150 : 180) + G(0, 4, plaque('Toi', '', 20))) + many(7, (i) => mob('t' + i, K(0, 0, 0.5, saut())))
          + IN(tel ? 240 : 420, tel ? 262 : 262, k.attends, chip(tel ? 'Attends, et espace|tes appels' : 'Attends, et espace tes appels', VE, 24), 'stamp'))
        /* 529 : tout le monde */
        + ph(k.tous - 0.2, k.mauvais - 0.3, tete('529', 'Tout le monde appelle', VI, k.c529) + G(cx, cy, cible(tel ? 110 : 150)) + many(26, (i) => mob('m' + i, mini(foule[i].c)))
          + IN(tel ? 110 : 200, tel ? 620 : 486, k.rien, chip(tel ? 'Pas ta|faute' : 'Tu n’y es pour rien', VE, 24), 'pop')
          + IN(tel ? 338 : 480, tel ? 610 : 486, k.quota, R(-108, -32, 216, 64, '#15102f', `rx="14" stroke="${VI}" stroke-width="3"`) + T(-26, 8, 'Quota + +', { s: 24 }) + G(76, 0, ko(19)), 'rise'))
        /* 400, 401 : mauvais numéro */
        + ph(k.mauvais - 0.3, null, tete('400, 401…', 'Mauvais numéro', RG, k.mauvais) + G(cx, cy, cible(tel ? 110 : 150) + '') + mob('retour', K(0, 0, tel ? 0.75 : 0.9, saut('???', { s: 26, a: '#e86a8a' })))
          + ph(0, k.corriger, IN(tel ? 160 : 250, tel ? 290 : 310, k.mal, lettre('demande mal écrite', '#a01c3c'), 'gauche') + IN(tel ? 160 : 250, tel ? 420 : 420, k.cle, fiche(tel ? 260 : 300, 74) + T(10, 9, 'clé refusée', { s: 26, f: '#a01c3c', w: 900 }) + G(tel ? -104 : -120, 0, ko(18)), 'gauche')
            + IN(tel ? 366 : 700, tel ? 250 : 190, k.cent, chip('100 rappels : 100 échecs', RG, 20), 'pop'))
          + IN(tel ? 240 : 330, tel ? 340 : 350, k.corriger, fiche(tel ? 340 : 420, 140) + T(0, -10, 'Corriger', { s: tel ? 46 : 56, f: '#14684a', w: 900 }) + T(0, 40, 'puis seulement rappeler', { s: 22, f: '#3a2044' }), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 7; i++) {
          const serre = k.toi + i * 0.28, large = k.attends + i * 0.9, calme = t >= k.attends, a = calme ? large : serre + (t > serre + 2 ? Math.floor((t - serre) / 2) * 2 : 0);
          const p = cl((t - a) / 1.4);
          pose($, 't' + i, lerp(toiXY[0] + 60, cx - 80 + (i % 3) * 70, p), lerp(toiXY[1] - 120, cy, p) - Math.sin(p * Math.PI) * (tel ? 150 : 200), 1, p > 0 && p < 1 ? 1 : 0);
        }
        for (let i = 0; i < 26; i++) { const q = foule[i], v = (q.d + (t - k.tous) / 3) % 1; pose($, 'm' + i, cx - (tel ? 150 : 230) + q.x * (tel ? 300 : 460), lerp(tel ? 300 : 100, cy, v), 1, cl((t - k.tous) * 2 - q.d), Math.sin(t * 3 + i) * 9); }
        const u = t < k.corriger ? ((t - k.mauvais) / 2.2) % 1 : 0, aller = u < 0.6 ? u / 0.6 : 1, rev = u < 0.6 ? 0 : (u - 0.6) / 0.4;
        pose($, 'retour', cx + (tel ? 40 : 0) + rev * 80, t >= k.corriger ? lerp(cy - 200, cy, pr(t, k.corriger + 0.5, 1.2)) : lerp(cy - 190, cy - 40, aller) - rev * 90, 1, t > k.mauvais ? 1 : 0, rev * 24);
      },
    };
  };

  /* 4. Bien rappeler : des largages de plus en plus espacés, le hasard, retry-after, l'arrêt. */
  plans['Bien rappeler'] = ({ k, W, H, tel }) => {
    const sol = tel ? 520 : 400;
    const xs = tel ? [46, 124, 236, 434] : [90, 210, 450, 870], axe = sol + 70;
    const marque = (i, txt) => G(xs[i], axe, C(0, 0, 13, JA, ct(3)) + T(0, 44, txt, { s: 19 }));
    const saute = (i, a) => IN(xs[i], axe - 14, a, K(0, 0, tel ? 0.48 : 0.7, saut()), 'haut', { d: 0.8 });
    const ecart = (i, j, txt, a) => IN((xs[i] + xs[j]) / 2, axe - (tel ? 150 : 186), a, chip(txt, JA, 26), 'stamp');
    const N = 12, h = des(15), dec = Array.from({ length: N }, () => h());
    return {
      html: terre(W, H, sol, { g: 19 })
        + ph(0, k.mille - 0.3, IN(W / 2, tel ? 120 : 106, k.poliment, chip('Rappeler poliment', TU, 28), 'drop', { z: k.backoff - 0.3 })
          + DRAW(`M${xs[0]} ${axe}H${xs[3]}`, CR, 5, k.poliment, 1.4) + marque(0, 'essai 1') + saute(0, k.poliment + 0.3)
          + IN(0, 0, k.une, marque(1, 'essai 2'), 'fade') + saute(1, k.une) + ecart(0, 1, '1 s', k.une)
          + IN(0, 0, k.deux, marque(2, 'essai 3'), 'fade') + saute(2, k.deux) + ecart(1, 2, '2 s', k.deux)
          + IN(0, 0, k.quatre, marque(3, 'essai 4'), 'fade') + saute(3, k.quatre) + ecart(2, 3, '4 s', k.quatre)
          + IN(W / 2, tel ? 210 : 158, k.backoff, terme('Backoff', 'attendre de plus en plus', JA, tel ? 380 : 420), 'stamp'))
        /* jitter */
        + ph(k.mille - 0.3, k.standard - 0.3, G(W / 2, sol + 90, cible(tel ? 220 : 380)) + many(N, (i) => mob('j' + i, mini([TU, '#e86a8a', JA, VI][i % 4])))
          + IN(W / 2, tel ? 110 : 100, k.mille, chip('4 s pour tout le monde…', JA, 26), 'pop', { z: k.hasard })
          + IN(W / 2, tel ? 300 : 260, k.ensemble, neon(0, 0, 'Tous ensemble !', tel ? 40 : 56, RG), 'stamp', { z: k.hasard })
          + IN(W / 2, tel ? 110 : 100, k.hasard, chip('4 s + un petit délai au hasard', VE, tel ? 22 : 26), 'pop')
          + IN(W / 2, tel ? 210 : 190, k.jitter, terme('Jitter', 'un peu de hasard pour chacun', VI, tel ? 390 : 440), 'stamp'))
        /* retry-after */
        + ph(k.standard - 0.3, k.bout - 0.2, G(tel ? 240 : 600, sol + 100, cible(tel ? 130 : 180)) + IN(tel ? 120 : 250, sol + 70, k.standard, panneau('retry-after|20 s', JA, tel ? 210 : 270, 130, tel ? 190 : 150, tel ? 32 : 40), 'rise')
          + G(tel ? 340 : 690, tel ? 190 : 170, ecran(tel ? 190 : 230, tel ? 140 : 160, JA) + T(0, 30, '20', { s: 80, f: JA, w: 900 }).replace('<text', '<text data-id="compte"') + T(0, tel ? 58 : 66, 'secondes', { s: 19 }))
          + mob('attend', K(0, 0, tel ? 0.75 : 0.9, saut()))
          + IN(tel ? 350 : 820, tel ? 320 : 320, k.dixneuf, chip('19 s', RG, 30) + G(60, -22, ko(20)), 'stamp'))
        /* arrêter */
        + ph(k.bout - 0.2, k.sdk - 0.2, G(tel ? 240 : 400, sol + 100, cible(tel ? 160 : 200)) + many(3, (i) => IN((tel ? 100 : 250) + i * (tel ? 130 : 150), sol + 100, k.bout + i * 0.35, K(0, 0, 0.9, caisse()) + G(30, -96, ko(22)), 'drop'))
          + IN(tel ? 240 : 760, sol + (tel ? 20 : 100), k.arretes, panneau('STOP', RG, 170, 100, tel ? 250 : 130, 54), 'drop') + IN(W / 2, tel ? 130 : 120, k.arretes, chip('Après quelques essais, on arrête', RG, tel ? 22 : 28), 'stamp'))
        /* SDK */
        + ph(k.sdk - 0.2, null, G(W / 2, sol + 90, cible(tel ? 150 : 200) + '') + IN(W / 2, sol + 90, k.sdk, K(0, 0, tel ? 1.15 : 1.2, saut('SDK', { s: 28, r: 100 })), 'haut', { d: 1.4 })
          + IN(W / 2, tel ? 120 : 104, k.sdk, chip('Les SDK officiels', TU, 30), 'pop')
          + [['backoff', JA], ['jitter', VI], ['retry-after', TU]].map(([m, c], i) => IN(tel ? 82 + i * 158 : i === 1 ? 760 : 200, tel ? 190 : i === 2 ? 340 : 240, k.deja + i * 0.3, chip(m, c, 22) + G(0, tel ? 50 : 52, ok(20)), 'stamp')).join('')),
      tick(t, $) {
        const groupe = k.ensemble - 1.4, cy = sol + 84;
        for (let i = 0; i < N; i++) {
          const etale = t >= k.hasard, a = etale ? k.hasard + dec[i] * 1.6 : groupe, p = cl((t - a) / (etale ? 1.5 : 1.3));
          const xg = W / 2 - 40 + (i % 5) * 20, xe = (tel ? 40 : 190) + i * (tel ? 36 : 53);
          pose($, 'j' + i, etale ? xe : xg + (p >= 1 ? Math.sin(i * 9) * 60 : 0), etale ? lerp(tel ? 260 : 240, cy + (i % 3) * 10, p) : lerp(tel ? 230 : 130, cy + (i % 4) * 8, p), tel ? 1.1 : 1.3, t > (etale ? groupe : a) ? 1 : 0, p >= 1 && !etale ? Math.sin(i * 7) * 60 : 0);
        }
        const c = $('compte'); const reste = Math.max(0, Math.ceil(20 * (1 - cl((t - k.vingt) / Math.max(2, k.bout - k.vingt - 1.4))))); if (c) c.textContent = String(reste);
        const d = pr(t, k.bout - 1.4, 1, E.io); pose($, 'attend', tel ? 300 : 600, lerp(tel ? 420 : 330, sol + 96, d) + (d ? 0 : Math.sin(t * 2.4) * 8), 1, t > k.standard ? 1 : 0);
      },
    };
  };

  /* 5. Vingt-sept appels : un colis devient trois, puis neuf, puis vingt-sept. */
  plans['Vingt-sept appels'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 470;
    const ys = tel ? [260, 350, 442, 548] : [172, 254, 340, 450], xg = tel ? 108 : 190, larg = W - xg - 14;
    const pos = (niv, i) => [xg + ((i + 0.5) * larg) / 3 ** niv, ys[niv]];
    const ech = [tel ? 0.6 : 0.7, tel ? 0.5 : 0.6, tel ? 0.34 : 0.45, tel ? 0.36 : 0.62];
    const noeud = (niv, i, a) => { const [x, y] = pos(niv, i); return IN(x, y, a, niv === 3 ? mini('#e86a8a') : K(0, 0, ech[niv], saut('', { a: [CR, TU, JA][niv] === CR ? VI : [CR, TU, JA][niv] })), 'pop'); };
    const liens = (niv, a) => many(3 ** niv, (i) => { const [x, y] = pos(niv - 1, Math.floor(i / 3)), [u, v] = pos(niv, i); return DRAW(`M${n(x)} ${n(y + 4)}L${n(u)} ${n(v - (niv === 3 ? 44 : 100 * ech[niv]))}`, [TU, JA, RG][niv - 1], niv === 3 ? 1.6 : 2.6, a, 0.6); });
    const etage = (niv, nom, c, a) => IN(tel ? 54 : 92, ys[niv] - 24, a, chip(nom, c, tel ? 19 : 22), 'gauche', { z: k.seul });
    return {
      html: terre(W, H, sol, { g: 23 })
        + ph(0, k.claude - 0.2, noeud(0, 0, 0) + IN(pos(0, 0)[0] + (tel ? 70 : 110), ys[0] - 30, k.justement, chip('1 client', CR, 22), 'pop', { z: k.neuf })
          + liens(1, k.sdk) + many(3, (i) => noeud(1, i, k.sdk + i * 0.15)) + etage(1, 'SDK : ×3', TU, k.sdk)
          + liens(2, k.code) + many(9, (i) => noeud(2, i, k.code + i * 0.07)) + etage(2, tel ? 'Code : ×3' : 'Ton code : ×3', JA, k.code)
          + liens(3, k.gw) + many(27, (i) => noeud(3, i, k.gw + i * 0.04)) + etage(3, tel ? 'Gateway|×3' : 'Gateway : ×3', RG, k.gw)
          + IN(pos(0, 0)[0] + (tel ? 0 : -260), tel ? 128 : 120, k.boucle, chip(tel ? 'La boucle d’Albert|en plus' : 'La boucle d’Albert en plus', JA, 20), 'rise', { z: k.neuf })
          + IN(tel ? 240 : 760, tel ? 158 : 126, k.neuf, chip('3 + 3 + 3 = 9 ?', CR, 26) + G(tel ? 130 : 130, 0, ko(20)), 'pop', { z: k.vingtsept })
          + IN(W / 2, tel ? 650 : 514, k.vingtsept, neon(0, 0, '3 × 3 × 3 = 27 appels', tel ? 36 : 44, RG, { max: W - 40 }), 'stamp', { z: k.seul })
          + ph(k.seul, null, R(0, tel ? 300 : 190, W, tel ? 300 : 300, '#121c40', 'opacity=".78"')
            + IN(W / 2, tel ? 400 : 270, k.seul, fiche(tel ? 400 : 460, 100) + T(-20, 10, 'Un seul endroit réessaie', { s: tel ? 24 : 30, f: '#14684a', w: 900, max: 320 }) + G(tel ? 170 : 196, 0, ok(22)), 'stamp')
            + IN(W / 2, tel ? 524 : 390, k.max, fiche(tel ? 400 : 460, 100) + C(tel ? -160 : -186, 0, 30, CR, ct(4)) + AMB('pulse', 0.05, 1, L(`M${tel ? -160 : -186} -18v18l14 8`, '#c9463f', 5)) + T(30, 10, 'Un temps maximum', { s: tel ? 24 : 30, f: '#3a2044', w: 900 }), 'rise')))
        /* Claude redemande */
        + ph(k.claude - 0.2, null, G(W / 2, sol + 60, cible(tel ? 200 : 300)) + IN(tel ? 110 : 220, sol + 36, k.claude, perso('robot', tel ? 190 : 240) + G(0, 8, plaque('Claude', '', 20)), 'gauche')
          + IN(tel ? 330 : 520, tel ? 300 : 230, k.erreur, ecran(tel ? 220 : 280, 100, RG) + T(0, -6, 'tool_result', { s: 20, f: '#cfe0ff' }) + T(0, 30, 'erreur', { s: 34, f: RG, w: 900 }), 'drop')
          + IN(tel ? 340 : 740, sol + 50, k.outil, K(0, 0, tel ? 0.95 : 1.15, saut('outil')), 'haut', { d: 1 })
          + IN(W / 2, tel ? 140 : 110, k.outil, chip(tel ? 'Claude peut redemander|l’outil de lui-même' : 'Claude peut redemander l’outil de lui-même', JA, tel ? 22 : 28), 'stamp')),
    };
  };

  /* 6. Le timeout : la suspente coupée à trente secondes, puis la réponse au fil de l'eau. */
  plans['Raccrocher trop tôt'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 460, ax = tel ? 270 : 480, y0 = tel ? 230 : 190, y1 = sol + 20, ys = (s) => lerp(y0, y1, s / 45);
    const ex = tel ? 62 : 150;
    const echelle = L(`M${ex} ${y0}V${y1}`, CR, 6) + [0, 15, 30, 45].map((s) => L(`M${ex - 12} ${ys(s)}h24`, CR, 4) + T(ex + 20, ys(s) + 7, s + ' s', { s: 20, a: 'start' })).join('');
    const ciseaux = C(-30, -14, 12, 'none', `stroke="${RG}" stroke-width="6"`) + C(-30, 14, 12, 'none', `stroke="${RG}" stroke-width="6"`) + L('M-20-8L34 14M-20 8L34-14', '#eef0ff', 7);
    const petits = 12;
    return {
      html: terre(W, H, sol, { g: 29 })
        + ph(0, k.eau - 0.4, G(ax, y1 + 20, cible(tel ? 120 : 180)) + echelle + IN(W / 2 + (tel ? 20 : 40), tel ? 110 : 100, k.tot, chip('Raccrocher trop tôt', RG, 28), 'drop', { z: k.timeout })
          + IN(tel ? 352 : 760, tel ? 180 : 190, k.besoin, chip(tel ? 'Long rapport :|45 s' : 'Un long rapport : 45 s', TU, 24), 'pop', { z: k.timeout })
          + ph(k.coupe - 0.5, null, L(`M${ex + 60} ${ys(30)}H${W - 20}`, RG, 4, 'stroke-dasharray="12 12" data-amb="dash" data-m="24" data-p="1" data-ph="0"') + T(W - (tel ? 78 : 130), ys(30) + 30, 'coupe à 30 s', { s: 22, f: '#ffd0d6' }))
          + mob('colis', K(0, 0, tel ? 0.68 : 0.8, G(0, -148, suspentes(72, 66) + voile(72)) + caisse('rapport', { s: 18 }))) + mob('tombe', K(0, 0, tel ? 0.68 : 0.8, caisse('rapport', { s: 18 }))) + mob('cis', ciseaux)
          + IN(tel ? 300 : 760, tel ? 140 : 140, k.timeout, terme('Timeout', 'raccrocher après un délai', RG, tel ? 330 : 370), 'stamp')
          + IN(tel ? 390 : 770, tel ? 300 : 270, k.zero, chip(tel ? 'Reparti|de zéro' : 'Reparti de zéro', JA, 24), 'pop', { z: k.fin })
          + IN(W / 2 + (tel ? 0 : 60), tel ? 656 : 510, k.fin, chip('Il ne verra jamais la fin', RG, 28), 'stamp'))
        /* streaming */
        + ph(k.eau - 0.4, null, G(tel ? 240 : 700, sol + 70, cible(tel ? 190 : 200)) + IN(tel ? 240 : 270, tel ? 150 : 130, k.stream - 0.3, terme('Streaming', 'la réponse au fil de l’eau', TU, tel ? 400 : 440), 'stamp')
          + many(petits, (i) => mob('s' + i, mini([TU, CR, JA][i % 3])))
          + G(tel ? 240 : 270, tel ? 300 : 300, ecran(tel ? 420 : 430, 150, TU) + T(-(tel ? 190 : 196), -40, 'en cours de réception', { s: 19, a: 'start', f: '#cfe0ff' }) + many(petits, (i) => mob('b' + i, R(-(tel ? 190 : 196) + i * (tel ? 32 : 33), -20, 24, 52, TU, 'rx="6"'))))
          + IN(tel ? 240 : 270, tel ? 430 : 440, k.parle, chip('Ça parle : tu restes en ligne', VE, tel ? 22 : 24), 'pop', { z: k.silence - 0.2 })
          + IN(tel ? 240 : 270, tel ? 430 : 440, k.silence - 0.2, chip(tel ? 'Raccrocher seulement|si le silence dure' : 'Raccrocher seulement si le silence dure', JA, 24), 'stamp')),
      tick(t, $) {
        const c1 = k.coupe, z = k.zero, c2 = k.encore + 0.9;
        let s = 0, coupeA = null;
        if (t < c1) s = 30 * cl((t - k.besoin) / Math.max(1, c1 - k.besoin)); else if (t < z) coupeA = c1; else if (t < c2) s = 30 * cl((t - z) / (c2 - z)); else coupeA = c2;
        const s2 = coupeA == null ? s : 30, x = ax + Math.sin(t * 2) * 6, y = ys(s2) + (tel ? 10 : 6);
        pose($, 'colis', x, y, 1, t > k.besoin && coupeA == null ? 1 : 0);
        const p = coupeA == null ? 0 : pr(t, coupeA + 0.15, 0.6, E.in);
        pose($, 'tombe', x + p * 30, lerp(ys(30), y1 + 20, p), 1, coupeA != null ? 1 : 0, p * 24);
        const near = t > c1 - 0.6 && t < c1 + 0.6 ? c1 : t > c2 - 0.6 && t < c2 + 0.6 ? c2 : null;
        pose($, 'cis', ax + (near ? lerp(150, 20, cl((t - near + 0.6) / 0.6)) : 60), ys(30) - (tel ? 62 : 70), 1.2, near || (t > k.timeout - 0.4 && t < k.zero) ? 1 : 0);
        for (let i = 0; i < 12; i++) {
          const a = k.stream - 0.4 + i * 0.55, u = cl((t - a) / 1.8);
          const boucle = t > a + 1.8 ? ((t - a) % 6.6) / 1.8 : u, arret = t > k.silence + 1;
          pose($, 's' + i, (tel ? 70 : 560) + ((i * 89) % (tel ? 340 : 300)), lerp(tel ? 440 : 120, sol + 66 + (i % 3) * 8, cl(arret ? 1 : boucle)), 1.2, t > a && (boucle <= 1 || t > a + 1.8) ? 1 : 0);
          const b = $('b' + i); if (b) b.style.opacity = t > a + 1.2 ? 1 : 0.12;
        }
      },
    };
  };

  /* 7. Écouter la ligne : trois indices sur l'écran radio. */
  plans['Écouter la ligne'] = ({ k, W, H, tel }) => {
    const sol = tel ? 580 : 450, sx = tel ? 240 : 570, sy = tel ? 310 : 260, w = tel ? 430 : 620, h = tel ? 300 : 300;
    const titre = (txt, c) => T(0, -h / 2 + 38, txt, { s: tel ? 24 : 30, f: c, w: 900, max: w - 50 });
    const l = w - 70, x = -l / 2;
    const essais = many(5, (i) => { const y = -h / 2 + 70 + i * 36; return IN(0, 0, k.pile - 0.8 + i * 0.18, R(x, y, l * 0.75, 22, TU, 'rx="6"') + R(x + l * 0.75 - 6, y - 4, 10, 30, RG), 'fade'); });
    const paquets = [0.08, 0.38, 0.72].map((u, j) => many(6, (i) => IN(x + u * l + (i % 3) * 22, 60 - Math.floor(i / 3) * 34, k.paquets + j * 0.4 + i * 0.05, mob(`p${j}_${i}`, R(-9, -14, 18, 28, RG, 'rx="4"')), 'fade'))).join('');
    return {
      html: terre(W, H, sol, { g: 37 })
        + IN(tel ? 72 : 110, sol + (tel ? 124 : 74), 0, perso('employe', tel ? 150 : 210) + G(0, -(tel ? 120 : 168), L('M-40 12C-44-38 44-38 40 12', '#2a1a4a', 9) + R(-50, 2, 18, 30, TU, `rx="7" ${ct(3)}`) + R(32, 2, 18, 30, TU, `rx="7" ${ct(3)}`)), 'gauche')
        + G(tel ? 420 : 900, sol + 40, L('M0 0V-200', '#c9d0f0', 7) + L('M-26 0L0-90 26 0', '#c9d0f0', 4) + AMB('pulse', 0.25, 1.4, C(0, -204, 22, 'none', `stroke="${JA}" stroke-width="4" opacity=".7"`)) + C(0, -204, 8, RG, ct(2)))
        + G(sx, sy, ecran(w, h)
          + ph(0, k.pile - 0.4, IN(0, -h / 2 + 50, k.ecoute, T(0, 0, 'La trace donne des indices', { s: tel ? 23 : 30, f: JA, w: 900 }), 'fade') + L(`M${x} 30${many(22, (i) => `L${n(x + (i + 1) * l / 22)} ${30 + (i % 2 ? -1 : 1) * (18 + ((i * 37) % 50))}`)}`, TU, 4, 'stroke-dasharray="26 10" data-amb="dash" data-m="60" data-p="1" data-ph="0"'))
          + ph(k.pile - 0.4, k.paquets - 0.3, titre('Tout s’arrête à 30,0 s pile', RG) + essais + IN(x + l * 0.75, h / 2 - 26, k.pile, chip('30,0 s', RG, 22), 'stamp') + IN(x + 70, h / 2 - 26, k.hasard, chip('Un timeout', JA, 22), 'pop'))
          + ph(k.paquets - 0.3, k.fois - 0.4, titre('Des erreurs par paquets', RG) + L(`M${x} 86H${-x}`, '#cfe0ff', 3) + paquets
            + IN(0, -h / 2 + 80, k.moitie, chip('quota utilisé : la moitié', CR, 20), 'pop', { z: k.coup }) + IN(0, -h / 2 + 80, k.coup, chip('Tout part d’un coup', RG, 22), 'stamp', { z: k.etale }) + IN(0, -h / 2 + 80, k.etale, chip('Étale les envois', VE, 26), 'stamp'))
          + ph(k.fois - 0.4, null, titre('Une erreur, l’action faite 2 fois', RG) + IN(-w / 4, 60, k.fois, K(0, 0, 0.95, caisse('812')), 'drop') + IN(w / 4, 60, k.fois + 0.5, K(0, 0, 0.95, caisse('812')), 'drop') + IN(0, 20, k.fois + 0.5, neon(0, 14, '=', 50, RG), 'pop')
            + IN(0, h / 2 - 34, k.rejoue, chip('Quelqu’un a rejoué l’appel', JA, 24), 'stamp'))),
      tick(t, $) {
        for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const g = $(`p${j}_${i}`); if (!g) continue; const p = pr(t, k.etale, 1.2, E.io), u = (j * 6 + i) / 17, cible_ = x + u * l, ici = x + [0.08, 0.38, 0.72][j] * l + (i % 3) * 22, y = 60 - Math.floor(i / 3) * 34; g.setAttribute('transform', `translate(${n((cible_ - ici) * p)} ${n((60 - y) * p)})`); g.style.opacity = 1; g.firstChild.setAttribute('fill', p > 0.9 ? VE : RG); }
      },
    };
  };

  /* 8. Le disjoncteur : on coupe la rampe de largage, le secours part, puis on rétablit doucement. */
  plans['Arrêter d\'appeler'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440, cx = tel ? 360 : 740, cy = sol + 50;
    const dj = tel ? [110, 360] : [210, 270];
    const boitier = (id, w = 150) => R(-w / 2, -90, w, 180, '#e9e4ff', `rx="16" ${ct(4)}`) + R(-w / 2 + 14, -76, w - 28, 112, '#4b4170', `rx="10" ${ct(3)}`) + `<g data-id="${id}">${L('M0-20V-60', '#c9d0f0', 12) + C(0, -62, 18, RG, ct(3))}</g>` + C(0, -20, 12, '#2a1a3c');
    const services = [['Météo', tel ? 82 : 240, TU], ['Paiement', tel ? 240 : 480, JA], ['Recherche', tel ? 398 : 720, VI]];
    return {
      html: terre(W, H, sol, { g: 41 })
        + ph(0, k.court - 0.4, G(cx, cy, cible(tel ? 100 : 150)) + G(cx, cy - 8, epave()) + IN(tel ? 200 : 300, tel ? 150 : 130, k.panne, chip('La cible est en panne pour de bon', RG, tel ? 21 : 28), 'drop')
          + many(4, (i) => IN((tel ? 66 : 110) + i * (tel ? 84 : 120), sol + (tel ? 110 : 60), 0.2 + i * 0.25, perso('client', tel ? 108 : 140), 'rise'))
          + IN(tel ? 200 : 300, tel ? 300 : 260, k.trois, ecran(230, 110, RG) + T(0, 16, '3 min', { s: 54, f: '#ffd0d6', w: 900 }) + T(0, 42, 'd’attente, pour rien', { s: 19 }), 'pop'))
        + ph(k.court - 0.4, k.service - 0.3, G(cx, cy, cible(tel ? 100 : 150)) + G(cx, cy - 8, epave())
          + IN(dj[0], dj[1], k.court, boitier('lev'), 'drop') + IN(dj[0], dj[1] + (tel ? 122 : 124), k.court + 0.3, chip('Disjoncteur', JA, 22), 'rise')
          + ph(0, k.arrete, many(8, (i) => mob('c' + i, mini(i % 2 ? '#e86a8a' : TU))))
          + IN(tel ? 240 : 560, tel ? 236 : 220, k.moitie, chip('La moitié des appels échouent', RG, tel ? 19 : 22), 'pop', { z: k.cb })
          + IN(tel ? 318 : 560, tel ? 490 : 290, k.arrete, chip('On arrête d’appeler', JA, tel ? 22 : 26), 'stamp', { z: k.secours })
          + IN(W / 2, tel ? 150 : 110, k.cb, terme('Circuit breaker', 'un disjoncteur pour les appels', JA, tel ? 420 : 500), 'stamp')
          + IN(tel ? 240 : 500, sol + (tel ? 130 : 66), k.secours, K(0, 0, tel ? 0.7 : 0.85, saut('', { a: '#e86a8a' })), 'haut', { d: 0.8 })
          + IN(tel ? 240 : 560, tel ? 236 : 290, k.secours, chip('Réponse de secours : tout de suite', VE, tel ? 19 : 22), 'pop', { z: k.retablir })
          + IN(cx, tel ? 420 : 340, k.souffler, AMB('bob', 5, 2, chip('Il souffle…', CR, 22)), 'pop', { z: k.retablir })
          + ph(k.retablir, null, G(tel ? 338 : 560, tel ? 330 : 270, ecran(tel ? 260 : 320, 130, VE) + T(0, -30, 'Trafic rendu à la cible', { s: 19 }) + R(tel ? -110 : -136, -4, tel ? 220 : 272, 30, '#2a3260', 'rx="10"') + mob('jauge', R(0, 0, 4, 30, VE, 'rx="6"'))
            + IN(0, 52, k.un, T(0, 0, '1 %', { s: 26, f: VE }), 'fade', { z: k.dix }) + IN(0, 52, k.dix, T(0, 0, '10 %', { s: 26, f: VE }), 'fade', { z: k.tous }) + IN(0, 52, k.tous, T(0, 0, '100 %', { s: 26, f: VE }), 'fade'))))
        + ph(k.service - 0.3, null, IN(W / 2, tel ? 140 : 110, k.service, chip('Un disjoncteur par service', JA, tel ? 24 : 30), 'stamp')
          + services.map(([nom, x, c], i) => G(x, tel ? 320 : 250, K(0, 0, tel ? 0.9 : 1, boitier('s' + i, tel ? 140 : 160)) + G(0, tel ? 112 : 124, chip(nom, c, 20))) + G(x, sol + (tel ? 60 : 56), cible(tel ? 70 : 100)) + mob('v' + i, mini(c))).join('')
          + IN(services[0][1], sol + (tel ? 40 : 40), k.meteo, K(0, 0, tel ? 0.75 : 0.9, epave()), 'drop')
          + IN(W / 2, tel ? 680 : 520, k.maison, chip('Le reste de la maison reste allumé', VE, tel ? 20 : 24), 'pop')),
      tick(t, $) {
        const saute = pr(t, k.moitie + 0.8, 0.25, E.in), rearme = pr(t, k.un, 0.5);
        $('lev')?.setAttribute('transform', `translate(0 -20) rotate(${n(lerp(-32, 148, saute) - 180 * rearme)}) translate(0 20)`);
        for (let i = 0; i < 8; i++) { const p = ((t - k.court) / 2.4 + i / 8) % 1; pose($, 'c' + i, lerp(dj[0] + 70, cx - 40 + (i % 3) * 40, p), lerp(dj[1] - 40, cy, p) - Math.sin(p * Math.PI) * 130, 1.5, t > k.court + i * 0.2 && p > 0 && t < k.arrete ? 1 : 0); }
        const g = $('jauge'); if (g) { const w = tel ? 220 : 272; g.setAttribute('transform', `translate(${-w / 2} -4)`); g.style.opacity = 1; g.firstChild.setAttribute('width', n(t < k.un ? 0 : t < k.dix ? 8 : t < k.tous ? w * 0.1 : lerp(w * 0.1, w, pr(t, k.tous, 0.6)))); }
        services.forEach(([, x], i) => {
          $('s' + i)?.setAttribute('transform', `translate(0 -20) rotate(${n(-32 + (i === 0 ? 180 * pr(t, k.meteo, 0.25, E.in) : 0))}) translate(0 20)`);
          const p = ((t - k.service) / 2 + i * 0.33) % 1; pose($, 'v' + i, x + (tel ? 48 : 96), lerp(tel ? 530 : 470, sol + 56, cl(p)), 1.3, t > k.service && !(i === 0 && t > k.meteo) ? cl(p * 5) : 0);
        });
      },
    };
  };

  /* 9. L'échelle de dégradation, écrite avant la panne ; ce qui peut sauter, ce qui attend. */
  plans['Sans Claude, on fait quoi ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 460;
    const ex = tel ? 296 : 610, bas = tel ? 610 : 480;
    const marche = (i, txt, c, a, ico) => IN(ex, (tel ? 260 : 190) + i * (tel ? 130 : 110), a, R(tel ? -166 : -210, -40, tel ? 332 : 420, 80, '#fff4da', `rx="14" ${ct(4)}`) + C(tel ? -124 : -166, 0, 26, c, ct(3)) + T(tel ? -124 : -166, 10, String(i + 1), { s: 28, f: '#1a0b2e', w: 900 }) + T(tel ? 20 : 20, 10, txt, { s: tel ? 24 : 30, f: '#3a2044', w: 900, max: tel ? 240 : 320 }), 'gauche');
    return {
      html: terre(W, H, sol, { g: 43 })
        + ph(0, k.resume - 0.4, L(`M${ex - (tel ? 140 : 180)} ${bas}V${tel ? 210 : 140}M${ex + (tel ? 140 : 180)} ${bas}V${tel ? 210 : 140}`, '#c98d4e', 18)
          + IN(tel ? 60 : 160, sol + (tel ? 120 : 60), k.virginie - 0.3, perso('virginie', tel ? 150 : 230) + G(0, 4, plaque('Virginie', '', 19)), 'rise')
          + IN(W / 2, tel ? 110 : 90, k.avant, chip('Décidé avant la panne, pas pendant', JA, tel ? 21 : 28), 'stamp', { z: k.modele })
          + IN(W / 2, tel ? 110 : 90, k.modele, chip('L’échelle de dégradation', TU, tel ? 24 : 28), 'pop')
          + IN(ex, tel ? 420 : 290, 0, T(0, 0, 'Et le client,|il voit quoi ?', { s: tel ? 30 : 40, f: CR, w: 900 }), 'fade', { z: k.modele - 0.2 })
          + marche(0, 'Un autre modèle', TU, k.modele) + marche(1, 'Une réponse prête', VI, k.prete) + marche(2, 'Un humain', JA, k.humain))
        + ph(k.resume - 0.4, null,
          /* la page sans son résumé */
          G(tel ? 240 : 250, tel ? 250 : 280, fiche(tel ? 400 : 360, tel ? 220 : 300) + R(tel ? -180 : -156, tel ? -88 : -128, tel ? 360 : 312, 30, '#c9b59a', 'rx="6"') + mob('resume', R(tel ? -180 : -156, tel ? -44 : -76, tel ? 360 : 312, 66, '#bfe9e2', `rx="8" ${ct(3)}`) + T(0, tel ? -4 : -36, 'Petit résumé', { s: 24, f: '#0b4d5c' }))
            + many(3, (i) => R(tel ? -180 : -156, (tel ? 40 : 20) + i * (tel ? 22 : 34), (tel ? 360 : 312) - i * 60, 12, '#d9c4a0', 'rx="4"')) + IN(0, tel ? -8 : -40, k.sans, chip('Sans lui, tant pis', VE, 22), 'stamp'))
          + IN(tel ? 240 : 250, tel ? 384 : 462, k.confort, chip('Un confort peut sauter', VE, 24), 'pop')
          + ph(k.paiement - 0.3, null, G(tel ? 240 : 700, tel ? 600 : 400, cible(tel ? 120 : 150)) + IN(tel ? 240 : 700, tel ? 590 : 390, k.paiement, K(0, 0, tel ? 0.8 : 1.15, saut('€', { s: 30, a: JA })), 'haut', { d: 1 })
            + IN(tel ? 320 : 790, tel ? 560 : 340, k.attend, K(0, 0, 1, C(0, 0, 38, '#15102f', `stroke="${RG}" stroke-width="5"`) + R(-14, -18, 10, 36, CR, 'rx="3"') + R(4, -18, 10, 36, CR, 'rx="3"')), 'stamp')
            + IN(tel ? 110 : 700, tel ? 500 : 130, k.attend, chip(tel ? 'Le paiement|attend' : 'Le paiement attend', JA, 24), 'stamp')
            + IN(tel ? 240 : 700, tel ? 676 : 496, k.controle, chip('Un contrôle, jamais', RG, 26), 'stamp'))),
      tick(t, $) { const g = $('resume'); if (g) { const p = pr(t, k.sans - 0.2, 0.7, E.in); g.setAttribute('transform', `translate(${n(-p * 120)} ${n(p * 40)}) rotate(${n(-p * 10)})`); g.style.opacity = 1 - p; } },
    };
  };

  /* 10. Le remplaçant : le parachute de secours, à faire sauter tous les jours. */
  plans['Le remplaçant'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440;
    const defaut = (i, titre, txt, c, a) => IN(tel ? 320 : 660, (tel ? 250 : 170) + i * (tel ? 130 : 112), a, fiche(tel ? 300 : 440, tel ? 104 : 90) + R(tel ? -150 : -220, tel ? -52 : -45, 14, tel ? 104 : 90, c, 'rx="6"') + T(8, -8, titre, { s: tel ? 22 : 28, f: '#3a2044', w: 900, max: tel ? 264 : 400 }) + T(8, 28, txt, { s: 19, f: '#6a2c5a', max: tel ? 264 : 400 }), 'droite', { z: k.jours - 0.4 });
    return {
      html: terre(W, H, sol, { g: 47 })
        + ph(0, k.jours - 0.4, IN(tel ? 82 : 190, sol + (tel ? 80 : 60), k.fallback - 0.2, R(-70, -18, 140, 18, U('bois'), ct(3)) + L('M-56 0v26M56 0v26', '#6e4023', 10) + G(0, -14, K(0, 0, tel ? 0.85 : 1.1, caisse())), 'rise')
          + mob('voileR', voile(tel ? 60 : 88, '#b8a8c8', '#ded5e6'))
          + IN(tel ? 240 : 240, tel ? 130 : 116, k.fallback, terme('Fallback', 'le remplaçant', JA, tel ? 330 : 340), 'stamp')
          + IN(tel ? 100 : 200, tel ? 262 : 234, k.joue, chip(tel ? 'Jamais|joué…' : 'Jamais joué…', CR, 22), 'pop', { z: k.prompt })
          + IN(tel ? 320 : 660, tel ? 340 : 270, k.rate, neon(0, 0, 'Le jour J,|il rate', tel ? 40 : 60, RG), 'stamp', { z: k.prompt - 0.3 })
          + defaut(0, 'Le prompt', 'pas réglé pour lui', RG, k.prompt) + defaut(1, 'Les options', 'pas toutes là', OR, k.options) + defaut(2, 'Le cache', 'repart de zéro : plus de quota', VI, k.cache))
        /* tous les jours */
        + ph(k.jours - 0.4, k.droit - 0.4, IN(W / 2, tel ? 120 : 104, k.jours, chip('Le faire jouer tous les jours', VE, tel ? 22 : 30), 'stamp')
          + G(tel ? 130 : 260, sol + 70, cible(tel ? 120 : 220)) + G(tel ? 370 : 760, sol + 70, cible(tel ? 90 : 130)) + many(20, (i) => mob('q' + i, mini(i === 7 ? '#e86a8a' : TU)))
          + G(tel ? 130 : 260, sol + 130, chip('Modèle principal', TU, 20)) + G(tel ? 370 : 760, sol + 130, chip('Secours', '#e86a8a', 20))
          + IN(W / 2, tel ? 210 : 180, k.pct, neon(0, 12, '1 à 5 %', tel ? 60 : 72, JA), 'stamp') + IN(W / 2, tel ? 264 : 234, k.pct + 0.3, chip('des vraies demandes', CR, 22), 'rise')
          + IN(tel ? 370 : 760, tel ? 330 : 280, k.tests, chip('Mêmes tests', VE, 22) + G(0, 52, ok(22)), 'pop'))
        /* le droit de jouer */
        + ph(k.droit - 0.4, null, IN(W / 2, tel ? 130 : 104, k.droit, chip('A-t-il le droit de jouer ?', JA, tel ? 24 : 30), 'drop')
          + G(W / 2, tel ? 420 : 320, EL(0, 0, tel ? 210 : 330, tel ? 150 : 140, '#3f6b62', `stroke="${CR}" stroke-width="5" stroke-dasharray="16 12"`) + R(-8, -8, 16, 16, 'none'))
          + IN(tel ? 150 : 340, tel ? 450 : 370, k.droit + 0.3, K(0, 0, 1, caisse('principal', { s: 18 })), 'drop') + IN(tel ? 330 : 620, tel ? 450 : 370, k.droit + 0.7, K(0, 0, 1, caisse('secours', { s: 18 })), 'drop')
          + IN(W / 2, tel ? 520 : 420, k.region, chip(tel ? 'Mêmes données,|même région' : 'Les mêmes données, dans la même région', VE, 26), 'stamp')),
      tick(t, $) {
        const p = pr(t, k.rate - 0.4, 0.9, E.out);
        pose($, 'voileR', (tel ? 82 : 190) + p * 20, sol + (tel ? 80 : 60) - (tel ? 150 : 190) + p * (tel ? 60 : 80), 1 - 0.3 * p, t > k.fallback ? 1 : 0, p * 70);
        for (let i = 0; i < 20; i++) { const a = k.jours - 0.2 + i * 0.24, u = (t - a) / 2.2, v = u > 0 ? u % 1 : 0, sec = i === 7 || i === 19; pose($, 'q' + i, (sec ? (tel ? 370 : 760) : (tel ? 60 : 130) + ((i * 67) % (tel ? 140 : 260))), lerp(tel ? 300 : 150, sol + 66, v), sec ? 1.5 : 1.1, u > 0 ? cl(v * 6) : 0); }
      },
    };
  };

  /* 11. Le refus : la caisse revient tamponnée NON. */
  plans['Il a dit non'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440;
    const cx = tel ? 120 : 220;
    const non = R(-52, -30, 104, 56, '#fff4da', `rx="8" stroke="${RG}" stroke-width="6"`) + T(0, 11, 'NON', { s: 36, f: '#c01c3c', w: 900 });
    return {
      html: terre(W, H, sol, { g: 53 })
        + ph(0, k.meme - 0.3, G(cx, sol + 70, cible(tel ? 100 : 160)) + IN(cx, sol + 68, k.cas, K(0, 0, tel ? 1.1 : 1.3, caisse()), 'drop') + IN(cx, sol + 10, k.decroche + 0.6, K(0, 0, 1.2, non), 'stamp')
          + IN(tel ? 380 : 540, sol + (tel ? 110 : 80), k.decroche, perso('robot', tel ? 160 : 220) + G(0, 4, plaque('Claude', '', 19)), 'droite')
          + IN(W / 2, tel ? 110 : 104, k.cas, chip('Ce n’est pas une panne', CR, 26), 'drop', { z: k.refusal })
          + IN(W / 2, tel ? 140 : 130, k.refusal, terme('Refusal', 'Claude décline la demande', RG, tel ? 380 : 420), 'stamp')
          + ph(k.lis - 0.3, null, G(tel ? 240 : 760, tel ? 320 : 270, fiche(tel ? 400 : 330, tel ? 190 : 210) + T(0, tel ? -50 : -58, 'stop_reason : refusal', { s: 22, f: '#c01c3c', w: 900 })
            + mob('debut', many(3, (i) => R(-140, -22 + i * 30, 280 - i * 70, 14, '#b49a7c', 'rx="5"')) + T(0, 78, 'début de réponse', { s: 19, f: '#6a2c5a' }))
            + IN(0, tel ? 20 : 20, k.jette + 0.5, chip('Jeté', RG, 30), 'stamp'))))
        /* un autre modèle, une fois */
        + ph(k.meme - 0.3, k.tour - 0.3, G(tel ? 120 : 250, sol + 80, cible(tel ? 100 : 150)) + G(tel ? 360 : 710, sol + 80, cible(tel ? 100 : 150))
          + IN(tel ? 120 : 250, sol + 70, k.meme, K(0, 0, 1.1, caisse()) + G(0, -46, non), 'drop') + IN(tel ? 120 : 250, tel ? 400 : 260, k.meme + 0.4, chip(tel ? 'Même modèle :|même non' : 'Même numéro, même non', RG, 24), 'pop')
          + IN(tel ? 360 : 710, sol + 70, k.essaie, K(0, 0, tel ? 0.85 : 1, saut('', { a: VI })), 'haut', { d: 1.2 }) + IN(tel ? 360 : 710, tel ? 300 : 190, k.essaie, chip(tel ? 'Autre modèle :|un seul essai' : 'Autre modèle : un seul essai', VE, 24), 'stamp')
          + IN(W / 2, tel ? 150 : 104, k.normale, chip('La demande est normale ?', CR, 24), 'drop') + IN(W / 2, tel ? 680 : 518, k.seule, chip('L’API sait le faire : server-side fallback', TU, tel ? 19 : 24), 'rise'))
        /* pas le tour de tous */
        + ph(k.tour - 0.3, k.attention - 0.3, many(4, (i) => { const x = tel ? 130 + (i % 2) * 220 : 140 + i * 226, y = tel ? 380 + Math.floor(i / 2) * 180 : sol + 60; return IN(x, y, k.tour + i * 0.35, cible(tel ? 90 : 95) + K(0, -2, 0.85, caisse()) + G(0, -40, K(0, 0, 0.8, non)), 'drop'); })
          + IN(W / 2, tel ? 140 : 130, k.tour, chip(tel ? 'Le tour de tous les modèles ?' : 'Faire le tour de tous les modèles ?', CR, tel ? 21 : 28), 'drop')
          + IN(W / 2, tel ? 420 : 280, k.contourner, fiche(tel ? 420 : 560, 110, '#c01c3c') + T(0, -6, 'Non : c’est contourner', { s: tel ? 30 : 40, f: '#fff', w: 900 }) + T(0, 34, 'une sécurité', { s: tel ? 26 : 30, f: '#fff' }), 'stamp'))
        /* pas pour une panne */
        + ph(k.attention - 0.3, null, IN(W / 2, tel ? 130 : 110, k.attention, chip('Ce secours-là : les refus seulement', JA, tel ? 21 : 30), 'drop')
          + G(tel ? 240 : 300, sol + 70, cible(tel ? 180 : 220)) + IN(tel ? 240 : 300, sol + 60, k.attention, K(0, 0, tel ? 1 : 1.15, saut('', { a: VI })), 'haut', { d: 1 })
          + ph(k.panne - 0.8, null, G(tel ? 380 : 720, tel ? 270 : 280, AMB('bob', 6, 1.6, F('M-110 30q-14-50 36-52q8-52 66-42q30-40 74-6q54-4 50 48q40 16 10 52z', '#3a3566', ct(4))) + F('M-6 40l-30 60h24l-14 54 62-76h-26l20-38z', JA, ct(3)) + T(0, 24, '529', { s: 46, f: '#ffd0d6', w: 900 }))
            + IN(tel ? 240 : 720, tel ? 680 : 500, k.panne, chip('Une panne passe à travers', RG, 24), 'stamp'))),
      tick(t, $) { const g = $('debut'); if (g) { const p = pr(t, k.jette, 0.8, E.in); g.setAttribute('transform', `translate(${n(-p * 60)} ${n(p * 110)}) rotate(${n(-p * 24)})`); g.style.opacity = t > k.lis ? 1 - p : 0; } },
    };
  };

  /* 12. Remboursé deux fois : le colis disparaît dans le nuage, puis porte son numéro. */
  plans['Remboursé deux fois'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440, banque = tel ? [350, sol + 90] : [720, sol + 40], agent = tel ? [86, sol + 120] : [150, sol + 80];
    const bat = F('M-80-110L0-160 80-110z', '#c9b8f2', ct(4)) + [-54, -18, 18, 54].map((x) => R(x - 9, -104, 18, 74, CR, ct(2.5))).join('') + R(-84, -30, 168, 30, '#c9b8f2', ct(3)) + T(0, -8, 'La banque', { s: 22, f: '#1a0b2e' });
    const nuage = F('M-120 40q-20-60 40-62q8-60 72-50q36-46 86-6q60-8 56 52q46 18 12 66z', '#d9cbe8', ct(4));
    return {
      html: terre(W, H, sol, { g: 59 })
        + G(banque[0], banque[1], bat) + IN(agent[0], agent[1], 0, perso('robot', tel ? 150 : 200) + G(0, 4, plaque('L’agent', '', 19)), 'gauche')
        + IN(W / 2, tel ? 104 : 92, k.danger, chip('Le plus dangereux', RG, 28), 'drop', { z: k.parti - 0.3 })
        + ph(0, k.solution - 0.3, mob('envoi', K(0, 0, tel ? 0.75 : 0.85, saut('€', { s: 30, a: JA })))
          + IN(tel ? 150 : 220, tel ? 270 : 250, k.moreau, chip(tel ? 'Remboursement :|M. Moreau' : 'Rembourser M. Moreau', CR, 22), 'pop', { z: k.parti - 0.3 })
          + IN(tel ? 290 : 500, tel ? 250 : 190, k.coupe - 0.6, AMB('bob', 5, 2.6, K(0, 0, tel ? 0.85 : 1.1, nuage)), 'droite')
          + IN(tel ? 150 : 260, tel ? 360 : 300, k.coupe, chip('La ligne coupe', RG, 24), 'stamp', { z: k.parti - 0.3 })
          + IN(W / 2, tel ? 130 : 96, k.parti - 0.3, neon(0, 12, 'Parti, ou pas parti ?', tel ? 38 : 54, JA, { max: W - 40 }), 'stamp')
          + IN(tel ? 292 : 500, tel ? 256 : 200, k.sait, neon(0, 18, '?', 90, RG), 'pop')
          + IN(tel ? 126 : 260, tel ? 380 : 300, k.payer, chip(tel ? 'Rappeler :|payer 2 fois ?' : 'Rappeler : payer deux fois ?', RG, 22), 'gauche')
          + IN(tel ? 356 : 740, tel ? 380 : 230, k.jamais, chip(tel ? 'Ne rien faire :|jamais payé ?' : 'Ne rien faire : jamais payé ?', VI, 22), 'droite'))
        /* le numéro */
        + ph(k.solution - 0.3, null, IN(tel ? 240 : 360, tel ? 250 : 210, k.solution, fiche(tel ? 420 : 470, 120) + C(tel ? -186 : -212, 0, 9, '#3a1a30') + T(10, -14, 'Un numéro pour l’opération', { s: 20, f: '#6a2c5a' }) + T(10, 32, 'remboursement 4210', { s: tel ? 32 : 38, f: '#3a2044', w: 900, max: 370 }), 'drop', { z: k.key })
          + mob('colis1', K(0, 0, tel ? 0.75 : 0.85, saut('4210', { a: JA }))) + mob('colis2', K(0, 0, tel ? 0.75 : 0.85, saut('4210', { a: JA })))
          + IN(banque[0] - (tel ? 60 : 30), banque[1] - (tel ? 200 : 200), k.garde, ecran(tel ? 150 : 170, 76, VE) + T(0, -6, 'Noté :', { s: 19 }) + T(0, 24, '4210 ✓', { s: 26, f: VE, w: 900 }), 'pop', { z: k.deja })
          + IN(banque[0] - (tel ? 50 : 20), banque[1] - (tel ? 200 : 200), k.deja, fiche(tel ? 170 : 210, 82, VE) + T(0, 12, 'Déjà fait', { s: 32, f: '#06321f', w: 900 }), 'stamp')
          + IN(tel ? 120 : 330, tel ? 400 : 330, k.rappelle, chip('Même numéro', CR, 22), 'pop', { z: k.key })
          + IN(W / 2, tel ? 150 : 150, k.key, terme('Idempotency key', 'un numéro par opération', JA, tel ? 440 : 500), 'stamp')),
      tick(t, $) {
        const p = pr(t, k.moreau + 0.3, Math.max(1.2, k.coupe - k.moreau), E.lin);
        pose($, 'envoi', lerp(agent[0] + 60, tel ? 290 : 500, p), lerp(agent[1] - 80, tel ? 300 : 260, p) - Math.sin(p * Math.PI) * 60, 1, t > k.moreau && p < 1 ? 1 : 0);
        const a = pr(t, k.num - 0.2, 2, E.io);
        pose($, 'colis1', lerp(agent[0] + 60, banque[0] - (tel ? 110 : 150), a), lerp(agent[1], banque[1] + 10, a) - Math.sin(a * Math.PI) * (tel ? 130 : 180), 1, t > k.num - 0.2 ? 1 : 0);
        const b = pr(t, k.rappelle, Math.max(1, k.deja - k.rappelle), E.out), r = pr(t, k.deja + 0.1, 0.8, E.io);
        pose($, 'colis2', lerp(agent[0] + 60, banque[0] - (tel ? 40 : 40), b) - r * (tel ? 130 : 220), lerp(agent[1] - 20, banque[1] - 60, b) - Math.sin(b * Math.PI) * 120 + r * 60, 1 - r * 0.15, t > k.rappelle ? 1 - pr(t, k.key, 0.5) : 0, -r * 14);
      },
    };
  };

  /* 13. Le bon numéro : au hasard, celui de l'appel d'outil, celui de l'intention. */
  plans['Le bon numéro'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 430, xs = tel ? [86, 240, 394] : [200, 480, 760];
    const lot = (tags, a, pas, c) => tags.map((tg, i) => IN(xs[i], sol + 80, a + i * pas, cible(tel ? 66 : 110) + K(0, -2, tel ? 0.74 : 0.85, saut(tg, { a: c, s: 29, r: 66, l: 100 })), 'haut', { d: 0.9 })).join('');
    const tete = (txt, c, a) => IN(W / 2, tel ? 130 : 104, a, chip(txt, c, tel ? 24 : 30), 'drop');
    const res = (txt, c, a) => IN(W / 2, tel ? 680 : 510, a, chip(txt, c, tel ? 22 : 28), 'stamp');
    return {
      html: terre(W, H, sol, { g: 61 })
        + ph(0, k.hasard - 0.3, tete('Quel numéro choisir ?', JA, 0) + IN(W / 2, sol + 60, 0, cible(tel ? 150 : 200) + K(0, -2, tel ? 1.15 : 1.3, caisse('?', { s: 36 })), 'rise')
          + ['7f3', 'toolu_…', 'rembourser:4210'].map((x, i) => IN(xs[i], tel ? 300 + i * 40 : 230, k.choisir + i * 0.25, AMB('bob', 6, 2.2, chip(x, [RG, OR, TU][i], 20), i * 0.3), 'pop')).join(''))
        + ph(k.hasard - 0.3, k.appel - 0.3, tete('Au hasard, à chaque essai', RG, k.hasard - 0.2) + lot(['x7Q', 'm2K', 'p9Z'], k.hasard, 0.6, '#e86a8a')
          + IN(W / 2, tel ? 220 : 180, k.nouveau, chip(tel ? 'La banque croit que|tout est nouveau' : 'La banque croit que tout est nouveau', CR, 24), 'pop') + res('3 essais : 3 paiements', RG, k.nouveau + 0.5))
        + ph(k.appel - 0.3, k.bon - 0.3, tete(tel ? 'L’identifiant de l’appel d’outil' : 'L’identifiant de l’appel d’outil (tool_use)', OR, k.appel - 0.2)
          + lot(['id A', 'id A'], k.appel, 0.7, OR) + IN(xs[0] + (xs[1] - xs[0]) / 2, tel ? 230 : 190, k.appel + 1.2, chip('Réessai : même identifiant', VE, tel ? 19 : 22), 'pop', { z: k.redemande })
          + IN(xs[2], sol + 80, k.redemande + 0.6, cible(tel ? 66 : 110) + K(0, -2, tel ? 0.74 : 0.85, saut('id B', { a: '#e86a8a', s: 26, r: 66, l: 100 })), 'haut', { d: 0.9 })
          + IN(W / 2, tel ? 230 : 190, k.redemande, chip(tel ? 'Claude redemande :|un autre identifiant' : 'Claude redemande : un autre identifiant', RG, 24), 'stamp'))
        + ph(k.bon - 0.3, k.ecrire - 0.3, tete('Le bon : celui de l’intention', VE, k.bon - 0.2) + G(tel ? 240 : 700, sol + 80, cible(tel ? 130 : 160))
          + IN(tel ? 240 : 700, sol + 70, k.bon, K(0, 0, tel ? 1.15 : 1.4, caisse('4210', { s: 26 })), 'drop')
          + IN(tel ? 240 : 300, tel ? 260 : 220, k.intention, fiche(tel ? 390 : 420, 100) + T(0, 12, 'rembourser:4210', { s: tel ? 36 : 40, f: '#14684a', w: 900, max: 360 }), 'stamp')
          + IN(tel ? 240 : 300, tel ? 346 : 310, k.change, chip('Il ne change jamais', VE, 24), 'pop', { z: k.code })
          + IN(tel ? 124 : 220, tel ? 370 : 330, k.code, chip('Ton code le fabrique', TU, tel ? 19 : 22), 'gauche') + IN(tel ? 356 : 480, tel ? 420 : 380, k.verifie, chip('La banque le vérifie', JA, tel ? 19 : 22), 'droite'))
        + ph(k.ecrire - 0.3, null, G(tel ? 240 : 480, sol + 80, cible(tel ? 190 : 320))
          + IN(W / 2, tel ? 230 : 200, k.ecrire, fiche(tel ? 420 : 520, 130) + T(0, -22, 'Consigne à Claude :', { s: 20, f: '#6a2c5a' }) + T(0, 26, '« Ne rembourse pas deux fois »', { s: tel ? 24 : 32, f: '#3a2044', w: 900, max: tel ? 390 : 480 }), 'drop')
          + IN(W / 2, tel ? 340 : 300, k.suffit, chip('Ça ne suffit pas', RG, 30), 'stamp')
          + IN(tel ? 130 : 330, sol + 70, k.reseau, K(0, 0, 1, caisse('€', { s: 30 })), 'gauche') + IN(tel ? 350 : 630, sol + 70, k.reseau + 0.5, K(0, 0, 1, caisse('€', { s: 30 })), 'droite')
          + res('Le réseau ne lit pas les consignes', JA, k.reseau)),
    };
  };

  /* 14. La saga : trois cibles, des options posées, puis tout confirmé ou tout relâché. */
  plans['Tout, ou rien'] = ({ k, W, H, tel }) => {
    const sol = tel ? 530 : 390, xs = tel ? [86, 240, 394] : [200, 480, 760], y = sol + 70;
    const noms = ['Vol', 'Hôtel', 'Voiture'], cols = [VI, '#e86a8a', TU];
    const cibles = xs.map((x, i) => G(x, y, cible(tel ? 70 : 120)) + G(x, y + (tel ? 46 : 52), chip(noms[i], cols[i], 22))).join('');
    const colis = (i, tag, a, fx = 'haut') => IN(xs[i], y - 4, a, K(0, 0, tel ? 0.72 : 0.85, saut(tag, { a: cols[i], r: 66, s: 30 })), fx, { d: 0.9 });
    return {
      html: terre(W, H, sol, { g: 67 }) + ph(0, k.pas - 0.4, cibles)
        + ph(0, k.options - 0.4, colis(0, '€', k.vol) + colis(1, '?', k.hotel) + colis(2, '€', k.voiture)
          + IN(W / 2, tel ? 120 : 100, k.ensemble, chip(tel ? 'Plusieurs choses|à réussir ensemble' : 'Plusieurs choses à réussir ensemble', JA, 26), 'drop', { z: k.non })
          + IN(xs[1], y - (tel ? 60 : 70), k.non, K(0, 0, 1.4, ko(28)), 'stamp') + IN(W / 2, tel ? 120 : 100, k.non, chip('L’hôtel dit non', RG, 28), 'stamp')
          + IN(tel ? 160 : 260, tel ? 210 : 180, k.inutile, chip(tel ? 'Le billet payé|ne sert à rien' : 'Le billet payé ne sert à rien', CR, 22), 'pop'))
        + ph(k.options - 0.4, k.pas - 0.4, IN(W / 2, tel ? 120 : 100, k.options, chip('Des options gratuites, partout', TU, tel ? 22 : 30), 'drop', { z: k.confirme })
          + xs.map((x, i) => IN(x, y - 6, k.options + 0.3 + i * 0.3, fanion(cols[i], false) + G(-34, -160, chip('option', CR, 19)), 'leve', { z: i === 1 ? k.seul : k.relache + 0.3 })).join('')
          + xs.map((x, i) => IN(x, tel ? 300 : 200, k.oui + i * 0.18, ok(30), 'stamp', { z: k.seul - 0.2 })).join('')
          + IN(W / 2, tel ? 120 : 100, k.confirme, chip('3 oui : on confirme tout', VE, tel ? 24 : 30), 'stamp', { z: k.seul })
          + IN(W / 2, tel ? 120 : 100, k.seul, chip('Un seul non : on relâche les autres', RG, tel ? 20 : 30), 'stamp')
          + IN(xs[1], tel ? 300 : 200, k.seul, ko(32), 'stamp')
          + mob('lib0', mini(cols[0])) + mob('lib2', mini(cols[2])))
        + ph(k.pas - 0.4, null, IN(W / 2, tel ? 110 : 96, k.pas, chip('Pas d’option ?', JA, 28), 'drop', { z: k.saga })
          + DRAW(`M${tel ? 40 : 90} ${y}H${tel ? 440 : 870}`, CR, 5, k.pas, 1.2)
          + ['Étape 1', 'Étape 2', tel ? 'Sans retour' : 'Ne s’annule pas'].map((tx, i) => IN(xs[i], y - 4, (i === 2 ? k.dernier : k.pas + i * 0.4), K(0, 0, tel ? 0.9 : 1, caisse()) + G(0, 32, chip(tx, i === 2 ? RG : TU, tel ? 19 : 22)), 'drop')).join('')
          + IN(tel ? 240 : 760, tel ? 180 : 190, k.dernier, chip(tel ? 'Pour la fin : ce qui|ne s’annule pas' : 'Pour la fin : l’irréversible', RG, 22), 'pop', { z: k.saga })
          + DRAW(`M${xs[1]} ${y - 100}C${xs[1]} ${y - 190} ${xs[0]} ${y - 190} ${xs[0]} ${y - 104}`, JA, 7, k.defaire, 1) + IN(xs[0], y - 100, k.defaire + 0.8, F('M0 10l-14-22h28z', JA, ct(2)), 'pop')
          + IN((xs[0] + xs[1]) / 2, y - (tel ? 210 : 196), k.defaire, chip('défaire', JA, 24), 'pop')
          + IN(W / 2, tel ? 170 : 130, k.saga, terme('Saga', 'chaque étape sait se défaire', JA, tel ? 400 : 440), 'stamp')
          + IN(W / 2, tel ? 694 : 230, k.code, chip('C’est ton code qui la tient, pas l’agent', VE, tel ? 19 : 24), 'stamp')),
      tick(t, $) {
        [0, 2].forEach((i) => { const p = pr(t, k.relache, 1.6, E.in); pose($, 'lib' + i, xs[i] + 30, lerp(y - 4, 150, p), 2.2, t > k.relache && p < 1 ? 1 : 0, Math.sin(t * 4) * 8); });
      },
    };
  };

  /* 15. Le défi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 620 : 470;
    const carte = (it, i) => {
      const w = tel ? 444 : 270, h = tel ? 92 : 190, x = tel ? 240 : 186 + i * 294, y = tel ? 400 + i * 108 : 370;
      const txt = [['Couper, passer au', 'secours testé'], ['Demander plus', 'de quota'], ['Réessayer chaque', 'seconde']][i];
      return IN(x, y, it.a, fiche(w, h) + G(tel ? -178 : 0, tel ? 0 : -44, C(0, 0, 28, [TU, OR, VI][i], ct(3)) + T(0, 11, String(i + 1), { s: 32, f: '#1a0b2e', w: 900 }))
        + T(tel ? 10 : 0, tel ? -6 : 24, txt.join('|'), { s: tel ? 24 : 25, f: '#3a2044', w: 900, max: tel ? 300 : 246 }), 'haut', { d: 0.8 })
        + IN(x + w / 2 - 24, y - h / 2 + 18, k.bonne, i === 0 ? ok(30) : ko(24), 'stamp');
    };
    return {
      html: terre(W, H, sol, { g: 71 })
        + IN(W / 2, tel ? 130 : 104, k.toi, neon(0, 10, 'À toi', tel ? 52 : 60, JA), 'stamp', { z: k.lundi })
        + IN(W / 2, tel ? 340 : 280, k.toi, K(0, 0, 1.3, AMB('sway', 4, 3, saut('?', { s: 30 }))), 'haut', { z: k.lundi - 0.3 })
        + IN(tel ? 240 : 480, tel ? 180 : 154, k.lundi, ecran(tel ? 440 : 760, tel ? 180 : 130, RG)
          + T(0, tel ? -50 : -24, 'Lundi matin', { s: 20, f: '#cfe0ff' }) + T(0, tel ? 0 : 20, tel ? 'Des 529 depuis|10 minutes' : 'Des 529 depuis 10 minutes', { s: tel ? 30 : 36, f: '#ffd0d6', w: 900 })
          + IN(0, tel ? 72 : 48, k.cinq, T(0, 0, 'quota utilisé : 5 %', { s: 22, f: VE }), 'fade'), 'drop')
        + items.map(carte).join('')
        + ph(k.tentante, k.file, IN(W / 2, tel ? 306 : 242, k.tentante, chip(tel ? '2 : un 529 ne parle pas de toi' : 'La 2 tente, mais un 529 ne parle pas de toi', JA, tel ? 20 : 24), 'pop'))
        + IN(W / 2, tel ? 306 : 242, k.file, chip(tel ? '3 : du monde en plus dans la file' : 'La 3 ajoute du monde dans la file', RG, tel ? 20 : 24), 'stamp')
        + ph(k.bonne - 5.5, k.bonne, many(5, (i) => G(W / 2 - 88 + i * 44, tel ? 306 : 250, `<g data-id="pt${i}">${C(0, 0, 13, JA, ct(2.5))}</g>`))),
      tick(t, $) { for (let i = 0; i < 5; i++) { const g = $('pt' + i); if (g) g.style.opacity = t > k.bonne - 5 + i ? 0.2 : 1; } },
    };
  };

  /* 16. À retenir : le secours s'ouvre, puis la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 440;
    const regle = [[k.regarde, 'Regarde pourquoi|ça a échoué', TU, C(-8, -8, 30, '#bdf6ff', `fill-opacity=".3" stroke="${O}" stroke-width="8"`) + L('M14 14l28 28', O, 12)],
      [k.doucement, 'Rappelle doucement|et peu de fois', JA, C(0, 0, 38, CR, ct(5)) + L('M0-24V0l18 12', '#c9463f', 7)],
      [k.numero, 'Un numéro à ce qui|n’arrive qu’une fois', '#e86a8a', K(0, 40, 0.85, caisse('4210', { s: 26 }))]];
    return {
      html: terre(W, H, sol, { g: 73 })
        + ph(0, k.retiens - 0.4, IN(W / 2, tel ? 120 : 104, k.samedi, chip('Samedi suivant : nouvelle surcharge', VI, tel ? 20 : 28), 'drop')
          + G(W / 2, sol + 70, cible(tel ? 150 : 220)) + mob('chute', G(0, -148, voile(72, '#7a6a8a', '#a99ab8')) + '') + mob('colis', caisse('4210', { s: 26 })) + mob('res', suspentes(94, 110) + voile(94, '#e8486a', CR))
          + IN(W / 2 + (tel ? 130 : 250), tel ? 300 : 260, k.secours, chip(tel ? 'Le secours|prend le relais' : 'Le secours prend le relais', VE, 22), 'pop')
          + IN(W / 2 - (tel ? 150 : 250), tel ? 300 : 260, k.seconde, chip('1 s', JA, 34), 'stamp')
          + IN(W / 2, tel ? 680 : 516, k.personne, chip('Personne n’est remboursé deux fois', VE, tel ? 20 : 26), 'stamp')
          + IN(W / 2 + (tel ? 100 : 130), sol + 30, k.personne, fanion(), 'leve'))
        + ph(k.retiens - 0.4, null, IN(W / 2, tel ? 120 : 104, k.retiens, neon(0, 10, 'La règle', tel ? 46 : 56, JA), 'stamp')
          + regle.map(([a, txt, c, ico], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 260 + i * 160 : 320; return IN(x, y, a, fiche(tel ? 430 : 276, tel ? 140 : 270) + R(tel ? -215 : -138, tel ? -70 : -135, tel ? 430 : 276, 14, c, 'rx="6"') + G(tel ? -146 : 0, tel ? 4 : -38, ico) + T(tel ? 56 : 0, tel ? -6 : 64, txt, { s: tel ? 23 : 25, f: '#3a2044', w: 900, max: tel ? 280 : 250 }), 'haut', { d: 0.9 }); }).join('')),
      tick(t, $) {
        const y = sol + 66, ouvre = pr(t, k.secours, 0.45, E.back), p = pr(t, k.samedi, Math.max(1, k.secours - k.samedi), E.in), q = pr(t, k.secours, Math.max(1.5, k.retiens - k.secours - 1.5), E.out);
        const yc = t < k.secours ? lerp(tel ? 270 : 210, 300, p) : lerp(300, y, q);
        pose($, 'colis', W / 2 + Math.sin(t * 2) * 5 * (1 - q), yc, 1, 1);
        pose($, 'res', W / 2, yc - 176, ouvre, t > k.secours ? 1 : 0);
        pose($, 'chute', W / 2 - 90 * cl((t - k.secours + 0.6) / 1), yc - 20 + 60 * p, 0.7, t < k.secours ? 1 : 0, -50 * p);
      },
    };
  };

  /* 17. Trois caisses pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, sol = tel ? 620 : 460;
    const courts = ['Débit et quotas', 'Exécution durable', 'Supervision et SLO'];
    return {
      html: terre(W, H, sol, { g: 79 }) + IN(W / 2, tel ? 120 : 100, 0, neon(0, 10, 'Pour aller plus loin', tel ? 36 : 46, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => {
          const w = tel ? 440 : 276, h = tel ? 130 : 280, px = tel ? 240 : 180 + i * 300, py = tel ? 250 + i * 156 : 340, c = [JA, VI, RG][i];
          return IN(px, py, 0.2 + i * 0.3, `<a href="#/m/${x.vers}">${fiche(w, h)}${G(tel ? -160 : 0, tel ? 44 : -8, K(0, 0, tel ? 0.55 : 0.8, saut('', { a: c })))}${T(tel ? 50 : 0, tel ? -14 : 42, x.quoi, { s: 22, f: '#6a2c5a', max: tel ? 290 : 250 })}${T(tel ? 50 : 0, tel ? 26 : 88, courts[i], { s: tel ? 26 : 25, f: '#3a2044', w: 900, max: tel ? 290 : 250 })}</a>`, 'haut', { d: 0.9 })
            + IN(px + w / 2 - 26, py - h / 2 + 6, x.a, ok(22), 'stamp');
        }).join(''),
    };
  };

  /* Le passage d'un plan au suivant : l'avion traverse et tire derrière lui la toile qui découvre la scène. */
  const dessus = ({ W }) => ({ html: R(-10, -10, W + 20, 78, U('haut')) + '<g data-id="pass" opacity="0"></g>' });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-60, W + 260, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 110)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = many(Math.ceil(H / 60) + 1, (i) => C(-96 - (i % 2) * 18, i * 60, 46, '#f6d3c8', 'opacity=".55"') + C(-90 - ((i + 1) % 2) * 14, i * 60 + 26, 34, '#fff1e6', 'opacity=".85"')) + G(0, H * 0.4, K(0, 0, tel ? 0.9 : 1.1, `<g transform="scale(-1 1)">${avion(1)}</g>`)); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
  }

  FM.films['fiabilite'] = { defs, plans, dessus, passage, dur: 0.85 };
})();
