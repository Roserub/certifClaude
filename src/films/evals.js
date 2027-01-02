/* « Concevoir un système d'évaluation », film « le tournoi au couchant » : le pas de tir de la page, sa cible de paille, son tableau des cas, sa barrière.
   L'idée qui revient : un essai est une flèche, le résultat se lit sur la cible (pas dans ce que dit le tireur), et la barrière ne se lève que si le tableau le permet. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#ev-f-${id})`;
  const INK = '#1a0b2e', PAP = '#fff5e0', OR = '#ffd257', TQ = '#2f93bf', VE = '#1f9a62', RG = '#d6414c', VI = '#7a58c8', DOUX = '#5a4666';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ev-f-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="ev-f-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('soir', ['#0d2236', '#1c4652', '#6a8760', '#e6b862']) + lg('nuit', ['#080c26', '#121d42', '#2b3a66', '#6a5a78']) + lg('aube', ['#3a4a86', '#a0809c', '#f4b090', '#ffe2a8'])
    + lg('bois', ['#e0ab6c', '#9a5c30', '#5a2c14'], 1, 0) + lg('ard', ['#2a5a66', '#0e2330']) + lg('paille', ['#fbe09a', '#c9963e', '#7a4e1c'], 1, 1) + lg('pre', ['#7d9a46', '#2c4a26', '#122414']) + lg('acier', ['#f2f4ff', '#8a92b8', '#3c4266'], 1, 0)
    + lg('toile', ['#fff8e8', '#e8d4b0']) + lg('route', ['#6a6480', '#332c48']) + lg('rouge', ['#ff6f72', '#a81e38']) + lg('vert', ['#52c98c', '#146844']) + lg('violet', ['#9c7ce8', '#432c86'])
    + halo('h-or', '#ffd27a', 0.75) + halo('h-rg', '#ff5a64', 0.75) + halo('h-ve', '#6bf0a8', 0.75) + halo('h-lune', '#d8f4ff', 0.5);

  /* ---------- Les pièces du pas de tir ---------- */
  /* Un panneau de bois, centré. */
  const bois = (w, h, o = {}) => R(-w / 2 + 7, -h / 2 + 10, w, h, '#06140c', 'rx="14" opacity=".4"') + R(-w / 2, -h / 2, w, h, U('bois'), `rx="14" ${ct(3.5)}`) + R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, o.f || U('ard'), `rx="8" ${ct(2.5)}`)
    + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (w / 2 - 9), b * (h / 2 - 9), 3, '#4a2410')).join('');
  const papier = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#06140c', `rx="${o.rx ?? 10}" opacity=".38"`) + R(-w / 2, -h / 2, w, h, o.f || U('toile'), `rx="${o.rx ?? 10}" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`);
  /* Une étiquette de toile ; « | » passe à la ligne. */
  const billet = (txt, c = OR, s = 23, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 38, h = li.length * s * 1.2 + s * 0.85; return papier(w, h, { f: o.f }) + R(-w / 2 + 2, -h / 2 + 2, w - 4, 8, c, 'rx="4"') + T(0, -h / 2 + s * 1.34, txt, { s, f: o.tf || INK, w: 800, max: w - 20 }); };
  /* Le nom officiel, gravé sur une grande enseigne. */
  const terme = (mot, sous, w, c = OR) => { const li = String(sous).split('|'), h = 78 + li.length * 26; return bois(w, h) + R(-w / 2 + 20, -h / 2 + 15, w - 40, 6, c, 'rx="3"') + T(0, -h / 2 + 62, mot, { s: 44, f: '#ffe9a8', w: 900, max: w - 44 }) + T(0, -h / 2 + 92, sous, { s: 21, f: '#eafff8', w: 650, max: w - 36 }); };
  /* Une flèche, la pointe en (0,0), le fût vers « a » degrés. */
  const fleche = (a = 180, len = 90, c = '#4be3df', f = '#1c7f8c') => `<g transform="rotate(${a})">` + L(`M0 0H${len}`, INK, 9) + L(`M0 0H${len}`, '#e9c789', 5) + F(`M${len - 30} 0l12-15h22l-11 15z`, c, ct(2)) + F(`M${len - 30} 0l12 15h22l-11-15z`, f, ct(2)) + F('M0 0l14-6v12z', '#d7dbf4', ct(1.5)) + '</g>';
  /* La cible de paille, centrée ; « pieds » : hauteur du chevalet sous le centre (0 : sans). */
  const cible = (r, pieds = 0, o = {}) => (pieds ? [-1, 1].map((k) => F(`M${k * r * 0.35 - 7} 0L${k * r * 0.75 - 9} ${pieds}H${k * r * 0.75 + 9}L${k * r * 0.35 + 7} 0Z`, U('bois'), ct(2.5))).join('') + EL(0, pieds, r, 8, '#06140c', 'opacity=".45"') : '')
    + C(5, 6, r * 1.14, '#06140c', 'opacity=".35"') + C(0, 0, r * 1.14, U('paille'), ct(3)) + many(26, (i) => { const a = (i / 26) * 6.283; return L(`M${n(Math.cos(a) * r * 1.02)} ${n(Math.sin(a) * r * 1.02)}L${n(Math.cos(a + 0.12) * r * 1.12)} ${n(Math.sin(a + 0.12) * r * 1.12)}`, '#8a5c24', 2.5); })
    + (o.face || ['#f6efdc', '#2b2a3e', '#2f93bf', '#d6414c', '#ffc93c']).map((c, i) => C(0, 0, r * (1 - i * 0.2), c, `stroke="${INK}" stroke-width="2"`)).join('');
  /* La barrière du pas de tir : le pivot en (0,0), la lisse vers la gauche (data-id pour la lever : rotate). */
  const barriere = (id, l = 220) => EL(-l * 0.3, 66, l * 0.6, 8, '#06140c', 'opacity=".45"') + R(-16, -20, 32, 86, U('acier'), ct(3)) + R(-26, 58, 52, 12, U('bois'), ct(2.5))
    + `<g data-id="${id}">${R(-l, -10, l + 12, 19, '#fff3dc', `rx="7" ${ct(3)}`)}${many(Math.floor(l / 40), (i) => F(`M${-l + 12 + i * 40} -9h19l-12 17h-19z`, RG))}</g>` + C(0, 0, 13, U('acier'), ct(2.5));
  const feu = (allume) => R(-26, -68, 52, 136, '#1d2436', `rx="14" ${ct(3.5)}`) + [['#ff4f5c', -40], ['#ffb833', 0], ['#3fe38a', 40]].map(([c, y], i) => C(0, y, 16, i === allume ? c : '#3a4056', ct(2.5)) + (i === allume ? C(0, y, 34, U(i === 0 ? 'h-rg' : i === 1 ? 'h-or' : 'h-ve')) : '')).join('');
  /* La voiture de l'examen, le pied en (0,0), le nez à droite. */
  const auto = (c = '#e0893a') => EL(0, 2, 92, 9, '#06140c', 'opacity=".45"') + F('M-92-18V-44Q-90-56-70-58L-46-86Q-40-94-28-94H26Q38-94 46-84L64-60 82-54Q94-50 94-36V-18Z', c, ct(3.5)) + F('M-40-60L-24-82H-2V-60ZM8-82H28L46-60H8Z', '#bfe8ff', ct(2.5))
    + [-52, 56].map((x) => C(x, -16, 20, INK) + C(x, -16, 9, '#c9c2e0')).join('') + C(88, -38, 6, '#fff3a8', ct(1.5)) + R(-20, -108, 40, 15, PAP, `rx="4" ${ct(2)}`) + R(-9, -104, 18, 7, RG);
  const camion = () => EL(0, 2, 108, 9, '#06140c', 'opacity=".45"') + R(-104, -108, 132, 86, U('toile'), `rx="7" ${ct(3.5)}`) + T(-38, -56, 'DOUANE', { s: 22, f: '#8a4a24', w: 900 }) + F('M32-90h38l28 34v34H32z', U('rouge'), ct(3.5)) + R(44, -80, 26, 26, '#bfe8ff', ct(2.5)) + [-72, -8, 66].map((x) => C(x, -18, 18, INK) + C(x, -18, 8, '#c9c2e0')).join('');
  /* Une enveloppe furieuse. */
  const lettre = (c = RG) => R(-27, -18, 54, 36, PAP, `rx="4" ${ct(2.5)}`) + L('M-26-16L0 4 26-16', INK, 2.5) + C(0, 4, 8, c, ct(2));
  /* Un dossier cartonné. */
  const dossier = (c = '#d9a25c') => F('M-40-12h26l8-10h28v10h18v30h-80z', c, ct(2.5)) + R(-34, -6, 68, 22, PAP, `rx="2" ${ct(1.5)}`);
  /* Un personnage avec son nom sous les pieds. */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, 20, billet(nom, OR, 20)) : ''), o.fx || 'rise', o);
  const bulle = (txt, cote = 'g', s = 22, c = INK) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.54 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, PAP, `stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, w: 750, max: l - 20 }); };
  const mets = (el, x, y, o = 1, s = 1, r = 0) => { if (!el) return; el.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${s.toFixed(3)})`); el.style.opacity = cl(o).toFixed(3); };
  /* Une flèche qui vole de « de » à « vers » entre a et a + d, puis reste plantée (data-id). */
  const vole = (el, t, a, de, vers, o = {}) => { if (!el) return; const d = o.d || 0.5, p = cl((t - a) / d), h = o.h ?? 60, x = lerp(de[0], vers[0], p), y = lerp(de[1], vers[1], p) - Math.sin(p * Math.PI) * h;
    const dx = vers[0] - de[0], dy = vers[1] - de[1] - Math.cos(p * Math.PI) * Math.PI * h, ang = p < 1 ? (Math.atan2(dy, dx) * 180) / Math.PI : (o.fin ?? (Math.atan2(vers[1] - de[1] + Math.PI * h * 0.4, dx) * 180) / Math.PI) + Math.sin((t - a - d) * 40) * 5 * Math.max(0, 1 - (t - a - d) * 2.5);
    mets(el, x, y, t >= a && (o.z == null || t < o.z) ? 1 : 0, 1, ang); };
  /* La flèche pour « vole » : pointe en (0,0), dans le sens du vol. */
  const trait = (id, c, f, len = 80) => `<g data-id="${id}" opacity="0">${fleche(180, len, c, f)}</g>`;

  /* ================= Le pré au couchant ================= */
  const SOL = (tel) => (tel ? 622 : 452);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(41);
    const etoiles = many(60, () => C(h() * W, h() * sol * 0.55, 0.7 + h() * 1.4, '#eaffff', `opacity="${(0.3 + h() * 0.6).toFixed(2)}"`));
    const sapins = (base, pas, t, c) => many(Math.ceil(W / pas) + 2, (i) => { const x = i * pas + h() * 26 - 20, k = t * (0.6 + h() * 0.7); return F(`M${x} ${base - k}l${k * 0.2} ${k * 0.36}h-${k * 0.07}l${k * 0.2} ${k * 0.34}h-${k * 0.08}l${k * 0.19} ${k * 0.34}h-${k * 0.88}l${k * 0.19}-${k * 0.34}h-${k * 0.08}l${k * 0.2}-${k * 0.34}h-${k * 0.07}z`, c); });
    const y = sol - 96;
    const cloture = R(-10, y + 60, W + 20, 9, '#5a3620', ct(2)) + many(Math.ceil(W / 74) + 1, (i) => R(i * 74 + 8, y + 44, 10, 42, '#6e4628', `rx="3" ${ct(2)}`));
    const fanion = L(`M0 70Q${W / 4} 100 ${W / 2} 74T${W} 70`, '#e8dcc0', 1.5, 'opacity=".55"') + many(Math.floor(W / 44), (i) => { const x = i * 44 + 16, yy = 71 + Math.sin((x / (W / 2)) * Math.PI) * 14; return AMB('bob', 1.6, 2.4 + (i % 3) * 0.5, F(`M${x - 8} ${yy}h16l-8 17z`, [RG, OR, TQ, PAP][i % 4], 'opacity=".75"'), i * 0.13); });
    const herbe = many(Math.round(W / 9), () => { const x = h() * W, yy = sol + 8 + h() * (H - sol - 14); return L(`M${n(x)} ${n(yy)}l-3-9m3 9l1-13m-1 13l5-8`, '#a8c868', 1.7, 'opacity=".65"'); });
    return {
      html: R(-10, -10, W + 20, H + 20, U('soir')) + `<g data-id="nuit">${R(-10, -10, W + 20, H + 20, U('nuit'))}</g><g data-id="aube">${R(-10, -10, W + 20, H + 20, U('aube'))}</g>`
        + `<g data-id="etoiles">${etoiles}</g><g data-id="astre">${C(0, 0, 90, U('h-or'))}${C(0, 0, 30, '#ffeec2')}</g><g data-id="lune">${C(0, 0, 60, U('h-lune'))}${C(0, 0, 22, '#eefaff')}${C(9, -6, 19, '#16284a')}</g>`
        + F(`M0 ${sol - 130}Q${W * 0.22} ${sol - 196} ${W * 0.5} ${sol - 140}T${W} ${sol - 158}V${H}H0z`, '#5f8272', 'opacity=".55"') + sapins(sol - 74, 58, 74, '#27503f') + sapins(sol - 36, 88, 96, '#163328')
        + F(`M0 ${sol - 42}Q${W * 0.3} ${sol - 62} ${W * 0.6} ${sol - 40}T${W} ${sol - 46}V${H}H0z`, U('pre')) + cloture + fanion + R(-10, sol, W + 20, H - sol + 10, U('pre'), 'opacity=".9"') + L(`M0 ${sol + 30}H${W}`, '#f4ecd6', 3, 'opacity=".4"') + herbe
        + many(12, (i) => AMB('bob', 9, 2.6 + (i % 4), AMB('flick', 0.9, 1.7 + (i % 3), C(h() * W, sol - 120 + h() * 150, 2.2, '#ffe9a0'), i * 0.2), i * 0.11)),
      tick(t, $, { V }) {
        const q = t / V.duree, nuit = cl((q - 0.12) / 0.3) * (1 - cl((q - 0.86) / 0.08)), aube = cl((q - 0.87) / 0.08);
        $('nuit').style.opacity = nuit * 0.85; $('aube').style.opacity = aube; $('etoiles').style.opacity = nuit * (1 - aube);
        mets($('astre'), q > 0.8 ? W * 0.86 : W * 0.1 + q * W * 0.1, q > 0.8 ? lerp(sol - 110, sol - 270, cl((q - 0.86) / 0.14)) : lerp(sol - 235, sol - 90, cl(q / 0.36)), q > 0.8 ? aube : 1 - cl((q - 0.28) / 0.08));
        mets($('lune'), W * (tel ? 0.88 : 0.93), tel ? 118 : 102, nuit * (1 - aube));
      },
    };
  }
  const dessus = ({ W }) => ({ html: `<linearGradient id="ev-f-voile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081420" stop-opacity=".88"/><stop offset="1" stop-color="#081420" stop-opacity="0"/></linearGradient>` + R(0, 0, W, 70, U('voile')) + `<g data-id="volee" opacity="0">${fleche(180, 150, OR, '#c98a16')}${L('M-170 0H-330M-160 14H-260M-160-14H-250', '#fff8e0', 3, 'opacity=".5"')}</g>`, tick() {} });

  const plans = {};

  /* 1. Trois flèches le vendredi, quarante lettres le lundi. */
  plans['Ça a l’air bien'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 352 : 640, cy = tel ? 420 : 300, ax = tel ? 82 : 190, h = des(5);
    const dep = [ax + 50, sol - 110], touches = [[cx - 12, cy - 8], [cx + 10, cy + 12], [cx + 4, cy - 20]];
    const nb = 40, lettres = many(nb, (i) => `<g data-id="l${i}" opacity="0">${lettre()}</g>`);
    const pos = Array.from({ length: nb }, (_, i) => [24 + h() * (W - 48), sol + 30 - (i % 10) * 4 - h() * (tel ? 60 : 40), h() * 60 - 30]).map(([x, y, r]) => { const vx = tel ? 112 : 260; return [Math.abs(x - vx) < 100 ? x + 200 : x, y, r]; });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.comment - 0.2}">`
        + `<g data-fx="fade" data-a="0" data-z="${k.lundi - 0.2}">${G(cx, cy, cible(tel ? 78 : 96, sol - cy))}</g>`
        + IN(W / 2, tel ? 104 : 96, t0, billet('Vendredi soir · Raclette Palace', OR, 25), 'pop', { z: k.change - 0.2 })
        + IN(W / 2, tel ? 164 : 160, k.change, papier(tel ? 420 : 430, 104) + T(0, -14, 'Consignes de l’assistant', { s: 21, f: DOUX }) + [0, 1].map((i) => R(-170, 2 + i * 18, i ? 150 : 340, 8, '#c9b59a', 'rx="4"')).join('') + `<g data-fx="stamp" data-a="${k.change + 0.7}">${R(-24, 16, 196, 16, OR, 'rx="5" opacity=".9"')}${T(74, 31, 'une phrase changée', { s: 19, f: INK })}</g>`, 'drop', { z: k.trois - 0.2 })
        + IN(W / 2, tel ? 150 : 130, k.trois, `<g data-id="compte">${billet('3 questions', TQ, 28)}</g>`, 'pop', { z: k.air - 0.2 })
        + qui(ax, sol, tel ? 150 : 180, t0, 'albert', 'Albert', { z: k.lundi - 0.2 })
        + trait('f0', '#4be3df', '#1c7f8c') + trait('f1', '#ff8ab8', '#a8386a') + trait('f2', OR, '#c98a16')
        + IN(ax + 20, sol - (tel ? 190 : 225), k.air, bulle('Ça a l’air bien !', 'g', 23, '#2f8f66'), 'pop', { z: k.ligne - 0.2 })
        + IN(ax + 20, sol - (tel ? 190 : 225), k.ligne, bulle(tel ? 'Je mets en ligne.|Bon week-end !' : 'Je mets en ligne. Bon week-end !', 'g', 22, '#2f8f66'), 'pop', { z: k.lundi - 0.2 })
        + IN(W - 30, tel ? sol - 70 : sol - 74, k.air, barriere('lisse', tel ? 170 : 210), 'rise', { z: k.lundi - 0.2 })
        /* lundi */
        + IN(W / 2, tel ? 104 : 96, k.lundi - 0.1, billet('Lundi matin', RG, 30), 'stamp', { z: k.pas - 0.2 })
        + qui(tel ? 112 : 260, sol, tel ? 176 : 210, k.lundi - 0.1, 'virginie', 'Virginie', { fx: 'gauche', z: k.pas - 0.2 })
        + lettres
        + IN(tel ? 330 : 720, tel ? 228 : 200, k.mails - 0.1, `<g data-id="pile">${bois(tel ? 250 : 280, 150)}${T(0, 14, '40', { s: 84, f: '#ff9aa0', w: 900 })}${T(0, 52, 'mails furieux', { s: 23, f: '#eafff8' })}</g>`, 'pop', { z: k.fait - 0.2 })
        + IN(tel ? 270 : 600, tel ? 240 : 230, k.fait, papier(tel ? 240 : 270, 140) + T(0, -30, 'L’assistant écrit :', { s: 20, f: DOUX }) + T(0, 8, '« Le remboursement', { s: 22, f: INK }) + T(0, 36, 'est fait. »', { s: 22, f: INK }), 'gauche', { z: k.pas - 0.2 })
        + IN(tel ? 352 : 820, tel ? 410 : 320, k.parti - 0.2, bois(tel ? 210 : 220, 120) + T(0, -10, 'Virement', { s: 22, f: '#eafff8' }) + T(0, 32, 'rien', { s: 38, f: '#ff9aa0', w: 900 }), 'stamp', { z: k.pas - 0.2 })
        /* l'impression */
        + IN(W / 2, tel ? 300 : 245, k.pas - 0.1, papier(tel ? 420 : 520, 150) + T(0, -18, '3 questions, ce n’est pas un test', { s: 27, f: INK, max: tel ? 390 : 490 }) + `<g data-fx="stamp" data-a="${k.impression - 0.2}">${G(0, 36, billet('une impression', VI, 30))}</g>`, 'pop')
        + qui(W / 2, sol, tel ? 160 : 150, k.pas + 0.1, 'albert', '') + '</g>'
        /* la question */
        + IN(W / 2, tel ? 250 : 215, k.comment - 0.1, terme('Prêt ?', tel ? 'Comment le savoir|avant que les clients le découvrent ?' : 'Comment le savoir avant que les clients le découvrent ?', tel ? 440 : 660), 'drop')
        + `<g data-fx="fade" data-a="${k.comment}">${G(W / 2, tel ? 480 : 380, AMB('sway', 4, 3, cible(tel ? 70 : 56, tel ? sol - 480 : sol - 380) + T(0, 18, '?', { s: 58, f: INK, w: 900 })))}</g>`
        + IN(W / 2 - (tel ? 150 : 250), sol, k.clients, perso('client', 130), 'rise') + IN(W / 2 + (tel ? 150 : 250), sol, k.clients + 0.25, perso('virginie', 150), 'rise'),
      tick(t, $) {
        [0, 1, 2].forEach((i) => vole($('f' + i), t, k.essaie - 0.2 + i * 0.75, dep, touches[i], { z: k.lundi - 0.2, h: 50 }));
        const l = $('lisse'); if (l) l.setAttribute('transform', `rotate(${n(62 * pr(t, k.ligne, 0.8, E.back))})`);
        for (let i = 0; i < nb; i++) { const a = k.lundi + 0.1 + (i / nb) * 3.4, p = cl((t - a) / 0.8), [x, y, r] = pos[i]; mets($('l' + i), x + (1 - p) * 60, lerp(-40, y, E.in(p)), t >= a && t < k.pas - 0.2 ? 1 : 0, 0.9, r * p + (1 - p) * 180); }
      },
    };
  };

  /* 2. Le permis : un parcours choisi, un examinateur, une note ; puis les essais répétés. */
  plans['Le permis'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel);
    const epr = [['rond', 'Rond-point', tel ? 86 : 150], ['pieton', 'Piéton', tel ? 240 : 360], ['recul', 'Marche arrière', tel ? 394 : 575]];
    const icone = [C(0, 0, 30, 'none', 'stroke="#fff" stroke-width="9"') + L('M20-22l12 2-2 12', '#ffd257', 6) + C(0, 0, 9, '#52c98c'), C(0, -24, 9, '#fff') + L('M0-14V8M0 8L-14 30M0 8L14 30M-16-6L0-8 16 0', '#fff', 7), L('M18-24V6q0 18-18 18H-18', '#fff', 9) + L('M-6 10L-20 24-6 38', '#ffd257', 8)];
    const panneaux = epr.map(([c, nom, x], i) => IN(x, tel ? 260 : 220, k[c] - 0.15, L(`M0 40V${sol - (tel ? 260 : 220)}`, INK, 13) + L(`M0 40V${sol - (tel ? 260 : 220)}`, '#a58ac0', 7) + bois(tel ? 148 : 176, 138, { f: U('violet') }) + G(0, -18, icone[i]) + T(0, 51, nom, { s: 20, f: '#fff', max: tel ? 144 : 156 }), 'drop', { z: k.claude - 0.3 })).join('');
    const cx = tel ? 336 : 770, cy = tel ? 400 : 280, dep = [tel ? 118 : 250, sol - 90];
    const impacts = [[-14, -20], [20, -4], [-4, 22], [30, -34], [-34, 8]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.choisies - 0.3}">${IN(W / 2, tel ? 150 : 136, t0, billet(tel ? 'Le permis de conduire' : 'Donne-t-on le permis à vue d’œil ?', OR, 27), 'pop')}${IN(tel ? 340 : 690, tel ? 270 : 240, k.air - 0.2, bulle('Il a l’air de|bien conduire !', 'd', 23, RG), 'pop')}${IN(tel ? 240 : 480, tel ? 360 : 190, k.examen - 0.1, billet('Non : un examen', VE, 30), 'stamp')}</g>`
        + IN(W / 2, tel ? 110 : 100, k.choisies - 0.1, billet('Des situations choisies d’avance', TQ, 24), 'pop', { z: k.claude - 0.3 })
        + panneaux
        + `<g data-id="auto">${auto()}</g>`
        + qui(tel ? 352 : 820, sol, tel ? 150 : 185, k.examinateur - 0.2, 'juge', 'Examinateur', { fx: 'droite', z: k.claude - 0.3 })
        + IN(tel ? 240 : 480, tel ? 438 : 390, k.note - 0.1, `<g data-id="permis">${papier(250, 110, { f: '#ffd0da' })}${T(-40, -20, 'PERMIS', { s: 30, f: '#8a1e44', w: 900 })}${R(-105, -4, 100, 8, '#b87a8c', 'rx="4"')}${R(-105, 16, 130, 8, '#b87a8c', 'rx="4"')}${G(82, 0, `<g data-fx="stamp" data-a="${k.note + 0.6}">${ok(30)}</g>`)}</g>`, 'pop', { z: k.claude - 0.3 })
        + IN(tel ? 240 : 480, tel ? 516 : 462, k.ou - 0.1, billet('il autorise à rouler, ou pas', RG, 21), 'rise', { z: k.claude - 0.3 })
        /* Claude et l'eval */
        + `<g data-fx="fade" data-a="${k.claude - 0.2}">${G(cx, cy, cible(tel ? 88 : 110, sol - cy))}</g>`
        + qui(tel ? 88 : 210, sol, tel ? 160 : 200, k.claude - 0.1, 'robot', 'Claude', { fx: 'gauche' })
        + impacts.map((_, i) => trait('e' + i, ['#4be3df', '#ff8ab8', OR, '#b9a8ff', '#7fe0ae'][i], ['#1c7f8c', '#a8386a', '#c98a16', VI, VE][i], 70)).join('')
        + IN(W / 2, tel ? 160 : 150, k.eval - 0.15, terme('eval', 'un examen pour le système', tel ? 380 : 420), 'stamp')
        + IN(tel ? 120 : 220, tel ? 350 : 316, k.varie - 0.1, bulle(tel ? 'Jamais deux fois|pareil' : 'Jamais deux fois|exactement pareil', 'g', 21, VI), 'pop')
        + IN(tel ? 240 : 500, tel ? 682 : 500, k.refaire, billet(tel ? 'Même situation, plusieurs essais' : 'La même situation, plusieurs essais', OR, tel ? 21 : 22), 'pop'),
      tick(t, $) {
        const a = $('auto'); if (a) { const p = pr(t, k.choisies, k.note - k.choisies, E.lin), x = lerp(tel ? -110 : -110, tel ? 140 : 640, p); const s = k.claude - 0.3; mets(a, t < k.choisies ? (tel ? 130 : 280) : x, sol + (p > 0 && p < 1 ? Math.sin(t * 17) * 1.5 : 0), t < s ? 1 : 0, tel ? 0.95 : 1.1); }
        const impactsT = [k.claude + 0.6, k.eval + 0.8, k.varie, k.refaire + 0.2, k.fois];
        impacts.forEach(([x, y], i) => vole($('e' + i), t, impactsT[i], dep, [cx + x * (tel ? 1 : 1.2), cy + y * (tel ? 1 : 1.2)], { h: 40 }));
      },
    };
  };

  /* 3. La voiture garée de travers ; la base qu'on ouvre ; les routes. */
  plans['Il dit que c’est fait'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const place = R(-110, -8, 220, 20, 'none', 'stroke="#fff3dc" stroke-width="5" rx="3" stroke-dasharray="26 10"');
    /* La base : un coffre à tiroirs qui s'ouvre. */
    const coffre = R(-100, -130, 200, 130, U('bois'), `rx="10" ${ct(3.5)}`) + T(0, -100, 'La base', { s: 24, f: '#fff3dc', w: 900 }) + R(-82, -40, 164, 30, '#4a2410', `rx="5" ${ct(2.5)}`) + R(-14, -30, 28, 9, OR, ct(1.5))
      + `<g data-id="tiroir">${R(-86, -86, 172, 40, '#c98a52', `rx="5" ${ct(3)}`)}${R(-14, -71, 28, 9, OR, ct(1.5))}</g>`;
    const yr = tel ? 330 : 240, dx = tel ? 72 : 180, fx = tel ? 408 : 780;
    const routes = [`M${dx} ${yr}C${lerp(dx, fx, 0.3)} ${yr - (tel ? 150 : 140)} ${lerp(dx, fx, 0.7)} ${yr - (tel ? 150 : 140)} ${fx} ${yr}`, `M${dx} ${yr}C${lerp(dx, fx, 0.35)} ${yr + 20} ${lerp(dx, fx, 0.65)} ${yr - 20} ${fx} ${yr}`, `M${dx} ${yr}C${lerp(dx, fx, 0.3)} ${yr + (tel ? 150 : 140)} ${lerp(dx, fx, 0.7)} ${yr + (tel ? 150 : 140)} ${fx} ${yr}`];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.ecrit - 0.3}">${G(tel ? 170 : 400, sol, place)}${IN(W / 2, tel ? 108 : 100, k.regle - 0.1, billet('Première règle', OR, 28), 'stamp')}<g data-id="auto">${auto()}</g>`
        + qui(tel ? 408 : 780, sol, tel ? 155 : 190, t0, 'juge', 'Examinateur')
        + IN(tel ? 380 : 750, sol - (tel ? 210 : 260), k.gare - 0.2, bulle('Tu t’es bien garé ?', 'd', 23, RG), 'pop', { z: k.voiture - 0.2 })
        + IN(tel ? 380 : 750, sol - (tel ? 210 : 260), k.gare - 0.1, `<g data-fx="stamp" data-a="${k.gare + 1}">${G(-70, -66, ko(30))}</g>`, 'fade', { z: k.voiture - 0.2 })
        + IN(tel ? 220 : 470, tel ? 300 : 220, k.voiture, billet('Il regarde la voiture', VE, tel ? 27 : 32), 'pop') + `<g data-id="loupe" opacity="0">${C(0, 0, 50, '#bdf0ff', `fill-opacity=".22" stroke="${INK}" stroke-width="13"`)}${C(0, 0, 50, 'none', 'stroke="#e9e4ff" stroke-width="7"')}${L('M36 36L78 78', INK, 20)}${L('M36 36L78 78', '#c97a1c', 12)}</g>` + '</g>'
        /* la phrase et la base */
        + `<g data-fx="fade" data-a="${k.ecrit - 0.2}" data-z="${k.chemin - 0.3}">`
        + qui(tel ? 88 : 150, sol, tel ? 150 : 185, k.ecrit - 0.2, 'robot', 'Claude')
        + IN(tel ? 100 : 210, tel ? 300 : 232, k.ecrit, bulle(tel ? 'Votre remboursement|est fait' : 'Votre remboursement est fait', 'g', 23, TQ), 'pop')
        + IN(tel ? 190 : 330, tel ? 270 : 190, k.phrase - 0.1, `<g data-id="barre">${ko(30)}</g>` + G(0, 58, billet('On ne note pas sa phrase', RG, 20)), 'stamp', { z: k.base - 0.1 })
        + IN(tel ? 340 : 660, sol, k.base - 0.4, K(0, 0, tel ? 1 : 1.3, coffre), 'rise')
        + IN(tel ? 340 : 660, sol - (tel ? 190 : 220), k.existe, papier(200, 70) + T(0, 8, 'vide : rien', { s: 28, f: RG, w: 900 }), 'pop', { z: k.outcome - 0.1 })
        + IN(cx, tel ? 130 : 130, k.outcome - 0.15, terme('outcome', 'ce qui s’est vraiment passé', tel ? 400 : 440), 'stamp') + '</g>'
        /* le chemin */
        + `<g data-fx="fade" data-a="${k.chemin - 0.2}">`
        + IN(W / 2, tel ? 106 : 98, k.chemin - 0.1, billet('Et le chemin qu’il a pris ?', OR, 26), 'pop', { z: k.choisir - 0.1 })
        + IN(W / 2, tel ? 106 : 98, k.choisir, billet('En général, laisse-le choisir', VE, 26), 'pop', { z: k.sauf - 0.2 })
        + routes.map((d, i) => DRAW(d, INK, 13, k.chemin + i * 0.2, 1.3) + DRAW(d, ['#4be3df', OR, '#ff8ab8'][i], 7, k.chemin + i * 0.2, 1.3)).join('')
        + IN(fx, yr, k.chemin + 0.3, cible(tel ? 46 : 60)) + IN(dx, yr, k.chemin, C(0, 0, 22, PAP, ct(4)))
        + many(3, (i) => `<g data-id="b${i}" opacity="0">${C(0, 0, 11, ['#4be3df', OR, '#ff8ab8'][i], ct(3))}</g>`)
        + IN(W / 2, tel ? 520 : 400, k.routes - 0.1, billet('Plusieurs bonnes routes', TQ, 24), 'pop', { z: k.sauf - 0.2 })
        + IN(W / 2, tel ? 106 : 98, k.sauf - 0.1, billet('Sauf si une règle l’impose', RG, 28), 'stamp')
        + IN(W / 2 + (tel ? 20 : 30), yr, k.sauf + 0.3, R(-7, -34, 14, 68, '#fff3dc', `rx="4" ${ct(2.5)}`) + R(-7, -12, 14, 12, RG) + R(-7, 14, 14, 12, RG) + G(0, -50, K(0, 0, 0.7, feu(0))), 'drop')
        + IN(W / 2, tel ? 540 : 424, k.accord - 0.15, papier(tel ? 420 : 470, 90) + T(0, -6, 'Demander l’accord', { s: 27, f: INK, w: 900 }) + T(0, 28, 'avant de supprimer', { s: 23, f: RG }), 'rise')
        + '</g>',
      tick(t, $) {
        mets($('auto'), tel ? 185 : 420, sol - 8, t < k.ecrit - 0.2 ? 1 : 0, tel ? 1.05 : 1.3, -6 * pr(t, t0 + 1, 0.6));
        const l = $('loupe'), p = pr(t, k.voiture - 0.1, 0.6); mets(l, lerp(tel ? 420 : 760, tel ? 190 : 430, p) + Math.sin(t * 2) * 30, sol - 70 + Math.cos(t * 2.6) * 10, t > k.voiture - 0.1 && t < k.ecrit - 0.2 ? 1 : 0);
        const ti = $('tiroir'); if (ti) ti.setAttribute('transform', `translate(0 ${n(pr(t, k.base + 0.3, 0.7, E.back) * 20)}) scale(${(1 + 0.06 * pr(t, k.base + 0.3, 0.7)).toFixed(3)})`);
        [0, 1, 2].forEach((i) => { const b = $('b' + i); if (!b) return; const q = ((t - k.routes - i * 0.5) % 2.6) / 2.6; if (t < k.routes + i * 0.5 || t > k.sauf) { b.style.opacity = 0; return; } const u = 1 - q, c1 = yr + [-(tel ? 150 : 140), 20, tel ? 150 : 140][i], c2 = yr + [-(tel ? 150 : 140), -20, tel ? 150 : 140][i], x1 = lerp(dx, fx, i === 1 ? 0.35 : 0.3), x2 = lerp(dx, fx, i === 1 ? 0.65 : 0.7);
          mets(b, u * u * u * dx + 3 * u * u * q * x1 + 3 * u * q * q * x2 + q * q * q * fx, u * u * u * yr + 3 * u * u * q * c1 + 3 * u * q * q * c2 + q * q * q * yr); });
      },
    };
  };

  /* 4. La déclaration à douze cases, le camion, et les cent camions. */
  plans['Un champ faux, un camion bloqué'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const fw = tel ? 300 : 330, fx = tel ? 170 : 290, fy = tel ? 270 : 240;
    const decl = papier(fw, 250) + T(0, -88, 'Déclaration de douane', { s: 22, f: INK, max: fw - 20 }) + many(12, (i) => { const x = -fw / 2 + 24 + (i % 3) * ((fw - 48) / 3), y = -62 + Math.floor(i / 3) * 44, w = (fw - 48) / 3 - 10; return `<g data-id="c${i}">${R(x, y, w, 34, '#fff', `rx="5" ${ct(2)}`)}${T(x + w / 2, y + 24, String(i + 1), { s: 19, f: '#8a7a9a' })}</g>`; });
    const faux = (() => { const w = (fw - 48) / 3 - 10, x = -fw / 2 + 24 + (fw - 48) / 3, y = -62 + 44; return R(x, y, w, 34, U('rouge'), `rx="5" ${ct(3)}`) + L(`M${x + w / 2 - 10} ${y + 7}l20 20m0 -20l-20 20`, '#fff', 6); })();
    /* Les cent déclarations : des camions en vert (justes) ou en rouge (bloqués). */
    const px = tel ? 38 : 40, py = tel ? 26 : 26, gx = cx - px * 4.5, gy = tel ? 296 : 220;
    const mini = (c) => R(-15, -9, 20, 14, c, ct(1.5)) + F('M6-5h6l4 5v5H6z', c, ct(1.5)) + C(-8, 7, 3.5, INK) + C(9, 7, 3.5, INK);
    const rouges = new Set([2, 5, 8, 11, 17, 19, 23, 26, 31, 34, 38, 42, 44, 47, 51, 53, 58, 61, 64, 67, 69, 72, 76, 79, 81, 84, 88, 91, 93, 95, 99]);
    const grille = many(100, (i) => G(gx + (i % 10) * px, gy + Math.floor(i / 10) * py, `<g data-id="m${i}" opacity="0"><g data-id="v${i}">${mini('#52c98c')}</g><g data-id="r${i}" opacity="0">${mini('#ff6f72')}</g></g>`));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.exemple - 0.3}">`
        + IN(W / 2, tel ? 130 : 120, k.note - 0.1, billet('Qu’est-ce qu’on note ?', OR, 32), 'pop')
        + IN(tel ? 240 : 270, tel ? 300 : 270, k.compter - 0.4, bois(tel ? 400 : 330, 150) + T(0, -16, 'Facile à compter ?', { s: 27, f: '#eafff8' }) + many(12, (i) => R(-132 + i * 23, 14 + (i % 3) * 4, 12, 40 - (i % 3) * 4 - (i % 4) * 5, '#5f8e8c', 'rx="3"')) + `<g data-fx="stamp" data-a="${k.compter + 0.5}">${G(132, -50, ko(28))}</g>`, 'gauche')
        + IN(tel ? 240 : 690, tel ? 470 : 270, k.cher - 0.4, bois(tel ? 400 : 330, 150, { f: U('violet') }) + T(0, -10, 'Quelle erreur', { s: 31, f: '#fff', w: 900 }) + T(0, 34, 'coûte cher ?', { s: 31, f: OR, w: 900 }), 'droite') + '</g>'
        /* la déclaration et le camion */
        + `<g data-fx="fade" data-a="${k.exemple - 0.2}" data-z="${k.suite - 0.4}">`
        + IN(fx + (tel ? 70 : 0), fy - (tel ? 20 : 0), k.exemple - 0.2, decl + `<g data-fx="stamp" data-a="${k.fausse}">${faux}</g>`, 'drop')
        + IN(tel ? 240 : 290, tel ? 120 : 92, k.douze - 0.1, billet('12 cases', TQ, 28), 'pop', { z: k.cases - 0.2 })
        + `<g data-id="camion">${camion()}</g>`
        + IN(tel ? 448 : 880, sol - 66, k.exemple, barriere('lisse', tel ? 150 : 190), 'rise')
        + IN(tel ? 240 : 700, tel ? 436 : 190, k.bloque - 0.1, billet('Une seule case fausse :|camion bloqué', RG, 24), 'stamp', { z: k.cases - 0.2 })
        + IN(tel ? 240 : 700, tel ? 436 : 190, k.cases, bois(tel ? 360 : 330, 130) + T(0, 2, '97 / 100', { s: 58, f: '#7ff0b4', w: 900 }) + T(0, 42, 'cases bien remplies', { s: 22, f: '#eafff8' }), 'pop')
        + IN(tel ? 420 : 860, tel ? 370 : 112, k.excellent - 0.1, billet('Excellent ?', VE, 23), 'stamp')
        + IN(tel ? 240 : 290, tel ? 96 : 92, k.cases + 0.3, billet(tel ? '97 cases sur 100' : 'Case par case', VE, 24), 'pop') + '</g>'
        /* les cent camions */
        + `<g data-fx="fade" data-a="${k.suite - 0.3}">`
        + IN(W / 2, tel ? 104 : 96, k.suite - 0.2, billet('100 déclarations de 12 cases', TQ, 25), 'pop', { z: k.soixante - 0.3 })
        + grille
        + IN(W / 2, tel ? 180 : 156, k.soixante - 0.1, bois(tel ? 420 : 500, 82) + T(0, 12, '69 sur 100 entièrement justes', { s: tel ? 26 : 30, f: '#7ff0b4', w: 900, max: tel ? 390 : 470 }), 'stamp', { z: k.tiers - 0.2 })
        + IN(W / 2, tel ? 180 : 156, k.tiers - 0.1, bois(tel ? 420 : 520, 82) + T(0, 12, 'Presque 1 camion sur 3 bloqué', { s: tel ? 25 : 30, f: '#ff9aa0', w: 900, max: tel ? 390 : 490 }), 'stamp', { z: k.entiere - 0.2 })
        + IN(W / 2, tel ? 206 : 170, k.entiere - 0.1, terme('La déclaration entière', 'l’unité que le métier accepte ou refuse', tel ? 430 : 520, VE), 'drop')
        + IN(W / 2, tel ? 586 : 496, k.passe - 0.2, billet('c’est elle qui passe, ou pas', OR, 22), 'rise')
        + '</g>',
      tick(t, $) {
        const c = $('camion'), p = pr(t, k.exemple + 0.3, Math.max(1.5, k.bloque - k.exemple - 0.3), E.out); mets(c, lerp(-130, tel ? 180 : 690, p), sol + (p < 1 ? Math.sin(t * 17) * 1.5 : 0), t < k.suite - 0.4 && t >= k.exemple ? 1 : 0, tel ? 0.95 : 1.1);
        let j = 0; for (let i = 0; i < 100; i++) { const m = $('m' + i); if (!m) continue; const a = k.suite - 0.2 + i * 0.016; mets(m, 0, 0, t >= a ? 1 : 0, E.back(cl((t - a) / 0.35)) * 1.05); if (rouges.has(i)) { const q = t >= k.soixante + j * 0.05 ? 1 : 0; $('v' + i).style.opacity = 1 - q; $('r' + i).style.opacity = q; j++; } }
      },
    };
  };

  /* 5. Le compteur flatteur : un cadran qui monte, une pile de dossiers qui monte aussi. */
  plans['Le compteur flatteur'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), ax = tel ? 132 : 260, ay = tel ? 330 : 280, bx = tel ? 358 : 700;
    const cadran = (r) => C(5, 8, r + 12, '#06140c', 'opacity=".4"') + C(0, 0, r + 12, U('bois'), ct(3.5)) + C(0, 0, r, U('toile'), ct(3)) + [[RG, -90, -30], [OR, -30, 30], [VE, 30, 90]].map(([c, a, b]) => { const P = (d) => `${n(Math.sin(d / 57.3) * r * 0.78)} ${n(-Math.cos(d / 57.3) * r * 0.78)}`; return L(`M${P(a)}A${r * 0.78} ${r * 0.78} 0 0 1 ${P(b)}`, c, 13); }).join('')
      + T(0, r * 0.5, '/ 5', { s: 22, f: DOUX }) + `<g data-id="aiguille">${L(`M0 10V${-r * 0.68}`, INK, 7)}</g>` + C(0, 0, 10, OR, ct(2.5));
    const pile = many(9, (i) => `<g data-id="d${i}" opacity="0">${dossier(i < 6 ? '#d9a25c' : '#ff8a72')}</g>`);
    return {
      html: IN(W / 2, tel ? 110 : 98, k.mefie - 0.1, billet('Méfie-toi des compteurs flatteurs', OR, tel ? 23 : 28), 'pop', { z: k.avant - 0.4 })
        + `<g data-fx="fade" data-a="0" data-z="${k.demande - 0.2}">`
        + IN(ax, ay, t0, cadran(tel ? 92 : 110), 'pop')
        + IN(ax, ay + (tel ? 150 : 150), k.quatre, `<g data-fx="fade" data-a="${k.quatre}">${bois(tel ? 210 : 250, 104)}</g>` + T(0, -14, 'Satisfaction', { s: 22, f: '#eafff8' }) + `<g data-id="sat">${T(0, 30, '4,1', { s: 42, f: OR, w: 900 })}</g>`, 'rise')
        + IN(ax, ay - (tel ? 130 : 148), k.avant - 0.1, billet('4,1 → 4,5', VE, 24), 'pop')
        + IN(tel ? 240 : 480, tel ? 250 : 250, k.bravo - 0.05, billet('Bravo !', VE, 40), 'stamp', { z: k.sauf - 0.1 })
        + IN(bx, sol, k.sauf - 0.1, R(-90, -8, 180, 16, U('bois'), `rx="4" ${ct(2.5)}`), 'rise')
        + pile
        + IN(bx, ay - (tel ? 100 : 130), k.sauf, bois(tel ? 206 : 260, 104) + T(0, -14, 'Dossiers rouverts', { s: 22, f: '#eafff8', max: 190 }) + `<g data-id="rouv">${T(0, 30, '6 %', { s: 42, f: '#ff9aa0', w: 900 })}</g>`, 'drop')
        + IN(W / 2, tel ? 110 + 58 : 162, k.aimable - 0.1, billet('Plus aimable', VE, 24), 'pop')
        + IN(W / 2, tel ? 650 : 496, k.regle - 0.1, billet('et il règle moins bien les problèmes', RG, 23), 'stamp')
        + '</g>'
        /* la question à se poser */
        + `<g data-fx="fade" data-a="${k.demande - 0.1}">`
        + IN(W / 2, tel ? 150 : 128, k.demande, billet('Demande-toi toujours', OR, 27), 'pop')
        + IN(W / 2, tel ? 330 : 274, k.demande + 0.3, bois(tel ? 430 : 560, 210) + `<g data-fx="fade" data-a="${k.monter - 0.4}">${T(tel ? -96 : -140, -50, 'le chiffre', { s: 23, f: '#eafff8' })}${L(`M${tel ? -150 : -196} 50L${tel ? -110 : -150} 20 ${tel ? -86 : -116} 30 ${tel ? -44 : -70}-24`, '#52c98c', 11)}${F(`M${tel ? -62 : -90}-30h26v26z`, '#52c98c')}</g><g data-fx="fade" data-a="${k.moins - 0.3}">${T(tel ? 96 : 140, -50, 'le travail', { s: 23, f: '#eafff8' })}${L(`M${tel ? 44 : 78}-24L${tel ? 86 : 118} 14 ${tel ? 110 : 150} 4 ${tel ? 146 : 196} 48`, '#ff6f72', 11)}${F(`M${tel ? 128 : 176} 54h26v-26z`, '#ff6f72')}</g>`, 'drop')
        + IN(W / 2, tel ? 520 : 440, k.monter, billet(tel ? 'Peut-il monter alors que|le travail est moins bien fait ?' : 'Peut-il monter alors que le travail est moins bien fait ?', RG, 22), 'rise')
        + '</g>',
      tick(t, $) {
        const p = pr(t, k.quatre + 0.4, 2.4, E.io), a = $('aiguille'); if (a) a.setAttribute('transform', `rotate(${n(lerp(-20, 50, p) + Math.sin(t * 7) * 1.2)})`);
        const s = $('sat'); if (s) { const x = s.querySelector('text'), v = lerp(4.1, 4.5, p).toFixed(1).replace('.', ','); if (x.textContent !== v) x.textContent = v; }
        const r = $('rouv'); if (r) { const x = r.querySelector('text'), v = Math.round(lerp(6, 9, pr(t, k.six, Math.max(0.5, k.neuf - k.six + 0.5), E.lin))) + '\u00a0%'; if (x.textContent !== v) x.textContent = v; }
        for (let i = 0; i < 9; i++) { const d = $('d' + i); if (!d) continue; const a2 = i < 6 ? k.sauf + i * 0.12 : k.six + 0.3 + (i - 6) * 0.5, q = cl((t - a2) / 0.4); mets(d, bx + (i % 2 ? 7 : -7), lerp(sol - 300, sol - 26 - i * 24, E.in(q)), t >= a2 && t < k.demande - 0.2 ? 1 : 0, 1.15); }
      },
    };
  };

  /* 6. Le golden set : trente flèches dans le carquois, quatre familles, deux sens. */
  plans['Choisir les situations'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const cas = many(30, (i) => { const c = tel ? 6 : 10, x = cx + ((i % c) - (c - 1) / 2) * (tel ? 66 : 70), y = (tel ? 250 : 210) + Math.floor(i / c) * (tel ? 66 : 74); return G(x, y, `<g data-id="k${i}" opacity="0">${papier(tel ? 54 : 56, tel ? 54 : 60, { rx: 7 })}${R(-18, -14, 36, 6, '#c9b59a', 'rx="3"')}${R(-18, -2, 26, 6, '#c9b59a', 'rx="3"')}<g data-id="v${i}" opacity="0">${G(13, 14, ok(11))}</g></g>`); });
    const fam = [['courant', 'Courant', 'Un fromage|en retard', VE], ['tordu', 'Tordu', 'Une photo|illisible', '#c98a16'], ['piege', 'Piégé', 'Un message|qui manipule', RG], ['sais', 'Sans réponse', '« Je ne|sais pas »', VI]];
    const dessin = [F('M-36 20L34-2V20z', '#ffd257', ct(3)) + F('M-36 20L34-2 10-18z', '#ffe9a8', ct(3)) + C(12, 12, 5, '#c98a16') + C(-8, 15, 3, '#c98a16'), R(-34, -28, 68, 52, '#fff', `rx="5" ${ct(3)}`) + [0, 1, 2, 3, 4].map((i) => R(-28 + i * 5, -22 + i * 9, 36 + (i % 2) * 12, 6, '#8a86a8', 'rx="3" opacity=".55"')).join('') + C(8, -2, 15, '#8a86a8', 'opacity=".5"'),
      G(0, -2, lettre(VI)) + F('M-34-26l10 12-14 0zM34-26l-10 12 14 0z', RG, ct(2.5)), C(0, -4, 28, '#fff', ct(3.5)) + T(0, 10, '?', { s: 42, f: VI, w: 900 })];
    const fpos = (i) => (tel ? [128 + (i % 2) * 224, 252 + Math.floor(i / 2) * 226] : [133 + i * 231, 262]);
    const familles = fam.map(([c, nom, sous, col], i) => IN(...fpos(i), k[c] - 0.1, papier(tel ? 200 : 208, tel ? 206 : 224) + R(tel ? -98 : -102, tel ? -101 : -110, tel ? 196 : 204, 40, col, 'rx="8"') + T(0, tel ? -73 : -82, nom, { s: 24, f: '#fff', w: 900, max: 186 }) + G(0, -12, dessin[i]) + T(0, 52, sous, { s: 21, f: INK, max: 184 }), i % 2 ? 'droite' : 'gauche', { z: k.deux - 0.3 })).join('');
    const appel = (allume) => F('M-30 4C-30-30 30-30 30 4L18 10 14-4C6-8-6-8-14-4L-18 10Z', allume ? U('vert') : '#6a6480', ct(3)) + R(-34, 12, 68, 38, allume ? U('vert') : '#6a6480', `rx="9" ${ct(3)}`) + C(0, 31, 10, PAP);
    const sens = (y, titre, attendu, txt, col) => papier(tel ? 430 : 420, tel ? 188 : 250) + R(tel ? -213 : -208, tel ? -92 : -123, tel ? 426 : 416, 44, col, 'rx="8"') + T(0, tel ? -62 : -92, titre, { s: 25, f: '#fff', w: 900 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.courant - 0.3}">`
        + IN(W / 2, tel ? 120 : 98, k.situations - 0.2, billet('Maintenant, les situations', OR, 27), 'pop', { z: k.golden - 0.2 })
        + cas
        + IN(W / 2, tel ? 120 : 98, k.golden - 0.1, terme('golden set', 'de vrais cas, réponses vérifiées', tel ? 400 : 440), 'stamp')
        + IN(W / 2, tel ? 640 : 452, k.trente, billet('30 vrais cas', TQ, 30), 'pop', { z: k.suffit - 0.2 })
        + IN(W / 2, tel ? 640 : 452, k.suffit - 0.1, billet('30, ça suffit pour commencer', VE, 25), 'stamp')
        + `<g data-fx="fade" data-a="${k.trente}">${qui(tel ? 240 : 66, tel ? 590 : sol + 40, tel ? 120 : 140, k.trente - 0.2, 'albert', '')}</g></g>`
        + IN(W / 2, tel ? 104 : 96, k.courant - 0.2, billet('Quatre familles de cas', OR, 27), 'pop', { z: k.deux - 0.3 })
        + familles
        /* les deux sens */
        + `<g data-fx="fade" data-a="${k.deux - 0.2}">`
        + IN(W / 2, tel ? 106 : 96, k.deux - 0.1, billet('Teste dans les deux sens', OR, 29), 'stamp')
        + IN(tel ? 240 : 252, tel ? 266 : 282, k.allergie - 0.3, sens(0, 'Une allergie', '', '', RG) + G(tel ? -110 : 0, tel ? 20 : -28, `<g data-id="tel1">${appel(true)}</g>`) + `<g data-fx="fade" data-a="${k.allergie + 0.5}">${T(tel ? 70 : 0, tel ? 14 : 60, 'il appelle|un humain', { s: 27, f: INK, w: 900 })}</g>` + `<g data-fx="stamp" data-a="${k.allergie + 1}">${G(tel ? 176 : 150, tel ? 56 : 82, ok(26))}</g>`, 'gauche')
        + IN(tel ? 240 : 708, tel ? 494 : 282, k.froide - 0.2, sens(0, 'Une raclette froide', '', '', TQ) + G(tel ? -110 : 0, tel ? 20 : -28, appel(false) + L('M-40-26L40 52', RG, 9)) + `<g data-fx="fade" data-a="${k.froide + 0.5}">${T(tel ? 70 : 0, tel ? 14 : 60, 'il ne l’appelle|pas', { s: 27, f: INK, w: 900 })}</g>` + `<g data-fx="stamp" data-a="${k.froide + 1}">${G(tel ? 176 : 150, tel ? 56 : 82, ok(26))}</g>`, 'droite')
        + '</g>',
      tick(t, $) {
        for (let i = 0; i < 30; i++) { const c = $('k' + i); if (!c) continue; const a = k.trente - 0.5 + i * 0.07; mets(c, 0, 0, t >= a ? 1 : 0, E.back(cl((t - a) / 0.4))); $('v' + i).style.opacity = t >= k.verifiee - 0.1 + i * 0.05 ? 1 : 0; }
        const p = $('tel1'); if (p) p.setAttribute('transform', `rotate(${n(t > k.allergie && t < k.froide ? Math.sin(t * 24) * 7 : 0)})`);
      },
    };
  };

  /* 7. La belle moyenne cache la cible des cas graves. */
  plans['La belle moyenne'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const notes = [['simples', 'Cas simples', 98, VE, 'simples'], ['tordus', 'Cas tordus', 80, '#c98a16', 'tordus'], ['graves', 'Cas graves', 70, RG, 'graves']];
    const pos = (i) => (tel ? [124, 246 + i * 152] : [300 + i * 220, 300]);
    const r = [tel ? 58 : 80, tel ? 44 : 60, tel ? 30 : 42];
    const cibles = notes.map(([c, nom, v, col], i) => { const [x, y] = pos(i); return IN(x, y, k.groupe + i * 0.15, cible(r[i], tel ? 0 : sol - 300), 'pop') + IN(tel ? 320 : x, tel ? y : 160, k[c] - 0.1, bois(tel ? 220 : 190, 104, { f: i === 2 ? U('rouge') : U('ard') }) + T(0, -16, nom, { s: 22, f: '#eafff8' }) + T(0, 34, `${i === 2 ? '' : ''}${v}`, { s: 50, f: '#fff', w: 900 }), 'stamp') + trait('a' + i, OR, '#c98a16', 56); }).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.groupe - 0.3}">`
        + IN(tel ? W / 2 : 640, tel ? 270 : 220, k.moyenne - 0.2, bois(tel ? 330 : 380, 190) + T(0, 56, '94 %', { s: 104, f: '#7ff0b4', w: 900 }) + T(0, -54, 'cas réussis', { s: 23, f: '#eafff8' }), 'drop')
        + qui(tel ? 150 : 250, sol, tel ? 180 : 200, t0, 'albert', 'Albert')
        + IN(tel ? 190 : 300, sol - (tel ? 200 : 210), k.bon - 0.2, bulle('C’est bon, ça, non ?', 'g', 25, VE), 'pop') + '</g>'
        + IN(W / 2, tel ? 108 : 78, k.groupe - 0.1, billet('Regarde par groupe', OR, 28), 'pop', { z: k.simples - 0.4 })
        + `<g data-id="cibles"><g data-fx="fade" data-a="${k.groupe - 0.2}" data-z="${k.tranche - 0.3}">${cibles}</g></g>`
        /* la moyenne les cache */
        + `<g data-id="cache" opacity="0">${bois(tel ? 280 : 300, tel ? 190 : 230, { f: U('vert') })}${T(0, -30, 'Moyenne', { s: 30, f: '#fff' })}${T(0, 60, '94', { s: 100, f: '#fff', w: 900 })}</g>`
        + IN(W / 2, tel ? 104 : 78, k.rares - 0.1, billet('Rares, donc la moyenne les cache', RG, tel ? 22 : 27), 'stamp', { z: k.comptent - 0.2 })
        + IN(W / 2, tel ? 104 : 78, k.comptent - 0.1, billet('Et ce sont eux qui comptent', RG, tel ? 24 : 29), 'stamp', { z: k.tranche - 0.3 })
        /* la tranche */
        + `<g data-fx="fade" data-a="${k.tranche - 0.2}">`
        + IN(W / 2, tel ? 140 : 132, k.tranche - 0.1, terme('tranche', 'un groupe de cas, noté à part', tel ? 390 : 430), 'stamp')
        + IN(tel ? 240 : 260, tel ? 360 : 326, k.tranche - 0.1, cible(tel ? 90 : 100) , 'pop') + `<g data-id="part" opacity="0">${F('M0 0L103-60A120 120 0 0 1 103 60Z', U('rouge'), ct(4))}${T(72, 8, '70', { s: 25, f: '#fff', w: 900 })}</g>`
        + IN(tel ? 240 : 680, tel ? 550 : 330, k.publie - 0.1, papier(tel ? 420 : 340, tel ? 160 : 200) + (tel ? [['Moyenne', '94', -150], ['Simples', '98', -50], ['Tordus', '80', 50], ['Graves', '70', 150]].map(([a, b, x], i) => `<g data-fx="pop" data-a="${k.publie + i * 0.3}">${T(x, -14, a, { s: 20, f: DOUX })}${T(x, 40, b, { s: 38, f: i === 3 ? RG : INK, w: 900 })}</g>`).join('')
          : [['Moyenne', '94'], ['Simples', '98'], ['Tordus', '80'], ['Graves', '70']].map(([a, b], i) => `<g data-fx="pop" data-a="${k.publie + i * 0.3}">${T(-140, -52 + i * 44, a, { s: 25, f: i === 3 ? RG : INK, a: 'start' })}${T(140, -50 + i * 44, b, { s: 32, f: i === 3 ? RG : INK, w: 900, a: 'end' })}</g>`).join('')), 'droite')
        + '</g>',
      tick(t, $) {
        const c = $('cache'), p = pr(t, k.cache - 0.6, 0.8, E.out), q = pr(t, k.comptent - 0.2, 0.7, E.in);
        mets(c, tel ? lerp(640, 250, p) + q * 420 : lerp(1200, 740, p) + q * 420, tel ? 550 : 280, t > k.cache - 0.6 && t < k.comptent + 0.6 ? 1 : 0);
        [0, 1, 2].forEach((i) => { const [x, y] = pos(i), a = [k.simples, k.tordus, k.graves][i]; vole($('a' + i), t, a - 0.4, [x - 150, y + 90], [x - [0, 10, 14][i], y + [0, -8, 8][i]], { h: 40, z: k.tranche - 0.3 }); });
        const s = pr(t, k.tranche + 0.5, 0.8, E.back); mets($('part'), (tel ? 240 : 260) + s * 44, tel ? 360 : 326, t >= k.tranche + 0.4 ? 1 : 0, tel ? 0.75 : 0.85);
      },
    };
  };

  /* 8. Le tableau des dimensions, et la ligne vide où se plante la flèche oubliée. */
  plans['Ce qu’on oublie de noter'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 240 : 560, bw = tel ? 440 : 600, y0 = tel ? 196 : 150;
    const lignes = [['La réponse', 'juste ?', 'juste', TQ], ['', 'd’une source ?', 'source', TQ], ['Le trajet', 'assez rapide ?', 'trajet', '#c98a16'], ['', 'à quel coût ?', 'cout', '#c98a16'], ['Le danger', 'peut blesser ?', 'danger', RG], ['', 'résiste à l’attaque ?', 'attaque', RG]];
    const ly = (i) => y0 + i * (tel ? 56 : 44);
    const rang = lignes.map(([g, q, c, col], i) => IN(cx, ly(i), k[c] - 0.1, R(-bw / 2 + 22, -19, bw - 44, 38, PAP, `rx="7" ${ct(2.5)}`) + R(-bw / 2 + 22, -19, 11, 38, col, 'rx="4"') + (g ? T(-bw / 2 + 46, 8, g, { s: 22, f: INK, a: 'start', w: 900 }) : '') + T(tel ? -44 : -80, 8, q, { s: 22, f: INK, a: 'start', max: tel ? 188 : 300 }) + G(bw / 2 - 48, 0, ok(14)), 'gauche')).join('');
    return {
      html: IN(cx, tel ? (ly(0) + ly(5)) / 2 + 30 : (ly(0) + ly(5)) / 2 + 22, k.volant - 0.8, bois(bw, ly(6) - y0 + 44), 'pop')
        + IN(W / 2, tel ? 112 : 88, k.volant - 0.1, billet('Pas seulement le volant', OR, 28), 'pop', { z: k.cherche - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.juste - 0.3}">${G(cx, (ly(0) + ly(5)) / 2, AMB('sway', 25, 2.6, C(0, 0, 70, 'none', `stroke="${INK}" stroke-width="26"`) + C(0, 0, 70, 'none', 'stroke="#c98a52" stroke-width="17"') + L('M-66 0H66M0 0V66', INK, 20) + L('M-66 0H66M0 0V66', '#c98a52', 11) + C(0, 0, 20, OR, ct(3))))}</g>`
        + IN(cx, (ly(0) + ly(5)) / 2 + 106, k.claude - 0.1, billet('Pour Claude non plus', TQ, 24), 'pop', { z: k.juste - 0.3 })
        + qui(tel ? 66 : 120, sol + (tel ? 50 : 30), tel ? 110 : 190, t0, 'juge', '', { z: tel ? k.cherche - 0.2 : 1e4 })
        + rang
        + IN(cx, ly(6), k.cherche, `<g data-id="vide">${R(-bw / 2 + 22, -19, bw - 44, 38, '#3a1420', `rx="7" stroke="${RG}" stroke-width="4" stroke-dasharray="12 8"`)}${T(0, 8, 'la ligne jamais regardée ?', { s: 22, f: '#ffd0d4' })}</g>`, 'stamp')
        + trait('perdue', '#ff5a64', '#9a1f38', 90)
        + IN(W / 2, tel ? 112 : 88, k.cherche - 0.1, billet('Cherche la ligne vide', RG, 30), 'stamp')
        + IN(tel ? 240 : cx, tel ? 644 : 510, k.panne - 0.3, billet('la prochaine panne viendra de là', RG, 22), 'rise'),
      tick(t, $) { vole($('perdue'), t, k.panne - 0.4, [-60, ly(6) - 120], [tel ? 66 : cx - bw / 2 + 60, ly(6) + (tel ? 10 : 4)], { h: 70 }); const v = $('vide'); if (v) v.setAttribute('transform', `scale(${(1 + 0.03 * Math.sin(t * 5)).toFixed(3)})`); },
    };
  };

  /* 9. Trois graders : la machine à coder, le modèle, l'humain. */
  plans['L’examinateur'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const pos = (i) => (tel ? 90 + i * 150 : 180 + i * 300);
    const machine = R(-52, -118, 104, 118, U('acier'), `rx="10" ${ct(3.5)}`) + R(-40, -106, 80, 42, '#0e2330', `rx="5" ${ct(2.5)}`) + T(0, -77, '{ }', { s: 28, f: '#7ff0b4', w: 900 }) + many(6, (i) => R(-34 + (i % 3) * 26, -52 + Math.floor(i / 3) * 22, 16, 14, i === 5 ? RG : '#3c4266', 'rx="3"'));
    const carte = (i, a, nom, quoi, col) => IN(pos(i), tel ? 248 : 186, a, bois(tel ? 146 : 232, tel ? 124 : 104, { f: col }) + T(0, tel ? -22 : -6, nom, { s: 25, f: '#fff', w: 900, max: tel ? 126 : 210 }) + T(0, tel ? 12 : 28, tel ? quoi.replace(/, | claire/, (m) => (m === ', ' ? ',|' : '|claire')) : quoi, { s: 20, f: '#fff3dc', max: tel ? 128 : 210 }), 'drop', { z: k.critere - 0.2 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.code - 0.2}">`
        + IN(W / 2, tel ? 130 : 110, k.qui - 0.1, billet('Qui note ?', OR, 36), 'pop', { z: k.grader - 0.2 })
        + IN(W / 2, tel ? 140 : 120, k.grader - 0.1, terme('grader', 'celui qui note', 360), 'stamp')
        + [0, 1, 2].map((i) => IN(pos(i), tel ? 330 : 270, k.qui + i * 0.25, cible(tel ? 44 : 60, sol - (tel ? 330 : 270)) + T(0, 14, '?', { s: 40, f: INK, w: 900 }), 'pop')).join('')
        + IN(W / 2, tel ? 660 : 500, k.trois - 0.1, billet('Il y en a trois', TQ, 28), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.code - 0.3}" data-z="${k.critere - 0.2}">`
        + carte(0, k.code - 0.1, 'Du code', 'montant, date', U('ard'))
        + IN(pos(0), sol, k.code, machine, 'rise')
        + IN(pos(0), tel ? 340 : 270, k.rapide - 0.1, billet('rapide, pas cher', VE, 20), 'pop', { z: k.borne - 0.1 })
        + carte(1, k.modele - 0.1, 'Un modèle', 'une lettre claire ?', U('violet'))
        + qui(pos(1), sol, tel ? 132 : 150, k.modele, 'robot', '')
        + IN(pos(1), tel ? 340 : 270, k.verifier - 0.1, billet(tel ? 'juge-t-il|comme un|humain ?' : 'd’abord : juge-t-il|comme un humain ?', VI, 20), 'pop', { z: k.humain - 0.1 })
        + carte(2, k.humain - 0.1, 'Un humain', 'cas difficiles', U('vert'))
        + qui(pos(2), sol, tel ? 140 : 160, k.humain, 'expert', '')
        + IN(pos(2), tel ? 340 : 270, k.lent - 0.2, billet(tel ? 'le meilleur,|le plus lent' : 'le meilleur, et le plus lent', VE, 20), 'pop')
        /* la virgule */
        + IN(W / 2, tel ? 400 : 300, k.borne - 0.1, papier(tel ? 420 : 470, 190) + `<g data-fx="fade" data-a="${k.point - 0.2}">${T(-105, -46, 'attendu', { s: 22, f: DOUX })}${T(-105, 12, '12.50', { s: 46, f: INK, w: 900 })}</g><g data-fx="fade" data-a="${k.virgule - 0.2}">${T(105, -46, 'écrit', { s: 22, f: DOUX })}${T(105, 12, '12,50', { s: 46, f: INK, w: 900 })}</g>` + `<g data-fx="pop" data-a="${k.virgule}">${T(0, 12, '≠', { s: 44, f: RG, w: 900 })}</g>` + `<g data-fx="stamp" data-a="${k.zero - 0.1}">${G(0, 58, billet('note : 0', RG, 28, { tf: RG }))}</g>`, 'pop', { z: k.modele - 0.2 })
        + '</g>'
        /* une note par critère */
        + `<g data-fx="fade" data-a="${k.critere - 0.1}">`
        + IN(W / 2, tel ? 112 : 96, k.critere, billet('Une note par critère', OR, 30), 'pop')
        + IN(tel ? 240 : 250, tel ? 260 : 274, k.sept - 0.1, bois(tel ? 260 : 270, tel ? 180 : 220) + T(0, 24, '7/10', { s: 82, f: OR, w: 900 }) + `<g data-fx="fade" data-a="${k.sept + 0.7}">${T(0, 70, 'réparer quoi ?', { s: 23, f: '#ff9aa0' })}</g>`, 'gauche')
        + IN(tel ? 240 : 670, tel ? 500 : 280, k.sept + 0.9, papier(tel ? 420 : 420, 200) + [['Exactitude', 1], ['Source citée', 1], ['Ton', 0]].map(([a, b], i) => `<g data-fx="pop" data-a="${k.sept + 1.1 + i * 0.35}">${T(-170, -48 + i * 58, a, { s: 28, f: INK, a: 'start' })}${G(150, -58 + i * 58, b ? ok(21) : ko(21))}</g>`).join(''), 'droite')
        + '</g>',
    };
  };

  /* 10. La carte déchirée et la voiture. */
  plans['Le conducteur ou la carte ?'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const mx = tel ? 240 : 270, my = tel ? 262 : 250, mw = tel ? 300 : 320;
    const morceau = (x, y, trouve) => G(x, y, trouve ? papier(mw / 2 - 20, 90, { rx: 5, f: '#d8f0d0' }) + L('M-46 18Q-20-20 4 4T48-14', '#c9574a', 5, 'stroke-dasharray="9 7"') + T(0, 34, 'trouvée', { s: 19, f: VE }) : R(-(mw / 2 - 20) / 2, -45, mw / 2 - 20, 90, '#4a1c28', `rx="5" stroke="${RG}" stroke-width="3.5" stroke-dasharray="10 7" fill-opacity=".85"`) + T(0, 14, 'manquée', { s: 22, f: '#ffd0d4' }));
    const q = mw / 4 - 2;
    return {
      html: IN(W / 2, tel ? 112 : 96, k.documents - 0.2, billet(tel ? 'L’assistant cherche|dans des documents' : 'L’assistant cherche dans des documents', OR, 24), 'pop', { z: k.deux - 0.2 })
        + IN(W / 2, tel ? 112 : 96, k.deux - 0.1, billet('Note deux personnes', TQ, 29), 'stamp', { z: k.quatre - 0.2 })
        + `<g data-id="scene">${IN(tel ? 120 : 450, sol, t0, `<g data-id="auto">${auto()}</g>`, 'gauche')}</g>`
        + qui(tel ? 300 : 590, sol, tel ? 140 : 170, k.carte - 0.1, 'expert', 'Lit la carte', { z: k.quatre - 0.2 })
        + qui(tel ? 408 : 760, sol, tel ? 140 : 170, k.conduit - 0.1, 'robot', 'Conduit', { z: k.quatre - 0.2 })
        + IN(mx, my, k.documents, `<g data-fx="fade" data-a="${k.documents}">${bois(mw + 30, 270)}</g>` + T(0, -100, '4 pages utiles', { s: 25, f: '#ffe9a8', w: 900 }) + [[-q, -36], [q, -36], [-q, 70], [q, 70]].map(([x, y]) => R(x - (mw / 2 - 20) / 2, y - 45, mw / 2 - 20, 90, 'none', 'rx="5" stroke="#d2ebe4" stroke-width="2.5" stroke-dasharray="8 7" opacity=".6"')).join('') + `<g data-fx="pop" data-a="${k.trouve - 0.2}">${morceau(-q, -36, true)}</g><g data-fx="pop" data-a="${k.trouve + 0.15}">${morceau(q, -36, true)}</g><g data-fx="pop" data-a="${k.trouve + 0.6}">${morceau(-q, 70, false)}</g><g data-fx="pop" data-a="${k.trouve + 0.8}">${morceau(q, 70, false)}</g>`, 'drop', { z: k.arrivee - 0.2 })
        + qui(tel ? 360 : 700, sol, tel ? 160 : 200, k.conduire - 0.2, 'robot', 'Claude', { z: k.arrivee - 0.2 })
        + IN(tel ? 340 : 690, tel ? 444 : 222, k.conduire, bulle(tel ? 'Je conduis|parfaitement' : 'Je peux conduire|parfaitement', 'd', 22, VE), 'pop', { z: k.moitie - 0.1 })
        + IN(tel ? 240 : 730, tel ? 640 : 190, k.moitie - 0.1, billet(tel ? 'Il manque la moitié|de la carte' : 'Il lui manque la moitié|de la carte', RG, 23), 'stamp', { z: k.arrivee - 0.2 })
        /* les deux notes */
        + `<g data-fx="fade" data-a="${k.arrivee - 0.1}">`
        + IN(tel ? 128 : 230, tel ? 260 : 210, k.arrivee, bois(tel ? 210 : 330, 150, { f: U('violet') }) + T(0, -22, 'La réponse', { s: 27, f: '#fff', w: 900 }) + T(0, 14, 'notée à part', { s: 22, f: '#fff3dc' }) + G(0, 50, ko(19)), 'gauche')
        + IN(tel ? 352 : 730, tel ? 260 : 210, k.changer - 0.5, bois(tel ? 210 : 330, 150, { f: U('vert') }) + T(0, -22, 'La recherche', { s: 27, f: '#fff', w: 900, max: tel ? 190 : 300 }) + T(0, 14, 'notée à part', { s: 22, f: '#fff3dc' }) + G(0, 50, ko(19)), 'droite')
        + IN(tel ? 120 : 230, tel ? 390 : 336, k.gronder - 0.1, bulle('Gronder le|conducteur ?', 'g', 22, RG), 'pop', { z: k.changer - 0.2 })
        + IN(tel ? 310 : 720, tel ? 400 : 340, k.changer - 0.1, billet('C’est la carte|qu’il faut changer', VE, 26), 'stamp')
        + IN(tel ? 390 : 890, sol, k.gronder - 0.4, perso('robot', tel ? 120 : 150), 'rise') + '</g>',
      tick(t, $) { const a = $('auto'); if (a) a.setAttribute('transform', `translate(${n(Math.sin(t * 1.3) * 6)} ${n(Math.sin(t * 14) * 1)})`); },
    };
  };

  /* 11. Deux cibles : l'une lointaine et dure, l'autre sous alarme. */
  plans['Progresser, ou ne pas reculer'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const ax = tel ? 130 : 250, bx = tel ? 356 : 710, cy = tel ? 360 : 300;
    const cloche = F('M-26 20C-16 10-22-30 0-30C22-30 16 10 26 20Z', U('paille'), ct(3)) + C(0, 27, 7, OR, ct(2.5)) + R(-5, -38, 10, 10, OR, ct(2));
    return {
      html: IN(W / 2, tel ? 120 : 98, k.deux - 0.1, billet('Deux sortes d’examens', OR, 30), 'pop', { z: k.premier - 0.3 })
        + IN(ax, cy, t0, cible(tel ? 76 : 92, sol - cy), 'pop', { z: k.dur2 - 0.2 })
        + IN(bx, cy, t0 + 0.3, cible(tel ? 76 : 92, sol - cy), 'pop')
        + IN(ax, tel ? 206 : 156, k.premier - 0.1, bois(tel ? 220 : 300, 100, { f: U('violet') }) + T(0, -8, 'Progresser', { s: 27, f: '#fff', w: 900 }) + `<g data-fx="fade" data-a="${k.dur - 0.1}">${T(0, 28, 'il doit être dur', { s: 21, f: '#fff3dc' })}</g>`, 'drop', { z: k.capacite - 0.3 })
        + IN(ax, tel ? 490 : 436, k.trente - 0.1, billet('35 %', VI, 40), 'stamp', { z: k.facile - 0.3 })
        + IN(ax, tel ? 560 : 496, k.nouvelle - 0.1, billet(tel ? 'bonne nouvelle !' : 'bonne nouvelle : on verra les progrès', VE, 20), 'pop', { z: k.facile - 0.3 })
        + IN(ax, tel ? 200 : 156, k.capacite - 0.2, terme('eval de capacité', 'que sait-il faire ?', tel ? 220 : 340).replace('font-size="44"', 'font-size="36"'), 'stamp', { z: k.facile - 0.3 })
        + IN(bx, tel ? 206 : 156, k.deuxieme - 0.1, bois(tel ? 220 : 300, 100, { f: U('vert') }) + T(0, -8, 'Ne pas reculer', { s: 27, f: '#fff', w: 900, max: tel ? 196 : 270 }) + T(0, 28, 'a-t-on oublié ?', { s: 21, f: '#fff3dc' }), 'drop', { z: k.regression - 0.3 })
        + IN(bx, tel ? 490 : 436, k.cent - 0.2, `<g data-id="score">${billet('près de 100 %', VE, 28)}</g>`, 'stamp', { z: k.baisse - 0.1 })
        + IN(bx, tel ? 490 : 436, k.baisse - 0.1, billet('ça baisse…', RG, 30), 'stamp', { z: k.facile - 0.3 })
        + IN(bx, tel ? 292 : 232, k.alarme - 0.2, `<g data-id="cloche">${C(0, 0, 60, U('h-rg'))}${cloche}</g>`, 'pop', { z: k.facile - 0.3 })
        + IN(bx, tel ? 200 : 156, k.regression - 0.2, terme('eval de régression', 'sait-il toujours ?', tel ? 240 : 360).replace('font-size="44"', 'font-size="36"'), 'stamp', { z: k.facile - 0.3 })
        /* le passage de l'un à l'autre */
        + [0, 1, 2, 3].map((i) => trait('a' + i, '#4be3df', '#1c7f8c', 60)).join('')
        + IN(W / 2, tel ? 104 : 96, k.facile - 0.2, billet(tel ? 'Le premier devient|trop facile' : 'Le premier devient trop facile', OR, 26), 'pop')
        + `<g data-id="carte" opacity="0">${papier(150, 70)}${T(0, -4, 'l’examen', { s: 22, f: INK })}${T(0, 24, 'maîtrisé', { s: 22, f: VE })}</g>`
        + IN(bx, tel ? 210 : 170, k.passe, bois(tel ? 220 : 300, 90, { f: U('vert') }) + T(0, 10, 'Régression', { s: 28, f: '#fff', w: 900 }), 'drop')
        + IN(ax, tel ? 210 : 170, k.dur2 - 0.2, bois(tel ? 220 : 300, 90, { f: U('violet') }) + T(0, 10, 'Un plus dur', { s: 28, f: '#fff', w: 900 }), 'drop')
        + IN(ax, cy, k.dur2, cible(tel ? 36 : 44, sol - cy), 'stamp'),
      tick(t, $) {
        const c = $('cloche'); if (c) c.setAttribute('transform', `rotate(${n(Math.sin(t * 22) * 13)})`);
        const m = $('carte'), p = pr(t, k.passe - 0.3, 1, E.io); mets(m, lerp(ax, bx, p), lerp(cy, cy, p) - Math.sin(p * Math.PI) * 140, t > k.facile && t < k.dur2 + 0.5 ? 1 : 0, 1.1, Math.sin(p * Math.PI) * 12);
        const hits = [[-40, -30], [42, 24], [-10, 4], [50, -46]];
        hits.forEach(([x, y], i) => vole($('a' + i), t, k.trente - 0.9 + i * 0.35, [-40, sol - 100 + i * 10], [ax + (i === 2 ? x : x * 1.6), cy + (i === 2 ? y : y * 1.5)], { h: 60, z: k.dur2 - 0.1 }));
      },
    };
  };

  /* 12. Trois fois sur quatre : au moins une, ou à chaque fois. */
  plans['Une fois, ou à chaque fois'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const px = (i) => (tel ? 78 + i * 108 : 210 + i * 180), py = tel ? 340 : 280;
    const essais = [0, 1, 2, 3].map((i) => IN(px(i), py, t0 + i * 0.12, cible(tel ? 40 : 58, sol - py), 'pop', { z: k.cherche - 0.2 }) + IN(px(i), tel ? 248 : 180, k.trois + 0.2 + i * 0.28, i === 2 ? ko(tel ? 24 : 28) : ok(tel ? 24 : 28), 'stamp', { z: k.cherche - 0.2 }) + trait('a' + i, '#4be3df', '#1c7f8c', 60)).join('');
    /* Une chaîne de trois maillons : il les faut tous. */
    const maillons = (x, y, casse) => [0, 1, 2].map((i) => G(x + (i - 1) * (tel ? 92 : 108), y, EL(0, 0, tel ? 56 : 66, 34, 'none', `stroke="${INK}" stroke-width="19"`) + EL(0, 0, tel ? 56 : 66, 34, 'none', `stroke="${casse && i === 2 ? RG : OR}" stroke-width="12"`) + T(0, 8, casse && i === 2 ? '✗' : '✓', { s: 30, f: '#fff', w: 900 }))).join('');
    return {
      html: IN(W / 2, tel ? 112 : 96, k.trois - 0.1, billet('3 réussites sur 4', OR, 32), 'pop', { z: k.cherche - 0.2 })
        + essais
        + IN(W / 2, tel ? 470 : 130, k.depend - 0.1, billet('Ça dépend', TQ, 27), 'stamp', { z: k.cherche - 0.2 })
        /* une réparation : on garde celle qui marche */
        + `<g data-fx="fade" data-a="${k.cherche - 0.1}" data-z="${k.client - 0.2}">`
        + IN(W / 2, tel ? 108 : 96, k.cherche, billet('Il cherche une réparation', OR, 27), 'pop', { z: k.moins - 0.2 })
        + [0, 1, 2].map((i) => IN(tel ? 90 + i * 150 : 260 + i * 220, tel ? 250 : 230, k.cherche + 0.3 + i * 0.25, papier(tel ? 128 : 170, 104) + T(0, -14, 'essai ' + (i + 1), { s: 21, f: DOUX }) + G(0, 24, i === 1 ? ok(20) : ko(20)), 'drop') ).join('')
        + IN(tel ? 240 : 480, tel ? 250 : 230, k.garde, `<g data-id="garde">${R(tel ? -70 : -92, -60, tel ? 140 : 184, 120, 'none', 'stroke="#7ff0b4" stroke-width="9" rx="14"')}</g>` + G(0, 86, billet('tu la gardes', VE, 21)), 'stamp')
        + IN(W / 2, tel ? 472 : 420, k.huit - 0.2, bois(tel ? 400 : 420, 150) + T(0, 22, '98 %', { s: 80, f: '#7ff0b4', w: 900 }) + T(0, 56, '3 essais suffisent presque toujours', { s: 20, f: '#eafff8', max: tel ? 370 : 390 }), 'pop')
        + IN(W / 2, tel ? 108 : 102, k.moins - 0.15, terme('pass@k', 'au moins une réussite', tel ? 360 : 400, VE), 'stamp') + '</g>'
        /* un client : à chaque fois */
        + `<g data-fx="fade" data-a="${k.client - 0.1}" data-z="${k.eleve - 0.2}">`
        + qui(tel ? 240 : 110, sol + (tel ? 20 : 10), tel ? 130 : 170, k.client, 'client', '')
        + IN(W / 2, tel ? 120 : 110, k.chaque - 0.3, billet(tel ? 'Avec un client :|à chaque fois' : 'Avec un client : à chaque fois', RG, 27), 'pop', { z: k.puissance - 0.5 })
        + IN(tel ? 240 : 540, tel ? 270 : 240, k.suite - 0.2, maillons(0, 0, false), 'pop', { z: k.suite + 0.9 }) + IN(tel ? 240 : 540, tel ? 270 : 240, k.suite + 0.9, maillons(0, 0, true), 'pop')
        + IN(tel ? 240 : 540, tel ? 400 : 372, k.suite + 0.5, bois(tel ? 380 : 420, 130) + T(0, 14, '42 %', { s: 72, f: '#ff9aa0', w: 900 }) + T(0, 46, '3 fois de suite', { s: 22, f: '#eafff8' }), 'pop')
        + IN(W / 2, tel ? 132 : 112, k.puissance - 0.4, terme('pass^k', 'réussir à chaque fois', tel ? 360 : 400, RG), 'stamp') + '</g>'
        /* le feu rouge */
        + `<g data-fx="fade" data-a="${k.eleve - 0.1}">`
        + IN(W / 2, tel ? 112 : 96, k.eleve, billet('Il s’arrête au feu 3 fois sur 4', OR, tel ? 24 : 29), 'pop')
        + R(-10, sol - 26, W + 20, 46, U('route'), ct(3)) + L(`M0 ${sol - 3}H${W}`, '#fff3dc', 4, 'stroke-dasharray="30 24"')
        + IN(tel ? 410 : 820, sol - 150, k.eleve - 0.1, L('M0 66V136', INK, 13) + L('M0 66V136', '#a58ac0', 7) + feu(0), 'drop')
        + `<g data-id="eleve">${auto('#4a8ad0')}</g>`
        + [0, 1, 2, 3].map((i) => IN(tel ? 90 + i * 100 : 250 + i * 150, tel ? 230 : 200, k.eleve + 0.5 + i * 0.4, i === 3 ? ko(30) : ok(30), 'stamp')).join('')
        + IN(tel ? 210 : 440, tel ? 340 : 292, k.permis - 0.2, billet('Tu lui donnes le permis ?', RG, tel ? 27 : 32), 'stamp')
        + '</g>',
      tick(t, $) {
        [0, 1, 2, 3].forEach((i) => vole($('a' + i), t, k.trois - 0.2 + i * 0.28, [px(i) - 130, sol - 40], i === 2 ? [px(i) + 20, sol - 4] : [px(i) + [4, -12, 0, 10][i], py + [-6, 8, 0, -10][i]], { h: 50, z: k.cherche - 0.2, fin: i === 2 ? 72 : undefined }));
        const g = $('garde'); if (g) g.setAttribute('transform', `scale(${(1 + 0.04 * Math.sin(t * 6)).toFixed(3)})`);
        const e = $('eleve'); if (e) { const q = ((t - k.eleve) / 1.9) % 1, i = Math.floor((t - k.eleve) / 1.9) % 4, fin = tel ? 240 : 520; const x = i === 3 ? lerp(-100, W + 120, q) : lerp(-100, fin, E.out(cl(q * 1.4))); mets(e, x, sol, t >= k.eleve - 0.1 ? 1 : 0, 1); }
      },
    };
  };

  /* 13. L'angle mort : tout est vert, et le prix est faux. */
  plans['L’angle mort'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const bx = tel ? 240 : 280, by = tel ? 250 : 262;
    const tableau = bois(tel ? 330 : 340, 250) + T(0, -84, 'L’examen', { s: 27, f: '#ffe9a8', w: 900 }) + [0, 1, 2, 3].map((i) => R(-130, -60 + i * 38, 210 - (i % 2) * 44, 12, '#d2ebe4', 'rx="5"') + G(126, -54 + i * 38, ok(15))).join('');
    const etiquette = F('M-88-36H58L92 0 58 36H-88Z', U('toile'), ct(3.5)) + C(60, 0, 8, INK) + T(-16, 8, 'ancien prix', { s: 24, f: RG, w: 900, max: 130 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.pourquoi - 0.2}">`
        + IN(W / 2, tel ? 110 : 96, k.mois - 0.1, billet('Un mois plus tard', OR, 27), 'pop', { z: k.vert - 0.1 })
        + IN(bx, by, t0, tableau, 'pop') + IN(W / 2, tel ? 110 : 96, k.vert, billet('Tout est au vert', VE, 29), 'stamp')
        + qui(tel ? 100 : 620, sol, tel ? 140 : 180, k.plaignent - 0.2, 'client', 'Les clients', { fx: 'droite' })
        + qui(tel ? 390 : 830, sol, tel ? 150 : 180, k.plaignent + 0.2, 'robot', 'Claude', { fx: 'droite' })
        + IN(tel ? 370 : 800, tel ? 430 : 196, k.prix - 0.2, `<g data-id="etiq">${etiquette}</g>`, 'drop') + '</g>'
        /* pourquoi */
        + `<g data-fx="fade" data-a="${k.pourquoi - 0.1}" data-z="${k.manquait - 0.3}">`
        + IN(W / 2, tel ? 110 : 96, k.pourquoi, billet('Pourquoi n’a-t-il rien vu ?', OR, 28), 'pop', { z: k.mille - 0.2 })
        + IN(tel ? 128 : 250, tel ? 262 : 256, k.pourquoi + 0.4, papier(tel ? 200 : 300, 170) + T(0, -40, tel ? 'L’assistant' : 'L’assistant dit', { s: 23, f: DOUX }) + T(0, 24, 'ancien|prix', { s: 34, f: RG, w: 900 }), 'gauche')
        + IN(tel ? 352 : 710, tel ? 262 : 256, k.reponses - 0.1, papier(tel ? 200 : 300, 170, { f: '#d8f0d0' }) + T(0, -40, tel ? 'Le corrigé' : 'La bonne réponse', { s: 23, f: DOUX }) + T(0, 24, 'ancien|prix', { s: 34, f: RG, w: 900 }), 'droite')
        + IN(W / 2, tel ? 262 : 256, k.reponses + 0.6, C(0, 0, 34, VE, ct(4)) + T(0, 17, '=', { s: 50, f: '#fff', w: 900 }), 'stamp')
        + IN(W / 2, tel ? 110 : 96, k.mille - 0.1, billet('Mille questions de plus ?', TQ, 28), 'pop')
        + many(36, (i) => { const x = cx + ((i % 12) - 5.5) * (tel ? 36 : 56), y = (tel ? 560 : 452) - Math.floor(i / 12) * 44; return IN(x, y, k.mille + i * 0.05, papier(32, 38, { rx: 4 }) + T(0, 8, '?', { s: 22, f: '#8a7a9a' }), 'drop'); })
        + IN(W / 2, tel ? 420 : 390, k.rien - 0.1, billet('rien n’aurait changé', RG, 29), 'stamp') + '</g>'
        /* la question qui manquait */
        + `<g data-fx="fade" data-a="${k.manquait - 0.2}">`
        + IN(W / 2, tel ? 110 : 96, k.manquait, billet(tel ? 'La question que|personne ne posait' : 'La question que personne ne posait', OR, 26), 'pop', { z: k.ajoute - 0.2 })
        + IN(W / 2, tel ? 260 : 230, k.jour - 0.2, terme('Est-ce à jour ?', 'une mesure de plus', tel ? 420 : 470, RG), 'drop')
        + IN(W / 2, tel ? 110 : 96, k.ajoute - 0.1, billet('On ajoute cette mesure', VE, 27), 'pop', { z: k.teste - 0.1 })
        + IN(W / 2, tel ? 110 : 96, k.teste, billet('On la teste sur la panne d’hier', OR, tel ? 24 : 28), 'pop')
        + IN(tel ? 130 : 270, tel ? 450 : 390, k.teste + 0.2, papier(tel ? 210 : 260, 120) + T(0, -18, 'La panne d’hier', { s: 22, f: DOUX }) + T(0, 26, 'ancien prix', { s: 30, f: RG, w: 900 }), 'gauche')
        + IN(tel ? 360 : 690, tel ? 450 : 390, k.teste + 0.7, `<g data-id="sirene">${C(0, -10, 80, U('h-rg'))}${F('M-40 20V-6C-40-60 40-60 40-6V20Z', U('rouge'), ct(3.5))}${R(-52, 20, 104, 20, U('acier'), `rx="5" ${ct(3)}`)}</g>`, 'pop')
        + DRAW(tel ? 'M244 450H296' : 'M414 390H610', OR, 8, k.teste + 0.9, 0.5)
        + IN(W / 2, tel ? 600 : 496, k.sonne - 0.3, billet('Si elle ne sonne pas, elle ne sert à rien', RG, tel ? 19 : 22), 'stamp') + '</g>',
      tick(t, $) { const e = $('etiq'); if (e) e.setAttribute('transform', `rotate(${n(Math.sin(t * 3) * 5)})`); const s = $('sirene'); if (s) s.setAttribute('transform', `rotate(${n(t > k.teste + 1.2 ? Math.sin(t * 24) * 6 : 0)})`); },
    };
  };

  /* 14. Le gate : trois barrières dans l'ordre, puis le hasard. */
  plans['La barrière'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const etape = (i, a, titre, sous, col) => IN(tel ? 240 : 180 + i * 300, tel ? 262 + i * 128 : 230, a, bois(tel ? 420 : 262, tel ? 112 : 150, { f: col }) + T(0, tel ? -18 : -34, `${i + 1}. ${titre}`, { s: 27, f: '#fff', w: 900, max: tel ? 390 : 240 }) + T(0, tel ? 26 : 16, tel ? sous.replace('|', ' ') : sous, { s: 21, f: '#fff3dc', max: tel ? 390 : 240 }), tel ? 'gauche' : 'drop', { z: k.point - 0.2 });
    const h = des(3);
    const points = many(300, (i) => G((i % 25) * (tel ? 16 : 22) - (tel ? 192 : 264), Math.floor(i / 25) * 13 - 72, C(0, 0, 4.6, '#52c98c'), `data-id="p${i}" opacity="0"`));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.interdit - 0.3}">`
        + IN(W / 2, tel ? 130 : 110, k.bloque - 0.3, billet(tel ? 'Un examen qui ne bloque|personne ne sert à rien' : 'Un examen qui ne bloque personne ne sert à rien', OR, 24), 'pop', { z: k.gate - 0.3 })
        + IN(tel ? 400 : 700, sol - 66, k.barriere - 0.3, barriere('lisse', tel ? 330 : 440), 'drop')
        + qui(tel ? 100 : 160, sol, tel ? 130 : 170, t0, 'robot', 'Claude')
        + IN(W / 2, tel ? 260 : 220, k.gate - 0.15, terme('gate', 'on passe, ou on ne passe pas', tel ? 400 : 460), 'stamp') + '</g>'
        + IN(W / 2, tel ? 110 : 96, k.interdit - 0.2, billet('Dans cet ordre', OR, 27), 'pop', { z: k.point - 0.2 })
        + etape(0, k.interdit - 0.1, 'L’interdit', 'aucun, même une fois', U('rouge'))
        + etape(1, k.qualite - 0.1, 'La qualité', 'groupe par groupe', U('vert'))
        + etape(2, k.temps - 0.2, 'Temps et prix', 'seulement après', U('violet'))
        + IN(W / 2, tel ? 650 : 400, k.suppression - 0.1, papier(tel ? 440 : 600, 96) + T(0, -8, tel ? '1 suppression sans accord|sur 500 essais' : '1 suppression sans accord sur 500 essais', { s: tel ? 22 : 27, f: INK, max: tel ? 400 : 560 }) + (tel ? '' : T(0, 30, 'une seule', { s: 20, f: DOUX })), 'rise', { z: k.qualite - 0.3 })
        + IN(tel ? 400 : 840, tel ? 590 : 404, k.passe - 0.15, ko(38), 'stamp', { z: k.qualite - 0.3 })
        /* le hasard */
        + `<g data-fx="fade" data-a="${k.point - 0.1}" data-z="${k.zero - 0.2}">`
        + IN(W / 2, tel ? 120 : 100, k.point, billet('Un point de moins : le hasard ?', OR, tel ? 23 : 29), 'pop')
        + IN(W / 2, tel ? 330 : 280, k.point + 0.2, bois(tel ? 440 : 620, 240) + `<g data-fx="fade" data-a="${k.marge - 0.2}">${R(tel ? -110 : -150, -82, tel ? 220 : 300, 150, '#ffd257', 'opacity=".28" rx="10"')}${T(0, -92 + 30, 'marge', { s: 25, f: '#ffe9a8', w: 900 })}</g>` + L(`M${tel ? -190 : -270} 40H${tel ? 190 : 270}`, '#d2ebe4', 4) + many(15, (i) => C((tel ? -180 : -250) + i * (tel ? 26 : 36), 40, 3, '#d2ebe4')) + `<g data-id="mesure">${C(0, 40, 17, '#4be3df', ct(3))}</g>`, 'pop')
        + IN(W / 2, tel ? 520 : 456, k.marge, billet('Fixe la marge avant de voir les résultats', VE, tel ? 19 : 24), 'rise') + '</g>'
        /* zéro sur 300 */
        + `<g data-fx="fade" data-a="${k.zero - 0.1}">`
        + IN(W / 2, tel ? 120 : 100, k.zero, billet('0 accident sur 300 essais', VE, 29), 'pop')
        + IN(W / 2, tel ? 290 : 250, k.zero, bois(tel ? 440 : 600, 200), 'pop') + G(W / 2, tel ? 290 : 250, points)
        + IN(W / 2, tel ? 456 : 398, k.risque - 0.1, billet('≠ zéro risque', RG, 34), 'stamp', { z: k.un - 0.2 })
        + IN(W / 2, tel ? 456 : 398, k.un - 0.1, billet(tel ? 'Le vrai chiffre peut|encore être de 1 %' : 'Le vrai chiffre peut encore être de 1 %', RG, 28), 'stamp')
        + IN(W / 2, tel ? 590 : 484, k.un + 0.3, billet('0 sur 300 → jusqu’à 1 % possible', VI, tel ? 20 : 23), 'rise') + '</g>',
      tick(t, $) {
        const l = $('lisse'); if (l) l.setAttribute('transform', `rotate(${n(62 * (1 - pr(t, k.barriere + 0.2, 0.9, E.bounce)))})`);
        const m = $('mesure'); if (m) { const p = pr(t, k.point + 0.5, 1, E.io); m.setAttribute('transform', `translate(${n(lerp(70, -52, p) + Math.sin(t * 4.3) * 16 + Math.sin(t * 9.1) * 7)} 0)`); }
        for (let i = 0; i < 300; i++) { const p = $('p' + i); if (p) p.style.opacity = t >= k.zero + i * 0.006 ? 1 : 0; }
      },
    };
  };

  /* 15. La route : parking, nuit, mise en ligne, vrai trafic. */
  plans['Du parking à la route'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel);
    const pts = tel ? [[140, 590], [300, 486], [150, 374], [310, 262]] : [[120, 440], [350, 374], [590, 332], [826, 262]];
    const chemin = tel ? `M-20 620C60 620 80 590 140 590S300 550 300 486S150 440 150 374S250 300 310 262S420 220 520 200` : `M-20 450C40 450 60 440 120 440S260 390 350 374S500 350 590 332S740 290 826 262S920 220 990 200`;
    const route = L(chemin, INK, tel ? 62 : 66) + L(chemin, '#5d5676', tel ? 52 : 56) + L(chemin, '#fff3dc', 4, 'stroke-dasharray="22 20"');
    const et = [['parking', 'Chaque changement', 'quelques minutes', TQ], ['nuit', 'Chaque nuit', 'l’examen complet', VI], ['avant', 'Avant la sortie', 'essais et attaques', '#c98a16'], ['trafic', 'Vrai trafic', 'un petit bout', RG]];
    const pan = (i) => (tel ? [i % 2 ? 132 : 344, pts[i][1] - 20] : [pts[i][0] + (i === 0 ? 30 : 0), pts[i][1] - (i === 0 ? 150 : 110)]);
    return {
      html: IN(W / 2, tel ? 112 : 94, k.autoroute - 0.2, billet('On ne commence pas sur l’autoroute', OR, tel ? 21 : 27), 'pop', { z: k.adapte - 0.2 })
        + route
        + IN(tel ? 60 : 80, tel ? 540 : 392, t0, R(-30, -34, 60, 60, '#2f6fd0', `rx="10" ${ct(3)}`) + T(0, 14, 'P', { s: 44, f: '#fff', w: 900 }), 'pop')
        + et.map(([c, a, b, col], i) => IN(...pan(i), k[c] - 0.2, `<g data-id="e${i}">${papier(tel ? 210 : 198, 84)}${R(tel ? -103 : -97, -40, tel ? 206 : 194, 10, col, 'rx="4"')}${T(0, -2, a, { s: tel ? 20 : 21, f: INK, w: 900, max: tel ? 196 : 182 })}${T(0, 28, b, { s: 19, f: DOUX, max: 182 })}</g>`, 'drop')).join('')
        + `<g data-id="auto">${auto()}</g>`
        + IN(tel ? 90 : 670, tel ? 350 : 476, k.attaques - 0.1, `<g data-id="att">${G(0, 0, fleche(-20, 66, '#ff5a64', '#9a1f38'))}</g>`, 'droite', { z: k.adapte - 0.2 })
        + IN(W / 2, tel ? 112 : 94, k.adapte - 0.1, billet('Adapte l’examen au changement', OR, tel ? 23 : 28), 'pop')
        + IN(tel ? 240 : 290, tel ? 180 : 162, k.phrase - 0.1, billet('Une phrase modifiée : l’étape touchée', TQ, tel ? 19 : 22), 'stamp', { z: k.modele - 0.2 })
        + IN(tel ? 240 : 370, tel ? 180 : 162, k.modele - 0.1, billet('Nouveau modèle : tout le trajet', RG, tel ? 21 : 24), 'stamp')
        + IN(tel ? 240 : 760, tel ? 662 : 460, k.bouger - 0.2, billet('Tout a pu bouger', RG, 27), 'rise')
        + IN(...pts[1], k.etape - 0.1, `<g data-id="halo">${C(0, 0, 50, 'none', 'stroke="#4be3df" stroke-width="8"')}</g>`, 'pop', { z: k.modele - 0.2 }),
      tick(t, $) {
        const marques = [k.parking, k.nuit, k.avant, k.trafic];
        let x = pts[0][0], y = pts[0][1]; for (let i = 1; i < 4; i++) { const p = pr(t, marques[i] - 0.3, 1.2, E.io); x = lerp(x, pts[i][0], p); y = lerp(y, pts[i][1], p); }
        const q = pr(t, k.phrase - 0.3, 0.8, E.io); x = lerp(x, pts[1][0], q); y = lerp(y, pts[1][1], q);
        if (t >= k.trajet - 0.4) { const u = cl((t - k.trajet + 0.4) / 2.6) * 3, i = Math.min(2, Math.floor(u)), f = u - i; x = lerp(pts[i][0], pts[i + 1][0], f); y = lerp(pts[i][1], pts[i + 1][1], f); } else if (t >= k.modele - 0.2) { const r = pr(t, k.modele - 0.2, 0.7, E.io); x = lerp(x, pts[0][0], r); y = lerp(y, pts[0][1], r); }
        mets($('auto'), x, y + 12 + Math.sin(t * 15) * 1, 1, tel ? 0.55 : 0.62);
        for (let i = 0; i < 4; i++) { const e = $('e' + i); if (e) { const on = t >= k.trajet - 0.4 + i * 0.8 ? 1.06 : 1; e.setAttribute('transform', `scale(${on})`); } }
        const a = $('att'); if (a) a.setAttribute('transform', `translate(${n(Math.sin(t * 8) * 8)} 0)`);
        const h = $('halo'); if (h) h.setAttribute('transform', `scale(${(1 + 0.12 * Math.sin(t * 7)).toFixed(3)})`);
      },
    };
  };

  /* 16. Quand l'examen ment : la cible mal tenue, les réponses dans un tiroir, le paquet scellé. */
  plans['Quand l’examen ment'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const ax = tel ? 130 : 270, bx = tel ? 350 : 690;
    const copie = (i) => papier(110, 140) + T(0, -40, 'copie', { s: 20, f: DOUX }) + [0, 1, 2, 3].map((j) => R(-36, -20 + j * 20, 72 - ((i + j) % 2) * 20, 7, '#c9b59a', 'rx="3"')).join('');
    const cadenas = L('M-16-4V-22a16 16 0 0 1 32 0V-4', INK, 13) + L('M-16-4V-22a16 16 0 0 1 32 0V-4', '#d7dbf4', 7) + R(-26, -8, 52, 42, U('paille'), `rx="7" ${ct(3)}`) + C(0, 10, 6, INK);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.vu - 0.3}">`
        + IN(W / 2, tel ? 112 : 96, k.surprenant - 0.1, billet('Un résultat surprenant ?', OR, 29), 'pop', { z: k.soupconne - 0.1 })
        + IN(W / 2, tel ? 112 : 96, k.soupconne, billet('Soupçonne d’abord l’examen', RG, tel ? 24 : 30), 'stamp', { z: k.anthropic - 0.2 })
        + IN(W / 2, tel ? 112 : 96, k.anthropic - 0.1, billet('Chez Anthropic, un même modèle', TQ, tel ? 22 : 27), 'pop')
        + IN(ax, tel ? 300 : 280, t0, `<g data-id="c0">${cible(tel ? 70 : 88, sol - (tel ? 300 : 280))}</g>`, 'pop')
        + IN(ax, tel ? 180 : 160, k.modele - 0.1, bois(190, 84, { f: U('rouge') }) + T(0, 18, '42 %', { s: 50, f: '#fff', w: 900 }), 'drop')
        + IN(bx, tel ? 300 : 280, k.modele + 0.6, cible(tel ? 70 : 88, sol - (tel ? 300 : 280)), 'pop')
        + IN(bx, tel ? 180 : 160, k.modele + 1, bois(190, 84, { f: U('vert') }) + T(0, 18, '95 %', { s: 50, f: '#fff', w: 900 }), 'drop')
        + [0, 1, 2, 3, 4].map((i) => trait('a' + i, '#4be3df', '#1c7f8c', 54) + trait('b' + i, '#4be3df', '#1c7f8c', 54)).join('')
        + IN(W / 2, tel ? 470 : 420, k.corrige - 0.4, billet('Surtout : l’examen corrigé', VE, 28), 'stamp') + '</g>'
        /* contamination */
        + `<g data-fx="fade" data-a="${k.vu - 0.2}" data-z="${k.triche - 0.3}">`
        + IN(W / 2, tel ? 112 : 96, k.vu, billet('L’élève a vu les réponses', OR, 29), 'pop', { z: k.contamination - 0.2 })
        + qui(tel ? 110 : 270, sol, tel ? 170 : 210, k.vu - 0.2, 'robot', 'Claude')
        + IN(tel ? 340 : 650, sol, k.fichier - 0.6, R(-90, -120, 180, 120, U('bois'), `rx="10" ${ct(3.5)}`) + T(0, -40, 'un fichier', { s: 22, f: '#fff3dc' }), 'rise')
        + IN(tel ? 340 : 650, sol - 170, k.fichier - 0.2, `<g data-id="rep">${papier(170, 120, { f: '#fff3a8' })}${T(0, -22, 'Réponses', { s: 27, f: INK, w: 900 })}${[0, 1, 2].map((i) => T(-40, 10 + i * 22, i + 1 + ' ✓', { s: 20, f: VE })).join('')}</g>`, 'leve')
        + IN(W / 2, tel ? 140 : 128, k.contamination - 0.15, terme('contamination', 'il a vu les réponses', tel ? 390 : 440, RG), 'stamp') + '</g>'
        /* surajustement */
        + `<g data-fx="fade" data-a="${k.triche - 0.2}" data-z="${k.lis - 0.3}">`
        + IN(W / 2, tel ? 112 : 96, k.triche, billet('Toi aussi, tu peux tricher', OR, 28), 'pop')
        + IN(tel ? 128 : 260, tel ? 270 : 270, k.prompt - 0.2, papier(tel ? 210 : 290, 190) + T(0, -56, 'Le prompt', { s: 27, f: INK, w: 900 }) + [0, 1].map((i) => R(-80, -24 + i * 22, 160 - i * 50, 8, '#c9b59a', 'rx="4"')).join('') + T(0, 50, tel ? 'réglé sur|l’examen' : 'réglé sur les questions|de l’examen', { s: 20, f: RG }), 'gauche')
        + IN(tel ? 360 : 700, tel ? 270 : 270, k.garde - 0.2, bois(tel ? 190 : 260, 190) + [2, 1, 0].map((i) => G(i * 8 - 8, -i * 8 - 10, papier(110, 120, { rx: 6 }))).join('') + G(-8, -16, `<g data-fx="drop" data-a="${k.garde + 0.5}">${cadenas}</g>`), 'droite')
        + IN(tel ? 360 : 700, tel ? 420 : 420, k.jamais - 0.4, billet(tel ? 'jamais|regardées' : 'un paquet jamais regardé', VE, 23), 'stamp')
        + qui(tel ? 130 : 480, sol, tel ? 140 : 160, k.triche, 'employe', '') + '</g>'
        /* lire des copies */
        + `<g data-fx="fade" data-a="${k.lis - 0.2}">`
        + IN(W / 2, tel ? 120 : 100, k.lis - 0.1, billet('Et lis quelques copies', OR, 31), 'pop')
        + [0, 1, 2].map((i) => IN(tel ? 100 + i * 140 : 290 + i * 190, (tel ? 330 : 290) + (i % 2) * 14, k.lis + i * 0.2, K(0, 0, tel ? 1.15 : 1.4, copie(i)), 'drop')).join('')
        + `<g data-id="loupe" opacity="0">${C(0, 0, 54, '#bdf0ff', `fill-opacity=".22" stroke="${INK}" stroke-width="13"`)}${C(0, 0, 54, 'none', 'stroke="#e9e4ff" stroke-width="7"')}${L('M40 40L86 86', INK, 20)}${L('M40 40L86 86', '#c97a1c', 12)}</g>`
        + IN(W / 2, tel ? 500 : 462, k.voit - 0.4, billet('c’est là qu’on voit tout', VE, 27), 'stamp') + '</g>',
      tick(t, $) {
        const y = tel ? 300 : 280, hits = [[-6, -8], [10, 4], [-2, 12], [14, -14], [-16, 2]];
        hits.forEach(([dx, dy], i) => { const perd = i >= 2; vole($('a' + i), t, k.modele - 0.4 + i * 0.1, [ax - 150, y + 60], perd ? [ax - 60 + i * 34, sol - 2] : [ax + dx, y + dy], { h: 50, z: k.vu - 0.3, fin: perd ? 70 : undefined }); vole($('b' + i), t, k.modele + 0.8 + i * 0.1, [bx - 150, y + 60], [bx + dx * 1.6, y + dy * 1.6], { h: 50, z: k.vu - 0.3 }); });
        const r = $('rep'); if (r) r.setAttribute('transform', `translate(0 ${n(Math.sin(t * 2.5) * 5)}) rotate(${n(Math.sin(t * 1.7) * 3)})`);
        const u = cl((t - k.lis - 0.6) / Math.max(1, k.voit - k.lis)); mets($('loupe'), lerp(tel ? 80 : 270, tel ? 390 : 680, u), (tel ? 330 : 300) + Math.sin(t * 3) * 16, t > k.lis + 0.5 ? 1 : 0);
      },
    };
  };

  /* 17. Un examen vivant : la panne devient un cas ; ce qui se partage et ce qui reste. */
  plans['Un examen vivant'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const tx = tel ? 240 : 560, ty = tel ? 270 : 270;
    const tableau = bois(tel ? 340 : 360, 270) + T(0, -96, 'L’examen', { s: 27, f: '#ffe9a8', w: 900 }) + [0, 1, 2].map((i) => R(-140, -72 + i * 40, 220 - (i % 2) * 50, 12, '#d2ebe4', 'rx="5"') + G(134, -66 + i * 40, ok(15))).join('');
    const maison = (w, col, titre) => F(`M${-w / 2 - 14} -96L0 -156 ${w / 2 + 14} -96Z`, col, ct(3.5)) + R(-w / 2, -96, w, 194, U('toile'), `rx="5" ${ct(3.5)}`) + T(0, -68, titre, { s: 24, f: INK, w: 900, max: w - 16 });
    const item = (y, txt, a, col) => `<g data-fx="pop" data-a="${a}">${R(-84, y - 22, 168, 38, col, `rx="9" ${ct(2.5)}`)}${T(0, y + 5, txt, { s: 22, f: '#fff' })}</g>`;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.equipes - 0.3}">`
        + IN(W / 2, tel ? 106 : 90, k.entretient - 0.3, billet('Un examen, ça s’entretient', OR, 29), 'pop')
        + IN(tx, ty, t0, tableau, 'pop')
        + `<g data-id="panne" opacity="0">${papier(250, 38)}${T(0, 8, 'la panne : un cas de plus', { s: 20, f: RG, w: 900, max: 230 })}</g>`
        + trait('perdue', '#ff5a64', '#9a1f38', 80)
        + qui(tel ? 112 : 190, sol, tel ? 160 : 200, k.personne - 0.2, 'virginie', 'Avec un nom', { fx: 'gauche' })
        + IN(tel ? 340 : 830, tel ? 520 : 270, k.mois - 0.2, papier(150, 150) + R(-75, -75, 150, 36, RG, `rx="9" ${ct(3)}`) + T(0, -50, 'relu', { s: 23, f: '#fff' }) + T(0, 20, '3', { s: 58, f: INK, w: 900 }) + T(0, 56, 'mois', { s: 25, f: DOUX }), 'drop') + '</g>'
        + `<g data-fx="fade" data-a="${k.equipes - 0.2}">`
        + IN(W / 2, tel ? 106 : 92, k.equipes - 0.1, billet('Plusieurs équipes', OR, 29), 'pop')
        + IN(tel ? 240 : 280, tel ? 300 : 340, k.equipes, maison(tel ? 250 : 290, U('vert'), 'Commun à tous') + item(-22, 'examens', k.references - 0.1, U('vert')) + item(24, 'traces', k.traces - 0.1, U('vert')) + item(70, 'budgets', k.budgets - 0.1, U('vert')), 'rise')
        + IN(tel ? 240 : 690, tel ? 560 : 340, k.equipes + 0.4, maison(tel ? 250 : 290, U('violet'), 'À chaque équipe') + item(-8, 'consignes', k.consignes - 0.1, U('violet')) + item(44, 'étapes', k.etapes - 0.1, U('violet')), 'rise')
        + '</g>',
      tick(t, $) {
        vole($('perdue'), t, k.panne - 0.3, [-40, tel ? 420 : 300], [tx - 110, ty + 58], { h: 70, z: k.equipes - 0.3 });
        const p = $('panne'), q = pr(t, k.panne + 0.4, 0.6, E.back); mets(p, tx, ty + 58, t > k.panne + 0.4 && t < k.equipes - 0.3 ? 1 : 0, q);
      },
    };
  };

  /* 18. À toi. */
  plans['À toi'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const opts = [['un', '1', 'Bloquer, corriger pour eux'], ['deux', '2', 'Mettre en ligne'], ['trois', '3', '200 questions en français']];
    const oy = (i) => (tel ? 428 + i * 82 : 312 + i * 66);
    return {
      html: IN(W / 2, tel ? 104 : 92, k.toi - 0.2, billet('À toi !', OR, 36), 'stamp')
        + IN(tel ? 128 : 300, tel ? 232 : 198, k.nouvelle - 0.1, bois(tel ? 216 : 300, 130) + T(0, -24, 'Moyenne', { s: 23, f: '#eafff8' }) + T(0, 32, '94 → 96 %', { s: tel ? 33 : 44, f: '#7ff0b4', w: 900, max: tel ? 190 : 270 }), 'gauche')
        + IN(tel ? 352 : 660, tel ? 232 : 198, k.portugais - 0.1, bois(tel ? 216 : 300, 130, { f: U('rouge') }) + T(0, -24, 'Clients portugais', { s: 23, f: '#fff', max: tel ? 192 : 270 }) + `<g data-fx="fade" data-a="${k.soixante - 0.4}">${T(0, 32, '90 → 70 %', { s: tel ? 33 : 44, f: '#fff', w: 900, max: tel ? 190 : 270 })}</g>`, 'droite')
        + opts.map(([c, num, txt], i) => IN(tel ? 240 : 560, oy(i), k[c] - 0.1, `<g data-id="o${i}">${papier(tel ? 440 : 500, 58)}${C(tel ? -188 : -216, 0, 20, [TQ, '#c98a16', VI][i], ct(2.5))}${T(tel ? -188 : -216, 9, num, { s: 25, f: '#fff', w: 900 })}${T(tel ? -156 : -182, 9, txt, { s: 24, f: INK, a: 'start', max: tel ? 320 : 380 })}</g>`, 'gauche')).join('')
        + IN(tel ? 446 : 794, oy(0), k.rep - 0.1, ok(27), 'stamp') + IN(tel ? 446 : 794, oy(1), k.effondrer - 0.3, ko(27), 'stamp') + IN(tel ? 446 : 794, oy(2), k.francais, ko(27), 'stamp')
        + qui(tel ? 240 : 140, tel ? 380 : sol + 40, tel ? 76 : 180, t0, 'juge', '', tel ? { z: k.un - 0.2 } : {})
        + IN(W / 2, tel ? 340 : 496, k.tentante - 0.1, billet('La 2 tente : la note globale monte', '#c98a16', tel ? 20 : 22), 'pop', { z: k.effondrer - 0.3 })
        + IN(W / 2, tel ? 340 : 496, k.effondrer - 0.2, billet('Un groupe entier s’effondre', RG, 25), 'stamp', { z: k.francais - 0.2 })
        + IN(W / 2, tel ? 340 : 496, k.francais - 0.1, billet(tel ? 'En français : la moyenne monte' : 'Des questions en français : la moyenne monte encore', VI, tel ? 20 : 22), 'pop'),
      tick(t, $) {
        const q = pr(t, k.rep - 0.2, 0.5, E.back);
        [0, 1, 2].forEach((i) => { const o = $('o' + i); if (!o) return; if (i === 0) o.setAttribute('transform', `scale(${(1 + 0.05 * q).toFixed(3)})`); else o.style.opacity = (1 - 0.4 * cl(q)).toFixed(3); });
      },
    };
  };

  /* 19. À retenir : la barrière reste baissée, puis la règle. */
  plans['À retenir'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const regles = [['avance', 'Choisis les situations d’avance', TQ], ['vrai', 'Note ce qui s’est vraiment passé', VE], ['moyenne', 'Aucune moyenne ne cache un cas grave', RG]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.regle - 0.3}">`
        + IN(W / 2, tel ? 112 : 94, k.vendredi - 0.1, billet('Vendredi suivant', OR, 30), 'pop', { z: k.lundi - 0.2 })
        + IN(tel ? 420 : 760, sol - 66, t0, barriere('lisse', tel ? 220 : 300), 'rise', { z: k.lundi - 0.2 })
        + qui(tel ? 110 : 190, sol, tel ? 160 : 200, t0, 'albert', 'Albert', { z: k.lundi - 0.2 })
        + IN(tel ? 160 : 260, sol - (tel ? 200 : 240), k.pause - 0.2, bulle('L’examen tourne|pendant ma pause café', 'g', tel ? 20 : 22, TQ), 'pop', { z: k.rouge - 0.2 })
        + IN(tel ? 300 : 500, tel ? 240 : 230, k.rouge - 0.15, bois(tel ? 280 : 300, 130, { f: U('rouge') }) + T(0, -6, 'L’examen', { s: 25, f: '#fff' }) + T(0, 40, 'ROUGE', { s: 46, f: '#fff', w: 900 }), 'stamp', { z: k.corrige - 0.1 })
        + IN(tel ? 300 : 500, tel ? 240 : 230, k.corrige, bois(tel ? 280 : 300, 130, { f: U('vert') }) + T(0, -6, 'Albert corrige', { s: 25, f: '#fff' }) + G(0, 32, ok(24)), 'pop', { z: k.lundi - 0.2 })
        + qui(tel ? 240 : 480, sol, tel ? 200 : 230, k.lundi - 0.1, 'virginie', 'Virginie')
        + IN(W / 2, tel ? 200 : 150, k.lundi, billet('Lundi : aucun mail', VE, 34), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.regle - 0.2}">`
        + IN(W / 2, tel ? 120 : 102, k.regle - 0.1, billet('Retiens la règle', OR, 34), 'stamp')
        + regles.map(([c, txt, col], i) => IN(W / 2, tel ? 230 + i * 112 : 198 + i * 88, k[c] - 0.2, bois(tel ? 450 : 640, tel ? 92 : 74, { f: [U('ard'), U('vert'), U('rouge')][i] }) + T(0, tel ? 9 : 10, txt, { s: tel ? 23 : 29, f: '#fff', w: 900, max: tel ? 414 : 590 }), i % 2 ? 'droite' : 'gauche')).join('')
        + IN(W / 2, tel ? 592 : 450, k.grave - 0.2, cible(tel ? 38 : 30, tel ? 50 : 40), 'pop') + trait('fin', OR, '#c98a16', 60) + '</g>',
      tick(t, $) { vole($('fin'), t, k.grave + 0.2, [-40, tel ? 640 : 490], [W / 2, tel ? 592 : 450], { h: 20 }); },
    };
  };

  /* 20. Pour aller plus loin : trois poteaux indicateurs. */
  plans['Pour aller plus loin'] = ({ k, t0, W, H, tel }) => {
    const sol = SOL(tel);
    const liens = [['juge', 'juge-llm', 'L’examinateur', 'quand c’est un modèle', VI], ['point', 'experiences', 'Le point de moins', 'est-ce le hasard ?', TQ], ['carte', 'ancrage', 'La carte', 'chercher dans des documents', VE]];
    return {
      html: IN(W / 2, tel ? 116 : 104, t0 + 0.1, billet('Pour aller plus loin', OR, 34), 'pop')
        + liens.map(([c, vers, a, b, col], i) => IN(tel ? 240 : 180 + i * 300, tel ? 250 + i * 134 : 250, k[c] - 0.2, `<a href="#/m/${vers}">${tel ? '' : L(`M0 50V${sol - 250}`, INK, 15) + L(`M0 50V${sol - 250}`, '#c98a52', 9)}${bois(tel ? 400 : 276, tel ? 112 : 140, { f: [U('violet'), U('ard'), U('vert')][i] })}${T(0, tel ? -8 : -14, a, { s: 28, f: '#fff', w: 900, max: tel ? 370 : 250 })}${T(0, tel ? 30 : 32, b, { s: 20, f: '#fff3dc', max: tel ? 370 : 250 })}</a>`, 'drop')).join('')
        + IN(W / 2, tel ? 662 : 508, k.fini + 0.4, billet('Le cours est terminé', VE, 22), 'rise'),
    };
  };

  /* D'un plan à l'autre : on avance le long du pas de tir, une flèche file devant. */
  function passage({ p, W, H, tel, avant, cur, $ }) {
    const v = $?.('volee');
    if (!avant) { if (v) v.style.opacity = 0; return; }
    const q = E.io(p);
    avant.setAttribute('transform', `translate(${n(-q * W * 1.05)} 0)`); cur.setAttribute('transform', `translate(${n((1 - q) * W * 1.05)} 0)`);
    mets(v, lerp(-60, W + 380, E.io(p)), H * (tel ? 0.86 : 0.9), p < 1 ? Math.min(1, Math.sin(p * Math.PI) * 2) : 0);
  }

  FM.films.evals = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
