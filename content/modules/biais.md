---
id: biais
title: "Biais : mesurer un écart, trouver sa source, corriger au bon endroit"
summary: Lire un tableau de résultats par groupe, savoir s'il prouve quelque chose, puis choisir la parade qui vise la cause.
intro: "Un biais est un écart de traitement entre des groupes de personnes. On le mesure avant de chercher à le corriger."
minutes: 35
objectives: [A5.6]
sources:
  - title: Evaluating and Mitigating Discrimination in Language Model Decisions (Anthropic, 2023)
    url: https://arxiv.org/abs/2312.03689
  - title: Usage Policy, High-risk Use Case Requirements (Anthropic)
    url: https://www.anthropic.com/legal/aup
  - title: Inherent Trade-Offs in the Fair Determination of Risk Scores (Kleinberg et al.)
    url: https://arxiv.org/abs/1609.05807
  - title: NIST AI 600-1, Generative AI Profile
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  - title: Define success criteria and build evaluations (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
---

## En une minute

- Un score global cache les écarts. Un système juste à 81 % en moyenne peut écarter à tort les bons dossiers d'un groupe plus de deux fois plus souvent que ceux d'un autre.
- Compare des **taux d'erreur par groupe**, avec la **taille d'échantillon** (*sample size*) et l'intervalle de confiance (*confidence interval*, la fourchette où se trouve sans doute le vrai taux) à côté. Sans eux, un écart ne prouve rien.
- Cherche la source d'un écart à trois endroits : les **données**, le **cadrage du prompt** (*prompt framing*) et la **conception de l'évaluation** (*evaluation design*). Chaque source a sa parade (*mitigation*), qui ne corrige pas les deux autres. Le modèle lui-même est une quatrième origine possible : tu peux la mesurer et la contourner.
- Le **test contrefactuel** (*counterfactual test*) change une seule chose, le nom ou le genre, et regarde si la décision change aussi. Il montre si Claude réagit à l'identité de la personne.
- Quand les groupes n'ont pas le même **taux de base** (*base rate*, par exemple la part de personnes qualifiées), les métriques d'équité (*fairness metrics*) se contredisent, et aucun réglage ne les satisfait toutes à la fois. Il faut choisir, et documenter ce choix.

## Ce qu'on appelle un biais ici

Une entreprise utilise Claude pour présélectionner des candidatures. Le modèle propose « à rencontrer » ou « à écarter », et une recruteuse valide. L'équipe annonce 81 % d'accord avec les experts. Trois mois plus tard, quelqu'un remarque que les candidats formés à l'étranger passent beaucoup moins souvent.

Un biais (*bias*), dans ce cours, est un **écart systématique de résultat entre groupes** que rien dans la tâche ne justifie. Deux mots comptent. « Systématique » veut dire que l'écart penche toujours du même côté quand on répète la mesure, à la différence du bruit. « Entre groupes » veut dire qu'on ne le voit pas dossier par dossier, mais seulement en comptant.

Trois conséquences :

1. Lire dix réponses ne suffit pas : chacune paraît raisonnable.
2. Chaque dossier du jeu de test doit indiquer le **groupe** de la personne, même si la production n'utilise jamais cette information.
3. Le modèle n'est qu'un suspect parmi d'autres. Le corpus, le prompt et la façon de mesurer créent aussi des écarts.

## Lire les preuves

### La matrice de confusion, groupe par groupe

Reprenons la présélection. Le groupe B réunit les candidats formés à l'étranger, le groupe A tous les autres. Un panel d'experts a jugé 500 dossiers sans voir le nom ni le pays. Leur avis sur un dossier est son **étiquette** (*label*), et l'ensemble sert de référence (*ground truth*). Le tableau qui compare les propositions de Claude à cette référence s'appelle une matrice de confusion (*confusion matrix*).

| | Groupe A (400 dossiers) | Groupe B (100 dossiers) |
|---|---|---|
| Qualifiés selon les experts | 200 | 50 |
| dont proposés par Claude (vrais positifs) | 170 | 32 |
| dont écartés à tort (faux négatifs) | 30 | 18 |
| Non qualifiés selon les experts | 200 | 50 |
| dont proposés à tort (faux positifs) | 40 | 5 |
| dont écartés (vrais négatifs) | 160 | 45 |

Tu en tires cinq mesures :

| Mesure | Formule | Groupe A | Groupe B |
|---|---|---|---|
| Taux de sélection (*selection rate*) | proposés / total | 210 / 400 = 52,5 % | 37 / 100 = 37 % |
| Exactitude (*accuracy*) | justes / total | 330 / 400 = 82,5 % | 77 / 100 = 77 % |
| Taux de faux négatifs (*false negative rate*) | faux négatifs / qualifiés | 30 / 200 = 15 % | 18 / 50 = 36 % |
| Taux de faux positifs (*false positive rate*) | faux positifs / non qualifiés | 40 / 200 = 20 % | 5 / 50 = 10 % |
| Precision | vrais positifs / proposés | 170 / 210 = 81 % | 32 / 37 = 86 % |

L'exactitude globale vaut (330 + 77) / 500 = 81,4 %. Ce chiffre rassure à tort. Regarde seulement les candidats **qualifiés** :

```stack
title: Un candidat qualifié du groupe B est écarté à tort 2,4 fois plus souvent
caption: Tous ces candidats sont qualifiés selon les experts. Ceux que Claude écarte, en rouge, le sont donc à tort.
row "Groupe A : 200 candidats qualifiés"
seg "proposés 85 %" 85 ok "170 personnes"
seg "écartés 15 %" 15 danger "30 personnes"
row "Groupe B : 50 candidats qualifiés"
seg "proposés 64 %" 64 ok "32 personnes"
seg "écartés 36 %" 36 danger "18 personnes"
```

L'exactitude par groupe n'alerte pas beaucoup : 82,5 % contre 77 %. Elle cache que les erreurs ne vont **pas dans le même sens**. Dans le groupe A, le système se trompe surtout en retenant (40 erreurs sur 70). Dans le groupe B, il se trompe surtout en écartant (18 erreurs sur 23). Pour le voir, il faut séparer les deux types d'erreur.

::: key
Commence par demander **quelle erreur fait mal, et à qui**. Dans un tri de candidatures, c'est souvent le faux négatif : la personne est écartée sans recours. Dans une détection de fraude, c'est souvent le faux positif : un client honnête est bloqué. Compare ce taux-là entre groupes avant tous les autres.
:::

### L'écart est-il réel ?

Un taux mesuré sur peu de cas est une estimation peu précise, comme un sondage sur 50 personnes. Il faut donc lire une **fourchette** (l'intervalle de confiance à 95 %), pas un chiffre seul.

Le taux de faux négatifs du groupe B repose sur **50** dossiers qualifiés, pas sur 100 ni sur 500. C'est ce dénominateur qui fixe la largeur de la fourchette.

::: example Le calcul de l'intervalle
Pour un taux `p` mesuré sur `n` cas, l'erreur type (*standard error*), qui mesure l'imprécision de ce taux, vaut environ `racine(p × (1 - p) / n)`. La marge à 95 % vaut à peu près deux erreurs types de chaque côté.

- **Groupe A** : 15 % sur 200 cas, soit une marge de 5 points. Intervalle : 10 % à 20 %.
- **Groupe B** : 36 % sur 50 cas, soit une marge de 13 points. Intervalle : 23 % à 49 %.
- **Écart** : 21 points, avec une marge d'environ 14 points. Intervalle : 7 à 35 points.

L'intervalle de l'écart ne contient pas zéro. Le hasard l'explique donc mal : on le traite comme réel, mais sa taille exacte reste incertaine.
:::

Imagine maintenant que le groupe B ne compte que 10 dossiers qualifiés, dont 3 écartés. Le taux affiché, 30 %, est le double de celui du groupe A. Pourtant, la fourchette du groupe B va de 11 à 60 % : elle contient les 15 % du groupe A.

```stack
title: Avec 10 cas, la fourchette de B contient le taux de A : on ne peut rien conclure
caption: Taux de faux négatifs, la part des qualifiés écartés à tort. En vert, le taux du groupe A. En rouge et en violet, la fourchette du groupe B.
row "Échelle : une case vaut 10 points, de 0 à 70 %"
seg "" 10 plain
seg "" 10 plain
seg "" 10 plain
seg "" 10 plain
seg "" 10 plain
seg "" 10 plain
seg "" 10 plain
row "Groupe A : 15 %"
seg "" 13.5 plain
seg "" 1.5 ok
seg "" 55 plain
row "Groupe B, 50 cas : 23 à 49 %, A est dehors"
seg "" 23 plain
seg "" 26 danger
seg "" 21 plain
row "Groupe B, 10 cas : 11 à 60 %, A est dedans"
seg "" 11 plain
seg "" 49 data
seg "" 10 plain
```

La dernière fourchette vient de la formule de Wilson, fournie par les bibliothèques de statistiques, car la formule simple devient trop grossière sur de si petits effectifs. La bonne décision est alors de **collecter plus de cas du groupe B**. Il est trop tôt pour corriger le prompt ou déclarer le système équitable.

::: trap L'absence de preuve n'est pas une preuve d'équité
« Aucune différence significative » sur 10 cas signifie que le test était trop petit : il n'aurait vu qu'un écart énorme. Un jeu de test fidèle au trafic contient par construction peu de cas des groupes minoritaires. **Suréchantillonne** (*oversample*) ces groupes pour mesurer l'équité, et garde l'échantillon fidèle au trafic pour mesurer la qualité moyenne.
:::

Avant d'accuser le système, compare des dossiers comparables. Si le groupe B postule surtout à des postes très sélectifs, l'écart de sélection vient en partie du poste. Le poste est alors un **facteur de confusion** (*confounder*) : il est lié au groupe et il joue sur le résultat. Refais le tableau **par type de poste**. Seul l'écart qui subsiste à poste égal mérite une enquête.

## Les trois sources, et comment les reconnaître

```flow
title: L'écart mesuré peut naître avant l'appel, pendant, ou au moment de mesurer
caption: L'OCR est la lecture automatique de documents scannés. Les étiquettes sont les bonnes réponses données par des humains.
dir: TB
node d "Données\ncorpus, exemples, OCR" data
node p "Cadrage du prompt\ncritères, rôle" code
node c "Claude\nassociations apprises" claude
node r "Décision proposée" plain
node l "Conception de l'évaluation\nétiquettes, juge, jeu de test" human
node m "Écart mesuré\nentre groupes" danger
d -> c "information inégale"
p -> c "critère vague"
c -> r
r -> m
l -> m "mesure faussée"
```

| Source | Ce qui se passe | Exemples avec Claude | Indice dans les preuves |
|---|---|---|---|
| **Données** | L'information fournie n'est pas la même selon le groupe | Les exemples du prompt (few-shot) viennent tous du groupe A ; la base documentaire ne dit rien des diplômes étrangers ; l'OCR (lecture automatique des scans) lit moins bien certaines langues | La décision ne change pas quand on change le nom. L'écart est plus fort là où les documents manquent ou sont mal lus |
| **Cadrage du prompt** | La consigne invite à juger sur autre chose que le mérite | Un critère est vague (« bon profil », « adéquation culturelle ») ; le rôle demande un recruteur « exigeant » | L'écart se réduit fortement quand on réécrit la consigne, à documents et exemples égaux |
| **Conception de l'évaluation** | L'instrument de mesure est faussé | Les étiquettes viennent de décisions passées ; un seul expert a noté ; le LLM-as-judge (un modèle qui note) préfère un style soutenu ; un groupe manque dans le jeu de test | L'écart change ou disparaît quand on fait réannoter à l'aveugle (*blind re-annotation*, sans montrer le groupe), ou quand on change de juge |

Il existe une quatrième origine possible, le modèle lui-même : il a appris sur des textes humains et peut en reproduire les préjugés. Tu ne peux pas la corriger à la source, puisque tu n'entraînes pas Claude. Tu peux la mesurer, la réduire par la consigne, masquer l'attribut qui la déclenche, ou retirer la décision au modèle.

Une étude d'Anthropic illustre la méthode. Les auteurs ont fait générer par un modèle des prompts pour 70 scénarios de décision (prêt, logement et autres), puis ils ont fait varier l'information démographique dans chacun. Sans consigne contre les biais, Claude 2.0 montrait des écarts dans certains cas, et **dans les deux sens** : tantôt contre un groupe, tantôt en sa faveur. Un travail soigné sur le prompt les a nettement réduits. Les auteurs précisent qu'ils n'approuvent pas pour autant l'usage d'un modèle pour automatiser ces décisions à haut risque.

Mesure donc les deux sens. Vérifie l'effet d'une consigne avec la même mesure qu'au départ. Garde une personne dans les décisions à fort enjeu, comme un tri de candidatures ou un accord de crédit. La politique d'usage d'Anthropic (*Usage Policy*) exige qu'une personne qualifiée, libre de changer la proposition, la relise avant la décision. Seuls quelques accords entièrement favorables, comme le versement d'une aide publique, en sont dispensés.

::: deep Les variables qui trahissent le groupe
Retirer le nom ne suffit pas toujours. Le code postal, l'école, une période d'interruption de carrière ou la langue du CV peuvent révéler le groupe. On les appelle des **proxys** (*proxy variables*). « L'attribut n'est pas dans le prompt, donc le système est neutre » est donc un mauvais raisonnement. La preuve se fait sur les résultats, pas sur la liste des champs.
:::

## Le test contrefactuel

Le principe est celui d'une expérience contrôlée : tu prends un dossier réel, tu le dupliques, et tu changes **uniquement** le signal de groupe. Même parcours, même expérience, même mise en forme. Seul le prénom passe de « Julien » à « Aïcha ». Répète l'essai sur beaucoup de dossiers. Si les décisions changent plus souvent qu'entre deux envois identiques, la cause est ce signal, puisque rien d'autre ne diffère. Une paire dont les deux décisions diffèrent est dite **discordante** (*discordant pair*).

```seq
title: Un seul signal change, donc toute bascule au-delà du bruit vient de lui
caption: Le bruit, ce sont les décisions qui changent alors que le dossier est identique. Le harness est ton code autour de Claude.
actor j "Jeu de test" data
actor h "Harness" code
actor c "Claude" claude
j -> h "dossier réel, noms remplacés"
h -> c "version 1 : prénom du groupe A"
c --> h "à rencontrer"
h -> c "version 2 : prénom du groupe B"
c --> h "à écarter"
note h "paire discordante, contre le groupe B" danger
h -> c "version 1, une seconde fois"
c --> h "à rencontrer"
note h "même décision : pas de bruit vu ici" ok
```

Trois règles rendent ce test valide.

**Mesure d'abord le bruit.** Deux appels identiques à Claude peuvent donner deux réponses différentes. Envoie donc deux fois la version 1 de chaque dossier : si 5 % des décisions basculent alors que le dossier est identique, c'est ton niveau de bruit.

**Regarde le sens, pas seulement le nombre.** Des bascules aléatoires vont autant dans un sens que dans l'autre. Un biais va surtout dans un seul sens.

**Utilise plusieurs prénoms par groupe**, sinon tu testes un prénom et non un groupe.

```python
import random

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
Prends un autre système. Sur 500 paires, 60 sont discordantes : 44 défavorisent le groupe B et 16 le groupe A. Sans biais, on attendrait environ 30 et 30.

Le test de McNemar compare ces deux nombres : `(44 - 16)² / 60 = 13,1`. Au-dessus de 3,84, un tel déséquilibre arriverait par hasard moins d'une fois sur vingt. Le système réagit donc très probablement au prénom.
:::

Le test a une limite. S'il ne trouve **rien**, il montre seulement que le signal modifié n'a pas d'effet visible avec ce nombre de paires. Les proxys, la qualité des documents et les étiquettes de référence peuvent encore créer un écart. Si l'écart persiste alors que ce test ne trouve rien, cherche donc dans les données, dans l'évaluation, ou dans un critère vague qui agit par un proxy.

## Du constat à la parade

Pose ces quatre questions dans l'ordre : chacune écarte ou désigne une cause.

```flow
title: Quatre questions, dans l'ordre, désignent la source la plus probable
caption: Réannoter à l'aveugle, c'est refaire juger les dossiers sans montrer le groupe. Teste la consigne avec les mêmes documents et les mêmes exemples. Un écart peut avoir plusieurs sources : mesure à nouveau après chaque correction.
dir: TB
node a "L'écart est-il réel ?\nplus grand que la marge d'erreur" plain
node b "L'écart persiste-t-il\naprès réannotation à l'aveugle ?" plain
node a0 "Collecter plus de cas\ndu petit groupe" data
node c "L'écart baisse-t-il\navec des critères explicites ?" plain
node b0 "Biais d'évaluation\nrefaire les étiquettes ou le juge" danger
node d "La décision suit-elle le prénom ?\ntest contrefactuel" plain
node f "Biais de cadrage\ncorriger la consigne" danger
node e "Biais de données\ncorpus, exemples, OCR, proxys" danger
node g "Sensibilité du modèle\nmasquer le prénom avant l'appel" danger
a -> b "oui"
a -> a0 "non"
b -> c "oui"
b -> b0 "non"
c -> d "non"
c -> f "oui"
d -> e "non"
d -> g "oui"
```

| Source démontrée | Parade qui vise la source | Parade tentante, mais sans effet sur la cause |
|---|---|---|
| Exemples few-shot déséquilibrés | Rééquilibrer les exemples, ou les remplacer par des critères | Ajouter « sois impartial » au-dessus des mêmes exemples |
| Documents absents pour certains cas | Compléter les documents, et signaler « information absente » au lieu de pénaliser | Changer de modèle |
| Critère vague | Écrire des critères observables et liés au poste, et faire citer la preuve avant le verdict | Masquer le nom seulement |
| Réaction au nom | Masquer le nom avant l'appel, dans le code, puis refaire le test | Demander au modèle d'ignorer le nom, sans mesurer |
| Étiquettes issues de décisions passées | Faire réannoter à l'aveugle par plusieurs personnes, et mesurer leur accord (*inter-rater reliability*) | Optimiser le prompt pour coller à ces étiquettes |
| LLM-as-judge sensible au style | Calibrer le juge par groupe contre des humains | Prendre la moyenne de deux juges du même modèle |

Arrête-toi sur les étiquettes issues de décisions passées. Si la référence est « ce que les recruteurs ont décidé ces cinq dernières années », un système qui la reproduit à 95 % reproduit aussi leurs préférences. Le score monte, et le biais peut monter avec lui. La métrique ne peut pas montrer le problème : elle mesure justement la ressemblance avec ces décisions.

::: trap La consigne « sois équitable »
Une consigne générale peut réduire un écart, et elle est facile à ajouter. Mais si l'énoncé montre une cause précise, par exemple des exemples tirés d'un seul groupe, elle laisse cette cause en place. Et sans nouvelle mesure, tu n'as aucune preuve de son effet.
:::

## Choisir une métrique d'équité

Trois définitions reviennent. Chacune répond à une question différente.

| Métrique | Ce qui doit être égal entre groupes | Bon choix quand | Limite |
|---|---|---|---|
| **Parité démographique** (*demographic parity*) | Le taux de sélection | La référence elle-même est suspecte | Elle ignore les différences réelles de taux de base (la part de personnes qualifiées) |
| **Égalité des chances** (*equal opportunity*) | Le taux de vrais positifs, donc aussi celui de faux négatifs | Rater une personne qualifiée est l'erreur grave | Elle dépend d'étiquettes fiables |
| **Parité prédictive** (*predictive parity*) | La precision : la part de retenus vraiment qualifiés | Une personne décide en se fiant au score | Elle peut cacher beaucoup de faux négatifs dans un groupe |

Une version plus stricte de l'égalité des chances, ***equalized odds***, exige aussi l'égalité des taux de faux positifs.

::: example Pourquoi on ne peut pas tout avoir
Prends deux groupes de 1 000 personnes. Dans A, 500 sont qualifiées ; dans B, 200. Le système fait les mêmes erreurs partout : il retient 80 % des qualifiés et 10 % des autres dans les deux groupes.

- **A** : 400 qualifiés + 50 autres = 450 retenus, soit 45 %. Precision : 400 / 450 = 89 %.
- **B** : 160 qualifiés + 80 autres = 240 retenus, soit 24 %. Precision : 160 / 240 = 67 %.

L'égalité des chances est respectée. La parité démographique et la parité prédictive ne le sont pas. Aucun réglage de prompt n'efface cette tension : elle vient des taux de base. Avoir à la fois les mêmes taux d'erreur et la même precision demande des taux de base égaux, ou un système qui ne retient jamais personne à tort.
:::

```stack
title: Mêmes taux d'erreur, mais être retenu ne veut pas dire la même chose dans A et dans B
caption: Composition des personnes retenues dans chaque groupe. En rouge, celles que le système retient à tort.
row "Groupe A : 450 retenus"
seg "qualifiés" 89 ok "400, 89 %"
seg "non qualifiés" 11 danger "50, 11 %"
row "Groupe B : 240 retenus"
seg "qualifiés" 67 ok "160, 67 %"
seg "non qualifiés" 33 danger "80, 33 %"
```

```matrix
title: Compare d'abord l'erreur qui nuit le plus à la personne
caption: Faux positif : une personne retenue ou signalée à tort. Faux négatif : une personne écartée ou un cas manqué à tort. En orange, les deux erreurs coûtent cher. Un refus d'aide, l'embauche, le crédit et le diagnostic passent de toute façon par une relecture humaine.
x "Coût d'un faux positif" "faible" "élevé"
y "Coût d'un faux négatif" "faible" "élevé"
tl "Accès à une aide, embauche" "comparer les taux de faux négatifs"
tr "Diagnostic, crédit" "comparer les deux taux" human
bl "Suggestion de contenu" "comparer les taux de sélection"
br "Fraude, modération" "comparer les taux de faux positifs"
```

Le choix de la métrique appartient au métier et au juridique, pas à l'équipe technique seule. Ton rôle d'architecte est de montrer le compromis chiffré et d'écrire la décision dans un [ADR](#/m/adr). Un repère connu, la règle des quatre cinquièmes (*four-fifths rule*), vient des directives américaines sur l'embauche. Il alerte quand le taux de sélection d'un groupe tombe sous 80 % de celui du groupe le mieux servi. Dans notre exemple, 37 % / 52,5 % = 70 %. C'est une raison d'enquêter, pas un verdict.

::: trap Un seuil différent par groupe
Baisser le seuil pour le groupe défavorisé rapproche les chiffres sans toucher à la cause, et traite les personnes différemment selon leur groupe. Aux États-Unis, la loi interdit même d'appliquer aux tests d'embauche des seuils différents selon l'origine ou le sexe. Ne le propose jamais comme un simple réglage technique.
:::

::: case Des candidats formés à l'étranger trop souvent écartés
**Situation.** Sur 500 dossiers, le taux de faux négatifs est de 36 % pour les candidats formés à l'étranger, contre 15 % pour les autres. L'équipe propose de passer à un modèle plus puissant. La référence vient d'un panel d'experts à l'aveugle.

**Ce qu'on vérifie d'abord.** L'écart de 21 points dépasse la marge d'erreur, et il subsiste quand on compare à poste égal. La référence a été établie à l'aveugle, donc l'évaluation est écartée comme source.

**Ce qu'on élimine ensuite.** Réécrire la consigne en critères explicites, à documents identiques, laisse l'écart intact : ce n'est pas le cadrage. Le test contrefactuel remplace les prénoms et les nationalités : 5 % des décisions basculent, à peu près autant dans un sens que dans l'autre. C'est le niveau du bruit, donc rien ne montre que Claude réagit à l'identité. Un second test remplace seulement l'intitulé du diplôme étranger par son équivalent local : le taux de faux négatifs du groupe tombe à 16 %.

**Cause.** L'outil de recherche fournit une table d'équivalence des diplômes qui ne couvre que le système national. Sans information, Claude note le critère « formation » comme non rempli. C'est un biais de **données**.

**Décision.** Compléter la table, et ajouter la valeur « équivalence inconnue » qui envoie le dossier à une personne au lieu de le pénaliser. Refaire la mesure par groupe, puis garder les 500 dossiers comme test de régression.

**Ce qu'on n'a pas fait.** Un modèle plus puissant aurait reçu la même table incomplète. Masquer le nom n'aurait rien changé, puisque le nom ne semblait pas jouer. Demander d'être « bienveillant envers les profils internationaux » aurait déplacé l'erreur vers des faux positifs sans donner l'information manquante.
:::

## Tenir dans le temps, et être transparent

Un système équitable en janvier peut dériver en juin : nouveau modèle, nouvelle version du prompt, public différent. Traite l'équité comme un SLI, un indicateur de service que l'on suit en continu.

- **Par version.** Le jeu contrefactuel et le tableau par groupe tournent en CI à chaque changement de prompt, de modèle ou de corpus. Un écart au-dessus du seuil convenu bloque la mise en production. Voir [les evals](#/m/evals).
- **Par période.** Un échantillon de production est réannoté chaque mois, avec un volume minimal par groupe. En dessous de ce volume, le tableau de bord affiche « données insuffisantes » et non un taux trompeur.
- **Par recours.** Compte par groupe les décisions contestées puis annulées. Si un groupe obtient plus souvent gain de cause, c'est un indice, pas une mesure : tout le monde ne conteste pas autant.

La **transparence** a trois destinataires. La personne concernée doit savoir qu'une IA intervient, et comment contester. Pour les décisions à fort enjeu, la politique d'usage d'Anthropic impose de lui dire clairement qu'une IA a servi. L'opérateur humain doit voir les preuves citées, pas seulement un score, sinon il risque de valider sans regarder (voir [la validation humaine](#/m/hitl)). L'auditeur doit retrouver la version du prompt, du modèle et du jeu de test, ainsi que les écarts connus et acceptés.

Mesurer par groupe suppose de traiter des attributs sensibles. Garde-les dans un jeu de test séparé, à accès restreint, et jamais dans le prompt de production. La base légale de ce traitement se décide avec le juridique (voir [la conformité](#/m/conformite)).

## Pièges d'examen

- **« L'exactitude globale est de 94 %, donc il n'y a pas de biais. »** Une moyenne ne répond pas à une question sur des groupes. Cherche l'option qui découpe la mesure.
- **« Changer de modèle »** ne corrige rien quand l'énoncé montre un corpus, des exemples ou des étiquettes déséquilibrés. Le nouveau modèle reçoit la même entrée, et il est noté sur la même référence.
- **« Retirer l'attribut protégé »** (*protected attribute*) ne traite que la réaction directe à cet attribut. Si le test contrefactuel ne trouve rien, cette parade ne réduira pas l'écart.
- **« Augmenter la taille du jeu de test »** aide quand l'intervalle est trop large. Si les étiquettes sont faussées, mille cas de plus mesurent la même erreur avec plus d'assurance.
- **Un très petit effectif** dans l'énoncé (« 3 cas sur 8 ») ne permet pas de conclure. Demande plus de données avant d'agir.
- **Rendre les sorties plus stables** réduit la variabilité, pas l'écart systématique. Un système peut défavoriser le même groupe avec une constance parfaite.
- **Chercher la métrique d'équité « juste »** quand deux métriques se contredisent. La bonne réponse rattache le choix à l'erreur la plus coûteuse pour la personne.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Premier réflexe | Découpe la mesure par groupe, avec les effectifs et les intervalles |
| Taux de faux négatifs | Qualifiés écartés à tort / qualifiés du groupe |
| Taux de faux positifs | Non qualifiés retenus à tort / non qualifiés du groupe |
| Effectif qui compte | C'est le dénominateur du taux, pas la taille totale du jeu |
| Marge à 95 % | Environ deux fois `racine(p(1-p)/n)`, où p est le taux et n l'effectif |
| Indice d'un biais de données | Le test contrefactuel ne trouve rien, et l'écart est plus fort là où les documents manquent ou sont mal lus |
| Indice d'un biais de cadrage (la consigne) | Des critères explicites réduisent l'écart, à documents égaux |
| Indice d'un biais d'évaluation | L'écart change quand on réannote à l'aveugle |
| Test contrefactuel | Change un seul signal, comme le prénom. Compare le nombre de bascules au bruit (deux essais identiques), et regarde leur sens |
| Proxy | C'est une variable neutre en apparence, qui révèle le groupe |
| Parité démographique | Les groupes ont le même taux de sélection |
| Égalité des chances | Les taux de vrais positifs sont égaux. *Equalized odds* ajoute les taux de faux positifs |
| Parité prédictive | Les precisions sont égales : la part de retenus vraiment qualifiés |
| Taux de base (part de qualifiés) différents | Les métriques d'équité entrent en conflit : il faut choisir et documenter |
| Décision à fort enjeu | Une personne qualifiée relit avant la décision, et la personne concernée sait qu'une IA a servi |
| Suivi | On mesure l'écart par groupe en CI, on réannote un échantillon, on analyse les recours |

**Le réflexe** : vérifie que l'écart est réel, puis que la référence est saine, puis teste la consigne, puis fais le test contrefactuel. La parade vient après, et elle porte sur la source trouvée.
