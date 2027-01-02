(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="di-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const U = (id) => `url(#di-${id})`;
  const DEFS = () => `<defs>${lg('met', ['#d6d0f8', '#786fae', '#3a3266'], 1, 1)}${lg('flanc', ['#463d74', '#17122e'], 1, 0)}${lg('fond', ['#080614', '#1a1434'], 1, 0)}${lg('srv', ['#5a5290', '#2c2552'])}${lg('ecr', ['#15283f', '#070e1c'])}${lg('dessus', ['#b8b0e4', '#6a62a0'])}${lg('pelage', ['#ffc87c', '#ffa24c', '#f28a3a'])}<radialGradient id="di-oeil" cx=".5" cy=".92" r=".75"><stop offset="0" stop-color="#a5ee7c"/><stop offset=".45" stop-color="#2f7a55"/><stop offset=".8" stop-color="#1d1030"/></radialGradient></defs>`;
  const ct = (e = 3) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  const OK = '#4fe39a', KO = '#ff4f6d', AMB = '#ffb547', CY = '#55e0e0';
  const ombre = (x, y, rx, ry = 14, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#03020a" opacity="${o}"/>`;
  const corde = (d, c, e = 9) => L(d, ENCRE, e + 6) + L(d, c, e) + L(d, '#fff', 2, 'opacity=".3"');
  /* Un chaton roux tigré couché sur la baie, tout content, qui tient entre ses pattes le câble qu'il vient de dénuder.
     Pour rester mignon : grands yeux ronds, joues roses, petite bouche avec un bout de langue, aucune pointe (ni croc, ni poil hérissé). */
  function chat() {
    const k = (e = 3.5) => ct(e), roux = U('pelage'), raie = '#d2662a', creme = '#fff0d6', rose = '#ff8fab';
    /* la queue remonte en point d'interrogation */
    const Q = 'M330 272C372 270 386 236 378 204C372 178 368 160 350 158C336 157 332 172 343 178';
    const queue = L(Q, ENCRE, 33) + L(Q, '#f7923f', 26) + L(Q, raie, 26, 'stroke-dasharray="9 27" stroke-dashoffset="-34" stroke-linecap="butt"') + L('M352 158C336 157 332 172 343 178', creme, 24);
    const corps = F('M128 298C120 226 176 180 250 184C322 188 368 226 364 266C362 290 346 300 320 300Z', roux, k())
      + L('M268 192q8 16 4 30M298 198q5 15-2 28M325 212q0 13-9 22', raie, 11, 'opacity=".9"')
      /* la cuisse et la patte arrière */
      + L('M272 296C264 256 296 236 324 246C340 252 350 266 350 280', ENCRE, 3.5)
      + F('M262 300C260 282 278 278 296 280C314 282 320 298 310 301H270Q262 301 262 300Z', creme, k(3)) + L('M282 300v-8M296 301v-8', '#d39b74', 2.5);
    const tete = G(0, 0,
      /* les oreilles, au bout arrondi */
      F('M72 166C66 136 68 108 76 94Q82 84 93 91C110 101 126 113 138 124Z', roux, k()) + F('M82 146C79 128 80 114 84 105Q86 101 91 104C101 110 110 117 118 124Z', rose)
      + F('M244 166C250 136 248 108 240 94Q234 84 223 91C206 101 190 113 178 124Z', roux, k()) + F('M234 146C237 128 236 114 232 105Q230 101 225 104C215 110 206 117 198 124Z', rose)
      /* la tête, toute ronde, aux joues rebondies */
      + F('M158 108C208 108 244 136 250 178Q253 196 262 210Q252 213 250 218C240 252 204 268 158 268C112 268 76 252 66 218Q64 213 54 210Q63 196 66 178C72 136 108 108 158 108Z', roux, k())
      + F('M151 111C152 128 154 142 158 142C162 142 164 128 165 111Q158 109 151 111ZM127 116C131 128 137 138 141 137C145 136 143 125 141 112Q133 113 127 116ZM189 116C185 128 179 138 175 137C171 136 173 125 175 112Q183 113 189 116Z', raie)
      + L('M72 190q11 1 19 7M244 190q-11 1-19 7', raie, 7)
      /* le museau */
      + `<ellipse cx="158" cy="234" rx="38" ry="25" fill="${creme}"/>`
      /* les grands yeux ronds */
      + [117, 199].map((x) => rond(x, 192, 25, U('oeil'), k()) + rond(x - 8, 183, 9.5, '#fff') + rond(x + 9, 202, 4.5, '#fff') + rond(x + 10, 184, 2.2, '#fff', 'opacity=".85"')).join('')
      /* les joues roses */
      + [85, 231].map((x) => `<ellipse cx="${x}" cy="226" rx="17" ry="10" fill="#ff5f86" opacity=".48"/>` + L(`M${x - 8} 229l4-6M${x} 230l4-6M${x + 8} 229l4-6`, '#fff', 2, 'opacity=".55"')).join('')
      /* la petite truffe, la bouche et le bout de langue */
      + F('M150 219Q158 215 166 219Q164 225 158 228Q152 225 150 219Z', '#f26d8f', k(2))
      + F('M151 238Q158 243 165 238Q166 251 158 251Q150 251 151 238Z', rose, k(2.5))
      + L('M158 228v4M144 232q3 9 14 0q11 9 14 0', ENCRE, 3));
    const moustaches = L('M100 233Q76 231 52 236M103 243Q84 249 66 261M216 233Q240 231 264 236M213 243Q232 249 250 261', '#fff6e8', 2.2, 'opacity=".95"');
    /* le câble réseau : le chaton le tient sous son menton, le bout dénudé montre les paires de cuivre */
    const gaine = (d) => L(d, ENCRE, 18) + L(d, '#2fb8d8', 12.5) + L(d, '#d8fbff', 3, 'opacity=".7" transform="translate(0 -3)"');
    const brins = [['#ff9440', 'M66 270C54 262 46 252 36 252'], ['#4fe39a', 'M66 272C52 274 46 268 34 272'], ['#fff3dc', 'M66 268C58 256 54 244 46 236']].map(([c, d]) => L(d, ENCRE, 7) + L(d, c, 4) + rond(+d.split(' ').at(-2), +d.split(' ').at(-1), 3.5, c, ct(1.5))).join('');
    const cable = gaine('M30 262C12 272 14 298 30 314S60 342 56 372') + rond(30, 262, 6, '#2fb8d8', ct(2)) + brins
      + gaine('M68 270C90 282 124 277 158 278C196 279 232 268 242 292C252 318 228 326 234 350S250 372 246 392');
    /* les pattes avant, deux moufles posées par-dessus le câble */
    const patte = (x) => F(`M${x - 22} 282C${x - 22} 266 ${x - 12} 260 ${x} 260C${x + 12} 260 ${x + 22} 266 ${x + 22} 282C${x + 28} 292 ${x + 31} 300 ${x + 29} 308C${x + 27} 321 ${x + 14} 326 ${x} 326C${x - 14} 326 ${x - 27} 321 ${x - 29} 308C${x - 31} 300 ${x - 28} 292 ${x - 22} 282Z`, roux, k())
      + F(`M${x - 28} 299Q${x - 12} 291 ${x} 296Q${x + 12} 291 ${x + 28} 299Q${x + 31} 304 ${x + 29} 308C${x + 27} 321 ${x + 14} 326 ${x} 326C${x - 14} 326 ${x - 27} 321 ${x - 29} 308Q${x - 31} 304 ${x - 28} 299Z`, creme, k(3)) + L(`M${x - 10} 323q-2-6 0-11M${x + 10} 323q2-6 0-11`, '#d39b74', 2.8);
    /* des étincelles de dessin animé, petites et rondes */
    const etoile = (x, y, r, c) => F(`M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, c);
    const etincelle = lueur('di-et', 38, 254, 46, 46, '#aef4ff', .75) + etoile(30, 230, 13, '#fff6b0') + etoile(16, 260, 8, '#ffd25e') + etoile(52, 214, 7, '#aef4ff');
    return queue + corps + tete + moustaches + etincelle + cable + patte(106) + patte(210);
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
  DECORS.diagnostic = { art, gens: [], fond: 'linear-gradient(#0e0a22,#1c1640 46%,#182c48 76%,#090712)' };
})();
