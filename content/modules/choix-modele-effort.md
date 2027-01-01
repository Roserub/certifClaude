---
id: choix-modele-effort
title: Choisir le modèle et l'effort
summary: Une méthode pour trancher sous contraintes, dire pourquoi chaque autre option échoue, et mesurer au coût par tâche réussie plutôt qu'au prix du token.
intro: "Deux réglages pèsent sur la qualité et le prix : le modèle choisi et l'effort, c'est-à-dire la quantité de travail que Claude met dans sa réponse."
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

- Élimine d'abord, compare ensuite. La **contrainte limitante** (*binding constraint*) est la limite qui réduit vraiment la liste des options.
- Une réponse complète dit pourquoi l'option retenue passe **et** quelle limite chaque autre option viole.
- L'**effort**, le réglage de la profondeur de travail de Claude, s'essaie avant de changer de modèle. C'est un seul paramètre, sans nouveau composant à exploiter.
- L'unité de comparaison est le **coût par tâche réussie** (*cost per successful task*), échecs compris. Le prix du token ne suffit pas à décider.
- Un montage à plusieurs modèles (routeur, cascade, orchestrateur) ne se justifie que s'il **bat un modèle unique bien réglé**, sur tes données.

La gamme est décrite dans [les modèles](#/m/modeles). Ici, on décide.

## Trouver la contrainte limitante

Un assistant d'aide en ligne a trois limites. Il doit répondre juste dans au moins 92 % des cas. Son p95, le délai que 95 % des réponses respectent, ne doit pas dépasser 3 secondes. Et une requête doit coûter 0,010 $ au plus. L'équipe a mesuré cinq configurations sur le même jeu de test. Les chiffres sont illustratifs.

| Modèle et effort | Qualité | p95 | Coût | Verdict |
|---|---|---|---|---|
| Haiku, `medium` | 86 % | 1,1 s | 0,001 $ | Rejeté : 6 points sous le seuil de qualité |
| **Sonnet, `low`** | **93 %** | **2,1 s** | **0,006 $** | **Retenu : passe les trois limites** |
| Sonnet, `medium` | 95 % | 3,4 s | 0,009 $ | Rejeté : p95 dépassé de 0,4 s |
| Opus, `low` | 96 % | 3,9 s | 0,013 $ | Rejeté : p95 et coût dépassés |
| Fable, `high` | 97 % | 9 s | 0,050 $ | Rejeté : p95 et coût dépassés |

La latence est ici la contrainte limitante : elle seule élimine Sonnet `medium`. Sans cette limite, Sonnet `medium` coûterait 0,003 $ de plus par requête que Sonnet `low`, et éviterait 2 échecs sur 100. Il serait préférable dès qu'un échec coûte plus de 0,15 $ (0,003 $ / 2 %). Mais une **limite dure** (*hard constraint*) est un seuil que la solution n'a pas le droit de franchir. Au-delà du seuil, les points de qualité en plus ne comptent **pas**.

Passe les limites en revue dans cet ordre :

1. **Ce qui interdit** : la durée de conservation des données, la région, la plateforme, une fonction absente du modèle. Changer l'effort ou le prompt n'y change rien.
2. **Ce qui plafonne** : le p95, le budget mensuel, le débit. Un réglage peut faire repasser sous la limite.
3. **Ce qui se négocie** : la qualité au-delà du seuil, le confort, la simplicité d'exploitation.

```flow
title: Élimine d'abord, compare ensuite, renégocie en dernier
caption: Filtrer, c'est écarter ce qui est interdit : durée de conservation des données, région, fonction absente. Une limite dure porte sur le délai, le budget ou la qualité.
dir: TB
node f "Filtrer\nconservation, région, fonctions" plain
node m "Mesurer sur tes cas\nqualité, p95, coût" code
node l "Éliminer\nce qui viole une limite dure" danger
node q "Reste-t-il\nune option ?" plain
node c "Choisir\nle coût le plus bas\npar tâche réussie" ok
node e "Changer un réglage\nl'effort, puis le modèle, et mesurer" claude
node n "Renégocier la limite\navec son responsable" human
f -> m
m -> l
l -> q
q -> c "oui"
q -> e "non"
e -> c "une option passe"
e -> n "rien ne passe"
```

La dernière branche compte. Si rien ne passe, ne viole pas une limite en silence. Présente le compromis (*trade-off*) au responsable de cette limite, chiffres à l'appui : « à 3 s et 0,010 $, on plafonne à 93 % ; à 4 s et 0,013 $, on atteint 96 % ».

## Compter par tâche réussie

Le prix par requête trompe dès qu'un échec coûte quelque chose. Prends 100 000 documents à traiter par mois. Un échec demande une reprise humaine à 1,50 $.

| | Modèle A | Modèle B | Cascade : A, puis B sur les échecs qu'un contrôle fiable détecte |
|---|---|---|---|
| Prix par document | 0,002 $ | 0,020 $ | 0,002 $ puis 0,020 $ |
| Réussite | 90 % | 97 % | 97 % |
| Facture API | 200 $ | 2 000 $ | 400 $ |
| Reprises humaines | 15 000 $ | 4 500 $ | 4 500 $ |
| **Total** | **15 200 $** | **6 500 $** | **4 900 $** |

```stack
title: Les reprises humaines pèsent bien plus que la facture d'API
caption: Coût par mois. En rose, à gauche, la facture d'API. La cascade essaie A, puis B quand un contrôle détecte un échec.
row "Modèle A : 200 $ d'API"
seg "" 200 claude
seg "Reprises humaines" 15000 danger "15 000 $"
row "Modèle B : 2 000 $ d'API"
seg "API" 2000 claude
seg "Reprises" 4500 danger "4 500 $"
seg "8 700 $ de moins que A" 8700 plain
row "Cascade, A puis B : 400 $ d'API"
seg "" 400 claude
seg "Reprises" 4500 danger "4 500 $"
seg "10 300 $ de moins que A" 10300 plain
```

Le modèle A, « dix fois moins cher », coûte plus du double. La cascade paie A pour tous les documents (200 $), puis B pour les 10 000 que A rate (200 $). Le tableau suppose que B en réussit 7 000. Une cascade n'a d'intérêt qu'avec un **contrôle** qui détecte les échecs. S'il ne repère que la moitié des échecs de A, 5 000 documents faux partent en production sans que personne ne les voie.

L'effort se choisit avec le même calcul. Anthropic a mesuré la réussite et le coût ci-dessous pour Opus 5.5, sur un extrait de SWE-bench Pro, un jeu de tâches de code. Le test a tourné une seule fois à `xhigh`, deux fois aux autres niveaux. Les trois colonnes « Total » sont un calcul de ce cours. Exemple à `low`, avec un échec à 8 $ : 0,11 $ de modèle + 12,6 % d'échecs × 8 $ = 1,12 $. Ces chiffres changent d'une génération de modèles à l'autre, donc retiens la forme de la courbe et refais la mesure.

| Effort | Tâches résolues | Coût du modèle par tâche | Total si un échec coûte 1 $ | Total à 8 $ l'échec | Total à 50 $ l'échec |
|---|---|---|---|---|---|
| `low` | 87,4 % | 0,11 $ | **0,24 $** | 1,12 $ | 6,41 $ |
| `medium` | 92,8 % | 0,21 $ | 0,28 $ | 0,79 $ | 3,81 $ |
| `high` | 95,3 % | 0,29 $ | 0,34 $ | **0,67 $** | 2,64 $ |
| `xhigh` | 96,7 % | 0,74 $ | 0,77 $ | 1,00 $ | **2,39 $** |

```stack
title: Quand un échec coûte 8 $, l'effort high revient le moins cher
caption: Coût par tâche. Plus l'effort monte, plus le modèle coûte et moins les échecs coûtent. En pointillés, le gain par rapport à l'effort low.
row "Effort low : 1,12 $"
seg "Modèle" 11 claude "0,11 $"
seg "Échecs" 100.8 danger "1,01 $"
row "Effort medium : 0,79 $"
seg "Modèle" 21 claude "0,21 $"
seg "Échecs" 57.6 danger "0,58 $"
seg "Gain" 33.2 plain "0,33 $"
row "Effort high : 0,67 $"
seg "Modèle" 29 claude "0,29 $"
seg "Échecs" 37.6 danger "0,38 $"
seg "Gain" 45.2 plain "0,45 $"
row "Effort xhigh : 1,00 $"
seg "Modèle" 74 claude "0,74 $"
seg "Échecs" 26.4 danger "0,26 $"
seg "Gain" 11.4 plain "0,11 $"
```

Avec le même modèle et la même courbe, trois coûts d'échec donnent trois réponses différentes. Le bon effort dépend du **coût d'un échec pour le métier**. C'est une décision fondée sur la valeur (*value-based decision*) : chaque point de qualité en plus doit rapporter davantage qu'il ne coûte.

::: key
Pour comparer deux options qui respectent les limites dures, calcule pour chacune : **coût du modèle + taux d'échec × coût d'un échec**.
:::

Cette formule suppose qu'une personne reprend chaque échec. Si tu abandonnes ou relances les tâches ratées, divise plutôt le coût d'un essai par le taux de réussite. À 0,20 $ l'essai et 80 % de réussite, une tâche réussie coûte 0,25 $.

Regarde aussi la **queue de distribution** (*tail*), c'est-à-dire les cas les plus lourds. Quelques tâches difficiles peuvent faire une grosse part de la dépense : dans un test d'Anthropic, deux problèmes sur vingt en portaient 43 %. Compare donc aussi les options sur les 10 % de cas les plus durs de ton jeu de test, pas seulement sur le cas médian.

## L'effort avant l'architecture

Selon la documentation d'Anthropic, régler l'effort fonctionne souvent mieux que changer de modèle. L'effort est un paramètre de la requête. Il agit sur le thinking (la réflexion avant la réponse), le texte et le nombre de tool calls, donc sur la qualité, la latence et le coût à la fois. Plus il est bas, moins Claude vérifie son travail.

| Niveau | Point de départ pour |
|---|---|
| `low` | Tâches simples, subagents, latence serrée |
| `medium` | Travail d'agent courant, bon équilibre |
| `high` | Raisonnement complexe, code difficile |
| `xhigh` | Agents autonomes de longue durée |
| `max` | Raisonnement le plus profond. Mesure d'abord les autres niveaux, car il peut coûter bien plus sans rien apporter |

Sur la Messages API, le niveau par défaut dépend du modèle. C'est `medium` pour Haiku 5.5, Sonnet 5.6, Opus 5.5 et Opus 5.6. C'est `high` pour les autres modèles qui acceptent ce paramètre, dont Fable 5.2. Dans Claude Code et les Managed Agents, il peut être différent. Écris donc le niveau voulu, pour qu'un changement de modèle ne le modifie pas sans prévenir.

Méthode de mesure, en quatre temps :

1. Prends un jeu de cas réels qui contient des cas **durs**. Si tous les niveaux réussissent tout, tu n'apprends rien.
2. Lance chaque niveau avec un prompt et des outils strictement identiques, chacun dans sa propre session. Seul l'effort varie.
3. Répète chaque cas plusieurs fois. Sur 50 cas, un écart de 2 points tient à un seul cas : c'est du bruit, un effet du hasard.
4. Lis la courbe de la qualité selon l'effort. Si elle est **plate**, prends le niveau bas. Si elle **monte**, tranche avec le coût d'un échec. Si elle change **selon la tâche**, règle l'effort par type de tâche.

La forme de la courbe dépend du travail. Sur les tâches de code de SWE-bench Pro, chaque niveau d'effort en plus augmente la part de tâches résolues. Sur de la recherche documentaire, l'effet varie. Dans un test d'Anthropic, passer de `low` à `medium` n'a rien apporté de mesurable à Fable 5.2. Dans un autre, Opus 5.5 y a gagné 13 points. Mesure donc le modèle que tu déploies.

Quand la qualité manque, monte l'effort, puis passe au niveau de gamme (*tier*) suivant, par exemple de Sonnet à Opus, **en repartant de son effort par défaut**. Quand le coût est trop haut, fais l'inverse : baisse l'effort, puis descends d'un tier. À effort bas, un modèle du tier supérieur égale parfois, presque au même prix, un modèle du tier inférieur à effort haut. Mesure donc les deux.

::: trap Trois faux réglages d'économie
**Baisser `max_tokens`**, la longueur maximale d'une réponse. Claude ne voit pas cette limite. Il ne raccourcit pas son travail, et il est coupé au milieu s'il la dépasse. Tu paies l'échec, puis un nouvel essai.

**Changer de modèle en pleine conversation.** Chaque modèle a son propre cache, donc le nouveau doit retraiter toute la conversation, sans la remise du cache. Le raisonnement déjà produit ne suit pas toujours : l'API retire, sans erreur, les blocs de thinking que le nouveau modèle ne sait pas lire. Confie plutôt la partie concernée à un subagent qui utilise l'autre modèle.

**Changer l'effort de la requête à chaque tour.** Ce changement peut invalider le cache des messages et, selon le modèle, celui des outils et du system prompt. Fixe l'effort au début de la session. Sur la Messages API et les modèles récents, un réglage d'effort par message (en bêta) évite cette perte. Si quelques tours seulement sont difficiles, tu peux aussi les confier à un subagent réglé sur un effort plus haut. Il travaille dans son propre contexte, donc le cache de la conversation principale reste valide.
:::

### Thinking natif ou « réfléchis étape par étape »

Demander à Claude d'écrire son raisonnement dans la réponse (*chain of thought*) était utile avant le thinking, et reste une solution de secours quand il est désactivé. Avec l'adaptive thinking, Claude décide quand et combien réfléchir, dans un espace à part, et l'effort en règle l'ampleur. Redemander ce raisonnement dans la réponse allonge la sortie et mélange brouillon et résultat. Sur certains modèles, la demande peut même être refusée.

Pour plus de réflexion, monte l'effort. Pour comprendre une décision, demande une **justification courte** dans un champ prévu. Pour suivre la dépense, lis le nombre de tokens de thinking dans `usage.output_tokens_details.thinking_tokens`. Si la réponse est coupée parce que le thinking a consommé la limite, relève `max_tokens` ou baisse l'effort.

## Quand plusieurs modèles valent le coup

Un seul modèle bien réglé est la référence (*baseline*). Chaque architecture ci-dessous ajoute un composant, une panne possible et un prompt à maintenir.

| Architecture | Principe | Gagne quand | Échoue quand |
|---|---|---|---|
| **Routing** | Chaque type de tâche a son modèle et son effort | Ton application connaît déjà le type, grâce à l'URL ou à l'écran | Un classifier doit deviner le type, et ses erreurs ou son coût annulent le gain |
| **Cascade** (*model cascade*) | Le petit modèle essaie, le grand reprend les échecs | Un signal d'échec fiable et bon marché existe (tests, schéma, total) | Rien ne signale les échecs du petit modèle, ou le second passage fait dépasser le p95 |
| **Escalade d'effort** (*effort escalation*) | Le même modèle essaie à `low`, puis à `high` en cas d'échec | Ce signal d'échec existe, et un seul modèle suffit | Trop de tâches ont besoin de deux passages |
| **Orchestrateur** (*orchestrator-workers*) | Un grand modèle délègue à de plus petits | Le travail est volumineux et se découpe en parts indépendantes, surtout s'il dépasse une context window | Les étapes dépendent les unes des autres, ou tout tient dans une seule context window |
| **Conseiller** (*advisor*) | Un petit modèle consulte un grand au besoin | Le petit modèle sait reconnaître qu'il bloque | Il ne consulte jamais, ou trop tard. Compare son coût à celui d'un effort plus haut, qui apporte parfois autant |

::: note La confiance déclarée n'est pas un signal d'échec
Demander au petit modèle sa confiance de 0 à 100, puis appeler Opus sous 70, est un piège classique. Un modèle qui se trompe peut se déclarer sûr. Préfère un signal externe : un test, un schéma, un total recalculé, un identifiant retrouvé en base. À défaut, utilise un [juge calibré](#/m/juge-llm) : un autre modèle note les réponses, et tu as vérifié ses notes sur des cas annotés par des humains.
:::

```flow
title: Une cascade saine repose sur un contrôle externe
caption: Du code juge chaque réponse, pas le modèle qui l'a écrite.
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

Deux chiffres décident de la valeur d'une cascade. La part d'échecs que le contrôle détecte protège la qualité. La part de requêtes renvoyées au grand modèle, le taux d'escalade (*escalation rate*), fixe le coût et la latence des cas lents (*tail latency*).

L'escalade d'effort suit la même logique. Sur les tâches de code de SWE-bench Pro, Anthropic a comparé deux politiques. Tout lancer à `high` résout 95,3 % des tâches, pour 0,29 $ par tâche. Tout lancer à `low`, puis relancer les échecs à `high`, en résout environ 97 % pour 0,17 $. Retiens surtout l'économie, car le petit gain de réussite vient du second essai. Deux conditions : un signal d'échec, ici les tests du benchmark, et assez de temps pour deux passages.

Le routing le plus simple est souvent le bon : l'endpoint « résumer un ticket » appelle Haiku, l'endpoint « analyser un incident » appelle Opus. Le type est connu avant l'appel, donc aucun classifier n'est nécessaire.

## Les agents longs : quatre mécanismes à ne pas confondre

Un agent qui travaille deux heures peut rencontrer quatre problèmes différents. À chacun son mécanisme : le mauvais ne règle rien.

| Problème | Mécanisme | Ce qu'il fait | Ce qu'il perd ou coûte |
|---|---|---|---|
| L'agent raisonne trop peu, ou trop | **Effort** | Règle la profondeur et le nombre d'actions | Un effort plus haut est d'ordinaire plus lent et plus cher |
| De vieux résultats encombrent la context window | **Context editing** | Efface d'anciens résultats d'outils ou blocs de thinking | Claude ne voit plus le contenu effacé, et chaque effacement oblige à réécrire du cache |
| La fenêtre est bientôt pleine | **Compaction** | Remplace les anciens échanges par un résumé | Les détails absents du résumé sont perdus |
| L'agent oublie tout entre deux sessions | **Memory tool** | Lit et écrit des fichiers qui survivent à la session | Tu écris le code de stockage, et tu tiens les notes à jour |

```stack
title: Trois mécanismes agissent sur la fenêtre, un seul survit à la session
caption: Contenu de la context window, avec des proportions d'exemple. L'effort n'apparaît pas : il règle le travail, pas la place.
row "Avant : la fenêtre est presque pleine"
seg "Consignes" 14 claude
seg "Anciens résultats d'outils" 36 danger
seg "Résultats récents" 14 code
seg "Échanges" 26 data
seg "Libre" 10 plain
row "Après context editing : les anciens résultats sont effacés"
seg "Consignes" 14 claude
seg "Résultats récents" 14 code
seg "Échanges" 26 data
seg "Libre" 46 plain
row "Après compaction : un résumé remplace l'historique"
seg "Consignes" 14 claude
seg "Résumé" 14 ok
seg "Libre" 72 plain
row "Nouvelle session avec la memory tool : les notes sont relues"
seg "Consignes" 14 claude
seg "Notes" 10 ok
seg "Libre" 76 plain
```

Le context editing sert à **faire de la place**, pas à économiser. Comme il oblige à réécrire le cache, il peut coûter plus qu'il ne rapporte s'il se déclenche souvent. Efface donc rarement, et beaucoup à la fois. La compaction peut, elle, faire économiser sur une longue session : 32 % dans un test d'Anthropic sur un ancien modèle, mais presque rien sur une session courte.

Ne confie une interdiction absolue (« ne jamais toucher au namespace payments ») à aucun de ces mécanismes : un résumé, par exemple, peut l'oublier. Écris-la dans le system prompt pour que Claude la voie, et bloque l'action dans le [harness](#/m/outils-moindre-privilege), ton code autour du modèle, pour qu'elle soit respectée à coup sûr. Les réglages détaillés sont dans [contexte et mémoire](#/m/contexte-memoire).

### Plafonner un agent

Quatre réglages se ressemblent. Deux seulement arrêtent vraiment quelque chose.

| Réglage | Portée | Claude le voit ? | Nature |
|---|---|---|---|
| **Effort** | Toute la sortie : thinking, texte, tool calls | Oui | Tendance, sans maximum |
| `max_tokens` | Une réponse du modèle, thinking compris | Non | Arrêt garanti, même au milieu d'une phrase |
| **Task budget** (en bêta) | Toute la boucle d'agent | Oui, avec un décompte | Indication : Claude règle son rythme et essaie de conclure à temps |
| Plafond dans le harness | Ce que tu veux : tours, dollars, durée | Non, sauf si tu le dis | Arrêt garanti, vérifié entre deux appels |

**L'effort n'est pas un plafond.** À `low`, Claude réfléchit et écrit moins en général, mais il peut encore réfléchir longtemps sur un cas dur. Imagine un service dont la réponse médiane fait 400 tokens à `low` : un dossier difficile peut en demander 3 000, et l'effort ne l'arrêtera pas. La limite ferme (*hard cap*) d'une réponse est `max_tokens`. Celle d'une tâche est un budget compté par ton harness. Pour obtenir un texte visible plus court, demande-le dans le prompt, car sur plusieurs modèles l'effort change surtout le thinking.

Un task budget aide un agent à ne pas explorer sans fin, car Claude sait combien de tokens il lui reste. Il ne garantit rien : le vrai plafond de dépense reste dans ton code. Pour le fixer, mesure d'abord la consommation par tâche sans budget, puis pars du p99, la valeur que 99 % des tâches ne dépassent pas. Le minimum accepté est de 20 000 tokens. Un budget trop serré peut pousser Claude à réduire la tâche, à s'arrêter tôt ou à refuser. Ce réglage n'existe ni dans Claude Code, ni dans les Managed Agents, ni sur Amazon Bedrock. Les Managed Agents ont leur propre **budget de session**, un vrai plafond en dollars. La session se met en pause quand il est atteint, à un léger dépassement près.

::: case Le contrôle de factures sous trois limites
**Situation.** Un service contrôle 60 000 dossiers de factures par mois. La réponse est attendue en 10 s au p95, car un comptable patiente devant l'écran. Le plafond pour le modèle est de 6 000 $ par mois. Une erreur coûte 4 $ de reprise. L'équipe a mesuré quatre options sur 3 000 dossiers réels (chiffres illustratifs) :

| Option | Réussite | p95 | Modèle, par mois | Reprises, par mois | Total |
|---|---|---|---|---|---|
| Haiku, `medium` | 88 % | 2 s | 240 $ | 28 800 $ | 29 040 $ |
| Sonnet, `medium` | 95 % | 5 s | 1 800 $ | 12 000 $ | 13 800 $ |
| Opus, `medium` | 97 % | 9 s | 4 800 $ | 7 200 $ | **12 000 $** |
| Opus, `xhigh` | 98 % | 24 s | 13 200 $ | 4 800 $ | 18 000 $ |

**Ce qu'on élimine.** Opus `xhigh` viole le p95 et le budget. Haiku respecte les deux limites, mais ses 7 200 erreurs mensuelles en font l'option la plus chère. Sonnet respecte aussi les limites. Par rapport à Opus `medium`, il économise 3 000 $ de modèle, mais ajoute 4 800 $ de reprises.

**La tentation de la cascade.** Une cascade appellerait Sonnet d'abord, puis Opus quand le total de la facture ne tombe pas juste. Ce contrôle signale 4 000 dossiers. Coût estimé : 1 800 $ pour Sonnet, 320 $ pour Opus sur ces dossiers, et environ 7 200 $ de reprises, comme avec Opus seul. Le total tombe vers 9 300 $. Mais les dossiers signalés passent par les deux modèles et prennent environ 14 s (5 s + 9 s). Ils font 6,7 % du volume, donc plus de 5 % des réponses dépassent 10 s : **le p95 n'est plus tenu**.

**Décision.** On prend Opus `medium`, et on accepte un compromis. Le modèle consomme 80 % du budget, donc la marge est faible si le volume monte. Il ne reste aussi qu'une seconde de marge sur la latence. On pose une alerte sur la dépense et une autre sur le p95.

**Ce qu'on n'a pas fait.** On n'a pas déployé la cascade, mais on l'a présentée au métier. Si les dossiers signalés peuvent être rendus plus tard, elle devient la meilleure option. C'est au responsable du SLA d'en décider.
:::

## Justifier le choix

Une décision défendable tient en quatre phrases. Entraîne-toi à les écrire : elles t'obligent à traiter chaque option.

1. **Retenu** : « Opus `medium` respecte 10 s au p95 et 6 000 $ par mois, avec le coût total le plus bas. »
2. **Rejetés** : la limite violée ou le coût total supérieur, option par option.
3. **Accepté** : ce que tu perds. « Peu de marge de budget. »
4. **À revoir si** : le fait qui changerait la décision. « Le volume dépasse 75 000 dossiers par mois (le budget est épuisé), ou certains dossiers peuvent attendre. »

Recopie ces quatre phrases dans l'[ADR](#/m/adr), le document qui garde la trace d'une décision. Refais la mesure à chaque [changement de modèle](#/m/migration-modele), effort compris.

## Pièges d'examen

- **« Le modèle le plus capable »** est un piège quand l'énoncé fixe une latence ou un budget. Cherche la limite qu'il dépasse.
- **« Le modèle le moins cher »** est un piège quand l'énoncé donne le coût d'une erreur. Fais le total.
- **« Ajouter un routeur ou des subagents »** vient trop tôt si l'effort d'un seul modèle n'est pas encore réglé.
- **« Monter une cascade »** ne vaut rien sans signal d'échec vérifiable, et son second passage s'ajoute à la latence.
- **« Mettre l'effort à `low` pour garantir moins de 2 000 tokens par réponse »** ne garantit rien. L'effort est une tendance, `max_tokens` est la limite.
- **« Monter de tier »** ne remplace pas une information absente du contexte. Aucun modèle ne devine ta politique interne.
- **« Activer le context editing pour économiser »** confond deux buts. Le context editing libère surtout de la place.
- **« La latence moyenne est sous la limite »** ne prouve rien face à un SLA en p95. Seul le p95 répond à la question.

## Fiche de révision

| Situation | Réflexe |
|---|---|
| Plusieurs limites dans l'énoncé | Trouve la contrainte limitante, celle qui réduit vraiment la liste. Élimine, puis compare |
| Qualité insuffisante, mais tous les faits utiles sont dans le contexte | Monte l'effort. Si cela ne suffit pas, prends le tier (gamme) au-dessus à son effort par défaut |
| Coût trop haut, qualité au-dessus du seuil | Baisse l'effort. S'il reste trop haut, descends d'un tier |
| Une erreur coûte cher | Calcule le coût total : modèle + taux d'échec × coût d'un échec |
| Type de tâche connu à l'avance | Ton application choisit le modèle, sans classifier |
| Signal d'échec fiable, délai souple | Essaie le petit modèle puis le grand (cascade), ou un effort bas puis haut (escalade) |
| Travail volumineux, en parts indépendantes | Un orchestrateur le répartit entre des subagents |
| Étapes qui dépendent l'une de l'autre | Garde un seul modèle, à l'effort bien réglé |
| Vieux résultats d'outils | Efface-les avec le context editing, rarement et beaucoup à la fois |
| Fenêtre bientôt pleine | Résume l'historique avec la compaction |
| Savoir à garder entre sessions | Fais-le noter avec la memory tool |
| Agent qui explore sans fin | Guide-le avec un task budget (il voit ses tokens restants). Garantis l'arrêt dans le harness |
| Réponse ou tâche à limiter à coup sûr | Fixe `max_tokens` pour la réponse, un budget dans le harness pour la tâche. L'effort n'est qu'une tendance |
| Réponse coupée | Relève `max_tokens` ou baisse l'effort |
| Aucune option sous toutes les limites | Renégocie une limite avec son responsable, chiffres en main |

**Le réflexe** : nomme la contrainte limitante, élimine, puis prends le coût total le plus bas parmi ce qui reste.
