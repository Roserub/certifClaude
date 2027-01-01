/* Débit et quotas : une station de péage industrielle. Le réservoir de jetons (le quota de la minute) alimente la conduite ; les requêtes font la file au portique, qui se ferme en 429 ; les trois cadrans disent quelle limite bloque. */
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
  const tableau = (p, x, y) => R(x - 118, y - 130, 12, 70, `url(#${p}me)`) + R(x + 106, y - 130, 12, 70, `url(#${p}me)`) + R(x - 112, y - 70, 224, 250, '#0a0418', 'rx="20" opacity=".35" transform="translate(5 8)"') + R(x - 112, y - 70, 224, 250, `url(#${p}ac)`, 'rx="20" stroke="#a68fd4" stroke-width="3"')
    + [[-94, -52], [94, -52], [-94, 162], [94, 162]].map(([a, b]) => rond(x + a, y + b, 5, '#c9b8ff')).join('') + lueur(p + 'z', x, y + 6, 100, 90, '#ff5c7a', 0.3) + cadran(p, x, y + 5, 72, 372, 'ITPM', true) + cadran(p, x - 52, y + 122, 46, 228, 'RPM') + cadran(p, x + 52, y + 122, 46, 262, 'OTPM');
  /* Le péage : cabine, barrière rayée fermée, portique et panneau 429. Origine : sol ; poteau en x=0, barrière vers la gauche. */
  const peage = (p) => ombre(46, 2, 130) + R(6, -340, 30, 340, `url(#${p}me)`) + R(104, -340, 30, 340, `url(#${p}me)`) + R(-4, -12, 148, 14, '#2b1f4a', 'rx="3"')
    + R(-190, -372, 340, 44, `url(#${p}mh)`, 'rx="8"') + fois(9, (i) => F(`M${-180 + i * 36} -372h18l-22 44h-18Z`, '#ffcf4d', 'opacity=".9"'))
    + R(-150, -328, 10, 24, '#2b1f4a') + R(-188, -306, 88, 110, '#1b1036', 'rx="16"') + lueur(p + 'rf', -144, -272, 70, 60, '#ff3d60', 0.9) + rond(-144, -272, 24, '#ff4d6d') + rond(-151, -280, 7, '#ffd0d8') + rond(-144, -224, 17, '#27452f')
    + R(-18, -290, 176, 100, '#0a0418', 'rx="14" opacity=".4"') + R(-22, -296, 176, 100, '#220f30', 'rx="14" stroke="#ff4d6d" stroke-width="5"') + lueur(p + 'pn', 66, -246, 100, 60, '#ff4d6d', 0.4) + T(66, -224, '429', 62, '#ff9db0')
    + R(-2, -178, 46, 178, `url(#${p}me)`, 'rx="8"') + R(-8, -150, 58, 66, `url(#${p}or)`, 'rx="8"') + R(4, -138, 34, 22, '#1b1036', 'rx="3"') + rond(21, -101, 7, '#1b1036')
    + R(-230, -130, 240, 24, '#fff3dc', 'rx="8"') + fois(5, (i) => F(`M${-214 + i * 46} -130h22l-14 24h-22Z`, '#e23b5a')) + R(-230, -110, 240, 4, '#7a64ad', 'opacity=".6"') + rond(-2, -118, 17, `url(#${p}or)`);
  /* Une requête : cartouche sur chariot. */
  const requete = (p, x, y, c) => ombre(x, y + 3, 44, 6) + R(x - 40, y - 58, 80, 46, c, 'rx="23"') + R(x - 30, y - 52, 60, 10, '#fff', 'rx="5" opacity=".4"') + R(x - 9, y - 60, 18, 50, `url(#${p}me)`, 'rx="3"') + rond(x - 24, y - 6, 8, `url(#${p}or)`) + rond(x + 24, y - 6, 8, `url(#${p}or)`);
  function art() {
    /* L'usine au loin : cuves bombées et cheminées. */
    const silo = (x, y, w, o) => G(x, y, F(`M${-w} 0V${-w * 1.4}Q${-w} ${-w * 2} 0 ${-w * 2}T${w} ${-w * 1.4}V0Z`, '#6a4a8a', `opacity="${o}"`) + R(-w, -w * 1.2, w * 2, 5, '#c79ad0', `opacity="${o}"`) + R(-w, -w * 0.5, w * 2, 5, '#c79ad0', `opacity="${o}"`) + R(-w * 0.4, -w * 2.05, w * 0.8, 8, '#c79ad0', `opacity="${o}"`));
    const c = ciel(defs('db-c') + lueur('db-l', 800, 470, 900, 230, '#d0587a', 0.4) + silo(70, 540, 70, 0.3) + silo(215, 540, 48, 0.22) + silo(1180, 540, 55, 0.22) + silo(1520, 540, 78, 0.28) + R(330, 280, 22, 260, '#5a3f7a', 'opacity=".25"') + R(1100, 250, 22, 290, '#5a3f7a', 'opacity=".25"')
      + fois(26, (i) => rond(30 + ((i * 397) % 1540), 400 + ((i * 53) % 110), 2.5, '#ffd98a', 'opacity=".55"')) + tableau('db-c', 1358, 185));
    const s = sol(defs('db-s') + `<defs>${lg('db-sol', ['#4a2c58', '#1a0d2c'])}</defs>` + R(0, 160, 1600, 100, 'url(#db-sol)') + R(0, 158, 1600, 4, '#e4a338') + fois(12, (i) => R(40 + i * 136, 232, 70, 7, '#b5a6dc', 'opacity=".4" rx="3"'))
      /* Sous la vidéo : la conduite qui vient du réservoir, se resserre à la vanne, et les requêtes en file. */
      + tuyau('M240 120H1360', 22) + [560, 1040].map((x) => R(x - 6, 128, 12, 32, 'url(#db-sme)')).join('') + bride('db-s', 800, 120, 40, 40) + R(796, 84, 8, 20, '#c9b8ff') + volant(800, 76, 20) + bride('db-s', 520, 120, 16, 38) + bride('db-s', 1080, 120, 16, 38)
      + [[592, '#49dfe0'], [696, '#c79bff'], [800, '#ff86b4'], [904, '#ffd26a'], [1008, '#49dfe0']].map(([x, k]) => requete('db-s', x, 207, k)).join('') + F('M1064 172l24 12-24 12Z', '#ffd26a') );
    const style = '<style>@media(min-width:701px) and (max-width:1499px){.db-mg{transform:translate(0px,262px) scale(.58)}.db-md{transform:translate(168px,262px) scale(.58)}}</style>';
    const g = gauche(style + defs('db-g') + `<g class="db-mg">${lueur('db-g1', 185, 450, 240, 240, '#ffb46a', 0.25)}${tuyau('M185 196V120H-30')}${bride('db-g', 60, 120, 20, 54)}${volant(62, 72, 27)}${G(185, 634, cuve('db-g'))}</g>`);
    const d = droite(defs('db-d') + `<g class="db-md">${lueur('db-d1', 190, 390, 220, 250, '#ff4d6d', 0.2)}${G(236, 632, peage('db-d'), 1)}</g>`);
    const t = haut(defs('db-t') + lueur('db-t1', 195, 150, 220, 160, '#ffb46a', 0.25) + tuyau('M95 60V30H230V52', 12) + G(95, 276, cuve('db-t'), 0.54) + G(0, 0, tableau('db-t', 0, 0), 0.9).replace('translate(0 0)', 'translate(284 82)'));
    return c + s + g + d + t;
  }
  DECORS['debit-capacite'] = { ...DECORS['debit-capacite'], art, fond: 'linear-gradient(#120a26,#2a1743 34%,#562b5c 62%,#6e3358 76%,#1a0d2c)' };
})();
