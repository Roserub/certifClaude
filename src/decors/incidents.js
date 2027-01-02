(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<style>.d-incidents .d-d{overflow:visible}@media(max-width:700px){.inc-pc{display:none}}</style><defs>${lg('inc-ar', ['#39465f', '#93a2bd', '#4a5874', '#1a2236'], 1)}${lg('inc-ja', ['#ffd84a', '#e59a14'])}${lg('inc-ve', ['#7af0c0', '#138a6a'])}<radialGradient id="inc-bt" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".45" stop-color="#e81f3c"/><stop offset="1" stop-color="#6a0418"/></radialGradient><pattern id="inc-ru" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="40" height="40" fill="#ffc83d"/><rect width="20" height="40" fill="#160a22"/></pattern>${halo('inc-r', '#ff2f4f', 0.65)}${halo('inc-c', '#5fd8ff', 0.4)}</defs>`;
  const trait = (e = 4) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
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
  /* L'hélicoptère des secours du bâtiment de la ville, posé sur son héliport. Dessiné dans le repère du logo. */
  function helico() {
    const barre = (d, c, e) => L(d, ENCRE, e + 10) + L(d, c, e);
    const etoile = (x, y, c) => F(`M${x} ${y - 24}l7 16 17 1-13 12 4 18-15-9-15 9 4-18-13-12 17-1Z`, c);
    const coque = 'M226 418C226 345 280 296 370 296C420 296 458 310 488 347H642L634 390L496 452C480 500 430 520 370 520C280 520 226 490 226 418Z';
    return G(-69, -330, etoile(189, 150, '#ffff66') + etoile(546, 140, '#8ffcff')
      + F('M488 380L642 347L700 378L692 420L556 482C540 535 500 550 420 550C370 550 330 535 310 515Z', '#5c1a38', ct(4))
      + barre('M305 525L298 570M427 530V570', '#f0e4ff', 10) + barre('M244 571H498', '#f0e4ff', 13)
      + lueur('inc-hl', 370, 410, 230, 170, '#ff6f9f', .35) + F(coque, '#e8587a', `stroke="#ffa8c8" stroke-width="14" stroke-linejoin="round"`) + L(coque, ENCRE, 3)
      + F('M245 431C245 370 280 320 343 319V431Z', '#85fdff', ct(8))
      + [368, 433].map((x, i) => R(x, 343 + i * 6, 55, 76 - i * 4, i ? '#ffe9a8' : '#fffbe0', `rx="5" stroke="${ENCRE}" stroke-width="8"`)).join('')
      + F('M363 452H393V478H422V512H393V522H363V512H334V478H363Z', '#fff9c8', ct(8))
      /* la queue et son petit rotor */
      + F('M590 354L606 286L636 292L618 360Z', '#ffbfe0', ct(5)) + rond(637, 283, 25, 'none', `stroke="${ENCRE}" stroke-width="16"`) + rond(637, 283, 25, 'none', 'stroke="#fff3a8" stroke-width="7"') + rond(637, 283, 11, '#ff8fb8', ct(3))
      + barre('M371 232V297', '#ffe9a0', 13) + barre('M119 227H626', '#fffbc8', 13) + lueur('inc-hr', 371, 207, 44, 44, '#ff4f6d', .9) + rond(371, 207, 17, '#ff7f98', ct(5))
      /* le héliport orange et ses deux feux */
      + R(231, 606, 308, 42, '#ffa040', ct(5)) + [251, 518].map((x) => lueur(`inc-f${x}`, x, 627, 44, 44, '#ff4f6d', .9) + rond(x, 627, 17, '#ff9ab0', ct(7))).join('')
      + R(133, 642, 504, 22, '#9a52ae', ct(4)), .68);
  }
  /* Sous le héliport, le tableau du retour d'expérience : la boucle. */
  function mat() {
    return `<ellipse cx="200" cy="682" rx="150" ry="14" fill="#050314" opacity=".6"/>`
      + R(178, 560, 44, 112, 'url(#inc-ar)', trait()) + F('M130 682L156 646H244L270 682Z', 'url(#inc-ar)', trait())
      + F('M372 162L390 176V550L372 566Z', '#121a2c', trait()) + R(28, 138, 344, 430, 'url(#inc-ar)', `rx="20" ${trait(6)}`) + R(44, 154, 312, 398, '#161a3a', `rx="12" ${trait(3)}`) + vis([[56, 166], [344, 166], [56, 540], [344, 540]])
      + G(200, 372, boucle(), 1.04)
      + helico();
  }
  /* Le dégât au fil des minutes : il monte, on coupe, il retombe. */
  const courbe = () => R(470, 190, 20, 46, 'url(#inc-ar)', trait(3)) + R(1110, 190, 20, 46, 'url(#inc-ar)', trait(3)) + R(430, 50, 740, 156, 'url(#inc-ar)', `rx="16" ${trait(5)}`) + R(444, 62, 712, 132, '#0d0a26', `rx="8" ${trait(3)}`)
    + fois(3, (i) => L(`M458 ${92 + i * 30}H1142`, '#5c6aa8', 1.5, 'opacity=".35"')) + fois(13, (i) => L(`M${484 + i * 54} 174v8`, '#8fa0d8', 3))
    + F('M464 176H590C660 172 700 150 742 122S800 82 822 80V176Z', '#ff2f4f', 'opacity=".28"') + L('M464 176H590C660 172 700 150 742 122S800 82 822 80', '#ff5c72', 7) + L('M822 80C850 150 880 172 940 175H1136', '#5cf0b8', 7)
    + L('M822 70V188', '#fff3dc', 4, 'stroke-dasharray="9 7"') + rond(822, 80, 16, '#e81f3c', trait()) + R(815, 73, 14, 14, '#fff3dc', 'rx="2"')
    + G(1060, 106, rond(0, 0, 24, '#0f5a40', trait(2.5)) + L('M-10 0l7 8 14-16', '#7af0c0', 6)) + G(520, 106, F('M0-24L24 18H-24Z', 'url(#inc-ja)', trait()) + R(-3, -10, 6, 15, ENCRE) + rond(0, 11, 3.5, ENCRE));
  function art() {
    const h = des(77);
    let pres = '';
    for (let x = -30; x < 1600; x += 60 + h() * 40) pres += R(x, 430 - h() * 110, 52 + h() * 30, 260, '#241a4e', 'opacity=".4"');
    const ciel1 = ciel(DEFS + etoiles(h, 70, 330) + pres + lueur('inc-l1', 100, 470, 360, 300, '#ff2f4f', .3) + lueur('inc-l2', 1430, 190, 330, 280, '#ff2f4f', .24));
    const sol1 = sol(DEFS + R(0, 124, 1600, 136, '#181432') + R(0, 122, 1600, 6, '#6a6ab0') + fois(19, (i) => L(`M${i * 90} 128L${800 + (i * 90 - 800) * 1.6} 260`, '#2c2660', 1.5)) + lueur('inc-s', 170, 190, 330, 100, '#ff2f4f', .4) + lueur('inc-s2', 1420, 190, 300, 90, '#3f7bff', .35));
    const g1 = gauche(DEFS + lueur('inc-g', 180, 240, 220, 200, '#ff2f4f', .5) + '<g class="inc-m">' + G(70, 148, F('M180 92L-20 10V90ZM190 92L392 30V130Z', '#ff5c72', 'opacity=".18"') + coupe()
      + L('M108 516V560Q108 590 150 592', ENCRE, 26) + L('M108 516V560Q108 590 150 592', '#3f7bff', 16) + L('M250 616Q292 622 300 630Q308 640 332 638', ENCRE, 26) + L('M250 616Q292 622 300 630Q308 640 332 638', '#3f7bff', 16)
      + L('M152 592l18-4M152 592l16 10M248 616l-18-6M248 616l-16 10', '#ffb46a', 5) + L('M186 578l8-18M206 590l24-12M196 628l-6 20M214 626l14 16M180 606l-22 10', '#ffe9a0', 5)
      + R(326, 590, 58, 62, 'url(#inc-ar)', `rx="7" ${trait()}`) + [602, 616].map((y) => R(336, y, 38, 7, '#0d0a1e', 'rx="3"')).join('') + rond(342, 637, 7, '#0d0a1e') + rond(368, 638, 4, '#ff3b52'), .68) + G(-223, 567, courbe(), .52) + '</g>');
    const d1 = droite(DEFS + `<g class="inc-r">${mat()}</g>`);
    const h1 = haut(DEFS + lueur('inc-t', 90, 130, 130, 140, '#ff2f4f', .5) + G(0, 16, coupe(), .5) + G(206, 96, mat(), .29) + R(22, 292, 346, 7, '#6a6ab0', 'rx="3"'));
    return ciel1 + sol1 + g1 + d1 + h1;
  }
  DECORS['incidents'] = { ...DECORS['incidents'], art, fond: 'linear-gradient(#080a26,#1a1650 48%,#3c1640 80%,#0e0a1e)' };
})();
