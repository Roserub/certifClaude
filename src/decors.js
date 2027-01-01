/* Décors à l'essai, un par leçon : une scène qui rappelle son bâtiment et occupe la page d'un bord à l'autre (decor() dans app.js).
   « gens » : les personnages que la leçon présente pour la première fois, avec le nom que sa vidéo leur donne. Rien n'y bouge. */
globalThis.DECORS = (() => {
  const svg = (cl, vb, ar, corps) => `<svg class="${cl}" viewBox="${vb}" preserveAspectRatio="${ar}">${corps}</svg>`;
  const ciel = (corps) => svg('d-ciel', '0 0 1600 640', 'xMidYMin slice', corps), sol = (corps) => svg('d-sol', '0 0 1600 260', 'xMidYMax slice', corps);
  const gauche = (corps) => svg('d-g', '0 0 400 700', 'xMinYMax meet', corps), droite = (corps) => svg('d-d', '0 0 400 700', 'xMaxYMax meet', corps);
  /* Des nombres « au hasard » qui restent les mêmes d'une visite à l'autre. */
  const des = (graine) => () => (graine = (graine * 16807) % 2147483647) / 2147483647;
  const rond = (x, y, r, f, plus = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" ${plus}/>`;
  const halo = (id, c, o = 0.5) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const faisceau = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;

  /* ---------- Réponse à incident : l'hélicoptère des secours, la nuit, au-dessus de la ville ---------- */
  function incidents() {
    const h = des(11);
    const etoiles = Array.from({ length: 90 }, () => rond(h() * 1600, h() * 380, 0.8 + h() * 1.4, '#fff', `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`)).join('');
    const radar = [70, 140, 210].map((r) => `<circle cx="150" cy="330" r="${r}" fill="none" stroke="#4be3df" stroke-width="2" opacity=".22"/>`).join('') + '<path d="M150 330L150 120A210 210 0 0 1 332 225Z" fill="#4be3df" opacity=".1"/><path d="M150 330L332 225" stroke="#4be3df" stroke-width="3" opacity=".5"/>' + rond(250, 240, 6, '#ff5c7a') + rond(96, 270, 5, '#4be3df');
    let ville = '';
    for (let x = -10; x < 1600;) {
      const l = 50 + h() * 90, t = 60 + h() * 110;
      ville += `<rect x="${x.toFixed(0)}" y="${(225 - t).toFixed(0)}" width="${l.toFixed(0)}" height="${(t + 40).toFixed(0)}" fill="${h() > 0.5 ? '#170c36' : '#1f1044'}"/>`;
      for (let i = 12; i < l - 14; i += 20) for (let j = 14; j < t - 20; j += 26) if (h() > 0.72) ville += `<rect x="${(x + i).toFixed(0)}" y="${(225 - t + j).toFixed(0)}" width="8" height="11" fill="#ffd98a" opacity=".8"/>`;
      x += l + 4;
    }
    const ruban = `<defs><pattern id="inc-ruban" width="44" height="30" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><rect width="44" height="30" fill="#ffc83d"/><rect width="22" height="30" fill="#1a0b2e"/></pattern></defs><rect x="0" y="228" width="1600" height="32" fill="url(#inc-ruban)"/><rect x="0" y="226" width="1600" height="3" fill="#1a0b2e"/>`;
    const barriere = (x) => `<g transform="translate(${x} 150)"><path d="M14 40l-12 40M126 40l12 40" stroke="#e9e4ff" stroke-width="7" stroke-linecap="round"/><rect width="140" height="44" rx="7" fill="#fff3dc" stroke="#1a0b2e" stroke-width="4"/><path d="M14 2h24L20 42H4zM62 2h24L66 42H42zM110 2h24l-18 40H90z" fill="#e2364f"/><circle cx="16" cy="-12" r="11" fill="#ff5c7a" stroke="#1a0b2e" stroke-width="4"/><circle cx="124" cy="-12" r="11" fill="#5c9dff" stroke="#1a0b2e" stroke-width="4"/></g>`;
    return ciel(`<defs>${faisceau('inc-f', '#dff6ff')}${halo('inc-l', '#fff3dc', 0.35)}</defs>${etoiles}${rond(1330, 120, 90, 'url(#inc-l)')}${rond(1330, 120, 30, '#fff3dc')}${rond(1344, 110, 26, '#14103a')}${radar}<path d="M760 -20H960L1300 640ZM700 -20H830L300 640ZM1560 -20H1660L1340 640Z" fill="url(#inc-f)"/>`)
      + sol(`<defs>${halo('inc-r', '#ff2f55', 0.55)}${halo('inc-b', '#2f7bff', 0.55)}</defs><ellipse cx="300" cy="200" rx="360" ry="170" fill="url(#inc-r)"/><ellipse cx="1300" cy="200" rx="360" ry="170" fill="url(#inc-b)"/>${ville}${ruban}${barriere(230)}${barriere(1230)}`);
  }

  /* ---------- Multi-agents : la pieuvre, sous l'eau ---------- */
  function pieuvre() {
    const h = des(7);
    const bulles = Array.from({ length: 46 }, () => { const x = h() < 0.5 ? h() * 420 : 1180 + h() * 420, y = 40 + h() * 560, r = 4 + h() * 13; return rond(x, y, r, 'none', 'stroke="#bff3ff" stroke-width="2" opacity=".45"') + rond(x - r * 0.35, y - r * 0.35, r * 0.18, '#fff', 'opacity=".7"'); }).join('');
    const poisson = (x, y, k, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${k * s} ${k})"><path d="M0 0q30-26 66 0q-36 26-66 0zM64 0l24-17v34z" fill="${c}"/><circle cx="18" cy="-4" r="4" fill="#08243c"/></g>`;
    const banc = [[900, 90, 0.9, '#ffb03b'], [990, 140, 0.7, '#ffb03b'], [880, 185, 0.6, '#ffb03b'], [1320, 90, 0.8, '#4be3df', -1], [1400, 140, 0.6, '#4be3df', -1], [1500, 80, 0.5, '#4be3df', -1]].map((x) => poisson(...x)).join('');
    /* Un bras qui s'amincit, fait de ronds le long d'une courbe, avec ses ventouses du côté intérieur. */
    const bras = (P, r0, r1, sens) => {
      const pt = (t) => [0, 1].map((i) => (1 - t) ** 3 * P[0][i] + 3 * (1 - t) ** 2 * t * P[1][i] + 3 * (1 - t) * t * t * P[2][i] + t ** 3 * P[3][i]);
      let peau = '', bord = '', ventouses = '';
      for (let k = 0; k <= 90; k++) {
        const t = k / 90, [x, y] = pt(t), r = r0 + (r1 - r0) * t;
        bord += rond(x, y, r + 4, '#5a1650'); peau += rond(x, y, r, '#e4559f');
        if (k % 7 === 3 && k < 86) { const [a, b] = pt(Math.min(1, t + 0.01)), n = Math.hypot(a - x, b - y) || 1, dx = (-(b - y) / n) * sens, dy = ((a - x) / n) * sens; ventouses += rond(x + dx * r * 0.52, y + dy * r * 0.52, r * 0.34, '#ffc4df', 'stroke="#a72d70" stroke-width="2.5"'); }
      }
      return bord + peau + ventouses;
    };
    const algue = (x, t, c) => `<path d="M${x} 262q-34 ${-t * 0.28} 0 ${-t * 0.5}t0 ${-t * 0.5}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round"/>`;
    const corail = (x, c, k = 1) => `<g transform="translate(${x} 245) scale(${k})" fill="none" stroke="${c}" stroke-linecap="round"><path d="M0 0v-70" stroke-width="18"/><path d="M0-30q-34-4-34-46M0-44q36-2 36-40M-22-50q-22 0-26-22M20-56q0-22 16-34" stroke-width="12"/></g>`;
    return ciel(`<defs>${faisceau('pv-f', '#bff3ff')}</defs><path d="M330-20H430L120 640ZM560-20H720L620 640ZM1290-20H1360L1150 640ZM1420-20H1500L1500 640Z" fill="url(#pv-f)"/>${bulles}${banc}`)
      + sol(`<path d="M0 225q200-42 420-6t420-4t400 0t360-10v55H0z" fill="#a8693f"/><path d="M0 244q230-26 460 0t470-2t350-2t320-6v26H0z" fill="#7a4630"/>${[[40, 190, '#2fbf8f'], [78, 130, '#23946f'], [300, 150, '#2fbf8f'], [520, 100, '#23946f'], [1090, 140, '#2fbf8f'], [1330, 200, '#23946f'], [1372, 140, '#2fbf8f'], [1560, 170, '#23946f']].map((a) => algue(...a)).join('')}${corail(180, '#ff6f9f', 1.25)}${corail(420, '#ff9f45', 0.85)}${corail(1180, '#ff9f45', 1.1)}${corail(1460, '#ff6f9f', 1.3)}<path d="M640 236l9 18 20 3-15 13 4 20-18-10-18 10 4-20-15-13 20-3z" fill="#ffd36b" transform="translate(0 -30) scale(1 .95)"/>`)
      + gauche(bras([[-40, 330], [170, 250], [30, 520], [190, 520]], 38, 7, 1) + bras([[-40, 80], [150, 60], [20, 230], [120, 270]], 26, 5, 1))
      + droite(bras([[440, 160], [230, 100], [390, 330], [250, 370]], 34, 6, -1) + bras([[450, 520], [280, 440], [350, 660], [210, 640]], 30, 6, -1));
  }

  /* ---------- Tool use : la grande roue, à la fête foraine ---------- */
  function foire() {
    const h = des(23), COUL = ['#ffd96b', '#ff6f9f', '#4be3df', '#c59bff'];
    const guirlande = (x0, y0, x1, y1, creux, n) => { let s = `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + creux} ${x1} ${y1}" fill="none" stroke="#1a0b2e" stroke-width="4"/>`; for (let k = 1; k < n; k++) { const t = k / n, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + creux) + t * t * y1, c = COUL[k % 4]; s += rond(x, y + 13, 24, c, 'opacity=".16"') + rond(x, y + 12, 9, c) + `<rect x="${(x - 4).toFixed(0)}" y="${y.toFixed(0)}" width="8" height="6" fill="#1a0b2e"/>`; } return s; };
    const ballon = (x, y, c, dx) => `<path d="M${x} ${y + 40}q${dx} 60 ${-dx * 0.4} 150" fill="none" stroke="#e9e4ff" stroke-width="2" opacity=".6"/><ellipse cx="${x}" cy="${y}" rx="34" ry="42" fill="${c}" stroke="#1a0b2e" stroke-width="4"/><path d="M${x - 6} ${y + 46}h12l-6-8z" fill="${c}"/><ellipse cx="${x - 12}" cy="${y - 14}" rx="7" ry="12" fill="#fff" opacity=".45"/>`;
    const tente = (x, l, t, c) => {
      const y = 245 - t, n = 6, w = l / n;
      let s = `<rect x="${x}" y="${y + 46}" width="${l}" height="${t - 46}" fill="#fff3dc"/>`;
      for (let i = 0; i < n; i += 2) s += `<rect x="${x + i * w}" y="${y + 46}" width="${w}" height="${t - 46}" fill="${c}"/>`;
      s += `<path d="M${x - 12} ${y + 52}L${x + l / 2} ${y - 22}L${x + l + 12} ${y + 52}Z" fill="#fff3dc"/>`;
      for (let i = 0; i < n; i += 2) s += `<path d="M${x + l / 2} ${y - 22}L${x - 12 + (i * (l + 24)) / n} ${y + 52}h${(l + 24) / n}Z" fill="${c}"/>`;
      for (let i = 0; i < n; i++) s += `<path d="M${x - 12 + (i * (l + 24)) / n} ${y + 52}q${(l + 24) / n / 2} 24 ${(l + 24) / n} 0z" fill="${i % 2 ? '#fff3dc' : c}" stroke="#1a0b2e" stroke-width="2.5"/>`;
      return s + `<path d="M${x + l / 2} ${y - 22}v-34l30 10-30 10" fill="#ffd96b" stroke="#1a0b2e" stroke-width="3"/><path d="M${x + l * 0.36} 245v-40q${l * 0.14}-26 ${l * 0.28} 0v40z" fill="#2a1048"/>`;
    };
    const confettis = Array.from({ length: 70 }, () => { const x = h() < 0.5 ? h() * 460 : 1140 + h() * 460, y = 150 + h() * 440; return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="10" height="5" rx="1.5" fill="${COUL[Math.floor(h() * 4)]}" opacity=".7" transform="rotate(${(h() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }).join('');
    let cloture = ''; for (let x = 0; x < 1600; x += 34) cloture += `<path d="M${x} 260v-34l9-12 9 12v34z" fill="#3a1a55"/>`;
    return ciel(guirlande(-40, -6, 560, 6, 56, 16) + guirlande(560, 6, 1100, 0, 48, 14) + guirlande(1100, 0, 1650, 12, 60, 15) + confettis)
      + sol(`<defs>${halo('fo-l', '#ffcf7a', 0.5)}</defs><ellipse cx="800" cy="250" rx="760" ry="150" fill="url(#fo-l)"/>${tente(40, 190, 170, '#e2364f')}${tente(270, 130, 130, '#7c4bd1')}${tente(1180, 130, 130, '#2f9f8f')}${tente(1360, 200, 180, '#e2364f')}${cloture}`)
      + gauche(ballon(70, 150, '#ff6f9f', 18) + ballon(140, 95, '#4be3df', -14) + ballon(188, 180, '#ffd96b', 10));
  }

  /* ---------- Les prompts : la machine à écrire, sur le bureau, sous la lampe ---------- */
  function ecriture() {
    const h = des(5);
    /* Une feuille tapée, reprise au crayon rouge. */
    const feuille = (x, y, r, k, marque) => {
      let lignes = ''; for (let i = 0; i < 8; i++) lignes += `<rect x="20" y="${30 + i * 24}" width="${(70 + h() * 90).toFixed(0)}" height="7" rx="3" fill="#7a5a4a" opacity=".75"/>`;
      const MARQUES = ['<path d="M16 81h150M16 129h96" stroke="#e2364f" stroke-width="6" stroke-linecap="round"/>', '<ellipse cx="74" cy="106" rx="66" ry="17" fill="none" stroke="#e2364f" stroke-width="5"/><path d="M142 104q22-8 30-34" fill="none" stroke="#e2364f" stroke-width="5" stroke-linecap="round"/>', '<path d="M22 160q9-9 18 0t18 0t18 0t18 0t18 0t18 0" fill="none" stroke="#e2364f" stroke-width="5"/><path d="M150 190l12 14 24-32" fill="none" stroke="#2f9f6f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'];
      return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><rect x="6" y="9" width="200" height="244" rx="6" fill="#0d0418" opacity=".4"/><rect width="200" height="244" rx="6" fill="#fff3c8"/>${lignes}${MARQUES[marque]}</g>`;
    };
    const touche = (x, y, l, r = 36) => `<g transform="translate(${x} ${y})"><ellipse cy="9" rx="${r}" ry="${r * 0.8}" fill="#1a0b2e"/><circle r="${r}" fill="#fff3dc" stroke="#c9b8f2" stroke-width="7"/><text y="${r * 0.34}" text-anchor="middle" font-size="${r * 0.95}" font-weight="800" fill="#3a1a55">${l}</text></g>`;
    let bois = '<rect x="0" y="178" width="1600" height="82" fill="#6b3a22"/><rect x="0" y="178" width="1600" height="7" fill="#a8693f"/>'; for (let x = 60; x < 1600; x += 230) bois += `<path d="M${x} 206h${(70 + h() * 90).toFixed(0)}M${x + 90} 234h${(40 + h() * 80).toFixed(0)}" stroke="#4a2414" stroke-width="5" stroke-linecap="round"/>`;
    const encre = '<g transform="translate(1238 96)"><rect x="0" y="34" width="84" height="74" rx="14" fill="#2b1a6a" stroke="#c9b8f2" stroke-width="5"/><rect x="22" y="14" width="40" height="24" rx="5" fill="#c98a26" stroke="#1a0b2e" stroke-width="4"/><rect x="14" y="58" width="56" height="28" rx="5" fill="#fff3c8"/><path d="M28 72h28" stroke="#3a1a55" stroke-width="5" stroke-linecap="round"/></g>';
    const crayon = '<g transform="translate(1340 192) rotate(-9)"><rect width="190" height="22" rx="4" fill="#e2364f" stroke="#1a0b2e" stroke-width="3"/><path d="M190 0l34 11-34 11z" fill="#f0c9a8" stroke="#1a0b2e" stroke-width="3"/><path d="M213 7l11 4-11 4z" fill="#e2364f"/><rect x="-22" width="22" height="22" rx="4" fill="#ff9fc0" stroke="#1a0b2e" stroke-width="3"/></g>';
    return ciel(feuille(70, 300, -13, 0.95, 0) + feuille(300, 420, 9, 0.62, 2) + feuille(1350, 200, 11, 0.86, 1) + feuille(1180, 110, -8, 0.5, 2) + feuille(30, 60, 7, 0.4, 1) + feuille(1500, 70, -15, 0.55, 0))
      + sol(`<defs>${halo('ec-l', '#ffd98a', 0.45)}</defs><ellipse cx="260" cy="190" rx="430" ry="150" fill="url(#ec-l)"/>${bois}${touche(96, 150, 'A')}${touche(184, 166, 'Z', 30)}${touche(262, 146, 'E', 34)}${touche(1132, 160, 'R', 30)}${touche(1480, 126, '?', 34)}${encre}${crayon}`)
      + gauche('<path d="M108 392L-40 700H330L196 378z" fill="#ffd98a" opacity=".13"/><path d="M40 690q40-22 80 0z" fill="#c98a26" stroke="#1a0b2e" stroke-width="5"/><path d="M80 678L30 500 128 372" fill="none" stroke="#c98a26" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M104 340q52-34 94 6l10 40-112 16z" fill="#2f9f6f" stroke="#1a0b2e" stroke-width="6" stroke-linejoin="round"/><ellipse cx="153" cy="394" rx="52" ry="12" fill="#fff3c8" transform="rotate(-8 153 394)"/>');
  }

  /* La trousse des décors des fichiers decors-*.js : mêmes calques, plus de quoi poser les formes. */
  const n0 = (v) => Math.round(v * 10) / 10;
  const R = (x, y, l, h, f, plus = '') => `<rect x="${n0(x)}" y="${n0(y)}" width="${n0(l)}" height="${n0(h)}" fill="${f}" ${plus}/>`;
  const F = (d, f, plus = '') => `<path d="${d}" fill="${f}" ${plus}/>`;
  const L = (d, c, e, plus = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const G = (x, y, corps, s = 1, a = 0, plus = '') => `<g transform="translate(${n0(x)} ${n0(y)})${a ? ` rotate(${n0(a)})` : ''}${s !== 1 ? ` scale(${s})` : ''}" ${plus}>${corps}</g>`;
  const T = (x, y, txt, taille, f, plus = '') => `<text x="${n0(x)}" y="${n0(y)}" text-anchor="middle" font-size="${taille}" font-weight="800" fill="${f}" ${plus}>${txt}</text>`;
  const fois = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const etoiles = (h, n, y, c = '#fff') => fois(n, () => rond(h() * 1600, h() * y, 0.8 + h() * 1.4, c, `opacity="${(0.25 + h() * 0.6).toFixed(2)}"`));
  /* Une lueur ronde ou aplatie, avec son dégradé (« id » unique dans la scène). */
  const lueur = (id, x, y, rx, ry, c, o = 0.5) => `<defs>${halo(id, c, o)}</defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
  const ENCRE = '#1a0b2e';
  /* Le calque du téléphone seul : de part et d'autre du bâtiment, en haut. */
  const haut = (corps) => svg('d-tel', '0 0 390 300', 'xMidYMin meet', corps);
  globalThis.DKIT = { ciel, sol, gauche, droite, haut, des, rond, halo, faisceau, lueur, R, F, L, G, T, fois, etoiles, ENCRE };

  return {
    incidents: { art: incidents, gens: [] },
    'multi-agents': { art: pieuvre, gens: [['expert', 'La rédactrice'], ['employe', 'Un reporter']] },
    'tool-use': { art: foire, gens: [['chef', 'Le chef']] },
    prompts: { art: ecriture, gens: [] },
  };
})();
