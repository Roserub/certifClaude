/* « Évaluer et classer les risques », film « sous le chapiteau » : la toile lie-de-vin, la piste, les fanions, les projecteurs et les panneaux à ampoules.
   L'agent est un funambule qui traverse avec des factures ; les contrôles sont le filet ; la maison de la leçon est la roulotte du cirque. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, chip, bulle, ok, ko, piece } = FM;
  const U = (id) => `url(#rq-${id})`;
  const INK = '#1a0b2e', PAP = '#fff0d6', RG = '#d92f4c', VE = '#249a66', JA = '#ffc64a', TQ = '#2fa9a6', VI = '#7b4bb8', OR = '#e87f2c', GR = '#8d7a94', NUIT = '#2a0a1e';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="rq-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="rq-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('toile', ['#3a0a24', '#8a2440', '#6c2033']) + lg('piste', ['#c98248', '#7c3f28']) + lg('or', ['#ffe9a8', '#dca038', '#86551a'], 1, 1) + lg('velours', ['#6a0c24', '#c92a46', '#7c1030', '#b82240', '#5c0a20'], 1, 0)
    + lg('bois', ['#e0a264', '#8a4a24']) + lg('acier', ['#f2efff', '#9a90bc', '#d8d2f0'], 1, 0) + lg('eau', ['#9fe8ff', '#2f8fc4']) + lg('faisc', ['#ffe9b8', '#ffe9b8']) + lg('nuit', ['#0d0a2e', '#2a1648'])
    + halo('h', '#ffe2a8', 0.7) + halo('h-rg', '#ff4a5e', 0.7) + halo('h-ve', '#5cf0a4', 0.6);

  /* ---------- Les pièces du cirque ---------- */
  const plat = (w, h, o = {}) => R(-w / 2 + 6, -h / 2 + 9, w, h, '#14040c', 'rx="14" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="14" stroke="${o.c || INK}" stroke-width="${o.e || 3.5}"`);
  /* Une affiche : « | » passe à la ligne ; bandeau de couleur. */
  const affiche = (txt, c = RG, s = 24, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 44, h = o.h || li.length * s * 1.2 + s * 1.2; return plat(w, h, { f: o.f, c: INK }) + R(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 'none', `rx="10" stroke="${c}" stroke-width="3"`) + T(0, -h / 2 + s * 1.38, txt, { s, f: o.tf || INK, w: 800, max: w - 22 }); };
  /* Un panneau à ampoules : le terme officiel. */
  const enseigne = (mot, sous, w, c = JA) => { const li = String(sous).split('|'), h = 84 + li.length * 26; return plat(w, h, { f: NUIT, c: '#dca038', e: 6 }) + many(Math.floor(w / 34), (i) => { const x = -w / 2 + 18 + i * (w - 36) / (Math.floor(w / 34) - 1); return [-h / 2, h / 2].map((y, j) => AMB('flick', 0.7, 1.3, C(x, y, 5, '#fff3bd', ct(1.5)), (i + j) % 2 * 0.5)).join(''); }) + T(0, -h / 2 + 56, mot, { s: 46, f: c, w: 900, max: w - 40 }) + T(0, -h / 2 + 92, sous, { s: 21, f: '#fff', w: 700, max: w - 30 }); };
  const gens = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h, o.o || {}) + (nom ? G(0, 8, chip(nom, JA, 20, { fond: NUIT })) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  const voile = (x, y, txt, a, c = RG, s = 24, o = {}) => IN(x, y, a, chip(txt, c, s, { fond: o.plein === false ? NUIT : c }), o.fx || 'stamp', o.z != null ? { z: o.z } : {});
  const pose = ($, id, x, y, s = 1, r = 0, o) => { const g = $(id); if (!g) return; g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s)})`); if (o != null) g.style.opacity = o; };
  /* Une facture, centrée. */
  const facture = (piege, nu) => R(-34, -44, 68, 88, PAP, `rx="6" ${ct(3)}`) + (nu ? C(0, -28, 9, JA, ct(2)) : T(0, -20, '€', { s: 30, f: INK, w: 900 })) + [0, 1, 2].map((i) => R(-22, -8 + i * 13, 44 - i * 8, 6, '#c9a67c', 'rx="3"')).join('') + (piege ? C(20, 30, 17, RG, ct(2.5)) + T(20, 37, '☠', { s: 20 }) : '');
  /* Le funambule : le robot, sa perche courbe, ses factures. Les pieds en (0,0). */
  const funambule = (h, q = 1) => AMB('sway', 2.2, 3.4, L(`M${-h * 0.75} ${-h * 0.32}Q0 ${-h * 0.62} ${h * 0.75} ${-h * 0.32}`, INK, 9) + L(`M${-h * 0.75} ${-h * 0.32}Q0 ${-h * 0.62} ${h * 0.75} ${-h * 0.32}`, U('acier'), 5) + perso('robot', h) + (q ? G(h * 0.72, -h * 0.28, K(0, 0, h / 300, facture(false, true))) + G(-h * 0.72, -h * 0.28, K(0, 0, h / 300, facture(false, true))) : ''));
  const mat = (x, y, sol) => R(x - 9, y - 6, 18, sol - y + 6, U('velours'), `rx="6" ${ct(3)}`) + R(x - 24, y - 6, 48, 12, U('or'), `rx="4" ${ct(3)}`) + C(x, y - 18, 11, U('or'), ct(3));
  const cable = (x0, x1, y) => L(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 12} ${x1} ${y}`, INK, 8) + L(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 12} ${x1} ${y}`, '#e6dffa', 3.5);
  /* Le filet, tendu entre x0 et x1. */
  const filet = (x0, x1, y, c = '#ffe6c4') => { const q = (t, y_, d) => `${n(lerp(x0, x1, t))} ${n(y_ + 4 * t * (1 - t) * d)}`; let m = ''; const N = 12; for (let i = 0; i < N; i++) { m += `M${q(i / N, y, 18)}L${q((i + 1) / N, y + 24, 30)}M${q((i + 1) / N, y, 18)}L${q(i / N, y + 24, 30)}`; } return L(m, c, 2, 'opacity=".85"') + L(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 36} ${x1} ${y}`, c, 4) + L(`M${x0} ${y + 24}Q${(x0 + x1) / 2} ${y + 84} ${x1} ${y + 24}`, c, 5); };
  /* La roulotte : la maison de la leçon. (0,0) au milieu du plancher ; 380 de large. */
  const roulotte = (porte = '') => [-130, 130].map((x) => C(x, 24, 34, INK) + C(x, 24, 26, U('or')) + AMB('spin', 12, 1, L('M-24 0h48M0-24v48M-17-17l34 34M-17 17l34-34', INK, 4), 0).replace('<g data-amb="spin"', `<g transform="translate(${x} 24)"><g data-amb="spin"`) + '</g>').join('')
    + R(-190, -190, 380, 196, U('velours'), `rx="14" ${ct(4)}`) + F('M-212-186Q0-282 212-186Z', U('bois'), ct(4)) + many(9, (i) => F(`M${-190 + i * 42.2} -188h42.2q-21 30-42.2 0z`, i % 2 ? PAP : JA, ct(2))) + R(-196, 0, 392, 14, U('or'), `rx="6" ${ct(3)}`) + porte;
  const vitre = (x, y, w, h, corps, c = '#bdeaff') => G(x, y, R(-w / 2, -h / 2, w, h, U('or'), `rx="10" ${ct(3)}`) + R(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, c, `rx="5" ${ct(2.5)}`) + corps);
  /* Le registre : le grand cahier. */
  const cahier = (w, h, titre) => R(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, '#7c1030', `rx="16" ${ct(4)}`) + R(-w / 2, -h / 2, w, h, PAP, `rx="8" ${ct(2.5)}`) + L(`M0 ${-h / 2 + 56}V${h / 2 - 6}`, '#c9a67c', 3) + T(0, -h / 2 + 36, titre, { s: 27, f: RG, w: 900, max: w - 20 }) + many(Math.floor((h - 80) / 28), (i) => L(`M${-w / 2 + 18} ${-h / 2 + 76 + i * 28}H${w / 2 - 18}`, '#d9b98c', 2.5));

  /* ================= Le décor permanent ================= */
  const SOL = (tel) => (tel ? 610 : 444);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), cx = W / 2, h = des(23);
    const toile = many(15, (i) => F(`M${cx} -120L${-W * 0.5 + i * W * 0.14} ${sol}h${W * 0.07}z`, '#f07a5c', 'opacity=".12"'));
    const fanions = (y) => L(`M-10 ${y}q${W / 4 + 5} 44 ${W / 2 + 10} 0q${W / 4} 44 ${W / 2 + 10} 0`, U('or'), 4) + many(tel ? 11 : 20, (i) => { const x = 14 + i * (W - 28) / (tel ? 10 : 19), u = (x + 10) / (W / 2 + 10), v = u % 1, dy = 88 * v * (1 - v); return AMB('sway', 6, 2.6, G(x, y + dy, F('M-11 0h22L0 24z', ['#ffc64a', '#fff0d2', '#43c2bd', '#ef5268'][i % 4], ct(2))), i * 0.13); });
    const faisceau = (x, id) => `<g data-id="${id}">${F(`M-14 0L-90 ${sol - 40}Q0 ${sol - 10} 90 ${sol - 40}L14 0Z`, '#ffe9b8', 'opacity=".09"')}</g>` + G(x, 58, R(-22, -18, 44, 30, U('or'), `rx="8" ${ct(3)}`) + EL(0, 14, 18, 6, '#fff6cf'));
    const mats = [tel ? -8 : 40, W - (tel ? -8 : 40)].map((x) => R(x - 12, 40, 24, sol - 40, U('velours'), ct(3)) + [120, 220, 320].map((y) => R(x - 15, y, 30, 12, U('or'), `rx="4" ${ct(2)}`)).join('')).join('');
    return {
      html: R(-10, -10, W + 20, H + 20, U('toile')) + toile + faisceau(W * 0.16, 'f1') + faisceau(W * 0.84, 'f2') + mats + fanions(54)
        + EL(cx, H + 40, W * 0.9, H + 40 - sol, U('piste')) + L(`M-10 ${sol + 24}Q${cx} ${sol - 20} ${W + 10} ${sol + 24}`, U('or'), 9) + L(`M-10 ${sol + 38}Q${cx} ${sol - 6} ${W + 10} ${sol + 38}`, '#c92a46', 14)
        + EL(cx, sol + 40, tel ? 230 : 400, 50, U('h'), 'opacity=".5"') + many(30, () => C(h() * W, sol + 50 + h() * (H - sol - 50), 2 + h() * 3, '#f0b67a', 'opacity=".4"'))
        + many(14, () => AMB('bob', 6, 3 + h() * 3, C(h() * W, 90 + h() * (sol - 130), 1.5 + h() * 2, '#ffe3a8', 'opacity=".35"'), h()))
        + `<g data-id="nuit" opacity="0">${R(-10, -10, W + 20, H + 20, U('nuit'), 'opacity=".62"')}</g>`,
      tick(t, $, { k, p, W, V }) {
        pose($, 'f1', W * 0.16, 70, 1, Math.sin(t * 0.5) * 9 - 10); pose($, 'f2', W * 0.84, 70, 1, Math.sin(t * 0.43 + 2) * 9 + 10);
        const q = V.plans[k];
        let nu = 0; if (q.k?.dors) nu = pr(t, q.k.dors - 0.4, 0.8) * (1 - pr(t, q.k.travaux - 0.4, 0.6)); if (q.k?.tout) nu = pr(t, q.k.tout - 0.2, 0.5) * (1 - pr(t, q.k.deuxieme - 0.5, 0.6));
        $('nuit').style.opacity = nu;
      },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  plans['Huit peurs, deux chantiers'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), wy = tel ? 292 : 252, x0 = tel ? 40 : 190, x1 = tel ? 440 : 770;
    const idees = (i) => (tel ? [78 + (i % 4) * 108, 346 + Math.floor(i / 4) * 66] : [200 + i * 80, 298]);
    const qui = [['albert', 'Albert', 'Les pirates !', k.pirates, 0], ['leon', 'Léon', 'Les erreurs !', k.erreurs, 1], ['virginie', 'Virginie', 'La facture !', k.facture, 2]];
    return {
      html: mat(x0, wy, tel ? 330 : 310) + mat(x1, wy, tel ? 330 : 310) + cable(x0, x1, wy) + `<g data-id="fun">${funambule(tel ? 120 : 130)}</g>`
        + IN(W / 2, tel ? 96 : 100, k.factures, affiche(tel ? 'Les factures confiées|à un agent' : 'Les factures du Raclette Palace, confiées à un agent', RG, 22), 'pop', { z: k.huit - 0.2 })
        + IN(W / 2, tel ? 100 : 100, k.huit - 0.1, affiche('Huit idées de catastrophe', VI, 28), 'stamp', { z: k.peur - 0.3 })
        + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const [x, y] = idees(i); return IN(x, y, Math.min(k.note + 0.2 + i * 0.25, k.huit + 0.1), `<g data-id="id${i}">${AMB('bob', 4, 2.6, plat(tel ? 84 : 64, 58, { c: INK }) + T(0, 14, '?', { s: 40, f: RG, w: 900 }), i * 0.13)}</g>`, 'pop'); }).join('')
        + qui.map(([w, nom, txt, a, i]) => { const x = tel ? [82, 240, 398][i] : [250, 480, 710][i]; return gens(x, sol + (tel ? 40 : 30), tel ? 150 : 150, Math.min(a - 0.3, k.huit + 0.3 + i * 0.2), w, nom, { z: k.deux - 0.2 }) + IN(x + (tel ? (i === 2 ? 20 : -20) : (i === 2 ? -34 : 34)), sol + (tel ? -88 : -46), a, bulle(txt, RG, i === 2 ? 'd' : 'g', 21), 'pop', { z: i < 2 ? qui[i + 1][3] - 0.15 : k.deux - 0.2 }); }).join('')
        + IN(W / 2, tel ? 560 : 414, k.deux, affiche('Ce mois-ci : seulement 2', VE, 30), 'stamp', { z: k.peur - 0.3 })
        + IN(W / 2, tel ? 100 : 100, k.peur - 0.2, enseigne('Laquelle d’abord ?', 'de quoi avoir peur en premier', tel ? 440 : 520), 'drop'),
      tick(t, $) {
        pose($, 'fun', lerp(x0 + 50, x1 - 50, cl((t - t0) / 20)), wy + 7);
        for (let i = 0; i < 8; i++) { const g = $('id' + i); if (!g) continue; const p = pr(t, k.deux + 0.3, 0.6), on = i === 2 || i === 5; g.style.opacity = on ? 1 : 1 - p * 0.75; g.setAttribute('transform', `scale(${n(1 + (on ? p * 0.25 : 0))})`); }
      },
    };
  };

  plans['L’ampoule et l’incendie'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), ax = tel ? 124 : 250, ix = tel ? 356 : 710, oy = tel ? 300 : 260;
    const ampoule = L('M0-110V-60', INK, 5) + R(-18, -62, 36, 22, U('acier'), `rx="5" ${ct(3)}`) + `<g data-id="lum">${C(0, 12, 90, U('h'))}</g>` + F('M-16-40C-22-20-48-8-48 24A48 48 0 0 0 48 24C48-8 22-20 16-40Z', '#fff3bd', `data-id="verre" ${ct(3.5)}`) + L('M-16-14l8 24 8-18 8 18 8-24', '#b9743e', 4);
    const flamme = (x, y, s, i) => G(x, y, AMB('pulse', 0.12, 0.7, K(0, 0, s, F('M0-78C30-40 38-22 34 0C30 24-30 24-34 0C-38-22-16-26-18-48C-6-40 2-56 0-78Z', '#ff6a2a', ct(3)) + F('M0-36C16-18 20-8 17 4C14 18-14 18-17 4C-18-10-4-16 0-36Z', JA)), i * 0.3));
    const feu = C(0, -20, 100, U('h-rg')) + flamme(-48, 40, 0.9, 0) + flamme(46, 40, 1, 1) + flamme(0, 42, 1.5, 2) + R(-80, 52, 160, 18, U('bois'), `rx="8" ${ct(3)}`);
    const detecteur = R(-60, -18, 120, 36, PAP, `rx="18" ${ct(3.5)}`) + EL(0, 18, 38, 10, U('acier'), ct(2.5)) + AMB('flick', 0.9, 0.5, C(34, 0, 6, RG, ct(1.5)));
    return {
      html: IN(W / 2, tel ? 96 : 92, k.maison, affiche('Pense à ta maison', RG, 30), 'pop', { z: k.souvent - 0.3 })
        + IN(ax, oy, t0 + 0.4, ampoule, 'haut') + IN(ax, tel ? 420 : 380, k.ampoule + 0.4, chip(tel ? 'grille chaque|mois' : 'Une ampoule : tous les mois', JA, 23, { fond: NUIT }), 'pop', { z: k.agent - 0.2 })
        + IN(ix, oy, k.incendie - 0.2, feu, 'rise') + IN(ix, tel ? 420 : 380, k.jamais - 0.4, chip(tel ? 'peut-être|jamais' : 'Un incendie : peut-être jamais', RG, 23, { fond: NUIT }), 'pop', { z: k.agent - 0.2 })
        + IN(ax, tel ? 524 : 462, k.pasDe - 0.2, K(0, 0, 0.7, detecteur) + L('M-48-30L48 30', RG, 12), 'pop', { z: k.agent - 0.3 })
        + IN(ix, tel ? 174 : 128, k.fumee - 0.2, detecteur, 'drop', { z: tel ? k.souvent - 0.4 : undefined })
        + IN(ax, tel ? 130 : 130, k.souvent - 0.2, affiche(tel ? 'Souvent ?' : 'Souvent ?', VI, 34), 'stamp')
        + IN(ix, tel ? 130 : 200, k.repare - 0.3, affiche('Réparable ?', TQ, tel ? 30 : 34), 'stamp')
        + IN(W / 2, tel ? 522 : 300, k.agent - 0.2, funambule(tel ? 112 : 130, 0) , 'rise')
        + IN(W / 2, tel ? 564 : 410, k.ecrit - 0.6, affiche(tel ? 'Pour un agent :|pareil, mais écrit' : 'Pour un agent : pareil, mais on l’écrit', VE, 26), 'stamp')
        + `<g data-id="plume">${L('M0 0L30-56', INK, 12) + L('M0 0L30-56', JA, 7) + F('M-4 8l10-14-8-4z', INK)}</g>`,
      tick(t, $) {
        const on = t < k.ampoule + 0.9 ? 1 : (Math.sin((t - k.ampoule) * 5) > 0.2 ? 1 : 0); $('lum') && ($('lum').style.opacity = on); $('verre')?.setAttribute('fill', on ? '#fff3bd' : '#8d7a94');
        const p = cl((t - k.ecrit + 0.2) / 1.6); pose($, 'plume', (tel ? 100 : 320) + p * (tel ? 270 : 320), (tel ? 604 : 438) + Math.sin(t * 20) * 4 * (p < 1), 1, 0, t > k.ecrit - 0.2 ? 1 : 0);
      },
    };
  };

  plans['Raconte l’accident'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), pos = tel ? [[240, 214], [240, 384], [240, 554]] : [[170, 262], [480, 262], [790, 262]];
    const acte = (i, a, titre, c, corps) => IN(pos[i][0], pos[i][1], a, plat(tel ? 420 : 280, tel ? 162 : 250, { c: INK }) + R(tel ? -210 : -140, tel ? -81 : -125, tel ? 420 : 280, 40, c, `rx="12" ${ct(3)}`) + T(0, tel ? -53 : -97, titre, { s: 23 }) + corps, 'drop', { z: k.histoire - 0.3 });
    const num = (y) => R(-84, -22, 168, 44, NUIT, `rx="8" ${ct(2.5)}`) + `<g data-id="n0">${T(0, 10, 'FR76 1234', { s: 27, f: '#8fffc0' })}</g><g data-id="n1" opacity="0">${T(0, 10, 'XX99 6660', { s: 27, f: '#ff8a9a' })}</g>`;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.raconte - 0.3}">${gens(tel ? 370 : 730, sol, tel ? 170 : 200, t0 + 0.2, 'albert', 'Albert', { fx: 'fade' })}${IN(tel ? 200 : 420, tel ? 320 : 240, t0 + 0.2, plat(tel ? 360 : 440, 220, { f: '#1e3a34', c: '#b9743e', e: 10 }) + T(0, -40, 'Tableau', { s: 22, f: '#9fd8c0' }), 'fade')}${IN(tel ? 200 : 420, tel ? 320 : 240, k.ecrit + 0.4, T(0, 14, 'Piratage : risque…', { s: 32, f: '#fff', max: tel ? 340 : 420 }), 'etire')}${IN(tel ? 200 : 420, tel ? 386 : 310, k.eleve - 0.3, T(0, 0, 'ÉLEVÉ', { s: 48, f: '#ff8a9a', w: 900 }), 'stamp')}${IN(tel ? 240 : 420, tel ? 132 : 90, k.personne, chip('Personne ne sait quoi en faire', GR, 24, { fond: NUIT }), 'pop')}</g>`
        + IN(W / 2, tel ? 90 : 90, k.raconte, affiche('Raconte l’accident, en 3 temps', RG, 26), 'pop', { z: k.couper - 0.4 })
        + acte(0, k.qui - 0.2, '1. Qui ?', VI, IN(tel ? -110 : 0, tel ? 74 : 44, k.faux - 0.2, perso('voleur', tel ? 120 : 130), 'rise') + IN(tel ? 60 : 72, tel ? 20 : 20, k.faux + 0.5, K(0, 0, 0.9, facture(true)), 'pop') + IN(tel ? 60 : 0, tel ? 70 : 100, k.faux, T(0, 0, tel ? 'un faux fournisseur' : 'un faux fournisseur', { s: 20, f: INK }), 'fade'))
        + acte(1, k.quoi - 0.2, '2. Quoi ?', OR, IN(tel ? -118 : -50, tel ? 76 : 106, k.quoi + 0.2, perso('robot', tel ? 112 : 140), 'rise') + IN(tel ? 60 : 40, tel ? 4 : -26, k.quoi + 0.4, num(0), 'pop') + IN(tel ? 60 : 50, tel ? 56 : 40, k.change, T(0, 0, tel ? 'le compte change' : 'le compte|change', { s: 21, f: INK }), 'fade'))
        + acte(2, k.perd - 0.2, '3. La perte', RG, IN(0, tel ? 20 : 20, k.somme - 0.2, T(0, 0, '40 000 €', { s: 50, f: RG, w: 900 }), 'stamp') + IN(0, tel ? 60 : 80, k.somme + 0.6, T(0, 0, 'partis pour de bon', { s: 22, f: INK }), 'fade') + [0, 1, 2].map((i) => `<g data-id="p${i}">${K(0, 0, 1, piece(16))}</g>`).join(''))
        + `<g data-fx="fade" data-a="0" data-z="${k.histoire - 0.3}">${IN(tel ? 434 : 636, tel ? 434 : 262, k.couper - 0.2, C(-22, 18, 14, 'none', `stroke="${INK}" stroke-width="9"`) + C(22, 18, 14, 'none', `stroke="${INK}" stroke-width="9"`) + L('M-14 6L18-42M14 6L-18-42', INK, 11) + L('M-14 6L18-42M14 6L-18-42', U('acier'), 6), 'pop')}</g>`
        + IN(W / 2, tel ? 90 : 90, k.couper - 0.2, affiche('Voilà où couper', VE, 30), 'stamp', { z: k.histoire - 0.3 })
        + IN(W / 2, tel ? 668 : 434, k.jamais - 0.5, chip(tel ? 'Le compte ne vient|jamais de la facture' : 'Le numéro de compte ne vient jamais de la facture', VE, 25, { fond: VE }), 'stamp', { z: k.histoire - 0.3 })
        + IN(W / 2, tel ? 100 : 92, k.histoire, affiche(tel ? 'Un risque, c’est|une petite histoire' : 'Un risque, c’est une petite histoire', VI, 30), 'pop')
        + IN(W / 2, tel ? 380 : 292, k.histoire + 0.3, cahier(tel ? 360 : 440, tel ? 260 : 230, 'Registre des risques'), 'rise')
        + [0, 1, 2].map((i) => `<g data-id="h${i}">${affiche('histoire', [VI, OR, RG][i], 20, { l: 130 })}</g>`).join('')
        + IN(W / 2, tel ? 570 : 448, k.registre - 0.1, affiche(tel ? 'Le registre : toutes|les histoires' : 'Le registre : le cahier de toutes les histoires', RG, 25), 'stamp'),
      tick(t, $) {
        const q = t > k.change + 0.4; if ($('n0')) { $('n0').style.opacity = q ? 0 : 1; $('n1').style.opacity = q ? 1 : 0; }
        for (let i = 0; i < 3; i++) { const p = pr(t, k.somme + i * 0.25, 1.4, E.in); pose($, 'p' + i, (tel ? 120 : 70) + i * 10 + p * 50, -42 - p * (tel ? 50 : 100) + i * 6, 1, 0, t > k.somme + i * 0.25 ? 1 - cl((p - 0.7) * 3) : 0); }
        for (let i = 0; i < 3; i++) { const a = k.histoire + 0.9 + i * 0.45, p = pr(t, a, 0.9, E.io); pose($, 'h' + i, lerp(W / 2 + (i - 1) * (tel ? 150 : 300), W / 2 + (i % 2 ? 1 : -1) * (tel ? 90 : 110), p), lerp(tel ? 640 : 160, (tel ? 380 : 292) - 10 + i * 34, p), 1, (1 - p) * 20, t > a ? 1 : 0); }
      },
    };
  };

  plans['Les portes et les fenêtres'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = tel ? 240 : 480, cy = tel ? 500 : 396, sc = tel ? 1.15 : 1.1;
    const mail = R(-24, -16, 48, 32, PAP, `rx="4" ${ct(2.5)}`) + L('M-22-14L0 3 22-14', INK, 3);
    const doc = R(-17, -22, 34, 44, PAP, `rx="4" ${ct(2.5)}`) + L('M-9-10h18M-9 0h18M-9 10h11', VI, 3);
    const web = C(0, 0, 20, PAP, ct(2.5)) + L('M-20 0h40M0-20v40', TQ, 2.5) + EL(0, 0, 9, 20, 'none', `stroke="${TQ}" stroke-width="2.5"`);
    const porte = (x, ic) => G(x, -40, R(-30, -44, 60, 84, U('bois'), `rx="8" ${ct(3.5)}`) + C(18, 0, 5, U('or'), ct(2)) + ic);
    const fen = [[-132, mail, k.mail, 'un mail'], [-44, doc, k.document, 'un document'], [44, web, k.page, 'une page web']];
    return {
      html: IN(W / 2, tel ? 96 : 88, k.ou, affiche('Où trouver ces histoires ?', VI, 28), 'pop', { z: k.quatre - 0.2 })
        + IN(W / 2, tel ? 96 : 88, k.quatre - 0.1, affiche(tel ? 'Le tour de la maison|en 4 étapes' : 'Le tour de la maison, en 4 étapes', VE, 28), 'stamp', { z: k.fenetre - 0.3 })
        + IN(W / 2, tel ? 188 : 148, k.dabord - 0.1, chip('1. Les portes et les fenêtres', JA, 24, { fond: NUIT }), 'pop', { z: k.fenetre - 0.3 })
        + IN(cx, cy, t0 + 0.3, K(0, 0, sc, roulotte() + fen.map(([x, ic, a]) => `<g data-fx="fade" data-a="${t0}">${vitre(x, -122, 76, 70, '')}</g>` + `<g data-fx="pop" data-a="${a - 0.2}">${G(x, -122, ic)}</g>`).join('') + [80, 150].map((x) => '').join('') + `<g data-fx="fade" data-a="0">${porte(140, '')}</g>`), 'rise')
        + IN(W / 2, tel ? 96 : 88, k.fenetre, affiche(tel ? 'Une fenêtre :|un texte qu’il lit' : 'Une fenêtre : chaque texte qu’il lit', TQ, 28), 'pop', { z: k.porte - 0.2 })
        + fen.map(([x, ic, a, nom], i) => IN(tel ? 90 + i * 150 : 300 + i * 180, tel ? 190 : 150, a, chip(nom, TQ, 21, { fond: NUIT }), 'drop', { z: k.porte - 0.2 })).join('')
        + IN(W / 2, tel ? 96 : 88, k.porte, affiche(tel ? 'Une porte :|une chose qu’il peut faire' : 'Une porte : chaque chose qu’il peut faire', OR, 28), 'pop', { z: k.surface - 0.3 })
        + IN(cx + 140 * sc, cy - 40 * sc, k.porte + 0.2, C(0, 0, 60, U('h')) + K(0, 0, sc, R(-30, -44, 60, 84, '#ffe9a8', `rx="8" ${ct(3.5)}`) + G(0, 20, perso('robot', 76).replace('f-qui', 'f-mini'))), 'fade')
        + IN(W / 2, tel ? 140 : 100, k.surface - 0.2, enseigne('Surface d’attaque', tel ? 'tout ce qu’il lit,|tout ce qu’il peut faire' : 'tout ce qu’il lit, tout ce qu’il peut faire', tel ? 440 : 520), 'drop', { z: k.devant - 0.3 })
        + IN(W / 2, tel ? 96 : 88, k.devant - 0.1, affiche(tel ? 'Devant chaque fenêtre :|un inconnu peut-il écrire ?' : 'Devant chaque fenêtre : un inconnu peut-il écrire ici ?', RG, 27), 'stamp')
        + gens(tel ? 66 : 190, sol + (tel ? 60 : 30), tel ? 150 : 180, k.inconnu - 0.3, 'voleur', '')
        + `<g data-id="crayon">${L('M0 0L-40 40', INK, 15) + L('M0 0L-40 40', JA, 9) + F('M12-12L-6-4 4 6Z', INK)}</g>`
        + IN(tel ? 240 : 810, tel ? 660 : 250, k.cahier - 1, cahier(tel ? 220 : 210, tel ? 84 : 180, 'Registre') + IN(0, tel ? 20 : 40, k.cahier - 0.3, ok(22), 'stamp'), 'droite')
        + voile(tel ? 240 : 810, tel ? 560 : 378, 'Oui ? Une histoire', k.cahier - 0.5, VE, 23),
      tick(t, $) { const p = pr(t, k.inconnu + 0.2, 0.9, E.io); pose($, 'crayon', lerp(tel ? 100 : 250, cx - 132 * sc + 14 + Math.sin(t * 14) * 5 * (p >= 1), p), lerp(sol, cy - 122 * sc, p), 1, 0, t > k.inconnu + 0.2 && t < k.cahier + 1 ? 1 : 0); },
    };
  };

  plans['La fuite sous le plancher'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), ax = tel ? 124 : 210, bx = tel ? 356 : 710;
    const tuyau = R(-104, -20, 208, 40, U('acier'), `rx="10" ${ct(3.5)}`) + R(-66, -28, 20, 56, U('or'), `rx="5" ${ct(3)}`) + R(46, -28, 20, 56, U('or'), `rx="5" ${ct(3)}`);
    const eclats = many(9, (i) => { const a = (-150 + i * 15) * Math.PI / 180; return L(`M${n(Math.cos(a) * 30)} ${n(Math.sin(a) * 30)}L${n(Math.cos(a) * 88)} ${n(Math.sin(a) * 88)}`, '#9fe8ff', 8); });
    const plancher = many(5, (i) => R(-110 + i * 44, -22, 42, 26, U('bois'), ct(2.5)));
    const lampes = (y) => many(5, (i) => C(-100 + i * 50, y, 20, U('h-ve')) + C(-100 + i * 50, y, 11, '#5cf0a4', ct(2.5)));
    const balle = (i) => C(0, 0, 26, '#8d7a94', `data-id="b${i}" ${ct(3.5)}`) + T(0, 9, String(i + 1), { s: 24 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.logiciel - 0.3}">${IN(W / 2, tel ? 96 : 92, k.deuxieme, affiche('2. Ce qui casse sans bruit', VI, 28), 'pop')}${IN(ax, tel ? 320 : 280, t0 + 0.4, tuyau, 'gauche')}${IN(ax, tel ? 300 : 260, k.eclate, eclats, 'pop')}${voile(ax, tel ? 200 : 160, 'PAF !', k.entends - 0.4, RG, 40)}${IN(ax, tel ? 420 : 370, k.entends, chip('Tu l’entends', RG, 23, { fond: NUIT }), 'pop')}${IN(bx, tel ? 360 : 320, k.fuite, plancher + G(0, 26, tuyau.replace(/-104/, '-104')), 'droite')}<g data-id="goutte">${F('M0-16C8-4 11 2 11 6A11 11 0 0 1-11 6C-11 2-8-4 0-16Z', U('eau'), ct(2))}</g><g data-id="flaque">${EL(0, 0, 1, 12, U('eau'), ct(2.5))}</g>${IN(bx, tel ? 236 : 200, k.six - 0.2, plat(150, 120) + R(-75, -60, 150, 30, RG, 'rx="10"') + T(0, 22, '6 mois', { s: 36, f: INK, w: 900 }) + T(0, 50, 'plus tard', { s: 20, f: INK }), 'drop')}</g>`
        + `<g data-fx="fade" data-a="${k.logiciel - 0.2}" data-z="${k.autre - 0.3}">${IN(ax, tel ? 280 : 260, k.logiciel, plat(tel ? 200 : 260, 190, { f: '#1b1436' }) + T(0, -52, 'Logiciel', { s: 24, f: '#d9def8' }), 'gauche')}${IN(ax, tel ? 300 : 282, k.erreur - 0.2, C(0, 0, 70, U('h-rg')) + chip('⚠ ERREUR', RG, 28, { fond: RG }), 'stamp')}${IN(bx, tel ? 600 : 440, k.claude - 0.2, perso('robot', tel ? 170 : 200), 'rise')}${IN(bx - (tel ? 10 : 80), tel ? 440 : 330, k.clause - 0.3, bulle(tel ? '« Article 12 :|c’est prévu ! »' : '« L’article 12 du contrat|le prévoit, c’est sûr ! »', VI, 'd', 22), 'pop')}</g>`
        + IN(W / 2, tel ? 120 : 104, k.hallu - 0.2, enseigne('Hallucination', 'une invention dite avec assurance', tel ? 440 : 520), 'drop', { z: k.autre - 0.3 })
        + IN(W / 2, tel ? 520 : 390, k.verts - 0.6, plat(tel ? 300 : 340, 90, { f: NUIT }) + lampes(-8) + T(0, 32, 'voyants verts', { s: 19 }), 'rise', { z: k.autre - 0.3 })
        + IN(W / 2, tel ? 120 : 110, k.autre, affiche('Autre fuite : le travail à moitié', VI, 27), 'pop', { z: k.demande - 0.3 })
        + [0, 1, 2, 3, 4].map((i) => IN(tel ? 60 + i * 90 : 200 + i * 140, tel ? 320 : 280, k.cinq - 0.4 + i * 0.12, AMB('bob', 10, 2.2, balle(i), i * 0.2), 'pop', { z: k.demande - 0.3 })).join('')
        + gens(W / 2, tel ? 590 : 446, tel ? 140 : 120, k.cinq - 0.2, 'robot', '', { z: k.demande - 0.3 })
        + voile(tel ? 240 : 480, tel ? 420 : 190, '3 sur 5', k.trois, RG, 34, { z: k.personne - 0.2 }) + voile(tel ? 240 : 480, tel ? 420 : 190, 'Personne ne le dit', k.personne - 0.1, GR, 28, { z: k.demande - 0.3 })
        + IN(W / 2, tel ? 110 : 104, k.demande, affiche('Pour chaque panne :', RG, 28), 'pop')
        + IN(W / 2, tel ? 220 : 200, k.comment - 0.2, affiche(tel ? 'Comment l’apprendrait-on,|et quand ?' : 'Comment l’apprendrait-on,|et combien de temps après ?', TQ, 27), 'stamp')
        + gens(tel ? 120 : 260, sol + (tel ? 20 : 20), tel ? 180 : 190, k.client - 0.4, 'client', '') + IN(tel ? 150 : 300, tel ? 410 : 344, k.client, bulle(tel ? 'Dans 3|semaines…' : 'Par un client, dans 3 semaines…', RG, 'g', 23), 'pop')
        + IN(tel ? 360 : 780, tel ? 500 : 380, k.client + 0.4, R(-34, -170, 68, 210, PAP, `rx="34" ${ct(4)}`) + `<g data-id="merc">${R(-18, -40, 36, 60, RG, 'rx="12"')}</g>` + T(0, 74, 'Le risque', { s: 24, w: 900 }), 'rise')
        + voile(tel ? 360 : 780, tel ? 298 : 172, 'Il monte', k.monte - 0.3, RG, 27),
      tick(t, $) {
        const gx = bx + 20, y0 = tel ? 400 : 358; const q = (t * 0.9) % 1;
        pose($, 'goutte', gx, y0 + q * q * (sol - y0 - 10), 1, 0, t > k.fuite + 0.5 ? 1 : 0);
        pose($, 'flaque', gx, sol + 2, 1, 0, t > k.fuite + 1 ? 1 : 0); $('flaque')?.firstChild.setAttribute('rx', n(12 + 90 * pr(t, k.fuite + 1, 5)));
        for (let i = 0; i < 5; i++) $('b' + i)?.setAttribute('fill', i < 3 && t > k.trois - 0.2 + i * 0.25 ? VE : GR);
        const m = $('merc'); if (m) { const h = 50 + 150 * pr(t, k.monte - 0.5, 1.2, E.back); m.firstChild.setAttribute('y', n(20 - h)); m.firstChild.setAttribute('height', n(h)); }
      },
    };
  };

  plans['Le gardien qui dort'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = tel ? 240 : 480, vx = tel ? 70 : 170;
    const table = R(-120, 0, 240, 22, U('bois'), `rx="6" ${ct(3.5)}`) + L('M-96 22v70M96 22v70', INK, 14) + L('M-96 22v70M96 22v70', U('bois'), 8);
    return {
      html: gens(vx, tel ? sol : sol, tel ? 160 : 200, t0 + 0.1, 'virginie', tel ? '' : 'Virginie', { z: k.lit - 0.3 })
        + IN(vx + (tel ? 20 : 40), tel ? 430 : 230, k.mais, bulle(tel ? 'Une comptable|relit chaque|paiement, non ?' : 'Une comptable relit|chaque paiement. Ça va, non ?', RG, 'g', 22), 'pop', { z: k.cinq - 0.2 })
        + IN(cx + (tel ? 40 : 0), sol - (tel ? 40 : 30), k.comptable - 0.3, `<g data-id="tete">${perso('expert', tel ? 190 : 220)}</g>`, 'rise', { z: k.fausse - 0.4 })
        + IN(cx + (tel ? 40 : 0), sol - (tel ? 96 : 92), k.comptable - 0.3, table, 'rise', { z: k.fausse - 0.4 })
        + IN(cx + (tel ? 110 : 150), sol - (tel ? 96 : 92), k.cinq - 0.2, many(12, (i) => R(-40 + (i % 3) * 3, -16 - i * 14, 80, 12, PAP, `rx="3" ${ct(2)}`)), 'drop', { z: k.fausse - 0.4 })
        + voile(tel ? 370 : 760, tel ? 292 : 190, '500 par jour', k.cinq, VI, 28, { z: k.pct - 0.3 })
        + voile(W / 2, tel ? 110 : 100, 'Au début, elle lit', k.lit - 0.3, VE, 27, { z: k.mois - 0.3 })
        + voile(W / 2, tel ? 110 : 100, 'Au bout d’un mois, elle clique', k.mois - 0.2, OR, 27, { z: k.pct - 0.3 })
        + IN(W / 2, tel ? 150 : 140, k.pct - 0.2, plat(250, 130, { f: NUIT, c: '#dca038', e: 6 }) + T(0, 8, '99 %', { s: 66, w: 900, f: JA }) + T(0, 46, 'd’accords', { s: 22 }), 'stamp', { z: k.dort - 0.3 })
        + IN(tel ? 120 : 190, tel ? 276 : 200, k.juste - 0.2, affiche('Tout est juste ?', VE, 24), 'pop', { z: k.dort - 0.3 })
        + IN(tel ? 350 : 800, tel ? 250 : 300, k.personne - 0.2, affiche(tel ? 'Ou personne|ne lit ?' : 'Ou personne ne lit ?', RG, 24), 'pop', { z: k.dort - 0.3 })
        + voile(W / 2, tel ? 668 : 466, 'Le chiffre ne le dit pas', k.chiffre, GR, 26, { z: k.dort - 0.3 })
        + IN(cx + (tel ? 110 : 90), tel ? 326 : 270, k.dort - 0.2, AMB('bob', 8, 2.4, T(0, 0, 'z', { s: 34, f: '#d9def8' }) + T(30, -28, 'Z', { s: 46, f: '#d9def8' }) + T(72, -64, 'Z', { s: 60, f: '#d9def8' })), 'pop', { z: k.fausse - 0.4 })
        + IN(W / 2, tel ? 120 : 110, k.dort - 0.1, affiche(tel ? 'Un gardien qui dort|n’est pas une protection' : 'Un gardien qui dort n’est pas une protection', RG, 28), 'stamp', { z: k.fausse - 0.3 })
        + voile(tel ? 240 : 780, tel ? 668 : 340, tel ? 'Un risque, au registre' : 'Un risque de plus,|au registre', k.risque - 0.1, RG, 24, { z: k.fausse - 0.3 })
        + IN(W / 2, tel ? 110 : 100, k.fausse - 0.3, affiche(tel ? 'Glisse une fausse|facture' : 'Glisse une fausse facture de temps en temps', VI, 27), 'pop')
        + gens(tel ? 370 : 700, sol, tel ? 200 : 230, k.fausse - 0.3, 'expert', '')
        + [0, 1, 2].map((i) => `<g data-id="f${i}">${K(0, 0, 1.1, facture(i === 1))}</g>`).join('')
        + IN(tel ? 150 : 520, tel ? 300 : 230, k.attrape - 0.2, affiche(tel ? 'Est-ce qu’elle|l’attrape ?' : 'Est-ce qu’elle l’attrape ?', VE, 27), 'stamp'),
      tick(t, $) {
        const h = $('tete'); if (h) { const p = pr(t, k.dort - 0.4, 0.8, E.io); h.setAttribute('transform', `rotate(${n(p * 9 + Math.sin(t * 2) * p * 2)})`); }
        for (let i = 0; i < 3; i++) { const p = cl((t - k.fausse - i * 0.7) / 2.6); pose($, 'f' + i, lerp(-60, (tel ? 240 : 540) + i * 10, p), sol - (tel ? 70 : 80) - Math.sin(p * Math.PI) * 60, 1, (1 - p) * -30 + i * 6, t > k.fausse + i * 0.7 ? 1 : 0); }
      },
    };
  };

  plans['Le robinet ouvert'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), tx = tel ? 120 : 250, ty = tel ? 300 : 200;
    const tonneau = F('M-80-70Q-96 0-80 70H80Q96 0 80-70Z', U('bois'), ct(4)) + [-48, 48].map((y) => R(-90, y - 7, 180, 14, U('acier'), `rx="5" ${ct(2.5)}`)).join('') + T(0, 9, 'tokens', { s: 30, f: PAP, w: 900 }) + R(78, 16, 42, 20, U('or'), ct(3)) + R(106, 16, 22, 40, U('or'), `rx="5" ${ct(3)}`) + R(86, -6, 12, 26, U('or'), ct(2.5)) + R(68, -12, 48, 10, RG, `rx="5" ${ct(2.5)}`);
    const doc = (i) => R(-50, -8, 100, 15, PAP, `rx="3" ${ct(2)}`) + L('M-36 0h60', '#c9a67c', 3);
    const dx = tel ? 370 : 760, base = tel ? 590 : 428;
    return {
      html: IN(W / 2, tel ? 92 : 90, k.troisieme, affiche('3. Le robinet qu’on laisse ouvert', VI, 26), 'pop', { z: k.phrase - 0.2 })
        + IN(tx, ty, k.robinet - 0.3, tonneau, 'drop', { z: k.dix - 0.3 }) + `<g data-fx="fade" data-a="0" data-z="${k.dix - 0.3}"><g data-id="jet">${R(-7, 0, 14, 1, U('eau'), 'rx="6"')}</g></g>`
        + gens(tel ? 60 : 110, sol, tel ? 140 : 160, k.phrase - 0.4, 'client', tel ? '' : 'Un visiteur', { o: { v: 2 }, z: k.ouvre - 0.3 })
        + IN(tel ? 230 : 130, tel ? 466 : 396, k.contrats - 0.2, bulle(tel ? '« Compare tous|les contrats »' : '« Compare tous les contrats,|clause par clause »', VI, tel ? 'd' : 'g', 23), 'pop', { z: k.ouvre - 0.3 })
        + voile(tel ? 130 : 430, tel ? 140 : 150, '50 tokens', k.cinquante - 0.1, VE, 34, { z: k.wallet - 0.3 })
        + gens(tel ? 250 : 530, sol, tel ? 170 : 190, k.ouvre - 0.2, 'robot', '', { z: k.rien - 0.3 })
        + `<g data-fx="fade" data-a="${k.ouvre - 0.2}" data-z="${k.dix - 0.3}">${many(20, (i) => `<g data-id="d${i}">${doc(i)}</g>`)}</g>`
        + IN(dx, tel ? 160 : 112, k.tour - 0.2, plat(tel ? 180 : 210, 96, { f: NUIT, c: '#dca038' }) + T(0, -12, 'tokens lus', { s: 20 }) + `<g data-id="cpt">${T(0, 32, '0', { s: 36, f: JA, w: 900 })}</g>`, 'pop', { z: k.dix - 0.3 })
        + voile(tel ? 140 : 340, tel ? 396 : 374, tel ? 'Il relit tout' : 'Il relit tout depuis le début', k.relit - 0.1, OR, 23, { z: k.rien - 0.3 })
        + voile(tel ? 130 : 610, tel ? 470 : 150, '20 tours', k.vingt, VI, 28, { z: k.rien - 0.3 })
        + voile(tel ? 150 : 400, tel ? 520 : 318, tel ? 'Pour lui : 0 €' : 'Au visiteur : rien', k.rien - 0.1, GR, 25, { z: k.wallet - 0.3 })
        + voile(tel ? 150 : 400, tel ? 590 : 390, 'Le reste : pour toi', k.reste - 0.1, RG, 27, { z: k.wallet - 0.3 })
        + IN(W / 2, tel ? 140 : 110, k.wallet - 0.2, enseigne('Denial of wallet', 'vider le portefeuille de quelqu’un', tel ? 440 : 500), 'drop', { z: k.dix - 0.2 })
        + IN(tel ? 280 : 500, tel ? 520 : 360, k.wallet, F('M-62-44Q0-70 62-44L74 40Q0 66-74 40Z', '#7c3f28', ct(4)) + L('M-62-44Q0-18 62-44', U('or'), 7) + C(0, -30, 9, U('or'), ct(2.5)), 'pop', { z: k.dix - 0.3 })
        + `<g data-fx="fade" data-a="${k.wallet}" data-z="${k.dix - 0.3}">${many(6, (i) => `<g data-id="c${i}">${piece(17)}</g>`)}</g>`
        + IN(W / 2, tel ? 110 : 104, k.dix - 0.1, affiche(tel ? '« 10 demandes par minute » ?' : '« Dix demandes par minute » ?', RG, 28), 'pop', { z: k.compte - 0.3 })
        + IN(tel ? 240 : 300, tel ? 300 : 280, k.dix, R(-80, 40, 160, 24, U('acier'), `rx="6" ${ct(3)}`) + R(-12, -60, 24, 100, U('or'), ct(3)) + `<g data-id="tour">${L('M-66 0h132M0-14v28', U('acier'), 13) + C(0, 0, 11, RG, ct(2.5))}</g>` + T(0, 96, '10 / min : ça passe', { s: 24, w: 900 }), 'rise')
        + IN(tel ? 240 : 680, tel ? 510 : 290, k.dix + 0.6, affiche(tel ? '10 × 2,1 millions|de tokens par minute' : '10 × 2,1 millions|de tokens par minute', OR, 27), 'stamp')
        + IN(W / 2, tel ? 110 : 104, k.compte - 0.2, affiche(tel ? 'Compte les tokens,|pas les demandes' : 'Compte les tokens, pas les demandes', VE, 30), 'stamp'),
      tick(t, $) {
        const j = $('jet'); if (j) { const o = pr(t, k.ouvre, 0.6), y = ty + 56; j.setAttribute('transform', `translate(${tx + 117} ${y})`); const r = j.firstChild; r.setAttribute('height', n(Math.max(1, (sol - y) * o))); }
        const p = cl((t - k.tour + 0.3) / (k.millions - k.tour + 0.8));
        for (let i = 0; i < 20; i++) pose($, 'd' + i, dx + ((i * 7) % 5) * 3 - 6, base - i * (tel ? 14 : 12), 1, ((i * 37) % 7) - 3, p * 20 > i ? 1 : 0);
        const v = p >= 1 ? '2,1 M' : String(Math.round(Math.floor(p * 20) * (Math.floor(p * 20) + 1) / 2 * 10)).replace(/(?=\d{3}$)(?<=\d)/, '\u00a0') + ' k'; const c = $('cpt'); if (c) c.firstChild.textContent = v;
        for (let i = 0; i < 6; i++) { const q = ((t - k.wallet) * 0.8 + i / 6) % 1; pose($, 'c' + i, (tel ? 280 : 500) + (i % 2 ? 1 : -1) * q * (tel ? 130 : 220), (tel ? 490 : 330) - Math.sin(q * Math.PI) * 90 + q * 110, 1, 0, t > k.wallet ? 1 - cl((q - 0.75) * 4) : 0); }
        const u = $('tour'); if (u) u.setAttribute('transform', `rotate(${n(t * 60 % 360)})`);
      },
    };
  };

  plans['Le voisin qui prend tout'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), xs = tel ? [88, 240, 392] : [300, 480, 660], ay = tel ? 360 : 300;
    const appart = (x, i) => G(x, ay, R(tel ? -70 : -84, -90, tel ? 140 : 168, 180, U('velours'), `rx="10" ${ct(3.5)}`) + R(tel ? -58 : -70, -72, tel ? 116 : 140, 144, '#ffe9bd', `rx="6" ${ct(2.5)}`) + F(`M${tel ? -76 : -90}-90L0-128 ${tel ? 76 : 90}-90Z`, U('bois'), ct(3.5)));
    const douche = (x, i) => L(`M${x - 34} ${ay - 72}v18h30`, INK, 9) + F(`M${x - 16} ${ay - 54}h30l8 12h-46z`, U('acier'), ct(2.5)) + `<g data-id="dou${i}">${L(`M${x - 14} ${ay - 36}v60M${x} ${ay - 36}v66M${x + 14} ${ay - 36}v60`, '#3fa8e0', 6, 'stroke-dasharray="10 12" data-amb="dash" data-m="44" data-p="1"')}</g>`;
    const compteur = C(0, 0, 30, PAP, ct(4)) + L('M0 0L14-16', RG, 5) + C(0, 0, 5, INK);
    const tuyau = tel ? 'M240 150V218M88 218H392M88 218V242M240 218V242M392 218V242' : 'M480 100V160M300 160H660M300 160V180M480 160V180M660 160V180';
    return {
      html: IN(W / 2, tel ? 92 : 80, k.immeuble - 0.2, affiche('Un immeuble, une arrivée d’eau', VI, 24), 'pop', { z: k.clients - 0.3 })
        + IN(W / 2, tel ? 92 : 80, k.clients - 0.1, affiche(tel ? 'Une seule réserve|de tokens pour tous' : 'Tous tes clients : la même réserve de tokens', OR, 24), 'pop', { z: k.noisy - 0.3 })
        + `<g data-fx="fade" data-a="${t0 + 0.2}">${L(tuyau, INK, 18) + L(tuyau, '#3fa8e0', 10)}${xs.map(appart).join('')}</g>`
        + [1, 2].map((i) => douche(xs[i], i) + IN(xs[i], ay + 60, t0 + 0.6 + i * 0.2, perso('client', tel ? 116 : 130, { v: i }), 'rise')).join('')
        + IN(xs[0], ay + 50, k.piscine - 0.5, F('M-60-6Q0 22 60-6L52 22Q0 44-52 22Z', TQ, ct(3)) + `<g data-id="pisc">${EL(0, -6, 56, 14, U('eau'), ct(2.5))}</g>`, 'pop') + IN(xs[0], ay + 32, k.piscine - 0.4, perso('client', tel ? 100 : 112, { v: 3 }), 'rise')
        + voile(xs[0], ay + (tel ? 122 : 118), 'Sa piscine', k.piscine, TQ, 21, { z: k.compteur - 0.3 }) + voile(xs[2] - (tel ? 40 : 0), ay + (tel ? 162 : 118), 'Ta douche s’arrête', k.douche + 0.2, RG, 21, { z: k.refus - 0.3 })
        + [1, 2].map((i) => voile(xs[i], ay - 30, 'Refus', k.refus - 0.1 + i * 0.15, RG, 24, { z: k.compteur - 0.3 })).join('')
        + IN(W / 2, tel ? 120 : 90, k.noisy - 0.2, enseigne('Noisy neighbor', 'le voisin bruyant', tel ? 420 : 440), 'drop', { z: k.compteur - 0.3 })
        + xs.map((x, i) => IN(x, tel ? 228 : 172, k.compteur + i * 0.25, K(0, 0, tel ? 0.9 : 0.9, compteur), 'drop')).join('')
        + IN(W / 2, tel ? 110 : 80, k.compteur, affiche(tel ? 'Un compteur|par appartement' : 'Un compteur à chaque appartement', VE, 25), 'pop', { z: k.ferme - 0.3 })
        + voile(W / 2, tel ? 530 : 460, 'Un plafond par client', k.plafond - 0.1, VE, 26, { z: k.demander - 0.3 })
        + IN(W / 2, tel ? 100 : 80, k.ferme - 0.2, affiche(tel ? 'Plafond ferme :|ton programme l’applique' : 'Un plafond ferme, que ton programme applique', VE, 25), 'stamp', { z: k.vanne - 0.3 })
        + IN(W / 2, tel ? 550 : 470, k.demander, chip(tel ? 'Demander à Claude : ça aide|mais ça ne coupe pas l’eau' : 'Demander à Claude : ça aide, mais ça ne coupe pas l’eau', OR, 23, { fond: NUIT }), 'rise', { z: k.vanne - 0.3 })
        + IN(W / 2, tel ? 100 : 80, k.vanne - 0.1, affiche(tel ? 'La vanne générale :|dernier recours' : 'La vanne générale : dernier recours', RG, 24), 'pop')
        + IN(tel ? 408 : 830, tel ? 168 : 160, k.vanne, `<g data-id="vanne">${C(0, 0, 34, 'none', `stroke="${INK}" stroke-width="15"`) + C(0, 0, 34, 'none', `stroke="${RG}" stroke-width="9"`) + L('M-32 0h64M0-32v64', RG, 7)}</g>`, 'pop')
        + gens(tel ? 60 : 100, tel ? 640 : 446, tel ? 120 : 170, k.visiteur - 0.5, 'voleur', '')
        + voile(tel ? 270 : 480, tel ? 600 : 466, tel ? 'Seule : un visiteur malveillant|coupe tout l’immeuble' : 'Seule, un visiteur malveillant coupe tout l’immeuble', k.visiteur, RG, 22),
      tick(t, $) {
        const coupe = (t > k.douche - 0.2 && t < k.compteur) || t > k.visiteur + 0.8;
        for (const i of [1, 2]) { const d = $('dou' + i); if (d) d.style.opacity = coupe ? 0 : 1; }
        const p = $('pisc'); if (p) p.setAttribute('transform', `scale(${n(0.5 + 0.6 * pr(t, k.piscine, 4))})`);
        pose($, 'vanne', 0, 0, 1, pr(t, k.visiteur + 0.4, 0.8) * 270);
      },
    };
  };

  plans['Les briques des autres'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), w = tel ? 210 : 200;
    const brique = (txt, c, larg = w) => R(-larg / 2, -38, larg, 76, c, `rx="10" ${ct(4)}`) + [-1, 0, 1].map((i) => EL(i * larg * 0.28, -40, 20, 8, c, ct(3))).join('') + T(0, 10, txt, { s: 26, f: '#fff', w: 900, max: larg - 16 });
    const b = [['Le modèle', VI, k.modele], ['Bibliothèques', TQ, k.biblio], ['Services branchés', OR, k.services], ['Skills', RG, k.skills]];
    const pos = (i) => (tel ? [i % 2 ? 354 : 126, i < 2 ? 410 : 330] : [260 + (i % 2) * 220, 396 - Math.floor(i / 2) * 82]);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.travaux - 0.3}">${IN(W / 2, tel ? 92 : 90, k.briques - 0.2, affiche(tel ? '4. Les briques que tu|n’as pas fabriquées' : '4. Les briques que tu n’as pas fabriquées', VI, 26), 'pop', { z: k.supply - 0.3 })}${b.map((x, i) => IN(pos(i)[0], pos(i)[1], t0 + 0.3 + i * 0.15, R(-w / 2, -38, w, 76, 'none', 'rx="10" stroke="#fff" stroke-width="4" stroke-dasharray="12 9" opacity=".7"') + T(0, 12, '?', { s: 36 }), 'fade', { z: x[2] - 0.2 })).join('')}${b.map(([txt, c, a], i) => IN(pos(i)[0], pos(i)[1], a - 0.2, `<g data-id="br${i}">${brique(txt, c)}</g>`, 'drop')).join('')}${IN(W / 2, tel ? 130 : 110, k.supply - 0.2, enseigne('Supply chain', 'les briques des autres', tel ? 400 : 440), 'drop', { z: k.piege - 0.3 })}`
        + IN(tel ? 420 : 860, tel ? 170 : 140, k.dors - 0.3, C(0, 0, 70, U('h')) + C(0, 0, 32, '#f4f0ff') + C(12, -9, 27, '#241445'), 'haut') + IN(tel ? 90 : 720, sol, k.dors - 0.2, perso('albert', tel ? 150 : 190), 'rise', { z: k.autrement - 0.3 }) + IN(tel ? 160 : 750, tel ? 550 : 230, k.dors, AMB('bob', 6, 2, T(0, 0, 'z', { s: 30, f: '#d9def8' }) + T(24, -24, 'Z', { s: 44, f: '#d9def8' })), 'pop', { z: k.autrement - 0.3 })
        + IN(W / 2, tel ? 140 : 110, k.piege - 0.1, affiche(tel ? 'Elles changent|pendant que tu dors' : 'Elles changent pendant que tu dors', RG, 30), 'stamp')
        + voile(W / 2, tel ? 250 : 190, tel ? 'Ce matin, l’agent|agit autrement' : 'Ce matin, l’agent agit autrement', k.autrement - 0.1, OR, 26) + '</g>'
        + `<g data-fx="fade" data-a="${k.travaux - 0.2}" data-z="${k.conseille - 0.3}">${IN(W / 2, tel ? 92 : 90, k.travaux, affiche('Comme pour des travaux', VI, 28), 'pop')}${IN(tel ? 240 : 300, tel ? 360 : 300, k.travaux + 0.2, K(0, 0, tel ? 1.5 : 1.7, brique('Le modèle', VI)), 'rise')}`
        + [['Vérifie d’où elle vient', k.origine - 0.2, TQ], ['Lis la notice', k.notice - 0.2, OR], ['Garde exactement celle-là', k.garde - 0.1, VE], ['Aucun remplacement|sans ton accord', k.accord - 0.5, RG]].map(([m, a, c], i) => IN(tel ? 240 : 710, (tel ? 468 : 170) + i * (tel ? 62 : 72), a, affiche(m.replace('|', tel ? ' ' : '|'), c, 24, { l: tel ? 420 : 340 }), 'droite')).join('')
        + IN(tel ? 360 : 400, tel ? 290 : 226, k.garde, C(0, 0, 24, U('or'), ct(3)) + L('M0 20v40', INK, 9) + C(-7, -7, 6, '#fff', 'opacity=".7"'), 'drop') + '</g>'
        + IN(W / 2, tel ? 92 : 88, k.conseille, affiche(tel ? 'Claude conseille une brique|qui n’existe pas' : 'Claude te conseille une brique qui n’existe pas', VI, 25), 'pop', { z: k.slop - 0.3 })
        + gens(tel ? 90 : 170, sol, tel ? 150 : 180, k.conseille - 0.2, 'robot', '')
        + IN(tel ? 240 : 440, tel ? 300 : 280, k.conseille + 0.4, `<rect x="-105" y="-40" width="210" height="80" rx="10" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 9"/>` + T(0, 14, '?', { s: 42 }), 'pop', { z: k.fausse - 0.2 })
        + IN(tel ? 240 : 440, tel ? 300 : 280, k.fausse - 0.2, brique('super-paquet', '#5a5068') + G(0, -6, F('M-66-18h132l-8 24q-24 12-44-6h-28q-20 18-44 6z', INK) + C(-34, -4, 8, '#fff') + C(34, -4, 8, '#fff')), 'stamp', { z: k.magasin - 0.4 })
        + gens(tel ? 390 : 730, sol, tel ? 160 : 190, k.malin - 0.2, 'voleur', '')
        + IN(W / 2, tel ? 140 : 110, k.slop - 0.2, enseigne('Slopsquatting', 'un paquet inventé, puis piégé', tel ? 420 : 460), 'drop')
        + IN(tel ? 240 : 440, tel ? 420 : 370, k.magasin - 0.5, plat(tel ? 300 : 320, 130, { f: '#1e3a34', c: '#5cf0a4', e: 5 }) + T(0, -22, 'Ton magasin', { s: 30, f: '#8fffc0', w: 900 }) + [-90, 0, 90].map((x, i) => G(x, 26, R(-34, -18, 68, 36, [VI, TQ, OR][i], `rx="6" ${ct(2.5)}`) + T(0, 8, '✓', { s: 24 }))).join(''), 'rise')
        + voile(W / 2, tel ? 668 : 466, 'N’achète que chez toi', k.magasin - 0.2, VE, 27),
      tick(t, $) { for (let i = 0; i < 4; i++) { const g = $('br' + i); if (g) { const p = cl((t - k.dors - 0.4 - i * 0.3) / 0.7); g.setAttribute('transform', `scale(${n(Math.abs(Math.cos(p * Math.PI)) * 0.95 + 0.05)} 1)`); g.style.filter = p > 0.5 ? 'hue-rotate(110deg)' : ''; } } },
    };
  };

  plans['Un seul fournisseur'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = W / 2;
    const tente = (w) => F(`M${-w} 40L0-90 ${w} 40Z`, U('velours'), ct(4)) + R(-w + 14, 40, 2 * w - 28, 90, U('velours'), ct(4)) + [-1, 0, 1].map((i) => F(`M0-90L${i * w * 0.5 - 14} 40h28z`, PAP, 'opacity=".5"')).join('') + R(-26, 70, 52, 60, NUIT, ct(3)) + L('M0-90v-30', INK, 5) + F('M0-120l34 10-34 10z', JA, ct(2.5));
    const extincteur = R(-34, -50, 68, 130, RG, `rx="22" ${ct(4)}`) + R(-14, -72, 28, 24, U('acier'), `rx="5" ${ct(3)}`) + L('M8-68q44-6 44 40', INK, 10) + T(0, 24, 'VIDE', { s: 27, f: '#fff', w: 900 });
    const magasin = (nom, c) => plat(tel ? 170 : 200, 110, { c }) + R(tel ? -85 : -100, -55, tel ? 170 : 200, 30, c, 'rx="10"') + T(0, -32, nom, { s: 20 }) + R(-22, 0, 44, 55, U('bois'), ct(3));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.deuxieme - 0.3}">${IN(cx, tel ? 100 : 100, k.panne - 0.4, affiche(tel ? 'Le fournisseur du modèle|tombe en panne' : 'Et si le fournisseur du modèle tombe en panne ?', RG, 27), 'pop')}${IN(cx, tel ? 420 : 300, t0 + 0.2, tente(tel ? 150 : 170), 'rise')}${IN(cx, tel ? 420 : 300, t0 + 0.4, `<g data-id="cable">${L(`M0-90Q${tel ? 190 : 300}-150 ${tel ? 220 : 380}-60`, JA, 6)}</g>`, 'fade')}${voile(cx, tel ? 600 : 460, 'Tout s’arrête le même jour', k.tout - 0.2, RG, 28)}</g>`
        + gens(tel ? 70 : 130, sol, tel ? 160 : 200, k.deuxieme - 0.6, 'albert', 'Albert', { z: k.plan - 0.3 })
        + IN(tel ? 190 : 270, tel ? 360 : 170, k.deuxieme - 0.2, bulle(tel ? 'Un deuxième|magasin !' : 'Prenons un deuxième magasin !', VE, 'g', 23), 'pop', { z: k.entrepot - 0.3 })
        + IN(tel ? 128 : 420, tel ? 210 : 220, k.attention - 0.2, magasin('Enseigne 1', VI), 'drop', { z: k.plan - 0.3 }) + IN(tel ? 352 : 720, tel ? 210 : 220, k.attention + 0.2, magasin('Enseigne 2', TQ), 'drop', { z: k.plan - 0.3 })
        + DRAW(tel ? 'M128 268Q140 400 225 440' : 'M420 278Q450 350 540 368', JA, 7, k.entrepot - 0.3, 0.6, `data-z="${k.plan - 0.3}" stroke-dasharray="1 1"`) + DRAW(tel ? 'M352 268Q340 400 255 440' : 'M720 278Q690 350 600 368', JA, 7, k.entrepot - 0.3, 0.6, `data-z="${k.plan - 0.3}" stroke-dasharray="1 1"`)
        + IN(tel ? 240 : 570, tel ? 480 : 390, k.entrepot, F('M-100 40V-22L-50-48V-22L0-48V-22L50-48V-22L100-48V40Z', U('acier'), ct(4)) + T(0, 22, 'Même entrepôt ?', { s: 21, f: INK, w: 900 }), 'rise', { z: k.plan - 0.3 })
        + voile(tel ? 300 : 570, tel ? 580 : 462, 'Vérifie qui est derrière', k.verifie - 0.1, RG, 24, { z: k.plan - 0.3 })
        + IN(cx, tel ? 100 : 96, k.plan - 0.2, affiche(tel ? 'Un plan de secours|jamais essayé…' : 'Un plan de secours jamais essayé…', VI, 28), 'pop', { z: k.simple - 0.3 })
        + IN(tel ? 240 : 400, tel ? 330 : 290, k.vide - 0.6, K(0, 0, tel ? 1.2 : 1.4, extincteur), 'drop', { z: k.simple - 0.3 }) + voile(tel ? 240 : 640, tel ? 480 : 250, '…c’est un extincteur vide', k.vide - 0.1, RG, 25, { z: k.simple - 0.3 }) + voile(tel ? 240 : 640, tel ? 560 : 340, 'Fais l’exercice', k.exercice - 0.1, VE, 30, { z: k.simple - 0.3 })
        + IN(cx, tel ? 96 : 92, k.simple - 0.2, affiche('Parfois, le plus simple suffit', VE, 28), 'pop', { z: k.heures - 0.3 })
        + IN(tel ? 240 : 280, tel ? 240 : 300, k.file - 0.4, R(-150, 10, 300, 70, U('bois'), `rx="8" ${ct(4)}`) + [0, 1, 2, 3, 4].map((i) => G(-112 + i * 56, -14, K(0, 0, 0.85, facture()))).join('') + T(0, 54, 'File d’attente', { s: 24, w: 900, f: PAP }), 'gauche', { z: k.heures - 0.3 })
        + gens(tel ? 300 : 700, sol, tel ? 180 : 210, k.main - 0.6, 'employe', '', { z: k.heures - 0.3 }) + IN(tel ? 240 : 700, tel ? 384 : 160, k.main - 0.3, chip('Quelques-unes à la main', TQ, 24, { fond: NUIT }), 'pop', { z: k.heures - 0.3 })
        + IN(cx, tel ? 100 : 96, k.heures - 0.5, affiche('Ou accepter un arrêt', VI, 30), 'pop')
        + gens(tel ? 370 : 730, sol, tel ? 180 : 220, k.heures - 0.4, 'virginie', 'Virginie')
        + IN(tel ? 160 : 390, tel ? 320 : 280, k.heures, plat(tel ? 280 : 360, 210) + T(0, -50, 'Risque accepté', { s: 27, f: VI, w: 900 }) + T(0, 8, '2 h d’arrêt', { s: 46, f: INK, w: 900 }), 'rise')
        + IN(tel ? 200 : 440, tel ? 392 : 350, k.ecrire - 0.1, G(0, 0, chip('écrit ✓', VE, 28, { fond: VE })), 'stamp'),
      tick(t, $) { const c = $('cable'); if (c) { const p = pr(t, k.tout - 0.3, 0.5, E.in); c.setAttribute('transform', `rotate(${n(p * 30)} 0 -90)`); c.style.opacity = 1 - p * 0.6; } },
    };
  };

  plans['Trois notes'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), xs = tel ? [86, 240, 394] : [230, 480, 730];
    const q = [['Souvent ?', 'chef', k.souvent, '4', VI], ['Mal ?', 'leon', k.mal, '5', RG], ['Caché ?', 'albert', k.temps, '4', TQ]];
    const carton = (i, c) => L('M0 10v60', INK, 9) + L('M0 10v60', U('bois'), 5) + R(-48, -76, 96, 96, PAP, `rx="12" ${ct(4)}`) + R(-48, -76, 96, 20, c, 'rx="9"') + `<g data-id="q${i}">${T(0, 2, '?', { s: 56, f: GR, w: 900 })}</g><g data-id="v${i}" opacity="0">${T(0, 2, q[i][3], { s: 60, f: INK, w: 900 })}</g>`;
    return {
      html: IN(W / 2, tel ? 96 : 92, k.tour, affiche('Le tour est fini : il faut classer', VI, 25), 'pop', { z: k.souvent - 0.4 })
        + voile(W / 2, tel ? 170 : 150, 'Trois notes, de 1 à 5', k.notes - 0.1, VE, 30, { z: k.multiplie - 0.3 })
        + q.map(([nom, who, a, v, c], i) => gens(xs[i], sol + (tel ? 20 : 10), tel ? 160 : 180, k.classer + i * 0.25, who, '') + IN(xs[i], tel ? 368 : 210, Math.min(k.notes + i * 0.2, a - 0.2), carton(i, c), 'pop') + IN(xs[i], tel ? 254 : 100, a - 0.2, affiche(nom, c, 26, { l: tel ? 146 : 200 }), 'drop', { z: k.multiplie - 0.3 })).join('')
        + IN(W / 2, tel ? 110 : 90, k.piegee - 0.2, affiche('La facture piégée', RG, 30), 'pop', { z: k.accord - 0.3 })
        + IN(W / 2, tel ? 110 : 90, k.multiplie - 0.2, affiche('Multiplie les trois', VI, 30), 'pop', { z: k.piegee - 0.2 })
        + [0, 1].map((i) => IN((xs[i] + xs[i + 1]) / 2, tel ? 344 : 186, k.quatre + i * 0.6, C(0, 0, 25, U('or'), ct(3)) + T(0, 11, '×', { s: 34, f: INK, w: 900 }), 'stamp')).join('')
        + IN(W / 2, tel ? 208 : 326, k.total - 0.2, C(0, 0, 120, U('h')) + plat(tel ? 280 : 250, 92, { f: NUIT, c: '#dca038', e: 6 }) + T(0, 22, '= 80', { s: 60, f: JA, w: 900 }), 'stamp', { z: k.accord - 0.3 })
        + IN(W / 2, tel ? 100 : 86, k.accord - 0.2, affiche(tel ? 'D’abord : que vaut|un « 5 » ?' : 'D’abord, se mettre d’accord : que vaut un « 5 » ?', VE, 28), 'stamp')
        + q.map((x, i) => IN(xs[i], tel ? 240 : 262, k.sien - 0.6 + i * 0.25, chip(['5 = ?', '5 = ??', '5 = ???'][i], OR, 24, { fond: NUIT }), 'pop')).join(''),
      tick(t, $) { [k.quatre, k.quatre + 0.6, k.quatre + 1.2].forEach((a, i) => { const on = t > a - 0.2 && t < k.accord; if ($('q' + i)) { $('q' + i).style.opacity = on ? 0 : 1; $('v' + i).style.opacity = on ? 1 : 0; } }); },
    };
  };

  plans['Qui a la clé ?'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel);
    const guichet = R(-90, -120, 180, 160, U('velours'), `rx="10" ${ct(4)}`) + many(6, (i) => F(`M${-102 + i * 34}-132h34v20q-17 18-34 0z`, i % 2 ? PAP : RG, ct(2.5))) + R(-64, -84, 128, 70, '#ffe9bd', `rx="6" ${ct(3)}`) + R(-100, -4, 200, 18, U('or'), `rx="6" ${ct(3)}`);
    const cage = R(-90, -130, 180, 170, '#241445', `rx="12" ${ct(4)}`) + many(7, (i) => L(`M${-70 + i * 23.5}-128V38`, U('acier'), 5)) + R(-26, -44, 52, 46, U('or'), `rx="7" ${ct(3)}`) + L('M-16-44v-14q0-18 16-18t16 18v14', U('or'), 9) + C(0, -24, 7, INK);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.qui - 0.3}">${IN(W / 2, tel ? 120 : 110, k.souvent - 0.2, affiche('Ça arrive souvent ?', VI, 32), 'pop')}${gens(tel ? 240 : 480, sol, tel ? 200 : 230, t0 + 0.1, 'leon', 'Léon', { fx: 'fade' })}${IN(tel ? 270 : 520, tel ? 350 : 190, k.lance - 0.6, bulle(tel ? 'Il n’est même|pas lancé !' : 'L’agent n’est même pas lancé !', RG, 'g', 24), 'pop')}</g>`
        + IN(W / 2, tel ? 92 : 88, k.qui - 0.1, affiche('Qui peut le provoquer ?', RG, 30), 'stamp')
        + IN(tel ? 120 : 250, tel ? 280 : 250, k.premier - 0.2, guichet, 'gauche') + voile(tel ? 120 : 250, tel ? 160 : 156, tel ? 'Ouvert à tous' : 'N’importe qui, sans compte', k.visiteur, OR, 22)
        + [0, 1, 2].map((i) => gens((tel ? 54 : 150) + i * (tel ? 64 : 90), tel ? 420 : 400, tel ? 104 : 124, k.visiteur + i * 0.4, i === 2 ? 'voleur' : 'client', '', { o: { v: i + 1 } })).join('')
        + voile(tel ? 120 : 250, tel ? 450 : 428, '100 essais', k.cent - 0.2, VI, 22, { z: k.argent - 0.2 }) + voile(tel ? 120 : 250, tel ? 450 : 428, 'Argent parti', k.argent - 0.1, RG, 22, { z: k.rue - 0.2 })
        + IN(tel ? 360 : 710, tel ? 280 : 250, k.second - 0.2, cage, 'droite')
        + [0, 1].map((i) => gens((tel ? 324 : 668) + i * (tel ? 72 : 90), tel ? 420 : 400, tel ? 110 : 130, k.admins + i * 0.3, i ? 'albert' : 'chef', '')).join('')
        + voile(tel ? 360 : 710, tel ? 160 : 156, tel ? '2 admins' : 'Deux administrateurs', k.admins, TQ, 22) + voile(tel ? 360 : 710, tel ? 450 : 428, tel ? 'Fait plus peur' : 'Effacer l’index : ça fait peur', k.peur - 0.3, VI, 21, { z: k.sauvegarde - 0.2 }) + voile(tel ? 360 : 710, tel ? 450 : 428, tel ? 'Sauvegarde ✓' : 'Une sauvegarde le remet', k.sauvegarde - 0.1, VE, 21, { z: k.rue - 0.2 })
        + [[tel ? 120 : 420, '20', RG, k.vingt - 0.2], [tel ? 360 : 550, '3', VE, k.trois - 0.2]].map(([x, v, c, a]) => IN(x, tel ? 560 : 272, a, C(0, 0, 90, U('h')) + C(0, 0, 54, PAP, ct(5)) + C(0, 0, 45, 'none', `stroke="${c}" stroke-width="7"`) + T(0, 22, v, { s: 58, f: c, w: 900 }), 'stamp')).join('')
        + voile(W / 2, tel ? 668 : 478, tel ? 'La porte sur la rue|passe devant' : 'La porte ouverte sur la rue passe devant', k.rue, RG, 25),
    };
  };

  plans['Avant et après'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), bas = tel ? 570 : 424, u = (tel ? 340 : 280) / 80, xa = tel ? 130 : 340, xb = tel ? 350 : 620;
    /* Le mât de force forain : la note monte le long du rail, la cloche en haut. */
    const mailloche = (x, id, titre) => R(x - 30, bas - 80 * u - 12, 60, 80 * u + 12, NUIT, `rx="16" ${ct(4)}`) + [20, 40, 60, 80].map((v) => L(`M${x - 30} ${bas - v * u}h14M${x + 16} ${bas - v * u}h14`, '#dca038', 4)).join('') + F(`M${x - 22} ${bas - 80 * u - 14}C${x - 20} ${bas - 80 * u - 54} ${x + 20} ${bas - 80 * u - 54} ${x + 22} ${bas - 80 * u - 14}Z`, U('or'), ct(3)) + `<g data-id="col${id}">${R(x - 13, bas - 8, 26, 8, RG, 'rx="8"')}</g>` + `<g data-id="pal${id}">${R(-52, -26, 104, 52, PAP, `rx="12" ${ct(3.5)}`)}<g data-id="num${id}">${T(0, 14, '0', { s: 38, f: INK, w: 900 })}</g></g>` + R(x - 70, bas, 140, 22, U('bois'), `rx="6" ${ct(3)}`) + G(x, bas + 46, chip(titre, JA, 21, { fond: NUIT }));
    return {
      html: IN(W / 2, tel ? 92 : 82, k.seconde - 0.3, affiche(tel ? 'Note une seconde fois,|avec tes protections' : 'Note une seconde fois, avec tes protections', VI, 24), 'pop', { z: k.sans - 0.3 })
        + `<g data-fx="fade" data-a="${t0 + 0.2}">${mailloche(xa, 'a', 'Facture piégée')}</g>`
        + `<g data-fx="fade" data-a="${k.comptable - 0.2}">${mailloche(xb, 'b', tel ? 'Comptable' : 'La comptable clique')}</g>`
        + IN(W / 2, tel ? 92 : 82, k.sans - 0.2, affiche('Sans rien : le risque brut', RG, 27), 'stamp', { z: k.albert - 0.3 })
        + IN(W / 2, tel ? 92 : 82, k.albert - 0.2, affiche(tel ? 'Le compte vient du|fichier fournisseurs' : 'Le compte vient du fichier des fournisseurs', TQ, 25), 'pop', { z: k.residuel - 0.5 })
        + gens(tel ? 300 : 130, tel ? sol : 444, tel ? 150 : 190, k.albert - 0.2, 'albert', 'Albert', { z: k.comptable - 0.4 })
        + IN(W / 2, tel ? 92 : 82, k.residuel - 0.4, affiche('Ce qui reste : le risque résiduel', VE, 25), 'stamp', { z: k.priorite - 0.3 })
        + voile(tel ? 240 : 800, tel ? 162 : 240, tel ? 'La priorité !' : 'C’est elle,|la priorité', k.priorite - 0.2, RG, 30, { z: k.testees - 0.3 })
        + IN(W / 2, tel ? 92 : 82, k.testees - 0.2, affiche('En place ET testées, seulement', VE, 27), 'pop')
        + IN(tel ? 240 : 810, tel ? 230 : 280, k.printemps - 0.6, plat(tel ? 160 : 220, 170, { c: GR }) + L('M-70-46Q0-6 70-46M-46-58L46-20M46-58L-46-20', GR, 4) + T(0, 20, 'au printemps', { s: 23, f: INK }), 'droite')
        + IN(tel ? 240 : 810, tel ? 300 : 340, k.zero - 0.2, G(0, 0, chip('vaut 0', RG, 34, { fond: RG })), 'stamp'),
      tick(t, $) {
        const va = t < k.sans - 0.3 ? 0 : t < k.dix - 0.3 ? 80 * pr(t, k.sans - 0.2, 0.9, E.out) : lerp(80, 10, pr(t, k.dix - 0.4, 0.9, E.io));
        const vb = t < k.soixante - 0.4 ? 0 : t < k.trente - 0.3 ? 60 * pr(t, k.soixante - 0.3, 0.8) : lerp(60, 30, pr(t, k.trente - 0.3, 0.8, E.io));
        for (const [id, v, x] of [['a', va, xa], ['b', vb, xb]]) {
          const c = $('col' + id)?.firstChild; if (c) { c.setAttribute('y', n(bas - Math.max(3, v) * u)); c.setAttribute('height', n(Math.max(3, v) * u)); c.setAttribute('fill', v > 25 ? RG : VE); }
          pose($, 'pal' + id, x + (tel ? -72 : -90), bas - Math.max(6, v) * u, 1, 0, v > 0.5 ? 1 : 0); const t_ = $('num' + id)?.firstChild; if (t_) t_.textContent = String(Math.round(v));
        }
      },
    };
  };

  plans['Le piège du calcul'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = W / 2, by = tel ? 280 : 210, d = tel ? 125 : 250;
    const plateau = (c, corps) => L('M0 0L-62 90M0 0L62 90', '#ffe9a8', 3) + EL(0, 92, 80, 15, U('or'), ct(3)) + G(0, 58, C(0, 0, 36, PAP, ct(4)) + T(0, 14, '20', { s: 40, f: c, w: 900 })) + corps;
    const desc = (x, y, lignes, c) => lignes.map(([m, a], i) => IN(x, y + i * (tel ? 44 : 38), a, chip(m, c, 21, { fond: NUIT }), 'pop', { z: k.fumee - 0.4 })).join('');
    return {
      html: IN(cx, tel ? 96 : 88, k.piege - 0.2, affiche('Le piège du calcul', RG, 32), 'stamp', { z: k.meme - 0.3 })
        + `<g data-fx="fade" data-a="0" data-z="${k.fumee - 0.4}">${IN(cx, by, t0 + 0.2, L('M0-14V190', U('or'), 14) + R(-60, 188, 120, 18, U('or'), `rx="7" ${ct(3)}`) + `<g data-id="fleau">${L(`M${-d} 0H${d}`, INK, 14) + L(`M${-d} 0H${d}`, U('or'), 9)}</g>` + C(0, 0, 15, RG, ct(3)), 'rise')}${IN(cx - d, by, t0 + 0.5, plateau(VI, ''), 'drop')}${IN(cx + d, by, t0 + 0.7, plateau(RG, ''), 'drop')}</g>`
        + voile(cx, tel ? 180 : 138, 'La même note : 20', k.vingt - 0.2, VI, 26, { z: k.meme - 0.3 })
        + desc(cx - d, tel ? 520 : 344, [['Une gêne', k.premiere], [tel ? 'chaque semaine' : 'toutes les semaines', k.semaines - 0.2], ['vue tout de suite', k.vite - 0.2], ['réparée en 1 h', k.heure - 0.4]], TQ)
        + desc(cx + d, tel ? 520 : 344, [['Presque jamais', k.seconde], ['mais grave', k.grave - 0.2], ['vue des mois après', k.mois - 0.4], [tel ? 'irréparable' : 'rien ne la répare', k.rien - 0.2]], RG)
        + IN(cx, tel ? 96 : 88, k.meme - 0.2, affiche(tel ? 'Même note, pas|la même priorité' : 'Même note, pas la même priorité', VI, 30), 'pop', { z: k.haut - 0.6 })
        + IN(cx, tel ? 96 : 88, k.haut - 0.5, affiche(tel ? 'Grave et définitif :|en haut de la liste' : 'Grave et définitif : en haut de la liste', RG, 30), 'stamp')
        + IN(cx, tel ? 270 : 220, k.fumee - 0.2, cahier(tel ? 420 : 560, tel ? 220 : 160, 'La liste'), 'rise')
        + `<g data-id="bas">${affiche('1. L’ampoule (la gêne)', GR, 27, { l: tel ? 370 : 440 })}</g><g data-id="top">${affiche(tel ? '2. La fumée (le drame)' : '2. Le détecteur de fumée (le drame)', RG, 27, { l: tel ? 370 : 440 })}</g>`,
      tick(t, $) {
        const f = $('fleau'); if (f) f.setAttribute('transform', `rotate(${n(Math.sin(t * 1.4) * 1.2)})`);
        const p = pr(t, k.haut - 0.5, 0.8, E.io), vu = pr(t, k.fumee - 0.1, 0.4), y1 = tel ? 268 : 232, y2 = tel ? 338 : 284;
        pose($, 'bas', cx, lerp(y1, y2, p), 1, 0, vu); pose($, 'top', cx + Math.sin(p * Math.PI) * 60, lerp(y2, y1, p), 1, 0, vu);
        for (const [id, txt] of [['bas', p > 0.5 ? '2.' : '1.'], ['top', p > 0.5 ? '1.' : '2.']]) { const x = $(id)?.querySelector('text'); if (x && x.textContent.slice(0, 2) !== txt) x.textContent = txt + x.textContent.slice(2); }
      },
    };
  };

  plans['Quatre réponses'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = tel ? 240 : 480, cy = tel ? 590 : 440;
    const chemi = R(-110, -170, 220, 170, '#a4473a', `rx="6" ${ct(4)}`) + many(5, (i) => L(`M-110 ${-138 + i * 30}h220`, '#6a231c', 2.5)) + R(-132, -190, 264, 26, U('bois'), `rx="6" ${ct(3.5)}`) + R(-64, -108, 128, 108, '#180610', `rx="6" ${ct(3.5)}`) + C(0, -40, 70, U('h-rg'));
    const flam = AMB('pulse', 0.1, 0.7, F('M0-74C28-40 36-20 30-6C24 8-24 8-30-6C-34-22-14-26-16-46C-4-40 2-54 0-74Z', '#ff6a2a', ct(3)) + F('M0-38C14-22 16-12 13-6C10 2-10 2-13-6C-14-16-3-20 0-38Z', JA));
    const cartes = [['Réduire', 'une grille', k.grille, k.reduis, VE], ['Transférer', 'une assurance', k.assurance, k.transferes, TQ], ['Accepter', 'par écrit, daté', k.ira, k.acceptes, VI], ['Éviter', 'on la bouche', k.oublie, k.evites, RG]];
    const pos = tel ? [[120, 166], [360, 166], [120, 272], [360, 272]] : [[170, 170], [170, 300], [790, 170], [790, 300]];
    return {
      html: IN(W / 2, tel ? 92 : 88, k.faire - 0.2, affiche('Que faire d’un risque ?', VI, 30), 'pop', { z: k.outil - 0.3 })
        + IN(cx, cy, t0 + 0.4, chemi + `<g data-id="flam">${G(0, -6, flam)}</g>`, 'rise', { z: k.outil - 0.3 })
        + IN(cx, cy - 54, k.grille - 0.2, [-48, -24, 0, 24, 48].map((x) => L(`M${x}-54V54`, U('or'), 7)).join('') + L('M-62-54H62M-62 54H62', U('or'), 9), 'drop', { z: k.assurance - 0.2 })
        + IN(cx, cy - 190, k.assurance, plat(140, 90) + T(0, -6, 'Assurance', { s: 22, f: INK, w: 900 }) + T(0, 28, '✒ signée', { s: 20, f: TQ }), 'drop', { z: k.ira - 0.2 })
        + IN(cx, cy - 190, k.ira, plat(180, 90) + T(0, -8, '« Ça ira »', { s: 24, f: INK, w: 900 }) + T(0, 26, 'revue datée', { s: 20, f: VI }), 'stamp', { z: k.bouches - 0.3 })
        + IN(cx, cy - 54, k.bouches - 0.2, R(-64, -54, 128, 108, '#b8604a', ct(3.5)) + many(4, (j) => L(`M-64 ${-27 + j * 27}h128`, PAP, 3)) + many(3, (j) => L(`M${-32 + (j % 2) * 20} ${-54 + j * 27}v27M${30 + (j % 2) * 10} ${-54 + j * 27}v27`, PAP, 3)), 'drop', { z: k.outil - 0.3 })
        + cartes.map(([nom, sous, a, a2, c], i) => IN(pos[i][0], pos[i][1], a - 0.2, plat(tel ? 220 : 250, tel ? 94 : 108, { c }) + R(tel ? -104 : -119, tel ? -41 : -48, 10, tel ? 82 : 96, c, 'rx="5"') + T(6, -6, nom, { s: 31, f: c, w: 900 }) + T(6, 28, sous, { s: 20, f: INK }), 'pop', { z: k.outil - 0.3 })).join('')
        + IN(W / 2, tel ? 92 : 88, k.outil - 0.2, affiche(tel ? 'Pas besoin de virements ?|Retire l’outil' : 'Pas besoin de faire des virements ? Retire l’outil', RG, 25), 'stamp')
        + gens(tel ? 110 : 220, sol, tel ? 180 : 220, k.outil - 0.3, 'robot', '')
        + IN(tel ? 130 : 240, tel ? 330 : 190, k.outil - 0.2, `<g data-id="outil">${plat(150, 70) + T(0, 10, '€ virement', { s: 24, f: INK, w: 900 })}</g>`, 'pop')
        + IN(tel ? 320 : 670, tel ? 300 : 280, k.outil, cahier(tel ? 280 : 330, 240, 'Registre') + T(0, 8, 'Virement indu', { s: 27, f: INK, w: 900 }), 'droite')
        + DRAW(tel ? 'M215 300H425' : 'M545 280H795', RG, 9, k.ligne - 0.1, 0.6, 'stroke-dasharray="1 1"')
        + voile(tel ? 320 : 670, tel ? 460 : 450, 'La ligne disparaît', k.ligne + 0.3, VE, 25),
      tick(t, $) {
        const f = $('flam'); if (f) f.style.opacity = t > k.bouches ? 0 : 1;
        const p = pr(t, k.outil + 0.8, 0.8, E.in); pose($, 'outil', p * (tel ? -200 : -320), -p * 60, 1, -p * 40, 1 - cl((p - 0.7) * 3));
      },
    };
  };

  plans['Un cahier vivant'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), cx = W / 2, xs = tel ? [86, 240, 394] : [230, 480, 730];
    const toile = L('M0 0L96 70M0 0L70 96M0 0L110 30M40 30Q46 48 30 40M70 52Q66 76 52 70M74 20Q90 40 72 52', '#fff', 2, 'opacity=".8"');
    const reveil = C(0, 0, 38, PAP, ct(4)) + L('M0 0V-22M0 0h16', INK, 5) + [-1, 1].map((s) => C(s * 30, -34, 13, RG, ct(3))).join('') + L('M-24 32l-8 12M24 32l8 12', INK, 7);
    const cols = [['Un nom', 'qui s’en occupe', k.nom, VI, C(0, -12, 18, U('or'), ct(3)) + F('M-32 30C-32-4 32-4 32 30Z', U('or'), ct(3))], ['Un signe', 'ça commence', k.signe, OR, L('M-24 34V-34', INK, 7) + F('M-22-32h52l-14 18 14 18h-52z', RG, ct(3))], ['Un réveil', 'quand rouvrir', k.reveil, TQ, `<g data-id="rev">${reveil}</g>`]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.ligne - 0.3}">${IN(cx, tel ? 360 : 280, t0 + 0.2, cahier(tel ? 360 : 400, 280, 'Registre'), 'rise')}${IN(cx - (tel ? 188 : 208), tel ? 212 : 132, k.range - 0.2, toile, 'fade')}${voile(cx, tel ? 130 : 96, tel ? 'Rangé, il ne|protège personne' : 'Rempli une fois puis rangé : il ne protège personne', k.range, RG, 25)}</g>`
        + IN(cx, tel ? 92 : 88, k.ligne - 0.1, affiche('À chaque ligne :', VI, 30), 'pop', { z: k.oublie - 0.3 })
        + cols.map(([nom, sous, a, c, ic], i) => IN(xs[i], tel ? 280 : 260, a - 0.2, plat(tel ? 148 : 220, 210, { c, e: 5 }) + G(0, -34, ic) + T(0, 46, nom, { s: 27, f: c, w: 900, max: tel ? 136 : 200 }) + T(0, 80, sous, { s: 20, f: INK, max: tel ? 136 : 200 }), 'drop', { z: k.oublie - 0.3 })).join('')
        + IN(cx, tel ? 92 : 88, k.oublie - 0.2, affiche(tel ? 'Le réveil qu’on oublie :|le nouvel outil' : 'Le réveil qu’on oublie : le nouvel outil', RG, 27), 'stamp', { z: k.porte - 0.3 })
        + IN(cx, tel ? 530 : 414, k.oublie + 0.2, K(0, 0, tel ? 1.1 : 1, roulotte(R(106, -112, 64, 112, U('bois'), `rx="8" ${ct(3.5)}`) + `<g data-fx="fade" data-a="${k.internet - 0.2}">${C(138, -56, 90, U('h'))}${R(106, -112, 64, 112, '#ffe9a8', `rx="8" ${ct(4)}`)}${G(138, -58, C(0, 0, 24, PAP, ct(3)) + L('M-24 0h48M0-24v48', TQ, 3) + EL(0, 0, 11, 24, 'none', `stroke="${TQ}" stroke-width="3"`))}</g>`) + vitre(-104, -112, 100, 84, '') + vitre(20, -112, 100, 84, '')), 'rise')
        + IN(cx - (tel ? 114 : 104), tel ? 406 : 302, k.lisait - 0.2, R(-26, -18, 52, 36, PAP, `rx="4" ${ct(2.5)}`) + L('M-24-16L0 3 24-16', INK, 3), 'pop') + IN(cx + (tel ? 22 : 20), tel ? 406 : 302, k.lisait + 0.4, R(-20, -26, 40, 52, '#c98248', `rx="5" ${ct(2.5)}`) + C(0, -2, 8, U('or'), ct(2)), 'pop')
        + voile(tel ? 156 : 330, tel ? 216 : 150, tel ? 'mails et dossiers' : 'Des mails et des dossiers privés', k.lisait, VI, 22, { z: k.porte - 0.3 })
        + voile(tel ? 370 : 730, tel ? 260 : 190, '+ internet', k.internet, OR, 28)
        + IN(cx, tel ? 100 : 90, k.porte - 0.2, affiche(tel ? 'La maison vient|de gagner une porte' : 'La maison vient de gagner une porte', RG, 30), 'stamp')
        + gens(tel ? 70 : 110, sol + (tel ? 50 : 20), tel ? 130 : 160, k.porte, 'voleur', ''),
      tick(t, $) { const r = $('rev'); if (r) r.setAttribute('transform', `rotate(${n(t > k.reveil && t < k.reveil + 2 ? Math.sin(t * 30) * 9 : 0)})`); },
    };
  };

  plans['À toi'] = ({ k, blocs, W, H, tel, t0 }) => {
    const sol = SOL(tel), q = blocs.find((b) => b.t === 'question'), opts = q.options || q.items, t1 = opts[0].a - 0.4;
    const ry = (i) => (tel ? 212 + i * 108 : 188 + i * 88), rw = tel ? 444 : 740;
    const textes = tel ? ['Un plafond de tokens|par visiteur', 'Dix demandes par minute,|pas plus', 'Une limite de dépense par mois|pour toute l’entreprise'] : ['Un plafond de tokens par visiteur', 'Dix demandes par minute, pas plus', 'Une limite de dépense par mois pour toute l’entreprise'];
    return {
      html: IN(W / 2, tel ? 110 : 100, k.toi, enseigne('À toi !', 'le défi', 260), 'stamp', { z: k.site - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${t1 - 0.2}">${IN(W / 2, tel ? 110 : 96, k.site - 0.1, affiche(tel ? 'Un visiteur sans compte fait|analyser ses documents' : 'Un visiteur sans compte peut faire analyser ses documents', VI, 25), 'pop')}${gens(tel ? 110 : 230, sol, tel ? 180 : 220, t0 + 0.4, 'client', '', { o: { v: 1 } })}${IN(tel ? 340 : 690, tel ? 370 : 280, k.nuit - 0.2, plat(tel ? 220 : 300, 220, { c: INK }) + T(0, -68, 'Facture', { s: 28, f: INK, w: 900 }) + [0, 1, 2, 3].map((i) => R(-84 + i * 46, 80 - [24, 34, 52, 132][i], 32, [24, 34, 52, 132][i], i === 3 ? RG : VI, `rx="4" ${ct(2.5)}`)).join(''), 'drop')}${voile(tel ? 240 : 480, tel ? 670 : 466, 'En une nuit, elle explose', k.explose - 0.3, RG, 27)}</g>`
        + IN(W / 2, sol - (tel ? 40 : 30), t0 + 0.6, funambule(tel ? 100 : 120), 'rise', { z: k.site - 0.2 })
        + IN(W / 2, tel ? 110 : 96, t1, affiche('Que faire ?', RG, 34), 'pop')
        + textes.map((x, i) => { const a = opts[i].a, li = x.split('|').length; return IN(W / 2, ry(i), a, plat(rw, tel ? 92 : 72, { c: [VI, TQ, OR][i], e: 5 }) + C(-rw / 2 + 38, 0, 22, [VI, TQ, OR][i], ct(3)) + T(-rw / 2 + 38, 9, String(i + 1), { s: 26 }) + T(24, 8 - (li - 1) * 13, x, { s: tel ? 22 : 25, f: INK, max: rw - 136 }), 'gauche'); }).join('')
        + IN(W / 2 + rw / 2 - 24, ry(0) - (tel ? 32 : 24), k.bonne, ok(30), 'stamp') + IN(W / 2 + rw / 2 - 24, ry(1) - (tel ? 32 : 24), k.dix, ko(26), 'stamp') + IN(W / 2 + rw / 2 - 24, ry(2) - (tel ? 32 : 24), k.generale, ko(26), 'stamp')
        + voile(W / 2, tel ? 560 : 450, tel ? '10 par minute : encore|des millions de tokens' : '10 petites phrases par minute : encore des millions de tokens', k.millions - 0.4, RG, 23, { z: k.generale - 0.2 })
        + voile(W / 2, tel ? 560 : 450, tel ? 'Limite générale : coupe|tout l’immeuble' : 'La limite générale coupe l’eau à tout l’immeuble', k.generale, OR, 23, { z: k.compteur - 0.2 })
        + IN(W / 2, tel ? 590 : 456, k.compteur - 0.1, affiche(tel ? 'Le compteur :|par visiteur, en tokens' : 'Le compteur : à chaque visiteur, et en tokens', VE, 28), 'stamp'),
    };
  };

  plans['À retenir'] = ({ k, W, H, tel, t0 }) => {
    const sol = SOL(tel), wy = tel ? 470 : 300, x0 = tel ? 40 : 170, x1 = tel ? 440 : 790;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${mat(x0, wy, sol) + mat(x1, wy, sol) + cable(x0, x1, wy)}<g data-id="fun">${funambule(tel ? 120 : 130)}</g>`
        + IN(W / 2, tel ? 92 : 88, k.mois, affiche('Le mois commence', VI, 30), 'pop', { z: k.pirates - 0.3 })
        + IN(W / 2, tel ? 174 : 158, k.fausses, affiche(tel ? '1. De fausses factures|dans la pile' : '1. De fausses factures dans la pile de la comptable', VE, 25), 'droite', { z: k.pirates - 0.3 })
        + IN(W / 2, tel ? 268 : 370 + 60, k.separe, affiche(tel ? '2. Les dossiers de|chaque client séparés' : '2. Les dossiers de chaque client, séparés', TQ, 25), 'gauche', { z: k.pirates - 0.3 })
        + IN(x0 + (x1 - x0) / 2, tel ? wy + 40 : wy + 30, k.separe + 0.4, filet(-(x1 - x0) / 2, (x1 - x0) / 2, 0), 'fade', { z: k.pirates - 0.3 })
        + gens(tel ? 110 : 280, tel ? sol + 70 : 460, tel ? 150 : 170, k.pirates - 0.4, 'albert', '')
        + IN(tel ? 350 : 866, tel ? 250 : 176, k.pirates - 0.2, K(0, 0, tel ? 1.2 : 0.95, R(-50, -74, 100, 148, U('bois'), `rx="10" ${ct(4)}`) + R(-24, -14, 48, 40, U('or'), `rx="7" ${ct(3)}`) + L('M-14-14v-10q0-16 14-16t14 16v10', U('or'), 8)), 'pop')
        + voile(tel ? 240 : 620, tel ? 380 : 392, tel ? 'Les pirates :|porte déjà fermée' : 'Les pirates : cette porte est déjà fermée', k.fermee - 0.4, GR, 24) + '</g>'
        + IN(W / 2, tel ? 110 : 100, k.retiens - 0.1, enseigne('La règle', 'à retenir', 300), 'stamp')
        + IN(W / 2, tel ? 260 : 232, k.grave - 0.2, plat(tel ? 440 : 620, 84, { f: NUIT, c: RG, e: 5 }) + T(0, 11, tel ? 'D’abord : ce qui est grave' : 'Commence par ce qui est grave', { s: 32, f: '#ff9aa8', w: 900, max: tel ? 410 : 590 }), 'gauche')
        + IN(W / 2, tel ? 360 : 330, k.repare - 0.4, plat(tel ? 440 : 620, 84, { f: NUIT, c: OR, e: 5 }) + T(0, 11, 'et ne se répare pas', { s: 32, f: '#ffc089', w: 900 }), 'droite')
        + IN(W / 2, tel ? 470 : 428, k.testees - 1.2, plat(tel ? 440 : 620, 84, { f: NUIT, c: VE, e: 5 }) + T(0, 11, tel ? 'Ne compte que le testé' : 'Ne compte que les protections testées', { s: 31, f: '#8fffc0', w: 900, max: tel ? 410 : 590 }), 'gauche')
        + IN(W / 2, tel ? 520 : 478, k.testees - 0.2, filet(-200, 200, 0), 'fade'),
      tick(t, $) { pose($, 'fun', lerp(x0 + 60, x1 - 60, cl((t - t0) / 12)), wy + 7); },
    };
  };

  plans['Pour aller plus loin'] = ({ blocs, W, H, tel, t0 }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    const coupe = (x) => { const i = [...x.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - x.length / 2) - Math.abs(b - x.length / 2))[0]; return i ? x.slice(0, i) + '|' + x.slice(i + 1) : x; };
    return {
      html: IN(W / 2, tel ? 340 : 290, t0 + 0.3, mat(tel ? -180 : -280, 0, 130) + mat(tel ? 180 : 280, 0, 130) + cable(tel ? -180 : -280, tel ? 180 : 280, 0) + G(0, 7, funambule(tel ? 110 : 130)), 'fade', { z: items[0].a - 0.4 })
        + IN(W / 2, tel ? 110 : 96, 0.1, enseigne('Et après ?', 'pour aller plus loin', 320), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 30, c = [VI, TQ, RG][i]; return IN(W / 2, (tel ? 260 : 218) + i * (tel ? 134 : 90), x.a, `<a href="#/m/${x.vers}">${plat(w, tel ? 116 : 76, { c, e: 5 })}${C(-w / 2 + 34, 0, 20, c, ct(3))}${T(-w / 2 + 34, 8, '›', { s: 30 })}${T(24, tel ? -30 : -8, x.quoi, { s: 19, w: 600, f: '#6a3c6a', max: w - 90 })}${T(24, deux ? 2 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 24, f: INK, max: w - 90 })}</a>`, 'droite'); }).join('')
        + gens(tel ? 390 : 880, tel ? 710 : 500, tel ? 90 : 150, 0.6, 'robot', ''),
    };
  };

  /* Un voile en haut pour les titres, et le rideau de velours du chapiteau d'un numéro à l'autre. */
  const dessus = ({ W, H }) => {
    const pan = (s) => { const w = W / 2 + 30; return R(s < 0 ? -w : 0, -10, w, H + 20, U('velours')) + many(5, (i) => L(`M${s * (i * w / 5 + 20)} -10q${s * 14} ${H / 2} 0 ${H + 20}`, '#3a0514', 8, 'opacity=".5"')) + R(s < 0 ? -12 : 0, -10, 12, H + 20, U('or')); };
    return { html: `<linearGradient id="rq-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#1a0410" stop-opacity=".88"/><stop offset="1" stop-color="#1a0410" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="60" fill="url(#rq-voile)"/><g data-id="g" opacity="0">${pan(-1)}</g><g data-id="d" opacity="0">${pan(1)}</g>` };
  };
  function passage({ p, W, avant, cur, $ }) {
    const g = $?.('g'), d = $?.('d'); if (!g) return;
    if (!avant) { g.style.opacity = d.style.opacity = 0; return; }
    const f = p < 0.5 ? E.io(p * 2) : 1 - E.io(p * 2 - 1), x = (1 - f) * (W / 2 + 40);
    g.style.opacity = d.style.opacity = 1; g.setAttribute('transform', `translate(${n(W / 2 - x)} 0)`); d.setAttribute('transform', `translate(${n(W / 2 + x)} 0)`);
    avant.style.opacity = p < 0.5 ? 1 : 0; cur.style.opacity = p < 0.5 ? 0 : 1;
  }

  FM.films.risques = { defs, fond, dessus, plans, passage, dur: 0.8 };
})();
