(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="arv-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<defs>${lg('j', ['#ffe39a', '#e39a2c', '#8a4a10'])}${lg('ac', ['#46557a', '#f2f7ff', '#93a3c4', '#2f3a5c'], 1)}${lg('br', ['#e88458', '#a8422a', '#601e16'])}${lg('tu', ['#b8e6ff', '#3d7fc4', '#102f60'])}${lg('ro', ['#ffb09a', '#e8384f', '#7a0f24'])}${lg('so', ['#6a4436', '#1f1018'])}${lg('or', ['#fff2b0', '#e0a22e', '#8a5a12'])}${lg('fonte', ['#6674a8', '#333d6c', '#1a2044'])}${lg('arc', ['#dfe8ff', '#8d9cc4', '#48567e'])}${lg('bleu', ['#2f6ab4', '#17407c'])}</defs>`;
  const ct = (e = 2.500) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* Le banc d'essai : une arche d'acier riveté sous la presse hydraulique, fendue à un seul endroit, le manomètre dans le rouge. */
  function banc() {
    const rivet = (x, y, r = 4) => rond(x, y, r, '#6a769c', `stroke="${ENCRE}" stroke-width="1.200"`) + rond(x - r * 0.3, y - r * 0.35, r * 0.34, '#fff');
    const pt = (a, c, b, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * c + t * t * b;
    const arche = 'M44 640Q200 310 356 640H300Q200 428 100 640Z';
    const colonne = (x) => R(x, 196, 30, 466, 'url(#arv-fonte)', `${ct(3)}`) + L(`M${x + 8} 226V652`, '#b7c6f0', 2.500, 'opacity=".5"') + [240, 330, 420, 510, 600].map((y) => rivet(x + 20, y, 3.500)).join('')
      + R(x - 6, 228, 42, 18, 'url(#arv-ac)', `rx="3" ${ct()}`) + R(x - 6, 636, 42, 26, 'url(#arv-ac)', `rx="3" ${ct()}`);
    let s = lueur('arv-halo', 200, 440, 188, 260, '#ffb46a', 0.2) + `<ellipse cx="200" cy="688" rx="188" ry="9" fill="#080410" opacity=".6"/>`
      + colonne(18) + colonne(352)
      /* le bâti */
      + R(8, 660, 384, 28, 'url(#arv-fonte)', `rx="4" ${ct(3.500)}`) + L('M14 665H386', '#c8d6ff', 2, 'opacity=".7"') + [30, 80, 140, 200, 260, 320, 370].map((x) => rivet(x, 678)).join('')
      /* la traverse */
      + R(8, 150, 384, 66, 'url(#arv-fonte)', `rx="8" ${ct(3.500)}`) + L('M16 156H384', '#c8d6ff', 2.500, 'opacity=".75"') + R(150, 170, 100, 28, 'url(#arv-j)', `rx="4" ${ct(2)}`) + L('M164 180H236M176 189H224', '#8a4a10', 3) + [66, 96, 126, 274, 304, 334].map((x) => rivet(x, 184)).join('') + [24, 40, 360, 376].map((x) => rivet(x, 170) + rivet(x, 200)).join('')
      /* le vérin, sa tige chromée et le plateau */
      + R(156, 216, 88, 94, 'url(#arv-fonte)', `rx="8" ${ct(3)}`) + R(148, 216, 104, 14, 'url(#arv-j)', `rx="4" ${ct()}`) + R(148, 298, 104, 18, 'url(#arv-j)', `rx="4" ${ct()}`) + L('M170 236V292', '#c8d6ff', 3, 'opacity=".55"')
      + R(177, 316, 46, 112, 'url(#arv-ac)', `${ct(3)}`) + R(164, 420, 72, 18, 'url(#arv-fonte)', `rx="4" ${ct()}`)
      + F('M130 438H270L262 476H138Z', 'url(#arv-ac)', ct(3)) + L('M136 443H264', '#fff', 2.500) + [150, 250].map((x) => rivet(x, 458)).join('')
      /* les sommiers de l'arche */
      + [[34, 112], [288, 366]].map(([a, b]) => F(`M${a} 660L${a + 8} 636H${b - 8}L${b} 660Z`, 'url(#arv-j)', ct(2.500))).join('')
      /* l'arche : tôle rivetée, semelles en haut et en bas */
      + F(arche, 'url(#arv-arc)', ct(3.500)) + L('M48 636Q200 320 352 636', '#f4f8ff', 3) + L('M62 638Q200 350 338 638M90 638Q200 400 310 638', '#2f3a5c', 2.500)
      + fois(15, (i) => { const t = (i + 0.5) / 15; return (i === 10 ? '' : rivet(pt(54, 200, 346, t), pt(638, 334, 638, t), 4) + rivet(pt(92, 200, 308, t), pt(639, 414, 639, t), 3.500)); })
      + [0.16, 0.34, 0.5, 0.84].map((t) => L(`M${pt(62, 200, 338, t)} ${pt(638, 350, 638, t)}L${pt(90, 200, 310, t)} ${pt(638, 400, 638, t)}`, '#5d6c98', 4))
      /* la fissure : l'acier ouvert, le métal rougi tout autour */
      + lueur('arv-feu', 268, 530, 80, 72, '#ff3a4a', 0.95)
      + F('M259 494L266 512L261 518L273 534L269 541L283 568L292 578L279 567L261 543L265 536L252 521L258 514L253 499Z', '#14061a', `stroke="#ff6a3a" stroke-width="3" stroke-linejoin="round"`)
      + L('M257 501L259 513L256 520L268 536L265 542L276 558', '#ffd98a', 1.800)
      + L('M261 518L246 524L238 536M269 540L286 537L294 528M266 512L277 507', ENCRE, 2.200)
      + [[296, 508, 2.500], [308, 530, 1.800], [290, 486, 2], [238, 556, 1.800]].map(([x, y, r]) => rond(x, y, r, '#ffb45c')).join('')
      /* le manomètre en laiton et son flexible */
      + L('M244 262C272 262 262 352 288 352', ENCRE, 13) + L('M244 262C272 262 262 352 288 352', '#3c4468', 8) + R(306, 380, 18, 20, 'url(#arv-j)', `${ct(2)}`)
      + rond(315, 336, 52, 'url(#arv-or)', ct(3.500)) + rond(315, 336, 43, '#8a5a12') + rond(315, 336, 39, '#fff4da', ct(1.500))
      + L('M340 315A33 33 0 0 1 343 353', '#e8384f', 7)
      + fois(11, (i) => { const a = (135 + i * 27) * Math.PI / 180; return L(`M${315 + Math.cos(a) * 30} ${336 + Math.sin(a) * 30}L${315 + Math.cos(a) * 35} ${336 + Math.sin(a) * 35}`, ENCRE, i % 5 ? 1.500 : 3); })
      + L('M307 340L344 329', '#c8243c', 3.500) + rond(315, 336, 6, 'url(#arv-j)', ct(1.500)) + L('M283 318q8-20 30-24', '#fff', 3, 'opacity=".85"')
      + [0, 1, 2, 3].map((i) => { const a = (45 + i * 90) * Math.PI / 180; return rond(315 + Math.cos(a) * 47.500, 336 + Math.sin(a) * 47.500, 2.500, '#5a3a0a'); }).join('');
    return s;
  }
  /* Le plan bleu de l'arche, punaisé au mur. */
  function plan() {
    const t = (d, e = 1.500, o = 0.85) => L(d, '#d6e6ff', e, `opacity="${o}"`);
    return R(1262, 68, 220, 170, '#080c22', 'opacity=".4" rx="3"') + R(1254, 60, 220, 170, 'url(#arv-bleu)', `rx="3" ${ct(3)}`)
      + G(0, -12, t('M1274 72V242M1254 92H1474M1254 132H1474M1254 172H1474M1254 212H1474M1314 72V242M1354 72V242M1394 72V242M1434 72V242', 1, 0.14)
      + t('M1282 198Q1364 66 1446 198M1304 198Q1364 104 1424 198M1270 198H1458', 2.500) + fois(7, (i) => { const u = (i + 1) / 8; return t(`M${1282 + 164 * u} ${198 - 264 * u * (1 - u)}V198`, 1.200, 0.6); })
      + t('M1282 216H1446M1282 210v12M1446 210v12M1364 132V96M1358 102l6-8 6 8', 1.500, 0.7) + rond(1406, 146, 13, 'none', 'stroke="#ff9aa8" stroke-width="2.500"')
      + [1264, 1464].map((x) => rond(x, 82, 5.500, '#e8384f', ct(1.500))).join(''));
  }
  /* La balance : ce que l'option rapporte contre ce qu'elle coûte. */
  function balance() {
    const plateau = (x, y, q) => L(`M${x} ${y - 138}L${x - 62} ${y}M${x} ${y - 138}L${x + 62} ${y}M${x} ${y - 138}V${y - 6}`, '#cfdcf8', 2) + rond(x, y - 138, 7, 'url(#arv-j)', ct(2))
      + (q ? [0, 1, 2].map((c) => fois([6, 9, 4][c], (i) => { const cx = x - 36 + c * 36, cy = y - 3 - i * 9; return `<path d="M${cx - 18} ${cy}v7a18 6 0 0 0 36 0v-7Z" fill="url(#arv-or)" ${ct(1.400)}/><ellipse cx="${cx}" cy="${cy}" rx="18" ry="6" fill="#ffe89a" ${ct(1.400)}/>`; })).join('')
        : R(x - 34, y - 38, 68, 38, 'url(#arv-br)', `rx="3" ${ct()}`) + L(`M${x - 34} ${y - 19}h68M${x} ${y - 38}v19M${x - 18} ${y - 19}v19M${x + 18} ${y - 19}v19`, '#3a100c', 2))
      + F(`M${x - 72} ${y}h144q-10 34-72 34t-72-34Z`, 'url(#arv-ac)', ct()) + L(`M${x - 66} ${y + 3}h132`, '#fff', 2);
    return lueur('arv-b', 200, 400, 180, 220, '#ffd58a', 0.2) + `<ellipse cx="200" cy="650" rx="150" ry="13" fill="#080410" opacity=".55"/>`
      + F('M110 646q8-40 56-46h68q48 6 56 46Z', 'url(#arv-j)', ct()) + R(94, 636, 212, 14, 'url(#arv-br)', `rx="5" ${ct()}`)
      + F('M186 600L192 190h16L214 600Z', 'url(#arv-j)', ct()) + L('M196 210V580', '#fff3c0', 2.500, 'opacity=".7"') + R(176, 560, 48, 14, 'url(#arv-ac)', `rx="6" ${ct()}`)
      + G(200, 180, F('M-128-22L128 14l-2 12L-130-10Z', 'url(#arv-j)', ct()) + L('M-124-19L124 16', '#fff3c0', 2, 'opacity=".7"'))
      + rond(200, 178, 19, 'url(#arv-ac)', ct()) + rond(200, 178, 7, 'url(#arv-j)', ct(1.500)) + F('M193 162L200 124l7 38Z', 'url(#arv-j)', ct(2))
      + plateau(74, 300, 0) + plateau(326, 358, 1);
  }
  function art() {
    const h = des(19);
    const quad = `<g fill="none" stroke="#a9ccff" stroke-width="1.500" opacity=".06">${fois(21, (i) => `<path d="M${i * 80} 0V640"/>`)}${fois(8, (i) => `<path d="M0 ${i * 80 + 30}H1600"/>`)}</g>`;
    return ciel(DEFS + quad + etoiles(h, 40, 220, '#cfe0ff') + G(0, 0, plan()))
      + sol(DEFS + R(0, 124, 1600, 136, 'url(#arv-so)') + L('M0 125H1600', '#d9925a', 3))
      + gauche(DEFS + `<g class="arv-g">${G(380 - 398 * 0.82, 686 - 660 * 0.82, balance(), 0.82)}</g>`)
      + droite(DEFS + `<g class="arv-d">${banc()}</g>`)
      + haut(DEFS + G(8, 24, banc(), 0.39).replace(/id="arv-/g, 'id="arv-t-').replace(/url\(#arv-(halo|feu)\)/g, 'url(#arv-t-$1)') + G(192, -8, balance(), 0.47));
  }
  DECORS['architecture-valeur'] = { ...DECORS['architecture-valeur'], art, fond: 'linear-gradient(#0a1c40,#163a6e 48%,#6a4a6e 80%,#2a1420)' };
})();
