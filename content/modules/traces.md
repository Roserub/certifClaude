---
id: traces
title: Analyser des traces à grande échelle
summary: Trouver dans des milliers de traces le problème qu'aucune ne montre seule, puis le chiffrer avant de décider.
intro: "Une trace est le récit, étape par étape, d'une tâche. À grande échelle, on ne les lit plus toutes : on en tire quelques-unes, on étiquette, puis on compte."
minutes: 35
objectives: [D3.3]
sources:
  - title: Sampling (OpenTelemetry)
    url: https://opentelemetry.io/docs/concepts/sampling/
  - title: Tail sampling processor (OpenTelemetry Collector)
    url: https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor
  - title: OpenTelemetry tracing for the Claude API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/opentelemetry
  - title: OpenTelemetry span reference (Claude Docs)
    url: https://platform.claude.com/docs/en/api/opentelemetry/spans
  - title: Batch processing (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/batch-processing
  - title: Structured outputs (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
  - title: "Clio, devenu Anthropic Insights (Anthropic)"
    url: https://www.anthropic.com/research/clio
  - title: A postmortem of three recent issues (Anthropic)
    url: https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues
---

## En une minute

- Un problème systémique (*systemic issue*) ne se voit dans aucune trace : il se voit dans un **compte**. Lire quelques traces sert à trouver quoi compter.
- Choisis l'échantillon selon ta question : au hasard pour **mesurer** un taux, stratifié pour **voir** les petits segments, ciblé sur les échecs pour **comprendre**. Un échantillon ciblé ne donne jamais un taux.
- La méthode : lire un échantillon, noter librement ce qui échoue, regrouper les notes en quelques types d'échec, puis compter chaque type par cohorte (*cohort*), un groupe de tâches qui partagent un trait.
- Un modèle peut étiqueter le reste des traces, en volume avec la Message Batches API. Compare ses étiquettes à des étiquettes humaines, type par type, avant de croire ses comptes.
- Le **lift** dit où chercher, les **échecs évitables** disent quoi réparer d'abord. Croise les cohortes : la cause est parfois à l'intersection de deux traits.
- Certains problèmes n'existent qu'**entre** les traces. Regroupe-les par session, par client ou par tâche avant de compter.

## Pourquoi lire ne suffit plus

Un agent de service client traite 20 000 tâches par jour. Chaque tâche laisse une trace : le récit, étape par étape, de ce que l'agent a fait, avec ses appels au modèle et aux outils. [La télémétrie](#/m/telemetrie) explique comment la produire. Un ingénieur qui lit une trace par minute en lit 400 dans sa journée, soit 2 % du trafic.

Lire quelques traces reste indispensable : c'est ainsi qu'on découvre à quoi ressemble un échec. Mais la lecture ne répond pas aux deux questions qui comptent : combien de tâches sont touchées, et lesquelles ? Un problème systémique a une cause commune, qui touche tout un groupe de tâches. Il s'établit par un compte, jamais par un exemple.

L'objectif officiel nomme trois outils pour y arriver.

| Terme de l'examen | Ce que c'est | Ce qu'il apporte |
|---|---|---|
| *Sampling strategy* | La règle qui choisit quelles traces garder et lire : l'échantillonnage | Un volume lisible, sans fausser la réponse |
| *Aggregation* | Un calcul sur beaucoup de traces : un compte, un taux, une somme, un p95 | Ce qu'aucune trace ne montre seule |
| *Failure-cohort analysis* | La comparaison du taux d'échec entre groupes de tâches | L'endroit où chercher, et le poids du problème |

L'analyse suit toujours le même chemin. Le reste de la leçon le parcourt sur un seul cas.

```flow
title: De la lecture au compte, puis à la décision
caption: Les trois premières étapes se font à la main, sur peu de traces. Les suivantes portent sur tout le trafic.
dir: TB
node a "Tirer un échantillon\nselon la question posée" data
node b "Lire, et noter librement\nce qui échoue" human
node c "Regrouper les notes\nen types d'échec" human
node d "Faire étiqueter le reste\npar un modèle vérifié" claude
node e "Compter par cohorte\nlift, échecs évitables" code
node f "Chiffrer et décider\npuis surveiller" ok
a -> b
b -> c
c -> d
d -> e
e -> f
```

## Choisir l'échantillon selon la question

Échantillonner (*sampling*), c'est ne garder ou ne lire qu'une partie des traces. Aucun échantillon n'est le meilleur : chacun répond à une question.

| Ta question | Échantillon | Comment le tirer | Ce qu'il ne sait pas faire |
|---|---|---|---|
| Quel est le taux d'échec ? | **Au hasard** (*random*) | Chaque tâche a la même chance d'être gardée. La décision se prend dès son départ (*head sampling*) | Montrer les échecs rares : à 1 % d'échecs, 1 000 traces en contiennent dix |
| Comment va ce petit segment ? | **Stratifié** (*stratified*) | Un quota par segment : 200 traces par langue, par type de tâche ou par tenant (une entreprise cliente) | Donner un taux global sans correction. Il faut connaître les segments d'avance |
| Pourquoi ça échoue ? | **Ciblé sur les échecs** (*failure-focused*) | On garde tout ce qui porte un signe d'échec, une fois la trace terminée (*tail sampling*) | Donner un taux : il ne contient presque que des échecs |

```stack
title: L'échantillon ciblé trouve les échecs et fausse le taux
caption: Head : tirage au hasard, au départ. Tail : tri à la fin de la trace. En vert, les succès. En rouge, les échecs.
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

**Pourquoi un échantillon ciblé ne donne jamais un taux.** Un taux est une division, et le tri a changé le diviseur. Ici, l'échantillon ciblé affiche 50 % d'échecs. Garde 10 % des succès au lieu de 1 %, et il en affiche 9 %. Le chiffre décrit ta règle de tri, pas ton système. Le vrai taux est resté à 1 %.

Si tu n'as que cet échantillon, repondère (*reweight*) : donne à chaque trace un poids égal à l'inverse de sa probabilité de tirage. Un échec compte pour 1, puisque tous sont gardés. Un succès compte pour 100, puisqu'un sur cent est gardé. Cela donne 1 000 échecs sur 1 000 + 990 × 100 = 100 000 tâches, soit 1 %. Garde donc la **probabilité de tirage** dans un attribut de chaque trace.

Le même piège guette l'échantillon stratifié. Avec 200 traces par langue, le néerlandais pèse autant que le français, alors qu'il fait 2 % du trafic. Chaque segment se lit seul, avec une précision correcte. Pour un taux global, pondère chaque segment par sa part réelle du trafic.

En pratique, combine les trois : des **métriques sur 100 %** du trafic, un petit **tirage au hasard** pour les taux de qualité, et un tirage **ciblé sur les échecs** pour l'enquête.

### Une seule décision par tâche

Une trace à trous aide peu, car la cause est souvent dans le morceau jeté. Tu vois l'orchestrateur recevoir un résultat vide, et rien du subagent qui l'a produit. Décide une fois, à la racine, et transmets la décision aux subagents avec le drapeau `sampled` de l'en-tête [`traceparent`](#/m/telemetrie). Dans les SDK OpenTelemetry, le sampler `ParentBased` applique la décision reçue. Pour garder 10 % des tâches, règle `OTEL_TRACES_SAMPLER=parentbased_traceidratio` et `OTEL_TRACES_SAMPLER_ARG=0.1`. L'API Claude suit le même drapeau : s'il est à zéro dans l'en-tête d'une requête, elle n'émet aucun span pour cette requête. Ce tirage précède le collecteur, le service qui reçoit les traces : un tail sampling n'y verrait que ces 10 %.

```stack
title: Deux tirages séparés à 10 % ne laissent que 1 % de traces entières
caption: Deux services gardent chacun 10 % des traces, au hasard. En vert, les traces entières. En rouge, celles dont un service a jeté sa partie.
row "Chaque service tire de son côté : 1 % de traces entières"
seg "" 1 ok
seg "18 % coupées" 18 danger
seg "81 % jetées" 81 plain
row "Une décision à la racine : 10 % de traces entières"
seg "10 %" 10 ok
seg "90 % jetées" 90 plain
```

::: trap Le tail sampling coupe les longues tâches
Dans le collecteur OpenTelemetry, le tail sampling attend 30 secondes par défaut (`decision_wait`) avant de décider. Une tâche d'agent dure souvent plusieurs minutes. La décision tombe alors sur une trace incomplète, avant l'échec. Les spans suivants (les étapes qui arrivent après) héritent de cette décision, ou sont jugés à part si le collecteur l'a déjà oubliée. Allonge l'attente, prévois la mémoire, et envoie tous les spans d'une trace à la **même** instance du collecteur. La note d'un juge ou d'un client arrive souvent bien plus tard. Conserve, pour toutes les tâches, un événement final léger, sans contenu, à étiqueter après coup.
:::

## Le cas : lire, noter, regrouper

Un agent de service client traite 20 000 tâches par jour pour une boutique en ligne : suivi de commande, changement d'adresse, remboursement. Un routeur envoie les demandes jugées simples vers une route économique, servie par `claude-haiku-5-5` avec un system prompt raccourci. Les autres vont à `claude-sonnet-5-6`. Depuis trois semaines, les conseillers disent rappeler plus de clients. Aucune alerte n'a sonné.

**1. Tirer au hasard.** Tu veux d'abord un taux, donc un tirage au hasard : 200 tâches d'hier. L'issue de chacune se vérifie dans les systèmes, pas dans la réponse de l'agent. Le remboursement existe-t-il ? Le dossier a-t-il été rouvert dans la semaine ? Résultat : 24 échecs sur 200, soit 12 %, à 4,5 points près.

Voici douze des 200 lignes, dont cinq des 24 échecs.

| Trace | Tâche | Segment | Modèle servi | Tours | `stop_reason` | Erreurs d'outil | Issue |
|---|---|---|---|---|---|---|---|
| t-0412 | Suivi | Particulier | sonnet-5-6 | 3 | `end_turn` | 0 | Réussie |
| t-0418 | Remboursement | Particulier | haiku-5-5 | 4 | `end_turn` | 0 | **Échec** |
| t-0425 | Adresse | Professionnel | haiku-5-5 | 2 | `end_turn` | 0 | Réussie |
| t-0431 | Remboursement | Professionnel | sonnet-5-6 | 6 | `end_turn` | 0 | Réussie |
| t-0437 | Suivi | Particulier | haiku-5-5 | 3 | `end_turn` | 2 | **Échec** |
| t-0440 | Remboursement | Particulier | haiku-5-5 | 3 | `end_turn` | 0 | **Échec** |
| t-0446 | Suivi | Professionnel | sonnet-5-6 | 9 | `max_tokens` | 0 | **Échec** |
| t-0452 | Adresse | Particulier | haiku-5-5 | 2 | `end_turn` | 0 | Réussie |
| t-0459 | Remboursement | Professionnel | haiku-5-5 | 4 | `end_turn` | 0 | **Échec** |
| t-0463 | Suivi | Particulier | haiku-5-5 | 2 | `end_turn` | 0 | Réussie |
| t-0470 | Remboursement | Particulier | sonnet-5-6 | 7 | `end_turn` | 1 | Réussie |
| t-0478 | Adresse | Professionnel | sonnet-5-6 | 3 | `end_turn` | 0 | Réussie |

**2. Lire chaque échec, et noter librement.** Pas de catégories à ce stade : une phrase par échec, avec tes mots, sur ce que tu vois dans la trace.

| Trace | Note libre |
|---|---|
| t-0418 | Annonce « votre remboursement est lancé ». Aucun appel à `creer_remboursement` dans la trace |
| t-0437 | `chercher_commande` échoue deux fois sur un délai dépassé. L'agent s'excuse et s'arrête |
| t-0440 | Promet le remboursement sous cinq jours. L'outil n'est jamais appelé |
| t-0446 | Réponse coupée au milieu du récapitulatif, au neuvième tour |
| t-0459 | Confirme le remboursement. Toujours aucun appel d'outil |

Regarde les colonnes techniques de t-0418, t-0440 et t-0459 : `end_turn`, aucune erreur d'outil, un nombre de tours ordinaire. Rien ne les distingue d'une réussite, sauf l'issue. À l'inverse, t-0470 porte une erreur d'outil et réussit : l'agent a réessayé.

**3. Regrouper les notes en types d'échec.** Une fois les 24 notes écrites, des familles apparaissent. Donne à chacune un nom et une définition qu'un collègue appliquerait comme toi. Cette liste est ta *failure taxonomy*.

| Type d'échec | Définition | Échecs sur 24 |
|---|---|---|
| Action annoncée, jamais faite | L'agent confirme une action, et la trace ne contient pas l'appel d'outil qui la réalise | 13 |
| Outil en erreur, abandon | Un outil échoue, et l'agent s'arrête sans autre essai ni transfert à un humain | 5 |
| Réponse coupée | Le `stop_reason` vaut `max_tokens` | 3 |
| Mauvaise commande | L'agent agit sur une autre commande que celle du client | 2 |
| Autre | Aucun des types précédents | 1 |

Garde une liste courte, et une ligne « autre ». Si cette ligne grossit, relis ses traces : un type te manque.

**4. Une hypothèse, pas encore un fait.** Sur les 13 échecs du premier type, 12 sont des remboursements servis par `claude-haiku-5-5`. La piste est sérieuse. Mais 13 traces ne disent pas combien de clients sont touchés chaque jour, ni si d'autres groupes le sont. Il faut compter sur tout le trafic, donc étiqueter bien plus que 24 échecs.

## Étiqueter des milliers de traces

Hier, environ 2 400 tâches ont échoué : 12 % de 20 000. Personne ne va les lire. Un modèle peut poser sur chacune une étiquette de ta liste, à trois conditions.

**La liste vient d'abord, et elle vient de ta lecture.** Sans liste fermée, rien ne garantit que deux lots de traces soient classés avec les mêmes catégories, et les comptes ne s'additionnent plus. Donne au modèle tes types, leur définition et deux exemples de chacun. Demande une seule étiquette. Avec les structured outputs, un schéma JSON dont le champ `type` est une énumération (`enum`) impose ce format. Ce qui se lit dans un champ ne se demande pas à un modèle : « réponse coupée » est une simple requête sur `stop_reason`.

**Le volume passe par la Message Batches API.** L'étiquetage n'attend pas de réponse immédiate. Cette API traite les requêtes en différé, à moitié prix. Un lot (*batch*) contient jusqu'à 100 000 requêtes ou 256 Mo. La plupart des lots finissent en moins d'une heure. Les résultats peuvent revenir dans le désordre : mets l'identifiant de la trace dans le `custom_id` de chaque requête pour les rattacher. Ils restent téléchargeables 29 jours.

**L'étiqueteur se vérifie avant ses comptes.** Une personne étiquette un échantillon sans voir la réponse du modèle, avec une vingtaine de cas par type. Puis tu compares **type par type**.

::: example Un accord global de 88 %, et un type inutilisable
| Type | Même étiquette que l'humain | Accord |
|---|---|---|
| Action annoncée, jamais faite | 19 sur 20 | 95 % |
| Outil en erreur, abandon | 20 sur 20 | 100 % |
| Réponse coupée | 20 sur 20 | 100 % |
| Mauvaise commande | 11 sur 20 | 55 % |
| Total | 70 sur 80 | 88 % |

Le total rassure. Pourtant, les comptes de « mauvaise commande » ne valent rien : le modèle se trompe presque une fois sur deux. Précise la définition ou fusionne ce type avec un autre, puis recommence. Le compte du premier type, lui, est fiable.
:::

Refais cette vérification dès que le modèle ou le prompt d'étiquetage change. C'est la discipline d'[un LLM-as-judge](#/m/juge-llm), appliquée à un classement.

**Sans exposer le contenu.** Retire les données personnelles **avant** d'envoyer la trace au modèle, demande une étiquette plutôt qu'un résumé, et ne garde que cette étiquette. N'affiche que des groupes assez grands pour que personne n'y soit reconnu. Anthropic analyse ainsi l'usage de Claude, avec un outil nommé Clio, devenu Anthropic Insights en août 2026. Note aussi que la Message Batches API, qui conserve ses résultats 29 jours, n'est pas éligible à la zero data retention.

## Compter par cohorte

Une cohorte réunit les tâches qui partagent un trait : un type de tâche, un outil, une langue, un tenant, un modèle servi, une version de prompt. Une cohorte d'échecs (*failure cohort*) est une cohorte où les échecs se concentrent. Chaque trait doit être un attribut de tes traces : on ne compte pas par un trait qu'on n'a pas enregistré. Dans les spans de l'API Claude, `gen_ai.response.model` donne par exemple le modèle qui a vraiment servi la requête.

Pour chaque cohorte, la grandeur utile est le **lift** : son taux d'échec, divisé par le taux d'échec global.

::: example Le volume trompe, le lift éclaire, le croisement trouve
Les 20 000 tâches d'hier comptent 2 400 échecs, donc un taux global de 12 %.

| Cohorte | Tâches | Échecs | Taux | Part des échecs | Lift |
|---|---|---|---|---|---|
| Route économique (`claude-haiku-5-5`) | 12 000 | 1 840 | 15,3 % | 76,7 % | 1,3 |
| Segment professionnel | 6 000 | 730 | 12,2 % | 30,4 % | 1,0 |
| Remboursements | 5 000 | 1 450 | 29 % | 60,4 % | 2,4 |
| Remboursements sur la route économique | 2 000 | 1 240 | 62 % | 51,7 % | 5,2 |

La route économique figure dans les trois quarts des échecs, mais elle sert aussi 60 % des tâches : avec un lift de 1,3, presque rien ne la désigne. Les remboursements échouent 2,4 fois plus que la moyenne. Le **croisement** des deux traits donne la réponse : ces 2 000 tâches échouent cinq fois plus que la moyenne, et portent la moitié de tous les échecs. Hors de ce croisement, les remboursements échouent à 7 % et la route économique à 6 %.
:::

Voilà le problème qu'aucune trace ne montrait. Chaque trace de cette cohorte ressemble à une réussite polie. Et ni la route ni le type de tâche, pris seul, ne la désignait nettement.

```matrix
title: Le lift dit où chercher, le volume dit combien ça pèse
caption: Lift : taux d'échec du groupe divisé par le taux global. À 1, le groupe échoue comme la moyenne.
x "Part de tous les échecs" "petite" "grande"
y "Lift" "proche de 1" "élevé"
tl "Problème local" "Un petit tenant échoue souvent, mais envoie peu de tâches. À corriger ensuite, sauf si un cas est grave." data
tr "Cause à creuser d'abord" "Les remboursements de la route économique échouent souvent et pèsent lourd." danger
bl "Bruit de fond" "Ces tâches échouent comme les autres, et pèsent peu. À surveiller, sans plus."
br "Faux suspect, le plus souvent" "La route économique est seulement très utilisée. Calcule quand même ses échecs évitables." ok
```

Pour choisir **quoi réparer en premier**, le lift ne suffit pas. Calcule les **échecs évitables** (*avoidable failures*) : le nombre de tâches de la cohorte, multiplié par l'écart entre son taux d'échec et celui du reste.

```stack
title: La cohorte la plus malade n'est pas toujours la première à soigner
caption: Échecs par jour de deux groupes de tâches. En violet, ceux qu'ils auraient au taux du reste du trafic, 3 %. En rouge, les échecs en trop, donc évitables.
row "1 500 tâches, 40 % d'échecs : 600 échecs"
seg "555 évitables" 555 danger
seg "" 45 data
seg "" 2550 plain
row "45 000 tâches, 7 % d'échecs : 3 150 échecs"
seg "1 800 évitables" 1800 danger
seg "1 350 au taux normal" 1350 data
```

Sur cette autre plateforme, la première cohorte a le lift le plus haut, 7,5 contre 1,3, pour un taux global de 5,3 %. Ramener la seconde au taux normal évite pourtant trois fois plus d'échecs.

Tous les échecs n'ont pas la même **gravité** (*severity*). Multiplie donc les échecs évitables par le **coût d'un cas** : temps de reprise, argent perdu, client parti. Un dommage grave et **irréversible** passe devant, même avec un total plus petit, comme dans [le registre des risques](#/m/risques). Ajoutons un échec rare à ces deux cohortes :

| Échec | Évitables par jour | Coût d'un cas | Coût par jour | Priorité |
|---|---|---|---|---|
| Virement vers un mauvais compte | 1 | 900 $, perdus | 900 $ | **1**, car irréversible |
| Première cohorte : montant mal lu | 555 | 4 $ | 2 220 $ | **2** |
| Seconde cohorte : tableau mal présenté | 1 800 | 0,20 $ | 360 $ | **3** |

Vérifie enfin si deux cohortes se recouvrent. Si un tenant n'envoie que des remboursements simples, sa cause est sans doute déjà trouvée.

## Agréger au-delà d'une trace

Jusqu'ici, chaque trace comptait pour une tâche, indépendante des autres. Certains problèmes n'existent qu'**entre** les traces d'une même session, d'un même client ou d'une même tâche. Chaque trace, lue seule, est normale. Il faut donc regrouper avant de calculer, ce qui suppose un identifiant commun sur chaque trace. Dans une session Managed Agents, par exemple, les spans peuvent se répartir dans plusieurs traces : l'attribut `anthropic.session.id` les rassemble. Dans ton propre code, pose toi-même l'identifiant de la session, du client et de la tâche.

| Problème | Chaque trace, lue seule | L'agrégation qui le révèle |
|---|---|---|
| Le même travail fait plusieurs fois | Chaque subagent a bien travaillé | Appels identiques (même outil, mêmes arguments) entre les subagents d'une même tâche |
| Des tours qui s'allongent lentement | Une tâche un peu longue | Médiane et p95 des tours par tâche, semaine après semaine, à type de tâche égal |
| Une tempête de retries (*retry storm*) | Une erreur, puis un nouvel essai raisonnable | Tentatives par demande d'origine, et appels par client et par minute |
| Un coût concentré | Une tâche un peu chère | Part de la dépense prise par les 5 % de tâches les plus chères |
| Un léger recul après un déploiement | Un échec banal | Taux d'échec par version, à segment égal |
| La panne d'une seule route | Une erreur isolée | Taux d'échec par région, plateforme et modèle servi |

::: example Trois subagents, une seule recherche
Un orchestrateur confie une étude à trois subagents, en parallèle. Chacun rend un bon rapport après 15 recherches web. Regroupe leurs trois traces par tâche et compare les requêtes.

```stack
title: Trois traces normales, et plus de la moitié du travail en double
caption: Recherches web d'une même tâche. En vert, les recherches différentes. En rouge, celles qu'un autre subagent a aussi faites.
row "Une trace, lue seule : 15 recherches, toutes utiles"
seg "15 recherches" 15 ok
seg "" 30 plain
row "Les trois traces, regroupées par tâche : 45 recherches"
seg "19 différentes" 19 ok
seg "26 en double" 26 danger
```

Le défaut n'est dans aucun des trois subagents. Il est dans le brief de l'orchestrateur, qui ne répartit pas les sujets ([les systèmes multi-agents](#/m/multi-agents)).
:::

Les deux autres problèmes se lisent de la même façon. En mars, un suivi de commande prend 4 tours en médiane. En juin, il en prend 7. Aucune trace de juin ne choque, mais la courbe hebdomadaire monte régulièrement depuis l'ajout d'un outil, et le coût la suit. Quant à la tempête de retries, elle empile des essais raisonnables : l'agent réessaie trois fois l'outil de paiement, l'orchestrateur relance trois fois la tâche, le client renvoie trois fois sa demande. Aucune trace ne contient plus de trois tentatives, et le service de paiement reçoit 27 appels pour une seule demande. [La fiabilité](#/m/fiabilite) explique comment la borner.

L'agrégation sert aussi à trancher quand les témoignages se contredisent. En août 2025, une erreur de routing chez Anthropic a touché environ 0,8 % des requêtes de Claude Sonnet 4, puis 16 % à la pire heure. Beaucoup d'utilisateurs ne voyaient rien d'anormal.

## Quantifier, puis agir

Trois traces montrent le même défaut : cela ne dit rien de sa fréquence. Pour savoir si le problème est systémique, tire 200 tâches au hasard dans la cohorte et compte. Si 30 ont le défaut, il touche 15 % de la cohorte, à cinq points près. À l'inverse, zéro défaut sur 200 ne prouve pas l'absence : le vrai taux peut encore atteindre 1,5 %, soit 3 divisé par 200. C'est la règle des 3/n (*rule of three*). Ces deux marges valent pour 95 % de confiance.

Un problème quantifié tient en une phrase. Dans notre cas : « Sur la route économique, 62 % des remboursements échouent, soit 1 240 par jour, et presque toujours de la même façon : annoncés au client, jamais créés. » Les échecs évitables complètent la phrase. Le reste du trafic échoue à 6,4 %. Ramener la cohorte à ce taux éviterait 2 000 × (62 % − 6,4 %), soit environ 1 100 échecs par jour. Chacun finit par un rappel de six minutes : 110 heures de conseiller par jour.

La cause se trouve alors vite, en comparant les deux routes : le system prompt raccourci a perdu la consigne « crée le remboursement avant de le confirmer ». La décision suit. Les remboursements repartent tout de suite vers l'autre route, puis la consigne est rétablie. Le routeur, lui, reste en place : ses autres tâches échouent à 6 %, comme le reste.

**De la découverte à l'action.** Une cohorte trouvée puis oubliée se retrouvera dans six mois. Ses traces deviennent des cas de régression dans [tes evals](#/m/evals) : la correction se vérifie dessus, et chaque version suivante les repasse. Son défaut devient un signal à [superviser](#/m/monitoring) : ici, la part des remboursements confirmés sans appel à `creer_remboursement`, avec sa courbe et son seuil.

::: case Trois points de satisfaction en moins, aucun incident
**Situation.** Un assistant d'assurance traite 40 000 dossiers par jour. Trois semaines après un changement de modèle, la satisfaction a baissé de trois points. La disponibilité et le p95 sont stables, le coût a baissé de 8 %. Un responsable lit cinq conversations, conclut que « le nouveau modèle est moins empathique », et demande un rollback.

**Ce qu'on élimine.** Le mélange de trafic, le juge et sa rubric n'ont pas changé. Cinq mauvaises conversations choisies exprès ne mesurent rien.

**Ce qu'on constate.** Les réponses coupées par `max_tokens` sont passées de 0,3 % à 6 %. Le lift atteint 9 sur les demandes avec pièces jointes et effort élevé, et reste sous 1 partout ailleurs. La baisse de coût vient du tarif du nouveau modèle, moins cher au token. Une réponse coupée, elle, se paie jusqu'au plafond.

**Décision.** Relever `max_tokens` sur cette route, puisque le nouveau modèle y écrit plus de tokens de thinking. Compter ces coupures comme des échecs dans le SLI de réponse exploitable, l'indicateur de service. Ajouter une sonde avec pièce jointe et une alerte sur la répartition des `stop_reason`.

**Ce qu'on n'a pas fait.** Un rollback complet aurait masqué la cause et perdu les gains sur les autres cohortes.
:::

## Pièges d'examen

- **« Lire davantage de traces »** ne dit pas si un problème est systémique. Il faut compter par cohorte.
- **« La plupart des échecs passent par l'outil X »** ne prouve rien sans la part de l'outil X dans le trafic total.
- **« Calculer le taux d'échec sur les traces gardées »** est faux si le tri garde surtout les échecs. Tire au hasard, ou repondère.
- **« Demander à un modèle de classer les échecs »** ne vaut rien sans une liste de types tirée d'une lecture humaine, ni sans contrôle de ses étiquettes type par type.
- **« Corriger la cohorte au lift le plus élevé »** oublie le volume et la gravité. Compare les échecs évitables et le coût d'un cas.
- **« Chaque trace est normale, donc tout va bien »** ignore ce qui n'existe qu'entre les traces : doublons, tours qui s'allongent, tempête de retries.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Échantillon au hasard | Il donne un taux juste. Presque tous les échecs rares y manquent |
| Échantillon stratifié | Un quota par segment, pour voir les petits. Taux global : pondérer par la part réelle |
| Échantillon ciblé sur les échecs | Pour trouver les causes. Jamais un taux, sauf repondéré par l'inverse de la probabilité de tirage |
| Head sampling | Tirage au départ de la trace, en général au hasard |
| Tail sampling | Tri à la fin : échecs gardés. Attente de 30 s par défaut (`decision_wait`), à allonger pour un agent |
| Traces entières | Une décision à la racine, suivie par tous grâce au drapeau `sampled` de `traceparent` |
| Ordre de la méthode | Lire un échantillon, noter, regrouper en types, étiqueter le reste, compter par cohorte |
| Étiquetage en volume | Message Batches API : différé, moitié prix, 100 000 requêtes ou 256 Mo par lot, `custom_id` pour rattacher |
| Contrôle de l'étiqueteur | Étiquettes humaines faites sans voir les siennes, comparées type par type |
| Lift | Taux d'échec de la cohorte / taux global. Élevé, il dit où chercher |
| Échecs évitables | Tâches × (taux de la cohorte − taux du reste) |
| Priorité d'une correction | Échecs évitables × coût d'un cas. Un dommage grave et irréversible passe devant |
| Entre les traces | Regrouper par session, client ou tâche : doublons, tours qui s'allongent, tempête de retries |
| Zéro défaut sur n tâches | Le vrai taux peut atteindre 3 / n, à 95 % de confiance |
| Après la découverte | La cohorte devient des cas de régression dans les evals, et un signal supervisé |

**Le réflexe** : combien de tâches, dans quelle cohorte, et mesuré sur quel échantillon ?
