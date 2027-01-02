(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<style>@media(max-width:700px){.inc-pc{display:none}}</style><defs>${lg('inc-ar', ['#39465f', '#93a2bd', '#4a5874', '#1a2236'], 1)}${lg('inc-ja', ['#ffd84a', '#e59a14'])}${lg('inc-ve', ['#7af0c0', '#138a6a'])}<radialGradient id="inc-bt" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".45" stop-color="#e81f3c"/><stop offset="1" stop-color="#6a0418"/></radialGradient><pattern id="inc-ru" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="40" height="40" fill="#ffc83d"/><rect width="20" height="40" fill="#160a22"/></pattern>${halo('inc-r', '#ff2f4f', 0.65)}${halo('inc-c', '#5fd8ff', 0.4)}</defs>`;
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
  /* L'hélicoptère des secours en vol, nez vers l'incident. Dessiné dans la colonne : x 10..390, y 14..224. */
  function helico() {
    const hd = `<defs>${lg('inc-co', ['#ff8a86', '#e0304a', '#8a0c2c'])}${lg('inc-bl', ['#ffffff', '#d6dcf2', '#8a92bc'])}${lg('inc-vi', ['#e6fbff', '#6fc4e8', '#1c4478'])}${lg('inc-pa', ['#eef2ff', '#8a96bc', '#3a4366'])}</defs>`;
    const tube = (d, e) => L(d, ENCRE, e + 4) + L(d, '#aab4d4', e) + L(d, '#fff', 1.2, 'opacity=".55"');
    const pale = (d) => F(d, 'url(#inc-pa)', trait(2.5));
    const coque = 'M50 146C50 108 90 78 148 76C196 74 236 88 252 112C262 126 262 142 250 158C232 180 196 190 148 190C94 190 50 176 50 146Z';
    const queue = 'M236 108L352 106 362 116 352 126 244 162Z';
    return hd
      /* le faisceau du projecteur, vers la gauche */
      + F('M84 184L14 250H92L104 188Z', '#fff3c0', 'opacity=".12"')
      /* patins */
      + tube('M106 184L92 212M192 184L208 212', 5) + tube('M62 204Q68 214 84 214H236', 7)
      /* poutre de queue, empennage, rotor anticouple */
      + F('M340 112L370 62H384L372 120 380 152H368L346 124Z', 'url(#inc-co)', trait(3)) + F(queue, 'url(#inc-co)', trait(3)) + L('M250 112L350 110', '#ffc4be', 2.5) + L('M252 140L346 121', '#fff', 5, 'opacity=".85"')
      + F('M304 130h34l8 8h-34z', 'url(#inc-co)', trait(2.5))
      + rond(364, 104, 27, '#dfe6ff', 'opacity=".16"') + rond(364, 104, 27, 'none', 'stroke="#dfe6ff" stroke-width="1.5" opacity=".5"') + pale('M364 104L356 80Q362 74 368 79ZM364 104L372 128Q366 134 360 129Z') + rond(364, 104, 6, 'url(#inc-ar)', trait(2.5))
      /* cellule : volume rouge, ventre blanc, reflets */
      + F(coque, 'url(#inc-co)', trait(3.5))
      + F('M52 154C58 178 98 190 148 190C196 190 232 180 250 158L256 142C216 158 110 164 52 154Z', 'url(#inc-bl)', trait(2.5))
      + L('M54 148C110 158 206 154 256 136', '#ffd84a', 4) + L('M132 82C190 78 230 92 246 112', '#ffd0ca', 4, 'opacity=".7"')
      /* verrière et porte */
      + F('M58 138C62 108 92 86 138 82V140C110 146 80 145 58 138Z', 'url(#inc-vi)', trait(3)) + L('M92 96V145M60 128Q96 134 138 126', '#33406a', 3) + L('M68 124Q80 102 108 92', '#fff', 4, 'opacity=".8"') + L('M102 138l22-34', '#fff', 2, 'opacity=".45"')
      + R(148, 90, 66, 90, 'none', `rx="12" ${trait(2.5)}`) + R(156, 98, 24, 30, 'url(#inc-vi)', `rx="7" ${trait(2.5)}`) + R(185, 98, 22, 30, 'url(#inc-vi)', `rx="7" ${trait(2.5)}`) + L('M160 112l10-9M189 112l9-9', '#fff', 2, 'opacity=".75"')
      + rond(181, 150, 17, '#fff', trait(2)) + F('M176 139h10v6h6v10h-6v6h-10v-6h-6v-10h6Z', '#e81f3c') + R(199, 135, 10, 4, '#ffd6d0', 'rx="2"')
      + fois(9, (i) => rond(226 + (i % 3) * 7, 128 + Math.floor(i / 3) * 6, 0.1, ENCRE)) + L('M222 130l20-4M222 138l20-4M222 146l18-4', '#6a0a22', 3)
      /* capot moteur, mât, rotor principal */
      + F('M118 80Q128 56 156 54H206Q236 62 244 100Q206 82 118 80Z', 'url(#inc-co)', trait(3)) + L('M140 64Q170 56 206 61', '#ffc4be', 3) + L('M204 70l18 8M200 76l18 8', '#5a0a20', 3) + rond(232, 88, 5, '#2a1430', trait(2))
      + R(163, 36, 14, 20, 'url(#inc-ar)', trait(2.5)) + `<ellipse cx="190" cy="34" rx="180" ry="17" fill="#dfe6ff" opacity=".1"/>` + L('M24 40Q60 52 150 51', '#dfe6ff', 2, 'opacity=".35"') + L('M232 17Q340 20 362 30', '#dfe6ff', 2, 'opacity=".35"')
      + pale('M164 34L16 39Q10 44 18 47L164 41Z') + pale('M176 31L370 22Q378 25 372 31L176 39Z') + L('M20 41L34 40M356 25l14-1', '#ff5c5c', 5) + R(154, 29, 32, 13, 'url(#inc-ar)', `rx="6" ${trait(2.5)}`) + rond(170, 27, 6, 'url(#inc-ar)', trait(2.5))
      /* feux */
      + lueur('inc-hr', 380, 62, 14, 14, '#ff4f6d', .9) + rond(378, 62, 4, '#ff9ab0') + rond(94, 186, 7, '#fff8d0', trait(2.5)) + lueur('inc-hl', 94, 187, 18, 18, '#fff3c0', .8);
  }
  /* Sous l'hélicoptère, le tableau du retour d'expérience : la boucle, sur son pied. */
  function mat() {
    return `<ellipse cx="200" cy="682" rx="150" ry="10" fill="#050314" opacity=".6"/>`
      + R(178, 614, 44, 58, 'url(#inc-ar)', trait()) + F('M130 682L156 658H244L270 682Z', 'url(#inc-ar)', trait())
      + G(24, 120, F('M372 162L390 176V550L372 566Z', '#121a2c', trait()) + R(28, 138, 344, 430, 'url(#inc-ar)', `rx="20" ${trait(6)}`) + R(44, 154, 312, 398, '#161a3a', `rx="12" ${trait(3)}`) + vis([[56, 166], [344, 166], [56, 540], [344, 540]])
        + G(200, 352, boucle(), 1.04), .88)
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
    const g1 = gauche(DEFS + lueur('inc-g', 180, 300, 170, 140, '#ff2f4f', .5) + '<g class="inc-m">' + G(82, 186, F('M180 92L-20 10V90ZM190 92L392 30V130Z', '#ff5c72', 'opacity=".18"') + coupe()
      + L('M108 516V560Q108 590 150 592', ENCRE, 26) + L('M108 516V560Q108 590 150 592', '#3f7bff', 16) + L('M250 616Q292 622 300 630Q308 640 332 638', ENCRE, 26) + L('M250 616Q292 622 300 630Q308 640 332 638', '#3f7bff', 16)
      + L('M152 592l18-4M152 592l16 10M248 616l-18-6M248 616l-16 10', '#ffb46a', 5) + L('M186 578l8-18M206 590l24-12M196 628l-6 20M214 626l14 16M180 606l-22 10', '#ffe9a0', 5)
      + R(326, 590, 58, 62, 'url(#inc-ar)', `rx="7" ${trait()}`) + [602, 616].map((y) => R(336, y, 38, 7, '#0d0a1e', 'rx="3"')).join('') + rond(342, 637, 7, '#0d0a1e') + rond(368, 638, 4, '#ff3b52'), .64) + G(-178, 580, courbe(), .46) + '</g>');
    const d1 = droite(DEFS + `<g class="inc-r">${mat()}</g>`);
    const h1 = haut(DEFS + lueur('inc-t', 90, 130, 130, 140, '#ff2f4f', .5) + G(0, 16, coupe(), .5) + G(222, 32, mat(), .38) + R(22, 292, 346, 7, '#6a6ab0', 'rx="3"'));
    return ciel1 + sol1 + g1 + d1 + h1;
  }
  DECORS['incidents'] = { ...DECORS['incidents'], art, fond: 'linear-gradient(#080a26,#1a1650 48%,#3c1640 80%,#0e0a1e)' };
})();
