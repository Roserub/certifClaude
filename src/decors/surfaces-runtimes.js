(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="sr-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<defs>${lg('fus', ['#fffaf2', '#f1e0dc', '#b595ad', '#6c5282'])}${lg('aile', ['#d9cbe4', '#6f5a94'])}${lg('queue', ['#ffab72', '#d23f5e', '#8c2450'])}${lg('nac', ['#efe6f4', '#8d7aae', '#3c2d5e'])}${lg('cadre', ['#5d548e', '#231c44'])}${lg('fut', ['#2c2358', '#8a7cc0', '#5a4c94', '#231a48'], 1)}${lg('vitre', ['#e6fffb', '#63d6e0', '#1d6f95'])}${lg('piste', ['#6a4470', '#2a2046', '#100b20'])}${lg('nu', ['#ffc09a', '#8a4a86'])}</defs>`;
  const ct = (e = 1.6) => `stroke="${ENCRE}" stroke-width="${e}" stroke-linejoin="round"`;
  /* L'avion de ligne, le même partout : profil, nez à gauche, 410 de long, axe en y = 0. */
  const avion = (train) => {
    let s = F('M176-18L252-56h14L238-18Z', '#6f5a94', ct())
      + F('M312-18L368-100q3-5 9-5h22L380-12Z', 'url(#sr-queue)', ct()) + L('M370-92L392-92', '#ffd0a8', 2)
      + F('M0 6C5-9 32-22 72-23H296C340-22 384-16 406-11q6 3 0 7C372 7 336 19 290 23H82C40 23 8 18 0 6Z', 'url(#sr-fus)', ct())
      + L('M12 10C90 15 220 13 300 6S380-6 398-9', '#c83a5c', 4) + L('M34 17C110 21 220 20 290 16', '#3a2a66', 2, 'opacity=".5"') + L('M40-18Q60-20 90-20H290', '#fff', 2.500, 'opacity=".8"')
      + F('M21-8Q30-15 44-16L48-8 28-5Z', '#1c2450') + fois(24, (i) => R(82 + i * 8.800, -9, 4.200, 7, '#2a3566', 'rx="2"')) + R(66, -12, 9, 22, 'none', 'stroke="#8a6a9a" stroke-width="1.200" rx="3"') + R(298, -11, 8, 19, 'none', 'stroke="#8a6a9a" stroke-width="1.200" rx="3"')
      + F('M338-4L404 5l12 8-2 3-66-6Z', 'url(#sr-aile)', ct());
    if (train) s += L('M74 22v30M196 30v24M214 30v24', '#b8a8d0', 4) + [68, 81, 190, 206, 222].map((x) => rond(x, 56, 7.500, '#0e0a1a', 'stroke="#8f82b8" stroke-width="2"') + rond(x, 56, 2.500, '#d9cbe4')).join('');
    s += F('M142 4H226L318 64q6 5-3 6l-24 0Z', 'url(#sr-aile)', ct()) + L('M148 7H222L306 63', '#f4ecff', 1.800) + L('M226 30l30 22', '#4a3870', 1.500) + F('M312 66l14-18 7 2-13 20Z', '#c83a5c', ct())
      + F('M146 27q0-10 14-10h42q12 3 14 10v8q-2 9-14 10h-42q-14 0-14-18Z', 'url(#sr-nac)', ct()) + `<ellipse cx="150" cy="31" rx="5" ry="13" fill="#1c1436" stroke="#f4ecff" stroke-width="2.500"/>` + F('M216 27l10 3v5l-10 3Z', '#3c2d5e');
    return s;
  };
  function tableau() {
    let s = lueur('sr-lt', 130, 300, 250, 300, '#ffb470', 0.2) + `<ellipse cx="150" cy="648" rx="160" ry="13" fill="#07040f" opacity=".5"/>` + R(56, 370, 15, 276, 'url(#sr-fut)') + R(188, 370, 15, 276, 'url(#sr-fut)') + L('M70 420L190 560M190 420L70 560', '#3c3266', 4);
    s += R(8, 24, 244, 354, 'url(#sr-cadre)', `rx="16" ${ct(4)}`) + L('M22 28H238', '#c3b8f0', 2.500) + R(19, 36, 222, 330, '#0d0a1e', 'rx="9"');
    s += R(30, 47, 200, 60, '#ffc23d', 'rx="8"') + rond(60, 77, 15, 'none', `stroke="${ENCRE}" stroke-width="3"`) + L('M45 77h30M60 62q-14 15 0 30q14-15 0-30', ENCRE, 2.500) + T(150, 89, 'EU ?', 34, ENCRE, 'font-family="monospace"');
    [['API', 0], ['AWS', 1], ['GCP', 0], ['AZ', 0]].forEach(([n, ok], i) => {
      const y = 118 + i * 60, c = ok ? '#53e39a' : '#ff6578';
      s += R(28, y, 204, 52, ok ? '#173f3a' : '#1d1838', 'rx="6"') + L(`M28 ${y + 26}h204`, '#0d0a1e', 2) + T(92, y + 38, n, 34, ok ? '#c8ffe0' : '#a59cc8', 'font-family="monospace"') + rond(200, y + 26, 16, c) + L(ok ? `M191 ${y + 26}l7 7l12-14` : `M193 ${y + 19}l14 14m0-14l-14 14`, ENCRE, 4.500) + (ok ? '' : L(`M52 ${y + 27}h80`, '#ff6578', 3));
    });
    const valise = (x, y, w, h, c) => L(`M${x + w * 0.32} ${y}v-14h${w * 0.36}v14`, '#a99cdc', 4) + R(x, y, w, h, c, `rx="9" ${ct(2)}`) + R(x + w * 0.2, y + 3, 5, h - 6, '#fff', 'opacity=".3"') + R(x + w * 0.7, y + 3, 7, h - 6, '#000', 'opacity=".22"');
    return s + valise(96, 566, 80, 78, '#6f45c4') + valise(182, 594, 58, 50, '#2a8c7e');
  }
  /* La tour de contrôle : fût de béton, vigie vitrée, radar. */
  function tour() {
    return lueur('sr-tl', 230, 150, 190, 150, '#7ff4ee', 0.28) + `<ellipse cx="230" cy="650" rx="170" ry="14" fill="#07040f" opacity=".5"/>`
      + F('M196 646C208 520 206 340 200 214h64C258 340 256 520 272 646Z', 'url(#sr-fut)', ct(2.500)) + L('M216 230C220 360 220 520 213 636', '#b9aee8', 3, 'opacity=".55"') + [262, 326, 390, 454, 518].map((y) => R(227, y, 10, 34, '#ffd08a', 'rx="5" opacity=".75"')).join('')
      + F('M172 178h120l-26 40h-68Z', 'url(#sr-fut)', ct(2.500)) + R(138, 172, 188, 12, 'url(#sr-cadre)', `rx="6" ${ct(2)}`)
      + F('M150 104H314L296 172H168Z', 'url(#sr-vitre)', ct(2.500)) + L('M183 104L193 172M221 104L223 172M259 104L255 172M290 104L280 172', '#1a2a55', 4) + F('M160 110h18l10 56h-8Z', '#fff', 'opacity=".45"')
      + F('M136 104q10-22 96-26q86 4 96 26Z', 'url(#sr-cadre)', ct(2.500)) + L('M150 92q30-11 82-12', '#c3b8f0', 2.500)
      + R(196, 60, 10, 20, '#5d548e') + F('M166 38q36 30 72 0q-36 14-72 0Z', 'url(#sr-fus)', ct()) + L('M202 46l0-16', '#d9cbe4', 3)
      + L('M274 80V14', '#b9aee8', 4) + L('M262 40h24M266 56h16', '#b9aee8', 2.500) + lueur('sr-fb', 274, 12, 22, 22, '#ff5a70', 0.9) + rond(274, 12, 5, '#ff8a96')
      /* la manche à air et les feux de bord */
      + L('M56 646V506', '#b9aee8', 4) + F('M58 506l30 4-2 22-28 4Z', '#f2735a', ct()) + F('M88 510l28 4-2 14-28 4Z', '#fff3e0', ct()) + F('M116 514l26 4-2 6-26 4Z', '#f2735a', ct())
      + F('M280 646l10-58q54-22 104 0v58Z', 'url(#sr-cadre)', ct(2)) + L('M292 590q46-18 96 0', '#ffb784', 2.500);
  }
  function art() {
    const nuage = (x, y, k, o) => G(x, y, F('M0 40q10-26 44-22q16-34 58-22q30-26 62 4q40-6 50 22q30 2 36 18z', 'url(#sr-nu)'), k, 0, `opacity="${o}"`);
    const vol = lueur('sr-soleil', 1330, 470, 340, 170, '#ff9a6a', 0.35) + nuage(1260, 400, 1.3, 0.5) + nuage(60, 250, 1.4, 0.35)
      + `<linearGradient id="sr-tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe6d0" stop-opacity=".7"/><stop offset="1" stop-color="#ffe6d0" stop-opacity="0"/></linearGradient>` + F('M1508 280L1700 246l2 16Z', 'url(#sr-tr)')
      + `<g class="sr-p">${G(1236, 332, avion(false), 0.7, -10)}</g>`;
    const css = '<style>@media(min-width:701px) and (max-width:1500px){.sr-p{transform:translate(-112px,0)}.sr-d{transform:scale(.55);transform-origin:400px 700px}.sr-g{transform:scale(.72);transform-origin:0px 700px}}@media(max-width:700px){.sr-s{display:none}}</style>';
    const loin = F('M0 132Q180 70 380 118T760 112T1120 96T1600 110V134H0z', '#4a2c5c', 'opacity=".85"') + R(330, 100, 150, 32, '#36224e') + F('M330 101q75-34 150 0z', '#36224e') + fois(8, (i) => R(342 + i * 17, 112, 8, 10, '#ffd08a', 'opacity=".55"'));
    const piste = R(0, 132, 1600, 128, 'url(#sr-piste)') + L('M0 134H1600', '#ffb784', 2, 'opacity=".6"') + L('M0 212H1600', '#ffc23d', 3, 'opacity=".6"') + fois(23, (i) => rond(20 + i * 72, 142, 8, '#4be3df', 'opacity=".18"') + rond(20 + i * 72, 142, 3, '#9ffaf4'));
    const panneau = (x, txt, c) => R(x + 20, 150, 6, 40, '#4a3f7a') + R(x + 114, 150, 6, 40, '#4a3f7a') + R(x, 104, 140, 50, 'url(#sr-cadre)', `rx="8" stroke="${c}" stroke-width="2.500"`) + T(x + 70, 138, txt, 22, '#fff', 'font-family="monospace"');
    const puce = (x, n, ok) => R(x, 206, 104, 58, 'url(#sr-cadre)', `rx="10" stroke="${ok ? '#53e39a' : '#6a5f92'}" stroke-width="3"`) + T(x + 40, 250, n, 24, ok ? '#c8ffe0' : '#a59cc8', 'font-family="monospace"') + rond(x + 84, 241, 11, ok ? '#53e39a' : '#ff6578') + L(ok ? `M${x + 78} 241l5 5l8-10` : `M${x + 80} 237l8 8m0-8l-8 8`, ENCRE, 3);
    return ciel(DEFS + etoiles(des(9), 60, 230) + vol)
      + sol(DEFS + loin + piste + `<g class="sr-s">${panneau(440, 'SURFACE', '#ffc23d')}${panneau(1040, 'RUNTIME', '#4be3df')}</g>` + `<ellipse cx="800" cy="184" rx="210" ry="9" fill="#07040f" opacity=".5"/>` + G(646, 139, avion(true), 0.75))
      + gauche(css + DEFS + `<g class="sr-g">${tableau()}</g>`)
      + droite(css + DEFS + `<g class="sr-d">${tour()}</g>`)
      + haut(DEFS + nuage(190, 80, 1, 0.45) + G(30, 156, avion(false), 0.8, -9) + puce(25, 'API', 0) + puce(143, 'AWS', 1) + puce(261, 'GCP', 0));
  }
  DECORS['surfaces-runtimes'] = { ...DECORS['surfaces-runtimes'], art, fond: 'linear-gradient(#131c49,#37306a 40%,#954a7b 68%,#e08c5a 85%,#3a1f3a)' };
})();
