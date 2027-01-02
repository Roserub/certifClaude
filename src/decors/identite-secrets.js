/* Identité, autorisation, secrets : le coffre du bâtiment à droite ; à gauche la chambre forte entrouverte et la borne qui vérifie l'identité et ne délivre qu'un laissez-passer limité. Acier et laiton partout. */
(() => {
  const { ciel, sol, gauche, droite, haut, lueur, R, F, L, G, T, fois, rond } = DKIT;
  const lg = (id, c, h = 0, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h}" y2="${v}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const defs = (p) => `<defs>${lg(p + 'ac', ['#eef5f9', '#a9bccb', '#66798e', '#35455a'], 1, 1)}${lg(p + 'in', ['#2b3a4e', '#7f94a8', '#dce8ef'], 1, 1)}${lg(p + 'cy', ['#48596e', '#b9cbd9', '#eef6fa', '#8396aa', '#3a4a60'], 1, 0)}${lg(p + 'la', ['#fff0bd', '#e0ac45', '#8f5f1a'], 1, 1)}${lg(p + 'or', ['#6b3c0c', '#d98b24', '#ffd575'])}<radialGradient id="${p}pf" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#fff4c4"/><stop offset=".4" stop-color="#f7b847"/><stop offset="1" stop-color="#4a2606"/></radialGradient></defs>`;
  const ombre = (x, y, rx, ry = 12) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#050a14" opacity=".55"/>`;
  const cle = (p, x, y, s, a = 0) => G(x, y, `<circle r="13" fill="none" stroke="url(#${p}la)" stroke-width="7"/>` + R(12, -4, 44, 8, `url(#${p}la)`, 'rx="2"') + R(40, 3, 6, 13, `url(#${p}la)`) + R(50, 3, 6, 9, `url(#${p}la)`) + L('M-9 -7a11 11 0 0 1 14 -3', '#fff7d6', 2.5), s, a);
  const boulon = (p, x, y, r = 8) => rond(x, y, r, `url(#${p}in)`) + rond(x, y, r * 0.62, `url(#${p}ac)`) + rond(x, y, r * 0.2, '#2b3a4e');
  /* La chambre : ouverture ronde sur des rayonnages éclairés, porte pivotée sur ses gonds. Repère : 390 x 320, sol à y=320. */
  const coffre = (p) => {
    let s = ombre(190, 320, 205, 15) + R(0, 0, 300, 316, `url(#${p}ac)`, 'rx="26"') + R(9, 9, 282, 298, '#52657b', 'rx="20"') + R(9, 9, 282, 3, '#dce8ef', 'opacity=".7"');
    for (const [x, y] of [[28, 28], [272, 28], [28, 288], [272, 288]]) s += boulon(p, x, y);
    s += rond(150, 158, 141, `url(#${p}ac)`) + rond(150, 158, 128, `url(#${p}in)`) + rond(150, 158, 115, `url(#${p}pf)`);
    s += `<clipPath id="${p}c"><circle cx="150" cy="158" r="115"/></clipPath><g clip-path="url(#${p}c)">`;
    for (const y of [120, 190, 252]) s += R(30, y, 240, 11, `url(#${p}la)`) + R(30, y + 11, 240, 9, '#3a1d04', 'opacity=".5"');
    const env = (x, y, a) => G(x, y, R(-27, -36, 54, 36, '#fdf3da', 'rx="3"') + F('M-27-36L0-16 27-36Z', '#e8d3a5') + rond(0, -17, 7, '#b52e3c') + rond(-2, -19, 2, '#ff8b8b'), 1, a);
    s += cle(p, 88, 98, 0.8, 90) + cle(p, 130, 82, 0.8, 90) + cle(p, 172, 82, 0.8, 90) + cle(p, 214, 98, 0.8, 90);
    s += env(92, 190, -4) + env(150, 190, 3) + env(208, 190, -2);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - i; j++) s += F(`M${82 + j * 48 + i * 24} ${252 - i * 20}l8 -18h28l8 18z`, `url(#${p}la)`, 'stroke="#6b3c0c" stroke-width="1.5"');
    s += `</g>` + rond(150, 158, 115, 'none', 'stroke="#2a1604" stroke-width="7" opacity=".45"');
    /* La porte : tranche épaisse, puis face vue de biais. */
    const face = (x, f) => `<ellipse cx="${x}" cy="158" rx="58" ry="139" fill="${f}"/>`;
    s += R(280, 72, 40, 26, `url(#${p}cy)`, 'rx="6"') + R(280, 220, 40, 26, `url(#${p}cy)`, 'rx="6"') + face(356, '#26344a') + R(326, 19, 30, 278, '#3c4d63') + face(326, `url(#${p}ac)`) + `<ellipse cx="326" cy="158" rx="46" ry="118" fill="url(#${p}in)"/><ellipse cx="326" cy="158" rx="40" ry="104" fill="url(#${p}ac)"/>`;
    for (let a = 0; a < 360; a += 30) s += `<ellipse cx="${326 + 52 * Math.cos(a * 0.01745)}" cy="${158 + 128 * Math.sin(a * 0.01745)}" rx="2.5" ry="4" fill="#26344a"/>`;
    let roue = '';
    for (let a = 0; a < 360; a += 60) { const u = 66 * Math.sin(a * 0.01745), v = -66 * Math.cos(a * 0.01745); roue += L(`M0 0L${u} ${v}`, '#7a4f12', 13) + L(`M0 0L${u} ${v}`, '#f1c867', 6) + rond(u, v, 11, `url(#${p}la)`); }
    return s + G(312, 158, roue + rond(0, 0, 40, 'none', `stroke="url(#${p}la)" stroke-width="10"`) + rond(0, 0, 22, `url(#${p}la)`) + rond(0, -2, 6, '#2a1604') + R(-2.5, 0, 5, 12, '#2a1604'), 1, 0).replace('translate(312 158)', 'translate(312 158) scale(.55 1)');
  };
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
  /* Le signe du bâtiment : le coffre violet à porte cyan, cadran noir à huit rayons, trois voyants jaunes, gonds roses. */
  const signe = (p) => {
    const E = 'stroke="#241040" stroke-width="5" stroke-linejoin="round"';
    const voyant = (x, y, c) => R(x, y, c, c, '#fff1a8', 'rx="4" stroke="#241040" stroke-width="7"');
    let rayons = '';
    for (let i = 0; i < 8; i++) { const a = (22.5 + i * 45) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a); rayons += L(`M${178 + c * 22} ${352 + n * 22}L${178 + c * 58} ${352 + n * 58}`, '#fff3a0', 10); }
    return lueur(p + 'sg', 200, 370, 200, 220, '#a98bff', 0.35)
      + `<linearGradient id="${p}cy2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#54cfee"/><stop offset="1" stop-color="#7dfcff"/></linearGradient>`
      + F('M334 210L368 228Q376 232 376 244V548Q376 564 360 564H64L40 540H334Z', '#7a3a66', E)
      + R(34, 190, 310, 350, '#a489f0', `rx="30" ${E}`) + R(43, 199, 292, 332, 'none', 'rx="23" stroke="#f3dcff" stroke-width="5"')
      + F('M298 236L322 250V504L298 494Z', '#7a3a66', E) + R(68, 230, 234, 268, `url(#${p}cy2)`, `rx="18" ${E}`)
      + rond(178, 352, 82, '#0d0714', 'stroke="#241040" stroke-width="12"') + rond(178, 352, 73, 'none', 'stroke="#ffee60" stroke-width="7"') + rayons + rond(178, 352, 19, '#ffee60')
      + [298, 346, 394].map((y) => voyant(260, y - 12, 32)).join('') + voyant(86, 438, 40)
      + [254, 434].map((y) => R(298, y, 24, 48, '#fff1a8', 'rx="9" stroke="#ff7fb0" stroke-width="6"')).join('')
      + [62, 282].map((x) => R(x, 542, 40, 36, '#3b2a6a', E)).join('');
  };
  const socle = (p) => ombre(200, 686, 185, 10) + R(30, 576, 344, 24, `url(#${p}ac)`, 'rx="6"') + R(70, 600, 264, 70, `url(#${p}cy)`) + R(50, 668, 304, 20, `url(#${p}ac)`, 'rx="5"') + R(150, 620, 104, 30, `url(#${p}la)`, 'rx="5"') + rond(202, 635, 6, '#3a2006');
  function art() {
    /* Le mur de coffrets, clair sous les lampes. */
    let mur = '';
    for (let i = 0; i < 25; i++) for (let j = 0; j < 7; j++) {
      const x = i * 65 + 2, y = 250 + j * 54;
      mur += G(0, 0, R(x, y, 61, 50, (i * 7 + j * 3) % 5 < 2 ? '#3f566f' : '#374d66', 'rx="4"') + R(x + 3, y + 2, 55, 2.5, '#a9c4d8', 'opacity=".45"') + rond(x + 14, y + 26, 5, '#c99a48', 'opacity=".8"') + R(x + 26, y + 23, 24, 7, '#1d2c41', 'rx="2"'), 1, 0, `opacity="${[0.25, 0.5, 0.75, 0.75, 0.55, 0.3, 0.12][j]}"`);
    }
    const lampe = (p, x, y) => F(`M${x - 30} ${y + 24}L${x - 150} ${y + 430}H${x + 150}L${x + 30} ${y + 24}Z`, '#ffe2a2', 'opacity=".09"') + L(`M${x} -10V${y}`, '#0b111c', 4) + F(`M${x - 36} ${y + 24}Q${x - 32} ${y - 2} ${x} ${y - 2}Q${x + 32} ${y - 2} ${x + 36} ${y + 24}Z`, `url(#${p}la)`) + `<ellipse cx="${x}" cy="${y + 25}" rx="28" ry="5" fill="#fff6d2"/>` + lueur(p + 'lp' + x, x, y + 30, 90, 56, '#ffdb8a', 0.7);
    const c = ciel(defs('id-c') + lueur('id-c1', 800, 420, 900, 330, '#6f9bbd', 0.35) + mur + lampe('id-c', 1372, 58));
    const dalle = R(0, 150, 1600, 110, 'url(#id-sf)') + R(0, 148, 1600, 4, '#e0ac45') + fois(17, (i) => L(`M${800 + (i - 8) * 100} 152L${800 + (i - 8) * 180} 260`, '#1c2a40', 2, 'opacity=".5"')) + L('M0 196H1600', '#1c2a40', 2, 'opacity=".4"');
    const s = sol(defs('id-s') + `<defs>${lg('id-sf', ['#47607a', '#25374f', '#142034'])}</defs>` + dalle + lueur('id-s1', 800, 185, 520, 60, '#ffd48a', 0.35));
    const g = gauche(`<style></style>` + defs('id-g') + lueur('id-g1', 180, 480, 230, 220, '#ffc866', 0.35) + `<g class="id-mg">${G(62, 158, coffre('id-g'), 0.72)}${G(106, 396, borne('id-g'), 0.7)}</g>`);
    const d = droite(defs('id-d') + lueur('id-d1', 225, 420, 180, 240, '#7fe8d0', 0.18) + `<g class="id-md">${socle('id-d')}${signe('id-d')}</g>`);
    const h = haut(defs('id-t') + lueur('id-t1', 170, 160, 210, 150, '#ffc866', 0.4) + G(54, -116, signe('id-t'), 0.7));
    return c + s + g + d + h;
  }
  DECORS['identite-secrets'] = { ...DECORS['identite-secrets'], art, fond: 'linear-gradient(#0e1a2e,#1b2e47 30%,#2c4763 60%,#22364e 78%,#142034)' };
})();
