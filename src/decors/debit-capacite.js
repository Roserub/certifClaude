/* Débit et quotas : l'enseigne TOKEN LIMIT REACHED sur le portique fermé (429) ; le réservoir de jetons (le quota de la minute) et les trois cadrans disent quelle limite bloque. */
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
  /* Le péage : cabine, barrière rayée fermée, portique et panneau 429. Origine : sol ; poteau en x=0, barrière vers la gauche. */
  const peage = (p) => ombre(46, 2, 130) + R(6, -340, 30, 340, `url(#${p}me)`) + R(104, -340, 30, 340, `url(#${p}me)`) + R(-4, -12, 148, 14, '#2b1f4a', 'rx="3"')
    + R(-190, -372, 340, 44, `url(#${p}mh)`, 'rx="8"') + fois(9, (i) => F(`M${-180 + i * 36} -372h18l-22 44h-18Z`, '#ffcf4d', 'opacity=".9"'))
    + R(-150, -328, 10, 24, '#2b1f4a') + R(-188, -306, 88, 110, '#1b1036', 'rx="16"') + lueur(p + 'rf', -144, -272, 70, 60, '#ff3d60', 0.9) + rond(-144, -272, 24, '#ff4d6d') + rond(-151, -280, 7, '#ffd0d8') + rond(-144, -224, 17, '#27452f')
    + R(-18, -290, 176, 100, '#0a0418', 'rx="14" opacity=".4"') + R(-22, -296, 176, 100, '#220f30', 'rx="14" stroke="#ff4d6d" stroke-width="5"') + lueur(p + 'pn', 66, -246, 100, 60, '#ff4d6d', 0.4) + T(66, -224, '429', 62, '#ff9db0')
    + R(-2, -178, 46, 178, `url(#${p}me)`, 'rx="8"') + R(-8, -150, 58, 66, `url(#${p}or)`, 'rx="8"') + R(4, -138, 34, 22, '#1b1036', 'rx="3"') + rond(21, -101, 7, '#1b1036')
    + R(-230, -130, 240, 24, '#fff3dc', 'rx="8"') + fois(5, (i) => F(`M${-214 + i * 46} -130h22l-14 24h-22Z`, '#e23b5a')) + R(-230, -110, 240, 4, '#7a64ad', 'opacity=".6"') + rond(-2, -118, 17, `url(#${p}or)`);
  /* L'enseigne du bâtiment : TOKEN LIMIT REACHED en néon, le petit robot endormi dessus. Origine : milieu, bas de l'enseigne ; 340 x 330. */
  const neon = (y, t, taille, c, esp = 2) => T(0, y, t, taille, 'none', `stroke="${c}" stroke-width="10" opacity=".28" letter-spacing="${esp}"`) + T(0, y, t, taille, c, `letter-spacing="${esp}"`);
  const enseigne = (p) => lueur(p + 'en', 0, -120, 230, 170, '#ff5f9a', 0.35)
    + R(-146, -214, 320, 226, '#5a1f48', 'rx="18"') + R(-164, -228, 328, 228, '#ff6f9c', 'rx="18" stroke="#ffc0d6" stroke-width="6"') + R(-146, -211, 292, 194, '#0c060f', 'rx="8" stroke="#ff9abb" stroke-width="3"')
    + neon(-147, 'TOKEN', 66, '#ff9fc2') + neon(-91, 'LIMIT', 62, '#fff6b4', 11) + neon(-36, 'REACHED', 55, '#ff9fc2', 0)
    + R(-66, -322, 106, 92, '#7a3a66', 'rx="18"') + R(-76, -326, 106, 94, '#5fe6ee', 'rx="18" stroke="#c8feff" stroke-width="6"') + R(-63, -305, 80, 46, '#0a1018', 'rx="15"')
    + L('M-52-286q10 12 20 0M-14-286q10 12 20 0', '#ffe75a', 7) + L('M-23-327V-348', '#b4548c', 7) + rond(-23, -355, 12, '#ff9fc2')
    + T(58, -282, 'z', 30, '#fff6b4') + T(82, -306, 'Z', 40, '#fff6b4');
  function art() {
    /* L'usine au loin : cuves bombées et cheminées. */
    const silo = (x, y, w, o) => G(x, y, F(`M${-w} 0V${-w * 1.4}Q${-w} ${-w * 2} 0 ${-w * 2}T${w} ${-w * 1.4}V0Z`, '#6a4a8a', `opacity="${o}"`) + R(-w, -w * 1.2, w * 2, 5, '#c79ad0', `opacity="${o}"`) + R(-w, -w * 0.5, w * 2, 5, '#c79ad0', `opacity="${o}"`) + R(-w * 0.4, -w * 2.05, w * 0.8, 8, '#c79ad0', `opacity="${o}"`));
    const c = ciel(defs('db-c') + lueur('db-l', 800, 470, 900, 230, '#d0587a', 0.4) + silo(70, 540, 70, 0.3) + silo(215, 540, 48, 0.22) + silo(1180, 540, 55, 0.22) + silo(1520, 540, 78, 0.28) + R(330, 280, 22, 260, '#5a3f7a', 'opacity=".25"') + R(1100, 250, 22, 290, '#5a3f7a', 'opacity=".25"')
      + fois(26, (i) => rond(30 + ((i * 397) % 1540), 400 + ((i * 53) % 110), 2.5, '#ffd98a', 'opacity=".55"')));
    const s = sol(defs('db-s') + `<defs>${lg('db-sol', ['#4a2c58', '#1a0d2c'])}</defs>` + R(0, 160, 1600, 100, 'url(#db-sol)') + R(0, 158, 1600, 4, '#e4a338') + fois(12, (i) => R(40 + i * 136, 232, 70, 7, '#b5a6dc', 'opacity=".4" rx="3"')));
    /* À gauche : les trois cadrans (quelle limite bloque) au-dessus du réservoir de jetons. */
    const g = gauche(defs('db-g') + lueur('db-g1', 200, 500, 220, 220, '#ffb46a', 0.25) + tuyau('M185 372V300', 22)
      + R(8, 160, 384, 166, '#0a0418', 'rx="20" opacity=".35" transform="translate(5 8)"') + R(8, 160, 384, 166, 'url(#db-gac)', 'rx="20" stroke="#a68fd4" stroke-width="3"')
      + cadran('db-g', 200, 240, 70, 372, 'ITPM', true) + cadran('db-g', 70, 254, 52, 228, 'RPM') + cadran('db-g', 330, 254, 52, 262, 'OTPM')
      + G(195, 690, cuve('db-g'), 0.76));
    /* À droite : l'enseigne, portée par le portique du péage fermé (429). */
    const d = droite(defs('db-d') + lueur('db-d1', 200, 540, 220, 180, '#ff4d6d', 0.2) + [96, 296].map((x) => R(x - 8, 410, 16, 64, '#ff9f4a', `stroke="#7a3a1a" stroke-width="2"`)).join('')
      + G(242, 690, peage('db-d'), 0.62) + R(46, 462, 300, 14, 'url(#db-dor)', 'rx="4"') + G(196, 414, enseigne('db-d'), 1.04));
    const t = haut(defs('db-t') + lueur('db-t1', 195, 150, 220, 160, '#ffb46a', 0.25) + G(62, 280, cuve('db-t'), 0.43) + [190, 310].map((x) => R(x - 6, 250, 12, 30, '#ff9f4a')).join('') + R(150, 276, 200, 7, '#7c68ac', 'rx="3"') + G(250, 252, enseigne('db-t'), 0.62));
    return c + s + g + d + t;
  }
  DECORS['debit-capacite'] = { ...DECORS['debit-capacite'], art, fond: 'linear-gradient(#120a26,#2a1743 34%,#562b5c 62%,#6e3358 76%,#1a0d2c)' };
})();
