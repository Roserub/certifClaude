/* Orchestrateur et subagents : la mission sous-marine. La sphère mère répartit ; trois submersibles, chacun dans sa lumière, rapportent. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="mag-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, s) => `<radialGradient id="mag-${id}" cx=".36" cy=".3" r=".8">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const U = (n) => `url(#mag-${n})`;
  const COUL = ['#4be3df', '#ffd36b', '#ff86c4'];
  const defs = `<defs>${rg('coque', ['#f0b9ff', '#a645b4', '#541b70', '#28093f'])}${rg('pod', ['#ffffff', '#a8cbe0', '#4a6a8c', '#172a45'])}${rg('verre', ['#fff8d8', '#ffc45a', '#a85a1c'])}${lg('metal', ['#e4eef8', '#6f86a6', '#233454'])}${lg('roc', ['#2c5a72', '#122c48', '#060f24'])}<linearGradient id="mag-socle" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2c5a72"/><stop offset="1" stop-color="#122c48" stop-opacity="0"/></linearGradient><linearGradient id="mag-ray" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c9f6ff" stop-opacity=".11"/><stop offset=".95" stop-color="#c9f6ff" stop-opacity="0"/></linearGradient>${COUL.map((c, i) => `<linearGradient id="mag-c${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}</defs>`;
  const E = `stroke="${ENCRE}" stroke-width="3"`;
  const hublot = (x, y, r) => rond(x, y, r + 7, U('metal'), E) + rond(x, y, r, U('verre'), E) + L(`M${x - r * 0.6} ${y - r * 0.1}A${r * 0.65} ${r * 0.65} 0 0 1 ${x - r * 0.1} ${y - r * 0.6}`, '#fff', 3, 'opacity=".85"') + fois(6, (i) => rond(x + (r + 3.5) * Math.cos(i * 1.047), y + (r + 3.5) * Math.sin(i * 1.047), 1.6, ENCRE));
  /* Un subagent : sa coque, son phare (son propre contexte), sa couleur. */
  const pod = (x, y, i, s = 1, sens = 1) => G(x, y, `<g transform="scale(${sens} 1)">` + F('M52 18L150-14V76Z', U('c' + i), 'opacity=".75"') + lueur('mag-p' + i + Math.round(x) + Math.round(y), 0, 0, 96, 70, COUL[i], 0.25)
    + F('M-46-6l-32-22v54l32-20Z', U('metal'), E) + L('M-80-20v38', COUL[i], 5) + `<ellipse rx="58" ry="40" fill="${U('pod')}" stroke="${ENCRE}" stroke-width="3.5"/>` + F('M-56 8Q0 30 56 8L52 19Q0 42-52 19Z', COUL[i]) + R(-16, -52, 24, 16, U('metal'), `rx="5" ${E}`) + L('M-4-52v-12h12', '#c9d8ea', 4) + L('M-28 36l-6 15M24 36l6 15M-46 53h86', U('metal'), 6) + hublot(22, -8, 18) + hublot(-20, -12, 9) + rond(52, 18, 7, '#fff6d0', E) + L('M-36-24Q-10-38 20-34', '#fff', 5, 'opacity=".7"') + '</g>', s);
  /* L'orchestrateur : la pieuvre rose néon du bâtiment (trois pastilles, grands yeux, sourire). (cx, haut) = sommet du crâne. */
  const pieuvre = (cx, top, s) => { const tete = 'M222 510C232 450 215 390 209 342C212 200 280 118 385 118C490 118 558 200 561 342C552 390 536 450 548 510Z';
    return G(cx - 385 * s, top - 118 * s, lueur('mag-o' + Math.round(cx), 385, 330, 280, 260, '#ff6fe0', 0.4) + G(48, 22, F(tete, '#6a2058', E))
      + F(tete, '#ff6fe0', `stroke="${ENCRE}" stroke-width="16"`) + L(tete, '#ffa6f7', 8)
      + [[286, 217], [363, 175], [462, 202]].map(([x, y]) => rond(x, y, 24, '#ffa238', 'stroke="#7a2a72" stroke-width="8"')).join('')
      + [318, 451].map((x) => rond(x, 343, 50, '#fffbe0', 'stroke="#7a2a72" stroke-width="10"') + rond(x + 9, 349, 22, ENCRE) + rond(x + 13, 343, 8, '#fff')).join('')
      + L('M350 433Q385 466 421 433', ENCRE, 14), s); };
  const bras = (d, e = 20) => L(d, ENCRE, e + 8) + L(d, '#ff8cf4', e) + L(d, '#ffd0fb', e / 4, 'opacity=".7"');
  /* Le rapport qui revient : une fiche à la couleur de son auteur. */
  const fiche = (x, y, i, s = 1) => G(x, y, R(-26, -32, 52, 66, '#fdf6e2', `rx="6" ${E}`) + R(-26, -32, 52, 14, COUL[i], `rx="5" ${E}`) + L('M-14-6H14M-14 6H14M-14 18H4', '#5a5478', 4), s);
  /* L'équipe entière, dans la colonne de droite : la pieuvre, ses quatre bras, trois submersibles, les dossiers du quatrième. */
  const equipe = () => bras('M144 226C40 250 10 330 30 440C40 500 60 520 90 530') + bras('M180 230C190 300 150 300 100 320') + bras('M222 230C215 310 290 330 300 420') + bras('M262 226C390 250 392 380 386 500C384 545 370 565 340 572')
    + pieuvre(195, -6, 0.64) + pod(92, 358, 0, 1.05) + pod(298, 458, 1, 1.05) + pod(92, 574, 2, 1.05) + fiche(322, 318, 0, 1.15) + fiche(164, 466, 1, 1.15) + fiche(196, 642, 2, 1.1) + G(40, 40, dossiers());
  /* Un subagent fouille un tas de dossiers (son contexte) et n'en remonte qu'une fiche. */
  const dossiers = () => { const h = des(17); let s = F('M196 592q20-16 68-14t74 14q-6 22-24 30l-14 18h-70l-8-20q-20-8-26-28Z', U('socle')) + L('M198 591q66-18 136 0', '#6fc3d6', 2.5, 'opacity=".6"'); for (let i = 0; i < 9; i++) { const x = 214 + (h() - 0.5) * 22; s += R(x, 578 - i * 13, 96, 13, ['#fdf6e2', '#4a7f9a', '#e8dcc0', '#7c5c9a'][i % 4], `rx="3" ${E}`); } return s + G(228, 474, R(0, 0, 70, 12, '#fdf6e2', `rx="3" ${E}`), 1, -9); };
  const rocher = (x, y, s) => G(x, y, F('M-150 60q10-70 56-76q14-50 60-42q30-34 62 4q52-6 60 52q46 10 52 62z', U('roc')) + L('M-92-14q22-34 60-34M-18-70q22-20 42-4', '#8fd6e8', 3, 'opacity=".28"'), s);
  function art() {
    const h = des(9), neige = fois(60, () => rond(h() * 1600, h() * 640, 0.8 + h() * 1.8, '#d9fbff', `opacity="${(0.15 + h() * 0.35).toFixed(2)}"`));
    const loin = F('M0 640V470q90-70 170-40q60-90 150-20q80 30 130 100v130ZM1100 640V520q70-120 170-80q60-70 150-10q90-20 180 60v150Z', '#0d3a5a', 'opacity=".55"')
      + F('M-20-20H110L330 640H180ZM520-20H590L640 640H500ZM1130-20H1230L1100 640H960ZM1500-20H1560L1600 500H1470Z', U('ray'));
    const style = '<style>.d-multi-agents .d-d{overflow:visible}</style>';
    return ciel(defs + style + neige + loin)
      + sol(rocher(180, 226, 0.9) + rocher(1420, 230, 1) + F('M0 226q200-26 420-8t420-4t400 2t360-14v58H0z', U('roc')) + L('M0 227q200-26 420-8t420-4t400 2t360-14', '#6fc3d6', 2.5, 'opacity=".45"'))
      + droite(`<g class="mag-d">${equipe()}</g>`)
      + haut(bras('M150 128C90 140 72 170 74 196', 11) + bras('M180 130C180 170 195 190 195 220', 11) + bras('M214 130C215 170 250 150 262 190C268 206 258 214 248 214', 11) + bras('M240 128C300 140 316 170 316 196', 11) + pieuvre(192, 6, 0.33) + pod(74, 226, 0, 0.72, -1) + pod(316, 226, 2, 0.72) + pod(195, 254, 1, 0.72));
  }
  DECORS['multi-agents'] = { art, gens: [['expert', 'La rédactrice'], ['employe', 'Un reporter']], fond: 'linear-gradient(#0c566f,#08345a 34%,#0a1c48 68%,#050b22)' };
})();
