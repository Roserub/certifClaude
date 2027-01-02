/* La poste de l'API : à gauche la requête, à droite la réponse, entre les deux un tube aller et un tube retour. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const K = `stroke="${ENCRE}" stroke-width="3"`;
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
  /* Le socle du panneau de requête. */
  const console_ = (p) => `<ellipse cx="200" cy="690" rx="200" ry="10" fill="#06030f" opacity=".5"/>` + R(16, 668, 368, 22, `url(#${p}laih)`, `rx="6" ${K}`);
  /* La station de tubes pneumatiques : le tube de laiton descend, la capsule s'ouvre et déroule la feuille RÉPONSE, sur un comptoir de poste en bois. */
  function station(p) {
    const u = (n) => `url(#${p}${n})`, K2 = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
    const ell = (cx, cy, rx, ry, f, plus = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${plus}/>`;
    const vis = (x, y, r = 4) => rond(x, y, r, u('lai'), `stroke="${ENCRE}" stroke-width="2"`) + L(`M${x - r * .5} ${y + r * .5}l${r} ${-r}`, '#5a3410', 1.4);
    const tuyau = (d, e) => L(d, ENCRE, e + 6) + L(d, '#8a5a1c', e) + L(d, '#d9a03e', e * .68) + L(d, '#ffe6a6', e * .22, 'transform="translate(-4 -4)"');
    const bride = (x, y, l = 62) => R(x - l / 2, y, l, 14, u('lai'), `rx="4" ${K2}`) + [x - l / 2 + 9, x + l / 2 - 9].map((a) => rond(a, y + 7, 3, '#5a3410')).join('');
    /* Les deux tubes : à gauche l'aller, avec son manomètre ; à droite le retour, où l'on voit passer la capsule derrière la vitre. */
    const applique = (x, y) => R(x - 7, y - 27, 14, 54, u('lai'), `rx="4" ${K2}`) + rond(x, y - 18, 3, '#5a3410') + rond(x, y + 18, 3, '#5a3410');
    const tubes = tuyau('M18 30H26Q56 30 56 60V150', 28) + tuyau('M382 32H374Q342 32 342 66V150', 36) + applique(16, 30) + applique(384, 32) + bride(56, 134, 50) + bride(342, 134) + bride(342, 74)
      + R(324, 88, 36, 44, '#9fe6f0', `rx="6" ${K2} opacity=".92"`) + R(330, 93, 24, 34, u('lai'), `rx="11" ${K2}`) + R(330, 101, 24, 5, '#c0392b') + R(330, 114, 24, 5, '#c0392b') + L('M328 93V126', '#fff', 3, 'opacity=".7"');
    const manometre = (x, y) => rond(x, y, 32, u('lai'), K2) + rond(x, y, 24, '#fdf1d6', `stroke="${ENCRE}" stroke-width="2"`) + fois(9, (i) => { const t = Math.PI * (.85 + i * .1625); return L(`M${x + Math.cos(t) * 17} ${y + Math.sin(t) * 17}L${x + Math.cos(t) * 21} ${y + Math.sin(t) * 21}`, '#4a2a30', 1.6); }) + L(`M${x} ${y}l11-13`, '#d2353f', 3) + rond(x, y, 3.5, ENCRE) + L(`M${x - 16} ${y - 12}q7-9 18-9`, '#fff', 3);
    /* La capsule ouverte : cylindre de laiton couché, d'où sort la feuille. */
    const capsule = R(32, 150, 336, 46, u('laih'), `rx="23" ${K2}`) + [54, 328].map((x) => R(x, 146, 18, 54, '#a23a3a', `rx="5" ${K2}`)).join('') + R(84, 172, 232, 10, '#1a0b1e', 'rx="5"') + L('M80 159H318', '#fff6d0', 5, 'opacity=".8"') + ell(368, 173, 8, 20, '#8a5a1c', K2);
    /* La feuille, déroulée. */
    const bloc = (y, h, fond, titre, c, t, ls) => R(76, y, 248, h, fond, `rx="10" stroke="${ENCRE}" stroke-width="2.5"`) + tx(88, y + 22, titre, 17, c) + traits(92, y + 38, ls, t);
    const feuille = F('M68 178H332L338 590Q270 578 200 590T62 590z', '#041018', 'opacity=".4" transform="translate(10 8)"') + F('M68 176H332L338 590Q270 578 200 590T62 590z', u('pap'), K2)
      + R(68, 178, 264, 14, '#7a5a30', 'opacity=".22"') + F('M68 194H332L333 250H67z', u('rose'), `stroke="${ENCRE}" stroke-width="2.5"`)
      + T(200, 228, 'RÉPONSE', 30, '#1e0f33', 'letter-spacing="3"') + tx(200, 245, '200 OK', 15, '#1e0f33', 'text-anchor="middle"')
      + tx(76, 271, 'content', 18, '#a3246a') + bloc(279, 68, '#e4d6fa', 'thinking', '#43277a', '#8a74c0', [214, 180]) + bloc(354, 68, '#ffd4e8', 'text', '#8c1e59', '#8a4a6e', [220, 150])
      + tx(76, 450, 'stop_reason', 17, '#a3246a') + R(206, 432, 118, 27, '#2fbf7f', `rx="13" stroke="${ENCRE}" stroke-width="2.5"`) + tx(265, 451, 'end_turn', 17, '#062a1c', 'text-anchor="middle"')
      + L('M78 474h244', '#c9b38c', 2.5, 'stroke-dasharray="7 6"') + tx(76, 500, 'usage', 18, '#a3246a') + tx(76, 526, 'input_tokens', 16) + tx(324, 526, '25', 16, '#2a1a44', 'text-anchor="end"') + tx(76, 550, 'output_tokens', 16) + tx(324, 550, '180', 16, '#2a1a44', 'text-anchor="end"')
      + L('M74 252L70 572', '#fff', 3, 'opacity=".7"');
    /* Le comptoir : plateau, panneaux moulurés, sonnette et tampon. */
    const comptoir = R(20, 598, 360, 84, u('bois'), K2) + [32, 148, 264].map((x) => R(x, 612, 104, 58, '#2c101a', `rx="5" stroke="#b9802a" stroke-width="2.5"`) + R(x + 10, 621, 84, 40, u('bois'), `rx="3" stroke="${ENCRE}" stroke-width="2"`) + rond(x + 52, 641, 7, u('lai'), `stroke="${ENCRE}" stroke-width="2"`)).join('')
      + R(8, 582, 384, 20, u('bois'), `rx="5" ${K2}`) + L('M16 586H384', '#e0a06a', 3) + R(8, 602, 384, 5, '#b9802a') + R(12, 678, 376, 12, u('laih'), `rx="3" ${K2}`)
      + F('M22 580Q22 552 46 552Q70 552 70 580z', u('lai'), K2) + R(42, 542, 8, 11, u('lai'), `rx="3" ${K2}`) + L('M30 572q2-12 14-15', '#fff6d0', 3) + ell(46, 581, 30, 5, '#3c1a24', K2)
      + R(348, 562, 32, 20, '#8c2f3e', `rx="4" ${K2}`) + R(358, 536, 12, 28, u('bois'), `rx="3" ${K2}`) + rond(364, 532, 11, u('bois'), K2);
    return ell(200, 690, 192, 9, '#06030f', 'opacity=".55"') + tubes + manometre(56, 92) + comptoir + feuille + capsule;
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
      + defs('ma-g') + '<g class="ma-g">' + lueur('ma-lg', 200, 440, 192, 240, '#ffcf7a', .3) + console_('ma-g') + G(34, 148, requete('ma-g'), .9) + '</g>';
        const d = defs('ma-d') + '<g class="ma-d">' + lueur('ma-ld', 200, 300, 192, 300, '#ffcf7a', .24) + station('ma-d') + '</g>';
    /* Téléphone : la requête à gauche, la station et sa réponse à droite, le tube entre les deux. */
    const tel = defs('ma-t') + lueur('ma-lt', 195, 140, 200, 170, '#ffcf7a', .28) + G(14, 36, requete('ma-t'), .43) + G(214, 12, station('ma-t'), .41) + R(6, 295, 378, 5, '#c98a26', 'rx="2"');
    return ciel(ciel_) + sol(ligne) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['messages-api'] = { ...DECORS['messages-api'], art, fond: 'linear-gradient(#0b4050,#15395a 46%,#33285f 80%,#1a0d30)' };
})();
