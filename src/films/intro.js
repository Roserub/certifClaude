/* « Introduction », film « la salle des machines » : la turbine de la page (le modèle), le laiton, la fonte, les baies sur le crépuscule.
   L'idée qui revient : une cabine de fonte sans fenêtre, où Claude ne voit que les feuilles posées sur son bureau. */
(() => {
  const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, ok, ko, piece } = FM;
  const U = (id) => `url(#in2-${id})`;
  const INK = '#1a0b2e', PAP = '#fff4e2', OR = '#ffd257', TQ = '#8ff3ec', RG = '#e83e5c', VE = '#2faa6a', VI = '#7c5cd6', DOUX = '#6a3c6a';
  const lg = (id, c, h = 0) => `<linearGradient id="in2-${id}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${c.map((k, i) => `<stop offset="${(i / (c.length - 1)).toFixed(2)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const halo = (id, c, o) => `<radialGradient id="in2-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = lg('ciel', ['#1a1656', '#4c2c7c', '#a84f7a', '#ffab66']) + lg('mur', ['#1c1448', '#33205f', '#4a2858']) + lg('laiton', ['#fff0b4', '#d9a03e', '#8a551c', '#c88c30'], 0.4) + lg('fonte', ['#6a5a94', '#372a5c', '#1c1236'], 0.5)
    + lg('acier', ['#d6c6ff', '#8a6ddc', '#46308c', '#25184f'], 1) + lg('pale', ['#efe6ff', '#8f74e0', '#3a2478']) + lg('brique', ['#d28c72', '#8c4854', '#452038']) + lg('sol', ['#4a2852', '#150a2c']) + lg('verre', ['#241a54', '#0b0622']) + lg('dedans', ['#3a2a6e', '#5a3a70', '#8a5a62']) + lg('bois', ['#e0a06a', '#a05c38', '#6a3424'])
    + `<radialGradient id="in2-coeur"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffd257"/><stop offset=".75" stop-color="#e0702c"/><stop offset="1" stop-color="#611f3c"/></radialGradient>` + halo('h-or', '#ffd98a', 0.75) + halo('h-tq', '#8ff3ec', 0.6) + halo('h-rg', '#ff5470', 0.7) + halo('h-ve', '#6bf0a8', 0.7);

  /* ---------- Les pièces de la salle ---------- */
  const vis = (x, y, r = 4.5) => C(x, y, r, U('laiton'), `stroke="${INK}" stroke-width="2"`) + L(`M${x - r * 0.5} ${y + r * 0.5}l${r} ${-r}`, '#5a3410', 1.4);
  /* Une feuille de papier, centrée. */
  const feuille = (w, h, txt, o = {}) => { const s = o.s || 21, li = String(txt).split('|'); return R(-w / 2 + 5, -h / 2 + 7, w, h, '#0b0520', 'rx="7" opacity=".4"') + R(-w / 2, -h / 2, w, h, o.f || PAP, `rx="7" stroke="${o.c || INK}" stroke-width="${o.e || 3}"`) + R(-w / 2 + 2, -h / 2 + 2, w - 4, 8, o.c || OR, 'rx="4"') + T(0, -(li.length - 1) * s * 0.6 + s * 0.36 + 3, txt, { s, f: o.tf || INK, w: 800, max: w - 16 }); };
  /* Une étiquette de cabine, centrée. */
  const tag = (txt, c = OR, s = 22, o = {}) => { const li = String(txt).split('|'), w = o.l || Math.max(...li.map((x) => x.length)) * s * 0.55 + 36, h = li.length * s * 1.2 + s * 0.75; return R(-w / 2, -h / 2, w, h, o.f || '#160c30', `rx="${Math.min(h / 2, 18)}" stroke="${c}" stroke-width="3.5"`) + T(0, -h / 2 + s * 1.27, txt, { s, f: o.tf || '#fff3e2', w: 750, max: w - 18 }); };
  /* Le terme officiel, gravé sur une grande plaque de laiton. */
  const terme = (mot, sous, w, s = 58) => { const li = String(sous).split('|'), h = s + 44 + li.length * 26; return R(-w / 2 + 7, -h / 2 + 9, w, h, '#0b0520', 'rx="18" opacity=".45"') + R(-w / 2, -h / 2, w, h, U('laiton'), `rx="18" ${ct(4)}`) + R(-w / 2 + 11, -h / 2 + 11, w - 22, h - 22, U('verre'), 'rx="10"') + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (w / 2 - 6), b * (h / 2 - 6), 4)).join('') + T(0, -h / 2 + s + 10, mot, { s, f: OR, w: 900, max: w - 50 }) + T(0, -h / 2 + s + 42, sous, { s: 20, f: '#efe6ff', w: 650, max: w - 40 }); };
  /* La turbine : le modèle, centrée. */
  const turbine = (r, mot = 'IA') => {
    const pales = (nb, rr, dec) => many(nb, (i) => F(`M${-9 * r / 150} ${-r * 0.24}C${-26 * r / 150} ${-rr * 0.55} ${-20 * r / 150} ${-rr * 0.85} ${7 * r / 150} ${-rr}C${19 * r / 150} ${-rr * 0.8} ${19 * r / 150} ${-rr * 0.5} ${9 * r / 150} ${-r * 0.24}z`, U('pale'), `${ct(2.5)} transform="rotate(${i * 360 / nb + dec})"`));
    return C(0, 0, r * 1.5, U('h-or'), 'opacity=".5"') + C(0, 0, r * 1.2, U('acier'), ct(3.5)) + C(0, 0, r * 1.05, '#140b32', ct(3)) + AMB('spin', 26, 1, pales(16, r * 0.98, 0)) + AMB('spin', -40, 1, pales(16, r * 0.68, 11))
      + C(0, 0, r * 0.4, U('acier'), ct(3)) + C(0, 0, r * 0.32, U('coeur'), ct(3)) + (mot === 'IA' ? T(0, r * 0.1, mot, { s: Math.max(19, r * 0.28), f: '#3a1330', w: 900 }) : G(0, r * 0.68, tag(mot, OR, Math.max(22, r * 0.22)))) + many(12, (i) => vis(r * 1.125 * Math.cos(i * Math.PI / 6), r * 1.125 * Math.sin(i * Math.PI / 6), Math.max(3, r * 0.03)))
      + L(`M${-r * 0.95} ${-r * 0.5}A${r * 1.07} ${r * 1.07} 0 0 1 ${r * 0.2} ${-r * 1.05}`, '#fff', 6, 'opacity=".4"');
  };
  /* Une roue dentée, centrée. */
  const roue = (r, v, c = U('laiton')) => AMB('spin', v, 1, many(10, (i) => R(-r * 0.15, -r * 1.22, r * 0.3, r * 0.34, c, `${ct(2.5)} transform="rotate(${i * 36})"`)) + C(0, 0, r, c, ct(3)) + C(0, 0, r * 0.55, U('fonte'), ct(2.5)) + many(3, (i) => R(-r * 0.07, -r * 0.55, r * 0.14, r * 1.1, c, `transform="rotate(${i * 60})"`)) + C(0, 0, r * 0.2, c, ct(2.5)));
  /* L'armoire du programme d'Albert, le pied en (0,0). */
  const armoire = (w = 220, h = 230) => EL(0, 3, w * 0.6, 9, '#0b0520', 'opacity=".55"') + R(-w / 2, -h, w, h - 14, U('fonte'), `rx="16" ${ct(4)}`) + R(-w / 2 - 8, -20, w + 16, 20, U('laiton'), `rx="6" ${ct(3)}`) + R(-w / 2 + 14, -h + 14, w - 28, 44, U('verre'), `rx="8" ${ct(3)}`) + T(0, -h + 43, 'Le programme', { s: 21, f: TQ, w: 800, max: w - 40 }) + G(-w * 0.18, -h * 0.4, roue(w * 0.14, 30)) + G(w * 0.17, -h * 0.25, roue(w * 0.11, -38)) + [0, 1, 2].map((i) => AMB('flick', 0.8, 1.1 + i * 0.4, C(w * 0.08 + i * 22, -h * 0.57, 7, [OR, TQ, RG][i], ct(2)), i * 0.3)).join('') + vis(-w / 2 + 12, -h + 12) + vis(w / 2 - 12, -h + 12);
  /* La cabine : le bureau sans fenêtre. Coin haut gauche en (x,y). La tablette est à y + h - 92. */
  const desk = (b) => b.y + b.h - 92;
  const cabine = (b, o = {}) => {
    const { x, y, w, h } = b, d = desk(b), rh = o.rh || Math.min(190, h * 0.52), rx = o.rx ?? x + w * 0.5;
    return R(x - 12, y - 6, w + 24, h + 22, '#0b0520', 'rx="30" opacity=".5"') + R(x - 16, y - 16, w + 32, h + 32, U('fonte'), `rx="30" ${ct(4)}`) + R(x, y, w, h, U('dedans'), `rx="16" ${ct(4)}`)
      + many(Math.floor(w / 46), (i) => L(`M${x + 23 + i * 46} ${y + 6}V${d}`, '#1c1236', 2, 'opacity=".28"'))
      + L(`M${x + w / 2} ${y}v26`, INK, 4) + F(`M${x + w / 2 - 28} ${y + 44}q4-22 28-22t28 22z`, '#2f8f86', ct(3)) + EL(x + w / 2, y + 44, 21, 5, '#fff0b8') + F(`M${x + w / 2 - 20} ${y + 46}L${x + w * 0.12} ${d}H${x + w * 0.88}L${x + w / 2 + 20} ${y + 46}z`, '#ffd98a', 'opacity=".13"')
      + (o.sans ? '' : `<g data-id="${o.id || 'bot'}">${G(rx, d + 16, perso('robot', rh))}</g>`)
      + R(x + 8, d, w - 16, 18, U('laiton'), `rx="5" ${ct(3)}`) + R(x + 18, d + 18, w - 36, h - (d - y) - 26, U('bois'), `rx="6" ${ct(3)}`)
      + [[x - 4, y - 4], [x + w + 4, y - 4], [x - 4, y + h + 4], [x + w + 4, y + h + 4], [x + w / 2, y - 8]].map(([a, c]) => vis(a, c, 5)).join('');
  };
  /* La porte de la cabine, avec sa fente, le pied en (0,0). */
  const porte = (w = 96, h = 220) => R(-w / 2 - 8, -h - 8, w + 16, h + 8, U('laiton'), `rx="12" ${ct(3)}`) + R(-w / 2, -h, w, h, U('fonte'), `rx="6" ${ct(3)}`) + [0.9, 0.58].map((k) => R(-w / 2 + 12, -h * k, w - 24, h * 0.24, '#160c30', 'rx="6" stroke="#7c68b8" stroke-width="2.5"')).join('') + C(-w / 2 + 16, -h * 0.34, 8, U('laiton'), ct(2.5)) + R(-w / 2 + 10, -20, w - 20, 9, '#050210', `rx="4" stroke="${OR}" stroke-width="2"`);
  /* Le tableau de laiton du pupitre : un écran encastré, centré. */
  const ecran = (w, h) => R(-w / 2 - 18 + 6, -h / 2 - 18 + 10, w + 36, h + 36, '#0b0520', 'rx="20" opacity=".45"') + R(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, U('fonte'), `rx="20" ${ct(4)}`) + R(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, U('laiton'), `rx="14" ${ct(3)}`) + R(-w / 2, -h / 2, w, h, U('verre'), `rx="9" ${ct(3)}`) + F(`M${-w / 2 + 10} ${-h / 2 + 4}h${w * 0.2}l${-w * 0.14} ${h - 8}h${-w * 0.05}z`, '#fff', 'opacity=".05"') + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (w / 2 + 6), b * (h / 2 + 6), 4)).join('');
  /* Une bobine à étincelles, le pied en (0,0). */
  const bobine = (h = 130) => R(-26, -14, 52, 14, U('fonte'), ct(3)) + R(-14, -h, 28, h - 14, '#b85a32', ct(3)) + many(Math.floor((h - 20) / 8), (i) => L(`M-14 ${-h + 6 + i * 8}q14 4 28 0`, '#4a1c18', 1.6)) + EL(0, -h - 8, 32, 13, U('laiton'), ct(3));
  /* Un personnage avec son nom, les pieds en (0,0). */
  const qui = (x, y, h, a, who, nom, o = {}) => IN(x, y, a, perso(who, h) + (nom ? G(0, 16, tag(nom, OR, 19)) : ''), o.fx || 'rise', o);
  const bulle = (txt, cote = 'g', s = 21, c = INK) => { const li = String(txt).split('|'), l = Math.max(...li.map((x) => x.length)) * s * 0.54 + 32, h = li.length * s * 1.2 + s * 0.9, x = cote === 'g' ? -l * 0.18 : -l * 0.82, b = -18;
    return F(`M${x + 14} ${b - h}H${x + l - 14}q14 0 14 14V${b - 14}q0 14-14 14H${cote === 'g' ? 22 : 10}L0 0L${cote === 'g' ? -2 : -22} ${b}H${x + 14}q-14 0-14-14V${b - h + 14}q0-14 14-14z`, PAP, `stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + T(x + l / 2, b - h + s * 1.27, txt, { s, f: INK, w: 750, max: l - 20 }); };
  const loupe = (r = 34) => C(0, 0, r, '#bdf0ff', `fill-opacity=".22" stroke="${INK}" stroke-width="12"`) + C(0, 0, r, 'none', `stroke="${U('laiton')}" stroke-width="7"`) + L(`M${r * 0.72} ${r * 0.72}L${r * 1.6} ${r * 1.6}`, INK, 18) + L(`M${r * 0.72} ${r * 0.72}L${r * 1.6} ${r * 1.6}`, '#c97a1c', 11);
  /* Déplace un élément porté par tick : p de 0 à 1 le long de points [x, y]. */
  const chemin = (pts, p) => { const s = cl(p) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), q = s - i; return [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)]; };
  const mets = (el, x, y, o = 1, s = 1, r = 0) => { if (!el) return; el.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${s.toFixed(3)})`); el.style.opacity = o.toFixed(3); };
  const vu = (el, on) => { if (el) el.style.opacity = on ? 1 : 0; };

  /* ================= La salle des machines ================= */
  const SOL = (tel) => (tel ? 640 : 478);
  function fond({ W, H, tel }) {
    const sol = SOL(tel), h = des(11);
    const baie = (x, y, l, hh) => F(`M${x - 13} ${y + hh}V${y + l / 2}a${l / 2 + 13} ${l / 2 + 13} 0 0 1 ${l + 26} 0V${y + hh}z`, '#4a2552') + F(`M${x} ${y + hh}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + hh}z`, U('ciel'))
      + many(14, () => C(x + 14 + h() * (l - 28), y + 30 + h() * hh * 0.4, 1 + h(), '#fff', 'opacity=".7"'))
      + [0.3, 0.72].map((k) => { const px = x + l * k, py = y + hh - 120 + (k > 0.5 ? 26 : 0); return L(`M${px - 22} ${y + hh}L${px} ${py}L${px + 22} ${y + hh}M${px - 20} ${py + 10}h40M${px - 14} ${py + 30}h28M${px - 15} ${y + hh - 30}L${px + 8} ${y + hh - 56}M${px + 15} ${y + hh - 30}L${px - 8} ${y + hh - 56}`, '#2a1248', 3); }).join('')
      + L(`M${x + l / 2} ${y}V${y + hh}M${x} ${y + l / 2}H${x + l}M${x} ${y + l / 2 + 90}H${x + l}`, '#2c1540', 6) + R(x - 20, y + hh, l + 40, 15, '#8a4a62', ct(3));
    const lampe = (x, y) => L(`M${x} 0V${y}`, '#150a2c', 4) + F(`M${x - 34} ${y + 24}Q${x - 30} ${y} ${x} ${y - 2}Q${x + 30} ${y} ${x + 34} ${y + 24}z`, '#2f8f86', ct(3)) + EL(x, y + 24, 26, 6, '#fff0b8') + F(`M${x - 24} ${y + 28}L${x - 95} ${y + 260}H${x + 95}L${x + 24} ${y + 28}z`, '#ffd98a', 'opacity=".07"') + C(x, y + 30, 56, U('h-or'), 'opacity=".5"');
    const baies = tel ? baie(26, 170, 150, 330) + baie(304, 170, 150, 330) : baie(40, 120, 190, 290) + baie(730, 120, 190, 290);
    return {
      html: R(-10, -10, W + 20, H + 20, U('mur')) + many(Math.ceil(sol / 26), (i) => L(`M-10 ${i * 26}H${W + 10}`, '#130a2c', 1.5, 'opacity=".28"')) + baies
        + G(tel ? 240 : 480, tel ? 130 : 130, K(0, 0, 1, `<g opacity=".22">${roue(44, 8)}</g>`)) + G(tel ? 310 : 552, tel ? 186 : 180, `<g opacity=".2">${roue(28, -13)}</g>`)
        + lampe(tel ? 66 : 300, tel ? 64 : 56) + lampe(tel ? 414 : 660, tel ? 64 : 56)
        + L(`M-10 ${sol - 46}H${W + 10}`, '#2a1850', 20) + L(`M-10 ${sol - 51}H${W + 10}`, '#8a6ddc', 4, 'opacity=".5"') + many(6, (i) => R(40 + i * (W / 6), sol - 60, 18, 28, U('laiton'), `rx="4" ${ct(2.5)}`))
        + R(-10, sol, W + 20, H - sol + 10, U('sol')) + R(-10, sol - 2, W + 20, 6, '#b9687a') + many(13, (i) => L(`M${W / 2 + (i - 6) * W / 13} ${sol + 6}L${W / 2 + (i - 6) * W / 7} ${H + 4}`, '#241040', 2.5))
        + many(16, (i) => AMB('bob', 6, 3 + (i % 4), C(h() * W, 70 + h() * (sol - 90), 1.6, '#ffe6b0', 'opacity=".45"'), i * 0.13)),
    };
  }

  const plans = {};

  /* 1. À la porte du Raclette Palace, à minuit : la promesse et la vraie règle. */
  plans['La promesse'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), px = tel ? 96 : 190, cx = tel ? 240 : 350, rx = tel ? 240 : 620;
    const facade = R(-96, -300, 192, 300, U('brique'), ct(4)) + many(9, (i) => L(`M-96 ${-30 - i * 30}H96`, '#3c1830', 1.6, 'opacity=".5"')) + F('M-62 0V-160a62 62 0 0 1 124 0V0z', U('laiton'), ct(3.5)) + F('M-50 0V-158a50 50 0 0 1 100 0V0z', U('bois'), ct(3)) + L('M0-208V0', INK, 3) + C(-18, -120, 22, U('h-or')) + C(-18, -120, 12, '#ffd98a', ct(3)) + C(12, -76, 6, U('laiton'), ct(2)) + R(-104, -290, 208, 56, '#2a1248', `rx="12" stroke="${OR}" stroke-width="3.5"`) + T(0, -253, 'Raclette Palace', { s: 23, f: '#ffe6a0', w: 900, max: 190 });
    /* Le ruban imprimé par l'assistant. */
    const ruban = R(-150, -64, 300, 128, PAP, `rx="6" ${ct(3.5)}`) + many(15, (i) => C(-140 + i * 20, -52, 3, '#b39a80') + C(-140 + i * 20, 52, 3, '#b39a80')) + T(0, -22, 'L’assistant a promis :', { s: 19, f: DOUX }) + T(0, 12, 'Raclette à volonté', { s: 26, f: INK, w: 900 }) + T(0, 42, 'jusqu’à 2 h du matin', { s: 26, f: '#b8401c', w: 900 });
    const cadran = (r) => C(0, 0, r + 14, U('laiton'), ct(4)) + C(0, 0, r, PAP, ct(3)) + (() => { const pt = (hh, q) => { const a = (hh / 12) * Math.PI * 2 - Math.PI / 2; return `${n(Math.cos(a) * q)} ${n(Math.sin(a) * q)}`; }; return F(`M0 0L${pt(7, r - 8)}A${r - 8} ${r - 8} 0 0 1 ${pt(11, r - 8)}z`, VE, 'opacity=".45"'); })() + many(12, (i) => L(`M0 ${-r + 5}v9`, INK, 3, `transform="rotate(${i * 30})"`)) + `<g data-id="aig">${L(`M0 0V${-r * 0.74}`, INK, 6)}</g>` + C(0, 0, 7, RG, ct(2));
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.virginie - 0.4}">`
        + G(px, sol, facade) + IN(tel ? 240 : 560, tel ? 100 : 100, k.mardi, tag('Mardi soir', OR, 26), 'drop', { z: k.promis - 0.3 })
        + `<g data-id="client">${G(0, 0, perso('client', tel ? 190 : 210))}</g>`
        + IN(cx + (tel ? 10 : 20), sol - (tel ? 196 : 216), k.attendez, bulle('Il est minuit,|j’ai pas mangé !', tel ? 'g' : 'g', 23), 'pop', { z: k.promis - 0.2 })
        + IN(rx, tel ? 180 : 190, k.promis, ruban, 'haut')
        + DRAW(tel ? 'M130 190L352 228' : 'M500 200L740 240', RG, 9, k.vraie + 0.2, 0.5)
        + IN(tel ? 378 : 700, tel ? 352 : 356, k.vraie, cadran(tel ? 62 : 68), 'pop')
        + IN(tel ? 240 : 560, tel ? 680 : 512, k.debut, tag(tel ? 'La vraie règle : 19 h à 23 h' : 'La vraie règle : de 19 h à 23 h', VE, 25), 'stamp')
        + '</g>'
        + `<g data-fx="fade" data-a="${k.virginie - 0.2}">`
        + qui(tel ? 122 : 260, sol - 6, tel ? 220 : 250, k.virginie, 'virginie', 'Virginie, directrice', { fx: 'gauche' })
        + IN(tel ? 240 : 480, tel ? 170 : 160, k.appelle, K(0, 0, 1.1, AMB('sway', 9, 0.35, R(-40, -8, 80, 44, U('fonte'), `rx="10" ${ct(3)}`) + C(0, 14, 13, U('laiton'), ct(2.5)) + F('M-52-14q52-40 104 0l-14 14q-38-22-76 0z', U('laiton'), ct(3)))) + L('M-64-26q-14 14 0 30M64-26q14 14 0 30', OR, 4), 'pop', { z: k.pourquoi - 0.3 })
        + qui(tel ? 358 : 700, sol - 6, tel ? 220 : 250, k.appelle + 0.5, 'albert', 'Albert, développeur', { fx: 'droite' })
        + IN(tel ? 128 : 300, tel ? 380 : 210, k.pourquoi, bulle(tel ? 'Pourquoi ton robot|a menti à mon client ?' : 'Albert, pourquoi ton robot|a menti à mon client ?', 'g', 23, '#d8397a'), 'pop')
        + '</g>',
      tick(t, $) {
        const c = $('client'), sol2 = SOL(tel); if (c) { const p = pr(t, k.mardi + 0.8, 1.8), knock = t > k.frappe && t < k.frappe + 1.2 ? Math.abs(Math.sin((t - k.frappe) * 12)) * 8 : 0; mets(c, lerp(W + 100, tel ? 230 : 350, p) - knock, sol2, t < k.virginie - 0.3 ? 1 : 0); }
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(lerp(0, -30, pr(t, k.debut, 1)) + (t > k.debut + 1.4 ? lerp(0, 0, 0) : 0))})`);
      },
    };
  };

  /* 2. Pas un bug, pas un mensonge : la turbine devine la suite. */
  plans['Il n’a pas menti'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), r = tel ? 112 : 118, mx = tel ? 240 : 480, my = tel ? 320 : 290;
    const barres = [['2 h', 84, OR, k.deux], ['minuit', 70, '#c3b2f6', k.minuit], ['23 h', 6, TQ, k.vingttrois]];
    const ew = tel ? 420 : 560, ex = tel ? 240 : 570, ey = tel ? 270 : 252, bx = -ew / 2 + 114, bl = ew - 150;
    const tableau = ecran(ew, 300) + T(0, -112, 'La raclette est à volonté', { s: 25, f: '#fff3e2', max: ew - 30 }) + T(0, -76, 'jusqu’à…  ?', { s: 30, f: OR, w: 900 })
      + barres.map(([nom, v, c], i) => { const y = -26 + i * 62; return T(bx - 14, y + 9, nom, { s: 24, a: 'end', f: '#fff3e2' }) + R(bx, y - 16, bl, 32, '#050210', 'rx="8"') + `<rect data-id="b${i}" x="${bx + 3}" y="${y - 13}" width="0" height="26" rx="6" fill="${c}"/>`; }).join('');
    const mots = ['La', 'raclette', 'est', 'à', 'volonté', 'jusqu’à', '2 h', 'du', 'matin'], cols = tel ? 3 : 5, mw = tel ? 140 : 142;
    const ruban = mots.map((m, i) => { const row = Math.floor(i / cols), nb = Math.min(cols, mots.length - row * cols), x = mx + (i % cols - (nb - 1) / 2) * (mw + 6); return `<g data-id="w${i}" opacity="0">${G(x, (tel ? 500 : 400) + row * 56, R(-mw / 2, -23, mw, 46, i >= 6 ? OR : PAP, `rx="8" ${ct(3)}`) + T(0, 9, m, { s: 25, f: INK, w: 900 }))}</g>`; }).join('');
    const pages = many(7, (i) => `<g data-id="p${i}" opacity="0">${feuille(56, 70, '', { c: VI }) + many(3, (j) => R(-18, -12 + j * 13, 36, 5, '#b39a80', 'rx="2"'))}</g>`);
    return {
      html:
        /* a) l'enquête */
        `<g data-fx="fade" data-a="0" data-z="${k.derriere - 0.4}">${G(mx, my, turbine(r))}`
        + qui(tel ? 100 : 180, sol - 4, tel ? 190 : 220, 0.1, 'albert', '') + `<g data-id="loupe">${loupe(34)}</g>`
        + IN(tel ? 356 : 760, tel ? 500 : 220, k.aucun, ok(34) + G(0, 66, tag('Bug : aucun', VE, 26)), 'stamp', { z: k.menti - 0.2 })
        + IN(mx, tel ? 110 : 104, k.menti, tag('Il n’a pas menti', OR, 32), 'stamp')
        + IN(tel ? 354 : 766, tel ? 520 : 260, k.verite - 0.5, K(0, 0, tel ? 0.88 : 1, R(-100, -76, 200, 152, U('laiton'), `rx="12" ${ct(4)}`) + R(-86, -62, 172, 124, U('verre'), 'rx="6"') + T(0, 14, '?', { s: 74, f: '#6a5a94', w: 900 }) + G(0, 106, tag('La vérité : il ne l’a pas', RG, 20))), 'pop')
        + '</g>'
        /* b) Claude, qui a lu et qui devine */
        + `<g data-fx="fade" data-a="${k.derriere - 0.2}" data-z="${k.regarde - 0.4}">${G(mx, my, turbine(r, 'Claude'))}${pages}`
        + IN(mx, tel ? 500 : 460, k.derriere + 0.4, tag(tel ? 'Claude, un modèle|créé par Anthropic' : 'Claude, le modèle créé par Anthropic', OR, 27), 'rise')
        + IN(mx, tel ? 100 : 98, k.lu, tag('Il a lu énormément de textes', TQ, 24), 'drop', { z: k.deviner - 0.2 })
        + IN(mx, tel ? 100 : 98, k.deviner, tag('Il a appris à deviner la suite', OR, 27), 'stamp') + '</g>'
        /* c) le pupitre : la suite la plus plausible */
        + `<g data-fx="fade" data-a="${k.regarde - 0.2}" data-z="${k.ecrit - 0.3}">`
        + IN(ex, ey, k.regarde, `<g>${tableau}</g>`, 'rise')
        + qui(tel ? 240 : 150, tel ? 636 : sol - 8, tel ? 180 : 230, k.regarde + 0.3, 'robot', '')
        + IN(tel ? 262 : 172, tel ? 466 : 232, k.deux, bulle('Deux heures du matin,|ça sonne bien.', 'g', 20), 'pop', { z: k.minuit - 0.1 })
        + IN(tel ? 262 : 172, tel ? 466 : 232, k.minuit, bulle('Minuit aussi.', 'g', 22), 'pop', { z: k.vingttrois - 0.1 })
        + IN(tel ? 240 : 570, tel ? 674 : 458, k.raison - 0.3, tag(tel ? '23 h : aucune raison|d’y penser' : '23 h : aucune raison d’y penser', TQ, 23), 'stamp') + '</g>'
        /* d) le mot d'après, puis le nom officiel */
        + `<g data-fx="fade" data-a="${k.ecrit - 0.2}" data-z="${k.plausible - 0.4}"><g data-fx="fade" data-a="0" data-z="${k.llm - 0.5}">${G(mx, tel ? 296 : 238, turbine(tel ? 100 : 96, 'Claude'))}</g>${ruban}`
        + IN(mx, tel ? 110 : 96, k.ecrit, tag('Un mot, puis le mot d’après', OR, 26), 'pop', { z: k.programme - 0.2 })
        + IN(mx, tel ? 300 : 236, k.llm - 0.2, terme('LLM', tel ? 'un programme qui devine la suite,|un morceau après l’autre' : 'un programme qui devine la suite, un morceau après l’autre', tel ? 420 : 560, 84), 'stamp') + '</g>'
        /* e) l'hallucination */
        + `<g data-fx="fade" data-a="${k.plausible - 0.2}">`
        + C(mx, tel ? 330 : 280, 230, U('h-rg'), 'opacity=".5"')
        + [['plausible', k.plausible], ['sûre d’elle', k.sure], ['et fausse', k.fausse]].map(([m, a], i) => IN(tel ? 240 : 210 + i * 270, tel ? 196 + i * 110 : 180, a, feuille(tel ? 300 : 220, 84, m, { s: 30, c: i === 2 ? RG : OR, tf: i === 2 ? RG : INK }), 'drop')).join('')
        + IN(mx, tel ? 548 : 360, k.halluc, terme('Hallucination', tel ? 'plausible, assurée, et fausse' : 'la réponse plausible, assurée, et fausse', tel ? 440 : 600, tel ? 54 : 66), 'stamp') + '</g>',
      tick(t, $) {
        const lp = $('loupe'); if (lp) mets(lp, mx - (tel ? 40 : 100) + Math.sin(t * 1.7) * 60, my - 20 + Math.cos(t * 2.3) * 40, t < k.derriere - 0.3 ? 1 : 0);
        for (let i = 0; i < 7; i++) { const p = ((t - k.lu) * 0.55 + i / 7), q = p - Math.floor(p), cote = i % 2 ? 1 : -1; const x0 = mx + cote * (tel ? 270 : 500), y0 = my - 120 + (i % 3) * 110; mets($('p' + i), lerp(x0, mx, q), lerp(y0, my, q) - Math.sin(q * Math.PI) * 60, t > k.lu && t < k.regarde - 0.3 ? cl((1 - q) * 4) : 0, 1 - q * 0.7, cote * (1 - q) * 30); }
        barres.forEach(([, v, , a], i) => { const b = $('b' + i); if (b) b.setAttribute('width', n(Math.max(0, (bl - 6) * v / 90 * pr(t, a - 0.1, 0.8, E.back)))); });
        const d0 = k.ecrit - 0.2;
        const heures = [d0, d0 + 0.15, d0 + 0.3, d0 + 0.45, d0 + 0.6, d0 + 0.75, k.ecrit + 0.5, k.apres, k.suite];
        heures.forEach((a, i) => { const w = $('w' + i); if (w) w.style.opacity = t >= a && t < k.llm - 0.3 ? 1 : 0; });
      },
    };
  };

  /* 3. Répéter « sois exact » ne sert à rien : on entre dans la cabine. */
  plans['Le mauvais réflexe'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b = tel ? { x: 40, y: 170, w: 400, h: 420 } : { x: 250, y: 118, w: 460, h: 356 }, d = desk(b), cx = b.x + b.w / 2;
    const piles = [0, 1, 2, 3].map((i) => IN(b.x + (tel ? 90 : 100) + i * 16, d + 40 - i * 7, k.repeter + i * 0.4, feuille(140, 52, i < 3 ? '' : 'Sois exact !', { s: 20, c: '#ff8ab8' }), 'drop')).join('');
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.imagine - 0.4}">`
        + G(tel ? 240 : 500, tel ? 290 : 272, turbine(tel ? 96 : 104, tel ? 'IA' : 'Claude'))
        + qui(tel ? 86 : 170, sol - 6, tel ? 180 : 230, 0.1, 'virginie', '')
        + IN(tel ? 100 : 200, tel ? 420 : 214, k.propose + 1.6, bulle(tel ? 'Tu lui dis|d’être exact !' : 'Tu lui dis d’être exact,|et c’est bon.', 'g', 22, '#d8397a'), 'pop', { z: k.ajoute - 0.2 })
        + qui(tel ? 398 : 820, sol - 6, tel ? 170 : 220, k.ajoute - 0.4, 'albert', '', { fx: 'droite' })
        + `<g data-id="consigne" opacity="0">${feuille(170, 66, 'Sois exact !', { c: '#ff8ab8', s: 24 })}</g>`
        + IN(tel ? 240 : 500, tel ? 100 : 100, k.repose, feuille(tel ? 360 : 420, 62, '« La raclette, jusqu’à quand ? »', { c: TQ, s: 22 }), 'haut')
        + qui(tel ? 240 : 660, sol - 4, tel ? 150 : 170, k.repose + 0.4, 'robot', '')
        + IN(tel ? 262 : 684, tel ? 478 : 296, k.minuit, bulle('Minuit.', 'g', 34), 'pop')
        + IN(tel ? 362 : 820, tel ? 262 : 124, k.sur, ko(38) + G(0, 64, tag('Aussi sûr de lui', RG, 20)), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.imagine - 0.3}">${cabine(b, { rx: tel ? cx + 40 : cx })}`
        + IN(cx, tel ? 104 : 80, k.imagine, tag(tel ? 'Un collègue brillant,|enfermé dans un bureau' : 'Un collègue brillant, enfermé dans un bureau', OR, 24), 'drop', { z: k.feuilles - 0.4 })
        + IN(tel ? 116 : 140, tel ? 300 : 260, k.fenetre, K(0, 0, 1, R(-46, -46, 92, 92, U('ciel'), `rx="8" ${ct(4)}`) + L('M0-46v92M-46 0h92', INK, 5) + G(36, -36, ko(22)) + G(0, 74, tag('Pas de fenêtre', RG, 19))), 'pop', { z: k.lu - 0.2 })
        + IN(tel ? 366 : 820, tel ? 300 : 260, k.tel, K(0, 0, 1, R(-36, -14, 72, 42, U('fonte'), `rx="10" ${ct(3)}`) + C(0, 8, 11, U('laiton'), ct(2.5)) + F('M-46-20q46-36 92 0l-12 12q-34-20-68 0z', U('laiton'), ct(3)) + G(36, -36, ko(22)) + G(0, 74, tag('Pas de téléphone', RG, 19))), 'pop', { z: k.lu - 0.2 })
        + IN(tel ? 106 : 330, d - 2, k.lu, [0, 1, 2, 3, 4].map((i) => R(-48 + (i % 2) * 8, -24 - i * 22, 90, 20, [RG, OR, TQ, VI, '#ff8ab8'][i], `rx="4" ${ct(2.5)}`)).join('') + G(0, -140, tag('Beaucoup lu', TQ, 19)), 'drop', { z: k.feuilles - 0.4 })
        + IN(cx, tel ? 104 : 80, k.feuilles - 0.2, tag(tel ? 'Il ne voit que les feuilles|posées devant lui' : 'Il ne voit que les feuilles posées devant lui', OR, 24), 'pop', { z: k.horaire - 0.4 })
        + IN(cx + (tel ? 70 : 60), d + 40, k.feuilles, feuille(tel ? 196 : 240, 56, '« La raclette ? »', { c: TQ, s: 21 }), 'haut') + piles
        + IN(cx, tel ? 268 : 210, k.horaire - 0.2, R(-140, -46, 280, 92, '#3a1030', `rx="10" stroke="${RG}" stroke-width="5" stroke-dasharray="14 10"`) + T(0, 10, 'L’horaire : ?', { s: 34, f: '#ffd0d8', w: 900 }), 'stamp')
        + IN(cx, tel ? 104 : 80, k.personne, tag('Personne ne le lui a donné', RG, 27), 'stamp') + '</g>',
      tick(t, $) {
        const c = $('consigne'); if (c) { const p = pr(t, k.ajoute, 1.4, E.io), [x, y] = chemin(tel ? [[390, 440], [300, 250], [240, 380]] : [[790, 320], [650, 170], [500, 272]], p); mets(c, x, y, t >= k.ajoute && p < 1 ? 1 : 0, 1 - p * 0.55, p * 20); }
      },
    };
  };

  /* 4. La feuille arrive : le contexte, ses trois papiers, et la taille du bureau. */
  plans['La feuille qui manquait'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b = tel ? { x: 22, y: 160, w: 436, h: 440 } : { x: 190, y: 112, w: 580, h: 362 }, d = desk(b), cx = b.x + b.w / 2;
    const fw = tel ? 136 : 180, pos = [0, 1, 2].map((i) => [cx + (i - 1) * (fw + (tel ? 5 : 8)), d + 40]);
    const noms = [['system prompt', k.system, OR], ['prompt', k.prompt, TQ], ['réponse', k.reponse, '#ff9f7a']];
    const h = des(9), tas = many(30, (i) => `<g data-id="x${i}" opacity="0">${feuille(74, 52, '', { c: '#b9a8ff' }) + R(-24, -4, 48, 5, '#b39a80') + R(-24, 8, 34, 5, '#b39a80')}</g>`);
    const dest = Array.from({ length: 30 }, () => [b.x + 40 + h() * (b.w - 80), d - 20 - h() * (tel ? 190 : 150), h() * 50 - 25]);
    return {
      html: cabine(b, { rh: tel ? 190 : 176 }) + tas
        + IN(pos[0][0], pos[0][1], k.pose + 0.9, feuille(fw, 74, 'Raclette|19 h à 23 h', { c: OR, s: 21 }), 'haut', { d: 0.8 })
        + qui(tel ? 70 : 92, tel ? 690 : sol, tel ? 120 : 200, 0.1, 'albert', '', { z: k.question - 0.3 })
        + IN(cx, tel ? 100 : 78, k.regle, tag(tel ? 'Raclette à volonté :|de 19 h à 23 h, au restaurant' : 'Raclette à volonté : de 19 h à 23 h, au restaurant', OR, 23), 'drop', { z: k.question - 0.2 })
        + IN(pos[1][0], pos[1][1], k.question, feuille(fw, tel ? 90 : 74, tel ? 'La raclette,|jusqu’à|quand ?' : 'La raclette,|jusqu’à quand ?', { c: TQ, s: 20 }), 'droite')
        + IN(pos[2][0], pos[2][1], k.bonne - 0.3, feuille(fw, tel ? 90 : 74, tel ? 'Jusqu’à|23 h, au|restaurant.' : 'Jusqu’à 23 h,|au restaurant.', { c: '#ff9f7a', s: 20 }), 'pop')
        + IN(cx + (tel ? 132 : 180), d - (tel ? 150 : 120), k.bonne, ok(38), 'stamp', { z: k.tout - 0.2 })
        + IN(cx, tel ? 100 : 78, k.question, tag('Même question, même Claude', TQ, 24), 'pop', { z: k.change - 0.2 })
        + IN(cx, tel ? 100 : 78, k.change, tag(tel ? 'Le modèle n’a pas changé :|seulement ce qu’il voit' : 'Le modèle n’a pas changé, seulement ce qu’il voit', VE, 24), 'stamp', { z: k.tout - 0.2 })
        + `<g data-fx="fade" data-a="${k.tout}" data-z="${k.bureau - 0.3}">${AMB('flick', 0.25, 2.5, R(b.x + 12, d - 6, b.w - 24, 90, 'none', `rx="14" stroke="${OR}" stroke-width="5" stroke-dasharray="16 10"`))}</g>`
        + IN(cx, tel ? 100 : 80, k.contexte - 0.2, terme('Le contexte', 'tout ce qui est posé sur le bureau', tel ? 400 : 420, 40), 'stamp', { z: k.consignes - 0.2 })
        + noms.map(([nom, a, c], i) => IN(pos[i][0], d - 34, a, tag(nom, c, tel ? 20 : 23) + L('M0 22v8', c, 4), 'drop', { z: k.papiers - 0.4 })).join('')
        + IN(cx, tel ? 100 : 78, k.consignes, tag(tel ? 'Les consignes d’Albert,|pour chaque client' : 'Les consignes d’Albert, pour chaque client', OR, 24), 'pop', { z: k.demande - 0.2 })
        + IN(cx, tel ? 100 : 78, k.demande, tag('La demande du client', TQ, 24), 'pop', { z: k.reponse - 0.2 })
        + IN(cx, tel ? 100 : 78, k.place - 1, tag(tel ? 'La réponse prend|de la place aussi' : 'La réponse prend de la place aussi', '#ff9f7a', 24), 'pop', { z: k.bureau - 0.2 })
        + IN(cx, tel ? 100 : 80, k.window - 0.4, terme('Context window', 'la taille maximale du bureau', tel ? 440 : 460, tel ? 40 : 42), 'stamp', { z: k.grande - 0.2 })
        + `<g data-fx="fade" data-a="${k.bureau}">${DRAW(`M${b.x} ${b.y + b.h + 36}H${b.x + b.w}`, TQ, 6, k.bureau, 0.8)}${L(`M${b.x} ${b.y + b.h + 24}v24M${b.x + b.w} ${b.y + b.h + 24}v24`, TQ, 6)}</g>`
        + IN(cx, b.y + b.h + 36, k.window, tag('context window', TQ, 21), 'pop')
        + IN(cx, tel ? 100 : 78, k.grande, tag(tel ? 'Plus il y a de papiers,|plus le bon est dur à trouver' : 'Plus il y a de papiers, plus le bon est dur à trouver', RG, 23), 'drop')
        + IN(cx, d - (tel ? 120 : 100), k.bon - 0.5, `<g data-id="loupe">${loupe(38)}</g>`, 'pop'),
      tick(t, $) {
        for (let i = 0; i < 30; i++) { const a = k.grande + 0.2 + i * 0.09, p = pr(t, a, 0.5, E.in), [x, y, r] = dest[i]; mets($('x' + i), x, lerp(b.y + 20, y, p), t > a ? 1 : 0, 1, r); }
        const l = $('loupe'); if (l) l.setAttribute('transform', `translate(${n(Math.sin((t - k.bon) * 2.1) * (b.w / 3))} ${n(Math.cos((t - k.bon) * 3) * 26)})`);
      },
    };
  };

  /* 5. Le lendemain : le bureau est vidé, et c'est le programme qui repose tout. */
  plans['Le bureau vidé'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b = tel ? { x: 40, y: 150, w: 400, h: 330 } : { x: 70, y: 112, w: 430, h: 362 }, d = desk(b), cx = b.x + b.w / 2;
    const ax = tel ? 350 : 770, ay = tel ? 704 : sol, tx = W / 2;
    const vieilles = [['La question', TQ], ['La règle', OR], ['La réponse', '#ff9f7a']].map(([m, c], i) => `<g data-id="v${i}">${feuille(tel ? 118 : 130, 56, m, { c, s: 19 })}</g>`).join('');
    const neuves = [['Le message|de mardi', TQ], ['La réponse|de mardi', '#ff9f7a'], ['« Et pour ma|raclette ? »', TQ]].map(([m, c], i) => `<g data-id="r${i}" opacity="0">${feuille(tel ? 124 : 134, 70, m, { c, s: 19 })}</g>`).join('');
    return {
      html: cabine(b, { rh: tel ? 158 : 180 })
        + IN(tx, tel ? 100 : 78, k.lendemain, tag('Le lendemain', OR, 26), 'drop', { z: k.casse - 0.2 })
        + `<g data-fx="fade" data-a="0" data-z="${k.entre - 0.3}">${qui(tel ? 100 : 640, tel ? 700 : sol - 6, tel ? 130 : 230, k.lendemain + 0.3, 'client', '')}`
        + IN(tel ? 128 : 670, tel ? 572 : 226, k.raclette - 0.3, bulle('Et pour ma raclette,|du coup ?', 'g', 23, '#2c7f92'), 'pop')
        + IN(tel ? cx + 30 : cx + 40, b.y + (tel ? 108 : 112), k.quelle, bulle('Quelle raclette ?', 'g', 24), 'pop')
        + IN(tel ? 340 : 820, tel ? 600 : 360, k.casse, ok(30) + G(0, 60, tag('Rien de cassé', VE, 22)), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="0.2">${L(tel ? `M${b.x + b.w - 10} ${d - 20}h34v-170h30` : `M${b.x + 40} ${b.y}v-26h-90`, U('laiton'), 22)}</g>` + vieilles
        + IN(tx, tel ? 100 : 78, k.entre, tag(tel ? 'Entre deux demandes,|le bureau est vidé' : 'Entre deux demandes, le bureau est vidé', RG, 24), 'stamp', { z: k.repose - 0.2 })
        + IN(ax, ay, k.entre + 0.3, armoire(tel ? 190 : 230, tel ? 180 : 250) , 'rise')
        + IN(tx, tel ? 100 : 78, k.repose, tag(tel ? 'Le programme d’Albert|repose la conversation' : 'Le programme d’Albert repose toute la conversation', TQ, 24), 'pop', { z: k.memoire - 0.6 })
        + qui(tel ? 100 : 920, tel ? 690 : sol - 2, tel ? 130 : 130, k.repose - 0.2, 'albert', '') + neuves
        + IN(tel ? 240 : 590, tel ? 510 : 190, k.chaque, tag('à chaque message', OR, 22), 'pop', { z: k.memoire - 0.4 })
        + `<g data-fx="fade" data-a="${k.memoire - 0.3}">${C(ax, ay - (tel ? 90 : 125), tel ? 130 : 180, U('h-tq'), 'opacity=".45"')}</g>`
        + IN(ax - (tel ? 30 : 20), tel ? 498 : 162, k.memoire - 0.2, tag('Le programme : mémoire', VE, 22), 'stamp')
        + IN(tx, tel ? 100 : 78, k.pas, tag('Claude : pas de mémoire', RG, 28), 'stamp'),
      tick(t, $) {
        const bouche = tel ? [b.x + b.w - 10, d - 20] : [b.x + 40, b.y + 6];
        for (let i = 0; i < 3; i++) {
          const x0 = cx + (i - 1) * (tel ? 124 : 136), p = pr(t, k.vide - 0.5 + i * 0.25, 0.7, E.in);
          mets($('v' + i), lerp(x0, bouche[0], p), lerp(d + 38, bouche[1], p), p < 1 ? 1 : 0, 1 - p * 0.85, p * 220);
          const a = [k.repose, k.toute, k.chaque][i], q = pr(t, a, 0.9, E.io), [x, y] = chemin([[ax - (tel ? 40 : 100), ay - (tel ? 120 : 130)], [tel ? 240 : 560, tel ? 520 : 240], [x0, d + 40]], q);
          mets($('r' + i), x, y, t >= a ? 1 : 0, 0.6 + 0.4 * q);
        }
      },
    };
  };

  /* 6. Trois mille feuilles : le prix des tokens, puis le chercheur à la porte : le RAG. */
  plans['Trois mille feuilles'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), h = des(5);
    const pile = (ph, c) => EL(0, 2, 52, 7, '#0b0520', 'opacity=".5"') + many(Math.floor(ph / 11), (i) => R(-42 + (h() - 0.5) * 12, -11 - i * 11, 84, 10, i % 7 === 3 ? c : PAP, `rx="2" ${ct(1.8)}`));
    const piles = (tel ? [[150, 230], [240, 320], [330, 270], [420, 340]] : [[300, 220], [400, 300], [500, 260], [600, 340], [700, 240]]).map(([x, ph], i) => IN(x, sol - 6, k.tiens + 0.4 + i * 0.35, pile(ph, [TQ, '#ff8ab8', OR][i % 3]), 'drop')).join('');
    const toks = ['Ra', 'clette', 'à', 'vol', 'onté', ':', '23', 'h'], tw = tel ? 100 : 100;
    const jetons = toks.map((m, i) => { const x = tel ? 84 + (i % 4) * 104 : 109 + i * 106, y = tel ? 258 + Math.floor(i / 4) * 80 : 250; return IN(x, y, k.morceau + i * 0.16, R(-tw / 2 + 2, -30, tw - 4, 60, U('laiton'), `rx="14" ${ct(3.5)}`) + R(-tw / 2 + 9, -23, tw - 18, 46, PAP, 'rx="9"') + T(0, 10, m, { s: 28, f: INK, w: 900 }), 'drop'); }).join('');
    const b = tel ? { x: 190, y: 180, w: 262, h: 300 } : { x: 600, y: 130, w: 320, h: 344 }, d = desk(b), cx = b.x + b.w / 2;
    /* Le classeur aux archives. */
    const cols = tel ? 5 : 6, lignes = tel ? 4 : 6, cw = tel ? 30 : 38, ra = tel ? [20, 190] : [50, 150];
    const casiers = R(ra[0] - 12, ra[1] - 12, cols * cw + 24, lignes * 44 + 24, U('fonte'), `rx="12" ${ct(4)}`) + many(cols * lignes, (i) => R(ra[0] + (i % cols) * cw + 3, ra[1] + Math.floor(i / cols) * 44 + 3, cw - 6, 38, i % 5 === 2 ? '#d8c8f0' : PAP, `rx="3" ${ct(2)}`));
    const bon = [[ra[0] + cw * 1.5, ra[1] + 44 * 1 + 22], [ra[0] + cw * 3.5, ra[1] + 44 * 2 + 22]];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.morceau - 0.4}">`
        + piles + qui(tel ? 66 : 170, tel ? 700 : sol - 4, tel ? 150 : 220, 0.1, 'virginie', '', { fx: 'gauche' })
        + IN(tel ? 100 : 200, tel ? 540 : 222, k.tiens, bulle(tel ? 'Tiens, toute la maison !' : 'Toutes les recettes et|les procédures !', 'g', 21, '#d8397a'), 'pop', { z: k.mille - 0.2 })
        + IN(W / 2, tel ? 104 : 96, k.mille, terme('3 000 feuilles', 'et certaines changent chaque semaine', tel ? 430 : 480, 46), 'stamp', { z: k.poser - 0.2 })
        + IN(tel ? 380 : 800, tel ? 180 : 250, k.changent, K(0, 0, 1.2, AMB('spin', 90, 1, L('M-30 0a30 30 0 0 1 52-21M30 0a30 30 0 0 1-52 21', OR, 8) + F('M12-34l22 8-16 18z', OR) + F('M-12 34l-22-8 16-18z', OR))), 'pop', { z: k.morceau - 0.5 })
        + IN(W / 2, tel ? 104 : 96, k.poser, tag('Tout poser à chaque question ?', OR, 26), 'pop', { z: k.perdrait - 0.1 })
        + IN(W / 2, tel ? 104 : 96, k.perdrait, tag('Claude s’y perdrait', RG, 30), 'stamp')
        + IN(tel ? 240 : 830, tel ? 660 : sol - 6, k.poser, `<g>${perso('robot', tel ? 140 : 190)}</g>` + G(0, tel ? -170 : -216, AMB('pulse', 0.1, 0.7, T(0, 0, '?', { s: 60, f: OR, w: 900 }))), 'rise') + '</g>'
        /* les tokens */
        + `<g data-fx="fade" data-a="${k.morceau - 0.3}" data-z="${k.porte - 0.4}">${jetons}`
        + IN(W / 2, tel ? 110 : 100, k.morceau, tag(tel ? 'Chaque morceau de mot|posé sur le bureau' : 'Chaque morceau de mot posé sur le bureau', TQ, 24), 'pop', { z: k.tokens - 0.4 })
        + IN(W / 2, tel ? 120 : 112, k.tokens - 0.2, terme('Tokens', 'les morceaux de mots qu’on paie', tel ? 380 : 440, 56), 'stamp')
        + many(6, (i) => IN(W / 2 + (i - 2.5) * (tel ? 60 : 70), tel ? 418 : 328, k.paie + i * 0.1, K(0, 0, 1.4, piece(16)), 'drop'))
        + IN(tel ? 128 : 300, tel ? 512 : 430, k.lit, terme('lus', 'ceux que Claude lit', tel ? 208 : 280, 38), 'gauche')
        + IN(tel ? 352 : 660, tel ? 512 : 430, k.ecrit, terme('écrits', 'ceux qu’il écrit', tel ? 208 : 280, 38), 'droite') + '</g>'
        /* le chercheur à la porte */
        + `<g data-fx="fade" data-a="${k.porte - 0.3}">${casiers}${cabine(b, { rh: tel ? 140 : 170 })}`
        + qui(tel ? 110 : 420, tel ? 560 : sol - 4, tel ? 170 : 210, k.porte, 'employe', '', { fx: 'gauche' })
        + IN(W / 2, tel ? 100 : 82, k.porte, tag('Quelqu’un à la porte', OR, 25), 'pop', { z: k.arrive - 0.2 })
        + IN(W / 2, tel ? 100 : 82, k.arrive, tag('Une question arrive', TQ, 25), 'pop', { z: k.cherche - 0.2 })
        + `<g data-id="q" opacity="0">${feuille(tel ? 170 : 190, 56, 'La question', { c: TQ, s: 22 })}</g>`
        + IN(W / 2, tel ? 100 : 82, k.cherche, tag(tel ? 'Il cherche les 2 bonnes feuilles' : 'Il cherche les deux bonnes feuilles', OR, 23), 'pop', { z: k.repond - 0.2 })
        + `<g data-id="loupe" opacity="0">${loupe(32)}</g>`
        + bon.map(([x, y], i) => `<g data-id="g${i}" opacity="0">${C(0, 0, 40, U('h-or')) + R(-cw / 2 + 2, -21, cw - 4, 42, PAP, `rx="4" ${ct(2.5)}`) + R(-cw / 2 + 2, -21, cw - 4, 7, OR) + [0, 1, 2].map((j) => R(-cw / 2 + 7, -7 + j * 8, cw - 14, 3, '#8a6a8a')).join('')}</g>`).join('')
        + IN(cx + (tel ? 30 : 40), b.y + (tel ? 100 : 110), k.repond, bulle('D’après cette page…', 'd', 20), 'pop')
        + DRAW(`M${cx} ${b.y + (tel ? 110 : 120)}V${d - 4}`, OR, 5, k.page, 0.6)
        + IN(W / 2, tel ? 100 : 82, k.page, tag('Il peut dire de quelle page', VE, 24), 'stamp', { z: k.rag - 0.3 })
        + IN(tel ? W / 2 : 300, tel ? 646 : 280, k.rag - 0.1, terme('RAG', 'chercher les bonnes feuilles, puis répondre', tel ? 440 : 520, 84), 'stamp') + '</g>',
      tick(t, $) {
        mets($('q'), lerp(-100, tel ? 130 : 420, pr(t, k.arrive, 0.9)), tel ? 430 : 240, t >= k.arrive && t < k.repond ? 1 : 0);
        const l = $('loupe'); if (l) { const p = pr(t, k.cherche, k.pose - k.cherche, E.lin), pts = [[ra[0] + 20, ra[1] + 30], [ra[0] + cols * cw - 30, ra[1] + 60], bon[0], [ra[0] + 30, ra[1] + lignes * 44 - 40], bon[1]]; const [x, y] = chemin(pts, p); mets(l, x, y, t >= k.cherche && t < k.pose + 0.2 ? 1 : 0); }
        bon.forEach(([x, y], i) => { const a = k.cherche + (k.pose - k.cherche) * (i ? 0.95 : 0.5), q = pr(t, k.pose + i * 0.3, 0.9, E.io), [gx, gy] = chemin([[x, y], [(x + cx) / 2, b.y - 10], [cx + (i ? 1 : -1) * (tel ? 60 : 74), d + 40]], q); mets($('g' + i), gx, gy, t >= a ? 1 : 0, 1 + q * 0.8); });
      },
    };
  };

  /* 7. Un mot sous la porte : l'outil, puis l'agent. */
  plans['Un mot sous la porte'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b = tel ? { x: 40, y: 150, w: 400, h: 290 } : { x: 50, y: 118, w: 380, h: 356 }, cx = b.x + b.w / 2;
    const px = tel ? 392 : 480, py = tel ? 456 : sol, ax = tel ? 240 : 770, ay = tel ? 704 : sol;
    const fente = [px, py - 16];
    const fromage = (r) => EL(0, 0, r, r * 0.34, '#ffe08a', ct(3)) + R(-r, -r * 0.6, r * 2, r * 0.6, '#ffc83d') + L(`M${-r}-${r * 0.6}V0M${r}-${r * 0.6}V0`, INK, 3) + EL(0, -r * 0.6, r, r * 0.34, '#ffe08a', ct(3));
    const boucle = [['mot', 0, OR], ['réponse', 1, TQ], ['mot suivant', 2, OR]];
    const lx = tel ? 240 : 480, ly = tel ? 330 : 286, lr = tel ? 132 : 140;
    const pt = (a, r = lr) => [lx + Math.cos(a) * r, ly + Math.sin(a) * r];
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.choisit - 0.4}">`
        + cabine(b, { rh: tel ? 138 : 180, rx: tel ? cx - 40 : cx - 30 }) + G(px, py, porte(tel ? 84 : 96, tel ? 200 : 260))
        + qui(tel ? 90 : 660, tel ? 680 : sol - 6, tel ? 160 : 200, k.reste, 'client', '', { z: k.heures - 0.2 })
        + IN(tel ? 118 : 690, tel ? 515 : 262, k.commande - 0.2, bulle(tel ? 'Où est ma commande|de fromage ?' : 'Où est ma commande|de fromage ?', 'g', 23, '#2c7f92'), 'pop', { z: k.heures - 0.2 })
        + IN(ax, ay - (tel ? 0 : 0), k.heures - 0.2, armoire(tel ? 200 : 210, tel ? 190 : 240), 'rise')
        + IN(tel ? 370 : 900, tel ? 560 : 150, k.commande + 0.3, K(0, 0, 1, fromage(34)), 'drop')
        + IN(tel ? 104 : 640, tel ? 540 : 130, k.heures, K(0, 0, tel ? 0.9 : 1, C(0, 0, 40, PAP, ct(5)) + AMB('spin', 200, 1, L('M0 0V-30', INK, 5)) + AMB('spin', 20, 1, L('M0 0V-19', RG, 6)) + C(0, 0, 5, INK) + G(0, 66, tag('change chaque heure', OR, 20))), 'pop', { z: k.ecrire - 0.2 })
        + IN(tel ? cx : 300, tel ? 100 : 80, k.enferme, tag('Claude est enfermé :|il ne peut pas aller voir', RG, 22), 'stamp', { z: k.ecrire - 0.2 })
        + IN(cx, tel ? 100 : 80, k.ecrire, tag('Mais il peut écrire', OR, 27), 'pop', { z: k.outil - 0.3 })
        + IN(cx - (tel ? 10 : 0), b.y + (tel ? 116 : 112), k.regarde, bulle(tel ? 'Regarde la commande|412, s’il te plaît.' : 'Regarde la commande 412,|s’il te plaît.', 'g', 21), 'pop', { z: k.programme + 0.4 })
        + `<g data-id="mot" opacity="0">${feuille(tel ? 190 : 200, 64, 'Commande 412 ?', { c: '#ff9f7a', s: 22 })}</g>`
        + `<g data-id="rep" opacity="0">${feuille(tel ? 190 : 200, 64, 'Livraison jeudi', { c: VE, s: 24 })}</g>`
        + IN(tel ? 240 : 770, tel ? 490 : 196, k.programme, tag('Le programme va voir', TQ, 22), 'pop', { z: k.outil - 0.3 })
        + IN(cx, tel ? 100 : 82, k.outil - 0.2, terme('Outil', 'Claude demande, le programme exécute', tel ? 420 : 380, 52), 'stamp')
        + IN(cx, b.y + 70, k.demande, tag('Claude demande', OR, 22), 'pop')
        + IN(ax, ay - (tel ? 220 : 280), k.execute - 0.4, tag('Le programme exécute', TQ, 22), 'pop') + '</g>'
        /* l'agent : la boucle */
        + `<g data-fx="fade" data-a="${k.choisit - 0.2}">`
        + C(lx, ly, lr, 'none', `stroke="${U('laiton')}" stroke-width="16"`) + AMB('dash', 40, 1, `<circle cx="${lx}" cy="${ly}" r="${lr}" fill="none" stroke="#fff3e2" stroke-width="4" stroke-dasharray="10 22"/>`)
        + G(lx, ly, turbine(tel ? 58 : 66))
        + boucle.map(([nom, i, c]) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 3, [x, y] = pt(a); return IN(x, y, [k.choisit, k.recue, k.recue + 0.9][i], tag(nom, c, 24), 'pop'); }).join('')
        + `<g data-id="bille" opacity="0">${C(0, 0, 34, U('h-or'))}${C(0, 0, 12, OR, ct(3))}</g>`
        + IN(lx, tel ? 104 : 80, k.choisit, tag(tel ? 'Il choisit lui-même|le mot suivant' : 'Il choisit lui-même le mot suivant', OR, 25), 'pop', { z: k.finir - 0.2 })
        + IN(tel ? 240 : 800, tel ? 500 : 240, k.finir, ok(28) + G(0, 50, tag('Travail fini', VE, 22)), 'stamp')
        + IN(tel ? 240 : 480, tel ? 630 : 496, k.agent - 0.2, terme('Agent', 'il enchaîne les mots, jusqu’à finir le travail', tel ? 440 : 500, tel ? 46 : 34), 'stamp') + '</g>',
      tick(t, $) {
        const p = pr(t, k.glisse, 1.6, E.io), q = pr(t, k.programme - 0.2, 0.8, E.io), dedans = [cx + 30, desk(b) + 40];
        const [x, y] = chemin([dedans, fente, tel ? [px - 90, py + 30] : [px + 100, py - 30]], p);
        const [x2, y2] = chemin([[x, y], [ax - (tel ? 20 : 20), ay - (tel ? 100 : 130)]], q);
        mets($('mot'), x2, y2, t >= k.glisse - 0.1 && q < 1 ? 1 : 0, 1 - 0.4 * q);
        const r = pr(t, k.pose - 0.2, 1.7, E.io), [x3, y3] = chemin([[ax - 20, ay - (tel ? 100 : 130)], tel ? [px - 90, py + 30] : [px + 110, py - 40], fente, dedans], r);
        mets($('rep'), x3, y3, t >= k.pose - 0.2 && t < k.outil - 0.2 ? 1 : 0, 0.7 + 0.3 * r);
        const [bx, by] = pt(-Math.PI / 2 + (t - k.choisit) * 1.9); mets($('bille'), bx, by, t > k.choisit && t < k.finir + 0.2 ? 1 : 0);
      },
    };
  };

  /* 8. La question de Léon : une demande n'est pas une action. */
  plans['La question de Léon'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), b = tel ? { x: 40, y: 150, w: 400, h: 250 } : { x: 40, y: 150, w: 330, h: 324 }, cx = b.x + b.w / 2;
    const vx = tel ? 420 : 500, vy = tel ? 462 : 330;
    const vanne = R(-14, -10, 28, tel ? 60 : sol - vy + 10, U('fonte'), ct(3)) + C(0, -20, 52, U('laiton'), ct(4)) + C(0, -20, 38, U('verre'), ct(3)) + `<g data-id="aig">${L('M0-20V-52', '#fff3e2', 5)}</g>` + C(0, -20, 6, RG, ct(2)) + T(0, 8, '100 €', { s: 20, f: OR, w: 900 });
    return {
      html: cabine(b, { rh: tel ? 112 : 170, rx: tel ? cx : cx - 30 })
        + IN(vx, vy, 0.2, vanne, 'rise', { z: k.decide - 0.4 })
        + `<g data-fx="fade" data-a="0" data-z="${k.peut - 0.3}">${qui(tel ? 340 : 830, tel ? 684 : sol - 4, tel ? 140 : 240, k.leon, 'leon', 'Léon, sécurité', { fx: 'droite' })}`
        + IN(tel ? 240 : 800, tel ? 600 : 214, k.main, K(0, 0, 1, C(0, 0, 30, OR, ct(3.5)) + T(0, 13, '!', { s: 40, f: INK, w: 900 })), 'stamp', { z: k.rembourser - 0.2 })
        + IN(tel ? 320 : 806, tel ? 566 : 222, k.rembourser - 0.4, bulle(tel ? 'Et s’il demande de|rembourser 10 000 € ?' : 'Et s’il demande de|rembourser 10 000 € ?', 'd', 22, '#262a4a'), 'pop', { z: k.cache - 0.2 })
        + IN(tel ? 128 : 640, tel ? 560 : 200, k.trompe, tag('Il se trompe ?', OR, 23), 'gauche')
        + IN(tel ? 128 : 640, tel ? 636 : 280, k.cache - 0.3, tag('Ou un ordre|caché ?', RG, 23), 'gauche') + '</g>'
        + `<g data-id="mot" opacity="0">${feuille(tel ? 220 : 210, 70, 'Rembourse|10 000 €', { c: RG, s: 24 })}</g>`
        + `<g data-fx="fade" data-a="${k.peut - 0.2}" data-z="${k.donc - 0.3}">${qui(tel ? 100 : 650, tel ? 700 : sol - 4, tel ? 170 : 220, k.peut - 0.2, 'albert', '')}`
        + IN(tel ? 340 : 820, tel ? 704 : sol, k.peut, armoire(tel ? 180 : 200, tel ? 150 : 220), 'rise')
        + IN(tel ? 152 : 660, tel ? 564 : 228, k.peut, bulle('Il peut demander|ce qu’il veut.', 'g', 22), 'pop', { z: k.non - 0.2 })
        + IN(tel ? 152 : 660, tel ? 564 : 228, k.non - 0.2, bulle('Mon programme|peut dire non.', 'g', 23, VE), 'pop', { z: k.cent - 0.3 })
        + IN(tel ? 240 : vx, tel ? 440 : vy - 30, k.non + 0.1, K(0, 0, 1, R(-70, -36, 140, 72, '#3a1030', `rx="10" stroke="${RG}" stroke-width="6"`) + T(0, 16, 'NON', { s: 46, f: '#ffd0d8', w: 900 })), 'stamp', { z: k.cent - 0.2 })
        + IN(tel ? 240 : 730, tel ? 100 : 100, k.cent - 0.2, tag(tel ? 'Au-dessus de 100 €' : 'Au-dessus de 100 €', OR, 27), 'drop')
        + IN(tel ? 250 : 730, tel ? 556 : 200, k.signature - 0.3, feuille(tel ? 250 : 260, 104, 'Signature|de Virginie', { c: '#ff8ab8', s: 24 }) + DRAW('M-70 38q14-18 24 0t26-4t28 2t40-8', '#d8397a', 4, k.signature + 0.5, 0.9), 'droite') + '</g>'
        + `<g data-fx="fade" data-a="${k.donc - 0.1}">`
        + IN(tel ? 240 : 680, tel ? 530 : 200, k.donc, tag(tel ? 'On ne compte pas sur|Claude pour être parfait' : 'On ne compte pas sur|Claude pour être parfait', TQ, 24), 'pop')
        + IN(tel ? 240 : 680, tel ? 646 : 332, k.decide - 0.2, terme('Guardrails', tel ? 'on décide ce qui a le droit|de sortir du bureau' : 'on décide ce qui a le droit|de sortir du bureau', tel ? 420 : 430, tel ? 40 : 52), 'stamp') + '</g>'
        + IN(tel ? 240 : 500, tel ? 100 : 86, k.sortir - 0.4, tag('Une demande n’est pas une action', OR, 24), 'stamp'),
      tick(t, $) {
        const p = pr(t, k.rembourser, 1.4, E.out), s = pr(t, k.non, 0.5, E.back);
        const depart = [cx, b.y + b.h - 50], arret = tel ? [200, 420] : [390, 420];
        const [x, y] = chemin([depart, arret], p), r = pr(t, k.non + 0.6, 0.6);
        mets($('mot'), lerp(x, depart[0] + (tel ? -40 : 10), r), y, t >= k.rembourser && t < k.donc ? 1 : 0, 0.9, -6 * s);
        const a = $('aig'); if (a) a.setAttribute('transform', `rotate(${n(-70 + 140 * pr(t, k.rembourser + 0.4, 0.8, E.back) + Math.sin(t * 9) * 2)} 0 -20)`);
      },
    };
  };

  /* 9. Le défi. */
  plans['À toi'] = ({ k, blocs, W, H, tel }) => {
    const sol = SOL(tel), items = blocs[0].options;
    const opt = (it, i) => { const y = tel ? 250 + i * 150 : 226 + i * 108, w = tel ? 444 : 680; return IN(W / 2, y, it.a, R(-w / 2 + 6, -38 + 8, w, 82, '#0b0520', 'rx="16" opacity=".45"') + R(-w / 2, -38, w, 82, U('laiton'), `rx="16" ${ct(3.5)}`) + R(-w / 2 + 9, -29, w - 18, 64, U('verre'), 'rx="10"') + C(-w / 2 + 44, 3, 24, i ? TQ : OR, ct(3)) + T(-w / 2 + 44, 13, String(i + 1), { s: 28, f: INK, w: 900 }) + T(8, tel ? -2 : 11, it.txt.replace(/^\d\.\s*/, '').replace(tel ? ' dans le' : /$^/, '|dans le').replace(tel ? ' plus puissant' : /$^/, '|plus puissant'), { s: tel ? 21 : 26, f: '#fff3e2', max: w - 150 }), i ? 'droite' : 'gauche') + (it.on != null ? IN(W / 2 + w / 2 - 36, y - 30, it.on, ok(30), 'stamp') : '') + (it.mal != null ? IN(W / 2 + w / 2 - 36, y - 30, it.mal, ko(28), 'stamp') : ''); };
    const b = tel ? { x: 40, y: 170, w: 400, h: 280 } : { x: 260, y: 130, w: 440, h: 344 }, d = desk(b), cx = b.x + b.w / 2;
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.corriges - 0.3}">${cabine(b, { rh: tel ? 130 : 172 })}`
        + IN(W / 2, tel ? 108 : 82, k.toi, tag('À toi !', OR, 40), 'stamp', { z: k.lundi - 0.2 })
        + IN(W / 2, tel ? 108 : 80, k.lundi, tag('Lundi', OR, 30), 'drop', { z: k.mardi - 0.2 })
        + IN(W / 2, tel ? 108 : 80, k.mardi, tag('Mardi : sans l’historique', RG, 26), 'stamp')
        + qui(tel ? 90 : 120, tel ? 700 : sol - 4, tel ? 170 : 220, k.lundi, 'client', '')
        + IN(tel ? 110 : 140, tel ? 530 : 236, k.noix - 0.4, bulle(tel ? 'Je suis allergique|aux noix.' : 'Je suis allergique|aux noix.', 'g', 22, '#2c7f92'), 'pop', { z: k.mardi - 0.2 })
        + `<g data-id="allergie">${feuille(tel ? 230 : 250, 60, 'Allergie : noix', { c: RG, s: 24 })}</g>`
        + IN(tel ? 110 : 140, tel ? 530 : 236, k.fromage - 0.3, bulle(tel ? 'Quel fromage me|conseilles-tu ?' : 'Quel fromage me|conseilles-tu ?', 'g', 22, '#2c7f92'), 'pop')
        + IN(cx, d + 40, k.fromage, feuille(tel ? 230 : 250, 60, 'Quel fromage ?', { c: TQ, s: 24 }), 'droite')
        + IN(cx + (tel ? 20 : 40), b.y + (tel ? 88 : 110), k.propose, bulle('Un fromage aux noix !', tel ? 'd' : 'g', 23), 'pop')
        + IN(tel ? 380 : 820, tel ? 610 : 300, k.propose + 1, K(0, 0, 1.2, EL(0, 0, 30, 36, '#b97a44', ct(3)) + L('M0-36V36M-20-14q14 8 0 20t6 20M20-14q-14 8 0 20t-6 20', '#5a3018', 3)) + G(0, 66, tag('Aux noix !', RG, 22)), 'stamp') + '</g>'
        + `<g data-fx="fade" data-a="${k.corriges - 0.2}" data-z="${k.tentant - 0.4}">`
        + IN(W / 2, tel ? 120 : 110, k.corriges, tag('Que corriges-tu ?', OR, 34), 'stamp') + items.map(opt).join('') + '</g>'
        + `<g data-fx="fade" data-a="${k.tentant - 0.2}">${cabine(b, { rh: tel ? 130 : 172, id: 'bot2' })}`
        + IN(W / 2, tel ? 108 : 80, k.tentant, tag(tel ? 'Un modèle plus puissant ?' : 'Un modèle plus puissant : tentant…', OR, 25), 'pop', { z: k.manquait - 0.2 })
        + IN(cx, d + 40, k.vide - 0.3, R(-100, -26, 200, 52, 'none', `rx="8" stroke="${RG}" stroke-width="4" stroke-dasharray="12 9"`) + T(0, 8, 'bureau vide', { s: 22, f: '#ffd0d8' }), 'pop', { z: k.apporte - 0.2 })
        + IN(cx + (tel ? 20 : 40), b.y + (tel ? 112 : 110), k.devinerait, bulle('Je devine, avec style !', tel ? 'd' : 'g', 22), 'pop', { z: k.manquait - 0.2 })
        + IN(W / 2, tel ? 108 : 80, k.manquait, tag('Il manquait une information', RG, 26), 'stamp', { z: k.apporte - 0.2 })
        + IN(W / 2, tel ? 108 : 80, k.apporte - 0.1, tag('Donc on apporte l’information', VE, 27), 'stamp')
        + IN(cx, d + 40, k.apporte, feuille(tel ? 260 : 280, 62, 'Allergie : noix', { c: VE, s: 27 }), 'haut', { d: 0.8 })
        + IN(cx + 150, d - 8, k.apporte + 0.7, ok(30), 'stamp') + '</g>',
      tick(t, $) {
        const p = pr(t, k.noix, 0.9, E.out), s = pr(t, k.historique, 0.7, E.in), a = $('allergie');
        mets(a, lerp(cx, cx + (tel ? 260 : 500), s), lerp(b.y + 20, d + 40, p) - s * 60, t >= k.noix && s < 1 ? 1 : 0, 1, s * 40);
      },
    };
  };

  /* 10. La règle, gravée au-dessus de l'écran. */
  plans['À retenir'] = ({ k, W, H, tel }) => {
    const sol = SOL(tel), w = tel ? 440 : 660, cx = W / 2, cy = tel ? 270 : 230;
    const plaqueRegle = R(-w / 2 + 8, -94 + 10, w, 188, '#0b0520', 'rx="20" opacity=".45"') + R(-w / 2, -94, w, 188, U('laiton'), `rx="20" ${ct(4)}`) + R(-w / 2 + 12, -82, w - 24, 164, U('verre'), 'rx="12"') + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => vis(a * (w / 2 - 7), b * 87, 4)).join('');
    const lignes = tel ? ['Claude ne connaît que', 'ce qu’il a appris,', 'et ce qu’on pose', 'sur son bureau.'] : ['Claude ne connaît que ce qu’il a appris,', 'et ce qu’on pose sur son bureau.'];
    const ly = (i) => (tel ? -50 + i * 38 : -14 + i * 46);
    return {
      html: `<g data-fx="fade" data-a="0" data-z="${k.colle - 0.3}">${G(cx, tel ? 320 : 280, turbine(tel ? 90 : 96, 'Claude'))}`
        + qui(tel ? 120 : 240, sol - 4, tel ? 200 : 230, 0.1, 'virginie', '') + qui(tel ? 360 : 720, sol - 4, tel ? 190 : 220, 0.3, 'client', '')
        + `<g data-id="assiette" opacity="0">${EL(0, 16, 56, 12, PAP, ct(3)) + F('M-40 14L30-18q14 6 14 24z', '#ffc83d', ct(3)) + C(-6, 6, 5, '#e09a1f') + C(22, 0, 4, '#e09a1f') + L('M-6-22q8-10 0-20M14-30q8-10 0-20', '#fff', 3, 'opacity=".8"')}</g>`
        + IN(cx, tel ? 100 : 96, k.offert, tag('Une raclette offerte', OR, 27), 'pop') + '</g>'
        + `<g data-fx="fade" data-a="${k.colle - 0.2}">`
        + IN(cx, tel ? 100 : 82, k.colle, tag('À retenir', OR, 30), 'stamp')
        + IN(cx, cy, k.colle + 0.3, plaqueRegle, 'haut', { d: 0.8 })
        + lignes.map((l, i) => IN(cx, cy + ly(i) + (tel ? 8 : 0), i < lignes.length / 2 ? k.connait + i * 0.5 : k.pose - 0.4 + (i - lignes.length / 2) * 0.6, T(0, 0, l, { s: tel ? 30 : 31, f: i < lignes.length / 2 ? '#fff3e2' : OR, w: 900, max: w - 40 }), 'fade')).join('')
        + IN(cx, tel ? 420 : 370, k.trompe, tag('Quand il se trompe…', RG, 25), 'pop')
        + IN(tel ? 240 : 420, tel ? 560 : 444, k.cherche, feuille(tel ? 380 : 420, 76, '… cherche la feuille qui manque', { c: OR, s: 24 }), 'rise')
        + qui(tel ? 380 : 800, tel ? 714 : sol, tel ? 110 : 160, k.trompe, 'albert', '')
        + `<g data-id="loupe" opacity="0">${loupe(28)}</g>` + '</g>',
      tick(t, $) {
        const p = pr(t, k.offert, 1.3, E.io); mets($('assiette'), lerp(tel ? 170 : 310, tel ? 300 : 640, p), (tel ? 530 : 370) - Math.sin(p * Math.PI) * 50, t >= k.offert - 0.2 && t < k.colle - 0.3 ? 1 : 0);
        mets($('loupe'), (tel ? 70 : 165) + Math.sin(t * 1.8) * (tel ? 16 : 22), (tel ? 490 : 444) + Math.cos(t * 2.6) * 12, t >= k.manque - 0.3 ? 1 : 0);
      },
    };
  };

  /* 11. Trois portes de la salle, cliquables. */
  plans['Pour aller plus loin'] = ({ blocs, W, H, tel }) => {
    const items = blocs.find((b) => b.t === 'plusloin').items, w = tel ? 444 : 720;
    return {
      html: IN(W / 2, tel ? 116 : 104, 0.1, tag('Pour aller plus loin', OR, 34), 'pop') + G(tel ? 240 : 480, tel ? 660 : 490, K(0, 0, 0.9, roue(30, 20))) + G(tel ? 300 : 540, tel ? 676 : 506, roue(18, -34))
        + items.map((x, i) => IN(W / 2, (tel ? 240 : 206) + i * (tel ? 134 : 100), x.a, `<a href="#/m/${x.vers}">${R(-w / 2 + 6, -42 + 8, w, 88, '#0b0520', 'rx="16" opacity=".45"')}${R(-w / 2, -42, w, 88, U('laiton'), `rx="16" ${ct(3.5)}`)}${R(-w / 2 + 8, -34, w - 16, 72, U('verre'), 'rx="10"')}${C(-w / 2 + 40, 2, 21, [TQ, '#c3b2f6', OR][i], ct(3))}${T(-w / 2 + 41, 12, '›', { s: 32, f: INK, w: 900 })}${T(24, -6, x.quoi, { s: 19, w: 650, f: '#c9b8f0', max: w - 100 })}${T(24, 24, x.titre, { s: 24, f: '#fff3e2', max: w - 100 })}</a>`, 'droite')).join(''),
    };
  };

  /* Un voile en haut, sous les titres des chapitres, et la barre de laiton qui balaie d'un plan à l'autre. */
  const dessus = ({ W, H }) => ({ html: `<linearGradient id="in2-voile" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#150d34" stop-opacity=".85"/><stop offset="1" stop-color="#150d34" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="${W}" height="60" fill="url(#in2-voile)"/><g data-id="barre" opacity="0">${R(-14, -10, 28, H + 20, U('laiton'), ct(3))}${many(9, (i) => vis(0, 20 + i * (H / 9), 5))}</g>` });
  function passage({ p, W, avant, cur, $ }) {
    const barre = $?.('barre'); if (barre) barre.style.opacity = avant ? 1 : 0;
    if (!avant) return;
    const e = E.io(p);
    avant.setAttribute('transform', `translate(${n(-e * W)} 0)`); cur.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
    barre?.setAttribute('transform', `translate(${n((1 - e) * W)} 0)`);
  }

  FM.films.intro = { defs, fond, dessus, plans, passage, dur: 0.9 };
})();
