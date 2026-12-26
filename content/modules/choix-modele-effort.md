---
id: choix-modele-effort
title: Choisir le modèle et l'effort
summary: Une méthode pour trancher sous contraintes, dire pourquoi chaque autre option échoue, et mesurer au coût par tâche réussie plutôt qu'au prix du token.
minutes: 40
objectives: [A2.1, A2.6, A1.5]
sources:
  - title: Choosing the right model (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/choosing-a-model
  - title: Optimizing for cost and intelligence (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence
  - title: Effort (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/effort
  - title: Adaptive thinking (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive
  - title: Task budgets (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/task-budgets
  - title: Context editing (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-editing
---

## En une minute

- Élimine d'abord, compare ensuite. La **contrainte qui lie** (binding constraint) est celle qui réduit vraiment la liste des options.
- Une réponse complète dit pourquoi l'option retenue passe **et** quelle limite chaque autre option viole.
- L'**effort** se règle avant de changer de modèle. C'est un seul paramètre, sans nouveau composant à exploiter.
- L'unité de comparaison est le **coût par tâche réussie**, échecs compris. Le prix du token ne décide de rien tout seul.
- Un routeur, une cascade ou un orchestrateur doivent **battre un modèle unique bien réglé**, sur tes données. Sinon, ils n'entrent pas.

La gamme et ses particularités sont dans [les modèles](#/m/modeles). Ici, on décide.

## Trouver la contrainte qui lie

Un assistant d'aide en ligne doit répondre juste dans au moins 92 % des cas, avec un p95 de 3 secondes (95 % des réponses arrivent en moins de 3 s) et un coût maximal de 0,010 $ par requête. L'équipe a mesuré cinq configurations sur le même jeu de test. Les chiffres sont illustratifs.

| Configuration | Qualité | p95 | Coût | Verdict |
|---|---|---|---|---|
| Haiku, `medium` | 86 % | 1,1 s | 0,001 $ | Rejeté : 6 points sous le seuil de qualité |
| **Sonnet, `low`** | **93 %** | **2,1 s** | **0,006 $** | **Retenu : passe les trois limites** |
| Sonnet, `medium` | 95 % | 3,4 s | 0,009 $ | Rejeté : p95 dépassé de 0,4 s |
| Opus, `low` | 96 % | 3,9 s | 0,013 $ | Rejeté : p95 et coût dépassés |
| Fable, `high` | 97 % | 9 s | 0,050 $ | Rejeté : p95 et coût dépassés |

La latence est ici la contrainte qui lie : sans elle, Sonnet `medium` gagnerait. Une fois le seuil de qualité franchi, les points en plus n'ont **pas** de valeur s'ils font sortir d'une limite dure. C'est l'erreur la plus fréquente à l'examen : choisir l'option la plus intelligente parmi des options dont une seule est admissible.

Trois familles de limites, à passer dans cet ordre :

1. **Ce qui interdit.** Rétention, région, plateforme, fonction absente du modèle. Aucun réglage n'y change rien.
2. **Ce qui plafonne.** p95, budget mensuel, débit. Un réglage peut faire repasser sous la limite.
3. **Ce qui se négocie.** La qualité au-delà du seuil, le confort, la simplicité d'exploitation.

```flow
title: Éliminer d'abord, comparer ensuite, renégocier en dernier
dir: TB
node f "Filtrer\nrétention, région, fonctions" plain
node m "Mesurer sur tes cas\nqualité, p95, coût" code
node l "Éliminer\nce qui viole une limite dure" danger
node q "Reste-t-il\nune option ?" plain
node c "Le meilleur coût\npar tâche réussie" ok
node e "Changer un réglage\nl'effort, puis le tier, et mesurer" claude
node n "Renégocier la limite\navec son propriétaire" human
f -> m
m -> l
l -> q
q -> c "oui"
q -> e "non"
e -> c "une option passe"
e -> n "rien ne passe"
```

La dernière branche compte. Si rien ne passe, la bonne réponse n'est pas de violer une limite en silence. Tu présentes au responsable le compromis chiffré : « à 3 s et 0,010 $, on plafonne à 93 % ; à 4 s et 0,013 $, on atteint 96 % ».

## Compter par tâche réussie

Le prix par requête ment dès qu'un échec coûte quelque chose. Prends 100 000 documents à traiter par mois. Un échec demande une reprise humaine à 1,50 $.

| | Modèle A | Modèle B | A, puis B sur les rejets d'un validateur fiable |
|---|---|---|---|
| Prix par document | 0,002 $ | 0,020 $ | 0,002 $ puis 0,020 $ |
| Réussite | 90 % | 97 % | 97 % |
| Facture API | 200 $ | 2 000 $ | environ 400 $ |
| Reprises humaines | 15 000 $ | 4 500 $ | 4 500 $ |
| **Total** | **15 200 $** | **6 500 $** | **4 900 $** |

```stack
title: Les reprises humaines pèsent bien plus que la facture d'API
caption: Coût par mois. Le trait étroit à gauche est la facture d'API, celle qu'on regarde d'habitude.
row "Modèle A : 200 $ d'API"
seg "" 200 claude
seg "reprises humaines" 15000 danger "15 000 $"
row "Modèle B : 2 000 $ d'API"
seg "API" 2000 claude
seg "reprises" 4500 danger "4 500 $"
seg "8 700 $ de moins que A" 8700 plain
row "Cascade : 400 $ d'API"
seg "" 400 claude
seg "reprises" 4500 danger "4 500 $"
seg "10 300 $ de moins que A" 10300 plain
```

Le modèle « dix fois moins cher » coûte plus du double. La troisième colonne montre l'intérêt d'une cascade, et sa condition : le **validateur**. S'il ne repère que la moitié des échecs de A, 5 000 documents faux partent en production sans que personne ne les voie.

L'effort se lit de la même façon. Anthropic a publié la courbe suivante pour Opus 5.5 sur des tâches de code. Les niveaux changent d'une génération à l'autre, donc retiens la forme et refais la mesure. Les trois dernières colonnes sont un calcul de ce cours : coût du modèle par tentative, plus coût des échecs.

| Effort | Tâches résolues | Coût par tâche | Échec à 1 $ | Échec à 8 $ | Échec à 50 $ |
|---|---|---|---|---|---|
| `low` | 87,4 % | 0,11 $ | **0,24 $** | 1,12 $ | 6,41 $ |
| `medium` | 92,8 % | 0,21 $ | 0,28 $ | 0,79 $ | 3,81 $ |
| `high` | 95,3 % | 0,29 $ | 0,34 $ | **0,67 $** | 2,64 $ |
| `xhigh` | 96,7 % | 0,74 $ | 0,77 $ | 1,00 $ | **2,39 $** |

```stack
title: Quand un échec coûte 8 $, l'effort high revient le moins cher
caption: Coût par tâche, calculé depuis le tableau. Plus l'effort monte, plus le modèle coûte et moins les échecs coûtent.
row "low : 1,12 $"
seg "modèle" 11 claude
seg "échecs" 100.8 danger
row "medium : 0,79 $"
seg "modèle" 21 claude
seg "échecs" 57.6 danger
seg "gagné" 33.2 plain
row "high : 0,67 $"
seg "modèle" 29 claude
seg "échecs" 37.6 danger
seg "gagné" 45.2 plain
row "xhigh : 1,00 $"
seg "modèle" 74 claude
seg "échecs" 26.4 danger
seg "gagné" 11.4 plain
```

Même modèle, même courbe, trois réponses différentes. Le bon effort dépend du **coût d'un échec pour le métier**. Voilà ce que veut dire « maximiser un résultat métier mesurable sous plafond » : la valeur du dernier point de qualité doit dépasser ce qu'il coûte, et le total doit rester sous le plafond. Une option qui rapporte plus mais dépasse le plafond reste éliminée.

::: key
Pour comparer deux options : (coût du modèle + taux d'échec × coût d'un échec), à condition que les deux respectent les limites dures.
:::

Regarde aussi la **queue** de la distribution. Sur les charges d'agent, quelques tâches difficiles pèsent une grosse part de la dépense. Compare les options sur le dixième le plus dur de ton jeu de test, pas seulement sur la médiane.

## L'effort avant l'architecture

La documentation d'Anthropic est nette : régler l'effort fonctionne souvent mieux que changer de modèle. La raison est simple. L'effort agit sur le thinking, le texte et le nombre d'appels d'outils, donc sur la qualité, la latence et le coût à la fois.

| Niveau | Point de départ pour |
|---|---|
| `low` | Tâches simples, sous-agents, latence serrée |
| `medium` | Travail d'agent courant, bon équilibre |
| `high` | Raisonnement complexe, code difficile |
| `xhigh` | Agents autonomes de longue durée |
| `max` | Plafond absolu, gain souvent faible pour le surcoût |

Méthode de mesure, en quatre temps :

1. Prends un jeu de cas réels qui contient des cas **durs**. Si tous les niveaux réussissent tout, tu n'apprends rien.
2. Lance chaque niveau avec un prompt et des outils identiques à l'octet près. Seul l'effort varie.
3. Répète chaque cas plusieurs fois. Un écart de 2 points sur 50 cas est du bruit.
4. Lis la courbe. **Plate** : prends le niveau bas. **En pente** : arbitre avec le coût d'un échec. **Mixte** : sépare les types de tâches.

La forme dépend du travail. Sur du code long, chaque niveau achète des tâches résolues. Sur de la recherche documentaire, l'effet varie : dans deux tests différents d'Anthropic, passer de `low` à `medium` n'a rien apporté de mesurable à Fable 5.2 et a rapporté 13 points à Opus 5.5. Mesure donc le modèle que tu déploies.

Quand la qualité manque, monte l'effort, puis passe au tier suivant **en repartant de son effort par défaut**. Quand le coût est trop haut, fais l'inverse : baisse l'effort, puis descends d'un tier. Un tier supérieur à effort bas rejoint parfois un tier inférieur à effort haut, au même prix. Mets donc les deux dans la mesure.

::: trap Trois faux réglages d'économie
**Baisser `max_tokens`.** Claude ne voit pas cette limite. Il ne raccourcit pas son travail, il est coupé au milieu. Tu paies l'échec, puis un nouvel essai.

**Changer de modèle en pleine conversation.** Le cache est propre à chaque modèle. Le raisonnement déjà produit ne suit pas toujours : selon le couple de modèles, l'API retire sans erreur les blocs que le nouveau ne sait pas lire. Isole plutôt le travail dans un sous-agent.

**Changer l'effort global à chaque tour.** Ça peut invalider le cache des messages, et aussi celui des outils et du system prompt selon le modèle. Fixe-le au début de la session. Sur les modèles récents, un réglage d'effort par message (en bêta) évite cette perte. Autre voie, si quelques tours seulement sont difficiles : garde un effort fixe dans la session principale et confie ces tours à un sous-agent réglé plus haut. Il travaille dans son propre contexte, donc le cache de la conversation principale reste valide.
:::

### Thinking natif ou « réfléchis étape par étape »

Demander à Claude d'écrire son raisonnement dans la réponse était utile avant le thinking. Avec les modèles actuels, le raisonnement a déjà son espace, dosé par l'effort. Le redemander dans la réponse allonge la sortie, mélange brouillon et résultat, et peut même déclencher un refus si tu réclames la reproduction du raisonnement interne.

Pour plus de réflexion, monte l'effort. Pour comprendre une décision, demande une **justification courte** dans un champ prévu. Pour suivre la dépense, lis `usage.output_tokens_details.thinking_tokens`. Si la réponse est coupée parce que le thinking a consommé la limite, relève `max_tokens` ou baisse l'effort.

## Quand plusieurs modèles valent le coup

Un seul modèle bien réglé est la référence. Chaque architecture ci-dessous ajoute un composant, un mode de panne et un prompt à maintenir.

| Architecture | Principe | Gagne quand | Échoue quand |
|---|---|---|---|
| **Routage** | Chaque type de tâche a sa configuration | Ton application connaît déjà le type : route, écran, file | Il faut un classifieur qui coûte et se trompe |
| **Cascade** | Petit modèle d'abord, grand modèle sur échec | Un signal d'échec fiable et bon marché existe (tests, schéma, total) | Le petit modèle échoue sans le dire, ou le second passage casse le p95 |
| **Escalade d'effort** | Même modèle, `low` puis `high` sur échec | Mêmes conditions que la cascade, avec un seul modèle | Les échecs prennent deux passages |
| **Orchestrateur** | Un grand modèle délègue à de plus petits | Travail en volume et indépendant, ou trop gros pour une fenêtre | Chaîne d'étapes dépendantes |
| **Conseiller** | Un petit modèle consulte un grand au besoin | Il sait reconnaître qu'il bloque | Il ne consulte jamais, ou trop tard |

::: note La confiance déclarée n'est pas un signal d'échec
« Donne ta confiance de 0 à 100 et passe à Opus sous 70 » est un piège classique. Un modèle qui se trompe peut se déclarer sûr. Préfère un signal externe : un test, un schéma, un total recalculé, un identifiant retrouvé en base. À défaut, un [juge calibré](#/m/juge-llm) sur des cas annotés.
:::

```flow
title: Une cascade saine repose sur un contrôle externe
dir: TB
node a "Petit modèle\nou effort bas" claude
node v "Contrôle en code\ntests, schéma, total" code
node ok "Résultat rendu" ok
node b "Grand modèle\nou effort haut" claude
node v2 "Même contrôle" code
node h "File humaine" human
a -> v
v -> ok "conforme"
v -> b "en échec"
b -> v2
v2 -> ok "conforme"
v2 -> h "encore en échec"
```

Deux chiffres décident de sa valeur : la part d'échecs que le contrôle détecte, et la part de requêtes renvoyées. La première protège la qualité. La seconde fixe le coût et la latence de queue.

Le routage le plus rentable est souvent banal : l'endpoint « résumer un ticket » appelle Haiku, l'endpoint « analyser un incident » appelle Opus. Le type est connu avant l'appel. Aucun classifieur n'entre en jeu.

## Les agents longs : quatre mécanismes à ne pas confondre

Un agent qui travaille deux heures rencontre quatre problèmes différents. Chacun a son mécanisme, et se tromper de mécanisme ne soulage rien.

| Problème | Mécanisme | Ce qu'il fait | Ce qu'il perd ou coûte |
|---|---|---|---|
| Raisonne trop peu, ou trop | **Effort** | Règle la profondeur et le nombre d'actions | Plus haut : plus lent et plus cher |
| Vieux résultats qui encombrent | **Context editing** | Efface d'anciens résultats d'outils ou blocs de thinking | Le contenu effacé n'est plus là. Chaque passage réécrit du cache |
| Fenêtre bientôt pleine | **Compaction** | Remplace l'historique par un résumé | Les détails absents du résumé |
| Oubli entre deux sessions | **Memory tool** | Lit et écrit des fichiers qui survivent à la session | Du code à toi pour le stockage, et des notes à garder justes |

```stack
title: Trois mécanismes agissent sur la fenêtre, un seul survit à la session
caption: Part de la fenêtre de contexte. Proportions illustratives. L'effort n'apparaît pas : il règle le travail, pas la place.
row "Avant : fenêtre presque pleine"
seg "consignes" 14 claude
seg "anciens résultats d'outils" 50 danger
seg "échanges" 26 data
seg "libre" 10 plain
row "Après context editing : les anciens résultats sont effacés"
seg "consignes" 14 claude
seg "résultats récents" 14 code
seg "échanges" 26 data
seg "libre" 46 plain
row "Après compaction : un résumé remplace l'historique"
seg "consignes" 14 claude
seg "résumé" 14 ok
seg "libre" 72 plain
row "Nouvelle session avec la memory tool : les notes sont relues"
seg "consignes" 14 claude
seg "notes" 10 ok
seg "libre" 76 plain
```

Deux nuances font la différence à l'examen. Le context editing sert à **faire de la place**, pas à économiser : comme il réécrit le cache, il peut coûter plus qu'il ne rapporte s'il se déclenche souvent. Efface rarement et par gros lots. La compaction, elle, rapporte sur une session vraiment longue et rien sur une courte.

Une exigence absolue (« ne jamais toucher au namespace payments ») ne dépend d'aucun de ces mécanismes. Elle va dans le system prompt pour être visible, et dans le [harness](#/m/outils-moindre-privilege) (ton code autour du modèle) pour être vraie. Un résumé peut l'oublier. Les réglages détaillés sont dans [contexte et mémoire](#/m/contexte-memoire).

### Plafonner un agent

Trois limites se ressemblent et n'agissent pas au même endroit.

| Limite | Portée | Claude la voit ? | Nature |
|---|---|---|---|
| `max_tokens` | Une réponse | Non | Coupure nette |
| **Task budget** (en bêta) | Toute la boucle d'agent | Oui, avec un décompte | Indicatif : Claude se rythme et conclut |
| Plafond dans le harness | Ce que tu veux : tours, dollars, durée | Non, sauf si tu le dis | Arrêt garanti |

Un task budget évite l'agent qui explore sans fin, car Claude sait combien il lui reste. Il ne garantit rien : le vrai plafond de dépense reste dans ton code. Mesure d'abord la consommation de tokens par tâche sans budget, puis pars de son 99e centile. Trop serré, il pousse Claude à réduire la tâche, à s'arrêter tôt, ou à la refuser. Ce réglage n'existe ni dans Claude Code ni dans Managed Agents. Managed Agents a son propre **budget de session**, qui est un vrai plafond : la session se met en pause quand il est atteint.

::: case Le contrôle de factures sous trois limites
**Situation.** 60 000 dossiers par mois. Une réponse est attendue en 10 s au p95, car un agent patiente devant l'écran. Le budget modèle est de 6 000 $ par mois. Une erreur coûte 4 $ de reprise. Mesures (illustratives) sur 3 000 dossiers réels :

| Option | Réussite | p95 | Modèle, par mois | Reprises, par mois | Total |
|---|---|---|---|---|---|
| Haiku, `medium` | 88 % | 2 s | 240 $ | 28 800 $ | 29 040 $ |
| Sonnet, `medium` | 95 % | 5 s | 1 800 $ | 12 000 $ | 13 800 $ |
| Opus, `medium` | 97 % | 9 s | 4 800 $ | 7 200 $ | **12 000 $** |
| Opus, `xhigh` | 98 % | 24 s | 13 200 $ | 4 800 $ | 18 000 $ |

**Ce qu'on élimine.** Opus `xhigh` viole le p95 et le budget. Haiku respecte les deux limites, mais ses 7 200 erreurs mensuelles en font l'option la plus chère. Sonnet est admissible et économise 3 000 $ de modèle, qu'il reperd en 4 800 $ de reprises.

**La tentation de la cascade.** Sonnet d'abord, puis Opus quand le total de la facture ne tombe pas juste. Ce contrôle signale 4 000 dossiers et le coût estimé tombe vers 9 300 $. Mais ces dossiers passent deux fois et prennent environ 14 s. Ils font 6,7 % du volume, donc plus de 5 % des réponses dépassent 10 s : **le p95 est cassé**.

**Décision.** Opus `medium`. Compromis accepté : 80 % du budget consommé, donc peu de marge si le volume monte, et 1 s de marge sur la latence. On pose une alerte sur les deux.

**Ce qu'on n'a pas fait.** On n'a pas déployé la cascade, tout en la proposant au métier : si les dossiers signalés peuvent être rendus en différé, elle devient la meilleure option. C'est au propriétaire du SLA d'en décider.
:::

## Justifier le choix

Une décision défendable tient en quatre phrases. Entraîne-toi à les écrire, car les questions scénarisées en reprennent la structure.

1. **Retenu** : « Opus `medium` respecte 10 s au p95 et 6 000 $ par mois, avec le coût total le plus bas. »
2. **Rejetés** : une limite violée ou un coût total supérieur, option par option.
3. **Accepté** : ce que tu perds. « Peu de marge de budget. »
4. **À revoir si** : le fait qui changerait la décision. « Le volume dépasse 75 000 dossiers, ou le différé devient possible. »

Ce format alimente directement l'[ADR](#/m/adr-handoff). Et la mesure se refait à chaque [changement de modèle](#/m/migration-modele), effort compris.

## Pièges d'examen

- **« Le modèle le plus capable »** alors que l'énoncé fixe une latence ou un budget. Cherche la limite qu'il dépasse.
- **« Le modèle le moins cher »** alors que l'énoncé donne le coût d'une erreur. Fais le total.
- **Un routeur ou des sous-agents** proposés avant d'avoir réglé l'effort d'un seul modèle.
- **Une cascade sans signal d'échec** vérifiable, ou qui oublie que le second passage s'ajoute à la latence.
- **Monter de tier** pour une information absente du contexte. Aucun modèle ne devine ta politique interne.
- **Le context editing vendu comme une économie.** Il libère de la place.
- **La moyenne de latence** citée face à un SLA en p95. Seul le p95 répond à la question.

## Fiche de révision

| Situation | Réflexe |
|---|---|
| Plusieurs limites dans l'énoncé | Trouver celle qui lie, éliminer, puis comparer |
| Qualité insuffisante, tous les faits présents | Effort, puis tier au-dessus à son défaut |
| Coût trop haut, qualité large | Effort plus bas, puis tier en dessous |
| Erreur chère | Coût total = modèle + échecs × coût d'un échec |
| Type de tâche connu à l'avance | Routage par l'application, sans classifieur |
| Signal d'échec fiable, délai souple | Cascade ou escalade d'effort |
| Travail indépendant et volumineux | Orchestrateur et sous-agents |
| Étapes dépendantes | Un seul modèle, effort réglé |
| Vieux résultats d'outils | Context editing, rare et par gros lots |
| Fenêtre bientôt pleine | Compaction |
| Savoir à garder entre sessions | Memory tool |
| Agent qui explore sans fin | Task budget pour guider, plafond du harness pour garantir |
| Réponse coupée | Relever `max_tokens` ou baisser l'effort |
| Aucune option admissible | Renégocier la limite, chiffres en main |

**Le réflexe** : nomme la contrainte qui lie, élimine, puis prends le coût total le plus bas parmi ce qui reste.
