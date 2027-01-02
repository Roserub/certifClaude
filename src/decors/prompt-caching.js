/* Prompt caching : la réserve froide. Le préfixe (tools, system, docs) est gardé au froid ; seule la question, tiède, change. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('pc-v1', ['#5fd6e6', '#1d7fa6', '#0e4566'])}${lg('pc-v2', ['#7fb4ff', '#3a63c0', '#1f2f72'])}${lg('pc-v3', ['#c3a6ff', '#7650c4', '#3b2478'])}${lg('pc-pap', ['#f4fbff', '#c3d8e6', '#8aa7bd'], 1, 0)}${lg('pc-pierre', ['#7c93b8', '#3c4d72', '#1b2442'])}${lg('pc-or', ['#fff0b8', '#d9a441', '#7a4c12'], 1, 0)}${lg('pc-amb', ['#fff1c6', '#ffc861', '#e07f2a'])}${lg('pc-givre', ['#ffffff', '#bfefff'])}${lg('pc-niche', ['#0a1c3a', '#16406a'])}${lg('pc-meuble', ['#e8697a', '#d9624a', '#f06f48'])}</defs>`;
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#020712" opacity=".5"/>`;
  const givre = (x, y, l, g) => { const h = des(g); let d = `M${x} ${y}h${l}v5`; for (let a = l; a > 12; a -= 22) { const p = 5 + h() * 18; d += `L${x + a - 7} ${y + 6}L${x + a - 11} ${y + 6 + p}L${x + a - 15} ${y + 5}L${x + a - 22} ${y + 8}`; } return F(d + `L${x} ${y + 5}Z`, 'url(#pc-givre)', 'opacity=".95"'); };
  /* Un volume relié, dos de face, tranche et dessus visibles. */
  const tome = (x, y, l, grad, nom, g) => F(`M${x} ${y}l26-22H${x + l + 26}L${x + l} ${y}Z`, '#d8f3ff', 'opacity=".9"') + F(`M${x + l} ${y}l26-22V${y + 66}L${x + l} ${y + 90}Z`, 'url(#pc-pap)')
    + L(`M${x + l + 7} ${y + 2}v78M${x + l + 14} ${y - 4}v78M${x + l + 20} ${y - 10}v78`, '#6f8da6', 1.4) + R(x, y, l, 90, `url(#${grad})`, 'rx="6" stroke="#061026" stroke-width="3"')
    + [20, 34].map((dx) => R(x + dx, y + 2, 7, 86, 'url(#pc-or)') + R(x + l - dx - 7, y + 2, 7, 86, 'url(#pc-or)')).join('') + L(`M${x + 8} ${y + 7}H${x + l - 8}`, '#fff', 3, 'opacity=".4"')
    + R(x + l / 2 - 74, y + 22, 148, 48, '#081a34', 'rx="8" stroke="#e8c36a" stroke-width="3"') + T(x + l / 2, y + 57, nom, 33, '#f3fbff') + givre(x, y - 1, l, g);
  function pile() {
    return ombre(195, 662, 210, 14) + R(4, 628, 372, 30, 'url(#pc-pierre)', 'rx="5" stroke="#061026" stroke-width="3"') + F('M4 628l26-18H402L376 628Z', '#9fb6da')
      + tome(14, 536, 338, 'pc-v1', 'tools', 3) + tome(30, 445, 306, 'pc-v2', 'system', 5) + tome(46, 354, 274, 'pc-v3', 'docs', 8)
      /* le breakpoint : le fermoir de laiton qui marque la fin du préfixe gardé */
      + R(18, 320, 344, 15, 'url(#pc-or)', 'rx="7" stroke="#061026" stroke-width="3"') + rond(362, 327, 17, '#d2364c', 'stroke="#fff0b8" stroke-width="5"') + rond(357, 322, 4, '#fff', 'opacity=".8"')
      /* au-dessus : la question, tiède, différente à chaque requête */
      + lueur('pc-q' + 1, 180, 270, 170, 100, '#ffb347', 0.55) + G(74, 238, F('M0 8Q100-6 212 4L206 76Q100 66 6 78Z', 'url(#pc-amb)', 'stroke="#5a2a08" stroke-width="3"') + T(104, 50, 'question ?', 31, '#4a1e06'), 1, -2);
  }
  const sablier = (x, y, s, txt, k) => G(x, y, ombre(0, 118, 70) + R(-56, -108, 112, 18, 'url(#pc-or)', 'rx="6"') + R(-56, 94, 112, 18, 'url(#pc-or)', 'rx="6"') + L('M-48-92V96M48-92V96', 'url(#pc-or)', 9)
    + F('M-38-90H38C38-38 7-18 7 2S38 42 38 94H-38C-38 42-7 22-7 2S-38-38-38-90Z', '#a9e6ff', 'opacity=".2" stroke="#d9f6ff" stroke-width="2"')
    + F(`M${-32 + k * 20} ${-66 + k * 40}H${32 - k * 20}Q14-14 3-4h-6Q-14-14 ${-32 + k * 20} ${-66 + k * 40}Z`, 'url(#pc-amb)') + L('M0 0V78', '#ffc861', 3) + F('M-36 92Q0 34 36 92Z', 'url(#pc-amb)')
    + L('M-29-82C-29-46-10-22-8-10', '#fff', 5, 'opacity=".55"') + R(-46, 124, 92, 36, '#081a34', 'rx="8" stroke="#e8c36a" stroke-width="3"') + T(0, 150, txt, 26, '#fff0c4'), s);
  /* Écrire coûte 1,25 ; relire 0,1. */
  const colonne = (x, n, txt, mot, mx) => { let s = ombre(x, 626, 66); for (let i = 0; i < n; i++) { const y = 622 - i * 18; s += `<path d="M${x - 44} ${y - 14}v14a44 11 0 0 0 88 0v-14z" fill="url(#pc-or)" stroke="#4a2c06" stroke-width="2"/><ellipse cx="${x}" cy="${y - 14}" rx="44" ry="11" fill="#ffe29a" stroke="#4a2c06" stroke-width="2"/>`; } return s + R(x - 46, 648, 92, 38, '#081a34', 'rx="8" stroke="#8fdcff" stroke-width="3"') + T(x, 676, txt, 27, '#eafaff') + T(mx, 676, mot, 27, mx < 200 ? '#fff0c4' : '#c8f1ff'); };
  const prix = () => R(40, 632, 320, 12, '#c7dcf2', 'rx="4"') + colonne(146, 4, '1,25', 'écrire', 52) + colonne(254, 1, '0,1', 'relire', 350);
  /* Le signe du bâtiment : la bibliothèque aux livres de néon. Les étagères pleines restent ; la place libre reçoit la question. */
  function biblio() {
    const C = { p: '#ffc79e', c: '#6ff4ff', m: '#ff74e6', j: '#ffe648', l: '#d9b6ff', e: '#fff0a6', r: '#ff6f96' };
    const rangs = ['pcmjl', 'erpcmjler', 'jlerpcmjl', 'cmjleprcm'];
    const H = [58, 68, 60, 70, 62, 72, 56, 66, 64, 70];
    let s = ombre(206, 546, 170, 8) + F('M352 190l22 14V526l-22 16Z', '#8c3452', E) + R(52, 188, 300, 354, 'url(#pc-meuble)', E) + R(40, 168, 324, 24, '#a24fb4', `rx="3" ${E}`) + L('M46 174H358', '#e49cf0', 3);
    rangs.forEach((r, k) => {
      const y = 202 + k * 84; s += R(66, y, 272, 72, '#0a0612', E);
      let x = 72; [...r].forEach((c, n) => { const l = [22, 27, 24, 30, 23, 27, 25][(n * 3 + k) % 7], h = H[(n * 7 + k * 3) % 10]; if (x + l > 334) return; s += R(x - 2, y + 70 - h - 2, l + 4, h + 4, C[c], 'rx="4" opacity=".28"') + R(x, y + 70 - h, l, h, C[c], 'rx="2"') + R(x + 4, y + 76 - h, 3, h - 14, '#fff', 'opacity=".45"'); x += l + 5; });
      s += R(60, y + 70, 284, 12, '#a24fb4', E) + L(`M64 ${y + 73}H340`, '#e49cf0', 2.5);
    });
    return s + lueur('pc-qb', 270, 238, 90, 60, '#ffb347', 0.7) + G(234, 210, F('M0 3Q48-4 96 2L93 56Q48 51 3 58Z', 'url(#pc-amb)', 'stroke="#5a2a08" stroke-width="3"') + T(48, 44, '?', 44, '#4a1e06'), 1, 3);
  }
  const E = 'stroke="#12061c" stroke-width="3" stroke-linejoin="round"';
  function art() {
    const h = des(9);
    let fond = '';
    for (let a = 0; a < 5; a++) {
      const x = 30 + a * 325;
      fond += F(`M${x} 640V260a120 100 0 0 1 240 0V640Z`, 'url(#pc-niche)', 'opacity=".7"') + L(`M${x} 640V260a120 100 0 0 1 240 0V640`, '#6fb8e0', 4, 'opacity=".28"');
      for (let r = 0; r < 5; r++) { const y = 298 + r * 78; let cx = x + 14; while (cx < x + 214) { const l = 10 + h() * 14, ht = 34 + h() * 24; fond += R(cx, y - ht, l, ht, ['#3f6f9e', '#54489a', '#2f7f8e', '#7f9ec0'][h() * 4 | 0], 'opacity=".26"') ; cx += l + 3; } fond += R(x + 8, y, 224, 6, '#9fd4f0', 'opacity=".3"'); }
    }
    const sabliers = sablier(136, 82, 0.55, '5 min', 0.65) + sablier(268, 82, 0.55, '1 h', 0.15);
    return ciel(defs + `<g opacity=".28">${fond}</g>` + lueur('pc-froid', 180, 430, 340, 300, '#6fdcff', 0.24))
      + sol(R(0, 205, 1600, 55, '#0b1632') + R(0, 205, 1600, 4, '#8fc8ec', 'opacity=".5"') + lueur('pc-sl', 800, 150, 420, 120, '#6fdcff', 0.2))
      + gauche(`<g class="pc-g">${pile()}</g>`) + droite(`<g class="pc-d">${lueur('pc-pl', 200, 360, 200, 260, '#ff9a8a', 0.22)}${biblio()}${sabliers}${prix()}</g>`)
      + haut(G(0, -41, pile(), 0.5) + G(199, 19, biblio(), 0.5));
  }
  DECORS['prompt-caching'] = { ...DECORS['prompt-caching'], art, fond: 'linear-gradient(#071228, #0d2748 45%, #123c5c 75%, #081630)' };
})();
