/* Découverte progressive : la salle d'archives. À gauche un seul tiroir ouvert sur sa fiche ; à droite la table où l'on a tout sorti. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('dp-bois', ['#c98d52', '#955a30', '#5d331d'])}${lg('dp-flanc', ['#6e3f24', '#331a10'], 1, 0)}${lg('dp-dessus', ['#e3b177', '#a8703f'])}${lg('dp-or', ['#fff3bd', '#d9a845', '#7c5216'])}${lg('dp-pap', ['#fffaea', '#eadbb4'])}${lg('dp-mur', ['#1c5044', '#0e2e2a'])}</defs>`;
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
  function jauges() {
    const auge = (y) => ombre(800, y + 60, 280, 8) + R(540, y, 520, 56, '#06140f', 'rx="14" stroke="#d9a845" stroke-width="5"');
    const C = ['#b5493f', '#c9873a', '#5d7f9a', '#6d5a8c', '#8a9a55'];
    return auge(66) + fois(21, (i) => R(550 + i * 22, 74, 19, 40, C[(i * 3) % 5], 'rx="4"')) + T(1035, 105, '!', 38, '#ff9a8a')
      + auge(148) + R(550, 156, 38, 40, '#3fc7a6', 'rx="6"') + R(594, 156, 22, 40, '#f2d27a', 'rx="4"') + lueur('dp-j', 570, 176, 80, 50, '#7dffd8', 0.5) + L('M640 176H1040', '#3f6f60', 3, 'stroke-dasharray="3 14"');
  }
  /* Sur l'étagère : les boîtes fermées (différées) et la loupe qui va les chercher. */
  function etagere() {
    return R(1222, 318, 268, 16, 'url(#dp-bois)', E) + F('M1222 318l14-10h268l-14 10Z', 'url(#dp-dessus)') + F('M1248 334v32l32-32ZM1464 334v32l-32-32Z', '#331a10')
      + [[1238, 218, 52, 92, '#5d7f9a'], [1294, 196, 58, 114, '#b5493f'], [1356, 232, 50, 78, '#8a9a55']].map(([x, y, l, ht, c]) => R(x, y, l, ht, c, `rx="5" ${E}`) + F(`M${x} ${y}l10-9h${l}l-10 9Z`, '#fff', 'opacity=".3"') + etiq(x + l / 2, y + 14) + rond(x + l / 2, y + ht - 20, 8, '#140c08') + rond(x + l / 2, y + ht - 22, 5, 'url(#dp-or)')).join('')
      + L('M1452 284l24 24', '#6b3f22', 14) + rond(1436, 266, 30, '#bfefff', 'opacity=".3"') + rond(1436, 266, 30, 'none', 'stroke="url(#dp-or)" stroke-width="9"') + L('M1420 258q6-14 22-14', '#fff', 4);
  }
  function art() {
    const mur = R(0, 0, 1600, 640, 'url(#dp-mur)', 'opacity=".6"') + fois(9, (i) => R(i * 200 - 20, 280, 150, 330, 'none', 'rx="6" stroke="#5fae94" stroke-width="3" opacity=".16"')) + R(0, 250, 1600, 8, '#d9a845', 'opacity=".18"')
      + fois(34, (i) => R(i * 48 + 6, 0, 3, 244, '#7fc4a8', 'opacity=".06"'));
    const lampe = L('M1355 0V60', '#0b1a16', 5) + F('M1355 56q-66 4-78 58h156q-12-54-78-58Z', '#1f7a66', E) + L('M1277 114h156', 'url(#dp-or)', 7) + `<ellipse cx="1355" cy="118" rx="52" ry="8" fill="#fff0bd"/>` + F('M1300 120L1210 420H1500L1410 120Z', '#ffe3a0', 'opacity=".09"');
    const style = '<style>@media(min-width:701px) and (max-width:1500px){.dp-g{transform:scale(.6);transform-origin:0 700px}.dp-d{transform:scale(.54);transform-origin:400px 700px}}</style>';
    return ciel(defs + style + mur + lueur('dp-a', 1355, 260, 300, 240, '#ffd98a', 0.25) + lampe + G(-24, 0, etagere()))
      + sol(R(0, 205, 1600, 55, '#241309') + R(0, 205, 1600, 4, '#c98d52') + lueur('dp-sl', 800, 150, 400, 110, '#ffd98a', 0.18) + jauges())
      + gauche(`<g class="dp-g">${meuble()}</g>`) + droite(`<g class="dp-d">${tas()}</g>`)
      + haut(lueur('dp-th', 100, 140, 130, 150, '#ffd98a', 0.3) + G(4, -53, meuble(), 0.5) + G(196, -8, tas(), 0.44) + L('M188 60V270', '#d9a845', 3, 'stroke-dasharray="3 10" opacity=".6"'));
  }
  DECORS['decouverte-progressive'] = { ...DECORS['decouverte-progressive'], art, fond: 'linear-gradient(#0a201d,#123a32 45%,#1d4438 70%,#1a0f0a)' };
})();
