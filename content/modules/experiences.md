---
id: experiences
title: Comparer deux configurations sans se tromper
summary: Séparer un vrai progrès du bruit avec assez de cas et d'essais, puis vérifier en ligne sur du trafic réel.
intro: "Deux versions n'obtiennent jamais exactement le même score. Il faut savoir si l'écart vient d'un vrai progrès ou du hasard."
minutes: 50
objectives: [A4.4, D5.3]
sources:
  - title: A statistical approach to model evaluations (Anthropic)
    url: https://www.anthropic.com/research/statistical-approach-to-model-evals
  - title: Adding Error Bars to Evals (Miller, 2024)
    url: https://arxiv.org/abs/2411.00640
  - title: Demystifying evals for AI agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
  - title: Harnessing the Power of Interleaving and Counterfactual Evaluation for Airbnb Search Ranking (2025)
    url: https://arxiv.org/abs/2508.00751
  - title: "Patterns of trustworthy experimentation: during-experiment stage (Microsoft Research)"
    url: https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/
---

## En une minute

- Deux lancements de la **même** configuration peuvent donner deux scores différents : c'est le **bruit** (*noise*). Un écart entre deux versions n'a de sens que comparé à ce bruit.
- Fais passer **les mêmes cas** aux deux configurations et analyse les différences cas par cas. C'est la **comparaison appariée** (*paired comparison*).
- Fixe l'écart qui changerait ta décision **avant** de lancer, puis calcule le nombre de cas. Diviser l'écart par deux demande **quatre fois** plus de cas.
- À budget fixe, cherche d'où vient le bruit. Si les cas diffèrent beaucoup entre eux, prends plus de cas. Si la **même** entrée réussit puis échoue, fais plus d'essais par cas.
- Hors ligne (*offline*), tu apprends quelle version réussit le mieux ton lot de cas. En ligne (*online*), tu apprends ce qu'elle change pour les utilisateurs. Le **shadow mode** ne leur montre rien, le **canary** limite les dégâts, l'**A/B test** mesure l'effet.

## 85 contre 80 ne dit encore rien

Tu testes un nouveau prompt sur 100 **cas**, c'est-à-dire 100 demandes dont tu sais juger la réponse. L'ancien prompt en réussit 80, le nouveau 85. Faut-il livrer ?

Relance l'ancien prompt sans rien changer : tu obtiendras peut-être 77, puis 83. Trois sources de variation se superposent.

- **Le tirage des cas.** Un autre lot de 100 cas donnerait un autre score.
- **L'essai** (*trial*), c'est-à-dire une exécution d'un cas. Rejoue le même cas : Claude peut donner une autre sortie, et un agent prendre un autre chemin.
- **Le grader.** Un LLM-as-judge ne donne pas toujours la même note à la même réponse.

Pense à un sondage : interroger 100 personnes donne une fourchette, pas la vérité. Un score d'eval aussi. Cette fourchette s'appelle l'**intervalle de confiance** (*confidence interval*) **à 95 %** : construite ainsi, elle contient le vrai score environ 95 fois sur 100. Sa demi-largeur s'appelle la **marge** (*margin of error*). Pour des cas notés « réussi » ou « raté », elle vaut environ `1,96 × racine(p × (1 − p) / n)`, où p est le score et n le nombre de cas. Le 1,96 correspond au niveau de 95 %.

Avec p = 0,80 et n = 100, la marge vaut 7,8 points. Sur 20 cas, elle monterait à 17,5 points. Cette formule devient fausse avec très peu de cas, ou quand le score s'approche de 0 ou de 100 %.

```stack
title: Les deux fourchettes se chevauchent : l'écart de 5 points peut n'être que du bruit
caption: Sur 100 cas. L'axe va de 60 % à 100 % de réussite. En couleur, l'intervalle de confiance à 95 % : les valeurs plausibles du vrai score.
row "Ancien prompt : 80 % mesurés"
seg "" 12 plain
seg "plausible : de 72 à 88 %" 16 data
seg "" 12 plain
row "Nouveau prompt : 85 % mesurés"
seg "" 18 plain
seg "plausible : de 78 à 92 %" 14 claude
seg "" 8 plain
```

Ce chevauchement est une alerte, pas un verdict. Pour conclure, il faut l'intervalle de l'**écart** lui-même : il se calcule plus bas, avec la comparaison appariée.

::: key
Un score sans intervalle est une anecdote. Écris « 80 %, ± 8 points, sur 100 cas », pas « 80 % » tout court.
:::

## Une expérience propre

```flow
title: Fixe la métrique, l'écart utile et le nombre de cas avant de lancer
caption: A et B sont les deux versions comparées. L'écart utile est le plus petit écart qui changerait ta décision. Ce schéma cherche un gain. Prouver « pas pire » suit une autre règle, donnée plus bas.
dir: TB
node h "Décision à prendre\nmétrique, écart utile" human
node n "Calcul\nnombre de cas et d'essais" code
node r "Exécution\nmêmes cas pour A et B" claude
node a "Analyse\nécart et intervalle" data
node c "Confirmation\nsur un lot jamais utilisé pour régler" ok
node x "Ne lance pas encore\nrevois l'écart ou la métrique" danger
node z "Ne conclus pas" danger
h -> n
n -> x "trop cher"
n -> r "budget suffisant"
r -> a
a -> z "l'intervalle contient zéro"
a -> c "l'intervalle exclut zéro"
```

- **Une seule différence.** Si tu changes le prompt **et** l'effort, tu ne sauras pas lequel a agi. Pour tester les deux, prévois quatre **bras** (*arms*, les versions comparées) : l'ancien et le nouveau prompt, chacun avec l'ancien et le nouvel effort.
- **Une métrique principale** (*primary metric*)**.** Les autres servent de guardrails, des limites à ne pas franchir : coût, latence, refusal. Sur dix métriques, l'une peut monter par simple hasard.
- **Des conditions égales.** Garde le même harness, la même version du juge et la même période. Intercale les essais de A et de B au lieu de lancer A le matin et B le soir.
- **Un prompt cache comparable.** Si A tourne avec un cache déjà rempli et B avec un cache vide, une part de l'écart de latence et de coût vient de l'ordre de passage.
- **Des essais isolés** (*isolated trials*)**.** Avant chaque essai, remets à neuf la base de données, les fichiers, la mémoire de l'agent et les réponses d'outils gardées en cache.

Un état partagé entre les essais (*shared state*) fait deux dégâts. D'abord, l'essai 2 réussit ou échoue à cause de ce que l'essai 1 a laissé : la réservation est déjà déplacée, ou l'historique Git contient la solution. Ensuite, une ressource commune qui s'épuise, comme la mémoire vive ou un quota, fait échouer plusieurs essais ensemble. Ces essais ne sont plus indépendants, donc l'intervalle de confiance calculé est faux. Un contrôle simple : rejoue les cas dans un autre ordre. Le score ne doit pas bouger au-delà du bruit.

## La comparaison appariée

Comparer deux moyennes calculées à part gaspille de l'information. Certains cas sont faciles pour les deux versions, d'autres impossibles. Si A et B passent les mêmes cas, la difficulté commune aux deux s'annule quand on fait la différence, cas par cas.

Reprenons les 100 cas en regardant qui réussit quoi.

```matrix
title: Seuls les 15 cas où A et B divergent renseignent sur l'écart
caption: Chaque nombre compte des cas, sur 100. A est l'ancien prompt, B le nouveau.
x "B, le nouveau" "échoue" "réussit"
y "A, l'ancien" "échoue" "réussit"
tl "5 : B recule" "A réussissait, B échoue." danger
tr "75 : aucun signal" "Les deux réussissent."
bl "10 : aucun signal" "Les deux échouent."
br "10 : B progresse" "A échouait, B réussit." ok
```

Les cas où A et B divergent s'appellent les cas **discordants** (*discordant pairs*). Ici, B en gagne 10 et en perd 5.

- **Écart** : (10 − 5) / 100 = 5 points.
- **Erreur type** (*standard error*), c'est-à-dire la taille typique d'un écart dû au seul hasard : `racine(15/100² − 5²/100³)` = 0,038, soit 3,8 points. Le 15 compte les cas discordants, le 5 est l'écart en nombre de cas.
- **Intervalle à 95 %** : 5 ± 1,96 × 3,8, donc de **−2,5 à +12,5** points.

L'intervalle contient zéro : B pourrait être meilleur, égal ou un peu moins bon. Avec les mêmes proportions sur 500 cas (50 gagnés contre 25 perdus), l'intervalle va de +1,6 à +8,4. Là, tu peux conclure.

```stack
title: Un intervalle qui contient zéro ne permet pas de conclure
caption: L'axe va de −4 à +14 points d'écart (B moins A). En rouge, B serait pire que A. En pointillé, les valeurs peu plausibles.
row "100 cas, de −2,5 à +12,5 : on ne sait pas"
seg "" 1.5 plain
mark "−2,5"
seg "" 2.5 danger
mark "0"
seg "B meilleur" 12.5 ok
mark "+12,5"
seg "" 1.5 plain
row "500 cas, de +1,6 à +8,4 : B est meilleur"
seg "" 4 plain
mark "0"
seg "" 1.6 plain
mark "+1,6"
seg "B meilleur" 6.8 ok
mark "+8,4"
seg "" 5.6 plain
```

::: trap « Pas significatif » ne veut pas dire « équivalent »
« Significatif » (*statistically significant*) veut dire que l'intervalle de l'écart exclut zéro. Avec ces 100 cas, ton test avait environ une chance sur quatre de détecter un écart réel de 5 points. S'il n'en voit pas, cela ne prouve pas que les deux versions se valent. Pour prouver qu'un modèle moins cher « ne fait pas pire », fixe une **marge de non-infériorité** (*non-inferiority margin*) : la perte que le métier accepte, par exemple 2 points. Vérifie ensuite que **tout** l'intervalle reste au-dessus de −2 points.
:::

```stack
title: Pour prouver « pas pire », le bas de l'intervalle doit rester au-dessus de la marge
caption: Écart de réussite du modèle moins cher face au modèle actuel, sur un axe de −4 à +6 points. Le trait est la marge : le métier accepte de perdre 2 points. En rouge, une perte refusée. En pointillé, les valeurs peu plausibles.
row "De −1 à +3 : non-infériorité démontrée"
seg "" 20 plain
mark "marge −2"
seg "" 10 plain
seg "pire" 10 data "toléré"
seg "meilleur" 30 ok
seg "" 30 plain
row "De −3 à +2 : pas démontrée, il faut plus de cas"
seg "" 10 plain
seg "" 10 danger
mark "marge −2"
seg "pire" 20 data "toléré"
seg "meilleur" 20 ok
seg "" 40 plain
```

## Combien de cas

### Le calcul complet

Le nombre de cas nécessaire (*sample size*) monte quand les résultats sont **bruités** et quand l'écart cherché (*effect size*) est **petit**. Dans la formule ci-dessous, l'écart est au carré : c'est donc lui qui fait exploser la facture.

Tu acceptes d'avance deux risques. Le premier est de voir un écart alors que A et B se valent : 5 % de chances, c'est le **seuil** (*significance level*). Le second est de rater un écart réel de la taille que tu cherches : 20 % de chances. Ton test voit donc cet écart 8 fois sur 10 : c'est sa **puissance** (*power*), 80 %. Ces choix donnent les coefficients 1,96 et 0,84, donc la constante 7,85 (calculée avec les valeurs non arrondies).

```text
n = (1,96 + 0,84)² × Var(d) / δ²  =  7,85 × Var(d) / δ²

δ      = le plus petit écart qui changerait ta décision
Var(d) = la variance des différences B - A : leur dispersion entre cas
```

Pour des réussites et des échecs avec un essai par cas, `Var(d) = part de cas discordants − δ²`. Un **pilote**, c'est-à-dire un petit lancement préalable, te donne cette part. Avec 15 % de cas discordants et δ = 5 points :

1. Var(d) = 0,15 − 0,0025 = 0,1475.
2. n = 7,85 × 0,1475 / 0,0025 = 463,2, arrondi au-dessus : **464 cas**.
3. Exécutions : 464 × 2 configurations = 928.

```stack
title: Chercher un écart deux fois plus petit demande quatre fois plus de cas
caption: La longueur de la barre est le nombre de cas à prévoir. L'écart est celui des taux de réussite de deux configurations. Cas appariés, un essai par cas, 15 % de cas discordants.
row "Écart de 10 points : 116 cas"
seg "" 6.26 data
seg "" 93.74 plain
row "Écart de 5 points : 464 cas"
seg "" 25.04 data
seg "" 74.96 plain
row "Écart de 2,5 points : 1 853 cas"
seg "" 100 data
```

Sans appariement, avec deux lots de cas différents et une réussite qui passe de 80 à 85 %, il faudrait 903 cas **par** configuration, donc 1 806 exécutions. L'appariement divise ici la facture presque par deux.

Retourne la formule pour connaître le **plus petit effet détectable** (*minimum detectable effect*) avec ton lot actuel : `δ = 2,8 × racine(Var(d) / n)`. Avec 100 cas, δ = 10,8 points : tu ne repères de façon fiable que de gros écarts.

::: note Un calcul de tête
La marge de l'écart vaut environ `1 / racine(exécutions)`, en comptant les exécutions d'une seule configuration. Avec 100 cas joués 2 fois, elle est de ± 7 points. Ce repère vaut pour deux lots de cas différents, avec environ 85 % de réussite. Vers 50 % de réussite, multiplie la marge par 1,4. Le repère devient trop optimiste quand tu répètes beaucoup, car les essais d'un même cas se ressemblent.
:::

### Répéter les essais, ou ajouter des cas

La variance des différences, Var(d), a deux parties. La **variance entre cas** vient de ce que B aide certains cas et en gêne d'autres. Le **bruit d'essai** vient de ce qu'un même cas change de verdict d'une exécution à l'autre. **Seul le bruit d'essai** baisse quand tu répètes. Le pilote décrit plus bas donne les nombres de cet exemple.

```text
Var(d) = variance entre cas + (bruit d'essai de A + bruit d'essai de B) / K
       = 0,0275             + 0,12 / K        (K = essais par cas)
```

| Essais par cas (K) | Var(d) | Cas nécessaires | Exécutions totales |
|---|---|---|---|
| 1 | 0,1475 | 464 | 928 |
| 3 | 0,0675 | 212 | 1 272 |
| 5 | 0,0515 | 162 | 1 620 |
| 10 | 0,0395 | 125 | 2 500 |

```stack
title: Répéter les essais aide au début, puis il faut surtout des cas nouveaux
caption: La longueur colorée est Var(d), en pourcentage de sa valeur avec un seul essai. « Entre cas » : B aide certains cas et en gêne d'autres. « D'essai » : le même cas change de verdict. Répéter ne réduit que cette seconde part.
row "1 essai par cas"
seg "entre cas" 18.64 data
seg "d'essai" 81.36 claude
row "3 essais par cas"
seg "entre cas" 18.64 data
seg "d'essai" 27.12 claude
seg "" 54.24 plain
row "10 essais par cas"
seg "entre cas" 18.64 data
seg "d'essai" 8.14 claude
seg "" 73.22 plain
```

Répéter réduit le nombre de **cas**, mais augmente le nombre d'**exécutions**. Le pilote te dit combien d'essais faire.

1. **Joue 20 cas, 5 fois chacun**, avec chaque configuration.
2. **Compte les cas instables**, ceux dont le verdict change d'un essai à l'autre. Ici, avec chaque configuration, 4 cas sur 20 réussissent 3 fois sur 5, donc p = 0,6 pour eux.
3. **Calcule le bruit d'essai**, la moyenne de p × (1 − p) sur les 20 cas : 4 × (0,6 × 0,4) / 20 = 0,048. Multiplie par 5/4, car cinq essais sous-estiment un peu ce bruit. Tu obtiens 0,06 par configuration, soit 0,12 pour les deux. La variance entre cas est le reste : 0,1475 − 0,12 = 0,0275.
4. **Choisis K.** Presque aucun cas instable : K = 1. Beaucoup de cas instables : K = 3 à 5. Arrête-toi quand le bruit d'essai divisé par K passe sous la variance entre cas. Ici, 0,12 / 5 = 0,024, ce qui est sous 0,0275.

Vingt cas donnent un ordre de grandeur : c'est assez pour choisir entre 1, 3 et 5 essais.

**Un budget fixe se répartit selon la source du bruit.** Prenons 300 exécutions, soit 150 par configuration.

| Ce que montre le pilote | Marge avec 150 cas, 1 essai | Marge avec 30 cas, 5 essais | Choix |
|---|---|---|---|
| Des cas très différents entre eux, aux verdicts stables (variance entre cas 0,10, bruit d'essai 0,02) | ± 5,5 points | ± 11,5 points | Plus de cas, un essai |
| La même entrée réussit puis échoue (variance entre cas 0,01, bruit d'essai 0,30) | ± 8,9 points | ± 9,5 points | Plusieurs essais par cas |

Sur la deuxième ligne, les deux marges sont presque égales. Répéter demande cinq fois moins de cas à annoter et montre lesquels sont instables. Choisis ce plan si les cas sont rares, ou si la constance compte : la mesure pass^k (la chance de réussir k essais de suite) exige des essais répétés. Si des cas nouveaux ne coûtent pas plus cher que des essais répétés, préfère les cas nouveaux : à nombre d'exécutions égal, leur marge est au moins aussi étroite.

Dix essais sur 20 cas ne valent pas 200 cas : fais d'abord la moyenne **par cas**, puis calcule l'intervalle sur ces 20 moyennes. De même, plusieurs questions sur un même document se ressemblent et apportent moins d'information que des questions sur des documents différents. Calcule alors l'erreur type par groupe (*clustered standard error*), ici par document.

Dans le simulateur, divise l'écart à détecter par deux, puis augmente les essais par cas, et surveille le coût.

::: lab trials
:::

### Quand le budget ne suit pas

928 exécutions à 0,04 $ (agent et juge compris) font environ 37 $. Un agent long à 2 $ l'exécution demanderait 1 856 $. Voici les leviers, du plus sain au plus risqué.

1. **Prendre une métrique plus fine.** Si Claude extrait 12 champs, la part de champs justes dans chaque document informe plus qu'un simple « réussi » ou « raté ». Demander au juge laquelle de deux réponses est la meilleure informe aussi davantage.
2. **Traiter par lots.** La Message Batches API coûte moitié moins que l'appel direct. Elle convient si chaque cas tient en une requête, sans outil à exécuter par ton code entre deux tours, et si tu ne mesures pas la latence.
3. **Accepter un écart plus grand.** Chercher un gain de 10 points au lieu de 5 divise le nombre de cas par quatre.
4. **Dire que la question n'a pas de réponse à ce prix.** C'est une conclusion valable. Lancer 50 cas et livrer sur 3 points d'écart n'en est pas une.

## Comparaisons multiples

Tu testes 20 variantes contre le prompt actuel, chacune au seuil de 5 %. C'est le problème des **comparaisons multiples** (*multiple comparisons*), et il ressemble à 20 tickets de loterie. Même si **aucune** variante n'a d'effet, tu as 1 − 0,95²⁰ = 64 % de chances d'obtenir au moins un écart « significatif », en bien ou en mal. Ce calcul suppose des tests indépendants.

```stack
title: Plus tu essaies de variantes, plus un faux écart devient probable
caption: Chaque variante est testée au seuil de 5 %, avec des tests indépendants. En rouge, la probabilité qu'au moins une variante sans aucun effet paraisse différente du prompt actuel.
row "1 variante : 5 %"
seg "" 5 danger
seg "" 95 plain
row "5 variantes : 23 %"
seg "" 22.62 danger
seg "" 77.38 plain
row "20 variantes : 64 %"
seg "au moins un faux écart" 64.15 danger
seg "aucun" 35.85 plain
```

Tu as trois parades :

- Déclare à l'avance une comparaison principale, et traite le reste comme de l'exploration.
- Durcis le seuil : la correction de Bonferroni divise les 5 % par le nombre de comparaisons, soit 0,25 % pour chacune des 20.
- **Confirme la gagnante sur un lot neuf.** Le meilleur score de 20 variantes doit une part à la chance. Il baisse souvent à la confirmation, et c'est ce second chiffre que tu publies.

Regarder les résultats tous les jours et s'arrêter dès que l'intervalle exclut zéro (*peeking*) pose le même problème : chaque coup d'œil est un ticket de plus. Avec dix coups d'œil à intervalles réguliers, le risque de conclure à un écart qui n'existe pas passe de 5 % à environ 19 %. Fixe la durée d'avance, ou emploie une méthode séquentielle (*sequential testing*), dont le calcul tient compte de ces lectures répétées.

## Passer en ligne

Ton lot hors ligne ne contient ni les questions que personne n'a imaginées, ni la réaction des gens. Le trafic réel contient les deux, mais une mauvaise version y touche de vrais utilisateurs. La nouvelle version testée s'appelle la **candidate**.

| Méthode | Ce que voit l'utilisateur | Ce qu'on apprend | Limite |
|---|---|---|---|
| **Échantillon noté** | La version actuelle | La qualité réelle et sa dérive | Il ne compare pas deux versions |
| **Shadow mode** | La version actuelle seulement | Comment la candidate traite de vraies demandes | Aucun utilisateur ne réagit à la candidate, chaque demande copiée se paie en plus, et il faut simuler les outils qui agissent |
| **Canary** | La candidate, pour une petite part des utilisateurs | Si elle provoque des pannes, des erreurs ou des lenteurs | La part de trafic est souvent trop petite pour mesurer un petit effet |
| **A/B test** | L'une des deux versions, toujours la même pour une personne | L'effet sur un résultat métier | Il demande beaucoup de trafic et de temps quand l'effet est petit |
| **Interleaving** (classements entremêlés) | Une liste qui mélange les résultats des deux | Quel classement attire les choix | Il ne vaut que pour des listes de résultats |

```stack
title: Chaque étape expose plus de monde, et seulement si la précédente a réussi
caption: En rose, la part des utilisateurs qui reçoit la candidate, avec des valeurs courantes à adapter. Au premier échec, tout le monde revient à la version stable. Pour départager deux classements, place un interleaving avant l'A/B test.
row "1. Shadow mode : personne"
seg "" 100 plain
row "2. Canary : 1 à 5 %, si les réponses du shadow sont bonnes"
seg "" 5 claude
seg "" 95 plain
row "3. A/B test : souvent la moitié, si le canary n'a rien cassé"
seg "" 50 claude
seg "" 50 plain
row "4. Livraison : tout le monde, si l'A/B test montre un gain"
seg "" 100 claude
```

### Shadow : attention aux effets et aux quotas

En shadow, la candidate reçoit une copie du trafic et sa réponse va dans un journal. Prends deux précautions avec un agent Claude. **Simule les outils qui agissent**, sinon le client recevra deux e-mails et deux remboursements. Vérifie aussi le **rate limit** : la candidate puise dans le quota de la production si les deux emploient le même modèle. Sur l'API Claude, deux modèles voisins peuvent aussi partager un quota, comme Opus 5.6 et Opus 5.5. Ton shadow peut alors provoquer des erreurs 429 (trop de requêtes) en production.

### A/B : les règles qui rendent le résultat valable

- **Tire au sort par utilisateur**, avec un hachage stable de son identifiant. Tirer par requête ferait changer de version au milieu d'une conversation.
- **Calcule la taille avant.** Pour voir un taux de résolution passer de 70 % à 72 %, il faut environ 8 100 utilisateurs **par bras**, avec le même seuil et la même puissance que plus haut. Les deux groupes réunissent des personnes différentes, donc tu perds l'avantage de l'appariement.
- **Couvre des cycles entiers.** Laisse tourner au moins une semaine complète, souvent deux, avec les jours ouvrés et le week-end, et la fin de mois si elle compte. Fais-le même si tu as assez d'utilisateurs avant. Les premiers jours peuvent tromper : la nouveauté attire des clics qui retombent ensuite. C'est l'**effet de nouveauté** (*novelty effect*). À la fin du test, regarde donc l'écart jour par jour : s'il fond, le gain risque de ne pas durer.
- **Contrôle la répartition.** Tu visais 50/50 et tu observes 53/47 sur un grand volume ? Le tirage ou la collecte est très probablement cassé : c'est un *sample ratio mismatch*. Ne lis pas le résultat avant d'avoir trouvé la cause.
- **Méfie-toi du petit bras.** Une candidate au prompt différent a son propre prompt cache. Avec 5 % du trafic, ses demandes sont plus espacées, donc ce cache expire plus souvent entre deux. Elle peut paraître plus lente et plus chère qu'elle ne le serait à 100 %.

### Interleaving : comparer deux moteurs de recherche

Au lieu de donner le moteur A à une moitié des gens et B à l'autre, tu construis **une seule liste** en prenant tour à tour un résultat de A et un de B. Le moteur placé en premier est tiré au sort, car le haut de la liste attire plus de clics. Tu comptes ensuite quel moteur a fourni les résultats choisis. Chaque personne compare les deux moteurs à la fois, comme dans un test apparié. Les différences entre utilisateurs s'annulent en grande partie, donc il faut bien moins de trafic. Airbnb a mesuré sur son propre moteur un besoin environ 50 fois plus faible que pour un A/B de même puissance.

La méthode ne vaut que pour des listes, car on ne peut pas mélanger deux réponses rédigées. Elle dit **quel** moteur gagne, pas **combien** le métier y gagne : ce chiffre demande encore un A/B.

## Échantillonner et écouter le trafic

Tu ne peux pas noter tout le trafic. Fais **deux échantillons**, et ne les mélange jamais.

- **L'échantillon uniforme** (*random sample*) contient par exemple 1 % des requêtes, tirées au hasard. C'est lui qui permet d'annoncer un taux.
- **L'échantillon ciblé** (*targeted sample*) contient les pouces baissés, les refusals, les conversations longues ou trop chères. Il sert à **trouver** des problèmes. Son taux d'échec ne vaut pas pour l'ensemble du trafic.

Fais noter les réponses **en différé**, après leur envoi : l'utilisateur ne doit pas attendre le juge. Fais une exception pour un contrôle qui doit bloquer une mauvaise réponse avant son envoi. Masque aussi les données personnelles **avant** de stocker l'échantillon et de l'envoyer au juge ou au relecteur. Voir [la télémétrie](#/m/telemetrie).

Les signaux des utilisateurs (*user feedback*) complètent la note.

| Signal | Exemples | Force | Biais |
|---|---|---|---|
| **Explicite** | Pouce, étoiles, commentaire | L'intention est claire | Il est rare, et ceux qui votent ne représentent pas tous les utilisateurs : les problèmes graves y sont surreprésentés |
| **Implicite** | Reformulation, abandon, texte copié, brouillon modifié, ticket rouvert | Il est abondant et ne demande aucun effort à l'utilisateur | Il est ambigu : un départ peut vouloir dire « j'ai ma réponse » |

Un bon signal implicite est lié à un résultat : « pas de nouveau ticket sur le même sujet sous 7 jours » dit plus que « conversation terminée ».

```flow
title: Le trafic réel donne un taux de qualité fiable et de nouveaux cas de test
caption: En pointillé, un contrôle régulier : les notes humaines corrigent la sévérité du LLM-as-judge.
dir: TB
node t "Trafic réel" ext
node u "Échantillon uniforme\ntiré au hasard" data
node c "Échantillon ciblé\npouces baissés, refusal" data
node j "LLM-as-judge calibré" claude
node h "Relecture humaine" human
node m "Taux de qualité publié" ok
node l "Nouveaux cas\ndu lot hors ligne" ok
t -> u
t -> c
u -> j
j -> m
c -> h
h -> l
h --> j "recalibre"
```

### Le score hors ligne prédit-il le résultat en ligne ?

Un échec vu en production suit un trajet complet : tu le **tries**, tu l'**étiquettes** (cause et réponse attendue), tu en fais un **cas** du lot hors ligne, tu écris le **correctif**, puis tu **vérifies en ligne** que ce type d'échec recule. Sans cette dernière étape, tu sais seulement que le lot passe.

Vérifie aussi le lot lui-même. À chaque version livrée, note côte à côte son écart avec la version précédente, hors ligne et en ligne.

| Version livrée | Écart hors ligne | Écart en ligne | Ce qu'il faut en conclure |
|---|---|---|---|
| 2 | +6 points | +3 points | Même sens : le lot prédit le résultat en ligne |
| 3 | +4 points | +2 points | Même sens, et un gain plus petit des deux côtés : le lot prédit encore |
| 4 | +5 points | −2 points | Sens opposés : si les deux écarts dépassent le bruit, le lot ne prédit plus |

Les deux écarts peuvent être différents, mais ils doivent aller dans le même sens. Sinon, cherche dans cet ordre : un type de demande absent du lot, des proportions différentes de celles du trafic réel, un juge mal calibré, une métrique que l'utilisateur ne ressent pas. Tant que la cause n'est pas corrigée, le score hors ligne ne doit pas servir de **gate**, c'est-à-dire bloquer ou autoriser une livraison.

### La bonne métrique selon la tâche

| Tâche | Hors ligne | En ligne |
|---|---|---|
| **Extraction** | Precision (valeurs extraites justes) et recall (valeurs attendues trouvées), par champ, respect du schéma | Taux de correction manuelle par champ |
| **Génération** | Note selon une rubric (grille de notation), choix entre deux réponses | Part du brouillon gardée, taux d'envoi sans retouche |
| **Agent** | Réussite sur l'état final, pass^k, coût par tâche réussie | Reprise par un humain, tâche rouverte, tours par tâche |
| **Recherche** (*retrieval*) | `recall@k` (bons passages trouvés dans les k premiers), nDCG (bons passages placés en tête) | Rang du résultat choisi, reformulation de la requête |

::: trap Par conversation ou par tâche
Le nouveau prompt coûte 0,06 $ par conversation au lieu de 0,08 $. Il semble moins cher. Mais les clients reviennent deux fois plus : il faut 2,4 conversations pour résoudre un problème, contre 1,2 avant. Le coût par **problème résolu** passe de 0,096 $ à 0,144 $, soit 50 % de plus. Choisis comme unité ce que l'utilisateur est venu chercher, et tire la version au sort par utilisateur, pas par conversation.
:::

### Les guardrails d'une expérience

Une expérience en ligne expose des gens. Écris ses **guardrails** (*guardrail metrics*) avant de l'ouvrir : taux d'erreur, taux de refusal, latence p95 (celle que 95 % des réponses ne dépassent pas), coût par tâche, incident de sécurité. Un dépassement coupe la candidate **automatiquement** et ramène tout le monde à la version stable. La métrique principale se lit à la fin, les guardrails se surveillent tout de suite.

Les guardrails servent encore à la fin, quand le résultat est ambigu. Fixe donc aussi, avant de lancer, un plafond de coût, un plancher d'exactitude et le recul accepté pour chaque **tranche** d'utilisateurs (*slice* : une langue, un type de client).

| Résultat ambigu | Décision |
|---|---|
| La moyenne monte, mais une tranche recule | Si son recul dépasse la marge fixée, garde la version actuelle pour cette tranche et livre aux autres |
| La satisfaction monte, mais l'exactitude baisse | Ne livre pas. Une réponse fausse et agréable plaît, puis coûte cher |
| La qualité monte, mais le coût double | Compare le coût **par tâche réussie** au plafond fixé avant. S'il reste dessous, livre. S'il passe au-dessus, ne livre pas |

Ne change jamais de métrique principale après avoir vu les chiffres. Une métrique choisie parce qu'elle arrange n'est qu'une hypothèse pour l'expérience suivante.

::: case Le prompt gagnant qui ne gagnait rien
**Situation.** Une équipe essaie 12 prompts pour un agent de support sur 60 cas, un essai chacun. Le meilleur obtient 88 %, contre 80 % pour l'actuel. Il est livré à tous. Trois semaines plus tard, le taux de résolution n'a pas bougé et le coût par conversation a monté de 30 %.

**Ce qu'on élimine.** Le déploiement est correct : le bon prompt est servi. Ni le modèle ni la nature du trafic n'ont changé.

**Ce qu'on constate.** L'écart de 8 points repose sur 60 cas. Avec si peu de cas, dont 15 % de discordants, le plus petit effet détectable est d'environ 14 points. Le gagnant a été choisi parmi 12 prompts, donc sa note doit une part à la chance. Enfin, le coût n'était pas un guardrail : personne n'a vu que l'agent faisait plus de tours avec ce prompt.

**Décision.** On revient à l'ancien prompt. On compare seulement l'ancien et le gagnant, sur 464 cas appariés (de quoi détecter 5 points), tirés du trafic et jamais utilisés pour choisir. Si l'écart tient, on ouvre un A/B par utilisateur, avec la résolution sans réouverture comme métrique principale et le coût par problème résolu comme guardrail.

**Ce qu'on n'a pas fait.** Refaire 10 essais sur les 60 mêmes cas aurait réduit le bruit d'essai, pas le risque que ces 60 cas soient peu représentatifs. Passer directement en A/B avec les 12 prompts et l'actuel aurait partagé le trafic en 13 bras et gardé le même problème.
:::

## Pièges d'examen

- **« 85 contre 80, donc on livre »** : cherche le nombre de cas et le nombre d'essais dans l'énoncé.
- **« Augmenter les essais par cas »** quand les cas sont peu nombreux et peu variés : ajoute d'abord des cas. L'essai répété répond à un autre symptôme, la même entrée qui réussit puis échoue.
- **« Pas de différence significative, donc on prend le moins cher »** : le test a peut-être manqué l'écart. Fixe d'avance la perte que tu acceptes, puis montre que l'écart reste dans cette marge (non-infériorité).
- **« Un canary à 2 % pour mesurer un gain de 1 point »** : un canary cherche les pannes, il manque de trafic pour un effet fin.
- **« Tirer au sort par requête »** avec un assistant conversationnel : le tirage se fait par utilisateur, pour qu'une même personne garde la même version.
- **« L'effectif est atteint en trois jours, on arrête »** : il manque le week-end, et l'effet de nouveauté gonfle le début.
- **« La satisfaction monte, donc on livre »** alors qu'un guardrail est franchi : le guardrail écrit avant l'emporte.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Marge d'un taux p mesuré sur n cas | 1,96 × racine(p(1 − p)/n), soit ± 8 points pour 80 % sur 100 cas |
| Nombre de cas | 7,85 × Var(d) / δ², où d est la différence cas par cas et δ l'écart cherché. Un écart deux fois plus petit demande quatre fois plus de cas |
| Essais isolés | Base, fichiers, mémoire et cache des outils remis à neuf avant chaque essai |
| Budget fixe | Si les cas diffèrent beaucoup entre eux, prends plus de cas. Si la même entrée réussit puis échoue, fais plus d'essais par cas |
| Nombre d'essais K | Joue un pilote de 20 cas, 5 fois chacun. Presque aucun cas instable : K = 1. Beaucoup : K = 3 à 5 |
| Shadow mode | La nouvelle version traite une copie du trafic, sans que l'utilisateur la voie. Simule les outils et surveille le quota partagé |
| Canary | Il cherche les pannes sur une petite part du trafic, avec un rollback prêt |
| A/B test | Il mesure l'effet métier, avec un tirage par utilisateur et une durée fixée |
| Durée d'un A/B | Au moins une semaine complète, souvent deux |
| Interleaving | Il mélange deux classements de recherche dans une seule liste. Peu de trafic suffit |
| Deux échantillons | Au hasard, pour annoncer un taux. Ciblé (pouces baissés, refusals), pour trouver des problèmes |
| Notation du trafic | En différé, après masquage des données personnelles |
| Hors ligne contre en ligne | À chaque version, compare l'écart sur ton lot et l'écart en production. S'ils vont en sens opposés, revois le lot |

**Le réflexe** : avant de lire un écart, demande combien de cas et combien d'essais l'ont produit.
