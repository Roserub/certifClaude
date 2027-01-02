/* Les SLA tenables : quatre services à 99,9 en chaîne portent 99,6 ; le grand afficheur 97 % (promesse mesurable) ; le verrou, le cadran et le contrat (les trois garanties). */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#sl-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="sl-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="sl-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.sl-d){overflow:visible}.sl-po,.sl-tb{display:none}@media(max-width:700px){.sl-pc,.sl-nt{display:none}.sl-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="sl-${c}">${s}</g>`;

  const VERT = '#55e69a', OR = '#ffd36b', ROU = '#ff5f7e';
  const DEFS = () => `<defs>${lg('acier', ['#ffffff', '#9aa6d4', '#4a5488'], .4)}${lg('or', ['#fff0b0', '#d89c34', '#7a4a0e'], 1, 1)}${lg('poutre', ['#7b8cd0', '#3a4684', '#161c44'], 1, 0)}${lg('violet', ['#9a82ee', '#5a42b0', '#2e2066'], 1, 1)}${lg('ecran', ['#14254a', '#050a1c'])}${lg('quai', ['#34457c', '#0a1030'])}${rg('lb', '#7f9cff', .3)}${rg('lo', '#ffd36b', .24)}${rg('lv', '#55e69a', .3)}</defs>`;
  const plaque = (x, y, k = 1) => G(x, y, R(-52, -24, 104, 48, U('ecran'), `rx="11" ${K}`) + T(-8, 11, '99,9', 30, VERT) + C(38, 0, 6, VERT), k);
  /* Un maillon d'acier vu de face, portant sa disponibilité. */
  const maillon = (x, y, l, h) => { const r = Math.min(l, h) / 2, a = (p, c, w) => R(x - l / 2, y - h / 2, l, h, 'none', `rx="${r}" stroke="${c}" stroke-width="${w}" ${p}`); return a('', ENCRE, 31) + a('', U('acier'), 24) + L(`M${x - l / 2 + r * .6} ${y - h / 2 - 5}H${x + l / 2 - r}`, '#fff', 4, 'opacity=".85"'); };
  /* L'anneau de profil qui relie deux maillons. */
  const lien = (x, y, dx, dy) => L(`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`, ENCRE, 28) + L(`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`, U('acier'), 20) + L(`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`, '#fff', 3, 'opacity=".7"');
  const poids = (x, y, k = 1) => G(x, y, L('M-26 0a26 28 0 0 1 52 0', ENCRE, 22) + L('M-26 0a26 28 0 0 1 52 0', U('acier'), 14) + F('M-84 0H84L112 142Q114 156 98 156H-98Q-114 156-112 142z', U('or'), K) + R(-74, 10, 148, 7, '#fff8d8', 'rx="3" opacity=".7"') + T(0, 55, 'SLA', 30, '#5a3408', 'letter-spacing="6"') + T(2, 124, '99,6', 70, '#1a0b2e'), k);
  /* Le portique et la chaîne : quatre services en série, la promesse composée au bout. */
  function portique() {
    let s = E(190, 618, 190, 18, '#02051a', 'opacity=".65"') + R(352, -96, 44, 712, U('poutre'), K) + R(364, -80, 9, 680, '#fff', 'opacity=".12"') + fois(7, (i) => C(374, -40 + i * 100, 6, OR, K))
      + F('M326 624l18-36h60l18 36z', U('poutre'), K) + L('M356 30L258-70', ENCRE, 22) + L('M356 30L258-70', '#6a7cc0', 13) + R(30, -112, 380, 40, U('poutre'), `rx="6" ${K}`) + fois(8, (i) => C(52 + i * 44, -92, 5, '#c8d4ff'))
      + R(158, -74, 64, 26, U('or'), `rx="6" ${K}`) + lien(190, -30, 0, 18);
    for (let i = 0; i < 4; i++) { const y = 34 + i * 116; s += maillon(190, y, 162, 88) + plaque(190, y) + (i < 3 ? lien(190, y + 58, 0, 22) : ''); }
    return s + lien(190, 440, 0, 24) + poids(190, 466, .96);
  }
  /* Le signe du bâtiment : le grand afficheur « 99,99 » souligné de rose, l'étage bleu à fenêtres et le toit triangle rouge. */
  const signe = () => C(200, 30, 17, '#ffe95a', K) + F('M106 122L200 46L294 122z', '#ff6a92', K) + L('M106 122L200 46L294 122z', '#ffa8c4', 7)
    + R(40, 136, 320, 272, '#a888fa', `rx="30" ${K}`) + R(40, 136, 320, 272, 'none', 'rx="30" stroke="#f6eaff" stroke-width="7"') + R(64, 228, 272, 156, '#0b0714', `rx="14" ${K}`)
    + T(138, 336, '99,', 92, '#fff24a') + T(261, 336, '99', 92, '#fff8d0') + L('M78 362H322', '#ff9fe8', 8)
    + F('M340 130l22 12v88l-22-10z', '#2a6c88', K) + R(74, 118, 266, 106, '#52c4dc', K) + R(66, 114, 282, 12, '#a85ab8', K) + fois(4, (i) => R(92 + i * 60, 146, 46, 56, '#fff2a8', `rx="5" ${K}`))
    + R(96, 408, 22, 24, '#a888fa', K) + R(282, 408, 22, 24, '#a888fa', K);
  /* La promesse tenable : 97 %, mesurée. */
  const promesse = () => R(72, 432, 256, 106, U('violet'), `rx="18" ${K}`) + R(86, 444, 228, 82, U('ecran'), `rx="10" ${K}`) + T(200, 509, '97 %', 66, VERT) + C(326, 440, 24, '#1f9d6b', K) + L('M315 440l8 9 15-18', '#fff', 6);
  /* Les trois appuis d'une promesse : le code, la mesure, le contrat. */
  const socle = (x, ic) => G(x, 0, E(0, 228, 92, 10, '#02051a', 'opacity=".6"') + F('M-72 226L-58 160H58L72 226z', U('poutre'), K) + R(-68, 148, 136, 18, U('acier'), `rx="5" ${K}`) + R(-30, 186, 60, 9, OR, 'rx="4"') + ic);
  const verrou = L('M-26 104V86a26 26 0 0 1 52 0v18', ENCRE, 19) + L('M-26 104V86a26 26 0 0 1 52 0v18', U('acier'), 11) + R(-42, 100, 84, 50, U('or'), `rx="10" ${K}`) + C(0, 120, 9, ENCRE) + R(-4, 122, 8, 18, ENCRE);
  const cadran = F('M-58 148A58 58 0 0 1 58 148z', '#eef2ff', K) + L('M-44 147A44 44 0 0 1-22 110', ROU, 11) + L('M-22 110A44 44 0 0 1 22 110', OR, 11) + L('M22 110A44 44 0 0 1 44 147', VERT, 11) + L('M0 144L28 112', ENCRE, 7) + C(0, 144, 9, ENCRE);
  const contrat = R(-38, 70, 76, 80, '#f8f2e0', `rx="6" ${K}`) + fois(3, (i) => R(-26, 84 + i * 15, i === 2 ? 24 : 52, 6, '#8a86a8', 'rx="3"')) + F('M14 134l-7 24 13-7 13 7-7-24z', ROU, K) + C(20, 130, 16, ROU, K) + L('M13 130l5 5 9-10', '#fff', 4);
  function art() {
    const h = des(97);
    let ville = '', fen = '';
    for (let x = -10; x < 1600;) { const l = 50 + h() * 70, t = 40 + h() * 130; ville += `M${x.toFixed(0)} 640V${(520 - t).toFixed(0)}h${l.toFixed(0)}V640z`; for (let i = 12; i < l - 10; i += 20) for (let j = 16; j < 100; j += 26) if (h() > .8) fen += `M${(x + i).toFixed(0)} ${(520 - t + j).toFixed(0)}h6v9h-6z`; x += l + 5; }
    const fond = E(1400, 320, 340, 320, U('lb')) + fois(50, () => C(h() * 1600, h() * 330, .8 + h(), '#fff', 'opacity=".5"')) + K_('nt', F(ville, '#17245a', 'opacity=".7"') + F(fen, '#ffd98a', 'opacity=".4"'))
;
    const quai = R(-40, 178, 1680, 90, U('quai')) + R(-40, 176, 1680, 7, '#8ea0dc') + fois(21, (i) => L(`M${i * 80} 183L${800 + (i * 80 - 800) * 1.4} 262`, '#8ea0dc', 2, 'opacity=".22"'));
    const appui = (x, ic, k, y) => G(x, y, socle(0, ic), k);
    const dr = E(200, 300, 220, 340, U('lb')) + signe() + promesse() + R(2, 682, 396, 10, U('acier'), `rx="4" ${K}`) + appui(68, verrou, .66, 532) + appui(200, cadran, .66, 532) + appui(332, contrat, .66, 532);
    const tel = E(195, 130, 220, 160, U('lb')) + G(63, -2, signe(), .66) + appui(42, verrou, .44, 180) + appui(348, contrat, .44, 180);
    return ciel(DEFS() + CSS + fond)
      + sol(quai) + gauche(K_('g', E(200, 450, 210, 250, U('lv')) + G(66, 289, portique(), .63))) + droite(K_('d', dr))
      + haut(tel);
  }

  DECORS['exigences-sla'] = { ...DECORS['exigences-sla'], art, fond: 'linear-gradient(#070e26,#101d4a 46%,#2a3c7c 76%,#060a1a)' };
})();
