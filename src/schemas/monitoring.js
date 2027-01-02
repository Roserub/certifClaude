/* « Supervision et SLO » : les schémas du « Détail », redessinés avec les objets de son film (la vigie de nuit).
   Aucun ne rejoue une scène de la vidéo : ils montrent ce que dit la leçon, avec le radar, les cadrans, la cuve, le gyrophare et les avions. */
(() => {
  const FM = globalThis.FILM, D = globalThis.DETAIL, O = FM.objets.monitoring;
  const { n, R, C, EL, F, L, G, K, many, ct, perso, ok, ko } = FM;
  const { U, INK, VERT, ROU, AM, BL, PAP, GR, feuille, cadran, ang, radar, avion, phare, soleil } = O;
  const TURQ = '#4be3df', dessin = D.dessin;
  const ombre = (y, rx) => EL(0, y, rx, rx * 0.16, '#02040f', 'opacity=".5"');
  const aiguille = (el, v) => { el.querySelector('[data-id]').style.transform = `rotate(${ang(Math.max(0, Math.min(1, v)))}deg)`; };
  const part = (txt) => Math.max(0, Math.min(1, (parseFloat(String(txt ?? '').replace(',', '.')) || 0) / 100));

  /* ---------- « L'histoire » : les sept tâches, la vigie et ses instruments ---------- */
  const PLACES = [[0, 0], [0, -30], [26, -15], [26, 15], [0, 30], [-26, 15], [-26, -15]];
  const taches = dessin('-60 -60 120 120', radar(49) + PLACES.map(([x, y], i) => G(x, y, `<g data-av="${i}">${K(0, 0, 0.36, avion(TURQ))}</g>`)).join(''));
  const claude = dessin('-42 -102 84 108', ombre(0, 30) + perso('robot', 100));
  const ecran = dessin('-62 -42 124 90', O.panneau(100, 60));
  const tableau = dessin('-60 -60 120 126', ombre(60, 44) + cadran(48, { id: 'aig', rouge: false }));
  const reserve = dessin('-34 -50 68 100', D.cuve(52, 74));
  const sirene = dessin('-84 -100 168 110', `<g class="sch-eteint">${phare(false, 1)}</g><g class="sch-allume">${phare(true, 1)}</g>`);
  const billet = dessin('-44 -52 88 104', feuille(62, 80) + L('M-19-14h38M-19 2h38M-19 18h24', '#46548e', 5) + G(20, -30, K(0, 0, 0.55, soleil(18))));
  const led = (html, classe) => `${html}<span class="sch-val ${classe}"></span>`;
  const ecrit = (el, t) => { el.querySelector('.sch-val').textContent = t ?? ''; };
  const scene = {
    pas: (tel) => (tel ? 164 : 184),
    tubes: ['#02040f', '#5d6db0', '#131b42', '#dfe6ff'],
    noeuds: {
      taches: { html: taches, taille: (tel) => (tel ? [102, 102] : [124, 124]), maj: (el, { blocs = '' }) => el.querySelectorAll('[data-av]').forEach((g, i) => { const rate = blocs[i] === 'x'; g.querySelector('path').setAttribute('fill', rate ? ROU : TURQ); g.classList.toggle('sch-rate', rate); }) },
      claude: { html: claude, taille: (tel) => (tel ? [80, 102] : [96, 122]) },
      http: { html: led(ecran, 'sch-vert'), taille: (tel) => (tel ? [108, 78] : [136, 98]), maj: (el, { txt }) => ecrit(el, txt) },
      reussies: { html: led(tableau, 'sch-bas'), taille: (tel) => (tel ? [100, 104] : [120, 124]), maj: (el, { txt }) => { ecrit(el, txt); aiguille(el, txt === '?' ? 0 : part(txt)); } },
      budget: { html: reserve, taille: (tel) => (tel ? [70, 100] : [84, 120]), maj: (el, { val }) => D.niveau(el, 74, val ?? 0) },
      appel: { html: sirene, taille: (tel) => (tel ? [112, 72] : [140, 92]) },
      ticket: { html: billet, taille: (tel) => (tel ? [74, 88] : [86, 102]) },
    },
  };

  /* ---------- Les voyants : un instrument rond par signal, sa lampe au-dessus ---------- */
  const rond = (icone) => dessin('-50 -66 100 118', ombre(46, 34) + C(0, 2, 44, U('laiton'), ct(3.5)) + C(0, 2, 36, U('phos'), ct(3)) + G(0, 2, icone)
    + F('M-28-6C-24-22-12-30 0-31C-12-24-20-14-23 1Z', '#fff', 'opacity=".1"') + C(0, -52, 10, '#2a3563', `class="sch-lampe" ${ct(3)}`) + `<g class="sch-croix">${G(0, 2, L('M-24-24L24 24M24-24L-24 24', ROU, 9))}</g>`);
  const voyants = (icones) => (V) => {
    const node = D.noeud(`<div class="sch-voy">${V.signes.map(([nom], i) => `<div class="sch-v">${rond(icones[i])}<b>${nom}</b><small></small></div>`).join('')}</div>`), v = [...node.children];
    return { node, maj: (c) => v.forEach((x, k) => { const non = (c.non || []).includes(k), oui = (c.oui || []).includes(k); x.classList.toggle('on', oui); x.classList.toggle('non', non); x.querySelector('small').textContent = non ? 'éliminé' : oui ? 'ici' : ''; }) };
  };
  const octogone = F('M-10-24H10L24-10V10L10 24H-10L-24 10V-10Z', ROU, ct(3)) + R(-14, -4.5, 28, 9, '#fff', 'rx="3"');
  const horloge = C(0, 0, 23, PAP, ct(3)) + many(12, (i) => L('M0-19v3', INK, 2, `transform="rotate(${i * 30})"`)) + L('M0 0V-14M0 0L11 5', INK, 4) + C(0, 0, 3, ROU);
  const boucle = L('M0-22A22 22 0 1 1-22 0', AM, 5, 'stroke-dasharray="9 7"') + F('M-31 4L-22-11-12 4Z', AM, ct(2)) + K(0, 1, 0.5, avion(AM));
  const bouee = C(0, 0, 18, 'none', `stroke="${INK}" stroke-width="17"`) + C(0, 0, 18, 'none', `stroke="${PAP}" stroke-width="12"`) + C(0, 0, 18, 'none', `stroke="${ROU}" stroke-width="12" stroke-dasharray="14.140 14.140" stroke-dashoffset="7"`);
  const trafic = K(-13, 7, 0.38, avion(BL)) + K(13, 7, 0.38, avion(BL)) + K(0, -11, 0.5, avion(AM));
  const juge = `<clipPath id="sch-juge"><circle r="33"/></clipPath><g clip-path="url(#sch-juge)">${G(0, 58, perso('juge', 96))}</g>`;
  const envol = L('M-24 24L-9 9M-26 12L-16 2M-12 26L-2 16', PAP, 4, 'opacity=".75"') + G(6, -6, `<g transform="rotate(45)">${K(0, 0, 0.75, avion(VERT))}</g>`);
  const derive = L('M-8 28V-28', PAP, 4, 'stroke-dasharray="8 7"') + L('M-8 24Q-6 2 10-8', AM, 4) + G(15, -13, `<g transform="rotate(48)">${K(0, 0, 0.55, avion(AM))}</g>`);

  /* ---------- Les jauges : des cadrans, ou la cuve ---------- */
  const jauges = (genres) => (V) => {
    const node = D.noeud(`<div class="sch-jau">${V.jauges.map((nom, i) => `<div class="sch-j">${genres[i] === 'cuve' ? dessin('-60 -60 120 126', ombre(58, 40) + D.cuve(66, 90)) : dessin('-60 -60 120 126', ombre(60, 44) + cadran(48, { id: 'aig', rouge: genres[i] === 'rouge' }))}<b></b><span>${nom}</span></div>`).join('')}</div>`), j = [...node.children];
    return { node, maj: (c) => j.forEach((x, k) => { const [v, t] = c.v[k]; if (genres[k] === 'cuve') D.niveau(x, 90, v / 100); else aiguille(x, v / 100); x.querySelector('b').textContent = t; }) };
  };

  /* ---------- La tour : cinq étages de mesure, et ce qui passe sous chacun ---------- */
  const ico = (html) => dessin('-32 -32 64 64', C(0, 0, 30, U('laiton'), ct(2.5)) + C(0, 0, 25, U('phos'), ct(2)) + html);
  const tete = (qui, id) => `<clipPath id="sch-t-${id}"><circle r="24"/></clipPath><g clip-path="url(#sch-t-${id})">${G(0, 42, perso(qui, 70))}</g>`;
  const ETAGES = [L('M0 16V-6', PAP, 4) + C(0, -10, 5, VERT, ct(2)) + L('M-10-2a13 13 0 0 1 0-17M10-2a13 13 0 0 0 0-17', VERT, 3), K(0, 0, 0.55, feuille(46, 56) + L('M-13-14h26M-13-2h26', '#46548e', 6) + G(6, 14, ok(14))), ok(16), tete('juge', 'q'), tete('client', 'r')];
  const tour = (fig) => {
    const b = D.boites(fig), fuite = dessin('-22-20 44 40', `<g transform="rotate(90)">${K(0, 0, 0.5, avion(ROU))}</g>`, 'sch-fuyard');
    return `<ol class="sch sch-tour">${ETAGES.map((x, i) => `<li><div class="sch-etage">${ico(x)}<p><b>${b[i].t}</b><span>${b[i].s}</span></p></div><div class="sch-fuite">${fuite}<p><em>Passe au travers</em><b>${b[i + 5].t}</b> <span>${b[i + 5].s}</span></p></div></li>`).join('')}</ol>`;
  };

  /* ---------- La piste : trente jours de budget, un feu par jour ---------- */
  const SIGNE = { ok: dessin('-22 -22 44 44', ok(18)), data: dessin('-22 -22 44 44', feuille(28, 36) + L('M-8-7h16M-8 1h16M-8 9h10', '#46548e', 3)), danger: dessin('-56 -96 112 100', phare(true, 1)) };
  const piste = (fig) => `<div class="sch sch-piste">${D.rangees(fig).map((r) => {
    const p = r.parts[0], jours = p.n, vide = r.parts[1]?.nom;
    return `<div class="sch-rang r-${p.role}"><p class="sch-t">${SIGNE[p.role] || ''}<b>${r.t}</b></p><div class="sch-feux">${many(30, (i) => { const q = Math.max(0, Math.min(1, jours - i)); return q >= 1 ? '<i class="on"></i>' : q > 0 ? `<i class="on" style="opacity:${q < 0.4 ? 0.45 : 0.7}"></i>` : '<i></i>'; })}<span style="left:${n((Math.min(30, jours) / 30) * 100)}%">${dessin('-40 -40 80 80', `<g transform="rotate(90)">${avion(PAP)}</g>`)}</span></div><p class="sch-n"><b>${p.nom}</b>${vide ? `<span>puis ${vide}</span>` : ''}</p></div>`;
  }).join('')}</div>`;

  /* ---------- Les citernes : la largeur est la part du trafic, le niveau la part de réussite ---------- */
  const citernes = (fig) => `<div class="sch sch-cit">${D.rangees(fig).map((r) => {
    const moyenne = parseFloat((/([\d,]+)\s*%/.exec(r.t)?.[1] || '0').replace(',', '.'));
    return `<div class="sch-sem"><p class="sch-t"><b>${r.t}</b></p><div class="sch-bac">${r.parts.map((p, i) => { const taux = parseFloat(p.note); return `<div class="sch-c c${i}" style="flex:${p.n} 1 0"><i style="height:${taux}%"></i><b>${taux}\u00a0%</b></div>`; }).join('')}<u style="bottom:${moyenne}%"></u></div><ul>${r.parts.map((p, i) => `<li class="c${i}"><i></i>${p.nom}, ${p.note}</li>`).join('')}</ul></div>`;
  }).join('')}<p class="sch-cle"><u></u> réussite globale</p></div>`;

  /* ---------- La liste de vérification, avant d'accuser le système ---------- */
  const liste = (fig) => {
    const b = D.boites(fig), boite = (x, c, mot) => `<p class="sch-rep ${c}">${mot ? `<em>${mot}</em>` : ''}<b>${x.t}</b> <span>${x.s}</span></p>`, question = (x, i) => `<p class="sch-q"><i>${i}</i><b>${x.t}</b> <span>${x.s}</span></p>`;
    return `<div class="sch sch-liste"><p class="sch-alerte">${dessin('-56 -96 112 100', phare(true, 1))}<b>${b[0].t}</b></p><ol><li>${question(b[1], 1)}${boite(b[2], 'vert', 'oui')}</li><li>${question(b[3], 2)}${boite(b[4], 'vert', 'oui')}</li><li>${question(b[5], 3)}${boite(b[6], 'rouge', 'oui')}${boite(b[7], 'ambre', 'non')}</li></ol></div>`;
  };

  /* ---------- Les cartes à retourner : un objet de la vigie par question ---------- */
  const carte = (html) => dessin('-46 -46 92 92', C(0, 0, 44, U('laiton'), ct(3.5)) + C(0, 0, 37, U('phos'), ct(3)) + html);
  const CARTES = [
    carte(K(0, 2, 0.46, O.panneau(100, 64)) + L('M-14 2l10 10 18-22', VERT, 6)),
    carte(many(3, (i) => R(-22 + i * 5, -22 + i * 16, 44 - i * 10, 13, ['#5d6db0', '#7f8cc0', '#dfe6ff'][i], `rx="3" ${ct(2.5)}`))),
    carte(K(0, 22, 0.55, phare(true, 1))),
    carte(trafic),
    carte(C(-4, -4, 17, '#bfe8ff', `fill-opacity=".3" stroke="${AM}" stroke-width="5"`) + L('M9 9l15 15', AM, 8)),
  ];

  (globalThis.SCHEMAS ??= {}).monitoring = {
    defs: O.defs,
    scene,
    cartes: CARTES,
    voir: {
      'pourquoi-tes-tableaux-de-bord-restent-verts': voyants([octogone, horloge, boucle, bouee]),
      'choisir-ses-sli': jauges(['vert', 'vert']),
      'slo-budget-d-erreur-et-burn-rate': jauges(['rouge', 'cuve']),
      'detecter-la-derive-et-la-regression': voyants([trafic, juge, envol, derive]),
    },
    dg: {
      'choisir-ses-sli': { flow: tour },
      'slo-budget-d-erreur-et-burn-rate': { stack: piste },
      'detecter-la-derive-et-la-regression': { stack: citernes, flow: liste },
    },
  };
})();
