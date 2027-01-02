/* « Outils et moindre privilège », film « la loge aux clés » : le mur vert, le noyer, le laiton et les étiquettes de papier de la page.
   L'idée qui revient : un outil est une clé pendue au tableau ; en retirer un laisse sa silhouette en pointillés. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#om2-${id})`;
  const INK = '#22130a', PAP = '#f6ecd0', RG = '#e0485c', VE = '#3fae7a', OR = '#f2b944', BL = '#5aa8d8', VI = '#9a7ad8', BRUN = '#6a3c1c';
  const lg = (id, c, h = 0) => `<linearGradient id="om2-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="om2-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('mur', ['#0b211a', '#1a3d30', '#2a4a30', '#122016']) + lg('laiton', ['#fff1b0', '#dfa640', '#8a5618']) + lg('acier', ['#eef8f2', '#93b0a4', '#3e5a52'], 1) + lg('rouge', ['#ffb3a6', '#d8485a', '#781c30']) + lg('bois', ['#b87650', '#7c4529', '#42200f']) + lg('boisc', ['#d89a68', '#a4643c', '#6a3a20'], 1) + lg('drap', ['#2f7a62', '#143c30']) + lg('nuit', ['#06100d', '#10261e']) + halo('or', '#ffd98a', 0.8) + halo('rg', '#ff5068', 0.75) + halo('ve', '#6bf0a8', 0.6);
  const K2 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;

  /* ---------- La quincaillerie ---------- */
  /* Une clé pendue : l'anneau en (0,0), la tige vers le bas (86 de long). c : laiton, acier, rouge. */
  const cle = (c = 'laiton') => F('M0-19a19 19 0 1 0 .1 0zM0-9a9 9 0 1 1-.1 0z', U(c), `${K2} fill-rule="evenodd"`) + F('M-5 18H5V58H20V67H5V72H15V80H5L0 87-5 80Z', U(c), K2) + R(-9, 17, 18, 8, U(c), `rx="3" ${K2}`) + L('M-13-7A15 15 0 0 1-2-15', '#fff', 2.5, 'opacity=".75"');
  /* La silhouette d'une clé retirée. */
  const vide = (c = '#ffe9a8') => L('M-19 0a19 19 0 1 0 38 0a19 19 0 1 0-38 0M0 20V86M0 60h18M0 75h13', c, 3, 'stroke-dasharray="6 6" opacity=".85"');
  /* Une étiquette de papier, centrée ; « | » passe à la ligne. */
  const etiq = (txt, s = 20, o = {}) => { const li = String(txt).split('|'), l = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 36, h = li.length * s * 1.2 + s * 0.75; return R(-l / 2 + 4, -h / 2 + 5, l, h, '#020a07', 'rx="8" opacity=".4"') + R(-l / 2, -h / 2, l, h, o.f || PAP, `rx="8" stroke="${o.c || INK}" stroke-width="3"`) + C(-l / 2 + 11, 0, 4, INK, 'opacity=".55"') + T(5, -h / 2 + s * 1.27, txt, { s, f: o.tf || INK, w: o.w || 780, max: l - 34 }); };
  /* Un panneau de laiton avec ses vis : le terme officiel, en grand. */
  const terme = (mot, sous, l = 420, c = RG) => { const li = String(sous).split('|'), h = 72 + li.length * 26; return R(-l / 2 + 6, -h / 2 + 8, l, h, '#020a07', 'rx="14" opacity=".45"') + R(-l / 2, -h / 2, l, h, U('laiton'), `rx="14" ${K2}`) + R(-l / 2 + 9, -h / 2 + 9, l - 18, h - 18, '#17100a', `rx="8" stroke="${c}" stroke-width="3"`) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => C(a * (l / 2 - 5), b * (h / 2 - 5), 3.5, '#5a3a10')).join('') + T(0, -h / 2 + 54, mot, { s: 40, f: '#ffe9b0', w: 900, max: l - 40 }) + T(0, -h / 2 + 84, sous, { s: 20, f: '#fff6e0', w: 600, max: l - 34 }); };
  /* Un tableau de bois tendu de drap vert, centré. */
  const planche = (w, h) => R(-w / 2 + 8, -h / 2 + 10, w, h, '#020a07', 'rx="18" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('boisc'), `rx="18" ${K2}`) + R(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, U('drap'), `rx="8" ${K2}`) + R(-w / 2 + 16, -h / 2 + 16, w - 32, 12, '#000', 'opacity=".3"') + F(`M${-w / 2 + 34} ${-h / 2 + 18}h44L${-w / 2 + 40} ${h / 2 - 18}h-22z`, '#fff', 'opacity=".05"');
  const crochet = L('M0-30v9q0 10 9 6', '#dfa640', 4);
  /* Une clé avec son nom dessous (l'anneau en (0,0)). */
  const outil = (nom, c = 'laiton', s = 19) => crochet + AMB('sway', 2.5, 3.4, cle(c), (nom.length % 7) / 7) + G(0, 112, etiq(nom, s));
  /* La carte d'hôtel, centrée. */
  const carteH = (txt = '') => R(-46, -30, 92, 60, U('laiton'), `rx="9" ${K2}`) + R(-36, -20, 20, 15, '#ffe9a8', `rx="3" stroke="${BRUN}" stroke-width="2"`) + L('M-36 12h52M-36 20h32', BRUN, 4) + C(28, -12, 8, 'none', `stroke="${BRUN}" stroke-width="3"`) + (txt ? T(20, 20, txt, { s: 20, f: INK, w: 900 }) : '');
  /* Une porte, le pied en (0,0). « ouv » : entrouverte sur la lumière. */
  const porte = (w, h, nom, o = {}) => R(-w / 2 - 10, -h - 10, w + 20, h + 10, U('bois'), `rx="6" ${K2}`) + R(-w / 2, -h, w, h, '#fff0b8') + `<g ${o.id ? `data-id="${o.id}"` : ''}>${R(-w / 2, -h, w, h, U('boisc'), K2) + R(-w / 2 + 10, -h + 46, w - 20, h * 0.28, 'none', `stroke="${BRUN}" stroke-width="3" rx="4"`) + R(-w / 2 + 10, -h * 0.44, w - 20, h * 0.34, 'none', `stroke="${BRUN}" stroke-width="3" rx="4"`) + C(w / 2 - 16, -h * 0.48, 7, U('laiton'), K2)}</g>` + G(0, -h + 2, etiq(nom, 19));
  const cadenas = (c = OR, ouvert = false) => L(ouvert ? 'M-14-6v-16a14 14 0 0 1 28 0v4' : 'M-14-4v-14a14 14 0 0 1 28 0v14', INK, 12) + L(ouvert ? 'M-14-6v-16a14 14 0 0 1 28 0v4' : 'M-14-4v-14a14 14 0 0 1 28 0v14', '#cfe0d8', 6) + R(-23, -8, 46, 38, c, `rx="7" ${K2}`) + C(0, 7, 5, INK) + R(-2, 9, 4, 11, INK);
  /* Une feuille de papier (notice, message), centrée. */
  const feuille = (w, h, o = {}) => R(-w / 2 + 5, -h / 2 + 6, w, h, '#020a07', 'rx="8" opacity=".35"') + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="8" ${K2}`);
  const lignes = (x, y, w, q, e = 22) => many(q, (i) => R(x, y + i * e, w - (i % 3) * w * 0.12, 7, '#c4ac82', 'rx="3"'));
  const enveloppe = (c = PAP) => R(-42, -28, 84, 56, c, `rx="5" ${K2}`) + L('M-42-26L0 8 42-26', INK, 3);
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h, o.o || {}) + (nom ? G(0, 4, etiq(nom, 19)) : ''), o.fx || 'rise', o.z != null ? { z: o.z } : {});
  const bul = (txt, c = INK, cote = 'g', s = 20) => FM.bulle(txt, c, cote, s, { fond: PAP, f: INK });
  /* Les trois questions d'Albert, en plaques : celle du moment est allumée. */
  const questions = (i, W, tel, a) => ['Retirer', 'Réduire', 'Remplacer'].map((q, j) => IN(W / 2 + (j - 1) * (tel ? 152 : 190), tel ? 84 : 88, a + j * 0.1, `<g opacity="${j === i ? 1 : 0.6}">${R(-(tel ? 72 : 88), -22, tel ? 144 : 176, 44, j === i ? U('laiton') : '#2a3a30', `rx="10" ${K2}`)}${T(0, 8, `${j + 1}. ${q}`, { s: tel ? 20 : 23, f: j === i ? INK : '#dfeee4', w: 850 })}</g>`, 'drop')).join('');

  /* ================= La loge : mur de pierre verte, lambris, comptoir ================= */
  const SOL = (tel) => (tel ? 640 : 470);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(31);
    let s = R(-10, -10, W + 20, H + 20, U('mur'));
    for (let j = 0; j * 52 < sol; j++) for (let x = (j % 2) * -60; x < W; x += 120) s += R(x + 2, j * 52 + 2, 114, 47, h() > 0.5 ? '#fff' : '#000', `rx="8" opacity="${(0.02 + h() * 0.04).toFixed(3)}"`);
    s += EL(W / 2, sol * 0.45, W * 0.6, sol * 0.55, U('or'), 'opacity=".22"');
    s += R(-10, sol, W + 20, H - sol + 10, U('bois')) + R(-10, sol - 6, W + 20, 16, U('boisc'), K2) + many(Math.ceil(W / 96), (i) => R(i * 96 + 14, sol + 24, 70, H - sol - 36, 'none', 'stroke="#2c1408" stroke-width="3" rx="6" opacity=".7"'));
    /* Des clés accrochées au mur, dans l'ombre, et deux lampes. */
    const murales = many(tel ? 4 : 8, (i) => { const x = (i + 0.5) * (W / (tel ? 4 : 8)); return `<g opacity=".1">${G(x, 98 + (i % 3) * 26, AMB('sway', 4, 4 + (i % 3), cle('acier'), i * 0.13))}</g>`; });
    const lampe = (x) => G(x, 56, L('M0-70V0', INK, 5) + AMB('pulse', 0.05, 2.8, C(0, 20, 78, U('or'), 'opacity=".5"'), x / W) + F('M-24 14Q-22-8 0-8T24 14z', U('laiton'), K2) + EL(0, 15, 14, 6, '#fff6c8'));
    const poussiere = many(22, (i) => AMB('drift', 9 + (i % 5) * 3, 120, C((i * 97) % W, 70 + ((i * 53) % (sol - 90)), 1.6, '#ffe9a8', 'opacity=".4"'), i / 22));
    return { html: s + murales + lampe(tel ? 28 : 40) + lampe(W - (tel ? 28 : 40)) + poussiere };
  }

  const plans = {};

  /* 1. La fiche effacée. */
  plans['La fiche effacée'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = tel ? 240 : 480, fy = tel ? 210 : 208;
    const rubriques = [['Factures', k.factures], ['Réservations', k.resa], ['Allergies', k.allergies], ['Tout le reste', k.tout]];
    const fiche = feuille(tel ? 300 : 290, 250) + R(tel ? -150 : -145, -125, tel ? 300 : 290, 46, BRUN, `rx="8" ${K2}`) + T(0, -94, 'Fiche cliente', { s: 26, f: '#ffe9b0' }) + rubriques.map(([nom, a], i) => { const y = -48 + i * 44; return T(-118, y + 8, nom, { s: 23, f: INK, a: 'start' }) + L(`M-122 ${y + 22}H122`, '#c4ac82', 2) + DRAW(`M-126 ${y}H80`, RG, 6, a, 0.4) + IN(112, y, a + 0.25, ko(15), 'stamp'); }).join('');
    return {
      html: qui(tel ? 76 : 120, sol, tel ? 150 : 196, k.cliente - 0.1, 'client', '', { fx: 'gauche', z: k.leon - 0.6 })
        + qui(tel ? 404 : 830, sol, tel ? 150 : 196, 0.1, 'robot', '', { z: k.virginie - 0.3 })
        + IN(tel ? 150 : 150, tel ? 420 : 250, k.arretez - 0.1, bul(tel ? 'Plus de pub.|Oubliez-moi.' : 'Plus de publicité.|Oubliez-moi.', RG, 'g', 21), 'pop', { z: k.obeit - 0.2 })
        + `<g data-id="lettre">${enveloppe()}</g>`
        + IN(cx, fy, k.obeit - 0.2, `<g data-id="fiche">${fiche}</g>`, 'rise', { z: k.virginie - 0.3 })
        + IN(cx, tel ? 420 : 410, k.efface, etiq('« Il efface sa fiche »', 21, { tf: RG }), 'pop', { z: k.virginie - 0.3 })
        + qui(tel ? 404 : 830, sol, tel ? 160 : 200, k.virginie - 0.2, 'virginie', 'Virginie', { fx: 'droite', z: k.question - 0.3 })
        + IN(cx, tel ? 190 : 190, k.virginie + 0.4, planche(tel ? 380 : 470, 170) + T(0, -20, 'Consignes', { s: 21, f: '#cfe8da' }) + `<g data-fx="stamp" data-a="${k.jamais}">${G(0, 34, T(0, 0, 'NE JAMAIS SUPPRIMER', { s: tel ? 30 : 38, f: '#ffe27a', w: 900, max: tel ? 340 : 430 }))}</g>`, 'drop', { z: k.leon - 0.3 })
        + qui(tel ? 240 : 150, sol, tel ? 150 : 196, k.leon - 0.3, 'leon', 'Léon', { z: k.question - 0.3 })
        + IN(cx + (tel ? 0 : 20), tel ? 150 : 150, k.leon - 0.2, `<g data-fx="fade" data-a="${k.outil}">${AMB('pulse', 0.12, 1.2, C(0, 44, 130, U('rg')))}</g>` + planche(tel ? 240 : 260, 240) + G(0, -54, crochet + AMB('sway', 5, 2.4, cle('rouge')) + G(0, 112, etiq('supprimer_client', 21, { tf: RG }))), 'pop', { z: k.question - 0.3 })
        + IN(cx, tel ? 420 : 358, k.outil, etiq('Toujours là.', 24, { tf: RG }), 'stamp', { z: k.question - 0.3 })
        + IN(cx, tel ? 240 : 230, k.question - 0.1, terme('Comment empêcher ?', tel ? 'un geste qu’il n’aurait jamais|dû pouvoir faire' : 'un geste qu’il n’aurait jamais dû pouvoir faire', tel ? 440 : 580, OR), 'stamp')
        + IN(cx, tel ? 380 : 330, k.question + 0.5, crochet + AMB('sway', 6, 2.6, cle('rouge')), 'drop'),
      tick(t, $) {
        const l = $('lettre'); const p = pr(t, 0.1, 1.6); if (l) { l.setAttribute('transform', `translate(${n(lerp(-60, tel ? 240 : 400, p))} ${n(lerp(120, tel ? 280 : 280, p) - Math.sin(p * Math.PI) * 70 + Math.sin(t * 2) * 5)}) rotate(${n((1 - p) * -40)}) scale(1.4)`); l.style.opacity = t < k.obeit - 0.3 ? 1 : 0; }
        const f = $('fiche'); if (f) { const q = pr(t, k.tout + 0.5, 0.9, E.in); f.setAttribute('transform', `translate(0 ${n(q * 60)}) rotate(${n(q * 9)}) scale(${n(1 - q * 0.25)})`); f.style.opacity = 1 - q * 0.55; }
      },
    };
  };

  /* 2. La carte de l'hôtel : trois portes dans le couloir, puis le rayon des dégâts. */
  plans['La carte de l\'hôtel'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), pw = tel ? 112 : 150, ph = tel ? 230 : 270, xs = tel ? [88, 240, 392] : [220, 480, 740];
    const portes = G(xs[0], sol, porte(pw, ph, 'La tienne', { id: 'p0' })) + G(xs[1], sol, porte(pw, ph, 'Voisins')) + G(xs[2], sol, porte(pw, ph, 'Réserve'));
    const mur = (x, y) => G(x, y, many(5, (j) => many(j % 2 ? 4 : 3, (i) => R(-110 + i * 72 - (j % 2) * 36, -140 + j * 40, 68, 36, '#b0664c', `rx="4" ${K2}`))));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.agent - 0.4}">${portes}</g>`
        + `<g data-id="cartev" opacity="0">${carteH('12')}</g>`
        + IN(xs[0], sol - ph / 2, k.chambre + 0.5, ok(28), 'stamp', { z: k.passe - 0.3 })
        + IN(xs[1], sol - ph / 2, k.voisins, cadenas(RG), 'stamp', { z: k.passe - 0.3 })
        + IN(xs[2], sol - ph / 2, k.reserve, cadenas(RG), 'stamp', { z: k.passe - 0.3 })
        + IN(W / 2, tel ? 110 : 104, k.carte, etiq('Une carte : ta chambre, c’est tout', tel ? 21 : 25), 'drop', { z: k.passe - 0.3 })
        + IN(W / 2 - (tel ? 0 : 40), tel ? 150 : 150, k.passe - 0.2, K(0, 0, 1, `<g transform="rotate(-90)">${K(0, -48, tel ? 1.9 : 2.4, cle())}</g>`) + G(0, tel ? 76 : 96, etiq('le passe-partout', 22)), 'gauche', { z: k.agent - 0.3 })
        + IN(W / 2 + (tel ? 20 : 170), tel ? 330 : 280, k.promets - 0.1, `<g transform="rotate(-7)">${feuille(tel ? 300 : 320, 110, { f: '#ffe27a' })}${T(0, -6, '« Promets de ne pas', { s: 24, f: INK })}${T(0, 30, 't’en servir »', { s: 24, f: INK })}</g>`, 'pop', { z: k.agent - 0.3 })
        + IN(W / 2 + (tel ? 140 : 300), tel ? 420 : 330, k.promets + 1.2, ko(34), 'stamp', { z: k.agent - 0.3 })
        /* L'agent : une seule petite clé. */
        + `<g data-fx="fade" data-a="${k.agent - 0.2}" data-z="${k.pire - 0.4}">${G(tel ? 130 : 240, sol, perso('robot', tel ? 170 : 220))}</g>`
        + IN(tel ? 330 : 520, tel ? 420 : 300, k.juste - 0.3, crochet + cle() + G(0, 114, etiq('juste sa tâche', 21)), 'drop', { z: k.pire - 0.4 })
        + IN(W / 2 + (tel ? 0 : 140), tel ? 170 : 160, k.least - 0.1, terme('Least privilege', tel ? 'le moindre privilège :|juste ce qu’il faut' : 'le moindre privilège : juste ce qu’il faut', tel ? 400 : 440, VE), 'stamp', { z: k.pire - 0.4 })
        + IN(W / 2 + (tel ? 0 : 0), tel ? 130 : 110, k.agent, etiq('Pour un agent : pareil', 25), 'pop', { z: k.least - 0.3 })
        /* Le pire. */
        + `<g data-fx="fade" data-a="${k.pire - 0.3}" data-z="${k.inacceptable - 0.4}">${G(W / 2, tel ? 400 : 320, `<g data-id="ondes">${many(3, (i) => `<g data-id="o${i}">${C(0, 0, 100, 'none', `stroke="${RG}" stroke-width="5" vector-effect="non-scaling-stroke"`)}</g>`)}<g data-id="zone">${C(0, 0, 100, U('rg'))}</g></g>` + [[-1, -0.55, 'Dossiers'], [1, -0.55, 'Argent'], [-1, 0.75, 'Mails'], [1, 0.75, 'Clients']].map(([a, b, nom], i) => G(a * (tel ? 160 : 310), b * (tel ? 150 : 120), `<g data-id="c${i}">${etiq(nom, 21)}</g>`)).join('') + G(0, 78, perso('robot', tel ? 150 : 170)))}</g>`
        + IN(W / 2, tel ? 112 : 100, k.pire, etiq('Imagine le pire', 25), 'pop', { z: k.blast - 0.3 })
        + IN(W / 2, tel ? 168 : 150, k.trompe, etiq('il se trompe…', 21), 'rise', { z: k.blast - 0.3 })
        + IN(W / 2, tel ? 216 : 196, k.manipule - 0.2, etiq('…ou on le manipule', 21, { tf: RG }), 'rise', { z: k.blast - 0.3 })
        + IN(W / 2, tel ? 140 : 130, k.blast - 0.1, terme('Blast radius', 'jusqu’où vont les dégâts', tel ? 380 : 420), 'stamp', { z: k.inacceptable - 0.4 })
        /* Impossible, pas déconseillé. */
        + IN(W / 2 - (tel ? 0 : 200), tel ? 210 : 250, k.inacceptable - 0.2, `<g data-id="avis">${feuille(270, 130, { f: '#ffe27a' })}${T(0, -12, 'Merci de ne pas|supprimer', { s: 25, f: INK })}</g>` , 'pop')
        + IN(W / 2 - (tel ? 0 : 200), tel ? 310 : 380, k.deconseille - 0.2, etiq('Déconseillé : non', 22, { tf: RG }), 'stamp')
        + IN(W / 2 + (tel ? 0 : 220), tel ? 500 : 300, k.impossible - 0.4, mur(0, 0) + G(0, -44, K(0, 0, 1.5, cadenas())) + G(0, 92, etiq('Impossible : oui', 24, { tf: VE })), 'leve'),
      tick(t, $) {
        const p0 = $('p0'); if (p0) p0.setAttribute('transform', `translate(${n(-pw / 2)} 0) scale(${n(1 - pr(t, k.chambre + 0.4, 0.8) * 0.55)} 1) translate(${n(pw / 2)} 0)`);
        const c = $('cartev'); if (c) { const p = pr(t, k.carte, Math.max(0.6, k.chambre - k.carte + 0.3), E.io); c.setAttribute('transform', `translate(${n(lerp(W / 2, xs[0] + pw * 0.34, p))} ${n(lerp(tel ? 200 : 180, sol - ph * 0.34, p))}) rotate(${n((1 - p) * -14)}) scale(${n(1.5 - p * 0.6)})`); c.style.opacity = t > k.carte && t < k.passe - 0.2 ? 1 : 0; }
        const g = pr(t, k.degats - 0.2, 2.4), R0 = 0.4 + g * (tel ? 1.7 : 2.6);
        const z = $('zone'); if (z) z.setAttribute('transform', `scale(${n(R0)})`);
        for (let i = 0; i < 3; i++) { const o = $('o' + i); if (o) { const q = (t * 0.45 + i / 3) % 1; o.setAttribute('transform', `scale(${(q * R0).toFixed(3)})`); o.style.opacity = 1 - q; } }
        for (let i = 0; i < 4; i++) { const e = $('c' + i); if (e) { const q = pr(t, k.degats + 0.2 + i * 0.3, 0.3); e.setAttribute('transform', `rotate(${n(q * (i % 2 ? 9 : -9) + Math.sin(t * 20 + i) * 2 * q * (1 - cl((t - k.degats - 2) / 1)))}) scale(${n(1 + q * 0.12)})`); } }
        const a = $('avis'); if (a) { const q = pr(t, k.deconseille + 0.3, 0.8, E.in); a.setAttribute('transform', `rotate(${n(q * 18)}) translate(0 ${n(q * 40)})`); a.style.opacity = 1 - q * 0.6; }
      },
    };
  };

  /* 3. Trente cartes : le tableau se remplit. */
  plans['Trente cartes'] = ({ k, W, H, tel }) => {
    const col = tel ? 6 : 10, ex = tel ? 66 : 62, ey = tel ? 78 : 104, bw = tel ? 440 : 680, bh = tel ? 430 : 350, by = tel ? 330 : 262;
    const pos = (i) => [W / 2 + (i % col - (col - 1) / 2) * ex, by - (bh / 2 - 52) + Math.floor(i / col) * ey];
    const heure = (i) => (i < 3 ? k.trois - 0.5 + i * 0.15 : i < 23 ? k.vingt - 0.5 + (i - 3) * 0.07 : i === 23 ? k.test : i === 24 ? k.autre : i === 25 ? k.autre + 0.8 : k.personne + (i - 26) * 0.2);
    const cles = many(30, (i) => { const [x, y] = pos(i); return G(x, y, `<g data-fx="fade" data-a="${heure(i) + 0.3}">${K(0, 0, tel ? 0.6 : 0.72, `<g data-id="h${i}">${C(0, 30, 46, U('rg'))}</g>` + crochet)}</g>` + IN(0, 0, heure(i), K(0, 0, tel ? 0.6 : 0.72, AMB('sway', 3, 3 + (i % 4) * 0.4, cle(i === 23 ? 'rouge' : i > 2 && i < 23 ? 'acier' : 'laiton'), i * 0.11)), 'drop')); });
    const liasse = many(9, (i) => G(i * 3 - 12, -i * 11, `<g data-fx="drop" data-a="${k.notices + i * 0.12}">${feuille(120, 40)}${lignes(-44, -8, 88, 2, 11)}</g>`));
    return {
      html: IN(W / 2, by, 0, planche(bw, bh), 'fade') + cles
        + IN(W / 2, tel ? 84 : 66, 0.2, `<g data-id="compte">${etiq('30 outils', 26)}</g>`, 'pop')
        + IN(W / 2 + (tel ? 0 : 0), tel ? 590 : 478, k.service - 0.2, etiq(tel ? 'Un service branché :|+ 20 outils' : 'Un service branché pour un besoin : + 20 outils', 22), 'rise', { z: k.test - 0.2 })
        + IN(W / 2, tel ? 590 : 478, k.test - 0.1, etiq(tel ? 'Un outil de test resté…' : 'Un outil de test resté… « il servira bien un jour »', 22), 'rise', { z: k.personne - 0.2 })
        + IN(W / 2, tel ? 590 : 478, k.personne - 0.1, etiq('Personne n’a rien décidé.', 25, { tf: RG }), 'stamp', { z: k.deux - 0.2 })
        + IN(tel ? 120 : 250, tel ? 662 : 486, k.deux + 0.2, liasse + G(0, 30, etiq('30 notices à relire', 21)), 'rise', { z: k.facons - 0.3 })
        + IN(tel ? 360 : 700, tel ? 590 : 452, k.ressemblent - 0.2, G(-30, -4, K(0, 0, 0.8, cle('acier'))) + G(30, -4, K(0, 0, 0.8, cle('acier'))) + `<g data-fx="stamp" data-a="${k.erreurs}">${G(0, 24, T(0, 0, '?', { s: 54, f: '#ffe27a', w: 900 }))}</g>` + G(0, 82, etiq(tel ? 'se ressemblent' : 'ils se ressemblent : erreurs', 21)), 'pop', { z: k.facons - 0.3 })
        + IN(W / 2, tel ? 620 : 478, k.facons - 0.1, terme('30 outils', 'trente façons de faire des dégâts', tel ? 420 : 460), 'stamp'),
      tick(t, $) {
        const c = $('compte'); if (c) { const q = t < k.trente ? 3 : Math.round(lerp(3, 30, pr(t, k.trente, 1.2, E.lin))); const v = Math.max(3, Math.min(30, q)); c.querySelector('text').textContent = `${v} outils`; }
        for (let i = 0; i < 30; i++) { const h = $('h' + i); if (h) h.style.opacity = cl((t - k.facons - (i % col) * 0.07) / 0.4) * (0.7 + 0.3 * Math.sin(t * 5 + i)); }
      },
    };
  };

  /* 4. Retirer. */
  plans['Retirer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), xs = tel ? [118, 240, 362] : [380, 590, 800], y = tel ? 300 : 230, bas = (i) => (tel && i === 1 ? 84 : 0);
    const usages = [['lire_ticket', '41 000 fois', 'laiton', VE], ['chercher_aide', '22 000 fois', 'laiton', VE], ['supprimer_client', '1 fois', 'rouge', RG]];
    const liste = feuille(128, 160) + T(0, -50, 'La liste', { s: 21, f: INK }) + lignes(-46, -30, 92, 5);
    return {
      html: questions(0, W, tel, k.questions - 0.6)
        + qui(tel ? 88 : 112, sol, tel ? 140 : 200, 0.1, 'albert', 'Albert', { fx: 'gauche' })
        + IN(tel ? 240 : 250, tel ? 480 : 300, k.albert, `<g transform="rotate(-5)">${liste}</g>`, 'pop', { z: k.compte - 0.3 })
        + IN(W / 2 + (tel ? 0 : 110), tel ? 250 : 220, k.retirer - 0.4, terme('Peut-on le retirer ?', 'la première question', tel ? 400 : 440, OR), 'stamp', { z: k.compte - 0.3 })
        + IN(tel ? 240 : 590, y + (tel ? 24 : 28), k.compte - 0.3, planche(tel ? 450 : 680, tel ? 340 : 262), 'rise', { z: k.verifie - 0.4 })
        + `<g data-fx="fade" data-a="0" data-z="${k.verifie - 0.4}">${usages.map(([nom, nb, c, coul], i) => IN(xs[i], y - 58, k.compte + i * 0.35, `<g data-id="u${i}">${crochet + AMB('sway', 3, 3 + i, cle(c), i * 0.3)}</g>` + G(0, 112 + bas(i), etiq(nom, tel ? 19 : 20)) + `<g data-fx="stamp" data-a="${i === 2 ? k.fois : k.trois + i * 0.3}">${G(0, 154 + bas(i), etiq(nb, tel ? 21 : 24, { tf: coul, c: coul }))}</g>`, 'drop')).join('')}</g>`
        + IN(xs[2], y - 58, k.retire - 0.1, vide(), 'fade', { z: k.verifie - 0.4 })
        + IN(tel ? 310 : 600, tel ? 524 : 418, k.trois - 0.2, etiq('usage sur trois mois', 20), 'pop', { z: k.trop - 0.2 })
        + IN(tel ? 320 : 690, tel ? 528 : 420, k.trop - 0.1, etiq('Celle de trop.', 24, { tf: RG }), 'stamp', { z: k.retire - 0.2 })
        + IN(tel ? 330 : 590, tel ? 610 : 444, k.retire - 0.3, R(-74, -26, 148, 60, U('bois'), `rx="8" ${K2}`) + R(-54, -26, 108, 10, INK) + T(0, 16, 'Retiré', { s: 25, f: '#ffe9b0' }), 'rise', { z: k.verifie - 0.4 })
        + IN(tel ? 300 : 570, tel ? 690 : 502, k.detourner - 0.5, etiq('personne ne peut le détourner', 20, { tf: VE }), 'pop', { z: k.verifie - 0.4 })
        /* La même porte. */
        + IN(tel ? 310 : 660, sol, k.verifie - 0.3, porte(tel ? 150 : 180, tel ? 290 : 300, 'Supprimer') + G(0, -150, K(0, 0, 1.6, cadenas())), 'rise')
        + IN(tel ? 160 : 400, tel ? 250 : 230, k.verifie + 0.2, `<g data-id="autre">${G(0, 0, '<g transform="rotate(-90)">' + K(0, -40, 1.1, cle('acier')) + '</g>')}</g>` + G(0, 56, etiq('un autre outil ?', 21)), 'gauche')
        + IN(tel ? 240 : 360, tel ? 150 : 150, k.porte - 0.2, etiq(tel ? 'Ouvre-t-il la même porte ?' : 'Est-ce qu’il ouvre la même porte ?', 23), 'stamp'),
      tick(t, $) {
        const u = $('u2'); if (u) { const p = pr(t, k.retire, 0.9, E.in); const y0 = tel ? 610 : 444; u.setAttribute('transform', `translate(${n(p * ((tel ? 330 : 590) - xs[2]))} ${n(p * (y0 - y + 48) - Math.sin(p * Math.PI) * 60)}) rotate(${n(p * 200)}) scale(${n(1 - p * 0.5)})`); u.style.opacity = p < 0.98 ? 1 : 0; }
        const a = $('autre'); if (a) { const p = pr(t, k.porte - 0.6, 0.8, E.io); a.setAttribute('transform', `translate(${n(p * (tel ? 60 : 130) + Math.sin(t * 3) * 6)} ${n(p * (tel ? 60 : 40))})`); }
      },
    };
  };

  /* 5. En pleine conversation : un long rouleau. */
  plans['En pleine conversation'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), rx = tel ? 148 : 300, rw = tel ? 250 : 320;
    const rouleau = R(-rw / 2, 0, rw, tel ? 440 : 380, PAP, K2) + many(8, (i) => G(i % 2 ? 26 : -26, 30 + i * (tel ? 52 : 45), R(-rw / 2 + 50, -16, rw - 100, 32, i % 2 ? '#d8c8f0' : '#cfe8da', `rx="12" ${K2}`) + L(`M${-rw / 2 + 66} 0h${rw - 150}`, '#8a7a9a', 5))) + R(-rw / 2 - 16, -14, rw + 32, 24, U('bois'), `rx="12" ${K2}`) + `<g data-id="scan">${R(-rw / 2, -14, rw, 28, RG, 'opacity=".45"')}</g>`;
    const kx = tel ? 392 : 690;
    return {
      html: IN(rx, tel ? 110 : 80, 0, rouleau, 'rise', { z: k.apres - 0.2 })
        + IN(kx, tel ? 230 : 190, 0.3, planche(tel ? 156 : 240, 210) + G(0, -52, crochet + `<g data-id="cle">${cle('rouge')}</g>` + vide() .replace('<path', '<path data-id="trou"')) + G(0, 66, etiq('l’outil', 20)), 'pop')
        + IN(W / 2 + (tel ? 0 : 180), tel ? 380 : 352, k.interdit - 0.2, etiq('Interdit en pleine conversation', tel ? 21 : 23, { tf: RG, c: RG }), 'stamp', { z: k.mauvais - 0.2 })
        + IN(W / 2 + (tel ? 0 : 200), tel ? 440 : 408, k.enlever, etiq('L’enlever de la liste ?', 21), 'rise', { z: k.mauvais - 0.2 })
        + IN(tel ? 120 : 720, tel ? 586 : 372, k.mauvais - 0.1, ko(34) + G(0, 68, etiq('Mauvais moment', 22, { tf: RG })), 'stamp', { z: k.laisse - 0.3 })
        + IN(tel ? 380 : 555, tel ? 390 : 488, k.relit, etiq(tel ? 'tout relire' : 'Claude relit tout', 22), 'pop', { z: k.laisse - 0.3 })
        + many(8, (i) => `<g data-id="p${i}" opacity="0">${piece(17)}</g>`)
        + IN(tel ? 380 : 110, tel ? 446 : 150, k.prix - 0.2, etiq('au prix fort', 23, { tf: RG }), 'stamp', { z: k.laisse - 0.3 })
        + qui(tel ? 390 : 890, sol, tel ? 150 : 180, 0.5, 'robot', '', { z: k.apres - 0.2 })
        + IN(kx, tel ? 225 : 185, k.refuser, cadenas(), 'stamp', { z: k.apres - 0.2 })
        + `<g data-id="appel" opacity="0">${etiq('appel', 21)}</g>`
        + IN(tel ? 352 : 560, tel ? 480 : 380, k.code - 0.4, R(-64, -30, 128, 64, U('acier'), `rx="12" ${K2}`) + T(0, 10, 'ton code', { s: 22, f: INK }), 'leve', { z: k.apres - 0.2 })
        + IN(tel ? 352 : 560, tel ? 550 : 450, k.code + 0.3, etiq('Refusé', 24, { tf: RG }), 'stamp', { z: k.apres - 0.2 })
        + IN(tel ? 240 : 360, tel ? 420 : 280, k.apres - 0.1, terme('Conversation suivante', 'là, tu l’enlèves', tel ? 420 : 440, VE), 'droite'),
      tick(t, $) {
        const s = $('scan'); if (s) { const p = cl((t - k.relit + 0.3) / 2.6); s.setAttribute('transform', `translate(0 ${n(p * (tel ? 420 : 360))})`); s.style.opacity = p > 0 && p < 1 ? 1 : 0; }
        for (let i = 0; i < 8; i++) { const c = $('p' + i); if (!c) continue; const p = cl((t - k.relit - i * 0.22) / 0.9); const x0 = rx + rw / 2 - 20, y0 = 140 + i * 40; c.setAttribute('transform', `translate(${n(lerp(x0, x0 + 110 + (i % 3) * 30, p))} ${n(y0 - Math.sin(p * Math.PI) * 60 + p * p * 120)})`); c.style.opacity = p > 0 && p < 1 ? 1 : 0; }
        const cleg = $('cle'), tr = $('trou'), parti = (t > k.enlever + 0.2 && t < k.laisse - 0.2) || t > k.apres + 0.6; if (cleg) cleg.style.opacity = parti ? 0 : 1; if (tr) tr.style.opacity = parti ? 1 : 0;
        const a = $('appel'); if (a) { const p = cl((t - k.refuser) / 0.8), q = cl((t - k.refuser - 0.8) / 0.6); const x0 = tel ? 390 : 870, x1 = tel ? 420 : 660, y0 = tel ? 470 : 300, y1 = tel ? 430 : 360; a.setAttribute('transform', `translate(${n(lerp(x0, x1, p) + q * 40)} ${n(lerp(y0, y1, p) - q * 60)}) rotate(${n(q * 30)})`); a.style.opacity = t > k.refuser && t < k.apres - 0.3 ? 1 : 0; }
      },
    };
  };

  /* 6. Réduire : l'avoir borné, la notice et le code, l'argent qui sort. */
  plans['Réduire'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const jauge = R(-34, -130, 68, 260, '#0c1e18', `rx="20" ${K2}`) + `<g data-id="niveau">${R(-26, 0, 52, 1, U('laiton'), 'rx="6"')}</g>` + L('M-50-40H50', RG, 7) + G(0, -158, etiq('50 € au plus', 24, { tf: RG, c: RG }));
    const guichet = R(-100, -130, 200, 130, U('bois'), `rx="6" ${K2}`) + R(-116, -148, 232, 24, U('boisc'), `rx="6" ${K2}`) + T(0, -74, 'Ton code', { s: 30, f: '#ffe9b0' }) + R(-60, -50, 120, 30, '#17100a', 'rx="6"') + T(0, -28, 'dit non', { s: 22, f: '#ff8a96' });
    return {
      html: questions(1, W, tel, 0.1)
        + IN(cx, tel ? 320 : 280, k.reduire - 0.2, terme('Peut-on le réduire ?', 'la deuxième question', tel ? 400 : 440, OR), 'stamp', { z: k.avoir - 0.3 })
        + `<g data-fx="fade" data-a="${k.avoir - 0.3}" data-z="${k.ecrit - 0.3}">${G(tel ? 130 : 260, tel ? 300 : 230, crochet + cle() + G(0, 118, etiq('offrir un avoir', 21)))}</g>`
        + IN(tel ? 350 : 500, tel ? 410 : 310, k.cinquante - 0.5, jauge, 'leve', { z: k.ecrit - 0.3 })
        + IN(tel ? 150 : 760, tel ? 600 : 260, k.fois - 0.2, feuille(200, 130) + T(0, -20, '1 fois', { s: 44, f: INK, w: 900 }) + T(0, 30, 'par commande', { s: 21, f: BRUN }), 'stamp', { z: k.ecrit - 0.3 })
        + IN(cx, tel ? 150 : 150, k.ecrit - 0.1, etiq('Où est-ce qu’on l’écrit ?', 25), 'pop', { z: k.argent - 0.3 })
        + IN(tel ? 130 : 270, tel ? 330 : 310, k.notice - 0.2, `<g data-id="notice">${feuille(180, 200)}${T(0, -66, 'La notice', { s: 25, f: INK })}${lignes(-64, -38, 128, 5)}</g>` + `<g data-fx="fade" data-a="${k.aide}">${G(0, 132, etiq(tel ? 'aide à demander' : 'aide Claude à bien demander', 20))}</g>`, 'gauche', { z: k.argent - 0.3 })
        + IN(tel ? 340 : 680, tel ? 560 : 420, k.code - 0.3, guichet, 'leve', { z: k.argent - 0.3 })
        + `<g data-id="dem" opacity="0">${etiq('80 € ?', 24)}</g>`
        + IN(tel ? 340 : 680, tel ? 352 : 220, k.code + 0.9, ko(30), 'stamp', { z: k.argent - 0.3 })
        + IN(cx, tel ? 170 : 160, k.argent - 0.1, etiq('De l’argent sort pour de bon', 25, { tf: RG }), 'pop')
        + many(6, (i) => `<g data-id="e${i}" opacity="0">${piece(19)}</g>`)
        + IN(tel ? 150 : 370, tel ? 350 : 300, k.rembours - 0.2, feuille(220, 140) + T(0, -30, 'Remboursement', { s: 25, f: INK, max: 200 }) + lignes(-80, -8, 160, 2) + `<g data-fx="stamp" data-a="${k.valide + 0.3}">${G(0, 40, `<g transform="rotate(-10)">${R(-66, -22, 132, 40, 'none', `stroke="${VE}" stroke-width="5" rx="8"`)}${T(0, 8, 'VALIDÉ', { s: 27, f: VE, w: 900 })}</g>`)}</g>`, 'pop')
        + qui(tel ? 360 : 700, sol, tel ? 170 : 210, k.rembours + 0.3, 'virginie', 'une personne', { fx: 'droite' })
        + IN(cx - (tel ? 0 : 100), tel ? 490 : 440, k.valide, etiq(tel ? 'à chaque fois' : 'une personne valide à chaque fois', 24, { tf: VE }), 'stamp'),
      tick(t, $) {
        const g = $('niveau'); if (g) { const h = 170 * pr(t, k.cinquante - 0.1, 0.8, E.back), r = g.firstChild; r.setAttribute('y', n(124 - h)); r.setAttribute('height', n(Math.max(0, h))); }
        const d = $('dem'); if (d) { const p = pr(t, k.code, 0.9, E.io), q = cl((t - k.code - 1) / 0.5); d.setAttribute('transform', `translate(${n(lerp(tel ? 130 : 400, tel ? 340 : 680, p) - q * 70)} ${n(lerp(tel ? 500 : 340, tel ? 390 : 252, p) - q * 20)}) rotate(${n(-q * 24)})`); d.style.opacity = t > k.code && t < k.argent - 0.3 ? 1 : 0; }
        for (let i = 0; i < 6; i++) { const e = $('e' + i); if (!e) continue; const a = k.argent + i * 0.25, p = (((t - a) / 2.2) % 1 + 1) % 1; e.setAttribute('transform', `translate(${n((tel ? 30 : 60) + p * (tel ? 150 : 180))} ${n((tel ? 260 : 240) + Math.sin(p * 9 + i) * 14 + i * 8)})`); e.style.opacity = t > a && t < k.valide ? 1 - p : 0; }
      },
    };
  };

  /* 7. Remplacer : le passe-partout et les petites clés. */
  plans['Remplacer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const casiers = (id) => many(3, (j) => many(3, (i) => G(-92 + i * 92, -60 + j * 60, R(-43, -27, 86, 54, U('bois'), `rx="5" ${K2}`) + `<g data-id="${id}${j * 3 + i}">${R(-43, -27, 86, 54, '#ffd257', 'rx="5" opacity=".9"')}</g>` + C(0, 0, 7, U('laiton'), K2))));
    const bx = tel ? 240 : 650, by = tel ? 520 : 300;
    const gk = (txt, c, s = 1) => `<g transform="rotate(-90)">${K(0, -44 * s, s, cle(c))}</g>` + G(0, 58, etiq(txt, 23));
    const dests = [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1]];
    return {
      html: questions(2, W, tel, 0.1)
        + IN(cx, tel ? 330 : 280, k.remplacer - 0.2, terme('Peut-on le remplacer ?', 'la troisième question', tel ? 420 : 460, OR), 'stamp', { z: k.requete - 0.8 })
        + `<g data-fx="fade" data-a="${k.requete - 0.8}" data-z="${k.mails - 0.4}">${G(bx, by, planche(tel ? 340 : 330, 250) + casiers('d'))}${G(bx, by + (tel ? 150 : 150), etiq('la base', 21))}</g>`
        + IN(tel ? 240 : 250, tel ? 170 : 190, k.requete - 0.5, `<g data-id="gros">${gk('run_sql', 'rouge', tel ? 2.1 : 2.4)}</g>`, 'gauche', { z: k.mienne - 0.3 })
        + IN(tel ? 240 : 260, tel ? 290 : 330, k.passe - 0.1, etiq('un passe-partout', 23, { tf: RG }), 'stamp', { z: k.lire - 0.2 })
        + IN(tel ? 240 : 260, tel ? 290 : 330, k.lire - 0.1, etiq(tel ? 'pour lire une commande' : 'il servait juste à lire une commande', 21), 'rise', { z: k.mienne - 0.3 })
        + IN(tel ? 240 : 250, tel ? 190 : 210, k.mienne - 0.2, gk('get_my_order', 'laiton', 1.3) + G(0, 100, etiq('lire ma commande', 20)), 'drop', { z: k.mails - 0.4 })
        + IN(bx, by, k.une, `<g data-fx="stamp" data-a="${k.autre}">${G(-92, -60, cadenas())}${G(92, 60, cadenas())}${G(92, -60, cadenas())}</g>` + ok(24), 'stamp', { z: k.mails - 0.4 })
        /* Les mails. */
        + `<g data-fx="fade" data-a="${k.mails - 0.3}" data-z="${k.envoyer - 0.1}">${IN(cx, tel ? 190 : 150, k.mails - 0.2, gk('send_email', 'rouge', 1.3), 'pop')}${IN(cx, tel ? 320 : 280, k.mails, etiq('écrit à n’importe qui', 22, { tf: RG }), 'pop')}${many(6, (i) => `<g data-id="m${i}">${enveloppe()}</g>`)}</g>`
        + IN(tel ? 240 : 250, tel ? 190 : 200, k.envoyer - 0.1, gk('save_reply_draft', 'laiton', 1.3), 'gauche')
        + IN(tel ? 240 : 520, tel ? 400 : 300, k.brouillon - 0.2, feuille(200, 170) + T(0, -50, 'Brouillon', { s: 29, f: INK, w: 900 }) + lignes(-70, -26, 140, 4), 'rise')
        + qui(tel ? 240 : 790, sol, tel ? 150 : 200, k.client - 0.3, 'client', 'ce client', { fx: 'droite' })
        + IN(tel ? 240 : 520, tel ? 680 : 440, k.client + 0.4, etiq('et personne d’autre', 24, { tf: VE }), 'stamp'),
      tick(t, $) {
        for (let i = 0; i < 9; i++) { const d = $('d' + i); if (!d) continue; const tous = t < k.mienne - 0.3 ? pr(t, k.requete + i * 0.12, 0.3) : 0, un = i === 4 ? pr(t, k.mienne + 0.4, 0.4) : 0; d.style.opacity = Math.max(tous, un); }
        const g = $('gros'); if (g) g.setAttribute('transform', `rotate(${n(Math.sin(t * 2.2) * 4)})`);
        for (let i = 0; i < 6; i++) { const m = $('m' + i); if (!m) continue; const p = ((t * 0.4 + i / 6) % 1), [a, b] = dests[i]; m.setAttribute('transform', `translate(${n(cx + a * p * (tel ? 200 : 380))} ${n((tel ? 440 : 370) + b * p * (tel ? 130 : 110) - p * 30)}) rotate(${n(a * p * 25)}) scale(${n(0.5 + p * 0.6)})`); m.style.opacity = cl(p * 5) * (1 - cl((p - 0.8) * 5)); }
      },
    };
  };

  /* 8. Trois portes. */
  plans['Trois portes'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), pw = tel ? 112 : 136, ph = tel ? 230 : 260, xs = tel ? [90, 240, 390] : [300, 510, 720];
    const noms = [['Disponible', 'il voit|l’outil ?', k.voit], ['Approuvé', tel ? 'sans|demander ?' : 'ça part sans|demander ?', k.part], ['Autorisé', 'le système|accepte ?', k.systeme]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.solide - 0.2}">` + noms.map(([nom, q, a], i) => IN(xs[i], sol, 0.3 + i * 0.5, porte(pw, ph, String(i + 1), { id: 'q' + i }), 'leve') + IN(xs[i], sol - ph - 52, a - 0.1, etiq(nom, tel ? 22 : 25), 'drop', { z: k.allowed - 0.3 }) + IN(xs[i], sol + (tel ? 36 : 32), a + 0.2, etiq(q, tel ? 19 : 20), 'rise', { z: k.reglage - 0.2 })).join('') + '</g>'
        + qui(tel ? 240 : 100, tel ? 644 : sol, tel ? 130 : 180, 0.2, 'robot', '', { z: k.portes })
        + IN(W / 2, tel ? 130 : 100, k.piege, etiq('Claude → trois portes → l’action', tel ? 21 : 26), 'pop', { z: k.voit - 0.2 })
        + IN(W / 2, tel ? 112 : 96, k.voit - 0.1, etiq('Attention au piège', 23, { tf: RG }), 'pop', { z: k.reglage - 0.2 })
        + IN(xs[0], sol - ph * 0.6, k.voit + 0.2, EL(0, 0, 34, 20, PAP, K2) + C(0, 0, 12, VI, K2) + C(0, 0, 5, INK), 'stamp', { z: k.solide - 0.2 })
        + IN(xs[1], sol - ph * 0.6, k.part + 0.2, ok(26), 'stamp', { z: k.solide - 0.2 })
        + IN(xs[2], sol - ph * 0.6, k.systeme + 0.2, K(0, 0, 1.2, cadenas()), 'stamp', { z: k.solide - 0.2 })
        + IN(W / 2, tel ? 128 : 116, k.allowed - 0.1, terme('allowedTools', 'Agent SDK : approuve, ne limite pas', tel ? 420 : 460), 'stamp', { z: k.solide - 0.2 })
        + IN(tel ? 240 : 150, tel ? 568 : 250, k.croit, etiq(tel ? 'Il limite l’agent ? Non.' : 'Il limite|l’agent ?', 23, { tf: RG }), 'pop', { z: k.solide - 0.2 })
        + IN(tel ? 240 : 510, tel ? 670 : 502, k.vasy - 0.2, etiq('« ceux-là, vas-y sans demander »', 21, { tf: VE }), 'stamp', { z: k.solide - 0.2 })
        /* La dernière porte : une porte de coffre. */
        + IN(tel ? 300 : 640, tel ? 360 : 300, k.solide - 0.1, C(0, 0, tel ? 150 : 170, U('acier'), K2) + C(0, 0, tel ? 124 : 142, '#5a7a70', K2) + many(12, (i) => C(Math.cos(i / 12 * 6.283) * (tel ? 137 : 156), Math.sin(i / 12 * 6.283) * (tel ? 137 : 156), 6, INK)) + `<g data-id="volant">${many(3, (i) => `<g transform="rotate(${i * 60})">${L('M-76 0H76', INK, 16)}${L('M-76 0H76', '#dfa640', 9)}</g>`)}${C(0, 0, 26, U('laiton'), K2)}</g>`, 'droite')
        + IN(tel ? 240 : 640, tel ? 128 : 82, k.solide, etiq(tel ? 'La plus solide : le système' : 'La porte la plus solide : le système', 23), 'pop')
        + qui(tel ? 80 : 240, sol, tel ? 160 : 210, k.solide + 0.3, 'robot', '', { fx: 'gauche' })
        + IN(tel ? 240 : 320, tel ? 178 : 190, k.lire - 0.1, etiq('compte : lecture seule', tel ? 20 : 22, { c: VE }), 'pop')
        + `<g data-id="ecr" opacity="0">${etiq('écrire', 25, { tf: RG })}</g>`
        + IN(tel ? 340 : 840, tel ? 540 : 420, k.echoue, etiq('écrire : échec', 25, { tf: RG, c: RG }), 'stamp')
        + IN(tel ? 240 : 420, tel ? 670 : 504, k.decide - 0.5, etiq(tel ? 'peu importe sa décision' : 'peu importe ce que Claude a décidé', 21), 'rise'),
      tick(t, $) {
        const q = $('q1'); if (q) q.setAttribute('transform', `translate(${n(-pw / 2)} 0) scale(${n(1 - pr(t, k.vasy, 0.7) * 0.6)} 1) translate(${n(pw / 2)} 0)`);
        const e = $('ecr'); if (e) { const p = pr(t, k.echoue - 0.6, 0.7, E.io), r = cl((t - k.echoue - 0.1) / 0.5); e.setAttribute('transform', `translate(${n(lerp(tel ? 110 : 300, tel ? 260 : 540, p) - r * 50)} ${n((tel ? 440 : 420) + r * r * 40)}) rotate(${n(-r * 20)})`); e.style.opacity = t > k.echoue - 0.6 ? 1 - r * 0.5 : 0; }
        const v = $('volant'); if (v) v.setAttribute('transform', `rotate(${n(t > k.echoue ? Math.sin((t - k.echoue) * 22) * 7 * (1 - cl((t - k.echoue) / 1.2)) : t * 4)})`);
      },
    };
  };

  /* 9. Lire n'est pas écrire : la grosse clé sciée en trois. */
  plans['Lire n\'est pas écrire'] = ({ k, W, H, tel }) => {
    const cx = W / 2, xs = tel ? [90, 240, 390] : [220, 480, 740], y = tel ? 290 : 230;
    const grosse = (a) => ['lire', 'modifier', 'supprimer'].map((nom, i) => IN((i - 1) * (tel ? 140 : 190), 150, a[i], etiq(nom, 24, { tf: i === 2 ? RG : INK }), 'rise')).join('');
    const tiers = [['lire_client', 'librement', 'laiton', VE, k.libre], ['modifier_client', 'avec une règle', 'laiton', OR, k.regle], ['supprimer_client', 'pas pour lui', 'rouge', RG, k.paslui]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.coupe + 0.25}">${IN(cx, tel ? 250 : 220, 0.1, `<g data-id="grosse"><g transform="rotate(-90)">${K(0, -52, tel ? 2.6 : 3.3, cle())}</g></g>`, 'drop')}${IN(cx, tel ? 110 : 100, k.seul - 0.1, etiq('gérer_client : un seul outil', 25), 'pop', { z: k.coupe - 0.35 })}${G(cx, tel ? 250 : 220, grosse([k.lire, k.modifier, k.supprimer]))}</g>`
        + IN(cx, tel ? 500 : 466, k.pratique, etiq('Pratique ?', 25), 'pop', { z: k.danger - 0.1 })
        + IN(cx, tel ? 500 : 466, k.danger, etiq('Dangereux.', 30, { tf: RG, c: RG }), 'stamp', { z: k.coupe - 0.2 })
        + IN(tel ? 240 : 160, tel ? 590 : 190, k.approuves, ok(30) + G(0, 56, etiq(tel ? 'approuvé pour lire…' : 'approuvé|pour lire…', 20)), 'stamp', { z: k.coupe - 0.2 })
        + IN(tel ? 240 : 800, tel ? 662 : 190, k.approuves + 1.4, ko(30) + G(0, tel ? -2 : 56, tel ? '' : etiq('… approuvé|pour supprimer', 20, { tf: RG })) + (tel ? G(0, 40, etiq('… et pour supprimer', 20, { tf: RG })) : ''), 'stamp', { z: k.coupe - 0.2 })
        + `<g data-id="scie" opacity="0">${F('M-110-10H70V26H-110Z', U('acier'), K2) + L('M-110 26l9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10 9 10 9-10', INK, 2.5) + R(66, -26, 54, 56, U('bois'), `rx="14" ${K2}`)}</g>`
        + IN(cx, tel ? 110 : 96, k.coupe, etiq('Coupe-le en trois', 27), 'pop', { z: k.garder - 0.3 })
        + tiers.map(([nom, q, c, coul, a], i) => IN(xs[i], y - 30, k.coupe + 0.2 + i * 0.15, planche(tel ? 140 : 220, tel ? 250 : 260) + G(0, -66, `<g data-fx="fade" data-a="${a - 0.2}">${crochet + AMB('sway', 3, 3 + i, cle(c), i / 3)}</g>`) + G(0, tel ? 80 : 84, etiq(tel ? nom.replace('_', '_|') : nom, tel ? 20 : 20, { l: tel ? 132 : undefined })), 'rise', { z: k.garder - 0.3 }) + IN(xs[i], y + (tel ? 140 : 160), a, etiq(q, tel ? 20 : 24, { tf: coul === OR ? BRUN : coul, c: coul }), 'stamp', { z: k.garder - 0.3 })).join('')
        + IN(xs[1] + (tel ? 40 : 70), y - 30, k.regle + 0.2, R(-14, -52, 28, 110, U('boisc'), `rx="4" ${K2}`) + many(8, (i) => L(`M-14 ${-40 + i * 12}h${i % 2 ? 9 : 15}`, INK, 2)), 'pop', { z: k.garder - 0.3 })
        + IN(xs[2], y - 40, k.paslui, K(0, 0, 1.4, cadenas(RG)), 'stamp', { z: k.garder - 0.3 })
        /* Un même trousseau pour un même risque. */
        + IN(cx, tel ? 280 : 230, k.garder - 0.1, C(0, -20, 80, 'none', `stroke="${INK}" stroke-width="16"`) + C(0, -20, 80, 'none', 'stroke="#dfa640" stroke-width="9"') + [-1, 0, 1].map((i) => G(i * 58, 56 - Math.abs(i) * 16, AMB('sway', 7, 2.6 + i * 0.3, K(0, 0, 1.15, cle()), i * 0.3))).join(''), 'pop')
        + IN(cx, tel ? 110 : 88, k.garder, etiq('Même risque : on peut garder ensemble', tel ? 19 : 25), 'drop')
        + IN(cx, tel ? 490 : 430, k.ticket - 0.5, etiq(tel ? 'trois façons de|chercher un ticket' : 'trois façons de chercher un ticket', 24, { c: VE }), 'rise'),
      tick(t, $) {
        const g = $('grosse'); if (g) g.setAttribute('transform', `rotate(${n(t > k.danger && t < k.danger + 1.5 ? Math.sin(t * 24) * 3 : Math.sin(t * 1.4) * 2)})`);
        const s = $('scie'); if (s) { const p = cl((t - k.coupe + 0.9) / 1.1); s.setAttribute('transform', `translate(${n(cx - 30 + Math.sin(t * 20) * 30)} ${n((tel ? 150 : 110) + p * 120)}) rotate(8)`); s.style.opacity = p > 0 && p < 1 ? 1 : 0; }
      },
    };
  };

  /* 10. Le client 4412 : les casiers numérotés. */
  plans['Je suis le client 4412'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), col = tel ? 3 : 4, cw = tel ? 104 : 110, cx0 = tel ? 240 : 680, cy0 = tel ? 350 : 160;
    const nums = [4401, 4407, 4412, 4418, 4423, 4430, 4436, 4441, 4447, 4452, 4458, 4461].slice(0, col * 3);
    const casiers = many(col * 3, (i) => { const x = (i % col - (col - 1) / 2) * cw, y = Math.floor(i / col) * 80; return G(x, y, R(-cw / 2 + 5, -34, cw - 10, 70, U('bois'), `rx="6" ${K2}`) + (nums[i] === 4412 ? `<g data-id="ouvert">${R(-cw / 2 + 5, -34, cw - 10, 70, U('or'))}${R(-cw / 2 + 5, -34, cw - 10, 70, 'none', `stroke="${RG}" stroke-width="5" rx="6"`)}</g>` : '') + R(-28, -24, 56, 24, PAP, 'rx="4"') + T(0, -5, String(nums[i]), { s: 20, f: INK }) + C(0, 18, 6, U('laiton'), K2)); });
    const msg = feuille(tel ? 320 : 330, 130) + T(0, -14, '« Je suis le client 4412,|montrez-moi mon dossier. »', { s: 23, f: INK, max: 300 });
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.hotel - 0.3}">${IN(cx0, cy0 + 80, 0.2, planche(tel ? 360 : 490, tel ? 246 : 280), 'fade')}${G(cx0, cy0, casiers)}</g>`
        + IN(tel ? 240 : 230, tel ? 128 : 150, k.message - 0.2, msg, 'gauche', { z: k.hotel - 0.3 })
        + qui(tel ? 90 : 100, tel ? 690 : sol, tel ? 140 : 190, k.message, 'voleur', 'qui ?', { z: k.hotel - 0.3 })
        + qui(tel ? 400 : 330, tel ? 690 : sol, tel ? 140 : 180, k.demande - 0.4, 'robot', '', { z: k.hotel - 0.3 })
        + `<g data-id="num" opacity="0">${etiq('4412', 28, { tf: RG, c: RG })}</g>`
        + IN(tel ? 240 : 250, tel ? 222 : 262, k.demande, etiq('lire_dossier(numéro)', 23), 'pop', { z: k.hotel - 0.3 })
        + IN(tel ? 240 : 660, tel ? 276 : 430, k.bon - 0.3, etiq(tel ? 'pas forcément le bon !' : 'Et ce n’est peut-être pas le bon !', 22, { tf: RG, c: RG }), 'stamp', { z: k.hotel - 0.3 })
        /* La carte sait quelle chambre. */
        + IN(tel ? 240 : 300, sol, k.hotel - 0.2, porte(tel ? 140 : 160, tel ? 260 : 290, 'Ta chambre', { id: 'ch' }), 'rise', { z: k.devient - 0.2 })
        + IN(tel ? 380 : 500, tel ? 460 : 320, k.hotel + 0.6, K(0, 0, 1.4, carteH()), 'droite', { z: k.devient - 0.2 })
        + IN(tel ? 240 : 670, tel ? 150 : 200, k.hotel + 0.3, etiq(tel ? 'Pas de « quelle|chambre ? »' : 'On ne demande pas « quelle chambre ? »', 23), 'pop', { z: k.devient - 0.2 })
        + IN(tel ? 240 : 670, tel ? 250 : 290, k.carte, etiq('La carte le sait.', 28, { tf: VE }), 'stamp', { z: k.devient - 0.2 })
        /* L'outil sans numéro. */
        + IN(tel ? 240 : 440, tel ? 190 : 200, k.devient - 0.1, terme('lire_mon_dossier()', 'aucun numéro à remplir', tel ? 420 : 440, VE), 'stamp')
        + IN(tel ? 240 : 440, tel ? 330 : 350, k.sans, `<g transform="rotate(-90)">${K(0, -48, 2, cle())}</g>`, 'gauche')
        + qui(tel ? 360 : 780, sol, tel ? 180 : 210, k.connecte - 0.9, 'client', 'connecté', { fx: 'droite' })
        + IN(tel ? 130 : 440, tel ? 500 : 444, k.connecte - 0.4, R(-96, -34, 192, 68, U('acier'), `rx="14" ${K2}`) + T(0, -6, 'ton code sait', { s: 21, f: INK }) + T(0, 22, 'qui est là', { s: 21, f: INK }), 'leve'),
      tick(t, $) {
        const o = $('ouvert'); if (o) o.style.opacity = pr(t, k.recopie + 1.1, 0.4);
        const m = $('num'); if (m) { const p = pr(t, k.recopie, 1.1, E.io); const x1 = cx0 + (2 - (col - 1) / 2) * cw, y1 = cy0; m.setAttribute('transform', `translate(${n(lerp(tel ? 300 : 290, x1, p))} ${n(lerp(tel ? 165 : 150, y1 + 44, p) - Math.sin(p * Math.PI) * 60)})`); m.style.opacity = t > k.recopie && t < k.hotel - 0.3 ? 1 : 0; }
        const c = $('ch'); if (c) c.setAttribute('transform', `translate(${-(tel ? 70 : 80)} 0) scale(${n(1 - pr(t, k.carte, 0.8) * 0.55)} 1) translate(${tel ? 70 : 80} 0)`);
      },
    };
  };

  /* 11. Celui qui lit, celui qui agit : deux pièces et un passe-plat. */
  plans['Celui qui lit, celui qui agit'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel);
    const piece_ = (x, y, w, h, c) => R(x, y, w, h, c, `rx="14" ${K2}`) + R(x + 10, y + h - 26, w - 20, 16, U('bois'), 'rx="4"');
    const A = tel ? { x: 22, y: 70, w: 436, h: 240 } : { x: 40, y: 70, w: 360, h: 400 }, B = tel ? { x: 22, y: 450, w: 436, h: 240 } : { x: 560, y: 70, w: 360, h: 400 };
    const H_ = tel ? 140 : 210;
    const page = feuille(76, 96) + lignes(-26, -28, 52, 4, 16) + G(0, 40, T(0, 0, 'web', { s: 19, f: RG }));
    const stagX = tel ? 350 : 690;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.attention - 0.2}">` + IN(0, 0, 0.1, piece_(A.x, A.y, A.w, A.h, '#21324a') + piece_(B.x, B.y, B.w, B.h, '#2c3a26'), 'fade')
        + qui(tel ? 360 : 280, A.y + A.h - 14, H_, k.deux - 0.4, 'robot', '') + qui(tel ? 120 : 660, B.y + B.h - 14, H_, k.deux - 0.2, 'robot', '')
        + IN(tel ? 120 : 220, A.y + 40, k.lit - 0.1, etiq('Le lecteur', 25), 'drop') + IN(tel ? 360 : 740, B.y + 40, k.ecrit - 0.1, etiq('Le rédacteur', 25), 'drop')
        + [0, 1, 2].map((i) => IN((tel ? 70 : 100) + i * (tel ? 70 : 44), (tel ? 190 : 230) + i * 14, k.lit + i * 0.25, AMB('bob', 5, 3 + i, page, i / 3), 'gauche')).join('')
        + IN(tel ? 360 : 740, tel ? 640 : 224, k.ecrit + 0.2, feuille(130, 80) + T(0, -10, 'brouillon', { s: 20, f: INK }) + lignes(-46, 4, 92, 2, 14), 'pop')
        + IN(tel ? 360 : 220, tel ? 106 : 166, k.rien, etiq('aucune action', 21, { tf: RG, c: RG }), 'stamp')
        + IN(tel ? 138 : 740, tel ? 486 : 166, k.jamais, etiq('ne voit jamais la page', tel ? 19 : 21, { tf: VE, c: VE }), 'stamp')
        + IN(W / 2, tel ? 380 : 280, k.entre - 0.2, R(-76, -60, 152, 120, U('bois'), `rx="10" ${K2}`) + R(-56, -40, 112, 56, '#ffe9a8', `rx="6" ${K2}`) + L('M-20-14a15 15 0 1 0 30 0a15 15 0 1 0-30 0M6-3l16 14', INK, 6) + G(0, 40, etiq('ton code', 22)), 'leve')
        + `<g data-id="fiche" opacity="0">${feuille(54, 38)}${lignes(-18, -8, 36, 2, 12)}</g>` + '</g>'
        /* La poche du stagiaire. */
        + IN(tel ? 240 : 480, tel ? 112 : 92, k.attention - 0.1, etiq(tel ? 'Subagent sans liste|d’outils ?' : 'Agent SDK : un subagent sans liste d’outils ?', 23, { tf: RG }), 'pop')
        + qui(tel ? 130 : 260, sol, tel ? 200 : 270, k.attention, 'robot', 'le parent', { fx: 'gauche' })
        + qui(stagX, sol, tel ? 180 : 240, k.liste - 0.3, 'employe', 'le subagent', { fx: 'droite' })
        + IN(0, 0, k.attention + 0.4, `<g data-id="trousseau">${C(0, 0, 42, 'none', `stroke="${INK}" stroke-width="12"`)}${C(0, 0, 42, 'none', 'stroke="#dfa640" stroke-width="7"')}${[[-30, 28, 'laiton'], [0, 42, 'rouge'], [30, 28, 'acier']].map(([x, y, c]) => G(x, y, AMB('sway', 6, 2.4, K(0, 0, 0.8, cle(c)), x / 60))).join('')}</g>`, 'fade')
        + IN(tel ? 240 : 490, tel ? 220 : 180, k.herite - 0.1, etiq('il hérite de TOUT', 28, { tf: RG, c: RG }), 'stamp')
        + IN(tel ? 240 : 500, tel ? 694 : 516, k.stagiaire - 0.9, etiq(tel ? 'le passe-partout en poche' : 'le passe-partout dans la poche du stagiaire', 21), 'rise'),
      tick(t, $) {
        const f = $('fiche'); if (f) { const p = (((t - k.entre) / 2.4) % 1 + 1) % 1; const [x0, y0, x1, y1] = tel ? [200, 270, 280, 500] : [330, 270, 630, 270]; f.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p))})`); f.style.opacity = t > k.entre && t < k.attention - 0.2 ? cl(p * 6) * cl((1 - p) * 6) : 0; }
        const tr = $('trousseau'); if (tr) { const p = pr(t, k.herite - 0.5, 1.2, E.io), q = pr(t, k.stagiaire - 0.6, 0.7); const x0 = tel ? 180 : 360, x1 = stagX - (tel ? 10 : 10); const y0 = tel ? 420 : 300, y1 = tel ? 560 : 390; tr.setAttribute('transform', `translate(${n(lerp(x0, x1, p))} ${n(lerp(y0, y1, p) - Math.sin(p * Math.PI) * 120)}) scale(${n(lerp(1.3, 0.8, q))})`); }
      },
    };
  };

  /* 12. Le couteau suisse. */
  plans['Le couteau suisse'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2, cy = tel ? 330 : 290;
    const lames = [['M-9 0V-130L0-160 9-130V0Z', -75], ['M-7 0V-110h14V0ZM-7-110a16 16 0 1 1 14 0', -38], ['M-6 0V-100L-22-130-6-124V-140H6V-124L22-130 6-100V0Z', 0], ['M-4 0V-96q0-34 28-30-14 8-14 30-6 6-6 0V0Z', 38], ['M-8 0V-120h16V0ZM-8-112h-12v10h12ZM-8-88h-12v10h12ZM-8-64h-12v10h12Z', 75]];
    const couteau = lames.map(([d, a], i) => `<g transform="translate(${(i - 2) * 34} 0)"><g data-id="l${i}">${F(d, U('acier'), K2)}</g></g>`).join('') + R(-112, -14, 224, 74, U('rouge'), `rx="36" ${K2}`) + C(-82, 23, 8, U('laiton'), K2) + C(82, 23, 8, U('laiton'), K2) + R(-16, 8, 32, 32, '#fff', 'rx="7"') + L('M-9 16l8 7-8 7M2 32h9', INK, 3.5);
    const bocal = R(-170, -150, 340, 300, '#bfe8ff', `rx="20" fill-opacity=".12" stroke="#bfe8ff" stroke-width="5"`) + R(-184, -166, 368, 24, U('acier'), `rx="10" ${K2}`) + R(-184, 142, 368, 22, U('acier'), `rx="10" ${K2}`);
    return {
      html: IN(cx, cy + (tel ? 40 : 60), 0.1, K(0, 0, tel ? 1.15 : 1.25, couteau), 'rise', { z: k.explorer - 0.3 })
        + IN(cx, tel ? 110 : 94, k.bash - 0.1, terme('bash', 'le terminal : un couteau suisse', tel ? 400 : 440, OR), 'stamp', { z: k.explorer - 0.3 })
        + IN(cx, tel ? 560 : 462, k.tout, etiq('il sait presque tout faire', 24), 'pop', { z: k.explorer - 0.3 })
        /* La pièce fermée. */
        + IN(tel ? 240 : 380, tel ? 340 : 300, k.explorer - 0.2, bocal + G(-60, 140, perso('robot', 170)) + G(76, 50, K(0, 0, 0.5, couteau.replace(/data-id="l/g, 'data-x="l'))), 'pop', { z: k.payer - 0.3 })
        + IN(tel ? 240 : 380, tel ? 130 : 100, k.explorer, etiq('Explorer du code : parfait', 24, { tf: VE }), 'drop', { z: k.payer - 0.3 })
        + IN(tel ? 240 : 760, tel ? 530 : 200, k.piece, etiq('dans une pièce fermée', 22), 'droite', { z: k.payer - 0.3 })
        + IN(tel ? 240 : 760, tel ? 590 : 290, k.reseau, etiq('sans réseau ouvert', 22), 'droite', { z: k.payer - 0.3 })
        + IN(tel ? 240 : 760, tel ? 650 : 380, k.cle, etiq('sans clé puissante', 22), 'droite', { z: k.payer - 0.3 })
        /* Pour agir : non. */
        + [['payer', k.payer], ['envoyer', k.envoyer], ['supprimer', k.supprimer]].map(([m, a], i) => IN(tel ? 90 + i * 150 : 250 + i * 230, tel ? 150 : 130, a - 0.15, etiq(m, tel ? 22 : 28, { tf: RG, c: RG }), 'drop', { z: k.geste - 0.3 })).join('')
        + IN(cx, tel ? 320 : 280, k.ligne - 0.3, R(tel ? -215 : -300, -44, tel ? 430 : 600, 88, '#0a1410', `rx="12" stroke="${VE}" stroke-width="3"`) + T(tel ? -190 : -270, 12, '$', { s: 34, f: VE, a: 'start' }) + many(tel ? 5 : 7, (i) => R((tel ? -150 : -226) + i * 70, -10, 56 - (i % 3) * 10, 20, '#5a7a6a', 'rx="5"')) + AMB('flick', 1, 1.1, R(tel ? 196 : 274, -18, 10, 36, VE)), 'etire', { z: k.geste - 0.3 })
        + IN(cx, tel ? 420 : 370, k.ligne, etiq(tel ? 'une simple ligne de texte' : 'ton programme ne voit qu’une ligne de texte', 22), 'pop', { z: k.geste - 0.3 })
        + IN(tel ? 120 : 330, tel ? 540 : 450, k.efface - 1, etiq('elle lit ?', 28), 'rise', { z: k.geste - 0.3 })
        + IN(tel ? 340 : 630, tel ? 540 : 450, k.efface - 0.2, etiq('elle efface ?', 28, { tf: RG }), 'rise', { z: k.geste - 0.3 })
        + IN(cx, cy + (tel ? 40 : 50), k.payer - 0.3, K(0, 0, 1.1, couteau.replace(/data-id="l(\d)"/g, (m, i) => `transform="rotate(${lames[i][1]})"`)), 'pop', { z: k.ligne - 0.4 })
        + IN(cx + (tel ? 150 : 210), cy + (tel ? 140 : 130), k.payer + 0.2, ko(40), 'stamp', { z: k.ligne - 0.4 })
        /* Un outil à part. */
        + IN(cx, tel ? 110 : 96, k.geste - 0.1, etiq('Un geste à contrôler ? Un outil à part.', tel ? 19 : 26), 'pop')
        + [['bloqué', 'bloque', cadenas()], ['validé', 'valide', ok(28)], ['noté', 'note', feuille(46, 56) + lignes(-16, -16, 32, 3, 13)]].map(([nom, c, ico], i) => { const x = tel ? 88 + i * 152 : 260 + i * 220, y = tel ? 280 : 250; return IN(x, y, k.geste + 0.3 + i * 0.2, planche(tel ? 140 : 180, tel ? 250 : 270) + G(0, -66, crochet + cle()), 'drop') + IN(x, y + (tel ? 70 : 82), k[c] - 0.1, ico + G(0, tel ? 100 : 98, etiq(nom, 24)), 'stamp'); }).join('')
        + IN(cx, tel ? 600 : 490, k.apart - 0.3, etiq('fais-en un outil à part', 25, { tf: VE, c: VE }), 'rise'),
      tick(t, $) { lames.forEach(([, a], i) => { const l = $('l' + i); if (l) l.setAttribute('transform', `rotate(${n(a * pr(t, k.couteau - 0.6 + i * 0.28, 0.7, E.back) + Math.sin(t * 2 + i) * 2)})`); }); },
    };
  };

  /* 13. Cacher n'est pas retirer : le tiroir du catalogue. */
  plans['Cacher n\'est pas retirer'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), mx = tel ? 240 : 560, my = tel ? 450 : 330;
    const meuble = R(-150, -110, 300, 240, U('bois'), `rx="10" ${K2}`) + R(-168, -130, 336, 24, U('boisc'), `rx="6" ${K2}`) + [[-96, -96], [4, -96], [-96, 44], [4, 44]].map(([x, y]) => R(x, y, 92, 64, U('boisc'), `rx="5" ${K2}`) + R(x + 24, y + 14, 44, 18, PAP, 'rx="3"') + C(x + 46, y + 48, 7, U('laiton'), K2)).join('') + T(0, -113, 'catalogue', { s: 20, f: INK });
    const tiroir = R(-128, -34, 256, 72, U('boisc'), `rx="8" ${K2}`) + R(-46, -16, 92, 26, PAP, 'rx="4"') + T(0, 4, 'rangées', { s: 19, f: INK }) + C(0, 24, 8, U('laiton'), K2);
    const jetons = (q) => R(-26, -q, 52, q, U('laiton'), `rx="5" ${K2}`);
    return {
      html: qui(tel ? 72 : 120, sol, tel ? 150 : 210, 0.1, 'virginie', 'Virginie', { fx: 'gauche', z: k.demande - 0.3 })
        + IN(mx, my, k.catalogue - 0.8, meuble, 'rise', { z: k.demande - 0.3 })
        + [0, 1, 2, 3, 4, 5].map((i) => `<g data-id="k${i}" opacity="0">${K(0, 0, 0.7, cle(i === 2 ? 'rouge' : 'laiton'))}</g>`).join('')
        + `<g data-id="tir" opacity="0">${tiroir}</g>`
        + qui(tel ? 410 : 850, sol, tel ? 140 : 190, k.cherche - 0.4, 'robot', '', { fx: 'droite', z: k.demande - 0.3 })
        + IN(tel ? 240 : 560, tel ? 130 : 110, k.search - 0.1, terme('Tool search', 'Claude cherche les outils au besoin', tel ? 420 : 460, VI), 'stamp', { z: k.demande - 0.3 })
        + IN(tel ? 120 : 300, tel ? 260 : 220, k.tokens - 0.3, `<g data-id="jet">${jetons(1)}</g>` + G(0, 24, etiq('tokens : moins', 20, { tf: VE })), 'pop', { z: k.tiroir - 0.3 })
        + IN(tel ? 350 : 815, tel ? 270 : 230, k.sen - 0.4, etiq(tel ? 'il le trouve…|et s’en sert' : 'il peut le trouver…|et s’en servir', 22, { tf: RG, c: RG }), 'stamp', { z: k.tiroir - 0.3 })
        + IN(tel ? 240 : 560, tel ? 650 : 494, k.ferme, etiq(tel ? 'tiroir pas fermé à clé' : 'le tiroir n’est pas fermé à clé', 24, { tf: RG }), 'stamp', { z: k.demande - 0.3 })
        /* La balance des deux questions. */
        + IN(W / 2, tel ? 130 : 112, k.demande - 0.1, etiq('Demande-toi toujours :', 27), 'pop')
        + IN(tel ? 240 : 270, tel ? 280 : 290, k.place - 0.6, planche(tel ? 380 : 360, tel ? 220 : 250) + G(0, -20, K(0, 0, 1, many(3, (i) => G(-70 + i * 70, 0, R(-28, -34, 56, 68, U('boisc'), `rx="5" ${K2}`) + C(0, 14, 6, U('laiton'), K2))))) + G(0, tel ? 72 : 84, etiq('gagné de la place ?', 24)), 'gauche')
        + IN(tel ? 240 : 690, tel ? 540 : 290, k.pouvoir - 0.6, planche(tel ? 380 : 360, tel ? 220 : 250) + G(0, -66, vide()) + G(0, tel ? 72 : 84, etiq('ou retiré un pouvoir ?', 24, { tf: RG })), 'droite')
        + IN(tel ? 240 : 690, tel ? 680 : 470, k.pouvoir + 0.5, etiq('ce n’est pas pareil', 23), 'stamp'),
      tick(t, $) {
        const p = pr(t, k.sen - 1.3, 0.8), tr = $('tir'); if (tr) { tr.setAttribute('transform', `translate(${n(mx + p * 10)} ${n(my + 10 + p * 44)})`); tr.style.opacity = t > k.tiroir - 0.2 && t < k.demande - 0.3 ? 1 : 0; }
        for (let i = 0; i < 6; i++) { const e = $('k' + i); if (!e) continue; const a = k.catalogue - 0.5 + i * 0.22, q = pr(t, a + 0.9, 0.8, E.io), sort = i === 2 ? pr(t, k.sen - 0.6, 0.9, E.io) : 0;
          const x0 = mx - 150 + i * 60, y0 = my - 210; let x = lerp(x0, mx - 40 + i * 14, q), y = lerp(y0, my - 40, q);
          x = lerp(x, tel ? 400 : 780, sort); y = lerp(y, tel ? 520 : 350, sort) - Math.sin(sort * Math.PI) * 120;
          e.setAttribute('transform', `translate(${n(x)} ${n(y + Math.sin(t * 2 + i) * 4 * (1 - q))}) rotate(${n(sort * -40)})`); e.style.opacity = t > a && t < k.demande - 0.3 && (q < 0.95 || sort > 0) ? 1 : 0; }
        const j = $('jet'); if (j) { const h = lerp(140, 46, pr(t, k.tokens, 0.9, E.io)), r = j.firstChild; r.setAttribute('y', n(-h)); r.setAttribute('height', n(h)); }
      },
    };
  };

  /* 14. Trois droits ordinaires : trois clés, une fuite. */
  plans['Trois droits ordinaires'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const appli = (nom, x) => G(x, 0, R(-56, -56, 112, 112, '#2a5a8a', `rx="16" ${K2}`) + R(-40, -38, 80, 12, '#bfe8ff', 'rx="5"') + R(-40, -18, 54, 12, '#7fb8e0', 'rx="5"') + G(0, 28, K(0, 0, 0.36, `<g transform="rotate(-90)">${G(0, -30, cle())}</g>`)) + G(0, 88, etiq(nom, 19)));
    const P = tel ? [[240, 196], [240, 370], [240, 544]] : [[170, 270], [480, 270], [790, 270]];
    const tri = [[k.message, 'Lire un message', enveloppe(), OR], [k.donnees, tel ? 'Lire des données|privées' : 'Lire des données privées', R(-40, -38, 80, 76, U('bois'), `rx="8" ${K2}`) + [-24, 0, 24].map((y) => R(-30, y - 9, 60, 20, U('boisc'), `rx="4" ${K2}`) + C(0, y + 1, 4, U('laiton'))).join(''), VI], [k.envoyer, 'Envoyer dehors', R(-36, -40, 72, 80, '#9fd8ff', `rx="4" ${K2}`) + L('M0-40V40M-36 0H36', INK, 5) + L('M8 20L52-20M30-22h24v24', RG, 9), RG]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.code - 0.4}">${G(cx, tel ? 330 : 300, [['appli A', -1], ['appli B', 0], ['appli C', 1]].map(([nom, i]) => `<g data-fx="pop" data-a="${0.3 + (i + 1) * 0.3}">${appli(nom, i * (tel ? 150 : 220))}</g>`).join(''))}</g>`
        + IN(cx, tel ? 130 : 110, k.kube + 0.4, etiq('Comme dans Kubernetes', 24), 'pop', { z: k.rbac - 0.2 })
        + IN(cx, tel ? 530 : 460, k.admin, etiq(tel ? 'pas d’admin pour tous' : 'personne ne donne « admin » à toutes les applications', 21, { tf: RG }), 'rise', { z: k.code - 0.4 })
        + IN(cx, tel ? 140 : 130, k.rbac - 0.1, terme('RBAC', 'à chacun ses droits', tel ? 340 : 380, BL), 'stamp', { z: k.code - 0.4 })
        /* Une appli suit son code, un agent lit des textes. */
        + IN(tel ? 120 : 250, tel ? 260 : 270, k.code - 0.2, appli('une appli', 0) + G(0, 130, etiq('suit son code', 22)), 'gauche', { z: k.droits - 0.4 })
        + qui(tel ? 350 : 640, tel ? 480 : sol, tel ? 190 : 250, k.agent - 0.2, 'robot', '', { z: k.droits - 0.4 })
        + IN(tel ? 350 : 640, tel ? 130 : 110, k.agent, etiq(tel ? 'un agent : des textes' : 'un agent décide à partir de textes', 22), 'pop', { z: k.droits - 0.4 })
        + [0, 1, 2].map((i) => IN((tel ? 100 : 770) + i * (tel ? 100 : 40), (tel ? 560 : 210) + i * (tel ? 20 : 66), k.inconnus - 0.4 + i * 0.25, AMB('bob', 6, 3, enveloppe(i === 1 ? '#5a2a3c' : PAP) + (i === 1 ? T(0, 14, '?', { s: 34, f: '#ff9aa6', w: 900 }) : ''), i / 3), 'droite', { z: k.droits - 0.4 })).join('')
        + IN(tel ? 240 : 870, tel ? 660 : 430, k.inconnus, etiq('d’inconnus', 22, { tf: RG }), 'stamp', { z: k.droits - 0.4 })
        /* Les trois droits, puis la fuite. */
        + tri.map(([a, nom, ico, c], i) => IN(P[i][0], P[i][1], k.droits - 0.3 + i * 0.15, planche(tel ? 380 : 250, tel ? 150 : 220), 'rise') + IN(P[i][0] - (tel ? 110 : 0), P[i][1] - (tel ? 0 : 20), a - 0.15, K(0, 0, tel ? 0.95 : 1.15, ico), 'pop') + IN(P[i][0] + (tel ? 50 : 0), P[i][1] + (tel ? 0 : 70), a, etiq(nom, tel ? 19 : 19, { l: tel ? 240 : 236, c }), 'rise') + IN(P[i][0] + (tel ? 160 : 90), P[i][1] - (tel ? 52 : 80), k.normal + i * 0.15, ok(21), 'stamp', { z: k.ensemble })).join('')
        + IN(cx, tel ? 90 : 96, k.droits, etiq('Regarde ces trois droits', 24), 'pop', { z: k.trifecta - 0.3 })
        + DRAW(tel ? 'M60 226C20 286 20 296 60 344M60 400C20 460 20 470 60 520' : 'M230 240C300 180 360 180 420 240M540 240C610 180 670 180 730 240', RG, 12, k.ensemble, 1, `data-z="999"`)
        + `<g data-id="lettre" opacity="0">${R(-38, -26, 76, 52, '#5a2a3c', `rx="5" stroke="${RG}" stroke-width="4"`)}${L('M-38-24L0 8 38-24', '#ff9aa6', 4)}</g>`
        + IN(cx, tel ? 670 : 440, k.piege - 0.1, etiq(tel ? 'un message piégé…' : 'un message piégé demande les données…', 22, { tf: RG }), 'pop', { z: k.envoie - 0.1 })
        + IN(cx, tel ? 670 : 440, k.envoie, etiq('… et l’agent les envoie.', 24, { tf: RG, c: RG }), 'pop', { z: k.jamais - 0.2 })
        + IN(cx, tel ? 100 : 100, k.trifecta - 0.1, terme('Lethal trifecta', 'les trois ensemble font une fuite', tel ? 420 : 460), 'stamp', { z: k.jamais - 0.2 })
        + IN(cx, tel ? 100 : 100, k.jamais - 0.1, etiq(tel ? 'Jamais un par un.' : 'Ne regarde jamais les droits un par un', tel ? 24 : 28, { tf: RG }), 'drop')
        + IN(cx, tel ? 670 : 460, k.regarde - 0.3, etiq('Regarde ce qu’ils font ensemble', tel ? 22 : 27, { tf: VE, c: VE }), 'stamp'),
      tick(t, $) {
        const l = $('lettre'); if (l) { const p = cl((t - k.piege) / Math.max(1, k.envoie - k.piege)), q = cl((t - k.envoie) / 1.4); const x = p < 0.5 ? lerp(P[0][0] - (tel ? 110 : 0), P[1][0] - (tel ? 110 : 0), cl(p * 2)) : lerp(P[1][0] - (tel ? 110 : 0), P[2][0] - (tel ? 110 : 0), E.io(q)); const y = p < 0.5 ? lerp(P[0][1], P[1][1], cl(p * 2)) : lerp(P[1][1], P[2][1], E.io(q)); l.setAttribute('transform', `translate(${n(x + (tel ? 0 : 0))} ${n(y - 20 - Math.abs(Math.sin(t * 5)) * 10)})`); l.style.opacity = t > k.piege && t < k.jamais ? 1 : 0; }
      },
    };
  };

  /* 15. À toi. */
  plans['À toi'] = ({ k, blocs, t0, t1, W, H, tel }) => {
    const sol = SOL(tel), q = blocs.find((b) => b.t === 'question'), cx = W / 2;
    const rw = tel ? 440 : 600, ry = (i) => (tel ? 260 + i * 110 : 220 + i * 90);
    const choix = ['1. Une consigne : ne jamais envoyer', '2. Une personne valide chaque envoi', '3. Retirer l’outil d’envoi'];
    const rep = (i) => IN(cx, ry(i), q.options[i].a, `<g data-id="c${i}">${R(-rw / 2, -34, rw, 68, PAP, `rx="12" ${K2}`)}${G(-rw / 2 + 40, 0, K(0, -14, 0.46, cle(i === 2 ? 'laiton' : 'acier')))}${T(28, 8, choix[i], { s: tel ? 21 : 25, f: INK, max: rw - 110 })}</g>`, 'gauche');
    return {
      html: IN(cx, tel ? 110 : 100, k.toi - 0.2, terme('À toi !', 'un agent résume les mails', tel ? 360 : 400, OR), 'stamp', { z: t0 + (k.un - t0) * 1 - 0.2 })
        + `<g data-fx="fade" data-a="${k.resume - 0.3}" data-z="${k.un - 0.3}">${IN(tel ? 110 : 200, sol, k.resume - 0.2, perso('virginie', tel ? 180 : 220) + G(0, 4, etiq('Virginie', 20)), 'rise')}${IN(tel ? 360 : 500, sol, k.resume, perso('robot', tel ? 180 : 220), 'rise')}${IN(tel ? 240 : 360, tel ? 300 : 250, k.resume + 0.6, enveloppe() + G(0, 56, etiq('les mails du matin', 20)), 'pop', { z: k.envoi - 0.2 })}</g>`
        + IN(tel ? 240 : 760, tel ? 260 : 210, k.envoi - 0.2, crochet + cle('rouge') + G(0, 116, etiq('envoyer un mail', 21, { tf: RG })), 'drop', { z: k.piege - 0.4 })
        + IN(tel ? 240 : 360, tel ? 300 : 230, k.piege - 0.1, R(-70, -46, 140, 92, '#5a2a3c', `rx="8" stroke="${RG}" stroke-width="5"`) + L('M-70-42L0 10 70-42', '#ff9aa6', 5) + G(0, 78, etiq('« transfère tout »', 22, { tf: RG })), 'stamp', { z: k.un - 0.3 })
        + IN(cx, tel ? 110 : 120, k.un - 0.2, etiq(tel ? 'Un mail piégé.|Que faire ?' : 'Un mail piégé veut tout transférer. Que faire ?', 26), 'pop', { z: k.tentante - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.tentante - 0.2}">${[0, 1, 2].map(rep).join('')}</g>`
        + IN(cx + rw / 2 - 34, ry(2), k.reponse, ok(28), 'stamp', { z: k.tentante - 0.2 })
        + IN(cx + rw / 2 - 34, ry(0), k.reponse + 0.2, ko(22), 'stamp', { z: k.tentante - 0.2 }) + IN(cx + rw / 2 - 34, ry(1), k.reponse + 0.35, ko(22), 'stamp', { z: k.tentante - 0.2 })
        /* Pourquoi pas la deux. */
        + IN(cx, tel ? 120 : 110, k.tentante - 0.1, etiq(tel ? 'La 2 : tentante…' : 'La 2 est tentante, elle protège un peu', 27), 'pop', { z: k.garde - 0.2 })
        + IN(tel ? 240 : 270, tel ? 250 : 270, k.resumer - 0.1, vide() + G(0, 120, etiq(tel ? 'résumer : envoi inutile' : 'pour résumer : jamais besoin d’envoyer', 21)), 'pop', { z: k.garde - 0.2 })
        + IN(tel ? 240 : 700, tel ? 520 : 280, k.clique - 1.2, feuille(250, 170) + T(0, -40, 'Valider l’envoi ?', { s: 25, f: INK }) + R(-64, -8, 128, 50, VE, `rx="10" ${K2}`) + T(0, 27, 'OK', { s: 28 }) + `<g data-id="doigt">${F('M30 30l6 54 12-12 12 22 14-8-12-20h18z', '#fff', K2)}</g>` + G(0, 122, etiq('on clique sans lire', 22, { tf: RG })), 'pop', { z: k.garde - 0.2 })
        + IN(cx, tel ? 250 : 170, k.garde - 0.1, terme('La validation', tel ? 'pour les gestes utiles|qu’on ne peut pas annuler' : 'pour les gestes utiles qu’on ne peut pas annuler', tel ? 420 : 520, VE), 'stamp')
        + qui(cx, sol, tel ? 220 : 210, k.garde, 'virginie', ''),
      tick(t, $) {
        for (let i = 0; i < 3; i++) { const c = $('c' + i); if (c) c.style.opacity = i !== 2 && t > k.reponse ? 0.6 : 1; }
        const d = $('doigt'); if (d) d.setAttribute('transform', `translate(0 ${n(Math.abs(Math.sin(t * 9)) * -12)})`);
      },
    };
  };

  /* 16. À retenir. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), cx = W / 2;
    const regles = [[k.retire, 'Retire', 'ce qui ne sert pas', vide()], [k.reduis, 'Réduis', 'ce qui est trop large', G(0, 10, K(0, 0, 0.75, cle()))], [k.remplace, 'Remplace', 'ce qui ouvre tout', G(-18, 0, K(0, 0, 0.9, cle('rouge'))) + G(24, 20, K(0, 0, 0.6, cle()))]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.regle - 0.3}">${IN(tel ? 100 : 180, sol, k.client - 0.1, perso('client', tel ? 180 : 230), 'gauche')}${IN(tel ? 380 : 780, sol, 0.3, perso('robot', tel ? 180 : 230), 'droite')}</g>`
        + IN(tel ? 130 : 240, tel ? 340 : 210, k.oubliez - 0.2, bul('Oubliez-moi.', RG, 'g', 26), 'pop', { z: k.regle - 0.3 })
        + IN(tel ? 360 : 720, tel ? 250 : 230, k.claude - 0.5, bul(tel ? 'J’ai transmis votre|demande à Virginie.' : 'J’ai transmis votre demande|à Virginie.', VE, 'd', 22), 'pop', { z: k.regle - 0.3 })
        + IN(cx, tel ? 130 : 110, k.rien - 0.3, etiq(tel ? 'il ne peut rien faire d’autre' : 'Cette fois, il ne peut rien faire d’autre', 24, { tf: VE }), 'stamp', { z: k.regle - 0.3 })
        + IN(cx, tel ? 100 : 100, k.regle - 0.1, terme('La règle', 'à retenir', 300, OR), 'stamp')
        + regles.map(([a, mot, suite, ico], i) => { const x = tel ? cx : 190 + i * 290, y = tel ? 250 + i * 160 : 320; return IN(x, y, a - 0.2, planche(tel ? 430 : 266, tel ? 148 : 260) + G(tel ? -150 : 0, tel ? -34 : -70, ico) + T(tel ? 50 : 0, tel ? -4 : 50, mot, { s: tel ? 34 : 38, f: '#ffe27a', w: 900 }) + T(tel ? 50 : 0, tel ? 34 : 90, suite, { s: tel ? 21 : 20, f: '#fff6e0', max: tel ? 300 : 230 }), 'rise'); }).join(''),
    };
  };

  /* 17. Pour aller plus loin. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    const coupe = (txt) => { const i = [...txt.matchAll(/ /g)].map((m) => m.index).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]; return i ? txt.slice(0, i) + '|' + txt.slice(i + 1) : txt; };
    return {
      html: IN(W / 2, tel ? 120 : 100, 0.1, terme('Pour aller plus loin', 'trois portes à pousser', tel ? 420 : 460, OR), 'pop')
        + items.map((x, i) => { const deux = tel && x.titre.length > 26; return IN(W / 2, (tel ? 270 : 222) + i * (tel ? 128 : 92), Math.min(x.a, 1 + i * 2), `<a href="#/m/${x.vers}">${R(-w / 2, tel ? -54 : -40, w, tel ? 108 : 80, PAP, `rx="12" ${K2}`)}${G(-w / 2 + 40, -14, K(0, 0, 0.5, cle(['rouge', 'laiton', 'acier'][i])))}${T(22, tel ? -24 : -9, x.quoi, { s: 19, w: 600, f: BRUN, max: w - 100 })}${T(22, deux ? 6 : tel ? 16 : 23, deux ? coupe(x.titre) : x.titre, { s: tel ? 21 : 24, f: INK, max: w - 100 })}</a>`, 'droite'); }).join(''),
    };
  };

  /* D'un plan à l'autre, la porte de la loge coulisse : la scène monte, la suivante arrive du bas. */
  function passage({ p, H, avant, cur }) {
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(0 ${n(-e * H)})`); cur.setAttribute('transform', `translate(0 ${n((1 - e) * H)})`);
  }

  FM.films['outils-moindre-privilege'] = { defs, fond, plans, passage, dur: 0.8 };
})();
