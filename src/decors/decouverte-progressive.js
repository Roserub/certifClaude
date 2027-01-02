/* Découverte progressive : la salle d'archives. À gauche un seul tiroir ouvert sur sa fiche ; à droite la table où l'on a tout sorti. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('dp-bois', ['#c98d52', '#955a30', '#5d331d'])}${lg('dp-flanc', ['#6e3f24', '#331a10'], 1, 0)}${lg('dp-dessus', ['#e3b177', '#a8703f'])}${lg('dp-or', ['#fff3bd', '#d9a845', '#7c5216'])}${lg('dp-pap', ['#fffaea', '#eadbb4'])}${lg('dp-mur', ['#1c5044', '#0e2e2a'])}${lg('dp-carte', ['#ffb49a', '#ffcf94'])}${lg('dp-carte2', ['#f29a84', '#f0ba80'])}</defs>`;
  const E = 'stroke="#140c08" stroke-width="3" stroke-linejoin="round"';
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02100c" opacity=".55"/>`;
  const poignee = (x, y) => L(`M${x - 18} ${y}q18 17 36 0`, '#3a2408', 10) + L(`M${x - 18} ${y - 2}q18 17 36 0`, 'url(#dp-or)', 6);
  const etiq = (x, y) => R(x - 24, y, 48, 20, 'url(#dp-pap)', 'rx="3" stroke="#d9a845" stroke-width="3"') + L(`M${x - 14} ${y + 10}h28`, '#6a4a34', 3);
  /* Le meuble à tiroirs : un seul est tiré. */
  function meuble() {
    let s = ombre(150, 664, 170, 15) + F('M236 250l34-22V630l-34 30Z', 'url(#dp-flanc)', E) + R(22, 250, 214, 410, 'url(#dp-bois)', E) + F('M14 250l36-26H282L246 250Z', 'url(#dp-dessus)', E) + R(14, 248, 232, 16, 'url(#dp-bois)', `rx="3" ${E}`);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const x = 34 + i * 98, y = 276 + j * 94; if (j === 2 && i === 0) continue; s += R(x, y, 92, 84, 'url(#dp-bois)', `rx="5" ${E}`) + L(`M${x + 5} ${y + 5}H${x + 87}`, '#ffdca8', 2.5, 'opacity=".5"') + etiq(x + 46, y + 14) + poignee(x + 46, y + 55); }
    const y = 464;
    s += R(34, y, 190, 84, '#170b06', 'rx="4"') + lueur('dp-t', 170, y - 40, 190, 140, '#ffe1a0', 0.65)
      + F(`M34 ${y + 10}L94 ${y - 34}H300L240 ${y + 40}Z`, '#2a150b', E) + F(`M240 ${y + 40}L300 ${y - 34}V${y + 26}L240 ${y + 112}Z`, 'url(#dp-flanc)', E)
      /* les autres fiches, serrées au fond ; la demandée, dressée */
      + fois(3, (i) => F(`M${92 + i * 16} ${y - 24 + i * 12}h170v40h-170z`, ['#b8a681', '#cdba93', '#dccaa2'][i], E))
      + G(96, y - 166, R(8, 8, 170, 186, '#080402', 'rx="8" opacity=".35"') + R(0, 0, 170, 186, 'url(#dp-pap)', `rx="8" ${E}`) + R(0, 0, 170, 40, '#2f9c86', `rx="8" ${E}`) + T(85, 28, 'search_issues', 21, '#f2fff9') + L('M20 68h130M20 90h104M20 112h122M20 134h76', '#7a644c', 6) + rond(140, 158, 17, '#2f9c86') + L('M132 158l6 7 11-13', '#fff', 5), 1, -4)
      + F(`M34 ${y + 10}H240V${y + 112}H34Z`, 'url(#dp-bois)', E) + L(`M40 ${y + 17}H234`, '#ffdca8', 3, 'opacity=".7"') + etiq(137, y + 32) + poignee(137, y + 82);
    return s;
  }
  /* Tout charger : la table qui croule. */
  function tas() {
    const h = des(31), C = ['#b5493f', '#c9873a', '#5d7f9a', '#6d5a8c', '#8a9a55', '#a8665a'];
    let s = ombre(215, 664, 190, 15) + R(62, 556, 18, 104, 'url(#dp-flanc)', E) + R(340, 556, 18, 104, 'url(#dp-flanc)', E) + F('M30 540l22-16H396L378 540Z', 'url(#dp-dessus)', E) + R(30, 540, 348, 22, 'url(#dp-bois)', `rx="3" ${E}`);
    const pile = (x, l, n, g) => { let y = 538, p = ''; for (let i = 0; i < n; i++) { const ht = 20 + h() * 13, dx = (h() - 0.5) * 20 + (i * i * g) / 22, lr = l + (h() - 0.5) * 20; y -= ht; p += i % 3 === 2 ? R(x + dx + 4, y + 3, lr - 8, ht - 3, 'url(#dp-pap)', E) + L(`M${x + dx + 10} ${y + ht / 2 + 1}h${lr - 22}`, '#a8916c', 2) : R(x + dx, y, lr, ht, C[(i + n) % 6], `rx="4" ${E}`) + R(x + dx + 12, y + 4, 7, ht - 8, '#f5e2ac') + R(x + dx + lr * 0.4, y + ht / 2 - 4, lr * 0.34, 8, 'url(#dp-pap)') + L(`M${x + dx + 4} ${y + 3}h${lr - 8}`, '#fff', 2, 'opacity=".35"'); } return p; };
    s += pile(62, 116, 8, 0.6) + pile(178, 126, 13, -0.5) + pile(294, 78, 5, 0);
    const feuille = (x, y, a) => G(x, y, F('M0 0h78l-6 50H-6z', 'url(#dp-pap)', E) + L('M9 13h52M7 25h56M5 37h36', '#8a7254', 3.5), 1, a);
    return s + feuille(32, 520, -14) + feuille(318, 530, 20) + feuille(100, 628, 5) + feuille(228, 636, -7) + feuille(306, 616, 13);
  }
  /* La fenêtre de contexte : pleine à craquer, ou presque vide. */
  const C5 = ['#b5493f', '#c9873a', '#5d7f9a', '#6d5a8c', '#8a9a55'];
  const auge = (x, y, l) => R(x, y, l, 38, '#06140f', 'rx="11" stroke="#d9a845" stroke-width="4"');
  const vide = () => auge(40, 158, 220) + R(48, 165, 28, 24, '#3fc7a6', 'rx="4"') + R(80, 165, 16, 24, '#f2d27a', 'rx="3"') + L('M110 177H246', '#3f6f60', 3, 'stroke-dasharray="3 14"');
  const pleine = () => auge(80, 412, 240) + fois(12, (i) => R(88 + i * 19, 419, 16, 24, C5[(i * 3) % 5], 'rx="3"')) + T(344, 444, '!', 38, '#ff9a8a');
  /* Le signe du bâtiment : la carte pliée en trois, la route rose, la croix et l'étoile. */
  function carte() {
    const neon = (d, c, e) => L(d, '#6a2350', e + 9) + L(d, c, e) + L(d, '#fff', e / 4, 'opacity=".55"');
    const pans = ['M44 108L144 78V346L44 376Z', 'M144 78L256 108V376L144 346Z', 'M256 108L358 78V346L256 376Z'];
    return lueur('dp-c', 200, 225, 200, 220, '#ffb08a', 0.4) + F('M358 78l18 11V355l-18-9ZM44 376l18 9 88-27-6-12Z', '#7c2f52', E) + pans.map((d, i) => F(d, i === 1 ? 'url(#dp-carte2)' : 'url(#dp-carte)', E)).join('')
      + neon('M144 82L48 111V372L144 343M148 81L252 109M148 343L252 372M260 109L354 82V343L260 372', '#ffefc4', 5) + L('M144 80V344M256 110V374', '#e8602c', 7)
      + F('M62 180L90 118 118 180Z', '#6fe8ff', 'stroke="#5a2458" stroke-width="7" stroke-linejoin="round"') + F('M96 208L116 158 136 208Z', '#6fe8ff', 'stroke="#5a2458" stroke-width="7" stroke-linejoin="round"')
      + [[160, 136], [208, 122], [72, 232], [160, 306], [282, 262], [282, 312]].map(([x, y]) => R(x, y, 30, 30, '#fff0a8', 'rx="4" stroke="#5a2458" stroke-width="6"')).join('')
      + neon('M76 328C104 270 136 262 174 282S220 296 218 254S204 190 262 188H276', '#ff9ac8', 10) + rond(76, 328, 15, '#ff9ac8', 'stroke="#6a2350" stroke-width="6"')
      + neon('M288 168l44 44M332 168l-44 44', '#ff9ac8', 13) + F('M310 104q4 19 23 23q-19 4-23 23q-4-19-23-23q19-4 23-23Z', '#fff6d0', 'stroke="#6a2350" stroke-width="5" stroke-linejoin="round"')
      + rond(200, 52, 26, '#ffe648', 'opacity=".28"') + rond(200, 52, 13, '#ffef66')
      + R(30, 382, 344, 14, 'url(#dp-bois)', E) + F('M62 396v28l28-28ZM342 396v28l-28-28Z', '#331a10');
  }
  function art() {
    const mur = R(0, 0, 1600, 640, 'url(#dp-mur)', 'opacity=".6"') + fois(9, (i) => R(i * 200 - 20, 280, 150, 330, 'none', 'rx="6" stroke="#5fae94" stroke-width="3" opacity=".16"')) + R(0, 250, 1600, 8, '#d9a845', 'opacity=".18"')
      + fois(34, (i) => R(i * 48 + 6, 0, 3, 244, '#7fc4a8', 'opacity=".06"'));
    return ciel(defs + mur + lueur('dp-a', 1360, 300, 300, 240, '#ffd98a', 0.2))
      + sol(R(0, 205, 1600, 55, '#241309') + R(0, 205, 1600, 4, '#c98d52') + lueur('dp-sl', 800, 150, 400, 110, '#ffd98a', 0.18))
      + gauche(`<g class="dp-g">${meuble()}${vide()}</g>`) + droite(`<g class="dp-d">${carte()}${G(92, 356, tas(), 0.5)}${pleine()}</g>`)
      + haut(lueur('dp-th', 100, 140, 130, 150, '#ffd98a', 0.3) + G(-2, -44, meuble(), 0.5) + G(166, 28, carte(), 0.58));
  }
  DECORS['decouverte-progressive'] = { ...DECORS['decouverte-progressive'], art, fond: 'linear-gradient(#0a201d,#123a32 45%,#1d4438 70%,#1a0f0a)' };
})();
