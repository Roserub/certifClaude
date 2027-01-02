/* « Évaluer une architecture : ce qui casse en premier », film « le banc d'essai » : le plan bleu, l'acier riveté et le manomètre en laiton de la page.
   La chaîne de seaux passe devant le plan : chaque maillon a son manomètre, et celui du plus lent vire au rouge et se fend. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#avf-${id})`;
  const INK = '#12091f', PAP = '#fff4da', OR = '#ffc955', BR = '#e0a22e', ACIER = '#dfe8ff', BLEU = '#9fc4ff', RG = '#ff5a6a', VE = '#5fe3a4', EAU = '#57c4f0';
  const lg = (id, c, h = 0) => `<linearGradient id="avf-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="avf-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#08183a', '#143266', '#2c4378', '#6a4a6e']) + lg('sol', ['#6a4436', '#2c1620', '#1f1018']) + lg('fonte', ['#6674a8', '#333d6c', '#1a2044']) + lg('acier', ['#46557a', '#f2f7ff', '#93a3c4', '#2f3a5c'], 1) + lg('or', ['#fff2b0', '#e0a22e', '#8a5a12'])
    + lg('bois', ['#8a4a26', '#d8925a', '#6a341a'], 1) + lg('eau', ['#b8ecff', '#3d9fd4', '#17508a']) + lg('sale', ['#c9b35a', '#7a7a2a', '#3c3a14']) + lg('feu', ['#fff2a0', '#ff9a30', '#d8243c']) + lg('ro', ['#ff9a90', '#e8384f', '#7a0f24'])
    + halo('h-or', '#ffd58a', 0.7) + halo('h-rg', '#ff3a4a', 0.85) + halo('h-ve', '#6dffb0', 0.6) + halo('h-bl', '#9fd4ff', 0.6);

  /* ---------- Les pièces de l'atelier ---------- */
  const larg = (txt, s, k = 0.55) => Math.max(...String(txt).split('|').map((x) => x.length)) * s * k;
  const rivet = (x, y, r = 4) => C(x, y, r, '#8794bc', `stroke="${INK}" stroke-width="1.2"`) + C(x - r * 0.3, y - r * 0.3, r * 0.34, '#fff');
  /* Une plaque d'acier rivetée, le titre d'atelier. */
  const plaque = (txt, s = 24, o = {}) => { const li = String(txt).split('|'), l = o.l || larg(txt, s) + 60, h = li.length * s * 1.2 + s * 0.85, c = o.c || BLEU; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#040818', 'rx="9" opacity=".5"') + R(-l / 2, -h / 2, l, h, o.f || U('fonte'), `rx="9" stroke="${c}" stroke-width="3"`) + [-1, 1].map((k) => rivet(k * (l / 2 - 12), 0, 4)).join('') + T(0, -h / 2 + s * 1.28, txt, { s, f: o.t || '#fff', w: 800, max: l - 38 }); };
  /* Une étiquette de papier, comme un carnet d'essais. */
  const fiche = (txt, s = 22, c = BR, o = {}) => { const li = String(txt).split('|'), l = o.l || larg(txt, s) + 34, h = li.length * s * 1.2 + s * 0.8; return R(-l / 2 + 4, -h / 2 + 6, l, h, '#040818', 'rx="6" opacity=".45"') + R(-l / 2, -h / 2, l, h, o.f || PAP, `rx="6" stroke="${c}" stroke-width="3.5"`) + T(0, -h / 2 + s * 1.28, txt, { s, f: o.t || INK, w: 750, max: l - 18 }); };
  const terme = (mot, sous, l, c = OR) => { const li = String(sous).split('|'), h = 72 + li.length * 26; return R(-l / 2 + 5, -h / 2 + 7, l, h, '#040818', 'rx="12" opacity=".5"') + R(-l / 2, -h / 2, l, h, '#0b1c40', `rx="12" stroke="${c}" stroke-width="4"`) + R(-l / 2 + 8, -h / 2 + 8, l - 16, h - 16, 'none', `rx="7" stroke="${BLEU}" stroke-width="1.2" stroke-dasharray="7 5" opacity=".7"`) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => rivet(a * (l / 2 - 16), b * (h / 2 - 16), 3.5)).join('') + T(0, -h / 2 + 53, mot, { s: 40, f: c, w: 900, max: l - 56 }) + T(0, -h / 2 + 86, sous, { s: 21, f: ACIER, w: 650, max: l - 30 }); };
  /* Un seau de bois, le pied en (0,0). */
  const seau = (s = 1, eau = 'eau', plein = true) => K(0, 0, s, L('M-22-40Q0-76 22-40', '#cfdcf8', 3.5) + F('M-26-42H26L19 0H-19z', U('bois'), ct(3)) + EL(0, -42, 26, 7, plein ? U(eau) : '#3a1c10', ct(2.5)) + L('M-24-30H24M-21-10H21', '#d9e2f8', 4) + (plein ? L('M-14-43q8-4 16 0', '#fff', 2.5) : ''));
  /* Le manomètre en laiton ; « aiguille » est un groupe que tick fait tourner (-120° à 120°). */
  const mano = (r, id, fissure) => C(0, 0, r * 1.22, 'none', `stroke="${INK}" stroke-width="3"`) + C(0, 0, r * 1.18, U('or'), ct(3)) + C(0, 0, r, PAP, ct(2)) + L(`M${n(r * 0.74 * Math.sin(1.05))} ${n(-r * 0.74 * Math.cos(1.05))}A${r * 0.74} ${r * 0.74} 0 0 1 ${n(r * 0.74 * Math.sin(2.1))} ${n(-r * 0.74 * Math.cos(2.1))}`, '#e8384f', r * 0.16)
    + many(9, (i) => { const a = ((-120 + i * 30) * Math.PI) / 180; return L(`M${n(Math.sin(a) * r * 0.8)} ${n(-Math.cos(a) * r * 0.8)}L${n(Math.sin(a) * r * 0.92)} ${n(-Math.cos(a) * r * 0.92)}`, INK, i % 2 ? 2 : 3.5); }) + `<g data-id="${id}">${L(`M0 ${r * 0.14}V${-r * 0.72}`, '#c8243c', r * 0.09)}</g>` + C(0, 0, r * 0.1, U('or'), ct(1.5)) + [45, 135, 225, 315].map((a) => rivet(Math.sin(a / 57.3) * r * 1.09, Math.cos(a / 57.3) * r * 1.09, r * 0.05)).join('')
    + (fissure ? `<g data-fx="fade" data-a="${fissure}">${C(0, 0, r * 1.7, U('h-rg'))}${F(`M${r * 0.2} ${-r * 1.25}L${r * 0.02} ${-r * 0.6}L${r * 0.3} ${-r * 0.35}L${r * 0.05} ${r * 0.1}L${r * 0.45} ${-r * 0.3}L${r * 0.25} ${-r * 0.55}L${r * 0.48} ${-r * 1.15}z`, '#1a0614', 'stroke="#ff6a3a" stroke-width="2.5"')}</g>` : '');
  const regle = ($, id, t, cles) => { const g = $(id); if (!g) return; let v = cles[0][1]; for (const [a, b] of cles.slice(1)) v = lerp(v, b, pr(t, a, 1.1, E.io)); g.setAttribute('transform', `rotate(${n(-120 + 240 * cl(v) + Math.sin(t * 7 + v * 9) * 1.2)})`); };
  /* Un tube jauge vertical, le pied en (0,0) : l'eau monte jusqu'à la hauteur donnée par tick. */
  const tube = (id, h, coul = 'eau') => R(-34, -h - 8, 68, h + 8, '#0b1c40', `rx="10" stroke="${ACIER}" stroke-width="3"`) + `<rect data-id="${id}" x="-28" y="-4" width="56" height="0" rx="5" fill="${U(coul)}"/>` + L(`M-20 ${-h + 6}V-14`, '#fff', 4, 'opacity=".25"') + R(-44, -6, 88, 16, U('or'), `rx="5" ${ct(2.5)}`) + R(-40, -h - 18, 80, 14, U('or'), `rx="5" ${ct(2.5)}`);
  const niveau = ($, id, h) => { const r = $(id); if (r) { r.setAttribute('y', n(-6 - h)); r.setAttribute('height', n(Math.max(0, h))); } };
  /* Un poste de la chaîne : un établi avec une icône, le pied en (0,0). */
  const poste = (nom, ico, c = BLEU) => R(-62, -96, 124, 82, U('fonte'), `rx="10" stroke="${c}" stroke-width="3"`) + G(0, -55, ico) + R(-70, -16, 140, 16, U('acier'), `rx="4" ${ct(2.5)}`) + G(0, 24, fiche(nom, 20, c));
  const env = R(-24, -16, 48, 32, PAP, `rx="4" ${ct(2.5)}`) + L('M-24-14L0 4 24-14', INK, 2.5);
  const roue = (r, c = '#5d86c8') => `<g opacity=".35">${C(0, 0, r, 'none', `stroke="${c}" stroke-width="${r * 0.18}"`)}${many(10, (i) => { const a = (i / 10) * 6.283; return L(`M${n(Math.cos(a) * r * 1.05)} ${n(Math.sin(a) * r * 1.05)}L${n(Math.cos(a) * r * 1.28)} ${n(Math.sin(a) * r * 1.28)}`, c, r * 0.2); })}${L(`M${-r} 0H${r}M0 ${-r}V${r}`, c, 4)}</g>`;
  const bulle = (txt, cote = 'g', s = 22, c = INK) => { const li = String(txt).split('|'), l = larg(txt, s, 0.54) + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, PAP, `stroke="${c}" stroke-width="3.5" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, w: 750, max: l - 20 }); };
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, 18, fiche(nom, 19)) : ''), 'rise', o.z != null ? { z: o.z } : {});

  /* ================= L'atelier : plan bleu au mur, poutre d'acier au sol ================= */
  const SOL = (tel) => (tel ? 630 : 460);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(23);
    const quad = many(Math.ceil(W / 40) + 1, (i) => L(`M${i * 40} 0V${sol}`, BLEU, i % 4 ? 0.7 : 1.6, `opacity="${i % 4 ? 0.07 : 0.14}"`)) + many(Math.ceil(sol / 40) + 1, (i) => L(`M0 ${i * 40 + 20}H${W}`, BLEU, i % 4 ? 0.7 : 1.6, `opacity="${i % 4 ? 0.07 : 0.14}"`));
    const etoiles = many(30, () => C(h() * W, h() * 190, 0.6 + h() * 1.2, '#cfe0ff', `opacity="${(0.25 + h() * 0.5).toFixed(2)}"`));
    const cx = W / 2, by = sol - 24;
    const arche = `<g opacity=".17">${L(`M${cx - 300} ${by}Q${cx} ${by - 520} ${cx + 300} ${by}M${cx - 240} ${by}Q${cx} ${by - 390} ${cx + 240} ${by}M${cx - 320} ${by}H${cx + 320}`, '#d6e6ff', 4)}${many(9, (i) => { const u = (i + 1) / 10; return L(`M${cx - 300 + 600 * u} ${by - 1040 * u * (1 - u)}V${by}`, '#d6e6ff', 2); })}${C(cx + 110, by - 196, 24, 'none', 'stroke="#ff9aa8" stroke-width="4"')}</g>`;
    const colonne = (x) => R(x, 66, 22, sol - 66, U('fonte'), ct(3)) + many(Math.floor((sol - 90) / 80), (i) => rivet(x + 11, 110 + i * 80, 4)) + R(x - 6, sol - 24, 34, 24, U('acier'), `rx="3" ${ct(2.5)}`);
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + quad + etoiles + arche
        + G(tel ? 52 : 80, 132, AMB('spin', 8, 1, roue(38))) + G(W - (tel ? 50 : 96), tel ? 190 : 150, AMB('spin', -12, 1, roue(26))) + G(W - (tel ? 88 : 140), tel ? 226 : 192, AMB('spin', 10, 1, roue(30)))
        + colonne(-8) + colonne(W - 14)
        + R(-10, sol, W + 20, H - sol + 10, U('sol')) + R(-10, sol, W + 20, 16, U('fonte'), ct(3)) + L(`M0 ${sol + 3}H${W}`, '#c8d6ff', 2, 'opacity=".7"') + many(Math.ceil(W / 60) + 1, (i) => rivet(i * 60 + 20, sol + 9, 3.5)) + L(`M0 ${sol + 18}H${W}`, '#d9925a', 2.5),
    };
  }
  const dessus = ({ W }) => ({ html: `<linearGradient id="avf-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#07122e" stop-opacity=".9"/><stop offset="1" stop-color="#07122e" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#avf-voile)"/>` });

  /* ================= Les plans ================= */
  const plans = {};

  plans['Le jour de la raclette party'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const caquelon = EL(0, 2, 96, 9, INK, 'opacity=".4"') + L('M-70-20H-140', '#5a3a2a', 14) + F('M-80-44H80L62 0H-62z', U('fonte'), ct(3.5)) + EL(0, -44, 80, 16, U('or'), ct(3)) + AMB('bob', 4, 2, L('M-30-60q-14-18 0-34M4-62q-14-20 0-38M36-60q-14-18 0-34', '#fff', 5, 'opacity=".55"'));
    const cal = R(-70, -80, 140, 160, PAP, `rx="12" ${ct(3.5)}`) + R(-70, -80, 140, 42, U('ro'), `rx="12" ${ct(3.5)}`) + T(0, -50, 'décembre', { s: 23, f: '#fff' }) + T(0, 46, '13', { s: 78, f: INK, w: 900 });
    /* La boîte des demandes qui arrivent. */
    const ax = tel ? 340 : 690, ay = tel ? sol : sol;
    const mx = tel ? 110 : 250;
    const pile = many(16, (i) => `<g data-id="e${i}" opacity="0">${env}</g>`);
    const compteur = R(-100, -62, 200, 124, '#0b1c40', `rx="14" stroke="${ACIER}" stroke-width="3.5"`) + `<g data-id="c12">${T(0, 16, '12', { s: 68, f: VE, w: 900 })}</g><g data-id="c120" opacity="0">${T(0, 16, '120', { s: 68, f: RG, w: 900 })}</g>` + T(0, 47, 'demandes / minute', { s: 19, f: ACIER, max: 180 });
    const tonneau = EL(0, 2, 62, 8, INK, 'opacity=".4"') + F('M-48-130Q-70-65-48 0H48Q70-65 48-130z', U('bois'), ct(3.5)) + L('M-58-100H58M-58-30H58', U('acier'), 10) + R(-52, -82, 104, 40, PAP, `rx="5" ${ct(2.5)}`) + T(0, -55, 'capacité', { s: 21, f: INK, w: 900 });
    return {
      html: IN(tel ? 240 : 300, tel ? 230 : 210, k.treize, cal, 'drop', { z: k.douze - 0.4 })
        + IN(tel ? 240 : 620, sol, k.treize + 1, K(0, 0, tel ? 1.3 : 1.4, caquelon), 'rise', { z: k.douze - 0.4 })
        + IN(cx, tel ? 100 : 92, k.treize + 1.8, plaque(tel ? 'Raclette party au|Raclette Palace' : 'Raclette party au Raclette Palace', 24), 'pop', { z: k.douze - 0.3 })
        + IN(ax, sol, k.douze - 0.4, C(0, -70, 90, U('h-bl')) + G(0, 0, perso('robot', tel ? 160 : 176)), 'rise', { z: k.albert - 0.3 })
        + IN(cx, tel ? 150 : 150, k.douze - 0.2, compteur, 'pop', { z: k.albert - 0.3 })
        + `<g data-id="pile">${pile}</g>`
        + IN(cx, tel ? 272 : 262, k.retard - 0.1, fiche('en retard…', 26, BR), 'stamp', { z: k.plus - 0.1 })
        + IN(cx, tel ? 272 : 262, k.plus, fiche('puis plus de réponse', 26, RG), 'stamp', { z: k.albert - 0.3 })
        /* Albert achète */
        + qui(tel ? 170 : 230, sol, tel ? 220 : 240, k.albert - 0.2, 'albert', 'Albert', { z: k.bloque - 0.3 })
        + IN(tel ? 200 : 290, tel ? 370 : 190, k.albert, bulle(tel ? 'J’avais prévu|le coup !' : 'J’avais prévu le coup !', 'g', 23), 'pop', { z: k.paie - 0.2 })
        + IN(tel ? 380 : 520, sol, k.capacite - 0.2, K(0, 0, tel ? 1 : 1.2, tonneau), 'drop', { z: k.bloque - 0.3 })
        + many(5, (i) => IN(tel ? 300 + i * 18 : 380 + i * 30, tel ? 352 - (i % 2) * 20 : 300 - (i % 2) * 26, k.paie + i * 0.18, piece(18), 'drop', { z: k.attend - 0.1 }))
        + IN(cx, tel ? 100 : 100, k.paie - 0.1, plaque('Il paie', 28), 'pop', { z: k.attend - 0.2 })
        + IN(cx, tel ? 100 : 100, k.attend, plaque('Il attend…', 28), 'pop', { z: k.rien - 0.2 })
        + IN(tel ? 330 : 750, tel ? 220 : 220, k.attend, AMB('spin', 90, 1, L('M0-48V0H30', OR, 9) + C(0, 0, 54, 'none', `stroke="${ACIER}" stroke-width="7"`)), 'pop', { z: k.rien - 0.2 })
        + IN(cx, tel ? 150 : 120, k.rien - 0.1, plaque('Rien ne change', 36, { c: RG }), 'stamp', { z: k.bloque - 0.3 })
        + IN(cx, tel ? 260 : 220, k.bloque - 0.1, terme('Qu’est-ce qui bloque ?', 'avant d’acheter, chercher', tel ? 440 : 560), 'stamp')
        + IN(cx, sol - (tel ? 110 : 20), k.bloque + 0.2, K(0, 0, tel ? 1 : 0.9, AMB('sway', 10, 2.4, C(0, -60, 52, '#bdf0ff', `fill-opacity=".25" stroke="${U('or')}" stroke-width="13"`) + L('M36-24L90 30', BR, 20) + T(0, -38, '?', { s: 66, f: '#fff', w: 900 }))), 'pop'),
      tick(t, $) {
        const a = $('c12'), b = $('c120'); if (a) { const v = t >= k.matin; a.style.opacity = v ? 0 : 1; b.style.opacity = v ? 1 : 0; }
        for (let i = 0; i < 16; i++) { const e = $('e' + i); if (!e) continue; const td = i < 2 ? k.douze + i * 0.9 : k.matin + (i - 2) * 0.22, p = pr(t, td, 0.9, E.in);
          const x0 = -40, y0 = tel ? 300 + (i % 3) * 40 : 250 + (i % 3) * 30, x1 = (tel ? 70 : 380) + (i % 4) * 52 + (i % 2) * 8, y1 = sol - 20 - Math.floor(i / 4) * 30;
          e.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p) - Math.sin(p * Math.PI) * 90)}) rotate(${n((1 - p) * 90 + (i % 3 - 1) * 8)})`); e.style.opacity = t > td && t < k.albert - 0.3 ? 1 : 0; }
      },
    };
  };

  plans['La chaîne de seaux'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    /* La file de gens : puits à gauche, feu à droite. */
    const nb = tel ? 4 : 5, x0 = tel ? 88 : 190, pas = tel ? 90 : 140, mid = tel ? 2 : 2, ph = tel ? 150 : 180;
    const qq = ['employe', 'client', 'leon', 'virginie', 'employe'];
    const flamme = (x, y, s, i) => G(x, y, AMB('pulse', 0.1, 0.5 + i * 0.13, F('M-30 0C-50-40-10-50-14-100C14-76 12-54 24-70C30-48 46-34 30 0z', U('feu'), ct(2.5)), i * 0.3), `transform="translate(${n(x)} ${n(y)}) scale(${s})"`);
    const puits = R(-40, -70, 80, 70, U('fonte'), `rx="8" ${ct(3)}`) + EL(0, -70, 40, 10, U('eau'), ct(3)) + rivet(-24, -34) + rivet(24, -34);
    const chaine = [['Entrée', env, k.entre], ['Traitement', G(0, 40, perso('robot', 76)), k.traite], ['Sortie', F('M-26 0H14M2-18L22 0 2 18', 'none', `stroke="${VE}" stroke-width="9" stroke-linecap="round"`), k.sort], ['Feedback', L('M20-8A22 22 0 1 0 22 10M22-24v18H4', OR, 8), k.retour]];
    const pc = (i) => (tel ? [i % 2 ? 350 : 130, i < 2 ? 320 : 530] : [130 + i * 233, 340]);
    const fleche = (i) => { const [ax, ay] = pc(i), [bx, by] = pc(i + 1); return tel ? (i === 1 ? `M${ax - 20} ${ay + 55}Q240 440 ${bx + 60} ${by - 110}` : `M${ax + 76} ${ay - 55}H${bx - 76}`) : `M${ax + 72} ${ay - 55}H${bx - 74}`; };
    return {
      html: /* l'incendie */ `<g data-fx="fade" data-a="0" data-z="${k.albert - 0.4}">${(tel ? [430, 466] : [880, 930, 850]).map((x, i) => flamme(x, sol, tel ? 1.3 - i * 0.3 : 1.7 - i * 0.3, i)).join('')}${IN(tel ? 36 : 66, sol, 0.2, puits, 'rise')}</g>`
        + IN(cx, tel ? 100 : 100, k.incendie, plaque('Imagine un incendie', 28), 'drop', { z: k.fatigue - 0.3 })
        + qq.slice(0, nb).map((p, i) => IN(x0 + i * pas, sol, k.incendie + 0.4 + i * 0.2, perso(i === mid ? 'albert' : p, ph), 'rise', { z: k.albert - 0.4 })).join('')
        + many(4, (i) => `<g data-id="b${i}" opacity="0">${seau(tel ? 0.8 : 1)}</g>`)
        + IN(cx, tel ? 100 : 100, k.fatigue - 0.2, plaque(tel ? 'Quelqu’un de fatigué' : 'Au milieu, quelqu’un de fatigué', 27, { c: RG }), 'pop', { z: k.champion - 0.3 })
        + IN(x0 + mid * pas + (tel ? 24 : 30), sol - ph - 10, k.fatigue, AMB('bob', 6, 2, T(0, 0, 'z', { s: 30, f: ACIER }) + T(16, -22, 'z', { s: 38, f: ACIER }) + T(38, -50, 'Z', { s: 46, f: ACIER })), 'pop', { z: k.albert - 0.4 })
        + IN(cx, tel ? 180 : 168, k.rythme - 0.2, fiche('toute la ligne va à son rythme', 23, RG), 'rise', { z: k.champion - 0.3 })
        + IN(cx, tel ? 100 : 100, k.champion - 0.2, plaque('Un champion à côté ?', 28), 'drop', { z: k.albert - 0.4 })
        + IN(x0 + (mid + 1) * pas, sol, k.champion - 0.1, C(0, -ph * 0.55, ph * 0.5, U('h-or')) + perso('gardien', ph * 1.18), 'drop', { z: k.albert - 0.4 })
        + IN(cx, tel ? 180 : 168, k.champion + 1.4, fiche('le feu ne s’éteint pas plus vite', 23, RG), 'stamp', { z: k.albert - 0.4 })
        /* la chaîne d'Albert */
        + IN(cx, tel ? 104 : 104, k.albert - 0.2, plaque(tel ? 'L’assistant d’Albert :|la même chaîne' : 'L’assistant d’Albert : la même chaîne', 25), 'drop', { z: k.goulot - 0.4 })
        + [0, 1, 2].map((i) => DRAW(fleche(i), EAU, 10, [k.traite, k.sort, k.retour][i] - 0.4, 0.6, `data-z="${k.goulot - 0.4}"`)).join('')
        + chaine.map(([nom, ico, a], i) => { const [x, y] = pc(i); return IN(x, y, a - 0.2, poste(nom, ico), 'drop', { z: k.goulot - 0.4 }); }).join('')
        + IN(tel ? 350 : 300, tel ? 176 : 190, k.outils - 0.1, fiche('avec ses outils', 21), 'pop', { z: k.goulot - 0.4 })
        + IN(tel ? 130 : 640, tel ? 400 : 190, k.personne - 0.1, fiche(tel ? 'parfois par|une personne' : 'parfois par une personne', 20), 'pop', { z: k.goulot - 0.4 })
        + IN(tel ? 240 : 830, tel ? 590 : 430, k.retour + 0.6, fiche(tel ? 'la réponse était-elle bonne ?' : 'était-elle bonne ?', 20, VE), 'rise', { z: k.quelquun - 0.3 })
        + IN(cx, tel ? 610 : 434, k.quelquun, plaque('Quelqu’un, là-dedans, est fatigué', 24, { c: OR }), 'pop', { z: k.goulot - 0.4 })
        + IN(cx, tel ? 130 : 130, k.goulot - 0.2, terme('Bottleneck', 'le goulot : le plus lent fixe le débit de tous', tel ? 440 : 600, RG), 'stamp')
        + IN(cx, sol, k.goulot - 0.3, K(0, 0, tel ? 1.2 : 1, many(3, (i) => G(-170 + i * 170, 0, C(0, -70, 50, U('h-bl')) + perso(['employe', 'albert', 'client'][i], 150)))), 'rise')
        + many(5, (i) => IN(cx - (tel ? 120 : 130) + i * 12, sol - 30 - i * (tel ? 40 : 34), k.goulot + i * 0.2, seau(0.75), 'drop')),
      tick(t, $) {
        for (let i = 0; i < 4; i++) { const b = $('b' + i); if (!b) continue; const a = k.seaux - 0.2 + i * 0.5; let u = Math.max(0, t - a) * 0.75;
          const lent = k.fatigue - 0.1; if (t > lent) u = Math.max(0, lent - a) * 0.75 + (t - lent) * 0.14;
          const pos = (u + i * 0.25) % 1, bloque = t > k.rythme - 0.4 && t < k.albert;
          let x = x0 + pos * (nb - 1) * pas, y = sol - ph * 0.16 - Math.abs(Math.sin(pos * (nb - 1) * Math.PI)) * 40;
          if (bloque) { x = x0 + (mid - 1) * pas + 44 + (i % 2) * 34; y = sol - 2 - Math.floor(i / 2) * 44; }
          b.setAttribute('transform', `translate(${n(x)} ${n(y)})`); b.style.opacity = t > a && t < k.albert - 0.4 ? 1 : 0; }
      },
    };
  };

  plans['Compter les seaux'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const base = tel ? 552 : 424, hm = tel ? 270 : 212;
    const xs = tel ? [66, 182, 298, 414] : [160, 350, 540, 730];
    const col = [['Docs', '1 500', k.docs, 1, k.docs + 0.2, 'eau'], ['Clients', '800', k.clients, 800 / 1500, 0, 'eau'], ['Claude', '167', k.claude, 0.2, 0, 'eau'], ['Équipe', '50', k.cinquante, 0.07, 0, 'ro']];
    /* La ligne de demande : 120 par minute, au-dessus des 50 mais sous les 167 (échelle comprimée). */
    const yd = base - hm * 0.15;
    const noms = ['Docs', 'Clients', 'Claude', 'Conseillers'];
    return {
      html: IN(cx, tel ? 98 : 96, k.compte - 0.2, plaque(tel ? 'Demandes par minute|que chaque maillon avale' : 'Demandes par minute que chaque maillon avale', 23), 'drop', { z: k.voila - 0.3 })
        + IN(cx, tel ? 98 : 92, k.voila - 0.1, plaque('Le voilà', 30, { c: RG }), 'stamp', { z: k.peu - 0.3 })
        + IN(cx, tel ? 98 : 96, k.peu - 0.2, plaque(tel ? '1 sur 20 : ça paraissait peu' : 'Une demande sur vingt : ça paraissait peu', 24), 'pop')
        + col.map(([, val, a, h, , c], i) => IN(xs[i], base, k.compte + i * 0.2, tube('n' + i, hm, c), 'rise', { z: k.peu - 0.3 }) + IN(xs[i], base + 34, k.compte + 0.4 + i * 0.2, fiche(i === 3 && !tel ? 'Conseillers' : noms[i] === 'Conseillers' ? 'Équipe' : noms[i], 20, BR), 'pop', { z: k.peu - 0.3 })
          + IN(xs[i], base - hm - (tel ? 52 : 46), i === 3 ? k.cinquante - 0.1 : a + 0.4, plaque(val, tel ? 28 : 30, { l: tel ? 106 : 124, c: i === 3 ? RG : BLEU, t: i === 3 ? '#ffd0d6' : '#fff' }), 'stamp', { z: k.peu - 0.3 })).join('')
        + IN(xs[0] + (tel ? 0 : 96), tel ? sol + 46 : 250, k.tranquille, fiche('tranquille', 21, VE), 'pop', { z: k.claude - 0.2 })
        + IN(xs[1] + (tel ? 0 : 96), tel ? sol + 46 : 296, k.clients + 2, fiche('ça va', 21, VE), 'pop', { z: k.faut - 0.2 })
        + IN(cx, tel ? sol + 46 : 510, k.faut, fiche('ça passe, il en faut 120', 22, VE), 'rise', { z: k.conseillers - 0.2 })
        + DRAW(`M${tel ? 20 : 90} ${yd}H${tel ? 460 : 810}`, OR, 6, k.faut + 0.2, 1, `data-z="${k.peu - 0.3}"`) + IN(tel ? 78 : 880, tel ? yd - 28 : yd, k.faut + 0.8, fiche('il faut 120', 20, OR), 'pop', { z: k.peu - 0.3 })
        + IN(cx, tel ? sol + 46 : 510, k.vingt - 0.1, fiche(tel ? '1 demande sur 20 va aux conseillers' : 'Une demande sur vingt va vers les conseillers', 22, OR), 'rise', { z: k.quatre - 0.2 })
        + IN(cx, tel ? sol + 46 : 510, k.quatre - 0.1, fiche('chacune prend 4 minutes', 22, OR), 'pop', { z: k.dix - 0.2 })
        + IN(cx, tel ? sol + 46 : 510, k.dix - 0.1, fiche('10 personnes : 50 demandes par minute', 22, RG), 'pop', { z: k.voila - 0.2 })
        + IN(xs[3], base - hm * 0.5, k.voila, AMB('pulse', 0.06, 0.8, C(0, 0, 90, U('h-rg'))), 'pop', { z: k.peu - 0.3 })
        + DRAW(`M${xs[3] - 10} ${base - hm * 0.62}l16 34-20 18 24 34-12 22`, '#ff6a3a', 7, k.voila + 0.2, 0.5, `data-z="${k.peu - 0.3}"`)
        + IN(cx, tel ? sol + 46 : 510, k.arrive - 0.1, fiche('50, quand il en arrive 120', 25, RG), 'stamp', { z: k.mauvais - 0.3 })
        + IN(cx, tel ? sol + 46 : 510, k.mauvais - 0.2, fiche(tel ? 'Albert avait renforcé|le mauvais maillon' : 'Albert avait renforcé le mauvais maillon', 23, RG), 'pop', { z: k.peu - 0.3 })
        /* une sur vingt */
        + many(20, (i) => IN(tel ? 80 + (i % 5) * 80 : 200 + (i % 10) * 62, tel ? 250 + Math.floor(i / 5) * 78 : 220 + Math.floor(i / 10) * 100, k.peu - 0.2 + i * 0.03, (i === 13 ? C(0, 0, 40, U('h-rg')) : '') + K(0, 0, 1.15, i === 13 ? R(-24, -16, 48, 32, U('ro'), `rx="4" ${ct(2.5)}`) + L('M-24-14L0 4 24-14', INK, 2.5) : env), 'pop')),
      tick(t, $) { col.forEach(([, , a, h], i) => { const v = i === 3 ? 0.07 : i === 2 ? 0.22 : i === 1 ? 0.62 : 1; niveau($, 'n' + i, hm * v * pr(t, a - 0.1, 1.2, E.io)); }); },
    };
  };

  plans['Le suivant'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const gx = tel ? 240 : 320, gy = tel ? 360 : 280, gr = tel ? 120 : 130;
    const c2 = tel ? [240, 360] : [690, 280];
    const titres = (a, z, txt, c) => IN(cx, tel ? 104 : 100, a, plaque(txt, 25, { c: c || BLEU }), 'drop', { z });
    return {
      html: titres(k.agit - 0.1, k.limite - 0.3, tel ? 'Agir au bon endroit' : 'Agir au bon endroit : les conseillers', VE)
        + titres(k.limite - 0.2, k.marge - 0.3, 'Conseillers : limite 125')
        + titres(k.marge - 0.2, k.mieux - 0.3, 'Vise trois quarts d’occupation', VE)
        + titres(k.mieux - 0.2, k.recalcul - 0.3, 'Le goulot se déplace')
        + titres(k.recalcul - 0.2, k.cache - 0.3, 'Une hypothèse à la fois')
        + titres(k.cache - 0.2, null, 'Et si le cache tombe ?', RG)
        /* 1 sur 20 → 1 sur 50 */
        + qui(tel ? 140 : 250, sol, tel ? 180 : 230, k.guide - 0.4, 'albert', 'Albert', { z: k.limite - 0.3 })
        + IN(tel ? 340 : 640, sol, k.guide, G(0, 0, perso('robot', tel ? 170 : 210)), 'rise', { z: k.limite - 0.3 })
        + IN(tel ? 240 : 450, tel ? 230 : 210, k.guide + 0.3, fiche('Claude, mieux guidé', 24, VE), 'pop', { z: k.limite - 0.3 })
        + IN(tel ? 240 : 450, tel ? 300 : 290, k.cinquantieme - 0.2, terme('1 sur 50', tel ? 'vers les conseillers' : 'au lieu d’une sur 20', tel ? 300 : 300, VE), 'stamp', { z: k.limite - 0.3 })
        /* le manomètre des conseillers */
        + IN(gx, gy, k.limite - 0.3, mano(gr, 'aig'), 'pop', { z: k.mieux - 0.3 })
        + IN(gx, gy + gr + (tel ? 54 : 46), k.limite, fiche('Conseillers', 23, BR), 'pop', { z: k.mieux - 0.3 })
        + IN(tel ? 240 : 690, tel ? 190 : 190, k.limite + 0.4, fiche('capacité : 125 par minute', 23, VE), 'droite', { z: k.pas - 0.2 })
        + IN(tel ? 240 : 690, tel ? 190 : 190, k.pas - 0.1, fiche('Ouf ? Pas tout à fait.', 24, OR), 'stamp', { z: k.arrive - 0.2 })
        + IN(tel ? 240 : 690, tel ? 190 : 190, k.arrive - 0.1, fiche('il en arrive 120', 24, RG), 'pop', { z: k.marge - 0.2 })
        + IN(tel ? 240 : 690, tel ? 590 : 280, k.occupes - 0.1, fiche(tel ? '96 % occupés, sans pause' : 'occupés à 96 %, sans pause', 24, RG), 'droite', { z: k.eternue - 0.2 })
        + IN(tel ? 240 : 690, tel ? 590 : 330, k.eternue - 0.1, T(0, 0, 'Atchoum !', { s: 42, f: '#fff', w: 900 }), 'stamp', { z: k.marge - 0.3 })
        + IN(tel ? 240 : 690, tel ? 662 : 392, k.eternue + 1.2, fiche('et la file repart', 22, RG), 'pop', { z: k.marge - 0.3 })
        + (tel ? '' : many(5, (i) => IN(560 + i * 62, sol, k.eternue + 0.4 + i * 0.25, env ? G(0, -22, env) : '', 'gauche', { z: k.marge - 0.3 })))
        + IN(tel ? 240 : 690, tel ? 590 : 330, k.marge, fiche(tel ? 'repère : 70 à 80 %' : 'repère : 70 à 80 % d’occupation', 24, VE), 'pop', { z: k.mieux - 0.3 })
        /* le prochain : Claude */
        + IN(tel ? 240 : 270, tel ? 330 : 300, k.mieux - 0.2, mano(tel ? 90 : 110, 'm2'), 'gauche', { z: k.recalcul - 0.3 }) + IN(tel ? 240 : 270, tel ? 466 : 452, k.mieux, fiche('Conseillers : mieux', 22, VE), 'pop', { z: k.recalcul - 0.3 })
        + IN(tel ? 370 : 690, sol, k.prochain - 0.4, C(0, -90, 110, U('h-or')) + perso('robot', tel ? 120 : 220), 'rise', { z: k.recalcul - 0.3 })
        + IN(tel ? 150 : 690, tel ? 580 : 184, k.prochain, fiche('le prochain : Claude', 24, OR), 'stamp', { z: k.recalcul - 0.3 })
        /* recalcul */
        + IN(cx, tel ? 360 : 286, k.recalcul - 0.1, R(-(tel ? 210 : 260), -110, tel ? 420 : 520, 220, PAP, `rx="10" stroke="${BR}" stroke-width="5"`) + T(0, -62, 'Le calcul, refait', { s: 28, f: INK, w: 900 }) + T(0, -10, 'limite ÷ consommation', { s: 26, f: '#17407c', w: 800 }) + T(0, 34, 'par demande', { s: 26, f: '#17407c', w: 800 }) + T(0, 84, '= demandes par minute', { s: 24, f: INK }), 'rise', { z: k.cache - 0.3 })
        /* le cache tombe */
        + IN(gx, gy + (tel ? 50 : 0), k.cache - 0.2, mano(gr, 'm3', k.bloque - 0.3), 'pop')
        + IN(gx, gy + gr + (tel ? 94 : 46), k.cache, fiche('Claude (tokens d’entrée)', 22, BR), 'pop')
        + IN(tel ? 240 : 690, tel ? 180 : 190, k.passe - 0.2, `<g data-id="v167">${T(0, 20, '167', { s: 72, f: VE, w: 900 })}</g><g data-id="v42" opacity="0">${T(0, 20, '42', { s: 84, f: RG, w: 900 })}</g>`, 'pop')
        + IN(tel ? 240 : 690, tel ? 232 : 250, k.passe, T(0, 0, 'demandes par minute', { s: 22, f: ACIER }), 'fade')
        + IN(tel ? 240 : 690, tel ? 660 : 350, k.bloque - 0.1, plaque(tel ? 'C’est Claude qui bloque' : 'Là, c’est lui qui bloque tout', 24, { c: RG }), 'stamp'),
      tick(t, $) {
        regle($, 'aig', t, [[0, 0.3], [k.limite, 0.4], [k.arrive, 0.72], [k.eternue, 0.82], [k.marge + 0.6, 0.56]]);
        regle($, 'm2', t, [[0, 0.7], [k.mieux + 0.3, 0.42]]);
        regle($, 'm3', t, [[0, 0.3], [k.cache, 0.46], [k.passe, 0.92]]);
        const a = $('v167'), b = $('v42'); if (a) { const v = t > k.passe + 0.8; a.style.opacity = v ? 0 : 1; b.style.opacity = v ? 1 : 0; }
      },
    };
  };

  plans['Celui qui ralentit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const cols = 5, px = (i) => (tel ? 80 + (i % cols) * 80 : 130 + (i % cols) * 92), py = (i) => (tel ? 268 + Math.floor(i / cols) * 74 : 226 + Math.floor(i / cols) * 58);
    const prise = R(-32, -22, 64, 44, '#0b1c40', `rx="9" stroke="${ACIER}" stroke-width="2.5"`);
    return {
      html: IN(cx, tel ? 104 : 100, k.panne - 0.1, plaque('Une panne plus sournoise', 27, { c: OR }), 'drop', { z: k.fichier - 0.3 })
        + IN(cx, sol, k.panne, K(0, 0, tel ? 1.1 : 1, many(3, (i) => G(-170 + i * 170, 0, i === 1 ? AMB('sway', 3, 5, perso('employe', 170)) : perso('employe', 170)))), 'rise', { z: k.fichier - 0.3 })
        + IN(cx, tel ? 280 : 200, k.ralentit - 0.2, fiche(tel ? 'Personne ne tombe,|quelqu’un ralentit' : 'Personne ne tombe, mais quelqu’un ralentit', 26, BR), 'stamp', { z: k.fichier - 0.3 })
        /* les vingt places */
        + IN(cx, tel ? 110 : 100, k.fichier - 0.2, plaque(tel ? 'Fichier clients :|20 appels à la fois' : 'Le fichier des clients : 20 appels à la fois', 24), 'drop', { z: k.little - 0.3 })
        + many(20, (i) => IN(px(i), py(i), k.vingt - 0.6 + i * 0.04, prise + `<g data-id="o${i}">${R(-26, -16, 52, 32, U('eau'), `rx="6" ${ct(2)}`)}</g>`, 'pop', { z: k.little - 0.3 }))
        + IN(tel ? 240 : 730, tel ? 590 : 222, k.sec - 0.2, plaque('1,5 s par appel', 26, { c: VE }), 'droite', { z: k.douze - 0.2 })
        + IN(tel ? 240 : 730, tel ? 660 : 292, k.sec + 0.6, fiche('800 par minute : tout va bien', 20, VE), 'pop', { z: k.douze - 0.2 })
        + IN(tel ? 240 : 730, tel ? 590 : 222, k.douze - 0.1, plaque('12 s par appel', 28, { c: RG }), 'stamp', { z: k.little - 0.3 })
        + IN(tel ? 240 : 730, tel ? 660 : 292, k.erreur - 0.1, fiche('aucune erreur, aucune alerte', 20, OR), 'pop', { z: k.huit - 0.2 })
        + IN(tel ? 240 : 730, tel ? 660 : 292, k.huit - 0.1, fiche('place prise 8 fois plus longtemps', 20, RG), 'pop', { z: k.limite - 0.2 })
        + IN(cx, tel ? 196 : 500, k.limite - 0.1, fiche('limite : 800 → 100 par minute', 28, RG), 'stamp', { z: k.accuse - 0.2 })
        + IN(tel ? 370 : 800, sol, k.accuse - 0.4, perso('robot', tel ? 150 : 150), 'droite', { z: k.little - 0.3 })
        + IN(tel ? 250 : 680, tel ? 196 : 360, k.accuse, bulle('C’est Claude !', tel ? 'g' : 'g', 24, RG), 'stamp', { z: k.little - 0.3 })
        /* la loi de Little */
        + IN(cx, tel ? 150 : 138, k.little - 0.2, terme('Loi de Little', 'Little’s law', tel ? 400 : 440), 'stamp')
        + IN(tel ? 240 : 190, tel ? 300 : 300, k.places - 0.2, plaque(tel ? 'places occupées' : 'places|occupées', 28, { l: tel ? 300 : 230, c: OR }), 'gauche')
        + IN(tel ? 240 : 355, tel ? 362 : 300, k.places + 0.5, T(0, 16, '=', { s: 58, f: OR, w: 900 }), 'pop')
        + IN(tel ? 240 : 520, tel ? 430 : 300, k.places + 0.8, plaque(tel ? 'nombre d’appels' : 'nombre|d’appels', 28, { l: tel ? 300 : 230 }), 'droite')
        + IN(tel ? 240 : 682, tel ? 496 : 300, k.duree - 0.5, T(0, 16, '×', { s: 58, f: OR, w: 900 }), 'pop')
        + IN(tel ? 240 : 822, tel ? 564 : 300, k.duree - 0.2, plaque(tel ? 'leur durée' : 'leur|durée', 28, { l: tel ? 300 : 200 }), 'droite'),
      tick(t, $) {
        for (let i = 0; i < 20; i++) { const o = $('o' + i); if (!o) continue; const lent = t >= k.douze - 0.1;
          const per = lent ? 12 : 1.5, ph = (i * 0.37) % 1, u = (((t / (per / 1.2)) + ph) % 1);
          const plein = lent ? t > k.douze + (i % 20) * 0.12 || u < 0.5 : ((t * 0.7 + ph) % 1) < 0.35;
          o.style.opacity = t > k.vingt - 0.4 ? (plein ? 1 : 0.1) : 0; o.firstChild.setAttribute('fill', lent && plein ? U('ro') : U('eau')); }
      },
    };
  };

  plans['La clé qui ouvre tout'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const cle = C(0, 0, 26, 'none', `stroke="${INK}" stroke-width="19"`) + C(0, 0, 26, 'none', `stroke="${U('or')}" stroke-width="13"`) + L('M30 0H100M80 0v24M97 0v18', INK, 19) + L('M30 0H100M80 0v24M97 0v18', BR, 12);
    const porte = R(-60, -170, 120, 170, '#05101f', `rx="4" ${ct(3)}`) + `<g data-id="battant">${R(-54, -164, 108, 164, U('fonte'), ct(3))}${C(34, -80, 7, OR, ct(2))}${rivet(-36, -144)}${rivet(36, -144)}</g>`;
    const casiers = (w) => { const nb = 4; return R(-w / 2, -150, w, 150, U('fonte'), `rx="8" ${ct(3.5)}`) + many(nb, (i) => { const x = -w / 2 + 8 + i * (w - 16) / nb, l = (w - 16) / nb - 6; return R(x, -140, l, 130, '#17407c', `rx="5" ${ct(2)}`) + R(x + l / 2 - 14, -118, 28, 12, PAP) + C(x + l - 9, -70, 4, OR) + `<g data-id="op${i}" opacity="0">${R(x, -140, l, 130, '#0b1c40', `rx="5" stroke="${OR}" stroke-width="3"`)}${R(x + 8, -126, l - 16, 60, PAP, `rx="3" ${ct(2)}`)}${T(x + l / 2, -86, '€', { s: 30, f: INK, w: 900 })}</g>`; }); };
    const ax = tel ? 80 : 200, dx = tel ? 300 : 620;
    return {
      html: IN(cx, tel ? 104 : 100, k.casser - 0.2, plaque(tel ? 'Casser sans que|le trafic bouge' : 'Casser sans que le trafic bouge', 26, { c: OR }), 'drop', { z: k.employes - 0.3 })
        + IN(cx, sol, k.casser + 0.4, porte, 'rise', { z: k.meme - 0.3 })
        + IN(tel ? 110 : 270, sol, k.employes - 0.2, perso('employe', tel ? 170 : 200) + G(0, 18, fiche('les employés', 19)), 'gauche', { z: k.meme - 0.3 })
        + IN(tel ? 380 : 700, sol, k.hotels - 0.5, perso('client', tel ? 170 : 200) + G(0, 18, fiche(tel ? 'hôtels partenaires' : 'les hôtels partenaires', 19)), 'droite', { z: k.meme - 0.3 })
        + IN(cx, tel ? 180 : 190, k.hotels - 0.2, fiche(tel ? 'Virginie ouvre la porte' : 'Virginie ouvre aux hôtels partenaires', 23, BR), 'pop', { z: k.meme - 0.3 })
        + IN(cx, tel ? 120 : 108, k.meme - 0.2, plaque(tel ? 'Même nombre de|demandes, danger' : 'Même nombre de demandes, et pourtant : danger', 25, { c: RG }), 'stamp', { z: k.cle - 0.3 })
        + IN(cx, tel ? 330 : 290, k.meme, mano(tel ? 90 : 90, 'calme'), 'pop', { z: k.cle - 0.3 }) + IN(cx, tel ? 468 : 424, k.meme + 0.3, fiche('trafic : inchangé', 22, VE), 'pop', { z: k.cle - 0.3 })
        /* l'assistant et la clé */
        + IN(ax, sol, k.cle - 0.2, perso('robot', tel ? 150 : 180), 'rise', { z: k.solution - 0.3 })
        + IN(ax + (tel ? 10 : 60), sol - (tel ? 180 : 230), k.cle, AMB('sway', 6, 2, K(0, 0, tel ? 0.9 : 1.1, cle)), 'drop', { z: k.confused - 0.3 })
        + IN(tel ? 300 : 620, sol, k.cle - 0.1, casiers(tel ? 320 : 440), 'rise', { z: k.solution - 0.3 })
        + IN(cx, tel ? 104 : 100, k.cle, plaque('Une clé qui ouvre tout', 27, { c: OR }), 'drop', { z: k.droits - 0.3 })
        + IN(tel ? 240 : 450, tel ? 210 : 186, k.prompt - 0.1, fiche(tel ? 'prompt : « ne montre que ce|qui concerne la personne »' : 'prompt : « ne montre que ce qui concerne la personne »', 21, BR), 'stamp', { z: k.droits - 0.3 })
        + IN(tel ? 420 : 890, sol, k.curieux - 0.2, perso('voleur', tel ? 130 : 170), 'droite', { z: k.droits - 0.3 })
        + IN(tel ? 250 : 780, tel ? 326 : 274, k.voit - 0.1, fiche(tel ? 'les prix de|l’hôtel d’à côté' : 'les prix négociés d’à côté !', 21, RG), 'stamp', { z: k.droits - 0.3 })
        + IN(cx, tel ? 150 : 150, k.droits - 0.1, fiche(tel ? 'Tous les droits, pour|quelqu’un qui ne les a pas' : 'Tous les droits, pour quelqu’un qui ne les a pas', 24, RG), 'pop', { z: k.confused - 0.2 })
        + IN(cx, tel ? 150 : 132, k.confused - 0.1, terme('Confused deputy', 'il agit avec plus de droits que toi', tel ? 440 : 520, RG), 'stamp', { z: k.solution - 0.3 })
        /* la solution */
        + IN(cx, tel ? 104 : 100, k.solution - 0.2, plaque(tel ? 'Chercher avec les droits|de la personne' : 'Chercher avec les droits de la personne', 26, { c: VE }), 'drop')
        + IN(tel ? 70 : 140, sol, k.solution, perso('client', tel ? 150 : 200), 'gauche')
        + IN(tel ? 218 : 380, tel ? 440 : 330, k.personne - 0.4, R(-62, -46, 124, 92, U('fonte'), `rx="12" stroke="${VE}" stroke-width="4"`) + T(0, -6, 'ton', { s: 24 }) + T(0, 24, 'code', { s: 24 }), 'pop')
        + DRAW(tel ? 'M120 480L160 450' : 'M200 360H312', VE, 9, k.personne - 0.2, 0.5) + DRAW(tel ? 'M284 440H330' : 'M448 330H560', VE, 9, k.personne + 0.5, 0.5)
        + IN(tel ? 400 : 640, tel ? 500 : 380, k.personne + 0.2, R(-55, -130, 110, 130, '#17407c', `rx="7" stroke="${VE}" stroke-width="4"`) + R(-34, -110, 68, 70, PAP, `rx="4" ${ct(2)}`) + G(0, -72, ok(22)) + T(0, -12, 'permis', { s: 20 }), 'rise')
        + IN(tel ? 400 : 810, tel ? 640 : 380, k.personne + 0.7, R(-48, -110, 96, 110, '#0b1c40', `rx="7" stroke="${RG}" stroke-width="3"`) + G(0, -60, ko(26)) + T(0, -12, 'fermé', { s: 20 }), 'rise')
        + IN(tel ? 240 : 560, tel ? 680 : 430, k.recoit - 0.1, fiche(tel ? 'Pas reçu par Claude :|pas révélé' : 'Ce que Claude ne reçoit pas, il ne peut pas le révéler', 23, VE), 'stamp'),
      tick(t, $) {
        const b = $('battant'); if (b) { const p = pr(t, k.porte, 1.2, E.io); b.setAttribute('transform', `translate(${n(-54 * (1 - (1 - p * 0.85)))} 0) scale(${(1 - p * 0.85).toFixed(3)} 1)`); }
        regle($, 'calme', t, [[0, 0.35]]);
        for (let i = 0; i < 4; i++) { const o = $('op' + i); if (o) o.style.opacity = pr(t, k.voit - 0.3 + i * 0.15, 0.4); }
      },
    };
  };

  plans['Les seaux qui reviennent'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const ox = cx, oy = tel ? 380 : 288, rx = tel ? 160 : 290, ry = tel ? 180 : 130;
    const et = [[k.corrige, '1. Corriger', -90], [k.test, '2. Test', 0], [k.echoue, '3. Il échoue', 90], [k.repare, '4. On répare', 180]];
    const table = R(-110, -56, 220, 18, U('bois'), `rx="5" ${ct(3)}`) + R(-90, -38, 16, 38, U('bois'), ct(2.5)) + R(74, -38, 16, 38, U('bois'), ct(2.5)) + many(5, (i) => R(-70 + i * 6, -72 - i * 12, 100, 12, PAP, `rx="3" ${ct(2)}`)) + L('M30-120q30 10 44 40M44-122l30 20', '#fff', 1.5, 'opacity=".6"');
    const bac = R(-110, -140, 220, 140, '#0b1c40', `rx="12" stroke="${ACIER}" stroke-width="3.5"`) + `<rect data-id="liq" x="-104" y="-96" width="208" height="90" rx="6" fill="${U('eau')}"/>` + [0, 1, 2].map((i) => R(-70 + i * 52, -82, 40, 54, PAP, `rx="4" ${ct(2)}`) + R(-63 + i * 52, -70, 26, 5, '#93a3c4') + R(-63 + i * 52, -58, 26, 5, '#93a3c4')).join('') + T(0, -112, 'les documents', { s: 21, f: ACIER });
    return {
      html: IN(cx, tel ? 104 : 100, k.vides - 0.2, plaque('Les seaux qui reviennent', 27), 'drop', { z: k.feedback - 0.2 })
        + many(4, (i) => IN(tel ? 80 + i * 106 : 240 + i * 160, sol, k.vides + i * 0.2, AMB('sway', 5, 2.4 + i * 0.2, seau(1.2, 'eau', false)), 'droite', { z: k.feedback - 0.1 }))
        + IN(cx, tel ? 160 : 190, k.feedback - 0.2, terme('Feedback', 'le retour : les seaux vides', tel ? 380 : 440, VE), 'stamp', { z: k.tour - 0.3 })
        + IN(cx, sol, k.table - 0.4, K(0, 0, tel ? 1.2 : 1.2, table), 'rise', { z: k.tour - 0.3 })
        + IN(cx, tel ? 450 : 330, k.table + 0.5, fiche('des avis que personne ne lit', 22, RG), 'stamp', { z: k.tour - 0.3 })
        /* la boucle */
        + IN(cx, tel ? 100 : 96, k.tour - 0.1, plaque('Un vrai retour fait le tour', 26, { c: VE }), 'drop', { z: k.sale - 0.3 })
        + IN(ox, oy, k.tour, EL(0, 0, rx, ry, 'none', `stroke="${INK}" stroke-width="30"`) + EL(0, 0, rx, ry, 'none', `stroke="${U('acier')}" stroke-width="22"`) + EL(0, 0, rx, ry, 'none', `stroke="${EAU}" stroke-width="10" stroke-dasharray="20 16" data-amb="dash" data-m="40" data-p="1"`), 'pop', { z: k.sale - 0.3 })
        + et.map(([a, nom, ang]) => { const x = ox + Math.cos(ang / 57.3) * rx, y = oy + Math.sin(ang / 57.3) * ry; return IN(x + (tel ? (ang === 0 ? -34 : ang === 180 ? 34 : 0) : 0), y, a - 0.2, plaque(nom, tel ? 21 : 26, { c: ang === 90 ? RG : OR }), 'pop', { z: k.sale - 0.3 }); }).join('')
        + IN(ox, oy - (tel ? 20 : 12), k.passe - 0.2, ok(tel ? 44 : 50) + G(0, 74, fiche('il passe', 23, VE)), 'stamp', { z: k.sale - 0.3 })
        + IN(ox, oy, k.corrige + 0.2, G(0, 30, perso('employe', tel ? 100 : 110)), 'rise', { z: k.test - 0.2 })
        /* l'eau sale */
        + IN(cx, tel ? 100 : 96, k.sale - 0.2, plaque('Attention à l’eau sale', 28, { c: RG }), 'drop', { z: k.entretien - 0.3 })
        + IN(tel ? 240 : 620, sol, k.sale, K(0, 0, tel ? 1.15 : 1.4, bac), 'rise', { z: k.entretien - 0.3 })
        + IN(tel ? 58 : 200, sol, k.utile - 0.5, perso('client', tel ? 130 : 180), 'gauche', { z: k.entretien - 0.3 })
        + IN(tel ? 132 : 240, tel ? 210 : 220, k.utile, fiche('clic : « utile »', 24, OR), 'stamp', { z: k.entretien - 0.3 })
        + `<g data-id="goutte" opacity="0">${C(0, 0, 44, U('h-or'))}${R(-24, -18, 48, 36, U('sale'), `rx="8" ${ct(2.5)}`)}${T(0, 9, '?', { s: 28, f: '#fff', w: 900 })}</g>`
        + IN(tel ? 240 : 620, tel ? 300 : 192, k.fausse - 0.1, fiche(tel ? 'fausse, elle devient|une source' : 'si elle est fausse, elle devient une source', 21, RG), 'pop', { z: k.entretien - 0.3 })
        /* l'entretien */
        + IN(cx, tel ? 100 : 96, k.entretien - 0.2, plaque(tel ? 'Chaque maillon|s’entretient' : 'Chaque maillon demande de l’entretien', 26), 'drop')
        + IN(tel ? 130 : 260, tel ? 300 : 300, k.entretien + 0.3, R(-56, -74, 112, 148, PAP, `rx="6" ${ct(3)}`) + many(5, (i) => R(-38, -50 + i * 22, 76 - (i % 2) * 20, 8, '#93a3c4', 'rx="3"')) + G(40, -64, AMB('spin', 40, 1, roue(20, '#e0a22e'))), 'gauche')
        + IN(tel ? 340 : 600, tel ? 300 : 300, k.prevenu - 0.2, AMB('sway', 10, 1.4, F('M-46 30C-26 16-40-42 0-46C40-42 26 16 46 30z', U('or'), ct(3)) + C(0, 40, 11, U('or'), ct(3))) + T(0, -62, '?', { s: 52, f: '#fff', w: 900 }), 'pop')
        + IN(tel ? 240 : 420, tel ? 420 : 440, k.prevenu, fiche('un document change : qui le sait ?', 22, OR), 'rise')
        + IN(tel ? 130 : 780, sol, k.mois - 1.2, perso('robot', tel ? 150 : 170), 'rise')
        + IN(tel ? 340 : 800, tel ? 550 : 178, k.mois - 0.2, terme('6 mois', 'faux, avec assurance', tel ? 240 : 270, RG), 'stamp'),
      tick(t, $) {
        const g = $('goutte'); if (g) { const p = pr(t, k.entre - 0.5, 1.4, E.in); const x0 = tel ? 110 : 250, y0 = tel ? 250 : 262, x1 = tel ? 240 : 620, y1 = sol - 80;
          g.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p) - Math.sin(p * Math.PI) * 120)}) rotate(${n(p * 180)})`); g.style.opacity = t > k.utile + 0.4 && t < k.entretien - 0.3 && p < 1 ? 1 : 0; }
        const l = $('liq'); if (l) l.setAttribute('fill', t > k.entre + 0.9 ? U('sale') : U('eau'));
      },
    };
  };

  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, items = blocs[0].options, t1 = items[0].a - 0.3;
    const ry = (i) => (tel ? 330 + i * 112 : 258 + i * 76), rw = tel ? 444 : 700;
    const txt = tel ? ['1. Plus de capacité|chez Claude', '2. Une autre base|de recherche', '3. Grouper les 3 appels|à la paie en 1'] : ['1. Plus de capacité chez Claude', '2. Changer la base de recherche', '3. Grouper les 3 appels à la paie en 1'];
    const opt = (it, i) => { const h = tel ? 96 : 60; return IN(cx, ry(i), it.a - 0.2, R(-rw / 2, -h / 2, rw, h, U('fonte'), `rx="10" stroke="${BLEU}" stroke-width="3"`) + T(-rw / 2 + 20, tel ? -6 : 9, txt[i], { s: tel ? 26 : 27, a: 'start', max: rw - 90 }), 'gauche', { z: k.reflexe - 0.3 })
      + (it.on != null ? IN(cx, ry(i), it.on, R(-rw / 2, -h / 2, rw, h, 'none', `rx="10" stroke="${VE}" stroke-width="6"`) + G(rw / 2 - 36, 0, ok(24)), 'pop', { z: k.reflexe - 0.3 }) : IN(cx + rw / 2 - 36, ry(i), it.mal + i * 0.15, ko(20), 'stamp', { z: k.reflexe - 0.3 })); };
    const donnee = (x, y, a, t1_, t2, c, z) => IN(x, y, a, R(-(tel ? 210 : 135), -44, tel ? 420 : 270, 88, PAP, `rx="8" stroke="${c}" stroke-width="4"`) + T(0, -8, t1_, { s: 23, f: INK, w: 900, max: tel ? 400 : 250 }) + T(0, 26, t2, { s: 21, f: '#17407c', max: tel ? 400 : 250 }), 'pop', { z });
    return {
      html: IN(cx, tel ? 300 : 250, k.toi, plaque('À toi !', 56, { c: OR }), 'stamp', { z: k.lent - 0.3 })
        + IN(cx, tel ? 104 : 100, k.lent - 0.2, plaque(tel ? 'Ralentit dès 40|demandes par minute' : 'Un assistant interne ralentit dès 40 par minute', 25, { c: RG }), 'drop', { z: k.reflexe - 0.3 })
        + donnee(tel ? 240 : 180, tel ? 230 : 190, k.claude - 0.2, 'Claude : 40 %', 'aucune erreur', VE, t1)
        + donnee(tel ? 240 : 480, tel ? 340 : 190, k.paie - 0.2, 'Paie : 8 à la fois', 'le logiciel de paie', BR, t1)
        + donnee(tel ? 240 : 780, tel ? 450 : 190, k.quatre - 0.2, '4 secondes', '3 appels par demande', BR, t1)
        + IN(cx, sol, k.lent, K(0, 0, tel ? 0.9 : 1, perso('robot', 200)), 'rise', { z: t1 })
        + IN(cx, tel ? 210 : 176, t1, fiche(tel ? 'Claude 40 % · paie 8 à la fois|4 s, 3 par demande' : 'Claude à 40 % · paie : 8 à la fois, 4 s, 3 par demande', 21, BR), 'pop', { z: k.reflexe - 0.3 })
        + items.map(opt).join('')
        /* Claude est loin de sa limite */
        + IN(cx, tel ? 104 : 100, k.reflexe - 0.2, plaque('Augmenter Claude : le réflexe', 26), 'drop', { z: k.compte - 0.3 })
        + IN(cx, tel ? 360 : 300, k.reflexe, mano(tel ? 130 : 120, 'g40'), 'pop', { z: k.compte - 0.3 })
        + IN(cx, tel ? 570 : 440, k.limite - 0.1, fiche('Claude : 40 %, loin de sa limite', 24, VE), 'stamp', { z: k.compte - 0.3 })
        /* la paie */
        + IN(cx, tel ? 104 : 100, k.compte - 0.2, plaque('Compte la paie', 30, { c: OR }), 'drop')
        + IN(cx, tel ? 240 : 190, k.compte + 0.3, fiche('8 appels toutes les 4 secondes', 26, BR), 'pop')
        + IN(cx, tel ? 340 : 270, k.cent - 0.2, terme('120 appels', 'par minute', tel ? 340 : 360), 'stamp')
        + IN(cx, tel ? 440 : 360, k.quarante - 0.9, fiche('÷ 3 appels par demande', 26, BR), 'rise')
        + IN(cx, tel ? 560 : 440, k.quarante, plaque(tel ? '40 demandes par minute :|là où ça ralentit' : '40 demandes par minute : pile là où ça ralentit', 24, { c: RG }), 'stamp'),
      tick(t, $) { regle($, 'g40', t, [[0, 0], [k.reflexe + 0.4, 0.4]]); },
    };
  };

  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const vals = [0.85, 0.7, 0.2, 0.75], xs = tel ? [66, 182, 298, 414] : [360, 500, 640, 780];
    const noms = ['Docs', 'CRM', 'Équipe', 'Claude'];
    return {
      html: IN(cx, tel ? 104 : 100, k.party - 0.2, plaque('À la raclette party suivante', 26), 'drop', { z: k.retiens - 0.3 })
        + IN(cx, tel ? 180 : 170, k.rien - 0.4, fiche('Albert n’achète rien', 28, VE), 'stamp', { z: k.albert - 0.3 })
        + qui(tel ? 90 : 170, sol, tel ? 180 : 250, k.party, 'albert', 'Albert', { z: k.retiens - 0.3 })
        + IN(tel ? 110 : 220, tel ? 400 : 180, k.albert, bulle(tel ? 'Je recompte|mes seaux !' : 'Je recompte mes seaux !', 'g', 23), 'pop', { z: k.retiens - 0.3 })
        + xs.map((x, i) => IN(tel ? 190 + i * 80 : x, sol, k.albert + i * 0.35, seau(tel ? 1.3 : 1.7), 'drop', { z: k.retiens - 0.3 }) + IN(tel ? 190 + i * 80 : x, sol - (tel ? 118 : 148), k.albert + 0.2 + i * 0.35, plaque(String(i + 1), 26, { l: 58 }), 'pop', { z: k.retiens - 0.3 })).join('')
        + IN(tel ? 330 : 600, tel ? 260 : 200, k.semaine - 0.2, terme('1 semaine', 'avant la fête', tel ? 280 : 300, VE), 'stamp', { z: k.retiens - 0.3 })
        + IN(cx, tel ? 190 : 170, k.retiens - 0.2, terme('La règle', 'avant d’acheter quoi que ce soit,|trouve le seau le plus lent', tel ? 444 : 560), 'stamp')
        + xs.map((x0, i) => { const x = tel ? x0 : 210 + i * 180; return IN(x, tel ? 430 : 346, k.retiens + i * 0.15, mano(tel ? 42 : 60, 'r' + i, i === 2 ? k.seau : 0), 'pop') + IN(x, tel ? 510 : 444, k.retiens + 0.3 + i * 0.15, fiche(noms[i], 20, i === 2 ? RG : BR), 'pop'); }).join('')
        + IN(tel ? xs[2] : 570, tel ? 590 : 500, k.seau + 0.2, AMB('bob', 5, 1.4, F('M0-22L18 4H7V18H-7V4H-18z', RG, ct(3))), 'pop'),
      tick(t, $) { vals.forEach((v, i) => regle($, 'r' + i, t, [[0, 0], [k.retiens + 0.3 + i * 0.15, [0.08, 0.15, 0.92, 0.5][i]]])); },
    };
  };

  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 760;
    return {
      html: IN(W / 2, 100, 0.1, plaque('Pour aller plus loin', 32, { c: OR }), 'drop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 26, c = [OR, VE, BLEU][i], h = tel ? 124 : 88; return IN(W / 2, (tel ? 240 : 200) + i * (tel ? 142 : 102), x.a - 0.2, `<a href="#/m/${x.vers}">${R(-w / 2, -h / 2, w, h, U('fonte'), `rx="10" stroke="${c}" stroke-width="4"`)}${C(-w / 2 + 34, 0, 20, c, ct(3))}${T(-w / 2 + 34, 9, '›', { s: 32, f: INK, w: 900 })}${T(22, tel ? -32 : -12, x.quoi, { s: 19, w: 650, f: c, max: w - 100 })}${T(22, deux ? 0 : tel ? 16 : 22, deux ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, max: w - 96 })}</a>`, 'droite'); }).join('')
        + (tel ? '' : [34, 74, 886, 926].map((x, i) => IN(x, SOL(tel), 0.3 + i * 0.12, AMB('sway', 4, 2.4, seau(0.7), i * 0.2), 'drop')).join('')),
    };
  };

  /* D'un plan au suivant, la planche du banc d’essai coulisse. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films['architecture-valeur'] = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
