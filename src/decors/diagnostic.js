(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="di-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#di-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#d6d0f8', '#786fae', '#3a3266'], 1, 1)}${lg('flanc', ['#463d74', '#17122e'], 1, 0)}${lg('fond', ['#080614', '#1a1434'], 1, 0)}${lg('srv', ['#5a5290', '#2c2552'])}${lg('ecr', ['#15283f', '#070e1c'])}${lg('dessus', ['#b8b0e4', '#6a62a0'])}${lg('pelage', ['#ffb45a', '#ec8430', '#c45e22'])}<radialGradient id="di-oeil"><stop offset="0" stop-color="#f4ff9a"/><stop offset=".55" stop-color="#7ee04a"/><stop offset="1" stop-color="#1c8a4a"/></radialGradient></defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const OK = '#4fe39a', KO = '#ff4f6d', AMB = '#ffb547', CY = '#55e0e0';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#03020a" opacity="${o}"/>`;
  const corde = (d, c, e = 9) => L(d, ENCRE, e + 6) + L(d, c, e) + L(d, '#fff', 2, 'opacity=".3"');
  /* Un chat roux tigré allongé sur la baie, qui mord un câble dénudé. */
  function chat() {
    const k = (e = 3) => ct(e), roux = U('pelage'), raie = '#a8441c', creme = '#ffe6c2';
    const poils = (pts, c, e = 1.8, o = .8) => L(pts.map(([x, y, dx, dy]) => `M${x} ${y}q${dx * .6} ${dy * .3} ${dx} ${dy}`).join(''), c, e, `opacity="${o}"`);
    /* la queue pend sur le côté de la baie */
    const Q = 'M318 252C362 244 372 292 362 338C354 380 340 406 356 436C364 450 378 446 381 434';
    const queue = L(Q, ENCRE, 34) + L(Q, '#e0782c', 28) + L(Q, '#ffa850', 8, 'transform="translate(-5 -3)" opacity=".8"') + L(Q, raie, 28, 'stroke-dasharray="11 25" stroke-linecap="butt"') + L('M362 447C372 450 380 444 381 434', creme, 22);
    const corps = F('M112 292C104 236 134 180 196 168C262 150 330 170 350 220C364 256 350 292 316 298Z', roux, k(3.5))
      + F('M196 176q14 22 8 50q-13-20-23-43zM232 166q17 28 9 62q-14-26-27-56zM270 167q17 26 10 56q-13-22-27-50zM306 180q16 20 10 46q-12-16-26-38z', raie, 'opacity=".9"')
      /* la cuisse et la patte arrière */
      + F('M258 292C244 244 270 212 306 216C344 222 356 260 340 290Z', roux, k(3)) + L('M272 240q26-18 52 2M282 262q24-14 48 0', raie, 7, 'opacity=".85"')
      + F('M236 299C234 280 252 276 274 280C292 283 296 299 286 301H244Q236 301 236 299Z', creme, k(3)) + L('M250 300v-9M264 301v-10', '#c08a66', 2)
      + poils([[200, 172, -10, -7], [240, 163, -10, -8], [280, 166, -8, -9], [318, 184, 4, -10], [346, 214, 10, -6], [354, 250, 10, 2]], '#ffc070', 3, 1)
      + poils([[160, 196, 16, -6], [180, 214, 18, -4], [224, 232, 16, 4], [250, 198, 18, 2], [326, 236, 10, 10], [200, 252, 16, 4]], '#ffd090', 1.8, .75);
    /* le poitrail */
    const jabot = F('M124 250C130 300 178 316 214 288C212 262 196 240 170 236Z', creme, k(2.5)) + poils([[150, 278, 6, 16], [166, 284, 4, 18], [184, 280, -2, 16], [198, 274, -4, 13]], '#e0a878', 2, .9);
    const tete = G(0, 0,
      /* oreilles */
      F('M74 152C66 120 66 92 74 76C96 86 116 104 128 124Z', roux, k(3.5)) + F('M82 142C78 120 78 104 81 94C95 104 106 114 113 126Z', '#f59ab0') + poils([[86, 140, 8, -18], [94, 138, 10, -14], [84, 136, 1, -20]], creme, 2, 1)
      + F('M180 124C194 102 216 86 238 78C244 100 240 130 228 154Z', roux, k(3.5)) + F('M193 126C204 112 217 101 228 95C231 110 229 128 222 142Z', '#f59ab0') + poils([[218, 142, -10, -16], [210, 134, -10, -14], [224, 140, -2, -20]], creme, 2, 1)
      /* la tête et ses joues ébouriffées */
      + F('M152 106C196 106 230 132 236 170L240 194L252 204L236 210L246 226L226 228C212 256 184 268 152 268C120 268 92 256 78 228L58 226L68 210L52 204L64 194L68 170C74 132 108 106 152 106Z', roux, k(3.5))
      + F('M152 108l6 38-6 12-6-12zM126 114l16 30-2 12q-14-16-22-36zM178 114l-16 30 2 12q14-16 22-36z', raie)
      + L('M70 180q16 2 28 12M68 196q14 0 24 8M234 180q-16 2-28 12M236 196q-14 0-24 8', raie, 6)
      /* museau et menton */
      + F('M152 204C170 192 204 204 202 228C200 248 176 262 152 262C128 262 104 248 102 228C100 204 134 192 152 204Z', creme)
      /* les yeux */
      + [[116, -1], [188, 1]].map(([x, s]) => F(`M${x - 25} ${178 + (s < 0 ? -2 : 4)}C${x - 12} 158 ${x + 12} 158 ${x + 25} ${178 + (s < 0 ? 4 : -2)}C${x + 12} 196 ${x - 12} 196 ${x - 25} ${178 + (s < 0 ? -2 : 4)}Z`, U('oeil'), k(3.5))
        + `<ellipse cx="${x}" cy="178" rx="5.5" ry="13" fill="#0c1a10"/>` + rond(x - 7, 171, 4.5, '#fff') + rond(x + 6, 185, 2, '#fff', 'opacity=".8"')
        + L(`M${x - 24} 161Q${x + s * 2} 146 ${x + 24} 161`, raie, 4.5)).join('')
      /* truffe, gueule ouverte sur le câble */
      + F('M141 204Q152 199 163 204Q160 213 152 217Q144 213 141 204Z', '#f0708c', k(2)) + L('M152 217v8', ENCRE, 2.5)
      + F('M122 231Q152 219 182 231Q176 258 152 259Q128 258 122 231Z', '#5a1428', k(2.5))
      + [[112, 220], [118, 229], [116, 211], [192, 220], [186, 229], [188, 211]].map(([x, y]) => rond(x, y, 1.6, '#b87a58')).join('')
      + poils([[152, 112, 0, -9], [134, 112, -5, -8], [170, 112, 5, -8]], '#ffc070', 3, 1));
    const moustaches = L('M112 218Q66 206 30 212M112 226Q70 226 38 244M114 233Q82 244 62 266M192 218Q238 204 276 208M192 226Q236 224 268 240M190 233Q222 242 244 262', '#fff6e8', 1.8, 'opacity=".95"');
    /* le câble réseau : il passe dans la gueule, la gaine arrachée laisse voir les paires de cuivre */
    const gaine = (d) => L(d, ENCRE, 18) + L(d, '#2fb8d8', 12.5) + L(d, '#d8fbff', 3, 'opacity=".7" transform="translate(0 -3)"');
    const brins = [['#ff9440', 'M92 244C76 232 62 258 44 246S30 238 28 244'], ['#4fe39a', 'M92 246C78 260 60 232 46 252S32 260 28 250'], ['#fff3dc', 'M92 242C74 244 66 240 52 236S36 228 28 240']].map(([c, d]) => L(d, ENCRE, 6.5) + L(d, c, 3.5)).join('');
    const cable = gaine('M28 247C10 256 14 290 30 308S60 340 56 372') + brins + gaine('M92 244C116 240 132 242 152 242C180 242 204 240 222 252C250 272 226 308 234 340S250 368 246 392');
    const crocs = F('M130 228l6 17 6-16zM162 229l6 16 6-17z', '#fff', k(1.8)) + F('M139 259l4-11 5 11zM156 259l5-11 4 11z', '#fff', k(1.5));
    const pattes = [[86, 0], [188, 0]].map(([x]) => F(`M${x - 24} 268C${x - 30} 292 ${x - 30} 322 ${x - 8} 326C${x + 18} 330 ${x + 30} 312 ${x + 24} 292C${x + 22} 280 ${x + 20} 270 ${x + 16} 262Z`, roux, k(3.5))
      + F(`M${x - 27} 304C${x - 28} 322 ${x - 16} 327 ${x} 327C${x + 18} 327 ${x + 27} 318 ${x + 25} 302Q${x} 312 ${x - 27} 304Z`, creme, k(3)) + L(`M${x - 11} 326v-13M${x + 8} 327v-13`, '#b87a58', 2.5) + L(`M${x - 18} 278q16 8 34 0M${x - 22} 292q20 8 42 0`, raie, 5)).join('');
    const etincelle = lueur('di-et', 38, 246, 60, 60, '#aef4ff', .9) + F('M38 214L43 236L62 224L50 243L72 248L49 252L60 272L42 258L36 280L32 257L12 268L26 250L10 240L30 239L22 220L36 234Z', '#fff6b0', `stroke="#ffb547" stroke-width="2" stroke-linejoin="round" opacity=".95"`) + rond(38, 247, 8, '#fff')
      + L('M62 206l10-14M14 212l-4-12M70 276l10 10', '#fff6b0', 3.5);
    return queue + corps + jabot + tete + etincelle + cable + crocs + moustaches + pattes;
  }
  /* La vraie baie : châssis d'acier, lames, diodes, câblage. */
  function baie() {
    const h = des(9);
    const lame = (i) => {
      const y = 326 + i * 46, ko = i === 2;
      let s = R(66, y, 244, 40, ko ? '#5a1a34' : U('srv'), `rx="4" ${ct(2.5)}`) + R(70, y + 2, 236, 2.5, '#fff', 'opacity=".28"')
        + [74, 302].map((x) => rond(x, y + 20, 3.5, '#d6d0f8', ct(1.5))).join('') + R(82, y + 8, 6, 24, U('met'), `rx="3" ${ct(1.5)}`);
      if (i % 3 === 1) s += fois(4, (j) => R(98 + j * 37, y + 8, 33, 24, '#161030', `rx="3" ${ct(1.5)}`) + R(101 + j * 37, y + 11, 27, 5, '#6a62a0', 'rx="2"') + rond(106 + j * 37, y + 25, 2.5, OK));
      else s += fois(6, (j) => R(98 + j * 21, y + 13, 16, 15, '#0b0818', `rx="2" stroke="${ko ? KO : '#8a82c0'}" stroke-width="1.5"`) + rond(101 + j * 21, y + 9, 1.8, h() > .3 ? OK : AMB)) + fois(9, (j) => L(`M${232 + j * 4.5} ${y + 10}v20`, '#17122e', 2));
      return s + fois(3, (j) => rond(277 + j * 9, y + 14, 3.2, ko ? KO : j === 2 && h() > .6 ? AMB : OK)) + R(274, y + 25, 22, 6, '#0b0818', 'rx="2"') + R(276, y + 27, 6 + h() * 14, 2.5, ko ? KO : CY);
    };
    const fil = (d, c) => L(d, ENCRE, 9) + L(d, c, 5) + L(d, '#fff', 1.2, 'opacity=".4" transform="translate(-1 -1)"');
    const fiche = (x, y, c) => R(x - 7, y - 7, 14, 15, c, `rx="2" ${ct(2)}`) + R(x - 5, y - 4, 10, 5, '#eef4ff', 'opacity=".8"');
    return ombre(204, 686, 180, 12)
      + F('M338 300L374 272V646L338 672Z', U('flanc'), ct(3.5)) + fois(9, (i) => L(`M347 ${344 + i * 32}l18-14`, '#080614', 4))
      + F('M40 300L76 272H374L338 300Z', U('dessus'), ct(3.5))
      + R(40, 300, 298, 372, U('met'), `rx="5" ${ct(4)}`) + R(58, 318, 260, 338, U('fond'), ct(3))
      + fois(7, lame) + fois(22, (i) => [49, 328].map((x) => R(x - 3, 314 + i * 16, 6, 7, '#1a1434', 'rx="1.5"')).join(''))
      + L('M44 304H334', '#fff', 2.5, 'opacity=".6"')
      + [56, 300].map((x) => R(x, 670, 24, 16, U('met'), `rx="3" ${ct(3)}`)).join('')
      + lueur('di-ko', 188, 438, 150, 48, KO, .3)
      /* le brassage : le câble mordu part de la baie, deux autres redescendent */
      + fil('M122 438C116 494 82 500 96 548S130 576 120 612', AMB) + fil('M164 438C176 520 226 490 214 560S180 600 182 618', '#9d8cf0') + fil('M206 576C214 640 262 650 272 626S270 576 264 572', OK)
      + fiche(122, 434, AMB) + fiche(164, 434, '#9d8cf0') + fiche(120, 616, AMB) + fiche(182, 620, '#9d8cf0') + fiche(206, 572, OK) + fiche(264, 570, OK)
      + fiche(56, 378, '#2fb8d8') + fiche(246, 396, '#2fb8d8')
      + chat();
  }
  /* La trace : on remonte jusqu'à la première étape fautive. */
  function trace() {
    const etape = (i, etat) => {
      const y = 232 + i * 72, c = [OK, KO, AMB][etat];
      return (etat === 1 ? R(48, y - 30, 270, 60, '#4a1330', `rx="12" stroke="${KO}" stroke-width="4"`) : '') + rond(82, y, 19, c, ct(3)) + L(etat === 0 ? `M73 ${y}l7 7 12-13` : etat === 1 ? `M75 ${y - 7}l14 14m0-14l-14 14` : `M82 ${y - 9}v10m0 8v.5`, '#120c24', 5)
        + T(120, y + 9, String(i + 1), 27, '#eee9ff') + R(142, y - 13, 96 + (i * 37) % 60, 10, c, 'rx="5"') + R(142, y + 5, 70 + (i * 53) % 70, 8, '#55709c', 'rx="4"');
    };
    return ombre(190, 666, 180, 18)
      + R(86, 560, 22, 100, U('flanc'), ct(3.5)) + R(270, 560, 22, 100, U('flanc'), ct(3.5)) + R(60, 650, 74, 16, U('met'), `rx="6" ${ct(3)}`) + R(244, 650, 74, 16, U('met'), `rx="6" ${ct(3)}`)
      + F('M336 156L356 174V570L336 588Z', U('flanc'), ct(4)) + R(28, 140, 310, 452, U('met'), `rx="18" ${ct(5)}`) + R(42, 154, 282, 424, U('ecr'), `rx="8" ${ct(3.5)}`)
      + R(62, 170, 96, 12, CY, 'rx="5"') + L('M60 196H306', '#2a4668', 2)
      + L('M82 232V376', OK, 5) + L('M82 376V520', AMB, 5, 'stroke-dasharray="8 9"') + [0, 0, 1, 2, 2].map((e, i) => etape(i, e)).join('')
      + F('M50 162H170L96 570H44Z', '#fff', 'opacity=".035"')
      /* la loupe sur l'étape 3 */
      + L('M316 428L356 500', ENCRE, 28) + L('M316 428L356 500', U('met'), 18) + rond(282, 376, 60, '#2a0a20', 'opacity=".96"') + L('M236 380h24l12-28 18 52 14-36 8 12h18', KO, 7) + rond(282, 376, 60, 'none', `stroke="${ENCRE}" stroke-width="18"`) + rond(282, 376, 60, 'none', 'stroke="#d6d0f8" stroke-width="10"') + L('M244 352q10-18 30-22', '#fff', 5, 'opacity=".7"');
  }
  /* Les quatre suspects : modèle, harness, outil, données. */
  function suspects() {
    const ico = [
      R(-18, -18, 36, 36, 'none', 'rx="6" stroke="#c4f4ff" stroke-width="5"') + R(-6, -6, 12, 12, '#c4f4ff') + L('M-9-27v8M9-27v8M-9 19v8M9 19v8M-27-9h8M-27 9h8M19-9h8M19 9h8', '#c4f4ff', 4),
      L('M-14-26q-12 0-12 12v6q0 8-8 8q8 0 8 8v6q0 12 12 12M14-26q12 0 12 12v6q0 8 8 8q-8 0-8 8v6q0 12-12 12', '#c4f4ff', 5) + rond(0, 0, 7, '#c4f4ff'),
      F('M22-24a17 17 0 0 0-23 21L-24 20a7 7 0 0 0 10 10L9 7a17 17 0 0 0 21-23L19-6L9-16Z', KO, ct(2)),
      `<ellipse cx="0" cy="-18" rx="22" ry="8" fill="none" stroke="#c4f4ff" stroke-width="5"/>` + L('M-22-18V18q0 8 22 8t22-8V-18M-22 0q0 8 22 8t22-8', '#c4f4ff', 5)];
    return fois(4, (i) => { const x = 50 + i * 99, k = i === 2;
      return R(x - 45, 574, 90, 100, U('met'), `rx="10" ${ct(4)}`) + R(x - 37, 582, 74, 60, U('ecr'), `rx="7" stroke="${k ? KO : ENCRE}" stroke-width="${k ? 5 : 3}"`) + G(x, 612, ico[i], .8)
        + T(x, 664, ['modèle', 'harness', 'outil', 'données'][i], 16, '#fff', 'font-family="monospace"'); }) + R(0, 674, 400, 12, U('flanc'), `rx="4" ${ct(3)}`);
  }
  function art() {
    const css = '<style>@media(max-width:700px){.di-pc{display:none}}</style>';
    /* La salle machine : allées de baies au loin, chemin de câbles au plafond. */
    const loin = (x, y, o) => { const h = des(x); let s = R(x, y, 74, 700 - y, '#221b48'); for (let j = y + 12; j < 640; j += 22) s += R(x + 8, j, 58, 14, '#16112f') + rond(x + 56, j + 7, 2.5, h() > .85 ? KO : h() > .4 ? OK : CY); return `<g opacity="${o}">${s}</g>`; };
    const allee = loin(-10, 300, .55) + loin(76, 340, .4) + loin(162, 372, .28) + loin(1150, 372, .28) + loin(1236, 340, .4);
    const chemin = L('M960 0V26M1200 0V26', '#5a5290', 4) + R(900, 26, 700, 8, '#5a5290') + R(900, 52, 700, 8, '#3a3266') + fois(24, (i) => L(`M${914 + i * 30} 34v18`, '#4a4280', 5)) + L('M900 42C1100 48 1200 38 1320 44S1500 40 1600 44', CY, 4, 'opacity=".6"') + L('M900 46C1060 38 1240 52 1400 46H1600', AMB, 3, 'opacity=".5"');
    const dalles = R(0, 120, 1600, 140, '#0e0b1e') + R(0, 118, 1600, 4, '#554a90') + fois(19, (i) => L(`M${i * 90} 122L${800 + (i * 90 - 800) * 1.6} 260`, '#2c2458', 1.5)) + L('M0 152H1600M0 206H1600', '#2c2458', 1.5);
    return ciel(css + DEFS() + lueur('di-l1', 1420, 270, 380, 300, '#3fa0c0', .22) + lueur('di-l2', 170, 520, 360, 300, '#5a6ad0', .22) + allee + `<g class="di-pc">${chemin}</g>`)
      + sol(DEFS() + dalles)
      + gauche(DEFS() + lueur('di-g', 200, 370, 190, 220, KO, .16) + `<g class="di-g">${G(56, 52, trace(), .74)}${suspects()}</g>`)
      + droite(DEFS() + `<g class="di-r">${baie()}</g>`)
      + haut(DEFS() + G(214, 14, baie(), .42) + G(12, 30, trace(), .37));
  }
  DECORS.diagnostic = { ...DECORS.diagnostic, art, fond: 'linear-gradient(#0e0a22,#1c1640 46%,#182c48 76%,#090712)' };
})();
