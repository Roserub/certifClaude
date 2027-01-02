---
id: monitoring
title: Supervision et SLO
summary: Voir une panne de qualité avant les utilisateurs, et ne réveiller quelqu'un que pour ce qui le mérite.
intro: "Superviser, c'est surveiller le service en continu. Un SLO est l'objectif que l'équipe se fixe, qualité des réponses comprise."
minutes: 30
objectives: [D3.2, A3.4]
sources:
  - title: Refusals and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback
  - title: OpenTelemetry tracing for the Claude API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/opentelemetry
  - title: Alerting on SLOs (Google SRE Workbook)
    url: https://sre.google/workbook/alerting-on-slos/
  - title: Monitoring Distributed Systems (Google SRE Book)
    url: https://sre.google/sre-book/monitoring-distributed-systems/
  - title: Monitoring (Claude Code)
    url: https://code.claude.com/docs/en/monitoring-usage
---

## En une minute

- La panne typique d'un système LLM répond **HTTP 200**. Pour ton load balancer, un refusal, une coupure et une réponse inventée sont des succès.
- Il te faut donc des indicateurs de service (SLI, *service level indicators*) à plusieurs étages : service, réponse exploitable, tâche réussie, qualité, résultat métier. Ajoute le coût.
- Alerte sur le **burn rate**, la vitesse à laquelle tu consommes ton budget d'erreur (*error budget*), c'est-à-dire la part d'échecs que ton objectif autorise. Un score de qualité mesuré sur un échantillon a une marge d'erreur : calcule-la avant de poser un seuil.
- Une baisse de moyenne peut venir d'un **changement de trafic**, pas du système. Compare segment par segment.
- Une alerte dit qu'un signal a bougé. Pour savoir quel groupe de tâches échoue, et combien, passe à [l'analyse de traces à grande échelle](#/m/traces).

## Pourquoi tes tableaux de bord restent verts

Un matin, la synchronisation de l'index documentaire échoue. L'assistant continue de répondre, vite et sans erreur, à partir de documents périmés. Disponibilité, latence p95 et coût sont normaux. Pendant onze jours, les clients reçoivent les anciens tarifs.

La supervision (*monitoring*) mesurait la **livraison** d'une réponse, pas sa **valeur**. Pour chaque panne passée inaperçue, demande quel signal aurait bougé, et qui le mesurait.

| Panne | Ce que montrait le tableau de bord | Le signal qui l'aurait vue |
|---|---|---|
| Réponses coupées par `max_tokens` | 200, latence normale | Répartition des `stop_reason` |
| Refusal après un changement de modèle | 200, coût en baisse | Taux de refusal, compté à part des erreurs |
| Index documentaire périmé | 200, réponse fidèle au document trouvé | Âge du document le plus récent, sondes à réponse connue (*synthetic probes*) |
| Outil qui renvoie une liste vide | 200, tool call réussi | Taux de résultats vides par outil |
| Fallback permanent vers un modèle plus faible | 200, disponibilité parfaite | Part des réponses servies par le modèle de secours |
| Agent qui boucle | 200 à chaque tour | Tours et coût par tâche, en p99 |
| Cache perdu | 200, réponses normales | Part de l'entrée lue depuis le cache |

Dans le cas de l'index périmé, même la **groundedness** était excellente. Un modèle qui note les réponses (LLM-as-judge) y mesure l'ancrage : la réponse s'appuie-t-elle sur les documents fournis ? Oui, mais le document était **périmé**.

## Choisir ses SLI

Un SLI est souvent un rapport : les bons événements divisés par les événements valides. À toi de définir « bon » du point de vue de l'utilisateur.

```flow
title: Chaque étage de mesure voit ce que l'étage au-dessus laisse passer
caption: En rouge, ce que l'étage ne montre pas. Plus on descend, plus le signal est proche de l'utilisateur, mais cher et lent à mesurer.
dir: TB
node s1 "Service\ndisponibilité, latence" ok
node s2 "Réponse exploitable\nstop_reason, schéma valide" ok
node s3 "Tâche réussie\nétat final vérifié" code
node s4 "Qualité\ngroundedness, par un juge" claude
node s5 "Résultat métier\ndossier clos sans réouverture" human
node b1 "Refusal et coupures\nrendus en HTTP 200" danger
node b2 "Réponse inutile\nmais complète et valide" danger
node b3 "Réponse inventée\nou maladroite" danger
node b4 "Source périmée\ncitée fidèlement" danger
node b5 "Cause du problème\nle signal arrive tard" danger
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

| SLI | Définition (« / » : divisé par) | Erreur à éviter |
|---|---|---|
| Disponibilité | Requêtes avec une réponse exploitable / requêtes valides | Compter un refusal ou une coupure comme un succès |
| Time to first token | p95 du délai jusqu'au premier contenu **visible** | Le premier token peut être du thinking, invisible pour l'utilisateur |
| Tâches réussies | Tâches dont l'état final vérifié est bon / tâches lancées | Demander au modèle s'il a réussi |
| Groundedness | Réponses jugées appuyées par les sources / réponses jugées | Oublier la marge d'erreur, ou un juge dont les notes changent avec le temps (*judge drift*) |
| Refusal | Demandes refusées (`stop_reason: "refusal"`) / demandes, par fonctionnalité | Ne suivre que les erreurs HTTP : un refusal arrive en 200 |
| Coût par tâche réussie | Dépense totale / tâches **réussies** | Diviser par toutes les tâches, ce qui récompense l'échec rapide |

Exemple : la configuration A coûte 0,040 $ par tâche et réussit 70 % du temps. La B coûte 0,050 $ et réussit 95 % du temps. Par tâche réussie, A revient à 0,040 / 0,70, soit environ 0,057 $, et B à 0,050 / 0,95, soit 0,053 $. A est donc la plus chère, sans compter le travail humain sur ses échecs.

Pour les refusals, suis deux compteurs : le total, et ceux qu'un modèle de secours (*fallback*) a rattrapés. L'**écart** entre les deux est ce que l'utilisateur a subi. Avec le fallback côté serveur (*server-side fallback*), exécuté par l'API, un refusal rattrapé n'apparaît plus dans `stop_reason`. L'entrée `fallback_message` de `usage.iterations` montre qu'un modèle de secours a été appelé. S'il refuse aussi, `stop_reason` vaut encore `refusal`.

Suis aussi la catégorie du refusal, dans le champ `stop_details.category`. Une hausse de `cyber` sur une fonctionnalité de sécurité légitime fait penser à des faux positifs : réessaie sur un modèle de secours, et laisse dormir l'astreinte. Pour `reasoning_extraction`, corrige plutôt le prompt : en général, il demande à Claude de recopier son raisonnement.

## SLO, budget d'erreur et burn rate

Un SLO (*service level objective*) est un objectif interne. La part d'échecs qu'il autorise forme le budget d'erreur. Le **burn rate** est le taux d'échec observé divisé par ce taux autorisé. À 1, le budget dure exactement la période.

::: example Lire un burn rate sur des tâches d'agent
SLO : 99 % de tâches réussies sur 30 jours, avec 10 000 tâches par jour. Le budget est de 1 % de 300 000, soit **3 000 échecs**.

Le mois commence, et un déploiement fait échouer 14 % des tâches. Burn rate : 14 % d'échecs observés / 1 % permis = **14**. Le budget du mois sera vide en 30 jours / 14, soit un peu plus de **deux jours**. On réveille quelqu'un.

Si 2 % échouent, le burn rate vaut 2 et le budget tient 30 / 2 = 15 jours. Un ticket suffit.
:::

```stack
title: Le burn rate dit quand le budget du mois sera vide
caption: Budget d'erreur prévu pour 30 jours. En couleur, le temps qu'il dure. Burn rate : taux d'échec observé divisé par le taux autorisé.
row "Burn rate 1 : le budget tient la période"
seg "30 jours" 30 ok
row "Burn rate 2 : ticket"
seg "15 jours" 15 data
seg "budget vide" 15 plain
row "Burn rate 14 : appel de l'astreinte"
seg "2 jours" 2.14 danger
seg "budget vide" 27.86 plain
```

L'alerte à plusieurs fenêtres (*multiwindow alert*) sonne si le seuil est dépassé sur deux durées à la fois. La durée longue écarte un pic sans suite. La courte éteint vite l'alerte après la réparation. Le SRE Workbook de Google propose trois seuils de départ. Pour calculer un seuil, prends la part du budget que tu acceptes de perdre avant l'alerte. Multiplie-la par la période (30 jours, soit 720 heures), puis divise par la fenêtre longue.

| Destination | Fenêtres longue et courte | Part du budget × 720 h / fenêtre longue | Seuil |
|---|---|---|---|
| Appel de l'astreinte (*page*) | 1 h et 5 min | 2 % × 720 / 1 | **14,4** |
| Appel de l'astreinte | 6 h et 30 min | 5 % × 720 / 6 | **6** |
| Ticket | 3 jours et 6 h | 10 % × 720 / 72 | **1** |

Dans l'exemple, le burn rate de 14 reste juste sous le seuil de 14,4. C'est donc l'alerte sur 6 heures qui appelle l'astreinte, après environ 2 h 35 de panne : la moyenne des 6 heures dépasse alors 6.

::: trap Un seuil que rien ne peut atteindre
Quand tout échoue, le burn rate atteint son maximum, 1 / (1 − SLO). Il vaut 100 pour un SLO de 99 %, mais 10 pour un SLO de 90 %. Dans ce second cas, l'alerte à 14,4 ne sonnerait **jamais**. Refais le calcul avec ton SLO : ici, un seuil de 6 correspond déjà à 60 % d'échecs.
:::

### Ce qui change avec une métrique de qualité

La disponibilité se mesure sur 100 % du trafic. La groundedness se mesure sur un échantillon noté par un juge, donc elle varie un peu par hasard.

Avec 200 réponses jugées par heure et un vrai taux de 95 %, l'écart-type (*standard deviation*), l'ampleur habituelle de cette variation, vaut environ 1,5 point. Une mesure à 92 % peut donc être du hasard. Une alerte « sous 94 % sur une heure » sonnera environ une heure sur cinq, pour rien. Trois réglages réduisent ces fausses alertes :

- **allonger la fenêtre** : avec 2 400 réponses sur douze heures, l'écart-type tombe sous 0,5 point ;
- **alerter sur la borne** : attendre que tout l'intervalle de confiance, la mesure plus ou moins sa marge d'erreur, passe sous le seuil ;
- **réserver l'appel de nuit** aux signaux sûrs et rapides (tâches échouées, refusal, coût). La qualité jugée ouvre un ticket de jour, sauf en cas de chute massive.

Alerte sur ce que l'utilisateur subit et sur ce qui coûte sans limite. Les causes possibles vont sur les tableaux de bord.

| Destination | Signaux |
|---|---|
| Blocage automatique, puis appel | Dépense d'un tenant (une entreprise cliente) à dix fois sa normale : chaque minute coûte, et sa clé est peut-être volée |
| Appel immédiat | Burn rate élevé sur les tâches réussies. Taux de refusal doublé après un déploiement, sur une fonctionnalité critique |
| Ticket prioritaire | Chute de la part lue depuis le cache : le service marche, mais la facture monte |
| Ticket | Groundedness en baisse de 2 points sur 12 heures : il faut enquêter, pas redémarrer |
| Tableau de bord seulement | CPU du worker saturé : une cause possible, pas un symptôme |

### Trois vues, et une décision derrière chaque alerte

Sépare ton tableau de bord en trois vues, une par question :

| Vue | Question | Ce qu'elle montre |
|---|---|---|
| **Santé** | Les utilisateurs sont-ils servis en ce moment ? | Budget d'erreur restant, burn rate, trafic, erreurs, latence |
| **Qualité** | Les réponses sont-elles bonnes ? | Tâches réussies, `stop_reason`, refusal, groundedness, par segment |
| **Coût** | Où part l'argent ? | Coût par tâche réussie, par fonctionnalité et par tenant, part lue en cache |

Relie chaque courbe à une **trace d'exemple** (*exemplar*) : un point de la métrique garde l'identifiant d'une trace. Marque aussi d'une **ligne verticale chaque changement** de prompt, de modèle, d'outil, d'index et de juge.

Chaque alerte a un **responsable** (*owner*) et un **runbook**, qui commence par le premier geste à faire. Une fois par trimestre, relis ce que chaque alerte a déclenché. Celle qui a sonné quarante fois sans aucune action redevient une simple courbe : elle apprend à l'équipe à ne plus regarder (*alert fatigue*). Celle d'un accident rare et grave n'a peut-être jamais sonné : garde-la, et teste-la en provoquant la panne hors production.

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
title: Le score global perd trois points, et aucun type de question n'a régressé
caption: La largeur montre la part du trafic. Seule cette part change, pas le taux de réussite de chaque type.
row "Semaine 1 : 91,7 % de réussite globale"
seg "90 % de questions simples" 90 ok "95 % réussies"
seg "10 % complexes" 10 data "62 % réussies"
row "Semaine 2 : 88,4 % de réussite globale"
seg "80 % de questions simples" 80 ok "95 % réussies"
seg "20 % complexes" 20 data "62 % réussies"
```

```flow
title: Quand un score baisse, écarte le trafic et le juge avant d'accuser le système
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

Si le modèle ou la rubric du juge (sa grille de notation) change, la courbe peut bouger alors que le produit est le même. Fige la version du juge et contrôle-le sur un anchor set, quelques cas déjà notés par des humains. Voir [le LLM-as-judge](#/m/juge-llm).

L'inverse existe : un segment s'effondre, et la moyenne bouge à peine. Un nouveau pays pèse 4 % des conversations. Si son taux de résolution tombe de 88 % à 44 %, le taux global perd moins de 2 points. Une alerte réglée à 3 points reste muette. Avant d'ouvrir un pays, une langue ou un canal, donne-lui sa courbe, son seuil et assez de cas notés pour qu'un écart se voie en quelques jours.

### Des signaux de comportement, peu chers et rapides

Certains changements se voient sans juge, sur 100 % du trafic, avec les seules métadonnées :

- la longueur des réponses, le nombre de tours par tâche et d'appels par outil ;
- la part des réponses **sans aucune source citée**, si ton assistant doit citer ses sources ;
- le **taux d'escalade** (*escalation rate*), la part des demandes transmises à un humain ou à un modèle plus fort ;
- le taux de refusal, et la répartition des autres `stop_reason` ;
- la part de l'entrée lue depuis le cache.

Ces signaux demandent un examen : une réponse plus courte n'est pas forcément moins bonne.

**Où poser le seuil ?** Un chiffre choisi à l'instinct risque de sonner sans arrêt, ou jamais. Pars d'une **baseline**, la référence mesurée à laquelle on compare :

1. Mesure chaque signal, segment par segment, pendant deux à quatre semaines ordinaires, avec le même modèle et le même prompt.
2. Compare à la même heure et au même jour de la semaine.
3. Alerte quand l'écart à la baseline dépasse nettement la variation habituelle.
4. Refais la baseline après chaque changement voulu : modèle, prompt, outil ou index. Entre deux changements, garde-la fixe, sinon une dérive lente s'y fond.

::: example Une dérive sans une seule erreur HTTP de plus
Le lundi matin, un assistant documentaire répond sans citer de source dans 4 % des cas, à 1 point près. Ce lundi, c'est 9 %. L'écart vaut cinq fois la variation habituelle : un ticket s'ouvre, avec dix de ces réponses à lire. Un seuil fixe de 10 %, choisi à l'instinct, serait resté muet.
:::

### Autour d'un changement de modèle

Trois protections se complètent :

1. **Des sondes à réponse connue.** Un petit jeu fixe de cas passe en production toutes les heures, dans le vrai chemin (index, outils, guardrails). Ses questions ne changent pas : si son score baisse nettement, le trafic n'y est pour rien. Mets la réponse attendue à jour quand le fait change.
2. **Un canary.** Une fraction du trafic va au nouveau modèle, et tu compares les mêmes segments **au même moment**.
3. **Une baseline refaite.** Longueur, tokens, refusal et coût par tâche changent légitimement d'un modèle à l'autre. Des alertes calées sur l'ancien modèle risquent de sonner à tort, ou de rester muettes.

Enregistre à la fois le modèle demandé et celui qui a répondu : un fallback peut servir un autre modèle sans aucun déploiement. Voir [la migration de modèle](#/m/migration-modele).

### Quand le trafic est faible

Sur 12 dossiers dans l'heure, un seul échec fait déjà 8,3 %, et une alerte réglée à 5 % sonne pour rien.

| Parade | Son inconvénient |
|---|---|
| Exiger aussi un **nombre minimal d'échecs**, par exemple 5 | Une panne sur peu de demandes se voit plus tard |
| **Allonger la fenêtre**, de 1 heure à 24 | La détection est plus lente |
| Ajouter des **sondes à réponse connue**, un trafic régulier | Quelques appels en plus à payer |
| Ouvrir un ticket **à chaque échec**, sans calculer de taux | Trop de tickets, sauf pour des actions rares et graves |

### Usage anormal

Un usage anormal (*usage anomaly*) ressemble rarement à une erreur. Compare chaque tenant, chaque clé et chaque agent à **sa propre** baseline, à la même heure de la semaine : un petit client qui décuple son trafic déplace à peine le total. Surveille le volume, l'horaire, la région, le modèle demandé, les rafales de refusal et le premier appel à un outil sensible.

| Ce que tu vois | Cause probable | Réponse |
|---|---|---|
| Le même appel en erreur, des centaines de fois | Boucle de retries, agent bloqué | **Limiter** : baisser le rate limit de ce tenant, plafonner les tentatives, prévenir son équipe |
| Volume triplé, mais mêmes outils, horaires et modèle | Pic légitime | **Limiter** au plafond prévu, puis en parler au client |
| Nouvelle région, la nuit, avec un modèle jamais utilisé | Clé volée | **Couper la clé** tout de suite, en donner une autre, puis lire ce qu'elle a fait |
| Un seul signe faible, ou 5 % de plus chaque semaine | Encore inconnue | **Enquêter**, sans rien bloquer |

Un signe isolé ne suffit pas à couper un client qui paie. Plusieurs signes de vol réunis suffisent : une clé désactivée se réactive, une donnée sortie ne revient pas.

La nuit, une détection sans action automatique risque d'arriver trop tard. Pose un plafond de dépense quotidien par tenant dans ta gateway. Celui que la Console Claude propose par workspace est **mensuel** : il laisse passer une nuit d'abus tant que le total du mois reste dessous.

::: case Une nuit à dix fois la dépense normale
**Situation.** Une plateforme revend un assistant à 300 entreprises clientes. Un samedi à 3 h, la dépense d'un petit tenant passe à dix fois sa normale. Le tableau de bord global bouge à peine : ce client pèse 0,5 % du trafic. Le lundi, la facture montre 4 000 $ de trop.

**Ce qu'on élimine.** Une panne : les réponses arrivent en 200 et les tâches réussissent. Un pic légitime : les appels viennent d'une région nouvelle, la nuit, avec un modèle que ce client n'a jamais demandé.

**Ce qu'on constate.** Plusieurs signes de vol étaient réunis dès la première heure. Aucune alerte ne comparait ce tenant à sa propre baseline. Le seul plafond de dépense était celui du workspace, mensuel, et le total du mois restait dessous.

**Décision.** Couper la clé, en donner une autre, puis lire ce que l'ancienne a fait. Poser dans la gateway un plafond de dépense quotidien par tenant, qui bloque seul puis appelle l'astreinte. Comparer chaque tenant à sa baseline, à la même heure de la semaine.

**Ce qu'on n'a pas fait.** Une alerte sur la dépense globale : un petit client qui décuple la sienne la déplace à peine.
:::

## Pièges d'examen

- **« Augmenter la fréquence des contrôles de santé »** ou **« baisser le seuil d'erreur HTTP »** ne détecte pas une réponse fausse en 200. Cherche un signal sur le contenu ou sur l'issue de la tâche.
- **« Revenir à l'ancien modèle »** est prématuré si l'énoncé signale un changement de clientèle, de documents ou de juge.
- **« Ajouter une alerte »** ne remplace pas la prévention : l'alerte signale un virement frauduleux, [un guardrail](#/m/garde-fous) l'empêche.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Coût à suivre | Dépense totale / tâches réussies |
| Burn rate | Vitesse d'usure du budget d'erreur : taux d'échec observé / taux autorisé |
| Seuils pour un SLO sur 30 jours | Appelle l'astreinte si le burn rate dépasse 14,4 sur 1 h ou 6 sur 6 h. Ouvre un ticket s'il dépasse 1 sur 3 jours |
| Burn rate maximal | 1 / (1 − SLO), soit 10 pour un SLO de 90 %. Un seuil au-dessus ne sonne jamais |
| Alerte | Elle a un responsable, un runbook et une action. Sinon, garde une simple courbe |
| Seuil d'un signal de comportement | Alerte quand l'écart à la baseline mesurée du segment dépasse la variation habituelle |
| Baisse d'un score | Vérifie le trafic, puis le juge, puis les déploiements, puis la dérive externe |
| Usage anormal | Boucle ou pic : limite le débit. Plusieurs signes de vol : coupe la clé. Écart ambigu : enquête |
| Petit segment | Il peut s'effondrer sans bouger la moyenne : donne-lui sa courbe et son seuil |
| Après l'alerte | Quel groupe échoue, et combien : c'est [l'analyse de traces](#/m/traces) |

**Le réflexe** : quel signal aurait bougé le jour de la panne, sur quel segment, et qui aurait été prévenu ?
