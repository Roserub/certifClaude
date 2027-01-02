/* Débit et quotas : le portique d'autoroute affiche TOKEN LIMIT REACHED, barrière baissée (429) ; le réservoir de jetons (le quota de la minute) et les trois cadrans disent quelle limite bloque. */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'me', ['#3f3066', '#b8a4e0', '#efe6ff', '#7c68ac', '#2c2050'], 1, 0)}${lg(p + 'mh', ['#efe6ff', '#a68fd4', '#3b2b63'])}${lg(p + 'or', ['#ffeaa8', '#e4a338', '#8a5310'], 1, 1)}${lg(p + 'ac', ['#6a5a9a', '#2b1f4a'])}${lg(p + 've', ['#ffffff', '#c9b8ff', '#ffffff', '#b7a4f0', '#ffffff'], 1, 0)}${lg(p + 'co', ['#ffd47a', '#f0a437', '#b26a17'])}</defs>`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0a0418" opacity=".55"/>`;
  const jeton = (p, x, y, r) => `<ellipse cx="${x}" cy="${y + 4}" rx="${r}" ry="${r * 0.42}" fill="#7a470c"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.42}" fill="url(#${p}or)"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.6}" ry="${r * 0.22}" fill="none" stroke="#9a6418" stroke-width="1.5"/>`;
  /* Un tuyau avec son reflet. */
  const tuyau = (d, e = 30) => L(d, '#1c1236', e + 6, 'style="stroke-linecap:butt"') + L(d, '#7a64ad', e, 'style="stroke-linecap:butt"') + L(d, '#d9ccff', e * 0.18, 'opacity=".7" transform="translate(-3 -6)"');
  const bride = (p, x, y, l, h) => R(x - l / 2, y - h / 2, l, h, `url(#${p}or)`, 'rx="4"');
  const volant = (x, y, r) => rond(x, y, r, 'none', 'stroke="#ff5c74" stroke-width="9"') + L(`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, '#ff5c74', 5) + rond(x, y, 8, '#ffd0d6');
  /* Le réservoir : cuve cerclée avec hublot vertical où l'on voit le niveau des jetons. Origine : sol, milieu ; 260 x 420. */
  const cuve = (p) => {
    let tas = '';
    for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) tas += jeton(p, -51 + i * 34 + (j % 2) * 9 - 4, -92 - j * 20, 21);
    return ombre(8, 2, 170, 16) + R(-108, -60, 26, 60, `url(#${p}me)`) + R(82, -60, 26, 60, `url(#${p}me)`) + R(-122, -10, 54, 12, '#2b1f4a', 'rx="3"') + R(68, -10, 54, 12, '#2b1f4a', 'rx="3"')
      + F('M-130-340Q-130-414 0-414T130-340V-70Q130-34 0-34T-130-70Z', `url(#${p}me)`) + F('M-130-340Q0-306 130-340', 'none', 'stroke="#2c2050" stroke-width="3"')
      + [-340, -204, -70].map((y) => F(`M-133 ${y - 7}Q0 ${y + 29} 133 ${y - 7}V${y + 7}Q0 ${y + 43}-133 ${y + 7}Z`, `url(#${p}or)`)).join('')
      + fois(9, (i) => rond(-112 + i * 28, -322 + 18 * Math.sin((i / 8) * 3.14), 3, '#f1e9ff'))
      + R(-76, -296, 152, 232, `url(#${p}or)`, 'rx="70"') + R(-68, -288, 136, 216, '#170d30', 'rx="62"') + `<clipPath id="${p}h"><rect x="-68" y="-288" width="136" height="216" rx="62"/></clipPath><g clip-path="url(#${p}h)">${lueur(p + 'j', 0, -120, 100, 130, '#ffb23e', 0.6)}${tas}</g>`
      + F('M-56-252q8-26 34-32q-22 20-24 60v110q-14-20-10-60Z', '#fff', 'opacity=".22"') + fois(6, (i) => R(84, -274 + i * 34, i % 2 ? 14 : 24, 4, '#f1e9ff', 'rx="2"'))
      + R(-34, -436, 68, 26, `url(#${p}me)`, 'rx="5"') + R(-46, -446, 92, 14, `url(#${p}or)`, 'rx="6"');
  };
  /* Le cadran. */
  const cadran = (p, x, y, r, val, nom, vif) => {
    const pt = (a, k) => [x + r * k * Math.cos(a * 0.017453), y + r * k * Math.sin(a * 0.017453)];
    const arc = (a, b, c) => L(`M${pt(a, 0.72)}A${r * 0.72} ${r * 0.72} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(b, 0.72)}`, c, r * 0.12, 'style="stroke-linecap:butt"');
    return rond(x + 4, y + 8, r, '#0a0418', 'opacity=".5"') + rond(x, y, r, `url(#${p}${vif ? 'or' : 'me'})`) + rond(x, y, r * 0.88, '#1b1036') + arc(140, 330, '#d9ccff') + arc(330, 400, '#ff4d6d')
      + fois(11, (i) => L(`M${pt(140 + i * 26, 0.56)}L${pt(140 + i * 26, 0.63)}`, '#b5a6dc', 2.5))
      + L(`M${pt(val + 180, 0.14)}L${pt(val, 0.68)}`, vif ? '#ff5c7a' : '#ffd45e', r * 0.07) + rond(x, y, r * 0.1, `url(#${p}or)`) + T(x, y + r * 0.52, nom, r * 0.25, '#fff3dc')
      + F(`M${x - r * 0.7} ${y - r * 0.35}A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.1} ${y - r * 0.8}Q${x - r * 0.4} ${y - r * 0.55} ${x - r * 0.7} ${y - r * 0.35}Z`, '#fff', 'opacity=".18"');
  };
  /* Le portique d'autoroute la nuit : treillis d'acier, panneau à diodes, feu rouge, panneau 429, barrière baissée. Repère du calque droite. */
  const ENC = `stroke="${'#1a0b2e'}" stroke-width="3" stroke-linejoin="round"`;
  const portique = (p) => {
    const poteau = (x) => ombre(x, 680, 26, 9) + R(x - 30, 652, 60, 30, '#6b6488', `rx="4" ${ENC}`) + L(`M${x - 26} 656H${x + 26}`, '#bdb6d6', 2.5)
      + R(x - 13, 70, 26, 586, `url(#${p}ac2)`, ENC) + fois(8, (i) => L(`M${x - 11} ${150 + i * 62}l22 31-22 31`, '#3a3760', 2.5)) + R(x - 7, 72, 4, 582, '#e8ecff', 'opacity=".5"') + [-9, 9].map((d) => rond(x + d, 663, 3.5, '#d7dbf4', 'stroke="#1a0b2e" stroke-width="1.5"')).join('');
    const treillis = R(20, 66, 360, 11, `url(#${p}ac2h)`, ENC) + R(20, 118, 360, 11, `url(#${p}ac2h)`, ENC) + fois(9, (i) => L(`M${28 + i * 39} ${i % 2 ? 78 : 118}L${67 + i * 39} ${i % 2 ? 118 : 78}`, '#1a0b2e', 9) + L(`M${28 + i * 39} ${i % 2 ? 78 : 118}L${67 + i * 39} ${i % 2 ? 118 : 78}`, '#a9afd2', 4)) + fois(10, (i) => rond(28 + i * 38.6, 71.5, 2.5, '#1a0b2e'));
    const led = (y, t, l, c) => T(200, y, t, 54, 'none', `stroke="${c}" stroke-width="9" opacity=".22" textLength="${l}" lengthAdjust="spacingAndGlyphs"`) + T(200, y, t, 54, c, `textLength="${l}" lengthAdjust="spacingAndGlyphs"`);
    const panneau = R(52, 76, 10, 40, '#4a4770') + R(338, 76, 10, 40, '#4a4770')
      + R(18, 104, 364, 166, '#14041e', 'rx="14" opacity=".45" transform="translate(-5 9)"') + R(18, 104, 364, 166, `url(#${p}ac2h)`, `rx="12" ${ENC}`) + R(30, 116, 340, 142, '#0b0810', `rx="5" ${ENC}`)
      + led(176, 'TOKEN LIMIT', 310, '#ffb02e') + led(238, 'REACHED', 262, '#ff5a4e') + `<pattern id="${p}dl" width="4.6" height="4.6" patternUnits="userSpaceOnUse"><path d="M0 0H4.6M0 0V4.6" stroke="#0b0810" stroke-width="1.5"/></pattern>` + R(32, 118, 336, 138, `url(#${p}dl)`)
      + F('M30 122q0-6 6-6h130L92 258H30Z', '#fff', 'opacity=".05"') + L('M30 108H370', '#f1efff', 2.5, 'opacity=".7"') + [[25, 111], [375, 111], [25, 263], [375, 263]].map(([x, y]) => rond(x, y, 3, '#2b2750')).join('')
      + [60, 340].map((x) => lueur(p + 'ga' + x, x, 94, 42, 34, '#ffb02e', 0.7) + R(x - 14, 96, 28, 10, '#2b2750', ENC) + F(`M${x - 11} 96a11 13 0 0 1 22 0Z`, '#ffc04a', ENC) + rond(x - 4, 89, 3, '#fff6c8')).join('');
    const feu = R(112, 268, 12, 30, '#4a4770', ENC) + R(82, 292, 72, 162, '#262342', `rx="20" ${ENC}`) + L('M90 310V436', '#8a86b4', 3, 'opacity=".7"')
      + [[326, '#ff3b52', 1], [373, '#5a4318', 0], [420, '#1d3d30', 0]].map(([y, c, on]) => rond(118, y, 20, '#0b0810') + (on ? lueur(p + 'rg', 118, y, 74, 66, '#ff3b52', 0.75) : '') + rond(118, y, 17, c) + rond(112, y - 6, 5, '#fff', `opacity="${on ? 0.75 : 0.18}"`) + F(`M97 ${y - 12}Q118 ${y - 34} 139 ${y - 12}L134 ${y - 11}Q118 ${y - 23} 102 ${y - 11}Z`, '#0f0c1e', 'stroke="#8a86b4" stroke-width="1.5"')).join('');
    const s429 = R(262, 268, 12, 60, '#4a4770', ENC) + rond(264, 384, 66, '#14041e', 'opacity=".4"') + rond(268, 378, 66, '#fff6e6', ENC) + rond(268, 378, 55, 'none', 'stroke="#d93248" stroke-width="15"') + T(268, 394, '429', 45, '#1a0b2e')
      + F('M214 360a58 58 0 0 1 52-43q-34 8-52 43Z', '#fff', 'opacity=".5"');
    const y = 556;
    const barriere = R(44, y - 14, 288, 28, '#fff3e4', `rx="9" ${ENC}`) + fois(5, (i) => F(`M${62 + i * 52} ${y - 12.5}h26l-14 25h-26Z`, '#d93248')) + L(`M52 ${y - 8}H322`, '#fff', 2.5, 'opacity=".7"') + L(`M50 ${y + 9}H322`, '#1a0b2e', 2.5, 'opacity=".25"')
      + fois(3, (i) => lueur(p + 'bl' + i, 100 + i * 82, y - 20, 24, 20, '#ff3b52', 0.8) + F(`M${92 + i * 82} ${y - 14}a8 9 0 0 1 16 0Z`, '#ff5a64', ENC))
      + R(300, y - 30, 76, 66, `url(#${p}co)`, `rx="10" ${ENC}`) + rond(326, y, 17, `url(#${p}ac2)`, ENC) + rond(326, y, 5, '#1a0b2e') + R(352, y - 18, 14, 34, '#262342', 'rx="4"') + L(`M306 ${y - 24}H368`, '#fff2c0', 2.5)
      + R(318, y + 36, 40, 620 - y, `url(#${p}co)`, ENC) + R(306, 662, 64, 20, '#6b6488', `rx="4" ${ENC}`) + fois(3, (i) => F(`M318 ${606 + i * 20}l40-18v10l-40 18Z`, '#262342'));
    return `<defs>${lg(p + 'ac2', ['#d3d8f4', '#8d91b9', '#454269'], 1, 0)}${lg(p + 'ac2h', ['#d3d8f4', '#8d91b9', '#454269'])}</defs>` + poteau(34) + poteau(366) + treillis + panneau + feu + s429 + ombre(190, 680, 170, 8) + barriere;
  };
  function art() {
    /* L'usine au loin : cuves bombées et cheminées. */
    const silo = (x, y, w, o) => G(x, y, F(`M${-w} 0V${-w * 1.4}Q${-w} ${-w * 2} 0 ${-w * 2}T${w} ${-w * 1.4}V0Z`, '#6a4a8a', `opacity="${o}"`) + R(-w, -w * 1.2, w * 2, 5, '#c79ad0', `opacity="${o}"`) + R(-w, -w * 0.5, w * 2, 5, '#c79ad0', `opacity="${o}"`) + R(-w * 0.4, -w * 2.05, w * 0.8, 8, '#c79ad0', `opacity="${o}"`));
    const c = ciel(defs('db-c') + lueur('db-l', 800, 470, 900, 230, '#d0587a', 0.4) + silo(70, 540, 70, 0.3) + silo(215, 540, 48, 0.22) + silo(1180, 540, 55, 0.22) + silo(1520, 540, 78, 0.28) + R(330, 280, 22, 260, '#5a3f7a', 'opacity=".25"') + R(1100, 250, 22, 290, '#5a3f7a', 'opacity=".25"')
      + fois(26, (i) => rond(30 + ((i * 397) % 1540), 400 + ((i * 53) % 110), 2.5, '#ffd98a', 'opacity=".55"')));
    const s = sol(defs('db-s') + `<defs>${lg('db-sol', ['#4a2c58', '#1a0d2c'])}</defs>` + R(0, 160, 1600, 100, 'url(#db-sol)') + R(0, 158, 1600, 4, '#e4a338') + fois(12, (i) => R(40 + i * 136, 232, 70, 7, '#b5a6dc', 'opacity=".4" rx="3"')));
    /* À gauche : les trois cadrans (quelle limite bloque) à côté du réservoir de jetons. */
    const g = gauche(defs('db-g') + lueur('db-g1', 200, 520, 188, 170, '#ffb46a', 0.25)
      + ombre(99, 690, 80, 8) + [44, 142].map((x) => R(x, 600, 12, 90, 'url(#db-gme)') + R(x - 10, 680, 32, 10, '#2b1f4a', 'rx="3"')).join('') + tuyau('M180 586H240', 20)
      + R(10, 338, 180, 282, '#0a0418', 'rx="20" opacity=".35" transform="translate(5 8)"') + R(10, 338, 180, 282, 'url(#db-gac)', 'rx="20" stroke="#a68fd4" stroke-width="3"')
      + cadran('db-g', 100, 428, 76, 372, 'ITPM', true) + cadran('db-g', 55, 562, 40, 228, 'RPM') + cadran('db-g', 145, 562, 40, 262, 'OTPM')
      + G(290, 690, cuve('db-g'), 0.69));
    /* À droite : le portique fermé. */
    const d = droite(defs('db-d') + lueur('db-d1', 196, 420, 196, 240, '#ff4d6d', 0.16) + portique('db-d'));
    const t = haut(defs('db-t') + lueur('db-t1', 195, 150, 220, 160, '#ffb46a', 0.25) + G(66, 280, cuve('db-t'), 0.43) + G(176, -2, portique('db-t'), 0.42));
    return c + s + g + d + t;
  }
  DECORS['debit-capacite'] = { ...DECORS['debit-capacite'], art, fond: 'linear-gradient(#120a26,#2a1743 34%,#562b5c 62%,#6e3358 76%,#1a0d2c)' };
})();
