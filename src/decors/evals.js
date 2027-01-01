/* Concevoir un système d'évaluation : le pas de tir au couchant. La grande cible où les tirs se groupent, la flèche plantée à côté
   que personne ne comptait, le tableau des cas avec son seuil, et la barrière qui n'ouvre que si le seuil est passé. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="ev-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#ev-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('bois', ['#d9a264', '#9a5c30', '#4a2410'], 1, 0)}${lg('paille', ['#fbe09a', '#c9963e', '#7a4e1c'], 1, 1)}${lg('tr', ['#8a5c24', '#4a2a10'], 1, 1)}${lg('ard', ['#24505a', '#0b1c26'])}${lg('acier', ['#f2f4ff', '#8a92b8', '#3c4266'], 1, 0)}${lg('pre', ['#7d9a46', '#2c4a26', '#122414'])}<radialGradient id="ev-vol" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#14041e" stop-opacity=".55"/></radialGradient>${halo('ev-sol', '#ffd27a', 0.6)}${halo('ev-or', '#ffd27a', 0.4)}</defs>`;
  /* Une cible de paille : tranche épaisse, paille liée, toile à cinq couleurs. */
  function cible(x, y, r) {
    return G(x, y, rond(r * 0.15, r * 0.1, r * 1.14, U('tr'), K) + rond(0, 0, r * 1.14, U('paille'), K) + fois(44, (i) => { const a = i / 44 * 6.283; return L(`M${(Math.cos(a) * r * 1.02).toFixed(1)} ${(Math.sin(a) * r * 1.02).toFixed(1)}L${(Math.cos(a + 0.09) * r * 1.12).toFixed(1)} ${(Math.sin(a + 0.09) * r * 1.12).toFixed(1)}`, '#6a4216', 1.6, 'opacity=".6"'); })
      + [['#f4ecd6', 1], ['#2b2844', 0.81], ['#2f9fc4', 0.62], ['#de3f4c', 0.43], ['#ffc93c', 0.24]].map(([c, k]) => rond(0, 0, r * k, c, `stroke="${ENCRE}" stroke-width="1.5"`)).join('')
      + [0.9, 0.715, 0.525, 0.335, 0.12].map((k) => rond(0, 0, r * k, 'none', 'stroke="#8a86a0" stroke-width="1" opacity=".55"')).join('') + rond(0, 0, r * 1.14, U('vol')));
  }
  /* Une flèche plantée en (0,0), le fût vers « a » degrés : ombre, fût de bois, empennage à deux pennes, encoche. */
  const fleche = (x, y, a, s, c = '#4be3df', f = '#1c7f8c') => G(x, y, L('M8 10L108 30', '#14041e', 7, 'opacity=".28"') + rond(1, 1, 6, ENCRE) + L('M0 0H128', ENCRE, 9) + L('M0 0H128', '#e9c789', 5) + L('M4-1H120', '#fff4d4', 1.5)
    + F('M82 0l20-22h34l-16 22z', c, K) + F('M82 0l20 20h34l-16-20z', f, K) + L('M100-16l16 13M112-17l14 13M100 15l14-12', '#fff', 1.5, 'opacity=".6"') + R(126, -4, 11, 8, '#fff4d4', `rx="2" ${K}`), s, a);
  const chevalet = (x, y, r, pied) => L(`M${x} ${y - r}L${x + r * 0.25} ${pied - 34}`, '#3a1c0c', r * 0.12) + [-1, 1].map((s) => F(`M${x + s * r * 0.42} ${y}h${r * 0.14}L${x + s * r * 0.95 + r * 0.16} ${pied}h-${r * 0.17}z`, U('bois'), K)).join('') + R(x - r * 0.8, y + r * 0.86, r * 1.6, r * 0.13, U('bois'), `rx="3" ${K}`);
  /* Le tir qui échappe : planté dans le pré, cerclé, interrogé. */
  const egare = (x, y, s) => G(x, y, `<ellipse cx="4" cy="2" rx="46" ry="7" fill="#08160c" opacity=".55"/>` + fleche(0, 0, -104, 0.9, '#ff5a64', '#9a1f38') + rond(-16, -62, 60, 'none', 'stroke="#ffd257" stroke-width="4" stroke-dasharray="12 9"') + T(14, -140, '?', 50, '#ffd257', `stroke="${ENCRE}" stroke-width="6" paint-order="stroke"`) + fois(9, (i) => L(`M${-20 + i * 5} 3l${i - 4} ${-10 - (i * 7) % 9}`, '#9ec45e', 2.5)), s);
  /* Le tableau des cas : chaque ligne passe ou casse, le total se lit contre le seuil. */
  function tableau() {
    const coche = (y, ok) => rond(246, y, 14, ok ? '#2faa6a' : '#de3f4c', K) + L(ok ? `M239 ${y + 1}l5 5 9-10` : `M241 ${y - 5}l10 10m0-10l-10 10`, '#fff8e8', 4);
    return `<ellipse cx="150" cy="648" rx="150" ry="12" fill="#08160c" opacity=".55"/>` + [38, 240].map((x) => R(x, 130, 20, 518, U('bois'), K) + R(x - 10, 636, 40, 14, U('bois'), `rx="3" ${K}`)).join('')
      + F('M8 150L148 92 288 150v14H8z', U('bois'), K) + L('M18 149L148 96 278 149', '#ffd9a0', 2.5)
      + R(26, 182, 260, 352, '#08160c', 'rx="10" opacity=".4"') + R(18, 172, 260, 356, U('bois'), `rx="10" ${K}`) + R(30, 184, 236, 332, U('ard'), `rx="6" ${K}`)
      + fois(6, (i) => { const y = 212 + i * 39; return rond(54, y, 11, '#f4ecd6') + rond(54, y, 7, '#2f9fc4') + rond(54, y, 3, '#ffc93c') + R(76, y - 8, 96 + (i * 47) % 52, 6, '#d2ebe4', 'rx="3"') + R(76, y + 5, 54 + (i * 31) % 66, 5, '#5f8e8c', 'rx="2"') + coche(y, i !== 3) + L(`M40 ${y + 19}H256`, '#376570', 1.5); })
      + T(148, 476, '47/50', 40, '#ffe9a8') + R(52, 490, 192, 13, '#06121a', 'rx="6" stroke="#6f9a96" stroke-width="1.5"') + R(55, 493, 174, 7, '#3fc982', 'rx="3"') + L('M214 484v25', '#ffd257', 5) + L('M34 188H262', '#fff', 1.5, 'opacity=".2"');
  }
  /* La barrière du pas de tir : levée, feu vert. */
  const barriere = (x, y) => G(x, y, `<ellipse cx="-60" cy="2" rx="150" ry="8" fill="#08160c" opacity=".45"/>` + R(-16, -86, 32, 88, U('acier'), K) + R(-26, -8, 52, 12, U('bois'), K) + R(-15, -112, 30, 28, '#1d2436', `rx="5" ${K}`) + rond(0, -98, 26, 'url(#ev-or)') + rond(0, -98, 8, '#54f0a4')
    + `<g transform="translate(0 -62) rotate(9)">${R(-212, -8, 220, 15, '#fff3dc', `rx="6" ${K}`) + fois(6, (i) => F(`M${-200 + i * 34} -7h17l-10 13h-17z`, '#de3f4c'))}</g>` + rond(0, -62, 11, U('acier'), K));
  function art() {
    const h = des(523);
    const css = '<style>@media(min-width:701px) and (max-width:1499px){.ev-d{transform:scale(.6);transform-origin:400px 660px}.ev-g{transform:scale(.62);transform-origin:0 660px}}@media(max-width:700px){.ev-v,.ev-b{display:none}}@media(min-width:1500px){.ev-p{display:none}}@media(max-width:1499px){.ev-q{display:none}}</style>';
    const sapins = (base, n, t, c, o) => fois(n, (i) => { const x = i * 1600 / n + h() * 30, k = t * (0.6 + h() * 0.7) * (Math.abs(x - 800) < 300 ? 0.5 : 1); return F(`M${x} ${base - k}l${k * 0.16} ${k * 0.34}h-${k * 0.06}l${k * 0.18} ${k * 0.32}h-${k * 0.08}l${k * 0.18} ${k * 0.34}h-${k * 0.76}l${k * 0.18}-${k * 0.34}h-${k * 0.08}l${k * 0.18}-${k * 0.32}h-${k * 0.06}z`, c, `opacity="${o}"`); });
    const fond = css + defs + etoiles(h, 45, 200, '#eaffff') + `<g class="ev-v"><circle cx="1420" cy="150" r="110" fill="url(#ev-or)"/>${rond(1420, 150, 34, '#ffeec2')}${rond(1436, 140, 30, '#163444')}</g>` + '<ellipse cx="1180" cy="560" rx="760" ry="230" fill="url(#ev-sol)"/>'
      + F('M0 486Q260 420 520 476T1040 462T1600 436V640H0z', '#7a9a80', 'opacity=".38"') + sapins(540, 44, 66, '#31574a', 0.7) + F('M0 540Q300 506 640 532T1240 520T1600 526V640H0z', '#31574a', 'opacity=".75"') + sapins(600, 26, 104, '#1c3a2c', 1) + F('M0 590Q400 560 800 588T1600 576V640H0z', '#1c3a2c');
    const pre = F('M0 120Q380 92 760 116T1600 108V260H0z', U('pre')) + L('M0 204Q420 188 900 202T1600 196', '#f4ecd6', 4, 'opacity=".5"') + fois(90, () => { const x = (h() * 1600).toFixed(0), y = (130 + h() * 120).toFixed(0); return L(`M${x} ${y}l-3-8m3 8l1-12m-1 12l5-7`, '#a8c868', 1.8, 'opacity=".8"'); })
      + '<g class="ev-b">' + barriere(900, 196) + '<g class="ev-q">' + egare(1196, 222, 0.92) + '</g>' + '</g>';
    const d = '<g class="ev-d"><circle cx="220" cy="210" r="230" fill="url(#ev-or)"/><ellipse cx="228" cy="642" rx="165" ry="14" fill="#08160c" opacity=".55"/>' + chevalet(220, 210, 140, 642) + cible(220, 210, 134)
      + fleche(210, 200, -38, 1.12) + fleche(238, 222, -6, 1.06) + fleche(214, 236, 27, 1.02) + '<g class="ev-p">' + egare(80, 642, 0.9) + '</g></g>';
    const tel = `<circle cx="160" cy="140" r="170" fill="url(#ev-or)"/><ellipse cx="160" cy="278" rx="120" ry="9" fill="#08160c" opacity=".55"/>` + chevalet(160, 138, 106, 278) + cible(160, 138, 100) + fleche(153, 131, -38, 0.78) + fleche(173, 146, -4, 0.74) + fleche(156, 156, 30, 0.72) + egare(338, 274, 0.82);
    return ciel(fond) + sol(pre) + gauche('<g class="ev-g">' + tableau() + '</g>') + droite(d) + haut(tel);
  }
  DECORS.evals = { ...DECORS.evals, art, fond: 'linear-gradient(#0d2236,#1c4652 38%,#6a8760 60%,#d6a95a 74%,#1c3220 88%,#122414)' };
})();
