(() => {
  const { ciel, sol, gauche, droite, haut, rond, halo, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="sdk-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const U = (n) => `url(#sdk-${n})`;
  const tr = (e) => `stroke="${ENCRE}" stroke-width="${e}"`;
  const defs = () => `<defs>${lg('or', ['#fff1b8', '#e0a32e', '#7c4c10'], 1, 1)}${lg('azur', ['#d8fbff', '#45c6e6', '#135f8c'], 1, 1)}${lg('bois', ['#b4653a', '#74341c', '#3a180c'], 1, 1)}${lg('acier', ['#d7dcf0', '#767ea6', '#2c3054'], 1, 1)}${lg('nuit', ['#33224e', '#150c2a'])}${lg('velours', ['#d2264c', '#7d0e30', '#c01f45', '#55061f'], 1, 0)}${lg('nuage', ['#ffffff', '#c9eefa', '#7fb6d6'])}${lg('sol', ['#a65f36', '#5b2a1a'])}</defs>`;
  const ombre = (x, y, rx, ry = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0c0312" opacity=".5"/>`;
  const vis = (x, y) => rond(x, y, 3.5, U('or'), tr(1.2));

  /* La boucle : un anneau fléché portant Claude et trois outils. « m » : sa matière. */
  const boucle = (m, r = 80) => {
    const pt = (a, d = r) => [Math.sin(a * Math.PI / 180) * d, -Math.cos(a * Math.PI / 180) * d];
    const noeud = (a, signe, claude) => { const [x, y] = pt(a); return G(x, y, rond(3, 4, 22, '#0c0312', 'opacity=".4"') + rond(0, 0, 22, U(m), tr(3)) + rond(0, 0, 16, claude ? '#cf5b35' : U('nuit'), tr(1.5)) + signe + L('M-17-7Q-13-18-2-19', '#fff', 2.5, 'opacity=".7"')); };
    return rond(0, 0, r, 'none', `stroke="${ENCRE}" stroke-width="19"`) + rond(0, 0, r, 'none', `stroke="${U(m)}" stroke-width="13"`) + L(`M${pt(285, r + 3)}A${r + 3} ${r + 3} 0 0 1 ${pt(345, r + 3)}`, '#fff', 2.5, 'opacity=".7"')
      + [78, 198, 318].map((a) => { const [x, y] = pt(a); return G(x, y, F('M-13-13L15 0-13 13z', U(m), tr(3)), 1, a); }).join('')
      + noeud(0, fois(4, (i) => L('M0-10V10', '#fff3dc', 3.5, `transform="rotate(${i * 45})"`)), true)
      + noeud(120, L('M-9-7l7 7-7 7M1 8h9', '#ffe49a', 3.2))
      + noeud(240, rond(-2, -2, 6.5, 'none', 'stroke="#ffe49a" stroke-width="3"') + L('M3 3l7 7', '#ffe49a', 3.5));
  };
  const plaque = (n, nom, l = 150) => R(-l / 2, -38, l, 34, U('or'), `rx="7" ${tr(3)}`) + rond(-l / 2 + 19, -21, 12, U('nuit'), tr(1.5)) + T(-l / 2 + 19, -15, n, 17, '#fff1b8') + T(13, -14, nom, 19, ENCRE) + vis(l / 2 - 9, -21);

  /* 1 : la Messages API. Rien ne tourne sans ta main : une manivelle. */
  const manivelle = () => ombre(0, 2, 92) + F('M-48-40L-16-170H16L48-40Z', U('bois'), tr(4)) + G(0, -170, boucle('or'))
    + R(-84, -46, 168, 46, U('bois'), `rx="8" ${tr(4)}`) + G(0, 2, plaque(1, 'API'))
    + G(0, -170, rond(0, 0, 25, U('or'), tr(3)) + fois(8, (i) => R(-4, -31, 8, 9, U('or'), `${tr(1.5)} transform="rotate(${i * 45})"`)) + L('M0 0L34-34', ENCRE, 15) + L('M0 0L34-34', U('acier'), 9) + rond(0, 0, 9, U('acier'), tr(2.5))
      + R(28, -43, 40, 18, U('bois'), `rx="9" ${tr(3)}`) + rond(34, -34, 7, U('acier'), tr(2)));
  /* 2 : le tool runner. La même boucle, remontée par une aide : ressort et clé. */
  const ressort = () => {
    let sp = 'M0 0'; for (let k = 1; k <= 66; k++) { const a = k / 3.4, d = k * 0.5; sp += `L${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`; }
    return ombre(0, 2, 98) + R(-16, -96, 32, 56, U('acier'), tr(3)) + G(0, -170, boucle('or'))
      + G(0, -170, rond(0, 0, 40, U('or'), tr(4)) + rond(0, 0, 33, '#221336') + L(sp, '#ffd96b', 2.6) + rond(0, 0, 7, U('acier'), tr(2)))
      + R(-84, -58, 168, 58, U('bois'), `rx="12" ${tr(4)}`) + G(0, -6, plaque(2, 'runner'))
      + G(84, -34, R(0, -7, 20, 14, U('acier'), tr(2.5)) + F('M18 0C14-34 50-36 44-6Q42 0 44 6C50 36 14 34 18 0Z', U('or'), tr(3.5)) + `<ellipse cx="32" cy="-16" rx="6" ry="8" fill="#3a180c"/><ellipse cx="32" cy="16" rx="6" ry="8" fill="#3a180c"/>`);
  };
  /* 3 : l'Agent SDK. La machine complète, avec son harnais, que tu héberges dans tes pods. */
  const moteur = () => ombre(0, 2, 128, 13)
    + L('M-40-282Q-40-300-20-300H20Q40-300 40-282', ENCRE, 15) + L('M-40-282Q-40-300-20-300H20Q40-300 40-282', U('acier'), 9)
    + R(-108, -280, 216, 268, U('acier'), `rx="22" ${tr(5)}`) + R(-94, -266, 188, 192, U('nuit'), `rx="14" ${tr(3)}`)
    + lueur('sdk-mo', 0, -170, 94, 94, '#ffb347', 0.28) + G(0, -170, boucle('or', 66))
    + G(-68, -96, rond(0, 0, 21, U('or'), tr(3)) + fois(6, (i) => L('M0 0V-15', ENCRE, 3, `transform="rotate(${i * 60})"`)) + rond(0, 0, 6, U('acier'), tr(2)))
    + G(0, -170, rond(0, 0, 24, U('or'), tr(3)) + rond(0, 0, 9, U('acier'), tr(2.5)))
    + [-94, 94].map((x) => fois(4, (i) => vis(x + (x < 0 ? -7 : 7), -248 + i * 56))).join('')
    + R(34, -108, 48, 24, '#221336', `rx="5" ${tr(2)}`) + fois(3, (i) => rond(44 + i * 14, -96, 4.5, ['#5cf0a8', '#ffd96b', '#ff6f8f'][i]))
    + R(-108, -66, 216, 54, U('bois'), tr(4)) + G(0, -19, plaque(3, 'SDK', 160))
    + [-82, 82].map((x) => R(x - 18, -12, 36, 14, ENCRE, 'rx="4"')).join('');
  /* 4 : Managed Agents. La boucle est chez Anthropic : tenue dans les cintres, sous un nuage. */
  const nuage = () => {
    const c = 'M-118 6a34 34 0 0 1 8-66a46 46 0 0 1 68-34a56 56 0 0 1 96 6a42 42 0 0 1 58 40a28 28 0 0 1-8 54z';
    return lueur('sdk-nu', 0, 40, 200, 190, '#6fd8ff', 0.32) + G(0, 128, boucle('azur', 82) + fois(3, (i) => F(`M-27 ${18 - i * 18}v12a27 8 0 0 0 54 0v-12z`, U('azur'), tr(2.5)) + `<ellipse cy="${18 - i * 18}" rx="27" ry="8" fill="#d8fbff" ${tr(2.5)}/>`))
      + [-58, 58].map((x) => L(`M${x} -10V${128 - 58}`, '#e8d6b0', 4) + rond(x, 128 - 58, 6, U('or'), tr(2))).join('')
      + F(c, U('nuage'), tr(4)) + L('M-104-52a40 40 0 0 1 56-34M-30-104a48 48 0 0 1 62-6', '#fff', 5, 'opacity=".9"')
      + R(-84, -36, 168, 34, U('nuit'), `rx="8" stroke="${U('or')}" stroke-width="3"`) + rond(-64, -19, 12, U('azur'), tr(1.5)) + T(-64, -13, 4, 17, ENCRE) + T(15, -12, 'Managed', 20, '#d8fbff');
  };
  const cintres = (x0, x1, y) => R(x0, y, x1 - x0, 11, U('acier'), `rx="5" ${tr(2.5)}`);
  const faisceauSur = (x, y, l, c) => F(`M${x - 20} -20H${x + 20}L${x + l} ${y}H${x - l}Z`, c, 'opacity=".07"');
  const estrade = (x, y, l) => R(x, y, l, 16, U('bois'), `rx="4" ${tr(3)}`) + R(x, y, l, 4, U('or')) + [x + 24, x + l - 40].map((a) => F(`M${a} ${y + 16}h14l-2 10q-14 4-22 24h-4z`, U('or'), tr(2))).join('');
  const rampe = (x) => lueur('sdk-r' + x, x, 196, 58, 46, '#ffd787', 0.55) + F(`M${x - 30} 212q2-30 30-30t30 30z`, U('or'), tr(3)) + fois(5, (i) => L(`M${x} 212L${x - 24 + i * 12} ${i % 4 ? (i === 2 ? 184 : 188) : 198}`, '#7c4c10', 2)) + rond(x, 188, 6, '#fff6d6');

/* La marionnette : un robot de bois tourné et de laiton, suspendu à sa croix, sur son petit plateau. Base en (0,0), centré en x = 0. */
  const dm = () => `<defs>${lg('m-bois', ['#5a2712', '#c7773f', '#eeb070', '#a4582a', '#47190a'], 1, 0)}${lg('m-latte', ['#f0b878', '#a9602f', '#5c2a12'])}${lg('m-laiton', ['#6b430f', '#e9b649', '#fff4c4', '#c58a24', '#5e390c'], 1, 0)}${lg('m-jupe', ['#5c0620', '#c01f45', '#6a0a26', '#d2294e', '#570520'], 1, 0)}<radialGradient id="sdk-m-boule" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff6cc"/><stop offset=".45" stop-color="#dfa738"/><stop offset="1" stop-color="#6b430f"/></radialGradient><radialGradient id="sdk-m-oeil" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffc23c"/><stop offset="1" stop-color="#a34c08"/></radialGradient><linearGradient id="sdk-m-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9bd" stop-opacity="0"/><stop offset=".45" stop-color="#ffe9bd" stop-opacity=".13"/><stop offset="1" stop-color="#ffe9bd" stop-opacity=".2"/></linearGradient></defs>`;
  const marionnette = (nu = false) => {
    const boule = (x, y, r) => rond(x, y, r, U('m-boule'), tr(2.5)) + rond(x, y, r * 0.3, '#5e390c');
    /* Un membre tourné, du point a au point b, avec ses deux bagues de laiton. */
    const os = (x0, y0, x1, y1, a, b) => {
      const l = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(x0 - x1, y1 - y0) * 180 / Math.PI;
      const bague = (y, w) => R(-w / 2 - 2, y, w + 4, 9, U('m-laiton'), `rx="3" ${tr(2)}`);
      return G(x0, y0, F(`M${-a / 2} 6C${-a * 0.72} ${l * 0.3} ${-b * 0.5} ${l * 0.7} ${-b / 2} ${l - 5}H${b / 2}C${b * 0.5} ${l * 0.7} ${a * 0.72} ${l * 0.3} ${a / 2} 6Z`, U('m-bois'), tr(3)) + L(`M${-a * 0.18} 18Q${-a * 0.3} ${l * 0.45} ${-b * 0.16} ${l - 16}`, '#ffd9a8', 2.5, 'opacity=".55"') + bague(8, a) + bague(l - 16, b), 1, ang);
    };
    const main = (x, y, a) => G(x, y, [-32, 0, 32].map((d, i) => G(0, 0, R(-5, 10, 10, 20, U('m-bois'), `rx="5" ${tr(2.2)}`) + R(-4.5, 27, 9, 17, U('m-bois'), `rx="4.5" ${tr(2.2)}`) + rond(0, 29, 3.5, U('m-boule'), tr(1.2)), i === 1 ? 1.1 : 1, d)).join('') + F('M-16-2Q-20 20 0 22T16-2Q8-10 0-10T-16-2Z', U('m-bois'), tr(3)) + boule(0, -4, 8), 1.05, a);
    const pied = (x, y, k) => G(x, y, F('M-17-6Q-2-18 16-8Q24 0 44 6Q54 12 50 22H-20Q-26 4-17-6Z', U('m-latte'), tr(3.5)) + R(-23, 20, 76, 9, U('m-laiton'), `rx="4" ${tr(2.5)}`) + L('M-10-6Q2-12 12-5', '#ffe4bd', 2.5, 'opacity=".7"') + boule(0, -8, 10), 1, 0, k < 0 ? 'style="transform-box:fill-box"' : '');
    const fil = (x0, y0, x1, y1) => L(`M${x0} ${y0}L${x1} ${y1}`, '#1a0b2e', 3.4, 'opacity=".55"') + L(`M${x0} ${y0}L${x1} ${y1}`, '#f6e7c4', 1.5);
    const latte = (x0, y0, x1, y1, e) => L(`M${x0} ${y0}L${x1} ${y1}`, ENCRE, e + 7) + L(`M${x0} ${y0}L${x1} ${y1}`, '#8a471f', e) + L(`M${x0} ${y0 - e * 0.28}L${x1} ${y1 - e * 0.28}`, '#e8a566', e * 0.3) + L(`M${x0} ${y0 + e * 0.3}L${x1} ${y1 + e * 0.3}`, '#4a1d0b', e * 0.25);
    const vis2 = (x, y) => rond(x, y, 7, U('m-boule'), tr(2)) + L(`M${x - 4} ${y}h8`, '#5e390c', 2);
    /* Points d'attache : les extrémités de la croix et les articulations qu'elles commandent. */
    const plateau = ombre(0, 4, 178, 13)
      + F('M-150-46V-6Q0 22 150-6V-46Z', U('m-jupe'), tr(4)) + [-118, -72, -24, 24, 72, 118].map((x) => L(`M${x} -34V${(2 - Math.abs(x) * 0.07).toFixed(0)}`, '#3f0317', 5, 'opacity=".5"')).join('')
      + L('M-150-8Q0 20 150-8', U('m-laiton'), 7)
      + `<ellipse cx="0" cy="-48" rx="162" ry="27" fill="${U('m-latte')}" ${tr(4)}/><ellipse cx="0" cy="-51" rx="148" ry="20" fill="none" stroke="#f4c88c" stroke-width="2" opacity=".5"/>`
      + L('M-130-60H130M-158-48H158M-128-36H128', '#4a1d0b', 2, 'opacity=".45"') + L('M-160-45Q-130-22 0-21T160-45', U('m-laiton'), 6)
      + lueur('sdk-m-flaque', 0, -50, 130, 20, '#fff0c0', 0.55) + `<ellipse cx="4" cy="-48" rx="86" ry="10" fill="#2a0c06" opacity=".45"/>`;
    const tete = G(-2, -428, R(-16, 40, 32, 24, U('m-laiton'), `rx="5" ${tr(2.5)}`)
      + [-66, 66].map((x) => R(x - 11, -18, 22, 40, U('m-laiton'), `rx="8" ${tr(3)}`) + rond(x, 2, 6, '#5e390c')).join('')
      + F('M-60-8C-62-52-32-66 0-66S62-52 60-8L54 30Q50 50 26 50H-26Q-50 50-54 30Z', U('m-bois'), tr(4))
      + L('M-44-38Q-28-56 2-58', '#ffe4bd', 4, 'opacity=".6"') + L('M-48 34Q0 42 48 34M-36-50Q-44-20-40 6', '#5a2712', 2, 'opacity=".6"')
      + R(-48, -28, 96, 48, U('m-laiton'), `rx="23" ${tr(3)}`) + R(-41, -22, 82, 36, '#2a1408', `rx="17" ${tr(2)}`)
      + [-19, 19].map((x) => rond(x, -4, 14, U('m-laiton'), tr(2)) + rond(x, -4, 9.5, U('m-oeil'), tr(1.5)) + rond(x + 1, -3, 3.5, '#3a1604') + rond(x - 3.5, -7.5, 2.8, '#fff')).join('')
      + L('M-16 33Q0 41 16 33', '#3a1604', 4) + [-52, 52].map((x) => vis2(x * 0.82, 30)).join('')
      + F('M-26-64Q0-80 26-64Z', U('m-laiton'), tr(3)) + L('M0-74v-8', ENCRE, 5) + rond(0, -86, 7, U('m-boule'), tr(2)), 1, -5);
    const torse = F('M-62-354Q-66-370-44-372H44Q66-370 62-354L48-262Q46-250 32-250H-32Q-46-250-48-262Z', U('m-bois'), tr(4))
      + L('M-52-352L-40-264', '#ffd9a8', 3, 'opacity=".5"') + L('M-22-368Q-26-310-18-254M30-368Q34-310 24-254', '#5a2712', 2, 'opacity=".45"')
      + R(-61, -362, 122, 13, U('m-laiton'), `rx="4" ${tr(2.5)}`) + R(-52, -270, 104, 13, U('m-laiton'), `rx="4" ${tr(2.5)}`) + [-40, -14, 14, 40].map((x) => rond(x, -355.5, 2.5, '#5e390c') + rond(x * 0.9, -263.5, 2.5, '#5e390c')).join('')
      + rond(0, -310, 33, U('m-laiton'), tr(3)) + rond(0, -310, 25, '#27120a', tr(2)) + lueur('sdk-m-coeur', 0, -310, 25, 25, '#ffb347', 0.9)
      + G(0, -310, rond(0, 0, 14, 'none', 'stroke="#f4c34f" stroke-width="5"') + fois(8, (i) => R(-3.5, -21, 7, 8, '#f4c34f', `transform="rotate(${i * 45})"`)) + rond(0, 0, 5, '#fff4c4') + L('M-14 0H14M0-14V14', '#c58a24', 2.5)) + L('M-19-320Q-12-332 2-333', '#fff', 3, 'opacity=".55"')
      + [-45, -6, 33].map((a) => vis2(Math.sin(a * Math.PI / 180) * 29, -310 - Math.cos(a * Math.PI / 180) * 29)).join('');
    const bassin = F('M-40-240H40L34-208Q20-196 0-198T-34-208Z', U('m-bois'), tr(3.5)) + R(-42, -244, 84, 10, U('m-laiton'), `rx="3" ${tr(2.5)}`) + R(-14, -256, 28, 16, U('m-laiton'), `rx="5" ${tr(2.5)}`);
    const cone = nu ? '' : F('M-62-692H62L182-50Q0-20-182-50Z', U('m-cone'), 'opacity=".9"');
    /* la croix de bois : elle pend à sa cordelette */
    const croix = (nu ? '' : L('M0-694V-620', '#d8c49a', 4) + rond(0, -618, 8, 'none', `stroke="${U('m-laiton')}" stroke-width="5"`))
      + latte(-34, -626, 38, -576, 15) + latte(-142, -586, 142, -606, 19) + vis2(0, -596) + [-132, 132].map((x) => vis2(x, -596 - x * 0.07)).join('') + vis2(-27, -621) + vis2(31, -581);
    return cone + plateau + croix
      /* jambe gauche droite, jambe droite qui fait un pas */
      + os(-24, -222, -38, -146, 36, 26) + os(-38, -146, -44, -80, 28, 22) + pied(-44, -71, 1) + boule(-38, -146, 14)
      + os(24, -222, 60, -158, 36, 26) + os(60, -158, 50, -96, 28, 22) + pied(50, -87, 1) + boule(60, -158, 14) + boule(-24, -222, 13) + boule(24, -222, 13)
      + bassin + torse + tete
      + os(-66, -346, -104, -296, 31, 23) + os(-104, -296, -132, -352, 25, 21) + main(-134, -360, 158) + boule(-104, -296, 13) + boule(-66, -346, 18)
      + os(66, -346, 102, -284, 31, 23) + os(102, -284, 116, -222, 25, 21) + main(117, -214, -14) + boule(102, -284, 13) + boule(66, -346, 18)
      /* les fils */
      + fil(-132, -587, -132, -362) + fil(132, -605, 118, -218) + fil(0, -596, -2, -514) + fil(-30, -622, -66, -362) + fil(34, -579, 66, -362) + fil(-70, -591, -38, -150) + fil(76, -601, 60, -162)
      + [[-132, -362], [118, -218], [-38, -146], [60, -158]].map(([x, y]) => rond(x, y, 3.5, '#f6e7c4', tr(1.5))).join('');
  };
  function art() {
    /* Le velours : des plis profonds, ombre au creux et lumière sur l'arête, retenus par une embrasse. */
    /* Chaque lé tombe de la tringle, se resserre dans l'embrasse puis s'évase jusqu'au plancher. */
    const pli = (x, l, n) => { const a = -30 + n * 17, b = a + 30; return F(`M${x} -10H${x + l}C${x + l + 6} 190 ${b + 34} 330 ${b} 420C${b + 22} 480 ${x + l + 8} 540 ${x + l + 2} 642Q${x + l / 2} 628 ${x - 4} 642C${x - 10} 550 ${a + 14} 480 ${a} 420C${a + 6} 320 ${x - 8} 190 ${x} -10Z`, U('pli'), 'stroke="#22010a" stroke-width="2"') + F(`M${x} -10H${x + l}C${x + l + 6} 190 ${b + 34} 330 ${b} 420C${b + 22} 480 ${x + l + 8} 540 ${x + l + 2} 642Q${x + l / 2} 628 ${x - 4} 642C${x - 10} 550 ${a + 14} 480 ${a} 420C${a + 6} 320 ${x - 8} 190 ${x} -10Z`, '#14031a', 'opacity=".26"'); };
    const rideau = (m) => G(m < 0 ? 0 : 1600, 0, `<g transform="scale(${m < 0 ? 1 : -1} 1)">${[[150, 44, 4], [108, 54, 3], [62, 58, 2], [14, 60, 1], [-40, 66, 0]].map((a) => pli(...a)).join('')}${L('M-40 396Q4 444 62 416', '#4a2a04', 17)}${L('M-40 396Q4 444 62 416', U('or'), 10)}${rond(60, 420, 9, U('or'), tr(2.5))}${F('M51 426h18l7 44h-32z', U('or'), tr(2.5))}${L('M53 442v26M60 444v26M67 442v26', '#7c4c10', 2)}</g>`);
    const valance = fois(15, (i) => F(`M${i * 112 - 30} -10h112v14q-56 32-112 0z`, U('velours'), tr(2)) + L(`M${i * 112 - 30} 4q56 32 112 0`, U('or'), 4));
    const pliDef = `<defs>${lg('pli', ['#33020f', '#8c1033', '#d8355a', '#7d0e30', '#2c010d'], 1, 0)}</defs>`;
    const plancher = R(0, 172, 1600, 88, U('sol')) + R(0, 170, 1600, 5, U('or')) + L(fois(19, (i) => `M${i * 90} 175L${800 + (i * 90 - 800) * 1.22} 260`), '#3a180c', 2.5, 'opacity=".6"');
    return ciel(defs() + dm() + pliDef + faisceauSur(110, 640, 190, '#ffe2a8') + rideau(-1) + rideau(1) + valance)
      + sol(plancher)
      + gauche(estrade(2, 402, 396) + G(104, 402, manivelle(), 0.82) + G(284, 402, ressort(), 0.82)
        + estrade(2, 668, 396) + G(104, 668, moteur(), 0.72)
        + L('M256 400V420M342 400V420', '#c9b08a', 3) + G(298, 490, nuage(), 0.72))
      + droite(G(196, 674, marionnette()))
      + haut(cintres(0, 390, 12) + G(195, 286, marionnette(true), 0.41) + G(58, 140, manivelle(), 0.42) + G(52, 282, ressort(), 0.42) + G(328, 283, moteur(), 0.37)
        + G(330, 74, nuage(), 0.42));
  }
  DECORS['sdk-managed-agents'] = { ...DECORS['sdk-managed-agents'], art, fond: 'linear-gradient(#170a26,#33103a 40%,#5a1a3c 74%,#1c0a14)' };
})();
