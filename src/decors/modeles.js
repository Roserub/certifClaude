/* La famille de modèles : un seul pas de tir, quatre lanceurs de taille croissante (Haiku, Sonnet, Opus, Fable). */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, etoiles } = DKIT;
  const TIERS = { H: ['#b4fbf6', '#2fb3c2', '#0e5568'], S: ['#ffe0ae', '#e29443', '#7c421a'], O: ['#ffb4da', '#d0449a', '#6c1857'], F: ['#ded0ff', '#8c64e6', '#351f7a'] };
  const K = 'stroke="#15102e" stroke-width="2"';
  const defs = (p) => `<defs>${Object.entries(TIERS).map(([k, c]) => `<linearGradient id="${p}${k}" x1="0" x2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset=".28" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join('')}<linearGradient id="${p}w" x1="0" x2="1"><stop offset="0" stop-color="#9aa0c6"/><stop offset=".27" stop-color="#fffdf6"/><stop offset=".6" stop-color="#cfcde4"/><stop offset=".86" stop-color="#6b6a96"/><stop offset="1" stop-color="#8d7fae"/></linearGradient><linearGradient id="${p}n" x1="0" x2="1"><stop offset="0" stop-color="#3a3662"/><stop offset=".3" stop-color="#8d89bd"/><stop offset="1" stop-color="#17142e"/></linearGradient><linearGradient id="${p}b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3d6" stop-opacity=".22"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></linearGradient></defs>`;
  /* Un lanceur : axe x, base b, hauteur h, largeur w ; boost = propulseurs d'appoint. */
  function fusee(p, k, x, b, h, w, boost) {
    const u = (n) => `url(#${p}${n})`, c = TIERS[k], r = w / 2, Y = (f) => b - h * f, det = w > 30;
    const tuyere = (cx, l, y) => F(`M${cx - l * .25} ${y}h${l * .5}l${l * .22} ${l * .5}h${-l * .94}z`, u('n'), K) + `<ellipse cx="${cx}" cy="${y + l * .5}" rx="${l * .47}" ry="${l * .09}" fill="#0b0818"/>`;
    const ogive = (cx, l, y, haut, f) => F(`M${cx - l / 2} ${y}C${cx - l / 2} ${y - haut * .55} ${cx - l * .16} ${y - haut * .92} ${cx} ${y - haut}C${cx + l * .16} ${y - haut * .92} ${cx + l / 2} ${y - haut * .55} ${cx + l / 2} ${y}Z`, f, K);
    let s = `<ellipse cx="${x}" cy="${b + 3}" rx="${w * (boost ? 1.4 : 1)}" ry="${w * .13}" fill="#04030f" opacity=".6"/>`;
    /* ailerons */
    s += [-1, 1].map((d) => F(`M${x + d * r * .9} ${Y(.2)}C${x + d * (r + w * .25)} ${Y(.15)} ${x + d * (r + w * .42)} ${Y(.08)} ${x + d * (r + w * .45)} ${b - 4}L${x + d * r * .9} ${Y(.06)}Z`, d < 0 ? c[1] : c[2], K)).join('');
    s += tuyere(x - w * .22, w * .4, Y(.055)) + tuyere(x + w * .22, w * .4, Y(.055));
    /* premier étage */
    s += R(x - r, Y(.52), w, h * .465, u('w'), K) + R(x - r, Y(.085), w, h * .03, u('n'), K);
    /* second étage et coiffe */
    const w2 = w * .86, r2 = w2 / 2;
    s += R(x - r2, Y(.76), w2, h * .2, u('w'), K);
    s += F(`M${x - r} ${Y(.52)}L${x - r2} ${Y(.565)}h${w2}L${x + r} ${Y(.52)}Z`, u('n'), K);
    if (det) s += fois(6, (i) => L(`M${x - r + 2 + i * (w - 4) / 6} ${Y(.524)}l${(w - 4) / 12} ${-h * .035}l${(w - 4) / 12} ${h * .035}`, '#c9c6ee', 1.4, 'opacity=".7"'));
    const wc = w * 1.08;
    s += F(`M${x - r2} ${Y(.76)}L${x - wc / 2} ${Y(.79)}h${wc}L${x + r2} ${Y(.76)}Z`, u('w'), K) + R(x - wc / 2, Y(.855), wc, h * .065, u('w'), K) + ogive(x, wc, Y(.855), h * .145, u(k));
    s += R(x - wc / 2, Y(.855), wc, h * .012, '#241d48') + R(x - r, Y(.47), w, h * .05, u(k), K) + R(x - r, Y(.2), w, h * .022, u(k)) + R(x - r2, Y(.62), w2, h * .03, u(k), K);
    /* le signe au sommet, comme sur les tours de la ville */
    const m = Math.max(w, 26), y1 = Y(1) + 2;
    if (k === 'H' || k === 'S') { const col = k === 'H' ? '#7ff8ff' : '#ffe98a'; s += (k === 'S' ? R(x - m * .17, y1 - m * .16, m * .34, m * .2, '#4a2a5c', K) : '') + rond(x, y1 - m * .3, m * .13, col) + rond(x, y1 - m * .3, m * .27, col, 'opacity=".25"'); }
    if (k === 'O') s += F(`M${x - m * .34} ${y1 + 4}v${-m * .1}a${m * .34} ${m * .36} 0 0 1 ${m * .68} 0v${m * .1}z`, '#4a1848', `stroke="#ff8ae8" stroke-width="${Math.max(2, m * .07)}"`);
    if (k === 'F') { const st = (cy, r) => F('M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z', '#ffea5c', K);
      s += F(`M${x - m * .36} ${y1 + 6}L${x} ${y1 - m * .56}L${x + m * .36} ${y1 + 6}z`, '#3a1c4c', `stroke="#f1e6ff" stroke-width="${Math.max(2, m * .06)}" stroke-linejoin="round"`) + st(y1 - m * .74, m * .22); }
    for (const f of [.15, .26, .34, .42, .7]) s += L(`M${x - (f > .52 ? r2 : r)} ${Y(f)}h${f > .52 ? w2 : w}`, '#55517f', 1, 'opacity=".5"');
    if (det) for (const f of [.15, .34, .42]) s += fois(5, (i) => rond(x - r + w * (.14 + i * .18), Y(f) + 4, 1.1, '#55517f'));
    /* hublot et initiale */
    s += rond(x - w * .05, Y(.69), w * .18, u('n'), K) + rond(x - w * .05, Y(.69), w * .12, '#7fe8ff') + rond(x - w * .09, Y(.69) - w * .04, w * .038, '#fff');
    const NOM = { H: ['HAIKU', '#9ffcff'], S: ['SONNET', '#fff0a8'], O: ['OPUS', '#ff9fe8'], F: ['FABLE', '#f1e6ff'] }[k];
    const t = Math.min(w * .52, h * .36 / NOM[0].length);
    s += R(x - t * .72, Y(.465), t * 1.44, t * NOM[0].length + t * .4, '#0d0820', `rx="${t * .25}" stroke="${c[1]}" stroke-width="2"`) + [...NOM[0]].map((l, i) => T(x, Y(.465) + t * (i + 1), l, t * .96, NOM[1])).join('');
    s += R(x - r + w * .2, Y(.5), w * .07, h * .4, '#fff', 'opacity=".45" rx="2"');
    if (boost) for (const d of [-1, 1]) {
      const bw = w * .4, cx = x + d * (r + bw / 2 + 1);
      s += tuyere(cx, bw * .85, Y(.05)) + R(cx - bw / 2, Y(.36), bw, h * .31, u('w'), K) + ogive(cx, bw, Y(.36), h * .085, u(k)) + R(cx - bw / 2, Y(.32), bw, h * .02, u(k)) + R(cx - bw / 2, Y(.13), bw, h * .04, u(k), K) + R(cx - bw / 2, Y(.065), bw, h * .018, u('n'))
        + L(`M${cx} ${Y(.29)}H${x + d * r}M${cx} ${Y(.1)}H${x + d * r}`, '#3a3662', Math.max(2, w * .06));
    }
    return s;
  }
  /* Tour de service en treillis, avec bras vers le lanceur. */
  function tour(x, b, h, l, vers, bras) {
    let s = R(x, b - h, 5, h, '#6a66a0') + R(x + l, b - h, 5, h, '#3b3766');
    for (let y = b - h; y < b - l + 2; y += l) s += L(`M${x + 3} ${y}h${l}L${x + 3} ${y + l}M${x + 3} ${y}L${x + l + 3} ${y + l}`, '#57538a', 2);
    s += bras.map((f) => { const y = b - h * f; return R(Math.min(vers, x), y, Math.abs(x - vers), 7, '#8a86bc', K) + L(`M${x} ${y + 24}L${(x + vers) / 2} ${y + 6}`, '#57538a', 3) + rond(x + l / 2 + 3, y - 5, 9, '#ff7088', 'opacity=".25"') + rond(x + l / 2 + 3, y - 5, 3.5, '#ff8ea0'); }).join('');
    return s + L(`M${x + l / 2 + 2} ${b - h}v-34`, '#8a86bc', 3) + rond(x + l / 2 + 2, b - h - 36, 4, '#ff8ea0');
  }
  const plaque = (x, y, nom, k, l = 104, t = 19) => R(x - l / 2, y, l, t * 1.65, '#140f2c', `rx="6" stroke="${TIERS[k][1]}" stroke-width="3"`) + T(x, y + t * 1.18, nom, t, TIERS[k][0], 'letter-spacing="1.5"');
  /* La console qui porte le pas de tir, au milieu de la page. */
  const socle = R(2, 660, 396, 18, '#4d4880', `rx="4" ${K}`) + fois(10, (i) => F(`M${10 + i * 39} 665h20l-8 9h-20z`, '#eab14e')) + [26, 356].map((x) => R(x, 678, 18, 22, '#2a2450')).join('');
  const proj = (p, x, b, dx, h) => F(`M${x - 7} ${b}L${x + dx - 36} ${b - h}h72L${x + 7} ${b}Z`, `url(#${p}b)`) + F(`M${x - 12} ${b + 8}l4-14h16l4 14z`, '#2a2650', K) + rond(x, b - 5, 5, '#fff3d6') + rond(x, b - 5, 13, '#fff3d6', 'opacity=".2"');
  function art() {
    const h = des(41);
    const crete = (y, a, c, o) => { let d = `M0 260V${y}`; for (let x = 0; x <= 1600; x += 80) d += `L${x} ${(y - h() * a).toFixed(0)}`; return F(d + 'V260Z', c, `opacity="${o}"`); };
    const ciel_ = `<style>@media(max-width:700px){.mo-ciel{display:none}}</style><defs><radialGradient id="mo-lune" cx=".34" cy=".32" r=".75"><stop offset="0" stop-color="#fffaf0"/><stop offset=".65" stop-color="#d9d0f0"/><stop offset="1" stop-color="#8f86bd"/></radialGradient></defs>`
      + etoiles(h, 120, 460) + `<g class="mo-ciel">${lueur('mo-h', 1300, 150, 240, 220, '#cbbcff', 0.32) + rond(1300, 150, 72, 'url(#mo-lune)') + [[-24, -22, 20], [20, 16, 26], [-28, 30, 10], [30, -32, 9], [-2, 48, 7]].map(([a, b, r]) => rond(1300 + a, 150 + b, r, '#9a91c6', 'opacity=".34"') + rond(1300 + a + 2, 150 + b + 2, r * .75, '#c3bae4', 'opacity=".4"')).join('')}</g>`;
    const sol_ = `<defs><linearGradient id="mo-sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5288"/><stop offset=".12" stop-color="#3a335f"/><stop offset="1" stop-color="#151030"/></linearGradient></defs>`
      + lueur('mo-a', 800, 130, 900, 120, '#ff9d6b', 0.45) + crete(124, 56, '#43346f', 0.7) + crete(142, 24, '#261c4a', 1)
      /* le pas de tir : une seule dalle d'un bord à l'autre */
      + R(0, 142, 1600, 118, 'url(#mo-sol)') + R(0, 142, 1600, 4, '#a89fd8') + fois(21, (i) => L(`M${800 + (i - 10) * 80} 146L${800 + (i - 10) * 118} 196`, '#181334', 2, 'opacity=".55"'));
    const G0 = '<style>.d-modeles .d-art .d-g,.d-modeles .d-art .d-d{overflow:visible}</style>';
    const pied = (x, l) => R(x - l / 2, 592, l, 14, '#6b64a0', K) + R(x - l / 2 + 8, 606, l - 16, 10, '#2a2450') + fois(2, (i) => R(x - l * .4 + i * l * .68, 578, l * .12, 16, '#4d4880', K));
    const g = G0 + defs('mo-g') + `<g class="mo-g">${socle + lueur('mo-c', 200, 600, 230, 60, '#ffd9a0', 0.45) + tour(372, 592, 352, 30, 306, [.86, .52]) + pied(104, 130) + pied(274, 160)
      + fusee('mo-g', 'H', 104, 592, 300, 50) + fusee('mo-g', 'S', 274, 592, 440, 66)
      + proj('mo-g', 34, 612, 55, 250) + proj('mo-g', 190, 612, 60, 300) + plaque(104, 624, 'HAIKU', 'H') + plaque(274, 624, 'SONNET', 'S', 122)}</g>`;
    const d = defs('mo-d') + `<g class="mo-d" transform="translate(14 48.3) scale(0.93)">${socle + lueur('mo-e', 200, 600, 250, 70, '#ffd9a0', 0.45) + tour(356, 592, 730, 36, 322, [.8, .55, .3]) + pied(96, 150) + pied(270, 210)
      + fusee('mo-d', 'O', 96, 592, 620, 76, true) + fusee('mo-d', 'F', 270, 592, 780, 92, true)
      + proj('mo-d', 22, 612, 65, 360) + proj('mo-d', 180, 612, 60, 420) + plaque(96, 624, 'OPUS', 'O') + plaque(270, 624, 'FABLE', 'F')}</g>`;
    const tel = defs('mo-t') + '<g transform="translate(0 -7)">' + lueur('mo-f', 195, 258, 200, 40, '#ffd9a0', 0.4) + tour(356, 252, 196, 15, 336, [.8, .45])
      + R(8, 258, 374, 9, '#6b64a0', K) + R(22, 267, 346, 5, '#2a2450')
      + fusee('mo-t', 'H', 48, 258, 96, 20) + fusee('mo-t', 'S', 112, 258, 136, 27) + fusee('mo-t', 'O', 200, 258, 182, 31, true) + fusee('mo-t', 'F', 300, 258, 212, 37, true)
      + [['HAIKU', 'H', 48, 58], ['SONNET', 'S', 118, 70], ['OPUS', 'O', 200, 58], ['FABLE', 'F', 300, 62]].map(([n, k, x, l]) => plaque(x, 276, n, k, l, 11)).join('') + '</g>';
    return ciel(ciel_) + sol(sol_) + gauche(g) + droite(d) + haut(tel);
  }
  DECORS['modeles'] = { ...DECORS['modeles'], art, fond: 'linear-gradient(#070a22,#131742 34%,#33235f 66%,#7a3f6c 86%,#1a1030)' };
})();
