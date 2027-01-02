/* « Exécution durable d'un agent », film « la nuit de tempête » : la mer, le phare, les balises enchaînées et l'écriteau de laiton de la page.
   L'idée qui revient : chaque étape faite est une balise qu'on allume ; ce qui est noté au phare survit à la foudre ; on reprend à la dernière balise allumée. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, neon, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#ed-${id})`;
  const VE = '#8dffc6', JA = '#ffd45e', OR = '#ff9f2e', RG = '#ff6b70', CY = '#9fdcea', VI = '#c3b2ff', CR = '#fff6dd', BR = '#5a3208', NU = '#0c1a2a';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="ed-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('ciel', ['#06101a', '#0f2a3a', '#235468', '#2c6a78']) + lg('mer', ['#1f5668', '#0f2f41', '#06141f']) + lg('laiton', ['#ffe6a6', '#d89b34', '#7a4e12'], 1, 1) + lg('bouee', ['#ffcf72', '#e87a2a', '#8a3614'], 1, 0)
    + lg('metal', ['#1d2c3c', '#6f879b', '#26384a'], 1, 0) + lg('tour', ['#a8bccb', '#f6f8f6', '#cfdbe2', '#42586e'], 1, 0) + lg('dome', ['#1f4a48', '#6fb8a4', '#123432'], 1, 0) + lg('pan', ['#14303f', '#0a1a27']) + lg('feu', ['#ffeaa8', '#ffeaa8'], 1, 0)
    + `<linearGradient id="ed-haut" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#050d16" stop-opacity=".92"/><stop offset="1" stop-color="#050d16" stop-opacity="0"/></linearGradient>`
    + `<linearGradient id="ed-faisceau" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffeaa8" stop-opacity=".5"/><stop offset="1" stop-color="#ffeaa8" stop-opacity="0"/></linearGradient>`
    + `<radialGradient id="ed-lueur-v"><stop offset="0" stop-color="${VE}" stop-opacity=".65"/><stop offset="1" stop-color="${VE}" stop-opacity="0"/></radialGradient><radialGradient id="ed-lueur-j"><stop offset="0" stop-color="${JA}" stop-opacity=".6"/><stop offset="1" stop-color="${JA}" stop-opacity="0"/></radialGradient><radialGradient id="ed-lueur-r"><stop offset="0" stop-color="${RG}" stop-opacity=".7"/><stop offset="1" stop-color="${RG}" stop-opacity="0"/></radialGradient>`;

  /* ---------- Les objets de la nuit ---------- */
  const vague = (y, W, H, a, c, dec = 0) => F(`M${-120 + dec} ${y}q30 ${-a} 60 0${'t60 0'.repeat(Math.ceil(W / 60) + 4)}V${H + 20}H${-120 + dec}Z`, c);
  const eclair = (d, e = 5) => L(d, '#bfe4ff', e * 3.4, 'opacity=".2"') + L(d, '#eaf6ff', e);
  const foudre = (h = 200) => eclair(`M14 ${-h}L-14 ${n(-h * 0.56)}L12 ${n(-h * 0.5)}L-20 ${n(-h * 0.2)}L6 ${n(-h * 0.18)}L-4 0`, 6);
  const ecume = (w = 60) => L(`M${-w} 2q${w * 0.25}-10 ${w * 0.5} 0t${w * 0.5} 0 ${w * 0.5} 0 ${w * 0.5} 0`, '#e4f6fa', 4, 'opacity=".85"');
  /* La balise : flotteur en (0,0), feu au sommet. « allume » : enregistrée. */
  const balise = (num, allume = true, col = VE) => (allume ? C(0, -96, 44, U(col === RG ? 'lueur-r' : 'lueur-v')) : '') + L('M-18-30L-7-84M18-30L7-84M-13-56H13', '#b9cedb', 5) + R(-14, -110, 28, 26, allume ? col : '#3a5061', `rx="5" ${ct(2.5)}`) + F('M-16-110L0-126 16-110Z', U('metal'), ct(2.5))
    + F('M-36-24Q-34-44 0-44Q34-44 36-24L26 4Q0 12-26 4Z', U('bouee'), ct(3)) + R(-37, -28, 74, 7, '#1d2c3c', 'rx="3"') + (num === '' ? '' : C(0, -8, 14, '#f4fbff') + T(0, -2, String(num), { s: 20, f: '#14283a', w: 900 })) + ecume(40);
  /* La petite balise des grandes séries : un feu sur son flotteur. */
  const feu = (c) => C(0, -8, 10, c, `stroke="${O}" stroke-width="2"`) + F('M-10 0H10L6 9H-6Z', U('bouee'), `stroke="${O}" stroke-width="1.5"`);
  const chaine = (d) => L(d, '#06121d', 11) + L(d, '#9db6c6', 7, 'stroke-dasharray="15 9"');
  /* L'écriteau de laiton, centré. */
  const ecriteau = (txt, w = 240, s = 28, sous = '') => { const h = sous ? 92 : 62; return C(0, 0, w * 0.6, U('lueur-j'), 'opacity=".45"') + R(-w / 2, -h / 2, w, h, U('laiton'), `rx="12" ${ct(3)}`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, CR, 'rx="7"') + T(0, sous ? -4 : s * 0.36, txt, { s, f: BR, w: 900, max: w - 30 }) + (sous ? T(0, 28, sous, { s: 19, f: '#6a4a1a', w: 650, max: w - 30 }) : ''); };
  /* Un panneau de nuit, centré. */
  const pan = (w, h, c = CY) => R(-w / 2 + 5, -h / 2 + 8, w, h, '#020a10', 'rx="16" opacity=".5"') + R(-w / 2, -h / 2, w, h, U('pan'), `rx="16" stroke="${c}" stroke-width="3.5"`);
  /* Le mot officiel. */
  const terme = (mot, sous, c, l) => pan(l, 108, c) + neon(0, -2, mot, 40, c, { max: l - 30 }) + T(0, 36, sous, { s: 20, w: 600, f: '#e6f4f8', max: l - 24 });
  /* Le livre de bord ouvert, centré. */
  const livre = (w, h) => R(-w / 2 - 12, -h / 2 - 8, w + 24, h + 20, '#7a2f24', `rx="14" ${ct(4)}`) + R(-w / 2, -h / 2, w, h, CR, `rx="6" ${ct(2.5)}`) + L(`M0 ${-h / 2}V${h / 2}`, '#c9ab7a', 3) + R(-7, -h / 2 - 8, 14, 30, U('laiton'), ct(2));
  /* La barque : la machine sur laquelle tourne l'agent, la ligne d'eau en (0,0). */
  const barque = (w = 160, nom = '') => F(`M${-w / 2} -34H${w / 2}L${w / 2 - 30} 10H${-w / 2 + 28}Z`, '#a8432f', ct(3.5)) + R(-w / 2, -40, w, 10, '#d89b34', ct(2.5)) + (nom ? T(0, -6, nom, { s: 19, f: CR, w: 900, max: w - 40 }) : '') + ecume(w / 2);
  /* Le phare, pied en (0,0), 300 de haut environ. */
  const phare = (s = 1, faisceau = true) => K(0, 0, s, F('M-90 26L-66-18-30-6 10-30 54-14 92 26Z', '#263d4c', ct(3))
    + (faisceau ? `<g transform="translate(0 -232)">${AMB('sway', 9, 7, F('M-20-6L-560-96V40L-20 8Z', U('faisceau')))}</g>` : '')
    + F('M-30-206H30L46-10Q0 2-46-10Z', U('tour'), ct(3)) + L('M-35-150H35M-40-80H40', '#c93a40', 20) + R(-9, -124, 18, 28, '#ffcf6a', `rx="8" ${ct(2.5)}`) + R(-44, -214, 88, 10, U('metal'), ct(2.5)) + R(-24, -250, 48, 36, '#ffd45e', ct(3)) + C(0, -232, 60, U('lueur-j')) + L('M-8-250v36M8-250v36', '#14283a', 3) + F('M-30-250C-28-276-12-284 0-284S28-276 30-250Z', U('dome'), ct(3)) + C(0, -290, 6, U('laiton'), ct(2)));
  const ph = (a, z, h, d) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}${d ? ` data-d="${d}"` : ''}>${h}</g>`;
  const mob = (id, h) => `<g data-id="${id}" opacity="0">${h}</g>`;
  const pose = ($, id, x, y, s = 1, o = 1, r = 0) => { const g = $(id); if (!g) return; g.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${n(s)})${r ? ` rotate(${n(r)})` : ''}`); g.style.opacity = o; };
  const vu = ($, id, o) => { const g = $(id); if (g) g.style.opacity = o; };
  /* Un éclair qui tombe en (x,y) à l'heure a, et blanchit le ciel. */
  const coup = (W, H, x, y, a, h = 300) => ph(a, a + 0.9, R(-10, -10, W + 20, H + 20, '#cfeaff', 'opacity=".22"') + G(x, y, foudre(h)), 0.1);

  /* Le ciel, la pluie et la mer ; « hz » : la ligne d'horizon. */
  const fond = ({ W, H, tel }) => {
    /* Le phare du lointain s'efface quand la scène a le sien, ou une grande série de feux. */
    const cache = ['Remboursés deux fois', 'La sauvegarde', 'Un jeu de quatre-vingts niveaux', 'À retenir'];
    const h = des(17), hz = tel ? 470 : 350;
    const nuee = (x, y, s, c) => G(x, y, AMB('drift', 16, 420, K(0, 0, s, [[-110, 4, 74, 30], [-40, -16, 82, 44], [50, -20, 90, 52], [130, 2, 74, 34], [10, 14, 130, 34]].map(([a, b, rx, ry]) => EL(a, b, rx, ry, c)).join('')), x / W));
    let pluie = '';
    for (let i = 0; i < (tel ? 60 : 90); i++) { const x = h() * (W + 100), y = h() * H; pluie += `M${n(x)} ${n(y)}l-8 24`; }
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + EL(W * 0.75, hz - 40, W * 0.5, 120, '#3f8fa0', 'opacity=".22"') + nuee(W * 0.12, 86, 0.9, '#17313f') + nuee(W * 0.62, 60, 1.1, '#132a38') + nuee(W * 0.95, 120, 0.8, '#1b3745')
        + `<g data-id="loin">${G(W * (tel ? 0.86 : 0.93), hz + 8, phare(tel ? 0.42 : 0.52))}</g>` + vague(hz, W, H, 16, U('mer'))
        + `<path d="${pluie}" stroke="#a9d4de" stroke-width="1.6" fill="none" opacity=".22" stroke-dasharray="14 10" data-amb="dash" data-m="160" data-p="1" data-ph="0"/>`
        + AMB('drift', 26, 180, vague(hz + (tel ? 90 : 70), W, H, 14, '#0d2838', -40), 0.2) + AMB('drift', -34, 160, vague(hz + (tel ? 180 : 140), W, H, 16, '#091d2b'), 0.7),
      tick(t, $, { k, p, V }) { const g = $('loin'); if (!g) return; const vu1 = (i) => (cache.includes(V.plans[i].titre.replace(/[\u00a0\u202f]/g, ' ')) ? 0 : 1); g.style.opacity = lerp(vu1(Math.max(0, k - 1)), vu1(k), p); },
    };
  };

  const plans = {};

  /* 1. Soixante balises à allumer, la foudre au vingt-troisième, et tout recommence. */
  plans['Remboursés deux fois'] = ({ k, W, H, tel }) => {
    const col = tel ? 10 : 15, dx = tel ? 44 : 50, dy = tel ? 46 : 46, x0 = (W - (col - 1) * dx) / 2 + (tel ? 0 : 60), y0 = tel ? 300 : 210;
    const pos = (i) => [x0 + (i % col) * dx, y0 + Math.floor(i / col) * dy];
    const appareil = R(-46, -14, 92, 20, U('metal'), `rx="6" ${ct(3)}`) + R(-38, -42, 76, 22, '#c93a40', `rx="8" ${ct(3)}`) + F('M-28-22H28L16-2H-16Z', JA, ct(2.5)) + L('M38-31h22', '#1d2c3c', 7) + AMB('bob', 5, 1.6, L('M-16-52q-8-10 0-18t0-18M12-52q-8-10 0-18t0-18', '#dfe9ee', 4, 'opacity=".7"'));
    return {
      html: ph(0, k.nuit - 0.2, IN(W / 2, tel ? 140 : 110, k.soir, chip('Raclette Palace, un soir', JA, tel ? 24 : 28), 'drop')
          + many(3, (i) => IN(tel ? 100 + i * 140 : 260 + i * 220, tel ? 440 : 370, 0.2 + i * 0.25, K(0, 0, tel ? 1 : 1.35, appareil), 'rise') + IN(tel ? 100 + i * 140 : 260 + i * 220, tel ? 380 : 300, k.panne + i * 0.15, ko(22), 'stamp')))
        + ph(k.nuit - 0.2, k.comment - 0.2, IN(tel ? 70 : 78, tel ? 690 : 506, k.nuit, barque(tel ? 116 : 130) + G(0, -34, perso('robot', tel ? 100 : 130)), 'gauche')
          + IN(W / 2, tel ? 130 : 112, k.soixante, chip('60 clients à rembourser', CY, tel ? 24 : 28), 'drop', { z: k.vingttrois })
          + ph(k.soixante - 0.3, null, many(60, (i) => { const [x, y] = pos(i); return G(x, y, feu('#3a5061') + mob('v' + i, C(0, -8, 20, U('lueur-v')) + feu(VE)) + mob('r' + i, C(0, -8, 22, U('lueur-r')) + feu(RG))); }))
          + coup(W, H, pos(22)[0], pos(22)[1] - 14, k.vingttrois + 0.4, tel ? 240 : 190)
          + IN(W / 2, tel ? 130 : 112, k.vingttrois, chip(tel ? 'Au 23e : le serveur|redémarre' : 'Au 23e : le serveur redémarre', RG, tel ? 22 : 28), 'stamp', { z: k.deuxfois })
          + IN(W / 2, tel ? 130 : 112, k.deuxfois, chip(tel ? '22 clients remboursés|deux fois' : '22 clients remboursés deux fois', RG, tel ? 24 : 30), 'stamp', { z: k.erreur })
          + IN(W / 2, tel ? 130 : 112, k.erreur, chip('L’agent n’a pas fait d’erreur', CR, tel ? 22 : 28), 'pop', { z: k.souvenir })
          + IN(W / 2, tel ? 130 : 112, k.souvenir, chip(tel ? 'Réveillé sans|aucun souvenir' : 'Réveillé sans aucun souvenir', VI, 28), 'stamp', { z: k.mission })
          + IN(W / 2, tel ? 130 : 112, k.mission, ecriteau('Mission : rembourser', tel ? 340 : 400, 28), 'drop', { z: k.debut })
          + IN(W / 2, tel ? 130 : 112, k.debut, chip('Il reprend au n° 1', JA, 28), 'stamp')
          + IN(tel ? 240 : 540, tel ? 660 : 484, k.matin, chip('Le matin', JA, 24), 'pop', { z: k.souvenir }))
        + ph(k.comment - 0.2, null, G(W / 2, tel ? 520 : 400, chaine(`M${tel ? -230 : -380} 0Q0 40 ${tel ? 230 : 380} 0`)) + many(5, (i) => G(W / 2 + (i - 2) * (tel ? 96 : 150), (tel ? 520 : 400) + [6, 18, 20, 18, 6][i], K(0, 0, tel ? 0.9 : 1.1, balise(i + 1, i < 3))))
          + IN(W / 2, tel ? 220 : 160, k.comment, neon(0, 0, tel ? 'Comment reprendre|au bon endroit ?' : 'Comment reprendre au bon endroit ?', tel ? 36 : 46, JA, { max: W - 40 }), 'stamp')
          + IN(W / 2 + (tel ? 0 : 0), tel ? 340 : 240, k.comment + 0.8, ecriteau('REPRISE ICI ?', 240, 30), 'drop')),
      tick(t, $) {
        const t1 = k.soixante, t23 = k.vingttrois + 0.5, t2 = k.debut;
        const un = t < t1 ? 0 : Math.min(22, Math.floor((t - t1) / Math.max(0.05, (t23 - t1) / 22)));
        const re = t < t2 ? 0 : Math.min(60, Math.floor((t - t2) * 14) + 1), tout = t >= k.deuxfois;
        const eteint = t >= t23 && t < t2;
        for (let i = 0; i < 60; i++) {
          const double = i < 22 && (re > i || tout);
          vu($, 'r' + i, double ? 1 : 0);
          vu($, 'v' + i, !double && (i < un || (re > i && i >= 22)) ? (eteint && t < k.matin ? 0.35 : 1) : 0);
        }
      },
    };
  };

  /* 2. La sauvegarde : pas dans la machine, au phare. */
  plans['La sauvegarde'] = ({ k, W, H, tel }) => {
    const y = tel ? 540 : 400, xs = tel ? [50, 145, 240, 335, 430] : [140, 310, 480, 650, 820];
    const bx = tel ? 120 : 250, by = tel ? 600 : 430, px = tel ? 370 : 730, py = tel ? 590 : 430;
    const save = R(-30, -38, 60, 66, '#5fd0a0', `rx="8" ${ct(3)}`) + R(-18, -38, 36, 24, CR, ct(2)) + R(-18, 2, 36, 22, '#1d2c3c');
    return {
      html: ph(0, k.condition - 0.4, IN(W / 2, tel ? 120 : 106, k.jeux, chip('Comme dans un jeu vidéo', CY, tel ? 22 : 28), 'drop', { z: k.durable })
          + G(0, y, chaine(`M${xs[0]} 4Q${W / 2} 44 ${xs[4]} 4`)) + xs.map((x, i) => G(x, y + [4, 20, 24, 20, 4][i], K(0, 0, tel ? 0.85 : 1, mob('e' + i, balise(i + 1, false)) + mob('a' + i, balise(i + 1, true))))).join('')
          + coup(W, H, xs[3] + 30, y - 30, k.coupure, tel ? 300 : 230) + IN(W / 2, tel ? 230 : 180, k.coupure, chip('Coupure de courant', RG, 28), 'stamp', { z: k.dernier })
          + IN(xs[2], tel ? 330 : 240, k.dernier, ecriteau('REPRISE ICI', tel ? 200 : 240, 30) + F('M-14 31H14L0 60Z', JA, ct(2.5)), 'drop')
          + IN(xs[0] + (tel ? 30 : 30), tel ? 380 : 270, k.pas, chip(tel ? 'Pas au|début' : 'Pas au début', RG, 22) + G(tel ? 40 : 90, tel ? -36 : -4, ko(18)), 'pop', { z: k.durable })
          + IN(W / 2, tel ? 170 : 140, k.durable, terme('Exécution durable', 'reprendre, au lieu de recommencer', JA, tel ? 420 : 500), 'stamp')
          + IN(W / 2, tel ? 690 : 500, k.pareil, chip('Pour un agent, c’est pareil', VE, tel ? 22 : 24), 'rise'))
        /* où ranger la sauvegarde */
        + ph(k.condition - 0.4, null, mob('coule', barque(tel ? 170 : 220, 'la machine') + G(0, -86, K(0, 0, tel ? 0.9 : 1.1, save)))
          + IN(W / 2, tel ? 120 : 108, k.condition, chip('À une condition', JA, tel ? 26 : 30), 'drop', { z: k.console })
          + IN(W / 2, tel ? 140 : 108, k.console, chip(tel ? 'La sauvegarde n’est pas|dans la machine' : 'La sauvegarde ne doit pas être dans la machine', RG, tel ? 22 : 28), 'stamp', { z: k.ailleurs })
          + coup(W, H, bx, by - 40, k.meurt, tel ? 300 : 240)
          + IN(bx, tel ? 380 : 260, k.meurt + 0.4, chip(tel ? 'Elle meurt|avec' : 'Elle meurt avec', RG, 26), 'pop', { z: k.ailleurs })
          + IN(px, py, k.ailleurs - 0.4, phare(tel ? 0.95 : 1.05, false), 'rise')
          + IN(W / 2, tel ? 140 : 108, k.ailleurs, chip(tel ? 'On la range ailleurs' : 'On la range ailleurs, hors de la machine', VE, tel ? 24 : 28), 'stamp')
          + IN(tel ? 100 : 300, tel ? 470 : 380, k.ailleurs, barque(tel ? 140 : 190, 'l’agent') + G(0, -40, perso('robot', tel ? 110 : 130)), 'gauche')
          + many(3, (i) => mob('s' + i, K(0, 0, 0.85, save)))
          + IN(tel ? 240 : 480, tel ? 690 : 500, k.etape, chip('À jour à chaque étape', VE, tel ? 24 : 28), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 5; i++) {
          const a = k.jeux + i * 0.5, apres = t >= k.coupure && t < k.dernier, allume = apres ? false : i < 3 && t >= Math.min(a, k.coupure - 0.5);
          vu($, 'a' + i, allume ? 1 : 0); vu($, 'e' + i, allume ? 0 : 1);
        }
        const p = pr(t, k.meurt + 0.1, 1.6, E.in);
        pose($, 'coule', bx, by + p * 110, 1, 1 - p, -p * 24 + Math.sin(t * 2) * 2 * (1 - p));
        for (let i = 0; i < 3; i++) { const u = ((t - k.ailleurs) / 1.8 - i / 3) % 1; pose($, 's' + i, lerp(tel ? 150 : 350, px, cl(u)), lerp(tel ? 370 : 270, py - (tel ? 220 : 244), cl(u)) - Math.sin(cl(u) * Math.PI) * 80, 0.9, t > k.ailleurs && u > 0 ? 1 : 0); }
      },
    };
  };

  /* 3. Quatre choses à sauver, et une qui ne se sauve pas : l'argent parti. */
  plans['Que faut-il sauver ?'] = ({ k, W, H, tel }) => {
    const pos = tel ? [[125, 270], [355, 270], [125, 500], [355, 500]] : [[140, 290], [366, 290], [592, 290], [818, 290]];
    const w = tel ? 214 : 206, h = tel ? 214 : 270;
    const carte = (i, titre, c, a, corps) => IN(pos[i][0], pos[i][1], a, pan(w, h, c) + T(0, -h / 2 + 34, titre, { s: 24, f: c, w: 900, max: w - 16 }) + corps, 'drop', { z: k.reste - 0.2 });
    const conv = R(-66, -30, 96, 34, CR, 'rx="14"') + R(-34, 16, 100, 34, CY, 'rx="14"') + L('M-52-13h66M-20 33h70', '#14283a', 5);
    const fich = [-26, 0, 26].map((x, i) => G(x, i * 8 - 4, R(-26, -34, 52, 66, CR, `rx="5" ${ct(2.5)}`) + L('M-14-16h28M-14-2h28M-14 12h18', '#6a8296', 3.5))).join('');
    const ligne = (y, txt, a) => IN(0, y, a, R(-74, -17, 148, 34, CR, 'rx="8"') + T(-10, 7, txt, { s: 19, f: '#14283a', w: 800 }) + G(52, 0, ok(12)), 'gauche');
    return {
      html: IN(W / 2, tel ? 116 : 108, k.quoi - 2, neon(0, 0, 'Que faut-il sauver ?', tel ? 36 : 46, JA, { max: W - 30 }), 'pop', { z: k.reste - 0.2 })
        + ph(0, k.conv, IN(W / 2, tel ? 400 : 300, 0, K(0, 0, tel ? 1.5 : 1.8, R(-40, -38, 80, 76, '#5fd0a0', `rx="10" ${ct(3)}`) + R(-24, -38, 48, 28, CR, ct(2)) + T(0, 22, '?', { s: 34, f: NU, w: 900 })), 'pop'))
        + carte(0, 'Conversation', CY, k.conv, conv) + carte(1, 'Fichiers', VI, k.fichiers, fich)
        + carte(2, 'Avancement', VE, k.liste, ligne(-22, 'client 1', k.un) + ligne(22, 'client 2', k.deux))
        + carte(3, 'Réglages', JA, k.reglages, IN(0, -38, k.modele, T(0, 0, 'modèle', { s: 22 }), 'gauche') + IN(0, 0, k.consignes, T(0, 0, 'consignes', { s: 22 }), 'gauche') + IN(0, 38, k.budget, T(0, 0, tel ? 'budget dépensé' : 'budget déjà dépensé', { s: 19, max: w - 20 }), 'gauche'))
        /* dehors */
        + ph(k.reste - 0.2, null, IN(W / 2, tel ? 120 : 108, k.reste, chip(tel ? 'Une chose ne se|sauvegarde pas' : 'Une chose ne se sauvegarde pas', RG, tel ? 24 : 30), 'stamp', { z: k.recharger })
          + IN(W / 2, tel ? 120 : 108, k.recharger, chip('Recharger la partie ?', CY, tel ? 24 : 30), 'drop', { z: k.argent })
          + IN(W / 2, tel ? 120 : 108, k.argent, chip(tel ? 'L’argent est déjà|chez le client' : 'L’argent est déjà sur le compte du client', RG, tel ? 24 : 28), 'stamp')
          + IN(tel ? 120 : 220, tel ? 460 : 380, k.reste, barque(tel ? 180 : 240, 'la machine') + G(0, -38, perso('robot', tel ? 120 : 150)), 'rise')
          + IN(tel ? 120 : 220, tel ? 246 : 230, k.recharger, K(0, 0, tel ? 1.3 : 1.6, C(0, 0, 40, U('pan'), `stroke="${CY}" stroke-width="4"`) + AMB('spin', -90, 1, L('M22 0a22 22 0 1 1-8-17', CY, 7) + F('M6-28L24-22 10-8Z', CY))), 'pop')
          + mob('client', barque(tel ? 150 : 200, 'le client') + G(-26, -40, perso('client', tel ? 120 : 150)) + G(tel ? 44 : 60, -64, K(0, 0, tel ? 1.8 : 2.2, piece())))),
      tick(t, $) { const p = pr(t, k.dehors - 0.4, 2.4, E.out); pose($, 'client', lerp(W + 140, tel ? 350 : 710, p), (tel ? 560 : 440) + Math.sin(t * 2.2) * 6, 1, t > k.dehors - 0.4 ? 1 : 0, Math.sin(t * 1.7) * 2); },
    };
  };

  /* 4. La photo, le journal de bord, le gardien du registre. */
  plans['Trois façons de sauver'] = ({ k, W, H, tel }) => {
    const titre = (txt, sous, c, a) => IN(W / 2, tel ? 150 : 130, a, terme(txt, sous, c, tel ? 430 : 520), 'stamp');
    const appareil = R(-70, -46, 140, 92, U('metal'), `rx="14" ${ct(4)}`) + R(-34, -62, 50, 18, U('metal'), ct(3)) + C(0, 0, 34, U('laiton'), ct(3)) + C(0, 0, 22, '#0a1a27') + C(-8, -8, 7, CY) + C(48, -28, 8, JA);
    const y = tel ? 560 : 430;
    const lignes = ['message reçu', 'outil demandé', 'résultat obtenu'];
    return {
      html: ph(0, k.photo - 0.3, IN(W / 2, tel ? 180 : 150, k.trois, neon(0, 0, tel ? 'Trois façons|de sauvegarder' : 'Trois façons de sauvegarder', tel ? 38 : 48, JA), 'stamp')
          + ['1', '2', '3'].map((x, i) => IN(tel ? 100 + i * 140 : 240 + i * 240, tel ? 540 : 400, k.trois + i * 0.3, balise(x), 'rise')).join(''))
        /* photo */
        + ph(k.photo - 0.3, k.journal - 0.3, titre('Checkpoint', 'la photo, de temps en temps', CY, k.checkpoint)
          + many(5, (i) => G(tel ? 60 + i * 90 : 180 + i * 150, y, K(0, 0, tel ? 0.9 : 1, balise(i + 1, i < 3) + (i > 2 ? mob('pp' + i, balise(i + 1, true)) : ''))))
          + IN(tel ? 240 : 760, tel ? 320 : 260, k.photo, appareil, 'drop') + ph(k.checkpoint - 0.4, k.checkpoint, R(-10, -10, W + 20, H + 20, '#fff', 'opacity=".35"'), 0.1)
          + IN(tel ? 150 : 330, tel ? 470 : 310, k.checkpoint, ecriteau('photo prise', tel ? 170 : 200, 24) + F('M-10 31H10L0 52Z', JA, ct(2)), 'drop')
          + IN(tel ? 240 : 480, tel ? 680 : 510, k.perdu, chip(tel ? 'Depuis la photo :|perdu' : 'Ce qui suit la photo est perdu', RG, tel ? 22 : 24), 'stamp'))
        /* journal */
        + ph(k.journal - 0.3, k.maitre - 0.3, titre('Event sourcing', 'le journal de bord', JA, k.sourcing)
          + IN(W / 2, tel ? 150 : 130, k.journal, chip('Le journal de bord', CR, tel ? 28 : 32), 'drop', { z: k.sourcing })
          + IN(W / 2, tel ? 420 : 340, k.journal, livre(tel ? 400 : 520, tel ? 230 : 190), 'rise')
          + G(W / 2, tel ? 420 : 340, lignes.map((l, i) => IN(tel ? -100 : -130, -48 + i * 48, k.note + i * 0.9, R(-80, -18, tel ? 170 : 200, 36, '#dff3ec', `rx="6" ${ct(2)}`) + T(tel ? 5 : 20, 7, l, { s: 19, f: '#14283a', w: 800, max: 160 }), 'gauche')).join('')
            + lignes.map((l, i) => IN(tel ? 100 : 130, -48 + i * 48, k.note + 2.7 + i * 0.5, L('M-70 0h140', '#c9ab7a', 6), 'fade')).join('') + mob('curseur', F('M0 0L22-40 34-34 10 4Z', U('laiton'), ct(2.5))))
          + IN(tel ? 240 : 480, tel ? 580 : 480, k.effacer, chip('On n’efface jamais', VE, 24), 'pop', { z: k.relisant })
          + IN(tel ? 240 : 480, tel ? 580 : 480, k.relisant, chip(tel ? 'Relire : retrouver|n’importe quel moment' : 'Relire : retrouver n’importe quel moment', VE, tel ? 22 : 24), 'stamp'))
        /* le moteur */
        + ph(k.maitre - 0.3, k.minutes - 0.6, titre('Durable workflow engine', 'le maître du jeu', VI, k.moteur)
          + IN(W / 2, tel ? 150 : 130, k.maitre, chip('Le maître du jeu', CR, tel ? 28 : 32), 'drop', { z: k.moteur })
          + IN(tel ? 92 : 190, tel ? 590 : 450, k.maitre, perso('gardien', tel ? 190 : 240), 'gauche')
          + IN(tel ? 320 : 480, tel ? 340 : 270, k.registre, pan(tel ? 260 : 280, 150, VI) + T(0, -40, 'Registre', { s: 24, f: VI, w: 900 }) + ['étape 1', 'étape 2', 'étape 3'].map((e, i) => T(-40, -6 + i * 30, e, { s: 19 }) + G(60, -13 + i * 30, ok(11))).join(''), 'drop')
          + many(3, (i) => G(tel ? 210 + i * 100 : 420 + i * 170, y + 48, K(0, 0, tel ? 0.9 : 1, i === 1 ? mob('tombee', balise(2, true)) : balise(i + 1, true))))
          + IN(tel ? 300 : 780, tel ? 460 : 300, k.relance, chip('Il relance ce qui tombe', VE, tel ? 19 : 22), 'pop', { z: k.jours })
          + IN(tel ? 300 : 770, tel ? 460 : 300, k.jours, chip(tel ? 'Des jours entre|deux étapes' : 'Des jours entre deux étapes', JA, 22), 'stamp'))
        /* rien */
        + ph(k.minutes - 0.6, null, IN(W / 2, tel ? 170 : 140, k.minutes - 0.4, chip(tel ? 'Une tâche de|deux minutes ?' : 'Une tâche de deux minutes ?', CY, 30), 'drop')
          + IN(W / 2, tel ? 370 : 270, k.rien, neon(0, 0, 'Rien du tout', tel ? 52 : 70, JA), 'stamp')
          + IN(W / 2, tel ? 580 : 420, k.rien, barque(200) + G(0, -40, perso('robot', tel ? 120 : 140)), 'gauche')
          + IN(W / 2, tel ? 680 : 500, k.recommence, chip('On recommence', VE, 28), 'pop')),
      tick(t, $) {
        for (let i = 3; i < 5; i++) vu($, 'pp' + i, t > k.checkpoint + 0.5 + (i - 3) * 0.5 && t < k.perdu ? 1 : 0);
        const c = $('curseur'); if (c) { const u = cl((t - k.note) / 2.7), i = Math.min(2, Math.floor(u * 3)), f = u * 3 - i; c.setAttribute('transform', `translate(${n((tel ? -170 : -200) + (u >= 1 ? 140 : f * 150))} ${n(-36 + (u >= 1 ? 2 : i) * 48)})`); c.style.opacity = t > k.note && t < k.relisant ? 1 : 0; }
        const p = pr(t, k.relance - 1, 0.6, E.in), q = pr(t, k.relance + 0.2, 0.7, E.back);
        pose($, 'tombee', 0, p * 40 * (1 - q), 1, 1, p * 70 * (1 - q));
        vu($, 'tombee', 1);
      },
    };
  };

  /* 5. La seconde dangereuse : entre le paiement et la note. */
  plans['La seconde dangereuse'] = ({ k, W, H, tel }) => {
    const y = tel ? 400 : 320;
    const pos = tel ? [[100, y], [240, y], [380, y]] : [[190, y], [480, y], [770, y]];
    const billet = K(0, 0, 2.2, piece());
    const noteC = (txt, sous, c, w) => pan(w, 96, c) + T(0, -8, txt, { s: 24, f: c, w: 900, max: w - 16 }) + T(0, 26, sous, { s: 19, f: CR, max: w - 16 });
    return {
      html: ph(0, k.apres1 - 0.3, IN(W / 2, tel ? 130 : 108, k.albert, chip('Albert choisit le journal', CY, tel ? 22 : 28), 'drop')
          + IN(tel ? 130 : 260, tel ? 610 : 480, 0.2, perso('albert', tel ? 200 : 250), 'rise') + IN(tel ? 330 : 590, tel ? 520 : 390, k.albert, livre(tel ? 220 : 300, tel ? 150 : 180), 'drop')
          + IN(W / 2, tel ? 250 : 200, k.quand, neon(0, 0, tel ? 'Quand est-ce|qu’on écrit ?' : 'Quand est-ce qu’on écrit ?', tel ? 40 : 48, JA), 'stamp'))
        /* noter seulement après */
        + ph(k.apres1 - 0.3, k.deuxfois - 0.3, IN(W / 2, tel ? 130 : 108, k.apres1, chip('Noter seulement après ?', CY, tel ? 24 : 30), 'drop', { z: k.trou })
          + G(0, y + 90, chaine(`M30 0H${W - 30}`)) + many(3, (i) => G(pos[i][0], y + 90, K(0, 0, 0.9, balise('', false))))
          + IN(pos[0][0], y - 60, k.apres1, noteC('Payer', 'client 23', JA, tel ? 130 : 200), 'drop')
          + IN(pos[2][0], y - 60, k.apres1 + 0.6, noteC('Noter', 'après', VE, tel ? 130 : 200), 'drop', { z: k.rien })
          + mob('argent', billet)
          + IN(pos[1][0], y - 60, k.trou, chip('Un trou', RG, 30), 'stamp', { z: k.coupure })
          + coup(W, H, pos[1][0], y + 60, k.coupure + 0.2, tel ? 340 : 260)
          + IN(pos[2][0], y - 60, k.rien, noteC('Rien', 'n’est écrit', RG, tel ? 130 : 200), 'stamp')
          + IN(W / 2, tel ? 650 : 500, k.part, chip('L’argent part', JA, 28), 'pop', { z: k.coupure }) + IN(W / 2, tel ? 650 : 500, k.coupure, chip('Et là : coupure', RG, 28), 'stamp'))
        /* avant et après */
        + ph(k.deuxfois - 0.3, k.doute - 0.3, IN(W / 2, tel ? 130 : 108, k.deuxfois, chip('On écrit deux fois', VE, tel ? 28 : 32), 'stamp', { z: k.reveil })
          + IN(W / 2, tel ? 130 : 108, k.reveil, chip(tel ? 'Au réveil : un avant,|sans après' : 'Au réveil : un avant, sans après', RG, tel ? 24 : 28), 'stamp')
          + IN(W / 2, tel ? 420 : 340, k.deuxfois, livre(tel ? 440 : 760, tel ? 380 : 230), 'rise')
          + IN(tel ? 240 : 292, tel ? 320 : 330, k.avant, T(0, -44, 'AVANT', { s: 30, f: '#14684a', w: 900 }) + T(0, -6, 'Je vais rembourser', { s: tel ? 24 : 28, f: '#14283a', w: 800, max: 330 }) + IN(0, 32, k.vingttrois, T(0, 0, 'le client 23', { s: 28, f: '#14283a', w: 900 }), 'fade'), 'rise')
          + IN(tel ? 240 : 668, tel ? 500 : 330, k.apres, T(0, -44, 'APRÈS', { s: 30, f: '#14684a', w: 900 }) + T(0, -6, 'C’est fait', { s: 28, f: '#14283a', w: 800 }) + IN(0, 34, k.apres + 0.5, ok(22), 'stamp'), 'rise', { z: k.reveil + 0.6 })
          + IN(tel ? 240 : 668, tel ? 500 : 340, k.sansapres, neon(0, 24, '?', 90, RG), 'pop', { z: k.sait })
          + IN(tel ? 240 : 668, tel ? 500 : 330, k.sait, T(0, -14, 'Argent parti ?', { s: 28, f: '#a01c3c', w: 900 }) + T(0, 24, 'on ne sait pas', { s: 22, f: '#14283a' }), 'fade')
          + IN(W / 2, tel ? 662 : 500, k.verifier, ecriteau('Il faut vérifier', tel ? 300 : 340, 30), 'drop'))
        + ph(k.doute - 0.3, null, IN(W / 2, tel ? 260 : 190, k.doute, ecriteau('Un doute écrit', tel ? 360 : 420, tel ? 32 : 38, 'vaut mieux qu’un oubli'), 'drop')
          + IN(W / 2, tel ? 560 : 440, k.doute - 0.2, balise('?', true, JA) , 'rise') + IN(W / 2, tel ? 450 : 330, k.oubli, chip('Écrit noir sur blanc', VE, 24), 'pop')),
      tick(t, $) { const p = pr(t, k.part - 0.2, Math.max(1, k.coupure - k.part), E.io); pose($, 'argent', lerp(pos[0][0], pos[1][0] + (tel ? 40 : 80), p), y + 20 - Math.sin(p * Math.PI) * 50, 1, t > k.part - 0.2 ? 1 : 0, p * 20); },
    };
  };

  /* 6. Vérifier : demander, renvoyer avec le même numéro, ou appeler. */
  plans['Le numéro du remboursement'] = ({ k, W, H, tel }) => {
    const banque = F('M-70-86L0-124 70-86z', '#c9d8e6', ct(3.5)) + [-46, -15, 16, 47].map((x) => R(x - 9, -80, 18, 60, CR, ct(2.5))).join('') + R(-74, -22, 148, 22, '#c9d8e6', ct(3)) + T(0, -4, 'banque', { s: 19, f: NU }) + ecume(100);
    const bx = tel ? 370 : 740, by = tel ? 520 : 420, ax = tel ? 100 : 210;
    const env = R(-50, -34, 100, 68, CR, `rx="8" ${ct(3)}`) + L('M-48-30L0 4 48-30', '#c9ab7a', 3) + T(0, 24, 'n° 23', { s: 22, f: '#a01c3c', w: 900 });
    const scene = (a, z) => ph(a, z, IN(ax, by, a, barque(tel ? 150 : 200) + G(0, -38, perso('robot', tel ? 120 : 150)), 'gauche') + IN(bx, by, a, banque, 'droite'));
    return {
      html: ph(0, k.demander - 0.3, IN(W / 2, tel ? 150 : 120, k.comment, neon(0, 0, 'Vérifier, comment ?', tel ? 38 : 50, JA, { max: W - 30 }), 'stamp')
          + ['1', '2', '3'].map((x, i) => IN(tel ? 100 + i * 140 : 240 + i * 240, tel ? 520 : 390, k.trois + i * 0.25, balise(x, true, JA), 'rise')).join('')
          + IN(W / 2, tel ? 300 : 220, k.trois, chip('Trois possibilités', CY, 28), 'pop'))
        + scene(k.demander - 0.3, k.appeler - 0.4)
        + ph(k.demander - 0.3, k.renvoyer - 0.2, IN(W / 2, tel ? 130 : 108, k.demander, chip('1. Demander', CY, 32), 'stamp') + IN(tel ? 190 : 380, tel ? 300 : 240, k.paye - 1, bulle(tel ? 'Client 23 :|c’est payé ?' : 'Le client 23, c’est payé ?', CY, 'g', 24), 'pop'))
        + ph(k.renvoyer - 0.2, k.appeler - 0.4, IN(W / 2, tel ? 130 : 108, k.renvoyer, chip(tel ? '2. Renvoyer, avec|le même numéro' : '2. Renvoyer avec le même numéro', JA, tel ? 24 : 30), 'stamp', { z: k.key - 0.4 })
          + mob('env', env)
          + IN(tel ? 340 : 690, tel ? 310 : 240, k.reconnait, chip('Numéro connu', VE, 22), 'pop', { z: k.pas })
          + IN(tel ? 340 : 690, tel ? 310 : 240, k.pas, ecriteau('Pas payé 2 fois', tel ? 230 : 270, 24), 'drop', { z: k.key - 0.4 })
          + IN(W / 2, tel ? 180 : 140, k.key - 0.3, terme('Idempotency key', 'le même numéro, un seul paiement', JA, tel ? 440 : 500), 'stamp'))
        + ph(k.appeler - 0.4, k.attention - 0.3, IN(W / 2, tel ? 140 : 108, k.appeler, chip('3. Appeler quelqu’un', VI, tel ? 26 : 30), 'stamp')
          + IN(tel ? 130 : 300, tel ? 600 : 470, k.appeler - 0.3, perso('employe', tel ? 220 : 260), 'rise')
          + IN(tel ? 350 : 640, tel ? 420 : 340, k.appeler, AMB('sway', 7, 0.5, K(0, 0, tel ? 1.6 : 2, F('M-34-26q10-14 22-2l-6 12q8 20 26 30l12-8q14 10 4 22q-14 14-38-2t-26-36q-2-10 6-16z', CR, ct(3)))), 'pop')
          + IN(W / 2, tel ? 680 : 510, k.appeler + 0.5, chip(tel ? 'Si on ne peut ni demander|ni annuler' : 'Si on ne peut ni demander ni annuler', CR, tel ? 21 : 24), 'rise'))
        + ph(k.attention - 0.3, null, IN(W / 2, tel ? 130 : 108, k.attention, chip('Attention au numéro', RG, 30), 'drop')
          + G(tel ? 240 : 270, tel ? 330 : 310, pan(tel ? 420 : 380, tel ? 200 : 300, RG)
            + IN(0, tel ? 10 : 20, k.attention + 0.6, neon(0, 0, 'n° ?', tel ? 56 : 80, JA), 'pop', { z: k.hasard })
            + IN(0, tel ? -70 : -110, k.hasard, T(0, 0, 'Tiré au hasard', { s: 28, f: RG, w: 900 }), 'fade')
            + ['a9f1', '7c3e', 'd02b'].map((x, i) => IN(tel ? -124 + i * 124 : 0, tel ? -8 : -50 + i * 58, k.hasard + i * 0.45, ecriteau(x, tel ? 104 : 180, 26), 'pop')).join('')
            + IN(0, tel ? 66 : 124, k.protege, T(0, 0, 'ne protège de rien', { s: 24 }), 'fade'))
          + ph(k.intention - 0.3, null, G(tel ? 240 : 700, tel ? 590 : 310, pan(tel ? 420 : 380, tel ? 190 : 300, VE) + T(0, tel ? -60 : -110, 'Dit l’intention', { s: 28, f: VE, w: 900 })
            + IN(0, tel ? 0 : -10, k.panne, ecriteau('panne-raclette', tel ? 340 : 330, 30, 'client 23'), 'drop') + IN(0, tel ? 66 : 100, k.panne + 1, ok(24), 'stamp')))),
      tick(t, $) {
        const u = cl((t - k.numero + 0.6) / 1.4), v = cl((t - k.numero - 2.2) / 1.4), q = v > 0 ? v : u;
        pose($, 'env', lerp(ax + 60, bx - (tel ? 40 : 70), E.io(q)), by - 110 - Math.sin(q * Math.PI) * (tel ? 110 : 150), 1, t > k.numero - 0.6 ? 1 : 0, Math.sin(q * Math.PI * 2) * 8);
      },
    };
  };

  /* 7. Une seule manette de laiton pour deux agents. */
  plans['Une seule manette'] = ({ k, W, H, tel }) => {
    const y = tel ? 570 : 440, x1 = tel ? 90 : 210, x2 = tel ? 390 : 750, mx = W / 2, my = tel ? 430 : 360;
    const manette = C(0, -40, 70, U('lueur-j')) + R(-52, -14, 104, 40, U('metal'), `rx="12" ${ct(4)}`) + L('M0-6L0-74', '#1d2c3c', 18) + L('M0-6L0-74', '#d89b34', 11) + C(0, -84, 20, '#c93a40', ct(3.5)) + C(-6, -91, 5, '#ff9f9f');
    const agent = (x, nom, a, fx) => IN(x, y, a, barque(tel ? 130 : 190, nom) + G(0, -38, perso('robot', tel ? 130 : 160)), fx);
    return {
      html: ph(0, k.previent - 0.3, agent(x1, 'agent 1', k.autre, 'gauche') + agent(x2, 'agent 2', k.second, 'droite')
          + IN(W / 2, tel ? 130 : 108, k.autre, chip(tel ? 'Autre piège : le 1er|n’était pas mort' : 'Autre piège : le premier agent n’était pas mort', RG, tel ? 22 : 28), 'drop', { z: k.second })
          + IN(x1 + (tel ? 20 : 30), tel ? 370 : 240, k.lent, chip('juste lent…', CY, 24), 'pop', { z: k.second })
          + IN(W / 2, tel ? 130 : 108, k.second, chip(tel ? 'Deux agents sur|la même partie' : 'Deux agents sur la même partie', RG, tel ? 24 : 30), 'stamp', { z: k.seule })
          + IN(W / 2, tel ? 130 : 108, k.seule, chip('Il faut une seule manette', JA, tel ? 24 : 30), 'stamp', { z: k.lease - 0.3 })
          + mob('manette', manette)
          + IN(mx, tel ? 240 : 210, k.minutes, K(0, 0, 1, C(0, 0, 44, CR, ct(4)) + AMB('spin', 60, 1, L('M0 0V-30', '#c93a40', 6)) + C(0, 0, 5, NU)) + G(0, 68, chip('quelques minutes', CY, 20)), 'pop', { z: k.lease - 0.3 })
          + IN(mx, tel ? 170 : 140, k.lease - 0.3, terme('Lease', 'un bail : un droit exclusif, prêté un moment', JA, tel ? 440 : 520), 'stamp')
          + IN(mx, tel ? 690 : 510, k.redemande, chip('Et on la redemande ensuite', VE, tel ? 22 : 24), 'rise'))
        /* arrêt propre */
        + ph(k.previent - 0.3, null, IN(W / 2, tel ? 130 : 108, k.previent, chip('« On va éteindre »', CR, tel ? 28 : 32), 'drop', { z: k.finit })
          + IN(W / 2, tel ? 130 : 108, k.finit, chip('Un arrêt annoncé se prépare', VE, tel ? 22 : 30), 'stamp')
          + IN(tel ? 120 : 220, tel ? 640 : 460, k.previent, barque(tel ? 170 : 220) + G(0, -38, perso('robot', tel ? 150 : 180)), 'gauche')
          + IN(tel ? 100 : 220, tel ? 260 : 220, k.eteindre, K(0, 0, 1.6, C(0, 0, 30, U('pan'), `stroke="${RG}" stroke-width="5"`) + L('M0-20V-2M-11-12a17 17 0 1 0 22 0', RG, 5)), 'pop')
          + [['il finit son geste', k.finit], ['il note', k.note], ['il rend la manette', k.rend]].map(([txt, a], i) => IN(tel ? 310 : 560, (tel ? 410 : 220) + i * (tel ? 78 : 86), a, pan(tel ? 300 : 340, 62, VE) + T(16, 9, txt, { s: 24, max: tel ? 210 : 260 }) + G(tel ? -122 : -140, 0, ok(18)), 'droite')).join('')
          + IN(tel ? 400 : 810, tel ? 690 : 500, k.rend, K(0, 0, 1, manette), 'drop')),
      tick(t, $) {
        const pris = pr(t, k.prend, 0.7, E.io), rendu = pr(t, k.redemande, 0.8, E.io);
        const x = lerp(mx, x1 + (tel ? 70 : 130), pris * (1 - rendu)), yy = lerp(my + (tel ? 40 : 30), y - 90, pris * (1 - rendu));
        pose($, 'manette', x, yy - Math.sin(pris * (1 - rendu) * Math.PI) * 80, tel ? 0.85 : 1.1, t > k.seule ? 1 : 0);
      },
    };
  };

  /* 8. Débrancher en plein paiement, relancer sur un disque vide. */
  plans['Débrancher pour de vrai'] = ({ k, W, H, tel }) => {
    const y = tel ? 570 : 440;
    const prise = R(-34, -30, 68, 60, '#dfe9ee', `rx="10" ${ct(3.5)}`) + C(-12, 0, 6, NU) + C(12, 0, 6, NU);
    const fiche = R(-22, -20, 44, 40, '#c93a40', `rx="8" ${ct(3)}`) + L('M-22 0q-60 0-80 40', '#1d2c3c', 10) + L('M22-8h18M22 8h18', '#c9d8e6', 7);
    const disque = (vide) => C(0, 0, 52, U('metal'), ct(4)) + C(0, 0, 36, vide ? '#0a1a27' : '#2c6a60') + C(0, 0, 9, '#c9d8e6') + (vide ? '' : L('M-22-12A26 26 0 0 1 8-24', VE, 6));
    const fichier = R(-30, -38, 60, 76, CR, `rx="6" ${ct(3)}`) + L('M-18-18h36M-18-4h36M-18 10h24', '#6a8296', 4);
    const sx = tel ? 110 : 250, mx = tel ? 370 : 710;
    return {
      html: ph(0, k.relance - 0.3, IN(W / 2, tel ? 130 : 108, k.marche, neon(0, 0, 'Est-ce que ça marche ?', tel ? 32 : 44, JA, { max: W - 30 }), 'stamp', { z: k.debranche })
          + IN(tel ? 90 : 200, tel ? 640 : 490, k.albert - 0.5, perso('albert', tel ? 220 : 270), 'gauche')
          + IN(tel ? 380 : 780, tel ? 430 : 330, k.marche, prise, 'pop') + mob('fiche', fiche)
          + IN(tel ? 300 : 560, tel ? 600 : 450, k.albert, barque(tel ? 170 : 200, 'en paiement') + G(0, -110, K(0, 0, 1.6, piece())), 'droite')
          + coup(W, H, tel ? 380 : 780, tel ? 420 : 320, k.debranche + 0.3, tel ? 260 : 220)
          + IN(W / 2, tel ? 150 : 120, k.debranche, chip(tel ? 'Il débranche,|en plein paiement' : 'Il débranche, en plein paiement', RG, 30), 'stamp'))
        /* autre machine */
        + ph(k.relance - 0.3, k.sdk - 0.3, G(sx, y, barque(tel ? 196 : 240, 'même machine')) + G(mx, y, barque(tel ? 196 : 240, 'autre machine'))
          + IN(mx, y - 96, k.relance, disque(true), 'drop') + IN(mx, tel ? 300 : 240, k.vide, chip('disque vide', VE, 26), 'pop')
          + IN(sx, y - 96, k.meme, disque(false), 'drop') + IN(sx, tel ? 300 : 240, k.meme + 0.4, chip(tel ? 'fichiers encore là' : 'les fichiers y sont encore', RG, tel ? 20 : 24), 'pop')
          + IN(sx + 66, y - 140, k.prouver, K(0, 0, 1.3, ko(28)), 'stamp') + IN(mx + 66, y - 140, k.prouver, K(0, 0, 1.3, ok(28)), 'stamp')
          + IN(W / 2, tel ? 130 : 108, k.relance, chip(tel ? 'Relancer sur|une autre machine' : 'Puis relancer sur une autre machine', CY, 28), 'drop', { z: k.prouver })
          + IN(W / 2, tel ? 130 : 108, k.prouver, chip('Sinon le test ne prouve rien', RG, tel ? 22 : 30), 'stamp'))
        /* SDK et Managed Agents */
        + ph(k.sdk - 0.3, null, G(tel ? 240 : 255, tel ? 260 : 270, pan(tel ? 440 : 420, tel ? 220 : 290, CY) + T(0, tel ? -70 : -100, 'Agent SDK', { s: 34, f: CY, w: 900 })
              + G(tel ? -130 : -110, tel ? 14 : 0, fichier) + T(tel ? 60 : 40, tel ? -6 : -14, 'un fichier chez toi', { s: 22, max: 240 }) + IN(tel ? 60 : 40, tel ? 40 : 40, k.toi, T(0, 0, 'à toi de le copier', { s: 22, f: JA, max: 240 }), 'rise'))
          + ph(k.managed - 0.3, null, G(tel ? 240 : 705, tel ? 496 : 270, pan(tel ? 440 : 420, tel ? 220 : 290, VI) + T(0, tel ? -70 : -100, 'Managed Agents', { s: 34, f: VI, w: 900 })
              + G(tel ? -140 : -130, tel ? 80 : 90, phare(tel ? 0.4 : 0.52, false)) + IN(tel ? 60 : 60, tel ? 0 : -10, k.gardee - 0.3, T(0, 0, 'la conversation|est gardée pour toi', { s: 22, max: 260 }), 'rise')))
          + IN(W / 2, tel ? 672 : 498, k.personne, ecriteau(tel ? 'Les paiements : à toi' : 'Les paiements : à toi de vérifier', tel ? 400 : 500, 28), 'drop')),
      tick(t, $) { const p = pr(t, k.debranche, 0.6, E.out); pose($, 'fiche', (tel ? 318 : 718) - p * (tel ? 50 : 90), (tel ? 430 : 330) + p * 30, 1, t > k.marche ? 1 : 0, -p * 22); },
    };
  };

  /* 9. Deux jours d'attente : on éteint, puis on revérifie. */
  plans['Pause de deux jours'] = ({ k, W, H, tel }) => {
    const y = tel ? 600 : 450;
    const jour = (nom, c) => pan(tel ? 150 : 170, 70, c) + T(0, 10, nom, { s: 30, f: c, w: 900 });
    return {
      html: ph(0, k.monde - 0.3, IN(tel ? W / 2 : 250, tel ? 120 : 130, k.remb, ecriteau('Rembourser 2 000 €', tel ? 340 : 340, 28), 'drop', { z: k.console })
          + IN(tel ? 390 : 750, y, k.leon, perso('leon', tel ? 190 : 240) + G(0, 4, plaque('Léon', '', 20)), 'droite')
          + IN(tel ? 330 : 700, tel ? 330 : 228, k.pasla, bulle(tel ? 'Pas là pendant|deux jours. Vous|touchez à rien.' : 'Je suis pas là pendant deux jours.|Vous touchez à rien.', JA, 'd', tel ? 20 : 22), 'pop', { z: k.console })
          + IN(tel ? 120 : 260, y + 10, k.leon, barque(tel ? 160 : 220) + G(0, -38, perso('robot', tel ? 130 : 160)), 'gauche')
          + mob('nuit', R(-10, -10, W + 20, H + 20, '#02060c'))
          + IN(W / 2, tel ? 120 : 108, k.console, chip(tel ? 'La console ne reste|pas allumée' : 'On ne laisse pas la console allumée', CR, tel ? 22 : 28), 'drop', { z: k.sauve })
          + IN(tel ? 130 : 200, tel ? 220 : 180, k.sauve, ecriteau('1. sauvegarder', tel ? 220 : 270, 26), 'gauche') + IN(tel ? 240 : 460, tel ? 300 : 260, k.eteint, ecriteau('2. éteindre', tel ? 220 : 270, 26), 'drop') + IN(tel ? 340 : 740, tel ? 370 : 175, k.reprend, ecriteau('3. reprendre', tel ? 220 : 270, 26), 'droite'))
        /* le monde a bougé */
        + ph(k.monde - 0.3, null, IN(W / 2, tel ? 120 : 108, k.monde, chip(tel ? 'En deux jours,|le monde a bougé' : 'En deux jours, le monde a bougé', JA, 28), 'stamp', { z: k.avant - 0.2 })
          + IN(tel ? 100 : 200, tel ? 230 : 200, k.monde, jour('Lundi', CY), 'gauche') + IN(tel ? 380 : 760, tel ? 230 : 200, k.monde + 0.4, jour('Mercredi', VI), 'droite')
          + DRAW(tel ? 'M185 230H292' : 'M296 200H664', JA, 6, k.monde + 0.6, 1.2)
          + IN(tel ? 240 : 480, y, k.client, barque(tel ? 150 : 200, 'le client') + G(0, -38, perso('client', tel ? 150 : 170)), 'rise')
          + IN(tel ? 120 : 220, tel ? 370 : 340, k.dates, chip(tel ? 'dates|changées ?' : 'Dates changées ?', RG, 26), 'pop')
          + IN(tel ? 350 : 730, tel ? 370 : 340, k.reception, chip(tel ? 'déjà remboursé|à la réception ?' : 'Déjà remboursé à la réception ?', RG, tel ? 22 : 24), 'pop')
          + IN(W / 2, tel ? 125 : 108, k.avant - 0.2, chip('Avant d’agir : revérifier les faits', VE, tel ? 21 : 30), 'stamp')
          + mob('loupe', C(0, 0, 44, CY, `fill-opacity=".16" stroke="#dfe9ee" stroke-width="9"`) + L('M30 30L66 66', '#d89b34', 16))
          + IN(W / 2, tel ? 690 : 515, k.lundi - 1.2, chip('L’accord portait sur lundi', CR, tel ? 22 : 24), 'rise')),
      tick(t, $) {
        vu($, 'nuit', 0.55 * pr(t, k.eteint, 0.6) * (1 - pr(t, k.reprend, 0.6)));
        const p = pr(t, k.verifie - 0.4, 2.2, E.io); pose($, 'loupe', lerp(tel ? 90 : 220, tel ? 380 : 720, p), tel ? 450 : 400, 1, t > k.verifie - 0.4 ? 1 : 0);
      },
    };
  };

  /* 10. La mise à jour : les anciennes parties gardent leurs règles. */
  plans['Le jeu se met à jour'] = ({ k, W, H, tel }) => {
    const y = tel ? 560 : 420;
    const bateau = (c) => F('M-18-8H18L10 6H-10Z', '#a8432f', `stroke="${O}" stroke-width="2"`) + L('M0-8V-34', '#dfe9ee', 3) + F('M2-34L18-14H2Z', c);
    const h = des(12), flotte = Array.from({ length: tel ? 30 : 40 }, (_, i) => { const col = tel ? 6 : 10; return [(tel ? 50 : 70) + (i % col) * (tel ? 76 : 90) + h() * 24, (tel ? 400 : 320) + Math.floor(i / col) * (tel ? 50 : 44) + h() * 12]; });
    const regles = (v, c) => pan(tel ? 190 : 230, 100, c) + T(0, -8, 'Consignes', { s: 22, f: CR }) + T(0, 30, v, { s: 30, f: c, w: 900 });
    return {
      html: ph(0, k.change - 0.3, IN(W / 2, tel ? 120 : 108, k.coupure, chip(tel ? 'Une coupure qu’on|provoque soi-même' : 'Une coupure qu’on provoque soi-même', CR, tel ? 24 : 28), 'drop', { z: k.maj })
          + IN(W / 2, tel ? 120 : 108, k.maj, chip('La mise à jour', JA, 34), 'stamp')
          + flotte.map(([x, yy], i) => IN(x, yy, k.deuxcents - 0.6 + i * 0.03, AMB('bob', 3, 2.4, bateau(CY), i * 0.13), 'pop')).join('')
          + IN(tel ? 80 : 130, tel ? 320 : 280, k.albert, perso('albert', tel ? 160 : 190), 'gauche')
          + IN(tel ? 320 : 510, tel ? 250 : 210, k.albert, regles('améliorées', JA), 'drop')
          + IN(tel ? 240 : 760, tel ? 680 : 220, k.deuxcents, chip('200 en cours', CY, 26), 'pop'))
        /* erreur 400, thinking */
        + ph(k.change - 0.3, k.commencee - 0.3, IN(W / 2, tel ? 120 : 108, k.change, chip(tel ? 'Changer les règles|en pleine partie ?' : 'Changer les règles en pleine partie ?', JA, 28), 'drop', { z: k.erreur })
          + IN(W / 2, tel ? 136 : 116, k.erreur, pan(tel ? 340 : 400, 90, RG) + neon(0, 14, 'Erreur 400', 46, RG), 'stamp', { z: k.thinking - 0.2 })
          + IN(W / 2, tel ? 200 : 180, k.refus, T(0, 0, 'certains modèles refusent', { s: 22, f: CR }), 'rise', { z: k.garde })
          + many(5, (i) => IN((tel ? 60 : 180) + i * (tel ? 90 : 150), (tel ? 640 : 460) + (i % 2) * 26, k.change - 0.3 + i * 0.12, AMB('bob', 5, 2.2, K(0, 0, 1.6, bateau(CY)), i * 0.2), 'rise'))
          + coup(W, H, W / 2, tel ? 540 : 420, k.erreur, tel ? 320 : 220)
          + IN(W / 2, tel ? 140 : 120, k.thinking - 0.2, terme('Thinking', 'le raisonnement, dans la conversation', VI, tel ? 420 : 480), 'stamp')
          + G(tel ? 240 : 280, tel ? 340 : 300, IN(0, 0, k.garde, pan(tel ? 300 : 320, 130, VI) + T(0, -26, 'Conversation', { s: 24, f: VI, w: 900 }) + [0, 1, 2].map((i) => R(-110, -6 + i * 20, 220 - i * 46, 10, '#7f93b8', 'rx="4"')).join(''), 'gauche'))
          + ph(k.attache - 0.3, null, DRAW(tel ? 'M240 406V474' : 'M440 300H560', JA, 9, k.attache - 0.3, 0.8, 'stroke-dasharray="14 8"') + IN(tel ? 240 : 680, tel ? 530 : 300, k.attache, regles('de départ', JA), 'droite') + IN(W / 2, tel ? 660 : 450, k.attache + 0.5, chip('Attaché aux consignes de départ', JA, tel ? 22 : 26), 'pop')))
        /* drain */
        + ph(k.commencee - 0.3, k.degat - 0.3, IN(W / 2, tel ? 120 : 108, k.commencee, chip(tel ? 'Partie commencée :|ses règles' : 'Une partie commencée garde ses règles', CY, tel ? 24 : 28), 'drop', { z: k.sage })
          + G(tel ? 125 : 240, tel ? 260 : 220, IN(0, 0, k.commencee, regles('anciennes', CY), 'drop')) + G(tel ? 355 : 720, tel ? 260 : 220, IN(0, 0, k.nouvelles, regles('nouvelles', VE), 'drop'))
          + many(4, (i) => mob('an' + i, K(0, 0, 1.6, bateau(CY)))) + many(4, (i) => mob('nv' + i, K(0, 0, 1.6, bateau(VE))))
          + IN(W / 2, tel ? 130 : 110, k.drain, terme('Drain', 'laisser finir les anciennes', CY, tel ? 380 : 440), 'stamp')
          + IN(W / 2, tel ? 690 : 510, k.sage, chip('Le plus sage', VE, 26), 'rise'))
        /* résumer, rouvrir */
        + ph(k.degat - 0.3, null, IN(W / 2, tel ? 125 : 108, k.degat, chip(tel ? 'Anciennes règles :|elles font du dégât ?' : 'Et si les anciennes règles font du dégât ?', RG, tel ? 22 : 28), 'drop', { z: k.attend })
          + IN(W / 2, tel ? 125 : 108, k.attend, chip('On n’attend pas', RG, 34), 'stamp')
          + [['finir l’étape', CY, k.etape], ['résumer', JA, k.etape + 1.2], ['nouvelle partie', VE, k.nouvelle - 0.4]].map(([txt, c, a], i) => { const x = tel ? 240 : 190 + i * 290, yy = tel ? 260 + i * 150 : 300; return IN(x, yy, a, pan(tel ? 300 : 240, 104, c) + T(0, 10, txt, { s: 28, f: c, w: 900, max: tel ? 270 : 210 }), 'drop') + (i ? IN(tel ? x : x - 145, tel ? yy - 75 : yy, a, F(tel ? 'M-18-12H18L0 14Z' : 'M-12-18V18L14 0Z', JA, ct(3)), 'pop') : ''); }).join('')),
      tick(t, $) {
        for (let i = 0; i < 4; i++) {
          const a = pr(t, k.drain - 0.4 + i * 0.4, 3, E.io); pose($, 'an' + i, lerp((tel ? 60 : 130) + i * (tel ? 44 : 76), tel ? -60 : -80, a), y + (i % 2) * 40, 1.6, t > k.commencee + i * 0.2 ? 1 : 0);
          const b = pr(t, k.nouvelles + i * 0.35, 1.6, E.out); pose($, 'nv' + i, lerp(W + 80, (tel ? 290 : 590) + i * (tel ? 50 : 90), b), y + ((i + 1) % 2) * 40 + Math.sin(t * 2 + i) * 3, 1.6, t > k.nouvelles + i * 0.35 ? 1 : 0);
        }
      },
    };
  };

  /* 11. Quatre-vingts balises : on les liste, puis on les allume une par une. */
  plans['Un jeu de quatre-vingts niveaux'] = ({ k, W, H, tel }) => {
    const col = tel ? 10 : 20, dx = tel ? 44 : 42, dy = tel ? 38 : 46;
    const grille = (y0) => (i) => [(W - (col - 1) * dx) / 2 + (i % col) * dx, y0 + Math.floor(i / col) * dy];
    const pos = grille(tel ? 240 : 200);
    const etapes = [['vérifier', CY, k.demarre], ['construire', JA, k.construit], ['tester', VI, k.teste], ['cocher', VE, k.coche], ['sauvegarder', '#ffb067', k.sauve]];
    const titre = (txt, c, a, z) => IN(W / 2, tel ? 120 : 108, a, chip(txt, c, tel ? 22 : 30), 'stamp', z == null ? {} : { z });
    return {
      html: titre(tel ? 'Trop grand pour|une seule partie' : 'Le travail ne tient pas dans une seule partie', CR, k.dernier, k.site)
        + titre(tel ? 'Un site :|80 fonctions' : 'Un nouveau site : 80 fonctions', JA, k.site, k.continue)
        + titre('« Continue » : tout d’un coup', RG, k.continue, k.code) + titre(tel ? 'Beaucoup de code :|« c’est fini ! »' : 'Beaucoup de code : « c’est fini ! »', RG, k.code, k.premiere)
        + titre(tel ? 'La 1re session|ne construit rien' : 'Une première session ne construit rien', CY, k.premiere, k.init - 0.4)
        + ph(0, k.init - 0.4, IN(W / 2, tel ? 470 : 390, k.dernier - 0.2, barque(240) + G(0, -40, perso('robot', tel ? 140 : 150)), 'rise', { z: k.fonctions })
          + ph(k.fonctions - 0.3, null, many(80, (i) => { const [x, y] = pos(i); return IN(x, y, k.fonctions - 0.3 + i * 0.012, feu('#3a5061') + mob('x' + i, C(0, -8, 16, U('lueur-r')) + feu(RG)), 'pop'); }))
          + IN(W / 2, tel ? 650 : 480, k.coup, chip('La fenêtre se remplit au milieu', RG, tel ? 21 : 26), 'pop', { z: k.code })
          + IN(W / 2, tel ? 650 : 480, k.fini, chip('Rien ne dit ce qui manque', JA, tel ? 22 : 26), 'pop', { z: k.premiere })
          + IN(W / 2, tel ? 650 : 480, k.terrain, chip('Elle prépare le terrain', VE, 26), 'rise'))
        /* initializer : la liste */
        + ph(k.init - 0.4, k.niveau - 0.4, IN(W / 2, tel ? 140 : 120, k.init, terme('Initializer', 'la session qui prépare', JA, tel ? 380 : 440), 'stamp')
          + IN(W / 2, tel ? 450 : 350, k.liste, livre(tel ? 420 : 640, tel ? 350 : 270), 'rise')
          + G(W / 2, tel ? 450 : 350, [1, 2, 3, 4].map((v, i) => IN(tel ? 0 : i < 2 ? -160 : 160, tel ? -126 + i * 62 : -74 + (i % 2) * 70, k.liste + 0.4 + i * 0.35, T(tel ? -80 : -60, 7, i === 3 ? 'fonction 80' : `fonction ${v}`, { s: 24, f: '#14283a', w: 800 }) + IN(tel ? 100 : 82, 0, k.pasencore + i * 0.15, R(-56, -18, 112, 36, '#dfe9ee', `rx="8" stroke="${RG}" stroke-width="3"`) + T(0, 7, 'pas encore', { s: 19, f: '#a01c3c' }), 'stamp'), 'gauche')).join(''))
          + IN(W / 2, tel ? 680 : 515, k.liste, chip('80 fonctions écrites', CY, 24), 'rise'))
        /* une fonction par session */
        + ph(k.niveau - 0.4, k.coupe - 0.5, IN(W / 2, tel ? 120 : 108, k.niveau, chip('Une session, un seul niveau', VE, tel ? 22 : 30), 'drop')
          + IN(tel ? 100 : 270, tel ? 690 : 470, k.niveau, barque(tel ? 130 : 180) + G(0, -34, perso('robot', tel ? 100 : 140)), 'gauche')
          + IN(tel ? 340 : 660, tel ? 680 : 470, k.niveau + 0.5, K(0, 0, tel ? 1.3 : 1.5, ph(0, k.coche, balise('?', false), 0.1) + ph(k.coche + 0.15, null, balise('✓', true))), 'rise')
          + etapes.map(([txt, c, a], i) => { const x = tel ? 240 : 100 + i * 190, y = tel ? 220 + i * 78 : 250; return IN(x, y, a - 0.2, pan(tel ? 300 : 170, 66, c) + T(0, 9, `${i + 1}. ${txt}`, { s: 24, f: c, w: 900, max: tel ? 270 : 156 }), tel ? 'gauche' : 'drop') + IN(x + (tel ? 150 : 70), y - 32, a + 0.6, ok(16), 'stamp'); }).join(''))
        + ph(k.coupe - 0.5, null, many(80, (i) => { const [x, y] = grille(tel ? 260 : 210)(i); return G(x, y, i < 23 ? C(0, -8, 18, U('lueur-v')) + feu(VE) : i === 23 ? mob('x24', C(0, -8, 22, U('lueur-r')) + feu(RG)) + mob('y24', feu('#3a5061')) : feu('#3a5061')); })
          + coup(W, H, grille(tel ? 260 : 210)(23)[0], grille(tel ? 260 : 210)(23)[1] - 14, k.coupe + 0.2, tel ? 240 : 190)
          + titre('Ça coupe au 24e', RG, k.coupe, k.gagnes - 0.5) + titre('23 fonctions gagnées', VE, k.gagnes - 0.5)
          + IN(W / 2, tel ? 640 : 480, k.gagnes, ecriteau('On perd au plus une fonction', tel ? 420 : 480, 28), 'drop')),
      tick(t, $) {
        const p = pr(t, k.coup - 0.5, 1.6, E.lin), q = t >= k.fini ? 0 : 1;
        for (let i = 0; i < 80; i++) vu($, 'x' + i, t >= k.coup - 0.5 && t < k.premiere && i < p * 80 && ((i * 7) % 5 < 3 || q === 0) ? 1 : 0);
        vu($, 'x24', t > k.coupe ? 1 : 0); vu($, 'y24', t > k.coupe ? 0 : 1);
      },
    };
  };

  /* 12. Trois carnets à ne pas mélanger. */
  plans['Trois carnets'] = ({ k, W, H, tel }) => {
    const pos = tel ? [[240, 240], [240, 420], [240, 600]] : [[170, 300], [480, 300], [790, 300]];
    const w = tel ? 430 : 270, h = tel ? 160 : 300;
    const carnet = (i, titre, c, a, corps) => IN(pos[i][0], pos[i][1], a, livre(w, h) + R(-w / 2 + 10, -h / 2 + 12, w - 20, 42, c, `rx="8" ${ct(2.5)}`) + T(0, -h / 2 + 42, titre, { s: 26, f: NU, w: 900, max: w - 40 }) + corps, 'drop');
    const ly = tel ? -2 : -50;
    return {
      html: IN(W / 2, tel ? 112 : 108, k.fond, neon(0, 0, 'Trois carnets', tel ? 38 : 48, JA), 'stamp')
        + ph(0, k.conv - 0.2, many(3, (i) => IN(pos[i][0], pos[i][1], k.trois + i * 0.3, livre(tel ? 200 : 180, tel ? 110 : 150) + neon(0, 18, String(i + 1), 56, [CY, VE, VI][i]), 'rise')))
        + carnet(0, 'Conversation', CY, k.conv, T(0, ly, 'ce qu’on s’est dit', { s: 22, f: '#14283a' }) + many(3, (i) => mob('l' + i, R(-w / 2 + 40, ly + 24 + i * (tel ? 16 : 30), w - 80 - i * 30, 10, i === 1 ? '#c93a40' : '#8aa0b4', 'rx="4"')))
          + IN(0, tel ? 50 : 110, k.resume, T(0, 0, 'résumée : un détail se perd', { s: 19, f: '#a01c3c', max: w - 40 }), 'fade'))
        + carnet(1, 'Avancement', VE, k.avancement, T(0, ly, 'ce qui est fait', { s: 22, f: '#14283a' }) + IN(0, tel ? 36 : 6, k.code, T(0, 0, 'écrit par ton code', { s: 24, f: '#14684a', w: 900, max: w - 30 }), 'pop') + (tel ? '' : IN(0, 46, k.memoire - 0.6, T(0, 0, 'à chaque étape', { s: 22, f: '#14283a' }), 'rise')))
        + carnet(2, 'Mémoire', VI, k.memoire2, T(0, ly, 'les habitudes', { s: 22, f: '#14283a' }) + IN(0, tel ? 36 : 6, k.habitudes, T(0, 0, 'pour la semaine prochaine', { s: 22, f: '#4a3a8a', w: 800, max: w - 30 }), 'rise'))
        + mob('num', ecriteau('remboursement n° 23', tel ? 270 : 240, 22))
        + IN(pos[1][0] + (tel ? 180 : 100), pos[1][1] + (tel ? 50 : 120), k.deuxieme + 0.4, ok(26), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 3; i++) vu($, 'l' + i, i === 1 && t > k.detail ? 1 - pr(t, k.detail, 0.8) : 1);
        const p = pr(t, k.deuxieme - 0.6, 1, E.io), retour = pr(t, k.laisses, 0.9, E.io), s = pr(t, k.effacer - 0.3, 1, E.io);
        const dep = [pos[1][0], tel ? 330 : 500], c2 = [pos[1][0], pos[1][1] + (tel ? 62 : 116)], c1 = [pos[0][0], pos[0][1] + (tel ? 20 : 60)];
        let x = lerp(dep[0], c2[0], p), y = lerp(dep[1], c2[1], p);
        if (t >= k.laisses) { x = lerp(c2[0], c1[0], retour); y = lerp(c2[1], c1[1], retour); }
        pose($, 'num', x, y, 1 - 0.7 * s, t > k.numero - 0.2 ? 1 - s : 0, s * 40);
      },
    };
  };

  /* 13. Le défi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options;
    const textes = [['« Vérifie avant »,', 'dans le prompt'], ['Une machine', 'plus fiable'], ['Un numéro par projet,', 'contrôlé par l’outil']];
    const carte = (it, i) => {
      const w = tel ? 444 : 276, h = tel ? 92 : 170, x = tel ? 240 : 180 + i * 300, y = tel ? 390 + i * 108 : 374;
      return IN(x, y, it.a, pan(w, h, [CY, VI, JA][i]) + G(tel ? -180 : 0, tel ? 0 : -40, C(0, 0, 28, [CY, VI, JA][i], ct(3)) + T(0, 11, String(i + 1), { s: 32, f: NU, w: 900 })) + T(tel ? 10 : 0, tel ? -6 : 24, textes[i].join('|'), { s: tel ? 24 : 25, w: 800, max: tel ? 300 : 252 }), tel ? 'gauche' : 'drop')
        + IN(x + w / 2 - 22, y - h / 2 + 14, k.bonne, i === 2 ? ok(28) : ko(24), 'stamp');
    };
    return {
      html: ph(0, k.agent - 0.2, IN(W / 2, tel ? 220 : 180, k.toi, neon(0, 0, 'À toi', tel ? 60 : 72, JA), 'stamp') + IN(W / 2, tel ? 520 : 420, k.toi, balise('?', true, JA), 'rise'))
        + ph(k.agent - 0.2, null, IN(W / 2, tel ? 172 : 150, k.agent, pan(tel ? 444 : 760, tel ? 190 : 130, RG)
            + T(0, tel ? -56 : -24, 'Un agent crée des tickets : 180 projets', { s: tel ? 21 : 28, w: 800, max: tel ? 420 : 720 })
            + IN(0, tel ? 0 : 20, k.coupure, T(0, 0, tel ? 'Coupure : 31 tickets|en double' : 'Après une coupure : 31 tickets en double', { s: tel ? 26 : 30, f: '#ffc0c4', w: 900 }), 'fade')
            + IN(0, tel ? 74 : 52, k.conv, T(0, 0, 'la conversation a été restaurée', { s: 21, f: VE }), 'fade'), 'drop')
          + ph(k.tickets, items[0].a - 0.3, many(2, (i) => IN((tel ? 150 : 370) + i * (tel ? 180 : 220), tel ? 440 : 340, i ? k.doubles - 0.4 : k.tickets, R(-70, -45, 140, 90, CR, `rx="10" ${ct(3)}`) + T(0, -6, 'ticket', { s: 24, f: '#14283a', w: 900 }) + T(0, 26, 'même projet', { s: 19, f: '#a01c3c' }), 'drop')))
          + items.map(carte).join('')
          + ph(k.consigne, k.sauvee - 0.3, IN(W / 2, tel ? 306 : 250, k.consigne, chip(tel ? '1 : une consigne ne garantit rien' : 'La consigne aide un peu, sans rien garantir', CR, tel ? 20 : 22), 'pop', { z: k.machine }) + IN(W / 2, tel ? 306 : 250, k.machine, chip(tel ? '2 : elle coupera aussi' : 'Une machine plus fiable finira par couper aussi', CR, tel ? 20 : 22), 'pop'))
          + IN(W / 2, tel ? 306 : 250, k.sauvee - 0.2, chip(tel ? 'L’outil doit supporter 2 appels' : 'C’est l’outil qui doit supporter deux appels', VE, tel ? 21 : 26), 'stamp')
          + ph(k.bonne - 5, k.bonne, many(4, (i) => G(W / 2 - 66 + i * 44, tel ? 306 : 250, `<g data-id="pt${i}">${C(0, 0, 13, JA, ct(2.5))}</g>`)))),
      tick(t, $) { for (let i = 0; i < 4; i++) vu($, 'pt' + i, t > k.bonne - 4 + i ? 0.2 : 1); },
    };
  };

  /* 14. À retenir : les soixante feux verts, puis la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const col = tel ? 10 : 15, dx = tel ? 44 : 50, y0 = tel ? 300 : 220;
    const pos = (i) => [(W - (col - 1) * dx) / 2 + (i % col) * dx, y0 + Math.floor(i / col) * 46];
    const regle = [['Sauvegarde hors|de la machine', VE, k.sauvegarde, phare(0.32, false), 34], ['Vérifie le|monde réel', CY, k.verifie, C(-6, -6, 28, CY, `fill-opacity=".2" stroke="#dfe9ee" stroke-width="8"`) + L('M14 14l26 26', '#d89b34', 12), 0], ['Fais seulement|ce qui manque', JA, k.manque, K(0, 38, 0.7, balise('', true)), 0]];
    return {
      html: ph(0, k.retiens - 0.3, many(60, (i) => { const [x, y] = pos(i); return G(x, y, feu('#3a5061') + mob('v' + i, C(0, -8, 20, U('lueur-v')) + feu(VE))); })
          + coup(W, H, pos(22)[0], pos(22)[1] - 14, k.redemarre, tel ? 240 : 190)
          + IN(W / 2, tel ? 130 : 112, k.rappel, chip(tel ? 'Le serveur redémarre,|en pleine nuit' : 'Le serveur redémarre encore, en pleine nuit', RG, tel ? 24 : 28), 'drop', { z: k.matin })
          + IN(W / 2, tel ? 130 : 112, k.matin, chip('60 clients remboursés', VE, tel ? 26 : 32), 'stamp')
          + IN(W / 2, tel ? 640 : 490, k.une, ecriteau('Une seule fois', tel ? 300 : 340, 34), 'drop'))
        + ph(k.retiens - 0.3, null, IN(W / 2, tel ? 120 : 110, k.retiens, neon(0, 0, 'La règle', tel ? 46 : 56, JA), 'stamp')
          + regle.map(([txt, c, a, ico, dyi], i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 260 + i * 160 : 330; return IN(x, y, a, pan(tel ? 430 : 272, tel ? 140 : 260, c) + G(tel ? -144 : 0, (tel ? 6 : -30) + dyi, ico) + T(tel ? 56 : 0, tel ? -6 : 70, txt, { s: tel ? 25 : 27, w: 800, max: tel ? 280 : 250 }), tel ? 'gauche' : 'drop'); }).join('')),
      tick(t, $) { const a = k.rappel, b = k.matin + 1; for (let i = 0; i < 60; i++) { const q = i < 22 ? a + i * 0.06 : k.redemarre + 1.2 + (i - 22) * Math.max(0.02, (b - k.redemarre - 1.2) / 38); vu($, 'v' + i, t >= q ? 1 : 0); } },
    };
  };

  /* 15. Trois balises pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items;
    const courts = ['Fiabilité d’un service|Claude', 'Agents sans|surveillance', 'Contexte et mémoire|d’un agent long'];
    return {
      html: IN(W / 2, tel ? 120 : 110, 0, neon(0, 0, 'Pour aller plus loin', tel ? 36 : 48, JA, { max: W - 30 }), 'pop')
        + items.map((x, i) => {
          const w = tel ? 440 : 276, h = tel ? 134 : 280, px = tel ? 240 : 180 + i * 300, py = tel ? 250 + i * 160 : 340, c = [JA, VI, VE][i];
          return IN(px, py, 0.2 + i * 0.3, `<a href="#/m/${x.vers}">${pan(w, h, c)}${G(tel ? -160 : 0, tel ? 40 : -10, K(0, 0, tel ? 0.9 : 1, balise(i + 1, true, VE)))}${T(tel ? 50 : 0, tel ? -28 : 44, x.quoi, { s: 22, f: c, w: 800, max: tel ? 290 : 252 })}${T(tel ? 50 : 0, tel ? 10 : 80, courts[i], { s: tel ? 24 : 25, w: 900, max: tel ? 290 : 252 })}</a>`, tel ? 'gauche' : 'drop')
            + IN(px + w / 2 - 24, py - h / 2 + 8, x.a, ok(20), 'stamp');
        }).join(''),
    };
  };

  /* Le passage d'un plan au suivant : une lame traverse l'écran et découvre la scène. */
  const dessus = ({ W }) => ({ html: R(-10, -10, W + 20, 78, U('haut')) + '<g data-id="pass" opacity="0"></g>' });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const x = lerp(-140, W + 260, E.io(p));
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    if (g.dataset.f !== String(tel)) {
      g.dataset.f = String(tel);
      const creux = (d, c) => F(`M${d} -20${'q60 45 0 90t0 90'.repeat(Math.ceil(H / 180) + 1)}H${d - 60}V-20Z`, c);
      g.innerHTML = creux(24, '#2c6a78') + creux(0, '#14404f') + L(`M24 -20${'q60 45 0 90t0 90'.repeat(Math.ceil(H / 180) + 1)}`, '#e4f6fa', 6) + many(14, (i) => C(36 + (i % 4) * 11, 30 + i * (H / 14), 3 + (i % 3), '#e4f6fa', 'opacity=".8"'));
    }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = p < 0.95 ? 1 : (1 - p) * 20;
  }

  FM.films['execution-durable'] = { defs, fond, dessus, plans, passage, dur: 0.85 };
})();
