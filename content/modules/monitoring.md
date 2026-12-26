---
id: monitoring
title: Supervision, SLO et analyse de traces à grande échelle
summary: Voir une panne de qualité avant les utilisateurs, et prouver qu'un problème est systémique au lieu de le deviner sur trois traces.
minutes: 40
objectives: [D3.2, D3.3, A3.4]
sources:
  - title: Refusals and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback
  - title: OpenTelemetry tracing for the Claude API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/opentelemetry
  - title: Tail sampling processor (OpenTelemetry Collector)
    url: https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor
  - title: Alerting on SLOs (Google SRE Workbook)
    url: https://sre.google/workbook/alerting-on-slos/
  - title: Monitoring Distributed Systems (Google SRE Book)
    url: https://sre.google/sre-book/monitoring-distributed-systems/
  - title: Sampling (OpenTelemetry)
    url: https://opentelemetry.io/docs/concepts/sampling/
  - title: "Clio, analyse de conversations sans exposer leur contenu (Anthropic)"
    url: https://www.anthropic.com/research/clio
  - title: Monitoring (Claude Code)
    url: https://code.claude.com/docs/en/monitoring-usage
---

## En une minute

- La panne typique d'un système LLM répond **HTTP 200**. Un refus, une coupure et une réponse inventée sont des succès pour ton load balancer.
- Il te faut donc des SLI à plusieurs étages : service, réponse exploitable, tâche réussie, qualité, résultat métier. Suis aussi le coût.
- Alerte sur le **burn rate**, la vitesse à laquelle tu dépenses ton budget d'erreur (*error budget*), avec deux fenêtres. Un score de qualité mesuré sur un échantillon a une marge d'erreur : calcule-la avant de poser un seuil.
- Une baisse de moyenne peut venir d'un **changement de trafic**, pas du système. Compare toujours segment par segment.
- L'échantillonnage orienté échec sert à **comprendre**. Pour **mesurer** un taux, il faut un tirage aléatoire ou une repondération.
- Quelques traces donnent une hypothèse. Seul un dénombrement par cohorte prouve un problème systémique.

## Pourquoi tes tableaux de bord restent verts

Un matin, la synchronisation de l'index documentaire échoue. L'assistant continue de répondre, vite et sans erreur, à partir de documents qui ne sont plus à jour. La disponibilité est à 100 %, la latence p95 et le coût sont normaux. Les clients reçoivent les anciens tarifs pendant onze jours.

La surveillance mesurait la **livraison** d'une réponse, pas sa **valeur**. Pour chaque panne passée inaperçue, demande : quel signal aurait changé de valeur, et qui le mesurait ?

| Panne | Ce que montrait le tableau de bord | Le signal qui l'aurait vue |
|---|---|---|
| Réponses coupées par `max_tokens` | 200, latence normale | Répartition des `stop_reason` |
| Refus après un changement de modèle | 200, coût en baisse | Taux de refus, compté à part des erreurs |
| Index documentaire périmé | 200, groundedness excellente | Âge du document le plus récent, sondes à réponse connue (*synthetic probes*) |
| Outil qui renvoie une liste vide | 200, appel d'outil réussi | Taux de résultats vides par outil |
| Fallback permanent vers un modèle plus faible | 200, disponibilité parfaite | Part des réponses servies par le modèle de secours |
| Agent qui boucle | 200 à chaque tour | Tours et coût par tâche, en p99 |
| Cache perdu | 200 | Part de l'entrée lue depuis le cache |

Regarde la troisième ligne. La **groundedness** mesure l'ancrage : la réponse est-elle appuyée par les documents fournis ? Le juge donnait une excellente note, à raison : la réponse était fidèle à un document **périmé**. Chaque métrique a un angle mort, donc il en faut plusieurs.

## Choisir ses SLI

Un SLI est un rapport : bons événements sur événements valides. Le travail consiste à définir « bon » du point de vue de l'utilisateur.

```flow
title: Cinq étages de SLI, et ce que chacun ne voit pas
caption: Plus on descend, plus le signal est proche de l'utilisateur, plus il est cher et lent à mesurer. En pointillé, l'angle mort.
dir: TB
node s1 "Service\ndisponibilité, latence" ok
node s2 "Réponse exploitable\nstop_reason, schéma valide" ok
node s3 "Tâche réussie\nétat final vérifié" code
node s4 "Qualité\ngroundedness, par un juge" claude
node s5 "Résultat métier\ndossier clos sans réouverture" human
node b1 "Refus et coupures en 200" danger
node b2 "Réponse valide mais inutile" danger
node b3 "Réponse maladroite ou inventée" danger
node b4 "Source fournie, mais périmée" danger
node b5 "Arrive tard, sans dire la cause" danger
s1 -> s2
s2 -> s3
s3 -> s4
s4 -> s5
s1 --> b1
s2 --> b2
s3 --> b3
s4 --> b4
s5 --> b5
```

| SLI | Définition utilisable | Piège de définition |
|---|---|---|
| Disponibilité | Requêtes avec une réponse exploitable / requêtes valides | Compter un refus ou une coupure comme un succès |
| Time to first token | p95 du délai jusqu'au premier contenu **visible** | Le premier token peut être du thinking, invisible pour l'utilisateur |
| Tâches réussies | Tâches dont l'état final vérifié est bon / tâches lancées | Demander au modèle s'il a réussi |
| Groundedness | Réponses jugées appuyées par les sources / réponses jugées | Oublier la marge d'erreur de l'échantillon et la dérive du juge |
| Refus | Réponses en `refusal` / réponses, par fonctionnalité | Ne suivre que les erreurs HTTP : un `refusal` arrive en 200 |
| Coût par tâche réussie | Dépense totale / tâches **réussies** | Diviser par toutes les tâches, ce qui récompense l'échec rapide |

Le dernier mérite un calcul. La configuration A coûte 0,040 $ par tâche et réussit 70 % du temps. La B coûte 0,050 $ et réussit 95 % du temps. Par tâche réussie, A revient à 0,057 $ et B à 0,053 $. La « moins chère » est la plus chère, avant même de compter le travail humain sur les échecs.

Pour les refus, suis deux compteurs : les refus et les réponses servies par un modèle de secours (*fallback*). L'**écart** entre les deux est ce que l'utilisateur a subi. Ajoute la catégorie de refus : une hausse de `cyber` sur une fonctionnalité de sécurité légitime fait penser à des faux positifs, à traiter par un fallback plutôt que par un appel à l'astreinte. La catégorie `reasoning_extraction` fait exception : c'est le prompt qu'il faut corriger.

## SLO, budget d'erreur et burn rate

Tu connais la mécanique : un SLO fixe un objectif, et le reste forme le budget d'erreur. Le **burn rate** dit à quelle vitesse tu le dépenses. À 1, le budget dure exactement la période.

::: example Lire un burn rate sur des tâches d'agent
SLO : 99 % de tâches réussies sur 30 jours, avec 10 000 tâches par jour. Le budget est de 1 % de 300 000, soit **3 000 échecs**.

Après un déploiement, 14 % des tâches échouent. Burn rate : 14 / 1 = **14**. Le budget du mois sera vide en 30 / 14, soit un peu plus de **deux jours**. On réveille quelqu'un.

Si 2 % échouent, le burn rate vaut 2. Le budget tient 15 jours. Un ticket suffit.
:::

```stack
title: Le burn rate dit quand le budget du mois sera vide
caption: Un budget prévu pour 30 jours, selon la vitesse à laquelle on le dépense.
row "Burn rate 1 : le budget tient la période"
seg "30 jours" 30 ok
row "Burn rate 2 : ticket"
seg "15 jours" 15 data
seg "budget vide" 15 plain
row "Burn rate 14 : appel immédiat"
seg "2 jours" 2.14 danger
seg "budget vide" 27.86 plain
```

L'alerte à plusieurs fenêtres (*multiwindow alert*) reste la bonne forme : une fenêtre longue pour être sûr, une courte pour que l'alerte s'éteigne vite après la réparation. Les seuils classiques du SRE Workbook viennent d'un calcul simple : la part du budget que tu acceptes de perdre, multipliée par la période (720 heures), divisée par la fenêtre longue.

| Destination | Fenêtres longue et courte | Budget dépensé | Calcul | Seuil |
|---|---|---|---|---|
| Appel de l'astreinte (*page*) | 1 h et 5 min | 2 % | 0,02 × 720 / 1 | **14,4** |
| Appel de l'astreinte | 6 h et 30 min | 5 % | 0,05 × 720 / 6 | **6** |
| Ticket | 3 jours et 6 h | 10 % | 0,10 × 720 / 72 | **1** |

::: trap Un seuil que rien ne peut atteindre
Le burn rate maximal vaut 1 / (1 − SLO), quand tout échoue. Il est de 100 pour un SLO de 99 %. Il n'est que de 10 pour un SLO de 90 %, un objectif réaliste pour une tâche d'agent difficile. L'alerte à 14,4, pensée pour des SLO très élevés, ne sonnerait alors **jamais**, même avec 100 % d'échecs. Refais le calcul avec ton SLO : ici, un seuil de 6 correspond à 60 % d'échecs, et tu peux viser plus bas.
:::

### Ce qui change avec une métrique de qualité

La disponibilité se mesure sur 100 % du trafic. La groundedness se mesure sur un échantillon noté par un juge. Son bruit statistique est réel.

Avec 200 réponses jugées par heure et un vrai taux de 95 %, l'écart-type vaut environ 1,5 point. Une mesure à 92 % peut donc être du hasard. Une alerte « sous 94 % sur une heure » sonnera environ une heure sur cinq, pour rien. Trois réglages corrigent ce défaut :

- **allonger la fenêtre** : avec 2 400 réponses sur douze heures, l'écart-type tombe sous 0,5 point ;
- **alerter sur la borne** de l'intervalle de confiance, pas sur la valeur centrale ;
- **réserver l'appel de nuit** aux signaux déterministes et rapides (tâches échouées, refus, coût), et ouvrir un ticket de journée pour la qualité jugée, sauf en cas de chute massive.

| Signal | Destination | Pourquoi |
|---|---|---|
| Burn rate élevé sur les tâches réussies | Appel immédiat | L'utilisateur souffre maintenant |
| Dépense d'un tenant (une entreprise cliente) à dix fois sa normale | Blocage automatique au plafond, puis appel | Chaque minute coûte, et la cause peut être une clé volée |
| Taux de refus doublé après un déploiement | Appel si la fonctionnalité est critique | L'effet est immédiat, et un rollback est possible |
| Groundedness en baisse de 2 points sur 12 heures | Ticket | Il faut enquêter, pas redémarrer |
| Taux de lecture du cache en chute | Ticket prioritaire | Le service marche, mais la facture s'envole |
| Saturation du CPU du worker | Tableau de bord seulement | C'est une cause possible, pas un symptôme |

::: key
Alerte sur ce que l'utilisateur subit et sur ce qui coûte sans limite. Garde les causes sur les tableaux de bord, pour l'enquête.
:::

### Trois vues, et une décision derrière chaque alerte

Un tableau de bord sert à décider. Sépare-le en trois vues, une par question :

| Vue | Question | Ce qu'elle montre | Trace d'exemple à ouvrir |
|---|---|---|---|
| **Santé** | Les utilisateurs sont-ils servis en ce moment ? | Budget d'erreur restant, burn rate, trafic, erreurs, latence | Une tâche échouée de la dernière heure |
| **Qualité** | Les réponses sont-elles bonnes ? | Tâches réussies, `stop_reason`, refus, groundedness, par segment | Une réponse mal notée du segment en baisse |
| **Coût** | Où part l'argent ? | Coût par tâche réussie, par fonctionnalité et par tenant, part lue en cache | La tâche la plus chère du jour |

Chaque courbe mène à une **trace d'exemple** (*exemplar*) : un point de la métrique garde l'identifiant d'une trace. Tu passes ainsi de « ça baisse » à « voici un cas » en un clic. Trace aussi une **ligne verticale à chaque changement** de prompt, de modèle, d'outil, d'index et de juge.

Chaque alerte a un **responsable** (*owner*) et une procédure écrite (*runbook*), qui commence par le premier geste à faire. Une fois par trimestre, demande pour chaque alerte ce qu'elle a fait faire. Celle qui a sonné quarante fois sans aucune action se supprime, ou redevient une simple courbe : elle apprend à l'équipe à ne plus regarder. Celle qui protège d'un accident rare et grave n'a peut-être jamais sonné. Garde-la, et teste-la en provoquant la panne hors production.

## Détecter la dérive et la régression

Une **régression** suit un changement que tu as fait. Une **dérive** (*drift*) arrive sans que tu aies rien touché : les utilisateurs posent d'autres questions, un document a été réécrit, une API tierce a changé de format. Les deux font baisser la même courbe.

### D'abord, vérifier le mélange

Le **mélange de trafic** (*traffic mix*) est la part de chaque type de demande. S'il change, la moyenne bouge toute seule.

::: example Une baisse sans aucune régression
Un assistant réussit 95 % des questions simples et 62 % des questions complexes.

- Semaine 1 : 0,90 × 95 + 0,10 × 62 = **91,7 %**.
- Semaine 2 : 0,80 × 95 + 0,20 × 62 = **88,4 %**.

Le système n'a pas changé : un rollback ne servirait à rien.
:::

```stack
title: Le score global perd trois points, aucun segment n'a bougé
caption: Seule la largeur des segments change, pas leur taux de réussite. C'est un changement de trafic.
row "Semaine 1 : 91,7 % de réussite globale"
seg "90 % de questions simples" 90 ok "95 % réussies"
seg "10 % complexes" 10 data "62 % réussies"
row "Semaine 2 : 88,4 % de réussite globale"
seg "80 % de questions simples" 80 ok "95 % réussies"
seg "20 % complexes" 20 data "62 % réussies"
```

```flow
title: Un score baisse : écarter le trafic et le juge avant d'accuser le système
dir: TB
node a "La qualité baisse" danger
node b "Le mélange de trafic\na-t-il changé ?" plain
node c "Comparer par segment\nle système est peut-être stable" ok
node d "Le juge a-t-il changé ?\nmodèle, rubric" plain
node e "Recalibrer le juge\nsur des notes humaines" ok
node f "Un déploiement\ncoïncide-t-il ?" plain
node g "Régression\nrollback, puis cause" danger
node h "Dérive externe\nindex, outil tiers, usages" data
a -> b
b -> c "oui"
b -> d "non"
d -> e "oui"
d -> f "non"
f -> g "oui"
f -> h "non"
```

L'étape du juge surprend souvent. Si le modèle qui note change de version, ou si quelqu'un retouche la rubric, la courbe bouge alors que le produit est le même. Fige la version du juge et contrôle-le sur un petit lot noté par des humains, comme dans [le juge LLM](#/m/juge-llm).

L'inverse arrive aussi : un segment s'effondre et la moyenne ne bouge pas. Un nouveau pays pèse 4 % des conversations. Si son taux de résolution tombe de 88 % à 44 %, le taux global perd moins de 2 points et une alerte réglée à 3 points reste muette. Avant d'ouvrir un pays, une langue ou un canal, donne-lui sa propre courbe, son propre seuil et assez de cas notés pour qu'un écart se voie en quelques jours.

### Des signaux de comportement, peu chers et rapides

Tu n'as pas besoin d'un juge pour voir qu'un système se comporte autrement. Ces distributions se calculent sur 100 % du trafic, avec les seules métadonnées :

- longueur des réponses et nombre de tours par tâche ;
- appels par outil, et part des tâches sans aucun outil ;
- répartition des `stop_reason` et taux de refus ;
- nombre de citations par réponse ;
- part de l'entrée lue depuis le cache.

Une réponse deux fois plus courte n'est pas forcément moins bonne : ce signal déclenche un examen, il ne juge pas.

### Autour d'un changement de modèle

Trois protections se complètent :

1. **Des sondes à réponse connue.** Un petit jeu fixe de cas passe en production toutes les heures, dans le vrai chemin (index, outils, garde-fous). C'est l'équivalent du blackbox exporter de Prometheus. Il distingue une dérive du système d'un changement de trafic, puisque ses questions ne changent jamais.
2. **Un canary.** Une fraction du trafic va au nouveau modèle, et tu compares les mêmes segments **au même moment**, pas à la semaine dernière.
3. **Une baseline refaite.** Longueur, tokens, refus et coût par tâche changent légitimement d'un modèle à l'autre. Des alertes calées sur l'ancien modèle sonneront à tort, ou resteront muettes.

Enregistre à la fois le modèle demandé et celui qui a répondu. Un fallback ou un routeur peut servir un autre modèle sans qu'aucun déploiement n'ait eu lieu. La démarche complète est dans [la migration de modèle](#/m/migration-modele).

### Quand le trafic est faible

Un taux n'a de sens qu'avec assez d'événements. Sur 12 dossiers dans l'heure, un seul échec fait déjà 8,3 %, et une alerte réglée à 5 % sonne pour rien.

| Parade | Ce qu'elle change | Son prix |
|---|---|---|
| **Nombre minimal d'échecs** | Alerter si le taux dépasse le seuil **et** s'il y a au moins 5 échecs | Une panne sur très peu de demandes se voit plus tard |
| **Fenêtre plus longue** | Regrouper 24 heures au lieu d'une | Détection plus lente |
| **Sondes à réponse connue** | Créer un trafic régulier dont tu connais la bonne réponse | Quelques appels payés |
| **Chaque échec compte** | Ouvrir un ticket à chaque échec, sans taux | Réservé aux actions rares et graves |

### Usage anormal

Un abus ressemble rarement à une erreur. Compare chaque tenant, chaque clé et chaque agent à **sa propre** habitude (*baseline*), à la même heure de la semaine. Une moyenne globale cache tout : un petit client qui décuple son trafic déplace à peine le total. Surveille le volume, l'horaire, la région, le modèle demandé, les rafales de refus, le premier appel à un outil sensible, et le même appel répété en boucle.

Les signes choisissent la réponse :

| Ce que tu vois | Cause probable | Réponse |
|---|---|---|
| Le même appel, la même erreur, des centaines de fois | Boucle de retries, agent bloqué | **Limiter** : baisser le rate limit de ce tenant, plafonner les tentatives, prévenir son équipe |
| Volume triplé, mais mêmes outils, horaires et modèle | Pic légitime | **Limiter** au plafond prévu, puis en parler au client |
| Nouvelle région, la nuit, avec un modèle jamais utilisé | Clé volée | **Couper la clé** tout de suite, en donner une autre, puis lire ce qu'elle a fait |
| Un seul signe faible, ou 5 % de plus chaque semaine | Encore inconnue | **Enquêter** : un ticket et quelques traces, sans rien bloquer |

Un signe isolé ne suffit pas à couper un client qui paie. Plusieurs signes de vol ensemble suffisent : une clé désactivée par erreur se réactive, une donnée sortie ne revient pas.

Une détection sans action automatique arrive trop tard la nuit. Pose donc un plafond de dépense par tenant dans ta gateway. En dernier recours, la Console Claude permet de fixer des rate limits et un plafond de dépense par workspace, mais ce plafond est **mensuel** : il n'arrête pas une nuit d'abus.

## Analyser des traces à grande échelle

À 100 000 tâches par jour, personne ne lit les traces. Le travail se fait en quatre temps : choisir lesquelles garder, étiqueter les échecs, compter par cohorte, puis lire quelques exemples pour comprendre la cause. Une cohorte (*cohort*) est un groupe de tâches qui partagent un trait : un outil, une langue, un tenant.

### Choisir une stratégie d'échantillonnage

| Stratégie | Principe | Bonne pour | Limite |
|---|---|---|---|
| **Head**, au départ | On tire au hasard dès le début de la trace | Mesurer un taux sans biais, à bas coût | Presque tous les échecs rares manquent |
| **Tail**, à la fin | On trie une fois la trace terminée | Garder les erreurs, les lenteurs, les coûts extrêmes | Le collecteur a besoin de mémoire, et les taux sont faussés |
| **Stratifié** (*stratified*) | On fixe un quota par segment | Voir les petits tenants et les langues rares | Il faut connaître les segments d'avance |
| **Orienté échec** (*failure-focused*) | On garde tout ce qui porte un signal négatif | Trouver les causes, nourrir les evals | On ne sait rien de la fréquence réelle |

```stack
title: Le tail sampling trouve les échecs et fausse le taux
caption: 100 000 tâches, dont 1 000 échecs. Chaque barre représente 100 % de son ensemble, en rouge les échecs.
row "Trafic réel : 100 000 tâches, 1 % d'échecs"
seg "99 000 succès" 99 ok
seg "" 1 danger
row "Head à 1 % : 1 000 traces, dont 10 échecs"
seg "990 succès" 99 ok "bon taux, trop peu d'échecs à lire"
seg "" 1 danger
row "Tail (tous les échecs, 1 % des succès) : 1 990 traces"
seg "990 succès" 990 ok
seg "1 000 échecs" 1000 danger "matière à enquête, taux faux"
```

Annoncer « 50 % d'échecs » à partir du tail serait absurde. Pour retrouver le vrai taux, repondère (*reweight*) : multiplie chaque trace par l'inverse de sa probabilité de tirage : 1 000 échecs × 1, et 990 succès × 100, soit 1 000 / 100 000 = 1 %. Garde donc la **probabilité de tirage** dans un attribut.

En pratique, on combine trois couches : des **métriques sur 100 %** du trafic, un petit **tirage aléatoire** pour les taux de qualité, et un tirage **orienté échec** pour l'enquête.

**Une seule décision par tâche.** Une trace à trous ne sert à rien, car la cause est souvent dans le morceau jeté : tu vois l'orchestrateur recevoir un résultat vide, et rien du sous-agent qui l'a produit. Décide donc une fois, à la racine, et fais suivre la décision à tous les services et sous-agents avec le drapeau `sampled` de [`traceparent`](#/m/telemetrie). Dans les SDK OpenTelemetry, c'est le rôle du sampler `ParentBased`, par exemple `OTEL_TRACES_SAMPLER=parentbased_traceidratio`.

```stack
title: Deux tirages séparés à 10 % ne laissent que 1 % de traces entières
caption: Deux services, l'orchestrateur et les sous-agents. 0,1 × 0,1 = 0,01.
row "Chaque service tire de son côté : 1 % de traces entières"
seg "" 1 ok
seg "18 % coupées" 18 danger
seg "81 % jetées" 81 plain
row "Une décision à la racine : 10 % de traces entières"
seg "10 %" 10 ok
seg "90 % jetées" 90 plain
```

::: trap Le tail sampling coupe les longues tâches
Dans le collecteur OpenTelemetry, le tail sampling attend 30 secondes par défaut (`decision_wait`) avant de décider. Une tâche d'agent dure souvent plusieurs minutes : la décision tombe sur une trace incomplète, avant l'échec, et les spans suivants héritent en général de cette décision. Allonge l'attente, prévois la mémoire, et envoie tous les spans d'une trace à la **même** instance du collecteur. Et comme la mauvaise note d'un juge ou d'un client arrive bien plus tard, conserve pour toutes les tâches un événement final léger, sans contenu, qu'on pourra étiqueter après coup.
:::

### Étiqueter, puis compter par cohorte

Pars d'une cinquantaine d'échecs lus à la main pour écrire une courte liste de types d'échec (*failure taxonomy*) : mauvais document, bon document ignoré, outil en erreur, résultat vide, coupure, consigne violée. Ensuite, un modèle peut étiqueter les milliers d'autres, si tu valides ses étiquettes. Une personne étiquette un échantillon, une centaine d'échecs avec au moins une vingtaine de cas par type, sans voir la réponse du modèle. Compare ensuite **type par type** : un accord global de 90 % peut cacher un type rare manqué une fois sur deux. Quand l'accord est faible, précise la définition ou fusionne deux types. Recommence dès que le modèle ou le prompt d'étiquetage change.

**Sans exposer le contenu.** Retire les données personnelles **avant** d'envoyer la trace au modèle, demande une étiquette plutôt qu'un résumé, et ne garde qu'elle. Beaucoup de motifs se lisent même sans aucun texte : ordre des appels, nombre de tours, décision finale. N'affiche que des groupes assez grands, pour que personne ne s'y reconnaisse. Clio, l'outil d'analyse d'Anthropic, suit ces principes.

Puis compte. La grandeur utile est le **lift** : taux d'échec de la cohorte divisé par le taux d'échec global.

::: example Le volume trompe, le lift éclaire
100 000 tâches, 4 000 échecs, donc un taux global de 4 %.

| Cohorte | Tâches | Échecs | Taux | Part des échecs | Lift |
|---|---|---|---|---|---|
| Outil `search_v2` | 50 000 | 2 100 | 4,2 % | 52,5 % | 1,05 |
| Documents scannés | 6 000 | 1 500 | 25 % | 37,5 % | 6,25 |
| Tenant T17 | 300 | 60 | 20 % | 1,5 % | 5 |

`search_v2` apparaît dans la moitié des échecs, mais aussi dans la moitié des tâches : son lift proche de 1 l'innocente. Les documents scannés échouent six fois plus que la moyenne **et** expliquent plus du tiers des échecs. C'est là qu'on creuse.
:::

```matrix
title: Le lift désigne le coupable, le volume fixe la priorité
x "Part de tous les échecs" "petite" "grande"
y "Lift" "proche de 1" "élevé"
tl "Problème local" "Le tenant T17 échoue souvent, mais envoie peu de tâches. À corriger, sans urgence." data
tr "Cause à creuser d'abord" "Les documents scannés échouent souvent et pèsent lourd." danger
bl "Bruit de fond" "Ces tâches échouent peu, et comme les autres. Rien à faire."
br "Faux suspect, le plus souvent" "L'outil search_v2 est juste partout. Calcule quand même ses échecs évitables." ok
```

Pour choisir **quoi réparer en premier**, le lift ne suffit pas. Calcule les **échecs évitables** (*avoidable failures*) : le nombre de tâches de la cohorte, multiplié par l'écart entre son taux d'échec et celui du reste du trafic.

```stack
title: La cohorte la plus malade n'est pas toujours la première à soigner
caption: Échecs par jour de deux cohortes, sur 100 000 tâches. Le reste du trafic échoue à 3 %. Tout ce qui dépasse ce taux est évitable.
row "1 500 tâches, 40 % d'échecs, lift de 7,5"
seg "évitables" 555 danger "555"
seg "" 45 data
mark "au taux normal : 45"
seg "" 2550 plain
row "45 000 tâches, 7 % d'échecs, lift de 1,3"
seg "évitables" 1800 danger "1 800"
seg "au taux normal" 1350 data "1 350"
```

Le lift dit où se trouve une cause. Le nombre d'échecs évitables dit laquelle corriger d'abord, et si la correction suffit pour atteindre l'objectif.

Croise ensuite les dimensions, car deux cohortes peuvent se recouvrir. Si T17 n'envoie que des documents scannés, il n'a pas de problème à lui.

### Ce qu'aucune trace ne montre seule

Certains problèmes laissent chaque trace normale. Seule une agrégation (*aggregation*) les révèle.

| Problème | Ce que tu vois trace par trace | L'agrégation qui le révèle |
|---|---|---|
| Appels redondants | Chaque appel réussit | Appels identiques (même outil, mêmes arguments) par tâche |
| Coût concentré | Une tâche un peu longue | Part de la dépense prise par les 5 % de tâches les plus chères |
| Léger recul après un déploiement | Un échec de plus, sans rien de spécial | Taux d'échec par version, à segment égal |
| Sous-agents qui refont le même travail | Chacun a bien travaillé | Requêtes communes entre les sous-agents d'une même tâche |
| Panne d'une seule route | Une erreur isolée | Taux d'échec par région, plateforme et modèle servi |

En août 2025, une erreur de routage chez Anthropic a dégradé 0,8 % des requêtes d'un modèle, puis jusqu'à 16 % à la pire heure. Les plaintes semblaient se contredire, car les autres utilisateurs ne voyaient rien.

### Quantifier avant de conclure

Trois traces montrent le même défaut. Est-ce systémique ? Tu ne le sais pas encore. Tire 200 tâches au hasard dans la cohorte et compte. Si 30 ont le défaut, il touche 15 % de la cohorte, à cinq points près environ. À l'inverse, zéro défaut sur 200 ne prouve pas l'absence : le vrai taux peut encore atteindre 1,5 %. C'est un repère statistique, la *rule of three* : 3 divisé par 200.

Un problème bien quantifié s'écrit en une phrase : « 15 % des dossiers scannés, soit 900 par jour, perdent une ligne de tableau, et chacun coûte 12 minutes de reprise ». Cette phrase fixe la priorité. Les traces de la cohorte deviennent des cas de [tes evals](#/m/evals), et la correction se vérifie sur la même cohorte.

::: case Trois points de satisfaction en moins, aucun incident
**Situation.** Un assistant d'assurance traite 40 000 dossiers par jour. Trois semaines après un changement de modèle, la satisfaction a baissé de trois points. La disponibilité est à 99,97 %, le p95 est stable, le coût a baissé de 8 %. Un responsable lit cinq conversations et conclut que « le nouveau modèle est moins empathique ». Il veut revenir en arrière.

**Ce qu'on élimine.** Le mélange de trafic est stable, segment par segment. Le juge et sa rubric n'ont pas changé. Cinq conversations choisies parce qu'elles étaient mauvaises ne mesurent rien.

**Ce qu'on constate.** La répartition des `stop_reason` montre que `max_tokens` est passé de 0,3 % à 6 % des réponses. Par cohorte, le lift atteint 9 sur les demandes avec pièces jointes et effort élevé, et reste sous 1 partout ailleurs. La baisse de coût ne vient pas de là : une réponse coupée se paie jusqu'au plafond. Le nouveau modèle est simplement moins cher au token.

**Décision.** Relever `max_tokens` sur cette route, puisque le nouveau modèle y écrit plus de tokens de thinking. Traiter `max_tokens` comme un échec dans le SLI de réponse exploitable. Ajouter une sonde avec pièce jointe et une alerte sur la répartition des `stop_reason` après tout déploiement.

**Ce qu'on n'a pas fait.** Un rollback complet aurait masqué la cause et perdu les gains sur les autres cohortes. Une consigne d'empathie dans le prompt aurait traité une impression.

**Pourquoi c'était passé inaperçu.** Aucun signal ne séparait « réponse livrée » de « réponse complète ».
:::

## Pièges d'examen

- **« Augmenter la fréquence des contrôles de santé »** ou **« baisser le seuil d'erreur HTTP »** ne détecte jamais une réponse fausse en 200. Cherche le signal de contenu ou d'issue.
- **« Lire davantage de traces »** est une réponse faible quand l'énoncé demande si le problème est systémique. Il faut un dénombrement par cohorte.
- **« La plupart des échecs passent par l'outil X »** ne prouve rien sans la part de l'outil X dans le trafic total.
- **« Revenir à l'ancien modèle »** est prématuré si l'énoncé signale un changement de clientèle, de documents ou de juge.
- Un taux calculé sur un échantillon **orienté échec** est biaisé tant que tu ne l'as pas repondéré.
- Une bonne groundedness ne garantit ni une source à jour, ni une réponse complète.
- « Surveillance » et « prévention » sont deux choses : une alerte voit un virement frauduleux, elle ne l'empêche pas. Pour cela, va voir [les garde-fous](#/m/garde-fous).

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Panne typique | HTTP 200, contenu refusé, coupé, périmé ou inventé |
| Étages de SLI | Service, réponse exploitable, tâche, qualité, métier |
| Coût à suivre | Dépense totale / tâches réussies |
| Refus | Compte-les à part des erreurs, et suis l'écart entre les refus et les réponses du modèle de secours |
| Burn rate | Taux d'erreur observé / taux d'erreur autorisé |
| Seuils classiques, 30 jours | 14,4 sur 1 h, 6 sur 6 h (appel), 1 sur 3 j (ticket) |
| Burn rate maximal | 1 / (1 − SLO) : 10 pour un SLO de 90 %, donc 14,4 est hors d'atteinte |
| Tableau de bord | Trois vues, santé, qualité et coût. Chaque courbe mène à une trace d'exemple |
| Alerte | Un responsable et une procédure. Si elle ne fait rien faire, elle se supprime |
| Métrique jugée | Utilise l'intervalle de confiance et une fenêtre longue, et ouvre plutôt un ticket |
| Baisse d'un score | Vérifie le mélange de trafic, puis le juge, puis les déploiements, puis la dérive externe |
| Après un nouveau modèle | Compare avec un canary au même moment, garde des sondes fixes, refais la baseline et les seuils |
| Usage anormal | Compare le tenant à sa propre habitude. Boucle ou pic : limiter. Plusieurs signes de vol : couper la clé. Écart ambigu : enquêter |
| Traces entières | Une décision à la racine, suivie par tous. Deux tirages séparés à 10 % ne laissent que 1 % de traces entières |
| Head sampling | Le taux n'est pas biaisé, mais presque tous les échecs rares manquent |
| Tail sampling | Les échecs sont gardés, mais le taux est à repondérer. Pour un agent, allonge l'attente |
| Étiquettes posées par un modèle | Mesure l'accord avec un humain, type par type, et refais-le si le modèle change |
| Invisible trace par trace | Redondance, coût concentré, recul léger, travail en double, route en panne : il faut agréger |
| Lift | Taux de la cohorte / taux global |
| Échecs évitables | Tâches × (taux de la cohorte − taux du reste) : ce qui se répare en premier |
| Petit segment | Donne-lui sa courbe et son seuil, car la moyenne le cache |
| Zéro défaut sur n | Le vrai taux peut atteindre 3 / n |
| Problème systémique | Il se prouve par une cohorte, une fréquence et un coût, pas par une anecdote |

**Le réflexe** : quel signal aurait bougé le jour de la panne, sur quelle cohorte, et qui aurait été prévenu ?
