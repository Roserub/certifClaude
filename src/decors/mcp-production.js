/* MCP en production : depuis la rive, le grand pont suspendu de nuit, une seule chaussée et son péage (l'allowlist) ; à gauche l'écran qui surveille : les appels tombent à zéro sans une seule erreur. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, fois, etoiles, T, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="mp-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mp-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('o', ['#ffae76', '#dc563c', '#7a1f36'], 1, 0)}${lg('od', ['#a8383a', '#4a1230'], 1, 0)}${lg('ac', ['#5a1a30', '#b8434a', '#ffae7a', '#c44a44', '#6a1e34'], 1, 0)}${lg('tab', ['#8a86ac', '#474470', '#22203e'])}${lg('cab', ['#f2ecff', '#a9a2cc', '#5a5482'], 1, 0)}${lg('vitre', ['#fff3c8', '#ffb866'])}${lg('quai', ['#6a5e86', '#2a2446', '#141130'])}${lg('refl', ['#ffb27a', '#ffb27a00'])}${halo('mp-p', '#ffa070', 0.35)}${lg('m', ['#6a78b8', '#2c356c', '#151a40'], 1, 0)}${lg('e', ['#3a2d63', '#151540', '#080a1e'])}${lg('ec', ['#12445c', '#06121f'])}${lg('beton', ['#b7b4d2', '#5c5a86', '#2c2a4e'], 1, 0)}${lg('aire', ['#6ff7ec', '#6ff7ec00'])}${halo('mp-lune', '#ffd9b0', 0.45)}${halo('mp-v', '#54f0a4', 0.75)}${halo('mp-r', '#ff5c72', 0.75)}${halo('mp-c', '#4be3df', 0.28)}${halo('mp-l', '#ffcf86', 0.75)}</defs>`;
    /* L'écran : la courbe des appels d'un outil tombe à zéro ; le voyant d'erreurs reste vert. Centre en (0,0), 300 x 204. */
  const ecran = () => `<ellipse rx="230" ry="170" fill="url(#mp-c)"/>` + R(-142, -92, 300, 204, '#07061c', 'rx="16" opacity=".5"') + F('M150-102l10 8v196l-10 8z', '#0d1130') + R(-150, -102, 300, 204, U('m'), `rx="14" ${K}`)
    + R(-136, -88, 272, 176, U('ec'), `rx="7" ${K}`) + fois(4, (i) => L(`M-128 ${-34 + i * 30}H128`, '#7fd0e0', 1, 'opacity=".18"'))
    + F('M-124 2l24-16 22 10 24-34 24 18 22-22 22 12 20 86v0H-124z', U('aire'), 'opacity=".35"') + L('M-124 2l24-16 22 10 24-34 24 18 22-22 22 12 20 86', '#6ff7ec', 5) + L('M10 56H124', '#ff6478', 6) + rond(10, 56, 6, '#ff9aa6') + rond(124, 56, 6, '#ff9aa6')
    + T(70, 32, '0', 52, '#ff8b98') + rond(-116, -68, 7, '#54f0a4') + rond(-116, -68, 20, 'url(#mp-v)') + T(-76, -61, '200', 19, '#a9f4cd') + L('M-40-68H60', '#5f93a8', 5) + rond(116, -68, 8, '#ffc04d', K)
    + L('M-136-96H136', '#dbe2ff', 2, 'opacity=".55"') + fois(4, (i) => rond(i % 2 ? 142 : -142, i < 2 ? -94 : 94, 3, '#c9d0f0'));
  /* Le pont vu de la rive : il file vers la gauche (l'horizon, derrière la vidéo) depuis le péage, au premier plan à droite.
     Origine : celle de la colonne ; tient dans x 8..392, y 20..690. */
  const dessus = (x) => 548 - (x - 8) * 0.125, epais = (x) => 12 + (x - 8) * 0.062;
  const P = (a, b, t) => [0, 1].map((i) => a[i] + (b[i] - a[i]) * t);
  /* Un câble porteur et ses suspentes jusqu'au tablier. */
  function cable(p0, c, p1, e, n, op) {
    const q = (t) => [0, 1].map((i) => (1 - t) ** 2 * p0[i] + 2 * (1 - t) * t * c[i] + t * t * p1[i]), d = `M${p0}Q${c} ${p1}`;
    let s = '';
    for (let k = 1; k < n; k++) { const [x, y] = q(k / n), bas = dessus(x); if (bas - y > 6) s += L(`M${x.toFixed(1)} ${y.toFixed(1)}V${bas.toFixed(1)}`, '#e9d6f0', 1.1, `opacity="${op}"`); }
    return s + L(d, ENCRE, e + 3.5) + L(d, '#c9566a', e) + L(d, '#ffd2a8', e * 0.3, 'opacity=".9"');
  }
  /* Une jambe de pylône en acier, effilée, avec son arête éclairée et ses joints rivetés. */
  function jambe(xb, xt, yt, yb, lb, lt) {
    let s = F(`M${xt - lt / 2} ${yt}H${xt + lt / 2}L${xb + lb / 2} ${yb}H${xb - lb / 2}Z`, U('ac'), `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`);
    for (let k = 1; k < 9; k++) { const t = k / 9, y = yt + (yb - yt) * t, x = xt + (xb - xt) * t, l = lt + (lb - lt) * t; s += L(`M${x - l / 2 + 2} ${y}h${l - 4}`, '#48122a', 1.6) + L(`M${x - l / 2 + 2} ${y + 2}h${l - 4}`, '#ffc69a', 1, 'opacity=".5"') + [-0.28, 0.28].map((a) => rond(x + a * l, y - 5, 1.4, '#ffd9b8', 'opacity=".7"')).join(''); }
    return s + L(`M${xt + lt * 0.04} ${yt + 6}L${xb + lb * 0.04} ${yb - 4}`, '#ffd6ae', 2, 'opacity=".75"') + R(xt - lt / 2 - 3, yt - 9, lt + 6, 11, U('ac'), `rx="3" ${K}`);
  }
  /* L'entretoise entre les deux jambes, et sa croix de contreventement. */
  const traverse = (a, b, h) => F(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}v${h}L${a[0]} ${a[1] + h * 0.8}Z`, U('od'), K) + L(`M${a[0]} ${a[1] + 1}L${b[0]} ${b[1] + 1}`, '#ffb892', 2);
  const croix = (a, b, c, d) => [`M${a}L${d}`, `M${b}L${c}`].map((p) => L(p, ENCRE, 8) + L(p, '#a63a48', 4.5)).join('') + rond(...P(a, d, 0.5), 7, U('ac'), K);
  function pont(peage = true) {
    const reflet = (x, y, l, h, o) => R(x - l / 2, y, l, h, U('refl'), `opacity="${o}"`);
    /* Le fût de la pile et les reflets. */
    const eau = reflet(176, 650, 26, 40, 0.45) + reflet(262, 668, 36, 22, 0.5) + [30, 74, 122, 330].map((x, i) => reflet(x, 640 + i % 2 * 8, 6, 44, 0.75)).join('')
      + fois(16, (i) => L(`M${14 + (i * 97) % 330} ${652 + (i * 13) % 36}h${14 + (i * 7) % 22}`, i % 2 ? '#ffb27a' : '#a9b6ff', 2, 'opacity=".55"'));
    const pile = `<ellipse cx="222" cy="674" rx="104" ry="10" fill="#050418" opacity=".6"/>` + F('M146 632L290 642 298 676Q222 688 140 668Z', U('beton'), `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`) + F('M146 632L176 622 262 627 290 642Z', '#cbc7e2', K) + L('M144 662Q220 678 296 670', '#1a1838', 5, 'opacity=".6"');
    const loin = cable([178, 100], [128, 440], [8, dessus(8) - 5], 4, 13, 0.4) + cable([178, 100], [250, 370], [392, 440], 4, 11, 0.4);
    const struct = jambe(184, 178, 100, 634, 26, 15) + traverse([178, 124], [262, 64], 22) + croix([180, 148], [260, 92], [182, 290], [262, 258]) + traverse([181, 292], [263, 260], 20) + croix([182, 314], [263, 284], [183, 440], [264, 420]);
    /* Le tablier : garde-corps, chaussée, poutre en treillis, le tout en fuite vers la gauche. */
    const y0 = dessus(8), y1 = dessus(392), e0 = epais(8), e1 = epais(392);
    let treillis = '', garde = '', lampes = '';
    for (let x = 8, i = 0; x < 386; i++) { const pas = 10 + (x - 8) * 0.06, n = Math.min(392, x + pas); treillis += L(`M${x} ${dessus(x) + (i % 2 ? 5 : epais(x))}L${n} ${dessus(n) + (i % 2 ? epais(n) : 5)}`, '#b9b4dc', 1.6) + L(`M${n} ${dessus(n) + 4}v${epais(n) - 4}`, '#8f8ab8', 1.6); garde += L(`M${x} ${dessus(x)}v${-5 - (x - 8) * 0.022}`, '#d9d4f4', 1.4); x = n; }
    for (const x of [22, 58, 100, 148, 206, 282]) { const k = 0.4 + x / 420, y = dessus(x) - 34 * k; lampes += L(`M${x} ${dessus(x)}V${y}`, '#8f8ab8', 2.5) + rond(x, y, 22 * k, 'url(#mp-l)') + rond(x, y, 3.6 * k, '#fff2cc') + L(`M${x} ${dessus(x) + epais(x) + 6}v${14 * k}`, '#ffcf86', 2, 'opacity=".45"'); }
    const tablier = F(`M8 ${y0}L392 ${y1}v${e1}L8 ${y0 + e0}Z`, U('tab'), `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`) + treillis
      + L(`M8 ${y0 + e0}L392 ${y1 + e1}`, '#6a1e34', 4) + L(`M8 ${y0 + 2}L392 ${y1 + 2}`, '#ffd9a8', 3.5) + garde + L(`M8 ${y0 - 5}L392 ${y1 - 13.4}`, '#e6e0ff', 2.2);
    const pres = jambe(264, 262, 44, 646, 38, 22) + R(239, dessus(264) + epais(264) - 2, 50, 12, U('od'), `rx="3" ${K}`) + rond(178, 86, 16, 'url(#mp-r)') + rond(178, 86, 4, '#ffb0b8') + rond(262, 28, 24, 'url(#mp-r)') + rond(262, 28, 5.5, '#ffb0b8', K);
    const porteurs = cable([262, 44], [196, 470], [8, dessus(8) - 7], 6.5, 17, 0.75) + cable([262, 44], [318, 300], [392, 356], 6.5, 9, 0.75);
    /* La cabine de péage et sa barrière, seul passage sur la chaussée. */
    const b = dessus(346), cabine = !peage ? '' : rond(340, b - 40, 52, 'url(#mp-l)', 'opacity=".55"')
      + F(`M316 ${b + 4}V${b - 60}H376V${b - 4}Z`, U('cab'), `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`)
      + F(`M322 ${b - 52}H354V${b - 27}H322Z`, U('vitre'), K) + L(`M338 ${b - 52}v25`, ENCRE, 2) + L(`M325 ${b - 31}l12-18`, '#fff', 2, 'opacity=".75"') + R(360, b - 51, 11, 45, '#3a3462', `rx="2" ${K}`) + rond(363, b - 28, 1.6, '#ffd98a')
      + L(`M318 ${b - 20}L356 ${b - 25}`, '#b8434a', 4)
      + F(`M307 ${b - 59}Q346 ${b - 88} 386 ${b - 68}V${b - 60}L307 ${b - 53}Z`, U('od'), K) + L(`M312 ${b - 61}Q346 ${b - 81} 380 ${b - 68}`, '#ffb892', 2)
      + R(298, b - 28, 11, 34, U('beton'), `rx="2" ${K}`) + `<g transform="translate(303 ${b - 22}) rotate(7)">${R(-86, -4, 88, 8, '#fff0da', `rx="4" ${K}`) + fois(4, (i) => F(`M${-78 + i * 21} -3h9l-5 6h-9z`, '#dc3a50'))}</g>` + rond(303, b - 22, 4, '#e8e6fa', K) + rond(303, b - 35, 12, 'url(#mp-v)') + rond(303, b - 35, 3.6, '#54f0a4', K);
    /* La culée de pierre sur la rive, qui porte le péage. */
    const yq = dessus(392) + epais(392), culee = !peage ? '' : `<ellipse cx="358" cy="676" rx="38" ry="8" fill="#050418" opacity=".6"/>` + F(`M334 ${yq - 5}L392 ${yq - 1}V676H326Z`, U('quai'), `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`)
      + fois(7, (i) => { const y = yq + 18 + i * 20; return L(`M${333 - i * 0.9} ${y}H390`, '#14112c', 1.6) + L(`M${347 + (i % 2) * 20} ${y}v19`, '#14112c', 1.6); }) + L(`M335 ${yq}L327 674`, '#ffb892', 2, 'opacity=".7"') + R(328, yq - 7, 64, 10, U('beton'), `rx="2" ${K}`);
    return rond(225, 420, 165, 'url(#mp-p)') + eau + loin + pile + struct + culee + tablier + lampes + pres + porteurs + cabine;
  }
  function art() {
    const h = des(31);
    const css = '<style>@media(max-width:700px){.mp-v{display:none}}</style>';
    let ville = '';
    for (let x = -10; x < 1600;) { const l = 30 + h() * 50, t = 16 + h() * 62, bord = Math.abs(x - 800) > 260; ville += R(x, 506 - t, l, t + 140, '#3a2456', 'opacity=".65"'); if (bord && h() > 0.5) ville += R(x + 8, 516 - t, 4, 5, '#ffd9a0', 'opacity=".8"') + R(x + l - 14, 530 - t, 4, 5, '#ffd9a0', 'opacity=".6"'); x += l + 3; }
    const ciel_ = css + defs + etoiles(h, 70, 230, '#ffe9d6') + `<g class="mp-v"><circle cx="1420" cy="170" r="150" fill="url(#mp-lune)"/>${rond(1420, 170, 44, '#ffe7c4') + rond(1434, 158, 9, '#eac6a4', 'opacity=".7"') + rond(1406, 184, 6, '#eac6a4', 'opacity=".7"')}</g>`
      + ville + F('M0 520q200-26 420 0t430-4 420 4 330-6v130H0z', '#7c3f6a', 'opacity=".4"');
    /* Sous la vidéo : le fleuve seul. */
    const e = des(7);
    const fleuve = R(-20, 182, 1640, 90, U('e')) + fois(46, () => { const y = 196 + e() * 60; return L(`M${(e() * 1580).toFixed(0)} ${y.toFixed(0)}h${(14 + e() * 56).toFixed(0)}`, e() > 0.5 ? '#ff9a6c' : '#8f9cf0', 2, 'opacity=".45"'); }) + R(-20, 182, 1640, 3, '#d9dcf8', 'opacity=".6"');
    /* À gauche, au-dessus des personnages : l'écran de surveillance, sur sa console. */
    const g = L('M110 150V112M362 150V112', '#6d7ab8', 3) + G(236, 238, ecran(), 0.94);
    const d = pont();
    const tel = G(100, -2, pont(), 0.43);
    return ciel(ciel_) + sol(defs + fleuve) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['mcp-production'] = { art, gens: [['gardien', 'Le gardien']], fond: 'linear-gradient(#0f1138,#2d1f58 36%,#74325c 62%,#d07a58 80%,#1a1c48)' };
})();
