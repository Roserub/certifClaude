/* Les risques : sous le chapiteau, le balancier en équilibre sur le fil, le filet des contrôles, la matrice probabilité x impact et les scénarios classés. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, R, F, L, G, T, fois, ENCRE } = DKIT;
  const U = (n) => `url(#ri-${n})`;
  const lg = (n, c, x2 = 0, y2 = 1) => `<linearGradient id="ri-${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (n, c, o) => `<radialGradient id="ri-${n}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const E = (x, y, rx, ry, f, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${p}/>`;
  const C = (x, y, r, f, p = '') => E(x, y, r, r, f, p);
  const K = `stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"`;
  /* Bureau : le sujet à droite. Portable : il monte à droite du titre. Téléphone : en haut. */
  const CSS = '<style>svg:has(>.ri-d){overflow:visible}.ri-po,.ri-tb{display:none}@media(max-width:700px){.ri-pc,.ri-nt{display:none}.ri-tb{display:inline}}</style>';
  const K_ = (c, s) => `<g class="ri-${c}">${s}</g>`;

  const DEFS = () => `<defs>${lg('peau', ['#ffe2c6', '#eeb591', '#c98468'], 1, 0)}${lg('collant', ['#fbe3d2', '#dba58e', '#a56a66'], 1, 0)}${lg('maillot', ['#5fd0cc', '#1d7688', '#0c2f4c'], 1, 1)}${lg('satin', ['#fff3dc', '#e0a86c'])}${lg('cheveux', ['#9a4a2c', '#4a1a18'], 1, 1)}${lg('acier', ['#f2efff', '#9a90bc', '#d8d2f0'], 1, 0).replace('x1="0" y1="0" x2="1" y2="1"', 'gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0"')}${lg('fonte', ['#6a5c94', '#241a40'])}${lg('faisc', ['#ffeeb8', '#ffeeb8'], 1, 1).replace('stop-color="#ffeeb8"/><stop offset="1.00"', 'stop-color="#ffeeb8" stop-opacity=".3"/><stop offset="1.00" stop-opacity=".04"')}${lg('or', ['#fff3bd', '#eeb03e', '#8a5018'], 1, 1)}${lg('mat', ['#ffb0a4', '#d5324c', '#5e0d28'], 1, 0)}${lg('creme', ['#fff8e8', '#e6cda4'])}${lg('toile', ['#8c2a44', '#3a0a22'])}${lg('bois', ['#c98650', '#7a4020', '#3e1c10'], 1, 0)}${lg('a', ['#fff0d2', '#e2c496'])}${lg('b', ['#ef5268', '#9c1638'])}${rg('boule', '#fff', .0)}<radialGradient id="ri-poids" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#9c93c4"/><stop offset=".5" stop-color="#433866"/><stop offset="1" stop-color="#160f2a"/></radialGradient>${rg('l', '#ffd98a', .42)}</defs>`;
  const n = (v) => v.toFixed(0);
  /* L'équilibriste : silhouette élancée en justaucorps, sur un câble d'acier tendu entre deux mâts à plateforme, longue perche courbée, filet, projecteur. */
  const V = (d, f, p = '') => F(d, f, `stroke="${ENCRE}" stroke-width="2.5" stroke-linejoin="round" ${p}`);
  function artiste() {
    const jambeAv = 'M181 284C180 310 176 332 177 354C177 376 174 394 171 415L181 417C185 398 190 378 190 358C195 336 201 312 204 292Z';
    const jambeAr = 'M196 288C199 314 209 336 214 354C214 374 211 396 209 418L219 418C222 398 228 376 227 354C227 328 224 304 222 282Z';
    const chausson = (d) => V(d, U('satin'));
    const bras = (d) => V(d, U('peau'));
    return V(jambeAr, U('collant')) + chausson('M208 415L219 415C223 421 230 426 238 429C236 433 222 434 214 432C209 428 208 421 208 415Z')
      + V(jambeAv, U('collant')) + chausson('M171 413L182 416C181 423 176 428 170 430L154 433C157 427 167 421 171 413Z')
      + L('M180 352C179 372 177 392 175 412M219 356C219 376 216 394 215 413', '#fff2df', 2, 'opacity=".55"')
      /* justaucorps */
      + V('M180 211C188 207 195 210 201 214C207 210 214 207 222 211C226 222 220 240 214 257C215 268 224 276 223 290C214 292 206 298 200 308C193 298 188 292 180 291C180 276 188 268 188 257C182 240 176 222 180 211Z', U('maillot'))
      + L('M188 257Q201 263 214 257', U('or'), 4) + L('M182 213Q192 226 201 228Q210 226 220 213', U('or'), 3) + L('M201 228V256', U('or'), 2, 'opacity=".8"')
      + L('M218 216C220 228 213 244 210 256C211 268 219 276 219 286', '#bff4ee', 2.5, 'opacity=".75"')
      + [[193, 240], [207, 236], [197, 250], [205, 272], [194, 280], [210, 284], [201, 292]].map(([x, y]) => C(x, y, 1.8, '#fff3bd')).join('')
      /* cou, tête de profil, chignon */
      + V('M195 193L194 211Q201 216 208 211L206 191Z', U('peau'))
      + V('M187 176C185 165 192 156 203 156C215 157 220 167 218 178C217 188 211 196 202 197C196 198 190 195 189 190L191 187L188 185L189 182L183 181L187 174Z', U('peau'))
      + V('M188 170C188 158 197 152 207 153C219 155 224 166 221 178C219 187 214 192 209 194C212 186 210 180 205 176C204 169 197 167 188 170Z', U('cheveux'))
      + E(224, 166, 12, 11, U('cheveux'), K) + L('M216 158Q226 154 233 163', U('or'), 3.5) + L('M196 158Q208 156 216 166', '#c9784a', 2, 'opacity=".8"')
      + L('M190 173q4-2 8 0', ENCRE, 2.2) + L('M187 188q3 2 6 0', '#a3293f', 2.5) + C(199, 183, 4.5, '#ff8f94', 'opacity=".4"')
      /* bras fins, coudes ouverts, mains refermées sur la perche */
      + bras('M182 211C173 215 166 232 161 246C156 258 151 266 152 276L156 287L165 284C163 275 163 269 167 262C172 250 176 238 182 230C187 222 189 215 182 211Z')
      + bras('M220 211C229 215 236 232 241 246C246 258 251 266 250 276L246 287L237 284C239 275 239 269 235 262C230 250 226 238 220 230C215 222 213 215 220 211Z');
  }
  const perche = () => { const d = 'M16 318Q198 214 380 318'; return L(d, ENCRE, 10) + L(d, U('acier'), 6) + L('M20 314Q198 213 376 314', '#fff', 1.6, 'opacity=".7"')
    + [[16, 318], [380, 318]].map(([x, y]) => C(x, y, 8, U('or'), K) + C(x - 2.5, y - 2.5, 2.2, '#fff', 'opacity=".8"')).join('') + L('M138 275L166 268M230 268L258 275', '#5a2a1a', 7); };
  const mains = () => [[156, 287], [246, 287]].map(([x, y], i) => G(x, y, V('M-8-4C-4-9 5-9 8-4L8 5C4 9-4 9-8 5Z', U('peau')) + L('M-4-4V5M1-5V6', '#b9765a', 1.5), 1, i ? 12 : -12)).join('');
  /* Un mât : fût d'acier verni, bagues de laiton, plateforme à garde-corps, haubans ancrés. */
  function mat(x, s) {
    const yp = 430;
    let r = L(`M${x} ${yp + 40}L${x - s * 24} 686`, '#e8cfa8', 2, 'opacity=".7"') + R(x - s * 24 - 5, 680, 10, 10, U('or'), `rx="2" ${K}`)
      + R(x - 8, 396, 16, 290, U('mat'), K) + R(x - 5, 398, 3, 286, '#fff', 'opacity=".3"');
    for (const y of [480, 560, 636]) r += R(x - 11, y, 22, 9, U('or'), `rx="3" ${K}`);
    r += V(`M${x - 22} 690L${x - 12} 664H${x + 12}L${x + 22} 690Z`, U('or'));
    /* la plateforme et ses deux consoles */
    r += L(`M${x + s * 24} ${yp + 12}L${x} ${yp + 46}`, ENCRE, 9) + L(`M${x + s * 24} ${yp + 12}L${x} ${yp + 46}`, U('or'), 5)
      + R(Math.min(x - s * 22, x + s * 32), yp, 54, 13, U('bois'), `rx="3" ${K}`) + R(Math.min(x - s * 22, x + s * 32) + 2, yp + 1, 50, 3, '#f0bd80')
      + L(`M${x - s * 19} ${yp}V${yp - 34}H${x + s * 2}`, U('or'), 4) + R(x - 10, 388, 20, 11, U('or'), `rx="3" ${K}`) + C(x, 378, 10, U('or'), K) + C(x - 3, 375, 3, '#fff', 'opacity=".8"');
    return r;
  }
  function filet() {
    const q = (t, y, c) => [54 + 292 * t, y + 4 * t * (1 - t) * c];
    const p = (a) => `${n(a[0])} ${n(a[1])}`;
    let m = ''; const N = 16;
    for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N; m += `M${p(q(a, 546, 22))}L${p(q(b, 576, 46))}M${p(q(b, 546, 22))}L${p(q(a, 576, 46))}`; }
    for (let i = 1; i < N; i++) m += `M${p(q(i / N, 546, 22))}L${p(q(i / N, 576, 46))}`;
    return L(m, '#f4dcc0', 1.3, 'opacity=".75"') + L('M54 546Q200 590 346 546', '#d9b48c', 4) + L('M54 576Q200 668 346 576', ENCRE, 8) + L('M54 576Q200 668 346 576', '#ffe6c4', 4.5)
      + L('M44 538L54 546M44 590L54 576M356 538L346 546M356 590L346 576', U('or'), 5);
  }
  /* Le projecteur, suspendu au gréage, braqué sur l'artiste. */
  const projecteur = () => F('M300 78L112 452Q196 490 290 452L334 102Z', U('faisc'))
    + L('M336 44V-420', '#1a0b14', 4) + L('M310 68Q306 40 336 42Q366 46 360 82', ENCRE, 11) + L('M310 68Q306 40 336 42Q366 46 360 82', U('or'), 6)
    + G(334, 70, V('M-28-22L22-26Q32-24 32-12V14Q32 26 22 26L-28 22Z', U('fonte')) + R(-38, -28, 12, 56, U('or'), `rx="4" ${K}`) + E(-38, 0, 6, 24, '#fff6cf') + L('M-14-23V23M-4-24V24M6-25V25', '#000', 3, 'opacity=".45"') + L('M-24-16L24-20', '#cfc4ff', 2.5, 'opacity=".7"'), 1, -62)
    + C(312, 104, 30, U('l'));
  function fil() {
    const cable = 'M52 431Q196 439 348 431';
    return projecteur() + E(200, 432, 130, 12, U('l')) + filet() + mat(36, 1) + mat(364, -1)
      + L(cable, ENCRE, 7) + L(cable, '#d8d4e8', 3.6) + L(cable, '#5a4a70', 3.6, 'stroke-dasharray="2 7"')
      + G(196 * -.12, 432 * -.12, artiste(), 1.12) + perche() + G(196 * -.12, 432 * -.12, mains(), 1.12);
  }
  const COUL = ['#3f9e7c', '#dfb23e', '#e4773a', '#cc2b48'];
  /* La matrice probabilité x impact, panneau de foire à ampoules. */
  function matrice() {
    const jeton = (i, j, t) => { const x = 90 + i * 66, y = 222 + j * 62; return C(x + 3, y + 5, 20, '#14040c', 'opacity=".4"') + C(x, y, 20, U('creme'), K) + T(x, y + 9, t, 25, '#3a0c20'); };
    let s = E(200, 612, 170, 12, '#14040c', 'opacity=".55"') + L('M92 440L52 606M308 440L348 606', ENCRE, 22) + L('M92 440L52 606M308 440L348 606', U('bois'), 15)
      + F('M30 160Q30 96 200 96T370 160V472H30z', U('b'), K) + R(38, 166, 324, 296, U('or'), `rx="10" ${K}`) + R(48, 176, 304, 276, U('creme'), `rx="6" ${K}`) + T(200, 149, 'P × I', 34, '#fff0d2', 'letter-spacing="3"');
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = Math.min(3, Math.max(0, Math.floor((i + 3 - j) / 1.6))); s += R(60 + i * 66, 194 + j * 62, 60, 56, COUL[v], 'rx="6"') + R(60 + i * 66, 194 + j * 62, 60, 11, '#fff', 'rx="5" opacity=".22"'); }
    s += L('M270 240L186 318', '#2a0618', 6, 'stroke-dasharray="10 9"') + F('M172 332l10-30 20 22z', '#2a0618') + L('M204 314L120 390', '#2a0618', 6, 'stroke-dasharray="10 9"') + F('M106 404l10-30 20 22z', '#2a0618') + jeton(2, 1, '1') + jeton(0, 3, '2') + jeton(3, 2, '3')
      + fois(9, (i) => C(48 + i * 38, i === 0 || i === 8 ? 140 : i === 1 || i === 7 ? 118 : 107, 6, '#fff3bd', K)) + fois(6, (i) => C(34, 190 + i * 52, 5, '#fff3bd') + C(366, 190 + i * 52, 5, '#fff3bd'));
    return s + R(16, 466, 368, 20, U('bois'), `rx="6" ${K}`);
  }
  function art() {
    const toile = R(-200, -40, 2000, 700, U('toile')) + fois(17, (i) => F(`M800 -260L${-620 + i * 174} 700h87z`, '#f07a5c', 'opacity=".13"'))
      + K_('pc', E(1420, 300, 330, 380, U('l')));
    const feston = K_('pc', G(0, -10, fois(5, (i) => L(`M${400 + i * 200} -4q100 44 200 0`, U('or'), 6) + fois(4, (j) => F(`M${432 + i * 200 + j * 40} ${[12, 22, 22, 12][j]}h24l-12 26z`, ['#ffc64a', '#fff0d2', '#43c2bd', '#ef5268'][j], K)))));
    const piste = E(800, 300, 900, 120, '#b9743e') + E(800, 312, 860, 108, '#8a4a2c') + E(800, 200, 420, 60, U('l')) + L('M-40 214Q800 150 1640 214', U('or'), 7);
    return ciel(DEFS() + CSS + toile + feston)
      + sol(piste)
      + gauche(K_('g', E(208, 440, 186, 250, U('l')) + G(74, 182, matrice(), .82)))
      + droite(K_('d', E(200, 688, 180, 14, '#14040c', 'opacity=".4"') + fil()))
      + haut(E(195, 150, 210, 160, U('l')) + G(109, 2, fil(), .43));
  }

  DECORS['risques'] = { ...DECORS['risques'], art, fond: 'linear-gradient(#22081a,#4c0f28 46%,#73292c 76%,#1c0810)' };
})();
