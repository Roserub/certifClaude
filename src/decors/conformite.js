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
  const CSS = '<style>svg:has(>.co-d){overflow:visible}.co-po,.co-tb{display:none}@media(min-width:1500px) and (max-width:1800px){.co-d{transform:scale(.72);transform-origin:400px 660px}.co-g{transform:scale(.72);transform-origin:0px 660px}}@media(min-width:701px) and (max-width:1499px){.co-d,.co-pc{display:none}.co-po{display:inline}.co-g{transform:translate(0px,-22px) scale(.54);transform-origin:0px 700px}}@media(max-width:700px){.co-pc,.co-nt{display:none}.co-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="co-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('laiton', ['#fff0b4', '#d29c3a', '#6a430f'], 1, 1)}${lg('tube', ['#6a4110', '#ffeaa8', '#c28a2c', '#5a3608'], 1, 0)}${lg('bois', ['#4a1c10', '#c06a3c', '#7a3320', '#2c0e08'], 1, 0)}${lg('plat', ['#a8603a', '#5c2a1c'])}${lg('pied', ['#6a3020', '#240c08'], 1, 0)}${lg('page', ['#fffaea', '#ecdcb4'], 1, 0)}${lg('pageb', ['#e4d2a8', '#fffaea'], 1, 0)}${lg('cuir', ['#b24a34', '#5a1a18'])}${lg('vitre', ['#7cc0ac', '#1d4038'])}${lg('violet', ['#8c74d8', '#3a2a80'])}<radialGradient id="co-mer" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#9ce2da"/><stop offset=".5" stop-color="#1f7f86"/><stop offset="1" stop-color="#0a2c3c"/></radialGradient>${rg('l', '#ffdf90', .4)}</defs>`;
  /* Le tampon encreur : semelle, mousse encrée, monture de laiton, manche de bois tourné. */
  function tampon() {
    return F('M-92 -34h184v26h-184z', '#123c30', K) + R(-92, -10, 184, 12, '#1f8f68', K) + F('M-98-40h196v-34q0-12-12-12h-172q-12 0-12 12z', U('laiton'), K) + R(-98, -54, 196, 8, '#6a430f', 'opacity=".55"') + R(-84, -80, 168, 5, '#fff6cc', 'rx="2" opacity=".8"')
      + F('M-54-86q8-18 26-20h56q18 2 26 20z', U('tube'), K)
      + F('M-26-106q-4-34 8-62q-40-22-36-62q4-44 54-44t54 44q4 40-36 62q12 28 8 62z', U('bois'), K) + R(-30, -122, 60, 16, U('tube'), `rx="5" ${K}`) + F('M-34-248q6-20 28-23', 'none', 'stroke="#ffd0a8" stroke-width="9" stroke-linecap="round" opacity=".8"') + E(0, -168, 20, 5, '#2c0e08', 'opacity=".5"');
  }
  /* L'empreinte à l'encre verte. */
  const empreinte = () => `<g opacity=".95">${R(-82, -30, 164, 60, 'none', 'rx="8" stroke="#14805a" stroke-width="6"') + R(-74, -23, 148, 46, 'none', 'rx="4" stroke="#14805a" stroke-width="2"') + T(0, 9, 'CONFORME', 23, '#14805a')}</g>`;
  const lignes = (x, y, l, k) => fois(k, (i) => R(x, y + i * 16, l - (i * 23) % 40, 6, '#7c6a50', 'rx="3" opacity=".6"'));
  /* Le registre ouvert sur son bureau, le tampon juste relevé. */
  function bureau() {
    const livre = F('M-2 446Q100 412 200 446Q300 412 402 446L420 558Q310 536 200 566Q90 536-20 558z', U('cuir'), K) + F('M10 440Q104 410 198 444L198 550Q96 522-6 546z', U('page'), K) + F('M390 440Q296 410 202 444L202 550Q304 522 406 546z', U('pageb'), K)
      + L('M-4 550Q96 528 198 556M404 550Q304 528 202 556', '#b59c6c', 3) + L('M200 444V562', '#8a7048', 5) + F('M226 552l4 74 12-12 12 12 2-76z', '#c9324a', K)
      + lignes(32, 458, 140, 5) + G(300, 484, empreinte(), .95, -7) + lignes(240, 522, 120, 1) + L('M36 444h60', '#14805a', 6);
    return E(200, 652, 230, 18, '#06120e', 'opacity=".6"') + R(8, 590, 34, 60, U('pied'), K) + R(358, 590, 34, 60, U('pied'), K) + F('M-24 552H424L412 604H-12z', U('plat'), K) + L('M-20 556H420', '#f0b070', 4) + R(-2, 604, 404, 22, U('pied'), `rx="4" ${K}`) + R(150, 608, 100, 13, U('laiton'), 'rx="4"')
      + livre + E(112, 478, 96, 14, '#3a2410', 'opacity=".28"') + G(110, 438, tampon(), 1.08, -9);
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
    const h = des(17);
    const etagere = (x0, y) => R(x0 - 8, y + 44, 360, 9, '#3c2416') + fois(8, (i) => { const v = h(); return R(x0 + i * 43, y + v * 6, 36, 44 - v * 6, v > .5 ? '#2c5c4c' : '#234a40') + R(x0 + i * 43 + 8, y + 16, 20, 9, '#c9d8b8', 'opacity=".35"'); });
    const lampe = (x, y) => L(`M${x} -10V${y}`, '#7a5216', 5) + F(`M${x - 46} ${y + 34}Q${x - 42} ${y} ${x} ${y}Q${x + 42} ${y} ${x + 46} ${y + 34}Z`, '#1f7a5c', K) + R(x - 48, y + 32, 96, 7, U('laiton'), 'rx="3"') + E(x, y + 40, 32, 7, '#fff0bd') + F(`M${x - 40} ${y + 40}L${x - 150} ${y + 400}H${x + 150}L${x + 40} ${y + 40}Z`, '#ffe9a8', 'opacity=".07"');
    const fond = fenetre(70, 390, 150) + fenetre(1370, 200, 170) + E(1420, 380, 300, 300, U('l')) + K_('pc', lampe(1320, 60) + lampe(1500, 100)) + K_('pc', [430, 510].map((y) => `<g opacity=".4">${etagere(470, y)}${etagere(850, y)}</g>`).join(''));
    const bande = R(-40, 190, 1680, 80, U('plat')) + R(-40, 190, 1680, 6, '#f0a868') + fois(9, (i) => L(`M${i * 200 - 30} 206h130`, '#2a100c', 3, 'opacity=".5"'))
      + K_('nt', carton(455, '#2f6b58') + carton(610, '#7a3a30') + sablier(810, 232) + carton(900, '#4a3a88') + carton(1055, '#2f6b58'))
      + K_('tb', carton(575, '#2f6b58') + carton(740, '#7a3a30') + carton(905, '#4a3a88'));
    return ciel(DEFS() + CSS + fond + K_('po', G(1180, 47, bureau(), .58)))
      + sol(bande) + gauche(K_('g', E(200, 430, 200, 220, U('l')) + G(0, -12, globe()))) + droite(K_('d', E(200, 420, 230, 280, U('l')) + G(24, 10, bureau(), .9)))
      + haut(E(195, 150, 210, 160, U('l')) + G(104, -4, bureau(), .43) + G(-12, 84, globe(), .31) + sablier(334, 274));
  }

  DECORS['conformite'] = { ...DECORS['conformite'], art, fond: 'linear-gradient(#081a17,#103029 42%,#245045 72%,#0a1512)' };
})();
