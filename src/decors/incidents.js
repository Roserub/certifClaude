(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<style>.d-incidents .d-d{overflow:visible}@media(min-width:1500px) and (max-width:1699px){.inc-r{transform:translate(100px,175px) scale(.75)}.inc-m{transform:translate(0px,175px) scale(.75)}}@media(max-width:1499px){.inc-r{transform:translate(180px,315px) scale(.55)}.inc-m{transform:translate(0px,315px) scale(.55)}}@media(max-width:700px){.inc-pc{display:none}}</style><defs>${lg('inc-ar', ['#39465f', '#93a2bd', '#4a5874', '#1a2236'], 1)}${lg('inc-ja', ['#ffd84a', '#e59a14'])}${lg('inc-ve', ['#7af0c0', '#138a6a'])}<radialGradient id="inc-bt" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".45" stop-color="#e81f3c"/><stop offset="1" stop-color="#6a0418"/></radialGradient><pattern id="inc-ru" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="40" height="40" fill="#ffc83d"/><rect width="20" height="40" fill="#160a22"/></pattern>${halo('inc-r', '#ff2f4f', 0.65)}${halo('inc-c', '#5fd8ff', 0.4)}</defs>`;
  const trait = (e = 4) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const vis = (pts) => pts.map(([x, y]) => rond(x, y, 7, 'url(#inc-ar)', trait(2.5)) + L(`M${x - 3} ${y + 3}l6-6`, ENCRE, 2)).join('');
  /* La boucle d'apprentissage : la panne devient un test, une alerte, une action datée. */
  const boucle = () => {
    const p = (a, r = 104) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
    let s = rond(0, 0, 104, 'none', 'stroke="#2a3470" stroke-width="30"');
    [-90, 30, 150].forEach((a) => { const d = `M${p(a + 30)}A104 104 0 0 1 ${p(a + 88)}`; s += L(d, ENCRE, 22) + L(d, '#8fdcff', 12) + G(...p(a + 90), F('M-4-20L24 0L-4 20Z', '#8fdcff', trait()), 1, a + 180); });
    const ico = [L('M-17 1l12 13L18-14', '#7af0c0', 9), F('M0-22c-14 0-17 13-17 24l-6 10h46l-6-10c0-11-3-24-17-24Z', '#ffd84a', trait(2.5)) + rond(0, 19, 6, '#ffd84a'), R(-19, -16, 38, 36, '#fff3f3', `rx="5" ${trait(2.5)}`) + R(-19, -16, 38, 12, '#ff5c7a') + fois(6, (i) => R(-13 + (i % 3) * 10, 2 + Math.floor(i / 3) * 9, 6, 5, i === 4 ? '#e81f3c' : '#6a6a9a')) + L('M-9-21v9M9-21v9', '#fff3f3', 4)];
    [-90, 30, 150].forEach((a, i) => { const [x, y] = p(a); s += rond(x + 5, y + 7, 42, '#050314', 'opacity=".5"') + rond(x, y, 42, 'url(#inc-ar)', trait()) + rond(x, y, 33, '#14143a', trait(3)) + G(x, y, ico[i]); });
    return s + F('M0-34L32 24H-32Z', 'url(#inc-ja)', trait(5)) + R(-4, -16, 8, 22, ENCRE, 'rx="3"') + rond(0, 15, 5, ENCRE);
  };
  const coupe = () => ''
      + R(147, 120, 76, 26, 'url(#inc-ar)', `rx="5" ${trait()}`) + F('M152 120V90a33 36 0 0 1 66 0v30Z', 'url(#inc-bt)', trait()) + L('M166 112V90q2-16 16-20', '#ffd6d6', 6)
      + F('M312 146l24 18V498l-24 18Z', '#121a2c', trait()) + R(34, 144, 280, 372, 'url(#inc-ar)', `rx="16" ${trait(6)}`) + R(52, 162, 244, 336, '#242e48', `rx="10" ${trait(3)}`) + vis([[68, 178], [280, 178], [68, 482], [280, 482]])
      + rond(174, 308, 118, 'url(#inc-ru)', trait(5)) + rond(174, 308, 94, 'url(#inc-ja)', trait()) + rond(180, 320, 72, '#3a1808', 'opacity=".45"') + rond(174, 310, 72, '#8a0a20', trait(5)) + rond(174, 302, 66, 'url(#inc-bt)', trait(3))
      + `<ellipse cx="152" cy="274" rx="24" ry="14" fill="#fff" opacity=".5" transform="rotate(-35 152 274)"/>` + T(174, 318, 'STOP', 39, '#fff3f3', 'letter-spacing="2"')
      + R(92, 440, 164, 40, '#0d0a1e', `rx="8" ${trait()}`) + [['#ff3b52', 118], ['#4a4258', 174], ['#4a4258', 230]].map(([c, x]) => rond(x, 460, 11, c)).join('') + lueur('inc-v', 118, 460, 30, 30, '#ff3b52', .8);
  /* Le mât d'alerte : gyrophare, et le tableau du retour d'expérience. */
  function mat() {
    return `<ellipse cx="205" cy="668" rx="160" ry="20" fill="#050314" opacity=".6"/>`
      + F('M130 668L156 620H254L280 668Z', 'url(#inc-ar)', trait()) + R(182, 260, 46, 372, 'url(#inc-ar)', trait()) + fois(5, (i) => F(`M184 ${566 - i * 22}l42-14v10l-42 14Z`, 'url(#inc-ja)')) + R(170, 600, 70, 24, 'url(#inc-ar)', `rx="5" ${trait(3)}`)
      + F('M390-148L406-132V250L390 270Z', '#121a2c', trait()) + R(16, -166, 374, 436, 'url(#inc-ar)', `rx="20" ${trait(6)}`) + R(32, -150, 342, 404, '#161a3a', `rx="12" ${trait(3)}`) + vis([[44, -138], [362, -138], [44, 242], [362, 242]])
      + G(203, 72, boucle(), 1.28)
      + R(182, -206, 46, 42, 'url(#inc-ar)', trait()) + R(140, -232, 130, 30, 'url(#inc-ar)', `rx="7" ${trait()}`)
      + F('M204-250L-10-330V-220ZM206-250L410-330V-220Z', '#ff5c72', 'opacity=".17"')
      + F('M158-232V-282a47 50 0 0 1 94 0v50Z', 'url(#inc-bt)', trait(5)) + L('M176-244v-36q3-24 26-28', '#ffd6d6', 8) + L('M205-330v-22M140-316l-16-14M270-316l16-14', '#ff8090', 7);
  }
  /* Le dégât au fil des minutes : il monte, on coupe, il retombe. */
  const courbe = () => R(470, 190, 20, 46, 'url(#inc-ar)', trait(3)) + R(1110, 190, 20, 46, 'url(#inc-ar)', trait(3)) + R(430, 50, 740, 156, 'url(#inc-ar)', `rx="16" ${trait(5)}`) + R(444, 62, 712, 132, '#0d0a26', `rx="8" ${trait(3)}`)
    + fois(3, (i) => L(`M458 ${92 + i * 30}H1142`, '#5c6aa8', 1.5, 'opacity=".35"')) + fois(13, (i) => L(`M${484 + i * 54} 174v8`, '#8fa0d8', 3))
    + F('M464 176H590C660 172 700 150 742 122S800 82 822 80V176Z', '#ff2f4f', 'opacity=".28"') + L('M464 176H590C660 172 700 150 742 122S800 82 822 80', '#ff5c72', 7) + L('M822 80C850 150 880 172 940 175H1136', '#5cf0b8', 7)
    + L('M822 70V188', '#fff3dc', 4, 'stroke-dasharray="9 7"') + rond(822, 80, 16, '#e81f3c', trait()) + R(815, 73, 14, 14, '#fff3dc', 'rx="2"')
    + G(1060, 106, rond(0, 0, 24, '#0f5a40', trait(2.5)) + L('M-10 0l7 8 14-16', '#7af0c0', 6)) + G(520, 106, F('M0-24L24 18H-24Z', 'url(#inc-ja)', trait()) + R(-3, -10, 6, 15, ENCRE) + rond(0, 11, 3.5, ENCRE));
  function art() {
    const h = des(77);
    let loin = '', pres = '';
    for (let x = -20; x < 1600;) { const l = 46 + h() * 70, t = 20 + h() * 80; loin += R(x, 125 - t, l, t, '#1e1f52') + R(x, 125 - t, l, 3, '#4a4a96'); for (let i = 10; i < l - 10; i += 18) for (let j = 12; j < t - 6; j += 20) if (h() > .78) loin += R(x + i, 125 - t + j, 6, 8, '#ffd98a', 'opacity=".5"'); x += l + 3; }
    for (let x = -30; x < 1600; x += 60 + h() * 40) pres += R(x, 430 - h() * 110, 52 + h() * 30, 260, '#241a4e', 'opacity=".4"');
    const ciel1 = ciel(DEFS + etoiles(h, 70, 330) + pres + lueur('inc-l1', 100, 470, 360, 300, '#ff2f4f', .3) + lueur('inc-l2', 1430, 190, 330, 280, '#ff2f4f', .24));
    const sol1 = sol(DEFS + loin + R(0, 124, 1600, 136, '#181432') + R(0, 122, 1600, 6, '#6a6ab0') + fois(19, (i) => L(`M${i * 90} 128L${800 + (i * 90 - 800) * 1.6} 224`, '#2c2660', 1.5)) + lueur('inc-s', 170, 190, 330, 100, '#ff2f4f', .5) + lueur('inc-s2', 1420, 190, 300, 90, '#3f7bff', .4)
      + R(0, 224, 1600, 36, 'url(#inc-ru)') + R(0, 222, 1600, 4, ENCRE) + `<g class="inc-pc"><ellipse cx="800" cy="222" rx="400" ry="9" fill="#050314" opacity=".7"/>${courbe()}</g>`);
    const g1 = gauche(DEFS + lueur('inc-g', 180, 110, 220, 200, '#ff2f4f', .55) + '<g class="inc-m"><ellipse cx="175" cy="652" rx="190" ry="20" fill="#050314" opacity=".55"/>'
      + F('M180 92L-20 10V90ZM190 92L392 30V130Z', '#ff5c72', 'opacity=".18"') + coupe()
      + L('M108 516V560Q108 590 150 592', ENCRE, 26) + L('M108 516V560Q108 590 150 592', '#3f7bff', 16) + L('M250 616Q292 622 300 630Q308 640 332 638', ENCRE, 26) + L('M250 616Q292 622 300 630Q308 640 332 638', '#3f7bff', 16)
      + L('M152 592l18-4M152 592l16 10M248 616l-18-6M248 616l-16 10', '#ffb46a', 5) + L('M186 578l8-18M206 590l24-12M196 628l-6 20M214 626l14 16M180 606l-22 10', '#ffe9a0', 5)
      + R(326, 590, 58, 62, 'url(#inc-ar)', `rx="7" ${trait()}`) + [602, 616].map((y) => R(336, y, 38, 7, '#0d0a1e', 'rx="3"')).join('') + rond(342, 637, 7, '#0d0a1e') + rond(368, 638, 4, '#ff3b52') + '</g>');
    const d1 = droite(DEFS + `<g class="inc-r">${mat()}</g>`);
    const h1 = haut(DEFS + lueur('inc-t', 90, 130, 130, 140, '#ff2f4f', .5) + G(8, 16, coupe(), .5) + G(218, 102, mat(), .25) + G(0, 0, R(22, 270, 346, 8, '#6a6ab0', 'rx="3"')));
    return ciel1 + sol1 + g1 + d1 + h1;
  }
  DECORS['incidents'] = { ...DECORS['incidents'], art, fond: 'linear-gradient(#080a26,#1a1650 48%,#3c1640 80%,#0e0a1e)' };
})();
