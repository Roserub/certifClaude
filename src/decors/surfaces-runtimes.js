(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="sr-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<defs>${lg('fus', ['#fffaf2', '#f1e0dc', '#b595ad', '#6c5282'])}${lg('aile', ['#d9cbe4', '#6f5a94'])}${lg('queue', ['#ffab72', '#d23f5e', '#8c2450'])}${lg('nac', ['#efe6f4', '#8d7aae', '#3c2d5e'])}${lg('cadre', ['#5d548e', '#231c44'])}${lg('fut', ['#2c2358', '#8a7cc0', '#5a4c94', '#231a48'], 1)}${lg('vitre', ['#e6fffb', '#63d6e0', '#1d6f95'])}${lg('piste', ['#6a4470', '#2a2046', '#100b20'])}${lg('nu', ['#ffc09a', '#8a4a86'])}</defs>`;
  const ct = (e = 1.6) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  function tableau() {
    const sol0 = lueur('sr-lt', 150, 430, 220, 260, '#ffb470', 0.2) + `<ellipse cx="170" cy="648" rx="180" ry="13" fill="#07040f" opacity=".5"/>` + R(56, 536, 15, 110, 'url(#sr-fut)') + R(188, 536, 15, 110, 'url(#sr-fut)') + L('M70 556L190 636M190 556L70 636', '#3c3266', 4);
    let s = '';
    s += R(8, 24, 244, 354, 'url(#sr-cadre)', `rx="16" ${ct(4)}`) + L('M22 28H238', '#c3b8f0', 2.500) + R(19, 36, 222, 330, '#0d0a1e', 'rx="9"');
    s += R(30, 47, 200, 60, '#ffc23d', 'rx="8"') + rond(60, 77, 15, 'none', `stroke="${ENCRE}" stroke-width="3"`) + L('M45 77h30M60 62q-14 15 0 30q14-15 0-30', ENCRE, 2.500) + T(150, 89, 'EU ?', 34, ENCRE, 'font-family="monospace"');
    [['API', 0], ['AWS', 1], ['GCP', 0], ['AZ', 0]].forEach(([n, ok], i) => {
      const y = 118 + i * 60, c = ok ? '#53e39a' : '#ff6578';
      s += R(28, y, 204, 52, ok ? '#173f3a' : '#1d1838', 'rx="6"') + L(`M28 ${y + 26}h204`, '#0d0a1e', 2) + T(92, y + 38, n, 34, ok ? '#c8ffe0' : '#a59cc8', 'font-family="monospace"') + rond(200, y + 26, 16, c) + L(ok ? `M191 ${y + 26}l7 7l12-14` : `M193 ${y + 19}l14 14m0-14l-14 14`, ENCRE, 4.500) + (ok ? '' : L(`M52 ${y + 27}h80`, '#ff6578', 3));
    });
    const valise = (x, y, w, h, c) => L(`M${x + w * 0.32} ${y}v-14h${w * 0.36}v14`, '#a99cdc', 4) + R(x, y, w, h, c, `rx="9" ${ct(2)}`) + R(x + w * 0.2, y + 3, 5, h - 6, '#fff', 'opacity=".3"') + R(x + w * 0.7, y + 3, 7, h - 6, '#000', 'opacity=".22"');
    return sol0 + G(0, 172, s) + valise(262, 566, 78, 80, '#6f45c4') + valise(344, 596, 52, 50, '#2a8c7e');
  }
  /* Le signe du bâtiment : l'avion crème aux ailes roses, la tour de contrôle, « GATE 4 », l'aérogare au toit cyan. Dessiné aux cotes de l'enseigne. */
  function enseigne() {
    const P = '#ffb8fa', w = (x, y, l, h) => R(x, y, l, h, '#fff6c0', `rx="7" stroke="${ENCRE}" stroke-width="8"`);
    const fus = 'M145 412C190 378 300 322 405 291C455 280 466 302 448 320C418 358 355 388 272 407C220 420 165 426 145 412Z';
    const aile = (d) => F(d, P, `stroke="${ENCRE}" stroke-width="7" stroke-linejoin="round"`);
    let s = lueur('sr-tl', 520, 460, 330, 300, '#7ff4ee', 0.22) + lueur('sr-pl', 300, 360, 230, 150, '#ff9ae8', 0.3)
      /* l'avion */
      + G(42, 20, F(fus, '#6a3050')) + aile('M106 322L134 314L172 405L134 408Z') + aile('M253 267L281 258L322 318L290 330Z') + F(fus, '#fff3b0', ct(8)) + L('M168 408C250 408 390 360 440 308', '#ff9ac8', 8)
      + [[238, 381], [280, 366], [322, 351], [364, 335]].map(([x, y]) => rond(x, y, 9, '#3a2430')).join('') + aile('M272 385L336 363L399 467L364 476Z')
      + rond(154, 238, 24, '#ffe84a', 'opacity=".25"') + rond(154, 238, 11, '#ffe84a')
      /* la tour */
      + F('M710 486L741 498L690 582H575L567 566H660Z', '#6a2a55') + F('M573 570H651L665 1155H560Z', '#b990ff', ct(5)) + [622, 727, 832, 937, 1042].map((y) => w(585, y, 55, 66)).join('')
      + F('M511 488H716L660 568H567Z', '#d9b4ff', ct(6)) + F('M503 376H721L714 485H511Z', '#8ffbff', ct(6)) + L('M567 378L573 484M655 378L650 484', '#1a2a55', 9) + R(490, 356, 231, 22, '#9448a8', ct(5))
      + L('M612 356V275', '#8a4080', 14) + rond(612, 265, 34, '#ff9ab8', 'opacity=".3"') + rond(612, 265, 18, '#ffb0c4')
      /* la porte 4 */
      + R(166, 684, 292, 93, '#140a18') + R(176, 694, 272, 73, 'none', 'stroke="#ff8cf4" stroke-width="8" rx="4"') + T(312, 756, 'GATE 4', 68, '#fff3c0', 'textLength="240" lengthAdjust="spacingAndGlyphs"')
      /* l'aérogare */
      + F('M516 898L566 924V1155H516Z', '#6a2a55') + F('M105 880Q290 800 520 900V1155H105Z', '#5fe6f6', ct(6)) + L('M105 868Q290 790 520 896', ENCRE, 24) + L('M105 868Q290 790 520 896', '#9ffcff', 13)
      + [130, 207, 284, 361, 438].map((x) => w(x, 912, 63, 108) + w(x, 1038, 63, 92)).join('') + R(264, 1046, 92, 109, '#fff6c0', `stroke="${ENCRE}" stroke-width="8"`) + L('M310 1050V1155', ENCRE, 8);
    return s + R(80, 1150, 620, 26, 'url(#sr-cadre)', `rx="12" ${ct(5)}`);
  }
  const signe = (x, y, k) => G(x - 105 * k, y - 228 * k, enseigne(), k);
  function art() {
    const nuage = (x, y, k, o) => G(x, y, F('M0 40q10-26 44-22q16-34 58-22q30-26 62 4q40-6 50 22q30 2 36 18z', 'url(#sr-nu)'), k, 0, `opacity="${o}"`);
    const vol = lueur('sr-soleil', 1330, 470, 340, 170, '#ff9a6a', 0.35) + nuage(1260, 400, 1.3, 0.5) + nuage(60, 250, 1.4, 0.35);
    const loin = F('M0 132Q180 70 380 118T760 112T1120 96T1600 110V134H0z', '#4a2c5c', 'opacity=".85"');
    const piste = R(0, 132, 1600, 128, 'url(#sr-piste)') + L('M0 134H1600', '#ffb784', 2, 'opacity=".6"') + L('M0 212H1600', '#ffc23d', 3, 'opacity=".6"') + fois(23, (i) => rond(20 + i * 72, 142, 8, '#4be3df', 'opacity=".18"') + rond(20 + i * 72, 142, 3, '#9ffaf4'));
    const puce = (x, n, ok) => R(x, 238, 104, 52, 'url(#sr-cadre)', `rx="10" stroke="${ok ? '#53e39a' : '#6a5f92'}" stroke-width="3"`) + T(x + 40, 272, n, 24, ok ? '#c8ffe0' : '#a59cc8', 'font-family="monospace"') + rond(x + 84, 264, 11, ok ? '#53e39a' : '#ff6578') + L(ok ? `M${x + 78} 264l5 5l8-10` : `M${x + 80} 260l8 8m0-8l-8 8`, ENCRE, 3);
    return ciel(DEFS + etoiles(des(9), 60, 230) + vol)
      + sol(DEFS + loin + piste)
      + gauche(DEFS + `<g class="sr-g">${tableau()}</g>`)
      + droite(DEFS + `<g class="sr-d">${signe(3, 90, 0.62)}</g>`)
      + haut(DEFS + signe(113, 6, 0.24) + puce(25, 'API', 0) + puce(143, 'AWS', 1) + puce(261, 'GCP', 0));
  }
  DECORS['surfaces-runtimes'] = { ...DECORS['surfaces-runtimes'], art, fond: 'linear-gradient(#131c49,#37306a 40%,#954a7b 68%,#e08c5a 85%,#3a1f3a)' };
})();
