(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('ce-acier', [[0, '#9db6dc'], [0.18, '#54709f'], [0.8, '#2a3d66'], [1, '#17233f']], 1, 0) + deg('ce-flanc', [[0, '#1d2b4c'], [1, '#0a1226']], 1, 0) + deg('ce-face', [[0, '#425a88'], [1, '#1a2949']]) + deg('ce-or', [[0, '#fff0b4'], [0.4, '#eeb441'], [1, '#875512']], 0.4, 1) + deg('ce-fond', [[0, '#081120'], [1, '#152846']]) + deg('ce-verre', [[0, '#dff4ff', 0.28], [0.35, '#dff4ff', 0.03], [0.6, '#dff4ff', 0.12], [1, '#dff4ff', 0]], 1, 1) + deg('ce-chrome', [[0, '#ffffff'], [0.5, '#9db0ce'], [1, '#586a8c']]) + deg('ce-rayon', [[0, '#8fd8ff', 0.16], [1, '#8fd8ff', 0]]) + '</defs>';
  const vis = (x, y) => rond(x, y, 4, 'url(#ce-chrome)', `stroke="${ENCRE}" stroke-width="1.5"`) + L(`M${x - 2.4} ${y}h4.8`, '#3a4660', 1.4);
  const cadenas = (x, y, k) => G(x, y, L('M-22 0v-22a22 22 0 0 1 44 0V0', ENCRE, 18) + L('M-22 0v-22a22 22 0 0 1 44 0V0', 'url(#ce-chrome)', 11) + R(-36, -4, 72, 60, 'url(#ce-or)', `rx="11" stroke="${ENCRE}" stroke-width="4"`) + R(-28, 3, 56, 5, '#fff', 'rx="2" opacity=".55"') + rond(0, 24, 9, ENCRE) + F('M-4 26h8l3 18h-14z', ENCRE), k);
  /* L'armoire blindée des managed settings : trois rangées de réglages verrouillés derrière la vitre. */
  function armoire(cad = true) {
    let s = '<ellipse cx="128" cy="432" rx="160" ry="16" fill="#02060f" opacity=".7"/>';
    s += F('M230 20L262 2V396L230 424z', 'url(#ce-flanc)', `stroke="${ENCRE}" stroke-width="3"`) + F('M0 20L32 2H262L230 20z', '#7b94bd', `stroke="${ENCRE}" stroke-width="3"`);
    s += R(0, 20, 230, 404, 'url(#ce-acier)', `rx="5" stroke="${ENCRE}" stroke-width="4"`) + R(6, 24, 4, 394, '#fff', 'opacity=".35"');
    s += R(16, 34, 198, 44, 'url(#ce-or)', `rx="7" stroke="${ENCRE}" stroke-width="3"`) + T(115, 63, 'managed', 24, '#3c2503', 'font-family="monospace"') + vis(27, 56) + vis(203, 56);
    s += R(16, 90, 198, 296, 'url(#ce-fond)', `rx="8" stroke="${ENCRE}" stroke-width="6"`);
    [0, 1, 2].forEach((r) => {
      const y = 108 + r * 92;
      s += R(28, y, 174, 74, 'url(#ce-face)', 'rx="6" stroke="#7d99c8" stroke-width="1.5"') + T(54, y + 44, ['>_', '{ }', '⛨'][r], 22, '#cfe4ff', 'font-family="monospace"');
      [92, 132, 172].forEach((x) => { s += R(x - 13, y + 14, 26, 46, '#070d1c', 'rx="13"') + rond(x, y + 27, 11, 'url(#ce-or)', `stroke="${ENCRE}" stroke-width="2"`) + rond(x, y + 51, 3.5, '#6dffb4') + lueur(`ce-d${x}${r}`, x, y + 51, 12, 12, '#6dffb4', 0.6); });
    });
    s += R(16, 90, 198, 296, 'url(#ce-verre)', 'rx="8"') + [[27, 100], [203, 100], [27, 376], [203, 376]].map(([x, y]) => vis(x, y)).join('');
    s += R(24, 396, 182, 16, '#101b33', 'rx="4"') + fois(12, (i) => L(`M${38 + i * 14} 399v10`, '#5a77a8', 4));
    return s + (cad ? R(192, 228, 44, 20, 'url(#ce-chrome)', `rx="5" stroke="${ENCRE}" stroke-width="3"`) + cadenas(222, 262, 0.9) : '');
  }
  /* La mesure de l'usage et la passerelle : un pupitre avec son écran de courbes et son cadran. */
  function pupitre() {
    let s = '<ellipse cx="200" cy="646" rx="196" ry="18" fill="#02060f" opacity=".7"/>';
    s += R(34, 536, 300, 106, 'url(#ce-acier)', `rx="6" stroke="${ENCRE}" stroke-width="4"`) + F('M334 536l30-18v106l-30 18z', 'url(#ce-flanc)', `stroke="${ENCRE}" stroke-width="3"`) + fois(9, (i) => L(`M${58 + i * 12} 574v46`, '#0c1730', 5));
    s += F('M34 536L64 492H364L334 536z', 'url(#ce-face)', `stroke="${ENCRE}" stroke-width="4"`);
    /* l'écran, penché sur son pied */
    s += R(108, 452, 24, 52, 'url(#ce-acier)') + R(18, 300, 206, 160, 'url(#ce-acier)', `rx="12" stroke="${ENCRE}" stroke-width="4"`) + R(30, 312, 182, 132, 'url(#ce-fond)', 'rx="6"');
    s += [346, 378, 410].map((y) => L(`M40 ${y}H202`, '#5a7ab0', 1, 'opacity=".5"')).join('') + [40, 30, 55, 48, 70, 62, 84].map((h, i) => R(44 + i * 23, 434 - h, 14, h, '#49c8e8', 'rx="3" opacity=".45"')).join('') + L('M48 396L74 404L98 378L120 386L144 358L168 366L196 338', '#7dffc0', 4) + rond(196, 338, 6, '#eafff5') + T(76, 336, 'usage', 17, '#cfe4ff', 'font-family="monospace"') + R(30, 312, 182, 132, 'url(#ce-verre)');
    /* le cadran */
    s += rond(290, 524, 58, 'url(#ce-chrome)', `stroke="${ENCRE}" stroke-width="4"`) + rond(290, 524, 46, '#eef4ff') + L('M256 540a38 38 0 0 1 48-50', '#3fbf84', 9) + L('M312 494a38 38 0 0 1 13 44', '#e05a6a', 9) + fois(9, (i) => { const a = Math.PI * (0.85 + i * 0.1625); return L(`M${290 + Math.cos(a) * 27} ${524 + Math.sin(a) * 27}l${Math.cos(a) * 5} ${Math.sin(a) * 5}`, '#25324e', 2); }) + L('M290 524L314 500', '#c22f48', 4) + rond(290, 524, 6, ENCRE) + T(290, 556, '€', 20, '#25324e');
    return s + [80, 106, 132].map((x, i) => rond(x, 514, 8, i ? '#6dffb4' : '#ffc23d', `stroke="${ENCRE}" stroke-width="2.5"`)).join('');
  }
  /* Les baies lointaines, pâlies, posées sur la ligne du sol. */
  function baies(graine, xs) {
    const h = des(graine);
    return xs.map((x) => R(x, 150, 70, 254, '#1b3358', 'rx="4" opacity=".8"') + F(`M${x + 70} 156l10 6v236l-10 6z`, '#0e1f3a') + fois(9, (j) => R(x + 8, 164 + j * 26, 54, 17, '#0f2140', 'rx="2"') + rond(x + 16 + h() * 40, 172 + j * 26, 2.2, h() > 0.25 ? '#5fe0b0' : '#ffc23d', 'opacity=".8"'))).join('');
  }
  function art() {
    return ciel(DEFS + F('M390 0L230 700H610zM1210 0L990 700H1370z', 'url(#ce-rayon)') + R(0, 10, 1600, 10, '#20375e') + fois(40, (i) => L(`M${i * 42} 20l20-10`, '#3c5c8e', 2.5)))
      + sol(DEFS + `<g stroke="#6f97d0" fill="none" opacity=".26" stroke-width="2">${fois(23, (i) => `<path d="M${800 + (i - 11) * 78} 0L${800 + (i - 11) * 190} 260"/>`)}<path d="M0 44H1600M0 96H1600M0 168H1600M0 252H1600"/></g>`
        /* la goulotte qui relie chaque poste à la politique centrale */
        + F('M0 150H1600V178H0z', '#0b1427', 'opacity=".9"') + L('M0 149H1600', '#87a6d8', 3) + L('M0 179H1600', '#33507e', 4) + L('M0 160H1600', '#f0b84a', 5) + L('M0 170H1600', '#49c8e8', 4) + fois(9, (i) => R(70 + i * 182, 146, 16, 36, 'url(#ce-chrome)', `rx="3" stroke="${ENCRE}" stroke-width="2"`)))
      + gauche('<style>@media (min-width:701px) and (max-width:1640px){.d-config-entreprise .d-g .k{transform:scale(0.62);transform-origin:0 665px}.d-config-entreprise .d-d .k{transform:scale(0.64);transform-origin:400px 665px}}</style>' + DEFS + baies(41, [12, 100, 188, 276]) + `<g class="k">${pupitre()}</g>`)
      + droite(DEFS + baies(77, [6, 94, 182, 270]) + lueur('ce-la', 220, 420, 210, 300, '#7fd0ff', 0.25) + `<g class="k">${G(84, 180, armoire(), 1.1)}</g>`)
      + haut(DEFS + lueur('ce-lt', 195, 150, 190, 150, '#7fd0ff', 0.28) + '<path d="M30 281H360" stroke="#87a6d8" stroke-width="3"/>' + G(122, 16, armoire(), 0.61));
  }
  DECORS['config-entreprise'] = { ...DECORS['config-entreprise'], art, fond: 'linear-gradient(transparent calc(100% - 300px),#6f97d0 0 calc(100% - 297px),transparent 0),linear-gradient(#071326,#102b4c 45%,#1b4763 calc(100% - 300px),#122036 calc(100% - 297px),#070d1a)' };
})();
