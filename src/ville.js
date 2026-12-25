/* Les bâtiments de la ville : un par module, une fenêtre par question, allumée quand la réponse est juste. */
globalThis.VILLE = (() => {
  const c = (n) => `var(--k-${n})`, r = (x, y, w, h, q, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${a}/>`;
  /* Un toit par quartier. (largeur, y du haut du mur) => dessin */
  const TOIT = [
    (w, y) => `<path d="M${-w / 2 - 8} ${y}l${w / 2 + 8} -34l${w / 2 + 8} 34z" fill="${c('red')}"/>`,
    (w, y) => r(-w / 2 - 6, y - 12, w + 12, 14, 4, c('wood')) + r(-w / 2 + 8, y - 26, 16, 16, 2, c('ochre')),
    (w, y) => `<path d="M${-w / 2} ${y}a${w / 2} 34 0 0 1 ${w} 0z" fill="${c('purple')}"/>`,
    (w, y) => `<path d="M${-w / 2} ${y}v-24l${w / 3} 24v-24l${w / 3} 24v-24l${w / 3} 24z" fill="${c('teal')}"/>`,
    (w, y) => r(-w / 2 + 14, y - 16, w - 28, 18, 3, c('blue')) + r(-w / 2 + 30, y - 30, w - 60, 16, 3, c('blue')),
    (w, y) => `<path d="M${-w / 2 - 4} ${y}h${w + 8}l-14 -18h${-w + 20}z" fill="${c('ochre')}"/>`,
    (w, y) => `<path d="M${-w / 2} ${y}q${w / 4} -44 ${w / 2} -14t${w / 2} 14z" fill="${c('green')}"/>`,
    (w, y) => `<path d="M${-w / 2 - 5} ${y + 2}v-22h16v10h16v-10h16v10h${w - 86}v-10h16v10h16v-10h16v22z" fill="${c('red')}"/>`,
    (w, y) => `<path d="M${-w / 2 - 6} ${y}l12 -26h${w - 12}l12 26z" fill="${c('teal')}"/>`,
    (w, y) => r(-w / 2 - 4, y - 9, w + 8, 11, 3, c('blue')) + `<path d="M${w / 2 - 16} ${y - 9}v-34" /><circle cx="${w / 2 - 16}" cy="${y - 46}" r="4" fill="${c('red')}" class="k-led"/>`,
  ];
  const HAUT = [20, 18, 34, 22, 30, 18, 24, 20, 26, 9];
  function immeuble(part, on, n, min, emb, k = 0) {
    const cols = 3, rows = Math.ceil(n / cols), w = 104 - (k % 3) * 5, h = Math.max(84 + rows * 27, 96 + min * 2.1), base = 40, y = -h, wall = `var(--m${k % 4})`; let win = '';
    const gap = Math.min(34, (h - base - 14) / rows); for (let i = 0; i < n; i++) { const q = Math.floor(i / cols), k = i % cols, last = q === rows - 1 ? n - q * cols : cols, x = -((last - 1) * 30) / 2 + k * 30 - 9.5; win += r(x.toFixed(1), (y + 14 + q * gap).toFixed(1), 19, Math.min(22, gap - 7).toFixed(1), 3, on[i] ? c('lamp') : 'var(--fen)', `stroke-width="2"${on[i] ? ' class="lit"' : ''}`); }
    const K = globalThis.KIT, [t, o] = Array.isArray(emb) ? emb : [emb || 'etoile', {}], e = K[t] || K.etoile, s = Math.min(58 / e[0], 58 / e[1], 0.9), top = h + HAUT[part] + 62 + 8;
    return `<svg class="imm" data-p="p${part}" viewBox="-64 ${-top} 128 ${top + 3}" aria-hidden="true"><g class="k">${TOIT[part](w, y)}${r(-w / 2, y, w, h, 5, wall)}${win}${r(-13, -32, 26, 32, 4, c('wood'))}<circle cx="7" cy="-15" r="2" fill="${c('lamp')}" stroke="none"/><g transform="translate(0 ${y - HAUT[part] + (part === 9 ? 0 : 2)}) scale(${s.toFixed(2)})">${e[2](o || {})}</g></g></svg>`;
  }
  const nuage = (st) => `<svg class="nu k-drift" style="${st}" viewBox="-80 -80 170 90"><path d="M-42 -4c-30 0 -30 -36 -4 -38c2 -34 50 -42 60 -12c26 -10 48 16 32 36c-4 10 -12 14 -22 14z"/></svg>`;
  const tram = () => `<svg class="tram" viewBox="-4 -66 250 70" aria-hidden="true"><g class="k"><rect x="0" y="-54" width="240" height="44" rx="12" fill="${c('red')}"/>${[0, 1, 2, 3, 4, 5].map((i) => r(14 + i * 36, -46, 26, 20, 4, c('lamp'))).join('')}<path d="M120 -54l14 -11h-28"/><circle cx="44" cy="-9" r="8" fill="${c('ink')}"/><circle cx="196" cy="-9" r="8" fill="${c('ink')}"/></g></svg>`;
  return { immeuble, nuage, tram };
})();
