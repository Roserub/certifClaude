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

  const DEFS = () => `<defs>${lg('laiton', ['#fff0b4', '#d29c3a', '#6a430f'], 1, 1)}${lg('tube', ['#6a4110', '#ffeaa8', '#c28a2c', '#5a3608'], 1, 0)}${lg('bois', ['#4a1c10', '#c06a3c', '#7a3320', '#2c0e08'], 1, 0)}${lg('plat', ['#a8603a', '#5c2a1c'])}${lg('pied', ['#6a3020', '#240c08'], 1, 0)}${lg('page', ['#fffaea', '#ecdcb4'], 1, 0)}${lg('pageb', ['#e4d2a8', '#fffaea'], 1, 0)}${lg('cuir', ['#b24a34', '#5a1a18'])}${lg('vitre', ['#7cc0ac', '#1d4038'])}${lg('violet', ['#8c74d8', '#3a2a80'])}<radialGradient id="co-cire" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".45" stop-color="#c4202e"/><stop offset="1" stop-color="#6a0814"/></radialGradient><radialGradient id="co-mer" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#9ce2da"/><stop offset=".5" stop-color="#1f7f86"/><stop offset="1" stop-color="#0a2c3c"/></radialGradient>${rg('l', '#ffdf90', .4)}</defs>`;
  /* Le tampon de notaire : manche de bois tourné et verni, viroles de laiton, semelle encrée. Origine : milieu de la semelle. */
  function tampon() {
    const manche = 'M-24-84C-16-96-14-108-19-118C-26-130-20-138-14-146C-18-166-42-180-42-206C-42-232-22-246 0-246S42-232 42-206C42-180 18-166 14-146C20-138 26-130 19-118C14-108 16-96 24-84Z';
    return F('M-84-16H84L80 0Q40 5 0 4T-80 0Z', '#14805a', K) + L('M-76-3H76', '#5fd0a0', 2.5, 'opacity=".7"')
      + F('M-90-52H90V-20Q90-14 82-14H-82Q-90-14-90-20Z', U('bois'), K) + F('M-90-52L-76-64H76L90-52Z', U('plat'), K) + L('M-86-51H86', '#f0b070', 2.5)
      + R(-52, -44, 104, 22, U('laiton'), `rx="4" ${K}`) + L('M-36-33H36', '#6a430f', 3, 'stroke-dasharray="14 5 22 5 14"') + C(-44, -33, 2.5, '#6a430f') + C(44, -33, 2.5, '#6a430f')
      + R(-36, -74, 72, 13, U('tube'), `rx="4" ${K}`) + R(-27, -85, 54, 12, U('tube'), `rx="4" ${K}`) + F(manche, U('bois'), K) + R(-18, -152, 36, 10, U('tube'), `rx="4" ${K}`) + L('M-17-123H17M-20-92H20', '#2c0e08', 2.5, 'opacity=".6"')
      + L('M-28-220C-20-236-6-240 6-239', '#ffe2c4', 6, 'opacity=".75"') + L('M-30-206C-30-190-20-180-12-168', '#ffd0a8', 4, 'opacity=".45"') + L('M-9-140L-12-94', '#ffd0a8', 4, 'opacity=".45"') + E(0, -244, 11, 4, U('laiton'), K);
  }
  /* L'empreinte à l'encre verte. */
  const empreinte = () => `<g opacity=".95">${R(-82, -30, 164, 60, 'none', 'rx="8" stroke="#14805a" stroke-width="6"') + R(-74, -23, 148, 46, 'none', 'rx="4" stroke="#14805a" stroke-width="2"') + T(0, 9, 'CONFORME', 23, '#14805a')}</g>`;
  const lignes = (x, y, l, k) => fois(k, (i) => R(x, y + i * 16, l - (i * 23) % 40, 6, '#7c6a50', 'rx="3" opacity=".6"'));
  /* Le registre ouvert sur son bureau, le tampon juste relevé, l'encreur et le sceau de cire. */
  function livre() {
    return F('M2 446Q100 412 200 446Q300 412 398 446L412 558Q310 536 200 566Q90 536-12 558z', U('cuir'), K) + F('M10 440Q104 410 198 444L198 550Q96 522-4 546z', U('page'), K) + F('M390 440Q296 410 202 444L202 550Q304 522 404 546z', U('pageb'), K)
      + L('M-2 550Q96 528 198 556M402 550Q304 528 202 556', '#b59c6c', 3) + L('M200 444V562', '#8a7048', 5)
      + lignes(32, 458, 140, 5) + G(298, 492, empreinte(), 1, -7) + lignes(240, 528, 120, 1) + L('M36 444h60', '#14805a', 6) + F('M190 552l-6 70 12-10 11 11 0-71z', '#c9324a', K);
  }
  const encreur = () => E(4, 30, 74, 10, '#14060a', 'opacity=".5"') + F('M-66-8L-56-30H56L66-8Z', U('tube'), K) + F('M-52-11L-46-26H46L52-11Z', '#0d4a36') + L('M-40-22H30', '#5fd0a0', 3, 'opacity=".6"') + F('M-66-8H66V18Q66 28 56 28H-56Q-66 28-66 18Z', U('laiton'), K) + L('M-58-1H58', '#fff6cc', 2.5, 'opacity=".7"') + R(-18, 6, 36, 12, U('tube'), `rx="3" ${K}`);
  const sceau = () => E(4, 24, 52, 10, '#14060a', 'opacity=".45"') + F('M-6 4L-44 34-30 34-30 46 6 14ZM6 8L26 46 32 34 46 38 22 0Z', '#c9324a', K)
    + F('M-44-2C-48-16-34-24-22-24C-12-34 12-32 20-24C36-26 48-12 42 0C48 14 32 26 18 22C8 32-14 30-22 22C-40 24-50 12-44-2Z', U('cire'), K) + E(0, -2, 27, 20, 'none', 'stroke="#6a0c18" stroke-width="3"') + E(-1, -3, 27, 20, 'none', 'stroke="#ff9a8a" stroke-width="1.5" opacity=".6"') + L('M-13-3l9 8 17-16', '#6a0c18', 6) + L('M-14-5l9 8 17-16', '#ff9a8a', 2.5) + L('M-34-12q8-9 20-11', '#ffd0c4', 4, 'opacity=".7"');
  function bureau() {
    return E(200, 682, 184, 10, '#06120e', 'opacity=".6"')
      + R(26, 628, 30, 54, U('pied'), K) + R(344, 628, 30, 54, U('pied'), K)
      + F('M30 416H370L392 602H8Z', U('plat'), K) + L('M33 420H367', '#f0b070', 3, 'opacity=".7"') + L('M60 438H150M270 590H360M40 570H90', '#3a160c', 2, 'opacity=".4"')
      + R(8, 602, 384, 30, U('pied'), `rx="5" ${K}`) + L('M14 606H386', '#d98a5a', 2.5) + R(160, 611, 80, 12, U('laiton'), `rx="4" ${K}`)
      + G(20, 2, livre(), .9)
      + E(272, 418, 76, 10, '#3a2410', 'opacity=".2"') + G(268, 378, tampon(), .98, -13)
      + G(96, 564, encreur()) + G(312, 560, sceau());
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
      + G(0, -4, globe()) + sablier(62, 640) + G(322, 516, carton(0, '#2f6b58'), .54);
    return ciel(DEFS() + CSS + fond)
      + sol(bande) + gauche(K_('g', cote)) + droite(K_('d', E(200, 360, 190, 320, U('l')) + bureau()))
      + haut(E(195, 150, 210, 160, U('l')) + G(111, 4, bureau(), .42) + G(-12, 84, globe(), .31) + G(345, 276, sablier(0, 0), .74));
  }

  DECORS['conformite'] = { ...DECORS['conformite'], art, fond: 'linear-gradient(#081a17,#103029 42%,#245045 72%,#0a1512)' };
})();
