(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles, ENCRE } = DKIT;
  const deg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join('')}</linearGradient>`;
  const bord = (w = 3) => `stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"`;
  const DEFS = '<defs>' + deg('ho-or', [[0, '#fff6c4'], [0.3, '#ffcb45'], [0.72, '#c07f17'], [1, '#7a4a0c']]) + deg('ho-bl', [[0, '#5f92f0'], [1, '#1c2c74']]) + deg('ho-rg', [[0, '#f0657a'], [1, '#761636']]) + deg('ho-p1', [[0, '#f2bd96'], [0.6, '#dc9a72'], [1, '#a8633f']]) + deg('ho-p2', [[0, '#b87e58'], [0.6, '#93593a'], [1, '#5c3220']]) + deg('ho-bois', [[0, '#c98b52'], [1, '#6d3c20']]) + deg('ho-pg', [[0, '#fffaf0'], [1, '#d6c3bd']]) + deg('ho-cuir', [[0, '#35b3a2'], [1, '#0f4a48']], 1, 1) + deg('ho-cone', [[0, '#fff0cc', 0.22], [1, '#fff0cc', 0]]) + deg('ho-metal', [[0, '#d9d6f2'], [1, '#55508c']], 1, 0) + deg('ho-alu', [[0, '#5b6782'], [0.22, '#f4f9ff'], [0.45, '#b7c3d8'], [0.75, '#6f7c99'], [1, '#a9b6cf']], 1, 0) + deg('ho-rouge', [[0, '#7a1430'], [0.25, '#ff6a6a'], [0.6, '#d22f48'], [1, '#701028']], 1, 0) + deg('ho-creme', [[0, '#fffbe2'], [1, '#c9a878']]) + deg('ho-cyan', [[0, '#8ff2fa'], [1, '#1f8ea8']]) + '<linearGradient id="ho-fg" gradientUnits="userSpaceOnUse" x1="-282" y1="0" x2="-206" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="ho-fondu" maskUnits="userSpaceOnUse" x="-340" y="-220" width="480" height="440"><rect x="-340" y="-220" width="480" height="440" fill="url(#ho-fg)"/></mask>' + '</defs>';
  /* Le passage du témoin, en gros plan : la main qui donne (en bas) et celle qui reçoit (en haut), la même main en miroir.
     Repère d'une main : le témoin est l'axe x = 0, le bras arrive de la gauche ; le tout est ensuite penché de 35°. */
  const BRAS = 'M-118 -38C-160 -46 -200 -66 -246 -66C-260 -66 -272 -62 -282 -58L-282 58C-260 66 -232 68 -196 60C-162 52 -140 44 -112 46Z';
  const PAUME = 'M-124 -36C-100 -48 -74 -66 -40 -72Q-16 -72 -14 -54L-16 52Q-18 72 -40 70C-66 68 -92 50 -116 46Z';
  /* un doigt : de la jointure (x -34) au bout replié derrière le témoin */
  const doigt = (y, h, x1) => `M-36 ${y}C-12 ${y - 4} 12 ${y - 1} ${x1 - 16} ${y + 1}C${x1 + 3} ${y + 3} ${x1 + 5} ${y + h - 5} ${x1 - 13} ${y + h - 1}C8 ${y + h + 2} -14 ${y + h} -36 ${y + h}Z`;
  const DOIGTS = [[-68, 35, 43], [-33, 36, 49], [3, 34, 45], [37, 31, 34]];
  const POUCE = 'M-108 -30C-92 -62 -66 -84 -34 -94C-14 -101 8 -101 20 -90C31 -78 22 -64 8 -66C-10 -69 -22 -66 -36 -56C-52 -46 -62 -30 -78 -20Z';
  function main(p, manche) {
    const peau = `url(#ho-${p})`, ombre = p === 'p1' ? '#8a4a30' : '#3f2014', clair = p === 'p1' ? '#ffd9bd' : '#d39a74';
    const tout = [BRAS, PAUME, POUCE, ...DOIGTS.map((d) => doigt(...d))];
    let s = tout.map((d) => L(d, ENCRE, 7)).join('') + F(BRAS, peau) + F(PAUME, peau);
    /* le muscle de l'avant-bras et le tendon du poignet */
    s += L('M-262 -44C-224 -46 -180 -30 -128 -24', clair, 7, 'opacity=".45"') + L('M-268 40C-224 50 -180 36 -120 32', ombre, 10, 'opacity=".35"') + L('M-118 -6Q-80 -14 -42 -34M-116 8Q-82 6 -40 2M-116 20Q-84 24 -44 36', clair, 3, 'opacity=".35"');
    DOIGTS.forEach(([y, h, x1]) => {
      s += F(doigt(y, h, x1), peau) + L(`M-34 ${y + h - 1}C-12 ${y + h + 1} 8 ${y + h + 1} ${x1 - 14} ${y + h - 2}`, ombre, 3) + L(`M-24 ${y + 8}C-6 ${y + 5} 10 ${y + 7} ${x1 - 16} ${y + 9}`, clair, 5, 'opacity=".5"')
        + L(`M6 ${y + 5}q6 ${h / 2 - 5} 1 ${h - 11}M11 ${y + 9}q4 ${h / 2 - 9} 1 ${h - 18}`, ombre, 1.6, 'opacity=".75"') + L(`M-38 ${y + 7}q7 ${h / 2 - 7} 0 ${h - 14}`, clair, 3, 'opacity=".4"') + L(`M-47 ${y + 7}q-6 ${h / 2 - 7} 0 ${h - 14}`, ombre, 1.8, 'opacity=".55"');
    });
    /* le pouce passe par-dessus, son ongle */
    s += L('M-76 -18C-62 -30 -52 -46 -34 -55', ombre, 9, 'opacity=".4"') + F(POUCE, peau) + L(POUCE.slice(0, POUCE.indexOf('C8 -66') > 0 ? POUCE.indexOf('C8 -66') : POUCE.length), ENCRE, 3) + L('M8 -66C-10 -69 -22 -66 -36 -56C-52 -46 -62 -30 -78 -20', ombre, 3)
      + L('M-94 -46C-76 -70 -50 -86 -24 -91', clair, 6, 'opacity=".5"') + L('M-40 -88q10 12 8 24', ombre, 1.8, 'opacity=".7"') + F('M-6 -93C6 -96 18 -91 20 -84C21 -78 12 -77 2 -79C-8 -81 -14 -90 -6 -93Z', p === 'p1' ? '#f3bfae' : '#b9796a', `stroke="${ombre}" stroke-width="1.8"`) + L('M-2 -90q8-2 14 3', '#fff', 2.4, 'opacity=".7"');
    return s + manche;
  }
  const manche = (c, f, lis) => { const d = 'M-206 -68C-236 -74 -276 -72 -306 -66L-306 66C-270 74 -238 74 -204 66Q-190 0 -206 -68Z'; return F(d, `url(#${c})`, bord(3.5)) + F('M-206 -68Q-190 0 -204 66L-224 69Q-210 0 -226 -70Z', f, bord(2.5)) + L('M-272 -40Q-262 -30 -234 -40M-268 30Q-262 18 -232 26', lis, 3, 'opacity=".55"'); };
  function temoin() {
    let s = R(-27, -232, 54, 464, 'url(#ho-alu)', `rx="12" ${bord(3.5)}`);
    for (const [y, h, f] of [[-214, 30, 'url(#ho-rouge)'], [-22, 44, 'url(#ho-rouge)'], [184, 30, 'url(#ho-rouge)']]) s += R(-27, y, 54, h, f, `stroke="${ENCRE}" stroke-width="2"`);
    return s + `<ellipse cy="-232" rx="27" ry="9" fill="#e8f0f8" stroke="${ENCRE}" stroke-width="3"/><ellipse cy="-232" rx="19" ry="5" fill="#2a3346"/>` + R(-15, -222, 7, 440, '#fff', 'rx="3" opacity=".75"') + R(12, -222, 3, 440, '#fff', 'opacity=".35"');
  }
  function relais() {
    const bas = G(0, 98, main('p1', manche('ho-creme', '#e8753f', '#8a5a30')));
    const hautM = `<g transform="translate(0 -104) scale(-1 1)">${main('p2', manche('ho-cyan', '#1d5f8f', '#0c3a5a'))}</g>`;
    return `<g transform="translate(188 342) rotate(-35) scale(.91)">${temoin()}<g mask="url(#ho-fondu)">${bas}</g><g transform="scale(-1 1)"><g mask="url(#ho-fondu)"><g transform="scale(-1 1)">${hautM}</g></g></g></g>`;
  }
  /* Le mât de projecteurs, loin derrière. */
  function mat(x, k, t = 86) {
    let s = F(`M${x - 190 * k} 640L${x - 14} ${t + 20}H${x + 14}L${x - 40 * k} 640Z`, 'url(#ho-cone)') + R(x - 5, t + 24, 10, 616 - t, '#121a48') + L(`M${x - 5} ${t + 60}` + 'l10 40l-10 40'.repeat(t > 200 ? 3 : 5), '#2c3878', 2);
    s += lueur(`ho-m${x}`, x, t, 130, 80, '#fff2cc', 0.5) + R(x - 56, t - 28, 112, 58, '#151d4e', 'rx="6" stroke="#3a4690" stroke-width="2"');
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s += rond(x - 39 + i * 26, t - 12 + j * 27, 9, '#fff6da') + rond(x - 39 + i * 26, t - 12 + j * 27, 14, '#fff2cc', 'opacity=".22"');
    return s;
  }
  function runbook() {
    const h = des(12);
    let s = `<ellipse cx="190" cy="652" rx="180" ry="20" fill="#16050c" opacity=".55"/>`;
    /* le banc de touche */
    s += R(26, 560, 20, 92, 'url(#ho-metal)') + R(320, 560, 20, 92, 'url(#ho-metal)') + F('M6 540H356L372 566H20z', 'url(#ho-bois)', `stroke="${ENCRE}" stroke-width="3"`) + R(20, 566, 352, 18, '#5c3018', `stroke="${ENCRE}" stroke-width="3"`);
    /* le classeur ouvert, appuyé */
    s += G(20, 266, F('M-4 8Q-4 -6 10 -6H176q14 0 14 14V284H-4z', 'url(#ho-cuir)', `stroke="${ENCRE}" stroke-width="4"`) + R(12, 8, 164, 272, 'url(#ho-pg)', 'rx="4"') + T(98, 44, 'runbook', 25, '#2b1c4a', 'font-family="monospace"') + L('M34 58H160', '#c2365a', 3)
      + ['accès', 'alertes', 'rollback', 'eval'].map((t, i) => { const y = 96 + i * 48; return R(26, y - 15, 20, 20, '#fff', 'rx="4" stroke="#5a4a78" stroke-width="2.5"') + L(`M30 ${y - 6}l5 6l12-15`, '#1f9d6a', 4.5) + T(106, y + 2, t, 18, '#2b1c4a', 'font-family="monospace"') + L(`M58 ${y + 15}h${70 + h() * 40}`, '#a898ba', 4); }).join('')
      + [40, 110, 180, 240].map((y) => rond(4, y, 5, '#082624') + L(`M3 ${y}h16`, '#e4e2f6', 5)).join(''));
    /* le trousseau du compte de service */
    s += G(122, 590, rond(0, 0, 24, 'none', 'stroke="#e4e2f6" stroke-width="7"') + [[-24, '#f4bb38'], [8, '#a8a4d4']].map(([a, c]) => G(0, 22, rond(0, 12, 13, 'none', `stroke="${c}" stroke-width="9"`) + R(-5, 24, 10, 50, c) + R(4, 56, 14, 8, c) + R(4, 70, 10, 8, c), 1, a)).join('') + R(30, -8, 70, 28, '#201b48', 'rx="6" stroke="#ffc23d" stroke-width="2.5"') + T(65, 12, 'svc', 18, '#ffe6a6', 'font-family="monospace"'), 0.78);
    /* le bipeur d'astreinte, posé sur le banc */
    s += R(228, 484, 130, 66, 'url(#ho-bl)', `rx="12" stroke="${ENCRE}" stroke-width="4"`) + R(240, 494, 106, 40, '#090717', 'rx="6"') + T(293, 525, '03:00', 30, '#ffb547', 'font-family="monospace"') + R(250, 476, 26, 8, '#8b82d0', 'rx="3"');
    return s;
  }
  /* Les gradins pleins, puis la piste rouge à couloirs. */
  function piste() {
    const h = des(41), COUL = ['#ffd98a', '#9fdcff', '#ff9fc0', '#fff1dc', '#8d86d0'];
    let s = R(0, 6, 1600, 104, '#221c52') + R(0, 2, 1600, 6, '#6a63a8');
    /* un chemin par couleur et par rang : la foule reste du fond */
    for (let r = 0; r < 5; r++) {
      const y = 18 + r * 18, tetes = COUL.map(() => '');
      s += R(0, y + 8, 1600, 5, '#3c347a');
      for (let x = (r % 2) * 9 + 6; x < 1600; x += 18) if (h() > 0.22) tetes[Math.floor(h() * 5)] += `M${x - 3.4} ${y - 1}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0zM${x - 6} ${y + 8}q6-11 12 0z`;
      s += tetes.map((d, i) => F(d, COUL[i], 'opacity=".45"')).join('');
    }
    for (let x = 100; x < 1600; x += 200) s += L(`M${x} 8v102`, '#15103a', 12);
    s += R(0, 104, 1600, 12, '#141038') + F('M0 116H1600V260H0z', 'url(#ho-sol)') + L('M0 116H1600', '#ffe6c8', 4);
    [140, 172, 214].forEach((y, i) => { s += L(`M0 ${y}H1600`, '#fff3dc', 3 + i, 'opacity=".7"'); });
    return `<defs>${deg('ho-sol', [[0, '#b9503d'], [1, '#6a2232']])}</defs>` + s;
  }
  function art() {
        return ciel(DEFS + etoiles(des(5), 70, 330) + mat(270, -0.5, 340) + mat(1425, 0.8))
      + sol(DEFS + piste())
      + gauche(DEFS + runbook())
      + droite(DEFS + lueur('ho-halo', 200, 340, 190, 250, '#ffe2b0', 0.22) + `<g class="k">${relais()}</g>`)
      + haut(DEFS + G(88, -28, relais(), 0.54));
  }
  DECORS.handoff = { ...DECORS.handoff, art, fond: 'linear-gradient(#0a1238,#232566 45%,#5a3a70 calc(100% - 300px),#b87262 calc(100% - 250px),#3a1a2c)' };
})();
