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
  /* Le guichet sous chaque panneau. */
  const guichet = (p, c) => `<ellipse cx="200" cy="684" rx="220" ry="14" fill="#06030f" opacity=".55"/>` + [70, 306].map((x) => R(x - 13, 425, 26, 60, `url(#${p}lai)`, K)).join('')
    + R(6, 478, 388, 26, `url(#${p}laih)`, `rx="6" ${K}`) + R(20, 502, 360, 178, `url(#${p}bois)`, `rx="6" ${K}`) + R(40, 522, 320, 138, 'none', 'stroke="#c98a26" stroke-width="3" rx="8" opacity=".7"')
    + rond(200, 591, 50, `url(#${p}lai)`, K) + rond(200, 591, 37, '#150a22', K) + rond(200, 591, 22, c) + rond(200, 591, 40, c, 'opacity=".16"') + rond(192, 583, 6, '#fff', 'opacity=".7"')
    + [90, 310].map((x) => fois(3, (i) => R(x - 26, 566 + i * 20, 52, 8, '#150a22', 'rx="4"'))).join('');
  function art() {
    const h = des(41);
    /* Le fond : la grande salle de tri, arches et casiers dans la pénombre. */
    const casiers = (x0, y0, nx, ny) => fois(nx * ny, (i) => { const x = x0 + (i % nx) * 46, y = y0 + Math.floor(i / nx) * 40; return R(x, y, 40, 34, '#0a2c3c', 'rx="4"') + R(x, y + 29, 40, 5, '#25647a', 'opacity=".6"') + (h() < .5 ? R(x + 6, y + 17 + h() * 5, 27, 9, ['#d9c9a0', '#a9d8e2', '#d99a55'][Math.floor(h() * 3)], 'opacity=".5" rx="1"') : ''); });
    const arche = (x, y, l, ht) => F(`M${x} ${y + ht}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + ht}`, 'url(#ma-niche)') + L(`M${x} ${y + ht}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + ht}`, '#c98a26', 7, 'opacity=".55"') + L(`M${x - 18} ${y + ht}V${y + l / 2}a${l / 2 + 18} ${l / 2 + 18} 0 0 1 ${l + 36} 0V${y + ht}`, '#5aa2b4', 5, 'opacity=".3"');
    const globe = (x, y) => L(`M${x} 0V${y - 24}`, '#c98a26', 4) + R(x - 14, y - 30, 28, 12, '#c98a26', 'rx="3"') + lueur('ma-g' + x, x, y, 110, 110, '#ffd58f', .4) + rond(x, y, 24, '#fff0c4') + rond(x - 7, y - 8, 7, '#fff');
    const ciel_ = `<style>@media(max-width:700px){.ma-mur{display:none}}</style><defs>${lg('ma-niche', ['#1d6072', '#13364f', '#241f4c'])}</defs><g class="ma-mur">`
      + arche(10, 215, 350, 420) + arche(1240, 100, 350, 540) + casiers(42, 400, 6, 5) + casiers(1278, 300, 6, 7)
      + fois(2, (i) => L(`M0 ${628 + i * 12}H1600`, '#c98a26', 2, 'opacity=".25"')) + globe(1040, 66) + globe(1170, 66) + '</g>';
    /* La ligne : le tube aller (requête) et le tube retour (réponse). */
    const tube = (y, c) => R(190, y - 25, 1220, 50, '#0c2b3a', 'opacity=".9"') + R(190, y - 22, 1220, 44, '#7fc4e0', 'opacity=".26"') + R(190, y - 15, 1220, 30, c, 'opacity=".16"') + R(190, y - 18, 1220, 5, '#e6fbff', 'rx="2" opacity=".6"') + R(190, y + 15, 1220, 3, '#e6fbff', 'opacity=".25"');
    const collier = (x, y) => R(x - 10, y - 30, 20, 60, 'url(#ma-slai)', `rx="4" ${K}`);
    const capsule = (x, y, p, c, d) => R(x - 80, y - 22, 160, 44, c, `rx="20" ${K}`) + R(x - 46, y - 14, 92, 28, '#132638', 'rx="6"') + R(x - 38, y - 9, 76, 18, `url(#${p}pap)`, 'rx="3"') + L(`M${x - 28} ${y - 2}h56M${x - 28} ${y + 4}h36`, '#6a5370', 2.5)
      + [-62, 52].map((a) => R(x + a, y - 22, 10, 44, `url(#${p}lai)`)).join('') + L(`M${x - 68} ${y - 14}H${x + 68}`, '#fff', 3, 'opacity=".45"')
      + fois(3, (i) => L(`M${x - d * (102 + i * 24)} ${y - 13}l${d * 13} 13l${-d * 13} 13`, c, 7, `opacity="${1 - i * .3}"`));
    const plaque = (x, y, s, c) => R(x - 72, y - 17, 144, 34, '#150b26', `rx="8" stroke="${c}" stroke-width="3"`) + T(x, y + 7, s, 21, c, 'letter-spacing="1"');
    const ligne = `<defs>${lg('ma-sol', ['#5a3040', '#1c0c22'])}</defs>` + defs('ma-s') + R(0, 204, 1600, 60, 'url(#ma-sol)') + R(0, 204, 1600, 5, '#c98a26')
      + fois(23, (i) => L(`M${800 + (i - 11) * 78} 210L${800 + (i - 11) * 112} 260`, '#2a1020', 2.5))
      + [500, 800, 1100].map((x) => R(x - 8, 84, 16, 125, 'url(#ma-slai)', K) + R(x - 30, 204, 60, 14, 'url(#ma-slaih)', `rx="4" ${K}`)).join('')
      + tube(100, OR) + tube(172, ROSE) + [360, 500, 800, 1100, 1240].map((x) => collier(x, 100) + collier(x, 172)).join('')
      + capsule(690, 100, 'ma-s', OR, 1) + capsule(910, 172, 'ma-s', ROSE, -1)
      + plaque(950, 100, 'requête →', OR) + plaque(650, 172, '← réponse', ROSE) + lueur('ma-lb', 800, 228, 520, 50, '#ffcf7a', .25);
    const g = '<style>.d-messages-api .d-art .d-g,.d-messages-api .d-art .d-d{overflow:visible}@media(min-width:701px) and (max-width:1500px){.ma-g{transform:translate(0px,333px) scale(.52)}.ma-d{transform:translate(192px,333px) scale(.52)}}</style>'
      + defs('ma-g') + '<g class="ma-g">' + lueur('ma-lg', 200, 150, 300, 380, '#ffcf7a', .3) + guichet('ma-g', OR) + G(20, -135, requete('ma-g')) + '</g>';
    const d = defs('ma-d') + '<g class="ma-d">' + lueur('ma-ld', 200, 150, 300, 380, '#ff9fd0', .24) + guichet('ma-d', ROSE) + G(20, -135, reponse('ma-d')) + '</g>';
    /* Téléphone : les deux panneaux en réduction, l'aller et le retour entre eux. */
    const mini = (x, teinte, titre, corps) => R(x + 5, 31, 158, 246, '#041018', 'rx="14" opacity=".45"') + R(x, 24, 158, 246, 'url(#ma-tlai)', `rx="14" ${K}`) + R(x + 8, 32, 142, 230, 'url(#ma-tpap)', `rx="6" ${K}`) + R(x + 8, 32, 142, 42, `url(#ma-t${teinte})`, `rx="6" ${K}`) + T(x + 79, 61, titre, 22, '#1e0f33', 'letter-spacing="1"') + corps;
    const fl = (y, c, sens) => F(sens > 0 ? `M174 ${y - 7}h24v-9l20 16-20 16v-9h-24z` : `M216 ${y - 7}h-24v-9l-20 16 20 16v-9h24z`, c, K);
    const tel = defs('ma-t')
      + mini(12, 'or', 'REQUÊTE', tx(28, 98, 'model', 16, '#9a5a10') + traits(30, 110, [96]) + tx(28, 142, 'messages', 16, '#9a5a10') + R(26, 154, 112, 44, '#ffe3ae', `rx="9" ${K}`) + tx(36, 172, 'user', 14, '#7c4608') + traits(38, 186, [84], '#7c5a3a') + R(40, 206, 112, 42, '#e4d6fa', `rx="9" ${K}`) + traits(52, 219, [86, 60], '#6a54a0'))
      + mini(220, 'rose', 'RÉPONSE', tx(236, 98, 'content', 16, '#a3246a') + R(234, 110, 130, 76, '#ffd4e8', `rx="9" ${K}`) + traits(246, 128, [104, 96, 106, 60], '#8a4a6e') + tx(236, 212, 'stop_reason', 14, '#a3246a') + R(246, 222, 106, 28, '#2fbf7f', `rx="14" ${K}`) + tx(299, 241, 'end_turn', 15, '#062a1c', 'text-anchor="middle"'))
      + fl(122, OR, 1) + fl(182, ROSE, -1);
    return ciel(ciel_) + sol(ligne) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['messages-api'] = { ...DECORS['messages-api'], art, fond: 'linear-gradient(#0b4050,#15395a 46%,#33285f 80%,#1a0d30)' };
})();
