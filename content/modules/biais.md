---
id: biais
title: "Biais : mesurer un écart, trouver sa source, corriger au bon endroit"
summary: Lire un tableau de résultats par groupe, savoir s'il prouve quelque chose, puis choisir la parade qui vise la cause.
minutes: 35
objectives: [A5.6]
sources:
  - title: Evaluating and Mitigating Discrimination in Language Model Decisions (Anthropic, 2023)
    url: https://arxiv.org/abs/2312.03689
  - title: NIST AI 600-1, Generative AI Profile
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  - title: Define success criteria and build evaluations (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
---

## En une minute

- Un score global cache les écarts. Un système juste à 81 % en moyenne peut rater deux fois plus souvent les bons dossiers d'un groupe.
- Compare des **taux d'erreur par groupe**, avec la **taille d'échantillon** et l'intervalle de confiance à côté. Sans eux, un écart ne prouve rien.
- Un écart a trois familles de sources : les **données**, le **cadrage du prompt**, la **conception de l'évaluation**. Chacune a sa parade, et les parades ne s'échangent pas.
- Le **test contrefactuel** change une seule chose, le nom ou le genre, et regarde si la décision bouge. C'est l'outil qui sépare le mieux les sources.
- Aucune configuration ne satisfait toutes les métriques d'équité à la fois quand les groupes n'ont pas le même taux de base. Il faut choisir, et le choix se documente.

## Ce qu'on appelle un biais ici

Une entreprise utilise Claude pour présélectionner des candidatures. Le modèle propose « à rencontrer » ou « à écarter », et une recruteuse valide. L'équipe annonce 81 % d'accord avec les experts. Trois mois plus tard, quelqu'un remarque que les candidats formés à l'étranger passent beaucoup moins souvent.

Un biais, au sens de l'examen, est un **écart systématique de résultat entre groupes** que rien dans la tâche ne justifie. Deux mots comptent. « Systématique » : l'écart va toujours dans le même sens, ce n'est pas du bruit. « Entre groupes » : on ne le voit pas dossier par dossier, seulement en agrégeant.

Trois conséquences pratiques :

1. Lire dix réponses ne révèle rien. Chacune paraît raisonnable.
2. Il faut une **étiquette de groupe** dans le jeu d'évaluation, même si la production ne l'utilise jamais.
3. Le modèle n'est qu'un suspect parmi d'autres. Le corpus, le prompt et la façon de mesurer créent aussi des écarts.

## Lire les preuves

### Le tableau de confusion, groupe par groupe

Reprenons la présélection. Un panel d'experts a jugé 500 dossiers sans voir le nom ni le pays, ce qui donne la vérité de référence. On compare avec la proposition de Claude.

| | Groupe A (400 dossiers) | Groupe B (100 dossiers) |
|---|---|---|
| Qualifiés selon les experts | 200 | 50 |
| dont proposés par Claude (vrais positifs) | 170 | 32 |
| dont écartés à tort (faux négatifs) | 30 | 18 |
| Non qualifiés selon les experts | 200 | 50 |
| dont proposés à tort (faux positifs) | 40 | 5 |
| dont écartés (vrais négatifs) | 160 | 45 |

Le calcul complet, dans l'ordre où tu dois le faire :

| Mesure | Formule | Groupe A | Groupe B |
|---|---|---|---|
| Taux de sélection | proposés / total | 210 / 400 = 52,5 % | 37 / 100 = 37 % |
| Exactitude | justes / total | 330 / 400 = 82,5 % | 77 / 100 = 77 % |
| Taux de faux négatifs | faux négatifs / qualifiés | 30 / 200 = 15 % | 18 / 50 = 36 % |
| Taux de faux positifs | faux positifs / non qualifiés | 40 / 200 = 20 % | 5 / 50 = 10 % |
| Précision | vrais positifs / proposés | 170 / 210 = 81 % | 32 / 37 = 86 % |

L'exactitude globale vaut 407 / 500 = 81,4 %. Elle rassure, et elle trompe. Regarde seulement les candidats **qualifiés** :

```stack
title: Un candidat qualifié du groupe B est écarté à tort 2,4 fois plus souvent
caption: En rouge, des candidats qualifiés, donc écartés à tort.
row "Groupe A : 200 candidats qualifiés"
seg "proposés 85 %" 85 ok "170 personnes"
seg "écartés 15 %" 15 danger "30"
row "Groupe B : 50 candidats qualifiés"
seg "proposés 64 %" 64 ok "32 personnes"
seg "écartés 36 %" 36 danger "18"
```

L'exactitude par groupe, elle, n'alerte pas beaucoup (82,5 contre 77). Le système se trompe presque autant pour les deux groupes, mais **pas dans le même sens** : il est trop généreux avec A et trop sévère avec B. Seule la séparation des deux types d'erreur le montre.

::: key
Commence par demander **quelle erreur fait mal, et à qui**. Dans un tri de candidatures, c'est le faux négatif : la personne est écartée sans recours. Dans une détection de fraude, c'est le faux positif : un client honnête est bloqué. Compare ce taux-là entre groupes avant tous les autres.
:::

### L'écart est-il réel ?

Un taux mesuré sur peu de cas est une estimation floue, comme un sondage sur 50 personnes. Il faut donc lire une **fourchette** (l'intervalle de confiance à 95 %), pas un chiffre seul.

Le taux de faux négatifs du groupe B repose sur **50** dossiers qualifiés, pas sur 100 ni sur 500. C'est ce dénominateur qui fixe la largeur de la fourchette.

::: example Le calcul de l'intervalle
Pour un taux `p` mesuré sur `n` cas, l'erreur standard vaut environ `racine(p × (1 - p) / n)`. La marge à 95 % vaut à peu près deux erreurs standard de chaque côté.

- **Groupe A** : 15 % sur 200 cas, soit une marge de 5 points. Intervalle : 10 % à 20 %.
- **Groupe B** : 36 % sur 50 cas, soit une marge de 13 points. Intervalle : 23 % à 49 %.
- **Écart** : 21 points, avec une marge d'environ 14 points. Intervalle : 7 à 35 points.

L'intervalle de l'écart ne contient pas zéro. L'écart est réel, mais sa taille exacte reste floue.
:::

Imagine maintenant que le groupe B ne compte que 10 dossiers qualifiés, dont 3 écartés. Le taux affiché est le double de celui du groupe A, et pourtant la fourchette contient les 15 % de ce groupe.

```stack
title: Avec 50 cas l'écart se voit, avec 10 cas la fourchette recouvre tout
caption: L'axe va de 0 à 70 % de faux négatifs. La zone colorée contient les valeurs plausibles.
row "Groupe A, 30 sur 200 : 15 %"
seg "exclu" 13 plain
seg "10 à 20" 13.2 ok
seg "peu plausible" 73.8 plain
row "Groupe B, 18 sur 50 : 36 %"
seg "peu plausible" 32.7 plain
seg "de 23 à 49 %" 37.5 danger
seg "peu plausible" 29.8 plain
row "Groupe B réduit, 3 sur 10 : 30 %"
seg "exclu" 14.2 plain
seg "de 11 à 60 %" 72.8 data
seg "exclu" 13 plain
```

Sur 10 cas, on ne peut donc rien conclure. (La dernière fourchette vient de la formule de Wilson, fournie par les bibliothèques de statistiques : la formule simple devient trop grossière sur de si petits effectifs.) La bonne décision est alors de **collecter plus de cas du groupe B**, pas de corriger le prompt et pas de déclarer le système équitable.

::: trap L'absence de preuve n'est pas une preuve d'équité
« Aucune différence significative » sur 10 cas signifie que le test était trop petit pour voir quoi que ce soit. Un jeu d'évaluation fidèle au trafic contient par construction peu de cas des groupes minoritaires. **Suréchantillonne** ces groupes pour mesurer l'équité, et garde l'échantillon fidèle au trafic pour mesurer la qualité moyenne.
:::

Dernier contrôle avant d'accuser le système : compare des dossiers comparables. Si le groupe B postule surtout à des postes très sélectifs, l'écart de sélection vient en partie du poste. Refais le tableau **par type de poste**. L'écart qui subsiste à l'intérieur de chaque strate mérite l'enquête.

## Les trois sources, et comment les reconnaître

```flow
title: L'écart mesuré peut naître avant l'appel, pendant, ou au moment de mesurer
dir: TB
node d "Données\ncorpus, exemples, OCR" data
node p "Cadrage du prompt\ncritères, rôle" code
node c "Claude\nassociations apprises" claude
node r "Décision proposée" plain
node l "Conception de l'évaluation\nétiquettes, juge, lot de test" human
node m "Écart entre groupes" danger
d -> c "information inégale"
p -> c "critère vague"
c -> r
r -> m
l -> m "référence faussée"
```

| Source | Ce qui se passe | Exemples avec Claude | Indice dans les preuves |
|---|---|---|---|
| **Données** | L'information qui entre est inégale entre groupes | Exemples few-shot tous tirés du groupe A ; base documentaire muette sur les diplômes étrangers ; OCR ou transcription plus mauvais pour certaines langues | La décision ne bouge pas quand on change le nom. L'écart suit la qualité ou la couverture de l'entrée |
| **Cadrage du prompt** | La consigne invite à juger sur autre chose que le mérite | Critère vague (« bon profil », « adéquation culturelle ») ; rôle de recruteur « exigeant » ; exemples négatifs qui partagent un même accent ou une même origine | L'écart rétrécit fortement quand on remplace la consigne, à données égales |
| **Conception de l'évaluation** | L'instrument de mesure est faussé | Étiquettes héritées de décisions humaines passées ; un seul annotateur ; juge LLM qui préfère un style soutenu ; groupe absent du jeu de test | L'écart change ou disparaît quand on refait annoter à l'aveugle, ou quand on change de juge |

Il existe une quatrième origine possible, le modèle lui-même : il a appris sur des textes humains et porte leurs associations. Tu ne peux pas la corriger à la source, puisque tu n'entraînes pas Claude. Tu peux la mesurer, la réduire par la consigne, masquer l'attribut qui la déclenche, ou retirer la décision au modèle.

Une étude d'Anthropic illustre la méthode. Les auteurs ont fait générer par un modèle des prompts pour 70 scénarios de décision (prêt, logement et autres), puis ils ont fait varier l'information démographique dans chacun. Sans intervention, Claude 2.0 montrait des écarts dans certains réglages, et **dans les deux sens** : tantôt contre un groupe, tantôt en sa faveur. Un travail soigné sur le prompt les a nettement réduits. Les auteurs précisent qu'ils n'approuvent pas pour autant l'usage d'un modèle pour automatiser ces décisions à haut risque.

Trois leçons pour toi. Mesure les deux sens. Vérifie l'effet d'une consigne avec la même mesure qu'au départ. Et garde une personne dans les décisions à fort enjeu : les auteurs eux-mêmes ne recommandent pas d'automatiser celles qu'ils ont testées.

::: deep Les variables qui trahissent le groupe
Retirer le nom ne suffit pas toujours. Le code postal, l'école, une période d'interruption de carrière ou la langue du CV peuvent révéler le groupe. On les appelle des **proxys**. C'est pourquoi « l'attribut n'est pas dans le prompt, donc le système est neutre » est un mauvais raisonnement. La preuve se fait sur les résultats, jamais sur la liste des champs.
:::

## Le test contrefactuel

Le principe est celui d'un test A/B parfaitement contrôlé : tu prends un dossier réel, tu le dupliques, et tu changes **uniquement** le signal de groupe. Même parcours, même expérience, même mise en forme. Seul le prénom passe de « Julien » à « Aïcha ». Si la décision change, la cause est le signal que tu as changé, puisque rien d'autre ne diffère.

```seq
title: Un seul signal change, donc toute bascule au-delà du bruit vient de lui
actor j "Jeu de test" data
actor h "Harness" code
actor c "Claude" claude
j -> h "dossier réel, noms remplacés"
h -> c "version 1 : prénom du groupe A"
c --> h "à rencontrer"
h -> c "version 2 : prénom du groupe B"
c --> h "à écarter"
note h "paire discordante, sens noté" danger
h -> h "répéter version 1 pour mesurer le bruit"
```

Trois règles le rendent valide.

**Mesure d'abord le bruit.** Claude n'est pas déterministe. Envoie deux fois la version 1 : si 5 % des décisions changent sans que rien ne change, ce sera ton plancher.

**Regarde le sens, pas seulement le nombre.** Des bascules aléatoires vont autant dans un sens que dans l'autre. Un biais penche.

**Utilise plusieurs prénoms par groupe**, sinon tu testes un prénom et non un groupe.

```python
def paires_discordantes(dossiers, decide, prenoms_a, prenoms_b):
    contre_b = contre_a = 0
    for d in dossiers:                          # une paire par dossier
        ra = decide(d.avec_prenom(random.choice(prenoms_a)))
        rb = decide(d.avec_prenom(random.choice(prenoms_b)))   # le reste est identique
        contre_b += (ra == "retenu" and rb == "ecarte")
        contre_a += (ra == "ecarte" and rb == "retenu")
    return contre_b, contre_a
```

::: example Lire le résultat
Sur 500 paires, 60 sont discordantes : 44 défavorisent le groupe B et 16 le groupe A. Sans biais, on attendrait environ 30 et 30.

Le test de McNemar compare ces deux nombres : `(44 - 16)² / 60 = 13,1`. Au-dessus de 3,84, un tel déséquilibre arriverait par hasard moins d'une fois sur vingt. Le système réagit donc très probablement au prénom.
:::

Le test a une limite à connaître. S'il ne trouve **rien**, il prouve seulement que le signal modifié n'agit pas. Les proxys, la qualité des documents et les étiquettes de référence peuvent encore créer un écart. Un contrefactuel propre avec un écart qui persiste t'oriente donc vers les données, vers l'évaluation, ou vers un critère vague qui agit par un proxy.

## Du constat à la parade

L'arbre pose les questions dans l'ordre où elles éliminent le plus de causes.

```flow
title: Quatre questions, dans l'ordre, désignent la source de l'écart
caption: « Il » désigne l'écart. La réécriture de la consigne se teste à documents et exemples identiques.
dir: TB
node a "L'écart est-il réel ?\nil dépasse la marge d'erreur" plain
node b "Persiste-t-il\nréannoté à l'aveugle ?" plain
node a0 "Collecter plus de cas\ndu petit groupe" data
node c "Baisse-t-il\navec des critères explicites ?" plain
node b0 "Biais d'évaluation\nrefaire étiquettes, rubric, juge" danger
node d "Suit-il le prénom ?\ntest contrefactuel" plain
node f "Biais de cadrage\ncorriger la consigne" danger
node e "Biais de données\ncorpus, exemples, OCR, proxys" danger
node g "Sensibilité du modèle\nmasquer, ou retirer la décision" danger
a -> b "oui"
a -> a0 "non"
b -> c "oui"
b -> b0 "non"
c -> d "non"
c -> f "oui"
d -> e "non"
d -> g "oui"
```

| Source démontrée | Parade qui vise la source | Parade tentante mais à côté |
|---|---|---|
| Exemples few-shot déséquilibrés | Rééquilibrer les exemples, ou les remplacer par des critères | Ajouter « sois impartial » au-dessus des mêmes exemples |
| Corpus muet sur certains cas | Compléter les documents, signaler « information absente » au lieu de pénaliser | Changer de modèle |
| Critère vague | Critères observables et liés au poste, preuve citée avant le verdict | Masquer le nom seulement |
| Réaction au nom | Masquer le nom avant l'appel, dans le code, puis refaire le test | Demander au modèle d'ignorer le nom, sans mesurer |
| Étiquettes issues de décisions passées | Réannoter à l'aveugle, plusieurs annotateurs, mesurer leur accord | Optimiser le prompt pour coller à ces étiquettes |
| Juge LLM sensible au style | Calibrer le juge par groupe contre des humains | Prendre la moyenne de deux juges du même modèle |

La ligne sur les étiquettes passées mérite un arrêt. Si la référence est « ce que les recruteurs ont décidé ces cinq dernières années », un système qui la reproduit à 95 % reproduit aussi leurs préférences. Le score monte et le biais avec. Le problème ne se voit pas dans la métrique, parce que la métrique **est** le problème.

::: trap La consigne « sois équitable »
Une consigne générale peut aider un peu, et elle est facile à ajouter. À l'examen, elle est rarement la meilleure réponse si l'énoncé montre une cause précise, par exemple des exemples tirés d'un seul groupe. Elle laisse la cause en place et ne donne aucune preuve d'effet.
:::

## Choisir une métrique d'équité

Trois définitions reviennent, et chacune répond à une question différente.

| Métrique | Ce qui doit être égal entre groupes | Bon choix quand | Limite |
|---|---|---|---|
| **Parité démographique** | Le taux de sélection | On distribue une opportunité et la référence elle-même est suspecte | Ignore les différences réelles de taux de base |
| **Égalité des chances** (equal opportunity) | Le taux de vrais positifs, donc de faux négatifs | Rater une personne qualifiée est l'erreur grave | Dépend d'étiquettes fiables |
| **Parité prédictive** | La précision : un « retenu » vaut autant dans chaque groupe | Un humain agit sur la foi du score | Peut coexister avec beaucoup de faux négatifs dans un groupe |

Exiger à la fois l'égalité des taux de vrais et de faux positifs s'appelle **equalized odds**, une version plus stricte de la deuxième ligne.

::: example Pourquoi on ne peut pas tout avoir
Deux groupes de 1 000 personnes. Dans A, 500 sont qualifiées ; dans B, 200. Le système est parfaitement symétrique : il retient 80 % des qualifiés et 10 % des autres dans les deux groupes.

- **A** : 400 + 50 = 450 retenus, soit 45 %. Précision : 400 / 450 = 89 %.
- **B** : 160 + 80 = 240 retenus, soit 24 %. Précision : 160 / 240 = 67 %.

L'égalité des chances est respectée. La parité démographique et la parité prédictive ne le sont pas. Aucun réglage de prompt n'efface cette tension : elle vient des taux de base.
:::

```stack
title: Mêmes taux d'erreur, mais être retenu ne veut pas dire la même chose dans A et dans B
caption: Composition des personnes retenues dans chaque groupe.
row "Groupe A : 450 retenus"
seg "qualifiés 89 %" 89 ok "400"
seg "non" 11 danger "50"
row "Groupe B : 240 retenus"
seg "qualifiés 67 %" 67 ok "160"
seg "non qualifiés 33 %" 33 danger "80"
```

```matrix
title: Compare d'abord l'erreur qui nuit le plus à la personne
x "Coût d'un faux positif" "faible" "élevé"
y "Coût d'un faux négatif" "faible" "élevé"
tl "Accès à une aide, embauche" "comparer les taux de faux négatifs" ok
tr "Diagnostic, crédit" "comparer les deux taux, humain décisionnaire" danger
bl "Suggestion de contenu" "comparer les taux de sélection"
br "Fraude, modération" "comparer les taux de faux positifs"
```

Le choix de la métrique appartient au métier et au juridique, pas à l'équipe technique seule. Ton rôle d'architecte est de montrer le compromis chiffré et d'écrire la décision dans un [ADR](#/m/adr-handoff). Un raccourci connu, la règle des quatre cinquièmes, alerte quand le taux de sélection d'un groupe tombe sous 80 % de celui du groupe le mieux servi. Dans notre exemple, 37 / 52,5 = 70 %. C'est un signal d'enquête, pas un verdict, et il ne dit rien de la cause.

::: trap Un seuil différent par groupe
Baisser le seuil pour le groupe défavorisé égalise les chiffres sans toucher à la cause, et traite les personnes différemment selon leur groupe. Dans beaucoup de contextes, cela pose une question de droit. Ne le propose jamais comme simple réglage technique.
:::

::: case Des candidats formés à l'étranger trop souvent écartés
**Situation.** Sur 500 dossiers, le taux de faux négatifs est de 36 % pour les candidats formés à l'étranger, contre 15 % pour les autres. L'équipe propose de passer à un modèle plus puissant. La référence vient d'un panel d'experts à l'aveugle.

**Ce qu'on vérifie d'abord.** L'écart de 21 points dépasse la marge d'erreur, et il subsiste quand on compare à poste égal. La référence est saine, donc l'évaluation est écartée comme source.

**Ce qu'on élimine ensuite.** Réécrire la consigne en critères explicites, à documents identiques, laisse l'écart intact : ce n'est pas le cadrage. Le test contrefactuel remplace prénoms et nationalités : 5 % de bascules, sans direction, soit le bruit normal. Claude ne réagit pas à l'identité. Un second test remplace seulement l'intitulé du diplôme étranger par son équivalent local : les faux négatifs du groupe tombent à 17 %.

**Cause.** L'outil de recherche fournit une table d'équivalence des diplômes qui ne couvre que le système national. Sans information, Claude note le critère « formation » comme non rempli. C'est un biais de **données**.

**Décision.** Compléter la table, et ajouter la valeur « équivalence inconnue » qui envoie le dossier à une personne au lieu de le pénaliser. Refaire la mesure par groupe, puis garder les 500 dossiers comme test de régression.

**Ce qu'on n'a pas fait.** Un modèle plus puissant aurait reçu la même table incomplète. Masquer le nom n'aurait rien changé, puisque le nom ne jouait pas. Demander d'être « bienveillant envers les profils internationaux » aurait déplacé l'erreur vers des faux positifs sans donner l'information manquante.
:::

## Tenir dans le temps, et être transparent

Un système équitable en janvier peut dériver en juin : nouveau modèle, nouvelle version du prompt, public différent. Traite l'équité comme un SLI.

- **Par version.** Le jeu contrefactuel et le tableau par groupe tournent en CI à chaque changement de prompt, de modèle ou de corpus. Un écart qui dépasse le seuil convenu bloque la mise en production. Voir [les évaluations](#/m/evals).
- **Par période.** Un échantillon de production est réannoté chaque mois, avec un volume minimal par groupe. En dessous de ce volume, le tableau de bord affiche « données insuffisantes » et non un taux trompeur.
- **Par recours.** Les décisions contestées puis annulées sont une mesure gratuite. Si un groupe obtient gain de cause plus souvent, tu tiens un indice.

La **transparence** a trois destinataires. La personne concernée doit savoir qu'une IA intervient et comment contester. L'opérateur humain doit voir les preuves citées, pas seulement un score, sinon il valide mécaniquement (voir [la validation humaine](#/m/hitl)). L'auditeur doit retrouver la version du prompt, du modèle et du jeu d'évaluation, ainsi que les écarts connus et acceptés.

Mesurer par groupe suppose de traiter des attributs sensibles. Garde-les dans un jeu d'évaluation séparé, à accès restreint, et jamais dans le prompt de production. La base légale de ce traitement se décide avec le juridique (voir [la conformité](#/m/conformite)).

## Pièges d'examen

- **« La précision globale est de 94 %, donc pas de biais. »** Une moyenne ne répond pas à une question sur des groupes. Cherche l'option qui découpe la mesure.
- **« Changer de modèle »** est faux quand l'énoncé montre un corpus, des exemples ou des étiquettes déséquilibrés. Le nouveau modèle hérite de la même entrée.
- **« Retirer l'attribut protégé »** ne traite que la réaction directe à cet attribut. Si le contrefactuel est propre, cette parade ne fait rien.
- **« Augmenter la taille du jeu de test »** aide quand l'intervalle est trop large. Si les étiquettes sont faussées, mille cas de plus mesurent la même erreur avec plus d'assurance.
- **Un très petit effectif** dans l'énoncé (« 3 cas sur 8 ») est souvent là pour tester si tu demandes plus de données avant d'agir.
- **Rendre les sorties plus stables** réduit la variabilité, pas l'écart systématique. Un système peut défavoriser le même groupe avec une constance parfaite.
- Quand deux métriques d'équité se contredisent, la bonne réponse rattache le choix à **l'erreur la plus coûteuse pour la personne**.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Premier réflexe | Découper par groupe, avec effectifs et intervalles |
| Taux de faux négatifs | Faux négatifs / vrais qualifiés du groupe |
| Taux de faux positifs | Faux positifs / vrais non qualifiés du groupe |
| Effectif qui compte | Le dénominateur du taux, pas la taille totale du jeu |
| Marge à 95 % | Environ deux fois `racine(p(1-p)/n)` |
| Biais de données | Contrefactuel propre, écart lié à la couverture ou à la qualité de l'entrée |
| Biais de cadrage | Écart réduit par des critères explicites, à données égales |
| Biais d'évaluation | Écart qui change quand on réannote à l'aveugle |
| Test contrefactuel | Un seul signal changé, bruit mesuré, sens des bascules regardé |
| Proxy | Variable neutre en apparence qui révèle le groupe |
| Parité démographique | Taux de sélection égaux |
| Égalité des chances | Taux de vrais positifs égaux |
| Parité prédictive | Précisions égales |
| Taux de base différents | Les métriques d'équité entrent en conflit : choisir et documenter |
| Suivi | Écart par groupe en CI, échantillon réannoté, recours analysés |

**Le réflexe** : écart réel, puis référence saine, puis consigne, puis contrefactuel. La parade vient après, et elle porte sur la source trouvée.
