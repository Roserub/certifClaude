/* Découverte progressive : la salle d'archives. À gauche un seul tiroir ouvert sur sa fiche ; à droite la table où l'on a tout sorti. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${lg('dp-bois', ['#c98d52', '#955a30', '#5d331d'])}${lg('dp-flanc', ['#6e3f24', '#331a10'], 1, 0)}${lg('dp-dessus', ['#e3b177', '#a8703f'])}${lg('dp-or', ['#fff3bd', '#d9a845', '#7c5216'])}${lg('dp-pap', ['#fffaea', '#eadbb4'])}${lg('dp-mur', ['#1c5044', '#0e2e2a'])}${lg('dp-carte', ['#ffb49a', '#ffcf94'])}${lg('dp-carte2', ['#f29a84', '#f0ba80'])}</defs>`;
  const E = 'stroke="#140c08" stroke-width="3" stroke-linejoin="round"';
  const U = (n) => `url(#${n})`;
  const ombre = (x, y, rx, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#02100c" opacity=".55"/>`;
  const poignee = (x, y) => L(`M${x - 18} ${y}q18 17 36 0`, '#3a2408', 10) + L(`M${x - 18} ${y - 2}q18 17 36 0`, 'url(#dp-or)', 6);
  const etiq = (x, y) => R(x - 24, y, 48, 20, 'url(#dp-pap)', 'rx="3" stroke="#d9a845" stroke-width="3"') + L(`M${x - 14} ${y + 10}h28`, '#6a4a34', 3);
  /* Le meuble à tiroirs : un seul est tiré. */
  function meuble() {
    let s = ombre(150, 664, 170, 15) + F('M236 250l34-22V630l-34 30Z', 'url(#dp-flanc)', E) + R(22, 250, 214, 410, 'url(#dp-bois)', E) + F('M14 250l36-26H282L246 250Z', 'url(#dp-dessus)', E) + R(14, 248, 232, 16, 'url(#dp-bois)', `rx="3" ${E}`);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const x = 34 + i * 98, y = 276 + j * 94; if (j === 2 && i === 0) continue; s += R(x, y, 92, 84, 'url(#dp-bois)', `rx="5" ${E}`) + L(`M${x + 5} ${y + 5}H${x + 87}`, '#ffdca8', 2.5, 'opacity=".5"') + etiq(x + 46, y + 14) + poignee(x + 46, y + 55); }
    const y = 464;
    s += R(34, y, 190, 84, '#170b06', 'rx="4"') + lueur('dp-t', 170, y - 40, 190, 140, '#ffe1a0', 0.65)
      + F(`M34 ${y + 10}L94 ${y - 34}H300L240 ${y + 40}Z`, '#2a150b', E) + F(`M240 ${y + 40}L300 ${y - 34}V${y + 26}L240 ${y + 112}Z`, 'url(#dp-flanc)', E)
      /* les autres fiches, serrées au fond ; la demandée, dressée */
      + fois(3, (i) => F(`M${92 + i * 16} ${y - 24 + i * 12}h170v40h-170z`, ['#b8a681', '#cdba93', '#dccaa2'][i], E))
      + G(96, y - 166, R(8, 8, 170, 186, '#080402', 'rx="8" opacity=".35"') + R(0, 0, 170, 186, 'url(#dp-pap)', `rx="8" ${E}`) + R(0, 0, 170, 40, '#2f9c86', `rx="8" ${E}`) + T(85, 28, 'search_issues', 21, '#f2fff9') + L('M20 68h130M20 90h104M20 112h122M20 134h76', '#7a644c', 6) + rond(140, 158, 17, '#2f9c86') + L('M132 158l6 7 11-13', '#fff', 5), 1, -4)
      + F(`M34 ${y + 10}H240V${y + 112}H34Z`, 'url(#dp-bois)', E) + L(`M40 ${y + 17}H234`, '#ffdca8', 3, 'opacity=".7"') + etiq(137, y + 32) + poignee(137, y + 82);
    return s;
  }
/* La table d'explorateur : la carte à moitié déroulée, la lanterne, la longue-vue et la boussole. */
  const defsTable = `<defs>${lg('dp-parch', ['#d9bd83', '#f6e4b6', '#fdf0c8'])}${lg('dp-rouleau', ['#8a6a38', '#f8e8bc', '#fff4d2', '#c9a768', '#6e4f26'], 1, 0)}${lg('dp-laiton', ['#fff3bd', '#e0ab42', '#8a5a14', '#4e3108'])}${lg('dp-pied', ['#3a1c0c', '#b0703c', '#6e3a1c', '#2a1208'], 1, 0)}${lg('dp-verre', ['#fff0b4', '#ffbe4a', '#d8741c'])}</defs>`;
  function table() {
    const K = 'stroke="#1c0e07" stroke-width="3" stroke-linejoin="round"';
    const pied = (x, y0, y1, w) => F(`M${x - w} ${y0}H${x + w}L${x + w * 0.7} ${y0 + 18}C${x + w * 1.5} ${y0 + 40} ${x + w * 0.5} ${y1 - 40} ${x + w * 0.55} ${y1 - 14}L${x + w * 0.85} ${y1}H${x - w * 0.85}L${x - w * 0.55} ${y1 - 14}C${x - w * 0.5} ${y1 - 40} ${x - w * 1.5} ${y0 + 40} ${x - w * 0.7} ${y0 + 18}Z`, U('dp-pied'), K);
    const meubleT = ombre(202, 674, 190, 15) + pied(74, 570, 642, 11) + pied(330, 570, 642, 11)
      + F('M46 396H356L390 556H10Z', 'url(#dp-dessus)', K) + L('M60 420H348M40 470H366M26 520H380', '#7a4a24', 2, 'opacity=".45"')
      + R(10, 556, 380, 20, 'url(#dp-bois)', `rx="3" ${K}`) + L('M16 560H384', '#ffdca8', 3, 'opacity=".7"')
      + R(30, 576, 340, 38, 'url(#dp-bois)', K) + R(140, 583, 120, 24, 'none', 'rx="3" stroke="#3a1c0c" stroke-width="2.5"') + rond(200, 595, 6.5, U('dp-laiton'), K)
      + pied(40, 614, 676, 16) + pied(362, 614, 676, 16) + R(48, 636, 306, 11, 'url(#dp-bois)', `rx="4" ${K}`);
    /* La carte : la part dévoilée à plat, le reste encore enroulé. */
    const carte = F('M56 408L270 404L292 546L262 541L240 548L200 543L150 549L96 543L60 548L30 543L40 520L34 506Z', U('dp-parch'), K)
      + F('M30 543l10-23 8 14 12 14z', '#b8955a', K) + L('M66 418L262 415L280 534L46 536Z', '#9a6e3a', 2, 'opacity=".7"')
      + F('M70 452Q78 428 108 434Q128 422 142 440Q162 446 150 464Q158 484 128 482Q104 496 94 478Q66 476 70 452Z', '#c8d49a', 'stroke="#6a4a22" stroke-width="2.5"')
      + F('M196 500Q204 484 228 492Q250 490 246 510Q252 526 226 524Q202 530 196 500Z', '#c8d49a', 'stroke="#6a4a22" stroke-width="2.5"')
      + L('M98 462l11-19 10 19M114 462l9-14 9 14', '#6a4a22', 2.8) + L('M64 500q8-6 16 0t16 0M150 520q8-6 16 0t16 0M168 430q8-6 16 0t16 0', '#7a9aa0', 2.5)
      + L('M108 473C140 520 190 446 218 506', '#b3322a', 4, 'stroke-dasharray="2 10"') + rond(108, 473, 6, '#b3322a') + L('M212 500l14 13M226 500l-14 13', '#b3322a', 5)
      + G(224, 446, rond(0, 0, 23, 'none', 'stroke="#6a4a22" stroke-width="2"') + F('M0-28L6-6L28 0L6 6L0 28L-6 6L-28 0L-6-6Z', '#8a5a2a') + F('M0-28L6-6L0 0ZM28 0L6 6L0 0ZM0 28L-6 6L0 0ZM-28 0L-6-6L0 0Z', '#fdf0c8') + rond(0, 0, 4, '#b3322a'))
      + lueur('dp-pl', 272, 430, 116, 100, '#ffdf90', 0.4)
      + F('M262 398Q282 388 300 398L328 548Q310 562 288 552Z', U('dp-rouleau'), K) + `<ellipse cx="308" cy="550" rx="20.5" ry="9" fill="#d9bd83" ${K} transform="rotate(-10 308 550)"/>` + L('M308 550q8-2 6-5t-13 1q-6 6 4 9t18-5', '#6e4f26', 2)
      + L('M281 462Q296 472 312 456', '#8e1f30', 9) + L('M296 468l-3 22M299 467l10 18', '#8e1f30', 5);
    /* La lanterne, au fond à droite : c'est elle qui éclaire. */
    const lanterne = lueur('dp-la', 340, 322, 52, 130, '#ffcf6a', 0.55) + `<ellipse cx="340" cy="414" rx="44" ry="9" fill="#2a1206" opacity=".5"/>`
      + L('M316 268C310 214 370 214 364 268', '#1c0e07', 10) + L('M316 268C310 214 370 214 364 268', '#c89232', 5)
      + R(310, 392, 60, 20, U('dp-laiton'), `rx="6" ${K}`) + R(318, 380, 44, 14, U('dp-laiton'), `rx="3" ${K}`)
      + F('M316 382Q304 340 320 294H360Q376 340 364 382Z', U('dp-verre'), K) + F('M340 362q-13-14-2-33q2 12 9 17q9 12-7 16z', '#fffbe0', 'stroke="#e0761c" stroke-width="3"') + R(332, 362, 16, 18, '#5a3a10', 'rx="3"')
      + L('M322 298Q311 340 320 378M358 298Q369 340 360 378M340 294v26', '#6a430c', 4) + L('M324 312q-6 20-3 40', '#fff', 4, 'opacity=".6"')
      + F('M308 296Q310 280 328 276L332 262H348L352 276Q370 280 372 296Z', U('dp-laiton'), K) + R(334, 250, 12, 14, U('dp-laiton'), `rx="3" ${K}`);
    /* La longue-vue sur ses deux berceaux de laiton. */
    const tube = (x, l, h) => R(x, -h / 2, l, h, U('dp-laiton'), `rx="4" ${K}`);
    const vue = `<ellipse cx="150" cy="412" rx="124" ry="9" fill="#2a1206" opacity=".4"/>` + [[78, 378], [214, 360]].map(([x, y]) => F(`M${x - 5} ${y}L${x - 18} 410H${x + 18}L${x + 5} ${y}Z`, U('dp-laiton'), K)).join('')
      + G(30, 377, tube(0, 16, 26) + tube(14, 60, 22) + tube(72, 66, 32) + R(84, -17, 40, 34, '#5a2a1c', `rx="3" ${K}`) + L('M90-11h28M90 11h28', '#c98d52', 2, 'stroke-dasharray="3 4"') + tube(136, 88, 42) + tube(220, 20, 52) + tube(70, 9, 38) + tube(132, 9, 48) + `<ellipse cx="240" cy="0" rx="8" ry="24" fill="#7fc4c8" ${K}/>` + L('M238-14q4 6 4 14', '#fff', 3) + L('M18-7h50M140-14h74', '#fff', 3, 'opacity=".55"'), 1, -7.5);
    /* La boussole ouverte, posée sur le coin. */
    const boussole = G(348, 530, `<ellipse cx="2" cy="8" rx="40" ry="17" fill="#2a1206" opacity=".45"/>` + G(6, -34, `<ellipse rx="30" ry="26" fill="${U('dp-laiton')}" ${K}/><ellipse rx="22" ry="18" fill="none" stroke="#6a430c" stroke-width="2.5"/>` + L('M-16-8q6-10 18-11', '#fff', 3, 'opacity=".6"'), 1, 12)
      + `<path d="M-36 0v7a36 18 0 0 0 72 0v-7z" fill="${U('dp-laiton')}" ${K}/><ellipse rx="36" ry="18" fill="${U('dp-laiton')}" ${K}/><ellipse rx="29" ry="13.5" fill="#fdf3d4" ${K}/>` + L('M0-12v4M0 12v-4M-26 0h6M26 0h-6', '#3a2410', 2.5) + F('M-18-7L3-3L-3 3Z', '#c8342c') + F('M18 7L3-3L-3 3Z', '#3a4a6a') + rond(0, 0, 3, '#e0ab42', 'stroke="#3a2410" stroke-width="1.5"'));
    return meubleT + carte + vue + lanterne + boussole;
  }
  function art() {
    const mur = R(0, 0, 1600, 640, 'url(#dp-mur)', 'opacity=".6"') + fois(9, (i) => R(i * 200 - 20, 280, 150, 330, 'none', 'rx="6" stroke="#5fae94" stroke-width="3" opacity=".16"')) + R(0, 250, 1600, 8, '#d9a845', 'opacity=".18"')
      + fois(34, (i) => R(i * 48 + 6, 0, 3, 244, '#7fc4a8', 'opacity=".06"'));
    return ciel(defs + defsTable + mur + lueur('dp-a', 1360, 300, 300, 240, '#ffd98a', 0.2))
      + sol(R(0, 205, 1600, 55, '#241309') + R(0, 205, 1600, 4, '#c98d52') + lueur('dp-sl', 800, 150, 400, 110, '#ffd98a', 0.18))
      + gauche(`<g class="dp-g">${G(44, 0, meuble())}</g>`) + droite(`<g class="dp-d">${table()}</g>`)
      + haut(lueur('dp-th', 100, 140, 130, 150, '#ffd98a', 0.3) + G(-2, -44, meuble(), 0.5) + G(176, -50, table(), 0.5));
  }
  DECORS['decouverte-progressive'] = { ...DECORS['decouverte-progressive'], art, fond: 'linear-gradient(#0a201d,#123a32 45%,#1d4438 70%,#1a0f0a)' };
})();
