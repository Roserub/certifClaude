(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, halo, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const lg = (id, c, h = 0) => `<linearGradient id="sr-${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const DEFS = `<defs>${lg('fus', ['#fffaf2', '#f1e0dc', '#b595ad', '#6c5282'])}${lg('aile', ['#d9cbe4', '#6f5a94'])}${lg('queue', ['#ffab72', '#d23f5e', '#8c2450'])}${lg('nac', ['#efe6f4', '#8d7aae', '#3c2d5e'])}${lg('cadre', ['#5d548e', '#231c44'])}${lg('fut', ['#2c2358', '#8a7cc0', '#5a4c94', '#231a48'], 1)}${lg('vitre', ['#e6fffb', '#63d6e0', '#1d6f95'])}${lg('piste', ['#6a4470', '#2a2046', '#100b20'])}${lg('nu', ['#ffc09a', '#8a4a86'])}${lg('cuir', ['#5a4fa0', '#2c2360', '#191238'])}${lg('chrome', ['#f4f6ff', '#8d97c4', '#3a3d68'])}${lg('montant', ['#2a2150', '#8a7fb8', '#332860'], 1)}${lg('dalle', ['#4a3268', '#241a42', '#100b20'])}</defs>`;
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
    const sol0 = lueur('sr-lt', 150, 430, 142, 250, '#ffb470', 0.2) + `<ellipse cx="190" cy="648" rx="178" ry="13" fill="#07040f" opacity=".5"/>` + R(56, 536, 15, 110, 'url(#sr-fut)') + R(188, 536, 15, 110, 'url(#sr-fut)') + L('M70 556L190 636M190 556L70 636', '#3c3266', 4);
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
  /* L'avion sur la piste : son ombre, ses feux, le phare du train avant. */
  function piste() {
    return `<ellipse cx="200" cy="494" rx="186" ry="9" fill="#07040f" opacity=".55"/>`
      + lueur('sr-ph', 60, 492, 52, 10, '#fff3c8', 0.9) + G(13, 431, avion(true), 0.92)
      + lueur('sr-f1', 359, 332, 20, 20, '#ff5a70', 0.95) + rond(359, 332, 4, '#ffb0b8')
      + lueur('sr-f2', 305, 495, 18, 18, '#6dffb0', 0.9) + rond(305, 495, 3.500, '#d5ffe6')
      + lueur('sr-f3', 211, 409, 16, 16, '#ff5a70', 0.9) + rond(211, 409, 3, '#ffc0c8')
      + lueur('sr-f4', 40, 464, 14, 14, '#fff6d0', 0.9) + rond(40, 464, 2.500, '#fff');
  }
  /* La rangée de sièges de la salle d'embarquement : cuir marine, accoudoirs et poutre chromés. */
  function sieges() {
    const siege = (x) => F(`M${x + 8} 640L${x + 14} 578Q${x + 16} 566 ${x + 30} 566H${x + 80}Q${x + 94} 566 ${x + 96} 578L${x + 102} 640Z`, 'url(#sr-cuir)', ct(3))
      + L(`M${x + 22} 575H${x + 88}`, '#ffb98e', 2.500, 'opacity=".85"') + L(`M${x + 38} 582L${x + 35} 630M${x + 72} 582L${x + 75} 630`, '#150f30', 2, 'opacity=".7"')
      + F(`M${x + 4} 640H${x + 106}L${x + 110} 654Q${x + 110} 662 ${x + 100} 662H${x + 10}Q${x} 662 ${x} 654Z`, 'url(#sr-cuir)', ct(3)) + L(`M${x + 10} 644H${x + 100}`, '#a99cdc', 2);
    const bras = (x) => L(`M${x} 664V626q0-7 7-7h9`, ENCRE, 8) + L(`M${x} 664V626q0-7 7-7h9`, '#8d97c4', 4);
    return `<ellipse cx="200" cy="687" rx="184" ry="8" fill="#07040f" opacity=".5"/>`
      + [58, 326].map((x) => F(`M${x} 668h16l6 16h16v6h-60v-6h16Z`, 'url(#sr-chrome)', ct(2.500))).join('')
      + siege(24) + siege(145) + siege(266) + R(16, 662, 368, 11, 'url(#sr-chrome)', `rx="5" ${ct(2.500)}`) + [12, 130, 251, 372].map(bras).join('');
  }
  /* La baie vitrée : montants métalliques d'un bout à l'autre, piste derrière, « Porte 4 » suspendu au plafond. */
  function baie() {
    const montant = (x) => R(x, 0, 16, 640, 'url(#sr-montant)', `stroke="${ENCRE}" stroke-width="2.500"`) + L(`M${x + 4} 4V636`, '#d9cbf4', 1.500, 'opacity=".55"');
    const tarmac = R(0, 500, 1600, 140, 'url(#sr-piste)') + L('M0 501H1600', '#ffb784', 2, 'opacity=".65"') + L('M0 590H1600', '#ffc23d', 3, 'opacity=".5"')
      + fois(26, (i) => rond(12 + i * 63, 512, 7, '#4be3df', 'opacity=".18"') + rond(12 + i * 63, 512, 2.500, '#9ffaf4')) + fois(12, (i) => R(40 + i * 140, 548, 60, 3, '#ffe6d0', 'opacity=".35"'));
    const reflets = F('M1250 0h60L1150 640h-60ZM1440 0h24L1304 640h-24ZM120 0h40L0 640h-40Z', '#fff', 'opacity=".05"');
    const panneau = L('M1292 0V236M1432 0V236', '#8d82c0', 4) + lueur('sr-pp', 1362, 270, 160, 90, '#ffc23d', 0.22)
      + R(1260, 232, 204, 74, 'url(#sr-cadre)', `rx="10" ${ct(4)}`) + L('M1272 237H1452', '#c3b8f0', 2.500) + R(1270, 242, 184, 54, '#ffc23d', 'rx="5"')
      + T(1350, 281, 'Porte 4', 35, ENCRE) + L('M1420 269h24m-10-11l11 11-11 11', ENCRE, 5);
    return `<style>@media(max-width:700px){.sr-tarmac{display:none}}</style><g class="sr-tarmac">${tarmac}</g>` + reflets + [28, 248, 1206, 1562].map(montant).join('') + R(0, 0, 1600, 12, 'url(#sr-cadre)') + panneau;
  }
  /* Le sol ciré de l'aérogare, au pied de la baie. */
  function parquet() {
    return R(0, 66, 1600, 58, 'url(#sr-cadre)') + L('M0 67H1600', '#cdbcf4', 3, 'opacity=".8"') + L('M0 104H1600', '#171030', 2)
      + R(0, 122, 1600, 138, 'url(#sr-dalle)') + L('M0 123H1600', '#ffb784', 2, 'opacity=".45"')
      + fois(15, (i) => { const x = i * 115 - 5; return L(`M${x} 124L${800 + (x - 800) * 1.35} 260`, '#c9a6e8', 1.500, 'opacity=".16"'); }) + L('M0 170H1600', '#c9a6e8', 1.500, 'opacity=".14"')
      + [200, 680, 1180, 1480].map((x) => F(`M${x} 124h46l-16 136h-50Z`, '#ffb48a', 'opacity=".07"')).join('');
  }
  function art() {
    const nuage = (x, y, k, o) => G(x, y, F('M0 40q10-26 44-22q16-34 58-22q30-26 62 4q40-6 50 22q30 2 36 18z', 'url(#sr-nu)'), k, 0, `opacity="${o}"`);
    const vol = lueur('sr-soleil', 1300, 500, 380, 160, '#ff9a6a', 0.45) + nuage(1225, 340, 1.1, 0.4) + nuage(60, 250, 1.4, 0.3);
    const puce = (x, n, ok) => R(x, 10, 104, 46, 'url(#sr-cadre)', `rx="10" stroke="${ok ? '#53e39a' : '#6a5f92'}" stroke-width="3"`) + T(x + 40, 41, n, 22, ok ? '#c8ffe0' : '#a59cc8', 'font-family="monospace"') + rond(x + 84, 33, 11, ok ? '#53e39a' : '#ff6578') + L(ok ? `M${x + 78} 33l5 5l8-10` : `M${x + 80} 29l8 8m0-8l-8 8`, ENCRE, 3);
    /* Le téléphone : le même coin de salle, en petit. */
    const tel = L('M150 64V82M240 64V82', '#8d82c0', 3) + R(126, 80, 138, 46, 'url(#sr-cadre)', `rx="8" ${ct(3)}`) + R(133, 86, 124, 34, '#ffc23d', 'rx="4"') + T(195, 112, 'Porte 4', 25, ENCRE)
      + G(85, -92, piste() + sieges(), 0.55).replace(/id="sr-/g, 'id="sr-t-').replace(/url\(#sr-(ph|f\d)\)/g, 'url(#sr-t-$1)');
    return ciel(DEFS + etoiles(des(9), 60, 230) + vol + baie())
      + sol(DEFS + parquet())
      + gauche(DEFS + `<g class="sr-g">${tableau()}</g>`)
      + droite(DEFS + `<g class="sr-d">${piste()}${sieges()}</g>`)
      + haut(DEFS + puce(25, 'API', 0) + puce(143, 'AWS', 1) + puce(261, 'GCP', 0) + tel);
  }
  DECORS['surfaces-runtimes'] = { ...DECORS['surfaces-runtimes'], art, fond: 'linear-gradient(#131c49,#37306a 40%,#954a7b 68%,#e08c5a 85%,#3a1f3a)' };
})();
