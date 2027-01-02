/* La façade du QCM, vue de près : c'est le haut du bâtiment de la leçon, et une fenêtre par question. Chaque leçon a sa forme de fenêtre, son mur et ses objets (vignettes.js),
   qu'on ne découvre qu'en répondant juste. etat : liste de booléens ; large : version couchée pour le téléphone ; toit : la photo du bâtiment (BATIMENTS.photo). */
globalThis.FACADE = (() => {
  /* Leçon : [forme des fenêtres, matière du mur, teinte, bas de la partie du bâtiment montrée (0 = le trottoir), objets, dans l'ordre des fenêtres]. */
  const L = {
    intro: ['carre', 'briques', 'violet', 130, 'eclair ampoule prise interrupteur batterie eolienne compteur robot porte boussole fusee carte cable soleil lanterne drapeau'],
    'deux-examens': ['arche', 'pierres', 'indigo', 130, 'diplome porte raclette trophee livre medaille plume coeur chrono question'],
    modeles: ['ecran', 'verre', 'nuit', 170, 'plume diamant livre fusee balance eclair jauge etoile robot piece chrono ampoule trophee lune cible compteur'],
    'messages-api': ['carre', 'verre', 'bleu', 140, 'enveloppe dialogue bulle avionpapier colis parchemin ticket oiseau antenne cable feuille ordinateur camion recu prise wifi'],
    'tool-use': ['nacelle', 'losanges', 'prune', 55, 'marteau cle tournevis boiteoutils loupe calculatrice engrenage terminal base ballon glace popcorn ticket manette telescope ballons'],
    'mcp-bases': ['ecran', 'metal', 'corail', 105, 'prise talkie cable base antenne dossier serveur boiteoutils puce wifi bulle ordinateur satellite clef enveloppe robot'],
    'claude-code-bases': ['carre', 'planches', 'ocre', 55, 'terminal clavier dossier stop porte tasse loupe badge engrenage liste cone chien feuille clef ordinateur camera'],
    'sdk-managed-agents': ['theatre', 'rayures', 'rouge', 95, 'robot masque ticket robot2 lanterne popcorn horloge boiteoutils lampe manette etoile cadeau ballon engrenage base cle'],
    prompts: ['carre', 'carreaux', 'turquoise', 55, 'stylo feuille bulle cible liste ampoule plume postit clavier dialogue loupe parchemin livre lunettes enveloppe ordinateur'],
    'contexte-memoire': ['hublot', 'pois', 'rose', 80, 'fromage marmite pain carton poele postit minuteur raclette fouet tomate dossier toque oeuf theiere gateau piment'],
    'prompt-caching': ['casier', 'planches', 'brun', 110, 'livres pile carton chrono piece eclair livre sablier lampe dossier plante loupe lunettes calendrier parchemin trombone'],
    'decouverte-progressive': ['octo', 'ondes', 'ocre', 55, 'carte porte loupe boussole torche tresor question clef panneau telescope lanterne drapeau echelle dossier livre cible'],
    'choix-modele-effort': ['ecran', 'metal', 'violet', 80, 'jauge balance chrono piece fusee velo ampoule cible diamant sablier eclair compteur interrupteur robot trophee plume'],
    delegation: ['octo', 'metal', 'turquoise', 100, 'robot dialogue liste robot2 talkie postit bras enveloppe tasse dossier ordinateur coeur stylo casque ampoule engrenage'],
    patterns: ['wagon', 'carreaux', 'bleu', 80, 'train ticket panneau carte bus horloge velo valise boussole fusee avion montgolfiere camion bateau avionpapier drapeau'],
    'multi-agents': ['hublot', 'ondes', 'mer', 105, 'poisson meduse crabe sousmarin coquillage baleine etoilemer tresor hippocampe ancre corail poisson2 bouee bateau phare coeur'],
    'surfaces-runtimes': ['wagon', 'metal', 'nuit', 140, 'avion valise ticket globe panneau montgolfiere helico nuage satellite fusee avionpapier bus soleil ordinateur carte velo'],
    'architecture-valeur': ['carre', 'briques', 'orange', 145, 'briques plan piece graphe balance diamant cible grue regle casque trophee niveau echelle courbe marteau seau pelle'],
    valeur: ['ecusson', 'pierres', 'or', 120, 'balance piece diamant cible billet recu calculatrice trophee tirelire sac graphe compteur regle etiquette sablier coffre'],
    connexions: ['nacelle', 'pierres', 'bleu', 120, 'cable prise aimant wifi cadenas clef satellite porte nuage antenne base serveur oiseau montgolfiere avion arcenciel'],
    rag: ['casier', 'planches', 'orange', 110, 'loupe livre livres pile lunettes parchemin echelle globe lampe carton plume feuille dossier boussole chat hibou'],
    ancrage: ['hublot', 'planches', 'mer', 10, 'ancre bateau bouee phare boussole carte poisson baleine telescope crabe coquillage oiseau tresor etoilemer poisson2 sousmarin'],
    'outils-moindre-privilege': ['ecusson', 'metal', 'or', 135, 'clef cadenas bouclier porte badge stop boiteoutils empreinte coffre chien tournevis marteau cle masque oeil camera'],
    'identite-secrets': ['octo', 'metal', 'turquoise', 25, 'coffre empreinte clef badge cadenas masque diamant bouclier sac enveloppe tresor camera oeil lunettes chien piece'],
    fiabilite: ['bulle', 'ondes', 'rose', 75, 'parachute parapluie bouclier bouee trousse batterie casque oiseau nuage cerfvolant arcenciel soleil montgolfiere cadeau avionpapier coeur'],
    'execution-durable': ['arche', 'rayures', 'rouge', 185, 'phare lanterne sablier base horloge parchemin bateau reveil bougie ancre calendrier serveur bouee drapeau poisson coquillage'],
    'debit-capacite': ['ecran', 'metal', 'prune', 90, 'jauge compteur serveur sablier camion chrono stop colis graphe batterie courbe cone puce wifi eclair lit'],
    latence: ['carre', 'carreaux', 'ocre', 70, 'sablier chrono fusee horloge eclair tasse reveil velo minuteur lit talkie ticket lunettes postit dossier calendrier'],
    cout: ['hublot', 'pois', 'rose', 30, 'piece tirelire billet recu calculatrice sac etiquette graphe balance coffre diamant tresor courbe cadeau sablier loupe'],
    'mcp-production': ['arche', 'pierres', 'corail', 75, 'serveur cadenas badge prise bouclier jauge nuage camion casque cable antenne base porte stop chrono grue'],
    evals: ['octo', 'carreaux', 'rose', 65, 'cible note regle loupe balance chrono medaille trophee graphe courbe liste ordonnance jauge quille boule de'],
    'juge-llm': ['ogive', 'pierres', 'indigo', 80, 'maillet balance note loupe robot2 lunettes trophee liste dialogue oeil medaille parchemin stop plume regle question'],
    experiences: ['carre', 'rayures', 'rouge', 70, 'ordonnance gant de graphe balance chrono courbe trophee drapeau cible medaille note boule quille tasse question'],
    changements: ['carre', 'briques', 'ocre', 145, 'grue casque cone echelle pelle niveau plan seau briques marteau camion calendrier liste boiteoutils talkie regle'],
    'migration-modele': ['bulle', 'ondes', 'violet', 185, 'ballons camion carton valise carte montgolfiere colis ballon cadeau robot2 boussole echelle panneau porte plante oiseau'],
    telemetrie: ['ecran', 'metal', 'nuit', 55, 'ecran graphe courbe antenne loupe wifi compteur satellite jauge terminal serveur camera cable feuille puce chrono'],
    monitoring: ['octo', 'verre', 'mer', 200, 'oeil sirene jauge camera ecran graphe antenne avion satellite talkie lunettes torche hibou courbe helico feu'],
    traces: ['hublot', 'pierres', 'indigo', 115, 'telescope etoile lune satellite loupe globe boussole graphe lunettes carte fusee courbe base oeil hibou sablier'],
    diagnostic: ['carre', 'metal', 'ocre', 100, 'loupe chat serveur cable ecran terminal tournevis ordonnance puce torche empreinte prise question cle engrenage tasse'],
    incidents: ['carre', 'briques', 'rouge', 90, 'sirene extincteur trousse helico feu casque talkie cone torche stop chrono liste camion tasse reveil lune'],
    'injection-menaces': ['ogive', 'planches', 'brun', 80, 'cadeau masque feu chien bouclier enveloppe stop cadenas camera question chat colis loupe clef oeil tresor'],
    'garde-fous': ['arche', 'losanges', 'prune', 75, 'quille boule stop cone bouclier cadenas chien casque porte panneau niveau regle manette ancre trophee liste'],
    hitl: ['arche', 'verre', 'indigo', 55, 'manette oeil interrupteur stylo tampon stop dialogue badge loupe casque robot2 coeur liste note horloge bulle'],
    risques: ['bulle', 'ondes', 'rose', 90, 'de parapluie bouclier balance extincteur trousse casque parachute cerfvolant stop jauge feu oiseau etoile echelle arcenciel'],
    conformite: ['ogive', 'pierres', 'bleu', 90, 'tampon maillet parchemin liste cadenas dossier calendrier bouclier ordonnance balance loupe badge feuille coffre oeil plume'],
    biais: ['arche', 'pierres', 'or', 135, 'balance lunettes loupe niveau globe regle oeil dialogue masque de graphe question fleur papillon pain note'],
    'exigences-sla': ['ecran', 'carreaux', 'turquoise', 55, 'chrono liste jauge cible horloge compteur calendrier trophee stylo regle courbe sablier badge medaille note calculatrice'],
    adr: ['casier', 'planches', 'violet', 65, 'livre plume parchemin tampon dossier calendrier balance panneau postit ampoule carton stylo feuille lampe tasse lunettes'],
    handoff: ['carre', 'briques', 'orange', 70, 'dossier enveloppe clef cadeau livre liste talkie carte dialogue coeur carton colis porte feuille boiteoutils tasse'],
    'config-entreprise': ['carre', 'verre', 'bleu', 175, 'engrenage drapeau badge cadenas porte dossier ordinateur clef plante tasse calendrier interrupteur liste coffre lampe bus'],
    'plugins-distribution': ['carre', 'metal', 'violet', 80, 'colis cadeau boiteoutils camion prise puce engrenage bras carton robot cle valise batterie ampoule terminal etiquette'],
    'flotte-parallele': ['arche', 'metal', 'prune', 65, 'robot robot2 fusee bus velo train talkie terminal engrenage liste chrono cone ballons avion camion poisson'],
    'revue-responsabilite': ['arche', 'carreaux', 'corail', 125, 'toque loupe marmite tampon liste poele balance fouet note tomate minuteur gateau tasse theiere piment oeuf'],
    'sans-surveillance': ['ogive', 'plumes', 'nuit', 125, 'lune hibou reveil etoile chauvesouris bougie lit chat lanterne telescope papillon camera torche sirene robot2 horloge'],
  };

  /* Teintes du mur, du haut vers le bas, puis le liseré des fenêtres. La nuit, tout s'assombrit avec --p. */
  const T = {
    violet: ['#7c3a78', '#4b2566', '#2a1549', '#c76a9c'], prune: ['#8e2f6b', '#571c55', '#2b103f', '#e070a8'], rose: ['#a8407e', '#6a2a6c', '#31154a', '#ff9ac0'], corail: ['#a8485a', '#6c2a54', '#2e1342', '#ff9f8a'],
    rouge: ['#9a2c48', '#601a46', '#2a0e36', '#ff7f8f'], orange: ['#a55434', '#692e48', '#2d1341', '#ffb070'], ocre: ['#8d6636', '#593449', '#291440', '#f0c070'], or: ['#98722c', '#5c384c', '#2a1642', '#ffd880'],
    brun: ['#7c4830', '#4d2640', '#250f39', '#d89060'], bleu: ['#34549e', '#2a2e74', '#191347', '#7fa8ff'], indigo: ['#4c3a9c', '#2e2270', '#180e41', '#a890ff'], turquoise: ['#1f7684', '#22486e', '#161946', '#6fe0d8'],
    mer: ['#135f7c', '#163a68', '#0e1944', '#5fc8e0'], nuit: ['#33306e', '#1d184c', '#0f0a2c', '#8f86e0'],
  };
  /* Matières : un carreau répété sur tout le mur. */
  const S = '#0d0420', W = '#ffd6e6';
  const p = (w, h, corps) => [w, h, corps], trait = (d, c, o, e = 1.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${e}"/>`;
  const M = {
    briques: p(36, 24, trait('M0 .5h36M0 12.5h36M9 0v12M27 12v12', S, 0.5) + trait('M0 2h36M0 14h36', W, 0.08)),
    planches: p(26, 120, trait('M.5 0v120', S, 0.55, 2) + trait('M3 0v120', W, 0.09) + trait('M9 12q5 20 0 44M17 66q-4 18 2 40', S, 0.3) + `<ellipse cx="14" cy="96" rx="2.6" ry="5" fill="${S}" opacity=".35"/>`),
    pierres: p(68, 48, trait('M0 1h68M0 25h68M22 1v24M56 25v23', S, 0.5, 2.2) + trait('M2 4h18M26 4h40M2 28h52', W, 0.1, 2)),
    verre: p(40, 56, trait('M.5 0v56M0 .5h40', W, 0.16) + `<path d="M8 56L26 0h6L14 56z" fill="${W}" opacity=".05"/>`),
    metal: p(64, 64, trait('M0 .5h64M.5 0v64', S, 0.5, 2) + trait('M2 3h60M3 2v60', W, 0.1) + [[9, 9], [55, 9], [9, 55], [55, 55]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${W}" opacity=".2"/>`).join('')),
    carreaux: p(22, 22, trait('M0 .5h22M.5 0v22', S, 0.42, 1.8) + `<rect x="3" y="3" width="7" height="2" fill="${W}" opacity=".13"/>`),
    rayures: p(12, 64, `<rect width="12" height="32" fill="${W}" opacity=".075"/>` + trait('M0 32h12M0 .5h12', S, 0.35)),
    pois: p(34, 34, [[9, 9], [26, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${W}" opacity=".1"/>`).join('')),
    ondes: p(48, 24, trait('M0 12q12-10 24 0t24 0', W, 0.14, 2) + trait('M0 15q12-10 24 0t24 0', S, 0.3, 2)),
    plumes: p(30, 40, trait('M0 0q0 20 15 20T30 0M-15 20q0 20 15 20t15-20M15 20q0 20 15 20t15-20', W, 0.12, 2)),
    losanges: p(32, 32, trait('M0 16L16 0l16 16-16 16z', W, 0.1, 1.6) + `<circle cx="16" cy="16" r="1.8" fill="${W}" opacity=".18"/>`),
  };
  /* La lumière des pièces : cœur, milieu, bord. */
  const LUM = [['#fff4d2', '#ffc46c', '#b0564a'], ['#fff0e6', '#ffab8c', '#9c3e5e'], ['#fff0f8', '#f7a1d0', '#82307a'], ['#effffd', '#93e6e0', '#2f6e8a'], ['#f8f3ff', '#c4aeff', '#55399a']];
  /* La forme d'une vitre dans la boîte (x, y, w, h). */
  const f = (n) => +n.toFixed(1);
  const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}h${f(w - 2 * r)}q${f(r)} 0 ${f(r)} ${f(r)}v${f(h - 2 * r)}q0 ${f(r)} ${f(-r)} ${f(r)}h${f(2 * r - w)}q${f(-r)} 0 ${f(-r)} ${f(-r)}v${f(2 * r - h)}q0 ${f(-r)} ${f(r)} ${f(-r)}z`;
  const F = {
    carre: (x, y, w, h) => rr(x, y, w, h, 3),
    casier: (x, y, w, h) => rr(x, y, w, h, 2),
    theatre: (x, y, w, h) => rr(x, y, w, h, 3),
    ecran: (x, y, w, h) => rr(x, y, w, h, h * 0.16),
    wagon: (x, y, w, h) => rr(x + w * 0.05, y - h * 0.03, w * 0.9, h * 1.06, Math.min(w, h) * 0.36),
    arche: (x, y, w, h) => { const r = Math.min(w / 2, h * 0.55); return `M${f(x)} ${f(y + h)}v${f(r - h)}a${f(w / 2)} ${f(r)} 0 0 1 ${f(w)} 0v${f(h - r)}z`; },
    ogive: (x, y, w, h) => `M${f(x)} ${f(y + h)}v${f(-h * 0.56)}Q${f(x)} ${f(y + h * 0.1)} ${f(x + w / 2)} ${f(y - h * 0.05)}Q${f(x + w)} ${f(y + h * 0.1)} ${f(x + w)} ${f(y + h * 0.44)}v${f(h * 0.56)}z`,
    hublot: (x, y, w, h) => { const a = Math.min(w, h * 1.08) / 2 + 2, b = h / 2 + 4; return `M${f(x + w / 2 - a)} ${f(y + h / 2)}a${f(a)} ${f(b)} 0 1 0 ${f(2 * a)} 0a${f(a)} ${f(b)} 0 1 0 ${f(-2 * a)} 0z`; },
    octo: (x, y, w, h) => { const c = Math.min(w, h) * 0.24; return `M${f(x + c)} ${f(y)}h${f(w - 2 * c)}l${f(c)} ${f(c)}v${f(h - 2 * c)}l${f(-c)} ${f(c)}h${f(2 * c - w)}l${f(-c)} ${f(-c)}v${f(2 * c - h)}z`; },
    ecusson: (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h * 0.6)}q0 ${f(h * 0.26)} ${f(-w / 2)} ${f(h * 0.46)}q${f(-w / 2)} ${f(-h * 0.2)} ${f(-w / 2)} ${f(-h * 0.46)}z`,
    nacelle: (x, y, w, h) => { const r = h * 0.4; return `M${f(x)} ${f(y)}h${f(w)}v${f(h - r)}q0 ${f(r)} ${f(-r)} ${f(r)}h${f(2 * r - w)}q${f(-r)} 0 ${f(-r)} ${f(-r)}z`; },
    bulle: (x, y, w, h) => { const cx = x + w / 2; return `M${f(cx)} ${f(y + h * 1.06)}C${f(x - w * 0.14)} ${f(y + h * 0.76)} ${f(x - w * 0.08)} ${f(y - h * 0.06)} ${f(cx)} ${f(y - h * 0.06)}S${f(x + w * 1.14)} ${f(y + h * 0.76)} ${f(cx)} ${f(y + h * 1.06)}z`; },
  };

  const dessine = (large, etat, id, toit) => {
    const [forme, mur, teinte, bas, objets] = L[id] || L.intro, [c1, c2, c3, lisere] = T[teinte], liste = objets.split(' ');
    /* Couchée, avec deux ou trois questions : un seul rang et de larges murs, sinon ses fenêtres remplissent l'écran. */
    const n = etat.length, peu = large && n <= 3, co = large ? (peu ? n : Math.ceil(n / 2)) : n > 10 ? 3 : 2, li = Math.ceil(n / co), fw = large ? 62 : co > 2 ? 98 : 128, fh = large ? 72 : 98, gx = large ? 16 : co > 2 ? 30 : 44, gy = large ? 22 : co > 2 ? 32 : 36, plein = co * fw + (co - 1) * gx, W = Math.max(plein + (large ? 28 : co > 2 ? 80 : 120), large ? 500 : 0), mx = (W - plein) / 2, ht = large ? 132 : 236, H = ht + li * (fh + gy) + (large ? 12 : 30), u = (large ? 'l-' : 'h-') + id;
    const sombre = (c) => `style="stop-color:color-mix(in oklab,${c} var(--p,100%),color-mix(in oklab,${c} 46%,#0b0618))"`;
    let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const [mw, mh, corps] = M[mur];
    let o = `<svg class="fac ${large ? 'fl-l' : 'fl-h'}" viewBox="0 0 ${W} ${H}" style="--r:${(W / H).toFixed(3)}"><defs><linearGradient id="fm${u}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" ${sombre(c1)}/><stop offset=".5" ${sombre(c2)}/><stop offset="1" ${sombre(c3)}/></linearGradient><linearGradient id="fc${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0720"/><stop offset="1" ${sombre(c3)}/></linearGradient><linearGradient id="fv${u}" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" ${sombre('#d2608f')}/><stop offset=".34" ${sombre('#6e3282')}/><stop offset=".36" ${sombre('#3c205c')}/><stop offset="1" ${sombre('#1a0e36')}/></linearGradient><pattern id="fp${u}" width="${mw}" height="${mh}" patternUnits="userSpaceOnUse">${corps}</pattern>${LUM.map((c, i) => `<radialGradient id="fi${u}${i}" cx=".5" cy=".36" r=".74"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient><radialGradient id="fh${u}${i}"><stop offset="0" stop-color="${c[1]}" stop-opacity=".55"/><stop offset=".5" stop-color="${c[1]}" stop-opacity=".16"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient>`).join('')}</defs>`;
    /* Le ciel, et sur le toit le haut du bâtiment de la leçon : il s'éclaire avec les réponses. */
    const toiture = ht - (large ? 10 : 22);
    o += `<rect width="${W}" height="${ht}" fill="url(#fc${u})"/>`;
    for (let i = 0; i < (large ? 22 : 34); i++) o += `<circle cx="${f(r() * W)}" cy="${f(r() * toiture)}" r="${f(0.7 + r() * 1.3)}" fill="#fff" opacity="${(0.2 + r() * 0.5).toFixed(2)}"/>`;
    if (toit) {
      const l = toit.l - 60, h = toit.h - 30, v = toit.h - 6 - bas, k = Math.min((toiture - (large ? 2 : 8)) / v, (W - 16) / (l + 20)), la = (l + 20) * k, ha = v * k;
      o += `<svg x="${f((W - la) / 2)}" y="${f(toiture - ha + 2)}" width="${f(la)}" height="${f(ha)}" viewBox="20 6 ${l + 20} ${v}" preserveAspectRatio="xMidYMax meet"><image class="toit"${toit.url ? ` href="${toit.url}"` : ''} width="${toit.l}" height="${toit.h}"/></svg>`;
    }
    o += `<rect y="${toiture}" width="${W}" height="${H - toiture}" fill="url(#fm${u})"/><rect y="${toiture}" width="${W}" height="${H - toiture}" fill="url(#fp${u})"/>`;
    for (let i = 0; i < 26; i++) o += `<rect x="${Math.floor(r() * W / 12) * 12}" y="${f(ht + Math.floor(r() * (H - ht) / 12) * 12)}" width="12" height="12" fill="${r() < 0.5 ? '#160828' : lisere}" opacity="${(0.04 + r() * 0.08).toFixed(2)}"/>`;
    /* La corniche. */
    const ec = large ? 6 : 10;
    o += `<path d="M0 ${toiture}h${W}v${ec}H0z" fill="#241040"/><path d="M0 ${toiture}h${W}v2.500H0z" fill="${lisere}"/><path d="M0 ${toiture + ec}h${W}v5H0z" fill="#0b0419" opacity=".5"/>`;
    for (let x = 8; x < W; x += 24) o += `<path d="M${x} ${toiture + ec}h11v${large ? 4 : 7}h-11z" fill="#241040"/>`;
    for (let k = 0; k < n; k++) {
      const c = k % co, rang = Math.floor(k / co), manque = rang === li - 1 ? li * co - n : 0, x = mx + (c + manque / 2) * (fw + gx), y = ht + rang * (fh + gy) + (large ? 2 : 4), cx = x + fw / 2, t = (k * 2 + teinte.length) % 5, d = F[forme](x, y, fw, fh), rond = forme === 'hublot' || forme === 'bulle' || forme === 'octo';
      const cadre = large ? 8 : 12, objet = liste[k % liste.length], taille = Math.min(fw * 0.92, fh * (rond ? 0.76 : forme === 'ecusson' ? 0.74 : 0.86)), ox = cx - taille / 2, oy = rond ? y + (fh - taille) / 2 + fh * 0.01 : forme === 'ecusson' ? y + fh * 0.1 : y + fh - taille - fh * 0.05;
      let avant = '', apres = '';
      if (forme === 'nacelle') avant = `<path d="M${cx} ${y - (large ? 20 : 30)}v${large ? 12 : 18}" stroke="#d9c8ff" stroke-width="2.500"/><circle cx="${cx}" cy="${y - (large ? 20 : 30)}" r="3" fill="#d9c8ff"/>`, apres = `<path d="M${x - 8} ${y - 1}Q${cx} ${y - (large ? 22 : 34)} ${x + fw + 8} ${y - 1}z" fill="${lisere}" stroke="#1a0b2e" stroke-width="2.500" stroke-linejoin="round"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M${f(x - 8 + i * (fw + 16) / 5)} ${y - 1}a${f((fw + 16) / 10)} ${large ? 4 : 6} 0 0 0 ${f((fw + 16) / 5)} 0z" fill="${i % 2 ? '#fff0dc' : lisere}" stroke="#1a0b2e" stroke-width="2"/>`).join('');
      else if (forme === 'hublot') apres = Array.from({ length: 8 }, (_, i) => { const a = (i + 0.5) * Math.PI / 4, ra = Math.min(fw, fh * 1.08) / 2 + 2 + cadre / 2, rb = fh / 2 + 4 + cadre / 2; return `<circle cx="${f(cx + Math.cos(a) * ra)}" cy="${f(y + fh / 2 + Math.sin(a) * rb)}" r="${large ? 1.6 : 2.6}" fill="${lisere}"/>`; }).join('');
      else if (forme === 'bulle') avant = `<path d="M${cx} ${f(y + fh * 1.1)}q-10 ${large ? 6 : 10} 0 ${large ? 12 : 20}t-2 ${large ? 6 : 12}" fill="none" stroke="${lisere}" stroke-opacity=".7" stroke-width="2"/>`, apres = `<path d="M${cx} ${f(y + fh * 1.05)}l-6 ${large ? 6 : 9}h12z" fill="${lisere}"/>`;
      else if (forme === 'casier') apres = `<path d="M${x - gx / 2 - 1} ${y + fh + 3}h${fw + gx + 2}v${large ? 7 : 11}h${-fw - gx - 2}z" fill="#8a4c34"/><path d="M${x - gx / 2 - 1} ${y + fh + 3}h${fw + gx + 2}v2.500h${-fw - gx - 2}z" fill="#e0a070"/><path d="M${x - gx / 2 - 1} ${y + fh + (large ? 10 : 14)}h${fw + gx + 2}v5h${-fw - gx - 2}z" fill="#0b0419" opacity=".45"/>`;
      else if (forme === 'theatre') apres = `<path d="M${x} ${y}h${fw * 0.17}q${-fw * 0.01} ${fh * 0.55} ${-fw * 0.12} ${fh * 0.66}q${-fw * 0.03} ${fh * 0.18} ${fw * 0.03} ${fh * 0.34}H${x}zM${x + fw} ${y}h${-fw * 0.17}q${fw * 0.01} ${fh * 0.55} ${fw * 0.12} ${fh * 0.66}q${fw * 0.03} ${fh * 0.18} ${-fw * 0.03} ${fh * 0.34}H${x + fw}z" fill="#c22c56" stroke="#1a0b2e" stroke-width="2"/><path d="M${x - 4} ${y}h${fw + 8}v${fh * 0.08}${Array.from({ length: 5 }, () => `q${f(-(fw + 8) / 10)} ${f(fh * 0.1)} ${f(-(fw + 8) / 5)} 0`).join('')}z" fill="#e2486e" stroke="#1a0b2e" stroke-width="2"/>`;
      if (forme !== 'casier' && forme !== 'hublot' && forme !== 'bulle' && forme !== 'nacelle' && forme !== 'ecusson') apres += `<path d="M${x - (large ? 7 : 11)} ${y + fh + (large ? 4 : 5)}h${fw + (large ? 14 : 22)}v${large ? 5 : 7}h${-fw - (large ? 14 : 22)}z" fill="${lisere}"/><path d="M${x - (large ? 5 : 9)} ${y + fh + (large ? 9 : 12)}h${fw + (large ? 10 : 18)}v5h${-fw - (large ? 10 : 18)}z" fill="#0b0419" opacity=".5"/>`;
      o += `<g class="fe${etat[k] ? ' on' : ''}" data-f="${k}" data-o="${objet}" role="button" tabindex="0" data-sfx="suite" aria-label="Question ${k + 1}${etat[k] ? ', réussie' : ''}"><rect x="${f(x - gx / 2)}" y="${f(y - gy / 2)}" width="${fw + gx}" height="${fh + gy}" fill="transparent"/><clipPath id="fq${u}${k}"><path d="${d}"/></clipPath><ellipse class="ha" cx="${cx}" cy="${y + fh * 0.55}" rx="${fw}" ry="${fh}" fill="url(#fh${u}${t})"/>${avant}<path d="${d}" fill="#1e0f3a" stroke="${lisere}" stroke-width="${cadre + 3}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#1e0f3a" stroke-width="${cadre}" stroke-linejoin="round"/><path d="${d}" fill="url(#fv${u})"/><g clip-path="url(#fq${u}${k})"><path d="M${x + fw * 0.06} ${y + fh}L${x + fw * 0.36} ${y - 6}h${fw * 0.11}L${x + fw * 0.17} ${y + fh}z" fill="#fff" opacity=".08"/><g class="in"><rect x="${x - 14}" y="${y - 14}" width="${fw + 28}" height="${fh + 28}" fill="url(#fi${u}${t})"/><rect x="${x - 14}" y="${y + fh * 0.87}" width="${fw + 28}" height="${fh * 0.3}" fill="${LUM[t][2]}" opacity=".5"/>${VIG.pose(objet, ox, oy, taille)}</g></g><path d="${d}" fill="none" stroke="#1a0b2e" stroke-width="3" stroke-linejoin="round"/>${apres}<path class="cu" d="${rr(x - (large ? 9 : 15), y - (large ? 10 : 18), fw + (large ? 18 : 30), fh + (large ? 22 : 36), large ? 7 : 11)}" fill="none" stroke="#ffcb8c" stroke-width="2.500"/></g>`;
    }
    return o + '</svg>';
  };
  return Object.assign(dessine, { L });
})();
