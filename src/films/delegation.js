/* « Déléguer », film « l'auto-école du soir » : la page coupée en deux (la table chaude de l'humain, le poste froid de Claude) devient une route au crépuscule,
   moitié ambre, moitié bleue. Claude est l'apprenti au volant, l'humain le moniteur à double pédale ; les idées sont des panneaux, des dossiers et des compteurs. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#dl-${id})`;
  const INK = '#160a14', PAP = '#fffaf0', CH = '#f0794a', FR = '#5fc8ff', HU = '#a97be8', VE = '#2faa6a', RG = '#e83e5c', JA = '#ffc24a', BO = '#8e5230', BL = '#2a66c0', NU = '#0f1c34';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="dl-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="dl-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('chaud', ['#2c1020', '#6e2a30', '#d06a42', '#ffc07a']) + lg('froid', ['#08112c', '#14305a', '#2a6a92', '#7fc4dc']) + lg('bois', ['#d29158', '#8e5230', '#52291a']) + lg('acier', ['#9fc0d6', '#466482', '#1c2c48']) + lg('or', ['#fff0ba', '#cf9a3c', '#6f4612'], 1, 0) + lg('pap', ['#fffaf0', '#e4d4bc']) + lg('route', ['#3a3448', '#1c1828']) + lg('ecran', ['#123a54', '#06142a']) + lg('auto', ['#ffb08a', '#f0794a', '#b34a28'])
    + halo('h-am', '#ffd59a', 0.7) + halo('h-bl', '#7fd8ff', 0.5);

  /* ---------- Les pièces ---------- */
  const lignes = (t) => String(t).split('|');
  const larg = (t, s) => Math.max(...lignes(t).map((x) => x.length)) * s * 0.55 + 34;
  /* Un panneau routier, centré. « | » passe à la ligne. */
  const panneau = (txt, c = BL, s = 22, o = {}) => { const li = lignes(txt), l = o.l || larg(txt, s), h = li.length * s * 1.18 + s * 0.85; return R(-l / 2 + 5, -h / 2 + 7, l, h, INK, 'rx="12" opacity=".4"') + R(-l / 2, -h / 2, l, h, c, `rx="12" stroke="${INK}" stroke-width="3"`) + R(-l / 2 + 5, -h / 2 + 5, l - 10, h - 10, 'none', `rx="8" stroke="${o.tf || '#fff'}" stroke-width="2" opacity=".85"`) + T(0, -h / 2 + s * 1.26, txt, { s, f: o.tf || '#fff', w: 850, max: l - 20 }); };
  /* Le même, planté sur son poteau : le pied en (0,0). */
  const borne = (txt, c, s = 22, hp = 60, o = {}) => { const h = lignes(txt).length * s * 1.18 + s * 0.85; return EL(0, 2, 26, 6, INK, 'opacity=".45"') + R(-5, -hp, 10, hp, U('acier'), ct(2.5)) + G(0, -hp - h / 2, panneau(txt, c, s, o)); };
  /* Une feuille : le dossier préparé, centré. */
  const feuille = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 8, w, h, INK, 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || U('pap'), `rx="10" stroke="${INK}" stroke-width="3"`) + (o.nu ? '' : R(-w / 2, -h / 2, w, 12, o.c || CH, 'rx="6"'));
  /* Le grand mot officiel, sur un panneau d'autoroute. */
  const terme = (mot, sous, l, s = 40, c = '#1f7a52') => { const li = lignes(sous), h = s + 38 + li.length * 26; return R(-l / 2 + 6, -h / 2 + 8, l, h, INK, 'rx="16" opacity=".4"') + R(-l / 2, -h / 2, l, h, c, `rx="16" stroke="${INK}" stroke-width="3.5"`) + R(-l / 2 + 7, -h / 2 + 7, l - 14, h - 14, 'none', 'rx="11" stroke="#fff" stroke-width="2.5"') + T(0, -h / 2 + s + 10, mot, { s, f: '#fff', w: 900, max: l - 40 }) + T(0, -h / 2 + s + 42, sous, { s: 20, f: '#fff4d8', w: 700, max: l - 36 }); };
  const mini = (i) => [-7, 5].map((y) => L(`M-14 ${y}h28`, '#8a7468', 3)).join('') + L('M-14 16h16', '#8a7468', 3) + (i === 'ok' ? G(10, 20, ok(11)) : i === 'ko' ? G(10, 20, ko(11)) : '');
  const dossier = (o = '', c = PAP) => R(-23, -29, 46, 58, c, `rx="5" ${ct(3)}`) + mini(o);
  /* Le tampon « VALIDÉ » tel qu'imprimé. */
  const cachet = (s = 24) => R(-s * 2.5, -s * 0.9, s * 5, s * 1.8, PAP, `rx="6" stroke="${VE}" stroke-width="4"`) + T(0, s * 0.36, 'VALIDÉ', { s, f: VE, w: 900 });
  const tampon = () => R(-26, -6, 52, 16, U('acier'), `rx="4" ${ct(3)}`) + R(-9, -38, 18, 34, U('bois'), ct(3)) + C(0, -44, 17, U('bois'), ct(3));
  /* Un personnage, les pieds en (0,0). */
  const qui = (x, y, h, a, who, o = {}) => IN(x, y, a, EL(0, 0, h * 0.24, 7, INK, 'opacity=".4"') + perso(who, h), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  const bulle = (txt, cote = 'g', s = 22, c = CH) => FM.bulle(txt, c, cote, s, { fond: PAP });
  const ampoule = (c) => C(0, 0, 11, c, ct(2.5)) + C(-3, -3, 3, '#fff', 'opacity=".8"');
  /* La voiture-école, de profil : le pied des roues en (0,0). L'apprenti (Claude) au volant, le moniteur à côté si « deux ». */
  const roue = (x) => C(x, -26, 27, INK) + C(x, -26, 14, U('acier'), ct(2)) + `<g data-amb="spin" data-m="320" data-p="1" data-ph="0" transform="">${L(`M-12 0h24M0-12v24`, '#33486a', 3)}</g>`;
  const roueA = (x) => G(x, -26, C(0, 0, 27, INK) + C(0, 0, 14, U('acier'), ct(2)) + `<g data-amb="spin" data-m="300" data-p="1">${L('M-12 0h24M0-12v24', '#33486a', 3)}</g>`);
  const auto = (o = {}) => EL(0, 0, 160, 11, INK, 'opacity=".45"')
    + (o.moniteur === false ? '' : G(-38, -34, perso(o.moniteur || 'expert', 148))) + (o.apprenti === false ? '' : G(48, -34, perso(o.apprenti || 'robot', 148)))
    + F('M-150-30Q-156-82-112-86L92-86Q150-74 152-44L150-26Q150-20 142-20H-142Q-150-20-150-30Z', U('auto'), ct(4)) + L('M-100-86L-84-150H62L96-86', INK, 9) + L('M-100-86L-84-150H62L96-86', '#ffd0b0', 4) + L('M-6-86V-40', INK, 2.5, 'opacity=".5"')
    + R(136, -66, 16, 14, '#fff2b0', `rx="5" ${ct(2.5)}`) + R(-152, -64, 10, 14, RG, `rx="3" ${ct(2)}`) + F('M-30-172h60l-9 22h-42z', JA, ct(3)) + C(0, -161, 8, 'none', `stroke="${INK}" stroke-width="2.5"`) + L('M-8-161h16M0-161v8', INK, 2.5) + roueA(-96) + roueA(98);

  /* ================= La route au crépuscule ================= */
  const SOL = (tel) => (tel ? 580 : 436);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), r = des(11), mi = W / 2;
    const etoiles = many(46, () => C(mi + r() * mi, 60 + r() * sol * 0.45, 0.8 + r() * 1.4, '#fff', `opacity="${(0.3 + r() * 0.5).toFixed(2)}"`));
    const maisons = (dx) => many(9, (i) => { const x = dx + i * 120 + (i % 3) * 14, h = 46 + ((i * 41) % 60); return R(x, sol - h, 84, h, '#4a1c2c', 'opacity=".9"') + F(`M${x - 8} ${sol - h}L${x + 42} ${sol - h - 28}L${x + 92} ${sol - h}Z`, '#6e2a30') + many(3, (j) => R(x + 12 + j * 22, sol - h + 14, 11, 14, JA, `opacity="${(i + j) % 3 ? 0.8 : 0.25}"`)); });
    const baies = (dx) => many(9, (i) => { const x = dx + i * 112, h = 70 + ((i * 53) % 80); return R(x, sol - h, 78, h, '#0c1f3c', `rx="4" opacity=".92"`) + many(Math.floor(h / 16), (j) => R(x + 10, sol - h + 10 + j * 15, 46, 4, '#3a6a92', 'rx="2"') + C(x + 66, sol - h + 12 + j * 15, 3, (i + j) % 3 ? FR : '#8ee6a8')); });
    return {
      html: R(-10, -10, mi + 60, H, U('chaud')) + F(`M${mi + 40} -10H${W + 10}V${H}H${mi - 40}Z`, U('froid')) + L(`M${mi + 40} -10L${mi - 40} ${sol}`, '#f0cf8a', 3, 'opacity=".45"') + etoiles
        + C(W * 0.16, sol - 60, 120, U('h-am')) + C(W * 0.84, sol - 90, 130, U('h-bl'))
        + `<svg x="0" y="0" width="${mi}" height="${H}" viewBox="0 0 ${mi} ${H}"><g data-id="v1">${maisons(-40)}</g></svg><svg x="${mi}" y="0" width="${mi}" height="${H}" viewBox="${mi} 0 ${mi} ${H}"><g data-id="v2">${baies(mi - 60)}</g></svg>`
        + R(-10, sol - 10, W + 20, 16, '#5a4a4a', ct(2.5)) + R(-10, sol + 4, W + 20, H - sol + 10, U('route')) + L(`M-10 ${sol + 8}H${W + 10}`, '#f3eadf', 3, 'opacity=".7"')
        + `<path data-id="pointilles" d="M-20 ${sol + (tel ? 92 : 68)}H${W + 20}" fill="none" stroke="${JA}" stroke-width="7" stroke-dasharray="46 38"/>`,
      tick(t, $, { k, p }) {
        const av = k ? k - 1 + E.io(p) : 0, d = av * 220 + t * 14;
        $('pointilles').style.strokeDashoffset = n(d * 2);
        $('v1').setAttribute('transform', `translate(${n(-((d * 0.25) % 360))} 0)`); $('v2').setAttribute('transform', `translate(${n(-((d * 0.25) % 336))} 0)`);
      },
    };
  }

  const plans = {};

  /* 1. Validé, validé, validé : le tampon qui tombe sans regarder. */
  plans['Validé, validé, validé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.audit - 0.3, z2 = k.calcul - 0.3, z3 = k.approuver - 0.3;
    const tx = tel ? 140 : 300, ty = tel ? 360 : 330;
    const table = R(-110, 0, 220, 20, U('bois'), `rx="6" ${ct(3)}`) + R(-96, 20, 16, sol - ty - 20, U('bois'), ct(3)) + R(80, 20, 16, sol - ty - 20, U('bois'), ct(3));
    const absurde = feuille(tel ? 300 : 330, 230, { c: RG }) + T(0, -66, 'Remboursé', { s: 30, f: INK, w: 900 }) + F('M-64 26h128l-20 56h-88z', '#b9445a', ct(3)) + EL(0, 26, 64, 13, '#ffd96b', ct(3)) + L('M-34 24C-40-40-10-6-4-46M14 24C30-20 46 0 40-34', '#ffd96b', 7) + R(-6, -50, 12, 12, '#d89048', ct(2)) + T(0, 104, 'son fromage faisait des fils', { s: 20, f: '#7a2a1a', max: 290 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + IN(tx, ty, 0.2, table, 'fade') + `<g data-id="tapis">${many(5, (i) => `<g data-id="d${i}">${dossier()}<g data-id="v${i}" opacity="0">${G(10, 18, ok(13))}</g></g>`)}</g>`
        + qui(tel ? 66 : 128, tel ? sol + 10 : sol, tel ? 130 : 190, k.valide, 'employe') + `<g data-id="tamp">${tampon()}</g>`
        + qui(tel ? 400 : 830, sol, tel ? 160 : 200, 0.3, 'robot') + IN(tel ? 380 : 750, tel ? 164 : 180, k.claude - 0.4, panneau(tel ? 'Claude propose' : 'Claude propose des remboursements', CH, tel ? 19 : 20), 'drop', { z: k.leon - 0.4 })
        + IN(tel ? 150 : 250, tel ? 106 : 120, k.valide, panneau('Une personne valide', HU, tel ? 19 : 22), 'drop', { z: k.humain - 0.4 })
        + qui(tel ? 260 : 640, sol, tel ? 150 : 180, k.leon - 0.7, 'leon') + IN(tel ? 270 : 640, sol - (tel ? 156 : 186), k.humain, bulle(tel ? 'Y a un humain|qui vérifie tout' : 'Y a un humain qui vérifie tout', 'g', tel ? 20 : 22, HU), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 110 : 100, k.audit - 0.1, panneau('Un audit trouve…', RG, 28), 'stamp')
        + IN(tel ? 240 : 400, tel ? 320 : 270, k.fromage - 0.2, absurde, 'rise') + IN(tel ? 340 : 516, tel ? 240 : 190, k.tous, K(0, 0, 1.1, `<g transform="rotate(-14)">${cachet()}</g>`), 'stamp')
        + IN(tel ? 240 : 720, tel ? 500 : 270, k.tous + 0.1, panneau('Tous validés', VE, 30), 'stamp') + IN(tel ? 110 : 180, tel ? 196 : 240, k.audit + 0.3, `<g>${C(0, 0, 44, '#bfe4ff', `fill-opacity=".3" stroke="${INK}" stroke-width="11"`)}${C(0, 0, 44, 'none', 'stroke="#eaf6ff" stroke-width="5"')}${L('M32 32L66 66', INK, 18)}${L('M32 32L66 66', CH, 10)}</g>`, 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z2}" data-z="${z3}">` + IN(W / 2, tel ? 94 : 92, k.calcul - 0.1, panneau('Virginie fait le calcul', HU, 26), 'pop', { z: k.personne - 0.3 })
        + qui(tel ? 390 : 850, sol, tel ? 150 : 210, k.calcul, 'virginie', { fx: 'droite' })
        + IN(tel ? 240 : 250, tel ? 190 : 200, k.demandes - 0.2, feuille(tel ? 240 : 260, 120) + T(0, 4, '2 000', { s: 50, f: INK, w: 900 }) + T(0, 40, 'demandes par jour', { s: 20, f: '#7a4a3a' }), 'gauche', { z: k.personne - 0.3 })
        + IN(tel ? 150 : 550, tel ? 330 : 200, k.trois - 0.2, feuille(tel ? 240 : 260, 120, { c: HU }) + [0, 1, 2].map((i) => G((i - 1) * 56, 30, K(0, 0, 0.52, perso('employe', 130)))).join('') + T(0, 50, '3 personnes', { s: 20, f: INK }), 'drop', { z: k.personne - 0.3 })
        + IN(tel ? 240 : 400, tel ? 476 : 340, k.secondes - 0.2, C(0, 0, 66, U('pap'), ct(5)) + `<g data-id="sec">${L('M0 0V-52', RG, 6)}</g>` + C(0, 0, 7, INK) + T(0, 36, '40 s', { s: 26, f: INK, w: 900 }), 'pop', { z: k.personne - 0.3 })
        + IN(tel ? 240 : 400, tel ? 140 : 100, k.personne - 0.1, panneau('Personne ne vérifiait', RG, 32), 'stamp')
        + `<g data-fx="fade" data-a="${k.cliquait - 0.4}">${IN(tel ? 190 : 400, tel ? 330 : 270, k.cliquait - 0.4, R(-150, -56, 300, 112, U('ecran'), `rx="14" ${ct(4)}`) + `<g data-id="bouton">${R(-100, -28, 200, 56, VE, `rx="12" ${ct(3)}`)}${T(0, 10, 'Approuver', { s: 28 })}</g>`, 'pop')}<g data-id="souris">${F('M0 0v44l11-10 8 20 12-5-9-19h15z', '#fff', ct(3))}</g>${IN(tel ? 190 : 400, tel ? 440 : 374, k.cliquait, `<g data-id="nb">${T(0, 0, '× 1', { s: 38, f: '#fff', w: 900 })}</g>`, 'fade')}</g></g>`
        + `<g data-fx="fade" data-a="${z3}">` + qui(tel ? 340 : 850, sol, tel ? 150 : 200, z3 + 0.1, 'employe') + IN(W / 2, tel ? 150 : 110, k.approuver, panneau(tel ? 'Approuver la machine|sans regarder' : 'Approuver la machine sans regarder', NU, tel ? 24 : 28), 'pop')
        + IN(W / 2, tel ? 300 : 250, k.biais - 0.3, terme('Automation bias', 'le biais d’automatisation', tel ? 400 : 480, tel ? 44 : 52, '#a8243e'), 'stamp') + IN(tel ? 130 : 270, tel ? 470 : 380, z3 + 0.2, K(0, 0, 1.4, dossier('ok')), 'rise') + '</g>',
      tick(t, $) {
        const rythme = tel ? 1 : 1.1;
        for (let i = 0; i < 5; i++) { const d = $('d' + i); if (!d) continue; const p = (t / 4 * rythme + i / 5) % 1; const x = lerp(tel ? 370 : 760, tel ? 40 : 180, p); d.setAttribute('transform', `translate(${n(x)} ${n(ty - 30)})`); d.style.opacity = t > k.claude - 0.5 && p < 0.96 ? 1 : 0; $('v' + i).setAttribute('opacity', x < tx ? 1 : 0); }
        const m = $('tamp'); if (m) { const q = (t * 5 * rythme / 4 + 0.9) % 1; m.setAttribute('transform', `translate(${tx} ${n(ty - 70 - Math.abs(Math.sin(q * Math.PI)) * 40)})`); m.style.opacity = t > k.valide - 0.4 ? 1 : 0; }
        const s = $('sec'); if (s) s.setAttribute('transform', `rotate(${n(cl((t - k.secondes) / 1.6) * 240)})`);
        const c = Math.max(0, t - k.cliquait + 0.3), q = (c * 4) % 1, so = $('souris'); if (so) so.setAttribute('transform', `translate(${n((tel ? 190 : 400) + 40)} ${n((tel ? 330 : 270) + (q < 0.4 ? 0 : 14))})`);
        const b = $('bouton'); if (b) b.setAttribute('transform', `scale(${c > 0 && q < 0.4 ? 0.9 : 1})`);
        const nb = $('nb'); if (nb) nb.firstChild.textContent = '× ' + Math.max(1, Math.floor(c * 4));
      },
    };
  };

  /* 2. Quel trajet ? Le parking, l'autoroute, puis l'itinéraire découpé en quatre étapes. */
  plans['Quel trajet ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.apprenti - 0.4, z2 = k.decoupe - 0.3;
    const parking = R(-110, -160, 220, 160, '#1d4a68', `rx="14" ${ct(3)}`) + many(4, (i) => L(`M${-80 + i * 54} -60v56`, '#fff', 5)) + R(-26, -142, 52, 52, BL, `rx="8" ${ct(3)}`) + T(0, -102, 'P', { s: 40, w: 900 });
    const neige = R(-110, -160, 220, 160, '#2a3450', `rx="14" ${ct(3)}`) + F('M-40-150h80l56 148h-192z', '#46506c', ct(3)) + L('M0-140v26M0-92v34M0-34v32', '#fff', 6) + many(30, (i) => AMB('bob', 6, 1.4 + (i % 4) * 0.3, C(-100 + ((i * 67) % 200), -148 + ((i * 41) % 138), 2 + (i % 3), '#fff'), i * 0.13));
    const et = [
      [k.lire, 'Lire, répondre', 'Claude', CH, K(0, 26, 0.44, perso('robot', 150)), k.bien],
      [k.delai, 'Vérifier le délai', 'le code', VE, T(0, -6, '</>', { s: 34, f: '#123a54', w: 900 }) + T(0, 26, 'date − date', { s: 19, f: '#123a54' }), k.code],
      [k.photo, 'Photo floue', 'Claude + humain', HU, `<g opacity=".55">${EL(-2, 6, 34, 20, '#a0622c')}${EL(4, 2, 30, 18, '#d89048')}</g>` + EL(8, 10, 20, 12, '#3a2018', 'opacity=".7"') + T(22, -10, '?', { s: 30, f: HU, w: 900 }), k.tranche],
      [k.argent, 'Verser l’argent', 'un plafond', JA, G(-10, 4, piece(22)) + R(16, -30, 12, 58, RG, ct(2.5)), k.plafond],
    ];
    const pos = (i) => (tel ? [240, 140 + i * 102] : [138 + i * 228, 256]);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + qui(tel ? 390 : 780, sol, tel ? 190 : 230, 0.1, 'virginie', { fx: 'droite' }) + IN(tel ? 370 : 750, sol - (tel ? 200 : 210), k.virginie + 0.2, bulle(tel ? 'Les remboursements,|Claude peut s’en|occuper, ou pas ?' : 'Les remboursements, Claude peut|s’en occuper, ou pas ?', 'd', tel ? 20 : 24, HU), 'pop')
        + qui(tel ? 100 : 190, sol, tel ? 150 : 200, 0.2, 'robot') + IN(W / 2, tel ? 120 : 100, k.mauvaise - 0.1, panneau('La question est mauvaise', RG, tel ? 26 : 32), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 90 : 96, k.trajet - 0.3, panneau(tel ? 'Ça dépend du trajet' : 'Un apprenti peut-il conduire ? Ça dépend du trajet', BL, tel ? 24 : 26), 'stamp')
        + IN(tel ? 130 : 260, tel ? 320 : 320, k.parking - 0.4, parking, 'rise') + IN(tel ? 130 : 260, tel ? 354 : 356, k.parking, T(0, 0, 'le parking', { s: 24 }), 'fade') + IN(tel ? 214 : 350, tel ? 170 : 170, k.parking + 0.5, ok(30), 'stamp')
        + IN(tel ? 350 : 700, tel ? 320 : 320, k.autoroute - 0.3, neige, 'rise') + IN(tel ? 350 : 700, tel ? 354 : 356, k.autoroute, T(0, 0, tel ? 'autoroute, neige' : 'l’autoroute sous la neige', { s: tel ? 20 : 24 }), 'fade') + IN(tel ? 434 : 800, tel ? 170 : 170, k.autoroute + 0.9, ko(30), 'stamp')
        + IN(tel ? 240 : 480, sol + (tel ? 44 : 38), z1 + 0.1, K(0, 0, tel ? 0.86 : 0.8, auto()), 'gauche') + '</g>'
        + `<g data-fx="fade" data-a="${z2}">` + IN(W / 2, tel ? 78 : 94, k.decoupe, panneau('Virginie découpe', HU, 26), 'pop', { z: k.metier - 0.3 })
        + DRAW(tel ? 'M52 140V446' : 'M138 256H822', '#f3eadf', 6, k.decoupe + 0.4, 1.4, 'stroke-opacity=".8"')
        + et.map(([a, titre, sou, c, ico, b], i) => { const [x, y] = pos(i); return tel ? IN(x, y, a - 0.3, feuille(450, 92, { nu: true }) + R(-225, -46, 12, 92, c, 'rx="5"') + G(-160, -2, ico) + T(40, -8, titre, { s: 26, f: INK, w: 900, max: 280 }) + IN(40, 24, b - 0.2, panneau(sou, c === JA ? '#b07810' : c, 19), 'stamp'), 'gauche')
          : IN(x, y, a - 0.3, feuille(206, 210, { c }) + G(0, -40, ico) + T(0, 30, titre, { s: 23, f: INK, w: 900, max: 188 }) + IN(0, 70, b - 0.2, panneau(sou, c === JA ? '#b07810' : c, 19, { l: 190 }), 'stamp') + C(0, -105, 17, c, ct(3)) + T(0, -98, String(i + 1), { s: 19 }), 'drop'); }).join('')
        + IN(tel ? 240 : 480, tel ? 540 : 120 + 272, k.avis - 0.2, panneau(tel ? 'Claude donne son avis,|une personne tranche' : 'Claude donne son avis, une personne tranche', HU, 19), 'pop', { z: k.argent - 0.3 })
        + qui(tel ? 240 : 480, sol + (tel ? 130 : 60), tel ? 120 : 110, k.metier - 0.2, 'virginie') + IN(W / 2, tel ? 560 : 120, k.etape - 0.5, panneau(tel ? 'On délègue une étape,|pas un métier' : 'On délègue une étape, pas un métier', NU, tel ? 24 : 30, { tf: '#fff3cc' }), 'stamp') + '</g>',
    };
  };

  /* 3. La double pédale. */
  plans['La double pédale'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.brouillon - 0.4, z2 = k.pedale - 0.4, z3 = k.cout - 0.4, z4 = k.derniere - 0.4, z5 = k.fie - 0.4;
    const demitour = C(0, 0, 100, BL, ct(5)) + C(0, 0, 88, 'none', 'stroke="#fff" stroke-width="4"') + L('M34 52V-8a32 32 0 0 0-64 0v26', '#fff', 20) + F('M-56 12h52l-26 36z', '#fff');
    const env = (c = PAP) => R(-48, -32, 96, 64, c, `rx="6" ${ct(3)}`) + L('M-46-29L0 6 46-29', INK, 3);
    const pedale = (c) => R(-7, -96, 14, 74, U('acier'), ct(3)) + R(-34, -26, 68, 40, c, `rx="10" ${ct(3.5)}`) + many(3, (i) => L(`M-22 ${-14 + i * 10}h44`, INK, 3, 'opacity=".5"'));
    const carte = (x, y, a, titre, sou, ico, c, z) => IN(x, y, a, feuille(tel ? 440 : 280, tel ? 140 : 260, { c }) + G(tel ? -160 : 0, tel ? 6 : -40, ico) + T(tel ? 50 : 0, tel ? -10 : 56, titre, { s: 26, f: INK, w: 900, max: tel ? 300 : 250 }) + T(tel ? 50 : 0, tel ? 28 : 94, sou, { s: 20, f: '#6a3c3a', max: tel ? 300 : 250 }), tel ? 'gauche' : 'rise', { z });
    const pos = (i) => (tel ? [240, 170 + i * 160] : [176 + i * 304, 270]);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + IN(W / 2, tel ? 110 : 106, k.question - 0.2, panneau('La première question', NU, 28), 'pop') + IN(W / 2, tel ? 300 : 260, k.arriere - 1.2, demitour, 'pop') + IN(W / 2, tel ? 470 : 400, k.arriere - 0.3, panneau(tel ? 'Peut-on revenir|en arrière ?' : 'Peut-on revenir en arrière ?', BL, 30), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 96 : 96, k.brouillon - 0.2, panneau('Revenir en arrière ?', BL, 24), 'pop', { z: k.fabrique - 0.3 })
        + IN(tel ? 120 : 260, tel ? 240 : 230, k.brouillon - 0.2, feuille(140, 110) + L('M-46-14h80M-46 6h60M-46 26h70', '#8a7468', 5) + L('M30 40L68-10', INK, 12) + L('M30 40L68-10', JA, 7), 'rise', { z: k.fabrique - 0.3 }) + IN(tel ? 120 : 260, tel ? 340 : 330, k.brouillon, panneau('Brouillon : oui', VE, 22), 'stamp', { z: k.fabrique - 0.3 })
        + `<g data-fx="fade" data-a="${k.mail - 0.2}" data-z="${k.fabrique - 0.3}"><g data-id="parti">${env()}</g></g>` + IN(tel ? 360 : 700, tel ? 340 : 330, k.mail + 0.5, panneau('Mail parti : non', RG, 22), 'stamp', { z: k.fabrique - 0.3 })
        + IN(W / 2, tel ? 96 : 100, k.fabrique - 0.1, panneau('Mais ça se fabrique', NU, 28, { tf: '#fff3cc' }), 'stamp')
        + IN(tel ? 150 : 330, tel ? 270 : 250, k.attend - 0.5, env() + G(52, 30, ampoule(JA)), 'gauche') + IN(tel ? 340 : 590, tel ? 270 : 240, k.attend - 0.2, feuille(190, 150, { c: JA }) + `<g data-id="min">${T(0, 12, '10:00', { s: 50, f: INK, w: 900 })}</g>` + T(0, 50, 'avant de partir', { s: 20, f: '#6a3c3a' }), 'pop')
        + IN(tel ? 240 : 480, tel ? 430 : 372, k.arreter - 0.5, panneau('On peut encore l’arrêter', VE, 26), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z2}" data-z="${z3}">` + IN(W / 2, tel ? 100 : 96, k.pedale - 0.1, panneau('La double pédale de l’auto-école', NU, tel ? 22 : 28), 'stamp')
        + IN(tel ? 130 : 260, tel ? 300 : 260, k.pedale, pedale(CH), 'drop') + IN(tel ? 240 : 370, tel ? 300 : 260, k.pedale + 0.3, pedale(HU), 'drop') + IN(tel ? 185 : 315, tel ? 360 : 330, k.pedale + 0.5, T(0, 0, 'freiner à deux', { s: 22 }), 'fade')
        + qui(tel ? 390 : 730, sol, tel ? 160 : 230, k.moniteur - 0.8, 'expert', { fx: 'droite' }) + IN(tel ? 240 : 640, tel ? 454 : 190, k.moniteur - 0.5, panneau(tel ? 'Moins chère qu’un|moniteur à vie' : 'Moins chère qu’un moniteur à vie', VE, 24), 'pop')
        + IN(tel ? 160 : 430, sol + 40, z2 + 0.1, K(0, 0, tel ? 0.8 : 0.72, auto()), 'gauche') + '</g>'
        + `<g data-fx="fade" data-a="${z3}" data-z="${z4}">`
        + carte(...pos(0), k.cout - 0.2, 'L’erreur', 'son prix', G(-16, 0, piece(30)) + G(22, 10, piece(30)), RG)
        + IN(...(tel ? [390, 128] : [176, 178]), k.voit - 0.2, EL(0, 0, 34, 20, '#fff', ct(3)) + C(0, 0, 11, BL, ct(2)) + C(0, 0, 4, INK), 'pop') + IN(...(tel ? [290, 228] : [176, 438]), k.voit, panneau('la voit-on vite ?', NU, 20), 'pop')
        + carte(...pos(1), k.souvent - 0.3, 'La fréquence', '2 fois par an ?', R(-42, -40, 84, 84, U('pap'), `rx="8" ${ct(3)}`) + R(-42, -40, 84, 22, HU, 'rx="6"') + T(0, 24, '2/an', { s: 26, f: INK, w: 900 }), HU)
        + IN(...(tel ? [290, 390] : [480, 420]), k.exemples - 0.4, panneau('jamais assez d’exemples', RG, 20), 'stamp')
        + IN(...(tel ? [240, 570] : [784, 270]), z3 + 0.6, `<g opacity=".28">${feuille(tel ? 440 : 280, tel ? 140 : 260)}</g>`, 'fade') + IN(...(tel ? [240, 570] : [784, 270]), z3 + 0.8, T(0, 20, '?', { s: 60, f: '#fff', w: 900 }), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z4}" data-z="${z5}">` + IN(W / 2, tel ? 96 : 96, k.derniere - 0.1, panneau('La dernière question ne se négocie pas', RG, tel ? 20 : 26), 'stamp')
        + IN(W / 2, tel ? 190 : 176, k.repond - 0.2, terme('Qui répond ?', 'de la décision', tel ? 320 : 360, 40, NU), 'pop') + qui(tel ? 140 : 320, sol, tel ? 230 : 240, k.repond, 'juge')
        + IN(tel ? 340 : 640, tel ? 330 : 290, k.loi - 0.2, feuille(tel ? 220 : 280, 120, { c: HU }) + T(0, -4, 'La loi exige', { s: 26, f: INK, w: 900 }) + T(0, 34, 'une personne', { s: 26, f: INK, w: 900 }), 'droite')
        + qui(tel ? 380 : 870, sol, tel ? 150 : 170, k.parfait - 0.2, 'robot') + IN(tel ? 350 : 700, tel ? 460 : 400, k.parfait + 0.4, panneau(tel ? 'même parfait :|pas assez' : 'même parfait, ça ne suffit pas', RG, 20), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z5}">` + qui(tel ? 150 : 300, sol, tel ? 200 : 240, z5 + 0.1, 'robot') + IN(tel ? 170 : 330, sol - (tel ? 206 : 246), k.fie + 0.5, bulle('Sûr à 90 % !', 'g', 28), 'pop') + IN(tel ? 280 : 450, sol - (tel ? 256 : 292), k.quatrevingt, ko(34), 'stamp')
        + IN(W / 2, tel ? 120 : 88, k.quatrevingt, panneau(tel ? 'Sûr de lui ≠ prouvé' : 'Se dire sûr n’est pas une preuve', RG, 28), 'stamp')
        + IN(tel ? 240 : 670, tel ? 220 : 260, k.confiant - 0.2, panneau(tel ? 'Apprenti confiant ≠|bon conducteur' : 'Un apprenti confiant n’est pas|forcément un bon conducteur', NU, tel ? 22 : 24, { tf: '#fff3cc' }), 'pop') + '</g>',
      tick(t, $) {
        const p = $('parti'); if (p) { const q = pr(t, k.mail + 0.1, 1.1, E.in); p.setAttribute('transform', `translate(${n(lerp(tel ? 360 : 700, W + 120, q))} ${n((tel ? 240 : 230) - q * 100)}) rotate(${n(-q * 18)})`); }
        const m = $('min'); if (m) { const s = Math.max(0, 600 - Math.floor(Math.max(0, t - k.attend) * 14)); m.firstChild.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
      },
    };
  };

  /* 4. Conduire à deux : quatre façons de partager le volant. */
  plans['Conduire à deux'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z1 = k.propose - 0.3, z2 = k.relire - 0.5;
    const modes = [
      { a: k.propose, fin: k.exceptions - 0.3, t: 'Claude propose, la personne décide', c: CH, si: 'si elle a vraiment le temps', b: k.temps },
      { a: k.exceptions - 2.1, fin: k.echantillon - 0.9, t: 'Claude agit, elle voit les exceptions', c: BL, si: 'si le code sait les repérer', b: k.reperer },
      { a: k.echantillon - 1.6, fin: k.humain - 0.5, t: 'Claude agit, elle relit un échantillon', c: HU, si: 'si on peut corriger après coup', b: k.corriger },
      { a: k.humain - 0.3, fin: z2, t: 'La personne agit, Claude prévient', c: VE, si: '« attention, il manque une clause »', b: k.clause - 0.6 },
    ];
    const cy = tel ? 300 : 282, dx = (i) => (tel ? 70 + (i % 6) * 68 : 250 + (i % 6) * 92);
    const file6 = (marque) => many(6, (i) => G(dx(i), cy, K(0, 0, tel ? 1.1 : 1.3, marque(i))));
    const scenes = [
      G(tel ? 130 : 300, cy + 20, K(0, 0, 1.5, dossier())) + L(`M${tel ? 190 : 380} ${cy + 20}h${tel ? 60 : 130}`, '#fff', 8, 'stroke-dasharray="10 10"') + G(tel ? 340 : 660, cy + (tel ? 110 : 150), perso('employe', tel ? 190 : 230)) + IN(tel ? 240 : 450, cy - 60, k.propose + 1.2, panneau('Oui ? Non ?', HU, 26), 'pop'),
      file6((i) => (i === 3 ? '' : dossier('ok'))) + `<g data-id="exc">${G(dx(3), cy, K(0, 0, tel ? 1.2 : 1.4, dossier('ko', '#ffc0c8')))}</g>` + G(tel ? 390 : 860, sol, perso('employe', tel ? 130 : 180)),
      file6((i) => dossier('ok')) + `<g data-id="loupe">${C(0, 0, 44, '#bfe4ff', `fill-opacity=".3" stroke="${INK}" stroke-width="11"`)}${C(0, 0, 44, 'none', 'stroke="#eaf6ff" stroke-width="5"')}${L('M32 32L62 62', INK, 17)}${L('M32 32L62 62', CH, 9)}</g>`,
      G(tel ? 140 : 300, sol, perso('employe', tel ? 220 : 240)) + G(tel ? 370 : 700, sol, perso('robot', tel ? 160 : 190)) + IN(tel ? 250 : 480, cy + (tel ? -30 : 16), k.clause - 0.6, feuille(tel ? 150 : 180, 120) + L('M-50-22h100M-50-2h100', '#8a7468', 6) + R(-52, 16, 104, 24, 'none', `rx="5" stroke="${RG}" stroke-width="4" stroke-dasharray="9 7"`), 'pop'),
    ];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z1}">` + IN(W / 2, tel ? 130 : 110, k.entre, panneau('Rouler à deux', NU, 32), 'pop') + IN(W / 2, tel ? 230 : 200, k.facons - 0.4, panneau(tel ? 'plusieurs façons' : 'plusieurs façons de partager le volant', BL, 26), 'pop')
        + IN(W / 2, sol + 40, 0.3, K(0, 0, tel ? 1.15 : 1.25, auto()), 'gauche') + '</g>'
        + modes.map((m, i) => { const a = i ? modes[i - 1].fin : z1; return `<g data-fx="fade" data-a="${a}" data-z="${m.fin - 0.35}">` + IN(W / 2, tel ? 92 : 100, a + 0.1, panneau(tel ? m.t.replace(', ', ',|') : m.t, m.c, tel ? 22 : 28), 'drop')
          + many(4, (j) => G(W / 2 - 60 + j * 40, tel ? 148 : 154, C(0, 0, 10, j === i ? '#fff' : 'none', 'stroke="#fff" stroke-width="3"'))) + scenes[i] + IN(W / 2, tel ? (i === 0 ? 170 : i === 3 ? 206 : 430) : (i === 3 ? 196 : 396), m.b - 0.2, panneau(m.si, NU, tel ? 19 : 22, { tf: '#fff3cc' }), 'stamp') + '</g>'; }).join('')
        + `<g data-fx="fade" data-a="${z2}">` + IN(W / 2, tel ? 96 : 96, k.relire - 0.1, panneau('Relire a un prix', RG, 30), 'stamp', { z: k.source - 0.6 })
        + `<g data-fx="fade" data-a="0" data-z="${k.source - 0.6}">` + ['Faire', 'Relire'].map((nom, i) => IN(tel ? 130 + i * 220 : 320 + i * 320, tel ? 300 : 270, k.relire + i * 0.4, C(0, 0, 86, U('pap'), ct(6)) + `<g data-id="ch${i}">${L('M0 0V-66', i ? HU : CH, 8)}</g>` + C(0, 0, 9, INK) + T(0, 130, nom, { s: 28 }), 'pop')).join('')
        + IN(W / 2, tel ? 520 : 150 + 20, k.gagne - 0.4, panneau(tel ? 'Aussi long ?|Rien de gagné' : 'Aussi long que faire ? Rien de gagné', RG, 24), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.source - 0.6}">` + IN(W / 2, tel ? 96 : 96, k.source - 0.4, panneau(tel ? 'Le long : retrouver|la source' : 'Ce qui est long : retrouver la source', NU, tel ? 24 : 28), 'pop')
        + IN(tel ? 240 : 270, tel ? 250 : 290, k.source - 0.2, feuille(tel ? 380 : 360, tel ? 190 : 240) + T(0, -54, 'La réponse', { s: 26, f: INK, w: 900 }) + L('M-130-20h260M-130 8h220M-130 36h250', '#8a7468', 7) + R(-134, -4, 230, 24, JA, 'opacity=".45"'), 'gauche')
        + IN(tel ? 240 : 690, tel ? 470 : 290, k.cote - 0.6, feuille(tel ? 380 : 360, tel ? 190 : 240, { c: BL }) + T(0, -54, 'La source', { s: 26, f: INK, w: 900 }) + L('M-130-20h240M-130 8h260M-130 36h200', '#8a7468', 7) + R(-134, -4, 270, 24, JA, 'opacity=".45"'), 'droite')
        + IN(tel ? 240 : 480, tel ? 360 : 296, k.cote, DRAW(tel ? 'M0-26V26' : 'M-36 0H36', JA, 9, k.cote, 0.4) + C(0, 0, 13, JA, ct(3)), 'pop') + IN(W / 2, tel ? 620 : 150 + 20, k.cote, panneau('juste à côté', VE, 24), 'stamp') + '</g></g>',
      tick(t, $) {
        const e = $('exc'); if (e) { const p = pr(t, k.reperer - 2.2, 1, E.io); e.setAttribute('transform', `translate(${n(p * (tel ? 70 : 220))} ${n(p * (tel ? 190 : 100))})`); }
        const l = $('loupe'); if (l) { const i = Math.floor(Math.max(0, t - k.echantillon) * 0.9) % 3, q = cl(((Math.max(0, t - k.echantillon) * 0.9) % 1) * 3); const s = [1, 4, 2]; l.setAttribute('transform', `translate(${n(lerp(dx(s[(i + 2) % 3]), dx(s[i]), E.io(q)))} ${n(cy - 4)})`); }
        for (let i = 0; i < 2; i++) { const c = $('ch' + i); if (c) c.setAttribute('transform', `rotate(${n(cl((t - k.relire - 0.6) / Math.max(1, k.autant - k.relire)) * 300)})`); }
      },
    };
  };

  /* 5. La feuille de route : une seule page, quatre étapes. */
  plans['La feuille de route'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z0 = k.prompt - 0.4, z1 = k.nom - 0.5, z2 = k.fait - 1.6;
    const etape = (txt, c, w = 160) => feuille(w, 76, { c }) + T(0, 14, txt, { s: 24, f: INK, w: 900, max: w - 16 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z0}">` + IN(W / 2, tel ? 96 : 96, k.page - 0.3, panneau(tel ? 'Le trajet,|sur une seule page' : 'Le trajet, sur une seule page', BL, 26), 'pop')
        + qui(tel ? 90 : 90, tel ? sol + 10 : sol, tel ? 130 : 170, k.refont - 0.4, 'albert') + qui(tel ? 390 : 880, tel ? sol + 10 : sol, tel ? 140 : 180, k.refont, 'virginie')
        + IN(W / 2, tel ? 350 : 280, k.refont, R(-(tel ? 220 : 330), -150, tel ? 440 : 660, 300, U('pap'), `rx="12" ${ct(4)}`) + L(`M${tel ? -70 : -110}-148V148M${tel ? 70 : 110}-148V148`, '#c9b59a', 3, 'opacity=".7"'), 'pop')
        + IN(tel ? 240 : 270, tel ? 250 : 270, k.defaut - 0.3, `<g data-id="decider">${etape('Décider', HU, 150)}</g>`, 'pop') + IN(tel ? 240 : 270, tel ? 250 : 270, k.defaut - 0.3, `<g data-id="payer">${etape('Payer', VE, 150)}</g>`, 'pop')
        + IN(tel ? 240 : 380, tel ? 200 : 180, k.separent - 0.5, panneau('on les sépare', RG, 20), 'stamp', { z: k.verse - 0.2 })
        + IN(tel ? 240 : 480, tel ? 350 : 270, k.verse - 0.2, R(-62, -40, 124, 80, RG, `rx="10" ${ct(3.5)}`) + T(0, -2, '100 €', { s: 34 }) + T(0, 28, 'dans le code', { s: 19 }), 'drop')
        + IN(tel ? 240 : 690, tel ? 420 : 180, k.cent, panneau(tel ? '≤ 100 € : le code verse' : '≤ 100 € : le code verse seul', VE, 20), 'pop', { z: k.refuse - 0.2 })
        + IN(tel ? 240 : 690, tel ? 476 : 380, k.refuse, panneau('au-dessus : refus', RG, 22), 'stamp') + qui(tel ? 240 : 760, tel ? 566 : 420, tel ? 66 : 90, k.decide - 0.4, 'employe') + '</g>'
        + `<g data-fx="fade" data-a="${z0}" data-z="${z1}">` + IN(tel ? 240 : 250, tel ? 220 : 270, k.prompt - 0.1, feuille(tel ? 400 : 380, 190, { c: JA }) + T(0, -46, 'dans le prompt', { s: 20, f: '#7a4a1a' }) + T(0, -4, '« ne dépasse jamais|100 € »', { s: 30, f: INK, w: 900, max: 340 }), 'gauche')
        + IN(tel ? 240 : 250, tel ? 350 : 400, k.promesse - 0.2, panneau('une promesse', '#b07810', 28), 'stamp')
        + IN(tel ? 240 : 690, tel ? 500 : 300, k.outil - 0.3, many(5, (r) => many(4, (c) => R(-150 + c * 76 + (r % 2) * 38 - 19, -100 + r * 38, 72, 34, r % 2 ? '#c0603c' : '#a84c30', ct(2.5)))) + G(0, -4, panneau('l’outil refuse 101 €', NU, tel ? 22 : 24)), 'rise')
        + `<g data-fx="fade" data-a="${k.outil}" data-z="${k.mur + 2}"><g data-id="billet">${R(-34, -20, 68, 40, '#9fe0a8', `rx="5" ${ct(3)}`)}${T(0, 8, '101 €', { s: 20, f: INK })}</g></g>`
        + IN(tel ? 420 : 690, tel ? 400 : 150, k.mur - 0.1, panneau('un mur', RG, 32), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 88 : 96, k.nom - 0.3, panneau('Un nom à chaque étape', HU, 26), 'pop', { z: k.main - 0.3 })
        + ['Lire', 'Décider', 'Payer'].map((x, i) => { const px = tel ? 90 + i * 150 : 220 + i * 260, py = tel ? 220 : 230; return IN(px, py, k.nom - 0.4 + i * 0.12, etape(x, [CH, HU, VE][i], tel ? 134 : 200), 'drop') + IN(px, py + 84, k.nom + i * 0.25, panneau(tel ? 'un nom' : 'un nom en face', NU, 20), 'stamp') + (i === 2 ? IN(px - (tel ? 0 : 20), py + 140, k.seul - 0.2, panneau(tel ? 'même seul' : 'même quand Claude roule seul', CH, 19), 'pop') : ''); }).join('')
        + IN(W / 2, tel ? 120 : 96, k.main - 0.2, panneau('Quand il passe la main', CH, 24), 'pop')
        + [['à qui', k.qui], ['avec quel dossier', k.dossier], ['pour quand', k.quand]].map(([x, a], i) => IN(tel ? 240 : 230 + i * 250, tel ? 420 + i * 66 : 400, a - 0.2, panneau(x, VE, 24, { l: tel ? 300 : 230 }), 'stamp')).join('') + '</g>'
        + `<g data-fx="fade" data-a="${z2}">` + IN(W / 2, tel ? 300 : 260, z2 + 0.1, feuille(tel ? 440 : 600, 300, { nu: true }) + T(0, -110, 'La feuille de route', { s: 28, f: INK, w: 900 })
        + [['fait', VE, -44], ['propose', HU, 30], ['laisse', RG, 104]].map(([x, c, y], i) => IN(0, y, k.fait - 0.3 + i * 0.55, R(-(tel ? 200 : 260), -28, tel ? 400 : 520, 56, c, `rx="10" ${ct(3)}`) + T(0, 10, `ce que Claude ${x}`, { s: 26, f: '#fff' }), 'gauche')).join(''), 'rise', { z: k.boundary - 0.3 })
        + IN(W / 2, tel ? 300 : 240, k.boundary - 0.2, terme('Delegation boundary', 'la frontière de délégation, sur une page', tel ? 450 : 620, tel ? 40 : 52), 'stamp')
        + IN(W / 2, sol + 40, k.boundary + 0.2, K(0, 0, 0.8, auto()), 'gauche') + '</g>',
      tick(t, $) {
        const p = pr(t, k.separent - 0.4, 0.8, E.io), a = $('decider'), b = $('payer'); if (a) { a.setAttribute('transform', `translate(${n(-p * (tel ? 130 : 30))} ${n((1 - p) * -22 + p * 0)})`); b.setAttribute('transform', tel ? `translate(${n(p * 130)} ${n((1 - p) * 40)})` : `translate(${n(p * 390)} ${n((1 - p) * 40)})`); }
        const bi = $('billet'); if (bi) { const q = pr(t, k.outil + 0.4, 1.2, E.in), r = pr(t, k.outil + 1.6, 0.7); bi.setAttribute('transform', `translate(${n(tel ? lerp(50, 130, q) - r * 60 : lerp(430, 520, q) - r * 70)} ${n((tel ? 500 : 300) + r * 90)})`); }
      },
    };
  };

  /* 6. Passer le permis : quatre paliers, de la banquette au volant. */
  plans['Passer le permis'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z = k.geste - 0.5;
    const paliers = [[k.passager, 'Il observe', BL], [k.prepare, 'Il prépare', HU], [k.conduit, 'Avec accord', '#b07810'], [k.seul, 'Seul', VE]];
    const px = (i) => (tel ? 66 + i * 116 : 150 + i * 220), py = (i) => (tel ? 270 - i * 34 : 250 - i * 36);
    const car = (a, b, o) => `<g data-fx="fade" data-a="${a}" data-z="${b - 0.35}">${G(tel ? 240 : 480, sol + 42, K(0, 0, tel ? 1.1 : 1.05, auto(o)))}</g>`;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z}">` + IN(W / 2, tel ? 90 : 96, k.apprenti, panneau(tel ? 'Pas seul|le premier jour' : 'Pas seul le premier jour', NU, 28), 'pop', { z: k.shadow - 0.5 })
        + paliers.map(([a, txt, c], i) => IN(px(i), py(i) + 40, a - 0.4, panneau(`${i + 1}|${txt}`.replace('Avec accord', tel ? 'Avec|accord' : 'Avec accord'), c, tel ? 19 : 24, { l: tel ? 112 : 190 }), 'drop')).join('')
        + car(0.2, k.prepare, { moniteur: 'robot', apprenti: 'expert' }) + car(k.prepare - 0.35, k.conduit, {}) + car(k.conduit - 0.35, k.seul, {}) + car(k.seul - 0.35, z + 0.35, { moniteur: false })
        + IN(tel ? 130 : 600, tel ? 392 : 236, k.ferait - 0.2, bulle('Moi, je ferais…', 'g', tel ? 20 : 22), 'pop', { z: k.compare - 0.2 })
        + IN(tel ? 240 : 640, tel ? 370 : 160, k.compare - 0.1, panneau(tel ? 'On compare,|personne ne s’en sert' : 'On compare, personne ne s’en sert', BL, 20), 'pop', { z: k.prepare - 0.6 })
        + IN(W / 2, tel ? 96 : 100, k.shadow - 0.3, terme('Shadow mode', 'le mode fantôme', tel ? 340 : 360, 40, '#3a2c6a'), 'stamp', { z: k.prepare - 0.4 })
        + IN(tel ? 240 : 480, tel ? 370 : 130, k.corrige - 0.2, panneau('quelqu’un corrige', HU, 22), 'stamp', { z: k.conduit - 0.4 })
        + IN(tel ? 240 : 480, tel ? 370 : 130, k.virage - 0.4, panneau('un accord à chaque virage', '#b07810', 22), 'pop', { z: k.seul - 0.4 })
        + IN(tel ? 240 : 480, tel ? 370 : 130, k.connus - 0.2, panneau('sur les trajets connus', VE, 22), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z}">` + IN(W / 2, tel ? 110 : 100, k.geste - 0.3, panneau(tel ? 'Le permis se donne|geste par geste' : 'Le permis se donne geste par geste', NU, 28, { tf: '#fff3cc' }), 'stamp')
        + IN(W / 2, tel ? 200 : 176, k.entier - 0.2, panneau('pas pour l’agent entier', RG, 20), 'pop')
        + IN(tel ? 240 : 300, tel ? 310 : 300, k.lire - 0.2, feuille(tel ? 360 : 300, tel ? 140 : 170, { c: VE }) + T(0, -6, 'Lire', { s: 38, f: INK, w: 900 }) + T(0, 36, 'sans demander', { s: 24, f: '#1f7a52' }) + G(tel ? 140 : 110, -40, ok(24)), 'gauche')
        + IN(tel ? 240 : 660, tel ? 480 : 300, k.payer - 0.2, feuille(tel ? 360 : 300, tel ? 140 : 170, { c: JA }) + T(0, -6, 'Payer', { s: 38, f: INK, w: 900 }) + T(0, 36, 'avec un accord', { s: 24, f: '#8a5a08' }) + G(tel ? 130 : 104, -36, piece(22)), 'droite')
        + qui(tel ? 240 : 480, sol + (tel ? 136 : 0), tel ? 100 : 120, z + 0.2, 'robot') + '</g>',
    };
  };

  /* 7. Combien de trajets ? Le compteur et la marge d'erreur qui reste. */
  plans['Combien de trajets ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z0 = k.rassure - 0.4, z1 = k.preuve - 0.4, z2 = k.change - 0.4;
    const compteur = (id, w) => R(-w / 2, -44, w, 88, '#06142a', `rx="12" ${ct(4)}`) + `<g data-id="${id}">${T(0, 18, '000', { s: 54, f: '#fff', w: 900 })}</g>`;
    /* La jauge du taux possible : 10 % de large. */
    const jw = tel ? 380 : 560, jauge = (id, c) => R(-jw / 2, -20, jw, 40, '#06142a', `rx="10" ${ct(3)}`) + `<g data-id="${id}">${R(0, -15, 1, 30, c, 'rx="6"')}</g>`;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z0}">` + qui(tel ? 150 : 270, sol, tel ? 210 : 250, 0.1, 'albert') + IN(tel ? 150 : 300, sol - (tel ? 218 : 260), k.albert + 0.2, bulle(tel ? '50 dossiers,|zéro erreur !' : '50 dossiers, zéro erreur !', 'g', 24, VE), 'pop')
        + IN(tel ? 340 : 680, tel ? 300 : 220, k.albert + 0.6, feuille(tel ? 190 : 260, 160, { c: VE }) + T(0, 6, '50 / 50', { s: tel ? 40 : 54, f: INK, w: 900 }) + T(0, 48, '0 erreur', { s: 24, f: VE }), 'rise')
        + IN(W / 2, tel ? 110 : 100, k.seul - 0.2, panneau('Conduire seul ?', BL, 30), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${z0}" data-z="${z1}">` + IN(W / 2, tel ? 88 : 94, k.rassure - 0.1, panneau('Ça rassure… à tort', RG, 28), 'stamp', { z: k.regle - 0.3 })
        + IN(W / 2, tel ? 190 : 180, k.divise - 0.2, feuille(tel ? 380 : 460, 92, { nu: true }) + `<g data-fx="fade" data-a="0" data-z="${k.trois - 0.2}">${T(0, 12, '3 ÷ 50 = 6 %', { s: 40, f: INK, w: 900 })}</g><g data-fx="fade" data-a="${k.trois}">${T(0, 12, '3 ÷ 300 = 1 %', { s: 40, f: INK, w: 900 })}</g>`, 'pop')
        + IN(tel ? 240 : 250, tel ? 300 : 290, z0 + 0.3, compteur('cp', 190), 'pop') + IN(tel ? 240 : 250, tel ? 374 : 364, z0 + 0.3, T(0, 0, 'cas testés, 0 erreur', { s: 22 }), 'fade')
        + IN(tel ? 240 : 650, tel ? 450 : 300, k.six - 0.3, T(0, -40, 'le vrai taux peut atteindre', { s: 22 }) + K(0, 10, tel ? 1 : 0.75, jauge('jg', RG)) + `<g data-id="pct">${T(0, 66, '6 %', { s: 44, f: '#fff', w: 900 })}</g>`, 'rise')
        + IN(W / 2, tel ? 110 : 100, k.regle - 0.1, terme('Règle des 3/n', 'zéro erreur ≠ zéro risque', tel ? 360 : 420, 40, NU), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z1}" data-z="${z2}">` + IN(W / 2, tel ? 96 : 96, k.preuve - 0.1, panneau(tel ? 'La preuve ne vaut que|pour les trajets testés' : 'La preuve ne vaut que pour les trajets testés', BL, 24), 'pop')
        + IN(tel ? 130 : 270, tel ? 280 : 270, k.mille - 0.3, feuille(tel ? 210 : 300, tel ? 200 : 210, { c: VE }) + T(0, -30, '1 000', { s: 44, f: INK, w: 900 }) + T(0, 6, 'petits|remboursements', { s: 20, f: INK }) + G(0, 72, ok(24)), 'gauche')
        + IN(tel ? 360 : 690, tel ? 280 : 270, k.pros - 0.5, `<g opacity=".6">${feuille(tel ? 210 : 300, tel ? 200 : 210, { f: '#8a9ab8', nu: true })}</g>` + T(0, -30, '?', { s: 56, f: INK, w: 900 }) + T(0, 30, 'clients|professionnels', { s: 22, f: INK, w: 900 }), 'droite')
        + IN(tel ? 240 : 480, sol + 40, z1 + 0.2, K(0, 0, 0.8, auto()), 'gauche') + '</g>'
        + `<g data-fx="fade" data-a="${z2}">` + IN(W / 2, tel ? 96 : 96, k.change - 0.1, panneau(tel ? 'Nouveau modèle ?|Nouveau prompt ?' : 'Nouveau modèle ? Nouveau prompt ?', NU, 26), 'pop')
        + IN(W / 2, tel ? 300 : 260, k.change + 0.6, feuille(tel ? 360 : 400, 200, { c: BL }) + T(0, -46, 'Permis de conduire', { s: 28, f: INK, w: 900 }) + G(-110, 82, K(0, 0, 1, perso('robot', 100))) + L('M-40 6h190M-40 34h150', '#8a7468', 7), 'rise')
        + IN(tel ? 270 : 530, tel ? 340 : 300, k.conducteur, `<g transform="rotate(-12)">${panneau('À repasser', RG, 38)}</g>`, 'stamp') + IN(W / 2, tel ? 470 : 400, k.permis - 0.2, panneau('ce n’est plus le même conducteur', RG, tel ? 19 : 22), 'pop') + '</g>',
      tick(t, $) {
        const p = pr(t, k.trois - 0.1, 1.4, E.io), c = $('cp'); if (c) c.firstChild.textContent = String(Math.round(lerp(50 * pr(t, z0 + 0.4, 1), 300, p)));
        const v = lerp(6, 1, p), j = $('jg'); if (j) { const r = j.firstChild; r.setAttribute('x', n(-jw / 2 + 5)); r.setAttribute('width', n((jw - 10) * v / 10 * pr(t, k.six - 0.2, 0.8))); r.setAttribute('fill', v < 2 ? VE : RG); }
        const e = $('pct'); if (e) e.firstChild.textContent = Math.round(v) + ' %';
      },
    };
  };

  /* 8. Le prix du trajet : quatre taximètres. */
  plans['Le prix du trajet'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cas = [['Tout à la main', 11, '11 €', k.main, k.onze, HU], ['Claude tout seul', 7.8, '7,80 €', k.claude, k.huit, CH], ['Claude, tout relu', 5.22, '5,22 €', k.relit, k.cinq, '#c89020'], ['Trié : seul si simple', 3.28, '3,28 €', k.trie, k.peu, VE]];
    const ech = (tel ? 250 : 216) / 11, x = (i) => (tel ? 66 + i * 116 : 190 + i * 196), base = tel ? 496 : 390, w = tel ? 96 : 130;
    return {
      html: qui(tel ? 240 : 810, sol, tel ? 200 : 240, 0.1, 'leon', { z: k.exemple - 0.2, fx: 'droite' }) + IN(tel ? 240 : 780, sol - (tel ? 208 : 248), k.leon + 0.3, bulle(tel ? 'Ça nous rapporte|combien ?' : 'Ça nous rapporte combien ?', tel ? 'g' : 'd', 24, HU), 'pop', { z: k.exemple - 0.2 })
        + IN(tel ? 240 : 330, tel ? 190 : 240, k.combien, panneau('€ ?', NU, 80, { l: 220, tf: JA }), 'pop', { z: k.exemple - 0.2 })
        + IN(W / 2, tel ? 92 : 94, k.exemple - 0.1, panneau('Coût d’un dossier (exemple)', NU, 24), 'pop', { z: k.meilleure - 0.4 })
        + cas.map(([nom, v, txt, a, b, c], i) => { const h = v * ech; return IN(x(i), base, a - 0.2, R(-w / 2, -h, w, h, c, `rx="10" ${ct(3.5)}`) + many(Math.floor(h / 22), (j) => L(`M${-w / 2 + 10} ${-14 - j * 22}h${w - 20}`, '#fff', 2, 'opacity=".25"')), 'leve') + IN(x(i), base - h - 30, b - 0.2, feuille(w, 44, { nu: true }) + T(0, 9, txt, { s: 26, f: INK, w: 900, max: w - 8 }), 'stamp') + IN(x(i), base + (tel ? 36 : 26), a - 0.1, panneau(tel ? ['À la|main', 'Claude|seul', 'Claude,|tout relu', 'Trié'][i] : nom, NU, 19, { l: tel ? 112 : 188 }), 'fade'); }).join('')
        + IN(x(1), base - 7.8 * ech - (tel ? 88 : 84), k.cher - 0.5, panneau(tel ? 'erreurs|chères' : 'ses erreurs coûtent cher', RG, 19), 'pop', { z: k.relit - 0.2 })
        + IN(x(3), base - 3.28 * ech - (tel ? 84 : 84), k.meilleure + 0.4, G(0, 0, ok(26)), 'stamp')
        + IN(W / 2, tel ? 110 : 100, k.meilleure - 0.2, panneau(tel ? 'Ni tout humain,|ni tout Claude' : 'Ni tout humain, ni tout Claude', BL, 28), 'stamp', { z: k.condition - 0.3 })
        + IN(W / 2, tel ? 110 : 66, k.condition - 0.1, panneau(tel ? 'À une condition : savoir|trier les cas simples' : 'À une condition : savoir trier les cas simples', NU, tel ? 22 : 26, { tf: '#fff3cc' }), 'stamp')
        + IN(tel ? 240 : 480, tel ? 610 : 476, k.mesure - 0.3, panneau('et l’avoir mesuré', VE, 26), 'stamp'),
    };
  };

  /* 9. Les quatre D. */
  plans['Les quatre D'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const d = [['Delegation', 'qui fait quoi ?', k.delegation, BL], ['Description', 'ai-je bien expliqué ?', k.description, HU], ['Discernment', 'comment voir que c’est faux ?', k.discernment, RG], ['Diligence', 'qui en répond ?', k.diligence, VE]];
    const pos = (i) => (tel ? [240, 190 + i * 112] : [260 + (i % 2) * 440, 200 + Math.floor(i / 2) * 150]);
    return {
      html: qui(tel ? 240 : 480, sol, tel ? 200 : 230, 0.1, 'virginie', { z: k.delegation - 0.4 }) + IN(W / 2, tel ? 100 : 100, k.cadre - 0.2, panneau(tel ? 'Un cadre enseigné|par Anthropic' : 'Un cadre enseigné par Anthropic', NU, 26), 'pop', { z: k.delegation - 0.4 })
        + IN(W / 2, tel ? 250 : 210, k.quatre - 0.2, terme('Les 4D', 'AI Fluency', 280, 56), 'stamp', { z: k.delegation - 0.4 })
        + IN(W / 2, tel ? 96 : 92, k.delegation - 0.2, panneau('Les 4D', NU, 30), 'pop')
        + d.map(([nom, q, a, c], i) => IN(...pos(i), a - 0.2, terme(nom, q, tel ? 440 : 400, 40, c), tel ? 'gauche' : 'drop')).join('')
        + IN(tel ? 240 : 260, tel ? 606 : 474, k.decoupage - 0.3, panneau('le découpage de Virginie', BL, 19), 'pop', { z: k.description - 0.2 })
        + IN(tel ? 240 : 700, tel ? 606 : 474, k.ia - 1, panneau('et qui sait qu’une IA est intervenue ?', VE, 19), 'stamp'),
    };
  };

  /* 10. À toi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), op = blocs.find((b) => b.t === 'question').options;
    const ry = (i) => (tel ? 332 + i * 100 : 270 + i * 74), rw = tel ? 456 : 720;
    const textes = ['Un second valideur', 'Demander plus d’attention', tel ? 'Claude clôt les cas simples,|on relit un échantillon' : 'Claude clôt les cas simples, on relit un échantillon'];
    const ticket = (i) => { const a = [k.un, k.deux, k.trois][i], h = tel ? 88 : 62; return IN(W / 2, ry(i), a - 0.2, feuille(rw, h, { nu: true }) + C(-rw / 2 + 36, 0, 20, [BL, HU, CH][i], ct(3)) + T(-rw / 2 + 36, 9, String(i + 1), { s: 26 }) + T(12, textes[i].includes('|') ? -6 : 9, textes[i], { s: tel ? 22 : 25, f: INK, max: rw - 150 }), 'gauche')
      + IN(W / 2 + rw / 2 - 32, ry(i), k.reveal + (i === 2 ? 0 : 0.3), i === 2 ? ok(27) : ko(22), 'stamp') + (i === 2 ? IN(W / 2, ry(i), k.reveal, R(-rw / 2 - 5, -h / 2 - 5, rw + 10, h + 10, 'none', `rx="14" stroke="#7ff0b0" stroke-width="7"`), 'pop') : ''); };
    const z2 = k.second - 0.3, z3 = k.rouvre - 0.5, z4 = k.gagne - 0.4;
    return {
      html: IN(W / 2, tel ? 150 : 140, k.toi - 0.3, panneau('À toi !', CH, 54), 'stamp', { z: k.banque - 0.2 }) + qui(W / 2, sol, 250, 0.1, 'robot', { z: k.banque - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${z2}">` + IN(W / 2, tel ? 92 : 94, k.banque - 0.2, panneau(tel ? 'Banque : 4 000 alertes/jour' : 'Une banque : 4 000 alertes par jour', NU, tel ? 22 : 28), 'pop')
        + qui(tel ? 240 : 480, sol, tel ? 220 : 220, k.personne - 0.3, 'employe', { z: k.un - 0.4 })
        + IN(tel ? 130 : 260, tel ? 188 : 176, k.huit - 0.3, panneau(tel ? 'validées en|8 secondes' : 'validées en 8 secondes', RG, 22), 'drop') + IN(tel ? 350 : 690, tel ? 188 : 176, k.rouvrir - 0.2, panneau(tel ? 'rouvrable|30 jours' : 'rouvrable pendant 30 jours', VE, 22), 'drop')
        + [0, 1, 2].map(ticket).join('') + IN(W / 2, tel ? 632 : 500, k.trois + 4.5, panneau('À toi de choisir…', NU, 22, { tf: '#fff3cc' }), 'pop', { z: k.reveal - 0.2 })
        + IN(W / 2, tel ? 672 : 528, k.trois + 5, `<g data-id="attente">${R(-150, -4, 300, 8, JA, 'rx="4"')}</g>`, 'fade', { z: k.reveal - 0.2 }) + '</g>'
        + `<g data-fx="fade" data-a="${z2}" data-z="${z3}">` + IN(W / 2, tel ? 100 : 96, z2 + 0.1, panneau(tel ? 'Le second valideur|est tentant' : 'Le second valideur est tentant', HU, 28), 'pop')
        + IN(tel ? 240 : 320, tel ? 260 : 270, k.double - 0.5, K(0, 0, 1, feuille(260, 120, { nu: true }) + R(-90, -30, 180, 60, VE, `rx="12" ${ct(3)}`) + T(0, 10, 'Approuver', { s: 28 })), 'gauche')
        + IN(tel ? 240 : 640, tel ? 420 : 270, k.clic - 0.9, K(0, 0, 1, feuille(260, 120, { nu: true }) + R(-90, -30, 180, 60, VE, `rx="12" ${ct(3)}`) + T(0, 10, 'Approuver', { s: 28 })), 'droite')
        + IN(W / 2, tel ? 560 : 400, k.clic - 0.2, panneau('tu doubles un clic', RG, 30), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z3}" data-z="${z4}">` + IN(W / 2, tel ? 120 : 100, k.rouvre - 0.2, panneau('Une clôture se rouvre', VE, 30), 'pop')
        + IN(W / 2, tel ? 310 : 270, k.rouvre - 0.2, C(0, 0, 92, BL, ct(5)) + L('M-46 20a50 50 0 1 0 8-52', '#fff', 16) + F('M-62-44l42 2-16 38z', '#fff'), 'pop')
        + IN(W / 2, tel ? 480 : 410, k.rattrape - 0.3, panneau('donc l’erreur se rattrape', VE, 26), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${z4}">` + IN(W / 2, tel ? 100 : 96, k.gagne - 0.2, panneau(tel ? 'Le temps gagné va là où|quelqu’un s’engage' : 'Le temps gagné va là où quelqu’un s’engage', NU, tel ? 22 : 28, { tf: '#fff3cc' }), 'pop')
        + IN(tel ? 240 : 310, tel ? 260 : 270, k.compte - 0.3, feuille(280, 160, { c: RG }) + R(-32, -20, 64, 50, U('or'), `rx="8" ${ct(3)}`) + L('M-20-20v-14a20 20 0 0 1 40 0v14', INK, 9) + T(0, 62, 'bloquer un compte', { s: 22, f: INK }), 'rise')
        + IN(tel ? 240 : 650, tel ? 450 : 270, k.declaration - 0.5, feuille(280, 160, { c: HU }) + L('M-80-30h160M-80-6h120', '#8a7468', 7) + L('M-70 30q14-24 26-4t22-8q14-14 16 4t30-8', '#3a2a8a', 5) + T(0, 62, 'signer une déclaration', { s: 22, f: INK, max: 260 }), 'rise')
        + qui(tel ? 240 : 870, sol + (tel ? 130 : 0), tel ? 100 : 170, z4 + 0.2, 'employe') + '</g>',
      tick(t, $) { const a = $('attente'); if (a) a.setAttribute('transform', `scale(${n(1 - cl((t - k.trois - 5) / Math.max(1, k.reveal - k.trois - 5.2)))} 1)`); },
    };
  };

  /* 11. À retenir : la voiture rentre, Léon dort tranquille. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), z = k.retiens - 0.3;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${z}">` + qui(tel ? 120 : 240, sol, tel ? 200 : 240, 0.1, 'leon') + IN(tel ? 190 : 310, sol - (tel ? 200 : 240), k.leon + 0.4, AMB('bob', 7, 2.6, T(0, 0, 'z z z', { s: 38, f: '#fff' })), 'pop')
        + IN(W / 2, tel ? 96 : 96, k.raison - 1, panneau(tel ? 'Léon dort tranquille,|pour une autre raison' : 'Léon dort tranquille, pour une autre raison', NU, 24), 'pop')
        + IN(tel ? 350 : 670, tel ? 240 : 230, k.moins - 0.2, panneau('moins de validations', BL, tel ? 20 : 26), 'droite') + IN(tel ? 350 : 670, tel ? 330 : 320, k.sert - 0.4, panneau(tel ? 'chacune sert|à quelque chose' : 'chacune sert à quelque chose', VE, tel ? 20 : 26), 'droite') + '</g>'
        + IN(W / 2, tel ? 96 : 92, k.retiens - 0.2, panneau('La règle à retenir', NU, 28, { tf: '#fff3cc' }), 'stamp')
        + IN(W / 2, tel ? 220 : 180, k.etape - 0.8, terme('Délègue étape par étape,', 'pas un métier entier', tel ? 450 : 620, tel ? 30 : 42, BL), 'gauche')
        + IN(W / 2, tel ? 370 : 310, k.humain - 0.4, terme('garde l’humain', 'là où il compte', tel ? 450 : 620, tel ? 36 : 42, '#6a3a9a'), 'droite')
        + `<g data-fx="fade" data-a="${z}">${G(0, sol + 40, `<g data-id="rentre">${K(0, 0, tel ? 0.9 : 0.62, auto())}</g>`)}</g>`,
      tick(t, $) { const c = $('rentre'); if (c) { const p = pr(t, k.retiens, 3, E.out); c.setAttribute('transform', `translate(${n(lerp(-200, W / 2, p))} 0)`); } },
    };
  };

  /* 12. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 456 : 720, a = [k.clic, k.prix, k.route];
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((x, y) => Math.abs(x - txt.length / 2) - Math.abs(y - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: IN(W / 2, tel ? 110 : 102, 0.2, panneau('Pour aller plus loin', NU, 34, { tf: '#fff3cc' }), 'pop') + IN(tel ? 240 : 480, sol + 60, k.fini, K(0, 0, tel ? 0.8 : 0.6, auto()), 'gauche')
        + items.map((x, i) => { const y = (tel ? 228 : 180) + i * (tel ? 124 : 86), deux = tel && x.titre.length > 28, c = [RG, JA, FR][i]; return IN(W / 2, y, a[i] - 0.3, `<a href="#/m/${x.vers}">${feuille(w, tel ? 108 : 74, { nu: true })}${C(-w / 2 + 38, 0, 20, c, ct(3))}${T(-w / 2 + 38, 9, '›', { s: 32, f: INK, w: 900 })}${T(24, tel ? -24 : -8, x.quoi, { s: 19, w: 700, f: '#8a4a2a', max: w - 100 })}${T(24, deux ? 4 : tel ? 18 : 21, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 24, f: INK, w: 900, max: w - 100 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* Un voile en haut pour les titres des chapitres. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="dl-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#140a1c" stop-opacity=".9"/><stop offset="1" stop-color="#140a1c" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="64" fill="url(#dl-voile)"/>` });
  /* D'un plan à l'autre, on roule : la scène sort à gauche, la suivante arrive, le décor défile. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films.delegation = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
