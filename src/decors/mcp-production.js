/* MCP en production : un seul pont à haubans de nuit. Le serveur partagé au pied d'un pylône, trois barrières (allowlists) sur l'unique chaussée,
   et sur l'autre pylône l'écran qui surveille : les appels tombent à zéro sans une seule erreur. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, fois, etoiles, T, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="mp-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#mp-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('o', ['#ffae76', '#dc563c', '#7a1f36'], 1, 0)}${lg('od', ['#a8383a', '#4a1230'], 1, 0)}${lg('m', ['#6a78b8', '#2c356c', '#151a40'], 1, 0)}${lg('e', ['#3a2d63', '#151540', '#080a1e'])}${lg('ec', ['#12445c', '#06121f'])}${lg('beton', ['#b7b4d2', '#5c5a86', '#2c2a4e'], 1, 0)}${lg('aire', ['#6ff7ec', '#6ff7ec00'])}${halo('mp-lune', '#ffd9b0', 0.45)}${halo('mp-v', '#54f0a4', 0.75)}${halo('mp-r', '#ff5c72', 0.75)}${halo('mp-c', '#4be3df', 0.28)}${halo('mp-l', '#ffcf86', 0.75)}</defs>`;
  const DECK = 608;
  /* Un pylône en A : deux jambes fuselées, face éclairée à gauche, traverses, pile en béton dans l'eau. */
  const pylone = (cx, top, e) => {
    const jambe = (s) => F(`M${cx + s * e * 0.34 - 10} ${top}H${cx + s * e * 0.34 + 10}L${cx + s * e + 15} ${DECK + 20}H${cx + s * e - 15}Z`, U('o'), K)
      + F(`M${cx + s * e * 0.34 + 3} ${top}h7L${cx + s * e + 15} ${DECK + 20}h-10z`, '#3c0c28', 'opacity=".45"') + L(`M${cx + s * e * 0.34 - 6} ${top + 6}L${cx + s * e - 9} ${DECK}`, '#ffd2a0', 2, 'opacity=".7"');
    const tr = (y) => { const k = e * (0.34 + 0.66 * (y - top) / (DECK - top)); return R(cx - k, y, 2 * k, 13, U('od'), K) + R(cx - k, y, 2 * k, 3, '#ff9a6c', 'opacity=".7"'); };
    return tr(top + 30) + tr(DECK - 92) + jambe(-1) + jambe(1) + [-1, 1].map((s) => rond(cx + s * e * 0.34, top - 22, 24, 'url(#mp-l)') + R(cx + s * e * 0.34 - 13, top - 9, 26, 12, U('beton'), `rx="3" ${K}`) + rond(cx + s * e * 0.34, top - 14, 5, '#fff0c8')).join('')
      + R(cx - e - 30, DECK + 20, 2 * e + 60, 16, U('beton'), `rx="4" ${K}`) + R(cx - e - 20, DECK + 36, 2 * e + 40, 60, U('od'), 'opacity=".55"');
  };
  /* L'éventail des haubans : chacun part du pylône et finit sur une ancre du tablier. */
  const haubans = (cx, top, ancres) => ancres.map((x, i) => { const d = `M${cx + (x < cx ? -1 : 1) * 6} ${top + 14 + i % 4 * 24}L${x} ${DECK}`; return L(d, '#2a0c30', 5) + L(d, '#ffb184', 2.2) + R(x - 7, DECK - 7, 14, 10, U('beton'), `rx="2" ${K}`); }).join('');
  /* L'écran : la courbe des appels d'un outil tombe à zéro ; le voyant d'erreurs reste vert. Centre en (0,0), 300 x 204. */
  const ecran = () => `<ellipse rx="230" ry="170" fill="url(#mp-c)"/>` + R(-142, -92, 300, 204, '#07061c', 'rx="16" opacity=".5"') + F('M150-102l10 8v196l-10 8z', '#0d1130') + R(-150, -102, 300, 204, U('m'), `rx="14" ${K}`)
    + R(-136, -88, 272, 176, U('ec'), `rx="7" ${K}`) + fois(4, (i) => L(`M-128 ${-34 + i * 30}H128`, '#7fd0e0', 1, 'opacity=".18"'))
    + F('M-124 2l24-16 22 10 24-34 24 18 22-22 22 12 20 86v0H-124z', U('aire'), 'opacity=".35"') + L('M-124 2l24-16 22 10 24-34 24 18 22-22 22 12 20 86', '#6ff7ec', 5) + L('M10 56H124', '#ff6478', 6) + rond(10, 56, 6, '#ff9aa6') + rond(124, 56, 6, '#ff9aa6')
    + T(70, 32, '0', 52, '#ff8b98') + rond(-116, -68, 7, '#54f0a4') + rond(-116, -68, 20, 'url(#mp-v)') + T(-76, -61, '200', 19, '#a9f4cd') + L('M-40-68H60', '#5f93a8', 5) + rond(116, -68, 8, '#ffc04d', K)
    + L('M-136-96H136', '#dbe2ff', 2, 'opacity=".55"') + fois(4, (i) => rond(i % 2 ? 142 : -142, i < 2 ? -94 : 94, 3, '#c9d0f0'));
  /* Le serveur MCP : une armoire en volume, 100 x 190, posée en (0,0) par son pied. */
  const rack = () => `<ellipse cx="6" cy="2" rx="80" ry="9" fill="#05061a" opacity=".6"/>` + F('M-52-188l16-14h104l-16 14z', '#8f9bd4', K) + F('M52-188l16-14v188l-16 14z', '#141a44', K) + R(-52, -188, 104, 188, U('m'), `rx="3" ${K}`)
    + R(-42, -178, 84, 34, '#070a1e', 'rx="5" stroke="#4be3df" stroke-width="2"') + T(0, -153, 'MCP', 23, '#b4faf5', 'letter-spacing="3"')
    + fois(5, (i) => { const y = -136 + i * 26; return R(-43, y, 86, 21, '#11163a', `rx="3" ${K}`) + L(`M-40 ${y + 2}H40`, '#6d7ab8', 1.5) + rond(-32, y + 11, 3.5, i === 3 ? '#ffc04d' : '#54f0a4') + rond(-21, y + 11, 3.5, '#54f0a4') + fois(6, (k) => R(-8 + k * 8, y + 6, 4, 11, '#05071a')); })
    + L('M-48-184V-6', '#c3cdfa', 2, 'opacity=".5"') + `<ellipse cx="-20" cy="-75" rx="66" ry="100" fill="url(#mp-c)"/>`;
  /* Une barrière d'allowlist : potelet, lisse rayée, voyant. */
  const barriere = (x, y, ouverte) => G(x, y, `<ellipse cx="44" cy="4" rx="92" ry="7" fill="#05061a" opacity=".5"/>` + R(-13, -66, 26, 68, U('beton'), `rx="4" ${K}`) + rond(0, -78, 28, `url(#mp-${ouverte ? 'v' : 'r'})`) + rond(0, -78, 8, ouverte ? '#54f0a4' : '#ff5c72', K)
    + `<g transform="translate(0 -50)${ouverte ? ' rotate(-42)' : ''}">${R(-16, -7, 136, 13, '#fff0da', `rx="5" ${K}`) + fois(4, (i) => F(`M${18 + i * 27} -6h13l-8 11h-13z`, '#dc3a50')) + R(-26, -10, 20, 19, U('od'), `rx="3" ${K}`)}</g>` + rond(0, -50, 5, '#e8e6fa', K));
  /* La chaussée et le fleuve, communs à tous les écrans. */
  function tablier(h) {
    return R(-20, 182, 1640, 90, U('e')) + fois(46, () => { const y = 214 + h() * 42; return L(`M${(h() * 1580).toFixed(0)} ${y.toFixed(0)}h${(14 + h() * 56).toFixed(0)}`, h() > 0.5 ? '#ff9a6c' : '#8f9cf0', 2, 'opacity=".45"'); })
      + R(-20, 182, 1640, 5, '#d9dcf8') + R(-20, 187, 1640, 18, U('od')) + R(-20, 205, 1640, 5, '#230a26') + fois(34, (i) => R(14 + i * 48, 189, 5, 16, '#ff9a6c', 'opacity=".45"'))
      + L('M-20 166H1620', '#c9a2b8', 2.5) + fois(45, (i) => L(`M${6 + i * 36} 166v16`, '#c9a2b8', 2));
  }
  function art() {
    const h = des(31);
    const css = '<style>@media(min-width:701px) and (max-width:1499px){.mp-d{transform:scale(.62);transform-origin:400px 608px}.mp-g{transform:scale(.72);transform-origin:0 608px}.mp-b{transform:translate(0,0)}.mp-t{display:none}}@media(max-width:700px){.mp-t,.mp-b,.mp-v{display:none}}</style>';
    let ville = '';
    for (let x = -10; x < 1600;) { const l = 30 + h() * 50, t = 16 + h() * 62, bord = Math.abs(x - 800) > 260; ville += R(x, 506 - t, l, t + 140, '#3a2456', `opacity="${bord ? 0.65 : 0.3}"`); if (bord && h() > 0.5) ville += R(x + 8, 516 - t, 4, 5, '#ffd9a0', 'opacity=".8"') + R(x + l - 14, 530 - t, 4, 5, '#ffd9a0', 'opacity=".6"'); x += l + 3; }
    const ciel_ = css + defs + etoiles(h, 70, 230, '#ffe9d6') + `<g class="mp-v"><circle cx="1420" cy="170" r="150" fill="url(#mp-lune)"/>${rond(1420, 170, 44, '#ffe7c4') + rond(1434, 158, 9, '#eac6a4', 'opacity=".7"') + rond(1406, 184, 6, '#eac6a4', 'opacity=".7"')}</g>`
      + ville + F('M0 520q200-26 420 0t430-4 420 4 330-6v130H0z', '#7c3f6a', 'opacity=".4"');
    const deck = tablier(des(7)) + `<g class="mp-b">${barriere(500, 182, true) + barriere(930, 182, true) + barriere(1160, 182, false)}</g>`;
    const g = `<g class="mp-g">${haubans(178, 70, [134, 262, 300, 340, 380]) + pylone(178, 70, 62) + G(64, DECK - 4, rack()) + L('M108 598q40 14 90 8', '#0d0f30', 8) + L('M108 598q40 14 90 8', '#4be3df', 2.5) + R(194, 598, 18, 16, U('beton'), `rx="3" ${K}`)}</g>`;
    const d = `<g class="mp-d">${haubans(240, 24, [14, 58, 102, 146, 338, 362, 386]) + pylone(240, 24, 92) + G(232, 196, ecran())}</g>`;
    const tel = haubans(195, 30, []) + [14, 40, 66, 92, 298, 324, 350, 376].map((x, i) => { const dd = `M${195 + (x < 195 ? -22 : 22)} ${34 + (i % 4) * 16}L${x} 268`; return L(dd, '#2a0c30', 4) + L(dd, '#ffb184', 2); }).join('')
      + G(195, 36, [-1, 1].map((s) => F(`M${s * 22 - 8} 0h16L${s * 108 + 11} 238h-22z`, U('o'), K) + rond(s * 22, -10, 14, 'url(#mp-l)') + rond(s * 22, -7, 4, '#fff0c8')).join('') + R(-46, 22, 92, 11, U('od'), K))
      + G(195, 166, ecran(), 0.62) + R(0, 266, 390, 5, '#d9dcf8') + R(0, 271, 390, 13, U('od')) + R(64, 276, 262, 9, U('beton'), `rx="3" ${K}`);
    return ciel(ciel_) + sol(deck) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['mcp-production'] = { ...DECORS['mcp-production'], art, fond: 'linear-gradient(#0f1138,#2d1f58 36%,#74325c 62%,#d07a58 80%,#1a1c48)' };
})();
