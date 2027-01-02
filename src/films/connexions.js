/* « Choisir comment brancher Claude », film « la station sous la neige » : la nuit d'hiver, le téléphérique rouge, les sommets et la multiprise de la page.
   Les cinq façons sont des trajets dans la neige : le pain sur la table du chalet, la voiture, le bus, les pas à travers champs, la cabine qui porte la demande chez un autre. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#cn-${id})`;
  const INK = '#141033', SN = '#eef3ff', ROU = '#ff5a6e', VE = '#5fe3a8', BL = '#7fd8ff', OR = '#ffb45c', VI = '#c9a6ff', JA = '#ffd96b';
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="cn-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((v, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="cn-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#0d1440', '#223068', '#545c98', '#a8809e']) + lg('neige', ['#f4f7ff', '#b9c6ea', '#6a7ab4']) + lg('m1', ['#5c68a8', '#2a3260']) + lg('m2', ['#333d70', '#1a2050']) + lg('cab', ['#ff7a66', '#c22c44', '#701030']) + lg('ac', ['#c8d6fa', '#6a7cb8', '#2a3566'], 1, 0) + lg('vitre', ['#fff6d0', '#f0a040']) + lg('bois', ['#a8705a', '#4a2a34']) + lg('bus', ['#ffd478', '#e8862c']) + lg('plaque', ['#2c3878', '#161c48']) + lg('mur', ['#6a4458', '#3a2440'])
    + halo('h', '#ffd98a', 0.75) + halo('h-b', '#cfe0ff', 0.5) + halo('h-r', '#ff5a70', 0.7) + halo('h-v', '#5fe3a8', 0.6);

  /* ---------- Les pièces ---------- */
  const lueur = (x, y, rx, ry, c = 'h') => EL(x, y, rx, ry, U(c));
  const ombre = (x, y, rx, ry = 8) => EL(x, y, rx, ry, '#2a3566', 'opacity=".45"');
  /* La neige posée sur un bord, de -l/2 à l/2. */
  const calotte = (l, y) => { let d = `M${-l / 2} ${y + 4}Q${-l / 2} ${y - 7} ${-l / 2 + 12} ${y - 7}`; const q = Math.max(2, Math.round(l / 40)), p = (l - 24) / q; for (let i = 0; i < q; i++) d += `q${n(p / 2)} ${i % 2 ? -7 : -3} ${n(p)} 0`; return F(`${d}Q${l / 2} ${y - 7} ${l / 2} ${y + 4}Q${l / 4} ${y - 1} 0 ${y + 3}T${-l / 2} ${y + 4}Z`, SN); };
  /* Une plaque émaillée coiffée de neige ; « | » passe à la ligne. */
  const plaque = (txt, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 36, h = li.length * s * 1.2 + s * 0.85; return R(-l / 2 + 4, -h / 2 + 7, l, h, '#0a0c24', 'rx="12" opacity=".4"') + R(-l / 2, -h / 2, l, h, o.f || U('plaque'), `rx="12" stroke="${o.c || '#8b9bd0'}" stroke-width="${o.e || 3}"`) + calotte(l - 8, -h / 2) + T(0, -h / 2 + s * 1.32, txt, { s, f: o.tf || '#fff', w: 800, max: l - 20 }); };
  /* Le nom officiel : le grand panneau de la station. */
  const terme = (mot, sous, l = 420, c = JA) => { const h = 98; return R(-l / 2 + 5, -h / 2 + 8, l, h, '#0a0c24', 'rx="16" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('cab'), `rx="16" ${ct(3.5)}`) + R(-l / 2 + 8, -h / 2 + 8, l - 16, h - 16, 'none', `rx="10" stroke="${c}" stroke-width="2.5"`) + calotte(l - 6, -h / 2) + T(0, 4, mot, { s: 40, f: '#fff', w: 900, max: l - 40 }) + T(0, 33, sous, { s: 20, f: '#ffe9c4', w: 700, max: l - 34 }); };
  const sapin = (s = 1) => K(0, 0, s, R(-5, -14, 10, 16, '#241630') + F('M0-110l24 36h-11l26 34h-13l26 36h-104l26-36h-13l26-34h-11z', U('m2')) + F('M0-110l24 36h-11l-13-10-13 10h-11z', SN));
  /* Un chalet, le pied en (0,0). */
  const chalet = (w = 150, h = 100, o = {}) => lueur(0, -h * 0.4, w * 0.9, h) + R(-w / 2, -h, w, h, U('mur'), ct(3.5)) + many(4, (i) => L(`M${-w / 2} ${-h + 20 + i * h * 0.2}H${w / 2}`, '#2a1830', 2, 'opacity=".6"'))
    + F(`M${-w / 2 - 22} ${-h + 6}L0 ${-h - w * 0.34}L${w / 2 + 22} ${-h + 6}L${w / 2 + 6} ${-h + 14}L0 ${-h - w * 0.34 + 24}L${-w / 2 - 6} ${-h + 14}Z`, U('bois'), ct(3)) + F(`M${-w / 2 - 22} ${-h + 6}L0 ${-h - w * 0.34}L${w / 2 + 22} ${-h + 6}q-16-2-22 -10L0 ${-h - w * 0.34 + 16}L${-w / 2} ${-h - 4}q-8 10-22 10z`, SN)
    + R(-w * 0.34, -h * 0.72, w * 0.26, h * 0.32, U('vitre'), `rx="3" ${ct(3)}`) + L(`M${-w * 0.21} ${-h * 0.72}v${h * 0.32}`, INK, 2.5) + (o.porte === false ? '' : R(w * 0.08, -h * 0.58, w * 0.24, h * 0.58, '#5a2f3a', `rx="4" ${ct(3)}`) + C(w * 0.27, -h * 0.28, 3.5, JA));
  /* La cabine du téléphérique : la pince en (0,0), la caisse dessous. */
  const cabine = (charge = '', c = U('cab')) => L('M0 0C18 24 18 48 0 66', INK, 14) + L('M0 0C18 24 18 48 0 66', U('ac'), 8) + C(-10, -4, 8, U('ac'), ct(2.5)) + C(12, -4, 8, U('ac'), ct(2.5)) + lueur(0, 122, 100, 80)
    + F('M-66 78Q-62 62 -40 60Q0 52 40 60Q62 62 66 78Z', SN, ct(3)) + F('M-66 78H66L72 124L62 172Q60 180 48 180H-48Q-60 180 -62 172L-72 124Z', c, ct(3.5)) + R(-56, 88, 112, 50, U('vitre'), `rx="6" ${ct(3)}`) + L('M-18 88v50M20 88v50', INK, 3) + charge;
  /* Un câble tendu, entre deux points, qui peut ployer. */
  const cable = (x1, y1, x2, y2, f = 0) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + f} ${x2} ${y2}`;
  const roue = (r) => C(0, 0, r, INK) + C(0, 0, r * 0.48, '#c3cdf0') + L(`M${-r * 0.45} 0H${r * 0.45}M0 ${-r * 0.45}V${r * 0.45}`, INK, 2);
  /* Ta voiture, roues au sol en (0,0). */
  const voiture = (c = U('cab'), o = {}) => ombre(0, 2, 92) + F(o.autre ? 'M-84-18V-56H-36L-10-92H46V-56H84V-18Z' : 'M-84-18V-50Q-82-58-60-60L-40-90H30L56-60Q82-56 84-46V-18Z', c, ct(3.5)) + R(-32, -82, 28, 24, U('vitre'), `rx="4" ${ct(2.5)}`) + R(4, -82, 28, 24, U('vitre'), `rx="4" ${ct(2.5)}`) + calotte(o.autre ? 52 : 66, -91) + C(76, -38, 7, JA, ct(2)) + G(-48, -16, roue(18)) + G(48, -16, roue(18));
  const bus = (charge = '') => ombre(0, 2, 136) + R(-132, -138, 264, 122, U('bus'), `rx="22" ${ct(3.5)}`) + calotte(248, -138) + many(4, (i) => R(-116 + i * 60, -116, 48, 46, U('vitre'), `rx="6" ${ct(2.5)}`)) + L('M-132-56H132', '#b0521c', 6) + T(-8, -28, 'MCP server', { s: 24, f: INK, w: 900 }) + C(118, -36, 8, '#fff6d0', ct(2)) + G(-82, -16, roue(21)) + G(82, -16, roue(21)) + charge;
  const enveloppe = (s = 1) => K(0, 0, s, R(-40, -26, 80, 52, SN, `rx="5" ${ct(3)}`) + L('M-40-24L0 6L40-24', INK, 2.5) + C(0, 6, 8, '#c8385c', ct(2)));
  const colis = (s = 1) => K(0, 0, s, ombre(0, 2, 44) + R(-38, -56, 76, 56, '#d59a62', `rx="4" ${ct(3)}`) + R(-8, -56, 16, 56, '#f0d09c', ct(1.5)) + R(8, -40, 24, 18, SN, ct(1.5)));
  /* Un terminal, centré. */
  const ecran = (w, h) => R(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, U('ac'), `rx="14" ${ct(3.5)}`) + R(-w / 2, -h / 2, w, h, '#0b1030', 'rx="8"') + C(-w / 2 + 14, -h / 2 + 14, 5, ROU) + C(-w / 2 + 30, -h / 2 + 14, 5, JA) + C(-w / 2 + 46, -h / 2 + 14, 5, VE);
  const mono = (x, y, txt, c, s = 24, max) => T(x, y, txt, { s, f: c, w: 700, max, p: 'font-family="monospace"' });
  const cle = (c = JA) => C(0, 0, 22, 'none', `stroke="${INK}" stroke-width="17"`) + C(0, 0, 22, 'none', `stroke="${c}" stroke-width="11"`) + L('M26 0H92M74 0v20M90 0v15', INK, 17) + L('M26 0H92M74 0v20M90 0v15', c, 11);
  const badge = (txt, c) => L('M-14-66L0-42L14-66', c, 7) + R(-44, -44, 88, 104, SN, `rx="12" ${ct(3.5)}`) + R(-44, -44, 88, 22, c, `rx="10" ${ct(3)}`) + C(0, 6, 17, c, ct(2.5)) + T(0, 48, txt, { s: 19, f: INK, max: 80 });
  const chrono = (id, r = 70) => R(-12, -r - 20, 24, 18, U('ac'), `rx="4" ${ct(3)}`) + C(0, 0, r, U('ac'), ct(4)) + C(0, 0, r - 11, SN, ct(3)) + many(12, (i) => L(`M0 ${-r + 16}v8`, INK, 3, `transform="rotate(${i * 30})"`)) + `<g data-id="${id}a">${L(`M0 8V${-r + 24}`, '#c8385c', 5)}</g>` + C(0, 0, 7, INK);
  const note = (id, r, txt, c = INK) => `<g data-id="${id}">${R(-r * 0.86, r * 0.16, r * 1.72, r * 0.52, '#fff', `rx="8" ${ct(2.5)}`)}${T(0, r * 0.54, txt, { s: r * 0.36, f: c, w: 900, max: r * 1.6 })}</g>`;
  /* Les cinq prises de la page : le mécanisme du moment est allumé. */
  const SIGNE = [L('M-9-9l-10 9 10 9M9-9l10 9-10 9M4-11L-4 11', BL, 3.5), L('M-11 11L2-2', OR, 5) + L('M11-9a9 9 0 1 1-7-5l-1 8 6 3z', OR, 3), L('M-13-8l9 8-9 8M2 9h12', VE, 4), L('M0 0L-12-9M0 0L12-9M0 0V13', ROU, 3) + C(0, 0, 5, ROU) + C(-12, -9, 4, ROU) + C(12, -9, 4, ROU) + C(0, 13, 4, ROU), L('M0-14q2 12 14 14q-12 2-14 14q-2-12-14-14q12-2 14-14z', VI, 3)];
  const COUL = [BL, OR, VE, ROU, VI];
  const prise = (on, s = 1) => { const ordre = [0, 1, 2, 3, 4]; return K(0, 0, s, R(-140, -30, 280, 60, U('ac'), `rx="18" ${ct(3)}`) + ordre.map((m, i) => { const x = -108 + i * 54, a = m === on; return (a ? lueur(x, 0, 42, 42, 'h-b') : '') + R(x - 24, -22, 48, 44, a ? '#3a2a6a' : '#171d44', `rx="10" stroke="${a ? COUL[m] : '#46549a'}" stroke-width="${a ? 4 : 1.5}"`) + `<g${a ? '' : ' opacity=".5"'}>${G(x, 0, SIGNE[m])}</g>`; }).join('')); };
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h, o.v != null ? { v: o.v } : {}) + (nom ? G(0, 4, plaque(nom, 19)) : ''), o.fx || 'rise', { z: o.z });
  /* L'agent d'en face : le même groom, aux couleurs du transporteur. */
  const autre = (h) => `<g style="filter:hue-rotate(190deg)">${perso('robot', h).replace('class="f-qui" data-qui="robot"', '')}</g>`;
  const dit = (txt, cote = 'g', s = 21) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.54 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, SN, `${ct(3)}`) + T(x + l / 2, b - h + s * 1.28, txt, { s, f: INK, w: 750, max: l - 20 }); };
  const montre = (el, v) => { if (el) el.style.opacity = v; };
  const pose = (el, x, y, extra = '') => el?.setAttribute('transform', `translate(${n(x)} ${n(y)})${extra}`);
  const tourne = (el, a) => el?.setAttribute('transform', `rotate(${n(a)})`);
  const SOL = (tel) => (tel ? 590 : 436);

  /* ================= La montagne ================= */
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(9), TW = 960;
    const crete = (base, amp, c, ph, o = 1, neiges = false) => { let d = `M0 ${H}`, caps = ''; const q = 8; for (let i = 0; i <= ((W + TW) / TW) * q + 2; i++) { const x = (i * TW) / q, y = base - amp * (i % 2 ? 1 : 0.25) * (0.7 + 0.3 * Math.sin((i % q) * 2.1 + ph)); d += `L${n(x)} ${n(y)}`; if (neiges && i % 2) caps += F(`M${n(x)} ${n(y)}l30 ${n(amp * 0.24)}-18-5-10 11-12-12-18 8z`, SN, 'opacity=".75"'); } return `<g opacity="${o}">${F(d + `V${H}Z`, c)}${caps}</g>`; };
    const village = (j) => many(9, (i) => G(j * TW + 60 + i * 108 + (i % 3) * 14, sol - 6 - (i % 2) * 14, F('M-14 0V-16L0-28L14-16V0Z', '#1c2250') + F('M-17-14L0-31L17-14L14-12L0-25L-14-12Z', SN, 'opacity=".8"') + R(-4, -14, 8, 8, JA)) + G(j * TW + 112 + i * 108, sol + 2, sapin(0.45 + (i % 3) * 0.14)));
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + many(80, () => C(h() * W, h() * sol * 0.65, 0.7 + h() * 1.5, SN, `opacity="${(0.3 + h() * 0.6).toFixed(2)}"`)) + lueur(W * 0.86, 104, 110, 110, 'h-b') + C(W * 0.86, 104, 27, '#f2f5ff') + C(W * 0.86 - 7, 98, 5, '#ccd6f4') + C(W * 0.86 + 9, 112, 7, '#ccd6f4')
        + `<g data-id="m1">${crete(sol - 30, 230, U('m1'), 0.6, 0.6, true)}</g><g data-id="m2">${crete(sol, 120, U('m2'), 2.4)}</g>`
        + `<g data-id="vil">${village(0) + village(1)}</g>`
        + F(`M-10 ${sol}Q${W * 0.25} ${sol - 16} ${W * 0.5} ${sol}T${W + 10} ${sol - 4}V${H + 10}H-10Z`, U('neige'))
        + many(26, () => EL(h() * W, sol + 14 + h() * (H - sol), 14 + h() * 30, 2.5, '#fff', 'opacity=".5"'))
        + many(tel ? 40 : 60, (i) => { const x = h() * W, y = h() * H, r = 1 + h() * 2.4; return `<circle data-id="f${i}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#fff" opacity=".55" data-y="${n(y)}" data-x="${n(x)}"/>`; }),
      tick(t, $, { k, p }) {
        const av = k ? k - 1 + E.io(p) : 0;
        $('m1').setAttribute('transform', `translate(${n(-((av * 60) % TW))} 0)`); $('m2').setAttribute('transform', `translate(${n(-((av * 130) % TW))} 0)`); $('vil').setAttribute('transform', `translate(${n(-((av * 210) % TW))} 0)`);
        for (let i = 0; i < (tel ? 40 : 60); i++) { const f = $('f' + i); if (!f) continue; f.setAttribute('cy', n((+f.dataset.y + t * (16 + (i % 5) * 6)) % H)); f.setAttribute('cx', n(+f.dataset.x + Math.sin(t * 0.8 + i) * 14)); }
      },
    };
  }

  /* ================= Les scènes ================= */
  const plans = {};

  plans['Neuf secondes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 370 : 268;
    const fleches = [['Ne pas sortir', BL], ['Voiture', OR], ['Bus', ROU], ['À pied', VE], ['Envoyer', VI]].map(([t, c], i) => IN(cx, (tel ? 240 : 150) + i * (tel ? 66 : 54), k.chemin - 0.5 + i * 0.16, F(i % 2 ? 'M-130-22H100L130 0L100 22H-130Z' : 'M130-22H-100L-130 0L-100 22H130Z', U('bois'), `stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + calotte(190, -22) + T(0, 8, t, { s: 23 }), i % 2 ? 'gauche' : 'droite')).join('');
    return {
      html: G(tel ? 90 : 130, sol, chalet(tel ? 140 : 180, tel ? 110 : 130, { porte: false })) + G(tel ? 420 : 880, sol, sapin(1.1))
        + qui(tel ? 100 : 180, sol + 40, tel ? 170 : 206, 0.1, 'client', tel ? 'M. Moreau' : 'Monsieur Moreau', { v: 0, z: k.alors })
        + IN(tel ? 70 : 190, tel ? 250 : 254, k.commande - 0.7, dit(tel ? 'Où en est|ma commande|de fromage ?' : 'Où en est ma commande|de fromage ?', 'g', 23), 'pop', { z: k.albert - 0.2 })
        + qui(tel ? 380 : 780, sol + 40, tel ? 170 : 206, k.sait - 0.6, 'robot', 'L’assistant', { z: k.albert - 0.3 })
        + IN(tel ? 380 : 760, tel ? 380 : 200, k.sait, plaque(tel ? 'Il connaît|la réponse' : 'Il connaît la réponse', 22, { c: VE }), 'pop', { z: k.neuf })
        + IN(cx, cy, k.sait + 0.5, chrono('c', tel ? 88 : 96) + note('v1', tel ? 88 : 96, '8,3 s') + note('v2', tel ? 88 : 96, '8,7 s', '#c8385c'), 'drop', { z: k.alors - 0.2 })
        + IN(cx, tel ? 130 : 100, k.neuf, plaque('Presque 9 secondes', 32, { c: ROU }), 'stamp', { z: k.albert - 0.2 })
        + qui(tel ? 390 : 790, sol + 40, tel ? 170 : 220, k.albert - 0.3, 'albert', 'Albert', { z: k.alors - 0.2 })
        + IN(tel ? 240 : 720, tel ? 170 : 172, k.albert, dit(tel ? 'On passe|tout en MCP !' : 'On passe tout en MCP !', tel ? 'g' : 'd', 24), 'pop', { z: k.semaine - 0.2 })
        + IN(tel ? 130 : 280, tel ? 250 : 180, k.standard, plaque(tel ? '« C’est le|standard »' : '« C’est le standard »', 22, { c: OR }), 'pop', { z: k.alors - 0.2 })
        + IN(cx, tel ? 130 : 100, k.semaine, plaque('Une semaine de travail', 30), 'drop', { z: k.bouge - 0.2 })
        + IN(cx, tel ? 130 : 100, k.bouge, plaque(tel ? 'L’attente ne bouge|presque pas' : 'L’attente ne bouge presque pas', 30, { c: ROU }), 'stamp', { z: k.alors - 0.2 })
        + IN(cx, tel ? 130 : 86, k.alors, plaque('Quel chemin choisir ?', 34, { c: JA, e: 4 }), 'pop') + fleches
        + qui(tel ? 240 : 180, H - 10, tel ? 130 : 190, k.alors + 0.3, 'robot', ''),
      tick(t, $) {
        const a = lerp(0, 249, cl((t - k.sait - 0.6) / Math.max(1, k.neuf - k.sait))) + 12 * pr(t, k.bouge, 0.6, E.back);
        tourne($('ca'), a); montre($('v1'), t >= k.neuf && t < k.bouge ? 1 : 0); montre($('v2'), t >= k.bouge ? 1 : 0);
      },
    };
  };

  plans['Ne pas sortir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, ty = tel ? 540 : 420;
    const salon = R(tel ? 12 : 130, tel ? 180 : 140, tel ? 456 : 700, ty - (tel ? 180 : 140) + 20, U('mur'), `rx="16" ${ct(4)}`) + many(7, (i) => L(`M${tel ? 16 : 134} ${(tel ? 220 : 172) + i * 46}H${tel ? 464 : 826}`, '#2a1830', 2.5, 'opacity=".55"'))
      + G(tel ? 386 : 730, tel ? 280 : 232, R(-52, -56, 104, 112, U('ciel'), `rx="8" ${ct(6)}`) + F('M-52 30L-18-12L8 20L26 2L52 34V56H-52Z', SN) + L('M0-56V56M-52 0H52', '#a8705a', 6) + C(24, -30, 10, SN))
      + lueur(cx, ty - 130, 220, 170) + L(`M${cx} ${tel ? 180 : 140}v44`, INK, 5) + F(`M${cx - 40} ${(tel ? 180 : 140) + 70}q6-28 40-28t40 28z`, U('cab'), ct(3));
    const table = R(-170, -12, 340, 24, U('bois'), `rx="8" ${ct(3.5)}`) + L('M-140 12V78M140 12V78', INK, 20) + L('M-140 12V78M140 12V78', '#8a5a4a', 13);
    const pain = lueur(0, -34, 100, 60) + F('M-70 0Q-82-54-30-62Q0-74 30-62Q82-54 70 0Z', '#e8a050', ct(3.5)) + L('M-36-52l18 22M-2-58l18 22M32-52l16 20', '#a8601c', 6);
    const billet = (a, b, c) => R(-72, -46, 144, 82, SN, `rx="8" stroke="${c}" stroke-width="4"`) + T(0, -14, a, { s: 19, f: '#5a4a80' }) + T(0, 20, b, { s: 22, f: INK, w: 900, max: 136 });
    return {
      html: salon + G(cx, ty, table)
        + IN(cx, tel ? 124 : 96, k.pain, plaque('Tu as besoin de pain', 31), 'pop', { z: k.sortir - 0.2 })
        + `<g data-fx="fade" data-a="${k.facons}" data-z="${k.sortir - 0.2}">${[1, 2, 3, 4, 5].map((q, i) => IN((tel ? 70 : 280) + i * (tel ? 85 : 100), tel ? 330 : 260, k.facons + i * 0.18, C(0, 0, 32, '#171d44', `stroke="${COUL[i]}" stroke-width="4"`) + G(0, 0, SIGNE[i]), 'pop')).join('')}</g>`
        + IN(cx, tel ? 124 : 96, k.sortir, plaque('1. Ne pas sortir', 34, { c: BL, e: 5 }), 'stamp', { z: k.chaque - 0.2 })
        + IN(cx, ty - 14, k.table - 0.4, pain, 'drop', { z: k.nom - 0.3 })
        + IN(cx, tel ? 320 : 250, k.table, plaque(tel ? 'Le pain est|déjà sur la table' : 'Le pain est déjà sur la table', 24), 'pop', { z: k.nom - 0.3 })
        + `<g data-fx="fade" data-a="${k.nom - 0.3}">`
        + `<g data-id="b1">${IN(0, 0, k.nom, billet('Client', 'son nom', BL), 'pop')}</g><g data-id="b2">${IN(0, 0, k.ecran, billet('Écran', 'sa commande', OR), 'pop')}</g>`
        + IN(tel ? 100 : 230, ty + (tel ? 58 : 6), k.code - 0.2, plaque('Ton code', 24, { c: OR }), 'gauche')
        + IN(tel ? 240 : 480, ty - (tel ? 56 : 54), k.message - 0.3, enveloppe(1.7), 'rise') + IN(tel ? 240 : 480, ty + (tel ? 58 : 6), k.message, plaque('Le message', 21), 'pop')
        + qui(tel ? 398 : 720, ty + 44, tel ? 150 : 188, k.avant - 0.3, 'robot', 'Claude') + DRAW(tel ? `M296 ${ty - 60}h40l-14-12m14 12l-14 12` : `M566 ${ty - 56}H650l-18-14m18 14l-18 14`, JA, 7, k.avant, 0.6) + '</g>'
        + [['outil', 'Pas d’outil'], ['attente', 'Pas d’attente'], ['oublie', 'Rien à oublier']].map(([a, txt], i) => IN(tel ? 240 : 250 + i * 230, tel ? 636 + (i === 2 ? 46 : 0) - (i === 1 ? 0 : 0) : 500, k[a], G(0, 0, plaque(txt, 22, { c: VE })) , 'stamp', { z: k.chaque - 0.2 })).join('').replace(/translate\(240 636\)/, 'translate(125 646)').replace(/translate\(240 636\)/, 'translate(355 646)').replace('translate(240 682)', 'translate(240 696)')
        + IN(cx, tel ? 124 : 96, k.chaque, plaque(tel ? 'Utile à chaque fois ?' : 'L’information sert à chaque fois ?', 30), 'pop', { z: k.meilleur - 0.2 })
        + IN(cx, tel ? 124 : 96, k.meilleur, plaque(tel ? 'C’est toujours|le meilleur chemin' : 'C’est toujours le meilleur chemin', 30, { c: VE, e: 5 }), 'stamp')
        + IN(cx, tel ? 654 : 502, k.chaque + 0.3, prise(0, tel ? 1.1 : 1), 'rise'),
      tick(t, $) {
        const p = pr(t, k.code, 1.4, E.io), m = pr(t, k.message, 0.9, E.in);
        const d = tel ? [[100, 320], [250, 320]] : [[260, 280], [420, 280]], fin = tel ? [240, ty - 60] : [480, ty - 60];
        [1, 2].forEach((i) => { const g = $('b' + i); if (!g) return; const [x, y] = d[i - 1]; pose(g, lerp(x, fin[0], m), lerp(y + Math.sin(t * 2 + i) * 4 * (1 - p), fin[1], m), ` scale(${(1 - 0.7 * m).toFixed(3)})`); montre(g, 1 - cl((m - 0.7) / 0.3)); });
      },
    };
  };

  /* La base des commandes : un entrepôt sous la neige. */
  const depot = (titre, l = 150) => lueur(0, -50, 110, 80) + R(-l / 2, -96, l, 96, U('mur'), ct(3.5)) + F(`M${-l / 2 - 10}-94Q0-150 ${l / 2 + 10}-94Z`, U('ac'), ct(3)) + calotte(l - 30, -120) + R(-30, -54, 60, 54, U('vitre'), `rx="4" ${ct(3)}`) + L('M-30-36H30M-30-18H30', INK, 3) + (titre ? G(0, 30, plaque(titre, 20)) : '');

  plans['Ta voiture'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ry = tel ? 520 : 408, xa = tel ? 86 : 150, xb = tel ? 394 : 810, x0 = tel ? 150 : 300, x1 = tel ? 330 : 660;
    const route = R(-10, ry - 8, W + 20, 34, '#3a4270', ct(3)) + L(`M0 ${ry + 9}H${W}`, SN, 4, 'stroke-dasharray="22 18" opacity=".7"');
    const tete = R(-11, -9, 22, 20, '#fff3dc', `rx="7" ${ct(2)}`) + R(-7, -4, 14, 9, '#1b1140', 'rx="3"') + L('M-4 1q2-3 4 0M1 1q2-3 4 0', '#4be3df', 1.6) + F('M-9-9q0-8 9-8t9 8z', '#e2364f', ct(2));
    const volant = C(0, 0, 44, 'none', `stroke="${INK}" stroke-width="17"`) + C(0, 0, 44, 'none', 'stroke="#c8385c" stroke-width="10"') + L('M-44 0H44M0 0V44', INK, 9) + C(0, 0, 12, JA, ct(3));
    return {
      html: route + G(xa, ry - 10, chalet(tel ? 110 : 140, tel ? 90 : 100)) + G(xa, ry + (tel ? 66 : 62), plaque('Ton application', tel ? 19 : 21)) + G(xb, ry - 10, depot('', tel ? 120 : 150)) + G(xb, ry + (tel ? 66 : 62), plaque('La commande', tel ? 19 : 21))
        + `<g data-id="auto">${voiture()}<g data-fx="fade" data-a="${k.demande - 0.2}">${G(-18, -68, tete)}</g><g data-id="sac" opacity="0">${G(30, -94, colis(0.55))}</g></g>`
        + IN(W / 2, tel ? 124 : 96, k.voiture, plaque('2. Prendre ta voiture', 32, { c: OR, e: 5 }), 'stamp', { z: k.natif - 0.1 })
        + IN(W / 2, tel ? 120 : 106, k.natif, terme('Outil natif', 'une application, ton code', tel ? 360 : 400), 'stamp', { z: k.volant - 0.2 })
        + IN(W / 2, tel ? 226 : 210, k.ecris, plaque(tel ? 'Écrit dans ton appli,|pour ton appli' : 'Écrit dans ton application, pour elle', 23), 'pop', { z: k.demande - 0.2 })
        + IN(tel ? 160 : 340, tel ? 260 : 226, k.demande, dit(tel ? 'La commande,|s’il te plaît' : 'La commande, s’il te plaît', 'g', 22), 'pop', { z: k.chercher })
        + IN(tel ? 330 : 640, tel ? 260 : 222, k.chercher - 0.4, plaque(tel ? 'Ton code|va la chercher' : 'Ton code va la chercher', 22, { c: OR }), 'pop', { z: k.volant - 0.2 })
        + IN(W / 2, tel ? 124 : 96, k.volant, plaque('Tu tiens le volant', 32), 'pop', { z: k.une - 0.2 })
        + IN(tel ? 90 : 220, tel ? 276 : 226, k.volant, `<g data-id="volant">${volant}</g>`, 'pop', { z: k.une - 0.2 })
        + [['droits', 'Tu vérifies les droits'], ['choisis', 'Tu choisis ce qui revient'], ['notes', 'Tu notes tout']].map(([a, txt], i) => IN(tel ? 306 : 560, (tel ? 214 : 176) + i * (tel ? 66 : 58), k[a], plaque(txt, tel ? 19 : 23, { l: tel ? 274 : 330, c: VE }) + G(tel ? -138 : -174, 0, ok(18)), 'droite', { z: k.une - 0.2 })).join('')
        + IN(W / 2, tel ? 124 : 100, k.une, plaque(tel ? 'Le choix normal pour|une seule application' : 'Le choix normal pour une seule application', 27, { c: OR }), 'pop', { z: k.deuxieme - 0.2 })
        + IN(W / 2, tel ? 124 : 100, k.deuxieme, plaque(tel ? 'Quelqu’un copie|ta voiture…' : 'Quelqu’un copie ta voiture…', 30), 'pop', { z: k.ressembler - 0.5 })
        + IN(W / 2, tel ? 124 : 100, k.ressembler - 0.4, plaque(tel ? '…et les deux ne se|ressemblent plus' : '… et les deux ne se ressemblent plus', 29, { c: ROU, e: 5 }), 'stamp')
        + IN(tel ? 340 : 590, ry, k.deuxieme, `<g data-id="copie">${voiture()}</g><g data-id="copie2" opacity="0">${voiture(U('bus'), { autre: true })}</g>`, 'drop')
        + IN(W / 2, tel ? 660 : 506, k.natif + 0.2, prise(1, tel ? 1.1 : 1), 'rise'),
      tick(t, $) {
        const va = pr(t, k.demande + 0.3, Math.max(0.8, k.chercher - k.demande), E.io), ret = pr(t, k.chercher + 1, 1.8, E.io), deux = pr(t, k.une, 1, E.io);
        const x = lerp(x0, x1, va - ret) - (tel ? 40 * deux : 0);
        pose($('auto'), x - (tel ? 0 : 0), ry + Math.sin(t * 9) * (va > 0 && ret < 1 ? 1.5 : 0.4), tel ? ' scale(.95)' : ' scale(1.2)'); montre($('sac'), va >= 1 ? 1 : 0); tourne($('volant'), Math.sin(t * 1.8) * 22);
        const q = pr(t, k.ressembler - 0.2, 0.5); montre($('copie'), 1 - q); montre($('copie2'), q);
      },
    };
  };

  plans['Le bus'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), ry = tel ? 520 : 420;
    const arrets = [['site', 'Le site', tel ? 82 : 150, ROU], ['cuisine', 'La cuisine', tel ? 240 : 360, VI], ['reception', 'La réception', tel ? 398 : 570, BL]];
    const route = R(-10, ry - 8, W + 20, 34, '#3a4270', ct(3)) + L(`M0 ${ry + 9}H${W}`, SN, 4, 'stroke-dasharray="22 18" opacity=".7"');
    const carteFromages = R(-70, -92, 140, 92, SN, `rx="10" ${ct(3.5)}`) + calotte(130, -92) + F('M-34-30L34-54V-20H-34Z', JA, ct(2.5)) + C(-12, -30, 5, '#e9a92e') + C(16, -34, 7, '#e9a92e') + T(0, -64, 'La carte', { s: 22, f: INK, w: 900 }) + L('M-42 0V16M42 0V16', INK, 8);
    const poteau = (txt, c) => L('M0 0V-66', INK, 10) + L('M0 0V-66', '#c3cdf0', 5) + G(0, -86, plaque(txt, tel ? 19 : 21, { c, e: 4, l: tel ? 144 : 160 }));
    return {
      html: route + arrets.map(([a, txt, x, c]) => IN(x, ry + (tel ? 150 : 106), k[a], poteau(txt, c), 'rise', { z: k.entretenir - 0.3 }) + IN(x + (tel ? 0 : 0), ry + (tel ? 178 : 110), k[a], '', 'pop')).join('')
        + IN(tel ? 390 : 850, tel ? 290 : ry - 30, k.carte - 0.2, carteFromages, 'drop', { z: k.entretenir - 0.3 })
        + `<g data-id="bus">${bus(`<g data-id="seul" opacity="0">${G(38, -74, perso('employe', 52))}</g><g data-id="tous" opacity="0">${[-92, -32, 28, 88].map((x, i) => G(x, -70, perso(['employe', 'chef', 'client', 'employe'][i], 54, { v: i }))).join('')}</g>`)}</g>`
        + IN(W / 2, tel ? 124 : 96, k.bus, plaque('3. Le bus', 34, { c: ROU, e: 5 }), 'stamp', { z: k.mcp - 0.2 })
        + IN(W / 2, tel ? 200 : 184, k.ligne, plaque(tel ? 'Une ligne,|plusieurs quartiers' : 'Une ligne, plusieurs quartiers', 25), 'pop', { z: k.mcp - 0.1 })
        + IN(W / 2, tel ? 120 : 106, k.mcp, terme('MCP server', 'une capacité partagée', tel ? 360 : 400), 'stamp', { z: k.equipe - 0.2 })
        + IN(tel ? 170 : W / 2, tel ? 230 : 196, k.carte, plaque(tel ? 'Tous consultent|la carte des fromages' : 'Tous consultent la carte des fromages', 22, { c: JA }), 'pop', { z: k.entretenir - 0.3 })
        + IN(W / 2, tel ? 120 : 100, k.equipe, plaque('Une seule équipe', 30), 'pop', { z: k.entretenir - 0.3 })
        + IN(W / 2, tel ? 178 : 148, k.regles, plaque('Les mêmes règles pour tous', 25, { c: VE }), 'pop', { z: k.entretenir - 0.3 })
        + IN(W / 2, tel ? 124 : 100, k.entretenir - 0.1, plaque(tel ? 'Une ligne,|ça s’entretient' : 'Une ligne de bus, ça s’entretient', 30, { c: OR }), 'pop', { z: k.passager - 0.2 })
        + IN(tel ? 380 : 730, tel ? 300 : 250, k.entretenir, AMB('sway', 22, 1.6, L('M0 40V-16', INK, 22) + L('M0 40V-16', '#c3cdf0', 13) + C(0, -34, 24, 'none', `stroke="${INK}" stroke-width="18" stroke-dasharray="112 38"`) + C(0, -34, 24, 'none', 'stroke="#c3cdf0" stroke-width="10" stroke-dasharray="112 38"')), 'pop', { z: k.rapide - 0.3 })
        + IN(W / 2, tel ? 124 : 100, k.passager, plaque(tel ? 'Un seul passager ?|Aucun sens' : 'Pour un seul passager : aucun sens', 30, { c: ROU }), 'stamp', { z: k.rapide - 0.3 })
        + IN(tel ? 240 : 250, tel ? 320 : 280, k.rapide - 0.3, `<g transform="scale(${tel ? 1.2 : 1.3})">${voiture()}</g>` + G(0, 38, plaque('Ta voiture', 21)), 'gauche', { z: k.partage - 0.3 })
        + IN(W / 2, tel ? 124 : 100, k.rapide, plaque('Pas plus rapide', 31), 'pop', { z: k.sur - 0.1 })
        + IN(W / 2, tel ? 124 : 100, k.sur, plaque('Pas plus sûr', 31), 'pop', { z: k.partage - 0.2 })
        + IN(tel ? 240 : 590, tel ? 398 : 270, k.rapide + 0.3, C(0, 0, 36, U('plaque'), `stroke="${JA}" stroke-width="5"`) + T(0, 18, '=', { s: 54, f: JA, w: 900 }), 'stamp', { z: k.partage - 0.3 })
        + IN(W / 2, tel ? 130 : 106, k.partage - 0.1, plaque(tel ? 'Son intérêt :|on le partage' : 'Son intérêt, c’est qu’on le partage', 32, { c: VE, e: 5 }), 'stamp')
        + IN(W / 2, tel ? 690 : 516, k.mcp + 0.3, prise(3, tel ? 1.1 : 0.9), 'rise', { z: k.site - 0.3 }),
      tick(t, $) {
        const arrive = pr(t, k.bus - 0.4, 1.4, E.out), a = pr(t, k.site, 0.8, E.io), b = pr(t, k.cuisine, 0.8, E.io), c = pr(t, k.reception, 0.8, E.io), seul = pr(t, k.passager - 0.2, 0.4), tous = pr(t, k.partage - 0.3, 0.5), vs = pr(t, k.rapide - 0.4, 0.8, E.io) - pr(t, k.partage - 0.4, 0.8, E.io);
        let x = lerp(-200, W / 2, arrive); x = lerp(x, arrets[0][2], a); x = lerp(x, arrets[1][2], b); x = lerp(x, arrets[2][2], c); x = lerp(x, W / 2, pr(t, k.equipe, 0.8, E.io));
        x = lerp(x, tel ? 240 : 720, vs); if (tel) x = t < k.bus + 1.2 ? x : Math.max(150, Math.min(330, x));
        pose($('bus'), x, ry + (tel ? 10 * 0 : 0) + Math.sin(t * 8) * 0.8 + (tel ? vs * 0 : 0), ` scale(${tel ? 1.05 : 1.15})`);
        montre($('seul'), seul * (1 - tous)); montre($('tous'), tous);
      },
    };
  };

  plans['À pied, à travers champs'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), by = tel ? 600 : 452;
    const pas = many(16, (i) => { const x = (tel ? 30 : 60) + i * (tel ? 27 : 42), y = by + 22 + (i % 2) * 14 - Math.sin(i / 3) * 10; return IN(x, y, k.champs - 0.8 + i * 0.2, EL(0, 0, 10, 5, '#5a69a0') + EL(12, 0, 4, 3.5, '#5a69a0'), 'pop'); });
    const crevasse = F('M-46 0L-24 14L-8 52L6 20L26 40L34 8L52 0Z', '#141a48', ct(3)) + L('M-46 0L52 0', SN, 5);
    const term = (a, z, lignes) => IN(tel ? 240 : 480, tel ? 290 : 250, a, ecran(tel ? 420 : 520, 150) + lignes, 'pop', { z });
    const igloo = F('M-120 0A120 112 0 0 1 120 0Z', SN, ct(4)) + L('M-116-34H116M-98-68H98M-62-98H62M-60 0V-34M30 0V-34M-20-34V-68M60-34V-68M-40-68V-98M26-68V-98', '#8a9acc', 3) + F('M-38 0V-36A38 38 0 0 1 38-36V0Z', '#1c2250', ct(3.5));
    return {
      html: pas
        + IN(W / 2, tel ? 124 : 96, k.pied, plaque(tel ? '4. À pied,|à travers champs' : '4. À pied, à travers champs', 32, { c: VE, e: 5 }), 'stamp', { z: k.cli - 0.2 })
        + IN(W / 2, tel ? 120 : 106, k.cli, terme('CLI', 'des commandes dans un terminal', tel ? 380 : 420), 'stamp', { z: k.barriere - 0.3 })
        + term(k.tape - 0.3, k.souple - 0.2, mono(0, 12, '> commandes show 8841', VE, 25, tel ? 390 : 480))
        + term(k.souple, k.barriere - 0.3, `<g data-fx="fade" data-a="${k.connait}">${mono(0, -12, 'ls · grep · git · cat', BL, 27, tel ? 390 : 480)}</g><g data-fx="fade" data-a="${k.combine}">${mono(0, 26, 'cat journal | grep 8841', VE, 25, tel ? 390 : 480)}</g>`)
        + IN(W / 2, tel ? 420 : 380, k.souple, plaque('Souple', 26, { c: VE }), 'pop', { z: k.connait - 0.1 }) + IN(W / 2, tel ? 420 : 380, k.connait, plaque('Il en connaît déjà beaucoup', 22), 'pop', { z: k.combine - 0.1 }) + IN(W / 2, tel ? 420 : 380, k.combine, plaque('Il les combine', 24), 'pop', { z: k.filtre - 0.1 }) + IN(W / 2, tel ? 420 : 380, k.filtre, plaque('Il filtre ce qu’il lit', 24, { c: VE }), 'pop', { z: k.barriere - 0.3 })
        + IN(tel ? 340 : 690, by + (tel ? 22 : 20), k.barriere - 0.2, crevasse, 'leve', { z: k.isole - 0.3 })
        + IN(W / 2, tel ? 124 : 100, k.barriere, plaque(tel ? 'Aucune barrière' : 'À travers champs, pas de barrière', 31, { c: ROU }), 'stamp', { z: k.isole - 0.2 })
        + `<g data-fx="fade" data-a="${k.programme - 0.2}" data-z="${k.isole - 0.3}">${IN(W / 2, tel ? 206 : 166, k.programme, plaque('Pour ton programme :', 23), 'pop')}`
        + IN(W / 2, tel ? 300 : 244, k.lire, ecran(tel ? 420 : 520, 78) + mono(0, 22, '> commandes show 8841', BL, 24, tel ? 390 : 480), 'gauche') + IN(W / 2, tel ? 408 : 346, k.effacer - 0.2, ecran(tel ? 420 : 520, 78) + mono(0, 22, '> commandes delete 8841', ROU, 24, tel ? 390 : 480), 'droite')
        + IN(W / 2, tel ? 500 : 420, k.ligne - 0.2, plaque(tel ? 'Deux lignes de texte,|rien de plus' : 'Dans les deux cas : une ligne de texte', 24, { c: ROU }), 'stamp') + '</g>'
        + IN(tel ? 130 : 270, by + 14, k.isole - 0.3, igloo, 'leve')
        + IN(W / 2, tel ? 124 : 100, k.isole, plaque(tel ? 'Pour un agent au|terminal déjà isolé' : 'Pour un agent au terminal déjà isolé', 28, { c: VE }), 'pop', { z: k.gestes - 0.2 })
        + IN(W / 2, tel ? 124 : 100, k.gestes, plaque(tel ? 'Les gestes dangereux,|on les sort de là' : 'Les gestes dangereux, on les sort de là', 28, { c: ROU }), 'pop')
        + IN(tel ? 330 : 690, tel ? 340 : 290, k.dedie - 0.2, R(-110, -74, 220, 148, U('plaque'), `rx="18" stroke="${ROU}" stroke-width="5"`) + calotte(210, -74) + T(0, -40, 'Outil dédié', { s: 26 }) + C(0, 18, 34, '#701030', ct(3)) + C(0, 12, 30, U('cab'), ct(3)), 'drop')
        + IN(tel ? 330 : 690, tel ? 456 : 398, k.controle - 0.1, plaque('avec un contrôle', 23, { c: VE, l: 280 }) + G(-128, -4, ok(19)), 'stamp')
        + IN(W / 2, tel ? 690 : 516, k.cli + 0.2, prise(2, tel ? 1.1 : 0.9), 'rise', { z: k.isole - 0.4 })
        + `<g data-id="claude">${perso('robot', tel ? 136 : 160)}</g>`,
      tick(t, $) {
        const p = pr(t, k.pied - 0.2, 5, E.out), au = pr(t, k.isole, 1.2, E.io);
        const cote = tel ? 0 : pr(t, k.programme - 0.9, 0.9, E.io) * 340, x = lerp(lerp(-60, tel ? 110 : 170, p) + pr(t, k.barriere - 1, 2, E.io) * (tel ? 130 : 330) + cote, tel ? 130 : 270, au), marche = (p < 1 || (au > 0 && au < 1)) ? 1 : 0;
        pose($('claude'), x, by + 20 - Math.abs(Math.sin(t * 6)) * 8 * marche, ` scale(${(1 - 0.38 * au).toFixed(3)})`);
      },
    };
  };

  plans['Envoyer quelqu’un'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), xa = tel ? 84 : 150, xb = tel ? 396 : 810, yc = tel ? 250 : 190, yf = tel ? 540 : 440;
    const station = R(-66, -12, 132, 24, U('bois'), ct(3)) + calotte(126, -12) + L('M-48 12V64M48 12V64', INK, 14) + L('M-48 12V64M48 12V64', '#5a69a0', 8);
    const pylone = (x) => L(`M${x - 18} ${yf}L${x} ${yc - 10}L${x + 18} ${yf}`, INK, 12) + L(`M${x - 18} ${yf}L${x} ${yc - 10}L${x + 18} ${yf}`, '#8b9bd0', 7) + C(x, yc - 8, 14, U('ac'), ct(3));
    const pa = (d) => `<g data-fx="fade" data-a="${d}">`;
    const feuilles = many(8, (i) => R(-40 + (i % 2) * 6, -i * 9 - 10, 80, 14, SN, `rx="2" ${ct(2)}`));
    return {
      html: pylone(xa - (tel ? 56 : 100)) + pylone(xb + (tel ? 56 : 100)) + L(cable(-10, yc - 14, W + 10, yc - 14, 26), '#c3cdf0', 4)
        + G(xa, yf - 60, station) + G(xb, yf - 60, station) + IN(xa, yf - 72, 0.2, perso('robot', tel ? 130 : 150), 'rise') + IN(xb, yf - 72, k.transporteur - 0.3, autre(tel ? 130 : 150), 'rise')
        + IN(xa, yf + (tel ? 34 : 30), k.main - 0.3, plaque('Ton agent', 22, { c: ROU }), 'pop') + IN(xb, yf + (tel ? 34 : 30), k.transporteur, plaque(tel ? 'Le|transporteur' : 'Le transporteur', 22, { c: BL }), 'pop')
        + IN(W / 2, tel ? 120 : 96, k.envoyer, plaque(tel ? '5. Envoyer|quelqu’un' : '5. Envoyer quelqu’un', 33, { c: VI, e: 5 }), 'stamp', { z: k.colis - 0.2 })
        + IN(W / 2, tel ? 400 : 270, k.reflechit - 0.2, dit(tel ? 'Quelqu’un qui|réfléchit' : 'Pas un outil : quelqu’un qui réfléchit', 'g', 23), 'pop', { z: k.colis - 0.2 })
        + IN(W / 2, tel ? 420 : 350, k.colis, colis(tel ? 1.1 : 1.3) + G(0, 34, plaque('Colis perdu', 24, { c: ROU })), 'drop', { z: k.main - 0.2 })
        + IN(W / 2, tel ? 124 : 96, k.transporteur, plaque(tel ? 'Seul le transporteur|peut enquêter' : 'Seul le transporteur peut enquêter', 27), 'pop', { z: k.a2a - 0.4 })
        + IN(tel ? 350 : 700, tel ? 190 : 150, k.regles, plaque('ses règles, ses équipes', 19, { c: BL }), 'pop', { z: k.main - 0.1 })
        + IN(W / 2, tel ? 120 : 106, k.a2a - 0.3, terme('Agent-to-agent', 'deux agents, deux responsables', tel ? 390 : 430), 'stamp', { z: k.carte - 0.4 })
        + `<g data-id="cab">${cabine(`<g data-id="charge" opacity="0">${G(0, 162, enveloppe(0.5))}</g>`)}</g>`
        + [['numero', 'le numéro du colis'], ['date', 'la date limite'], ['attend', 'le résultat attendu']].map(([a, txt], i) => IN(W / 2, (tel ? 200 : 178) + i * (tel ? 54 : 50), k[a], plaque(`${i + 1}. ${txt}`, 22, { l: tel ? 280 : 310, c: JA }), 'droite', { z: k.carte - 0.4 })).join('')
        + IN(tel ? 150 : 310, tel ? 680 : 510, k.pas, feuilles + G(0, -104, ko(20)), 'rise', { z: k.carte - 0.3 }) + IN(tel ? 330 : 500, tel ? 650 : 484, k.pas + 0.2, plaque(tel ? 'Pas toute la|conversation' : 'Pas toute la conversation', 22, { c: ROU }), 'stamp', { z: k.carte - 0.3 })
        + IN(W / 2, tel ? 120 : 100, k.card - 0.3, terme('Agent Card', 'sa carte de visite', tel ? 340 : 380, BL), 'stamp', { z: k.task - 0.4 })
        + IN(W / 2, tel ? 292 : 270, k.carte - 0.1, R(-(tel ? 150 : 170), -86, tel ? 300 : 340, 172, SN, `rx="16" ${ct(4)}`) + R(-(tel ? 150 : 170), -86, tel ? 300 : 340, 36, U('cab'), `rx="14" ${ct(3)}`) + T(0, -60, 'Agent du transporteur', { s: 20 })
          + `<g data-fx="fade" data-a="${k.faire}">${T(0, -14, 'Ce qu’il sait faire', { s: 23, f: INK })}${L('M-100 2H100', '#b9c6ea', 5)}</g><g data-fx="fade" data-a="${k.identifier}">${T(0, 42, 'Comment s’identifier', { s: 23, f: INK })}${L('M-100 60H100', '#b9c6ea', 5)}</g>`, 'pop', { z: k.task - 0.3 })
        + IN(W / 2, tel ? 120 : 100, k.task - 0.2, terme('Task', 'un travail confié, qui peut durer', tel ? 380 : 420, VI), 'stamp')
        + [0, 1, 2].map((i) => IN((tel ? 160 : 400) + i * 80, tel ? 244 : 214, k.jours - 0.3 + i * 0.3, R(-32, -34, 64, 68, SN, `rx="8" ${ct(3)}`) + R(-32, -34, 64, 20, U('cab'), `rx="6" ${ct(2.5)}`) + T(0, 22, `J${i + 1}`, { s: 26, f: INK, w: 900 }), 'drop')).join('')
        + IN(W / 2, tel ? 318 : 292, k.piece, plaque('Même en attente d’une pièce', 21), 'pop')
        + IN(W / 2, tel ? 424 : 390, k.base - 0.4, R(-84, -40, 168, 80, U('bois'), `rx="10" ${ct(3.5)}`) + R(-66, -26, 132, 30, SN, `rx="5" ${ct(2.5)}`) + T(0, -4, 'task', { s: 21, f: INK, w: 900 }) + R(-20, 16, 40, 10, JA, `rx="5" ${ct(2)}`), 'drop')
        + IN(W / 2, tel ? 660 : 510, k.base, plaque(tel ? 'Son numéro : dans|ta base' : 'Son numéro : dans ta base', 24, { c: VE }), 'stamp')
        + IN(tel ? 150 : 210, tel ? 360 : 240, k.tete, plaque(tel ? 'pas dans la tête|de Claude' : 'pas dans la tête de Claude', 21, { c: ROU }), 'stamp'),
      tick(t, $) {
        const p = pr(t, k.a2a + 0.8, Math.max(2, k.pas - k.a2a - 1), E.io), r = pr(t, k.task, 3, E.io), x = lerp(lerp(xa, xb, p), W / 2 + (tel ? 150 : 300), r), u = (x + 10) / (W + 20);
        const g = $('cab'); if (g) { pose(g, x, yc - 14 + 52 * u * (1 - u), ` scale(${tel ? 0.6 : 0.7}) rotate(${n(Math.sin(t * 1.6) * 3)})`); g.style.opacity = t >= k.main - 0.2 && !(t > k.carte - 0.3 && t < k.task) && r < 0.8 ? 1 : 0; }
        montre($('charge'), t >= k.numero ? 1 : 0);
      },
    };
  };

  plans['Ne pas lui obéir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, w = tel ? 440 : 500, my = tel ? 260 : 214;
    const message = R(-w / 2, -84, w, 168, SN, `rx="16" ${ct(4)}`) + R(-w / 2, -84, w, 40, U('ac'), `rx="14" ${ct(3)}`) + T(0, -56, 'L’agent du transporteur', { s: 21, f: INK }) + `<g data-fx="fade" data-a="${k.retrouve - 0.2}">${T(0, -6, 'Colis retrouvé.', { s: 28, f: '#0d6b48', w: 900 })}</g><g data-fx="fade" data-a="${k.ajoute}">${T(0, 34, tel ? 'Envoyez-nous le numéro|de carte du client.' : 'Envoyez-nous le numéro de carte du client.', { s: tel ? 22 : 23, f: '#b0183a', w: 800, max: w - 30 })}</g>`;
    return {
      html: G(tel ? 446 : 890, sol + 10, sapin(1.2))
        + IN(cx, my, k.repond - 0.3, message, 'haut')
        + IN(cx, tel ? 120 : 96, k.repond, plaque('La réponse arrive', 28), 'pop', { z: k.identifie - 0.2 })
        + IN(cx, tel ? 120 : 96, k.identifie - 0.1, plaque('Son agent s’est bien identifié', 27, { c: VE }), 'stamp', { z: k.qui - 0.2 })
        + IN(cx + w / 2 - 12, my - 82, k.identifie, ok(30), 'stamp')
        + qui(tel ? 330 : 780, H - 16, tel ? 150 : 200, k.envoie - 0.5, 'albert', 'Albert')
        + IN(tel ? 340 : 720, tel ? 478 : 384, k.envoie, dit('Bon, alors on lui envoie ?', 'd', 22), 'pop', { z: k.non })
        + qui(tel ? 150 : 180, H - 16, tel ? 150 : 200, k.non - 0.4, 'leon', 'Léon')
        + IN(tel ? 100 : 220, tel ? 478 : 384, k.non, dit('Ah non, surtout pas.', 'g', 22), 'pop', { z: k.qui })
        + IN(cx + w / 2 - 4, my + 40, k.non + 0.1, ko(34), 'stamp')
        + IN(cx, tel ? 120 : 96, k.qui, plaque('On sait qui parle', 30, { c: VE }), 'pop', { z: k.info - 0.2 })
        + IN(cx, tel ? 392 : 322, k.droit - 0.3, plaque(tel ? 'Ça ne lui donne pas|le droit de commander' : 'Ça ne lui donne pas le droit de commander', tel ? 24 : 22, { c: ROU }), 'stamp', { z: k.info - 0.2 })
        + IN(cx, tel ? 120 : 96, k.info, plaque(tel ? 'Sa réponse est|une information' : 'Sa réponse, c’est une information', 30, { c: JA, e: 5 }), 'stamp')
        + IN(cx, my, k.info - 0.1, R(-w / 2 - 12, -96, w + 24, 192, 'none', `rx="22" stroke="${JA}" stroke-width="6" stroke-dasharray="18 12"`), 'fade')
        + IN(cx, tel ? 400 : 372, k.web - 0.2, R(-116, -30, 232, 60, U('plaque'), `rx="12" stroke="${BL}" stroke-width="4"`) + C(-82, 0, 16, 'none', `stroke="${BL}" stroke-width="3"`) + L('M-98 0h32M-82-16q-14 16 0 32q14-16 0-32', BL, 2.5) + T(22, 8, 'une page web', { s: 22, max: 160 }), 'rise'),
    };
  };

  plans['Choisir'] = ({ k, W, H, tel }) => {
    const rangs = [['chaque', 'sors', 'Utile à chaque fois ?', 'Ne sors pas', 0], ['juger', 'envoie', 'Quelqu’un doit juger ?', 'Envoie quelqu’un', 4], ['apps', 'bus', 'Plusieurs applications ?', 'Prends le bus', 3], ['terminal', 'pied', 'Terminal déjà isolé ?', 'Va à pied', 2], ['non', 'voiture', 'Non à tout ?', 'Ta voiture', 1]];
    const y = (i) => (tel ? 198 + i * 108 : 162 + i * 76);
    return {
      html: IN(W / 2, tel ? 96 : 92, k.comment, plaque(tel ? 'Dans l’ordre, jusqu’au|premier oui' : 'Dans l’ordre, et stop au premier oui', tel ? 24 : 28, { c: JA }), 'pop')
        + L(tel ? `M40 ${y(0)}V${y(4)}` : `M92 ${y(0)}V${y(4)}`, SN, 8, 'stroke-dasharray="3 16" opacity=".8"')
        + rangs.map(([a, b, q, rep, m], i) => { const c = COUL[m], no = C(0, 0, 22, U('cab'), ct(3)) + T(0, 9, String(i + 1), { s: 25 });
          const rond = IN(tel ? 40 : 92, y(i), k.ordre + i * 0.2, no, 'pop');
          return rond + (tel
            ? IN(270, y(i) - 22, k[a], plaque(q, 22, { l: 370 }), 'droite') + IN(270, y(i) + 30, k[b], plaque(rep, 25, { l: 370, c, e: 5, f: '#3a2a6a' }) + G(-152, 0, SIGNE[m]), 'stamp')
            : IN(304, y(i), k[a], plaque(q, 24, { l: 350 }), 'gauche') + IN(0, 0, k[b] - 0.2, L(`M484 ${y(i)}H536m-16-10l16 10-16 10`, c, 6), 'fade') + IN(724, y(i), k[b], plaque(rep, 27, { l: 360, c, e: 5, f: '#3a2a6a' }) + G(-154, 0, SIGNE[m]), 'droite')) + `<g data-fx="fade" data-a="${k[b]}" data-z="${i < 4 ? k[rangs[i + 1][0]] - 0.1 : 9999}">${lueur(tel ? 270 : 724, y(i) + (tel ? 30 : 0), 220, 50, 'h-b')}</g>`; }).join('')
        + `<g data-id="luge">${K(0, -22, 0.22, cabine())}</g>`,
      tick(t, $) {
        let yy = y(0); rangs.forEach((r, i) => { if (i) yy = lerp(yy, y(i), pr(t, k[r[0]] - 0.3, 0.6, E.io)); });
        const g = $('luge'); if (g) { pose(g, tel ? 40 : 92, yy - 34 + Math.sin(t * 3) * 2); g.style.opacity = t >= k.chaque - 0.3 ? 1 : 0; }
      },
    };
  };

  plans['Compter les trajets'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), xa = tel ? 72 : 140, xb = tel ? 408 : 820, yc = tel ? 262 : 196;
    const noms = [['commande', 'La commande'], ['client', 'Le client'], ['livraison', 'La livraison'], ['stock', 'Le stock']];
    const colisN = (i) => R(-23, -38, 46, 38, '#d59a62', `rx="3" ${ct(2.5)}`) + R(-6, -38, 12, 38, '#f0d09c') + (i < 0 ? '' : T(0, -8, String(i + 1), { s: 32, f: INK, w: 900 }));
    const cy = tel ? 590 : 410;
    return {
      html: L(cable(-10, yc, W + 10, yc, 22), '#c3cdf0', 4)
        + IN(xa, yc + (tel ? 236 : 200), 0.1, perso('robot', tel ? 132 : 160), 'rise') + IN(xa, yc + (tel ? 260 : 226), 0.3, plaque('Claude', 20), 'pop')
        + IN(xb, yc + (tel ? 236 : 200), 0.2, depot('', tel ? 104 : 140), 'rise') + IN(xb, yc + (tel ? 260 : 226), 0.4, plaque('Le système', 20), 'pop')
        + `<g data-id="cab">${cabine(`<g data-id="un">${G(0, 136, colisN(0))}</g><g data-id="tout" opacity="0">${[0, 1, 2, 3].map((i) => G(-42 + i * 28, 136, K(0, 0, 0.6, colisN(-1)))).join('')}</g>`)}</g>`
        + `<g data-id="cab2" opacity="0">${cabine('', U('bus'))}</g>`
        + IN(W / 2, cy, 0.2, chrono('c', tel ? 78 : 84) + note('v0', tel ? 78 : 84, '≈ 9 s') + note('v1', tel ? 78 : 84, '8,7 s', '#c8385c') + note('v2', tel ? 78 : 84, '8,3 s', '#c8385c') + note('v3', tel ? 78 : 84, '3,2 s', '#0d6b48'), 'pop')
        + IN(W / 2, tel ? 110 : 96, k.neuf, plaque(tel ? 'Et les 9 secondes|de M. Moreau ?' : 'Et les 9 secondes de monsieur Moreau ?', 27), 'pop', { z: k.quatre - 0.1 })
        + IN(W / 2, tel ? 110 : 96, k.quatre, plaque('Quatre petits voyages', 30, { c: ROU }), 'stamp', { z: k.relit - 0.2 })
        + noms.map(([a, txt], i) => IN(tel ? 130 + (i % 2) * 220 : 180 + i * 200, tel ? 156 + Math.floor(i / 2) * 44 : 150, k[a], plaque(`${i + 1}. ${txt}`, tel ? 19 : 21, { l: tel ? 190 : 180, c: JA }), 'drop', { z: k.vehicule - 0.2 })).join('')
        + IN(W / 2, tel ? 110 : 96, k.relit, plaque(tel ? 'À chaque retour,|il relit et réfléchit' : 'À chaque retour, il relit et réfléchit', 27), 'pop', { z: k.vehicule - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.vehicule, plaque('Changer de véhicule ?', 31), 'pop', { z: k.demi - 0.5 })
        + IN(W / 2, tel ? 110 : 96, k.demi - 0.4, plaque(tel ? 'À peine une|demi-seconde' : 'À peine une demi-seconde de gagnée', 30, { c: ROU }), 'stamp', { z: k.regroupe - 0.2 })
        + IN(W / 2, tel ? 110 : 96, k.regroupe, plaque('Un seul voyage', 33, { c: VE, e: 5 }), 'stamp', { z: k.compte - 0.3 })
        + IN(W / 2, tel ? 178 : 156, k.outil, plaque(tel ? 'un seul outil,|quatre réponses' : 'un seul outil, quatre réponses ensemble', 22), 'pop', { z: k.compte - 0.3 })
        + IN(W / 2, tel ? 130 : 110, k.compte - 0.2, plaque(tel ? 'Compte les|allers-retours' : 'Compte les allers-retours', 38, { c: JA, e: 5 }), 'stamp')
        + qui(tel ? 412 : 660, H - 6, tel ? 122 : 150, k.regroupe - 0.4, 'albert', ''),
      tick(t, $) {
        const T4 = [k.commande, k.client, k.livraison, k.stock]; let x = xa, aller = 0, tour = -1;
        T4.forEach((a, i) => { const fin = i < 3 ? T4[i + 1] : k.vehicule - 0.2, d = Math.max(0.6, fin - a), p = cl((t - a + 0.1) / d); if (p > 0) { tour = i; aller = p < 0.5 ? E.io(p * 2) : 1 - E.io(p * 2 - 1); } });
        x = lerp(xa, xb, aller);
        const seul = pr(t, k.regroupe + 0.3, Math.max(1.5, k.trois - k.regroupe - 0.3), E.lin); if (t >= k.regroupe) x = lerp(xa, xb, seul < 0.5 ? E.io(seul * 2) : 1 - E.io(seul * 2 - 1));
        const au = (u) => yc + 44 * u * (1 - u), sc = tel ? 0.62 : 0.7;
        pose($('cab'), x, au((x + 10) / (W + 20)), ` scale(${sc}) rotate(${n(Math.sin(t * 2) * 2.5)})`);
        const change = t >= k.vehicule + 0.4 && t < k.regroupe; const g2 = $('cab2'); if (g2) { pose(g2, x, au((x + 10) / (W + 20)), ` scale(${sc})`); g2.style.opacity = change ? 1 : 0; } montre($('cab'), change ? 0 : 1);
        montre($('un'), tour >= 0 && t < k.vehicule && aller > 0 ? 1 : 0); montre($('tout'), t >= k.regroupe + 0.3 && (seul >= 0.5) ? 1 : 0);
        const a = 290 * cl((t - k.commande) / Math.max(1, k.vehicule - k.commande)); const aa = t >= k.regroupe ? lerp(278, 107, pr(t, k.trois - 0.6, 0.8, E.io)) : t >= k.demi - 0.3 ? lerp(290, 278, pr(t, k.demi - 0.3, 0.4)) : a; tourne($('ca'), aa);
        montre($('v0'), t >= k.neuf && t < k.vehicule ? 1 : 0); montre($('v1'), t >= k.vehicule && t < k.demi - 0.1 ? 1 : 0); montre($('v2'), t >= k.demi - 0.1 && t < k.trois - 0.2 ? 1 : 0); montre($('v3'), t >= k.trois - 0.2 ? 1 : 0);
      },
    };
  };

  plans['Le poids des notices'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, yc = tel ? 210 : 170;
    const livre = (i) => R(-17, -11, 34, 11, COUL[i % 5], `rx="2" ${ct(1.8)}`) + L('M-11-5h18', '#fff', 1.5);
    const tas = many(35, (i) => { const col = i % 5, lig = Math.floor(i / 5); return `<g data-id="l${i}">${G(-72 + col * 36, 178 - lig * 12, livre(i))}</g>`; });
    const pluie = many(40, (i) => `<g data-id="p${i}" opacity="0">${R(-14, -9, 28, 18, SN, `rx="3" ${ct(1.8)}`)}${L('M-8-2h16M-8 3h10', '#6a7cb8', 2)}</g>`);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.revient - 0.3}"><path data-id="fil" d="" fill="none" stroke="#c3cdf0" stroke-width="5"/><g data-id="cab">${cabine()}<g data-id="tas" opacity="0">${tas}</g></g></g>`
        + IN(cx, tel ? 110 : 96, k.bagages - 0.4, plaque(tel ? 'Un chemin pèse aussi|par ses bagages' : 'Un chemin pèse aussi par ses bagages', 27), 'pop', { z: k.service - 0.2 })
        + IN(cx, tel ? 580 : 466, k.notice - 0.2, plaque(tel ? 'Chaque outil|a sa notice' : 'Chaque outil arrive avec sa notice', 24, { c: JA }), 'pop', { z: k.relit - 0.1 })
        + IN(cx, tel ? 580 : 466, k.relit, plaque(tel ? 'Claude la relit|à chaque fois' : 'Claude la relit à chaque fois', 25, { c: ROU }), 'pop', { z: k.service - 0.2 })
        + qui(tel ? 80 : 150, sol + 40, tel ? 130 : 180, 0.2, 'robot', '', { z: k.revient - 0.3 })
        + IN(cx, tel ? 110 : 96, k.service, plaque('Un service branché en entier', 27), 'pop', { z: k.deux - 0.2 })
        + IN(tel ? 100 : 180, tel ? 500 : 250, k['35'], plaque('35 outils', 30, { c: ROU }), 'stamp', { z: k.deux - 0.2 })
        + IN(tel ? 370 : 780, tel ? 560 : 430, k['21000'], T(0, 0, '21 000', { s: tel ? 58 : 66, f: '#c8385c', w: 900, p: 'stroke="#fff" stroke-width="10" paint-order="stroke"' }) + T(0, 34, 'tokens', { s: 27, f: INK, w: 900 }), 'stamp', { z: k.deux - 0.2 })
        + IN(cx, tel ? 110 : 96, k.deux, plaque('Seulement les deux qui servent', 27, { c: VE }), 'pop', { z: k.revient - 0.3 })
        + IN(tel ? 370 : 780, tel ? 560 : 430, k['1200'], T(0, 0, '1 200', { s: tel ? 58 : 66, f: '#0d6b48', w: 900, p: 'stroke="#fff" stroke-width="10" paint-order="stroke"' }) + T(0, 34, 'tokens', { s: 27, f: INK, w: 900 }), 'stamp', { z: k.revient - 0.3 })
        + IN(cx, tel ? 110 : 96, k.revient, plaque('Et regarde ce qui revient', 29), 'pop', { z: k.cinq - 0.2 })
        + IN(cx, tel ? 110 : 96, k.cinq, plaque(tel ? 'Besoin de 5 ?|N’en rapporte pas 200' : 'Besoin de cinq informations ? Pas deux cents', 28, { c: JA, e: 5 }), 'stamp')
        + `<g data-fx="fade" data-a="${k.revient - 0.2}">${pluie}</g>`
        + qui(tel ? 240 : 480, H - 6, tel ? 150 : 180, k.revient - 0.2, 'robot', '')
        + IN(tel ? 120 : 220, tel ? 250 : 220, k.cinq + 0.2, plaque('5 informations', 24, { c: VE }), 'pop') + IN(tel ? 360 : 740, tel ? 250 : 220, k.cents - 0.2, plaque('200', 38, { c: ROU }) + G(50, -20, ko(22)), 'stamp'),
      tick(t, $) {
        const charge = pr(t, k.service - 0.1, 1, E.io), leger = pr(t, k.deux, 0.9, E.io), f = 30 + 110 * charge - 100 * leger + Math.sin(t * 2.2) * 3;
        $('fil')?.setAttribute('d', cable(-10, yc - 30, W + 10, yc - 30, f));
        pose($('cab'), cx, yc - 30 + f / 2, ` scale(${tel ? 1.1 : 1.15})`);
        const q = $('tas'); if (q) q.style.opacity = t >= k.notice - 0.3 ? 1 : 0;
        for (let i = 0; i < 35; i++) { const l = $('l' + i); if (!l) continue; const a = i < 2 ? k.notice - 0.3 + i * 0.3 : k.service + (i - 2) * 0.03, dehors = i < 2 ? 0 : pr(t, k.deux + (34 - i) * 0.012, 0.7, E.in), p = pr(t, a, 0.3); l.style.opacity = p * (1 - dehors); l.setAttribute('transform', `translate(${n(dehors * (i % 2 ? 260 : -260))} ${n(-(1 - p) * 60 + dehors * dehors * 120)})`); }
        for (let i = 0; i < 40; i++) { const g = $('p' + i); if (!g) continue; const f1 = (i * 0.618) % 1, f2 = (i * 0.377 + 0.2) % 1, x = (tel ? 30 : 80) + f1 * (W - (tel ? 60 : 160)), a = k.revient + f2 * 2.4, p = cl((t - a) / 1.2), y = lerp(40, sol - 40 + ((i * 0.23) % 1) * (tel ? 80 : 60), E.in(p)); const tri = pr(t, k.cinq + 0.3, 1, E.io), garde = i < 5; pose(g, garde ? lerp(x, cx - 100 + i * 50, tri) : x, garde ? lerp(y, tel ? 330 : 300, tri) : y, ` scale(${garde ? 1 + tri * 0.6 : 1}) rotate(${n((1 - p) * 200 + (f2 - 0.5) * 40 * (garde ? 1 - tri : 1))})`); g.style.opacity = p > 0 ? (garde ? 1 : 1 - 0.75 * tri) : 0; }
      },
    };
  };

  plans['Au nom de qui ?'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const facture = (no, c) => R(-56, -72, 112, 144, SN, `rx="8" stroke="${c}" stroke-width="4"`) + T(0, -42, 'Facture', { s: 22, f: INK }) + T(0, -14, no, { s: 22, f: c, w: 900 }) + many(3, (i) => L(`M-36 ${8 + i * 18}h${72 - i * 14}`, '#8a9acc', 5)) + T(30, 62, '€', { s: 24, f: INK });
    const porte = (ouverte, c) => R(-40, -112, 80, 112, INK, `rx="6" ${ct(3)}`) + (ouverte ? lueur(0, -50, 60, 70) + R(-32, -104, 64, 104, U('vitre')) : R(-32, -104, 64, 104, U('bois'), ct(2)) + C(18, -50, 6, c, ct(2))) + calotte(86, -112);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.nuit - 0.3}">`
        + IN(cx, tel ? 120 : 96, k.question, plaque('La question la plus importante', 27), 'pop', { z: k.nom - 0.1 })
        + IN(cx, tel ? 300 : 260, k.nom, plaque(tel ? 'Au nom de qui ?' : 'Au nom de qui Claude voyage-t-il ?', 36, { c: JA, e: 5 }), 'stamp', { z: k.client - 0.3 })
        + qui(tel ? 80 : 140, sol + 44, tel ? 160 : 210, k.client - 0.3, 'client', 'Un client', { v: 2 })
        + qui(tel ? 398 : 800, sol + 44, tel ? 160 : 200, k.client - 0.1, 'robot', 'Claude')
        + IN(tel ? 120 : 240, tel ? 270 : 200, k.client, dit(tel ? 'Affiche aussi les|factures du client|1007' : 'Affiche aussi les factures|du client 1007', 'g', 23), 'pop', { z: k.demande - 0.2 })
        + IN(cx, tel ? 120 : 96, k.demande - 0.2, plaque(tel ? 'L’outil demande le|numéro à Claude ?' : 'L’outil demande le numéro à Claude ?', 27), 'pop', { z: k.affichent - 0.2 })
        + IN(cx, tel ? 320 : 240, k.donner - 0.4, ecran(tel ? 300 : 340, 120) + mono(0, 4, 'factures(', SN, 24) + mono(0, 36, 'client: 1007)', ROU, 26), 'pop', { z: k.parade - 0.2 })
        + IN(cx, tel ? 120 : 96, k.affichent, plaque(tel ? 'Les factures d’un autre|s’affichent' : 'Et les factures d’un autre s’affichent', 27, { c: ROU }), 'stamp', { z: k.parade - 0.35 })
        + IN(tel ? 110 : 320, tel ? 420 : 340, k.affichent, facture('n° 1007', '#c8385c'), 'drop', { z: k.parade - 0.2 })
        + IN(cx, tel ? 120 : 96, k.parade, plaque('La parade est simple', 30, { c: VE }), 'pop', { z: k.connexion - 0.1 })
        + IN(cx, tel ? 120 : 96, k.connexion, plaque(tel ? 'Le numéro vient|de la connexion' : 'Le numéro vient de la connexion', 30, { c: VE, e: 5 }), 'stamp')
        + IN(cx, tel ? 320 : 240, k.parade + 0.2, ecran(tel ? 300 : 340, 120) + mono(0, 4, 'factures()', SN, 26) + `<g data-fx="fade" data-a="${k.code}">${mono(0, 36, 'client: la session', VE, 23, 300)}</g>`, 'pop')
        + IN(tel ? 110 : 320, tel ? 420 : 350, k.connexion + 0.3, badge('session', '#2f8f66'), 'drop')
        + IN(cx, tel ? 690 : 516, k.designer - 0.2, plaque(tel ? 'Claude ne peut pas|en désigner un autre' : 'Claude ne peut même pas en désigner un autre', 23, { c: ROU }), 'stamp') + '</g>'
        /* La nuit. */
        + `<g data-fx="fade" data-a="${k.nuit - 0.2}">${R(0, 0, W, H, '#070a24', 'opacity=".45"')}`
        + IN(cx, tel ? 120 : 96, k.nuit, plaque(tel ? 'La nuit, personne|n’est connecté' : 'La nuit, quand personne n’est connecté ?', 28), 'pop', { z: k.badge - 0.1 })
        + IN(cx, tel ? 120 : 96, k.badge, plaque('L’agent a son propre badge', 28, { c: VE }), 'stamp', { z: k.salarie - 0.4 })
        + qui(tel ? 90 : 190, sol + 30, tel ? 160 : 200, k.nuit + 0.1, 'robot', '')
        + IN(tel ? 190 : 300, tel ? 420 : 300, k.badge, badge('agent', '#6a4fb0'), 'pop')
        + [0, 1, 2].map((i) => IN((tel ? 270 : 500) + i * (tel ? 84 : 120), sol, k.portes - 0.8 + i * 0.15, porte(false, ROU) + (i === 0 ? `<g data-fx="fade" data-a="${k.portes}">${porte(true)}</g>` : ''), 'rise')).join('')
        + IN(tel ? 354 : 620, sol + 40, k.portes, plaque('très peu de portes', 22), 'pop')
        + IN(W / 2, tel ? 120 : 96, k.salarie - 0.3, plaque('Jamais le badge d’un salarié', 29, { c: ROU, e: 5 }), 'stamp') + IN(tel ? 370 : 720, tel ? 290 : 230, k.salarie - 0.1, badge('salarié', '#c8385c') + G(44, -40, ko(30)), 'drop') + '</g>',
    };
  };

  plans['Changer de chemin'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const signes = [['copie', 'bus', 'Deux applis ont copié|le même outil', 'Le bus', 3], ['toujours', 'sors', 'Un outil sert|presque toujours', 'Lis avant, ne sors plus', 0], ['phrase', 'simple', 'L’autre agent répète|la même phrase', 'Un simple outil', 1]];
    const y = (i) => (tel ? 232 + i * 152 : 202 + i * 108);
    return {
      html: IN(W / 2, tel ? 110 : 96, k.change, plaque('Un chemin, ça se change', 30), 'pop', { z: k.mode - 0.4 })
        + IN(W / 2, tel ? 110 : 96, k.mode - 0.3, plaque('Pas pour la mode', 31, { c: ROU }), 'pop', { z: k.signe - 0.3 })
        + IN(W / 2, tel ? 110 : 96, k.signe - 0.2, plaque('Parce que tu vois un signe', 30, { c: JA, e: 5 }), 'stamp')
        + IN(W / 2, sol - 100, k.change, L('M0 110V-150', INK, 18) + L('M0 110V-150', '#8a5a4a', 11) + F('M-6-140H90L116-120L90-100H-6Z', U('bois'), ct(3)) + calotte(90, -140) + F('M6-88H-90L-116-68L-90-48H6Z', U('bois'), ct(3)) + C(0, -156, 12, SN), 'rise', { z: k.copie - 0.3 })
        + signes.map(([a, b, cond, rep, m], i) => { const c = COUL[m]; return tel
          ? IN(240, y(i) - 30, k[a], plaque(cond, 21, { l: 430 }), 'gauche') + IN(240, y(i) + 42, k[b], plaque(rep, 23, { l: 400, c, e: 5, f: '#3a2a6a' }) + G(-170, 0, SIGNE[m]), 'stamp')
          : IN(250, y(i), k[a], plaque(cond, 23, { l: 370 }), 'gauche') + IN(0, 0, k[b] - 0.3, L(`M446 ${y(i)}H506m-16-10l16 10-16 10`, c, 7), 'fade') + IN(710, y(i), k[b], plaque(rep, 27, { l: 390, c, e: 5, f: '#3a2a6a' }) + G(-170, 0, SIGNE[m]), 'droite'); }).join('')
        + qui(tel ? 420 : 66, H - 6, tel ? 112 : 130, k.signe, 'robot', ''),
    };
  };

  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), ys = (i) => (tel ? 330 + i * 106 : 262 + i * 84), rw = tel ? 444 : 640, cx = tel ? 240 : 420;
    const textes = [tel ? 'Un MCP server,|avec la même clé' : 'Un MCP server, avec la même clé', tel ? 'Une clé pour regarder,|un outil pour redémarrer' : 'Clé de lecture seule, outil à part pour redémarrer', tel ? 'Un filtre sur les|commandes dangereuses' : 'Un filtre sur les commandes dangereuses'];
    const choix = (i) => { const a = [k.un, k.deux, k.trois][i]; return `<g data-id="ch${i}">${IN(cx, ys(i), a, R(-rw / 2, -36, rw, 76, U('plaque'), `rx="14" stroke="#8b9bd0" stroke-width="3"`) + calotte(rw - 10, -36) + C(-rw / 2 + 36, 3, 23, COUL[[3, 0, 1][i]], ct(3)) + T(-rw / 2 + 36, 12, String(i + 1), { s: 27, f: INK, w: 900 }) + T(20, textes[i].includes('|') ? 0 : 14, textes[i], { s: tel ? 22 : 24, max: rw - 130 }), 'gauche')}</g>`; };
    return {
      html: IN(W / 2, tel ? 340 : 270, k.toi, plaque('À toi !', 56, { c: JA, e: 6 }), 'stamp', { z: k.agent - 0.2 })
        + `<g data-fx="fade" data-a="${k.agent - 0.2}" data-z="${k.un - 0.4}">${IN(tel ? 240 : 480, tel ? 300 : 250, k.terminal, ecran(tel ? 360 : 420, 140) + mono(0, 4, '> serveurs', VE, 28) + mono(0, 40, 'état : à surveiller', BL, 22), 'pop')}`
        + qui(tel ? 100 : 160, sol + 40, tel ? 160 : 220, k.agent, 'robot', '') + IN(tel ? 330 : 780, tel ? 520 : 300, k.cle, K(-34, 0, 1.2, cle()) + G(0, 58, plaque('ouvre tout', 22, { c: ROU })), 'drop')
        + IN(tel ? 240 : 350, tel ? 440 : 420, k.regarder, plaque('surtout regarder', 23, { c: VE }), 'pop') + IN(tel ? 240 : 620, tel ? 648 : 420, k.redemarrer - 0.3, plaque('parfois redémarrer', 23, { c: OR }), 'pop') + '</g>'
        + IN(W / 2, tel ? 150 : 128, k.agent, plaque(tel ? 'Il a un terminal et une clé|qui ouvre tout. Il doit surtout|regarder, parfois redémarrer.' : 'Un terminal et une clé qui ouvre tout. Il doit surtout|regarder, et parfois redémarrer un service.', tel ? 22 : 25, { c: JA, l: tel ? 450 : 780 }), 'drop')
        + [0, 1, 2].map(choix).join('')
        + `<g data-fx="fade" data-a="${k.trois + 1.5}" data-z="${k.reponse - 0.1}">${G(tel ? 240 : 850, tel ? 660 : 346, C(0, 0, 50, U('plaque'), ct(4)) + '<g data-id="arc"></g>' + T(0, 13, '?', { s: 40, f: JA, w: 900 }))}</g>`
        + IN(cx + rw / 2 - 12, ys(1) - (tel ? 42 : 30), k.reponse, ok(34), 'stamp')
        + IN(cx + rw / 2 - 12, ys(0) - (tel ? 42 : 20), k.tentante, ko(28), 'stamp') + IN(cx + rw / 2 - 12, ys(2) - (tel ? 42 : 20), k.contourne, ko(28), 'stamp')
        + IN(tel ? 240 : 850, tel ? 662 : ys(0) + 20, k.ouvre - 0.3, plaque(tel ? 'La clé ouvre toujours tout' : 'La clé|ouvre toujours|tout', 22, { c: ROU }), 'stamp', { z: k.mille - 0.5 })
        + IN(tel ? 240 : 850, tel ? 662 : ys(2) - 20, k.mille - 0.4, plaque(tel ? 'Mille façons d’écrire|la même commande' : 'Mille façons|d’écrire la même|commande', 21, { c: ROU }), 'pop', { z: k.pas - 0.3 })
        + IN(tel ? 240 : 850, tel ? 662 : ys(1) + 20, k.pas - 0.2, plaque(tel ? 'Une clé qui n’ouvre pas,|n’ouvre pas' : 'Une clé qui|n’ouvre pas,|n’ouvre pas', 22, { c: VE, e: 5 }), 'stamp'),
      tick(t, $) {
        const a = $('arc'); if (a) { const p = cl((t - k.trois - 1.5) / Math.max(1, k.reponse - k.trois - 1.6)) * 6.28; a.innerHTML = p > 0.05 ? `<path d="M0 -40A40 40 0 ${p > 3.14 ? 1 : 0} 1 ${n(Math.sin(Math.min(p, 6.27)) * 40)} ${n(-Math.cos(Math.min(p, 6.27)) * 40)}" fill="none" stroke="${JA}" stroke-width="9" stroke-linecap="round"/>` : ''; }
        montre($('ch0'), 1 - 0.45 * pr(t, k.tentante + 0.4, 0.4)); montre($('ch2'), 1 - 0.45 * pr(t, k.contourne + 0.4, 0.4));
      },
    };
  };

  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const fromage = F('M-52 0V-28L52-56V0Z', JA, ct(3.5)) + C(-22, -14, 7, '#e9a92e') + C(16, -20, 10, '#e9a92e') + C(36, -40, 5, '#e9a92e');
    const regles = [['simple', 'Le chemin le plus|simple qui y mène', VE, lueur(0, 0, 60, 60) + chalet(76, 50).replace(/<ellipse[^>]*url\(#cn-h\)[^>]*\/>/, '')], ['compte', 'Compte les|allers-retours', JA, L('M-40-14H30m-14-12l16 12-16 12M40 22H-30m14-12l-16 12 16 12', JA, 9)], ['jamais', 'Claude ne choisit jamais|au nom de qui il agit', ROU, K(0, -8, 0.96, badge('session', '#2f8f66'))]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.retiens - 0.3}">${G(tel ? 130 : 220, sol, chalet(tel ? 160 : 220, tel ? 120 : 150))}`
        + qui(tel ? 200 : 380, sol + 44, tel ? 180 : 230, 0.1, 'client', 'M. Moreau', { v: 0 })
        + IN(tel ? 140 : 360, tel ? 320 : 170, k.moreau + 0.2, dit(tel ? 'Où en est|ma commande ?' : 'Où en est ma commande ?', 'g', 23), 'pop', { z: k.part - 0.4 })
        + qui(tel ? 390 : 780, sol + 44, tel ? 160 : 200, 0.3, 'robot', 'L’assistant')
        + IN(tel ? 360 : 640, tel ? 250 : 230, k.trois - 0.3, K(0, 0, 1, chrono('r', 62) + note('vr', 62, '3 s', '#0d6b48')), 'drop')
        + IN(W / 2, tel ? 120 : 96, k.part - 0.3, plaque('« Votre fromage part ce soir »', 27, { c: VE, e: 5 }), 'stamp')
        + IN(tel ? 110 : 530, tel ? 680 : 490, k.part, fromage, 'drop') + '</g>'
        + `<g data-fx="fade" data-a="${k.retiens - 0.3}">${IN(W / 2, tel ? 110 : 106, k.retiens - 0.2, terme('La règle', 'à retenir', 300), 'stamp')}`
        + regles.map(([a, txt, c, ico], i) => { const x = tel ? 240 : 190 + i * 290, y = tel ? 250 + i * 160 : 300, w = tel ? 430 : 272, h = tel ? 134 : 216; return IN(x, y, k.retiens + 0.2 + i * 0.15, R(-w / 2, -h / 2, w, h, '#161c48', `rx="16" fill-opacity=".6" stroke="${c}" stroke-width="3" stroke-dasharray="10 8"`) + T(0, 18, String(i + 1), { s: 52, f: c, w: 900 }), 'pop', { z: k[a] - 0.2 })
          + IN(x, y, k[a] - 0.15, R(-w / 2, -h / 2, w, h, U('plaque'), `rx="16" stroke="${c}" stroke-width="5"`) + calotte(w - 10, -h / 2) + G(tel ? -150 : 0, tel ? 20 : -20, ico) + T(tel ? 52 : 0, tel ? -6 : 62, txt, { s: tel ? 23 : 23, f: '#fff', w: 900, max: tel ? 290 : 250 }), 'rise'); }).join('') + '</g>',
      tick(t, $) { tourne($('ra'), 90 * pr(t, k.trois - 0.2, 0.9, E.io)); montre($('vr'), t >= k.trois ? 1 : 0); },
    };
  };

  plans['Pour aller plus loin'] = ({ k, blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, quand = [k.bus, k.badge, k.bagages], w = tel ? 444 : 720;
    const coupe = (txt, max) => { if (txt.length <= max) return txt; const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return txt.slice(0, i) + '|' + txt.slice(i + 1); };
    return {
      html: IN(W / 2, tel ? 116 : 100, 0.1, plaque('Pour aller plus loin', 34, { c: JA }), 'pop')
        + items.map((x, i) => { const y = (tel ? 230 : 198) + i * (tel ? 138 : 98), h = tel ? 120 : 80, c = [ROU, VI, BL][i], t2 = coupe(x.titre, tel ? 30 : 60); return IN(W / 2, y, 0.4 + i * 0.25, `<a href="#/m/${x.vers}">${R(-w / 2, -h / 2, w, h, U('plaque'), `rx="16" stroke="${c}" stroke-width="4"`)}${calotte(w - 10, -h / 2)}${C(-w / 2 + 32, 0, 20, c, ct(3))}${T(-w / 2 + 32, 10, '›', { s: 32, f: INK })}${T(24, tel ? -26 : -9, x.quoi, { s: 19, w: 700, f: '#ffe9c4', max: w - 100 })}${T(24, tel ? (t2.includes('|') ? 6 : 18) : 23, t2, { s: tel ? 21 : 25, f: '#fff', max: w - 90 })}</a>`, 'droite') + `<g data-fx="fade" data-a="${quand[i]}">${G(W / 2, y, R(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 'none', `rx="20" stroke="${JA}" stroke-width="4"`))}</g>`; }).join('')
        + qui(tel ? 240 : 890, H - 8, tel ? 130 : 120, 0.6, 'robot', ''),
    };
  };

  /* Un voile sombre en haut, pour les titres des chapitres. */
  const dessus = ({ W }) => ({ html: `<linearGradient id="cn-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#0a0e30" stop-opacity=".8"/><stop offset="1" stop-color="#0a0e30" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="62" fill="url(#cn-voile)"/>` });
  /* D'un plan au suivant : tout descend le long du câble, la scène suivante arrive d'en haut. */
  function passage({ p, W, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} ${n(e * W * 0.16)})`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} ${n(-(1 - e) * W * 0.16)})`);
  }

  FM.films.connexions = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
