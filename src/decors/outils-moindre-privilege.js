(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="om-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const K = `stroke="${ENCRE}" stroke-width="2.500" stroke-linejoin="round"`;
  const defs = `<defs>${lg('laiton', ['#fff1b0', '#dfa640', '#7a4a16'])}${lg('acier', ['#e4f0ea', '#86a89a', '#33504a'], 1)}${lg('bois', ['#b0714a', '#743f26', '#3a1d14'])}${lg('boisv', ['#c4885a', '#7c4529', '#4a2617'], 1)}${lg('drap', ['#2f7a62', '#12382e'])}${lg('int', ['#0a1f19', '#1d4a3a'])}</defs>`;
  /* Une clé pendue : anneau en (0,0), tige et panneton vers le bas. */
  const cle = (f) => F('M0-17a17 17 0 1 0 .1 0zM0-8a8 8 0 1 1-.1 0z', f, `${K} fill-rule="evenodd"`) + F('M-4.500 16H4.500V58H18V66H4.500V73H14V80H4.500L0 86-4.500 80Z', f, K) + R(-8, 16, 16, 7, f, `rx="3" ${K}`) + L('M-12-6A13 13 0 0 1-2-13', '#fff', 2.500, 'opacity=".75"');
  /* Le tableau de clés : sous verre, fermé par la serrure prise dans la porte ; un seul crochet est vide. */
  function tableau() {
    let s = lueur('om-t', 190, 220, 250, 300, '#ffe9a8', 0.22) + R(36, 20, 340, 460, '#04100c', 'rx="16" opacity=".5"')
      + F('M12 14L32-18H348L368 14Z', 'url(#om-bois)', K) + R(20, 4, 340, 460, 'url(#om-boisv)', `rx="14" ${K}`) + R(44, 30, 292, 408, 'url(#om-int)', `rx="4" ${K}`) + R(44, 30, 292, 18, '#000', 'opacity=".4"');
    for (let j = 0; j < 3; j++) {
      const y = 82 + j * 128;
      s += R(56, y - 30, 268, 13, 'url(#om-bois)', `rx="4" ${K}`);
      for (let i = 0; i < 5; i++) {
        const x = 84 + i * 53, vide = i === 2 && j === 1;
        s += L(`M${x} ${y - 24}v7q0 8 7 5`, '#dfa640', 3.500);
        if (vide) s += lueur('om-v', x, y + 34, 40, 62, '#ffe08a', 0.75) + L(`M${x - 15} ${y + 2}a15 15 0 1 0 30 0a15 15 0 1 0-30 0M${x} ${y + 17}v58M${x} ${y + 58}h13M${x} ${y + 72}h10`, '#ffe9a8', 2.500, 'stroke-dasharray="5 5"');
        else s += G(x + 3, y + 3, cle('#04100c'), 1, 0, 'opacity=".45"') + G(x, y, cle('url(#om-acier)'));
      }
    }
    s += F('M60 30H130L56 250V60Z', '#fff', 'opacity=".07"') + F('M160 30H184L68 380L52 390Z', '#fff', 'opacity=".05"') + L('M50 36H330V432H50Z', '#c4885a', 7) + R(183, 434, 14, 4, '#dfa640')
      /* serrure encastrée dans le montant, charnières de l'autre côté */
      + R(322, 196, 36, 82, 'url(#om-laiton)', `rx="12" ${K}`) + rond(340, 226, 8, ENCRE) + F('M337 228h6l4 24h-14Z', ENCRE) + rond(340, 207, 3, '#5a3a10') + rond(340, 266, 3, '#5a3a10')
      + [80, 360].map((y) => R(22, y, 16, 46, 'url(#om-laiton)', `rx="4" ${K}`)).join('') + R(130, 442, 120, 16, 'url(#om-laiton)', `rx="4" ${K}`);
    return s;
  }
  /* Le signe du bâtiment : la grande clé d'or à l'étoile, posée sur son socle. La seule clé remise (le crochet vide en face). */
  const grandeCle = (p = 'om-') => {
    const or = `url(#${p}or)`, E = `stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"`, N = 'stroke="#fff3b0" stroke-width="3"';
    const etoile = 'M200 238L215 274 254 277 224 303 233 341 200 320 167 341 176 303 146 277 185 274Z';
    return `<defs>${lg('or', ['#ffc94a', '#ffe84a', '#ffc04a']).replace('om-or', p + 'or')}</defs>` + lueur(p + 'gk', 200, 300, 200, 190, '#ffd75e', 0.5)
      + rond(228, 302, 132, '#7a3a55', E) + rond(200, 284, 132, or, E) + rond(200, 284, 124, 'none', N)
      + rond(200, 292, 84, '#8f6fd0', E) + rond(200, 292, 73, 'none', 'stroke="#ff9cf8" stroke-width="7"') + F(etoile, '#fffbe6', E)
      + R(168, 412, 64, 240, or, E) + R(174, 416, 6, 232, '#fff3b0', 'opacity=".7"')
      + fois(6, (i) => R(186, 428 + i * 36, 28, 27, '#fff6c0', `rx="3" stroke="#3a1d14" stroke-width="5"`))
      + [[516, 98], [566, 68], [616, 98]].map(([y, l]) => R(232, y, l, 36, or, `rx="5" ${E}`) + R(238, y + 5, l - 12, 4, '#fff3b0', 'opacity=".7"')).join('')
      + L('M170 434Q112 452 106 500', '#e9dcc0', 3) + G(100, 502, F('M-22 0L0-14 22 0V56H-22Z', '#f3e8c8', K) + rond(0, 0, 4, ENCRE) + T(0, 40, '1', 32, '#3a1d14'), 1, 12)
      + '<ellipse cx="200" cy="688" rx="170" ry="10" fill="#04100c" opacity=".6"/>' + R(108, 646, 184, 22, 'url(#om-drap)', `rx="8" ${E}`) + R(80, 664, 240, 24, 'url(#om-boisv)', `rx="6" ${E}`);
  };
  /* À gauche : le panneau d'atelier, tous les contours, un seul outil laissé. */
  function panneau() {
    const o = {
      marteau: 'M-7-20H7V90H-7ZM-32-46H22L36-34V-20H-32Z', cle: 'M-9 4Q-28-10-18-40L-7-20H7L18-40Q28-10 9 4V92a9 9 0 1 1-18 0Z', scie: 'M-14-46h28v30h-28ZM-6-16H26L8 94H-6Z', pince: 'M-20 92Q-26 30-8 4Q-22-14-14-44L0-10L14-44Q22-14 8 4Q26 30 20 92L12 92Q14 40 0 20Q-14 40-12 92Z', tourne: 'M-11-46H11V8H-11ZM-4 8H4V80L0 94L-4 80Z' };
    let s = lueur('om-pn', 190, 420, 220, 250, '#ffe9a8', 0.18) + R(38, 232, 320, 330, '#04100c', 'rx="10" opacity=".5"') + R(24, 222, 320, 330, 'url(#om-bois)', `rx="10" ${K}`) + R(38, 236, 292, 302, '#2a4a3c', K) + fois(7, (j) => fois(7, (i) => rond(56 + i * 43, 254 + j * 44, 2.500, '#0c1e18')));
    [['marteau', 86, 292], ['cle', 184, 292], ['pince', 282, 292], ['scie', 96, 454], ['tourne', 274, 454]].forEach(([n, x, y]) => { s += F(o[n], '#122a20', 'stroke="#c9e8d8" stroke-width="2" stroke-dasharray="6 5"') + ''; s = s.replace(/<path d="([^"]*)" fill="#122a20"([^>]*)\/>$/, (m) => G(x, y, m, 0.82)); });
    s += lueur('om-u', 184, 452, 50, 76, '#ffe9a8', 0.6) + rond(184, 410, 4, '#dfa640') + G(189, 459, F(o.tourne, '#000'), 0.86, 0, 'opacity=".45"') + `<g transform="translate(184 454) scale(.86)">` + G(0, 0, F('M-11-46H11V8H-11Z', 'url(#om-laiton)', K) + F('M-4 8H4V80L0 94L-4 80Z', 'url(#om-acier)', K) + L('M-6-40V2', '#fff', 2.500, 'opacity=".7"')) + '</g>';
    return '<ellipse cx="184" cy="652" rx="180" ry="12" fill="#04100c" opacity=".55"/>' + R(40, 552, 22, 98, 'url(#om-boisv)', K) + R(306, 552, 22, 98, 'url(#om-boisv)', K) + R(52, 600, 264, 14, 'url(#om-bois)', K) + s + R(10, 552, 348, 24, 'url(#om-bois)', `rx="5" ${K}`);
  }
  function art() {
    const h = des(31);
    let pierres = ''; for (let j = 0; j < 11; j++) for (let x = (j % 2) * -60; x < 1600; x += 130) pierres += R(x + 2, j * 58 + 2, 124, 52, h() > 0.5 ? '#fff' : '#000', `rx="8" opacity="${(0.015 + h() * 0.03).toFixed(3)}"`);
    const css = '<style>.d-d{overflow:visible}</style>';
    return ciel(defs + css + pierres)
      + sol(lueur('om-l', 800, 170, 560, 130, '#ffd08a', 0.35) + R(0, 198, 1600, 62, '#12140e') + L('M0 199H1600', '#4a5a38', 2) )
      + gauche(css + defs + `<g class="om-g">${G(89, 160, tableau(), 0.56)}${G(99, 326, panneau(), 0.55)}</g>`)
      + droite(css + defs + `<g class="om-d">${grandeCle()}</g>`)
      + haut(defs + G(83, -38, grandeCle('om-t-'), 0.48));
  }
  DECORS['outils-moindre-privilege'] = { ...DECORS['outils-moindre-privilege'], art, fond: 'linear-gradient(#091914,#16322a 46%,#2e4026 78%,#0f1810)' };
})();
