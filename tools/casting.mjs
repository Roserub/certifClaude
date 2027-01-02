// Qui est à l'écran, et où : la distribution des vidéos du Raclette Palace, calculée sur le texte et l'heure de ses mots (tools/videos.mjs).
// Règle de Corentin : quand la voix parle d'une personne, on la voit. Deux places, à gauche et à droite ; un nouveau venu prend la place de celui dont on ne parle plus.
// « sans » (en tête du scénario) : les rôles à ne pas montrer, parce que le mot a un autre sens dans cette leçon (le « client » de MCP est un programme).
// « nomme » (dans un plan) : { "redactrice": ["expert", "La rédactrice"] } donne un visage et une étiquette à un mot de ce plan, sans accent ni majuscule.
// Un plan peut corriger le calcul : "decor": "cuisine" et "qui": ["leon", "client"] (les personnages présents, dans l'ordre), ou "qui": [] pour personne.
const NOMS = { virginie: 'virginie', albert: 'albert', leon: 'leon' };
const ROLES = { directrice: 'virginie', chef: 'chef', cuisinier: 'chef', cuisiniere: 'chef', gardien: 'gardien', gardiens: 'gardien', veilleur: 'gardien', voleur: 'voleur', voleurs: 'voleur', pirate: 'voleur', attaquant: 'voleur', escroc: 'voleur',
  juge: 'juge', juges: 'juge', expert: 'expert', experte: 'expert', experts: 'expert', juriste: 'expert', avocat: 'expert', auditeur: 'expert', medecin: 'expert', inspecteur: 'expert', controleur: 'expert', banquier: 'expert', architecte: 'expert',
  commis: 'employe', collegue: 'employe', collegues: 'employe', stagiaire: 'employe', humain: 'employe', humains: 'employe', personne: 'employe', personnes: 'employe', serveuse: 'employe', plombier: 'employe', candidat: 'employe', candidats: 'employe', conducteur: 'employe', vendeur: 'employe', fromager: 'employe', prestataire: 'employe', apprenti: 'employe', voisin: 'employe', voisine: 'employe', fournisseur: 'employe', livreur: 'employe', receptionniste: 'employe', patron: 'employe', developpeur: 'albert', developpeurs: 'employe',
  client: 'client', clients: 'client', cliente: 'client', clientes: 'client', visiteur: 'client', visiteurs: 'client', gens: 'client', assistant: 'robot', robot: 'robot', claude: 'robot', agent: 'robot', agents: 'robot',
  reporter: 'employe', reporters: 'employe', redactrice: 'expert', conseiller: 'employe', conseillers: 'employe', eleve: 'employe', comptable: 'expert', cheffe: 'chef', technicien: 'employe', chauffeur: 'employe', moniteur: 'expert', bibliothecaire: 'expert', assureur: 'expert', transporteur: 'employe', facteur: 'employe', ami: 'employe', mere: 'client', journaliste: 'expert', temoin: 'employe', temoins: 'employe', examinateur: 'expert', directeur: 'expert', capitaine: 'expert', peintre: 'employe', peintres: 'employe', nageur: 'gardien', nageurs: 'gardien', tricheur: 'voleur', salarie: 'employe', syndic: 'expert', portier: 'gardien', porteur: 'employe', traiteur: 'chef', cuisiniers: 'chef', juristes: 'expert', employe: 'employe', employes: 'employe', valideur: 'employe', plombiers: 'employe' };
/* L'étiquette reprend le mot de la voix : « Le juriste », « L'auditeur ». */
const ETIQUETTES = { chef: 'Le chef', cuisinier: 'Le cuisinier', cuisiniere: 'La cuisinière', gardien: 'Le gardien', veilleur: 'Le veilleur', voleur: 'Le voleur', voleurs: 'Le voleur', pirate: 'Le pirate', attaquant: 'L’attaquant', escroc: 'L’escroc', juge: 'Le juge', juges: 'Le juge', expert: 'L’expert', experts: 'L’expert', juriste: 'Le juriste', avocat: 'L’avocat', auditeur: 'L’auditeur', medecin: 'Le médecin', inspecteur: 'L’inspecteur', controleur: 'Le contrôleur', banquier: 'Le banquier', architecte: 'L’architecte',
  commis: 'Le commis', collegue: 'Un collègue', collegues: 'Un collègue', stagiaire: 'Le stagiaire', serveuse: 'La serveuse', plombier: 'Le plombier', candidat: 'Le candidat', candidats: 'Le candidat', conducteur: 'Le conducteur', vendeur: 'Le vendeur', fromager: 'Le fromager', prestataire: 'Le prestataire', apprenti: 'L’apprenti', voisin: 'Le voisin', voisine: 'La voisine', fournisseur: 'Le fournisseur', livreur: 'Le livreur', receptionniste: 'À la réception', patron: 'Le patron', personne: 'Une personne', personnes: 'Une personne', developpeurs: 'Un développeur', cliente: 'Une cliente', visiteur: 'Le visiteur', visiteurs: 'Les visiteurs',
  reporter: 'Un reporter', reporters: 'Un reporter', redactrice: 'La rédactrice', conseiller: 'Un conseiller', conseillers: 'Un conseiller', eleve: 'L’élève', comptable: 'Le comptable', cheffe: 'La cheffe', technicien: 'Le technicien', chauffeur: 'Le chauffeur', moniteur: 'Le moniteur', bibliothecaire: 'La bibliothécaire', assureur: 'L’assureur', transporteur: 'Le transporteur', facteur: 'Le facteur', ami: 'Ton ami', mere: 'Ta mère', journaliste: 'Le journaliste', temoin: 'Le témoin', temoins: 'Un témoin', examinateur: 'L’examinateur', directeur: 'Le directeur', capitaine: 'Le capitaine', peintre: 'Un peintre', peintres: 'Un peintre', nageur: 'Le maître nageur', nageurs: 'Le maître nageur', tricheur: 'Le tricheur', salarie: 'Un salarié', syndic: 'Le syndic', portier: 'Le portier', porteur: 'Le porteur', traiteur: 'Le traiteur', cuisiniers: 'Un cuisinier', juristes: 'Un juriste', employe: 'Un employé', employes: 'Un employé', valideur: 'Le valideur', plombiers: 'Un plombier' };
/* L'étiquette de ceux qui prennent la parole sans être de la maison. */
const PARLEURS = { client: 'Un client', cliente: 'Une cliente', voleur: 'Un inconnu', chef: 'Le chef', auditeur: 'L’auditeur', juriste: 'Le juriste' };
const RANG = { virginie: 3, albert: 3, leon: 3, chef: 2, gardien: 2, voleur: 2, juge: 2, expert: 2, client: 1.5, employe: 1, robot: 1 };
const DECORS = [['coffre', /^(leon|secrets?|coffre|cles?|voleurs?|pirate|attaque\w*|securite|interdit\w*|donnees|proteg\w*|badges?|droits?|permissions?|identite)$/], ['cuisine', /^(chefs?|cuisin\w*|recettes?|plats?|four|ingredients?|cuire|cuisson|fourneaux|commandes?)$/],
  ['serveurs', /^(pannes?|serveurs?|cache|quota|latence|api|tokens?|timeout|requetes?|secondes?|traces?|metriques?|alertes?|logs?|regions?|debit|charge)$/], ['reunion', /^(virginie|budget|factures?|couts?|euros?|decision|decide\w*|juriste|auditeur|loi|reglement|contrats?|direction|promesses?|rapport)$/],
  ['resto', /^(restaurant|raclettes?|party|soiree|service|tables?|menu|fromages?|repas|diner)$/], ['hall', /^(clients?|clientes?|chambres?|reserv\w*|reception|accueil|hotel|valises?|sejour|remboursements?)$/], ['bureau', /^(albert|code\w*|tests?|prompts?|deploie\w*|developpeurs?|programme|ordinateur|versions?|evals?|modeles?)$/]];
const MALHEUR = /^(pannes?|erreurs?|faux|fausses?|catastrophes?|perdu\w*|fuites?|rate\w*|plante\w*|bloque\w*|vole|absurdes?|pire|pires|impossible|danger\w*|trompe\w*|invente\w*|oublie\w*|echec\w*|echoue\w*|piege\w*|panique\w*|grave)$/;

/* plans : ceux du scénario ; calcules : les mêmes, calés ; texte et t : les mots et leur heure ; bornes[k] = [premier mot, dernier mot + 1] ; phrases : { plan, de, n }. */
export function distribue(plans, calcules, texte, t, bornes, phrases, duree, numero = 0, sans = []) {
  const sec = (x) => Math.round(Math.max(0, x) * 100) / 100; let avant = { g: null, d: null }, decor = DECORS[(numero + 3) % DECORS.length][0], suite = 0, heros = 'albert';
  let precedent = '';
  const muets = (p) => p.blocs.some((b) => ['tableau', 'rideau'].includes(b.t));
  plans.forEach((p, k) => {
    const c = calcules[k], fin = calcules[k + 1]?.t ?? duree; if (muets(p)) { avant = { g: null, d: null }; return; }
    const [de, a] = bornes[k], vus = [], tirades = phrases.filter((x) => x.plan === k && x.voix);
    for (let i = de; i < a; i++) { const tirade = tirades.find((x) => x.de === i); if (tirade) vus.push({ o: tirade.qui, t: sec(tirade.voix[0] - 0.15), parle: tirade, nom: NOMS[tirade.qui] || tirade.qui === 'robot' ? undefined : PARLEURS[tirade.role] }); const w = texte[i], mis = p.nomme?.[w]; if (mis) { vus.push({ o: mis[0], t: sec(t[i] - 0.2), nom: mis[1] }); continue; } if (w === 'juge' && /^(il|elle|on|qui|qu|ne|se|modele|je|tu)$/.test(texte[i - 1] || '')) continue; const du = w === 'chef' && /^(du|de|d)$/.test(texte[i + 1] || ''), un = (w === 'developpeur' && texte[i - 1] !== 'le') || (w === 'inconnu' && texte[i - 1] === 'un'), o = un ? (w === 'inconnu' ? 'voleur' : 'employe') : du ? 'employe' : NOMS[w] || ROLES[w]; if (!o || sans.includes(o) || (w === 'eleve' && !/^(l|un|excellent)$/.test(texte[i - 1] || '')) || (w === 'mere' && texte[i - 1] !== 'ta') || (w === 'personne' && !/^(une|la|cette|chaque|seule|meme|autre|bonne)$/.test(texte[i - 1] || ''))) continue; vus.push({ o, t: sec(t[i] - 0.2), nom: un ? (w === 'inconnu' ? 'Un inconnu' : 'Un développeur') : du ? 'Le responsable' : texte[i - 1] === 'la' ? ETIQUETTES[w]?.replace(/^Le /, 'La ') : ETIQUETTES[w] }); }
    /* Le décor : celui dont on parle le plus ; à égalité, on ne bouge pas. */
    const points = Object.fromEntries(DECORS.map(([d, re]) => [d, 0])); for (let i = de; i < a; i++) for (const [d, re] of DECORS) if (re.test(texte[i])) points[d] += NOMS[texte[i]] ? 1.5 : 1;
    const max = Math.max(...Object.values(points)); if (p.decor) decor = p.decor; else if (max >= 1.5 && points[decor] < max) decor = Object.keys(points).find((d) => points[d] === max);
    /* Jamais plus de trois plans de suite dans la même pièce : ensuite, la deuxième pièce la plus citée, ou la voisine. */
    if (c.fond === undefined && !p.decor && precedent === decor && suite >= 3) { const autres = Object.entries(points).filter(([d]) => d !== decor).sort((x, y) => y[1] - x[1]); decor = autres[0][1] ? autres[0][0] : DECORS[(DECORS.findIndex(([d]) => d === decor) + 3) % DECORS.length][0]; }
    suite = precedent === decor ? suite + 1 : 1; precedent = decor; c.fond = decor;
    /* Les deux places. */
    const place = { g: null, d: null }, joues = [], dernier = (o) => Math.max(-1, ...vus.filter((x) => x.o === o).map((x) => x.t));
    const entre = (o, cote, h, r) => { if (place[cote]) place[cote].fin = h; place[cote] = { o, cote, a: h, r, dits: [] }; joues.push(place[cote]); };
    /* Celui qui parle est forcément là. S'il n'a pas de place, il prend celle de l'autre dont on a parlé il y a le plus longtemps ; le plan d'avant lui garde la sienne s'il le peut. */
    const parleur = (v) => { let x = ['g', 'd'].map((s) => place[s]).find((y) => y?.o === v.o); if (!x) { const vide = ['g', 'd'].filter((s) => !place[s]), cote = vide.find((s) => avant[s]?.o === v.o) || (vide.includes('g') && avant.d?.o !== v.o ? 'g' : vide[0]) || ['g', 'd'].sort((s, u) => Math.max(...place[s].dits, place[s].a) - Math.max(...place[u].dits, place[u].a))[0]; entre(v.o, cote, !place[cote] && v.t - c.t < 5 ? c.t : v.t, 3); x = place[cote]; } if (v.nom) x.nom ||= v.nom; (x.voix ||= []).push(v.parle.voix); return x; };
    const poids = (o) => RANG[o] || 1, noms = [...new Set(vus.map((x) => x.o))], plusloin = p.blocs.some((b) => b.t === 'plusloin');
    if (p.qui) { p.qui.slice(0, 2).forEach((o, i) => entre(o, i ? 'd' : 'g', c.t, 9)); vus.filter((v) => v.parle).forEach(parleur); }
    else if (!plusloin) {
      const nommes = noms.filter((o) => poids(o) >= 1.5), liste = nommes.length ? [...nommes, ...noms.filter((o) => poids(o) < 1.5)] : noms;
      for (const v of vus) {
        if (v.parle) { parleur(v).dits.push(v.t); continue; }
        const la = ['g', 'd'].map((s) => place[s]).find((x) => x?.o === v.o); if (la) { la.dits.push(v.t); continue; }
        /* Les seconds rôles laissent leur place aux personnages qu'on nommera dans ce plan. */
        const libres = ['g', 'd'].filter((s) => !place[s]), attendus = nommes.filter((o) => !['g', 'd'].some((s) => place[s]?.o === o) && o !== v.o && dernier(o) > v.t && poids(o) > poids(v.o));
        let cote = null; if (libres.length > attendus.length || (libres.length && poids(v.o) >= 1.5)) cote = libres.includes('g') && avant.d?.o !== v.o ? 'g' : libres.includes('d') ? 'd' : libres[0];
        else { const partants = ['g', 'd'].filter((s) => place[s] && dernier(place[s].o) < v.t && place[s].r <= poids(v.o) + (poids(v.o) >= 3 ? 0 : -0.5)); if (partants.length) cote = partants.sort((x, y) => dernier(place[x].o) - dernier(place[y].o))[0]; else if (poids(v.o) >= 3) { const faibles = ['g', 'd'].filter((s) => place[s]?.r < 3); if (faibles.length) cote = faibles[0]; } }
        if (!cote) continue;
        const premier = !place[cote]; entre(v.o, cote, premier && (!joues.length || v.t - c.t < 5 || avant[cote]?.o === v.o) ? c.t : v.t, poids(v.o)); place[cote].dits.push(v.t); place[cote].nom = v.nom;
      }
      /* Une phrase seule à l'écran a toujours quelqu'un pour la porter : le dernier personnage nommé. */
      if (!joues.length && p.blocs.some((b) => b.t === 'gros')) entre(heros, 'g', c.t, 1);
    }
    const h = joues.filter((x) => x.r >= 3 && (x.r > 3 || NOMS[x.o])).at(-1); if (h) heros = h.o;
    /* L'humeur : inquiet pendant les phrases où ça va mal. */
    const souci = phrases.filter((x) => x.plan === k && texte.slice(x.de, x.de + x.n).some((w) => MALHEUR.test(w))).map((x) => { const j = x.de + x.n; return [sec(t[x.de] - 0.1), sec(j < t.length ? t[j] - 0.2 : fin)]; });
    c.qui = joues.map((x) => ({ o: x.o, cote: x.cote, a: x.a, ...(x.nom && { nom: x.nom }), ...(x.o === 'client' && { v: numero % 4 }), ...(x.o === 'employe' && { v: numero % 2 }), ...(x.fin != null && { fin: x.fin }), ...(x.dits.length && { dits: x.dits }), ...(x.voix && { voix: x.voix }) })); if (souci.length && c.qui.length) c.souci = souci;
    avant = { ...place };
  });
}
