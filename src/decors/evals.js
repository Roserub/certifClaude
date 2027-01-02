/* Concevoir un système d'évaluation : le pas de tir au couchant. La grande cible où les tirs se groupent, la flèche plantée à côté
   que personne ne comptait, le tableau des cas avec son seuil, et la barrière qui n'ouvre que si le seuil est passé. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="ev-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#ev-${id})`;
  const K = `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round"`;
  const defs = `<defs>${lg('bois', ['#d9a264', '#9a5c30', '#4a2410'], 1, 0)}${lg('paille', ['#fbe09a', '#c9963e', '#7a4e1c'], 1, 1)}${lg('tr', ['#8a5c24', '#4a2a10'], 1, 1)}${lg('ard', ['#24505a', '#0b1c26'])}${lg('acier', ['#f2f4ff', '#8a92b8', '#3c4266'], 1, 0)}${lg('pre', ['#7d9a46', '#2c4a26', '#122414'])}<radialGradient id="ev-vol" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#14041e" stop-opacity=".55"/></radialGradient>${halo('ev-sol', '#ffd27a', 0.6)}${halo('ev-or', '#ffd27a', 0.4)}</defs>`;
  /* Une flèche plantée en (0,0), le fût vers « a » degrés : ombre, fût de bois, empennage à deux pennes, encoche. */
  const fleche = (x, y, a, s, c = '#4be3df', f = '#1c7f8c') => G(x, y, L('M8 10L108 30', '#14041e', 7, 'opacity=".28"') + rond(1, 1, 6, ENCRE) + L('M0 0H128', ENCRE, 9) + L('M0 0H128', '#e9c789', 5) + L('M4-1H120', '#fff4d4', 1.5)
    + F('M82 0l20-22h34l-16 22z', c, K) + F('M82 0l20 20h34l-16-20z', f, K) + L('M100-16l16 13M112-17l14 13M100 15l14-12', '#fff', 1.5, 'opacity=".6"') + R(126, -4, 11, 8, '#fff4d4', `rx="2" ${K}`), s, a);
  /* La cible de tir à l'arc : botte de paille tressée, toile peinte, chevalet de bois, une flèche au centre. Centre (x,y), rayon r, pieds à « pied ». */
  function cible(x, y, r, pied) {
    const u = r / 170, h = des(97), n = (v) => v.toFixed(1), P = (a, k) => `${n(k * Math.cos(a))} ${n(k * Math.sin(a))}`;
    const sol0 = (pied - y) / u;
    const jambe = (a, b, c, d, e) => F(`M${a - e} ${b}L${a + e} ${b}L${c + e * 1.15} ${d}L${c - e * 1.15} ${d}Z`, U('bois'), K) + L(`M${a - e * 0.4} ${b + 10}L${c - e * 0.5} ${d - 8}`, '#ffd9a0', 2.5, 'opacity=".7"');
    let brins = '';
    for (let i = 0; i < 260; i++) { const a = h() * 6.283, k = 138 + h() * 30, b = a + 0.07 + h() * 0.08; brins += L(`M${P(a, k)}L${P(b, k + h() * 7 - 3)}`, ['#fff0b4', '#a8772c', '#7a5020', '#f3cf74'][i % 4], 1.8); }
    let franges = ''; for (let i = 0; i < 70; i++) { const a = i * 0.0898 + h() * 0.05; franges += L(`M${P(a, 166)}L${P(a + h() * 0.09 - 0.045, 173 + h() * 9)}`, '#d9ac52', 2.2); }
    let liens = ''; for (let i = 0; i < 12; i++) { const a = i * 0.5236 + 0.26; liens += L(`M${P(a, 136)}Q${P(a + 0.06, 154)} ${P(a + 0.02, 171)}`, '#5a3614', 6) + L(`M${P(a, 136)}Q${P(a + 0.06, 154)} ${P(a + 0.02, 171)}`, '#b98a4a', 2.5, 'stroke-dasharray="4 4"'); }
    const face = [[136, '#f6efdc'], [109, '#2b2a3e'], [82, '#2f93bf'], [55, '#d6414c'], [28, '#ffc93c']].map(([k, c]) => rond(0, 0, k, c, `stroke="${ENCRE}" stroke-width="2"`) + rond(0, 0, k - 13.5, 'none', 'stroke="#fff" stroke-opacity=".35" stroke-width="1.5"')).join('');
    let usure = ''; for (let i = 0; i < 22; i++) { const a = h() * 6.283, k = 14 + h() * 112; usure += rond(k * Math.cos(a), k * Math.sin(a), 1.6 + h(), '#1a0b2e', 'opacity=".55"'); }
    const penne = (d, c) => F(d, c, K);
    const trait = L('M0 0L112-88', ENCRE, 13) + L('M0 0L112-88', '#e9c789', 8) + L('M4-6L108-87', '#fff4d4', 2);
    const fleche0 = L('M-3 5L-92 46', '#14041e', 10, 'opacity=".28"') + `<ellipse rx="8" ry="7" fill="${ENCRE}"/>` + trait
      + penne('M78-61L84-112 134-142 122-96Z', '#4be3df') + penne('M80-63L132-64 170-92 122-96Z', '#1c7f8c') + L('M88-108l30 18M100-120l26 20M98-66l24-24M118-68l22-20', '#fff', 1.5, 'opacity=".6"')
      + L('M80-63L124-97', ENCRE, 11) + L('M80-63L124-97', '#fff4d4', 6) + rond(126, -99, 7, '#ffd257', K);
    return jambe(x + 10 * u, y - 150 * u, x + 36 * u, pied - 22 * u, 10 * u) + G(x, y, '', u)
      + [-1, 1].map((k) => jambe(x + k * 60 * u, y - 40 * u, x + k * 112 * u, pied, 14 * u)).join('')
      + G(x, y, rond(17, 8, 168, '#6e4a1c', K) + L(`M${P(-1, 174)}A174 174 0 0 1 ${P(1.6, 174)}`, '#a8772c', 5)
        + rond(0, 0, 168, U('paille'), K) + [160, 152, 144].map((k) => rond(0, 0, k, 'none', 'stroke="#8a5c24" stroke-width="2" opacity=".7"')).join('') + brins + franges + liens
        + rond(0, 0, 139, '#3a2008', 'opacity=".45"') + face + usure + rond(0, 0, 136, U('vol'))
        + [[-96, -96], [96, -96], [-96, 96], [96, 96]].map(([a, b]) => rond(a, b, 6, '#d7dbf4', K)).join('') + L(`M${P(3.5, 131)}A131 131 0 0 1 ${P(4.9, 131)}`, '#fff', 4, 'opacity=".45"') + fleche0, u)
      + R(x - 118 * u, y + 158 * u, 236 * u, 20 * u, U('bois'), `rx="4" ${K}`) + L(`M${x - 112 * u} ${y + 163 * u}H${x + 112 * u}`, '#ffd9a0', 2.5)
      + [-1, 1].map((k) => rond(x + k * 104 * u, y + 168 * u, 4, '#3a2412')).join('');
  }
    /* Le tir raté : la flèche piquée de biais dans l'herbe. */
  const egare = (x, y, s) => G(x, y, `<ellipse cx="6" cy="2" rx="40" ry="7" fill="#08160c" opacity=".55"/>` + fleche(0, 0, -97, 1.05, '#ff5a64', '#9a1f38') + fois(11, (i) => F(`M${-24 + i * 4.6} 5q${i - 6} -14 ${(i - 5) * 2.4} ${-18 - (i * 7) % 13}q${4 - (i % 3) * 2} 12 ${6} ${18 + (i * 7) % 13}Z`, i % 2 ? '#9ec45e' : '#5f8438')), s);
  /* Le tableau des cas : chaque ligne passe ou casse, le total se lit contre le seuil. */
  function tableau() {
    const coche = (y, ok) => rond(246, y, 14, ok ? '#2faa6a' : '#de3f4c', K) + L(ok ? `M239 ${y + 1}l5 5 9-10` : `M241 ${y - 5}l10 10m0-10l-10 10`, '#fff8e8', 4);
    return `<ellipse cx="150" cy="784" rx="150" ry="12" fill="#08160c" opacity=".55"/>` + [38, 240].map((x) => R(x, 130, 20, 650, U('bois'), K) + R(x - 10, 772, 40, 14, U('bois'), `rx="3" ${K}`)).join('')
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
    const css = '<style>@media(max-width:700px){.ev-v{display:none}}</style>';
    const sapins = (base, n, t, c, o) => fois(n, (i) => { const x = i * 1600 / n + h() * 30, k = t * (0.6 + h() * 0.7) * (Math.abs(x - 800) < 300 ? 0.5 : 1); return F(`M${x} ${base - k}l${k * 0.16} ${k * 0.34}h-${k * 0.06}l${k * 0.18} ${k * 0.32}h-${k * 0.08}l${k * 0.18} ${k * 0.34}h-${k * 0.76}l${k * 0.18}-${k * 0.34}h-${k * 0.08}l${k * 0.18}-${k * 0.32}h-${k * 0.06}z`, c, `opacity="${o}"`); });
    const fond = css + defs + etoiles(h, 45, 200, '#eaffff') + `<g class="ev-v"><circle cx="1420" cy="150" r="110" fill="url(#ev-or)"/>${rond(1420, 150, 34, '#ffeec2')}${rond(1436, 140, 30, '#163444')}</g>` + '<ellipse cx="1180" cy="560" rx="760" ry="230" fill="url(#ev-sol)"/>'
      + F('M0 486Q260 420 520 476T1040 462T1600 436V640H0z', '#7a9a80', 'opacity=".38"') + sapins(540, 44, 66, '#31574a', 0.7) + F('M0 540Q300 506 640 532T1240 520T1600 526V640H0z', '#31574a', 'opacity=".75"') + sapins(600, 26, 104, '#1c3a2c', 1) + F('M0 590Q400 560 800 588T1600 576V640H0z', '#1c3a2c');
    const pre = F('M0 120Q380 92 760 116T1600 108V260H0z', U('pre')) + L('M0 204Q420 188 900 202T1600 196', '#f4ecd6', 4, 'opacity=".5"') + fois(90, () => { const x = (h() * 1600).toFixed(0), y = (130 + h() * 120).toFixed(0); return L(`M${x} ${y}l-3-8m3 8l1-12m-1 12l5-7`, '#a8c868', 1.8, 'opacity=".8"'); })
      ;
    const d = '<circle cx="200" cy="360" r="196" fill="url(#ev-or)"/><ellipse cx="205" cy="680" rx="170" ry="11" fill="#08160c" opacity=".55"/>' + cible(204, 358, 168, 682) + egare(48, 680, 1.15);
    const g = G(86, 110, tableau(), 0.76) + barriere(300, 688);
    const tel = `<circle cx="180" cy="140" r="170" fill="url(#ev-or)"/><ellipse cx="180" cy="284" rx="120" ry="9" fill="#08160c" opacity=".55"/>` + cible(174, 160, 98, 282) + egare(338, 280, 0.85);
    return ciel(fond) + sol(pre) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS.evals = { ...DECORS.evals, art, fond: 'linear-gradient(#0d2236,#1c4652 38%,#6a8760 60%,#d6a95a 74%,#1c3220 88%,#122414)' };
})();
