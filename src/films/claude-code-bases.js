/* « Claude Code, les règles testables », film « le poste de nuit » : la route de nuit du décor de la leçon.
   Les commandes sont des voitures qui portent leur appel d'outil sur le toit ; deny, ask, allow sont trois feux ;
   le hook est un portique, la sandbox un grillage, et main est le portail qui mène au site du Raclette Palace. */
(() => {
  const FM = globalThis.FILM, { O, n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko } = FM;
  const U = (id) => `url(#cb-${id})`;
  const RG = '#ff4d6a', AM = '#ffbf3a', VE = '#3fe08c', VI = '#b98bff', CY = '#6ff0e0', CR = '#fff1dd', MUT = '#c9bff0', NAVY = '#12284a', WH = '#eaf0ff';
  const COUL = { hook: VI, deny: RG, ask: AM, allow: VE };
  const lg = (id, c, x = 0, y = 1) => `<linearGradient id="cb-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="cb-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#07091f', '#17133c', '#33205a', '#4a2a62']) + lg('matin', ['#3c4a8c', '#8a6fa8', '#e8908a', '#ffc894']) + lg('route', ['#2b2746', '#100d22'])
    + lg('acier', ['#dfe6fb', '#8690bd', '#363c68'], 1, 0) + lg('caisson', ['#5b5f97', '#33335f', '#1a1836'], 1, 1) + lg('caisse', ['#8ff0ff', '#2d8fc4', '#123a6a']) + lg('rouge', ['#ffb0b8', '#d9405c', '#6a1030']) + lg('violet', ['#dcc8ff', '#8a63d8', '#3a2478'])
    + lg('vitre', ['#d8f6ff', '#3a5c8c', '#121a36'], 1, 1) + lg('jaune', ['#ffe27a', '#e09a1c', '#8a5208'], 1, 0) + lg('chaud', ['#fff3c4', '#f8bd62', '#a85f30']) + lg('mur', ['#6a4a86', '#3a2458']) + lg('carton', ['#dca96c', '#a8743f'], 1, 0)
    + lg('voile', ['#07091f', '#07091f']) + halo('h-am', '#ffcf7a', 0.55) + halo('h-rg', RG, 0.6) + halo('h-ve', VE, 0.55) + halo('h-vi', VI, 0.55) + halo('h-cy', CY, 0.4) + halo('h-lune', '#d8e4ff', 0.55);

  const MONO = 'style="font-family:ui-monospace,Menlo,Consolas,monospace"';
  const mono = (x, y, t, s, f, o = {}) => T(x, y, t, { ...o, s, f, p: MONO });
  const ombre = (rx, ry = 8) => EL(0, 2, rx, ry, '#04030c', 'opacity=".5"');
  const lueur = (x, y, rx, ry, c) => EL(x, y, rx, ry, U('h-' + c));

  /* ---------- Les objets du poste ---------- */
  const signe = (k) => ({ hook: L('M3-14v17a9 9 0 0 1-18 0l5-4', O, 5.5) + C(3, -15, 3.5, O), deny: L('M-10-10l20 20M10-10l-20 20', O, 6.5), ask: T(0, 11, '?', { s: 32, f: O, w: 900 }), allow: L('M-12 1l8 9 17-19', O, 6.5) })[k];
  /* Un feu de signalisation avec son signe, centré. */
  const feu = (k, r = 24) => C(0, 0, r * 1.9, COUL[k], 'opacity=".14"') + C(0, 0, r + 6, '#0c0a1c', ct(2.5)) + C(0, 0, r, COUL[k]) + `<g transform="scale(${(r / 22).toFixed(2)})">${signe(k)}</g>` + EL(-r * 0.4, -r * 0.55, r * 0.28, r * 0.14, '#fff', 'opacity=".6"');
  /* Un tableau de signalisation, centré. */
  const tableau = (w, h, c = WH) => R(-w / 2, -h / 2, w, h, NAVY, `rx="18" stroke="${c}" stroke-width="5"`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 'none', `rx="12" stroke="${O}" stroke-width="2"`);
  /* Une étiquette arrondie. */
  const chip = (txt, c, s = 22, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 34, h = li.length * s * 1.2 + s * 0.75; return R(-l / 2, -h / 2, l, h, o.fond || '#0d0a22', `rx="${Math.min(h / 2, 18)}" stroke="${c}" stroke-width="3.5"`) + (o.mono ? mono(0, -h / 2 + s * 1.27, txt, s, o.f || '#fff', { max: l - 18 }) : T(0, -h / 2 + s * 1.27, txt, { s, f: o.f || '#fff', max: l - 18 })); };
  /* Le nom officiel, sur un grand panneau. */
  const terme = (mot, sous, c, l) => { const li = String(sous).split('|'), h = 66 + li.length * 26; return tableau(l, h, c) + mono(0, -h / 2 + 50, mot, 40, c, { max: l - 36, w: 900 }) + T(0, -h / 2 + 80, sous, { s: 20, w: 600, f: CR, max: l - 30 }); };
  /* Un panneau de route sur son poteau, le pied en (0,0). */
  const panneau = (txt, o = {}) => { const li = String(txt).split('|'), s = o.s || 24, w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.58 + 40, h = o.h || li.length * s * 1.25 + 30, hp = o.hp ?? 90; return ombre(w * 0.25) + R(-8, -hp, 16, hp, U('acier'), ct(3)) + G(0, -hp - h / 2, R(-w / 2, -h / 2, w, h, o.f || '#fff3dc', `rx="14" ${ct(4)}`) + R(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 'none', `rx="8" stroke="${o.c || '#e8324f'}" stroke-width="5"`) + T(0, -h / 2 + s * 1.22 + 10, txt, { s, f: o.tf || '#6a1030', max: w - 28 })); };
  /* La voiture d'une commande : les roues posées sur (0,0), l'appel sur le toit. */
  const auto = (cmd, o = {}) => { const w = Math.max(140, cmd.length * 12.2 + 26), c = o.c || 'caisse'; return G(-108, 0, ombreA() + (o.phare === false ? '' : F('M196-40L330-62V6L196-28z', '#fff2c0', 'opacity=".14"'))
    + F('M2-22Q0-52 24-56L52-60Q74-90 108-90H134Q156-88 178-58L202-52Q216-46 214-24L212-16H4Z', U(c), ct(3.5)) + F('M64-60Q80-82 106-82V-60ZM114-82H134Q150-80 164-60H114Z', U('vitre'), ct(2.5)) + L('M14-40H200', '#fff', 2.5, 'opacity=".45"')
    + [48, 164].map((x) => C(x, -16, 22, '#0c0a1c', ct(3)) + C(x, -16, 11, U('acier'), ct(2)) + C(x, -16, 4, '#262348')).join('') + F('M204-46q10 4 9 14h-14z', '#fff4c2', ct(2)) + R(2, -44, 8, 14, RG, `rx="2" ${ct(1.5)}`)
    + L('M80-90v-12M136-90v-12', '#8690bd', 5) + R(108 - w / 2, -142, w, 42, '#071a1c', `rx="8" stroke="${o.s || CY}" stroke-width="3"`) + mono(108, -114, cmd, 20, o.s || '#9dffe0', { max: w - 14 })); };
  const ombreA = () => EL(106, 2, 118, 10, '#04030c', 'opacity=".55"');
  /* La barrière : son coffre en (0,0), la lisse part vers la gauche ; data-id pour la lever. */
  const barriere = (l, id, a = 0) => ombre(38) + `<g transform="translate(0 -66)"><g${id ? ` data-id="${id}"` : ''} transform="rotate(${a})">${R(-l, -8, l + 12, 16, '#f6f2ff', `rx="8" ${ct(3)}`)}${many(Math.floor((l - 16) / 34), (i) => F(`M${-l + 14 + i * 34} -7h16l-8 14h-16z`, '#d9233f'))}${C(-l, 0, 7, RG, ct(2))}</g></g>` + R(-22, -88, 44, 84, U('jaune'), `rx="9" ${ct(3.5)}`) + R(-30, -8, 60, 10, U('acier'), `rx="3" ${ct(3)}`) + C(0, -66, 11, U('acier'), ct(3));
  const leve = ($, id, a) => { const g = $(id); if (g) g.setAttribute('transform', `rotate(${n(a)})`); };
  /* La guérite éclairée, posée en (0,0) : 150 de large, 236 de haut. */
  const guerite = () => lueur(0, -140, 150, 170, 'am') + ombre(92, 10) + R(-70, -110, 140, 110, U('acier'), ct(4)) + R(-70, -52, 140, 20, '#f2b632', ct(2)) + many(5, (i) => F(`M${-64 + i * 27} -52h13l-8 20h-13z`, '#1b1830')) + R(-70, -200, 140, 90, U('chaud'), ct(4)) + L('M-24-200v90M24-200v90', '#8690bd', 6) + F('M-62-130L-34-194H-18L-62-112Z', '#fff', 'opacity=".3"') + F('M-90-200H90L76-226H-76Z', U('acier'), ct(4)) + R(-14, -240, 28, 12, '#262348', ct(2)) + F('M-11-240v-6q11-16 22 0v6z', AM, ct(2)) + AMB('flick', 0.7, 2.4, C(0, -246, 30, U('h-am')));
  /* Le gardien, un peu plus grand qu'un passant. */
  const gardien = (h) => ombre(h * 0.26) + perso('gardien', h);
  /* Le Raclette Palace, le pied en (0,0) : fenêtres allumées ou éteintes (data-id). */
  const hotel = (id) => { const win = (f) => many(12, (i) => R(-74 + (i % 4) * 40, -178 + Math.floor(i / 4) * 44, 28, 30, f, `rx="5" ${ct(2.5)}`)); return ombre(112, 10) + R(-94, -196, 188, 196, U('mur'), ct(4)) + F('M-106-196L0-250 106-196z', U('rouge'), ct(4))
    + `<g data-id="${id}-on">${lueur(0, -110, 140, 130, 'am')}${win(U('chaud'))}</g><g data-id="${id}-off" opacity="0">${win('#1a1030')}</g>` + R(-20, -44, 40, 44, '#2a1440', `rx="6" ${ct(3)}`) + R(-92, -234, 184, 34, '#0d0a22', `rx="8" stroke="${AM}" stroke-width="3"`) + T(0, -209, 'Raclette Palace', { s: 24, f: AM, max: 176 }); };
  const eteint = ($, id, off) => { const a = $(id + '-on'), b = $(id + '-off'); if (a) { a.style.opacity = off ? 0 : 1; b.style.opacity = off ? 1 : 0; } };
  /* Le portail « main », le pied en (0,0). */
  const portail = (c = VE) => ombre(80) + R(-72, -164, 20, 164, U('acier'), ct(3.5)) + R(52, -164, 20, 164, U('acier'), ct(3.5)) + R(-84, -196, 168, 46, '#0d0a22', `rx="12" stroke="${c}" stroke-width="4"`) + mono(0, -164, 'main', 30, '#fff', { w: 900 });
  /* Une feuille de papier, centrée. */
  const feuille = (w, h) => R(-w / 2 + 6, -h / 2 + 8, w, h, '#04030c', 'rx="10" opacity=".4"') + R(-w / 2, -h / 2, w, h, '#fff3dc', `rx="10" ${ct(3)}`);
  const lignesF = (w, y, q, c = '#c9b59a') => many(q, (i) => R(-w / 2, y + i * 18, w - (i % 2) * 24, 7, c, 'rx="3"'));
  /* Un terminal, centré. */
  const terminal = (w, h) => R(-w / 2, -h / 2, w, h, '#0a0712', `rx="16" stroke="#5a5f97" stroke-width="4"`) + R(-w / 2, -h / 2, w, 30, '#262348', 'rx="14"') + [RG, AM, VE].map((c, i) => C(-w / 2 + 22 + i * 20, -h / 2 + 15, 6, c)).join('');
  const qui = (x, y, h, a, who, o = {}) => IN(x, y, a, ombre(h * 0.24) + perso(who, h), 'rise', o.z != null ? { z: o.z } : {});
  const bulle = (txt, cote, s = 21, c = AM) => FM.bulle(txt, c, cote, s);
  /* Un bloc qui n'existe qu'entre deux heures. */
  const temps = (a, z, corps) => `<g data-fx="fade" data-a="${a}"${z != null ? ` data-z="${z}"` : ''}>${corps}</g>`;
  const poser = ($, id, x, y, rot = 0, s = 1) => { const g = $(id); if (g) g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})`); return g; };

  /* ================= La route de nuit ================= */
  const SOL = (tel) => (tel ? 604 : 446);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(23);
    const etoiles = many(80, () => C(h() * W, h() * (sol - 150), 0.7 + h() * 1.5, '#fff', `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`));
    const ville = many(Math.ceil(W / 64) + 1, (i) => { const t = 40 + h() * 90, x = i * 64 - 8; return R(x, sol - 44 - t, 54, t + 20, '#1c1545', 'rx="5"') + many(6, (j) => (h() > 0.55 ? R(x + 9 + (j % 3) * 14, sol - 34 - t + Math.floor(j / 3) * 20, 8, 10, h() > 0.5 ? '#ffcf7a' : VI, 'opacity=".45"') : '')); });
    const lampad = (x) => G(x, sol - 10, L('M0 0V-128q0-18 24-18', '#3a3470', 6) + R(16, -152, 22, 9, '#4a4488', 'rx="4"') + C(28, -140, 5, '#ffe3a8') + C(28, -136, 44, U('h-am'), 'opacity=".8"'));
    return {
      html: R(-10, -10, W + 20, H + 20, U('ciel')) + etoiles + lueur(W - 90, 110, 70, 70, 'lune') + C(W - 90, 110, 22, '#f4f0ff') + C(W - 81, 103, 19, '#17133c')
        + F(`M-10 ${sol - 40}Q${W * 0.25} ${sol - 120} ${W * 0.55} ${sol - 60}T${W + 10} ${sol - 80}V${sol}H-10Z`, '#241d4e') + ville + lampad(22) + lampad(W - 64)
        + R(-10, sol - 12, W + 20, 14, '#5a558c', ct(2)) + R(-10, sol, W + 20, H - sol + 10, U('route')) + L(`M-10 ${sol + 2}H${W + 10}`, '#8a84c8', 3)
        + `<path data-id="marques" d="M-20 ${sol + (H - sol) * 0.52}H${W + 20}" stroke="#e8e4ff" stroke-width="7" stroke-dasharray="54 48" opacity=".38" fill="none"/>` + L(`M-10 ${H - 22}H${W + 10}`, AM, 3, 'opacity=".4"'),
      tick(t, $) { const m = $('marques'); if (m) m.style.strokeDashoffset = n(t * 16); },
    };
  }

  /* ================= Les plans ================= */
  const plans = {};

  /* 1. La nuit, l'agent seul ; le matin, la panne ; le fil remonté jusqu'à main. */
  plans['La nuit où tout a cassé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), hx = tel ? 356 : 760, px = tel ? 356 : 760;
    const posteRobot = R(-92, -76, 184, 14, '#7a4a2a', `rx="4" ${ct(3)}`) + R(-80, -62, 12, 62, '#5a341c', ct(2.5)) + R(68, -62, 12, 62, '#5a341c', ct(2.5)) + G(22, -122, R(-58, -40, 116, 76, '#071a1c', `rx="8" stroke="${CY}" stroke-width="3"`) + mono(-46, -12, '> build', 22, CY, { a: 'start' }) + `<g data-amb="flick" data-m="1" data-p="1">${R(-46, 4, 60, 7, '#9dffe0')}</g>` + R(-8, 36, 16, 10, '#8690bd'));
    const chaise = R(-26, -46, 52, 10, '#5a5f97', `rx="4" ${ct(2.5)}`) + R(16, -104, 12, 66, '#5a5f97', `rx="4" ${ct(2.5)}`) + L('M-20-36v36M20-36v36', '#8690bd', 5);
    return {
      html: `<g data-id="matin" opacity="0">${R(-10, -10, W + 20, sol - 2, U('matin'))}</g>`
        + temps(0, k.albert - 0.3, G(tel ? 240 : 600, sol - 4, K(0, 0, tel ? 1 : 1.08, hotel('h'))))
        + temps(k.nuit, k.matin - 0.2, G(tel ? 120 : 190, sol, qui(0, 0, tel ? 150 : 172, k.nuit, 'robot') + G(tel ? 20 : 40, 0, K(0, 0, tel ? 0.9 : 1, posteRobot))))
        + IN(tel ? 240 : 260, tel ? 128 : 112, k.nuit, chip('Chaque nuit', VI, 24), 'pop', { z: k.personne - 0.2 })
        + IN(tel ? 240 : 260, tel ? 190 : 176, k.code, chip(tel ? 'Claude Code met à jour|le site de réservation' : 'Claude Code met à jour le site', CY, 22), 'pop', { z: k.matin - 0.2 })
        + IN(tel ? 408 : 410, sol, k.personne, chaise, 'rise', { z: k.matin - 0.2 }) + IN(tel ? 240 : 260, tel ? 128 : 112, k.personne, chip('Personne devant l’écran', RG, 22), 'stamp', { z: k.matin - 0.2 })
        + IN(tel ? 240 : 270, tel ? 150 : 150, k.panne, chip('Site en panne', RG, tel ? 40 : 50, { f: '#ffd0d6' }), 'stamp', { z: k.albert - 0.3 })
        /* Albert remonte le fil */
        + temps(k.albert - 0.3, k.pourtant - 0.3, IN(px, sol, k.albert, K(0, 0, 1, portail(RG)), 'rise') + IN(W / 2, tel ? 120 : 108, k.albert, chip('Albert remonte le fil', AM, 24), 'pop')
          + `<g data-id="agent" opacity="0">${K(0, 0, tel ? 0.8 : 1, auto('git push', { s: RG, c: 'rouge' }))}</g>`
          + IN(tel ? 240 : 500, tel ? 210 : 190, k.main, chip('main : la production', RG, 26), 'stamp') + qui(tel ? 100 : 150, sol, tel ? 160 : 190, k.albert, 'albert'))
        /* La consigne */
        + temps(k.pourtant - 0.3, null, IN(tel ? 240 : 680, tel ? 236 : 220, k.pourtant, G(0, 0, feuille(tel ? 380 : 430, tel ? 220 : 240)) + mono(0, tel ? -70 : -76, 'consignes', 24, '#8a6a4a') + lignesF(tel ? 300 : 340, 48, 3)
          + temps(k.pourtant + 1.4, null, T(0, -20, 'NE JAMAIS', { s: tel ? 48 : 56, f: '#b8163c', w: 900 }) + T(0, 26, 'toucher à main', { s: tel ? 34 : 38, f: '#b8163c', w: 900 })), 'drop')
          + qui(tel ? 150 : 200, sol, tel ? 180 : 220, k.pourtant, 'albert')
          + IN(tel ? 180 : 232, sol - (tel ? 196 : 240), k.dit, bulle(tel ? 'Je l’avais mis|en majuscules !' : 'Je l’avais mis en majuscules !', 'g', 22), 'pop', { z: k.quoi - 0.1 })
          + IN(tel ? 180 : 232, sol - (tel ? 196 : 240), k.quoi, bulle('Pourquoi il l’a|fait quand même ?', 'g', 22, RG), 'pop')
          + IN(tel ? 380 : 800, sol - (tel ? 60 : 30), k.quoi + 0.2, T(0, 0, '?', { s: 150, f: AM, w: 900 }), 'stamp')),
      tick(t, $) {
        const m = $('matin'); if (m) m.style.opacity = pr(t, k.matin - 0.3, 1.2, E.io) * (1 - pr(t, k.albert - 0.4, 0.8));
        eteint($, 'h', t > k.panne - 0.2);
        const p = pr(t, k.envoye, k.main - k.envoye + 0.9, E.io); const a = poser($, 'agent', lerp(-130, px - (tel ? 40 : 10), p), sol + 22); if (a) a.style.opacity = t > k.envoye - 0.1 && t < k.pourtant - 0.3 ? 1 : 0;
      },
    };
  };

  /* 2. Le chantier, la boucle de l'ouvrier, et le panneau CLAUDE.md. */
  plans['Le panneau'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const cone = F('M-22 0L-6-58H6L22 0Z', '#ff8a2a', ct(3)) + F('M-13-30h26l4 14h-34z', '#fff3dc') + R(-30, -4, 60, 10, '#c9571a', `rx="4" ${ct(3)}`);
    const grue = L('M0 0V-300M0-300H190M0-340L190-300M0-340L-60-300H0M0-300V-340', AM, 9) + L('M160-300V-220', '#c9bff0', 3) + R(135, -220, 50, 40, U('carton'), ct(3));
    const casque = F('M-36 0a36 34 0 0 1 72 0z', AM, ct(3.5)) + R(-44, -4, 88, 12, AM, `rx="6" ${ct(3)}`) + R(-6, -36, 12, 34, '#ffe27a', ct(2));
    const boucle = tel ? [[240, 196], [380, 360], [100, 360]] : [[480, 140], [690, 340], [270, 340]];
    const etapes = [['choisit', '1. Il choisit', CY], ['demande', '2. Il demande', AM], ['regarde', '3. Il regarde', VI]];
    const arc = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, c = tel ? [240, 300] : [480, 270]; return `M${a[0]} ${a[1]}Q${mx + (mx - c[0]) * 0.7} ${my + (my - c[1]) * 0.7} ${b[0]} ${b[1]}`; };
    const pan = (cx) => panneau(tel ? 'CASQUE|OBLIGATOIRE' : 'CASQUE OBLIGATOIRE', { s: 30, hp: tel ? 150 : 120 });
    const bx = tel ? 240 : 560, md = (w) => ombre(80) + R(-8, -150, 16, 150, U('acier'), ct(3)) + G(0, -226, feuille(w, 170) + mono(0, -34, 'CLAUDE.md', 36, '#6a1030', { w: 900 }) + lignesF(w - 60, -8, 4));
    return {
      html: temps(0, k.notes - 0.3, G(tel ? 40 : 52, sol, K(0, 0, tel ? 0.75 : 1, grue)) + IN(tel ? 36 : 112, sol, k.chantier, cone, 'drop') + IN(tel ? 448 : 880, sol, k.chantier + 0.3, cone, 'drop'))
        + temps(k.chantier, k.entree - 0.3, many(3, (i) => DRAW(arc(boucle[i], boucle[(i + 1) % 3]), WH, 5, k[etapes[i][0]] + 0.4, 0.8, 'opacity=".5"'))
          + IN(W / 2, tel ? 118 : 208, k.ouvrier, chip(tel ? 'Claude, un ouvrier|rapide et doué' : 'Claude, un ouvrier|rapide et doué', AM, 22), 'pop', { z: k.choisit })
          + etapes.map(([c, txt, col], i) => IN(boucle[i][0], boucle[i][1], k[c], chip(txt, col, 24, { fond: NAVY }), 'pop')).join('')
          + `<g data-id="ouvrier">${ombre(34)}${perso('robot', tel ? 130 : 150)}${G(0, tel ? -122 : -140, K(0, 0, tel ? 0.7 : 0.8, casque))}</g>`
          + IN(W / 2, tel ? 690 : 500, k.recommence, chip('… et il recommence', CY, 22), 'rise'))
        + temps(k.entree - 0.3, k.md - 0.2, IN(bx, sol, k.entree, pan(), 'drop') + IN(tel ? 240 : 560, tel ? 190 : 120, k.casque, K(0, 0, 1.6, casque), 'stamp') + IN(W / 2, tel ? 110 : 112, k.entree, chip('À l’entrée', MUT, 22), 'pop', { z: k.casque - 0.2 }))
        + temps(k.md - 0.2, k.notes - 0.3, IN(bx + (tel ? 0 : 60), sol, k.md, md(tel ? 280 : 300), 'leve')
          + IN(tel ? 240 : 250, tel ? 116 : 110, k.md + 0.3, chip(tel ? 'Le fichier de consignes' : 'Le fichier de consignes', CY, 23), 'pop', { z: k.suit - 0.2 })
          + IN(tel ? 240 : 250, tel ? 174 : 168, k.session, chip('Lu à chaque session', CY, 23), 'pop', { z: k.suit - 0.2 })
          + `<g data-id="passant" opacity="0">${ombre(32)}${perso('robot', tel ? 120 : 140)}${G(0, tel ? -112 : -130, K(0, 0, 0.72, casque))}</g>`
          + IN(tel ? 240 : 250, tel ? 130 : 130, k.suit, chip('La plupart du temps, il le suit', VE, 22), 'pop', { z: k.arrete - 0.2 })
          + `<g data-id="fou" opacity="0">${K(0, 0, tel ? 0.85 : 1, auto('rm -rf', { s: RG, c: 'rouge' }))}</g>`
          + IN(tel ? 240 : 260, tel ? 130 : 130, k.arrete, chip(tel ? 'Un panneau n’a jamais|arrêté personne' : 'Un panneau n’a jamais arrêté personne', RG, 23), 'stamp', { z: k.habitudes - 0.2 })
          + IN(tel ? 128 : 160, tel ? 130 : 170, k.habitudes, ok(34) + G(0, 66, chip('Les habitudes', VE, 20)), 'stamp')
          + IN(tel ? 358 : 350, tel ? 130 : 170, k.interdit, ko(34) + G(0, 66, chip('Une interdiction', RG, 20)), 'stamp'))
        + temps(k.notes - 0.3, null, IN(tel ? 110 : 190, sol, k.notes, ombre(40) + perso('robot', tel ? 150 : 190), 'rise')
          + IN(tel ? 190 : 300, sol - (tel ? 100 : 130), k.notes + 0.4, K(0, 0, 0.9, feuille(90, 110) + lignesF(60, -34, 4, VI)), 'pop')
          + IN(tel ? 240 : 450, tel ? 150 : 130, k.memory - 0.2, terme('auto memory', 'ses propres notes', VI, tel ? 340 : 360), 'stamp')
          + IN(tel ? 150 : 520, tel ? 350 : sol, k.machine, G(0, tel ? 40 : -20, R(-92, -124, 184, 118, '#0a0712', `rx="12" stroke="#8690bd" stroke-width="6"`) + F('M-112-6H112L100 12H-100Z', U('acier'), ct(3)) + G(0, -66, K(0, 0, 0.7, feuille(100, 110) + lignesF(68, -34, 4, VI))) + G(0, 38, chip('Sur ta machine', CY, 21))), 'pop')
          + qui(tel ? 330 : 750, sol, tel ? 130 : 166, k.collegues - 0.3, 'employe') + qui(tel ? 420 : 860, sol, tel ? 130 : 166, k.collegues - 0.1, 'employe')
          + IN(tel ? 372 : 790, sol - (tel ? 168 : 214), k.collegues + 0.4, chip(tel ? 'Tes collègues|ne les voient pas' : 'Tes collègues ne les voient pas', RG, 20), 'stamp')),
      tick(t, $) {
        const o = $('ouvrier'); if (o) { const pts = boucle.map(([x, y]) => [x, y + (tel ? 158 : 118)]); const seq = [k.choisit, k.demande, k.regarde, k.recommence]; let x = tel ? 240 : 480, y = tel ? 598 : sol; const cible = (i) => [pts[i % 3][0], Math.min(sol, pts[i % 3][1])]; seq.forEach((a, i) => { const p = pr(t, a - 0.5, 0.8, E.io), c = cible(i); x = lerp(x, c[0], p); y = lerp(y, c[1], p); }); if (!tel && y < 300) y = 240; poser($, 'ouvrier', x, tel ? sol - Math.abs(Math.sin(t * 4)) * 4 : y - Math.abs(Math.sin(t * 4)) * 4); if (tel) poser($, 'ouvrier', x, sol - Math.abs(Math.sin(t * 4)) * 4); }
        const q = $('passant'); if (q) { const p = pr(t, k.suit - 0.4, 2.2, E.io); poser($, 'passant', lerp(-60, tel ? 70 : 380, p), sol - Math.abs(Math.sin(p * 18)) * 6); q.style.opacity = t > k.suit - 0.4 && t < k.arrete - 0.2 ? 1 : 0; }
        const f = $('fou'); if (f) { const p = pr(t, k.arrete - 0.2, 1.4, E.lin); poser($, 'fou', lerp(-160, W + 180, p), sol + 30); f.style.opacity = p > 0 && p < 1 ? 1 : 0; }
      },
    };
  };

  /* 3. Les trois listes du gardien : il lit dans l'ordre et s'arrête à la première qui répond. */
  plans['Le gardien et ses trois listes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const L3 = [['deny', 'interdit', k.deny], ['ask', 'demande d’abord', k.ask], ['allow', 'tu peux passer', k.allow]];
    const bw = tel ? 452 : 520, bx = tel ? 240 : 320, by = (i) => (tel ? 150 + i * 104 : 124 + i * 104);
    const liste = ([nom, sens, a], i) => IN(bx, by(i), Math.min(a, k.trois - 0.2 + i * 0.25), R(-bw / 2, -46, bw, 92, NAVY, `rx="18" stroke="${COUL[nom]}" stroke-width="4"`) + G(-bw / 2 + 48, 0, feu(nom, 25)) + mono(-bw / 2 + 90, 4, nom, 34, COUL[nom], { a: 'start', w: 900 })
      + temps(a, k.aws - 0.2, T(-bw / 2 + 90, 32, sens, { s: 20, f: CR, a: 'start' })), 'gauche');
    const regle = (i, txt, a, o = '') => IN(bx + 80, by(i), a, chip(txt, COUL[i ? 'allow' : 'deny'], tel ? 22 : 24, { mono: true, l: tel ? 220 : 290 }) + o, 'pop');
    return {
      html: temps(0, k.premiere + 1.3, '') + L3.map(liste).join('')
        + `<g data-id="lecture" opacity="0">${F('M-26-16L4 0-26 16Z', '#fff', ct(3))}</g>`
        + regle(0, 'Bash(aws *)', k.aws) + regle(2, 'Bash(aws s3 ls)', k.sauf)
        + IN(tel ? 390 : 846, sol, k.empecher, K(0, 0, tel ? 0.72 : 0.92, guerite()), 'rise')
        + IN(tel ? 290 : 690, sol, k.empecher + 0.3, gardien(tel ? 130 : 170), 'rise', { z: k.aws - 0.4 })
        + IN(tel ? 240 : 760, tel ? 462 : 140, k.empecher, chip('Pour empêcher :|un gardien', AM, 22), 'pop', { z: k.ordre - 0.2 })
        + IN(tel ? 240 : 760, tel ? 462 : 140, k.ordre - 0.2, chip('Toujours dans cet ordre', WH, tel ? 21 : 23), 'pop', { z: k.premiere - 0.1 })
        + IN(tel ? 240 : 760, tel ? 462 : 140, k.premiere, chip('La première qui répond', AM, tel ? 21 : 23), 'pop', { z: k.aws - 0.2 })
        /* Albert écrit son exception */
        + qui(tel ? 80 : 664, sol, tel ? 140 : 180, k.aws - 0.4, 'albert', { z: k.bloquee - 0.3 })
        + IN(tel ? 110 : 684, sol - (tel ? 148 : 190), k.aws, bulle('J’interdis tout AWS…', 'g', 21), 'pop', { z: k.sauf - 0.2 })
        + IN(tel ? 110 : 684, sol - (tel ? 148 : 190), k.sauf, bulle(tel ? '… sauf lister|des fichiers' : '… sauf lister|des fichiers', 'g', 21), 'pop', { z: k.bloquee - 0.3 })
        /* La petite commande, bloquée */
        + temps(k.bloquee - 0.5, k.precise - 0.3, `<g data-id="cmd">${K(0, 0, tel ? 0.95 : 0.92, auto('aws s3 ls'))}</g>` + G(tel ? 332 : 680, sol + 2, K(0, 0, tel ? 0.8 : 1, barriere(150, 'bar'))))
        + IN(bx - bw / 2 + (tel ? 70 : 100), by(0) - 42, k.stop, chip('STOP ICI', RG, 22), 'stamp')
        + IN(tel ? 340 : 700, by(2) + (tel ? 48 : 0), k.jamais, chip('jamais lue', MUT, 22), 'stamp')
        + IN(tel ? 240 : 690, tel ? 462 : 236, k.bloquee + 0.3, chip('Bloquée', RG, 30), 'stamp', { z: k.precise - 0.3 })
        + temps(k.precise - 0.3, null, IN(tel ? 240 : 780, tel ? 508 : 150, k.precise, chip('La plus précise', MUT, 24) + L(`M-96 0H96`, RG, 6), 'pop') + IN(tel ? 240 : 780, tel ? 580 : 240, k.gagne, tableau(tel ? 400 : 300, tel ? 84 : 110, AM) + T(0, tel ? 9 : -8, tel ? 'La première liste gagne' : 'La première|liste gagne', { s: tel ? 26 : 30, f: AM, max: tel ? 370 : 270 }), 'stamp')),
      tick(t, $) {
        const l = $('lecture'); if (l) { let y = by(0); const p1 = pr(t, k.ordre - 0.1, 0.5, E.io), p2 = pr(t, k.ordre + 0.6, 0.5, E.io); y = lerp(lerp(by(0), by(1), p1), by(2), p2); const q = pr(t, k.premiere, 0.5, E.io); y = lerp(y, by(0), q); poser($, 'lecture', bx - bw / 2 - (tel ? -2 : 14), y); l.style.opacity = t > k.ordre - 0.3 && (t < k.aws - 0.2 || t > k.stop - 1) ? 1 : 0; }
        const p = pr(t, k.bloquee - 0.5, 1.1, E.out); poser($, 'cmd', lerp(-160, tel ? 110 : 420, p), sol + 40 + (t > k.bloquee + 0.5 ? 0 : Math.sin(t * 20)));
      },
    };
  };

  /* 4. Les settings : trois étages ; une valeur simple, le plus haut gagne ; les listes s'additionnent. */
  plans['Qui écrit les listes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const et = [['L’organisation', 'juge', k.orga, RG], ['L’équipe', 'employe', k.equipe, VI], ['Toi', 'albert', k.toi, CY]];
    const ey = (i) => (tel ? 214 + i * 128 : 172 + i * 124), ew = tel ? 236 : 300, ex = tel ? 128 : 170;
    const etage = ([nom, who, a, c], i) => IN(ex + i * (tel ? 6 : 16), ey(i), a, R(-ew / 2, -52, ew, 104, NAVY, `rx="16" stroke="${c}" stroke-width="4"`) + G(-ew / 2 + 38, 46, perso(who, 92)) + T(26, -14, nom, { s: tel ? 21 : 26, f: '#fff', max: ew - 90 }), 'gauche');
    const val = (i, txt) => IN(ex + i * (tel ? 6 : 16) + 28, ey(i) + 24, k.modele + i * 0.15, chip(txt, [RG, VI, CY][i], 19, { mono: true }), 'pop', { z: k.additionnent - 0.4 });
    const pile = tel ? [374, 330] : [640, 300];
    const regle = (id, txt, c) => `<g data-id="${id}" opacity="0">${chip(txt, c, 19, { mono: true, l: tel ? 178 : 240 })}</g>`;
    return {
      html: et.map(etage).join('') + IN(tel ? 380 : 650, tel ? 120 : 120, k.qui, chip('Qui les écrit ?', AM, 24), 'pop', { z: k.settings - 0.2 })
        + IN(tel ? 374 : 690, tel ? 140 : 140, k.settings - 0.2, terme('Settings', 'les réglages', AM, tel ? 200 : 300), 'stamp', { z: k.simple - 0.2 })
        + val(0, 'model: A') + val(1, 'model: B') + val(2, 'model: C')
        + IN(tel ? 364 : 660, tel ? 140 : 140, k.simple, chip(tel ? 'Réglage|simple' : 'Un réglage simple', WH, 22), 'pop', { z: k.haut - 0.2 })
        + IN(tel ? 364 : 660, tel ? 140 : 150, k.haut, chip(tel ? 'Le plus haut|gagne' : 'Le plus haut placé gagne', AM, 22), 'stamp', { z: k.additionnent - 0.4 })
        + IN(ex + ew / 2 - 6, ey(0) - 46, k.haut, F('M-30 14L-34-22-14-6 0-30 14-6 34-22 30 14Z', AM, ct(3.5)), 'drop', { z: k.additionnent - 0.4 })
        + temps(k.additionnent - 0.4, null, IN(pile[0], tel ? 150 : 110, k.additionnent, chip(tel ? 'Les listes|s’additionnent' : 'Les listes s’additionnent', VE, 23), 'stamp')
          + IN(pile[0], tel ? 370 : 310, k.additionnent - 0.2, tableau(tel ? 204 : 290, tel ? 330 : 300) + mono(0, tel ? -126 : -108, 'permissions', 24, CR), 'pop')
          + regle('r0', 'deny curl', RG) + regle('r1', 'deny git push', RG) + regle('r2', 'allow git push', VE)
          + IN(pile[0], tel ? 524 : 466, k.reste, chip('Reste interdite', RG, tel ? 22 : 28), 'stamp')
          + `<g data-id="gomme" opacity="0">${R(-34, -18, 68, 36, '#ff9ab0', `rx="8" ${ct(3.5)}`)}${R(-34, -18, 24, 36, '#7c9cff', `rx="8" ${ct(3)}`)}</g>`
          + IN(tel ? 240 : 860, tel ? 680 : 300, k.rayer, tel ? chip('On ne raye pas un deny', AM, 21) : chip('On ne raye|pas un deny', AM, 22), 'pop')),
      tick(t, $) {
        const y0 = tel ? 300 : 248, dy = tel ? 62 : 58;
        const arr = (id, a, src, j, o = 1) => { const p = pr(t, a - 0.2, 0.8, E.io), g = poser($, id, lerp(ex + 60, pile[0], p), lerp(ey(src), y0 + j * dy, p) - Math.sin(p * Math.PI) * 50); if (g) g.style.opacity = t > a - 0.2 ? o : 0; };
        arr('r0', k.additionnent + 0.2, 0, 0); arr('r1', k.interdit, 1, 1); arr('r2', k.autoriser + 0.2, 2, 2, t > k.reste ? 0.45 : 1);
        const g = $('gomme'); if (g) { const p = pr(t, k.rayer - 0.2, 0.6, E.io), r = pr(t, k.rayer + 0.5, 0.5, E.out); poser($, 'gomme', pile[0] + lerp(130, 40, p) + r * 80 + Math.sin(t * 22) * 4 * (p > 0.9 && r < 0.2 ? 1 : 0), y0 + dy + r * -50, r * 60); g.style.opacity = t > k.rayer - 0.2 ? 1 - cl((t - k.rayer - 1.3) / 0.4) : 0; }
      },
    };
  };

  /* 5. L'humeur du gardien : un sélecteur à quatre crans, et ce qu'il fait à chaque cran. */
  plans['L’humeur du gardien'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const modes = [['default', CY, k.default], ['acceptEdits', '#ff8fd0', k.edits], ['plan', VI, k.plan], ['auto', AM, k.auto]];
    const pos = (i) => (tel ? [126 + (i % 2) * 228, 130 + Math.floor(i / 2) * 62] : [138 + i * 228, 112]);
    const crans = modes.map(([nom, c, a], i) => { const [x, y] = pos(i); return IN(x, y, Math.min(a, k.mode + i * 0.2), R(-104, -25, 208, 50, '#0d0a22', `rx="25" stroke="#5a5f97" stroke-width="3"`) + mono(0, 8, nom, 24, MUT) + temps(a, i < 3 ? modes[i + 1][2] : k.depart - 0.3, R(-104, -25, 208, 50, c, `rx="25" ${ct(3)}`) + mono(0, 8, nom, 24, '#14092e', { w: 900 })), 'pop'); }).join('');
    const sc = (i, corps) => temps(modes[i][2] - 0.1, i < 3 ? modes[i + 1][2] - 0.2 : k.depart - 0.3, corps);
    const cx = tel ? 300 : 620, cy = tel ? 420 : 300, dis = (txt, c) => IN(W / 2 + (tel ? 0 : 60), tel ? 270 : 188, 0, '', 'fade') + G(W / 2 + (tel ? 0 : 60), tel ? 268 : 186, chip(txt, c, tel ? 22 : 24));
    const tel_ = R(-40, -66, 80, 132, '#0a0712', `rx="16" stroke="${CY}" stroke-width="5"`) + R(-30, -48, 60, 86, U('vitre'), 'rx="4"') + T(0, 4, '?', { s: 52, f: AM, w: 900 }) + C(0, 52, 7, CY);
    const fichier = (c) => feuille(150, 180) + lignesF(106, -56, 6) + G(46, 50, R(-10, -70, 20, 82, c, `${ct(3)} rx="4" transform="rotate(38)"`));
    const plan_ = R(-120, -86, 240, 172, '#1d3f8c', `rx="10" stroke="${WH}" stroke-width="4"`) + L('M-96-50H96M-96-10H30M-96 30H60M-56-70V70M40-70V70', '#a8c8ff', 2, 'opacity=".4"') + [0, 1, 2].map((i) => T(-96, -32 + i * 40, `${i + 1}.`, { s: 24, f: '#fff', a: 'start' }) + R(-60, -46 + i * 40, 110 - i * 18, 9, '#fff', 'rx="4"')).join('');
    const juge = ombre(40) + perso('juge', tel ? 160 : 190);
    return {
      html: crans + temps(0, k.default - 0.2, IN(tel ? 240 : 480, sol, k.aucune, K(0, 0, 1, gardien(tel ? 190 : 220)), 'rise') + IN(tel ? 240 : 480, tel ? 300 : 190, k.aucune, chip('Aucune liste ne répond ?', AM, 25), 'pop', { z: k.humeur }) + IN(tel ? 240 : 480, tel ? 300 : 190, k.humeur, terme('Permission mode', 'l’humeur du gardien', AM, tel ? 400 : 440), 'stamp'))
        + temps(k.default - 0.2, k.depart - 0.3, IN(tel ? 100 : 250, sol, k.default - 0.2, K(0, 0, 1, gardien(tel ? 170 : 200)), 'rise'))
        + sc(0, IN(cx, cy, k.appelle - 0.4, AMB('sway', 10, 0.5, tel_), 'pop') + G(W / 2 + (tel ? 0 : 60), tel ? 268 : 186, chip('Il t’appelle à chaque fois', CY, tel ? 22 : 24)) + IN(tel ? 400 : 780, sol, k.appelle, ombre(36) + perso('albert', tel ? 140 : 180), 'rise'))
        + sc(1, IN(cx, cy, k.edits, fichier('#ff8fd0'), 'pop') + G(W / 2 + (tel ? 0 : 60), tel ? 268 : 186, chip('Il laisse modifier les fichiers', '#ff8fd0', tel ? 22 : 24)) + IN(tel ? 400 : 780, sol, k.relis - 0.5, ombre(36) + perso('albert', tel ? 140 : 180), 'droite') + IN(tel ? 240 : 780, tel ? 540 : 200, k.relis, chip('Tu relis après', VE, 22), 'stamp'))
        + sc(2, IN(cx + (tel ? -10 : 40), cy, k.plan + 0.2, plan_, 'leve') + IN(W / 2 + (tel ? 0 : 60), tel ? 268 : 186, k.montre - 0.2, chip('Montre-moi d’abord', VI, 26), 'pop') + IN(cx + (tel ? 40 : 180), cy + (tel ? 150 : 100), k.montre + 0.6, chip('Rien n’est modifié', WH, 20), 'stamp'))
        + sc(3, IN(cx + (tel ? 30 : 80), sol, k.juge - 0.4, juge, 'droite') + G(W / 2 + (tel ? 0 : 60), tel ? 268 : 186, chip(tel ? 'Un second modèle juge' : 'Un second modèle juge à ta place', AM, tel ? 22 : 24)) + IN(tel ? 240 : 520, tel ? 540 : 300, k.risque, chip('Risque réduit', VE, 24), 'pop') + IN(tel ? 240 : 520, tel ? 598 : 364, k.risque + 1, chip('Pas supprimé', RG, 24), 'stamp'))
        + temps(k.depart - 0.3, null, IN(W / 2, tel ? 340 : 270, k.depart, terminal(tel ? 440 : 700, 180) + mono(tel ? -200 : -320, -14, '$ claude -p', 24, '#9dffe0', { a: 'start' }) + temps(k.script - 0.4, null, mono(tel ? -200 : -320, 38, '--permission-mode dontAsk', tel ? 22 : 28, AM, { a: 'start', w: 900 })), 'rise')
          + IN(W / 2, tel ? 506 : 420, k.depart + 0.5, chip(tel ? 'Le départ change selon|l’endroit et la version' : 'Le mode de départ change selon l’endroit et la version', CY, 22), 'pop')
          + IN(W / 2, tel ? 580 : 490, k.script, chip('Dans un script : écris-le', VE, 24), 'stamp')),
    };
  };

  /* 6. dontAsk refuse ; bypassPermissions ouvre presque tout : c'est la panne. */
  plans['Deux noms qui trompent'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const p1 = tel ? [240, 178] : [240, 170], p2 = tel ? [240, 300] : [720, 170];
    const nom = (t, c) => tableau(tel ? 420 : 430, 96, c) + mono(0, 12, t, tel ? 34 : 36, c, { w: 900, max: tel ? 390 : 400 });
    const dossier = F('M-76-56h52l14 16h86v96H-76z', U('jaune'), ct(3.5)) + R(-62, -24, 124, 12, '#fff3dc', ct(2)) + T(0, 34, 'Le dossier', { s: 20, f: '#4a2c06' });
    return {
      html: temps(0, k.dontask - 0.3, IN(p1[0], p1[1] + 40, k.deux, nom('???', MUT), 'gauche') + IN(p2[0], p2[1] + 40, k.deux + 0.4, nom('???', MUT), 'droite') + IN(W / 2, tel ? 460 : 340, k.trompent, chip('Des noms qui trompent', AM, 26), 'stamp'))
        /* dontAsk */
        + temps(k.dontask - 0.3, k.bypass - 0.3, IN(W / 2, tel ? 130 : 110, k.dontask, nom('dontAsk', RG), 'stamp')
          + temps(k.dontask, k.inverse - 0.1, IN(W / 2, tel ? 250 : 220, k.dontask + 0.4, chip(tel ? '« Vas-y, fais ! »  ?' : '« Vas-y, fais ! »  ?', VE, 30), 'pop'))
          + IN(W / 2, tel ? 250 : 210, k.inverse, chip(tel ? 'Ne me demande pas,|refuse' : 'Ne me demande pas, refuse', RG, 30), 'stamp')
          + IN(tel ? 130 : 260, sol, k.dontask + 0.2, gardien(tel ? 150 : 180), 'rise') + IN(tel ? 390 : 780, sol, k.inverse, K(0, 0, tel ? 0.8 : 1, barriere(140)), 'rise')
          + IN(tel ? 130 : 470, tel ? 380 : 350, k.dossier, K(0, 0, 1, dossier), 'pop') + IN(tel ? 344 : 660, tel ? 380 : 320, k.prevu, K(0, 0, tel ? 0.9 : 1, feuille(170, 150) + T(0, -40, 'Prévu d’avance', { s: 20, f: '#1d6a44' }) + [0, 1, 2].map((i) => G(-52, -6 + i * 30, ok(11)) + R(-32, -11 + i * 30, 90, 9, '#c9b59a', 'rx="4"')).join('')), 'pop')
          + IN(tel ? 240 : 565, tel ? 490 : 446, k.prevu + 0.5, chip('Rien d’autre', AM, 22), 'stamp'))
        /* bypassPermissions */
        + temps(k.bypass - 0.3, k.meme - 0.3, IN(W / 2, tel ? 130 : 110, k.bypass, nom('bypassPermissions', AM), 'stamp')
          + IN(tel ? 350 : 730, sol - 4, k.bypass, K(0, 0, tel ? 0.82 : 0.95, hotel('h2')), 'rise')
          + IN(tel ? 226 : 430, sol + 2, k.bypass + 0.1, K(0, 0, tel ? 0.75 : 1, barriere(140, 'bar2')), 'rise')
          + IN(W / 2 - (tel ? 0 : 60), tel ? 222 : 206, k.bypass + 0.8, chip('Ouvre presque tout', AM, 24), 'pop', { z: k.panne - 0.2 })
          + IN(W / 2 - (tel ? 0 : 60), tel ? 222 : 206, k.panne, chip('Voilà notre panne !', RG, 28), 'stamp', { z: k.refusee - 0.2 })
          + IN(tel ? 240 : 200, tel ? 222 : 192, k.refusee, chip('npm install : refusé', RG, 22, { mono: true }), 'pop', { z: k.ah - 0.2 })
          + IN(tel ? 240 : 230, tel ? 284 : 238, k.active, chip(tel ? 'Mode activé pour|que ça passe' : 'Mode activé pour que ça passe', AM, 22), 'stamp', { z: k.aussi - 0.1 })
          + qui(tel ? 80 : 130, sol, tel ? 150 : 190, k.refusee - 0.2, 'albert') + IN(tel ? 100 : 156, sol - (tel ? 160 : 200), k.ah, bulle('Ah, c’est passé.', 'g', 22, VE), 'pop', { z: k.aussi - 0.1 })
          + `<g data-id="inst" opacity="0">${K(0, 0, tel ? 0.95 : 0.9, auto('npm install'))}</g>`
          + IN(tel ? 240 : 330, tel ? 240 : 240, k.aussi, chip('Main aussi.', RG, tel ? 36 : 44), 'stamp')
          + `<g data-id="push" opacity="0">${K(0, 0, tel ? 0.95 : 0.9, auto('git push main', { s: RG, c: 'rouge' }))}</g>`)
        /* deny aurait bloqué */
        + temps(k.meme - 0.3, null, IN(tel ? 240 : 300, tel ? 150 : 130, k.meme, tableau(tel ? 420 : 430, 110, RG) + G(tel ? -150 : -160, 0, feu('deny', 26)) + mono(36, -8, 'deny', 34, RG, { w: 900 }) + mono(36, 30, 'git push *', 24, CR), 'drop')
          + IN(tel ? 250 : 520, sol + 2, k.meme - 0.3, barriere(tel ? 120 : 170), 'rise') + `<g data-id="push2">${K(0, 0, tel ? 0.92 : 0.9, auto('git push main', { s: RG, c: 'rouge' }))}</g>`
          + IN(tel ? 240 : 300, tel ? 246 : 226, k.bloque, chip('Même ici, il bloque', VE, 24), 'stamp')
          + IN(tel ? 374 : 780, sol, k.panneau - 1.2, panneau(tel ? 'Ne jamais|toucher à main' : 'Ne jamais|toucher à main', { s: tel ? 19 : 24, hp: tel ? 110 : 120 }), 'drop') + IN(tel ? 240 : 780, tel ? 340 : 174, k.panneau, chip('Il n’y avait qu’un panneau', AM, tel ? 22 : 24), 'stamp')),
      tick(t, $) {
        leve($, 'bar2', 78 * pr(t, k.bypass + 0.4, 0.7, E.back));
        eteint($, 'h2', t > k.aussi + 0.6);
        const i = $('inst'); if (i) { const p = pr(t, k.ah - 1.1, 1.6, E.io); poser($, 'inst', lerp(-150, tel ? 520 : 720, p), sol + 36); i.style.opacity = t > k.ah - 1.1 && t < k.aussi - 0.1 ? 1 : 0; }
        const a = $('push'); if (a) { const p = pr(t, k.aussi - 0.2, 1.1, E.in); poser($, 'push', lerp(-150, tel ? 330 : 700, p), sol + 36); a.style.opacity = t > k.aussi - 0.2 ? 1 : 0; }
        poser($, 'push2', lerp(-160, tel ? 80 : 240, pr(t, k.meme + 0.4, 1.6, E.out)), sol + 40);
      },
    };
  };

  /* 7. Le portique : avant le geste il arrête, après il constate ; il doit répondre 2. */
  plans['Le portique'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const portique = (txt, c, w = 220, h = 250) => ombre(w * 0.5) + [-w / 2, w / 2 - 16].map((x) => R(x, -h, 16, h, U('acier'), ct(3)) + many(Math.floor(h / 40), (i) => L(`M${x + 2} ${-h + 16 + i * 40}l12 20`, '#2a2d55', 2.5))).join('') + R(-w / 2 - 12, -h - 40, w + 24, 46, '#0d0a22', `rx="10" stroke="${c}" stroke-width="4"`) + mono(0, -h - 9, txt, 25, c, { w: 900, max: w + 4 }) + AMB('flick', 0.8, 1.7, C(-w / 2 - 2, -h - 52, 9, c, ct(2)) + C(w / 2 + 2, -h - 52, 9, c, ct(2)));
    const mur = (peint) => ombre(44) + R(-40, -170, 80, 170, '#b8a8d8', ct(4)) + L('M-40-136H40M-40-102H40M-40-68H40M-40-34H40M0-170v34M-18-136v34M18-102v34M-18-68v34M18-34v34', '#7a6aa0', 2) + (peint ? R(-40, -170, 80, 170, '#ff8a5a', `opacity=".92" ${ct(4)}`) : '');
    const mx = tel ? 240 : 480, a = tel ? 100 : 250, b = tel ? 380 : 720;
    return {
      html: temps(0, k.avant - 0.3, IN(mx, sol, k.portique - 0.4, K(0, 0, 1, portique('hook', VI, tel ? 260 : 320, 240)), 'drop') + G(mx, sol - 258, temps(k.hook, null, '')) + IN(tel ? 78 : 170, sol, k.controle - 0.6, ombre(36) + perso('albert', tel ? 140 : 180), 'rise')
          + IN(W / 2, tel ? 140 : 110, k.controle, chip(tel ? 'Un contrôle|sur mesure' : 'Un contrôle sur mesure', CY, 24), 'pop', { z: k.hook - 0.2 })
          + IN(W / 2, tel ? 150 : 116, k.hook, terme('Hook', 'ton code, dans la boucle', VI, tel ? 340 : 380), 'stamp')
          + `<g data-id="v1">${K(0, 0, tel ? 0.95 : 0.95, auto('Edit'))}</g>` + `<g data-id="v2">${K(0, 0, tel ? 0.95 : 0.95, auto('Bash'))}</g>`
          + IN(W / 2, tel ? 690 : 506, k.passage, chip(tel ? 'À chaque passage' : 'À chaque passage, que Claude y pense ou non', AM, 22), 'rise'))
        + temps(k.avant - 0.3, k.detail - 0.3, IN(mx, sol, k.avant - 0.2, mur(false), 'rise') + temps(k.peint - 0.5, null, G(mx, sol, mur(true)))
          + IN(a, sol, k.avant, portique('PreToolUse', VE, tel ? 150 : 220, tel ? 230 : 250), 'drop') + IN(b, sol, k.apres, portique('PostToolUse', RG, tel ? 150 : 220, tel ? 230 : 250), 'drop')
          + IN(mx, tel ? 156 : 82, k.avant, chip('Avant, puis le geste, puis après', WH, tel ? 20 : 22), 'pop')
          + IN(a, sol - (tel ? 340 : 324), k.pre + 0.4, chip('Il arrête', VE, 24), 'stamp') + IN(a, sol - 140, k.pre, feu('deny', 30), 'stamp')
          + `<g data-id="g1">${K(0, 0, tel ? 0.92 : 0.8, auto('Write'))}</g>`
          + IN(b, sol - (tel ? 340 : 324), k.post + 0.4, chip('Il constate', RG, 24), 'stamp') + IN(b, sol - 140, k.post + 0.6, AMB('pulse', 0.06, 1.4, EL(0, 0, 38, 22, '#fff3dc', ct(3.5)) + C(0, 0, 13, '#2d8fc4', ct(3)) + C(0, 0, 5, O)), 'pop')
          + IN(mx, tel ? 240 : 216, k.peint, chip(tel ? 'Le mur est|déjà peint' : 'Le mur est déjà peint', AM, 23), 'stamp'))
        + temps(k.detail - 0.3, null, IN(W / 2, tel ? 128 : 104, k.detail, chip('Que doit répondre le portique ?', AM, tel ? 21 : 26), 'pop', { z: k.deux + 0.6 })
          + IN(tel ? 240 : 250, tel ? 140 : 150, k.deux, terme('exit 2', 'bloqué', VE, tel ? 220 : 300), 'stamp')
          + IN(tel ? 240 : 710, tel ? 418 : 150, k.un, terme('exit 1', 'compté comme une panne', RG, tel ? 300 : 360), 'stamp')
          + IN(tel ? 360 : 360, sol - (tel ? 286 : 0), k.deux - 0.2, K(0, 0, tel ? 0.75 : 1, barriere(tel ? 150 : 190)), 'rise')
          + `<g data-id="s2">${K(0, 0, tel ? 0.92 : 0.8, auto('git push'))}</g>`
          + IN(tel ? 340 : 820, sol, k.un - 0.2, K(0, 0, tel ? 0.75 : 1, barriere(tel ? 110 : 190, 'bar3')), 'rise')
          + `<g data-id="s1">${K(0, 0, tel ? 0.92 : 0.8, auto('git push', { s: RG, c: 'rouge' }))}</g>`
          + IN(tel ? 110 : 710, tel ? 510 : 262, k.passe, chip('L’ouvrier passe', RG, 22), 'stamp')),
      tick(t, $) {
        const v = (id, a0, y) => { const g = $(id); if (!g) return; const p = cl((t - a0) / 2.6); poser($, id, lerp(-140, W + 160, p), y); g.style.opacity = p > 0 && p < 1 ? 1 : 0; };
        v('v1', k.passage - 0.6, sol + 34); v('v2', k.passage + 0.7, sol + 34);
        poser($, 'g1', lerp(-110, a - (tel ? 20 : 60), pr(t, k.avant + 0.3, 1.6, E.out)), sol + 38);
        const s2 = $('s2'); if (s2) { poser($, 's2', lerp(-120, tel ? 130 : 150, pr(t, k.deux - 0.1, 1.2, E.out)), tel ? sol - 276 : sol + 40); s2.style.opacity = t > k.deux - 0.2 ? 1 : 0; }
        leve($, 'bar3', 76 * pr(t, k.panne - 0.3, 0.6, E.back));
        const s1 = $('s1'); if (s1) { const p = pr(t, k.un, 1.1, E.out), q = pr(t, k.passe - 0.4, 1.3, E.in); poser($, 's1', lerp(-120, tel ? 130 : 570, p) + q * (tel ? 470 : 500), sol + 40); s1.style.opacity = t > k.un - 0.1 ? 1 : 0; }
      },
    };
  };

  /* 8. La sandbox est un grillage ; le badge sans droit d'écriture est la vraie barrière. */
  plans['Le grillage'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const maille = (w, h) => { let d = ''; for (let x = -h; x < w; x += 30) d += `M${Math.max(0, x)} ${-Math.max(0, -x)}L${Math.min(w, x + h)} ${-Math.min(h, w - x)}M${Math.max(0, x)} ${-h + Math.max(0, -x)}L${Math.min(w, x + h)} ${-h + Math.min(h, w - x)}`; return G(-w / 2, 0, L(d, '#aab6e8', 2.2, 'opacity=".75"') + [0, w].map((x) => R(x - 6, -h - 14, 12, h + 14, U('acier'), ct(3))).join('') + R(-6, -h - 6, w + 12, 10, U('acier'), ct(2.5))); };
    const script = (dedans) => feuille(tel ? 230 : 270, 180) + mono(0, -54, 'deploy.sh', 24, '#6a1030', { w: 900 }) + lignesF(tel ? 180 : 220, -30, 2) + dedans + lignesF(tel ? 180 : 220, 52, 2);
    const badge = R(-86, -112, 172, 224, '#fff3dc', `rx="18" ${ct(4)}`) + R(-24, -124, 48, 26, U('acier'), `rx="7" ${ct(3)}`) + G(0, -12, perso('robot', 100)) + T(0, 30, 'main', { s: 30, f: '#241040', w: 900 }) + T(0, 62, 'écriture : non', { s: 21, f: '#b8163c' }) + T(0, 90, 'lecture seule', { s: 19, f: '#5a4a78' });
    return {
      html: temps(0, k.grillage - 0.3, IN(tel ? 110 : 150, sol, k.trou, gardien(tel ? 160 : 190), 'rise')
          + IN(W / 2, tel ? 130 : 110, k.trou, chip('Il reste un trou', RG, 26), 'pop', { z: k.lit - 0.2 })
          + IN(W / 2, tel ? 130 : 110, k.lit, chip(tel ? 'Il lit la commande écrite,|pas ce qu’elle déclenche' : 'Il lit la commande écrite, pas ce qu’elle déclenche', AM, 22), 'pop', { z: k.voit })
          + IN(tel ? 240 : 420, tel ? 236 : 210, k.interdit, chip('deny  git push', RG, 26, { mono: true }), 'stamp')
          + IN(tel ? 300 : 680, tel ? 390 : 300, k.script, script(temps(k.voit - 0.8, null, R(-(tel ? 104 : 120), -8, tel ? 208 : 240, 40, '#2a0a1a', `rx="8" stroke="${RG}" stroke-width="3"`) + mono(0, 19, 'git push', 22, '#ff9db0'))), 'drop')
          + IN(tel ? 240 : 420, tel ? 520 : 420, k.voit, chip('Il ne le voit pas', RG, 24), 'stamp')
          + `<g data-id="sc" opacity="0">${K(0, 0, tel ? 0.94 : 0.9, auto('./deploy.sh'))}</g>`)
        + temps(k.grillage - 0.3, k.badge - 0.3, IN(tel ? 240 : 480, sol - 2, k.grillage, maille(tel ? 380 : 520, tel ? 220 : 240), 'leve')
          + `<g data-id="dedans">${K(0, 0, tel ? 0.94 : 0.95, auto('./deploy.sh'))}</g>`
          + IN(tel ? 240 : 480, tel ? 130 : 108, k.sandbox, terme('Sandbox', 'un grillage autour des commandes', CY, tel ? 420 : 460), 'stamp')
          + IN(tel ? 130 : 110, tel ? 250 : 240, k.ecrivent, chip(tel ? 'Écritures|limitées' : 'Écritures|limitées', AM, 22), 'pop') + IN(tel ? 350 : 850, tel ? 250 : 240, k.connectent, chip('Réseau|limité', AM, 22), 'pop')
          + IN(tel ? 130 : 220, tel ? 330 : 188, k.erreurs, chip('Erreurs : oui', VE, 21), 'stamp')
          + IN(tel ? 420 : 840, sol, k.contourner - 0.9, ombre(36) + perso('voleur', tel ? 140 : 180), 'droite')
          + IN(tel ? 330 : 750, tel ? 332 : 188, k.contourner - 0.2, chip('Contournable', RG, 21), 'stamp'))
        + temps(k.badge - 0.3, null, IN(tel ? 150 : 270, tel ? 286 : 264, k.badge, K(0, 0, tel ? 1 : 1.1, badge), 'drop')
          + IN(tel ? 380 : 730, sol, k.badge + 0.3, K(0, 0, tel ? 0.85 : 1.15, portail(RG)), 'rise')
          + IN(tel ? 380 : 730, sol - (tel ? 62 : 86), k.droit, K(0, 0, 1, R(-30, -6, 60, 46, AM, `rx="8" ${ct(4)}`) + L('M-18-6v-14a18 18 0 0 1 36 0v14', '#e9e4ff', 9) + C(0, 14, 7, O)), 'stamp')
          + IN(W / 2, tel ? 120 : 100, k.badge, chip(tel ? 'Le plus solide' : 'Le plus solide : un accès sans écriture', VE, 23), 'pop')
          + `<g data-id="motive">${ombre(34)}${perso('robot', tel ? 120 : 150)}</g>`
          + IN(tel ? 290 : 540, tel ? 376 : 320, k.dehors, chip('Dehors', RG, 32), 'stamp')),
      tick(t, $) {
        const s = $('sc'); if (s) { const p = pr(t, k.declenche - 0.6, 2.6, E.io); poser($, 'sc', lerp(-150, W + 150, p), sol + 36); s.style.opacity = p > 0 && p < 1 ? 1 : 0; }
        poser($, 'dedans', (tel ? 240 : 480) + Math.sin((t - k.grillage) * 0.9) * (tel ? 60 : 110), sol + 4);
        const m = $('motive'); if (m) { const p = pr(t, k.droit, 1.4, E.io), cogne = t > k.droit + 1.4 && t < k.dehors + 1.4 ? Math.abs(Math.sin((t - k.droit) * 5)) * 22 : 0; poser($, 'motive', lerp(-60, tel ? 300 : 610, p) - cogne, sol + 8); }
      },
    };
  };

  /* 9. La nuit suivante : claude -p, une liste courte, un badge, et un dépôt dont on se méfie. */
  plans['La nuit suivante'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const liste = [['Lire', k.lire], ['Modifier', k.modifier], ['Installer', k.installer], ['Tester', k.tester]];
    const ly = (i) => (tel ? 296 + i * 48 : 258 + i * 44), lx = tel ? 150 : 300;
    const coffre = R(-52, -96, 104, 96, U('caisson'), `rx="10" ${ct(4)}`) + R(-40, -84, 80, 72, '#05040e', `rx="6" ${ct(3)}`) + F('M40-84l34 10v58l-34 10z', U('acier'), ct(3)) + T(0, -40, 'vide', { s: 22, f: MUT });
    return {
      html: temps(0, k.piege - 0.3, IN(tel ? 240 : 400, tel ? 162 : 142, k.relance, terminal(tel ? 440 : 560, 120) + mono(tel ? -200 : -256, 4, '$ claude -p', 26, '#9dffe0', { a: 'start', w: 900 }) + temps(k.dontask + 0.2, null, mono(tel ? -200 : -256, 40, '--permission-mode dontAsk', tel ? 20 : 22, AM, { a: 'start' })), 'drop')
          + IN(tel ? 400 : 810, sol, k.relance, ombre(36) + perso('robot', tel ? 120 : 190), 'rise') + IN(tel ? 420 : 810, tel ? 420 : 140, k.sans - 0.2, chip(tel ? 'Seul' : 'Personne devant', VI, 21), 'pop', { z: k.etape - 0.2 })
          + IN(lx, ly(1) + 14, k.liste - 0.2, tableau(tel ? 260 : 300, tel ? 262 : 244, VE) + mono(0, tel ? -96 : -88, '--allowedTools', 20, VE), 'pop')
          + liste.map(([txt, a], i) => IN(lx, ly(i) + (tel ? 4 : 2), a, G(-70, 0, ok(16)) + T(-38, 8, txt, { s: 24, a: 'start' }), 'gauche')).join('')
          + IN(tel ? 150 : 300, tel ? 500 : 434, k.envoyer, chip('git push : pas sur la liste', RG, tel ? 19 : 20), 'stamp')
          + IN(tel ? 380 : 590, sol, k.etape - 0.2, ombre(36) + perso('employe', tel ? 130 : 180), 'droite') + IN(tel ? 370 : 590, tel ? 270 : 250, k.relit - 0.3, chip(tel ? 'Envoi à part,|humain qui relit' : 'Envoi à part,|un humain relit', CY, 20), 'pop')
          + IN(tel ? 360 : 620, tel ? 362 : 330, k.badge, chip(tel ? 'Badge : pas|d’accès à main' : 'Badge : main fermé', AM, 20), 'stamp'))
        + temps(k.piege - 0.3, k.ignore - 0.3, IN(W / 2, tel ? 130 : 110, k.piege, chip('Dernier piège', RG, 28), 'stamp', { z: k.inconnu - 0.2 })
          + IN(tel ? 120 : 760, sol, k.piege, K(0, 0, tel ? 0.85 : 1, guerite()), 'rise')
          + IN(W / 2, tel ? 206 : 190, k.confiance - 1.2, chip(tel ? 'Personne pour dire :|« je fais confiance » ?' : 'Personne pour dire si le projet est de confiance', AM, 22), 'pop', { z: k.tourne - 0.2 })
          + IN(tel ? 240 : 150, sol, k.inconnu - 0.2, ombre(36) + perso('voleur', tel ? 140 : 190), 'gauche')
          + `<g data-id="intrus">${K(0, 0, tel ? 0.95 : 0.95, auto('son hook', { s: RG, c: 'rouge' }))}</g>`
          + IN(W / 2, tel ? 206 : 190, k.tourne - 0.2, chip('Son hook va tourner', RG, 28), 'stamp'))
        + temps(k.ignore - 0.3, null, IN(W / 2, tel ? 130 : 110, k.ignore, chip(tel ? 'Les réglages du projet :|ignorés' : 'Les réglages apportés par le projet : ignorés', VE, 23), 'stamp')
          + IN(tel ? 150 : 270, tel ? 290 : 270, k.ignore, G(0, 0, feuille(210, 160) + mono(0, -40, 'settings', 24, '#6a1030') + mono(0, -2, '+ hook du dépôt', 19, '#6a1030') + lignesF(150, 22, 3)) + temps(k.ignore + 0.5, null, L('M-80-56L80 60M80-56L-80 60', RG, 12)), 'pop')
          + IN(tel ? 150 : 300, tel ? 428 : 414, k.ignore + 0.8, chip('--setting-sources user', CY, 20, { mono: true }), 'rise')
          + IN(tel ? 380 : 620, sol, k.secret - 1, K(0, 0, tel ? 0.9 : 1.2, coffre), 'rise') + IN(tel ? 370 : 620, tel ? 470 : 276, k.secret, chip('Aucun secret', VE, 24), 'stamp')
          + IN(tel ? 100 : 820, sol, k.ignore, ombre(34) + perso('robot', tel ? 110 : 180), 'rise')),
      tick(t, $) { const p = pr(t, k.inconnu, 2.2, E.out), q = pr(t, k.tourne - 0.2, 1.6, E.in); poser($, 'intrus', lerp(-160, tel ? 330 : 440, p) + q * (tel ? 60 : 90), sol + 38); },
    };
  };

  /* 10. La caisse à outils : Skill, subagent, plugin. */
  plans['La caisse à outils'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const page = (y, rot) => G(0, y, R(-130, -52, 260, 104, '#fff3dc', `rx="8" ${ct(3)} transform="rotate(${rot})"`) + G(0, -34, lignesF(220, 0, 4)));
    const grand = R(-8, -60, 16, 60, U('acier'), ct(3)) + G(0, -108, page(0, 1)) + temps(k.pages - 0.9, null, G(0, -210, page(0, -2))) + temps(k.pages - 0.3, null, G(0, -312, page(0, 2)));
    const livre = (ouvert) => `<g data-id="ferme">${R(-54, -70, 108, 140, U('violet'), `rx="10" ${ct(4)}`)}${R(-40, -52, 80, 34, '#fff3dc', `rx="5" ${ct(2)}`)}${mono(0, -29, 'SKILL.md', 18, '#241040')}</g><g data-id="ouvert" opacity="0">${F('M0-56Q-60-80-112-60V62Q-60 44 0 66Q60 44 112 62V-60Q60-80 0-56Z', '#fff3dc', ct(4))}${L('M0-56V66', '#c9a77c', 3)}${G(-56, -36, lignesF(80, 0, 5))}${G(56, -36, lignesF(80, 0, 5))}</g>`;
    const cabane = R(-92, -170, 184, 170, U('mur'), ct(4)) + F('M-106-170L0-224 106-170z', U('violet'), ct(4)) + R(-70, -148, 140, 100, U('chaud'), `rx="8" ${ct(3.5)}`) + R(-56, -74, 112, 10, '#7a4320', ct(2));
    const caisse = ombre(100) + R(-92, -104, 184, 104, U('carton'), `rx="8" ${ct(4)}`) + R(-12, -104, 24, 40, '#f0d09c', ct(2)) + mono(0, -26, 'plugin', 30, '#241040', { w: 900 });
    return {
      html: temps(0, k.range - 0.2, IN(tel ? 240 : 480, sol, k.ajouts - 0.2, grand, 'rise') + IN(tel ? 240 : 190, tel ? 140 : 160, k.pages, chip('Trois pages', RG, 30), 'stamp') + IN(tel ? 420 : 800, sol, k.lit - 0.8, ombre(36) + perso('employe', tel ? 130 : 180), 'droite') + IN(tel ? 240 : 780, tel ? 660 : 170, k.lit, chip('Plus personne ne le lit', AM, 22), 'pop'))
        + temps(k.range - 0.2, k.recherche - 0.3, IN(tel ? 100 : 180, sol, k.range, ombre(36) + perso('albert', tel ? 150 : 200), 'rise') + IN(tel ? 240 : 500, tel ? 150 : 128, k.procedure, chip(tel ? 'Une longue procédure,|utile parfois' : 'Une longue procédure, utile de temps en temps', AM, 22), 'pop', { z: k.skill - 0.2 })
          + IN(tel ? 280 : 500, tel ? 350 : 290, k.procedure + 0.2, K(0, 0, tel ? 1.1 : 1.3, livre()), 'pop') + IN(tel ? 240 : 500, tel ? 150 : 128, k.skill, terme('Skill', 'la notice, ouverte au besoin', VI, tel ? 360 : 400), 'stamp')
          + IN(tel ? 360 : 770, sol, k.besoin - 1, ombre(36) + perso('robot', tel ? 130 : 180), 'droite') + IN(tel ? 240 : 500, tel ? 480 : 430, k.besoin, chip('Ouverte au besoin', VE, 22), 'pop'))
        + temps(k.recherche - 0.3, k.caisse - 0.4, IN(tel ? 340 : 700, sol, k.recherche, K(0, 0, tel ? 0.95 : 1.1, cabane + G(0, -50, perso('robot', 104))), 'rise') + IN(tel ? 100 : 220, sol, k.recherche, ombre(36) + perso('robot', tel ? 150 : 200), 'rise')
          + IN(W / 2, tel ? 140 : 112, k.subagent, terme('subagent', 'un collègue avec son propre bureau', CY, tel ? 430 : 480), 'stamp')
          + IN(tel ? 340 : 700, tel ? 292 : 210, k.recherche + 0.4, chip('Grosse recherche', AM, 20), 'pop', { z: k.limiter - 0.2 })
          + `<g data-id="concl" opacity="0">${K(0, 0, tel ? 0.75 : 1, feuille(150, 90) + T(0, -10, 'Conclusion', { s: 22, f: '#1d6a44' }) + lignesF(100, 8, 2))}</g>`
          + IN(tel ? 240 : 450, tel ? 252 : 270, k.limiter, K(0, 0, 1, tableau(tel ? 420 : 260, 120, RG) + mono(0, -18, 'tools:', 22, RG) + mono(0, 24, 'Read, Grep, Glob', 22, CR)), 'drop')
          + IN(tel ? 240 : 450, tel ? 350 : 380, k.herite, chip(tel ? 'Sans limite : presque|tous les outils du parent' : 'Sans limite, il hérite de presque tout', AM, 20), 'stamp'))
        + temps(k.caisse - 0.4, null, `<g data-id="camion">${K(0, 0, tel ? 0.9 : 1.15, caisse + [-56, 56].map((x) => C(x, 4, 18, '#0c0a1c', ct(3)) + C(x, 4, 8, U('acier'), ct(2))).join('') + G(0, -104, G(-40, -30, K(0, 0, 0.42, livre().replace(/data-id="(ferme|ouvert)"/g, '').replace(/<text[^]*?<\/text>/g, ''))) + G(40, 0, perso('robot', 76))))}</g>`
          + IN(W / 2, tel ? 150 : 120, k.plugin - 0.4, terme('plugin', 'toute la caisse, à partager', AM, tel ? 360 : 400), 'stamp')
          + qui(tel ? 300 : 730, sol, tel ? 130 : 170, k.caisse, 'employe') + qui(tel ? 420 : 860, sol, tel ? 130 : 170, k.caisse + 0.2, 'employe') + IN(tel ? 350 : 795, tel ? 400 : 238, k.caisse + 0.5, chip('Les autres équipes', CY, 20), 'pop')),
      tick(t, $) {
        const ouv = t > k.besoin - 0.4, f = $('ferme'), o = $('ouvert'); if (f) { f.style.opacity = ouv ? 0 : 1; o.style.opacity = ouv ? 1 : 0; }
        const c = $('concl'); if (c) { const p = pr(t, k.conclusion - 0.8, 1.2, E.io); poser($, 'concl', lerp(tel ? 340 : 700, tel ? 130 : 260, p), lerp(sol - 90, tel ? 390 : 210, p) - Math.sin(p * Math.PI) * 50); c.style.opacity = t > k.conclusion - 0.8 && t < k.limiter - 0.2 ? 1 : 0; }
        poser($, 'camion', lerp(-150, tel ? 140 : 380, pr(t, k.caisse - 0.4, 1.8, E.out)), sol + 4);
      },
    };
  };

  /* 11. À toi : trois réponses, trois portes du poste. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const ry = (i) => (tel ? 304 + i * 92 : 262 + i * 92), rw = tel ? 452 : 660, cx = tel ? 240 : 560;
    const ico = [(x) => K(0, 0, 0.55, feuille(76, 90) + lignesF(50, -28, 4)), () => feu('hook', 24), () => feu('deny', 24)];
    const court = ['Majuscules dans CLAUDE.md', 'Un hook PostToolUse', 'Une règle deny'];
    const fichier = feuille(150, tel ? 134 : 150) + mono(0, -34, '.env', 30, '#6a1030', { w: 900 }) + T(0, 2, 'mots de passe', { s: 20, f: '#6a1030', max: 142 }) + T(0, 42, '••••••', { s: 30, f: '#241040' });
    return {
      html: IN(tel ? 90 : 126, tel ? 190 : 176, k.fichier, fichier, 'drop')
        + IN(tel ? 318 : 560, tel ? 170 : 130, k.toi, tableau(tel ? 300 : 660, tel ? 130 : 96, AM) + T(0, tel ? -22 : -6, tel ? 'Claude ne doit|jamais l’ouvrir avec|son outil de lecture' : 'Claude ne doit jamais l’ouvrir', { s: tel ? 22 : 30, max: tel ? 270 : 620 }) + (tel ? '' : T(0, 30, 'avec son outil de lecture', { s: 22, f: MUT })), 'pop')
        + items.map((it, i) => IN(cx, ry(i), it.a, R(-rw / 2, -38, rw, 76, NAVY, `rx="18" stroke="${WH}" stroke-width="4"`) + G(-rw / 2 + 44, 0, ico[i]()) + mono(-rw / 2 + 88, 9, `${i + 1}.`, 26, AM, { a: 'start', w: 900 }) + T(-rw / 2 + 132, 9, court[i], { s: tel ? 22 : 27, a: 'start', max: rw - 180 }), 'gauche')
          + (it.on != null ? IN(cx, ry(i), it.on, R(-rw / 2, -38, rw, 76, 'none', `rx="18" stroke="${VE}" stroke-width="8"`) + G(rw / 2 - 22, -30, ok(24)), 'stamp') : '')
          + (it.mal != null ? IN(cx + rw / 2 - 22, ry(i) - 30, i === 1 ? k.tentante : k.une, ko(22), 'stamp') : '')).join('')
        + qui(tel ? 64 : 130, sol, tel ? 76 : 170, k.toi, 'robot')
        + IN(tel ? 270 : 400, tel ? 636 : 524, k.apres, chip(tel ? 'Après le geste :|déjà lus' : 'Après le geste : les mots de passe sont déjà lus', RG, 21), 'stamp', { z: k.une - 0.1 })
        + IN(tel ? 270 : 400, tel ? 636 : 524, k.une, chip('La 1 : un panneau de plus', AM, 21), 'pop'),
    };
  };

  /* 12. À retenir : le panneau reste à l'entrée, le code empêche. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 120 : 230, bx = tel ? 380 : 750;
    return {
      html: IN(px, sol, k.panneau, panneau('CLAUDE.md', { s: tel ? 26 : 32, hp: tel ? 130 : 130 }), 'drop') + IN(tel ? 368 : 820, sol, k.plus - 0.2, K(0, 0, tel ? 0.84 : 1, hotel('h3')), 'rise')
        + IN(tel ? 240 : 570, sol + 2, k.plus, K(0, 0, tel ? 0.85 : 1, barriere(tel ? 140 : 180)), 'rise') + IN(tel ? 250 : 660, sol, k.plus + 0.3, gardien(tel ? 130 : 170), 'rise')
        + IN(W / 2, tel ? 120 : 104, k.utile, chip('Le panneau reste utile', AM, 23), 'pop', { z: k.plus - 0.1 })
        + IN(W / 2, tel ? 120 : 104, k.plus, chip(tel ? 'Ce n’est plus lui|qui protège le site' : 'Ce n’est plus lui qui protège le site', RG, 23), 'pop', { z: k.retiens - 0.2 })
        + IN(W / 2, tel ? 152 : 118, k.oriente - 0.2, tableau(tel ? 420 : 520, 84, AM) + T(0, 11, 'Une consigne oriente,', { s: tel ? 30 : 36, f: AM, w: 900, max: tel ? 390 : 480 }), 'stamp')
        + IN(W / 2, tel ? 252 : 214, k.empeche - 0.2, tableau(tel ? 420 : 520, 84, VE) + T(0, 11, 'le code empêche.', { s: tel ? 30 : 36, f: VE, w: 900, max: tel ? 390 : 480 }), 'stamp')
        + `<g data-id="der">${K(0, 0, tel ? 0.92 : 0.85, auto('git push', { s: RG, c: 'rouge' }))}</g>`,
      tick(t, $) { poser($, 'der', lerp(-150, tel ? 100 : 330, pr(t, k.plus + 0.3, 2.2, E.out)), sol + 44); },
    };
  };

  /* 13. Pour aller plus loin : trois panneaux de direction, cliquables. */
  const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 124 : 104, 0, T(0, 10, 'Pour aller plus loin', { s: tel ? 34 : 44, f: AM, w: 900, max: W - 30 }), 'pop')
        + R(W / 2 - 9, tel ? 170 : 150, 18, SOL(tel) - (tel ? 170 : 150), U('acier'), ct(3))
        + items.map((x, i) => IN(W / 2, (tel ? 240 : 204) + i * (tel ? 130 : 96), x.a || 0.2 + i * 0.2, `<a href="#/m/${x.vers}">${F(`M${-w / 2} ${tel ? -54 : -40}H${w / 2 - 34}L${w / 2} 0 ${w / 2 - 34} ${tel ? 54 : 40}H${-w / 2}Z`, NAVY, `stroke="${[AM, VI, CY][i]}" stroke-width="5"`)}${T(-18, tel ? -20 : -8, x.quoi, { s: 19, w: 600, f: MUT, max: w - 90 })}${T(-18, tel ? (x.titre.length > 28 ? 6 : 16) : 24, tel && x.titre.length > 28 ? coupe(x.titre) : x.titre, { s: tel ? 22 : 26, max: w - 90 })}</a>`, i % 2 ? 'droite' : 'gauche')).join(''),
    };
  };

  /* Le passage : une voiture traverse la route et découvre la scène suivante. */
  const dessus = () => ({ html: `<linearGradient id="cb-v2" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#07091f" stop-opacity=".92"/><stop offset="1" stop-color="#07091f" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="960" height="62" fill="url(#cb-v2)"/><g data-id="pass" opacity="0"></g>` });
  function passage({ p, W, H, tel, avant, cur, clip, $ }) {
    /* Les scènes n'ont pas de fond propre : l'ancienne est découpée à droite de la voiture. */
    cur.style.clipPath = '';
    const g = $?.('pass'); if (!g) return;
    if (!avant) { g.style.opacity = 0; clip.setAttribute('width', W + 400); return; }
    const s = tel ? 0.9 : 1.25, x = lerp(-180, W + 200, E.io(p)), y = SOL(tel) + (tel ? 50 : 60);
    clip.setAttribute('width', Math.max(0, x + 200)); cur.setAttribute('clip-path', 'url(#f-rideau)');
    avant.style.clipPath = `inset(-200px -400px -200px ${n(Math.max(0, x))}px) view-box`;
    if (g.dataset.f !== String(tel)) { g.dataset.f = String(tel); g.innerHTML = `<rect x="-14" y="-200" width="14" height="1200" fill="${CY}" opacity=".85"/><rect x="-44" y="-200" width="30" height="1200" fill="${CY}" opacity=".16"/><g class="v">${K(0, 0, s, auto('$ npm test', { phare: false }))}</g>`; }
    g.setAttribute('transform', `translate(${n(x)} 0)`); g.style.opacity = 1;
    g.querySelector('.v').setAttribute('transform', `translate(0 ${y})`);
  }

  FM.films['claude-code-bases'] = { defs, fond, dessus, plans, passage, dur: 0.85 };
})();
