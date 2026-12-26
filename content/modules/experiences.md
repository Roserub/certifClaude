---
id: experiences
title: Comparer deux configurations sans se tromper
summary: Séparer un vrai progrès du bruit avec assez de cas et d'essais, puis vérifier en ligne sur du trafic réel.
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

- Deux lancements de la **même** configuration donnent deux scores différents. Un écart n'a de sens que comparé à ce bruit.
- Fais passer **les mêmes cas** aux deux configurations et analyse les différences cas par cas. C'est la **comparaison appariée** (*paired comparison*).
- Fixe l'écart qui changerait ta décision **avant** de lancer, puis calcule le nombre de cas. Diviser l'écart par deux demande **quatre fois** plus de cas.
- À budget fixe, cherche d'où vient le bruit. Si les cas diffèrent beaucoup entre eux, prends plus de cas. Si la **même** entrée réussit puis échoue, fais plus d'essais par cas.
- Hors ligne (*offline*), tu apprends quelle version réussit le mieux ton lot de cas. En ligne (*online*), tu apprends ce qu'elle change pour les utilisateurs. Le **shadow** ne les expose pas, le **canary** limite les dégâts, l'**A/B test** mesure l'effet.

## 85 contre 80 ne dit encore rien

Tu testes un nouveau prompt sur 100 cas. L'ancien en réussit 80, le nouveau 85. Faut-il livrer ?

Relance l'ancien prompt sans rien changer : tu obtiendras peut-être 77, puis 83. Trois sources de variation se superposent.

- **Le tirage des cas.** Un autre lot de 100 cas donnerait un autre score.
- **L'essai** (*trial*), c'est-à-dire une exécution d'un cas. Rejoue le même cas : Claude peut donner une autre sortie, et un agent prendre un autre chemin.
- **Le grader.** Un juge LLM varie aussi.

Pense à un sondage : interroger 100 personnes donne une fourchette, pas la vérité. Un score d'eval aussi. Cette fourchette s'appelle l'**intervalle de confiance** (*confidence interval*) **à 95 %**. Sa demi-largeur, la marge, se calcule ainsi : `1,96 × racine(p × (1 − p) / n)`, où p est le score et n le nombre de cas. Le 1,96 correspond au niveau de 95 %.

Avec p = 0,80 et n = 100, la marge vaut 7,8 points. Sur 20 cas, elle monterait à 17,5 points. Cette formule est une approximation : elle devient fausse avec très peu de cas, ou quand le score s'approche de 0 ou de 100 %.

```stack
title: Les deux fourchettes se chevauchent : l'écart de 5 points peut n'être que du bruit
caption: L'axe va de 60 % à 100 % de réussite. La zone colorée contient les valeurs plausibles.
row "Ancien prompt : 80 % mesurés"
seg " " 29.6 plain
seg "plausible : de 72 à 88 %" 40.6 data
seg " " 29.8 plain
row "Nouveau prompt : 85 % mesurés"
seg " " 45.8 plain
seg "plausible : de 78 à 92 %" 35.2 claude
seg " " 19 plain
```

::: key
Un score sans intervalle est une anecdote. Écris « 80 % ± 8 », jamais « 80 % » tout court.
:::

## Une expérience propre

```flow
title: Fixe la métrique, l'écart utile et le nombre de cas avant de lancer
caption: Si le calcul dépasse ton budget, revois l'écart utile ou la métrique avant de lancer.
dir: TB
node h "Décision à prendre\nmétrique, écart minimal utile" human
node n "Calcul\nnombre de cas et d'essais" code
node r "Exécution\nmêmes cas pour A et B" claude
node a "Analyse\nécart et intervalle" data
node c "Confirmation\nsur un lot jamais utilisé" ok
h -> n
n -> r "budget suffisant"
r -> a
a -> c "si l'écart tient"
```

- **Une seule différence.** Si tu changes le prompt **et** l'effort, tu ne sauras pas lequel a agi. Pour tester les deux, prévois quatre **bras** (*arms*, les versions comparées) : ancien et nouveau prompt, avec chaque effort.
- **Une métrique principale.** Les autres servent de garde-fous : coût, latence, refus. Sans cette règle, tu trouveras toujours une métrique qui monte par hasard.
- **Des conditions égales.** Garde le même harness, la même version du juge et la même période. Intercale les essais de A et de B au lieu de lancer A le matin et B le soir.
- **Un cache comparable.** Si A tourne avec un cache déjà rempli et B avec un cache vide, la différence de latence et de coût vient de l'ordre de passage.

## La comparaison appariée

Comparer deux moyennes gaspille de l'information. Certains cas sont faciles pour les deux versions, d'autres impossibles. Si A et B passent les mêmes cas, cette difficulté s'annule quand on fait la différence, cas par cas.

Reprenons les 100 cas, mais en regardant qui réussit quoi. A est l'ancien prompt, B le nouveau.

```matrix
title: Seuls les 15 cas où A et B divergent renseignent sur l'écart
x "B, le nouveau" "échoue" "réussit"
y "A, l'ancien" "échoue" "réussit"
tl "5 : B recule" "A réussissait, B échoue." danger
tr "75 : aucun signal" "Les deux réussissent."
bl "10 : aucun signal" "Les deux échouent."
br "10 : B progresse" "A échouait, B réussit." ok
```

Les cas où A et B divergent s'appellent les cas **discordants**. Ici, B en gagne 10 et en perd 5.

- **Écart** : (10 − 5) / 100 = 5 points.
- **Erreur standard** (*standard error*), c'est-à-dire la taille typique d'un écart dû au seul hasard : `racine(15/100² − 5²/100³)` = 0,038, soit 3,8 points.
- **Intervalle à 95 %** : 5 ± 1,96 × 3,8, donc de **−2,5 à +12,5** points.

L'intervalle contient zéro : B pourrait être meilleur, égal ou un peu moins bon. Avec les mêmes proportions sur 500 cas (50 contre 25), l'intervalle devient +1,6 à +8,4. Là, tu peux conclure.

```stack
title: Un intervalle qui contient zéro ne permet pas de conclure
caption: L'axe va de −4 à +14 points d'écart (B moins A). En pointillé, les valeurs peu plausibles.
row "100 cas, de −2,5 à +12,5 : on ne sait pas"
seg " " 5.6 plain
mark "−2,5"
seg "B pire" 11.6 danger
mark "0"
seg "B meilleur" 77.2 ok
mark "+12,5"
seg " " 5.6 plain
row "500 cas, de +1,6 à +8,4 : B est meilleur"
seg " " 22.1 plain
mark "0"
seg " " 5.2 plain
mark "+1,6"
seg "B meilleur" 40.0 ok
mark "+8,4"
seg " " 32.6 plain
```

::: trap « Pas significatif » ne veut pas dire « équivalent »
« Significatif » (*statistically significant*) veut dire que l'intervalle exclut zéro. Avec 100 cas, ton test avait peu de chances de voir un écart de 5 points, donc son silence ne montre pas que les deux versions se valent. Pour prouver qu'un modèle moins cher « ne fait pas pire », fixe une **marge de non-infériorité** (*non-inferiority margin*) : la perte que le métier accepte, par exemple 2 points. Vérifie ensuite que **tout** l'intervalle reste au-dessus de −2.
:::

```stack
title: Pour prouver « pas pire », la borne basse doit rester au-dessus de la marge
caption: L'axe va de −4 à +6 points (modèle moins cher moins modèle actuel). Le trait est la marge : le métier accepte de perdre 2 points. En pointillé, les valeurs peu plausibles.
row "De −1 à +3 : non-infériorité démontrée"
seg " " 19.6 plain
mark "marge −2"
seg " " 7.5 plain
seg "pire" 8.7 data "toléré"
seg "meilleur" 32.2 ok
seg " " 32 plain
row "De −3 à +2 : pas démontrée, il faut plus de cas"
seg " " 8.6 plain
seg "trop bas" 8.4 danger
mark "marge −2"
seg "pire" 19.1 data "toléré"
seg "meilleur" 20.3 ok
seg " " 43.6 plain
```

## Combien de cas

### Le calcul complet

Il faut d'autant plus de cas que les résultats sont **bruités** et que l'écart cherché est **petit**. L'écart est au carré dans la formule, donc c'est lui qui fait exploser la facture.

Tu acceptes d'avance deux risques : 5 % de chances de conclure à tort que B est différent, et 20 % de chances de rater un écart réel. Ton test a donc 80 % de chances de voir l'écart s'il existe : c'est sa **puissance** (*power*). Ces choix donnent les coefficients 1,96 et 0,84, donc la constante 7,85 (calculée avec les valeurs non arrondies).

```text
n = (1,96 + 0,84)² × Var(d) / δ²  =  7,85 × Var(d) / δ²

δ      = le plus petit écart qui changerait ta décision
Var(d) = la variance des différences B - A : leur dispersion entre cas
```

Pour des réussites et des échecs avec un essai par cas, `Var(d) = part de cas discordants − δ²`. Un petit pilote donne cette part. Ici, 15 % de cas discordants et δ = 5 points :

1. Var(d) = 0,15 − 0,0025 = 0,1475.
2. n = 7,85 × 0,1475 / 0,0025 = 463,2, arrondi au-dessus : **464 cas**.
3. Exécutions : 464 × 2 configurations = 928.

```stack
title: Chercher un écart deux fois plus petit demande quatre fois plus de cas
caption: Cas appariés, un essai par cas, Var(d) = 0,1475.
row "Écart de 10 points : 116 cas"
seg " " 6.3 ok
seg " " 93.7 plain
row "Écart de 5 points : 464 cas"
seg " " 25 data
seg " " 75 plain
row "Écart de 2,5 points : 1 853 cas"
seg " " 100 danger
```

Sans appariement, avec deux lots de cas différents, il faudrait 903 cas **par** configuration, donc 1 806 exécutions. L'appariement divise ici la facture par deux.

Inverse la formule pour connaître l'**effet minimal détectable** (*minimum detectable effect*) de ton lot actuel : `δ = 2,8 × racine(Var(d) / n)`. Avec 100 cas, δ = 10,8 points. Ton lot de 100 cas ne sert donc qu'à repérer de gros écarts.

::: note Un calcul de tête
Vers 85 % de réussite et sans appariement, la marge de l'écart vaut environ `1 / racine(cas × essais)` : ± 14 points pour 25 cas et 2 essais, ± 7 points pour 100 cas et 2 essais. Vers 50 %, compte 1,4 fois plus : ± 20 et ± 10 points. Ce calcul devient trop optimiste quand tu répètes beaucoup, car les essais d'un même cas se ressemblent.
:::

### Répéter les essais, ou ajouter des cas

La variance des différences a deux parties. L'une vient des cas : B aide certains cas et en gêne d'autres. L'autre vient des essais, et **seule celle-là** baisse quand tu répètes.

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
title: Répéter les essais aide au début, puis seuls des cas nouveaux aident
caption: Composition du bruit restant après K essais par cas. Répéter ne réduit pas le bruit dû au choix des cas, donc il finit par dominer.
row "1 essai par cas"
seg "cas 19 %" 19 data
seg "essais 81 %" 81 claude "répéter aide beaucoup"
row "3 essais par cas"
seg "cas 41 %" 41 data
seg "essais 59 %" 59 claude
row "10 essais par cas"
seg "cas 70 %" 70 data "répéter n'aide presque plus"
seg "essais 30 %" 30 claude
```

Répéter réduit le nombre de **cas**, mais augmente le nombre d'**exécutions**. Un petit pilote te dit combien d'essais faire. Avec un seul essai par cas, tu ne verrais pas qu'un verdict change d'une fois à l'autre.

1. **Joue 20 cas, 5 fois chacun**, avec chaque configuration.
2. **Compte les cas instables**, ceux dont le verdict change d'un essai à l'autre. Ici, 4 cas sur 20 réussissent 3 fois sur 5, donc p = 0,6.
3. **Calcule le bruit d'essai**, la moyenne de p × (1 − p) sur les 20 cas : 4 × 0,24 / 20 = 0,048. Multiplie par 5/4, car cinq essais sous-estiment un peu ce bruit. Tu obtiens 0,06 par configuration, donc le 0,12 de la formule.
4. **Choisis K.** Presque aucun cas instable : K = 1. Beaucoup de cas instables : K = 3 à 5. Arrête-toi quand le bruit d'essai divisé par K passe sous la variance entre cas. Ici, 0,12 / 5 = 0,024, sous 0,0275 : aller au-delà de 5 apporte peu.

Vingt cas donnent un ordre de grandeur, pas une valeur exacte. Cela suffit pour choisir entre 1, 3 et 5.

**Un budget fixe se répartit selon la source du bruit.** Prenons 300 exécutions, soit 150 par configuration.

| Ce que montre le pilote | 150 cas, 1 essai | 30 cas, 5 essais | Choix |
|---|---|---|---|
| Des cas très différents entre eux, aux verdicts stables (variance entre cas 0,10, bruit d'essai 0,02) | ± 5,5 points | ± 11,5 points | Plus de cas, un essai |
| La même entrée réussit puis échoue (variance entre cas 0,01, bruit d'essai 0,30) | ± 8,9 points | ± 9,5 points | Plusieurs essais par cas |

Sur la deuxième ligne, la précision est presque la même, avec cinq fois moins de cas à annoter, et tu vois quels cas sont instables. Choisis ce plan surtout si les cas sont rares, ou si la constance compte : la mesure pass^k (la chance de réussir k essais de suite) exige des essais répétés. À l'inverse, si tu disposes de cas nouveaux au même prix, en ajouter ne donne jamais une marge plus large que répéter.

Dix essais sur 20 cas ne valent pas 200 cas : fais d'abord la moyenne **par cas**, puis calcule l'intervalle sur les cas. De même, quand plusieurs questions portent sur un même document, compte les documents, pas les questions.

Essaie : divise l'écart à détecter par deux et regarde le nombre de cas quadrupler. Puis augmente les essais par cas et surveille le coût.

::: lab trials
:::

### Quand le budget ne suit pas

928 exécutions à 0,04 $ (agent et juge compris) font environ 37 $. Un agent long à 2 $ l'exécution demanderait 1 856 $. Voici les leviers, du plus sain au plus risqué.

1. **Prendre une métrique plus fine.** Compter les champs justes sur 12 donne plus d'information qu'un simple réussi ou raté. Comparer les réponses par paires aussi.
2. **Traiter par lots.** La Message Batches API coûte moitié moins. Elle convient si chaque cas tient en une requête, sans boucle d'outils, et si tu ne mesures pas la latence.
3. **Accepter un écart plus grand.** « Je ne livrerai que si le gain dépasse 10 points » divise le nombre de cas par quatre.
4. **Dire que la question n'a pas de réponse à ce prix.** C'est une conclusion valable. Lancer 50 cas et livrer sur 3 points d'écart n'en est pas une.

## Comparaisons multiples

Tu testes 20 variantes de prompt contre l'actuel, chacune au seuil de 5 %. C'est comme acheter 20 tickets de loterie : même si **aucune** variante n'est meilleure, tu as 1 − 0,95²⁰ = 64 % de chances d'en voir une « gagner ».

```stack
title: Plus tu essaies de variantes, plus une fausse gagnante devient probable
caption: En rouge, la probabilité qu'au moins une variante sans aucun effet paraisse meilleure.
row "1 variante : 5 %"
seg " " 2.6 danger
seg " " 97.4 plain
row "5 variantes : 23 %"
seg " " 21.1 danger
seg " " 78.9 plain
row "20 variantes : 64 %"
seg "au moins une fausse gagnante" 64.8 danger
seg "aucune" 35.2 plain
```

Tu as trois parades :

- Déclare à l'avance une comparaison principale, et traite le reste comme de l'exploration.
- Durcis le seuil : la correction de Bonferroni divise les 5 % par le nombre de comparaisons, soit 0,25 % pour chacune des 20.
- **Confirme la gagnante sur un lot neuf.** Le meilleur score de 20 variantes doit une part à la chance. Il baisse presque toujours à la confirmation, et c'est ce second chiffre que tu publies.

Regarder les résultats tous les jours et s'arrêter dès que l'intervalle exclut zéro (*peeking*) revient au même : chaque coup d'œil est un ticket de plus. Avec dix coups d'œil, le risque de fausse victoire passe de 5 % à environ 19 %. Fixe la durée d'avance, ou emploie une méthode séquentielle prévue pour cela.

## Passer en ligne

Ton lot hors ligne ne contient pas les questions que personne n'a imaginées, ni la réaction des gens. Le trafic réel les contient, avec un risque : une mauvaise version touche de vrais utilisateurs. La nouvelle version testée s'appelle la **candidate**.

| Méthode | Ce que voit l'utilisateur | Ce qu'on apprend | Limite |
|---|---|---|---|
| **Échantillon noté** | La version actuelle | La qualité réelle et sa dérive | Il ne compare rien |
| **Shadow** | La version actuelle seulement | Comment la candidate traite de vraies demandes | Aucun utilisateur ne réagit, le coût double, et il faut simuler les outils qui agissent |
| **Canary** | La candidate, pour une petite part d'entre eux | Si elle provoque des pannes, des erreurs ou des lenteurs | La part de trafic est trop petite pour mesurer un petit effet |
| **A/B test** | L'une des deux versions, toujours la même pour une personne | L'effet sur un résultat métier | Il demande beaucoup de trafic et de temps |
| **Interleaving** (entrelacement) | Une liste qui mélange les résultats des deux | Quel classement attire les choix | Il ne vaut que pour des listes de résultats |

```flow
title: Chaque étape expose plus de monde, et seulement si la précédente a réussi
caption: Au premier échec, tout le monde revient à la version stable. Pour départager deux classements, place un interleaving avant l'A/B test.
dir: TB
node s "Shadow\naucun utilisateur exposé" data
node c "Canary\n1 à 5 % des utilisateurs" code
node ab "A/B test\nsouvent la moitié" claude
node t "Livraison\ntous les utilisateurs" ok
s -> c "rien ne casse"
c -> ab "pas de panne"
ab -> t "gain prouvé"
```

### Shadow : attention aux effets et aux quotas

En shadow, la candidate reçoit une copie du trafic et sa réponse va dans un journal. Prends deux précautions avec un agent Claude. **Simule les outils qui agissent**, sinon le client recevra deux e-mails et deux remboursements. Vérifie aussi le **rate limit** : deux versions d'un modèle peuvent partager le même quota, donc ton shadow peut provoquer des erreurs 429 en production.

### A/B : les règles qui rendent le résultat valable

- **Tire au sort par utilisateur**, avec un hachage stable de son identifiant. Tirer par requête ferait changer de version au milieu d'une conversation.
- **Calcule la taille avant.** Pour voir un taux de résolution passer de 70 % à 72 %, il faut environ 8 100 utilisateurs **par bras**. Les deux groupes sont différents, donc tu perds l'avantage de l'appariement.
- **Couvre des cycles entiers.** Laisse tourner au moins une à deux semaines complètes, avec les jours ouvrés et le week-end, et la fin de mois si elle compte. Fais-le même si l'effectif est atteint avant. Les premiers jours peuvent tromper : la nouveauté attire des clics qui retombent ensuite. C'est l'**effet de nouveauté** (*novelty effect*). Regarde donc l'écart jour par jour : s'il fond, le gain ne durera pas.
- **Contrôle la répartition.** Si tu visais 50/50 et que tu observes 53/47 sur un grand volume (*sample ratio mismatch*), le tirage ou la collecte est cassé. Arrête l'analyse.
- **Méfie-toi du petit bras.** Avec 5 % du trafic, il trouve plus rarement ses données en cache. Il paraît plus lent et plus cher qu'il ne le serait à 100 %.

### Interleaving : comparer deux moteurs de recherche

Au lieu de donner le moteur A à une moitié des gens et B à l'autre, tu construis **une seule liste** en prenant tour à tour un résultat de A et un de B. Tu comptes ensuite quel moteur a fourni les résultats choisis. Chaque personne compare les deux à la fois, comme dans un test apparié : les différences entre utilisateurs s'annulent, donc il faut bien moins de trafic. Par exemple, l'équipe du moteur de recherche d'Airbnb a mesuré en production un besoin environ 50 fois plus faible qu'en A/B.

La méthode a deux limites. Elle ne vaut que pour des listes, car on ne peut pas mélanger deux réponses rédigées. Elle dit aussi **quel** moteur gagne, pas **combien** le métier y gagne : ce chiffre-là demande encore un A/B.

## Échantillonner et écouter le trafic

Tu ne peux pas noter tout le trafic. Fais **deux échantillons**, et ne les mélange jamais.

- **L'échantillon uniforme** contient par exemple 1 % des requêtes, tirées au hasard. C'est lui qui permet d'annoncer un taux.
- **L'échantillon ciblé** contient les pouces baissés, les refus, les conversations longues ou trop chères. Il sert à **trouver** des problèmes. Le taux d'échec mesuré sur lui ne vaut pas pour l'ensemble du trafic.

Note **en différé**, hors du chemin de réponse : l'utilisateur ne doit pas attendre le juge. La seule exception est un contrôle qui doit bloquer une mauvaise réponse avant son envoi. Masque aussi les données personnelles **avant** de stocker l'échantillon et de l'envoyer au juge ou au relecteur. Voir [la télémétrie](#/m/telemetrie).

Les signaux des utilisateurs complètent la note.

| Signal | Exemples | Force | Biais |
|---|---|---|---|
| **Explicite** | Pouce, étoiles, commentaire | L'intention est claire | Il est rare et vient surtout des gens très satisfaits ou très mécontents |
| **Implicite** | Reformulation, abandon, texte copié, brouillon modifié, ticket rouvert | Il est abondant et ne demande aucun effort | Il est ambigu : un départ peut vouloir dire « j'ai ma réponse » |

Un bon signal implicite est lié à un résultat. « Pas de nouveau ticket sur le même sujet sous 7 jours » dit plus que « conversation terminée ».

```flow
title: Le trafic réel donne un taux de qualité fiable et de nouveaux cas de test
dir: TB
node t "Trafic réel" ext
node u "Échantillon uniforme\ntiré au hasard" data
node c "Échantillon ciblé\npouces baissés, refus" data
node j "Juge calibré\nrecontrôlé par des humains" claude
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

Un échec vu en production suit un trajet complet : on le **trie**, on l'**étiquette** (cause et réponse attendue), on en fait un **cas** du lot hors ligne, on écrit le **correctif**, puis on **vérifie en ligne** que ce type d'échec recule. Sans cette dernière étape, tu sais seulement que le lot passe.

Vérifie aussi le lot lui-même. À chaque version livrée, note l'écart hors ligne et l'écart en ligne, côte à côte.

| Version | Écart hors ligne | Écart en ligne | Lecture |
|---|---|---|---|
| 2 | +6 points | +3 points | Même sens : le lot prédit |
| 3 | +4 points | +2 points | Même sens, même ordre |
| 4 | +5 points | −2 points | Le lot ne prédit plus |

Les deux écarts n'ont pas besoin d'être égaux. Ils doivent aller dans le même sens, au-delà du bruit. S'ils divergent, cherche dans cet ordre : un type de demande absent du lot, un poids différent du trafic réel, un juge mal calibré, une métrique que l'utilisateur ne ressent pas. Tant que tu n'as pas corrigé, ce score ne doit pas servir de **gate** (le seuil qui bloque une livraison).

### La bonne métrique selon la tâche

| Tâche | Hors ligne | En ligne |
|---|---|---|
| **Extraction** | Précision et rappel (*recall*) par champ, respect du schéma | Taux de correction manuelle par champ |
| **Génération** | Note selon une rubric, comparaison par paires | Part du brouillon gardée, taux d'envoi sans retouche |
| **Agent** | Réussite sur l'état final, pass^k, coût par tâche réussie | Reprise par un humain, tâche rouverte, tours par tâche |
| **Recherche** (*retrieval*) | `recall@k` (bons passages trouvés), nDCG (bons passages bien classés) | Rang du résultat choisi, reformulation de la requête |

::: trap Par conversation ou par tâche
Le nouveau prompt coûte 0,06 $ par conversation au lieu de 0,08 $. Il semble moins cher. Mais les clients reviennent deux fois plus : il faut 2,4 conversations pour résoudre un problème, contre 1,2 avant. Le coût par **problème résolu** passe de 0,096 $ à 0,144 $, soit 50 % de plus. Choisis comme unité ce que l'utilisateur est venu chercher, et tire la version au sort par utilisateur, pas par conversation.
:::

### Les garde-fous d'une expérience

Une expérience en ligne expose des gens. Écris ses conditions d'arrêt avant de l'ouvrir : taux d'erreur, taux de refus, latence p95 (celle que 95 % des réponses ne dépassent pas), coût par tâche, incident de sécurité. Un dépassement coupe la candidate **automatiquement** et ramène tout le monde à la version stable. La métrique principale peut attendre la fin, les garde-fous (*guardrail metrics*) non.

Les garde-fous servent encore à la fin, quand le résultat est ambigu. Fixe-les avant de lancer : un plafond de coût, une marge de recul par segment (langue, type de client), un plancher d'exactitude.

| Résultat ambigu | Décision |
|---|---|
| La moyenne monte, mais un segment recule | Ne livre pas à ce segment si son recul dépasse la marge fixée. Garde-lui la version actuelle |
| La satisfaction monte, mais l'exactitude baisse | Ne livre pas. Une réponse fausse et agréable plaît, puis coûte cher |
| La qualité monte, mais le coût double | Compare le coût **par tâche réussie** au plafond fixé avant. Dessous, livre. Au-dessus, ne livre pas |

Ne change jamais de métrique principale après avoir vu les chiffres. Une métrique choisie parce qu'elle arrange n'est qu'une hypothèse pour l'expérience suivante.

::: case Le prompt gagnant qui ne gagnait rien
**Situation.** Une équipe essaie 12 prompts pour un agent de support sur 60 cas, un essai chacun. Le meilleur obtient 88 %, contre 80 % pour l'actuel. Il est livré à tous. Trois semaines plus tard, le taux de résolution n'a pas bougé et le coût par conversation a monté de 30 %.

**Ce qu'on élimine.** Le déploiement est correct : le bon prompt est servi. Le trafic n'a pas changé de nature. Le modèle non plus.

**Ce qu'on constate.** L'écart de 8 points repose sur 60 cas, où l'effet minimal détectable dépasse 13 points. Le gagnant a été choisi parmi 12 prompts, donc sa note doit une part à la chance. Enfin, le coût n'était pas un garde-fou : personne n'a vu que l'agent faisait plus de tours avec ce prompt.

**Décision.** On revient à l'ancien prompt. On compare seulement l'ancien et le gagnant, sur 464 cas appariés tirés du trafic et jamais utilisés pour choisir. Si l'écart tient, on ouvre un A/B par utilisateur, avec la résolution sans réouverture comme métrique principale et le coût par problème résolu comme garde-fou.

**Ce qu'on n'a pas fait.** Refaire 10 essais sur les 60 mêmes cas aurait réduit le bruit d'essai, pas le risque que ces 60 cas soient peu représentatifs. Passer directement en A/B avec les 12 prompts et l'actuel aurait partagé le trafic en 13 bras et gardé le même problème.
:::

## Pièges d'examen

- **« 85 contre 80, donc on livre »** : cherche le nombre de cas et le nombre d'essais dans l'énoncé.
- **« Augmenter les essais par cas »** quand les cas sont peu nombreux et peu variés : ajoute d'abord des cas. L'essai répété répond à un autre symptôme, la même entrée qui réussit puis échoue.
- **« Pas de différence significative, donc on prend le moins cher »** : il faut une marge de non-infériorité.
- **« Un canary à 2 % pour mesurer un gain de 1 point »** : un canary cherche les pannes, il manque de trafic pour un effet fin.
- **« Tirer au sort par requête »** avec un assistant conversationnel : le tirage se fait par utilisateur ou par session.
- **« L'effectif est atteint en trois jours, on arrête »** : il manque le week-end, et l'effet de nouveauté gonfle le début.
- **« La satisfaction monte, donc on livre »** alors qu'un garde-fou est franchi : le garde-fou écrit avant l'emporte.
- **« Estimer le taux d'erreur à partir des pouces baissés »** : l'échantillon est biaisé.
- **« Lancer le shadow avec les vrais outils »** : les effets sont doublés.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Marge d'un taux | 1,96 × racine(p(1 − p)/n), soit ± 8 points pour 80 % sur 100 cas |
| Comparaison appariée | A et B passent les mêmes cas, et tu analyses les différences |
| Nombre de cas | 7,85 × Var(d) / δ² |
| Écart cherché deux fois plus petit | Il faut quatre fois plus de cas |
| Répéter K fois | Cela réduit seulement le bruit d'essai. Fais d'abord la moyenne par cas |
| Budget fixe | Des cas très différents, aux verdicts stables : plus de cas. La même entrée réussit puis échoue : plus d'essais par cas |
| Nombre d'essais K | Pilote de 20 cas joués 5 fois. Presque aucun cas instable : 1. Beaucoup : 3 à 5 |
| 20 comparaisons à 5 % | Tu as 64 % de chances de voir une fausse victoire |
| Non-infériorité | Fixe la marge avant, puis vérifie que tout l'intervalle reste au-dessus |
| Shadow | L'utilisateur ne voit rien. Simule les outils et surveille le quota partagé |
| Canary | Il vérifie la sûreté sur une petite part du trafic, avec un rollback prêt |
| A/B test | Il mesure l'effet métier, avec un tirage par utilisateur et une durée fixée |
| Durée d'un A/B | Une à deux semaines complètes au moins, à cause des cycles et de l'effet de nouveauté |
| Résultat ambigu | On décide sur les garde-fous écrits avant, sans changer de métrique principale |
| Interleaving | Il mélange deux classements dans une liste. Peu de trafic suffit, mais il ne dit pas de combien l'un gagne |
| Échantillon uniforme | Il sert à annoncer un taux |
| Échantillon ciblé | Il sert à trouver des problèmes |
| Notation du trafic | En différé, après masquage des données personnelles |
| Hors ligne contre en ligne | On compare les deux écarts à chaque version. S'ils divergent, on revoit le lot |

**Le réflexe** : avant de lire un écart, demande combien de cas et combien d'essais l'ont produit.
