/* « L'humain dans la boucle », film « le passe de la raclette » : la cuisine violette du soir, le long tapis qui porte
   les assiettes, le pupitre d'acier à dômes de verre et la barrière rayée de la page. Un seul bouton, juste avant la salle. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#hi2-${id})`;
  const INK = '#1a0b2e', PAP = '#fff3e0', RG = '#e23a55', VE = '#2faa6a', JA = '#ffc83d', VI = '#7a5fd0', TQ = '#23a3b5', GR = '#8a84ac';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="hi2-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const verre = (id, c) => `<radialGradient id="hi2-${id}" cx=".38" cy=".28" r=".8">${c.map((s, i) => `<stop offset="${[0, 0.3, 0.72, 1][i]}" stop-color="${s}"/>`).join('')}</radialGradient>`;
  const halo = (id, c, o) => `<radialGradient id="hi2-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#1c1a4c', '#393376', '#4d428c']) + lg('sol', ['#2a2254', '#0f0c28']) + lg('acier', ['#aab3ea', '#585e9c', '#2a2d58']) + lg('cote', ['#3a3e78', '#15163a']) + lg('laiton', ['#ffeaa8', '#cf9a30', '#74470f'], 1, 1)
    + lg('ecran', ['#1b3552', '#0a1124']) + lg('cuivre', ['#ffc9a0', '#d9764a', '#7c3520'], 1, 0) + lg('bois', ['#dc9c60', '#8a5228']) + lg('nuit', ['#0a0a28', '#1a1846']) + lg('peau', ['#f6c6a2', '#c9855f'])
    + verre('vert', ['#d8ffe6', '#4fe396', '#14964f', '#07472a']) + verre('rouge', ['#ffd5cf', '#ff5a68', '#c31c38', '#5e0618']) + verre('jaune', ['#fff6cc', '#ffce4a', '#d68a10', '#6a3c04'])
    + halo('h-or', '#ffd98a', 0.55) + halo('h-rg', '#ff3f5f', 0.6) + halo('h-ve', '#52e39a', 0.5) + halo('h-bl', '#8fa4ff', 0.35);

  /* ---------- Les pièces de la cuisine ---------- */
  const plat = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 9, w, h, '#07051a', 'rx="14" opacity=".35"') + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="14" stroke="${o.c || INK}" stroke-width="${o.e || 3.5}"`);
  /* Une fiche de commande : papier, bande de couleur, clou de laiton. */
  const fiche = (txt, c = VI, s = 22, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 40, h = o.h || li.length * s * 1.2 + s * 1.15; return plat(w, h, { f: o.f }) + R(-w / 2 + 2, -h / 2 + 2, w - 4, 9, c, 'rx="4"') + C(0, -h / 2 + 2, 7, U('laiton'), ct(2)) + T(0, -h / 2 + s * 1.45, txt, { s, f: o.tf || INK, w: 800, max: w - 20 }); };
  /* La grande plaque émaillée du terme officiel. */
  const terme = (mot, sous, c, w) => { const li = String(sous).split('|'), h = 78 + li.length * 26; return plat(w, h, { f: '#160d38', c, e: 5 }) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => C(i * (w / 2 - 14), j * (h / 2 - 14), 5, U('laiton'), ct(1.5))).join('') + T(0, -h / 2 + 54, mot, { s: 46, f: c, w: 900, max: w - 46 }) + T(0, -h / 2 + 88, sous, { s: 21, f: '#fff', w: 700, max: w - 34 }); };
  /* Un écran d'acier à bandeau : le corps est dessiné autour du centre. */
  const ecran = (w, h, titre, c, corps = '') => R(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, U('acier'), `rx="18" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, U('ecran'), `rx="9" ${ct(3)}`) + R(-w / 2, -h / 2, w, 46, c, 'rx="9"') + T(0, -h / 2 + 32, titre, { s: 24, w: 900, max: w - 24 }) + F(`M${-w / 2 + 8} ${-h / 2 + 8}h${w * 0.32}L${-w / 2 + 20} ${h / 2 - 8}H${-w / 2 + 8}z`, '#fff', 'opacity=".05"') + corps;
  /* Le bouton à dôme de verre, l'embase au sol en (0,0). Le dôme s'enfonce quand on bouge « id ». */
  const coche = L('M-13 0l9 10 19-21', '#fff', 7), croix = L('M-10-10l20 20M10-10l-20 20', '#fff', 7), pause = L('M-7-10v20M7-10v20', '#fff', 7);
  const bouton = (col, ic, id) => EL(4, 20, 76, 24, '#07051a', 'opacity=".45"') + F('M-70 0v13a70 25 0 0 0 140 0V0z', U('cote'), ct(3)) + EL(0, 0, 70, 25, U('acier'), ct(3)) + EL(0, -5, 57, 20, U('laiton'), ct(3)) + EL(0, -6, 48, 16, '#0b0d24')
    + `<g${id ? ` data-id="${id}"` : ''}>${F('M-46-8C-46-40-27-56 0-56S46-40 46-8A46 15 0 0 1-46-8Z', U(col), ct(3))}${G(0, -29, ic)}${F('M-34-24C-31-42-17-50 2-50C-13-43-24-35-34-24Z', '#fff', 'opacity=".75"')}</g>`;
  /* La barrière rayée : le pied en (0,0), la lisse part vers la droite ; « id » la fait tourner autour de (0,-74). */
  const barriere = (l, id) => EL(0, 2, 40, 8, '#07051a', 'opacity=".5"') + R(-18, -96, 36, 96, U('acier'), `rx="8" ${ct(3)}`) + C(0, -108, 13, U('rouge'), ct(3)) + G(0, -74, `<g${id ? ` data-id="${id}"` : ''}>${R(-22, -11, l + 22, 22, PAP, `rx="11" ${ct(3)}`)}${many(Math.floor((l - 30) / 40), (i) => F(`M${22 + i * 40} -10h18l-10 20h-18z`, RG))}${C(l - 4, 0, 10, U('rouge'), ct(2.5))}</g>`) + C(0, -74, 9, U('laiton'), ct(2.5));
  /* Une assiette de raclette vue de côté, posée en (0,0). */
  const assiette = (cloche = false) => EL(0, 0, 44, 8, '#07051a', 'opacity=".4"') + F('M-46-10H46L34 0H-34Z', '#e9e6ff', ct(2.5)) + (cloche ? F('M-36-10C-36-52 36-52 36-10Z', U('acier'), ct(2.5)) + C(0, -45, 6, U('laiton'), ct(2)) : EL(-18, -19, 13, 10, '#c98a4a', ct(2)) + EL(6, -21, 15, 11, '#d99c58', ct(2)) + F('M-26-22C-10-34 22-34 28-18C30-8 20-8 18-14C14-6 6-12 4-18C-4-14-6-6-14-12Z', JA, ct(2)) + EL(28, -15, 7, 5, '#5fbf6a', ct(1.5)));
  /* Des assiettes qui défilent de x0 à x1 (calées par tick). */
  const defile = (id, q, f = () => assiette()) => many(q, (i) => `<g data-id="${id}${i}">${f(i)}</g>`);
  const roule = ($, id, q, x0, x1, y, dist) => { for (let i = 0; i < q; i++) { const g = $(id + i); if (!g) continue; const L_ = x1 - x0, u = (((dist + (i * L_) / q) % L_) + L_) % L_; g.setAttribute('transform', `translate(${n(x0 + u)} ${n(y)})`); g.style.opacity = cl(Math.min(u, L_ - u) / 50); } };
  const gens = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h * (h < 120 ? 1.3 : h > 200 ? 1.1 : 1.22), o.o || {}) + (nom ? G(0, 8, chip(nom, o.c || JA, 21)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  /* La minuterie de cuisine, centrée ; l'aiguille a l'id « id ». */
  const minuterie = (r, id) => C(0, 0, r + 8, U('cuivre'), ct(3.5)) + C(0, 0, r - 4, PAP, ct(2.5)) + many(12, (i) => { const a = (i * Math.PI) / 6; return L(`M${n(Math.sin(a) * (r - 12))} ${n(-Math.cos(a) * (r - 12))}L${n(Math.sin(a) * (r - 6))} ${n(-Math.cos(a) * (r - 6))}`, INK, 3); }) + `<g data-id="${id}">${L(`M0 6V${-r + 14}`, RG, 6)}</g>` + C(0, 0, 7, INK) + R(-9, -r - 20, 18, 14, U('laiton'), `rx="4" ${ct(2.5)}`);
  const tourne = ($, id, deg) => $(id)?.setAttribute('transform', `rotate(${n(deg)})`);
  const pose = ($, id, x, y, s = 1, r = 0, o) => { const g = $(id); if (!g) return; g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s)})`); if (o != null) g.style.opacity = o; };
  const enfonce = ($, id, t, temps) => { let d = 0; for (const a of temps) d = Math.max(d, cl(1 - Math.abs(t - a) / 0.22)); $(id)?.setAttribute('transform', `translate(0 ${n(d * 9)})`); };
  /* La main à l'index tendu, le bout de l'index en (0,0), venant d'en haut à droite. */
  const main = () => L('M92-118L40-52', INK, 52) + L('M92-118L40-52', '#2c3468', 44) + L('M48-62L34-44', '#f4f1ff', 46) + L('M34-42L4-6', INK, 27) + L('M34-42L4-6', '#f0b890', 20) + C(38, -38, 24, U('peau'), ct(3)) + L('M44-22q10 8 6 18M56-34q12 6 12 18', INK, 15) + L('M44-22q10 8 6 18M56-34q12 6 12 18', '#e2a57e', 9) + L('M22-40q-14 2-16 14', INK, 17) + L('M22-40q-14 2-16 14', '#f0b890', 11);

  /* ================= Le décor permanent ================= */
  const SOL = (tel) => (tel ? 606 : 440);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(17);
    const arche = (x, w) => F(`M${x - w} ${sol}V${sol - 190}A${w} ${w} 0 0 1 ${x + w} ${sol - 190}V${sol}Z`, '#191648', 'opacity=".55"') + L(`M${x - w} ${sol}V${sol - 190}A${w} ${w} 0 0 1 ${x + w} ${sol - 190}V${sol}`, '#a99cf0', 7, 'opacity=".28"');
    const carreaux = many(Math.ceil((sol - 250) / 34) + 5, (i) => L(`M0 ${sol - i * 34}H${W}`, '#a99cf0', 1.2, 'opacity=".09"')) + many(Math.ceil(W / 60) + 1, (i) => L(`M${i * 60} ${sol - 306}V${sol}`, '#a99cf0', 1.2, 'opacity=".07"'));
    const lampe = (x, y, i) => AMB('sway', 1.6, 5, G(x, 0, L(`M0-10V${y}`, '#0d0b26', 3) + C(0, y + 40, 110, U('h-or'), `data-id="halo${i}" opacity=".6"`) + F(`M-34 ${y + 26}C-32 ${y - 6} 32 ${y - 6} 34 ${y + 26}Z`, U('cuivre'), ct(3)) + EL(0, y + 27, 20, 6, '#fff2c0')), i * 0.3);
    const casseroles = (x, y) => L(`M${x - 70} ${y}h140`, U('laiton'), 7) + [[-46, 22], [4, 30], [50, 18]].map(([dx, r], i) => AMB('sway', 3, 3.4, G(x + dx, y, L('M0 0v22', INK, 5) + F(`M${-r} 24H${r}V${24 + r * 0.7}Q${r} ${24 + r * 1.2} ${r * 0.6} ${24 + r * 1.2}H${-r * 0.6}Q${-r} ${24 + r * 1.2} ${-r} ${24 + r * 0.7}Z`, U('cuivre'), ct(3)) + L(`M${-r - 4} 24H${r + 4}`, '#ffc9a0', 6) + L(`M${-r * 0.6} 34v${r * 0.6}`, '#fff', 3, 'opacity=".45"')), i * 0.27)).join('');
    const pas = 54, tapis = R(-20, sol, W + 40, 30, '#17153a', ct(3)) + `<g data-id="latte">${many(Math.ceil(W / pas) + 3, (i) => R(i * pas - pas, sol + 3, 34, 9, '#4a4c86', 'rx="3"'))}</g>` + L(`M-20 ${sol}H${W + 20}`, '#d5dbff', 3, 'opacity=".7"') + R(-20, sol + 30, W + 40, 16, U('acier'), ct(3)) + many(Math.ceil(W / 80) + 1, (i) => `<g transform="translate(${i * 80 + 20} ${sol + 62})">${C(0, 0, 17, U('acier'), ct(3))}<g data-id="roue${i}">${L('M-10 0h20M0-10v20', INK, 3)}</g>${C(0, 0, 4, U('laiton'))}</g>`);
    const pieds = many(Math.ceil(W / 240) + 1, (i) => R(i * 240 + 48, sol + 46, 26, H - sol, U('cote'), ct(3)));
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + carreaux + (tel ? arche(240, 200) : arche(190, 150) + arche(770, 150) + arche(480, 118))
        + (tel ? lampe(54, 74, 0) + lampe(426, 74, 1) : lampe(130, 58, 0) + lampe(830, 58, 1) + casseroles(20, 150) + casseroles(950, 190))
        + R(-10, sol + 28, W + 20, H - sol, U('sol')) + pieds + tapis
        + many(16, () => AMB('bob', 5, 3 + h() * 3, C(h() * W, 70 + h() * (sol - 120), 1.5 + h() * 2, '#ffe3a8', 'opacity=".3"'), h()))
        + `<g data-id="soir">${R(-10, -10, W + 20, H + 20, U('nuit'), 'opacity=".66"')}</g>`,
      tick(t, $, { k, p, V }) {
        const nuit = V.plans[k].titre === 'Personne ne répond' ? E.io(p) : k && V.plans[k - 1].titre === 'Personne ne répond' ? 1 - E.io(p) : 0;
        $('soir').style.opacity = nuit;
        const stop = V.plans[k].titre === 'Stop' && V.plans[k].k ? Math.min(t, V.plans[k].k.stop) : t;
        $('latte').setAttribute('transform', `translate(${n((stop * 44) % pas)} 0)`);
        for (let i = 0; $('roue' + i); i++) $('roue' + i).setAttribute('transform', `rotate(${n((stop * 90) % 360)})`);
      },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  plans['Oui, oui, oui'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), ex = tel ? 240 : 420, ey = tel ? 200 : 196, ew = tel ? 400 : 390, bx = tel ? 336 : 612, by = tel ? 548 : 400, lx = tel ? 214 : 800;
    const dem = [[t0 + 0.1, k.brouillon - 0.2, 'Puis-je ?', 'Lire un dossier ?'], [k.brouillon - 0.2, k.adresse - 0.2, 'Puis-je ?', 'Écrire|un brouillon ?'], [k.adresse - 0.2, k.soir - 0.1, 'Puis-je ?', 'Changer|une adresse ?']];
    const ouis = [k.lire + 2.1, k.brouillon + 1.3, k.oui2 + 0.1, k.oui2 + 0.6, k.journee + 0.5, k.journee + 1, k.journee + 1.5, k.journee + 2, k.prelever + 3.8];
    return {
      html: IN(ex, ey, t0, ecran(ew, 190, 'L’agent demande', VI), 'fade', { z: k.soir })
        + dem.map(([a, z, , q]) => IN(ex, ey + 24, a, T(0, q.includes('|') ? -8 : 12, q, { s: 36, max: ew - 30 }), 'pop', { z })).join('')
        + IN(ex, ey, k.soir - 0.1, ecran(ew, 200, 'L’agent demande', RG, T(0, -8, 'Prélever', { s: 30, f: '#ffd9a0' }) + T(0, 52, '900 €', { s: 62, w: 900 }) + T(0, 84, 'à madame Martin ?', { s: 24, f: '#d9def8' })), 'pop', { z: k.ou - 0.2 })
        + many(8, (i) => IN((tel ? 44 : 70) + (i % 2) * 80, (tel ? 512 : 414) - Math.floor(i / 2) * 50, ouis[i], K(0, 0, 0.66, fiche('oui', VE, 30, { l: 110 })), 'drop', { z: k.ou - 0.2 }))
        + IN(bx, by, t0, bouton('vert', coche, 'btn'), 'fade') + `<g data-id="main">${main()}</g>`
        + gens(lx, sol, tel ? 164 : 200, t0, 'leon', 'Léon', { fx: 'fade' })
        + `<g data-id="sous" opacity="0">${bulle('', '#fff', 'g')}</g>`
        + IN(ex, ey - (tel ? 128 : 112), k.erreur - 0.1, G(0, 0, chip('C’était une erreur', RG, 34, { fond: RG, w: 900 })), 'stamp', { z: k.ou - 0.2 })
        + DRAW(tel ? 'M240 440Q270 390 250 312' : 'M778 270Q700 150 632 170', JA, 5, k.yeux - 0.4, 0.8, `data-z="${k.ou - 0.2}" stroke-dasharray="1 1"`)
        + IN(W / 2, tel ? 190 : 170, k.ou, plat(tel ? 440 : 640, tel ? 200 : 170, { f: '#160d38', c: JA, e: 5 }) + T(0, tel ? -46 : -20, tel ? 'Où placer|la personne|qui dit oui ?' : 'Où placer la personne|qui dit oui ?', { s: tel ? 40 : 42, f: JA, w: 900, max: tel ? 410 : 600 }) + T(0, tel ? 78 : 66, 'pour qu’elle regarde vraiment', { s: 22 }), 'stamp'),
      tick(t, $) {
        enfonce($, 'btn', t, ouis);
        let d = 0; for (const a of ouis) d = Math.max(d, cl(1 - Math.abs(t - a) / 0.35));
        pose($, 'main', bx + 8 + (1 - d) * 26, by - 52 + (d < 1 ? -(1 - d) * 30 : 0), 1, 0, t > k.lire ? 1 : 0);
      },
    };
  };

  plans['Le bouton rouge'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), posts = tel ? [80, 195, 310] : [170, 380, 590], last = tel ? 318 : 700, dx = tel ? 432 : 870;
    const porte = R(-56, -210, 112, 210, '#120d30', `rx="6" ${ct(4)}`) + [-1, 1].map((s) => R(s < 0 ? -50 : 2, -204, 48, 204, U('bois'), ct(3)) + C(s * 26, -140, 15, '#ffe9a6', ct(3))).join('') + G(0, -232, chip('La salle', JA, 22));
    return {
      html: `<g data-id="porte">${IN(dx, sol, t0, porte, 'fade')}</g>` + defile('pl', 5, () => assiette())
        + posts.map((x, i) => `<g data-id="post${i}">${IN(x - (tel ? 16 : 30), sol, k.poste + i * 0.35 + 0.2, perso(['employe', 'chef', 'client'][i], tel ? 160 : 200), 'rise')}${IN(x + (tel ? 30 : 48), sol - 14, k.poste + i * 0.35, K(0, 0, tel ? 0.46 : 0.65, bouton('rouge', pause, 'b' + i)), 'drop')}</g>`).join('')
        + IN(W / 2, tel ? 150 : 130, k.cuisine, fiche(tel ? 'Soirée raclette :|des assiettes qui avancent' : 'Soirée raclette : des assiettes sur un long comptoir', VI, 24), 'pop', { z: k.poste - 0.2 })
        + IN(W / 2, tel ? 150 : 120, k.poste, fiche(tel ? 'Un bouton|à chaque poste ?' : 'Un bouton à chaque poste ?', JA, 28), 'pop', { z: k.rien - 0.2 })
        + IN(W / 2, tel ? 150 : 120, k.rien, chip('Rien n’avance', RG, 34, { fond: RG, w: 900 }), 'stamp', { z: k.seul - 0.2 })
        + IN(W / 2, tel ? 230 : 180, k.personne, fiche('Plus personne ne regarde', GR, 22), 'rise', { z: k.seul - 0.2 })
        + IN(W / 2, tel ? 150 : 120, k.seul, fiche('Un seul bouton', VE, 30), 'pop', { z: k.decide - 0.2 })
        + IN(last + (tel ? 4 : 66), sol - 18, k.seul + 0.3, C(0, -30, 90, U('h-rg')) + K(0, 0, tel ? 0.72 : 0.9, bouton('rouge', pause, 'bs')), 'drop')
        + IN(last - (tel ? 72 : 40), sol, k.salle - 0.4, perso('leon', tel ? 180 : 230), 'rise')
        + IN(tel ? 60 : 420, sol - 14, k.salle, barriere(tel ? 130 : 150, 'bar'), 'rise')
        + IN(tel ? 150 : 400, tel ? 244 : 210, k.servi, fiche('Une fois servi,|pas de retour en arrière', RG, 23), 'pop', { z: k.decide - 0.2 })
        + IN(W / 2, tel ? 140 : 124, k.hitl - 0.2, terme('Human in the loop', tel ? 'l’humain dans la boucle :|il décide à un moment précis' : 'l’humain dans la boucle : il décide à un moment précis', JA, tel ? 440 : 580), 'stamp', { z: k.gate - 0.4 })
        + IN(W / 2, tel ? 140 : 124, k.gate - 0.3, terme('Gate', 'le point d’arrêt', '#6fe4ee', tel ? 300 : 340), 'stamp')
        + IN(tel ? 240 : 560, tel ? 258 : 226, k.decide, chip('à un moment précis', VI, 21), 'pop', { z: k.hitl - 0.3 }),
      tick(t, $) {
        const stop = k.poste + 1.2, d = (Math.min(t, stop) - t0) * 70 + Math.max(0, t - k.seul) * 70;
        roule($, 'pl', 5, -40, dx - 20, sol, d);
        const s = pr(t, k.seul, 0.7, E.in);
        posts.forEach((x, i) => { const g = $('post' + i); if (g) { g.setAttribute('transform', `translate(0 ${n(s * (H + 60))}) rotate(${n(s * (i - 1) * 8)} ${x} ${sol})`); g.style.opacity = 1 - s; } enfonce($, 'b' + i, t, [k.appuyer + i * 0.25]); });
        enfonce($, 'bs', t, [k.salle + 0.9, k.gate]);
        tourne($, 'bar', t < k.gate - 0.3 ? -pr(t, k.salle + 1, 0.4) * 62 + pr(t, k.servi, 0.5) * 62 : 0);
        const p = $('porte'); if (p) p.style.opacity = tel && t >= k.seul - 0.1 ? cl((t - k.servi) / 0.4) * (1 - cl((t - k.decide) / 0.4)) : 1;
      },
    };
  };

  plans['Deux questions'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), gx = tel ? 330 : 700, ax = tel ? 240 : 360;
    const q = (txt, c) => fiche(txt, c, tel ? 23 : 25, { l: tel ? 226 : 300, h: 78 });
    const cas = (a, z, titre, verdict, c, obj) => IN(ax, tel ? 330 : 300, a, obj, 'gauche', { z }) + IN(tel ? 240 : 360, tel ? 226 : 162, a, chip(titre, c, 28), 'pop', { z }) + IN(tel ? 240 : 360, tel ? 470 : 380, verdict[1], chip(verdict[0], c, 25, { fond: c }), 'stamp', { z });
    const doc = plat(190, 130) + T(-78, -30, 'Cher client,', { s: 21, f: INK, a: 'start' }) + [0, 1, 2].map((i) => R(-78, -12 + i * 22, 150 - i * 24, 8, '#c9b59a', 'rx="4"')).join('');
    const adr = G(-52, -6, plat(150, 110, { f: '#d9d4ec' }) + T(0, -16, 'Ancienne', { s: 21, f: INK }) + T(0, 14, 'adresse', { s: 21, f: INK }) + T(0, 42, 'gardée', { s: 19, f: '#5a46a0' })) + G(110, 24, plat(140, 96) + T(0, -6, 'Nouvelle', { s: 21, f: INK }) + T(0, 22, 'adresse', { s: 21, f: INK })) + L('M76-46C30-74-10-72-40-56', VE, 6) + F('M-48-52l20-18 4 20z', VE);
    const base = [0, 1, 2].map((i) => F(`M-62 ${-52 + i * 38}v30a62 16 0 0 0 124 0v-30z`, U('acier'), ct(3)) + EL(0, -52 + i * 38, 62, 16, '#c9d0f4', ct(3)) + C(38, -30 + i * 38, 5, RG)).join('');
    return {
      html: IN(W / 2, tel ? 120 : 110, t0 + 0.2, fiche(tel ? 'Où mettre le bouton,|dans ton travail ?' : 'Où mettre ce bouton, dans ton travail ?', VI, 28), 'pop', { z: k.deux })
        + IN(W / 2, tel ? 230 : 220, k.ou, bouton('rouge', pause), 'drop', { z: k.repare - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.brouillon - 0.2}">${IN(tel ? 240 : 270, tel ? 226 : 200, k.repare - 0.1, plat(tel ? 400 : 360, 190, { f: '#160d38', c: '#6fe4ee' }) + T(0, -40, '1', { s: 40, f: JA, w: 900 }) + T(0, 14, 'Ça se répare ?', { s: 38, w: 900 }) + T(0, 62, '↺', { s: 44, f: '#6fe4ee' }), 'gauche')}${IN(tel ? 240 : 690, tel ? 440 : 200, k.coute - 0.1, plat(tel ? 400 : 360, 190, { f: '#160d38', c: JA }) + T(0, -40, '2', { s: 40, f: JA, w: 900 }) + T(0, 14, 'Ça coûte combien,', { s: 32, w: 900 }) + T(0, 52, 'si c’est une erreur ?', { s: 26 }), 'droite')}${IN(W / 2, tel ? 110 : 78, k.deux, chip('Deux questions', VI, 24), 'pop')}</g>`
        + cas(k.brouillon - 0.1, k.adresse - 0.2, 'Un brouillon : on l’efface', ['Ça passe tout seul', k.efface + 0.6], VE, doc + `<g data-id="gomme">${R(-34, -18, 68, 36, '#ff9ab0', `rx="8" ${ct(3)}`)}${R(-34, -18, 24, 36, '#6fa0ff', `rx="6" ${ct(3)}`)}</g>`)
        + cas(k.adresse - 0.1, k.prelever - 0.2, tel ? 'Une adresse' : 'Une adresse : on peut la remettre', ['Ça passe aussi', k.passe], VE, adr)
        + cas(k.prelever - 0.1, k.base - 0.2, 'Prélever un client', ['Difficile à rattraper, et cher : stop', k.arrete - 0.9], RG, G(-40, 0, ecran(160, 120, 'Client', RG, T(0, 30, '€€€', { s: 40, f: JA, w: 900 }))))
        + IN(tel ? 380 : 500, tel ? 414 : 372, k.prelever + 0.3, barriere(tel ? 80 : 110, 'bar'), 'rise', { z: k.base - 0.2 })
        + IN(ax, tel ? 340 : 290, k.base - 0.1, base, 'drop', { z: k.montant - 0.3 }) + IN(tel ? 240 : 360, tel ? 226 : 162, k.base, chip('Effacer toute la base ?', RG, 28), 'pop', { z: k.montant - 0.3 })
        + IN(tel ? 360 : 480, tel ? 300 : 276, k.pas, K(0, 0, 0.7, bouton('rouge', pause)) + L('M-56-56L56 22M56-56L-56 22', RG, 12), 'pop', { z: k.montant - 0.3 })
        + IN(tel ? 240 : 360, tel ? 478 : 390, k.retire, chip('On retire l’outil à l’agent', RG, 25, { fond: RG }), 'stamp', { z: k.montant - 0.3 })
        + IN(tel ? 240 : 360, tel ? 536 : 232, k.attentive - 0.4, chip(tel ? 'Même attentif, on se trompe' : 'Même attentif, on se trompe un jour', GR, 21), 'rise', { z: k.montant - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.montant - 0.3}">${IN(gx, tel ? 606 : 440, k.brouillon - 0.2, perso('robot', tel ? 140 : 200), 'rise')}<g data-id="outil">${IN(tel ? 420 : 820, tel ? 470 : 270, k.base, C(0, 0, 30, '#160d38', ct(3)) + L('M-12 14L8-6M2-14a12 12 0 1 0 14 14', JA, 8), 'pop')}</g></g>`
        + IN(W / 2, tel ? 120 : 110, k.montant - 0.1, chip('Rembourser : le même outil', VI, 28), 'pop')
        + [[tel ? 132 : 280, '8 €', 'vert', coche, 'Ça passe', VE, k.huit, 0.6], [tel ? 350 : 680, '8 000 €', 'rouge', pause, 'On s’arrête', RG, k.mille, 1.15]].map(([x, m, col, ic, mot, c, a, s], i) => IN(x, tel ? 290 : 250, a - 0.1, ecran(tel ? 180 : 260, 110, 'Rembourser', VI, T(0, 34, m, { s: 40, w: 900, max: tel ? 160 : 240 })), 'pop') + IN(x, tel ? 500 : 398, Math.max(a, k.bouton - 0.6) + i * 0.4, K(0, 0, tel ? s * 0.9 : s, bouton(col, ic)) + G(0, 54, chip(mot, c, 24, { fond: c })), 'drop')).join(''),
      tick(t, $) {
        const g = $('gomme'); if (g) { g.setAttribute('transform', `translate(${n(Math.sin(t * 9) * 46)} ${n(-8 + pr(t, k.efface, 1.2) * 40)})`); g.style.opacity = t > k.efface - 0.3 ? 1 : 0; }
        tourne($, 'bar', -62 * (1 - pr(t, k.arrete - 0.9, 0.5, E.bounce)));
        const o = $('outil'); if (o) { const p = pr(t, k.retire, 0.7, E.in); o.setAttribute('transform', `translate(0 ${n(-p * 200)})`); o.style.opacity = 1 - p; }
      },
    };
  };

  plans['Six étapes, un bouton'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), noms = ['Lire', 'Consulter', 'Préparer|le plan', 'Changer les|coordonnées', 'Changer|l’abonnement', 'Envoyer|le mail'];
    const pos = (i) => (tel ? [i % 2 ? 356 : 124, 164 + Math.floor(i / 2) * 158] : [92 + i * 155, 238]);
    const icones = [fiche('', VI, 20, { l: 54, h: 66 }) + L('M-14-4h28M-14 10h20', INK, 4), C(-4, -4, 22, '#bdf0ff', ct(5)) + L('M12 12l18 18', INK, 9), R(-24, -30, 48, 60, PAP, `rx="5" ${ct(3)}`) + L('M-14-12h28M-14 2h28M-14 16h16', VI, 4), F('M-30-2L0-30 30-2H20V28H-20V-2Z', '#6fe4ee', ct(3)), R(-34, -22, 68, 44, JA, `rx="7" ${ct(3)}`) + R(-34, -12, 68, 10, INK), R(-32, -22, 64, 44, PAP, `rx="5" ${ct(3)}`) + L('M-30-20L0 4 30-20', INK, 3)];
    const heure = [k.lire, k.lire + 0.5, k.lire + 1, k.coord, k.abo, k.mail];
    const station = (i) => { const [x, y] = pos(i); return IN(x, y, Math.min(t0 + 0.2 + i * 0.2, heure[i]), `<g data-id="st${i}">${R(-66, -58, 132, 116, U('ecran'), `rx="16" ${ct(4)}`)}</g>` + R(-66, -58, 132, 116, 'none', 'rx="16" stroke="#8fa4ff" stroke-width="2" opacity=".6"') + G(0, -16, icones[i]) + T(0, noms[i].includes('|') ? 32 : 40, noms[i], { s: 19, max: 124, lh: 1.05 }) + C(-54, -54, 18, U('laiton'), ct(2.5)) + T(-54, -47, String(i + 1), { s: 20, f: INK, w: 900 }), 'pop'); };
    const sous = (i, a, txt, c, dy = 82) => { const [x, y] = pos(i); return IN(x, y + (tel ? 72 : dy), a, chip(txt, c, 19), 'pop'); };
    return {
      html: IN(W / 2, tel ? 76 : 92, k.cas, chip('Un cas du guide de l’examen', VI, 22), 'pop', { z: k.lire - 0.3 })
        + [0, 1, 2, 3, 4, 5].map(station).join('')
        + [0, 1, 2, 3, 4, 5].map((i) => { const [x, y] = pos(i); return IN(x + 46, y - (tel ? 44 : 78), k.accord + i * 0.18, K(0, 0, 0.36, bouton('rouge', pause)), 'drop', { z: i < 3 ? k.rien + 0.4 + i * 0.15 : i === 3 ? k.corrige + 0.5 : i === 5 ? k.regle : k.lire - 0.2 }); }).join('')
        + IN(W / 2, tel ? 650 : 360, k.heures - 0.3, chip('Les clients attendent des heures', RG, 24), 'stamp', { z: k.lire - 0.2 })
        + gens(tel ? 60 : 380, tel ? 708 : 440, tel ? 90 : 110, k.heures, 'client', '', { z: k.lire - 0.2 }) + (tel ? '' : gens(470, 440, 120, k.heures + 0.2, 'client', '', { o: { v: 1 }, z: k.lire - 0.2 }) + gens(560, 440, 106, k.heures + 0.4, 'client', '', { o: { v: 2 }, z: k.lire - 0.2 }))
        + [0, 1, 2].map((i) => sous(i, k.aucun1 - 0.9 + i * 0.2, 'sans effet', VE)).join('')
        + sous(3, k.corrige, 'ça se corrige', VE)
        + IN(pos(4)[0] + (tel ? 0 : -6), pos(4)[1] - (tel ? 2 : 2), k.voila + 0.2, C(0, -96 + (tel ? 20 : 0), 60, U('h-rg')), 'fade')
        + IN(pos(4)[0], pos(4)[1] + (tel ? 124 : 180), k.voila, K(0, 0, tel ? 0.56 : 0.9, bouton('rouge', pause, 'gate')), 'drop')
        + sous(4, k.debitee, 'débité tout de suite', RG)
        + IN(tel ? 160 : 430, tel ? 642 : 406, k.voila + 0.3, chip('Le voilà, le bouton', RG, 26, { fond: RG }), 'stamp', { z: k.mail - 0.2 })
        + IN(tel ? 300 : 450, tel ? 652 : 380, k.reprendre, chip('Impossible à reprendre', JA, 21), 'pop', { z: k.mauvaise - 0.2 })
        + IN(tel ? 300 : 450, tel ? 652 : 380, k.mauvaise, chip(tel ? 'Danger : la mauvaise|personne' : 'Danger : la mauvaise personne', RG, 22), 'stamp', { z: k.regle - 0.1 })
        + IN(tel ? 300 : 450, tel ? 654 : 382, k.regle, fiche(tel ? 'Règle : seulement|à l’adresse du dossier' : 'Règle : seulement à|l’adresse du dossier', VE, 21), 'stamp')
        + `<g data-id="plateau">${K(0, 0, tel ? 0.75 : 0.85, assiette(true))}</g>`,
      tick(t, $) {
        for (let i = 0; i < 6; i++) { const g = $('st' + i)?.firstChild; if (g) g.setAttribute('stroke', t >= heure[i] ? (i === 4 ? '#ff5a68' : '#52e39a') : INK); }
        if (tel) { const p = $('plateau'); if (p) p.style.opacity = 0; return; }
        const stops = [[t0 + 0.6, 0], [k.lire, 0], [k.lire + 0.5, 1], [k.lire + 1, 2], [k.coord, 3], [k.abo, 4], [k.mail, 5]];
        let x = pos(0)[0], on = 0; for (const [a, i] of stops) { const p = pr(t, a, 0.6, E.io); if (p > 0) { x = lerp(x, pos(i)[0] - (i === 4 ? 70 : 0), p); on = 1; } }
        pose($, 'plateau', x, sol, 0.85, 0, on);
        enfonce($, 'gate', t, [k.voila + 0.6]);
      },
    };
  };

  plans['Le compte de la journée'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), x0 = tel ? 30 : 90, larg = tel ? 420 : 600, u = larg / 15, y1 = tel ? 300 : 206, y2 = tel ? 420 : 300;
    const rail = (y) => R(x0 - 6, y - 26, larg + 12, 52, '#120f34', `rx="12" ${ct(3)}`);
    const jauge = (id, y, c) => R(x0, y - 20, 1, 40, c, `data-id="${id}" rx="8"`);
    const lim = x0 + 12 * u;
    return {
      html: IN(W / 2, tel ? 130 : 130, k.moins - 0.6, fiche(tel ? 'Moins de boutons,|c’est moins sûr ?' : 'Moins de boutons, c’est moins sûr ?', JA, 32), 'stamp', { z: k.demandes - 0.2 })
        + [0, 1, 2, 3, 4, 5].map((i) => IN(tel ? 90 + (i % 3) * 150 : 180 + i * 120, tel ? 420 + Math.floor(i / 3) * 110 : 400, t0 + 0.3 + i * 0.12, K(0, 0, 0.6, bouton('rouge', pause)), 'drop', { z: k.demandes - 0.2 })).join('')
        + IN(W / 2, tel ? 300 : 260, k.compte, K(0, 0, 1.4, minuterie(56, 'm0')), 'pop', { z: k.demandes - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.demandes, chip(tel ? '200 demandes par jour' : '200 demandes par jour', VI, 28), 'pop')
        + IN(W / 2, tel ? 170 : 142, k.six, chip('6 accords chacune', RG, 23), 'pop', { z: k.seul - 0.2 })
        + IN(W / 2, tel ? 170 : 142, k.seul, chip(tel ? '1 seul accord (abonnement)' : '1 seul accord, sur les demandes d’abonnement', VE, 23), 'pop')
        + `<g data-fx="fade" data-a="${k.quinze - 1}">${rail(y1)}${jauge('j6', y1, RG)}${T(x0, y1 - 40, '6 gates', { s: 22, a: 'start', f: '#ffb3bd' })}</g>`
        + IN(x0 + 15 * u - 60, y1 + 9, k.quinze + 0.5, T(0, 0, '15 h', { s: 30, w: 900 }), 'stamp')
        + `<g data-fx="fade" data-a="${k.seul}">${rail(y2)}${jauge('j1', y2, VE)}${T(x0, y2 - 40, '1 gate', { s: 22, a: 'start', f: '#a8f0c8' })}</g>`
        + IN(x0 + (100 / 60) * u + 64, y2 + 10, k.heure + 0.2, T(0, 0, '1 h 40', { s: 28, w: 900 }), 'stamp')
        + `<g data-fx="fade" data-a="${k.douze - 0.2}">${L(`M${lim} ${y1 - 34}V${y2 + 34}`, JA, 5, 'stroke-dasharray="9 7"')}</g>` + IN(tel ? lim - 70 : lim - 20, tel ? 360 : y2 + 58, k.douze, chip('l’équipe : 12 h', JA, 21), 'pop')
        + `<g data-fx="fade" data-a="0" data-z="${k.deux - 0.3}">${many(14, (i) => IN((tel ? 160 : 190) + (i % 7) * (tel ? 44 : 60) + (i > 6 ? 18 : 0), (tel ? 562 : 420) - Math.floor(i / 7) * 34, k.file + i * 0.2, K(0, 0, 0.42, fiche('', GR, 30, { l: 110 }) + L('M-26 10h52', INK, 7)), 'drop', { z: k.seul + i * 0.04 }))}</g>`
        + IN(tel ? 240 : 760, tel ? 622 : 408, k.file + 0.5, chip(tel ? 'La file grandit' : 'La file grandit|chaque jour', RG, 24), 'pop', { z: k.seul - 0.2 })
        + IN(tel ? 240 : 820, tel ? 676 : 200, k.depeche - 0.3, chip('Chacun se dépêche', GR, 21), 'stamp', { z: k.seul - 0.2 })
        + IN(tel ? 150 : 776, tel ? 512 : 222, k.lieu, K(0, 0, tel ? 0.85 : 1, minuterie(48, 'm1')) + G(0, 78, chip('45 s', GR, 24)), 'pop')
        + IN(tel ? 340 : 890, tel ? 512 : 222, k.deux, K(0, 0, tel ? 1 : 1.15, minuterie(48, 'm2')) + G(0, 78, chip('2 min', VE, 24, { fond: VE })), 'pop')
        + gens(tel ? 245 : 150, sol, 130, k.regard - 0.4, 'leon', '')
        + IN(tel ? 240 : 520, tel ? 654 : 398, k.regard, chip(tel ? 'Moins d’arrêts,|un vrai regard' : 'Moins d’arrêts, un vrai regard', VE, 27), 'stamp'),
      tick(t, $) {
        $('j6')?.setAttribute('width', n(Math.max(1, 15 * u * pr(t, k.quinze - 0.8, 1.4, E.io))));
        $('j1')?.setAttribute('width', n(Math.max(1, (100 / 60) * u * pr(t, k.heure - 0.4, 0.8))));
        tourne($, 'm0', (t - t0) * 120); tourne($, 'm1', pr(t, k.lieu, 0.8) * 270); tourne($, 'm2', pr(t, k.deux, 1) * 720);
      },
    };
  };

  plans['La corbeille'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), bx = tel ? 240 : 480;
    const bac = F('M-72-120H72L56 0H-56Z', U('acier'), ct(4)) + [-34, 0, 34].map((x) => L(`M${x} -100L${x * 0.8} -16`, INK, 7, 'opacity=".45"')).join('') + `<g data-id="couv">${R(-86, -140, 172, 22, U('cote'), `rx="8" ${ct(3.5)}`)}${R(-20, -154, 40, 16, U('laiton'), `rx="6" ${ct(3)}`)}</g>`;
    const doc = (nom) => plat(100, 116) + T(0, -22, nom, { s: 20, f: INK }) + [0, 1, 2].map((i) => R(-32, -4 + i * 17, 64 - i * 10, 7, '#c9b59a', 'rx="3"')).join('');
    return {
      html: IN(W / 2, tel ? 130 : 118, k.parfois, fiche(tel ? 'Le meilleur bouton :|celui qu’on enlève' : 'Le meilleur bouton : celui dont on n’a plus besoin', VI, 28), 'pop', { z: k.ordi - 0.2 })
        + IN(bx, tel ? 330 : 280, t0 + 0.5, K(0, 0, 1.1, bouton('rouge', pause, 'b')), 'pop', { z: k.ordi - 0.2 })
        + IN(W / 2, tel ? 490 : 380, k.repare - 0.1, chip('Rends le geste réparable', VE, 30, { fond: VE }), 'stamp', { z: k.ordi - 0.2 })
        + `<g data-fx="fade" data-a="${k.ordi - 0.1}" data-z="${k.mail - 0.2}">${IN(bx, tel ? 530 : 428, k.ordi, bac, 'rise')}<g data-id="doc">${doc('Fichier')}</g></g>`
        + IN(W / 2, tel ? 112 : 104, k.corbeille, chip(tel ? 'Pas supprimé : à la corbeille' : 'Il ne supprime pas : il met à la corbeille', VI, 24), 'pop', { z: k.soft - 0.2 })
        + IN(tel ? 390 : 730, tel ? 240 : 270, k.trente, plat(140, 140) + R(-70, -70, 140, 32, RG, 'rx="12"') + T(0, 30, '30', { s: 60, f: INK, w: 900 }) + T(0, 58, 'jours', { s: 20, f: INK }), 'drop', { z: k.mail - 0.2 })
        + IN(W / 2, tel ? 130 : 130, k.soft - 0.1, terme('Soft delete', 'supprimer sans vraiment effacer', JA, tel ? 420 : 460), 'stamp', { z: k.mail - 0.2 })
        + IN(tel ? 132 : 250, tel ? 250 : 240, k.mail, ecran(tel ? 210 : 300, 150, 'Brouillon', TQ, G(0, 22, R(-52, -32, 104, 64, PAP, `rx="6" ${ct(3)}`) + L('M-50-30L0 8 50-30', INK, 3))), 'gauche', { z: k.prevenu - 0.2 })
        + IN(tel ? 132 : 250, tel ? 372 : 368, k.envoies, chip('C’est toi qui l’envoies', TQ, 21), 'pop', { z: k.prevenu - 0.2 })
        + IN(tel ? 352 : 710, tel ? 250 : 240, k.virement, K(0, 0, tel ? 1.1 : 1.35, minuterie(56, 'm')), 'drop', { z: k.essaie - 0.2 })
        + IN(tel ? 352 : 710, tel ? 372 : 368, k.virement + 0.4, chip(tel ? 'Virement : part|dans 30 min' : 'Le virement part dans 30 min', JA, 22), 'pop', { z: k.prevenu - 0.2 })
        + IN(tel ? 352 : 480, tel ? 500 : 320, k.arreter - 0.3, K(0, 0, tel ? 0.7 : 0.8, bouton('rouge', croix, 'b2')) + G(0, 52, chip('Encore arrêtable', RG, 20)), 'pop', { z: k.prevenu - 0.2 })
        + IN(tel ? 132 : 330, tel ? 250 : 240, k.prevenu, F('M-56 34C-34 18-50-50 0-56C50-50 34 18 56 34Z', U('laiton'), ct(4)) + C(0, 48, 12, U('laiton'), ct(3)) + L('M-66-40L66 50', RG, 12), 'pop', { z: k.essaie - 0.2 })
        + IN(tel ? 240 : 400, tel ? 462 : 400, k.rien - 0.5, chip(tel ? 'Personne prévenu :|le délai ne sert à rien' : 'Personne prévenu : le délai ne sert à rien', RG, 24, { fond: RG }), 'stamp', { z: k.essaie - 0.2 })
        + `<g data-fx="fade" data-a="${k.essaie - 0.1}">${IN(tel ? 150 : 330, tel ? 530 : 428, k.essaie, bac, 'rise')}<g data-id="retour">${doc('Fichier')}</g></g>`
        + IN(W / 2, tel ? 120 : 108, k.essaie, fiche('Une corbeille, ça s’essaie', VE, 30), 'pop')
        + IN(tel ? 340 : 700, tel ? 590 : 380, k.recupere, chip(tel ? 'Déjà récupéré|un fichier dedans ?' : 'Déjà récupéré un fichier dedans ?', JA, 22), 'stamp'),
      tick(t, $) {
        const p = pr(t, k.corbeille - 0.6, 1.2, E.io), top = tel ? 530 : 428;
        pose($, 'doc', lerp(tel ? 90 : 190, bx, p), lerp(tel ? 280 : 250, top - 70, p) - Math.sin(p * Math.PI) * 120, 1 - p * 0.35, p * 14, 1 - cl((p - 0.85) * 7));
        $('couv')?.setAttribute('transform', `rotate(${n(-40 * Math.sin(cl((t - k.corbeille + 0.9) / 1.9) * Math.PI))} 82 -128)`);
        const r = pr(t, k.essaie + 0.5, 1.4, E.io), x = tel ? 150 : 330;
        pose($, 'retour', lerp(x, tel ? 340 : 590, r), lerp(top - 70, tel ? 380 : 280, r) - Math.sin(r * Math.PI) * 60, 0.65 + r * 0.35, (1 - r) * 14, cl(r * 6));
        tourne($, 'm', pr(t, k.virement, 8, E.lin) * 180); enfonce($, 'b2', t, [k.arreter]);
      },
    };
  };

  plans['Sans arrêter la ligne'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), ax = tel ? 240 : 760;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.apres - 0.2}">${defile('a', 5)}</g>`
        + IN(W / 2, tel ? 200 : 180, k.regarder - 0.4, terme('Sans arrêter', 'on peut aussi regarder la ligne tourner', JA, tel ? 420 : 500), 'stamp', { z: k.apres - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.cote - 0.2}">` + many(10, (i) => `<g data-id="d${i}">${K(0, 0, tel ? 0.46 : 0.9, assiette())}</g>`) + '</g>'
        + IN(W / 2, tel ? 120 : 110, k.apres, fiche('Après coup', VI, 34), 'pop', { z: k.cote - 0.2 })
        + IN(W / 2, tel ? 196 : 184, k.servie - 0.2, chip('L’assiette est déjà servie', TQ, 23), 'pop', { z: k.cote - 0.2 })
        + gens(tel ? 378 : 760, sol - (tel ? 6 : 0), tel ? 164 : 200, k.dix - 0.9, 'chef', '', { z: k.cote - 0.2 })
        + IN(tel ? 240 : 520, tel ? 330 : 296, k.dix - 0.1, `<g data-id="loupe">${C(0, 0, 44, '#bdf0ff', `fill-opacity=".22" stroke="${INK}" stroke-width="12"`)}${C(0, 0, 44, 'none', 'stroke="#e9e4ff" stroke-width="6"')}${L('M32 32l40 40', INK, 20)}${L('M32 32l40 40', '#c97a1c', 12)}</g>`, 'pop', { z: k.cote - 0.2 })
        + IN(tel ? 200 : 280, tel ? 420 : 300, k.dix, chip('1 sur 10, goûtée', JA, 27), 'stamp', { z: k.cote - 0.2 })
        + IN(tel ? 240 : 280, tel ? 488 : 360, k.repare - 0.3, chip('Bien si ça se répare', VE, 23, { fond: VE }), 'pop', { z: k.cote - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.cote, fiche('Ou à côté', TQ, 34), 'pop')
        + IN(ax, tel ? 330 : 282, k.cote + 0.2, R(-110, 0, 220, 22, U('bois'), ct(3)) + L('M-80 22v40M80 22v40', INK, 9) + K(0, 0, 1.3, assiette(true)), 'droite')
        + IN(ax, tel ? 240 : 196, k.attend, chip('attend qu’on décide', JA, 22), 'pop', { z: k.attente - 0.5 })
        + `<g data-fx="fade" data-a="${k.cote}">${defile('c', 5)}</g>`
        + gens(tel ? 390 : 520, sol, tel ? 150 : 180, k.note - 0.3, 'robot', '')
        + IN(tel ? 160 : 280, tel ? 440 : 288, k.attente - 0.3, fiche(tel ? '« En attente|de décision »' : '« En attente de décision »', RG, 27), 'stamp')
        + IN(tel ? 160 : 280, tel ? 530 : 370, k.avance, chip(tel ? 'Le reste avance' : 'Le reste avance sans attendre', VE, 25, { fond: VE }), 'pop'),
      tick(t, $) {
        for (let i = 0; i < 10; i++) { const p = pr(t, k.apres + i * 0.14, 1, E.out), x = tel ? 30 + i * 47 : 90 + i * 66; pose($, 'd' + i, lerp(-80 - i * 20, x, p), sol - (i === 6 ? pr(t, k.dix, 0.5, E.back) * (tel ? 110 : 60) : 0), (tel ? 1 : 1) * (i === 6 ? 1 + pr(t, k.dix, 0.5) * 0.3 : 1)); }
        const l = $('loupe'); if (l) { const p = pr(t, k.dix, 1.2, E.io); l.setAttribute('transform', `translate(${n((tel ? 72 : -34) * p)} ${n((tel ? 126 : 70) * p + Math.sin(t * 2) * 5)})`); }
        roule($, 'c', 5, -50, W + 50, sol, t * 90); roule($, 'a', 5, -50, W + 50, sol, t * 90);
      },
    };
  };

  plans['De quoi décider'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = tel ? 240 : 430, cw = tel ? 420 : 500, cy = tel ? 230 : 250;
    const ligne = (a, y, g, d, c) => IN(cx, y, a, R(-cw / 2 + 16, -23, cw - 32, 46, '#22305a', `rx="10" stroke="${c}" stroke-width="2.5"`) + T(-cw / 2 + 30, 8, g, { s: 20, a: 'start', f: '#b9c6ff', max: 150 }) + T(cw / 2 - 30, 10, d, { s: 27, a: 'end', w: 900, max: cw - 190 }), 'droite');
    const bx = tel ? [90, 240, 390] : [250, 430, 610], by = tel ? 510 : 412;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.plutot - 0.3}">${IN(cx, cy, t0 + 0.4, ecran(cw, 210, 'Autoriser ?', GR, T(0, -6, 'Claude veut utiliser l’outil', { s: 24, f: '#d9def8', max: cw - 30 }) + T(0, 40, '« modifier abonnement »', { s: 30, f: JA, w: 900, max: cw - 30 })), 'pop')}</g>`
        + IN(cx, tel ? 96 : 100, k.voit - 0.1, chip('Que voit Léon à l’écran ?', VI, 24), 'pop', { z: k.plutot - 0.3 })
        + IN(cx, cy - 0, k.plutot - 0.1, ecran(cw, 280, 'Abonnement de Mme Martin', VI), 'pop')
        + ligne(k.avant, cy - 62, 'Avant → après', '', '#8fa4ff')
        + IN(cx, cy - 62, k.avant, T(tel ? 10 : -30, 10, '20 €', { s: 32, w: 900 }), 'stamp') + IN(cx, cy - 62, k.apres - 0.2, T(tel ? 128 : 96, 10, '→ 35 €', { s: 32, w: 900, f: '#8fffc0' }), 'stamp')
        + ligne(k.debite - 0.1, cy - 6, 'La carte', 'débitée aujourd’hui', JA)
        + IN(cx, cy + 60, k.inhabituel - 0.4, R(-cw / 2 + 16, -30, cw - 32, 60, RG, `rx="10" ${ct(3)}`) + T(0, -4, '⚠ Montant inhabituel ?', { s: 23, w: 900 }) + T(0, 21, 'il s’affiche en rouge', { s: 19 }), 'stamp')
        + gens(tel ? 380 : 820, sol, tel ? 150 : 210, k.voit, 'leon', tel ? '' : 'Léon', { z: tel ? k.chiffres - 0.3 : undefined })
        + IN(tel ? 340 : 800, tel ? 446 : 200, k.comment, bulle(tel ? 'Je décide|comment ?' : 'Et je décide|comment, moi ?', RG, 'd', 23), 'pop', { z: k.plutot + 0.3 })
        + IN(tel ? 140 : 430, tel ? 440 : 420, k.chiffres, fiche(tel ? 'Écrit par|ton programme' : 'Chiffres écrits par ton programme', TQ, 24), 'stamp', { z: k.resume - 0.5 })
        + gens(tel ? 380 : 820, tel ? sol : 440, tel ? 150 : 150, k.jamais - 0.3, 'robot', '', { z: k.trois - 0.3 })
        + (tel ? '' : '') + IN(tel ? 420 : 862, tel ? 456 : 296, k.jamais, ko(28), 'stamp', { z: k.piege - 0.2 })
        + IN(tel ? 420 : 870, tel ? 440 : 300, k.piege - 0.1, K(0, 0, 1, fiche('', RG, 20, { l: 76, h: 92 }) + T(0, 14, '☠', { s: 40, f: RG })), 'drop', { z: k.trois - 0.3 })
        + IN(tel ? 140 : 430, tel ? 530 : 420, k.resume - 0.3, chip(tel ? 'Claude piégé :|Léon piégé aussi' : 'Claude piégé : son résumé piège Léon', RG, 23), 'pop', { z: k.trois - 0.3 })
        + [['vert', coche, 'Oui', k.oui], ['rouge', croix, 'Non', k.non], ['jaune', L('M-12 11l3-10L8-16l8 8L-1 9z', '#fff', 5), 'Je corrige', k.corrige]].map(([c, ic, mot, a], i) => IN(bx[i], by + (tel ? 20 : 0), Math.min(a - 0.2, k.trois + i * 0.2), K(0, 0, tel ? 0.86 : 0.9, bouton(c, ic, 'c' + i)) + G(0, 50, chip(mot, [VE, RG, JA][i], 23)), 'drop')).join(''),
      tick(t, $) { [k.oui, k.non, k.corrige].forEach((a, i) => enfonce($, 'c' + i, t, [a + 0.1])); },
    };
  };

  plans['Vingt minutes trop tard'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), pos = tel ? [[240, 190], [240, 338], [240, 500]] : [[170, 250], [480, 250], [790, 250]];
    const etape = (i, a, h, corps, c) => IN(pos[i][0], pos[i][1], a, tel ? plat(420, 130, { f: '#160d38', c }) + T(-128, 14, h, { s: 36, w: 900, f: c }) + T(66, -8, corps, { s: 22, max: 240 }) : plat(270, 200, { f: '#160d38', c }) + T(0, -40, h, { s: 46, w: 900, f: c, max: 250 }) + T(0, 20, corps, { s: 22, max: 250, lh: 1.3 }), tel ? 'droite' : 'drop', { z: k.billet - 0.3 });
    const train = [0, 1].map((i) => G(i * 128, 0, R(-60, -76, 118, 60, i ? U('acier') : U('cuivre'), `rx="12" ${ct(3.5)}`) + [-34, 2].map((x) => R(x, -64, 26, 24, '#ffe9a6', `rx="5" ${ct(2.5)}`)).join('') + [-32, 30].map((x) => C(x, -12, 12, INK) + C(x, -12, 4, '#c9c2e0')).join(''))).join('') + L('M60-34h12', INK, 7);
    return {
      html: etape(0, k.dix, '10 h', 'Léon dit oui :|rembourser 120 €', '#8fffc0') + etape(1, k.vingt, '10 h 20', 'Un collègue a déjà|remboursé par téléphone', JA) + etape(2, k.execute, '× 2', 'L’agent exécute l’accord :|le client est payé deux fois', '#ff7d8f')
        + (tel ? '' : gens(170, sol, 110, k.accepte - 0.3, 'leon', '', { z: k.billet - 0.3 }) + gens(480, sol, 110, k.collegue, 'employe', '', { z: k.billet - 0.3 }) + gens(790, sol, 108, k.deux - 0.4, 'client', '', { z: k.billet - 0.3 }))
        + IN(tel ? 418 : 880, tel ? 552 : 366, k.deux, K(0, 0, 1.4, piece(16)) + G(22, 22, K(0, 0, 1.4, piece(16))), 'stamp', { z: k.billet - 0.3 })
        + IN(W / 2, tel ? 96 : 96, k.bon, chip('L’accord était bon', VE, 27), 'pop', { z: k.billet - 0.3 })
        + IN(W / 2, tel ? 640 : 150, k.monde, chip(tel ? 'Le monde a changé' : 'Mais le monde a changé entre-temps', RG, 25, { fond: RG }), 'stamp', { z: k.billet - 0.3 })
        + IN(W / 2, tel ? 96 : 96, k.billet - 0.1, chip('Un accord = un billet de train', VI, 27), 'pop')
        + IN(W / 2, tel ? 330 : 240, k.billet, `<g data-id="billet">${plat(tel ? 420 : 620, tel ? 330 : 190, { c: JA, e: 5 })}${tel ? L('M-210 60H210', INK, 3, 'stroke-dasharray="8 8"') : L('M180-95V95', INK, 3, 'stroke-dasharray="8 8"')}</g>`, 'drop')
        + IN(W / 2 - (tel ? 0 : 130), tel ? 226 : 210, k.trajet - 0.2, T(0, 0, 'Ce trajet exact', { s: 34, f: INK, w: 900 }) + T(0, 34, 'ce montant, ce client', { s: 22, f: '#5a3a7a' }), 'stamp')
        + IN(W / 2 - (tel ? 0 : 130), tel ? 304 : 276, k.autre, T(0, 0, 'pas un autre', { s: 24, f: RG, w: 900 }), 'pop')
        + IN(W / 2 + (tel ? 0 : 66), tel ? 356 : 272, k.limite - 0.1, chip('Une heure limite', RG, 22, { fond: RG }), 'stamp')
        + IN(W / 2 + (tel ? 0 : 245), tel ? 416 : 232, k.fois - 0.3, C(0, 0, 40, U('mur'), ct(4)) + T(0, 72, 'Une seule fois', { s: 19, f: INK, w: 900 }), 'stamp')
        + `<g data-fx="fade" data-a="${k.partir - 0.5}"><g data-id="train">${K(0, 0, tel ? 0.8 : 1, train)}</g></g>`
        + IN(tel ? 400 : 900, tel ? 556 : 318, k.train, ok(34), 'stamp') + IN(W / 2, tel ? 662 : 374, k.partir, chip(tel ? 'Avant d’exécuter,|revérifie l’état' : 'Avant d’exécuter : revérifie l’état', VE, 25, { fond: VE }), 'pop'),
      tick(t, $) { pose($, 'train', lerp(-280, tel ? 210 : 690, pr(t, k.partir - 0.4, 1.8)), sol, tel ? 0.8 : 1); },
    };
  };

  plans['Le doigt qui clique tout seul'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), px = tel ? 220 : 390;
    const tuile = tel ? 31 : 27, gx = W / 2 - tuile * 4.5, gy = tel ? 190 : 150;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.compte - 0.2}">${IN(px, tel ? 320 : 250, t0 + 0.2, ecran(300, 240, 'Site web', GR, [0, 1, 2].map((i) => R(-120, -54 + i * 18, 240 - i * 40, 8, '#3a4a74', 'rx="4"')).join('') + R(-136, 14, 272, 94, PAP, `rx="12" ${ct(3)}`) + T(0, 42, '🍪 Cookies ?', { s: 24, f: INK }) + R(-80, 56, 160, 40, VE, `rx="10" ${ct(3)}`) + T(0, 84, 'Accepter', { s: 22 })), 'pop')}<g data-id="doigt">${main()}</g>${IN(tel ? 240 : 700, tel ? 100 : 200, k.cliques - 0.2, chip(tel ? 'Cliqué avant de lire' : 'Tu cliques avant de lire', RG, 27), 'stamp')}${IN(tel ? 240 : 700, tel ? 500 : 290, k.tous, chip('Nous le faisons tous', VI, 24), 'pop')}</g>`
        + IN(W / 2, tel ? 100 : 92, k.compte, chip(tel ? 'Anthropic, dans Claude Code' : 'Anthropic a compté, dans Claude Code', VI, 23), 'pop', { z: k.remede - 0.2 })
        + `<g data-fx="fade" data-a="${k.compte}" data-z="${k.fatigue - 0.3}">${many(100, (i) => `<g transform="translate(${n(gx + (i % 10) * tuile)} ${n(gy + Math.floor(i / 10) * (tel ? 31 : 22))})">${EL(0, 0, tuile * 0.4, tel ? 12 : 9, '#39376e', `data-id="q${i}" stroke="${INK}" stroke-width="2"`)}</g>`)}</g>`
        + IN(tel ? 240 : 780, tel ? 560 : 240, k.pct, plat(220, tel ? 110 : 140, { f: '#160d38', c: RG }) + T(0, tel ? 14 : 8, '93 %', { s: 64, w: 900, f: '#ff7d8f' }) + T(0, tel ? 44 : 48, 'acceptées', { s: 21 }), 'stamp', { z: k.fatigue - 0.3 })
        + IN(tel ? 240 : 170, tel ? 654 : 250, k.plus, chip(tel ? 'Plus on demande,|moins on lit' : 'Plus on demande,|moins on lit', JA, 24), 'pop', { z: k.remede - 0.2 })
        + IN(W / 2, tel ? 250 : 210, k.fatigue - 0.2, terme('Approval fatigue', 'la fatigue d’approbation', JA, tel ? 440 : 500), 'stamp', { z: k.remede - 0.2 })
        + gens(W / 2, sol, tel ? 180 : 140, k.fatigue, 'leon', '', { z: k.remede - 0.2 }) + IN(W / 2 + 70, sol - (tel ? 180 : 126), k.fatigue + 0.6, T(0, 0, 'z z z', { s: 30, f: '#b9c6ff' }), 'rise', { z: k.remede - 0.2 })
        + IN(W / 2, tel ? 110 : 100, k.remede, fiche('Le remède : demander moins', VE, 28), 'pop', { z: k.regarde - 0.2 })
        + [0, 1, 2].map((i) => IN(W / 2 + (i - 1) * (tel ? 140 : 190), tel ? 300 : 270, k.remede + 0.2 + i * 0.15, fiche('oui ?', GR, 30, { l: 130 }) + DRAW('M-56 -24L56 36', RG, 10, k.remede + 1.1 + i * 0.35, 0.3), 'drop', { z: k.cinquante - 0.35 })).join('')
        + IN(tel ? 240 : 260, tel ? 250 : 240, k.cinquante - 0.2, ecran(tel ? 360 : 360, 150, 'Dans le programme', TQ, T(0, 14, 'si montant < 50 € :', { s: 27, f: '#d9def8' }) + `<g data-fx="fade" data-a="${k.regle}">${T(0, 50, 'accepter', { s: 30, w: 900, f: '#8fffc0' })}</g>`), 'gauche', { z: k.regarde - 0.2 })
        + IN(tel ? 240 : 700, tel ? 560 : 430, k.bricole - 0.2, perso('robot', tel ? 160 : 180), 'rise', { z: k.regarde - 0.2 })
        + IN(tel ? 240 : 700, tel ? 560 : 430, k.ferme - 0.2, F('M-100 0V-150C-100-240 100-240 100-150V0Z', '#bdf0ff', `fill-opacity=".16" stroke="#d5f4ff" stroke-width="5"`) + L('M-78-40V-150C-78-184-56-200-30-206', '#fff', 5, 'opacity=".6"') + R(-116, -8, 232, 18, U('laiton'), `rx="8" ${ct(3)}`), 'drop', { z: k.regarde - 0.2 })
        + IN(tel ? 240 : 700, tel ? 624 : 176, k.casser - 0.6, chip('Un espace fermé', TQ, 24, { fond: TQ }), 'pop', { z: k.regarde - 0.2 })
        + IN(W / 2, tel ? 100 : 96, k.regarde, chip('Est-ce qu’on regarde encore ?', VI, 26), 'pop')
        + `<g data-fx="fade" data-a="${k.regarde}">${defile('f', 3, () => assiette(true))}</g>`
        + `<g data-id="faux">${plat(tel ? 330 : 370, 130, { c: RG, e: 5 })}${T(0, -20, 'Fausse demande', { s: 24, f: RG, w: 900 })}${T(0, 16, 'Servir la raclette', { s: 25, f: INK })}${T(0, 46, 'sur la Lune ?', { s: 25, f: INK })}</g>`
        + IN(tel ? 240 : 780, tel ? 380 : 200, k.previens, chip('L’équipe est prévenue', TQ, 22), 'pop')
        + gens(tel ? 400 : 780, sol, tel ? 140 : 190, k.previens - 0.3, 'leon', '')
        + IN(tel ? 240 : 400, tel ? 670 : 400, k.sert - 0.7, chip(tel ? 'Si elle passe, le bouton|ne sert plus à rien' : 'Si elle passe, ton bouton ne sert plus à rien', RG, 24, { fond: RG }), 'stamp'),
      tick(t, $) {
        let d = 0; for (const a of [k.cliques - 0.3, k.cliques + 0.4, k.tous, k.tous + 0.5]) d = Math.max(d, cl(1 - Math.abs(t - a) / 0.25));
        pose($, 'doigt', px + 50 + (1 - d) * 24, (tel ? 390 : 320) + 4 - (1 - d) * 22);
        const q = Math.round(93 * pr(t, k.pct - 0.5, 1.6, E.io)); for (let i = 0; i < 100; i++) $('q' + i)?.setAttribute('fill', i < q ? '#4fe396' : '#39376e');
        roule($, 'f', 3, -50, W + 50, sol, t * 80);
        const p = pr(t, k.fausse - 0.2, 1.2), e = pr(t, k.passe, 1.4, E.in), f = $('faux');
        if (f) { pose($, 'faux', lerp(-220, tel ? 220 : 390, p) + e * W, tel ? 270 : 270, 1, -3); f.style.opacity = t >= k.fausse - 0.2 ? 1 - cl((e - 0.6) * 3) * 0.75 : 0; }
      },
    };
  };

  plans['Personne ne répond'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), mx = tel ? 240 : 480, my = tel ? 240 : 230;
    const horloge = C(0, 0, 46, PAP, ct(5)) + L('M0 0L-14 24M0 0V-34', INK, 6) + C(0, 0, 5, RG);
    const tabouret = EL(0, 2, 46, 8, '#07051a', 'opacity=".5"') + R(-40, -78, 80, 18, U('bois'), `rx="7" ${ct(3)}`) + L('M-28-60l-8 60M28-60l8 60M-32-26h64', INK, 9) + L('M-28-60l-8 60M28-60l8 60', U('acier'), 4);
    return {
      html: IN(tel ? 70 : 100, tel ? 110 : 130, t0 + 0.2, horloge + G(0, 78, chip('19 h', JA, 24)), 'pop')
        + `<g data-fx="fade" data-a="0" data-z="${k.moitie - 0.2}">${IN(tel ? 130 : 220, sol, t0 + 0.4, tabouret, 'fade')}${IN(tel ? 130 : 220, sol - 130, k.parti, chip('Léon est parti', GR, 22), 'pop')}</g>`
        + gens(tel ? 370 : 760, sol, tel ? 160 : 190, k.demande - 0.3, 'robot', '', { z: k.demandeur - 0.3 })
        + IN(tel ? 280 : 480, tel ? 170 : 200, k.demande, ecran(tel ? 290 : 320, 110, 'Accord demandé', VI, T(0, 34, 'aucune réponse…', { s: 24, f: '#b9c6ff' })), 'pop', { z: k.limite - 0.2 })
        + IN(mx, tel ? 400 : 356, k.passe, chip('Que se passe-t-il ?', JA, 27), 'stamp', { z: k.limite - 0.2 })
        + IN(mx, my, k.limite - 0.1, C(0, 0, 96, U('h-or')) + K(0, 0, tel ? 1.3 : 1.4, minuterie(56, 'm')), 'drop', { z: k.demandeur - 0.3 })
        + IN(mx, tel ? 110 : 96, k.limite, chip('Une heure limite', VI, 26), 'pop', { z: k.escalade - 0.2 })
        + IN(tel ? 120 : 760, tel ? 606 : 440, k.autre - 0.6, perso('albert', tel ? 180 : 210), 'gauche', { z: k.silence - 0.2 })
        + IN(tel ? 244 : 720, tel ? 426 : 190, k.moitie, `<g data-id="cloche">${F('M-36 22C-22 10-32-34 0-36C32-34 22 10 36 22Z', U('laiton'), ct(3.5))}${C(0, 32, 8, U('laiton'), ct(2.5))}</g>` + G(0, 68, chip('à mi-temps', JA, 21)), 'pop', { z: k.silence - 0.2 })
        + IN(mx, tel ? 110 : 110, k.escalade - 0.2, terme('Escalade', 'la demande passe à quelqu’un d’autre', JA, tel ? 420 : 460), 'stamp', { z: k.repond - 0.2 })
        + IN(mx, tel ? 110 : 100, k.repond, chip('Et si personne ne répond ?', VI, 26), 'pop', { z: k.demandeur - 0.3 })
        + IN(mx, my + (tel ? 10 : 0), k.non - 0.1, plat(240, 130, { f: RG, c: '#fff', e: 6 }) + T(0, 30, 'NON', { s: 84, w: 900 }), 'stamp', { z: k.demandeur - 0.3 })
        + IN(mx, tel ? 400 : 370, k.silence, chip(tel ? 'Le silence ne vaut|jamais un oui' : 'Le silence ne vaut jamais un oui', RG, 25), 'pop', { z: k.demandeur - 0.3 })
        + IN(tel ? 320 : 660, tel ? 496 : 304, k.rend, chip(tel ? 'L’agent rend|ce qu’il a fait,|et le dit' : 'Il rend ce qu’il a fait,|et il le dit', TQ, 22), 'rise', { z: k.demandeur - 0.3 })
        + IN(mx, tel ? 110 : 100, k.demandeur, chip('Qui peut accepter ?', VI, 28), 'pop')
        + gens(tel ? 120 : 260, sol, tel ? 180 : 210, k.demandeur, 'employe', 'Demande')
        + gens(tel ? 360 : 700, sol, tel ? 180 : 210, k.accepte - 0.2, 'leon', 'Accepte')
        + IN(mx, tel ? 320 : 300, k.accepte, C(0, 0, 40, PAP, ct(4)) + T(0, 18, '≠', { s: 56, f: RG, w: 900 }), 'stamp', { z: k.cle - 0.6 })
        + gens(tel ? 120 : 480, tel ? 360 : 440, tel ? 130 : 130, k.cle - 0.5, 'robot', '')
        + IN(tel ? 300 : 480, tel ? 226 : 190, k.cle - 0.2, C(-30, 0, 20, 'none', `stroke="${JA}" stroke-width="11"`) + L('M-10 0H52M34 0v18M50 0v14', JA, 11) + L('M-50-36L60 36', RG, 12), 'stamp')
        + IN(tel ? 300 : 480, tel ? 292 : 250, k.cle + 0.1, chip(tel ? 'L’agent n’a jamais|la clé du bouton' : 'L’agent n’a jamais la clé', RG, 22), 'pop'),
      tick(t, $) {
        tourne($, 'm', pr(t, k.limite + 0.3, Math.max(1, k.moitie - k.limite), E.lin) * 180 + pr(t, k.repond - 0.6, k.non - k.repond + 0.6, E.lin) * 180);
        const c = $('cloche'); if (c) c.setAttribute('transform', `rotate(${n(t > k.moitie && t < k.repond ? Math.sin(t * 18) * 14 : 0)})`);
      },
    };
  };

  plans['Sûr à 95 %'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel);
    const jauge = C(0, 0, 62, PAP, ct(4)) + L('M-44 16A47 47 0 1 1 44 16', '#c9b8f2', 11) + `<g data-id="aig">${L('M0 0V-42', RG, 7)}</g>` + C(0, 0, 8, INK) + T(0, 40, 'sûr ?', { s: 22, f: INK });
    const auto = R(-70, -50, 140, 34, U('cuivre'), `rx="12" ${ct(3.5)}`) + F('M-44-50L-26-84H30L48-50Z', U('cuivre'), ct(3.5)) + F('M-32-52l12-24h20v24zM10-52v-24h18l12 24z', '#bdf0ff', ct(2)) + [-42, 42].map((x) => C(x, -14, 18, INK) + C(x, -14, 7, '#c9c2e0')).join('');
    const gx = tel ? 240 - 31 * 4.5 : 120, gy = tel ? 200 : 170, pas = tel ? 31 : 27;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.voiture - 0.3}">${gens(tel ? 360 : 250, sol, tel ? 170 : 200, t0 + 0.1, 'albert', 'Albert', { fx: 'fade' })}${IN(tel ? 120 : 620, sol, t0 + 0.3, perso('robot', tel ? 160 : 190), 'rise')}${IN(tel ? 150 : 620, tel ? 300 : 160, k.note + 1, K(0, 0, tel ? 1.1 : 1, jauge), 'pop')}${IN(tel ? 240 : 420, tel ? 150 : 110, k.note + 0.4, chip(tel ? 'Et si Claude|se notait ?' : 'Et si Claude donnait une note de confiance ?', VI, 24), 'pop')}${IN(tel ? 360 : 840, tel ? 320 : 300, k.hesite - 0.4, K(0, 0, tel ? 0.66 : 0.8, bouton('jaune', T(0, 12, '?', { s: 38, w: 900 }))) + G(0, 48, chip(tel ? 'Léon, s’il|hésite' : 'Léon, seulement|s’il hésite', JA, 21)), 'drop')}</g>`
        + `<g data-fx="fade" data-a="${k.voiture - 0.2}" data-z="${k.trompe - 0.3}">${F(`M${tel ? 190 : 420} 250L${tel ? 290 : 540} 250L${tel ? 440 : 760} ${sol}L${tel ? 40 : 200} ${sol}Z`, '#15123a', ct(3))}${DRAW(tel ? 'M240 262V590' : 'M480 262V432', JA, 7, k.voiture - 0.2, 0.6, 'stroke-dasharray="1 1"')}<g data-id="auto">${auto}</g>${IN(tel ? 380 : 730, tel ? 360 : 300, k.perdu - 0.4, L('M0 90V0', U('acier'), 12) + G(0, -14, fiche('?  ↔  ?', RG, 28, { l: 130, h: 70 })), 'rise')}${IN(tel ? 200 : 360, tel ? 190 : 200, k.route - 0.5, bulle('Je connais|la route !', RG, 'g', 30), 'pop')}${IN(W / 2, tel ? 110 : 100, k.perdu, chip('Le perdu se croit sûr', VI, 24), 'pop')}</g>`
        + IN(tel ? 120 : 220, sol, k.trompe - 0.1, perso('robot', tel ? 150 : 200), 'rise', { z: k.raison - 0.2 })
        + IN(tel ? 340 : 520, tel ? 330 : 260, k.trompe, fiche('', RG, 20, { l: 150, h: 180 }) + [0, 1, 2].map((i) => R(-50, -50 + i * 20, 100 - i * 12, 8, '#c9b59a', 'rx="4"')).join('') + T(0, 60, 'piégé ☠', { s: 26, f: RG, w: 900 }), 'droite', { z: k.raison - 0.2 })
        + IN(tel ? 200 : 300, tel ? 370 : 160, k.sur - 0.3, bulle('Je suis sûr !', RG, 'g', 30), 'stamp', { z: k.raison - 0.2 })
        + `<g data-fx="fade" data-a="${k.raison - 0.2}" data-z="${k.signes - 0.3}">${many(100, (i) => `<g transform="translate(${n(gx + (i % 10) * pas)} ${n(gy + Math.floor(i / 10) * (tel ? 31 : 23))})">${C(0, 0, tel ? 11 : 9.5, '#4fe396', `data-id="p${i}" stroke="${INK}" stroke-width="2"`)}</g>`)}</g>`
        + IN(W / 2, tel ? 120 : 110, k.raison, chip('Raison 99 fois sur 100', VE, 27), 'pop', { z: k.signes - 0.3 })
        + IN(tel ? 240 : 680, tel ? 580 : 300, k.centieme, plat(tel ? 400 : 390, tel ? 120 : 150, { c: RG, e: 6 }) + T(0, tel ? -14 : -20, 'La centième :', { s: 27, f: RG, w: 900 }) + T(0, tel ? 28 : 30, 'le compte de Mme Martin', { s: 27, f: INK, w: 900, max: tel ? 370 : 370 }), 'stamp', { z: k.signes - 0.3 })
        + IN(W / 2, tel ? 110 : 110, k.signes - 0.1, fiche(tel ? 'Des signes qu’il|ne choisit pas' : 'Des signes qu’il ne choisit pas', VE, 30), 'pop')
        + [['Un gros montant', k.montant, T(0, 12, '€€€', { s: 38, f: INK, w: 900 })], ['Un compte jamais vu', k.compte, C(0, -6, 18, INK) + F('M-30 36C-30 2 30 2 30 36Z', INK) + T(30, -16, '?', { s: 30, f: INK, w: 900 })], ['Une case vide', k.vide, R(-26, -22, 52, 44, 'none', `stroke="${INK}" stroke-width="6" stroke-dasharray="11 7"`)]].map(([nom, a, ic], i) => { const x = tel ? 150 : 200 + i * 280, y = tel ? 250 + i * 150 : 290; return IN(x, y, a - 0.2, C(0, 0, 80, U('h-or')) + EL(0, 46, 70, 16, U('acier'), ct(3)) + AMB('pulse', 0.03, 1.2, C(0, 0, 54, U('jaune'), ct(4))) + ic, 'drop') + IN(tel ? 340 : x, tel ? y : 400, a, chip(tel ? nom.replace(/^(Un compte|Une case|Un gros) /, '$1|') : nom, JA, 22), 'pop'); }).join(''),
      tick(t, $) {
        tourne($, 'aig', lerp(-110, 95, pr(t, k.note + 1.2, 1.2, E.back)) + Math.sin(t * 3) * 3);
        const p = cl((t - k.voiture) / (k.trompe - k.voiture)); pose($, 'auto', (tel ? 240 : 480) + Math.sin(p * 9) * (tel ? 60 : 100), lerp(sol - 2, tel ? 400 : 350, p), lerp(1.1, 0.7, p), Math.sin(p * 9 + 1.5) * 7);
        const d = $('p99'); if (d) d.setAttribute('fill', t > k.centieme - 0.2 ? RG : '#4fe396');
        if (d) d.setAttribute('r', n((tel ? 11 : 9.5) * (1 + pr(t, k.centieme - 0.2, 0.5, E.back) * 0.8)));
      },
    };
  };

  plans['Attendre, ou raccrocher'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel);
    const combine = L('M-64 8C-52-34 52-34 64 8', INK, 30) + L('M-64 8C-52-34 52-34 64 8', U('cuivre'), 20) + [-64, 64].map((x) => EL(x, 14, 25, 19, U('cuivre'), ct(4))).join('');
    const poste = R(-80, -60, 160, 150, U('acier'), `rx="22" ${ct(4)}`) + C(0, 24, 42, PAP, ct(3)) + many(8, (i) => { const a = (i * Math.PI) / 4; return C(n(Math.cos(a) * 28), n(24 + Math.sin(a) * 28), 6, INK); });
    const tx = tel ? 240 : 480;
    const fil = (a, z) => DRAW(tel ? 'M100 300C180 390 300 390 380 300' : 'M230 300C340 390 620 390 730 300', JA, 7, a, 0.8, `data-z="${z}" stroke-dasharray="1 1"`);
    return {
      html: IN(tx, tel ? 280 : 260, t0 + 0.3, K(0, 0, 1.2, poste + G(0, -78, combine)), 'pop', { z: k.ligne - 0.2 })
        + IN(tx, tel ? 130 : 110, k.deux, chip('Deux façons d’attendre', VI, 30), 'pop', { z: k.ligne - 0.2 })
        + IN(tx, tel ? 470 : 390, k.tel, chip('Comme au téléphone', JA, 27), 'stamp', { z: k.ligne - 0.2 })
        + IN(tx, tel ? 104 : 96, k.ligne, fiche('1. Rester en ligne', VE, 29), 'pop', { z: k.raccrocher - 0.2 })
        + gens(tel ? 110 : 190, sol, tel ? 160 : 190, k.ligne, 'robot', '', { z: k.raccrocher - 0.2 }) + gens(tel ? 370 : 770, sol, tel ? 160 : 190, k.ligne + 0.3, 'leon', 'Léon', { z: k.raccrocher - 0.2 })
        + fil(k.ligne + 0.4, k.raccrocher - 0.2)
        + IN(tel ? 110 : 190, tel ? 250 : 190, k.arrete, chip('en pause', GR, 23), 'pop', { z: k.raccrocher - 0.2 })
        + IN(tel ? 370 : 770, tel ? 250 : 190, k.minute - 0.6, chip('Dans la minute', VE, 23), 'stamp', { z: k.raccrocher - 0.2 })
        + IN(tx, tel ? 190 : 200, k.outil - 1.4, terme('canUseTool', 'la fonction de l’Agent SDK', '#6fe4ee', tel ? 360 : 400), 'stamp', { z: k.raccrocher - 0.2 })
        + IN(tx, tel ? 104 : 96, k.raccrocher, fiche('2. Raccrocher, rappeler', JA, 29), 'pop', { z: k.managed - 0.2 })
        + IN(tx, tel ? 210 : 200, k.file - 0.4, L(`M-150 -46H150`, U('laiton'), 10) + [-100, 0, 100].map((x, i) => G(x, 0, L('M0-46v16', INK, 5) + fiche(i === 1 ? 'Accord ?' : '', i === 1 ? RG : GR, 21, { l: i === 1 ? 112 : 84, h: 76 }))).join('') + G(0, 66, chip('La demande attend dans une file', TQ, 20)), 'haut', { z: k.managed - 0.2 })
        + gens(tel ? 100 : 180, sol, tel ? 170 : 180, k.raccrocher + 0.3, 'robot', '', { z: k.managed - 0.2 })
        + IN(tel ? 100 : 180, sol - (tel ? 230 : 240), k.eteint, chip('éteint  z z', GR, 22), 'pop', { z: k.reprend - 0.2 })
        + IN(tel ? 360 : 700, tel ? 440 : 340, k.quatre - 0.2, K(0, 0, 1.1, minuterie(56, 'm')) + G(0, 92, chip('4 heures après', JA, 22)), 'pop', { z: k.managed - 0.2 })
        + IN(tel ? 160 : 450, tel ? 340 : 340, k.reprend, chip(tel ? 'Il reprend|où il en était' : 'Il reprend où il en était', VE, 25, { fond: VE }), 'stamp', { z: k.managed - 0.2 })
        + IN(tx, tel ? 104 : 96, k.managed, fiche('Chez Managed Agents', VI, 29), 'pop', { z: k.piege - 0.2 })
        + IN(tx, tel ? 220 : 220, k.managed + 0.3, ecran(tel ? 340 : 400, 150, 'Anthropic garde la ligne', VI, `<g data-fx="fade" data-a="${k.session}">${T(0, 30, '⏸ session en pause', { s: 28, f: JA })}</g>`), 'pop', { z: k.piege - 0.2 })
        + IN(tx, tel ? 344 : 336, k.envoie - 0.3, chip(tel ? '↑ ton programme répond' : '↑ ton programme envoie la réponse', TQ, 22), 'rise', { z: k.piege - 0.2 })
        + [['vert', coche, 'oui'], ['rouge', croix, 'non']].map(([c, ic, mot], i) => IN(tx + (i ? 90 : -90), tel ? 480 : 420, k.envoie + i * 0.25, K(0, 0, 0.8, bouton(c, ic)) + G(0, 48, chip(mot, i ? RG : VE, 22)), 'drop', { z: k.piege - 0.2 })).join('')
        + IN(tx, tel ? 104 : 96, k.piege, fiche(tel ? 'Le piège de canUseTool' : 'Un piège avec canUseTool', RG, 29), 'stamp')
        + IN(tel ? 140 : 250, tel ? 290 : 260, k.liste - 0.4, plat(tel ? 220 : 270, 170) + T(0, -46, 'Autorisés', { s: 27, f: INK, w: 900 }) + T(0, -2, 'cet outil ✓', { s: 24, f: VE, w: 900 }) + [0, 1].map((i) => R(-80, 20 + i * 26, 150 - i * 40, 9, '#c9b59a', 'rx="4"')).join(''), 'gauche')
        + IN(tel ? 360 : 700, tel ? 280 : 260, k.sonne - 0.8, F('M-64 40C-40 22-56-60 0-66C56-60 40 22 64 40Z', U('acier'), ct(4)) + C(0, 56, 13, U('acier'), ct(3)) + L('M-70-50L70 58', RG, 13), 'pop')
        + `<g data-fx="fade" data-a="${k.liste}"><g data-id="pl">${K(0, 0, 1.1, assiette())}</g></g>`
        + IN(tx, tel ? 480 : 380, k.sonne, chip(tel ? 'La fonction|ne sonne même pas' : 'La fonction ne sonne même pas', RG, 28, { fond: RG }), 'stamp'),
      tick(t, $) { tourne($, 'm', pr(t, k.quatre - 0.2, 1.4, E.io) * 1440); pose($, 'pl', lerp(-80, W + 80, cl((t - k.liste) / 3.4)), sol); },
    };
  };

  plans['Le guichet pose une question'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), gx = tel ? 300 : 620, gy = tel ? 330 : 340;
    const guichet = R(-130, -150, 260, 250, U('bois'), `rx="12" ${ct(4)}`) + R(-104, -108, 208, 160, '#120f34', ct(3.5)) + F('M-140-150h280l-16-34h-248z', U('cuivre'), ct(3.5)) + R(-142, 52, 284, 18, U('laiton'), `rx="7" ${ct(3)}`) + T(0, 92, 'SERVICE', { s: 22, w: 900, f: '#fff3dc' });
    return {
      html: IN(gx, gy, t0 + 0.2, guichet, 'rise') + IN(gx, gy + 52, t0 + 0.7, perso('expert', 150).replace('f-qui', 'f-gu'), 'rise')
        + `<g data-fx="fade" data-a="0">${G(gx, gy - 106, `<g data-id="volet">${R(-104, 0, 208, 160, U('acier'), ct(3))}${many(6, (i) => L(`M-104 ${22 + i * 24}h208`, INK, 2.5, 'opacity=".6"'))}</g>`)}</g>`
        + gens(tel ? 100 : 240, sol, tel ? 180 : 210, k.inverse - 0.6, 'client', 'La cliente')
        + IN(W / 2, tel ? 84 : 92, k.inverse, chip(tel ? 'L’inverse : le service demande' : 'L’inverse : c’est le service qui demande', VI, 23), 'pop', { z: k.elicitation - 0.4 })
        + IN(gx - 60, gy - 30, k.taille, bulle(tel ? 'Quelle taille|de cadre ?' : 'Quelle taille de|cadre, madame ?', TQ, 'd', 24), 'pop', { z: k.jamais - 0.2 })
        + IN(W / 2, tel ? 124 : 118, k.elicitation - 0.4, terme('Elicitation', 'avec MCP : le serveur demande une précision', JA, tel ? 440 : 520), 'stamp', { z: k.jamais - 0.2 })
        + [['répondre', k.repondre, VE], ['refuser', k.refuser - 0.1, RG], ['fermer la fenêtre', k.fermer, GR]].map(([m, a, c], i) => IN(tel ? 330 : [420, 560, 740][i], tel ? 468 + i * 50 : 478, a, chip(m, c, 22, { fond: '#160d38' }), 'rise', { z: k.jamais - 0.2 })).join('')
        + IN(W / 2, tel ? 664 : 190, k.dire - 0.6, chip('Fermer n’est pas dire oui', RG, 25, { fond: RG }), 'stamp', { z: k.jamais - 0.2 })
        + IN(W / 2, tel ? 124 : 112, k.jamais, fiche('Jamais de mot de passe ici', RG, 28), 'stamp', { z: k.confonds - 0.2 })
        + IN(tel ? 170 : 390, tel ? 450 : 290, k.jamais + 0.5, plat(220, 74, { f: '#fff' }) + T(0, 11, '••••••••', { s: 30, f: INK }) + L('M-96-46L96 46', RG, 13), 'pop', { z: k.confonds - 0.2 })
        + IN(tel ? 300 : 800, tel ? 520 : 290, k.vraie - 0.3, ecran(tel ? 280 : 260, 130, 'Page du service', VE, T(0, 20, '🔒 le secret', { s: 24 }) + T(0, 48, 'va ici', { s: 22, f: '#8fffc0' })), 'droite', { z: k.confonds - 0.2 })
        + IN(W / 2, tel ? 112 : 104, k.confonds, chip(tel ? 'Ce n’est pas ton bouton' : 'À ne pas confondre avec ton bouton rouge', VI, 25), 'pop')
        + IN(tel ? 390 : 850, tel ? 500 : 370, k.confonds + 0.2, K(0, 0, 0.9, bouton('rouge', pause)) + G(0, 54, chip('Ton gate', RG, 22)), 'drop')
        + IN(tel ? 300 : 620, tel ? 452 : 470, k.guichet, chip('Ici, le guichet parle', TQ, 23), 'stamp')
        + IN(tel ? 310 : 470, tel ? 640 : 494, k.connais - 0.4, chip(tel ? 'Et tu ne le connais|pas toujours' : 'Et tu ne le connais pas toujours', JA, 23), 'pop'),
      tick(t, $) { const v = $('volet'); if (v) { const f = pr(t, k.fermer + 0.1, 0.5, E.bounce) - pr(t, k.jamais - 0.5, 0.5); v.setAttribute('transform', `scale(1 ${n(Math.max(0.02, f))})`); v.style.opacity = f > 0.03 ? 1 : 0; } },
    };
  };

  plans['La porte de derrière'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), px = tel ? 240 : 730, py = tel ? 500 : 250;
    const dep = tel ? [[80, 190], [195, 190], [310, 190], [420, 190]] : [[190, 140], [190, 228], [190, 316], [190, 404]];
    const arr = tel ? [px, py - 66] : [px - 108, py + 10];
    const chemin = (i) => (tel ? `M${dep[i][0]} ${dep[i][1] + 58}C${dep[i][0]} ${dep[i][1] + 150} ${arr[0] + (i - 1.5) * 34} ${arr[1] - 90} ${arr[0] + (i - 1.5) * 34} ${arr[1]}` : `M${dep[i][0] + 100} ${dep[i][1]}C${dep[i][0] + 240} ${dep[i][1]} ${arr[0] - 150} ${arr[1] + (i - 1.5) * 24} ${arr[0]} ${arr[1] + (i - 1.5) * 24}`);
    const porte = (i, a, titre, ic) => IN(dep[i][0], dep[i][1], a, plat(tel ? 106 : 200, tel ? 112 : 74, { f: '#160d38', c: i ? '#ff7d8f' : JA }) + (tel ? G(0, -18, ic) + T(0, 24, titre, { s: 19, max: 96 }) : G(-68, 0, ic) + T(24, titre.includes('|') ? -4 : 8, titre, { s: 21, max: 140 })), 'pop');
    return {
      html: [0, 1, 2, 3].map((i) => DRAW(chemin(i), i ? '#ff5a68' : JA, 7, [k.geste, k.script, k.agent, k.vieil][i], 0.9, 'opacity=".9"')).join('')
        + porte(0, t0 + 0.2, 'L’outil|surveillé', K(0, 14, 0.4, bouton('rouge', pause)))
        + porte(1, k.script - 0.2, 'Un petit|script', R(-22, -18, 44, 36, U('ecran'), `rx="6" ${ct(2.5)}`) + L('M-12-6l8 6-8 6M2 8h12', '#8fffc0', 4))
        + porte(2, k.agent - 0.2, 'Un autre|agent', G(0, 32, perso('robot', 70).replace('f-qui', 'f-mini')))
        + porte(3, k.vieil - 0.2, 'Un vieil|accord', R(-22, -14, 44, 28, PAP, `rx="4" ${ct(2.5)}`) + T(0, 7, '↻', { s: 24, f: INK }))
        + IN(W / 2, tel ? 100 : 82, k.outil, chip(tel ? 'Un outil… ou un geste ?' : 'Ton bouton surveille un outil', VI, 24), 'pop', { z: k.geste - 0.2 })
        + IN(W / 2, tel ? 100 : 82, k.geste, chip(tel ? 'Protéger : l’argent qui sort' : 'À protéger : un geste, l’argent qui sort', JA, 24), 'stamp', { z: k.autrement - 0.2 })
        + IN(W / 2, tel ? 100 : 82, k.autrement, chip('Sortir l’argent autrement ?', RG, 25), 'pop', { z: k.tour - 0.2 })
        + IN(W / 2, tel ? 100 : 82, k.tour, chip('Fais le tour de la cuisine', VI, 25), 'pop', { z: k.refuse - 0.3 })
        + IN(px, py, t0 + 0.5, C(0, 0, 130, U('h-or')) + R(-104, -64, 208, 128, U('acier'), `rx="20" ${ct(4)}`) + R(-82, -44, 164, 46, U('ecran'), `rx="8" ${ct(2.5)}`) + T(0, -12, '€ Paiement', { s: 25, max: 150, f: JA, w: 900 }) + T(0, 38, 'l’argent qui sort', { s: 19, f: INK, max: 184 }), 'rise')
        + IN(px, tel ? 620 : 356, k.paiement, chip(tel ? 'Dernière vérification ici :|tout y passe' : 'Dernière vérification ici :|tout passe par là', VE, 23), 'pop', { z: k.refuse - 0.2 })
        + IN(px, tel ? 620 : 356, k.refuse - 0.1, chip(tel ? 'Sans accord signé : refusé' : 'Sans accord signé :|il refuse', RG, 25, { fond: RG }), 'stamp', { z: k.essaie - 0.2 })
        + IN(tel ? 400 : 890, tel ? 500 : 140, k.refuse, K(0, 0, 0.8, barriere(0.1)), 'rise')
        + IN(px, tel ? 620 : 356, k.essaie, fiche(tel ? 'Essaie : 1 €|par chaque chemin' : 'Essaie : 1 € par chaque chemin', JA, 24), 'pop', { z: k.bloques - 0.4 })
        + [0, 1, 2, 3].map((i) => `<g data-id="e${i}">${K(0, 0, 1.2, piece(14))}</g>`).join('')
        + [0, 1, 2, 3].map((i) => IN(arr[0] + (tel ? (i - 1.5) * 44 : -6), arr[1] + (tel ? -6 : (i - 1.5) * 34), k.bloques - 0.5 + i * 0.18, ko(tel ? 20 : 19), 'stamp')).join('')
        + IN(px, tel ? 620 : 356, k.bloques - 0.3, chip('Tous bloqués', RG, 34, { fond: RG, w: 900 }), 'stamp')
        + gens(tel ? 410 : 890, tel ? 690 : 440, tel ? 110 : 150, k.tour, 'leon', ''),
      tick(t, $) {
        for (let i = 0; i < 4; i++) {
          const g = $('e' + i); if (!g) continue;
          const p = pr(t, k.euro + i * 0.3, 1.2, E.io), [x, y] = dep[i], x1 = arr[0] + (tel ? (i - 1.5) * 44 : -6), y1 = arr[1] + (tel ? -6 : (i - 1.5) * 34);
          const a = tel ? [x, y + 70] : [x + 110, y];
          pose($, 'e' + i, lerp(a[0], x1, p), lerp(a[1], y1, p), 1, 0, t > k.euro + i * 0.3 && t < k.bloques - 0.5 + i * 0.18 ? 1 : 0);
        }
      },
    };
  };

  plans['Stop'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), bx = tel ? 140 : 240;
    return {
      html: IN(bx, tel ? 320 : 300, t0 + 0.2, C(0, -40, 150, U('h-rg')) + K(0, 0, tel ? 1.6 : 2, bouton('rouge', T(0, 8, 'STOP', { s: 24, w: 900 }), 'stop')), 'drop', { z: k.numero - 0.2 })
        + gens(tel ? 380 : 770, sol, tel ? 170 : 210, t0 + 0.3, 'leon', 'Léon', { z: k.apres - 0.2 })
        + IN(W / 2, tel ? 120 : 110, k.stop, fiche(tel ? 'Léon peut dire stop,|sans question posée' : 'Léon peut dire stop, sans qu’on lui demande', VI, 27), 'pop', { z: k.apres - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.numero - 0.2}"><g data-id="pl">${K(0, 0, 1.15, assiette())}</g></g>`
        + IN(W / 2, tel ? 120 : 110, k.relance - 0.3, chip('Ne relance pas tout de suite', RG, 28), 'stamp', { z: k.numero - 0.2 })
        + IN(tel ? 350 : 640, tel ? 250 : 210, k.geste - 0.2, chip(tel ? 'Le geste est|peut-être allé|au bout' : 'Le geste est peut-être allé au bout', JA, 23), 'pop', { z: k.numero - 0.2 })
        + IN(tel ? 340 : 690, tel ? 420 : 310, k.voir, ecran(tel ? 240 : 320, 120, 'Va voir', TQ, T(0, 30, 'Remboursé ?', { s: 32, w: 900 })), 'pop', { z: k.numero - 0.2 })
        + IN(W / 2, tel ? 120 : 96, k.numero, fiche('Numérote chaque demande', VE, 30), 'pop')
        + [0, 1].map((i) => IN(tel ? 240 : 250, tel ? 250 + i * 150 : 220 + i * 130, i ? k.deux - 0.2 : k.numero + 0.4, plat(tel ? 300 : 300, 100, { c: i ? GR : VE, e: 5 }) + T(0, -8, 'Demande n° 47', { s: 28, f: INK, w: 900 }) + T(0, 28, i ? 'la même, reçue encore' : 'rembourser', { s: 20, f: '#5a3a7a' }), 'gauche')).join('')
        + IN(tel ? 390 : 520, tel ? 250 : 220, k.numero + 1.3, K(0, 0, 1.8, piece(16)), 'stamp') + IN(tel ? 390 : 520, tel ? 400 : 350, k.une - 0.3, ko(30), 'stamp')
        + gens(tel ? 380 : 780, sol, tel ? 100 : 180, k.deux - 0.5, 'robot', '')
        + IN(W / 2, tel ? 662 : 170, k.une - 0.1, chip('Le service ne paie qu’une fois', VE, 26, { fond: VE }), 'stamp'),
      tick(t, $) { enfonce($, 'stop', t, [k.stop]); pose($, 'pl', (tel ? -20 : 80) + Math.min(t - t0, Math.max(0, k.stop - t0)) * (tel ? 100 : 160), sol); },
    };
  };

  plans['À toi'] = ({ k, blocs, W, H, tel, t0 }) => {
    const sol = SOL(tel), q = blocs.find((b) => b.t === 'question'), opts = q.options || q.items, t1 = opts[0].a - 0.4;
    const ry = (i) => (tel ? 220 + i * 122 : 190 + i * 88), rw = tel ? 440 : 760;
    const textes = tel ? ['Ajouter trois relecteurs', 'Accord pour les paiements|seulement, montant et|compte bien visibles', 'Laisser passer si Claude|se dit sûr à 90 %'] : ['Ajouter trois relecteurs', 'Accord pour les paiements seulement,|montant et compte bien visibles', 'Laisser passer si Claude se dit sûr à 90 %'];
    return {
      html: IN(W / 2, tel ? 110 : 96, k.toi, chip('À toi !', JA, 40, { fond: '#160d38' }), 'stamp', { z: t1 - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${t1 - 0.2}">${gens(tel ? 240 : 170, sol, tel ? 170 : 200, t0 + 0.4, 'robot', '')}${gens(tel ? 390 : 790, sol, tel ? 150 : 200, t0 + 0.7, 'leon', '', { z: k.trie - 0.3 })}${IN(W / 2, tel ? 300 : 300, t0 + 0.9, bouton('rouge', pause), 'drop', { z: k.trie - 0.3 })}`
        + [['Trier les factures', k.trie, VI], ['Préparer des brouillons', k.brouillons, TQ], ['Payer les fournisseurs', k.paie, RG]].map(([m, a, c], i) => IN(tel ? 240 : 420, (tel ? 200 : 190) + i * (tel ? 86 : 84), a - 0.2, fiche(m, c, 27, { l: 330 }), 'droite')).join('')
        + [0, 1, 2].map((i) => IN(tel ? 424 : 622, (tel ? 200 : 190) + i * (tel ? 86 : 84), k.accord + i * 0.25, K(0, 0, 0.45, bouton('rouge', pause)), 'drop')).join('')
        + IN(tel ? 240 : 800, tel ? 654 : 220, k.retard, chip('Tout prend du retard', RG, 23), 'pop') + IN(tel ? 240 : 800, tel ? 478 : 320, k.secondes - 0.5, plat(200, 100, { f: '#160d38', c: JA }) + T(0, 4, '3 s', { s: 52, w: 900, f: JA }) + T(0, 36, 'par accord', { s: 20 }), 'stamp') + '</g>'
        + IN(W / 2, tel ? 112 : 100, t1, plat(tel ? 420 : 520, 66, { f: '#160d38', c: JA }) + T(0, 11, 'Que faire ?', { s: 32, w: 900 }), 'pop')
        + textes.map((x, i) => { const a = opts[i].a, lignes = x.split('|').length, h = tel ? 106 : 72; return IN(W / 2, ry(i), a, plat(rw, h, { c: [VI, TQ, RG][i], e: 5 }) + C(-rw / 2 + 38, 0, 22, [VI, TQ, RG][i], ct(3)) + T(-rw / 2 + 38, 9, String(i + 1), { s: 26 }) + T(26, 8 - (lignes - 1) * 14, x, { s: tel ? 22 : 25, f: INK, max: rw - 140 }), 'gauche'); }).join('')
        + IN(W / 2 + rw / 2 - 26, ry(1) - (tel ? 40 : 24), k.bonne, ok(30), 'stamp') + IN(W / 2 + rw / 2 - 26, ry(0) - (tel ? 40 : 24), k.relecteurs, ko(26), 'stamp') + IN(W / 2 + rw / 2 - 26, ry(2) - (tel ? 40 : 24), k.sur, ko(26), 'stamp')
        + IN(W / 2, tel ? 590 : 440, k.relecteurs + 0.2, chip(tel ? '3 de plus :|3 fois plus de clics' : '3 relecteurs de plus : 3 fois plus de clics', RG, 23), 'pop', { z: k.sur - 0.2 })
        + IN(W / 2, tel ? 590 : 440, k.sur + 0.4, chip(tel ? 'Sûr à 90 % : 1 paiement|sur 10 peut se tromper' : 'Sûr à 90 % : peut-être 1 paiement sur 10 au mauvais compte', RG, 23), 'pop', { z: k.trier - 0.2 })
        + IN(W / 2, tel ? 600 : 440, k.trier, chip(tel ? 'Trier, préparer : ça se répare' : 'Trier et préparer, ça se répare', VE, 25, { fond: VE }), 'stamp')
        + IN(W / 2, tel ? 668 : 494, k.payer, chip('Payer, non', RG, 27, { fond: RG }), 'stamp'),
    };
  };

  plans['À retenir'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), ex = tel ? 240 : 340, cw = tel ? 420 : 440;
    const regle = [['Un seul arrêt', k.seul, '#8fffc0'], ['avant ce qui coûte cher', k.cher, JA], ['et ne se répare pas', k.repare, '#ff7d8f'], ['avec de quoi décider', k.decider, '#8fd8ff']];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${IN(W / 2, tel ? 96 : 92, k.semaines, chip('Quelques semaines plus tard', VI, 24), 'pop')}`
        + IN(ex, tel ? 260 : 262, t0 + 0.3, ecran(cw, 210, 'Accord demandé', RG, T(0, -10, 'Prélever', { s: 26, f: '#d9def8' })), 'pop')
        + IN(ex, tel ? 298 : 300, k.martin, T(0, 0, 'Mme Martin', { s: 30, w: 900 }), 'pop') + IN(ex, tel ? 344 : 346, k.neuf, T(0, 0, '900 €', { s: 46, w: 900, f: JA }), 'stamp')
        + IN(tel ? 128 : 340, tel ? 420 : 414, k.quinze, chip(tel ? '15 fois plus|que d’habitude' : '15 fois plus que d’habitude', RG, 23, { fond: RG }), 'stamp')
        + IN(tel ? 400 : 110, 160, k.trois, chip('3 par jour', VE, 23), 'pop')
        + gens(tel ? 370 : 760, sol, tel ? 150 : 220, t0 + 0.6, 'leon', tel ? '' : 'Léon')
        + IN(tel ? 360 : 744, tel ? 458 : 180, k.non, bulle(tel ? 'Ah non,|pas ça.' : 'Ah non, pas ça.', RG, 'd', 27), 'pop')
        + IN(tel ? 180 : 590, tel ? 520 : 350, k.non + 0.3, K(0, 0, 0.9, bouton('rouge', croix, 'b')), 'drop') + '</g>'
        + IN(W / 2, tel ? 110 : 98, k.retiens - 0.1, fiche('La règle', JA, 32), 'stamp')
        + regle.map(([m, a, c], i) => IN(tel ? 240 : 360, (tel ? 206 : 180) + i * (tel ? 72 : 62), a - 0.2, plat(tel ? 420 : 480, tel ? 58 : 52, { f: '#160d38', c }) + T(0, 10, m, { s: 28, f: c, w: 900, max: tel ? 390 : 450 }), 'gauche')).join('')
        + IN(tel ? 240 : 790, tel ? 548 : 260, k.retiens + 0.4, C(0, -40, 130, U('h-rg')) + K(0, 0, tel ? 1.1 : 1.5, bouton('rouge', pause, 'b2')), 'drop')
        + IN(tel ? 240 : 480, tel ? 658 : 466, k.silence - 0.1, chip('Sans réponse : c’est non', RG, 32, { fond: RG, w: 900 }), 'stamp'),
      tick(t, $) { enfonce($, 'b', t, [k.non + 0.9]); enfonce($, 'b2', t, [k.seul, k.silence]); },
    };
  };

  plans['Pour aller plus loin'] = ({ blocs, W, H, tel, t0 }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    const coupe = (x) => { const i = [...x.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - x.length / 2) - Math.abs(b - x.length / 2))[0]; return i ? x.slice(0, i) + '|' + x.slice(i + 1) : x; };
    return {
      html: IN(W / 2, tel ? 110 : 96, 0.1, fiche('Pour aller plus loin', JA, 34), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 30, c = [VI, TQ, RG][i]; return IN(W / 2, (tel ? 240 : 190) + i * (tel ? 134 : 90), x.a, `<a href="#/m/${x.vers}">${plat(w, tel ? 116 : 76, { c, e: 5 })}${C(-w / 2 + 34, 0, 20, c, ct(3))}${T(-w / 2 + 34, 8, '›', { s: 30 })}${T(24, tel ? -30 : -8, x.quoi, { s: 19, w: 600, f: '#6a3c6a', max: w - 90 })}${T(24, deux ? 2 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 24, f: INK, max: w - 90 })}</a>`, 'droite'); }).join('')
        + gens(tel ? 380 : 880, tel ? 690 : 500, tel ? 100 : 150, 0.6, 'leon', '')
        + IN(W / 2, tel ? 420 : 320, t0 + 0.4, C(0, -30, 130, U('h-rg')) + K(0, 0, 1.5, bouton('rouge', pause)), 'drop', { z: items[0].a - 0.4 }),
    };
  };

  /* Un voile en haut pour les titres, et le rideau de fer du passe qui tombe d'un plan à l'autre. */
  const dessus = ({ W, H }) => ({ html: `<linearGradient id="hi2-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#0f0a2a" stop-opacity=".88"/><stop offset="1" stop-color="#0f0a2a" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#hi2-voile)"/>`
    + `<g data-id="rideau" opacity="0">${R(-10, -H - 20, W + 20, H + 20, U('acier'))}${many(Math.ceil(H / 44) + 1, (i) => L(`M-10 ${-i * 44 - 22}H${W + 10}`, INK, 4, 'opacity=".55"') + L(`M-10 ${-i * 44 - 17}H${W + 10}`, '#fff', 2, 'opacity=".25"'))}${R(-10, -22, W + 20, 24, U('laiton'), ct(3))}${R(W / 2 - 44, -17, 88, 13, INK, 'rx="6"')}</g>` });
  function passage({ p, H, avant, cur, $ }) {
    const r = $?.('rideau'); if (!r) return;
    if (!avant) { r.style.opacity = 0; return; }
    const y = p < 0.5 ? E.io(p * 2) : 1 - E.io(p * 2 - 1);
    r.style.opacity = 1; r.setAttribute('transform', `translate(0 ${n(y * (H + 30))})`);
    avant.style.opacity = p < 0.5 ? 1 : 0; cur.style.opacity = p < 0.5 ? 0 : 1;
  }

  FM.films.hitl = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
