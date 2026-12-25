/* La troupe et les accessoires de la ville. Chaque dessin est posé sur son pied : origine en bas au centre, y négatif vers le haut.
   KIT[type] = [largeur, hauteur, (options) => svg]. Les couleurs sont des variables CSS, le trait vient de la classe .k. */
globalThis.KIT = (() => {
  const C = (n) => `var(--k-${n})`;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const P = (d, f = 'none', x = '') => `<path d="${d}" fill="${f === 'none' ? f : C(f)}" ${x}/>`;
  const R = (x, y, w, h, r = 6, f = 'paper', a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${C(f)}" ${a}/>`;
  const O = (x, y, r, f = 'paper', a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C(f)}" ${a}/>`;
  const E = (x, y, rx, ry, f = 'paper', a = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C(f)}" ${a}/>`;
  const L = (d, a = '') => P(d, 'none', a);
  const T = (t, x, y, s = 24, a = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" class="kt" ${a}>${esc(t)}</text>`;
  const thin = 'stroke-width="2"', none = 'stroke="none"';
  const num = (v, d = 0) => (typeof v === 'number' ? v : d);
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const eyes = (x, y, g, r, m, dark) => (m === 'rire' ? L(`M${x - g - r + 2} ${y - 4}l${r - 1} 5l${-r + 1} 5M${x + g + r - 2} ${y - 4}l${-r + 1} 5l${r - 1} 5`) : m === 'dort' ? L(`M${x - g - r} ${y}q${r} ${r} ${2 * r} 0M${x + g - r} ${y}q${r} ${r} ${2 * r} 0`, thin)
    : `<g class="k-eyes">${O(x - g, y, r, 'paper', thin)}${O(x + g, y, r, 'paper', thin)}<g class="k-pup">${O(x - g + (m === 'pense' ? 2 : 0), y - (m === 'pense' ? r * 0.4 : 0), r * 0.5, dark || 'ink', none)}${O(x + g + (m === 'pense' ? 2 : 0), y - (m === 'pense' ? r * 0.4 : 0), r * 0.5, dark || 'ink', none)}</g></g>`);
  const mouth = (x, y, m) => P({ content: `M${x - 8} ${y - 2}q8 10 16 0`, inquiet: `M${x - 7} ${y + 4}q7 -8 14 0`, pense: `M${x - 4} ${y + 1}h9`, dort: `M${x - 3} ${y + 1}h6`, surpris: `M${x - 4} ${y}a4 5 0 1 0 8 0a4 5 0 1 0 -8 0`, rire: `M${x - 9} ${y - 4}h18q-2 12 -9 12t-9 -12z` }[m] || `M${x - 6} ${y}q6 6 12 0`, m === 'rire' ? 'red' : 'none', thin);
  const hat = (n, x, y) => ({
    facteur: P(`M${x - 24} ${y}q2 -20 24 -20t24 20z`, 'red') + P(`M${x - 28} ${y}h40q10 0 18 5h-58z`, 'red') + R(x - 6, y - 14, 12, 8, 2, 'lamp', thin),
    casque: P(`M${x - 25} ${y + 2}q0 -26 25 -26t25 26z`, 'lamp') + R(x - 31, y - 1, 62, 7, 3, 'lamp') + L(`M${x} ${y - 24}v14`, thin),
    juge: O(x - 25, y + 8, 9) + O(x + 25, y + 8, 9) + O(x - 27, y + 24, 8) + O(x + 27, y + 24, 8) + P(`M${x - 28} ${y + 4}q0 -26 28 -26t28 26q-14 -10 -28 -10t-28 10z`, 'paper'),
    chef: P(`M${x - 18} ${y}v-16q-14 -4 -10 -16q6 -10 16 -5q12 -14 24 0q12 -4 16 5q3 12 -10 16v16z`, 'paper'),
    detective: P(`M${x - 22} ${y}q0 -24 22 -24t22 24z`, 'wood') + P(`M${x - 34} ${y + 5}q34 -14 68 0q-34 6 -68 0z`, 'wood') + L(`M${x - 21} ${y - 5}h42`, thin),
    pompier: P(`M${x - 24} ${y}q0 -26 24 -26t24 26z`, 'red') + P(`M${x - 32} ${y + 4}q32 -12 64 0z`, 'red') + O(x, y - 11, 6, 'lamp', thin),
    diplome: P(`M${x - 30} ${y - 12}l30 -11l30 11l-30 11z`, 'ink') + L(`M${x + 24} ${y - 10}v16`, thin) + O(x + 24, y + 8, 3, 'lamp', thin),
    couronne: P(`M${x - 20} ${y}l-3 -22l12 10l11 -15l11 15l12 -10l-3 22z`, 'lamp'),
  }[n] || '');
  const lines = (x, y, w, n, g = 9) => Array.from({ length: n }, (_, i) => `M${x} ${y + i * g}h${i === n - 1 ? w * 0.6 : w}`).join('');
  const K = {};

  /* ---------- La troupe ---------- */
  K.claude = [104, 118, (o) => { const b = { bleu: 'blue', rose: 'pink', vert: 'green', violet: 'purple', orange: 'ochre', gris: 'grey' }[o.teinte] || 'blue'; const g = num(o.lueur, 0.55);
    return `<g class="k-bob"><circle cx="0" cy="-38" r="62" fill="url(#k-halo)" ${none} opacity="${g}"/>
      <g class="k-wing">${E(-36, -66, 22, 13, 'wing', 'transform="rotate(28 -36 -66)" stroke-width="2"')}${E(36, -66, 22, 13, 'wing', 'transform="rotate(-28 36 -66)" stroke-width="2"')}</g>
      ${L('M-13 -88q-4 -16 -14 -17M13 -88q4 -16 14 -17')}${O(-28, -106, 5, 'lamp', thin)}${O(28, -106, 5, 'lamp', thin)}
      ${L('M-12 -14v11M12 -14v11')}${P('M-34 -52a34 38 0 0 1 68 0c0 26 -14 42 -34 42s-34 -16 -34 -42z', b)}
      ${P('M-20 -28c0 -9 40 -9 40 0c0 11 -8 18 -20 18s-20 -7 -20 -18z', 'lamp')}
      ${eyes(0, -58, 13, 10, o.humeur)}${mouth(0, -42, o.humeur)}${o.humeur === 'content' ? E(-25, -46, 5, 3, 'pink', none) + E(25, -46, 5, 3, 'pink', none) : ''}${hat(o.chapeau, 0, -80)}</g>`; }];
  K.humain = [76, 132, (o) => { const v = { ocre: 'ochre', vert: 'green', violet: 'purple', rose: 'pink', bleu: 'sky', rouge: 'red' }[o.teinte] || 'ochre'; const sk = ['skin1', 'skin2', 'skin3'][num(o.peau, 0) % 3];
    return `${L('M-11 -22v20h-6M11 -22v20h6')}${P('M-26 -22c0 -34 4 -54 26 -54s26 20 26 54z', v)}<g class="k-arm">${L('M-23 -56q-14 12 -9 26M23 -56q14 12 9 26')}</g>
      <g class="k-nod">${O(0, -92, 22, sk)}${o.cheveux === 'long' ? P('M-22 -88c-4 -30 48 -34 45 0l1 18c-6 -2 -8 -14 -9 -24c-12 -2 -22 -4 -28 -9c-1 5 -5 9 -9 15z', 'hair') : P('M-22 -94c-2 -24 44 -28 44 -1c-10 -3 -18 -6 -23 -10c-4 6 -12 9 -21 11z', 'hair')}
      ${o.humeur === 'dort' ? L('M-12 -90q4 4 8 0M4 -90q4 4 8 0', thin) : O(-8, -90, 2.6, 'ink', none) + O(8, -90, 2.6, 'ink', none)}${mouth(0, -80, o.humeur)}${hat(o.chapeau, 0, -104)}</g>`; }];
  K.code = [88, 108, (o) => `<g class="k-hum">${L('M0 -90v-12')}${O(0, -104, 5, 'red', `${thin} class="k-led"`)}${R(-38, -90, 76, 66, 14, 'teal')}${R(-28, -80, 56, 36, 8, 'screen')}
      ${o.ecran ? `<text x="0" y="-55" font-size="${String(o.ecran).length > 4 ? 15 : 20}" text-anchor="middle" class="kt lit">${esc(o.ecran)}</text>` : `<g class="k-eyes">${O(-12, -63, 5, 'lit', none)}${O(12, -63, 5, 'lit', none)}</g>${L(o.humeur === 'inquiet' ? 'M-7 -50q7 -6 14 0' : 'M-7 -53q7 6 14 0', 'stroke-width="2.5" style="stroke:var(--k-lit)"')}`}
      ${L('M-22 -34h20M6 -34h16', thin)}</g>${O(-22, -12, 11, 'ink')}${O(22, -12, 11, 'ink')}${O(-22, -12, 4, 'grey', none)}${O(22, -12, 4, 'grey', none)}`];
  K.intrus = [88, 122, (o) => `<g class="k-sneak">${P('M-38 -4c4 -50 10 -96 38 -114c28 18 34 64 38 114q-10 -8 -19 0q-10 -8 -19 0q-9 -8 -19 0q-9 -8 -19 0z', 'red')}${P('M-24 -76c4 -24 44 -24 48 0c0 18 -48 18 -48 0z', 'ink')}
      ${o.humeur === 'surpris' ? O(-10, -76, 7) + O(10, -76, 7) + O(-10, -76, 2.5, 'ink', none) + O(10, -76, 2.5, 'ink', none) : P('M-17 -80l13 4q-6 7 -13 -4zM17 -80l-13 4q6 7 13 -4z', 'lamp', thin)}${L('M-9 -52q9 8 18 0', thin)}</g>`];
  K.canari = [54, 50, () => `<g class="k-bob">${L('M-6 -8v8M6 -8v8', thin)}${P('M-24 -26q-14 -6 -12 -12q12 0 16 4c4 -14 34 -16 36 6c2 16 -36 26 -40 2z', 'lamp')}${P('M16 -30l12 4l-12 5z', 'ochre', thin)}${O(6, -32, 2.8, 'ink', none)}${P('M-14 -26q10 -2 14 6q-10 6 -14 -6z', 'ochre', thin)}</g>`];

  /* ---------- Papier et messages ---------- */
  K.enveloppe = [64, 44, (o) => R(-32, -44, 64, 44, 5, o.teinte || 'paper') + L('M-31 -41l31 24l31 -24') + (o.piege ? O(20, -10, 9, 'red', thin) + T('!', 20, -4, 16, 'style="fill:#fff"') : '')];
  K.feuille = [58, 74, (o) => R(-29, -74, 58, 74, 5, o.teinte || 'paper') + (o.texte ? T(o.texte, 0, -34, o.taille || 20) : L(lines(-19, -58, 38, 5, 11), 'stroke-width="2.5" opacity=".55"')) + (o.piege ? L('M-19 -36h38', 'stroke-width="4" style="stroke:var(--k-red)"') : '')];
  K.pile = [70, 60, (o) => { const n = Math.max(1, Math.round(num(o.n, 4))); return Array.from({ length: n }, (_, i) => R(-33 + (i % 2) * 4, -13 - i * 11, 62, 13, 3, i % 3 === 1 ? 'sky' : 'paper')).join(''); }];
  K.dossier = [78, 60, (o) => P('M-38 0v-52q0 -6 6 -6h22l8 9h34q6 0 6 6v43z', o.teinte || 'lamp') + (o.texte ? T(o.texte, 0, -16, 20) : '')];
  K.colis = [66, 58, (o) => R(-33, -58, 66, 58, 5, o.teinte || 'wood') + P('M-9 -58h18v20l-9 -6l-9 6z', 'paper', thin) + (o.texte ? T(o.texte, 0, -10, 20) : '')];
  K.livre = [60, 70, (o) => R(-28, -70, 56, 70, 6, o.teinte || 'purple') + L('M-18 -69v68') + R(-8, -58, 28, 16, 3, 'paper', thin) + (o.texte ? T(o.texte, 5, -16, 18, 'style="fill:#fff"') : '')];
  K.liste = [72, 92, (o) => { const n = 4, k = Math.round(num(o.coches, 2)); return R(-36, -88, 72, 88, 7, 'paper') + R(-14, -94, 28, 12, 4, 'ochre') + Array.from({ length: n }, (_, i) => L(`M-6 ${-68 + i * 18}h30`, 'stroke-width="2.5" opacity=".5"') + (i < k ? L(`M-26 ${-69 + i * 18}l5 5l9 -10`, 'style="stroke:var(--k-green)" stroke-width="4"') : R(-26, -74 + i * 18, 11, 11, 3, 'paper', thin))).join(''); }];
  K.panneau = [150, 96, (o) => { const w = Math.max(70, o.l || String(o.texte || '').length * 13 + 30); return L('M0 -40v40', 'stroke-width="7"') + R(-w / 2, -92, w, 52, 8, o.teinte || 'paper') + T(o.texte || '', 0, -58, 24); }];
  K.etiquette = [110, 40, (o) => { const w = o.l || Math.max(46, String(o.texte || '').length * 13 + 26); return R(-w / 2, -40, w, 40, 20, o.teinte || 'paper') + T(o.texte || '', 0, -12, 23, ['ink', 'red', 'blue', 'purple', 'teal', 'green'].includes(o.teinte) ? 'style="fill:#fff"' : ''); }];
  K.texte = [160, 40, (o) => `<text x="0" y="-10" font-size="${o.taille || 28}" text-anchor="middle" class="kt sc" ${o.teinte ? `style="fill:${C(o.teinte)}"` : ''}>${esc(o.texte)}</text>`];
  K.compteur = [150, 84, (o) => { const v = num(o.v, 0), t = (o.avant || '') + v.toLocaleString('fr-FR', { minimumFractionDigits: o.dec || 0, maximumFractionDigits: o.dec || 0 }) + (o.unite || ''); const w = Math.max(110, t.length * 18 + 30, String(o.texte || '').length * 11 + 24); return R(-w / 2, -84, w, 84, 14, 'screen') + `<text x="0" y="-42" font-size="34" text-anchor="middle" class="kt lit">${esc(t)}</text>` + T(o.texte || '', 0, -14, 19, 'style="fill:#cfd2f5;font-weight:500"'); }];
  K.perle = [22, 22, (o) => O(0, -11, 9, o.teinte || 'lamp')];
  K.piece = [40, 40, () => O(0, -20, 19, 'lamp') + O(0, -20, 13, 'lamp', thin) + T('$', 0, -12, 22)];
  K.tampon = [52, 60, (o) => P('M-8 -26q-10 -30 8 -32q18 2 8 32z', 'red') + R(-24, -26, 48, 16, 4, 'wood') + R(-26, -8, 52, 8, 2, o.teinte || 'ink')];

  /* ---------- Contrôles ---------- */
  K.barriere = [150, 96, (o) => { const a = -78 * clamp(num(o.ouvert, 0)); return R(-72, -60, 26, 60, 6, 'ink') + O(-59, -46, 6, o.ouvert > 0.5 ? 'green' : 'red', 'stroke-width="2" class="k-led"') + `<g transform="rotate(${a.toFixed(1)} -58 -52)">` + R(-58, -59, 130, 14, 7, 'paper') + [0, 1, 2, 3].map((i) => P(`M${-38 + i * 28} -59h13l-6 14h-13z`, 'red', none)).join('') + R(-58, -59, 130, 14, 7, 'clear') + '</g>'; }];
  K.porte = [84, 122, (o) => { const k = clamp(num(o.ouvert, 0)); return R(-40, -120, 80, 120, 8, 'screen') + P(`M-34 -114h${(68 * (1 - k * 0.78)).toFixed(1)}v${(108 + k * 6).toFixed(1)}h${(-68 * (1 - k * 0.78)).toFixed(1)}z`, o.teinte || 'wood') + (k < 0.6 ? O(20 - k * 40, -56, 5, 'lamp', thin) : ''); }];
  K.cadenas = [50, 66, (o) => { const k = clamp(num(o.ouvert, 0)); return `<g transform="translate(0 ${-9 * k})">${L('M-14 -38v-10a14 14 0 0 1 28 0v10', 'stroke-width="7"')}</g>` + R(-25, -42, 50, 42, 9, k > 0.5 ? 'green' : 'lamp') + O(0, -24, 5, 'ink', none) + L('M0 -22v9', 'stroke-width="4"'); }];
  K.cle = [70, 34, (o) => O(-20, -17, 15, o.teinte || 'lamp') + O(-20, -17, 5, 'paper', thin) + P('M-6 -21h40v13h-8v-5h-7v7h-8v-7h-17z', o.teinte || 'lamp')];
  K.badge = [56, 74, (o) => L('M0 -74l-10 12M0 -74l10 12', thin) + R(-28, -62, 56, 62, 8, o.teinte || 'sky') + O(0, -40, 9, 'skin1', thin) + P('M-15 -16q0 -13 15 -13t15 13z', 'ochre', thin) + (o.texte ? T(o.texte, 0, -3, 12) : '')];
  K.bouclier = [74, 86, (o) => P('M0 -86q18 12 36 12c0 40 -10 62 -36 74c-26 -12 -36 -34 -36 -74q18 0 36 -12z', o.teinte || 'green') + L(o.croix ? 'M-12 -54l24 24M12 -54l-24 24' : 'M-15 -42l11 12l20 -24', 'stroke-width="6" style="stroke:#fff"')];
  K.filtre = [104, 96, (o) => P('M-50 -94h100l-36 46v34l-28 14v-48z', o.teinte || 'purple') + L('M-36 -78h72M-24 -64h48', thin)];
  K.alarme = [62, 60, (o) => (o.actif ? `<g class="k-flash">${L('M-40 -40l-14 -7M40 -40l14 -7M-26 -58l-9 -13M26 -58l9 -13M0 -64v-15', 'style="stroke:var(--k-red)" stroke-width="4"')}</g>` : '') + P('M-22 -14c0 -52 44 -52 44 0z', o.actif ? 'red' : 'grey') + R(-29, -14, 58, 14, 5, 'ink')];
  K.jauge = [120, 76, (o) => { const v = clamp(num(o.v, 0.5)), a = Math.PI * (1 - v); return P('M-56 -8a56 56 0 0 1 112 0z', 'paper') + ['green', 'lamp', 'red'].map((c, i) => { const a0 = Math.PI * (1 - i / 3), a1 = Math.PI * (1 - (i + 1) / 3), f = (r, t) => `${(Math.cos(t) * r).toFixed(1)} ${(-8 - Math.sin(t) * r).toFixed(1)}`; return P(`M${f(48, a0)}A48 48 0 0 1 ${f(48, a1)}L${f(33, a1)}A33 33 0 0 0 ${f(33, a0)}z`, c, none); }).join('') + L(`M0 -10L${(Math.cos(a) * 42).toFixed(1)} ${(-10 - Math.sin(a) * 42).toFixed(1)}`, 'stroke-width="5"') + O(0, -10, 7, 'ink') + (o.texte ? T(o.texte, 0, 18, 20, 'class="kt sc"') : ''); }];
  K.balance = [130, 116, (o) => { const v = Math.max(-1, Math.min(1, num(o.v, 0))) * 14; return L('M0 -100v96', 'stroke-width="6"') + P('M-28 0q28 -18 56 0z', 'ink') + O(0, -102, 7, 'lamp') + `<g transform="rotate(${v} 0 -96)">${L('M-54 -96h108', 'stroke-width="5"')}</g>` + [-1, 1].map((s) => { const y = -96 + s * v * 0.95; return L(`M${s * 54} ${y}l-19 34M${s * 54} ${y}l19 34`, thin) + P(`M${s * 54 - 25} ${y + 34}h50q-6 18 -25 18t-25 -18z`, 'lamp'); }).join(''); }];
  K.horloge = [76, 76, (o) => { const a = num(o.v, 0) * 360; return O(0, -38, 36, 'paper') + L('M0 -68v5M0 -13v5M-30 -38h5M25 -38h5', thin) + `<g transform="rotate(${(a / 12).toFixed(1)} 0 -38)">${L('M0 -38v-14', 'stroke-width="5"')}</g><g transform="rotate(${a.toFixed(1)} 0 -38)">${L('M0 -38v-23')}</g>` + O(0, -38, 4, 'red', none); }];
  K.sablier = [54, 80, (o) => { const v = clamp(num(o.v, 0.5)); return P('M-22 -76h44c0 22 -14 28 -14 38s14 16 14 38h-44c0 -22 14 -28 14 -38s-14 -16 -14 -38z', 'paper') + P(`M${-17 * (1 - v)} ${-62 + v * 18}h${34 * (1 - v)}q-4 10 ${-17 * (1 - v)} 20q${-13 * (1 - v)} -10 ${-17 * (1 - v)} -20z`, 'lamp', none) + P(`M-18 -5q18 ${-34 * v} 36 0z`, 'lamp', none) + R(-27, -80, 54, 8, 3, 'wood') + R(-27, -8, 54, 8, 3, 'wood'); }];

  /* ---------- Machines et lieux ---------- */
  K.serveur = [74, 104, (o) => R(-37, -104, 74, 104, 9, o.panne ? 'grey' : 'purple') + [0, 1, 2].map((i) => R(-27, -94 + i * 30, 54, 21, 5, 'screen', thin) + O(-17, -83.5 + i * 30, 4, o.panne ? 'red' : 'green', `${none} class="k-led" style="animation-delay:${i * 0.35}s"`) + L(`M-4 ${-83.5 + i * 30}h22`, 'stroke-width="2.5" style="stroke:var(--k-grey)"')).join('')];
  K.base = [80, 88, (o) => P('M-38 -72v58c0 18 76 18 76 0v-58z', o.teinte || 'purple') + E(0, -72, 38, 13, 'wing') + L('M-38 -52c0 18 76 18 76 0M-38 -32c0 18 76 18 76 0', thin) + (o.texte ? T(o.texte, 0, -14, 18, 'style="fill:#fff"') : '')];
  K.nuage = [130, 76, (o) => P('M-42 -4c-30 0 -30 -36 -4 -38c2 -34 50 -42 60 -12c26 -10 48 16 32 36c-4 10 -12 14 -22 14z', o.teinte || 'paper') + (o.texte ? T(o.texte, 0, -18, 22) : '')];
  K.etagere = [190, 128, (o) => { const n = 8, v = clamp(num(o.v, 0)) * n; return R(-95, -126, 190, 126, 8, 'wood') + [0, 1].map((r) => R(-85, -116 + r * 58, 170, 48, 4, 'screen', thin) + [0, 1, 2, 3].map((c) => { const i = r * 4 + c, f = clamp(v - i); return f > 0 ? `<g opacity="${f.toFixed(2)}">${R(-79 + c * 41, -108 + r * 58, 34, 40, 3, ['sky', 'lamp', 'pink', 'green'][(c + r) % 4], thin)}</g>` : ''; }).join('')).join(''); }];
  K.tapis = [420, 46, (o) => { const w = o.l || 400; return R(-w / 2, -30, w, 22, 11, 'screen') + `<g class="k-belt">${L(`M${-w / 2 + 10} -19h${w - 20}`, 'stroke-dasharray="10 14" stroke-width="3" style="stroke:var(--k-grey)"')}</g>` + [-w / 2 + 24, 0, w / 2 - 24].map((x) => L(`M${x} -8v8`, 'stroke-width="6"')).join(''); }];
  K.batiment = [110, 150, (o) => { const h = o.h || 140; return R(-50, -h, 100, h, 6, o.teinte || 'sky') + Array.from({ length: Math.floor((h - 46) / 32) }, (_, r) => [-32, -9, 14].map((x) => R(x, -h + 14 + r * 32, 18, 20, 3, o.allume === 0 ? 'screen' : 'lamp', thin)).join('')).join('') + R(-12, -30, 24, 30, 4, 'wood') + (o.texte ? R(-46, -h - 26, 92, 28, 5, 'paper') + T(o.texte, 0, -h - 6, 18) : ''); }];
  K.maison = [100, 100, (o) => R(-40, -62, 80, 62, 5, o.teinte || 'pink') + P('M-52 -58l52 -42l52 42z', 'red') + R(-28, -46, 20, 20, 3, 'lamp', thin) + R(8, -40, 22, 40, 4, 'wood')];
  K.usine = [150, 126, (o) => P('M-74 0v-66l38 22v-22l38 22v-22l38 22v44z', o.teinte || 'ochre') + P('M46 -44l5 -72h18l5 116h-34z', 'red') + `<g class="k-smoke">${O(62, -128, 8, 'paper', thin)}${O(74, -146, 11, 'paper', thin)}</g>` + [-60, -28, 4].map((x) => R(x, -30, 20, 18, 3, 'lamp', thin)).join('')];
  K.guichet = [130, 128, (o) => R(-62, -92, 124, 92, 6, o.teinte || 'sky') + P('M-70 -92q0 -22 14 -34h112q14 12 14 34z', 'red') + [-35, 0, 35].map((x) => L(`M${x} -92v-33`, 'stroke-width="2"')).join('') + R(-44, -76, 88, 42, 5, 'screen') + R(-54, -34, 108, 10, 3, 'wood') + (o.texte ? T(o.texte, 0, -48, 20, 'style="fill:#fff"') : '')];
  K.boite = [58, 92, (o) => L('M0 -36v36', 'stroke-width="8"') + P('M-28 -36v-32a22 22 0 0 1 22 -22h34v54z', o.teinte || 'red') + R(-14, -72, 26, 6, 3, 'ink', none)];
  K.ecran = [130, 104, (o) => R(-64, -102, 128, 82, 9, 'ink') + R(-56, -94, 112, 66, 5, 'screen', none) + (o.texte ? String(o.texte).split('\n').slice(0, 3).map((t, i, a) => `<text x="0" y="${-58 + (i - (a.length - 1) / 2) * 22 + 6}" font-size="19" text-anchor="middle" class="kt lit">${esc(t)}</text>`).join('') : L('M-44 -80h50M-34 -66h60M-34 -52h36M-44 -38h24', 'stroke-width="4" style="stroke:var(--k-lit)"')) + P('M-10 -20h20l6 20h-32z', 'grey')];
  K.telephone = [48, 84, (o) => R(-24, -84, 48, 84, 10, 'ink') + R(-19, -74, 38, 58, 4, o.teinte || 'sky', none) + (o.texte ? T(o.texte, 0, -40, 16) : R(-13, -66, 24, 11, 5, 'paper', none) + R(-9, -50, 22, 11, 5, 'lamp', none))];
  K.camion = [130, 78, (o) => R(-64, -72, 82, 56, 6, o.teinte || 'lamp') + P('M18 -54h24l20 20v18h-44z', 'red') + P('M26 -47h13l12 13h-25z', 'sky', thin) + (o.texte ? T(o.texte, -23, -36, 20) : '') + O(-36, -14, 13, 'ink') + O(38, -14, 13, 'ink') + O(-36, -14, 5, 'grey', none) + O(38, -14, 5, 'grey', none)];
  K.pont = [220, 90, (o) => P('M-110 -40q110 -70 220 0v14q-110 -66 -220 0z', o.casse ? 'grey' : 'wood') + L('M-60 -58v38M0 -72v44M60 -58v38', thin) + (o.casse ? P('M-16 -84l14 20l-8 14l16 20h16l-14 -20l10 -12l-12 -24z', 'red') : '')];
  K.mur = [120, 90, (o) => R(-60, -90, 120, 90, 4, o.teinte || 'wood') + L('M-60 -60h120M-60 -30h120M-20 -90v30M25 -90v30M-40 -60v30M2 -60v30M42 -60v30M-20 -30v30M25 -30v30', thin)];
  K.lampadaire = [50, 150, (o) => L('M0 0v-118q0 -20 16 -20', 'stroke-width="6"') + `<circle cx="18" cy="-124" r="34" fill="url(#k-halo)" ${none} opacity="${num(o.v, 1)}"/>` + P('M6 -136h24l5 18h-34z', num(o.v, 1) > 0.4 ? 'lamp' : 'grey')];
  K.arbre = [70, 110, (o) => L('M0 0v-40', 'stroke-width="9" style="stroke:var(--k-wood)"') + `<g class="k-sway">${P('M-32 -58c-8 -34 22 -52 34 -50c28 -2 42 24 30 46c-4 22 -58 28 -64 4z', o.teinte || 'green')}</g>`];
  K.branche = [180, 110, (o) => { const v = clamp(num(o.v, 1)); return L('M-86 -20h172', 'stroke-width="6"') + `<path d="M-60 -20q18 0 24 -26t26 -30h70" fill="none" pathLength="100" stroke-dasharray="${v * 100} 200" stroke-width="6" style="stroke:var(--k-green)"/>` + [-60, 0, 60].map((x) => O(x, -20, 9, 'paper')).join('') + (v > 0.6 ? O(8, -76, 9, 'green') : '') + (v > 0.95 ? O(56, -76, 9, 'green') : ''); }];

  /* ---------- Outils et signes ---------- */
  K.engrenage = [76, 76, (o) => `<g class="${o.fixe ? '' : 'k-spin'}" style="transform-origin:0 -38px">${Array.from({ length: 8 }, (_, i) => `<rect x="-7" y="-76" width="14" height="18" rx="3" fill="${C(o.teinte || 'grey')}" transform="rotate(${i * 45} 0 -38)"/>`).join('')}${O(0, -38, 26, o.teinte || 'grey')}${O(0, -38, 10, 'paper')}</g>`];
  K.outils = [92, 66, (o) => R(-46, -44, 92, 44, 7, o.teinte || 'red') + L('M-18 -44v-14h36v14', 'stroke-width="6"') + R(-46, -30, 92, 9, 0, 'ink', none) + R(-9, -34, 18, 16, 3, 'lamp', thin)];
  K.marteau = [70, 74, () => `<g transform="rotate(24 0 -30)">${R(-5, -52, 10, 52, 4, 'wood')}${R(-26, -72, 52, 24, 6, 'grey')}</g>`];
  K.cleplate = [40, 86, (o) => P('M-7 0v-46c-14 -8 -14 -32 0 -40v18h14v-18c14 8 14 32 0 40v46z', o.teinte || 'grey')];
  K.loupe = [78, 84, (o) => L('M16 -26l20 24', 'stroke-width="11"') + O(-6, -50, 31, 'wing') + L('M-24 -56q4 -14 16 -16', 'style="stroke:#fff" stroke-width="4"') + (o.texte ? T(o.texte, -6, -42, 22) : '')];
  K.prise = [70, 50, () => R(-34, -44, 40, 38, 8, 'teal') + L('M6 -35h16M6 -15h16', 'stroke-width="6"') + L('M-34 -25h-20', 'stroke-width="5"')];
  K.puzzle = [66, 66, (o) => P('M-32 0v-22c14 6 14 -20 0 -14v-24h22c-6 -14 20 -14 14 0h24v24c-14 -6 -14 20 0 14v22z', o.teinte || 'green')];
  K.graphe = [130, 100, (o) => { const v = o.valeurs || [0.3, 0.55, 0.45, 0.85], w = 104 / v.length, k = clamp(num(o.v, 1)); return R(-64, -100, 128, 100, 8, 'paper') + v.map((x, i) => R(-52 + i * w, -10 - x * 76 * k, w - 8, Math.max(1, x * 76 * k), 3, (o.teintes || ['blue', 'teal', 'ochre', 'purple'])[i % (o.teintes || [0, 0, 0, 0]).length], thin)).join('') + L('M-54 -10h108', thin); }];
  K.courbe = [150, 100, (o) => { const v = o.valeurs || [0.2, 0.25, 0.3, 0.6, 0.9], k = clamp(num(o.v, 1)), g = 126 / (v.length - 1); return R(-74, -100, 148, 100, 8, 'paper') + (o.seuil != null ? L(`M-63 ${-12 - o.seuil * 74}h126`, 'stroke-dasharray="6 6" style="stroke:var(--k-red)" stroke-width="2.5"') : '') + `<path d="M${v.map((x, i) => `${(-63 + i * g).toFixed(1)} ${(-12 - x * 74).toFixed(1)}`).join('L')}" fill="none" pathLength="100" stroke-dasharray="${(k * 100).toFixed(1)} 200" stroke-width="5" style="stroke:${C(o.teinte || 'blue')}"/>`; }];
  K.trophee = [66, 84, () => L('M-22 -70c-20 0 -16 28 4 28M22 -70c20 0 16 28 -4 28', 'stroke-width="5"') + P('M-24 -80h48c0 34 -8 48 -24 50c-16 -2 -24 -16 -24 -50z', 'lamp') + L('M0 -30v14', 'stroke-width="8"') + R(-20, -16, 40, 16, 4, 'wood')];
  K.drapeau = [70, 104, (o) => L('M-26 0v-102', 'stroke-width="5"') + `<g class="k-wave">${P('M-24 -100q16 -9 30 0t30 0v40q-16 9 -30 0t-30 0z', o.teinte || 'red')}</g>` + (o.texte ? T(o.texte, 6, -72, 20, 'style="fill:#fff"') : '')];
  K.feu = [60, 76, () => `<g class="k-flame">${P('M-26 -22c-4 -22 16 -28 12 -52c22 10 20 24 24 32c4 -4 6 -8 6 -14c22 28 8 56 -16 56s-24 -10 -26 -22z', 'red')}${P('M-10 -16c0 -12 12 -14 10 -28c12 10 16 20 12 30c-4 12 -22 12 -22 -2z', 'lamp', thin)}</g>`];
  K.insecte = [58, 48, () => L('M-24 -36l-10 -8M-26 -20h-12M-22 -8l-10 6M24 -36l10 -8M26 -20h12M22 -8l10 6', thin) + E(0, -20, 24, 19, 'red') + L('M0 -38v37', thin) + O(0, -40, 9, 'ink') + O(-10, -22, 4, 'ink', none) + O(10, -22, 4, 'ink', none)];
  K.boussole = [72, 72, (o) => O(0, -36, 34, 'paper') + `<g transform="rotate(${num(o.v, 0.1) * 360} 0 -36)">${P('M0 -62l9 26h-18z', 'red', thin)}${P('M0 -10l9 -26h-18z', 'grey', thin)}</g>` + O(0, -36, 4, 'ink', none)];
  K.carte = [100, 72, () => P('M-48 -66l32 -6l32 8l32 -8v66l-32 6l-32 -8l-32 8z', 'paper') + L('M-16 -72v64M16 -64v62', thin) + L('M-38 -30q16 -20 30 -4t34 -12', 'stroke-dasharray="6 6" style="stroke:var(--k-red)"') + O(28, -48, 6, 'red', thin)];
  K.de = [54, 54, (o) => R(-26, -54, 52, 54, 10, o.teinte || 'paper') + O(-12, -40, 4, 'ink', none) + O(12, -14, 4, 'ink', none) + O(0, -27, 4, 'ink', none)];
  K.cible = [78, 78, () => O(0, -39, 37, 'red') + O(0, -39, 25, 'paper') + O(0, -39, 13, 'red')];
  K.aimant = [70, 62, () => P('M-32 0v-28a32 32 0 0 1 64 0v28h-19v-28a13 13 0 0 0 -26 0v28z', 'red') + R(-32, -13, 19, 13, 0, 'paper') + R(13, -13, 19, 13, 0, 'paper')];
  K.echelle = [44, 130, () => L('M-16 0v-128M16 0v-128', 'stroke-width="6" style="stroke:var(--k-wood)"') + L('M-16 -18h32M-16 -44h32M-16 -70h32M-16 -96h32M-16 -118h32', 'stroke-width="5" style="stroke:var(--k-wood)"')];
  K.croix = [52, 52, () => O(0, -26, 25, 'red') + L('M-10 -36l20 20M10 -36l-20 20', 'stroke-width="6" style="stroke:#fff"')];
  K.ok = [52, 52, () => O(0, -26, 25, 'green') + L('M-12 -26l8 9l16 -18', 'stroke-width="6" style="stroke:#fff"')];
  K.attention = [62, 56, () => P('M0 -56l31 54h-62z', 'lamp') + T('!', 0, -10, 34)];
  K.question = [52, 52, () => O(0, -26, 25, 'purple') + T('?', 0, -14, 34, 'style="fill:#fff"')];
  K.etoile = [54, 52, (o) => P('M0 -52l8 18l20 2l-15 13l5 19l-18 -10l-18 10l5 -19l-15 -13l20 -2z', o.teinte || 'lamp')];
  K.ampoule = [54, 78, (o) => `<circle cx="0" cy="-50" r="40" fill="url(#k-halo)" ${none} opacity="${num(o.v, 0.8)}"/>` + P('M-13 -22c0 -10 -13 -14 -13 -30a26 26 0 0 1 52 0c0 16 -13 20 -13 30z', 'lamp') + R(-12, -20, 24, 16, 4, 'grey')];
  K.oeil = [84, 50, () => P('M-40 -25q40 -46 80 0q-40 46 -80 0z', 'paper') + O(0, -25, 13, 'blue') + O(0, -25, 5, 'ink', none)];
  /* Zone de texte ou territoire : rectangle pointillé derrière les acteurs. */
  K.zone = [240, 200, (o) => { const w = o.l || 240, h = o.h || 200; return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="18" class="k-zone" ${o.teinte ? `style="stroke:${C(o.teinte)}"` : ''}/>` + (o.texte ? `<text x="${-w / 2 + 16}" y="${-h + 30}" font-size="21" class="kt sc">${esc(o.texte)}</text>` : ''); }];
  K.chemin = [200, 10, (o) => { const v = clamp(num(o.v, 1)); return `<path d="M0 0L${o.dx ?? 200} ${o.dy ?? 0}" class="k-road" style="${o.teinte ? `stroke:${C(o.teinte)};` : ''}opacity:${v}"/>`; }];
  return K;
})();
