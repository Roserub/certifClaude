/* Identité, autorisation, secrets : la salle des coffres d'une banque, sa porte ronde entrouverte à droite ; à gauche le registre, le badge et la borne qui vérifie l'identité et ne délivre qu'un laissez-passer limité. Acier et laiton partout. */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'pe', ['#5a6c82', '#eef6fa', '#a9bccb', '#3a4a60'])}${lg(p + 'bo', ['#a9653c', '#6e3a20', '#3c1c10'], 1, 0)}${lg(p + 'ac', ['#eef5f9', '#a9bccb', '#66798e', '#35455a'], 1, 1)}${lg(p + 'in', ['#2b3a4e', '#7f94a8', '#dce8ef'], 1, 1)}${lg(p + 'cy', ['#48596e', '#b9cbd9', '#eef6fa', '#8396aa', '#3a4a60'], 1, 0)}${lg(p + 'la', ['#fff0bd', '#e0ac45', '#8f5f1a'], 1, 1)}${lg(p + 'or', ['#6b3c0c', '#d98b24', '#ffd575'])}<radialGradient id="${p}pf" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#fff4c4"/><stop offset=".4" stop-color="#f7b847"/><stop offset="1" stop-color="#4a2606"/></radialGradient></defs>`;
  const ombre = (x, y, rx, ry = 12) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#050a14" opacity=".55"/>`;
  const cle = (p, x, y, s, a = 0) => G(x, y, `<circle r="13" fill="none" stroke="url(#${p}la)" stroke-width="7"/>` + R(12, -4, 44, 8, `url(#${p}la)`, 'rx="2"') + R(40, 3, 6, 13, `url(#${p}la)`) + R(50, 3, 6, 9, `url(#${p}la)`) + L('M-9 -7a11 11 0 0 1 14 -3', '#fff7d6', 2.5), s, a);
  const boulon = (p, x, y, r = 8) => rond(x, y, r, `url(#${p}in)`) + rond(x, y, r * 0.62, `url(#${p}ac)`) + rond(x, y, r * 0.2, '#2b3a4e');
  /* La borne : on présente son identité, un laissez-passer aux droits cochés sort, avec son échéance. Repère : 250 x 420, sol à y=420. */
  const borne = (p) => {
    const droit = (y, ok) => rond(42, y, 10, ok ? '#249a6c' : '#b53d52') + L(ok ? `M37 ${y}l4 4 7-8` : `M38 ${y - 4}l8 8M46 ${y - 4}l-8 8`, '#fff', 2.8) + R(62, y - 4, ok ? 92 : 66, 9, ok ? '#51627a' : '#a9b4c2', 'rx="4"');
    const empreinte = [7, 14, 21, 28].map((r, i) => L(`M${125 - r} ${72 + r * 0.7}V72a${r} ${r} 0 0 1 ${r * 2} 0v${r * (i % 2 ? 0.35 : 0.9)}`, '#8dffda', 3)).join('') + L('M125 72v13', '#8dffda', 3);
    return ombre(128, 420, 130) + F('M70 400L86 190H164L180 400Z', `url(#${p}cy)`) + R(40, 398, 170, 22, `url(#${p}ac)`, 'rx="5"') + R(110, 220, 30, 160, '#2b3a4e', 'opacity=".25"')
      + R(48, 0, 154, 150, `url(#${p}ac)`, 'rx="18"') + R(60, 12, 130, 126, '#0f2032', 'rx="10"') + lueur(p + 'e', 125, 72, 62, 58, '#4df0c0', 0.5) + empreinte + rond(103, 122, 5, '#8dffda') + rond(125, 122, 5, '#8dffda') + rond(147, 122, 5, '#33536b')
      + R(30, 164, 190, 40, `url(#${p}ac)`, 'rx="9"') + R(48, 180, 154, 9, '#0c1626', 'rx="4"')
      + G(30, 188, R(5, 7, 190, 134, '#050a14', 'rx="12" opacity=".4"') + R(0, 0, 190, 134, '#f6fafc', 'rx="12"') + R(0, 0, 190, 36, '#1f7f88', 'rx="12"') + R(0, 22, 190, 14, '#1f7f88') + R(18, 8, 30, 22, `url(#${p}la)`, 'rx="4"') + L('M18 19h30M33 8v22', '#8a5c1c', 1.2) + cle(p, 130, 18, 0.62) + droit(58, true) + droit(86, true) + droit(114, false))
      + G(206, 350, R(-34, 0, 68, 11, `url(#${p}la)`, 'rx="3"') + R(-34, 60, 68, 11, `url(#${p}la)`, 'rx="3"') + R(-30, 10, 5, 52, '#b5822c') + R(25, 10, 5, 52, '#b5822c') + F('M-22 11h44q0 16-18 25q18 9 18 25h-44q0-16 18-25q-18-9-18-25Z', '#cdeff6', 'opacity=".45"') + F('M-14 23h28q-4 8-14 12q-10-4-14-12Z', '#ffc857') + F('M-20 60q3-13 20-16q17 3 20 16Z', '#ffc857') + L('M0 36V50', '#ffc857', 2));
  };
  /* La porte de la salle des coffres : cadre scellé dans le mur, porte ronde en acier brossé entrouverte, pênes, volant en laiton. Origine de la colonne ; x 10..392, y 286..690. */
  const porte = (p) => {
    const cx = 196, cy = 478;
    const el = (x, y, rx, ry, f, plus = '') => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${f}" ${plus}/>`;
    const a = (d) => d * Math.PI / 180;
    let s = `<defs><radialGradient id="${p}br" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#f4f8fa"/><stop offset=".45" stop-color="#a9b9c6"/><stop offset=".8" stop-color="#6d8093"/><stop offset="1" stop-color="#42546a"/></radialGradient><radialGradient id="${p}go" cx=".28" cy=".55" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd670"/><stop offset=".72" stop-color="#c9781c"/><stop offset="1" stop-color="#4c2708"/></radialGradient><clipPath id="${p}op">${el(cx, cy, 158, 158, '#000')}</clipPath></defs>`;
    s += ombre(cx, 686, 190, 11) + R(14, 656, 364, 16, `url(#${p}in)`, 'rx="4"') + R(8, 670, 376, 20, `url(#${p}ac)`, 'rx="4"') + R(14, 656, 364, 3, '#eef6fa', 'opacity=".7"');
    s += el(cx, cy, 184, 184, `url(#${p}ac)`, 'stroke="#1a2436" stroke-width="3"') + el(cx, cy, 172, 172, '#55687d') + el(cx, cy, 166, 166, `url(#${p}in)`) + el(cx, cy, 158, 158, `url(#${p}go)`);
    for (let d = 0; d < 360; d += 20) s += boulon(p, cx + 178 * Math.cos(a(d + 10)), cy + 178 * Math.sin(a(d + 10)), 4.5);
    /* Dans l'entrebâillement : la chambre en enfilade, rayonnages et lingots. */
    s += `<g clip-path="url(#${p}op)">` + el(cx - 14, cy, 134, 138, 'none', 'stroke="#8a4f12" stroke-width="5" opacity=".5"');
    for (const y of [420, 492, 564]) {
      s += R(40, y, 170, 7, `url(#${p}la)`) + R(40, y + 7, 170, 7, '#4c2708', 'opacity=".55"');
      for (let j = 0; j < 2; j++) for (let i = 0; i < 3 - j; i++) s += F(`M${54 + i * 33 + j * 16} ${y - j * 13}l6 -13h20l6 13z`, `url(#${p}la)`, 'stroke="#6b3c0c" stroke-width="1.5"') + L(`M${61 + i * 33 + j * 16} ${y - 11 - j * 13}h16`, '#fff6cf', 2);
    }
    s += `</g>` + el(cx, cy, 158, 158, 'none', 'stroke="#2a1604" stroke-width="6" opacity=".5"');
    /* Le battant : tranche épaisse côté libre (à gauche), face qui pivote vers ses gonds à droite. */
    const fx = 266, rx = 106, ry = 166, ep = 34;
    s += el(fx - ep - 8, cy + 6, rx, ry, '#2a1604', 'opacity=".35"');
    s += F(`M${fx - ep} ${cy - ry}A${rx} ${ry} 0 0 0 ${fx - ep} ${cy + ry}L${fx} ${cy + ry}A${rx} ${ry} 0 0 1 ${fx} ${cy - ry}Z`, `url(#${p}cy)`, 'stroke="#1a2436" stroke-width="3"');
    s += L(`M${fx - ep * 0.5} ${cy - ry + 1}A${rx} ${ry} 0 0 0 ${fx - ep * 0.5} ${cy + ry - 1}`, '#2b3a4e', 3, 'opacity=".6"');
    /* Les pênes cylindriques, sortis de la tranche. */
    for (const d of [-52, -26, 0, 26, 52]) {
      const x = fx - 16 - rx * Math.cos(a(d)), y = cy + ry * Math.sin(a(d));
      s += el(x, y, 6, 13, '#1d2a3c') + R(x - 27, y - 10, 28, 20, `url(#${p}pe)`, 'stroke="#1a2436" stroke-width="2"') + el(x - 27, y, 6, 10, `url(#${p}ac)`, 'stroke="#1a2436" stroke-width="2"');
    }
    s += el(fx, cy, rx, ry, `url(#${p}br)`, 'stroke="#1a2436" stroke-width="3"');
    for (let k = 1; k <= 11; k++) { const t = 1 - k * 0.078; s += el(fx, cy, +(rx * t).toFixed(1), +(ry * t).toFixed(1), 'none', `stroke="${k % 2 ? '#fff' : '#2b3a4e'}" stroke-width="1.2" opacity="${k % 2 ? 0.3 : 0.16}"`); }
    s += el(fx, cy, rx - 13, ry - 16, 'none', 'stroke="#4a5d73" stroke-width="5"') + el(fx - 1.5, cy - 1.5, rx - 13, ry - 16, 'none', 'stroke="#f2f8fb" stroke-width="1.6" opacity=".8"');
    for (let d = 0; d < 360; d += 30) s += el(fx + (rx - 7) * Math.cos(a(d)), cy + (ry - 8) * Math.sin(a(d)), 3.2, 4.6, '#34465c') + el(fx - 1 + (rx - 7) * Math.cos(a(d)), cy - 1.5 + (ry - 8) * Math.sin(a(d)), 1.4, 2, '#e8f1f6');
    /* Gonds massifs. */
    for (const y of [cy - 96, cy + 96]) s += R(fx + 44, y - 13, 66, 26, `url(#${p}pe)`, 'rx="5" stroke="#1a2436" stroke-width="2.5"') + R(362, y - 34, 28, 68, `url(#${p}cy)`, 'rx="9" stroke="#1a2436" stroke-width="3"') + R(360, y - 40, 32, 10, `url(#${p}ac)`, 'rx="4"') + R(360, y + 30, 32, 10, `url(#${p}ac)`, 'rx="4"') + L(`M362 ${y}h28`, '#2b3a4e', 2.5) + rond(fx + 60, y, 4, '#34465c');
    /* Le volant en laiton, vu de biais comme la porte. */
    let roue = '';
    for (let d = 0; d < 360; d += 60) { const u = 72 * Math.sin(a(d + 20)), v = -72 * Math.cos(a(d + 20)); roue += L(`M0 0L${u} ${v}`, '#6b3c0c', 14) + L(`M0 0L${u} ${v}`, `#d9a441`, 9) + L(`M-2 -2L${u - 2} ${v - 2}`, '#fff0bd', 2.5) + rond(u, v, 12, `url(#${p}la)`, 'stroke="#6b3c0c" stroke-width="2.5"') + rond(u - 3, v - 3, 3.5, '#fff7d6'); }
    const volant = roue + rond(0, 0, 45, 'none', 'stroke="#6b3c0c" stroke-width="15"') + rond(0, 0, 45, 'none', `stroke="url(#${p}la)" stroke-width="10"`) + rond(0, 0, 22, `url(#${p}la)`, 'stroke="#6b3c0c" stroke-width="3"') + rond(0, 0, 11, `url(#${p}ac)`) + rond(-3, -3, 3, '#fff');
    s += `<g transform="translate(${fx - 2} ${cy + 4}) scale(.66 1)" opacity=".4"><circle r="45" fill="none" stroke="#1a2436" stroke-width="16"/></g>` + `<g transform="translate(${fx - 14} ${cy - 4}) scale(.66 1)">${volant}</g>`;
    /* La molette à combinaison. */
    s += el(fx + 4, cy - 112, 17, 24, `url(#${p}la)`, 'stroke="#6b3c0c" stroke-width="2.5"') + el(fx + 2, cy - 112, 11, 17, '#1d2a3c') + L(`M${fx + 2} ${cy - 127}v7M${fx - 7} ${cy - 112}h5M${fx + 7} ${cy - 112}h4`, '#f1d089', 2) + el(fx + 2, cy - 112, 4, 6, `url(#${p}ac)`);
    /* La lumière qui sort et coule sur le seuil. */
    s += F('M52 560L10 690H176L118 606Z', '#ffd46a', 'opacity=".2"') + lueur(p + 'so', 80, 476, 88, 170, '#ffe08a', 0.55) + lueur(p + 'se', 88, 668, 96, 22, '#ffd46a', 0.8);
    return s;
  };
  /* Le registre des entrées sur son pupitre, le badge pendu à la tablette. Origine : sol, milieu ; 180 x 330. */
  const pupitre = (p) => {
    const lignes = (x, y) => fois(5, (i) => L(`M${x} ${y + i * 9}h${48 - (i % 3) * 9}`, '#6b7690', 2.5));
    return ombre(0, 0, 100, 10) + R(-62, -18, 124, 18, `url(#${p}bo)`, 'rx="5"') + F('M-24-18L-18-210H18L24-18Z', `url(#${p}bo)`, 'stroke="#241208" stroke-width="2.5"') + L('M-6-34V-196M7-34V-196', '#2a1408', 2, 'opacity=".5"') + R(-30, -212, 60, 14, `url(#${p}la)`, 'rx="4"')
      + F('M-92-216L-76-292H76L92-216Z', `url(#${p}bo)`, 'stroke="#241208" stroke-width="3"') + R(-94, -218, 188, 14, `url(#${p}bo)`, 'rx="4" stroke="#241208" stroke-width="2.5"') + R(-90, -217, 180, 3, '#e6a56c', 'opacity=".7"')
      + F('M-78-226L-66-290Q-34-300 0-286Q34-300 66-290L78-226Q40-238 0-222Q-40-238-78-226Z', '#f7ecd2', 'stroke="#8a6a3c" stroke-width="2.5"') + L('M0-285V-223', '#b99a66', 2.5) + lignes(-60, -276) + lignes(11, -276) + F('M12-288h10v74l-5-7-5 7Z', '#b52e3c')
      + L('M30-228L84-300', '#1d2a3c', 7) + L('M33-232L44-247', `#e0ac45`, 7) + F('M30-228l-3 9 8-5Z', '#1d2a3c')
      + L('M-70-206Q-62-170-44-150M-22-206Q-30-170-42-150', '#1f7f88', 6) + R(-50, -156, 14, 12, `url(#${p}ac)`, 'rx="3"')
      + G(-43, -146, R(-36, 4, 76, 100, '#050a14', 'rx="9" opacity=".35"') + R(-38, 0, 76, 100, '#f6fafc', 'rx="9" stroke="#1a2436" stroke-width="2.5"') + R(-38, 0, 76, 24, '#1f7f88', 'rx="9"') + R(-38, 14, 76, 10, '#1f7f88') + R(-9, 5, 18, 6, '#0f3c42', 'rx="3"') + R(-28, 34, 24, 20, `url(#${p}la)`, 'rx="4"') + L('M-27 44h22M-16 35v18', '#8a5c1c', 1.4) + cle(p, 10, 44, 0.42) + L('M-26 68H26M-26 80H12', '#6b7690', 4), 1, 4);
  };
  function art() {
    /* Le mur de coffrets, clair sous les lampes. */
    let mur = '';
    for (let i = 0; i < 25; i++) for (let j = 0; j < 7; j++) {
      const x = i * 65 + 2, y = 250 + j * 54;
      mur += G(0, 0, R(x, y, 61, 50, (i * 7 + j * 3) % 5 < 2 ? '#3f566f' : '#374d66', 'rx="4"') + R(x + 3, y + 2, 55, 2.5, '#a9c4d8', 'opacity=".45"') + rond(x + 14, y + 26, 5, '#c99a48', 'opacity=".8"') + R(x + 24, y + 17, 30, 17, '#c99a48', 'rx="2" opacity=".75"') + T(x + 39, y + 30, 100 + i * 7 + j, 13, '#1d2c41'), 1, 0, `opacity="${[0.25, 0.5, 0.75, 0.75, 0.55, 0.3, 0.12][j]}"`);
    }
    const lampe = (p, x, y) => F(`M${x - 30} ${y + 24}L${x - 150} ${y + 430}H${x + 150}L${x + 30} ${y + 24}Z`, '#ffe2a2', 'opacity=".09"') + L(`M${x} -10V${y}`, '#0b111c', 4) + F(`M${x - 36} ${y + 24}Q${x - 32} ${y - 2} ${x} ${y - 2}Q${x + 32} ${y - 2} ${x + 36} ${y + 24}Z`, `url(#${p}la)`) + `<ellipse cx="${x}" cy="${y + 25}" rx="28" ry="5" fill="#fff6d2"/>` + lueur(p + 'lp' + x, x, y + 30, 90, 56, '#ffdb8a', 0.7);
    const c = ciel(defs('id-c') + lueur('id-c1', 800, 420, 900, 330, '#6f9bbd', 0.35) + `<style>@media(max-width:700px){.id-mur{opacity:.3}}</style><g class="id-mur">${mur}</g>` + lampe('id-c', 1372, 58));
    const dalle = R(0, 150, 1600, 110, 'url(#id-sf)') + R(0, 148, 1600, 4, '#e0ac45') + fois(17, (i) => L(`M${800 + (i - 8) * 100} 152L${800 + (i - 8) * 180} 260`, '#1c2a40', 2, 'opacity=".5"')) + L('M0 196H1600', '#1c2a40', 2, 'opacity=".4"');
    const s = sol(defs('id-s') + `<defs>${lg('id-sf', ['#47607a', '#25374f', '#142034'])}</defs>` + dalle + lueur('id-s1', 800, 185, 520, 60, '#ffd48a', 0.35));
    const g = gauche(`<style></style>` + defs('id-g') + lueur('id-g1', 240, 480, 160, 220, '#ffc866', 0.35) + `<g class="id-mg">${G(166, 690 - 422 * 0.9, borne('id-g'), 0.9)}${G(100, 688, pupitre('id-g'))}</g>`);
    const d = droite(defs('id-d') + lueur('id-d1', 160, 478, 160, 230, '#ffc866', 0.4) + `<g class="id-md">${porte('id-d')}</g>`);
    const h = haut(defs('id-t') + lueur('id-t1', 170, 160, 210, 150, '#ffc866', 0.4) + G(71, -131, porte('id-t'), 0.62));
    return c + s + g + d + h;
  }
  DECORS['identite-secrets'] = { ...DECORS['identite-secrets'], art, fond: 'linear-gradient(#0e1a2e,#1b2e47 30%,#2c4763 60%,#22364e 78%,#142034)' };
})();
