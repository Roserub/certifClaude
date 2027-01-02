/* La centrale écrit : la turbine (le modèle) pousse les mots un à un ; le grand panneau montre comment le suivant est choisi. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const K = `stroke="${ENCRE}" stroke-width="3"`;
  const defs = (p) => `<defs>${lg(p + 'acier', ['#d6c6ff', '#8a6ddc', '#46308c', '#25184f'], 1)}${lg(p + 'pale', ['#efe6ff', '#8f74e0', '#3a2478'])}${lg(p + 'brique', ['#d28c72', '#8c4854', '#452038'])}${lg(p + 'or', ['#fff3b8', '#ffc64a', '#c4701c'])}${lg(p + 'pan', ['#2d1d60', '#120a2e'])}${lg(p + 'creme', ['#fffaf0', '#ead6cc'])}${lg(p + 'fer', ['#6b55b0', '#2a1c5a'], 1)}<radialGradient id="${p}coeur"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffd257"/><stop offset=".75" stop-color="#e0702c"/><stop offset="1" stop-color="#611f3c"/></radialGradient></defs>`;
  const rivets = (pts) => pts.map(([x, y]) => rond(x, y, 5, '#efe6ff', K)).join('');
  /* Une poutrelle en treillis. */
  const pilier = (p, x, y, h) => R(x - 17, y, 7, h, `url(#${p}fer)`, K) + R(x + 10, y, 7, h, `url(#${p}fer)`, K) + fois(Math.floor(h / 30), (i) => L(`M${x - 10} ${y + i * 30}L${x + 10} ${y + i * 30 + 30}M${x - 10} ${y + i * 30}h20`, '#7c66c4', 3));
  /* Le panneau : 420 x 460, origine en haut à gauche. */
  function panneau(p) {
    const ligne = (y, mot, pc, c) => T(68, y + 10, mot, 32, '#fff3e2') + R(122, y - 17, 190, 34, '#090520', 'rx="8"') + R(125, y - 14, 184 * pc / 72, 28, c, 'rx="6"') + R(129, y - 11, Math.max(2, 184 * pc / 72 - 8), 7, '#fff', 'rx="3" opacity=".35"') + T(356, y + 9, pc + '%', 27, '#d8c8ff');
    return R(12, 16, 420, 440, '#0b0520', 'rx="26" opacity=".45"') + R(0, 0, 420, 440, `url(#${p}acier)`, `rx="26" ${K}`) + R(20, 20, 380, 400, `url(#${p}pan)`, `rx="14" ${K}`)
      + R(26, 26, 368, 5, '#fff', 'rx="2" opacity=".14"')
      + T(153, 93, 'Le ciel est', 44, '#fff3e2') + R(288, 52, 86, 55, '#ffc64a', 'rx="9" opacity=".12"') + R(288, 52, 86, 55, 'none', 'rx="9" stroke="#ffd257" stroke-width="4" stroke-dasharray="11 8"') + T(331, 93, '?', 40, '#ffd257')
      + L('M40 130H380', '#7a62c4', 3)
      + R(32, 150, 356, 62, '#ffc64a', 'rx="12" opacity=".14"') + ligne(181, 'bleu', 72, `url(#${p}or)`) + ligne(251, 'gris', 18, '#b29af2') + ligne(315, 'noir', 6, '#7d65c2') + ligne(379, 'vert', 3, '#5b4a9c')
      + rivets([[12, 12], [408, 12], [12, 428], [408, 428]]);
  }
  function turbine(p) {
    const u = (n) => `url(#${p}${n})`;
    const pales = (n, r, dec) => fois(n, (i) => G(0, 0, F(`M-9-36C-26-${r * .55}-20-${r * .85} 7-${r}C19-${r * .8} 19-${r * .5} 9-36z`, u('pale'), K), 1, i * 360 / n + dec));
    return `<ellipse cx="190" cy="668" rx="210" ry="16" fill="#0b0520" opacity=".55"/>`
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
  const tuile = (p, x, y, mot, l, h, allume) => R(x + 7, y + 9, l, h, '#0b0520', 'rx="11" opacity=".45"') + R(x, y + 5, l, h, allume ? '#a25a14' : '#b99a98', 'rx="11"') + R(x, y, l, h, `url(#${p}${allume ? 'or' : 'creme'})`, `rx="11" ${K}`) + T(x + l / 2, y + h * .7, mot, h * .58, '#28144c');
  /* Une grande baie cintrée de la salle des machines, sur le crépuscule. */
  const baie = (x, y, l, h) => F(`M${x - 14} ${y + h}V${y + l / 2}a${l / 2 + 14} ${l / 2 + 14} 0 0 1 ${l + 28} 0V${y + h}z`, '#4a2552', 'opacity=".9"') + F(`M${x} ${y + h}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + h}z`, 'url(#in-soir)')
    + L(`M${x + l / 2} ${y}V${y + h}M${x + l / 4} ${y + 12}V${y + h}M${x + l * .75} ${y + 12}V${y + h}M${x} ${y + l / 2}H${x + l}M${x} ${y + l / 2 + 110}H${x + l}M${x} ${y + l / 2 + 220}H${x + l}`, '#2c1540', 6) + R(x - 22, y + h, l + 44, 16, '#8a4a62', K);
  const lampe = (x, y) => L(`M${x} 0V${y}`, '#150a2c', 4) + F(`M${x - 34} ${y + 24}Q${x - 30} ${y} ${x} ${y - 2}Q${x + 30} ${y} ${x + 34} ${y + 24}z`, '#2f8f86', K) + `<ellipse cx="${x}" cy="${y + 24}" rx="26" ry="6" fill="#fff0b8"/>` + F(`M${x - 24} ${y + 26}L${x - 100} ${y + 260}H${x + 100}L${x + 24} ${y + 26}z`, '#ffd98a', 'opacity=".07"') + lueur('in-la' + x, x, y + 30, 70, 55, '#ffd98a', .45);
  /* Le signe du bâtiment : les deux cheminées rayées, l'éclair dans son rond de néon, l'enseigne INTRO. */
  function signe(p) {
    const chem = (x, y, l) => F(`M${x - l / 2 + 7} ${y}h${l - 14}L${x + l / 2} 400H${x - l / 2}z`, `url(#${p}acier)`, K)
      + [34, 100].map((d) => F(`M${x - l / 2 + 7 - d * .02} ${y + d}h${l - 14 + d * .04}l2 40h${-(l - 10 + d * .04)}z`, '#ff5c8a', K)).join('')
      + R(x - l / 2 - 2, y - 14, l + 4, 16, '#9a4aa0', `rx="4" ${K}`) + rond(x, y - 20, 13, '#ff8ab0', K) + rond(x, y - 20, 28, '#ff8ab0', 'opacity=".22"') + L(`M${x} ${y - 36}q-22-16 0-30t0-30`, '#a592ee', 8);
    return chem(248, 80, 70) + chem(345, 160, 62)
      + R(18, 240, 170, 160, `url(#${p}acier)`, K)
      + rond(103, 192, 103, '#150a22', K) + rond(103, 192, 88, 'none', 'stroke="#ff9fef" stroke-width="10"') + F('M126 112L62 210H102L80 276L150 170H108Z', '#fff45c', K)
      + F('M6 398L70 362V398L150 362V398L230 362V398L310 362V398z', '#8a6ddc', K)
      + R(6, 394, 384, 126, `url(#${p}brique)`, `rx="6" ${K}`)
      + R(74, 416, 250, 82, '#150a22', `rx="6" ${K}`) + R(84, 425, 230, 64, 'none', 'stroke="#ff9fef" stroke-width="5" rx="3"') + T(199, 478, 'INTRO', 58, '#fff3b0', 'letter-spacing="3"');
  }
  function art() {
    const h = des(3);
    const ciel_ = `<style>@media(max-width:700px){.in-mur{display:none}}</style><defs>${lg('in-soir', ['#1a1656', '#4c2c7c', '#a84f7a', '#ffab66'])}</defs><g class="in-mur">`
      + fois(20, (i) => L(`M0 ${250 + i * 22}H1600`, '#130a2c', 1.5, 'opacity=".22"'))
      + baie(40, 420, 260, 200) + baie(1270, 40, 290, 580)
      + fois(30, () => rond(60 + h() * 220, 450 + h() * 90, 1.3, '#fff', 'opacity=".6"') + rond(1290 + h() * 250, 80 + h() * 200, 1.3, '#fff', 'opacity=".6"'))
      + F('M40 620V550l50-6v-50h14v48l60-8 40-40 40 40 96 8v78zM1270 620V540l70-14v-70h16v68l60-6 30-30 30 32 84 10v90z', '#2a1248')
      + lampe(860, 70) + lampe(1130, 70) + '</g>';
    const sol_ = defs('in-s') + `<defs>${lg('in-dalle', ['#4a2852', '#150a2c'])}</defs>`
      + R(0, 172, 1600, 90, 'url(#in-dalle)') + R(0, 172, 1600, 5, '#b9687a') + fois(23, (i) => L(`M${800 + (i - 11) * 76} 178L${800 + (i - 11) * 120} 260`, '#241040', 2.5))
      + lueur('in-n', 800, 220, 620, 60, '#ffd257', .18);
    const g = '<style>.d-intro .d-art .d-g,.d-intro .d-art .d-d{overflow:visible}@media(max-width:700px){.in-haut{display:none}}</style>'
      + defs('in-g') + '<g class="in-g" transform="translate(0 134) scale(.8)">' + lueur('in-h', 184, 268, 300, 300, '#ffb84d', .28) + turbine('in-g')
      + L('M340 356C396 370 416 420 416 540', '#120a2c', 24) + L('M340 356C396 370 416 420 416 540', '#ffc64a', 9) + R(380, 520, 76, 82, 'url(#in-gacier)', `rx="10" ${K}`) + rond(418, 560, 20, '#1a0f40', K) + rond(418, 560, 9, '#ffd257') + R(392, 602, 52, 44, '#2a1c5a', K) + R(378, 644, 80, 14, 'url(#in-gbrique)', `rx="4" ${K}`) + R(330, 338, 26, 36, '#6b55b0', `rx="6" ${K}`) + '</g>';
    const d = defs('in-d') + '<g class="in-d">' + lueur('in-p', 200, -40, 300, 300, '#ff9fd0', .28) + `<ellipse cx="200" cy="678" rx="220" ry="14" fill="#0b0520" opacity=".5"/>`
      + G(45, -192, signe('in-d'), .8)
      + [90, 310].map((x) => pilier('in-d', x, 560, 100)).join('') + R(20, 654, 360, 22, 'url(#in-dbrique)', `rx="6" ${K}`)
      + G(38, 248, panneau('in-d'), .77) + '</g>';
    const tel = defs('in-t') + lueur('in-tp', 195, 150, 220, 170, '#b48cff', .4) + R(6, 262, 378, 8, '#8a4a62', 'rx="3"') + G(8, 40, signe('in-t'), .42) + G(190, 56, panneau('in-t'), .46);
    return ciel(defs('in-c') + etoiles(h, 60, 260) + ciel_) + sol(sol_) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['intro'] = { ...DECORS['intro'], art, fond: 'linear-gradient(#171448,#33205f 38%,#6e3470 68%,#a85866 86%,#3a1a3a)' };
})();
