/* Orchestrateur et subagents : la mission sous-marine. La sphère mère répartit ; trois submersibles, chacun dans sa lumière, rapportent. */
(() => {
  const { ciel, sol, gauche, droite, haut, des, rond, lueur, R, F, L, G, T, fois, ENCRE } = DKIT;
  const lg = (id, s, x2 = 0, y2 = 1) => `<linearGradient id="mag-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, s) => `<radialGradient id="mag-${id}" cx=".36" cy=".3" r=".8">${s.map((c, i) => `<stop offset="${(i / (s.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const U = (n) => `url(#mag-${n})`;
  const COUL = ['#4be3df', '#ffd36b', '#ff86c4'];
  const defs = `<defs>${rg('coque', ['#f0b9ff', '#a645b4', '#541b70', '#28093f'])}${rg('pod', ['#ffffff', '#a8cbe0', '#4a6a8c', '#172a45'])}${rg('verre', ['#fff8d8', '#ffc45a', '#a85a1c'])}${lg('metal', ['#e4eef8', '#6f86a6', '#233454'])}${lg('roc', ['#2c5a72', '#122c48', '#060f24'])}<linearGradient id="mag-socle" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2c5a72"/><stop offset="1" stop-color="#122c48" stop-opacity="0"/></linearGradient><linearGradient id="mag-ray" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c9f6ff" stop-opacity=".11"/><stop offset=".95" stop-color="#c9f6ff" stop-opacity="0"/></linearGradient>${COUL.map((c, i) => `<linearGradient id="mag-c${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}</defs>`;
  const E = `stroke="${ENCRE}" stroke-width="3"`;
  const cable = (d, c) => L(d, ENCRE, 13) + L(d, '#3d5f8c', 8) + L(d, c, 3.5, 'stroke-dasharray="2 14"');
  const hublot = (x, y, r) => rond(x, y, r + 7, U('metal'), E) + rond(x, y, r, U('verre'), E) + L(`M${x - r * 0.6} ${y - r * 0.1}A${r * 0.65} ${r * 0.65} 0 0 1 ${x - r * 0.1} ${y - r * 0.6}`, '#fff', 3, 'opacity=".85"') + fois(6, (i) => rond(x + (r + 3.5) * Math.cos(i * 1.047), y + (r + 3.5) * Math.sin(i * 1.047), 1.6, ENCRE));
  /* Un subagent : sa coque, son phare (son propre contexte), sa couleur. */
  const pod = (x, y, i, s = 1, sens = 1) => G(x, y, `<g transform="scale(${sens} 1)">` + F('M52 18L150-14V76Z', U('c' + i), 'opacity=".75"') + lueur('mag-p' + i + Math.round(x) + Math.round(y), 0, 0, 96, 70, COUL[i], 0.25)
    + F('M-46-6l-32-22v54l32-20Z', U('metal'), E) + L('M-80-20v38', COUL[i], 5) + `<ellipse rx="58" ry="40" fill="${U('pod')}" stroke="${ENCRE}" stroke-width="3.5"/>` + F('M-56 8Q0 30 56 8L52 19Q0 42-52 19Z', COUL[i]) + R(-16, -52, 24, 16, U('metal'), `rx="5" ${E}`) + L('M-4-52v-12h12', '#c9d8ea', 4) + L('M-28 36l-6 15M24 36l6 15M-46 53h86', U('metal'), 6) + hublot(22, -8, 18) + hublot(-20, -12, 9) + rond(52, 18, 7, '#fff6d0', E) + L('M-36-24Q-10-38 20-34', '#fff', 5, 'opacity=".7"') + '</g>', s);
  /* L'orchestrateur : la grande sphère de commandement et ses trois prises. */
  const station = (x, y, s = 1) => G(x, y, lueur('mag-o' + Math.round(x) + Math.round(y), 0, 0, 180, 170, '#d07cff', 0.35)
    + R(-7, -150, 14, 36, U('metal'), E) + rond(0, -154, 22, '#ff86c4', 'opacity=".28"') + rond(0, -154, 10, '#ff86c4', E)
    + F('M-96 28C-120-76-64-120 0-120S120-76 96 28Q90 78 0 84Q-90 78-96 28Z', U('coque'), `stroke="${ENCRE}" stroke-width="5"`) + L('M-70-56Q-44-96 4-102', '#fbe3ff', 8, 'opacity=".55"') + L('M0-118V-84M-62-92Q-44-60-66-10M62-92Q44-60 66-10', '#2a0a40', 3, 'opacity=".55"')
    + L('M-94 22Q0 60 94 22', U('metal'), 16) + fois(7, (i) => rond(-66 + i * 22, 33 + 11 * Math.sin((i / 6) * Math.PI), 3, ENCRE)) + hublot(-38, -32, 24) + hublot(38, -32, 24) + hublot(0, -78, 11)
    + fois(3, (i) => R(-68 + i * 52, 72, 32, 22, U('metal'), `rx="7" ${E}`) + rond(-52 + i * 52, 84, 5, COUL[i])), s);
  /* Le rapport qui revient : une fiche à la couleur de son auteur. */
  const fiche = (x, y, i, s = 1) => G(x, y, R(-26, -32, 52, 66, '#fdf6e2', `rx="6" ${E}`) + R(-26, -32, 52, 14, COUL[i], `rx="5" ${E}`) + L('M-14-6H14M-14 6H14M-14 18H4', '#5a5478', 4), s);
  /* L'équipe entière, du haut en bas de la colonne : la sphère, ses trois câbles, ses trois submersibles et leurs rapports. */
  const equipe = () => cable('M132 -132C60 -90 30 -20 98 22', COUL[0]) + cable('M200 -132C200 0 300 80 296 190', COUL[1]) + cable('M268 -132C420 -60 420 330 130 420', COUL[2])
    + station(200, -248, 1.35) + pod(100, 92, 0, 1.25, -1) + pod(296, 262, 1, 1.25) + pod(126, 488, 2, 1.25, -1) + fiche(322, 82, 0, 1.4) + fiche(76, 296, 1, 1.4) + fiche(316, 512, 2, 1.4);
  /* Un subagent fouille un tas de dossiers (son contexte) et n'en remonte qu'une fiche. */
  const dossiers = () => { const h = des(17); let s = F('M196 592q20-16 68-14t74 14q-6 22-24 30l-14 18h-70l-8-20q-20-8-26-28Z', U('socle')) + L('M198 591q66-18 136 0', '#6fc3d6', 2.5, 'opacity=".6"'); for (let i = 0; i < 9; i++) { const x = 214 + (h() - 0.5) * 22; s += R(x, 578 - i * 13, 96, 13, ['#fdf6e2', '#4a7f9a', '#e8dcc0', '#7c5c9a'][i % 4], `rx="3" ${E}`); } return s + G(228, 474, R(0, 0, 70, 12, '#fdf6e2', `rx="3" ${E}`), 1, -9); };
  const rocher = (x, y, s) => G(x, y, F('M-150 60q10-70 56-76q14-50 60-42q30-34 62 4q52-6 60 52q46 10 52 62z', U('roc')) + L('M-92-14q22-34 60-34M-18-70q22-20 42-4', '#8fd6e8', 3, 'opacity=".28"'), s);
  const corail = (x, y, c, s) => G(x, y, L('M0 0V-66M0-26q-30-6-30-40M0-40q30-2 32-36M-18-46q-18-2-22-20M18-52q0-18 14-28', '#140a2a', 13) + L('M0 0V-66M0-26q-30-6-30-40M0-40q30-2 32-36M-18-46q-18-2-22-20M18-52q0-18 14-28', c, 8), s);
  function art() {
    const h = des(9), neige = fois(60, () => rond(h() * 1600, h() * 640, 0.8 + h() * 1.8, '#d9fbff', `opacity="${(0.15 + h() * 0.35).toFixed(2)}"`));
    const loin = F('M0 640V470q90-70 170-40q60-90 150-20q80 30 130 100v130ZM1100 640V520q70-120 170-80q60-70 150-10q90-20 180 60v150Z', '#0d3a5a', 'opacity=".55"')
      + F('M-20-20H110L330 640H180ZM520-20H590L640 640H500ZM1130-20H1230L1100 640H960ZM1500-20H1560L1600 500H1470Z', U('ray'));
    const style = '<style>.d-multi-agents .d-d{overflow:visible}@media(min-width:701px) and (max-width:1500px){.mag-d{transform:scale(.56);transform-origin:400px 700px}.mag-g{transform:translate(132px,255px) scale(.5)}}@media(max-width:700px){.mag-g,.mag-k{display:none}}</style>';
    return ciel(defs + style + neige + loin + `<g class="mag-g">${dossiers()}${pod(130, 420, 1, 1.25)}${fiche(112, 300, 1, 1.15)}</g>`)
      + sol(rocher(180, 226, 0.9) + rocher(1420, 230, 1) + F('M0 226q200-26 420-8t420-4t400 2t360-14v58H0z', U('roc')) + L('M0 227q200-26 420-8t420-4t400 2t360-14', '#6fc3d6', 2.5, 'opacity=".45"')
        + `<g class="mag-k">${corail(470, 226, '#ff7aa8', 0.9)}${corail(560, 228, '#ffb05a', 0.6)}${corail(1070, 224, '#b98cff', 0.8)}${corail(1160, 226, '#ff7aa8', 0.6)}</g>`)
      + droite(`<g class="mag-d">${equipe()}</g>`)
      + haut(cable('M160 130C120 165 110 185 76 206', COUL[0]) + cable('M195 130V236', COUL[1]) + cable('M230 130C270 165 280 185 314 206', COUL[2]) + station(195, 104, 0.52) + pod(74, 226, 0, 0.72, -1) + pod(316, 226, 2, 0.72) + pod(195, 254, 1, 0.72));
  }
  DECORS['multi-agents'] = { ...DECORS['multi-agents'], art, fond: 'linear-gradient(#0c566f,#08345a 34%,#0a1c48 68%,#050b22)' };
})();
