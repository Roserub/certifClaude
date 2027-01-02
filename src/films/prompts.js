/* « Diagnostiquer et corriger un prompt », film « l'atelier de la feuille à trous » : le bureau d'écrivain de la page,
   sa machine à écrire, sa lampe, son liège. Le prompt est une feuille ; ce qu'il ne dit pas est un vrai trou dedans. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#pq-${id})`;
  const INK = '#1a0b2e', PAP = '#fff6e4', RG = '#d8334a', VE = '#1f8a66', VI = '#5a3fae', AM = '#d98a1c', BL = '#2f6fc4', TQ = '#1f94a8', GR = '#6d5a75', ROSE = '#ff8fe0';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="pq-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = lg('mur', ['#1c0f2a', '#3a1839', '#6a2c3a']) + lg('bois', ['#b06c3e', '#6d3620', '#3a180e']) + lg('papier', ['#fffaf0', '#f1dfbc']) + lg('email', ['#8ff4ff', '#3cc4e0', '#1a6a96'], 0.3, 1)
    + lg('lilas', ['#e2d0ff', '#b892f5', '#7a58c0']) + lg('dos', ['#8a86e0', '#4a3f9c', '#241d5c']) + lg('chrome', ['#ffffff', '#b9bfd4', '#5d6382', '#d5d9ea']) + lg('laiton', ['#ffeeb4', '#d89c36', '#764a14'], 1, 1)
    + lg('liege', ['#c08a54', '#85542f'], 1, 1) + lg('vert', ['#7be0b4', '#238866', '#0c4436']) + lg('nappe', ['#f4d9d0', '#c9969c'])
    + '<radialGradient id="pq-halo"><stop offset="0" stop-color="#ffd08a" stop-opacity=".42"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient>';

  /* ---------- Les objets de l'atelier ---------- */
  const ombre = (y, rx) => EL(0, y, rx, 9, '#0d0314', 'opacity=".45"');
  /* Une feuille centrée. */
  const feuille = (w, h, o = {}) => R(-w / 2 + 7, -h / 2 + 10, w, h, '#0d0314', 'rx="6" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || U('papier'), `rx="6" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`);
  /* Une fiche à bandeau de couleur et punaise. */
  const fiche = (w, h, c = VI) => feuille(w, h) + R(-w / 2 + 2, -h / 2 + 2, w - 4, 11, c, 'rx="4"') + C(0, -h / 2, 9, c, ct(2.5)) + C(-3, -h / 2 - 3, 3, '#fff', 'opacity=".7"');
  /* Une étiquette : « | » passe à la ligne. */
  const tag = (txt, c = INK, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.75; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#0d0314', 'rx="12" opacity=".4"') + R(-l / 2, -h / 2, l, h, o.f || PAP, `rx="12" stroke="${c}" stroke-width="3.5"`) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || INK, w: 750, max: l - 18 }); };
  /* Le nom officiel, en plaque de laiton. */
  const terme = (mot, sous, l) => { const li = String(sous).split('|'), h = 66 + li.length * 26; return R(-l / 2 + 6, -h / 2 + 8, l, h, '#0d0314', 'rx="14" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('laiton'), `rx="14" ${ct(4)}`) + R(-l / 2 + 9, -h / 2 + 9, l - 18, h - 18, '#241040', 'rx="8"') + [-1, 1].map((a) => [-1, 1].map((b) => C(a * (l / 2 - 16), b * (h / 2 - 16), 3.5, '#ffeeb4', ct(1.5))).join('')).join('') + T(0, -h / 2 + 52, mot, { s: 40, f: '#ffe9a8', w: 900, max: l - 44 }) + T(0, -h / 2 + 82, sous, { s: 20, f: '#e8dcff', w: 650, max: l - 40 }); };
  /* La machine à écrire, la base en (0,0), 300 de large ; le chariot est à y = -150. */
  const machine = (o = {}) => {
    const touches = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN?'].map((r, j) => [...r].map((l, i) => { const x = (i - (r.length - 1) / 2) * (23 + j * 1.6), y = -62 + j * 21; return C(x, y + 2, 9.5, INK) + C(x, y, 9, U('chrome'), ct(1)) + C(x, y, 7, '#ffeaa6') + C(x, y, 2.2, '#764a14'); }).join('')).join('');
    return ombre(2, 165)
      + (o.feuille === false ? '' : R(-70, -226, 140, 72, U('papier'), `rx="4" ${ct(3)}`) + lignes(-54, -212, 108, 3, 16))
      + R(-132, -160, 264, 28, U('lilas'), `rx="9" ${ct(3.5)}`) + [-154, 134].map((x) => R(x, -166, 20, 40, ROSE, `rx="7" ${ct(3)}`)).join('') + L('M-100-146H100', RG, 3)
      + F('M-110-132H110L124-92H-124Z', U('dos'), ct(3.5)) + many(15, (i) => L(`M${(i - 7) * 5} -96L${(i - 7) * 12} ${n(-128 + Math.abs(i - 7) * 1.2)}`, '#cfd3ee', 2))
      + F('M-126-92H126L150-8Q152 0 140 0H-140Q-152 0-150-8Z', U('email'), ct(4)) + F('M-118-76H118L136-10H-136Z', '#160f2c', ct(2.5)) + touches
      + R(-36, -89, 72, 11, U('laiton'), `rx="3" ${ct(1.5)}`);
  };
  /* La lampe d'atelier, pendue : l'ampoule en (0,0). */
  const lampe = () => L('M0-200V-38', INK, 8) + L('M0-200V-38', U('laiton'), 3) + R(-13, -46, 26, 18, U('laiton'), `rx="5" ${ct(3)}`) + F('M-56 0Q-52-34 0-34T56 0Z', U('vert'), ct(3.5)) + L('M-42-8Q-34-24-10-28', '#d9fff0', 3.5, 'opacity=".7"') + EL(0, 0, 53, 7, '#fff0b8', ct(2.5));
  /* Un trou dans la feuille : déchiré, sombre, cerné de rouge. */
  const trou = (w, h, dedans = '') => { const a = w / 2, b = h / 2; const d = `M${-a + 14} ${-b}L${-a * 0.35} ${-b + 7}L${a * 0.2} ${-b - 2}L${a - 18} ${-b + 6}L${a} ${-b * 0.35}L${a - 8} ${b * 0.25}L${a - 2} ${b - 12}L${a * 0.45} ${b - 3}L${-a * 0.1} ${b + 3}L${-a + 12} ${b - 6}L${-a + 2} ${b * 0.3}L${-a + 9} ${-b * 0.3}Z`;
    return F(d, '#fff', 'stroke="#fff" stroke-width="9" opacity=".8"') + F(d, '#2a1038', `stroke="${RG}" stroke-width="3" stroke-dasharray="9 6"`) + dedans; };
  /* Une assiette vue de trois quarts, le centre en (0,0), 110 de large. */
  const assiette = (plat) => EL(0, 9, 58, 24, '#0d0314', 'opacity=".4"') + EL(0, 0, 56, 26, '#fff', ct(3)) + EL(0, 0, 40, 17, '#e4e0f6')
    + (plat === 'pates' ? many(9, (i) => L(`M${-30 + (i % 3) * 20} ${-6 + (i % 4) * 4}q${10} ${-16 + (i % 2) * 22} 22 0`, '#eaa92c', 5)) + C(-4, -10, 7, '#d8334a', ct(1.5)) + C(12, -6, 6, '#d8334a', ct(1.5))
      : plat === 'curry' ? EL(8, -2, 27, 13, '#d97a1c', ct(2)) + EL(-16, -4, 19, 11, '#fffdf4', ct(2)) + C(6, -5, 5, '#7a3a14') + C(20, 0, 4, '#7a3a14') + EL(12, -10, 7, 3, '#3a9a4a')
        : plat === 'pesto' ? many(8, (i) => L(`M${-28 + (i % 3) * 20} ${-4 + (i % 4) * 3}q10 ${-14 + (i % 2) * 20} 22 0`, '#7ab53a', 5)) + C(-6, -9, 4, '#f1dfbc', ct(1.2)) + C(10, -7, 4, '#f1dfbc', ct(1.2))
          : plat === 'gateau' ? F('M-26 4L22-10V-30L-26-16Z', '#a8603a', ct(2.5)) + F('M-26-16L22-30 8-36Z', '#f4c4d4', ct(2.5)) + L('M-26-6L22-20', '#fff0d4', 4) + C(6, -36, 5, RG, ct(1.5))
            : plat === 'rate' ? EL(0, -3, 28, 13, '#5a3a3a', ct(2)) + L('M-18-14q-6-10 2-18M6-16q-6-10 2-18', '#c9c2e0', 3) : EL(0, -3, 26, 12, '#e8c070', ct(2)) + C(-8, -6, 5, '#3a9a4a') + C(10, -2, 5, RG));
  /* Un calendrier, centré. */
  const calendrier = (nb, sous, c = RG, w = 104) => feuille(w, 108) + R(-w / 2, -54, w, 26, c, `rx="6" ${ct(3)}`) + [-24, 24].map((x) => R(x - 4, -64, 8, 20, U('laiton'), `rx="4" ${ct(2.5)}`)).join('') + T(0, 20, nb, { s: 40, f: INK, w: 900, max: w - 12 }) + T(0, 44, sous, { s: 19, f: GR, max: w - 12 });
  /* Un personnage avec son nom sous les pieds. */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, ombre(0, h * 0.24) + perso(who, h) + (nom ? G(0, 16, tag(nom, VI, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  /* Une bulle de papier. */
  const dit = (txt, cote = 'g', s = 21, c = INK) => FM.bulle(txt, c, cote, s);
  /* Une loupe. */
  const loupe = (r = 34) => C(0, 0, r, '#bdf0ff', `fill-opacity=".22" stroke="${INK}" stroke-width="13"`) + C(0, 0, r, 'none', `stroke="${U('laiton')}" stroke-width="8"`) + L(`M${r * 0.74} ${r * 0.74}L${r * 1.65} ${r * 1.65}`, INK, 19) + L(`M${r * 0.74} ${r * 0.74}L${r * 1.65} ${r * 1.65}`, '#ad693c', 12);
  const lignes = (x, y, w, q, pas = 14, c = '#8a6f7a') => many(q, (i) => R(x, y + i * pas, w * [1, 0.84, 0.93, 0.7][i % 4], 5, c, 'rx="2.500" opacity=".55"'));
  const mono = 'font-family="monospace"';

  /* ================= Le bureau ================= */
  const SOL = (tel) => (tel ? 612 : 448);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(5);
    const rayures = many(Math.ceil(W / 46) + 1, (i) => R(i * 46, 0, 18, sol, '#ffd9f0', 'opacity=".028"'));
    const etagere = (x, y, q) => G(x, y, many(q, (i) => { const t = 40 + h() * 36; return R(i * 19, -t, 16, t, ['#6a4a8a', '#8a4a3a', '#3a6070', '#a0703a', '#7a3450'][Math.floor(h() * 5)], `rx="2" ${ct(1.5)}`) + R(i * 19 + 3, -t + 9, 10, 4, '#e8c884'); }) + R(-12, 0, q * 19 + 20, 10, U('bois'), ct(2)), 'opacity=".32"');
    const veines = many(9, (i) => L(`M${(i * 131) % W} ${sol + 22 + ((i * 29) % Math.max(20, H - sol - 30))}q50-6 ${n(80 + h() * 60)} 0`, '#2a0f08', 3.5, 'opacity=".5"'));
    const poussieres = many(26, (i) => { const x = h() * W, y = 70 + h() * (sol - 90), r = 1 + h() * 1.8; return AMB('bob', 6 + h() * 10, 4 + h() * 5, C(x, y, r, '#ffe6b0', `opacity="${(0.15 + h() * 0.3).toFixed(2)}"`), h()); });
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + rayures + etagere(28, tel ? 178 : 196, tel ? 5 : 8) + etagere(W - (tel ? 128 : 190), tel ? 420 : 250, tel ? 5 : 8)
        + `<g data-id="halo">${EL(W / 2, tel ? 250 : 190, W * 0.55, tel ? 300 : 250, U('halo'))}</g>` + poussieres
        + R(-10, sol, W + 20, H - sol + 10, U('bois'), ct(3)) + R(-10, sol - 2, W + 20, 7, '#d8935a') + veines,
      tick(t, $) { $('halo').style.opacity = (0.86 + Math.sin(t * 1.7) * 0.07 + Math.sin(t * 5.3) * 0.03).toFixed(3); },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. Le même message, trois feuilles différentes sorties de la machine. */
  plans['Trois réponses'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const jours = [['Lundi', 'Votre numéro de commande ?', AM, k.lundi], ['Mardi', 'Il arrivera jeudi.', '#c0407a', k.mardi], ['Mercredi', 'Contactez le transporteur.', VI, k.mercredi]];
    const pos = (i) => (tel ? [240, 134 + i * 110] : [372 + i * 220, 176 + (i === 1 ? -20 : 0)]);
    const sortie = tel ? [266, 500] : [530, 320];
    const reponse = (i) => { const [jour, txt, c] = jours[i], w = tel ? 400 : 214, h = tel ? 92 : 130; return fiche(w, h, c) + T(0, tel ? -8 : -22, jour, { s: 21, f: c, w: 900 }) + T(0, tel ? 27 : 12, tel ? txt : [' Votre numéro|de commande ?', 'Il arrivera|jeudi.', 'Contactez le|transporteur.'][i], { s: tel ? 24 : 23, f: INK, max: w - 24 }); };
    return {
      html: G(...(tel ? [266, sol] : [530, sol]), K(0, 0, tel ? 0.72 : 0.9, machine()))
        + jours.map((j, i) => `<g data-id="f${i}">${reponse(i)}<g data-fx="stamp" data-a="${k.laquelle + i * 0.15}">${G(tel ? 180 : 88, tel ? -32 : -50, C(0, 0, 24, RG, ct(3)) + T(0, 10, '?', { s: 30, w: 900 }))}</g></g>`).join('')
        + `<g data-fx="fade" data-a="0" data-z="${k.virginie - 0.3}">${qui(tel ? 80 : 104, tel ? 704 : sol + 66, tel ? 138 : 190, k.client - 0.1, 'client', '')}</g>`
        + IN(tel ? 70 : 100, tel ? 548 : 310, k.fromage, dit(tel ? 'Mon fromage est|en retard, je fais quoi ?' : 'Mon fromage|est en retard,|je fais quoi ?', 'g', tel ? 20 : 22), 'pop', { z: k.virginie - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.virginie - 0.3}">${qui(tel ? 424 : 800, tel ? 706 : sol + 70, tel ? 132 : 184, 0.5, 'robot', '')}</g>`
        + IN(tel ? 320 : 380, sol + (tel ? 40 : 46), k.lendemain, tag('Le lendemain, même message', TQ, 20), 'pop', { z: k.mardi + 0.9 })
        + IN(tel ? 320 : 380, sol + (tel ? 40 : 46), k.nulle, tag('« Jeudi » : sorti de nulle part', RG, 20), 'stamp', { z: k.apres - 0.1 })
        + qui(tel ? 196 : 180, tel ? 710 : sol + 74, tel ? 150 : 250, k.virginie - 0.1, 'virginie', '', { fx: 'gauche' })
        + qui(tel ? 402 : 850, tel ? 710 : sol + 74, tel ? 142 : 236, k.virginie + 0.4, 'albert', '', { fx: 'droite' })
        + IN(tel ? 250 : 360, tel ? 448 : sol + 52, k.laquelle - 0.5, tag('Laquelle est la bonne ?', RG, tel ? 22 : 26), 'stamp'),
      tick(t, $) {
        jours.forEach((j, i) => { const g = $('f' + i); if (!g) return; const p = pr(t, j[3] - 0.15, 0.9, E.out), [x, y] = pos(i);
          g.setAttribute('transform', `translate(${n(lerp(sortie[0], x, p))} ${n(lerp(sortie[1], y, p) - Math.sin(p * Math.PI) * 40)}) rotate(${n((1 - p) * 18 + (tel ? 0 : [-4, 1, 4][i] * p) + Math.sin(t * 1.3 + i * 2) * 0.8)}) scale(${n(0.3 + 0.7 * p)})`); g.style.opacity = cl(p * 4); });
      },
    };
  };

  /* 2. La feuille à deux phrases, la commande au restaurant, le collègue qui perce des trous. */
  plans['La commande de quelqu’un d’autre'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const consignes = (w) => feuille(w, 190) + T(-w / 2 + 22, -58, 'system', { s: 22, f: VI, a: 'start', p: mono }) + T(0, -6, 'Tu es un assistant utile.', { s: 26, f: INK, max: w - 30 }) + T(0, 38, 'Réponds aux questions|des clients.', { s: 26, f: INK, max: w - 30 });
    const table = (w) => F(`M${-w / 2} 0H${w / 2}L${w / 2 + 16} 70H${-w / 2 - 16}Z`, U('nappe'), ct(3.5)) + R(-w / 2 - 4, -10, w + 8, 14, '#fff3ec', `rx="6" ${ct(3)}`) + many(6, (i) => L(`M${-w / 2 + 30 + i * (w - 60) / 5} 6l${(i - 2.5) * 5} 58`, '#b87c86', 3, 'opacity=".6"'));
    const tx = tel ? 240 : 500, ty = tel ? 470 : 372;
    const A = `<g data-fx="fade" data-a="0" data-z="${k.ami - 0.4}">${IN(tel ? 240 : 570, tel ? 210 : 220, k.utile - 0.4, consignes(tel ? 400 : 440), 'droite')}${qui(tel ? 240 : 200, tel ? 606 : sol + 40, tel ? 230 : 280, k.relit, 'albert', '')}${IN(tel ? 240 : 570, tel ? 356 : 372, k.utile + 0.8, tag('Deux phrases. C’est tout.', VI, 22), 'pop')}</g>`;
    const B = `<g data-fx="fade" data-a="${k.ami - 0.3}" data-z="${k.respectent - 0.4}">`
      + qui(tel ? 100 : 190, ty + 70, tel ? 206 : 270, k.ami - 0.2, 'albert', '') + qui(tel ? 392 : 812, ty + 70, tel ? 206 : 270, k.ami, 'employe', '')
      + IN(tx, ty, k.ami - 0.2, table(tel ? 300 : 420), 'rise')
      + IN(tel ? 240 : 500, tel ? 112 : 84, k.ami + 0.2, tag(tel ? 'Envoyer un ami|au restaurant' : 'Envoyer un ami au restaurant', TQ, 23), 'pop', { z: k.pasmal - 0.2 })
      + IN(tel ? 110 : 220, tel ? 256 : 196, k.truc - 0.1, dit('Prends-moi|un truc bien.', 'g', 23, TQ), 'pop', { z: k.pates - 0.2 })
      + IN(tel ? 380 : 780, tel ? 238 : 186, k.choisir, dit('Euh…', 'd', 24, AM), 'pop', { z: k.pates - 0.2 })
      + IN(tel ? 150 : 396, ty - 32, k.pates - 0.2, assiette('pates'), 'drop') + IN(tel ? 150 : 396, tel ? ty + 104 : ty - 106, k.pates, tag('Lundi : des pâtes', AM, 20), 'pop')
      + IN(tel ? 332 : 606, ty - 32, k.curry - 0.2, assiette('curry'), 'drop') + IN(tel ? 320 : 606, tel ? ty + 156 : ty - 106, k.curry, tag('Mardi : un curry', '#c0407a', 20), 'pop')
      + IN(tel ? 240 : 500, tel ? 150 : 150, k.pasmal - 0.1, tag(tel ? 'Pas faux : tu ne lui|as rien dit d’autre' : 'Pas faux : tu ne lui as rien dit d’autre', RG, 24), 'stamp') + '</g>';
    const rep = ['Votre numéro de commande ?', 'Il arrivera jeudi.', 'Contactez le transporteur.'];
    const Cq = `<g data-fx="fade" data-a="${k.respectent - 0.3}" data-z="${k.collegue - 0.4}">`
      + rep.map((txt, i) => { const x = tel ? 240 : 180 + i * 300, y = tel ? 126 + i * 82 : 150, w = tel ? 420 : 272; return IN(x, y, k.respectent + i * 0.25, fiche(w, tel ? 68 : 104, [AM, '#c0407a', VI][i]) + T(tel ? -18 : 0, tel ? 11 : 2, txt, { s: tel ? 21 : 20, f: INK, max: w - (tel ? 80 : 24) }), 'rise') + IN(x + (tel ? 176 : 0), y + (tel ? 4 : 52), k.respectent + 1 + i * 0.25, ok(tel ? 21 : 24), 'stamp'); }).join('')
      + IN(tel ? 240 : 480, tel ? 372 : 250, k.respectent + 1.8, tag('Les consignes sont respectées', VE, 22), 'pop', { z: k.under - 0.2 })
      + IN(tel ? 240 : 480, tel ? 470 : 340, k.under, terme('Underspecified', 'sous-spécifié : le prompt laisse deviner', tel ? 440 : 520), 'stamp')
      + `<g data-fx="fade" data-a="${k.laisse}">${IN(tel ? 420 : 820, tel ? 560 : 340, k.laisse, AMB('sway', 10, 2, T(0, 24, '?', { s: 90, f: '#ff8a9a', w: 900 })), 'pop')}</g></g>`;
    const D = `<g data-fx="fade" data-a="${k.collegue - 0.3}">`
      + IN(tel ? 310 : 560, tel ? 286 : 240, k.collegue - 0.2, feuille(tel ? 300 : 360, tel ? 340 : 300) + T(0, tel ? -132 : -112, 'Ton prompt', { s: 24, f: VI }) + lignes(tel ? -122 : -150, tel ? -108 : -90, tel ? 244 : 300, tel ? 17 : 15), 'rise')
      + [0, 1, 2].map((i) => IN((tel ? [262, 372, 300] : [490, 640, 560])[i], (tel ? [238, 306, 392] : [192, 246, 316])[i], k.trou - 0.7 + i * 0.35, trou(96, 66, T(0, 14, '?', { s: 40, f: '#ff8a9a', w: 900 })), 'stamp')).join('')
      + qui(tel ? 86 : 170, tel ? 676 : sol + 60, tel ? 176 : 262, k.collegue, 'expert', '')
      + IN(tel ? 110 : 200, tel ? 486 : 150, k.question - 0.2, dit('Quelle commande ?|Quel ton ?', 'g', 21, TQ), 'pop')
      + IN(tel ? 300 : 560, tel ? 576 : 428, k.question, tag(tel ? 'Chaque question|est un trou' : 'Chaque question d’un collègue est un trou', RG, 24), 'stamp')
      + IN(tel ? 250 : 860, tel ? 94 : 180, k.collegue + 0.6, tag(tel ? 'Un collègue qui ne|connaît pas le projet' : 'Il ne connaît|pas le projet', TQ, 20), 'pop') + '</g>';
    return { html: A + B + Cq + D };
  };

  /* 3. La grande feuille percée de quatre trous, un par question du serveur. */
  plans['Quatre trous'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), w = tel ? 456 : 850, h = tel ? 520 : 372, cy = tel ? 338 : 256;
    const cases = [
      ['Périmètre', 'Ce qu’il traite,|où il envoie le reste', 'Un dessert aussi ?', G(0, 10, K(0, 0, 0.72, assiette('gateau'))), k.dessert, k.perimetre, TQ],
      ['Format', 'Court ou long,|personne ou programme', 'À emporter ?', F('M-26-18H26L32 34H-32Z', '#e0b070', ct(3)) + L('M-12-18q0-20 12-20t12 20', INK, 4), k.place, k.format, VI],
      ['Comportement', 'Quand agir,|quand demander', 'Je t’appelle ?', AMB('sway', 7, 0.6, R(-20, -34, 40, 68, '#3a2c68', `rx="9" ${ct(3)}`) + R(-14, -26, 28, 44, '#8ff4ff', 'rx="3"') + T(0, 6, '?', { s: 28, f: INK, w: 900 })), k.appelle, k.comportement, AM],
      ['Cas limite', 'Celui qu’on|oublie toujours', 'Et s’il n’y en a plus ?', F('M-34-10H34L26 32Q0 42-26 32Z', U('chrome'), ct(3)) + EL(0, -10, 34, 9, '#2a1038', ct(3)) + L('M-44-6h10M34-6h10', INK, 7) + T(0, -24, 'vide', { s: 22, f: '#ff8a9a' }), k.pates, k.limite, RG],
    ];
    const pos = (i) => (tel ? [240, 140 + i * 128] : [W / 2 + (i % 2 ? 212 : -212), i < 2 ? 162 : 346]);
    const grand = `<g data-fx="fade" data-a="0" data-z="${k.nomme - 0.5}">` + IN(W / 2, cy, 0.1, feuille(w, h), 'rise')
      + IN(W / 2, tel ? 340 : 256, k.quatre - 1.2, tag('Quatre questions au comptoir', TQ, 24), 'pop', { z: k.dessert - 0.3 })
      + cases.map(([nom, sous, q, obj, a, b, c], i) => { const [x, y] = pos(i), tw = tel ? 430 : 400, th = tel ? 114 : 164;
        return IN(x, y, a - 0.15, trou(tw, th), 'pop')
          + IN(x - (tel ? 158 : 142), y + (tel ? 4 : 4), a, K(0, 0, tel ? 0.9 : 1.15, obj), 'drop')
          + IN(x + (tel ? 42 : 40), y - (tel ? 30 : 46), a, T(0, 6, `« ${q} »`, { s: tel ? 21 : 23, f: '#ffe9a8', w: 700, max: tel ? 300 : 280 }), 'fade')
          + IN(x + (tel ? 42 : 40), y + (tel ? 4 : 0), b - 0.1, tag(nom, c, tel ? 24 : 28), 'stamp')
          + IN(x + (tel ? 42 : 40), y + (tel ? 36 : 44), b + 0.35, T(0, tel ? 7 : 4, tel ? ['Ce qu’il traite, et le reste', 'Court, long, pour qui', 'Quand agir, quand demander', 'Celui qu’on oublie toujours'][i] : sous, { s: tel ? 19 : 20, f: '#f3eaff', w: 600, max: tel ? 320 : 270 }), 'fade'); }).join('') + '</g>';
    const billet = (y, txt, c, a) => IN(tel ? 240 : 560, y, a, fiche(tel ? 420 : 560, tel ? 112 : 110, c) + T(-26, txt.includes('|') ? 2 : 14, txt, { s: tel ? 22 : 24, f: INK, max: tel ? 330 : 460 }), 'droite');
    return {
      html: grand + `<g data-fx="fade" data-a="${k.nomme - 0.4}">`
        + IN(W / 2, tel ? 112 : 112, k.nomme - 0.2, tag('Nomme le trou', VI, 32), 'stamp')
        + billet(tel ? 244 : 228, tel ? 'Il manque quoi faire|sans numéro de commande' : 'Il manque quoi faire|sans numéro de commande', VE, k.manque - 0.2)
        + IN(tel ? 416 : 806, tel ? 244 : 228, k.repare, ok(30), 'stamp') + IN(tel ? 240 : 560, tel ? 326 : 306, k.repare, tag('Ça se répare', VE, 22, { tf: VE }), 'pop')
        + billet(tel ? 444 : 404, '« Le prompt n’est pas bon »', RG, k.bon - 0.9)
        + IN(tel ? 416 : 806, tel ? 444 : 404, k.non, ko(30), 'stamp') + IN(tel ? 240 : 560, tel ? 526 : 484, k.non, tag('Ça, ça ne se répare pas', RG, 22, { tf: RG }), 'pop')
        + `<g data-id="loupe" data-fx="fade" data-a="${k.nomme}">${loupe(38)}</g></g>`,
      tick(t, $) { const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n((tel ? 60 : 150) + Math.sin(t * 1.4) * 22)} ${n((tel ? 654 : 300) + Math.cos(t * 2.1) * 16)})`); },
    };
  };

  /* 4. « N'invente rien » : les dates continuent de sortir. Puis un panneau qui montre le chemin. Puis le ton. */
  plans['Dire quoi faire'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const carton = (txt, w) => feuille(w, 96) + T(-w / 2 + 18, -18, 'Consigne', { s: 19, f: VI, a: 'start', p: mono }) + T(0, 24, txt, { s: 28, f: INK, w: 900, max: w - 30 });
    const dates = many(7, (i) => `<g data-id="d${i}" opacity="0">${calendrier(['jeudi', 'lundi', 'le 12', 'demain', 'le 3', 'mardi', 'le 28'][i], '?', RG, 100)}</g>`);
    const poteau = (x, y) => G(x, y, ombre(0, 60) + R(-9, -250, 18, 250, U('bois'), ct(3))) + IN(x - 20, y - 214, k.ecrit + 1, F('M-140-30H110L140 0 110 30H-140Z', U('vert'), ct(3.5)) + T(-10, 9, 'Pas de date ? Dis-le', { s: 22, f: '#fff', max: 230 }), 'gauche')
      + IN(x + 20, y - 130, k.conseiller - 0.4, F('M140-30H-110L-140 0-110 30H140Z', U('email'), ct(3.5)) + T(10, 9, 'Propose un conseiller', { s: 22, f: INK, max: 230 }), 'droite');
    const A = `<g data-fx="fade" data-a="0" data-z="${k.ecrit - 0.4}">`
      + IN(tel ? 240 : 300, tel ? 120 : 130, k.rien - 0.5, carton('N’invente rien.', tel ? 360 : 380), 'drop')
      + G(tel ? 250 : 520, sol, K(0, 0, tel ? 0.7 : 0.86, machine()))
      + qui(tel ? 88 : 200, tel ? 700 : sol + 60, tel ? 160 : 236, 0.3, 'albert', '') + qui(tel ? 420 : 780, sol + (tel ? 60 : 56), tel ? 150 : 226, k.continue - 0.5, 'robot', '')
      + dates
      + IN(tel ? 240 : 720, tel ? 210 : 110, k.parce + 0.4, tag(tel ? 'Dit quoi ne pas faire…' : 'Dit quoi ne pas faire…', RG, 22), 'pop')
      + IN(tel ? 240 : 720, tel ? 270 : 170, k.place - 0.6, tag('… pas quoi faire à la place', RG, 22), 'stamp') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.ecrit - 0.3}" data-z="${k.ton - 0.4}">`
      + IN(tel ? 240 : 480, tel ? 130 : 110, k.ecrit, tag(tel ? 'Si tu n’as pas la date,|dis-le, et propose|un conseiller.' : 'Si tu n’as pas la date, dis-le, et propose un conseiller.', VE, 24), 'rise')
      + poteau(tel ? 240 : 420, sol + (tel ? 20 : 20))
      + qui(tel ? 410 : 760, tel ? 706 : sol + 50, tel ? 130 : 226, k.ecrit + 0.4, 'robot', '')
      + IN(tel ? 220 : 760, tel ? 676 : 210, k.arrete - 0.2, tag('Les dates inventées s’arrêtent', VE, 22, { tf: VE }), 'stamp') + '</g>';
    const versions = [['Coucou toi !', '#c0407a'], ['Cher client,', BL], ['Gros bisous !', AM]];
    const Cq = `<g data-fx="fade" data-a="${k.ton - 0.3}" data-z="${k.lit - 0.5}">`
      + IN(W / 2, tel ? 130 : 130, k.chaleureux - 0.6, carton('Sois chaleureux.', tel ? 360 : 400), 'drop')
      + versions.map(([txt, c], i) => { const x = tel ? 88 + i * 152 : 210 + i * 270, s = tel ? 0.66 : 1; return qui(x, sol + (tel ? 20 : 30), tel ? 150 : 210, k.chaleureux + i * 0.2, 'robot', '') + IN(x, tel ? 390 - (i % 2) * 70 : 236, k.chaleureux + 0.6 + i * 0.45, tag(txt, c, tel ? 19 : 24), 'pop'); }).join('')
      + IN(W / 2, tel ? 680 : 496, k.facon - 0.2, tag('Chacun le comprend à sa façon', RG, 23), 'stamp') + '</g>';
    const tel_ = (w, h) => R(-w / 2, -h / 2, w, h, '#241640', `rx="30" ${ct(5)}`) + R(-w / 2 + 12, -h / 2 + 30, w - 24, h - 60, '#f7f0ff', 'rx="12"') + R(-26, -h / 2 + 12, 52, 7, '#0d0314', 'rx="3"');
    const D = `<g data-fx="fade" data-a="${k.lit - 0.4}">`
      + IN(tel ? 240 : 250, tel ? 130 : 150, k.lit - 0.2, tag(tel ? 'Dis plutôt qui lit' : 'Dis plutôt|qui lit', VI, 34), 'stamp')
      + IN(tel ? 330 : 590, tel ? 374 : 280, k.tel - 0.4, tel_(tel ? 240 : 250, tel ? 350 : 380) + R(-92, -110, 150, 40, '#ddd0f6', 'rx="14"') + T(-17, -84, 'Mon colis ?', { s: 19, f: INK }) + R(-64, -48, 156, 66, '#bff0d8', 'rx="14"') + T(14, -22, 'Pardon pour|le retard…', { s: 20, f: INK }), 'rise')
      + qui(tel ? 100 : 820, sol + (tel ? 50 : 40), tel ? 170 : 250, k.lit, 'client', '')
      + IN(tel ? 120 : 250, tel ? 220 : 280, k.lit + 0.6, tag('Des clients', TQ, 24), 'gauche')
      + IN(tel ? 120 : 250, tel ? 288 : 342, k.tel, tag('Sur leur téléphone', TQ, tel ? 20 : 24), 'gauche')
      + IN(tel ? 122 : 250, tel ? 356 : 404, k.agaces, tag('Agacés par un retard', RG, tel ? 20 : 24), 'gauche')
      + IN(tel ? 130 : 884, tel ? 408 : 150, k.agaces, AMB('pulse', 0.2, 0.7, L('M-16-6l12 8M16-6L4 2M-6-22l4 10M8-22l-4 10', '#ff6a7a', 5)), 'pop') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) { for (let i = 0; i < 7; i++) { const g = $('d' + i); if (!g) continue; const a = k.continue - 0.3 + i * 0.5, p = cl((t - a) / 1.5); const dir = i % 2 ? 1 : -1; g.setAttribute('transform', `translate(${n(lerp(tel ? 250 : 520, (tel ? 250 : 520) + dir * (tel ? 60 + (i % 3) * 45 : 110 + (i % 3) * 80), E.out(p)))} ${n(lerp(sol - 120, (tel ? 300 : 200) + (i % 3) * (tel ? 55 : 50), E.out(p)))}) rotate(${n(dir * (1 - p) * 60 + dir * 7)}) scale(${n((0.3 + 0.7 * E.out(p)) * (tel ? 0.8 : 0.9))})`); g.style.opacity = cl(p * 4); } },
    };
  };

  /* 5. La règle en majuscules bâillonne le robot. La bonne frontière : trois guichets, et l'outil qu'on range. */
  plans['Jamais de remboursement'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const affiche = (w) => feuille(w, 118, { c: RG, e: 5 }) + T(0, -6, tel ? 'NE PARLE JAMAIS|DE REMBOURSEMENT.' : 'NE PARLE JAMAIS', { s: tel ? 30 : 38, f: RG, w: 900, max: w - 30 }) + (tel ? '' : T(0, 40, 'DE REMBOURSEMENT.', { s: 38, f: RG, w: 900, max: w - 30 }));
    const baillon = R(-34, -12, 68, 24, '#e8d8a8', `rx="4" ${ct(2.5)}`) + L('M-28-4h56M-28 4h56', '#c9a86a', 2);
    const billets = many(3, (i) => G(i * 10 - 10, -i * 9, R(-44, -24, 88, 48, '#8fe0b0', `rx="6" ${ct(3)}`) + C(0, 0, 14, '#d9fbe8', ct(1.5)) + (i === 2 ? T(0, 7, '€', { s: 20, f: '#0c4436' }) : '')));
    const rx = tel ? 336 : 690, ry = tel ? 610 : sol + 40, rh = tel ? 200 : 228;
    const A = `<g data-fx="fade" data-a="0" data-z="${k.mot - 0.4}">`
      + qui(rx, ry, rh, 0.2, 'robot', '')
      + IN(tel ? 130 : 380, tel ? 262 : 244, k.promet - 0.2, dit('Je vous|rembourse !', 'g', 26, RG), 'pop', { z: k.majuscules - 0.5 })
      + IN(tel ? 110 : 420, tel ? 340 : 330, k.promet, billets, 'drop', { z: k.majuscules - 0.5 })
      + IN(tel ? 240 : 480, tel ? 100 : 108, k.soir, tag('Un soir', VI, 22), 'pop', { z: k.majuscules - 0.5 })
      + IN(W / 2, tel ? 134 : 122, k.majuscules - 0.3, affiche(tel ? 420 : 520), 'stamp')
      + IN(rx, ry - rh * 0.55, k.jamais + 0.6, baillon, 'stamp', { z: k.regle - 0.3 })
      + qui(tel ? 100 : 210, ry, tel ? 192 : 220, k.majuscules - 0.4, 'albert', '', { z: k.client - 0.3 })
      + IN(tel ? 110 : 250, tel ? 390 : 262, k.regle - 0.3, dit('Voilà, c’est réglé.', 'g', 23, VE), 'pop', { z: k.client - 0.4 })
      + IN(tel ? 240 : 480, tel ? 660 : 500, k.plus, tag('Plus aucune promesse', VE, 22), 'pop', { z: k.client - 0.4 })
      + qui(tel ? 92 : 200, ry, tel ? 184 : 212, k.client - 0.3, 'client', '')
      + IN(tel ? 100 : 230, tel ? 346 : 300, k.client, dit('Et mon remboursement,|il en est où ?', 'g', tel ? 20 : 23, TQ), 'pop')
      + IN(rx, ry - rh * 0.55, k.refuse - 0.6, baillon, 'stamp')
      + IN(tel ? 340 : 610, tel ? 290 : 298, k.refuse, dit('Je ne peux pas|en parler.', 'd', tel ? 21 : 23, RG), 'pop') + '</g>';
    const porte = (titre, sous, c, ic) => { const w = tel ? 430 : 250, h = tel ? 104 : 256; return fiche(w, h, c) + G(tel ? -166 : 0, tel ? 8 : -50, ic) + T(tel ? 20 : 0, tel ? 0 : 40, tel ? titre.replace('|', ' ') : titre, { s: tel ? 24 : 26, f: INK, w: 900, max: tel ? 260 : w - 24 }) + T(tel ? 20 : 0, tel ? 34 : 104, sous, { s: 20, f: c, max: tel ? 280 : w - 24 }); };
    const livre = F('M0-22Q-22-36-46-26V30Q-22 20 0 34Q22 20 46 30V-26Q22-36 0-22Z', '#f3e2c2', ct(3)) + L('M0-22V34M-36-14l24 4M-36 0l24 4M12-10l24-4M12 4l24-4', INK, 2.5);
    const dossier = F('M-42-22H-12L-4-12H42V30H-42Z', '#e8b860', ct(3)) + C(12, 6, 15, '#bdf0ff', ct(3.5)) + L('M22 17l14 14', INK, 7);
    const cloche = EL(0, 24, 46, 9, U('bois'), ct(3)) + F('M-36 20Q-34-22 0-22T36 20Z', U('laiton'), ct(3)) + C(0, -28, 7, U('laiton'), ct(3)) + L('M-46-24l-8-8M46-24l8-8', '#ffd08a', 4);
    const px = (i) => (tel ? 240 : 190 + i * 290), py = (i) => (tel ? 252 + i * 120 : 272);
    const B = `<g data-fx="fade" data-a="${k.mot - 0.3}" data-z="${k.oriente - 0.4}">`
      + IN(W / 2, tel ? 108 : 104, k.mot - 0.1, tag('Interdit : le mot', RG, 24, { l: tel ? 300 : 320 }), 'pop', { z: k.ligne - 0.2 })
      + IN(W / 2, tel ? 166 : 104 + 0, k.decision - 0.1, tag('Le problème : la décision', VE, tel ? 24 : 26), 'stamp', { z: k.ligne - 0.2 })
      + IN(W / 2, tel ? 340 : 300, k.mot - 0.4, feuille(tel ? 400 : 460, 110, { c: RG, e: 5 }) + T(0, 13, 'remboursement', { s: 38, f: INK, w: 900, p: mono, max: tel ? 370 : 430 }) + L(tel ? 'M-180 2H180' : 'M-200 2H200', RG, 8), 'drop', { z: k.ligne - 0.3 })
      + IN(W / 2, tel ? 480 : 420, k.decision, `<g transform="rotate(-7)">${R(-150, -36, 300, 72, '#ffe9ec', `rx="10" stroke="${VE}" stroke-width="7"`)}${T(0, 12, 'ACCORDER ?', { s: 36, f: VE, w: 900 })}</g>`, 'stamp', { z: k.ligne - 0.3 })
      + IN(W / 2, tel ? 130 : 104, k.ligne - 0.1, tag(tel ? 'La bonne ligne|passe ailleurs' : 'La bonne ligne passe ailleurs', VI, 26), 'pop')
      + IN(px(0), py(0), k.expliquer - 0.4, porte('Expliquer|la règle', 'permis', VE, livre), tel ? 'gauche' : 'rise')
      + IN(px(1), py(1), k.dire - 0.2, porte('Dire où en|est le dossier', 'permis', VE, dossier), tel ? 'gauche' : 'rise')
      + IN(px(2), py(2), k.accorder - 0.3, porte('Accorder', 'c’est la réception', RG, AMB('sway', 6, 0.8, cloche)), tel ? 'droite' : 'rise')
      + [0, 1].map((i) => IN(px(i) + (tel ? 184 : 92), py(i) - (tel ? 26 : 106), k[i ? 'dire' : 'expliquer'] + 0.3, ok(24), 'stamp')).join('')
      + (tel ? IN(240, 420, k.accorder - 0.6, L('M-210 0H210', RG, 5, 'stroke-dasharray="14 10"'), 'etire') : DRAW('M625 140V420', '#ff8a9a', 6, k.accorder - 0.6, 0.6)) + '</g>';
    const coffre = R(-100, -160, 200, 160, U('dos'), `rx="14" ${ct(4)}`) + R(-82, -142, 164, 124, '#241d5c', `rx="8" ${ct(3)}`) + [-1, 1].map((a) => R(a * 70 - 12, 0, 24, 14, INK)).join('');
    const outil = R(-46, -30, 92, 30, '#8fe0b0', `rx="6" ${ct(3)}`) + R(-20, -62, 40, 34, U('laiton'), `rx="5" ${ct(3)}`) + R(-10, -86, 20, 26, U('bois'), `rx="6" ${ct(3)}`) + T(0, -10, '€', { s: 22, f: '#0c4436' });
    const Cq = `<g data-fx="fade" data-a="${k.oriente - 0.3}">`
      + IN(W / 2, tel ? 130 : 110, k.oriente, tag(tel ? 'Un prompt oriente,|sans jamais garantir' : 'Un prompt oriente, sans jamais garantir', VI, 26), 'pop')
      + qui(tel ? 100 : 250, sol + (tel ? 40 : 40), tel ? 190 : 270, k.oriente, 'robot', '')
      + IN(tel ? 340 : 700, sol + (tel ? -10 : 0), k.oriente + 0.6, coffre, 'rise')
      + `<g data-id="outil">${outil}</g>`
      + `<g data-id="porte" opacity="0">${R(-84, -124, 168, 128, U('lilas'), `rx="8" ${ct(3.5)}`) + C(20, -60, 26, U('chrome'), ct(3)) + L('M20-60v-22M20-60l18 12', INK, 5) + R(-60, -82, 22, 44, U('laiton'), `rx="5" ${ct(3)}`)}</g>`
      + IN(W / 2, tel ? 690 : 504, k.outil, tag(tel ? 'On lui retire l’outil|qui rembourse' : 'On lui retire aussi l’outil qui rembourse', RG, 23), 'stamp') + '</g>';
    return {
      html: A + B + Cq,
      tick(t, $) {
        const o = $('outil'), d = $('porte'); if (!o) return; const p = pr(t, k.outil - 1.6, 1.3, E.io), x1 = tel ? 340 : 700, y1 = sol + (tel ? -34 : -24);
        o.setAttribute('transform', `translate(${n(lerp(tel ? 175 : 360, x1, p))} ${n(lerp(sol - 60, y1, p) - Math.sin(p * Math.PI) * 120)}) scale(${n(1.1)})`);
        const q = pr(t, k.outil - 0.2, 0.4, E.back); d.style.opacity = cl(q * 3); d.setAttribute('transform', `translate(${x1} ${y1 + 6}) scale(${n(q)} 1)`);
      },
    };
  };

  /* 6. Le liège couvert de quarante papiers ; puis une seule raison, qui couvre comme un parapluie. */
  plans['Quarante règles'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), h = des(11);
    const bx = tel ? 20 : 120, by = tel ? 96 : 76, bw = tel ? 440 : 720, bh = tel ? 440 : 340, col = tel ? 5 : 8, lig = tel ? 8 : 5;
    const notes = many(40, (i) => { const x = bx + (bw / col) * (i % col + 0.5) + (h() - 0.5) * 16, y = by + (bh / lig) * (Math.floor(i / col) + 0.5) + (h() - 0.5) * 10, w = tel ? 70 : 72, hh = tel ? 44 : 52;
      return IN(x, y, k.an + 0.3 + i * (k.quarante - k.an - 0.3) / 40, `<g transform="rotate(${n((h() - 0.5) * 20)})">${R(-w / 2, -hh / 2, w, hh, ['#fff2a8', '#ffc4dc', '#bfe8ff', '#d4f6c0'][i % 4], ct(2))}${lignes(-w / 2 + 8, -hh / 2 + 15, w - 16, 2, 11)}${C(0, -hh / 2 + 5, 4.5, RG, ct(1.5))}</g>`, 'pop'); });
    const fils = [[1, 22], [9, 30], [6, 33], [3, 36]].map(([a, b], i) => { const p = (j) => [bx + (bw / col) * (j % col + 0.5), by + (bh / lig) * (Math.floor(j / col) + 0.5)]; const [x1, y1] = p(a), [x2, y2] = p(b); return DRAW(`M${x1} ${y1}L${x2} ${y2}`, RG, 5, k.contredisent - 0.2 + i * 0.22, 0.5); }).join('');
    const A = `<g data-fx="fade" data-a="0" data-z="${k.ami - 0.4}">`
      + R(bx - 14, by - 14, bw + 28, bh + 28, U('bois'), `rx="14" ${ct(5)}`) + R(bx, by, bw, bh, U('liege'), ct(3))
      + notes + fils
      + IN(W / 2, by + bh / 2, k.quarante - 0.1, tag('40 règles', RG, 54), 'stamp', { z: k.contredisent - 0.2 })
      + IN(W / 2, by + bh + (tel ? 46 : 40), k.contredisent, tag('Certaines se contredisent', RG, 22), 'pop', { z: k.prochain - 0.2 })
      + IN(W / 2, by + bh + (tel ? 46 : 40), k.prochain, tag(tel ? 'Le prochain cas n’y est pas' : 'Et le prochain cas n’y est pas', AM, 23), 'pop')
      + IN(tel ? 420 : 892, tel ? 606 : 250, k.prochain, AMB('bob', 7, 1.6, feuille(76, 96) + T(0, 18, '?', { s: 50, f: RG, w: 900 })), 'droite') + '</g>';
    const plats = [['pesto', k.pesto, 'Le pesto'], ['gateau', k.gateau, 'Le gâteau'], ['autre', k.tout, 'Et le reste']];
    const px = (i) => (tel ? 90 + i * 150 : 322 + i * 196), py = tel ? 454 : 352;
    const B = `<g data-fx="fade" data-a="${k.ami - 0.3}" data-z="${k.trois - 0.5}">`
      + qui(tel ? 110 : 120, sol + (tel ? 80 : 70), tel ? 150 : 270, k.ami, 'employe', '')
      + IN(tel ? 240 : 520, tel ? 130 : 130, k.noix - 0.6, feuille(tel ? 400 : 440, 100, { c: VE, e: 5 }) + T(0, 10, 'Je suis allergique aux noix.', { s: 30, f: INK, w: 900, max: tel ? 370 : 410 }), 'drop')
      + plats.map(([p, a, nom], i) => IN(px(i), py, k.ami + 0.8 + i * 0.25, K(0, 0, tel ? 1.05 : 1.25, assiette(p)), 'rise') + IN(px(i), py + (tel ? 58 : 66), a, tag(nom, RG, 20), 'pop') + IN(px(i), py - (tel ? 26 : 38), a + 0.1, ko(28), 'stamp', { z: k.raison - 0.3 })).join('')
      + IN(tel ? 240 : 518, tel ? 314 : 244, k.raison - 0.2, F(tel ? 'M-228 70Q-215-82 0-82T228 70Q190 44 152 70Q114 44 76 70Q38 44 0 70Q-38 44-76 70Q-114 44-152 70Q-190 44-228 70Z' : 'M-288 60Q-270-72 0-72T288 60Q240 34 192 60Q144 34 96 60Q48 34 0 60Q-48 34-96 60Q-144 34-192 60Q-240 34-288 60Z', U('lilas'), `${ct(4)} opacity=".96"`) + T(0, -14, 'Une raison', { s: 30, f: INK, w: 900 }) + T(0, 22, 'couvre des cas', { s: 24, f: INK }), 'drop')
      + IN(tel ? 240 : 520, tel ? 590 : 488, k.raison + 0.6, tag(tel ? 'Des cas qu’une règle|ne couvre pas' : 'Des cas qu’une règle ne couvre pas', VI, 22), 'pop') + '</g>';
    const cle = [['Le principe', 'avec sa raison', AM, k.principe, F('M-22-6a22 22 0 1 1 44 0q0 10-10 18v10h-24v-10q-10-8-10-18z', '#ffe27a', ct(3)) + R(-12, 24, 24, 12, U('chrome'), `rx="4" ${ct(2.5)}`) + L('M-36-14l-10-6M36-14l10-6M0-40v-10', '#ffb03b', 4)],
      ['2 ou 3 exemples', 'près de la limite', VI, k.exemples, K(-18, 4, 0.5, assiette('pates')) + K(34, -8, 0.5, assiette('curry')) + L('M8-40V40', RG, 5, 'stroke-dasharray="9 7"')],
      ['Dans le doute', 'quoi faire', TQ, k.doute, F('M-36 30V-34H20L36-18V30Z', '#fff', ct(3)) + T(-2, 14, '?', { s: 46, f: TQ, w: 900 })]];
    const Cq = `<g data-fx="fade" data-a="${k.trois - 0.4}" data-z="${k.stricte - 0.4}">`
      + IN(W / 2, tel ? 110 : 116, k.trois - 0.2, tag('Garde trois choses', VI, 30), 'stamp')
      + cle.map(([t1, t2, c, a, ic], i) => { const x = tel ? 240 : 185 + i * 295, y = tel ? 238 + i * 140 : 300, w = tel ? 430 : 268, hh = tel ? 120 : 246; return IN(x, y, a - 0.2, fiche(w, hh, c) + G(tel ? -150 : 0, tel ? 8 : -40, ic) + T(tel ? 44 : 0, tel ? 2 : 58, t1, { s: tel ? 26 : 28, f: INK, w: 900, max: tel ? 300 : w - 24 }) + T(tel ? 44 : 0, tel ? 36 : 96, t2, { s: 22, f: GR, max: tel ? 300 : w - 24 }), 'rise'); }).join('') + '</g>';
    const D = `<g data-fx="fade" data-a="${k.stricte - 0.3}">`
      + IN(W / 2, tel ? 132 : 118, k.stricte, tag(tel ? 'Une règle stricte|reste utile…' : 'Une règle stricte reste utile…', RG, 28), 'pop')
      + IN(W / 2, tel ? 350 : 290, k.stricte + 0.6, R(-190, -110, 380, 220, U('laiton'), `rx="18" ${ct(5)}`) + R(-170, -90, 340, 180, '#241040', 'rx="10"') + [-1, 1].map((a) => [-1, 1].map((b) => C(a * 180, b * 100, 5, '#ffeeb4', ct(1.5))).join('')).join('') + T(0, -40, 'Mention légale', { s: 36, f: '#ffe9a8', w: 900 }) + lignes(-140, -6, 280, 4, 18, '#d8c8f0'), 'drop')
      + IN(W / 2, tel ? 540 : 460, k.mention - 0.3, tag(tel ? 'Quand une seule façon|est acceptable' : 'Quand une seule façon est acceptable', INK, 24), 'stamp') + '</g>';
    return { html: A + B + Cq + D };
  };

  /* 7. La cuisine : trier les plats ratés, ouvrir les bocaux, tourner un seul bouton, regoûter. */
  plans['Goûter avant de servir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const pile = (q) => many(q, (i) => G((i % 2) * 6 - 3, -i * 13, K(0, 0, 0.9, assiette('rate'))));
    const toque = C(-22, -8, 20, '#fff', ct(3)) + C(22, -8, 20, '#fff', ct(3)) + C(0, -20, 26, '#fff', ct(3)) + R(-30, -8, 60, 30, '#fff', `rx="5" ${ct(3)}`);
    const A = `<g data-fx="fade" data-a="0" data-z="${k.verifie - 0.4}">`
      + qui(tel ? 240 : 140, tel ? 706 : sol + 60, tel ? 150 : 270, k.methode - 1, 'albert', '', { z: tel ? k.regroupe - 0.3 : null })
      + IN(tel ? 240 : 480, tel ? 130 : 112, k.methode - 0.3, tag('Une méthode, comme en cuisine', AM, tel ? 23 : 28), 'stamp')
      + IN(tel ? 240 : 480, tel ? 200 : 180, k.regroupe, tag('1. Regrouper les échecs', VI, 22), 'pop')
      + IN(tel ? 130 : 420, tel ? 520 : 408, k.longues - 0.4, pile(9), 'drop') + IN(tel ? 130 : 420, tel ? 576 : 470, k.longues, tag(tel ? '20 réponses|trop longues' : '20 réponses trop longues', AM, 21), 'pop')
      + IN(tel ? 356 : 740, tel ? 520 : 408, k.fausses - 0.4, pile(2), 'drop') + IN(tel ? 356 : 740, tel ? 576 : 470, k.fausses, tag(tel ? '2 réponses|fausses' : '2 réponses fausses', RG, 21), 'pop')
      + IN(tel ? 240 : 580, tel ? 300 : 300, k.fausses + 0.5, tag('≠ deux problèmes', INK, 24), 'stamp') + '</g>';
    const bocal = (txt, plein, c) => R(-58, -150, 116, 150, '#cfe8ff', `rx="22" fill-opacity=".22" ${ct(3.5)}`) + R(-46, -170, 92, 26, U('laiton'), `rx="7" ${ct(3)}`) + (plein ? many(16, (i) => C(-36 + (i % 4) * 24, -16 - Math.floor(i / 4) * 24, 11, c, ct(1.5))) : T(0, -30, 'vide', { s: 24, f: '#ff8a9a' })) + G(0, -100, R(-66, -24, 132, 48, PAP, `rx="6" ${ct(2.5)}`) + T(0, txt.includes('|') ? -3 : 7, txt, { s: 19, f: INK, max: 122 }));
    const B = `<g data-fx="fade" data-a="${k.verifie - 0.3}" data-z="${k.change - 0.4}">`
      + IN(W / 2, tel ? 120 : 110, k.verifie, tag(tel ? '2. Vérifier|les ingrédients' : '2. Vérifier les ingrédients', VI, 24), 'pop')
      + R(tel ? 30 : 170, tel ? 424 : 384, tel ? 420 : 620, 18, U('bois'), ct(3))
      + IN(tel ? 100 : 270, tel ? 424 : 384, k.verifie + 0.2, bocal('Les prix', true, '#eaa92c'), 'drop') + IN(tel ? 240 : 480, tel ? 424 : 384, k.verifie + 0.45, bocal('Les délais', true, '#7ab53a'), 'drop') + IN(tel ? 380 : 690, tel ? 424 : 384, k.annulations - 0.4, bocal('La règle des|annulations', false), 'drop')
      + IN(tel ? 380 : 690, tel ? 340 : 300, k.annulations + 0.2, loupe(48), 'pop')
      + IN(W / 2, tel ? 520 : 456, k.aucune - 0.4, tag(tel ? 'Jamais donnée à Claude :|aucune consigne ne|la fera apparaître' : 'Jamais donnée à Claude : aucune consigne ne la fera apparaître', RG, 24), 'stamp') + '</g>';
    const bouton = (nom) => C(0, 0, 44, U('chrome'), ct(4)) + C(0, 0, 32, '#241640', ct(2.5)) + T(0, 78, nom, { s: 20, f: '#fff' });
    const noms = ['Ton', 'Format', 'Exemples'];
    const Cq = `<g data-fx="fade" data-a="${k.change - 0.3}" data-z="${k.regoute - 0.4}">`
      + IN(W / 2, tel ? 140 : 120, k.change, tag(tel ? '3. Une seule|chose à la fois' : '3. Une seule chose à la fois', VI, 28), 'pop')
      + R(tel ? 24 : 160, tel ? 260 : 220, tel ? 432 : 640, tel ? 230 : 220, U('dos'), `rx="24" ${ct(5)}`)
      + noms.map((nom, i) => { const x = tel ? 100 + i * 140 : 270 + i * 210, y = tel ? 352 : 310; return G(x, y, bouton(nom) + `<g data-id="a${i}">${L('M0 0V-28', i === 1 ? '#ffd257' : '#cfd3ee', 8)}</g>`) + (i === 1 ? IN(x, y, k.change + 0.5, AMB('pulse', 0.06, 1, C(0, 0, 56, 'none', 'stroke="#ffd257" stroke-width="5" stroke-dasharray="12 9"')), 'pop') : ''); }).join('')
      + IN(W / 2, tel ? 560 : 476, k.laquelle - 0.6, tag(tel ? 'Sinon : laquelle|a joué ?' : 'Sinon, laquelle a joué ?', AM, 24), 'stamp') + '</g>';
    const q = 30, col = tel ? 5 : 10;
    const grille = many(q, (i) => { const x = tel ? 76 + (i % col) * 82 : 120 + (i % col) * 80, y = tel ? 236 + Math.floor(i / col) * 62 : 206 + Math.floor(i / col) * 74;
      return IN(x, y, k.regoute - 0.1 + i * 0.03, `<g data-id="p${i}">${K(0, 0, tel ? 0.6 : 0.62, assiette(i < 12 ? 'rate' : 'ok'))}</g><g data-id="m${i}" opacity="0">${C(22, -18, 14, i < 12 ? '#2faa6a' : '#e83e5c', ct(2.5))}${T(22, -11, i < 12 ? '✓' : '✗', { s: 18 })}</g>`, 'pop'); });
    const D = `<g data-fx="fade" data-a="${k.regoute - 0.3}">`
      + IN(W / 2, tel ? 128 : 116, k.regoute, tag(tel ? '4. Regoûter aussi|ce qui était bon' : '4. Regoûter aussi ce qui était bon', VI, 28), 'pop')
      + grille
      + IN(tel ? 130 : 330, tel ? 636 : 466, k.sauver - 0.2, tag('10 sauvés', VE, tel ? 24 : 30, { tf: VE }), 'stamp')
      + IN(tel ? 340 : 630, tel ? 636 : 466, k.gacher - 0.2, tag('15 gâchés', RG, tel ? 24 : 30, { tf: RG }), 'stamp') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const a = $('a' + i); if (a) a.setAttribute('transform', `rotate(${n(i === 1 ? lerp(-100, 80, pr(t, k.change + 0.8, 1.4, E.io)) : [-40, 0, 35][i])})`); }
        for (let i = 0; i < 30; i++) { const m = $('m' + i); if (!m) continue; const bon = i < 10, mal = i >= 15; const a = bon ? k.sauver - 0.6 + i * 0.05 : k.gacher - 0.7 + (i - 15) * 0.03; m.style.opacity = (bon || mal) && t >= a ? 1 : 0; const c = m.firstChild, x = m.lastChild; c.setAttribute('fill', bon ? '#2faa6a' : '#e83e5c'); x.textContent = bon ? '✓' : '✗'; }
      },
    };
  };

  /* 8. Les tickets, la photo du plat sur son fil, les valeurs recopiées, les lunettes d'urgence. */
  plans['La photo du plat'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const ticket = (w, h) => F(`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}${many(10, () => `l${-w / 20} -9l${-w / 20} 9`)}Z`, U('papier'), ct(3));
    const A = `<g data-fx="fade" data-a="0" data-z="${k.photo - 0.4}">`
      + IN(W / 2, tel ? 136 : 130, 0.1 + k.parfois - 1.6, tag(tel ? 'La consigne est complète.|Et pourtant…' : 'La consigne est complète. Et pourtant…', VI, 28), 'pop', { z: k.tickets - 0.3 })
      + G(tel ? 250 : 520, sol, K(0, 0, tel ? 0.8 : 0.95, machine()))
      + IN(tel ? 250 : 520, tel ? 290 : 250, k.pas - 0.3, AMB('sway', 5, 2, T(0, 20, '?', { s: 100, f: '#ff8a9a', w: 900 })), 'pop', { z: k.tickets - 0.3 })
      + IN(tel ? 240 : 480, tel ? 118 : 104, k.tickets, tag('Classer les tickets urgents', TQ, 25), 'pop')
      + IN(tel ? 250 : 540, tel ? 300 : 260, k.urgent - 0.2, ticket(tel ? 360 : 440, 180) + T(0, -40, 'URGENT !!!', { s: 40, f: RG, w: 900 }) + T(0, 12, 'Changez mon logo !', { s: 28, f: INK }), 'drop')
      + qui(tel ? 90 : 190, sol + (tel ? 90 : 60), tel ? 150 : 250, k.urgent - 0.6, 'client', '')
      + IN(tel ? 330 : 660, tel ? 370 : 336, k.nonurgent, `<g transform="rotate(-11)">${R(-100, -30, 200, 60, 'none', `rx="8" stroke="${VE}" stroke-width="6"`)}${R(-96, -26, 192, 52, '#e4fff2', 'opacity=".92" rx="6"')}${T(0, 10, 'PAS URGENT', { s: 28, f: VE, w: 900 })}</g>`, 'stamp')
      + IN(tel ? 270 : 590, tel ? 492 : 430, k.mots - 0.4, tag(tel ? 'Va expliquer ça|avec des mots' : 'Va expliquer ça avec des mots', AM, 23), 'pop') + '</g>';
    const photo = (plat, legende, c, gros) => R(-64, -80, 128, 160, '#fff', `rx="4" ${ct(3)}`) + R(-54, -70, 108, 100, '#3a1839') + G(0, -12, K(0, 0, 0.82, assiette(plat))) + T(0, 58, legende, { s: gros ? 28 : 19, f: c, max: 122 }) + R(-8, -96, 16, 34, U('bois'), `rx="3" ${ct(2.5)}`);
    const ph = [['rate', 'urgent', RG], ['ok', 'pas urgent', VE], ['pates', 'pas urgent', VE], ['curry', 'urgent', RG], ['gateau', 'pas urgent', VE]];
    const pos = (i) => (tel ? [86 + (i % 3) * 154, 234 + Math.floor(i / 3) * 180 + (i > 2 ? 0 : 0)] : [140 + i * 170, 190]);
    const B = `<g data-fx="fade" data-a="${k.photo - 0.3}" data-z="${k.copie - 0.4}">`
      + (tel ? L('M10 136Q240 166 470 136M60 318Q240 344 420 318', '#e8d8b0', 3) : L('M30 94Q480 130 930 94', '#e8d8b0', 3.5))
      + ph.map(([p, txt, c], i) => { const [x, y] = pos(i); return IN(tel && i > 2 ? x + 77 : x, y, k.photo + (k.exemples - k.photo) * i / 4, AMB('sway', 2.2, 2.6 + i * 0.3, photo(p, txt, c), i * 0.2), 'drop'); }).join('')
      + IN(W / 2, tel ? 564 : 340, k.few - 0.2, terme('Few-shot', 'quelques exemples : 3 à 5, bien différents', tel ? 440 : 500), 'stamp')
      + IN(W / 2, tel ? 682 : 450, k.zero - 0.2, tag(tel ? 'Zero-shot : aucun exemple.|Toujours commencer par là.' : 'Zero-shot : aucun exemple. Toujours commencer par là.', TQ, 22), 'rise') + '</g>';
    const modele = (val, c) => feuille(tel ? 320 : 300, 170) + T(0, -46, 'Ton modèle de mail', { s: 20, f: GR }) + T(0, 0, 'Réponse sous', { s: 27, f: INK }) + T(0, 48, val, { s: 36, f: c, w: 900 });
    const copies = [0, 1, 2].map((i) => IN(tel ? 128 + i * 112 : 640 + i * 62, tel ? 470 + i * 10 : 200 + i * 62, k.heures + 0.6 + i * 0.3, `<g transform="rotate(${[-7, 2, 9][i]})">${feuille(tel ? 108 : 150, 74)}${T(0, 10, '48 h', { s: 28, f: RG, w: 900 })}</g>`, 'pop', { z: k.crochets - 0.4 })).join('');
    const Cq = `<g data-fx="fade" data-a="${k.copie - 0.3}" data-z="${k.quatre - 0.4}">`
      + IN(W / 2, tel ? 112 : 104, k.copie, tag('Attention, Claude copie bien', AM, 26), 'pop')
      + IN(tel ? 240 : 230, tel ? 250 : 256, k.copie + 0.4, modele('48 heures', RG), 'rise', { z: k.crochets - 0.3 })
      + IN(tel ? 240 : 230, tel ? 250 : 256, k.crochets - 0.3, modele('[DÉLAI]', VE), 'stamp')
      + copies
      + qui(tel ? 390 : 860, sol + (tel ? 90 : 60), tel ? 150 : 230, k.risque - 0.5, 'client', '')
      + IN(tel ? 190 : 540, tel ? 590 : 470, k.risque, tag(tel ? 'Un vrai client|les reçoit' : 'Un vrai client risque de les recevoir', RG, 22), 'stamp', { z: k.crochets - 0.3 })
      + IN(tel ? 190 : 540, tel ? 590 : 470, k.crochets + 0.2, tag(tel ? 'Écris plutôt : le|délai entre crochets' : 'Écris plutôt : le délai entre crochets', VE, 22), 'stamp') + '</g>';
    const urg = (i) => (i < 4);
    const D = `<g data-fx="fade" data-a="${k.quatre - 0.3}">`
      + [0, 1, 2, 3, 4].map((i) => IN(tel ? (i < 3 ? 90 + i * 150 : 165 + (i - 3) * 150) : 180 + i * 150, tel ? (i < 3 ? 150 : 292) : 168, k.quatre + i * 0.15, K(0, 0, tel ? 0.8 : 0.9, photo(urg(i) ? 'rate' : 'ok', urg(i) ? 'urgent' : 'pas urgent', urg(i) ? RG : VE, tel)), 'drop')).join('')
      + IN(W / 2, tel ? 388 : 282, k.quatre + 1, tag('4 sur 5 urgentes', AM, 23), 'pop')
      + qui(tel ? 240 : 480, sol + (tel ? 40 : 60), tel ? 240 : 190, k.partout - 1.2, 'robot', '')
      + [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2]].map(([a, b], i) => IN((tel ? 240 : 480) + a * (tel ? 150 : 260 + (b % 2) * 40), (tel ? 446 : 340) + b * (tel ? 68 : 58), k.partout - 0.3 + i * 0.16, tag('URGENT', RG, tel ? 22 : 24, { tf: RG }), 'stamp')).join('')
      + IN(W / 2, tel ? 682 : 504, k.partout, tag('Il voit des urgences partout', RG, 22), 'pop') + '</g>';
    return { html: A + B + Cq + D };
  };

  /* 9. Le calcul faux, la consigne en chaîne, le brouillon du thinking, le bouton d'effort. */
  plans['Laisser réfléchir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const calc = R(-100, -140, 200, 280, U('dos'), `rx="22" ${ct(5)}`) + R(-80, -118, 160, 70, '#cfe8c0', `rx="8" ${ct(3)}`) + T(68, -68, '1 + 1 = 3', { s: 34, f: '#123018', a: 'end' }) + many(12, (i) => R(-78 + (i % 3) * 56, -30 + Math.floor(i / 3) * 40, 44, 30, U('chrome'), `rx="8" ${ct(2.5)}`));
    const brouillon = (w, h) => R(-w / 2, -h / 2, w, h, '#fff7c8', `rx="5" ${ct(3)}`) + many(Math.floor(w / 24), (i) => C(-w / 2 + 16 + i * 24, -h / 2, 5, INK));
    const A = `<g data-fx="fade" data-a="0" data-z="${k.avant - 0.4}">`
      + IN(tel ? 240 : 480, tel ? 280 : 270, 0.1 + k.calcul - 1.7, calc, 'rise')
      + IN(tel ? 360 : 590, tel ? 150 : 150, k.calcul - 0.1, ko(36), 'stamp')
      + IN(tel ? 240 : 480, tel ? 100 : 96, k.calcul - 0.1, tag('Autre échec : le calcul est faux', RG, 23), 'pop')
      + IN(tel ? 240 : 200, tel ? 478 : 260, k.exemple - 0.4, tag(tel ? 'Un exemple|n’y fera rien' : 'Un exemple|n’y fera rien', AM, 24), 'gauche')
      + IN(tel ? 240 : 760, tel ? 560 : 260, k.reflechir - 0.4, tag('Il faut le laisser|réfléchir', VE, 24), 'droite') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.avant - 0.3}" data-z="${k.thinking - 0.6}">`
      + IN(W / 2, tel ? 130 : 116, k.avant, tag('Avant : on l’écrivait dans le prompt', GR, 23), 'pop')
      + IN(W / 2, tel ? 270 : 240, k.etape - 0.6, feuille(tel ? 420 : 560, 120) + T(0, 12, 'Raisonne étape par étape.', { s: 32, f: INK, w: 900, max: tel ? 390 : 530 }), 'drop')
      + [0, 1, 2, 3].map((i) => { const x = tel ? 90 + i * 100 : 255 + i * 150, y = tel ? 420 : 370; return (i ? IN(x - (tel ? 50 : 75), y, k.etape + i * 0.22, L(tel ? 'M-16 0h32' : 'M-36 0h72', '#ffd257', 8, 'stroke-dasharray="14 6"'), 'etire') : '') + IN(x, y, k.etape + i * 0.22, C(0, 0, tel ? 32 : 38, U('laiton'), ct(4)) + T(0, 11, String(i + 1), { s: 30, f: INK, w: 900 }), 'pop'); }).join('')
      + IN(W / 2, tel ? 540 : 466, k.cot - 0.2, terme('Chain-of-thought', 'la chaîne de raisonnement demandée', tel ? 440 : 480), 'stamp') + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.thinking - 0.5}" data-z="${k.effort - 0.6}">`
      + qui(tel ? 240 : 250, sol + (tel ? 80 : 60), tel ? 190 : 280, k.thinking - 0.5, 'robot', '')
      + IN(tel ? 130 : 520, tel ? 320 : 240, k.thinking - 0.2, brouillon(tel ? 220 : 270, 230) + T(0, -72, 'Son brouillon', { s: 21, f: VI }) + lignes(tel ? -90 : -110, -48, tel ? 180 : 220, 8, 19), 'pop')
      + IN(W / 2, tel ? 126 : 100, k.thinking - 0.1, terme('Thinking', 'Claude a son propre brouillon', tel ? 380 : 420), 'stamp', { z: k.redemander - 0.1 })
      + IN(tel ? 350 : 800, tel ? 320 : 240, k.redemander, brouillon(tel ? 220 : 240, 230) + T(0, -72, 'Dans la réponse', { s: 21, f: RG }) + lignes(tel ? -90 : -100, -48, tel ? 180 : 200, 8, 19), 'droite')
      + IN(W / 2, tel ? 134 : 92, k.deux - 0.2, tag(tel ? 'Tu paies deux|brouillons' : 'Tu paies deux brouillons', RG, 28), 'stamp')
      + [0, 1, 2, 3].map((i) => IN((tel ? [96, 162, 318, 384] : [500, 562, 760, 822])[i], tel ? 470 : 390, k.deux + i * 0.12, K(0, 0, 1.5, piece(14)), 'drop')).join('')
      + IN(tel ? 350 : 800, tel ? 320 : 250, k.refus - 0.1, `<g transform="rotate(-12)">${tag('REFUS', RG, 40, { tf: RG })}</g>`, 'stamp') + '</g>';
    const date = (titre, c) => feuille(tel ? 190 : 210, 110) + R(tel ? -95 : -105, -55, tel ? 190 : 210, 34, c, `rx="6" ${ct(3)}`) + T(0, -31, titre, { s: 20, f: '#fff', max: 180 }) + T(0, 30, 'date', { s: 30, f: INK });
    const D = `<g data-fx="fade" data-a="${k.effort - 0.5}">`
      + IN(tel ? 240 : 250, tel ? 124 : 130, k.effort - 0.3, tag('Plus de réflexion ?', VI, 26), 'pop')
      + IN(tel ? 240 : 250, tel ? 270 : 300, k.effort - 0.2, C(0, 0, tel ? 94 : 120, U('chrome'), ct(5)) + C(0, 0, tel ? 72 : 94, '#241640', ct(3)) + `<g data-id="aig">${L(`M0 0V${tel ? -62 : -82}`, '#ffd257', 10)}</g>` + C(0, 0, 14, U('laiton'), ct(3)) + T(0, tel ? 40 : 54, 'effort', { s: 30, f: '#fff', w: 900 }), 'pop')
      + IN(tel ? 240 : 250, tel ? 400 : 452, k.effort + 0.3, tag('Monte l’effort', VE, 24), 'stamp')
      + IN(tel ? 240 : 680, tel ? 462 : 150, k.sur - 0.5, tag(tel ? 'Dans le prompt :|sur quoi réfléchir' : 'Dans le prompt : sur quoi réfléchir', AM, 24), 'droite')
      + IN(tel ? 130 : 570, tel ? 570 : 290, k.compare, date('Date d’achat', BL), 'drop') + IN(tel ? 350 : 800, tel ? 570 : 290, k.compare + 0.5, date('Date de réception', TQ), 'drop')
      + `<g data-id="loupe" data-fx="fade" data-a="${k.compare + 0.7}">${loupe(30)}</g></g>`;
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(lerp(-100, 95, pr(t, k.effort, 1.2, E.back)))})`);
        const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n((tel ? 240 : 685) + Math.sin((t - k.compare) * 2.2) * (tel ? 90 : 110))} ${tel ? 636 : 364})`);
      },
    };
  };

  /* 10. Le tapis qui porte les réponses à la machine ; le formulaire à cases, et ses pièges. */
  plans['Le formulaire'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const programme = R(-90, -190, 180, 190, U('dos'), `rx="18" ${ct(5)}`) + R(-64, -164, 128, 76, '#140d24', `rx="8" ${ct(3)}`) + T(0, -116, '{ }', { s: 40, f: '#8ff4ff', p: mono }) + C(-40, -46, 20, U('laiton'), ct(3)) + C(30, -46, 14, U('chrome'), ct(3)) + T(0, -206, 'Le programme', { s: 20, f: '#fff' });
    const billet = (mal) => feuille(70, 58) + (mal ? L('M-22-14l16 22 8-18 20 26', RG, 6) : lignes(-24, -14, 48, 3, 11));
    const A = `<g data-fx="fade" data-a="0" data-z="${k.supplie - 0.4}">`
      + R(0, tel ? 450 : 374, tel ? 340 : 720, 26, '#241640', ct(3.5)) + AMB('dash', 40, 1, L(`M0 ${tel ? 463 : 387}H${tel ? 340 : 720}`, '#b9bfd4', 6, 'stroke-dasharray="16 22"'))
      + G(tel ? 386 : 790, tel ? 480 : 404, K(0, 0, tel ? 0.9 : 1.1, programme))
      + many(6, (i) => `<g data-id="b${i}">${billet(i === 3)}</g>`)
      + IN(W / 2, tel ? 120 : 112, k.programme, tag(tel ? 'Un programme lit|la réponse' : 'Un programme lit la réponse', TQ, 26), 'pop')
      + IN(tel ? 240 : 480, tel ? 226 : 210, k.mille, tag('1 fois sur 1 000 : mal formée', RG, 25), 'stamp')
      + IN(tel ? 300 : 620, tel ? 330 : 270, k.mille + 1.2, AMB('flick', 0.9, 0.5, F('M0-46L48 34H-48Z', '#ffd257', ct(4)) + T(0, 22, '!', { s: 46, f: INK, w: 900 })), 'pop') + '</g>';
    const cse = (y, nom, contenu, w) => R(-w / 2, y, w, 62, '#fff', `rx="8" stroke="${VI}" stroke-width="3.5" stroke-dasharray="1 0"`) + T(-w / 2 + 18, y + 40, nom, { s: 22, f: VI, a: 'start', p: mono }) + contenu;
    const fw = tel ? 420 : 520, fx = tel ? 240 : 560, fy = tel ? 330 : 310;
    const form = IN(fx, fy, k.formulaire - 0.3, feuille(fw, 320) + T(0, -118, 'Le formulaire', { s: 26, f: INK, w: 900 }) + cse(-96, 'client', '', fw - 50) + cse(-20, 'date', '', fw - 50) + cse(56, 'montant', '', fw - 50), 'drop');
    const val = (dy, txt, a, c = INK, o = {}) => IN(fx + (tel ? 70 : 80), fy + dy + 31, a, T(0, 9, txt, { s: o.s || 26, f: c, w: 800, max: o.max || 220 }), 'pop', o.z != null ? { z: o.z } : {});
    const B = `<g data-fx="fade" data-a="${k.supplie - 0.3}" data-z="${k.avril - 0.5}">`
      + IN(W / 2, tel ? 112 : 96, k.supplie, tag('Ne supplie pas :', RG, 24), 'pop', { z: k.formulaire - 0.2 })
      + IN(W / 2, tel ? 230 : 250, k.supplie + 0.4, `${feuille(tel ? 420 : 520, 100)}${T(0, 10, '« Réponds uniquement en JSON »', { s: 28, f: INK, w: 900, max: tel ? 390 : 490 })}`, 'rise', { z: k.formulaire - 0.2 })
      + IN(W / 2, tel ? 230 : 250, k.formulaire - 0.6, ko(44), 'stamp', { z: k.formulaire - 0.1 })
      + form
      + qui(tel ? 100 : 160, tel ? 700 : sol + 60, tel ? 150 : 270, k.formulaire, 'robot', '')
      + val(-96, '« Martin »', k.dedans - 0.4) + val(56, '42', k.dedans)
      + IN(W / 2, tel ? 112 : 88, k.structured - 0.2, terme('Structured outputs', 'des cases : il n’écrit que dedans', tel ? 440 : 460), 'stamp', { z: k.faux - 0.5 })
      + IN(W / 2, tel ? 120 : 94, k.faux - 0.2, tag(tel ? 'Bien rempli…|et faux quand même' : 'Bien rempli… et faux quand même', RG, 26), 'stamp')
      + val(-20, '12 mars', k.mettra - 0.3, RG, { z: k.inconnu - 0.2 })
      + IN(fx + (tel ? 150 : 190), fy + 12, k.mettra + 0.1, tag('inventée', RG, 19, { tf: RG }), 'stamp', { z: k.inconnu - 0.2 })
      + val(-20, '☑ inconnu', k.inconnu, VE)
      + IN(tel ? 280 : 560, tel ? 540 : 482, k.inconnu + 0.3, tag('Prévois une case « inconnu »', VE, 22), 'pop') + '</g>';
    const cal = (mois, num) => calendrier(num, mois, VI, 140);
    const Cq = `<g data-fx="fade" data-a="${k.avril - 0.4}">`
      + IN(W / 2, tel ? 140 : 130, k.avril - 0.3, feuille(280, 96) + T(0, 16, '03/04/26', { s: 46, f: INK, w: 900 }), 'drop')
      + IN(tel ? 130 : 300, tel ? 330 : 300, k.avril + 0.2, K(0, 0, 1.25, cal('avril', '3')), 'gauche') + IN(tel ? 350 : 660, tel ? 330 : 300, k.avril + 0.7, K(0, 0, 1.25, cal('mars', '4')), 'droite')
      + IN(W / 2, tel ? 330 : 300, k.avril + 1, T(0, 14, 'ou', { s: 40, f: '#ffd257', w: 900 }), 'pop')
      + IN(tel ? 130 : 300, tel ? 444 : 400, k.deux - 0.2, ok(30), 'stamp') + IN(tel ? 350 : 660, tel ? 444 : 400, k.deux - 0.1, ok(30), 'stamp')
      + IN(W / 2, tel ? 540 : 476, k.lit - 0.5, tag(tel ? 'À toi de dire comment|on lit les dates' : 'À toi de dire comment on lit les dates', AM, 26), 'stamp') + '</g>';
    return {
      html: A + B + Cq,
      tick(t, $) { const fin = tel ? 320 : 690, y = tel ? 420 : 344; for (let i = 0; i < 6; i++) { const g = $('b' + i); if (!g) continue; const u = t - k.programme + 1.5; let x = (((u * 70 + i * (fin + 60) / 6) % (fin + 60)) + fin + 60) % (fin + 60) - 30, r = i === 3 ? 8 : 0;
        if (i === 3 && t > k.mille) { x = lerp(Math.min(x, fin), fin, pr(t, k.mille, 0.5)); r = Math.sin(t * 22) * 14; } g.setAttribute('transform', `translate(${n(x)} ${y}) rotate(${n(r)})`); } },
    };
  };

  /* 11. Le tas, puis les boîtes étiquetées ; le contrat piégé ; le métier ; les plats un par un. */
  plans['Des étiquettes sur les boîtes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const boite = (nom, c, w = 200) => R(-w / 2, -110, w, 110, U('liege'), `rx="10" ${ct(4)}`) + R(-w / 2 - 8, -126, w + 16, 24, '#c9935c', `rx="6" ${ct(3.5)}`) + R(-w / 2 + 12, -82, w - 24, 46, PAP, `rx="7" stroke="${c}" stroke-width="4"`) + T(0, -52, nom, { s: 22, f: c, max: w - 32, p: mono });
    const doc = (titre, c, w = 130, h = 110) => feuille(w, h) + T(0, -h / 2 + 28, titre, { s: 19, f: c, max: w - 12 }) + lignes(-w / 2 + 14, -h / 2 + 42, w - 28, Math.floor((h - 50) / 14));
    const bx = (i) => (tel ? 240 : 190 + i * 290), by = (i) => (tel ? 300 + i * 150 : 420);
    const noms = [['<consignes>', TQ], ['<contrat>', VI], ['<question>', AM]];
    const A = `<g data-fx="fade" data-a="0" data-z="${k.aide - 0.5}">`
      + IN(W / 2, tel ? 110 : 110, k.meme, tag('Tout dans un même message', GR, 24), 'pop', { z: k.range - 0.2 })
      + noms.map(([nom, c], i) => IN(bx(i), by(i), k.range + i * 0.18, boite(nom, c, tel ? 250 : 230), 'rise')).join('')
      + [0, 1, 2].map((i) => `<g data-id="d${i}">${[doc('consignes', TQ), doc('contrat, 40 p.', VI, 140, 170), doc('question ?', AM)][i]}</g>`).join('')
      + IN(tel ? 240 : 760, tel ? 170 : 160, k.melange - 0.1, tag('Claude mélange', RG, 28), 'stamp', { z: k.range - 0.2 })
      + IN(W / 2, tel ? 120 : 120, k.xml - 0.3, terme('Balises XML', 'des étiquettes sur les boîtes', tel ? 380 : 420), 'stamp') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.aide - 0.4}" data-z="${k.metier - 0.5}">`
      + IN(W / 2, tel ? 120 : 112, k.aide - 0.2, tag('Une étiquette aide à s’y retrouver', VE, 23), 'pop', { z: k.verrou - 0.3 })
      + IN(W / 2, tel ? 120 : 112, k.verrou - 0.2, tag('Ce n’est pas un verrou', RG, 30), 'stamp')
      + IN(tel ? 240 : 360, tel ? 560 : 440, k.aide - 0.3, K(0, 0, 1.4, boite('<contrat>', VI, 240)), 'rise')
      + IN(tel ? 240 : 360, tel ? 300 : 250, k.piege - 0.2, feuille(tel ? 340 : 360, 130, { c: RG }) + T(0, -22, '… article 12 …', { s: 21, f: GR }) + T(0, 24, '</contrat>', { s: 34, f: RG, w: 900, p: mono }), 'drop')
      + IN(tel ? 240 : 730, tel ? 660 : 300, k.piege + 0.6, tag(tel ? 'Un contrat piégé|peut la refermer' : 'Un contrat piégé|peut la refermer', RG, 24), 'pop') + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.metier - 0.4}" data-z="${k.etapes - 0.4}">`
      + IN(W / 2, tel ? 120 : 108, k.metier, tag('Dis-lui quel est son métier', VI, 25), 'pop')
      + qui(tel ? 130 : 250, sol + (tel ? 20 : 40), tel ? 190 : 260, k.metier - 0.3, 'robot', '')
      + IN(tel ? 320 : 560, tel ? 270 : 260, k.juristes - 0.8, feuille(tel ? 280 : 340, 140, { c: VE, e: 5 }) + T(0, -18, 'Tu relis des contrats', { s: 25, f: INK, max: tel ? 260 : 320 }) + T(0, 20, 'pour des juristes.', { s: 25, f: INK }), 'drop')
      + IN(tel ? 320 : 560, tel ? 364 : 360, k.juristes + 0.3, tag('Ça règle le vocabulaire', VE, 20), 'pop')
      + IN(tel ? 320 : 824, tel ? 500 : 260, k.genie - 0.5, feuille(tel ? 240 : 220, 110, { c: RG }) + T(0, 10, '« Tu es un génie »', { s: 22, f: INK, max: 200 }), 'droite')
      + IN(tel ? 320 : 824, tel ? 500 : 260, k.genie + 0.3, ko(38), 'stamp') + IN(tel ? 320 : 824, tel ? 580 : 344, k.genie + 0.5, tag('Ça n’apprend rien', RG, 20), 'pop') + '</g>';
    const st = (i) => (tel ? [240, 270 + i * 150] : [180 + i * 300, 330]);
    const D = `<g data-fx="fade" data-a="${k.etapes - 0.3}">`
      + IN(W / 2, tel ? 112 : 112, k.etapes, tag(tel ? 'Des étapes sautent ?|Un plat à la fois' : 'Des étapes sautent ? Un plat à la fois', AM, 26), 'pop')
      + [0, 1, 2].map((i) => { const [x, y] = st(i); return IN(x, y, k.appel - 0.3 + i * 0.4, K(0, 0, 1.3, assiette(['pates', 'curry', 'gateau'][i])) + G(0, 60, tag(`Appel ${i + 1}`, VI, 21)), 'drop'); }).join('')
      + [0, 1].map((i) => { const [x, y] = st(i); return IN(tel ? x + 150 : x + 150, tel ? y + 74 : y, k.controle - 0.4 + i * 0.3, ok(26), 'stamp'); }).join('')
      + IN(W / 2, tel ? 690 : 480, k.controle, tag('Un contrôle entre les deux', VE, 23), 'stamp') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const d = $('d' + i); if (!d) continue; const a = [k.consignes - 0.6, k.contrat - 0.5, k.contrat + 0.2][i], p = pr(t, a, 0.9, E.io), ap = cl((t - (k.meme + i * 0.7)) / 0.4);
          const x0 = tel ? 88 + i * 152 : 230 + i * 250, y0 = tel ? 226 + (i % 2) * 60 : 236 + (i % 2) * 24, x1 = bx(i) + (tel ? 0 : 0), y1 = by(i) - 140;
          const mel = (1 - p) * cl((t - k.melange + 0.4) / 0.4) * Math.sin(t * 7 + i * 2) * 14;
          d.setAttribute('transform', `translate(${n(lerp(x0 + mel, x1, p))} ${n(lerp(y0, y1, p) - Math.sin(p * Math.PI) * 60)}) rotate(${n((1 - p) * [-14, 5, 16][i] + mel)}) scale(${n(lerp(tel ? 1.05 : 1.2, tel ? 0.5 : 0.72, p))})`); d.style.opacity = ap * (1 - cl((p - 0.45) / 0.4)); }
      },
    };
  };

  /* 12. La balance : ce qui paraît énorme ne pèse presque rien. */
  plans['Le prix de chaque remède'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 270 : 210, bras = tel ? 118 : 240;
    const plateau = L(`M0 0L-70 110M0 0L70 110`, '#d8c89a', 3.5) + EL(0, 114, 92, 14, U('laiton'), ct(4));
    const blocs = (q, col, c) => many(q, (i) => R(-col * 12 + (i % col) * 24, 82 - Math.floor(i / col) * 24, 22, 22, c, `rx="4" ${ct(2)}`));
    const socle = R(cx - 12, cy, 24, sol - cy + 20, U('laiton'), ct(3.5)) + F(`M${cx - 70} ${sol + 30}L${cx - 30} ${sol + 4}H${cx + 30}L${cx + 70} ${sol + 30}Z`, U('laiton'), ct(4));
    const gx = cx - bras, dx = cx + bras;
    return {
      html: IN(cx, tel ? 106 : 96, k.deux, tag(tel ? 'Deux remèdes marchent.|Regarde l’addition.' : 'Deux remèdes marchent. Regarde l’addition.', VI, 23), 'pop', { z: k.cinq - 0.4 })
        + socle + `<g data-id="fleau">${R(-bras - 14, -8, bras * 2 + 28, 16, U('laiton'), `rx="7" ${ct(3.5)}`)}</g>` + C(cx, cy, 17, U('laiton'), ct(4))
        + `<g data-id="pg">${plateau}<g data-fx="drop" data-a="${k.exemples - 0.3}" data-z="${k.cache - 0.2}">${blocs(30, 6, '#3cc4e0')}</g><g data-fx="pop" data-a="${k.cache - 0.1}">${blocs(3, 3, '#3cc4e0')}</g></g>`
        + `<g data-id="pd">${plateau}<g data-fx="drop" data-a="${k.reflexion - 0.1}" data-z="${k.cinq - 0.2}">${blocs(6, 6, ROSE)}</g><g data-fx="pop" data-a="${k.cinq - 0.1}">${blocs(30, 6, ROSE)}</g></g>`
        + IN(tel ? 120 : 200, tel ? 486 : 406, k.exemples, tag(tel ? 'Exemples|3 000 tokens' : 'Exemples : 3 000 tokens', TQ, 21), 'pop')
        + IN(tel ? 120 : 200, tel ? 566 : 460, k.cache, tag(tel ? 'En cache :|comptent 300' : 'En cache : ils comptent pour 300', VE, tel ? 21 : 22), 'stamp')
        + IN(tel ? 360 : 760, tel ? 486 : 406, k.reflexion + 0.2, tag(tel ? 'Réflexion|600 tokens' : 'Réflexion : 600 tokens', '#c0407a', 21), 'pop')
        + IN(tel ? 360 : 760, tel ? 566 : 460, k.mille - 0.3, tag(tel ? 'Écrit × 5 :|compte 3 000' : 'Écrit 5 fois plus cher :|compte pour 3 000', RG, tel ? 21 : 22), 'stamp')
        + IN(dx, tel ? 190 : 110, k.cinq, tag('× 5', RG, 36, { tf: RG }), 'stamp', { z: k.dix - 0.3 })
        + IN(tel ? 240 : 480, tel ? 130 : 104, k.dix, tag('10 fois plus', RG, 40, { tf: RG }), 'stamp')
        + IN(tel ? 240 : 480, tel ? 660 : 520, k.long - 0.3, tag(tel ? 'Le plus long n’est pas|toujours le plus cher' : 'Le plus long n’est pas toujours le plus cher', AM, 22), 'rise')
        + IN(tel ? 240 : 480, tel ? 200 : 152, k.cent, tag('100 000 messages par jour', GR, 20), 'pop', { z: k.cinq - 0.3 }),
      tick(t, $) {
        let a = lerp(0, -11, pr(t, k.exemples - 0.1, 0.8, E.back)); a = lerp(a, -1.5, pr(t, k.cache, 0.8, E.back)); a = lerp(a, 0.5, pr(t, k.reflexion, 0.8, E.back)); a = lerp(a, tel ? 12 : 9, pr(t, k.cinq, 1.2, E.back)); a += Math.sin(t * 2) * 0.5;
        const r = a * Math.PI / 180; $('fleau').setAttribute('transform', `translate(${cx} ${cy}) rotate(${n(a)})`);
        $('pg').setAttribute('transform', `translate(${n(cx - Math.cos(r) * bras)} ${n(cy - Math.sin(r) * bras)})${tel ? ' scale(.86)' : ''}`);
        $('pd').setAttribute('transform', `translate(${n(cx + Math.cos(r) * bras)} ${n(cy + Math.sin(r) * bras)})${tel ? ' scale(.86)' : ''}`);
      },
    };
  };

  /* 13. La vieille recette criée ; le nouveau cherche partout ; le début de phrase refusé ; ce qu'on garde. */
  plans['La vieille recette'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const vieux = (w) => F(`M${-w / 2} -95L${-w / 4} -88L0 -97L${w / 3} -90L${w / 2} -95V92L${w / 4} 86L0 96L${-w / 3} 88L${-w / 2} 94Z`, '#e8cf9a', ct(3.5)) + C(-w / 2 + 40, 62, 18, '#b8863c', 'opacity=".35"') + C(w / 2 - 50, -50, 26, '#b8863c', 'opacity=".25"') + T(0, -52, 'vieux prompt', { s: 20, f: '#7a5a30', p: mono }) + T(0, -4, 'CRITIQUE : tu DOIS', { s: 30, f: RG, w: 900, max: w - 30 }) + T(0, 36, 'TOUJOURS chercher !', { s: 30, f: RG, w: 900, max: w - 30 });
    const sablier = L('M-22-34H22M-22 34H22', U('laiton'), 9) + F('M-18-30H18L3 0 18 30H-18L-3 0Z', '#cfe8ff', `fill-opacity=".45" ${ct(3)}`) + F('M-12 28H12L0 12Z', '#eaa92c') + L('M0 0v16', '#eaa92c', 3);
    const A = `<g data-fx="fade" data-a="0" data-z="${k.critique - 0.4}">`
      + IN(W / 2, tel ? 124 : 112, k.change, tag(tel ? 'Nouveau modèle,|vieux prompt' : 'Nouveau modèle, vieux prompt', VI, 28), 'pop')
      + G(tel ? 240 : 480, sol, K(0, 0, tel ? 0.8 : 1, machine({ nom: false })))
      + qui(tel ? 90 : 190, sol + (tel ? 90 : 60), tel ? 160 : 250, k.change - 0.3, 'albert', '') + qui(tel ? 400 : 790, sol + (tel ? 90 : 60), tel ? 160 : 250, k.change + 0.4, 'robot', '')
      + IN(tel ? 140 : 300, tel ? 300 : 240, k.lentes - 0.2, K(0, 0, 1.4, AMB('sway', 12, 2, sablier)) + G(0, 82, tag('Plus lentes', AM, 22)), 'pop')
      + IN(tel ? 340 : 660, tel ? 300 : 240, k.cheres - 0.2, [0, 1, 2].map((i) => EL((i % 2) * 8, 44 - i * 18, 30, 13, '#e0a428', ct(3))).join('') + G(0, -12, K(0, 0, 2, piece(14))) + G(0, 82, tag('Plus chères', RG, 22)), 'drop') + '</g>';
    const porte_voix = F('M-40-16L34-46V46L-40 16Z', U('laiton'), ct(4)) + R(-58, -16, 20, 32, U('chrome'), `rx="5" ${ct(3)}`) + R(-36, 14, 14, 30, U('bois'), `rx="4" ${ct(3)}`) + AMB('flick', 0.8, 0.6, L('M46-26q14 26 0 52M62-38q22 38 0 76', '#ffd257', 5));
    const B = `<g data-fx="fade" data-a="${k.critique - 0.3}" data-z="${k.voix - 0.5}">`
      + IN(tel ? 240 : 300, tel ? 206 : 200, k.critique - 0.2, vieux(tel ? 400 : 420), 'drop')
      + IN(tel ? 110 : 610, tel ? 372 : 200, k.critique + 0.8, porte_voix, 'gauche')
      + IN(tel ? 320 : 780, tel ? 372 : 200, k.oubliait - 0.8, tag(tel ? 'L’ancien oubliait|il fallait crier' : 'L’ancien oubliait :|il fallait crier', GR, 20), 'pop', { z: k.obeit - 0.2 })
      + IN(tel ? 320 : 780, tel ? 372 : 200, k.obeit - 0.1, tag('Le nouveau obéit', VE, 22), 'stamp')
      + qui(tel ? 380 : 750, sol + (tel ? 90 : 60), tel ? 176 : 240, k.obeit - 0.5, 'robot', '')
      + IN(tel ? 110 : 260, tel ? 590 : 400, k.bonjour - 1, dit('Bonjour !', 'g', 24, TQ), 'pop')
      + qui(tel ? 80 : 180, sol + (tel ? 90 : 70), tel ? 130 : 180, k.bonjour - 1.1, 'client', '')
      + [0, 1, 2, 3].map((i) => IN(tel ? 210 + (i % 2) * 70 : 400 + i * 70, tel ? 440 + Math.floor(i / 2) * 66 : 380 + (i % 2) * 40, k.bonjour - 0.5 + i * 0.16, AMB('bob', 7, 1.2, loupe(22), i * 0.25), 'pop')).join('')
      + IN(tel ? 230 : 500, tel ? 690 : 500, k.bonjour, tag(tel ? 'Il cherche pour dire bonjour' : 'Il cherche, même pour dire bonjour', RG, 22), 'stamp') + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.voix - 0.4}" data-z="${k.astuce - 0.4}">`
      + IN(W / 2, tel ? 130 : 120, k.voix - 0.2, tag('Inutile de hausser la voix', VI, 27), 'pop')
      + IN(W / 2, tel ? 320 : 270, k.quand - 0.3, feuille(tel ? 420 : 580, 170, { c: VE, e: 5 }) + T(0, -30, tel ? 'Cherche quand la|question porte sur' : 'Cherche quand la question', { s: 30, f: INK, w: 900, max: tel ? 390 : 540 }) + (tel ? T(0, 44, 'une commande.', { s: 30, f: INK, w: 900 }) : T(0, 18, 'porte sur une commande.', { s: 30, f: INK, w: 900 })), 'drop')
      + IN(W / 2, tel ? 490 : 430, k.quand + 0.6, tag('Dis quand chercher, et pourquoi', VE, 24), 'stamp') + '</g>';
    const D = `<g data-fx="fade" data-a="${k.astuce - 0.3}" data-z="${k.garde - 0.4}">`
      + IN(W / 2, tel ? 120 : 104, k.astuce, tag(tel ? 'Commencer la réponse|à sa place' : 'Commencer la réponse à sa place', AM, 25), 'pop', { z: k.prefill - 0.2 })
      + IN(W / 2, tel ? 124 : 112, k.prefill - 0.1, terme('Prefill', 'le début de réponse, écrit d’avance', tel ? 400 : 440), 'stamp')
      + IN(W / 2, tel ? 340 : 290, k.astuce + 0.2, feuille(tel ? 420 : 560, 170) + T(tel ? -184 : -250, -42, 'Réponse :', { s: 22, f: VI, a: 'start', p: mono }) + T(tel ? -184 : -250, 14, '« Bonjour, votre colis…', { s: 28, f: INK, a: 'start', max: tel ? 370 : 500 }) + L(`M${tel ? -184 : -250} 40h${tel ? 368 : 500}`, '#b9a0b0', 3), 'rise')
      + IN(W / 2 + (tel ? 60 : 140), tel ? 414 : 372, k.erreur - 0.3, `<g transform="rotate(-10)">${R(-130, -40, 260, 80, '#ffe4e8', `rx="10" stroke="${RG}" stroke-width="7"`)}${T(0, 13, 'ERREUR 400', { s: 36, f: RG, w: 900 })}</g>`, 'stamp')
      + IN(W / 2, tel ? 520 : 450, k.refusent, tag(tel ? 'Les modèles récents|le refusent' : 'Les modèles récents le refusent', RG, 24), 'pop') + '</g>';
    const tresor = (t1, c, ic) => fiche(tel ? 420 : 240, tel ? 104 : 190, c) + G(tel ? -150 : 0, tel ? 8 : -22, ic) + T(tel ? 30 : 0, tel ? 14 : 64, t1, { s: 28, f: INK, w: 900 });
    const Eq = `<g data-fx="fade" data-a="${k.garde - 0.3}">`
      + IN(W / 2, tel ? 116 : 118, k.garde, tag(tel ? 'Garde ce que|toi seul sais' : 'Ne jette pas tout : garde ce que toi seul sais', VI, 26), 'pop')
      + [['Tes clients', TQ, k.clients, K(0, 30, 0.34, perso('client', 220))], ['Tes règles', AM, k.regles, F('M-30-34H30V36H-30Z', '#fff', ct(3)) + lignes(-20, -20, 40, 4, 13)], ['Tes raisons', VE, k.raisons, C(0, -4, 28, '#ffe27a', ct(3)) + R(-13, 24, 26, 14, U('chrome'), `rx="4" ${ct(2.5)}`) + L('M-40-22l-10-7M40-22l10-7', '#ffb03b', 5)]]
        .map(([t1, c, a, ic], i) => IN(tel ? 240 : 190 + i * 290, tel ? 260 + i * 130 : 320, a - 0.3, tresor(t1, c, ic), 'rise')).join('') + '</g>';
    return { html: A + B + Cq + D + Eq };
  };

  /* 14. À toi : deux cents dossiers sur le bureau, trois réponses possibles. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const col = tel ? 16 : 25, pas = tel ? 26 : 30, x0 = W / 2 - (col - 1) * pas / 2, y0 = tel ? 196 : 176;
    const dossiers = many(200, (i) => { const x = x0 + (i % col) * pas, y = y0 + Math.floor(i / col) * (tel ? 28 : 28); return `<g data-id="s${i}" data-x="${n(x)}" data-y="${y}" transform="translate(${n(x)} ${y})">${F('M-10-9H-2L1-6H10V10H-10Z', '#e8b860', `data-id="c${i}" ${ct(1.6)}`)}</g>`; });
    const opt = (i) => items[i], oy = (i) => (tel ? 292 + i * 108 : 258 + i * 82), ow = tel ? 444 : 700;
    const ticket = (i) => { const txt = opt(i).txt.replace(/^\d\.\s*/, ''); const deux = tel && txt.length > 28; const cut = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0];
      return IN(W / 2, oy(i), opt(i).a, fiche(ow, tel ? 92 : 68, [VI, BL, AM][i]) + C(-ow / 2 + 38, 6, 20, [VI, BL, AM][i], ct(3)) + T(-ow / 2 + 38, 14, String(i + 1), { s: 23 }) + T(6, deux ? 2 : 14, deux ? txt.slice(0, cut) + '|' + txt.slice(cut + 1) : txt, { s: tel ? 22 : 26, f: INK, max: ow - 150 }), 'gauche')
        + (opt(i).on != null ? IN(W / 2 + ow / 2 - 34, oy(i) + 4, opt(i).on, ok(27), 'stamp') : '') + (opt(i).mal != null ? IN(W / 2 + ow / 2 - 34, oy(i) + 4, opt(i).mal, ko(23), 'stamp') : ''); };
    const A = `<g data-fx="fade" data-a="0" data-z="${k.un - 0.5}">`
      + IN(W / 2, tel ? 120 : 112, k.toi, tag('À toi !', AM, 40), 'stamp', { z: k.deuxcents - 0.2 })
      + IN(W / 2, tel ? 114 : 112, k.deuxcents, tag('200 dossiers d’assurance résumés', VI, 24), 'pop')
      + `<g data-fx="fade" data-a="${k.deuxcents - 0.2}">${dossiers}</g>`
      + IN(tel ? 120 : 260, tel ? 588 : 440, k.parfaits - 0.2, tag('160 parfaits', VE, 26, { tf: VE }), 'stamp')
      + IN(tel ? 340 : 650, tel ? 588 : 440, k.quarante, tag(tel ? '40 ratés' : '40 sans avis de l’expert', RG, 26, { tf: RG }), 'stamp')
      + IN(tel ? 250 : 480, tel ? 668 : 496, k.provisoire - 0.6, tag(tel ? 'Montant provisoire donné|comme définitif' : 'Un montant provisoire donné comme définitif', RG, 22), 'rise') + '</g>';
    const B = `<g data-fx="fade" data-a="${k.un - 0.4}" data-z="${k.tentant - 0.4}">`
      + IN(W / 2, tel ? 144 : 130, k.un - 0.3, feuille(tel ? 444 : 700, tel ? 130 : 96, { c: VI }) + T(0, tel ? -18 : -8, tel ? '40 résumés sur 200 donnent un|montant provisoire pour définitif :' : '40 résumés sur 200 donnent un montant provisoire pour définitif :', { s: tel ? 22 : 23, f: INK, max: tel ? 420 : 670 }) + T(0, tel ? 42 : 28, 'l’expertise manquait.', { s: tel ? 22 : 23, f: INK }), 'drop')
      + [0, 1, 2].map(ticket).join('')
      + IN(W / 2, tel ? 630 : 500, k.trois + 0.8, tag('À toi de choisir…', AM, 24), 'pop', { z: k.reponse - 0.1 }) + '</g>';
    const Cq = `<g data-fx="fade" data-a="${k.tentant - 0.3}" data-z="${k.commun - 0.4}">`
      + IN(tel ? 240 : 250, tel ? 130 : 130, k.tentant, tag('Le formulaire est tentant…', BL, 22), 'pop')
      + IN(tel ? 240 : 250, tel ? 270 : 290, k.tentant + 0.3, feuille(tel ? 300 : 330, 170) + T(0, -38, 'montant :', { s: 22, f: VI, p: mono }) + R(-100, -14, 200, 62, '#fff', `rx="8" stroke="${VI}" stroke-width="3.5"`) + T(0, 30, 'provisoire', { s: 32, f: INK, w: 900 }), 'rise')
      + IN(tel ? 310 : 340, tel ? 336 : 370, k.range + 0.2, tag('rangé… et faux', RG, 24, { tf: RG }), 'stamp')
      + qui(tel ? 240 : 700, tel ? 690 : sol + 60, tel ? 190 : 270, k.puissant - 0.3, 'robot', '')
      + IN(tel ? 240 : 700, tel ? 460 : 150, k.puissant + 0.4, tag(tel ? 'Un modèle plus puissant|devinerait mieux. Il devinerait.' : 'Plus puissant : il devinerait mieux.|Il devinerait encore.', RG, 22), 'pop') + '</g>';
    const D = `<g data-fx="fade" data-a="${k.commun - 0.3}">`
      + IN(W / 2, tel ? 118 : 112, k.commun, tag(tel ? 'Les 40 échecs|ont un point commun' : 'Les 40 échecs ont un point commun', VI, 26), 'pop')
      + IN(W / 2, tel ? 310 : 260, k.limite - 0.2, feuille(tel ? 420 : 520, 220) + T(0, -72, 'Le prompt', { s: 22, f: GR }) + lignes(tel ? -180 : -220, -52, tel ? 360 : 440, 2, 18), 'rise')
      + IN(W / 2, tel ? 340 : 290, k.limite, trou(tel ? 360 : 440, 96, T(0, -4, 'le cas limite', { s: 30, f: '#ffe9a8', w: 900 }) + T(0, 30, 'que personne n’a écrit', { s: 22, f: '#f3eaff' })), 'stamp')
      + IN(tel ? 130 : 340, tel ? 520 : 452, k.rejoue - 0.2, tag('On rejoue les 40', RG, 22), 'gauche') + IN(tel ? 340 : 640, tel ? 590 : 452, k.bons - 0.2, tag('Et les 160', VE, 24), 'droite') + '</g>';
    return {
      html: A + B + Cq + D,
      tick(t, $) {
        const p = cl((t - k.parfaits) / 0.8), q = cl((t - k.quarante) / 0.8);
        for (let i = 0; i < 200; i++) { const c = $('c' + i); if (!c) continue; const rate = (i * 7) % 5 === 0; const f = rate ? (q * 200 > i ? '#e83e5c' : '#e8b860') : (p * 200 > i ? '#55c98a' : '#e8b860'); if (c.getAttribute('fill') !== f) c.setAttribute('fill', f); }
      },
    };
  };

  /* 15. À retenir : la même réponse trois jours de suite, et la règle en trois fiches. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const j = ['Lundi', 'Mardi', 'Mercredi'];
    const A = `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.4}">`
      + qui(tel ? 84 : 140, tel ? 704 : sol + 64, tel ? 150 : 240, k.client - 0.3, 'client', '')
      + IN(tel ? 100 : 150, tel ? 538 : 262, k.client, dit(tel ? 'Mon fromage est|en retard, je fais quoi ?' : 'Mon fromage|est en retard,|je fais quoi ?', 'g', tel ? 20 : 22, TQ), 'pop')
      + j.map((nom, i) => { const x = tel ? 240 : 390 + i * 200, y = tel ? 160 + i * 120 : 220, w = tel ? 400 : 184; return IN(x, y, k.jours - 0.2 + i * 0.35, fiche(w, tel ? 100 : 170, [AM, '#c0407a', VI][i]) + T(0, tel ? -8 : -40, nom, { s: 22, f: [AM, '#c0407a', VI][i], w: 900 }) + T(0, tel ? 28 : 8, tel ? 'Votre numéro de commande ?' : 'Votre numéro|de commande ?', { s: 22, f: INK, max: w - 20 }), 'drop') + IN(x + (tel ? 170 : 0), y + (tel ? -14 : 90), k.numero + i * 0.18, ok(25), 'stamp'); }).join('')
      + IN(tel ? 290 : 590, tel ? 520 : 390, k.numero + 0.3, tag('La même réponse', VE, 26), 'stamp') + '</g>';
    const regles = [['Cherche ce que tu|n’as pas dit', TQ, k.cherche, trou(100, 70, T(0, 14, '?', { s: 38, f: '#ff8a9a', w: 900 }))],
      ['Écris-le avec|sa raison', AM, k.ecris, F('M-30 36L-34 14 22-42 44-20-12 36Z', '#ffd257', ct(3)) + F('M-30 36L-34 14-12 36Z', '#f7c7a3', ct(3)) + L('M10-30l22 22', INK, 3)],
      ['Rejoue aussi|ce qui marchait', VE, k.rejoue, L('M-30-8a32 32 0 1 1 6 30', '#3cc4e0', 11) + F('M-46 6L-16 6-30 34Z', '#3cc4e0', ct(2.5)) + T(4, 12, '✓', { s: 34, f: VE })]];
    const B = `<g data-fx="fade" data-a="${k.retiens - 0.3}">`
      + IN(W / 2, tel ? 118 : 116, k.retiens - 0.1, terme('La règle', 'à retenir', 300), 'stamp')
      + regles.map(([txt, c, a, ic], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 262 + i * 142 : 320, w = tel ? 430 : 264, h = tel ? 124 : 220; return IN(x, y, a - 0.2, fiche(w, h, c) + G(tel ? -150 : 0, tel ? 8 : -36, ic) + T(tel ? 42 : 0, tel ? -2 : 52, txt, { s: tel ? 26 : 27, f: INK, w: 900, max: tel ? 290 : w - 22 }), 'rise'); }).join('') + '</g>';
    return { html: A + B };
  };

  /* 16. Trois fiches cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 128 : 108, 0.1, tag('Pour aller plus loin', AM, 34), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 30, cut = [...x.titre.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - x.titre.length / 2) - Math.abs(b - x.titre.length / 2))[0];
          return IN(W / 2, (tel ? 262 : 214) + i * (tel ? 132 : 98), x.a, `<a href="#/m/${x.vers}">${fiche(w, tel ? 112 : 82, [TQ, RG, AM][i])}${C(-w / 2 + 36, 6, 20, [TQ, RG, AM][i], ct(3))}${T(-w / 2 + 36, 15, '›', { s: 30 })}${T(26, tel ? -18 : -2, x.quoi, { s: 19, w: 600, f: GR, max: w - 96 })}${T(26, deux ? 10 : tel ? 22 : 28, deux ? x.titre.slice(0, cut) + '|' + x.titre.slice(cut + 1) : x.titre, { s: tel ? 22 : 25, f: INK, max: w - 96 })}</a>`, 'droite'); }).join('')
        + G(tel ? 250 : 480, SOL(tel) + (tel ? 106 : 88), K(0, 0, tel ? 0.55 : 0.5, machine())),
    };
  };

  /* Un voile en haut pour les titres des chapitres ; la lampe veille dans son coin. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="pq-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#150820" stop-opacity=".88"/><stop offset="1" stop-color="#150820" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#pq-voile)"/>` });
  /* D'un plan à l'autre, le retour du chariot : la feuille file à gauche, la suivante monte. */
  function passage({ p, W, H, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W * 1.05)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W * 1.05)} 0)`);
  }

  FM.films.prompts = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
