/* La poste de l'API : à gauche la requête, à droite la réponse, entre les deux un tube aller et un tube retour. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const OR = '#eda83c', ROSE = '#f26fb6', K = `stroke="${ENCRE}" stroke-width="3"`;
  const lg = (id, s, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${s.map((c, i) => `<stop offset="${i / (s.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'lai', ['#6d4312', '#ffe09a', '#b9802a', '#55330e'], 1)}${lg(p + 'laih', ['#ffe6a6', '#c89234', '#6d4312'])}${lg(p + 'bois', ['#8a4a3a', '#3c1a24'])}${lg(p + 'pap', ['#fffaec', '#ecdcbc'])}${lg(p + 'or', ['#ffd27a', '#d98a24'])}${lg(p + 'rose', ['#ff9fd0', '#cc3f8c'])}</defs>`;
  const tx = (x, y, s, t, f = '#2a1a44', plus = '') => `<text x="${x}" y="${y}" font-size="${t}" font-weight="700" fill="${f}" font-family="ui-monospace,Menlo,Consolas,monospace" ${plus}>${s}</text>`;
  const traits = (x, y, ls, c = '#8b7690') => ls.map((l, i) => L(`M${x} ${y + i * 17}h${l}`, c, 6)).join('');
  const rivets = (l, h) => [[14, 14], [l - 14, 14], [14, h - 14], [l - 14, h - 14]].map(([x, y]) => rond(x, y, 5, '#fff0c0', K)).join('');
  /* Un panneau de laiton (360 x 560) qui porte une feuille. */
  const cadre = (p, teinte, titre, sous, corps) => R(14, 18, 360, 560, '#041018', 'rx="24" opacity=".45"') + R(0, 0, 360, 560, `url(#${p}lai)`, `rx="24" ${K}`) + R(18, 18, 324, 524, `url(#${p}pap)`, `rx="10" ${K}`)
    + F('M18 104V28q0-10 10-10h304q10 0 10 10v76z', `url(#${p}${teinte})`, K) + T(180, 63, titre, 36, '#1e0f33', 'letter-spacing="4"') + tx(180, 92, sous, 19, '#1e0f33', 'text-anchor="middle"') + corps + L('M30 118V520', '#fff', 3, 'opacity=".6"') + rivets(360, 560);
  const requete = (p) => cadre(p, 'or', 'REQUÊTE', 'POST /v1/messages',
    tx(40, 148, 'model', 20, '#9a5a10') + tx(40, 172, '"claude-sonnet-…"', 20) + tx(40, 214, 'max_tokens', 20, '#9a5a10') + tx(40, 238, '1024', 20) + tx(40, 280, 'system', 20, '#9a5a10') + traits(44, 298, [250, 190])
    + tx(40, 358, 'messages', 20, '#9a5a10')
    + R(38, 372, 250, 70, '#ffe3ae', `rx="14" ${K}`) + tx(52, 396, 'user', 18, '#7c4608') + traits(56, 413, [200, 150], '#7c5a3a')
    + R(74, 450, 250, 34, '#e4d6fa', `rx="12" ${K}`) + tx(88, 473, 'assistant', 18, '#43277a') + traits(210, 466, [92], '#6a54a0')
    + R(38, 494, 250, 36, '#ffe3ae', `rx="12" ${K}`) + tx(52, 518, 'user', 18, '#7c4608') + traits(120, 511, [140], '#7c5a3a'));
  const reponse = (p) => cadre(p, 'rose', 'RÉPONSE', '200 OK',
    tx(40, 148, 'content', 20, '#a3246a')
    + R(38, 162, 284, 104, '#e4d6fa', `rx="14" ${K}`) + tx(52, 188, 'thinking', 18, '#43277a') + traits(56, 206, [246, 220, 250, 130], '#8a74c0')
    + R(38, 276, 284, 104, '#ffd4e8', `rx="14" ${K}`) + tx(52, 302, 'text', 18, '#8c1e59') + traits(56, 320, [240, 250, 205, 160], '#8a4a6e')
    + tx(40, 418, 'stop_reason', 20, '#a3246a') + R(190, 396, 132, 34, '#2fbf7f', `rx="17" ${K}`) + tx(256, 419, 'end_turn', 19, '#062a1c', 'text-anchor="middle"')
    + L('M40 444h280', '#c9b38c', 3, 'stroke-dasharray="8 7"') + tx(40, 474, 'usage', 20, '#a3246a') + tx(40, 500, 'input_tokens', 18) + tx(322, 500, '25', 18, '#2a1a44', 'text-anchor="end"') + tx(40, 524, 'output_tokens', 18) + tx(322, 524, '180', 18, '#2a1a44', 'text-anchor="end"'));
  /* La console qui porte un panneau. */
  const console_ = (p) => `<ellipse cx="200" cy="690" rx="200" ry="10" fill="#06030f" opacity=".5"/>` + R(16, 668, 368, 22, `url(#${p}laih)`, `rx="6" ${K}`);
  /* Le signe du bâtiment : les deux tours, la flèche qui va, celle qui revient, et le tube à capsule entre elles. */
  function signe(p) {
    const tour = (x, corps, haut_, boule) => L(`M${x + 53} 42V6`, '#7a3a7a', 7) + rond(x + 53, 2, 14, boule, K) + rond(x + 53, 2, 27, boule, 'opacity=".22"')
      + R(x + 22, 40, 62, 36, haut_, K) + R(x + 16, 34, 74, 12, '#a050a8', `rx="3" ${K}`) + R(x, 82, 106, 378, corps, K) + R(x - 7, 72, 120, 16, '#a050a8', `rx="3" ${K}`)
      + fois(12, (i) => R(x + 18 + (i % 2) * 42, 106 + Math.floor(i / 2) * 48, 28, 32, '#fff3b0', `rx="3" ${K}`)) + R(x + 27, 402, 52, 58, '#fff3b0', `rx="3" ${K}`) + L(`M${x + 53} 402v58`, ENCRE, 4);
    return tour(6, `url(#${p}bleu)`, '#5ff0ff', '#7ff8ff') + tour(288, `url(#${p}peche)`, '#ffb48a', '#fff0b0')
      + F('M124 124H232V98L282 144L232 190V164H124z', '#fff45c', K) + F('M276 214H168V188L118 234L168 280V254H276z', '#ff9ff0', K)
      + L('M106 300q94 78 188 0', '#b49aff', 6) + L('M106 408L294 456V408M150 420L200 448L250 420', '#8a70e0', 5)
      + R(98, 332, 204, 82, '#150a22', K) + R(90, 324, 220, 16, '#a050a8', `rx="3" ${K}`) + R(90, 406, 220, 16, '#a050a8', `rx="3" ${K}`)
      + L('M102 351H298M102 395H298', '#5ff0ff', 6) + R(128, 357, 78, 32, `url(#${p}lai)`, `rx="16" ${K}`) + rond(146, 373, 9, '#fff45c') + L('M220 364l10 9-10 9M246 364l10 9-10 9', '#fff45c', 5);
  }
  function art() {
    const h = des(41);
    /* Le fond : la grande salle de tri, arches et casiers dans la pénombre. */
    const casiers = (x0, y0, nx, ny) => fois(nx * ny, (i) => { const x = x0 + (i % nx) * 46, y = y0 + Math.floor(i / nx) * 40; return R(x, y, 40, 34, '#0a2c3c', 'rx="4"') + R(x, y + 29, 40, 5, '#25647a', 'opacity=".6"') + (h() < .5 ? R(x + 6, y + 17 + h() * 5, 27, 9, ['#d9c9a0', '#a9d8e2', '#d99a55'][Math.floor(h() * 3)], 'opacity=".5" rx="1"') : ''); });
    const arche = (x, y, l, ht) => F(`M${x} ${y + ht}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + ht}`, 'url(#ma-niche)') + L(`M${x} ${y + ht}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + ht}`, '#c98a26', 7, 'opacity=".55"') + L(`M${x - 18} ${y + ht}V${y + l / 2}a${l / 2 + 18} ${l / 2 + 18} 0 0 1 ${l + 36} 0V${y + ht}`, '#5aa2b4', 5, 'opacity=".3"');
    const ciel_ = `<style>@media(max-width:700px){.ma-mur{display:none}}</style><defs>${lg('ma-niche', ['#1d6072', '#13364f', '#241f4c'])}</defs><g class="ma-mur">`
      + arche(10, 420, 270, 215) + arche(1240, 100, 350, 540) + casiers(12, 520, 6, 3) + casiers(1278, 300, 6, 7)
      + fois(2, (i) => L(`M0 ${628 + i * 12}H1600`, '#c98a26', 2, 'opacity=".25"')) + '</g>';
    const ligne = `<defs>${lg('ma-sol', ['#5a3040', '#1c0c22'])}</defs>` + R(0, 204, 1600, 60, 'url(#ma-sol)') + R(0, 204, 1600, 5, '#c98a26')
      + fois(23, (i) => L(`M${800 + (i - 11) * 78} 210L${800 + (i - 11) * 112} 260`, '#2a1020', 2.5)) + lueur('ma-lb', 800, 228, 520, 50, '#ffcf7a', .25);
    const g = '<style>.d-messages-api .d-art .d-g,.d-messages-api .d-art .d-d{overflow:visible}</style>'
      + defs('ma-g') + '<g class="ma-g">' + lueur('ma-lg', 200, 150, 300, 380, '#ffcf7a', .3) + console_('ma-g') + G(34, 148, requete('ma-g'), .9) + '</g>';
    const tons = (p) => `<defs>${lg(p + 'bleu', ['#7fa8e0', '#46d0e0'])}${lg(p + 'peche', ['#d07a90', '#ffab84'])}</defs>`;
    const d = defs('ma-d') + tons('ma-d') + '<g class="ma-d" transform="translate(18 62.1) scale(0.91)">' + lueur('ma-ld', 200, -60, 280, 280, '#b49aff', .3) + console_('ma-d') + G(12, -268, signe('ma-d'), .94) + G(52, 190, reponse('ma-d'), .82) + '</g>';
    /* Téléphone : le signe en grand, la requête et la réponse de part et d'autre. */
    const tel = defs('ma-t') + tons('ma-t') + lueur('ma-lt', 195, 140, 200, 170, '#b49aff', .35) + G(75, 14, signe('ma-t'), .6)
      + [['REQUÊTE', OR, 40, 'POST'], ['RÉPONSE', ROSE, 350, '200 OK']].map(([n, c, x, m]) => R(x - 38, 110, 76, 100, 'url(#ma-tpap)', `rx="8" ${K}`) + R(x - 38, 110, 76, 28, c, `rx="8" ${K}`) + T(x, 130, n, 14, '#1e0f33') + traits(x - 26, 154, [50, 36, 46]) + tx(x, 202, m, 13, '#2a1a44', 'text-anchor="middle"')).join('')
      + R(10, 290, 370, 8, '#c98a26', 'rx="3"');
    return ciel(ciel_) + sol(ligne) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['messages-api'] = { ...DECORS['messages-api'], art, fond: 'linear-gradient(#0b4050,#15395a 46%,#33285f 80%,#1a0d30)' };
})();
