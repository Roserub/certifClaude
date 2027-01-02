(() => {
  const { ciel, sol, gauche, droite, haut, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const DEFS = '<defs>' + deg('rv-inox', [[0, '#f4fbfa'], [0.3, '#a9c1c2'], [0.65, '#6d898d'], [1, '#3b5459']]) + deg('rv-cloche', [[0, '#43595e'], [0.28, '#f6fdfc'], [0.52, '#9cb6b8'], [1, '#33484d']], 1, 0) + deg('rv-cuivre', [[0, '#7a3a1c'], [0.3, '#ffc493'], [0.6, '#c9733f'], [1, '#6c2f14']], 1, 0) + deg('rv-papier', [[0, '#fffaec'], [1, '#e6d3ac']]) + deg('rv-bois', [[0, '#5a2a14'], [0.35, '#c87a42'], [1, '#4e220e']], 1, 0) + deg('rv-blanc', [[0, '#ffffff'], [1, '#c3d6d8']]) + deg('rv-facade', [[0, '#55767b'], [0.4, '#33535a'], [1, '#1c343a']]) + deg('rv-chaud', [[0, '#ffbb6a', 0.34], [1, '#ffbb6a', 0]]) + '</defs>';
  const bord = (w = 3.5) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
    /* Le bon de commande : la pull request, ses trois contrôles empilés, la signature d'un responsable nommé. */
  function bon() {
    let s = F('M12 12H262V436l-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-12 12Z', '#02090a', 'opacity=".45" transform="translate(8 8)"');
    s += F('M0 0H250V424l-14-12-14 12-14-12-14 12-14-12-14 12-14-12-13 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-13 12Z', 'url(#rv-papier)', bord(3));
    s += T(125, 50, 'PR #42', 34, '#3a2010', 'font-family="monospace"') + L('M22 68H228', '#8a7050', 2.5, 'stroke-dasharray="7 7"');
    ['lint', 'tests', 'revue IA'].forEach((t, i) => { const y = 82 + i * 52; s += R(18, y, 214, 42, '#e3f0da', 'rx="7"') + rond(42, y + 21, 14, '#1e8f5c', bord(2.5)) + L(`M35 ${y + 21}l5 6 10-12`, '#fff', 4) + T(134, y + 29, t, 23, '#1d4a34', 'font-family="monospace"'); });
    s += L('M22 248H228', '#8a7050', 2.5, 'stroke-dasharray="7 7"') + T(77, 278, 'owner :', 19, '#6a4a2a', 'font-family="monospace"');
    s += L('M30 352C48 296 66 296 58 336C52 368 84 298 96 312S90 352 108 340S128 312 134 332S156 344 168 324S178 318 190 332M40 364C90 352 160 354 216 344', '#1b3a8c', 5) + L('M24 380H226', '#5a4028', 2.5);
    s += G(174, 296, rond(0, 0, 52, 'none', 'stroke="#c22f48" stroke-width="6"') + rond(0, 0, 42, 'none', 'stroke="#c22f48" stroke-width="2.5"') + R(-58, -15, 116, 30, '#fdf4df', 'stroke="#c22f48" stroke-width="3.5"') + T(0, 8, 'validé', 24, '#c22f48', 'font-family="monospace"'), 0.9, -14, 'opacity=".93"');
    return s;
  }
  /* Le tampon : poignée de bois tourné, virole de cuivre, semelle. */
  const tampon = () => '<ellipse cx="4" cy="4" rx="66" ry="11" fill="#02090a" opacity=".5"/>' + R(-48, -14, 96, 16, '#a3243a', `rx="5" ${bord()}`) + F('M-52 -14V-34Q-52-42-40-42H40Q52-42 52-34V-14Z', 'url(#rv-bois)', bord()) + R(-22, -54, 44, 14, 'url(#rv-cuivre)', `rx="4" ${bord(3)}`) + F('M-14 -54C-10-76-34-82-34-106a34 30 0 0 1 68 0C34-82 10-76 14-54Z', 'url(#rv-bois)', bord()) + L('M-20-112q4-16 18-18', '#ffd7b0', 5, 'opacity=".6"');
  /* Le passe d'une cuisine : l'étagère chauffante en inox, ses lampes de cuivre, la cloche d'argent qu'on lève sur l'assiette, les bons sur leur rail. */
  const casserole = (x, y, l, h, sens) => { const m = sens > 0 ? x + l : x; return L(`M${m} ${y - h + 10}l${sens * 34} -9`, ENCRE, 11) + L(`M${m} ${y - h + 10}l${sens * 34} -9`, '#d9a441', 6) + F(`M${x} ${y - h}H${x + l}L${x + l - 3} ${y - 6}Q${x + l - 4} ${y} ${x + l - 12} ${y}H${x + 12}Q${x + 4} ${y} ${x + 3} ${y - 6}Z`, 'url(#rv-cuivre)', bord(3)) + R(x - 4, y - h - 6, l + 8, 9, 'url(#rv-cuivre)', `rx="4" ${bord(2.5)}`) + L(`M${x + l * 0.24} ${y - h + 12}v${h - 22}`, '#ffe3c4', 4, 'opacity=".7"') + rond(m - sens * 8, y - h + 12, 2.5, '#5a2a10'); };
  const toque = () => F('M-26 30C-46 22-50-6-30-14C-34-38-8-48 4-36C18-50 44-34 36-14C52-6 48 22 27 30Z', 'url(#rv-blanc)', bord(3)) + L('M-16 26q-8-22-2-34M4 26q-2-24 2-44M22 26q8-20 2-34', '#a9bcc0', 2.5) + F('M-27 28H28L25 58Q0 64-24 58Z', 'url(#rv-blanc)', bord(3)) + L('M-24 50q24 5 48 0', '#a9bcc0', 2);
  const bonC = (x, y, a, valide) => G(x, y, F('M-31 0H31V86l-8-6-8 6-8-6-7 6-8-6-8 6-8-6-7 6Z', 'url(#rv-papier)', bord(2.5)) + L('M-20 18h30M-20 31h40M-20 44h22M-20 57h34', '#8a7050', 3.5) + (valide ? G(0, 44, R(-27, -12, 54, 23, '#fdf4df', 'rx="4" stroke="#c22f48" stroke-width="3.5"') + T(0, 5, 'validé', 13.5, '#c22f48', 'font-family="monospace"'), 0.95, -10) : '') + R(-12, -9, 24, 18, 'url(#rv-cuivre)', `rx="3" ${bord(2.5)}`), 1, a);
  /* La lampe chauffante, suspendue sous l'étagère. */
  const lampe = (x, i) => F(`M${x - 30} 210L${x - 66} 486H${x + 66}L${x + 30} 210Z`, 'url(#rv-chaud)') + L(`M${x} 138V166`, '#0b1a1c', 6) + R(x - 11, 162, 22, 14, 'url(#rv-cuivre)', `rx="4" ${bord(3)}`) + F(`M${x - 44} 206C${x - 42} 182 ${x - 24} 174 ${x} 174S${x + 42} 182 ${x + 44} 206Z`, 'url(#rv-cuivre)', bord()) + R(x - 47, 202, 94, 9, 'url(#rv-cuivre)', `rx="4" ${bord(3)}`) + L(`M${x - 27} 198q4-14 20-18`, '#ffe9d2', 4) + `<ellipse cx="${x}" cy="213" rx="33" ry="6" fill="#fff0c8"/>` + lueur(`rv-a${i}`, x, 220, 70, 40, '#ffc37a', 0.75);
  function assiette() {
    let s = `<ellipse cx="200" cy="522" rx="138" ry="18" fill="#02090a" opacity=".4"/><ellipse cx="200" cy="512" rx="132" ry="25" fill="url(#rv-blanc)" ${bord()}/><ellipse cx="200" cy="509" rx="98" ry="16" fill="none" stroke="#c9a24a" stroke-width="2.5"/>`;
    /* le plat : la purée, le filet rôti tranché, les légumes, un trait de jus */
    s += L('M118 510q20 16 70 12', '#6a2410', 5) + F('M134 508C138 486 168 478 196 486C216 492 222 508 206 514Q170 522 134 508Z', '#f1d488', bord(2.5)) + L('M148 500q18-12 44-6', '#fff0bc', 3.5);
    for (let i = 0; i < 3; i++) s += G(186 + i * 27, 494 + i * 3, `<ellipse rx="19" ry="23" fill="#7a3a1c" stroke="${ENCRE}" stroke-width="2.5"/><ellipse cx="-2" rx="13" ry="17" fill="#d9776a"/><ellipse cx="-3" rx="6" ry="9" fill="#ee9a8a"/>`, 1, 18);
    s += [[148, 482, -20], [262, 506, 15]].map(([x, y, a]) => G(x, y, F('M-22 6Q-6-12 24-6Q10 8-22 6Z', '#e0782c', bord(2)) + L('M-12 2q12-8 26-7', '#ffb060', 2), 1, a)).join('');
    s += [[242, 476], [256, 486], [230, 478]].map(([x, y]) => rond(x, y, 8, '#4f9a48', bord(2)) + rond(x - 3, y - 3, 2.5, '#b9e8a0')).join('') + L('M206 476q2-18 18-24M212 466l-10-8M217 458l11 3M215 463l14-2', '#3f8a50', 3);
    return s;
  }
  function cloche() {
    return L('M200 140V262', ENCRE, 8) + L('M200 140V262', '#c7d6d8', 3.5, 'stroke-dasharray="9 6"')
      + '<ellipse cx="200" cy="390" rx="112" ry="17" fill="#233a3e" stroke="#1a0b2e" stroke-width="3"/><ellipse cx="200" cy="391" rx="92" ry="10" fill="#c99a62" opacity=".55"/>'
      + F('M88 388C88 322 134 288 200 288S312 322 312 388Q256 400 200 400T88 388Z', 'url(#rv-cloche)', bord(3.5)) + L('M88 381Q144 393 200 393T312 381', '#e9f6f6', 4) + L('M112 370C116 332 138 310 168 301', '#ffffff', 9, 'opacity=".8"') + L('M288 372c-2-22-10-38-22-48', '#ffc890', 4, 'opacity=".7"')
      + F('M184 290q4-10 10-12h12q6 2 10 12Q200 296 184 290Z', 'url(#rv-cloche)', bord(3)) + rond(200, 268, 13, 'url(#rv-cloche)', bord(3)) + rond(195, 263, 4, '#fff');
  }
  function passe() {
    /* les montants et l'étagère du haut, les casseroles posées dessus */
    let s = R(12, 130, 12, 380, 'url(#rv-inox)', bord(2.5)) + R(376, 130, 12, 380, 'url(#rv-inox)', bord(2.5));
    s += casserole(44, 120, 82, 58, -1) + casserole(160, 120, 70, 74, 1) + casserole(286, 120, 66, 46, 1) + R(189, 38, 12, 8, '#d9a441', `rx="3" ${bord(2.5)}`);
    s += R(8, 120, 384, 20, 'url(#rv-inox)', `rx="6" ${bord()}`) + L('M16 125H384', '#fff', 2.5, 'opacity=".7"');
    s += lampe(92, 1) + lampe(308, 2) + cloche();
    /* la toque, à son crochet */
    s += L('M24 262h24q10 0 10 12', '#d9a441', 6) + G(59, 298, toque(), 0.94, 5);
    /* la vapeur du plat */
    s += L('M170 466c-16-18 12-26-2-50M204 458c-14-20 14-30 0-56M240 462c-12-16 14-24 2-44', '#eafcff', 6, 'opacity=".35"');
    /* le comptoir */
    s += R(8, 512, 384, 30, 'url(#rv-inox)', `rx="5" ${bord()}`) + L('M14 518H386', '#fff', 3, 'opacity=".75"') + R(22, 542, 356, 146, 'url(#rv-facade)', bord()) + L('M40 556v118M360 556v118', '#7fa3a7', 2, 'opacity=".5"') + R(30, 684, 22, 6, '#0b1a1c') + R(348, 684, 22, 6, '#0b1a1c');
    s += assiette() + G(355, 516, tampon(), 0.48);
    /* le rail des bons */
    s += R(34, 558, 332, 11, 'url(#rv-cuivre)', `rx="5" ${bord(2.5)}`) + bonC(96, 570, 3, false) + bonC(192, 570, -2, false) + bonC(292, 570, 2, true);
    return s;
  }
  function mur() {
    let s = fois(21, (j) => L(`M0 ${j * 44 + 12}H1600`, '#8fc4bd', 2, 'opacity=".11"') + fois(19, (i) => L(`M${i * 90 + (j % 2) * 45} ${j * 44 + 12}v44`, '#8fc4bd', 2, 'opacity=".11"')));
    return s;
  }
  const k = '<style></style>';
  function art() {
    return ciel(DEFS + mur())
      + sol(DEFS + L('M0 150H1600', '#3f5a60', 4) + L('M0 220H1600', '#3f5a60', 4))
      + gauche(k + DEFS + `<g class="k">${R(8, 294, 300, 18, 'url(#rv-inox)', `rx="8" ${bord()}`) + G(44, 312, bon(), 0.88) + R(128, 288, 56, 44, 'url(#rv-cuivre)', `rx="9" ${bord()}`)}</g>`)
      + droite(DEFS + lueur('rv-lb', 200, 350, 190, 300, '#ffc37a', 0.28) + `<g class="k">${passe()}</g>`)
      + haut(DEFS + lueur('rv-lt', 195, 150, 190, 150, '#ffc37a', 0.25) + G(111, 2, passe(), 0.42));
  }
  DECORS['revue-responsabilite'] = { ...DECORS['revue-responsabilite'], art, fond: 'linear-gradient(transparent calc(100% - 168px),#d5e8e6 0 calc(100% - 165px),#7e9b9e 0,#a9c3c4 calc(100% - 137px),#f2fbfa 0 calc(100% - 132px),#3f5a60 0,#14252a),radial-gradient(ellipse 60% 30% at 50% 78%,#6b4a30 0,transparent 100%),linear-gradient(#07181c,#0f2e32 45%,#1d4446 calc(100% - 300px))' };
})();
