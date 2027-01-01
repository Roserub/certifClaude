(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('ho-or', [[0, '#fff6c4'], [0.3, '#ffcb45'], [0.72, '#c07f17'], [1, '#7a4a0c']]) + deg('ho-bl', [[0, '#5f92f0'], [1, '#1c2c74']]) + deg('ho-rg', [[0, '#f0657a'], [1, '#761636']]) + deg('ho-p1', [[0, '#e9b08a'], [1, '#a0603f']]) + deg('ho-p2', [[0, '#b57c5c'], [1, '#6a3c28']]) + deg('ho-bois', [[0, '#c98b52'], [1, '#6d3c20']]) + deg('ho-pg', [[0, '#fffaf0'], [1, '#d6c3bd']]) + deg('ho-cuir', [[0, '#35b3a2'], [1, '#0f4a48']], 1, 1) + deg('ho-cone', [[0, '#fff0cc', 0.22], [1, '#fff0cc', 0]]) + deg('ho-metal', [[0, '#d9d6f2'], [1, '#55508c']], 1, 0) + '</defs>';
  /* Le témoin, horizontal, centré en 0,0. */
  const temoin = (w) => `<g>${R(-w / 2, -21, w, 42, 'url(#ho-or)', `rx="21" stroke="${ENCRE}" stroke-width="3.5"`)}<ellipse cx="${w / 2 - 12}" cy="0" rx="9" ry="17" fill="#6a3f08"/><ellipse cx="${w / 2 - 12}" cy="0" rx="5" ry="11" fill="#2c1904"/>${R(-w / 2 + 26, -13, w - 70, 6, '#fff', 'rx="3" opacity=".65"')}${T(0, 8, 'v3', 20, '#5a3305', 'font-family="monospace"')}</g>`;
  /* Une main fermée sur le témoin : le bras arrive de « dx,dy », les doigts s'enroulent devant, le pouce passe dessous. */
  function main(x, peau, ombre, manche, s, long) {
    const doigt = (dx, h0, h1) => { const d = `M${dx} ${h0}C${dx - 5 * s} ${h0 + 18} ${dx - 5 * s} ${h1 - 22} ${dx + 1 * s} ${h1}`; return L(d, ENCRE, 31) + L(d, `url(#${peau})`, 26) + L(`M${dx - 6 * s} ${h0 + 8}q-4 16-1 32`, '#ffe3cb', 4, 'opacity=".45"') + L(`M${dx - 10} ${h0 + 24}q10 5 19 0M${dx - 10} ${h1 - 15}q10 4 18-1`, ombre, 2.5, 'opacity=".8"'); };
    const bx = -s * 0.64, by = 0.77, px = by, py = -bx;
    const pt = (d, w) => `${(bx * d + px * w).toFixed(0)} ${(30 + by * d + py * w).toFixed(0)}`;
    let g = '';
    /* avant-bras puis manche */
    g += F(`M${pt(-4, -50)}C${pt(50, -34)} ${pt(80, -34)} ${pt(130, -42)}L${pt(130, 42)}C${pt(80, 36)} ${pt(46, 34)} ${pt(-4, 50)}Z`, `url(#${peau})`, `stroke="${ENCRE}" stroke-width="3.5"`);
    g += F(`M${pt(80, -50)}L${pt(long, -74)}L${pt(long, 74)}L${pt(80, 50)}Q${pt(68, 0)} ${pt(80, -50)}Z`, `url(#${manche})`, `stroke="${ENCRE}" stroke-width="3.5"`);
    g += L(`M${pt(94, -50)}Q${pt(84, 0)} ${pt(94, 50)}`, '#fff3dc', 9) + L(`M${pt(150, -36)}Q${pt(220, -22)} ${pt(long, -36)}M${pt(176, 30)}Q${pt(240, 20)} ${pt(long, 34)}`, '#fff', 3, 'opacity=".22"');
    /* la paume, sous le témoin */
    g += F(`M${-62 * s} 2Q${-68 * s} 46 ${-34 * s} 66L${24 * s} 58Q${62 * s} 46 ${60 * s} 14Z`, `url(#${peau})`, `stroke="${ENCRE}" stroke-width="3.5"`);
    [[-44, -36, 30], [-15, -41, 34], [14, -39, 33], [41, -31, 28]].forEach(([dx, a, b]) => { g += doigt(dx * s, a, b); });
    const pouce = `M${-46 * s} 52Q${-6 * s} 58 ${32 * s} 40`;
    g += L(pouce, ENCRE, 33) + L(pouce, `url(#ho-${peau === 'ho-p1' ? 's1' : 's2'})`, 28) + L(pouce, peau === 'ho-p1' ? '#d6976f' : '#96603f', 27) + L(`M${-30 * s} 48q${24 * s} 2 ${46 * s}-8`, '#ffe3cb', 4, 'opacity=".4"') + `<ellipse cx="${31 * s}" cy="40" rx="8" ry="6" fill="#f6d3c4" opacity=".75" transform="rotate(${-26 * s} ${31 * s} 40)"/>`;
    return G(x, 0, g);
  }
  const passe = (long) => temoin(330) + main(-92, 'ho-p1', '#7e4228', 'ho-bl', 1, long) + main(86, 'ho-p2', '#4e2a1a', 'ho-rg', -1, long);
  /* Les mâts : posés derrière les gradins, leur rampe de projecteurs. */
  const mat = (x, y, pied, k) => F(`M${x - 50 * k} ${y}L${x - 190 * k} ${pied}H${x + 150 * k}L${x + 50 * k} ${y}z`, 'url(#ho-cone)') + F(`M${x - 9 * k} 1150L${x - 5 * k} ${y}h${10 * k}L${x + 9 * k} 1150z`, '#4a4190') + L(fois(16, (i) => `M${x - 8 * k} ${y + 40 + i * 52}l${16 * k} 26l${-16 * k} 26`), '#6a60b8', 2) + R(x - 62 * k, y - 62 * k, 124 * k, 70 * k, '#201b48', `rx="9" stroke="#8b82d0" stroke-width="3"`) + lueur(`ho-m${x}`, x, y - 28 * k, 140 * k, 100 * k, '#fff0cc', 0.38) + fois(8, (i) => rond(x - 40 * k + (i % 4) * 27 * k, y - 44 * k + Math.floor(i / 4) * 30 * k, 10 * k, '#fff8e2'));
  function runbook() {
    const h = des(12);
    let s = `<ellipse cx="190" cy="652" rx="200" ry="20" fill="#16050c" opacity=".55"/>`;
    /* le banc de touche */
    s += R(26, 560, 20, 92, 'url(#ho-metal)') + R(320, 560, 20, 92, 'url(#ho-metal)') + F('M6 540H356L372 566H20z', 'url(#ho-bois)', `stroke="${ENCRE}" stroke-width="3"`) + R(20, 566, 352, 18, '#5c3018', `stroke="${ENCRE}" stroke-width="3"`);
    /* le classeur ouvert, appuyé */
    s += G(20, 266, F('M-4 8Q-4 -6 10 -6H176q14 0 14 14V284H-4z', 'url(#ho-cuir)', `stroke="${ENCRE}" stroke-width="4"`) + R(12, 8, 164, 272, 'url(#ho-pg)', 'rx="4"') + T(98, 44, 'runbook', 25, '#2b1c4a', 'font-family="monospace"') + L('M34 58H160', '#c2365a', 3)
      + ['accès', 'alertes', 'rollback', 'eval'].map((t, i) => { const y = 96 + i * 48; return R(26, y - 15, 20, 20, '#fff', 'rx="4" stroke="#5a4a78" stroke-width="2.5"') + L(`M30 ${y - 6}l5 6l12-15`, '#1f9d6a', 4.5) + T(106, y + 2, t, 18, '#2b1c4a', 'font-family="monospace"') + L(`M58 ${y + 15}h${70 + h() * 40}`, '#a898ba', 4); }).join('')
      + [40, 110, 180, 240].map((y) => rond(4, y, 5, '#082624') + L(`M3 ${y}h16`, '#e4e2f6', 5)).join(''));
    /* le trousseau du compte de service */
    s += G(122, 590, rond(0, 0, 24, 'none', 'stroke="#e4e2f6" stroke-width="7"') + [[-24, '#f4bb38'], [8, '#a8a4d4']].map(([a, c]) => G(0, 22, rond(0, 12, 13, 'none', `stroke="${c}" stroke-width="9"`) + R(-5, 24, 10, 50, c) + R(4, 56, 14, 8, c) + R(4, 70, 10, 8, c), 1, a)).join('') + R(30, -8, 70, 28, '#201b48', 'rx="6" stroke="#ffc23d" stroke-width="2.5"') + T(65, 12, 'svc', 18, '#ffe6a6', 'font-family="monospace"'), 0.78);
    /* le bipeur d'astreinte, posé sur le banc */
    s += R(228, 484, 130, 66, 'url(#ho-bl)', `rx="12" stroke="${ENCRE}" stroke-width="4"`) + R(240, 494, 106, 40, '#090717', 'rx="6"') + T(293, 525, '03:00', 30, '#ffb547', 'font-family="monospace"') + R(250, 476, 26, 8, '#8b82d0', 'rx="3"');
    return s;
  }
  function piste() {
    let s = '';
    const y0 = 60;
    s += F(`M0 ${y0}H1600V260H0z`, 'url(#ho-sol)') + L(`M0 ${y0}H1600`, '#ffe6c8', 4);
    [98, 148, 214].forEach((y, i) => { s += L(`M0 ${y}H1600`, '#fff3dc', 3 + i, 'opacity=".7"'); });
    /* la zone de transmission : deux traits en perspective et les flèches du couloir */
    for (const x of [640, 960]) s += F(`M${x - 4} ${y0}h8L${x + (x - 800) * 0.6 + 11} 260h-22z`, '#ffc23d');
    s += fois(3, (i) => F(`M${744 + i * 40} 116l34 18l-34 18l12-18z`, '#fff3dc', `opacity="${0.35 + i * 0.25}"`));
    return `<defs>${deg('ho-sol', [[0, '#b9503d'], [1, '#6a2232']])}</defs>` + s;
  }
  function art() {
    const h = des(63);
    return ciel('<style>.d-handoff .d-ciel{overflow:visible}</style>' + DEFS + etoiles(des(5), 70, 330) + lueur('ho-lune', 800, 640, 800, 260, '#ff9a7a', 0.28) + mat(1372, 240, 700, 0.95) + mat(96, 330, 700, 0.7))
      + sol(DEFS + piste())
      + gauche(DEFS + runbook())
      + droite('<style>@media (min-width:701px) and (max-width:1640px){.d-handoff .d-d .k{transform:scale(0.72);transform-origin:400px 665px}}</style>' + DEFS + lueur('ho-lp', 250, 390, 220, 240, '#ffd36b', 0.32) + `<g class="k">${G(222, 390, passe(520), 1.02, -38)}</g>`)
      + haut(DEFS + lueur('ho-lt', 195, 120, 200, 130, '#ffd36b', 0.3) + G(195, 100, passe(460), 0.68, -4));
  }
  /* Les gradins sont peints dans le fond : ils touchent la piste quelle que soit la hauteur de page. */
  const foule = (c, x, y, p, q) => `radial-gradient(circle at ${x}px ${y}px,${c} 0 2px,transparent 2.6px) left bottom 200px/${p}px ${q}px repeat-x`;
  DECORS.handoff = { ...DECORS.handoff, art, fond: `${foule('#ffd98a', 11, 20, 67, 96)},${foule('#9fdcff', 31, 47, 89, 96)},${foule('#ff9fc0', 53, 74, 113, 96)},linear-gradient(transparent calc(100% - 320px),#7a73b8 0 calc(100% - 313px),transparent 0),repeating-linear-gradient(#3a2f6c 0 22px,#2a2258 22px 28px) left bottom 200px/100% 112px no-repeat,linear-gradient(#0d1540,#272766 45%,#6c3f70 calc(100% - 340px),#c47e62 calc(100% - 312px),#3a1a2c)` };
})();
