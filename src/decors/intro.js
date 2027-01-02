/* La salle des machines de nuit : la turbine (le modèle) et, au pupitre de commande, le tableau qui montre comment le mot suivant est choisi. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const K = `stroke="${ENCRE}" stroke-width="3"`;
  const defs = (p) => `<defs>${lg(p + 'acier', ['#d6c6ff', '#8a6ddc', '#46308c', '#25184f'], 1)}${lg(p + 'pale', ['#efe6ff', '#8f74e0', '#3a2478'])}${lg(p + 'brique', ['#d28c72', '#8c4854', '#452038'])}${lg(p + 'or', ['#fff3b8', '#ffc64a', '#c4701c'])}${lg(p + 'pan', ['#2d1d60', '#120a2e'])}${lg(p + 'creme', ['#fffaf0', '#ead6cc'])}${lg(p + 'fer', ['#6b55b0', '#2a1c5a'], 1)}<radialGradient id="${p}coeur"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffd257"/><stop offset=".75" stop-color="#e0702c"/><stop offset="1" stop-color="#611f3c"/></radialGradient></defs>`;
  const rivets = (pts) => pts.map(([x, y]) => rond(x, y, 5, '#efe6ff', K)).join('');
  function turbine(p) {
    const u = (n) => `url(#${p}${n})`;
    const pales = (n, r, dec) => fois(n, (i) => G(0, 0, F(`M-9-36C-26-${r * .55}-20-${r * .85} 7-${r}C19-${r * .8} 19-${r * .5} 9-36z`, u('pale'), K), 1, i * 360 / n + dec));
    return `<ellipse cx="190" cy="668" rx="198" ry="16" fill="#0b0520" opacity=".55"/>`
      + R(14, 538, 342, 122, u('brique'), `rx="8" ${K}`) + R(2, 524, 366, 24, '#bd6d62', `rx="6" ${K}`) + fois(6, (i) => R(34 + i * 54, 566, 34, 68, '#200f3a', `rx="17" ${K}`) + R(40 + i * 54, 582, 22, 46, '#ffcf6a', 'rx="11" opacity=".8"'))
      + fois(3, (i) => L(`M18 ${648 - i * 44}H352`, '#3c1830', 1.5, 'opacity=".5"'))
      + F('M52 526L96 420H268L316 526z', u('acier'), K) + L('M100 440L70 514M264 440L296 514', '#fff', 3, 'opacity=".25"')
      + rond(194, 278, 188, '#0b0520', 'opacity=".45"') + rond(184, 268, 184, u('acier'), K) + rond(184, 268, 160, '#3b2880', K) + rond(184, 268, 150, '#140b32', K)
      + G(184, 268, pales(16, 146, 0) + pales(16, 104, 11) + rond(0, 0, 56, u('acier'), K) + rond(0, 0, 44, u('coeur'), K) + T(0, 14, 'IA', 40, '#3a1330'))
      + rivets(Array.from({ length: 16 }, (_, i) => [184 + 172 * Math.cos(i * Math.PI / 8), 268 + 172 * Math.sin(i * Math.PI / 8)]))
      + L('M50 160A170 170 0 0 1 232 104', '#fff', 7, 'opacity=".4"')
      + [118, 250].map((x) => L(`M${x} 100v-66`, '#d9ccff', 11) + fois(4, (j) => `<ellipse cx="${x}" cy="${88 - j * 14}" rx="17" ry="5" fill="#9a84e0" ${K}/>`) + rond(x, 28, 10, '#8ff3ec', K) + rond(x, 28, 24, '#8ff3ec', 'opacity=".2"')).join('')
      ;
  }
  /* Une grande baie cintrée de la salle des machines, sur le crépuscule. */
  const baie = (x, y, l, h) => F(`M${x - 14} ${y + h}V${y + l / 2}a${l / 2 + 14} ${l / 2 + 14} 0 0 1 ${l + 28} 0V${y + h}z`, '#4a2552', 'opacity=".9"') + F(`M${x} ${y + h}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + h}z`, 'url(#in-soir)')
    + L(`M${x + l / 2} ${y}V${y + h}M${x + l / 4} ${y + 12}V${y + h}M${x + l * .75} ${y + 12}V${y + h}M${x} ${y + l / 2}H${x + l}M${x} ${y + l / 2 + 110}H${x + l}M${x} ${y + l / 2 + 220}H${x + l}`, '#2c1540', 6) + R(x - 22, y + h, l + 44, 16, '#8a4a62', K);
  const lampe = (x, y) => L(`M${x} 0V${y}`, '#150a2c', 4) + F(`M${x - 34} ${y + 24}Q${x - 30} ${y} ${x} ${y - 2}Q${x + 30} ${y} ${x + 34} ${y + 24}z`, '#2f8f86', K) + `<ellipse cx="${x}" cy="${y + 24}" rx="26" ry="6" fill="#fff0b8"/>` + F(`M${x - 24} ${y + 26}L${x - 100} ${y + 260}H${x + 100}L${x + 24} ${y + 26}z`, '#ffd98a', 'opacity=".07"') + lueur('in-la' + x, x, y + 30, 70, 55, '#ffd98a', .45);
  /* Le pupitre de commande : deux grosses bobines et leur arc, le tableau lumineux encastré, la tablette à manettes, le socle de fonte. */
  function pupitre(p) {
    const u = (n) => `url(#${p}${n})`, K2 = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
    const ell = (cx, cy, rx, ry, f, plus = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${plus}/>`;
    const vis = (x, y, r = 4.5) => rond(x, y, r, u('laiton'), `stroke="${ENCRE}" stroke-width="2"`) + L(`M${x - r * .5} ${y + r * .5}l${r} ${-r}`, '#5a3410', 1.4);
    /* Une bobine : pied de porcelaine, enroulement de cuivre, tore de laiton. */
    const bobine = (x) => F(`M${x - 38} 252v-12q0-8 8-8h60q8 0 8 8v12z`, u('fonte'), K2) + ell(x, 231, 34, 7, u('laiton'), K2)
      + R(x - 20, 104, 40, 127, u('cuivre'), K2) + fois(24, (i) => L(`M${x - 20} ${109 + i * 5}q20 4 40 0`, '#4a1c18', 1.5, 'opacity=".75"')) + R(x - 12, 106, 6, 123, '#fff0d8', 'opacity=".4" rx="3"')
      + ell(x, 104, 27, 7, u('laiton'), K2) + R(x - 6, 84, 12, 20, u('laiton'), K2)
      + ell(x, 78, 46, 17, u('tore'), K2) + L(`M${x - 38} 73q12-9 34-9`, '#fffbe6', 3.5, 'opacity=".85"') + L(`M${x - 40} 84q40 12 80 0`, '#5a3410', 2, 'opacity=".6"');
    const arc = 'M94 63L112 42L128 55L150 22L166 44L188 25L203 48L226 18L246 41L262 30L278 52L306 63';
    const etincelles = lueur(p + 'arc', 200, 46, 180, 74, '#8fe9ff', .6) + L(arc, '#5fd8ff', 13, 'opacity=".25"') + L(arc, '#9ff4ff', 5.5) + L(arc, '#ffffff', 2)
      + L('M150 22L140 10L146 2M203 48L214 66L209 78M226 18L236 8M128 55L122 72', '#9ff4ff', 2.2, 'opacity=".9"') + [94, 306].map((x) => rond(x, 63, 15, '#bff6ff', 'opacity=".35"') + rond(x, 63, 5.5, '#fff')).join('');
    /* Le tableau lumineux. */
    const ligne = (y, mot, pc, c) => T(80, y + 9, mot, 26, '#fff3e2') + R(122, y - 13, 172, 26, '#050210', 'rx="6"') + R(125, y - 10, Math.max(7, 166 * pc / 72), 20, c, 'rx="4"') + R(128, y - 8, Math.max(2, 166 * pc / 72 - 6), 5, '#fff', 'rx="2" opacity=".4"') + T(328, y + 9, pc + '%', 24, '#ffe0a0');
    const tableau = R(20, 250, 360, 262, u('fonte'), `rx="16" ${K2}`) + R(30, 260, 340, 244, u('laiton'), `rx="12" ${K2}`) + R(42, 272, 316, 220, u('verre'), `rx="7" ${K2}`)
      + T(166, 313, 'Le ciel est', 35, '#fff3e2') + R(274, 280, 56, 42, '#ffc64a', 'rx="7" opacity=".16"') + R(274, 280, 56, 42, 'none', 'rx="7" stroke="#ffd257" stroke-width="3" stroke-dasharray="8 6"') + T(302, 313, '?', 32, '#ffd257')
      + L('M54 332H346', '#c89a48', 2) + R(48, 340, 304, 38, '#ffc64a', 'rx="8" opacity=".16"') + ligne(359, 'bleu', 72, u('or')) + ligne(396, 'gris', 18, '#c3b2f6') + ligne(432, 'noir', 6, '#9a84d8') + ligne(468, 'vert', 3, '#7a68b8')
      + F('M48 276H150L74 488H48z', '#fff', 'opacity=".06"') + [[36, 266], [364, 266], [36, 498], [364, 498]].map(([x, y]) => vis(x, y)).join('');
    /* La tablette inclinée : cadrans, interrupteur à couteau, boutons. */
    const cadran = (x, y, r, a) => rond(x, y, r + 5, u('laiton'), K2) + rond(x, y, r, '#fdf1d6', `stroke="${ENCRE}" stroke-width="2"`) + fois(9, (i) => { const t = Math.PI * (1.1 + i * .1); return L(`M${x + Math.cos(t) * r * .68} ${y + Math.sin(t) * r * .68}L${x + Math.cos(t) * r * .86} ${y + Math.sin(t) * r * .86}`, '#4a2a30', 1.5); })
      + L(`M${x} ${y + 3}L${x + Math.cos(a) * r * .74} ${y + 3 + Math.sin(a) * r * .74}`, '#d2353f', 2.5) + rond(x, y + 3, 3, ENCRE) + L(`M${x - r * .6} ${y - r * .45}q${r * .3} ${-r * .35} ${r * .7} ${-r * .35}`, '#fff', 2.5);
    const manette = (x, c) => R(x - 9, 540, 18, 30, '#0d0620', 'rx="7"') + L(`M${x} 560l10-34`, ENCRE, 10) + L(`M${x} 560l10-34`, '#d9d0f4', 5) + rond(x + 11, 522, 10, c, K2) + rond(x + 8, 519, 3, '#fff', 'opacity=".7"');
    const tablette = F('M20 512H380L392 586H8z', u('laiton'), K2) + F('M30 520H370L379 576H21z', u('plat'), `stroke="${ENCRE}" stroke-width="2"`)
      + cadran(70, 548, 22, -2.3) + cadran(132, 548, 22, -1.1) + manette(182, '#d2353f') + manette(218, '#2f9f8f')
      + [262, 296, 330].map((x, i) => ell(x, 552, 13, 10, '#0d0620') + ell(x, 547, 11, 8, ['#ffcf4a', '#5fe0c8', '#ff6a78'][i], K2) + rond(x - 3, 545, 2.5, '#fff') + rond(x, 548, 18, ['#ffcf4a', '#5fe0c8', '#ff6a78'][i], 'opacity=".18"')).join('')
      + R(8, 586, 384, 14, u('laiton'), `rx="5" ${K2}`) + L('M16 590H384', '#fff3c4', 2, 'opacity=".7"');
    /* Le socle de fonte : portes, ouïes, roue de réglage. */
    const socle = R(26, 600, 348, 74, u('fonte'), K2) + [40, 272].map((x) => R(x, 610, 88, 54, '#160c30', `rx="6" stroke="#7c68b8" stroke-width="2.5"`) + fois(5, (i) => L(`M${x + 14} ${619 + i * 9}h60`, '#6b55a0', 3.5))).join('')
      + R(142, 610, 116, 54, u('fonte'), `rx="6" ${K2}`) + rond(200, 637, 22, 'none', `stroke="${ENCRE}" stroke-width="9"`) + rond(200, 637, 22, 'none', `stroke="${u('laiton')}" stroke-width="5"`) + L('M200 616V658M179 637H221', '#c9902f', 4) + rond(200, 637, 6, u('laiton'), K2)
      + [[150, 618], [250, 618], [150, 656], [250, 656], [33, 607], [367, 607], [33, 667], [367, 667]].map(([x, y]) => vis(x, y, 3.5)).join('')
      + R(12, 672, 376, 18, u('laiton'), `rx="5" ${K2}`) + L('M22 677H378', '#fff3c4', 2, 'opacity=".6"');
    const grad = `<defs>${lg(p + 'laiton', ['#fff0b4', '#d9a03e', '#8a551c', '#c88c30'], .4)}${lg(p + 'fonte', ['#6a5a94', '#372a5c', '#1c1236'], .5)}${lg(p + 'cuivre', ['#7a2e20', '#f0a064', '#b85a32', '#561c18'], 1)}<radialGradient id="${p}tore" cx=".35" cy=".25" r=".8"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#e8b04a"/><stop offset="1" stop-color="#6a3c12"/></radialGradient>${lg(p + 'verre', ['#241a54', '#0b0622'])}${lg(p + 'plat', ['#4a3a78', '#2a1c4c'])}</defs>`;
    return grad + ell(200, 690, 192, 9, '#0b0520', 'opacity=".55"') + etincelles + bobine(94) + bobine(306)
      + F('M128 250Q200 214 272 250z', u('fonte'), K2) + rond(200, 240, 13, u('laiton'), K2) + rond(200, 240, 6, '#8ff3ec') + rond(200, 240, 20, '#8ff3ec', 'opacity=".2"')
      + tableau + tablette + socle;
  }
  function art() {
    const h = des(3);
    const ciel_ = `<style>@media(max-width:700px){.in-mur{display:none}}</style><defs>${lg('in-soir', ['#1a1656', '#4c2c7c', '#a84f7a', '#ffab66'])}</defs><g class="in-mur">`
      + fois(20, (i) => L(`M0 ${250 + i * 22}H1600`, '#130a2c', 1.5, 'opacity=".22"'))
      + baie(40, 420, 260, 200) + baie(1270, 40, 290, 580)
      + fois(30, () => rond(60 + h() * 220, 450 + h() * 90, 1.3, '#fff', 'opacity=".6"') + rond(1290 + h() * 250, 80 + h() * 200, 1.3, '#fff', 'opacity=".6"'))
      + F('M40 620V566q70-26 130 4t130-14v64zM1270 620V556q80-32 150 0t140-16v80z', '#2a1248') + [[96, 500], [236, 522], [1342, 480], [1500, 500]].map(([x, y]) => L(`M${x - 22} 586L${x} ${y}L${x + 22} 586M${x - 15} 558h30M${x - 8} 532h16M${x - 20} ${y + 8}h40M${x - 14} ${y + 24}h28M${x - 15} 558L${x + 8} 532M${x + 15} 558L${x - 8} 532`, '#2a1248', 3)).join('')
      + lampe(860, 70) + lampe(1130, 70) + '</g>';
    const sol_ = defs('in-s') + `<defs>${lg('in-dalle', ['#4a2852', '#150a2c'])}</defs>`
      + R(0, 172, 1600, 90, 'url(#in-dalle)') + R(0, 172, 1600, 5, '#b9687a') + fois(23, (i) => L(`M${800 + (i - 11) * 76} 178L${800 + (i - 11) * 120} 260`, '#241040', 2.5))
      + lueur('in-n', 800, 220, 620, 60, '#ffd257', .18);
    const g = '<style>.d-intro .d-art .d-g,.d-intro .d-art .d-d{overflow:visible}@media(max-width:700px){.in-haut{display:none}}</style>'
      + defs('in-g') + '<g class="in-g" transform="translate(16 134) scale(.8)">' + lueur('in-h', 235, 268, 230, 300, '#ffb84d', .28) + turbine('in-g')
      + L('M340 356C396 370 416 420 416 540', '#120a2c', 24) + L('M340 356C396 370 416 420 416 540', '#ffc64a', 9) + R(380, 520, 76, 82, 'url(#in-gacier)', `rx="10" ${K}`) + rond(418, 560, 20, '#1a0f40', K) + rond(418, 560, 9, '#ffd257') + R(392, 602, 52, 44, '#2a1c5a', K) + R(378, 644, 80, 14, 'url(#in-gbrique)', `rx="4" ${K}`) + R(330, 338, 26, 36, '#6b55b0', `rx="6" ${K}`) + '</g>';
    const d = defs('in-d') + '<g class="in-d">' + lueur('in-p', 200, 300, 192, 300, '#ffb84d', .22) + pupitre('in-d') + '</g>';
    const tel = defs('in-t') + lueur('in-tp', 195, 150, 220, 170, '#b48cff', .4) + R(6, 282, 378, 8, '#8a4a62', 'rx="3"') + G(4, 63, turbine('in-t'), .33) + G(190, 2, pupitre('in-t'), .406);
    return ciel(defs('in-c') + etoiles(h, 60, 260) + ciel_) + sol(sol_) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['intro'] = { ...DECORS['intro'], art, fond: 'linear-gradient(#171448,#33205f 38%,#6e3470 68%,#a85866 86%,#3a1a3a)' };
})();
