// Qui est à l'écran, et la pièce de l'hôtel : la distribution des vidéos du Raclette Palace, calculée sur le texte et l'heure de ses mots (tools/videos.mjs).
// Corentin : un personnage n'est montré que s'il sert vraiment la leçon, et il reste tranquille. Personne n'entre donc tout seul : seul le scénario en appelle, dans un plan, avec
// « nomme » : { "redactrice": ["expert", "La rédactrice"] }, un visage et une étiquette pour le personnage d'une comparaison (le mot sans accent ni majuscule), ou « qui » : ["leon"].
// « decor » : "cuisine", dans un plan, corrige la pièce calculée.
const NOMS = { virginie: 'virginie', albert: 'albert', leon: 'leon' };
const DECORS = [['coffre', /^(leon|secrets?|coffre|cles?|voleurs?|pirate|attaque\w*|securite|interdit\w*|donnees|proteg\w*|badges?|droits?|permissions?|identite)$/], ['cuisine', /^(chefs?|cuisin\w*|recettes?|plats?|four|ingredients?|cuire|cuisson|fourneaux|commandes?)$/],
  ['serveurs', /^(pannes?|serveurs?|cache|quota|latence|api|tokens?|timeout|requetes?|secondes?|traces?|metriques?|alertes?|logs?|regions?|debit|charge)$/], ['reunion', /^(virginie|budget|factures?|couts?|euros?|decision|decide\w*|juriste|auditeur|loi|reglement|contrats?|direction|promesses?|rapport)$/],
  ['resto', /^(restaurant|raclettes?|party|soiree|service|tables?|menu|fromages?|repas|diner)$/], ['hall', /^(clients?|clientes?|chambres?|reserv\w*|reception|accueil|hotel|valises?|sejour|remboursements?)$/], ['bureau', /^(albert|code\w*|tests?|prompts?|deploie\w*|developpeurs?|programme|ordinateur|versions?|evals?|modeles?)$/]];
/* plans : ceux du scénario ; calcules : les mêmes, calés ; texte et t : les mots et leur heure ; bornes[k] = [premier mot, dernier mot + 1]. */
export function distribue(plans, calcules, texte, t, bornes, numero = 0) {
  const sec = (x) => Math.round(Math.max(0, x) * 100) / 100; let decor = DECORS[(numero + 3) % DECORS.length][0], suite = 0, precedent = '';
  const muets = (p) => p.blocs.some((b) => ['tableau', 'rideau'].includes(b.t));
  plans.forEach((p, k) => {
    const c = calcules[k]; if (muets(p)) return;
    const [de, a] = bornes[k];
    /* Le décor : celui dont on parle le plus ; à égalité, on ne bouge pas. */
    const points = Object.fromEntries(DECORS.map(([d, re]) => [d, 0])); for (let i = de; i < a; i++) for (const [d, re] of DECORS) if (re.test(texte[i])) points[d] += NOMS[texte[i]] ? 1.5 : 1;
    const max = Math.max(...Object.values(points)); if (p.decor) decor = p.decor; else if (max >= 1.5 && points[decor] < max) decor = Object.keys(points).find((d) => points[d] === max);
    /* Jamais plus de trois plans de suite dans la même pièce : ensuite, la deuxième pièce la plus citée, ou la voisine. */
    if (c.fond === undefined && !p.decor && precedent === decor && suite >= 3) { const autres = Object.entries(points).filter(([d]) => d !== decor).sort((x, y) => y[1] - x[1]); decor = autres[0][1] ? autres[0][0] : DECORS[(DECORS.findIndex(([d]) => d === decor) + 3) % DECORS.length][0]; }
    suite = precedent === decor ? suite + 1 : 1; precedent = decor; c.fond = decor;
    /* Deux places au plus, à gauche puis à droite. */
    const joues = [];
    for (let i = de; i < a && joues.length < 2; i++) { const mis = p.nomme?.[texte[i]]; if (mis && !joues.some((x) => x.o === mis[0])) joues.push({ o: mis[0], nom: mis[1], a: joues.length || t[i] - c.t >= 5 ? sec(t[i] - 0.2) : c.t }); }
    for (const o of p.qui || []) if (joues.length < 2 && !joues.some((x) => x.o === o)) joues.push({ o, a: c.t });
    c.qui = joues.map((x, n) => ({ ...x, cote: n ? 'd' : 'g', ...(x.o === 'client' && { v: numero % 4 }), ...(x.o === 'employe' && { v: numero % 2 }) }));
  });
}
