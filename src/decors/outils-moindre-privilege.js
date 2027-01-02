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
  /* La grande clé de laiton ancien, ciselée, pendue à son crochet : la seule remise (le crochet vide en face). */
  const grandeCle = (p) => {
    const E = 'stroke="#2c1a08" stroke-width="3" stroke-linejoin="round"';
    /* En coordonnées du calque : les traits droits de l'anneau gardent leur laiton. */
    const g = (id, c, x1, x2) => `<linearGradient id="${p}gk${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    const vol = `url(#${p}gkv)`, fut = `url(#${p}gkf)`;
    /* Un fil de laiton : contour sombre, corps, arête éclairée. */
    const fil = (d, e) => L(d, '#2c1a08', e + 6) + L(d, vol, e) + `<g transform="translate(-1.5 -1.5)">${L(d, '#ffedb4', Math.max(1.5, e * 0.18), 'opacity=".75"')}</g>`;
    const cercle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
    const moulure = (y, w, h) => R(200 - w / 2, y, w, h, fut, `rx="${h / 2}" ${E}`) + R(200 - w / 2 + 6, y + 2.5, w * 0.36, 2.5, '#fff0bd', 'opacity=".7"');
    const panneton = 'M214 452H300Q308 452 308 460V476H276V492H308V506H292V520H308V540Q308 548 300 548H214Z';
    /* L'anneau : trois lobes, volutes et fleuron. Les barres passent sous la plume des lobes. */
    const anneau = (f) => [[200, 142, 40], [146, 214, 40], [254, 214, 40]].map(([x, y, r]) => f(cercle(x, y, r), 17)).join('') + f('M200 278C150 268 134 232 166 200C176 184 182 174 176 166', 15) + f('M200 278C250 268 266 232 234 200C224 184 218 174 224 166', 15);
    const volutes = ['M200 258C180 246 172 222 188 214C200 208 208 222 198 228', 'M200 258C220 246 228 222 212 214C200 208 192 222 202 228', 'M200 184V262', 'M200 158C186 146 188 130 200 118C212 130 214 146 200 158Z', 'M146 196C132 208 134 228 150 230C162 231 164 214 152 214', 'M254 196C268 208 266 228 250 230C238 231 236 214 248 214'];
    const forme = anneau(fil) + volutes.map((d) => fil(d, 7)).join('');
    const ombreF = (d, e) => L(d, '#020a07', e + 6);
    return `<defs>${g('v', ['#c99c48', '#f8dc90', '#c1903a', '#e3bb62', '#9a6c24'], 96, 312)}${g('f', ['#6a4614', '#c99a42', '#ffe7a4', '#b5832e', '#6e4814'], 172, 228)}${g('b', ['#b9742f', '#7a4418', '#3f200c'], 170, 230)}</defs>`
      + lueur(p + 'gk', 210, 270, 190, 260, '#ffd98a', 0.34)
      /* l'ombre sur le mur */
      + `<g transform="translate(20 16)" opacity=".45">` + anneau(ombreF) + R(182, 276, 36, 290, '#020a07', 'rx="10"') + F(panneton, '#020a07') + '</g>'
      /* la patère et son crochet de fer */
      + rond(200, 44, 30, `url(#${p}gkb)`, E) + rond(200, 44, 20, 'none', 'stroke="#d8a064" stroke-width="2" opacity=".6"')
      + L('M200 42V74Q200 92 216 88Q228 84 226 72', '#0c0f10', 13) + L('M200 42V74Q200 92 216 88Q228 84 226 72', '#6a767a', 6) + rond(200, 42, 8, '#8c989c', E)
      + L('M200 82C178 92 184 112 200 112C216 112 222 94 204 84', '#4a1018', 9) + L('M200 82C178 92 184 112 200 112C216 112 222 94 204 84', '#b8333f', 4.5)
      + forme + [[200, 142], [146, 214], [254, 214]].map(([x, y]) => rond(x, y, 11, vol, E) + rond(x - 3, y - 3, 3.5, '#fff0bd')).join('')
      + [[200, 102], [106, 214], [294, 214]].map(([x, y]) => rond(x, y, 9, vol, E) + rond(x - 2.5, y - 2.5, 2.5, '#fff0bd')).join('')
      /* la tige, ses bagues, son embout */
      + R(183, 300, 34, 262, fut, E) + L('M192 324V430', '#fff0bd', 3, 'opacity=".7"')
      + fois(6, (i) => L(`M185 ${344 + i * 13}Q200 ${356 + i * 13} 215 ${344 + i * 13}`, '#6e4814', 2.5))
      + moulure(272, 62, 18) + moulure(290, 46, 12) + moulure(302, 54, 10) + moulure(426, 48, 10) + moulure(436, 58, 14)
      + F(panneton, vol, E) + F('M224 462H296V466H224ZM224 534H296V538H224Z', '#5a3a10', 'opacity=".55"') + L('M220 456H298', '#fff0bd', 2.5, 'opacity=".8"')
      + L('M232 500C232 478 262 478 262 494C262 508 244 508 244 496M262 500Q270 516 288 512', '#5a3a10', 2.5) + rond(232, 516, 4, '#5a3a10')
      + moulure(556, 46, 14) + F('M188 570H212L206 582Q200 592 194 582Z', fut, E)
      /* l'étiquette : un seul */
      + L('M184 308Q128 330 112 368', '#e9dcc0', 3) + G(110, 372, F('M-27 4L0-14 27 4V72H-27Z', '#f3e8c8', E) + rond(0, 2, 4.500, '#2c1a08') + R(-19, 16, 38, 48, 'none', 'stroke="#b99a66" stroke-width="1.5"') + T(0, 54, '1', 40, '#3a1d14'), 1, 10);
  };
  /* La console sous la clé : plateau de bois, drap vert, une bougie. */
  const console_ = (p) => { const E = 'stroke="#1c0c06" stroke-width="3"';
    return '<ellipse cx="200" cy="688" rx="172" ry="10" fill="#04100c" opacity=".6"/>' + [82, 298].map((x) => F(`M${x} 636h20l-4 52h-12Z`, 'url(#om-boisv)', E)).join('')
      + R(70, 632, 260, 24, 'url(#om-boisv)', `rx="4" ${E}`) + R(180, 639, 40, 9, 'url(#om-laiton)', 'rx="4"') + R(54, 618, 292, 18, 'url(#om-bois)', `rx="5" ${E}`) + R(60, 620, 280, 3, '#e8a86c', 'opacity=".6"')
      + lueur(p + 'bg', 296, 558, 60, 66, '#ffd075', 0.65) + R(272, 608, 48, 11, 'url(#om-laiton)', `rx="5" ${E}`) + R(287, 570, 18, 40, '#f3e8c8', `rx="4" ${E}`) + F('M296 538Q308 556 296 568Q284 556 296 538Z', '#ffb43c') + F('M296 550Q301 559 296 566Q291 559 296 550Z', '#fff3c4');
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
      + gauche(css + defs + `<g class="om-g">${G(164, 160, tableau(), 0.56)}${G(174, 326, panneau(), 0.55)}</g>`)
      + droite(css + defs + `<g class="om-d">${console_('om-')}${grandeCle('om-')}</g>`)
      + haut(defs + G(111, 6, grandeCle('om-t-'), 0.46));
  }
  DECORS['outils-moindre-privilege'] = { ...DECORS['outils-moindre-privilege'], art, fond: 'linear-gradient(#091914,#16322a 46%,#2e4026 78%,#0f1810)' };
})();
