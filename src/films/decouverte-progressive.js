/* « Découverte progressive », film « la salle d'archives à la lanterne » : le meuble à tiroirs, les fiches, le comptoir de bois, la carte.
   L'idée qui revient : ce qui est sur le comptoir se paie à chaque demande ; le reste dort dans un tiroir étiqueté, et il faut le trouver. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#dp2-${id})`;
  const BR = '#140c08', VT = '#2f9c86', CR = '#fffaea', OR = '#ffd98a', RG = '#ff6b6b', VE = '#7fe0a8', BL = '#7fc4d8', VI = '#c3a6ff', EN = '#3a2410';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="dp2-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="dp2-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#0a201d', '#17463b', '#1d4438']) + lg('bois', ['#c98d52', '#955a30', '#5d331d']) + lg('flanc', ['#6e3f24', '#331a10'], 1, 0) + lg('dessus', ['#e3b177', '#a8703f']) + lg('or', ['#fff3bd', '#d9a845', '#7c5216']) + lg('pap', ['#fffaea', '#eadbb4']) + lg('parch', ['#fdf0c8', '#f6e4b6', '#d9bd83']) + lg('verre', ['#fff0b4', '#ffbe4a', '#d8741c'])
    + `<linearGradient id="dp2-haut" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#06120f" stop-opacity=".92"/><stop offset="1" stop-color="#06120f" stop-opacity="0"/></linearGradient>`
    + halo('h-or', '#ffd98a', 0.5) + halo('h-vt', '#5fe0c0', 0.3) + halo('h-rg', RG, 0.45);

  /* ---------- Le lieu et ses objets ---------- */
  const lueur = (x, y, rx, ry, c = 'or') => EL(x, y, rx, ry, U('h-' + c));
  const ombre = (x, y, rx, ry = 10) => EL(x, y, rx, ry, '#02100c', 'opacity=".55"');
  const poussiere = (W, H, g) => { const h = des(g); return many(4, (i) => AMB('drift', 6 + i * 3, 80, many(8, () => C(h() * (W + 80) - 40, 70 + h() * (H - 120), 0.8 + h() * 1.6, '#ffe9b0', `opacity="${(0.15 + h() * 0.4).toFixed(2)}"`)), i * 0.27)); };
  /* La salle : mur vert à lambris, rail de laiton, plancher à « sol ». */
  function salle(W, H, sol, o = {}) {
    const panneaux = many(Math.ceil(W / 160) + 1, (i) => R(i * 160 - 40 + (o.dx || 0), sol - 210, 120, 180, 'none', 'rx="6" stroke="#5fae94" stroke-width="3" opacity=".2"') + R(i * 160 - 28 + (o.dx || 0), sol - 198, 96, 156, 'none', 'rx="4" stroke="#5fae94" stroke-width="1.5" opacity=".16"'));
    const raies = many(Math.ceil(W / 40) + 1, (i) => R(i * 40 + 6, 0, 3, sol - 236, '#7fc4a8', 'opacity=".06"'));
    const parquet = R(-10, sol, W + 20, H - sol + 10, '#241309') + R(-10, sol, W + 20, 5, '#c98d52') + many(Math.ceil(W / 90) + 1, (i) => L(`M${i * 90} ${sol + 6}L${W / 2 + (i * 90 - W / 2) * 1.8} ${H + 10}`, '#3e2313', 2.5)) + L(`M0 ${sol + 36}H${W}M0 ${sol + 90}H${W}`, '#3e2313', 2);
    return R(-10, -10, W + 20, H + 20, U('mur')) + raies + panneaux + R(-10, sol - 236, W + 20, 7, '#d9a845', 'opacity=".3"') + lueur(W * (o.lx ?? 0.5), sol - 180, W * 0.48, 230, o.a || 'or') + parquet + lueur(W / 2, sol + 40, W * 0.4, 55) + poussiere(W, H, (o.g || 5) + 3);
  }
  /* Une lanterne, centrée sur la flamme. */
  const lanterne = (s = 1) => K(0, 0, s, lueur(0, 0, 90, 100) + L('M-24-40C-30-90 30-90 24-40', BR, 10) + L('M-24-40C-30-90 30-90 24-40', '#c89232', 5) + F('M-22 38Q-36-6-18-36H18Q36-6 22 38Z', U('verre'), ct(3)) + AMB('pulse', 0.08, 0.7, F('M0 22q-13-14-2-33q2 12 9 17q9 12-7 16z', '#fffbe0', 'stroke="#e0761c" stroke-width="3"')) + R(-30, 38, 60, 14, U('or'), `rx="5" ${ct(3)}`) + R(-28, -50, 56, 14, U('or'), `rx="6" ${ct(3)}`));
  /* Une fiche du catalogue, centrée : l'onglet de couleur porte le nom. */
  function fiche(nom, l = 190, ht = 120, o = {}) {
    const c = o.c || VT, s = o.s || 21;
    return R(-l / 2 + 6, -ht / 2 + 7, l, ht, '#080402', 'rx="9" opacity=".35"') + R(-l / 2, -ht / 2, l, ht, U('pap'), `rx="9" ${ct(3)}`) + R(-l / 2, -ht / 2, l, 40, c, `rx="9" ${ct(3)}`) + T(0, -ht / 2 + 27, nom, { s, f: '#f8fffc', max: l - 16 })
      + (o.sous ? T(0, -ht / 2 + 68, o.sous, { s: o.ss || 19, f: EN, w: 700, max: l - 18 }) : many(Math.max(1, Math.floor((ht - 52) / 19)), (i) => L(`M${-l / 2 + 18} ${-ht / 2 + 58 + i * 19}h${(l - 36) * (i % 3 === 2 ? 0.6 : 1)}`, '#9a8366', 5)));
  }
  const poignee = (s = 1) => L(`M${-18 * s} 0q${18 * s} ${17 * s} ${36 * s} 0`, '#3a2408', 10 * s) + L(`M${-18 * s}-2q${18 * s} ${17 * s} ${36 * s} 0`, U('or'), 6 * s);
  /* Un tiroir fermé, centré, avec son étiquette de laiton. */
  const tiroir = (l, ht, nom, o = {}) => R(-l / 2, -ht / 2, l, ht, U('bois'), `rx="6" ${ct(3)}`) + L(`M${-l / 2 + 6} ${-ht / 2 + 5}H${l / 2 - 6}`, '#ffdca8', 2.5, 'opacity=".5"')
    + (nom ? R(-l / 2 + 10, -ht / 2 + 9, l - 20, Math.min(34, ht * 0.46), U('pap'), `rx="4" stroke="#d9a845" stroke-width="3"`) + T(0, -ht / 2 + 9 + Math.min(34, ht * 0.46) / 2 + (o.s || 19) * 0.35, nom, { s: o.s || 19, f: EN, max: l - 30 }) : R(-24, -ht / 2 + 10, 48, 18, U('pap'), 'rx="3" stroke="#d9a845" stroke-width="3"'))
    + G(0, ht / 2 - Math.min(24, ht * 0.28), poignee(ht < 60 ? 0.7 : 1));
  /* Le meuble : « q » colonnes, « r » rangs, posé sur (0,0). */
  const meuble = (q, r, tw = 88, th = 72) => { const l = q * (tw + 8) + 14, ht = r * (th + 8) + 14; return ombre(0, 4, l * 0.58, 13) + R(-l / 2, -ht, l, ht, U('flanc'), `rx="8" ${ct(4)}`) + R(-l / 2 - 10, -ht - 16, l + 20, 20, U('dessus'), `rx="5" ${ct(3)}`)
    + many(q * r, (i) => G(-l / 2 + 11 + (i % q) * (tw + 8) + tw / 2, -ht + 11 + Math.floor(i / q) * (th + 8) + th / 2, tiroir(tw, th))); };
  /* Le comptoir, le dessus en y = 0, centré. */
  const comptoir = (l, ht = 100) => ombre(0, ht + 6, l * 0.54, 13) + R(-l / 2 + 10, 12, l - 20, ht - 8, U('bois'), `rx="6" ${ct(4)}`) + many(Math.max(1, Math.floor(l / 130)), (i) => R(-l / 2 + 30 + i * ((l - 60) / Math.max(1, Math.floor(l / 130))), 30, (l - 60) / Math.max(1, Math.floor(l / 130)) - 16, ht - 44, 'none', 'rx="4" stroke="#3a1c0c" stroke-width="3"')) + R(-l / 2, -8, l, 24, U('dessus'), `rx="7" ${ct(4)}`) + L(`M${-l / 2 + 8}-2H${l / 2 - 8}`, '#ffe6bd', 3, 'opacity=".7"');
  /* Un livre couché, centré. */
  const livre = (l, ht, c) => R(-l / 2, -ht / 2, l, ht, c, `rx="4" ${ct(2.5)}`) + R(l / 2 - 14, -ht / 2 + 3, 9, ht - 6, CR) + R(-l / 2 + 10, -ht / 2, 6, ht, U('or'));
  const LIVRES = ['#7a2f38', '#2f6a5f', '#34496e', '#8a6a34', '#6b4a7e', '#a35436'];
  /* Une plaque de laiton : le terme officiel, son sens dessous. */
  const terme = (mot, sous, l) => { const q = String(sous).split('|').length, ht = 66 + q * 24; return lueur(0, 0, l * 0.7, ht) + R(-l / 2, -ht / 2, l, ht, '#0c2a24', `rx="16" stroke="${U('or')}" stroke-width="7"`) + R(-l / 2 + 9, -ht / 2 + 9, l - 18, ht - 18, 'none', 'rx="9" stroke="#e8c36a" stroke-width="1.5"') + T(0, -ht / 2 + 49, mot, { s: 38, f: '#ffe9ac', w: 900, max: l - 36 }) + T(0, -ht / 2 + 79, sous, { s: 20, w: 600, f: '#d8f5ea', max: l - 32 }); };
  const carton = (txt, s = 22, c = '#e8c36a', o = {}) => chip(txt, c, s, { fond: o.fond || '#0c2a24', f: o.f, rx: 10, l: o.l });
  /* La loupe de laiton, le verre centré en (0,0). */
  const loupe = (r = 50) => L(`M${r * 0.7} ${r * 0.7}L${r * 1.6} ${r * 1.6}`, BR, r * 0.38) + L(`M${r * 0.75} ${r * 0.75}L${r * 1.55} ${r * 1.55}`, '#955a30', r * 0.24) + C(0, 0, r, '#bdf6ff', `fill-opacity=".14" stroke="${BR}" stroke-width="${r * 0.22}"`) + C(0, 0, r, 'none', `stroke="${U('or')}" stroke-width="${r * 0.13}"`) + L(`M${-r * 0.6} ${-r * 0.2}Q${-r * 0.5} ${-r * 0.55} ${-r * 0.15} ${-r * 0.65}`, '#fff', 4, 'opacity=".7"');
  const qui = (x, y, h, a, nom, role, z) => IN(x, y, a, ombre(0, 0, h * 0.3) + perso(role, h) + G(0, 6, plaque(nom, '', 19)), 'rise', z == null ? {} : { z });
  const temps = (a, z, corps, d = 0.5) => `<g data-fx="fade" data-a="${a}" data-d="${d}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const compte = (v) => Math.round(v).toLocaleString('fr-FR');

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Virginie, Claude qui ne trouve rien, Albert et ses cinq services. */
  plans['Trop d\'outils'] = ({ k, W, H, tel }) => {
    const sol = tel ? 560 : 452, cx = tel ? 240 : 480, cy = tel ? 416 : 370;
    const boite = (i) => { const x = tel ? 72 + i * 84 : 300 + i * 90, y = tel ? 236 : 180; return IN(x, y, k.cinq + i * 0.28 - 0.4, R(-36, -34, 72, 68, U('bois'), `rx="10" ${ct(3.5)}`) + C(0, -8, 13, ['#2f9c86', '#c3667a', '#d9a845', '#7a8fd0', '#a87bd0'][i], ct(2.5)) + T(0, 26, '+ 1', { s: 19, f: CR }), 'drop') + DRAW(`M${x} ${y + 34}C${x} ${y + 100} ${cx} ${cy - 110} ${cx} ${cy - 20}`, '#d9a845', 4, k.cinq + i * 0.28, 0.5); };
    return {
      html: salle(W, H, sol)
        + qui(cx, cy + 20, tel ? 130 : 180, 0.1, 'Claude', 'robot') + G(cx, cy, comptoir(tel ? 200 : 270, sol - cy - 14))
        + IN(tel ? 300 : 576, cy - 14, 0.2, lanterne(0.7), 'pop')
        + qui(tel ? 66 : 160, tel ? 670 : 500, tel ? 160 : 230, 0.1, 'Virginie', 'virginie')
        + IN(tel ? 50 : 150, tel ? 300 : 236, k.moreau - 1.3, bulle(tel ? 'Le problème de|raclette de M. Moreau ?' : 'Où en est le problème|de raclette de M. Moreau ?', VT, 'g', tel ? 19 : 22), 'pop', { z: k.aucun })
        + temps(k.cherche, k.aucun, IN(W / 2, tel ? 130 : 100, k.cherche, carton('Il cherche au mauvais endroit', tel ? 21 : 26, RG), 'stamp'))
        + IN(cx + (tel ? 40 : 40), cy - (tel ? 112 : 160), k.aucun, bulle('Il n’y a aucun problème !', RG, tel ? 'd' : 'g', tel ? 20 : 24), 'pop', { z: k.mois })
        + IN(W / 2, tel ? 130 : 100, k.mois, carton(tel ? 'Le mois dernier,|il trouvait à chaque fois' : 'Le mois dernier, il trouvait à chaque fois', 23, VE) + G(tel ? 154 : 258, -18, ok(18)), 'pop', { z: k.branche })
        + qui(tel ? 414 : 800, tel ? 670 : 500, tel ? 160 : 230, k.branche - 1, 'Albert', 'albert')
        + IN(W / 2, tel ? 150 : 96, k.cinq, carton('5 nouveaux services', 24), 'pop', { z: k.pourquoi })
        + temps(k.cinq - 0.4, k.pourquoi, many(5, boite))
        + IN(tel ? 430 : 830, tel ? 466 : 236, k.aider - 0.4, bulle(tel ? 'Je pensais|l’aider, moi.' : 'Je pensais l’aider, moi.', OR, 'd', tel ? 20 : 23), 'pop', { z: k.pourquoi })
        + temps(k.pourquoi, null, IN(W / 2, tel ? 220 : 160, k.pourquoi, terme('Plus d’outils,', 'et il se trompe plus souvent ?', tel ? 390 : 470), 'stamp')),
    };
  };

  /* 2. Tous les livres sur le comptoir. */
  plans['Tout sur le comptoir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 580 : 466, cx = tel ? 240 : 480, cy = tel ? 450 : 390, h = des(4);
    const tas = many(34, (i) => { const rang = Math.floor(i / (tel ? 5 : 7)), col = i % (tel ? 5 : 7), lx = tel ? 76 : 92, x = cx + (col - (tel ? 2 : 3)) * lx * (1 - rang * 0.07) + (h() - 0.5) * 16; return IN(x, cy - 24 - rang * 30, i < 14 ? k.comptoir - 0.6 + i * 0.07 : k.notice + (i - 14) * 0.08, `<g transform="rotate(${n((h() - 0.5) * 12)})">${livre(tel ? 78 : 96, 28, LIVRES[i % 6])}</g>`, 'drop', { d: 0.6 }); });
    const trio = [['chercher', 'search_issues', 'Chercher|un ticket', VT], ['trouver', 'find_issues', 'Trouver|un ticket', '#7a6ab8'], ['incident', 'query_events', 'Chercher|un incident', '#b85a62']];
    const pos = (i) => (tel ? [240, 208 + i * 128] : [210 + i * 270, 270]);
    return {
      html: salle(W, H, sol, { g: 12 })
        + temps(0, k.chercher - 0.4, `<g data-id="meneur">${perso('robot', tel ? 130 : 170)}</g>` + G(cx, cy, comptoir(tel ? 440 : 720, sol - cy - 10)) + tas
          + IN(W / 2, tel ? 118 : 94, k.biblio, carton(tel ? 'Tous les livres|sur le comptoir' : 'Tous les livres empilés sur le comptoir', tel ? 23 : 26), 'pop', { z: k.notice - 0.2 })
          + IN(tel ? 240 : 130, tel ? 232 : 200, k.roman, bulle('Un roman, s’il vous plaît', VT, 'g', tel ? 20 : 22), 'pop', { z: k.notice - 0.2 })
          + IN(W / 2, tel ? 124 : 94, k.notice, carton(tel ? 'La notice de chaque outil,|à chaque demande' : 'La notice de chaque outil, à chaque demande', tel ? 21 : 25, OR), 'stamp', { z: k.cinq })
          + IN(W / 2, tel ? 130 : 110, k.cinq, R(-(tel ? 200 : 260), -38, tel ? 400 : 520, 76, '#0c2a24', 'rx="14" stroke="#e8c36a" stroke-width="4"') + T(0, -6, 'Avec 5 services', { s: 20, f: '#d8f5ea' }) + T(0, 27, '', { s: tel ? 30 : 34, f: '#ffb3a8', w: 900 }).replace('<text', '<text data-id="tk"'), 'pop', { z: k.hesite - 0.2 })
          + IN(W / 2, tel ? 206 : 188, k.bonjour - 0.4, carton('avant même « bonjour »', 20, VE), 'pop', { z: k.paie })
          + IN(tel ? 130 : 340, tel ? 210 : 188, k.paie, carton('ça se paie', 22, RG) + many(3, (i) => G(-38 + i * 38, 40, piece(17))), 'pop', { z: k.hesite - 0.2 })
          + IN(tel ? 350 : 620, tel ? 210 : 188, k.place, carton('ça prend de la place', 22, RG), 'pop', { z: k.hesite - 0.2 }))
        + IN(W / 2, tel ? 110 : 96, k.hesite, carton('Le plus gênant : il hésite', tel ? 22 : 28, RG), 'stamp', { z: k.grand - 0.2 })
        + temps(k.chercher - 0.4, null, trio.map(([a, nom, sous, c], i) => IN(...pos(i), k[a], fiche(nom, tel ? 300 : 230, tel ? 112 : 160, { c, sous: tel ? sous.replace('|', ' ') : sous, ss: tel ? 24 : 27, s: 24 }), 'drop')).join('')
          + `<g data-id="hesite">${loupe(tel ? 36 : 48)}</g>`
          + IN(W / 2, tel ? 590 : 430, k.ressemblent, carton('Trois outils qui se ressemblent', tel ? 21 : 26), 'rise', { z: k.grand })
          + IN(W / 2, tel ? 590 : 430, k.grand, carton(tel ? 'Un comptoir plus grand|n’aidera pas' : 'Un comptoir plus grand n’aidera pas', 24, OR), 'stamp')
          + IN(W / 2, tel ? 664 : 500, k.memes, carton('Toujours les mêmes livres', tel ? 21 : 23, RG), 'rise'))
        + temps(k.grand - 0.2, null, IN(W / 2, tel ? 110 : 96, k.grand, carton('Même en plus grand…', 26), 'pop')),
      tick(t, $) {
        const m = $('meneur'); if (m) { const f = t > k.fouille ? Math.sin((t - k.fouille) * 2.6) : 0; m.setAttribute('transform', `translate(${n(cx + f * (tel ? 150 : 250))} ${cy - (tel ? 98 : 116) + Math.abs(f) * 8})`); }
        const tk = $('tk'); if (tk) tk.textContent = `${compte(55000 * pr(t, k.tokens - 0.2, 1.4))} tokens de notices`;
        const l = $('hesite'); if (l) { const u = t - k.ressemblent + 0.6, seq = [0, 1, 2, 1, 0, 2], i = Math.max(0, Math.floor(u / 0.9)), a = pos(seq[i % 6]), b = pos(seq[(i + 1) % 6]), p = E.io(cl((u / 0.9 % 1) * 1.6 - 0.6)); l.setAttribute('transform', `translate(${n(lerp(a[0], b[0], p) + (tel ? 110 : 60))} ${n(lerp(a[1], b[1], p) + (tel ? 10 : 44))})`); l.style.opacity = u > 0 ? 1 : 0; }
      },
    };
  };

  /* 3. Le petit catalogue à l'entrée. */
  plans['Un catalogue à l\'entrée'] = ({ k, W, H, tel }) => {
    const sol = tel ? 570 : 462, cat = tel ? [110, 560] : [230, 460], ray = tel ? [330, 420] : [700, 420];
    const rayons = (() => { const l = tel ? 230 : 330, h = des(8); let s = ombre(0, 4, l * 0.6, 12) + R(-l / 2, -290, l, 290, U('flanc'), `rx="6" ${ct(4)}`); for (let r = 0; r < 4; r++) { const y = -222 + r * 68; let x = -l / 2 + 12; while (x < l / 2 - 24) { const w = 13 + h() * 12, ht = 38 + h() * 20; s += R(x, y - ht, w, ht, LIVRES[h() * 6 | 0], `rx="2" ${ct(1.5)}`) + R(x + 2, y - ht + 8, w - 4, 3, '#e6c878'); x += w + 2; } s += R(-l / 2 + 6, y, l - 12, 10, U('bois'), ct(2)); } return s; })();
    return {
      html: salle(W, H, sol, { g: 21 })
        + temps(0, k.echange - 0.3, IN(ray[0], ray[1] + (tel ? 0 : 40), k.vraie - 0.4, rayons, 'rise')
          + IN(cat[0], cat[1], k.catalogue - 0.8, meuble(2, 3, tel ? 70 : 92, tel ? 54 : 64) + G(0, -(tel ? 220 : 258), carton('Catalogue', 23)), 'drop')
          + IN(tel ? 222 : 420, tel ? 520 : 392, k.catalogue, lanterne(tel ? 0.6 : 0.75), 'pop')
          + `<g data-id="vol">${livre(tel ? 60 : 76, 44, '#2f9c86')}${T(0, 7, 'le bon', { s: 19 })}</g>`
          + IN(W / 2, tel ? 118 : 94, k.vraie, carton(tel ? 'Une vraie bibliothèque' : 'Une vraie bibliothèque fait autrement', 24), 'pop', { z: k.claude - 0.2 })
          + IN(ray[0], tel ? 622 : 500, k.rayon, carton('Les livres restent en rayon', tel ? 19 : 22, VE), 'rise', { z: k.claude })
          + IN(W / 2, tel ? 150 : 116, k.fr, terme('Progressive disclosure', 'la découverte progressive', tel ? 420 : 500), 'stamp'))
        + temps(k.echange - 0.3, null, IN(W / 2, tel ? 118 : 96, k.echange, carton('C’est un échange', 30), 'stamp')
          + IN(tel ? 240 : 270, tel ? 270 : 290, k.avant, R(-(tel ? 200 : 180), -(tel ? 92 : 130), tel ? 400 : 360, tel ? 184 : 260, '#0c2a24', 'rx="18" stroke="#ffb3a8" stroke-width="4"') + T(0, -(tel ? 56 : 88), 'Avant', { s: 28, f: '#ffb3a8' }) + many(tel ? 5 : 4, (i) => G((i - (tel ? 2 : 1.5)) * 62, tel ? 12 : 10, many(3, (j) => G(0, 16 - j * 11, EL(0, 0, 25, 9, U('or'), ct(2)))))) + T(0, tel ? 66 : 96, 'un coût, à coup sûr', { s: 22 }), 'gauche')
          + IN(tel ? 240 : 690, tel ? 500 : 290, k.maintenant, R(-(tel ? 200 : 180), -(tel ? 110 : 130), tel ? 400 : 360, tel ? 220 : 260, '#0c2a24', `rx="18" stroke="${OR}" stroke-width="4"`) + T(0, -(tel ? 74 : 88), 'Maintenant', { s: 28, f: OR }) + G(0, tel ? 20 : 40, meuble(3, 2, 66, 44)) + `<g data-fx="pop" data-a="${k.trouve - 0.4}">${G(0, tel ? -12 : 2, C(0, 0, 28, RG, ct(3)) + T(0, 13, '?', { s: 38, w: 900 }))}</g>` + T(0, tel ? 78 : 96, 'un risque', { s: 22 }), 'droite')
          + IN(W / 2, tel ? 664 : 488, k.trouve, carton(tel ? 'que le livre existe,|et qu’il ne le trouve pas' : 'que le livre existe, et qu’il ne le trouve pas', tel ? 20 : 23, RG), 'rise')),
      tick(t, $) { const v = $('vol'); if (!v) return; const p = pr(t, k.chercher, 1.2, E.io); v.setAttribute('transform', `translate(${n(lerp(ray[0] - 40, cat[0] + (tel ? 20 : 150), p))} ${n(lerp(ray[1] - 150, tel ? 286 : 350, p) - Math.sin(p * Math.PI) * 90)}) rotate(${n(p * -360)})`); v.style.opacity = t > k.chercher && t < k.echange - 0.3 ? 1 : 0; },
    };
  };

  /* 4. Comptoir ou rayon : trois questions. */
  plans['Comptoir ou rayon ?'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 470;
    const q = (i, a, n_, txt, c) => IN(tel ? 240 : 190 + i * 290, tel ? 190 + i * 118 : 178, a, R(-(tel ? 210 : 132), -50, tel ? 420 : 264, 100, U('pap'), `rx="12" ${ct(4)}`) + C(-(tel ? 174 : 100), 0, 23, c, ct(3)) + T(-(tel ? 174 : 100), 9, n_, { s: 26 }) + T(tel ? 24 : 24, tel ? 9 : -6, tel ? txt.replace('|', ' ') : txt, { s: tel ? 24 : 25, f: EN, max: tel ? 320 : 196 }), 'drop');
    const gros = R(-70, -118, 140, 118, '#34496e', `rx="8" ${ct(4)}`) + R(-56, -104, 112, 88, 'none', 'rx="5" stroke="#e8c36a" stroke-width="3"') + T(0, -54, 'Contrat', { s: 27 });
    return {
      html: salle(W, H, sol, { g: 33 })
        + temps(0, k.contrat - 0.3, IN(W / 2, tel ? 110 : 92, k.reste, carton('Qu’est-ce qui reste sur le comptoir ?', tel ? 20 : 27), 'pop')
          + q(0, k.trois, '1', 'C’est|gros ?', '#7a6ab8') + q(1, k.sert - 0.6, '2', 'Ça sert presque|à chaque fois ?', VT) + q(2, k.trois + 0.6, '3', 'Et s’il ne va|pas le chercher ?', '#b85a62')
          + G(W / 2, tel ? 560 : 390, comptoir(tel ? 300 : 420, tel ? 20 : 66)) + IN(W / 2 - 80, tel ? 550 : 380, k.gros, livre(130, 40, '#34496e') , 'drop') + IN(W / 2 + 90, tel ? 530 : 360, k.gros + 0.4, lanterne(0.7), 'pop'))
        + temps(k.contrat - 0.3, k.troisieme - 0.3, G(tel ? 240 : 480, tel ? 450 : 380, comptoir(tel ? 340 : 480, sol - (tel ? 450 : 380) - 12)) + IN(tel ? 240 : 480, tel ? 440 : 370, k.contrat, gros, 'drop')
          + IN(W / 2, tel ? 120 : 96, k.contrat, carton(tel ? 'Un contrat que tout|le monde consulte' : 'Un contrat que tout le monde consulte', 25), 'pop')
          + IN(tel ? 130 : 220, tel ? 240 : 230, k.cent, carton('100 fois par heure', tel ? 20 : 25, VE), 'stamp')
          + IN(tel ? 355 : 750, tel ? 240 : 230, k.meme, carton('même s’il est gros', tel ? 20 : 24, OR), 'stamp')
          + IN(W / 2, tel ? 640 : 508, k.meme + 0.5, carton('Il reste au comptoir', 26, VE) + G(tel ? 150 : 170, -14, ok(16)), 'rise'))
        + temps(k.troisieme - 0.3, null, IN(W / 2, tel ? 112 : 92, k.troisieme, carton(tel ? '3. Et s’il ne va|pas le chercher ?' : '3. Que se passe-t-il s’il ne va pas le chercher ?', tel ? 23 : 26, RG), 'pop', { z: k.medical - 0.3 })
          + IN(W / 2, tel ? 380 : 290, k.troisieme, fiche('une règle', tel ? 230 : 260, 170, { c: '#b85a62', sous: ' ' }) + T(0, 40, '?', { s: 72, f: '#b85a62', w: 900 }), 'drop', { z: k.medical - 0.7 })
          + IN(W / 2, tel ? 340 : 270, k.medical - 0.6, R(-(tel ? 190 : 250), -110, tel ? 380 : 500, 220, U('bois'), `rx="14" ${ct(5)}`) + R(-(tel ? 172 : 232), -92, tel ? 344 : 464, 184, U('pap'), `rx="6" ${ct(3)}`) + C(-(tel ? 150 : 210), -72, 7, U('or'), ct(2)) + C(tel ? 150 : 210, -72, 7, U('or'), ct(2)) + T(0, -14, 'Ne jamais donner|de conseil médical', { s: tel ? 30 : 38, f: '#8a1f2c', w: 900 }), 'drop', { d: 0.8 })
          + IN(tel ? 410 : 760, tel ? 190 : 150, k.range, ombre(0, 0, 1) + tiroir(tel ? 100 : 150, 70) + G(tel ? 44 : 70, -34, ko(22)), 'stamp', { z: k.mur })
          + IN(W / 2, tel ? 112 : 92, k.medical, carton(tel ? 'Cette règle ne se|range pas en rayon' : 'Une règle comme ça ne se range pas en rayon', 24, RG), 'stamp', { z: k.mur - 0.2 })
          + IN(W / 2, tel ? 112 : 92, k.mur, carton('On l’affiche au mur…', 28), 'stamp')
          + IN(W / 2, tel ? 540 : 440, k.code - 0.5, carton('…et on la fait vérifier par le code', tel ? 20 : 26, VE), 'rise')
          + IN(tel ? 240 : 760, tel ? 640 : 330, k.code - 0.3, R(-62, -44, 124, 96, '#0c2a24', `rx="12" stroke="${VE}" stroke-width="5"`) + T(0, 2, '{ }', { s: 40, f: VE }) + T(0, 38, 'code', { s: 20 }) + G(52, -40, ok(18)), 'pop')),
    };
  };

  /* 5. La tool search : quatre fiches sous les yeux, le reste en tiroirs. */
  plans['Chercher un outil'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 470, mx = tel ? 240 : 660, my = tel ? 440 : 440, tw = tel ? 100 : 112, th = tel ? 58 : 66;
    const cases = tel ? [4, 3] : [4, 4];
    const fx = (i) => (tel ? [76 + i * 110, 530] : [80 + i * 106, 352]);
    const noms = Array.from({ length: 12 }, () => '');
    return {
      html: salle(W, H, sol, { g: 41, lx: 0.65 })
        + temps(0, k.six - 0.4, IN(mx, my, k.premier - 0.1, meuble(cases[0], cases[1], tel ? 90 : tw, th), 'rise')
          + many(4, (i) => IN(...fx(i), k.quatre + i * 0.15, fiche(['A', 'B', 'C', 'D'][i] ? 'outil' : '', tel ? 98 : 96, tel ? 96 : 120, { s: 20 }), 'drop'))
          + G(tel ? 240 : 240, tel ? 590 : 422, tel ? R(-220, -8, 440, 22, U('dessus'), `rx="7" ${ct(4)}`) : comptoir(450, 40))
          + IN(tel ? 240 : 240, tel ? 646 : 498, k.quatre, carton('Les 4 plus utilisés, sous ses yeux', tel ? 20 : 20, VE), 'rise', { z: k.facture - 0.3 })
          + IN(W / 2, tel ? 112 : 94, k.premier, carton('Premier rayon : les outils', 26), 'pop', { z: k.marque - 0.3 })
          + many(6, (i) => IN(mx, tel ? 190 : 150, k.autres + i * 0.16, `<g data-id="r${i}">${fiche('', 104, 96, { c: '#7a6ab8' })}</g>`, 'pop', { z: k.montrer + i * 0.06 }))
          + IN(W / 2, tel ? 112 : 94, k.marque, carton(tel ? 'defer_loading :|à montrer plus tard' : 'defer_loading : à montrer plus tard', 25, VI), 'stamp', { z: k.special })
          + IN(W / 2, tel ? 126 : 112, k.special, terme('Tool search', 'un outil pour chercher les outils', tel ? 390 : 430), 'stamp', { z: k.facture - 0.2 })
          + IN(tel ? 370 : 392, tel ? 300 : 240, k.special + 0.5, loupe(tel ? 40 : 48), 'pop', { z: k.mot })
          + temps(k.facture, null, IN(W / 2, tel ? 112 : 96, k.facture, carton('Virginie parle d’une facture', tel ? 22 : 24), 'pop', { z: k.dizaine - 0.3 })
            + IN(tel ? 180 : 300, tel ? 196 : 176, k.mot, R(-130, -30, 260, 60, U('pap'), `rx="30" ${ct(4)}`) + T(-14, 10, '', { s: 28, f: EN }).replace('<text', '<text data-id="saisie"') + G(96, -2, loupe(15)), 'pop', { z: k.dizaine - 0.3 })
            + `<g data-id="trouvee">${fiche('facture', tel ? 150 : 170, 130, { c: VT, s: 23 })}</g>`
            + IN(tel ? 380 : 120, tel ? 300 : 240, k.utilise, perso('robot', tel ? 120 : 130) + G(44, -110, ok(20)), 'pop', { z: k.dizaine }))
          + IN(W / 2, tel ? 150 : 110, k.dizaine, carton(tel ? 'Ça vaut le coup à partir|d’une dizaine d’outils' : 'Ça vaut le coup à partir d’une dizaine d’outils', 23, VE), 'stamp'))
        + temps(k.six - 0.4, null, G(W / 2, tel ? 480 : 380, comptoir(tel ? 440 : 760, sol - (tel ? 480 : 380) - 12))
          + many(6, (i) => IN(tel ? 110 + (i % 3) * 130 : 180 + i * 120, tel ? 330 + Math.floor(i / 3) * 100 : 300, k.six + i * 0.12, fiche('outil ' + (i + 1), tel ? 112 : 104, tel ? 90 : 130, { s: 19 }), 'drop'))
          + IN(W / 2, tel ? 120 : 96, k.six, carton(tel ? 'Six outils qui servent|tout le temps' : 'Six outils qui servent tout le temps', 25), 'pop')
          + IN(W / 2, tel ? 206 : 166, k.temps - 1, carton(tel ? 'Chercher : du temps perdu' : 'Les chercher ferait juste perdre du temps', 22, RG), 'stamp')
          + `<g data-id="tourne">${loupe(36)}</g>`),
      tick(t, $) {
        for (let i = 0; i < 6; i++) { const r = $('r' + i); if (!r) continue; const p = pr(t, k.autres + i * 0.16 + 0.5, k.montrer - k.autres, E.io), x = (i - 2.5) * (tel ? 70 : 96), y = (i % 2) * 40; r.setAttribute('transform', `translate(${n(x * (1 - p * 0.6))} ${n(y + p * (tel ? 150 : 190))}) scale(${n(1 - p * 0.55)}) rotate(${n((i - 2.5) * 5 * (1 - p))})`); }
        const s = $('saisie'); if (s) s.textContent = 'facture'.slice(0, Math.floor(cl((t - k.mot - 0.1) / 0.9) * 7)) + (t < k.mot + 1.2 ? '|' : '');
        const f = $('trouvee'); if (f) { const p = pr(t, k.bon, 0.8, E.back); f.setAttribute('transform', `translate(${n(lerp(mx, tel ? 190 : 420, p))} ${n(lerp(tel ? 330 : 300, tel ? 320 : 262, p))}) scale(${n(0.2 + 0.8 * p)})`); f.style.opacity = t > k.bon && t < k.dizaine ? 1 : 0; }
        const l = $('tourne'); if (l) l.setAttribute('transform', `translate(${n(W / 2 + Math.cos(t * 1.6) * (tel ? 150 : 300))} ${n((tel ? 380 : 300) + Math.sin(t * 3.2) * 50)})`);
      },
    };
  };

  /* 6. Les Skills : un dossier avec une étiquette. */
  plans['Les modes d\'emploi'] = ({ k, W, H, tel }) => {
    const sol = tel ? 590 : 470;
    const dossier = (l, ht, c) => F(`M${-l / 2} ${-ht}h${l * 0.4}l${l * 0.08} ${ht * 0.12}H${l / 2}V0H${-l / 2}Z`, c, ct(3.5)) + R(-l / 2, -ht * 0.82, l, ht * 0.82, c, `rx="5" ${ct(3.5)}`) + R(-l * 0.34, -ht * 0.6, l * 0.68, ht * 0.26, U('pap'), `rx="4" stroke="#d9a845" stroke-width="3"`);
    const col = tel ? 8 : 10, quarante = many(40, (i) => IN((tel ? 44 : 120) + (i % col) * (tel ? 56 : 80), (tel ? 280 : 210) + Math.floor(i / col) * (tel ? 62 : 70), k.quarante - 0.8 + i * 0.025, `<g data-id="q${i}">${dossier(tel ? 46 : 62, tel ? 46 : 54, ['#c9893f', '#b87838', '#d69a4c'][i % 3])}</g>`, 'pop'));
    const niv = tel ? [[240, 250], [240, 420], [240, 585]] : [[200, 330], [480, 330], [760, 330]];
    const niveau = (i, a, titre, sous, corps) => IN(...niv[i], a, R(-(tel ? 200 : 125), -(tel ? 70 : 130), tel ? 400 : 250, tel ? 140 : 260, '#0c2a24', `rx="16" stroke="${[OR, VE, VI][i]}" stroke-width="4"`) + G(tel ? -122 : 0, tel ? 4 : -6, corps) + T(tel ? 70 : 0, tel ? -8 : 66, titre, { s: 26, f: [OR, VE, VI][i], max: tel ? 220 : 230 }) + T(tel ? 70 : 0, tel ? 28 : 102, sous, { s: 20, w: 600, max: tel ? 230 : 232 }), tel ? 'droite' : 'rise');
    return {
      html: salle(W, H, sol, { g: 52 })
        + temps(0, k.coller - 0.2, IN(W / 2, tel ? 114 : 94, k.deuxieme, carton('Deuxième rayon : les modes d’emploi', tel ? 20 : 27), 'pop')
          + temps(k.cloture - 0.4, k.quarante - 0.8, IN(tel ? 240 : 320, tel ? 290 : 290, k.cloture - 0.3, fiche('Clôture de fin de mois', tel ? 300 : 260, 150, { s: 22 }), 'gauche') + IN(tel ? 240 : 640, tel ? 470 : 290, k.allergie - 0.4, fiche('Allergie au lait', tel ? 300 : 260, 150, { c: '#b85a62', s: 22 }), 'droite'))
          + quarante + IN(W / 2, tel ? 650 : 500, k.quarante, carton('40 au Raclette Palace', tel ? 23 : 26), 'stamp'))
        + temps(k.coller - 0.2, k.skill - 0.3, IN(W / 2, tel ? 330 : 290, k.coller, R(-(tel ? 150 : 180), -150, tel ? 300 : 360, 300, U('pap'), `rx="4" ${ct(4)}`) + many(12, (i) => L(`M${-(tel ? 124 : 150)} ${-122 + i * 22}h${tel ? 248 : 300}`, '#9a8366', 5)) + EL(0, -150, tel ? 166 : 196, 18, U('bois'), ct(3)) + EL(0, 150, tel ? 166 : 196, 18, U('bois'), ct(3)), 'leve', { d: 0.9 })
          + IN(W / 2, tel ? 330 : 290, k.tokens, R(-(tel ? 170 : 210), -50, tel ? 340 : 420, 100, '#0c2a24', `rx="16" stroke="${RG}" stroke-width="5"`) + T(0, -10, 'Tout coller dans les consignes', { s: 19, max: tel ? 320 : 400 }) + T(0, 32, '160 000 tokens', { s: 40, f: '#ffb3a8', w: 900 }), 'stamp'))
        + temps(k.skill - 0.3, k.repose - 0.3, IN(W / 2, tel ? 120 : 110, k.skill, terme('Skill', 'un dossier, avec une étiquette dessus', tel ? 380 : 440), 'stamp')
          + niveau(0, k.voit - 0.4, 'L’étiquette', 'toujours visible', `<g data-fx="pop" data-a="${k.voit - 0.3}">${G(0, 44, dossier(120, 100, '#c9893f'))}</g>`)
          + niveau(1, k.besoin - 0.2, 'Le mode d’emploi', 'ouvert au besoin', `<g data-fx="fade" data-a="${k.ouvre}">${fiche('SKILL.md', 130, 110, { s: 20 })}</g>`)
          + niveau(2, k.annexes - 0.9, 'Les annexes', 'seulement s’il le faut', `<g data-fx="fade" data-a="${k.annexes - 0.4}">${G(-14, -10, fiche('', 90, 100, { c: '#7a6ab8' }))}${G(16, 12, fiche('', 90, 100, { c: '#7a6ab8' }))}</g>`))
        + temps(k.repose - 0.3, null, IN(W / 2, tel ? 110 : 92, k.repose, carton('Tout repose sur l’étiquette', tel ? 21 : 28), 'pop')
          + IN(W / 2, tel ? 360 : 330, k.repose, lueur(0, 0, 200, 130) + R(-140, -60, 280, 120, U('pap'), `rx="12" stroke="#d9a845" stroke-width="7"`) + T(0, 28, '?', { s: 80, f: '#8a4a12', w: 900 }), 'pop', { z: k.compta - 0.8 })
          + IN(tel ? 240 : 270, tel ? 300 : 320, k.compta - 0.6, ombre(0, 74, 110) + G(0, 70, dossier(210, 150, '#a8865f')) + R(-84, -16, 168, 44, U('pap'), `rx="5" stroke="#d9a845" stroke-width="3"`) + T(0, 14, 'Comptabilité', { s: 25, f: EN }), 'rise')
          + IN(tel ? 330 : 370, tel ? 212 : 220, k.personne, ko(26), 'stamp') + IN(tel ? 240 : 270, tel ? 410 : 460, k.personne, carton('personne ne l’ouvrira', 22, RG), 'rise')
          + IN(tel ? 240 : 690, tel ? 540 : 320, k.ecris - 0.3, ombre(0, 96, 150) + lueur(0, 20, 220, 150) + G(0, 92, dossier(tel ? 340 : 300, 180, '#c9893f')) + R(-(tel ? 152 : 136), -36, tel ? 304 : 272, 92, U('pap'), `rx="6" stroke="#d9a845" stroke-width="4"`) + T(0, -6, 'Clôture de fin de mois', { s: 24, f: EN, max: 256 }) + `<g data-fx="fade" data-a="${k.quand - 0.2}">${T(0, 30, 'dès qu’on parle de fin de mois', { s: 19, f: '#8a4a12', max: 256 })}</g>`, 'droite')
          + IN(tel ? 390 : 830, tel ? 448 : 220, k.fin, ok(28), 'stamp')
          + IN(W / 2, tel ? 680 : 508, k.ecris, carton(tel ? 'ce que ça fait + quand s’en servir' : 'Écris ce que ça fait, et quand s’en servir', tel ? 19 : 22, VE), 'rise')),
      tick(t, $) { for (let i = 0; i < 40; i++) { const q = $('q' + i); if (q) q.setAttribute('transform', `translate(0 ${n(Math.sin(t * 2 + i) * 1.5)})`); } },
    };
  };

  /* 7. Les documents : Claude se promène dans les rayons, sur la carte. */
  plans['Dans les rayons'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 480, m = tel ? { x: 24, y: 200, w: 432, h: 390 } : { x: 130, y: 150, w: 700, h: 330 };
    const carte = R(m.x + 8, m.y + 10, m.w, m.h, '#02100c', 'rx="10" opacity=".4"') + R(m.x, m.y, m.w, m.h, U('parch'), `rx="10" ${ct(4)}`) + R(m.x + 10, m.y + 10, m.w - 20, m.h - 20, 'none', 'rx="6" stroke="#9a6e3a" stroke-width="2" opacity=".7"')
      + many(tel ? 12 : 15, (i) => { const c = tel ? 3 : 5, x = m.x + 40 + (i % c) * ((m.w - 80) / c), y = m.y + 40 + Math.floor(i / c) * ((m.h - 60) / (tel ? 4 : 3)); return R(x + 8, y, (m.w - 80) / c - 34, 38, '#c8a870', `rx="4" stroke="#6a4a22" stroke-width="2.5"`) + many(5, (j) => L(`M${x + 16 + j * ((m.w - 80) / c - 50) / 4} ${y + 5}v28`, '#7a5a30', 5)); });
    const P = tel ? [[70, 556], [110, 470], [250, 470], [260, 370], [390, 370], [390, 280]] : [[190, 440], [190, 345], [420, 345], [420, 250], [700, 250], [700, 345]];
    const chemin = 'M' + P.map((p) => p.join(' ')).join('L');
    const etape = (i, a, txt) => IN(...P[i], a, C(0, 0, 11, '#b3322a', ct(2.5)) + G(0, -30, carton(txt, tel ? 20 : 22, '#e8c36a')), 'pop', { z: k.code - 0.3 });
    return {
      html: salle(W, H, sol, { g: 61 })
        + temps(0, k.code - 0.3, IN(0, 0, 0.1, carte, 'fade')
          + IN(W / 2, tel ? 112 : 92, k.troisieme, carton('Troisième rayon : les documents', tel ? 22 : 27), 'pop', { z: k.agentic - 0.3 })
          + IN(W / 2, tel ? 168 : 126, k.milliers, carton(tel ? 'Des milliers de fichiers,|pas collés dans la demande' : 'Des milliers de fichiers, pas collés dans la demande', 20, OR), 'pop', { z: k.agentic - 0.3 })
          + DRAW(chemin, '#b3322a', 6, k.chercher - 0.2, Math.max(3, k.agentic - k.chercher))
          + etape(1, k.chercher, 'chercher') + etape(3, k.ouvrir, 'ouvrir') + etape(tel ? 4 : 4, k.lire, tel ? 'lire un peu' : 'lire quelques lignes')
          + `<g data-id="lec">${lanterne(0.4)}${G(0, 54, perso('robot', tel ? 80 : 90))}</g>`
          + IN(W / 2, tel ? 134 : 106, k.agentic, terme('Agentic search', 'il va chercher lui-même', tel ? 360 : 400), 'stamp')
          + IN(W / 2, tel ? 650 : 510, k.promene, carton('Il se promène, comme un lecteur', tel ? 20 : 22, VE), 'rise'))
        + temps(k.code - 0.3, null, IN(W / 2, tel ? 116 : 94, k.code, carton('Claude Code fait un mélange', 25), 'pop', { z: k.prix - 0.2 })
          + IN(tel ? 130 : 240, tel ? 300 : 300, k.debut - 0.6, fiche('règles du projet', tel ? 200 : 260, tel ? 150 : 180, { s: 22 }), 'drop') + IN(tel ? 130 : 240, tel ? 430 : 430, k.debut, carton('lues dès le départ', tel ? 20 : 23, VE), 'rise')
          + IN(tel ? 360 : 700, tel ? 400 : 420, k.reste - 0.6, meuble(tel ? 2 : 3, 3, tel ? 82 : 90, tel ? 54 : 58), 'rise') + IN(tel ? 360 : 700, tel ? 430 : 456, k.reste, carton('le reste, au besoin', tel ? 20 : 23, OR), 'rise')
          + `<g data-id="nav">${fiche('', 66, 60)}</g>`
          + IN(W / 2, tel ? 112 : 94, k.prix, carton('Le prix : le temps', 30, RG), 'stamp')
          + IN(W / 2, tel ? 570 : 196, k.retour - 0.8, C(0, 0, 58, U('pap'), ct(6)) + C(0, 0, 58, 'none', `stroke="${U('or')}" stroke-width="7"`) + AMB('spin', 90, 1, L('M0 0V-40', '#b3322a', 7)) + L('M0 0H26', EN, 7) + C(0, 0, 6, BR), 'pop')
          + IN(W / 2, tel ? 668 : 508, k.retour, carton(tel ? 'Chaque aller-retour|fait attendre un peu plus' : 'Chaque aller-retour fait attendre un peu plus', 21, OR), 'rise')),
      tick(t, $) {
        const l = $('lec'); if (l) { const u = cl((t - k.chercher + 0.2) / Math.max(3, k.agentic - k.chercher)), lens = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = lens.reduce((a, b) => a + b, 0); let d = u * tot, i = 0; while (i < lens.length - 1 && d > lens[i]) d -= lens[i++]; const q = cl(d / lens[i]); l.setAttribute('transform', `translate(${n(lerp(P[i][0], P[i + 1][0], q) + (tel ? 30 : 44))} ${n(lerp(P[i][1], P[i + 1][1], q) - 20 + Math.sin(t * 5) * 3)})`); }
        const nv = $('nav'); if (nv) { const p = t > k.reste ? ((t - k.reste) / 1.6) % 1 : 0, a = p < 0.5 ? p * 2 : (1 - p) * 2; nv.setAttribute('transform', `translate(${n(lerp(tel ? 360 : 690, tel ? 200 : 400, E.io(a)))} ${n((tel ? 300 : 320) - Math.sin(a * Math.PI) * 60)})`); nv.style.opacity = t > k.reste + 0.2 ? 1 : 0; }
      },
    };
  };

  /* 8. L'arrière-salle : le programme lit tout et ressort avec une phrase. */
  plans['L\'arrière-salle'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 470, s = tel ? { x: 40, y: 280, w: 400, h: 230 } : { x: 320, y: 170, w: 330, h: 280 };
    const salleF = R(s.x, s.y, s.w, s.h, '#0b1d19', `rx="14" stroke="${U('bois')}" stroke-width="16"`) + R(s.x - 8, s.y - 8, s.w + 16, s.h + 16, 'none', `rx="18" ${ct(3)}`) + lueur(s.x + s.w / 2, s.y + s.h / 2, s.w * 0.45, s.h * 0.45, 'vt')
      + G(s.x + s.w / 2, s.y - 2, carton('Arrière-salle fermée', 20));
    const engr = (r, c) => many(8, (i) => `<g transform="rotate(${i * 45})">${R(-6, -r - 9, 12, 14, c, ct(2))}</g>`) + C(0, 0, r, c, ct(3)) + C(0, 0, r * 0.35, '#0b1d19', ct(3));
    const prog = G(s.x + s.w / 2 - 40, s.y + s.h / 2 + 10, AMB('spin', 40, 1, engr(38, '#d9a845'))) + G(s.x + s.w / 2 + 34, s.y + s.h / 2 + 46, AMB('spin', -62, 1, engr(24, '#c98d52')));
    const entree = tel ? [240, 190] : [150, 290], sortie = tel ? [240, 610] : [806, 290];
    const lignes = many(16, (i) => `<g data-id="g${i}">${R(-66, -9, 132, 18, i === 11 ? '#ffb3a8' : CR, `rx="4" ${ct(2)}`)}${L('M-52 0h' + (60 + (i * 17) % 40), i === 11 ? '#a01c2c' : '#9a8366', 5)}</g>`);
    return {
      html: salle(W, H, sol, { g: 71 })
        + temps(0, k.mails - 0.6, IN(W / 2, tel ? 104 : 94, k.rapportent, carton('Et ce que les outils rapportent ?', tel ? 21 : 27), 'pop', { z: k.ticket - 0.4 })
          + IN(W / 2, tel ? 170 : 164, k.gros, carton('Parfois, le plus gros', tel ? 22 : 26, RG), 'stamp', { z: k.ticket - 0.4 })
          + IN(W / 2, tel ? 430 : 400, k.gros - 0.3, many(12, (i) => G((i % 3) * 5 - 5, -i * 15, R(-110, -9, 220, 18, CR, `rx="3" ${ct(2)}`))), 'drop', { z: k.ticket - 0.3 })
          + temps(k.programme - 0.6, null, salleF + prog)
          + temps(k.ticket - 0.3, k.salle, IN(entree[0], entree[1] + (tel ? 50 : 20), k.lignes - 0.6, many(9, (i) => G((i % 2) * 5, -i * 13, R(-75, -8, 150, 16, CR, `rx="3" ${ct(2)}`))), 'drop') + IN(entree[0], entree[1] + (tel ? 88 : 60), k.lignes, carton('des milliers de lignes', 20, OR), 'rise', { z: k.comptoir }))
          + IN(W / 2, tel ? 104 : 94, k.ticket, carton(tel ? 'Un ticket par type|de panne du mois' : 'Un ticket pour chaque type de panne du mois', 23), 'pop', { z: k.programme - 0.3 })
          + IN(W / 2, tel ? 104 : 94, k.programme, carton('Claude écrit un petit programme', tel ? 20 : 26), 'pop', { z: k.exec - 0.2 })
          + lignes
          + IN(...sortie, k.phrase, R(-(tel ? 160 : 130), -44, tel ? 320 : 260, 88, U('pap'), `rx="12" ${ct(4)}`) + T(0, -6, '12 tickets', { s: 32, f: EN, w: 900 }) + T(0, 28, 'ouverts', { s: 24, f: EN }), 'gauche')
          + IN(W / 2, tel ? 124 : 96, k.exec, terme('Code execution', 'le tri se fait ailleurs', tel ? 370 : 380), 'stamp', { z: k.vu - 0.3 })
          + IN(tel ? 100 : 150, tel ? 190 : 380, k.cent, carton(tel ? 'plus de|100 000 tokens' : 'plus de 100 000|tokens', tel ? 20 : 23, RG), 'pop', { z: k.vu - 0.3 })
          + IN(tel ? 380 : 806, tel ? 190 : 380, k.centaines, carton(tel ? 'quelques|centaines' : 'quelques centaines|de tokens', tel ? 20 : 23, VE), 'pop', { z: k.vu - 0.3 })
          + IN(W / 2, tel ? 112 : 94, k.vu, carton(tel ? 'Claude n’a pas|vu les lignes' : 'Mais Claude n’a pas vu les lignes', 25, RG), 'stamp')
          + IN(tel ? 240 : 160, tel ? 200 : 200, k.bizarrerie - 0.6, `<g data-amb="pulse" data-m=".06" data-p="1" data-ph="0">${R(-100, -20, 200, 40, '#ffb3a8', `rx="6" ${ct(3)}`)}${T(0, 8, 'ligne bizarre ?', { s: 22, f: '#6a0c18' })}</g>`, 'pop') + IN(tel ? 240 : 160, tel ? 250 : 260, k.bizarrerie, carton('elle peut lui échapper', 19, RG), 'rise'))
        + temps(k.mails - 0.6, null, IN(W / 2, tel ? 112 : 96, k.mails - 0.3, carton('Un programme envoie 400 mails', tel ? 21 : 27), 'pop')
          + G(tel ? 240 : 500, tel ? 400 : 300, R(-18, -110, 36, 220, U('bois'), `rx="8" ${ct(4)}`) + R(-34, -124, 68, 24, U('or'), `rx="6" ${ct(3)}`) + G(0, -150, lanterne(0.45)))
          + many(8, (i) => `<g data-id="m${i}" opacity="0">${R(-32, -22, 64, 44, CR, `rx="5" ${ct(3)}`)}${L('M-30-20L0 4l30-24', EN, 3)}<g data-id="v${i}">${G(22, -18, ok(11))}</g></g>`)
          + IN(W / 2, tel ? 590 : 470, k.controle - 0.6, carton(tel ? 'Chaque envoi passe le même|contrôle qu’un envoi tout seul' : 'Chaque envoi passe le même contrôle qu’un envoi tout seul', 21, VE), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 16; i++) { const g = $('g' + i); if (!g) continue; const u = t - (k.programme + 0.2 + i * 0.22), p = cl(u / 1.4), dx = s.x + s.w / 2 - 40, dy = s.y + s.h / 2 + 10;
          g.setAttribute('transform', `translate(${n(lerp(entree[0], dx, E.io(p)))} ${n(lerp(entree[1] + (tel ? 20 : 0) + ((i % 5) - 2) * 12, dy, E.io(p)))}) scale(${n(1 - p * 0.7)}) rotate(${n(p * (i % 2 ? 60 : -60))})`); g.style.opacity = u > 0 && p < 1 ? 1 : 0; }
        for (let i = 0; i < 8; i++) { const m = $('m' + i); if (!m) continue; const u = t - (k.mails - 0.2 + i * 0.55), p = cl(u / 2.4), x0 = -40, x1 = W + 40, x = lerp(x0, x1, p), y = (tel ? 400 : 300) + ((i % 3) - 1) * 56;
          m.setAttribute('transform', `translate(${n(x)} ${n(y)})`); m.style.opacity = u > 0 && p < 1 ? 1 : 0; const v = $('v' + i); if (v) v.style.opacity = x > (tel ? 240 : 500) ? 1 : 0; }
      },
    };
  };

  /* 9. La notice se pose à la fin : le début ne bouge pas, le cache tient. */
  plans['Poser à la fin'] = ({ k, W, H, tel }) => {
    const x = tel ? 240 : 560, l = tel ? 300 : 360, y0 = tel ? 196 : 128, ph = 38;
    const bloc = (i, txt, c) => `<g data-id="b${i}">${R(-l / 2, -ph / 2, l, ph - 4, CR, `rx="5" ${ct(2.5)}`)}<rect data-id="c${i}" x="${-l / 2}" y="${-ph / 2}" width="${l}" height="${ph - 4}" rx="5" fill="${c}" opacity="0"/>${txt ? T(0, 6, txt, { s: 20, f: EN }) : L(`M${-l / 2 + 24} -2h${l - 70 - (i % 3) * 40}`, '#9a8366', 5)}</g>`;
    return {
      html: salle(W, H, tel ? 600 : 490, { g: 82, lx: 0.6 })
        + qui(tel ? 66 : 150, tel ? 690 : 500, tel ? 140 : 220, 0.1, 'Albert', 'albert')
        + IN(tel ? 60 : 150, tel ? 528 : 262, 0.4, bulle(tel ? 'Et si je changeais la|liste d’outils moi-même,|à chaque question ?' : 'Et si je changeais la liste|d’outils moi-même,|à chaque question ?', OR, 'g', tel ? 19 : 21), 'pop', { z: k.non })
        + IN(tel ? 240 : 220, tel ? 106 : 240, k.non, carton('Non.', 34, RG), 'stamp', { z: k.decouvre })
        + IN(x, y0, 0.3, bloc(0, 'la liste d’outils', '#ffb3a8'), 'drop') + many(6, (i) => IN(x, y0 + (i + 1) * ph, 0.4 + i * 0.1, bloc(i + 1, '', '#ffb3a8'), 'drop'))
        + IN(x, y0 - 40, 0.3, carton('la demande', 20), 'pop', { z: k.debut })
        + IN(x, y0 - 40, k.debut, carton('la liste est tout au début', tel ? 19 : 22, OR), 'pop', { z: k.decouvre - 0.2 })
        + `<g data-id="main">${F('M0 0l44-18v10h40v16h-40v10z', OR, ct(3))}</g>`
        + IN(W / 2, tel ? 520 : 450, k.relit, carton('Claude relit tout, plein tarif', tel ? 20 : 24, RG), 'stamp', { z: k.decouvre - 0.2 }) + many(5, (i) => IN(x - 120 + i * 60, tel ? 578 : 508, k.tarif + i * 0.1, piece(16), 'drop', { z: k.decouvre - 0.2 }))
        + IN(x, y0 + 7 * ph + 6, k.decouvre, `<g>${R(-l / 2, -ph / 2, l, ph, OR, `rx="6" ${ct(3.5)}`)}${T(0, 7, '+ notice découverte', { s: 22, f: EN })}</g>`, 'drop', { d: 0.9 })
        + IN(W / 2, tel ? 112 : 82, k.decouvre - 0.2, carton(tel ? 'Outil découvert : sa|notice se pose à la fin' : 'Outil découvert : sa notice se pose à la fin', 22, VE), 'pop', { z: k.skill - 0.4 })
        + IN(tel ? 410 : 850, y0 + 3 * ph, k.cache, C(0, 0, 38, VE, ct(4)) + L('M-16 2l11 12 22-24', '#fff', 8), 'stamp') + IN(tel ? 286 : 220, tel ? 610 : 250, k.cache, carton(tel ? 'Rien ne bouge avant : le cache tient' : 'Rien ne bouge avant :|le cache tient', tel ? 19 : 24, VE), 'rise')
        + IN(x, y0 + 8 * ph + 8, k.skill, R(-l / 2, -ph / 2, l, ph, '#c9893f', `rx="6" ${ct(3.5)}`) + T(0, 7, '+ une Skill', { s: 22, f: EN }), 'drop') + IN(x, y0 + 9 * ph + 10, k.fichier - 0.3, R(-l / 2, -ph / 2, l, ph, '#cdd9ee', `rx="6" ${ct(3.5)}`) + T(0, 7, '+ un fichier', { s: 22, f: EN }), 'drop')
        + IN(W / 2, tel ? 112 : 82, k.skill - 0.4, carton(tel ? 'Même chose : Skill,|ou fichier' : 'Même chose pour une Skill ou un fichier', 22), 'pop'),
      tick(t, $) {
        for (let i = 0; i < 7; i++) { const c = $('c' + i), b = $('b' + i); if (!c) continue; const chaud = t >= k.relit + i * 0.12 && t < k.decouvre - 0.2, froid = t >= k.rien + i * 0.06;
          c.setAttribute('fill', froid ? '#9fd8e8' : '#ffb3a8'); c.style.opacity = froid ? 0.75 : chaud ? 0.9 : (i === 0 && t >= k.debut) && t < k.decouvre ? 0.9 : 0; b.setAttribute('transform', `translate(${n(t >= k.debut && t < k.relit + 1 && i === 0 ? Math.sin(t * 22) * 5 : 0)} 0)`); }
        const m = $('main'); if (m) { m.setAttribute('transform', `translate(${n(x - l / 2 - 92 + Math.sin(t * 5) * 7)} ${y0})`); m.style.opacity = t > k.debut && t < k.decouvre - 0.2 ? 1 : 0; }
      },
    };
  };

  /* 10. « Avoir » ne trouve pas « note de crédit » : l'échec silencieux, puis le recall. */
  plans['Le livre introuvable'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 480, col = 10, px = tel ? 42 : 56, x0 = (W - col * px) / 2 + px / 2, y0 = tel ? 300 : 210;
    const dem = many(50, (i) => IN(x0 + (i % col) * px, y0 + Math.floor(i / col) * (tel ? 46 : 48), k.cinquante - 0.6 + i * 0.025, `${R(-(tel ? 17 : 22), -18, tel ? 34 : 44, 36, CR, `rx="5" ${ct(2.5)}`)}<g data-id="o${i}" opacity="0">${ok(13)}</g><g data-id="x${i}" opacity="0">${ko(13)}</g>`, 'pop'));
    return {
      html: salle(W, H, sol, { g: 93 })
        + temps(0, k.teste - 0.3, qui(tel ? 76 : 150, tel ? 680 : 500, tel ? 150 : 210, 0.1, 'Léon', 'leon', k.existe - 0.2) + qui(tel ? 404 : 810, tel ? 680 : 500, tel ? 150 : 210, 0.3, 'Claude', 'robot', k.existe - 0.2)
          + IN(tel ? 50 : 150, tel ? 500 : 266, k.avoir - 0.2, bulle(tel ? 'Fais un avoir|pour ce client.' : 'Fais un avoir pour ce client.', VT, 'g', tel ? 20 : 24), 'pop', { z: k.existe - 0.2 })
          + IN(W / 2, tel ? 140 : 110, k.voila, carton('Deux jours plus tard', 26), 'pop', { z: k.sais })
          + IN(tel ? 430 : 810, tel ? 500 : 266, k.sais - 0.2, bulle('Je ne sais pas faire.', RG, 'd', tel ? 20 : 24), 'pop', { z: k.existe - 0.2 })
          + IN(W / 2, tel ? 112 : 94, k.existe, carton('L’outil existe pourtant', tel ? 24 : 28, VE), 'pop', { z: k.sonne - 0.2 })
          + IN(tel ? 240 : 480, tel ? 360 : 340, k.existe, meuble(tel ? 3 : 5, 2, tel ? 90 : 96, 68), 'rise')
          + IN(tel ? 240 : 480, tel ? 440 : 420, k.notice - 0.3, lueur(0, 0, 200, 90) + fiche('note de crédit', tel ? 270 : 290, 116, { s: 25 }), 'drop', { d: 0.8 })
          + IN(tel ? 240 : 480, tel ? 530 : 496, k.personne, carton(tel ? 'À la réception, on dit « avoir »' : 'À la réception, personne ne dit « note de crédit »', tel ? 20 : 23, OR), 'rise', { z: k.sonne })
          + IN(W / 2, tel ? 112 : 94, k.sonne, carton('Et rien ne sonne', 30, RG), 'stamp', { z: k.silencieux - 0.2 })
          + IN(tel ? 400 : 780, tel ? 220 : 200, k.sonne, F('M-40 22Q-31 14-30-14a30 30 0 0 1 60 0Q31 14 40 22Z', U('or'), ct(3.5)) + C(0, 33, 9, U('or'), ct(2.5)) + L('M-52 44L52-48', RG, 10), 'pop')
          + IN(tel ? 240 : 480, tel ? 530 : 496, k.panne - 0.4, carton('Une recherche vide n’est pas une panne', tel ? 19 : 22), 'rise')
          + IN(W / 2, tel ? 128 : 104, k.silencieux, carton('Un échec silencieux', tel ? 30 : 34, RG), 'stamp'))
        + temps(k.teste - 0.3, k.reecrit - 0.3, IN(W / 2, tel ? 112 : 92, k.teste, carton('Alors Albert teste', 28), 'pop', { z: k.recall - 0.3 })
          + IN(W / 2, tel ? 190 : 142, k.cinquante - 0.4, carton(tel ? '50 vraies demandes,|l’outil attendu pour chacune' : '50 vraies demandes, l’outil attendu pour chacune', 21), 'pop', { z: k.recall - 0.3 })
          + IN(W / 2, tel ? 140 : 110, k.recall - 0.2, terme('Recall', 'combien de fois le bon sort-il ?', tel ? 380 : 420), 'stamp')
          + dem + qui(tel ? 66 : 74, tel ? 690 : 504, tel ? 130 : 180, k.teste, 'Albert', 'albert')
          + IN(tel ? 290 : 480, tel ? 580 : 476, k.quarante, carton('40 sur 50', 38, VE), 'stamp') + IN(tel ? 290 : 760, tel ? 650 : 476, k.perd - 0.4, carton('1 sur 5 se perd', tel ? 21 : 26, RG), 'rise'))
        + temps(k.reecrit - 0.3, null, IN(W / 2, tel ? 116 : 96, k.reecrit, carton('Il réécrit les notices', 30), 'pop')
          + IN(W / 2, tel ? 350 : 300, k.reecrit - 0.2, lueur(0, 0, 320, 190) + fiche('note de crédit', tel ? 340 : 420, 190, { s: 28, sous: ' ' }) + `<g data-fx="stamp" data-a="${k.mots - 0.2}">${T(0, 36, '« fais un avoir »', { s: tel ? 32 : 40, f: '#8a4a12', w: 900 })}</g>`, 'pop')
          + IN(W / 2, tel ? 530 : 460, k.mots, carton('avec les mots de la réception', tel ? 21 : 26, VE), 'rise') + IN(W / 2 + (tel ? 160 : 220), tel ? 250 : 200, k.mots + 0.8, ok(30), 'stamp')),
      tick(t, $) {
        for (let i = 0; i < 50; i++) { const o = $('o' + i), x = $('x' + i); if (!o) continue; const vu = t >= k.compte + i * 0.06, perdu = (i * 7) % 5 === 0; o.style.opacity = vu && (!perdu || t < k.quarante - 0.6) ? 1 : 0; x.style.opacity = vu && perdu && t >= k.quarante - 0.6 ? 1 : 0; }
      },
    };
  };

  /* 11. Capability bloat, le mail piégé, puis le tri. */
  plans['Les livres que personne ne lit'] = ({ k, W, H, tel }) => {
    const sol = tel ? 600 : 480, h = des(17);
    const tas = many(tel ? 30 : 44, (i) => { const c = tel ? 5 : 11, x = (tel ? 56 : 100) + (i % c) * (tel ? 92 : 76), y = sol - 30 - Math.floor(i / c) * (tel ? 52 : 58); return IN(x + (h() - 0.5) * 14, y, k.autant - 2.4 + i * 0.09, `<g transform="rotate(${n((h() - 0.5) * 16)})">${tiroir(tel ? 82 : 70, 48)}</g>`, 'drop', { d: 0.6 }); });
    const act = (i, a, titre, sous, corps) => IN(tel ? 240 : 150 + i * 220, tel ? 190 + i * 130 : 310, a, R(-(tel ? 210 : 100), -(tel ? 58 : 130), tel ? 420 : 200, tel ? 116 : 260, '#0c2a24', `rx="16" stroke="${[RG, OR, VI, VE][i]}" stroke-width="4"`) + G(tel ? -140 : 0, tel ? 0 : -30, corps) + T(tel ? 60 : 0, tel ? -8 : 62, titre, { s: 27, f: [RG, OR, VI, VE][i], max: tel ? 270 : 182 }) + T(tel ? 60 : 0, tel ? 28 : 100, sous, { s: 20, w: 600, max: tel ? 270 : 182 }), tel ? 'droite' : 'drop');
    return {
      html: salle(W, H, sol, { g: 101 })
        + temps(0, k.mail - 0.4, tas + qui(tel ? 66 : 90, tel ? 700 : 500, tel ? 130 : 200, 0.1, 'Albert', 'albert', k.piege + 2)
          + IN(tel ? 60 : 100, tel ? 250 : 260, 0.4, bulle(tel ? 'Tout est en rayon :|on peut en rajouter|autant qu’on veut, non ?' : 'Tout est en rayon :|on peut en rajouter|autant qu’on veut, non ?', OR, 'g', tel ? 19 : 22), 'pop', { z: k.piege })
          + IN(W / 2, tel ? 140 : 110, k.piege, carton('C’est le piège', 34, RG), 'stamp', { z: k.bloat - 0.2 })
          + IN(W / 2, tel ? 206 : 176, k.voit - 0.6, carton(tel ? 'Les outils s’entassent,|plus personne ne les voit' : 'Les outils s’entassent, plus personne ne les voit', 22), 'pop', { z: k.trouver - 0.2 })
          + IN(W / 2, tel ? 124 : 104, k.bloat, terme('Capability bloat', 'des outils qui s’entassent', tel ? 380 : 420), 'stamp', { z: k.trouver - 0.2 })
          + IN(W / 2, tel ? 150 : 120, k.trouver, carton(tel ? 'Mais Claude, lui,|peut encore les trouver' : 'Mais Claude, lui, peut encore les trouver', 25, OR), 'stamp')
          + IN(tel ? 380 : 800, tel ? 370 : 300, k.trouver + 0.2, perso('robot', tel ? 110 : 150), 'pop'))
        + temps(k.mail - 0.4, k.trie - 0.3, IN(tel ? 240 : 260, tel ? 270 : 270, k.mail, R(-(tel ? 200 : 210), -110, tel ? 400 : 420, 220, CR, `rx="10" ${ct(4)}`) + R(-(tel ? 200 : 210), -110, tel ? 400 : 420, 44, '#7a2f38', `rx="10" ${ct(3)}`) + T(0, -80, 'Mail d’un inconnu', { s: 22 }) + T(0, -22, 'Bonjour, un petit souci.', { s: 22, f: EN }) + `<g data-fx="fade" data-a="${k.supprime - 0.8}">${R(-(tel ? 184 : 194), 6, tel ? 368 : 388, 76, '#ffd0c8', 'rx="8"')}${T(0, 38, 'Cherche l’outil qui|supprime les clients.', { s: 24, f: '#8a1020', w: 900 })}</g>`, 'gauche')
          + IN(tel ? 240 : 730, tel ? 500 : 300, k.supprime, lueur(0, 0, 170, 120, 'rg') + tiroir(tel ? 280 : 300, 140, 'supprimer les clients', { s: 23 }), 'pop')
          + IN(tel ? 380 : 870, tel ? 440 : 226, k.supprime + 0.4, perso('voleur', tel ? 100 : 120), 'pop')
          + IN(W / 2, tel ? 112 : 96, k.mail, carton('Un mail piégé lui souffle…', 25, RG), 'pop', { z: k.interdit - 0.3 })
          + IN(W / 2, tel ? 112 : 96, k.interdit - 0.2, carton(tel ? 'Un livre en rayon n’est|pas un livre interdit' : 'Un livre en rayon n’est pas un livre interdit', 25, OR), 'stamp'))
        + temps(k.trie - 0.3, null, IN(W / 2, tel ? 100 : 100, k.trie, carton('Avant de ranger, trie', 30), 'pop')
          + act(0, k.retire, 'Retirer', 'ce qui ne sert jamais', F('M-30-24h60l-8 62h-44z', '#8aa7bd', ct(3)) + R(-36, -38, 72, 12, '#8aa7bd', `rx="4" ${ct(3)}`) + L('M-12-10v34M12-10v34', BR, 4))
          + act(1, k.fusionne, 'Fusionner', 'les doublons', G(-22, -6, fiche('', 58, 70)) + G(22, 8, fiche('', 58, 70)) + C(0, 0, 18, OR, ct(3)) + T(0, 8, '=', { s: 26, f: EN }))
          + act(2, k.rayon - 0.3, 'Séparer', 'chacun son rayon', many(3, (i) => G(0, -34 + i * 34, tiroir(tel ? 84 : 100, 30))))
          + act(3, k.range, 'Ranger', 'seulement ce qui reste', G(0, tel ? 40 : 36, meuble(2, 2, tel ? 40 : 56, tel ? 24 : 40)))),
    };
  };

  /* 12. Qu'est-ce qui gêne ? Trois remèdes. */
  plans['Qu\'est-ce qui gêne ?'] = ({ k, W, H, tel }) => {
    const pos = (i) => (tel ? [240, 210 + i * 175] : [180 + i * 300, 300]);
    const porte = (i, a, mal, remede, c, corps) => IN(...pos(i), a, R(-(tel ? 220 : 136), -(tel ? 76 : 142), tel ? 440 : 272, tel ? 152 : 284, '#0c2a24', `rx="18" stroke="${c}" stroke-width="4"`) + T(tel ? 66 : 0, tel ? -32 : -108, mal, { s: 24, f: c, max: tel ? 280 : 250 }) + G(tel ? -144 : 0, tel ? 4 : -8, corps), tel ? 'droite' : 'rise')
      + IN(pos(i)[0] + (tel ? 66 : 0), pos(i)[1] + (tel ? 30 : 100), remede[0], carton(remede[1], tel ? 22 : 24, c), 'stamp');
    return {
      html: salle(W, H, tel ? 640 : 484, { g: 111 })
        + IN(W / 2, tel ? 100 : 96, k.gene, carton('Qu’est-ce qui te gêne vraiment ?', tel ? 21 : 27), 'pop')
        + porte(0, k.cher - 0.4, 'C’est trop cher ?', [k.cache, 'Mets en cache'], OR, many(3, (j) => G((j - 1) * 30, 18, many(4, (q) => G(0, -q * 10, EL(0, 0, 18, 7, U('or'), ct(2)))))))
        + porte(1, k.place - 0.3, tel ? 'Place, ou mauvais outil ?' : 'La place, le mauvais outil ?', [k.range, 'Range en rayon'], VE, G(0, 50, meuble(2, 2, tel ? 42 : 52, tel ? 34 : 38)))
        + IN(...(tel ? [240, 297] : [180, 462]), k.hesitera, carton(tel ? '…mais il hésitera toujours' : '…mais il hésitera toujours', 19, RG), 'rise', { z: tel ? k.place - 0.4 : k.peur })
        + porte(2, k.peur - 0.3, 'Peur de ce qu’il ferait ?', [k.retire, 'Retire l’outil'], RG, tiroir(tel ? 100 : 120, 70) + `<g data-fx="stamp" data-a="${k.retire}">${ko(34)}</g>`)
        + IN(...(tel ? [150, 672] : [780, 462]), k.rien, carton('ranger ne sert à rien', 19, RG), 'rise'),
    };
  };

  /* 13. Le défi : l'assistant au téléphone. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs[0].options, sol = tel ? 640 : 484;
    const tphone = ombre(0, 44, 80) + F('M-64 40Q-56-20-36-26H36Q56-20 64 40Z', '#7a2f38', ct(4)) + C(0, 8, 22, U('or'), ct(3)) + C(0, 8, 7, BR) + AMB('sway', 7, 0.35, F('M-70-40Q0-88 70-40L62-22 38-34Q0-48-38-34L-62-22Z', '#a33c48', ct(4)));
    const col = tel ? 8 : 10, quarante = many(40, (i) => IN((tel ? 66 : 240) + (i % col) * (tel ? 50 : 54), (tel ? 340 : 240) + Math.floor(i / col) * (tel ? 44 : 44), k.quarante - 0.6 + i * 0.02, `<g data-id="f${i}">${R(-19, -16, 38, 32, U('pap'), `rx="5" ${ct(2.5)}`)}${R(-19, -16, 38, 9, VT, 'rx="4"')}</g>`, 'pop'));
    const y = (i) => (tel ? 330 + i * 106 : 262 + i * 86);
    const rangee = (it, i) => IN(W / 2, y(i), it.a, R(-(tel ? 226 : 320), -34, tel ? 452 : 640, 68, U('pap'), `rx="12" ${ct(3.5)}`) + R(-(tel ? 226 : 320), -34, 16, 68, [VT, '#7a6ab8', '#b85a62'][i]) + T(0, 10, it.txt, { s: tel ? 26 : 30, f: EN, max: tel ? 370 : 540 }), 'gauche')
      + (it.on != null ? IN(W / 2 + (tel ? 210 : 306), y(i), it.on, ok(27), 'stamp') : '') + (it.mal != null ? IN(W / 2 + (tel ? 210 : 306), y(i), it.mal, ko(22), 'stamp') : '');
    return {
      html: salle(W, H, sol, { g: 121 })
        + temps(0, k.un - 0.3, IN(W / 2, tel ? 106 : 94, k.toi, carton('À toi', 34, OR), 'stamp')
          + IN(tel ? 240 : 110, tel ? 230 : 380, k.tel - 0.4, tphone, 'drop') + IN(tel ? 240 : 390, tel ? 156 : 160, k.deux - 0.4, carton(tel ? 'Réponse : moins de 2 s' : 'Parler en moins de 2 secondes', 23, RG), 'pop')
          + quarante + IN(W / 2, tel ? 590 : 456, k.quarante, carton('40 outils', 28), 'stamp', { z: k.neuf - 0.2 }) + IN(W / 2, tel ? 590 : 456, k.neuf, carton(tel ? '9 demandes sur 10|n’en utilisent que 3' : '9 demandes sur 10 n’en utilisent que 3', 24, VE), 'stamp'))
        + temps(k.un - 0.3, k.tentante - 0.2, IN(W / 2, tel ? 150 : 130, k.un - 0.3, R(-(tel ? 220 : 340), -46, tel ? 440 : 680, 92, '#0c2a24', 'rx="14" stroke="#e8c36a" stroke-width="3"') + T(0, -4, tel ? '2 s maximum, 40 outils' : 'Au téléphone : 2 s maximum, 40 outils', { s: tel ? 25 : 28 }) + T(0, 30, '3 outils font 9 demandes sur 10', { s: 21, f: VE }), 'pop') + items.map(rangee).join(''))
        + temps(k.tentante - 0.2, k.avec - 0.3, IN(W / 2, tel ? 116 : 96, k.tentante, carton(tel ? 'La 2 est tentante…' : 'La deux est tentante…', 27), 'pop')
          + G(tel ? 240 : 480, tel ? 460 : 390, comptoir(tel ? 400 : 560, sol - (tel ? 460 : 390) - 14)) + IN(W / 2, tel ? 270 : 270, k.vide, carton('elle vide le comptoir', 24, VE), 'pop', { z: k.blanc - 2 })
          + IN(tel ? 110 : 210, tel ? 360 : 300, k.tentante + 0.3, tphone, 'pop') + IN(tel ? 350 : 750, tel ? 390 : 330, k.vide, loupe(tel ? 40 : 52), 'pop')
          + IN(W / 2, tel ? 200 : 180, k.blanc - 2, carton(tel ? 'Chercher à presque|chaque appel' : 'Il chercherait à presque chaque appel', 24, OR), 'pop')
          + IN(W / 2, tel ? 590 : 476, k.blanc, carton('… et le client entendrait un blanc', tel ? 20 : 26, RG), 'stamp'))
        + temps(k.avec - 0.3, null, IN(W / 2, tel ? 116 : 96, k.avec, carton(tel ? 'La 3 : montrer 3,|ranger les autres' : 'La 3 : montrer les trois, ranger les autres', 24, VE), 'stamp')
          + many(3, (i) => IN((tel ? 100 : 220) + i * (tel ? 140 : 140), tel ? 260 : 250, k.avec + i * 0.15, fiche('outil ' + (i + 1), tel ? 120 : 120, 96, { s: 20 }), 'drop'))
          + IN(tel ? 240 : 760, tel ? 494 : 360, k.avec + 0.5, meuble(tel ? 4 : 2, 2, tel ? 66 : 80, 48) + G(0, -150, carton('37 en tiroirs', 20)), 'rise')
          + many(10, (i) => IN((tel ? 60 + i * 40 : 130 + i * 52), tel ? 560 : 420, k.sans - 1 + i * 0.08, i < 9 ? ok(tel ? 17 : 21) : C(0, 0, tel ? 17 : 21, OR, ct(3)) + T(0, 7, '?', { s: 22, f: EN }), 'pop'))
          + IN(W / 2, tel ? 640 : 488, k.sans - 0.2, carton(tel ? '9 appels sur 10|sans recherche' : '9 appels sur 10 se passent de recherche', 23), 'rise')),
      tick(t, $) { for (let i = 0; i < 40; i++) { const f = $('f' + i); if (!f) continue; const garde = i === 11 || i === 14 || i === 17, q = pr(t, k.neuf, 0.6); f.style.opacity = garde ? 1 : 1 - 0.72 * q; f.setAttribute('transform', garde ? `scale(${n(1 + 0.35 * q)})` : ''); } },
    };
  };

  /* 14. Moreau, réparé depuis mardi ; la règle. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = tel ? 620 : 480, pos = (i) => (tel ? [240, 250 + i * 160] : [180 + i * 300, 300]);
    const regle = (i, a, titre, c, corps) => IN(...pos(i), a, R(-(tel ? 210 : 132), -(tel ? 68 : 130), tel ? 420 : 264, tel ? 136 : 260, '#0c2a24', `rx="18" stroke="${c}" stroke-width="4"`) + G(tel ? -130 : 0, tel ? 0 : -34, corps) + T(tel ? 62 : 0, tel ? -6 : 66, titre, { s: 25, max: tel ? 270 : 244 }), 'rise');
    return {
      html: salle(W, H, sol, { g: 131 })
        + temps(0, k.retiens - 0.3, qui(tel ? 70 : 150, tel ? 680 : 500, tel ? 160 : 230, 0.1, 'Virginie', 'virginie') + qui(tel ? 406 : 810, tel ? 680 : 500, tel ? 160 : 230, k.fois - 0.4, 'Claude', 'robot')
          + IN(tel ? 50 : 150, tel ? 480 : 240, k.moreau - 1.5, bulle(tel ? 'Bon, alors, où en|est M. Moreau ?' : 'Bon, alors, où en est M. Moreau ?', VT, 'g', tel ? 20 : 23), 'pop', { z: k.outil - 0.7 })
          + IN(W / 2, tel ? 120 : 96, k.fois, carton('Cette fois, il ouvre le bon outil', tel ? 20 : 27, VE), 'pop')
          + G(W / 2, tel ? 370 : 390, comptoir(tel ? 250 : 320, tel ? 40 : 78))
          + IN(W / 2, tel ? 270 : 260, k.outil - 0.3, lueur(0, 0, 220, 140) + fiche('M. Moreau', tel ? 260 : 300, 160, { s: 25, sous: ' ' }) + `<g data-fx="stamp" data-a="${k.mardi - 0.8}">${T(0, 12, 'Appareil réparé', { s: 30, f: '#1c7a4a', w: 900 })}${T(0, 48, 'depuis mardi', { s: 24, f: EN })}</g>`, 'drop'))
        + temps(k.retiens - 0.3, null, IN(W / 2, tel ? 112 : 94, k.retiens, carton('La règle', 34, OR), 'stamp')
          + regle(0, k.garde, tel ? 'Sous les yeux : ce qui|sert toujours' : 'Sous les yeux :|ce qui sert toujours', VE, G(0, 14, comptoir(tel ? 110 : 170, 40)) + G(0, -16, lanterne(0.5)))
          + regle(1, k.range, tel ? 'En rayon : le reste,|bien étiqueté' : 'En rayon : le reste,|bien étiqueté', OR, tiroir(tel ? 140 : 160, 84, 'fin de mois', { s: 20 }))
          + regle(2, k.retire, tel ? 'Dehors : ce qui ne|sert jamais' : 'Dehors : ce qui|ne sert jamais', RG, F('M-34-30h68l-9 70h-50z', '#8aa7bd', ct(3)) + R(-40, -44, 80, 12, '#8aa7bd', `rx="4" ${ct(3)}`) + L('M-13-14v38M13-14v38', BR, 4))),
    };
  };

  /* 15. Trois tiroirs à ouvrir. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 420 : 620;
    const noms = { 'contexte-memoire': ['Le comptoir, à garder propre', 'Contexte et mémoire'], 'outils-moindre-privilege': ['L’outil dangereux', 'Moindre privilège'], rag: ['Des milliers de passages', 'RAG et agentic search'] };
    return {
      html: salle(W, H, tel ? 650 : 500, { g: 141 }) + IN(W / 2, tel ? 120 : 94, 0.2, carton('Pour aller plus loin', 32, OR), 'pop')
        + items.map((x, i) => { const y = (tel ? 250 : 200) + i * (tel ? 150 : 110), [q, t] = noms[x.vers] || [x.quoi, x.titre], ht = tel ? 120 : 92;
          return IN(W / 2, y, x.a, `<a href="#/m/${x.vers}">${ombre(0, ht / 2 + 4, w * 0.52)}${R(-w / 2, -ht / 2, w, ht, U('bois'), `rx="10" ${ct(4)}`)}${R(-w / 2 + 44, -ht / 2 + 10, w - 130, ht - 20, U('pap'), 'rx="8" stroke="#d9a845" stroke-width="4"')}${T(-22, -4, q, { s: tel ? 24 : 27, f: EN, max: w - 154 })}${T(-22, tel ? 30 : 26, t + ' →', { s: 20, w: 700, f: '#8a4a12', max: w - 154 })}${G(w / 2 - 44, -6, poignee(1))}</a>`, 'gauche'); }).join(''),
    };
  };

  /* Le voile sous les titres, et le tiroir qui glisse d'un plan au suivant. */
  const dessus = ({ W }) => ({ html: R(0, 0, W, 66, 'url(#dp2-haut)') + '<g data-id="pass" opacity="0"></g>' });
  function passage({ p, W, H, tel, avant, cur, $ }) {
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; return; }
    const e = E.io(p), x = (1 - e) * W;
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n(x)} 0)`);
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = R(-16, -10, 32, H + 20, U('bois'), ct(3)) + R(-4, 0, 8, H, '#d9a845', 'opacity=".7"') + G(0, H / 2, `<g transform="rotate(90)">${poignee(1.6)}</g>`); }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = p < 1 ? 1 : 0;
  }

  FM.films['decouverte-progressive'] = { defs, plans, dessus, passage, dur: 0.8 };
})();
