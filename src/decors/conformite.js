/* Conformité : le tampon encreur et le registre marqué CONFORME ; le globe à frontière close et cadenas (résidence, chiffrement) ; les cartons et le sablier (rétention). */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#co-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="co-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="co-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.co-d){overflow:visible}.co-po,.co-tb{display:none}@media(max-width:700px){.co-pc,.co-nt{display:none}.co-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="co-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('laiton', ['#fff0b4', '#d29c3a', '#6a430f'], 1, 1)}${lg('tube', ['#6a4110', '#ffeaa8', '#c28a2c', '#5a3608'], 1, 0)}${lg('bois', ['#4a1c10', '#c06a3c', '#7a3320', '#2c0e08'], 1, 0)}${lg('plat', ['#a8603a', '#5c2a1c'])}${lg('pied', ['#6a3020', '#240c08'], 1, 0)}${lg('page', ['#fffaea', '#ecdcb4'], 1, 0)}${lg('pageb', ['#e4d2a8', '#fffaea'], 1, 0)}${lg('cuir', ['#b24a34', '#5a1a18'])}${lg('vitre', ['#7cc0ac', '#1d4038'])}${lg('violet', ['#8c74d8', '#3a2a80'])}<radialGradient id="co-mer" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#9ce2da"/><stop offset=".5" stop-color="#1f7f86"/><stop offset="1" stop-color="#0a2c3c"/></radialGradient>${rg('l', '#ffdf90', .4)}</defs>`;
  /* Le signe du bâtiment : le grand tampon à boule rose, col orange, socle marqué OK. */
  function tampon() {
    const col = 'M164 196L156 300L62 346V436H338V346L244 300L236 196z';
    return C(200, -2, 13, '#ffe95a', K) + F('M236 200l18 10 10 88-20 2z', '#7a3a58', K) + F('M338 346l22 12v88l-22-10z', '#8a3a2c', K)
      + F(col, '#ff9038', K) + L(col, '#ffc468', 7) + [206, 252].map((y) => R(182, y, 36, 38, '#ffefa8', `rx="5" ${K}`)).join('')
      + R(140, 350, 120, 74, '#0b0714', `rx="6" ${K}`) + T(200, 409, 'OK', 62, '#fff24a')
      + F('M56 436h288v16q0 8-10 8H66q-10 0-10-8z', '#123c30', K) + R(64, 452, 272, 10, '#1f8f68', 'rx="4"')
      + C(222, 128, 92, '#6a2a4c', K) + C(200, 114, 94, '#ff719c', K) + C(200, 114, 94, 'none', 'stroke="#ff9cf4" stroke-width="7"') + L('M136 100q10-52 62-62', '#5a1a38', 24) + L('M136 100q10-52 62-62', '#fff0a8', 14);
  }
  /* L'empreinte à l'encre verte. */
  const empreinte = () => `<g opacity=".95">${R(-82, -30, 164, 60, 'none', 'rx="8" stroke="#14805a" stroke-width="6"') + R(-74, -23, 148, 46, 'none', 'rx="4" stroke="#14805a" stroke-width="2"') + T(0, 9, 'CONFORME', 23, '#14805a')}</g>`;
  const lignes = (x, y, l, k) => fois(k, (i) => R(x, y + i * 16, l - (i * 23) % 40, 6, '#7c6a50', 'rx="3" opacity=".6"'));
  /* Le registre ouvert sur son bureau, le tampon juste relevé. */
  function bureau() {
    const livre = F('M-2 446Q100 412 200 446Q300 412 402 446L420 558Q310 536 200 566Q90 536-20 558z', U('cuir'), K) + F('M10 440Q104 410 198 444L198 550Q96 522-6 546z', U('page'), K) + F('M390 440Q296 410 202 444L202 550Q304 522 406 546z', U('pageb'), K)
      + L('M-4 550Q96 528 198 556M404 550Q304 528 202 556', '#b59c6c', 3) + L('M200 444V562', '#8a7048', 5) + F('M226 552l4 74 12-12 12 12 2-76z', '#c9324a', K)
      + lignes(32, 458, 140, 5) + G(300, 494, empreinte(), .95, -7) + lignes(240, 528, 120, 1) + L('M36 444h60', '#14805a', 6);
    return E(200, 676, 210, 16, '#06120e', 'opacity=".6"') + G(0, 30, R(8, 590, 34, 60, U('pied'), K) + R(358, 590, 34, 60, U('pied'), K) + F('M-6 552H406L398 604H2z', U('plat'), K) + L('M-2 556H402', '#f0b070', 4) + R(-2, 604, 404, 22, U('pied'), `rx="4" ${K}`) + R(150, 608, 100, 13, U('laiton'), 'rx="4"') + livre)
      + E(196, 482, 150, 12, '#3a2410', 'opacity=".28"') + tampon();
  }
  function globe() {
    const terre = F('M-82-48q14-22 40-24q14 8 4 20q-14 2-12 16q-2 14-16 16q-14 0-20-8q2-10 4-20zM-44 4q18-6 28 8q4 16-8 28q-2 18-14 30q-12-8-12-26q-12-22 6-40zM30 16q20-8 36 6q14 2 16 14q-12 8-14 24q-12 14-22 2q-2-16-14-22q-10-12-2-24zM34-80q26 2 44 24q8 14-4 16q-14-4-22 4q-12-2-14-12z', '#5fae7a') + F('M-6-52q8-14 24-14q12 6 26 6q10 10 4 22q-10 10-22 4q-8 10-20 6q-16-4-12-24z', '#ffd36b', 'stroke="#d5293f" stroke-width="4" stroke-dasharray="7 4"');
    const arc = 'M198 294A152 152 0 0 1 62 566';
    return E(200, 632, 150, 14, '#06120e', 'opacity=".6"') + F('M110 628q8-26 50-28h80q42 2 50 28z', U('laiton'), K) + R(184, 560, 32, 44, U('tube'), K) + C(200, 430, 134, U('mer'), K) + G(200, 430, terre, 1.22)
      + fois(2, (i) => E(200, 430, 134 * (.4 + i * .34), 134, 'none', 'stroke="#d9fff4" stroke-width="1.5" opacity=".3"')) + L('M68 405q132 22 264 0M80 490q120 24 240 0M96 350q104 16 208 0', '#d9fff4', 1.5, 'opacity=".3"') + E(145, 360, 36, 19, '#fff', 'opacity=".25" transform="rotate(-40 145 360)"')
      + L('M278 300Q370 372 342 490Q316 578 200 586', ENCRE, 17) + L('M278 300Q370 372 342 490Q316 578 200 586', U('laiton'), 11) + C(278, 300, 11, U('laiton'), K) + C(112, 532, 8, U('laiton'))
      + L('M258 512v-24a30 32 0 0 1 60 0v24', ENCRE, 20) + L('M258 512v-24a30 32 0 0 1 60 0v24', '#c4d2dc', 12) + R(240, 506, 96, 82, U('laiton'), `rx="14" ${K}`) + C(288, 538, 12, '#2c1a06') + F('M284 540h8l6 28h-20z', '#2c1a06');
  }
  /* Un carton d'archive et le sablier : la durée de conservation. */
  const carton = (x, c) => E(x + 66, 232, 78, 8, '#06120e', 'opacity=".5"') + R(x, 140, 120, 92, c, K) + F(`M${x + 120} 140l14-12v92l-14 12z`, '#183a30', K) + F(`M${x - 4} 140h128l14-14H${x + 10}z`, '#8cb89a', K) + R(x - 4, 140, 128, 20, '#5a8a70', K) + R(x + 30, 178, 60, 28, '#f1e2bd', `rx="3" ${K}`) + fois(2, (i) => R(x + 38, 184 + i * 10, 44 - i * 12, 4, '#6d5c4a'));
  const sablier = (x, y) => G(x, y, E(0, 2, 52, 7, '#06120e', 'opacity=".5"') + R(-36, -132, 72, 13, U('laiton'), `rx="4" ${K}`) + R(-36, -12, 72, 13, U('laiton'), `rx="4" ${K}`) + R(-33, -119, 6, 107, U('tube')) + R(27, -119, 6, 107, U('tube')) + F('M-23-119h46q0 34-19 53q19 18 19 54h-46q0-36 19-54q-19-19-19-53z', '#cfeee8', 'opacity=".35"') + F('M-15-92h30q-4 13-15 22q-11-9-15-22zM-22-13q3-28 22-33q19 5 22 33z', '#f0bd55') + L('M0-68v30', '#f0bd55', 2) + L('M-16-110q0 22 9 34', '#fff', 3, 'opacity=".7"'));
  function art() {
    const fenetre = (x, y, l) => F(`M${x - 14} 560V${y + l / 2}a${l / 2 + 14} ${l / 2 + 14} 0 0 1 ${l + 28} 0V560z`, U('violet'), 'opacity=".5"') + F(`M${x} 560V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V560z`, U('vitre'), 'opacity=".6"') + L(`M${x + l / 2} ${y}V560M${x} ${y + l / 2}h${l}` + fois(Math.floor((540 - y - l / 2) / 70), (i) => `M${x} ${y + l / 2 + 70 * (i + 1)}h${l}`), '#0a1c18', 5);
    const fond = fenetre(70, 390, 150) + fenetre(1370, 200, 170) + E(1420, 380, 300, 300, U('l'));
    const bande = R(-40, 190, 1680, 80, U('plat')) + R(-40, 190, 1680, 6, '#f0a868') + fois(9, (i) => L(`M${i * 200 - 30} 206h130`, '#2a100c', 3, 'opacity=".5"'));
    /* À gauche, sur sa console : le sablier (rétention), le globe (résidence, chiffrement), le carton d'archive. */
    const cote = E(200, 440, 200, 220, U('l')) + R(2, 642, 396, 18, U('plat'), `rx="5" ${K}`) + R(40, 660, 20, 30, U('pied'), K) + R(340, 660, 20, 30, U('pied'), K)
      + G(0, -4, globe()) + sablier(46, 640) + G(322, 516, carton(0, '#2f6b58'), .54);
    return ciel(DEFS() + CSS + fond)
      + sol(bande) + gauche(K_('g', cote)) + droite(K_('d', E(200, 300, 230, 320, U('l')) + G(11, 24, bureau(), .94)))
      + haut(E(195, 150, 210, 160, U('l')) + G(107, 10, bureau(), .42) + G(-12, 84, globe(), .31) + sablier(340, 274));
  }

  DECORS['conformite'] = { ...DECORS['conformite'], art, fond: 'linear-gradient(#081a17,#103029 42%,#245045 72%,#0a1512)' };
})();
